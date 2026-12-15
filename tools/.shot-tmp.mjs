import puppeteer from "puppeteer-core";
const [url, out, width="1440", hover=""] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox", "--allow-file-access-from-files"] });
const p = await b.newPage(); await p.setViewport({ width: +width, height: 900 });
await p.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); } scrollTo(0, 0); });
await new Promise(r => setTimeout(r, 800));
if (hover) { await p.hover(hover).catch(e => console.log("hover fail", e.message)); await new Promise(r => setTimeout(r, 900)); await p.screenshot({ path: out }); }
else { const h = await p.evaluate(() => document.body.scrollHeight); console.log("height", h); await p.screenshot({ path: out, fullPage: h < 15000 }); }
await b.close();
