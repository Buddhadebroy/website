import { defineSite, type Page } from "../../tools/lib/types.ts";

// Mirror of the live https://vulomail.com (Astra 4.14 + Kadence Blocks 3.9 + vulomail-astra-child 1.3.0).
// Live URL → file: / → index.html, /compare/<plugin>/ → compare-<plugin>.html, /blog/<slug>/ → <slug>.html,
// /<page>/ → <page>.html. The theme's Pricing page is not on the live site, so it is not here.
const PAGES: Page[] = [
  { file: "index.html", src: "home", title: "VuloMail – Free WordPress SMTP & SMS Plugin", desc: "", nav: "home" },
  { file: "features.html", src: "features", title: "VuloMail Features – Email Log, Backup SMTP & SMS Alerts", desc: "Everything in VuloMail is free: SMTP and API sending, backup connection, email log with resend, failure alerts, SMS notifications and encrypted keys.", nav: "features" },
  { file: "email.html", src: "email", title: "WordPress SMTP Plugin - Send Email via Gmail, SES & More", desc: "Send WordPress emails through Gmail, Amazon SES, SendGrid, Mailgun or any SMTP server. Free backup connection, fixed From address and a full email log.", nav: "email" },
  { file: "sms.html", src: "sms", title: "WordPress SMS Notifications: 18 Alerts via Twilio & More", desc: "Free WordPress SMS notifications through Twilio, Vonage, Plivo or Clickatell: 18 alerts for logins, failed email, WooCommerce orders and stock.", nav: "sms" },
  { file: "providers.html", src: "providers", title: "SMTP Providers for WordPress: 45 Services | VuloMail", desc: "Connect WordPress to 45 SMTP providers: 22 email APIs like SendGrid and Postmark, 18 one-click presets like Gmail and Microsoft 365, plus 4 SMS gateways.", nav: "providers" },
  { file: "security.html", src: "security", title: "Secure WordPress SMTP Plugin – Encrypted Keys, Private Log", desc: "A secure SMTP plugin for WordPress: provider keys encrypted at rest, logs kept in your own database, recipient masking and no tracking or phoning home.", nav: "security" },
  { file: "developers.html", src: "developers", title: "VuloMail Developer API - Email & SMS Hooks for WordPress", desc: "Send email and SMS from your WordPress plugin with VuloMail's API: 5 functions, actions, filters and REST routes. Opt-in, versioned and safe to call.", nav: "developers" },
  { file: "about.html", src: "about", title: "About VuloMail – Free WordPress Email Plugin by VuloLabs", desc: "VuloMail is a free WordPress plugin for email and SMS delivery, built by VuloLabs. Why we made it, what we promise and how we keep it free.", nav: "about" },
  { file: "changelog.html", src: "changelog", title: "VuloMail Changelog – Release Notes & Updates", desc: "Every VuloMail release with dates: new features, fixes and changes to the WordPress SMTP and SMS plugin. See what changed in each version.", nav: "changelog" },
  { file: "contact.html", src: "contact", title: "Contact VuloMail – WordPress SMTP Plugin Support", desc: "Questions about VuloMail or WordPress email delivery? Contact the team. A real person replies within a day.", nav: "contact" },
  { file: "get-started.html", src: "get-started", title: "Set Up WordPress SMTP in 5 Minutes – VuloMail Guide", desc: "Install VuloMail, connect Gmail, Amazon SES or any SMTP server, set your From address and send a test email. Five steps, about five minutes.", nav: "get-started" },
  { file: "faq.html", src: "faq", title: "WordPress Email Not Sending? VuloMail FAQ & Fixes", desc: "Answers to common VuloMail questions and step-by-step fixes for WordPress emails not sending, going to spam, failed SMTP connections and SMS alerts.", nav: "faq" },
  { file: "compare.html", src: "compare", title: "WordPress SMTP Plugin Comparison: VuloMail vs 10 Rivals", desc: "Compare VuloMail with WP Mail SMTP, FluentSMTP, Post SMTP and 7 more. See which WordPress SMTP plugins charge for email logs, backup and SMS alerts.", nav: "compare" },
  { file: "compare-wp-mail-smtp.html", src: "compare-wp-mail-smtp", title: "VuloMail vs WP Mail SMTP – Free Alternative Compared", desc: "WP Mail SMTP vs VuloMail: the most-installed SMTP plugin puts email logs, backup connection and alerts in Pro. See what VuloMail includes free.", nav: "compare" },
  { file: "compare-fluentsmtp.html", src: "compare-fluentsmtp", title: "VuloMail vs FluentSMTP – Which Free SMTP Plugin?", desc: "FluentSMTP vs VuloMail: both are free with an email log and fallback. See where FluentSMTP is stronger and where VuloMail adds SMS alerts.", nav: "compare" },
  { file: "compare-easy-wp-smtp.html", src: "compare-easy-wp-smtp", title: "VuloMail vs Easy WP SMTP – Free Alternative Compared", desc: "Easy WP SMTP vs VuloMail: email log, backup connection, alerts and Gmail sign-in are paid in Easy WP SMTP. Compare features, pricing and limits.", nav: "compare" },
  { file: "compare-post-smtp.html", src: "compare-post-smtp", title: "VuloMail vs Post SMTP – Features & Pricing Compared", desc: "Post SMTP vs VuloMail: both offer a free email log, fallback and alerts. Compare providers, SMS support, mobile app and paid plans side by side.", nav: "compare" },
  { file: "compare-gosmtp.html", src: "compare-gosmtp", title: "VuloMail vs GoSMTP | VuloMail", desc: "Comparison VuloMail vs GoSMTP. GoSMTP is made by Softaculous, the company behind the one-click installer many hosts use, and has […]", nav: "compare" },
  { file: "compare-suremail.html", src: "compare-suremail", title: "VuloMail vs SureMail – Free SMTP Plugins Compared", desc: "SureMail vs VuloMail: two free SMTP plugins with logs and fallback connections. Compare retries, providers, analytics and SMS alerts.", nav: "compare" },
  { file: "compare-site-mailer.html", src: "compare-site-mailer", title: "VuloMail vs Site Mailer by Elementor – Compared", desc: "Site Mailer vs VuloMail: Elementor's hosted sending service compared with a free plugin that connects your own provider. Costs, limits and control.", nav: "compare" },
  { file: "compare-smtp-mailer.html", src: "compare-smtp-mailer", title: "VuloMail vs SMTP Mailer – Free Alternative Compared", desc: "SMTP Mailer vs VuloMail: a minimal SMTP plugin where logging is a paid add-on. See what VuloMail adds free: log, backup connection and SMS.", nav: "compare" },
  { file: "compare-solid-mail.html", src: "compare-solid-mail", title: "VuloMail vs Solid Mail – Free SMTP Plugins Compared", desc: "Solid Mail vs VuloMail: both free with an email log and fallback. Compare providers, WordPress 7 support and SMS alerts.", nav: "compare" },
  { file: "compare-wsms.html", src: "compare-wsms", title: "VuloMail vs WSMS (WP SMS) – WordPress SMS Compared", desc: "WSMS vs VuloMail: WP SMS has 200+ gateways and campaigns but sends no email. VuloMail sends email and SMS alerts free. See which fits.", nav: "compare" },
  { file: "blog.html", src: "blog", title: "VuloMail", desc: "", nav: "blog" },
  { file: "smtp-vs-email-api-wordpress.html", src: "smtp-vs-email-api-wordpress", title: "SMTP vs Email API for WordPress: SendGrid, Mailgun, Postmark, SES and Resend | VuloMail", desc: "Use an email API when you can: it sends over HTTPS, avoids blocked SMTP ports and returns clear per-message errors. Use SMTP when your provider only offers it or you want a universal option. For WordPress, Postmark, SendGrid, Mailgun, Amazon SES and Resend all work well. The right pick depends on your volume, region and budget.", nav: "blog" },
  { file: "gmail-smtp-wordpress-app-password.html", src: "gmail-smtp-wordpress-app-password", title: "Send WordPress Email With Gmail or Microsoft 365 SMTP (and When Not To) | VuloMail", desc: "To send WordPress email through Gmail, Google Workspace or Microsoft 365, turn on two-step verification, create an app password, then enter your address and that password in an SMTP plugin's Gmail or Microsoft preset. It suits low-volume sites. Higher-volume or e-commerce sites are better served by a transactional email API.", nav: "blog" },
  { file: "wordpress-email-log-and-resend.html", src: "wordpress-email-log-and-resend", title: "WordPress Email Log: How to Track, Search and Resend Every Email | VuloMail", desc: "A WordPress email log records every message your site sends, with its recipient, subject, status, provider and any error. Use it to confirm delivery, debug failures and resend messages. Choose a logger that stores bodies only if you opt in, masks recipients and prunes old entries.", nav: "blog" },
  { file: "woocommerce-emails-not-sending-or-going-to-spam.html", src: "woocommerce-emails-not-sending-or-going-to-spam", title: "WooCommerce Emails Not Sending or Going to Spam? A Store Owner’s Fix List | VuloMail", desc: "WooCommerce emails fail for the same reason other WordPress emails do: they leave through unauthenticated PHP mail. Connect an SMTP or email-API provider, send from an address on your own domain, publish SPF, DKIM and DMARC records, and keep a delivery log so a missing order receipt is never a mystery.", nav: "blog" },
  { file: "woocommerce-sms-notifications.html", src: "woocommerce-sms-notifications", title: "WooCommerce SMS Notifications: 14 Order and Stock Alerts to Set Up | VuloMail", desc: "WooCommerce SMS notifications are text messages sent to you or your customers when store events happen, such as a new order, failed payment, low stock or shipped order. Connect an SMS gateway like Twilio, Vonage, Plivo or Clickatell through a plugin, then enable the alerts and edit their templates.", nav: "blog" },
  { file: "spf-dkim-dmarc-wordpress-email-deliverability.html", src: "spf-dkim-dmarc-wordpress-email-deliverability", title: "SPF, DKIM and DMARC for WordPress: Fix Emails Going to Spam | VuloMail", desc: "WordPress emails go to spam when your domain can't prove it authorised the sending server. SPF lists allowed servers, DKIM adds a cryptographic signature, and DMARC tells inboxes what to do when either fails. Publish all three as DNS records for your sending domain, then send from an address on that domain.", nav: "blog" },
  { file: "wordpress-email-failover-backup-smtp.html", src: "wordpress-email-failover-backup-smtp", title: "WordPress Email Failover: How to Set Up a Backup SMTP Connection | VuloMail", desc: "WordPress email failover means configuring a second sending connection that takes over automatically when your primary provider rejects or can't send a message. Choose a backup on a different provider, set it as the fallback in your SMTP plugin, then test by deliberately breaking the primary key.", nav: "blog" },
  { file: "wp-mail-smtp-alternatives-free.html", src: "wp-mail-smtp-alternatives-free", title: "WP Mail SMTP Alternatives: Free Plugins With Logs, Backup and Alerts | VuloMail", desc: "Good free WP Mail SMTP alternatives are FluentSMTP, Post SMTP, SureMail and VuloMail. Each includes an email log and a backup connection, which WP Mail SMTP reserves for Pro from $99 a year. You give up WP Mail SMTP's size and, in most cases, its open and click tracking.", nav: "blog" },
  { file: "best-wordpress-smtp-plugin.html", src: "best-wordpress-smtp-plugin", title: "Best WordPress SMTP Plugins in 2026: 7 Compared on Price, Logs and Failover | VuloMail", desc: "The best WordPress SMTP plugin depends on what you need free. WP Mail SMTP is the most proven (4 million installs). FluentSMTP, Post SMTP, SureMail and VuloMail include an email log and backup connection at no cost, while WP Mail SMTP, Easy WP SMTP and GoSMTP put those behind paid plans.", nav: "blog" },
  { file: "wordpress-not-sending-emails.html", src: "wordpress-not-sending-emails", title: "WordPress Not Sending Emails? 8 Causes and How to Fix Each One | VuloMail", desc: "WordPress usually fails to send email because it hands messages to your web host's basic PHP mail function, which hosts throttle or block and inboxes distrust. The fix is to send through an authenticated SMTP or email-API connection, add SPF, DKIM and DMARC records for your domain, and keep a log so every failure is visible.", nav: "blog" },
  { file: "10-ways-to-fix-email-delivery-problems.html", src: "10-ways-to-fix-email-delivery-problems", title: "WordPress Not Sending Emails? 10 Ways to Fix It", desc: "WordPress not sending emails? Discover 10 practical fixes for SMTP errors, PHP mail issues, WooCommerce notifications, and email delivery problems.", nav: "blog" },
];

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** src/pages/<name>.html is split into sections by <!--vm:name--> markers. */
function sections(src: string): Record<string, string> {
  const out: Record<string, string> = {};
  const parts = src.split(/<!--vm:(\w+)-->\n?/);
  for (let i = 1; i < parts.length; i += 2) out[parts[i]] = parts[i + 1].trim();
  return out;
}

