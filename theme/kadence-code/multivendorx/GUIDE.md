# MultiVendorX: install guide

Built 2026-12-22 08:30 UTC. The page code is in this folder (`theme/kadence-code/multivendorx/`):

| What | File |
|---|---|
| Theme zip (shared by every brand) | `theme/astra-child.zip` |
| Mega menu code | `mega-menus/<name>.html` |
| **Import file: settings + every page** | `multivendorx-import.json.gz` |
| Page code, one file per page (the import already has it) | `<page>.html` |
| Images for the Media Library (39) | `images/` |

Do the steps in this order.

## 1. Upload the images
The theme holds no images. Media → **Add New** → drag in every file of `images/` (39 files) and keep their names. The page code links to them by name, and the theme finds them wherever WordPress stores them. Do this first, so the pages show their images as soon as you paste them.

SVG files upload only for administrators (the theme allows them for you).

## 2. Upload the theme
1. Plugins → Add New: install and activate **Kadence Blocks**.
2. Appearance → Themes → Add New: install **Astra** (the parent theme, do not activate it).
3. Appearance → Themes → Add New → Upload Theme → `astra-child.zip` → Install → **Activate** (if **Astra Child** is already installed, choose **Replace current with uploaded**; the brand chosen in the older *Universal Astra Child* theme is kept).
4. Appearance → Customize → **Website Brand** → **MultiVendorX** → Publish. Only MultiVendorX's CSS/JS, header and footer load; the MultiVendorX Graphic and Icon blocks are available for every brand.


## 3. Import the website
Appearance → **Customize** → **Website Brand** → **Import website settings** → choose `multivendorx-import.json.gz` → **Import**. The Customizer reloads with MultiVendorX selected. The theme holds no website settings: this file brings them (which CSS and JS each page loads, header, menu, mega menus, colours, fonts, buttons, drawings, shared sections), and the header, menu, mega menus, footer and shared sections are created on that reload. Tick **Also create or update the pages** to create every page with its Kadence code too (pages with the same slug are replaced; otherwise paste the page files as below). Import again after every update.

The mega menu and menu steps below are only needed if you build them by hand instead.

The import fills in the header for you: logo, top bar, buttons, colours and heights (Appearance → Customize → Header Builder), and creates the footer. Change them there any time.

**Fonts** come from Appearance → Customize → Global → **Typography** (body font and heading font). The theme sets them to the site's fonts once; Astra loads them and serves them from your own site. Change the font there and every page follows. The theme holds no font files.

It also creates **9 shared sections** as synced patterns: sections that are the same on several pages. Edit one in Appearance → **Patterns** and every page that uses it changes. The page code already uses them, so there is nothing to paste for these.

| Pattern | Used on |
|---|---|
| **MultiVendorX: Np shell section** | MultiVendorX, Pricing |
| **MultiVendorX: Loved by people who run marketplaces.** | MultiVendorX, About Us, Migrate to MultiVendorX from Dokan, WCFM or WC Vendors, Pricing, Why MultiVendorX |
| **MultiVendorX: What if you get stuck? Help is hours away, not days.** | Auction Marketplace Playbook, Booking Marketplace Playbook, Rental Marketplace Playbook, Subscription Marketplace Playbook |
| **MultiVendorX: Tw trust section** | Community, Custom Development, Support, Why MultiVendorX |
| **MultiVendorX: Np snav section** | Auction Marketplace Playbook, B2B Marketplace Playbook, Booking Marketplace Playbook, Niche Marketplace Playbook, Rental Marketplace Playbook, Subscription Marketplace Playbook |
| **MultiVendorX: Real users, real experiences** | MultiVendorX vs Dokan, MultiVendorX vs WCFM |
| **MultiVendorX: Where do you even start? Four stages, four checkpoints.** | Auction Marketplace Playbook, Booking Marketplace Playbook, Rental Marketplace Playbook, Subscription Marketplace Playbook |
| **MultiVendorX: Five reasons owners switch** | MultiVendorX vs Dokan, MultiVendorX vs WCFM |
| **MultiVendorX: Blog post end** | blog-predictive-analytics |

## 4. Settings
1. Settings → Permalinks → **Post name** → Save Changes.

