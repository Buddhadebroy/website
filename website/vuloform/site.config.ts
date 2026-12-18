import { defineSite, type Page } from "../../tools/lib/types.ts";

// Mirror of the live https://vuloform.com (Astra + Kadence Blocks + vuloform-astra-child 2.1.0).
// Live URL → file: / → index.html, /compare/wpforms/ → compare-wpforms.html, /blog/<slug>/ → <slug>.html,
// /blog/category/<slug>/ → category-<slug>.html, /blog/compare/ → blog-compare.html.
const PAGES: Page[] = [
  { file: "index.html", src: "home", title: "VuloForm: Free WordPress Form Builder with Conditional Logic", desc: "", nav: "home" },
  { file: "blog.html", src: "blog", title: "WordPress Forms Guide: Tutorials and Comparisons | VuloForm", desc: "Your WordPress forms guide: practical tutorials on form UX, conditional logic, multi-step forms and accessibility, plus honest form plugin comparisons.", nav: "blog" },
  { file: "compare.html", src: "compare", title: "Best WordPress Form Plugins Compared: Free vs Paid (2026)", desc: "Find the best WordPress form plugin for your budget: VuloForm vs CF7, WPForms, Gravity, Ninja, Formidable, Fluent and Forminator. Features and cost, Oct 2026.", nav: "compare" },
  { file: "contact-us.html", src: "contact-us", title: "Contact Us | VuloForm", desc: "Contact Let’s talk forms. Questions, bug reports, feature ideas or partnerships. Send us a message and a real person on […]", nav: "" },
  { file: "compare-contact-form-7.html", src: "compare-contact-form-7", title: "VuloForm vs Contact Form 7: Free CF7 Alternative", desc: "Need a Contact Form 7 alternative that saves submissions? VuloForm adds conditional logic, multi-step forms and webhooks, free. Compared October 2026.", nav: "compare" },
  { file: "compare-fluent-forms.html", src: "compare-fluent-forms", title: "VuloForm vs Fluent Forms: Free Fluent Forms Alternative", desc: "A Fluent Forms alternative with multi-step, calculations, uploads and webhooks free. Fluent Forms Free lacks all four; Pro starts at $63/yr.", nav: "compare" },
  { file: "compare-formidable-forms.html", src: "compare-formidable-forms", title: "VuloForm vs Formidable Forms: Free Formidable Alternative", desc: "A free Formidable Forms alternative: VuloForm includes logic, multi-step, calculations, uploads and webhooks. Formidable Business costs $199.50/yr.", nav: "compare" },
  { file: "compare-forminator.html", src: "compare-forminator", title: "VuloForm vs Forminator: Free Forminator Alternative", desc: "Forminator alternative? Both are free with conditional logic. Forminator adds Stripe and PayPal; VuloForm adds signed webhooks and no telemetry.", nav: "compare" },
  { file: "compare-gravity-forms.html", src: "compare-gravity-forms", title: "VuloForm vs Gravity Forms: Free Gravity Forms Alternative", desc: "A free Gravity Forms alternative: VuloForm includes logic, steps, calculations, uploads and webhooks. Gravity Forms has no free plan; Elite is $259/yr.", nav: "compare" },
  { file: "compare-ninja-forms.html", src: "compare-ninja-forms", title: "VuloForm vs Ninja Forms: Free Ninja Forms Alternative", desc: "A Ninja Forms alternative with logic, steps and uploads built in, free. Ninja Forms sells them as add-ons: $299.40 first year, $499 at renewal.", nav: "compare" },
  { file: "compare-wpforms.html", src: "compare-wpforms", title: "VuloForm vs WPForms: Free WPForms Alternative (2026)", desc: "Looking for a WPForms alternative? VuloForm gives conditional logic, multi-step forms, calculations, uploads and webhooks free; WPForms Elite is $299.50/yr.", nav: "compare" },
  { file: "blog-compare.html", src: "blog-compare", title: "WordPress Form Plugins Compared: 8 Free Options", desc: "Compare 8 WordPress form plugins by free features, pricing, conditional logic, multi-step forms and submissions. Find the right free form builder.", nav: "blog" },
  { file: "the-complete-guide-to-online-forms-surveys-and-data-collection.html", src: "the-complete-guide-to-online-forms-surveys-and-data-collection", title: "The Complete Guide to Online Forms, Surveys and Data Collection | VuloForm", desc: "Collecting data is easy. Collecting the right data is what helps businesses make better decisions.", nav: "blog" },
  { file: "building-better-forms-in-wordpress.html", src: "building-better-forms-in-wordpress", title: "How to Create Better WordPress Forms: 14 Best Practices", desc: "Discover how to build better WordPress forms with practical tips for form fields, templates, conditional logic, mobile design, validation and accessibility.", nav: "blog" },
  { file: "how-to-create-better-wordpress-forms-with-great-ux.html", src: "how-to-create-better-wordpress-forms-with-great-ux", title: "Form Design Best Practices for Better WordPress UX", desc: "Learn WordPress form design best practices to create user-friendly forms. Improve layouts, simplify fields, and make forms easier to complete with VuloForm.", nav: "blog" },
  { file: "how-to-generate-more-leads-through-wordpress.html", src: "how-to-generate-more-leads-through-wordpress", title: "How to Generate More Leads Through WordPress", desc: "Learn how to generate more leads through WordPress with 10 practical ways to improve lead generation forms, increase conversions, and collect better enquiries.", nav: "blog" },
  { file: "how-to-create-customize-and-manage-better-forms.html", src: "how-to-create-customize-and-manage-better-forms", title: "WordPress Form Builders: The Complete Guide (2027)", desc: "Learn how WordPress form builders work, explore essential features and form types, and discover how to choose the right solution for your website.", nav: "blog" },
  { file: "category-wordpress-forms.html", src: "category-wordpress-forms", title: "WordPress Forms | VuloForm", desc: "WordPress Forms", nav: "blog" },
  { file: "category-data-collection.html", src: "category-data-collection", title: "Data Collection | VuloForm", desc: "Data Collection", nav: "blog" },
  { file: "category-form-design-ux.html", src: "category-form-design-ux", title: "Form Design & UX | VuloForm", desc: "Form Design & UX", nav: "blog" },
  { file: "category-lead-generation.html", src: "category-lead-generation", title: "Lead Generation & Conversion | VuloForm", desc: "Lead Generation & Conversion", nav: "blog" },
  { file: "category-wordpress-form-building.html", src: "category-wordpress-form-building", title: "WordPress Form Building | VuloForm", desc: "WordPress Form Building", nav: "blog" },
];

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** src/pages/<name>.html is split into sections by <!--vf:name--> markers. */
function sections(src: string): Record<string, string> {
  const out: Record<string, string> = {};
  const parts = src.split(/<!--vf:(\w+)-->\n?/);
  for (let i = 1; i < parts.length; i += 2) out[parts[i]] = parts[i + 1].trim();
  return out;
}

