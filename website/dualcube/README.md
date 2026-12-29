# DualCube

The DualCube website: 42 finished pages and the brand assets. Open `index.html` in a browser; no build step is needed.

The pages here are the source themselves. `site.config.ts` (`finished: true`) only prepares them for the WordPress theme: the build reads a copy with the inline CSS, JS and images as files, and never writes to this folder. In the theme every page gets the header and footer of `about-us.html` (the home page and the plugin pages still have earlier ones). `brand.html` is not converted.

## Pages
- `index.html`: the homepage (single file, inline CSS), from the owner's template.
- `brand.html`: the brand sheet (logo, colours, font).
- `educube-campus.html`, `educube-academy.html`, `educube-corporate-learning.html`: the Educube product pages. Campus is a single file (inline CSS). Academy and Corporate Learning link `assets/css/brand.css`, `educube.css`, `educube-campus.css` (the same layout rules as the Campus page) and `site-chrome.css`, plus `assets/js/educube.js`. Prices are drafts, shown as blue placeholders. The concept is in `educube-pages-concept.md`.
- `learncommerce-pro.html`: the LearnCommerce Pro for Moodle product page (single file, inline CSS). Its buy buttons go to the product page on dualcube.com.
- `stripe-payment-pro.html`, `stripe-payment-gateway.html`, `paypal-payment-gateway.html`: the Stripe Payment Pro, Stripe Payment Gateway and PayPal Payment Gateway for Moodle product pages (single files, inline CSS). Their buy buttons go to the product pages on dualcube.com.
- `moodle-plugins-themes.html`: every DualCube plugin and theme for Moodle, with search and filters (single file, inline CSS). All pages link to it for "Free Moodle plugins and themes".
- `moowoodle-pro.html`: the MooWoodle Pro product page. It links `assets/css/brand.css`, `educube.css`, `pages.css` (the shared layout of the product and service pages), `moowoodle.css` and `site-chrome.css`, plus `assets/js/educube.js`. `pages.css` and `moowoodle.css` hold the same rules the single-file product pages have inline. Its buy buttons go to the product page on dualcube.com.
- `custom-lms-development.html`, `ai-learning-platform.html`, `lms-branding-ui-design.html`, `theme-development-for-moodle.html`, `plugin-development-for-moodle.html`, `lms-migration-upgrades.html`, `payment-gateway-integration.html`, `commerce-integrations.html`, `api-development-integrations.html`, `technical-consulting.html`: the service pages, from the owner's templates. They link `assets/css/brand.css`, `educube.css`, `pages.css`, `payment.css` (the service page hero, quote planner and graphics) and `site-chrome.css`, plus `assets/js/educube.js`; each page's quote planner script is inline.
- `education.html`, `coaching-centres.html`, `corporate-training.html`, `healthcare.html`, `government.html`, `nonprofits.html`: the Who it's for pages (single files, inline CSS). Every page's Coaching centres link (menus and footer) opens `coaching-centres.html`.
- `about-us.html`, `support.html`, `contact-us.html`: the company pages, from the owner's templates. About us and Support link `assets/css/brand.css`, `educube.css`, `pages.css`, their own `about.css` or `support.css`, and `site-chrome.css`, plus `assets/js/educube.js`. Contact us links `brand.css` and `site-chrome.css`, with its page styles inline. The support request form and the contact form are front-end only: connect them to your form handler before going live.
- `get-a-quote.html`: the Get a quote page (single file, inline CSS), from the owner's design. Every page's Get a quote links open it. The quote planners on the service pages carry their choices over (`get-a-quote.html?service=...`), shown at the top of the brief with a link back to change them. The form is front-end only: on submit it shows a summary on the page and sends nothing. To connect it, add `data-endpoint="<your form handler URL>"` to `<form id="quote">`; the page then posts the brief there.
- `solutions.html`, `faqs.html`, `service-rates.html`, `blog.html`, `moowoodle-pro-changelog.html`, `moodle-stripe-payment-pro-changelog.html`, `terms-and-condition.html`, `support-policy.html`, `privacy-policy.html`, `refund-policy.html`, `refund-request.html`, `not-found.html`: the pages from the dualcube.com sitemap that were missing here. They are text rebuilds of the live pages in the site template, sharing `assets/css/text-pages.css`. The forms on `refund-request.html` and `faqs.html` use `text-form.css`. `solutions.html` and `service-rates.html` were rebuilt on 2026-12-28 (the first text rebuild had lost their card titles); the service rates form is left out and its links go to get-a-quote, support or contact. `blog.html` lists the 15 posts of that day, each linked to dualcube.com, with small pictures in `assets/blog/`; in WordPress the list is the theme's Blog Archive block (`posts` in `site.config.ts`). The refund request form and the question form on the FAQs page are front-end only here; on dualcube.com they are VuloForm forms 4 and 5 (`theme.forms` in `site.config.ts` holds the number of every form).
- `privacy-policy.html`, `support-policy.html`, `terms-and-condition.html`: redesigned 2026-12-28 with the live text unchanged. Tabs between the three, a card with the key facts from the text, a contents list that follows the reader. They also link `assets/css/policy.css` and `assets/js/policy.js` (classes `po-*`). The refund policy still has the older layout.
- The Products menu (desktop and phone) on every page above lists all the Moodle products: MooWoodle Pro, Stripe Payment Pro, LearnCommerce Pro, Stripe Payment Gateway, PayPal Payment Gateway and the free plugins.

## Files
- `assets/img/logo/logo.png`: the logo (one colour, 2560 × 515, transparent background)
- `assets/css/brand.css`: theme colours (`--dc-*`) and the font
- `assets/fonts/`: Nunito Sans, self-hosted (variable weight 200–1000, normal and italic)

## Theme colours
| Name | Colour | Use |
|---|---|---|
| Primary | `#ff6c30` | brand orange: buttons, links, accents |
| Secondary | `#045cb4` | blue |
| Heading | `#0f172a` | headings |
| Text | `#364151` | body text |
| Cream | `rgba(250, 244, 230, 0.58)` | soft section background |
| White | `#ffffff` | |
| Line | `rgba(15, 23, 42, 0.17)` | borders |
| Dark | `#070614` | dark sections |
| Black | `#111111` | |

## Font
**Nunito Sans** for headings and body text.

The homepage (`index.html`) uses **Nunito Sans** throughout. Its look is formal, for teachers, professors and senior officials: navy as the lead colour, with DualCube orange as a fine accent only.
