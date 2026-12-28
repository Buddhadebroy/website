/**
 * Static HTML → Kadence block code (no Custom HTML blocks). Kadence prints the blocks, in the editor and on the
 * site, so the editor looks like the site.
 *
 *   theme/kadence-code/<site>/<page>.html            paste into the page (Code editor)
 *   theme/kadence-code/<site>/.build/manifest.json   pages and menu (internal)
 *
 * The header becomes Astra's own header: Customizer settings, a WordPress menu and "Mega Menu" posts
 * (astra-header.ts, navigation.ts). The footer is a synced pattern. All of it goes into the theme (data/header/),
 * which creates them in WordPress (see theme/astra-child/inc/class-brand.php).
 *
 * Every element is read in headless Chrome first (capture.ts): its computed padding, margin, colours, fonts,
 * gaps and flex layout become the block's Kadence settings (style-map.ts). The rest (hover, animation, grid,
 * ::before …) stays in the site CSS, rewritten for the Kadence markup when the theme is built (css.ts).
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseDocument } from "htmlparser2";
import { decodeHTML } from "entities";
import { findAll, findOne, removeElement, textContent } from "domutils";
import render from "dom-serializer";
import type { ChildNode, Document, Element } from "domhandler";
import { DIST, siteDir, THEME_SLUG, buildDir, loadSite } from "../lib/paths.ts";
import { log } from "../lib/log.ts";
import { idMaker } from "./ids.ts";
import { rewriter, rewriteTree, type Rewriter } from "./rewrite.ts";
import { isElement } from "./mappers/classify.ts";
import { topBlocks } from "./mappers/index.ts";
import type { ConvertContext } from "./mappers/context.ts";
import { GraphicRegistry } from "../graphics/registry.ts";
import { matcher } from "../graphics/selector.ts";
import { blogBlocks } from "../blog/node.ts";
import { SvgStore, iconSprite } from "./svg-store.ts";
import { capture, closeBrowser, chromePath, revive, DEVICES, type Computed } from "./capture.ts";
import { dynamicRules, jsClasses, kadenceRowWidths, type DynamicRule, type Entry, type RowWidths } from "./css.ts";
import { navigation, type MegaMenu, type MenuItem } from "./navigation.ts";
import { astraHeader, type AstraHeader } from "./astra-header.ts";
import { shareSections, type SharedSection } from "./shared.ts";
import { sitePalette, withPalette } from "./palette.ts";
import { setIconSymbols, spriteSymbols } from "./mappers/icon.ts";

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
  /** Readable class (mvx-hero-title …) → the inline style it replaces. */
  inlineCss: Map<string, string>;
  /** Header and footer block code for the theme (data/header/). */
  header: HeaderParts;
  /** Sections that are the same on several pages: synced patterns (data/shared/). */
  shared: Record<string, SharedSection>;
  /** The site's 9 main colours: Astra's global colours, used by the blocks as var(--ast-global-color-N). */
  palette: string[];
  /** CSS of the <style> elements in the pages' body (block CSS of sites copied from WordPress), once each. */
  blockCss: string;
}

export interface HeaderParts {
  /** The WordPress menu (Appearance → Menus). */
  menu: MenuItem[];
  /** Mega menus by key: Kadence block code for the theme's "Mega Menu" posts. */
  megas: Record<string, MegaMenu>;
  /** Classes of the site's menu links (added to the WordPress menu links). */
  linkClass?: string;
  /** Astra's header: Customizer settings, logo and the site's header CSS. */
  astra?: AstraHeader;
  /** Footer block code (synced pattern). */
  footer?: string;
  /** Ids of the mega menu panels and the header elements around them (css.ts headerBlockCss). */
  panelIds?: string[];
}

/** Page key: index.html → home, pricing.html → pricing. */
export const pageKey = (file: string) => (file === "index.html" ? "home" : file.replace(/\.html$/, ""));

/** ThemeOptions.deviceGaps: a Section's tablet and phone gaps are used, not only written. */
const deviceGaps = (code: string) =>
  code.replace(/"(gutter|rowGap)":\[([^\]]*)\],"\1Variable":\["custom","",""\]/g, (_, name: string, values: string) => {
    const [, tablet, mobile] = JSON.parse(`[${values}]`) as (number | "")[];
    const use = (v?: number | "") => (typeof v === "number" ? "custom" : "");
    return `"${name}":[${values}],"${name}Variable":["custom","${use(tablet)}","${use(mobile)}"]`;
  });

