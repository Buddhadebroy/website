# The Grey Parrots: install guide

Built 2026-12-08 14:36 UTC. The page code is in this folder (`theme/kadence-code/thegreyparrots/`):

| What | File |
|---|---|
| Theme zip (shared by every brand) | `theme/astra-child.zip` |
| Mega menu code | `mega-menus/<name>.html` |
| **Import file: settings + every page** | `thegreyparrots-import.json.gz` |
| Page code, one file per page (the import already has it) | `<page>.html` |
| Images for the Media Library (1) | `images/` |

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
| 1 | **Industries** | `mega-menus/industries.html` |

## 6. Menu
1. Appearance → Menus → **create a new menu** → name: **The Grey Parrots Menu** → Create Menu.
2. Add the items below as **Custom Links** (URL + Link Text), in this order. Drag sub items under their parent (slightly to the right).
3. Items with a mega menu: open the item (click its arrow) → **Mega menu** → choose it. Their URL is `#`.
4. Menu Settings → Display location: tick **Primary Menu** and **Mobile Menu** → **Save Menu**.

| # | Link Text | URL | Sub item of | Mega menu |
|---|---|---|---|---|
| 1 | **How we work** | `./#how` | – | – |
| 2 | **Industries** | `#` | – | Industries |
| 3 | Integration and Automation | `/integration-and-automation/` | Industries | – |
| 4 | eCommerce Services | `/ecommerce-service/` | Industries | – |
| 5 | Social Media | `/social-media/` | Industries | – |
| 6 | Fractional CMO | `/fractional-cmo-services/` | Industries | – |
| 7 | Website Design &amp; Development | `/website-design-development/` | Industries | – |
| 8 | Digital Growth | `/digital-growth/` | Industries | – |
| 9 | Performance Marketing | `/performance-marketing/` | Industries | – |
| 10 | Care &amp; Growth | `/care-growth/` | Industries | – |
| 11 | Let’s Work Together | `https://thegreyparrots.com/contact-us/` | Industries | – |
| 12 | **Work** | `/works/` | – | – |
| 13 | **Blog** | `/blogs/` | – | – |
| 14 | **About** | `/about-us/` | – | – |

On a computer a mega menu item opens its panel; on phones it opens its sub items, which is why they are in the menu too.

