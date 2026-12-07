# The Grey Parrots website (static HTML, CSS, vanilla JS)

Open `index.html` in a browser. No server or build step is needed to view it.
Live preview: https://buddhadebroy.github.io/website/thegreyparrots/

**Before building a new page, read [STYLE-GUIDE.md](STYLE-GUIDE.md)** (colours, type, layout, components, motion, voice).

## Pages
- `index.html` Home (v5)
- `integration-and-automation.html` Integration & Automation service page
- `website-design-development.html` Website Design & Development service page

## Files
- `assets/css/thegreyparrots.css` all styles (tokens, header + Industries menu, sections, footer)
- `assets/js/thegreyparrots.js` interactions (mobile menu, dropdowns, flight path, reveals, counters, flywheel, before/after, pricing stairs, FAQ, form)
- `assets/img/parrot.png` the mascot
- `src/header.html`, `src/footer.html` shared on every page; `src/pages/<page>.html` page bodies; `src/pages/<page>.head.html` canonical, Open Graph and JSON-LD
- `src/pages/_starter.html` copy-ready page made from the shared components

## Editing
Edit `src/` and the assets, then rebuild from the repo root (Claude runs this):

    npx tsx tools/cli.ts site thegreyparrots

The build writes the page files into this folder and adds `?v=<hash>` to the CSS and JS links so browsers pick up changes.

## Notes
- eCommerce Services, Fractional CMO and Care & Growth in the Industries menu link to `#` until those pages exist.
- Header links (How we work, Pricing, FAQ) point to homepage sections (`./#…`), so they work from every page.
- The enquiry form is front-end only; connect it to your form endpoint in `assets/js/thegreyparrots.js`.