## 5. Mega menus
For each row: Appearance → **Mega Menus** → Add New → type the **title** exactly as shown (the title picks the panel's style) → ⋮ menu (top right) → **Code editor** → paste the whole file → **Exit code editor** → **Publish**.

| # | Title | File |
|---|---|---|
| 1 | **Marketplaces** | `mega-menus/marketplaces.html` |
| 2 | **Resources** | `mega-menus/resources.html` |

## 6. Menu
1. Appearance → Menus → **create a new menu** → name: **MultiVendorX Menu** → Create Menu.
2. Add the items below as **Custom Links** (URL + Link Text), in this order. Drag sub items under their parent (slightly to the right).
3. Items with a mega menu: open the item (click its arrow) → **Mega menu** → choose it. Their URL is `#`.
4. Menu Settings → Display location: tick **Primary Menu** and **Mobile Menu** → **Save Menu**.

| # | Link Text | URL | Sub item of | Mega menu |
|---|---|---|---|---|
| 1 | **Features** | `/features/` | – | – |
| 2 | **Marketplaces** | `#` | – | Marketplaces |
| 3 | Niche Marketplace | `/niche-marketplace/` | Marketplaces | – |
| 4 | Booking Marketplace | `/booking-marketplace/` | Marketplaces | – |
| 5 | Rental Marketplace | `/rental-marketplace/` | Marketplaces | – |
| 6 | Subscription Marketplace | `/subscription-marketplace/` | Marketplaces | – |
| 7 | Auction Marketplace | `/auction-marketplace/` | Marketplaces | – |
| 8 | B2B Marketplace | `/b2c-marketplace/` | Marketplaces | – |
| 9 | **Resources** | `#` | – | Resources |
| 10 | Blog | `/blog/` | Resources | – |
| 11 | API documentation | `https://multivendorx.github.io/#introduction` | Resources | – |
| 12 | Compare Features | `/compare-features/` | Resources | – |
| 13 | MultiVendorX vs Dokan | `/multivendorx-vs-dokan/` | Resources | – |
| 14 | Documentation | `/get-help/knowledgebase/` | Resources | – |
| 15 | List of Shortcodes | `/list-of-shortcodes/` | Resources | – |
| 16 | Support | `/support/` | Resources | – |
| 17 | Community | `/community/` | Resources | – |
| 18 | Migration | `/migration/` | Resources | – |
| 19 | FAQs | `/get-help/faqs/` | Resources | – |
| 20 | Code Snippets | `/get-help/code-snippet/` | Resources | – |
| 21 | About Us | `/about-us/` | Resources | – |
| 22 | Why MultiVendorX | `/why-multivendorx/` | Resources | – |
| 23 | GitHub | `https://github.com/multivendorx/multivendorx` | Resources | – |
| 24 | **Pricing** | `/pricing/` | – | – |

On a computer a mega menu item opens its panel; on phones it opens its sub items, which is why they are in the menu too.

## 7. Blog posts
Blog posts are not pages: the theme gives every post the blog post design (hero with category, date, reading time and author; a table of contents made from the post's H2 headings; related posts; the **MultiVendorX: Blog post end** pattern). Its CSS is the brand's `css/single.css`, its JS `js/single.js`, loaded only on blog posts.

For each row: Posts → Add New → **title** → ⋮ menu → **Code editor** → paste the file (the article only) → set the **category**, an **excerpt** (shown under the title) and a featured image (shown in related posts) → **Publish**.

| Post | Category | Code |
|---|---|---|
| Predictive Analytics for Marketplaces: How AI-Driven Insights Help You Grow Revenue, Retain Vendors, and Scale Smarter | Analytics | `posts/blog-predictive-analytics.html` |

## 8. Forms (VuloForm)
Every form is a **VuloForm** form: no other form plugin and no form CSS of the website. The form's box and text are Kadence blocks; its fields are one **VuloForm** block. Install and activate the VuloForm plugin, build each form in VuloForm (fields as on the website), then select the VuloForm block → sidebar → choose the form (already chosen where the table shows a form). The form design is the theme's `assets/vuloform/vuloform.css`, section **multivendorx** (loaded only when VuloForm is active; it will move into the VuloForm plugin as its form design templates).

| Where | VuloForm blocks | Form |
|---|---|---|
| Blog | 1 | choose in the sidebar |
| Contact Us | 1 | `[vuloform id="1"]` |
| Custom Development | 1 | `[vuloform id="2"]` |
| Migrate to MultiVendorX from Dokan, WCFM or WC Vendors | 1 | `[vuloform id="4"]` |
| Support | 1 | `[vuloform id="8"]` |

## 9. Pages, one by one
For each row: Pages → Add New → **title** and **slug** from the table (slug: Page settings → URL) → ⋮ menu → **Code editor** → paste the whole file → **Exit code editor** → **Publish**.

**Graphics and animations are already inside the code.** Each graphic is a *MultiVendorX Graphic* block in its section, and the animations come from the theme's CSS and JS, so there is nothing to add by hand. The section lists at the end only show where each one is.

When the pages are in: Settings → Reading → *Your homepage displays*: **A static page** → Homepage: **MultiVendorX** → Save.

| # | Page title | Slug | File | Sections | Graphics |
|---|---|---|---|---|---|
| 1 | MultiVendorX | `home` (home) | `home.html` | 12 | 21 |
| 2 | About Us | `about-us` | `about-us.html` | 13 | 16 |
| 3 | Affiliate Program | `affiliates` | `affiliates.html` | 7 | 3 |
| 4 | Auction Marketplace Playbook | `auction-marketplace` | `auction-marketplace.html` | 24 | 9 |
| 5 | B2B Marketplace Playbook | `b2c-marketplace` | `b2c-marketplace.html` | 22 | 1 |
| 6 | Blog | `blog` | `blog.html` | 2 | 2 |
| 7 | Booking Marketplace Playbook | `booking-marketplace` | `booking-marketplace.html` | 23 | 13 |
| 8 | Brand Assets | `brand-assets` | `brand-assets.html` | 3 | 0 |
| 9 | Community | `community` | `community.html` | 7 | 4 |
| 10 | Compare Features | `compare-features` | `compare-features.html` | 5 | 4 |
| 11 | Contact Us | `contact-us` | `contact-us.html` | 5 | 0 |
| 12 | Custom Development | `custom-development` | `custom-development.html` | 7 | 2 |
| 13 | External Contributors | `external-contributors` | `external-contributors.html` | 5 | 4 |
| 14 | All Features | `features` | `features.html` | 3 | 0 |
| 15 | List of Shortcodes | `list-of-shortcodes` | `list-of-shortcodes.html` | 3 | 0 |
| 16 | Migrate to MultiVendorX from Dokan, WCFM or WC Vendors | `migration` | `migration.html` | 8 | 15 |
| 17 | MultiVendorX vs Dokan | `multivendorx-vs-dokan` | `multivendorx-vs-dokan.html` | 11 | 7 |
| 18 | MultiVendorX vs WCFM | `multivendorx-vs-wcfm` | `multivendorx-vs-wcfm.html` | 12 | 4 |
| 19 | Niche Marketplace Playbook | `niche-marketplace` | `niche-marketplace.html` | 16 | 3 |
| 20 | Pricing | `pricing` | `pricing.html` | 6 | 7 |
| 21 | Release Notes | `release-notes` | `release-notes.html` | 3 | 0 |
| 22 | Rental Marketplace Playbook | `rental-marketplace` | `rental-marketplace.html` | 24 | 9 |
| 23 | Subscription Marketplace Playbook | `subscription-marketplace` | `subscription-marketplace.html` | 24 | 9 |
| 24 | Support | `support` | `support.html` | 6 | 2 |
| 25 | Third Party Themes | `third-party-themes` | `third-party-themes.html` | 4 | 57 |
| 26 | Why MultiVendorX | `why-multivendorx` | `why-multivendorx.html` | 13 | 17 |

## 10. Sections of every page (for reference)
In the order they appear. *Graphic* = the graphic block in that section (pick another one in its block sidebar). *Animated* = moves on its own or when scrolled into view.

### MultiVendorX (`home`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Your marketplace. Your rules. ​ ​ ​ ​ You | `rf-live mvx-home-rf-live` | `hero-payday` | yes |
| 2 | Works with WooCommerce Stripe PayPal Elementor W WPML S Ship | `tw-trust` | – | – |
| 3 | Four steps from store to marketplace. | `nx-sec` | `home-1`, `home-2`, `home-3`, `home-4` | yes |
| 4 | Every seller gets a dashboard of their own. | `nx-sec nx-prod` | `home-5` | yes |
| 5 | One plugin. Any kind of marketplace. | `nx-sec bxs bxc` | `home-6`, `home-7`, `home-8`, `home-9`, `home-10`, `home-11` | yes |
| 6 | 56 modules. Switch on only what you need. | `nx-sec` | – | – |
| 7 | Switch from Dokan, WCFM or WC Vendors. Bring everything. | `rf-live mg mvx-home-rf-live-2` | `home-12` | yes |
| 8 | Start free. Upgrade when it pays. | `nx-sec nx-tint` | – | – |
| 9 | ↺ shared pattern: **Loved by people who run marketplaces.** (edit in Appearance → Patterns) | – | – | – |
| 10 | Marketplace insights & strategies. | `nx-sec nx-tint` | – | – |
| 11 | Questions, answered. | `nx-sec` | – | – |
| 12 | Your first store could be live this afternoon. | `nx-cta-s` | `home-16` | – |

### About Us (`about-us`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | It began with one "impossible" ask. Now it's your turn. | `phero ab-hero ash-hero` | `about-us-1` | yes |
| 2 | Every seller gets a store Their own dashboard, products and  | `sec white ash-why-s` | – | – |
| 3 | Five chapters that made MultiVendorX | `sec white ast-s` | `about-us-2`, `about-us-3`, `about-us-4`, `about-us-5`, `about-us-6` | yes |
| 4 | What that first client got, you get too | `sec white asw-s` | `about-us-7`, `about-us-8`, `about-us-9` | yes |
| 5 | 4.8 /5 on WordPress.org 432 WordPress.org reviews $149 /yr P | `sec white mvx-about-us-sec` | – | yes |
| 6 | The promises we kept | `sec tint` | – | – |
| 7 | The people behind the plugin | `sec white ab-lf` | – | yes |
| 8 | Who you'll work with | `sec white` | – | – |
| 9 | One team, three WooCommerce tools | `sec tint` | – | yes |
| 10 | ↺ shared pattern: **Loved by people who run marketplaces.** (edit in Appearance → Patterns) | – | – | – |
| 11 | Visit or write to us | `sec` | – | yes |
| 12 | About MultiVendorX | `sec white` | – | yes |
| 13 | Your marketplace story starts here | `cta-band mvx-about-us-cta-band` | – | yes |

### Affiliate Program (`affiliates`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Recommend MultiVendorX. Earn 20% on every sale. | `phero af-hero` | `affiliate-dashboard` | yes |
| 2 | Join in four simple steps | `sec white` | – | yes |
| 3 | Simple terms, real earnings | `sec tint` | – | – |
| 4 | Who to recommend it to | `sec white` | – | – |
| 5 | Everything you need to succeed | `sec` | `affiliate-tracking`, `affiliate-kit` | yes |
| 6 | Affiliate program questions | `sec white` | – | yes |
| 7 | Turn your recommendations into income. | `cta-band mvx-affiliates-cta-band` | – | yes |

### Auction Marketplace Playbook (`auction-marketplace`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Got things people would bid on? Here's the playbook. | `phero np-hero` | `auction-marketplace-1` | yes |
| 2 | Why start an auction marketplace? Buyers set the price, not guesswork. | `sec white` | `auction-marketplace-2` | yes |
| 3 | Has anyone actually done this? You've probably bid on one. | `sec` | – | yes |
| 4 | How does an auction actually work? Six steps, from listing to payout. | `sec` | – | yes |
| 5 | What if the winner doesn't pay? You've planned for it. | `sec white` | – | yes |
| 6 | So what does MultiVendorX do? Everything between the listing and the p | `sec white` | `auction-marketplace-3` | yes |
| 7 | What do you need to start? Less than you think. | `sec` | – | – |
| 8 | Watch the auctions fill up, stage by stage | `sec` | – | yes |
| 9 | Find | `np-stage` | – | yes |
| 10 | What should people bid on? Rare things that collectors fight over. | `sec` | `auction-marketplace-4` | yes |
| 11 | Is it worth building? A quick test will tell you. | `sec white` | – | yes |
| 12 | Build | `np-stage` | – | yes |
| 13 | What do you really need to build? Bidding people can trust. | `sec` | – | yes |
| 14 | Launch | `np-stage` | – | yes |
| 15 | Sellers or bidders first? Sellers. Nobody bids on an empty auction. | `sec` | – | yes |
| 16 | Grow | `np-stage` | – | yes |
| 17 | Where does the money come from? Bidders who come back every week. | `sec` | `auction-marketplace-5` | yes |
| 18 | Can this actually pay? Do the maths yourself. | `sec white` | `auction-marketplace-6`, `auction-marketplace-7`, `auction-marketplace-8`, `auction-marketplace-9` | yes |
| 19 | What should you track? Lots that sell, not likes. | `sec` | – | yes |
| 20 | Selling things people compete for? Then this playbook is for you. | `sec white` | – | yes |
| 21 | ↺ shared pattern: **What if you get stuck? Help is hours away, not days.** (edit in Appearance → Patterns) | – | – | – |
| 22 | Still unsure? Start here. | `sec` | – | yes |
| 23 | Ready for your first auction? Start with the demand test. | `cta-band mvx-auction-marketplace-cta-band` | – | yes |
| 24 | ↺ shared pattern: **Np snav section** (edit in Appearance → Patterns) | – | – | – |

### B2B Marketplace Playbook (`b2c-marketplace`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Build a B2B Marketplace Businesses Trust With Big Orders | `phero np-hero bb-hero` | `b2c-marketplace-1` | yes |
| 2 | Bigger orders, buyers who reorder, relationships that last | `sec white` | – | yes |
| 3 | Is 90 days really possible? Yes, if you know what "done" means. | `sec` | – | – |
| 4 | Discipline helps. A weekly system gets you there. | `sec white` | – | yes |
| 5 | Your 90-Day Action Plan | `sec np-90` | – | – |
| 6 | Find | `np-stage` | – | yes |
| 7 | The B2B Opportunity (why business buyers are different) | `np-dark` | – | – |
| 8 | Four Niche Tests (riches are in focused niches) | `sec` | – | yes |
| 9 | The Research Sprint | `sec white` | – | yes |
| 10 | Build | `np-stage` | – | yes |
| 11 | Revenue models for B2B marketplaces | `sec` | – | – |
| 12 | Build fast on a CMS, with features business buyers expect | `sec white` | – | yes |
| 13 | Launch | `np-stage` | – | yes |
| 14 | Your first 25 suppliers (an 8-week launch) | `sec` | – | yes |
| 15 | Trust that wins big orders, payments that fit how businesses pay | `sec white` | – | yes |
| 16 | Grow | `np-stage` | – | yes |
| 17 | The 90-day marketing plan | `sec` | – | – |
| 18 | Metrics and a monthly rhythm | `sec white` | – | yes |
| 19 | The six-month roadmap, and the mindset behind it | `sec` | – | – |
| 20 | Frequently asked questions | `sec` | – | yes |
| 21 | Build the supplier network your industry is missing. | `cta-band mvx-b2c-marketplace-cta-band` | – | yes |
| 22 | ↺ shared pattern: **Np snav section** (edit in Appearance → Patterns) | – | – | – |

### Blog (`blog`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Marketplace insights & strategies | `phero bl-hero` | `blog-1`, `blog-2` | yes |
| 2 | One useful marketplace email a month | `sec bl mvx-blog-sec` | – | yes |

### Booking Marketplace Playbook (`booking-marketplace`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Want a booking marketplace people actually use? Here's the playbook. | `phero np-hero` | `booking-marketplace-1` | yes |
| 2 | Why build one? Every empty hour is money lost. | `sec white` | – | yes |
| 3 | Has anyone actually done this? You've probably booked through one. | `sec` | – | – |
| 4 | How does a booking actually work? Five steps. Zero phone calls. | `sec` | `booking-marketplace-2`, `booking-marketplace-3`, `booking-marketplace-4`, `booking-marketplace-5`, `booking-marketplace-6` | yes |
| 5 | So what does MultiVendorX do? Everything between the booking and the p | `sec white` | `booking-marketplace-7` | yes |
| 6 | What do you need to start? Less than you think. | `sec` | – | – |
| 7 | Why this works | `sec` | – | yes |
| 8 | Find | `np-stage` | – | yes |
| 9 | Which service should you pick? The one people hate booking. | `sec` | `booking-marketplace-8` | yes |
| 10 | Is it worth building? A quick test will tell you. | `sec white` | – | yes |
| 11 | Build | `np-stage` | – | yes |
| 12 | What do you really need to build? A calendar that never double-books. | `sec` | – | yes |
| 13 | Launch | `np-stage` | – | yes |
| 14 | Providers or customers first? Providers. Nobody books an empty calenda | `sec` | – | yes |
| 15 | Grow | `np-stage` | – | yes |
| 16 | Where does the money come from? The second booking. | `sec` | `booking-marketplace-9` | yes |
| 17 | Can this actually pay? Do the maths yourself. | `sec white` | `booking-marketplace-10`, `booking-marketplace-11`, `booking-marketplace-12`, `booking-marketplace-13` | yes |
| 18 | What should you track? Slots, not likes. | `sec white` | – | yes |
| 19 | Selling time, not things? Then this playbook is for you. | `sec white` | – | yes |
| 20 | ↺ shared pattern: **What if you get stuck? Help is hours away, not days.** (edit in Appearance → Patterns) | – | – | – |
| 21 | Still unsure? Start here. | `sec` | – | yes |
| 22 | Ready for your first booking? Start with the demand test. | `cta-band mvx-booking-marketplace-cta-band` | – | yes |
| 23 | ↺ shared pattern: **Np snav section** (edit in Appearance → Patterns) | – | – | – |

### Brand Assets (`brand-assets`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Brand Assets | `phero center` | – | – |
| 2 | Primary logo | `sec mvx-brand-assets-sec` | – | yes |
| 3 | Brand asset questions | `sec wy2-s wy2-tint` | – | yes |

### Community (`community`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Build smarter. Grow faster. Together. | `phero cm-hero` | `community-1` | yes |
| 2 | ↺ shared pattern: **Tw trust section** (edit in Appearance → Patterns) | – | – | – |
| 3 | Built by everyone, for everyone | `sec white` | `community-3` | yes |
| 4 | Join the MultiVendorX community | `sec` | `community-4` | yes |
| 5 | Share your knowledge & earn real rewards | `sec white` | – | yes |
| 6 | Community questions | `sec` | – | yes |
| 7 | Your marketplace vision deserves nothing less | `cta-band mvx-community-cta-band` | – | yes |

### Compare Features (`compare-features`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | MultiVendorX vs Dokan, WCFM and WC Vendors | `nc-hero` | – | yes |
| 2 | 45 features you will only find in MultiVendorX 258 of 258 fe | `nc-keys` | – | – |
| 3 | Areas Included Paid Paid add-on or higher plan ​ Not availab | `nc` | `compare-features-1`, `compare-features-2`, `compare-features-3`, `compare-features-4` | yes |
| 4 | Frequently asked questions about MultiVendorX feature comparison | `sec white` | – | yes |
| 5 | Try MultiVendorX on your own store | `cta-band` | – | – |

### Contact Us (`contact-us`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Contact Us | `phero center` | – | – |
| 2 | How can we help? | `sec` | – | yes |
| 3 | Visit or write to us | `sec white` | – | yes |
| 4 | Before you write in | `sec wy2-s wy2-tint` | – | yes |
| 5 | Start your marketplace today | `sec wy2-end` | – | – |

### Custom Development (`custom-development`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | From concept to code, we build what you imagine. | `phero sp-hero cd-hero` | `custom-development-1` | yes |
| 2 | ↺ shared pattern: **Tw trust section** (edit in Appearance → Patterns) | – | – | – |
| 3 | Custom work for your marketplace | `sec white` | – | – |
| 4 | Six clear steps, no surprises | `sec` | – | yes |
| 5 | Tell us what you want built | `sec white` | – | yes |
| 6 | Custom development questions | `sec` | – | yes |
| 7 | Your marketplace vision deserves nothing less | `cta-band mvx-custom-development-cta-band` | – | yes |

### External Contributors (`external-contributors`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | External Contributors | `phero center` | – | – |
| 2 | Four ways to contribute | `sec mvx-external-contributors-sec` | `external-contributors-1`, `external-contributors-2`, `external-contributors-3`, `external-contributors-4` | yes |
| 3 | People who make it better | `sec wy2-tint` | – | yes |
| 4 | Contribute here Pick a way to help from the options above, t | `sec` | – | yes |
| 5 | Your marketplace vision deserves nothing less | `sec wy2-end` | – | – |

### All Features (`features`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Every MultiVendorX feature | `fl-hero` | – | – |
| 2 | – | – | – | – |
| 3 | Start free. Add Pro when you need it. | `cta-band` | – | – |

### List of Shortcodes (`list-of-shortcodes`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | List of Shortcodes | `phero center` | – | – |
| 2 | Show store lists | `sec` | – | – |
| 3 | Need a shortcode that doesn't exist yet? | `sec wy2-end` | – | – |

### Migrate to MultiVendorX from Dokan, WCFM or WC Vendors (`migration`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Switch to MultiVendorX. Keep everything. | `phero mg-hero` | `migration-1` | yes |
| 2 | Two ways to switch. Both are free. | `sec mg2-paths-s` | `migration-2`, `migration-3` | yes |
| 3 | What you gain by moving | `sec white` | `migration-4`, `migration-5`, `migration-6`, `migration-7` | yes |
| 4 | Your data comes with you | `sec` | – | yes |
| 5 | Four clicks, or one form | `sec white` | `migration-8` | yes |
| 6 | ↺ shared pattern: **Loved by people who run marketplaces.** (edit in Appearance → Patterns) | – | – | – |
| 7 | Migration questions | `sec` | – | yes |
| 8 | Keep your vendors. Get more from your marketplace. | `cta-band mvx-migration-cta-band` | – | yes |

### MultiVendorX vs Dokan (`multivendorx-vs-dokan`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | MultiVendorX vs Dokan: features, support and price | `phero dk-hero` | `multivendorx-vs-dokan-1` | yes |
| 2 | – | `dk-nav` | – | yes |
| 3 | What matters Dokan MultiVendorX | `sec white dk-s` | – | – |
| 4 | Features compared | `sec dk-s` | – | yes |
| 5 | Support compared | `sec white dk-s` | `multivendorx-vs-dokan-2` | yes |
| 6 | Moving from Dokan? We'll carry everything over, free. | `sec dk-s` | – | yes |
| 7 | What each plan costs | `sec white dk-s` | `multivendorx-vs-dokan-3`, `multivendorx-vs-dokan-4`, `multivendorx-vs-dokan-5` | yes |
| 8 | Why pay for what you can get for free? | `sec dk-s` | – | yes |
| 9 | Which one should you pick? | `sec white dk-s` | `multivendorx-vs-dokan-6`, `multivendorx-vs-dokan-7` | yes |
| 10 | MultiVendorX vs Dokan: questions | `sec` | – | yes |
| 11 | Ready to move from Dokan? | `cta-band mvx-multivendorx-vs-dokan-cta-band` | – | yes |

### MultiVendorX vs WCFM (`multivendorx-vs-wcfm`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | MultiVendorX vs WCFM: features, support and price | `phero dk-hero` | `multivendorx-vs-wcfm-1` | yes |
| 2 | – | `dk-nav` | – | yes |
| 3 | What matters WCFM MultiVendorX | `sec white dk-s` | – | – |
| 4 | Features compared | `sec dk-s` | – | yes |
| 5 | Support compared | `sec white dk-s` | `multivendorx-vs-wcfm-2` | yes |
| 6 | Moving from WCFM? We'll carry everything over, free. | `sec dk-s` | – | yes |
| 7 | Updates and reliability | `sec white dk-s` | – | yes |
| 8 | What you pay for all of it | `sec dk-s` | – | – |
| 9 | Why pay for what you can get for free? | `sec white dk-s` | – | yes |
| 10 | Which one should you pick? | `sec dk-s` | `multivendorx-vs-wcfm-3`, `multivendorx-vs-wcfm-4` | yes |
| 11 | MultiVendorX vs WCFM: questions | `sec white` | – | yes |
| 12 | Ready to move from WCFM? | `cta-band mvx-multivendorx-vs-wcfm-cta-band` | – | yes |

### Niche Marketplace Playbook (`niche-marketplace`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | The Ultimate Niche Marketplace Playbook | `phero np-hero` | `niche-marketplace-1` | yes |
| 2 | From zero to thriving community in 90 days | `sec white` | – | yes |
| 3 | Is 90 days possible? Yes. Here is the plan. | `sec` | – | – |
| 4 | Find | `np-stage` | – | yes |
| 5 | Find your niche | `sec` | – | yes |
| 6 | The 72-Hour Validation Sprint | `sec white` | – | yes |
| 7 | Build | `np-stage` | – | yes |
| 8 | Build your marketplace | `sec` | – | yes |
| 9 | Launch | `np-stage` | – | yes |
| 10 | Get sellers first, then buyers | `sec` | – | yes |
| 11 | Grow | `np-stage` | – | yes |
| 12 | Building a community, not just a platform | `sec` | `niche-marketplace-2` | yes |
| 13 | Metrics that matter (and vanity metrics to ignore) | `sec white` | `niche-marketplace-3` | yes |
| 14 | Frequently asked questions | `sec` | – | yes |
| 15 | Build the marketplace they've been searching for. | `cta-band mvx-niche-marketplace-cta-band` | – | yes |
| 16 | ↺ shared pattern: **Np snav section** (edit in Appearance → Patterns) | – | – | – |

### Pricing (`pricing`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Every feature in every plan. Pick your sites. | `phero center pr-hero` | – | – |
| 2 | What you get with Pro | `sec` | – | – |
| 3 | What Pro adds to Free | `sec white` | – | yes |
| 4 | ↺ shared pattern: **Loved by people who run marketplaces.** (edit in Appearance → Patterns) | – | – | – |
| 5 | Got questions? We've got answers. | `sec` | – | yes |
| 6 | Your marketplace vision deserves nothing less | `cta-band mvx-pricing-cta-band` | – | yes |

### Release Notes (`release-notes`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Release notes | `phero center` | – | yes |
| 2 | Release Notes block (versions come from wordpress.org) | `sec white` | – | yes |
| 3 | Get every update, automatically | `cta-band mvx-release-notes-cta-band` | – | yes |

### Rental Marketplace Playbook (`rental-marketplace`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Got things people would rather rent than buy? Here's the playbook. | `phero np-hero` | `rental-marketplace-1` | yes |
| 2 | Why start a rental marketplace? People own things they rarely use. | `sec white` | `rental-marketplace-2` | yes |
| 3 | Has anyone actually done this? You've probably rented through one. | `sec` | – | yes |
| 4 | How does a rental actually work? Six steps, from listing to deposit ba | `sec` | – | yes |
| 5 | What if something goes wrong? You've planned for it. | `sec white` | – | yes |
| 6 | So what does MultiVendorX do? Everything between the listing and the p | `sec white` | `rental-marketplace-3` | yes |
| 7 | What do you need to start? Less than you think. | `sec` | – | – |
| 8 | Watch the shelf fill up, stage by stage | `sec` | – | yes |
| 9 | Find | `np-stage` | – | yes |
| 10 | What should people rent on your marketplace? The things that cost a lo | `sec` | `rental-marketplace-4` | yes |
| 11 | Is it worth building? A quick test will tell you. | `sec white` | – | yes |
| 12 | Build | `np-stage` | – | yes |
| 13 | What do you really need to build? Trust that the item comes back. | `sec` | – | yes |
| 14 | Launch | `np-stage` | – | yes |
| 15 | Owners or renters first? Owners. Nobody rents from an empty shelf. | `sec` | – | yes |
| 16 | Grow | `np-stage` | – | yes |
| 17 | Where does the money come from? The second rental. | `sec` | `rental-marketplace-5` | yes |
| 18 | Can this actually pay? Do the maths yourself. | `sec white` | `rental-marketplace-6`, `rental-marketplace-7`, `rental-marketplace-8`, `booking-marketplace-13` | yes |
| 19 | What should you track? Idle listings, not likes. | `sec` | – | yes |
| 20 | Renting out things, not time? Then this playbook is for you. | `sec white` | – | yes |
| 21 | ↺ shared pattern: **What if you get stuck? Help is hours away, not days.** (edit in Appearance → Patterns) | – | – | – |
| 22 | Still unsure? Start here. | `sec` | – | yes |
| 23 | Ready for your first rental? Start with the demand test. | `cta-band mvx-rental-marketplace-cta-band` | – | yes |
| 24 | ↺ shared pattern: **Np snav section** (edit in Appearance → Patterns) | – | – | – |

### Subscription Marketplace Playbook (`subscription-marketplace`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Got something people would buy every month? Here's the playbook. | `phero np-hero` | `subscription-marketplace-1` | yes |
| 2 | Why start a subscription marketplace? Customers pay again every month. | `sec white` | `subscription-marketplace-2` | yes |
| 3 | Has anyone actually done this? You probably pay for one already. | `sec` | – | yes |
| 4 | How does a subscription actually work? Six steps, from first plan to n | `sec` | – | yes |
| 5 | What if people stop paying? You've planned for it. | `sec white` | – | yes |
| 6 | So what does MultiVendorX do? Everything between the plan and the payo | `sec white` | `subscription-marketplace-3` | yes |
| 7 | What do you need to start? Less than you think. | `sec` | – | – |
| 8 | Watch the subscriptions stack up, stage by stage | `sec` | – | yes |
| 9 | Find | `np-stage` | – | yes |
| 10 | What should people subscribe to? Things they run out of, or look forwa | `sec` | `subscription-marketplace-4` | yes |
| 11 | Is it worth building? A quick test will tell you. | `sec white` | – | yes |
| 12 | Build | `np-stage` | – | yes |
| 13 | What do you really need to build? Plans that renew on their own. | `sec` | – | yes |
| 14 | Launch | `np-stage` | – | yes |
| 15 | Sellers or subscribers first? Sellers. Nobody subscribes to an empty s | `sec` | – | yes |
| 16 | Grow | `np-stage` | – | yes |
| 17 | Where does the money come from? Subscribers who stay. | `sec` | `subscription-marketplace-5` | yes |
| 18 | Can this actually pay? Do the maths yourself. | `sec white` | `subscription-marketplace-6`, `subscription-marketplace-7`, `subscription-marketplace-8`, `booking-marketplace-13` | yes |
| 19 | What should you track? Who's still subscribed, not likes. | `sec` | – | yes |
| 20 | Selling things people buy every month? Then this playbook is for you. | `sec white` | – | yes |
| 21 | ↺ shared pattern: **What if you get stuck? Help is hours away, not days.** (edit in Appearance → Patterns) | – | – | – |
| 22 | Still unsure? Start here. | `sec` | – | yes |
| 23 | Ready for your first subscriber? Start with the demand test. | `cta-band mvx-subscription-marketplace-cta-band` | – | yes |
| 24 | ↺ shared pattern: **Np snav section** (edit in Appearance → Patterns) | – | – | – |

### Support (`support`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | We're here to help you get unstuck. | `phero sp-hero` | `support-1` | yes |
| 2 | ↺ shared pattern: **Tw trust section** (edit in Appearance → Patterns) | – | – | – |
| 3 | Two ways to get help | `sec white` | – | – |
| 4 | Tell us what's going on | `sec` | – | yes |
| 5 | Other ways to get answers | `sec white` | – | – |
| 6 | Your marketplace vision deserves nothing less | `cta-band mvx-support-cta-band` | – | yes |

### Third Party Themes (`third-party-themes`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Third Party Themes | `phero center` | – | – |
| 2 | ShopMe | `sec mvx-third-party-themes-sec` | `third-party-themes-1`, `third-party-themes-2`, `third-party-themes-3`, `third-party-themes-4`, `third-party-themes-3`, `third-party-themes-1`, `third-party-themes-5`, `third-party-themes-6`, `third-party-themes-1`, `third-party-themes-1`, `third-party-themes-5`, `third-party-themes-5`, `third-party-themes-7`, `third-party-themes-8`, `third-party-themes-8`, `third-party-themes-9`, `third-party-themes-1`, `third-party-themes-5`, `third-party-themes-5`, `third-party-themes-3`, `third-party-themes-8`, `third-party-themes-10`, `third-party-themes-9`, `third-party-themes-9`, `third-party-themes-9`, `third-party-themes-1`, `third-party-themes-10`, `third-party-themes-3`, `third-party-themes-11`, `third-party-themes-9`, `third-party-themes-1`, `third-party-themes-1`, `third-party-themes-2`, `third-party-themes-1`, `third-party-themes-1`, `third-party-themes-1`, `third-party-themes-1`, `third-party-themes-1`, `third-party-themes-1`, `third-party-themes-12`, `third-party-themes-12`, `third-party-themes-8`, `third-party-themes-3`, `third-party-themes-1`, `third-party-themes-1`, `third-party-themes-1`, `third-party-themes-3`, `third-party-themes-2`, `third-party-themes-9`, `third-party-themes-10`, `third-party-themes-1`, `third-party-themes-1`, `third-party-themes-3`, `third-party-themes-1`, `third-party-themes-1`, `third-party-themes-1`, `third-party-themes-1` | yes |
| 3 | Compatible theme questions | `sec wy2-s wy2-tint` | – | yes |
| 4 | Your marketplace vision deserves nothing less | `sec wy2-end` | – | – |

### Why MultiVendorX (`why-multivendorx`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Choosing a marketplace plugin? Ask these five questions. | `phero center wy-hero wy2-hero` | – | yes |
| 2 | ↺ shared pattern: **Tw trust section** (edit in Appearance → Patterns) | – | – | – |
| 3 | Five questions, five straight answers | `sec wy2-s` | `why-multivendorx-1`, `why-multivendorx-2`, `why-multivendorx-3`, `why-multivendorx-4`, `why-multivendorx-5` | yes |
| 4 | Or see it all in one table | `sec wy2-s wy2-tint` | – | yes |
| 5 | – | `dk-nav wy-nav` | – | – |
| 6 | Help in hours , updates every 14 days | `sec wy2-s` | `why-multivendorx-6` | yes |
| 7 | A community that grows 2.5x faster | `sec wy2-s wy2-tint` | `why-multivendorx-7` | yes |
| 8 | Every feature, one fair price | `sec wy2-s` | – | yes |
| 9 | Full control, and 34% faster pages | `sec wy2-s wy2-tint` | `why-multivendorx-8` | yes |
| 10 | We believe in what we do, and we stand by it | `sec wy2-s` | `why-multivendorx-9` | yes |
| 11 | ↺ shared pattern: **Loved by people who run marketplaces.** (edit in Appearance → Patterns) | – | – | – |
| 12 | Questions, answered | `sec wy2-s wy2-tint mvx-why-multivendorx-sec` | – | yes |
| 13 | Your marketplace deserves MultiVendorX | `sec wy2-s wy2-end` | – | – |
