import puppeteer from "puppeteer-core";
import { chromePath } from "./kadence/capture.ts";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const S = process.argv[2];
const b = await puppeteer.launch({ executablePath: chromePath(), args: ["--no-sandbox"] });
await Promise.all(([["d", 1440, 900], ["m", 390, 844]] as const).map(async ([n, w, h]) => {
  const p = await b.newPage();
  await p.setViewport({ width: w, height: h });
  await p.goto(pathToFileURL(resolve("website/multivendorx/index.html")).href, { waitUntil: "load" });
  await p.addStyleTag({ content: ".rv,.rv.l,.rv.r,.rv.s{opacity:1!important;transform:none!important}" });
  await new Promise((r) => setTimeout(r, 1000));
  const y = (await p.evaluate(`document.querySelector("section#migrate").getBoundingClientRect().top+scrollY`)) as number;
  await p.screenshot({ path: `${S}/shots/a-${n}-top.png`, clip: { x: 0, y: 0, width: w, height: n === "m" ? 1400 : 900 }, captureBeyondViewport: true });
  await p.screenshot({ path: `${S}/shots/a-${n}-mig.png`, clip: { x: 0, y: y - 40, width: w, height: n === "m" ? 940 : 900 }, captureBeyondViewport: true });
}));
await b.close();
