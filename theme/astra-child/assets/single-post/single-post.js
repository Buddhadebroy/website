/*
 * Blog posts of every brand (templates/single-post.php): the table of contents marks the section being read, the bar
 * shows how far the article is read, and on tablets and phones the table of contents starts closed.
 */
(() => {
	const toc = document.querySelector('.sp-toc');
	const article = document.querySelector('.sp-content');
	if (!toc || !article) return;

	const box = toc.querySelector('.sp-toc-box');
	if (box && window.matchMedia('(max-width: 1024px)').matches) box.open = false;

	const links = [...toc.querySelectorAll('a[href^="#"]')];
	const heads = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter(Boolean);
	const bar = toc.querySelector('.sp-progress i');

	// Phones: close the list after a heading is chosen.
	links.forEach((a) => a.addEventListener('click', () => {
		if (box && window.matchMedia('(max-width: 1024px)').matches) box.open = false;
	}));

	let ticking = false;
	const update = () => {
		ticking = false;
		const top = parseFloat(getComputedStyle(document.querySelector('.sp')).getPropertyValue('--sp-top')) || 110;
		let current = -1;
		heads.forEach((h, i) => {
			if (h.getBoundingClientRect().top - top - 16 <= 0) current = i;
		});
		links.forEach((a, i) => a.classList.toggle('is-active', i === current));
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
