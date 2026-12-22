import puppeteer from "puppeteer-core";
import { chromePath } from "./kadence/capture.ts";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { readFileSync } from "node:fs";
const S = process.argv[2];
const b = await puppeteer.launch({ executablePath: chromePath(), args: ["--no-sandbox"] });
await Promise.all(["A", "B", "C"].map(async (v) => {
  const p = await b.newPage();
  await p.setViewport({ width: 1440, height: 900 });
  await p.goto(pathToFileURL(resolve("website/multivendorx/index.html")).href, { waitUntil: "load" });
  await p.addStyleTag({ content: readFileSync(`${S}/${v}.css`, "utf8") + ".rv,.rv.l,.rv.r,.rv.s{opacity:1!important;transform:none!important}" });
  await new Promise((r) => setTimeout(r, 1200));
  await p.screenshot({ path: `${S}/shots/o-${v}.png`, fullPage: true });
}));
await b.close();
