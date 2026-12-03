# Universal Astra Child Theme

A shared Astra child theme source for multiple brand websites. Use Kadence Blocks for normal page content and use custom CSS only when Kadence controls are insufficient.

## Install prerequisites
- Install and activate Astra.
- Install Kadence Blocks.
- Upload this folder as a ZIP from Appearance → Themes → Add New → Upload Theme.

## Select a brand
Open Appearance → Customize → Website Brand and choose the active brand. The theme loads only that brand's `style.css` and `script.js`. Brand CSS is also enqueued in the block editor for visual parity.

## Styling and code ownership
- Kadence styling first; add a CSS class only for additional styling.
- Brand-specific class CSS/JS goes in `brands/{brand}/`.
- Shared custom blocks are registered globally through `blocks/register.php` and remain available for every brand.
- Keep each custom block's implementation and block-specific CSS/JS together in `blocks/{block-name}/`.
- Keep graphic-specific files and CSS/JS together in `graphics/{graphic-name}/`.
- Do not duplicate code across brand, block, and graphic folders.

## Adding a website
Convert the website into Kadence page markup and required brand assets first. When the user says **“Update theme”**, merge its brand CSS/JS, blocks, graphics, and registrations into this canonical theme, preserve existing brands, validate, and provide the updated installable ZIP plus all page files for the new site.

This folder is the canonical theme source. Do not regenerate it from a single website or replace existing brands.


## Integrated brands

- **MultiVendorX** (`multivendorx`): brand CSS/JS, source assets, page body-class mapping, and Kadence page files are included in this update.


## MultiVendorX page-layout compatibility fix

The MultiVendorX page wrapper uses a default/full-width Group layout instead of WordPress's constrained content width. Its legacy CSS is scoped to `.mvx-page` (with intentional body classes for brand/page-specific rules), so it does not reset Astra or Kadence styles site-wide. The theme adds the active brand class and queried page slug to `body` for legacy page selectors. Select MultiVendorX in Appearance → Customize → Website Brand.
