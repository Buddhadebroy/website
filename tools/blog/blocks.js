/*
 * Blog post → WordPress block code in the COMMON blog structure (every brand, one stylesheet:
 * theme/astra-child/assets/single-post/single-post.css). Plain browser JavaScript, no dependencies, used by:
 *   - tools/blog/builder.html   (offline: Markdown → block code, open the file in any browser)
 *   - tools/blog/convert.ts     (headless Chrome: existing posts' HTML → block code)
 *
 *   BlogBlocks.fromHTML(html)       any post HTML (WordPress, Kadence, a site's own markup) → { code, notes }
 *   BlogBlocks.fromMarkdown(md)     Markdown with ::: sections (tools/blog/blog-template.md) → { code, notes }
 *
 * Only core blocks (paragraph, heading, list, image, table, quote, code, separator, group, columns, buttons,
 * embed, video, details) + the VuloPilot FAQ block (vulopilot/faq). Never Rank Math or Spectra blocks. No inline colours or sizes: the
 * look is the classes below (Advanced → Additional CSS class(es) in the editor).
 *   p.b-lead  p.b-intro  p.b-key  .b-callout  .b-box  .b-dark  .b-takeaways  .b-ask  .b-mistakes
 *   .background-white-list (check box)  ul.b-checklist  ol.b-timeline  ol.list-number  ol.b-steps  ol.question-list
 *   ul.b-chips  .b-cards > .b-card  .b-stats > .b-stat  .b-proscons  table .b-compare  .b-faq  .b-label  .b-cta
 */
