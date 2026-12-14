/*
 * MORE SECTION DESIGNS for the common blog structure (Markdown sections). Load it after tools/blog/blocks.js and before
 * tools/blog/design.js. Every design here is made of Kadence Sections / Row Layouts, paragraphs, headings and core
 * blocks (no extra plugin), with a class the theme styles (theme/astra-child/assets/single-post/single-post.css):
 *
 *   ::: define Term          .b-define      definition card              ::: example Label     .b-example     worked example
 *   ::: formula Label        .b-formula     big equation + explanation   ::: myth              .b-myth        myth vs fact
 *   ::: beforeafter          .b-ba          before → after               ::: versus            .b-vs          A  VS  B
 *   ::: duel / faceoff / matchup   more two-side looks: split card, A above B, worse (✕) vs better (✓)
 *   ::: dosdonts             .b-dd          do (✓) and don't (✕)         ::: story             .b-story       problem → fix → result
 *   ::: expert Name, Role    .b-expert      quote with a person          ::: bignumber         .b-bignum      one huge number
 *   ::: meter                .b-meter       horizontal bars (… 80%)      ::: terms             .b-terms       term cards (glossary)
 *   ::: spotlight Label      .b-spotlight   mid-post feature + button    ::: numcards             .b-numcards    big-number columns           ::: split Title       .b-split       title left, text right
 *   ::: matrix               .b-matrix      2 × 2 quadrants              ::: funnel            .b-funnel      narrowing stages
 *   ::: plans                .b-plans       plan / price cards           ::: tldr Label        .b-tldr        "in short" band
 *   ::: media Title          .b-media       picture beside text          ::: statement         p.b-statement  one big sentence
 *   ::: tip / warning / danger  .b-tip .b-warn .b-danger   coloured notes   ::: qa              .b-qa          a question and its answer
 *   ::: rail Title         .b-rail        vertical numbered rail with titles and text
 *   ::: scorecard            .b-score       rows "Name · 4.5/5" with a score ring bar
 *   ::: quotewall            .b-wall        several short quotes side by side
 *   ::: process / journey / stairs / chain   flows of short steps (chevrons, dots on a line, stairs, connected cards)
 *   ::: glossary             .b-gloss       term left, meaning right (rows)
 *   ::: howto                .b-howto       numbered instruction rows        ::: fields   .b-fields   setting · meaning · example
 *   ::: topics               .b-topics      stacked topic cards ("### What is X?" + short paragraphs)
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

	/** Content too big for a small design (a list, a table, a lot of text): the design is left out, the content stays plain. */
	const heavy = (blocks, max) => { const j = blocks.join(""); return /<!-- wp:(list|table|code)\b/.test(j) || textOf(j.replace(/<!--[\s\S]*?-->/g, "")).length > max; };
	/** The same content as numbered headings (no box). */
	const flat = (groups, numbered) => groups.flatMap((g, i) => [H(numbered ? `${i + 1}. ${g.title}` : g.title, 3), ...g.body]);
	/** "**Title** — text" or "Title: text" → { t, d }; plain text → { t: "", d }. */
	const titled = (h) => { const m = h.match(/^<strong>([\s\S]+?)<\/strong>\s*[:—–.-]*\s*([\s\S]*)$/) || h.match(/^([^—–:<]{2,50}?)\s*[—–:]\s+([\s\S]+)$/); return m ? { t: m[1].replace(/[:.]$/, "").trim(), d: m[2].trim() } : { t: "", d: h }; };
	/** "### Name" + paragraphs → topic cards (one stacked group): the first paragraph is the short answer. */
	const TOPICS = (groups) => SECTION(groups.map((g) => { const ps = g.paras; return SECTION([H(g.title, 3), ...(ps[0] ? [P(ps[0], "b-topic-def")] : []), ...ps.slice(1).map((x) => P(x)), ...(g.extra || [])], "b-topic"); }), "b-topics");
	BB.build = Object.assign(BB.build || {}, { TOPICS });

	const S = {
		/* A term and its meaning. */
		define: (w, n, t) => { const b = body(w, n); return heavy(b, 520) ? [...(t ? [H(esc(t), 3)] : []), ...b] : [SECTION([P("Definition", "b-label"), ...(t ? [H(esc(t), 3)] : []), ...b], "b-define")]; },
		/* A worked example, a scenario, a case. */
		example: (w, n, t) => { const b = body(w, n); return heavy(b, 700) ? [H(esc(t || "Example"), 3), ...b] : [SECTION([P(esc(t || "Example"), "b-label"), ...b], "b-example")]; },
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
		/* More looks for two sides ("### A" + text, "### B" + text):
		   duel: one card split in two, a VS seal on the seam; faceoff: A above B, a VS line between them (long text);
		   matchup: the weaker side (✕, muted) against the better one (✓, highlighted). */
		duel: (w, n) => {
			const s = sidesOf(w, n);
			return s.length >= 2 ? [ROW(s.slice(0, 2).map((g, i) => SECTION([P(g.title, "b-duel-t"), ...g.body], i ? "b-duel-b" : "b-duel-a")), 2, "b-duel")] : [];
		},
		faceoff: (w, n) => {
			const s = sidesOf(w, n);
			return s.length >= 2 ? [SECTION([SECTION([P(s[0].title, "b-face-t"), ...s[0].body], "b-face-a"), P("VS", "b-face-vs"), SECTION([P(s[1].title, "b-face-t"), ...s[1].body], "b-face-b")], "b-faceoff")] : [];
		},
		matchup: (w, n) => {
			const s = sidesOf(w, n);
			return s.length >= 2 ? [ROW([SECTION([P(s[0].title, "b-match-t"), ...s[0].body], "b-match-worse"), SECTION([P(s[1].title, "b-match-t"), ...s[1].body], "b-match-better")], 2, "b-matchup")] : [];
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
			if (g.length < 2) return [];
			if (g.some((x) => heavy(x.body, 300))) return flat(g);
			return [ROW(g.slice(0, 4).map((x) => SECTION([H(x.title, 3), ...x.body], "b-stage")), Math.min(3, Math.min(4, g.length)), "b-story")];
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
		/* A glossary as rows: the term on the left, its meaning on the right (no boxes). "- **Sent** — meaning" */
		glossary: (w, n, t) => {
			const rows = itemsOf(n).map(titled).filter((x) => x.t && x.d);
			return rows.length ? [...label(t), SECTION(rows.map((r) => SECTION([P(r.t, "b-gloss-t"), P(r.d)], "b-gloss-row")), "b-gloss")] : [];
		},
		/* A feature panel in the middle of a post, with a button. */
		spotlight: (w, n, t) => [SECTION([P(esc(t || "Worth a look"), "b-label"), ...withButtons(w, n)], "b-spotlight")],
		/* Big-number columns: "### Title" + text. */
		numcards: (w, n) => {
			const g = groupsOf(w, n).filter((x) => x.title);
			if (g.length < 2) return [];
			const rich = g.some((x) => heavy(x.body, 260));
			return [ROW(g.slice(0, 6).map((x) => SECTION([H(x.title, 3), ...x.body], "b-card")), rich ? 2 : g.length === 4 ? 2 : Math.min(3, g.length), rich ? "b-numcards b-cards-rich" : "b-numcards")];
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
			if (g.length < 2) return [];
			// Long steps (lists, tables, lots of text) are not a rail: numbered headings, the content as it is.
			if (g.some((x) => heavy(x.body, 380))) return [...label(t), ...flat(g, true)];
			return [SECTION([...label(t), ...g.map((x) => SECTION([H(x.title, 3), ...x.body], "b-rail-step"))], "b-rail")];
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

		/* Flows of short steps, four looks: chevrons, dots on a line, stairs, connected cards. "1. Step" or "1. **Title** — text" */
		process: (w, n, t) => { const it = itemsOf(n); return it.length >= 2 ? [...label(t), SECTION(it.map((h) => SECTION([P(h)], "b-proc-step")), `b-process b-n${Math.min(it.length, 6)}`)] : []; },
		journey: (w, n, t) => {
			const it = itemsOf(n).map(titled);
			return it.length >= 2 ? [...label(t), SECTION(it.map((x) => SECTION([...(x.t ? [P(x.t, "b-j-t")] : []), P(x.d || x.t)], "b-j-step")), `b-journey b-n${Math.min(it.length, 6)}`)] : [];
		},
		stairs: (w, n, t) => {
			const it = itemsOf(n).map(titled);
			return it.length >= 2 ? [...label(t), SECTION(it.slice(0, 6).map((x) => SECTION([...(x.t ? [P(x.t, "b-st-t")] : []), ...(x.d ? [P(x.d)] : [])], "b-stair")), `b-stairs b-n${Math.min(it.length, 6)}`)] : [];
		},
		chain: (w, n, t) => {
			const it = itemsOf(n).map(titled);
			return it.length >= 2 ? [...label(t), SECTION(it.map((x) => SECTION([...(x.t ? [P(x.t, "b-ch-t")] : []), ...(x.d ? [P(x.d)] : [])], "b-link")), "b-chain")] : [];
		},
		/* Instructions: numbered action rows; **bold** words (menu names, buttons) show as chips. */
		howto: (w, n, t) => { const it = itemsOf(n); return it.length ? [...label(t), SECTION(it.map((h) => SECTION([P(h)], "b-how-row")), "b-howto")] : []; },
		/* Settings and fields: "- **From Email** — what it is. Example: `orders@shop.com`" */
		fields: (w, n, t) => {
			const rows = itemsOf(n).map((h) => {
				const m = titled(h);
				const ex = m.d.match(/^([\s\S]*?)\s*(?:<br>)?\s*(?:e\.g\.|example|for example)[:\s]+([\s\S]+)$/i);
				return { t: m.t || h, d: ex ? ex[1].trim() : m.d, e: ex ? ex[2].trim() : "" };
			});
			return rows.length ? [...label(t), SECTION(rows.map((r) => SECTION([P(r.t, "b-field-t"), ...(r.d ? [P(r.d, "b-field-d")] : []), ...(r.e ? [P(r.e, "b-field-e")] : [])], "b-field")), "b-fields")] : [];
		},
		/* Topics: "### What is SPF?" + short paragraphs; the first is the short answer. */
		topics: (w, n) => {
			const g = groupsOf(w, n).filter((x) => x.title);
			if (!g.length) return [];
			return [TOPICS(g.map((x) => ({ title: x.title, paras: x.els.filter((e) => tag(e) === "p").map((e) => clean(inline(e))).filter((h) => textOf(h)), extra: x.els.filter((e) => tag(e) !== "p").flatMap((e) => w.el(e)) })))];
		},
	};
	BB.sections = Object.assign(BB.sections || {}, S);
	BB.moreSections = Object.keys(S);
})(typeof window !== "undefined" ? window : globalThis);
