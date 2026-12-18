# VuloForm website (mirror of https://vuloform.com)

A static copy of the live site: the content matches live, the design is newer here
(based on Astra 4.14 + Kadence Blocks 3.9 + vuloform-astra-child 2.1.0 + the Customizer's Additional CSS).

## Pages

| Live URL | File |
| --- | --- |
| `/` | `index.html` |
| `/compare/` | `compare.html` |
| `/compare/<plugin>/` | `compare-<plugin>.html` (7 pages) |
| `/blog/` | `blog.html` |
| `/blog/<slug>/` | `<slug>.html` (5 posts) and `blog-compare.html` for `/blog/compare/` |
| `/blog/category/<slug>/` | `category-<slug>.html` (5 pages) |
| `/contact-us/` | `contact-us.html` |

## Source

- `src/header.html`, `src/footer.html`: shared by every page.
- `src/pages/<name>.html`: one page, split by markers:
  `<!--vf:head-->` CSS in the live order · `<!--vf:body-->` body classes · `<!--vf:pre-->` styles before the header ·
  `<!--vf:content-->` the page · `<!--vf:scripts-->` page-only scripts.
- `site.config.ts`: page list and the HTML template (head, shared scripts: Astra, vf-effects, vf-site, Lenis).
- `assets/` mirrors `wp-content/` (`themes/`, `plugins/`, `uploads/`), plus `wp-includes/`, `vendor/lenis.min.js`
  and `css/inline/`. The inline `<style>` blocks from WordPress are stored there as files; pages that share one reuse the same file.
- Design changes are in `assets/themes/vuloform-astra-child/`: `vf-kadence.css` (sections), `vf-site.css` (builder, demos, categories,
  sample buttons in articles), `vf-effects.css`, `vf-site.js`. `vf-post.css` and `css/inline/kadence-blocks-css-new-post.css` are only
  for the guide to online forms, surveys and data collection.

Build from the repo root: `docker compose run --rm builder site vuloform` (or `npm run builder -- site vuloform`).

## Not copied

- The category pages' search box and the posts' author box: WordPress makes them.
- Tracking and chat: Google Tag Manager, Tawk.to, the VuloPilot vitals beacon, the WordPress emoji loader.
- Author pages (`/blog/author/…`) and the form on `contact-us.html` still point to the live site.
  The form needs WordPress to submit.
