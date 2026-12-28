/**
 * GUIDE.md for a converted site: what to install and, page by page, every section in order with the graphics
 * inside it and what animates. Reads only the build output (theme/kadence-code/<site>/). The `theme` command writes it after
 * every build; on its own:
 *
 *   npx tsx tools/guide.ts <site>      → theme/kadence-code/<site>/GUIDE.md
 *
 * The graphics are already inside the Kadence code (as "<Site> Graphic" blocks): the guide lists them so it is
 * clear which section shows which graphic, not because anything has to be added by hand.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join, relative } from "node:path";
import postcss from "postcss";
import { pathToFileURL } from "node:url";
import { DIST, ROOT, siteDir, THEME, THEME_SLUG, buildDir, patternsDir } from "./lib/paths.ts";

interface Page {
  key: string;
  title: string;
  slug: string;
  file: string;
  frontPage?: boolean;
  blocks?: number;
  graphics?: number;
}

/** Write theme/kadence-code/<site>/GUIDE.md. Returns its path. */
export function writeGuide(site: string): string {
  const out = join(DIST, site);
  const manifestFile = join(buildDir(site), "manifest.json");
  if (!existsSync(manifestFile)) throw new Error(`No build for ${site}: ${relative(ROOT, manifestFile)} is missing.`);
  const manifest = JSON.parse(readFileSync(manifestFile, "utf8")) as { site: string; theme: string; prefix: string; pages: Page[]; products?: Page[]; posts?: { key: string; title: string; file: string; category: string }[] };

  // The brand's files in the theme.
  const zipName = `${THEME_SLUG}.zip`;
  // The site's settings: kept by the build in .build/data/ (in WordPress they come from the import file).
  const inZip = (path: string) => {
    const f = join(buildDir(site), path);
    return existsSync(f) ? readFileSync(f, "utf8") : "";
  };

  // Graphics: label (first doc-comment line) and HTML.
  const graphics = new Map<string, { label: string; html: string }>();
  const gdir = join(THEME, "graphics", site);
  for (const name of existsSync(gdir) ? readdirSync(gdir) : []) {
    const f = join(gdir, name, "graphic.php");
    if (!existsSync(f)) continue;
    const src = readFileSync(f, "utf8");
    const label = /\*\s+([^\n*][^\n]*)/.exec(src)?.[1].trim() ?? name;
    graphics.set(name, { label, html: src.split("?>").slice(1).join("?>") });
  }

  // Classes the site CSS animates (a rule with animation / animation-name), and what the site JS toggles on scroll.
  const animated = new Set<string>();
  const cssDir = join(siteDir(site), "assets", "css");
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
  lines.push(`Built ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC. The page code is in this folder (\`theme/kadence-code/${site}/\`):`);
  lines.push("");
  // Menu and mega menus from the theme's data (the user adds them by hand).
  const menuData = (() => {
    try {
      return JSON.parse(inZip("data/header/menu.json") || "{}") as {
        menu?: { title: string; url: string; mega?: string; children?: { title: string; url: string }[] }[];
        megas?: Record<string, { title: string }>;
      };
    } catch {
      return {};
    }
  })();
  const megas = Object.entries(menuData.megas ?? {});
  const sharedData = (() => {
    try {
      return JSON.parse(inZip("data/shared.json") || "{}") as Record<string, { title: string; pages: string[] }>;
    } catch {
      return {};
    }
  })();
  const titleOf = (key: string) => [...manifest.pages, ...(manifest.products ?? [])].find((p) => p.key === key)?.title ?? key;
  const front = manifest.pages.find((p) => p.frontPage);
  let step = 0;
  const h2 = (t: string) => lines.push(`## ${++step}. ${t}`);

  lines.push(`| What | File |`);
  lines.push(`|---|---|`);
  lines.push(`| Theme zip (shared by every brand) | \`theme/${zipName}\` |`);
  if (megas.length) lines.push(`| Mega menu code | \`mega-menus/<name>.html\` |`);
  lines.push(`| **Import file: settings + every page** | \`${site}-import.json.gz\` |`);
  lines.push(`| Page code, one file per page (the import already has it) | \`<page>.html\` |`);
  const imageDir = join(DIST, site, "images");
  const images = existsSync(imageDir) ? readdirSync(imageDir) : [];
  if (images.length) lines.push(`| Images for the Media Library (${images.length}) | \`images/\` |`);
  lines.push("");
  lines.push("Do the steps in this order.");
  lines.push("");
  if (images.length) {
    h2("Upload the images");
    lines.push(`The theme holds no images. Media → **Add New** → drag in every file of \`images/\` (${images.length} files) and keep their names. The page code links to them by name, and the theme finds them wherever WordPress stores them. Do this first, so the pages show their images as soon as you paste them.`);
    lines.push("");
    const known = (JSON.parse(inZip("data/theme.json") || "{}") as { uploads?: Record<string, string> }).uploads ?? {};
    const needed = images.filter((f) => !known[basename(f)]).map((f) => `\`${basename(f)}\``);
    if (needed.length < images.length) {
      lines.push(`On the live site ${images.length - needed.length} of them are already in the Media Library under another name, and the theme uses those (after the settings import). There, upload only: ${needed.join(", ") || "nothing"}.`);
      lines.push("");
    }
    lines.push("SVG files upload only for administrators (the theme allows them for you).");
    lines.push("");
  }

  h2("Upload the theme");
  lines.push("1. Plugins → Add New: install and activate **Kadence Blocks**.");
  lines.push("2. Appearance → Themes → Add New: install **Astra** (the parent theme, do not activate it).");
  lines.push(`3. Appearance → Themes → Add New → Upload Theme → \`${zipName}\` → Install → **Activate** (if **Astra Child** is already installed, choose **Replace current with uploaded**; the brand chosen in the older *Universal Astra Child* theme is kept).`);
  lines.push(`4. Appearance → Customize → **Website Brand** → **${manifest.site}** → Publish. Only ${manifest.site}'s CSS/JS, header and footer load; the ${manifest.site} Graphic and Icon blocks are available for every brand.`);
  lines.push("");
  lines.push("");
  h2("Import the website");
  lines.push(`Appearance → **Customize** → **Website Brand** → **Import website settings** → choose \`${site}-import.json.gz\` → **Import**. The Customizer reloads with ${manifest.site} selected. The theme holds no website settings: this file brings them (which CSS and JS each page loads, header, menu, mega menus, colours, fonts, buttons, drawings, shared sections), and the header, menu, mega menus, footer and shared sections are created on that reload. Tick **Also create or update the pages** to create every page with its Kadence code too (pages with the same slug are replaced; otherwise paste the page files as below). Import again after every update.`);
  lines.push("");
  lines.push("The mega menu and menu steps below are only needed if you build them by hand instead.");
  lines.push("");
  lines.push("The import fills in the header for you: logo, top bar, buttons, colours and heights (Appearance → Customize → Header Builder), and creates the footer. Change them there any time.");
  lines.push("");
  lines.push("**Popups** are in Appearance → **Popups** (after Mega Menus): build one with blocks and choose in **Popup settings** which pages show it, when it opens (the visitor is about to leave, a button with the popup's link, after some seconds) and when it comes back after closing (every visit, after 24 hours, never).");
  lines.push("");
  lines.push("**Fonts** come from Appearance → Customize → Global → **Typography** (body font and heading font). The theme sets them to the site's fonts once; Astra loads them and serves them from your own site. Change the font there and every page follows. The theme holds no font files.");
  const sharedList = Object.values(sharedData);
  if (sharedList.length) {
    lines.push("");
    lines.push(`It also creates **${sharedList.length} shared sections** as synced patterns: sections that are the same on several pages. Edit one in Appearance → **Patterns** and every page that uses it changes. The page code already uses them, so there is nothing to paste for these. Import the settings **before** you paste the pages: a shared section stays empty until its pattern exists.`);
    lines.push("");
    lines.push("| Pattern | Used on |");
    lines.push("|---|---|");
    for (const x of sharedList) lines.push(`| **${manifest.site}: ${x.title}** | ${x.pages.map(titleOf).join(", ")} |`);
  }
  lines.push("");

  h2("Settings");
  lines.push("1. Settings → Permalinks → **Post name** → Save Changes.");
  lines.push("");

  if (megas.length) {
    h2("Mega menus");
    lines.push("For each row: Appearance → **Mega Menus** → Add New → type the **title** exactly as shown (the title picks the panel's style) → ⋮ menu (top right) → **Code editor** → paste the whole file → **Exit code editor** → **Publish**.");
    lines.push("");
    lines.push("| # | Title | File |");
    lines.push("|---|---|---|");
    megas.forEach(([k, m], i) => lines.push(`| ${i + 1} | **${m.title}** | \`mega-menus/${k}.html\` |`));
    lines.push("");
  }

  if (menuData.menu?.length) {
    h2("Menu");
    lines.push(`1. Appearance → Menus → **create a new menu** → name: **${manifest.site} Menu** → Create Menu.`);
    lines.push("2. Add the items below as **Custom Links** (URL + Link Text), in this order. Drag sub items under their parent (slightly to the right).");
    if (megas.length) lines.push("3. Items with a mega menu: open the item (click its arrow) → **Mega menu** → choose it. Their URL is `#`.");
    lines.push(`${megas.length ? 4 : 3}. Menu Settings → Display location: tick **Primary Menu** and **Mobile Menu** → **Save Menu**.`);
    lines.push("");
    lines.push("| # | Link Text | URL | Sub item of | Mega menu |");
    lines.push("|---|---|---|---|---|");
    let n = 0;
    for (const item of menuData.menu) {
      const mega = item.mega ? menuData.megas?.[item.mega]?.title ?? item.mega : "";
      lines.push(`| ${++n} | **${item.title}** | \`${item.url}\` | – | ${mega || "–"} |`);
      for (const c of item.children ?? []) lines.push(`| ${++n} | ${c.title} | \`${c.url}\` | ${item.title} | – |`);
    }
    lines.push("");
    if (megas.length) lines.push("On a computer a mega menu item opens its panel; on phones it opens its sub items, which is why they are in the menu too.");
    lines.push("");
  }

  const productDir = join(out, "products");
  const products = existsSync(productDir) ? readdirSync(productDir).filter((f) => f.endsWith(".html")) : [];
  if (products.length) {
    h2("Products (WooCommerce)");
    lines.push("These are WooCommerce products, not pages: do not create pages for them. The menu, the footer and every button link to `/product/<slug>/`. The single product page shows only the product's description, in the website's design (`brands/" + site + "/woocommerce/content-single-product.php`). The quickest way: in Customize → Website Brand → **Import website settings** tick **Replace the descriptions of existing WooCommerce products**; prices, plans and settings stay. Or by hand, for each row: Products → the product with this slug → ⋮ menu → **Code editor** → paste the whole file in place of the old description → **Update**.");
    lines.push("");
    lines.push("| Product slug | Code |");
    lines.push("|---|---|");
    for (const f of products) lines.push(`| \`${f.replace(/\.html$/, "")}\` | \`products/${f}\` |`);
    lines.push("");
    lines.push("`[variation_display]` in the description prints the plan picker, **Buy Now** and the price bar at the bottom of the screen, from the product's variations: change names and prices in WooCommerce. The three price cards further down are normal blocks whose price, saving and price per site are `[plan_price plan=\"2\"]` (add `show=\"save\"` or `show=\"per-site\"`), also from the variations: plan 1, 2 and 3 are the plans in the picker, sorted by their number of sites, so name every variation with it (1 Site, 3 Sites, 10 Sites). `[api_meta key=\"_api_new_version\"]` and `[api_meta key=\"_api_last_updated\" format=\"date\"]` show the latest release and its date from the product (WooCommerce API Manager); `default=\"…\"` is the text shown while the product has none. Every button puts its plan in the cart and opens the checkout. A product whose description has no Kadence blocks keeps WooCommerce's own layout.");
    lines.push("");
  }

  if (manifest.posts?.length) {
    h2("Blog posts");
    lines.push("Blog posts are not pages: the theme gives every post the blog post design (hero with category, date, reading time and author; a table of contents made from the post's H2 headings; related posts; the **" + manifest.site + ": Blog post end** pattern). Its CSS is the brand's `css/single.css`, its JS `js/single.js`, loaded only on blog posts.");
    lines.push("");
    lines.push("For each row: Posts → Add New → **title** → ⋮ menu → **Code editor** → paste the file (the article only) → set the **category**, an **excerpt** (shown under the title) and a featured image (shown in related posts) → **Publish**.");
    lines.push("");
    lines.push("| Post | Category | Code |");
    lines.push("|---|---|---|");
    for (const p of manifest.posts) lines.push(`| ${p.title} | ${p.category} | \`${p.file}\` |`);
    lines.push("");
  }

  // Forms: every <form> of the website is a VuloForm block (tools/kadence/mappers/form.ts).
  const withForms = [...manifest.pages.map((p) => ({ title: p.title, path: join(out, p.file) })), { title: "Footer", path: join(patternsDir(site), "footer.html") }]
    .map((p) => ({ ...p, n: existsSync(p.path) ? (readFileSync(p.path, "utf8").match(/<!-- wp:vuloform\/form /g) ?? []).length : 0 }))
    .filter((p) => p.n);
  const formOf = (path: string) =>
    [...readFileSync(path, "utf8").matchAll(/<!-- wp:vuloform\/form \{"formId":(\d+)/g)].map((m) => (m[1] === "0" ? "choose in the sidebar" : `\`[vuloform id="${m[1]}"]\``)).join(", ");
  if (withForms.length) {
    h2("Forms (VuloForm)");
    lines.push("Every form is a **VuloForm** form: no other form plugin and no form CSS of the website. The form's box and text are Kadence blocks; its fields are one **VuloForm** block. Install and activate the VuloForm plugin, build each form in VuloForm (fields as on the website), then select the VuloForm block → sidebar → choose the form (already chosen where the table shows a form). The form design is the theme's `assets/vuloform/vuloform.css`, section **" + site + "** (loaded only when VuloForm is active; it will move into the VuloForm plugin as its form design templates).");
    lines.push("");
    lines.push("| Where | VuloForm blocks | Form |");
    lines.push("|---|---|---|");
    for (const p of withForms) lines.push(`| ${p.title} | ${p.n} | ${formOf(p.path)} |`);
    lines.push("");
  }

  h2("Pages, one by one");
  lines.push("For each row: Pages → Add New → **title** and **slug** from the table (slug: Page settings → URL) → ⋮ menu → **Code editor** → paste the whole file → **Exit code editor** → **Publish**.");
  lines.push("");
  lines.push("**Graphics and animations are already inside the code.** Each graphic is a *" + manifest.site + " Graphic* block in its section, and the animations come from the theme's CSS and JS, so there is nothing to add by hand. The section lists at the end only show where each one is.");
  lines.push("");
  if (front) lines.push(`When the pages are in: Settings → Reading → *Your homepage displays*: **A static page** → Homepage: **${front.title}** → Save.`);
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
  // The products, for the section lists below only.
  const productSections = (manifest.products ?? []).map((p) => ({ p, secs: existsSync(join(out, p.file)) ? pageSectionsOf(readFileSync(join(out, p.file), "utf8")) : [] }));
  pageSections.forEach(({ p, secs }, i) => {
    lines.push(`| ${i + 1} | ${p.title} | \`${p.slug}\`${p.frontPage ? " (home)" : ""} | \`${p.file}\` | ${secs.length} | ${p.graphics ?? 0} |`);
  });
  lines.push("");
  h2("Sections of every page (for reference)");
  lines.push("In the order they appear. *Graphic* = the graphic block in that section (pick another one in its block sidebar). *Animated* = moves on its own or when scrolled into view.");
  for (const { p, secs } of [...pageSections, ...productSections]) {
    lines.push("");
    lines.push(`### ${p.title} (\`${p.slug}\`)`);
    if (scripts[p.key]?.length) lines.push(`Page script: ${scripts[p.key].length} inline script(s), loaded by the theme automatically.`);
    lines.push("");
    lines.push("| # | Section | Class | Graphics | Animated |");
    lines.push("|---|---|---|---|---|");
    secs.forEach((s, i) => {
      const cls = /"className":"([^"]*)"/.exec(s.attrs)?.[1].replace(/\bkit-[\w-]+/g, "").trim() ?? "";
      const sharedKey = /^<!-- wp:block \{"kitShared":"([\w-]+)"\}/.exec(s.code)?.[1];
    if (sharedKey) {
      lines.push(`| ${i + 1} | ↺ shared pattern: **${sharedData[sharedKey]?.title ?? sharedKey}** (edit in Appearance → Patterns) | – | – | – |`);
      return;
    }
    const heading = /<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/.exec(s.code);
      const title = heading ? text(heading[1]) : text(s.code).slice(0, 60);
      const names = [...s.code.matchAll(/wp:[\w-]+\/graphic \{"name":"([\w-]+)"/g)].map((m) => m[1]);
      const gList = names.map((n) => `\`${n}\``).join(", ") || "–";
      const anim = new Set([...animOf(s.code), ...names.flatMap((n) => animOf(g(n)?.html ?? ""))]);
      // Patterns used for parts of this section (a logo strip, a numbers row …).
      const within = [...s.code.matchAll(/<!-- wp:block \{"kitShared":"([\w-]+)"\}/g)].map((m) => `**${sharedData[m[1]]?.title ?? m[1]}**`);
      const uses = within.length ? ` ↺ with the shared pattern${within.length > 1 ? "s" : ""} ${within.join(", ")}` : "";
      lines.push(`| ${i + 1} | ${title.replace(/\|/g, "/").slice(0, 70) || "–"}${uses} | ${cls ? `\`${cls}\`` : "–"} | ${gList} | ${anim.size ? "yes" : "–"} |`);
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
