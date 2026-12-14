import { blogMarkdown } from "./node.ts";
// Posts with the same generic structure (a feature list, a benefit list): do they get different designs?
const post = (topic: string) => `---
title: ${topic}
---
A short opening about ${topic} that leads into the article and explains why it matters to you.

## What ${topic} gives you

- **Speed** — pages respond quickly for every visitor.
- **Control** — you decide what each user can see.
- **Insight** — reports show what happens each week.

## What you get with ${topic}

- Clear labels on every field and page
- A layout that works on phones and tablets
- Messages that explain what went wrong
- Buttons that say what happens next
`;
for (const topic of ["email delivery", "form building", "store catalogs", "vendor payouts"]) {
	const r = await blogMarkdown(post(topic));
	const cls = [...r.code.matchAll(/"className":"([^"]+)"/g)].map((m) => m[1]).filter((c) => /^b-|list-number|question-list|background-white-list/.test(c) && !/^b-(label|lead|intro|series|of-)/.test(c));
	console.log(topic.padEnd(16), [...new Set(cls)].filter((c) => !/-(c|t|i|item|title|desc|icon|card|row)$/.test(c)).slice(0, 6).join(", "));
}
