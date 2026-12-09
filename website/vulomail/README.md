# VuloMail website (mirror of https://vulomail.com)

A static copy of the live site: the same markup, CSS and JS as WordPress serves it
(Astra 4.14 + Kadence Blocks 3.9 + vulomail-astra-child 1.3.0 + the Customizer's Additional CSS).
The theme it came from is `vulomail-astra-child.zip` (1.3.0); the live site runs the same version.

## Pages (35)

| Live URL | File |
| --- | --- |
| `/` | `index.html` |
| `/<page>/` | `<page>.html`: features, email, sms, providers, security, developers, about, changelog, contact, get-started, faq |
| `/compare/` | `compare.html` |
| `/compare/<plugin>/` | `compare-<plugin>.html` (10 pages) |
| `/blog/` | `blog.html` |
| `/blog/<slug>/` | `<slug>.html` (11 posts) |

The theme's Pricing page is not published on the live site, so it is not copied.

## Source

- `src/header.html`, `src/footer.html`: shared by every page.
- `src/pages/<name>.html`: one page, split by markers:
  `<!--vm:head-->` CSS in the live order · `<!--vm:body-->` body classes · `<!--vm:pre-->` styles before the header ·
  `<!--vm:content-->` the page · `<!--vm:scripts-->` page-only scripts.
- `site.config.ts`: page list and the HTML template (head, shared scripts: Astra, Lenis, vm-effects, vm-site).
- `assets/` mirrors `wp-content/` (`themes/`, `plugins/`, `uploads/`) and `wp-includes/`, plus `css/inline/`:
  the inline `<style>` blocks from WordPress stored as files; pages that share one reuse the same file.

## Not copied

- Tracking and chat: Google Tag Manager, Tawk.to, the VuloPilot vitals beacon, the WordPress emoji loader.
- The header's "current page" highlight (WordPress adds it per page; the shared header has none).
- Author pages (`/blog/author/…`), blog page 2 and the contact form's handler still point to the live site.
