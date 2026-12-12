# VuloMail: install guide

Built 2026-12-09 14:38 UTC. The page code is in this folder (`theme/kadence-code/vulomail/`):

| What | File |
|---|---|
| Theme zip (shared by every brand) | `theme/astra-child.zip` |
| Mega menu code | `mega-menus/<name>.html` |
| **Import file: settings + every page** | `vulomail-import.json.gz` |
| Page code, one file per page (the import already has it) | `<page>.html` |
| Images for the Media Library (9) | `images/` |

Do the steps in this order.

## 1. Upload the images
The theme holds no images. Media → **Add New** → drag in every file of `images/` (9 files) and keep their names. The page code links to them by name, and the theme finds them wherever WordPress stores them. Do this first, so the pages show their images as soon as you paste them.

SVG files upload only for administrators (the theme allows them for you).

## 2. Upload the theme
1. Plugins → Add New: install and activate **Kadence Blocks**.
2. Appearance → Themes → Add New: install **Astra** (the parent theme, do not activate it).
3. Appearance → Themes → Add New → Upload Theme → `astra-child.zip` → Install → **Activate** (if **Astra Child** is already installed, choose **Replace current with uploaded**; the brand chosen in the older *Universal Astra Child* theme is kept).
4. Appearance → Customize → **Website Brand** → **VuloMail** → Publish. Only VuloMail's CSS/JS, header and footer load; the VuloMail Graphic and Icon blocks are available for every brand.


## 3. Import the website
Appearance → **Customize** → **Website Brand** → **Import website settings** → choose `vulomail-import.json.gz` → **Import**. The Customizer reloads with VuloMail selected. The theme holds no website settings: this file brings them (which CSS and JS each page loads, header, menu, mega menus, colours, fonts, buttons, drawings, shared sections), and the header, menu, mega menus, footer and shared sections are created on that reload. Tick **Also create or update the pages** to create every page with its Kadence code too (pages with the same slug are replaced; otherwise paste the page files as below). Import again after every update.

The mega menu and menu steps below are only needed if you build them by hand instead.

The import fills in the header for you: logo, top bar, buttons, colours and heights (Appearance → Customize → Header Builder), and creates the footer. Change them there any time.

**Fonts** come from Appearance → Customize → Global → **Typography** (body font and heading font). The theme sets them to the site's fonts once; Astra loads them and serves them from your own site. Change the font there and every page follows. The theme holds no font files.

It also creates **4 shared sections** as synced patterns: sections that are the same on several pages. Edit one in Appearance → **Patterns** and every page that uses it changes. The page code already uses them, so there is nothing to paste for these.

| Pattern | Used on |
|---|---|
| **VuloMail: Vm graphic section** | VuloMail vs GoSMTP, VuloMail vs Post SMTP – Features &amp; Pricing Compared, VuloMail vs Site Mailer by Elementor – Compared, VuloMail vs SMTP Mailer – Free Alternative Compared, VuloMail vs Solid Mail – Free SMTP Plugins Compared, VuloMail vs SureMail – Free SMTP Plugins Compared, VuloMail vs WSMS (WP SMS) – WordPress SMS Compared |
| **VuloMail: Your email, delivered. Free.** | VuloMail vs Easy WP SMTP – Free Alternative Compared, VuloMail vs FluentSMTP – Which Free SMTP Plugin?, VuloMail vs GoSMTP, VuloMail vs Post SMTP – Features &amp; Pricing Compared, VuloMail vs Site Mailer by Elementor – Compared, VuloMail vs SMTP Mailer – Free Alternative Compared, VuloMail vs Solid Mail – Free SMTP Plugins Compared, VuloMail vs SureMail – Free SMTP Plugins Compared, VuloMail vs WP Mail SMTP – Free Alternative Compared, VuloMail vs WSMS (WP SMS) – WordPress SMS Compared |
| **VuloMail: Make every message count.** | VuloMail – Free WordPress SMTP &amp; SMS Plugin, About VuloMail – Free WordPress Email Plugin by VuloLabs, VuloMail, VuloMail Changelog – Release Notes &amp; Updates, Contact VuloMail – WordPress SMTP Plugin Support, VuloMail Features – Email Log, Backup SMTP &amp; SMS Alerts |
| **VuloMail: Blog post end** | wordpress-not-sending-emails |

## 4. Settings
1. Settings → Permalinks → **Post name** → Save Changes.

