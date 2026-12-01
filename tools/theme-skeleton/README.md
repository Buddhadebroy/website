# {{name}} {{version}}

Built by the converter (`tools/`) from the `websites/{{site}}/` HTML site. **Do not edit this theme by hand**: change
the HTML site and ask Claude for a new zip. Every site's theme has this same structure.

The theme holds only the design: CSS, JS, fonts, images and icons of the HTML site. The page content is Kadence block
code, delivered next to this zip in `kadence/<page>.html` (see `GUIDE.md` there).

## Install
1. Install and activate **Astra** (parent) and **Kadence Blocks**.
2. Appearance → Themes → Add New → Upload Theme → this zip → Activate.
3. Follow `GUIDE.md` (next to this zip): paste each page's Kadence code. The header, menu, mega menus and footer are set up on activation.

## Files
| File | What it does |
|---|---|
| `functions.php` | Loads every file in `inc/` |
| `inc/assets.php` | Loads each page's CSS and JS (from `data/pages.json`), the icon sprite and the body classes |
| `inc/kadence.php` | Adds the elements' data-/aria- attributes (`kitAttrs`) to the blocks Kadence prints, and the real inline SVG icons |
| `inc/header.php` | Sets up Astra's header (Customizer values from `data/header/astra.json`, logo), the "{{site_name}} Menu" (Appearance → Menus), the Mega Menu posts (Appearance → Mega Menus) and the footer pattern; prints a menu item's mega menu |
| `inc/layout.php` | Uses the "{{site_name}} Footer" synced pattern, full-width kit pages |
| `inc/graphics.php` | Registers the "{{site_name}} Graphic" block and renders a graphic by name |
| `inc/shortcodes.php` | `[{{prefix}}_icon name]`, `[{{prefix}}_year]` |
| `inc/helpers.php` | Data files, page key, icon helper |
| `data/pages.json` | CSS, JS, `<head>` tags, body classes and menu item for every page |
| `data/theme.json` | Theme settings (pattern names, prefix) |
| `graphic/parts/<name>.php` | One PHP file per graphic; its first doc-comment line is its label in the block's picker |
| `graphic/block/` | The single `{{site}}/graphic` block: `block.json`, `index.js` (sidebar picker), `render.php` |
| `assets/` | The HTML site's assets, unchanged; `assets/img/icons.svg` is the icon sprite |
| `assets/kit/` | Theme glue: `bridge.css` (Astra fixes), `editor.css`, `editor.js`, `header.css` / `header.js` (mega menus in Astra's menu), `header-site.css` (the site's header CSS on Astra's markup) |
| `style.css` | Theme header and **your own CSS** (loads last) |
