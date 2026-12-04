/* themes/vuloform-astra-child/assets/js/vf-effects.js */
/*!
 * VuloForm effects – runs every class in assets/css/vf-effects.css (list at the top of that file).
 * No dependencies. Works with Lenis smooth scrolling. Call window.VF_FX_INIT(element) after adding markup with AJAX.
 *
 *   1. Reveal       IntersectionObserver adds .is-in (vf-reveal*, vf-words, vf-draw, vf-grow-x, vf-count, vf-inview, vf-stagger)
 *   2. Scroll       one rAF loop writes --p / --pi / --pe (and data-step for vf-sticky-steps)
 *   3. Marquee      copies the items so the row loops without a gap (also on a Kadence column)
 *   4. Pointer      vf-tilt / vf-follow (smoothed)
 */
(function () {
	'use strict';

	var doc = document, root = doc.documentElement;
	var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
	var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
	var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
	window.VF_FX = true;

	var REVEAL = '[class*="vf-reveal"], .vf-words, .vf-draw, .vf-grow-x, .vf-count, .vf-inview';
	var SCROLL = '.vf-parallax, .vf-parallax-reverse, .vf-drift-left, .vf-drift-right, .vf-exit-up, .vf-exit-down, .vf-exit-fade, .vf-scroll-zoom, .vf-enter-up, .vf-scroll-rotate';
	var scrollEls = [], steps = [];

	/** Children of a block, looking through Kadence's inner wrappers (.kt-row-column-wrap / .kt-inside-inner-col). */
	function kids(el) {
		var c = el.children;
		while (c.length === 1 && /\bkt-(inside-inner-col|row-column-wrap)\b/.test(c[0].className)) { el = c[0]; c = el.children; }
		return c;
	}

	/* ------------------------------------------------------------------ *
	 * 1. Reveal
	 * ------------------------------------------------------------------ */
	function splitWords(el) {
		var i = 0;
		(function walk(node) {
			Array.prototype.slice.call(node.childNodes).forEach(function (n) {
				if (n.nodeType === 3 && n.nodeValue.trim()) {
					var frag = doc.createDocumentFragment();
					n.nodeValue.split(/(\s+)/).forEach(function (part) {
						if (!part) return;
						if (/^\s+$/.test(part)) { frag.appendChild(doc.createTextNode(part)); return; }
						var w = doc.createElement('span'), inner = doc.createElement('span');
						w.className = 'vf-w'; inner.textContent = part; inner.style.setProperty('--vf-i', i++);
						w.appendChild(inner); frag.appendChild(w);
					});
					n.parentNode.replaceChild(frag, n);
				} else if (n.nodeType === 1 && n.tagName === 'MARK' && !n.classList.contains('vf-w-line')) {
					var inner = doc.createElement('span');
					while (n.firstChild) inner.appendChild(n.firstChild);
					n.classList.add('vf-w-line'); n.appendChild(inner);
				} else if (n.nodeType === 1 && n.tagName !== 'svg' && !n.classList.contains('vf-w')) {
					walk(n);
				}
			});
		})(el);
	}

	function countUp(el) {
		var m = el.textContent.match(/-?[\d,.]+/);
		if (!m || reduce) return;
		var to = parseFloat(m[0].replace(/,/g, '')), dec = (m[0].split('.')[1] || '').length, t0 = null;
		var tpl = el.textContent.replace(m[0], '#');
		(function step(t) {
			if (t0 === null) t0 = t;
			var p = Math.min(1, (t - t0) / 1400), v = to * (1 - Math.pow(1 - p, 3));
			el.textContent = tpl.replace('#', v.toFixed(dec));
			if (p < 1) requestAnimationFrame(step);
		})(performance.now());
	}

	function show(el) {
		el.classList.add('is-in');
		if (el.classList.contains('vf-count') && !el.dataset.counted) { el.dataset.counted = 1; countUp(el); }
	}

	var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
		entries.forEach(function (en) {
			var el = en.target, items = el.classList.contains('vf-stagger') ? kids(el) : [el];
			if (en.isIntersecting) {
				if (el.classList.contains('vf-stagger')) Array.prototype.forEach.call(items, show);
				show(el);
				if (!el.classList.contains('vf-repeat')) io.unobserve(el);
			} else if (el.classList.contains('vf-repeat') && en.boundingClientRect.top > 0) {
				el.classList.remove('is-in');
				Array.prototype.forEach.call(items, function (i) { i.classList.remove('is-in'); });
			}
		});
	}, { rootMargin: '0px 0px -80px 0px' }) : null;

	function initReveal(ctx) {
		// Stagger: each child becomes a reveal item with its own index.
		$$('.vf-stagger', ctx).forEach(function (wrap) {
			Array.prototype.forEach.call(kids(wrap), function (c, i) {
				if (!/vf-reveal/.test(c.className)) c.classList.add('vf-reveal');
				c.style.setProperty('--vf-i', i);
				c.dataset.vfStagger = 1;
			});
			if (io) io.observe(wrap); else show(wrap);
		});
		$$(REVEAL, ctx).forEach(function (el) {
			if (el.dataset.vfStagger || el.dataset.vfSeen) return;
			el.dataset.vfSeen = 1;
			if (el.classList.contains('vf-words')) splitWords(el);
			if (el.classList.contains('vf-draw')) el.setAttribute('pathLength', '1');
			if (io && !reduce) io.observe(el); else show(el);
		});
	}

	/* ------------------------------------------------------------------ *
	 * 2. Scroll-linked values
	 * ------------------------------------------------------------------ */
	function initScroll(ctx) {
		$$(SCROLL, ctx).forEach(function (el) {
			if (el.dataset.vfScroll) return;
			el.dataset.vfScroll = 1;
			// Progress is measured on the whole section (like the original): a Kadence Row counts as one.
			scrollEls.push({ el: el, box: el.closest('.vf-fx-root, [data-fx-root], .kb-row-layout-wrap') || el });
		});
		$$('.vf-sticky-steps', ctx).forEach(function (sec) {
			if (sec.dataset.vfSteps) return;
			sec.dataset.vfSteps = 1;
			// Step lists: "<strong>Title</strong><br>Body" becomes title + collapsible body.
			$$('.vf-steps > li', sec).forEach(function (li, i) {
				if (li.querySelector('.vf-step-title')) return;
				var strong = li.querySelector('strong, b'), title = doc.createElement('p'), body = doc.createElement('div'), p = doc.createElement('p'), span = doc.createElement('span');
				title.className = 'vf-step-title';
				title.innerHTML = '<span class="vf-step-num">' + (i + 1) + '</span>';
				if (strong) { title.appendChild(strong); }
				while (li.firstChild) { var n = li.firstChild; if (n.nodeName === 'BR' && !span.childNodes.length) { li.removeChild(n); continue; } span.appendChild(n); }
				body.className = 'vf-step-body'; p.appendChild(span); body.appendChild(p);
				li.appendChild(title); li.appendChild(body);
			});
			var item = { el: sec, items: $$('.vf-steps > li, .vf-step', sec) };
			steps.push(item);
			unclip(sec);
			// Click (or Enter / Space on) a step: scroll to the point where that step is the active one.
			item.items.forEach(function (li, i) {
				li.setAttribute('role', 'button');
				li.setAttribute('tabindex', '0');
				li.classList.add('vf-step-click');
				var go = function () {
					var n = item.items.length || 4, vh = window.innerHeight;
					var r = sec.getBoundingClientRect(), top = r.top + window.scrollY;
					var p = Math.min(1, (i + 0.5) / (n * 1.05)); // middle of this step's range (same formula as measure())
					var y = Math.round(top + p * Math.max(0, r.height - vh));
					if (window.vfLenis) window.vfLenis.scrollTo(y, { duration: 1.2 });
					else window.scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
				};
				li.addEventListener('click', function (e) { if (!e.target.closest('a')) go(); });
				li.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
			});
		});
		if (doc.querySelector('.vf-page-progress')) root.dataset.vfPage = 1;
	}

	/**
	 * position:sticky stops working when a parent (theme or page-builder wrapper) has overflow hidden/auto.
	 * Switch those parents to overflow "clip": still no sideways scrollbar, but sticky works again.
	 */
	function unclip(el) {
		for (var p = el.parentElement; p && p !== doc.body && p !== root; p = p.parentElement) {
			var cs = getComputedStyle(p);
			if (/(hidden|auto|scroll)/.test(cs.overflowX + cs.overflowY)) { p.style.overflowX = 'clip'; p.style.overflowY = 'visible'; }
		}
	}

	var ticking = false;
	function measure() {
		ticking = false;
		var vh = window.innerHeight;
		scrollEls.forEach(function (o) {
			var r = o.box.getBoundingClientRect();
			if (r.bottom < -vh || r.top > vh * 2) return; // far away: skip
			var s = o.el.style;
			s.setProperty('--p', clamp((vh - r.top) / (vh + r.height)).toFixed(4));
			s.setProperty('--pi', clamp((vh - r.top) / Math.max(1, r.height)).toFixed(4));
			s.setProperty('--pe', clamp(-r.top / Math.max(1, r.height)).toFixed(4));
		});
		steps.forEach(function (o) {
			var r = o.el.getBoundingClientRect(), n = o.items.length || 4;
			var p = clamp(-r.top / Math.max(1, r.height - vh));
			var step = Math.min(n - 1, Math.floor(p * n * 1.05));
			o.el.style.setProperty('--p', p.toFixed(4));
			if (o.last !== step) {
				o.last = step;
				o.el.dataset.step = step;
				o.items.forEach(function (li, i) { li.classList.toggle('is-active', i === step); li.classList.toggle('is-done', i <= step); });
			}
		});
		if (root.dataset.vfPage) root.style.setProperty('--vf-page', clamp(window.scrollY / Math.max(1, root.scrollHeight - vh)).toFixed(4));
	}
	function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(measure); } }

	/* ------------------------------------------------------------------ *
	 * 3. Marquee: repeat the items until one copy is wider than the screen, then double it.
	 * ------------------------------------------------------------------ */
	function initMarquee(ctx) {
		$$('.vf-marquee, .vf-marquee-reverse', ctx).forEach(function (track) {
			if (track.dataset.vfMarquee) return;
			track.dataset.vfMarquee = 1;
			// Kadence column: the column becomes the clipping wrapper, its inner box becomes the moving row.
			var inner = track.querySelector(':scope > .kt-inside-inner-col');
			if (inner) {
				var cls = track.classList.contains('vf-marquee-reverse') ? 'vf-marquee-reverse' : 'vf-marquee';
				track.classList.remove(cls);
				track.classList.add('vf-marquee-wrap');
				inner.classList.add(cls);
				track = inner;
			}
			var wrap = track.parentNode;
			if (!wrap.classList.contains('vf-marquee-wrap') && !wrap.classList.contains('vf-fade-edges')) {
				wrap = doc.createElement('div');
				wrap.className = 'vf-marquee-wrap' + (track.classList.contains('vf-fade-edges') ? ' vf-fade-edges' : '');
				track.classList.remove('vf-fade-edges');
				track.parentNode.insertBefore(wrap, track);
				wrap.appendChild(track);
			}
			var items = Array.prototype.slice.call(track.children), setW = track.scrollWidth || 1;
			var copies = Math.max(1, Math.ceil((window.innerWidth * 1.2) / setW));
			for (var k = 1; k < copies * 2; k++) {
				items.forEach(function (it) { var c = it.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c); });
			}
		});
	}

	/* ------------------------------------------------------------------ *
	 * 4. Pointer: vf-tilt / vf-follow read --mx / --my (-0.5 … 0.5) from their area.
	 * ------------------------------------------------------------------ */
	function initPointer(ctx) {
		if (reduce || !matchMedia('(pointer: fine)').matches) return;
		$$('.vf-tilt, .vf-follow', ctx).forEach(function (el) {
			var area = el.closest('[data-tilt-area], .vf-tilt-area, section') || el.parentNode;
			if (area.dataset.vfPointer) return;
			area.dataset.vfPointer = 1;
			var tx = 0, ty = 0, x = 0, y = 0, raf = 0;
			function loop() {
				x += (tx - x) * 0.12; y += (ty - y) * 0.12;
				area.style.setProperty('--mx', x.toFixed(4)); area.style.setProperty('--my', y.toFixed(4));
				raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(loop) : 0;
			}
			area.addEventListener('pointermove', function (e) {
				var r = area.getBoundingClientRect();
				tx = (e.clientX - r.left) / r.width - 0.5; ty = (e.clientY - r.top) / r.height - 0.5;
				if (!raf) raf = requestAnimationFrame(loop);
			});
			area.addEventListener('pointerleave', function () { tx = ty = 0; if (!raf) raf = requestAnimationFrame(loop); });
		});
	}

	/* ------------------------------------------------------------------ */
	function init(ctx) {
		ctx = ctx || doc;
		initMarquee(ctx);
		initReveal(ctx);
		initScroll(ctx);
		initPointer(ctx);
		measure();
	}
	window.VF_FX_INIT = init;

	window.addEventListener('scroll', onScroll, { passive: true });
	window.addEventListener('resize', onScroll);
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', function () { init(); }); else init();
})();

