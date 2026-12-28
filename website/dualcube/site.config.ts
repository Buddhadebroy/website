import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import postcss, { type Rule } from "postcss";
import { defineSite, type Page } from "../../tools/lib/types.ts";

/**
 * DualCube. The .html files in this folder are finished pages and the source themselves (`finished`): edit them
 * directly. The converter only reads them.
 */
const DIR = dirname(fileURLToPath(import.meta.url));

/** The header and footer most pages have (the home page and the plugin pages still have earlier ones: other product names, a footer without three products). */
const HEADER = /<header class="site-head">[\s\S]*?<\/header>/;
const FOOTER = /<footer class="site-foot">[\s\S]*?<\/footer>/;
const common = readFileSync(join(DIR, "about-us.html"), "utf8");
// Its phone menu stays out: in WordPress that is Astra's own phone header (theme.phoneHeader).
const header = HEADER.exec(common)![0].replace(/<details class="mnav">[\s\S]*?<\/details>/, "")
  // The "Free" badge after the link's title, not in it: the title is also the phone menu's link text.
  .replace(/(<em class="mx-tag">[^<]*<\/em>)<\/b>/g, "</b>$1");
const footer = FOOTER.exec(common)![0];

/**
 * Header rules written `body .nav …` to win over the pages' older header CSS. Astra's header is not under a "body" the
 * converter can keep (#page body … never matches), so the last class is doubled instead: the same weight, no "body".
 */
const unbody = (selector: string) => {
  const m = /^body\s+(?=[\w.])(.*)$/s.exec(selector.trim());
  return m ? m[1].replace(/(\.[\w-]+)(?!.*\.[\w-])/s, "$1$1") : selector;
};

/**
 * The header's own rules from the pages' shared stylesheet, as a first <style> on every page: so they are in
 * css/site.css, which WordPress also loads where there is no converted page (blog post, shop, My Account, search).
 * Without them the menu's panels are open there. On the converted pages the same rules follow again.
 */
