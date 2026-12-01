# Working in this repo

The user makes HTML websites with Claude, then asks for each one as WordPress: a theme zip + Kadence code.
**The user never runs commands.** Don't tell them to run npm, tsx or docker. Run what's needed yourself.

## Flow
1. **Build the website** in `websites/<site>/` (src/ → `npx tsx tools/cli.ts site <site>` builds the *.html).
2. **"give me the zip" / "convert theme <site>"**: use the `convert-theme` skill (`.claude/skills/convert-theme/`).
   It runs `npx tsx tools/cli.ts theme <site>`, checks the result, and hands over `delivery/<site>/`:
   `<slug>-<version>.zip`, `kadence/<page>.html`, `GUIDE.md`.

## One theme structure
Every site's theme comes from `tools/theme-skeleton/`. Change the structure there, for all sites at once, never in one
site's output. Site-only extras go in `websites/<site>/theme/` (copied over the skeleton). Per-site values (name, slug,
prefix, version, text domain) live in `websites/<site>/site.config.ts`.

## Graphic block vs Kadence blocks
When writing a site's HTML, decide it there:
- Mockups, animated illustrations, charts and demo windows: put `data-graphic` on the element. It becomes one graphic
  block (its HTML in `graphic/parts/<name>.php`).
- Decorative drawings marked `aria-hidden="true"` with 3+ elements inside also become graphic blocks automatically
  (tools/graphics/selector.ts). So keep real content (text people edit) out of `aria-hidden` elements.
- Everything else (text, headings, buttons, images, cards, layout) stays plain HTML and becomes editable Kadence blocks.
- Older sites also use `graphics: [...]` class lists in `site.config.ts`. Keep those working.

## Paths
- `tools/`: the converter (TypeScript, run with `npx tsx`). No npm scripts.
- `delivery/<site>/`: output, not in git. `delivery/<site>/.build/` holds internal files (manifest, capture cache,
  theme staging, dev-check screenshots).
- Local WordPress for checking: `npx tsx tools/cli.ts dev <site>` → http://localhost:8088 (admin / admin).

## Parallel sessions
A build clears `delivery/<site>/kadence/` and the staging folder. Before building, check `ListAgents` for another
session working in this repo, and don't build the same site at the same time.
