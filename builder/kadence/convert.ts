/**
 * Static HTML → Kadence block editor code (no Custom HTML blocks).
 *
 *   child-themes/<site>/kadence/pages/<page>.html        paste into the page (Code editor)
 *   child-themes/<site>/kadence/mega-menus/<name>.html   paste into Appearance → Mega Menus → <name>
 *   child-themes/<site>/kadence/header-top.html          paste into an Astra header widget (top bar)
 *   child-themes/<site>/kadence/footer.html              paste into an Astra footer widget
 *   child-themes/<site>/kadence/manifest.json            pages, mega menus and the menu
 */
import { existsSync, mkdirSync, readFileSync, rmSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseDocument } from "htmlparser2";
import { findAll, findOne, textContent } from "domutils";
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
import { SvgStore } from "./svg-store.ts";

export interface KadenceOptions {
  /** Live site address, e.g. https://multivendorx.com. Without it links are root-relative (/pricing/). */
  siteUrl?: string;
}

export interface Converted {
  code: string;
  stats: ConvertContext["stats"];
  scripts: string[];
}

export interface KadenceResult {
  graphics: GraphicRegistry;
  svgs: SvgStore;
  /** Inline scripts per page key. */
  scripts: Record<string, string[]>;
}

/** Page key: index.html → home, pricing.html → pricing. */
export const pageKey = (file: string) => (file === "index.html" ? "home" : file.replace(/\.html$/, ""));

interface Shared {
  prefix: string;
  rw: Rewriter;
  graphics: GraphicRegistry;
  svgs: SvgStore;
}

function convertNodes(nodes: ChildNode[], scope: string, s: Shared, page?: string): Converted {
  const where = scope.replace(/^\w+:/, "");
  const ctx: ConvertContext = { prefix: s.prefix, nextId: idMaker(s.prefix, scope), page, graphics: s.graphics, svgs: s.svgs, scripts: [], where, stats: { blocks: 0, graphics: 0 } };
  for (const n of nodes) if (isElement(n)) rewriteTree(n, s.rw);
  return { code: topBlocks(nodes, ctx).join("\n\n") + "\n", stats: ctx.stats, scripts: ctx.scripts };
}

/** A full page: converts what is inside <main>. */
function convertPage(html: string, key: string, s: Shared): Converted & { title: string } {
  const doc = parseDocument(html, { decodeEntities: false });
  const main = findOne((e) => e.name === "main", doc.children, true);
  const body = findOne((e) => e.name === "body", doc.children, true);
  const titleEl = findOne((e) => e.name === "title", doc.children, true);
  const nodes = (main ?? body)?.children ?? doc.children;
  return { ...convertNodes(nodes, `page:${key}`, s, key), title: titleEl ? textContent(titleEl).trim() : key };
}

export const themeUrl = (slug: string, siteUrl?: string) => `${(siteUrl ?? "").replace(/\/$/, "")}/wp-content/themes/${slug}`;

/** Static pages of a site folder (every .html file in it, except 404 pages). */
export function sitePages(site: string, skip: string[] = []) {
  return readdirSync(join(SITES, site))
    .filter((f) => f.endsWith(".html") && !/^404/.test(f) && !skip.includes(f))
    .sort((a, b) => (a === "index.html" ? -1 : b === "index.html" ? 1 : a.localeCompare(b)));
}

const hasClass = (el: Element, re: RegExp) => (el.attribs.class ?? "").split(/\s+/).some((c) => re.test(c));
const slugOf = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const label = (el: Element) => textContent(el).replace(/\s+/g, " ").trim();

interface MenuItem {
  title: string;
  url: string;
  megaMenu?: string;
}

/**
 * Reads src/header.html: the top bar (anything before <header>), the menu items in <nav> with their mega
 * panels (an element whose class starts with "mega"), and the buttons (a.btn outside the nav).
 */
