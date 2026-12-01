/**
 * GUIDE.md for a converted site: what to install and, page by page, every section in order with the graphics
 * inside it and what animates. Reads only the build output (delivery/<site>/). The `theme` command writes it after
 * every build; on its own:
 *
 *   npx tsx tools/guide.ts <site>      → delivery/<site>/GUIDE.md
 *
 * The graphics are already inside the Kadence code (as "<Site> Graphic" blocks): the guide lists them so it is
 * clear which section shows which graphic, not because anything has to be added by hand.
 */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { unzipSync, strFromU8 } from "fflate";
import postcss from "postcss";
import { pathToFileURL } from "node:url";
import { DIST, ROOT, SITES, buildDir } from "./lib/paths.ts";

interface Page {
  key: string;
  title: string;
  slug: string;
  file: string;
  frontPage?: boolean;
  blocks?: number;
  graphics?: number;
}

/** Write delivery/<site>/GUIDE.md. Returns its path. */
export function writeGuide(site: string): string {
  const out = join(DIST, site);
  const manifestFile = join(buildDir(site), "manifest.json");
  if (!existsSync(manifestFile)) throw new Error(`No build for ${site}: ${relative(ROOT, manifestFile)} is missing.`);
  const manifest = JSON.parse(readFileSync(manifestFile, "utf8")) as { site: string; theme: string; prefix: string; pages: Page[] };

  // The newest theme zip and the files in it.
  const zips = readdirSync(out)
    .filter((f) => f.endsWith(".zip"))
    .map((f) => ({ f, t: statSync(join(out, f)).mtimeMs }))
    .sort((a, b) => b.t - a.t);
  const zipName = zips[0]?.f ?? "";
  const zip = zipName ? unzipSync(readFileSync(join(out, zipName))) : {};
  const inZip = (path: string) => {
    const k = Object.keys(zip).find((x) => x.endsWith(`/${path}`));
    return k ? strFromU8(zip[k]) : "";
  };

  // Graphics: label (first doc-comment line) and HTML.
  const graphics = new Map<string, { label: string; html: string }>();
  for (const k of Object.keys(zip)) {
    const m = /\/graphic\/parts\/([\w-]+)\.php$/.exec(k);
    if (!m) continue;
    const src = strFromU8(zip[k]);
    const label = /\*\s+([^\n*][^\n]*)/.exec(src)?.[1].trim() ?? m[1];
    graphics.set(m[1], { label, html: src.split("?>").slice(1).join("?>") });
  }

  // Classes the site CSS animates (a rule with animation / animation-name), and what the site JS toggles on scroll.
  const animated = new Set<string>();
  const cssDir = join(SITES, site, "assets", "css");
  for (const f of existsSync(cssDir) ? readdirSync(cssDir).filter((x) => x.endsWith(".css")) : []) {
    try {
      postcss.parse(readFileSync(join(cssDir, f), "utf8")).walkRules((rule) => {
        let p = rule.parent;
        while (p && p.type === "atrule") {
          if (/keyframes/i.test((p as postcss.AtRule).name)) return;
          p = p.parent;
        }
        let anim = false;
        rule.walkDecls(/^animation(-name)?$/, (d) => {
          if (!/^none\b/.test(d.value)) anim = true;
        });
        if (!anim) return;
        for (const sel of rule.selectors) {
          // The subject's classes (last compound).
          const last = sel.trim().split(/[\s>+~]+/).pop() ?? "";
          for (const c of last.match(/\.[\w-]+/g) ?? []) animated.add(c.slice(1));
        }
      });
    } catch {
      /* a file postcss cannot read: skip */
    }
  }
  const scripts = (() => {
    try {
      return JSON.parse(inZip("data/scripts.json") || "{}") as Record<string, string[]>;
    } catch {
      return {};
    }
  })();

  const classesIn = (html: string) => new Set((html.match(/class="([^"]*)"/g) ?? []).flatMap((m) => m.slice(7, -1).split(/\s+/)).concat((html.match(/"className":"([^"]*)"/g) ?? []).flatMap((m) => m.slice(13, -1).split(/\s+/))));
  const animOf = (html: string) => [...classesIn(html)].filter((c) => animated.has(c));
  const text = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#?\w+;/g, " ").replace(/\s+/g, " ").trim();

  /** Top-level blocks of a page: [comment attrs, full code]. */
  function sections(code: string) {
    const list: { attrs: string; code: string }[] = [];
    const re = /<!-- (\/?)wp:([\w/-]+)(.*?)(\/?)-->/g;
    let depth = 0;
    let start = 0;
    let attrs = "";
    for (let m; (m = re.exec(code)); ) {
      const [whole, close, , a, self] = m;
      if (close) {
        depth--;
        if (depth === 0) list.push({ attrs, code: code.slice(start, m.index + whole.length) });
        continue;
      }
      if (depth === 0) {
        start = m.index;
        attrs = a;
        if (self) {
          list.push({ attrs, code: whole });
          continue;
        }
      }
      if (!self) depth++;
    }
    return list;
  }

  const lines: string[] = [];
  const g = (name: string) => graphics.get(name);
  lines.push(`# ${manifest.site}: install guide`);
  lines.push("");
  lines.push(`Built ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC. Everything is in this folder (\`delivery/${site}/\`):`);
  lines.push("");
  lines.push(`| What | File |`);
  lines.push(`|---|---|`);
  lines.push(`| Theme zip | \`${zipName}\` |`);
  lines.push(`| Kadence code, one file per page | \`kadence/<page>.html\` |`);
  lines.push("");
  lines.push("## 1. Install once");
  lines.push("1. Plugins: install and activate **Kadence Blocks**. Themes: install **Astra** (parent theme).");
  lines.push(`2. Appearance → Themes → Add New → Upload Theme → \`${zipName}\` → Activate.`);
  lines.push("3. Settings → Permalinks → **Post name** → Save.");
  lines.push("");
  lines.push("On activation the theme sets up the header (Astra Header Builder), the menu (Appearance → Menus), the mega menus (Appearance → Mega Menus) and the footer. Nothing to paste for those.");
  lines.push("");
  lines.push("## 2. Pages");
  lines.push("For each page: Pages → Add New → title and slug from the table → ⋮ menu → **Code editor** → paste the whole file → **Exit code editor** → Publish.");
  lines.push("");
  lines.push("**Graphics and animations are already inside the code.** Each graphic is a *" + manifest.site + " Graphic* block in its section, and the animations come from the theme's CSS and JS, so there is nothing to add by hand. The lists below only show where each one is.");
  lines.push("");
  const front = manifest.pages.find((p) => p.frontPage);
  if (front) lines.push(`Then Settings → Reading → *A static page* → Homepage: **${front.title}**.`);
  lines.push("");
  lines.push("| # | Page title | Slug | File | Sections | Graphics |");
  lines.push("|---|---|---|---|---|---|");
  /** The page's sections; a page wrapped in one outer block lists that block's children instead. */
  function pageSectionsOf(code: string) {
    let secs = sections(code);
    for (let i = 0; i < 3 && secs.length === 1; i++) {
      const whole = secs[0].code;
      const inner = whole.slice(whole.indexOf("-->") + 3, whole.lastIndexOf("<!-- /"));
      const next = sections(inner);
      if (next.length <= 1 && next[0]?.code === secs[0].code) break;
      secs = next;
    }
    return secs;
  }
  const pageSections = manifest.pages.map((p) => ({ p, secs: existsSync(join(out, p.file)) ? pageSectionsOf(readFileSync(join(out, p.file), "utf8")) : [] }));
  pageSections.forEach(({ p, secs }, i) => {
    lines.push(`| ${i + 1} | ${p.title} | \`${p.slug}\`${p.frontPage ? " (home)" : ""} | \`${p.file}\` | ${secs.length} | ${p.graphics ?? 0} |`);
  });
  lines.push("");
  lines.push("## 3. Sections of every page");
  lines.push("In the order they appear. *Graphic* = the graphic block in that section (pick another one in its block sidebar). *Animated* = moves on its own or when scrolled into view.");
  for (const { p, secs } of pageSections) {
    lines.push("");
    lines.push(`### ${p.title} (\`${p.slug}\`)`);
    if (scripts[p.key]?.length) lines.push(`Page script: ${scripts[p.key].length} inline script(s), loaded by the theme automatically.`);
    lines.push("");
    lines.push("| # | Section | Class | Graphics | Animated |");
    lines.push("|---|---|---|---|---|");
    secs.forEach((s, i) => {
      const cls = /"className":"([^"]*)"/.exec(s.attrs)?.[1].replace(/\bkit-[\w-]+/g, "").trim() ?? "";
      const heading = /<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/.exec(s.code);
      const title = heading ? text(heading[1]) : text(s.code).slice(0, 60);
      const names = [...s.code.matchAll(/wp:[\w-]+\/graphic \{"name":"([\w-]+)"/g)].map((m) => m[1]);
      const gList = names.map((n) => `\`${n}\``).join(", ") || "–";
      const anim = new Set([...animOf(s.code), ...names.flatMap((n) => animOf(g(n)?.html ?? ""))]);
      lines.push(`| ${i + 1} | ${title.replace(/\|/g, "/").slice(0, 70) || "–"} | ${cls ? `\`${cls}\`` : "–"} | ${gList} | ${anim.size ? "yes" : "–"} |`);
    });
  }
  lines.push("");
  writeFileSync(join(out, "GUIDE.md"), lines.join("\n"));
  return join(out, "GUIDE.md");
}

// On its own: npx tsx tools/guide.ts <site>
if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const site = process.argv[2];
  if (!site) {
    console.error("Usage: npx tsx tools/guide.ts <site>");
    process.exit(1);
  }
  console.log(`✓ ${relative(ROOT, writeGuide(site))}`);
}
