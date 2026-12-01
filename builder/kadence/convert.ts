/**
 * Static HTML → Kadence block editor code.
 *
 *   child-themes/<site>/kadence/pages/<page>.html      paste into the page (Code editor)
 *   child-themes/<site>/kadence/patterns/<name>.html   header, footer and shared parts (synced patterns)
 *   child-themes/<site>/kadence/manifest.json          page title, slug and file for every page
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseDocument } from "htmlparser2";
import { findOne, textContent } from "domutils";
import type { ChildNode, Element } from "domhandler";
import { DIST, SITES, loadSite } from "../lib/paths.ts";
import { log } from "../lib/log.ts";
import { icon } from "../site/build-site.ts";
import { idMaker } from "./ids.ts";
import { rewriter, rewriteTree, type Rewriter } from "./rewrite.ts";
import { isElement } from "./mappers/classify.ts";
import { topBlocks } from "./mappers/index.ts";
import type { ConvertContext } from "./mappers/context.ts";
import { GraphicRegistry } from "../graphics/registry.ts";
import { matcher } from "../graphics/selector.ts";

export interface KadenceOptions {
  /** Live site address, e.g. https://multivendorx.com. Without it links are root-relative (/pricing/). */
  siteUrl?: string;
}

export interface Converted {
  code: string;
  stats: ConvertContext["stats"];
}

/** Page key: index.html → home, pricing.html → pricing. */
export const pageKey = (file: string) => (file === "index.html" ? "home" : file.replace(/\.html$/, ""));

function convertNodes(nodes: ChildNode[], prefix: string, scope: string, rw: Rewriter, page?: string, graphics?: GraphicRegistry): Converted {
  const where = scope.replace(/^\w+:/, "");
  const ctx: ConvertContext = { prefix, nextId: idMaker(prefix, scope), page, graphics, where, stats: { blocks: 0, html: 0, graphics: 0 } };
  for (const n of nodes) if (isElement(n)) rewriteTree(n, rw);
  return { code: topBlocks(nodes, ctx).join("\n\n") + "\n", stats: ctx.stats };
}

/** A full page: converts what is inside <main>. */
export function convertPage(html: string, prefix: string, key: string, rw: Rewriter, graphics?: GraphicRegistry): Converted & { title: string } {
  const doc = parseDocument(html, { decodeEntities: false });
  const main = findOne((e) => e.name === "main", doc.children, true);
  const body = findOne((e) => e.name === "body", doc.children, true);
  const titleEl = findOne((e) => e.name === "title", doc.children, true);
  const nodes = (main ?? body)?.children ?? doc.children;
  return { ...convertNodes(nodes, prefix, `page:${key}`, rw, key, graphics), title: titleEl ? textContent(titleEl).trim() : key };
}

/** A fragment such as the header or a shared part. */
export function convertFragment(html: string, prefix: string, name: string, rw: Rewriter, graphics?: GraphicRegistry): Converted {
  return convertNodes(parseDocument(html, { decodeEntities: false }).children, prefix, `pattern:${name}`, rw, undefined, graphics);
}

export const themeUrl = (slug: string, siteUrl?: string) => `${(siteUrl ?? "").replace(/\/$/, "")}/wp-content/themes/${slug}`;

/** Static pages of a site folder (every .html file in it, except 404 pages). */
export function sitePages(site: string, skip: string[] = []) {
  return readdirSync(join(SITES, site))
    .filter((f) => f.endsWith(".html") && !/^404/.test(f) && !skip.includes(f))
    .sort((a, b) => (a === "index.html" ? -1 : b === "index.html" ? 1 : a.localeCompare(b)));
}

