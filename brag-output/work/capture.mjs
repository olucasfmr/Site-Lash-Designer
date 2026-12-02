// Captura quadros de scene.html com o Chrome instalado.
// node capture.mjs stills  -> stills/t_XX.png em momentos escolhidos
// node capture.mjs frames  -> frames/f_0000.png ... (30 fps, 20 s)
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const mode = process.argv[2] || "stills";
const FPS = 30;
const DURATION = 20;
const here = path.dirname(fileURLToPath(import.meta.url));

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(path.join(here, "scene.html")).href, { waitUntil: "networkidle" });
await page.evaluate(() => window.ready);

async function shot(t, file) {
  await page.evaluate((time) => window.setT(time), t);
  await page.screenshot({ path: file, type: "png" });
}

if (mode === "stills") {
  const dir = path.join(here, "stills");
  mkdirSync(dir, { recursive: true });
  const times = [0.6, 2.2, 3.8, 4.25, 5.0, 7.5, 8.25, 9.0, 10.6, 12.4, 12.75, 14.0, 16.0, 16.75, 18.0, 19.6];
  for (const t of times) await shot(t, path.join(dir, `t_${String(t).replace(".", "_")}.png`));
  console.log("stills:", times.length);
} else {
  const dir = path.join(here, "frames");
  mkdirSync(dir, { recursive: true });
  const total = FPS * DURATION;
  for (let i = 0; i < total; i++) {
    await shot(i / FPS, path.join(dir, `f_${String(i).padStart(4, "0")}.png`));
    if (i % 60 === 0) console.log(`frame ${i}/${total}`);
  }
  console.log("frames:", total);
}
await browser.close();
