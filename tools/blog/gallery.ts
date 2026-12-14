/**
 * One page that shows every blog section as the theme draws it, with its name and its Markdown:
 *   npx tsx tools/blog/gallery.ts   →   theme/kadence-code/blog/blog-sections-preview.html
 * Uses the offline builder (blog-builder.html) so the look is exactly the theme's single-post.css.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import puppeteer from "puppeteer-core";
import { chromePath } from "../kadence/capture.ts";

const OUT = join(import.meta.dirname, "..", "..", "theme", "kadence-code", "blog");
const template = readFileSync(join(import.meta.dirname, "blog-template.md"), "utf8").replace(/^---[\s\S]*?---\s*/, "");

// Split into ::: sections (name, markdown) and the rest (plain Markdown).
const lines = template.split("\n");
const chunks: { name: string; md: string }[] = [];
let rest: string[] = [];
for (let i = 0; i < lines.length; i++) {
	const m = lines[i].match(/^:::\s*([a-z-]+)/i);
	if (!m) { rest.push(lines[i]); continue; }
	const body = [lines[i]];
	while (++i < lines.length) { body.push(lines[i]); if (/^:::\s*$/.test(lines[i])) break; }
	chunks.push({ name: m[1], md: body.join("\n") });
}
for (let i = chunks.length - 1; i >= 0; i--) if (chunks[i].name === "faq") chunks.splice(i, 1);
chunks.unshift({ name: "plain Markdown (headings, text, lists, table, quote, code, image)", md: rest.join("\n").trim() });

const browser = await puppeteer.launch({ executablePath: chromePath(), headless: true });
const page = await browser.newPage();
await page.goto("file://" + join(OUT, "blog-builder.html"));
const css = (await page.evaluate(`document.getElementById("blog-css").textContent`)) as string;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
let cards = "";
let toc = "";
for (const [i, c] of chunks.entries()) {
	const html = (await page.evaluate(`(() => { document.getElementById("md").value = ${JSON.stringify(c.md)}; document.getElementById("go").click(); return document.querySelector("#preview .sp-content").innerHTML; })()`)) as string;
	toc += `<a href="#s${i}">${esc(c.name.split(" ")[0])}</a>`;
	cards += `<section class="g-card" id="s${i}"><header><b>${i}. ${esc(c.name)}</b><details><summary>Markdown</summary><pre>${esc(c.md)}</pre></details></header><div class="sp"><article class="sp-content entry-content">${html}</article></div></section>\n`;
}
await browser.close();

writeFileSync(join(OUT, "blog-sections-preview.html"), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Blog sections: every design</title>
<style>
body{margin:0;background:#eef1f6;color:#16181d;font:15px/1.5 system-ui,sans-serif}
.g-top{position:sticky;top:0;z-index:5;padding:12px 24px;background:#fff;border-bottom:1px solid #dfe3ea}
.g-top h1{margin:0 0 6px;font-size:18px}.g-top nav{display:flex;flex-wrap:wrap;gap:6px}
.g-top nav a{padding:2px 9px;border-radius:99px;background:#eef1f6;color:#2f5bea;font-size:12px;font-weight:600;text-decoration:none}
main{max-width:860px;margin:0 auto;padding:24px}
.g-card{margin-bottom:22px;border:1px solid #dfe3ea;border-radius:12px;background:#fff;scroll-margin-top:90px}
.g-card>header{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;padding:10px 16px;border-bottom:1px solid #dfe3ea;background:#f7f9fc;border-radius:12px 12px 0 0}
.g-card summary{cursor:pointer;color:#5d6470;font-size:13px}.g-card pre{margin:8px 0 0;padding:10px;background:#16181d;color:#e6e9ef;border-radius:8px;font-size:12px;white-space:pre-wrap}
.g-card .sp{padding:8px 24px 20px}
</style><style>${css}</style></head><body>
<div class="g-top"><h1>Blog sections: every design (${chunks.length - 1} sections). Tell me the number or name to change, remove or add.</h1><nav>${toc}</nav></div>
<main>${cards}</main></body></html>`);
console.log(`${chunks.length} cards → theme/kadence-code/blog/blog-sections-preview.html`);
