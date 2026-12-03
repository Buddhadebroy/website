# Websites + Universal Astra Child Theme

This repository contains the source websites, their assets, conversion tooling, and one canonical shared WordPress child theme.

## Normal workflow

1. Build or finish a website in `websites/<site>/`.
2. Tell Claude Code **“Update theme.”**
3. Claude converts all actual pages to Kadence block markup, integrates the completed brand into the existing Universal theme, validates the result, and delivers:
   - `delivery/universal-astra-child/universal-astra-child.zip`
   - `delivery/<site>/kadence/<page>.html` for every page
   - `delivery/<site>/GUIDE.md`

If more than one website could be the completed site, Claude asks which one. You do not need to run commands.

## Canonical theme

`universal-astra-child/` is the single source of truth and final theme structure. Do not generate a separate child theme for every brand. When adding a site, preserve existing brand folders and shared blocks.

- `brands/<brand>/`: only that brand's `style.css` and `script.js`.
- `blocks/`: reusable custom blocks, globally registered and available for every brand at all times.
- `blocks/<block-name>/`: block implementation and its own CSS/JS.
- `graphics/<brand>/<graphic-name>/`: graphic implementation and its own CSS/JS.
- `inc/`: shared PHP functionality, brand selector, enqueue logic, helpers, integrations.
- `assets/`: shared theme assets.
- `patterns/`: optional WordPress block patterns.
- `templates/`, `template-parts/`: optional PHP overrides.
- `languages/`: translation files.

## Styling rules

Use Kadence Block controls first. Add a class only when extra styling is needed. CSS/JS for that class goes in the selected brand's folder. Block-specific code stays in its block folder; graphic-specific code stays in its graphic folder. Avoid duplicated or global CSS/JS.

The Customizer brand selector loads only the selected brand's CSS and JS. It does not affect custom block registration: all blocks remain available for every brand.

## Repository layout

- `websites/`: source websites.
- `CompanyAssets/`: supplied brand assets and design tokens.
- `tools/`: conversion tooling and local validation workflow.
- `universal-astra-child/`: canonical shared theme.
- `delivery/`: generated theme ZIP, Kadence page files, and guides.

Read `CLAUDE.md` and `.claude/skills/convert-theme/SKILL.md` for implementation and delivery rules.


## Current integration

MultiVendorX is the first integrated brand. Its 19 configured pages are in `delivery/multivendorx/kadence/`, with a setup guide and a brand asset bundle.
