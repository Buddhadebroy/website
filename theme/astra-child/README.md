# Astra Child

One Astra child theme for every brand website. Pages are Kadence blocks (theme/kadence-code/<site>/).

## Install

1. Install and activate **Kadence Blocks**; install **Astra** (the parent theme).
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
inc/setup.php          theme supports; the selected brand's optional style.css / script.js
inc/class-brand.php    the runtime every brand shares (one Astra_Child_Brand per brand)
inc/kit.php            brand bootstrap, Kadence filters, CSS layers (registered once for all brands)
assets/kit/            shared CSS/JS for converted pages (bridge, editor, header, sprite …)
blocks/register.php    registers every block for every brand (<slug>/icon, <slug>/graphic)
blocks/icon/           Icon block: SVG + icon width/height/colour + background colour/width/height/radius
blocks/graphic/        Graphic block: one of the brand's graphics (graphics/<slug>/)
brands/<slug>/         brand.json (label, prefix) — generated: assets/, data/ — optional: style.css, script.js
graphics/<slug>/<name>/graphic.php   generated graphics (UI mockups, drawings)
patterns/<slug>/       generated block code: footer, mega menus, shared sections
```

## Rules

- Kadence block settings first. Add a class only when Kadence has no setting for it; its CSS/JS goes in
  `brands/<slug>/style.css` / `script.js`.
- Code that is the same for every brand lives once, in `inc/`, `assets/kit/` or `blocks/` — never per brand.
- A new brand needs no PHP: the converter writes `brands/<slug>/brand.json` and its generated files.
- Everything WordPress stores keeps the brand's prefix (`<prefix>_mega` post type, `_<prefix>_*` meta,
  `<prefix>_*_done` options), so existing sites keep working.
