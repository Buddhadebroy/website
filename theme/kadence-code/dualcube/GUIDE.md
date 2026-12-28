# DualCube: install guide

Built 2026-12-28 12:19 UTC. The page code is in this folder (`theme/kadence-code/dualcube/`):

| What | File |
|---|---|
| Theme zip (shared by every brand) | `theme/astra-child.zip` |
| Mega menu code | `mega-menus/<name>.html` |
| **Import file: settings + every page** | `dualcube-import.json.gz` |
| Page code, one file per page (the import already has it) | `<page>.html` |
| Images for the Media Library (18) | `images/` |

Do the steps in this order.

## 1. Upload the images
The theme holds no images. Media → **Add New** → drag in every file of `images/` (18 files) and keep their names. The page code links to them by name, and the theme finds them wherever WordPress stores them. Do this first, so the pages show their images as soon as you paste them.

On the live site 17 of them are already in the Media Library under another name, and the theme uses those (after the settings import). There, upload only: `dualcube-brands-moowoodle.png`.

SVG files upload only for administrators (the theme allows them for you).

## 2. Upload the theme
1. Plugins → Add New: install and activate **Kadence Blocks**.
2. Appearance → Themes → Add New: install **Astra** (the parent theme, do not activate it).
3. Appearance → Themes → Add New → Upload Theme → `astra-child.zip` → Install → **Activate** (if **Astra Child** is already installed, choose **Replace current with uploaded**; the brand chosen in the older *Universal Astra Child* theme is kept).
4. Appearance → Customize → **Website Brand** → **DualCube** → Publish. Only DualCube's CSS/JS, header and footer load; the DualCube Graphic and Icon blocks are available for every brand.


## 3. Import the website
Appearance → **Customize** → **Website Brand** → **Import website settings** → choose `dualcube-import.json.gz` → **Import**. The Customizer reloads with DualCube selected. The theme holds no website settings: this file brings them (which CSS and JS each page loads, header, menu, mega menus, colours, fonts, buttons, drawings, shared sections), and the header, menu, mega menus, footer and shared sections are created on that reload. Tick **Also create or update the pages** to create every page with its Kadence code too (pages with the same slug are replaced; otherwise paste the page files as below). Import again after every update.

The mega menu and menu steps below are only needed if you build them by hand instead.

The import fills in the header for you: logo, top bar, buttons, colours and heights (Appearance → Customize → Header Builder), and creates the footer. Change them there any time.

