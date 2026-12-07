import { chromium } from "playwright";
import { PDFDocument } from "pdf-lib";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { execSync } from "child_process";

const dir = path.dirname(fileURLToPath(import.meta.url));
const url = "file://" + path.join(dir, "deck.html");
const W = 1080, H = 1350, N = 7;
const out = path.join(dir, "out");
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch();

// ---- A) static slides ----
const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
const pngs = [];
for (let n = 1; n <= N; n++) {
  await page.goto(`${url}?slide=${n}`, { waitUntil: "load" });
  await page.waitForTimeout(2600); // let fonts + animations settle
  const p = path.join(out, `slide-${n}.png`);
  await page.screenshot({ path: p });
  pngs.push(p);
  console.log("slide", n, "ok");
}
await ctx.close();

// ---- PDF carousel ----
const pdf = await PDFDocument.create();
for (const p of pngs) {
  const img = await pdf.embedPng(fs.readFileSync(p));
  const pg = pdf.addPage([W, H]);
  pg.drawImage(img, { x: 0, y: 0, width: W, height: H });
}
fs.writeFileSync(path.join(out, "sammapix-carousel.pdf"), await pdf.save());
console.log("PDF ok");

// ---- B) motion video ----
const vctx = await browser.newContext({ viewport: { width: W, height: H }, recordVideo: { dir: out, size: { width: W, height: H } } });
const vpage = await vctx.newPage();
await vpage.goto(`${url}?play=1`, { waitUntil: "load" });
await vpage.waitForTimeout(N * 3600 + 1800); // one full loop + buffer
await vctx.close();
const webm = fs.readdirSync(out).find((f) => f.endsWith(".webm"));
if (webm) {
  const webmPath = path.join(out, webm);
  const finalWebm = path.join(out, "sammapix-motion.webm");
  fs.renameSync(webmPath, finalWebm);
  console.log("video webm ok:", finalWebm);
  // convert to mp4 if ffmpeg is available (LinkedIn prefers mp4)
  try {
    execSync(`ffmpeg -y -i "${finalWebm}" -c:v libx264 -pix_fmt yuv420p -movflags +faststart "${path.join(out, "sammapix-motion.mp4")}"`, { stdio: "ignore" });
    console.log("video mp4 ok (ffmpeg)");
  } catch { console.log("ffmpeg non disponibile: consegno il webm"); }
}
await browser.close();
console.log("DONE ->", out);
