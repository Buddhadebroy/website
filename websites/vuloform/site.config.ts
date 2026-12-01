import { defineSite, type Page } from "../../builder/lib/types.ts";

const PAGES: Page[] = [
  { file: "index.html", src: "home", title: "VuloForm: Every Form Your WordPress Website Needs", desc: "VuloForm is a free, drag-and-drop form builder for WordPress. Conditional logic, multi-step forms, calculations, signed webhooks and embeds — no account, no subscription, no limits.", nav: "home" },
  { file: "compare.html", src: "compare", title: "Compare | VuloForm vs WPForms, Gravity Forms, Ninja Forms and more", desc: "VuloForm compared feature by feature and cost by cost with Contact Form 7, WPForms, Gravity Forms, Ninja Forms, Formidable, Fluent Forms and Forminator.", nav: "compare" },
  { file: "blog.html", src: "blog", title: "Blog | VuloForm", desc: "How-to guides, honest plugin comparisons and deep dives on WordPress forms: conditional logic, spam, privacy and webhooks.", nav: "blog" },
];

export default defineSite({
  name: "VuloForm",
  navKeys: ["compare", "blog"],
  pages: () => PAGES,

  render(page, ctx) {
    let body = ctx.read(`pages/${page.src}.html`);
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${page.title}</title>
<meta name="description" content="${page.desc}">
<script>document.documentElement.className+=" js"</script>
<link rel="stylesheet" href="assets/css/vuloform.css?v=${ctx.ver("assets/css/vuloform.css")}">
</head>
<body class="pg-${page.src}">
${ctx.read("icons.html")}
${ctx.header(page.nav)}
<main>
${body}
</main>
${ctx.read("footer.html")}
<script src="assets/js/vuloform.js?v=${ctx.ver("assets/js/vuloform.js")}"></script>
</body>
</html>
`;
  },

  // Graphics (UI mockups, drawings) → one Gutenberg block each, texts and colours editable in the sidebar.
  graphics: [".form-card", ".builder-app", ".demo-box", ".code-win"],

  theme: {
    slug: "vuloform-astra-child",
    prefix: "vf",
    name: "VuloForm Astra Child",
    version: "2.2.0",
    textDomain: "vuloform",
    description: "The VuloForm website as an Astra child theme. Pages are Kadence blocks from child-themes/vuloform/kadence.",
    author: "VuloLabs",
  },
});
