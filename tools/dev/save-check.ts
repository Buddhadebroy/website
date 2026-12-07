/**
 * Does editing a page in the block editor break its design on the site? For every page (local WordPress, `dev <site>`):
 *   1. the site, before: screenshot and the box of every section
 *   2. the editor: invalid blocks
 *   3. EDIT: one text in every section changes (its first word wrapped in <span class="kit-edit-test">, which looks the
 *      same) and the page is saved, so the editor writes every block again: every edit must reach the site, and the
 *      site must look the same (pixels, section boxes)
 *   4. DUPLICATE: a section is duplicated and saved, the page is opened again and saved again (Kadence renames
 *      duplicate block IDs on opening): the IDs must stay unique and in the converter's form, the copy must be as
 *      tall as the original, nothing else may move
 *   5. the original page content is put back exactly (REST API)
 * Report: theme/kadence-code/<site>/.build/save-check/report.json, pictures <page>-before.png / -edit.png / -dup.png.
 *
 *   npx tsx tools/dev/save-check.ts <site> [page …]
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import puppeteer, { type Browser, type Page } from "puppeteer-core";
import { buildDir } from "../lib/paths.ts";
import { chromePath } from "../kadence/capture.ts";
import { DEV_URL } from "./dev.ts";

const site = process.argv[2];
const only = process.argv.slice(3);
if (!site) {
	console.error("Usage: npx tsx tools/dev/save-check.ts <site> [page …]");
	process.exit(1);
}
const manifest = JSON.parse(readFileSync(join(buildDir(site), "manifest.json"), "utf8")) as { pages: { key: string; slug: string }[] };
const out = join(buildDir(site), "save-check");
mkdirSync(out, { recursive: true });
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const STILL = "*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}#wpadminbar{display:none!important}html{margin-top:0!important}";
const MARK = "kit-edit-test"; // a class on a span around the first word: a real edit that shows nothing

const b: Browser = await puppeteer.launch({ executablePath: chromePath(), headless: true, protocolTimeout: 600000 });
b.on("targetcreated", async (t) => {
	const p = await t.page().catch(() => null);
	await p?.evaluateOnNewDocument("window.__name = (f) => f").catch(() => {});
});

/** The site, logged out (its own browser context): full screenshot, a small copy for the pixel diff, section boxes. */
async function front(url: string, file?: string) {
	const ctx = await b.createBrowserContext();
	const p = await ctx.newPage();
	await p.setViewport({ width: 1440, height: 900 });
	await p.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
	await p.goto(url + (url.includes("?") ? "&" : "?") + "nocache=" + Date.now(), { waitUntil: "networkidle2", timeout: 90000 });
	await p.addStyleTag({ content: STILL });
	await p.evaluate(`(async () => {
		await document.fonts.ready;
		for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 25)); }
		window.scrollTo(0, 0); await new Promise((r) => setTimeout(r, 500));
	})()`);
	const info = (await p.evaluate(`(() => {
		const c = document.querySelector(".entry-content");
		const secs = c ? [...c.children].filter((e) => !/^(STYLE|SCRIPT|LINK|NOSCRIPT)$/.test(e.tagName)).map((e) => { const r = e.getBoundingClientRect(); return { cls: (e.className || e.tagName).toString().split(" ").filter((x) => !/^(wp-block|kb-row-layout|alignfull|kt-|kb-)/.test(x)).slice(0, 3).join("."), y: Math.round(r.top + scrollY), h: Math.round(r.height), w: Math.round(r.width) }; }) : [];
		const marks = document.querySelectorAll(".entry-content .kit-edit-test").length;
		return { height: document.documentElement.scrollHeight, secs, marks };
	})()`)) as { height: number; secs: { cls: string; y: number; h: number; w: number }[]; marks: number };
	if (file) await p.screenshot({ path: file as `${string}.png`, fullPage: true });
	await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 0.25 });
	const small = Buffer.from(await p.screenshot({ fullPage: true }));
	await ctx.close();
	return { ...info, small };
}

/** Share of differing pixels between two screenshots. */
async function diff(a: Buffer, c: Buffer): Promise<number> {
	const p = await b.newPage();
	const url = (x: Buffer) => "data:image/png;base64," + x.toString("base64");
	const r = (await p.evaluate(`(async () => {
		const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
		const [i1, i2] = await Promise.all([load(${JSON.stringify(url(a))}), load(${JSON.stringify(url(c))})]);
		const w = Math.max(i1.width, i2.width), h = Math.max(i1.height, i2.height);
		const px = (img) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.drawImage(img, 0, 0); return g.getImageData(0, 0, w, h).data; };
		const d1 = px(i1), d2 = px(i2); let bad = 0;
		for (let n = 0; n < d1.length; n += 4) if (Math.abs(d1[n] - d2[n]) + Math.abs(d1[n + 1] - d2[n + 1]) + Math.abs(d1[n + 2] - d2[n + 2]) > 60) bad++;
		return bad / (w * h);
	})()`)) as number;
	await p.close();
	return r;
}

