/*
 * MORE SECTION DESIGNS for the common blog structure (Markdown sections). Load it after tools/blog/blocks.js and before
 * tools/blog/design.js. Every design here is made of Kadence Sections / Row Layouts, paragraphs, headings and core
 * blocks (no extra plugin), with a class the theme styles (theme/astra-child/assets/single-post/single-post.css):
 *
 *   ::: define Term          .b-define      definition card              ::: example Label     .b-example     worked example
 *   ::: formula Label        .b-formula     big equation + explanation   ::: myth              .b-myth        myth vs fact
 *   ::: beforeafter          .b-ba          before → after               ::: versus            .b-vs          A  VS  B
 *   ::: dosdonts             .b-dd          do (✓) and don't (✕)         ::: story             .b-story       problem → fix → result
 *   ::: expert Name, Role    .b-expert      quote with a person          ::: bignumber         .b-bignum      one huge number
 *   ::: meter                .b-meter       horizontal bars (… 80%)      ::: terms             .b-terms       term cards (glossary)
 *   ::: spotlight Label      .b-spotlight   mid-post feature + button    ::: accordion         .b-accordion   open/close sections
 *   ::: numcards             .b-numcards    big-number columns           ::: split Title       .b-split       title left, text right
 *   ::: matrix               .b-matrix      2 × 2 quadrants              ::: funnel            .b-funnel      narrowing stages
 *   ::: plans                .b-plans       plan / price cards           ::: tldr Label        .b-tldr        "in short" band
 *   ::: media Title          .b-media       picture beside text          ::: statement         p.b-statement  one big sentence
 *   ::: tip / warning / danger  .b-tip .b-warn .b-danger   coloured notes   ::: qa              .b-qa          a question and its answer
 *   ::: rail Title         .b-rail        vertical numbered rail with titles and text
 *   ::: scorecard            .b-score       rows "Name · 4.5/5" with a score ring bar
 *   ::: quotewall            .b-wall        several short quotes side by side
 */
