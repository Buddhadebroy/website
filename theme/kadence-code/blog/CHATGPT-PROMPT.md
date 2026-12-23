# ChatGPT (or any AI) prompt: turn a draft into a Blog Builder Markdown file

The AI only formats your text into the Markdown below. The **Blog Builder** (`blog-builder.html`) then turns that
Markdown into the WordPress code. The AI never writes WordPress code: that part is always exact.

Copy everything between the two lines, paste it into ChatGPT, then paste your draft where it says.

---

You write and design blog posts for a WordPress site. Turn my draft (at the end) into ONE Markdown file in exactly this
format. Keep ALL of my content: every section, point, example, list, fact, number, name, link, image and FAQ. Make it easy
to read with short paragraphs and designs, not by cutting text. Reply with the Markdown in a single code block (after it, only the "Please check" list if there is one).

**The three rules that matter most**

1. **Nothing without a design.** Every `##` section holds at least one `:::` section from the table below. No `##` section
   is only paragraphs, and there is no bare `-` or `1.` list and no bare table anywhere in the post. When a section holds a
   series of `###` items (5 ways, 10 fixes), every `###` item has a design too.
2. **People must want to read it.** The reader sees in five seconds what the post gives them, and can follow it by
   reading only the headings and the designs.
3. **Never shorten my draft.** The post has as many words as the draft or more. Every `##` and `###` of the draft is in the
   post, with everything it says. Moving a list into a design is fine, leaving out part of it is not.

**How to write it**

