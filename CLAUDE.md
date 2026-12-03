# Working in this repository

The user maintains multiple static websites in `websites/<site>/` and one canonical shared WordPress theme in `universal-astra-child/`.

## User's normal workflow

The user finishes a website first. When they say **“Update theme”**, update the canonical Universal Astra Child Theme with the latest completed website and provide all Kadence page files for that website.

- Do not rebuild a separate child theme per brand.
- Do not replace the canonical theme with a single website's output.
- Preserve every previously integrated brand.
- If the latest completed website is unclear, ask which site to integrate.
- Do not ask the user to run commands. Claude runs available commands and checks.
- Do not merge unfinished website work. Convert/prepare the website first, then wait for “Update theme” before modifying the canonical theme.

## Canonical theme source

`universal-astra-child/` is the source of truth. Update it incrementally and backward-compatibly.

- `brands/<brand>/style.css` and `script.js`: only brand-specific CSS/JS.
- `blocks/`: shared custom blocks. Register globally; blocks are available for all brands all the time.
- `blocks/<block-name>/`: block-specific implementation and CSS/JS.
- `graphics/<brand>/<graphic-name>/`: graphic implementation and graphic-specific CSS/JS.
- `inc/`: shared PHP setup, helpers, enqueues, Customizer, integrations.
- `assets/`: shared theme assets only.
- `patterns/`: optional reusable WordPress patterns.
- `templates/` and `template-parts/`: PHP overrides only when necessary.
- `languages/`: translations.

## Styling and ownership rules

1. Use Kadence Block controls first for layout, spacing, typography, colors, backgrounds, borders, and responsive styling.
2. Add a custom class only when Kadence controls are insufficient.
3. For a class on a Kadence block, place its brand-specific CSS/JS in the matching brand folder.
4. A reusable block owns its own code and block-specific CSS/JS in `blocks/<block-name>/`.
5. A graphic owns its implementation and graphic-specific CSS/JS in `graphics/<brand>/<graphic-name>/`.
6. Avoid duplicate CSS/JS and broad selectors. JavaScript only when Kadence, WordPress, or Astra does not already provide the behavior.

## Brand selector

Appearance → Customize → Website Brand chooses the active brand. Only that brand's CSS and JS should load. Brand assets must not be loaded for other brands. The selector must never control block registration: all custom blocks are globally registered and always available.

## Conversion and delivery

For each finished site, deliver every actual page as Kadence-compatible block markup, plus a `GUIDE.md` describing page sections, Kadence/custom block/graphic decisions, classes, and setup notes. Keep normal content editable in Kadence; do not turn entire pages into one HTML block or a static PHP template.

When the user says “Update theme”:
1. Identify the completed website (ask only if ambiguous).
2. Inspect its current source, `site.config.ts`, page list, assets, and graphic markers.
3. Convert every actual page to Kadence markup and produce its page files.
4. Merge only that brand's required CSS/JS, graphics, blocks, and registrations into `universal-astra-child/`.
5. Preserve existing brands and global blocks.
6. Verify the Customizer registry and enqueue logic: only the selected brand assets load, all blocks remain available.
7. Run PHP/JS/CSS checks and available WordPress validation. Never claim a test passed unless it ran.
8. Package the complete canonical theme as `delivery/universal-astra-child/universal-astra-child.zip`.
9. Provide the updated theme ZIP, every page file for the newly integrated website, and its guide. Include a concise change summary and actual validation results.

There is no theme skeleton and no per-site theme. `npx tsx tools/cli.ts theme <site>` converts the pages, writes only that brand's generated files (`brands/<site>/assets`, `brands/<site>/data`, `graphics/<site>/`) into `universal-astra-child/`, and packages `delivery/universal-astra-child/universal-astra-child.zip`. Theme runtime code (`inc/`, `blocks/`, the brand's `assets/kit/` runtime files) is edited directly in `universal-astra-child/`. Every update ends by delivering the universal ZIP. `tools/cli.ts dev <site>` runs the local WordPress (http://localhost:8088, admin/admin) with that ZIP and the brand selected.

## Before changing files

Read `README.md`, this file, `.claude/skills/convert-theme/SKILL.md`, the site's configuration, and the canonical theme README. Inspect the current code before modifying it. Never overwrite original website sources or delete existing brands.
