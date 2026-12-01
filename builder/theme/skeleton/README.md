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
| `inc/kadence.php` | Prints the original HTML for the kit's Kadence blocks (`kitTag`, `kitAttrs`) |
| `inc/layout.php` | Uses the "{{site_name}} Header" / "{{site_name}} Footer" synced patterns, full-width kit pages |
| `inc/graphics.php` | Registers the graphic blocks in `blocks/` and renders them from their templates |
| `inc/shortcodes.php` | `[{{prefix}}_icon name]`, `[{{prefix}}_year]` |
| `inc/helpers.php` | Data files, page key, icon helper |
| `data/pages.json` | CSS, JS, `<head>` tags, body classes and menu item for every page |
| `data/theme.json` | Theme settings (pattern names, prefix) |
| `data/graphics.json` | Graphic blocks and their fields, for the editor |
| `blocks/<name>/` | One graphic block: `block.json` (texts and colours as attributes) + `template.html` |
| `assets/` | The HTML site's assets, unchanged; `assets/img/icons.svg` is the icon sprite |
| `assets/kit/` | Theme glue: `bridge.css` (Astra fixes), `editor.css`, `editor.js`, `graphics.js` (graphic block sidebar) |
| `style.css` | Theme header and **your own CSS** (loads last) |
