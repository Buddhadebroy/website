import puppeteer from "puppeteer-core";
import { chromePath } from "./kadence/capture.ts";
const [, , a, bU, w] = process.argv;
const br = await puppeteer.launch({ executablePath: chromePath(), headless: true });
async function grab(u: string) {
  const p = await br.newPage(); await p.setViewport({ width: Number(w), height: 800 });
  await p.goto(u, { waitUntil: "networkidle2" });
  const r = await p.evaluate(`(()=>{const m={};for(const e of document.querySelectorAll('.entry-content h1,.entry-content h2,.entry-content h3,.entry-content h4,.entry-content p,.entry-content .wp-block-kadence-advancedheading, main h1, main h2, main h3, main p')){if(e.closest('.vm-graphic'))continue;const t=e.textContent.trim().replace(/\\s+/g,' ').slice(0,40);if(!t||m[t])continue;const c=getComputedStyle(e);m[t]=c.fontSize}return JSON.stringify(m)})()`);
  await p.close(); return JSON.parse(r as string);
}
const A = await grab(a), B = await grab(bU);
let n = 0, d = 0;
for (const k of Object.keys(A)) if (k in B) { n++; if (A[k] !== B[k]) { d++; if (d <= 12) console.log(JSON.stringify(k), A[k], "->", B[k]); } }
console.log(`compared ${n}, different ${d}`);
await br.close();
