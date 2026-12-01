# CatalogX — design tokens

## Brand spec (from the original `font-and-color` note)
- Font family: **Quicksend**
- Primary color: `#5C2EDE`
- Secondary color: `#AD38E2`
- Text color: `#1E293B`

## What the live site actually uses (`websites/catalogx/assets/css/catalogx.css` `:root`)
- Primary `#5e2ede` (`--p`, matches the spec), hover/dark `#4a1fc0` (`--p-d`), darkest `#2b1475` (`--p-dd`)
- Primary tints: `#f5f2ff` `#ece6ff` `#d9cdff` `#b9a4fb`
- Ink (text) `#16112e` (`--ink`), secondary `#3d3758` (`--ink-2`), muted `#6b6684` (`--mut`) — darker than the spec's `#1E293B`
- Lines `#e7e4f0` (`--line`) / `#f0eef6` (`--line-2`); background `#fff` / soft `#f8f7fc`
- Status: ok `#14915a`/`#e3f6ec`, warn `#b26b00`/`#fff1d6`, bad `#c43d3d`/`#fde8e8`, blue `#2463eb`/`#e6eefe`
- Accent tints: pink `#fbe9ef`, peach `#fff0e3`, mint `#e7f6ef`, lavender `#f1ecff`, sky `#e7f1fd`
- **Font actually loaded is "Jakarta" (Plus Jakarta Sans)**, self-hosted via `assets/fonts/plus-jakarta-sans-*.woff2`, not Quicksend — flagging the mismatch rather than guessing which is correct.
- No secondary color (`#AD38E2`) appears anywhere in the live CSS.
- Radius: `--r-xs:4px --r-sm:6px --r:8px --r-lg:10px`. Spacing: `--pad:24px --gap:16px --sec:80px --sec-sm:56px --head-gap:40px`.

## Logo
`Logo/brand-logo.png` (4532×1083, wordmark+icon combined), `Logo/favicon.png`. Source file: `Logo/source/logo.ai`.
