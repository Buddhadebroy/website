import puppeteer from "puppeteer-core";
import { chromePath } from "./kadence/capture.ts";
const b = await puppeteer.launch({ executablePath: chromePath(), headless: true });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 1400 });
await p.goto(process.argv[2], { waitUntil: "networkidle2" });
console.log(await p.evaluate(`(() => { const c = document.querySelector('.sp-content .background-white-list'); const r = c.closest('.kb-row-layout-wrap'); const w = c.parentElement; const out=[]; for (const e of [r,w,c]) { const s=getComputedStyle(e); out.push([e.className.slice(0,70), s.marginTop, s.marginBottom, s.paddingTop, s.paddingBottom].join(' | ')); } return out.join('\\n'); })()`));
await b.close();
