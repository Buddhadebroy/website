/**
 * Checks block code in the local WordPress's block editor (tools/cli.ts dev): every block must be valid (what the
 * editor would save is what the file holds) and known.
 *
 *   npx tsx tools/blog/validate.ts <file-or-dir>…
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import puppeteer from "puppeteer-core";
import { chromePath } from "../kadence/capture.ts";
import { DEV_URL } from "../dev/dev.ts";

const files = process.argv.slice(2).flatMap((a) => (statSync(a).isDirectory() ? readdirSync(a).filter((f) => f.endsWith(".html")).map((f) => join(a, f)) : [a]));
const b = await puppeteer.launch({ executablePath: chromePath(), headless: true });
const p = await b.newPage();
await p.goto(`${DEV_URL}/wp-login.php`, { waitUntil: "load" });
await p.type("#user_login", "admin");
await p.type("#user_pass", "admin");
await Promise.all([p.waitForNavigation({ waitUntil: "load" }), p.click("#wp-submit")]);
await p.goto(`${DEV_URL}/wp-admin/post-new.php`, { waitUntil: "networkidle2", timeout: 120000 });
await p.waitForFunction("window.wp && wp.blocks && wp.blocks.getBlockTypes().length > 50", { timeout: 120000 });
// Plugins' blocks (the VuloPilot FAQ …) register a little later than the core ones.
await p.waitForFunction("wp.blocks.getBlockType('vulopilot/faq')", { timeout: 20000 }).catch(() => console.log("note: the VuloPilot FAQ block is not registered here: " + "its blocks show as unknown"));
await p.waitForFunction("wp.blocks.getBlockType('uagb/info-box')", { timeout: 20000 }).catch(() => console.log("note: Spectra (Ultimate Addons for Gutenberg) is not active here: its blocks show as unknown"));
let bad = 0;
for (const f of files) {
	const code = readFileSync(f, "utf8");
	const r = (await p.evaluate(`(() => {
		const out = [];
		const walk = (bs) => bs.forEach((x) => {
			if (x.name === "core/missing") out.push("unknown block " + x.attributes.originalName);
			else if (x.name === "core/freeform" && x.attributes.content && x.attributes.content.trim()) out.push("loose HTML: " + x.attributes.content.trim().slice(0, 80));
			else if (!x.isValid) {
				const s = wp.blocks.getSaveContent(x.name, x.attributes, x.innerBlocks);
				out.push("invalid " + x.name + ": expected " + s.slice(0, 160) + " | got " + (x.originalContent || "").slice(0, 160));
			}
			walk(x.innerBlocks || []);
		});
		walk(wp.blocks.parse(${JSON.stringify(code)}));
		return out;
	})()`)) as string[];
	if (r.length) { bad++; console.log(`✗ ${f}\n   ${[...new Set(r)].slice(0, 6).join("\n   ")}`); }
}
console.log(`${files.length - bad}/${files.length} files valid`);
await b.close();
