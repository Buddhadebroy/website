/**
 * Editor: keeps the builder's attributes (kitAttrs: the element's data-*/aria-* attributes, kitPage: the page
 * key) on Kadence blocks and images, so they are not lost when a page is saved.
 */
( function ( wp ) {
	wp.hooks.addFilter( 'blocks.registerBlockType', 'kit/attributes', function ( settings, name ) {
		if ( 0 !== name.indexOf( 'kadence/' ) && 'core/image' !== name ) {
			return settings;
		}
		return Object.assign( {}, settings, {
			attributes: Object.assign( {}, settings.attributes, {
				kitAttrs: { type: 'object' },
				kitPage: { type: 'string' },
			} ),
		} );
	} );
} )( window.wp );
