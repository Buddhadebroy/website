# Astra Child

One Astra child theme for every brand website. Pages are Kadence blocks (theme/kadence-code/<site>/).

## Install

1. Install and activate **Kadence Blocks** and **VuloPilot** (SEO, and its FAQ block `vulopilot/faq`); install **Astra** (the parent theme).
   Rank Math and Spectra are not used.
2. Appearance → Themes → Add New → Upload Theme → `astra-child.zip` → Activate.
3. Appearance → Customize → **Website Brand** → choose the brand → Publish.

Only the selected brand's CSS, JS, header and footer load. Every brand's blocks stay available in the editor.
Coming from the earlier *Universal Astra Child* theme: the brand chosen there is kept, and block names, shortcodes
and everything stored in WordPress (mega menus, synced patterns, Astra settings) still work.

## Folders

```
functions.php          loads the files below
style.css              theme header (Version is raised on every build)
inc/brands.php         brand registry (brands/<slug>/brand.json) and the Website Brand selector
inc/links.php          brand.json "links" (optional): links for buttons whose link is "#", replaced addresses, the blog's address
inc/setup.php          theme supports; the selected brand's optional style.css / script.js
inc/class-brand.php    the runtime every brand shares (one Astra_Child_Brand per brand)
inc/kit.php            brand bootstrap, Kadence filters, CSS layers (registered once for all brands)
assets/kit/            shared CSS/JS for converted pages (bridge, editor, header, sprite …)
blocks/register.php    registers every block for every brand (<slug>/icon, <slug>/graphic; one astra-child/release-notes and
                       one astra-child/blog-archive for all, in the block category "Astra Child")
blocks/blog-archive/   Blog Archive block: the blog list (categories, search, featured post, cards, page numbers) in the
                       design of any website; templates/template-<n>.css are the designs (Template 1, 2 …). The theme's blog page and archives use
                       it too (Customize → Website Brand → Blog archive design)
blocks/icon/           Icon block: SVG + icon width/height/colour + background colour/width/height/radius
blocks/release-notes/  Release Notes block: changelog from a Git link, or written in the block itself (the
                       "Pro Release Notes" block); templates/<name>.css are the designs
blocks/graphic/        Graphic block: one of the brand's graphics (graphics/<slug>/)
blocks/features/       Feature List block (<slug>/features): the brand's features from brands/<slug>/features.json,
                       with area menu and filters; [<prefix>_features_count of="all|free|premium|areas"] for page text
brands/<slug>/         brand.json (label, prefix) — generated: assets/ — optional: style.css, script.js (or assets/css/style.css, assets/js/custom.js)
                       (the site's settings are not in the theme: Customize → Website Brand → Import, inc/import.php)
                       optional: functions.php (PHP only for that brand, loaded when it is selected; CatalogX, DualCube,
                       MultiVendorX and VuloPilot use it)
                       optional in brand.json: "standalone": true — the brand is a whole child theme of its own, and its
                       functions.php does everything that theme did (no brand uses this now). None of the shared front
                       end applies to it (blog/docs/forms/WooCommerce design, mega menus, page speed, converted-site
                       runtime, brand style.css loaded by the theme), so its site looks exactly as with its own theme
                       page speed (inc/speed.php), every page of every brand: Kadence block CSS split (first screen in
                       <head>, the rest after </main>), jQuery scripts in the footer, theme scripts deferred, mega menu
                       content sent with the footer, image sizes filled in, first screen shown at once, no emoji script
                       optional in brand.json: "speed": ["home"] — more on those pages only (fonts preloaded, images
                       lazy-loaded, plugin CSS loaded without blocking)
                       blog posts, blog lists and docs pages are shared for every brand, converted or not
                       (templates/, assets/single-post/, assets/betterdocs/): never in a brand folder
                       (a docs category page: assets/betterdocs/category.php, in place of BetterDocs' layouts)
                       a post's body: one common structure for every brand (Kadence headings, Sections, Row
                       Layouts, buttons; core text, lists, tables; the VuloPilot FAQ block) + the b-* classes,
                       styled only by assets/single-post/single-post.css (tools/blog/: Markdown builder, converter)
                       the blog list: set Settings → Reading → Posts page (templates/archive-post.php); its excerpt
                       is the line under the title
graphics/<slug>/<name>/graphic.php   generated graphics (UI mockups, drawings)
popups                 Appearance → Popups, after Mega Menus, for every brand with a prefix (inc/popups.php,
                       assets/kit/popup.css, popup.js, popup-editor.js; post type <prefix>_popup). Built with blocks;
                       "Popup settings" choose the pages, when it opens (about to leave, a button with the popup's
                       link, after seconds) and when it comes back (every visit, after 24 hours, never). A page without
                       popups loads nothing. A brand's own: brand.json "popups" + brands/<slug>/popups/<key>.html,
                       created once; a graphic used there is hand-made and the build keeps it (VuloPilot: the free
                       consultation form)
(no patterns/)         footer, mega menu and shared-section block code is not in the theme: its source is
                       theme/kadence-code/<slug>/patterns/, and it reaches WordPress in <slug>-import.json.gz ("patterns")
```

## Rules

- Kadence block settings first. Add a class only when Kadence has no setting for it; its CSS/JS goes in
  `brands/<slug>/style.css` / `script.js`.
- Code that is the same for every brand lives once, in `inc/`, `assets/kit/` or `blocks/` — never per brand.
- A new brand needs no PHP: the converter writes `brands/<slug>/brand.json` and its generated files.
- Everything WordPress stores keeps the brand's prefix (`<prefix>_mega` post type, `_<prefix>_*` meta,
  `<prefix>_*_done` options), so existing sites keep working.

## Colours, fonts, buttons, patterns (Customizer)

No colour or font is hardcoded in a brand's CSS or block code (`tools/kadence/tokens.ts`, `buttons.ts`):

| What | Where to change it | CSS |
|---|---|---|
| The 9 main colours, and shades of them | Customize → Global → Colors | `var(--ast-global-color-N)`, `color-mix(…)` |
| Other brand colours | Customize → *Brand* colours & fonts | `var(--kit-color-N)` |
| Fonts | Customize → Global → Typography only (Inherit). The theme sets no font-family, not in the `font:` shorthand either (write font-size, font-weight and line-height), and loads no Google Fonts link. Weights 400–800 of the fonts picked there are loaded. | none |
| Primary button (`.btn-primary`, `.btn-p` …) | Customize → Global → Buttons | `var(--kit-btn-bg)`, `--kit-btn-color`, `--kit-btn-radius` … |

The import file's `tokens` and `buttons` hold the site's own values (the defaults). The button values are
written into Astra's button settings once (`<prefix>_buttons_done`). Every other button style is a class rule written
once in the site CSS (`.btn-ghost`, `.btn-o` …): button blocks carry only the class.

Sections with the same design on several pages (a pricing table on the home and pricing pages, the band before the
footer) are one synced pattern, "*Brand*: *title*", with the first page's text: edit it once in Appearance → Patterns.
With `theme.shareSections: { parts }` in `site.config.ts` (DualCube) only sections that are the same down to their
questions, links and pictures are shared, and the listed parts inside a section (a logo strip, price cards …).
