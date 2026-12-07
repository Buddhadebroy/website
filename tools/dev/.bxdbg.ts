import puppeteer from "puppeteer-core";
import { readFileSync } from "node:fs";
const b = await puppeteer.launch({ executablePath: process.env.HOME + "/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome", headless: true });
const p = await b.newPage(); await p.setViewport({ width: +process.argv[3], height: 900 });
await p.goto("http://localhost:8088/", { waitUntil: "networkidle2", timeout: 120000 });
await p.addStyleTag({ content: readFileSync(process.argv[2], "utf8") });
await p.evaluate(() => (document.querySelector(".bxc .bx-0 .bx-a") as HTMLElement).scrollIntoView({ block: "center" }));
await new Promise((r) => setTimeout(r, 1500));
console.log(await p.evaluate(() => {
	const a = document.querySelector(".bxc .bx-0 .bx-a") as HTMLElement;
	const r = a.getBoundingClientRect(); const top = document.elementFromPoint(r.left + 10, r.top + 10) as HTMLElement;
	const cs = getComputedStyle(a);
	const col = a.closest(".bx-tx")!.firstElementChild as HTMLElement; const ccs = getComputedStyle(col);
	const anc: string[] = []; let e: HTMLElement | null = a.parentElement; while (e && !e.matches(".bxc")) { const s = getComputedStyle(e); anc.push(`${String(e.className).slice(0, 50)} pos=${s.position} ov=${s.overflow} op=${s.opacity} z=${s.zIndex} tr=${s.transform.slice(0, 20)}`); e = e.parentElement; }
	return { top: top ? String(top.className).slice(0, 80) + " " + top.tagName : "none", r: [r.left, r.top], vis: cs.visibility, op: cs.opacity, color: cs.color, colPad: ccs.paddingBottom, anc };
}));
await b.close();
