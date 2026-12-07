import { defineSite, type Page } from "../../tools/lib/types.ts";

/**
 * The Grey Parrots. Every page shares src/header.html, src/footer.html, assets/css/thegreyparrots.css and
 * assets/js/thegreyparrots.js. A page's body is src/pages/<src>.html; its extra <head> tags (canonical, Open Graph,
 * JSON-LD) go in src/pages/<src>.head.html. Read STYLE-GUIDE.md before adding a page.
 */
const PAGES: Page[] = [
  { file: "index.html", src: "home", title: "The Grey Parrots | Growth Marketing Agency for B2B, Education & eCommerce", desc: "The Grey Parrots finds what’s holding your business back, fixes it across brand, search, ads, conversion and retention, and proves it in numbers. India, UK, US and UAE.", nav: "" },
  { file: "integration-and-automation.html", src: "integration-and-automation", title: "Integration & Automation Services | The Grey Parrots", desc: "Connect your CRM, ERP, payments, website and accounting, and automate the busywork between them. Fixed proposal after a free systems audit.", nav: "" },
  { file: "website-design-development.html", src: "website-design-development", title: "Website Design & Development | The Grey Parrots", desc: "Custom, mobile-first websites that load fast, earn trust and turn visitors into enquiries. Fixed quote, training and 30 days of support included.", nav: "" },
];

export default defineSite({
  name: "The Grey Parrots",
  navKeys: [],
  pages: () => PAGES,

  render(page, ctx) {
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

  // Illustrations that become their own block when the theme is built.
  graphics: [".stage-wrap", ".fw", ".bird-m", ".landing"],

  theme: {
    slug: "thegreyparrots-astra-child",
    prefix: "tgp",
    name: "The Grey Parrots Astra Child",
    version: "1.0.0",
    textDomain: "thegreyparrots-child",
    description: "The Grey Parrots website as an Astra child theme. Pages are Kadence blocks from delivery/thegreyparrots/kadence.",
    author: "The Grey Parrots",
  },
});
