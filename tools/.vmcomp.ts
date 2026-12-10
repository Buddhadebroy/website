import puppeteer from "puppeteer-core";
import { chromePath } from "./kadence/capture.ts";
const [, , url, toggle, ...sels] = process.argv;
const b = await puppeteer.launch({ executablePath: chromePath(), headless: true });
const p = await b.newPage(); await p.setViewport({ width: 390, height: 800, isMobile: true, hasTouch: true });
await p.goto(url, { waitUntil: "networkidle2" });
if (toggle !== "-") { await (await p.$(toggle))!.tap(); await new Promise(r => setTimeout(r, 1200)); }
for (const s of sels) {
  const [sel, props] = s.split("|");
  console.log(sel, await p.evaluate(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});if(!e)return 'none';const c=getComputedStyle(e);const b=e.getBoundingClientRect();return JSON.stringify([${JSON.stringify(props)}.split(',').map(k=>k+'='+c.getPropertyValue(k)).join(' '),[b.left,b.top,b.width,b.height].map(Math.round)])})()`));
}
await b.close();