function readHeader(raw: string, rw: Rewriter) {
  const doc = parseDocument(icon(raw.replace(/\{ON_[\w-]+\}/g, "")), { decodeEntities: false });
  const header = findOne((e) => e.name === "header", doc.children, true);
  const top = doc.children.slice(0, header ? doc.children.indexOf(header) : 0).filter(isElement);
  const nav = header ? findOne((e) => e.name === "nav", header.children, true) : null;
  const menu: MenuItem[] = [];
  const megas: { key: string; title: string; el: Element }[] = [];
  for (const item of nav ? nav.children.filter(isElement) : []) {
    const link = findOne((e) => e.name === "a" || e.name === "button", [item], true);
    if (!link) continue;
    const title = label(link);
    const mega = findOne((e) => hasClass(e, /^mega$/), item.children, true) ?? findOne((e) => hasClass(e, /^mega/) && e !== link, item.children, true);
    const entry: MenuItem = { title, url: link.attribs.href && link.attribs.href !== "#" ? rw.url(link.attribs.href) : "#" };
    if (mega) {
      const key = slugOf(title);
      megas.push({ key, title, el: mega });
      entry.megaMenu = key;
    }
    menu.push(entry);
  }
  const buttons = header
    ? findAll((e) => e.name === "a" && hasClass(e, /^btn$/) && !(nav && findOne((x) => x === e, [nav], true)), header.children).map((a) => ({
        title: label(a),
        url: rw.url(a.attribs.href ?? "#"),
      }))
    : [];
  return { top, menu, megas, buttons };
}

export async function buildKadence(site: string, opts: KadenceOptions = {}): Promise<KadenceResult> {
  const config = await loadSite(site);
  const { prefix, slug } = config.theme;
  const rw = rewriter(themeUrl(slug, opts.siteUrl), opts.siteUrl ? opts.siteUrl.replace(/\/?$/, "/") : "/");
  const out = join(DIST, site, "kadence");
  rmSync(out, { recursive: true, force: true });
  mkdirSync(join(out, "pages"), { recursive: true });
  log.step(`Kadence · ${config.name}`);
  const s: Shared = {
    prefix,
    rw,
    graphics: new GraphicRegistry(prefix, matcher(config.graphics), themeUrl(slug, opts.siteUrl)),
    svgs: new SvgStore(themeUrl(slug, opts.siteUrl)),
  };
  const scripts: Record<string, string[]> = {};
  let blocks = 0;
  let graphicUses = 0;
  const count = (c: Converted) => {
    blocks += c.stats.blocks;
    graphicUses += c.stats.graphics;
  };

  // Pages.
  const navOf = new Map(config.pages(contextless(site)).map((p) => [p.file, p.nav]));
  const pages: Record<string, unknown>[] = [];
  for (const file of sitePages(site, config.theme.skipPages)) {
    const key = pageKey(file);
    const page = convertPage(readFileSync(join(SITES, site, file), "utf8"), key, s);
    writeFileSync(join(out, "pages", `${key}.html`), page.code);
    if (page.scripts.length) scripts[key] = page.scripts;
    count(page);
    pages.push({
      key,
      title: page.title.split(" | ")[0].split(": ")[0],
      slug: key,
      frontPage: key === "home" || undefined,
      file: `pages/${key}.html`,
      nav: navOf.get(file) || undefined,
      blocks: page.stats.blocks,
      graphics: page.stats.graphics,
    });
  }
  log.ok(`${pages.length} pages → child-themes/${site}/kadence/pages/`);

  // Header: mega menus and the top bar. Footer.
  const src = join(SITES, site, "src");
  let header: ReturnType<typeof readHeader> | null = null;
  const megaMenus: Record<string, unknown>[] = [];
  if (existsSync(join(src, "header.html"))) {
    header = readHeader(readFileSync(join(src, "header.html"), "utf8"), rw);
    if (header.megas.length) mkdirSync(join(out, "mega-menus"), { recursive: true });
    for (const m of header.megas) {
      const c = convertNodes([m.el], `mega:${m.key}`, s);
      writeFileSync(join(out, "mega-menus", `${m.key}.html`), c.code);
      count(c);
      megaMenus.push({ key: m.key, title: m.title, file: `mega-menus/${m.key}.html` });
    }
    if (header.top.length) {
      const c = convertNodes(header.top, "fragment:header-top", s);
      writeFileSync(join(out, "header-top.html"), c.code);
      count(c);
    }
    log.ok(`${header.megas.length} mega menus, ${header.menu.length} menu items → child-themes/${site}/kadence/mega-menus/`);
  }
  if (existsSync(join(src, "footer.html"))) {
    const doc = parseDocument(icon(readFileSync(join(src, "footer.html"), "utf8")), { decodeEntities: false });
    const c = convertNodes(doc.children, "fragment:footer", s);
    writeFileSync(join(out, "footer.html"), c.code);
    count(c);
    log.ok(`footer → child-themes/${site}/kadence/footer.html`);
  }

  writeFileSync(
    join(out, "manifest.json"),
    JSON.stringify(
      {
        site: config.name,
        theme: slug,
        prefix,
        siteUrl: opts.siteUrl ?? "",
        megaMenuType: `${prefix}_mega_menu`,
        pages,
        megaMenus,
        menu: header?.menu ?? [],
        headerButtons: header?.buttons ?? [],
        headerTop: header?.top.length ? "header-top.html" : undefined,
        footer: existsSync(join(src, "footer.html")) ? "footer.html" : undefined,
      },
      null,
      2,
    ) + "\n",
  );
  writeFileSync(join(out, "README.md"), readme(config.name, slug, prefix, pages, megaMenus, header));
  log.info(`${blocks} Kadence blocks, 0 Custom HTML blocks`);
  log.ok(`${s.graphics.defs.size} graphics, used ${graphicUses} times (theme: graphic/parts/)`);
  return { graphics: s.graphics, svgs: s.svgs, scripts };
}

