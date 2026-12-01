# Notifima — design tokens

## Brand spec (from the original `font-and-color` note)
- Font family: **Nunito**
- Primary color: `#852AFF`
- Heading color: `#1E293B`
- Body text color: `#1E293B`

## What the live site actually uses (`websites/notifima/assets/css/notifima.css` `:root`)
- Primary `#852aff` (`--ast-global-color-0` / `--p`, matches the spec exactly), dark `#6c12e8` (`--p-d`), light `#a463ff` (`--p-l`)
- Primary tints: `#f5eeff` `#ebdcff` `#d6b8ff`
- Heading `#1e293b` (`--ast-global-color-2` / `--head`, matches spec), body text `#334155` (`--ast-global-color-3` / `--txt`, close to spec's `#1E293B`)
- White `#fff`, tint `#f0f4fe`, dark `#111`, line `#d1d5db`
- Muted `#64748b`, status: ok `#10b981`/`#dcfce7`, bad `#e11d48`/`#ffe4ea`, amber `#f59e0b`
- **Font actually loaded is "Outfit"**, self-hosted via `assets/fonts/outfit-*.woff2`, not Nunito as the spec says — flagging the mismatch rather than guessing which is correct.
- Radius: `--r-s:10px --r:16px --r-l:24px --r-xl:32px --pill:999px`. Spacing: `--sec:104px --gap:20px`.

## Logo
`Logo/brand-logo.png` (12877×2789, wordmark+icon combined), `Logo/favicon.png`. Source file: `Logo/source/notifima logo.ai`.
