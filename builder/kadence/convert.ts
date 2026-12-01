/**
 * Static HTML → Kadence block code (no Custom HTML blocks). Kadence prints the blocks, in the editor and on the
 * site, so the editor looks like the site.
 *
 *   child-themes/<site>/kadence/pages/<page>.html   paste into the page (Code editor)
 *   child-themes/<site>/kadence/manifest.json       pages, menu, header and footer
 *
 * The header (top bar, logo, menu with mega menus, buttons) and the footer go into the theme (data/header/),
 * which creates them in WordPress (see theme/skeleton/inc/header.php).
 *
 * Every element is read in headless Chrome first (capture.ts): its computed padding, margin, colours, fonts,
 * gaps and flex layout become the block's Kadence settings (style-map.ts). The rest (hover, animation, grid,
 * ::before …) stays in the site CSS, rewritten for the Kadence markup when the theme is built (css.ts).
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseDocument } from "htmlparser2";
import { findAll, findOne, textContent } from "domutils";
import render from "dom-serializer";
import type { ChildNode, Document, Element } from "domhandler";
import { DIST, SITES, loadSite } from "../lib/paths.ts";
import { log } from "../lib/log.ts";
import { idMaker } from "./ids.ts";
import { rewriter, rewriteTree, type Rewriter } from "./rewrite.ts";
import { isElement } from "./mappers/classify.ts";
import { topBlocks } from "./mappers/index.ts";
import type { ConvertContext } from "./mappers/context.ts";
import { GraphicRegistry } from "../graphics/registry.ts";
import { matcher } from "../graphics/selector.ts";
import { SvgStore } from "./svg-store.ts";
import { capture, closeBrowser, chromePath, revive, DEVICES, type Computed } from "./capture.ts";
import { dynamicRules, jsClasses, type DynamicRule, type Entry } from "./css.ts";
import { navigation, type MenuItem } from "./navigation.ts";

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
  /** Every converted element (for the CSS rewrite). */
  entries: Entry[];
  /** kit-s-<hash> class → inline style. */
  inlineCss: Map<string, string>;
  /** Header and footer block code for the theme (data/header/). */
  header: HeaderParts;
}

export interface HeaderParts {
  /** Top bar + header with {{navigation}} where the menu goes. */
  header?: string;
  /** Navigation links (kadence/navigation-link), mega menus inside. */
  navigation?: string;
  /** Kadence Navigation settings (post meta _kad_navigation_<key>). */
  navigationMeta?: Record<string, unknown>;
  footer?: string;
  menu: MenuItem[];
}

/** Page key: index.html → home, pricing.html → pricing. */
export const pageKey = (file: string) => (file === "index.html" ? "home" : file.replace(/\.html$/, ""));

interface Shared {
  prefix: string;
  rw: Rewriter;
  graphics: GraphicRegistry;
  svgs: SvgStore;
  dynamic: DynamicRule[];
  entries: Entry[];
  inlineCss: Map<string, string>;
}

function context(scope: string, s: Shared, computed: Map<string, Computed>, page?: string): ConvertContext {
  return {
    prefix: s.prefix,
    nextId: idMaker(s.prefix, scope),
    page,
    graphics: s.graphics,
    svgs: s.svgs,
    scripts: [],
    where: scope.replace(/^\w+:/, ""),
    stats: { blocks: 0, graphics: 0 },
    computed,
    dynamic: s.dynamic,
    entries: s.entries,
    inlineCss: s.inlineCss,
  };
}

export function convertNodes(nodes: ChildNode[], ctx: ConvertContext, rw: Rewriter): Converted {
  for (const n of nodes) if (isElement(n)) rewriteTree(n, rw);
  return { code: topBlocks(nodes, ctx).join("\n\n") + "\n", stats: ctx.stats, scripts: ctx.scripts };
}

/** data-kid="<n>" on every element of the body, so computed styles can be matched to elements. */
function mark(doc: Document) {
  let n = 0;
  const body = findOne((e) => e.name === "body", doc.children, true);
  for (const el of findAll(() => true, body ? body.children : doc.children)) el.attribs["data-kid"] = String(++n);
}

