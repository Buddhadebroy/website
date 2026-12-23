import { defineSite, type Page } from "../../tools/lib/types.ts";

const PAGES: Page[] = [
  { file: "index.html", src: "home", title: "MultiVendorX: Your Marketplace, Your Rules", desc: "Launch franchise, B2B, rental, booking and auction multi-vendor marketplaces on WooCommerce.", nav: "" },
  { file: "niche-marketplace.html", src: "niche", title: "Niche Marketplace Playbook | MultiVendorX", desc: "Build a tightly focused marketplace around your passion, profession, or community.", nav: "market" },
  { file: "subscription-marketplace.html", src: "subscription", title: "Subscription Marketplace Playbook | MultiVendorX", desc: "Build a subscription marketplace on MultiVendorX: four stages and checkpoints, from one kind of box in one niche to subscribers who stay.", nav: "market" },
  { file: "auction-marketplace.html", src: "auction", title: "Auction Marketplace Playbook | MultiVendorX", desc: "Build an auction marketplace on MultiVendorX: four stages and checkpoints, from one kind of item for one group of collectors to bidders who come back every week.", nav: "market" },
  { file: "booking-marketplace.html", src: "booking", title: "Booking Marketplace Playbook | MultiVendorX", desc: "Go from idea to a live booking marketplace with full calendars: four stages and checkpoints, from one service in one city to repeat bookings.", nav: "market" },
  { file: "rental-marketplace.html", src: "rental", title: "Rental Marketplace Playbook | MultiVendorX", desc: "Build a rental marketplace on MultiVendorX: four stages and checkpoints, from one kind of item in one area to repeat renters.", nav: "market" },
  { file: "b2c-marketplace.html", src: "b2b", title: "B2B Marketplace Playbook | MultiVendorX", desc: "Build a B2B marketplace businesses trust with big orders: a 90-day plan from niche to repeat business buyers.", nav: "market" },
  { file: "why-multivendorx.html", src: "why", title: "Why MultiVendorX | Discover Why Thousands Choose MultiVendorX", desc: "More than software: a complete solution with genuine community support.", nav: "features" },
  { file: "community.html", src: "community", title: "Community | MultiVendorX", desc: "Build smarter. Grow faster. Together.", nav: "res" },
  { file: "custom-development.html", src: "custom-development", title: "Custom Development | Hire MultiVendorX Experts", desc: "Need a custom WooCommerce marketplace plugin? Our experts can build or modify MultiVendorX features to match your business.", nav: "" },
  { file: "support.html", src: "support", title: "Support | MultiVendorX", desc: "Free community help for the plugin, or a direct line to our Pro support team.", nav: "res" },
  { file: "migration.html", src: "migration", title: "Migrate to MultiVendorX from Dokan, WCFM or WC Vendors", desc: "Move from Dokan, WCFM or WC Vendors and keep your vendors, products and orders. Free migration help.", nav: "res" },
  { file: "pricing.html", src: "pricing", title: "Pricing | MultiVendorX", desc: "Every Pro feature in every plan, from $149/year. Plans differ only by number of sites.", nav: "pricing" },
  { file: "affiliates.html", src: "affiliates", title: "Affiliate Program: Earn 20% Commission | MultiVendorX", desc: "Join the MultiVendorX affiliate program: a flat 20% commission on every sale, a $50 payout threshold and a 30-day cookie.", nav: "res" },
  { file: "about-us.html", src: "about", title: "About Us | MultiVendorX", desc: "Meet the Kolkata team behind MultiVendorX, the WooCommerce plugin for running multi-vendor marketplaces.", nav: "res" },
  { file: "features.html", src: "features", title: "All Features | MultiVendorX", desc: "Every MultiVendorX feature in one place: stores, products, orders, commissions and payouts. Start free, add Pro when you grow.", nav: "features" },
  { file: "blog.html", src: "blog", title: "Blog | MultiVendorX", desc: "Marketplace insights, strategies and guides from the MultiVendorX team.", nav: "res" },
  { file: "compare-features.html", src: "compare", title: "Compare Features | MultiVendorX vs WCFM, WC Vendors and Dokan", desc: "258 marketplace features compared side by side with Dokan, WCFM and WC Vendors.", nav: "res" },
  { file: "multivendorx-vs-wcfm.html", src: "wcfm", title: "MultiVendorX vs WCFM | Honest Comparison", desc: "MultiVendorX vs WCFM: features, support and pricing compared, from each plugin's public pages.", nav: "res" },
  { file: "multivendorx-vs-dokan.html", src: "dokan", title: "MultiVendorX vs Dokan | Honest Comparison", desc: "MultiVendorX vs Dokan: features, support, pricing, reliability and credibility compared.", nav: "res" },
];

