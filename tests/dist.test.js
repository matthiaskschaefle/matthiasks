// Checks the production build in dist/. Run after `npm run build`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { NOT_FOUND, ROUTES, routeFileName, SITE_ORIGIN } from "../src/lib/routes.js";
import { POSITIONING } from "../src/lib/positioning.js";
import { findNdaWords, listFiles, read, ROOT } from "./helpers.js";

const built = existsSync(join(ROOT, "dist/index.html"));
const skip = built ? false : "dist/ not built (run npm run build)";

const titleOf = (html) => html.match(/<title>([^<]*)<\/title>/)?.[1];
const canonicalOf = (html) => html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
const unescape = (text) => text.replace(/&quot;/g, '"').replace(/&amp;/g, "&");

test("each route has an HTML file with its own title and canonical", { skip }, () => {
  for (const route of ROUTES) {
    const html = read(`dist/${routeFileName(route)}`);
    assert.equal(unescape(titleOf(html)), route.title, route.path);
    const canonicalPath = route.canonical ?? route.path;
    assert.equal(canonicalOf(html), `${SITE_ORIGIN}${canonicalPath === "/" ? "/" : canonicalPath}`);
    assert.equal((html.match(/<title>/g) ?? []).length, 1, `${route.path}: one <title>`);
    assert.match(html, /<script type="module" crossorigin src="\/assets\/index-[\w-]+\.js">/);
  }
});

test("404.html is noindex and has no canonical", { skip }, () => {
  const html = read("dist/404.html");
  assert.equal(titleOf(html), NOT_FOUND.title);
  assert.match(html, /<meta name="robots" content="noindex, follow" \/>/);
  assert.equal(canonicalOf(html), undefined);
});

test("the build ships no inline scripts besides JSON-LD, so the CSP holds", { skip }, () => {
  for (const file of listFiles("dist", /\.html$/)) {
    for (const [tag] of read(file).matchAll(/<script\b[^>]*>/g)) {
      assert.ok(
        /type="application\/ld\+json"/.test(tag) || /\ssrc="\/assets\//.test(tag),
        `${file}: ${tag}`,
      );
    }
  }
});

test("the build contains no NDA name, no source maps and no rejected assets", { skip }, () => {
  const files = listFiles("dist", /\.(js|css|html|xml|txt|vtt|svg|json)$|^\.htaccess$/);
  assert.deepEqual(
    files.filter((file) => findNdaWords(read(file)).length > 0),
    [],
  );
  assert.deepEqual(listFiles("dist", /\.map$/), []);
  assert.deepEqual(listFiles("dist", /delivery-route-sketch/), []);
});

test("each page is pre-rendered: its <h1> and text are in the HTML file", { skip }, () => {
  for (const route of ROUTES) {
    const html = read(`dist/${routeFileName(route)}`);
    const root = html.slice(html.indexOf('<div id="root">'));
    assert.equal((root.match(/<h1[\s>]/g) ?? []).length, 1, `${route.path}: one <h1>`);
    assert.match(root, /<main id="main"/, `${route.path}: <main>`);
    const text = root
      .replace(/<(script|style)[\s\S]*?<\/\1>/g, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ");
    assert.ok(text.length > 400, `${route.path}: only ${text.length} characters of text`);
  }
  const home = read("dist/index.html");
  assert.ok(home.includes(`<h1 class="hero-title">${POSITIONING.heroLine}</h1>`), "home: <h1>");
  assert.match(home, /<strong>Matthias Schaefle<\/strong>/);
});

test("every page carries the footer invitation, and no page has a middle dot", { skip }, () => {
  for (const route of ROUTES) {
    const html = read(`dist/${routeFileName(route)}`);
    assert.match(html, /mailto:/, `${route.path}: e-mail`);
    assert.match(html, /href="\/legal"/, `${route.path}: Privacy`);
    assert.match(html, />Privacy</, `${route.path}: Privacy link`);
    assert.ok(!html.includes("\u00b7"), `${route.path}: middle dot`);
  }
});

test("structured data: the Person on every page, a CreativeWork on each case", { skip }, () => {
  for (const route of ROUTES) {
    const html = read(`dist/${routeFileName(route)}`);
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)];
    assert.equal(blocks.length, 1, `${route.path}: one JSON-LD block`);
    const graph = JSON.parse(blocks[0][1])["@graph"];
    assert.ok(
      graph.some((node) => node["@type"] === "Person"),
      `${route.path}: Person`,
    );
    const work = graph.find((node) => node["@type"] === "CreativeWork");
    assert.equal(Boolean(work), Boolean(route.caseStudy), `${route.path}: CreativeWork`);
  }
});

test(
  "the built site publishes neither the former street address nor the phone number",
  { skip },
  () => {
    const files = listFiles("dist", /\.(js|css|html|xml|txt|vtt|svg|json)$|^\.htaccess$/);
    const needles = [
      "Albrechtstraße",
      "Albrechtstrasse",
      "12167",
      "+49 1520 5830511",
      "+4915205830511",
      "1520 5830511",
    ];
    const leaks = [];
    for (const file of files) {
      const text = read(file);
      for (const needle of needles) {
        if (text.includes(needle)) leaks.push(`${file}: ${needle}`);
      }
    }
    assert.deepEqual(leaks, []);
  },
);

test("llms.txt lists every indexed page", { skip }, () => {
  const text = read("dist/llms.txt");
  for (const route of ROUTES.filter((r) => r.inSitemap !== false)) {
    assert.ok(text.includes(`${SITE_ORIGIN}${route.path === "/" ? "/" : route.path})`), route.path);
  }
});
