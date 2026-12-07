import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: process.env.HOME + "/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome", headless: true });
const p = await b.newPage(); await p.evaluateOnNewDocument("window.__name = (f) => f"); await p.setViewport({ width: 1100, height: 900 });
await p.goto("http://localhost:8088/" + process.argv[2], { waitUntil: "networkidle2", timeout: 120000 });
const r = await p.evaluate(() => { const e = document.querySelector(".nc-tools")!; e.scrollIntoView({ block: "center" }); const r = e.getBoundingClientRect(); return { x: r.left, y: r.top + scrollY, w: r.width, h: r.height, body: document.body.className.split(" ").filter((c) => /^pg-|kit/.test(c)).join(" ") }; });
console.log(JSON.stringify(r));
await new Promise((x) => setTimeout(x, 800));
await p.screenshot({ path: process.argv[3], clip: { x: r.x - 10, y: r.y - 10, width: r.w + 20, height: r.h + 140 }, captureBeyondViewport: true });
await b.close();
