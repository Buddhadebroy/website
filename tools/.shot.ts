import puppeteer from "puppeteer-core";
import { chromePath } from "./kadence/capture.ts";
const [url, out, w, full] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: chromePath(), headless: true });
const p = await b.newPage(); await p.setViewport({ width: Number(w || 1440), height: 1400 });
await p.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
await p.screenshot({ path: out, fullPage: full === "full" });
await b.close();
