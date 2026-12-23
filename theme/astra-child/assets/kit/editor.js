/**
 * Editor: keeps the builder's attributes (kitAttrs: the element's data- and aria- attributes, kitPage: the page
 * key) on Kadence blocks and images, so they are not lost when a page is saved. And keeps the converter's block IDs
 * (<prefix>_<6 hex>_<4 hex>) unique, in the converter's form: see the end of this file.
 */
( function ( wp ) {
	wp.hooks.addFilter( 'blocks.registerBlockType', 'kit/attributes', function ( settings, name ) {
		if ( 0 !== name.indexOf( 'kadence/' ) && [ 'core/image', 'core/table', 'vulopilot/faq', 'core/social-links' ].indexOf( name ) < 0 ) {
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

	/*
	 * Blocks the site shows only after a click (kitAttrs.hidden: the other texts of a tab, see the site's JS): hidden in
	 * the editor too, so the page looks as on the site. Selected (List View), the block shows and can be edited.
	 */
	if ( wp.compose && wp.element ) {
		wp.hooks.addFilter(
			'editor.BlockListBlock',
			'kit/hidden',
			wp.compose.createHigherOrderComponent( function ( BlockListBlock ) {
				return function ( props ) {
					var a = props.attributes && props.attributes.kitAttrs;
					var add = a && 'object' === typeof a && Object.prototype.hasOwnProperty.call( a, 'hidden' ) ? ' kit-hidden' : '';
					// The block's HTML anchor is not printed in the editor: as a class, for the site CSS written for "#anchor".
					var anchor = props.attributes && props.attributes.anchor;
					if ( anchor && /^[\w-]+$/.test( anchor ) ) {
						add += ' kit-id-' + anchor;
					}
					if ( ! add ) {
						return wp.element.createElement( BlockListBlock, props );
					}
					return wp.element.createElement( BlockListBlock, Object.assign( {}, props, { className: ( ( props.className || '' ) + add ).trim() } ) );
				};
			}, 'kitHidden' )
		);
	}

	/*
	 * Duplicated, pasted or inserted copies of a converter block keep the same Kadence ID (uniqueID) as the original.
	 * Kadence then gives one of them a new ID of its own ("<post>_<hex>-<hex>") the next time the page is opened, and
	 * the site CSS fixes in inc/kit.php (astra_child_clean_kadence_css) no longer recognise that block. So a second
	 * block with a converter ID gets a new one at once, in the same form: same prefix and page part, a free number.
	 */
	var KIT_ID = /^([a-z]+_?[0-9a-f]{6}_)([0-9a-f]{4})$/;
	var busy = false;
	var lastTree = null;
	function fixDuplicateIds() {
		var be = wp.data.select( 'core/block-editor' );
		var tree = be && be.getBlocks();
		if ( busy || ! tree || tree === lastTree ) {
			return;
		}
		lastTree = tree;
		var seen = {};
		var dupes = [];
		( function walk( blocks ) {
			blocks.forEach( function ( b ) {
				var uid = b.attributes && b.attributes.uniqueID;
				if ( 0 === b.name.indexOf( 'kadence/' ) && 'string' === typeof uid && KIT_ID.test( uid ) ) {
					if ( seen[ uid ] ) {
						dupes.push( b );
					}
					seen[ uid ] = true;
				}
				walk( b.innerBlocks || [] );
			} );
		} )( tree );
		if ( ! dupes.length ) {
			return;
		}
		busy = true;
		dupes.forEach( function ( b ) {
			var m = KIT_ID.exec( b.attributes.uniqueID );
			var id;
			do {
				id = m[ 1 ] + ( '000' + Math.floor( Math.random() * 0x10000 ).toString( 16 ) ).slice( -4 );
			} while ( seen[ id ] );
			seen[ id ] = true;
			wp.data.dispatch( 'core/block-editor' ).updateBlockAttributes( b.clientId, { uniqueID: id } );
		} );
		busy = false;
	}
	if ( wp.data && wp.data.subscribe ) {
		wp.data.subscribe( fixDuplicateIds );
	}
} )( window.wp );
