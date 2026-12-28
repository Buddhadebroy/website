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
- Hero picture: a team plans, designs, develops and grows a website in a 14 second loop. The timing is in `data-` attributes
  in `src/pages/home.html`; the script plays them. Without the script or with reduced motion the finished site shows.
- Services: three large tiles show the work (one page on three screens, plugins that dock into Moodle, a website that climbs
  in search), and four small tiles come from the live Services page.
- Footer: contact details in large type, and the logo's three people wave from behind the full-width name.
- Our brands: one flat row of three panels; pointing at, pressing or linking to a panel opens it. On tablets and phones
  all three are open. Colours follow each brand: MultiVendorX blue, DualCube orange, The Grey Parrots green.
- Colours: `--blue` is the one accent for buttons and links; the logo's green and orange are only used in pictures.
- Type: Figtree, from Google Fonts. Colours and sizes are CSS variables at the top of `assets/css/techmonastic.css`.
- Motion stops for people who ask for reduced motion, and graphics pause when they are off screen.

## Files
- `assets/css/techmonastic.css` all styles
- `assets/js/techmonastic.js` mobile menu, hero film, brand panels, reveals, office status (Kolkata time), footer year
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
