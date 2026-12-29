// End-to-end smoke test of the production build in a real browser.
// Serves dist/ with `vite preview` (same security headers as production) and
// checks every route for: a clean console, no CSP violation, the right title,
// one <h1>, no horizontal overflow, the section bar of the cases at the top
// while scrolling, and that in-app navigation opens pages at the top while Back
// restores the previous position. The film of each project must play on its Home
// card and at the top of its case, whole and at 16:9; with reduced motion the
// poster takes its place.
//
//   npm run build && node scripts/smoke.mjs
//
// Browser: CHROME_PATH if set, else Chrome, else Microsoft Edge.
import { preview } from "vite";
import { chromium } from "playwright-core";
import { chromePath } from "./lib/browser.mjs";
import { DUOPET, PROJECTS } from "../src/lib/projects.js";
import { NOT_FOUND, ROUTES } from "../src/lib/routes.js";

const executablePath = chromePath();

const failures = [];
const check = (ok, message) => {
  if (!ok) failures.push(message);
};

const server = await preview({ preview: { port: 0, strictPort: false }, logLevel: "error" });
const base = server.resolvedUrls.local[0].replace(/\/$/, "");
const browser = await chromium.launch({ executablePath, headless: true });

async function openPage(width) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  const problems = [];
  page.on("pageerror", (error) => problems.push(`pageerror: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") problems.push(`console: ${message.text()}`);
  });
  // The CSP reports violations as DOM events; collect them in the page.
  await page.addInitScript(() => {
    window.__cspViolations = [];
    document.addEventListener("securitypolicyviolation", (event) => {
      window.__cspViolations.push(`${event.violatedDirective} ${event.blockedURI}`);
    });
  });
  return { page, problems };
}

try {
  for (const width of [1440, 390]) {
    for (const route of [...ROUTES, { path: "/does-not-exist", ...NOT_FOUND }]) {
      const { page, problems } = await openPage(width);
      const label = `${route.path} @${width}`;
      await page.goto(base + route.path, { waitUntil: "load" });
      await page
        .waitForFunction((title) => document.title === title, route.title, {
          timeout: 10_000,
        })
        .catch(() => {});
      // Scroll the whole page so lazy images, videos and in-view animations run.
      await page.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += 600) {
          window.scrollTo(0, y);
          await new Promise((resolve) => setTimeout(resolve, 40));
        }
      });
      await page.waitForTimeout(300);

      check((await page.title()) === route.title, `${label}: title "${await page.title()}"`);
      check((await page.locator("h1").count()) === 1, `${label}: expected exactly one <h1>`);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      check(overflow <= 0, `${label}: ${overflow}px of horizontal overflow`);
      if (route.caseStudy) {
        const barTop = await page.evaluate(async () => {
          window.scrollTo(0, document.documentElement.scrollHeight / 2);
          await new Promise((resolve) => setTimeout(resolve, 100));
          return document.querySelector(".case-nav").getBoundingClientRect().top;
        });
        check(barTop === 0, `${label}: section bar at ${barTop}px instead of the top`);
      }
      const violations = await page.evaluate(() => window.__cspViolations);
      check(violations.length === 0, `${label}: CSP violations ${violations.join(", ")}`);
      check(problems.length === 0, `${label}: ${problems.join(" | ")}`);
      await page.close();
    }
  }

  // Navigation: a case opened from a scrolled Home starts at the top, and
  // Back returns to where the reader was.
  const { page, problems } = await openPage(1440);
  await page.goto(base + "/", { waitUntil: "load" });
  // The pre-rendered HTML is replaced by the live page; wait until React owns it.
  await page.waitForFunction(() => !document.documentElement.classList.contains("is-prerendered"));
  const link = page.locator('main a[href="/delivery"]').first();
  await link.scrollIntoViewIfNeeded();
  // Read the position at the moment of the click: when the fixed header covers
  // the link, Playwright scrolls again before clicking, so the position after
  // scrollIntoViewIfNeeded is not where the reader left the page.
  await page.evaluate(() =>
    document.addEventListener("click", () => (window.__clickY = window.scrollY), {
      capture: true,
      once: true,
    }),
  );
  await link.click();
  await page.waitForURL("**/delivery");
  const homeY = await page.evaluate(() => window.__clickY);
  await page.waitForTimeout(500);
  check(
    (await page.evaluate(() => window.scrollY)) === 0,
    "navigation: case did not open at the top",
  );
  await page.goBack();
  await page.waitForURL(base + "/");
  await page.waitForTimeout(500);
  const backY = await page.evaluate(() => window.scrollY);
  check(Math.abs(backY - homeY) <= 2, `navigation: Back restored ${backY}, expected ${homeY}`);
  check(problems.length === 0, `navigation: ${problems.join(" | ")}`);

  // Project films, in both places.
  const films = [...PROJECTS, DUOPET];
  const filmState = async ({ path, scope, project, width, reducedMotion }) => {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion });
    await page.goto(base + path, { waitUntil: "load" });
    await page.waitForFunction(
      () => !document.documentElement.classList.contains("is-prerendered"),
    );
    const media = page.locator(`${scope} .ambient-video__media`).first();
    await media.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    const label = `film ${project.id} on ${path} @${width}`;
    const box = await media.boundingBox();
    check(Math.abs(box.width / box.height - 16 / 9) < 0.02, `${label}: not shown at 16:9`);
    if (reducedMotion === "reduce") {
      const image = await media.evaluate((el) => el.tagName === "IMG" && el.getAttribute("src"));
      check(image === project.video.poster, `${label}: no still poster with reduced motion`);
    } else {
      const playing = await page
        .waitForFunction((el) => !el.paused && el.currentTime > 0.2, await media.elementHandle(), {
          timeout: 10_000,
        })
        .then(() => true)
        .catch(() => false);
      check(playing, `${label}: not playing`);
      const film = await media.evaluate((el) => ({
        flags: el.autoplay && el.muted && el.loop && el.playsInline,
        poster: el.getAttribute("poster"),
        src: new URL(el.currentSrc).pathname,
        size: [el.videoWidth, el.videoHeight],
        others: [...document.querySelectorAll("video")].filter((v) => v !== el && !v.paused).length,
      }));
      const { src, poster, width: w, height: h } = project.video;
      check(film.flags, `${label}: autoplay, muted, loop or playsinline missing`);
      check(film.src === src && film.poster === poster, `${label}: wrong file or poster`);
      check(film.size[0] === w && film.size[1] === h, `${label}: file is ${film.size.join("x")}`);
      check(film.others === 0, `${label}: ${film.others} other videos playing`);
    }
    await page.close();
  };
  for (const project of films) {
    const places = [
      { path: "/", scope: `.work-item[href="${project.href}"]` },
      { path: project.href, scope: ".case-visual" },
    ].filter(({ path }) => path !== "/" || PROJECTS.includes(project));
    await Promise.all(
      places.flatMap((place) => [
        filmState({ ...place, project, width: 1440 }),
        filmState({ ...place, project, width: 390 }),
        filmState({ ...place, project, width: 1440, reducedMotion: "reduce" }),
      ]),
    );
  }

  // Security headers reach the browser.
  const response = await page.goto(base + "/about");
  const csp = response.headers()["content-security-policy"] ?? "";
  check(csp.includes("script-src 'self'"), "headers: CSP missing on preview responses");
} finally {
  await browser.close();
  await new Promise((resolve) => server.httpServer.close(resolve));
}

if (failures.length) {
  console.error(`Smoke test failed (${failures.length}):\n- ${failures.join("\n- ")}`);
  process.exit(1);
}
console.log(
  `Smoke test passed: ${ROUTES.length + 1} routes x 2 widths, films, navigation and headers.`,
);
