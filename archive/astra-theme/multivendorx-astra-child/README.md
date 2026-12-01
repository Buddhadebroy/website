# MultiVendorX Astra Child

The MultiVendorX website as an Astra child theme. Every page is built with Kadence Blocks and edited in the normal block editor. There are no page templates.

## Requirements

- WordPress 6.5 or newer, PHP 7.4 or newer
- Astra (parent theme)
- Kadence Blocks (the free version is enough)
- Optional: WooCommerce and BetterDocs

## Setup

1. Activate Astra, Kadence Blocks and this theme.
2. Go to **Appearance → Customize → MultiVendorX → Create content**.
3. Click **Create missing pages, patterns and menu**. Pages that already exist are not changed.
4. Click **Use the Home page as the front page**.
5. Under **MultiVendorX → Settings**, check the support email. The website forms send their messages there.
6. If links give a 404 error, save **Settings → Permalinks** once.

**Replace the content of all theme pages** overwrites your page edits with the files in `page-content/`. The old versions stay in each page's revisions. It does not change the common patterns or the menu.

## Where do I edit it?

| What | Where |
|---|---|
| A page | Pages → Edit |
| Header, footer, 404 page, trust logos, reviews, mega menu content | Appearance → Patterns, the patterns that start with "MultiVendorX:". Edit once and every page changes. |
| Menu links | Appearance → Menus, location "MultiVendorX header" |
| Mega menu on or off | Appearance → Menus, open a top-level item and choose a pattern under "Mega menu". With "None", its sub items show as a normal dropdown. |
| Icon of a sub item | Appearance → Menus, CSS class `icon-NAME` (turn on CSS Classes in Screen Options) |
| Settings | Appearance → Customize → MultiVendorX |
| Colors, fonts, spacing | `assets/css/root.css` |

To make a new mega menu, create a **synced** pattern with Kadence blocks, then choose it on the menu item.

## Heroes

Every page hero is a pattern. In the editor, open **+ → Patterns → MultiVendorX heroes** and add one to any page. Its CSS and JS load by themselves. A hero is copied into the page, so editing it there does not change other pages.

## Shortcodes

| Shortcode | Shows |
|---|---|
| `[mvxt_release_notes]` | Free plugin release notes, from WordPress.org |
| `[mvxt_release_notes_pro page="release-notes-pro"]` | Pro release notes, from that published page |
| `[mvxt_version]` | The latest free version number |
| `[mvxt_posts count="12"]` | Blog cards with category buttons |
| `[mvxt_icon store]` | An icon from `assets/img/icons.svg`. Also works inside heading and button text. |
| `[mvxt_year]` | The current year |

**Add a Pro release:** edit the page "release-notes-pro", add the pattern **Pro release: one version** at the top, change the text, then update. The page is created as a draft with sample text. Replace the text before you publish it.

## Scroll animation classes

Add these to any block under **Advanced → Additional CSS class(es)**. You can use several together, for example `mvxt-reveal-left mvxt-delay-2`.

| Class | Effect |
|---|---|
| `mvxt-reveal` | Fade up |
| `mvxt-reveal-left`, `mvxt-reveal-right` | Slide in from that side |
| `mvxt-reveal-down`, `mvxt-reveal-zoom`, `mvxt-reveal-fade` | Come down, zoom in, or only fade |
| `mvxt-stagger` (`-fast`, `-slow`) | Show the inner blocks one after another |
| `mvxt-reveal-item` | Choose which inner blocks `mvxt-stagger` animates |
| `mvxt-delay-1` to `mvxt-delay-8` | Wait 0.1 to 0.8 seconds |
| `mvxt-reveal-fast`, `mvxt-reveal-slow` | Take 0.5 or 1.2 seconds |
| `mvxt-reveal-repeat` | Play every time the block scrolls into view |
| `mvxt-count` | Count a number up from 0 |
| `mvxt-lift`, `mvxt-float` | Lift on hover, or float gently |

