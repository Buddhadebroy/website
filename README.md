# Websites

Static sites published with GitHub Pages, plus a builder that turns each finished site into a WordPress child theme
(Astra + Kadence Blocks) and Kadence block code for every page.

| Folder | Site | Live | Builder |
| --- | --- | --- | --- |
| `websites/multivendorx/` | MultiVendorX | https://buddhadebroy.github.io/website/multivendorx/ | ✓ |
| `websites/catalogx/` | CatalogX | https://buddhadebroy.github.io/website/catalogx/ | ✓ |
| `websites/notifima/` | Notifima | https://buddhadebroy.github.io/website/notifima/ | ✓ |
| `websites/vuloform/` | VuloForm | https://buddhadebroy.github.io/website/vuloform/ | ✓ |
| `websites/purnendudash/` | Purnendu Dash (static Next.js build) | https://buddhadebroy.github.io/website/purnendudash/ | – |
| `websites/vulolabs/` | VuloLabs (static Next.js build) | https://buddhadebroy.github.io/website/vulolabs/ | – |

## Workflow

Everything runs in Docker. You only need Docker installed.

```sh
docker compose build                                   # once, and after package.json changes
```

**1. Build the HTML site.** Edit `websites/<site>/src/`, then:

```sh
docker compose run --rm builder site multivendorx          # all pages (or: site multivendorx pricing)
docker compose run --rm builder watch multivendorx         # rebuild on every change
docker compose up preview                              # http://localhost:8080/multivendorx/
```

**2. When the site is finished, build the theme and the Kadence code:**

```sh
docker compose run --rm builder theme multivendorx --site-url https://multivendorx.com
```

This makes two folders:

```
child-themes/multivendorx/
├── theme/multivendorx-astra-child-2.0.0.zip   ← design only: CSS, JS, fonts, images, icons. No page content.
└── kadence/                                    ← block editor code for every page
    ├── pages/home.html  pricing.html  …
    ├── patterns/header.html  footer.html  …
    ├── manifest.json
    └── README.md                               ← how to put it into WordPress
```

**3. In WordPress:** upload the zip, then follow `child-themes/<site>/kadence/README.md`
(header and footer as synced patterns, then paste each page into the Code editor).

Without `--site-url` the links are root-relative (`/pricing/`, `/wp-content/themes/…`), which works on any domain.
`docker compose run --rm builder all` builds every site. `docker compose run --rm builder list` lists them.

Without Docker (Node 20+): `npm install`, then `npm run builder -- theme multivendorx`.

## Repository layout

```
website/
├── Dockerfile · docker-compose.yml · package.json · tsconfig.json
├── websites/                     everything GitHub Pages publishes (URLs unchanged)
│   ├── index.html                links to every site
│   ├── multivendorx/             HTML site
│   │   ├── *.html                built pages (do not edit)
│   │   ├── src/                  header.html, footer.html, icons.html, pages/, parts/
│   │   ├── assets/               css/, js/, fonts/, img/
│   │   ├── site.config.ts        pages, layout and theme settings
│   │   └── theme/                files added to this site's theme only (screenshot.png …)
│   ├── catalogx/  notifima/      same layout (catalogx also has src/modules.ts and src/data/)
│   └── purnendudash/  vulolabs/  static Next.js exports (source kept elsewhere)
├── builder/                      all tooling, TypeScript, run with tsx
│   ├── cli.ts                    site | theme | all | watch | serve | list
│   ├── site/build-site.ts        builds the HTML pages from src/
│   ├── theme/
│   │   ├── skeleton/             the child theme structure ({{tokens}} filled per site)
│   │   └── build-theme.ts        skeleton + site assets + page settings → zip
│   ├── graphics/
│   │   ├── registry.ts           graphic → block type (template + text/colour fields)
│   │   └── selector.ts           matches the graphics selectors
│   ├── kadence/
│   │   ├── convert.ts            page HTML → Kadence block code, patterns, manifest
│   │   ├── blocks.ts             block markup (same as Kadence saves it)
│   │   ├── ids.ts                stable Kadence uniqueIDs
│   │   ├── rewrite.ts            pricing.html → /pricing/, assets/ → theme URL
│   │   └── mappers/              which HTML becomes which block
│   │       row.ts  column.ts  heading.ts  button.ts  graphic.ts  html-fallback.ts
│   └── lib/                      types.ts (SiteConfig), paths.ts, log.ts, serve.ts
├── child-themes/                 built theme zips + Kadence code (not committed)
└── archive/astra-theme/          the earlier hand-made child themes, kept for reference
```

## How the conversion works

| HTML | Kadence block |
| --- | --- |
| Top-level `<section>` in `<main>` | Row Layout (with one Column) |
| Element that holds other elements (`div`, `ul`, `li`, card links …) | Column |
| Text element (`h1`–`h6`, `p`, `span`, `li`, `small` …) | Advanced Heading |
| Link with text only (`a.btn`, text links, menu links) | Advanced Button + Single Button |
| Graphic (`graphics` in site.config.ts, or `data-graphic`) | Its own graphic block (see below) |
| `svg` drawings, `img`, `form`, `table`, `button`, `script`, mixed text + blocks | Custom HTML |

Every block keeps its original tag and attributes (`kitTag`, `kitAttrs`). The theme prints exactly that HTML on the
front end, so the site CSS and JS work unchanged. The build is checked against this: each page's HTML from WordPress
matches the static page. Icons in text become `[prefix_icon name]` shortcodes.
To style one block with Kadence's own settings, select it → Advanced → turn off **Print the original HTML**.

## Graphics as Gutenberg blocks

UI mockups, dashboards and drawings become **one custom block each**, registered by the child theme
(category "<Site> graphics"). Select a graphic in the editor and change its texts and colours in the sidebar;
a Reset button brings back the originals. The layout of a graphic comes from the HTML site.

- Which elements are graphics: `graphics` in `websites/<site>/site.config.ts` (selectors like `".ui"`, `".hw-vis"`).
- Name a graphic: add `data-graphic="quote-mockup"` to it in `src/` → block `<prefix>/g-quote-mockup`.
- Graphics with the same HTML structure share one block type, even when their texts differ.
- In the theme: `blocks/<name>/block.json` + `template.html` (`{{t1}}` texts, `{{c1}}` colours).

## Adding a site to the builder

1. Put the site in its own folder in `websites/` with `src/`, `assets/` and the built pages.
2. Add `websites/<site>/site.config.ts` (copy one from another site): `pages`, `render` (the page layout) and `theme`
   (`slug`, `prefix`, `name`, `version`, `textDomain`).
3. `docker compose run --rm builder theme <site>`.
