/**
 * tools/blog/blocks.js from Node: post HTML → block code in the common blog structure, in headless Chrome (the same
 * code the offline builder runs). Used by tools/blog/convert.ts (live posts) and tools/kadence/convert.ts (a site's
 * own post pages, theme/kadence-code/<site>/posts/).
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import puppeteer from "puppeteer-core";
import { chromePath } from "../kadence/capture.ts";

/** blocks.js, sections.js (more Markdown sections), then design.js (the design step: each design at most twice per post). */
const load = async (page: { addScriptTag: (o: { content: string }) => Promise<unknown> }) => {
	for (const f of ["blocks.js", "sections.js", "design.js"]) await page.addScriptTag({ content: readFileSync(join(import.meta.dirname, f), "utf8") });
};

export type BlogResult = { code: string; notes: string[] };

export async function blogBlocks(html: Map<string, string>): Promise<Map<string, BlogResult>> {
	const out = new Map<string, BlogResult>();
	if (!html.size) return out;
	const browser = await puppeteer.launch({ executablePath: chromePath(), headless: true });
	try {
		const page = await browser.newPage();
		await page.setContent("<!doctype html><html><body></body></html>");
		await load(page);
		for (const [key, h] of html) out.set(key, (await page.evaluate(`BlogBlocks.fromHTML(${JSON.stringify(h)})`)) as BlogResult);
	} finally {
		await browser.close();
	}
	return out;
}

/** Markdown (tools/blog/blog-template.md) → block code, as the offline builder makes it. */
export async function blogMarkdown(md: string): Promise<BlogResult & { meta: Record<string, string> }> {
	const browser = await puppeteer.launch({ executablePath: chromePath(), headless: true });
	try {
		const page = await browser.newPage();
		await page.setContent("<!doctype html><html><body></body></html>");
		await load(page);
		return (await page.evaluate(`BlogBlocks.fromMarkdown(${JSON.stringify(md)})`)) as BlogResult & { meta: Record<string, string> };
	} finally {
		await browser.close();
	}
}
