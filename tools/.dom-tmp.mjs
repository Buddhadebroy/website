import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox"] });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
await p.goto(process.argv[2], { waitUntil: "networkidle0" });
console.log(await p.evaluate(() => { const r=[]; let e=document.querySelector(".vf-ft-card"); while(e){ r.push(`${e.tagName}#${e.id}.${[...e.classList].slice(0,4).join(".")}`); e=e.parentElement;} return r.join("\n"); }));
await b.close();
