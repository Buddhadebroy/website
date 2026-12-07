/** Editor: the brand's own icons in Kadence's blocks and icon picker (inc/icons.php). */
( function ( hooks, kit ) {
	if ( ! hooks || ! kit ) {
		return;
	}
	hooks.addFilter( 'kadence.icon_options', 'astra-child/icons', function ( icons ) {
		return Object.assign( {}, icons, kit.icons );
	} );
	hooks.addFilter( 'kadence.icon_options_names', 'astra-child/icons', function ( names ) {
		var own = {};
		own[ kit.label ] = Object.keys( kit.icons );
		return Object.assign( own, names );
	} );
} )( window.wp && window.wp.hooks, window.KIT_ICONS );
