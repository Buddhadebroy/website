/**
 * Writes a converted site's brand files into the theme (theme/astra-child/) and packages it.
 * There is one theme for every brand; each brand's runtime is the shared inc/class-brand.php.
 *
 * Generated here (replaced on every run, only for this brand):
 *   brands/<site>/assets/                   the site's css and js, icons.svg (icon sprite) + kit/{inline*.css,header-site.css}
 *                                           No fonts (Astra's Customizer typography serves them, data/fonts.json) and no
 *                                           images (Media Library: theme/kadence-code/<site>/images/, inc/media.php).
 *   brands/<site>/brand.json                created once (label, prefix) when the brand is new
 *   graphics/<site>/<graphic>/graphic.php   one folder per graphic
 * Hand-maintained in theme/astra-child/ (never overwritten): inc/, blocks/, assets/kit/, brands/<site>/style.css +
 * script.js (optional). No page content goes in the theme: that is in theme/kadence-code/<site>/ (kadence/convert.ts),
 * and no patterns: their block code (footer, mega menus, shared sections) is in theme/kadence-code/<site>/patterns/.
 *
 *   theme/astra-child.zip
 * Not in the theme: the site's settings (which CSS/JS each page loads, header, menu, colours, fonts, drawings …) and
 * its pages go into one import file, theme/kadence-code/<site>/<site>-import.json.gz (Customize → Website Brand → Import,
 * inc/import.php). Its settings also stay in .build/data/ for the guide.
 */
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, join, posix, relative } from "node:path";
import { gzipSync, zipSync } from "fflate";
import postcss from "postcss";
import { parseDocument } from "htmlparser2";
import { findAll, findOne } from "domutils";
import render from "dom-serializer";
import type { Element } from "domhandler";
import { DIST, ROOT, siteDir, THEME, THEME_SLUG, THEME_ZIP, buildDir, loadSite, patternsDir } from "../lib/paths.ts";
import { log } from "../lib/log.ts";
import { pageKey, sitePages } from "../kadence/convert.ts";
import type { KadenceResult } from "../kadence/convert.ts";
import type { SiteConfig } from "../lib/types.ts";
import { iconSprite } from "../kadence/svg-store.ts";
import { isMediaImage, mediaName } from "../kadence/rewrite.ts";
import { Tokenizer } from "../kadence/tokens.ts";
import { baseClass, primaryButton, primaryClass } from "../kadence/buttons.ts";
import { editorMainCss, editorRevealCss, graphicCss, headerBlockCss, inlineClasses, jsClasses, rewriteCss } from "../kadence/css.ts";

