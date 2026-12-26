# The Grey Parrots: style guide

Every new page must look and behave like the homepage (`index.html`, v5). This file is the rulebook. The code lives in:

- `assets/css/thegreyparrots.css`: all styles (shared by every page)
- `assets/js/thegreyparrots.js`: all interactions (every block checks that its elements exist, so it is safe on any page)
- `assets/img/parrot.png`: the mascot (used for the hero bird, flight-path pilot and landing parrot)
- `src/header.html`, `src/footer.html`: shared header (with the Industries menu) and footer
- `src/pages/<page>.html`: page body; `src/pages/<page>.head.html`: canonical, Open Graph and JSON-LD for that page
- `src/pages/_starter.html`: a copy-ready page built only from the shared components below

## Adding a page

1. Copy `src/pages/_starter.html` to `src/pages/<name>.html` and `home.head.html` to `<name>.head.html` (update URL, titles, JSON-LD).
2. Add `src/pages/<name>.page.json` with `order`, `title` (under 60 chars) and `desc` (under 160 chars). Any file with a `.page.json` is built to `<name>.html`.
3. Styles only that page needs (its hero graphic, for example) go in `assets/css/pages/<name>.css`, which loads only on that page. Shared components go in `assets/css/thegreyparrots.css`, under a `/* ---------- name ---------- */` comment, scoped with `.v3`.
4. Build: `npx tsx tools/cli.ts site thegreyparrots` (Claude runs this). Do not hand-edit the generated `*.html` in this folder or add page-only `<style>` blocks.

## Service pages

The 8 service pages (digital-growth, performance-marketing, social-media, fractional-cmo-services, website-design-development, ecommerce-service, integration-and-automation, care-growth) share one design: `assets/css/service.css` (classes `sp-*`, listed in `SERVICE` in `site.config.ts`). Sections, in order: hero, problem, process (a step shows its screen), services, outcomes, who, trust, faq, closing form. The pictures are SVG drawings in the page (no image files): `icon-*`, `industry-*`, `<page>-hero`, `<page>-problem-1..3`. They, and the process screens, carry `data-graphic` and become Graphic blocks; only the four client screenshots are images (already on the live site); everything else becomes Kadence blocks.

The header's dropdown keeps `data-mega="industries"`: it is the key the theme uses to find the live site's mega menu.

## Brand

| Token | Value | Use |
|---|---|---|
| `--g` / `--leaf` | `#117D11` | Primary green: buttons, links on hover, active states, highlights |
| `--g2` / `--leaf-d` | `#0B630B` | Hover/pressed green |
| `--gl` / `--leaf-l` | `#E4F3E1` | Green tint: icon tiles, hover backgrounds, CTA panels |
| `--bg` / `--sky` | `#F2F6F7` | Page background (cool grey-blue) |
| `--paper` | `#FFFDF9` (inside `.v3`) | Cards, navbar, panels |
| `--ink` | `#0F1A14` | Headings |
| `--text` | `#434D47` | Body copy |
| `--mute` | `#5A645D` | Secondary copy, captions |
| `--line` | `#E8E3D8` | Borders and dividers |
| `--coral` | `#EF5A3C` | Problems, leaks, warnings (never for primary actions) |
| `--amber` | `#E9A514` | Occasional accent |
| Stage colours | `--diag #0F1A14`, `--attr #EF5A3C`, `--conv #148A14`, `--ret #6D3FD1`, `--scale #1D64D8` | Diagnose / Attract / Convert / Retain / Scale only |

Two token sets exist: `:root` (`--leaf`, `--slate`, `--sky`…) used by the lower homepage sections, and `.v3` (`--g`, `--ink`, `--bg`…) used by the header, hero and newer sections. **New sections go inside `<div class="v3">` and use the `.v3` tokens.**

Highlight/placeholder text that still needs real content: wrap in `<span class="ph">…</span>` (yellow marker).

## Type

- Font: **Plus Jakarta Sans** (400–800). Mono labels: **JetBrains Mono** (500–600). Loaded from Google Fonts in every page head.
- H1 (hero only): `clamp(42px,6vw,76px)`, 800, letter-spacing −0.04em. One per page.
- H2 (section titles): `clamp(34px,4.6vw,58px)`, 800, letter-spacing −0.035em, line-height ~1.05. Usually two short lines split with `<br>`.
- H3: 22–24px, 700.
- Body 16–17px, line-height 1.6–1.65. Lead paragraphs 18–18.5px in `--text`/`--mute`.
- Labels/eyebrows: mono, 12px, uppercase, letter-spacing .08em (the `.pill`).
- Heading accents: `<span class="g">` (green) and `<span class="m">` (muted grey) inside `.head h2`.

## Layout

- Container: `.w` (max 1200px, 24px side padding).
- Sections: `<section>` inside `.v3` gets 110px vertical padding. Backgrounds: default `--bg`, `.paper` (light), `.dark` (despite the name, a soft green gradient band; use once per page).
- Section header: `.head` (centered, max 760px) or `.head.left`.
- Grids: `.grid.g2|.g3|.g4` (gap 18px; collapse to 2 then 1 column at 1000px / 640px).
- Breakpoints used across the site: 1240 (flight path off), 980 (mobile nav), 900, 700, 640, 480.
- Radii: pills/buttons 50px, cards 18px (`--r`), panels 24–36px, icon tiles 12–14px.
- Shadow: `--sh` (soft, two layers). Hover lift: translateY(−2 to −4px) with a larger shadow.

