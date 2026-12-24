# VuloPilot website (mirror of https://vulopilot.com)

A static copy of the live site: the same markup, CSS and JS as WordPress serves it
(Astra 4.14 + Kadence Blocks + vulopilot-astra-child 2.7.0, whose `style.css` holds the former Additional CSS).

## Pages (113)

| Live URL | File |
| --- | --- |
| `/` | `index.html` |
| `/<page>/` | `<page>.html`: about, blog, brand, changelog, contact-us, docs, pricing, privacy, refund-policy, refund-request, support-policy, terms-condition, how-it-works |
| `/features/`, `/features/<area>/` | `features.html`, `features-<area>.html` (10 pages) |
| `/solutions/`, `/solutions/<slug>/` | `solutions.html`, `solutions-<slug>.html` (13 pages) |
| `/compare/`, `/compare/<slug>/` | `compare.html`, `compare-<slug>.html` (20 pages) |
| `/guides/`, `/guides/<slug>/` | `guides.html`, `guides-<slug>.html` (14 pages) |
| `/checklist/`, `/checklist/<slug>/` | `checklist.html`, `checklist-<slug>.html` (6 pages) |
| `/for/`, `/for/<role>/` | `for.html`, `for-<role>.html` (6 pages) |
| `/use-cases/`, `/use-cases/<slug>/` | `use-cases.html`, `use-cases-<slug>.html` (10 pages) |
| `/problems/`, `/problems/<slug>/` | `problems.html`, `problems-<slug>.html` (12 pages) |
| `/blog/<slug>/` | `<slug>.html` (4 posts) |
| `/blog/category/<slug>/` | `category-<slug>.html` (4 pages) |

In WordPress the pages keep the live addresses: `theme.slugs` in `site.config.ts` makes `features-security.html` the
page `security` under the page `features` (`/features/security/`).

## Source

- `src/header.html`, `src/footer.html`: shared by every page (the mega-menu header and the footer).
- `src/pages/<name>.html`: one page, split by markers:
  `<!--vp:head-->` CSS in the live order · `<!--vp:body-->` body classes · `<!--vp:pre-->` Astra's markup before the
  header · `<!--vp:content-->` the page · `<!--vp:scripts-->` the consult popup (a `<dialog data-kit-popup>`, opened by `assets/kit/popup.js`) and the page's scripts. In WordPress the popup is Appearance → Popups → Free consultation.
- `site.config.ts`: page list, the HTML template and the theme settings (prefix `vp`, mega menus, blog posts, addresses).
- `assets/` mirrors `wp-content/` (`themes/`, `plugins/`, `uploads/`) and `wp-includes/`, plus `css/inline/`:
  the inline `<style>` blocks from WordPress stored as files; pages that share one reuse the same file.

Build from the repo root: `npx tsx tools/cli.ts site vulopilot`.

## Not copied

- Tracking and chat: Google Tag Manager, Tawk.to, the VuloPilot vitals beacon, the WordPress emoji loader.
- The consult popup, the refund request form and the contact form need WordPress to submit.
- Comment feeds, the REST API and author pages still point to the live site.
