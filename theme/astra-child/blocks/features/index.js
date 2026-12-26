/**
 * Editor side of every brand's Feature List block (<slug>/features, registered in blocks/register.php for brands
 * that have brands/<slug>/features.json). No build step: plain wp.* globals. The preview is the real PHP output.
 */
( function ( wp ) {
	var el = wp.element.createElement;
	var be = wp.blockEditor;
	var c = wp.components;
	var SSR = wp.serverSideRender;

	( window.ASTRA_CHILD_FEATURES_BLOCKS || [] ).forEach( function ( name ) {
		wp.blocks.registerBlockType( name, {
			edit: function ( props ) {
				var a = props.attributes;
				return el(
					'div',
					be.useBlockProps(),
					el(
						be.InspectorControls,
						null,
						el(
							c.PanelBody,
							{ title: 'Feature list' },
							el( 'p', null, 'The features come from the theme file brands/<brand>/features.json.' ),
							el( c.ToggleControl, { label: 'Filters, search and area menu', checked: a.showFilters, onChange: function ( v ) { props.setAttributes( { showFilters: v } ); } } ),
							el( c.ToggleControl, { label: 'Screenshots', checked: a.showImages, onChange: function ( v ) { props.setAttributes( { showImages: v } ); } } )
						)
					),
					el( 'div', { style: { pointerEvents: 'none' } }, el( SSR, { block: name, attributes: a } ) )
				);
			},
			save: function () {
				return null;
			},
		} );
	} );
} )( window.wp );
