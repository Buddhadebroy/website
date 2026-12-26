# The Grey Parrots: install guide

Built 2026-12-26 10:31 UTC. The page code is in this folder (`theme/kadence-code/thegreyparrots/`):

| What | File |
|---|---|
| Theme zip (shared by every brand) | `theme/astra-child.zip` |
| Mega menu code | `mega-menus/<name>.html` |
| **Import file: settings + every page** | `thegreyparrots-import.json.gz` |
| Page code, one file per page (the import already has it) | `<page>.html` |
| Images for the Media Library (1) | `images/` |

## The footer (theme 3.0.240)

Code: `footer-new.html` (the same as `patterns/footer.html` and the footer in the import file). The logos need theme 3.0.240 or later, so upload the theme first.

1. Appearance → Themes → Add New → Upload Theme → the 3.0.240 ZIP → **Replace active with uploaded**.
2. Open the pattern **The Grey Parrots Footer** (`/wp-admin/edit.php?post_type=wp_block`) → ⋮ → **Code editor** → replace everything with the code of `footer-new.html` → Save.

| Part | Built with |
|---|---|
| Brand, Services, Company, Contact | Kadence Row Layout, Text (Adv) and Icon List |
| Our products | A Section (class `tgpf-prods`, 4 columns; 2 on tablet and phone) with the title and one Section per product; each product Section has the link. The logo is **The Grey Parrots Graphic** (`logo-multivendorx`, `logo-catalogx`, `logo-notifima`, `logo-vuloform`, `logo-vulomail`, `logo-vulopilot`, `logo-moowoodle`) |
| Large name | Text (Adv), class `tgpf-word` |
| Small bar | As on MultiVendorX: Section with the copyright, Privacy Policy, Support Policy, Terms & Condition and Social Icons. `/privacy-policy/` and `/support-policy/` must exist as pages on the site |

To add a product, duplicate a product Section and change its logo, name, line and link. Colours, sizes and spacing are Kadence settings; the few rules Kadence has no setting for are in the footer Section's Custom CSS (`tgpf-*`), and the logo tile is `.pmark` in `brands/thegreyparrots/style.css`.

## Privacy Policy and Support Policy pages
The footer links to `/privacy-policy/` and `/support-policy/`. Both pages use the design of the Terms page (classes `tc-*`, `assets/css/pages/terms-conditions.css`), so the theme needs no new CSS. Everything is Kadence blocks: Row Layout, Section, Advanced Heading, Icon List and Advanced Button; the icons are **The Grey Parrots Icon** blocks. There are no images, graphics or forms.

| Page | Slug | File |
|---|---|---|
| Privacy Policy | `privacy-policy` | `privacy-policy.html` |
| Support Policy | `support-policy` | `support-policy.html` |

To add them: Appearance → Customize → Website Brand → Import website settings → `thegreyparrots-import.json.gz`, tick only the box that **creates missing pages** → Import. Pages that exist already are not changed. The import also tells the theme which CSS the two pages load, so it is needed even if you paste the code by hand.

**If a page named Privacy Policy exists already** (WordPress makes an empty draft with that name), the import leaves it alone: open that draft, paste `privacy-policy.html` in the Code editor and publish it.

The text describes what the website does today (forms, chat, spam protection, plans). Have the owner check the promises before publishing, and change the date on the page when the text changes.

## Updating the live site with the new service pages
The pictures on these pages are drawings in the theme (**The Grey Parrots Graphic** block), so there are no images to upload. The live site already has the logo, header, menu, footer and the four client screenshots.

1. **Theme**: Appearance → Themes → Add New → Upload Theme → `astra-child.zip` → **Replace current with uploaded**.
2. **Settings**: Appearance → Customize → Website Brand → Import website settings → `thegreyparrots-import.json.gz` → Import. Leave every tick box **off**: your pages, menu and footer stay as they are.
3. **Pages**: open each page → ⋮ → **Code editor** → select all, paste the file → **Exit code editor** → **Save**: `digital-growth.html`, `performance-marketing.html`, `social-media.html`, `fractional-cmo-services.html`, `website-design-development.html`, `ecommerce-service.html`, `integration-and-automation.html`, `care-growth.html`.

