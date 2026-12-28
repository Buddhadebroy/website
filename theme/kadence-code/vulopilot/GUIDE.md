# VuloPilot: install guide

Built 2026-12-21 06:56 UTC. The page code is in this folder (`theme/kadence-code/vulopilot/`):

| What | File |
|---|---|
| Theme zip (shared by every brand) | `theme/astra-child.zip` |
| Mega menu code | `mega-menus/<name>.html` |
| **Import file: settings + every page** | `vulopilot-import.json.gz` |
| Page code, one file per page (the import already has it) | `<page>.html` |
| Images for the Media Library (149) | `images/` |

Do the steps in this order.

## 1. Upload the images
The theme holds no images. Media → **Add New** → drag in every file of `images/` (149 files) and keep their names. The page code links to them by name, and the theme finds them wherever WordPress stores them. Do this first, so the pages show their images as soon as you paste them.

SVG files upload only for administrators (the theme allows them for you).

## 2. Upload the theme
1. Plugins → Add New: install and activate **Kadence Blocks**.
2. Appearance → Themes → Add New: install **Astra** (the parent theme, do not activate it).
3. Appearance → Themes → Add New → Upload Theme → `astra-child.zip` → Install → **Activate** (if **Astra Child** is already installed, choose **Replace current with uploaded**; the brand chosen in the older *Universal Astra Child* theme is kept).
4. Appearance → Customize → **Website Brand** → **VuloPilot** → Publish. Only VuloPilot's CSS/JS, header and footer load; the VuloPilot Graphic and Icon blocks are available for every brand.


## 3. Import the website
Appearance → **Customize** → **Website Brand** → **Import website settings** → choose `vulopilot-import.json.gz` → **Import**. The Customizer reloads with VuloPilot selected. The theme holds no website settings: this file brings them (which CSS and JS each page loads, header, menu, mega menus, colours, fonts, buttons, drawings, shared sections), and the header, menu, mega menus, footer and shared sections are created on that reload. Tick **Also create or update the pages** to create every page with its Kadence code too (pages with the same slug are replaced; otherwise paste the page files as below). Import again after every update.

The mega menu and menu steps below are only needed if you build them by hand instead.

The import fills in the header for you: logo, top bar, buttons, colours and heights (Appearance → Customize → Header Builder), and creates the footer. Change them there any time.

