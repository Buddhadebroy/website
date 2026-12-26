# TechMonastic website (static HTML, CSS, vanilla JS)

A redesign of the techmonastic.com home page. Open `index.html` in a browser; no server or build step is needed to view it.
Live preview: https://buddhadebroy.github.io/website/techmonastic/

## Pages
- `index.html` Home: hero, numbers, the three brands (MultiVendorX, DualCube, The Grey Parrots), client services,
  how we work, journey since 2014, client voices, careers and contact.

Only the home page is redesigned. The menu points to sections on the page; the careers links go to the live
https://techmonastic.com/careers/ page, where people apply.

## Design
- Concept: "monastic focus". Calm, warm paper background, deep ink sections and one saffron accent. The arch (a
  monastery window) is the recurring shape: the logo mark, the hero graphic, card panels and section outlines.
- Type: Geist (text and headings), Instrument Serif italic (accent words), Geist Mono (labels), from Google Fonts.
- Colours and sizes are CSS variables at the top of `assets/css/techmonastic.css`.

## Files
- `assets/css/techmonastic.css` all styles (tokens, header, sections, footer, responsive)
- `assets/js/techmonastic.js` mobile menu, sticky header, scroll reveals, count-up numbers
- `assets/img/brands/` brand logos, resized copies from the multivendorx, dualcube and thegreyparrots sites
- `src/header.html`, `src/footer.html` shared parts; `src/pages/home.html` the page body; `src/pages/home.page.json`
  its title and description

## Editing
Edit `src/` and the assets, then rebuild from the repo root (Claude runs this):

    npx tsx tools/cli.ts site techmonastic

## Content notes
- Figures come from the live techmonastic.com pages: 80,000+ product users (About), 600+ Moodle sites and
  50,000+ MultiVendorX users (Services), 40+ team members (Services), founded 2014 (About).
- The two client quotes are shortened from the live site. Rob Thompson's uses his own words; Jorge Monleón Hidalgo's
  is condensed and should be checked against the original before going live.
- The product cards in the hero (payouts, course progress, traffic) are illustrations, not real data.
