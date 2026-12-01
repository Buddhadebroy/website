# VuloPilot — design tokens

## Brand spec (from the original `details` note)
- Brand color: `#002991`
- SVG tools used for the logo: https://www.vectorizer.io, https://editsvgcode.com

## Full token set (`archive/astra-theme/vulopilot-astra-child/assets/css/root-vars.css` — matches the spec)
- Background `--bg:#f5f7fc`, surface `--surface:#ffffff`
- Ink `--ink:#0a1230`, muted `--muted:#5d6784`, line `--line:#e1e6f2`
- Brand blue "sage" `--sage:#002991` (matches spec), soft `--sage-soft:#dfe7fb`
- Apricot `--apricot:#f91305b8`/soft `#fde4e1`, lilac `--lilac:#4c6fd1`/soft `#e4eafa`, rose `--rose:#d8362b`, flare `--flare:#ff5d50`
- Theme shorthand vars: `--theme-color:#002991`, `--theme-second-color:#ff5d50`, `--border-radius:0.25rem`
- Motion: `--vp-ease`, `--vp-spring`, `--vp-soft-spring` (gentle overshoot for the mega menu)

## Font
- **Plus Jakarta Sans** (`--font-jakarta`). No font family was given in the brand spec note; this comes from the live theme's CSS.

## Logo
Consolidated from a flat pile of loose files into `Logo/`: `vulopilot-logo.png` (+ `-ink`, `-reverse`, `-white` variants), `vulopilot-mark.png`/`.svg` (+ `-ink`, `-reverse`, `-white` variants). The whole previous `old logo/` set (black/white full-logo svgs, two Vectorizer.io exports) was kept, moved to `Logo/source/old-logo/` rather than deleted — unclear which of those predates the current `vulopilot-logo*`/`vulopilot-mark*` set, flagging rather than guessing. `.psd` source files (`bannerrss.psd`, `brand-icon.psd`, `brand-logo.psd`) moved to `Logo/source/`.

No live `websites/vulopilot/` site exists yet in the builder pipeline, so there is nothing to wire a logo into.
