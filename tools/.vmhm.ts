import puppeteer from "puppeteer-core";
import { chromePath } from "./kadence/capture.ts";
const b = await puppeteer.launch({ executablePath: chromePath(), headless: true });
for (const u of process.argv.slice(2)) {
  const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
  await p.goto(u, { waitUntil: "networkidle2" }); await new Promise(r => setTimeout(r, 800));
  const r = await p.evaluate(`(()=>{const R=e=>{if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.left),Math.round(b.top),Math.round(b.width),Math.round(b.height)]};
   const hdr=document.querySelector('#masthead .ast-primary-header-bar')||document.querySelector('.vm-header-bar')||document.querySelector('header > div > div');
   const logo=document.querySelector('.custom-logo, .vm-header-logo img, header a[href="/"] img, header a img, header svg');
   const items=[...document.querySelectorAll('#ast-hf-menu-1 > li > a, [data-vm-nav] > a, [data-vm-nav] [data-vm-dropdown] > button, header nav a, header nav button')].filter(e=>e.offsetParent&&e.textContent.trim()).map(e=>e.textContent.trim().slice(0,10)+':'+R(e).join(','));
   const btn=[...document.querySelectorAll('header a, #masthead a')].find(e=>/Get started/.test(e.textContent)&&e.offsetParent);
   const chev=document.querySelector('#ast-hf-menu-1 .dropdown-menu-toggle svg, [data-vm-dropdown] svg, header nav button svg');
   return JSON.stringify({hdr:R(hdr),logo:R(logo),btn:R(btn),chev:R(chev),items:[...new Set(items)]});})()`);
  console.log(u, r); await p.close();
}
await b.close();
