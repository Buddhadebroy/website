import { defineSite, type Page, type SiteContext } from "../../tools/lib/types.ts";

/**
 * Purnendu Dash: a second design of the home page (the first one is website/purnendudash/, which is not changed).
 * Only the home page is here; every inner page links to ../purnendudash/.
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

/** A full moon: what the name Purnendu means. */
const FAVICON =
  "data:image/svg+xml," +
  encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#101a3c"/><circle cx="16" cy="16" r="9" fill="#ffd564"/></svg>');

const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://purnendudash.com/#person",
  name: "Purnendu Dash",
  url: "https://purnendudash.com",
  image: "https://purnendudash.com/photos/portrait.jpg",
  jobTitle: "Founder & CEO",
  description: "Founder and product architect behind MultiVendorX, DualCube and VuloLabs.",
  address: { "@type": "PostalAddress", addressLocality: "Kolkata", addressRegion: "West Bengal", addressCountry: "IN" },
  worksFor: ["MultiVendorX", "DualCube", "VuloLabs"].map((name) => ({ "@type": "Organization", name })),
  sameAs: ["https://www.linkedin.com/in/dashpurnendu/", "https://github.com/purnendudash", "https://profiles.wordpress.org/purnendu/"],
};

export default defineSite({
  name: "Purnendu Dash (new home)",
  navKeys: [],
  pages,

  render(page, ctx) {
    const url = `https://purnendudash.com/${page.src === "home" ? "" : `${page.src}/`}`;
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
<meta property="og:site_name" content="Purnendu Dash">
<meta property="og:title" content="${page.title}">
<meta property="og:description" content="${page.desc}">
<meta property="og:url" content="${url}">
<link rel="icon" href="${FAVICON}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anek+Latin:wght@400..700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/purnendudash.css?v=${ctx.ver("assets/css/purnendudash.css")}">
<script type="application/ld+json">${JSON.stringify(PERSON)}</script>
</head>
<body class="pg-${page.src}">
${ctx.header(page.nav)}
<main id="main">
${ctx.read(`pages/${page.src}.html`)}</main>

${ctx.read("footer.html")}
<script src="assets/js/purnendudash.js?v=${ctx.ver("assets/js/purnendudash.js")}"></script>
</body>
</html>
`;
  },

  // Illustrations that become their own blocks when the theme is built.
  graphics: [".flow", ".moon"],

  theme: {
    prefix: "pd",
  },
});
