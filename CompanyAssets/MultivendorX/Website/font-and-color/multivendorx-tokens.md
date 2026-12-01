# MultivendorX — design tokens

Source: `websites/multivendorx/assets/css/v2.css` `:root` (no separate brand note existed for this one).

## Colors
- Gradient brand mark: `linear-gradient(135deg,#5007aa 0%,#7a3cc4 100%)` (`--grad`)
- Ring/glow: `linear-gradient(135deg,#5007aa,#cbbdf3)` (`--ring`)
- Soft background: `linear-gradient(180deg,#f5f1ff 0%,#fbfaff 100%)` (`--soft`)
- Easing used across the site's motion: `cubic-bezier(.2,.7,.2,1)` (`--ease`)

(Most of this site's other tokens — ink, line, status colors — live in `mvx.css`/`pages-nx.css` per-section rather than one central `:root`; the above are the only sitewide custom properties in `v2.css`.)

## Font
- **Figtree** (400–800) for body/headings, **Geist Mono** (400–500) for code/mono bits.
- Loaded via Google Fonts: `https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&family=Geist+Mono:wght@400;500&display=swap`

## Logo
`Logo/mvx-brand-logo.png` (6731×1532, wordmark), `Logo/mvx-white-logo.png` (white variant for dark backgrounds), `Logo/favicon.png`, `Logo/favicon-with-bg.png`. Source file: `Logo/source/MVX LOGO.ai`.
