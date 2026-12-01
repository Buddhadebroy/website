---
name: convert-theme
description: Turn one of the user's finished HTML websites (websites/<site>/) into the WordPress delivery - the Astra child theme zip, Kadence block code for every page, and GUIDE.md (every page's sections, which hold graphics, what animates). Use when the user says "give me the zip", "convert theme", "convert <site>", "make the theme for <site>", or asks for the Kadence code. The user never runs commands; Claude does.
---

# Convert theme

The user makes the website with Claude. When it's finished they ask for the zip, and you hand over
`delivery/<site>/`. Never tell them to run npm, tsx or docker.

## 1. Which site
- Sites are folders in `websites/` with a `site.config.ts` (`npx tsx tools/cli.ts list`).
- Take it from the prompt. If it's missing or ambiguous, ask.

## 2. Don't clash with another session
A build clears `delivery/<site>/kadence/` and the theme staging folder. Run `ListAgents`; if another session in this
repo is busy, message it before building and wait until it's idle. Never run two builds at once.

## 3. Build (writes everything, including GUIDE.md)
```
npx tsx tools/cli.ts theme <site>
```
- Raises the theme version (2.0.9 → 2.0.10). Add `--keep-version` only if the user asks.
- Takes a few minutes, so use a long timeout.
- If it fails, find the cause in `tools/`, fix it, and build again. Don't hand over a broken build.

## 4. Check
- `delivery/<site>/<slug>-<version>.zip` exists, and only one zip is there.
- Unzip it into the scratchpad and run `php -l` on every `inc/*.php` and `graphic/**/*.php`.
- `delivery/<site>/kadence/<page>.html` exists and isn't empty for every page in `delivery/<site>/.build/manifest.json`.
- `delivery/<site>/GUIDE.md` exists.
- The build log has no `✗` lines. Report any warnings to the user.
- Optional, if the user asks to see it running: `npx tsx tools/cli.ts dev <site>` → http://localhost:8088
  (admin / admin). This is another build, so the same clash rule applies.

## 5. Hand over
Short reply, with clickable links:
- the zip `delivery/<site>/<zip>`
- the Kadence code folder `delivery/<site>/kadence/`
- `delivery/<site>/GUIDE.md`
- the numbers: pages, graphics, theme version
- anything that failed or looked wrong

Remind them in one line that the graphics and animations are already in the Kadence code: GUIDE.md only shows where
they are. Don't paste page code into the chat (pages are hundreds of KB) unless they ask for a small piece.

## Graphic or Kadence?
That's decided in the HTML, not here: elements with `data-graphic` (or a class in `graphics: [...]` in
`site.config.ts`) become graphic blocks; everything else becomes Kadence blocks. If the user wants a section switched,
change the HTML or the config, then build again.