;
/* themes/vuloform-astra-child/assets/js/vf-site.js */
/*!
 * VuloForm site widgets (no dependencies). Effects (reveal, scroll, marquee) live in vf-effects.js.
 *
 *   1. Header        scrolled glass state, mobile menu
 *   2. Tabs          .vf-tabs > .vf-tab (+ .vf-tab-label, or your own .vf-tab-list of buttons or Kadence text blocks)
 *   3. Accordion     .vf-accordion > .vf-acc-item > .vf-acc-q + .vf-acc-a (one open at a time; Kadence text blocks too)
 *   4. Copy button   .vf-copy copies the visible .vf-code
 *   5. Demos         data-vf="hero-form" | "conditional" | "calc" | "builder-app"
 *   6. Blog TOC      highlights the heading you are reading
 */
(function () {
	'use strict';

	var doc = document;
	var $ = function (s, c) { return (c || doc).querySelector(s); };
	var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
	var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

	/* 1. Header -------------------------------------------------------------- */
	function initNav() {
		// The header is the synced pattern "VuloForm Header" (Kadence Row Layout with class vf-site-header).
		var nav = $('.vf-site-header') || $('[data-vf="nav"]');
		if (!nav) return;
		var onScroll = function () { nav.classList.toggle('is-scrolled', window.scrollY > 24); };
		window.addEventListener('scroll', onScroll, { passive: true });
		onScroll();
		var btn = $('.vf-burger', nav), menu = $('.vf-mobile', nav);
		if (!btn || !menu) return;
		// The phone menu hangs under the pill (top-20 left-4 right-4 of the header), not inside it.
		nav.appendChild(menu);
		// Last item = a copy of the header button (Kadence button with class vf-nav-cta): edit the button in one place.
		var cta = $('.vf-nav-cta a', nav);
		if (cta && !$('.vf-mobile-cta', menu)) {
			var li = doc.createElement('li'), link = doc.createElement('a');
			link.href = cta.href;
			link.className = 'vf-mobile-cta';
			link.textContent = cta.textContent.trim();
			li.appendChild(link);
			menu.appendChild(li);
		}
		var set = function (open) { btn.setAttribute('aria-expanded', open); menu.hidden = !open; nav.classList.toggle('is-open', open); };
		btn.addEventListener('click', function () { set(menu.hidden); });
		$$('a', menu).forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
	}

	/* 2. Tabs: builds pill buttons from each .vf-tab-label, or uses the buttons in .vf-tab-list. ---- */
	function initTabs(ctx) {
		$$('.vf-tabs', ctx).forEach(function (box, n) {
			if (box.dataset.vfTabs) return;
			box.dataset.vfTabs = 1;
			var panels = $$('.vf-tab', box).filter(function (p) { return p.closest('.vf-tabs') === box; });
			if (!panels.length) return;
			var list = $('.vf-tab-list', box), buttons;
			if (!list) {
				list = doc.createElement('div');
				list.className = 'vf-tab-list';
				list.setAttribute('role', 'tablist');
				panels.forEach(function (p, i) {
					var label = $('.vf-tab-label', p), b = doc.createElement('button');
					b.type = 'button';
					b.setAttribute('role', 'tab');
					b.textContent = label ? label.textContent.trim() : 'Tab ' + (i + 1);
					list.appendChild(b);
				});
				box.insertBefore(list, box.firstChild);
			}
			buttons = $$('button', list);
			if (!buttons.length) {
				// Kadence: a column with one text block per tab -> real buttons.
				$$('.wp-block-kadence-advancedheading, .vf-tab-btn', list).forEach(function (h) {
					var b = doc.createElement('button');
					b.type = 'button';
					b.setAttribute('role', 'tab');
					b.textContent = h.textContent.trim();
					list.appendChild(b);
				});
				list.setAttribute('role', 'tablist');
				buttons = $$(':scope > button', list);
			}
			var pill = doc.createElement('span');
			pill.className = 'vf-tab-pill';
			pill.setAttribute('aria-hidden', 'true');
			list.insertBefore(pill, list.firstChild);
			function select(i, first) {
				buttons.forEach(function (b, k) {
					b.setAttribute('aria-selected', k === i);
					b.setAttribute('aria-controls', 'vf-tab-' + n + '-' + k);
					b.classList.toggle('is-active', k === i);
					b.tabIndex = k === i ? 0 : -1;
				});
				panels.forEach(function (p, k) {
					p.id = 'vf-tab-' + n + '-' + k;
					p.setAttribute('role', 'tabpanel');
					p.hidden = k !== i;
					p.classList.toggle('is-active', k === i && !first);
				});
				var b = buttons[i];
				pill.style.width = b.offsetWidth + 'px';
				pill.style.height = b.offsetHeight + 'px';
				pill.style.transform = 'translate(' + b.offsetLeft + 'px,' + b.offsetTop + 'px)';
				if (window.VF_FX_INIT && !first) window.VF_FX_INIT(panels[i]);
				$$('.vf-copy', box).forEach(function (c) { c.textContent = c.dataset.label || c.textContent; });
			}
			buttons.forEach(function (b, i) {
				b.addEventListener('click', function () { select(i); });
				b.addEventListener('keydown', function (e) {
					var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
					if (d) { var k = (i + d + buttons.length) % buttons.length; select(k); buttons[k].focus(); }
				});
			});
			select(0, true);
			window.addEventListener('resize', function () { var a = buttons.findIndex(function (b) { return b.classList.contains('is-active'); }); select(a < 0 ? 0 : a, true); });
		});
	}

	/* 3. Accordion ------------------------------------------------------------- */
	function initAccordion(ctx) {
		$$('.vf-accordion', ctx).forEach(function (acc) {
			$$('.vf-acc-q', acc).forEach(function (q) {
				if (q.tagName !== 'BUTTON') { // Kadence text block: make it act like a button
					q.setAttribute('role', 'button');
					q.tabIndex = 0;
					q.setAttribute('aria-expanded', q.closest('.vf-acc-item').classList.contains('is-open'));
					q.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); q.click(); } });
				}
				q.addEventListener('click', function () {
					var item = q.closest('.vf-acc-item'), open = !item.classList.contains('is-open');
					$$('.vf-acc-item', acc).forEach(function (it) { it.classList.remove('is-open'); $('.vf-acc-q', it).setAttribute('aria-expanded', 'false'); });
					item.classList.toggle('is-open', open);
					q.setAttribute('aria-expanded', open);
				});
			});
		});
	}

	/* 4. Copy ---------------------------------------------------------------- */
	function initCopy(ctx) {
		$$('.vf-copy', ctx).forEach(function (btn) {
			btn.dataset.label = btn.textContent;
			btn.addEventListener('click', function () {
				var box = btn.closest('.vf-tabs') || btn.closest('section') || doc;
				var code = $$('.vf-code', box).filter(function (c) { return !c.closest('[hidden]'); })[0];
				if (code && navigator.clipboard) navigator.clipboard.writeText(code.textContent).catch(function () {});
				btn.textContent = btn.dataset.done || 'Copied ✓';
				setTimeout(function () { btn.textContent = btn.dataset.label; }, 1600);
			});
		});
	}

	/* 5. Demos ----------------------------------------------------------------- */
	function onVisible(el, fn) {
		if (!('IntersectionObserver' in window)) return fn();
		var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); fn(); } });
		io.observe(el);
	}

	// Hero card: name + email type themselves, then the conditional field opens.
	function heroForm(card) {
		onVisible(card, function () {
			var fields = $$('[data-type]', card), email = $('.vf-hf-email', card);
			fields.forEach(function (f) {
				var text = f.dataset.type, caret = f.nextElementSibling, i = 0;
				setTimeout(function () {
					if (caret) caret.hidden = false;
					var iv = setInterval(function () {
						f.textContent = text.slice(0, ++i);
						if (f.closest('.vf-hf-email')) email.classList.add('is-typing');
						if (i >= text.length) {
							clearInterval(iv);
							if (caret) caret.hidden = true;
							var ok = f.parentNode.querySelector('.vf-hf-ok');
							if (ok) { ok.hidden = false; ok.classList.add('vf-pop-in'); }
						}
					}, reduce ? 0 : +f.dataset.speed);
				}, reduce ? 0 : +f.dataset.at);
			});
			setTimeout(function () { card.classList.add('is-topic'); }, reduce ? 0 : 3700);
		});
	}

	// Conditional logic: clicking a topic opens the extra field when it matches data-show.
	function conditional(box) {
		var btns = $$('.vf-choice', box);
		function pick(b) {
			btns.forEach(function (x) { x.setAttribute('aria-checked', x === b); });
			box.classList.toggle('is-open', b.textContent.trim() === box.dataset.show);
		}
		btns.forEach(function (b) { b.addEventListener('click', function () { pick(b); }); });
	}

	// Calculator: package × quantity, two steps, the total counts to the new value.
	function calc(box) {
		var qty = 3, price = 24, step = 0, shown = 72, raf = 0;
		var total = $('.vf-calc-total', box), qn = $('.vf-qty-n', box), steps = $$('.vf-calc-step', box);
		function render() {
			var to = qty * price, from = shown, t0 = null;
			qn.textContent = qty;
			cancelAnimationFrame(raf);
			(function tick(t) {
				if (t0 === null) t0 = t;
				var p = reduce ? 1 : Math.min(1, (t - t0) / 600), e = 1 - Math.pow(1 - p, 3);
				shown = from + (to - from) * e;
				total.textContent = '$' + shown.toFixed(2);
				if (p < 1) raf = requestAnimationFrame(tick);
			})(performance.now());
		}
		function go(s) {
			step = s;
			box.dataset.step = s;
			steps.forEach(function (el, i) { el.hidden = i !== s; el.classList.toggle('vf-slide-in', i === s); });
			$$('.vf-calc-dot', box).forEach(function (d, i) { d.classList.toggle('is-on', i <= s); d.classList.toggle('is-current', i === s); });
			$('.vf-calc-n', box).textContent = s + 1;
			$('.vf-calc-back', box).hidden = s === 0;
			$('.vf-calc-next', box).textContent = s === 0 ? 'Next →' : 'Start over';
		}
		$$('.vf-plan', box).forEach(function (b) {
			b.addEventListener('click', function () {
				price = +b.dataset.price;
				$$('.vf-plan', box).forEach(function (x) { x.classList.toggle('is-on', x === b); });
				render();
			});
		});
		$$('.vf-qty', box).forEach(function (b) {
			b.addEventListener('click', function () { qty = Math.min(20, Math.max(1, qty + +b.dataset.d)); render(); });
		});
		$('.vf-calc-next', box).addEventListener('click', function () { go(step === 0 ? 1 : 0); });
		$('.vf-calc-back', box).addEventListener('click', function () { go(0); });
		go(0);
	}

	// Builder app on its own (not inside a sticky-steps section): play the 4 steps every 3 s.
	function builderApp(app) {
		if (app.closest('.vf-sticky-steps')) return;
		var host = app.parentNode, s = 0;
		host.dataset.step = 0;
		onVisible(app, function () { setInterval(function () { s = (s + 1) % 4; host.dataset.step = s; }, 3000); });
	}

	var demos = { 'hero-form': heroForm, conditional: conditional, calc: calc, 'builder-app': builderApp };
	function initDemos(ctx) {
		$$('[data-vf]', ctx).forEach(function (el) {
			var fn = demos[el.dataset.vf];
			if (fn && !el.dataset.vfOn) { el.dataset.vfOn = 1; fn(el); }
		});
	}

	/* 6. Blog TOC: the heading that crossed into the top band is "current". ---- */
	function initToc() {
		var links = $$('.vf-toc-nav .vf-toc-link');
		if (!links.length || !('IntersectionObserver' in window)) return;
		var set = function (id) { $$('.vf-toc-link').forEach(function (a) { var on = a.getAttribute('href') === '#' + id; a.classList.toggle('is-current', on); if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); }); };
		var io = new IntersectionObserver(function (entries) {
			var hit = entries.filter(function (e) { return e.isIntersecting; }).sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top; })[0];
			if (hit) set(hit.target.id);
		}, { rootMargin: '-100px 0px -65% 0px' });
		links.forEach(function (a) { var h = doc.getElementById(a.getAttribute('href').slice(1)); if (h) io.observe(h); });
		set(links[0].getAttribute('href').slice(1));
	}

	function init(ctx) {
		initTabs(ctx);
		initAccordion(ctx);
		initCopy(ctx);
		initDemos(ctx);
	}
	window.VF_SITE_INIT = init;

	var start = function () { initNav(); init(doc); initToc(); };
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
})();