export const themeUrl = (slug: string, siteUrl?: string) => `${(siteUrl ?? "").replace(/\/$/, "")}/wp-content/themes/${slug}`;

/** Static pages of a site folder (every .html file in it, except 404 pages). */
export function sitePages(site: string, skip: string[] = []) {
  return readdirSync(join(SITES, site))
    .filter((f) => f.endsWith(".html") && !/^(404|\.)/.test(f) && !skip.includes(f))
    .sort((a, b) => (a === "index.html" ? -1 : b === "index.html" ? 1 : a.localeCompare(b)));
}

/** Local CSS and JS files a page loads. */
function pageFiles(doc: Document) {
  const local = (u?: string) => (u && !/^(?:[a-z]+:)?\/\//i.test(u) ? u.split(/[?#]/)[0].replace(/^\.\//, "") : null);
  const css = findAll((e) => e.name === "link" && /\bstylesheet\b/.test(e.attribs.rel ?? ""), doc.children).map((e) => local(e.attribs.href));
  const js = findAll((e) => e.name === "script" && !!e.attribs.src, doc.children).map((e) => local(e.attribs.src));
  return { css: css.filter(Boolean) as string[], js: js.filter(Boolean) as string[] };
}

/** The body's parts: what comes before <main> (top bar, header) and after it (footer). */
function bodyParts(doc: Document) {
  const body = findOne((e) => e.name === "body", doc.children, true);
  const kids = (body?.children ?? []).filter(isElement);
  const main = kids.find((e) => e.name === "main");
  const i = main ? kids.indexOf(main) : -1;
  const isSprite = (e: Element) => e.name === "svg" && !!findOne((x) => x.name === "symbol", e.children, true);
  const before = (i >= 0 ? kids.slice(0, i) : []).filter((e) => !isSprite(e) && e.name !== "script");
  const after = (i >= 0 ? kids.slice(i + 1) : []).filter((e) => e.name !== "script" && e.name !== "style");
  return { main, before, after };
}

export async function buildKadence(site: string, opts: KadenceOptions = {}): Promise<KadenceResult> {
  const config = await loadSite(site);
  const { prefix, slug } = config.theme;
  const dir = join(SITES, site);
  const rw = rewriter(themeUrl(slug, opts.siteUrl), opts.siteUrl ? opts.siteUrl.replace(/\/?$/, "/") : "/");
  const out = join(DIST, site, "kadence");
  rmSync(out, { recursive: true, force: true });
  mkdirSync(join(out, "pages"), { recursive: true });
  log.step(`Kadence · ${config.name}`);
  if (!chromePath()) log.warn("Chrome not found (set CHROME_PATH): blocks get no Kadence style settings, the CSS does all the styling.");

  const files = sitePages(site, config.theme.skipPages);
  const parse = (f: string) => parseDocument(readFileSync(join(dir, f), "utf8"), { decodeEntities: false });

  // Hover/JS rules of every CSS file the site uses.
  const cssFiles = new Set<string>();
  const jsFiles = new Set<string>();
  for (const file of files) {
    const f = pageFiles(parse(file));
    f.css.forEach((x) => cssFiles.add(x));
    f.js.forEach((x) => jsFiles.add(x));
  }
  const read = (f: string) => (existsSync(join(dir, f)) ? readFileSync(join(dir, f), "utf8") : "");
  const dynamic = dynamicRules([...cssFiles].map(read), jsClasses([...jsFiles].map(read)));

  const s: Shared = {
    prefix,
    rw,
    graphics: new GraphicRegistry(site, matcher(config.graphics), themeUrl(slug, opts.siteUrl)),
    svgs: new SvgStore(themeUrl(slug, opts.siteUrl)),
    dynamic,
    entries: [],
    inlineCss: new Map(),
  };
  const scripts: Record<string, string[]> = {};
  let blocks = 0;
  let graphicUses = 0;
  let styled = 0;
  const count = (c: Converted) => {
    blocks += c.stats.blocks;
    graphicUses += c.stats.graphics;
  };

  // Pages.
  const navOf = new Map(config.pages(contextless(site)).map((p) => [p.file, p.nav]));
  const pages: Record<string, unknown>[] = [];
  let header: HeaderParts = { menu: [] };
  for (const file of files) {
    const key = pageKey(file);
    const doc = parse(file);
    mark(doc);
    const marked = render(doc, { decodeEntities: false } as never);
    const computed = await cachedCapture(marked, pageFiles(doc), dir, key, join(DIST, site, ".capture-cache"));
    styled += computed.size;
    const titleEl = findOne((e) => e.name === "title", doc.children, true);
    const title = titleEl ? textContent(titleEl).trim() : key;
    const { main, before, after } = bodyParts(doc);
    const page = convertNodes(main?.children ?? [], context(`page:${key}`, s, computed, key), rw);
    writeFileSync(join(out, "pages", `${key}.html`), page.code);
    if (page.scripts.length) scripts[key] = page.scripts;
    count(page);
    pages.push({
      key,
      title: title.split(" | ")[0].split(": ")[0],
      slug: key,
      frontPage: key === "home" || undefined,
      file: `pages/${key}.html`,
      nav: navOf.get(file) || undefined,
      blocks: page.stats.blocks,
      graphics: page.stats.graphics,
    });
    // Header and footer: from the home page.
    if (key === "home") header = headerParts(before, after, (scope, nodes) => {
      const c = convertNodes(nodes, context(scope, s, computed), rw);
      count(c);
      return c.code;
    }, rw, s, computed);
  }
  await closeBrowser();
  log.ok(`${pages.length} pages → child-themes/${site}/kadence/pages/`);
  if (styled) log.info(`computed styles of ${styled} elements → Kadence settings`);
  if (header.navigation) log.ok(`header: ${header.menu.length} menu items (${header.menu.filter((m) => m.mega).length} mega menus), footer${header.footer ? "" : " (none)"} → theme data/header/`);

  writeFileSync(
    join(out, "manifest.json"),
    JSON.stringify({ site: config.name, theme: slug, prefix, siteUrl: opts.siteUrl ?? "", pages, menu: header.menu }, null, 2) + "\n",
  );
  writeFileSync(join(out, "README.md"), readme(config.name, slug, pages, header));
  log.info(`${blocks} Kadence blocks, 0 Custom HTML blocks`);
  log.ok(`${s.graphics.defs.size} graphics, used ${graphicUses} times (theme: graphic/parts/)`);
  return { graphics: s.graphics, svgs: s.svgs, scripts, entries: s.entries, inlineCss: s.inlineCss, header };
}

/**
 * Header: the top bar and <header>, with the <nav> replaced by {{navigation}} (a Kadence Navigation the theme
 * creates from the menu items; a nav item's panel whose class starts with "mega" becomes its mega menu).
 * Footer: everything after <main>.
 */
function headerParts(
  before: Element[],
  after: Element[],
  convert: (scope: string, nodes: ChildNode[]) => string,
  rw: Rewriter,
  s: Shared,
  computed: Map<string, Computed>,
): HeaderParts {
  const out: HeaderParts = { menu: [] };
  const hdr = before.find((e) => e.name === "header") ?? before[before.length - 1];
  const nav = hdr ? findOne((e) => e.name === "nav", hdr.children, true) : null;
  if (nav) {
    const built = navigation(nav, rw, {
      convert: (scope, nodes) => convert(scope, nodes),
      computed,
      ctx: (scope) => context(scope, s, computed),
    });
    out.menu = built.menu;
    out.navigation = built.code;
    out.navigationMeta = built.meta;
    // The <nav> becomes a placeholder graphic-free marker, replaced by the theme with the navigation block.
    const marker = parseDocument('<div data-kit-navigation=""></div>', { decodeEntities: false }).children[0] as Element;
    const parent = nav.parent as Element;
    parent.children[parent.children.indexOf(nav)] = marker;
    marker.parent = parent;
  }
  if (before.length) {
    out.header = convert("fragment:header", before).replace(
      /<!-- wp:kadence\/column [^>]*-->\s*<div[^>]*>\s*<div class="kt-inside-inner-col">\s*<\/div><\/div>\s*<!-- \/wp:kadence\/column -->/g,
      (m) => (m.includes('"data-kit-navigation"') ? "{{navigation}}" : m),
    );
  }
  if (after.length) out.footer = convert("fragment:footer", after);
  return out;
}

/**
 * capture() is slow (Chrome, 8 widths): its result is kept in child-themes/<site>/.capture-cache/ and reused while
 * the page and the CSS/JS it loads are unchanged.
 */
async function cachedCapture(html: string, files: { css: string[]; js: string[] }, dir: string, key: string, cacheDir: string) {
  const hash = createHash("md5").update("v2").update(html); // v2: header sizes (boxHeight/boxWidth)
  for (const f of [...files.css, ...files.js]) if (existsSync(join(dir, f))) hash.update(readFileSync(join(dir, f)));
  const file = join(cacheDir, `${key}-${hash.digest("hex").slice(0, 12)}.json`);
  if (existsSync(file)) return new Map<string, Computed>((JSON.parse(readFileSync(file, "utf8")) as [string, Computed][]).map(([k, c]) => [k, revive(c)]));
  const computed = await capture(html, dir, key);
  if (computed.size) {
    mkdirSync(cacheDir, { recursive: true });
    for (const old of readdirSync(cacheDir)) if (old.startsWith(`${key}-`)) rmSync(join(cacheDir, old));
    // Own properties only: the DEFAULTS prototype is not stored.
    writeFileSync(file, JSON.stringify([...computed].map(([k, c]) => [k, Object.fromEntries(DEVICES.map((d) => [d, { ...c[d] }]))])));
  }
  return computed;
}

/** Page list without reading src files (nav names only). */
function contextless(site: string) {
  const fail = () => "";
  return { dir: join(SITES, site), read: fail, exists: () => true, list: () => [], ver: fail, header: fail };
}

function readme(name: string, slug: string, pages: Record<string, unknown>[], header: HeaderParts) {
  const rows = pages.map((p) => `| ${p.title} | \`${p.slug}\`${p.frontPage ? " (front page)" : ""} | \`${p.file}\` |`).join("\n");
  return `# ${name}: Kadence block code

Made by \`docker compose run --rm builder theme ${slug.replace(/-astra-child$/, "")}\`. Do not edit these files: change the HTML
site and build again. Every block is a Kadence block (no Custom HTML); its look is in the block's Kadence settings, and
what Kadence has no setting for (hover, animation, grid …) is in the theme CSS under the block's class.

## 1. Theme
Install **Astra** and **Kadence Blocks**, then upload and activate \`../theme/${slug}-*.zip\`.
Settings → Permalinks → **Post name**.

## 2. Header, menu and footer
Nothing to do: on activation the theme creates them${header.menu.some((m) => m.mega) ? " (with the mega menus)" : ""}:
- **${name} Menu** (Kadence Navigation): edit it in any page with the Navigation block, or Appearance → Kadence Navigation.
- **${name} Header** and **${name} Footer** (synced patterns): Appearance → Patterns.

They are only created when they do not exist yet, so your changes are kept. To create them again, delete them and
use Appearance → Customize → **${name}** → *Create header and footer*.

## 3. Pages
For each row: Pages → Add new, set the title and slug, ⋮ menu → **Code editor** (Ctrl+Shift+Alt+M), paste the file, save.
Then Settings → Reading → A static page → **${pages.find((p) => p.frontPage)?.title ?? "Home"}**.

| Title | Slug | File |
|---|---|---|
${rows}

Each page carries its own key, so the theme loads the right CSS and JS even with a different slug.

## Graphics
UI mockups, drawings and form fields are the **${name} Graphic** block. Select one to pick another graphic or limit
its width. Its HTML is in the theme: \`graphic/parts/<name>.php\`.
`;
}
