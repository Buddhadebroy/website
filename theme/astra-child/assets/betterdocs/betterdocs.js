/**
 * BetterDocs: the documentation pages' script, for every brand. Loaded by betterdocs.php.
 *
 * A brand whose header floats over the page (Astra's #masthead fixed, as on The Grey Parrots and MultiVendorX) would
 * cover the top of the docs: its height becomes --bd-top, which betterdocs.css uses for the page's top space, the
 * sticky sidebar and table of contents, and the headings' scroll position. A header in the page flow gives 0.
 */
( function () {
	'use strict';

	var root = document.documentElement;
	var header = document.getElementById( 'masthead' );
	if ( ! header || ! document.querySelector( '.betterdocs-wrapper' ) ) {
		return;
	}

	function update() {
		var style = window.getComputedStyle( header );
		var floats = style.position === 'fixed' || style.position === 'absolute';
		var bottom = floats ? Math.max( 0, Math.round( header.getBoundingClientRect().bottom ) ) : 0;
		root.style.setProperty( '--bd-top', bottom + 'px' );
	}

	update();
	window.addEventListener( 'resize', update );
	window.addEventListener( 'load', update );
} )();