/** Page list without reading src files (nav names only). */
function contextless(site: string) {
  const fail = () => "";
  return { dir: join(SITES, site), read: fail, exists: () => true, list: () => [], ver: fail, header: fail };
}

function readme(
  name: string,
  slug: string,
  prefix: string,
  pages: Record<string, unknown>[],
  megas: Record<string, unknown>[],
  header: ReturnType<typeof readHeader> | null,
) {
  const rows = pages.map((p) => `| ${p.title} | \`${p.slug}\`${p.frontPage ? " (front page)" : ""} | \`${p.file}\` |`).join("\n");
  const menu = (header?.menu ?? [])
    .map((m) => `| ${m.title} | \`${m.url}\` | ${m.megaMenu ? `Mega Menu: **${megas.find((x) => x.key === m.megaMenu)?.title}**` : "–"} |`)
    .join("\n");
  const buttons = (header?.buttons ?? []).map((b) => `- **${b.title}** → \`${b.url}\``).join("\n");
  return `# ${name}: Kadence block code

Made by \`npm run build:theme ${slug.replace(/-astra-child$/, "")}\`. Do not edit these files: change the HTML site and build again.
Every file here is Kadence blocks (no Custom HTML). Graphics are the theme's **Graphic** block.

## 1. Theme
Install **Astra** and **Kadence Blocks**, then upload and activate \`../theme/${slug}-*.zip\`.
Settings → Permalinks → **Post name**.

## 2. Pages
For each row: Pages → Add new, set the title and slug, ⋮ menu → **Code editor** (Ctrl+Shift+Alt+M), paste the file, save.
Then Settings → Reading → A static page → **${pages.find((p) => p.frontPage)?.title ?? "Home"}**.

| Title | Slug | File |
|---|---|---|
${rows}

Each page carries its own key, so the theme loads the right CSS and JS even with a different slug.

## 3. Mega menus
Appearance → **Mega Menus** → Add new. Use the title below, ⋮ menu → **Code editor**, paste the file, publish.

${megas.map((m) => `- **${m.title}** → \`${m.file}\``).join("\n") || "- none"}

## 4. Menu
Appearance → Menus → create a menu, tick **Primary Menu**, add these items (Custom Links):

| Item | URL | Mega menu |
|---|---|---|
${menu || "| – | – | – |"}

For an item with a mega menu: open the item, tick **Enable Mega Menu** and pick its mega menu. Save.

## 5. Header (Astra header builder)
Appearance → Customize → Header Builder:
- Primary header: **Site Title & Logo** (left), **Primary Menu** (centre)${buttons ? ", **Button**s (right)" : ""}.
${buttons ? `${buttons}\n` : ""}${header?.top.length ? `- Top bar: add a **Widget** to the Above Header row, then in Appearance → Widgets → *Header Widget 1* paste \`header-top.html\` (see "Pasting block code" below).\n` : ""}
## 6. Footer (Astra footer builder)
Appearance → Customize → Footer Builder → Primary Footer: 1 column, **Full Width**, add **Widget 1** (remove the Copyright row if you like).
Appearance → Widgets → *Footer Widget 1*: paste \`footer.html\` (see below).

### Pasting block code into a widget area
Copy the whole file, click into the empty widget area and paste (Ctrl+V). WordPress turns the code into Kadence blocks.

## Graphics
UI mockups, drawings, form fields and videos are the **Graphic** block (\`${prefix}/graphic\`). Select one to pick
another graphic, change its colours or limit its width. Its HTML is in the theme: \`graphic/parts/<name>.php\`.
`;
}
