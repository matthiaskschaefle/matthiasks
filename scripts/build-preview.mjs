// Prévia no GitHub Pages, antes de publicar na Hostinger.
// O Pages serve o repositório em /matthiasks/, então o build sai com essa base,
// os caminhos absolutos do site (/assets, /media, /favicon...) ganham o prefixo,
// e a prévia fica fora dos buscadores (noindex e robots.txt fechado).
// Uso: node scripts/build-preview.mjs  -> pasta dist-preview/
import { execSync } from "node:child_process";
import { cpSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";

const BASE = "/matthiasks/";
const OUT = "dist-preview";
execSync(`npx vite build --base=${BASE} --outDir ${OUT} --emptyOutDir`, { stdio: "inherit" });
execSync(`node scripts/prerender.mjs --dir ${OUT} --base ${BASE}`, { stdio: "inherit" });

const TEXT = new Set([".html", ".js", ".css", ".json", ".xml", ".txt", ".webmanifest", ".vtt"]);
const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

// Prefixa caminhos absolutos que o Vite não reescreve (strings no código e no CSS).
const roots = "assets|media|favicon|apple-touch-icon|og-|site\\.webmanifest|robots|sitemap";
const rx = new RegExp(`(["'(\`\\s=])/(?!matthiasks/)(${roots})`, "g");
for (const file of walk(OUT)) {
  if (!TEXT.has(extname(file))) continue;
  const src = readFileSync(file, "utf8");
  const out = src.replace(rx, `$1${BASE}$2`);
  if (out !== src) writeFileSync(file, out);
}

// Fora dos buscadores e com fallback de rota (o Pages abre 404.html em qualquer rota desconhecida).
for (const file of walk(OUT).filter((f) => f.endsWith(".html"))) {
  const html = readFileSync(file, "utf8");
  if (!html.includes('name="robots"'))
    writeFileSync(file, html.replace("<head>", '<head><meta name="robots" content="noindex">'));
}
cpSync(join(OUT, "index.html"), join(OUT, "404.html"));
writeFileSync(join(OUT, "robots.txt"), "User-agent: *\nDisallow: /\n");
writeFileSync(join(OUT, ".nojekyll"), "");
rmSync(join(OUT, ".htaccess"), { force: true });
console.log(`prévia pronta em ${OUT}/ (base ${BASE})`);
