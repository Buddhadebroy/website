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

/** Release notes from src/data/changelog.txt (the plugin readme's changelog, newest first). */
type Release = { v: string; date: string; compat: string[]; items: { type: string; text: string; ref: string }[] };
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const day = (d: string) => { const [y, m, dd] = d.split("-").map(Number); return `${MONTHS[m - 1]} ${dd}, ${y}`; };
const vid = (v: string) => "v" + v.split(".").join("-");

function changelog(ctx: SiteContext, file: string) {
  const txt = ctx.read(`data/${file}`);
  const req = (k: string) => (txt.match(new RegExp(`^${k}:\\s*(.+)$`, "m")) || [, ""])[1]!.trim();
  const rels: Release[] = [];
  for (const line of txt.split(/\r?\n/)) {
    const h = line.match(/^=\s*([\d.]+)\s*-\s*(\d{4}-\d{2}-\d{2})\s*=$/);
    if (h) { rels.push({ v: h[1], date: h[2], compat: [], items: [] }); continue; }
    const it = line.match(/^\*\s*(\w+)\s*-\s*(.+)$/);
    if (!it || !rels.length) continue;
    const r = rels[rels.length - 1];
    let text = it[2].trim().replace(/\.{2,}$/, ".");
    const c = text.match(/^Compatibility (?:of|with) (WordPress|WooCommerce) (\d+(?:\.\d+)*)\.?$/i);
    if (c) { r.compat.push(`${c[1]} ${c[2]}`); continue; }
    const ref = (text.match(/\s*#(\d+)\.?$/) || [, ""])[1]!;
    if (ref) text = text.replace(/\s*#\d+\.?$/, "").replace(/([^.])$/, "$1.");
    const type = /security/i.test(text) ? "Security" : it[1];
    r.items.push({ type, text: amp(text), ref });
  }
  // No "Tested up to" header (the Pro changelog): the newest WordPress it was checked with.
  const tested = req("Tested up to") || ((rels.flatMap((r) => r.compat).find((c) => c.startsWith("WordPress")) || "").split(" ")[1] || "");
  return { rels, wp: req("Requires at least"), tested, php: req("Requires PHP") };
}

const RN_TYPE: Record<string, string> = { Added: "add", Fixed: "fix", Updated: "upd", Enhanced: "enh", Security: "sec" };

function releaseNotes(ctx: SiteContext, file: string, product: string) {
  const { rels, wp, tested, php } = changelog(ctx, file);
  const latest = rels[0];
  const major = (v: string) => /^\d+\.\d+\.0$/.test(v);
  const cards = rels
    .map((r, k) => {
      const items = r.items
        .map((x) => `<li><span class="rn-t ${RN_TYPE[x.type] || "upd"}">${x.type}</span><p>${x.text}${x.ref ? ` <small class="rn-ref">#${x.ref}</small>` : ""}</p></li>`)
        .join("");
      const compat = r.compat.length ? `<div class="rn-compat"><span>{i:check} Compatible with</span>${r.compat.map((c) => `<b>${c}</b>`).join("")}</div>` : "";
      const tags = (k === 0 ? '<em class="pill ok">Latest</em>' : "") + (major(r.v) ? '<em class="pill">Major release</em>' : "");
      return `
      <article class="rn-rel rv" id="${vid(r.v)}">
        <div class="rn-when"><span class="rn-dot" aria-hidden="true"></span><time datetime="${r.date}">${day(r.date)}</time></div>
        <div class="rn-card">
          <div class="rn-hd"><h2>Version ${r.v}</h2>${tags}</div>
          ${items ? `<ul class="rn-items">${items}</ul>` : ""}
          ${compat}
        </div>
      </article>`;
    })
    .join("");
  const years = [...new Set(rels.map((r) => r.date.slice(0, 4)))];
  const jump = years
    .map((y) => `<div class="rn-yr"><b>${y}</b>${rels.filter((r) => r.date.startsWith(y)).map((r) => `<a href="#${vid(r.v)}">${r.v}</a>`).join("")}</div>`)
    .join("");
  // The hero card: the latest version, then the newest changes across recent releases.
  const recent = rels.flatMap((r) => r.items.map((x) => ({ ...x, v: r.v }))).slice(0, 4);
  const top = recent.map((x) => `<li><span class="rn-t ${RN_TYPE[x.type] || "upd"}">${x.type}</span><span>${x.text.length > 70 ? x.text.slice(0, 68).replace(/\s+\S*$/, "") + "…" : x.text}</span><em>${x.v}</em></li>`).join("");
  return {
    "{RN_LATEST_ID}": vid(latest.v),
    "{RN_LATEST}": latest.v,
    "{RN_DATE}": day(latest.date),
    "{RN_COUNT}": String(rels.length),
    "{RN_FIRST}": rels[rels.length - 1].v,
    "{RN_WP}": wp,
    "{RN_TESTED}": tested,
    "{RN_PHP}": php,
    "{RN_ART}": `<div class="rn-now"><div class="rn-now-hd"><span class="ico">{i:sparkle}</span><div><b>${product} ${latest.v}</b><small>Released ${day(latest.date)}</small></div><em class="pill ok">Latest</em></div>${latest.compat.length ? `<div class="rn-now-ok">{i:check} Compatible with ${latest.compat.join(" · ")}</div>` : ""}<b class="rn-now-t">Recent changes</b><ul>${top}</ul></div>`,
    "{RN_JUMP}": jump,
    "{RN_LIST}": cards,
  };
}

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
    <div class="qr rv"><div class="qr-c"><span class="qr-i">{i:download}</span><p><strong>10,000+</strong> active installs</p></div><div class="qr-c"><span class="qr-i">{i:star}</span><p><strong>4.8</strong> star rating</p></div><div class="qr-c"><span class="qr-i">{i:checkbox}</span><p><strong>${fs.length}</strong> features in this module</p></div><div class="qr-c"><span class="qr-i">{i:puzzle}</span><p><strong>6</strong> modules in one plugin</p></div></div>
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
  { file: "hire-experts.html", src: "hire-experts", title: "Hire Experts | CatalogX", desc: "Custom CatalogX development by the team that builds it: quote and enquiry flows, wholesale rules, integrations and theme work.", nav: "res" },
  { file: "release-notes.html", src: "release-notes", title: "Release Notes | CatalogX", desc: "What changed in every CatalogX version: new features, fixes and WordPress and WooCommerce compatibility updates.", nav: "res" },
  { file: "pro-release-notes.html", src: "pro-release-notes", title: "CatalogX Pro Release Notes | CatalogX", desc: "What changed in every CatalogX Pro version: new Pro features, fixes and WordPress and WooCommerce compatibility updates.", nav: "res" },
  { file: "support-policy.html", src: "support-policy", title: "Support Policy | CatalogX", desc: "How CatalogX support works: support hours, channels, what is covered and how to get the fastest answer.", nav: "res" },
  { file: "why-catalogx-does-not-offer-a-lifetime-deal.html", src: "why-catalogx-does-not-offer-a-lifetime-deal", title: "Why CatalogX Does Not Offer a Lifetime Deal | CatalogX", desc: "Why CatalogX offers a free version and yearly plans instead of a lifetime deal, and what lifetime deals mean for customers.", nav: "pricing" },
  { file: "terms-and-condition.html", src: "terms-and-condition", title: "Terms and Conditions | CatalogX", desc: "The terms for buying, downloading and using CatalogX products: licenses, renewals, support, refunds and accounts.", nav: "" },
  { file: "refund-policy.html", src: "refund-policy", title: "Refund Policy | CatalogX", desc: "How CatalogX refunds work: the 15-day window, who qualifies, the steps to take first and when a request is refused.", nav: "res" },
  { file: "request-refund.html", src: "request-refund", title: "Request a Refund | CatalogX", desc: "Request a refund for CatalogX within 15 days of purchase.", nav: "res" },
  { file: "privacy-policy.html", src: "privacy-policy", title: "Privacy Policy | CatalogX", desc: "What data the CatalogX website collects, how long it is kept and your rights over it.", nav: "" },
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
      const rn = src === "release-notes" ? releaseNotes(ctx, "changelog.txt", "CatalogX") : src === "pro-release-notes" ? releaseNotes(ctx, "changelog-pro.txt", "CatalogX Pro") : null;
      if (rn) for (const [k, v] of Object.entries(rn)) body = body.split(k).join(v);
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
