/**
 * Writes a converted site's brand files straight into the canonical Universal Astra Child theme and packages it.
 * There is no separate per-site theme: universal-astra-child/ is the only theme source.
 *
 * Generated here (replaced on every run, only for this brand):
 *   brands/<site>/assets/{css,js,fonts,img}, brands/<site>/assets/kit/{inline*.css,header-site.css,icons,svg}
 *   brands/<site>/data/                     page and header settings (JSON)
 *   patterns/<site>/                        footer, mega menu and shared-section block code (.html)
 *   graphics/<site>/<graphic>/graphic.php   one folder per graphic
 * Hand-maintained in universal-astra-child/ (never overwritten): inc/, blocks/, brands/<site>/style.css + script.js,
 * and the brand's runtime kit files (brands/<site>/assets/kit/bridge.css, compat.js, editor.*, header.*, sprite.js).
 * No page content goes in the theme: that is in delivery/<site>/kadence (kadence/convert.ts).
 *
 *   delivery/universal-astra-child/universal-astra-child.zip
 */
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { zipSync } from "fflate";
import { parseDocument } from "htmlparser2";
import { findAll, findOne } from "domutils";
import render from "dom-serializer";
import type { Element } from "domhandler";
import { DIST, ROOT, SITES, buildDir, loadSite } from "../lib/paths.ts";
import { log } from "../lib/log.ts";
import type { SiteConfig } from "../lib/types.ts";
import { pageKey, sitePages } from "../kadence/convert.ts";
import type { KadenceResult } from "../kadence/convert.ts";
import { editorMainCss, editorRevealCss, inlineClasses, jsClasses, rewriteCss } from "../kadence/css.ts";

const UAC = join(ROOT, "universal-astra-child");
/** Kit files that are generated per build; every other file in brands/<site>/assets/kit/ is hand-maintained. */
const GENERATED_KIT = ["inline.css", "inline.editor.css", "header-site.css", "icons", "svg"];
const TEXT = /\.(php|css|js|json|md|txt|svg|html)$/;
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
          (e.type === "tag" && e.name === "link" && /\b(preconnect|preload|dns-prefetch|icon)\b/.test(e.attribs.rel ?? "")) ||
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

function tokens(config: SiteConfig, site: string): Record<string, string> {
  const t = config.theme;
  return {
    name: t.name,
    description: t.description ?? `${config.name} website as an Astra child theme.`,
    author: t.author ?? config.name,
    version: t.version,
    text_domain: t.textDomain,
    site,
    site_name: config.name,
    package: t.name.replace(/[^A-Za-z0-9]+/g, "_"),
    prefix: t.prefix,
    PREFIX: t.prefix.toUpperCase(),
  };
}

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}


/**
 * Icons and small drawings inside text are images in the editor (svg-store.ts): write those image files, and
 * data/svgs.json so the theme prints the real inline SVG on the site.
 */
