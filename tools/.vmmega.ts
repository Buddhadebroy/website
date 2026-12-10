import puppeteer from "puppeteer-core";
import { chromePath } from "./kadence/capture.ts";
// usage: out name url  -> header.png, then one screenshot per dropdown (hover)
const [, , out, name, url, w] = process.argv;
const b = await puppeteer.launch({ executablePath: chromePath(), headless: true });
const p = await b.newPage(); await p.setViewport({ width: Number(w || 1440), height: 900 });
const errs: string[] = []; p.on("pageerror", (e) => errs.push(String(e).slice(0, 150)));
await p.goto(url, { waitUntil: "networkidle2" }); await new Promise(r => setTimeout(r, 1200));
await p.screenshot({ path: `${out}/${name}-hdr.png`, clip: { x: 0, y: 0, width: Number(w || 1440), height: 140 } });
const labels: string[] = await p.evaluate(`[...document.querySelectorAll('header button, header .menu-item-has-children > a, .main-header-menu > li.menu-item-has-children > a, [data-vm-dropdown] button')].filter(e=>e.offsetParent).map(e=>e.textContent.trim()).filter((v,i,a)=>v&&a.indexOf(v)===i)`) as any;
console.log(name, "dropdowns:", JSON.stringify(labels), "errors:", JSON.stringify(errs));
let i = 0;
for (const t of labels) {
  const h = await p.evaluateHandle(`[...document.querySelectorAll('header button, header .menu-item-has-children > a, .main-header-menu > li.menu-item-has-children > a, [data-vm-dropdown] button')].find(e=>e.offsetParent && e.textContent.trim()===${JSON.stringify(t)})`);
  const el = h.asElement(); if (!el) continue;
  await p.mouse.move(5, 500); await new Promise(r => setTimeout(r, 500));
  await (el as any).hover(); await new Promise(r => setTimeout(r, 900));
  await p.screenshot({ path: `${out}/${name}-mega${i++}.png` });
}
await b.close();
