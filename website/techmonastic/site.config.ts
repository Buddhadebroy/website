import { existsSync } from "node:fs";
import { join } from "node:path";
import { defineSite, type Page, type SiteContext } from "../../tools/lib/types.ts";

/**
 * TechMonastic (techmonastic.com), the company behind MultiVendorX, DualCube and The Grey Parrots.
 * Every page shares src/header.html, src/footer.html, assets/css/techmonastic.css and assets/js/techmonastic.js.
 * A page's body is src/pages/<src>.html; its title, description, order and active nav item are in
 * src/pages/<src>.page.json, and any page-only styles go in assets/css/pages/<src>.css (loaded only on that page).
 *
 * home-2 to home-5 are other designs for the home page. They have "solo" in their .page.json: such a page brings its own
 * header and footer (in its own .html) and loads its own font, assets/css/pages/<src>.css and assets/js/pages/<src>.js, on top
 * of the small base they share (assets/css/solo.css and assets/js/solo.js).
 * Search engines are told to leave them out while they are only proposals.
 */
type Solo = { font: string; color: string };
type PageMeta = { order: number; title: string; desc: string; nav?: string; solo?: Solo };

/** Every src/pages/<name>.page.json is a page, built to <name>.html (home → index.html). */
function pages(ctx: SiteContext): Page[] {
  return ctx
    .list("pages")
    .filter((f) => f.endsWith(".page.json"))
    .map((f) => {
      const src = f.replace(/\.page\.json$/, "");
      const meta = JSON.parse(ctx.read(`pages/${f}`)) as PageMeta;
      return { order: meta.order, page: { file: src === "home" ? "index.html" : `${src}.html`, src, title: meta.title, desc: meta.desc, nav: meta.nav ?? "" } };
    })
    .sort((a, b) => a.order - b.order)
    .map((p) => p.page);
}

/** The icons in src/header.html, for pages that do not use that header. */
const icons = (ctx: SiteContext) => ctx.read("header.html").match(/<svg width="0"[\s\S]*?<\/svg>/)?.[0] ?? "";

const soloPage = (page: Page, solo: Solo, ctx: SiteContext) => {
  const css = `assets/css/pages/${page.src}.css`;
  const js = `assets/js/pages/${page.src}.js`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${page.title}</title>
<meta name="description" content="${page.desc}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="${solo.color}">
<link rel="icon" href="${FAVICON}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=${solo.font}&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/solo.css?v=${ctx.ver("assets/css/solo.css")}">
<link rel="stylesheet" href="${css}?v=${ctx.ver(css)}">
</head>
<body class="pg-${page.src}">
${icons(ctx)}
${ctx.read(`pages/${page.src}.html`)}
<script src="assets/js/solo.js?v=${ctx.ver("assets/js/solo.js")}"></script>
<script src="${js}?v=${ctx.ver(js)}"></script>
</body>
</html>
`;
};

/** The TechMonastic mark, redrawn from the logo as circles. */
const FAVICON =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 882 882"><path d="M869.1 396A434 434 0 1 0 430.2 870.9A371 371 0 1 1 869.1 396Z" fill="#3E8EC9"/><circle cx="113" cy="113" r="149" fill="#fff"/><circle cx="113" cy="113" r="112" fill="#3E8EC9"/><path d="M706.6 766.1A325 325 0 1 0 319.4 766.1A268.5 268.5 0 1 1 706.6 766.1Z" fill="#8C9E3A"/><circle cx="508" cy="178" r="117" fill="#fff"/><circle cx="508" cy="178" r="86" fill="#8C9E3A"/><path d="M450.8 799.6A225.5 225.5 0 1 0 285.2 563.8A185 185 0 1 1 450.8 799.6Z" fill="#F28620"/><circle cx="714" cy="440" r="90" fill="#fff"/><circle cx="714" cy="440" r="66" fill="#F28620"/></svg>',
  );

export default defineSite({
  name: "TechMonastic",
  navKeys: [],
  pages,

  render(page, ctx) {
    const meta = JSON.parse(ctx.read(`pages/${page.src}.page.json`)) as PageMeta;
    if (meta.solo) return soloPage(page, meta.solo, ctx);
    const css = `assets/css/pages/${page.src}.css`;
    const pageCss = existsSync(join(ctx.dir, css)) ? `<link rel="stylesheet" href="${css}?v=${ctx.ver(css)}">\n` : "";
    const head = ctx.exists(`pages/${page.src}.head.html`) ? ctx.read(`pages/${page.src}.head.html`) : "";
    const url = `https://techmonastic.com/${page.src === "home" ? "" : `${page.src}/`}`;
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${page.title}</title>
<meta name="description" content="${page.desc}">
<meta name="theme-color" content="#FFFFFF">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="TechMonastic">
<meta property="og:title" content="${page.title}">
<meta property="og:description" content="${page.desc}">
<meta property="og:url" content="${url}">
<link rel="icon" href="${FAVICON}">
${head}<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400..700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/techmonastic.css?v=${ctx.ver("assets/css/techmonastic.css")}">
${pageCss}</head>
<body class="pg-${page.src}">
${ctx.header(page.nav)}
<main id="main">
${ctx.read(`pages/${page.src}.html`)}</main>

${ctx.read("footer.html")}
<script src="assets/js/techmonastic.js?v=${ctx.ver("assets/js/techmonastic.js")}"></script>
</body>
</html>
`;
  },

  // Illustrations that become their own blocks when the theme is built.
  graphics: [".hero-art", ".brand-art", ".sv-art"],

  theme: {
    prefix: "tm",
  },
});