export default defineSite({
  name: "VuloForm",
  navKeys: [],
  pages: () => PAGES,

  render(page, ctx) {
    const s = sections(ctx.read(`pages/${page.src}.html`));
    const v = (p: string) => `${p}?v=${ctx.ver(p)}`;
    const desc = page.desc ? `\n<meta name="description" content="${esc(page.desc)}">` : "";
    return `<!DOCTYPE html>
<html lang="en-US">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>${desc}
<script>document.documentElement.classList.add('vf-js');setTimeout(function(){if(!window.VF_FX)document.documentElement.classList.add('vf-noanim')},3000);</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="icon" href="assets/uploads/2026/11/site-icon-150x150.png" sizes="32x32">
<link rel="icon" href="assets/uploads/2026/11/site-icon-300x300.png" sizes="192x192">
<link rel="apple-touch-icon" href="assets/uploads/2026/11/site-icon-300x300.png">
${s.head}
</head>
<body class="${s.body}">
<div class="hfeed site" id="page">
${s.pre}
${ctx.read("header.html")}
${s.content}
${ctx.read("footer.html")}
</div><!-- #page -->
<div id="ast-scroll-top" tabindex="0" class="ast-scroll-top-icon ast-scroll-to-top-right" data-on-devices="both">
<span class="ast-icon icon-arrow"><svg class="ast-arrow-svg" xmlns="http://www.w3.org/2000/svg" width="26px" height="16.043px" viewBox="57 35.171 26 16.043"><path d="M57.5,38.193l12.5,12.5l12.5-12.5l-2.5-2.5l-10,10l-10-10L57.5,38.193z" /></svg></span>
<span class="screen-reader-text">Scroll to Top</span>
</div>
<script id="astra-theme-js-js-extra">
var astra = {"break_point":"921","isRtl":"","is_scroll_to_id":"1","is_scroll_to_top":"1","is_header_footer_builder_active":"1","responsive_cart_click":"flyout","is_dark_palette":""};
</script>
<script id="astra-theme-js-js" src="${v("assets/themes/astra/assets/js/minified/frontend.min.js")}"></script>
<script id="vf-effects-js" src="${v("assets/themes/vuloform-astra-child/assets/js/vf-effects.js")}"></script>
<script id="vf-site-js" src="${v("assets/themes/vuloform-astra-child/assets/js/vf-site.js")}"></script>
<script id="lenis-js" src="assets/vendor/lenis.min.js"></script>
<script id="lenis-js-after">
if(!matchMedia("(prefers-reduced-motion: reduce)").matches){window.vfLenis=new Lenis({autoRaf:true,lerp:.1,anchors:{offset:-80}});document.documentElement.classList.add("lenis")}
</script>
${s.scripts ?? ""}
</body>
</html>
`;
  },

  // Blog list → Kadence Posts (the newest posts).
  posts: { blog: [".vf-graphic-blog-posts"] },

  theme: {
    prefix: "vf",
    // The copied compare pages have PHP printed as text in some links: these are the addresses meant.
    phpLinks: {
      vf_download_url: "https://wordpress.org/plugins/vuloform/",
      vf_docs_url: "https://vuloform.com/docs/",
    },
    // The how-to pages are blog posts in the theme's shared post design (templates/single-post.php): only their article
    // is converted (posts/), their CSS/JS become single.css / single.js; the blog list is the newest posts (Kadence Posts).
    singlePost: {
      page: "how-to-generate-more-leads-through-wordpress.html",
      more: ["the-complete-guide-to-online-forms-surveys-and-data-collection.html", "how-to-create-better-wordpress-forms-with-great-ux.html", "how-to-create-customize-and-manage-better-forms.html", "building-better-forms-in-wordpress.html", "blog-compare.html"],
      content: ".vf-prose, .vf-post",
      category: "nav[aria-label=Breadcrumb]",
      related: "section.mt-16",
    },
    // Category pages are WordPress category archives (Astra prints them from the posts), not pages.
    skipPages: ["category-data-collection.html", "category-form-design-ux.html", "category-lead-generation.html", "category-wordpress-form-building.html", "category-wordpress-forms.html"],
  },
});
