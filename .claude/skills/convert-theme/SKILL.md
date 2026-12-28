---
name: convert-theme
description: Integrate the latest completed website into the Astra Child theme (theme/astra-child/) when the user says “Update theme”; produce all Kadence page files and the updated installable theme ZIP.
---

# Update the Astra Child theme

When the user says **“Update theme”**, use this skill. The user expects Claude to do the work and deliver the files; never tell the user to run commands.

## 1. Identify the website
- Inspect `website/` and its `site.config.ts` files.
- Use the website explicitly named in the current request.
- If not named, infer the latest completed site from the current work and repository changes only when unambiguous; otherwise ask which site.
- Do not merge an unfinished site.

## 2. Inspect before changing
Read `CLAUDE.md`, `README.md`, this skill, the selected site's configuration and source, and `theme/astra-child/README.md`.
Inspect the full page inventory, assets, scripts, CSS, `data-graphic` markers, and existing theme code. Preserve original website source files.

## 3. Convert all pages
Use existing tools where useful, but adapt them as needed so the canonical theme is updated rather than generating a standalone per-site child theme.
- Produce Kadence-compatible markup for every actual page.
- Use Kadence controls first for normal layout and styling.
- Add classes only for styling Kadence cannot provide.
- Keep custom block and graphic decisions consistent with the user's explicit instructions and source markers.
- Keep normal content editable; never convert a whole page into one HTML block or static PHP template.

## 4. Integrate into the canonical theme
`theme/astra-child/` is the only theme source of truth. Merge changes incrementally; never recreate it from a single site or remove existing brands.

- Add/update `brands/<brand>/style.css` and `script.js` only for brand-specific CSS/JS.
- CSS/JS for classes used on Kadence blocks goes in that brand folder.
- Register reusable custom blocks globally in `blocks/`; blocks must always be available across all brands.
- Keep block-specific implementation and CSS/JS together in `blocks/<block-name>/`.
- Keep graphic-specific implementation and CSS/JS together in `graphics/<brand>/<graphic-name>/`.
- Keep shared PHP in `inc/` (every brand uses the one runtime in `inc/class-brand.php`; never add per-brand PHP copies). A new brand needs only `brands/<brand>/brand.json`, which the converter writes.
- Avoid duplicated CSS/JS; use narrow class scopes.
- No hardcoded colours or fonts: the build turns every colour into an Astra global colour (or a mix), or a brand colour (`--kit-color-N`), and every font stack into `--kit-font-*`, all editable in the Customizer (`tokens` in the import file). Check the build log line "tokens: …" and that no colour literals remain.
- The primary button class follows Customize → Global → Buttons (`buttons` in the import file; set `theme.primaryButton` in `site.config.ts` when it is not btn-primary/btn-p). Other buttons are styled once by their class; button blocks carry only the class.
- Same-design sections on several pages become one synced pattern "<Brand>: <title>" with the first page's text (`tools/kadence/shared.ts`). For a new website use the strict mode, `theme.shareSections: { parts: { "<class>": "<pattern name>" } }`: it also compares FAQ questions, links and pictures, so a page never gets another page's content.
- Block choices follow the user's dualcube.com pages: FAQ → VuloPilot FAQ block `vulopilot/faq` with the class kit-faq (`mappers/faq.ts`; shared basics `assets/kit/faq.css`, the look as `--faq-*` variables in the brand's style.css). Never Rank Math or Spectra blocks; blog cards → Kadence Posts with a class (`posts` per page in site.config.ts); equal card grids → Kadence Row with real columns (`mappers/gridrow.ts`); tables → Table block (`mappers/table.ts`); repeated sections → synced patterns.
- After a build run `tools/cli.ts check <site>` and look at every page with a large difference: a class can be reused for something else on another page.
- Keep JavaScript only for interactions not already provided by Kadence, WordPress, or Astra.

## 5. Brand selector
The Customizer brand selector must list registered brands and persist the selected brand. Only the selected brand's stylesheet and script may be enqueued. Never condition custom block registration on the selected brand. Verify correct URLs, filesystem paths, enqueue dependencies, and editor CSS behavior.

## 6. Validate and package
- Check page count against the site's actual configured page list.
- Verify every page has non-empty Kadence markup and the guide.
- Run available PHP syntax checks and relevant converter/build checks.
- Verify brand assets, global block registration, and the selected-brand loading logic.
- Test in local WordPress if configured. Report only tests that actually ran.
- Build `theme/astra-child.zip` from the complete theme source.
- Deliver the updated ZIP, all Kadence page files for the integrated site, in `theme/kadence-code/<site>/` (with its `GUIDE.md`).
- Summarize added/changed brand assets, blocks, graphics, page count, and validation outcomes.

Do not delete old theme ZIPs, alter source website files, or claim the theme is fully tested when only static checks were performed.
