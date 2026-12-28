import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";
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

/** The brand sheet (logo, colours, font) is not a page of the website. */
const NOT_PAGES = ["brand.html"];

const PAGES: Page[] = readdirSync(DIR)
  .filter((f) => f.endsWith(".html") && !NOT_PAGES.includes(f))
  .sort()
  .map((file) => ({ file, src: file.replace(/\.html$/, ""), title: "", desc: "", nav: "" }));

export default defineSite({
  name: "DualCube",
  navKeys: [],
  finished: true,
  pages: () => PAGES,

  css: (source) => {
    const root = postcss.parse(source);
    root.walkRules((r) => {
      if (r.selector.includes("body ")) r.selectors = r.selectors.map(unbody);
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
      // The menu's panels, as the converter knows them (navigation.ts: a class starting with "mega").
      .replace(/class="mm mx\b/g, 'class="mega mm mx')
      // The home page's logo: the logo file, as on the other pages.
      .replace(/src="data:image\/png;base64,[^"]+"( alt="DualCube" width="2560" height="515")/g, 'src="assets/img/logo/logo.png"$1')
      // The contact form's Back / Next steps: only for the website's own form (WordPress shows a VuloForm form).
      .replace("d.querySelectorAll('.fm').forEach(", "d.querySelectorAll('.fm:has([data-back])').forEach(")
      // … and the step names above it, also on the support page.
      .replace(/<(div|ol) class="(?:fm|sp)-steps"[^>]*>[\s\S]*?<\/\1>/, "");
    html = html
      // The quote form is a VuloForm form in WordPress: its script has nothing to fill in there.
      .replace("var f=document.getElementById('quote');if(!f)return;", "var f=document.getElementById('quote');if(!f||!f.elements)return;")
      // The page's scope class (.pg …) is on <main>. In WordPress <main> is Astra's: <body> carries it.
      .replace(/<body>([\s\S]*?)<main id="top" class="([^"]+)">/, '<body class="$2">$1<main id="top">');
    // The buy bar is after </main>, where the converter expects the footer: it belongs to its page.
    const bar = /<div class="mz-bar"[\s\S]*?\n<\/div>\n/.exec(html)?.[0];
    if (bar) html = html.replace(bar, "").replace("</main>", () => `${bar}</main>`);
    return html;
  },

  // One Graphic block each: product screens and drawings, and the parts the pages' scripts work on (plan pickers, quote
  // planners, the plugin catalogue with its search and filters).
  graphics: [".ec-g", ".hx", ".hz", "[id=plan]", ".mz-pt", ".mz-bar", ".ap-search", ".ap-filters", ".ap-bar", ".ap-grid"],

  theme: {
    prefix: "dc",
    primaryButton: "btn-p",
    // Same design, but each page has its own questions, prices and steps: they stay in their page.
    shareSections: false,
    deviceGaps: true,
    phoneHeader: { button: true, menu: "dropdown" },
  },
});
