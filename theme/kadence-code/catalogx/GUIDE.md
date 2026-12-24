# CatalogX: install guide

Built 2026-12-14 12:43 UTC. The page code is in this folder (`theme/kadence-code/catalogx/`):

| What | File |
|---|---|
| Theme zip (shared by every brand) | `theme/astra-child.zip` |
| Mega menu code | `mega-menus/<name>.html` |
| **Import file: settings + every page** | `catalogx-import.json.gz` |
| Page code, one file per page (the import already has it) | `<page>.html` |
| Images for the Media Library (5) | `images/` |

Do the steps in this order.

## 1. Upload the images
The theme holds no images. Media → **Add New** → drag in every file of `images/` (5 files) and keep their names. The page code links to them by name, and the theme finds them wherever WordPress stores them. Do this first, so the pages show their images as soon as you paste them.

SVG files upload only for administrators (the theme allows them for you).

## 2. Upload the theme
1. Plugins → Add New: install and activate **Kadence Blocks**.
2. Appearance → Themes → Add New: install **Astra** (the parent theme, do not activate it).
3. Appearance → Themes → Add New → Upload Theme → `astra-child.zip` → Install → **Activate** (if **Astra Child** is already installed, choose **Replace current with uploaded**; the brand chosen in the older *Universal Astra Child* theme is kept).
4. Appearance → Customize → **Website Brand** → **CatalogX** → Publish. Only CatalogX's CSS/JS, header and footer load; the CatalogX Graphic and Icon blocks are available for every brand.


## 3. Import the website
Appearance → **Customize** → **Website Brand** → **Import website settings** → choose `catalogx-import.json.gz` → **Import**. The Customizer reloads with CatalogX selected. The theme holds no website settings: this file brings them (which CSS and JS each page loads, header, menu, mega menus, colours, fonts, buttons, drawings, shared sections), and the header, menu, mega menus, footer and shared sections are created on that reload. Tick **Also create or update the pages** to create every page with its Kadence code too (pages with the same slug are replaced; otherwise paste the page files as below). Import again after every update.

The mega menu and menu steps below are only needed if you build them by hand instead.

The import fills in the header for you: logo, top bar, buttons, colours and heights (Appearance → Customize → Header Builder), and creates the footer. Change them there any time.

**Fonts** come from Appearance → Customize → Global → **Typography** (body font and heading font). The theme sets them to the site's fonts once; Astra loads them and serves them from your own site. Change the font there and every page follows. The theme holds no font files.

It also creates **3 shared sections** as synced patterns: sections that are the same on several pages. Edit one in Appearance → **Patterns** and every page that uses it changes. The page code already uses them, so there is nothing to paste for these.

| Pattern | Used on |
|---|---|
| **CatalogX: Pz section** | CatalogX, Pricing |
| **CatalogX: Stores already sell with CatalogX.** | Dynamic & Role-Based Pricing, Enquiry Portal, Enquiry, Exclusion Hub, Real-Time Page Builder, Product Catalog, Quotation, Wholesale |
| **CatalogX: Pair it with other modules** | Dynamic & Role-Based Pricing, Enquiry Portal, Enquiry, Exclusion Hub, Real-Time Page Builder, Product Catalog, Wholesale |

## 4. Settings
1. Settings → Permalinks → **Post name** → Save Changes.

