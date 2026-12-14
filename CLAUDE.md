# Working in this repository

The repository has three folders: `CompanyAssets/` (brand source files), `website/<site>/` (the static websites) and `theme/` (the WordPress theme source `theme/astra-child/`, the generated `theme/astra-child.zip`, and the generated Kadence page code in `theme/kadence-code/<site>/`). `tools/` holds the build tools.

## User's normal workflow

The user finishes a website first. When they say **“Update theme”**, update the Astra Child theme with the latest completed website and provide all Kadence page files for that website.

- Do not rebuild a separate child theme per brand.
- Do not replace the canonical theme with a single website's output.
- Preserve every previously integrated brand.
- If the latest completed website is unclear, ask which site to integrate.
- Do not ask the user to run commands. Claude runs available commands and checks.
- Do not merge unfinished website work. Convert/prepare the website first, then wait for “Update theme” before modifying the canonical theme.

## Theme source

`theme/astra-child/` (theme name **Astra Child**) is the source of truth. Update it incrementally and backward-compatibly. Code that is the same for every brand exists once — never copy it per brand.

- `brands/<brand>/brand.json`: label and prefix (the brand registry). `brands/<brand>/assets/`: generated site files. The site's settings are not in the theme: they go into `theme/kadence-code/<site>/<site>-import.json.gz`, imported in Customize → Website Brand → Import (`inc/import.php`). Optional `style.css` / `script.js`: only brand-specific CSS/JS.
- `inc/`: shared PHP — `brands.php` (registry, selector), `setup.php`, `class-brand.php` (the runtime every brand shares), `kit.php` (bootstrap, Kadence filters, CSS layers).
- `assets/kit/`: shared CSS/JS for converted pages.
- `blocks/<block-name>/`: shared custom blocks with their own CSS/JS; `blocks/register.php` registers each block for every brand (`<brand>/icon`, `<brand>/graphic`), always.
- `graphics/<brand>/<graphic-name>/`: generated graphics.
- No patterns in the theme. The generated footer, mega menu and shared-section block code is in `theme/kadence-code/<site>/patterns/`; the build puts it into the site's import file (`patterns` part), which WordPress (also the local one, `tools/dev/setup.sh`) imports, and "Update patterns" on import uses that.

## Styling and ownership rules

1. Use Kadence Block controls first for layout, spacing, typography, colors, backgrounds, borders, and responsive styling.
2. Add a custom class only when Kadence controls are insufficient.
3. For a class on a Kadence block, place its brand-specific CSS/JS in the matching brand folder.
4. A reusable block owns its own code and block-specific CSS/JS in `blocks/<block-name>/`.
5. A graphic owns its implementation and graphic-specific CSS/JS in `graphics/<brand>/<graphic-name>/`.
6. Avoid duplicate CSS/JS and broad selectors. JavaScript only when Kadence, WordPress, or Astra does not already provide the behavior.

## Brand selector

Appearance → Customize → Website Brand (`astra_child_brand`) chooses the active brand. Only that brand's CSS and JS should load. Brand assets must not be loaded for other brands. The selector must never control block registration: all custom blocks are globally registered and always available.

## Conversion and delivery

For each finished site, deliver every actual page as Kadence-compatible block markup, plus a `GUIDE.md` describing page sections, Kadence/custom block/graphic decisions, classes, and setup notes. Keep normal content editable in Kadence; do not turn entire pages into one HTML block or a static PHP template.

When the user says “Update theme”:
1. Identify the completed website (ask only if ambiguous).
2. Inspect its current source, `site.config.ts`, page list, assets, and graphic markers.
3. Convert every actual page to Kadence markup and produce its page files.
4. Merge only that brand's generated files (and any brand-specific CSS/JS) into `theme/astra-child/`.
5. Preserve existing brands and global blocks.
6. Verify the Customizer registry and enqueue logic: only the selected brand assets load, all blocks remain available.
7. Run PHP/JS/CSS checks and available WordPress validation. Never claim a test passed unless it ran.
8. Package the complete theme as `theme/astra-child.zip`.
9. Provide the updated theme ZIP, every page file for the newly integrated website, and its guide. Include a concise change summary and actual validation results.

There is one theme and no per-site theme. `npx tsx tools/cli.ts theme <site>` builds the site, converts the pages into `theme/kadence-code/<site>/` (`<page>.html`, `mega-menus/`, `GUIDE.md`), writes only that brand's generated files (`brands/<site>/assets` (always `css/site.css`, `css/<group>.css`, `css/pages/<page>.css`, the same under `js/`, plus `kit/` and `icons.svg`), `brands/<site>/brand.json` when new, `graphics/<site>/`) into `theme/astra-child/` (pattern code into `theme/kadence-code/<site>/patterns/`), raises the theme version, and packages `theme/astra-child.zip`. `tools/cli.ts package` only re-zips the theme. Theme runtime code (`inc/`, `blocks/`, `assets/kit/`) is edited directly in `theme/astra-child/`. Every update ends by delivering the ZIP. `tools/cli.ts dev <site>` runs the local WordPress (http://localhost:8088, admin/admin) with that ZIP and the brand selected.

## Before changing files

Read `README.md`, this file, `.claude/skills/convert-theme/SKILL.md`, the site's configuration, and `theme/astra-child/README.md`. Inspect the current code before modifying it. Never overwrite original website sources or delete existing brands.
