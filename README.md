# Brand websites + Astra Child theme

## Layout

```
CompanyAssets/<Brand>/     brand source files: logos, website images, fonts and colours
website/<site>/            the static HTML websites (src/ → built pages); GitHub Pages publishes this folder
theme/astra-child/         the WordPress theme "Astra Child": one theme for every brand
theme/delivery/            what Claude hands over (generated, not in git):
  astra-child/astra-child.zip   the installable theme
  <site>/kadence/<page>.html    Kadence block code for every page
  <site>/GUIDE.md               setup guide
tools/                     the build tools (site build, Kadence conversion, theme packaging, local WordPress)
```

## Normal workflow

1. Build or finish a website in `website/<site>/`.
2. Tell Claude Code **“Update theme.”**
3. Claude converts every page to Kadence block markup, writes that brand's files into `theme/astra-child/`, validates, and delivers the theme ZIP, the page files and the guide from `theme/delivery/`.

If more than one website could be the finished one, Claude asks which. You do not need to run commands.

## The theme

See `theme/astra-child/README.md`. In short: Appearance → Customize → **Website Brand** selects the brand; only that brand's CSS, JS, header and footer load. Every brand's blocks (Icon, Graphic) stay available. All brands share one runtime; a brand folder holds only its generated site files and, optionally, a hand-written `style.css` / `script.js`.

Read `CLAUDE.md` and `.claude/skills/convert-theme/SKILL.md` for the conversion and delivery rules.
