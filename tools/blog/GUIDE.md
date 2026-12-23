# Blog posts: one structure, one stylesheet, every website

Every blog post on every website (MultiVendorX, DualCube, Notifima, CatalogX, The Grey Parrots, VuloForm, VuloMail)
uses the same blocks and the same classes. The look comes from the theme: `assets/single-post/single-post.css`
in Astra Child. A post never carries its own colours, sizes or `<style>`.

- **Colours**: the website's Astra global colours (Customize → Global → Colors).
- **Corners**: Customize → Website Brand → **Blog corner radius (px)** (empty = 12px; small items use half).
- **Fonts**: the website's Astra typography.
- **Layout of the post page** (title, table of contents, related posts, share links): the theme's post template.
  Customize → Website Brand → **Blog post style**: Sidebar, Guide or Feature.

## The daily flow

1. **Write** the post in Markdown, in the format of `blog-template.md`. Either:
   - by hand, from `blog-template.md`; or
   - with ChatGPT (free) or any AI: paste `CHATGPT-PROMPT.md` and your draft, and it replies with the Markdown.
2. **Convert**: open `blog-builder.html` in any browser (offline, nothing is uploaded). Paste or drop the `.md` →
   **Convert** → look at **Preview** → **Copy code**.
   (Or send the `.md` to Claude: same result.)
3. **WordPress**: Posts → Add New → ⋮ (top right) → **Code editor** → paste → **Exit code editor**.
   Then from the Builder's top box: title, slug (Permalink), category, excerpt, featured image, and the VuloPilot
   focus keyword. Publish.
4. **Check** the post on a computer and a phone.

Needs on the website: **Kadence Blocks** (headings, boxes, cards, icon lists, buttons) and **VuloPilot** (SEO and
the FAQ block). Rank Math and Spectra are not used.

## The design step: every section a design that fits it, each design at most twice per post

The Builder (and the converter of existing posts) gives each section the design that matches what it IS, and uses
each design at most twice in a post. When a post has two sections of the same kind, the second gets the kind's other
design. **No section stays without a design:** when every fitting design is used up, the least used one comes again, and a
section that is only text gets one of its own sentences picked out ("Key point", "Remember" or "In short").
It is the same for every website: only the website's colours, fonts and corner radius differ.

| The section is … | First | Then | Then |
|---|---|---|---|
| titled points (reasons, features, options: "**Title** text") | icon cards (Kadence Sections with an icon, `b-reasons`) | term rows (`b-defs`) | Kadence cards (`b-cards`) |
| titled points under a heading about mistakes, risks, trade-offs | warning list (Kadence Icon List, `b-tradeoffs`) | `b-mistakes` | plain |
| steps (numbered, titled) | timeline (step cards in a Kadence Section, `b-switch`) | step cards (`b-cards-steps`) | `list-number` |
| a list of points | ticked grid (Kadence Icon List, `b-checks`) | plain list | |
| a to-do list ("Before you launch, check:") | check box (`background-white-list`) | ticked grid | plain |
| tags (items of 1–4 words) | `b-chips` | plain list | |
| questions | `b-ask` | `question-list` | plain |
| a note, tip, example | notice (Kadence Section, `b-notice`) | `b-callout` | plain |
| quoted lines | pull quote (`is-style-large`) | plain | |
| numbers (`::: stats`) | counters on a dark panel (Kadence Sections, `b-math`) | `b-stats` | |
| links only | link chips (Kadence Buttons, `b-links`) | plain | |
| titled check lists side by side | list cards (Kadence Sections, `b-listcards`) | plain | |
| tables | brand header (`b-compare`) | dark header (`b-compare-alt`) | lines (`b-compare-lines`), then plain |
| panels (`::: dark`, boxes) | `b-dark` / `b-box` | `b-outline` | plain |

Yes/No cells of a table become green / red / amber labels.