export async function buildKadence(site: string, opts: KadenceOptions = {}) {
  const config = await loadSite(site);
  const { prefix, slug } = config.theme;
  const rw = rewriter(themeUrl(slug, opts.siteUrl), opts.siteUrl ? opts.siteUrl.replace(/\/?$/, "/") : "/");
  const out = join(DIST, site, "kadence");
  rmSync(out, { recursive: true, force: true });
  mkdirSync(join(out, "pages"), { recursive: true });
  mkdirSync(join(out, "patterns"), { recursive: true });
  log.step(`Kadence · ${config.name}`);
  const graphics = new GraphicRegistry(prefix, matcher(config.graphics), themeUrl(slug, opts.siteUrl));

  const navOf = new Map(config.pages(contextless(site)).map((p) => [p.file, p.nav]));
  const manifest: Record<string, unknown>[] = [];
  let blocks = 0;
  let html = 0;
  let graphicUses = 0;

  for (const file of sitePages(site, config.theme.skipPages)) {
    const key = pageKey(file);
    const page = convertPage(readFileSync(join(SITES, site, file), "utf8"), prefix, key, rw, graphics);
    writeFileSync(join(out, "pages", `${key}.html`), page.code);
    blocks += page.stats.blocks;
    html += page.stats.html;
    graphicUses += page.stats.graphics;
    manifest.push({
      key,
      title: page.title.split(" | ")[0].split(": ")[0],
      slug: key,
      frontPage: key === "home" || undefined,
      file: `pages/${key}.html`,
      nav: navOf.get(file) || undefined,
      blocks: page.stats.blocks,
      htmlBlocks: page.stats.html,
      graphics: page.stats.graphics,
    });
  }
  log.ok(`${manifest.length} pages → child-themes/${site}/kadence/pages/`);

  // Patterns: header, footer and the shared parts in src/partials or src/parts.
  const src = join(SITES, site, "src");
  const patterns: Record<string, string> = {};
  if (existsSync(join(src, "header.html"))) {
    // {ON_features} → kit-nav-features: the theme marks the current menu item.
    patterns.header = readFileSync(join(src, "header.html"), "utf8").replace(/\{ON_([\w-]+)\}/g, "kit-nav-$1");
  }
  if (existsSync(join(src, "footer.html"))) patterns.footer = readFileSync(join(src, "footer.html"), "utf8");
  for (const dir of ["partials", "parts"]) {
    if (!existsSync(join(src, dir))) continue;
    for (const f of readdirSync(join(src, dir)).filter((f) => f.endsWith(".html")).sort()) {
      patterns[f.replace(/\.html$/, "")] ??= readFileSync(join(src, dir, f), "utf8");
    }
  }
  for (const [name, raw] of Object.entries(patterns)) {
    const p = convertFragment(icon(raw), prefix, name, rw, graphics);
    writeFileSync(join(out, "patterns", `${name}.html`), p.code);
    blocks += p.stats.blocks;
    html += p.stats.html;
    graphicUses += p.stats.graphics;
  }
  log.ok(`${Object.keys(patterns).length} patterns → child-themes/${site}/kadence/patterns/`);

  writeFileSync(
    join(out, "manifest.json"),
    JSON.stringify({ site: config.name, theme: slug, siteUrl: opts.siteUrl ?? null, headerPattern: `${config.name} Header`, footerPattern: `${config.name} Footer`, pages: manifest, patterns: Object.keys(patterns) }, null, 2) + "\n",
  );
  writeFileSync(join(out, "README.md"), readme(config.name, slug, manifest, Object.keys(patterns)));
  const pct = Math.round((blocks / Math.max(1, blocks + html)) * 100);
  log.info(`${blocks} Kadence blocks, ${html} Custom HTML blocks (${pct}% native)`);
  log.ok(`${graphics.defs.size} graphic blocks, used ${graphicUses} times (theme: blocks/)`);
  return { pages: manifest.length, patterns: Object.keys(patterns).length, blocks, html, graphics };
}

/** Page list without reading src files (nav names only). */
function contextless(site: string) {
  const fail = () => "";
  return { dir: join(SITES, site), read: fail, exists: () => true, list: () => [], ver: fail, header: fail };
}

function readme(name: string, slug: string, pages: Record<string, unknown>[], patterns: string[]) {
  const rows = pages.map((p) => `| ${p.title} | \`${p.slug}\`${p.frontPage ? " (front page)" : ""} | \`${p.file}\` |`).join("\n");
  return `# ${name}: Kadence block code

Made by \`npm run theme\`. Do not edit these files: change the HTML site and build again.

## 1. Theme
Install Astra and Kadence Blocks, then upload and activate \`../theme/${slug}-*.zip\`.

## 2. Header and footer
Appearance → Editor → Patterns → Add new pattern, **Synced**:

| Pattern name | Paste |
|---|---|
| \`${name} Header\` | \`patterns/header.html\` |
| \`${name} Footer\` | \`patterns/footer.html\` |

The theme finds them by name and uses them in place of the Astra header and footer.
Other files in \`patterns/\` (${patterns.filter((p) => p !== "header" && p !== "footer").join(", ") || "none"}) are already inside the pages. Make them synced patterns only if you want to reuse them.

## 3. Pages
For each row: Pages → Add new, set the title and slug, open the ⋮ menu → **Code editor** (Ctrl+Shift+Alt+M), paste the file, save.
Set the front page in Settings → Reading.

| Title | Slug | File |
|---|---|---|
${rows}

Each page carries its own key, so the theme loads the right CSS and JS even if you use a different slug.

## Graphics
UI mockups, dashboards and drawings are custom blocks from the theme (category "${name} graphics", names like
\`g-…\`). Select one and edit its texts and colours in the sidebar. The block code only stores values you changed.
`;
}
