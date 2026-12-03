/**
 * Editor canvas: adds the icon sprite (assets/img/icons.svg), so graphics and icons that use <use href="#name">
 * show in the editor like on the site, and the page's body classes, so the site CSS written for them applies.
 */
( function () {
	var kit = window.KIT_CANVAS || {};
	/*
	 * Kadence's editor lays every Section out as a flex column, so small inline items (a label, a badge) stretch to
	 * the full width. On the site the Section is a normal block and they keep their size, placed by the text
	 * alignment. Here: inline items (display inline, inline-flex …) get that place back. Only the editor's view is
	 * changed (inline style on the editor's element), nothing is saved.
	 */
	var timer = 0;
	var inlineSelector = ( kit.inline || [] ).map( function ( c ) {
		return '.' + ( window.CSS && CSS.escape ? CSS.escape( c ) : c );
	} ).join( ',' );
	// A mega menu's panel classes on the editor's content area (inc/class-brand.php), as the panel holds them on the site.
	var rootClasses = kit.root || [];
	var placeRoot = function () {
		var root = rootClasses.length && document.querySelector( '.is-root-container' );
		if ( root ) {
			rootClasses.forEach( function ( c ) {
				if ( ! root.classList.contains( c ) ) {
					root.classList.add( c );
				}
			} );
		}
	};
	var placeInline = function () {
		placeRoot();
		var boxes = document.querySelectorAll( '.kadence-inner-column-inner' );
		for ( var i = 0; i < boxes.length; i++ ) {
			var box = boxes[ i ];
			var cs = getComputedStyle( box );
			if ( 'flex' !== cs.display || 0 !== cs.flexDirection.indexOf( 'column' ) ) {
				continue;
			}
			var ta = cs.textAlign;
			var self = 'center' === ta ? 'center' : ( 'right' === ta || 'end' === ta ? 'flex-end' : 'flex-start' );
			for ( var j = 0; j < box.children.length; j++ ) {
				var child = box.children[ j ];
				// One of the classes the site CSS makes inline-level (a flex child always reads as a block here).
				if ( inlineSelector && child.matches( inlineSelector ) ) {
					if ( child.style.alignSelf !== self ) {
						child.style.alignSelf = self;
					}
				}
			}
		}
	};
	var inlineItems = function () {
		if ( document.body.kitInline ) {
			return;
		}
		document.body.kitInline = true;
		placeInline();
		new MutationObserver( function () {
			clearTimeout( timer );
			timer = setTimeout( placeInline, 200 );
		} ).observe( document.body, { childList: true, subtree: true } );
	};
	var add = function () {
		// WordPress injects this into the canvas before its <body> exists: try again until it does.
		if ( ! document.body ) {
			setTimeout( add, 30 );
			return;
		}
		// The page's body classes (pg-home …), as on the site (inc/class-brand.php). The editor may set the body's class
		// again when it re-renders, so they are put back when that happens.
		var classes = kit.body || [];
		var keep = function () {
			classes.forEach( function ( c ) {
				if ( ! document.body.classList.contains( c ) ) {
					document.body.classList.add( c );
				}
			} );
		};
		if ( classes.length && ! document.body.kitKept ) {
			document.body.kitKept = true;
			keep();
			new MutationObserver( keep ).observe( document.body, { attributes: true, attributeFilter: [ 'class' ] } );
		}
		inlineItems();
		if ( ! kit.sprite || document.getElementById( 'kit-sprite' ) ) {
			return;
		}
		var box = document.createElement( 'div' );
		box.id = 'kit-sprite';
		box.style.display = 'none';
		box.innerHTML = kit.sprite;
		document.body.insertBefore( box, document.body.firstChild );
	};
	if ( document.readyState === 'loading' ) {
		document.addEventListener( 'DOMContentLoaded', add );
	} else {
		add();
	}
} )();