(function (root) {
	"use strict";
	const BB = root.BlogBlocks;
	const K = BB.kit;
	const { B, P, H, SECTION, ROW, esc, escAttr, textOf, clean, inline, elKids, tag, txt } = K;
	const isHead = (n) => /^h[2-6]$/.test(tag(n));

	/** The section's blocks, grouped by its headings: [{ title (inline HTML), els (DOM), body (block code) }]. */
	function groupsOf(w, n) {
		const gs = [];
		let cur = null;
		for (const ch of elKids(n)) {
			if (isHead(ch)) { cur = { title: clean(inline(ch)).replace(/^<strong>([\s\S]*)<\/strong>$/, "$1"), els: [] }; gs.push(cur); }
			else { if (!cur) { cur = { title: "", els: [] }; gs.push(cur); } cur.els.push(ch); }
		}
		return gs.map((g) => ({ ...g, body: g.els.flatMap((x) => w.el(x)) }));
	}
	/** Several short items: the <li>s of the lists in a section, else its paragraphs (inline HTML). */
	function itemsOf(n) {
		const lis = Array.from(n.querySelectorAll("li"));
		const src = lis.length ? lis : Array.from(n.querySelectorAll("p"));
		return src.map((x) => clean(inline(x))).filter((h) => textOf(h));
	}
	/** Sides ("### Myth" + text, or "**Myth:** text" lines): [{ title, body, els }]. */
	function sidesOf(w, n) {
		const gs = groupsOf(w, n);
		if (gs.filter((g) => g.title).length >= 2) return gs.filter((g) => g.title);
		const out = [];
		for (const h of itemsOf(n)) {
			const m = h.match(/^<strong>([^<]{2,30}?)[:：]?<\/strong>[:\s—–-]*([\s\S]+)$/) || h.match(/^([A-Za-z][\w ’']{1,24}):\s+([\s\S]+)$/);
			if (m) out.push({ title: m[1].trim(), body: [P(m[2].trim())], els: [] });
		}
		return out.length >= 2 ? out : gs;
	}
	const label = (t) => (t ? [P(esc(t), "b-label")] : []);
	const body = (w, n) => w.blocks(n.childNodes);
	const IMGB = (src, alt) => B("image", {}, `<figure class="wp-block-image"><img src="${escAttr(src)}" alt="${escAttr(alt || "")}"/></figure>`);
	/** A paragraph that is only a link → a button, as in ::: cta. */
	const withButtons = (w, n) => elKids(n).flatMap((ch) => (tag(ch) === "p" && ch.querySelector("a") && txt(ch) === txt(ch.querySelector("a")) ? w.button(Array.from(ch.querySelectorAll("a"))) || [] : w.el(ch)));
	/** Items of a list section as separate paragraphs (no bullets). */
	const lines = (n, className) => itemsOf(n).map((h) => P(h, className));

	const S = {
		/* A term and its meaning. */
		define: (w, n, t) => [SECTION([P("Definition", "b-label"), ...(t ? [H(esc(t), 3)] : []), ...body(w, n)], "b-define")],
		/* A worked example, a scenario, a case. */
		example: (w, n, t) => [SECTION([P(esc(t || "Example"), "b-label"), ...body(w, n)], "b-example")],
		/* "Revenue = Traffic × Conversion × Order value": the first line is the formula, the rest explains it. */
		formula: (w, n, t) => {
			const ks = elKids(n);
			const first = ks[0] ? clean(inline(ks[0])) : "";
			const rest = ks.slice(1).flatMap((x) => w.el(x));
			return [SECTION([...label(t), P(first, "b-formula-line"), ...rest], "b-formula")];
		},
		/* Myth and fact, side by side. */
		myth: (w, n) => {
			const s = sidesOf(w, n);
			return s.length >= 2 ? [ROW(s.slice(0, 2).map((g, i) => SECTION([P(g.title, "b-label"), ...g.body], i ? "b-fact" : "b-myth-bad")), 2, "b-myth")] : [];
		},
		/* Before and after. */
		beforeafter: (w, n) => {
			const s = sidesOf(w, n);
			return s.length >= 2 ? [ROW(s.slice(0, 2).map((g, i) => SECTION([P(g.title, "b-label"), ...g.body], i ? "b-after" : "b-before")), 2, "b-ba")] : [];
		},
		/* Two options head to head, a VS between them. */
		versus: (w, n) => {
			const s = sidesOf(w, n);
			return s.length >= 2 ? [ROW(s.slice(0, 2).map((g) => SECTION([H(g.title, 3), ...g.body], "b-side")), 2, "b-vs")] : [];
		},
		/* Do and don't: items shown as rows with a tick or a cross. */
		dosdonts: (w, n) => {
			const s = sidesOf(w, n);
			if (s.length < 2) return [];
			const col = (g, cls) => {
				const tmp = document.createElement("div");
				g.els.forEach((e) => tmp.appendChild(e.cloneNode(true)));
				const its = itemsOf(tmp);
				return SECTION([P(g.title, "b-label"), ...(its.length ? its.map((h) => P(h, "b-dd-item")) : g.body)], cls);
			};
			return [ROW([col(s[0], "b-do"), col(s[1], "b-dont")], 2, "b-dd")];
		},
		/* Problem → fix → result: stages joined by arrows. */
		story: (w, n) => {
			const g = groupsOf(w, n).filter((x) => x.title);
			return g.length >= 2 ? [ROW(g.slice(0, 4).map((x) => SECTION([H(x.title, 3), ...x.body], "b-stage")), Math.min(3, Math.min(4, g.length)), "b-story")] : [];
		},
		/* A quote from a person: ::: expert Name, Role */
		expert: (w, n, t) => {
			const [name, ...role] = (t || "").split(/\s*[,·|—–]\s*/);
			const q = elKids(n).map((x) => clean(inline(x))).filter((h) => textOf(h)).join(" ");
			return [SECTION([P(esc((name || "?").trim().charAt(0).toUpperCase()), "b-avatar"), P(q, "b-expert-q"), P(`<strong>${esc(name || "")}</strong>${role.length ? " · " + esc(role.join(", ")) : ""}`, "b-expert-by")], "b-expert")];
		},
		/* One huge number: "**73%**" then what it means. */
		bignumber: (w, n) => {
			const s = n.querySelector("strong");
			const num = s ? clean(inline(s)) : "";
			if (s) s.remove();
			const rest = elKids(n).map((x) => clean(inline(x))).filter((h) => textOf(h));
			return [SECTION([P(num, "b-bignum-n"), ...rest.map((h) => P(h))], "b-bignum")];
		},
		/* Bars: "- Label · 80%" (any number up to 100) */
		meter: (w, n, t) => {
			const rows = itemsOf(n).map((h) => { const m = textOf(h).match(/(\d{1,3}(?:[.,]\d+)?)\s*%/); const v = m ? Math.min(100, Number(m[1].replace(",", "."))) : null; return v === null ? null : { h, v }; }).filter(Boolean);
			if (!rows.length) return [];
			const clip = (h) => h.replace(/\s*[·—–:|-]?\s*(<strong>)?\s*\d{1,3}(?:[.,]\d+)?\s*%\s*(<\/strong>)?\s*$/, "");
			return [SECTION([...label(t), ...rows.map((r) => SECTION([P(`${clip(r.h)} <strong>${Math.round(r.v)}%</strong>`, "b-meter-l")], `b-meter-row b-w-${Math.round(r.v / 5) * 5}`))], "b-meter")];
		},
		/* A glossary: "- **Term** — meaning", two to a row. */
		terms: (w, n) => {
			const cards = itemsOf(n).map((h) => {
				const m = h.match(/^<strong>([\s\S]+?)<\/strong>\s*[:—–-]*\s*([\s\S]*)$/) || h.match(/^([^—–:]{2,40})\s*[—–:]\s*([\s\S]+)$/);
				return m ? SECTION([P(m[1].trim(), "b-term-t"), P(m[2].trim())], "b-term") : null;
			}).filter(Boolean);
			const rows = [];
			for (let i = 0; i < cards.length; i += 2) rows.push(ROW(cards.slice(i, i + 2), Math.min(2, cards.length - i), "b-terms"));
			return rows;
		},
		/* A feature panel in the middle of a post, with a button. */
		spotlight: (w, n, t) => [SECTION([P(esc(t || "Worth a look"), "b-label"), ...withButtons(w, n)], "b-spotlight")],
		/* Open and close: "### Title" + text, the first one open. */
		accordion: (w, n) => {
			const g = groupsOf(w, n).filter((x) => x.title);
			return g.length ? [SECTION(g.map((x, i) => B("details", i ? {} : { showContent: true }, `<details class="wp-block-details"${i ? "" : " open"}><summary>${x.title}</summary>${x.body.join("\n\n")}</details>`)), "b-accordion")] : [];
		},
		/* Big-number columns: "### Title" + text. */
		numcards: (w, n) => {
			const g = groupsOf(w, n).filter((x) => x.title);
			return g.length >= 2 ? [ROW(g.slice(0, 6).map((x) => SECTION([H(x.title, 3), ...x.body], "b-card")), g.length === 4 ? 2 : Math.min(3, g.length), "b-numcards")] : [];
		},
		/* The title on the left, the text on the right. */
		split: (w, n, t) => [ROW([SECTION([...(t ? [H(esc(t), 3)] : [])], "b-split-t"), SECTION(body(w, n), "b-split-b")], 2, "b-split")],
		/* Four quadrants: "### Quick wins" + text each. */
		matrix: (w, n) => {
			const g = groupsOf(w, n).filter((x) => x.title).slice(0, 4);
			return g.length === 4 ? [ROW(g.map((x) => SECTION([H(x.title, 3), ...x.body], "b-quad")), 2, "b-matrix")] : [];
		},
		/* Stages that narrow: "### Visitors" + text each (3–5 stages). */
		funnel: (w, n) => {
			const g = groupsOf(w, n).filter((x) => x.title).slice(0, 5);
			return g.length >= 2 ? [SECTION(g.map((x) => SECTION([H(x.title, 3), ...x.body], "b-funnel-step")), "b-funnel")] : [];
		},
		/* Plans: "### Starter · $49 a year" + text; a ★ first marks the best. */
		plans: (w, n) => {
			const g = groupsOf(w, n).filter((x) => x.title).slice(0, 4);
			if (g.length < 2) return [];
			return [ROW(g.map((x) => {
				const best = /^\s*★/.test(textOf(x.title));
				const [name, ...price] = x.title.replace(/^\s*★\s*/, "").split(/\s*(?:·|—|–|\|)\s*/);
				return SECTION([P(name.trim(), "b-label"), ...(price.length ? [P(price.join(" · "), "b-price")] : []), ...x.body], best ? "b-plan is-best" : "b-plan");
			}), g.length === 4 ? 2 : g.length, "b-plans")];
		},
		/* "In short": one or two sentences in a band. */
		tldr: (w, n, t) => [SECTION([P(esc(t || "In short"), "b-label"), ...body(w, n)], "b-tldr")],
		/* A picture beside the text: ![alt](url) + text */
		media: (w, n, t) => {
			const img = n.querySelector("img");
			if (!img) return [];
			const src = img.getAttribute("src"), alt = img.getAttribute("alt") || "";
			img.closest("p, figure") ? img.closest("p, figure").remove() : img.remove();
			return [ROW([SECTION([IMGB(src, alt)], "b-media-i"), SECTION([...(t ? [H(esc(t), 3)] : []), ...body(w, n)], "b-media-t")], 2, "b-media")];
		},
		/* One big sentence. */
		statement: (w, n) => [P(clean(inline(n.querySelector("p") || n)), "b-statement")],
		/* Coloured notes. */
		tip: (w, n, t) => [SECTION([P(esc(t || "Tip"), "b-label"), ...body(w, n)], "b-tip")],
		warning: (w, n, t) => [SECTION([P(esc(t || "Watch out"), "b-label"), ...body(w, n)], "b-warn")],
		danger: (w, n, t) => [SECTION([P(esc(t || "Don't do this"), "b-label"), ...body(w, n)], "b-danger")],
		/* A question and its answer: the first line is the question. */
		qa: (w, n) => {
			const ks = elKids(n);
			const q = ks[0] ? clean(inline(ks[0])) : "";
			return [SECTION([P("?", "b-qa-mark"), P(q, "b-qa-q"), ...ks.slice(1).flatMap((x) => w.el(x))], "b-qa")];
		},
		/* A vertical rail of steps: "### Title" + text. */
		rail: (w, n, t) => {
			const g = groupsOf(w, n).filter((x) => x.title);
			return g.length >= 2 ? [SECTION([...label(t), ...g.map((x) => SECTION([H(x.title, 3), ...x.body], "b-rail-step"))], "b-rail")] : [];
		},
		/* Scores: "- Name · 4.5/5" (or 9/10, 80%): a bar for each. */
		scorecard: (w, n, t) => {
			const rows = itemsOf(n).map((h) => {
				const m = textOf(h).match(/(\d+(?:[.,]\d+)?)\s*\/\s*(\d+(?:[.,]\d+)?)|(\d{1,3})\s*%/);
				if (!m) return null;
				const v = m[3] ? Number(m[3]) : (Number(m[1].replace(",", ".")) / Number(m[2].replace(",", "."))) * 100;
				return { h: h.replace(/\s*[·—–:|-]?\s*(<strong>)?\s*(\d+(?:[.,]\d+)?\s*\/\s*\d+(?:[.,]\d+)?|\d{1,3}\s*%)\s*(<\/strong>)?\s*$/, ""), s: m[0].replace(/\s+/g, ""), v: Math.max(0, Math.min(100, v)) };
			}).filter(Boolean);
			return rows.length ? [SECTION([...label(t), ...rows.map((r) => SECTION([P(`${r.h} <strong>${esc(r.s)}</strong>`, "b-score-l")], `b-score-row b-w-${Math.round(r.v / 5) * 5}`))], "b-score")] : [];
		},
		/* Short quotes side by side: "### Name" + the quote. */
		quotewall: (w, n) => {
			const g = groupsOf(w, n).filter((x) => x.title).slice(0, 3);
			return g.length >= 2 ? [ROW(g.map((x) => SECTION([...x.body, P(`— ${x.title}`, "b-wall-by")], "b-wall-q")), g.length, "b-wall")] : [];
		},
	};
	BB.sections = Object.assign(BB.sections || {}, S);
	BB.moreSections = Object.keys(S);
})(typeof window !== "undefined" ? window : globalThis);
