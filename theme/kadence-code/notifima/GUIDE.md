# Notifima: Kadence page files

Copied from the live site (notifima.com) on 22 December 2026. Each file is the block code of one live page: open the page in WordPress, switch to the Code editor, and paste.

| File | Live page | FAQ, forms and special blocks |
|---|---|---|
| `home.html` | `/` | Pricing pattern, FAQ, Blog Archive (5 posts), graphics |
| `features.html` | `/features/` | Pricing and refund-card patterns, FAQ, graphics |
| `pricing.html` | `/pricing/` | Pricing and refund-card patterns, FAQ, comparison table |
| `blog.html` | `/blog/` | Blog Archive, FAQ |
| `about-us.html` | `/about-us/` | FAQ, graphics |
| `contact-us.html` | `/contact-us/` | VuloForm 1, FAQ |
| `support-policy.html` | `/support-policy/` | FAQ |
| `privacy-policy.html` | `/privacy-policy/` | FAQ |
| `refund-policy.html` | `/refund-policy/` | FAQ |
| `terms-and-condition.html` | `/terms-and-condition/` | Core paragraphs and lists |
| `release-notes.html` | `/release-notes/` | |
| `release-notes-for-notifima-pro.html` | `/release-notes-for-notifima-pro/` | Release Notes block, notes written in the block |
| `hire-experts.html` | `/hire-experts/` | VuloForm 3 |
| `request-refund.html` | `/request-refund/` | VuloForm 2 |
| `my-account.html` | `/my-account/` | WooCommerce account shortcode |

`/cart/` and `/checkout/` are WooCommerce's own block pages and have no file here.

## Shared parts

- `patterns/shared/price-shell.html`: synced pattern 2558 on the live site (pricing plans). Pages use it as `<!-- wp:block {"ref":2558} /-->`.
- `patterns/shared/tcards.html`: synced pattern 2559 (refund, security and payment cards).
- `patterns/footer.html`, `patterns/mega/resources.html`: footer and mega menu, with corrected links.

The pattern numbers and form IDs exist only on notifima.com. On another WordPress, insert the pattern and choose the form by hand.

## Different from live on purpose

- Hero top space is 80px in the page files (170px in the live pages; the theme's CSS already shows 80px from version 3.0.162).
- Footer and mega menu links that were `#` on the live site have their real addresses.
- Pricing hero: the title is "Notifima Pro pricing" with the starting price under it and no pills, so the plans show on the first screen. The section alone is in `new/pricing-hero.html`. The plans sit directly under it with the theme from this change on (`.pg-pricing #plans` in the brand `style.css`).

## Do not overwrite

These files are newer than `website/notifima/`. Building the theme from `website/notifima/` writes old versions of the Home, Features, Pricing, Blog and Support Policy files over them.