const PARTS: Record<string, string> = { PLANS: "plans", TESTI: "testi", TESTI2: "testi2", TRUST: "trust", REVIEWS: "reviews", TESTIMONIALS: "testimonials" };
const FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n';

export default defineSite({
  name: "MultiVendorX",
  navKeys: ["features", "market", "res", "pricing"],

  // Only pages that have a source file are built. The other .html files in the folder are kept as they are.
  pages: (ctx) => PAGES.filter((p) => ctx.exists(`pages/${p.src}.html`)),

  render(page, ctx) {
    const { src, title, desc } = page;
    let body = ctx.read(`pages/${src}.html`);
    for (const [token, file] of Object.entries(PARTS)) body = body.split(`{${token}}`).join(ctx.read(`parts/${file}.html`));

    let extra =
      src === "home"
        ? FONTS +
          '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&family=Geist+Mono:wght@400;500&display=swap">\n' +
          '<link rel="stylesheet" href="assets/css/home-ref.css?v=r140"><link rel="stylesheet" href="assets/css/home-nx.css?v=r150">\n'
        : FONTS +
          '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&display=swap">\n' +
          '<link rel="stylesheet" href="assets/css/pages-gen.css?v=r98"><link rel="stylesheet" href="assets/css/pages-nx.css?v=r141"><link rel="stylesheet" href="assets/css/testimonials.css?v=r140">\n';
    const pb = src === "wcfm" ? " pg-dokan" : src === "b2b" ? " pg-playbook" : ["booking", "rental", "subscription", "auction"].includes(src) ? " pg-niche" : "";
    if (pb === " pg-playbook") extra += '<link rel="stylesheet" href="assets/css/mkt.css?v=r98">\n';
    if (src === "affiliates") extra += '<link rel="stylesheet" href="assets/css/affiliates.css?v=r98">\n';

    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="icon" href="assets/img/logo/favicon.png">
<link rel="stylesheet" href="assets/css/mvx.css?v=r98">
<link rel="stylesheet" href="assets/css/v2.css?v=r151">
${extra}</head>
<body class="pg-${src}${pb}">
${ctx.read("icons.html")}
${ctx.header(page.nav)}
<main>
${body}
</main>
${ctx.read("footer.html")}
<script src="assets/js/jquery-3.7.1.min.js"></script>
<script src="assets/js/mvx.js?v=r144"></script>
</body>
</html>
`;
  },

  // Graphics (UI mockups, drawings) → one Gutenberg block each, texts and colours editable in the sidebar.
  // Add data-graphic="name" to any element in src/ to make it a graphic with that block name.
  graphics: [".hx-stage", ".hw-vis", ".bx-vis", ".bx-stage", ".wy2-vis", ".cx-vis", ".vis", ".tv-win", ".mvh-win", ".wy2-win", ".win", ".ui", ".art", ".pk-art", ".bl-art", ".pv-art", ".mr-art"],

  // Blog cards → the Blog Archive block. Per page: third-party-themes.html uses .bl-grid for theme cards.
  posts: { blog: [".bl-grid"] },
  // The feature list → the theme's Feature List block, filled from theme/astra-child/brands/multivendorx/features.json.
  // The home page's three newest posts and the release notes → the shared blocks.
  blocks: {
    features: { ".flx": "features" },
    home: { ".bl-grid": { block: "astra-child/blog-archive", attrs: { template: "template-7", postsPerPage: 3, featured: "off", showFilter: false, pagination: false } } },
    "release-notes": {
      ".rn-layout": { block: "astra-child/release-notes", attrs: { url: "https://wordpress.org/plugins/dc-woocommerce-multi-vendor/", template: "multivendorx", helpTitle: "Found a bug?", helpText: "Report it and we'll fix it fast.", helpLabel: "Report", helpUrl: "/support/", className: "wrap" } },
    },
  },

  theme: {
    prefix: "mvx",
    // VuloForm forms on multivendorx.com. blog (newsletter) has no form there yet.
    forms: { "contact-us": 1, "custom-development": 2, migration: 4, support: 8 },
    // blog-predictive-analytics.html is the design of a single blog post, not a page: WordPress posts get its layout.
    singlePost: { page: "blog-predictive-analytics.html", content: ".bp-wrap", category: ".bp-cat", excerpt: ".bp-dek", related: ".bp-related" },
  },
});