Do the three steps in one go: between step 1 and step 3 the service pages do not look right yet.

To change a picture: click it in the editor and choose another graphic in the sidebar. Names: `icon-…` (icon tiles), `industry-…`, `<page>-problem-1` to `-3`, and `<page>-1` (the hero picture with its labels).

The rest of this guide is for a new, empty WordPress.

Do the steps in this order.

## 1. Upload the images
The theme holds no images. Media → **Add New** → drag in every file of `images/` (1 files) and keep their names. The page code links to them by name, and the theme finds them wherever WordPress stores them. Do this first, so the pages show their images as soon as you paste them.

SVG files upload only for administrators (the theme allows them for you).

## 2. Upload the theme
1. Plugins → Add New: install and activate **Kadence Blocks**.
2. Appearance → Themes → Add New: install **Astra** (the parent theme, do not activate it).
3. Appearance → Themes → Add New → Upload Theme → `astra-child.zip` → Install → **Activate** (if **Astra Child** is already installed, choose **Replace current with uploaded**; the brand chosen in the older *Universal Astra Child* theme is kept).
4. Appearance → Customize → **Website Brand** → **The Grey Parrots** → Publish. Only The Grey Parrots's CSS/JS, header and footer load; the The Grey Parrots Graphic and Icon blocks are available for every brand.


## 3. Import the website
Appearance → **Customize** → **Website Brand** → **Import website settings** → choose `thegreyparrots-import.json.gz` → **Import**. The Customizer reloads with The Grey Parrots selected. The theme holds no website settings: this file brings them (which CSS and JS each page loads, header, menu, mega menus, colours, fonts, buttons, drawings, shared sections), and the header, menu, mega menus, footer and shared sections are created on that reload. Tick **Also create or update the pages** to create every page with its Kadence code too (pages with the same slug are replaced; otherwise paste the page files as below). Import again after every update.

The mega menu and menu steps below are only needed if you build them by hand instead.

The import fills in the header for you: logo, top bar, buttons, colours and heights (Appearance → Customize → Header Builder), and creates the footer. Change them there any time.

