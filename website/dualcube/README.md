# DualCube

A draft homepage and the brand assets, taken from dualcube.com.

There is no `site.config.ts` yet, so the build tools skip this folder. Open `index.html` in a browser; no build step is needed.

## Pages
- `index.html`: homepage draft (single file, inline CSS). It uses the theme colours, Nunito Sans and the logo from `assets/`. Placeholders in square brackets are highlighted in blue and must be filled in before publishing: `[Years]`, `[500+]`, `[40k]`, `[Name, role, with permission]` (two testimonials) and `[Confirm before publishing.]` (the content-ownership FAQ answer).
- `brand.html`: the brand sheet (logo, colours, font).
- `educube-campus.html`, `educube-academy.html`, `educube-corporate-learning.html`: the Educube solution pages, in the homepage style. They share `assets/css/educube.css` and `assets/js/educube.js`. Prices are drafts, shown as blue placeholders. The concept is in `educube-pages-concept.md`.
- `learncommerce-pro.html`: the LearnCommerce Pro for Moodle product page (single file, inline CSS). Its buy buttons go to the product page on dualcube.com.

## Files
- `assets/img/logo/logo.png`: the logo (one colour, 2560 × 515, transparent background)
- `assets/css/brand.css`: theme colours (`--dc-*`) and the font
- `assets/fonts/`: Nunito Sans, self-hosted (variable weight 200–1000, normal and italic)

## Theme colours
| Name | Colour | Use |
|---|---|---|
| Primary | `#ff6c30` | brand orange: buttons, links, accents |
| Secondary | `#045cb4` | blue |
| Heading | `#0f172a` | headings |
| Text | `#364151` | body text |
| Cream | `rgba(250, 244, 230, 0.58)` | soft section background |
| White | `#ffffff` | |
| Line | `rgba(15, 23, 42, 0.17)` | borders |
| Dark | `#070614` | dark sections |
| Black | `#111111` | |

## Font
**Nunito Sans** for headings and body text.

The homepage (`index.html`) uses **Nunito Sans** throughout. Its look is formal, for teachers, professors and senior officials: navy as the lead colour, with DualCube orange as a fine accent only.
