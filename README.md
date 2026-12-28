# Brand websites + Astra Child theme

## Layout

```
CompanyAssets/<Brand>/     brand source files: logos, website images, fonts and colours
website/<site>/            the static HTML websites (src/ → built pages); GitHub Pages publishes this folder
theme/astra-child/         the WordPress theme "Astra Child": one theme for every brand
theme/astra-child.zip      the installable theme (generated, not in git)
theme/kadence-code/<site>/ Kadence block code (generated, not in git): <page>.html, mega-menus/, GUIDE.md
tools/                     the build tools (site build, Kadence conversion, theme packaging, local WordPress)
```

## Normal workflow

1. Build or finish a website in `website/<site>/`.
2. Tell Claude Code **“Update theme.”**
3. Claude converts every page to Kadence block markup, writes that brand's files into `theme/astra-child/`, validates, and delivers `theme/astra-child.zip` and the page files and guide in `theme/kadence-code/<site>/`.

If more than one website could be the finished one, Claude asks which. You do not need to run commands.

## Run a website on your computer

Each website has its own port (`tools/lib/ports.ts`), clear of the ports zyra and vulolabs-pro use. `npm run env:all` starts all of them; Ctrl+C stops.

| Website | Command | Address |
|---|---|---|
| catalogx | `npm run env:catalogx` | http://localhost:4101/ |
| dualcube | `npm run env:dualcube` | http://localhost:4102/ |
| multivendorx | `npm run env:multivendorx` | http://localhost:4103/ |
| notifima | `npm run env:notifima` | http://localhost:4104/ |
| purnendudash | `npm run env:purnendudash` | http://localhost:4105/ |
| thegreyparrots | `npm run env:thegreyparrots` | http://localhost:4106/ |
| vuloform | `npm run env:vuloform` | http://localhost:4107/ |
| vulolabs | `npm run env:vulolabs` | http://localhost:4108/ |
| vulomail | `npm run env:vulomail` | http://localhost:4109/ |
| vulopilot | `npm run env:vulopilot` | http://localhost:4110/ |
| techmonastic | `npm run env:techmonastic` | http://localhost:4111/ |
| purnendudash-new | `npm run env:purnendudash-new` | http://localhost:4112/ |

These are the HTML websites. WordPress versions run in Docker, one per website (login admin / admin). The first start installs it and creates the pages; later starts keep your edits. Add `:stop` to stop one.

| WordPress | Command | Address |
|---|---|---|
| catalogx | `npm run wp:catalogx` | http://localhost:4201/wp-admin/ |
| dualcube | `npm run wp:dualcube` | http://localhost:4202/wp-admin/ |
| multivendorx | `npm run wp:multivendorx` | http://localhost:4203/wp-admin/ |
| thegreyparrots | `npm run wp:thegreyparrots` | http://localhost:4206/wp-admin/ |
| vuloform | `npm run wp:vuloform` | http://localhost:4207/wp-admin/ |
| vulomail | `npm run wp:vulomail` | http://localhost:4209/wp-admin/ |
| vulopilot | `npm run wp:vulopilot` | http://localhost:4210/wp-admin/ |

## The theme

See `theme/astra-child/README.md`. In short: Appearance → Customize → **Website Brand** selects the brand; only that brand's CSS, JS, header and footer load. Every brand's blocks (Icon, Graphic) stay available. All brands share one runtime; a brand folder holds only its generated site files and, optionally, a hand-written `style.css` / `script.js`.

Read `CLAUDE.md` and `.claude/skills/convert-theme/SKILL.md` for the conversion and delivery rules.
