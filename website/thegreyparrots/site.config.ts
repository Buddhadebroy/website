import { existsSync } from "node:fs";
import { join } from "node:path";
import { defineSite, type Page, type SiteContext } from "../../tools/lib/types.ts";

/**
 * The Grey Parrots. Every page shares src/header.html, src/footer.html, assets/css/thegreyparrots.css and
 * assets/js/thegreyparrots.js. A page's body is src/pages/<src>.html; its extra <head> tags (canonical, Open Graph,
 * JSON-LD) go in src/pages/<src>.head.html, its title and description in src/pages/<src>.page.json, and any
 * page-only styles in assets/css/pages/<src>.css (loaded only on that page). Read STYLE-GUIDE.md before adding a page.
 */
/** Every src/pages/<name>.page.json is a page ({ order, title, desc }), built to <name>.html (home → index.html). */
function pages(ctx: SiteContext): Page[] {
  return ctx
    .list("pages")
    .filter((f) => f.endsWith(".page.json"))
    .map((f) => {
      const src = f.replace(/\.page\.json$/, "");
      const meta = JSON.parse(ctx.read(`pages/${f}`)) as { order: number; title: string; desc: string };
      return { order: meta.order, page: { file: src === "home" ? "index.html" : `${src}.html`, src, title: meta.title, desc: meta.desc, nav: "" } };
    })
    .sort((a, b) => a.order - b.order)
    .map((p) => p.page);
}

/** The 8 service pages share one design: assets/css/service.css (classes sp-*). */
const SERVICE = new Set([
  "digital-growth", "performance-marketing", "social-media", "fractional-cmo-services",
  "website-design-development", "ecommerce-service", "integration-and-automation", "care-growth",
]);

/** The legal pages share the design of the Terms page: assets/css/pages/terms-conditions.css (classes tc-*). */
const LEGAL = new Set(["terms-conditions", "privacy-policy", "support-policy"]);

export default defineSite({
  name: "The Grey Parrots",
  navKeys: [],
  pages,

  render(page, ctx) {
    const css = `assets/css/pages/${page.src}.css`;
    const pageCss = (SERVICE.has(page.src) ? ["assets/css/service.css"] : LEGAL.has(page.src) ? ["assets/css/pages/terms-conditions.css"] : [css])
      .filter((f) => existsSync(join(ctx.dir, f)))
      .map((f) => `<link rel="stylesheet" href="${f}?v=${ctx.ver(f)}">\n`)
      .join("");
    const head = ctx.exists(`pages/${page.src}.head.html`) ? ctx.read(`pages/${page.src}.head.html`) : "";
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${page.title}</title>
<meta name="description" content="${page.desc}">
<meta name="theme-color" content="#F2F6F7">
${head}<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/thegreyparrots.css?v=${ctx.ver("assets/css/thegreyparrots.css")}">
${pageCss}
</head>
<body class="pg-${page.src}">
${ctx.header(page.nav)}
<main id="main">
${ctx.read(`pages/${page.src}.html`)}</main>

${ctx.read("footer.html")}
<script src="assets/js/thegreyparrots.js?v=${ctx.ver("assets/js/thegreyparrots.js")}"></script>
</body>
</html>
`;
  },

  // Illustrations that become their own block when the theme is built: the home hero parrot, mobile bird,
  // leak-detector funnel, engine wheel, industry before/after visuals and closing parrot, and a page's hero visual.
  // The service pages' charts and website preview carry data-graphic; everything else on them is Kadence blocks.
  graphics: [".stage-wrap", ".bird-m", ".pipe-card", ".fw", ".bxv", ".landing", ".abt", ".wk-stack"],

  // Blog cards → Kadence Posts (the site's posts, newest first).
  posts: { blog: [".bl-grid"] },

  theme: {
    prefix: "tgp",
    // blog-perfect-social-media-channel.html is the design of a single blog post, not a page: its article is a post's
    // body (theme/kadence-code/thegreyparrots/posts/), the rest the shared post layout.
    singlePost: { page: "blog-perfect-social-media-channel.html", content: ".bp-body", category: ".bp-cat", excerpt: ".bp-dek", related: ".bp-related" },
    // Repeated sections (What clients say, Questions answered) stay normal blocks in every page: all text is edited in
    // the page itself, not in a synced pattern.
    shareSections: false,
    // Images already in the live site's Media Library: used from there, not uploaded again.
    media: { "assets/img/parrot.png": "https://thegreyparrots.com/wp-content/uploads/2026/08/parrot1.png" },
    // The live site's VuloForm forms: 1 = Book a strategy call, 2 = the closing "What should we fix first?" form.
    forms: {
      "book-strategy-call": 1, home: 2, "about-us": 2, blog: 2, work: 2, "digital-growth": 2, "performance-marketing": 2,
      "social-media": 2, "fractional-cmo-services": 2, "website-design-development": 2, "ecommerce-service": 2,
      "integration-and-automation": 2, "care-growth": 2,
    },
    // The live site's addresses: the blog list is /blogs/.
    slugs: { blog: "blogs", work: "works" },
    // The old single-file draft kept in the folder; not a page of the site.
    skipPages: ["The Grey Parrots - Growth Marketing Agency v5 (1).html"],
    // Main button: .btn (Customize → Global → Buttons).
    primaryButton: "btn",
  },
});
