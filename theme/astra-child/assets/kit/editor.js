/**
 * Editor: keeps the builder's attributes (kitAttrs: the element's data- and aria- attributes, kitPage: the page
 * key) on Kadence blocks and images, so they are not lost when a page is saved.
 */
( function ( wp ) {
	wp.hooks.addFilter( 'blocks.registerBlockType', 'kit/attributes', function ( settings, name ) {
		if ( 0 !== name.indexOf( 'kadence/' ) && [ 'core/image', 'core/table', 'rank-math/faq-block', 'core/social-links' ].indexOf( name ) < 0 ) {
			return settings;
		}
		return Object.assign( {}, settings, {
			attributes: Object.assign( {}, settings.attributes, {
				kitAttrs: { type: 'object' },
				kitPage: { type: 'string' },
				kitRows: { type: 'object' },
			} ),
		} );
	} );
	// Shared sections (inc/kit.php): <!-- wp:block {"kitShared":"key"} /--> → the synced pattern's ID.
	wp.hooks.addFilter( 'blocks.registerBlockType', 'kit/shared', function ( settings, name ) {
		if ( 'core/block' !== name ) {
			return settings;
		}
		return Object.assign( {}, settings, {
			attributes: Object.assign( {}, settings.attributes, { kitShared: { type: 'string' } } ),
		} );
	} );
	wp.hooks.addFilter( 'blocks.getBlockAttributes', 'kit/shared', function ( attributes, blockType ) {
		var ids = window.KIT_SHARED || {};
		if ( blockType && 'core/block' === blockType.name && attributes && ! attributes.ref && attributes.kitShared && ids[ attributes.kitShared ] ) {
			return Object.assign( {}, attributes, { ref: ids[ attributes.kitShared ] } );
		}
		return attributes;
	} );
} )( window.wp );