function writeSvgs(stage: string, kadence: KadenceResult, sprite: string) {
  const icons = join(stage, "assets", "kit", "icons");
  const drawings = join(stage, "assets", "kit", "svg");
  mkdirSync(icons, { recursive: true });
  mkdirSync(drawings, { recursive: true });
  const doc = parseDocument(sprite, { decodeEntities: false });
  for (const name of kadence.svgs.icons) {
    const symbol = findOne((e) => e.name === "symbol" && e.attribs.id === name, doc.children, true);
    if (!symbol) continue;
    const inner = render(symbol.children, { decodeEntities: false } as never);
    const view = symbol.attribs.viewBox ?? "0 0 24 24";
    writeFileSync(join(icons, `${name}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" fill="none" stroke="#1f2937" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" color="#1f2937">${inner.replace(/currentColor/g, "#1f2937")}</svg>\n`);
  }
  const svgs: Record<string, string> = {};
  for (const [hash, svg] of kadence.svgs.drawings) {
    svgs[hash] = svg;
    const file = /xmlns=/.test(svg) ? svg : svg.replace(/^<svg\b/, '<svg xmlns="http://www.w3.org/2000/svg"');
    writeFileSync(join(drawings, `${hash}.svg`), file.replace(/currentColor/g, "#1f2937") + "\n");
  }
  writeFileSync(join(stage, "data", "svgs.json"), JSON.stringify(svgs) + "\n");
}

/** The icon sprite: src/icons.html, or the first hidden SVG with <symbol>s in a built page. */
function iconSprite(site: string, firstPage: string): string {
  const src = join(SITES, site, "src", "icons.html");
  if (existsSync(src)) return readFileSync(src, "utf8");
  const doc = parseDocument(readFileSync(join(SITES, site, firstPage), "utf8"), { decodeEntities: false });
  const svg = findOne((e) => e.name === "svg" && !!findOne((s) => s.name === "symbol", e.children, true), doc.children, true);
  return svg ? render(svg, { decodeEntities: false } as never) : '<svg width="0" height="0" style="position:absolute" aria-hidden="true"></svg>';
}

/**
 * Raise the last number of theme.version (2.2.0 → 2.2.1) and save it in websites/<site>/site.config.ts,
 * so every zip built gets a new version and WordPress sees it as an update.
 */
function bumpVersion(site: string, current: string): string {
  const file = join(SITES, site, "site.config.ts");
  const src = readFileSync(file, "utf8");
  const parts = current.split(".");
  const last = Number(parts[parts.length - 1]);
  if (!Number.isInteger(last)) throw new Error(`Theme version "${current}" in ${relative(ROOT, file)} must end in a number`);
  parts[parts.length - 1] = String(last + 1);
  const next = parts.join(".");
  const re = new RegExp(`(\\bversion:\\s*["'])${current.replace(/\./g, "\\.")}(["'])`);
  if (!re.test(src)) throw new Error(`Could not find version: "${current}" in ${relative(ROOT, file)}`);
  writeFileSync(file, src.replace(re, `$1${next}$2`));
  log.info(`theme version ${current} → ${next}`);
  return next;
}

export async function buildTheme(site: string, kadence?: KadenceResult, { bump = true } = {}) {
  const graphics = kadence?.graphics;
  const config = await loadSite(site);
  if (bump) config.theme.version = bumpVersion(site, config.theme.version);
  const { slug, version } = config.theme;
  log.step(`Theme · ${config.name}`);

  const stage = join(buildDir(site), "theme", site);
  rmSync(join(buildDir(site), "theme"), { recursive: true, force: true });
  mkdirSync(stage, { recursive: true });
  const vars = tokens(config, site);
  const brandDir = join(UAC, "brands", site);
  if (!existsSync(join(UAC, "inc", "brands", site, "bootstrap.php")))
    throw new Error(`universal-astra-child/inc/brands/${site}/ is missing: add the brand runtime (copy an integrated brand's inc/brands/<brand>/ and brands/<brand>/assets/kit/ runtime files, rename the prefix) before converting.`);

  // 2. The site's assets, unchanged (minus its own jQuery copy).
  const assets = join(SITES, site, "assets");
  if (existsSync(assets)) {
    cpSync(assets, join(stage, "assets"), { recursive: true, filter: (p) => !isJquery(p) });
  }
  const files = sitePages(site, config.theme.skipPages);
  mkdirSync(join(stage, "assets", "img"), { recursive: true });
  writeFileSync(join(stage, "assets", "img", "icons.svg"), iconSprite(site, files[0]));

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
      // Editor copy without the layer: in the editor WordPress's and Kadence's CSS are not layered (see inc/assets.php).
      const editorCss = editorMainCss(rewriteCss(source, kadence.entries));
      const reveal = editorRevealCss(editorCss, toggled, present);
      writeFileSync(file.replace(/\.css$/, ".editor.css"), editorCss + (reveal ? `\n/* Editor: final state of what the site's JS reveals. */\n${reveal}\n` : ""));
    }
    writeFileSync(join(stage, "data", "inline-classes.json"), JSON.stringify([...inline].sort()) + "\n");
    const inlineStyles = [...kadence.inlineCss].map(([c, style]) => `.${c}{${style}}`).join("\n");
    mkdirSync(join(stage, "assets", "kit"), { recursive: true });
    writeFileSync(join(stage, "assets", "kit", "inline.css"), rewriteCss(inlineStyles + "\n", kadence.entries, { layer: "site" }));
    writeFileSync(join(stage, "assets", "kit", "inline.editor.css"), rewriteCss(inlineStyles + "\n", kadence.entries));
    writeSvgs(stage, kadence, iconSprite(site, files[0]));
    writeFileSync(join(stage, "data", "scripts.json"), JSON.stringify(kadence.scripts, null, 1) + "\n");
    const hdir = join(stage, "data", "header");
    // Block code (footer, mega menus, shared sections): universal-astra-child/patterns/<site>/, no .html in brands/.
    const pdir = join(UAC, "patterns", site);
    rmSync(pdir, { recursive: true, force: true });
    mkdirSync(pdir, { recursive: true });
    mkdirSync(hdir, { recursive: true });
    const h = kadence.header;
    // Astra header (inc/header.php): menu + mega menus, Customizer settings, logo, and the site's header CSS.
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
    // Sections shared by several pages: the theme makes each a synced pattern (inc/shared.php).
    if (Object.keys(kadence.shared).length) {
      const sdir = join(pdir, "shared");
      mkdirSync(sdir, { recursive: true });
      for (const [k, x] of Object.entries(kadence.shared)) writeFileSync(join(sdir, `${k}.html`), x.code);
      writeFileSync(join(stage, "data", "shared.json"), JSON.stringify(Object.fromEntries(Object.entries(kadence.shared).map(([k, x]) => [k, { title: x.title, pages: x.pages }])), null, 1) + "\n");
    }
  }

  // 4. Into the universal theme: replace only this brand's generated files.
  for (const d of ["css", "js", "fonts", "img"]) rmSync(join(brandDir, "assets", d), { recursive: true, force: true });
  for (const f of GENERATED_KIT) rmSync(join(brandDir, "assets", "kit", f), { recursive: true, force: true });
  rmSync(join(brandDir, "data"), { recursive: true, force: true });
  cpSync(join(stage, "assets"), join(brandDir, "assets"), { recursive: true });
  cpSync(join(stage, "data"), join(brandDir, "data"), { recursive: true });
  rmSync(stage, { recursive: true, force: true });

  // 5. Graphics: graphics/<site>/<name>/graphic.php, rendered by the global "<Site> Graphic" block
  // (blocks/<site>-graphic/). The block's list comes from these files' doc comments (inc/brands/<site>/graphics.php).
  const gdir = join(UAC, "graphics", site);
  if (existsSync(gdir)) for (const f of readdirSync(gdir)) if (existsSync(join(gdir, f, "graphic.php"))) rmSync(join(gdir, f), { recursive: true });
  const list2 = [...(graphics?.defs.values() ?? [])].sort((a, b) => a.name.localeCompare(b.name));
  for (const g of list2) {
    const doc = `/**\n * ${g.title}\n * Used on: ${g.pages.join(", ")}\n *\n * @package UniversalAstraChild\n */`;
    mkdirSync(join(gdir, g.name), { recursive: true });
    writeFileSync(join(gdir, g.name, "graphic.php"), `<?php\n${doc}\n\ndefined( 'ABSPATH' ) || exit;\n?>\n${g.html}\n`);
  }
  log.ok(`universal-astra-child: brands/${site}/ (${list.length} pages), graphics/${site}/ (${list2.length} graphics)`);
  void vars; void version; void slug;
  return packageUniversal();
}

/** delivery/universal-astra-child/universal-astra-child.zip: the complete canonical theme. */
export function packageUniversal() {
  const out = join(DIST, "universal-astra-child");
  mkdirSync(out, { recursive: true });
  const entries: Record<string, Uint8Array> = {};
  for (const file of walk(UAC)) entries[`universal-astra-child/${relative(UAC, file).split("\\").join("/")}`] = readFileSync(file);
  const zip = join(out, "universal-astra-child.zip");
  writeFileSync(zip, zipSync(entries, { level: 9 }));
  log.ok(`${relative(ROOT, zip)} (${(statSync(zip).size / 1024).toFixed(0)} KB, ${Object.keys(entries).length} files)`);
  return zip;
}