;
/* vendor/lenis.min.js */
var t="1.3.19";function e(t,e,i){return Math.max(t,Math.min(e,i))}var i=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(t){if(!this.isRunning)return;let i=!1;if(this.duration&&this.easing){this.currentTime+=t;const s=e(0,this.currentTime/this.duration,1);i=s>=1;const o=i?1:this.easing(s);this.value=this.from+(this.to-this.from)*o}else this.lerp?(this.value=function(t,e,i,s){return function(t,e,i){return(1-i)*t+i*e}(t,e,1-Math.exp(-i*s))}(this.value,this.to,60*this.lerp,t),Math.round(this.value)===this.to&&(this.value=this.to,i=!0)):(this.value=this.to,i=!0);i&&this.stop(),this.onUpdate?.(this.value,i)}stop(){this.isRunning=!1}fromTo(t,e,{lerp:i,duration:s,easing:o,onStart:n,onUpdate:r}){this.from=this.value=t,this.to=e,this.lerp=i,this.duration=s,this.easing=o,this.currentTime=0,this.isRunning=!0,n?.(),this.onUpdate=r}};var s=class{constructor(t,e,{autoResize:i=!0,debounce:s=250}={}){this.wrapper=t,this.content=e,i&&(this.debouncedResize=function(t,e){let i;return function(...s){clearTimeout(i),i=setTimeout(()=>{i=void 0,t.apply(this,s)},e)}}(this.resize,s),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},o=class{events={};emit(t,...e){const i=this.events[t]||[];for(let t=0,s=i.length;t<s;t++)i[t]?.(...e)}on(t,e){return this.events[t]?this.events[t].push(e):this.events[t]=[e],()=>{this.events[t]=this.events[t]?.filter(t=>e!==t)}}off(t,e){this.events[t]=this.events[t]?.filter(t=>e!==t)}destroy(){this.events={}}},n=100/6,r={passive:!1};function l(t,e){return 1===t?n:2===t?e:1}var h=class{constructor(t,e={wheelMultiplier:1,touchMultiplier:1}){this.element=t,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,r),this.element.addEventListener("touchstart",this.onTouchStart,r),this.element.addEventListener("touchmove",this.onTouchMove,r),this.element.addEventListener("touchend",this.onTouchEnd,r)}touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new o;on(t,e){return this.emitter.on(t,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,r),this.element.removeEventListener("touchstart",this.onTouchStart,r),this.element.removeEventListener("touchmove",this.onTouchMove,r),this.element.removeEventListener("touchend",this.onTouchEnd,r)}onTouchStart=t=>{const{clientX:e,clientY:i}=t.targetTouches?t.targetTouches[0]:t;this.touchStart.x=e,this.touchStart.y=i,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:t})};onTouchMove=t=>{const{clientX:e,clientY:i}=t.targetTouches?t.targetTouches[0]:t,s=-(e-this.touchStart.x)*this.options.touchMultiplier,o=-(i-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=i,this.lastDelta={x:s,y:o},this.emitter.emit("scroll",{deltaX:s,deltaY:o,event:t})};onTouchEnd=t=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:t})};onWheel=t=>{let{deltaX:e,deltaY:i,deltaMode:s}=t;e*=l(s,this.window.width),i*=l(s,this.window.height),e*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:i,event:t})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},a=t=>Math.min(1,1.001-2**(-10*t)),Lenis=class{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;isTouching;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new i;emitter=new o;dimensions;virtualScroll;constructor({wrapper:e=window,content:i=document.documentElement,eventsTarget:o=e,smoothWheel:n=!0,syncTouch:r=!1,syncTouchLerp:l=.075,touchInertiaExponent:c=1.7,duration:p,easing:d,lerp:u=.1,infinite:m=!1,orientation:v="vertical",gestureOrientation:w=("horizontal"===v?"both":"vertical"),touchMultiplier:g=1,wheelMultiplier:S=1,autoResize:f=!0,prevent:y,virtualScroll:E,overscroll:T=!0,autoRaf:z=!1,anchors:b=!1,autoToggle:L=!1,allowNestedScroll:N=!1,__experimental__naiveDimensions:R=!1,naiveDimensions:M=R,stopInertiaOnNavigate:_=!1}={}){window.lenisVersion=t,window.lenis||(window.lenis={}),window.lenis.version=t,"horizontal"===v&&(window.lenis.horizontal=!0),!0===r&&(window.lenis.touch=!0),e&&e!==document.documentElement||(e=window),"number"==typeof p&&"function"!=typeof d?d=a:"function"==typeof d&&"number"!=typeof p&&(p=1),this.options={wrapper:e,content:i,eventsTarget:o,smoothWheel:n,syncTouch:r,syncTouchLerp:l,touchInertiaExponent:c,duration:p,easing:d,lerp:u,infinite:m,gestureOrientation:w,orientation:v,touchMultiplier:g,wheelMultiplier:S,autoResize:f,prevent:y,virtualScroll:E,overscroll:T,autoRaf:z,anchors:b,autoToggle:L,allowNestedScroll:N,naiveDimensions:M,stopInertiaOnNavigate:_},this.dimensions=new s(e,i,{autoResize:f}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new h(o,{touchMultiplier:g,wheelMultiplier:S}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}onScrollEnd=t=>{t instanceof CustomEvent||"smooth"!==this.isScrolling&&!1!==this.isScrolling||t.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){const t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=t=>{t.propertyName.includes("overflow")&&this.checkOverflow()};setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}onClick=t=>{const e=t.composedPath().filter(t=>t instanceof HTMLAnchorElement&&t.href).map(t=>new URL(t.href)),i=new URL(window.location.href);if(this.options.anchors){const t=e.find(t=>i.host===t.host&&i.pathname===t.pathname&&t.hash);if(t){const e="object"==typeof this.options.anchors&&this.options.anchors?this.options.anchors:void 0,i=`#${t.hash.split("#")[1]}`;return void this.scrollTo(i,e)}}if(this.options.stopInertiaOnNavigate){if(e.some(t=>i.host===t.host&&i.pathname!==t.pathname))return void this.reset()}};onPointerDown=t=>{1===t.button&&this.reset()};onVirtualScroll=t=>{if("function"==typeof this.options.virtualScroll&&!1===this.options.virtualScroll(t))return;const{deltaX:e,deltaY:i,event:s}=t;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:i,event:s}),s.ctrlKey)return;if(s.lenisStopPropagation)return;const o=s.type.includes("touch"),n=s.type.includes("wheel");this.isTouching="touchstart"===s.type||"touchmove"===s.type;const r=0===e&&0===i;if(this.options.syncTouch&&o&&"touchstart"===s.type&&r&&!this.isStopped&&!this.isLocked)return void this.reset();const l="vertical"===this.options.gestureOrientation&&0===i||"horizontal"===this.options.gestureOrientation&&0===e;if(r||l)return;let h=s.composedPath();h=h.slice(0,h.indexOf(this.rootElement));const a=this.options.prevent,c=Math.abs(e)>=Math.abs(i)?"horizontal":"vertical";if(h.find(t=>t instanceof HTMLElement&&("function"==typeof a&&a?.(t)||t.hasAttribute?.("data-lenis-prevent")||"vertical"===c&&t.hasAttribute?.("data-lenis-prevent-vertical")||"horizontal"===c&&t.hasAttribute?.("data-lenis-prevent-horizontal")||o&&t.hasAttribute?.("data-lenis-prevent-touch")||n&&t.hasAttribute?.("data-lenis-prevent-wheel")||this.options.allowNestedScroll&&this.hasNestedScroll(t,{deltaX:e,deltaY:i}))))return;if(this.isStopped||this.isLocked)return void(s.cancelable&&s.preventDefault());if(!(this.options.syncTouch&&o||this.options.smoothWheel&&n))return this.isScrolling="native",this.animate.stop(),void(s.lenisStopPropagation=!0);let p=i;"both"===this.options.gestureOrientation?p=Math.abs(i)>Math.abs(e)?i:e:"horizontal"===this.options.gestureOrientation&&(p=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||0===this.animatedScroll&&i>0||this.animatedScroll===this.limit&&i<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();const d=o&&this.options.syncTouch,u=o&&"touchend"===s.type;u&&(p=Math.sign(this.velocity)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+p,{programmatic:!1,...d?{lerp:u?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(null!==this._resetVelocityTimeout&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent)this._preventNextNativeScrollEvent=!1;else if(!1===this.isScrolling||"native"===this.isScrolling){const t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),0!==this.velocity&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}};reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.options.autoToggle?this.rootElement.style.removeProperty("overflow"):this.internalStart())}internalStart(){this.isStopped&&(this.reset(),this.isStopped=!1,this.emit())}stop(){this.isStopped||(this.options.autoToggle?this.rootElement.style.setProperty("overflow","clip"):this.internalStop())}internalStop(){this.isStopped||(this.reset(),this.isStopped=!0,this.emit())}raf=t=>{const e=t-(this.time||t);this.time=t,this.animate.advance(.001*e),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))};scrollTo(t,{offset:i=0,immediate:s=!1,lock:o=!1,programmatic:n=!0,lerp:r=(n?this.options.lerp:void 0),duration:l=(n?this.options.duration:void 0),easing:h=(n?this.options.easing:void 0),onStart:c,onComplete:p,force:d=!1,userData:u}={}){if((this.isStopped||this.isLocked)&&!d)return;let m=t,v=i;if("string"==typeof m&&["top","left","start","#"].includes(m))m=0;else if("string"==typeof m&&["bottom","right","end"].includes(m))m=this.limit;else{let t=null;if("string"==typeof m?(t=document.querySelector(m),t||("#top"===m?m=0:console.warn("Lenis: Target not found",m))):m instanceof HTMLElement&&m?.nodeType&&(t=m),t){if(this.options.wrapper!==window){const t=this.rootElement.getBoundingClientRect();v-=this.isHorizontal?t.left:t.top}const e=t.getBoundingClientRect();m=(this.isHorizontal?e.left:e.top)+this.animatedScroll}}if("number"==typeof m){if(m+=v,m=Math.round(m),this.options.infinite){if(n){this.targetScroll=this.animatedScroll=this.scroll;const t=m-this.animatedScroll;t>this.limit/2?m-=this.limit:t<-this.limit/2&&(m+=this.limit)}}else m=e(0,m,this.limit);if(m===this.targetScroll)return c?.(this),void p?.(this);if(this.userData=u??{},s)return this.animatedScroll=this.targetScroll=m,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),p?.(this),this.userData={},void requestAnimationFrame(()=>{this.dispatchScrollendEvent()});n||(this.targetScroll=m),"number"==typeof l&&"function"!=typeof h?h=a:"function"==typeof h&&"number"!=typeof l&&(l=1),this.animate.fromTo(this.animatedScroll,m,{duration:l,easing:h,lerp:r,onStart:()=>{o&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(t,e)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=t-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=t,this.setScroll(this.scroll),n&&(this.targetScroll=t),e||this.emit(),e&&(this.reset(),this.emit(),p?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}hasNestedScroll(t,{deltaX:e,deltaY:i}){const s=Date.now();t._lenis||(t._lenis={});const o=t._lenis;let n,r,l,h,a,c,p,d,u,m;if(s-(o.time??0)>2e3){o.time=Date.now();const e=window.getComputedStyle(t);if(o.computedStyle=e,n=["auto","overlay","scroll"].includes(e.overflowX),r=["auto","overlay","scroll"].includes(e.overflowY),a=["auto"].includes(e.overscrollBehaviorX),c=["auto"].includes(e.overscrollBehaviorY),o.hasOverflowX=n,o.hasOverflowY=r,!n&&!r)return!1;p=t.scrollWidth,d=t.scrollHeight,u=t.clientWidth,m=t.clientHeight,l=p>u,h=d>m,o.isScrollableX=l,o.isScrollableY=h,o.scrollWidth=p,o.scrollHeight=d,o.clientWidth=u,o.clientHeight=m,o.hasOverscrollBehaviorX=a,o.hasOverscrollBehaviorY=c}else l=o.isScrollableX,h=o.isScrollableY,n=o.hasOverflowX,r=o.hasOverflowY,p=o.scrollWidth,d=o.scrollHeight,u=o.clientWidth,m=o.clientHeight,a=o.hasOverscrollBehaviorX,c=o.hasOverscrollBehaviorY;if(!(n&&l||r&&h))return!1;const v=Math.abs(e)>=Math.abs(i)?"horizontal":"vertical";let w,g,S,f,y,E;if("horizontal"===v)w=Math.round(t.scrollLeft),g=p-u,S=e,f=n,y=l,E=a;else{if("vertical"!==v)return!1;w=Math.round(t.scrollTop),g=d-m,S=i,f=r,y=h,E=c}if(!E&&(w>=g||w<=0))return!0;return(S>0?w<g:w>0)&&f&&y}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return"horizontal"===this.options.orientation}get actualScroll(){const t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?(t=this.animatedScroll,e=this.limit,(t%e+e)%e):this.animatedScroll;var t,e}get progress(){return 0===this.limit?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return"smooth"===this.isScrolling}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),"smooth"===this.isScrolling&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.rootElement.className=`${this.rootElement.className} ${this.className}`.trim()}cleanUpClassName(){this.rootElement.className=this.rootElement.className.replace(/lenis(-\w+)?/g,"").trim()}};globalThis.Lenis=Lenis,globalThis.Lenis.prototype=Lenis.prototype;
;