## 5. Mega menus
For each row: Appearance → **Mega Menus** → Add New → type the **title** exactly as shown (the title picks the panel's style) → ⋮ menu (top right) → **Code editor** → paste the whole file → **Exit code editor** → **Publish**.

| # | Title | File |
|---|---|---|
| 1 | **Features** | `mega-menus/features.html` |
| 2 | **Resources** | `mega-menus/resources.html` |

## 6. Menu
1. Appearance → Menus → **create a new menu** → name: **CatalogX Menu** → Create Menu.
2. Add the items below as **Custom Links** (URL + Link Text), in this order. Drag sub items under their parent (slightly to the right).
3. Items with a mega menu: open the item (click its arrow) → **Mega menu** → choose it. Their URL is `#`.
4. Menu Settings → Display location: tick **Primary Menu** and **Mobile Menu** → **Save Menu**.

| # | Link Text | URL | Sub item of | Mega menu |
|---|---|---|---|---|
| 1 | **Features** | `#` | – | Features |
| 2 | Quotation | `/quotation/` | Features | – |
| 3 | Enquiry | `/enquiry/` | Features | – |
| 4 | Product Catalog | `/product-catalog/` | Features | – |
| 5 | Exclusion Hub | `/exclusion-hub/` | Features | – |
| 6 | Wholesale | `/wholesale/` | Features | – |
| 7 | Enquiry Portal | `/enquiry-portal/` | Features | – |
| 8 | Real-Time Page Builder | `/page-builder/` | Features | – |
| 9 | Dynamic &amp; Role-Based Pricing | `/dynamic-pricing/` | Features | – |
| 10 | All features | `/features/` | Features | – |
| 11 | **Pricing** | `/pricing/` | – | – |
| 12 | **Resources** | `#` | – | Resources |
| 13 | Blog | `/blog/` | Resources | – |
| 14 | Community | `/community/` | Resources | – |
| 15 | Support | `/support/` | Resources | – |
| 16 | Blocks | `/blocks/` | Resources | – |
| 17 | Documentation | `#` | Resources | – |
| 18 | Videos | `#` | Resources | – |
| 19 | Live Preview | `#` | Resources | – |
| 20 | Release Notes | `/release-notes/` | Resources | – |
| 21 | Contact Us | `/contact/` | Resources | – |
| 22 | Hire Experts | `#` | Resources | – |

On a computer a mega menu item opens its panel; on phones it opens its sub items, which is why they are in the menu too.

## 7. Forms (VuloForm)
Every form is a **VuloForm** form: no other form plugin and no form CSS of the website. The form's box and text are Kadence blocks; its fields are one **VuloForm** block. Install and activate the VuloForm plugin, build each form in VuloForm (fields as on the website), then select the VuloForm block → sidebar → choose the form. The form design is the theme's `assets/vuloform/vuloform.css`, section **catalogx** (loaded only when VuloForm is active; it will move into the VuloForm plugin as its form design templates).

| Where | VuloForm blocks |
|---|---|
| Contact Us | 1 |
| Request a Refund | 1 |
| Support | 1 |
| Footer | 1 |

## 8. Pages, one by one
For each row: Pages → Add New → **title** and **slug** from the table (slug: Page settings → URL) → ⋮ menu → **Code editor** → paste the whole file → **Exit code editor** → **Publish**.

**Graphics and animations are already inside the code.** Each graphic is a *CatalogX Graphic* block in its section, and the animations come from the theme's CSS and JS, so there is nothing to add by hand. The section lists at the end only show where each one is.

When the pages are in: Settings → Reading → *Your homepage displays*: **A static page** → Homepage: **CatalogX** → Save.

| # | Page title | Slug | File | Sections | Graphics |
|---|---|---|---|---|---|
| 1 | CatalogX | `home` (home) | `home.html` | 7 | 4 |
| 2 | About Us | `about` | `about.html` | 4 | 1 |
| 3 | Blocks Guide | `blocks` | `blocks.html` | 3 | 6 |
| 4 | Blog | `blog` | `blog.html` | 2 | 0 |
| 5 | Community | `community` | `community.html` | 5 | 1 |
| 6 | Contact Us | `contact` | `contact.html` | 3 | 0 |
| 7 | Dynamic & Role-Based Pricing | `dynamic-pricing` | `dynamic-pricing.html` | 6 | 9 |
| 8 | Enquiry Portal | `enquiry-portal` | `enquiry-portal.html` | 6 | 6 |
| 9 | Enquiry | `enquiry` | `enquiry.html` | 6 | 9 |
| 10 | Exclusion Hub | `exclusion-hub` | `exclusion-hub.html` | 6 | 6 |
| 11 | All Features | `features` | `features.html` | 2 | 1 |
| 12 | Real-Time Page Builder | `page-builder` | `page-builder.html` | 6 | 6 |
| 13 | Pricing | `pricing` | `pricing.html` | 5 | 1 |
| 14 | Privacy Policy | `privacy-policy` | `privacy-policy.html` | 2 | 0 |
| 15 | CatalogX Pro Release Notes | `pro-release-notes` | `pro-release-notes.html` | 3 | 1 |
| 16 | Product Catalog | `product-catalog` | `product-catalog.html` | 6 | 6 |
| 17 | Quotation | `quotation` | `quotation.html` | 5 | 9 |
| 18 | Refund Policy | `refund-policy` | `refund-policy.html` | 3 | 0 |
| 19 | Release Notes | `release-notes` | `release-notes.html` | 3 | 1 |
| 20 | Request a Refund | `request-refund` | `request-refund.html` | 2 | 0 |
| 21 | Support Policy | `support-policy` | `support-policy.html` | 3 | 0 |
| 22 | Support | `support` | `support.html` | 4 | 1 |
| 23 | Terms and Conditions | `terms-and-condition` | `terms-and-condition.html` | 2 | 0 |
| 24 | Wholesale | `wholesale` | `wholesale.html` | 6 | 9 |
| 25 | Why CatalogX Does Not Offer a Lifetime Deal | `why-catalogx-does-not-offer-a-lifetime-deal` | `why-catalogx-does-not-offer-a-lifetime-deal.html` | 4 | 0 |

## 9. Sections of every page (for reference)
In the order they appear. *Graphic* = the graphic block in that section (pick another one in its block sidebar). *Animated* = moves on its own or when scrolled into view.

### CatalogX (`home`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Not every sale fits in a cart. | `vh-hero clean` | `home-1` | yes |
| 2 | What CatalogX adds to your store. | `sec daytour` | – | yes |
| 3 | Six modules. One complete solution. | `sec` | – | – |
| 4 | Don't take our word. Take theirs. | `sec soft` | – | – |
| 5 | The whole solution. On every plan. | `sec` | – | – |
| 6 | Questions before you start? Straight answers. | `sec soft` | – | – |
| 7 | Field notes on selling beyond the cart | `sec` | `home-2`, `home-3`, `home-4` | – |

### About Us (`about`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | We help WooCommerce stores sell the way buyers buy | `phero` | `about-1` | yes |
| 2 | Built by the team behind MultiVendorX | `sec` | – | – |
| 3 | How we build CatalogX | `sec soft` | – | – |
| 4 | Eight modules, one dashboard | `sec` | – | – |

### Blocks Guide (`blocks`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Easily customize your WooCommerce store with blocks | `phero` | `blocks-1` | yes |
| 2 | How to use these blocks | `sec` | – | – |
| 3 | The blocks you can use to maximize the power of CatalogX | `sec soft` | `blocks-2`, `blocks-3`, `blocks-4`, `blocks-5`, `blocks-6` | yes |

### Blog (`blog`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Ideas for stores that sell with quotes | `phero center` | – | – |
| 2 | The posts: Blog Archive block, template 7. Keep it inside this section, which gives it the space at the screen edges. | `sec flush` | – | – |

### Community (`community`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Get help. Share ideas. Shape CatalogX. | `phero` | `community-1` | yes |
| 2 | What do you need? | `sec` | – | – |
| 3 | How your idea gets built | `sec soft` | – | – |
| 4 | Are you a developer? | `sec` | – | – |
| 5 | Questions about the community | `sec soft` | – | – |

### Contact Us (`contact`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Let's talk about your store | `phero center` | – | – |
| 2 | Send a message | `sec flush` | – | – |
| 3 | Before you write | `sec soft` | – | – |

### Dynamic & Role-Based Pricing (`dynamic-pricing`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Price rules that sell more | `phero plain` | `dynamic-pricing-1` | yes |
| 2 | What Dynamic & Role-Based Pricing does for your store. | `sec` | `dynamic-pricing-2`, `dynamic-pricing-3`, `dynamic-pricing-4`, `dynamic-pricing-5`, `dynamic-pricing-6`, `dynamic-pricing-7`, `dynamic-pricing-8` | yes |
| 3 | Every Dynamic & Role-Based Pricing feature, in one plan. | `sec soft` | `dynamic-pricing-9` | – |
| 4 | ↺ shared pattern: **Stores already sell with CatalogX.** (edit in Appearance → Patterns) | – | – | – |
| 5 | Dynamic & Role-Based Pricing questions | `sec soft` | – | – |
| 6 | Enquiry Explore Enquiry Product Catalog Explore Product Cata | `sec` | – | – |

### Enquiry Portal (`enquiry-portal`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Every customer conversation in one inbox | `phero plain` | `enquiry-portal-1` | yes |
| 2 | What Enquiry Portal does for your store. | `sec` | `enquiry-portal-2`, `enquiry-portal-3`, `enquiry-portal-4`, `enquiry-portal-5` | yes |
| 3 | Every Enquiry Portal feature, in one plan. | `sec soft` | `enquiry-portal-6` | – |
| 4 | ↺ shared pattern: **Stores already sell with CatalogX.** (edit in Appearance → Patterns) | – | – | – |
| 5 | Enquiry Portal questions | `sec soft` | – | – |
| 6 | Enquiry Explore Enquiry Product Catalog Explore Product Cata | `sec` | – | – |

### Enquiry (`enquiry`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Let shoppers ask before they buy | `phero plain` | `enquiry-1` | yes |
| 2 | What Enquiry does for your store. | `sec` | `enquiry-2`, `enquiry-3`, `enquiry-4`, `enquiry-5`, `enquiry-6`, `enquiry-7`, `enquiry-8` | yes |
| 3 | Start free. Upgrade when you need more. | `sec soft` | `enquiry-9` | – |
| 4 | ↺ shared pattern: **Stores already sell with CatalogX.** (edit in Appearance → Patterns) | – | – | – |
| 5 | Enquiry questions | `sec soft` | – | – |
| 6 | Product Catalog Explore Product Catalog Exclusion Hub Explor | `sec` | – | – |

### Exclusion Hub (`exclusion-hub`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Decide exactly who sees what | `phero plain` | `exclusion-hub-1` | yes |
| 2 | What Exclusion Hub does for your store. | `sec` | `exclusion-hub-2`, `exclusion-hub-3`, `exclusion-hub-4`, `exclusion-hub-5` | yes |
| 3 | Every Exclusion Hub feature, in one plan. | `sec soft` | `exclusion-hub-6` | – |
| 4 | ↺ shared pattern: **Stores already sell with CatalogX.** (edit in Appearance → Patterns) | – | – | – |
| 5 | Exclusion Hub questions | `sec soft` | – | – |
| 6 | Enquiry Explore Enquiry Product Catalog Explore Product Cata | `sec` | – | – |

### All Features (`features`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Everything CatalogX can do. | `phero center` | – | – |
| 2 | Catalog | `sec flush` | `features-2` | yes |

### Real-Time Page Builder (`page-builder`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Design your shop page live | `phero plain` | `page-builder-1` | yes |
| 2 | What Real-Time Page Builder does for your store. | `sec` | `page-builder-2`, `page-builder-3`, `page-builder-4`, `page-builder-5` | – |
| 3 | Start free. Upgrade when you need more. | `sec soft` | `page-builder-6` | – |
| 4 | ↺ shared pattern: **Stores already sell with CatalogX.** (edit in Appearance → Patterns) | – | – | – |
| 5 | Real-Time Page Builder questions | `sec soft` | – | – |
| 6 | Enquiry Explore Enquiry Product Catalog Explore Product Cata | `sec` | – | – |

### Pricing (`pricing`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Start free. Grow with Pro. | `phero center phero-fade` | – | – |
| 2 | ↺ shared pattern: **CatalogX: Pz section** (plans, class `pz-one`), then the three cards: money back, data security, payment methods (`cxt-cards`) | `sec flush` | – | – |
| 3 | What you get in Free and Pro. | `sec soft` | – | – |
| 4 | CatalogX Free vs CatalogX Pro | `sec` | `pricing-1` | yes |
| 5 | Questions before you buy? | `sec soft` | – | – |

The plans are the synced pattern "CatalogX: Pz section" (Appearance → Patterns), used by the Home and Pricing pages; its code is `patterns/shared/pz.html`. The CSS for `pz-one`, `phero-fade` and `cxt-*` is in `brands/catalogx/style.css` (theme 3.0.214 or newer).

### Privacy Policy (`privacy-policy`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Privacy policy. | `phero center` | – | – |
| 2 | Who we are | `sec` | – | – |

### CatalogX Pro Release Notes (`pro-release-notes`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Every CatalogX Pro update, in one place. | `phero` | `pro-release-notes-1` | yes |
| 2 | Version 1.2.0 | `sec` | – | – |
| 3 | Keep Pro up to date. | `sec soft` | – | – |

### Product Catalog (`product-catalog`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Turn your shop into a catalog that sells | `phero plain` | `product-catalog-1` | yes |
| 2 | What Product Catalog does for your store. | `sec` | `product-catalog-2`, `product-catalog-3`, `product-catalog-4`, `product-catalog-5` | yes |
| 3 | Start free. Upgrade when you need more. | `sec soft` | `product-catalog-6` | – |
| 4 | ↺ shared pattern: **Stores already sell with CatalogX.** (edit in Appearance → Patterns) | – | – | – |
| 5 | Product Catalog questions | `sec soft` | – | – |
| 6 | Enquiry Explore Enquiry Exclusion Hub Explore Exclusion Hub  | `sec` | – | – |

### Quotation (`quotation`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Big orders don't fit a price tag. | `phero plain` | `quotation-1` | yes |
| 2 | Everything you need to sell on quotes. | `sec` | `quotation-2`, `quotation-3`, `quotation-4`, `quotation-5`, `quotation-6`, `quotation-7`, `quotation-8` | yes |
| 3 | Start free. Upgrade when you need more. | `sec soft` | `quotation-9` | – |
| 4 | ↺ shared pattern: **Stores already sell with CatalogX.** (edit in Appearance → Patterns) | – | – | – |
| 5 | Questions about quotes | `sec soft` | – | – |

### Refund Policy (`refund-policy`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Clear, simple, fair refunds. | `phero center` | – | – |
| 2 | Three facts: 15 days, within 7 days, talk to support | `sec-sm` | – | – |
| 3 | The policy with its "On this page" list | `sec flush` | – | – |

### Release Notes (`release-notes`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Every CatalogX update, in one place. | `phero` | `release-notes-1` | yes |
| 2 | Version 6.2.2 | `sec` | – | – |
| 3 | Update with confidence. | `sec soft` | – | – |

### Request a Refund (`request-refund`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your satisfaction matters, even in goodbyes. | `phero center` | – | – |
| 2 | Request a refund | `sec flush` | – | – |

### Support Policy (`support-policy`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | How CatalogX support works. | `phero center` | – | – |
| 2 | Support hours Mon–Fri, 10 am – 8 pm IST UTC +5:30. Closed on | `sec-sm` | – | – |
| 3 | Introduction | `sec cx-support-policy-sec` | – | – |

### Support (`support`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Stuck? Let's get you unstuck. | `phero` | `support-1` | yes |
| 2 | Start small. We're right behind you. | `sec` | – | – |
| 3 | Quick answers to common questions | `sec soft` | – | – |
| 4 | Tell us what's going on | `sec` | – | – |

### Terms and Conditions (`terms-and-condition`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Terms and conditions. | `phero center` | – | – |
| 2 | Introduction | `sec` | – | – |

### Wholesale (`wholesale`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Run retail and wholesale from one store | `phero plain` | `wholesale-1` | yes |
| 2 | What Wholesale does for your store. | `sec` | `wholesale-2`, `wholesale-3`, `wholesale-4`, `wholesale-5`, `wholesale-6`, `wholesale-7`, `wholesale-8` | yes |
| 3 | Every Wholesale feature, in one plan. | `sec soft` | `wholesale-9` | – |
| 4 | ↺ shared pattern: **Stores already sell with CatalogX.** (edit in Appearance → Patterns) | – | – | – |
| 5 | Wholesale questions | `sec soft` | – | – |
| 6 | Enquiry Explore Enquiry Product Catalog Explore Product Cata | `sec` | – | – |

### Why CatalogX Does Not Offer a Lifetime Deal (`why-catalogx-does-not-offer-a-lifetime-deal`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Why CatalogX doesn't offer a lifetime deal. | `phero center` | – | – |
| 2 | The challenges of lifetime deals | `sec` | – | – |
| 3 | Use CatalogX free, for as long as you like. | `sec soft` | – | – |
| 4 | Built for your long-term success | `sec` | – | – |
