import puppeteer from "puppeteer-core";
import { chromePath } from "./kadence/capture.ts";
const S = process.argv[2];
const b = await puppeteer.launch({ executablePath: chromePath(), args: ["--no-sandbox"] });
for (const [n, w, h] of [["d", 1440, 900], ["m", 390, 844]] as const) {
  const p = await b.newPage();
  await p.setViewport({ width: w, height: h });
  await p.goto("https://buddhadebroy.github.io/website/multivendorx/", { waitUntil: "networkidle2" });
  const H = await p.evaluate("document.documentElement.scrollHeight") as number;
  let i = 0;
  for (let y = 0; y < H; y += h - 70) {
    await p.evaluate(`window.scrollTo({top:${y},behavior:"instant"})`);
    await new Promise((r) => setTimeout(r, 900));
    await p.screenshot({ path: `${S}/r${n}-${String(i++).padStart(2, "0")}.png` });
  }
  console.log(n, "height", H, "shots", i, "overflowX", await p.evaluate("document.documentElement.scrollWidth-innerWidth"));
  console.log(await p.evaluate(`[...document.querySelectorAll("main section, footer")].map(s=>{const c=getComputedStyle(s),r=s.getBoundingClientRect();return Math.round(r.height)+" "+(s.id||s.className)+" | "+c.backgroundColor+" "+c.backgroundImage.slice(0,90)}).join("\\n")`));
  if (n === "d") console.log(await p.evaluate(`JSON.stringify({dead:[...document.querySelectorAll('a[href="#"]')].map(a=>a.textContent.trim()||a.getAttribute("aria-label")),h1:[...document.querySelectorAll("h1")].map(x=>x.textContent),words:document.querySelector("main").innerText.split(/\\s+/).length,m59:(document.body.innerText.match(/\\d+\\+? (modules|Pro features)/gi)||[])})`));
}
await b.close();
