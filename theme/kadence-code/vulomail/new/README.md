# New / changed sections (2026-12-21)

Only the sections that changed, not whole pages. The fixes are CSS in `theme/astra-child/brands/vulomail/style.css`,
so the markup below is unchanged and already live on the pages; use these files only to re-paste a single section.

- `compare-sources-section.html`: "Sources & method" card (sources now a 2-column grid of bordered links).
- `compare-price-row.html`: price row ("Add-on bundle … $59.99"): name, size and price aligned in a grid.
- `get-started-step.html`: numbered step (the rail now runs through the middle of the circle).
- `home-faq-section.html`: the home page FAQ section with the VuloPilot FAQ block (`wp:vulopilot/faq`, class `kit-faq`) instead of the accordion columns. Page content is not part of the theme ZIP: paste this section over the old FAQ section on the home page.
- Feature table ("What's free, and what isn't"): CSS-only fix in `style.css`, no markup change; the table is the `vm-g-feature-table` block inside each compare page.
