/*
 * The DESIGN STEP of the blog converter: runs after tools/blog/blocks.js (load it second) and turns a post's plain
 * common structure into designed sections, Kadence and core blocks only (never Spectra or Rank Math), with
 * EACH DESIGN AT MOST TWICE PER POST. When a section's designs are all used, it falls back to plain content
 * (a list, paragraphs, a heading) rather than repeating a look. The look is the theme's single-post.css.
 *
 *   BlogBlocks.fromHTML / fromMarkdown   now return designed code (this file wraps them)
 *   BlogBlocks.design(code)              designs block code made by blocks.js
 *
 * What becomes what (first design not yet used in the post; class names in single-post.css):
 *   titled cards (boxes "title + text", a Kadence card row, a list of "<strong>Title</strong> text")
 *       → .b-reasons (icon cards) → .b-cards (Kadence) → ul.b-defs → plain
 *       after a heading about mistakes / risks / trade-offs: .b-tradeoffs (Kadence Icon List) → .b-mistakes first
 *   steps (an ordered list of titled items, step cards)  → .b-switch (step cards) → .b-cards-steps → ol.list-number
 *   a list (boxed, or a plain list of 3–12 short items)  → .b-checks (Kadence Icon List) → ul.b-chips (short items)
 *                                                          → .background-white-list → plain
 *   questions (every item ends with "?")                → .b-ask → ol.question-list → plain
 *   boxes titled + list, side by side                   → .b-listcards (grid of boxes)
 *   a note (box of paragraphs, p.b-callout)              → .b-notice (tip box) → .b-callout → plain
 *   number tiles (.b-stats)                              → .b-math (number tiles)
 *   a list or paragraph of links only                    → .b-links (Kadence Buttons)
 *   tables                                               → .b-compare → .b-compare-alt → .b-compare-lines → plain
 *                                                          (cells "Yes" / "No" / "Partial" … become pills)
 *   dark panels                                          → .b-dark → .b-box → plain
 *   other boxes                                          → .b-box → .b-outline → plain
 *   a short title-like p.b-key                           → an H3 heading;   the first plain paragraph → p.b-lead
 * Markdown sections it adds (tools/blog/blog-template.md): ::: pick, ::: links.
 *
 * Content-led, not a fixed order: designs that MEAN the content come first (causes → .b-causes, SPF/DKIM-style terms →
 * .b-trio, check questions → .b-checkpoints, questions for a host → .b-ticket, settings → .b-toggles, "If …" cases →
 * .b-ifthen, "Key: value" code → .b-recordwin, "Important" notes → .b-important); where several designs fit, they are
 * tried in an order that comes from the post's own text (vary()), so posts with the same structure look different.
 * Sub-headings: the H3s of one H2 that are a series get b-series b-of-<n> (+ b-series-fix / -step): see series().
 */