## File structure

```
multivendorx-astra-child/
├── style.css                 Theme name and version only
├── functions.php             Loads the PHP files below
├── 404.php                   Prints the "404 page" pattern
├── screenshot.png            Theme image in wp-admin
├── README.md                 This file
│
├── inc/
│   ├── helpers.php           Small functions: versions, JSON data, URLs, icons
│   ├── customizer.php        Customizer settings and buttons
│   ├── elements.php          Prints Kadence blocks as clean HTML (mvxTag, mvxAttrs)
│   ├── patterns.php          Synced patterns and hero patterns
│   ├── assets.php            Loads CSS and JS only where needed
│   ├── layout.php            Puts in the header and footer, sets the Astra page layout
│   ├── menu.php              Menu location, mega menu option, desktop and phone menus
│   ├── importer.php          Creates pages, patterns and the menu
│   ├── shortcodes.php        [mvxt_icon], [mvxt_posts], [mvxt_year]
│   ├── forms.php             Sends the website forms by email
│   ├── releases.php          Free release notes
│   └── release-pro.php       Pro release notes
│
├── woocommerce/
│   ├── woocommerce.php       Cart count and My Account
│   └── css/woocommerce.css
│
├── docs/
│   ├── docs.php              BetterDocs code
│   ├── css/docs.css
│   └── templates/            Single doc, and doc lists
│
├── assets/
│   ├── css/
│   │   ├── root.css          All CSS variables (colors, sizes) and fonts
│   │   ├── base.css          Plain HTML tags
│   │   ├── common.css        Buttons, cards and headings
│   │   ├── inner.css         Shared by the inner pages (not the home page)
│   │   ├── playbook.css      Shared by the marketplace type pages
│   │   ├── components/       Header and footer, reset, animations, release notes, editor, normal WordPress pages
│   │   └── pages/            One file for each page design
│   ├── js/
│   │   ├── components/       Header, FAQ, tabs, forms, animations, editor and more
│   │   └── pages/            JS for one page only
│   ├── fonts/                Mulish
│   └── img/                  icons.svg and images
│
├── patterns/
│   ├── common/               Content of the synced patterns
│   ├── heroes/               One hero for each page
│   └── release-pro-version.html   One Pro release
│
├── page-content/             Content of every page, as Kadence blocks
│
└── data/
    ├── pages.json            Titles, excerpts and types of the pages to create
    ├── patterns.json         Names of the common and hero patterns
    ├── menu.json             The menu to create
    ├── assets.json           Which CSS and JS each design needs
    └── releases.json         Saved release notes, used when WordPress.org cannot be reached
```

## How CSS and JS load

Each section has a class such as `mvxt-s-pricing`. The theme finds these classes in the page, including inside synced patterns, and loads only the files listed for that name in `data/assets.json`. Keep this class on the section, or it loses its design.

Astra's CSS is weaker than the theme's CSS, and styles you set in the Kadence sidebar are stronger than both.

To add a new page design called "events":

1. Add `assets/css/pages/events.css` and put the CSS inside `@layer mvxt { … }`.
2. In `data/assets.json`, add `"pages/events.css"` to `order`, then add:
   `"events": { "css": ["inner.css", "pages/events.css"], "js": [], "body": [] }`
3. Give the Kadence row the class `mvxt-s-events`.

## Extra block settings

Most theme blocks have two settings under **Advanced**:

- **HTML tag:** the tag printed on the site, such as `section`, `li` or `a`. With `none`, only the inner blocks are printed.
- **Extra attributes (JSON):** for example `{"href":"/pricing/"}`.

The page content uses two placeholders: `https://mvx.home/` is your site address, and `https://mvx.theme/` is the theme folder. They change to the real addresses when the content is created.

Some detailed graphics, forms and tables are Custom HTML blocks inside the Kadence layout.