**Popups** are in Appearance → **Popups** (after Mega Menus): build one with blocks and choose in **Popup settings** which pages show it, when it opens (the visitor is about to leave, a button with the popup's link, after some seconds) and when it comes back after closing (every visit, after 24 hours, never).

**Fonts** come from Appearance → Customize → Global → **Typography** (body font and heading font). The theme sets them to the site's fonts once; Astra loads them and serves them from your own site. Change the font there and every page follows. The theme holds no font files.

It also creates **1 shared sections** as synced patterns: sections that are the same on several pages. Edit one in Appearance → **Patterns** and every page that uses it changes. The page code already uses them, so there is nothing to paste for these.

| Pattern | Used on |
|---|---|
| **The Grey Parrots: Blog post end** | blog-perfect-social-media-channel |

## 4. Settings
1. Settings → Permalinks → **Post name** → Save Changes.

## 5. Mega menus
For each row: Appearance → **Mega Menus** → Add New → type the **title** exactly as shown (the title picks the panel's style) → ⋮ menu (top right) → **Code editor** → paste the whole file → **Exit code editor** → **Publish**.

| # | Title | File |
|---|---|---|
| 1 | **Offerings** | `mega-menus/industries.html` |

## 6. Menu
1. Appearance → Menus → **create a new menu** → name: **The Grey Parrots Menu** → Create Menu.
2. Add the items below as **Custom Links** (URL + Link Text), in this order. Drag sub items under their parent (slightly to the right).
3. Items with a mega menu: open the item (click its arrow) → **Mega menu** → choose it. Their URL is `#`.
4. Menu Settings → Display location: tick **Primary Menu** and **Mobile Menu** → **Save Menu**.

| # | Link Text | URL | Sub item of | Mega menu |
|---|---|---|---|---|
| 1 | **Our Work** | `/works/` | – | – |
| 2 | **Offerings** | `#` | – | Offerings |
| 3 | Integration and Automation | `/integration-and-automation/` | Offerings | – |
| 4 | eCommerce Services | `/ecommerce-service/` | Offerings | – |
| 5 | Social Media | `/social-media/` | Offerings | – |
| 6 | Fractional CMO | `/fractional-cmo-services/` | Offerings | – |
| 7 | Website Design &amp; Development | `/website-design-development/` | Offerings | – |
| 8 | Digital Growth | `/digital-growth/` | Offerings | – |
| 9 | Performance Marketing | `/performance-marketing/` | Offerings | – |
| 10 | Care &amp; Growth | `/care-growth/` | Offerings | – |
| 11 | Let’s Work Together | `https://thegreyparrots.com/contact-us/` | Offerings | – |
| 12 | **Blog** | `/blogs/` | – | – |
| 13 | **About Us** | `/about-us/` | – | – |

On a computer a mega menu item opens its panel; on phones it opens its sub items, which is why they are in the menu too.

## 7. Blog posts
Blog posts are not pages: the theme gives every post the blog post design (hero with category, date, reading time and author; a table of contents made from the post's H2 headings; related posts; the **The Grey Parrots: Blog post end** pattern). Its CSS is the brand's `css/single.css`, its JS `js/single.js`, loaded only on blog posts.

For each row: Posts → Add New → **title** → ⋮ menu → **Code editor** → paste the file (the article only) → set the **category**, an **excerpt** (shown under the title) and a featured image (shown in related posts) → **Publish**.

| Post | Category | Code |
|---|---|---|
| Everyone told you to “be on social media.” Nobody told you which one actually works for you. | Social media | `posts/blog-perfect-social-media-channel.html` |

## 8. Forms (VuloForm)
Every form is a **VuloForm** form: no other form plugin and no form CSS of the website. The form's box and text are Kadence blocks; its fields are one **VuloForm** block. Install and activate the VuloForm plugin, build each form in VuloForm (fields as on the website), then select the VuloForm block → sidebar → choose the form (already chosen where the table shows a form). The form design is the theme's `assets/vuloform/vuloform.css`, section **thegreyparrots** (loaded only when VuloForm is active; it will move into the VuloForm plugin as its form design templates).

| Where | VuloForm blocks | Form |
|---|---|---|
| The Grey Parrots | 1 | `[vuloform id="2"]` |
| About Us | 1 | `[vuloform id="2"]` |
| Blog | 1 | `[vuloform id="2"]` |
| Book a Free Strategy Call | 1 | `[vuloform id="1"]` |
| Website Maintenance Services | 1 | `[vuloform id="2"]` |
| SEO & AI Search Services | 1 | `[vuloform id="2"]` |
| eCommerce Website Development | 1 | `[vuloform id="2"]` |
| Fractional CMO Services | 1 | `[vuloform id="2"]` |
| Business Process Automation & Integration | 1 | `[vuloform id="2"]` |
| Performance Marketing Services | 1 | `[vuloform id="2"]` |
| Social Media Management Services | 1 | `[vuloform id="2"]` |
| Business Website Design & Development | 1 | `[vuloform id="2"]` |
| Our Work | 1 | `[vuloform id="2"]` |

## 9. Pages, one by one
For each row: Pages → Add New → **title** and **slug** from the table (slug: Page settings → URL) → ⋮ menu → **Code editor** → paste the whole file → **Exit code editor** → **Publish**.

**Graphics and animations are already inside the code.** Each graphic is a *The Grey Parrots Graphic* block in its section, and the animations come from the theme's CSS and JS, so there is nothing to add by hand. The section lists at the end only show where each one is.

When the pages are in: Settings → Reading → *Your homepage displays*: **A static page** → Homepage: **The Grey Parrots** → Save.

| # | Page title | Slug | File | Sections | Graphics |
|---|---|---|---|---|---|
| 1 | The Grey Parrots | `home` (home) | `home.html` | 7 | 9 |
| 2 | About Us | `about-us` | `about-us.html` | 3 | 1 |
| 3 | Blog | `blogs` | `blog.html` | 3 | 0 |
| 4 | Book a Free Strategy Call | `book-strategy-call` | `book-strategy-call.html` | 2 | 0 |
| 5 | Website Maintenance Services | `care-growth` | `care-growth.html` | 9 | 22 |
| 6 | SEO & AI Search Services | `digital-growth` | `digital-growth.html` | 9 | 22 |
| 7 | eCommerce Website Development | `ecommerce-service` | `ecommerce-service.html` | 9 | 22 |
| 8 | Fractional CMO Services | `fractional-cmo-services` | `fractional-cmo-services.html` | 9 | 20 |
| 9 | Business Process Automation & Integration | `integration-and-automation` | `integration-and-automation.html` | 9 | 22 |
| 10 | Performance Marketing Services | `performance-marketing` | `performance-marketing.html` | 9 | 22 |
| 11 | Social Media Management Services | `social-media` | `social-media.html` | 9 | 22 |
| 12 | Terms and Conditions | `terms-conditions` | `terms-conditions.html` | 3 | 0 |
| 13 | Business Website Design & Development | `website-design-development` | `website-design-development.html` | 9 | 22 |
| 14 | Our Work | `works` | `work.html` | 5 | 1 |

## 10. Sections of every page (for reference)
In the order they appear. *Graphic* = the graphic block in that section (pick another one in its block sidebar). *Animated* = moves on its own or when scrolled into view.

### The Grey Parrots (`home`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | – | – | `home-1` | – |
| 2 | – | `pilot` | – | – |
| 3 | We don’t build websites. We build market dominance. | `v3` | `home-2`, `home-3`, `home-4` | yes |
| 4 | Five stages. Every leak plugged. | `fw-sec` | `home-5` | yes |
| 5 | Three industries. Same leaks, fixed. | `bx` | `home-6`, `home-7`, `home-8` | yes |
| 6 | What clients say. | `ind` | – | yes |
| 7 | Less busywork. More business. | `final` | `home-9` | yes |

### About Us (`about-us`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | No, we didn’t start in a garage. | `v3` | `about-us-1` | yes |
| 2 | What clients say. | `ind` | – | yes |
| 3 | Your goals. Our next story. | `final` | – | yes |

### Blog (`blogs`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Growth notes. No fluff. | `hero bl-hero` | – | yes |
| 2 | Read it. Use it. Grow with it. | `bl` | – | – |
| 3 | Less busywork. More business. | `final` | – | yes |

### Book a Free Strategy Call (`book-strategy-call`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Let’s talk about what’s achievable. | `v3` | – | yes |
| 2 | What clients say. | `ind` | – | yes |

### Website Maintenance Services (`care-growth`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Launch day isn’t the finish line. It’s day one. | `sp sp-hero` | `care-growth-hero`, `icon-database`, `icon-check` | yes |
| 2 | Most sites don’t break. They slowly decay. | `sp` | `care-growth-problem-1`, `care-growth-problem-2`, `care-growth-problem-3` | – |
| 3 | Check it. Protect it. Grow it. | `sp sp-tint sp-process` | `care-growth-1` | yes |
| 4 | Care keeps it safe. Growth makes it better. | `sp` | `icon-store`, `icon-shield`, `icon-database`, `icon-sync`, `icon-speed`, `icon-search`, `icon-target`, `icon-growth`, `icon-document` | – |
| 5 | Same website. Always improving. | `sp sp-tint` | – | – |
| 6 | Built for businesses that rely on their site. | `sp` | `industry-ecommerce`, `industry-education`, `industry-professional-services`, `industry-healthcare`, `industry-manufacturing`, `industry-local-businesses` | – |
| 7 | What clients say. | `sp sp-tint` | – | – |
| 8 | Questions, answered. | `sp` | – | – |
| 9 | Less busywork. More business. | `final sp-final` | – | yes |

### SEO & AI Search Services (`digital-growth`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Get found. Get chosen. | `sp sp-hero` | `digital-growth-hero`, `icon-search`, `icon-spark` | yes |
| 2 | Customers are searching. They’re finding someone else. | `sp` | `digital-growth-problem-1`, `digital-growth-problem-2`, `digital-growth-problem-3` | – |
| 3 | Fix it. Feed it. Grow it. | `sp sp-tint sp-process` | `digital-growth-1` | yes |
| 4 | Seen on Google. Cited by AI. | `sp` | `icon-code`, `icon-search`, `icon-document`, `icon-spark`, `icon-pin`, `icon-link`, `icon-pencil`, `icon-target`, `icon-chart` | – |
| 5 | Same website. Found by more buyers. | `sp sp-tint` | – | – |
| 6 | Built for businesses buyers search for. | `sp` | `industry-education`, `industry-healthcare`, `industry-manufacturing`, `industry-ecommerce`, `industry-professional-services`, `industry-local-businesses` | – |
| 7 | What clients say. | `sp sp-tint` | – | – |
| 8 | Questions, answered. | `sp` | – | – |
| 9 | Less busywork. More business. | `final sp-final` | – | yes |

### eCommerce Website Development (`ecommerce-service`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Make it ridiculously easy to buy from you. | `sp sp-hero` | `ecommerce-service-hero`, `icon-card`, `icon-truck` | yes |
| 2 | Shoppers want to buy. Your store gets in the way. | `sp` | `ecommerce-service-problem-1`, `ecommerce-service-problem-2`, `ecommerce-service-problem-3` | – |
| 3 | Map it. Build it. Sell more. | `sp sp-tint sp-process` | `ecommerce-service-1` | yes |
| 4 | Everything to sell. Nothing to patch. | `sp` | `icon-cart`, `icon-pencil`, `icon-phone`, `icon-check`, `icon-card`, `icon-truck`, `icon-box`, `icon-team`, `icon-shield` | – |
| 5 | Same traffic. More orders. | `sp sp-tint` | – | – |
| 6 | Built for businesses that sell online. | `sp` | `industry-education`, `industry-healthcare`, `industry-manufacturing`, `industry-ecommerce`, `industry-professional-services`, `industry-local-businesses` | – |
| 7 | What clients say. | `sp sp-tint` | – | – |
| 8 | Questions, answered. | `sp` | – | – |
| 9 | Less busywork. More business. | `final sp-final` | – | yes |

### Fractional CMO Services (`fractional-cmo-services`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Not another agency. One owner for growth. | `sp sp-hero` | `fractional-cmo-services-hero`, `icon-target`, `icon-person` | yes |
| 2 | Marketing isn’t the problem. The growth system is. | `sp` | `fractional-cmo-services-problem-1`, `fractional-cmo-services-problem-2`, `fractional-cmo-services-problem-3` | – |
| 3 | Diagnose. Build. Scale what works. | `sp sp-tint sp-process` | `fractional-cmo-services-1` | yes |
| 4 | Strategy to revenue. One accountable owner. | `sp` | `icon-target`, `icon-flow`, `icon-growth`, `icon-pencil`, `icon-megaphone`, `icon-person`, `icon-sync` | – |
| 5 | Same budget. Predictable growth. | `sp sp-tint` | – | – |
| 6 | Built for businesses ready to grow up. | `sp` | `industry-manufacturing`, `industry-ecommerce`, `industry-professional-services`, `industry-education`, `industry-healthcare`, `industry-growing-businesses` | – |
| 7 | What clients say. | `sp sp-tint` | – | – |
| 8 | Questions, answered. | `sp` | – | – |
| 9 | Less busywork. More business. | `final sp-final` | – | yes |

### Business Process Automation & Integration (`integration-and-automation`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Stop doing the same work twice. Let your systems talk. | `sp sp-hero` | `integration-and-automation-hero`, `icon-cart`, `icon-receipt` | yes |
| 2 | Busywork looks harmless. It eats your week. | `sp` | `integration-and-automation-problem-1`, `integration-and-automation-problem-2`, `integration-and-automation-problem-3` | – |
| 3 | Map it. Connect it. Automate the rest. | `sp sp-tint sp-process` | `integration-and-automation-1` | yes |
| 4 | Nine services. One connected business. | `sp` | `icon-person`, `icon-box`, `icon-cart`, `icon-card`, `icon-megaphone`, `icon-sync`, `icon-flow`, `icon-code`, `icon-chart` | – |
| 5 | Same team. Less busywork. | `sp sp-tint` | – | – |
| 6 | Built for businesses that juggle tools. | `sp` | `industry-education`, `industry-healthcare`, `industry-manufacturing`, `industry-ecommerce`, `industry-professional-services`, `industry-local-businesses` | – |
| 7 | What clients say. | `sp sp-tint` | – | – |
| 8 | Questions, answered. | `sp` | – | – |
| 9 | Less busywork. More business. | `final sp-final` | – | yes |

### Performance Marketing Services (`performance-marketing`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Stop paying for clicks. Pay for customers. | `sp sp-hero` | `performance-marketing-hero`, `icon-megaphone`, `icon-person` | yes |
| 2 | Clicks are cheap. Customers aren’t. | `sp` | `performance-marketing-problem-1`, `performance-marketing-problem-2`, `performance-marketing-problem-3` | – |
| 3 | Target it. Track it. Scale what sells. | `sp sp-tint sp-process` | `performance-marketing-1` | yes |
| 4 | Launch to optimise. All tracked. | `sp` | `icon-target`, `icon-megaphone`, `icon-store`, `icon-link`, `icon-flow`, `icon-document`, `icon-card`, `icon-sync`, `icon-growth` | – |
| 5 | Same budget. More customers. | `sp sp-tint` | – | – |
| 6 | Built for businesses ready to scale. | `sp` | `industry-ecommerce`, `industry-education`, `industry-professional-services`, `industry-healthcare`, `industry-manufacturing`, `industry-local-businesses` | – |
| 7 | What clients say. | `sp sp-tint` | – | – |
| 8 | Questions, answered. | `sp` | – | – |
| 9 | Less busywork. More business. | `final sp-final` | – | yes |

### Social Media Management Services (`social-media`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Stop hoping. Be unmissable. | `sp sp-hero` | `social-media-hero`, `icon-person`, `icon-email` | yes |
| 2 | Followers aren’t customers. Posting isn’t a plan. | `sp` | `social-media-problem-1`, `social-media-problem-2`, `social-media-problem-3` | – |
| 3 | Find your voice. Show up every week. | `sp sp-tint sp-process` | `social-media-1` | yes |
| 4 | Strategy to posting. All handled. | `sp` | `icon-target`, `icon-calendar`, `icon-pencil`, `icon-briefcase`, `icon-camera`, `icon-megaphone`, `icon-spark`, `icon-video`, `icon-document` | – |
| 5 | Same business. Talked about. | `sp sp-tint` | – | – |
| 6 | Built for businesses worth talking about. | `sp` | `industry-education`, `industry-healthcare`, `industry-manufacturing`, `industry-ecommerce`, `industry-professional-services`, `industry-local-businesses` | – |
| 7 | What clients say. | `sp sp-tint` | – | – |
| 8 | Questions, answered. | `sp` | – | – |
| 9 | Less busywork. More business. | `final sp-final` | – | yes |

### Terms and Conditions (`terms-conditions`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Terms & conditions. | `hero tc-hero` | – | yes |
| 2 | At a glance | `tc-glance` | – | – |
| 3 | A–Z Definitions | `tc-main` | – | – |

### Business Website Design & Development (`website-design-development`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Make your website your best salesperson. | `sp sp-hero` | `website-design-development-hero`, `icon-speed`, `icon-email` | yes |
| 2 | Most websites look fine. They just don’t sell. | `sp` | `website-design-development-problem-1`, `website-design-development-problem-2`, `website-design-development-problem-3` | – |
| 3 | Plan it. Build it. Launch it right. | `sp sp-tint sp-process` | `website-design-development-1` | yes |
| 4 | Everything to launch. Nothing from a template. | `sp` | `icon-chat`, `icon-pencil`, `icon-spark`, `icon-phone`, `icon-email`, `icon-search`, `icon-chart`, `icon-team`, `icon-shield` | – |
| 5 | Same business. Better first impression. | `sp sp-tint` | – | – |
| 6 | Built for businesses that need enquiries. | `sp` | `industry-education`, `industry-healthcare`, `industry-manufacturing`, `industry-ecommerce`, `industry-professional-services`, `industry-local-businesses` | – |
| 7 | What clients say. | `sp sp-tint` | – | – |
| 8 | Questions, answered. | `sp` | – | – |
| 9 | Less busywork. More business. | `final sp-final` | – | yes |

### Our Work (`works`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Real work for real businesses. | `hero` | `work-1` | yes |
| 2 | Real websites. Measured results. | `paper` | – | – |
| 3 | Social media work. Made to stop the scroll. | – | – | – |
| 4 | What to expect. Every project. | `paper` | – | – |
| 5 | Less busywork. More business. | `final` | – | yes |