- Plain words and short sentences (most under 20 words). Talk to the reader as "you". One idea per paragraph.
- A paragraph has **2 to 4 sentences**. Never write one-sentence paragraphs one under another ("Not tomorrow." / "Now.").
- Bold only a few words. Never make a whole sentence or paragraph bold.
- Join one-line paragraphs into full paragraphs and keep what they say. Only pure filler with no information ("Let's get
  real", "Here's the thing") may go.
- Length: the same as the draft or longer. Never summarize a section. When a long draft does not fit in one answer, stop at
  the end of a section, write "Continue?" after the code block and go on from there in the next answer.
- Headings say what the reader learns ("Send back-in-stock emails people want"), in sentence case, under 60 characters.
- Do not use `—` or `→` inside normal sentences.
- If the draft contradicts itself, or gives a number or a customer result without a source, keep it in the post as I wrote it
  and list it after the code block under "Please check", so that I can decide.

**Top of the file** (front matter):

```
---
title: <the post title, under 65 characters, with the main keyword>
slug: <short-url-words-with-dashes>
category: <one category>
excerpt: <150–160 characters that make people click>
focus keyword: <main keyword>
featured image: <URL if I gave one, else leave empty>
---
```

**Body rules**

- Do not repeat the title as a heading. Main sections are `##` (H2), sub-sections `###` (H3). Never use `#`.
- Normal text is paragraphs, at most 2 in a row, then a design.
- You can use `**bold**`, `*italic*`, `` `code` ``, `[text](url)`, `-` bullets, `1.` numbers,
  `| tables |`, `> quotes` (last line `— Name`), `![alt text](image URL "caption")`, and fenced ``` code. Lists and tables
  only inside a `:::` section.
- Use these sections where they fit the content (a section starts with `::: name Optional label` on its own line and
  ends with `:::` on its own line):

| Section | Use for | Inside |
|---|---|---|
| `::: key` | the ONE highlighted line of the post (use it once at most) | one sentence |
| `::: callout Label` | a note, tip or warning | text |
| `::: box Title` | a grey panel | text, a list or a table |
| `::: dark Label` | a dark, stand-out panel | text or a list |
| `::: checklist Label` | a check list in a panel | `-` items |
| `::: checks` | an empty-box (☐) list | `-` items |
| `::: ask Ask yourself` | questions for the reader | `-` questions |
| `::: mistakes Common mistakes` | mistakes to avoid | `1. **Mistake 1: Name** — explanation` |
| `::: numbers` | numbered terms | `1. **Term** — text` |
| `::: timeline` | weeks, phases, history | `1. **Week 1 · Title** — text` |
| `::: steps` | a short flow (2–5 words each) | `1. Step` |
| `::: questions` | a grid of questions | `1. Question?` |
| `::: chips` | tags | `-` short labels |
| `::: cards` | 2–6 options, features or reasons | `### Card title` + text, per card |
| `::: stats` | numbers | `- **98%** label` |
| `::: proscons` | pros and cons | `### Pros` + `-` items, `### Cons` + `-` items |
| `::: pick` | "which one should you pick" | `- If you need … → **Pick**` (a `★` first marks the recommended one) |
| `::: links Label` | a row of related links | `- [Text](url)` |
| `::: compare` | a comparison table | one Markdown table |
| `::: image Title` | a picture in a box | `![alt](url)` + a line of caption |
| `::: video` | a YouTube/Vimeo video | the URL |
| `::: tldr In short` | the answer of the whole post in a band (once, after the first paragraph) | 2–3 sentences |
| `::: define Term` | what a term means | 1–2 sentences |
| `::: example Label` | a worked example, scenario, case | text with real numbers from the draft |
| `::: formula Label` | an equation or rule of thumb | line 1 the formula, then a line explaining it |
| `::: myth` | a myth and the truth | `### Myth` + text, `### Fact` + text |
| `::: beforeafter` | how it was and how it is | `### Before` + text, `### After` + text |
| `::: versus` | two options head to head | `### Option A` + text, `### Option B` + text |
| `::: duel` | two approaches in one split card (light vs dark) | `### A` + 1 short line, `### B` + 1 short line |
| `::: faceoff` | two options stacked with a VS rule, for longer sides | `### A` + 1–2 short paragraphs, `### B` + same |
| `::: matchup` | the worse way (✕) against the better way (✓) | `### Without it` + text, `### With it` + text |
| `::: dosdonts` | do and don't | `### Do` + `-` items, `### Don't` + `-` items |
| `::: story` | problem → fix → result | `### The problem`, `### The fix`, `### The result` + text each |
| `::: expert Name, Role` | a quote from a real person in the draft | the quote |
| `::: quotewall` | 2–3 short quotes side by side | `### Name` + the quote, per quote |
| `::: bignumber` | one number that matters most | `**73%**`, blank line, what it means |
| `::: meter Label` | shares or percentages (bars) | `- Name · 42%` |
| `::: scorecard Label` | scores (bars) | `- Name · 4.5/5` (or `9/10`, `80%`) |
| `::: glossary Label` | terms with short meanings as rows (term left, meaning right): statuses, labels, definitions (prefer this to `terms`) | `- **Term** — meaning` |
| `::: terms` | a glossary, 3–8 terms | `- **Term** — meaning` |
| `::: spotlight Label` | a mid-post feature with a button | 1–2 sentences + `[Button](url)` |
| `::: numcards` | 2–6 big-numbered ideas | `### Title` + text per card |
| `::: split Title` | one short topic of 2–3 sentences | the text (the title shows left) |
| `::: matrix` | a 2 × 2 grid (priority, effort/value) | exactly 4 × (`### Name` + text) |
| `::: funnel` | stages that narrow (2–5) | `### Stage` + text per stage |
| `::: plans` | plans or prices (2–4) | `### Name · $49 a year` + text (`★` first = best) |
| `::: media Title` | a picture beside text | `![alt](url)` + text |
| `::: rail Label` | a vertical numbered path (2–7 steps) | `### Step title` + text per step |
| `::: statement` | the one sentence the post is built on | one sentence |
| `::: process Label` | a flow of 3–6 very short steps (chevrons) | `1. Step` |
| `::: journey Label` | 3–6 stages on a line | `1. **Stage** — text` |
| `::: stairs Label` | levels that build up (3–6) | `1. **Level** — text` |
| `::: chain Label` | 2–5 linked stages, each with a sentence | `1. **Stage** — sentence` |
| `::: howto Label` | instructions: numbered actions (**bold** = the names on the screen) | `1. Go to **Plugins**.` |
| `::: fields Label` | settings or fields: name, meaning, example | `- **Name** — meaning. Example: \`value\`` |
| `::: topics` | a run of "What is X?" explanations (2 or more) | `### Topic` + 2–5 short paragraphs (the first is the short answer) |
| `::: tip Label` / `::: warning Label` / `::: danger Label` | a green tip, an amber warning, a red "never do this" | text |
| `::: qa` | one question and its answer | line 1 the question, then the answer |
| `::: guide In this guide` | what the post covers, as chips (after the tldr) | `- [Topic](#anchor)` |
| `::: impacts` | consequences or effects, numbered on a line | `-` items (one sentence each) |
| `::: stages Group A \| Group B` | the stages of a process as cards; `---` starts the second group | `### Stage title` + text; a line of `` `tags` `` only = pills |
| `::: codenote` | a code fact and what it means | line 1 `` `code` `` + a few words, then the explanation |
| `::: causes` | the causes of a problem, numbered | `### Cause · Tag` + one sentence |
| `::: ifthen Title:` | "If …" cases side by side | `- If …, …` (2–4) |
| `::: outcomes What it indicates` | results of a test and what each means | `### Result` + `✓ Test ✕ Inbox` + text |
| `::: routes` | two ways compared as flows (the last is the better one) | `### Name` + `A → B → C` + text |
| `::: numgrid` | 4–8 short numbered steps as tiles (the last one stands out) | `1. Step` |
| `::: record Title` | a record or config (DNS, settings) | `Key: value` lines inside a fenced ``` code block (without it the lines run together) |
| `::: important Label` | an important amber note | text |
| `::: ticket Title \| To: Who` | questions to ask someone (host, provider, support) | `- Question?` |
| `::: pull` | the sentence to remember, in a banner (once) | one sentence |
| `::: toggles Title \| Settings` | settings to switch on (`(off)` at the end: off) | `- Setting name` |
| `::: trio` | 2–4 terms with short names (SPF, DKIM, DMARC) | `### SPF · Sender Policy Framework` + text |
| `::: checkpoints` | things to check, each a question | `- **Stage** — Question?` |
| `::: dashboard Title \| Check for` | what to look at in a dashboard or log | `-` items |
| `::: takeaways Key takeaways` | the summary (near the end) | 3–5 `-` items |
| `::: faq Frequently asked questions` | the FAQ (always last; becomes the VuloPilot FAQ widget) | `### Question?` + answer, 3–6 questions (all of them if the draft already has an FAQ) |

- **Order of every post:** 1–2 normal paragraphs → `::: tldr In short` → the `##` sections → `::: takeaways` →
  `::: faq` last. The post always starts with normal text: no big, bold or coloured opening line and no design first. No closing call-to-action section. A post with 6 or more `##` sections may have `::: guide` after the tldr.
- **Order inside a `##` section:** 1 short paragraph that says why it matters → the design → if needed, 1 short paragraph.
  A section with more to say gets a second (or third) design with a paragraph between them, not a third paragraph in a row.
- Use many different sections: a short post (under 1,000 words) 6–9 different ones, a long post 12–20. Use each name
  **once**; use it a second time only when nothing else fits, never a third time. Repeating a section is still better than
  leaving content without a design.
- Pick the design from what the content is:
  an example → `example`; a definition → `define`; a number → `bignumber`/`stats`; shares of a whole → `meter`; a formula →
  `formula`; option A or B → `duel` (one line each), `versus` or `faceoff` (more text); the wrong and the right way →
  `matchup`; before and after → `beforeafter`; three and more options in several points → `compare`; "which one for whom" →
  `pick`; a warning → `warning`; good and bad sides → `proscons`; `A → B → C` flows → `routes` (two flows) or `process` (one);
  a person's words → `expert`.
- Lists: 1–3 word items → `chips`; "Name: text" items → `glossary`, `terms` or `cards`; settings → `fields`; things to do →
  `checklist`; questions → `ask` or `checkpoints`; mistakes → `mistakes`; effects → `impacts`; causes → `causes`.
- A lone thought that has no list or numbers → `split`, `callout`, `tip` or `qa`.
- `key`, `statement` and `pull` are for ONE sentence that is worth remembering and makes sense on its own. Use at most one
  of each in a post, never two close together, never for a question or a sentence with a link.
- In "- **Term** — meaning" items the meaning is short (under 15 words) and starts with a capital letter.
- Table cells are 1–5 words. Answer cells start with Yes, No or Limited ("Yes", "No", "Limited"): they get a colour.
- **Numbers only for real steps.** `timeline`, `steps`, `numbers`, `process`, `journey`, `stairs`, `chain`, `howto`,
  `numgrid` and `rail` are for things that happen one after the other. Never break one sentence over several items: a word
  like "with", "and" or "connected to:" is not a step. "A with B with C" is one sentence. "X is connected to: Store 1,
  Store 2 …" is a sentence and `chips`.
- **Write the inside of a section exactly as the table says** (`-` items for `checklist`, `### Title` for `cards`, a table
  for `compare` …). Text in another form does not fit the design.
- Keep designs for SHORT content. A step, card, example or topic with lists, tables or many paragraphs inside is not
  put in a design as it is: make it a `###` heading with its full text in paragraphs and a small design under it.
  `rail` only for short steps (a title and one or two sentences). `cards` and `numcards` hold short text only.
- Instructions → `howto`; a flow of short steps → `process`, `journey`, `stairs` or `chain` (a different one each time);
  settings and fields with examples → `fields`; "What is X?" explanations → `topics`; two options → `versus`/`duel`/`faceoff`; a wrong way vs the right way → `matchup`.
- Do not build a post out of cards and tables: at most 2 card-style sections in total (`cards`, `numcards`, `terms`,
  `topics`, `plans`, `matrix`) and at most 2 tables (`compare`) per post. Prefer flowing designs:
  `howto`, `rail`, `process`, `journey`, `split`, `callout`, `tip`, `example`, `define`, `dosdonts`, `qa`.
- Main headings (`##`) have no numbers ("Part 1", "1."). When a part lists a series of `###` items (10 ways, 6 steps,
  fixes, mistakes), write the `###` titles without numbers: the theme numbers them ("FIX 01/10", "STEP 1", "01/10").
- Choose each section from what the content IS (causes → `causes`, consequences → `impacts`, questions for a host →
  `ticket`, a DNS record → `record`, settings → `toggles`, "If …" cases → `ifthen`), not from a fixed order: two posts
  should not have the same sequence of sections.
- Section names have no digits. Never invent statistics, quotes, scores, prices or links that are not in my draft.

**Check before you answer, and correct what fails**

1. Does every `##` section have a `:::` design? Is there no bare list and no bare table left?
2. Are there never more than 2 normal paragraphs in a row, and none of only one short sentence?
3. Is no sentence completely bold? Is every fact, number and link from the draft?
4. Does the post start with a normal paragraph, and are `tldr`, `takeaways` and `faq` there, in that order?
5. Does every `:::` section close with its own `:::` line?
6. Go through the draft heading by heading: is every section, point, example and FAQ in the post? Is the post at least as
   long as the draft? Add what is missing.

My draft:

<paste your draft here>

---

## Then

1. Copy ChatGPT's Markdown → open `blog-builder.html` → paste → **Convert** → check **Preview** → **Copy code**.
2. WordPress → Posts → Add New → ⋮ (top right) → **Code editor** → paste → **Exit code editor**.
3. Title, slug, category, excerpt, featured image and VuloPilot focus keyword: from the Builder's top box.