/** Sections that moved or changed size by more than `tol` px. */
function moved(a: { cls: string; y: number; h: number; w: number }[], c: typeof a, tol: number) {
	const res: string[] = [];
	if (a.length !== c.length) res.push(`sections ${a.length} → ${c.length}`);
	a.forEach((s, i) => {
		const t = c[i];
		if (t && (Math.abs(s.h - t.h) > tol || Math.abs(s.w - t.w) > 2)) res.push(`#${i + 1} ${s.cls || "?"}: ${s.w}×${s.h} → ${t.w}×${t.h}`);
	});
	return res;
}

/** In the editor: save and wait until saved. */
async function save(p: Page) {
	await p.evaluate(`(async () => {
		const d = wp.data;
		await d.dispatch("core/editor").savePost();
		for (let i = 0; i < 120 && (d.select("core/editor").isSavingPost() || d.select("core/editor").isAutosavingPost()); i++) await new Promise((r) => setTimeout(r, 250));
	})()`);
	await wait(800);
}

// Log in.
const ed = await b.newPage();
await ed.setViewport({ width: 1440, height: 1000 });
ed.on("dialog", (d) => void d.accept().catch(() => {}));
await ed.goto(`${DEV_URL}/wp-login.php`, { waitUntil: "networkidle2" });
await ed.type("#user_login", "admin");
await ed.type("#user_pass", "admin");
await Promise.all([ed.waitForNavigation({ waitUntil: "networkidle2" }), ed.click("#wp-submit")]);

