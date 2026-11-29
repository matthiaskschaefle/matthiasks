// Finds a local Chrome or Edge for the scripts that drive a real browser
// (smoke test, pre-render). Set CHROME_PATH to use another one.
import { existsSync } from "node:fs";

const CANDIDATES = [
  process.env.CHROME_PATH,
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean);

export function chromePath() {
  const path = CANDIDATES.find((candidate) => existsSync(candidate));
  if (!path) throw new Error("No Chrome or Edge found. Set CHROME_PATH.");
  return path;
}
