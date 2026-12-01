# MultivendorX — design tokens

Source: `websites/multivendorx/assets/css/mvx.css` `:root` (the file every page loads — this is the real,
active color/type system), plus `v2.css` for the two decorative gradients.

## Colors

**Primary (brand) — purple**
| Name | Hex | CSS variable | Used for |
|---|---|---|---|
| Brand | `#5007aa` | `--brand` | Buttons, links, active nav, eyebrow tags, accents |
| Brand dark | `#3d0585` | `--brand-600` | Hover/pressed state on brand-colored elements |
| Brand tint | `#ebe8fe` | `--brand-50` / `--brand-100` | Light backgrounds behind brand-colored text/icons |

**Secondary (status/accent) — one color per meaning, not a single "secondary"**
| Name | Hex | CSS variable | Used for |
|---|---|---|---|
| Coral | `#ff5d50` | `--coral` | Warnings / "watch out" callouts |
| Green | `#13a06b` | `--green` | Success states, positive stats |
| Amber | `#e8a10b` | `--amber` | Caution / pending states |

Each status color also has a pale tint for its background: `--coral-50 #fff0ee`, `--green-50 #e6f7f0`, `--amber-50 #fff6e0`.

**Neutrals**
| Name | Hex | CSS variable | Used for |
|---|---|---|---|
| Ink | `#120c34` | `--ink` | Body text, headings |
| Ink 2 | `#2a2350` | `--ink-2` | Slightly softer heading/label text |
| Muted | `#5f5a7e` | `--muted` | Secondary/body copy (paragraphs, lead text) |
| Faint | `#8b87a6` | `--faint` | Captions, timestamps, least-important text |
| Background | `#f7f6fb` | `--bg` | Page background |
| Card | `#fff` | `--card` | Card/panel background |
| Line | `#e7e3f3` / `#d9d3ee` | `--line` / `--line-2` | Borders, dividers |
| Navy | `#120c34` / `#1d1550` | `--navy` / `--navy-2` | Dark sections (e.g. CTA bands) |

**Decorative gradients** (from `v2.css`, used on a few hero/brand-mark elements only, not sitewide)
- Brand gradient: `linear-gradient(135deg,#5007aa 0%,#7a3cc4 100%)`
- Ring/glow: `linear-gradient(135deg,#5007aa,#cbbdf3)`
- Soft panel background: `linear-gradient(180deg,#f5f1ff 0%,#fbfaff 100%)`

Other tokens: corner radius `--r: 14px` (small) / `--r-lg: 22px` (large), card shadow `--sh`, lifted/hover shadow
`--sh-lg`, max content width `--max: 1200px`, motion easing `--ease: cubic-bezier(.2,.7,.2,1)`.

## Typography

**⚠ Mismatch found in the live CSS** — `body` and all headings are set to `font-family: Mulish`, but no font
named Mulish is ever loaded (no `@font-face`, no Google Fonts link for it). The only web font actually linked
on the page is Figtree + Geist Mono — so in practice **every browser silently falls back to its system font**
(`system-ui`), not Mulish and not Figtree. This is a pre-existing bug in the site, not a design decision —
flagging it here rather than fixing it, since fixing it will visibly change how every page looks.
- Declared body font: `Mulish, system-ui, sans-serif` — Mulish not actually available, so renders as system-ui.
- Linked but currently unused by body/heading text: **Figtree** (400–800) and **Geist Mono** (400–500), via
  `https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&family=Geist+Mono:wght@400;500&display=swap`

**Body text**
- Base size: `16px`, line-height `1.6`, color `--ink` (`#120c34`)
- Lead/intro paragraphs (`.lead`): `19px`, color `--muted`

**Headings** — this site does not use plain `h1`–`h6` sizes; sizing is done with utility classes (`.h-xl/.h-lg/.h-md/.h-sm`), scaling down on tablet/mobile:
| Class | Desktop size | Tablet (≤ ~900px) | Mobile (≤ ~600px) | Typical use |
|---|---|---|---|---|
| `.h-xl` | `68px` | `52px` | `40px` | Page hero H1 |
| (hero `h1`, e.g. `.phero h1`) | `60px` | — | `40px` | Section hero H1 |
| `.h-lg` | `46px` | `38px` | `30px` | Section H2 |
| `.h-md` | `30px` | — | `24px` | Sub-section H3 |
| `.h-sm` | `20px` | — | — | Small heading / card title |

All headings: `font-weight: 650`, `letter-spacing: -0.022em`, `line-height: 1.12` (the utility classes above override just the size/spacing).

**Small text**: eyebrow tags `12px`, buttons `14.5px`, chips/links `14–15px`, captions `12–13.5px`.

## Logo
`Logo/mvx-brand-logo.png` (6731×1532, wordmark), `Logo/mvx-white-logo.png` (white variant for dark backgrounds),
`Logo/favicon.png`, `Logo/favicon-with-bg.png`. Source file: `Logo/source/MVX LOGO.ai`.
