# VuloForm website (static HTML, CSS, vanilla JS)

Open `index.html` in a browser. No server or build step is needed to view it.

## What's here
- `index.html` Home page: hero, ready-made forms marquee, the builder, smart forms (logic), features, a compare teaser, embed-anywhere, privacy & ownership, FAQ
- `compare.html` Feature-by-feature and cost comparison against seven WordPress form plugins, plus links to every head-to-head page
- `vuloform-vs-*.html` One page per competitor (Contact Form 7, WPForms, Gravity Forms, Ninja Forms, Formidable Forms, Fluent Forms, Forminator): choose-this-if, a two-column feature table, sections, price box, FAQ
- `blog.html` Blog listing with category filter, ported from `data/posts.json`
- `best-free-wordpress-form-plugins.html` One full sample post with a sticky table of contents, ported from `data/posts.json`
- `assets/css/vuloform.css` all styles (its own design system: Nunito font, navy/mint/sky/peach/butter/lilac soft palette, pill buttons, rounded 24px cards)
- `assets/js/vuloform.js` vanilla JS: mobile drawer, fade-up on scroll, FAQ/compare-tab accordions, blog category filter

## Editing
Edit `src/` (header, footer, icon sprite, `pages/*.html`) and rebuild from the repo root:

    docker compose run --rm builder site vuloform            # all pages
    docker compose run --rm builder site vuloform compare    # one page
    docker compose run --rm builder theme vuloform            # theme zip + Kadence code (child-themes/vuloform/)

Icons are written as `{i:name}` and become inline SVG (names in `src/icons.html`).
CSS and JS links get `?v=<hash>` so browsers load the new files after every change.

## Notes
- Ported from the older hand-made `vuloform-astra-child` WordPress theme (PHP patterns + `.py`/`.mjs` build scripts), which is not part of this builder pipeline. Real copy, comparison data and blog posts came from that theme's `inc/content-data.php`, `data/compare.json` and `data/posts.json`.
- The old theme's "Canvas" page template was a blank full-width shell with no real content (just header + footer + whatever you build in the editor) — it had nothing to port, so it was skipped.
- The compare feature table only lists VuloForm plus the competitor shown; `compare.html` carries the full 8-plugin table.
- The "Download VuloForm" and "Get it free" buttons are `#` placeholders, matching this repo's convention for pages/links not built yet.
- Graphics (the form-card mockup, the builder app pane, the logic demos, the code window) are small HTML/CSS mockups, not real app screenshots. Nothing loops; cards fade up once on scroll.

## Build settings
`site.config.ts` holds the page list (file, title, description, active menu item), the page layout and the theme settings
(slug, prefix, version). `theme/` holds files added to the child theme for this site only (`screenshot.jpg`, carried over from the old theme).
