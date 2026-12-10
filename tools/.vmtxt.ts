import puppeteer from "puppeteer-core";
import { chromePath } from "./kadence/capture.ts";
const b = await puppeteer.launch({ executablePath: chromePath(), headless: true });
for (const w of [390, 1440]) for (const u of process.argv.slice(2)) {
  const p = await b.newPage(); await p.setViewport({ width: w, height: 800 });
  await p.goto(u, { waitUntil: "networkidle2" });
  console.log(w, u, await p.evaluate(`(()=>{const e=[...document.querySelectorAll('p')].find(e=>e.textContent.trim().startsWith('VuloMail routes'));const c=getComputedStyle(e);return e.className.slice(0,140)+" :: "+c.fontSize+' / '+c.lineHeight+' '+Math.round(e.getBoundingClientRect().width)})()`));
  await p.close();
}
await b.close();