const report: Record<string, unknown>[] = [];
for (const page of manifest.pages.filter((x) => !only.length || only.includes(x.key))) {
	const id = ((await (await fetch(`${DEV_URL}/wp-json/wp/v2/pages?slug=${page.slug}&_fields=id`)).json()) as { id: number }[])[0]?.id;
	if (!id) {
		console.log(`  ✗ ${page.key}: not in WordPress`);
		continue;
	}
	const url = `${DEV_URL}/${page.slug === "home" ? "" : page.slug + "/"}`;
	const before = await front(url, join(out, `${page.key}-before.png`));

	// Editor.
	const open = async () => {
		await ed.goto(`${DEV_URL}/wp-admin/post.php?post=${id}&action=edit`, { waitUntil: "load", timeout: 120000 });
		await ed.waitForFunction("window.wp?.data?.select('core/block-editor')?.getBlocks().length > 0", { timeout: 120000 });
		await ed.evaluate(`(() => { const d = wp.data; d.dispatch("core/preferences")?.set("core/edit-post", "welcomeGuide", false); d.dispatch("core/preferences")?.set("core", "welcomeGuide", false); })()`);
		await wait(5000);
	};
	const ids = async () => (await ed.evaluate(`(() => { const all = []; const walk = (bs) => bs.forEach((x) => { if (x.attributes.uniqueID) all.push(x.attributes.uniqueID); walk(x.innerBlocks); }); walk(wp.data.select("core/block-editor").getBlocks()); return all; })()`)) as string[];
	await open();
	const state = (await ed.evaluate(`(() => {
		const all = []; const walk = (bs) => bs.forEach((x) => { all.push(x); walk(x.innerBlocks); });
		walk(wp.data.select("core/block-editor").getBlocks());
		return { blocks: all.length, invalid: all.filter((x) => !x.isValid).map((x) => x.name + " " + (x.attributes.uniqueID || "")).slice(0, 8), original: wp.data.select("core/editor").getEditedPostAttribute("content") };
	})()`)) as { blocks: number; invalid: string[]; original: string };
	writeFileSync(join(out, `${page.key}-original.html`), state.original);
	const kitId = /^[a-z]+_?[0-9a-f]{6}_[0-9a-f]{4}$/;
	const ids0 = await ids();

	// 3. Edit one text per section.
	const edited = (await ed.evaluate(`(() => {
		const be = wp.data.select("core/block-editor"); let n = 0;
		const first = (bs) => { for (const x of bs) { const c = x.attributes.content; const t = typeof c === "string" ? c : (c && c.toString ? c.toString() : ""); if (t && t.replace(/<[^>]+>/g, "").trim().length > 1 && /(advancedheading|paragraph|heading|listitem)/.test(x.name)) return x; const f = first(x.innerBlocks); if (f) return f; } return null; };
		const tops = be.getBlocks().length === 1 ? be.getBlocks()[0].innerBlocks : be.getBlocks();
		for (const top of tops) { const t = first([top]); if (!t) continue; const c = t.attributes.content; const s = typeof c === "string" ? c : c.toString(); const w = s.replace(/^((?:<[^>]+>)*)([^<\\s]+)/, (m, tags, word) => tags + '<span class="${MARK}">' + word + '</span>'); if (w === s) continue; wp.data.dispatch("core/block-editor").updateBlockAttributes(t.clientId, { content: w }); n++; }
		return n;
	})()`)) as number;
	await save(ed);
	const afterEdit = await front(url, join(out, `${page.key}-edit.png`));
	const editDiff = await diff(before.small, afterEdit.small);
	const editMoved = moved(before.secs, afterEdit.secs, 2);

	// 4. Duplicate a section (the second one, inside the page wrapper when there is one), save, open again, save.
	const dupInfo = (await ed.evaluate(`(async () => {
		const be = wp.data.select("core/block-editor");
		const tops = be.getBlocks().length === 1 ? be.getBlocks()[0].innerBlocks : be.getBlocks();
		const sec = tops[Math.min(1, tops.length - 1)];
		if (!sec) return { index: -1 };
		await wp.data.dispatch("core/block-editor").duplicateBlocks([sec.clientId]);
		return { index: tops.indexOf(sec), name: sec.name };
	})()`)) as { index: number };
	await wait(1500);
	await save(ed);
	await open();
	await ed.evaluate(`(() => { const b = wp.data.select("core/block-editor").getBlocks()[0]; wp.data.dispatch("core/block-editor").updateBlockAttributes(b.clientId, { className: (b.attributes.className || "") }); wp.data.dispatch("core/editor").editPost({ title: wp.data.select("core/editor").getEditedPostAttribute("title") + "" }); })()`);
	await save(ed);
	const ids1 = await ids();
	const afterDup = await front(url, join(out, `${page.key}-dup.png`));
	const dupProblems: string[] = [];
	const dupIds = ids1.length - new Set(ids1).size;
	const renamed = ids1.filter((u) => !kitId.test(u)).length - ids0.filter((u) => !kitId.test(u)).length;
	if (dupIds) dupProblems.push(`${dupIds} duplicate block IDs`);
	if (renamed > 0) dupProblems.push(`${renamed} blocks renamed by Kadence`);
	// The site has one more section: without it the page is the original, and it is as tall as the section before it.
	if (dupInfo.index >= 0 && before.secs.length) {
		const B = before.secs, A = afterDup.secs;
		if (B.length === 1) {
			if (afterDup.height <= before.height) dupProblems.push("copy not shown");
		} else if (A.length !== B.length + 1) dupProblems.push(`sections ${B.length} → ${A.length}`);
		else {
			const fits = (j: number) => j > 0 && Math.abs(A[j].h - A[j - 1].h) <= 2 && moved(B, A.filter((_, i) => i !== j), 2).length === 0;
			const j = A.findIndex((_, i) => fits(i));
			if (j < 0) {
				const best = A.map((_, i) => ({ i, m: i > 0 ? moved(B, A.filter((_, x) => x !== i), 2) : ["-"] })).sort((x, y) => x.m.length - y.m.length)[0];
				dupProblems.push(`no section is a clean copy (closest: #${best.i}, ${A[best.i]?.h}px after a ${A[best.i - 1]?.h}px section)`, ...best.m.slice(0, 3));
			}
		}
	}

	// 5. Put the original back, exactly.
	await ed.evaluate(`wp.apiFetch({ path: "/wp/v2/pages/${id}", method: "POST", data: { content: ${JSON.stringify(state.original)} } })`);
	await wait(500);

	const problems: string[] = [];
	if (state.invalid.length) problems.push(`invalid: ${state.invalid.join(", ")}`);
	if (afterEdit.marks < edited) problems.push(`edits shown ${afterEdit.marks}/${edited}`);
	// A page a pixel or two shorter (text in an inline span rounds differently) shifts everything below it: not a change of design.
	const shiftOnly = editMoved.length === 0 && Math.abs(afterEdit.height - before.height) <= 4;
	if (editDiff > 0.003 && !shiftOnly) problems.push(`after edit ${(editDiff * 100).toFixed(2)}% of the page looks different`);
	if (editMoved.length) problems.push(`after edit: ${editMoved.slice(0, 4).join("; ")}`);
	problems.push(...dupProblems.map((p) => `duplicate: ${p}`));
	report.push({ page: page.key, id, blocks: state.blocks, invalid: state.invalid, edited, marks: afterEdit.marks, editDiff, editMoved, duplicated: dupInfo, dupProblems, problems });
	console.log(`  ${problems.length ? "✗" : "✓"} ${page.key.padEnd(26)} ${state.blocks} blocks · edits ${afterEdit.marks}/${edited} · after edit ${(editDiff * 100).toFixed(2)}% · duplicate ${dupProblems.length ? "✗" : "ok"}${problems.length ? "\n      " + problems.join("\n      ") : ""}`);
}
writeFileSync(join(out, "report.json"), JSON.stringify(report, null, 1));
await b.close();