const isExternal = (u: string) => /^(?:https?:)?\/\//.test(u);
/** WordPress ships jQuery, so the site's own copy is not needed. */
const isJquery = (u: string) => /(^|\/)jquery[-.\d]*(\.min)?\.js$/.test(u.split("?")[0]);
const localPath = (u: string) => u.split(/[?#]/)[0].replace(/^\.\//, "");

interface PageAssets {
  title: string;
  css: string[];
  js: string[];
  head: string[];
  body: string[];
  nav?: string;
}

/**
 * <head> links the theme no longer serves: the site's fonts (Astra loads them), its favicon and other images
 * (WordPress's Site Icon and the Media Library), and the Google Fonts preconnects (Astra adds its own).
 */
const notInTheme = (href: string) =>
  /fonts\.(googleapis|gstatic)\.com/.test(href) || (!isExternal(href) && /(^|\/)assets\/(fonts|img|uploads)\//.test(localPath(href)) && !/icons\.svg$/.test(href));

/** What a built HTML page loads: stylesheets, scripts, <head> extras and body classes. */
function readPage(html: string): PageAssets {
  const doc = parseDocument(html, { decodeEntities: false });
  const head = findOne((e) => e.name === "head", doc.children, true);
  const body = findOne((e) => e.name === "body", doc.children, true);
  const all = (test: (e: Element) => boolean, root = doc.children) => findAll(test, root);
  const css = all((e) => e.name === "link" && /\bstylesheet\b/.test(e.attribs.rel ?? "") && !!e.attribs.href).map((e) =>
    isExternal(e.attribs.href) ? e.attribs.href : localPath(e.attribs.href),
  );
  const js = all((e) => e.name === "script" && !!e.attribs.src)
    .map((e) => e.attribs.src)
    .filter((s) => !isJquery(s))
    .map((s) => (isExternal(s) ? s : localPath(s)));
  const extras = head
    ? head.children.filter(
        (e): e is Element =>
          (e.type === "tag" && e.name === "link" && /\b(preconnect|preload|dns-prefetch|icon)\b/.test(e.attribs.rel ?? "") && !notInTheme(e.attribs.href ?? "")) ||
          (e.type === "tag" && e.name === "meta" && e.attribs.name === "theme-color") ||
          (e.type === "script" && !e.attribs.src),
      )
    : [];
  const headTags = extras.map((e) => {
    if (e.attribs.href && !isExternal(e.attribs.href)) e.attribs.href = `{theme}/${localPath(e.attribs.href)}`;
    return render(e, { decodeEntities: false } as never);
  });
  const title = findOne((e) => e.name === "title", doc.children, true);
  return {
    title: title ? render(title.children, { decodeEntities: false } as never) : "",
    css,
    js,
    head: headTags,
    body: (body?.attribs.class ?? "").split(/\s+/).filter(Boolean),
  };
}

/** Items every page has, in the order of the first page. */
const common = (lists: string[][]) => (lists[0] ?? []).filter((x) => lists.every((l) => l.includes(x)));

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}


/** Drawings inside text: data/svgs.json, so the theme prints the real inline SVG on the site (svg-store.ts). */
function writeSvgs(stage: string, kadence: KadenceResult) {
  writeFileSync(join(stage, "data", "svgs.json"), JSON.stringify(Object.fromEntries(kadence.svgs.drawings)) + "\n");
}

/**
 * No hardcoded colours or fonts (kadence/tokens.ts): in every CSS file of the brand and in the block code (pages,
 * mega menus, footer, shared sections) each colour becomes an Astra global colour, a mix of them, or a brand colour,
 * and each font stack a font setting. data/tokens.json holds the brand colours and fonts the Customizer edits.
 */
function tokenize(site: string, stage: string, pdir: string, palette: string[], fontFiles: Map<string, string>, configuredPrimary?: string, graphics: { html: string }[] = []) {
  // The last build's brand colours (still in .build/data): they keep their numbers.
  const last = join(buildDir(site), "data", "tokens.json");
  const tok = new Tokenizer(palette, existsSync(last) ? (JSON.parse(readFileSync(last, "utf8")) as { colors?: Record<string, string> }).colors : {});
  const css = walk(join(stage, "assets")).filter((f) => f.endsWith(".css"));
  const html = [pdir, join(DIST, site)].filter(existsSync).flatMap((d) => walk(d)).filter((f) => f.endsWith(".html") && !f.includes("/.build/"));
  const sources = new Map(css.map((f) => [f, readFileSync(f, "utf8")]));
  for (const text of sources.values()) tok.collect(text);
  tok.resolve();
  for (const [f, text] of sources) sources.set(f, tok.css(text));
  const codes = new Map(html.map((f) => [f, tok.markup(readFileSync(f, "utf8"))]));
  for (const [f, code] of codes) writeFileSync(f, code);
  // The primary button follows Customize → Global → Buttons (kadence/buttons.ts).
  const primary = primaryClass([...sources.values()], configuredPrimary);
  if (primary) {
    const files = [...sources.keys()];
    const { texts, defaults } = primaryButton([...sources.values()], primary, baseClass([...codes.values()], primary));
    files.forEach((f, i) => sources.set(f, texts[i]));
    writeFileSync(join(stage, "data", "buttons.json"), JSON.stringify(defaults, null, 1) + "\n");
    log.ok(`primary button .${primary}${defaults.base ? ` (base .${defaults.base})` : ""}: Customize → Global → Buttons`);
  }
  for (const [f, text] of sources) writeFileSync(f, text);
  // Graphics, and the drawings inside text (data/svgs.json).
  for (const g of graphics) g.html = tok.drawing(g.html);
  const svgFile = join(stage, "data", "svgs.json");
  const svgs = JSON.parse(readFileSync(svgFile, "utf8")) as Record<string, string>;
  for (const k of Object.keys(svgs)) if (typeof svgs[k] === "string") svgs[k] = tok.drawing(svgs[k]);
  writeFileSync(svgFile, JSON.stringify(svgs) + "\n");
  const tokens = tok.tokens();
  writeFileSync(join(stage, "data", "tokens.json"), JSON.stringify(tokens, null, 1) + "\n");
  log.ok(`tokens: ${Object.keys(tokens.colors).length} brand colours, fonts ${Object.keys(tokens.fonts).join(", ") || "none"}`);
}

/**
 * Removes the @font-face rules from the brand CSS (no font files in the theme: Astra's Customizer typography loads
 * the font). Returns each declared family (lower case) → its Google Fonts name, read from the font file's name
 * (plus-jakarta-sans-latin-wght-normal.woff2 → Plus Jakarta Sans), so an alias like "Jakarta" maps to the real font.
 */
function stripFontFaces(dir: string): Map<string, string> {
  const out = new Map<string, string>();
  for (const file of walk(dir).filter((f) => f.endsWith(".css"))) {
    const src = readFileSync(file, "utf8");
    if (!src.includes("@font-face")) continue;
    const root = postcss.parse(src);
    root.walkAtRules("font-face", (r) => {
      let fam = "";
      let url = "";
      r.walkDecls((d) => {
        if (d.prop === "font-family") fam = d.value.trim().replace(/^["']|["']$/g, "");
        if (d.prop === "src") url = /url\(\s*["']?([^"')]+)/.exec(d.value)?.[1] ?? "";
      });
      const base = (url.split("/").pop() ?? "").replace(/\.\w+$/, "").replace(/-(latin|cyrillic|greek|vietnamese|ext|wght|normal|italic|variable|\d+).*$/i, "");
      if (fam && base) out.set(fam.toLowerCase(), base.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" "));
      r.remove();
    });
    writeFileSync(file, root.toString());
  }
  return out;
}

/**
 * The site's images, for the Media Library: theme/kadence-code/<site>/images/<brand>-<path>.png (rewrite.ts
 * mediaName, the names the Kadence code links to). The user uploads this folder in Media → Add New.
 */
/** @param inLibrary images already in the Media Library (site.config theme.media): not copied for upload. */
function copyImages(site: string, inLibrary: Record<string, string> = {}) {
  const out = join(DIST, site, "images");
  rmSync(out, { recursive: true, force: true });
  // assets/img/ (built sites) and assets/uploads/ (sites copied from WordPress).
  const files = ["img", "uploads"].flatMap((d) => (existsSync(join(siteDir(site), "assets", d)) ? walk(join(siteDir(site), "assets", d)) : []));
  if (!files.length) return;
  mkdirSync(out, { recursive: true });
  let n = 0;
  for (const file of files) {
    const rel = relative(siteDir(site), file).split("\\").join("/");
    if (!isMediaImage(rel) || inLibrary[rel]) continue;
    cpSync(file, join(out, mediaName(site, rel)));
    n++;
  }
  log.ok(`${n} images → theme/kadence-code/${site}/images/ (upload in Media → Add New)`);
}

/**
 * The product descriptions (site.config theme.products): theme/kadence-code/<site>/products/<slug>.html instead of a page
 * file, and "products" instead of "pages" in the manifest, so neither the import file nor the local WordPress makes a page.
 */
function writeProducts(site: string, products: SiteConfig["theme"]["products"]) {
  if (!products) return;
  const out = join(DIST, site, "products");
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  const file = join(buildDir(site), "manifest.json");
  const { pages, posts, menu, ...rest } = JSON.parse(readFileSync(file, "utf8")) as { pages: { key: string; slug: string; file: string }[]; posts: unknown; menu: unknown };
  for (const [key, slug] of Object.entries(products.pages)) {
    renameSync(join(DIST, site, `${key}.html`), join(out, `${slug}.html`));
  }
  const isProduct = (p: { key: string }) => p.key in products.pages;
  const list = pages.filter(isProduct).map((p) => ({ ...p, file: `products/${products.pages[p.key]}.html` }));
  writeFileSync(file, JSON.stringify({ ...rest, pages: pages.filter((p) => !isProduct(p)), products: list, posts, menu }, null, 2) + "\n");
  log.ok(`${Object.keys(products.pages).length} product descriptions → theme/kadence-code/${site}/products/`);
}

/**
 * Raise the last number of the theme's version (style.css "Version: 3.0.0" → 3.0.1), so every zip built gets a new
 * version and WordPress sees it as an update.
 */
function bumpVersion(): string {
  const file = join(THEME, "style.css");
  const src = readFileSync(file, "utf8");
  const m = /^(Version:\s*)([\d.]+)$/m.exec(src);
  if (!m) throw new Error(`No "Version:" line in ${relative(ROOT, file)}`);
  const parts = m[2].split(".");
  parts[parts.length - 1] = String(Number(parts[parts.length - 1]) + 1);
  const next = parts.join(".");
  writeFileSync(file, src.replace(m[0], `${m[1]}${next}`));
  log.info(`theme version ${m[2]} → ${next}`);
  return next;
}

export async function buildTheme(site: string, kadence?: KadenceResult, { bump = true } = {}) {
  const graphics = kadence?.graphics;
  const config = await loadSite(site);
  if (bump) bumpVersion();
  log.step(`Theme · ${config.name}`);

  const stage = join(buildDir(site), "theme", site);
  rmSync(join(buildDir(site), "theme"), { recursive: true, force: true });
  mkdirSync(stage, { recursive: true });
  const brandDir = join(THEME, "brands", site);
  // A new brand: its registry entry (inc/brands.php). The runtime is shared, so nothing else is needed.
  mkdirSync(brandDir, { recursive: true });
  const brandJson = join(brandDir, "brand.json");
  const brand = existsSync(brandJson) ? (JSON.parse(readFileSync(brandJson, "utf8")) as { label?: string; prefix?: string }) : {};
  if (brand.prefix !== config.theme.prefix || !brand.label) {
    writeFileSync(brandJson, JSON.stringify({ label: brand.label ?? config.name, prefix: config.theme.prefix }, null, 1) + "\n");
  }

  // 2. The site's CSS and JS (minus its own jQuery copy). Not its fonts and images: see the header comment.
  const assets = join(siteDir(site), "assets");
  if (existsSync(assets)) {
    cpSync(assets, join(stage, "assets"), { recursive: true, filter: (p) => !isJquery(p) && !/^(fonts|img|uploads)(\/|$)/.test(relative(assets, p).split("\\").join("/")) });
  }
  const fontFiles = stripFontFaces(join(stage, "assets"));
  const files = sitePages(site, config.theme.skipPages);
  writeFileSync(join(stage, "assets", "icons.svg"), iconSprite(site, files[0]));
  copyImages(site, config.theme.media);

  // 3. Page settings: what each HTML page loads.
  const navOf = new Map(config.pages({ dir: "", read: () => "", exists: () => true, list: () => [], ver: () => "", header: () => "" }).map((p) => [p.file, p.nav]));
  const pages: Record<string, PageAssets> = {};
  for (const file of files) {
    const info = readPage(readFileSync(join(siteDir(site), file), "utf8"));
    const drop = new Set(config.theme.dropBodyClasses ?? []);
    info.body = info.body.filter((c) => !drop.has(c));
    // Copied stylesheets and scripts that stay out of the theme (theme.dropAssets): WordPress, a plugin or the
    // theme's global assets load them.
    const dropAssets = config.theme.dropAssets ?? [];
    const kept = (f: string) => !dropAssets.some((d) => f.includes(d));
    info.css = info.css.filter(kept);
    info.js = info.js.filter(kept);
    // Nor a <head> link to one of them (a preload of a dropped stylesheet).
    info.head = info.head.filter((t) => !/<link\b/.test(t) || kept(/href="([^"]*)"/.exec(t)?.[1] ?? ""));
    const nav = navOf.get(file);
    pages[pageKey(file)] = { ...info, ...(nav ? { nav } : {}) };
  }
  const list = Object.values(pages);
  const shared = { css: common(list.map((p) => p.css)), js: common(list.map((p) => p.js)), head: common(list.map((p) => p.head)) };
  mkdirSync(join(stage, "data"), { recursive: true });
  writeFileSync(join(stage, "data", "pages.json"), JSON.stringify({ _default: shared, ...pages }, null, 1) + "\n");
  writeFileSync(
    join(stage, "data", "theme.json"),
    JSON.stringify({ site: config.name, prefix: config.theme.prefix, footerPattern: `${config.name} Footer`, uploads: config.theme.uploads }, null, 2) + "\n",
  );

  // 3b. Site CSS for the Kadence markup (css.ts), in the "site" layer so Kadence settings win over it.
  if (kadence) {
    const cssFiles = new Set(list.flatMap((p) => p.css).filter((c) => !isExternal(c)));
    const jsFiles = [...new Set(list.flatMap((p) => p.js).filter((j) => !isExternal(j)))];
    const toggled = jsClasses(jsFiles.map((j) => (existsSync(join(stage, j)) ? readFileSync(join(stage, j), "utf8") : "")));
    // Classes the blocks carry that the JS never adds: kept in the editor reveal rules (see editorRevealCss).
    const present = new Set(kadence.entries.flatMap((e) => e.classes).filter((c) => !toggled.has(c)));
    // A class the JS toggles that an element already carries in the page markup (the first tab ".hub-p.on"): that
    // element's state is the initial one, so the editor keeps it ("hub-p.on" pairs, see editorRevealCss).
    for (const file of files)
      for (const m of readFileSync(join(siteDir(site), file), "utf8").matchAll(/\sclass="([^"]+)"/g)) {
        const cls = m[1].split(/\s+/).filter(Boolean);
        for (const t of cls) if (toggled.has(t)) for (const c of cls) if (c !== t) present.add(`${c}.${t}`);
      }
    const inline = new Set<string>();
    for (const css of cssFiles) {
      const file = join(stage, css);
      if (!existsSync(file)) continue;
      const source = readFileSync(file, "utf8");
      inlineClasses(source).forEach((c) => inline.add(c));
      const blocksCss = (css: string) => headerBlockCss(css, kadence.svgs.iconWraps, kadence.header.panelIds ?? []);
      writeFileSync(file, blocksCss(rewriteCss(source, kadence.entries, { layer: "site", strongInner: config.theme.strongInner, siteRowGrid: config.theme.siteRowGrid })));
      // Editor copy without the layer: in the editor WordPress's and Kadence's CSS are not layered (see inc/class-brand.php).
      const editorCss = editorMainCss(blocksCss(rewriteCss(source, kadence.entries, { strongInner: config.theme.strongInner, siteRowGrid: config.theme.siteRowGrid })));
      const reveal = editorRevealCss(editorCss, toggled, present);
      writeFileSync(file.replace(/\.css$/, ".editor.css"), editorCss + (reveal ? `\n/* Editor: final state of what the site's JS reveals. */\n${reveal}\n` : ""));
    }
    writeFileSync(join(stage, "data", "inline-classes.json"), JSON.stringify([...inline].sort()) + "\n");
    const inlineStyles = [...kadence.inlineCss].map(([c, style]) => `.${c}{${style}}`).join("\n") + (kadence.blockCss ? `\n${kadence.blockCss}` : "");
    mkdirSync(join(stage, "assets", "kit"), { recursive: true });
    writeFileSync(join(stage, "assets", "kit", "inline.css"), rewriteCss(inlineStyles + "\n", kadence.entries, { layer: "site", strongInner: config.theme.strongInner, siteRowGrid: config.theme.siteRowGrid }));
    writeFileSync(join(stage, "assets", "kit", "inline.editor.css"), editorMainCss(rewriteCss(inlineStyles + "\n", kadence.entries, { strongInner: config.theme.strongInner, siteRowGrid: config.theme.siteRowGrid })));
    writeSvgs(stage, kadence);
    writeFileSync(join(stage, "data", "scripts.json"), JSON.stringify(kadence.scripts, null, 1) + "\n");
    const hdir = join(stage, "data", "header");
    // Block code (footer, mega menus, shared sections): theme/kadence-code/<site>/patterns/, never in the theme.
    const pdir = patternsDir(site);
    // Everything here is generated, except insert/: block patterns made by hand (inc/class-brand.php
    // register_insert_patterns()), kept.
    if (existsSync(pdir)) for (const f of readdirSync(pdir)) if (f !== "insert") rmSync(join(pdir, f), { recursive: true, force: true });
    mkdirSync(pdir, { recursive: true });
    mkdirSync(hdir, { recursive: true });
    const h = kadence.header;
    // Astra header (inc/class-brand.php): menu + mega menus, Customizer settings, logo, and the site's header CSS.
    if (h.menu.length) {
      const megas = Object.fromEntries(Object.entries(h.megas).map(([k, m]) => [k, { title: m.title, className: m.className }]));
      writeFileSync(join(hdir, "menu.json"), JSON.stringify({ menu: h.menu, megas, linkClass: h.linkClass ?? "", activeClass: "on", old: config.theme.oldMenuItems }, null, 1) + "\n");
      mkdirSync(join(pdir, "mega"), { recursive: true });
      for (const [k, m] of Object.entries(h.megas)) writeFileSync(join(pdir, "mega", `${k}.html`), m.code);
    }
    if (h.astra) {
      const bar = (h.astra.settings["header-mobile-items"] as { primary?: { primary_right: string[] } } | undefined)?.primary;
      if (config.theme.phoneHeader?.button && bar) bar.primary_right = ["button-1", "mobile-trigger"];
      if (config.theme.phoneHeader?.menu) h.astra.settings["mobile-header-type"] = config.theme.phoneHeader.menu;
      // A copied WordPress site whose Astra Customizer CSS is dropped (theme.dropAssets): its typography becomes
      // Astra's settings, so Astra prints the same CSS from Customize (astraTypography()).
      const dropsAstra = (config.theme.dropAssets ?? []).some((d) => d.includes("astra-theme-css"));
      const typography = dropsAstra ? astraTypography(site, files) : {};
      writeFileSync(join(hdir, "astra.json"), JSON.stringify({ settings: { ...h.astra.settings, ...typography }, logo: h.astra.logo ?? null, palette: kadence.palette }, null, 1) + "\n");
      writeFileSync(join(stage, "assets", "kit", "header-site.css"), headerBlockCss(h.astra.css, kadence.svgs.iconWraps, []));
    }
    if (h.footer) writeFileSync(join(pdir, "footer.html"), h.footer);
    // Sections shared by several pages: the theme makes each a synced pattern (inc/class-brand.php).
    if (Object.keys(kadence.shared).length) {
      const sdir = join(pdir, "shared");
      mkdirSync(sdir, { recursive: true });
      for (const [k, x] of Object.entries(kadence.shared)) writeFileSync(join(sdir, `${k}.html`), x.code);
      writeFileSync(join(stage, "data", "shared.json"), JSON.stringify(Object.fromEntries(Object.entries(kadence.shared).map(([k, x]) => [k, { title: x.title, pages: x.pages, page: x.page }])), null, 1) + "\n");
    }
    normalizeAssets(site, stage, pages, shared, config.theme.oneSiteFile);
    const sp = config.theme.singlePost;
    singlePostAssets(site, stage, sp ? pageKey(sp.page) : "", (sp?.more ?? []).map(pageKey));
    tokenize(site, stage, pdir, kadence.palette, fontFiles, config.theme.primaryButton, [...(graphics?.defs.values() ?? [])]);
    writeProducts(site, config.theme.products);
  }

  // 4. Into the theme: replace only this brand's generated files (assets/ is all generated). Its settings (data/)
  // are not part of the theme: they go into the import file, with the pages.
  rmSync(join(brandDir, "assets"), { recursive: true, force: true });
  rmSync(join(brandDir, "data"), { recursive: true, force: true });
  cpSync(join(stage, "assets"), join(brandDir, "assets"), { recursive: true });
  rmSync(join(buildDir(site), "data"), { recursive: true, force: true });
  cpSync(join(stage, "data"), join(buildDir(site), "data"), { recursive: true });
  writeImport(site, join(buildDir(site), "data"));
  rmSync(stage, { recursive: true, force: true });

  // 5. Graphics: graphics/<site>/<name>/graphic.php, rendered by the "<Site> Graphic" block (blocks/graphic/).
  // The block's list comes from these files' doc comments (Astra_Child_Brand::graphics()).
  const gdir = join(THEME, "graphics", site);
  // Graphics shown by the brand's popups (brands/<site>/popups/) are hand-made: the build keeps them.
  const popups = join(brandDir, "popups");
  const kept = new Set((existsSync(popups) ? readdirSync(popups) : []).flatMap((f) => [...readFileSync(join(popups, f), "utf8").matchAll(/\/graphic \{"name":"([a-z0-9_-]+)"/g)].map((m) => m[1])));
  if (existsSync(gdir)) for (const f of readdirSync(gdir)) if (!kept.has(f) && existsSync(join(gdir, f, "graphic.php"))) rmSync(join(gdir, f), { recursive: true });
  const list2 = [...(graphics?.defs.values() ?? [])].sort((a, b) => a.name.localeCompare(b.name));
  // Classes of the blocks (not graphics): a graphic's own classes are the others of its HTML.
  const blockClasses = new Set((kadence?.entries ?? []).filter((e) => e.type !== "graphic").flatMap((e) => e.classes));
  let movable = 0;
  for (const g of list2) {
    const doc = `/**\n * ${g.title}\n * Used on: ${g.pages.join(", ")}\n *\n * @package AstraChild\n */`;
    mkdirSync(join(gdir, g.name), { recursive: true });
    writeFileSync(join(gdir, g.name, "graphic.php"), `<?php\n${doc}\n\ndefined( 'ABSPATH' ) || exit;\n?>\n${g.html}\n`);
    // Its CSS from its pages' own CSS files (not the site-wide ones, which every page loads): style.css and the
    // editor copy style.editor.css, loaded where the graphic is used on another page (inc/class-brand.php).
    const own = new Set([...g.html.matchAll(/\sclass="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/)).filter((c) => c && !c.startsWith("kit-") && !blockClasses.has(c)));
    const files = [...new Set(g.pages.flatMap((p) => pages[p]?.css ?? []))].filter((f) => !isExternal(f) && !shared.css.includes(f));
    for (const [suffix, out] of [["", "style.css"], [".editor", "style.editor.css"]] as const) {
      const css = files
        .map((f) => join(brandDir, f.replace(/\.css$/, `${suffix}.css`)))
        .filter((f) => existsSync(f))
        .map((f) => graphicCss(readFileSync(f, "utf8"), own))
        .filter(Boolean)
        .join("\n");
      if (css) writeFileSync(join(gdir, g.name, out), css + "\n");
    }
    if (existsSync(join(gdir, g.name, "style.css"))) movable++;
  }
  if (movable) log.info(`${movable} graphics with page CSS of their own: graphics/${site}/<name>/style.css (for use on other pages)`);
  log.ok(`theme/astra-child: brands/${site}/ (${list.length} pages), graphics/${site}/ (${list2.length} graphics)`);
  return packageTheme();
}

/**
 * theme/kadence-code/<site>/<site>-import.json.gz: the site's settings (every data/*.json, by name without .json)
 * and its pages (slug, title, front page, Kadence code), for Customize → Website Brand → Import (inc/import.php).
 */
export function writeImport(site: string, dataDir: string) {
  const data: Record<string, unknown> = {};
  for (const f of walk(dataDir).filter((x) => x.endsWith(".json"))) {
    data[relative(dataDir, f).split("\\").join("/").replace(/\.json$/, "")] = JSON.parse(readFileSync(f, "utf8"));
  }
  const manifest = JSON.parse(readFileSync(join(buildDir(site), "manifest.json"), "utf8")) as {
    site: string;
    pages: { slug: string; title: string; file: string; frontPage?: boolean }[];
    products?: { title: string; file: string }[];
  };
  const pages = manifest.pages
    .filter((p) => existsSync(join(DIST, site, p.file)))
    .map((p) => ({ slug: p.slug, title: p.title, ...(p.frontPage ? { front: true } : {}), content: readFileSync(join(DIST, site, p.file), "utf8") }));
  // Product descriptions, by the product's slug: replaced on request only (inc/import.php "products").
  const products = (manifest.products ?? []).map((p) => ({ slug: basename(p.file, ".html"), title: p.title, content: readFileSync(join(DIST, site, p.file), "utf8") }));
  // Block code of the footer, mega menus, shared sections and hand-made insert patterns: in the import file only
  // (their source is theme/kadence-code/<site>/patterns/, not the theme).
  data.patterns = readPatterns(site);
  const version = /^Version:\s*(\S+)/m.exec(readFileSync(join(THEME, "style.css"), "utf8"))?.[1] ?? "";
  const file = join(DIST, site, `${site}-import.json.gz`);
  const json = JSON.stringify({ format: "astra-child-import", site, label: manifest.site, version, data, pages, ...(products.length && { products }) });
  writeFileSync(file, gzipSync(new TextEncoder().encode(json), { level: 9 }));
  log.ok(`${relative(ROOT, file)} (${(statSync(file).size / 1024).toFixed(0)} KB: settings + ${pages.length} pages) → Customize → Website Brand → Import`);
  return file;
}

/**
 * One file structure for every site (brands/<site>/assets/):
 *
 *   css/site.css            every stylesheet all pages load, merged in their order (+ site.editor.css)
 *   css/<name>.css          stylesheets that the same several pages load (not all), merged, named after the first
 *   css/pages/<page>.css    the stylesheets only that page loads, merged (+ .editor.css)
 *   js/site.js, js/<name>.js, js/pages/<page>.js   the same for scripts
 *   kit/                    inline.css, inline.editor.css, header-site.css (converter output)
 *   icons.svg               the icon sprite
 *
 * Whatever folders the site's own HTML used (assets/css/inline/, themes/, plugins/, wp-includes/, vendor/ …) are
 * merged into these files and removed; data/pages.json is rewritten to load them. url(…) inside the CSS is rewritten
 * so it still points at the same file. External files (Google Fonts …) stay links.
 *
 * The cascade stays as it was:
 *   - CSS of the frameworks the old site ran on (Astra, Kadence, WordPress) loaded before everything else: its part of
 *     site.css is in the nested layer site.vendor, which the rest of the site layer always beats;
 *   - a page's own stylesheets that loaded before the shared ones go into the nested layer site.page of its page file
 *     (above site.vendor, below the shared CSS); the ones after the shared ones stay unnested, so they win as before.
 * Astra's own script (assets/themes/astra/…js) is dropped: Astra loads it, and twice would bind its menu twice.
 */
/**
 * Site component classes that WordPress also puts on its own elements: body.blog (the posts page), body.tag (a tag
 * archive) and article.post (every post, post_class()). A site rule like `.blog { display: grid }` would then lay out
 * the whole <body> of the blog page. Each such class in a selector gets a guard so it only matches the site's own
 * markup: .blog → .blog:not(body), .post → .post:not(.type-post).
 */
const WP_CLASS_GUARD: Record<string, string> = { blog: ":not(body)", tag: ":not(body)", post: ":not(.type-post)" };
function guardWpClasses(css: string): string {
  if (!/\.(blog|tag|post)(?![\w-])/.test(css)) return css;
  const root = postcss.parse(css);
  root.walkRules((r) => {
    if (r.parent?.type === "atrule" && /keyframes/i.test((r.parent as postcss.AtRule).name)) return;
    r.selector = r.selector.replace(/\.(blog|tag|post)(?![\w-])(?!:not\()/g, (m, c: string) => m + WP_CLASS_GUARD[c]);
  });
  return root.toString();
}

/**
 * The typography of a copied WordPress site's Astra Customizer CSS (assets/css/inline/astra-theme-css-*.css, the one
 * most pages load) as Astra's settings: the body's size (html{font-size:…%}), family, weight and line height, and each
 * heading's size (desktop, tablet, mobile), weight, family, line height and letter spacing. Astra then prints the same
 * CSS from Customize → Global → Typography, where it can be changed.
 */
export function astraTypography(site: string, files: string[]): Record<string, unknown> {
  const dir = join(siteDir(site), "assets", "css", "inline");
  if (!existsSync(dir)) return {};
  const candidates = readdirSync(dir).filter((f) => /^astra-theme-css-[0-9a-f]+\.css$/.test(f));
  if (!candidates.length) return {};
  const uses = (f: string) => files.filter((p) => readFileSync(join(siteDir(site), p), "utf8").includes(f)).length;
  const file = candidates.map((f) => [f, uses(f)] as const).sort((a, b) => b[1] - a[1])[0][0];
  const css = readFileSync(join(dir, file), "utf8");
  const decl = (body: string, prop: string) => [...body.matchAll(new RegExp(`(?:^|;)\\s*${prop}\\s*:\\s*([^;]+)`, "g"))].map((m) => m[1].trim());
  const num = (v: string | undefined, unit = "px") => {
    const m = v ? /^(-?[\d.]+)(px|em|rem|%)?$/.exec(v) : null;
    return m ? { value: Number(m[1]), unit: m[2] ?? unit } : null;
  };
  // 0 desktop, 1 tablet, 2 mobile: from the @media block a rule is in, not its order (a size can be missing for one of them).
  const media = [...css.matchAll(/@media\s*\(max-width:\s*([\d.]+)px\)\s*\{/g)].map((m) => {
    let i = m.index + m[0].length;
    for (let depth = 1; depth && i < css.length; i++) depth += css[i] === "{" ? 1 : css[i] === "}" ? -1 : 0;
    return { from: m.index, to: i, bp: Number(m[1]) < 600 ? 2 : 1 };
  });
  const bySize = (found: { at: number; v: string }[]) => {
    const list = ["", "", ""];
    for (const f of found) {
      const bp = media.find((b) => f.at >= b.from && f.at < b.to)?.bp ?? 0;
      list[bp] ||= f.v;
    }
    return list;
  };
  const sizes = (list: string[]) => {
    const px = list.map((v) => num(v)).map((n) => (n && n.unit === "px" ? n.value : ""));
    return { desktop: px[0] ?? "", tablet: px[1] ?? "", mobile: px[2] ?? "", "desktop-unit": "px", "tablet-unit": "px", "mobile-unit": "px" };
  };
  const extras = (lineHeight?: string, letterSpacing?: string) => {
    const lh = num(lineHeight, "");
    const ls = num(letterSpacing);
    return { "line-height": lh ? lh.value : "", "line-height-unit": lh ? lh.unit : "", "letter-spacing": ls ? ls.value : "", "letter-spacing-unit": ls ? ls.unit : "px", "text-transform": "", "text-decoration": "" };
  };
  const out: Record<string, unknown> = {};
  // The body: html{font-size:112.5%} is Astra's body size (16px × 112.5% = 18px), on desktop, tablet and mobile.
  const html = [...css.matchAll(/html\{font-size:([\d.]+)%;?\}/g)].map((m) => ({ at: m.index, v: `${(16 * Number(m[1])) / 100}px` }));
  // A missing tablet or mobile size is the desktop one: for an empty value Astra prints a smaller size of its own.
  if (html.length) {
    const [d, t, m] = bySize(html);
    out["font-size-body"] = sizes([d, t || d, m || t || d]);
  }
  const body = /body,button,input,select,textarea,\.ast-button,\.ast-custom-button\{([^}]*)\}/.exec(css)?.[1] ?? "";
  if (body) {
    const family = decl(body, "font-family")[0];
    const weight = decl(body, "font-weight")[0];
    const lh = /var\(--ast-body-line-height,\s*([^)]+)\)/.exec(decl(body, "line-height")[0] ?? "")?.[1] ?? decl(body, "line-height")[0];
    if (family) out["body-font-family"] = family;
    if (weight) out["body-font-weight"] = weight;
    if (lh) out["body-font-extras"] = extras(lh);
  }
  for (let n = 1; n <= 6; n++) {
    const rules = [...css.matchAll(new RegExp(`h${n},\\.entry-content :where\\(h${n}\\)\\{([^}]*)\\}`, "g"))].map((m) => ({ at: m.index, v: m[1] }));
    if (!rules.length) continue;
    const first = rules[0].v;
    out[`font-size-h${n}`] = sizes(bySize(rules.map((r) => ({ at: r.at, v: decl(r.v, "font-size")[0] ?? "" }))));
    const family = decl(first, "font-family")[0];
    const weight = decl(first, "font-weight")[0];
    if (family) out[`font-family-h${n}`] = family;
    if (weight) out[`font-weight-h${n}`] = weight;
    out[`font-extras-h${n}`] = extras(decl(first, "line-height")[0], decl(first, "letter-spacing")[0]);
    if (n === 1) {
      if (family) out["headings-font-family"] = family;
      if (weight) out["headings-font-weight"] = weight;
    }
  }
  if (Object.keys(out).length) log.ok(`typography: ${file} → Astra settings (body ${(out["font-size-body"] as { desktop?: unknown })?.desktop ?? "?"}px, h1–h6)`);
  return out;
}

/** theme.oneSiteFile: a script larger than this keeps its own file (only its pages download it). */
const BIG_SCRIPT = 200 * 1024;

function normalizeAssets(site: string, stage: string, pages: Record<string, PageAssets>, shared: PageAssets | { css: string[]; js: string[] }, oneSiteFile = false) {
  const local = (f: string) => !isExternal(f) && existsSync(join(stage, f));
  const framework = (f: string) => /^assets\/(themes\/astra|plugins\/kadence-blocks|wp-includes)\//.test(f);
  const dropped = (f: string) => /^assets\/themes\/astra\/.+\.js$/.test(f);
  const all = new Set<string>();
  // A site copied from WordPress (it ships Astra's/Kadence's own CSS) means body.blog / .post in its rules: no guard.
  const wpCopy = Object.values(pages).some((p) => p.css.some(framework));
  const rebase = (css: string, from: string, to: string) =>
    css.replace(/url\(\s*(["']?)(?!data:|https?:|\/|#|%23)([^"')]+)\1\s*\)/g, (_m, q: string, u: string) => `url(${q}${posix.relative(posix.dirname(to), posix.normalize(posix.join(posix.dirname(from), u)))}${q})`);
  const writeCss = (to: string, files: string[], layerOf: (f: string) => string) => {
    for (const ext of [".css", ".editor.css"]) {
      const parts = files.map((f) => {
        const file = join(stage, f.replace(/\.css$/, ext));
        if (!existsSync(file)) return "";
        let css = (wpCopy ? (x: string) => x : guardWpClasses)(rebase(readFileSync(file, "utf8"), f, to).replace(/@charset\s+["'][^"']*["'];?/gi, ""));
        const layer = ext === ".css" ? layerOf(f) : "";
        if (layer) css = css.replace(/@layer site\s*\{/g, `@layer site.${layer} {`);
        return `/* ${f.replace(/^assets\//, "")} */\n${css}`;
      });
      mkdirSync(dirname(join(stage, to)), { recursive: true });
      writeFileSync(join(stage, to.replace(/\.css$/, ext)), parts.filter(Boolean).join("\n"));
    }
  };
  const writeJs = (to: string, files: string[]) => {
    mkdirSync(dirname(join(stage, to)), { recursive: true });
    writeFileSync(join(stage, to), files.map((f) => `/* ${f.replace(/^assets\//, "")} */\n${readFileSync(join(stage, f), "utf8").replace(/\n?\/\/# sourceMappingURL=\S+\s*$/, "")}\n;`).join("\n"));
  };
  const SITE_CSS = "assets/css/site.css";
  const SITE_JS = "assets/js/site.js";
  const commonCss = shared.css.filter(local);
  const commonJs = shared.js.filter((f) => local(f) && !dropped(f));
  // The merged files must not overwrite a source of the same name before it is read.
  const temp = (f: string) => f.replace(/^assets\//, "assets/.merge/");
  const lists = [shared, ...Object.values(pages)];
  for (const l of lists) for (const f of [...l.css, ...l.js]) if (local(f)) all.add(f);
  // The others: a page's own file when one page loads them; files loaded by the same several pages share one file,
  // named after the first of them (without the hash some copied sites have: astra-theme-css-2a22b6e3 → astra-theme-css).
  const entries = Object.entries(pages);
  const pageWide = (f: string) =>
    existsSync(join(stage, f)) && /(^|[{},;]|\*\/)\s*(html|body)(?![\w-])[^{}]*\{/.test(readFileSync(join(stage, f), "utf8"));
  const target = new Map<string, string>();
  const groups = new Map<string, string[]>();
  const usedNames = new Set<string>();
  for (const kind of ["css", "js"] as const) {
    const common = kind === "css" ? commonCss : commonJs;
    const seen: string[] = [];
    for (const [, p] of entries) for (const f of p[kind]) if (local(f) && !common.includes(f) && !dropped(f) && !seen.includes(f)) seen.push(f);
    for (const f of seen) {
      const users = entries.filter(([, p]) => p[kind].includes(f)).map(([k]) => k);
      let to: string;
      if (users.length === 1) to = `assets/${kind}/pages/${sanitizeName(users[0])}.${kind}`;
      // theme.oneSiteFile: into site.css / site.js (a large script keeps its own file, see ThemeOptions).
      // A stylesheet that styles the page itself (an html/body selector, e.g. body.x #content{…}) keeps its own file:
      // in site.css it would reach the pages that do not load it.
      else if (oneSiteFile && (kind === "css" ? !pageWide(f) : statSync(join(stage, f)).size <= BIG_SCRIPT)) to = kind === "css" ? SITE_CSS : SITE_JS;
      else {
        const key = kind + ":" + users.join("|");
        const existing = [...target.entries()].find(([, t]) => t !== SITE_CSS && t !== SITE_JS && groups.get(t)?.[0] === key);
        if (existing) to = existing[1];
        else {
          const base = sanitizeName(posix.basename(f).replace(/\.(css|js)$/, "").replace(/(\.min)?$/, "").replace(/-[0-9a-f]{6,}$/, ""));
          let name = base;
          for (let i = 2; usedNames.has(kind + name) || name === "site"; i++) name = `${base}-${i}`;
          usedNames.add(kind + name);
          to = `assets/${kind}/${name}.${kind}`;
        }
      }
      target.set(f, to);
      groups.set(to, [...(groups.get(to) ?? [kind + ":" + users.join("|")]), f]);
    }
  }
  // Layer of a non-shared stylesheet: Astra/Kadence/WordPress → site.vendor; loaded before the shared ones on its first
  // page → site.page; else unnested.
  const layerOf = (f: string) => {
    if (framework(f)) return "vendor";
    const p = entries.find(([, x]) => x.css.includes(f))?.[1];
    const first = p ? p.css.findIndex((x) => commonCss.includes(x)) : -1;
    return p && first >= 0 && p.css.indexOf(f) < first ? "page" : "";
  };
  // site.css / site.js: what every page loads, then (theme.oneSiteFile) what several pages load, in that order.
  const siteCss = [...commonCss, ...(groups.get(SITE_CSS)?.slice(1) ?? [])];
  const siteJs = [...commonJs, ...(groups.get(SITE_JS)?.slice(1) ?? [])];
  if (siteCss.length) writeCss(temp(SITE_CSS), siteCss, (f) => (commonCss.includes(f) ? (framework(f) ? "vendor" : "") : layerOf(f)));
  if (siteJs.length) writeJs(temp(SITE_JS), siteJs);
  const pageFiles: [string, string][] = [];
  for (const [to, [, ...files]] of groups) {
    if (to === SITE_CSS || to === SITE_JS) continue;
    if (to.endsWith(".css")) writeCss(temp(to), files, layerOf);
    else writeJs(temp(to), files);
    pageFiles.push([temp(to), to]);
  }
  for (const [, p] of entries) {
    const css = p.css.filter((f) => !local(f));
    if (commonCss.length) css.push(SITE_CSS);
    for (const f of p.css) if (target.has(f) && !css.includes(target.get(f)!)) css.push(target.get(f)!);
    const js = p.js.filter((f) => !local(f));
    if (commonJs.length) js.push(SITE_JS);
    for (const f of p.js) if (target.has(f) && !js.includes(target.get(f)!)) js.push(target.get(f)!);
    p.css = css;
    p.js = js;
  }
  shared.css = [...shared.css.filter((f) => !local(f)), ...(commonCss.length ? [SITE_CSS] : [])];
  shared.js = [...shared.js.filter((f) => !local(f)), ...(commonJs.length ? [SITE_JS] : [])];
  // Remove every original file (and its editor copy), then move the merged files into place.
  for (const f of all) for (const x of [f, f.replace(/\.css$/, ".editor.css")]) rmSync(join(stage, x), { force: true });
  for (const [a, b] of [[temp(SITE_CSS), SITE_CSS], [temp(SITE_JS), SITE_JS], ...pageFiles]) {
    for (const ext of b.endsWith(".css") ? [".css", ".editor.css"] : [".js"]) {
      const from = join(stage, a.replace(/\.(css|js)$/, ext));
      if (!existsSync(from)) continue;
      mkdirSync(dirname(join(stage, b)), { recursive: true });
      cpSync(from, join(stage, b.replace(/\.(css|js)$/, ext)));
    }
  }
  rmSync(join(stage, "assets", ".merge"), { recursive: true, force: true });
  // Anything else the site's HTML did not load (source maps, leftovers) and the folders left empty.
  const keep = (rel: string) => /^(css|js)\/(pages\/)?[\w-]+(\.editor)?\.(css|js)$/.test(rel) || /^kit\//.test(rel) || rel === "icons.svg";
  for (const file of walk(join(stage, "assets"))) {
    const rel = relative(join(stage, "assets"), file).split("\\").join("/");
    if (!keep(rel)) rmSync(file, { force: true });
  }
  const prune = (dir: string): boolean => {
    for (const e of readdirSync(dir)) {
      const p = join(dir, e);
      if (statSync(p).isDirectory() && prune(p)) rmSync(p, { recursive: true });
    }
    return !readdirSync(dir).length;
  };
  prune(join(stage, "assets"));
  writeFileSync(join(stage, "data", "pages.json"), JSON.stringify({ _default: shared, ...pages }, null, 1) + "\n");
  const n = (dir: string) => (existsSync(join(stage, "assets", dir)) ? walk(join(stage, "assets", dir)).filter((f) => !f.endsWith(".editor.css")).length : 0);
  log.ok(`assets: ${all.size} CSS/JS files → css/ (${n("css")}), js/ (${n("js")}): site, shared by some pages, one file per page that needs its own`);
}

/**
 * The single blog post design (site.config.ts theme.singlePost): its own CSS and JS (css/pages/<key>.css …) become
 * css/single.css and js/single.js, and its entry in data/pages.json becomes "_single", which the theme uses on
 * every blog post (inc/class-brand.php, templates/single-post.php). It is not a page.
 */
function singlePostAssets(site: string, stage: string, key: string, more: string[] = []) {
  const file = join(stage, "data", "pages.json");
  if (!key || !existsSync(file)) return;
  const pages = JSON.parse(readFileSync(file, "utf8")) as Record<string, PageAssets>;
  const p = pages[key];
  if (!p) return;
  const own = sanitizeName(key);
  const move = (list: string[], kind: "css" | "js") =>
    list.map((f) => {
      if (f !== `assets/${kind}/pages/${own}.${kind}`) return f;
      for (const ext of kind === "css" ? [".css", ".editor.css"] : [".js"]) {
        const from = join(stage, f.replace(/\.(css|js)$/, ext));
        if (existsSync(from)) {
          cpSync(from, join(stage, "assets", kind, `single${ext}`));
          rmSync(from);
        }
      }
      return `assets/${kind}/single.${kind}`;
    });
  p.css = move(p.css, "css");
  p.js = move(p.js, "js");
  delete pages[key];
  // The other posts in the same design are not pages either.
  for (const k of more) delete pages[k];
  pages._single = p;
  writeFileSync(file, JSON.stringify(pages, null, 1) + "\n");
  log.ok(`single blog post: ${key} → css/single.css, js/single.js (loaded on every blog post)`);
}

/** A page key as a file name. */
const sanitizeName = (key: string) => key.replace(/[^\w-]+/g, "-").replace(/^-+|-+$/g, "") || "page";

/**
 * The block code of a site's patterns (theme/kadence-code/<site>/patterns/**.html): name (footer, mega/<key>,
 * shared/<key>, insert/<name>) => code. It travels in the import file (inc/import.php "patterns").
 */
export function readPatterns(site: string) {
  const dir = patternsDir(site);
  const out: Record<string, string> = {};
  if (existsSync(dir)) for (const f of walk(dir).filter((x) => x.endsWith(".html")).sort()) out[relative(dir, f).split("\\").join("/").replace(/\.html$/, "")] = readFileSync(f, "utf8");
  return out;
}

/** theme/astra-child.zip: the complete theme. A stray patterns/ folder is left out (pattern code is in each site's import file). */
export function packageTheme() {
  const entries: Record<string, Uint8Array> = {};
  for (const file of walk(THEME)) {
    const rel = relative(THEME, file).split("\\").join("/");
    if (rel.startsWith("patterns/")) continue;
    entries[`${THEME_SLUG}/${rel}`] = readFileSync(file);
  }
  const zip = THEME_ZIP;
  writeFileSync(zip, zipSync(entries, { level: 9 }));
  log.ok(`${relative(ROOT, zip)} (${(statSync(zip).size / 1024).toFixed(0)} KB, ${Object.keys(entries).length} files)`);
  return zip;
}
