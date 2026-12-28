# TechMonastic website (static HTML, CSS, vanilla JS)

A redesign of the techmonastic.com home page. Open `index.html` in a browser; no server or build step is needed to view it.
Live preview: https://buddhadebroy.github.io/website/techmonastic/

## Pages
- `index.html` Home: hero, partner logos, the three brands (MultiVendorX, DualCube, The Grey Parrots), services, history,
  client quotes, careers and contact.

Only the home page is redesigned. About, Services, Careers and Contact us link to the live techmonastic.com pages.

## Design
- Same family as the MultiVendorX, Notifima and Vulo sites: light page, floating white header, large centred headline with
  a coloured last line, product UI as the pictures.
- Idea: one company, three brands. The logo's blue, green and orange become three light ribbons (canvas) that run from the
  TechMonastic logo to each brand's card. When a light arrives, that card does its next step. In the footer the three
  ribbons meet at the logo.
- Our brands: one flat row of three panels; pointing at, pressing or linking to a panel opens it. On tablets and phones
  all three are open. Colours follow each brand: MultiVendorX blue, DualCube orange, The Grey Parrots green.
- Colours: `--blue` is the one accent for buttons and links; the logo's green and orange are only used in pictures.
- Type: Figtree, from Google Fonts. Colours and sizes are CSS variables at the top of `assets/css/techmonastic.css`.
- Motion stops for people who ask for reduced motion, and graphics pause when they are off screen.

## Files
- `assets/css/techmonastic.css` all styles
- `assets/js/techmonastic.js` mobile menu, ribbons, hero cards, reveals, office status (Kolkata time), footer year
- `assets/img/logo/` the logo from techmonastic.com; `brands/`, `partners/`, `people/` other images
- `src/header.html`, `src/footer.html` shared parts; `src/pages/home.html` the page body; `src/pages/home.page.json`
  its title and description

## Editing
Edit `src/` and the assets, then rebuild from the repo root (Claude runs this):

    npx tsx tools/cli.ts site techmonastic

## Content notes
- Text comes from the live techmonastic.com pages, with small grammar corrections. The history is shortened from About.
- Figures: 60,000+ clients (Home), 50,000+ users, 10+ tools, 600+ sites and 6+ plugins (Services), 80,000+ users (About).
  The live Services page also says 75,000+ customers; the company should confirm one number.
- The orders, lessons and charts inside the product pictures are illustrations, not real data.
