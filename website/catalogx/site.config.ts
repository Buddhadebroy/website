import { defineSite, type Page, type SiteContext } from "../../tools/lib/types.ts";
import { MODULES, type Module } from "./src/modules.ts";
import { BENTO } from "./src/bento.ts";

const MODS: Record<string, string> = { catalog: "Catalog", enquiry: "Enquiry", quotation: "Quotation", wholesale: "Wholesale", pricing: "Dynamic Pricing", builder: "Builder & Blocks" };
const amp = (s: string) => s.split("&").join("&amp;");
const title = (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase());

/** Rows of src/data/features.tsv: [cat, tier, icon, name, desc]. */
const rows = (ctx: SiteContext) =>
  ctx.read("data/features.tsv").trim().split(/\r?\n/).slice(1).map((l) => l.split("\t") as [string, string, string, string, string]);

const GROUPS: Record<string, [string, string, string]> = {
  catalog: ["catalog", "Show products, control who sees prices and the cart.", "product-catalog.html"],
  enquiry: ["msg", "Let buyers ask questions before they buy.", "enquiry.html"],
  quotation: ["quote", "Agree a price on big or custom orders.", "quotation.html"],
  wholesale: ["truck", "Give resellers their own prices and rules.", "wholesale.html"],
  pricing: ["percent", "Prices that change by quantity, role or customer.", "dynamic-pricing.html"],
  builder: ["brush", "Place buttons and blocks anywhere, your way.", "page-builder.html"],
};

function features(ctx: SiteContext) {
  const all = rows(ctx);
  return Object.keys(MODS)
    .map((cat) => {
      const rs = all.filter((r) => r[0] === cat);
      if (!rs.length) return "";
      const [gi, line, href] = GROUPS[cat];
      const items = rs
        .map(([c, tier, ic, name, desc]) =>
          `        <div class="fx" data-cat="${c}" data-tier="${tier}"><span class="ico">{i:${ic}}</span><div><b>${name}</b><p>${desc}</p></div><span class="tier pill ${tier}">${title(tier)}</span></div>`)
        .join("\n");
      return `      <div class="fx-grp" data-cat="${cat}">
        <div class="fx-gh"><span class="ico">{i:${gi}}</span><div><h2>${amp(MODS[cat])}</h2><p>${line}</p></div><a href="${href}">Explore ${amp(MODS[cat])} {i:arrow}</a></div>
        <div class="fx-gl">
${items}
        </div>
      </div>`;
    })
    .join("\n");
}

const DEMO = "http://multivendordemo.com/catalogx/";