## 7. Blog posts
Blog posts are not pages: the theme gives every post the blog post design (hero with category, date, reading time and author; a table of contents made from the post's H2 headings; related posts; the **The Grey Parrots: Blog post end** pattern). Its CSS is the brand's `css/single.css`, its JS `js/single.js`, loaded only on blog posts.

For each row: Posts → Add New → **title** → ⋮ menu → **Code editor** → paste the file (the article only) → set the **category**, an **excerpt** (shown under the title) and a featured image (shown in related posts) → **Publish**.

| Post | Category | Code |
|---|---|---|
| Everyone told you to “be on social media.” Nobody told you which one actually works for you. | Social media | `posts/blog-perfect-social-media-channel.html` |

## 8. Forms (VuloForm)
Every form is a **VuloForm** form: no other form plugin and no form CSS of the website. The form's box and text are Kadence blocks; its fields are one **VuloForm** block. Install and activate the VuloForm plugin, build each form in VuloForm (fields as on the website), then select the VuloForm block → sidebar → choose the form. The form design is the theme's `assets/vuloform/vuloform.css`, section **thegreyparrots** (loaded only when VuloForm is active; it will move into the VuloForm plugin as its form design templates).

| Where | VuloForm blocks |
|---|---|
| The Grey Parrots | 1 |
| About Us | 1 |
| Blog | 1 |
| Book a Free Strategy Call | 1 |
| Website Care & Growth Plans | 1 |
| Digital Growth | 1 |
| eCommerce Store Design & Development | 1 |
| Fractional CMO Services | 1 |
| Integration & Automation Services | 1 |
| Performance Marketing | 1 |
| Social Media Marketing & Management | 1 |
| Website Design & Development | 1 |
| Our Work | 1 |
| Footer | 1 |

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
| 5 | Website Care & Growth Plans | `care-growth` | `care-growth.html` | 4 | 1 |
| 6 | Digital Growth | `digital-growth` | `digital-growth.html` | 4 | 1 |
| 7 | eCommerce Store Design & Development | `ecommerce-service` | `ecommerce-service.html` | 4 | 1 |
| 8 | Fractional CMO Services | `fractional-cmo-services` | `fractional-cmo-services.html` | 4 | 1 |
| 9 | Integration & Automation Services | `integration-and-automation` | `integration-and-automation.html` | 4 | 1 |
| 10 | Performance Marketing | `performance-marketing` | `performance-marketing.html` | 4 | 1 |
| 11 | Social Media Marketing & Management | `social-media` | `social-media.html` | 4 | 1 |
| 12 | Terms and Conditions | `terms-conditions` | `terms-conditions.html` | 3 | 0 |
| 13 | Website Design & Development | `website-design-development` | `website-design-development.html` | 4 | 1 |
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
| 7 | Stop the leaks. Own your market. | `final` | `home-9` | yes |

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
| 3 | Enough reading. Let’s fix it. | `final` | – | yes |

### Book a Free Strategy Call (`book-strategy-call`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Let’s talk about what’s achievable. | `v3` | – | yes |
| 2 | What clients say. | `ind` | – | yes |

### Website Care & Growth Plans (`care-growth`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Launch day isn’t the finish line. It’s day one. | `v3` | `care-growth-1` | yes |
| 2 | What clients say. | `ind` | – | yes |
| 3 | Questions, answered. | – | – | – |
| 4 | Keep it safe. Keep it growing. | `final` | – | yes |

### Digital Growth (`digital-growth`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Get found. Get chosen. | `v3` | `digital-growth-1` | yes |
| 2 | What clients say. | `ind` | – | yes |
| 3 | Questions, answered. | – | – | – |
| 4 | Stop hiding. Start ranking. | `final` | – | yes |

### eCommerce Store Design & Development (`ecommerce-service`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Make it ridiculously easy to buy from you. | `v3` | `ecommerce-service-1` | yes |
| 2 | What clients say. | `ind` | – | yes |
| 3 | Questions, answered. | – | – | – |
| 4 | Fewer steps. More sales. | `final` | – | yes |

### Fractional CMO Services (`fractional-cmo-services`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Not another agency. One owner for growth. | `v3` | `fractional-cmo-services-1` | yes |
| 2 | What clients say. | `ind` | – | yes |
| 3 | Questions, answered. | – | – | – |
| 4 | Stop guessing. Start growing. | `final` | – | yes |

### Integration & Automation Services (`integration-and-automation`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Stop doing the same work twice. Let your systems talk. | `v3` | `integration-and-automation-1` | yes |
| 2 | What clients say. | `ind` | – | yes |
| 3 | Questions, answered. | – | – | – |
| 4 | Less busywork. More business. | `final` | – | yes |

### Performance Marketing (`performance-marketing`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Stop paying for clicks. Pay for customers. | `v3` | `performance-marketing-1` | yes |
| 2 | What clients say. | `ind` | – | yes |
| 3 | Questions, answered. | – | – | – |
| 4 | Less waste. More customers. | `final` | – | yes |

### Social Media Marketing & Management (`social-media`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Stop hoping. Be unmissable. | `v3` | `social-media-1` | yes |
| 2 | What clients say. | `ind` | – | yes |
| 3 | Questions, answered. | – | – | – |
| 4 | Stop posting. Start being heard. | `final` | – | yes |

### Terms and Conditions (`terms-conditions`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Terms & conditions. | `hero tc-hero` | – | yes |
| 2 | At a glance | `tc-glance` | – | – |
| 3 | A–Z Definitions | `tc-main` | – | – |

### Website Design & Development (`website-design-development`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Make your website your best salesperson. | `v3` | `website-design-development-1` | yes |
| 2 | What clients say. | `ind` | – | yes |
| 3 | Questions, answered. | – | – | – |
| 4 | Look better. Sell more. | `final` | – | yes |

### Our Work (`works`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Real work for real businesses. | `hero` | `work-1` | yes |
| 2 | Real websites. Measured results. | `paper` | – | – |
| 3 | Social media work. Made to stop the scroll. | – | – | – |
| 4 | What to expect. Every project. | `paper` | – | – |
| 5 | You’re next. Let’s build it. | `final` | – | yes |
