/**
 * Builds the child theme zip: the shared skeleton (tools/theme-skeleton, the same for every site) + the site's
 * assets + page settings. No page content goes in the theme: that is in delivery/<site>/kadence (kadence/convert.ts).
 *
 *   delivery/<site>/<slug>-<version>.zip
 */
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { zipSync } from "fflate";
import { parseDocument } from "htmlparser2";
import { findAll, findOne } from "domutils";
import render from "dom-serializer";
import type { Element } from "domhandler";
import { DIST, KIT, ROOT, SITES, buildDir, loadSite } from "../lib/paths.ts";
import { log } from "../lib/log.ts";
import type { SiteConfig } from "../lib/types.ts";
import { pageKey, sitePages } from "../kadence/convert.ts";
import type { KadenceResult } from "../kadence/convert.ts";
import { editorMainCss, editorRevealCss, inlineClasses, jsClasses, rewriteCss } from "../kadence/css.ts";

const SKELETON = join(KIT, "theme-skeleton");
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

/** Copy a folder into `to`, filling in {{tokens}} in text files. */
function copyTemplate(from: string, to: string, vars: Record<string, string>) {
  for (const file of walk(from)) {
    const dest = join(to, relative(from, file));
    mkdirSync(join(dest, ".."), { recursive: true });
    if (TEXT.test(file)) {
      writeFileSync(dest, readFileSync(file, "utf8").replace(/\{\{(\w+)\}\}/g, (m, k) => vars[k] ?? m));
    } else {
      cpSync(file, dest);
    }
  }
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

  const out = join(DIST, site);
  const stage = join(buildDir(site), "theme", slug);
  rmSync(join(buildDir(site), "theme"), { recursive: true, force: true });
  mkdirSync(stage, { recursive: true });
  // One zip in the delivery folder: the old ones go.
  if (existsSync(out)) for (const f of readdirSync(out)) if (f.endsWith(".zip")) rmSync(join(out, f));

  // 1. Skeleton (your theme structure).
  const vars = tokens(config, site);
  copyTemplate(SKELETON, stage, vars);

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
    mkdirSync(hdir, { recursive: true });
    const h = kadence.header;
    // Astra header (inc/header.php): menu + mega menus, Customizer settings, logo, and the site's header CSS.
    if (h.menu.length) {
      const megas = Object.fromEntries(Object.entries(h.megas).map(([k, m]) => [k, { title: m.title, className: m.className }]));
      writeFileSync(join(hdir, "menu.json"), JSON.stringify({ menu: h.menu, megas, linkClass: h.linkClass ?? "", activeClass: "on" }, null, 1) + "\n");
      mkdirSync(join(hdir, "mega"), { recursive: true });
      for (const [k, m] of Object.entries(h.megas)) writeFileSync(join(hdir, "mega", `${k}.html`), m.code);
    }
    if (h.astra) {
      writeFileSync(join(hdir, "astra.json"), JSON.stringify({ settings: h.astra.settings, logo: h.astra.logo ?? null, palette: kadence.palette }, null, 1) + "\n");
      writeFileSync(join(stage, "assets", "kit", "header-site.css"), h.astra.css);
    }
    if (h.footer) writeFileSync(join(hdir, "footer.html"), h.footer);
    // Sections shared by several pages: the theme makes each a synced pattern (inc/shared.php).
    if (Object.keys(kadence.shared).length) {
      const sdir = join(stage, "data", "shared");
      mkdirSync(sdir, { recursive: true });
      for (const [k, x] of Object.entries(kadence.shared)) writeFileSync(join(sdir, `${k}.html`), x.code);
      writeFileSync(join(stage, "data", "shared.json"), JSON.stringify(Object.fromEntries(Object.entries(kadence.shared).map(([k, x]) => [k, { title: x.title, pages: x.pages }])), null, 1) + "\n");
    }
  }

  // 4. Graphics: one PHP file per graphic in graphic/parts/, rendered by the single "{{site_name}} Graphic" block
  // (graphic/block/, from the skeleton). The block's sidebar list comes from these files' own doc comments
  // (see inc/graphics.php), so nothing else needs writing out here.
  const list2 = [...(graphics?.defs.values() ?? [])].sort((a, b) => a.name.localeCompare(b.name));
  if (list2.length) mkdirSync(join(stage, "graphic", "parts"), { recursive: true });
  for (const g of list2) {
    const doc = `/**\n * ${g.title}\n * Used on: ${g.pages.join(", ")}\n *\n * @package ${vars.package}\n */`;
    writeFileSync(join(stage, "graphic", "parts", `${g.name}.php`), `<?php\n${doc}\n\ndefined( 'ABSPATH' ) || exit;\n?>\n${g.html}\n`);
  }

  // 5. Site-only extras: <site>/theme/ is copied over the result (extra inc/*.php, screenshot.png …).
  const extra = join(SITES, site, "theme");
  if (existsSync(extra)) copyTemplate(extra, stage, vars);

  // 6. Zip, with the theme folder at the top.
  const entries: Record<string, Uint8Array> = {};
  for (const file of walk(stage)) entries[`${slug}/${relative(stage, file).split("\\").join("/")}`] = readFileSync(file);
  const zip = join(out, `${slug}-${version}.zip`);
  writeFileSync(zip, zipSync(entries, { level: 9 }));
  rmSync(stage, { recursive: true, force: true });

  const size = (statSync(zip).size / 1024).toFixed(0);
  log.ok(`${relative(ROOT, zip)} (${size} KB, ${Object.keys(entries).length} files, ${list.length} pages, ${list2.length} graphic blocks)`);
  return zip;
}
