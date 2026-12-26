/* Blog page: the search box and category buttons filter the Kadence Posts cards. */
jQuery( function ( $ ) {
	$( '[data-bl]' ).each( function () {
		var $r = $( this ), $cards = $r.find( '.kit-posts .loop-entry' ), cat = 'All', $q = $( '[data-bl-q]' );
		if ( ! $cards.length ) { return; }
		function apply() {
			var s = $.trim( $q.val() || '' ).toLowerCase(), n = 0;
			$cards.each( function () {
				var $c = $( this ), tax = $c.find( '.entry-taxonomies' ).text().toLowerCase();
				var ok = ( 'All' === cat || tax.indexOf( String( cat ).toLowerCase() ) > -1 ) && ( ! s || $c.text().toLowerCase().indexOf( s ) > -1 );
				$c.closest( 'li' ).add( $c ).toggle( ok );
				if ( ok ) { n++; }
			} );
			$r.find( '[data-bl-n]' ).text( n );
			$r.find( '.fp-empty' ).prop( 'hidden', n > 0 );
		}
		$r.on( 'click', '[data-bc]', function () { if ( ! $( this ).is( 'a' ) ) { cat = $( this ).data( 'bc' ); apply(); } } );
		$q.on( 'input', apply );
		apply();
	} );
} );

/* Release notes page: the type buttons show only the versions with that kind of change. */
jQuery( function ( $ ) {
	$( '.rn-pills' ).on( 'click', 'button', function () {
		var t = $( this ).data( 't' );
		$( this ).addClass( 'on' ).siblings( 'button' ).removeClass( 'on' );
		$( '.rn-rel' ).each( function () {
			var types = String( $( this ).data( 'types' ) || '' ).split( ' ' );
			$( this ).toggle( 'all' === t || types.indexOf( t ) > -1 );
		} );
	} );
} );
