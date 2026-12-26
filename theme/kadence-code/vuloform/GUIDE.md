# VuloForm: install guide

Built 2026-12-07 12:35 UTC. The page code is in this folder (`theme/kadence-code/vuloform/`):

| What | File |
|---|---|
| Theme zip (shared by every brand) | `theme/astra-child.zip` |
| **Import file: settings + every page** | `vuloform-import.json.gz` |
| Page code, one file per page (the import already has it) | `<page>.html` |
| Images for the Media Library (24) | `images/` |

Do the steps in this order.

## 1. Upload the images
The theme holds no images. Media → **Add New** → drag in every file of `images/` (24 files) and keep their names. The page code links to them by name, and the theme finds them wherever WordPress stores them. Do this first, so the pages show their images as soon as you paste them.

SVG files upload only for administrators (the theme allows them for you).

## 2. Upload the theme
1. Plugins → Add New: install and activate **Kadence Blocks**.
2. Appearance → Themes → Add New: install **Astra** (the parent theme, do not activate it).
3. Appearance → Themes → Add New → Upload Theme → `astra-child.zip` → Install → **Activate** (if **Astra Child** is already installed, choose **Replace current with uploaded**; the brand chosen in the older *Universal Astra Child* theme is kept).
4. Appearance → Customize → **Website Brand** → **VuloForm** → Publish. Only VuloForm's CSS/JS, header and footer load; the VuloForm Graphic and Icon blocks are available for every brand.


## 3. Import the website
Appearance → **Customize** → **Website Brand** → **Import website settings** → choose `vuloform-import.json.gz` → **Import**. The Customizer reloads with VuloForm selected. The theme holds no website settings: this file brings them (which CSS and JS each page loads, header, menu, mega menus, colours, fonts, buttons, drawings, shared sections), and the header, menu, mega menus, footer and shared sections are created on that reload. Tick **Also create or update the pages** to create every page with its Kadence code too (pages with the same slug are replaced; otherwise paste the page files as below). Import again after every update.

The mega menu and menu steps below are only needed if you build them by hand instead.

The import fills in the header for you: logo, top bar, buttons, colours and heights (Appearance → Customize → Header Builder), and creates the footer. Change them there any time.

**Fonts** come from Appearance → Customize → Global → **Typography** (body font and heading font). The theme sets them to the site's fonts once; Astra loads them and serves them from your own site. Change the font there and every page follows. The theme holds no font files.

It also creates **1 shared sections** as synced patterns: sections that are the same on several pages. Edit one in Appearance → **Patterns** and every page that uses it changes. The page code already uses them, so there is nothing to paste for these.

| Pattern | Used on |
|---|---|
| **VuloForm: Blog post end** | how-to-generate-more-leads-through-wordpress |

## 4. Settings
1. Settings → Permalinks → **Post name** → Save Changes.

## 5. Menu
1. Appearance → Menus → **create a new menu** → name: **VuloForm Menu** → Create Menu.
2. Add the items below as **Custom Links** (URL + Link Text), in this order. Drag sub items under their parent (slightly to the right).
3. Menu Settings → Display location: tick **Primary Menu** and **Mobile Menu** → **Save Menu**.

| # | Link Text | URL | Sub item of | Mega menu |
|---|---|---|---|---|
| 1 | **Builder** | `/#builder` | – | – |
| 2 | **Logic** | `/#logic` | – | – |
| 3 | **Features** | `/#features` | – | – |
| 4 | **Compare** | `/compare/` | – | – |
| 5 | **Blog** | `/blog/` | – | – |
| 6 | **FAQ** | `/#faq` | – | – |


