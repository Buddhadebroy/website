import puppeteer from "puppeteer-core";
const [url, prefix, width="1440", every="1800"] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox"] });
const p = await b.newPage(); await p.setViewport({ width: +width, height: 1800 });
await p.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
await p.evaluate(async () => { document.documentElement.style.scrollBehavior = "auto"; for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); } });
const H = await p.evaluate(() => document.body.scrollHeight);
let i = 0;
for (let y = 0; y < H; y += +every) { await p.evaluate((y) => scrollTo(0, y), y); await new Promise(r => setTimeout(r, 500)); await p.screenshot({ path: `${prefix}-${String(i++).padStart(2, "0")}.png` }); }
console.log("slices", i, "H", H);
await b.close();
