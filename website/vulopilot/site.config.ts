import { defineSite, type Page } from "../../tools/lib/types.ts";

// VuloPilot: static HTML/CSS version of the Home page (converted from the vulopilot-astra-child 2.7.0 theme).
const PAGES: Page[] = [
  { file: "index.html", src: "home", title: "VuloPilot: The WordPress Growth Operating System", desc: "VuloPilot looks across your entire WordPress website, finds what is holding it back, explains why it matters, and helps you improve it.", nav: "home" },
];

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export default defineSite({
  name: "VuloPilot",
  navKeys: [],
  pages: () => PAGES,

  render(page, ctx) {
    const v = (p: string) => `${p}?v=${ctx.ver(p)}`;
    const css = ["vp-tailwind", "vp-site", "vp-motion", "vp-graphics", "vp-page-graphics", "vp-style"]
      .map((n) => `<link rel="stylesheet" href="${v(`assets/css/${n}.css`)}">`).join("\n");
    return `<!DOCTYPE html>
<html lang="en-US">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.desc)}">
<script>document.documentElement.classList.add('vp-js');setTimeout(function(){if(!window.VP_REVEAL_READY)document.documentElement.classList.add('vp-noanim')},3000);</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400..800&display=swap">
<link rel="icon" href="assets/img/brand-logo.png">
${css}
</head>
<body class="home page vp-site grain vp-header-on vp-template">
${ctx.read("header.html")}
<div id="content">
${ctx.read(`pages/${page.src}.html`)}
</div>
${ctx.read("footer.html")}
<script>var VP_SITE={"ajax":"","nonce":"","exit":false,"endpoint":""};</script>
<script src="${v("assets/js/vp-site.js")}"></script>
<script src="${v("assets/js/vp-motion.js")}"></script>
<script src="${v("assets/js/vp-graphics.js")}"></script>
</body>
</html>
`;
  },
});