const HEADER_CSS = (() => {
  const root = postcss.parse(readFileSync(join(DIR, "assets/css/educube.css"), "utf8"));
  const own = /^\.(?:site-head|head-in|head-cta|head-quote|logo|nav|nv|mm|mnav)(?!\w)/;
  const vars: Rule[] = [];
  root.walkComments((c) => void c.remove());
  root.walkRules((r) => {
    if (r.selector === ":root") return void vars.push(r);
    const mine = r.selectors.filter((x) => own.test(x.trim()));
    if (mine.length) r.selectors = mine;
    else r.remove();
  });
  root.walkAtRules((a) => {
    if (!a.nodes?.length) a.remove();
  });
  // Only the variables these rules use, also through another variable.
  const used = new Set<string>();
  const note = (text: string) => [...text.matchAll(/var\((--[\w-]+)/g)].forEach((m) => used.add(m[1]));
  root.walkDecls((d) => {
    if (!d.prop.startsWith("--")) note(d.value);
  });
  for (let size = -1; size !== used.size; ) {
    size = used.size;
    vars.forEach((r) => r.walkDecls((d) => void (used.has(d.prop) && note(d.value))));
  }
  vars.forEach((r) => {
    r.walkDecls((d) => void (used.has(d.prop) || d.remove()));
    if (!r.nodes.length) r.remove();
  });
  return `/* Header on every page */\n${root.toString().trim()}`;
})();

/** The brand sheet (logo, colours, font) is not a page of the website. */
const NOT_PAGES = ["brand.html"];

const PAGES: Page[] = readdirSync(DIR)
  .filter((f) => f.endsWith(".html") && !NOT_PAGES.includes(f))
  .sort()
  .map((file) => ({ file, src: file.replace(/\.html$/, ""), title: "", desc: "", nav: "" }));

/** The five plugins sold in the shop: page → product. In WordPress they are products (/product/<slug>/), not pages, as on the live site. */
const PRODUCTS: Record<string, string> = {
  "moowoodle-pro": "moowoodle-pro",
  "learncommerce-pro": "learncommerce-pro",
  "stripe-payment-pro": "moodle-stripe-payment-pro",
  "stripe-payment-gateway": "moodle-stripe-payment-gateway",
  "paypal-payment-gateway": "moodle-paypal-payment-gateway",
};

/**
 * A page as a product description: the plan picker with its Buy Now button and the price bar are printed by
 * [variation_display] from the product's variations (brands/dualcube/inc/shortcodes.php), the latest release and its date
 * by [api_meta] from the product's meta (the website's own value while the product has none). The price cards' price,
 * saving and price per site are [plan_price], also from the variations; their buttons get their plan's cart link from the
 * page's script, without it they go to the picker.
 */
function productCode(code: string, slug: string): string {
  const picker = /<!-- wp:dualcube\/graphic [^\n]*\/-->\s*<!-- wp:kadence\/advancedbtn [^\n]*-->\n[^\n]*"className":"btn mz-buynow"[^\n]*\n<!-- \/wp:kadence\/advancedbtn -->/;
  const bar = /\s*<!-- wp:dualcube\/graphic [^\n]*\/-->\s*$/;
  const release = /<b>([\d.]+)<\/b>(?=<span>Latest Release<)/;
  if (!picker.test(code) || !bar.test(code) || !release.test(code)) throw new Error(`dualcube: no plan picker, price bar or latest release in the page of ${slug}`);
  let card = 0;
  const priced = code
    .replace(/<b>\$\d+<\/b>(<span>\/year<\/span>)(<em>Save \d+%<\/em>)?/g, (_, period: string, save?: string) => {
      card++;
      return `<b>[plan_price plan="${card}"]</b>${period}${save ? `<em>[plan_price plan="${card}" show="save"]</em>` : ""}`;
    });
  if (card !== 3) throw new Error(`dualcube: ${card} price cards in the page of ${slug}, not 3`);
  card = 1;
  return priced
    .replace(/>\$\d+ per site</g, () => `>[plan_price plan="${++card}" show="per-site"]<`)
    .replace(picker, "<!-- wp:shortcode -->\n[variation_display]\n<!-- /wp:shortcode -->")
    .replace(bar, "\n")
    .replace(release, '<b>[api_meta key="_api_new_version" default="$1"]</b>')
    .replace(/<b>([^<]+)<\/b>(?=<span>Last Updated<)/, '<b>[api_meta key="_api_last_updated" format="date" default="$1"]</b>')
    .replaceAll(`"/product/${slug}/"`, '"#buy"');
}

/**
 * The quote form in WordPress: a VuloForm form in the website's card (its header, the plan carried over from a service
 * page, the privacy note). The page's script does there what the website's own does: the choices get their icons, and a
 * plan in the address (?service=…&key=value) is shown in the card, ticked in the form and written into its text field.
 */
function quoteForm(html: string): string {
  const form = /<form class="pq qf" id="quote"[\s\S]*?<\/form>/.exec(html)?.[0];
  if (!form) return html;
  const icons = Object.fromEntries(
    [...form.matchAll(/<button type="button" data-v="([^"]+)"[^>]*>(<svg[\s\S]*?<\/svg>|<span class="qf-ec"[^>]*>E<\/span>)([^<]+)<\/button>/g)].map((m) => [m[3], [m[1], m[2]]]),
  );
  const own = form
    .replace('<div class="qf-body">', "")
    .replace(/<\/div>\s*<div class="qf-done"[\s\S]*(?=<\/form>)/, "")
    .replace(/<div class="pq-cta">[\s\S]*?<small>or (<a [\s\S]*?<\/a>)<\/small><\/div>\s*<p class="pq-nt">/, '<p class="pq-nt">Or $1. ');
  const script = /(<script>\n\(function\(\)\{var f=document\.getElementById\('quote'\)[\s\S]*?),E=f\.elements;([\s\S]*?)if\(svc\|\|rows\.length\)\{[\s\S]*?<\/script>/;
  if (own.includes("qf-done") || own.includes("pq-cta") || !script.test(html)) throw new Error("dualcube: the quote form changed; see quoteForm() in site.config.ts");
  return html.replace(form, () => own).replace(script, (_, head: string, plan: string) => `${head};${plan}
var IC=${JSON.stringify(icons)},ic=document.getElementById('qf-plan-ic');
[].forEach.call(f.querySelectorAll('.vuloform-choice input[type=checkbox]'),function(c){var o=IC[c.value];if(!o)return;
 c.insertAdjacentHTML('afterend',o[1]);
 if(svc&&o[0].toLowerCase()===svc.toLowerCase()){c.checked=true;c.dispatchEvent(new Event('change',{bubbles:true}));ic.innerHTML=o[1]}});
if(!svc&&!rows.length)return;
document.getElementById('qf-plan').hidden=false;
document.getElementById('qf-plan-svc').textContent=svc||'Your plan';
fill(document.getElementById('qf-plan-rows'),rows);
var ed=document.getElementById('qf-plan-edit');if(PAGE[svc])ed.href='../'+PAGE[svc].replace('.html','/')+'#plan';else ed.hidden=true;
if(!ic.firstChild)ic.style.display='none';
var t=f.querySelector('.vuloform textarea');
if(t){t.value=(svc?'Service: '+svc+'\\n':'')+rows.map(function(r){return r[0]+': '+r[1]}).join('\\n')+'\\n\\n';t.dispatchEvent(new Event('input',{bubbles:true}))}
})();
</script>`);
}

/** The drawings' icon tiles (.hx-at, .bt-a) are in Graphic blocks: "li>span" there is no Kadence list. */
const inDrawing = (selector: string) => (/\.(?:hx-at|bt-a) li\s*>\s*span/.test(selector) ? selector.replace(/li\s*>\s*span/, "li span") : selector);

export default defineSite({
  name: "DualCube",
  navKeys: [],
  finished: true,
  pages: () => PAGES,

  css: (source) => {
    const root = postcss.parse(source);
    root.walkRules((r) => {
      if (r.selector.includes("body ")) r.selectors = r.selectors.map(unbody);
      if (/hx-at|bt-a/.test(r.selector)) r.selectors = r.selectors.map(inDrawing);
    });
    return root.toString();
  },

  render(page) {
    let html = readFileSync(join(DIR, page.file), "utf8")
      .replace(HEADER, () => header)
      .replace(FOOTER, () => footer)
      // The question lists of the home, industry and Educube pages have no class of their own: with one they become the FAQ block too.
      .replace(/<div class="ec-r">(?=<details[ >])/g, '<div class="qa-faq ec-r">')
      .replace(/<div>(?=<details[ >])/g, '<div class="qa-faq">')
      // Links to the GitHub preview are links between the pages.
      .replace(/https:\/\/buddhadebroy\.github\.io\/website\/dualcube\//g, "")
      // The footer's "Our products" icons are in the theme (brands/dualcube/family/): nothing to upload. "Back to top" goes to Astra's page wrapper.
      .replaceAll('src="assets/family/', 'src="/wp-content/themes/astra-child/brands/dualcube/family/')
      .replaceAll('href="#top"', 'href="#page"')
      // The shop's products are on the same WordPress site.
      .replaceAll("https://dualcube.com/product/", "/product/")
      // The menu's panels, as the converter knows them (navigation.ts: a class starting with "mega").
      .replace(/class="mm mx\b/g, 'class="mega mm mx')
      // The home page's logo: the logo file, as on the other pages.
      .replace(/src="data:image\/png;base64,[^"]+"( alt="DualCube" width="2560" height="515")/g, 'src="assets/img/logo/logo.png"$1')
      // The contact form's Back / Next steps: only for the website's own form (WordPress shows a VuloForm form).
      .replace("d.querySelectorAll('.fm').forEach(", "d.querySelectorAll('.fm:has([data-back])').forEach(")
      // … the same for the support form's steps …
      .replace("getElementById('sp-form');if(!f)return;", "getElementById('sp-form');if(!f||!f.querySelector('.sp-pane'))return;")
      // … and the step names above it, also on the support page.
      .replace(/<(div|ol) class="(?:fm|sp)-steps"[^>]*>[\s\S]*?<\/\1>/, "");
    html = quoteForm(html)
      // The website's "this preview form is not connected yet" notes, and the form's own submit script that shows them: the VuloForm forms are.
      .replace(/(<form\b[^>]*?) onsubmit="[^"]*"/g, "$1")
      .replace(/<p class="(?:fm|sp)-note"[\s\S]*?<\/p>/g, "")
      // The page's scope class (.pg …) is on <main>. In WordPress <main> is Astra's: <body> carries it.
      .replace(/<body>([\s\S]*?)<main id="top" class="([^"]+)">/, '<body class="$2">$1<main id="top">');
    html = html.replace(/(?=<style\b|<link rel="stylesheet")/, () => `<style>${HEADER_CSS}</style>\n`);
    // The buy bar is after </main>, where the converter expects the footer: it belongs to its page.
    const bar = /<div class="mz-bar"[\s\S]*?\n<\/div>\n/.exec(html)?.[0];
    if (bar) html = html.replace(bar, "").replace("</main>", () => `${bar}</main>`);
    return html;
  },

  // One Graphic block each: product screens and drawings, and the parts the pages' scripts work on (plan pickers, quote
  // planners, the plugin catalogue with its search and filters).
  graphics: [".qf-plan", ".ec-g", ".hx", ".hz", "[id=plan]", ".mz-pt", ".mz-bar", ".ap-search", ".ap-filters", ".ap-bar", ".ap-grid"],

  // The blog page's list: the theme's Blog Archive block, so new posts appear by themselves (as on the live site since 2026-12-28).
  posts: { blog: [".tp-posts"] },

  theme: {
    prefix: "dc",
    primaryButton: "btn-p",
    // The VuloForm forms on dualcube.com (the user's list, 2026-12-28): 1 quote, 2 get-support,
    // 3 have-an-lms-challenge-lets-talk-it-through, 4 refund-form, 5 faq.
    forms: { "get-a-quote": 1, support: 2, "contact-us": 3, "refund-request": 4, faqs: 5 },
    // A section that is the same on two or more pages is one synced pattern; each page's own questions, prices and steps
    // stay in the page. Also these parts inside a section:
    shareSections: {
      parts: {
        "hm-trust-in": "Customer logos",
        "p5-nums": "DualCube in numbers",
        "p5-cost": "What does it cost?",
        "pg-rv": "Plugin reviews",
        "ec-incl": "What DualCube does for you",
        "ec-facts": "Educube facts",
        "mz-plans": "Price cards",
      },
    },
    // The live header's menu from before this website: "All solutions, Services, Resources".
    oldMenuItems: ["All solutions", "Our solutions", "Solutions"],
    // Already in the live Media Library (checked 2026-12-28); only dualcube-brands-moowoodle.png was not.
    uploads: {
      "dualcube-logo-logo.png": "2023/01/DualCube-1color-scaled.png",
      "dualcube-inline-c87156c4.png": "2023/01/DualCube-1color-scaled.png",
      "dualcube-logo-favicon.png": "2023/01/cropped-DualCube-Final-Fav-icon-192x192.png",
      "dualcube-inline-61a0cb29.png": "2023/01/cropped-DualCube-Final-Fav-icon-192x192.png",
      "dualcube-inline-96aaaf66.png": "2023/01/cropped-DualCube-Final-Fav-icon-192x192.png",
      "dualcube-clients-aracy.png": "2026/07/logo-2-1.png",
      "dualcube-inline-e3d7d12c.png": "2026/07/logo-2-1.png",
      "dualcube-clients-australian-institute-of-accreditation.png": "2026/07/logo-3-1.png",
      "dualcube-inline-ac8c7cf5.png": "2026/07/logo-3-1.png",
      "dualcube-clients-edutony.png": "2026/07/logo-4-1.png",
      "dualcube-inline-d7766897.png": "2026/07/logo-4-1.png",
      "dualcube-clients-club-argentino-del-estomago-y-duodeno.png": "2026/07/logo-6-1.png",
      "dualcube-inline-e1bf06f1.png": "2026/07/logo-6-1.png",
      "dualcube-clients-formacaonline.png": "2026/07/logo-7-1.png",
      "dualcube-inline-cad468c4.png": "2026/07/logo-7-1.png",
      "dualcube-clients-child-australia.png": "2026/07/logo-8-1.png",
      "dualcube-inline-532a5081.png": "2026/07/logo-8-1.png",
    },
    deviceGaps: true,
    phoneHeader: { button: true, menu: "dropdown" },
    products: { pages: PRODUCTS, code: productCode },
  },
});