**Popups** are in Appearance → **Popups** (after Mega Menus): build one with blocks and choose in **Popup settings** which pages show it, when it opens (the visitor is about to leave, a button with the popup's link, after some seconds) and when it comes back after closing (every visit, after 24 hours, never).

The theme creates **Free consultation** there once: every page, opens when the visitor is about to leave and from any link `#consult`, comes back after 24 hours. Change or bin it as you like; it is not created again. Its form is the block **VuloPilot Graphic** → `consult`, and it emails the address in Settings → General.

**Fonts** come from Appearance → Customize → Global → **Typography** (body font and heading font). The theme sets them to the site's fonts once; Astra loads them and serves them from your own site. Change the font there and every page follows. The theme holds no font files.

It also creates **3 shared sections** as synced patterns: sections that are the same on several pages. Edit one in Appearance → **Patterns** and every page that uses it changes. The page code already uses them, so there is nothing to paste for these.

| Pattern | Used on |
|---|---|
| **VuloPilot: Kb row layout id2096 5d7d71 03 section** | About Us, VuloPilot Blog, Changelog, AI Search Optimization Checklist, Core Web Vitals Checklist, WordPress SEO Checklist, Website Audit Checklist, Website Health Checklist, Free WordPress Checklists, VuloPilot vs Ahrefs (2026), VuloPilot vs AI SEO Tools, VuloPilot vs AIOSEO, VuloPilot vs Google Lighthouse (2026), VuloPilot vs Google Search Console, VuloPilot vs Jetpack (2026), VuloPilot vs Manual SEO Audits (2026), VuloPilot vs PageSpeed Insights (2026), VuloPilot vs Rank Math (2026), VuloPilot vs Screaming Frog (2026), VuloPilot vs Semrush (2026), VuloPilot vs SEO Plugins (2026), VuloPilot vs SEO tools, VuloPilot vs SEOPress (2026), VuloPilot vs Surfer SEO (2026), VuloPilot vs The SEO Framework (2026), VuloPilot vs Wordfence (2026), VuloPilot vs WP Rocket (2026), VuloPilot vs Yoast SEO (2026), Contact VuloPilot, AI Search Optimization for WordPress, AI Visibility for WordPress, Scheduled WordPress Site Scans & Email Reports, WordPress AI Content Writer & Content Audit Plugin, WordPress Speed Test & Core Web Vitals Plugin, WordPress SEO Audit & Search Visibility Plugin, WordPress Security Scan & Login Protection Plugin, WordPress Site Health Check & Backup Plugin, WooCommerce Store Audit Plugin, VuloPilot Features, WordPress SEO Audit Tool for Agencies, All-in-One WordPress Plugin for Small Business, WordPress SEO & AI Visibility Tool for Marketers, WordPress Plugin for Non-Technical Owners, Find What Is Hurting Your WooCommerce Sales, Who VuloPilot Is For, Answer Engine Optimization (AEO), AI Search Optimization for WordPress, Content Optimization, Core Web Vitals for WordPress, Generative Engine Optimization (GEO), Technical SEO for WordPress, How to Audit a WordPress Website, WordPress Website Health Check, WordPress Performance Optimization, How to Secure a WordPress Website, WooCommerce SEO, WordPress SEO Basics, WordPress SEO & AI Search Guides, Why Did My Website Traffic Drop? Find the Cause, Too Much Manual WordPress Work? Automate It, Not Showing Up in ChatGPT or AI Search? 8 Fixes, WordPress Site Not Showing on Google? 7 Causes & Fixes, WordPress Pages Not Indexed? How to Fix It, Failing Core Web Vitals in WordPress? How to Fix Them, Why Is My WordPress Site Not Ranking? 10 Fixes, Why Is My WooCommerce Store Slow? Causes & Fixes, WordPress Site Health Issues, Common WordPress Security Issues and How to Fix Them, Why Is My WordPress Site So Slow? Causes & Fixes, Common WordPress Problems and How to Fix Them, AI Search Optimization Tool for WordPress, AEO Tool for WordPress, Core Web Vitals Plugin for WordPress, GEO Tool for WordPress, Free WordPress SEO Audit Tool, WordPress Website Audit Tool, Automate WordPress Maintenance, WordPress Site Health Monitoring & Backups, WordPress Performance Plugin, WooCommerce SEO Audit, WordPress Site Health Monitoring & Backups, WordPress SEO Tool, Fix Common WordPress Website Problems, Automate WordPress Website Management, Fix WordPress SEO Problems in the Right Order, Improve AI Visibility, Improve Search Visibility on Google & Bing, Speed Up WordPress Quickly, First Steps to Improve WordPress Security, Monitor WordPress Site Health Automatically, Optimize Website Content in WordPress, Optimize Your WooCommerce Store, Improve Your WordPress Website |
| **VuloPilot: Wp block paragraph section** | Answer Engine Optimization (AEO), AI Search Optimization for WordPress, Content Optimization, Core Web Vitals for WordPress, Generative Engine Optimization (GEO), Technical SEO for WordPress, WordPress Performance Optimization, How to Secure a WordPress Website, WooCommerce SEO, WordPress SEO Basics, WordPress SEO & AI Search Guides, VuloPilot Pricing, Refund Policy, Support policy, Terms and Conditions |
| **VuloPilot: Blog post end** | wordpress-website-optimization-complete-guide-for-2027 |

## 4. Settings
1. Settings → Permalinks → **Post name** → Save Changes.

## 5. Mega menus
For each row: Appearance → **Mega Menus** → Add New → type the **title** exactly as shown (the title picks the panel's style) → ⋮ menu (top right) → **Code editor** → paste the whole file → **Exit code editor** → **Publish**.

| # | Title | File |
|---|---|---|
| 1 | **Product** | `mega-menus/product.html` |
| 2 | **Solutions** | `mega-menus/solutions.html` |
| 3 | **Compare** | `mega-menus/compare.html` |
| 4 | **Learn** | `mega-menus/learn.html` |

## 6. Menu
1. Appearance → Menus → **create a new menu** → name: **VuloPilot Menu** → Create Menu.
2. Add the items below as **Custom Links** (URL + Link Text), in this order. Drag sub items under their parent (slightly to the right).
3. Items with a mega menu: open the item (click its arrow) → **Mega menu** → choose it. Their URL is `#`.
4. Menu Settings → Display location: tick **Primary Menu** and **Mobile Menu** → **Save Menu**.

| # | Link Text | URL | Sub item of | Mega menu |
|---|---|---|---|---|
| 1 | **Product** | `#` | – | Product |
| 2 | Search Visibility | `/features/search-visibility/` | Product | – |
| 3 | AI Search | `/features/ai-search/` | Product | – |
| 4 | Website Health | `/features/website-health/` | Product | – |
| 5 | Performance | `/features/performance/` | Product | – |
| 6 | Security | `/features/security/` | Product | – |
| 7 | Content | `/features/content/` | Product | – |
| 8 | WooCommerce | `/features/woocommerce/` | Product | – |
| 9 | Automation | `/features/automation/` | Product | – |
| 10 | All features | `/features/` | Product | – |
| 11 | See how it works | `/how-it-works/` | Product | – |
| 12 | Compare plans | `/pricing/` | Product | – |
| 13 | **Solutions** | `#` | – | Solutions |
| 14 | WordPress SEO | `/solutions/wordpress-seo/` | Solutions | – |
| 15 | SEO Audit | `/solutions/seo-audit/` | Solutions | – |
| 16 | Website Audit | `/solutions/website-audit/` | Solutions | – |
| 17 | AI Search Optimization | `/solutions/ai-search-optimization/` | Solutions | – |
| 18 | Generative Engine Optimization | `/solutions/generative-engine-optimization/` | Solutions | – |
| 19 | Answer Engine Optimization | `/solutions/answer-engine-optimization/` | Solutions | – |
| 20 | Website Performance | `/solutions/website-performance/` | Solutions | – |
| 21 | Core Web Vitals | `/solutions/core-web-vitals/` | Solutions | – |
| 22 | WordPress Security | `/solutions/wordpress-security/` | Solutions | – |
| 23 | Website Health | `/solutions/website-health/` | Solutions | – |
| 24 | WooCommerce SEO | `/solutions/woocommerce-seo/` | Solutions | – |
| 25 | Website Automation | `/solutions/website-automation/` | Solutions | – |
| 26 | All solutions | `/solutions/` | Solutions | – |
| 27 | Not sure? Compare plans | `/pricing/` | Solutions | – |
| 28 | Website Owners | `/for/website-owners/` | Solutions | – |
| 29 | Businesses | `/for/businesses/` | Solutions | – |
| 30 | Marketers | `/for/marketers/` | Solutions | – |
| 31 | Agencies | `/for/agencies/` | Solutions | – |
| 32 | WooCommerce Stores | `/for/woocommerce-stores/` | Solutions | – |
| 33 | All roles | `/for/` | Solutions | – |
| 34 | Fix SEO Problems | `/use-cases/fix-seo-problems/` | Solutions | – |
| 35 | Improve AI Visibility | `/use-cases/improve-ai-visibility/` | Solutions | – |
| 36 | Improve Search Visibility | `/use-cases/improve-search-visibility/` | Solutions | – |
| 37 | Improve Website Performance | `/use-cases/improve-website-performance/` | Solutions | – |
| 38 | Monitor Website Health | `/use-cases/monitor-website-health/` | Solutions | – |
| 39 | Improve Website Security | `/use-cases/improve-website-security/` | Solutions | – |
| 40 | Optimize Website Content | `/use-cases/optimize-website-content/` | Solutions | – |
| 41 | Optimize WooCommerce | `/use-cases/optimize-woocommerce/` | Solutions | – |
| 42 | Automate Website Management | `/use-cases/automate-website-management/` | Solutions | – |
| 43 | All use cases | `/use-cases/` | Solutions | – |
| 44 | Not Showing on Google | `/problems/not-showing-on-google/` | Solutions | – |
| 45 | Website Too Slow | `/problems/website-too-slow/` | Solutions | – |
| 46 | Not Appearing in AI Search | `/problems/not-appearing-in-ai-search/` | Solutions | – |
| 47 | Pages Not Indexed | `/problems/pages-not-indexed/` | Solutions | – |
| 48 | Poor Core Web Vitals | `/problems/poor-core-web-vitals/` | Solutions | – |
| 49 | Low Search Traffic | `/problems/low-search-traffic/` | Solutions | – |
| 50 | Poor Search Rankings | `/problems/poor-search-rankings/` | Solutions | – |
| 51 | Website Security Issues | `/problems/website-security-issues/` | Solutions | – |
| 52 | Website Health Issues | `/problems/website-health-issues/` | Solutions | – |
| 53 | Slow WooCommerce Store | `/problems/slow-woocommerce-store/` | Solutions | – |
| 54 | Too Much Manual Website Work | `/problems/manual-website-management/` | Solutions | – |
| 55 | All problems | `/problems/` | Solutions | – |
| 56 | See plans | `/#pricing` | Solutions | – |
| 57 | **Compare** | `#` | – | Compare |
| 58 | vs Yoast SEO | `/compare/vulopilot-vs-yoast-seo/` | Compare | – |
| 59 | vs Rank Math | `/compare/vulopilot-vs-rank-math/` | Compare | – |
| 60 | vs All in One SEO | `/compare/vulopilot-vs-all-in-one-seo/` | Compare | – |
| 61 | vs SEOPress | `/compare/vulopilot-vs-seopress/` | Compare | – |
| 62 | vs The SEO Framework | `/compare/vulopilot-vs-the-seo-framework/` | Compare | – |
| 63 | All comparisons | `/compare/` | Compare | – |
| 64 | vs WP Rocket | `/compare/vulopilot-vs-wp-rocket/` | Compare | – |
| 65 | vs Wordfence | `/compare/vulopilot-vs-wordfence/` | Compare | – |
| 66 | vs Jetpack | `/compare/vulopilot-vs-jetpack/` | Compare | – |
| 67 | vs Screaming Frog | `/compare/vulopilot-vs-screaming-frog/` | Compare | – |
| 68 | vs Semrush | `/compare/vulopilot-vs-semrush/` | Compare | – |
| 69 | vs Ahrefs | `/compare/vulopilot-vs-ahrefs/` | Compare | – |
| 70 | vs Surfer SEO | `/compare/vulopilot-vs-surfer-seo/` | Compare | – |
| 71 | vs Google Search Console | `/compare/vulopilot-vs-google-search-console/` | Compare | – |
| 72 | vs PageSpeed Insights | `/compare/vulopilot-vs-pagespeed-insights/` | Compare | – |
| 73 | vs Google Lighthouse | `/compare/vulopilot-vs-google-lighthouse/` | Compare | – |
| 74 | vs Manual SEO audits | `/compare/vulopilot-vs-manual-seo-audits/` | Compare | – |
| 75 | vs SEO plugins | `/compare/vulopilot-vs-seo-plugins/` | Compare | – |
| 76 | vs SEO tools | `/compare/vulopilot-vs-seo-tools/` | Compare | – |
| 77 | vs AI SEO tools | `/compare/vulopilot-vs-ai-seo-tools/` | Compare | – |
| 78 | How it works | `/how-it-works/` | Compare | – |
| 79 | **Learn** | `#` | – | Learn |
| 80 | WordPress SEO | `/guides/wordpress-seo/` | Learn | – |
| 81 | Technical SEO | `/guides/technical-seo/` | Learn | – |
| 82 | AI Search | `/guides/ai-search/` | Learn | – |
| 83 | GEO: Generative Engine Optimization | `/guides/geo/` | Learn | – |
| 84 | AEO: Answer Engine Optimization | `/guides/aeo/` | Learn | – |
| 85 | Website Audit | `/guides/website-audit/` | Learn | – |
| 86 | Website Performance | `/guides/website-performance/` | Learn | – |
| 87 | Core Web Vitals | `/guides/core-web-vitals/` | Learn | – |
| 88 | Website Security | `/guides/website-security/` | Learn | – |
| 89 | Website Health | `/guides/website-health/` | Learn | – |
| 90 | Content Optimization | `/guides/content-optimization/` | Learn | – |
| 91 | WooCommerce SEO | `/guides/woocommerce-seo/` | Learn | – |
| 92 | All guides | `/guides/` | Learn | – |
| 93 | Install and first scan | `/docs/` | Learn | – |
| 94 | SEO Checklist | `/checklist/seo-checklist/` | Learn | – |
| 95 | Website Audit Checklist | `/checklist/website-audit-checklist/` | Learn | – |
| 96 | Core Web Vitals Checklist | `/checklist/core-web-vitals-checklist/` | Learn | – |
| 97 | AI Search Optimization Checklist | `/checklist/ai-search-optimization-checklist/` | Learn | – |
| 98 | Website Health Checklist | `/checklist/website-health-checklist/` | Learn | – |
| 99 | All checklists | `/checklist/` | Learn | – |
| 100 | Blog | `/blog/` | Learn | – |
| 101 | About us | `/about/` | Learn | – |
| 102 | Brand | `/brand/` | Learn | – |
| 103 | How it works | `/how-it-works/` | Learn | – |
| 104 | **Pricing** | `/pricing/` | – | – |

On a computer a mega menu item opens its panel; on phones it opens its sub items, which is why they are in the menu too.

## 7. Blog posts
Blog posts are not pages: the theme gives every post the blog post design (hero with category, date, reading time and author; a table of contents made from the post's H2 headings; related posts; the **VuloPilot: Blog post end** pattern). Its CSS is the brand's `css/single.css`, its JS `js/single.js`, loaded only on blog posts.

For each row: Posts → Add New → **title** → ⋮ menu → **Code editor** → paste the file (the article only) → set the **category**, an **excerpt** (shown under the title) and a featured image (shown in related posts) → **Publish**.

| Post | Category | Code |
|---|---|---|
| AI Search Optimization: GEO, AEO & AI Visibility in 2027 |  | `posts/ai-seo-the-complete-guide-to-ai-search-optimization-geo-aeo-in-2027.html` |
| Free Website Audit: Check Your SEO in 10 Minutes (2027) |  | `posts/how-to-check-your-website-seo-for-free-a-10-minute-audit-guide.html` |
| WordPress SEO Guide: Complete Search Visibility Guide |  | `posts/wordpress-seo-the-complete-guide-to-improving-search-visibility-in-2027.html` |
| WordPress Website Optimization: Complete Guide for 2027 | VuloPilot |  | `posts/wordpress-website-optimization-complete-guide-for-2027.html` |

## 8. Forms (VuloForm)
Every form is a **VuloForm** form: no other form plugin and no form CSS of the website. The form's box and text are Kadence blocks; its fields are one **VuloForm** block. Install and activate the VuloForm plugin, build each form in VuloForm (fields as on the website), then select the VuloForm block → sidebar → choose the form. The form design is the theme's `assets/vuloform/vuloform.css`, section **vulopilot** (loaded only when VuloForm is active; it will move into the VuloForm plugin as its form design templates).

| Where | VuloForm blocks |
|---|---|
| Contact VuloPilot | 1 |
| VuloPilot Refund Request | 1 |

## 9. Pages, one by one
For each row: Pages → Add New → **title** and **slug** from the table (slug: Page settings → URL) → ⋮ menu → **Code editor** → paste the whole file → **Exit code editor** → **Publish**.

**Graphics and animations are already inside the code.** Each graphic is a *VuloPilot Graphic* block in its section, and the animations come from the theme's CSS and JS, so there is nothing to add by hand. The section lists at the end only show where each one is.

When the pages are in: Settings → Reading → *Your homepage displays*: **A static page** → Homepage: **VuloPilot – AI-Powered WordPress Website Optimization** → Save.

| # | Page title | Slug | File | Sections | Graphics |
|---|---|---|---|---|---|
| 1 | VuloPilot – AI-Powered WordPress Website Optimization | `home` (home) | `home.html` | 17 | 11 |
| 2 | About Us | `about` | `about.html` | 9 | 1 |
| 3 | VuloPilot Blog | `blog` | `blog.html` | 5 | 1 |
| 4 | VuloPilot Brand Guidelines, Logo & Brand Assets | `brand` | `brand.html` | 3 | 0 |
| 5 | Changelog | `changelog` | `changelog.html` | 4 | 2 |
| 6 | AI Search Optimization Checklist | `checklist/ai-search-optimization-checklist` | `checklist-ai-search-optimization-checklist.html` | 3 | 2 |
| 7 | Core Web Vitals Checklist | `checklist/core-web-vitals-checklist` | `checklist-core-web-vitals-checklist.html` | 3 | 2 |
| 8 | WordPress SEO Checklist | `checklist/seo-checklist` | `checklist-seo-checklist.html` | 3 | 2 |
| 9 | Website Audit Checklist | `checklist/website-audit-checklist` | `checklist-website-audit-checklist.html` | 3 | 2 |
| 10 | Website Health Checklist | `checklist/website-health-checklist` | `checklist-website-health-checklist.html` | 3 | 2 |
| 11 | Free WordPress Checklists | `checklist` | `checklist.html` | 8 | 1 |
| 12 | VuloPilot vs Ahrefs (2026) | `compare/vulopilot-vs-ahrefs` | `compare-vulopilot-vs-ahrefs.html` | 7 | 1 |
| 13 | VuloPilot vs AI SEO Tools | `compare/vulopilot-vs-ai-seo-tools` | `compare-vulopilot-vs-ai-seo-tools.html` | 7 | 1 |
| 14 | VuloPilot vs AIOSEO | `compare/vulopilot-vs-all-in-one-seo` | `compare-vulopilot-vs-all-in-one-seo.html` | 10 | 1 |
| 15 | VuloPilot vs Google Lighthouse (2026) | `compare/vulopilot-vs-google-lighthouse` | `compare-vulopilot-vs-google-lighthouse.html` | 7 | 1 |
| 16 | VuloPilot vs Google Search Console | `compare/vulopilot-vs-google-search-console` | `compare-vulopilot-vs-google-search-console.html` | 7 | 1 |
| 17 | VuloPilot vs Jetpack (2026) | `compare/vulopilot-vs-jetpack` | `compare-vulopilot-vs-jetpack.html` | 7 | 1 |
| 18 | VuloPilot vs Manual SEO Audits (2026) | `compare/vulopilot-vs-manual-seo-audits` | `compare-vulopilot-vs-manual-seo-audits.html` | 7 | 1 |
| 19 | VuloPilot vs PageSpeed Insights (2026) | `compare/vulopilot-vs-pagespeed-insights` | `compare-vulopilot-vs-pagespeed-insights.html` | 7 | 1 |
| 20 | VuloPilot vs Rank Math (2026) | `compare/vulopilot-vs-rank-math` | `compare-vulopilot-vs-rank-math.html` | 10 | 1 |
| 21 | VuloPilot vs Screaming Frog (2026) | `compare/vulopilot-vs-screaming-frog` | `compare-vulopilot-vs-screaming-frog.html` | 7 | 1 |
| 22 | VuloPilot vs Semrush (2026) | `compare/vulopilot-vs-semrush` | `compare-vulopilot-vs-semrush.html` | 7 | 1 |
| 23 | VuloPilot vs SEO Plugins (2026) | `compare/vulopilot-vs-seo-plugins` | `compare-vulopilot-vs-seo-plugins.html` | 7 | 1 |
| 24 | VuloPilot vs SEO tools | `compare/vulopilot-vs-seo-tools` | `compare-vulopilot-vs-seo-tools.html` | 7 | 1 |
| 25 | VuloPilot vs SEOPress (2026) | `compare/vulopilot-vs-seopress` | `compare-vulopilot-vs-seopress.html` | 10 | 1 |
| 26 | VuloPilot vs Surfer SEO (2026) | `compare/vulopilot-vs-surfer-seo` | `compare-vulopilot-vs-surfer-seo.html` | 7 | 1 |
| 27 | VuloPilot vs The SEO Framework (2026) | `compare/vulopilot-vs-the-seo-framework` | `compare-vulopilot-vs-the-seo-framework.html` | 10 | 1 |
| 28 | VuloPilot vs Wordfence (2026) | `compare/vulopilot-vs-wordfence` | `compare-vulopilot-vs-wordfence.html` | 7 | 1 |
| 29 | VuloPilot vs WP Rocket (2026) | `compare/vulopilot-vs-wp-rocket` | `compare-vulopilot-vs-wp-rocket.html` | 7 | 1 |
| 30 | VuloPilot vs Yoast SEO (2026) | `compare/vulopilot-vs-yoast-seo` | `compare-vulopilot-vs-yoast-seo.html` | 10 | 1 |
| 31 | VuloPilot vs Yoast, Rank Math, Semrush & More | `compare` | `compare.html` | 7 | 0 |
| 32 | Contact VuloPilot | `contact-us` | `contact-us.html` | 5 | 1 |
| 33 | AI Search Optimization for WordPress | `features/ai-search` | `features-ai-search.html` | 12 | 5 |
| 34 | AI Visibility for WordPress | `features/ai-visibility` | `features-ai-visibility.html` | 8 | 4 |
| 35 | Scheduled WordPress Site Scans & Email Reports | `features/automation` | `features-automation.html` | 12 | 5 |
| 36 | WordPress AI Content Writer & Content Audit Plugin | `features/content` | `features-content.html` | 12 | 5 |
| 37 | WordPress Speed Test & Core Web Vitals Plugin | `features/performance` | `features-performance.html` | 12 | 5 |
| 38 | WordPress SEO Audit & Search Visibility Plugin | `features/search-visibility` | `features-search-visibility.html` | 12 | 5 |
| 39 | WordPress Security Scan & Login Protection Plugin | `features/security` | `features-security.html` | 12 | 5 |
| 40 | WordPress Site Health Check & Backup Plugin | `features/website-health` | `features-website-health.html` | 12 | 5 |
| 41 | WooCommerce Store Audit Plugin | `features/woocommerce` | `features-woocommerce.html` | 12 | 5 |
| 42 | VuloPilot Features | `features` | `features.html` | 7 | 2 |
| 43 | WordPress SEO Audit Tool for Agencies | `for/agencies` | `for-agencies.html` | 12 | 5 |
| 44 | All-in-One WordPress Plugin for Small Business | `for/businesses` | `for-businesses.html` | 12 | 5 |
| 45 | WordPress SEO & AI Visibility Tool for Marketers | `for/marketers` | `for-marketers.html` | 12 | 5 |
| 46 | WordPress Plugin for Non-Technical Owners | `for/website-owners` | `for-website-owners.html` | 12 | 5 |
| 47 | Find What Is Hurting Your WooCommerce Sales | `for/woocommerce-stores` | `for-woocommerce-stores.html` | 12 | 5 |
| 48 | Who VuloPilot Is For | `for` | `for.html` | 5 | 2 |
| 49 | Answer Engine Optimization (AEO) | `guides/aeo` | `guides-aeo.html` | 5 | 1 |
| 50 | AI Search Optimization for WordPress | `guides/ai-search` | `guides-ai-search.html` | 5 | 1 |
| 51 | Content Optimization | `guides/content-optimization` | `guides-content-optimization.html` | 5 | 1 |
| 52 | Core Web Vitals for WordPress | `guides/core-web-vitals` | `guides-core-web-vitals.html` | 5 | 1 |
| 53 | Generative Engine Optimization (GEO) | `guides/geo` | `guides-geo.html` | 5 | 1 |
| 54 | Technical SEO for WordPress | `guides/technical-seo` | `guides-technical-seo.html` | 5 | 1 |
| 55 | How to Audit a WordPress Website | `guides/website-audit` | `guides-website-audit.html` | 4 | 1 |
| 56 | WordPress Website Health Check | `guides/website-health` | `guides-website-health.html` | 4 | 1 |
| 57 | WordPress Performance Optimization | `guides/website-performance` | `guides-website-performance.html` | 5 | 1 |
| 58 | How to Secure a WordPress Website | `guides/website-security` | `guides-website-security.html` | 5 | 1 |
| 59 | WooCommerce SEO | `guides/woocommerce-seo` | `guides-woocommerce-seo.html` | 5 | 1 |
| 60 | WordPres SEO | `guides/wordpres-seo` | `guides-wordpres-seo.html` | 0 | 0 |
| 61 | WordPress SEO Basics | `guides/wordpress-seo` | `guides-wordpress-seo.html` | 5 | 1 |
| 62 | WordPress SEO & AI Search Guides | `guides` | `guides.html` | 9 | 1 |
| 63 | How VuloPilot Works | `how-it-works` | `how-it-works.html` | 6 | 1 |
| 64 | VuloPilot Pricing | `pricing` | `pricing.html` | 9 | 1 |
| 65 | VuloPilot Privacy Policy and Data Protection | `privacy` | `privacy.html` | 173 | 0 |
| 66 | Why Did My Website Traffic Drop? Find the Cause | `problems/low-search-traffic` | `problems-low-search-traffic.html` | 13 | 5 |
| 67 | Too Much Manual WordPress Work? Automate It | `problems/manual-website-management` | `problems-manual-website-management.html` | 13 | 5 |
| 68 | Not Showing Up in ChatGPT or AI Search? 8 Fixes | `problems/not-appearing-in-ai-search` | `problems-not-appearing-in-ai-search.html` | 13 | 5 |
| 69 | WordPress Site Not Showing on Google? 7 Causes & Fixes | `problems/not-showing-on-google` | `problems-not-showing-on-google.html` | 13 | 5 |
| 70 | WordPress Pages Not Indexed? How to Fix It | `problems/pages-not-indexed` | `problems-pages-not-indexed.html` | 13 | 5 |
| 71 | Failing Core Web Vitals in WordPress? How to Fix Them | `problems/poor-core-web-vitals` | `problems-poor-core-web-vitals.html` | 13 | 5 |
| 72 | Why Is My WordPress Site Not Ranking? 10 Fixes | `problems/poor-search-rankings` | `problems-poor-search-rankings.html` | 13 | 5 |
| 73 | Why Is My WooCommerce Store Slow? Causes & Fixes | `problems/slow-woocommerce-store` | `problems-slow-woocommerce-store.html` | 13 | 5 |
| 74 | WordPress Site Health Issues | `problems/website-health-issues` | `problems-website-health-issues.html` | 13 | 5 |
| 75 | Common WordPress Security Issues and How to Fix Them | `problems/website-security-issues` | `problems-website-security-issues.html` | 13 | 5 |
| 76 | Why Is My WordPress Site So Slow? Causes & Fixes | `problems/website-too-slow` | `problems-website-too-slow.html` | 13 | 5 |
| 77 | Common WordPress Problems and How to Fix Them | `problems` | `problems.html` | 5 | 2 |
| 78 | Refund Policy | `refund-policy` | `refund-policy.html` | 38 | 0 |
| 79 | VuloPilot Refund Request | `refund-request` | `refund-request.html` | 2 | 0 |
| 80 | AI Search Optimization Tool for WordPress | `solutions/ai-search-optimization` | `solutions-ai-search-optimization.html` | 14 | 5 |
| 81 | AEO Tool for WordPress | `solutions/answer-engine-optimization` | `solutions-answer-engine-optimization.html` | 14 | 5 |
| 82 | Core Web Vitals Plugin for WordPress | `solutions/core-web-vitals` | `solutions-core-web-vitals.html` | 14 | 5 |
| 83 | GEO Tool for WordPress | `solutions/generative-engine-optimization` | `solutions-generative-engine-optimization.html` | 14 | 5 |
| 84 | Free WordPress SEO Audit Tool | `solutions/seo-audit` | `solutions-seo-audit.html` | 14 | 5 |
| 85 | WordPress Website Audit Tool | `solutions/website-audit` | `solutions-website-audit.html` | 14 | 5 |
| 86 | Automate WordPress Maintenance | `solutions/website-automation` | `solutions-website-automation.html` | 14 | 5 |
| 87 | WordPress Site Health Monitoring & Backups | `solutions/website-health` | `solutions-website-health.html` | 14 | 5 |
| 88 | WordPress Performance Plugin | `solutions/website-performance` | `solutions-website-performance.html` | 14 | 5 |
| 89 | WooCommerce SEO Audit | `solutions/woocommerce-seo` | `solutions-woocommerce-seo.html` | 14 | 5 |
| 90 | WordPress Site Health Monitoring & Backups | `solutions/wordpress-security` | `solutions-wordpress-security.html` | 14 | 5 |
| 91 | WordPress SEO Tool | `solutions/wordpress-seo` | `solutions-wordpress-seo.html` | 14 | 5 |
| 92 | Fix Common WordPress Website Problems | `solutions` | `solutions.html` | 5 | 2 |
| 93 | Support policy | `support-policy` | `support-policy.html` | 86 | 0 |
| 94 | Terms and Conditions | `terms-condition` | `terms-condition.html` | 54 | 0 |
| 95 | Automate WordPress Website Management | `use-cases/automate-website-management` | `use-cases-automate-website-management.html` | 13 | 5 |
| 96 | Fix WordPress SEO Problems in the Right Order | `use-cases/fix-seo-problems` | `use-cases-fix-seo-problems.html` | 13 | 5 |
| 97 | Improve AI Visibility | `use-cases/improve-ai-visibility` | `use-cases-improve-ai-visibility.html` | 13 | 5 |
| 98 | Improve Search Visibility on Google & Bing | `use-cases/improve-search-visibility` | `use-cases-improve-search-visibility.html` | 13 | 5 |
| 99 | Speed Up WordPress Quickly | `use-cases/improve-website-performance` | `use-cases-improve-website-performance.html` | 13 | 5 |
| 100 | First Steps to Improve WordPress Security | `use-cases/improve-website-security` | `use-cases-improve-website-security.html` | 13 | 5 |
| 101 | Monitor WordPress Site Health Automatically | `use-cases/monitor-website-health` | `use-cases-monitor-website-health.html` | 13 | 5 |
| 102 | Optimize Website Content in WordPress | `use-cases/optimize-website-content` | `use-cases-optimize-website-content.html` | 13 | 5 |
| 103 | Optimize Your WooCommerce Store | `use-cases/optimize-woocommerce` | `use-cases-optimize-woocommerce.html` | 13 | 5 |
| 104 | Improve Your WordPress Website | `use-cases` | `use-cases.html` | 5 | 2 |

## 10. Sections of every page (for reference)
In the order they appear. *Graphic* = the graphic block in that section (pick another one in its block sidebar). *Animated* = moves on its own or when scrolled into view.

### VuloPilot – AI-Powered WordPress Website Optimization (`home`)
Page script: 2 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Stop collecting warnings. Your website should improve itself. stay sec | `relative overflow-hidden px-5 pb-20 pt-32` | `home-1` | – |
| 2 | Your website keeps changing. Are you keeping up? | `relative px-5 py-16` | `home-2` | – |
| 3 | Every problem deserves a next step. | `px-5 py-16` | – | – |
| 4 | “What’s wrong?” becomes “We’ve got this.” | `px-5 py-16` | `home-3` | – |
| 5 | Set up VuloPilot. It keeps working. | `px-5 py-16` | `home-4` | – |
| 6 | People now ask AI, not just Google. Be the answer. | `px-5 py-16` | `home-5`, `home-6`, `home-7` | – |
| 7 | Finally, see what’s really happening. | `px-5 py-16` | `home-8` | – |
| 8 | Inside your WordPress dashboard. | `relative overflow-hidden px-5 py-16` | `home-9` | – |
| 9 | Eleven areas. One plugin. | `px-5 py-16` | – | – |
| 10 | One plugin where you might need five. | `px-5 py-16` | `home-10` | – |
| 11 | Start with insight. Upgrade to action. | `px-5 py-16` | – | – |
| 12 | Fresh ideas for a better website. | `px-5 py-16` | `home-11` | – |
| 13 | What is VuloPilot? | `px-5 py-10` | – | – |
| 14 | VuloPilot: frequently asked questions | `px-5 py-10` | – | – |
| 15 | Live in minutes. In control always. | `px-5 py-16` | – | – |
| 16 | Different roles. Different questions. One VuloPilot. | `px-5 py-14` | – | – |
| 17 | You have the questions. VuloPilot has the answers. | `px-5 pb-16 pt-6` | – | – |

### About Us (`about`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your website should get better on its own. | `kb-row-layout-id319_a461d0-21 background-effect` | – | – |
| 2 | What is VuloPilot? | `kb-row-layout-id319_e11423-11` | – | – |
| 3 | Too many tools, not enough answers | `kb-row-layout-id319_041164-1d` | – | – |
| 4 | Four principles | `kb-row-layout-id319_73383d-ae` | – | – |
| 5 | Where we stand on AI search tactics | `kb-row-layout-id319_bd5c65-2a` | – | – |
| 6 | What VuloPilot is not | `kb-row-layout-id319_ee9411-f2` | – | – |
| 7 | VuloPilot facts | `kb-row-layout-id319_55554d-6c` | – | – |
| 8 | About VuloPilot: frequently asked questions | `kb-row-layout-id319_5f1d97-ff` | – | – |
| 9 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot Blog (`blog`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Practical guides for a better website. | `kb-row-layout-id189_292fe0-6c background-effect` | – | – |
| 2 | Latest articles | `kb-row-layout-id189_9cdd04-b6` | – | – |
| 3 | Start here | `kb-row-layout-id189_a9e2de-e6` | – | – |
| 4 | Work through it step by step | `kb-row-layout-id189_40535b-cf` | – | – |
| 5 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot Brand Guidelines, Logo & Brand Assets (`brand`)

The same layout as MultiVendorX's `/brand-assets/` page, with VuloPilot's logo, colors, font and text.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Brand Assets (centred hero) | `background-effect` | – | yes |
| 2 | 01 Primary logo, 02 Icon, 03 Color palette, 04 Typography, 05 Meet VuloPilot, 06 Usage guidelines, Get our brand assets (all in one row, 816px wide) | – | – | yes |
| 3 | Brand asset questions (FAQ block) | – | – | yes |

Setup: the **Download Brand Assets** button links to `/wp-content/uploads/2026/12/vulopilot-brand-kit.zip`. Upload `CompanyAssets/VuloPilot/Brand Kit/vulopilot-brand-kit.zip` in Media → Add New; if WordPress gives it another address, put that address in the button.

Everything is made with Kadence settings (rows, sections, headings, icons, button) and Astra's global colors, so the page needs no CSS of its own. Only `vp-reveal` / `vp-stagger` (the fade on scroll) are added as classes. The horizontal boxes have no class on purpose: the theme removes Kadence's flex settings from sections with a class. Space around headings is set as padding, because VuloPilot's CSS sets heading margins to 0.

### Changelog (`changelog`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Every change to VuloPilot, in plain words. | `kb-row-layout-id350_d40a4a-a8 background-effect` | – | – |
| 2 | Version 1.0.2 | `kb-row-layout-id350_1ee9b7-67` | `changelog-1` | – |
| 3 | On the way, not shipped yet. | `kb-row-layout-id350_12938c-bb kt-row-has-bg` | – | – |
| 4 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### AI Search Optimization Checklist (`checklist/ai-search-optimization-checklist`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | AI Search Optimization Checklist | `kb-row-layout-id2314_3c5ad9-57 background-effect` | – | – |
| 2 | Work through it | `vp-scope vp-chk wp-block-vulopilot-checklist vp-post-2314-vp-scope` | `checklist-ai-search-optimization-checklist-1` | – |
| 3 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Core Web Vitals Checklist (`checklist/core-web-vitals-checklist`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Core Web Vitals Checklist | `kb-row-layout-id2253_343f22-f6 background-effect` | – | – |
| 2 | Work through it | `vp-scope vp-chk wp-block-vulopilot-checklist vp-post-2253-vp-scope` | `checklist-ai-search-optimization-checklist-1` | – |
| 3 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### WordPress SEO Checklist (`checklist/seo-checklist`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | SEO Checklist | `kb-row-layout-id2330_aa9ede-63 background-effect` | – | – |
| 2 | Work through it | `vp-scope vp-chk wp-block-vulopilot-checklist vp-post-2286-vp-scope` | `checklist-ai-search-optimization-checklist-1` | – |
| 3 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Website Audit Checklist (`checklist/website-audit-checklist`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Website Audit Checklist | `kb-row-layout-id2330_b33dd9-c6 background-effect` | – | – |
| 2 | Work through it | `vp-scope vp-chk wp-block-vulopilot-checklist vp-post-2311-vp-scope` | `checklist-ai-search-optimization-checklist-1` | – |
| 3 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Website Health Checklist (`checklist/website-health-checklist`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Website Health Checklist | `kb-row-layout-id2303_7e0d1c-f7 background-effect` | – | – |
| 2 | Work through it | `vp-scope vp-chk wp-block-vulopilot-checklist vp-post-2303-vp-scope` | `checklist-ai-search-optimization-checklist-1` | – |
| 3 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Free WordPress Checklists (`checklist`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Free checklists to work through. | `kb-row-layout-id2250_463efc-5a background-effect` | – | – |
| 2 | Which checklist should I start with? | `kadence-column2250_4ffd29-a6 vp-stagger` | – | – |
| 3 | Pick the checklist for the job | `kb-row-layout-id2250_3dd4d0-1f` | – | – |
| 4 | Short checks you can tick off, not essays to read. | `kb-row-layout-id2250_fa66fe-da` | – | – |
| 5 | If this is your situation, use that checklist | `kb-row-layout-id2250_d51880-dc` | – | – |
| 6 | Three rules for every checklist | `kb-row-layout-id2250_6a7b7c-38` | – | – |
| 7 | Checklists: frequently asked questions | `kb-row-layout-id2250_f23a75-71` | – | – |
| 8 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot vs Ahrefs (2026) (`compare/vulopilot-vs-ahrefs`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloPilot vs Ahrefs | `kb-row-layout-id2484_bfab3a-2c background-effect` | – | – |
| 2 | What is the difference between VuloPilot and Ahrefs? | `kb-row-layout-id2484_0a430a-37` | – | – |
| 3 | Side by side | `kb-row-layout-id2484_1d0d53-30` | – | – |
| 4 | Where each one shines | `kb-row-layout-id2484_c719a5-88` | – | – |
| 5 | VuloPilot vs Ahrefs: frequently asked questions | `kb-row-layout-id2484_a16bd4-37` | – | – |
| 6 | More comparisons | `kb-row-layout-id2484_bf7c71-b0` | – | – |
| 7 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot vs AI SEO Tools (`compare/vulopilot-vs-ai-seo-tools`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloPilot vs AI SEO tools | `kb-row-layout-id2600_c00001-35 background-effect` | – | – |
| 2 | What is the difference between VuloPilot and AI SEO tools? | `kb-row-layout-id2600_c00010-12` | – | – |
| 3 | Side by side | `kb-row-layout-id2600_c00018-ba` | – | – |
| 4 | Where each one shines | `kb-row-layout-id2600_c00057-cd` | – | – |
| 5 | VuloPilot vs AI SEO tools: frequently asked questions | `kb-row-layout-id2600_c00069-49` | – | – |
| 6 | More comparisons | `kb-row-layout-id2600_c00101-e9` | – | – |
| 7 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot vs AIOSEO (`compare/vulopilot-vs-all-in-one-seo`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloPilot vs All in One SEO | `kb-row-layout-id2487_d5d778-8c background-effect` | – | – |
| 2 | What is the difference between VuloPilot and All in One SEO? | `kb-row-layout-id2487_a5a2fb-20` | – | – |
| 3 | At a glance | `kb-row-layout-id2487_00017c-43` | – | – |
| 4 | How they compare, area by area | `kb-row-layout-id2487_332659-7e` | – | – |
| 5 | All in One SEO pricing vs VuloPilot pricing | `kb-row-layout-id2487_8e0511-be` | – | – |
| 6 | Strengths and trade-offs | `kb-row-layout-id2487_f8506c-b0` | – | – |
| 7 | Which one should you choose? | `kb-row-layout-id2487_e59d5c-08` | – | – |
| 8 | How to move from All in One SEO to VuloPilot safely | `kb-row-layout-id2487_d68e8d-31` | – | – |
| 9 | VuloPilot vs All in One SEO: frequently asked questions | `kb-row-layout-id2487_6f5bb2-1e` | – | – |
| 10 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot vs Google Lighthouse (2026) (`compare/vulopilot-vs-google-lighthouse`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloPilot vs Google Lighthouse | `kb-row-layout-id2486_2be63e-78 background-effect` | – | – |
| 2 | What is the difference between VuloPilot and Google Lighthouse? | `kb-row-layout-id2486_eb1220-78` | – | – |
| 3 | Side by side | `kb-row-layout-id2486_a0b95a-02` | – | – |
| 4 | Where each one shines | `kb-row-layout-id2486_375693-4a` | – | – |
| 5 | VuloPilot vs Google Lighthouse: frequently asked questions | `kb-row-layout-id2486_5a7045-b6` | – | – |
| 6 | More comparisons | `kb-row-layout-id2486_370c0a-a8` | – | – |
| 7 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot vs Google Search Console (`compare/vulopilot-vs-google-search-console`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloPilot vs Google Search Console | `kb-row-layout-id2485_cf5a37-f9 background-effect` | – | – |
| 2 | What is the difference between VuloPilot and Google Search Console? | `kb-row-layout-id2485_a38876-7f` | – | – |
| 3 | Side by side | `kb-row-layout-id2485_41a173-23` | – | – |
| 4 | Where each one shines | `kb-row-layout-id2485_b45284-c0` | – | – |
| 5 | VuloPilot vs Google Search Console: frequently asked questions | `kb-row-layout-id2485_33005f-10` | – | – |
| 6 | More comparisons | `kb-row-layout-id2485_58c218-f2` | – | – |
| 7 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot vs Jetpack (2026) (`compare/vulopilot-vs-jetpack`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloPilot vs Jetpack | `kb-row-layout-id2479_0f576c-ef background-effect` | – | – |
| 2 | What is the difference between VuloPilot and Jetpack? | `kb-row-layout-id2479_93425c-fe` | – | – |
| 3 | Side by side | `kb-row-layout-id2479_92f661-4e` | – | – |
| 4 | Where each one shines | `kb-row-layout-id2479_23b78c-d6` | – | – |
| 5 | VuloPilot vs Jetpack: frequently asked questions | `kb-row-layout-id2479_980013-c7` | – | – |
| 6 | More comparisons | `kb-row-layout-id2479_39459f-e3` | – | – |
| 7 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot vs Manual SEO Audits (2026) (`compare/vulopilot-vs-manual-seo-audits`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloPilot vs Manual SEO audits | `kb-row-layout-id2488_0e8a9a-29 background-effect` | – | – |
| 2 | What is the difference between VuloPilot and Manual SEO audits? | `kb-row-layout-id2488_4bf1be-78` | – | – |
| 3 | Side by side | `kb-row-layout-id2488_ef3992-c8` | – | – |
| 4 | Where each one shines | `kb-row-layout-id2488_5d2e70-b4` | – | – |
| 5 | VuloPilot vs Manual SEO audits: frequently asked questions | `kb-row-layout-id2488_04ef14-8f` | – | – |
| 6 | More comparisons | `kb-row-layout-id2488_6c4695-4e` | – | – |
| 7 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot vs PageSpeed Insights (2026) (`compare/vulopilot-vs-pagespeed-insights`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloPilot vs PageSpeed Insights | `kb-row-layout-id2487_8a4df1-18 background-effect` | – | – |
| 2 | What is the difference between VuloPilot and PageSpeed Insights? | `kb-row-layout-id2487_c4ad0d-e2` | – | – |
| 3 | Side by side | `kb-row-layout-id2487_025fc6-33` | – | – |
| 4 | Where each one shines | `kb-row-layout-id2487_57bd5a-c8` | – | – |
| 5 | VuloPilot vs PageSpeed Insights: frequently asked questions | `kb-row-layout-id2487_8ac88d-af` | – | – |
| 6 | More comparisons | `kb-row-layout-id2487_516d33-f7` | – | – |
| 7 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot vs Rank Math (2026) (`compare/vulopilot-vs-rank-math`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloPilot vs Rank Math | `kb-row-layout-id2485_59da29-a2 background-effect` | – | – |
| 2 | What is the difference between VuloPilot and Rank Math? | `kb-row-layout-id2485_b21fbd-4c` | – | – |
| 3 | At a glance | `kb-row-layout-id2485_6bea07-bb` | – | – |
| 4 | How they compare, area by area | `kb-row-layout-id2485_f10f6f-88` | – | – |
| 5 | Rank Math pricing vs VuloPilot pricing | `kb-row-layout-id2485_7c4d08-8b` | – | – |
| 6 | Strengths and trade-offs | `kb-row-layout-id2485_2f90b9-1f` | – | – |
| 7 | Which one should you choose? | `kb-row-layout-id2485_1c4571-14` | – | – |
| 8 | How to move from Rank Math to VuloPilot safely | `kb-row-layout-id2485_c57332-68` | – | – |
| 9 | Still have a question? | `kb-row-layout-id2485_1eee81-55` | – | – |
| 10 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot vs Screaming Frog (2026) (`compare/vulopilot-vs-screaming-frog`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloPilot vs Screaming Frog | `kb-row-layout-id2481_55c40b-88 background-effect` | – | – |
| 2 | What is the difference between VuloPilot and Screaming Frog? | `kb-row-layout-id2481_bc1c2e-38` | – | – |
| 3 | Side by side | `kb-row-layout-id2481_2ec66d-14` | – | – |
| 4 | Where each one shines | `kb-row-layout-id2481_f9be19-42` | – | – |
| 5 | VuloPilot vs Screaming Frog: frequently asked questions | `kb-row-layout-id2481_475a6d-81` | – | – |
| 6 | More comparisons | `kb-row-layout-id2481_33ac26-3a` | – | – |
| 7 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot vs Semrush (2026) (`compare/vulopilot-vs-semrush`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloPilot vs Semrush | `kb-row-layout-id2482_bd0f5f-47 background-effect` | – | – |
| 2 | What is the difference between VuloPilot and Semrush? | `kb-row-layout-id2482_4e8364-d6` | – | – |
| 3 | Side by side | `kb-row-layout-id2482_698f14-72` | – | – |
| 4 | Where each one shines | `kb-row-layout-id2482_697b92-89` | – | – |
| 5 | VuloPilot vs Semrush: frequently asked questions | `kb-row-layout-id2482_3dec1e-bf` | – | – |
| 6 | More comparisons | `kb-row-layout-id2482_321ee2-42` | – | – |
| 7 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot vs SEO Plugins (2026) (`compare/vulopilot-vs-seo-plugins`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloPilot vs SEO plugins | `kb-row-layout-id2490_bad0c7-d0 background-effect` | – | – |
| 2 | What is the difference between VuloPilot and SEO plugins? | `kb-row-layout-id2490_b3531e-d8` | – | – |
| 3 | Side by side | `kb-row-layout-id2490_e5b0c0-84` | – | – |
| 4 | Where each one shines | `kb-row-layout-id2490_1d9d52-16` | – | – |
| 5 | VuloPilot vs SEO plugins: frequently asked questions | `kb-row-layout-id2490_0c0c6c-a9` | – | – |
| 6 | More comparisons | `kb-row-layout-id2490_489bf2-0f` | – | – |
| 7 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot vs SEO tools (`compare/vulopilot-vs-seo-tools`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloPilot vs SEO tools | `kb-row-layout-id2489_0fa882-c8 background-effect` | – | – |
| 2 | What is the difference between VuloPilot and SEO tools? | `kb-row-layout-id2489_03724d-a8` | – | – |
| 3 | Side by side | `kb-row-layout-id2489_7fb591-c1` | – | – |
| 4 | Where each one shines | `kb-row-layout-id2489_c50d1a-1e` | – | – |
| 5 | VuloPilot vs SEO tools: frequently asked questions | `kb-row-layout-id2489_cf63d4-6d` | – | – |
| 6 | More comparisons | `kb-row-layout-id2489_479829-cc` | – | – |
| 7 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot vs SEOPress (2026) (`compare/vulopilot-vs-seopress`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloPilot vs SEOPress | `kb-row-layout-id2489_870a04-09 background-effect` | – | – |
| 2 | What is the difference between VuloPilot and SEOPress? | `kb-row-layout-id2489_318c60-49` | – | – |
| 3 | At a glance | `kb-row-layout-id2489_1eb74d-02` | – | – |
| 4 | How they compare, area by area | `kb-row-layout-id2489_bb5f54-1d` | – | – |
| 5 | SEOPress pricing vs VuloPilot pricing | `kb-row-layout-id2489_910b2e-c2` | – | – |
| 6 | Strengths and trade-offs | `kb-row-layout-id2489_1f86d1-7b` | – | – |
| 7 | Which one should you choose? | `kb-row-layout-id2489_3d71d6-db` | – | – |
| 8 | How to move from SEOPress to VuloPilot safely | `kb-row-layout-id2489_07e41b-25` | – | – |
| 9 | Still have a question? | `kb-row-layout-id2489_78466d-d8` | – | – |
| 10 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot vs Surfer SEO (2026) (`compare/vulopilot-vs-surfer-seo`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloPilot vs Surfer SEO | `kb-row-layout-id2483_c3d6c5-73 background-effect` | – | – |
| 2 | What is the difference between VuloPilot and Surfer SEO? | `kb-row-layout-id2483_9c905b-ff` | – | – |
| 3 | Side by side | `kb-row-layout-id2483_e4894f-8a` | – | – |
| 4 | Where each one shines | `kb-row-layout-id2483_b9ab0c-34` | – | – |
| 5 | VuloPilot vs Surfer SEO: frequently asked questions | `kb-row-layout-id2483_75a38f-43` | – | – |
| 6 | More comparisons | `kb-row-layout-id2483_3968d5-aa` | – | – |
| 7 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot vs The SEO Framework (2026) (`compare/vulopilot-vs-the-seo-framework`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloPilot vs The SEO Framework | `kb-row-layout-id2491_1a930d-e1 background-effect` | – | – |
| 2 | What is the difference between VuloPilot and The SEO Framework? | `kb-row-layout-id2491_59ad1b-fe` | – | – |
| 3 | At a glance | `kb-row-layout-id2491_346ee3-30` | – | – |
| 4 | How they compare, area by area | `kb-row-layout-id2491_52645c-d5` | – | – |
| 5 | The SEO Framework pricing vs VuloPilot pricing | `kb-row-layout-id2491_334fdb-cb` | – | – |
| 6 | Strengths and trade-offs | `kb-row-layout-id2491_e0132d-90` | – | – |
| 7 | Which one should you choose? | `kb-row-layout-id2491_cc570e-71` | – | – |
| 8 | How to move from The SEO Framework to VuloPilot safely | `kb-row-layout-id2491_c0ec03-16` | – | – |
| 9 | Still have a question? | `kb-row-layout-id2491_33a22e-0d` | – | – |
| 10 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot vs Wordfence (2026) (`compare/vulopilot-vs-wordfence`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloPilot vs Wordfence | `kb-row-layout-id2480_e5df4e-61 background-effect` | – | – |
| 2 | What is the difference between VuloPilot and Wordfence? | `kb-row-layout-id2480_e6088f-e7` | – | – |
| 3 | Side by side | `kb-row-layout-id2480_c8d883-a1` | – | – |
| 4 | Where each one shines | `kb-row-layout-id2480_420aa2-ff` | – | – |
| 5 | VuloPilot vs Wordfence: frequently asked questions | `kb-row-layout-id2480_4e7970-1c` | – | – |
| 6 | More comparisons | `kb-row-layout-id2480_3e9667-a6` | – | – |
| 7 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot vs WP Rocket (2026) (`compare/vulopilot-vs-wp-rocket`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloPilot vs WP Rocket | `kb-row-layout-id2478_dea08a-df background-effect` | – | – |
| 2 | What is the difference between VuloPilot and WP Rocket? | `kb-row-layout-id2478_3de4ac-16` | – | – |
| 3 | Side by side | `kb-row-layout-id2478_6b0146-1a` | – | – |
| 4 | Where each one shines | `kb-row-layout-id2478_0a95ad-f7` | – | – |
| 5 | VuloPilot vs WP Rocket: frequently asked questions | `kb-row-layout-id2478_000368-a1` | – | – |
| 6 | More comparisons | `kb-row-layout-id2478_e810da-20` | – | – |
| 7 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot vs Yoast SEO (2026) (`compare/vulopilot-vs-yoast-seo`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloPilot vs Yoast SEO | `kb-row-layout-id1399_be580b-ac background-effect` | – | – |
| 2 | What is the difference between VuloPilot and Yoast SEO? | `kb-row-layout-id1399_a2021d-f9` | – | – |
| 3 | At a glance | `kb-row-layout-id1399_8b25c9-80` | – | – |
| 4 | How they compare, area by area | `kb-row-layout-id1399_26ab76-81` | – | – |
| 5 | Yoast SEO pricing vs VuloPilot pricing | `kb-row-layout-id1399_0cf916-e5` | – | – |
| 6 | Strengths and trade-offs | `kb-row-layout-id1399_18617e-e0` | – | – |
| 7 | Which one should you choose? | `kb-row-layout-id1399_142cc4-12` | – | – |
| 8 | How to move from Yoast SEO to VuloPilot safely | `kb-row-layout-id1399_53a863-a0` | – | – |
| 9 | Still have a question? | `kb-row-layout-id1399_0e29ed-82` | – | – |
| 10 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot vs Yoast, Rank Math, Semrush & More (`compare`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Which tool, for which job. | `kb-row-layout-id2319_22df73-01 background-effect` | – | – |
| 2 | Do I need VuloPilot if I already use an SEO plugin? | `kadence-column2319_f10201-8a vp-stagger` | – | – |
| 3 | Pick the tool you are weighing up | `kb-row-layout-id2319_43de6a-b7` | – | – |
| 4 | SEO plugins caught up on AI basics. The differences moved. | `kb-row-layout-id2319_f3db19-08` | – | – |
| 5 | If you need this, use that | `kb-row-layout-id2319_810353-b4` | – | – |
| 6 | Three rules for every page | `kb-row-layout-id2319_82a116-aa` | – | – |
| 7 | Compare: frequently asked questions | `kb-row-layout-id2319_c0ffee-56` | – | – |

### Contact VuloPilot (`contact-us`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Ask us anything about your website. Get a straight answer. | `kb-row-layout-id107_93ddee-8d background-effect` | – | – |
| 2 | The answer may already be written. | `kb-row-layout-id107_4ff302-18` | – | – |
| 3 | What happens to your message. | `kb-row-layout-id107_ed1201-20` | – | – |
| 4 | Contact: frequently asked questions | `kb-row-layout-id107_b4bb87-08` | – | – |
| 5 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### AI Search Optimization for WordPress (`features/ai-search`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Get cited by ChatGPT, not just ranked by Google. | `kb-row-layout-id1380_79dba0-5c background-effect` | `features-ai-search-1` | – |
| 2 | Reached. Understood. Picked. | `kb-row-layout-id1380_e2b458-34` | – | – |
| 3 | One wrong line locks out every AI crawler. | `kb-row-layout-id1380_1bbc99-b1` | `features-ai-search-2` | – |
| 4 | Six GEO checks for content AI can use. | `kb-row-layout-id1380_36ba75-4d` | `features-ai-search-3` | – |
| 5 | Become the answer. | `kb-row-layout-id1380_b6e651-58` | `features-ai-search-4` | – |
| 6 | Did the fix work? Ask the engines. | `kb-row-layout-id1380_8c281f-28` | – | – |
| 7 | What you get in each step. | `kb-row-layout-id1380_422673-86` | – | – |
| 8 | Real screens, not mock-ups. | `kb-row-layout-id1380_604e20-38` | – | – |
| 9 | GEO Score: SEO & Visibility → GEO GEO scores AEO answers GEO | `kb-row-layout-id1380_5f8060-e3 image-slider-wrapper` | – | – |
| 10 | Set it up in minutes. | `kb-row-layout-id1380_76e389-95` | – | – |
| 11 | Still have a question? | `kb-row-layout-id1380_f69bde-02` | – | – |
| 12 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### AI Visibility for WordPress (`features/ai-visibility`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Get cited by ChatGPT, not just ranked by Google. | `kb-row-layout-id608_dcda76-58 background-effect` | `features-ai-search-1` | – |
| 2 | Google ranks pages. AI quotes them. | `kb-row-layout-id608_359af8-1e` | – | – |
| 3 | One wrong line locks out every AI crawler. | `kb-row-layout-id608_a8f34b-58` | `features-ai-search-2` | – |
| 4 | GEO: six checks for content AI can use. | `kb-row-layout-id608_121c93-48` | `features-ai-search-3` | – |
| 5 | AEO and brand trust: become the answer. | `kb-row-layout-id608_9fd7d7-43` | – | – |
| 6 | “A search engine lets the reader choose. An AI assistant chooses for t | `kb-row-layout-id608_4a3063-25` | – | – |
| 7 | Still have a question? | `kb-row-layout-id608_dae180-83` | – | – |
| 8 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Scheduled WordPress Site Scans & Email Reports (`features/automation`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | WordPress maintenance that runs itself. | `kb-row-layout-id2604_87109a-67 background-effect` | `features-automation-1` | – |
| 2 | Scheduled. Reported. Logged. | `kb-row-layout-id2604_27270c-62` | – | – |
| 3 | Pick a schedule. Get the summary by email. | `kb-row-layout-id2604_1109f9-c5` | `features-automation-2` | – |
| 4 | Everything that changed, and a way to take it back. | `kb-row-layout-id2604_91bd9b-2f` | `features-automation-3` | – |
| 5 | When the routine is not enough. | `kb-row-layout-id2604_906e08-6e` | `features-automation-4` | – |
| 6 | Did the fix work? | `kb-row-layout-id2604_2c9e4d-a7` | – | – |
| 7 | What you get in each step. | `kb-row-layout-id2604_ed1acc-d9` | – | – |
| 8 | Real screens, not mock-ups. | `kb-row-layout-id2604_0421ca-91` | – | – |
| 9 | Content automation setup All automation lists All automation | `kb-row-layout-id2604_c49382-35 image-slider-wrapper` | – | – |
| 10 | Set it up in minutes. | `kb-row-layout-id2604_8e0116-69` | – | – |
| 11 | Still have a question? | `kb-row-layout-id2604_24649d-b1` | – | – |
| 12 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### WordPress AI Content Writer & Content Audit Plugin (`features/content`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Write new content with AI. Audit what is already live. | `kb-row-layout-id750_5853ff-ca background-effect` | `features-content-1` | – |
| 2 | Drafted. Approved. Audited. | `kb-row-layout-id750_0a8158-9c` | – | – |
| 3 | It is rarely ideas. It is almost always the writing. | `kb-row-layout-id750_326a25-15` | `features-content-2` | – |
| 4 | You see the Before and After. You decide what happens next. | `kb-row-layout-id750_f355b9-41` | `features-content-3` | – |
| 5 | Readability scores anyone can act on. | `kb-row-layout-id750_275031-06` | `features-content-4` | – |
| 6 | Did it improve? Audit again. | `kb-row-layout-id750_0615f7-3b` | – | – |
| 7 | What you get in each step. | `kb-row-layout-id750_24b874-4b` | – | – |
| 8 | Real screens, not mock-ups. | `kb-row-layout-id750_db65d2-ad` | – | – |
| 9 | Content copilot AI Copilot: Content tool Content understandi | `kb-row-layout-id750_76d6ad-00 image-slider-wrapper` | – | – |
| 10 | Set it up in minutes. | `kb-row-layout-id750_9fdf98-4e` | – | – |
| 11 | Still have a question? | `kb-row-layout-id750_d74f51-06` | – | – |
| 12 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### WordPress Speed Test & Core Web Vitals Plugin (`features/performance`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | A faster WordPress site, one fix at a time. | `kb-row-layout-id766_3cee32-2e background-effect` | `features-performance-1` | – |
| 2 | Measured. Diagnosed. Fixed. | `kb-row-layout-id766_a10c69-15` | – | – |
| 3 | Core Web Vitals: three things you can feel. | `kb-row-layout-id766_84a321-c8` | `features-performance-2` | – |
| 4 | Which pages are slow, and why. | `kb-row-layout-id766_8a5e20-66` | `features-performance-3` | – |
| 5 | Speed fixes, one click each. | `kb-row-layout-id766_ffeef3-83` | `features-performance-4` | – |
| 6 | Did the fix work? Test again. | `kb-row-layout-id766_fba613-6e` | – | – |
| 7 | What you get in each step. | `kb-row-layout-id766_ceccf9-58` | – | – |
| 8 | Real screens, not mock-ups. | `kb-row-layout-id766_80f8d4-ae` | – | – |
| 9 | Performance: Performance → Overview Performence Overview | `kb-row-layout-id766_985d4e-11 image-slider-wrapper` | – | – |
| 10 | Set it up in minutes. | `kb-row-layout-id766_962dc3-b0` | – | – |
| 11 | Still have a question? | `kb-row-layout-id766_7493d8-f9` | – | – |
| 12 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### WordPress SEO Audit & Search Visibility Plugin (`features/search-visibility`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Find and fix WordPress SEO issues. | `kb-row-layout-id608_8c2d39-02 background-effect` | `features-search-visibility-1` | – |
| 2 | Found. Understood. Clicked. | `kb-row-layout-id608_47a777-34` | – | – |
| 3 | One wrong line hides your site. | `kb-row-layout-id608_ba0556-37` | `changelog-1` | – |
| 4 | Six checks Google cares about. | `kb-row-layout-id608_202bd4-3a` | `features-search-visibility-2` | – |
| 5 | Win the click. | `kb-row-layout-id608_183ad8-fe` | `features-search-visibility-3` | – |
| 6 | Did the fix work? Scan again. | `kb-row-layout-id608_a1e89b-c8` | – | – |
| 7 | What you get in each step. | `kb-row-layout-id608_6da269-90` | – | – |
| 8 | Make the blue part “not mock-ups. | `kb-row-layout-id608_d70b57-b6` | – | – |
| 9 | SEO Health: SEO & Visibility → SEO SEO Health: SEO Visibilit | `kb-row-layout-id608_a4dafd-dc image-slider-wrapper` | – | – |
| 10 | Set it up in minutes. | `kb-row-layout-id608_4c1dce-9b` | – | – |
| 11 | Still have a question? | `kb-row-layout-id608_e034eb-be footer-fqa-section-wrapper` | – | – |
| 12 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### WordPress Security Scan & Login Protection Plugin (`features/security`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Close WordPress security gaps before bots find them. | `kb-row-layout-id2191_af4bf6-18 background-effect` | `features-security-1` | – |
| 2 | Locked. Checked. Watched. | `kb-row-layout-id2191_d08f0c-24` | – | – |
| 3 | Brute-force protection: bots try your login all night. | `kb-row-layout-id2191_d01334-06` | `features-security-2` | – |
| 4 | What your site gives away to attackers. | `kb-row-layout-id2191_4eaab8-86` | `features-security-3` | – |
| 5 | Know the moment something is off. | `kb-row-layout-id2191_f136a2-06` | `features-security-4` | – |
| 6 | Did the fix work? Scan again. | `kb-row-layout-id2191_37bbfc-79` | – | – |
| 7 | What you get in each step. | `kb-row-layout-id2191_f2f316-47` | – | – |
| 8 | Real screens, not mock-ups. | `kb-row-layout-id2191_f17e3a-33` | – | – |
| 9 | Site Health: Site Health | `kb-row-layout-id2191_6e913b-cc image-slider-wrapper` | – | – |
| 10 | Set it up in minutes. | `kb-row-layout-id2191_9d2bfe-10` | – | – |
| 11 | Still have a question? | `kb-row-layout-id2191_8f7113-37` | – | – |
| 12 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### WordPress Site Health Check & Backup Plugin (`features/website-health`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Is your WordPress site healthy underneath? | `kb-row-layout-id2196_4eda31-21 background-effect` | `features-website-health-1` | – |
| 2 | Checked. Backed up. Open to all. | `kb-row-layout-id2196_ff498f-68` | – | – |
| 3 | Every WordPress health check, in one list. | `kb-row-layout-id2196_f72e5f-cc` | `features-website-health-2` | – |
| 4 | An untested backup is a hope, not a plan. | `kb-row-layout-id2196_3f0b80-96` | `features-website-health-3` | – |
| 5 | Some visitors hear your site, not see it. | `kb-row-layout-id2196_8dadb6-50` | `features-website-health-4` | – |
| 6 | Is it getting better? Watch the Health Score. | `kb-row-layout-id2196_8b8581-8f` | – | – |
| 7 | What you get in each step. | `kb-row-layout-id2196_b48734-2d` | – | – |
| 8 | Real screens, not mock-ups. | `kb-row-layout-id2196_a246b0-5e` | – | – |
| 9 | Website health issue fix Overall health score glimpse Perfor | `kb-row-layout-id2196_81799c-6a image-slider-wrapper` | – | – |
| 10 | Set it up in minutes. | `kb-row-layout-id2196_f394cb-18` | – | – |
| 11 | Still have a question? | `kb-row-layout-id2196_fa7b81-e6` | – | – |
| 12 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### WooCommerce Store Audit Plugin (`features/woocommerce`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Find what is costing your WooCommerce store sales. | `kb-row-layout-id2218_ec4910-71 background-effect` | `features-woocommerce-1` | – |
| 2 | Found. Fixed. Sold. | `kb-row-layout-id2218_7dff9a-4e` | – | – |
| 3 | Every sales leak in one list. | `kb-row-layout-id2218_aa6f11-00` | `features-woocommerce-2` | – |
| 4 | Price and stock, right in the search result. | `kb-row-layout-id2218_8a8063-af` | `features-woocommerce-3` | – |
| 5 | VuloPilot shows idle carts and what they re worth. | `kb-row-layout-id2218_8eaeef-89` | `features-woocommerce-4` | – |
| 6 | Did the fix work? Check the store again. | `kb-row-layout-id2218_7b6255-9f` | – | – |
| 7 | What you get in each step. | `kb-row-layout-id2218_66d75f-41` | – | – |
| 8 | Real screens, not mock-ups. | `kb-row-layout-id2218_64cd8c-89` | – | – |
| 9 | Visibility Overview: SEO & Visibility → Overview Content too | `kb-row-layout-id2218_4f9f98-35 image-slider-wrapper` | – | – |
| 10 | Set it up in minutes. | `kb-row-layout-id2218_4fd9a0-d3` | – | – |
| 11 | Still have a question? | `kb-row-layout-id2218_db3f31-19` | – | – |
| 12 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot Features (`features`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Eight jobs. One plugin. | `kb-row-layout-id2178_89c16d-bd background-effect` | `features-1` | – |
| 2 | What does VuloPilot do? | `kb-row-layout-id2178_8d9e82-a8` | – | – |
| 3 | Your problems do not stay inside one plugin | `kb-row-layout-id2178_3a79de-44` | – | – |
| 4 | Pick the question you need answered | `kb-row-layout-id2178_61c398-8f` | – | – |
| 5 | Start free. Upgrade when the free plan stops being enough. | `kb-row-layout-id2178_a883a6-4a` | – | – |
| 6 | Features: frequently asked questions | `kb-row-layout-id2178_76ccf9-66` | – | – |
| 7 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### WordPress SEO Audit Tool for Agencies (`for/agencies`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | For stores asking what is hurting my sales? | `kb-row-layout-id2555_8be0f9-f3 background-effect` | `for-agencies-1` | – |
| 2 | What is hurting my WooCommerce sales? | `kb-row-layout-id2555_81e654-2d` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2555_e93991-43` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2555_b38bdc-d8` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2555_daaecc-8c` | – | – |
| 6 | Every product page, checked for you. | `kb-row-layout-id2555_7be2f5-f2` | `for-agencies-2` | – |
| 7 | Slow pages cost orders. | `kb-row-layout-id2555_e1e520-70` | `for-agencies-3` | – |
| 8 | Protect the store and your customers. | `kb-row-layout-id2555_1b33ac-68` | `for-agencies-4` | – |
| 9 | WooCommerce Stores: frequently asked questions | `kb-row-layout-id2555_825c6e-05 footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2555_7ce62e-82` | – | – |
| 11 | Website Owners → No dashboards full of jargon. See what is f | `kb-row-layout-id2555_71ed58-26` | – | – |
| 12 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### All-in-One WordPress Plugin for Small Business (`for/businesses`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | For businesses that depend on their website. | `kb-row-layout-id2551_8757c5-06 background-effect` | `for-businesses-1` | – |
| 2 | How does VuloPilot help a business get found online? | `kb-row-layout-id2551_f0d71d-0e` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2551_97e4f7-b7` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2551_0e5199-05` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2551_463e90-e5` | – | – |
| 6 | Get found in Google and Bing. | `kb-row-layout-id2551_003f42-4c` | `for-businesses-2` | – |
| 7 | Show up when customers ask AI. | `kb-row-layout-id2551_aa8081-63` | `for-businesses-3` | – |
| 8 | Website upkeep that runs itself. | `kb-row-layout-id2551_0c0794-d6` | `for-businesses-4` | – |
| 9 | Businesses: frequently asked questions | `kb-row-layout-id2551_5d6e85-ba footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2551_9fcf34-f0` | – | – |
| 11 | Website Owners → No dashboards full of jargon. See what is f | `kb-row-layout-id2551_1e46ee-c7` | – | – |
| 12 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### WordPress SEO & AI Visibility Tool for Marketers (`for/marketers`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | For marketers asking where are we losing growth? | `kb-row-layout-id2553_0142dc-55 background-effect` | `for-marketers-1` | – |
| 2 | How can marketers find out why website traffic dropped? | `kb-row-layout-id2553_dd2dad-86` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2553_be1862-69` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2553_9331bd-87` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2553_961a2a-d9` | – | – |
| 6 | Content that is tied to results. | `kb-row-layout-id2553_be11f3-29` | `for-marketers-2` | – |
| 7 | See what is holding search traffic back. | `kb-row-layout-id2553_e0d44c-86` | `for-marketers-3` | – |
| 8 | Know if AI answers are taking your clicks. | `kb-row-layout-id2553_00b962-10` | `for-marketers-4` | – |
| 9 | Marketers: frequently asked questions | `kb-row-layout-id2553_7f44e0-1a footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2553_c8bf5a-2f` | – | – |
| 11 | Website Owners → No dashboards full of jargon. See what is f | `kb-row-layout-id2553_8ec39b-0e` | – | – |
| 12 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### WordPress Plugin for Non-Technical Owners (`for/website-owners`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | For owners who just want to know their site is okay. | `kb-row-layout-id2549_a9a1d5-56 background-effect` | `for-website-owners-1` | – |
| 2 | Is VuloPilot suitable for non-technical website owners? | `kb-row-layout-id2549_e8a1d9-b9` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2549_538814-c6` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2549_63f8df-79` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2549_b04a69-92` | – | – |
| 6 | A checkup for WordPress itself, with backups built in. | `kb-row-layout-id2549_aae0a0-a7` | `for-website-owners-2` | – |
| 7 | Get found in Google and Bing. | `kb-row-layout-id2549_d9aa80-08` | `for-website-owners-3` | – |
| 8 | Spot the weak points before attackers do. | `kb-row-layout-id2549_e75ec4-85` | `for-website-owners-4` | – |
| 9 | Website Owners: frequently asked questions | `kb-row-layout-id2549_e99561-bb footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2549_e1072e-14` | – | – |
| 11 | Businesses → Help customers find you in search and AI answer | `kb-row-layout-id2549_b16aa8-c7` | – | – |
| 12 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Find What Is Hurting Your WooCommerce Sales (`for/woocommerce-stores`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | For stores asking what is hurting my sales? | `kb-row-layout-id2557_24bf1b-82 background-effect` | `for-woocommerce-stores-1` | – |
| 2 | What is hurting my WooCommerce sales? | `kb-row-layout-id2557_12ac05-ad` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2557_ba3caa-89` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2557_4f7b29-fe` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2557_f9b9cc-2f` | – | – |
| 6 | Every product page, checked for you. | `kb-row-layout-id2557_fa0c09-99` | `for-woocommerce-stores-2` | – |
| 7 | Slow pages cost orders. | `kb-row-layout-id2557_8c1e93-64` | `for-woocommerce-stores-3` | – |
| 8 | Protect the store and your customers. | `kb-row-layout-id2557_fbc458-c0` | `for-woocommerce-stores-4` | – |
| 9 | WooCommerce Stores: frequently asked questions | `kb-row-layout-id2557_0a9dd4-47 footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2557_d3e70d-52` | – | – |
| 11 | Website Owners → No dashboards full of jargon. See what is f | `kb-row-layout-id2557_14c566-ae` | – | – |
| 12 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Who VuloPilot Is For (`for`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | – | – | `for-1` | – |
| 2 | Built for the people who run websites. | `kb-row-layout-id1892_41eee7-30` | – | – |
| 3 | Five roles. One route. | `kb-row-layout-id1892_10b85f-ca` | – | – |
| 4 | The full map, by role. | `kb-row-layout-id1892_7835bb-3c` | – | – |
| 5 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

**Side menu "On this page" (all guides with a menu):** the sticky setting is on the menu itself (Section → Sticky, offset 112px), not on its column. The theme stretches a column to the full row, and a sticky box that fills the row has no room to move.

### Answer Engine Optimization (AEO) (`guides/aeo`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | AEO: Answer Engine Optimization | `kb-row-layout-id2704_83a80a-c3` | – | – |
| 2 | 01 | `kb-row-layout-id2704_fb37d4-43` | – | – |
| 3 | More guides | `kb-row-layout-id2704_aadaf3-d7` | – | – |
| 4 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |
| 5 | ↺ shared pattern: **Wp block paragraph section** (edit in Appearance → Patterns) | – | – | – |

### AI Search Optimization for WordPress (`guides/ai-search`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | AI Search | `kb-row-layout-id2702_34b47d-c0` | – | – |
| 2 | 01 | `kb-row-layout-id2702_85711a-2a` | – | – |
| 3 | More guides | `kb-row-layout-id2702_eb12e4-7b` | – | – |
| 4 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |
| 5 | ↺ shared pattern: **Wp block paragraph section** (edit in Appearance → Patterns) | – | – | – |

### Content Optimization (`guides/content-optimization`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Content Optimization | `kb-row-layout-id2710_77531e-5f` | – | – |
| 2 | 01 | `kb-row-layout-id2710_f95b78-26` | – | – |
| 3 | More guides | `kb-row-layout-id2710_e7246c-b3` | – | – |
| 4 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |
| 5 | ↺ shared pattern: **Wp block paragraph section** (edit in Appearance → Patterns) | – | – | – |

### Core Web Vitals for WordPress (`guides/core-web-vitals`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Core Web Vitals | `kb-row-layout-id2707_574e13-4d` | – | – |
| 2 | 01 | `kb-row-layout-id2707_2f64b0-c4` | – | – |
| 3 | More guides | `kb-row-layout-id2707_fe9ce3-67` | – | – |
| 4 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |
| 5 | ↺ shared pattern: **Wp block paragraph section** (edit in Appearance → Patterns) | – | – | – |

### Generative Engine Optimization (GEO) (`guides/geo`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | GEO: Generative Engine Optimization | `kb-row-layout-id2703_81e753-6f` | – | – |
| 2 | 01 | `kb-row-layout-id2703_5dcb1f-64` | – | – |
| 3 | More guides | `kb-row-layout-id2703_2b1e26-ce` | – | – |
| 4 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |
| 5 | ↺ shared pattern: **Wp block paragraph section** (edit in Appearance → Patterns) | – | – | – |

### Technical SEO for WordPress (`guides/technical-seo`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Technical SEO | `kb-row-layout-id2701_39eb1d-2f` | – | – |
| 2 | 01 | `kb-row-layout-id2701_db7ba3-b7` | – | – |
| 3 | More guides | `kb-row-layout-id2701_2f4ca6-1d` | – | – |
| 4 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |
| 5 | ↺ shared pattern: **Wp block paragraph section** (edit in Appearance → Patterns) | – | – | – |

### How to Audit a WordPress Website (`guides/website-audit`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Website Audit | `kb-row-layout-id2468_91cb44-cb` | – | – |
| 2 | 01 | `kb-row-layout-id2468_fa5a76-59` | – | – |
| 3 | More guides | `kb-row-layout-id2468_c058cd-29` | – | – |
| 4 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### WordPress Website Health Check (`guides/website-health`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Website Health | `kb-row-layout-id2474_326eec-c1` | – | – |
| 2 | 01 | `kb-row-layout-id2474_1fdaf0-75` | – | – |
| 3 | More guides | `kb-row-layout-id2474_db2fee-1a` | – | – |
| 4 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### WordPress Performance Optimization (`guides/website-performance`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Website Performance | `kb-row-layout-id2706_1e6af6-6a` | – | – |
| 2 | 01 | `kb-row-layout-id2706_987d9a-ca` | – | – |
| 3 | More guides | `kb-row-layout-id2706_316563-76` | – | – |
| 4 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |
| 5 | ↺ shared pattern: **Wp block paragraph section** (edit in Appearance → Patterns) | – | – | – |

### How to Secure a WordPress Website (`guides/website-security`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Website Security | `kb-row-layout-id2708_2f866e-4a` | – | – |
| 2 | 01 | `kb-row-layout-id2708_de5ac0-2c` | – | – |
| 3 | More guides | `kb-row-layout-id2708_ad8d14-38` | – | – |
| 4 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |
| 5 | ↺ shared pattern: **Wp block paragraph section** (edit in Appearance → Patterns) | – | – | – |

### WooCommerce SEO (`guides/woocommerce-seo`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | WooCommerce SEO | `kb-row-layout-id2711_a3ffe0-d7` | – | – |
| 2 | 01 | `kb-row-layout-id2711_84e52d-58` | – | – |
| 3 | More guides | `kb-row-layout-id2711_1d0cfc-83` | – | – |
| 4 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |
| 5 | ↺ shared pattern: **Wp block paragraph section** (edit in Appearance → Patterns) | – | – | – |

### WordPres SEO (`guides/wordpres-seo`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|

### WordPress SEO Basics (`guides/wordpress-seo`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | WordPress SEO | `kb-row-layout-id2700_913921-7b` | – | – |
| 2 | 01 | `kb-row-layout-id2700_cb3af5-3d` | – | – |
| 3 | More guides | `kb-row-layout-id2700_32b3a6-5d` | – | – |
| 4 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |
| 5 | ↺ shared pattern: **Wp block paragraph section** (edit in Appearance → Patterns) | – | – | – |

### WordPress SEO & AI Search Guides (`guides`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Fix your site, in the right order. | `kb-row-layout-id2461_f4e186-ca background-effect` | – | – |
| 2 | Where should I start improving my WordPress site? | `kb-row-layout-id2461_77fcbe-53` | – | – |
| 3 | Read these three first | `kb-row-layout-id2461_c2f9ca-55` | – | – |
| 4 | The advice moved. So did these guides. | `kb-row-layout-id2461_4da98d-65` | – | – |
| 5 | Browse by topic | `kb-row-layout-id2461_7f6173-f4` | – | – |
| 6 | Prefer a list you can tick off? | `kb-row-layout-id2461_c09eb5-33` | – | – |
| 7 | Guides: frequently asked questions | `kb-row-layout-id2461_5ed347-b5` | – | – |
| 8 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |
| 9 | ↺ shared pattern: **Wp block paragraph section** (edit in Appearance → Patterns) | – | – | – |

### How VuloPilot Works (`how-it-works`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | From “what’s wrong?” to “we’ve got this.” | `kb-row-layout-id1820_f98ad4-53 background-effect` | – | – |
| 2 | – | – | `how-it-works-1` | – |
| 3 | The approval flow | `kb-row-layout-id1820_ffb794-78` | – | – |
| 4 | Four words you will see everywhere | `kb-row-layout-id1820_7e81a8-6b` | – | – |
| 5 | What you need | `kb-row-layout-id1820_722c3d-94` | – | – |
| 6 | Questions | `kb-row-layout-id1820_12e13b-0d` | – | – |

### VuloPilot Pricing (`pricing`)
Page script: 2 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your website should get better on its own. | `kb-row-layout-id190_85d432-f9 background-effect` | – | – |
| 2 | Everything you need, in every plan. | `kb-row-layout-id190_babc1f-b3` | – | – |
| 3 | Every feature, side by side. | `vp-scope vp-cm wp-block-vulopilot-compare-matrix vp-post-190-vp-scope` | `pricing-1` | – |
| 4 | About VuloPilot: frequently asked questions | `kb-row-layout-id190_c20689-44` | – | – |
| 5 | Leave your website to us. Focus on the things you love. | `kb-row-layout-id190_44c7cb-5c kb-v-lg-hidden kb-v-md-hidden kb-v-sm-hidden` | – | – |
| 6 | Included in all plans | `kb-row-layout-id190_43f524-f7 kb-v-lg-hidden kb-v-md-hidden kb-v-sm-hidden` | – | – |
| 7 | Leave your website to us. Focus on the things you love. | `kb-row-layout-id190_0cf4ad-7f kb-v-lg-hidden kb-v-md-hidden kb-v-sm-hidden` | – | – |
| 8 | ↺ shared pattern: **Wp block paragraph section** (edit in Appearance → Patterns) | – | – | – |
| 9 | ↺ shared pattern: **Wp block paragraph section** (edit in Appearance → Patterns) | – | – | – |

### VuloPilot Privacy Policy and Data Protection (`privacy`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Privacy Policy (hero: title, two buttons, date, three facts) | `background-effect` | – | – |
| 2 | Introduction | `wp-block-heading` | – | – |
| 3 | This Privacy Policy describes Our policies and procedures on | `wp-block-paragraph` | – | – |
| 4 | We use Users’ Personal data to provide and improve the produ | `wp-block-paragraph` | – | – |
| 5 | Interpretation and Definitions | `wp-block-heading` | – | – |
| 6 | I. Interpretation | `wp-block-heading` | – | – |
| 7 | The words of which the initial letter is capitalized have me | `wp-block-paragraph` | – | – |
| 8 | II. Definitions | `wp-block-heading` | – | – |
| 9 | For this Privacy Policy: | `wp-block-paragraph` | – | – |
| 10 | “ Account ” means a unique account created for Users to acce | `wp-block-list` | – | – |
| 11 | Collecting and Using Your Personal Data | `wp-block-heading` | – | – |
| 12 | The clauses below mention the types of User data collected b | `wp-block-paragraph` | – | – |
| 13 | Types of Data Collected | `wp-block-heading` | – | – |
| 14 | Among the types of Personal Data that this Website collects, | `wp-block-paragraph` | – | – |
| 15 | I. Personal Data | `wp-block-heading` | – | – |
| 16 | While using our product, We may ask Users to provide Us with | `wp-block-paragraph` | – | – |
| 17 | Email address First name and last name Phone number Address, | `wp-block-list` | – | – |
| 18 | II. Usage Data | `wp-block-heading` | – | – |
| 19 | Usage Data is collected automatically when using the product | `wp-block-paragraph` | – | – |
| 20 | Your Device’s Internet Protocol address (e.g. IP address), B | `wp-block-list` | – | – |
| 21 | When Users access the site by or through a mobile device, We | `wp-block-paragraph` | – | – |
| 22 | We may also collect information that the browser sends whene | `wp-block-paragraph vp-post-3338-text` | – | – |
| 23 | Tracking Technologies and Cookies | `wp-block-heading` | – | – |
| 24 | We use Cookies and similar tracking technologies to track th | `wp-block-paragraph` | – | – |
| 25 | Cookies or Browser Cookies. A cookie is a small file placed  | `wp-block-list` | – | – |
| 26 | Cookies can be “Persistent” or “Session” Cookies. Persistent | `wp-block-paragraph` | – | – |
| 27 | We use both Session and Persistent Cookies for the purposes  | `wp-block-paragraph` | – | – |
| 28 | I. Necessary / Essential Cookies Type : Session Cookies Admi | `wp-block-paragraph` | – | – |
| 29 | II. Cookies Policy / Notice Acceptance Cookies Type : Persis | `wp-block-paragraph` | – | – |
| 30 | III. Functionality Cookies Type : Persistent Cookies Adminis | `wp-block-paragraph` | – | – |
| 31 | IV. Tracking and Performance Cookies Type: Persistent Cookie | `wp-block-paragraph` | – | – |
| 32 | For more information about the cookies we use and your choic | `wp-block-paragraph vp-post-3338-text` | – | – |
| 33 | Use of Your Personal Data | `wp-block-heading` | – | – |
| 34 | The Company may use Personal Data for the following purposes | `wp-block-paragraph` | – | – |
| 35 | To provide and maintain our product , including monitoring t | `wp-block-list` | – | – |
| 36 | We may share Your personal information in the following situ | `wp-block-paragraph` | – | – |
| 37 | With Service Providers : We may share Your personal informat | `wp-block-list vp-post-3338-list` | – | – |
| 38 | Retention of Your Personal Data | `wp-block-heading` | – | – |
| 39 | The Company will retain Your Personal Data only for as long  | `wp-block-paragraph` | – | – |
| 40 | The Company will also retain Usage Data for internal analysi | `wp-block-paragraph vp-post-3338-text` | – | – |
| 41 | Transfer of Your Personal Data | `wp-block-heading` | – | – |
| 42 | Your information, including Personal Data, is processed at t | `wp-block-paragraph` | – | – |
| 43 | Your consent to this Privacy Policy followed by Your submiss | `wp-block-paragraph` | – | – |
| 44 | The Company will take all steps reasonably necessary to ensu | `wp-block-paragraph vp-post-3338-text` | – | – |
| 45 | Disclosure of Your Personal Data | `wp-block-heading` | – | – |
| 46 | Our policy restricts us from disclosing any kind of personal | `wp-block-paragraph` | – | – |
| 47 | 1. Business Transactions | `wp-block-heading` | – | – |
| 48 | If the Company is involved in a merger, acquisition or asset | `wp-block-paragraph` | – | – |
| 49 | 2. Law enforcement | `wp-block-heading` | – | – |
| 50 | Under certain circumstances, the Company may be required to  | `wp-block-paragraph` | – | – |
| 51 | 3. Other legal requirements | `wp-block-heading` | – | – |
| 52 | The Company may disclose Your Personal Data in the good fait | `wp-block-paragraph` | – | – |
| 53 | Comply with a legal obligation Protect and defend the rights | `wp-block-list vp-post-3338-list` | – | – |
| 54 | Security of Your Personal Data | `wp-block-heading` | – | – |
| 55 | The security of Your Personal Data is important to Us, but r | `wp-block-paragraph` | – | – |
| 56 | Detailed Information on the Processing of Your Personal Data | `wp-block-heading` | – | – |
| 57 | The Service Providers We use may have access to Your Persona | `wp-block-paragraph` | – | – |
| 58 | Advertising | `wp-block-heading` | – | – |
| 59 | This type of service allows User Data to be utilized for adv | `wp-block-paragraph vp-post-3338-text-3` | – | – |
| 60 | Google Ad Manager | `wp-block-heading` | – | – |
| 61 | Google Ad Manager is an advertising service provided by Goog | `wp-block-paragraph` | – | – |
| 62 | Users may decide to disable all the DoubleClick Cookies by g | `wp-block-paragraph` | – | – |
| 63 | Personal Data processed: Tracker; Usage Data. | `wp-block-paragraph vp-post-3338-text` | – | – |
| 64 | Twitter Ads | `wp-block-heading` | – | – |
| 65 | Twitter Ad Manager is an advertising service provided by Twi | `wp-block-paragraph` | – | – |
| 66 | Personal Data processed: Tracker; Usage Data. | `wp-block-paragraph vp-post-3338-text-3` | – | – |
| 67 | Analytics | `wp-block-heading` | – | – |
| 68 | The services contained in this section enable the Owner to m | `wp-block-paragraph vp-post-3338-text-3` | – | – |
| 69 | I. Google Analytics: | `wp-block-heading` | – | – |
| 70 | Google Analytics is a web analysis service provided by Googl | `wp-block-paragraph` | – | – |
| 71 | Google may use the Data collected to contextualize and perso | `wp-block-paragraph` | – | – |
| 72 | Personal Data processed: Tracker; Usage Data. | `wp-block-paragraph` | – | – |
| 73 | II. Google Analytics Advertising Reporting Features | `wp-block-heading` | – | – |
| 74 | Google Analytics on this Website has Advertising Reporting F | `wp-block-paragraph` | – | – |
| 75 | Users can opt-out of Google’s use of cookies by visiting Goo | `wp-block-paragraph` | – | – |
| 76 | Personal Data processed: Tracker; unique device identifiers  | `wp-block-paragraph` | – | – |
| 77 | III. Google Analytics Demographics and Interests reports | `wp-block-heading` | – | – |
| 78 | Google Analytics Demographics and Interests reports is a Goo | `wp-block-paragraph` | – | – |
| 79 | Users can opt-out of Google’s use of cookies by visiting Goo | `wp-block-paragraph` | – | – |
| 80 | Personal Data processed: Tracker; unique device identifiers  | `wp-block-paragraph` | – | – |
| 81 | IV. Facebook Ads conversion tracking (Facebook pixel) | `wp-block-heading` | – | – |
| 82 | Facebook Ads conversion tracking (Facebook pixel) is an anal | `wp-block-paragraph` | – | – |
| 83 | Personal Data processed: Tracker; Usage Data. | `wp-block-paragraph` | – | – |
| 84 | V. Hotjar | `wp-block-heading` | – | – |
| 85 | Hotjar is a technology service that helps understand users’  | `wp-block-paragraph` | – | – |
| 86 | Personal Data processed: Tracker; Usage Data. | `wp-block-paragraph` | – | – |
| 87 | Email Marketing | `wp-block-heading` | – | – |
| 88 | We may use Your Personal Data to contact Users with newslett | `wp-block-paragraph` | – | – |
| 89 | Mailchimp | `wp-block-heading` | – | – |
| 90 | Mailchimp is a marketing automation platform designed and de | `wp-block-paragraph` | – | – |
| 91 | Personal Data processed: email address; first name; last nam | `wp-block-paragraph` | – | – |
| 92 | Displaying content from external platforms | `wp-block-heading` | – | – |
| 93 | This type of service allows you to view content hosted on ex | `wp-block-paragraph` | – | – |
| 94 | YouTube video widget (Google LLC) | `wp-block-heading` | – | – |
| 95 | YouTube is a video content visualization service provided by | `wp-block-paragraph` | – | – |
| 96 | Personal Data processed: Tracker; Usage Data. | `wp-block-paragraph` | – | – |
| 97 | Payments | `wp-block-heading` | – | – |
| 98 | We may provide paid products and/or services within the prod | `wp-block-paragraph` | – | – |
| 99 | We will not store or collect Your payment card details. That | `wp-block-paragraph` | – | – |
| 100 | Hosting and backend infrastructure | `wp-block-heading` | – | – |
| 101 | This type of service has the purpose of hosting Data and fil | `wp-block-paragraph` | – | – |
| 102 | WP Engine | `wp-block-heading` | – | – |
| 103 | WP Engine is a website hosting provider aimed at providing m | `wp-block-paragraph` | – | – |
| 104 | Personal Data processed: various types of Data as specified  | `wp-block-paragraph` | – | – |
| 105 | Managing support and contact requests | `wp-block-heading` | – | – |
| 106 | This type of service allows this Website to manage support a | `wp-block-paragraph` | – | – |
| 107 | Help Scout (Help Scout Inc. ) | `wp-block-heading` | – | – |
| 108 | Help Scout is a support and contact request management servi | `wp-block-paragraph` | – | – |
| 109 | Personal Data processed: Data communicated while using the s | `wp-block-paragraph` | – | – |
| 110 | Registration and authentication | `wp-block-heading` | – | – |
| 111 | By registering or authenticating, Users allow this Website t | `wp-block-paragraph` | – | – |
| 112 | I. Facebook Authentication (Meta Platforms, Inc.) | `wp-block-heading` | – | – |
| 113 | Facebook Authentication is a registration and authentication | `wp-block-paragraph` | – | – |
| 114 | Personal Data processed: Tracker; various types of Data as s | `wp-block-paragraph` | – | – |
| 115 | II. Google OAuth (Google LLC) | `wp-block-heading` | – | – |
| 116 | Google OAuth is a registration and authentication service pr | `wp-block-paragraph` | – | – |
| 117 | Personal Data processed: various types of Data as specified  | `wp-block-paragraph` | – | – |
| 118 | III. WordPress.com Single Sign On (Automattic Inc.) | `wp-block-heading` | – | – |
| 119 | WordPress.com Single Sign On is a registration and authentic | `wp-block-paragraph` | – | – |
| 120 | Personal Data processed: Tracker; various types of Data as s | `wp-block-paragraph` | – | – |
| 121 | IV. Facebook Oauth | `wp-block-heading` | – | – |
| 122 | Facebook Oauth is a registration and authentication service  | `wp-block-paragraph` | – | – |
| 123 | Personal Data processed: Tracker; various types of Data. | `wp-block-paragraph` | – | – |
| 124 | Remarketing and behavioral targeting | `wp-block-heading` | – | – |
| 125 | This type of service allows this Website and its partners to | `wp-block-paragraph` | – | – |
| 126 | I. Facebook Custom Audience | `wp-block-heading` | – | – |
| 127 | Facebook Custom Audience is a remarketing and behavioral tar | `wp-block-paragraph` | – | – |
| 128 | Personal Data processed: email address; Tracker. | `wp-block-paragraph` | – | – |
| 129 | II. Facebook Remarketing | `wp-block-heading` | – | – |
| 130 | Facebook Remarketing is a remarketing and behavioural target | `wp-block-paragraph` | – | – |
| 131 | Personal Data processed: Tracker; Usage Data. | `wp-block-paragraph` | – | – |
| 132 | Social features | `wp-block-heading` | – | – |
| 133 | Users may have public profiles that other Users can display. | `wp-block-paragraph` | – | – |
| 134 | Tag Management | `wp-block-heading` | – | – |
| 135 | This type of service helps the Owner to manage the tags or s | `wp-block-paragraph` | – | – |
| 136 | Google Tag Manager (Google LLC) | `wp-block-heading` | – | – |
| 137 | Google Tag Manager is a tag management service provided by G | `wp-block-paragraph` | – | – |
| 138 | Personal Data processed: Usage Data. | `wp-block-paragraph` | – | – |
| 139 | Place of processing: United States – Privacy Policy . | `wp-block-paragraph` | – | – |
| 140 | Traffic optimization and distribution | `wp-block-heading` | – | – |
| 141 | This type of service allows this Website to distribute their | `wp-block-paragraph` | – | – |
| 142 | Cloudflare (Cloudflare Inc.) | `wp-block-heading` | – | – |
| 143 | Cloudflare is a traffic optimization and distribution servic | `wp-block-paragraph` | – | – |
| 144 | Personal Data processed: Tracker; various types of Data as s | `wp-block-paragraph vp-post-3338-text` | – | – |
| 145 | GDPR Policy | `wp-block-heading` | – | – |
| 146 | Legal Basis for Processing Personal Data under GDPR | `wp-block-heading` | – | – |
| 147 | We may process Personal Data under the following conditions: | `wp-block-paragraph` | – | – |
| 148 | Consent : Users have given their consent for processing Pers | `wp-block-list` | – | – |
| 149 | In any case, the Company will gladly help to clarify the spe | `wp-block-paragraph` | – | – |
| 150 | Your Rights | `wp-block-heading` | – | – |
| 151 | The Company undertakes to respect the confidentiality of You | `wp-block-paragraph` | – | – |
| 152 | Users have the right under this Privacy Policy, and by law,  | `wp-block-paragraph` | – | – |
| 153 | Request access to Your Personal Data . The right to access,  | `wp-block-list` | – | – |
| 154 | Exercising Your Data Protection Rights | `wp-block-heading` | – | – |
| 155 | Users may exercise their rights of access, rectification, ca | `wp-block-paragraph` | – | – |
| 156 | Users have the right to complain to a Data Protection Author | `wp-block-paragraph` | – | – |
| 157 | Minor’s Privacy | `wp-block-heading` | – | – |
| 158 | VuloPilot does not address anyone under the age of 13. We do | `wp-block-paragraph` | – | – |
| 159 | If We need to rely on consent as a legal basis for processin | `wp-block-paragraph` | – | – |
| 160 | Dispute Resolution | `wp-block-heading` | – | – |
| 161 | VuloPilot falls under the jurisdiction of Calcutta High Cour | `wp-block-paragraph` | – | – |
| 162 | Links to Other Websites | `wp-block-heading` | – | – |
| 163 | VuloPilot may contain links to other websites that we do not | `wp-block-paragraph` | – | – |
| 164 | We have no control over and assume no responsibility for the | `wp-block-paragraph` | – | – |
| 165 | Changes to Privacy Policy | `wp-block-heading` | – | – |
| 166 | We may update Our Privacy Policy from time to time. We will  | `wp-block-paragraph` | – | – |
| 167 | We will let users know via email and/or a prominent notice o | `wp-block-paragraph` | – | – |
| 168 | Users are advised to review this Privacy Policy periodically | `wp-block-paragraph` | – | – |
| 169 | Contact Us | `wp-block-heading` | – | – |
| 170 | If you have Privacy Policy-related inquiries, questions, com | `wp-block-paragraph` | – | – |
| 171 | VuloPilot Email: contact@vulopilot.com | `wp-block-paragraph` | – | – |
| 172 | Frequently asked questions about VuloPilot privacy policy | `wp-block-heading` | – | – |
| 173 | FAQ: five questions (block vulopilot/faq) | `kit-faq` | – | – |

Setup: the hero row has a top margin of -144px and the hero buttons sit in a plain section without a class, for the same reasons as on Support Policy. The FAQ box is 1140px wide in the theme (`.pg-privacy .kit-faq`), so the FAQ heading has a left padding of 30px on desktop. "Last updated" is in the hero, where the policy text says it is.

### Why Did My Website Traffic Drop? Find the Cause (`problems/low-search-traffic`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your search traffic is lower than it should be. | `kb-row-layout-id2592_ae9a03-94 background-effect` | `problems-low-search-traffic-1` | – |
| 2 | Why is my website getting low search traffic? | `kb-row-layout-id2592_552a9a-33` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2592_784ad2-ab` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2592_536a9b-38` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2592_f0592b-76` | – | – |
| 6 | Get found in Google and Bing. | `kb-row-layout-id2592_cd6f78-55` | `problems-low-search-traffic-2` | – |
| 7 | Content that matches what people search for. | `kb-row-layout-id2592_f8f664-15` | `problems-low-search-traffic-3` | – |
| 8 | Slow pages lose visitors. | `kb-row-layout-id2592_600d42-73` | `problems-low-search-traffic-4` | – |
| 9 | Low Search Traffic: frequently asked questions | `kb-row-layout-id2592_99142f-66 footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2592_232612-67` | – | – |
| 11 | Not Showing on Google → Usually a blocked crawler, a missing | `kb-row-layout-id2592_47c098-97` | – | – |
| 12 | Pages Not Indexed → Check the sitemap, robots.txt, redirects | `kb-row-layout-id2592_063666-99` | – | – |
| 13 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Too Much Manual WordPress Work? Automate It (`problems/manual-website-management`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Too much manual website work. | `kb-row-layout-id2602_78811e-ad background-effect` | `problems-manual-website-management-1` | – |
| 2 | How can I reduce manual website maintenance work? | `kb-row-layout-id2602_50d6d4-c3` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2602_a258ae-38` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2602_815aa1-5e` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2602_858b7f-2b` | – | – |
| 6 | Keep it running by itself. | `kb-row-layout-id2602_9c06c6-03` | `problems-manual-website-management-2` | – |
| 7 | Backups that happen on their own. | `kb-row-layout-id2602_11b1cd-13` | `problems-manual-website-management-3` | – |
| 8 | Less time on every post. | `kb-row-layout-id2602_009095-d0` | `problems-manual-website-management-4` | – |
| 9 | Manual Website Management: frequently asked questions | `kb-row-layout-id2602_136d77-d7 footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2602_aeba0b-36` | – | – |
| 11 | Not Showing on Google → Usually a blocked crawler, a missing | `kb-row-layout-id2602_e22453-a7` | – | – |
| 12 | Pages Not Indexed → Check the sitemap, robots.txt, redirects | `kb-row-layout-id2602_59b382-f7` | – | – |
| 13 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Not Showing Up in ChatGPT or AI Search? 8 Fixes (`problems/not-appearing-in-ai-search`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | You are not appearing in AI search. | `kb-row-layout-id2586_786e8a-de background-effect` | `problems-not-appearing-in-ai-search-1` | – |
| 2 | Why does my business not appear in ChatGPT or AI search answers? | `kb-row-layout-id2586_5ec3b8-6d` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2586_9569c8-8e` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2586_7c47d5-9d` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2586_7ca324-e5` | – | – |
| 6 | Be the answer AI assistants quote. | `kb-row-layout-id2586_1005d8-be` | `problems-not-appearing-in-ai-search-2` | – |
| 7 | Write pages that are easy to quote. | `kb-row-layout-id2586_75b0a6-b0` | `problems-not-appearing-in-ai-search-3` | – |
| 8 | AI answers start with search basics. | `kb-row-layout-id2586_b0c14a-26` | `problems-not-appearing-in-ai-search-4` | – |
| 9 | Not Appearing in AI Search: frequently asked questions | `kb-row-layout-id2586_f25afd-0d footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2586_b399a2-74` | – | – |
| 11 | Not Showing on Google → Usually a blocked crawler, a missing | `kb-row-layout-id2586_611b22-52` | – | – |
| 12 | Poor Core Web Vitals → See which of the three vitals is fail | `kb-row-layout-id2586_7e4f1c-b5` | – | – |
| 13 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### WordPress Site Not Showing on Google? 7 Causes & Fixes (`problems/not-showing-on-google`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your site is not showing on Google. | `kb-row-layout-id2579_4fa4f2-62 background-effect` | `problems-not-showing-on-google-1` | – |
| 2 | Why is my website not showing on Google? | `kb-row-layout-id2579_7fbe3a-01` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2579_cb6539-b7` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2579_be93e4-df` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2579_7df6ca-92` | – | – |
| 6 | Get found in Google and Bing. | `kb-row-layout-id2579_3e7bea-eb` | `problems-not-showing-on-google-2` | – |
| 7 | Slow pages get crawled less. | `kb-row-layout-id2579_4bad1f-ff` | `problems-not-showing-on-google-3` | – |
| 8 | Give Google pages worth ranking. | `kb-row-layout-id2579_ff1745-51` | `problems-not-showing-on-google-4` | – |
| 9 | Not Showing on Google: frequently asked questions | `kb-row-layout-id2579_035f6c-43 footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2579_a4e6ea-a0` | – | – |
| 11 | Website Too Slow → Find out whether the server, images, scri | `kb-row-layout-id2579_7f0dd9-f6` | – | – |
| 12 | Poor Core Web Vitals → See which of the three vitals is fail | `kb-row-layout-id2579_c8ca8c-9e` | – | – |
| 13 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### WordPress Pages Not Indexed? How to Fix It (`problems/pages-not-indexed`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your pages are not getting indexed. | `kb-row-layout-id2588_862695-c5 background-effect` | `problems-pages-not-indexed-1` | – |
| 2 | Why are my pages not being indexed? | `kb-row-layout-id2588_1b4517-54` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2588_95246e-a7` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2588_1415c7-b0` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2588_3d53f3-77` | – | – |
| 6 | Get found in Google and Bing. | `kb-row-layout-id2588_6426e1-d2` | `problems-pages-not-indexed-2` | – |
| 7 | Spot indexing problems as they appear. | `kb-row-layout-id2588_62f95c-f7` | `problems-pages-not-indexed-3` | – |
| 8 | Fast pages get crawled more. | `kb-row-layout-id2588_3c81b4-d8` | `problems-pages-not-indexed-4` | – |
| 9 | Pages Not Indexed: frequently asked questions | `kb-row-layout-id2588_f95845-51 footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2588_234f9d-b6` | – | – |
| 11 | Not Showing on Google → Usually a blocked crawler, a missing | `kb-row-layout-id2588_0314a2-3a` | – | – |
| 12 | Poor Core Web Vitals → See which of the three vitals is fail | `kb-row-layout-id2588_2693ba-ee` | – | – |
| 13 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Failing Core Web Vitals in WordPress? How to Fix Them (`problems/poor-core-web-vitals`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your Core Web Vitals are failing. | `kb-row-layout-id2590_40e42c-31 background-effect` | `problems-poor-core-web-vitals-1` | – |
| 2 | How do I fix failing Core Web Vitals? | `kb-row-layout-id2590_e6b4e3-3b` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2590_f5a9d8-8b` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2590_ccae6f-5d` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2590_f8c1c6-b7` | – | – |
| 6 | All three vitals, on one screen. | `kb-row-layout-id2590_7da1a5-c0` | `problems-poor-core-web-vitals-2` | – |
| 7 | Fix with confidence, backups included. | `kb-row-layout-id2590_1211ae-a5` | `problems-poor-core-web-vitals-3` | – |
| 8 | Fast pages still need to be found. | `kb-row-layout-id2590_ccc3b4-65` | `problems-poor-core-web-vitals-4` | – |
| 9 | Poor Core Web Vitals: frequently asked questions | `kb-row-layout-id2590_ef0f44-0b footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2590_40f644-c4` | – | – |
| 11 | Not Showing on Google → Usually a blocked crawler, a missing | `kb-row-layout-id2590_f3b119-6e` | – | – |
| 12 | Pages Not Indexed → Check the sitemap, robots.txt, redirects | `kb-row-layout-id2590_9e4318-d9` | – | – |
| 13 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Why Is My WordPress Site Not Ranking? 10 Fixes (`problems/poor-search-rankings`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your pages rank lower than they deserve. | `kb-row-layout-id2594_970044-76 background-effect` | `problems-poor-search-rankings-1` | – |
| 2 | How do I improve my pages’ search rankings? | `kb-row-layout-id2594_39c905-d1` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2594_177fbe-3a` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2594_fa16cd-5d` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2594_dbb8b9-f1` | – | – |
| 6 | Get found in Google and Bing. | `kb-row-layout-id2594_05c09b-ad` | `problems-poor-search-rankings-2` | – |
| 7 | Fix duplicate titles and weak pages. | `kb-row-layout-id2594_6ed497-0c` | `problems-poor-search-rankings-3` | – |
| 8 | Be the answer AI assistants quote. | `kb-row-layout-id2594_f588a4-e8` | `problems-poor-search-rankings-4` | – |
| 9 | Poor Search Rankings: frequently asked questions | `kb-row-layout-id2594_bdaa92-ee footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2594_f7cede-2d` | – | – |
| 11 | Not Showing on Google → Usually a blocked crawler, a missing | `kb-row-layout-id2594_a24242-5d` | – | – |
| 12 | Pages Not Indexed → Check the sitemap, robots.txt, redirects | `kb-row-layout-id2594_ee0d80-11` | – | – |
| 13 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Why Is My WooCommerce Store Slow? Causes & Fixes (`problems/slow-woocommerce-store`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your WooCommerce store is slow. | `kb-row-layout-id2600_5aa0ee-e1 background-effect` | `problems-slow-woocommerce-store-1` | – |
| 2 | Why is my WooCommerce store slow? | `kb-row-layout-id2600_9134d8-4e` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2600_097dff-98` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2600_37f967-2d` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2600_31744a-01` | – | – |
| 6 | Slow pages cost orders. | `kb-row-layout-id2600_e1c33c-a3` | `problems-slow-woocommerce-store-2` | – |
| 7 | Every product page, checked for you. | `kb-row-layout-id2600_2a9c6d-76` | `problems-slow-woocommerce-store-3` | – |
| 8 | A lighter database, a faster store. | `kb-row-layout-id2600_3f652c-9b` | `problems-slow-woocommerce-store-4` | – |
| 9 | Slow WooCommerce Store: frequently asked questions | `kb-row-layout-id2600_c4fd10-b0 footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2600_859c7d-a6` | – | – |
| 11 | Not Showing on Google → Usually a blocked crawler, a missing | `kb-row-layout-id2600_8e40e1-a8` | – | – |
| 12 | Pages Not Indexed → Check the sitemap, robots.txt, redirects | `kb-row-layout-id2600_f9dbbd-4c` | – | – |
| 13 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### WordPress Site Health Issues (`problems/website-health-issues`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | WordPress is reporting health issues. | `kb-row-layout-id2598_4126f2-9a background-effect` | `problems-website-health-issues-1` | – |
| 2 | How do I fix WordPress Site Health issues? | `kb-row-layout-id2598_e78652-fa` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2598_a5b564-31` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2598_c3ca6c-12` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2598_e496b5-85` | – | – |
| 6 | A checkup for WordPress itself, with backups built in. | `kb-row-layout-id2598_bc6fc4-a1` | `problems-website-health-issues-2` | – |
| 7 | Keep it healthy by itself. | `kb-row-layout-id2598_71b12c-d6` | `problems-website-health-issues-3` | – |
| 8 | A healthy site is a protected one. | `kb-row-layout-id2598_d89250-3a` | `problems-website-health-issues-4` | – |
| 9 | Website Health Issues: frequently asked questions | `kb-row-layout-id2598_3352a5-20 footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2598_596db8-ae` | – | – |
| 11 | Not Showing on Google → Usually a blocked crawler, a missing | `kb-row-layout-id2598_934782-fb` | – | – |
| 12 | Pages Not Indexed → Check the sitemap, robots.txt, redirects | `kb-row-layout-id2598_006aa3-a0` | – | – |
| 13 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Common WordPress Security Issues and How to Fix Them (`problems/website-security-issues`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your site has security issues. | `kb-row-layout-id2596_6ab1a5-71 background-effect` | `problems-website-security-issues-1` | – |
| 2 | What should I do if my WordPress site has security issues? | `kb-row-layout-id2596_a70aa3-f4` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2596_9ae08b-e1` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2596_1033a2-54` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2596_1fe9d6-43` | – | – |
| 6 | Spot the weak points before attackers do. | `kb-row-layout-id2596_414162-73` | `problems-website-security-issues-2` | – |
| 7 | Backups you can actually restore. | `kb-row-layout-id2596_810cb7-65` | `problems-website-security-issues-3` | – |
| 8 | Stay protected without remembering to check. | `kb-row-layout-id2596_e02c59-1e` | `problems-website-security-issues-4` | – |
| 9 | Website Security Issues: frequently asked questions | `kb-row-layout-id2596_1eab7b-39 footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2596_f11cf3-62` | – | – |
| 11 | Not Showing on Google → Usually a blocked crawler, a missing | `kb-row-layout-id2596_24bede-2b` | – | – |
| 12 | Pages Not Indexed → Check the sitemap, robots.txt, redirects | `kb-row-layout-id2596_e58ff9-02` | – | – |
| 13 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Why Is My WordPress Site So Slow? Causes & Fixes (`problems/website-too-slow`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your website feels too slow. | `kb-row-layout-id2581_b00010-72 background-effect` | `problems-website-too-slow-1` | – |
| 2 | Why is my WordPress website so slow? | `kb-row-layout-id2581_b00018-9a` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2581_b00032-a0` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2581_b00058-62` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2581_b00062-f6` | – | – |
| 6 | A speedometer for your website, plus what to fix first. | `kb-row-layout-id2581_b00074-b2` | `problems-website-too-slow-2` | – |
| 7 | A bloated WordPress is a slow one. | `kb-row-layout-id2581_b00089-dd` | `problems-website-too-slow-3` | – |
| 8 | Catch slowdowns before visitors do. | `kb-row-layout-id2581_b00104-08` | `problems-website-too-slow-4` | – |
| 9 | Website Too Slow: frequently asked questions | `kb-row-layout-id2581_b00109-c1 footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2581_b00112-30` | – | – |
| 11 | Not Showing on Google → Usually a blocked crawler, a missing | `kb-row-layout-id2581_b00122-a2` | – | – |
| 12 | Poor Core Web Vitals → See which of the three vitals is fail | `kb-row-layout-id2581_b00132-14` | – | – |
| 13 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Common WordPress Problems and How to Fix Them (`problems`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | – | – | `for-1` | – |
| 2 | Start from the problem you have. | `kb-row-layout-id2577_f757d4-b4` | – | – |
| 3 | Eleven problems. One route. | `kb-row-layout-id2577_155fef-8b` | – | – |
| 4 | The full map, by outcome. | `kb-row-layout-id2577_b3c108-b9` | – | – |
| 5 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Refund Policy (`refund-policy`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Refund Policy | `kb-row-layout-id361_8b6d17-05 background-effect` | – | – |
| 2 | VuloPilot offers a 15-day refund policy from the date of pur | `wp-block-paragraph` | – | – |
| 3 | VuloPilot is designed to work as an AI Operating System for  | `wp-block-paragraph` | – | – |
| 4 | If you experience a problem, our support team will work with | `wp-block-paragraph` | – | – |
| 5 | Please note that refund requests must be submitted within 15 | `wp-block-paragraph` | – | – |
| 6 | To request a refund, please contact us through our refund re | `wp-block-paragraph` | – | – |
| 7 | Refund Eligibility | `wp-block-heading` | – | – |
| 8 | Before requesting a refund, please take the following steps: | `wp-block-paragraph` | – | – |
| 9 | Review the VuloPilot documentation and available tutorials t | `wp-block-list` | – | – |
| 10 | Refunds for technical issues will only be considered after w | `wp-block-paragraph` | – | – |
| 11 | If our support team is unable to resolve a genuine issue tha | `wp-block-paragraph` | – | – |
| 12 | When a Refund May Be Granted | `wp-block-heading` | – | – |
| 13 | A refund may be approved when: | `wp-block-paragraph` | – | – |
| 14 | VuloPilot is substantially non-functional due to a product-r | `wp-block-list` | – | – |
| 15 | Refund eligibility is determined based on the specific circu | `wp-block-paragraph` | – | – |
| 16 | Issues That Do Not Automatically Qualify for a Refund | `wp-block-heading` | – | – |
| 17 | Not every error or difficulty indicates that VuloPilot is de | `wp-block-paragraph` | – | – |
| 18 | Incorrect WordPress configuration. Hosting or server limitat | `wp-block-list` | – | – |
| 19 | In such cases, our support team will first attempt to identi | `wp-block-paragraph` | – | – |
| 20 | Refund Request Rejections | `wp-block-heading` | – | – |
| 21 | Although refund requests can be submitted for paid VuloPilot | `wp-block-paragraph` | – | – |
| 22 | Discounted Purchases: Products purchased using a special dis | `wp-block-list` | – | – |
| 23 | Before Purchasing VuloPilot | `wp-block-heading` | – | – |
| 24 | If you are unsure whether VuloPilot is suitable for your Wor | `wp-block-paragraph` | – | – |
| 25 | Our team can help clarify: | `wp-block-paragraph` | – | – |
| 26 | Which VuloPilot features are included in your plan. Whether  | `wp-block-list` | – | – |
| 27 | Refund Processing | `wp-block-heading` | – | – |
| 28 | Once a refund has been approved, it will generally be proces | `wp-block-paragraph` | – | – |
| 29 | For customers in India, GST charges are non-refundable . | `wp-block-paragraph` | – | – |
| 30 | Any transaction or payment-processing fees deducted by the p | `wp-block-paragraph` | – | – |
| 31 | VuloPilot reserves the right to deny a refund where there is | `wp-block-paragraph` | – | – |
| 32 | Effect of a Refund | `wp-block-heading` | – | – |
| 33 | By requesting and receiving a refund, you agree to: | `wp-block-paragraph` | – | – |
| 34 | Stop using VuloPilot immediately. Deactivate and remove Vulo | `wp-block-list` | – | – |
| 35 | Once a refund has been issued, the refunded license may be d | `wp-block-paragraph` | – | – |
| 36 | VuloPilot reserves the right to review each refund request i | `wp-block-paragraph` | – | – |
| 37 | If you believe VuloPilot is genuinely not functioning as des | `wp-block-paragraph` | – | – |
| 38 | ↺ shared pattern: **Wp block paragraph section** (edit in Appearance → Patterns) | – | – | – |

The space above each section heading is its top padding (32px), because the site sets heading margins to 0.

### VuloPilot Refund Request (`refund-request`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Request a Refund | `kb-row-layout-id3296_f171cb-68 has-ast-global-color-4-background-color kt-row-has-bg` | – | – |
| 2 | – | `vuloform-wrap vuloform\u002d\u002dlabels-top vuloform\u002d\u002dspacing-normal vuloform\u002d\u002dbutton-left` | – | – |

### AI Search Optimization Tool for WordPress (`solutions/ai-search-optimization`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Get shown in AI answers, not just Google results. | `kb-row-layout-id2539_f96120-f0 background-effect` | `solutions-ai-search-optimization-1` | – |
| 2 | What is AI search optimization? | `kb-row-layout-id2539_b2b21a-fe` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2539_6d6fb4-4a` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2539_8ecd2e-7a` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2539_e76ce3-22` | – | – |
| 6 | Be the answer AI assistants quote. | `kb-row-layout-id2539_988de1-c8` | `solutions-ai-search-optimization-2` | – |
| 7 | Write pages that are easy to quote. | `kb-row-layout-id2539_15f5d1-33` | `solutions-ai-search-optimization-3` | – |
| 8 | AI answers start with search basics. | `kb-row-layout-id2539_e9a414-c8` | `solutions-ai-search-optimization-4` | – |
| 9 | AI search optimization: frequently asked questions | `kb-row-layout-id2539_a45298-0c footer-fqa-section-wrapper` | – | – |
| 10 | Website Audit | `kb-row-layout-id2539_2871e9-5b` | – | – |
| 11 | Keep exploring | `kb-row-layout-id2539_4ef8f0-f9` | – | – |
| 12 | Get found on Google | `kb-row-layout-id2539_9cbfdf-1b` | – | – |
| 13 | Stay safe and healthy | `kb-row-layout-id2539_47ffc0-5b` | – | – |
| 14 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### AEO Tool for WordPress (`solutions/answer-engine-optimization`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Be the answer, not just a result. | `kb-row-layout-id2535_49af17-ab background-effect` | `solutions-answer-engine-optimization-1` | – |
| 2 | What is Answer Engine Optimization (AEO)? | `kb-row-layout-id2535_331ca2-1b` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2535_8e11fc-5b` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2535_536419-d1` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2535_805024-f5` | – | – |
| 6 | Check every page is ready to be the answer. | `kb-row-layout-id2535_094f7d-fb` | `solutions-answer-engine-optimization-2` | – |
| 7 | Write answers worth picking. | `kb-row-layout-id2535_ec76a3-e9` | `solutions-answer-engine-optimization-3` | – |
| 8 | An answer has to be found first. | `kb-row-layout-id2535_4f2b39-f2` | `solutions-answer-engine-optimization-4` | – |
| 9 | Answer Engine Optimization: frequently asked questions | `kb-row-layout-id2535_d7d9e6-0e footer-fqa-section-wrapper` | – | – |
| 10 | Generative Engine Optimization | `kb-row-layout-id2535_4c55ec-bc` | – | – |
| 11 | Keep exploring | `kb-row-layout-id2535_1dec17-a2` | – | – |
| 12 | Get found on Google | `kb-row-layout-id2535_276cbe-04` | – | – |
| 13 | Stay safe and healthy | `kb-row-layout-id2535_3a655b-f5` | – | – |
| 14 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Core Web Vitals Plugin for WordPress (`solutions/core-web-vitals`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Core Web Vitals in plain English. | `kb-row-layout-id2531_1d5ad6-2d background-effect` | `solutions-core-web-vitals-1` | – |
| 2 | What are Core Web Vitals? | `kb-row-layout-id2531_54a736-cd` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2531_c9195d-cb` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2531_935261-32` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2531_d0999f-0b` | – | – |
| 6 | All three vitals, on one screen. | `kb-row-layout-id2531_ccdb53-70` | `solutions-core-web-vitals-2` | – |
| 7 | Fix with confidence, backups included. | `kb-row-layout-id2531_f69198-0e` | `solutions-core-web-vitals-3` | – |
| 8 | Fast pages still need to be found. | `kb-row-layout-id2531_452ebb-17` | `solutions-core-web-vitals-4` | – |
| 9 | Core Web Vitals: frequently asked questions | `kb-row-layout-id2531_ed9731-80 footer-fqa-section-wrapper` | – | – |
| 10 | Website Performance | `kb-row-layout-id2531_2e67b5-a7` | – | – |
| 11 | Keep exploring | `kb-row-layout-id2531_737f03-72` | – | – |
| 12 | Get found on Google | `kb-row-layout-id2531_ed7ae2-28` | – | – |
| 13 | Stay safe and healthy | `kb-row-layout-id2531_387ea6-53` | – | – |
| 14 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### GEO Tool for WordPress (`solutions/generative-engine-optimization`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Generative Engine Optimization, made practical. | `kb-row-layout-id2537_07565e-52 background-effect` | `solutions-generative-engine-optimization-1` | – |
| 2 | What is Generative Engine Optimization (GEO)? | `kb-row-layout-id2537_bc7c75-50` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2537_10dd10-b7` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2537_287de4-c0` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2537_de6552-8f` | – | – |
| 6 | Six GEO signals, scored on every page. | `kb-row-layout-id2537_4918db-04` | `solutions-generative-engine-optimization-2` | – |
| 7 | Rewrite pages AI can use. | `kb-row-layout-id2537_9eabb5-b4` | `solutions-generative-engine-optimization-3` | – |
| 8 | Keep GEO scores honest by itself. | `kb-row-layout-id2537_1c39be-b8` | `solutions-generative-engine-optimization-4` | – |
| 9 | Generative Engine Optimization: frequently asked questions | `kb-row-layout-id2537_5fe4a9-42 footer-fqa-section-wrapper` | – | – |
| 10 | AI Search Optimization | `kb-row-layout-id2537_584ad9-40` | – | – |
| 11 | Keep exploring | `kb-row-layout-id2537_21e666-31` | – | – |
| 12 | Get found on Google | `kb-row-layout-id2537_461676-8c` | – | – |
| 13 | Stay safe and healthy | `kb-row-layout-id2537_049c46-0d` | – | – |
| 14 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Free WordPress SEO Audit Tool (`solutions/seo-audit`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | An SEO audit of every page, ranked by what to fix first. | `kb-row-layout-id2543_fb57bb-38 background-effect` | `solutions-seo-audit-1` | – |
| 2 | How do you run an SEO audit on a WordPress site? | `kb-row-layout-id2543_5b186a-8b` | – | – |
| 3 | The audit problem you are probably living with. | `kb-row-layout-id2543_c4243e-27` | – | – |
| 4 | Scan. Fix. Prove it. | `kb-row-layout-id2543_a53c61-82` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2543_5afb05-d5` | – | – |
| 6 | Every SEO problem, scored and ranked. | `kb-row-layout-id2543_85b2ad-03` | `solutions-seo-audit-2` | – |
| 7 | Slow pages hurt rankings too. Audit speed alongside. | `kb-row-layout-id2543_8ce3df-ea` | `solutions-seo-audit-3` | – |
| 8 | Audit on a schedule, not once a year. | `kb-row-layout-id2543_3bc531-c0` | `solutions-seo-audit-4` | – |
| 9 | SEO audit: frequently asked questions | `kb-row-layout-id2543_30f357-a7 footer-fqa-section-wrapper` | – | – |
| 10 | WordPress SEO | `kb-row-layout-id2543_b89c73-5a` | – | – |
| 11 | Keep exploring | `kb-row-layout-id2543_6e5a59-75` | – | – |
| 12 | Get found on Google | `kb-row-layout-id2543_e81d6c-45` | – | – |
| 13 | Stay safe and healthy | `kb-row-layout-id2543_0f4e1b-63` | – | – |
| 14 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### WordPress Website Audit Tool (`solutions/website-audit`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | One audit for your whole website. | `kb-row-layout-id2541_0e8539-2d background-effect` | `solutions-website-audit-1` | – |
| 2 | What does a full website audit cover? | `kb-row-layout-id2541_960e00-fa` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2541_a426a8-9a` | – | – |
| 4 | One scan. One list. One answer. | `kb-row-layout-id2541_8c6272-d3` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2541_3ff018-4f` | – | – |
| 6 | A checkup for WordPress itself, with backups built in. | `kb-row-layout-id2541_e25455-be` | `solutions-website-audit-2` | – |
| 7 | A speedometer for your website, plus what to fix first. | `kb-row-layout-id2541_7ee021-ed` | `solutions-seo-audit-3` | – |
| 8 | Spot the weak points before attackers do. | `kb-row-layout-id2541_c95c06-d6` | `solutions-website-audit-3` | – |
| 9 | Website audit: frequently asked questions | `kb-row-layout-id2541_59ec56-07 footer-fqa-section-wrapper` | – | – |
| 10 | SEO Audit | `kb-row-layout-id2541_b55f4a-aa` | – | – |
| 11 | Keep exploring | `kb-row-layout-id2541_68ae91-ac` | – | – |
| 12 | Get found on Google | `kb-row-layout-id2541_e9f68f-fa` | – | – |
| 13 | Stay safe and healthy | `kb-row-layout-id2541_45e33c-61` | – | – |
| 14 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Automate WordPress Maintenance (`solutions/website-automation`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | A website that looks after itself. | `kb-row-layout-id2523_d0d90c-fb background-effect` | `solutions-website-automation-1` | – |
| 2 | How can I automate WordPress website maintenance? | `kb-row-layout-id2523_b01f85-d5` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2523_40e344-6a` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2523_4e1a3f-b3` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2523_99ce07-49` | – | – |
| 6 | Keep it running by itself. | `kb-row-layout-id2523_698a66-7f` | `for-woocommerce-stores-2` | – |
| 7 | Backups that happen on their own. | `kb-row-layout-id2523_796da1-64` | `solutions-website-automation-2` | – |
| 8 | Protection that never takes a day off. | `kb-row-layout-id2523_a6594f-bb` | `solutions-website-automation-3` | – |
| 9 | Website Automation: frequently asked questions | `kb-row-layout-id2523_93c6c8-ce footer-fqa-section-wrapper` | – | – |
| 10 | WooCommerce SEO | `kb-row-layout-id2523_bf6a22-f4` | – | – |
| 11 | Keep exploring | `kb-row-layout-id2523_e5505a-f3` | – | – |
| 12 | Get found on Google | `kb-row-layout-id2523_525049-9c` | – | – |
| 13 | Stay safe and healthy | `kb-row-layout-id2523_0756d7-74` | – | – |
| 14 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### WordPress Site Health Monitoring & Backups (`solutions/website-health`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Know your website is actually healthy. | `kb-row-layout-id2527_b3bdcd-dc background-effect` | `solutions-website-health-1` | – |
| 2 | How do I check if my WordPress site is healthy? | `kb-row-layout-id2527_f9cb69-71` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2527_97d5fe-70` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2527_5a4153-1a` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2527_1548c4-ba` | – | – |
| 6 | A checkup for WordPress itself, with backups built in. | `kb-row-layout-id2527_f00948-22` | `solutions-website-health-2` | – |
| 7 | Keep it healthy by itself. | `kb-row-layout-id2527_394e7c-44` | `solutions-website-health-3` | – |
| 8 | A healthy site is a protected one. | `kb-row-layout-id2527_afc8e4-af` | `solutions-website-health-4` | – |
| 9 | Website Health: frequently asked questions | `kb-row-layout-id2527_7b75c5-3f footer-fqa-section-wrapper` | – | – |
| 10 | WordPress Security | `kb-row-layout-id2527_a70c52-08` | – | – |
| 11 | Keep exploring | `kb-row-layout-id2527_824434-27` | – | – |
| 12 | Get found on Google | `kb-row-layout-id2527_05dfc4-6b` | – | – |
| 13 | Stay safe and healthy | `kb-row-layout-id2527_8838c1-25` | – | – |
| 14 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### WordPress Performance Plugin (`solutions/website-performance`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | The WordPress performance plugin that tells you what to fix first. | `kb-row-layout-id2533_657e5b-1d background-effect` | `solutions-website-performance-1` | – |
| 2 | What does a WordPress performance plugin do? | `kb-row-layout-id2533_243fec-37` | – | – |
| 3 | Why speeding up WordPress usually goes wrong. | `kb-row-layout-id2533_9edcf7-38` | – | – |
| 4 | Every fix ranked by seconds saved. | `kb-row-layout-id2533_4362ad-88` | – | – |
| 5 | Everything that keeps your site fast. | `kb-row-layout-id2533_bb4469-2e` | – | – |
| 6 | One score, one clear next step. | `kb-row-layout-id2533_53f655-41` | `solutions-website-performance-2` | – |
| 7 | Stay fast after the fix. | `kb-row-layout-id2533_06cbfa-aa` | `solutions-website-performance-3` | – |
| 8 | Speed up safely, with a backup behind you. | `kb-row-layout-id2533_9fd94e-f4` | `solutions-website-performance-4` | – |
| 9 | Choosing a WordPress performance plugin: FAQ | `kb-row-layout-id2533_d53537-8b footer-fqa-section-wrapper` | – | – |
| 10 | Answer Engine Optimization | `kb-row-layout-id2533_69aa4c-88` | – | – |
| 11 | Keep exploring | `kb-row-layout-id2533_dd98f0-d5` | – | – |
| 12 | Get found on Google | `kb-row-layout-id2533_c631ea-55` | – | – |
| 13 | Stay safe and healthy | `kb-row-layout-id2533_7ca9d8-cc` | – | – |
| 14 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### WooCommerce SEO Audit (`solutions/woocommerce-seo`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | WooCommerce SEO that protects your sales. | `kb-row-layout-id2525_d7419c-d0 background-effect` | `solutions-woocommerce-seo-1` | – |
| 2 | How do I improve SEO for a WooCommerce store? | `kb-row-layout-id2525_a0f51f-e5` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2525_52f4ac-15` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2525_b9f1c7-59` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2525_72cce4-2f` | – | – |
| 6 | Every product page, checked for you. | `kb-row-layout-id2525_c4ba30-78` | `solutions-woocommerce-seo-2` | – |
| 7 | Get products found in Google and Bing. | `kb-row-layout-id2525_9e638b-4e` | `solutions-woocommerce-seo-3` | – |
| 8 | Product copy that sells and ranks. | `kb-row-layout-id2525_765235-2d` | `solutions-woocommerce-seo-4` | – |
| 9 | WooCommerce SEO: frequently asked questions | `kb-row-layout-id2525_768b52-89 footer-fqa-section-wrapper` | – | – |
| 10 | Website Health | `kb-row-layout-id2525_78e115-78` | – | – |
| 11 | Keep exploring | `kb-row-layout-id2525_fc3246-20` | – | – |
| 12 | Get found on Google | `kb-row-layout-id2525_6b7389-48` | – | – |
| 13 | Stay safe and healthy | `kb-row-layout-id2525_763311-5c` | – | – |
| 14 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### WordPress Site Health Monitoring & Backups (`solutions/wordpress-security`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | WordPress security without the jargon. | `kb-row-layout-id2529_d09bc2-6f background-effect` | `solutions-wordpress-security-1` | – |
| 2 | How do I secure a WordPress website? | `kb-row-layout-id2529_270f1f-aa` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2529_bd19c0-06` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2529_a942ff-36` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2529_e9b797-67` | – | – |
| 6 | Spot the weak points before attackers do. | `kb-row-layout-id2529_442161-c9` | `solutions-wordpress-security-2` | – |
| 7 | Backups you can actually restore. | `kb-row-layout-id2529_5c367d-83` | `solutions-wordpress-security-3` | – |
| 8 | Stay protected without remembering to check. | `kb-row-layout-id2529_390184-cd` | `solutions-wordpress-security-4` | – |
| 9 | WordPress security: frequently asked questions | `kb-row-layout-id2529_9fa1f0-81 footer-fqa-section-wrapper` | – | – |
| 10 | Core Web Vitals | `kb-row-layout-id2529_a25a98-16` | – | – |
| 11 | Keep exploring | `kb-row-layout-id2529_373122-a2` | – | – |
| 12 | Get found on Google | `kb-row-layout-id2529_907231-9d` | – | – |
| 13 | Stay safe and healthy | `kb-row-layout-id2529_8af422-0b` | – | – |
| 14 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### WordPress SEO Tool (`solutions/wordpress-seo`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | WordPress SEO for Google, and the AI answers built on it. | `kb-row-layout-id2545_883395-0d background-effect` | `solutions-wordpress-seo-1` | – |
| 2 | What is the best way to do SEO on WordPress? | `kb-row-layout-id2545_bbe501-06` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2545_3b1614-1f` | – | – |
| 4 | Found. Understood. Clicked. | `kb-row-layout-id2545_820901-20` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2545_478c41-5f` | – | – |
| 6 | Get found in Google and Bing. | `kb-row-layout-id2545_fcc637-68` | `solutions-wordpress-seo-2` | – |
| 7 | A speedometer for your website, plus what to fix first. | `kb-row-layout-id2545_b7a438-41` | `solutions-wordpress-seo-3` | – |
| 8 | Keep it running by itself. | `kb-row-layout-id2545_9339a6-0f` | `solutions-wordpress-seo-4` | – |
| 9 | WordPress SEO: frequently asked questions | `kb-row-layout-id2545_66c569-0a footer-fqa-section-wrapper` | – | – |
| 10 | Website Automation | `kb-row-layout-id2545_efc774-75` | – | – |
| 11 | Keep exploring | `kb-row-layout-id2545_20aa1f-f3` | – | – |
| 12 | Get found on Google | `kb-row-layout-id2545_9bab95-9b` | – | – |
| 13 | Stay safe and healthy | `kb-row-layout-id2545_36982e-9c` | – | – |
| 14 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Fix Common WordPress Website Problems (`solutions`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | – | – | `for-1` | – |
| 2 | Know what is wrong, not what it is called? | `kb-row-layout-id2239_1d3119-04` | – | – |
| 3 | Twelve solutions. One route. | `kb-row-layout-id2239_2d46df-e6` | – | – |
| 4 | The full map, by outcome. | `kb-row-layout-id2239_dfe5ad-d4` | – | – |
| 5 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Support policy (`support-policy`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Support Policy (hero: title, two buttons, three facts) | `background-effect` | – | – |
| 2 | Introduction | `wp-block-heading` | – | – |
| 3 | Welcome to the VuloPilot Support Policy. | `wp-block-paragraph` | – | – |
| 4 | VuloPilot is an AI Operating System for WordPress designed t | `wp-block-paragraph` | – | – |
| 5 | By using VuloPilot and our website, you agree to the terms o | `wp-block-paragraph` | – | – |
| 6 | We may update this policy from time to time. We recommend ch | `wp-block-paragraph` | – | – |
| 7 | General Overview | `wp-block-heading` | – | – |
| 8 | This policy explains: | `wp-block-paragraph` | – | – |
| 9 | Support availability and response-time expectations The type | `wp-block-list` | – | – |
| 10 | Support Availability | `wp-block-heading` | – | – |
| 11 | VuloPilot users receive technical support for issues related | `wp-block-paragraph` | – | – |
| 12 | Support Hours: Monday to Friday, 10:00 AM – 8:00 PM IST (UTC | `wp-block-list` | – | – |
| 13 | We aim to respond to support requests as quickly as possible | `wp-block-paragraph` | – | – |
| 14 | Simple questions and common configuration issues can general | `wp-block-paragraph` | – | – |
| 15 | Product Documentation | `wp-block-heading` | – | – |
| 16 | VuloPilot provides documentation and resources to help you g | `wp-block-paragraph` | – | – |
| 17 | Documentation may include: | `wp-block-paragraph` | – | – |
| 18 | Product overview and feature information Installation and se | `wp-block-list` | – | – |
| 19 | Before contacting support, we recommend reviewing the releva | `wp-block-paragraph` | – | – |
| 20 | Support Channels & Site Access Policy | `wp-block-heading` | – | – |
| 21 | Official Technical Support | `wp-block-heading` | – | – |
| 22 | Technical support is provided exclusively by the VuloPilot s | `wp-block-paragraph` | – | – |
| 23 | We also provide pre-sales assistance through our available c | `wp-block-paragraph` | – | – |
| 24 | Technical support is not provided through Facebook, WhatsApp | `wp-block-paragraph` | – | – |
| 25 | Our social communities may be used for discussions, feedback | `wp-block-paragraph` | – | – |
| 26 | Site Access for Troubleshooting | `wp-block-heading` | – | – |
| 27 | In some cases, our support team may need temporary access to | `wp-block-paragraph` | – | – |
| 28 | If access is required: | `wp-block-paragraph` | – | – |
| 29 | We may request temporary WordPress administrator or other ap | `wp-block-list` | – | – |
| 30 | By providing access, you authorize the VuloPilot support tea | `wp-block-paragraph` | – | – |
| 31 | Although we take reasonable care when investigating issues,  | `wp-block-paragraph` | – | – |
| 32 | For your security, never share your WordPress, hosting, FTP, | `wp-block-paragraph` | – | – |
| 33 | Information and credentials shared with our support team wil | `wp-block-paragraph` | – | – |
| 34 | How to Submit a Support Request | `wp-block-heading` | – | – |
| 35 | To help us investigate your issue efficiently, please follow | `wp-block-paragraph` | – | – |
| 36 | 1. Use the Latest Versions | `wp-block-heading` | – | – |
| 37 | Before submitting a support request, make sure you are using | `wp-block-paragraph` | – | – |
| 38 | WordPress VuloPilot Any required dependencies Your WordPress | `wp-block-list` | – | – |
| 39 | Using outdated software can cause compatibility, security, a | `wp-block-paragraph` | – | – |
| 40 | 2. Check for Plugin or Theme Conflicts | `wp-block-heading` | – | – |
| 41 | If you are experiencing unexpected behavior: | `wp-block-paragraph` | – | – |
| 42 | Temporarily disable other plugins where appropriate. Switch  | `wp-block-list` | – | – |
| 43 | 3. Use a Staging Environment | `wp-block-heading` | – | – |
| 44 | Whenever possible, reproduce the issue on a staging or devel | `wp-block-paragraph` | – | – |
| 45 | This helps us investigate issues without unnecessarily affec | `wp-block-paragraph` | – | – |
| 46 | 4. Provide Detailed Information | `wp-block-heading` | – | – |
| 47 | When submitting a support request, please include: | `wp-block-paragraph` | – | – |
| 48 | A clear description of the issue The VuloPilot feature or mo | `wp-block-list` | – | – |
| 49 | The more information you provide, the faster our team can in | `wp-block-paragraph` | – | – |
| 50 | Requests Covered by Technical Support | `wp-block-heading` | – | – |
| 51 | VuloPilot technical support can assist with issues related t | `wp-block-paragraph` | – | – |
| 52 | VuloPilot installation and activation VuloPilot configuratio | `wp-block-list` | – | – |
| 53 | Where reasonably necessary, our team may review relevant log | `wp-block-paragraph` | – | – |
| 54 | Requests Not Covered by Technical Support | `wp-block-heading` | – | – |
| 55 | VuloPilot support is focused on the VuloPilot product and it | `wp-block-paragraph` | – | – |
| 56 | Support does not include: | `wp-block-paragraph` | – | – |
| 57 | Full custom WordPress development Building custom WordPress  | `wp-block-list` | – | – |
| 58 | Where an issue is caused by a third-party plugin, theme, hos | `wp-block-paragraph` | – | – |
| 59 | AI, Third-Party Services, and External Integrations | `wp-block-heading` | – | – |
| 60 | Some VuloPilot features may rely on external services, APIs, | `wp-block-paragraph` | – | – |
| 61 | While we will assist with issues directly related to VuloPil | `wp-block-paragraph` | – | – |
| 62 | Changes, outages, rate limits, API restrictions, service int | `wp-block-paragraph` | – | – |
| 63 | In such cases, our support team will investigate the issue a | `wp-block-paragraph` | – | – |
| 64 | Security-Related Issues | `wp-block-heading` | – | – |
| 65 | If you believe you have identified a security vulnerability  | `wp-block-paragraph` | – | – |
| 66 | When reporting a security issue, please provide sufficient i | `wp-block-paragraph` | – | – |
| 67 | Security reports may require additional investigation and ma | `wp-block-paragraph` | – | – |
| 68 | Support Response Times | `wp-block-heading` | – | – |
| 69 | We aim to respond to support requests within: | `wp-block-paragraph` | – | – |
| 70 | Business days: Typically within 24 hours Weekends and holida | `wp-block-list` | – | – |
| 71 | These are response-time targets and not guaranteed resolutio | `wp-block-paragraph` | – | – |
| 72 | Complex issues involving website configurations, third-party | `wp-block-paragraph` | – | – |
| 73 | Custom Development Services | `wp-block-heading` | – | – |
| 74 | If your requirements go beyond the standard functionality of | `wp-block-paragraph` | – | – |
| 75 | Examples include: | `wp-block-paragraph` | – | – |
| 76 | Custom integrations Custom automation workflows New function | `wp-block-list` | – | – |
| 77 | For such requirements, please contact us at custom.dev@VuloP | `wp-block-paragraph` | – | – |
| 78 | Custom development services may be subject to separate prici | `wp-block-paragraph` | – | – |
| 79 | Important Notice | `wp-block-heading` | – | – |
| 80 | VuloPilot support is intended to help customers use and trou | `wp-block-paragraph` | – | – |
| 81 | Customers are responsible for maintaining appropriate backup | `wp-block-paragraph` | – | – |
| 82 | We strongly recommend maintaining a reliable backup and, whe | `wp-block-paragraph` | – | – |
| 83 | VuloPilot reserves the right to modify or update this Suppor | `wp-block-paragraph` | – | – |
| 84 | For additional information about how we handle your informat | `wp-block-paragraph` | – | – |
| 85 | – | `wp-block-spacer vp-post-358-box` | – | – |
| 86 | ↺ shared pattern: **Wp block paragraph section** (edit in Appearance → Patterns) | – | – | – |

Setup: the hero row has a top margin of -144px on purpose. The theme gives this page 144px of space above its content (`brands/vulopilot/style.css`, `.pg-support-policy #content`), from the time it had no hero. If that rule is ever removed, set the margin to 0. The two hero buttons sit in a plain Kadence section without a class; adding a class there makes the theme drop its flex setting and the 9px gap is lost.

### Terms and Conditions (`terms-condition`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Terms and Conditions | `kb-row-layout-id774_ac8364-31 background-effect` | – | – |
| 2 | These Terms and Conditions (the Terms ) govern your access t | `wp-block-paragraph` | – | – |
| 3 | VuloPilot is designed to work as an AI Operating System for  | `wp-block-paragraph` | – | – |
| 4 | If you are using VuloPilot on behalf of a company, agency, o | `wp-block-paragraph` | – | – |
| 5 | Eligibility and Your Account | `wp-block-heading` | – | – |
| 6 | To use VuloPilot you must: | `wp-block-paragraph` | – | – |
| 7 | Be at least 18 years old, or the age of legal majority where | `wp-block-list` | – | – |
| 8 | You are responsible for all activity that takes place under  | `wp-block-paragraph` | – | – |
| 9 | Plans, Licenses, and Extensions | `wp-block-heading` | – | – |
| 10 | VuloPilot is offered as a free plan and as paid plans, and s | `wp-block-paragraph` | – | – |
| 11 | Free Plan: The free plan is provided at no cost and may incl | `wp-block-list` | – | – |
| 12 | Your use of the VuloPilot software is also governed by the V | `wp-block-paragraph` | – | – |
| 13 | Payments, Billing, and Renewals | `wp-block-heading` | – | – |
| 14 | By purchasing a paid plan or extension, you agree to pay the | `wp-block-paragraph` | – | – |
| 15 | Automatic Renewals: Paid subscriptions renew automatically a | `wp-block-list` | – | – |
| 16 | Refunds | `wp-block-heading` | – | – |
| 17 | Paid plans and extensions are covered by our Refund Policy . | `wp-block-paragraph` | – | – |
| 18 | To request a refund, please use our refund request page . Th | `wp-block-paragraph` | – | – |
| 19 | Acceptable Use | `wp-block-heading` | – | – |
| 20 | You agree not to use VuloPilot to: | `wp-block-paragraph` | – | – |
| 21 | Break any applicable law or regulation, or infringe the righ | `wp-block-list` | – | – |
| 22 | We may suspend or terminate access where we reasonably belie | `wp-block-paragraph` | – | – |
| 23 | AI Features and Third-Party Services | `wp-block-heading` | – | – |
| 24 | VuloPilot uses artificial intelligence and may connect to th | `wp-block-paragraph` | – | – |
| 25 | AI-generated suggestions, content, audits, and automations m | `wp-block-list` | – | – |
| 26 | Your Website, Content, and Data | `wp-block-heading` | – | – |
| 27 | You keep all rights to your website, content, and data. By u | `wp-block-paragraph` | – | – |
| 28 | VuloPilot can make changes to your website, such as optimiza | `wp-block-paragraph` | – | – |
| 29 | How we collect and use personal data is described in our Pri | `wp-block-paragraph` | – | – |
| 30 | Intellectual Property | `wp-block-heading` | – | – |
| 31 | VuloPilot, including its software, design, documentation, lo | `wp-block-paragraph` | – | – |
| 32 | If you send us feedback or suggestions, we may use them to i | `wp-block-paragraph` | – | – |
| 33 | Updates and Support | `wp-block-heading` | – | – |
| 34 | While your paid license is active, you are entitled to produ | `wp-block-paragraph` | – | – |
| 35 | We may add, change, or remove features over time to improve  | `wp-block-paragraph` | – | – |
| 36 | Disclaimers | `wp-block-heading` | – | – |
| 37 | Except as expressly stated in these Terms, VuloPilot is prov | `wp-block-paragraph` | – | – |
| 38 | We do not guarantee that VuloPilot will be uninterrupted, er | `wp-block-paragraph` | – | – |
| 39 | Limitation of Liability | `wp-block-heading` | – | – |
| 40 | To the fullest extent permitted by law: | `wp-block-paragraph` | – | – |
| 41 | We will not be liable for any indirect, incidental, special, | `wp-block-list` | – | – |
| 42 | Indemnification | `wp-block-heading` | – | – |
| 43 | You agree to indemnify and hold VuloPilot harmless from any  | `wp-block-paragraph` | – | – |
| 44 | Suspension and Termination | `wp-block-heading` | – | – |
| 45 | You may stop using VuloPilot at any time and cancel your sub | `wp-block-paragraph` | – | – |
| 46 | When your license ends or is terminated, your right to recei | `wp-block-paragraph` | – | – |
| 47 | Changes to These Terms | `wp-block-heading` | – | – |
| 48 | We may update these Terms from time to time. When we do, we  | `wp-block-paragraph` | – | – |
| 49 | Governing Law | `wp-block-heading` | – | – |
| 50 | These Terms are governed by the laws of India. Any dispute a | `wp-block-paragraph` | – | – |
| 51 | Contact Us | `wp-block-heading` | – | – |
| 52 | If you have any questions about these Terms, please contact  | `wp-block-paragraph` | – | – |
| 53 | – | `wp-block-spacer vp-post-774-box` | – | – |
| 54 | ↺ shared pattern: **Wp block paragraph section** (edit in Appearance → Patterns) | – | – | – |

### Automate WordPress Website Management (`use-cases/automate-website-management`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Put routine website work on a schedule. | `kb-row-layout-id2575_c8d00b-26 background-effect` | `use-cases-automate-website-management-1` | – |
| 2 | What website management tasks can be automated? | `kb-row-layout-id2575_1982ac-b7` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2575_9d755f-b8` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2575_89a3cc-1a` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2575_97bef6-d5` | – | – |
| 6 | Keep it running by itself. | `kb-row-layout-id2575_9ce43e-52` | `use-cases-automate-website-management-2` | – |
| 7 | Backups that happen on their own. | `kb-row-layout-id2575_49e609-1a` | `use-cases-automate-website-management-3` | – |
| 8 | Protection that never takes a day off. | `kb-row-layout-id2575_04071c-9b` | `use-cases-automate-website-management-4` | – |
| 9 | Automate Website Management: frequently asked questions | `kb-row-layout-id2575_b4de89-70 footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2575_9cdac0-e7` | – | – |
| 11 | Fix SEO Problems → Start with the problem that matters most, | `kb-row-layout-id2575_abb019-dc` | – | – |
| 12 | Improve Website Performance → Find the biggest speed opportu | `kb-row-layout-id2575_63857b-1a` | – | – |
| 13 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Fix WordPress SEO Problems in the Right Order (`use-cases/fix-seo-problems`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Fix SEO problems in the right order. | `kb-row-layout-id2561_4cc9e0-59 background-effect` | `use-cases-fix-seo-problems-1` | – |
| 2 | Which SEO problems should I fix first? | `kb-row-layout-id2561_a87930-9b` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2561_6ef197-67` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2561_0e263b-77` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2561_ad22a6-6a` | – | – |
| 6 | Every SEO problem, scored and ranked. | `kb-row-layout-id2561_5cd6cb-ee` | `use-cases-fix-seo-problems-2` | – |
| 7 | Fix thin content and duplicate titles. | `kb-row-layout-id2561_ad5de0-f4` | `use-cases-fix-seo-problems-3` | – |
| 8 | Catch new problems as they appear. | `kb-row-layout-id2561_f8cfa8-c8` | `use-cases-fix-seo-problems-4` | – |
| 9 | Fix SEO Problems: frequently asked questions | `kb-row-layout-id2561_5bbf83-a2 footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2561_d46082-11` | – | – |
| 11 | Improve AI Visibility → Be clear, strengthen your brand as a | `kb-row-layout-id2561_6d2b3f-00` | – | – |
| 12 | Monitor Website Health → Schedule scans, get the visibility  | `kb-row-layout-id2561_406b78-b3` | – | – |
| 13 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Improve AI Visibility (`use-cases/improve-ai-visibility`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Make it easier for search engines to find you. | `kb-row-layout-id2563_63c7ec-b9 background-effect` | `use-cases-improve-ai-visibility-1` | – |
| 2 | How do I get my site found by search engines? | `kb-row-layout-id2563_772238-19` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2563_5c9712-9c` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2563_b736a8-f5` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2563_007fdd-a6` | – | – |
| 6 | Get found in Google and Bing. | `kb-row-layout-id2563_af526b-15` | `use-cases-improve-ai-visibility-2` | – |
| 7 | Found in search, quoted by AI. | `kb-row-layout-id2563_3e2682-9a` | `use-cases-improve-ai-visibility-3` | – |
| 8 | Fast pages get crawled and kept. | `kb-row-layout-id2563_23fb8c-62` | `use-cases-improve-ai-visibility-4` | – |
| 9 | Improve Search Visibility: frequently asked questions | `kb-row-layout-id2563_d2df60-bf footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2563_b08171-8f` | – | – |
| 11 | Fix SEO Problems → Start with the problem that matters most, | `kb-row-layout-id2563_b2e62d-0a` | – | – |
| 12 | Monitor Website Health → Schedule scans, get the visibility  | `kb-row-layout-id2563_e081fe-36` | – | – |
| 13 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Improve Search Visibility on Google & Bing (`use-cases/improve-search-visibility`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Make it easier for search engines to find you. | `kb-row-layout-id3185_8ab2cd-7d background-effect` | `use-cases-improve-search-visibility-1` | – |
| 2 | How do I get my site found by search engines? | `kb-row-layout-id3185_7002cf-a4` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id3185_d1ee51-15` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id3185_754142-a7` | – | – |
| 5 | The features behind this. | `kb-row-layout-id3185_ef9545-51` | – | – |
| 6 | Get found in Google and Bing. | `kb-row-layout-id3185_29d0ca-83` | `use-cases-improve-search-visibility-2` | – |
| 7 | Found in search, quoted by AI. | `kb-row-layout-id3185_11dc82-65` | `use-cases-improve-search-visibility-3` | – |
| 8 | Fast pages get crawled and kept. | `kb-row-layout-id3185_2c9f6f-7d` | `use-cases-improve-search-visibility-4` | – |
| 9 | Improve Search Visibility: frequently asked questions | `kb-row-layout-id3185_210736-96 footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id3185_275eee-6d` | – | – |
| 11 | Fix SEO Problems → Start with the problem that matters most, | `kb-row-layout-id3185_e23bba-1e` | – | – |
| 12 | Monitor Website Health → Schedule scans, get the visibility  | `kb-row-layout-id3185_1774a9-4a` | – | – |
| 13 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Speed Up WordPress Quickly (`use-cases/improve-website-performance`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Make your site feel instantly faster. | `kb-row-layout-id2565_5c72fb-da background-effect` | `use-cases-improve-website-performance-1` | – |
| 2 | How do I improve website speed quickly? | `kb-row-layout-id2565_f71431-d4` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2565_52bc06-3a` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2565_c1e870-3b` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2565_cdd433-6f` | – | – |
| 6 | A speedometer for your website, plus what to fix first. | `kb-row-layout-id2565_d4bcf1-f6` | `use-cases-improve-website-performance-2` | – |
| 7 | Speed up safely, with backups built in. | `kb-row-layout-id2565_dce5c5-a1` | `use-cases-improve-website-performance-3` | – |
| 8 | Stay fast without checking. | `kb-row-layout-id2565_5ee875-19` | `use-cases-improve-website-performance-4` | – |
| 9 | Improve Website Performance: frequently asked questions | `kb-row-layout-id2565_ca3f44-d6 footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2565_8afbfc-0a` | – | – |
| 11 | Fix SEO Problems → Start with the problem that matters most, | `kb-row-layout-id2565_890fff-47` | – | – |
| 12 | Monitor Website Health → Schedule scans, get the visibility  | `kb-row-layout-id2565_c1bdbd-5d` | – | – |
| 13 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### First Steps to Improve WordPress Security (`use-cases/improve-website-security`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Close the gaps attackers look for first. | `kb-row-layout-id2569_2eb2f0-25 background-effect` | `use-cases-improve-website-security-1` | – |
| 2 | What are the first steps to improve WordPress security? | `kb-row-layout-id2569_9cf1ce-fa` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2569_d9158d-91` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2569_f86878-63` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2569_af6bb0-a2` | – | – |
| 6 | Spot the weak points before attackers do. | `kb-row-layout-id2569_ea8027-ac` | `use-cases-improve-website-security-2` | – |
| 7 | Updates done, backups ready. | `kb-row-layout-id2569_d4689d-f7` | `use-cases-improve-website-security-3` | – |
| 8 | Stay protected without remembering to check. | `kb-row-layout-id2569_f878fa-0a` | `use-cases-improve-website-security-4` | – |
| 9 | Improve Website Security: frequently asked questions | `kb-row-layout-id2569_765903-a3 footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2569_59206b-2a` | – | – |
| 11 | Fix SEO Problems → Start with the problem that matters most, | `kb-row-layout-id2569_b4bf33-c5` | – | – |
| 12 | Improve Website Performance → Find the biggest speed opportu | `kb-row-layout-id2569_2d46bc-75` | – | – |
| 13 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Monitor WordPress Site Health Automatically (`use-cases/monitor-website-health`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Monitor your site’s health without checking daily. | `kb-row-layout-id2567_b74e2d-0c background-effect` | `use-cases-monitor-website-health-1` | – |
| 2 | How do I monitor a WordPress site without checking it every day? | `kb-row-layout-id2567_a0eff5-3c` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2567_9d0eae-39` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2567_efd3cf-59` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2567_374679-d4` | – | – |
| 6 | A checkup for WordPress itself, with backups built in. | `kb-row-layout-id2567_2e163f-d0` | `use-cases-monitor-website-health-2` | – |
| 7 | Keep it running by itself. | `kb-row-layout-id2567_7c712c-72` | `use-cases-monitor-website-health-3` | – |
| 8 | Get told when something is wrong. | `kb-row-layout-id2567_d7232a-bd` | `use-cases-monitor-website-health-4` | – |
| 9 | Monitor Website Health: frequently asked questions | `kb-row-layout-id2567_a6407d-6f footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2567_4546bc-12` | – | – |
| 11 | Fix SEO Problems → Start with the problem that matters most, | `kb-row-layout-id2567_5c3f13-13` | – | – |
| 12 | Improve Website Performance → Find the biggest speed opportu | `kb-row-layout-id2567_a35835-1d` | – | – |
| 13 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Optimize Website Content in WordPress (`use-cases/optimize-website-content`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Keep every page useful, fresh and findable. | `kb-row-layout-id2571_de822d-b3 background-effect` | `use-cases-optimize-website-content-1` | – |
| 2 | How do I optimize existing website content? | `kb-row-layout-id2571_13efd4-1c` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2571_7690ce-9e` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2571_6f9345-5b` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2571_adf0ce-b5` | – | – |
| 6 | Better pages, reviewed by you. | `kb-row-layout-id2571_e7bf11-37` | `use-cases-optimize-website-content-2` | – |
| 7 | Content AI assistants want to quote. | `kb-row-layout-id2571_4e840e-dc` | `use-cases-optimize-website-content-3` | – |
| 8 | Make sure good content gets found. | `kb-row-layout-id2571_1ceafa-c4` | `use-cases-optimize-website-content-4` | – |
| 9 | Optimize Website Content: frequently asked questions | `kb-row-layout-id2571_e2d5cc-7b footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2571_69142a-94` | – | – |
| 11 | Fix SEO Problems → Start with the problem that matters most, | `kb-row-layout-id2571_26fec7-1d` | – | – |
| 12 | Improve Website Performance → Find the biggest speed opportu | `kb-row-layout-id2571_098858-41` | – | – |
| 13 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Optimize Your WooCommerce Store (`use-cases/optimize-woocommerce`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Turn store problems into a to-do list. | `kb-row-layout-id2573_426dfb-d7 background-effect` | `use-cases-optimize-woocommerce-1` | – |
| 2 | How do I optimize a WooCommerce store? | `kb-row-layout-id2573_8e6c6d-98` | – | – |
| 3 | The problem you are probably living with. | `kb-row-layout-id2573_982eb4-56` | – | – |
| 4 | From found to fixed, and proven. | `kb-row-layout-id2573_195688-b6` | – | – |
| 5 | The features behind this. | `kb-row-layout-id2573_71d458-3a` | – | – |
| 6 | Every product page, checked for you. | `kb-row-layout-id2573_59ea31-42` | `use-cases-optimize-woocommerce-2` | – |
| 7 | Slow pages cost orders. | `kb-row-layout-id2573_4ff22b-07` | `use-cases-optimize-woocommerce-3` | – |
| 8 | Product copy that sells and ranks. | `kb-row-layout-id2573_e87b40-02` | `use-cases-optimize-woocommerce-4` | – |
| 9 | Optimize WooCommerce: frequently asked questions | `kb-row-layout-id2573_895ce1-41 footer-fqa-section-wrapper` | – | – |
| 10 | Keep exploring | `kb-row-layout-id2573_0655d6-c9` | – | – |
| 11 | Fix SEO Problems → Start with the problem that matters most, | `kb-row-layout-id2573_3195b7-2b` | – | – |
| 12 | Improve Website Performance → Find the biggest speed opportu | `kb-row-layout-id2573_e24662-02` | – | – |
| 13 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |

### Improve Your WordPress Website (`use-cases`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | – | – | `for-1` | – |
| 2 | Jobs VuloPilot gets done. | `kb-row-layout-id2559_33831f-dc` | – | – |
| 3 | Nine jobs. One route. | `kb-row-layout-id2559_18bccd-19` | – | – |
| 4 | The full map, by outcome. | `kb-row-layout-id2559_d8f35f-d5` | – | – |
| 5 | ↺ shared pattern: **Kb row layout id2096 5d7d71 03 section** (edit in Appearance → Patterns) | – | – | – |
