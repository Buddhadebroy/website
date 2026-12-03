/**
 * The site's jQuery code and the Kadence markup: Kadence puts wrappers between an element and its children
 * (.kt-inside-inner-col, the button group, the button text). .parent() and .children() skip them, so code
 * written for the original HTML ($(this).parent().toggleClass('open') …) still finds the right element.
 */
( function ( $ ) {
	if ( ! $ ) {
		return;
	}
	var wrapper = function ( el ) {
		return !! el && 1 === el.nodeType && ( el.classList.contains( 'kt-inside-inner-col' ) || el.classList.contains( 'kt-row-column-wrap' ) || el.classList.contains( 'kit-row-col' ) || el.classList.contains( 'kt-svg-icon-list' ) || el.classList.contains( 'kit-btns' ) || el.classList.contains( 'kt-btn-inner-text' ) );
	};
	$.fn.parent = function ( selector ) {
		var out = [];
		this.each( function () {
			var p = this.parentNode;
			while ( wrapper( p ) ) {
				p = p.parentNode;
			}
			if ( p && out.indexOf( p ) < 0 ) {
				out.push( p );
			}
		} );
		var r = this.pushStack( out );
		return selector ? r.filter( selector ) : r;
	};
	$.fn.children = function ( selector ) {
		var out = [];
		var add = function ( el ) {
			for ( var c = el.firstElementChild; c; c = c.nextElementSibling ) {
				if ( wrapper( c ) ) {
					add( c );
				} else {
					out.push( c );
				}
			}
		};
		this.each( function () {
			add( this );
		} );
		var r = this.pushStack( out );
		return selector ? r.filter( selector ) : r;
	};
} )( window.jQuery );
