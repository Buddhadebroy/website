/**
 * Existing blog posts → the common blog structure (tools/blog/blocks.js), one file per post:
 *
 *   npx tsx tools/blog/convert.ts <site-domain>… [--dump <dir>]
 *
 * Reads each site's posts from its WordPress REST API (or <dir>/<domain>.all.json, a saved copy of
 * /wp-json/wp/v2/posts?per_page=100&_fields=id,slug,link,date,title,excerpt,content,categories,featured_media) and
 * writes theme/kadence-code/blog/<site>/<slug>.html (the block code to paste in the post's Code editor) and
 * theme/kadence-code/blog/<site>/README.md (every post: title, link, category, excerpt, and what was left out).
 * The conversion runs in headless Chrome (the same code as the offline builder, tools/blog/builder.html): blocks.js,
 * then design.js (Kadence designs, each at most once per post; never Spectra or Rank Math).
 * A post designed by hand, tools/blog/drafts/<site>/<slug>.html, is used as it is (its .js beside it made it in the editor).
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { blogBlocks } from "./node.ts";

const ROOT = join(import.meta.dirname, "..", "..");
const OUT = join(ROOT, "theme", "kadence-code", "blog");

type Post = { id: number; slug: string; link: string; date: string; title: { rendered: string }; excerpt: { rendered: string }; content: { rendered: string }; categories: number[]; featured_media: number };

const args = process.argv.slice(2);
const dumpAt = args.indexOf("--dump");
const dump = dumpAt >= 0 ? args.splice(dumpAt, 2)[1] : "";
const domains = args;
if (!domains.length) {
	console.error("usage: npx tsx tools/blog/convert.ts <domain>… [--dump <dir>]");
	process.exit(1);
}

async function json<T>(url: string): Promise<T> {
	const r = await fetch(url, { headers: { "user-agent": "blog-converter" } });
	if (!r.ok) throw new Error(`${url}: ${r.status}`);
	return (await r.json()) as T;
}

async function posts(domain: string): Promise<Post[]> {
	const file = dump && join(dump, `${domain}.all.json`);
	if (file && existsSync(file)) return JSON.parse(readFileSync(file, "utf8"));
	const all: Post[] = [];
	for (let page = 1; ; page++) {
		const r = await fetch(`https://${domain}/wp-json/wp/v2/posts?per_page=100&page=${page}&_fields=id,slug,link,date,title,excerpt,content,categories,featured_media`, { headers: { "user-agent": "blog-converter" } });
		if (!r.ok) break;
		const got = (await r.json()) as Post[];
		all.push(...got);
		if (got.length < 100) break;
	}
	return all;
}

const strip = (h: string) => h.replace(/<[^>]+>/g, "").replace(/&#8217;/g, "’").replace(/&#8216;/g, "‘").replace(/&#8220;/g, "“").replace(/&#8221;/g, "”").replace(/&#8211;/g, "–").replace(/&#8212;/g, "—").replace(/&#038;|&amp;/g, "&").replace(/&#8230;|\[&hellip;\]/g, "…").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();

for (const domain of domains) {
	const site = domain.replace(/^www\./, "").split(".")[0];
	const list = await posts(domain);
	let cats: Record<number, string> = {};
	try {
		const c = await json<{ id: number; name: string }[]>(`https://${domain}/wp-json/wp/v2/categories?per_page=100&_fields=id,name`);
		cats = Object.fromEntries(c.map((x) => [x.id, x.name]));
	} catch { /* offline: no category names */ }
	const dir = join(OUT, site);
	rmSync(dir, { recursive: true, force: true });
	mkdirSync(dir, { recursive: true });
	const index: string[] = [
		`# ${site}: ${list.length} blog posts in the common blog structure`,
		"",
		"Each file is one post's content. In WordPress: open the post → ⋮ → Code editor → select all → paste the file → Exit code editor → Update.",
		"The design comes from the theme (assets/single-post/single-post.css): nothing in the code sets a colour or a size.",
		"Needs the Kadence Blocks and VuloPilot plugins active (Rank Math and Spectra are not used). Each post uses every design at most once.",
		"",
		"| Post | File | Category | Left out |",
		"|---|---|---|---|",
	];
	let left = 0;
	const done = await blogBlocks(new Map(list.map((p) => [p.slug, p.content.rendered])));
	for (const p of list) {
		const hand = join(import.meta.dirname, "drafts", site, `${p.slug}.html`);
		// A hand-made draft is used as it is, unless it still holds Spectra or Rank Math blocks (never used now).
		const own = existsSync(hand) ? readFileSync(hand, "utf8") : "";
		const r = own && !/<!-- wp:(uagb|rank-math)\//.test(own) ? { code: own, notes: [] } : done.get(p.slug)!;
		writeFileSync(join(dir, `${p.slug}.html`), r.code);
		left += r.notes.length;
		const cat = p.categories.map((c) => cats[c]).filter(Boolean).join(", ");
		index.push(`| [${strip(p.title.rendered).replace(/\|/g, "\\|")}](${p.link}) | ${p.slug}.html | ${cat} | ${r.notes.length ? r.notes.map((n) => n.replace(/\|/g, "\\|")).join("<br>") : ""} |`);
	}
	writeFileSync(join(dir, "README.md"), index.join("\n") + "\n");
	console.log(`${site}: ${list.length} posts → theme/kadence-code/blog/${site}/ (${left} HTML pictures left out)`);
}