(function (root) {
	"use strict";

	/* ---------- output ---------- */
	const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
	const escAttr = (s) => esc(s).replace(/"/g, "&quot;");
	const json = (o) => {
		const keys = Object.keys(o).filter((k) => o[k] !== undefined && o[k] !== "" && o[k] !== null);
		if (!keys.length) return "";
		const c = {};
		for (const k of keys) c[k] = o[k];
		return " " + JSON.stringify(c).replace(/--/g, "\\u002d\\u002d").replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
	};
	const B = (name, attrs, html) => `<!-- wp:${name}${json(attrs || {})} -->\n${html}\n<!-- /wp:${name} -->`;
	const cls = (...c) => c.filter(Boolean).join(" ");
	const classAttr = (...c) => { const s = cls(...c); return s ? ` class="${s}"` : ""; };

	const P = (html, className) => B("paragraph", { className }, `<p${classAttr(className)}>${html}</p>`);
	/* Kadence blocks: every one has its own uniqueID (Kadence's CSS for it is made from it). */
	let uid = 0;
	const seed = Math.random().toString(16).slice(2, 8);
	const ID = () => `b${seed}_${String(++uid).padStart(4, "0")}`;
	/** Kadence Advanced Heading. */
	const H = (html, level, className) => { const id = ID(); return B("kadence/advancedheading", { level: level === 2 ? undefined : level, uniqueID: id, className }, `<h${level} class="${cls("kt-adv-heading" + id, className, "wp-block-kadence-advancedheading")}" data-kb-block="kb-adv-heading${id}">${html}</h${level}>`); };
	/** Kadence Section (kadence/column): a box with a class (.b-callout, .b-box, .b-card …). */
	const SECTION = (inner, className) => { const id = ID(); return B("kadence/column", { uniqueID: id, className }, `<div class="${cls("wp-block-kadence-column", "kadence-column" + id, className)}"><div class="kt-inside-inner-col">${inner.join("\n\n")}</div></div>`); };
	/** Kadence Row Layout of Sections: cards, numbers, columns (Kadence lays them out; phones: one under another). */
	const ROW = (sections, columns, className) => B("kadence/rowlayout", { uniqueID: ID(), columns: Math.max(1, Math.min(6, columns)), colLayout: "equal", tabletLayout: columns > 2 ? "row" : undefined, mobileLayout: "row", kbVersion: 2, padding: [0, 0, 0, 0], className }, sections.join("\n\n")).replace(/-->\n([\s\S]*)\n<!-- \/wp:kadence\/rowlayout -->$/, "-->\n$1\n<!-- /wp:kadence/rowlayout -->");
	const LI = (html, nested) => B("list-item", {}, `<li>${html}${nested || ""}</li>`);
	const LIST = (items, ordered, className) => B("list", { ordered: ordered || undefined, className }, `<${ordered ? "ol" : "ul"}${classAttr("wp-block-list", className)}>${items.join("\n")}</${ordered ? "ol" : "ul"}>`);
	const GROUP = SECTION;
	/** Cards (each a .b-card Section): 2 or 3 to a row. */
	const CARDS = (cards, className) => {
		// Cards with lists, tables or a lot of text: two to a row (narrow cards would break the text).
		const rich = cards.some((c) => /<!-- wp:(list|table)\b/.test(c) || c.replace(/<!--[\s\S]*?-->|<[^>]+>/g, "").length > 380);
		const base = className || "b-cards";
		const cols = rich ? Math.min(2, cards.length) : cards.length === 4 || cards.length === 2 ? 2 : Math.min(3, cards.length);
		return ROW(cards, cols, rich && /(^|\s)b-cards(\s|$)/.test(base) ? base + " b-cards-rich" : base);
	};
	const SEP = () => B("separator", {}, `<hr class="wp-block-separator has-alpha-channel-opacity"/>`);
	const CODE = (text) => B("code", {}, `<pre class="wp-block-code"><code>${esc(text)}</code></pre>`);
	const IMG = (src, alt, caption, align) => B("image", { align }, `<figure class="${cls("wp-block-image", align && "align" + align)}"><img src="${escAttr(src)}" alt="${escAttr(alt || "")}"/>${caption ? `<figcaption class="wp-element-caption">${caption}</figcaption>` : ""}</figure>`);
	const QUOTE = (paras, cite, className) => B("quote", { className }, `<blockquote${classAttr("wp-block-quote", className)}>${paras.map((p) => P(p)).join("\n\n")}${cite ? `<cite>${cite}</cite>` : ""}</blockquote>`);
	const DETAILS = (q, answer) => B("details", {}, `<details class="wp-block-details"><summary>${q}</summary>${answer.join("\n\n")}</details>`);
	/** Kadence Advanced Button: the first button filled, the others outlined. */
	const BUTTONS = (btns) => { const id = ID(); return B("kadence/advancedbtn", { uniqueID: id }, `<div class="wp-block-kadence-advancedbtn kb-buttons-wrap kb-btns${id}">${btns.map((b, i) => `<!-- wp:kadence/singlebtn${json({ uniqueID: ID(), text: b.html, link: b.href, target: b.blank ? "_blank" : undefined, inheritStyles: i ? "outline" : undefined })} /-->`).join("\n\n")}</div>`); };
	/** Columns: a Kadence Row Layout with one Section per column. */
	const COLUMNS = (cols, className) => ROW(cols.map((c) => SECTION(c.inner, c.className)), cols.length, className);
	const TABLE = (head, body, className) => {
		const row = (r, tag) => `<tr>${r.map((c) => `<${tag}>${c}</${tag}>`).join("")}</tr>`;
		return B("table", { className }, `<figure${classAttr("wp-block-table", className)}><table>${head ? `<thead>${row(head, "th")}</thead>` : ""}<tbody>${body.map((r) => row(r, "td")).join("")}</tbody></table></figure>`);
	};
	const EMBED = (url) => {
		const yt = /youtu\.?be/.test(url), vimeo = /vimeo\.com/.test(url);
		const prov = yt ? "youtube" : vimeo ? "vimeo" : "";
		const a = { url, type: prov ? "video" : "rich", providerNameSlug: prov || undefined, responsive: true, className: prov ? "wp-embed-aspect-16-9 wp-has-aspect-ratio" : undefined };
		return B("embed", a, `<figure class="${cls("wp-block-embed", prov && "is-type-video is-provider-" + prov + " wp-block-embed-" + prov, prov && "wp-embed-aspect-16-9 wp-has-aspect-ratio")}"><div class="wp-block-embed__wrapper">\n${esc(url)}\n</div></figure>`);
	};
	const VIDEO = (src) => B("video", {}, `<figure class="wp-block-video"><video controls src="${escAttr(src)}"></video></figure>`);
	const HTMLB = (html) => B("html", {}, html);
	const textOf = (html) => html.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
	/** FAQ: a heading and the VuloPilot FAQ block (it prints the questions and their FAQPage schema). */
	const FAQ = (items, title) => [H(esc(title || "Frequently asked questions"), 2), `<!-- wp:vulopilot/faq${json({ questions: items.map((it) => ({ question: it.q, answer: it.a.map((a) => (/^<!-- wp:/.test(a) ? a.replace(/<!--[^>]*-->/g, "").trim() : `<p>${a}</p>`)).join("") })) })} /-->`].join("\n\n");

	/* ---------- reading HTML ---------- */
	const INLINE = new Set(["a", "abbr", "b", "br", "cite", "code", "del", "em", "i", "kbd", "mark", "q", "s", "small", "span", "strong", "sub", "sup", "time", "u", "var", "font", "label", "bdi", "ins", "wbr"]);
	const SKIP = new Set(["script", "style", "noscript", "template", "svg", "button", "input", "select", "textarea", "form", "nav", "canvas", "link", "meta"]);
	const isEl = (n) => n && n.nodeType === 1;
	const tag = (n) => (isEl(n) ? n.tagName.toLowerCase() : "");
	const klass = (n) => (isEl(n) ? (n.getAttribute("class") || "").toLowerCase() : "");
	const styleOf = (n) => (isEl(n) ? (n.getAttribute("style") || "").toLowerCase() : "");
	const kids = (n) => Array.from(n.childNodes).filter((c) => (isEl(c) && !SKIP.has(tag(c)) && !hidden(c)) || (c.nodeType === 3 && c.nodeValue.trim()));
	const elKids = (n) => kids(n).filter(isEl);
	const hidden = (n) => /display\s*:\s*none/.test(styleOf(n)) || n.hasAttribute("hidden") || n.getAttribute("aria-hidden") === "true" && !n.textContent.trim() || /screen-reader-text|sr-only|visually-hidden/.test(klass(n));
	const isInlineOnly = (n) => kids(n).every((c) => c.nodeType === 3 || (INLINE.has(tag(c)) && isInlineOnly(c)) || (tag(c) === "img" && false));
	const txt = (n) => (n.textContent || "").replace(/\s+/g, " ").trim();
	const has = (n, re) => re.test(klass(n));

	/** Inline HTML: only strong, em, a, code, br, sup, sub, mark, s; everything else unwrapped, no attributes but a href. */
	function inline(n) {
		let out = "";
		let prevSpan = false;
		for (const c of Array.from(n.childNodes)) {
			if (c.nodeType === 3) { out += esc(c.nodeValue.replace(/\s+/g, " ")); prevSpan = false; continue; }
			if (!isEl(c) || SKIP.has(tag(c)) || hidden(c)) continue;
			const t = tag(c), inner = inline(c);
			// Two spans side by side (a site's labels, laid out apart): a space between their words.
			if (t === "span" && prevSpan && /\S$/.test(out) && /^\S/.test(inner)) out += " ";
			prevSpan = t === "span";
			const st = styleOf(c);
			if (t === "br") out += "<br>";
			else if (t === "a") {
				const href = c.getAttribute("href") || "";
				if (!href || href.startsWith("javascript")) { out += inner; continue; }
				const blank = c.getAttribute("target") === "_blank";
				out += inner.trim() ? `<a href="${escAttr(href)}"${blank ? ' target="_blank" rel="noreferrer noopener"' : ""}>${inner}</a>` : "";
			} else if (t === "strong" || t === "b" || (t === "span" && /font-weight\s*:\s*(bold|[6-9]00)/.test(st))) out += inner.trim() ? `<strong>${inner}</strong>` : inner;
			else if (t === "em" || t === "i" || (t === "span" && /font-style\s*:\s*italic/.test(st))) out += inner.trim() ? `<em>${inner}</em>` : inner;
			else if (t === "code" || t === "kbd") out += `<code>${inner}</code>`;
			else if (t === "sup" || t === "sub" || t === "s" || t === "mark") out += `<${t}>${inner}</${t}>`;
			else if (t === "del") out += `<s>${inner}</s>`;
			else if (t === "img") continue;
			else if (t === "p" || t === "div" || t === "li") out += (out && !out.endsWith("<br>") ? "<br>" : "") + inner;
			else out += inner;
		}
		return out;
	}
	/** Closes what a piece of inline HTML leaves open (a line cut out of a paragraph at a <br>). */
	const balance = (html) => { if (typeof document === "undefined") return html; const d = document.createElement("div"); d.innerHTML = html; return d.innerHTML.replace(/<br\s*\/?>/g, "<br>"); };
	const clean = (html) => balance(html).replace(/^(\s|<br>|&nbsp;)+|(\s|<br>|&nbsp;)+$/g, "").replace(/(<br>\s*){3,}/g, "<br><br>").replace(/<strong>(\s*)<\/strong>/g, "$1").replace(/<\/strong>(\s*)<strong>/g, "$1");

	/** The image of an <img> (lazy-load attributes first). */
	function imgSrc(img) {
		const set = img.getAttribute("data-srcset") || img.getAttribute("srcset") || "";
		const real = img.getAttribute("data-src") || img.getAttribute("data-lazy-src") || img.getAttribute("data-orig-file");
		let src = real || img.getAttribute("src") || "";
		if ((!src || src.startsWith("data:")) && set) src = set.split(",").pop().trim().split(/\s+/)[0];
		return src.startsWith("data:") ? "" : src;
	}
	function alignOf(n) {
		const c = klass(n) + " " + klass(n.parentElement || n);
		return /alignleft|align-left|--align-left/.test(c) ? "left" : /alignright|align-right|--align-right/.test(c) ? "right" : /aligncenter|align-center|--align-center/.test(c) ? "center" : undefined;
	}

	/* ---------- section recognition (class names of any site) ---------- */
	const RX = {
		faq: /(^|[\s_-])faq(s)?([\s_-]|$)|rank-math-block|wp-block-rank-math-faq|vulopilot-faq/,
		takeaways: /takeaway|(^|-)tkw?($|-|\s)|key-points|tldr|summary-box|in-short/,
		mistakes: /mistake|pitfall|(^|-)dont(s)?($|-)/,
		ask: /(^|-)ask($|-|\s)|ask-yourself|askp/,
		check: /checklist|(^|-)todo($|-)|(^|-)ck($|-)|check-?list|(^|-)checks?($|-|\s)|checkrow|check-li|(^|-)tick/,
		callout: /callout|(^|-)note($|-|\s)|(^|-)tip($|-|\s)|(^|-)pull($|-|\s)|pullquote|warning|(^|-)warn($|-)|alert|info-?box|highlight-box|admonition|(^|-)aside($|-)/,
		dark: /(^|-)dark($|-|\s)|is-dark|bg-ink|inverse/,
		cards: /grid|cards?($|-|\s)|tiles?|(^|-)tri($|-|\s)|plans?($|-|\s)|features?($|-|\s)|causes?($|-|\s)|uses?($|-|\s)|reasons?|options|compare-cards|(^|-)vs($|-)/,
		steps: /steps?($|-|\s)|path($|-|\s)|flow($|-|\s)|(^|-)fix($|-)|timeline|(^|-)tl($|-)|process|journey|stages?/,
		stats: /stats?($|-|\s)|metrics?($|-|\s)|numbers|kpi|scorecard/,
		chips: /chips?($|-|\s)|tags?($|-|\s)|pills?($|-|\s)|badges?($|-|\s)|labels?($|-|\s)/,
		listy: /(^|-)li($|-|\s)|list-?item|(^|-)item($|-|\s)|(^|-)row($|\s)|bullet/,
		ordered: /(^|-)ol($|-|\s)|ordered|number|(^|-)num($|-)|steps?|(^|-)fix-?|(^|-)nt($|-|\s)|(^|-)nc($|-|\s)/,
		label: /(^|-)(label|eyebrow|kicker|overline|callout-title|title-sm|part|fix-n|step-n|stage-n)($|\s)/,
		lead: /(^|-)(lead|lede|intro|dek|standfirst)($|\s)/,
		/* Pictures made of HTML (an app window, a log, bars …): no words to keep as a section; their table, if any, is kept. */
		diagram: /(^|\s)vm-bx|vm-b-(hero|ui|mb-|inbox|legend|lg-|journey|mt($|\s|-))|vm-graphic(?!.*vm-g-table)|vf-b-(fld|anno|fc-|lad|metric|mob|a11y|priv|legend|btnx|ntile|bp-)|kit-graphic|mock|(^|-)window($|-)|(^|-)screen($|-)|chart|diagram|illustration|(^|-)viz($|-)/,
		cta: /(^|-)cta($|-|\s)|call-to-action|(^|-)banner($|-)/,
		related: /related|keep-reading|read-next|more-posts/,
		toc: /(^|-)toc($|-|\s)|table-of-contents|ez-toc|rank-math-toc|lwptoc/,
		share: /share|social/,
		author: /author-box|about-author|post-author/,
	};

	function hasBackground(n) {
		const s = styleOf(n);
		return /has-background/.test(klass(n)) || /background(-color)?\s*:\s*(?!transparent|none|inherit|initial|#fff\b|#ffffff\b|white\b|rgba\([^)]*,\s*0\))/.test(s);
	}
	function isDarkBg(n) {
		const m = styleOf(n).match(/background(?:-color)?\s*:\s*(#[0-9a-f]{3,8}|rgba?\([^)]+\))/);
		if (!m) return RX.dark.test(klass(n));
		let r, g, b;
		const v = m[1];
		if (v[0] === "#") { const h = v.length === 4 ? v.slice(1).split("").map((x) => x + x).join("") : v.slice(1, 7); r = parseInt(h.slice(0, 2), 16); g = parseInt(h.slice(2, 4), 16); b = parseInt(h.slice(4, 6), 16); }
		else [r, g, b] = v.match(/[\d.]+/g).map(Number);
		return 0.299 * r + 0.587 * g + 0.114 * b < 90;
	}
	/** A paragraph that is the brand's highlighted line (coloured, bold): p.b-key. */
	function isKeyLine(n) {
		const s = styleOf(n);
		return /font-weight\s*:\s*(bold|[6-9]00)/.test(s) && /(^|;)\s*color\s*:/.test(s) && txt(n).length < 220;
	}

	/* ---------- the walk ---------- */
	function Walker() {
		this.notes = [];
	}

	/** Leaves: the inline-only elements under n (the texts of a card, a row …). */
	function leaves(n, out = []) {
		for (const c of kids(n)) {
			if (c.nodeType === 3) { if (c.nodeValue.trim()) out.push(c.parentElement); continue; }
			if (["ul", "ol"].includes(tag(c))) { if (txt(c)) out.push(c); continue; }
			if (tag(c) === "img" || tag(c) === "table") { out.push(c); continue; }
			if (isInlineOnly(c)) { if (txt(c)) out.push(c); }
			else leaves(c, out);
		}
		return out.filter((x, i, a) => a.indexOf(x) === i);
	}
	/** Unwrap single-child wrappers (Kadence row → column → inner …). */
	function unwrap(n) {
		let cur = n;
		for (;;) {
			const k = kids(cur);
			if (k.length === 1 && isEl(k[0]) && ["div", "section", "span", "article"].includes(tag(k[0])) && !isInlineOnly(k[0])) cur = k[0];
			else return cur;
		}
	}
	/** Items of a container: its element children after unwrapping wrappers (≥2). */
	function items(n) {
		return elKids(unwrap(n));
	}

	/** A stat's number: 98%, $1.2k, 3×, -15%, 18–27%, 2–4 weeks, 9–12 days, 24 h … */
	const STAT_NUM = /^[~<>≈+−-]?[$€£₹]?\d[\d.,]*(\s?[–—-]\s?\d[\d.,]*)?\s?(%|x|×|k|m|bn|s|ms|h|hrs?|hours?|min|mins|d|days?|wks?|weeks?|mo|months?|yrs?|years?)?\+?$/i;
	/** A stat tile (2–3 short parts, one of them a number, no heading): { num, rest }, or null. */
	function statOf(k) {
		const l = leaves(k);
		if (l.length < 2 || l.length > 3 || l.some((x) => /^h[1-6]$/.test(tag(x)) || ["ul", "ol", "table", "img"].includes(tag(x)))) return null;
		const i = l.findIndex((x) => STAT_NUM.test(txt(x)));
		if (i < 0) return null;
		const rest = l.filter((x, j) => j !== i);
		return rest.reduce((a, x) => a + txt(x).length, 0) <= 140 ? { num: l[i], rest } : null;
	}

	Walker.prototype.blocks = function (nodes) {
		const out = [];
		let run = null; // loose inline content → one paragraph
		const flush = () => { if (run && clean(run.html)) out.push(P(clean(run.html))); run = null; };
		const list = Array.from(nodes);
		for (let i = 0; i < list.length; i++) {
			const n = list[i];
			if (n.nodeType === 3) { if (n.nodeValue.trim()) (run = run || { html: "" }).html += esc(n.nodeValue.replace(/\s+/g, " ")); continue; }
			if (!isEl(n) || SKIP.has(tag(n)) || hidden(n)) continue;
			if (INLINE.has(tag(n)) && isInlineOnly(n)) { (run = run || { html: "" }).html += inline({ childNodes: [n] }); continue; }
			flush();
			// A FAQ made of headings: "Frequently asked questions" then question headings and answers.
			if (/^h[1-6]$/.test(tag(n)) && /^(frequently asked questions|faqs?|common questions|questions and answers)\b/i.test(txt(n))) {
				const lvl = +tag(n)[1];
				const faq = [];
				let j = i + 1, cur = null;
				for (; j < list.length; j++) {
					const m = list[j];
					if (!isEl(m)) continue;
					const t = tag(m);
					if (/^h[1-6]$/.test(t) && +t[1] <= lvl) break;
					if (/^h[1-6]$/.test(t) || (t === "p" && /^\s*(q[:.]|\d+[.)])?\s*\S.*\?\s*$/.test(txt(m)) && m.querySelector && m.querySelector("strong,b") && txt(m.querySelector("strong,b")).length > txt(m).length * 0.7)) { cur = { q: clean(inline(m)).replace(/^<strong>|<\/strong>$/g, ""), a: [] }; faq.push(cur); continue; }
					if (RX.faq.test(klass(m))) break;
					if (cur) cur.a.push(...this.blocks([m]));
				}
				if (faq.length >= 2 && faq.every((f) => f.a.length)) {
					out.push(FAQ(faq, clean(inline(n))));
					i = j - 1;
					continue;
				}
			}
			out.push(...this.el(n));
		}
		flush();
		return out;
	};

	Walker.prototype.el = function (n) {
		const t = tag(n), c = klass(n);
		if (RX.toc.test(c) || RX.related.test(c) || (RX.share.test(c) && !/<p|<h/.test(n.innerHTML)) || RX.author.test(c)) return [];
		switch (t) {
			case "p": return this.para(n);
			case "h1": case "h2": case "h3": case "h4": case "h5": case "h6": return this.heading(n);
			case "ul": case "ol": return [this.list(n)];
			case "table": return [this.table(n)];
			case "blockquote": return [this.quote(n)];
			case "pre": return [CODE(n.textContent.replace(/\n$/, ""))];
			case "hr": return [SEP()];
			case "img": { const s = imgSrc(n); return s ? [IMG(s, n.getAttribute("alt"), "", alignOf(n))] : []; }
			case "iframe": return this.iframe(n);
			case "video": { const s = n.getAttribute("src") || (n.querySelector("source") || { getAttribute: () => "" }).getAttribute("src"); return s ? [VIDEO(s)] : []; }
			case "figure": return this.figure(n);
			case "details": { const s = n.querySelector("summary"); const q = s ? clean(inline(s)) : ""; if (s) s.remove(); return [DETAILS(q, this.blocks(n.childNodes))]; }
			case "dl": return [this.dl(n)];
			case "a": return this.button([n]) || [];
		}
		return this.box(n);
	};

	Walker.prototype.para = function (n) {
		// A paragraph holding only an image (or a linked image): an image block.
		const imgs = n.querySelectorAll("img");
		if (imgs.length && !txt(n)) return Array.from(imgs).map((im) => imgSrc(im)).filter(Boolean).map((s, k) => IMG(s, imgs[k].getAttribute("alt"), "", alignOf(n)));
		const out = [];
		if (imgs.length) Array.from(imgs).forEach((im) => { const s = imgSrc(im); if (s) out.push(IMG(s, im.getAttribute("alt"), "", alignOf(im))); });
		const html = clean(inline(n));
		if (!html || !textOf(html)) return out;
		const c = klass(n);
		let k = (c.match(/(?<![\w-])b-[a-z-]+/g) || []).filter((x) => /^b-(intro|lead|key|callout|label|chip)$/.test(x))[0] || (c.match(/\b(background-white-list)\b/) || [])[0];
		if (!k && /(^|-)tagline($|\s)/.test(c)) k = "b-intro";
		else if (!k && RX.label.test(c)) k = "b-label";
		else if (!k && RX.lead.test(c)) k = "b-lead";
		else if (!k && RX.callout.test(c) && !(n.parentElement && n.parentElement.closest("[class*='callout'], [class*='note'], [class*='tip'], [class*='pull']"))) k = "b-callout";
		else if (!k && isKeyLine(n)) k = "b-key";
		// "Note:", "Tip:", "Important:" … at the start: a callout.
		if (!k && /^<strong>(note|tip|important|pro tip|warning|remember|heads up)[:!]?\s*<\/strong>/i.test(html)) k = "b-callout";
		// A text of check-marked lines ("✓ …<br>✓ …"): a check list.
		const lines = html.split(/<br>/);
		if (lines.length >= 2 && lines.filter((l) => /^\s*[✓✔☑✅☐□▢-]\s*/.test(textOf(l))).length >= lines.length - 1) {
			const head = /^\s*[✓✔☑✅☐□▢-]/.test(textOf(lines[0])) ? null : lines.shift();
			if (head) out.push(P(clean(head)));
			out.push(LIST(lines.map((l) => LI(clean(l).replace(/^\s*[✓✔☑✅☐□▢-]\s*/, ""))), false, "b-checklist"));
			return out;
		}
		out.push(P(html, k));
		return out;
	};

	Walker.prototype.heading = function (n) {
		let lvl = Math.min(6, Math.max(2, +tag(n)[1]));
		let html = clean(inline(n)).replace(/^<strong>([\s\S]*)<\/strong>$/, "$1");
		if (!textOf(html)) return [];
		const c = klass(n);
		if (RX.label.test(c)) return [P(html, "b-label")];
		return [H(html, lvl)];
	};

	Walker.prototype.list = function (n, forced) {
		const ordered = tag(n) === "ol";
		const c = klass(n);
		let k = forced || (c.match(/\b(b-checklist|b-timeline|list-number|question-list|b-steps|b-chips)\b/) || [])[0];
		if (!k && RX.check.test(c)) k = "b-checklist";
		const lis = elKids(n).filter((li) => tag(li) === "li");
		const strip = (h) => k === "b-checklist" ? h.replace(/^\s*(&#9744;|[✓✔☑✅☐□▢])\s*/, "") : h;
		// Every item starting with a check mark: a check list.
		if (!k && lis.length >= 2 && lis.every((li) => /^[✓✔☑✅☐□▢]/.test(txt(li)))) k = "b-checklist";
		const itemsHtml = lis.map((li) => {
			let nested = "";
			const own = document.createElement("div");
			for (const ch of Array.from(li.childNodes)) {
				if (isEl(ch) && (tag(ch) === "ul" || tag(ch) === "ol")) nested += this.list(ch, k === "b-checklist" ? k : undefined);
				else if (isEl(ch) && /^(div|section)$/.test(tag(ch)) && ch.querySelector("ul,ol")) { for (const l of Array.from(ch.querySelectorAll(":scope > ul, :scope > ol"))) { nested += this.list(l); l.remove(); } own.appendChild(ch.cloneNode(true)); }
				else own.appendChild(ch.cloneNode(true));
			}
			return LI(strip(clean(inline(own))).replace(/^(\s|&#9744;|[✓✔☑✅☐□▢])+/, k === "b-checklist" ? "" : "$&"), nested);
		}).filter((h) => !/<li><\/li>/.test(h));
		return LIST(itemsHtml, ordered && k !== "b-checklist", k);
	};

	Walker.prototype.table = function (n, className) {
		const rows = Array.from(n.querySelectorAll("tr"));
		if (!rows.length) return "";
		const cells = (r) => Array.from(r.children).filter((x) => /^t[hd]$/.test(tag(x))).map((x) => clean(inline(x)));
		let head = null, body = rows;
		const thead = n.querySelector("thead tr");
		if (thead) { head = cells(thead); body = rows.filter((r) => r !== thead && !r.closest("thead")); }
		else if (Array.from(rows[0].children).every((x) => tag(x) === "th")) { head = cells(rows[0]); body = rows.slice(1); }
		const c = klass(n) + " " + klass(n.closest("figure") || n);
		const k = className || (/comparison|compare|(^|-)vs($|-)|checklist-table|versus/.test(c) || (head && head.length >= 3) ? "b-compare" : undefined);
		return TABLE(head, body.map(cells).filter((r) => r.some((x) => textOf(x))), k);
	};

	Walker.prototype.quote = function (n) {
		const paras = [];
		let cite = "";
		const ce = n.querySelector("cite, footer");
		if (ce) { cite = clean(inline(ce)); ce.remove(); }
		const ps = Array.from(n.querySelectorAll("p"));
		if (ps.length) ps.forEach((p) => { const h = clean(inline(p)); if (textOf(h)) paras.push(h); });
		else { const h = clean(inline(n)); if (textOf(h)) paras.push(h); }
		// The last short line ("— Name", "Inspired by …"): the citation.
		if (!cite && paras.length > 1 && textOf(paras[paras.length - 1]).length < 70) cite = paras.pop().replace(/^(—|–|-)\s*/, "");
		return QUOTE(paras, cite, /pull/.test(klass(n)) ? "is-style-large" : undefined);
	};

	Walker.prototype.iframe = function (n) {
		const src = n.getAttribute("src") || n.getAttribute("data-src") || "";
		const m = src.match(/youtube(?:-nocookie)?\.com\/embed\/([\w-]+)/);
		if (m) return [EMBED("https://www.youtube.com/watch?v=" + m[1])];
		const v = src.match(/player\.vimeo\.com\/video\/(\d+)/);
		if (v) return [EMBED("https://vimeo.com/" + v[1])];
		if (!src) return [];
		return [HTMLB(`<iframe src="${escAttr(src)}" width="${escAttr(n.getAttribute("width") || "100%")}" height="${escAttr(n.getAttribute("height") || "450")}" loading="lazy" style="border:0;width:100%" allowfullscreen></iframe>`)];
	};

	Walker.prototype.figure = function (n) {
		const c = klass(n);
		const table = n.querySelector("table");
		if (table) return [this.table(table)];
		if (/wp-block-embed/.test(c)) {
			const w = n.querySelector(".wp-block-embed__wrapper");
			const ifr = n.querySelector("iframe");
			const url = (w && txt(w).match(/https?:\/\/\S+/) || [])[0];
			if (url) return [EMBED(url)];
			if (ifr) return this.iframe(ifr);
		}
		const video = n.querySelector("video");
		if (video) return this.el(video);
		if (/pullquote/.test(c)) { const q = n.querySelector("blockquote"); if (q) return [this.quote(q)]; }
		const imgs = Array.from(n.querySelectorAll("img"));
		const cap = n.querySelector("figcaption");
		const caption = cap ? clean(inline(cap)) : "";
		if (imgs.length === 1) { const s = imgSrc(imgs[0]); return s ? [IMG(s, imgs[0].getAttribute("alt"), caption, alignOf(n))] : []; }
		if (imgs.length > 1) return imgs.map((im) => imgSrc(im)).filter(Boolean).map((s, k) => IMG(s, imgs[k].getAttribute("alt"), k === imgs.length - 1 ? caption : ""));
		return this.blocks(n.childNodes);
	};

	Walker.prototype.dl = function (n) {
		const rows = [];
		let cur = null;
		for (const ch of elKids(n)) {
			if (tag(ch) === "dt") { cur = { t: clean(inline(ch)), d: [] }; rows.push(cur); }
			else if (tag(ch) === "dd" && cur) cur.d.push(clean(inline(ch)));
		}
		return LIST(rows.map((r) => LI(`<strong>${r.t}</strong> — ${r.d.join(" ")}`)), true, "list-number");
	};

	/** Links that are buttons (a.button, .wp-block-button, a.kb-button …): a Buttons block. */
	Walker.prototype.button = function (as) {
		const btns = as.filter((a) => tag(a) === "a" && a.getAttribute("href") && txt(a)).map((a) => ({ href: a.getAttribute("href"), html: clean(inline(a)), blank: a.getAttribute("target") === "_blank" }));
		return btns.length ? [BUTTONS(btns)] : null;
	};

	/** FAQ of any plugin or site: pairs of question / answer. */
	Walker.prototype.faq = function (n) {
		const rank = /rank-math/.test(klass(n)) || !!n.querySelector(".rank-math-question");
		let title = "";
		const pairs = [];
		const qSel = ".rank-math-question, .vulopilot-faq__question-text, summary, [class*='faq-q'], [class*='question'], [class*='accordion-title'], [class*='toggle-title'], h3, h4, h5, dt";
		const qs = Array.from(n.querySelectorAll(qSel)).filter((q, i, all) => !all.some((o) => o !== q && o.contains(q)) && txt(q));
		for (const q of qs) {
			let a = null;
			// The answer: in the smallest box around this question that holds no other question (an FAQ item), else
			// the next element after the question (questions and answers side by side in one box).
			const aSel = ".rank-math-answer, .vulopilot-faq__answer, [class*='faq-a'], [class*='answer'], [class*='accordion-content'], dd";
			for (let box = q.parentElement; box && box !== n && qs.filter((o) => box.contains(o)).length === 1; box = box.parentElement) {
				const found = Array.from(box.querySelectorAll(aSel)).find((x) => !x.contains(q) && !q.contains(x));
				if (found) { a = found; break; }
			}
			if (!a) { let s = q.nextElementSibling; while (s && !txt(s)) s = s.nextElementSibling; a = s; }
			if (!a || qs.includes(a)) continue;
			const ans = this.blocks(a.childNodes.length && !isInlineOnly(a) ? a.childNodes : [a]);
			if (ans.length) pairs.push({ q: clean(inline(q)).replace(/^<strong>([\s\S]*)<\/strong>$/, "$1"), a: rank ? [clean(inline(a))] : ans });
		}
		const h = Array.from(n.querySelectorAll("h2, [class*='faq-h2'], [class*='faq-title']")).find((x) => !qs.includes(x));
		if (h) title = clean(inline(h));
		if (!pairs.length) return null;
		return FAQ(pairs, title);
	};

	/** Any container: a common section when its classes say what it is, else its content. */
	Walker.prototype.box = function (n) {
		const c = klass(n);
		if (!txt(n) && !n.querySelector("img, iframe, video, table")) return [];
		// Already in the common structure (b-*): keep the class, convert the content.
		const own = (c.match(/(?<![\w-])(b-(?:callout|box|dark|takeaways|ask|mistakes|cards|card|stats|stat|proscons|faq|cta)|background-white-list)\b/) || [])[0];
		if (own) return [GROUP(this.blocks(n.childNodes), own)];
		if (RX.faq.test(c)) { const f = this.faq(n); if (f) return [f]; }
		// An author box: its letter avatar ("P") left out, the name as its label, the bio below.
		if (/(^|[\s_-])(author|bio)([\s_-]|$)/.test(c)) {
			Array.from(n.querySelectorAll("span, div, i")).filter((x) => /(^|[\s_-])(av|avatar)([\s_-]|$)/.test(klass(x)) && txt(x).length <= 2).forEach((x) => x.remove());
			const body = this.section(n);
			if (body.length) return [GROUP(body, "b-box")];
		}
		if (/wp-block-buttons|wp-block-button\b|kb-buttons|(^|\s)buttons?($|\s)/.test(c)) { const b = this.button(Array.from(n.querySelectorAll("a"))); if (b) return b; }
		if (RX.diagram.test(c)) {
			const t = n.querySelector("table");
			if (t) return [this.table(t)];
			this.notes.push("Picture made of HTML left out (" + (c.match(/\S*(bx|graphic|fld|anno|metric|lad|mock|window|chart)\S*/) || [c])[0] + "): " + txt(n).slice(0, 70));
			return [];
		}
		if (/wp-block-columns|kt-row-column-wrap.*kt-has-[2-9]-columns|(^|\s)row($|\s)/.test(c) && elKids(n).filter((k) => /wp-block-column|kadence-column/.test(klass(k))).length >= 2) {
			const cols = elKids(n).filter((k) => /wp-block-column|kadence-column/.test(klass(k)));
			const boxed = cols.some(hasBackground) || cols.some((k) => /border/.test(styleOf(k)));
			const proscons = cols.length === 2 && /pros|cons|do\b|don.?t|good|bad|before|after/i.test(cols.map((k) => txt(k).slice(0, 40)).join(" "));
			return [COLUMNS(cols.map((k) => ({ inner: this.blocks(k.childNodes), className: boxed ? "b-box" : undefined })).filter((x) => x.inner.length), proscons ? "b-proscons" : undefined)];
		}
		if (/kb-row-layout-wrap/.test(c) && /kt-has-[2-9]-columns/.test(n.innerHTML.slice(0, 400))) {
			const wrap = n.querySelector(".kt-row-column-wrap");
			const cols = wrap ? elKids(wrap).filter((k) => /kadence-column|wp-block-kadence-column/.test(klass(k))) : [];
			if (cols.length >= 2 && !RX.cards.test(c)) return [COLUMNS(cols.map((k) => ({ inner: this.blocks(k.childNodes) })).filter((x) => x.inner.length))];
		}
		const its = items(n);
		const inner = unwrap(n);
		const all = c + " " + klass(inner);
		// Rows of short texts: a list (ordered when the section says so).
		if (its.length >= 2 && its.every((k) => isInlineOnly(k) && txt(k)) && (RX.listy.test(its.map(klass).join(" ")) || RX.check.test(all) || RX.steps.test(all) || /(^|-)(ul|list)($|\s|-)/.test(all))) {
			const kind = RX.check.test(all) ? "b-checklist" : RX.steps.test(all) && /timeline|(^|-)tl($|-)/.test(all) ? "b-timeline" : undefined;
			const html = its.map((k) => LI(clean(inline(k)).replace(/^(\d{1,2}[.)]?|[✓✔☑✅☐□▢•·])\s+/, "")));
			const list = LIST(html, (RX.ordered.test(all) || RX.steps.test(all)) && kind !== "b-checklist", kind);
			if (RX.check.test(all)) return [GROUP([list], "background-white-list")];
			return [list];
		}
		if (RX.takeaways.test(c)) return [GROUP(this.section(n), "b-takeaways")];
		if (RX.mistakes.test(c)) return [GROUP(this.section(n), "b-mistakes")];
		if (RX.ask.test(c)) return [GROUP(this.section(n), "b-ask")];
		if (RX.check.test(c) && !/check-li|checkrow/.test(c)) return [GROUP(this.section(n, "b-checklist"), "background-white-list")];
		if (RX.callout.test(c)) return [GROUP(this.section(n), isDarkBg(n) ? "b-dark" : "b-callout")];
		// Chips: several short labels.
		if (RX.chips.test(all) && its.length >= 2 && its.every((k) => isInlineOnly(k) && txt(k).length < 40)) return [LIST(its.map((k) => LI(clean(inline(k)))), false, "b-chips")];
		// Stats: number + label tiles. The number may be any part of the tile ("<small>label</small><b>18–27%</b>
		// <em>note</em>"), a range, or have a unit; the rest is short and not a heading. Card numbers (01, 02, 03 …:
		// each tile's number is its position) are a sequence, not stats.
		const statItems = its.filter((k) => txt(k));
		const stats = statItems.length >= 2 ? statItems.map(statOf) : [];
		const sequence = stats.length && stats.every((s, i) => s && /^0?\d{1,2}$/.test(txt(s.num)) && Number(txt(s.num)) === i + 1);
		if (stats.length && stats.every(Boolean) && !sequence && (RX.stats.test(all) || statItems.length <= 4)) {
			return [ROW(stats.map((s) => SECTION([P(clean(inline(s.num)), "b-stat-n"), ...s.rest.map((x) => P(clean(inline(x))))], "b-stat")), Math.min(4, stats.length), "b-stats")];
		}
		// A table made of rows of cells (div rows of spans): a real table. The first row is the header when it is marked
		// as one (class h / head / header, or bold cells).
		const rowsOf = its.filter((k) => txt(k)).map((k) => elKids(k).filter((x) => txt(x)));
		if (rowsOf.length >= 3 && rowsOf.every((r) => r.length >= 2 && r.length <= 6 && r.length === rowsOf[0].length && r.every((x) => INLINE.has(tag(x)) && isInlineOnly(x)))
			&& (rowsOf[0].length >= 3 || /compare|comparison|table|matrix|(^|-)vs($|-)/.test(all))) {
			const doc = n.ownerDocument;
			const t = doc.createElement("table");
			const first = its.filter((k) => txt(k))[0];
			const headed = /(^|\s)(h|head|header|thead|th)(\s|$)/.test(klass(first)) || rowsOf[0].every((x) => /^(b|strong|th)$/.test(tag(x)) || !!x.querySelector("b, strong"));
			rowsOf.forEach((r, i) => {
				const tr = doc.createElement("tr");
				r.forEach((x) => { const c = doc.createElement(i === 0 && headed ? "th" : "td"); c.innerHTML = x.innerHTML; tr.appendChild(c); });
				t.appendChild(tr);
			});
			return [this.table(t, /compare|comparison|(^|-)vs($|-)/.test(all) || rowsOf[0].length >= 3 ? "b-compare" : undefined)];
		}
		// Cards: ≥2 items, each a title and a text.
		if (its.length >= 2 && its.every((k) => !isInlineOnly(k) && leaves(k).length >= 2) && (RX.cards.test(all) || RX.steps.test(all) || its.length <= 6) && its.every((k) => leaves(k).every((l) => tag(l) !== "table"))) {
			const steps = RX.steps.test(all);
			return [CARDS(its.map((k) => this.card(k)), steps ? "b-cards b-cards-steps" : "b-cards")];
		}
		if (hasBackground(n) || /border\s*:/.test(styleOf(n))) {
			const body = this.blocks(n.childNodes);
			if (!body.length) return [];
			return [GROUP(body, isDarkBg(n) ? "b-dark" : "b-box")];
		}
		return this.blocks(n.childNodes);
	};

	/** A section box's content: its first short line is its label (or heading). */
	Walker.prototype.section = function (n, listKind) {
		const ls = leaves(n);
		const out = [];
		if (ls.every((l) => isInlineOnly(l) || ["ul", "ol"].includes(tag(l)))) {
			let rest = ls;
			const first = ls[0];
			if (first && isInlineOnly(first) && txt(first).length < 60 && ls.length > 1) {
				out.push(/^h[1-6]$/.test(tag(first)) && txt(first).length > 30 ? H(clean(inline(first)), 3) : P(clean(inline(first)).replace(/^<strong>([\s\S]*)<\/strong>$/, "$1"), "b-label"));
				rest = ls.slice(1);
			}
			const texts = rest.filter((l) => isInlineOnly(l));
			if (listKind || (texts.length >= 3 && texts.every((l) => txt(l).length < 260) && rest.every((l) => isInlineOnly(l)))) {
				out.push(LIST(rest.flatMap((l) => (["ul", "ol"].includes(tag(l)) ? Array.from(l.querySelectorAll(":scope > li")) : [l])).map((l) => LI(clean(inline(l)).replace(/^(\s|&#9744;|[✓✔☑✅☐□▢•·]|\d{1,2}[.)])+\s*/, ""))), false, listKind));
				return out;
			}
			for (const l of rest) out.push(...(["ul", "ol"].includes(tag(l)) ? [this.list(l, listKind)] : this.blocks([l])));
			return out;
		}
		return this.blocks(n.childNodes);
	};

	/** One card: a short first line as its title (an "01" number before it is the card's own counter). */
	Walker.prototype.card = function (k) {
		let ls = leaves(k);
		if (ls.length > 2 && /^(\d{1,2}|0\d|[a-z])[.)]?$/i.test(txt(ls[0]))) ls = ls.slice(1);
		const out = [];
		ls.forEach((l, i) => {
			if (tag(l) === "img") { const s = imgSrc(l); if (s) out.push(IMG(s, l.getAttribute("alt"))); return; }
			if (["ul", "ol"].includes(tag(l))) { out.push(this.list(l)); return; }
			const h = clean(inline(l)).replace(/^<strong>([\s\S]*)<\/strong>$/, "$1");
			if (!textOf(h)) return;
			if (i === 0 && textOf(h).length < 90) out.push(H(h, 3));
			else out.push(P(h));
		});
		return GROUP(out, "b-card");
	};

	function fromHTML(html) {
		const doc = new DOMParser().parseFromString(`<body>${html}</body>`, "text/html");
		const w = new Walker();
		let code = w.blocks(doc.body.childNodes);
		// Remove empty groups and empty paragraphs.
		code = code.filter((b) => !/^<!-- wp:paragraph[^>]*-->\n<p[^>]*><\/p>/.test(b) && !/^<!-- wp:list[^>]*-->\n<(ul|ol)[^>]*><\/(ul|ol)>/.test(b));
		// A heading right before a section that starts with the same heading (the FAQ adds its own): once.
		const headText = (b) => { const m = /^<!-- wp:kadence\/advancedheading[^>]*-->\n<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/.exec(b); return m ? textOf(m[1]).toLowerCase() : null; };
		code = code.filter((b, i) => { const t = headText(b); return !(t && /^<!-- wp:kadence\/advancedheading[^>]*-->\n<h[1-6][^>]*>[\s\S]*?<\/h[1-6]>\n<!-- \/wp:kadence\/advancedheading -->$/.test(b) && i + 1 < code.length && headText(code[i + 1]) === t); });
		return { code: code.join("\n\n").replace(/<!-- wp:list(?: \{[^}]*\})? -->\n<(ul|ol)[^>]*><\/\1>\n<!-- \/wp:list -->\n*/g, "") + "\n", notes: w.notes };
	}

	/* ---------- Markdown (tools/blog/blog-template.md) ---------- */
	function mdInline(s) {
		const keep = [];
		s = s.replace(/`([^`]+)`/g, (m, c) => { keep.push(`<code>${esc(c)}</code>`); return `\u0000${keep.length - 1}\u0000`; });
		s = esc(s);
		s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g, (m, a, u) => `<img alt="${escAttr(a)}" src="${escAttr(u)}">`);
		s = s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g, (m, t, u) => `<a href="${escAttr(u)}"${/^https?:/.test(u) ? "" : ""}>${t}</a>`);
		s = s.replace(/\*\*([^*]+)\*\*|__([^_]+)__/g, (m, a, b) => `<strong>${a || b}</strong>`);
		s = s.replace(/(^|[^*])\*([^*\s][^*]*)\*(?!\*)/g, "$1<em>$2</em>").replace(/(^|\W)_([^_\s][^_]*)_(?=\W|$)/g, "$1<em>$2</em>");
		s = s.replace(/~~([^~]+)~~/g, "<s>$1</s>").replace(/==([^=]+)==/g, "<mark>$1</mark>");
		s = s.replace(/ {2,}$|\\$/gm, "<br>");
		return s.replace(/\u0000(\d+)\u0000/g, (m, i) => keep[+i]);
	}

	/** Markdown → HTML (headings, paragraphs, nested lists, tables, quotes, code, images, rules, ::: sections). */
	function mdToHTML(md) {
		const lines = md.replace(/\r\n?/g, "\n").replace(/\t/g, "    ").split("\n");
		let i = 0;
		const out = [];
		const isBlank = (l) => !l || !l.trim();
		function list(indent) {
			const first = lines[i];
			const ordered = /^\s*\d+[.)]\s/.test(first);
			const items = [];
			while (i < lines.length) {
				const l = lines[i];
				const m = l.match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/);
				if (!m) {
					if (isBlank(l) && i + 1 < lines.length && /^(\s*)([-*+]|\d+[.)])\s+/.test(lines[i + 1]) && lines[i + 1].match(/^\s*/)[0].length >= indent) { i++; continue; }
					if (!isBlank(l) && l.match(/^\s*/)[0].length > indent && items.length) { items[items.length - 1].text += " " + l.trim(); i++; continue; }
					break;
				}
				const ind = m[1].length;
				if (ind < indent) break;
				// A numbered list right after a bullet list (or the other way round): a new list.
				if (ind === indent && /\d/.test(m[2]) !== ordered) break;
				if (ind > indent) { items[items.length - 1].sub += list(ind); continue; }
				items.push({ text: m[3], sub: "" });
				i++;
			}
			const t = ordered ? "ol" : "ul";
			return `<${t}>${items.map((it) => `<li>${mdInline(it.text.replace(/^\[( |x)\]\s*/i, ""))}${it.sub}</li>`).join("")}</${t}>`;
		}
		function block(stop) {
			const html = [];
			while (i < lines.length) {
				const l = lines[i];
				if (stop && /^:::\s*$/.test(l)) { i++; break; }
				if (isBlank(l)) { i++; continue; }
				let m;
				if ((m = l.match(/^:::\s*([a-z-]+)\s*(.*)$/i))) {
					i++;
					const kind = m[1].toLowerCase(), title = m[2].trim();
					// A formula: its explanation can stand directly under the first line.
					if (kind === "formula") { while (i < lines.length && isBlank(lines[i])) i++; if (i + 1 < lines.length && !isBlank(lines[i + 1])) lines.splice(i + 1, 0, ""); }
					const inner = block(true);
					html.push(`<div data-md="${kind}" data-title="${escAttr(title)}">${inner}</div>`);
					continue;
				}
				if ((m = l.match(/^```\s*(\S*)/))) {
					i++;
					const code = [];
					while (i < lines.length && !/^```/.test(lines[i])) code.push(lines[i++]);
					i++;
					html.push(`<pre><code>${esc(code.join("\n"))}</code></pre>`);
					continue;
				}
				if ((m = l.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/))) { html.push(`<h${m[1].length}>${mdInline(m[2])}</h${m[1].length}>`); i++; continue; }
				if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(l)) { html.push("<hr>"); i++; continue; }
				if (/^\s*>/.test(l)) {
					const q = [];
					while (i < lines.length && /^\s*>/.test(lines[i])) q.push(lines[i++].replace(/^\s*>\s?/, ""));
					// "— Name" on the last line: the citation.
					const by = q.length > 1 && /^\s*(—|--|–)\s*\S/.test(q[q.length - 1]) ? q.pop().replace(/^\s*(—|--|–)\s*/, "") : "";
					const paras = q.join("\n").split(/\n\s*\n/).map((p) => `<p>${mdInline(p.replace(/\n/g, " "))}</p>`).join("");
					html.push(`<blockquote>${paras}${by ? `<cite>${mdInline(by)}</cite>` : ""}</blockquote>`);
					continue;
				}
				if (/^\s*\|/.test(l) && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1])) {
					const row = (r) => r.trim().replace(/^\||\|$/g, "").split("|").map((c) => mdInline(c.trim()));
					const head = row(lines[i]);
					i += 2;
					const body = [];
					while (i < lines.length && /^\s*\|/.test(lines[i])) body.push(row(lines[i++]));
					html.push(`<table><thead><tr>${head.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`);
					continue;
				}
				if (/^\s*([-*+]|\d+[.)])\s+/.test(l)) { html.push(list(l.match(/^\s*/)[0].length)); continue; }
				if ((m = l.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)\s*$/))) { html.push(`<figure><img src="${escAttr(m[2])}" alt="${escAttr(m[1])}">${m[3] ? `<figcaption>${mdInline(m[3])}</figcaption>` : ""}</figure>`); i++; continue; }
				const para = [];
				while (i < lines.length && !isBlank(lines[i]) && !/^\s*-{3,}\s*$/.test(lines[i]) && !/^(#{1,6}\s|```|:::|\s*>|\s*\|)/.test(lines[i]) && !/^\s*([-*+]|\d+[.)])\s+/.test(lines[i])) para.push(lines[i++]);
				html.push(`<p>${mdInline(para.join("\n")).replace(/\n/g, " ")}</p>`);
			}
			return html.join("\n");
		}
		out.push(block(false));
		return out.join("\n");
	}

	/** ::: sections of the Markdown: their block code (the names are in tools/blog/blog-template.md). */
	const MD = {
		/* A post starts with normal text: an old "::: intro" is written as normal paragraphs, never as a big coloured line. */
		intro: (w, n) => w.blocks(n.childNodes),
		lead: (w, n) => [P(clean(inline(n.querySelector("p") || n)), "b-lead")],
		key: (w, n) => [P(clean(inline(n.querySelector("p") || n)), "b-key")],
		callout: (w, n, t) => [t ? GROUP([P(esc(t), "b-label"), ...w.blocks(n.childNodes)], "b-callout") : (elKids(n).length === 1 && tag(elKids(n)[0]) === "p" ? P(clean(inline(elKids(n)[0])), "b-callout") : GROUP(w.blocks(n.childNodes), "b-callout"))],
		note: (w, n, t) => MD.callout(w, n, t || "Note"),
		box: (w, n, t) => [GROUP([...(t ? [H(esc(t), 3)] : []), ...w.blocks(n.childNodes)], "b-box")],
		dark: (w, n, t) => [GROUP([...(t ? [P(esc(t), "b-label")] : []), ...w.blocks(n.childNodes)], "b-dark")],
		takeaways: (w, n, t) => [GROUP([H(esc(t || "Key takeaways"), 3), ...w.blocks(n.childNodes)], "b-takeaways")],
		ask: (w, n, t) => [GROUP([P(esc(t || "Ask yourself"), "b-label"), ...w.blocks(n.childNodes)], "b-ask")],
		mistakes: (w, n, t) => [GROUP([P(esc(t || "Common mistakes"), "b-label"), ...w.blocks(n.childNodes)], "b-mistakes")],
		checklist: (w, n, t) => [GROUP([...(t ? [P(esc(t), "b-label")] : []), ...Array.from(n.querySelectorAll(":scope > ul, :scope > ol")).map((l) => w.list(l, "b-checklist"))], "background-white-list")],
		checks: (w, n) => Array.from(n.querySelectorAll(":scope > ul, :scope > ol")).map((l) => w.list(l, "b-checklist")),
		timeline: (w, n) => Array.from(n.querySelectorAll(":scope > ol, :scope > ul")).map((l) => { const o = document.createElement("ol"); o.innerHTML = l.innerHTML; return w.list(o, "b-timeline"); }),
		numbers: (w, n) => Array.from(n.querySelectorAll(":scope > ol, :scope > ul")).map((l) => { const o = document.createElement("ol"); o.innerHTML = l.innerHTML; return w.list(o, "list-number"); }),
		steps: (w, n) => Array.from(n.querySelectorAll(":scope > ol, :scope > ul")).map((l) => { const o = document.createElement("ol"); o.innerHTML = l.innerHTML; return w.list(o, "b-steps"); }),
		questions: (w, n) => Array.from(n.querySelectorAll(":scope > ol, :scope > ul")).map((l) => { const o = document.createElement("ol"); o.innerHTML = l.innerHTML; return w.list(o, "question-list"); }),
		chips: (w, n) => Array.from(n.querySelectorAll(":scope > ul, :scope > ol")).map((l) => { const u = document.createElement("ul"); u.innerHTML = l.innerHTML; return w.list(u, "b-chips"); }),
		/* cards: "### Title" + text per card */
		cards: (w, n, t, cls2) => {
			const cards = [];
			let cur = null;
			for (const ch of elKids(n)) {
				if (/^h[2-6]$/.test(tag(ch))) { cur = [H(clean(inline(ch)), 3)]; cards.push(cur); }
				else { if (!cur) { cur = []; cards.push(cur); } cur.push(...w.el(ch)); }
			}
			return [CARDS(cards.map((c) => SECTION(c, "b-card")), cls2 || "b-cards")];
		},
		stats: (w, n) => {
			// "- **98%** delivered on time"
			const lis = Array.from(n.querySelectorAll("li"));
			return [ROW(lis.map((li) => { const s = li.querySelector("strong"); const num = s ? clean(inline(s)) : ""; if (s) s.remove(); return SECTION([P(num, "b-stat-n"), P(clean(inline(li)))], "b-stat"); }), Math.min(4, lis.length), "b-stats")];
		},
		proscons: (w, n) => {
			const cols = [];
			let cur = null;
			for (const ch of elKids(n)) {
				if (/^h[2-6]$/.test(tag(ch))) { cur = { inner: [H(clean(inline(ch)), 3)], className: "b-box" }; cols.push(cur); }
				else if (cur) cur.inner.push(...w.el(ch));
			}
			return [COLUMNS(cols, "b-proscons")];
		},
		columns: (w, n) => {
			const cols = [];
			let cur = null;
			for (const ch of elKids(n)) {
				if (/^h[2-6]$/.test(tag(ch))) { cur = { inner: [H(clean(inline(ch)), 3)] }; cols.push(cur); }
				else { if (!cur) { cur = { inner: [] }; cols.push(cur); } cur.inner.push(...w.el(ch)); }
			}
			return [COLUMNS(cols)];
		},
		compare: (w, n) => Array.from(n.querySelectorAll("table")).map((t) => w.table(t, "b-compare")),
		/* faq: "### Question" + answer */
		faq: (w, n, t) => {
			const items = [];
			let cur = null;
			for (const ch of elKids(n)) {
				if (/^h[2-6]$/.test(tag(ch))) { cur = { q: clean(inline(ch)), a: [] }; items.push(cur); }
				else if (cur) cur.a.push(...w.el(ch));
			}
			return [FAQ(items, t)];
		},
		image: (w, n, t) => {
			const f = n.querySelector("img");
			if (!f) return [];
			const cap = n.querySelector("figcaption");
			const capHtml = (t ? `<strong>${esc(t)}</strong> ` : "") + (cap ? clean(inline(cap)) : Array.from(n.querySelectorAll("p")).map((p) => clean(inline(p))).filter((x) => textOf(x)).join(" "));
			return [B("image", { className: "blog-image-background" }, `<figure class="wp-block-image blog-image-background"><img src="${escAttr(f.getAttribute("src"))}" alt="${escAttr(f.getAttribute("alt") || "")}"/>${textOf(capHtml) ? `<figcaption class="wp-element-caption">${capHtml.trim()}</figcaption>` : ""}</figure>`)];
		},
		video: (w, n) => { const u = txt(n).match(/https?:\/\/\S+/); return u ? [/\.(mp4|webm|mov)(\?|$)/.test(u[0]) ? VIDEO(u[0]) : EMBED(u[0])] : []; },
		button: (w, n) => w.button(Array.from(n.querySelectorAll("a"))) || [],
		html: (w, n) => [HTMLB(n.textContent.trim())],
	};

	/* Lines that only join the lines around them ("with", "and", "↓"): they are no steps of their own. */
	const JOINT = /^(?:with|and|or|to|plus|then|by|for|from|of|in|via|into|\+|&|=|[↓→⬇➜➡|]+\ufe0f?)$/i;
	const ARROW = /^(?:[↓→⬇➜➡|]+\ufe0f?)$/;
	/**
	 * One idea written over several lines ("Centralized control / with / local selling / with / …", or "Central
	 * marketplace / connected to: / Store 1 / Store 2") → a sentence, or a line and its list. A numbered design would
	 * count "with" as a step. Returns true when it changed something.
	 */
	function joinLines(box) {
		let changed = false;
		const groups = Array.from(box.querySelectorAll("ul, ol")).filter((l) => !l.querySelector("ul, ol") && l.closest("[data-md]") === box.closest("[data-md]")).map((l) => elKids(l));
		if (!groups.length || elKids(box).some((c) => tag(c) === "p")) {
			let run = [];
			for (const c of elKids(box).concat([null])) {
				if (c && tag(c) === "p" && txt(c).trim().length <= 60) run.push(c);
				else { if (run.length > 2) groups.push(run); run = []; }
			}
		}
		for (const g of groups) {
			const t = g.map((x) => txt(x).trim());
			const words = t.filter((x) => JOINT.test(x) && !ARROW.test(x));
			const lead = t.findIndex((x, i) => i > 0 && i < 3 && /^[a-z][^.!?]{0,40}:$/.test(x));
			const isList = tag(g[0]) === "li";
			const doc = g[0].ownerDocument;
			const at = isList ? g[0].parentNode : g[0];
			const put = (el) => at.parentNode.insertBefore(el, at);
			const para = (html) => { const p = doc.createElement("p"); p.innerHTML = html; put(p); };
			const keep = g.filter((x, i) => !ARROW.test(t[i]));
			if (lead > 0 && keep.filter((x) => g.indexOf(x) > lead).length >= 2) {
				para(keep.filter((x) => g.indexOf(x) <= lead).map((x) => x.innerHTML.trim()).join(" "));
				const ul = doc.createElement("ul");
				keep.filter((x) => g.indexOf(x) > lead).forEach((x) => { const li = doc.createElement("li"); li.innerHTML = x.innerHTML; ul.appendChild(li); });
				put(ul);
			} else if (words.length && t.length >= 3 && !JOINT.test(t[0])) {
				const parts = keep.map((x) => (JOINT.test(txt(x).trim()) ? txt(x).trim() : x.innerHTML.trim()));
				const same = words.length >= 2 && words.length === (t.length - 1) / 2 && words.every((x) => x.toLowerCase() === words[0].toLowerCase());
				const main = same ? parts.filter((x, i) => i % 2 === 0) : null;
				// "A with B with C with D" → "A with B, C and D".
				para(same && /^with$/i.test(words[0]) ? `${main[0]} with ${main.slice(1, -1).join(", ")} and ${main[main.length - 1]}` : parts.join(" "));
			} else continue;
			(isList ? [at] : g).forEach((x) => x.remove());
			changed = true;
		}
		return changed;
	}
	/** The share of a section's words that its block code does not have (0 = everything is there). */
	function lost(box, code) {
		const text = (h) => { const el = document.createElement("textarea"); el.innerHTML = h.replace(/<(?!!--)[^>]+>/g, " "); return el.value; };
		const norm = (s) => s.toLowerCase().replace(/[’']/g, "").replace(/[^\p{L}\p{N}]+/gu, " ");
		const words = [...new Set(norm(text(box.innerHTML)).split(" ").filter((x) => x.length > 2))];
		if (!words.length) return 0;
		const plain = code.replace(/\\u([0-9a-f]{4})/gi, (m, h) => String.fromCharCode(parseInt(h, 16)));
		const have = new Set(norm(text(plain)).split(" "));
		return words.filter((x) => !have.has(x)).length / words.length;
	}

	function fromMarkdown(md) {
		const notes = [];
		// Front matter (--- title: … ---): kept for the editor's settings, not in the code.
		let meta = {};
		md = md.replace(/^\uFEFF?---\n([\s\S]*?)\n---\s*\n/, (m, fm) => { fm.split("\n").forEach((l) => { const k = l.match(/^([\w-]+)\s*:\s*(.*)$/); if (k) meta[k[1].toLowerCase()] = k[2].replace(/^["']|["']$/g, ""); }); return ""; });
		// "# Title" at the top: the post's title (WordPress shows it), not in the body.
		md = md.replace(/^\s*#\s+(.+)\n/, (m, t) => { if (!meta.title) meta.title = t.trim(); return ""; });
		const html = mdToHTML(md);
		const doc = new DOMParser().parseFromString(`<body>${html}</body>`, "text/html");
		const w = new Walker();
		const out = [];
		joinLines(doc.body);
		for (const n of Array.from(doc.body.childNodes)) {
			if (isEl(n) && n.hasAttribute("data-md")) {
				const kind = n.getAttribute("data-md"), title = n.getAttribute("data-title");
				const f = MD[kind] || (root.BlogBlocks.sections || {})[kind];
				if (!f) { notes.push(`Unknown section ":::${kind}": written as normal blocks.`); out.push(...w.blocks(n.childNodes)); continue; }
				if (!/^(html|image|video|compare|record|codenote)$/.test(kind) && joinLines(n)) {
					notes.push(`":::${kind}": lines like "with" or "connected to:" are no steps. Written as a sentence.`);
					out.push(...w.blocks(n.childNodes));
					continue;
				}
				const src = n.cloneNode(true);
				const made = f(w, n, title);
				// Text that does not fit the design must never disappear (an empty box): then normal blocks.
				if (kind !== "html" && lost(src, made.join("\n")) > 0.15) {
					notes.push(`":::${kind}" does not fit its text ("${txt(src).trim().replace(/\s+/g, " ").slice(0, 50)}…"). Written as normal blocks, so nothing is lost.`);
					out.push(...w.blocks(src.childNodes));
					continue;
				}
				out.push(...made);
				continue;
			}
			// Markdown's own headings and paragraphs: as written (no guessing from classes).
			out.push(...w.blocks([n]));
		}
		return { code: out.join("\n\n") + "\n", notes: notes.concat(w.notes), meta };
	}

	root.BlogBlocks = {
		fromHTML, fromMarkdown, mdToHTML,
		/* For tools/blog/design.js (the design step) and its Markdown sections. */
		kit: { B, json, P, H, LI, LIST, SECTION, ROW, CARDS, ID, esc, escAttr, textOf, inline, clean, elKids, tag, txt },
	};
})(typeof window !== "undefined" ? window : globalThis);
