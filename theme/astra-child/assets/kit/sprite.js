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
	/*
	 * A button with the site's class (.btn .btn-ghost …): in the editor Kadence puts that class on the block's wrapper
	 * and on its inner button. The wrapper shows the site's button; kit-btn-styled lets editor.css make the inner one
	 * plain (no second box, no Kadence default fill). Buttons without a class keep their Kadence look.
	 */
	var own = /^(kb-|kt-|wp-block|block-editor|is-|has-|wp-elements-|kit-|aos-|kadence-|inner-column)/;
	var markButtons = function () {
		var list = document.querySelectorAll( '.wp-block-kadence-singlebtn:not(.kit-btn-styled)' );
		for ( var i = 0; i < list.length; i++ ) {
			for ( var k = 0; k < list[ i ].classList.length; k++ ) {
				if ( ! own.test( list[ i ].classList[ k ] ) ) {
					list[ i ].classList.add( 'kit-btn-styled' );
					break;
				}
			}
		}
	};
	/*
	 * In a grid or flex box the editor's wrapper around a block is the item, not the block. The site CSS places the
	 * block (a heading across the grid: grid-column 1 / -1 …), so its placement is copied to the wrapper.
	 */
	var PLACE = [ 'gridColumnStart', 'gridColumnEnd', 'gridRowStart', 'gridRowEnd', 'order', 'flexGrow', 'flexShrink', 'flexBasis', 'alignSelf', 'justifySelf' ];
	var DEFAULT = { gridColumnStart: 'auto', gridColumnEnd: 'auto', gridRowStart: 'auto', gridRowEnd: 'auto', order: '0', flexGrow: '0', flexShrink: '1', flexBasis: 'auto', alignSelf: 'auto', justifySelf: 'auto' };
	var placeItems = function () {
		var list = document.querySelectorAll( '.block-editor-block-list__layout > .block-editor-block-list__block' );
		for ( var i = 0; i < list.length; i++ ) {
			var wrap = list[ i ];
			var block = wrap.firstElementChild;
			while ( block && 'STYLE' === block.tagName ) {
				block = block.nextElementSibling;
			}
			var parent = wrap.parentElement;
			if ( ! block || ! parent ) {
				continue;
			}
			var pd = getComputedStyle( parent ).display;
			if ( -1 === pd.indexOf( 'grid' ) && -1 === pd.indexOf( 'flex' ) ) {
				continue;
			}
			var bs = getComputedStyle( block );
			PLACE.forEach( function ( prop ) {
				var v = bs[ prop ];
				if ( v && v !== DEFAULT[ prop ] && wrap.style[ prop ] !== v ) {
					wrap.style[ prop ] = v;
				}
			} );
		}
	};
	var placeInline = function () {
		placeRoot();
		markButtons();
		placeItems();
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
