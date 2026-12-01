# {{name}} {{version}}

Built by `kit/theme` from the `{{site}}/` HTML site. **Do not edit this theme by hand**: change the HTML site and run
`docker compose run --rm kit theme {{site}}` again.

The theme holds only the design: CSS, JS, fonts, images and icons of the HTML site. The page content is Kadence block
code in `dist/{{site}}/kadence/` (see the README there).

## Install
1. Install and activate **Astra** (parent) and **Kadence Blocks**.
2. Appearance → Themes → Add New → Upload Theme → this zip → Activate.
3. Follow `dist/{{site}}/kadence/README.md`: header and footer patterns, then the pages.

## Files
| File | What it does |
|---|---|
| `functions.php` | Loads every file in `inc/` |
| `inc/assets.php` | Loads each page's CSS and JS (from `data/pages.json`), the icon sprite and the body classes |
| `inc/kadence.php` | Adds the elements' data-/aria- attributes (`kitAttrs`) to the blocks Kadence prints, and the real inline SVG icons |
| `inc/layout.php` | Uses the "{{site_name}} Header" / "{{site_name}} Footer" synced patterns, full-width kit pages |
| `inc/graphics.php` | Registers the "{{site_name}} Graphic" block and renders a graphic by name |
| `inc/shortcodes.php` | `[{{prefix}}_icon name]`, `[{{prefix}}_year]` |
| `inc/helpers.php` | Data files, page key, icon helper |
| `data/pages.json` | CSS, JS, `<head>` tags, body classes and menu item for every page |
| `data/theme.json` | Theme settings (pattern names, prefix) |
| `graphic/parts/<name>.php` | One PHP file per graphic; its first doc-comment line is its label in the block's picker |
| `graphic/block/` | The single `{{site}}/graphic` block: `block.json`, `index.js` (sidebar picker), `render.php` |
| `assets/` | The HTML site's assets, unchanged; `assets/img/icons.svg` is the icon sprite |
| `assets/kit/` | Theme glue: `bridge.css` (Astra fixes), `editor.css`, `editor.js` |
| `style.css` | Theme header and **your own CSS** (loads last) |
