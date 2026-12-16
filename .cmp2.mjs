import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/opt/google/chrome/chrome", headless: true, args: ["--no-sandbox"] });
for (const url of process.argv.slice(3)) {
  const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
  await p.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
  console.log(url, JSON.stringify(await p.evaluate((t) => {
    const h = [...document.querySelectorAll("h2,h3")].find((e) => e.textContent.trim().startsWith(t));
    const res = []; let e = h;
    for (let i = 0; i < 6 && e; i++, e = e.parentElement) { const cs = getComputedStyle(e);
      res.push([e.tagName, e.className.slice(0, 90), Math.round(e.getBoundingClientRect().width), cs.display, cs.gridTemplateColumns.slice(0,60), cs.columnGap, cs.paddingLeft, cs.paddingRight, cs.maxWidth]); }
    return res;
  }, process.argv[2]), null, 0).replace(/\],\[/g, "],\n["));
}
await b.close();
