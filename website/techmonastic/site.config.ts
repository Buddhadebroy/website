import { existsSync } from "node:fs";
import { join } from "node:path";
import { defineSite, type Page, type SiteContext } from "../../tools/lib/types.ts";

/**
 * TechMonastic (techmonastic.com), the company behind MultiVendorX, DualCube and The Grey Parrots.
 * Every page shares src/header.html, src/footer.html, assets/css/techmonastic.css and assets/js/techmonastic.js.
 * A page's body is src/pages/<src>.html; its title, description, order and active nav item are in
 * src/pages/<src>.page.json, and any page-only styles go in assets/css/pages/<src>.css (loaded only on that page).
 */
type PageMeta = { order: number; title: string; desc: string; nav?: string };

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

const FAVICON =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M3 31V15a13 13 0 0 1 26 0v16Z" fill="#E4641C"/><path d="M11 31v-9.5a5 5 0 0 1 10 0V31Z" fill="#15130F"/><circle cx="16" cy="11" r="2" fill="#FFF7EE"/></svg>',
  );

export default defineSite({
  name: "TechMonastic",
  navKeys: [],
  pages,

  render(page, ctx) {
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
<meta name="theme-color" content="#F7F3EB">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="TechMonastic">
<meta property="og:title" content="${page.title}">
<meta property="og:description" content="${page.desc}">
<meta property="og:url" content="${url}">
<link rel="icon" href="${FAVICON}">
${head}<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@500;600&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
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

  // Illustration that becomes its own block when the theme is built: the home hero arch with its product cards.
  graphics: [".hero-art"],

  theme: {
    prefix: "tm",
  },
});
