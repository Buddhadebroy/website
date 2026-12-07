/* FAQ accordion for the Rank Math FAQ block (class kit-faq). Opening one question closes the others in its list. */
jQuery( function ( $ ) {
	$( '.kit-faq' ).each( function () {
		var $items = $( this ).find( '.rank-math-list-item, .rank-math-faq-item' );
		$items.children( '.rank-math-answer' ).hide();
		$items.first().addClass( 'active' ).children( '.rank-math-answer' ).show();
		$items.children( '.rank-math-question' ).each( function () {
			$( this ).attr( { role: 'button', tabindex: 0, 'aria-expanded': $( this ).parent().hasClass( 'active' ) } );
		} ).on( 'click keydown', function ( e ) {
			if ( 'keydown' === e.type && 'Enter' !== e.key && ' ' !== e.key ) { return; }
			e.preventDefault();
			var $it = $( this ).parent(), open = ! $it.hasClass( 'active' );
			$items.not( $it ).removeClass( 'active' ).children( '.rank-math-answer' ).stop( true, true ).slideUp( 240 );
			$items.not( $it ).children( '.rank-math-question' ).attr( 'aria-expanded', false );
			$it.toggleClass( 'active', open ).children( '.rank-math-answer' ).stop( true, true )[ open ? 'slideDown' : 'slideUp' ]( 240 );
			$( this ).attr( 'aria-expanded', open );
		} );
	} );
} );
