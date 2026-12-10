import puppeteer from "puppeteer-core";
import { chromePath } from "./kadence/capture.ts";
const [, , out, w, ...pairs] = process.argv;
const b = await puppeteer.launch({ executablePath: chromePath(), headless: true });
for (const pr of pairs) {
  const i = pr.indexOf("="); const name = pr.slice(0, i), url = pr.slice(i + 1);
  const p = await b.newPage(); await p.setViewport({ width: Number(w), height: 900 });
  const errs: string[] = []; p.on("pageerror", (e) => errs.push(String(e).slice(0, 120)));
  try {
    await p.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
    for (let y = 0; y < 30000; y += 500) { await p.evaluate(`window.scrollTo(0,${y})`); await new Promise(r => setTimeout(r, 60)); }
    await p.evaluate(`window.scrollTo(0,0)`); await new Promise(r => setTimeout(r, 800));
    await p.screenshot({ path: `${out}/${name}.png`, fullPage: true });
    console.log(name, await p.evaluate(`document.documentElement.scrollHeight`), errs.join(" | "));
  } catch (e) { console.log(name, "FAIL", String(e).slice(0, 100)); }
  await p.close();
}
await b.close();
