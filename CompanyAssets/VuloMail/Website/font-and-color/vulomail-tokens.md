# VuloMail — design tokens

## Brand spec (from the original `Details` note)
- Brand color: `#003bcd`
- Light color: `#0063fc`
- Font family: **Nunito**, weight 700

## Full token set (`archive/astra-theme/vulomail-astra-child/assets/css/root-vars.css` — matches the spec)
- Paper `--paper:#f7f4ee`, deep `--paper-deep:#efe9df`, surface `--surface:#ffffff`
- Ink `--ink:#13141b`, soft `--ink-soft:#4b4c58`, muted `--ink-mute:#85858f`
- Lines `--line:#e4ddd1`, strong `--line-strong:#d3cabb`
- Blue `--blue:#003bcd` (matches spec), light `--blue-light:#0063fc` (matches spec), soft `--blue-soft:#e0e9ff`
- Status: red `#e5482c`/soft `#fde6df`, green `#17936a`/soft `#dcf3ea`, amber `#d99a12`/soft `#fbf0d4`/ink `#9a6b00`/deep `#6d4c00`
- Code block: bg `#14151c`, line `#2a2b36`, text `#e6e3dc`
- Misc: star `#f5b301`, paid `#e0a92e`, traffic-light red/amber/green `#ff5f57`/`#febc2e`/`#28c840`

## Typography
- Body/heading font: **Nunito** (`--font-nunito`) + **Geist Mono** for code — matches the spec. Loaded via
  Google Fonts (see `inc/setup.php`'s font URL).
- Built with Tailwind utility classes (standard 16px-root scale): `text-xs 12px, text-sm 14px, text-base 16px,
  text-lg 18px, text-xl 20px, text-2xl 24px, text-3xl 30px, text-4xl 36px, text-5xl 48px, text-6xl 60px`.
- Hero H1 is `text-5xl` (48px) by default, stepping up to `text-6xl` (60px) at larger breakpoints.

## No live website yet
There's no `websites/vulomail/` in the builder pipeline — this theme hasn't been turned into a static HTML
site in this project, so there's nothing to wire a logo into yet. Everything above comes from the original
hand-made theme at `archive/astra-theme/vulomail-astra-child/`.

## Logo
`Logo/brand-logo.png` (wordmark), `Logo/brand-icon.png` + `Logo/brand-icon.svg` (mark only). Source file: `Logo/source/brand-logo.psd`.
Two extra images (`image (9).png`, `image (10).png`, 1536×1024 — not logo-shaped, likely marketing/mockup renders) were moved to `Website/misc/` rather than `Logo/` since they aren't the brand mark.