## 5. Mega menus
For each row: Appearance → **Mega Menus** → Add New → type the **title** exactly as shown (the title picks the panel's style) → ⋮ menu (top right) → **Code editor** → paste the whole file → **Exit code editor** → **Publish**.

| # | Title | File |
|---|---|---|
| 1 | **Product** | `mega-menus/product.html` |
| 2 | **Resources** | `mega-menus/resources.html` |
| 3 | **Company** | `mega-menus/company.html` |

## 6. Menu
1. Appearance → Menus → **create a new menu** → name: **VuloMail Menu** → Create Menu.
2. Add the items below as **Custom Links** (URL + Link Text), in this order. Drag sub items under their parent (slightly to the right).
3. Items with a mega menu: open the item (click its arrow) → **Mega menu** → choose it. Their URL is `#`.
4. Menu Settings → Display location: tick **Primary Menu** and **Mobile Menu** → **Save Menu**.

| # | Link Text | URL | Sub item of | Mega menu |
|---|---|---|---|---|
| 1 | **Product** | `#` | – | Product |
| 2 | All features | `/features/` | Product | – |
| 3 | Email delivery | `/email/` | Product | – |
| 4 | SMS alerts | `/sms/` | Product | – |
| 5 | Security &amp; privacy | `/security/` | Product | – |
| 6 | **Providers** | `/providers/` | – | – |
| 7 | **Compare** | `/compare/` | – | – |
| 8 | **Resources** | `#` | – | Resources |
| 9 | Get started | `/get-started/` | Resources | – |
| 10 | Developers | `/developers/` | Resources | – |
| 11 | Blog | `/blog/` | Resources | – |
| 12 | FAQ &amp; troubleshooting | `/faq/` | Resources | – |
| 13 | Documentation | `https://github.com/vulolabs/vulolabs/tree/main/plugins/vulomail/docs` | Resources | – |
| 14 | Contact | `/contact/` | Resources | – |
| 15 | **Company** | `#` | – | Company |
| 16 | About | `/about/` | Company | – |
| 17 | Changelog | `/changelog/` | Company | – |

On a computer a mega menu item opens its panel; on phones it opens its sub items, which is why they are in the menu too.

## 7. Blog posts
Blog posts are not pages: the theme gives every post the blog post design (hero with category, date, reading time and author; a table of contents made from the post's H2 headings; related posts; the **VuloMail: Blog post end** pattern). Its CSS is the brand's `css/single.css`, its JS `js/single.js`, loaded only on blog posts.

For each row: Posts → Add New → **title** → ⋮ menu → **Code editor** → paste the file (the article only) → set the **category**, an **excerpt** (shown under the title) and a featured image (shown in related posts) → **Publish**.

| Post | Category | Code |
|---|---|---|
| WordPress Not Sending Emails? 10 Ways to Fix Email Delivery Problems | All articles | `posts/10-ways-to-fix-email-delivery-problems.html` |
| Best WordPress SMTP Plugins in 2026: 7 Compared on Price, Logs and Failover | All articles | `posts/best-wordpress-smtp-plugin.html` |
| Send WordPress Email With Gmail or Microsoft 365 SMTP (and When Not To) | All articles | `posts/gmail-smtp-wordpress-app-password.html` |
| SMTP vs Email API for WordPress: SendGrid, Mailgun, Postmark, SES and Resend | All articles | `posts/smtp-vs-email-api-wordpress.html` |
| SPF, DKIM and DMARC for WordPress: Fix Emails Going to Spam | All articles | `posts/spf-dkim-dmarc-wordpress-email-deliverability.html` |
| WooCommerce Emails Not Sending or Going to Spam? A Store Owner’s Fix List | All articles | `posts/woocommerce-emails-not-sending-or-going-to-spam.html` |
| WooCommerce SMS Notifications: 14 Order and Stock Alerts to Set Up | All articles | `posts/woocommerce-sms-notifications.html` |
| WordPress Email Failover: How to Set Up a Backup SMTP Connection | All articles | `posts/wordpress-email-failover-backup-smtp.html` |
| WordPress Email Log: How to Track, Search and Resend Every Email | All articles | `posts/wordpress-email-log-and-resend.html` |
| WordPress Not Sending Emails? 8 Causes and How to Fix Each One | All articles | `posts/wordpress-not-sending-emails.html` |
| WP Mail SMTP Alternatives: Free Plugins With Logs, Backup and Alerts | All articles | `posts/wp-mail-smtp-alternatives-free.html` |

## 8. Forms (VuloForm)
Every form is a **VuloForm** form: no other form plugin and no form CSS of the website. The form's box and text are Kadence blocks; its fields are one **VuloForm** block. Install and activate the VuloForm plugin, build each form in VuloForm (fields as on the website), then select the VuloForm block → sidebar → choose the form. The form design is the theme's `assets/vuloform/vuloform.css`, section **vulomail** (loaded only when VuloForm is active; it will move into the VuloForm plugin as its form design templates).

| Where | VuloForm blocks |
|---|---|
| Contact VuloMail – WordPress SMTP Plugin Support | 1 |

## 9. Pages, one by one
For each row: Pages → Add New → **title** and **slug** from the table (slug: Page settings → URL) → ⋮ menu → **Code editor** → paste the whole file → **Exit code editor** → **Publish**.

**Graphics and animations are already inside the code.** Each graphic is a *VuloMail Graphic* block in its section, and the animations come from the theme's CSS and JS, so there is nothing to add by hand. The section lists at the end only show where each one is.

When the pages are in: Settings → Reading → *Your homepage displays*: **A static page** → Homepage: **VuloMail – Free WordPress SMTP &amp; SMS Plugin** → Save.

| # | Page title | Slug | File | Sections | Graphics |
|---|---|---|---|---|---|
| 1 | VuloMail – Free WordPress SMTP &amp; SMS Plugin | `home` (home) | `home.html` | 12 | 16 |
| 2 | About VuloMail – Free WordPress Email Plugin by VuloLabs | `about` | `about.html` | 8 | 2 |
| 3 | VuloMail | `blog` | `blog.html` | 4 | 2 |
| 4 | VuloMail Changelog – Release Notes &amp; Updates | `changelog` | `changelog.html` | 4 | 2 |
| 5 | VuloMail vs Easy WP SMTP – Free Alternative Compared | `compare-easy-wp-smtp` | `compare-easy-wp-smtp.html` | 10 | 2 |
| 6 | VuloMail vs FluentSMTP – Which Free SMTP Plugin? | `compare-fluentsmtp` | `compare-fluentsmtp.html` | 10 | 2 |
| 7 | VuloMail vs GoSMTP | `compare-gosmtp` | `compare-gosmtp.html` | 10 | 2 |
| 8 | VuloMail vs Post SMTP – Features &amp; Pricing Compared | `compare-post-smtp` | `compare-post-smtp.html` | 10 | 2 |
| 9 | VuloMail vs Site Mailer by Elementor – Compared | `compare-site-mailer` | `compare-site-mailer.html` | 10 | 2 |
| 10 | VuloMail vs SMTP Mailer – Free Alternative Compared | `compare-smtp-mailer` | `compare-smtp-mailer.html` | 10 | 2 |
| 11 | VuloMail vs Solid Mail – Free SMTP Plugins Compared | `compare-solid-mail` | `compare-solid-mail.html` | 10 | 2 |
| 12 | VuloMail vs SureMail – Free SMTP Plugins Compared | `compare-suremail` | `compare-suremail.html` | 10 | 2 |
| 13 | VuloMail vs WP Mail SMTP – Free Alternative Compared | `compare-wp-mail-smtp` | `compare-wp-mail-smtp.html` | 10 | 2 |
| 14 | VuloMail vs WSMS (WP SMS) – WordPress SMS Compared | `compare-wsms` | `compare-wsms.html` | 10 | 2 |
| 15 | WordPress SMTP Plugin Comparison | `compare` | `compare.html` | 8 | 3 |
| 16 | Contact VuloMail – WordPress SMTP Plugin Support | `contact` | `contact.html` | 3 | 2 |
| 17 | VuloMail Developer API - Email &amp; SMS Hooks for WordPress | `developers` | `developers.html` | 6 | 3 |
| 18 | WordPress SMTP Plugin - Send Email via Gmail, SES &amp; More | `email` | `email.html` | 8 | 4 |
| 19 | WordPress Email Not Sending? VuloMail FAQ &amp; Fixes | `faq` | `faq.html` | 5 | 3 |
| 20 | VuloMail Features – Email Log, Backup SMTP &amp; SMS Alerts | `features` | `features.html` | 3 | 7 |
| 21 | Set Up WordPress SMTP in 5 Minutes – VuloMail Guide | `get-started` | `get-started.html` | 6 | 3 |
| 22 | SMTP Providers for WordPress | `providers` | `providers.html` | 6 | 4 |
| 23 | Secure WordPress SMTP Plugin – Encrypted Keys, Private Log | `security` | `security.html` | 7 | 3 |
| 24 | WordPress SMS Notifications | `sms` | `sms.html` | 7 | 4 |

## 10. Sections of every page (for reference)
In the order they appear. *Graphic* = the graphic block in that section (pick another one in its block sidebar). *Animated* = moves on its own or when scrolled into view.

### VuloMail – Free WordPress SMTP &amp; SMS Plugin (`home`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Every message your site sends, actually delivered. | `kb-row-layout-id593_04b07f-e4 vm-row vm-deco vm-grain vm-dots-hero vm-home-hero` | `home-1`, `home-2`, `home-3` | – |
| 2 | Bring the account you already have | `kb-row-layout-id593_bd06b1-fa vm-row-full vm-marquee-band` | `home-4` | – |
| 3 | WordPress email fails without making a sound. | `kb-row-layout-id593_af6898-57 vm-row vm-home-problem` | – | – |
| 4 | How a message travels | `kb-row-layout-id593_4f25f9-a2 vm-row vm-pipeline` | `home-5`, `home-6` | – |
| 5 | Everything you need to trust your site s mail. | `kb-row-layout-id593_7944c9-16 vm-row vm-home-bento` | `home-7`, `home-8`, `home-9`, `home-10`, `home-11`, `home-12` | – |
| 6 | 45 providers out of the box 22 APIs · 18 presets · SMTP · 4  | `kb-row-layout-id593_816b5a-2b vm-row vm-deco vm-bg-ink vm-airmail-top vm-numbers` | `home-13` | – |
| 7 | A text when it matters, silence when it doesn t. | `kb-row-layout-id593_915cf9-16 vm-row vm-home-sms` | `home-14` | – |
| 8 | Built to be boring in all the right ways. | `kb-row-layout-id593_b5da60-9c vm-row-full vm-principles` | – | – |
| 9 | WordPress on its own, and with VuloMail. | `kb-row-layout-id593_116f83-b5 vm-row vm-home-compare` | – | – |
| 10 | Hand delivery to VuloMail in few lines. | `kb-row-layout-id593_4ea4da-a5 vm-row vm-band vm-home-dev` | `home-15` | – |
| 11 | Things people ask first. | `kb-row-layout-id593_b09184-7f vm-row vm-home-faq` | – | – |
| 12 | ↺ shared pattern: **Make every message count.** (edit in Appearance → Patterns) | – | – | – |

### About VuloMail – Free WordPress Email Plugin by VuloLabs (`about`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Every message, actually delivered. | `kb-row-layout-id659_4d4b68-65 vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `about-1` | – |
| 2 | Why we built it. | `kb-row-layout-id659_3084aa-8c vm-row vm-about-story` | – | – |
| 3 | One plugin, nothing locked. | `kb-row-layout-id659_c7b8e0-c4 vm-row vm-band vm-about-facts` | – | – |
| 4 | Five rules we build by. | `kb-row-layout-id659_fc08b2-90 vm-row vm-about-rules` | – | – |
| 5 | Made by VuloLabs. | `kb-row-layout-id659_8c337d-7f vm-row vm-about-family` | – | – |
| 6 | ↺ shared pattern: **Make every message count.** (edit in Appearance → Patterns) | – | – | – |
| 7 | Who makes VuloMail? | `vulopilot-faq vulopilot-faq\u002d\u002dicon-right vulopilot-faq\u002d\u002dappearance-cards wp-block-vulopilot-faq vm-post-659-vulopilot-faq` | – | – |
| 8 | – | `wp-block-paragraph` | – | – |

### VuloMail (`blog`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Email that actually arrives. | `kb-row-layout-id_a1f510-87 vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `blog-1` | – |
| 2 | WordPress Not Sending Emails? 10 Ways to Fix Email Delivery Problems | `vm:mx-auto vm:max-w-7xl vm:px-4 vm:pb-24 vm:sm:px-8` | – | – |
| 3 | ↺ shared pattern: **Make every message count.** (edit in Appearance → Patterns) | – | – | – |
| 4 | 1 | `navigation pagination` | – | – |

### VuloMail Changelog – Release Notes &amp; Updates (`changelog`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | What s new in VuloMail. | `kb-row-layout-id660_baa564-7a vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `changelog-1` | – |
| 2 | 1.0.1 | `kb-row-layout-id660_4d73b9-f8 vm-row vm-releases-wrap` | – | – |
| 3 | How do I update VuloMail? | `vulopilot-faq vulopilot-faq\u002d\u002dicon-right vulopilot-faq\u002d\u002dappearance-cards wp-block-vulopilot-faq vm-post-660-vulopilot-faq` | – | – |
| 4 | ↺ shared pattern: **Make every message count.** (edit in Appearance → Patterns) | – | – | – |

### VuloMail vs Easy WP SMTP – Free Alternative Compared (`compare-easy-wp-smtp`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloMail vs Easy WP SMTP. | `kb-row-layout-id_f432c4-3c vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `compare-easy-wp-smtp-1` | – |
| 2 | The numbers, side by side. | `kb-row-layout-id_607086-e4 vm-row vm-cmp-glance2` | – | – |
| 3 | What s free, and what isn t. | `kb-row-layout-id_b8de47-70 vm-row vm-band vm-cmp-features` | – | – |
| 4 | What it costs. | `kb-row-layout-id_b2124e-97 vm-row vm-cmp-pricing` | – | – |
| 5 | Where each one wins. | `kb-row-layout-id_611401-b9 vm-row vm-cmp-strengths` | – | – |
| 6 | Which one should you pick? | `kb-row-layout-id_6e06c6-53 vm-row vm-band vm-cmp-verdict` | – | – |
| 7 | Moving from Easy WP SMTP. | `kb-row-layout-id_eddc83-5d vm-row vm-cmp-switch` | – | – |
| 8 | Sources & method Checked on 13 October 2026 . Plugin numbers | `kb-row-layout-id_2cbdf3-c0 vm-row vm-cmp-sources` | – | – |
| 9 | More comparisons | `kb-row-layout-id_c9bebd-39 vm-row vm-cmp-more` | – | – |
| 10 | ↺ shared pattern: **Your email, delivered. Free.** (edit in Appearance → Patterns) | – | – | – |

### VuloMail vs FluentSMTP – Which Free SMTP Plugin? (`compare-fluentsmtp`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloMail vs FluentSMTP. | `kb-row-layout-id_1c74ac-00 vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `compare-easy-wp-smtp-1` | – |
| 2 | The numbers, side by side. | `kb-row-layout-id_059791-7b vm-row vm-cmp-glance2` | – | – |
| 3 | What s free, and what isn t. | `kb-row-layout-id_f21e50-7b vm-row vm-band vm-cmp-features` | – | – |
| 4 | What it costs. | `kb-row-layout-id_a0a67b-86 vm-row vm-cmp-pricing` | – | – |
| 5 | Where each one wins. | `kb-row-layout-id_79a84c-10 vm-row vm-cmp-strengths` | – | – |
| 6 | Which one should you pick? | `kb-row-layout-id_1c0a4a-7c vm-row vm-band vm-cmp-verdict` | – | – |
| 7 | Moving from FluentSMTP. | `kb-row-layout-id_8713ae-91 vm-row vm-cmp-switch` | – | – |
| 8 | Sources & method Checked on 13 October 2026 . Plugin numbers | `kb-row-layout-id_53f5f6-b0 vm-row vm-cmp-sources` | – | – |
| 9 | More comparisons | `kb-row-layout-id_5a4da8-4c vm-row vm-cmp-more` | – | – |
| 10 | ↺ shared pattern: **Your email, delivered. Free.** (edit in Appearance → Patterns) | – | – | – |

### VuloMail vs GoSMTP (`compare-gosmtp`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloMail vs GoSMTP. | `kb-row-layout-id_8d067d-a5 vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `compare-easy-wp-smtp-1` | – |
| 2 | The numbers, side by side. | `kb-row-layout-id_e4bc0d-06 vm-row vm-cmp-glance2` | – | – |
| 3 | What s free, and what isn t. | `kb-row-layout-id_b786e2-fc vm-row vm-band vm-cmp-features` | – | – |
| 4 | What it costs. | `kb-row-layout-id_8cf1b5-35 vm-row vm-cmp-pricing` | – | – |
| 5 | Where each one wins. | `kb-row-layout-id_6e9767-11 vm-row vm-cmp-strengths` | – | – |
| 6 | Which one should you pick? | `kb-row-layout-id_f6cf09-be vm-row vm-band vm-cmp-verdict` | – | – |
| 7 | Moving from GoSMTP. | `kb-row-layout-id_4e9c65-d8 vm-row vm-cmp-switch` | – | – |
| 8 | Sources & method Checked on 13 October 2026 . Plugin numbers | `kb-row-layout-id_0c416c-11 vm-row vm-cmp-sources` | – | – |
| 9 | More comparisons | `kb-row-layout-id_6a1cc6-4f vm-row vm-cmp-more` | – | – |
| 10 | ↺ shared pattern: **Your email, delivered. Free.** (edit in Appearance → Patterns) | – | – | – |

### VuloMail vs Post SMTP – Features &amp; Pricing Compared (`compare-post-smtp`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloMail vs Post SMTP. | `kb-row-layout-id_7bdb2a-cf vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `compare-easy-wp-smtp-1` | – |
| 2 | The numbers, side by side. | `kb-row-layout-id_3d479c-e5 vm-row vm-cmp-glance2` | – | – |
| 3 | What s free, and what isn t. | `kb-row-layout-id_ea26d8-df vm-row vm-band vm-cmp-features` | – | – |
| 4 | What it costs. | `kb-row-layout-id_f377c1-36 vm-row vm-cmp-pricing` | – | – |
| 5 | Where each one wins. | `kb-row-layout-id_55d1c6-d5 vm-row vm-cmp-strengths` | – | – |
| 6 | Which one should you pick? | `kb-row-layout-id_57c661-fe vm-row vm-band vm-cmp-verdict` | – | – |
| 7 | Moving from Post SMTP. | `kb-row-layout-id_6436ca-6f vm-row vm-cmp-switch` | – | – |
| 8 | Sources & method Checked on 13 October 2026 . Plugin numbers | `kb-row-layout-id_a6c666-4a vm-row vm-cmp-sources` | – | – |
| 9 | More comparisons | `kb-row-layout-id_c3c16d-80 vm-row vm-cmp-more` | – | – |
| 10 | ↺ shared pattern: **Your email, delivered. Free.** (edit in Appearance → Patterns) | – | – | – |

### VuloMail vs Site Mailer by Elementor – Compared (`compare-site-mailer`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloMail vs Site Mailer. | `kb-row-layout-id_2f485d-a9 vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `compare-easy-wp-smtp-1` | – |
| 2 | The numbers, side by side. | `kb-row-layout-id_885cb9-14 vm-row vm-cmp-glance2` | – | – |
| 3 | What s free, and what isn t. | `kb-row-layout-id_f67c32-c7 vm-row vm-band vm-cmp-features` | – | – |
| 4 | What it costs. | `kb-row-layout-id_31281f-70 vm-row vm-cmp-pricing` | – | – |
| 5 | Where each one wins. | `kb-row-layout-id_cbf39b-a9 vm-row vm-cmp-strengths` | – | – |
| 6 | Which one should you pick? | `kb-row-layout-id_326865-4a vm-row vm-band vm-cmp-verdict` | – | – |
| 7 | Moving from Site Mailer. | `kb-row-layout-id_c9fc90-73 vm-row vm-cmp-switch` | – | – |
| 8 | Sources & method Checked on 13 October 2026 . Plugin numbers | `kb-row-layout-id_56841b-84 vm-row vm-cmp-sources` | – | – |
| 9 | More comparisons | `kb-row-layout-id_1f306b-be vm-row vm-cmp-more` | – | – |
| 10 | ↺ shared pattern: **Your email, delivered. Free.** (edit in Appearance → Patterns) | – | – | – |

### VuloMail vs SMTP Mailer – Free Alternative Compared (`compare-smtp-mailer`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloMail vs SMTP Mailer. | `kb-row-layout-id_0b3b7c-cb vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `compare-easy-wp-smtp-1` | – |
| 2 | The numbers, side by side. | `kb-row-layout-id_99d307-8f vm-row vm-cmp-glance2` | – | – |
| 3 | What s free, and what isn t. | `kb-row-layout-id_682473-e0 vm-row vm-band vm-cmp-features` | – | – |
| 4 | What it costs. | `kb-row-layout-id_8520d8-fd vm-row vm-cmp-pricing` | – | – |
| 5 | Where each one wins. | `kb-row-layout-id_f3cfdb-28 vm-row vm-cmp-strengths` | – | – |
| 6 | Which one should you pick? | `kb-row-layout-id_c23dd1-a2 vm-row vm-band vm-cmp-verdict` | – | – |
| 7 | Moving from SMTP Mailer. | `kb-row-layout-id_f7cc7f-e4 vm-row vm-cmp-switch` | – | – |
| 8 | Sources & method Checked on 13 October 2026 . Plugin numbers | `kb-row-layout-id_370ca7-5d vm-row vm-cmp-sources` | – | – |
| 9 | More comparisons | `kb-row-layout-id_982a65-02 vm-row vm-cmp-more` | – | – |
| 10 | ↺ shared pattern: **Your email, delivered. Free.** (edit in Appearance → Patterns) | – | – | – |

### VuloMail vs Solid Mail – Free SMTP Plugins Compared (`compare-solid-mail`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloMail vs Solid Mail. | `kb-row-layout-id_30b15e-27 vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `compare-easy-wp-smtp-1` | – |
| 2 | The numbers, side by side. | `kb-row-layout-id_da4da3-ce vm-row vm-cmp-glance2` | – | – |
| 3 | What s free, and what isn t. | `kb-row-layout-id_c5c04c-c1 vm-row vm-band vm-cmp-features` | – | – |
| 4 | What it costs. | `kb-row-layout-id_87f8a6-86 vm-row vm-cmp-pricing` | – | – |
| 5 | Where each one wins. | `kb-row-layout-id_b667bc-80 vm-row vm-cmp-strengths` | – | – |
| 6 | Which one should you pick? | `kb-row-layout-id_aee7f8-44 vm-row vm-band vm-cmp-verdict` | – | – |
| 7 | Moving from Solid Mail. | `kb-row-layout-id_732a05-9f vm-row vm-cmp-switch` | – | – |
| 8 | Sources & method Checked on 13 October 2026 . Plugin numbers | `kb-row-layout-id_d3c06b-a2 vm-row vm-cmp-sources` | – | – |
| 9 | More comparisons | `kb-row-layout-id_6d8b8a-07 vm-row vm-cmp-more` | – | – |
| 10 | ↺ shared pattern: **Your email, delivered. Free.** (edit in Appearance → Patterns) | – | – | – |

### VuloMail vs SureMail – Free SMTP Plugins Compared (`compare-suremail`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloMail vs SureMail. | `kb-row-layout-id_af8500-86 vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `compare-easy-wp-smtp-1` | – |
| 2 | The numbers, side by side. | `kb-row-layout-id_10a871-12 vm-row vm-cmp-glance2` | – | – |
| 3 | What s free, and what isn t. | `kb-row-layout-id_4ed31c-ab vm-row vm-band vm-cmp-features` | – | – |
| 4 | What it costs. | `kb-row-layout-id_8f0ae3-e4 vm-row vm-cmp-pricing` | – | – |
| 5 | Where each one wins. | `kb-row-layout-id_8a7dc6-f4 vm-row vm-cmp-strengths` | – | – |
| 6 | Which one should you pick? | `kb-row-layout-id_10cb57-9b vm-row vm-band vm-cmp-verdict` | – | – |
| 7 | Moving from SureMail. | `kb-row-layout-id_41e29f-b0 vm-row vm-cmp-switch` | – | – |
| 8 | Sources & method Checked on 13 October 2026 . Plugin numbers | `kb-row-layout-id_5fc722-84 vm-row vm-cmp-sources` | – | – |
| 9 | More comparisons | `kb-row-layout-id_094883-f0 vm-row vm-cmp-more` | – | – |
| 10 | ↺ shared pattern: **Your email, delivered. Free.** (edit in Appearance → Patterns) | – | – | – |

### VuloMail vs WP Mail SMTP – Free Alternative Compared (`compare-wp-mail-smtp`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloMail vs WP Mail SMTP. | `kb-row-layout-id_4cac1b-fb vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `compare-easy-wp-smtp-1` | – |
| 2 | The numbers, side by side. | `kb-row-layout-id_49635a-35 vm-row vm-cmp-glance2` | – | – |
| 3 | What s free, and what isn t. | `kb-row-layout-id_d81d52-89 vm-row vm-band vm-cmp-features` | – | – |
| 4 | What it costs. | `kb-row-layout-id_187b67-8c vm-row vm-cmp-pricing` | – | – |
| 5 | Where each one wins. | `kb-row-layout-id_430ba7-53 vm-row vm-cmp-strengths` | – | – |
| 6 | Which one should you pick? | `kb-row-layout-id_2c0f20-fe vm-row vm-band vm-cmp-verdict` | – | – |
| 7 | Moving from WP Mail SMTP. | `kb-row-layout-id_38eae0-bd vm-row vm-cmp-switch` | – | – |
| 8 | Sources & method Checked on 13 October 2026 . Plugin numbers | `kb-row-layout-id_c55601-8a vm-row vm-cmp-sources` | – | – |
| 9 | More comparisons | `kb-row-layout-id_242cff-05 vm-row vm-cmp-more` | – | – |
| 10 | ↺ shared pattern: **Your email, delivered. Free.** (edit in Appearance → Patterns) | – | – | – |

### VuloMail vs WSMS (WP SMS) – WordPress SMS Compared (`compare-wsms`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloMail vs WSMS (WP SMS). | `kb-row-layout-id_39c2f6-f0 vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `compare-easy-wp-smtp-1` | – |
| 2 | The numbers, side by side. | `kb-row-layout-id_a06890-86 vm-row vm-cmp-glance2` | – | – |
| 3 | What s free, and what isn t. | `kb-row-layout-id_fe9ada-ee vm-row vm-band vm-cmp-features` | – | – |
| 4 | What it costs. | `kb-row-layout-id_550ed8-63 vm-row vm-cmp-pricing` | – | – |
| 5 | Where each one wins. | `kb-row-layout-id_6116f0-5a vm-row vm-cmp-strengths` | – | – |
| 6 | Which one should you pick? | `kb-row-layout-id_cb7eee-db vm-row vm-band vm-cmp-verdict` | – | – |
| 7 | Using them together. | `kb-row-layout-id_42f0de-b5 vm-row vm-cmp-switch` | – | – |
| 8 | Sources & method Checked on 13 October 2026 . Plugin numbers | `kb-row-layout-id_8017ae-92 vm-row vm-cmp-sources` | – | – |
| 9 | More comparisons | `kb-row-layout-id_4ecbd2-d0 vm-row vm-cmp-more` | – | – |
| 10 | ↺ shared pattern: **Your email, delivered. Free.** (edit in Appearance → Patterns) | – | – | – |

### WordPress SMTP Plugin Comparison (`compare`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloMail vs other WordPress SMTP plugins. | `kb-row-layout-id587_328de7-e0 vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `compare-1` | – |
| 2 | What other SMTP plugins charge for. | `kb-row-layout-id587_19d846-d8 vm-row vm-cmp-glance` | – | – |
| 3 | Eleven plugins, one table. | `kb-row-layout-id587_c08fa7-a7 vm-row vm-band vm-cmp-overview` | `compare-2` | – |
| 4 | Pick a comparison. | `kb-row-layout-id587_3d0b68-1a vm-row vm-cmp-cards` | – | – |
| 5 | Not a like-for-like match | `kb-row-layout-id587_0d0656-9b vm-row vm-cmp-method` | – | – |
| 6 | Sources Checked on 13 October 2026 . Plugin numbers come fro | `kb-row-layout-id587_dbf97d-27 vm-row vm-cmp-sources` | – | – |
| 7 | Free log. Free backup. Free SMS. | `kb-row-layout-id587_e89485-16 vm-row-full vm-cta` | `home-16` | – |
| 8 | What is the best free alternative to WP Mail SMTP? | `vulopilot-faq vulopilot-faq\u002d\u002dicon-right vulopilot-faq\u002d\u002dappearance-cards wp-block-vulopilot-faq vm-post-587-vulopilot-faq` | – | – |

### Contact VuloMail – WordPress SMTP Plugin Support (`contact`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Talk to a human. We answer within a day. | `kb-row-layout-id661_2386b6-f2 vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `contact-1` | – |
| 2 | Email us | `kb-row-layout-id661_9b7eb4-cc vm-row vm-contact-main` | – | – |
| 3 | ↺ shared pattern: **Make every message count.** (edit in Appearance → Patterns) | – | – | – |

### VuloMail Developer API - Email &amp; SMS Hooks for WordPress (`developers`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | A small API that keeps its promises. | `kb-row-layout-id_67ab14-bd vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `developers-1` | – |
| 2 | – | `kb-row-layout-id_470914-fe vm-row vm-dev-code` | `developers-2` | – |
| 3 | Five functions. Guard every call. | `kb-row-layout-id_8b29c0-c5 vm-row vm-band vm-dev-tables` | – | – |
| 4 | Administrators only. Secrets never included. | `kb-row-layout-id_2b5aab-52 vm-row vm-dev-rest` | – | – |
| 5 | Make it opt-in | `kb-row-layout-id_0e0316-85 vm-row vm-dev-rules` | – | – |
| 6 | Ship delivery you don t have to maintain. | `kb-row-layout-id_920be4-21 vm-row-full vm-cta` | `home-16` | – |

### WordPress SMTP Plugin - Send Email via Gmail, SES &amp; More (`email`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Send WordPress email through a real email service. | `kb-row-layout-id589_930380-b4 vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `email-1` | – |
| 2 | What happens when something breaks? | `kb-row-layout-id589_00ec75-10 vm-row vm-email-try` | `email-2` | – |
| 3 | The From address is the most common reason providers reject mail. | `kb-row-layout-id589_524012-40 vm-row vm-deco vm-bg-ink vm-airmail-top vm-email-sender` | `email-3` | – |
| 4 | Six settings. That s the whole page. | `kb-row-layout-id589_5f8d7d-42 vm-row vm-email-settings` | – | – |
| 5 | It reads wp_mail() exactly the way WordPress does. | `kb-row-layout-id589_621819-a8 vm-row vm-band vm-email-parse` | – | – |
| 6 | Which emails does this cover? | `kb-row-layout-id589_608591-e3 vm-row vm-email-cover` | – | – |
| 7 | Why is WordPress not sending emails? | `vulopilot-faq vulopilot-faq\u002d\u002dicon-right vulopilot-faq\u002d\u002dappearance-cards wp-block-vulopilot-faq vm-post-589-vulopilot-faq` | – | – |
| 8 | Fix WordPress email today. | `kb-row-layout-id589_c01f79-28 vm-row-full vm-cta` | `home-16` | – |

### WordPress Email Not Sending? VuloMail FAQ &amp; Fixes (`faq`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Answers, then fixes. | `kb-row-layout-id_2a3961-f0 vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `faq-1` | – |
| 2 | – | `kb-row-layout-id_b5feaf-97 vm-row vm-faq-explorer` | `faq-2` | – |
| 3 | Decode the error message. | `kb-row-layout-id_57068a-40 vm-row vm-band vm-faq-errors` | – | – |
| 4 | Usually a setting, not a bug. | `kb-row-layout-id_63dd79-40 vm-row vm-faq-two` | – | – |
| 5 | Still stuck? Run Diagnostics. | `kb-row-layout-id_a292f0-3b vm-row-full vm-cta` | `home-16` | – |

### VuloMail Features – Email Log, Backup SMTP &amp; SMS Alerts (`features`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Small plugin. Serious delivery. | `kb-row-layout-id591_9a03f6-57 vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `features-1` | – |
| 2 | Routing & failover. | `kb-row-layout-id591_d2c55a-bd vm-row vm-features-body` | `email-2`, `features-2`, `features-3`, `features-4`, `features-5` | – |
| 3 | ↺ shared pattern: **Make every message count.** (edit in Appearance → Patterns) | – | – | – |

### Set Up WordPress SMTP in 5 Minutes – VuloMail Guide (`get-started`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Five steps. About five minutes. | `kb-row-layout-id592_56d60e-19 vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `get-started-1` | – |
| 2 | Install and activate | `kb-row-layout-id592_33688d-25 vm-row vm-gs-steps` | – | – |
| 3 | Five screens. One menu. | `kb-row-layout-id592_f9a77f-38 vm-row vm-deco vm-band vm-gs-screens` | `get-started-2` | – |
| 4 | A tiny glossary. | `kb-row-layout-id592_af1dbd-36 vm-row vm-gs-glossary` | – | – |
| 5 | Next: add a backup. | `kb-row-layout-id592_69d8de-5e vm-row-full vm-cta` | `home-16` | – |
| 6 | What do I need to set up VuloMail? | `vulopilot-faq vulopilot-faq\u002d\u002dicon-right vulopilot-faq\u002d\u002dappearance-cards wp-block-vulopilot-faq vm-post-592-vulopilot-faq` | – | – |

### SMTP Providers for WordPress (`providers`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Use the account you already pay for. | `kb-row-layout-id377_1eae6f-13 vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `providers-1` | – |
| 2 | – | `kb-row-layout-id377_e92977-b5 vm-row vm-prov-explorer` | `providers-2` | – |
| 3 | Primary, backup, and nothing confusing. | `kb-row-layout-id377_508140-bc vm-row vm-band vm-prov-conn` | – | – |
| 4 | Works with almost any mailbox. | `kb-row-layout-id377_42c6d3-67 vm-row vm-split-2c` | `providers-3` | – |
| 5 | Your provider, your rules. | `kb-row-layout-id377_3681ba-01 vm-row-full vm-cta` | `home-16` | – |
| 6 | Which email providers work with VuloMail? | `vulopilot-faq vulopilot-faq\u002d\u002dicon-right vulopilot-faq\u002d\u002dappearance-cards wp-block-vulopilot-faq vm-post-377-vulopilot-faq` | – | – |

### Secure WordPress SMTP Plugin – Encrypted Keys, Private Log (`security`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your keys stay locked. Your log stays home. | `kb-row-layout-id_b9efbb-f7 vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `security-1` | – |
| 2 | Encrypted at rest | `kb-row-layout-id_fa09b3-63 vm-row vm-sec-pillars` | – | – |
| 3 | Two halves. Neither is enough alone. | `kb-row-layout-id_a39def-95 vm-row vm-band vm-split-2c` | `security-2` | – |
| 4 | Strict by default. Generous when you choose. | `kb-row-layout-id_2d3fdd-99 vm-row vm-sec-privacy` | – | – |
| 5 | Everything VuloMail stores, in your own database | `kb-row-layout-id_43a2c7-2a vm-row vm-sec-stored` | – | – |
| 6 | No tracking. No phoning home. | `kb-row-layout-id_593875-fa vm-row vm-sec-ink` | – | – |
| 7 | Private by design. Free by default. | `kb-row-layout-id_ccb88d-23 vm-row-full vm-cta` | `home-16` | – |

### WordPress SMS Notifications (`sms`)
Page script: 1 inline script(s), loaded by the theme automatically.

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | A text reaches you when email doesn t. | `kb-row-layout-id376_375f91-8c vm-row vm-deco vm-grain vm-dots-top vm-pagehero` | `sms-1`, `sms-2` | – |
| 2 | Pick an alert. Write the message. | `kb-row-layout-id376_99b87a-92 vm-row vm-sms-alerts` | `sms-3` | – |
| 3 | Three steps, about three minutes. | `kb-row-layout-id376_8ada98-72 vm-row vm-band vm-sms-steps` | – | – |
| 4 | Small rules that save real money. | `kb-row-layout-id376_d83aa5-95 vm-row vm-sms-rules` | – | – |
| 5 | Three settings. | `kb-row-layout-id376_fd4bbb-8c vm-row vm-sms-settings` | – | – |
| 6 | Know the moment an order lands. | `kb-row-layout-id376_3b2b38-50 vm-row-full vm-cta` | `home-16` | – |
| 7 | Does VuloMail charge for SMS alerts? | `vulopilot-faq vulopilot-faq\u002d\u002dicon-right vulopilot-faq\u002d\u002dappearance-cards wp-block-vulopilot-faq vm-post-376-vulopilot-faq` | – | – |
