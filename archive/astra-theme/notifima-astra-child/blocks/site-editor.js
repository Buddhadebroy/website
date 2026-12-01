/**
 * Editor side of Site Menu (Notifima). Plain wp.* globals, no build step.
 * The preview is the real PHP output (ServerSideRender). The logo is now a plain wordmark printed
 * directly in patterns/site-header.php and site-footer.php — no block needed.
 */
( function ( wp ) {
	var el = wp.element.createElement;
	var be = wp.blockEditor;
	var c = wp.components;
	var SSR = wp.serverSideRender;
	var preview = function ( name, a ) { return el( 'div', { style: { pointerEvents: 'none' } }, el( SSR, { block: name, attributes: a } ) ); };

	wp.blocks.registerBlockType( 'notifima/site-menu', {
		edit: function ( props ) {
			var a = props.attributes, set = props.setAttributes;
			return el( 'div', be.useBlockProps(),
				el( be.InspectorControls, null,
					el( c.PanelBody, { title: 'Menu' },
						el( 'p', null, 'Links come from Appearance → Menus → "Notifima header". An item with sub items becomes a mega menu (level 2 = column titles, level 3 = links; Description = small text; CSS class nf-icon-NAME = icon).' ),
						el( c.SelectControl, { label: 'Part', value: a.part, options: [ { value: 'links', label: 'Links (desktop menu)' }, { value: 'drawer', label: 'Phone menu panel' }, { value: 'toggle', label: 'Menu button (burger)' }, { value: 'icons', label: 'Cart + account icons' } ], onChange: function ( v ) { set( { part: v } ); } } ),
						a.part === 'drawer' && el( c.TextControl, { label: 'Button text at the end of the phone menu', value: a.ctaText, onChange: function ( v ) { set( { ctaText: v } ); } } )
					)
				),
				preview( 'notifima/site-menu', a )
			);
		},
		save: function () { return null; }
	} );
	wp.blocks.registerBlockType( 'notifima/release-notes', {
		edit: function () {
			return el( 'div', be.useBlockProps(),
				el( be.InspectorControls, null,
					el( c.PanelBody, { title: 'Release notes' },
						el( 'p', null, 'Read automatically from WordPress.org (and GitHub, if set) in Customize → Notifima → General. A new release shows up within an hour, or at once with Appearance → Notifima → Refresh release notes now.' )
					)
				),
				preview( 'notifima/release-notes', {} )
			);
		},
		save: function () { return null; }
	} );
} )( window.wp );
