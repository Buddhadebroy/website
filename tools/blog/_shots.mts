import puppeteer from "puppeteer-core";
import { chromePath } from "../kadence/capture.ts";
const S = "/tmp/claude-1000/s/647584527954/scratchpad/blog/";
const b = await puppeteer.launch({ executablePath: chromePath(), headless: true, args: ["--no-sandbox"] });
for (const w of [1100, 420]) {
  const p = await b.newPage(); await p.setViewport({ width: w, height: 900 });
  await p.goto("file:///home/techmonastic/Desktop/website-1/theme/kadence-code/blog/blog-sections-preview.html", { waitUntil: "networkidle0" });
  const cards = await p.$$(".g-card");
  await cards[17].screenshot({ path: `${S}pc${w}.png` });
  await p.close();
}
await b.close();
