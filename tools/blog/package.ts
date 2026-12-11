/**
 * The blog kit for the user, in theme/kadence-code/blog/:
 *   blog-builder.html     the offline Blog Builder (Markdown → block code), one file: blocks.js + design.js and the theme's
 *                         single-post.css inside it (for its preview)
 *   blog-template.md      the Markdown format, every section once
 *   blog-sections.html    the template's block code (paste in a draft post to see every section on the site)
 *   CHATGPT-PROMPT.md     the prompt that turns a draft into the Markdown
 *   GUIDE.md              the daily flow and every section
 *
 *   npx tsx tools/blog/package.ts
 */
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { blogMarkdown } from "./node.ts";

const HERE = import.meta.dirname;
const ROOT = join(HERE, "..", "..");
const OUT = join(ROOT, "theme", "kadence-code", "blog");
mkdirSync(OUT, { recursive: true });

const script = (s: string) => s.replace(/<\/script/gi, "<\\/script");
const blocks = readFileSync(join(HERE, "blocks.js"), "utf8") + "\n" + readFileSync(join(HERE, "design.js"), "utf8");
const css = readFileSync(join(ROOT, "theme", "astra-child", "assets", "single-post", "single-post.css"), "utf8");
const template = readFileSync(join(HERE, "blog-template.md"), "utf8");
const page = readFileSync(join(HERE, "builder.html"), "utf8")
	.replace("/*BLOG_CSS*/", () => css.replace(/<\/style/gi, "<\\/style"))
	.replace("/*BLOCKS_JS*/", () => script(blocks))
	.replace('/*TEMPLATE_MD*/""', () => script(JSON.stringify(template)));
writeFileSync(join(OUT, "blog-builder.html"), page);
copyFileSync(join(HERE, "blog-template.md"), join(OUT, "blog-template.md"));
copyFileSync(join(HERE, "CHATGPT-PROMPT.md"), join(OUT, "CHATGPT-PROMPT.md"));
copyFileSync(join(HERE, "GUIDE.md"), join(OUT, "GUIDE.md"));
const demo = await blogMarkdown(template);
writeFileSync(join(OUT, "blog-sections.html"), demo.code);
console.log(`theme/kadence-code/blog/: blog-builder.html, blog-template.md, blog-sections.html, CHATGPT-PROMPT.md, GUIDE.md${demo.notes.length ? "\n  notes: " + demo.notes.join("; ") : ""}`);
