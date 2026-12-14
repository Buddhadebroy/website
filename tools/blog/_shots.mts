import puppeteer from "puppeteer-core";
import { chromePath } from "../kadence/capture.ts";
// Screenshots of preview cards: _shots.mts <first> <last> [width]
const [a, z, w] = process.argv.slice(2).map(Number);
const S = "/tmp/claude-1000/s/647584527954/scratchpad/blog/";
const b = await puppeteer.launch({ executablePath: chromePath(), headless: true, args: ["--no-sandbox"] });
const p = await b.newPage(); await p.setViewport({ width: w || 1100, height: 900 });
await p.goto("file:///home/techmonastic/Desktop/website-1/theme/kadence-code/blog/blog-sections-preview.html", { waitUntil: "networkidle0" });
const cards = await p.$$(".g-card");
for (let i = a; i <= z && i < cards.length; i++) await cards[i].screenshot({ path: `${S}n${w || 1100}-${String(i).padStart(2, "0")}.png` });
await b.close();
