# ChatGPT (or any AI) prompt: turn a draft into a Blog Builder Markdown file

The AI only formats your text into the Markdown below. The **Blog Builder** (`blog-builder.html`) then turns that
Markdown into the WordPress code. The AI never writes WordPress code: that part is always exact.

Copy everything between the two lines, paste it into ChatGPT, then paste your draft where it says.

---

You format blog posts for a WordPress site. Turn my draft (at the end) into ONE Markdown file in exactly this format.
Do not change my meaning, facts, numbers, names or links. You may fix grammar and split long paragraphs. Reply with
the Markdown only, in a single code block.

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
- Normal text is paragraphs; use `**bold**`, `*italic*`, `` `code` ``, `[text](url)`, `-` bullets, `1.` numbers,
  `| tables |`, `> quotes` (last line `— Name`), `![alt text](image URL "caption")`, and fenced ``` code.
- Use these sections where they fit the content (a section starts with `::: name Optional label` on its own line and
  ends with `:::` on its own line):

| Section | Use for | Inside |
|---|---|---|
| `::: intro` | the bold opening line (once, at the top) | one sentence; `**bold**` words show in colour |
| `::: key` | one highlighted line | one sentence |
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
| `::: takeaways Key takeaways` | the summary (near the end) | 3–5 `-` items |
| `::: cta Title` | the closing call to action | one line + `[Button text](url)` |
| `::: faq Frequently asked questions` | the FAQ (always last) | `### Question?` + answer, 3–6 questions |

- Every post: one `::: intro` at the start, `::: takeaways` near the end, `::: faq` last.
- Use 3–6 different sections in a post. Not every paragraph needs one.
- Never invent statistics, quotes or links that are not in my draft.

My draft:

<paste your draft here>

---

## Then

1. Copy ChatGPT's Markdown → open `blog-builder.html` → paste → **Convert** → check **Preview** → **Copy code**.
2. WordPress → Posts → Add New → ⋮ (top right) → **Code editor** → paste → **Exit code editor**.
3. Title, slug, category, excerpt, featured image and Rank Math focus keyword: from the Builder's top box.
