/**
 * BetterDocs: the documentation pages' script, for every brand. Loaded by betterdocs.php.
 *
 * A brand whose header floats over the page (Astra's #masthead fixed, as on The Grey Parrots and MultiVendorX) would
 * cover the top of the docs: its height becomes --bd-top, which betterdocs.css uses for the page's top space, the
 * sticky sidebar and table of contents, and the headings' scroll position. A header in the page flow gives 0. A floating
 * bar inside an empty #masthead (VuloMail) counts as the header.
 */
( function () {
	'use strict';

	var root = document.documentElement;
	var header = document.getElementById( 'masthead' ) || document.getElementById( 'ast-desktop-header' );
	if ( ! header || ! document.querySelector( '.betterdocs-wrapper' ) ) {
		return;
	}

	function update() {
		var el = header;
		var style = window.getComputedStyle( el );
		var floats = style.position === 'fixed' || style.position === 'absolute';
		// A floating bar (a pill header) inside an empty or not floating #masthead: the bar is the header.
		var bar = document.getElementById( 'ast-desktop-header' );
		if ( bar && ( ! floats || header.getBoundingClientRect().height < 10 ) && 'fixed' === window.getComputedStyle( bar ).position ) {
			el = bar;
			floats = true;
		}
		var bottom = floats ? Math.max( 0, Math.round( el.getBoundingClientRect().bottom ) ) : 0;
		root.style.setProperty( '--bd-top', bottom + 'px' );
	}

	update();
	window.addEventListener( 'resize', update );
	window.addEventListener( 'load', update );
} )();

/*
 * A category icon whose image does not load (an address from an old domain, a deleted file, an SVG the server does
 * not serve): a folder icon in the brand colour instead of the browser's broken-image box, on every brand.
 */
( function () {
	'use strict';

	var FOLDER = '<svg class="betterdocs-folder-icon" viewBox="0 0 24 24" aria-hidden="true" style="fill:none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h4.4l2 2.2h8.6A1.5 1.5 0 0 1 21 9.7v8.8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/></svg>';

	function replace( img ) {
		if ( ! img.parentNode ) {
			return;
		}
		var box = document.createElement( 'span' );
		box.innerHTML = FOLDER;
		img.parentNode.replaceChild( box.firstChild, img );
	}

	function check() {
		var imgs = document.querySelectorAll( '.betterdocs-wrapper .betterdocs-category-icon img, .betterdocs-category-grid-wrapper .betterdocs-category-icon img' );
		for ( var i = 0; i < imgs.length; i++ ) {
			var img = imgs[ i ];
			if ( ! img.getAttribute( 'src' ) || ( img.complete && 0 === img.naturalWidth ) ) {
				replace( img );
			} else if ( ! img.complete ) {
				img.addEventListener( 'error', replace.bind( null, img ), { once: true } );
			}
		}
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', check );
	} else {
		check();
	}
} )();

/*
 * Doc header: the category above the title, as a small link (the breadcrumb is hidden). Taken from the breadcrumb, which
 * lists Home / Docs / category / doc.
 */
( function () {
	'use strict';

	var header = document.querySelector( '.betterdocs-single-wrapper .betterdocs-entry-header' );
	if ( ! header || header.querySelector( '.betterdocs-hero-eyebrow' ) ) {
		return;
	}
	var links = document.querySelectorAll( '.betterdocs-breadcrumb .bread-link' );
	var cat = links.length > 1 ? links[ links.length - 1 ] : null;
	if ( ! cat || ! cat.textContent.trim() ) {
		return;
	}
	var eyebrow = document.createElement( 'a' );
	eyebrow.className = 'betterdocs-hero-eyebrow';
	eyebrow.href = cat.href;
	eyebrow.textContent = cat.textContent.trim();
	header.insertBefore( eyebrow, header.firstChild );
} )();

/*
 * Doc page: the table of contents is called "On this page" (as in a blog post), and the doc list scrolls to the doc being read, so
 * a long list never hides where you are.
 */
( function () {
	'use strict';

	function run() {
		var titles = document.querySelectorAll( '.betterdocs-single-wrapper .betterdocs-toc .toc-title' );
		for ( var i = 0; i < titles.length; i++ ) {
			titles[ i ].textContent = 'On this page';
		}
		var box = document.querySelector( '.betterdocs-single-wrapper .betterdocs-sidebar .betterdocs-sidebar-content' );
		var current = box && box.querySelector( '.betterdocs-articles-list a.active' );
		if ( box && current ) {
			var top = current.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
			box.scrollTop = Math.max( 0, top - box.clientHeight / 2 );
		}
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', run );
	} else {
		run();
	}
} )();
