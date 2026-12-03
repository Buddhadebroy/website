/**
 * Writes a converted site's brand files into the theme (theme/astra-child/) and packages it.
 * There is one theme for every brand; each brand's runtime is the shared inc/class-brand.php.
 *
 * Generated here (replaced on every run, only for this brand):
 *   brands/<site>/assets/                   the site's css and js, icons.svg (icon sprite) + kit/{inline*.css,header-site.css}
 *                                           No fonts (Astra's Customizer typography serves them, data/fonts.json) and no
 *                                           images (Media Library: theme/kadence-code/<site>/images/, inc/media.php).
 *   brands/<site>/brand.json                created once (label, prefix) when the brand is new
 *   patterns/<site>/                        footer, mega menu and shared-section block code (.html)
 *   graphics/<site>/<graphic>/graphic.php   one folder per graphic
 * Hand-maintained in theme/astra-child/ (never overwritten): inc/, blocks/, assets/kit/, brands/<site>/style.css +
 * script.js (optional). No page content goes in the theme: that is in theme/kadence-code/<site>/ (kadence/convert.ts).
 *
 *   theme/astra-child.zip
 * Not in the theme: the site's settings (which CSS/JS each page loads, header, menu, colours, fonts, drawings …) and
 * its pages go into one import file, theme/kadence-code/<site>/<site>-import.json.gz (Customize → Website Brand → Import,
 * inc/import.php). Its settings also stay in .build/data/ for the guide.
 */
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, posix, relative } from "node:path";
import { gzipSync, zipSync } from "fflate";
import postcss from "postcss";
import { parseDocument } from "htmlparser2";
import { findAll, findOne } from "domutils";
import render from "dom-serializer";
import type { Element } from "domhandler";
import { DIST, ROOT, SITES, THEME, THEME_SLUG, THEME_ZIP, buildDir, loadSite } from "../lib/paths.ts";
import { log } from "../lib/log.ts";
import { pageKey, sitePages } from "../kadence/convert.ts";
import type { KadenceResult } from "../kadence/convert.ts";
import { iconSprite } from "../kadence/svg-store.ts";
import { isMediaImage, mediaName } from "../kadence/rewrite.ts";
import { Tokenizer } from "../kadence/tokens.ts";
import { baseClass, primaryButton, primaryClass } from "../kadence/buttons.ts";
import { editorMainCss, editorRevealCss, inlineClasses, jsClasses, rewriteCss } from "../kadence/css.ts";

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
  const tok = new Tokenizer(palette);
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
  // The body and heading fonts as Google Fonts names, for Astra's typography settings (inc/class-brand.php).
  const google = (stack?: string) => {
    const fam = (stack ?? "").split(",")[0].trim().replace(/^["']|["']$/g, "");
    return fam ? (fontFiles.get(fam.toLowerCase()) ?? fam) : "";
  };
  writeFileSync(join(stage, "data", "fonts.json"), JSON.stringify({ body: google(tokens.fonts.body), heading: google(tokens.fonts.heading ?? tokens.fonts.body) }, null, 1) + "\n");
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
function copyImages(site: string) {
  const out = join(DIST, site, "images");
  rmSync(out, { recursive: true, force: true });
  // assets/img/ (built sites) and assets/uploads/ (sites copied from WordPress).
  const files = ["img", "uploads"].flatMap((d) => (existsSync(join(SITES, site, "assets", d)) ? walk(join(SITES, site, "assets", d)) : []));
  if (!files.length) return;
  mkdirSync(out, { recursive: true });
  let n = 0;
  for (const file of files) {
    const rel = relative(join(SITES, site), file).split("\\").join("/");
    if (!isMediaImage(rel)) continue;
    cpSync(file, join(out, mediaName(site, rel)));
    n++;
  }
  log.ok(`${n} images → theme/kadence-code/${site}/images/ (upload in Media → Add New)`);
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
  const assets = join(SITES, site, "assets");
  if (existsSync(assets)) {
    cpSync(assets, join(stage, "assets"), { recursive: true, filter: (p) => !isJquery(p) && !/^(fonts|img|uploads)(\/|$)/.test(relative(assets, p).split("\\").join("/")) });
  }
  const fontFiles = stripFontFaces(join(stage, "assets"));
  const files = sitePages(site, config.theme.skipPages);
  writeFileSync(join(stage, "assets", "icons.svg"), iconSprite(site, files[0]));
  copyImages(site);

  // 3. Page settings: what each HTML page loads.
  const navOf = new Map(config.pages({ dir: "", read: () => "", exists: () => true, list: () => [], ver: () => "", header: () => "" }).map((p) => [p.file, p.nav]));
  const pages: Record<string, PageAssets> = {};
  for (const file of files) {
    const info = readPage(readFileSync(join(SITES, site, file), "utf8"));
    const nav = navOf.get(file);
    pages[pageKey(file)] = { ...info, ...(nav ? { nav } : {}) };
  }
  const list = Object.values(pages);
  const shared = { css: common(list.map((p) => p.css)), js: common(list.map((p) => p.js)), head: common(list.map((p) => p.head)) };
  mkdirSync(join(stage, "data"), { recursive: true });
  writeFileSync(join(stage, "data", "pages.json"), JSON.stringify({ _default: shared, ...pages }, null, 1) + "\n");
  writeFileSync(
    join(stage, "data", "theme.json"),
    JSON.stringify({ site: config.name, prefix: config.theme.prefix, footerPattern: `${config.name} Footer` }, null, 2) + "\n",
  );

  // 3b. Site CSS for the Kadence markup (css.ts), in the "site" layer so Kadence settings win over it.
  if (kadence) {
    const cssFiles = new Set(list.flatMap((p) => p.css).filter((c) => !isExternal(c)));
    const jsFiles = [...new Set(list.flatMap((p) => p.js).filter((j) => !isExternal(j)))];
    const toggled = jsClasses(jsFiles.map((j) => (existsSync(join(stage, j)) ? readFileSync(join(stage, j), "utf8") : "")));
    // Classes the blocks carry that the JS never adds: kept in the editor reveal rules (see editorRevealCss).
    const present = new Set(kadence.entries.flatMap((e) => e.classes).filter((c) => !toggled.has(c)));
    const inline = new Set<string>();
    for (const css of cssFiles) {
      const file = join(stage, css);
      if (!existsSync(file)) continue;
      const source = readFileSync(file, "utf8");
      inlineClasses(source).forEach((c) => inline.add(c));
      writeFileSync(file, rewriteCss(source, kadence.entries, { layer: "site" }));
      // Editor copy without the layer: in the editor WordPress's and Kadence's CSS are not layered (see inc/class-brand.php).
      const editorCss = editorMainCss(rewriteCss(source, kadence.entries));
      const reveal = editorRevealCss(editorCss, toggled, present);
      writeFileSync(file.replace(/\.css$/, ".editor.css"), editorCss + (reveal ? `\n/* Editor: final state of what the site's JS reveals. */\n${reveal}\n` : ""));
    }
    writeFileSync(join(stage, "data", "inline-classes.json"), JSON.stringify([...inline].sort()) + "\n");
    const inlineStyles = [...kadence.inlineCss].map(([c, style]) => `.${c}{${style}}`).join("\n") + (kadence.blockCss ? `\n${kadence.blockCss}` : "");
    mkdirSync(join(stage, "assets", "kit"), { recursive: true });
    writeFileSync(join(stage, "assets", "kit", "inline.css"), rewriteCss(inlineStyles + "\n", kadence.entries, { layer: "site" }));
    writeFileSync(join(stage, "assets", "kit", "inline.editor.css"), rewriteCss(inlineStyles + "\n", kadence.entries));
    writeSvgs(stage, kadence);
    writeFileSync(join(stage, "data", "scripts.json"), JSON.stringify(kadence.scripts, null, 1) + "\n");
    const hdir = join(stage, "data", "header");
    // Block code (footer, mega menus, shared sections): theme/astra-child/patterns/<site>/, no .html in brands/.
    const pdir = join(THEME, "patterns", site);
    rmSync(pdir, { recursive: true, force: true });
    mkdirSync(pdir, { recursive: true });
    mkdirSync(hdir, { recursive: true });
    const h = kadence.header;
    // Astra header (inc/class-brand.php): menu + mega menus, Customizer settings, logo, and the site's header CSS.
    if (h.menu.length) {
      const megas = Object.fromEntries(Object.entries(h.megas).map(([k, m]) => [k, { title: m.title, className: m.className }]));
      writeFileSync(join(hdir, "menu.json"), JSON.stringify({ menu: h.menu, megas, linkClass: h.linkClass ?? "", activeClass: "on" }, null, 1) + "\n");
      mkdirSync(join(pdir, "mega"), { recursive: true });
      for (const [k, m] of Object.entries(h.megas)) writeFileSync(join(pdir, "mega", `${k}.html`), m.code);
    }
    if (h.astra) {
      writeFileSync(join(hdir, "astra.json"), JSON.stringify({ settings: h.astra.settings, logo: h.astra.logo ?? null, palette: kadence.palette }, null, 1) + "\n");
      writeFileSync(join(stage, "assets", "kit", "header-site.css"), h.astra.css);
    }
    if (h.footer) writeFileSync(join(pdir, "footer.html"), h.footer);
    // Sections shared by several pages: the theme makes each a synced pattern (inc/class-brand.php).
    if (Object.keys(kadence.shared).length) {
      const sdir = join(pdir, "shared");
      mkdirSync(sdir, { recursive: true });
      for (const [k, x] of Object.entries(kadence.shared)) writeFileSync(join(sdir, `${k}.html`), x.code);
      writeFileSync(join(stage, "data", "shared.json"), JSON.stringify(Object.fromEntries(Object.entries(kadence.shared).map(([k, x]) => [k, { title: x.title, pages: x.pages }])), null, 1) + "\n");
    }
    mergeVendorCss(site, stage, pages, shared);
    tokenize(site, stage, pdir, kadence.palette, fontFiles, config.theme.primaryButton, [...(graphics?.defs.values() ?? [])]);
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
  if (existsSync(gdir)) for (const f of readdirSync(gdir)) if (existsSync(join(gdir, f, "graphic.php"))) rmSync(join(gdir, f), { recursive: true });
  const list2 = [...(graphics?.defs.values() ?? [])].sort((a, b) => a.name.localeCompare(b.name));
  for (const g of list2) {
    const doc = `/**\n * ${g.title}\n * Used on: ${g.pages.join(", ")}\n *\n * @package AstraChild\n */`;
    mkdirSync(join(gdir, g.name), { recursive: true });
    writeFileSync(join(gdir, g.name, "graphic.php"), `<?php\n${doc}\n\ndefined( 'ABSPATH' ) || exit;\n?>\n${g.html}\n`);
  }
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
  };
  const pages = manifest.pages
    .filter((p) => existsSync(join(DIST, site, p.file)))
    .map((p) => ({ slug: p.slug, title: p.title, ...(p.frontPage ? { front: true } : {}), content: readFileSync(join(DIST, site, p.file), "utf8") }));
  const version = /^Version:\s*(\S+)/m.exec(readFileSync(join(THEME, "style.css"), "utf8"))?.[1] ?? "";
  const file = join(DIST, site, `${site}-import.json.gz`);
  const json = JSON.stringify({ format: "astra-child-import", site, label: manifest.site, version, data, pages });
  writeFileSync(file, gzipSync(new TextEncoder().encode(json), { level: 9 }));
  log.ok(`${relative(ROOT, file)} (${(statSync(file).size / 1024).toFixed(0)} KB: settings + ${pages.length} pages) → Customize → Website Brand → Import`);
  return file;
}

/**
 * Sites copied from a WordPress site load CSS from that site's assets/themes/, assets/plugins/ and assets/wp-includes/
 * (Astra, Kadence, plugins, the old child theme). They become one file, assets/css/<site>-bundle.css (and its
 * .editor.css copy), in the order the pages load them; url(…) inside is rewritten to still point at the same files.
 * The cascade stays as it was: the frameworks (Astra, Kadence, WordPress) load before everything else of the old site,
 * so their part of the bundle is in the nested layer site.vendor, which the rest of the site layer always beats; the
 * old site's own theme and plugin CSS keep their place: each page loads the bundle where it loaded the first of those.
 */
function mergeVendorCss(site: string, stage: string, pages: Record<string, PageAssets>, shared: { css: string[] }) {
  const isVendor = (f: string) => !isExternal(f) && /^assets\/(themes|plugins|wp-includes)\/.+\.css$/.test(f) && existsSync(join(stage, f));
  const order: string[] = [];
  for (const list of [shared.css, ...Object.values(pages).map((p) => p.css)]) for (const f of list) if (isVendor(f) && !order.includes(f)) order.push(f);
  if (!order.length) return;
  const bundle = `assets/css/${site}-bundle.css`;
  const framework = (f: string) => /^assets\/(themes\/astra|plugins\/kadence-blocks|wp-includes)\//.test(f);
  const rebase = (css: string, from: string) =>
    css.replace(/url\(\s*(["']?)(?!data:|https?:|\/|#|%23)([^"')]+)\1\s*\)/g, (_m, q: string, u: string) => `url(${q}${posix.relative(posix.dirname(bundle), posix.normalize(posix.join(posix.dirname(from), u)))}${q})`);
  for (const ext of [".css", ".editor.css"]) {
    const parts = order.map((f) => {
      const file = join(stage, f.replace(/\.css$/, ext));
      if (!existsSync(file)) return "";
      let css = rebase(readFileSync(file, "utf8"), f).replace(/@charset\s+["'][^"']*["'];?/gi, "");
      if (framework(f)) css = css.replace(/@layer site\s*\{/g, "@layer site.vendor {");
      return `/* ${f.replace(/^assets\//, "")} */\n${css}`;
    });
    mkdirSync(join(stage, "assets", "css"), { recursive: true });
    writeFileSync(join(stage, bundle.replace(/\.css$/, ext)), parts.filter(Boolean).join("\n"));
  }
  for (const f of order) for (const ext of [".css", ".editor.css"]) rmSync(join(stage, f.replace(/\.css$/, ext)), { force: true });
  const swap = (list: string[]) => {
    const own = list.findIndex((f) => order.includes(f) && !framework(f));
    const i = own >= 0 ? own : list.findIndex((f) => order.includes(f));
    if (i < 0) return list;
    const out = list.filter((f) => !order.includes(f));
    out.splice(list.slice(0, i).filter((f) => !order.includes(f)).length, 0, bundle);
    return out;
  };
  shared.css = swap(shared.css);
  for (const p of Object.values(pages)) p.css = swap(p.css);
  writeFileSync(join(stage, "data", "pages.json"), JSON.stringify({ _default: shared, ...pages }, null, 1) + "\n");
  // Folders the merge emptied.
  for (const f of order) {
    let d = dirname(join(stage, f));
    while (d.startsWith(join(stage, "assets") + "/") && existsSync(d) && !readdirSync(d).length) {
      rmSync(d, { recursive: true });
      d = dirname(d);
    }
  }
  log.ok(`${order.length} CSS files of themes/, plugins/, wp-includes/ → ${bundle}`);
}

/** theme/astra-child.zip: the complete theme. */
export function packageTheme() {
  const entries: Record<string, Uint8Array> = {};
  for (const file of walk(THEME)) entries[`${THEME_SLUG}/${relative(THEME, file).split("\\").join("/")}`] = readFileSync(file);
  const zip = THEME_ZIP;
  writeFileSync(zip, zipSync(entries, { level: 9 }));
  log.ok(`${relative(ROOT, zip)} (${(statSync(zip).size / 1024).toFixed(0)} KB, ${Object.keys(entries).length} files)`);
  return zip;
}