## Components

| Component | Markup | Notes |
|---|---|---|
| Eyebrow pill | `<span class="pill"><i></i>Label</span>` | Pulsing dot; set `style="--c:var(--coral)"` for a problem/negative section |
| Primary button | `<a class="btn" href="…">Text <svg><use href="#i-arr"/></svg></a>` | Green, pill, arrow nudges right on hover. One primary per view |
| Secondary button | `class="btn light"` | Paper with hairline border |
| Small button | add `sm` | Navbar, panels |
| Text link | `<a class="link">` | Underline bar turns green on hover |
| Card | `<div class="card"><h3>…</h3><p>…</p></div>` | Paper, border, soft shadow, lifts on hover |
| Icon tile | `<span class="dd-ic"><svg><use href="#i-…"/></svg></span>` | 40px green-tint square; turns solid green on hover |
| Stats bar | `.stats > .stat > b[data-count][data-suf] + strong` | Numbers count up when scrolled into view |
| Tag marquee | `.marquee .row .track .tg.t1…t4` | Scrolling capability chips |
| FAQ | `<details><summary>Q</summary><p>A</p></details>` inside `.faq-grid` | Plus icon rotates to ×. Mirror the Q&As in FAQPage JSON-LD |
| Closing CTA + form | `section.final .final-box` with `form.enq` | Chip radios, two inputs, consent, button; success message `.ok` |
| Nav dropdown | `.dd > button.dd-btn + .dd-panel > .dd-grid > a.dd-i` + `.dd-cta` | Hover/click on desktop, accordion inside the mobile menu, Esc closes |

### Service-page components

Shared by every service page (built first for `integration-and-automation.html`; reuse them for the other Industries pages):

| Component | Markup | Notes |
|---|---|---|
| Systems hub (hero graphic) | `.hero-grid.sx-grid > .sx` with `.sx-lines`, `.sx-hub`, `.sx-n` nodes (`--x`, `--y`, `--t`, `--tc`), `.sx-pk` packets, `.sx-toast#toast[data-msgs]` | Nodes sit on a circle of radius 36%; toast messages are `Title|Sub;;Title|Sub` |
| Website mockup (hero graphic) | `.wx` with `.wx-win` (browser), `.wx-phone`, `.wx-speed` score ring, `.wx-cur` cursor and `.sx-toast` | Used on Website Design & Development |
| Leak cards | `.sv-leaks > .sv-leak` with `.ic`, `.tag`, `h3`, `p` | Coral = the problem. Six cards, "Leak 0X · Topic" labels |
| Bridge line | `p.sv-bridge` + small button | Moves the reader from problem to fix |
| Process track | `.sv-steps.rv > .sv-step` (`.n`, `small`, `h3`, `p`), `style="--n:4"` for 4 steps | Line draws and numbers turn green on scroll; vertical on mobile |
| Grouped services | `.sv-groups > .sv-group` (`small > i`, `h3`, `.sv-item`) + optional `.sv-audit` | Three groups: Connect / Automate / Build & see style |
| Before / after | `.sv-ba > .bef + .aft` with `ul > li > svg` | Coral crosses vs green checks |
| Who we build for | `.sv-who > div` with `.ic` (`--t`, `--tc`) and `small` | Six audience tiles |
| Proof numbers | `section.dark` + `.sv-why > div > b + span` | `.dark` is a soft green band on this site, not a dark section |

Icons: use the sprite in `src/header.html` (`#i-arr`, `#i-ck`, `#i-x`, `#i-warn`, `#i-search`, `#i-target`, `#i-mega`, `#i-cursor`, `#i-loop`, `#i-chart`, `#i-bot`, `#i-cap`, `#i-fac`, `#i-cart`, `#i-mail`, `#i-shield`, `#i-form`, `#i-user`, `#i-play`, `#i-l`, `#i-r`, and 48px `#p-*` pictograms). Line icons, 2px stroke, round caps. Add new ones to the same sprite in that style.

## Motion

- Scroll reveal: add `rv` (plus `d1`–`d4` for 80ms staggers) to blocks; they fade up and unblur once. Text and cards only reveal; they never loop.
- Only illustrations animate continuously (hero bird, flywheel, funnel particles, marquee, pill dot).
- The parrot is the guide: it flies along the page on wide screens and lands on the closing CTA. Keep `#flight`, `#pilot` and `#landing` on long pages if you want the flight; omit them on short pages.
- Everything respects `prefers-reduced-motion` (animations and transitions off, reveals shown).

## Voice and copy

- Short, confident, plain. Two-beat headlines: "Find it. Fix it. Prove it.", "Start with an audit. Stay for the results."
- Talk about business outcomes (leads, enquiries, repeat sales, revenue), not deliverables. Prove with numbers.
- Second person ("your business"), no jargon without a plain explanation, no hype words, no exclamation marks.
- CTAs: "Book a Strategy Call" (primary), "See how we work", "Let's Work Together".
- Use curly apostrophes (’) in copy. Audience: B2B, education and eCommerce in India, the UK, the US and the UAE.

## Accessibility and SEO checklist (every page)

- One H1, logical H2/H3 order, `aria-labelledby` on sections pointing at their H2 id.
- Skip link, visible focus ring (3px green), 44px touch targets, decorative SVGs `aria-hidden="true"`.
- Unique title and meta description, canonical, Open Graph, JSON-LD (Organization + page type; FAQPage when there is an FAQ).
- Images: width/height set, meaningful `alt` or `alt=""` for decoration.
