# Notifima website (static HTML, CSS, jQuery)

Open `index.html` in a browser. No server or build step is needed to view it.

## What's here
- `index.html` Home page, with the Features and Resources mega menus and the footer
- `features.html` Features page
- `pricing.html` Pricing page (plans, what's included, Free vs Pro)
- `blog.html` Blog listing with category filter
- `changelog.html` Release notes with type filter
- `about.html` About us (vision, mission, future plans, values)
- `assets/css/notifima.css` all styles (its own design system: Outfit font, Astra global colours with #852aff primary, pill shapes, dark footer)
- `assets/js/notifima.js` jQuery: mega menus, mobile drawer, fade-up on scroll, FAQ
- `assets/fonts/` self-hosted Outfit, `assets/js/jquery-3.7.1.min.js` local jQuery

## Editing
Edit `src/` (header, footer, icon sprite, `pages/*.html`, shared `partials/`) and rebuild from the repo root:

    docker compose run --rm kit site notifima            # all pages
    docker compose run --rm kit site notifima pricing    # one page
    docker compose run --rm kit theme notifima           # theme zip + Kadence code (dist/notifima/)

Icons are written as `{i:name}` and become inline SVG (names in `src/icons.html`).
CSS and JS links get `?v=<hash>` so browsers load the new files after every change.

## Notes
- Graphics are HTML/CSS mockups of the Notifima UI. Nothing loops: text and cards fade up once on scroll.
- Links to pages not built yet (docs, single blog posts, policies, contact) are `#` placeholders.
- The newsletter form is front-end only.

## Build settings
`site.config.ts` holds the page list (file, title, description, active menu item), the page layout and the theme settings
(slug, prefix, version). `theme/` holds files added to the child theme for this site only (for example `screenshot.png`).