function modulePage(m: Module, ctx: SiteContext) {
  const fs = rows(ctx).filter((r) => m.cats.includes(r[0]) && (!m.only?.length || m.only.includes(r[3])));
  const nf = fs.filter((r) => r[1] === "free").length;
  const b = BENTO[m.slug];
  const tiles = b.tiles
    .map((t) => `
      <div class="qb${t.w2 ? " w2" : ""} rv">
        <div class="qb-v" aria-hidden="true">${t.vis}</div>
        <div class="qb-t"><div class="qb-h"><span class="ico">{i:${t.ic}}</span><b>${t.name}</b><em class="tier pill ${t.tier.toLowerCase()}">${t.tier}</em></div><p>${t.text}</p></div>
      </div>`)
    .join("");
  const tr = (r: string[], both: boolean) =>
    `<tr><td><span class="qt-f">{i:${r[2]}}<span><b>${r[3]}</b><small>${r[4]}</small></span></span></td>${both ? (r[1] === "free" ? '<td class="y">{i:check}</td>' : '<td class="n">{i:minus}</td>') : ""}<td class="y pro">{i:check}</td></tr>`;
  const both = nf > 0;
  const body = both
    ? `<tr class="grp"><td colspan="3">Free<span>${nf} features</span></td></tr>${fs.filter((r) => r[1] === "free").map((r) => tr(r, true)).join("")}<tr class="grp"><td colspan="3">Pro<span>${fs.length - nf} more features</span></td></tr>${fs.filter((r) => r[1] !== "free").map((r) => tr(r, true)).join("")}`
    : fs.map((r) => tr(r, false)).join("");
  const faq = m.faq
    .map(([q, a], k) => `<div class="qa rv${k === 0 ? " open" : ""}"><button class="qa-q" type="button" aria-expanded="${k === 0 ? "true" : "false"}">${q}<span class="pm">{i:plus}</span></button><div class="qa-a"${k === 0 ? ' style="display:block"' : ""}>${a}</div></div>`)
    .join("");
  const others = [...MODULES.filter((x) => x.slug !== m.slug), { slug: "quotation", name: "Quotation", icon: "quote" }];
  const rel =
    others.slice(0, 7).map((x) => `<a class="rs rv" href="${x.slug}.html"><span class="ico">{i:${x.icon}}</span><div><b>${x.name}</b><small>Explore ${x.name}</small></div></a>`).join("") +
    '<a class="rs rv" href="features.html" style="background:var(--p-50);border-color:var(--p-100)"><span class="ico" style="background:var(--p);color:#fff">{i:list}</span><div><b>All features</b><small>Filter by module</small></div></a>';
  return `<section class="phero plain">
  <div class="wrap phero-in">
    <div class="rv">
      <div class="crumbs"><a href="index.html">Home</a>/<a href="features.html">Features</a>/<span>${m.name}</span></div>
      <span class="eyebrow"><span class="dot"></span>${m.eyebrow} · ${both ? "Free + Pro" : "Pro"}</span>
      <h1>${m.h1}</h1>
      <p class="lead">${m.lead}</p>
      <div class="btns"><a class="btn btn-p" href="pricing.html">${both ? "Get CatalogX free" : "Get CatalogX Pro"} {i:arrow}</a><a class="btn btn-o" href="${DEMO}" target="_blank" rel="noopener">{i:play} Try the live demo</a></div>
      <div class="pz-assure qz-assure"><span>{i:check} ${both ? "Free to start" : "Included in CatalogX Pro"}</span><span>{i:check} Works with your theme</span><span>{i:check} No code needed</span></div>
    </div>
    <div class="rv" aria-hidden="true">${m.mock}</div>
  </div>
  <div class="wrap">
    <div class="qr rv"><div class="qr-c"><span class="qr-i">{i:users}</span><strong>10,000+</strong><span>active installations</span></div><div class="qr-c"><span class="qr-i">{i:star}</span><strong>4.8<i class="qr-st">{i:star}{i:star}{i:star}{i:star}{i:star}</i></strong><span>rating on WordPress.org</span></div><div class="qr-c"><span class="qr-i">{i:list}</span><strong>${fs.length}</strong><span>${m.name} features${both ? `, ${nf} free` : ", all in Pro"}</span></div><div class="qr-c"><span class="qr-i">{i:layers}</span><strong>6</strong><span>modules in one plugin</span></div></div>
  </div>
</section>

<section class="sec" id="features">
  <div class="wrap">
    <div class="head rv">
      <span class="eyebrow"><span class="dot"></span>Key features</span>
      <h2>What ${m.name} <span class="hl">does for your store.</span></h2>
      <p>${m.sub}</p>
    </div>
    <div class="qbento">${tiles}
    </div>
  </div>
</section>

<section class="sec soft" id="all">
  <div class="wrap">
    <div class="head rv">
      <span class="eyebrow"><span class="dot"></span>${both ? "Free vs Pro" : "Everything included"}</span>
      <h2>${both ? 'Start free. <span class="hl">Upgrade when you need more.</span>' : `Every ${m.name} feature, <span class="hl">in one plan.</span>`}</h2>
      <p>${both ? `All ${fs.length} ${m.name} features, and the plan that includes each one.` : `All ${fs.length} ${m.name} features are included in CatalogX Pro.`}</p>
    </div>
    <div class="cmp qt${both ? "" : " one"} rv">
      <table>
        <thead><tr><th>Feature</th>${both ? "<th>Free<small>$0</small></th>" : ""}<th class="pro">Pro<small>See plans</small></th></tr></thead>
        <tbody>${body}</tbody>
      </table>
    </div>
    <div class="qt-cta rv">${both ? '<a class="btn btn-o" href="pricing.html">Get CatalogX free</a>' : ""}<a class="btn btn-p" href="pricing.html">See Pro plans {i:arrow}</a></div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="head rv">
      <span class="eyebrow"><span class="dot"></span>Loved by store owners</span>
      <h2>Stores already sell <span class="hl">with CatalogX.</span></h2>
    </div>
    {TESTI}
  </div>
</section>

<section class="sec soft">
  <div class="wrap faq-split">
    <div class="head left rv"><span class="eyebrow"><span class="dot"></span>FAQ</span><h2>${m.name} <span class="hl">questions</span></h2><p>Still unsure? Our team is happy to help.</p><a class="txt-link" href="contact.html" style="margin-top:16px">Contact us {i:arrow}</a></div>
    <div class="faq">${faq}</div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="head rv"><span class="eyebrow"><span class="dot"></span>Works together</span><h2>Pair it with other modules</h2><p>Every module shares the same settings, roles and rules.</p></div>
    <div class="reasons">${rel}</div>
  </div>
</section>`;
}

