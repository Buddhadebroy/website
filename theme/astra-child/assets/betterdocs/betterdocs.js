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

	// How far an animation holds the header away from its place right now (VuloForm's header slides in when the page opens).
	function moved( el ) {
		var y = 0;
		for ( var node = el; node && node !== document.body; node = node.parentElement ) {
			if ( node.getAnimations && node.getAnimations().length ) {
				var transform = window.getComputedStyle( node ).transform;
				y += transform && 'none' !== transform ? new DOMMatrix( transform ).m42 : 0;
			}
		}
		return y;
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
		var bottom = floats ? Math.max( 0, Math.round( el.getBoundingClientRect().bottom - moved( el ) ) ) : 0;
		root.style.setProperty( '--bd-top', bottom + 'px' );
		// How much of that header lies over the docs: 0 when the page already leaves room for it.
		var docs = document.querySelector( '.betterdocs-wrapper' ).getBoundingClientRect().top + window.scrollY;
		root.style.setProperty( '--bd-pad', Math.max( 0, Math.round( bottom - docs ) ) + 'px' );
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

/*
 * Doc and category page: the left column stops below a header that stays on screen, and on phones a tap closes the panel
 * with the docs.
 */
( () => {
	if ( ! document.querySelector( '.single-docs .betterdocs-single-wrapper, .betterdocs-wrapper.bd-cat' ) ) {
		return;
	}

	// Phones: "View Categories" opens a panel that BetterDocs only closes with the Escape key. A tap outside it does the same.
	document.addEventListener( 'click', ( e ) => {
		if ( e.target.classList && e.target.classList.contains( 'betterdocs-mobile-sidebar-wrapper' ) ) {
			document.dispatchEvent( new KeyboardEvent( 'keydown', { key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true } ) );
			document.dispatchEvent( new KeyboardEvent( 'keyup', { key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true } ) );
		}
	} );

	// --bd-stick: the bottom edge of a header that stays on screen while scrolling (fixed or sticky), so "On this page" stops below it.
	const mast = document.getElementById( 'masthead' );
	const bars = mast ? [ mast, ...mast.querySelectorAll( '#ast-desktop-header, #ast-mobile-header, .main-header-bar-wrap, .main-header-bar' ) ] : [];
	const stick = () => {
		if ( window.scrollY < 200 ) {
			return;
		}
		const bottom = bars.reduce( ( most, el ) => {
			const r = el.getBoundingClientRect();
			return /fixed|sticky/.test( getComputedStyle( el ).position ) && r.height && r.top < 60 ? Math.max( most, r.bottom ) : most;
		}, 0 );
		document.documentElement.style.setProperty( '--bd-stick', `${ Math.round( bottom ) }px` );
	};
	let waiting = false;
	window.addEventListener( 'scroll', () => {
		if ( ! waiting ) {
			waiting = true;
			requestAnimationFrame( () => {
				waiting = false;
				stick();
			} );
		}
	}, { passive: true } );
	window.addEventListener( 'resize', stick );
	stick();
} )();

/*
 * Doc page: the hero says when the doc was updated (BetterDocs prints it after the text, where it is hidden), the line on top
 * of "On this page" shows how far the doc is read, the section being read is marked in it (.bd-now: BetterDocs marks it in
 * some of its layouts only).
 */
( () => {
	const wrap = document.querySelector( '.single-docs .betterdocs-single-wrapper' );
	if ( ! wrap ) {
		return;
	}

	const text = wrap.querySelector( '.betterdocs-entry-content' );
	const meta = wrap.querySelector( '.betterdocs-doc-meta-start' );
	const date = wrap.querySelector( '.update-date' );
	if ( meta && date && date.textContent.trim() ) {
		const updated = document.createElement( 'span' );
		updated.className = 'bd-doc-updated';
		updated.textContent = date.textContent.trim();
		meta.prepend( updated );
	}
	// The reading time, also on a site where BetterDocs' own is switched off (200 words a minute, the nearest minute).
	if ( meta && text && ! wrap.querySelector( '.reading-time' ) ) {
		const words = ( text.textContent.match( /\S+/g ) || [] ).length;
		const time = document.createElement( 'span' );
		time.className = 'reading-time';
		time.textContent = `${ Math.max( 1, Math.round( words / 200 ) ) } min read`;
		meta.append( time );
	}

	const toc = wrap.querySelector( '.betterdocs-sidebar :is(.sticky-toc-container, .layout3-toc-container)' );
	// A layout with a sidebar on each side: the table of contents goes to the left one, above the list of docs.
	const left = wrap.querySelector( '.betterdocs-full-sidebar-left' );
	if ( toc && left && ! left.contains( toc ) && window.matchMedia( '(min-width: 901px)' ).matches ) {
		left.append( toc );
	}
	const bar = document.createElement( 'div' );
	if ( toc && text ) {
		bar.className = 'bd-doc-progress';
		bar.setAttribute( 'aria-hidden', 'true' );
		bar.innerHTML = '<i></i>';
		toc.prepend( bar );
	}

	// The section being read: the last heading that has reached the top of the screen. The list is read each time, because
	// BetterDocs fills it after this script on some layouts.
	let now = null;
	const mark = () => {
		const line = ( parseInt( document.documentElement.style.getPropertyValue( '--bd-stick' ), 10 ) || 0 ) + 80;
		let next = null;
		toc.querySelectorAll( '.toc-list a[href*="#"]' ).forEach( ( a ) => {
			const heading = document.getElementById( a.getAttribute( 'href' ).split( '#' ).pop() );
			if ( heading && heading.getClientRects().length && heading.getBoundingClientRect().top <= line ) {
				next = a;
			}
		} );
		if ( next === now ) {
			return;
		}
		if ( now ) {
			now.classList.remove( 'bd-now' );
			now.removeAttribute( 'aria-current' );
		}
		now = next;
		if ( ! now ) {
			return;
		}
		now.classList.add( 'bd-now' );
		now.setAttribute( 'aria-current', 'location' );
		// A long list: the column scrolls along, so the marked section stays in view.
		const side = toc.closest( '.betterdocs-sidebar' );
		const box = side.getBoundingClientRect();
		const row = now.getBoundingClientRect();
		if ( row.height && ( row.top < box.top + 40 || row.bottom > box.bottom - 40 ) ) {
			side.scrollTop += row.top - box.top - box.height / 2;
		}
	};

	let waiting = false;
	const update = () => {
		waiting = false;
		if ( ! toc || ! text ) {
			return;
		}
		mark();
		const r = text.getBoundingClientRect();
		const done = Math.min( 1, Math.max( 0, ( window.innerHeight - r.top ) / ( r.height || 1 ) ) );
		bar.firstChild.style.width = `${ ( done * 100 ).toFixed( 1 ) }%`;
	};
	const queue = () => {
		if ( ! waiting ) {
			waiting = true;
			requestAnimationFrame( update );
		}
	};
	window.addEventListener( 'scroll', queue, { passive: true } );
	window.addEventListener( 'resize', queue );
	update();
} )();
