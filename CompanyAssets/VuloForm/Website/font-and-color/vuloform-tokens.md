# VuloForm — design tokens

## Brand spec (from the original `Details` note)
- Brand color: `#004bf2`
- Light color: `#0063fc`
- Font family: **Nunito**, weight 700

## Full token set (`archive/astra-theme/vuloform-astra-child/data/tokens.json` — matches the spec)
- Page background: `--cream:#fbf9f4`, paper `--paper:#ffffff`
- Ink: `--ink:#0d1a45`, soft `--ink-soft:#4a557a`
- Brand blue: `--navy:#004bf2` (matches spec), hover `--navy-light:#0063fc` (matches spec's "light color")
- Accents: `--mint:#19b37b`/`--mint-soft`, `--sky-soft`, `--peach-soft`, `--butter-soft`, `--lilac-soft`
- Status/extra: `--red`, `--coral`, `--orange`, `--salmon`, `--gold`, `--rust`
- Lines: `--line`; white `--color-white`

## Typography
- Body/heading font: **Nunito** (400–800), Google Fonts: `https://fonts.googleapis.com/css2?family=Nunito:wght@400..800&display=swap` — matches the spec.
- This theme is built with Tailwind utility classes, not fixed heading classes like the other sites. Tailwind's
  size scale here (16px root): `text-xs 12px, text-sm 14px, text-lg 18px, text-xl 20px, text-2xl 24px,
  text-3xl 30px, text-4xl 36px, text-5xl 48px`.
- Hero H1 is sized with a fluid `clamp()`, not a fixed Tailwind class: `clamp(2.4rem, 5.5vw, 4.5rem)` (38.4px–72px).
- Base body size: `16px` (no override found from the browser default).

## ⚠ `websites/vuloform/` does not match the other sites' structure
Every other site in this project (`catalogx`, `multivendorx`, `notifima`) is a hand-authored static site:
`src/header.html`, `src/pages/*.html`, its own `assets/css/<site>.css`, built by `builder/cli.ts site <name>`.
`websites/vuloform/` is currently something different — a raw mirror of a **rendered WordPress page**
(`assets/css/inline/astra-theme-css-*.css`, `kadence-blocks-css-*.css`, `assets/plugins/kadence-blocks/...`,
`assets/themes/vuloform-astra-child/...`). The colors/fonts above come from the original hand-made theme's own
files (`archive/astra-theme/vuloform-astra-child/assets/css/vf-site.css`, `vf-tailwind.css`, `data/tokens.json`),
which are reliable — but the `websites/vuloform/` HTML itself looks like it got overwritten by something else
(possibly leftover output from the earlier WordPress Playground test) after the builder-site version was made
earlier in this session. Flagging this rather than silently building a logo/tokens doc as if it were a normal
site — this folder likely needs to be rebuilt properly before it can be treated like the other 3 live sites.

## Logo
`Logo/brand-logo.png` (1557×387, wordmark), `Logo/brand-icon.png` + `Logo/brand-icon.svg` (mark only). Source file: `Logo/source/brand-logo.psd`.
