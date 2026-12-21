import { defineSite, type Page } from "../../tools/lib/types.ts";

const PAGES: Page[] = [
  { file: "index.html", src: "home", title: "Notifima: WooCommerce Back in Stock Notifications and Waitlists", desc: "Automatically notify customers when WooCommerce products are back in stock, track demand before you restock, and recover lost sales.", nav: "home" },
  { file: "features.html", src: "features", title: "Features | Notifima", desc: "From waitlist to cart in one click: back in stock alerts, double opt-in, reCAPTCHA, Mailchimp sync and a subscriber dashboard for WooCommerce.", nav: "features" },
  { file: "pricing.html", src: "pricing", title: "Pricing | Notifima", desc: "Notifima plans from $49 a year. Every plan includes all Pro features, priority support and a 15-day money back guarantee.", nav: "pricing" },
  { file: "blog.html", src: "blog", title: "Blog | Notifima", desc: "News, tips and tutorials on WooCommerce back in stock alerts, waitlists and demand tracking.", nav: "res" },
  { file: "changelog.html", src: "changelog", title: "Release Notes | Notifima", desc: "Every Notifima release, from 1.0.0 to today: new features, fixes and compatibility updates.", nav: "res" },
  { file: "contact.html", src: "contact", title: "Contact Us | Notifima", desc: "Questions about plans, partnerships or a problem on your store? Reach the Notifima team: sales, support or documentation.", nav: "res" },
  { file: "privacy.html", src: "privacy", title: "Privacy Policy | Notifima", desc: "How Notifima collects, uses and protects your personal data, and the rights you have over it.", nav: "res" },
  { file: "refund.html", src: "refund", title: "Refund Policy | Notifima", desc: "Notifima's 15-day refund policy: who is eligible, how to request a refund and the cases refunds do not cover.", nav: "res" },
  { file: "support-policy.html", src: "support-policy", title: "Support Policy | Notifima", desc: "What is included with your Notifima purchase: plugin updates, technical support, licensing, renewals and how to reach the team.", nav: "res" },
  { file: "about.html", src: "about", title: "About Us | Notifima", desc: "Our vision, mission and plans: Notifima helps WooCommerce stores turn stockouts into revenue opportunities.", nav: "res" },
];

export default defineSite({
  name: "Notifima",
  navKeys: ["home", "features", "pricing", "res"],
  pages: () => PAGES,

  render(page, ctx) {
    let body = ctx.read(`pages/${page.src}.html`);
    for (const k of ["PLANS", "TRUST"]) body = body.split(`{${k}}`).join(ctx.read(`partials/${k.toLowerCase()}.html`));
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${page.title}</title>
<meta name="description" content="${page.desc}">
<link rel="icon" href="assets/img/logo/favicon.png">
<script>document.documentElement.className+=" js"</script>
<link rel="preload" href="assets/fonts/outfit-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/notifima.css?v=${ctx.ver("assets/css/notifima.css")}">
</head>
<body class="pg-${page.src}">
${ctx.read("icons.html")}
${ctx.header(page.nav)}
<main>
${body}
</main>
${ctx.read("footer.html")}
<script src="assets/js/jquery-3.7.1.min.js"></script>
<script src="assets/js/notifima.js?v=${ctx.ver("assets/js/notifima.js")}"></script>
</body>
</html>
`;
  },

  // Graphics (UI mockups, drawings) → one Gutenberg block each, texts and colours editable in the sidebar.
  // Add data-graphic="name" to any element in src/ to make it a graphic with that block name.
  graphics: [".zz-art", ".post-art", ".mg-mini", ".st-note", ".phone"],

  // Blog list → Kadence Posts (the newest posts).
  posts: { blog: [".feat-post"] },

  theme: {
    prefix: "nf",
    // The live site's addresses (the old Notifima theme): /release-notes/, /about-us/ and /contact-us/.
    slugs: { changelog: "release-notes", about: "about-us", contact: "contact-us", privacy: "privacy-policy", refund: "refund-policy" },
  },
});