export default defineSite({
  name: "VuloMail",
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
<script>document.documentElement.classList.add('vm-js');</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="icon" href="assets/uploads/2026/11/cropped-brand-icon-1-32x32.png" sizes="32x32">
<link rel="icon" href="assets/uploads/2026/11/cropped-brand-icon-1-192x192.png" sizes="192x192">
<link rel="apple-touch-icon" href="assets/uploads/2026/11/cropped-brand-icon-1-180x180.png">
${s.head}
</head>
<body class="${s.body}">
<script>(function(){var mq=window.matchMedia('(max-width:921.98px)');function apply(m){var b=document.body.classList;if(m){b.add('ast-header-break-point');b.remove('ast-desktop');}else{b.remove('ast-header-break-point');b.add('ast-desktop');}}apply(mq.matches);mq.addEventListener('change',function(e){apply(e.matches);});})();</script>
<div aria-hidden="true" class="vm:airmail vm-progress"></div>
<a class="skip-link screen-reader-text" href="#content">Skip to content</a>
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
<script id="vm-lenis-js" src="${v("assets/themes/vulomail-astra-child/assets/js/vendor/lenis.min.js")}"></script>
<script id="vm-effects-js-extra">
var vmConfig = {"smooth":"1","progress":"1","hideHeader":""};
</script>
<script id="vm-effects-js" src="${v("assets/themes/vulomail-astra-child/assets/js/vm-effects.js")}"></script>
<script id="vm-site-js" src="${v("assets/themes/vulomail-astra-child/assets/js/vm-site.js")}"></script>
${s.scripts ?? ""}
</body>
</html>
`;
  },

  // VuloMail's drawn and interactive parts (the theme's "Animated Graphic" blocks): each stays one graphic block, as
  // its look and its script (vm-site.js) depend on its exact markup. Tables, comparison cards and lists stay Kadence
  // blocks, so their text is edited in place.
  graphics: [
    ".vm-g-demo", ".vm-g-failover-sim", ".vm-g-hero-visual", ".vm-g-pipeline-visual", ".vm-g-pipeline-bars",
    ".vm-g-phone", ".vm-g-sms-phone", ".vm-g-postmark", ".vm-g-blob", ".vm-g-code", ".vm-g-code-tabs",
    ".vm-g-key-diagram", ".vm-g-dashboard-mock", ".vm-g-log-detail", ".vm-g-sender-stamps", ".vm-g-provider-marquee",
    ".vm-g-provider-explorer", ".vm-g-faq-explorer", ".vm-g-alert-explorer", ".vm-g-diagnostics-list",
  ],

  theme: {
    prefix: "vm",
    // vm-has-header hides Astra's header (vm-site.css): the live theme printed its own. In WordPress the header is Astra's.
    dropBodyClasses: ["vm-has-header"],
    // The header's dropdowns (Product, Resources, Company) → mega menus.
    navPanel: "vm-dropdown",
    strongInner: true,
    siteRowGrid: true,                     // its CSS sets the grid of its Kadence Rows over Kadence's own                     // vm-kadence.css resets .vm-row .kt-inside-inner-col to display:block
    // The blog posts are WordPress posts in the theme's shared post design (templates/single-post.php): only their
    // article is converted (posts/), their CSS/JS become single.css / single.js.
    singlePost: {
      page: "wordpress-not-sending-emails.html",
      more: ["smtp-vs-email-api-wordpress.html", "gmail-smtp-wordpress-app-password.html", "wordpress-email-log-and-resend.html", "woocommerce-emails-not-sending-or-going-to-spam.html", "woocommerce-sms-notifications.html", "spf-dkim-dmarc-wordpress-email-deliverability.html", "wordpress-email-failover-backup-smtp.html", "wp-mail-smtp-alternatives-free.html", "best-wordpress-smtp-plugin.html", "10-ways-to-fix-email-delivery-problems.html"],
      content: ".vm-post-body",
      category: "nav[aria-label=Breadcrumb]",
      related: "main > section:last-of-type",
    },
  },
});
