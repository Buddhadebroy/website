# Purnendu Dash, new home page (static HTML, CSS, vanilla JS)

A second design of the purnendudash.com home page. The first design, `website/purnendudash/`, is not changed.
Open `index.html` in a browser; no server or build step is needed to view it.

## Pages
- `index.html` Home: headline with three examples, products, advisory, opinions and writing, about, contact.

Only the home page is here. Every inner page links to the first design (`../purnendudash/<page>/`), so the two folders
must stay beside each other. If this home page replaces the old one, change those links to `/<page>/`.

## Design
- Same family as the MultiVendorX, Notifima and Vulo sites: light page, floating white header, large centred headline,
  flat light panels, product UI as the picture.
- Idea: Purnendu means full moon. The moon frames the portrait, shows how much rests on Purnendu in the four advisory
  steps (full to new), and in the footer it is tonight's real moon with the date of the next full one.
- The three words in the headline (sell, teach, run websites) are the switch for the picture below, and the products
  are grouped under the same three words and colours.
- Colours come from the portrait: shirt blue for links and buttons, leaf green; moon yellow is the highlight.
- Type: Anek Latin (Ek Type, India), from Google Fonts. Tokens are at the top of `assets/css/purnendudash.css`.
- Motion: only the headline picture and the footer moon. It has a pause button, rests off screen, and is off for people
  who ask for reduced motion. No content waits for an animation.

## Editing
Edit `src/` and the assets, then rebuild from the repo root (Claude runs this):

    npx tsx tools/cli.ts site purnendudash-new

## Content notes
- Text and dates come from the first design's pages. The orders, courses and scans in the hero picture are examples.
- Left out on purpose: "2,000+ active installs, rated 4.8" for MultiVendorX. On 2026-12-28 WordPress.org listed
  MultiVendorX and CatalogX as closed since 2026-12-01 (temporary, pending a full review) and showed no figures.