**Text that is easy to read.** One-line paragraphs in a row are joined into paragraphs of 2 to 5 sentences, and whole bold
sentences become normal text (at most three stay as highlights). "A: … / B: …" pairs become a side-by-side comparison,
"A → B → C" lines a row of connected labels. `statement`, `pull` and `key` appear once per post at most.

**A post starts with normal text.** The first paragraph is never made into a box, a card or a big coloured line. An old
`::: intro` becomes a normal paragraph, and posts that already have `b-intro` or `b-lead` show it as normal text.

**The full text stays.** The prompt keeps every section, example, list and FAQ of the draft: designs make a post easy to
read, not shorter text.

## What each section becomes

| Markdown | Block in WordPress | Class (Advanced → Additional CSS class) |
|---|---|---|
| paragraph | Paragraph | — |
| `## Heading` / `### Heading` | Kadence Advanced Heading (H2 / H3) | — (every H2 is in "On this page") |
| `- item` / `1. item` | List | — |
| table | Table | — |
| `> quote` + `— Name` | Quote (with citation) | — |
| `![alt](url "caption")` | Image | — |
| ```` ``` code ``` ```` | Code | — |
| `::: key` | Paragraph | `b-key` (the post's one highlighted line, used once) |
| `::: callout Label` | Kadence Section | `b-callout` (+ Paragraph `b-label`) |
| `::: box Title` | Kadence Section | `b-box` |
| `::: dark Label` | Kadence Section | `b-dark` |
| `::: checklist Label` | Kadence Section + List | `background-white-list` + List `b-checklist` (✓) |
| `::: checks` | List | `b-checklist` (☐) |
| `::: ask` | Kadence Section | `b-ask` (questions as Q1, Q2 …) |
| `::: mistakes` | Kadence Section | `b-mistakes` (red ×) |
| `::: numbers` | Numbered list | `list-number` |
| `::: timeline` | Numbered list | `b-timeline` |
| `::: steps` | Numbered list | `b-steps` (cards with arrows) |
| `::: questions` | Numbered list | `question-list` (two-column cards) |
| `::: chips` | List | `b-chips` |
| `::: cards` | Kadence Row Layout → Sections | Row `b-cards`, each Section `b-card` |
| `::: stats` | Kadence Row Layout → Sections | Row `b-stats`, each Section `b-stat`, number Paragraph `b-stat-n` |
| `::: proscons` | Kadence Row Layout → 2 Sections | Row `b-proscons` (first green, second red) |
| `::: columns` | Kadence Row Layout → Sections | — |
| `::: compare` | Table | `b-compare` (brand header, bold first column) |
| `::: image Title` | Image | `blog-image-background` (framed, caption with a bold title) |
| `::: video` | Embed (YouTube/Vimeo) or Video | — |
| `::: takeaways` | Kadence Section | `b-takeaways` (dark card, ✓ list) |
| `::: faq Title` | Kadence Advanced Heading (H2) + **VuloPilot FAQ** | — (the FAQ block also adds FAQ schema; styled by the VuloPilot plugin itself, not the theme) |
| `::: html` | Custom HTML | — (only when nothing else fits) |
| `::: pick` | Kadence Section grid of cards | `b-pick`: "If you need … → **Pick**" per `-` item; a `★` first highlights one |
| `::: links Label` | Kadence Buttons | `b-links`: `-` items, each one `[Text](url)` |

`blog-sections.html` is `blog-template.md` converted: paste it into a draft post to see every section on a website.

## Designs added automatically

Converting a post (the Builder, or Claude) also picks a look for common patterns, each look **at most twice per post**
so no two sections look the same; when a post has more lists than looks, short lists become one line
("Zones · Distance · Weight") instead of bullets:

| Pattern in the post | Look (class) |
|---|---|
| short lists | tiles `b-tiles`, numbered pillars `b-pillars`, dark band `b-band`, tick card `b-ticks`, arrow strip `b-strip`, tags `b-chips` |
| "0–5 km → ₹50" lists | rate rows `b-pairs` |
| "Same-day → next-hour → instant" | connected chips `b-flow` |
| sentences in parallel ("A B2B marketplace …", "A rental marketplace …") | small cards `b-minis` |
| a whole-bold sentence | big statement `p.b-statement` |
| repeated "Layer 01 / Stage 1 + title + list" groups | one grid of cards `b-layers` |
| "**Term** text" rows | accent cards `b-defs` |

## More section designs (reusable, any post length)

Each is a Kadence Section / Row with a class the theme styles (no extra plugin). **A design appears at most 2 times in
one post**: the Builder counts them and, for a section it designs itself, picks a design not used yet first.
Lists are not left as plain bullets: they become a design (cards, tiles, terms, rows).

| Markdown | Look (class) | Use for |
|---|---|---|
| `::: tldr` | dark "in short" band `b-tldr` | summary |
| `::: define Term` | definition card `b-define` | a term |
| `::: example Label` | dashed example box `b-example` | scenario, case |
| `::: formula` | big centred equation `b-formula` | formula, rule of thumb |
| `::: myth` | red/green pair `b-myth` | myth vs fact |
| `::: beforeafter` | pair joined by an arrow `b-ba` | before / after |
| `::: versus` | pair with a VS badge `b-vs` | A vs B |
| `::: duel` | one split card, light/dark halves, VS seal `b-duel` | A vs B, short |
| `::: faceoff` | stacked sides with a VS rule `b-faceoff` | A vs B, longer text |
| `::: matchup` | ✕ worse side vs ✓ better side `b-matchup` | wrong way vs right way |
| `::: dosdonts` | ✓ / ✕ rows `b-dd` | do and don't |
| `::: story` | problem → fix → result `b-story` | case story |
| `::: expert Name, Role` | quote with an initial avatar `b-expert` | a person's quote |
| `::: quotewall` | 2–3 quote cards `b-wall` | short quotes |
| `::: bignumber` | one huge number on dark `b-bignum` | the key number |
| `::: meter` | horizontal bars `b-meter` | percentages |
| `::: scorecard` | score bars `b-score` | ratings |
| `::: glossary` | term / meaning rows `b-gloss` | statuses, labels, short definitions |
| `::: terms` | glossary cards `b-terms` | terms |
| `::: spotlight` | feature panel with a button `b-spotlight` | a mid-post offer |
| `::: numcards` | big-number cards `b-numcards` | numbered ideas |
| `::: split Title` | title left, text right `b-split` | one short topic |
| `::: matrix` | 2 × 2 quadrants `b-matrix` | priority grid |
| `::: funnel` | narrowing bars `b-funnel` | stages |
| `::: plans` | price cards `b-plans` | plans |
| `::: media Title` | picture beside text `b-media` | picture + text |
| `::: rail` | vertical numbered rail `b-rail` | a path |
| `::: statement` | big sentence `b-statement` | the main claim |
| `::: process` | chevron flow `b-process` | 3–6 very short steps |
| `::: journey` | dots on a line `b-journey` | stages |
| `::: stairs` | rising steps `b-stairs` | levels |
| `::: chain` | connected cards `b-chain` | linked stages |
| `::: howto` | numbered action rows `b-howto` | instructions |
| `::: fields` | setting · meaning · example rows `b-fields` | settings, fields |
| `::: topics` | stacked topic cards `b-topics` | "What is X?" runs |
| `::: tip` / `warning` / `danger` | green / amber / red note `b-tip` `b-warn` `b-danger` | notes |
| `::: qa` | question mark card `b-qa` | one question, one answer |
| `::: guide` | "In this guide" chips `b-guide` | what the post covers |
| `::: impacts` | numbered cards on a dashed line `b-impacts` | consequences |
| `::: stages` | stage cards with a top bar, two groups and a legend `b-stages` | a process in stages |
| `::: codenote` | dark code bar + explanation `b-codenote` | what a function returns |
| `::: causes` | numbered cause cards with a tag `b-causes` | causes of a problem |
| `::: ifthen` | "If" cases side by side `b-ifthen` | what a result means |
| `::: outcomes` | status pills + meaning `b-outcomes` | test results |
| `::: routes` | two flows compared `b-routes` | default vs better way |
| `::: numgrid` | numbered tiles, last one dark `b-numgrid` | short steps |
| `::: record` | dark window of `Key: value` lines `b-recordwin` | DNS records, config |
| `::: important` | amber note `b-important` | an important note |
| `::: ticket` | questions with ? badges `b-ticket` | questions for a host / support |
| `::: pull` | banner quote `b-pull` | the sentence to remember |
| `::: toggles` | settings with switches `b-toggles` | settings |
| `::: trio` | big-name term cards `b-trio` | SPF / DKIM / DMARC |
| `::: checkpoints` | numbered "term · question" rows `b-checkpoints` | what to check |
| `::: dashboard` | dark list with dots `b-dash` | what to look at |

**Headings:** main headings (H2) have no numbers. The H3s under one H2 that are a series ("10 ways to fix …", "6 steps",
mistakes, tips) get a badge from the theme: "FIX 01/10", "STEP 1", "01/10" (classes `b-series b-of-<n>`,
`b-series-fix` / `b-series-step`); a number typed in the title ("1.", "Step 1:") is removed.

**Not a fixed order:** the design step chooses each section's design from what the content is (causes, consequences,
questions for a host, a DNS record, settings, "If …" cases, SPF/DKIM terms …) and, where several designs fit, tries
them in an order that comes from the post's own text, so two posts with the same structure do not look the same.

