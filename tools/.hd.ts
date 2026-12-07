import puppeteer from "puppeteer-core";
import { chromePath } from "./kadence/capture.ts";
const b = await puppeteer.launch({ executablePath: chromePath(), args: ["--no-sandbox"] });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 260 });
for (const [n, u] of [["mvx", "http://localhost:8088/"], ["ntf", "http://localhost:8090/"], ["vf", "http://localhost:8092/"]]) {
  await p.goto(u, { waitUntil: "networkidle0" }).catch(e => console.log(n, e.message));
  await p.screenshot({ path: `/tmp/claude-1000/s/722267456466/scratchpad/hd-${n}.png` });
}
await b.close();