## 6. Blog posts
Blog posts are not pages: the theme gives every post the blog post design (hero with category, date, reading time and author; a table of contents made from the post's H2 headings; related posts; the **VuloForm: Blog post end** pattern). Its CSS is the brand's `css/single.css`, its JS `js/single.js`, loaded only on blog posts.

For each row: Posts → Add New → **title** → ⋮ menu → **Code editor** → paste the file (the article only) → set the **category**, an **excerpt** (shown under the title) and a featured image (shown in related posts) → **Publish**.

| Post | Category | Code |
|---|---|---|
| Compare | WordPress Forms | `posts/blog-compare.html` |
| Building Better Forms in WordPress | WordPress Forms | `posts/building-better-forms-in-wordpress.html` |
| Form Design Best Practices: How to Create Better WordPress Forms With Great UX | Form Design & UX | `posts/how-to-create-better-wordpress-forms-with-great-ux.html` |
| The Complete Guide to WordPress Form Builders: How to Create, Customize, and Manage Better Forms | WordPress Form Building | `posts/how-to-create-customize-and-manage-better-forms.html` |
| How to Generate More Leads Through WordPress: Turn Your Website into a Lead Magnet with VuloForm | Lead Generation & Conversion | `posts/how-to-generate-more-leads-through-wordpress.html` |

## 7. Forms (VuloForm)
Every form is a **VuloForm** form: no other form plugin and no form CSS of the website. The form's box and text are Kadence blocks; its fields are one **VuloForm** block. Install and activate the VuloForm plugin, build each form in VuloForm (fields as on the website), then select the VuloForm block → sidebar → choose the form. The form design is the theme's `assets/vuloform/vuloform.css`, section **vuloform** (loaded only when VuloForm is active; it will move into the VuloForm plugin as its form design templates).

| Where | VuloForm blocks |
|---|---|
| Contact Us | 1 |

## 8. Pages, one by one
For each row: Pages → Add New → **title** and **slug** from the table (slug: Page settings → URL) → ⋮ menu → **Code editor** → paste the whole file → **Exit code editor** → **Publish**.

**Graphics and animations are already inside the code.** Each graphic is a *VuloForm Graphic* block in its section, and the animations come from the theme's CSS and JS, so there is nothing to add by hand. The section lists at the end only show where each one is.

When the pages are in: Settings → Reading → *Your homepage displays*: **A static page** → Homepage: **VuloForm** → Save.

| # | Page title | Slug | File | Sections | Graphics |
|---|---|---|---|---|---|
| 1 | VuloForm | `home` (home) | `home.html` | 11 | 13 |
| 2 | WordPress Forms Guide | `blog` | `blog.html` | 3 | 0 |
| 3 | VuloForm vs Contact Form 7 | `compare-contact-form-7` | `compare-contact-form-7.html` | 2 | 2 |
| 4 | VuloForm vs Fluent Forms | `compare-fluent-forms` | `compare-fluent-forms.html` | 2 | 2 |
| 5 | VuloForm vs Formidable Forms | `compare-formidable-forms` | `compare-formidable-forms.html` | 2 | 2 |
| 6 | VuloForm vs Forminator | `compare-forminator` | `compare-forminator.html` | 2 | 2 |
| 7 | VuloForm vs Gravity Forms | `compare-gravity-forms` | `compare-gravity-forms.html` | 2 | 2 |
| 8 | VuloForm vs Ninja Forms | `compare-ninja-forms` | `compare-ninja-forms.html` | 2 | 2 |
| 9 | VuloForm vs WPForms | `compare-wpforms` | `compare-wpforms.html` | 2 | 2 |
| 10 | Best WordPress Form Plugins Compared | `compare` | `compare.html` | 4 | 3 |
| 11 | Contact Us | `contact-us` | `contact-us.html` | 3 | 0 |

## 9. Sections of every page (for reference)
In the order they appear. *Graphic* = the graphic block in that section (pick another one in its block sidebar). *Animated* = moves on its own or when scrolled into view.

### VuloForm (`home`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Every form your website needs. One simple builder. | `kb-row-layout-id6_df97ed-4f  vf-k vf-k-hero vf-blobs-hero vf-cols-hero vf-tilt-area` | `home-1` | – |
| 2 | Start from ten ready-made forms — or a blank page 💬 Contact | `kb-row-layout-id6_92b6ca-53  vf-k vf-k-full vf-k-templates` | – | – |
| 3 | Three panes. Zero guesswork. | `kb-row-layout-id6_8cfc60-f1  vf-k vf-sticky-steps vf-cols-40` | `home-2` | – |
| 4 | Forms that think before they ask. | `kb-row-layout-id6_277892-7c  vf-k vf-blobs-logic` | `home-3`, `home-4` | – |
| 5 | Built-in, not bolted on. | `kb-row-layout-id6_6ec844-d0  vf-k vf-blobs-features` | `home-5`, `home-6`, `home-7`, `home-8`, `home-9` | – |
| 6 | The features others charge for, free. | `kb-row-layout-id6_aacbcd-ab  vf-k vf-blobs-compare` | `home-10`, `home-11`, `home-12` | – |
| 7 | One form. Every place you need it. | `kb-row-layout-id6_68e60e-3c  vf-k vf-tabs vf-tabs-blur vf-cols-2` | `home-13` | – |
| 8 | Everything stays on your site. | `kb-row-layout-id6_cb4786-22  vf-k vf-k-privacy vf-fx-root` | – | – |
| 9 | Good questions. | `kb-row-layout-id6_da2656-61  vf-k vf-k-top vf-cols-40` | – | – |
| 10 | Your next form is two minutes away. | `kb-row-layout-id6_4ac89d-e4  vf-k vf-k-cta` | – | – |
| 11 | – | `wp-block-paragraph` | – | – |

### WordPress Forms Guide (`blog`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | WordPress forms, explained. | `kb-row-layout-id27_b8aa60-3d  vf-k` | – | – |
| 2 | – | `kb-row-layout-id27_0d4477-58  vf-k` | – | – |
| 3 | Try VuloForm free | `kb-row-layout-id27_d37ca8-5d  vf-k vf-k-getit` | – | – |

### VuloForm vs Contact Form 7 (`compare-contact-form-7`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloForm vs Contact Form 7 | `kb-row-layout-id7_c930e9-48  vf-k` | `compare-contact-form-7-1`, `home-11` | – |
| 2 | Ready to try VuloForm instead of Contact Form 7? | `kb-row-layout-id7_dca2a6-ff  vf-k vf-k-getit` | – | – |

### VuloForm vs Fluent Forms (`compare-fluent-forms`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloForm vs Fluent Forms | `kb-row-layout-id7_79868d-80  vf-k` | `compare-fluent-forms-1`, `home-11` | – |
| 2 | Ready to try VuloForm instead of Fluent Forms? | `kb-row-layout-id7_00a2bc-5d  vf-k vf-k-getit` | – | – |

### VuloForm vs Formidable Forms (`compare-formidable-forms`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloForm vs Formidable Forms | `kb-row-layout-id7_26ecbf-fd  vf-k` | `compare-formidable-forms-1`, `home-11` | – |
| 2 | Ready to try VuloForm instead of Formidable Forms? | `kb-row-layout-id7_627cbf-e5  vf-k vf-k-getit` | – | – |

### VuloForm vs Forminator (`compare-forminator`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloForm vs Forminator | `kb-row-layout-id7_730ae2-71  vf-k` | `compare-forminator-1`, `home-11` | – |
| 2 | Ready to try VuloForm instead of Forminator? | `kb-row-layout-id7_c6aaad-90  vf-k vf-k-getit` | – | – |

### VuloForm vs Gravity Forms (`compare-gravity-forms`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloForm vs Gravity Forms | `kb-row-layout-id7_f14861-74  vf-k` | `compare-gravity-forms-1`, `home-11` | – |
| 2 | Ready to try VuloForm instead of Gravity Forms? | `kb-row-layout-id7_014c58-2e  vf-k vf-k-getit` | – | – |

### VuloForm vs Ninja Forms (`compare-ninja-forms`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloForm vs Ninja Forms | `kb-row-layout-id7_4b4aea-3e  vf-k` | `compare-ninja-forms-1`, `home-11` | – |
| 2 | Ready to try VuloForm instead of Ninja Forms? | `kb-row-layout-id7_0bd048-db  vf-k vf-k-getit` | – | – |

### VuloForm vs WPForms (`compare-wpforms`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloForm vs WPForms | `kb-row-layout-id7_2d15d2-38  vf-k` | `compare-wpforms-1`, `home-11` | – |
| 2 | Ready to try VuloForm instead of WPForms? | `kb-row-layout-id7_658266-83  vf-k vf-k-getit` | – | – |

### Best WordPress Form Plugins Compared (`compare`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | VuloForm vs the other WordPress form plugins | `kb-row-layout-id12_4c4658-b4  vf-k` | – | – |
| 2 | Feature by feature | `kb-row-layout-id12_02a71e-13  vf-k` | `home-10`, `home-11` | – |
| 3 | Pick a head-to-head | `kb-row-layout-id12_e9c48a-c7  vf-k` | `home-12` | – |
| 4 | Try VuloForm free | `kb-row-layout-id12_b2156a-14  vf-k vf-k-getit` | – | – |

### Contact Us (`contact-us`)

| # | Section | Class | Graphics | Animated |
|---|---|---|---|---|
| 1 | Let s talk forms. | `kb-row-layout-id227_7f3b98-e8 alignnone kt-row-has-bg vf-contact` | – | – |
| 2 | Send us a message | `kb-row-layout-id227_a8da8b-6a alignnone kt-row-has-bg vf-contact` | – | – |
| 3 | Quick answers. | `kb-row-layout-id227_e5eec7-8e alignnone kt-row-has-bg vf-contact` | – | – |
