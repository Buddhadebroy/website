# Websites

Static websites (published with GitHub Pages), each turned into a WordPress site on request: an Astra child theme zip
plus Kadence block code for every page. **Every site's theme has the same structure.**

| Folder | Site | Live |
| --- | --- | --- |
| `websites/multivendorx/` | MultiVendorX | https://buddhadebroy.github.io/website/multivendorx/ |
| `websites/catalogx/` | CatalogX | https://buddhadebroy.github.io/website/catalogx/ |
| `websites/notifima/` | Notifima | https://buddhadebroy.github.io/website/notifima/ |
| `websites/vuloform/` | VuloForm | https://buddhadebroy.github.io/website/vuloform/ |
| `websites/purnendudash/` | Purnendu Dash (static Next.js build, no theme) | https://buddhadebroy.github.io/website/purnendudash/ |
| `websites/vulolabs/` | VuloLabs (static Next.js build, no theme) | https://buddhadebroy.github.io/website/vulolabs/ |

## How it works

1. **Make the website with Claude.** The HTML site lives in `websites/<site>/`.
2. **When it's finished, ask Claude:** "give me the zip for multivendorx" (or "convert theme multivendorx").
3. **Claude hands over `delivery/<site>/`:**

```
delivery/multivendorx/
├── multivendorx-astra-child-2.1.0.zip   ← the theme: upload in Appearance → Themes
├── kadence/
│   ├── home.html                        ← Kadence code: paste into the page's Code editor
│   ├── pricing.html
│   └── …
└── GUIDE.md                             ← install steps; every page's sections in order,
                                           which section has a graphic, what animates
```

There are no commands to run. Claude runs the converter (`tools/`) itself.

### Graphic block or Kadence blocks?

Each part of a page becomes one of two things:

- **Kadence blocks:** headings, text, buttons, images, cards, columns. Everything you edit in the block editor.
- **Graphic block** (one "*Site* Graphic" block): UI mockups, animated illustrations, charts, demo windows. They are
  too detailed to edit as blocks, so they stay as the site's own HTML and you pick them from a list in the block
  sidebar.

The decision is made while the website is built: a part marked `data-graphic` becomes a graphic block; everything else
becomes Kadence blocks. Older sites also list graphic classes in `site.config.ts` (`graphics: [...]`).
`GUIDE.md` shows, for every section, which graphics it holds. They are already inside the Kadence code, so nothing is
added by hand.

## Layout

```
website/
├── websites/                  the HTML sites (GitHub Pages publishes this folder)
│   ├── index.html             links to every site
│   └── <site>/
│       ├── *.html             built pages
│       ├── src/               header.html, footer.html, icons.html, pages/, parts/
│       ├── assets/            css/, js/, fonts/, img/
│       ├── site.config.ts     pages, graphics and theme settings (name, slug, prefix, version)
│       └── theme/             files only this site's theme adds (screenshot.png …), optional
├── tools/                     the converter, run by Claude only
│   ├── theme-skeleton/        THE theme structure, the same for every site ({{tokens}} filled per site)
│   ├── theme/                 skeleton + site assets → zip
│   ├── kadence/               HTML → Kadence blocks, Astra header, mega menus
│   ├── graphics/              graphic blocks
│   ├── site/                  builds websites/<site>/*.html from src/
│   ├── dev/                   local WordPress for checking (http://localhost:8088, admin / admin)
│   ├── guide.ts               writes GUIDE.md
│   └── cli.ts
├── delivery/<site>/           what you get (not in git; .build/ inside is internal)
├── CompanyAssets/             brand logos, images and colour/font notes
└── archive/                   older hand-made themes
```

## The theme (same for every site)

```
<site>-astra-child/
├── style.css · functions.php · README.md
├── inc/            assets.php  header.php  layout.php  kadence.php  graphics.php  shortcodes.php  helpers.php
├── data/           pages.json  theme.json  scripts.json  svgs.json  header/ (menu, mega menus, Astra settings, footer)
├── assets/         the site's css/ js/ fonts/ img/, and kit/ (theme glue: bridge, editor, header)
└── graphic/        block/ (the Graphic block) and parts/<name>.php (one file per graphic)
```

On activation the theme sets up the Astra header (Customize → Header Builder), the menu (Appearance → Menus), the mega
menus (Appearance → Mega Menus, edited with Kadence) and the footer.
