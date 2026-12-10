import puppeteer from "puppeteer-core";
import { chromePath } from "./kadence/capture.ts";
const [, , out, url] = process.argv;
const b = await puppeteer.launch({ executablePath: chromePath(), headless: true });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
await p.goto(url, { waitUntil: "networkidle2" });
for (let y = 0; y <= 1400; y += 200) { await p.evaluate(`window.scrollTo(0,${y})`); await new Promise(r => setTimeout(r, 120)); }
await p.evaluate(`window.scrollTo(0,1300)`); await new Promise(r => setTimeout(r, 400)); await p.evaluate(`window.scrollTo(0,1200)`); await new Promise(r => setTimeout(r, 1500));
await p.screenshot({ path: out }); await b.close();
