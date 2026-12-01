# CatalogX — design tokens

Source: `websites/catalogx/assets/css/catalogx.css` `:root` (the file every page loads).

## Colors

**Primary (brand) — purple**
| Name | Hex | CSS variable | Used for |
|---|---|---|---|
| Primary | `#5e2ede` | `--p` | Buttons, links, active nav, accents (matches the original brand spec's `#5C2EDE`) |
| Primary dark | `#4a1fc0` | `--p-d` | Hover/pressed state |
| Primary darkest | `#2b1475` | `--p-dd` | Deepest accents (e.g. dark-section text) |
| Primary tints | `#f5f2ff` `#ece6ff` `#d9cdff` `#b9a4fb` | `--p-50…300` | Light backgrounds behind brand-colored text/icons |

**Secondary**: the original brand spec listed `#AD38E2` as a secondary color, but it does **not appear anywhere**
in the live CSS — flagging this rather than guessing a replacement. What the live site actually uses instead
of one "secondary" color is a set of soft accent tints for cards/badges: pink `#fbe9ef`, peach `#fff0e3`,
mint `#e7f6ef`, lavender `#f1ecff`, sky `#e7f1fd`.

**Status colors**
| Name | Hex / background | Used for |
|---|---|---|
| OK | `#14915a` / `#e3f6ec` | Success |
| Warn | `#b26b00` / `#fff1d6` | Caution |
| Bad | `#c43d3d` / `#fde8e8` | Error |
| Blue (info) | `#2463eb` / `#e6eefe` | Informational |

**Neutrals**
| Name | Hex | CSS variable |
|---|---|---|
| Ink | `#16112e` | `--ink` |
| Ink 2 (actual body text color) | `#3d3758` | `--ink-2` — darker than the original spec's `#1E293B` |
| Muted | `#6b6684` | `--mut` |
| Background | `#fff` | `--bg` |
| Soft background | `#f8f7fc` | `--soft` |
| Lines | `#e7e4f0` / `#f0eef6` | `--line` / `--line-2` |

Other tokens: corner radius `--r-xs:4px --r-sm:6px --r:8px --r-lg:10px`. Spacing: `--pad:24px --gap:16px
--sec:80px (section) --sec-sm:56px --head-gap:40px`. Shadows: `--sh` (card), `--sh-lg` (lifted/hover).

## Typography

**⚠ Mismatch found** — the original brand spec named **Quicksend** as the font, but the live site actually
self-hosts and loads **Plus Jakarta Sans** (`font-family:"Jakarta"`, `assets/fonts/plus-jakarta-sans-*.woff2`).
Documenting what's actually live rather than the spec, since that's what every visitor sees.

- Body font: **Jakarta** (Plus Jakarta Sans), weight 200–800, with `ui-sans-serif, system-ui, sans-serif` fallback.
- Base body size: `16px`, line-height `1.6`, color `--ink-2` (`#3d3758`).

**Headings** — all `h1`–`h6` share `font-weight:750`, `letter-spacing:-0.02em`, `line-height:1.2`, color `--ink`;
actual sizes are set per-section with fluid `clamp()` values rather than one fixed scale:
| Element / class | Size (fluid, shrinks on mobile) | Use |
|---|---|---|
| `.hero h1` (home) | `clamp(40px, 6vw, 68px)`, mobile fixed `40px` | Homepage hero H1 |
| `.vh-h1` | `clamp(44px, 5.6vw, 72px)`, mobile `44px` | Large feature-page hero H1 |
| `.hero h1` (page hero) | `clamp(34px, 4.2vw, 52px)` | Section-page hero H1 |
| `.phero h1` | `clamp(32px, 4vw, 48px)` | Plain page hero H1 |
| `.h2l` | `clamp(28px, 3.4vw, 40px)` | Section H2 |

Small text: hero tag `12.5px`, lead/intro paragraphs `17px`.

## Logo
`Logo/brand-logo.png` (4532×1083, wordmark+icon combined), `Logo/favicon.png`. Source file: `Logo/source/logo.ai`.
