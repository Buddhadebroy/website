/**
 * Builds the child theme zip: the skeleton (builder/theme/skeleton) + the site's assets + page settings.
 * No page content goes in the theme. That is in child-themes/<site>/kadence (builder/kadence/convert.ts).
 *
 *   child-themes/<site>/theme/<slug>-<version>.zip
 */
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { zipSync } from "fflate";
import { parseDocument } from "htmlparser2";
import { findAll, findOne } from "domutils";
import render from "dom-serializer";
import type { Element } from "domhandler";
import { DIST, KIT, ROOT, SITES, loadSite } from "../lib/paths.ts";
import { log } from "../lib/log.ts";
import type { SiteConfig } from "../lib/types.ts";
import { pageKey, sitePages } from "../kadence/convert.ts";
import type { GraphicRegistry } from "../graphics/registry.ts";

const SKELETON = join(KIT, "theme", "skeleton");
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

/** The icon sprite: src/icons.html, or the first hidden SVG with <symbol>s in a built page. */
function iconSprite(site: string, firstPage: string): string {
  const src = join(SITES, site, "src", "icons.html");
  if (existsSync(src)) return readFileSync(src, "utf8");
  const doc = parseDocument(readFileSync(join(SITES, site, firstPage), "utf8"), { decodeEntities: false });
  const svg = findOne((e) => e.name === "svg" && !!findOne((s) => s.name === "symbol", e.children, true), doc.children, true);
  return svg ? render(svg, { decodeEntities: false } as never) : '<svg width="0" height="0" style="position:absolute" aria-hidden="true"></svg>';
}

export async function buildTheme(site: string, graphics?: GraphicRegistry) {
  const config = await loadSite(site);
  const { slug, version } = config.theme;
  log.step(`Theme · ${config.name}`);

  const out = join(DIST, site, "theme");
  const stage = join(out, slug);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(stage, { recursive: true });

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
    JSON.stringify({ site: config.name, prefix: config.theme.prefix, headerPattern: `${config.name} Header`, footerPattern: `${config.name} Footer` }, null, 2) + "\n",
  );

  // 4. Graphic blocks: blocks/<name>/block.json + template.html, and data/graphics.json for the editor.
  const t = config.theme;
  const list2 = [...(graphics?.defs.values() ?? [])].sort((a, b) => a.name.localeCompare(b.name));
  for (const g of list2) {
    const dir = join(stage, "blocks", g.name);
    mkdirSync(dir, { recursive: true });
    const name = graphics!.blockName(g);
    const description = `From: ${g.pages.join(", ")}. Edit the texts and colours in the sidebar.`;
    writeFileSync(join(dir, "template.html"), g.template + "\n");
    writeFileSync(
      join(dir, "block.json"),
      JSON.stringify(
        {
          $schema: "https://schemas.wp.org/trunk/block.json",
          apiVersion: 3,
          name,
          title: `Graphic: ${g.title}`,
          category: `${t.prefix}-graphics`,
          icon: "art",
          description,
          keywords: ["graphic", ...g.pages],
          textdomain: t.textDomain,
          attributes: {
            kitPage: { type: "string" },
            ...Object.fromEntries(g.fields.map((f) => [f.key, { type: "string", default: f.default }])),
          },
          supports: { html: false, className: false, customClassName: false },
        },
        null,
        2,
      ) + "\n",
    );
  }
  writeFileSync(
    join(stage, "data", "graphics.json"),
    JSON.stringify(
      {
        category: `${t.prefix}-graphics`,
        blocks: list2.map((g) => ({ name: graphics!.blockName(g), title: `Graphic: ${g.title}`, description: `From: ${g.pages.join(", ")}`, fields: g.fields })),
      },
      null,
      1,
    ) + "\n",
  );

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
