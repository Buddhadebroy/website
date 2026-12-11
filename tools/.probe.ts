import puppeteer from "puppeteer-core";
import { chromePath } from "./kadence/capture.ts";
const [, , url, w, js] = process.argv;
const b = await puppeteer.launch({ executablePath: chromePath(), headless: true });
const p = await b.newPage(); await p.setViewport({ width: Number(w), height: 900 });
await p.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
console.log(JSON.stringify(await p.evaluate(js), null, 1));
await b.close();
