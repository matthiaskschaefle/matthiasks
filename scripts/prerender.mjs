// Pre-renders every page into its HTML file, so the content reads before any
// script runs: for search engines and AI crawlers that do not run JavaScript,
// for link previews, and for a first paint that does not wait for React.
//
//   vite build && node scripts/prerender.mjs [--dir dist] [--base /]
//
// It serves the build with `vite preview`, opens each route in Chrome with
// reduced motion (every animation in its final, still state: posters instead
// of videos, counters at their result) and writes the rendered page into the
// route's HTML file, along with the stylesheets the page loaded. In the
// browser, src/main.jsx sees the content and React replaces it with the live
// page.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { preview } from "vite";
import { chromium } from "playwright-core";
import { chromePath } from "./lib/browser.mjs";
import { ROUTES, routeFileName } from "../src/lib/routes.js";

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : fallback;
};
const outDir = arg("dir", "dist");
const base = arg("base", "/");

// Things that only make sense live: the reading bar and the custom cursor.
const LIVE_ONLY = [".scroll-progress", ".case-cursor", ".route-fallback"];

const server = await preview({
  base,
  build: { outDir },
  preview: { port: 0, strictPort: false },
  logLevel: "error",
});
const origin = server.resolvedUrls.local[0].replace(/\/$/, "");
const browser = await chromium.launch({ executablePath: chromePath(), headless: true });
const context = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  reducedMotion: "reduce",
});

async function render(path) {
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(origin + path, { waitUntil: "networkidle" });
  await page.waitForSelector("#main");
  // Walk down the page so everything that appears on scroll has appeared,
  // then come back to the top.
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
    window.scrollTo(0, 0);
    await document.fonts.ready;
    await new Promise((resolve) => setTimeout(resolve, 600));
  });
  const result = await page.evaluate((liveOnly) => {
    const root = document.getElementById("root").cloneNode(true);
    root.querySelectorAll(liveOnly.join(",")).forEach((el) => el.remove());
    const head = [...document.head.querySelectorAll('link[rel="stylesheet"], style')]
      .filter((el) => !el.hasAttribute("data-vite-dev-id"))
      .map((el) => el.outerHTML);
    return { html: root.innerHTML, head, h1: root.querySelectorAll("h1").length };
  }, LIVE_ONLY);
  await page.close();
  if (errors.length) throw new Error(`prerender ${path}: ${errors.join("; ")}`);
  if (result.h1 !== 1) throw new Error(`prerender ${path}: expected one <h1>, found ${result.h1}`);
  return result;
}

function inject(file, { html, head }) {
  const path = join(outDir, file);
  let source = readFileSync(path, "utf8");
  if (!source.includes('<div id="root"></div>')) throw new Error(`${file}: empty #root not found`);
  // Only the stylesheets the page added at runtime; the base ones are there.
  const extra = head.filter((tag) => {
    const href = tag.match(/href="([^"]+)"/)?.[1];
    return href ? !source.includes(href) : !source.includes(tag);
  });
  source = source
    .replace("</head>", `${extra.map((tag) => `    ${tag}\n`).join("")}  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  writeFileSync(path, source);
}

// Render everything first, write after: the preview server keeps file sizes
// from the first request, so no file may change while it is serving.
const pages = new Map();
try {
  for (const route of ROUTES) pages.set(routeFileName(route), await render(route.path));
  pages.set("404.html", await render("/this-page-does-not-exist"));
} finally {
  await browser.close();
  await server.close();
}
for (const [file, result] of pages) {
  inject(file, result);
  console.log(`prerendered ${file}`);
}
