# TechMonastic website (static HTML, CSS, vanilla JS)

A redesign of the techmonastic.com home page. Open `index.html` in a browser; no server or build step is needed to view it.
Live preview: https://buddhadebroy.github.io/website/techmonastic/

## Pages
- `index.html` Home: hero, partner logos, the three brands (MultiVendorX, DualCube, The Grey Parrots), services, history,
  client quotes, careers and contact.

Only the home page is redesigned. About, Services, Careers and Contact us link to the live techmonastic.com pages.

## Design
- White page, near-black type, one blue accent (`--blue`). Colour comes from pictures and real screens, not from coloured
  blocks; the one solid blue card is the last one in the hero. Type: Google Sans Flex, from Google Fonts. Colours and sizes are variables at the top of the CSS file.
- Hero: the graphic is a growth chart that shows "for the long term". Four cards stand on one line and each is taller than
  the last: Launch (a website goes live), Sell (an order is split between maker and owner, MultiVendorX), Teach (a class,
  DualCube) and Grow (visitors, The Grey Parrots). The headline sits in the open space above the shorter cards. The cards
  grow from the line once; after that only the order changes and the class plays. Card heights are `--h`; sizes use `--u`,
  which is 1px on a 1440 x 900 screen, so the hero fits one screen. At 1200px and narrower the cards are a row to swipe.
  The shop, orders and visitor number are an example, not real results.
- Our brands: three large cards that stack while scrolling. Each shows the brand's real home page, moving slowly.
- Services: a row of six cards to swipe or move with the arrow buttons.
- Footer: contact details in large type and the full-width name.
- With reduced motion nothing moves and the finished state shows. Graphics pause when they are off screen.

## Pictures
- `assets/img/studio/` the ceramics are original 3D renders made for this page (no stock photos), glazed in the logo's blue,
  green and orange. `src/studio/render.c` is the program that draws them (its scenes: hero, vase, mug, bowl, plates, moon,
  bottle, wheel).
- `assets/img/brands/<brand>-site.webp` screenshots of the home pages in `website/<brand>/`. Take them again when those
  pages change.

## Files
- `assets/css/techmonastic.css` all styles
- `assets/js/techmonastic.js` mobile menu, hero counter, services row, reveals, office status (Kolkata time), footer year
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
- Juniper, its makers, prices, lessons and visitor numbers are an example, not a real client or real data.