**Look budget per post:** at most 2 card-style groups (cards, numbered cards, terms, topics, reasons, tiles, ticks …) and 2 designed tables. Any further ones are drawn flat, without boxes: columns under a rule (`b-marks`), numbered rows (`b-edit`) or a ruled list (`b-ruled`), and when those are used up, the least used design again.

Content that is too big for a design (lists, tables, long text inside a step, example, definition or card) is left as normal headings and text; cards with lists or long text become two-per-row `b-cards-rich`.

Added automatically when converting plain text: "For example …" → `b-example`; "A = B × C" → `b-formula`;
"Myth: … Fact: …" → `b-myth`; "73% of …" → `b-bignum`; "**Term** is …" → `b-define`; an H3 with one or two short
paragraphs → `b-split`; two or more "H3 + short paragraphs" in a row → `b-topics`; "**Setting:** text" + "Example: …" lines → `b-fields`; three or more short paragraphs in a row → `b-lines` / `b-stack` (rows); a short sentence between long paragraphs → `b-point`; a "Do / Don't" pair of lists → `b-dd`; steps written as several 2-item numbered lists → one `b-rail`; plain "title + text" columns → `b-terms`; a numbered list → `b-howto` / `b-process` / `b-journey` / `b-stairs` / `b-chain`.

## Editing a post later

Everything stays editable in the block editor: click the text and type. A box is a Kadence **Section**: its class is
under Advanced → Additional CSS class(es). To add a new box by hand: add a Section (or a Row Layout for cards), then
give it the class from the table. Don't set colours or sizes in the block's own controls: the theme's look then
stays the same on every post.

## Existing posts (all websites)

`<site>/<slug>.html` (one folder per website) is every live post converted into this structure; `<site>/README.md`
lists them with their links. To switch a post: open it → ⋮ → Code editor → select all → paste the file → Exit code
editor → Update. Posts designed by hand (`tools/blog/drafts/<site>/<slug>.html`) are kept as they are.
Pictures that a website drew with HTML (app windows, logs, bars on VuloMail and VuloForm) cannot
become blog sections: README.md lists each one per post. Replace them with an image if the post needs them.