**Popups** are in Appearance → **Popups** (after Mega Menus): build one with blocks and choose in **Popup settings** which pages show it, when it opens (the visitor is about to leave, a button with the popup's link, after some seconds) and when it comes back after closing (every visit, after 24 hours, never).

**Fonts** come from Appearance → Customize → Global → **Typography** (body font and heading font). The theme sets them to the site's fonts once; Astra loads them and serves them from your own site. Change the font there and every page follows. The theme holds no font files.

It also creates **13 shared sections** as synced patterns: sections that are the same on several pages. Edit one in Appearance → **Patterns** and every page that uses it changes. The page code already uses them, so there is nothing to paste for these. Import the settings **before** you paste the pages: a shared section stays empty until its pattern exists.

| Pattern | Used on |
|---|---|
| **DualCube: Simple yearly pricing. Pick your sites.** | PayPal subscriptions for Moodle, Stripe subscriptions for Moodle |
| **DualCube: Price cards** | LearnCommerce Pro for Moodle, Stripe Payment Pro for Moodle |
| **DualCube: Customer logos** | LMS Development Company &amp; eLearning Solutions, LMS for Coaching Centres, Built and Run for You, Corporate Training LMS, Built and Run for You, LMS for Schools and Colleges, Built and Run for You, LMS for Government, Built and Run for You, Healthcare Training LMS, Built and Run for You, LMS for Nonprofits, Built and Run for You |
| **DualCube: Plugin reviews** | Course Store and WooCommerce Integration for Moodle, Payment gateway integration for Moodle and WordPress |
| **DualCube: From the team behind MooWoodle and Stripe Payment Pro.** | PayPal subscriptions for Moodle, Stripe subscriptions for Moodle |
| **DualCube: What DualCube does for you** | eLearning Solution for Course Creators, Educube Campus, eLearning Solution for Companies |
| **DualCube: Proven with organisations around the world.** | Corporate Training LMS, Built and Run for You, LMS for Government, Built and Run for You, Healthcare Training LMS, Built and Run for You, LMS for Nonprofits, Built and Run for You |
| **DualCube: Proven with educators around the world.** | LMS Development Company &amp; eLearning Solutions, LMS for Coaching Centres, Built and Run for You, LMS for Schools and Colleges, Built and Run for You |
| **DualCube: See what your platform is missing** | Notes from the eLearning trenches, Frequently asked questions, Stripe Payment Pro changelog, Refund policy, All solutions |
| **DualCube: Questions? We are here to help.** | MooWoodle Pro changelog, Privacy policy, Request a refund, Support policy, Terms and conditions |
| **DualCube: DualCube in numbers** | AI Learning Platform and AI Assistant for Moodle, LMS API Development and Integrations, Course Store and WooCommerce Integration for Moodle, Custom LMS Development on Moodle, Get a Fixed Quote for Your LMS Project, LMS Branding and UI Design, LMS Migration and Moodle Upgrades, Payment gateway integration for Moodle and WordPress, Moodle Plugin Development, LMS Technical Consulting, Moodle Theme Development |
| **DualCube: What does it cost?** | AI Learning Platform and AI Assistant for Moodle, LMS API Development and Integrations, Course Store and WooCommerce Integration for Moodle, Custom LMS Development on Moodle, LMS Branding and UI Design, LMS Migration and Moodle Upgrades, Payment gateway integration for Moodle and WordPress, Moodle Plugin Development, LMS Technical Consulting, Moodle Theme Development |
| **DualCube: Educube facts** | eLearning Solution for Course Creators, eLearning Solution for Companies |

## 4. Settings
1. Settings → Permalinks → **Post name** → Save Changes.

## 5. Mega menus
For each row: Appearance → **Mega Menus** → Add New → type the **title** exactly as shown (the title picks the panel's style) → ⋮ menu (top right) → **Code editor** → paste the whole file → **Exit code editor** → **Publish**.

| # | Title | File |
|---|---|---|
| 1 | **Products** | `mega-menus/products.html` |
| 2 | **Services** | `mega-menus/services.html` |
| 3 | **Who it’s for** | `mega-menus/who-it-s-for.html` |
| 4 | **Resources** | `mega-menus/resources.html` |

## 6. Menu
1. Appearance → Menus → **create a new menu** → name: **DualCube Menu** → Create Menu.
2. Add the items below as **Custom Links** (URL + Link Text), in this order. Drag sub items under their parent (slightly to the right).
3. Items with a mega menu: open the item (click its arrow) → **Mega menu** → choose it. Their URL is `#`.
4. Menu Settings → Display location: tick **Primary Menu** and **Mobile Menu** → **Save Menu**.

| # | Link Text | URL | Sub item of | Mega menu |
|---|---|---|---|---|
| 1 | **Products** | `#` | – | Products |
| 2 | Book a free call → | `https://calendly.com/moodle-partner/meeting-with-dualcube` | Products | – |
| 3 | Educube Campus | `/educube-campus/` | Products | – |
| 4 | Educube Academy | `/educube-academy/` | Products | – |
| 5 | Educube Corporate Learning | `/educube-corporate-learning/` | Products | – |
| 6 | MooWoodle Pro | `/product/moowoodle-pro/` | Products | – |
| 7 | Stripe Payment Pro for Moodle | `/product/moodle-stripe-payment-pro/` | Products | – |
| 8 | LearnCommerce Pro | `/product/learncommerce-pro/` | Products | – |
| 9 | Stripe Payment Gateway | `/product/moodle-stripe-payment-gateway/` | Products | – |
| 10 | PayPal Payment Gateway | `/product/moodle-paypal-payment-gateway/` | Products | – |
| 11 | Free Moodle plugins and themes | `/moodle-plugins-themes/` | Products | – |
| 12 | **Services** | `#` | – | Services |
| 13 | Talk about your project → | `https://calendly.com/moodle-partner/meeting-with-dualcube` | Services | – |
| 14 | Custom LMS Development | `/custom-lms-development/` | Services | – |
| 15 | AI Learning Platform | `/ai-learning-platform/` | Services | – |
| 16 | LMS Branding &amp; UI Design | `/lms-branding-ui-design/` | Services | – |
| 17 | Theme Development for Moodle | `/theme-development-for-moodle/` | Services | – |
| 18 | Plugin Development for Moodle | `/plugin-development-for-moodle/` | Services | – |
| 19 | LMS Migration &amp; Upgrades | `/lms-migration-upgrades/` | Services | – |
| 20 | Payment Gateway Integration | `/payment-gateway-integration/` | Services | – |
| 21 | Commerce Integrations | `/commerce-integrations/` | Services | – |
| 22 | API Development &amp; Integrations | `/api-development-integrations/` | Services | – |
| 23 | Technical Consulting | `/technical-consulting/` | Services | – |
| 24 | **Who it’s for** | `#` | – | Who it’s for |
| 25 | Not sure? Ask us → | `https://calendly.com/moodle-partner/meeting-with-dualcube` | Who it’s for | – |
| 26 | Schools and colleges | `/education/` | Who it’s for | – |
| 27 | Coaching centres | `/coaching-centres/` | Who it’s for | – |
| 28 | Companies | `/corporate-training/` | Who it’s for | – |
| 29 | Healthcare | `/healthcare/` | Who it’s for | – |
| 30 | Government | `/government/` | Who it’s for | – |
| 31 | Nonprofits | `/nonprofits/` | Who it’s for | – |
| 32 | **Resources** | `#` | – | Resources |
| 33 | Talk to a person → | `https://calendly.com/moodle-partner/meeting-with-dualcube` | Resources | – |
| 34 | Blog | `https://dualcube.com/blog/` | Resources | – |
| 35 | Documentation | `https://dualcube.com/docs/moowoodle-pro/` | Resources | – |
| 36 | About us | `/about-us/` | Resources | – |
| 37 | Support | `/support/` | Resources | – |
| 38 | Contact us | `/contact-us/` | Resources | – |

On a computer a mega menu item opens its panel; on phones it opens its sub items, which is why they are in the menu too.

## 7. Products (WooCommerce)
These are WooCommerce products, not pages: do not create pages for them. The menu, the footer and every button link to `/product/<slug>/`. The single product page shows only the product's description, in the website's design (`brands/dualcube/woocommerce/content-single-product.php`). The quickest way: in Customize → Website Brand → **Import website settings** tick **Replace the descriptions of existing WooCommerce products**; prices, plans and settings stay. Or by hand, for each row: Products → the product with this slug → ⋮ menu → **Code editor** → paste the whole file in place of the old description → **Update**.

| Product slug | Code |
|---|---|
| `learncommerce-pro` | `products/learncommerce-pro.html` |
| `moodle-paypal-payment-gateway` | `products/moodle-paypal-payment-gateway.html` |
| `moodle-stripe-payment-gateway` | `products/moodle-stripe-payment-gateway.html` |
| `moodle-stripe-payment-pro` | `products/moodle-stripe-payment-pro.html` |
| `moowoodle-pro` | `products/moowoodle-pro.html` |

`[variation_display]` in the description prints the plan picker, **Buy Now** and the price bar at the bottom of the screen, from the product's variations: change names and prices in WooCommerce. The three price cards further down are normal blocks whose price, saving and price per site are `[plan_price plan="2"]` (add `show="save"` or `show="per-site"`), also from the variations: plan 1, 2 and 3 are the plans in the picker, sorted by their number of sites, so name every variation with it (1 Site, 3 Sites, 10 Sites). `[api_meta key="_api_new_version"]` and `[api_meta key="_api_last_updated" format="date"]` show the latest release and its date from the product (WooCommerce API Manager); `default="…"` is the text shown while the product has none. Every button puts its plan in the cart and opens the checkout. A product whose description has no Kadence blocks keeps WooCommerce's own layout.

## 8. Forms (VuloForm)
Every form is a **VuloForm** form: no other form plugin and no form CSS of the website. The form's box and text are Kadence blocks; its fields are one **VuloForm** block. Install and activate the VuloForm plugin, build each form in VuloForm (fields as on the website), then select the VuloForm block → sidebar → choose the form (already chosen where the table shows a form). The form design is the theme's `assets/vuloform/vuloform.css`, section **dualcube** (loaded only when VuloForm is active; it will move into the VuloForm plugin as its form design templates).

| Where | VuloForm blocks | Form |
|---|---|---|
| Contact DualCube | 1 | choose in the sidebar |
| Get a Fixed Quote for Your LMS Project | 1 | choose in the sidebar |
| Support for DualCube products | 1 | choose in the sidebar |

## 9. Pages, one by one
For each row: Pages → Add New → **title** and **slug** from the table (slug: Page settings → URL) → ⋮ menu → **Code editor** → paste the whole file → **Exit code editor** → **Publish**.

**Graphics and animations are already inside the code.** Each graphic is a *DualCube Graphic* block in its section, and the animations come from the theme's CSS and JS, so there is nothing to add by hand. The section lists at the end only show where each one is.

When the pages are in: Settings → Reading → *Your homepage displays*: **A static page** → Homepage: **LMS Development Company &amp; eLearning Solutions** → Save.

| # | Page title | Slug | File | Sections | Graphics |
|---|---|---|---|---|---|
| 1 | LMS Development Company &amp; eLearning Solutions | `home` (home) | `home.html` | 18 | 15 |
| 2 | About DualCube | `about-us` | `about-us.html` | 9 | 1 |
| 3 | AI Learning Platform and AI Assistant for Moodle | `ai-learning-platform` | `ai-learning-platform.html` | 8 | 1 |
| 4 | LMS API Development and Integrations | `api-development-integrations` | `api-development-integrations.html` | 8 | 1 |
| 5 | Notes from the eLearning trenches | `blog` | `blog.html` | 4 | 0 |
| 6 | LMS for Coaching Centres, Built and Run for You | `coaching-centres` | `coaching-centres.html` | 14 | 9 |
| 7 | Course Store and WooCommerce Integration for Moodle | `commerce-integrations` | `commerce-integrations.html` | 8 | 1 |
| 8 | Contact DualCube | `contact-us` | `contact-us.html` | 4 | 1 |
| 9 | Corporate Training LMS, Built and Run for You | `corporate-training` | `corporate-training.html` | 13 | 8 |
| 10 | Custom LMS Development on Moodle | `custom-lms-development` | `custom-lms-development.html` | 8 | 1 |
| 11 | LMS for Schools and Colleges, Built and Run for You | `education` | `education.html` | 13 | 8 |
| 12 | eLearning Solution for Course Creators | `educube-academy` | `educube-academy.html` | 10 | 17 |
| 13 | Educube Campus | `educube-campus` | `educube-campus.html` | 10 | 19 |
| 14 | eLearning Solution for Companies | `educube-corporate-learning` | `educube-corporate-learning.html` | 10 | 17 |
| 15 | Frequently asked questions | `faqs` | `faqs.html` | 3 | 0 |
| 16 | Get a Fixed Quote for Your LMS Project | `get-a-quote` | `get-a-quote.html` | 4 | 2 |
| 17 | LMS for Government, Built and Run for You | `government` | `government.html` | 13 | 8 |
| 18 | Healthcare Training LMS, Built and Run for You | `healthcare` | `healthcare.html` | 13 | 8 |
| 19 | LMS Branding and UI Design | `lms-branding-ui-design` | `lms-branding-ui-design.html` | 8 | 1 |
| 20 | LMS Migration and Moodle Upgrades | `lms-migration-upgrades` | `lms-migration-upgrades.html` | 8 | 1 |
| 21 | Moodle plugins and themes by DualCube | `moodle-plugins-themes` | `moodle-plugins-themes.html` | 6 | 4 |
| 22 | Stripe Payment Pro changelog | `moodle-stripe-payment-pro-changelog` | `moodle-stripe-payment-pro-changelog.html` | 3 | 0 |
| 23 | MooWoodle Pro changelog | `moowoodle-pro-changelog` | `moowoodle-pro-changelog.html` | 3 | 0 |
| 24 | LMS for Nonprofits, Built and Run for You | `nonprofits` | `nonprofits.html` | 13 | 8 |
| 25 | Page not found | `not-found` | `not-found.html` | 4 | 0 |
| 26 | Payment gateway integration for Moodle and WordPress | `payment-gateway-integration` | `payment-gateway-integration.html` | 8 | 1 |
| 27 | Moodle Plugin Development | `plugin-development-for-moodle` | `plugin-development-for-moodle.html` | 8 | 1 |
| 28 | Privacy policy | `privacy-policy` | `privacy-policy.html` | 25 | 0 |
| 29 | Refund policy | `refund-policy` | `refund-policy.html` | 8 | 0 |
| 30 | Request a refund | `refund-request` | `refund-request.html` | 2 | 0 |
| 31 | Services and engagement rates | `service-rates` | `service-rates.html` | 34 | 0 |
| 32 | All solutions | `solutions` | `solutions.html` | 9 | 0 |
| 33 | Support policy | `support-policy` | `support-policy.html` | 10 | 0 |
| 34 | Support for DualCube products | `support` | `support.html` | 7 | 2 |
| 35 | LMS Technical Consulting | `technical-consulting` | `technical-consulting.html` | 8 | 1 |
| 36 | Terms and conditions | `terms-and-condition` | `terms-and-condition.html` | 23 | 0 |
| 37 | Moodle Theme Development | `theme-development-for-moodle` | `theme-development-for-moodle.html` | 8 | 1 |

## 10. Sections of every page (for reference)
In the order they appear. *Graphic* = the graphic block in that section (pick another one in its block sidebar). *Animated* = moves on its own or when scrolled into view.

### LMS Development Company &amp; eLearning Solutions (`home`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Let’s bring your teaching and training online. | `v7-hero` | `home-1` | yes |
| 2 | Trusted by schools, colleges, academies and companies around ↺ with the shared pattern **Customer logos** | `hm-logos` | – | – |
| 3 | You teach. We do the rest. | `hm-sec x-how` | `home-3` | yes |
| 4 | Bring your courses with you. | `sec x-move hm-sec` | `home-4` | yes |
| 5 | DualCube eLearning, wherever people learn. Schools Colleges  | `hm-ed3` | – | yes |
| 6 | From notebooks to one academy. | `hm-sec hm-soft hm-one` | `home-5` | yes |
| 7 | Built around the reasons learners give up. | `hm-sec hm-soft` | `home-6`, `home-7` | yes |
| 8 | Teach more. Mark less. | `hm-sec` | `home-8`, `home-9` | yes |
| 9 | See every course, and who needs help. | `hm-sec hm-soft` | `home-10`, `home-11` | yes |
| 10 | Sell your courses the way you want. | `hm-sec hm-dark` | `home-12` | yes |
| 11 | Built in. Ready on day one. | `hm-sec hm-soft` | – | yes |
| 12 | AI that helps, without taking over. | `hm-sec hm-ai` | `home-13` | yes |
| 13 | Your learners’ data, safe and yours. | `hm-sec hm-sec-dk` | `home-14` | yes |
| 14 | Need something different? We build that too. | `hm-sec hm-soft` | – | yes |
| 15 | ↺ shared pattern: **Proven with educators around the world.** (edit in Appearance → Patterns) | – | – | – |
| 16 | You’ll know the price before we build anything. | `sec v13-price pq hm-sec` | `home-15` | yes |
| 17 | Fair questions, straight answers. | `hm-sec` | – | yes |
| 18 | See your academy before you decide. | `hm-end` | – | – |

### About DualCube (`about-us`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | On a mission to change lives through learning. | `ab-hero` | `about-us-1` | yes |
| 2 | Trusted by schools, colleges, academies and companies around | `ab-logos` | – | – |
| 3 | One team for the platform, and everything around it. | `pg-sec` | – | yes |
| 4 | A decade of learning platforms, in numbers. | `ab-num` | – | yes |
| 5 | What we believe, and what you can expect. | `pg-sec soft` | – | yes |
| 6 | Wherever people learn. | `pg-sec tight` | – | yes |
| 7 | Not developers. Not IT teams. Just people who needed it to work. | `pg-sec soft` | – | yes |
| 8 | Questions people ask us first. | `pg-sec` | – | yes |
| 9 | Let’s build your academy together. | `pg-end` | – | – |

### AI Learning Platform and AI Assistant for Moodle (`ai-learning-platform`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | An AI assistant. Inside your platform. Using your material. | `p5-hero` | `ai-learning-platform-1` | yes |
| 2 | Your team is busy. Not all of it needs them. | `pg-sec soft` | – | yes |
| 3 | Six jobs it takes off your plate. | `pg-sec` | – | yes |
| 4 | Inside the platform you already have. | `pg-sec soft` | – | yes |
| 5 | From a free call to a working assistant. ↺ with the shared pattern **What does it cost?** | `pg-sec` | – | yes |
| 6 | A decade of learning platforms, not a pivot. ↺ with the shared pattern **DualCube in numbers** | `pg-sec p5-trust` | – | yes |
| 7 | Questions people ask us first. | `pg-sec soft` | – | yes |
| 8 | See where AI would help. | `pg-sec` | – | – |

### LMS API Development and Integrations (`api-development-integrations`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your LMS. Your other systems. Finally in sync. | `p5-hero` | `api-development-integrations-1` | yes |
| 2 | Your LMS knows everything. Your other systems don’t. | `pg-sec soft` | – | yes |
| 3 | Six connections we build. | `pg-sec` | – | yes |
| 4 | The right connection for each system. | `pg-sec soft` | – | yes |
| 5 | From a free call to data that moves itself. ↺ with the shared pattern **What does it cost?** | `pg-sec` | – | yes |
| 6 | Built to hand over, not to lock you in. ↺ with the shared pattern **DualCube in numbers** | `pg-sec p5-trust` | – | yes |
| 7 | Questions people ask us first. | `pg-sec soft` | – | yes |
| 8 | Let your systems talk to each other. | `pg-sec` | – | – |

### Notes from the eLearning trenches (`blog`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Notes from the eLearning trenches | `pg-sec tp-hero` | – | yes |
| 2 | Online learning has changed dramatically. Learners now expec | `pg-sec soft` | – | – |
| 3 | Questions educators ask us first. | `pg-sec` | – | yes |
| 4 | ↺ shared pattern: **See what your platform is missing** (edit in Appearance → Patterns) | – | – | – |

### LMS for Coaching Centres, Built and Run for You (`coaching-centres`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your centre’s own learning platform. Built and run for you. ↺ with the shared pattern **Customer logos** | `hm-hero ed-hero` | `coaching-centres-1` | yes |
| 2 | You bring the courses. We build the platform. | `hm-sec hm-soft` | `coaching-centres-2` | yes |
| 3 | Lessons, mock tests and scores, on their phone. | `hm-sec` | `coaching-centres-3` | yes |
| 4 | Fewer than half of paying students finish. We follow up on the rest. | `hm-sec hm-soft` | `coaching-centres-4` | yes |
| 5 | Mock tests and scores, without the marking. | `hm-sec` | `coaching-centres-5` | yes |
| 6 | Sell a batch. Students start the moment they pay. | `hm-sec hm-dark` | `coaching-centres-6` | yes |
| 7 | Emails that follow up so you don’t have to. | `hm-sec hm-soft` | `coaching-centres-7` | yes |
| 8 | Your name on every screen. | `hm-sec` | `coaching-centres-8` | yes |
| 9 | From the first call to your first paid student. | `hm-sec hm-soft` | – | yes |
| 10 | Start with a ready platform, or keep the store you have. | `hm-sec hm-dark` | – | yes |
| 11 | What you get from the first day. | `hm-sec` | – | yes |
| 12 | ↺ shared pattern: **Proven with educators around the world.** (edit in Appearance → Patterns) | – | – | – |
| 13 | Questions people ask us first. | `hm-sec` | – | yes |
| 14 | Tell us how your centre teaches. | `hm-end` | – | – |

### Course Store and WooCommerce Integration for Moodle (`commerce-integrations`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your courses. Your store. Enrolled at any hour. | `p5-hero` | `commerce-integrations-1` | yes |
| 2 | You built the courses. Let them sell themselves. | `pg-sec soft` | – | yes |
| 3 | Six things a real store gives you. | `pg-sec` | – | yes |
| 4 | A store on WordPress, or inside Moodle itself. | `pg-sec soft` | – | yes |
| 5 | From a free call to your first sale. ↺ with the shared pattern **What does it cost?** | `pg-sec` | – | yes |
| 6 | We built the plugin this store runs on. ↺ with the shared patterns **DualCube in numbers**, **Plugin reviews** | `pg-sec p5-trust` | – | yes |
| 7 | Questions people ask us first. | `pg-sec soft` | – | yes |
| 8 | Open your course store. | `pg-sec` | – | – |

### Contact DualCube (`contact-us`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | From concept to code, we build what you imagine. | `cp-hero` | `contact-us-1` | yes |
| 2 | Tell us what you’re building. We’ll take it from there. | `sec cp-sec-soft` | – | yes |
| 3 | Questions educators ask us first. | `sec` | – | yes |
| 4 | See what your platform is missing. | `cta-band` | – | – |

### Corporate Training LMS, Built and Run for You (`corporate-training`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your company’s own learning platform. Built and run for you. ↺ with the shared pattern **Customer logos** | `hm-hero ed-hero` | `corporate-training-1` | yes |
| 2 | You bring the courses. We build the platform. | `hm-sec hm-soft` | `corporate-training-2` | yes |
| 3 | One plan, with what is due first. | `hm-sec` | `corporate-training-3` | yes |
| 4 | Less than a third of a manager’s time goes to their people. We take so | `hm-sec hm-soft` | `corporate-training-4` | yes |
| 5 | See your team, and who has gone quiet. | `hm-sec` | `corporate-training-5` | yes |
| 6 | Your directory. Your servers, if you want. | `hm-sec hm-dark` | `corporate-training-6` | yes |
| 7 | Reports that reach managers on their own. | `hm-sec` | `corporate-training-7` | yes |
| 8 | From the first call to your first course going live. | `hm-sec hm-soft` | – | yes |
| 9 | Start with a ready platform, or build around your company. | `hm-sec hm-dark` | – | yes |
| 10 | What you can use today, and what you cannot yet. | `hm-sec` | – | yes |
| 11 | ↺ shared pattern: **Proven with organisations around the world.** (edit in Appearance → Patterns) | – | – | – |
| 12 | Questions people ask us first. | `hm-sec` | – | yes |
| 13 | Tell us how your company trains. | `hm-end` | – | – |

### Custom LMS Development on Moodle (`custom-lms-development`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your LMS. Your rules. Code you own. | `p5-hero` | `custom-lms-development-1` | yes |
| 2 | Your organisation is unique. Your LMS should be too. | `pg-sec soft` | – | yes |
| 3 | We build what a ready-made LMS rarely fits. | `pg-sec` | – | yes |
| 4 | We start from what works, and build only what is missing. | `pg-sec soft` | – | yes |
| 5 | From a free call to the handover. ↺ with the shared pattern **What does it cost?** | `pg-sec` | – | yes |
| 6 | Built by the team behind popular Moodle plugins. ↺ with the shared pattern **DualCube in numbers** | `pg-sec p5-trust` | – | yes |
| 7 | Questions people ask us first. | `pg-sec soft` | – | yes |
| 8 | Ready to plan your platform? | `pg-sec` | – | – |

### LMS for Schools and Colleges, Built and Run for You (`education`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your school’s own learning platform. Built and run for you. ↺ with the shared pattern **Customer logos** | `hm-hero ed-hero` | `education-1` | yes |
| 2 | You bring the courses. We build the platform. | `hm-sec hm-soft` | `education-2` | yes |
| 3 | Everything for their courses, in one place. | `hm-sec` | `education-3` | yes |
| 4 | Less than half of the job is teaching. We take some of the rest. | `hm-sec hm-soft` | `education-4` | yes |
| 5 | See every class without asking. | `hm-sec` | `education-5` | yes |
| 6 | Hundreds of students, added in minutes. | `hm-sec hm-soft` | `education-6` | yes |
| 7 | Your platform. Your data. | `hm-sec` | `education-7` | yes |
| 8 | From the first call to the first day of term. | `hm-sec hm-soft` | – | yes |
| 9 | A ready platform, or one built around your rules. | `hm-sec hm-dark` | – | yes |
| 10 | What you can use today, and what you cannot yet. | `hm-sec` | – | yes |
| 11 | ↺ shared pattern: **Proven with educators around the world.** (edit in Appearance → Patterns) | – | – | – |
| 12 | Questions people ask us first. | `hm-sec` | – | yes |
| 13 | Tell us how your school teaches. | `hm-end` | – | – |

### eLearning Solution for Course Creators (`educube-academy`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Sell your courses on your own platform. ↺ with the shared pattern **Educube facts** | `ec-hero` | `educube-academy-1` | yes |
| 2 | What you get with Educube Academy | `cp-all` | – | – |
| 3 | Sell your courses any way you like | `cp-fts` | `educube-academy-2`, `educube-academy-3`, `educube-academy-4`, `educube-academy-5`, `educube-academy-6`, `educube-academy-7`, `educube-academy-8`, `educube-academy-9`, `educube-academy-10`, `educube-academy-11`, `educube-academy-12`, `educube-academy-13`, `educube-academy-14`, `educube-academy-15`, `educube-academy-16` | yes |
| 4 | Standard LMS features, also included | `ec-sec ec-soft` | – | yes |
| 5 | How we set it up for you | `ec-sec` | – | yes |
| 6 | Choose where your data is stored | `cp-band` | – | – |
| 7 | One monthly price, sized to your academy ↺ with the shared pattern **What DualCube does for you** | `ec-sec` | – | yes |
| 8 | Frequently asked questions | `ec-sec ec-soft ec-faq` | – | – |
| 9 | DualCube eLearning for other organisations | `ec-sec dc-educube-academy-ec-sec` | – | yes |
| 10 | Book a free 30-minute call | `ec-cta` | `educube-academy-17` | yes |

### Educube Campus (`educube-campus`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your school’s own online learning platform. | `ec-hero` | `educube-campus-1` | yes |
| 2 | What you get with Educube Campus | `cp-all` | – | – |
| 3 | Video lessons students can watch at any time | `cp-fts` | `educube-academy-13`, `educube-campus-2`, `educube-campus-3`, `educube-campus-4`, `educube-campus-5`, `educube-campus-6`, `educube-academy-11`, `educube-campus-7`, `educube-campus-8`, `educube-campus-9`, `educube-campus-10`, `educube-academy-15`, `educube-campus-11`, `educube-campus-12`, `educube-campus-13`, `educube-campus-14`, `educube-campus-15` | yes |
| 4 | Standard LMS features, also included | `ec-sec ec-soft` | – | yes |
| 5 | How we set it up for you | `ec-sec` | – | yes |
| 6 | Choose where your data is stored | `cp-band` | – | – |
| 7 | One yearly price per student ↺ with the shared pattern **What DualCube does for you** | `ec-sec` | – | yes |
| 8 | Frequently asked questions | `ec-sec ec-soft ec-faq` | – | – |
| 9 | Educube for other organisations | `ec-sec dc-educube-campus-ec-sec` | – | yes |
| 10 | Book a free 30-minute call | `ec-cta` | `educube-academy-17` | yes |

### eLearning Solution for Companies (`educube-corporate-learning`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Train every employee on one platform. ↺ with the shared pattern **Educube facts** | `ec-hero` | `educube-corporate-learning-1` | yes |
| 2 | What you get with Educube Corporate Learning | `cp-all` | – | – |
| 3 | Sign in with your work account | `cp-fts` | `educube-corporate-learning-2`, `educube-corporate-learning-3`, `educube-corporate-learning-4`, `educube-corporate-learning-5`, `educube-corporate-learning-6`, `educube-campus-12`, `educube-corporate-learning-7`, `educube-campus-8`, `educube-corporate-learning-8`, `educube-campus-14`, `educube-corporate-learning-9`, `educube-corporate-learning-10`, `educube-corporate-learning-11`, `educube-corporate-learning-12`, `educube-corporate-learning-13` | yes |
| 4 | Standard LMS features, also included | `ec-sec ec-soft` | – | yes |
| 5 | How we set it up for you | `ec-sec` | – | yes |
| 6 | Choose where your data is stored | `cp-band` | – | – |
| 7 | One price per active employee ↺ with the shared pattern **What DualCube does for you** | `ec-sec` | – | yes |
| 8 | Frequently asked questions | `ec-sec ec-soft ec-faq` | – | – |
| 9 | DualCube eLearning for other organisations | `ec-sec dc-educube-corporate-learning-ec-sec` | – | yes |
| 10 | Book a free 30-minute call | `ec-cta` | `educube-academy-17` | yes |

### Frequently asked questions (`faqs`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Frequent Questions | `pg-sec tp-hero` | – | yes |
| 2 | – | `pg-sec soft` | – | – |
| 3 | ↺ shared pattern: **See what your platform is missing** (edit in Appearance → Patterns) | – | – | – |

### Get a Fixed Quote for Your LMS Project (`get-a-quote`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your project. One fixed price. In writing. | `p5-hero qh` | `get-a-quote-1`, `get-a-quote-2` | yes |
| 2 | From your brief to a fixed price. | `pg-sec` | – | yes |
| 3 | Trusted by schools, institutes and educators around the worl ↺ with the shared pattern **DualCube in numbers** | `pg-sec soft qt` | – | – |
| 4 | Questions people ask us first. | `pg-sec` | – | yes |

### LMS for Government, Built and Run for You (`government`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your department’s own learning platform. Built and run for you. ↺ with the shared pattern **Customer logos** | `hm-hero ed-hero` | `government-1` | yes |
| 2 | You bring the courses. We build the platform. | `hm-sec hm-soft` | `government-2` | yes |
| 3 | Required training, done on any device. | `hm-sec` | `government-3` | yes |
| 4 | Over a quarter of federal staff are 55 or older. We help pass on what  | `hm-sec hm-soft` | `government-4` | yes |
| 5 | Every department on one platform. | `hm-sec` | `government-5` | yes |
| 6 | Free courses for citizens, on any phone. | `hm-sec hm-dark` | `government-6` | yes |
| 7 | Owned, not rented. | `hm-sec` | `government-7` | yes |
| 8 | From the first call to your first course going live. | `hm-sec hm-soft` | – | yes |
| 9 | Staff training is one job. Public courses are another. | `hm-sec hm-dark` | – | yes |
| 10 | What you can use today, and what you cannot yet. | `hm-sec` | – | yes |
| 11 | ↺ shared pattern: **Proven with organisations around the world.** (edit in Appearance → Patterns) | – | – | – |
| 12 | Questions people ask us first. | `hm-sec` | – | yes |
| 13 | Tell us how your department trains. | `hm-end` | – | – |

### Healthcare Training LMS, Built and Run for You (`healthcare`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your hospital’s own learning platform. Built and run for you. ↺ with the shared pattern **Customer logos** | `hm-hero ed-hero` | `healthcare-1` | yes |
| 2 | You bring the courses. We build the platform. | `hm-sec hm-soft` | `healthcare-2` | yes |
| 3 | Training that fits between shifts. | `hm-sec` | `healthcare-3` | yes |
| 4 | Over a quarter of compliance work falls on clinicians. We take the tra | `hm-sec hm-soft` | `healthcare-4` | yes |
| 5 | See your team’s training without chasing. | `hm-sec` | `healthcare-5` | yes |
| 6 | Records ready when someone asks. | `hm-sec hm-dark` | `healthcare-6` | yes |
| 7 | Your platform. Your data. | `hm-sec` | `healthcare-7` | yes |
| 8 | From the first call to your first course going live. | `hm-sec hm-soft` | – | yes |
| 9 | A hospital trains its staff. A health educator sells courses. | `hm-sec hm-dark` | – | yes |
| 10 | What you can use today, and what you cannot yet. | `hm-sec` | – | yes |
| 11 | ↺ shared pattern: **Proven with organisations around the world.** (edit in Appearance → Patterns) | – | – | – |
| 12 | Questions people ask us first. | `hm-sec` | – | yes |
| 13 | Tell us how your organisation trains. | `hm-end` | – | – |

### LMS Branding and UI Design (`lms-branding-ui-design`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your brand. On every screen. Easy to find your way. | `p5-hero` | `lms-branding-ui-design-1` | yes |
| 2 | Your platform should look like yours, and be easy to use. | `pg-sec soft` | – | yes |
| 3 | Six things a stock theme won’t do. | `pg-sec` | – | yes |
| 4 | On the platform you already run. | `pg-sec soft` | – | yes |
| 5 | From a free call to a platform that looks like yours. ↺ with the shared pattern **What does it cost?** | `pg-sec` | – | yes |
| 6 | Designed and built by one team. ↺ with the shared pattern **DualCube in numbers** | `pg-sec p5-trust` | – | yes |
| 7 | Questions people ask us first. | `pg-sec soft` | – | yes |
| 8 | Make your platform unmistakably yours. | `pg-sec` | – | – |

### LMS Migration and Moodle Upgrades (`lms-migration-upgrades`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Move platforms. Keep your history. Nothing lost. | `p5-hero` | `lms-migration-upgrades-1` | yes |
| 2 | Most platform disasters happen during the move. We plan for that. | `pg-sec soft` | – | yes |
| 3 | Six things that survive the move. | `pg-sec` | – | yes |
| 4 | Whatever you move from, your history comes too. | `pg-sec soft` | – | yes |
| 5 | From a free call to a quiet go-live. ↺ with the shared pattern **What does it cost?** | `pg-sec` | – | yes |
| 6 | Rehearsed, not improvised. ↺ with the shared pattern **DualCube in numbers** | `pg-sec p5-trust` | – | yes |
| 7 | Questions people ask us first. | `pg-sec soft` | – | yes |
| 8 | Move with nothing left behind. | `pg-sec` | – | – |

### Moodle plugins and themes by DualCube (`moodle-plugins-themes`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Every DualCube plugin for Moodle , in one place. | `ap-hero` | `moodle-plugins-themes-1`, `moodle-plugins-themes-2` | yes |
| 2 | No plugins match that search. Show all plugins | `pg-sec ap-sec` | `moodle-plugins-themes-3`, `moodle-plugins-themes-4` | yes |
| 3 | Install it yourself, or leave it to us. | `pg-sec soft` | – | yes |
| 4 | From people running our plugins. | `pg-sec soft` | – | yes |
| 5 | Questions people ask us first. | `pg-sec` | – | yes |
| 6 | Want it all in one place? | `pg-end` | – | – |

### Stripe Payment Pro changelog (`moodle-stripe-payment-pro-changelog`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Moodle Stripe Payment Pro Changelog | `pg-sec tp-hero` | – | yes |
| 2 | 1.2.4 – 2026- 11- 12 | `pg-sec soft` | – | – |
| 3 | ↺ shared pattern: **See what your platform is missing** (edit in Appearance → Patterns) | – | – | – |

### MooWoodle Pro changelog (`moowoodle-pro-changelog`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | MooWoodle Pro changelog | `pg-sec tp-hero` | – | yes |
| 2 | 1.4.0 – 2026-11-19 | `pg-sec soft` | – | – |
| 3 | ↺ shared pattern: **Questions? We are here to help.** (edit in Appearance → Patterns) | – | – | – |

### LMS for Nonprofits, Built and Run for You (`nonprofits`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your charity’s own learning platform. Built and run for you. ↺ with the shared pattern **Customer logos** | `hm-hero ed-hero` | `nonprofits-1` | yes |
| 2 | You bring the courses. We build the platform. | `hm-sec hm-soft` | `nonprofits-2` | yes |
| 3 | Short lessons on the phone they already have. | `hm-sec` | `nonprofits-3` | yes |
| 4 | One in three volunteers don’t come back. We take some of the onboardin | `hm-sec hm-soft` | `nonprofits-4` | yes |
| 5 | See who is ready before the first shift. | `hm-sec` | `nonprofits-5` | yes |
| 6 | Numbers your funders ask for, ready in a click. | `hm-sec hm-dark` | `nonprofits-6` | yes |
| 7 | We run the platform, so your staff don’t have to. | `hm-sec` | `nonprofits-7` | yes |
| 8 | From the first call to your first volunteer trained. | `hm-sec hm-soft` | – | yes |
| 9 | Train your volunteers, or teach the people you serve. | `hm-sec hm-dark` | – | yes |
| 10 | What you can use today, and what you cannot yet. | `hm-sec` | – | yes |
| 11 | ↺ shared pattern: **Proven with organisations around the world.** (edit in Appearance → Patterns) | – | – | – |
| 12 | Questions people ask us first. | `hm-sec` | – | yes |
| 13 | Tell us how your charity trains. | `hm-end` | – | – |

### Page not found (`not-found`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | 404 | `pg-eb` | – | – |
| 2 | Page not found | – | – | yes |
| 3 | The page you are looking for has moved or does not exist. | `lead` | – | – |
| 4 | – | `btns` | – | – |

### Payment gateway integration for Moodle and WordPress (`payment-gateway-integration`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Any gateway. Any platform. Paid means enrolled. | `p5-hero` | `payment-gateway-integration-1` | yes |
| 2 | You sell courses. Getting paid shouldn’t be manual. | `pg-sec soft` | – | yes |
| 3 | We set up the whole checkout. You keep teaching. | `pg-sec` | – | yes |
| 4 | It works on the site you already have. | `pg-sec soft` | – | yes |
| 5 | From a free call to your first payment. ↺ with the shared pattern **What does it cost?** | `pg-sec` | – | yes |
| 6 | We build the payment plugins Moodle sites already run. ↺ with the shared patterns **DualCube in numbers**, **Plugin reviews** | `pg-sec p5-trust` | – | yes |
| 7 | Questions people ask us first. | `pg-sec soft` | – | yes |
| 8 | Ready to take payments online? | `pg-sec` | – | – |

### Moodle Plugin Development (`plugin-development-for-moodle`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | The missing feature. Built into Moodle. No core changes. | `p5-hero` | `plugin-development-for-moodle-1` | yes |
| 2 | Moodle can’t do it yet? We’ll build it. | `pg-sec soft` | – | yes |
| 3 | Six gaps we close. | `pg-sec` | – | yes |
| 4 | We build plugins Moodle sites already run. | `pg-sec soft` | – | yes |
| 5 | From a free call to your new feature. ↺ with the shared pattern **What does it cost?** | `pg-sec` | – | yes |
| 6 | Custom development you can trust again. ↺ with the shared pattern **DualCube in numbers** | `pg-sec p5-trust` | – | yes |
| 7 | Questions people ask us first. | `pg-sec soft` | – | yes |
| 8 | Show us the workaround. | `pg-sec` | – | – |

### Privacy policy (`privacy-policy`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Privacy policy | `pg-sec tp-hero` | – | yes |
| 2 | Introduction | `pg-sec soft tp-doc-sec` | – | – |
| 3 | Interpretation and Definitions | `pg-sec tp-doc-sec` | – | – |
| 4 | Use of Your Personal Data | `pg-sec soft tp-doc-sec` | – | – |
| 5 | Advertising | `pg-sec tp-doc-sec` | – | – |
| 6 | Analytics | `pg-sec soft tp-doc-sec` | – | – |
| 7 | Email Marketing | `pg-sec tp-doc-sec` | – | – |
| 8 | Displaying content from external platforms | `pg-sec soft tp-doc-sec` | – | – |
| 9 | Payments | `pg-sec tp-doc-sec` | – | – |
| 10 | Hosting and backend infrastructure | `pg-sec soft tp-doc-sec` | – | – |
| 11 | Managing support and contact requests | `pg-sec tp-doc-sec` | – | – |
| 12 | Registration and authentication | `pg-sec soft tp-doc-sec` | – | – |
| 13 | Remarketing and behavioral targeting | `pg-sec tp-doc-sec` | – | – |
| 14 | Social features | `pg-sec soft tp-doc-sec` | – | – |
| 15 | Tag Management | `pg-sec tp-doc-sec` | – | – |
| 16 | Traffic optimization and distribution | `pg-sec soft tp-doc-sec` | – | – |
| 17 | GDPR Policy | `pg-sec tp-doc-sec` | – | – |
| 18 | Your Rights | `pg-sec soft tp-doc-sec` | – | – |
| 19 | Exercising Your Data Protection Rights | `pg-sec tp-doc-sec` | – | – |
| 20 | Minor’s Privacy | `pg-sec soft tp-doc-sec` | – | – |
| 21 | Dispute Resolution | `pg-sec tp-doc-sec` | – | – |
| 22 | Links to Other Websites | `pg-sec soft tp-doc-sec` | – | – |
| 23 | Changes to Privacy Policy | `pg-sec tp-doc-sec` | – | – |
| 24 | Contact Us | `pg-sec soft tp-doc-sec` | – | – |
| 25 | ↺ shared pattern: **Questions? We are here to help.** (edit in Appearance → Patterns) | – | – | – |

### Refund policy (`refund-policy`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Refund policy | `pg-sec tp-hero` | – | yes |
| 2 | DualCube offers a refund within 15 days of purchase. A full  | `pg-sec soft tp-doc-sec` | – | – |
| 3 | Refund Eligibility | `pg-sec tp-doc-sec` | – | – |
| 4 | Refunds Apply When | `pg-sec soft tp-doc-sec` | – | – |
| 5 | When Refund Requests Are Rejected | `pg-sec tp-doc-sec` | – | – |
| 6 | Things to Keep in Mind | `pg-sec soft tp-doc-sec` | – | – |
| 7 | Questions educators ask us first. | `pg-sec tp-doc-sec` | – | – |
| 8 | ↺ shared pattern: **See what your platform is missing** (edit in Appearance → Patterns) | – | – | – |

### Request a refund (`refund-request`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Request a refund | `pg-sec tp-hero` | – | yes |
| 2 | ↺ shared pattern: **Questions? We are here to help.** (edit in Appearance → Patterns) | – | – | – |

### Services and engagement rates (`service-rates`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Engineering standard-setting eLearning ecosystems. | `pg-sec tp-hero` | – | yes |
| 2 | Why Transparent Pricing? | `pg-sec soft` | – | yes |
| 3 | Choose Your Engagement Model | `pg-sec` | – | yes |
| 4 | $120 /hour | `pg-sec soft` | – | yes |
| 5 | Flexible /resource | `pg-sec` | – | yes |
| 6 | Compare Plans in Detail | `pg-sec soft` | – | yes |
| 7 | $**** | `pg-sec` | – | yes |
| 8 | /hour | `pg-sec soft` | – | yes |
| 9 | $**** | `pg-sec` | – | yes |
| 10 | /hour | `pg-sec soft` | – | yes |
| 11 | $**** | `pg-sec` | – | yes |
| 12 | /hour | `pg-sec soft` | – | yes |
| 13 | $**** | `pg-sec` | – | yes |
| 14 | /hour | `pg-sec soft` | – | yes |
| 15 | $**** | `pg-sec` | – | yes |
| 16 | /hour | `pg-sec soft` | – | yes |
| 17 | $**** | `pg-sec` | – | yes |
| 18 | /hour | `pg-sec soft` | – | yes |
| 19 | $**** | `pg-sec` | – | yes |
| 20 | /hour | `pg-sec soft` | – | yes |
| 21 | $**** | `pg-sec` | – | yes |
| 22 | /hour | `pg-sec soft` | – | yes |
| 23 | $**** | `pg-sec` | – | yes |
| 24 | /hour | `pg-sec soft` | – | yes |
| 25 | $**** | `pg-sec` | – | yes |
| 26 | /hour | `pg-sec soft` | – | yes |
| 27 | Our Process Pathway | `pg-sec` | – | yes |
| 28 | Phase 1 | `pg-sec soft` | – | yes |
| 29 | Phase 2 | `pg-sec` | – | yes |
| 30 | Phase 3 | `pg-sec soft` | – | yes |
| 31 | Phase 4 | `pg-sec` | – | yes |
| 32 | Phase 5 | `pg-sec soft` | – | yes |
| 33 | Phase 6 | `pg-sec` | – | yes |
| 34 | Questions? We are here to help. | `pg-end` | – | yes |

### All solutions (`solutions`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | One team. Every way you teach, train and grow. | `pg-sec tp-hero` | – | yes |
| 2 | Built around how your sector actually runs. | `pg-sec soft` | – | yes |
| 3 | Three platforms. Three different problems. | `pg-sec` | – | yes |
| 4 | Your platform, not a stock template with your logo on it. | `pg-sec soft` | – | yes |
| 5 | Plugins running on thousands of Moodle sites today. | `pg-sec` | – | yes |
| 6 | $99 /year | `pg-sec soft` | – | yes |
| 7 | $199 /year | `pg-sec` | – | yes |
| 8 | Questions educators ask us first. | `pg-sec soft` | – | yes |
| 9 | ↺ shared pattern: **See what your platform is missing** (edit in Appearance → Patterns) | – | – | – |

### Support policy (`support-policy`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Support policy | `pg-sec tp-hero` | – | yes |
| 2 | Introduction | `pg-sec soft tp-doc-sec` | – | – |
| 3 | General Information | `pg-sec tp-doc-sec` | – | – |
| 4 | Support Time | `pg-sec soft tp-doc-sec` | – | – |
| 5 | Product Documentation and Technical Support | `pg-sec tp-doc-sec` | – | – |
| 6 | Support Channels | `pg-sec soft tp-doc-sec` | – | – |
| 7 | Requests Covered by Technical Support | `pg-sec tp-doc-sec` | – | – |
| 8 | Requests NOT Covered by Technical Support | `pg-sec soft tp-doc-sec` | – | – |
| 9 | Custom development services | `pg-sec tp-doc-sec` | – | – |
| 10 | ↺ shared pattern: **Questions? We are here to help.** (edit in Appearance → Patterns) | – | – | – |

### Support for DualCube products (`support`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Stuck on something? Let’s sort it out. | `sp-hero` | `support-1` | yes |
| 2 | You send the details | `pg-sec tight` | – | – |
| 3 | Three short steps. Then we take it from there. | `pg-sec soft` | – | yes |
| 4 | Our plugins, and the platforms we look after. | `pg-sec` | `support-2` | yes |
| 5 | Support that actually fixes things. | `pg-sec soft` | – | yes |
| 6 | Questions people ask us first. | `pg-sec` | – | yes |
| 7 | Building something bigger than a fix? | `pg-end` | – | – |

### LMS Technical Consulting (`technical-consulting`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Big platform decisions. Made before you build. In a report you keep. | `p5-hero` | `technical-consulting-1` | yes |
| 2 | Big decisions deserve a second look. | `pg-sec soft` | – | yes |
| 3 | Six questions we answer. | `pg-sec` | – | yes |
| 4 | A decision you can act on, with any vendor. | `pg-sec soft` | – | yes |
| 5 | From a free call to a clear decision. ↺ with the shared pattern **What does it cost?** | `pg-sec` | – | yes |
| 6 | Practitioners, not slideware. ↺ with the shared pattern **DualCube in numbers** | `pg-sec p5-trust` | – | yes |
| 7 | Questions people ask us first. | `pg-sec soft` | – | yes |
| 8 | Know before you commit. | `pg-sec` | – | – |

### Terms and conditions (`terms-and-condition`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Terms and Condition | `pg-sec tp-hero` | – | yes |
| 2 | Introduction | `pg-sec soft tp-doc-sec` | – | – |
| 3 | Updates/Upgrades | `pg-sec tp-doc-sec` | – | – |
| 4 | Automatic Payment Terms for Renewal Order | `pg-sec soft tp-doc-sec` | – | – |
| 5 | License | `pg-sec tp-doc-sec` | – | – |
| 6 | Expired Parent Plugin Subscription Policy | `pg-sec soft tp-doc-sec` | – | – |
| 7 | Support | `pg-sec tp-doc-sec` | – | – |
| 8 | Try before Buying | `pg-sec soft tp-doc-sec` | – | – |
| 9 | Limitation on Liability | `pg-sec tp-doc-sec` | – | – |
| 10 | Refund details | `pg-sec soft tp-doc-sec` | – | – |
| 11 | Custom Coding | `pg-sec tp-doc-sec` | – | – |
| 12 | Ownership and Liability | `pg-sec soft tp-doc-sec` | – | – |
| 13 | User Accounts and Product Licenses are not transferable | `pg-sec tp-doc-sec` | – | – |
| 14 | Price Changes | `pg-sec soft tp-doc-sec` | – | – |
| 15 | Acceptable Use Policy | `pg-sec tp-doc-sec` | – | – |
| 16 | Warranty | `pg-sec soft tp-doc-sec` | – | – |
| 17 | Account Registration | `pg-sec tp-doc-sec` | – | – |
| 18 | Conditions for account registration | `pg-sec soft tp-doc-sec` | – | – |
| 19 | Account Termination | `pg-sec tp-doc-sec` | – | – |
| 20 | Account suspension and deletion | `pg-sec soft tp-doc-sec` | – | – |
| 21 | API usage terms | `pg-sec tp-doc-sec` | – | – |
| 22 | Questions educators ask us first. | `pg-sec soft tp-doc-sec` | – | – |
| 23 | ↺ shared pattern: **Questions? We are here to help.** (edit in Appearance → Patterns) | – | – | – |

### Moodle Theme Development (`theme-development-for-moodle`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | A custom theme. For your Moodle. Upgrade-safe. | `p5-hero` | `theme-development-for-moodle-1` | yes |
| 2 | Moodle underneath. Your platform on top. | `pg-sec soft` | – | yes |
| 3 | Six things a custom theme does for you. | `pg-sec` | – | yes |
| 4 | A new theme, or a better version of yours. | `pg-sec soft` | – | yes |
| 5 | From a free call to your new theme. ↺ with the shared pattern **What does it cost?** | `pg-sec` | – | yes |
| 6 | You might already be running our code. ↺ with the shared pattern **DualCube in numbers** | `pg-sec p5-trust` | – | yes |
| 7 | Questions people ask us first. | `pg-sec soft` | – | yes |
| 8 | Make Moodle feel like your platform. | `pg-sec` | – | – |

### LearnCommerce Pro for Moodle (`product/learncommerce-pro`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Run a complete course store inside Moodle. | `mx-hero mz-h4` | – | yes |
| 2 | Your shop lives in Moodle. Pro turns it into a business. | `pg-sec soft mz-flow` | `learncommerce-pro-2` | yes |
| 3 | Start with the free store. Grow with Pro. | `pg-sec` | – | yes |
| 4 | Everything a growing course business needs. | `pg-sec soft` | – | yes |
| 5 | Simple yearly pricing. Pick your sites. ↺ with the shared pattern **Price cards** | `pg-sec` | – | yes |
| 6 | Questions people ask us first. | `pg-sec soft` | – | yes |
| 7 | Want your store set up for you? | `pg-sec` | – | – |

### MooWoodle Pro (`product/moowoodle-pro`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Sell your Moodle courses in WooCommerce. | `mx-hero mz-h4` | – | yes |
| 2 | Your courses live in Moodle. You sell them in WordPress. | `pg-sec soft mz-flow` | `moowoodle-pro-2` | yes |
| 3 | No more enrolling buyers by hand. | `pg-sec` | – | yes |
| 4 | The bridge between your courses and your store. | `pg-sec soft` | – | yes |
| 5 | Start free. Upgrade when you grow. | `pg-sec` | `moowoodle-pro-3` | yes |
| 6 | What Pro unlocks. The difference you’ll feel. | `pg-sec soft` | – | yes |
| 7 | Simple yearly pricing. Pick your sites. | `pg-sec` | – | yes |
| 8 | Connected in three steps. | `pg-sec soft` | – | yes |
| 9 | ★ 4.3 from 40+ reviews. Here’s what they say. | `pg-sec` | – | yes |
| 10 | Questions people ask us first. | `pg-sec soft` | – | yes |
| 11 | Need more than a plugin? | `pg-end pg-end-t` | – | – |

### PayPal subscriptions for Moodle (`product/moodle-paypal-payment-gateway`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Sell courses by subscription. Let PayPal keep every learner enrolled. | `mx-hero mz-h4` | – | yes |
| 2 | Learners subscribe in PayPal. They stay enrolled in Moodle. | `pg-sec soft mz-flow` | `paypal-payment-gateway-1` | yes |
| 3 | Subscriptions that look after themselves. | `pg-sec` | – | yes |
| 4 | ↺ shared pattern: **Simple yearly pricing. Pick your sites.** (edit in Appearance → Patterns) | – | – | – |
| 5 | ↺ shared pattern: **From the team behind MooWoodle and Stripe Payment Pro.** (edit in Appearance → Patterns) | – | – | – |
| 6 | Questions people ask us first. | `pg-sec soft` | – | yes |
| 7 | Want it set up for you? | `pg-sec` | – | – |

### Stripe subscriptions for Moodle (`product/moodle-stripe-payment-gateway`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Sell courses by subscription. Sync every seat to Moodle. | `mx-hero mz-h4` | – | yes |
| 2 | Learners subscribe in Stripe. Their seat stays in sync. | `pg-sec soft mz-flow` | `stripe-payment-gateway-1` | yes |
| 3 | Recurring revenue, without the admin. | `pg-sec` | – | yes |
| 4 | ↺ shared pattern: **Simple yearly pricing. Pick your sites.** (edit in Appearance → Patterns) | – | – | – |
| 5 | ↺ shared pattern: **From the team behind MooWoodle and Stripe Payment Pro.** (edit in Appearance → Patterns) | – | – | – |
| 6 | Questions people ask us first. | `pg-sec soft` | – | yes |
| 7 | Want it set up for you? | `pg-sec` | – | – |

### Stripe Payment Pro for Moodle (`product/moodle-stripe-payment-pro`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Take course payments in Moodle, the easy way. | `mx-hero mz-h4` | – | yes |
| 2 | Students pay in Stripe. They learn in Moodle. | `pg-sec soft mz-flow` | `stripe-payment-pro-2` | yes |
| 3 | Everything you need to sell a course. | `pg-sec` | – | yes |
| 4 | Simple yearly pricing. Pick your sites. ↺ with the shared pattern **Price cards** | `pg-sec soft` | – | yes |
| 5 | Help from the people who built it. | `pg-sec` | – | yes |
| 6 | Questions people ask us first. | `pg-sec soft` | – | yes |
| 7 | Want it set up for you? | `pg-sec` | – | – |
