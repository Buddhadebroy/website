/**
 * Block checkout: the Email field is shown in the billing address, right after First name and Last name
 * (woocommerce.css orders them). It goes back to Contact information whenever the billing form is not shown
 * (a saved address card), so the email can always be entered.
 */
( function () {
	'use strict';

	var place = function () {
		var email = document.querySelector( '.wc-block-components-address-form__email' );
		if ( ! email ) {
			return;
		}
		var lastName = document.querySelector( '#billing > .wc-block-components-address-form__last_name' );
		if ( lastName ) {
			if ( email.previousElementSibling !== lastName ) {
				lastName.after( email );
			}
			return;
		}
		var contact = document.getElementById( 'contact' );
		if ( contact && email.parentElement !== contact ) {
			contact.prepend( email );
		}
	};

	var start = function () {
		var root = document.querySelector( '.wp-block-woocommerce-checkout' );
		if ( ! root ) {
			return;
		}
		place();
		new MutationObserver( place ).observe( root, { childList: true, subtree: true } );
	};

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', start );
	} else {
		start();
	}
} )();
