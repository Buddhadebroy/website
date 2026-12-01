/**
 * Editor canvas: adds the icon sprite (assets/img/icons.svg), so graphics and icons that use <use href="#name">
 * show in the editor like on the site, and the page's body classes, so the site CSS written for them applies.
 */
( function () {
	var add = function () {
		// WordPress injects this into the canvas before its <body> exists: try again until it does.
		if ( ! document.body ) {
			setTimeout( add, 30 );
			return;
		}
		// The page's body classes (pg-home …), as on the site (inc/assets.php). The editor may set the body's class
		// again when it re-renders, so they are put back when that happens.
		var classes = window.{{PREFIX}}_BODY || [];
		var keep = function () {
			classes.forEach( function ( c ) {
				if ( ! document.body.classList.contains( c ) ) {
					document.body.classList.add( c );
				}
			} );
		};
		if ( classes.length && ! document.body.{{prefix}}Kept ) {
			document.body.{{prefix}}Kept = true;
			keep();
			new MutationObserver( keep ).observe( document.body, { attributes: true, attributeFilter: [ 'class' ] } );
		}
		if ( ! window.{{PREFIX}}_SPRITE || document.getElementById( '{{prefix}}-sprite' ) ) {
			return;
		}
		var box = document.createElement( 'div' );
		box.id = '{{prefix}}-sprite';
		box.style.display = 'none';
		box.innerHTML = window.{{PREFIX}}_SPRITE;
		document.body.insertBefore( box, document.body.firstChild );
	};
	if ( document.readyState === 'loading' ) {
		document.addEventListener( 'DOMContentLoaded', add );
	} else {
		add();
	}
} )();
