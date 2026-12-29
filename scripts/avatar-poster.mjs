// Photographs the poster of the home hero from the live 3D scene, so the two
// match when the scene takes over. Run it after changing the model, the light
// or the opening view in src/lib/avatarScene.js.
//
//   node scripts/avatar-poster.mjs              writes the poster
//   node scripts/avatar-poster.mjs --sheet dir  writes one PNG per angle, to review
import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import ffmpeg from "ffmpeg-static";
import { chromium } from "playwright-core";
import { createServer } from "vite";
import { chromePath } from "./lib/browser.mjs";

const POSTER = "public/assets/portfolio/2026/12/avatar-poster.webp";
const SIZE = 1200;
const sheetAt = process.argv.indexOf("--sheet");
const sheetDir = sheetAt > 0 ? process.argv[sheetAt + 1] : null;

const server = await createServer({ server: { port: 0 }, logLevel: "error" });
await server.listen();
const browser = await chromium.launch({
  executablePath: chromePath(),
  headless: true,
  args: ["--enable-gpu", "--ignore-gpu-blocklist"],
});
try {
  const page = await browser.newPage({ viewport: { width: SIZE, height: SIZE } });
  page.on("console", (m) => m.type() === "error" && console.error(m.text()));
  await page.goto(`${server.resolvedUrls.local[0]}legal`, { waitUntil: "networkidle" });
  const start = await page.evaluate(async (size) => {
    const { mountAvatar, START_ANGLE } = await import("/src/lib/avatarScene.js");
    const canvas = document.createElement("canvas");
    canvas.style.cssText = `position:fixed;inset:0;width:${size}px;height:${size}px`;
    document.body.append(canvas);
    const avatar = await mountAvatar(canvas, { still: true });
    if (!avatar) throw new Error("no hardware WebGL in this browser");
    window.shoot = (angle, seconds) => {
      avatar.pose(angle, seconds);
      return canvas.toDataURL("image/png"); // same task as the draw: the buffer is still there
    };
    return START_ANGLE;
  }, SIZE);
  const shoot = async (angle, seconds) => {
    const url = await page.evaluate(([a, s]) => window.shoot(a, s), [angle, seconds]);
    return Buffer.from(url.split(",")[1], "base64");
  };
  if (sheetDir) {
    mkdirSync(sheetDir, { recursive: true });
    for (let i = 0; i < 8; i += 1) {
      const png = await shoot(start + (i * Math.PI) / 4, [0, 3.1, 0.8, 1.6, 2.2, 4.4, 5, 3.2][i]);
      writeFileSync(join(sheetDir, `${String(i).padStart(4, "0")}.png`), png);
    }
  } else {
    const png = await shoot(start, 0);
    const run = spawnSync(
      ffmpeg,
      ["-v", "error", "-y", "-i", "-", "-c:v", "libwebp", "-quality", "86", POSTER],
      { input: png },
    );
    if (run.status !== 0) throw new Error(String(run.stderr));
    console.log(`Wrote ${POSTER}`);
  }
} finally {
  await browser.close();
  await server.close();
}