const PAGES: Page[] = [
  { file: "index.html", src: "home", title: "CatalogX: The WooCommerce Catalog Plugin That Turns Browsers Into Buyers", desc: "Hide prices, replace Add to Cart with enquiry or quote forms, set wholesale pricing by role, and manage every customer conversation from one dashboard.", nav: "" },
  { file: "quotation.html", src: "quotation", title: "Quotation | CatalogX", desc: "Quotation mastery: craft, convert, and close deals faster with CatalogX quotes for WooCommerce.", nav: "features" },
  { file: "features.html", src: "features", title: "All Features | CatalogX", desc: "Every CatalogX feature on one page. Filter by module, Free or Pro.", nav: "features" },
  { file: "pricing.html", src: "pricing", title: "Pricing | CatalogX", desc: "From catalog to quotes: scalable plans for every e-commerce need. 15-day money back guarantee.", nav: "pricing" },
  { file: "community.html", src: "community", title: "Community | CatalogX", desc: "CatalogX Community: where innovation meets collaboration.", nav: "res" },
  { file: "blocks.html", src: "blocks", title: "Blocks Guide | CatalogX", desc: "Add enquiry and quote buttons, quote lists and wholesale order pages with CatalogX blocks.", nav: "res" },
  ...MODULES.map((m) => ({ file: `${m.slug}.html`, src: `mod:${m.slug}`, title: `${m.name} | CatalogX`, desc: m.lead.split('"').join("&quot;"), nav: "features" })),
  { file: "blog.html", src: "blog", title: "Blog | CatalogX", desc: "Guides, comparisons and ideas for WooCommerce catalog, quote and wholesale stores.", nav: "res" },
  { file: "support.html", src: "support", title: "Support | CatalogX", desc: "Get help with CatalogX: docs, community forum and priority support for Pro customers.", nav: "res" },
  { file: "contact.html", src: "contact", title: "Contact Us | CatalogX", desc: "Talk to the CatalogX team about sales, support or partnerships.", nav: "res" },
  { file: "about.html", src: "about", title: "About Us | CatalogX", desc: "CatalogX is built by the team behind MultiVendorX to help WooCommerce stores sell with catalogs, enquiries and quotes.", nav: "" },
];

export default defineSite({
  name: "CatalogX",
  navKeys: ["features", "pricing", "res"],
  pages: () => PAGES,

  render(page, ctx) {
    let src = page.src;
    let body: string;
    if (src.startsWith("mod:")) {
      body = modulePage(MODULES.find((m) => m.slug === src.slice(4))!, ctx);
      src = "module";
    } else {
      body = ctx.read(`pages/${src}.html`).split("{FEATURES}").join(features(ctx));
    }
    for (const part of ctx.list("partials").filter((f) => f.endsWith(".html"))) {
      body = body.split(`{${part.replace(/\.html$/, "").toUpperCase()}}`).join(ctx.read(`partials/${part}`));
    }
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#5e2ede">
<title>${page.title}</title>
<meta name="description" content="${page.desc}">
<link rel="icon" href="assets/img/logo/favicon.png">
<script>document.documentElement.className+=" js"</script>
<link rel="preload" href="assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/catalogx.css?v=${ctx.ver("assets/css/catalogx.css")}">
</head>
<body class="pg-${src}">
${ctx.read("icons.html")}
${ctx.header(page.nav)}
<main>
${body}
</main>
${ctx.read("footer.html")}
<script src="assets/js/jquery-3.7.1.min.js"></script>
<script src="assets/js/catalogx.js?v=${ctx.ver("assets/js/catalogx.js")}"></script>
</body>
</html>
`;
  },

  // Graphics (UI mockups, drawings) → one Gutenberg block each, texts and colours editable in the sidebar.
  // Add data-graphic="name" to any element in src/ to make it a graphic with that block name.
  graphics: [".ui", ".ms-art", ".cta-art", ".vs2-mid", ".post-art", ".bc-art"],

  theme: {
    slug: "catalogx-astra-child",
    prefix: "cx",
    name: "CatalogX Astra Child",
    version: "1.0.0",
    textDomain: "catalogx-child",
    description: "The CatalogX website as an Astra child theme. Pages are Kadence blocks from delivery/catalogx/kadence.",
    author: "CatalogX",
  },
});
