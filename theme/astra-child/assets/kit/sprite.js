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
	// Changes are collected while measuring and made together at the end (measuring after each one is slow on big pages).
	var todo = [];
	var later = function ( el, prop, value ) {
		if ( el.style[ prop ] !== value ) {
			todo.push( [ el, prop, value ] );
		}
	};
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
			// A grid text block's inner wrapper spans its own grid (editor.css), not the parent's.
			var own = wrap.classList.contains( 'kit-grid-text' );
			PLACE.forEach( function ( prop ) {
				if ( own && 0 === prop.indexOf( 'grid' ) ) {
					return;
				}
				var v = bs[ prop ];
				if ( v && v !== DEFAULT[ prop ] && wrap.style[ prop ] !== v ) {
					later( wrap, prop, v );
				}
			} );
		}
	};
	/*
	 * WordPress gives every block wrapper position:relative with a stronger selector than the site's, so a block the
	 * site positions (a "Most popular" ribbon: position:absolute; top; right) falls into the flow. The site CSS's own
	 * position rules are applied to those wrappers again.
	 */
	var positioned = null;
	var sitePositions = function () {
		if ( positioned ) {
			return positioned;
		}
		positioned = [];
		var walk = function ( rules ) {
			for ( var i = 0; i < rules.length; i++ ) {
				var r = rules[ i ];
				if ( r.cssRules && ! r.selectorText ) {
					// @media / @supports: only when it applies now.
					if ( ! r.media || window.matchMedia( r.media.mediaText ).matches ) {
						walk( r.cssRules );
					}
				} else if ( r.style && r.selectorText && /^(absolute|fixed|sticky)$/.test( r.style.position ) ) {
					positioned.push( { sel: r.selectorText, pos: r.style.position } );
				}
			}
		};
		for ( var k = 0; k < document.styleSheets.length; k++ ) {
			var sheet = document.styleSheets[ k ];
			// The brand's files, and its style.css (printed inline, inc/setup.php).
			var own = sheet.ownerNode && 'astra-child-brand-canvas-inline-css' === sheet.ownerNode.id;
			if ( ! own && ( ! sheet.href || sheet.href.indexOf( '/brands/' ) === -1 ) ) {
				continue;
			}
			try {
				walk( sheet.cssRules );
			} catch ( e ) {}
		}
		return positioned;
	};
	var placePositioned = function () {
		var list = sitePositions();
		if ( ! list.length ) {
			return;
		}
		for ( var j = 0; j < list.length; j++ ) {
			var found = [];
			try {
				found = document.querySelectorAll( list[ j ].sel );
			} catch ( e ) {}
			for ( var i = 0; i < found.length; i++ ) {
				if ( found[ i ].classList.contains( 'block-editor-block-list__block' ) ) {
					later( found[ i ], 'position', list[ j ].pos );
				}
			}
		}
	};
	/*
	 * Icons inside text are images in the editor (rich text cannot hold an <svg>). They take the place and colour of
	 * the site's icon: the site rules for .i / svg also apply to img.kit-i, drawn as a mask in the text colour.
	 */
	var iconsDone = false;
	var iconRules = function () {
		var symbols = document.querySelectorAll( '#kit-sprite symbol' );
		if ( iconsDone || ! symbols.length ) {
			return;
		}
		var part = /svg\.i(?![\w-])|\.i(?![\w-])|(^|[\s>+~,(])svg(?=$|[\s>+~,:)])/g;
		var walk = function ( owner ) {
			for ( var i = owner.cssRules.length - 1; i >= 0; i-- ) {
				var r = owner.cssRules[ i ];
				if ( r.selectorText ) {
					if ( -1 !== r.selectorText.indexOf( 'kit-i[' ) || ! r.selectorText.match( part ) || ! r.style.cssText ) {
						continue;
					}
					var sel = r.selectorText.replace( part, function ( m, before ) {
						return ( before || '' ) + 'img.kit-i[data-i]';
					} );
					try {
						owner.insertRule( sel + '{' + r.style.cssText + '}', i + 1 );
					} catch ( e ) {}
				} else if ( r.cssRules && r.insertRule ) {
					walk( r );
				}
			}
		};
		for ( var k = 0; k < document.styleSheets.length; k++ ) {
			var sheet = document.styleSheets[ k ];
			if ( sheet.href && -1 !== sheet.href.indexOf( '/brands/' ) ) {
				try {
					walk( sheet );
					iconsDone = true;
				} catch ( e ) {}
			}
		}
		if ( ! iconsDone ) {
			return;
		}
		var blank = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'/%3E\")";
		var css = 'img.kit-i[data-i]{content:' + blank + ';background-color:currentColor;-webkit-mask:var(--kit-i) center/contain no-repeat;mask:var(--kit-i) center/contain no-repeat;}';
		for ( var s = 0; s < symbols.length; s++ ) {
			var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + ( symbols[ s ].getAttribute( 'viewBox' ) || '0 0 24 24' ) + '" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + symbols[ s ].innerHTML.replace( /currentColor/g, '#000' ) + '</svg>';
			css += 'img.kit-i[data-i="' + symbols[ s ].id + '"]{--kit-i:url("data:image/svg+xml,' + encodeURIComponent( svg ) + '")}';
		}
		var tag = document.createElement( 'style' );
		tag.textContent = css;
		document.head.appendChild( tag );
	};
	/*
	 * A text block with a site class: in the editor the class is on the wrapper and the Kadence settings are on the
	 * element inside it; on the site both are one element. A box side both of them draw is drawn once (inside, where
	 * the settings panel shows its changes).
	 */
	var textBoxes = function () {
		var list = document.querySelectorAll( '.wp-block-kadence-advancedheading.block-editor-block-list__block' );
		for ( var i = 0; i < list.length; i++ ) {
			var wrap = list[ i ];
			// A text the site lays out as a grid (cards in one text block): editor.css lets its inner wrappers span it.
			var grid = -1 !== getComputedStyle( wrap ).display.indexOf( 'grid' );
			if ( grid !== wrap.classList.contains( 'kit-grid-text' ) ) {
				wrap.classList.toggle( 'kit-grid-text', grid );
			}
			var inner = wrap.querySelector( ':scope > .kadence-advancedheading-text, :scope > [class*="kt-adv-heading"]' );
			if ( ! inner ) {
				continue;
			}
			var a = getComputedStyle( wrap );
			var b = getComputedStyle( inner );
			[ 'Top', 'Right', 'Bottom', 'Left' ].forEach( function ( side ) {
				[ 'padding' + side, 'margin' + side, 'border' + side + 'Width' ].forEach( function ( prop ) {
					if ( '0px' !== a[ prop ] && '0px' !== b[ prop ] && ( 0 !== prop.indexOf( 'margin' ) || a[ prop ] === b[ prop ] ) ) {
						later( wrap, prop, '0px' );
					}
				} );
			} );
		}
	};
	/* List items are boxes in the editor, not <li>: kit-li is the class the site's li rules also apply to. */
	var markItems = function () {
		var list = document.querySelectorAll( '.kit-list .wp-block-kadence-listitem:not(.kit-li)' );
		for ( var i = 0; i < list.length; i++ ) {
			list[ i ].classList.add( 'kit-li' );
		}
	};
	/*
	 * Some of Kadence's editor rules win over the site CSS, which they do not do on the site: no top margin on an Icon
	 * List, no maximum width or centring inside a Row or Section, full width for every block of a full-height column,
	 * a button's default fill (a plain link button, see editor.css). They stay, but the site CSS comes first.
	 */
	var KADENCE = /^\.block-editor-block-list__block\[data-type="?kadence\/iconlist"?\]$|^\.wp-block-kadence-rowlayout \.block-editor-block-list__layout \.block-editor-block-list__block$|^\.wp-block-kadence-rowlayout\.kt-row-valign-\w+\.kt-inner-column-height-full > \.innerblocks-wrap > \.wp-block-kadence-column > \.kadence-inner-column-inner[^,]* > \*$|^\.kt-button\.kb-btn-global-fill$/;
	var weakRules = function () {
		for ( var k = 0; k < document.styleSheets.length; k++ ) {
			var sheet = document.styleSheets[ k ];
			if ( ! sheet.href || ! /blocks-(iconlist|rowlayout|column|advancedbtn)/.test( sheet.href ) ) {
				continue;
			}
			try {
				for ( var i = 0; i < sheet.cssRules.length; i++ ) {
					var r = sheet.cssRules[ i ];
					if ( r.selectorText && 0 !== r.selectorText.indexOf( ':where(' ) && ( KADENCE.test( r.selectorText ) || ( -1 !== r.selectorText.indexOf( 'section-is-flex) > .wp-block' ) && ( r.style.maxWidth || r.style.marginLeft ) ) ) ) {
						r.selectorText = ':where(' + r.selectorText + ')';
					}
				}
			} catch ( e ) {}
		}
	};
	var placeInline = function () {
		weakRules();
		iconRules();
		markItems();
		placeRoot();
		markButtons();
		textBoxes();
		placeItems();
		placePositioned();
		var boxes = document.querySelectorAll( '.kadence-inner-column-inner' );
		for ( var i = 0; i < boxes.length; i++ ) {
			var box = boxes[ i ];
			var cs = getComputedStyle( box );
			if ( 'flex' !== cs.display || 0 !== cs.flexDirection.indexOf( 'column' ) ) {
				continue;
			}
			// The site's text columns (columns: 3) need a normal block, as on the site.
			if ( 'auto' !== cs.columnCount ) {
				later( box, 'display', 'block' );
				continue;
			}
			var ta = cs.textAlign;
			var self = 'center' === ta ? 'center' : ( 'right' === ta || 'end' === ta ? 'flex-end' : 'flex-start' );
			for ( var j = 0; j < box.children.length; j++ ) {
				var child = box.children[ j ];
				// One of the classes the site CSS makes inline-level (a flex child always reads as a block here).
				if ( inlineSelector && child.matches( inlineSelector ) ) {
					if ( child.style.alignSelf !== self ) {
						later( child, 'alignSelf', self );
					}
				}
			}
		}
		todo.forEach( function ( t ) {
			t[ 0 ].style[ t[ 1 ] ] = t[ 2 ];
		} );
		todo = [];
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
