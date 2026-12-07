import puppeteer from "puppeteer-core";
import { chromePath } from "./kadence/capture.ts";
const b = await puppeteer.launch({ executablePath: chromePath(), args: ["--no-sandbox"] });
const p = await b.newPage();
for (const w of [1440, 390]) { await p.setViewport({ width: w, height: 700 });
  await p.goto("http://localhost:8092/", { waitUntil: "networkidle0" });
  console.log(w, await p.evaluate(`document.documentElement.scrollWidth`));
  await p.screenshot({ path: `/tmp/claude-1000/s/722267456466/scratchpad/hd-vf-${w}.png`, clip: { x: 0, y: 0, width: w, height: 400 } });
}
await b.close();
