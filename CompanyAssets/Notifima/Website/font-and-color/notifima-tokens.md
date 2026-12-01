# Notifima — design tokens

Source: `websites/notifima/assets/css/notifima.css` `:root` (the file every page loads).

## Colors

**Primary (brand) — purple**
| Name | Hex | CSS variable | Used for |
|---|---|---|---|
| Primary | `#852aff` | `--p` (`--ast-global-color-0`) | Buttons, links, active nav, accents (matches the brand spec's `#852AFF` exactly) |
| Primary dark | `#6c12e8` | `--p-d` | Hover/pressed state |
| Primary light | `#a463ff` | `--p-l` | Lighter accents |
| Primary tints | `#f5eeff` `#ebdcff` `#d6b8ff` | `--p-50/100/200` | Light backgrounds behind brand-colored text/icons |

**Secondary**: this site has no separate "secondary brand color" — the spec didn't define one either. The
closest thing is the muted/heading grey used for everything that isn't purple:
| Name | Hex | CSS variable | Used for |
|---|---|---|---|
| Heading | `#1e293b` | `--head` (`--ast-global-color-2`) | Headings (matches the spec's `#1E293B`) |
| Body text | `#334155` | `--txt` (`--ast-global-color-3`) | Paragraph text — close to, but not identical to, the spec's `#1E293B` |
| Muted | `#64748b` | `--mut` | Secondary/caption text |

**Status colors**
| Name | Hex / background |
|---|---|
| OK (success) | `#10b981` / `#dcfce7`, dark `#047857` |
| Bad (error) | `#e11d48` / `#ffe4ea` |
| Amber (caution) | `#f59e0b` |

**Neutrals**: white `#fff`, tint `#f0f4fe`, dark `#111`, line `#d1d5db` / `#e8ecf4`.

Other tokens: corner radius `--r-s:10px --r:16px --r-l:24px --r-xl:32px --pill:999px` (this site uses much
rounder corners than CatalogX/MultivendorX). Spacing: `--sec:104px` (section gap) `--gap:20px`.

## Typography

**⚠ Mismatch found** — the original brand spec named **Nunito**, but the live site actually self-hosts and
loads **Outfit** (`font-family:"Outfit"`, `assets/fonts/outfit-*.woff2`). Documenting what's actually live.

- Body font: **Outfit**, weight 100–900, with `ui-sans-serif, system-ui, sans-serif` fallback.
- Base body size: `17px` (1px larger than the other sites), line-height `1.65`, color `--txt` (`#334155`).

**Headings** — all `h1`–`h6` share `font-weight:500` (lighter than most of this project's other sites),
`letter-spacing:-0.025em`, `line-height:1.15`, color `--head`; sizes are fluid `clamp()` values per section:
| Element / class | Size (fluid, shrinks on mobile) | Use |
|---|---|---|
| `.hero h1` (home) | `clamp(42px, 6.4vw, 82px)` | Homepage hero H1 — the largest hero of any site in this project |
| `.phero h1` | `clamp(38px, 5.2vw, 66px)` | Section-page hero H1 |
| `.title` | `clamp(32px, 4vw, 50px)` | Section H2 |

Small text: eyebrow/tag text is set per-component rather than one shared size — no single sitewide small-text
token was found.

## Logo
`Logo/brand-logo.png` (12877×2789, wordmark+icon combined), `Logo/favicon.png`. Source file: `Logo/source/notifima logo.ai`.