interface Shared {
  prefix: string;
  rw: Rewriter;
  graphics: GraphicRegistry;
  svgs: SvgStore;
  dynamic: DynamicRule[];
  entries: Entry[];
  inlineCss: Map<string, string>;
  posts: Map<string, (el: Element) => boolean>;
  rowWidths: Map<string, RowWidths>;
  themeBlocks: Map<string, (el: Element) => import("../lib/types.ts").ThemeBlock | undefined>;
  /** Page key → VuloForm form id (site.config.ts theme.forms). */
  forms?: Record<string, number>;
}

function context(scope: string, s: Shared, computed: Map<string, Computed>, page?: string): ConvertContext {
  s.svgs.computed = computed;
  return {
    prefix: s.prefix,
    nextId: idMaker(s.prefix, scope),
    page,
    graphics: s.graphics,
    svgs: s.svgs,
    scripts: [],
    where: scope.replace(/^\w+:/, ""),
    inRow: !scope.startsWith("page:"), // header and footer: no rows
    stats: { blocks: 0, graphics: 0 },
    computed,
    dynamic: s.dynamic,
    entries: s.entries,
    inlineCss: s.inlineCss,
    rowWidths: s.rowWidths,
    isPosts: page ? s.posts.get(page) : undefined,
    themeBlock: page ? s.themeBlocks.get(page) : undefined,
    formId: page ? s.forms?.[page] : undefined,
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

/** A section part with this many endless animations (outside graphics) becomes one graphic block. */
const LOOPS_FOR_GRAPHIC = 3;

/**
 * Sections with a lot of motion: the smallest element that holds all of a section's endlessly animated elements
 * becomes a graphic (data-graphic), so it looks and moves exactly like the site. Its text stays editable only
 * when it is outside that element.
 */
function loopingGraphics(main: Element, computed: Map<string, Computed>, isGraphic: (el: Element) => boolean): number {
  const inGraphic = (el: Element) => {
    for (let p: Element | null = el; p && p !== main; p = p.parent as Element | null) if (isGraphic(p)) return true;
    return false;
  };
  const sections = findAll((e) => e.name === "section", main.children).filter(
    (e) => !hasAncestor(e, main, (a) => a.name === "section"),
  );
  let count = 0;
  for (const sec of sections) {
    const loops = findAll((e) => computed.get(e.attribs["data-kid"] ?? "")?.desktop.looping === "1", [sec]).filter((e) => !inGraphic(e));
    if (loops.length < LOOPS_FOR_GRAPHIC) continue;
    let lca: Element = loops[0];
    const contains = (a: Element, b: Element) => {
      for (let p: Element | null = b; p; p = p.parent as Element | null) if (p === a) return true;
      return false;
    };
    while (lca !== sec && !loops.every((l) => contains(lca, l))) lca = lca.parent as Element;
    lca.attribs["data-graphic"] = "";
    count++;
  }
  return count;
}

function hasAncestor(el: Element, stop: Element, test: (a: Element) => boolean) {
  for (let p = el.parent as Element | null; p && p !== stop; p = p.parent as Element | null) if (test(p)) return true;
  return false;
}

/** The brand's folder in the theme (theme/astra-child/brands/<site>/), as WordPress serves it. */
export const themeUrl = (site: string, siteUrl?: string) => `${(siteUrl ?? "").replace(/\/$/, "")}/wp-content/themes/${THEME_SLUG}/brands/${site}`;

/** Static pages of a site folder (every .html file in it, except 404 pages). */
export function sitePages(site: string, skip: string[] = []) {
  return readdirSync(siteDir(site))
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

/**
 * The body's parts: what comes before <main> (top bar, header) and after it (footer). <main> may be nested in
 * wrappers (Astra: div#page > div#content > div#primary > main): the siblings at every level up to <body> count.
 */
function bodyParts(doc: Document) {
  const body = findOne((e) => e.name === "body", doc.children, true);
  const main = body ? findOne((e) => e.name === "main", body.children, true) ?? undefined : undefined;
  const isSprite = (e: Element) => e.name === "svg" && !!findOne((x) => x.name === "symbol", e.children, true);
  // A popup (<dialog data-kit-popup>) is not part of the footer: it is in brands/<site>/popups/ (Appearance → Popups).
  const skip = (e: Element) => ["script", "style", "link"].includes(e.name) || e.attribs.id === "ast-scroll-top" || e.attribs["data-kit-popup"] !== undefined;
  const before: Element[] = [];
  const after: Element[] = [];
  for (let node: Element | undefined = main; node && node !== body; node = node.parent as Element | undefined) {
    const kids = ((node.parent as Element | null)?.children ?? []).filter(isElement);
    const i = kids.indexOf(node);
    before.unshift(...kids.slice(0, i).filter((e) => !isSprite(e) && !skip(e)));
    after.push(...kids.slice(i + 1).filter((e) => !skip(e)));
  }
  return { main, before, after };
}

export async function buildKadence(site: string, opts: KadenceOptions = {}): Promise<KadenceResult> {
  const config = await loadSite(site);
  const { prefix } = config.theme;
  const dir = siteDir(site);
  // Pages that are products: their links go to the product (/product/<slug>/).
  const slugs = { ...config.theme.slugs, ...Object.fromEntries(Object.entries(config.theme.products?.pages ?? {}).map(([key, slug]) => [key, `product/${slug}`])) };
  const rw = rewriter(themeUrl(site, opts.siteUrl), opts.siteUrl ? opts.siteUrl.replace(/\/?$/, "/") : "/", site, config.theme.phpLinks, slugs, config.theme.media);
  // The brand's folder holds the page files, mega-menus/, GUIDE.md and .build/: only the old code is removed.
  const out = join(DIST, site);
  mkdirSync(out, { recursive: true });
  for (const f of readdirSync(out)) if (f.endsWith(".html")) rmSync(join(out, f));
  rmSync(join(out, "mega-menus"), { recursive: true, force: true });
  rmSync(join(out, "kadence"), { recursive: true, force: true });
  mkdirSync(buildDir(site), { recursive: true });
  log.step(`Kadence · ${config.name}`);
  if (!chromePath()) log.warn("Chrome not found (set CHROME_PATH): blocks get no Kadence style settings, the CSS does all the styling.");

  const files = sitePages(site, config.theme.skipPages);
  // A link written as PHP that a copied site printed as text, closed with a curly quote (href="<?php … ?>“>): the
  // quote is repaired so the link ends there (rewrite.ts phpLink turns the PHP into the address).
  const repair = (html: string) => html.replace(/(href="<\?php [^"]*?\?>)(?:&#822[01];|[“”])>/g, '$1">');
  const parse = (f: string) => parseDocument(repair(readFileSync(join(dir, f), "utf8")), { decodeEntities: false });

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
  const rowWidths = kadenceRowWidths([...cssFiles].map(read));

  const s: Shared = {
    prefix,
    rw,
    graphics: new GraphicRegistry(site, matcher(config.graphics), themeUrl(site, opts.siteUrl)),
    svgs: new SvgStore(iconSprite(site, files[0])),
    dynamic,
    entries: [],
    inlineCss: new Map(),
    rowWidths,
    forms: config.theme.forms,
    // Only the listed selectors (not data-graphic or aria-hidden, which matcher() also accepts).
    // Also a wrapper whose only element is the list (a copied site's graphic block around its blog list).
    posts: new Map(
      Object.entries(config.posts ?? {}).map(([k, sel]) => {
        const m = matcher(sel);
        const own = (el: Element) => el.attribs["data-graphic"] == null && el.attribs["aria-hidden"] !== "true" && m(el);
        return [k, (el: Element) => {
          const kids = el.children.filter(isElement);
          return own(el) || (kids.length === 1 && own(kids[0]));
        }];
      }),
    ),
    themeBlocks: new Map(
      Object.entries(config.blocks ?? {}).map(([k, map]) => {
        const list = Object.entries(map).map(([sel, name]) => [matcher([sel]), name] as const);
        return [k, (el: Element) => list.find(([m]) => el.attribs["data-graphic"] == null && m(el))?.[1]];
      }),
    ),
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
  let header: HeaderParts = { menu: [], megas: {} };
  const codes = new Map<string, string>();
  const postHtml = new Map<string, string>();
  const posts: Record<string, unknown>[] = [];
  const sp = config.theme.singlePost;
  const singleKey = sp ? pageKey(sp.page) : "";
  const postKeys = new Set(sp ? [sp.page, ...(sp.more ?? [])].map(pageKey) : []);
  let singleEnd = "";
  const cssSources = [...cssFiles].map(read);
  const blockStyles = new Set<string>();
  for (const file of files) {
    const key = pageKey(file);
    const doc = parse(file);
    // The page's icon sprite: standalone icons become Icon blocks with the real drawing (mappers/icon.ts).
    setIconSymbols(spriteSymbols(doc.children.filter(isElement)));
    // <style> elements in the body (Kadence prints each block's CSS there): into the brand's CSS, once each. They are
    // taken out only after the page is measured (capture), so the measured styles include them.
    const bodyEl = findOne((e) => e.name === "body", doc.children, true);
    const bodyStyles = bodyEl ? findAll((e) => e.name === "style", bodyEl.children) : [];
    for (const st of bodyStyles) {
      const css = st.children.map((c) => (c.type === "text" ? c.data : "")).join("").trim();
      if (css) blockStyles.add(css);
    }
    mark(doc);
    const marked = render(doc, { decodeEntities: false } as never);
    const computed = await cachedCapture(marked, pageFiles(doc), dir, key, join(buildDir(site), "capture-cache"));
    for (const st of bodyStyles) removeElement(st);
    styled += computed.size;
    const titleEl = findOne((e) => e.name === "title", doc.children, true);
    const title = titleEl ? textContent(titleEl).trim() : key;
    const { main, before, after } = bodyParts(doc);
    const looped = main ? loopingGraphics(main, computed, s.graphics.isGraphic) : 0;
    if (looped) log.info(`${key}: ${looped} animated part${looped > 1 ? "s" : ""} → graphic blocks`);
    // Astra pages: the content is in <main> > <article> > .entry-content (only that exact layout: a template that
    // has its own title, table of contents … around an .entry-content keeps all of it).
    const article = main?.children.find((e): e is Element => isElement(e) && e.name === "article");
    const entry = article?.children.find((e): e is Element => isElement(e) && (e.attribs.class ?? "").split(/\s+/).includes("entry-content"));
    const onlyArticle = !!article && main!.children.filter(isElement).length === 1;
    // The single blog post design: only its article is converted, as a post's body (no kitPage marker: a post).
    const isPost = postKeys.has(key);
    const postBody = isPost && main ? findOne((e) => matcher([config.theme.singlePost!.content])(e), main.children, true) : null;
    const content = postBody ?? (onlyArticle && entry ? entry : main);
    const page = convertNodes(content?.children ?? [], context(`page:${key}`, s, computed, isPost ? undefined : key), rw);
    if (isPost) {
      const text = (sel?: string) => {
        const el = sel && main ? findOne((e) => matcher([sel])(e), main.children, true) : null;
        return el ? decodeHTML(textContent(el)).replace(/\s+/g, " ").trim() : "";
      };
      // A breadcrumb (Blog / Category): the text after its last "/".
      const category = text(sp!.category).split("/").pop()!.trim();
      const desc = findOne((e) => e.name === "meta" && e.attribs.name === "description", doc.children, true);
      const h1 = main ? findOne((e) => e.name === "h1", main.children, true) : null;
      // The post's body: the common blog structure (tools/blog/blocks.js), not the site's own sections: every brand's
      // posts use the theme's one blog stylesheet.
      postHtml.set(key, render(postBody?.children ?? [], { decodeEntities: false } as never));
      // What follows the article and the related posts (a call-to-action band …): the same on every post, so one
      // synced pattern the post template prints ("<Brand>: Blog post end").
      // Found going up from the article: the first level that has something after it.
      // The site's related posts: the selector, or a section whose first heading says so ("Keep reading", "Related
      // posts" …): the post template prints its own, so the site's never goes into the end pattern.
      const bySel = sp!.related ? matcher([sp!.related]) : () => false;
      const relatedHeading = /^(keep reading|related (posts|articles|reading)|read next|more (posts|articles|from the blog)|you might also like)\b/i;
      const isRelated = (t: Element) => {
        if (bySel(t)) return true;
        const h = findOne((e) => /^h[1-4]$/.test(e.name), t.children, true);
        return !!h && relatedHeading.test(decodeHTML(textContent(h)).replace(/\s+/g, " ").trim());
      };
      let rest: Element[] = [];
      for (let el: Element | null = postBody; key === singleKey && el && el !== main && !rest.length; el = el.parent as Element | null) {
        const sibs = ((el.parent as Element | null)?.children ?? []).filter(isElement);
        rest = sibs.slice(sibs.indexOf(el) + 1).filter((t) => !isRelated(t) && t.name !== "script");
      }
      if (rest.length) {
        const end = convertNodes(rest, context(`page:${key}-end`, s, computed), rw);
        singleEnd = end.code;
        count(end);
      }
      const excerpt = text(sp!.excerpt) || (desc ? decodeHTML(desc.attribs.content ?? "") : "");
      posts.push({ key, title: h1 ? decodeHTML(textContent(h1)).replace(/\s+/g, " ").trim() : title, file: `posts/${key}.html`, category, excerpt });
      count(page);
      continue;
    }
    codes.set(key, config.theme.deviceGaps ? deviceGaps(page.code) : page.code);
    if (page.scripts.length) scripts[key] = page.scripts;
    count(page);
    pages.push({
      key,
      title: title.split(" | ")[0].split(": ")[0],
      slug: slugs[key] ?? key,
      frontPage: key === "home" || undefined,
      file: `${key}.html`,
      nav: navOf.get(file) || undefined,
      blocks: page.stats.blocks,
      graphics: page.stats.graphics,
    });
    // Header and footer: from the home page.
    if (key === "home") header = headerParts(main ?? null, before, after, (scope, nodes) => {
      const c = convertNodes(nodes, context(scope, s, computed), rw);
      count(c);
      return c.code;
    }, rw, prefix, computed, cssSources, config.theme.navPanel);
  }
  await closeBrowser();
  // Sections that are the same on several pages: one synced pattern each (shared.ts), unless the site keeps them as
  // normal blocks in every page (theme.shareSections: false), so their text is edited in the page itself.
  // Pages that are products: their own code first (prices from the shop …), so what is shared is what the shop shows.
  for (const [key, slug] of Object.entries(config.theme.products?.pages ?? {})) {
    const code = codes.get(key)!;
    // Prices on the page: sample plans for a new product in the local WordPress (tools/dev/fixtures/products.php).
    pages.find((p) => p.key === key)!.prices = [...code.matchAll(/<b>\$(\d+)<\/b>/g)].map((m) => m[1]);
    codes.set(key, config.theme.products!.code(code, slug));
  }
  const share = config.theme.shareSections;
  const { pages: finalCodes, shared } = share === false ? { pages: new Map(codes), shared: {} as ReturnType<typeof shareSections>["shared"] } : shareSections(codes, prefix, typeof share === "object" ? share.parts : undefined);
  if (singleEnd) shared["single-post-end"] = { title: "Blog post end", pages: [singleKey], code: singleEnd };
  // Colours that are the site's main colours: Astra's global colours (palette.ts), like the demo pages.
  const palette = sitePalette(cssSources);
  for (const [key, code] of finalCodes) writeFileSync(join(out, `${key}.html`), withPalette(code, palette));
  rmSync(join(out, "posts"), { recursive: true, force: true });
  if (postHtml.size) {
    mkdirSync(join(out, "posts"), { recursive: true });
    const postCodes = await blogBlocks(postHtml);
    for (const [key, r] of postCodes) {
      writeFileSync(join(out, "posts", `${key}.html`), r.code);
      if (r.notes.length) log.info(`${key}: ${r.notes.length} picture${r.notes.length > 1 ? "s" : ""} made of HTML left out of the post`);
    }
    log.ok(`${postCodes.size} blog post body → theme/kadence-code/${site}/posts/ (the post layout is the theme's)`);
  }
  for (const x of Object.values(shared)) x.code = withPalette(x.code, palette);
  for (const m of Object.values(header.megas)) m.code = withPalette(m.code, palette);
  log.ok(`global colours: ${palette.join(" ")}`);
  if (Object.keys(shared).length) {
    log.ok(`${Object.keys(shared).length} sections shared by several pages → synced patterns: ${Object.values(shared).map((x) => `${x.title} (${x.pages.length} pages)`).join(", ")}`);
  }
  log.ok(`${pages.length} pages → theme/kadence-code/${site}/`);
  if (styled) log.info(`computed styles of ${styled} elements → Kadence settings`);
  // Mega menus: pasted by the user into Appearance → Mega Menus (see GUIDE.md).
  if (Object.keys(header.megas).length) {
    mkdirSync(join(out, "mega-menus"), { recursive: true });
    for (const [k, m] of Object.entries(header.megas)) writeFileSync(join(out, "mega-menus", `${k}.html`), m.code);
  }
  if (header.astra) log.ok(`header: Astra header, menu of ${header.menu.length} items (${Object.keys(header.megas).length} mega menus), footer${header.footer ? "" : " (none)"} → theme data/header/`);

  writeFileSync(
    join(buildDir(site), "manifest.json"),
    JSON.stringify({ site: config.name, theme: THEME_SLUG, prefix, siteUrl: opts.siteUrl ?? "", pages, posts, menu: header.menu }, null, 2) + "\n",
  );

  log.info(`${blocks} Kadence blocks, 0 Custom HTML blocks`);
  log.ok(`${s.graphics.defs.size} graphics, used ${graphicUses} times (theme: graphics/${site}/)`);
  if (blockStyles.size) log.ok(`${blockStyles.size} <style> elements of the pages → the brand's block CSS (kit/inline.css)`);
  return { graphics: s.graphics, svgs: s.svgs, scripts, entries: s.entries, inlineCss: s.inlineCss, header, shared, palette, blockCss: [...blockStyles].join("\n") };
}

/**
 * Header: Astra's own header made from the top bar and <header> (astra-header.ts), and the <nav> as a WordPress
 * menu whose items with a panel (class "mega…") get a mega menu (navigation.ts).
 * Footer: everything after <main>.
 */
function headerParts(
  main: Element | null,
  before: Element[],
  after: Element[],
  convert: (scope: string, nodes: ChildNode[]) => string,
  rw: Rewriter,
  prefix: string,
  computed: Map<string, Computed>,
  cssSources: string[],
  navPanel?: string,
): HeaderParts {
  const out: HeaderParts = { menu: [], megas: {} };
  const hdr = before.find((e) => e.name === "header") ?? before.find((e) => !!findOne((x) => x.name === "nav", e.children, true));
  const nav = hdr ? findOne((e) => e.name === "nav", hdr.children, true) : null;
  if (hdr && nav) {
    // The header's own button (outside the nav): a phone-only copy of it in the nav is not a menu item.
    const isBtn = (e: Element) => e.name === "a" && /(^|\s)(btn|button)\b/.test(e.attribs.class ?? "");
    const navEls = new Set(findAll(() => true, [nav]));
    const headerBtn = findAll((e) => isBtn(e) && !navEls.has(e), hdr.children).pop();
    const buttonUrl = headerBtn?.attribs.href && headerBtn.attribs.href !== "#" ? rw.url(decodeHTML(headerBtn.attribs.href)) : undefined;
    const desktop = (e: Element) => {
      const c = e.attribs["data-kid"] ? computed.get(e.attribs["data-kid"]) : undefined;
      return !c || c.desktop.display !== "none";
    };
    const built = navigation(nav, rw, convert, { desktop, buttonUrl, panelClass: navPanel });
    out.menu = built.menu;
    out.megas = built.megas;
    out.linkClass = built.linkClass || undefined;
    const ids = new Set<string>();
    for (const panel of built.panels) for (let p: Element | null = panel; p && p.type === "tag"; p = p.parent as Element | null) if (p.attribs.id) ids.add(p.attribs.id);
    if (ids.size) out.panelIds = [...ids];
    // Classes only the header uses: its CSS rules are moved onto Astra's header.
    const classesOf = (nodes: ChildNode[]) => new Set(findAll(() => true, nodes).flatMap((e) => (e.attribs.class ?? "").split(/\s+/).filter(Boolean)));
    const elsewhere = classesOf([...(main ? [main] : []), ...after]);
    const own = new Set([...classesOf(before)].filter((c) => !elsewhere.has(c)));
    out.astra = astraHeader(before, hdr, nav, built, own, cssSources, rw, prefix, computed);
  }
  if (after.length) out.footer = convert("fragment:footer", after);
  return out;
}

/**
 * capture() is slow (Chrome, 8 widths): its result is kept in theme/kadence-code/<site>/.build/capture-cache/ and reused while
 * the page and the CSS/JS it loads are unchanged.
 */
async function cachedCapture(html: string, files: { css: string[]; js: string[] }, dir: string, key: string, cacheDir: string) {
  const hash = createHash("md5").update("v13").update(html); // raise when capture.ts changes; v13: padding, gaps and alignment in NARROW_TYPE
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
  return { dir: siteDir(site), read: fail, exists: () => true, list: () => [], ver: fail, header: fail };
}

