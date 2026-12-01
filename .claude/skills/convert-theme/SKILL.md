---
name: convert-theme
description: Convert one of the user's HTML websites (websites/<site>/) into a WordPress delivery - the Astra child theme zip, the Kadence block code for every page, and a GUIDE.md listing every page's sections, graphics and animations. Use when the user says "convert theme", "convert <site>", "make the theme for <site>", or asks for the zip and Kadence code. The user does not run npm commands; Claude runs the builder.
---

# Convert theme

The user builds the HTML website. When they ask to convert it, you run the builder and hand them a finished
delivery folder. They never run `npm` or `tsx` themselves, so don't tell them to.

## 1. Which site
- Sites are folders in `websites/` that have a `site.config.ts` (`npx tsx builder/cli.ts list` prints them).
- Take the site from the prompt ("convert theme multivendorx"). If it's missing or matches more than one site, ask.

## 2. Don't clash with another session
Builds write to `child-themes/<site>/` and clear it first, so two builds of the same site at once break each other.
- Run `ListAgents`. If another session in this repo is busy, message it to say you're about to build `<site>`, and wait until it's idle.
- Never run two builds yourself at the same time.

## 3. Build
```
npx tsx builder/cli.ts theme <site>
```
This builds the HTML site, the Kadence code and the theme zip, and raises the theme version (2.0.8 → 2.0.9).
Add `--keep-version` only if the user asks to keep the version. It takes a few minutes, so use a long timeout.
If it fails, read the error, fix the cause in `builder/`, and build again. Don't hand over a broken build.

## 4. Check the build
- The newest `child-themes/<site>/theme/*.zip` exists.
- Unzip it into the scratchpad and run `php -l` on every `inc/*.php` and `graphic/**/*.php`.
- `child-themes/<site>/kadence/manifest.json` lists every page, and each `pages/<page>.html` exists and isn't empty.
- The build log printed no `✗` or warning lines. Mention any warnings to the user.

## 5. Guide
```
npx tsx builder/guide.ts <site>
```
This writes `child-themes/<site>/GUIDE.md`, which covers:
- install steps
- the page table: title, slug and Kadence code file
- each page's sections in order, with the graphic blocks in each section and which sections animate

The graphics are already inside the Kadence code, and the animations come from the theme's CSS and JS, so nothing has to be added by hand. The guide says so.

## 6. Hand over
Reply with:
- the folder `child-themes/<site>/` and the three things in it, as clickable links:
  - `theme/<zip>`
  - `kadence/pages/`
  - `GUIDE.md`
- the numbers: pages, sections, graphics, theme version
- anything that failed or looked wrong

Don't paste the Kadence code into the chat (pages are hundreds of KB). If the user asks for one page's code, give the path. Paste only small pieces they ask for.

## Optional: local check
Only if the user asks to see it running: `npx tsx builder/cli.ts dev <site>` (WordPress on http://localhost:8088, admin / admin). That's a second build, so the same clash rule applies.
