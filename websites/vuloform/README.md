# VuloForm website (mirror of https://vuloform.com)

A static copy of the live site: the same markup, CSS and JS as WordPress serves it
(Astra 4.14 + Kadence Blocks 3.9 + vuloform-astra-child 2.1.0 + the Customizer's Additional CSS).

## Pages

| Live URL | File |
| --- | --- |
| `/` | `index.html` |
| `/compare/` | `compare.html` |
| `/compare/<plugin>/` | `compare-<plugin>.html` (7 pages) |
| `/blog/` | `blog.html` |
| `/blog/<slug>/` | `<slug>.html` (4 posts) and `blog-compare.html` for `/blog/compare/` |
| `/blog/category/<slug>/` | `category-<slug>.html` (4 pages) |
| `/contact-us/` | `contact-us.html` |

## Source

- `src/header.html`, `src/footer.html`: shared by every page.
- `src/pages/<name>.html`: one page, split by markers:
  `<!--vf:head-->` CSS in the live order · `<!--vf:body-->` body classes · `<!--vf:pre-->` styles before the header ·
  `<!--vf:content-->` the page · `<!--vf:scripts-->` page-only scripts.
- `site.config.ts`: page list and the HTML template (head, shared scripts: Astra, vf-effects, vf-site, Lenis).
- `assets/` mirrors `wp-content/` (`themes/`, `plugins/`, `uploads/`), plus `wp-includes/`, `vendor/lenis.min.js`
  and `css/inline/`. The inline `<style>` blocks from WordPress are stored there as files; pages that share one reuse the same file.

Build from the repo root: `docker compose run --rm builder site vuloform` (or `npm run builder -- site vuloform`).

## Not copied

- Tracking and chat: Google Tag Manager, Tawk.to, the VuloPilot vitals beacon, the WordPress emoji loader.
- Author pages (`/blog/author/…`) and the form on `contact-us.html` still point to the live site.
  The form needs WordPress to submit.
