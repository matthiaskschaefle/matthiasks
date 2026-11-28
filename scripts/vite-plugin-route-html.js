// Vite plugin: one HTML file per route, plus 404.html, sitemap.xml and llms.txt.
//
// The site is a client-rendered SPA, but link previews (LinkedIn, Slack,
// WhatsApp) and some crawlers read only the HTML. Each route therefore gets a
// copy of the built index.html whose <head> carries that route's title,
// description, Open Graph tags and canonical URL. The page body is still
// rendered by React. public/.htaccess maps /about to about.html and serves
// 404.html with a real 404 status for unknown paths.
import { NOT_FOUND, ROUTES, SITE_ORIGIN, routeFileName } from "../src/lib/routes.js";
import { renderHeadTags } from "../src/lib/seo.js";
import { POSITIONING } from "../src/lib/positioning.js";

const MARKER = "<!-- route-head -->";
const START = "<!-- route-head:start -->";
const END = "<!-- route-head:end -->";

const block = (meta) => `${START}\n    ${renderHeadTags(meta)}\n    ${END}`;

function replaceHead(html, meta) {
  const start = html.indexOf(START);
  const end = html.indexOf(END);
  if (start < 0 || end < start) throw new Error("route-html: head markers missing from index.html");
  return html.slice(0, start) + block(meta) + html.slice(end + END.length);
}

export function sitemapXml(routes = ROUTES) {
  const urls = routes
    .filter((route) => route.inSitemap !== false)
    .map(
      (route) => `  <url><loc>${SITE_ORIGIN}${route.path === "/" ? "/" : route.path}</loc></url>`,
    );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
}

/**
 * llms.txt (llmstxt.org): a plain-text map of the site for AI assistants and
 * answer engines, built from the same route list as the sitemap.
 */
export function llmsTxt(routes = ROUTES) {
  const url = (route) => `${SITE_ORIGIN}${route.path === "/" ? "/" : route.path}`;
  const line = (route) =>
    `- [${route.ogTitle ?? route.title}](${url(route)}): ${route.description}`;
  const listed = routes.filter((route) => route.inSitemap !== false);
  const home = listed.find((route) => route.path === "/");
  return [
    "# Matthias Schaefle",
    "",
    `> ${POSITIONING.seoDescription}`,
    "",
    "UX/UI Designer and Design Engineer based in Berlin, Germany. Brazilian-German.",
    "Open to UX/UI and Product Design roles in Germany. Works in English, German and Portuguese.",
    "Contact: https://www.linkedin.com/in/matthiasks/",
    "",
    "## Case studies",
    "",
    ...listed.filter((route) => route.caseStudy).map(line),
    "",
    "## About",
    "",
    line(home),
    ...listed.filter((route) => !route.caseStudy && route !== home).map(line),
    "",
  ].join("\n");
}

export default function routeHtml() {
  const home = ROUTES.find((route) => route.path === "/");

  return {
    name: "route-html",
    enforce: "post",
    // Dev and build: index.html gets the home page's tags.
    transformIndexHtml(html) {
      if (!html.includes(MARKER)) throw new Error(`route-html: ${MARKER} missing from index.html`);
      return html.replace(MARKER, block(home));
    },
    // Runs after Vite has emitted the final index.html (hashed asset URLs).
    generateBundle: {
      order: "post",
      handler(_options, bundle) {
        const index = bundle["index.html"];
        if (!index || index.type !== "asset")
          throw new Error("route-html: index.html not in bundle");
        const html = String(index.source);

        for (const route of ROUTES) {
          if (route.path === "/") continue;
          this.emitFile({
            type: "asset",
            fileName: routeFileName(route),
            source: replaceHead(html, route),
          });
        }
        this.emitFile({
          type: "asset",
          fileName: "404.html",
          source: replaceHead(html, NOT_FOUND),
        });
        this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemapXml() });
        this.emitFile({ type: "asset", fileName: "llms.txt", source: llmsTxt() });
      },
    },
  };
}