(function (root) {
	"use strict";
	const BB = root.BlogBlocks;
	const K = BB.kit;
	const { P, H, LI, LIST, SECTION, CARDS, ID, esc, textOf } = K;
	const ROW = K.ROW;

	/* ---------- Kadence blocks for the designed sections (never Spectra or Rank Math) ---------- */
	const B = K.B;
	/** Font Awesome icon names (as ICON_WORDS gives them) → Kadence's icon names (Font Awesome 5 solid: fas_*). */
	const FA5 = { "shield-halved": "shield-alt", gear: "cog", "mobile-screen": "mobile-alt", "cart-shopping": "shopping-cart", "circle-check": "check-circle", "magnifying-glass": "search", "list-check": "tasks", "triangle-exclamation": "exclamation-triangle", "file-lines": "file-alt", rotate: "sync", xmark: "times", "circle-info": "info-circle", "circle-xmark": "times-circle", "hand-holding-dollar": "hand-holding-usd", "gauge-high": "tachometer-alt", sliders: "sliders-h", "circle-question": "question-circle" };
	const kicon = (name) => "fas_" + (FA5[name] || name || "check-circle");
	/** Kadence Icon List item (its own icon, else the list's). */
	const ITEM = (html, icon) => { const id = ID(); return B("kadence/listitem", { uniqueID: id, icon }, `<li class="wp-block-kadence-listitem kt-svg-icon-list-item-wrap kt-svg-icon-list-item-${id}"><span data-name="${icon || "USE_PARENT_DEFAULT_ICON"}" data-stroke="USE_PARENT_DEFAULT_WIDTH" data-class="kt-svg-icon-list-single" class="kadence-dynamic-icon"></span><span class="kt-svg-icon-list-text">${html}</span></li>`); };
	/** Kadence Icon List: one icon for every line. */
	const ICONLIST = (labels, icon, className) => { const id = ID(); return B("kadence/iconlist", { uniqueID: id, icon: kicon(icon), className }, `<div class="wp-block-kadence-iconlist kt-svg-icon-list-items kt-svg-icon-list-items${id} kt-svg-icon-list-columns-1 alignnone ${className}"><ul class="kt-svg-icon-list">${labels.map((l) => ITEM(l)).join("\n\n")}</ul></div>`); };
	/** A grid of boxes: a Kadence Section, laid out by single-post.css (.b-cols-N: columns on wide screens; phones: one). */
	const GRID = (inner, cols, className) => SECTION(inner, `${className} b-cols-${Math.max(1, Math.min(4, cols))}`);
	/** A box: a Kadence Section. */
	const BOX = (inner, className) => SECTION(inner, className);
	/** An info card: an icon tile (a one-icon Kadence Icon List), a title and a text. */
	const INFO = (icon, title, desc) => SECTION([ICONLIST([""], icon, "b-reason-icon"), H(title, 3, "b-reason-title"), P(desc, "b-reason-desc")], "b-reason");
	/** Numbered steps: one card (.b-step) per step; the number and the line between them are single-post.css. */
	const TIMELINE = (steps) => SECTION(steps.map((st) => SECTION([H(st.title, 3, "b-step-title"), P(st.desc, "b-step-desc")], "b-step")), "b-switch");
	/** A tip: a title bar and paragraphs. */
	const NOTICE = (title, inner) => SECTION([P(title, "b-notice-title"), ...inner], "b-notice");
	/** A number tile: the number and what it counts. */
	const COUNTER = (n, heading) => {
		const num = Number(n.value).toLocaleString("en-US", { minimumFractionDigits: n.decimals || 0, maximumFractionDigits: n.decimals || 0 });
		return SECTION([P(`${esc(n.prefix || "")}${num}${esc(n.suffix || "")}`, "b-count-num"), P(heading, "b-count-label")], "b-count");
	};
	/** Link chips: Kadence Buttons (same tab, an arrow after the text). */
	const LINKS = (links) => { const id = ID(); return B("kadence/advancedbtn", { uniqueID: id, className: "b-links" }, `<div class="wp-block-kadence-advancedbtn kb-buttons-wrap kb-btns${id} b-links">${links.map((l) => `<!-- wp:kadence/singlebtn${K.json({ uniqueID: ID(), text: esc(l.text), link: l.href, icon: "fe_arrowRight", inheritStyles: "outline" })} /-->`).join("\n\n")}</div>`); };
	/** A small heading. */
	const SHEAD = (html) => H(html, 3, "b-pick-title");

	/** An icon for a card, from its words (each icon once per group). */
	const ICON_WORDS = [
		[/\b(price|pricing|cost|fees?|commissions?|revenue|money|pay|paid|payouts?|budget|cheap|free|licen[cs]e|monetiz\w*|earn\w*)\b|\$/i, "dollar-sign"],
		[/\b(secur\w*|privacy|private|protect\w*|safe\w*|trust\w*|fraud|verif\w*|encrypt\w*|complian\w*|gdpr)\b/i, "shield-halved"],
		[/\b(lock\w*|password\w*|credentials?|log ?in|sign.?in|access)\b/i, "lock"],
		[/\b(e-?mails?|mail|inbox|newsletters?|smtp)\b/i, "envelope"],
		[/\b(sms|text messages?|mobile|phones?|whatsapp)\b/i, "mobile-screen"],
		[/\b(speed|fast\w*|quick\w*|performance|instant\w*|real.?time)\b/i, "bolt"],
		[/\b(grow\w*|scal\w*|increase\w*|boost\w*|sales|conversions?|traffic)\b/i, "chart-line"],
		[/\b(analytics?|reports?|metrics?|kpis?|data|insights?|dashboards?|track\w*)\b/i, "chart-pie"],
		[/\b(automat\w*|workflows?|integrat\w*|settings?|config\w*|setup|set up)\b/i, "gear"],
		[/\b(vendors?|sellers?|merchants?|stores?|shops?|marketplaces?)\b/i, "store"],
		[/\b(customers?|buyers?|users?|people|teams?|communit\w*|audiences?|members?)\b/i, "users"],
		[/\b(carts?|checkout|orders?|purchases?|e-?commerce|woocommerce)\b/i, "cart-shopping"],
		[/\b(shipping|ship|deliver\w*|logistics|fulfil\w*)\b/i, "truck"],
		[/\b(products?|inventory|stock|catalog\w*|quotes?)\b/i, "box"],
		[/\b(search\w*|discover\w*|find\w*|seo|keywords?)\b/i, "magnifying-glass"],
		[/\b(time|schedul\w*|deadlines?|hours?|minutes?|delays?|wait\w*)\b/i, "clock"],
		[/\b(alerts?|notif\w*|remind\w*)\b/i, "bell"],
		[/\b(support|help|chat|feedback|reviews?|comments?|communicat\w*)\b/i, "comments"],
		[/\b(plugins?|extensions?|add-?ons?|connect\w*)\b/i, "plug"],
		[/\b(code|developers?|api|hooks?|php|css)\b/i, "code"],
		[/\b(servers?|host\w*|cloud|infrastructure)\b/i, "server"],
		[/\b(ideas?|tips?|strateg\w*|plans?)\b/i, "lightbulb"],
		[/\b(launch\w*|start\w*|begin\w*)\b/i, "rocket"],
		[/\b(fix\w*|repair\w*|tools?|maintain\w*|troubleshoot\w*)\b/i, "wrench"],
		[/\b(documents?|content|pages?|posts?|forms?|files?|writ\w*)\b/i, "file-lines"],
		[/\b(global\w*|world\w*|international|languages?|translat\w*)\b/i, "globe"],
		[/\b(design\w*|brand\w*|themes?|styl\w*)\b/i, "palette"],
		[/\b(calendar|dates?|events?|booking\w*|appointments?)\b/i, "calendar"],
		[/\b(quality|best|top|ratings?|stars?)\b/i, "star"],
		[/\b(risks?|warnings?|errors?|fail\w*|problems?|issues?|mistakes?)\b/i, "triangle-exclamation"],
	];
	const FALLBACK_ICONS = ["circle-check", "lightbulb", "star", "bolt", "layer-group", "puzzle-piece", "rocket", "gear"];
	const iconsFor = (cards) => {
		const used = new Set();
		return cards.map((c) => {
			for (const text of [textOf(c.title), textOf(c.desc)]) for (const [re, icon] of ICON_WORDS) if (!used.has(icon) && re.test(text)) { used.add(icon); return icon; }
			const f = FALLBACK_ICONS.find((i) => !used.has(i)) || "circle-check";
			used.add(f);
			return f;
		});
	};

	/* ---------- reading block code ---------- */
	/** Block code → a tree: { name, attrs, raw, inner, children }. */
	function parse(code) {
		const re = /<!-- (\/)?wp:([a-z0-9-]+(?:\/[a-z0-9-]+)?)(?: (\{[\s\S]*?\}))? (\/)?-->/g;
		const top = { children: [] };
		const stack = [top];
		let m;
		while ((m = re.exec(code))) {
			const [all, close, name, attrs, self] = m;
			if (close) {
				const n = stack.pop();
				n.raw = code.slice(n.start, m.index + all.length);
				n.inner = code.slice(n.innerStart, m.index);
				continue;
			}
			const n = { name, attrs: attrs ? JSON.parse(attrs) : {}, start: m.index, innerStart: m.index + all.length, children: [] };
			stack[stack.length - 1].children.push(n);
			if (self) { n.raw = all; n.inner = ""; } else stack.push(n);
		}
		return top.children;
	}
	const classOf = (n) => (n.attrs && n.attrs.className) || "";
	const hasClass = (n, c) => new RegExp(`(^|\\s)${c}(\\s|$)`).test(classOf(n));
	const isPara = (n) => n.name === "paragraph";
	const isHead = (n) => n.name === "kadence/advancedheading" || n.name === "heading";
	const isList = (n) => n.name === "list";
	const isBox = (n) => n.name === "kadence/column";
	const pHtml = (n) => (n.inner.match(/<p[^>]*>([\s\S]*)<\/p>/) || [, ""])[1].trim();
	const hHtml = (n) => (n.inner.match(/<h([1-6])[^>]*>([\s\S]*)<\/h\1>/) || [, , ""])[2].trim();
	const textHtml = (n) => (isPara(n) ? pHtml(n) : isHead(n) ? hHtml(n) : "");
	/** A list's items (inline HTML), or null when an item has a nested list. */
	const listItems = (n) => {
		const its = n.children.filter((c) => c.name === "list-item");
		if (!its.length || its.some((c) => c.children.length)) return null;
		return its.map((c) => (c.inner.match(/<li[^>]*>([\s\S]*)<\/li>/) || [, ""])[1].trim());
	};
	const ordered = (n) => !!n.attrs.ordered;
	const plainText = (h) => textOf(h);
	/** "<strong>Title.</strong> text" → { title, desc }. */
	const boldLead = (h) => {
		const m = h.match(/^<strong>([\s\S]+?)<\/strong>\s*(?:<br>\s*)?([\s\S]*)$/);
		if (!m) return null;
		let title = m[1].trim(), desc = m[2].trim();
		if (/^[:.—–-]/.test(desc)) desc = desc.replace(/^[:.—–-]+\s*/, "");
		title = title.replace(/\s*[:.—–-]+\s*$/, "");
		if (!textOf(title) || textOf(title).length > 90) return null;
		return { title, desc };
	};
	/** A box's content: { label, kind, parts }. kind: list | note | card | listcard | mixed. */
	function boxShape(n) {
		let kids = n.children.filter((c) => !(isPara(c) && !textOf(pHtml(c))));
		let label = "";
		const first = kids[0];
		if (first && kids.length > 1 && ((isPara(first) && (hasClass(first, "b-label") || hasClass(first, "b-key")) && textOf(pHtml(first)).length < 80) || isHead(first))) {
			label = textHtml(first).replace(/^<strong>([\s\S]*)<\/strong>$/, "$1");
			kids = kids.slice(1);
		}
		if (kids.length === 1 && isList(kids[0]) && listItems(kids[0])) return { label, kind: label && isHead(first) ? "listcard" : "list", list: kids[0] };
		if (kids.length && kids.length <= 4 && kids.every((c) => isPara(c) && (!classOf(c) || hasClass(c, "b-key")))) return { label, kind: label && isHead(first) ? "card" : "note", paras: kids };
		return { label, kind: "mixed", kids };
	}
	const lastHeading = (nodes, i) => { for (let j = i - 1; j >= 0; j--) if (isHead(nodes[j])) return textOf(hHtml(nodes[j])); return ""; };
	// Words that mark a section as warnings. Not "problem", "challenge", "fail" or "wrong": a post about fixing a problem
	// says "problem" in most headings, and its positive points must not get ✕ marks.
	const NEGATIVE = /mistake|avoid|risk|pitfall|don.?t|warning|downside|drawback|limitation|trade-?off|give up|cons\b|red flag/i;

	/* ---------- the designs ---------- */
	/** Titled cards: [{ title, desc (inline HTML) }]. */
	const CARD_DESIGNS = {
		reasons: (cards) => cards.every((c) => textOf(c.desc)) && cards.length <= 8 && GRID((() => { const icons = iconsFor(cards); return cards.map((c, i) => INFO(icons[i], c.title, c.desc)); })(), 1, "b-reasons"),
		kcards: (cards) => cards.length <= 9 && CARDS(cards.map((c) => SECTION([H(c.title, 3), ...(textOf(c.desc) ? [P(c.desc)] : [])], "b-card"))),
		gloss: (cards) => cards.length >= 2 && cards.length <= 10 && cards.every((c) => textOf(c.title).length <= 40 && textOf(c.desc)) && SECTION(cards.map((c) => SECTION([P(c.title, "b-gloss-t"), P(c.desc)], "b-gloss-row")), "b-gloss"),
		defs: (cards) => LIST(cards.map((c) => LI(`<strong>${c.title}</strong>${textOf(c.desc) ? " " + c.desc : ""}`)), false, "b-defs"),
		tradeoffs: (cards) => ICONLIST(cards.map((c) => `<strong>${c.title}</strong> ${c.desc}`), "triangle-exclamation", "b-tradeoffs"),
		mistakes: (cards) => SECTION([LIST(cards.map((c) => LI(`<strong>${c.title}</strong>${textOf(c.desc) ? "<br>" + c.desc : ""}`)), true)], "b-mistakes"),
		/* Numbered cause cards (problems, reasons, causes). */
		causes: (cards) => cards.length >= 2 && cards.length <= 10 && cards.every((c) => textOf(c.desc) && textOf(c.desc).length <= 260) && SECTION(cards.map((c) => SECTION([H(c.title, 3), P(c.desc)], "b-cause")), "b-causes"),
		/* Two to four terms with short names (SPF, DKIM, DMARC): the name large. */
		trio: (cards) => cards.length >= 2 && cards.length <= 4 && cards.every((c) => /^[A-Z0-9][A-Z0-9-]{1,7}$/.test(textOf(c.title).trim()) && textOf(c.desc)) && ROW(cards.map((c) => SECTION([P(c.title, "b-trio-a"), P(c.desc)], "b-trio-c")), cards.length, "b-trio"),
		/* Things to check, each a question: rows "term · question". */
		checkpoints: (cards) => cards.length >= 3 && cards.length <= 10 && cards.every((c) => /\?\s*$/.test(textOf(c.desc)) && textOf(c.desc).length <= 140) && BB.build.CHECKPOINTS(cards),
	};
	const STEP_DESIGNS = {
		rail: (steps) => steps.length >= 2 && steps.length <= 7 && steps.every((c) => textOf(c.desc).length <= 260 && !/</.test(c.desc.replace(/<\/?(strong|em|code|a)\b[^>]*>/g, ""))) && SECTION(steps.map((c) => SECTION([H(c.title, 3), ...(textOf(c.desc) ? [P(c.desc)] : [])], "b-rail-step")), "b-rail"),
		ksteps: (steps) => steps.length <= 6 && CARDS(steps.map((c) => SECTION([H(c.title, 3), ...(textOf(c.desc) ? [P(c.desc)] : [])], "b-card")), "b-cards b-cards-steps"),
		numbers: (steps) => LIST(steps.map((c) => LI(`<strong>${c.title}</strong>${textOf(c.desc) ? " — " + c.desc : ""}`)), true, "list-number"),
		/* Stage cards in a grid, "Step 1" over each title. */
		stages: (steps) => steps.length >= 3 && steps.length <= 9 && steps.every((c) => textOf(c.desc).length <= 220) && SECTION([SECTION(steps.map((c, i) => SECTION([P(`Step ${i + 1}`, "b-stage-n"), H(c.title, 3), ...(textOf(c.desc) ? [P(c.desc)] : [])], "b-stagecard")), "b-stage-grid")], "b-stages"),
	};
	const LIST_DESIGNS = {
		checks: (items, label) => [...(label ? [P(label, "b-label")] : []), ICONLIST(items, "circle-check", "b-checks")],
		chips: (items, label) => items.length >= 3 && items.every((x) => textOf(x).length <= 45) && [...(label ? [P(label, "b-label")] : []), LIST(items.map((x) => LI(x)), false, "b-chips")],
		checkbox: (items, label) => [SECTION([...(label ? [P(label, "b-label")] : []), LIST(items.map((x) => LI(x)), false, "b-checklist")], "background-white-list")],
		ask: (items, label) => [SECTION([P(label || "Ask yourself", "b-label"), LIST(items.map((x) => LI(x)))], "b-ask")],
		qlist: (items, label) => [...(label ? [P(label, "b-label")] : []), LIST(items.map((x) => LI(x)), true, "question-list")],
		/* Non-bullet looks, so a post is not a column of bullets (single-post.css). */
		/* Steps from a numbered list of short items (instructions, flows). */
		howto: (items, label) => items.length >= 2 && items.length <= 12 && [...(label ? [P(label, "b-label")] : []), SECTION(items.map((h) => SECTION([P(h)], "b-how-row")), "b-howto")],
		process: (items, label) => items.length >= 3 && items.length <= 6 && items.every((x) => textOf(x).length <= 70) && [...(label ? [P(label, "b-label")] : []), SECTION(items.map((h) => SECTION([P(h)], "b-proc-step")), `b-process b-n${items.length}`)],
		journey: (items, label) => items.length >= 3 && items.length <= 6 && items.every((x) => textOf(x).length <= 90) && [...(label ? [P(label, "b-label")] : []), SECTION(items.map((h) => SECTION([P(h)], "b-j-step")), `b-journey b-n${items.length}`)],
		stairs: (items, label) => items.length >= 3 && items.length <= 6 && items.every((x) => textOf(x).length <= 70) && [...(label ? [P(label, "b-label")] : []), SECTION(items.map((h) => SECTION([P(h)], "b-stair")), `b-stairs b-n${items.length}`)],
		chain: (items, label) => items.length >= 2 && items.length <= 5 && items.every((x) => textOf(x).length <= 150) && [...(label ? [P(label, "b-label")] : []), SECTION(items.map((h) => SECTION([P(h)], "b-link")), "b-chain")],
		/* Runs of short paragraphs: rows instead of loose text. */
		lines: (items) => items.length >= 3 && items.length <= 8 && SECTION(items.map((h) => SECTION([P(h)], "b-line")), "b-lines"),
		stack: (items) => items.length >= 3 && items.length <= 8 && SECTION(items.map((h) => SECTION([P(h)], "b-note")), "b-stack"),
		/* More non-bullet looks for lists: rows of cards, big-number cards, a vertical rail. */
		rows: (items, label) => {
			if (items.length < 2 || items.length > 12 || items.some((x) => textOf(x).length > 220)) return false;
			const cards = items.map((x) => SECTION([P(x)], "b-term"));
			const rows = [];
			for (let i = 0; i < cards.length; i += 2) rows.push(ROW(cards.slice(i, i + 2), Math.min(2, cards.length - i), "b-terms"));
			return [...(label ? [P(label, "b-label")] : []), ...rows];
		},
		numrows: (items, label) => items.length >= 2 && items.length <= 6 && items.every((x) => textOf(x).length <= 200) && [...(label ? [P(label, "b-label")] : []), ROW(items.map((x) => SECTION([P(x)], "b-card")), items.length === 4 ? 2 : Math.min(3, items.length), "b-numcards")],
		rail: (items, label) => items.length >= 2 && items.length <= 7 && items.every((x) => textOf(x).length <= 240) && [SECTION([...(label ? [P(label, "b-label")] : []), ...items.map((x) => SECTION([P(x)], "b-rail-step"))], "b-rail")],
		pairs: (items, label) => { const ps = items.map(pairOf); return ps.every(Boolean) && [...(label ? [P(label, "b-label")] : []), LIST(ps.map((x) => LI(`<strong>${x.a}</strong>${x.b}`)), false, "b-pairs")]; },
		band: (items, label) => items.length >= 3 && items.length <= 6 && items.every((x) => textOf(x).length <= 32) && [...(label ? [P(label, "b-label")] : []), LIST(items.map((x) => LI(x)), false, "b-band")],
		pillars: (items, label) => items.length >= 3 && items.length <= 5 && items.every((x) => textOf(x).length <= 45) && [...(label ? [P(label, "b-label")] : []), LIST(items.map((x) => LI(x)), true, "b-pillars")],
		tiles: (items, label) => items.length >= 3 && items.length <= 9 && items.every((x) => textOf(x).length <= 80) && [...(label ? [P(label, "b-label")] : []), LIST(items.map((x) => LI(x)), false, "b-tiles")],
		ticks: (items, label) => items.length >= 2 && items.length <= 12 && items.every((x) => textOf(x).length <= 140) && [...(label ? [P(label, "b-label")] : []), LIST(items.map((x) => LI(x)), false, "b-ticks")],
		strip: (items, label) => items.length >= 2 && items.length <= 10 && [...(label ? [P(label, "b-label")] : []), LIST(items.map((x) => LI(x)), false, "b-strip")],
		/* Consequences: numbered cards on a dashed line. */
		impacts: (items, label) => items.length >= 3 && items.length <= 7 && items.every((x) => textOf(x).length >= 25 && textOf(x).length <= 170) && [...(label ? [P(label, "b-label")] : []), SECTION(items.map((h) => P(h, "b-imp")), "b-impacts")],
		/* Numbered tiles, the last one dark. */
		numgrid: (items, label) => items.length >= 4 && items.length <= 8 && items.every((x) => textOf(x).length <= 110) && [...(label ? [P(label, "b-label")] : []), BB.build.NUMGRID(items)],
		/* Settings with switches. */
		toggles: (items, label) => items.length >= 3 && items.length <= 10 && items.every((x) => textOf(x).length <= 70) && [BB.build.TOGGLES(items, label ? esc(textOf(label)) : "", "")],
		/* A dark panel of things to look at. */
		dashboard: (items, label) => items.length >= 3 && items.length <= 8 && items.every((x) => textOf(x).length <= 120) && [BB.build.DASHBOARD(items, label ? esc(textOf(label)) : "", "Check for")],
		/* Questions to send someone (a host, a provider, support). */
		ticket: (items, label) => items.length >= 3 && items.length <= 10 && [BB.build.TICKET(items, label ? esc(textOf(label)) : "Questions to ask", "")],
		/* "If …" cases side by side. */
		ifthen: (items, label) => items.length >= 2 && items.length <= 4 && [BB.build.IFTHEN(items, label ? esc(textOf(label)) : "")],
	};
	/** Two named sides: [{ title, desc }, { title, desc }]. */
	const PAIR_DESIGNS = {
		duel: (s) => ROW(s.map((x, i) => SECTION([P(x.title, "b-duel-t"), P(x.desc)], i ? "b-duel-b" : "b-duel-a")), 2, "b-duel"),
		versus: (s) => ROW(s.map((x) => SECTION([H(x.title, 3), P(x.desc)], "b-side")), 2, "b-vs"),
		faceoff: (s) => SECTION([SECTION([P(s[0].title, "b-face-t"), P(s[0].desc)], "b-face-a"), P("VS", "b-face-vs"), SECTION([P(s[1].title, "b-face-t"), P(s[1].desc)], "b-face-b")], "b-faceoff"),
	};
	/** "0-5 km → ₹50", "Basic -> $9", "Tier 1 = 5%": { a, b }, or null. */
	const pairOf = (h) => { const m = h.replace(/^<strong>([\s\S]*?)<\/strong>/, "$1").match(/^\s*([^→]{1,60}?)\s*(?:→|-&gt;|->|=&gt;|=>|=)\s*([\s\S]{1,80})$/); return m && textOf(m[1]) && textOf(m[2]) ? { a: m[1].trim(), b: m[2].trim() } : null; };
	/** Short items no list look is left for: one line, "Zones · Distance · Weight" (plain text, not a design). */
	const dotLine = (items) => items.length >= 2 && items.length <= 10 && items.every((x) => textOf(x).length <= 40 && !/<(a|img)\b/.test(x)) ? P(items.map((x) => x.replace(/[.;,]\s*$/, "")).join(" · ")) : null;
	const NOTE_DESIGNS = {
		notice: (label, paras) => NOTICE(label || noteTitle(paras), paras.map((h) => P(h))),
		callout: (label, paras) => SECTION([...(label ? [P(label, "b-label")] : []), ...paras.map((h) => P(h))], "b-callout"),
		important: (label, paras) => SECTION([P(label || "Important", "b-label"), ...paras.map((h) => P(h))], "b-important"),
	};
	/** The note looks in the order that fits the note: "Important", "Remember" … first the amber note. */
	const noteOrder = (label) => (/^(important|remember|note|keep in mind|caution|be careful)\b/i.test(textOf(label || "")) ? ["important", "notice", "callout"] : ["notice", "callout", "important"]);
	const noteTitle = (paras) => {
		const m = paras[0].match(/^<strong>([^<]{2,40}?)[:.]?<\/strong>/);
		if (m) { paras[0] = paras[0].replace(/^<strong>[^<]*<\/strong>\s*[:.—–-]?\s*/, ""); return m[1].replace(/[:.]$/, ""); }
		return /\bfor example\b|\be\.g\.|\bsuch as\b/i.test(textOf(paras[0])) ? "Example" : "Good to know";
	};

	/** A number tile's text → { prefix, value, decimals, suffix }, or null. */
	const parseNumber = (t) => {
		const m = textOf(t).match(/^([^\d\s-]{0,3})\s?(-?\d[\d,]*(?:\.\d+)?)\s?(\S{0,6})$/);
		if (!m) return null;
		const raw = m[2].replace(/,/g, "");
		const value = Number(raw);
		if (!isFinite(value)) return null;
		return { prefix: m[1], value, decimals: (raw.split(".")[1] || "").length, suffix: m[3] };
	};
	// "No" and "Paid" only as an answer: "No risk for vendors" and "Paid per booking" are text.
	const ANSWER = "(?=$|\\s*[,;:.(+/–—-]|\\s+(?:native|built|support|free|add|plan|plugin|extension|version|only|with|in)\\b)";
	const MARKS = [[/^(yes|included|supported|built[- ]in)\b/i, "b-yes"], [new RegExp(`^(?:(?:no|none)${ANSWER}|not (?:included|supported|available)\\b)`, "i"), "b-no"], [new RegExp(`^(?:partial\\w*\\b|(?:limited|paid|add-?on|pro|premium|optional|manual)${ANSWER}|limited\\b)`, "i"), "b-meh"]];
	const SIGN = [[/^(?:✅|✔|✓)\uFE0F?\s*(?=\S)/, "b-yes"], [/^(?:❌|✗|✘|×)\uFE0F?\s*(?=\S)/, "b-no"], [/^⚠\uFE0F?\s*(?=\S)/, "b-meh"]];
	const markCells = (raw) => raw.replace(/<td>([\s\S]*?)<\/td>/g, (m, c) => {
		const t = textOf(c);
		if (!t || t.length > 32 || /<mark/.test(c)) return m;
		// "✅ Full control": the label has the colour, the sign goes.
		const sign = SIGN.find(([re]) => re.test(c));
		if (sign) return `<td><mark class="${sign[1]}">${c.replace(sign[0], "")}</mark></td>`;
		const hit = MARKS.find(([re]) => re.test(t));
		return hit ? `<td><mark class="${hit[1]}">${c.replace(/^<strong>([\s\S]*)<\/strong>$/, "$1")}</mark></td>` : m;
	});
	const setClass = (raw, from, to) => {
		// The block's own class (comment attribute + its first HTML element); its inner blocks are left alone.
		const head = raw.indexOf("-->") + 3;
		const firstTagEnd = raw.indexOf(">", head) + 1;
		const fix = (s) => s.replace(new RegExp(`(^|\\s|")${from}(?=\\s|"|$)`), `$1${to}`).replace(/ {2,}/g, " ").replace(/" /, '"').replace(/ "/, '"');
		return fix(raw.slice(0, head)) + fix(raw.slice(head, firstTagEnd)) + raw.slice(firstTagEnd);
	};
	const titleLike = (h) => {
		const t = textOf(h);
		if (t.length < 6 || t.length > 75 || /[.!,;:…"”’']$/.test(t) || /^["“‘']/.test(t)) return false;
		const words = t.split(/\s+/).filter((w) => w.length > 3);
		return words.length >= 1 && t.split(/\s+/).length >= 2 && words.filter((w) => /^[A-Z0-9&]/.test(w)).length / words.length >= 0.6;
	};
	const linksOnly = (h) => {
		const as = [...h.matchAll(/<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
		if (!as.length) return null;
		const rest = textOf(h.replace(/<a [\s\S]*?<\/a>/g, "")).replace(/[\s·|,•–—-]/g, "");
		return rest ? null : as.map((a) => ({ href: a[1].replace(/&amp;/g, "&"), text: textOf(a[2]) }));
	};

	/** How many times each design may appear in one post. */
	const MAX_USES = 2;
	class Uses {
		constructor() { this.m = new Map(); }
		n(k) { return this.m.get(k) || 0; }
		has(k) { return this.n(k) >= (/^(keyline|statement|pull)$/.test(k) ? 1 : MAX_USES); }
		add(k) { this.m.set(k, this.n(k) + 1); return this; }
	}
	const SEEN = { gloss: /"b-gloss"/, dosdonts: /"b-dd"/, lines: /"b-lines"/, stack: /"b-stack"/, terms: /"b-terms"/, point: /"b-point"/, howto: /"b-howto"/, process: /"b-process/, journey: /"b-journey/, stairs: /"b-stairs/, chain: /"b-chain"/, fields: /"b-fields"/, topics: /"b-topics"/, tldr: /"b-tldr"/, rows: /"b-terms"/, numrows: /"b-numcards"/, rail: /"b-rail"/, example: /"b-example"/, formula: /"b-formula"/, myth: /"b-myth"/, bignum: /"b-bignum"/, define: /"b-define"/, split: /"b-split"/, reasons: /"b-reasons"/, timeline: /"b-switch"/, checks: /"b-checks"/, notice: /"b-notice"/, counters: /"b-math"/, links: /"b-links"/, tradeoffs: /"b-tradeoffs"/, listcards: /"b-listcards"/, causes: /"b-causes"/, trio: /"b-trio"/, checkpoints: /"b-checkpoints"/, stages: /"b-stages"/, impacts: /"b-impacts"/, numgrid: /"b-numgrid"/, toggles: /"b-toggles"/, dashboard: /"b-dash"/, ticket: /"b-ticket"/, ifthen: /"b-ifthen"/, important: /"b-important"/, pull: /"b-pull"/, record: /"b-recordwin"/ };
	/** Boxes the design step may restyle (takeaways, ask, mistakes … keep their look). */
	const plainBox = (n) => isBox(n) && /^(b-box|background-white-list|b-callout|b-card|)$/.test(classOf(n).trim());

	const plainPara = (n) => n && isPara(n) && !classOf(n);
	const endsSentence = (t) => /[.!:;,…]$/.test(t);
	/** A short line that reads as a title (no full stop), alone in its paragraph. */
	const shortTitle = (n) => { if (!plainPara(n)) return false; const t = textOf(pHtml(n)); return t.length >= 3 && t.length <= 80 && !endsSentence(t) && !/^["“]/.test(t); };
	const shortLine = (n) => { if (!plainPara(n)) return false; const t = textOf(pHtml(n)); return t.length >= 2 && t.length <= 70 && !/[.:;]$/.test(t); };
	const longPara = (n) => plainPara(n) && textOf(pHtml(n)).length >= 80;
	const quoted = (t) => /^["“][\s\S]{40,400}["”]$/.test(t);
	const CLOSING = /^(conclusion|wrapping up|wrap-?up|final (thoughts|words?)|the bottom line|bottom line|in (short|summary|closing)|summary|to sum up|closing thoughts)\b/i;
	const QUOTE = (paras, cite, className) => K.B("quote", { className }, `<blockquote class="wp-block-quote${className ? " " + className : ""}">${paras.map((h) => P(h)).join("\n\n")}${cite ? `<cite>${cite}</cite>` : ""}</blockquote>`);

	/** Last pass: a design that is in the post already is taken apart (its content kept, plain). */
	const SAME_OK = new Set(["paragraph", "kadence/advancedheading", "heading", "image", "separator", "embed", "video", "html", "code", "vulopilot/faq", "kadence/advancedbtn", "details", "list-item", "gallery"]);
	const TEXT_CLASSES = /^(b-lead|b-key|b-label|b-intro|b-pick-need|b-stat-n|)$/;
	function unique(code) {
		const seen = new Map();
		const out = [];
		const queue = parse(code);
		let quotes = 0;
		while (queue.length) {
			const n = queue.shift();
			const c = classOf(n).trim();
			if (n.name === "quote") {
				quotes++;
				if (quotes === 1) out.push(n.raw);
				else if (quotes === 2 && !/is-style-large/.test(c)) out.push(QUOTE(n.children.filter(isPara).map(pHtml), (n.inner.match(/<cite>([\s\S]*?)<\/cite>/) || [, ""])[1], "is-style-large"));
				else out.push(...n.children.filter(isPara).map((p) => P(`<em>${pHtml(p)}</em>`)), ...((n.inner.match(/<cite>([\s\S]*?)<\/cite>/) || [])[1] ? [P("— " + n.inner.match(/<cite>([\s\S]*?)<\/cite>/)[1])] : []));
				continue;
			}
			if (/(^|\s)b-terms(\s|$)/.test(c)) { out.push(n.raw); continue; }
			if ((SAME_OK.has(n.name) && TEXT_CLASSES.test(c)) || (n.name === "list" && !c)) { out.push(n.raw); continue; }
			const sig = n.name + "." + c;
			if ((seen.get(sig) || 0) < (/(^|\s)b-(statement|pull|key)(\s|$)/.test(c) ? 1 : 9)) { seen.set(sig, (seen.get(sig) || 0) + 1); out.push(n.raw); continue; }
			// Seen: plain content instead.
			if (n.name === "list") { const its = listItems(n); out.push(its ? LIST(its.map((x) => LI(x)), ordered(n)) : n.raw.replace(/ \{"[^}]*"className":"[^"]*"[^}]*\}/, "").replace(/ class="wp-block-list [^"]*"/, ' class="wp-block-list"')); continue; }
			if (n.name === "table") { out.push(n.raw.replace(/<!-- wp:table( \{[^>]*\})? -->/, "<!-- wp:table -->").replace(/<figure class="wp-block-table[^"]*">/, '<figure class="wp-block-table">')); continue; }
			if (n.name === "paragraph") { out.push(P(pHtml(n))); continue; }
			if (n.name === "uagb/icon-list") { out.push(LIST(n.children.map((ch) => LI(ch.attrs.label || "")))); continue; }
			// Number tiles again: a list, each "Label: <strong>number</strong> note" (not loose lines).
			if (n.name === "kadence/rowlayout" && /(^|\s)b-stats(\s|$)/.test(c)) {
				const lines = n.children.filter(isBox).map((col) => {
					const ps = col.children.filter(isPara);
					const num = ps.find((p) => /(^|\s)b-stat-n(\s|$)/.test(classOf(p)));
					const rest = ps.filter((p) => p !== num).map(pHtml).filter((t) => textOf(t));
					const n0 = num ? `<strong>${pHtml(num)}</strong>` : "";
					return rest.length >= 2 ? `${rest[0]}: ${n0} ${rest.slice(1).join(" ")}` : `${n0} ${rest.join(" ")}`.trim();
				}).filter((t) => textOf(t));
				if (lines.length) { out.push(LIST(lines.map((t) => LI(t)))); continue; }
			}
			if (n.name === "kadence/rowlayout") { queue.unshift(...n.children.flatMap((col) => (isBox(col) ? col.children : [col]))); continue; }
			if (n.children.length) { queue.unshift(...n.children); continue; }
			out.push(n.raw);
		}
		return out.join("\n\n") + "\n";
	}

	/** The designs that MEAN what a list is (plain when they are used): questions, a to-do checklist, tags, points. */
	const TODO = /checklist|check ?list|\bcheck\b|verify|before (you|launch|going|upgrading|updating|switching|installing)|make sure|are you ready|readiness|prepare|preparation|requirements?|to-?do|pre-?launch/i;
	const listMeaning = (items, label, context, source) => {
		const ctx = textOf(label) + " " + context;
		if (items.every((x) => /\?\s*$/.test(textOf(x)))) return /\b(ask|contact|support|provider|host(ing)?|vendor|developer|agency|team)\b/i.test(ctx) ? ["ticket", "ask", "qlist"] : ["ask", "qlist", "ticket"];
		if (items.every((x) => /^(<strong>)?\s*if\b/i.test(x))) return ["ifthen", "strip", "rows"];
		if (items.every((x) => pairOf(x))) return ["pairs", "strip"];
		if (/\b(settings?|options?|notifications?|toggles?|enable[ds]?|switch(es)?|turn (on|off))\b/i.test(ctx) && items.every((x) => textOf(x).length <= 70)) return ["toggles", "checks", "ticks"];
		if (/b-checklist/.test(source) || TODO.test(ctx)) return ["checkbox", "dashboard", "checks", "ticks", "rows"];
		if (items.length >= 3 && items.every((x) => textOf(x).split(/\s+/).length <= 4)) return ["chips", "tiles", "ticks", "strip", "checks"];
		if (/\b(consequences?|impacts?|effects?|results?|leads? to|happens|problems?|creates?)\b/i.test(ctx)) return ["impacts", "checks", "ticks", "strip", "rows"];
		return ["checks", "tiles", "ticks", "strip", "rows"];
	};

	/** The whole post, boxes and cards included: the key line look once; later highlighted lines are normal text
	 * (only punchy lines of up to 40 characters bold). */
	const oneKeyLine = (code) => {
		let seen = 0;
		return code.replace(/<!-- wp:paragraph \{"className":"b-key"\} -->\n<p class="b-key">([\s\S]*?)<\/p>\n<!-- \/wp:paragraph -->/g, (m, h) => {
			if (++seen <= 1) return m;
			const inner = h.replace(/^<strong>([\s\S]*)<\/strong>$/, "$1");
			return P(textOf(inner).length <= 40 ? `<strong>${inner}</strong>` : inner);
		});
	};


	/* ---------- the look budget: not a post of cards and tables ---------- */
	const MAX_BOXES = 2;   // card-like groups (cards, terms, topics, reasons, tiles …) in one post
	const MAX_TABLES = 2;  // tables with a design (the others become flat text)
	const BOX_CLASS = /(^|\s)(b-cards|b-numcards|b-terms|b-topics|b-reasons|b-tiles|b-ticks|b-pillars|b-minis|b-layers|b-plans|b-matrix)(\s|$)/;
	/** The blocks of a node's content as { title, body[] }: a heading (or a short first line) and what follows. */
	const itemOf = (col) => {
		const kids = col.children.filter((c) => c.name !== "kadence/iconlist" && !(isPara(c) && !textOf(pHtml(c))) && !(isList(c) && !listItems(c) && !c.children.length));
		let title = "", body = kids;
		if (kids[0] && (isHead(kids[0]) || (isPara(kids[0]) && textOf(pHtml(kids[0])).length <= 90 && !/[.!?]$/.test(textOf(pHtml(kids[0])))))) { title = isHead(kids[0]) ? hHtml(kids[0]) : pHtml(kids[0]); body = kids.slice(1); }
		return { title: title.replace(/^<strong>([\s\S]*)<\/strong>$/, "$1"), body: body.map((b) => b.raw) };
	};
	/** Flat looks (no boxes): columns under a rule, numbered rows, a ruled list. */
	const FLAT = [
		(it) => ROW(it.map((x) => SECTION([...(x.title ? [H(x.title, 3)] : []), ...x.body], "b-mark")), it.length === 4 ? 2 : Math.min(3, it.length), "b-marks"),
		(it) => SECTION(it.map((x) => SECTION([...(x.title ? [H(x.title, 3)] : []), ...x.body], "b-edit-row")), "b-edit"),
		(it) => SECTION(it.map((x) => SECTION([...(x.title ? [P(x.title, "b-rule-t")] : []), ...x.body], "b-rule-item")), "b-ruled"),
		(it) => SECTION(it.map((x) => SECTION([P(x.title, "b-gloss-t"), ...x.body], "b-gloss-row")), "b-gloss"),
		(it) => SECTION(it.map((x) => SECTION([...(x.title ? [P(`<strong>${x.title}</strong>`)] : []), ...x.body], "b-line")), "b-lines"),
	];
	/** The flat look for a group: numbered rows only when the titles carry no numbers of their own. */
	const pick = (items, n) => { if (items.every((x) => !x.title)) return 4; const numbered = items.some((x) => /^(step\s*\d|\d+[.)]|\d+\s)/i.test(textOf(x.title || ""))); if (items.length >= 2 && items.length <= 10 && items.every((x) => x.title && textOf(x.title).length <= 40 && x.body.length === 1)) return 3; const k = (n === undefined ? 0 : n) % 3; return numbered && k === 1 ? 2 : k; };
	function balance(code) {
		const nodes = parse(code);
		const out = [];
		let boxes = 0, tables = 0, flatN = 0, prevBox = false;
		// Rows of the same term cards, one after another, are one group.
		for (let i = 0; i < nodes.length; i++) {
			const isTerms = (x) => x && x.name === "kadence/rowlayout" && /(^|\s)b-terms(\s|$)/.test(classOf(x));
			if (!isTerms(nodes[i]) || !isTerms(nodes[i + 1])) continue;
			let j = i + 1;
			while (isTerms(nodes[j])) j++;
			const g = nodes.slice(i, j);
			nodes.splice(i, g.length, { ...g[0], children: g.flatMap((x) => x.children), raw: g.map((x) => x.raw).join("\n\n") });
		}
		for (const n of nodes) {
			const c = classOf(n);
			// Card-like groups: the first MAX_BOXES stay; later ones are flat (consecutive rows of one group count once).
			const isBoxy = (n.name === "kadence/rowlayout" || n.name === "kadence/column" || n.name === "list") && BOX_CLASS.test(c);
			if (isBoxy) {
				const same = prevBox && /(^|\s)b-terms(\s|$)/.test(c);
				prevBox = /(^|\s)b-terms(\s|$)/.test(c);
				if (same) { out.push(n.raw); continue; }
				if (++boxes <= MAX_BOXES) { out.push(n.raw); continue; }
				if (n.name === "list") {
					const its = listItems(n);
					if (its && its.length >= 2) { out.push(its.every((x) => textOf(x).length <= 40) ? LIST(its.map((x) => LI(x)), false, "b-chips") : FLAT[2](its.map((x) => ({ title: "", body: [P(x)] })))); continue; }
					out.push(n.raw);
					continue;
				}
				let cols = [];
				if (n.name === "kadence/rowlayout") cols = n.children.filter(isBox);
				else cols = n.children.filter((x) => isBox(x));
				const items = cols.map(itemOf).filter((x) => x.title || x.body.length);
				if (items.length >= 2 && items.every((x) => !x.body.length && textOf(x.title).length <= 45)) { out.push(LIST(items.map((x) => LI(x.title)), false, "b-chips")); continue; }
				if (items.length >= 2 && flatN < 12) { out.push(FLAT[pick(items, flatN)](items)); flatN++; continue; }
				// Looks used up: the content as headings and text.
				if (items.length >= 2) { out.push(...items.flatMap((x) => [...(x.title ? [H(x.title, 3)] : []), ...x.body])); continue; }
				out.push(n.raw);
				continue;
			}
			prevBox = false;
			// Tables: the first MAX_TABLES keep their design; later ones become flat rows ("Row: Heading value · Heading value").
			if (n.name === "table") {
				if (++tables <= MAX_TABLES) { out.push(n.raw); continue; }
				const rows = [...n.inner.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((m) => [...m[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map((x) => x[1].trim()));
				const head = /<thead>/.test(n.inner) ? rows.shift() : null;
				if (rows.length >= 2 && rows.every((r) => r.length >= 2)) {
					const items = rows.map((r) => ({ title: r[0].replace(/^<strong>([\s\S]*)<\/strong>$/, "$1"), body: [P(r.slice(1).map((v, i) => (head && head[i + 1] && rows[0].length > 2 ? `<strong>${head[i + 1]}:</strong> ` : "") + v).join(" · "))] }));
					out.push(FLAT[pick(items, flatN++)](items));
					continue;
				}
			}
			out.push(n.raw);
		}
		return out.join("\n\n") + "\n";
	}

	/* ---------- numbered sub-headings ---------- */
	// The H3s under one H2 that are a series ("10 ways to fix …", "Step 1: …", "Common mistakes"): each gets a badge
	// from single-post.css ("FIX 01/10", "STEP 1", "01/10"): class b-series, b-of-<count> and b-series-fix / -step.
	// A number the title already has ("Step 3:", "3.") is taken out (the badge shows it). Other H3s stay plain.
	const SERIES_WORDS = /\b(ways?|steps?|fix(es)?|tips?|mistakes?|reasons?|things|methods?|tactics|strategies|questions?|checks?|types?|features?|practices|rules|ideas|signs|benefits|factors|stages|options|tools|errors|problems)\b/i;
	const NUM_PREFIX = /^(?:(step|fix|tip|part|stage|no\.?|#)\s*)?(\d{1,2})(?:\s*\/\s*\d{1,2})?\s*[.:)\-–—]\s+/i;
	const withClass = (raw, cls) => {
		const head = raw.match(/^<!-- wp:([\w/-]+)( \{[\s\S]*?\})? -->/);
		if (!head) return raw;
		const attrs = head[2] ? JSON.parse(head[2].trim()) : {};
		attrs.className = [attrs.className, cls].filter(Boolean).join(" ");
		return raw.replace(head[0], `<!-- wp:${head[1]}${K.json(attrs)} -->`).replace(/<h3( class="([^"]*)")?/, (m, c, v) => `<h3 class="${[v, cls].filter(Boolean).join(" ")}"`);
	};
	function series(code) {
		const nodes = parse(code);
		const groups = [];
		let cur = null;
		for (let i = 0; i < nodes.length; i++) {
			const n = nodes[i];
			if (!isHead(n)) continue;
			if (/<h2/.test(n.inner)) { cur = { h2: textOf(hHtml(n)), h3: [] }; groups.push(cur); continue; }
			if (/<h3/.test(n.inner) && cur && !classOf(n).trim()) cur.h3.push(i);
		}
		const change = new Map();
		for (const g of groups) {
			const count = g.h3.length;
			if (count < 3 || count > 30) continue;
			const titles = g.h3.map((i) => textOf(hHtml(nodes[i])));
			const numberedAll = titles.every((t) => NUM_PREFIX.test(t));
			const inTitle = (g.h2.match(/\b(\d{1,2})\b/) || [])[1];
			if (!(numberedAll || Number(inTitle) === count || SERIES_WORDS.test(g.h2))) continue;
			const word = /\bfix(es|ing)?\b/i.test(g.h2) || titles.every((t) => /^fix\b/i.test(t)) ? "fix" : /\bsteps?\b|step-by-step|how to (set ?up|install|create|configure|build|add)/i.test(g.h2) || titles.every((t) => /^step\b/i.test(t)) ? "step" : "";
			for (const i of g.h3) {
				let raw = withClass(nodes[i].raw, `b-series b-of-${count}${word ? " b-series-" + word : ""}`);
				raw = raw.replace(/(<h3[^>]*>)(\s*(?:<strong>)?)([\s\S]*?)(<\/h3>)/, (m, open, lead, inner, close) => open + lead + inner.replace(NUM_PREFIX, "") + close);
				change.set(i, raw);
			}
		}
		if (!change.size) return code;
		return nodes.map((n, i) => change.get(i) || n.raw).join("\n\n") + "\n";
	}

	/* ---------- readable text ---------- */
	// A post written one sentence per paragraph is a column of loose lines nobody reads. Short paragraphs in a row become
	// paragraphs of 2-5 sentences; a line that ends with ":" goes with what it introduces. Whole-bold sentences lose the bold
	// (dozens of them highlight nothing), except a few that can stand alone, at least three sections apart: those get the
	// highlighted looks (statement, pull, key line: each once). Not touched: titles, "Name: text" lines, numbered lines,
	// formulas, flows with arrows, "If ..." cases, instructions, link lines.
	const STANDALONE = /^(and|but|so|or|yet|then|it|its|it[’']s|that|that[’']s|this|these|those|they|he|she|we|you[’']ve|you[’']re|because|which|not|now|if|when|while|instead|also|only|here|there)\b/i;
	const ACTION = /^(go to|search|click|select|open|choose|enter|install|save|press|type|log in|sign in|activate|download|upload|copy|paste|navigate|fill|submit|scroll|tap|turn on|enable|disable)\b/i;
	const wholeBold = (h) => { const m = h.match(/^<strong>([\s\S]*)<\/strong>$/); return m && !/<\/?strong>/.test(m[1]) ? m[1] : null; };
	let KEYS = new Set(); // sentences the author had in bold: ensure() picks from them
	function prose(code) {
		KEYS = new Set();
		const nodes = parse(code);
		const loose = (n, i) => {
			if (!plainPara(n)) return false;
			const h = pHtml(n), t = textOf(h);
			if (!t || /<(img|br)\b/.test(h) || linksOnly(h)) return false;
			if (/→|-&gt;|^\s*(myth|fact|example|step \d+)\s*:/i.test(h) || (/\s=\s/.test(t) && t.length <= 150)) return false;
			if (/^\s*(\d{1,2}|[a-h])[.)]\s/.test(t) || ACTION.test(t)) return false;
			const lead = boldLead(h);
			if (lead && textOf(lead.desc) && textOf(lead.title).length <= 60 && !/^[a-z]/.test(textOf(lead.desc))) return false;
			// A title: no full stop, and longer text after it.
			if (shortTitle(n) && t.split(/\s+/).length >= 2 && nodes[i + 1] && (isHead(nodes[i + 1]) || longPara(nodes[i + 1]))) return false;
			// Two or more "If ..." cases in a row stay side by side.
			const isIf = (x) => plainPara(x) && /^if\b/i.test(textOf(pHtml(x)));
			if (isIf(n) && (isIf(nodes[i + 1]) || isIf(nodes[i - 1]))) return false;
			return true;
		};
		const ok = nodes.map(loose);
		const bolds = nodes.filter((n, i) => ok[i] && wholeBold(pHtml(n))).length;
		let h2 = 0, last = -9, kept = 0;
		const keep = new Set();
		nodes.forEach((n, i) => {
			if (isHead(n) && /<h2/.test(n.inner)) h2++;
			if (!ok[i] || !h2 || kept >= 3 || h2 - last < 3) return;
			const b = wholeBold(pHtml(n)), t = b && textOf(b);
			if (t && t.length >= 50 && t.length <= 150 && /[.!]$/.test(t) && !/\s[+=→]\s/.test(t) && !/<a /.test(b) && !STANDALONE.test(t) && !(nodes[i - 1] && (isHead(nodes[i - 1]) || /:$/.test(textOf(textHtml(nodes[i - 1])))))) { keep.add(i); kept++; last = h2; }
		});
		const out = [];
		let buf = [];
		const len = () => buf.reduce((a, h) => a + textOf(h).length + 1, 0);
		let tail = null; // the paragraph made last: { at, h } while nothing came after it
		const flush = () => {
			if (!buf.length) return;
			const h = buf.join(" ").replace(/^[a-z]+(?![\w(.])/, (x) => x[0].toUpperCase() + x.slice(1)); // not "reCAPTCHA"
			// A last short line joins the paragraph before it.
			if (tail && tail.at === out.length - 1 && textOf(h).length < 90 && textOf(tail.h).length + textOf(h).length <= 520 && !/:$/.test(textOf(h))) { tail.h += " " + h; out[tail.at] = P(tail.h); }
			else { out.push(P(h)); tail = { at: out.length - 1, h }; }
			buf = [];
		};
		nodes.forEach((n, i) => {
			if (!ok[i] || keep.has(i)) { flush(); out.push(n.raw); return; }
			let h = pHtml(n);
			const b = wholeBold(h);
			if (b && (bolds > 4 || buf.length)) { h = b; if (textOf(b).length >= 45 && textOf(b).length <= 190 && /[.!]$/.test(textOf(b))) KEYS.add(b); }
			const t = textOf(h).length, had = len(), open = buf.length && /:$/.test(textOf(buf[buf.length - 1]));
			if (buf.length && !open && (had + t > 430 || had >= 280 || buf.length >= 6)) flush();
			buf.push(h);
		});
		flush();
		return out.join("\n\n") + "\n";
	}

	/* ---------- no section without a design ---------- */
	// A section (H2) that is only text, or four and more plain paragraphs in a row, gets ONE sentence picked out where it
	// stands (the text before and after it stays in order): a sentence the author had in bold, else a short last paragraph.
	// Three looks in turn. Never after a line that ends with ":" and never a sentence that needs the one before it.
	const POINTS = [
		(h) => SECTION([P("Key point", "b-label"), P(h)], "b-point"),
		(h) => SECTION([P("Remember", "b-label"), P(h)], "b-callout"),
		(h) => NOTICE("In short", [P(h)]),
	];
	const PLAIN_OK = /^(b-lead|b-intro|b-label|)$/;
	function ensure(code) {
		const nodes = parse(code);
		const out = [];
		let turn = 0, sec = [];
		const designed = (n) => !(isPara(n) && PLAIN_OK.test(classOf(n).trim())) && !(isHead(n) && !/b-series/.test(classOf(n))) && !(isList(n) && !classOf(n).trim());
		const pickIn = (run) => {
			// 1. an author's bold sentence inside a paragraph   2. a short closing paragraph
			for (const free of [true, false]) for (const n of run) {
				const h = pHtml(n);
				for (const k of KEYS) {
					const at = h.indexOf(k);
					if (at < 0) continue;
					const before = h.slice(0, at).trim(), after = h.slice(at + k.length).trim();
					if (/:$/.test(textOf(before)) || (free && STANDALONE.test(textOf(k))) || (!free && /^(and|but|so|or|because|which|not|it[’']s|that[’']s|they)\b/i.test(textOf(k)))) continue;
					if (before && textOf(before).length < 40) continue;
					if ((before.match(/<strong>/g) || []).length !== (before.match(/<\/strong>/g) || []).length) continue;
					return [n, [...(before ? [P(before)] : []), k, ...(after ? [P(after)] : [])], k];
				}
			}
			const last = [...run].reverse().find((n) => { const t = textOf(pHtml(n)); return t.length >= 60 && t.length <= 280 && !/[:?]$/.test(t) && !/^(and|but|so|or|because|which)\b/i.test(t); });
			if (last && run.indexOf(last) > 0) return [last, [pHtml(last)], pHtml(last)];
			// 3. a sentence that stands alone, nearest to the end of the text
			for (const strict of [true, false]) for (const n of [...run].reverse()) {
				const parts = pHtml(n).match(/[^.!?]+[.!?]+["”’]?(?:\s+|$)/g) || [];
				if (parts.join("") !== pHtml(n)) continue;
				for (let i = parts.length - 1; i >= (n === run[0] ? 1 : 0); i--) {
					const k = parts[i].trim(), t = textOf(k), before = parts.slice(0, i).join("").trim(), after = parts.slice(i + 1).join("").trim();
					if (/[<“”"]/.test(k) || !/[.!]$/.test(t) || t.length < 50 || t.length > 200 || /:$/.test(textOf(before))) continue;
					if (strict ? STANDALONE.test(t) : /^(and|but|so|or|yet|then|because|which|also|not|instead)\b/i.test(t)) continue;
					if ((before && textOf(before).length < 50) || (after && textOf(after).length < 50)) continue;
					if ((before.match(/<strong>|<a /g) || []).length !== (before.match(/<\/strong>|<\/a>/g) || []).length) continue;
					return [n, [...(before ? [P(before)] : []), k, ...(after ? [P(after)] : [])], k];
				}
			}
			return null;
		};
		const end = () => {
			const title = sec[0] && isHead(sec[0]) ? textOf(hHtml(sec[0])) : "";
			const has = sec.some(designed);
			const change = new Map();
			let run = [];
			const close = () => {
				if (run.length && ((!has && !change.size && (run.length >= 2 || textOf(pHtml(run[0])).length > 260)) || run.length >= 4)) {
					const p = pickIn(run);
					if (p) change.set(p[0], p[1].map((x) => (x === p[2] ? POINTS[turn++ % POINTS.length](x) : x)).join("\n\n"));
				}
				run = [];
			};
			if (!/^(frequently asked|faqs?\b|key takeaways)/i.test(title)) sec.forEach((n) => { if (isPara(n) && !classOf(n).trim()) run.push(n); else close(); });
			close();
			sec.forEach((n) => out.push(change.get(n) || n.raw));
			sec = [];
		};
		nodes.forEach((n) => { if (isHead(n) && /<h2/.test(n.inner)) end(); sec.push(n); });
		end();
		return out.join("\n\n") + "\n";
	}

	/* ---------- the post ---------- */
	function design(code) {
		code = prose(code);
		const nodes = parse(code);
		if (!nodes.length) return code;
		// Designs the code has already (Markdown sections, a post designed by hand) count as used.
		const used = new Uses();
		for (const [k, re] of Object.entries(SEEN)) for (let c = (code.match(new RegExp(re.source, "g")) || []).length; c > 0; c--) used.add(k);
		// Each post its own order of looks: the designs that fit a piece of content are tried in an order that comes
		// from the post's text (not always the same first design), so posts with the same structure look different.
		// A design that MEANS the content (a ticket for questions to a host, SPF/DKIM terms …) stays first.
		const SEED = [...textOf(code).slice(0, 3000)].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);
		let calls = 0;
		const PINNED = new Set(["causes", "trio", "checkpoints", "ticket", "toggles", "ifthen", "checkbox", "ask", "important", "tradeoffs", "pairs"]);
		const vary = (order) => {
			if (order.length < 3) return order;
			const head = PINNED.has(order[0]) ? [order[0]] : [];
			const rest = order.slice(head.length);
			const k = (SEED + 7 * calls++) % rest.length;
			return [...head, ...rest.slice(k), ...rest.slice(0, k)];
		};
		const take = (designs, order, input, label) => {
			// A design not used yet first; one used once only when none is left (each at most twice).
			order = vary(order);
			// Then the least used one that fits: content is never left without a design because "all are used".
			for (let pass = 0; pass <= 8; pass++) {
				for (const name of order) {
					if (used.n(name) !== pass) continue;
					const out = designs[name](input, label);
					if (out) { used.add(name); return Array.isArray(out) ? out : [out]; }
				}
			}
			return null;
		};
		const out = [];
		const hasLead = nodes.some((n) => isPara(n) && /(^|\s)b-(lead|intro)(\s|$)/.test(classOf(n)));
		let leadDone = hasLead;
		const hasH2 = nodes.some((x) => isHead(x) && /<h2/.test(x.inner));
		// The opening (before the first H2) is a story or a lead-in: it stays running text.
		const firstH2 = nodes.findIndex((x) => isHead(x) && /<h2/.test(x.inner));
		// The H3s of an H2 with three or more of them are a series: all look the same, none becomes a design of its own.
		const inSeries = new Set();
		{ let g = []; const end = () => { if (g.length >= 3) g.forEach((n) => inSeries.add(n)); g = []; }; nodes.forEach((x) => { if (!isHead(x)) return; if (/<h2/.test(x.inner)) end(); else if (/<h3/.test(x.inner)) g.push(x); }); end(); }
		for (let i = 0; i < nodes.length; i++) {
			const n = nodes[i];
			const inIntro = hasH2 && i < firstH2;
			const negative = NEGATIVE.test(lastHeading(nodes, i));
			const heading = lastHeading(nodes, i);
			// The card looks that fit the cards: short names (SPF, DKIM) → big terms; every text a question → check rows;
			// a section about causes / problems → numbered cause cards; warnings → trade-offs.
			const cardOrder = (cards) => {
				const base = negative ? ["tradeoffs", "mistakes", "causes"] : ["gloss", "reasons", "defs", "kcards"];
				if (cards && cards.length >= 2 && cards.length <= 4 && cards.every((c) => /^[A-Z0-9][A-Z0-9-]{1,7}$/.test(textOf(c.title).trim()))) return ["trio", ...base];
				if (cards && cards.length >= 3 && cards.every((c) => /\?\s*$/.test(textOf(c.desc)))) return ["checkpoints", ...base];
				if (!negative && /\b(causes?|why|problems?|issues?|errors?|fail\w*)\b/i.test(heading)) return ["causes", ...base];
				return base;
			};

			// Topic sections in a row ("What is SPF?", "What is DKIM?" …: an H3 and two to five paragraphs): one group of topic cards.
			if (isHead(n) && /<h3/.test(n.inner) && !used.has("topics")) {
				const groups = [];
				let j = i;
				while (j < nodes.length && isHead(nodes[j]) && /<h3/.test(nodes[j].inner)) {
					const ps = [];
					let k = j + 1;
					while (k < nodes.length && plainPara(nodes[k]) && ps.length < 5) ps.push(pHtml(nodes[k++]));
					if (ps.length < 2 || ps.some((x) => textOf(x).length > 620)) break;
					const extra = [];
					if (nodes[k] && isBox(nodes[k]) && !/b-(cards|stats)/.test(classOf(nodes[k]))) extra.push(nodes[k++].raw);
					groups.push({ title: hHtml(nodes[j]), paras: ps, extra });
					j = k;
				}
				if (groups.length >= 2) { used.add("topics"); out.push(BB.build.TOPICS(groups)); i = j - 1; continue; }
			}
			// Every H3 of a section with one or two short paragraphs ("3 reasons …", "6 questions …"): one group of cards or steps.
			if (isHead(n) && /<h3/.test(n.inner) && !classOf(n).trim()) {
				const g = [];
				let j = i;
				while (j < nodes.length && isHead(nodes[j]) && /<h3/.test(nodes[j].inner)) {
					const ps = [];
					let k = j + 1;
					while (k < nodes.length && plainPara(nodes[k]) && ps.length < 3) ps.push(pHtml(nodes[k++]));
					const len = ps.reduce((a, x) => a + textOf(x).length, 0);
					if (!ps.length || ps.length > 2 || len > 380 || /:\s*$/.test(textOf(ps[ps.length - 1]))) break;
					g.push({ title: hHtml(nodes[j]), desc: ps.join(" ") });
					j = k;
				}
				const whole = j >= nodes.length || (isHead(nodes[j]) && !/<h3/.test(nodes[j].inner)) || !isHead(nodes[j]);
				const before = nodes.slice(0, i).reverse().find(isHead);
				if (g.length >= 2 && g.length <= 9 && whole && before && !/<h3/.test(before.inner)) {
					const h2 = textOf(hHtml(before));
					const numbered = g.every((x) => NUM_PREFIX.test(textOf(x.title)));
					const items = g.map((x) => ({ title: x.title.replace(NUM_PREFIX, ""), desc: x.desc }));
					const d = /\b(steps?|how to|before you|questions?|checklist|process)\b/i.test(h2) ? take(STEP_DESIGNS, ["rail"], items)
						: NEGATIVE.test(h2) || /\b(causes?|problems?|issues?|errors?|fail\w*)\b/i.test(h2) ? take({ causes: CARD_DESIGNS.causes, kcards: CARD_DESIGNS.kcards }, ["causes", "kcards"], items)
						: numbered && !used.has("numgridc") ? (used.add("numgridc"), [CARDS(items.map((c) => SECTION([H(c.title, 3), P(c.desc)], "b-card")), "b-numcards")])
						: take({ reasons: CARD_DESIGNS.reasons, kcards: CARD_DESIGNS.kcards }, ["reasons", "kcards"], items);
					if (d) { out.push(...d); i = j - 1; continue; }
				}
			}
			// A small section (an H3 and one or two short paragraphs): the title on the left, the text on the right.
			if (isHead(n) && /<h3/.test(n.inner) && !inSeries.has(n) && !used.has("split")) {
				const ps = [];
				for (let j = i + 1; j < nodes.length && plainPara(nodes[j]) && ps.length < 2; j++) ps.push(nodes[j]);
				const after = nodes[i + 1 + ps.length];
				const total = ps.reduce((a, x) => a + textOf(pHtml(x)).length, 0);
				if (ps.length && ps.every((x) => textOf(pHtml(x)).length >= 90) && total <= 560 && (!after || isHead(after)) && !hasClass(nodes[i - 1] || {}, "b-split")) {
					used.add("split");
					out.push(ROW([SECTION([n.raw], "b-split-t"), SECTION(ps.map((x) => x.raw), "b-split-b")], 2, "b-split"));
					i += ps.length;
					continue;
				}
			}
			// Step lists of two items each ("title", "what to do"), one after another: ONE set of steps (title + text).
			if (isList(n) && ordered(n) && !classOf(n)) {
				const steps = [];
				let j = i;
				while (j < nodes.length && isList(nodes[j]) && ordered(nodes[j]) && !classOf(nodes[j])) {
					const it = listItems(nodes[j]);
					if (!it || it.length !== 2) break;
					steps.push({ title: it[0], desc: it[1] });
					j++;
				}
				if (steps.length >= 3) {
					const d = take(STEP_DESIGNS, ["rail", "stages", "ksteps", "numbers"], steps);
					if (d) { out.push(...d); i = j - 1; continue; }
				}
			}
			// Two to four paragraphs in a row that each start with "If …": the cases side by side (the line before, when it
			// ends with ":", is their title).
			if (plainPara(n) && /^if\b/i.test(textOf(pHtml(n))) && !used.has("ifthen")) {
				const run = [];
				for (let j = i; j < nodes.length && plainPara(nodes[j]) && /^if\b/i.test(textOf(pHtml(nodes[j]))) && textOf(pHtml(nodes[j])).length <= 300; j++) run.push(pHtml(nodes[j]));
				if (run.length >= 2 && run.length <= 4) {
					let title = "";
					const prev = out[out.length - 1];
					const pm = prev && prev.match(/^<!-- wp:paragraph -->\n<p>([\s\S]{3,80}?:)<\/p>\n<!-- \/wp:paragraph -->$/);
					if (pm) { out.pop(); title = pm[1]; }
					used.add("ifthen");
					out.push(BB.build.IFTHEN(run, title));
					i += run.length - 1;
					continue;
				}
			}
			// A code block of "Key: value" lines (a DNS record, a config): a record window.
			if (n.name === "code" && !used.has("record")) {
				const text = K.unesc ? K.unesc((n.inner.match(/<code>([\s\S]*?)<\/code>/) || [, ""])[1]) : (n.inner.match(/<code>([\s\S]*?)<\/code>/) || [, ""])[1].replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&amp;/g, "&");
				const ls = text.split("\n").filter((l) => l.trim());
				if (ls.length >= 2 && ls.length <= 12 && ls.filter((l) => /^[\w .\-/]{1,30}:\s/.test(l)).length >= Math.ceil(ls.length * 0.6)) {
					used.add("record");
					const prev = out[out.length - 1];
					const pm = prev && prev.match(/^<!-- wp:paragraph -->\n<p>([\s\S]{3,60}?):<\/p>\n<!-- \/wp:paragraph -->$/);
					out.push(BB.build.RECORD(text.trim(), pm ? textOf(pm[1]).replace(/^(an?|the)\s+/i, "").replace(/\s+(might|may|could|would|will)\b[\s\S]*$/i, "") : "Example"));
					continue;
				}
			}
			// Two plain columns, each a list that starts with "Do" / "Don't" (or Pros / Cons …): do and don't rows.
			if (n.name === "kadence/rowlayout" && !classOf(n) && !used.has("dosdonts")) {
				const cols = n.children.filter(isBox);
				const lists = cols.length === 2 && cols.length === n.children.length ? cols.map((c) => (c.children.length === 1 && isList(c.children[0]) ? listItems(c.children[0]) : null)) : [];
				if (lists.length === 2 && lists.every((l) => l && l.length >= 3 && textOf(l[0]).length <= 14) && lists.every((l) => /^(do|don[’']?t|pros?|cons?|good|bad|yes|no|best|avoid)\b/i.test(textOf(l[0])))) {
					used.add("dosdonts");
					const col = (l, cls) => SECTION([P(l[0], "b-label"), ...l.slice(1).map((h) => P(h, "b-dd-item"))], cls);
					out.push(ROW([col(lists[0], "b-do"), col(lists[1], "b-dont")], 2, "b-dd"));
					continue;
				}
			}
			// Plain columns of "short title + text": term cards.
			if (n.name === "kadence/rowlayout" && !classOf(n)) {
				const cols = n.children.filter(isBox);
				const ok = cols.length >= 2 && cols.length === n.children.length && cols.every((c) => !classOf(c) && c.children.length >= 2 && c.children.every(isPara) && textOf(pHtml(c.children[0])).length <= 45 && !/[.!?]$/.test(textOf(pHtml(c.children[0]))));
				if (ok && !used.has("terms")) {
					used.add("terms");
					const cards = cols.map((c) => SECTION([P(pHtml(c.children[0]), "b-term-t"), ...c.children.slice(1).map((x) => x.raw)], "b-term"));
					for (let k = 0; k < cards.length; k += 2) out.push(ROW(cards.slice(k, k + 2), Math.min(2, cards.length - k), "b-terms"));
					continue;
				}
			}
			// The first plain paragraph: the lead.
			if (!leadDone && isPara(n) && !classOf(n) && textOf(pHtml(n)).length > 60) { leadDone = true; out.push(P(pHtml(n), "b-lead")); continue; }
			if (i > 3) leadDone = true;

			// Repeated groups: [a small label ("Layer 01", "Step 2" …),] an H3, a short list — three or more in a row:
			// one grid of cards (label, title, the items as small tags) instead of heading + bullets again and again.
			{
				const groups = [];
				let j = i;
				while (j < nodes.length) {
					let k = j, label = "", title = null;
					const LABEL = /^(layer|step|part|phase|stage|level|tier|pillar|module|option|type)\s*0?\d+\b/i;
					const isLabel = (x) => x && isPara(x) && /^(b-key|b-label|)$/.test(classOf(x).trim()) && LABEL.test(textOf(pHtml(x))) && textOf(pHtml(x)).length <= 30;
					// The label and heading may sit in a box of their own, the list after it.
					let inBox = null;
					if (isBox(nodes[k])) {
						const ch = nodes[k].children.filter((c) => !(isPara(c) && !textOf(pHtml(c))));
						const titleOf = (x) => x && (isHead(x) ? hHtml(x) : isPara(x) && /^(b-key|b-label|)$/.test(classOf(x).trim()) && textOf(pHtml(x)).length <= 50 && !/[.!?]$/.test(textOf(pHtml(x))) ? pHtml(x).replace(/^<strong>([\s\S]*)<\/strong>$/, "$1") : null);
						if (ch.length === 2 && isLabel(ch[0]) && isHead(ch[1])) { label = pHtml(ch[0]); title = hHtml(ch[1]); k++; }
						else if (ch.length === 1 && isHead(ch[0]) && /<h3/.test(ch[0].inner)) { title = hHtml(ch[0]); k++; }
						// The whole group in one box: label, title, an optional short intro ("Use:"), the list.
						else if (ch.length >= 3 && ch.length <= 4 && isLabel(ch[0]) && titleOf(ch[1]) && isList(ch[ch.length - 1]) && (ch.length === 3 || (isPara(ch[2]) && textOf(pHtml(ch[2])).length <= 40))) {
							label = pHtml(ch[0]); title = titleOf(ch[1]); inBox = ch[ch.length - 1];
						}
					}
					if (title === null) {
						if (isLabel(nodes[k])) { label = pHtml(nodes[k]); k++; }
						if (!(nodes[k] && isHead(nodes[k]) && /<h3/.test(nodes[k].inner))) break;
						title = hHtml(nodes[k]); k++;
					}
					// The list, alone or in a box (or in the group's own box).
					let l = inBox || nodes[k];
					if (l && isBox(l)) { const ch = l.children.filter((c) => !(isPara(c) && !textOf(pHtml(c)))); l = ch.length === 1 && isList(ch[0]) ? ch[0] : null; }
					if (!(l && isList(l) && !classOf(l))) break;
					const its = listItems(l);
					if (!its || its.length < 2 || its.length > 8 || its.some((x) => textOf(x).length > 60)) break;
					groups.push({ label, title, items: its });
					j = inBox ? k + 1 : k + 1;
				}
				if (groups.length >= 3) {
					if (!used.has("layers")) {
						used.add("layers");
						out.push(CARDS(groups.map((g) => SECTION([...(g.label ? [P(g.label, "b-label")] : []), H(g.title, 3), LIST(g.items.map((x) => LI(x)), false, "b-layer-items")], "b-card b-layer")), "b-cards b-layers"));
					} else groups.forEach((g) => out.push(H(g.title, 3), dotLine(g.items) || LIST(g.items.map((x) => LI(x)))));
					i = j - 1;
					continue;
				}
			}
			if (plainPara(n)) {
				const t0 = textOf(pHtml(n));
				// "Same-day → next-hour → instant.": a flow of connected chips (once).
				const parts = t0.replace(/[.!]$/, "").split(/\s*(?:→|->)\s*/);
				if (parts.length >= 3 && parts.length <= 7 && parts.every((x) => x && x.length <= 45)) { used.add("flow"); out.push(LIST(parts.map((x) => LI(esc(x))), false, "b-flow")); continue; }
				// "One location = one center." and "20 locations = 20 engines.": value rows.
				{
					const eq = [];
					for (let j = i; j < nodes.length && plainPara(nodes[j]) && /\s=\s/.test(textOf(pHtml(nodes[j]))) && pairOf(pHtml(nodes[j]).replace(/^<strong>([\s\S]*)<\/strong>$/, "$1")); j++) eq.push(pHtml(nodes[j]).replace(/^<strong>([\s\S]*)<\/strong>$/, "$1").replace(/\.$/, ""));
					if (eq.length >= 2) { used.add("pairs"); out.push(...LIST_DESIGNS.pairs(eq, "")); i += eq.length - 1; continue; }
				}
				// Sentences in parallel ("A B2B marketplace …", "A rental marketplace …"): a grid of small cards (once).
				const words = (h) => textOf(h).toLowerCase().split(/\s+/);
				const run = [];
				for (let j = i; j < nodes.length && plainPara(nodes[j]) && textOf(pHtml(nodes[j])).length >= 20 && textOf(pHtml(nodes[j])).length <= 170; j++) run.push(pHtml(nodes[j]));
				const w0 = words(run[0] || "");
				const parallel = run.filter((h, x) => { const w = words(h); return x === 0 || (w[0] === w0[0] && (w[1] === w0[1] || (w[2] && w[2] === w0[2]))); });
				let m = 0; while (m < run.length && m < parallel.length && run[m] === parallel[m]) m++;
				if (m >= 3 && !used.has("minis")) { used.add("minis"); out.push(LIST(run.slice(0, m).map((x) => LI(x)), false, "b-minis")); i += m - 1; continue; }
				// A whole-bold sentence: the post's statement (once), then its key line (once), then bold text.
				const bold = pHtml(n).match(/^<strong>([^<]+(?:<(?!\/?strong)[^>]*>[^<]*)*)<\/strong>$/);
				if (bold && t0.length >= 20 && t0.length <= 220) {
					if (!used.has("statement")) { used.add("statement"); out.push(P(bold[1], "b-statement")); continue; }
					if (!used.has("pull") && textOf(bold[1]).length >= 30) { used.add("pull"); out.push(P(bold[1], "b-pull")); continue; }
					if (!used.has("keyline")) { used.add("keyline"); out.push(P(bold[1], "b-key")); continue; }
				}
			}
			if (plainPara(n)) {
				const h0 = pHtml(n), t1 = textOf(h0);
				// "For example, …", "Imagine …": a worked example.
				if (/^(for example|for instance|example:|imagine|consider|suppose|say you|picture this)\b/i.test(t1) && t1.length >= 90 && t1.length <= 700 && !/:\s*$/.test(t1) && !inSeries.has(nodes[i - 1]) && !used.has("example")) { used.add("example"); out.push(SECTION([P("Example", "b-label"), P(h0)], "b-example")); continue; }
				// "Revenue = Traffic × Conversion": a formula.
				if (t1.length <= 150 && /\s=\s/.test(t1) && /[×÷*+/−]|\bx\b/.test(t1) && !used.has("formula")) { used.add("formula"); out.push(SECTION([P(h0, "b-formula-line")], "b-formula")); continue; }
				// "Myth: …" then "Fact: …": myth and fact side by side.
				const nx = nodes[i + 1];
				if (/^(<strong>)?\s*myth\b/i.test(h0) && plainPara(nx) && /^(<strong>)?\s*(fact|reality|truth)\b/i.test(pHtml(nx)) && !used.has("myth")) {
					const side = (h, cls) => { const m = h.match(/^(?:<strong>)?\s*([A-Za-z]+)\s*[:\-—–]?\s*(?:<\/strong>)?\s*[:\-—–]?\s*([\s\S]*)$/); return SECTION([P(m ? m[1] : "", "b-label"), P(m ? m[2] : h)], cls); };
					used.add("myth"); out.push(ROW([side(h0, "b-myth-bad"), side(pHtml(nx), "b-fact")], 2, "b-myth")); i++; continue;
				}
				// "73% of buyers …": the number big, the rest as its text (no links or bold inside).
				const bn = !/</.test(h0) && t1.match(/^([$€£₹]?\d[\d.,]*\s?(?:%|x|×|k|m|bn|million|billion)?\+?)\s+((?:of|in|more|fewer|less|faster|higher|lower|increase|decrease|drop|growth|times|out)\b[\s\S]{25,})$/i);
				if (bn && t1.length <= 260 && !used.has("bignum")) { used.add("bignum"); out.push(SECTION([P(esc(bn[1]), "b-bignum-n"), P(esc(bn[2]))], "b-bignum")); continue; }
				// "<strong>Term</strong> is …": a definition.
				const df = h0.match(/^<strong>([^<]{2,40})<\/strong>\s+(?:is|are|refers to|means)\b/i);
				if (df && t1.length >= 60 && t1.length <= 420 && !used.has("define")) { used.add("define"); out.push(SECTION([P("Definition", "b-label"), P(h0)], "b-define")); continue; }
			}
			// Paragraphs: "<strong>Title</strong> text" runs, title/text pairs, runs of short lines → cards and lists.
			if (plainPara(n)) {
				// "Go to …", "Search for …", "Click …": instructions on separate lines become numbered action rows.
				{
					const IMP = /^(go to|search|review|click|select|open|choose|enter|add|install|save|press|type|log in|sign in|activate|download|upload|copy|paste|check|create|set|use|navigate|fill|submit|send|test|verify|confirm|find|look for|scroll|tap|turn on|enable|disable|connect|update|edit|replace|restart|clear)\b/i;
					const acts = [];
					for (let jj = i; jj < nodes.length && plainPara(nodes[jj]) && IMP.test(textOf(pHtml(nodes[jj]))) && textOf(pHtml(nodes[jj])).length <= 170; jj++) acts.push(pHtml(nodes[jj]));
					if (acts.length >= 3) {
						const d = take(LIST_DESIGNS, ["howto"], acts, "");
						if (d) { out.push(...d); i += acts.length - 1; continue; }
					}
				}
				// "From Email: …" then "Example: …": settings and fields as rows (setting, meaning, example).
				{
					const fl = [];
					let jj = i;
					for (; jj < nodes.length && plainPara(nodes[jj]); jj++) {
						const h = pHtml(nodes[jj]);
						const m = h.match(/^<strong>([^<]{2,40}?):?<\/strong>\s*:?\s*([\s\S]+)$/);
						if (m && !/^(example|for example|e\.g\.)$/i.test(m[1].trim())) fl.push({ t: m[1].trim(), d: m[2].trim(), e: "" });
						else if (fl.length && /^(example|for example|e\.g\.)\b/i.test(textOf(h))) fl[fl.length - 1].e = h.replace(/^(<strong>)?\s*(example|for example|e\.g\.)\s*:?\s*(<\/strong>)?\s*:?\s*/i, "");
						else break;
					}
					if (fl.length >= 2 && !used.has("fields")) {
						used.add("fields");
						out.push(SECTION(fl.map((r) => SECTION([P(r.t, "b-field-t"), P(r.d, "b-field-d"), ...(r.e ? [P(r.e, "b-field-e")] : [])], "b-field")), "b-fields"));
						i = jj - 1;
						continue;
					}
				}
				let j = i;
				const leads = [];
				for (; j < nodes.length && plainPara(nodes[j]); j++) { const l = boldLead(pHtml(nodes[j])); if (!l || textOf(l.desc).length < 12) break; leads.push(l); }
				if (leads.length >= 2) { const d = take(CARD_DESIGNS, cardOrder(leads), leads); if (d) { out.push(...d); i = j - 1; continue; } }
				const pairs = [];
				for (j = i; j + 1 < nodes.length && shortTitle(nodes[j]) && plainPara(nodes[j + 1]) && textOf(pHtml(nodes[j + 1])).length >= 40; j += 2) pairs.push({ title: pHtml(nodes[j]).replace(/^<strong>([\s\S]*)<\/strong>$/, "$1"), desc: pHtml(nodes[j + 1]) });
				if (pairs.length >= 2) {
					const d = take(CARD_DESIGNS, cardOrder(pairs), pairs);
					out.push(...(d || pairs.flatMap((p) => [H(p.title, 3), P(p.desc)])));
					i = j - 1;
					continue;
				}
				const lines = [];
				for (j = i; j < nodes.length && shortLine(nodes[j]); j++) lines.push(pHtml(nodes[j]));
				if (lines.length >= 3) {
					out.push(...(take(LIST_DESIGNS, listMeaning(lines, i > 0 && plainPara(nodes[i - 1]) ? pHtml(nodes[i - 1]) : "", lastHeading(nodes, i), ""), lines, "") || [dotLine(lines) || LIST(lines.map((x) => LI(x)))]));
					i = j - 1;
					continue;
				}
				// Numbered paragraphs ("1. …", "2) …"): titled ones are cards, the others a numbered list.
				const nums = [];
				for (j = i; j < nodes.length && plainPara(nodes[j]) && /^\s*(\d{1,2}|[a-h])[.)]\s+\S/.test(textOf(pHtml(nodes[j]))); j++) nums.push(pHtml(nodes[j]).replace(/^\s*(<strong>)?\s*(\d{1,2}|[a-h])[.)]\s*/, "$1"));
				if (nums.length >= 3) {
					const titled = nums.map((h) => { const m = h.replace(/^<strong>([\s\S]*?)<\/strong>/, "$1").match(/^([^:<]{3,60}):\s*([\s\S]{12,})$/); return m && { title: m[1], desc: m[2] }; });
					const d = titled.every(Boolean) && take(CARD_DESIGNS, cardOrder(titled), titled);
					out.push(...(d || [LIST(nums.map((x) => LI(x)), true)]));
					i = j - 1;
					continue;
				}
				const t = textOf(pHtml(n));
				// "What should you do?" and its answer: a callout with the question as its label.
				if (!inIntro && t.length <= 60 && /\?$/.test(t) && plainPara(nodes[i + 1]) && textOf(pHtml(nodes[i + 1])).length >= 30 && !/\?$/.test(textOf(pHtml(nodes[i + 1])))) {
					const ans = [];
					for (let j = i + 1; j < nodes.length && plainPara(nodes[j]) && ans.length < 2 && !/:$/.test(textOf(pHtml(nodes[j]))); j++) ans.push(pHtml(nodes[j]));
					if (ans.length) { out.push(SECTION([P(pHtml(n).replace(/^<strong>([\s\S]*)<\/strong>$/, "$1"), "b-label"), ...ans.map((h) => P(h))], "b-callout")); i += ans.length; continue; }
				}
				// A section title written as a paragraph (a short line, no full stop, then the section's text): a heading.
				if (shortTitle(n) && !(inIntro && /\?$/.test(t)) && t.length <= 70 && t.split(/\s+/).length >= 2 && longPara(nodes[i + 1]) && !(nodes[i - 1] && isHead(nodes[i - 1]))) { out.push(H(pHtml(n).replace(/^<strong>([\s\S]*)<\/strong>$/, "$1"), hasH2 ? 3 : 2)); continue; }
				// A small line just above a heading: the heading's label.
				if (shortTitle(n) && t.length <= 60 && nodes[i + 1] && isHead(nodes[i + 1])) { out.push(P(pHtml(n), "b-label")); continue; }
				// A paragraph in quotation marks: a pull quote.
				if (quoted(t) && !used.has("pullquote")) { used.add("pullquote"); out.push(QUOTE([pHtml(n)], "", "is-style-large")); continue; }
			}
			// The closing section ("Conclusion", "Wrapping up" …): its paragraphs in the closing panel.
			// A "Bonus:" / "Pro tip:" section: a notice.
			if (isHead(n) && /^(bonus|pro tip|tip|note|heads up|good to know)\b\s*[:—–-]/i.test(textOf(hHtml(n))) && !used.has("notice")) {
				let j = i + 1;
				while (j < nodes.length && plainPara(nodes[j])) j++;
				const paras = nodes.slice(i + 1, j).map(pHtml);
				if (paras.length >= 1 && paras.length <= 4) {
					used.add("notice");
					out.push(n.raw, NOTICE(esc(textOf(hHtml(n)).split(/\s*[:—–-]\s*/)[0]), paras.map((h) => P(h))));
					i = j - 1;
					continue;
				}
			}
			if (isHead(n) && CLOSING.test(textOf(hHtml(n)))) {
				let j = i + 1;
				while (j < nodes.length && plainPara(nodes[j])) j++;
				const paras = nodes.slice(i + 1, j);
				const look = ["tldr", "box"].find((x) => !used.has(x));
				if (paras.length >= 1 && paras.length <= 5 && look) {
					used.add(look);
					out.push(n.raw, SECTION(paras.map((p) => p.raw), look === "tldr" ? "b-tldr" : "b-box"));
					i = j - 1;
					continue;
				}
			}
			// Boxes "title + text" side by side → cards; "title + list" → list cards.
			if (plainBox(n)) {
				const run = [];
				for (let j = i; j < nodes.length && plainBox(nodes[j]); j++) { const s = boxShape(nodes[j]); if (s.kind !== "card" && s.kind !== "listcard") break; if (run.length && s.kind !== run[0].kind) break; run.push(s); }
				if (run.length >= 2 && run[0].kind === "card" && run.every((s) => s.paras.length <= 2)) {
					const cards = run.map((s) => ({ title: s.label, desc: s.paras.map(pHtml).join("<br>") }));
					const d = take(CARD_DESIGNS, cardOrder(cards), cards);
					if (d) out.push(...d);
					else run.forEach((s) => out.push(H(s.label, 3), ...s.paras.map((p) => p.raw)));
					i += run.length - 1;
					continue;
				}
				if (run.length >= 2 && run[0].kind === "listcard") {
					if (!used.has("listcards") && run.length <= 8) {
						used.add("listcards");
						out.push(GRID(run.map((s) => BOX([H(s.label, 3), LIST(listItems(s.list).map((x) => LI(x)), false, "b-checklist")], "b-listcard")), 2, "b-listcards"));
					} else run.forEach((s) => out.push(H(s.label, 3), s.list.raw));
					i += run.length - 1;
					continue;
				}
			}
			// Kadence card rows made by blocks.js.
			if (n.name === "kadence/rowlayout" && /(^|\s)b-cards(\s|$)/.test(classOf(n))) {
				const cols = n.children.filter(isBox).map(boxShape);
				if (cols.length >= 2 && cols.every((s) => s.kind === "card" && s.paras.length <= 2)) {
					const cards = cols.map((s) => ({ title: s.label, desc: s.paras.map(pHtml).join("<br>") }));
					const steps = /b-cards-steps/.test(classOf(n));
					const d = steps ? take(STEP_DESIGNS, ["rail", "stages", "ksteps", "numbers"], cards) : take(CARD_DESIGNS, cardOrder(cards), cards);
					if (d) { out.push(...d); continue; }
				}
				out.push(n.raw);
				continue;
			}
			// Number tiles → counters.
			if (n.name === "kadence/rowlayout" && /(^|\s)b-stats(\s|$)/.test(classOf(n)) && !used.has("counters")) {
				const tiles = n.children.filter(isBox).map((c) => { const ps = c.children.filter(isPara); return { n: ps[0] && parseNumber(pHtml(ps[0])), label: ps.slice(1).map(pHtml).join(" ") }; });
				if (tiles.length >= 2 && tiles.length <= 4 && tiles.every((t) => t.n && textOf(t.label))) {
					used.add("counters");
					out.push(BOX([GRID(tiles.map((t) => COUNTER(t.n, t.label)), tiles.length, "b-counts")], "b-math"));
					continue;
				}
			}
			// Lists, in a box or not.
			const shape = plainBox(n) ? boxShape(n) : null;
			const list = isList(n) ? n : shape && shape.kind !== "mixed" && shape.list ? shape.list : null;
			if (list) {
				const items = listItems(list);
				const label = shape ? shape.label : "";
				const boxed = !!shape;
				if (items && items.length >= 2) {
					const links = items.map(linksOnly);
					if (items.length >= 2 && links.every((l) => l && l.length === 1) && !used.has("links")) {
						used.add("links");
						if (label) out.push(P(label, "b-label"));
						out.push(LINKS(links.map((l) => l[0])));
						continue;
					}
					const leads = items.map(boldLead);
					const before = i > 0 && plainPara(nodes[i - 1]) ? textOf(pHtml(nodes[i - 1])) : "";
					// Two named sides ("Option A: …", "Option B: …"): side by side.
					if (items.length === 2 && leads.every((l) => l && textOf(l.title).length <= 40 && textOf(l.desc) && textOf(l.desc).length <= 260)) {
						if (label) out.push(P(label, "b-label"));
						// Values ("Store A: 6 units"): two rows, not a contest.
						if (leads.every((l) => textOf(l.desc).length <= 20)) { out.push(LIST(leads.map((l) => LI(`<strong>${l.title}</strong>${l.desc}`)), false, "b-pairs")); continue; }
						out.push(...take(PAIR_DESIGNS, ["duel", "versus", "faceoff"], leads));
						continue;
					}
					// A to-do list ("Before upgrading, check:"): the checklist, its items as they are.
					if (TODO.test(before + " " + textOf(label)) && !used.has("checkbox")) { out.push(...take(LIST_DESIGNS, ["checkbox"], items, label)); continue; }
					if (items.length >= 3 && items.length <= 10 && leads.every((l) => l && textOf(l.desc).length >= 12)) {
						const d = ordered(list) || /list-number|b-steps|b-timeline/.test(classOf(list)) ? take(STEP_DESIGNS, ["rail", "stages", "ksteps", "numbers"], leads) : take(CARD_DESIGNS, cardOrder(leads), leads);
						if (d) { if (label) out.push(boxed && shape.kind === "listcard" ? H(label, 3) : P(label, "b-label")); out.push(...d); continue; }
					}
					// A numbered list of instructions or a flow: step looks (rows, chevrons, dots on a line, stairs, connected cards).
					if (ordered(list) && !/b-checklist/.test(classOf(list)) && items.length >= 2 && items.length <= 12 && items.every((x) => textOf(x).length <= 220)) {
						const flowy = items.length >= 3 && items.length <= 6 && items.every((x) => textOf(x).length <= 70 && !/<strong>/.test(x)) && !items.some((x) => /^(go to|click|select|open|search|enter|choose|add|install|save|press|type|log in|sign in|activate|download|upload|copy|paste|check|review|make sure|create|set|use)\b/i.test(textOf(x)));
						const d = take(LIST_DESIGNS, flowy ? ["process", "journey", "stairs", "numgrid", "howto", "chain"] : ["howto", "numgrid", "chain"], items, label);
						if (d) { out.push(...d); continue; }
					}
					const short = items.length >= 2 && items.length <= 12 && items.every((x) => textOf(x).length <= 200);
					const designable = boxed || (short && !ordered(list) && !classOf(list)) || /b-checklist/.test(classOf(list));
					if (short && designable) {
						const d = take(LIST_DESIGNS, listMeaning(items, label, lastHeading(nodes, i), classOf(list)), items, label);
						if (d) { out.push(...d); continue; }
					}
					// No list look left: short items on one line instead of bullets (in a box or not).
					const line = !ordered(list) && !classOf(list) && dotLine(items);
					if (line) { if (label) out.push(shape.kind === "listcard" ? H(label, 3) : P(`<strong>${label}</strong>`)); out.push(line); continue; }
					if (boxed) { if (label) out.push(shape.kind === "listcard" ? H(label, 3) : P(`<strong>${label}</strong>`)); out.push(list.raw); continue; }
				}
				if (!boxed) { out.push(n.raw); continue; }
			}
			// Notes: a box of paragraphs, a p.b-callout.
			const note = shape && shape.kind === "note" ? { label: shape.label, paras: shape.paras.map(pHtml) } : isPara(n) && hasClass(n, "b-callout") ? { label: "", paras: [pHtml(n)] } : null;
			// Quoted lines (what people say): a pull quote, not a note.
			if (note && !note.label && note.paras.join("<br>").split(/<br>/).every((l) => /^\s*["“]/.test(textOf(l)))) {
				if (!used.has("pullquote")) { used.add("pullquote"); out.push(QUOTE(note.paras, "", "is-style-large")); }
				else out.push(...note.paras.map((h) => P(`<em>${h}</em>`)));
				continue;
			}
			if (note) {
				const d = take(NOTE_DESIGNS, noteOrder(note.label), note.label, note.paras);
				if (d) { out.push(...d); continue; }
				if (note.label) out.push(H(note.label, 3));
				out.push(...note.paras.map((h) => P(h)));
				continue;
			}
			if (shape && shape.kind === "card") { // one titled box on its own
				out.push(...(take(NOTE_DESIGNS, noteOrder(shape.label), shape.label, shape.paras.map(pHtml)) || [H(shape.label, 3), ...shape.paras.map((p) => p.raw)]));
				continue;
			}
			// Dark panels and other boxes: each look once.
			if (isBox(n) && hasClass(n, "b-dark")) {
				if (!used.has("dark")) { used.add("dark"); out.push(n.raw); }
				else if (!used.has("box")) { used.add("box"); out.push(setClass(n.raw, "b-dark", "b-box")); }
				else { nodes.splice(i + 1, 0, ...n.children); } // taken apart: its content designed like the rest
				continue;
			}
			if (isBox(n) && hasClass(n, "b-box")) {
				if (!used.has("box")) { used.add("box"); out.push(n.raw); }
				else if (!used.has("outline")) { used.add("outline"); out.push(setClass(n.raw, "b-box", "b-outline")); }
				else { nodes.splice(i + 1, 0, ...n.children); } // taken apart: its content designed like the rest
				continue;
			}
			// Tables: three looks, then plain.
			if (n.name === "table") {
				const look = ["b-compare", "b-compare b-compare-alt", "b-compare b-compare-lines"].find((l) => !used.has(l));
				let raw = markCells(n.raw);
				const had = classOf(n);
				if (look) {
					used.add(look);
					raw = raw.replace(/<!-- wp:table( \{[^>]*\})? -->/, `<!-- wp:table {"className":"${look}"} -->`).replace(/<figure class="wp-block-table[^"]*">/, `<figure class="wp-block-table ${look}">`);
				} else if (had) {
					raw = raw.replace(/<!-- wp:table( \{[^>]*\})? -->/, "<!-- wp:table -->").replace(/<figure class="wp-block-table[^"]*">/, '<figure class="wp-block-table">');
				}
				out.push(raw);
				continue;
			}
			// A paragraph of links only.
			if (isPara(n) && !classOf(n) && !used.has("links")) {
				const l = linksOnly(pHtml(n));
				if (l && l.length >= 2) { used.add("links"); out.push(LINKS(l)); continue; }
			}
			// A short title-like highlighted line: a heading.
			if (isPara(n) && hasClass(n, "b-key") && titleLike(pHtml(n))) { out.push(H(pHtml(n).replace(/^<strong>([\s\S]*)<\/strong>$/, "$1"), 3)); continue; }
			// Highlighted lines (p.b-key): the key line once, the big statement once, then normal text (only punchy
			// lines of up to 40 characters bold) — a post with dozens of highlighted lines must not show the same coloured bar dozens of times.
			if (isPara(n) && hasClass(n, "b-key")) {
				const h = pHtml(n).replace(/^<strong>([\s\S]*)<\/strong>$/, "$1");
				const len = textOf(h).length;
				if (!used.has("keyline")) { used.add("keyline"); out.push(n.raw); continue; }
				if (!used.has("statement") && len >= 20 && len <= 220) { used.add("statement"); out.push(P(h, "b-statement")); continue; }
				if (!used.has("pull") && len >= 30 && len <= 200) { used.add("pull"); out.push(P(h, "b-pull")); continue; }
				out.push(P(len <= 40 ? `<strong>${h}</strong>` : h));
				continue;
			}
			out.push(n.raw);
		}
		return ensure(series(oneKeyLine(balance(unique(out.join("\n\n") + "\n")))));
	}

	/* ---------- Markdown sections ---------- */
	BB.sections = Object.assign(BB.sections || {}, {
		/* ::: pick  /  - If you need … → **Pick**  (a ★ first marks the highlighted card) */
		pick: (w, n) => {
			const lis = Array.from(n.querySelectorAll("li"));
			const cards = lis.map((li) => {
				const h = K.clean(K.inline(li));
				const best = /^\s*★/.test(textOf(h));
				const [need, pick] = h.replace(/^\s*★\s*/, "").split(/\s*(?:→|-&gt;)\s*/);
				const name = (pick || "").trim().replace(/^<strong>([\s\S]*)<\/strong>$/, "$1");
				// The card prints "If" above the text, so the text itself starts after it. Without a "→ Pick": the sentence alone.
				const text = name ? need.trim().replace(/^If\s+(\w)/, (m, c) => c.toUpperCase()) : need.trim();
				return BOX([P(text, "b-pick-need"), ...(name ? [SHEAD(name)] : [])], best ? "b-pick-card is-best" : "b-pick-card");
			});
			return [GRID(cards, Math.min(3, cards.length === 4 ? 2 : cards.length), "b-pick")];
		},
		/* ::: links Label  /  - [Text](url) */
		links: (w, n, t) => {
			const as = Array.from(n.querySelectorAll("a")).map((a) => ({ href: a.getAttribute("href"), text: K.txt(a) }));
			return [...(t ? [P(esc(t), "b-label")] : []), LINKS(as)];
		},
	});

	const fromHTML = BB.fromHTML, fromMarkdown = BB.fromMarkdown;
	BB.fromHTML = (html) => { const r = fromHTML(html); r.code = design(r.code); return r; };
	BB.fromMarkdown = (md) => { const r = fromMarkdown(md); r.code = design(r.code); return r; };
	BB.design = design;
})(typeof window !== "undefined" ? window : globalThis);
