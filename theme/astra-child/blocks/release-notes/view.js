/** Release Notes block: the type filter. */
( function () {
	document.querySelectorAll( '.acr' ).forEach( function ( root ) {
		var buttons = root.querySelectorAll( '.acr-filter button' );
		buttons.forEach( function ( btn ) {
			btn.addEventListener( 'click', function () {
				var t = btn.getAttribute( 'data-t' );
				buttons.forEach( function ( b ) {
					b.classList.toggle( 'on', b === btn );
					b.setAttribute( 'aria-pressed', b === btn ? 'true' : 'false' );
				} );
				root.querySelectorAll( '.acr-rel' ).forEach( function ( rel ) {
					var any = false;
					rel.querySelectorAll( 'li' ).forEach( function ( li ) {
						var show = t === 'all' || li.getAttribute( 'data-t' ) === t;
						li.hidden = ! show;
						any = any || show;
					} );
					rel.hidden = ! any;
				} );
			} );
		} );
	} );
} )();
