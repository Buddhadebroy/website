# New / changed sections

Only the changed section code, not whole pages. Each file says which page it belongs to and which section it replaces.
Page content is not part of the theme ZIP, so paste the section over the old one in the WordPress page.

| File | Page (WordPress page) | Replaces this section |
|---|---|---|
| `faq-page-faq-section.html` | **FAQ** (`/faq/`) | the row with class `vm-faq-explorer` (the old filter/search list). Already applied in `../faq.html`. |
| `home-faq-section.html` | **Home** (`/`) | the row with class `vm-home-faq` (the FAQ at the bottom). |
| `compare-sources-section.html` | **every Compare page** (`/compare/<name>/`) | the row with class `vm-cmp-sources` ("Sources & method"). CSS-only change, markup unchanged. |
| `compare-price-row.html` | **every Compare page** | one price row inside the pricing card. CSS-only change, markup unchanged. |
| `get-started-step.html` | **Get started** (`/get-started/`) | one numbered step. CSS-only change, markup unchanged. |

Other CSS-only fixes (no markup to paste, all in `theme/astra-child/brands/vulomail/style.css`): feature table on Compare
pages, pill tabs (no hover colour change), section padding 144px → 70px, 2rem section spacing variable.

To find a section in the page editor: Kadence → select the row → Advanced → Additional CSS class(es).

| File | Where it goes | What changed |
|---|---|---|
| `footer.html` | the whole footer (Appearance → Patterns, or wherever your footer is) | Same as the footer on vulomail.com (22 December 2026): "VuloLabs" is an item with a description, the "WordPress 6.4+" line and the VuloMail item are removed, the bottom line is "© 2026 VuloMail, a subsidiary of VuloLabs" at 14px |
| `mega-menu-resources.html` | the Resources mega menu | 3 columns (all 8 links) instead of 2 |

## Compare pages (all 10 `compare-*` pages and `/compare/`)

No page or section markup changed, so there are no page files to paste. All fixes are CSS in `brands/vulomail/style.css`, shipped in the ZIP (3.0.145):

- The compare price-row grid rule was too broad. It also hit the "At a glance" table and the compare-index feature bars, which is why those looked broken. It is now limited to the price rows.
- "At a glance" table: values are left-aligned under the VuloMail / other-plugin headers.
- Hero postmark stamp is no longer cut off at the right edge on wide screens.

After uploading the ZIP, purge LiteSpeed cache.
