import { chromium } from "playwright";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { execSync } from "child_process";

const dir = path.dirname(fileURLToPath(import.meta.url));
const url = "file://" + path.join(dir, "motion.html") + "?render=1";
const W = 1080, H = 1350, FPS = 30;
const out = path.join(dir, "out");
const frames = path.join(dir, "frames");
fs.rmSync(frames, { recursive: true, force: true });
fs.mkdirSync(frames, { recursive: true });
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ args: ["--force-color-profile=srgb"] });
const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
await page.goto(url, { waitUntil: "load" });
await page.waitForFunction(() => window.__ready === true && document.fonts.ready, null, { timeout: 15000 });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);

const dur = await page.evaluate(() => window.__dur);
const total = Math.ceil(dur * FPS);
console.log(`duration ${dur.toFixed(1)}s -> ${total} frames @ ${FPS}fps`);

for (let f = 0; f < total; f++) {
  const t = f / FPS;
  await page.evaluate((tt) => { window.__tl.pause(); window.__tl.time(tt); }, t);
  await page.screenshot({ path: path.join(frames, `f-${String(f).padStart(4, "0")}.png`), animations: "disabled" });
  if (f % 60 === 0) console.log("frame", f, "/", total);
}
await browser.close();
console.log("frames done, encoding...");

const mp4 = path.join(out, "sammapix-motion-pro.mp4");
execSync(`ffmpeg -y -framerate ${FPS} -i "${path.join(frames, "f-%04d.png")}" -c:v libx264 -pix_fmt yuv420p -crf 18 -preset slow -movflags +faststart "${mp4}"`, { stdio: "ignore" });
fs.rmSync(frames, { recursive: true, force: true });
console.log("DONE ->", mp4);
