import puppeteer from "puppeteer-core";
const [url, out, sel, width="1440"] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox"] });
const p = await b.newPage(); await p.setViewport({ width: +width, height: 900 });
await p.goto(url, { waitUntil: "networkidle0" });
await p.evaluate(async () => { document.documentElement.style.scrollBehavior = "auto"; for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise(r => setTimeout(r, 30)); } });
const h = await p.evaluate((s) => Math.ceil(document.querySelector(s)?.getBoundingClientRect().height || 0), sel);
if (!h) { console.log("no element", sel); process.exit(); }
await p.setViewport({ width: +width, height: Math.min(h + 40, 4000) });
await p.evaluate((s) => { const e = document.querySelector(s); scrollTo(0, e.getBoundingClientRect().top + scrollY - 20); }, sel);
await new Promise(r => setTimeout(r, 900));
const r = await p.evaluate((s) => { const x = document.querySelector(s).getBoundingClientRect(); return { x: x.x, y: Math.max(0, x.y), width: x.width, height: Math.min(x.height, innerHeight - Math.max(0, x.y)) }; }, sel);
await p.screenshot({ path: out, clip: r });
await b.close();
