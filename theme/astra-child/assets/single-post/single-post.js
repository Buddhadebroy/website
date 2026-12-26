/*
 * Blog posts of every brand (templates/single-post.php): the table of contents marks the section being read, the bar
 * shows how far the article is read, and on tablets and phones the table of contents starts closed.
 */
(() => {
	// A header that sits over the page (fixed or absolute, VuloMail's): its height as --sp-header, so the title and
	// the table of contents start below it.
	const sp = document.querySelector('.sp');
	const header = () => {
		const mh = document.getElementById('masthead');
		if (!sp || !mh) return;
		let h = 0;
		for (const el of [mh, ...mh.querySelectorAll('#ast-desktop-header, #ast-mobile-header, .main-header-bar-wrap, .ast-primary-header-bar')]) {
			const cs = getComputedStyle(el);
			const r = el.getBoundingClientRect();
			if ((cs.position === 'fixed' || cs.position === 'absolute') && r.height > 0 && r.top < 40 && cs.display !== 'none') h = Math.max(h, r.bottom + window.scrollY * (cs.position === 'absolute' ? 1 : 0));
		}
		// A transparent sticky header takes room in the flow and leaves a blank strip above the title: the page moves up under it.
		const ms = getComputedStyle(mh);
		const over = ms.position === 'sticky' && mh.offsetHeight > 0 && /, 0\)$/.test(ms.backgroundColor);
		if (over && !h) h = mh.getBoundingClientRect().height;
		sp.style.marginTop = over ? `-${Math.round(mh.getBoundingClientRect().height)}px` : '';
		sp.style.setProperty('--sp-header', `${Math.round(h)}px`);
	};
	header();
	window.addEventListener('resize', header);

	const toc = document.querySelector('.sp-toc');
	const article = document.querySelector('.sp-content');
	if (!toc || !article) return;

	const box = toc.querySelector('.sp-toc-box');
	if (box && window.matchMedia('(max-width: 1024px)').matches) box.open = false;

	// Each link with its heading (a link without one is left out, so the others keep their own heading).
	const head = (a) => {
		const id = a.hash.slice(1);
		try {
			return document.getElementById(id) || document.getElementById(decodeURIComponent(id));
		} catch {
			return null; // an id with a lone "%"
		}
	};
	const links = [...toc.querySelectorAll('a[href^="#"]')].filter(head);
	const heads = links.map(head);
	const bar = toc.querySelector('.sp-progress i');

	// Phones: close the list after a heading is chosen.
	links.forEach((a) => a.addEventListener('click', () => {
		if (box && window.matchMedia('(max-width: 1024px)').matches) box.open = false;
	}));

	// A list taller than the screen scrolls inside the sticky box: it follows the page, so the active heading stays in
	// view (the box's own scroll, never the window's).
	let shown = null;
	const follow = (a) => {
		if (!a || a === shown || toc.scrollHeight <= toc.clientHeight + 1) return;
		shown = a;
		const t = toc.getBoundingClientRect();
		const r = a.getBoundingClientRect();
		const y = toc.scrollTop + (r.top - t.top) - (toc.clientHeight - r.height) / 2;
		toc.scrollTo({ top: Math.max(0, y), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
	};

	let ticking = false;
	const update = () => {
		ticking = false;
		const top = parseFloat(getComputedStyle(document.querySelector('.sp')).getPropertyValue('--sp-top')) || 110;
		let current = -1;
		heads.forEach((h, i) => {
			if (h.getBoundingClientRect().top - top - 16 <= 0) current = i;
		});
		links.forEach((a, i) => {
			a.classList.toggle('is-active', i === current);
			if (i === current) a.setAttribute('aria-current', 'location');
			else a.removeAttribute('aria-current');
		});
		follow(links[current]);
		if (bar) {
			const r = article.getBoundingClientRect();
			const done = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (r.height || 1)));
			bar.style.width = `${(done * 100).toFixed(1)}%`;
		}
	};
	const onScroll = () => {
		if (!ticking) {
			ticking = true;
			requestAnimationFrame(update);
		}
	};
	window.addEventListener('scroll', onScroll, { passive: true });
	window.addEventListener('resize', onScroll);
	update();
})();
