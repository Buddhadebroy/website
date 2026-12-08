/**
 * Editor side of every brand's Graphic block (<slug>/graphic, registered in blocks/register.php).
 * No build step: plain wp.* globals. Sidebar: pick a graphic + max width; the preview is the real PHP output.
 */
( function ( wp ) {
	var el = wp.element.createElement;
	var be = wp.blockEditor;
	var c = wp.components;
	var SSR = wp.serverSideRender;
	var all = window.ASTRA_CHILD_GRAPHICS || {};

	Object.keys( all ).forEach( function ( name ) {
		var list = all[ name ] || {};
		var options = Object.keys( list ).map( function ( k ) {
			return { value: k, label: k + ' — ' + list[ k ] };
		} );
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
							{ title: 'Graphic' },
							el( c.SelectControl, { label: 'Graphic', value: a.name, options: options, onChange: function ( v ) { props.setAttributes( { name: v } ); } } ),
							el( c.RangeControl, { label: 'Max width (px, 0 = full)', value: a.maxWidth, min: 0, max: 1400, step: 10, onChange: function ( v ) { props.setAttributes( { maxWidth: v || 0 } ); } } )
						)
					),
					// The preview is not interactive; a click on the graphic selects this block (its wrapper takes no space
					// and cannot take the focus in the editor, assets/kit/editor.css, so WordPress would select the block
					// around it).
					el(
						'div',
						{
							style: { pointerEvents: 'none' },
							onMouseDown: function ( e ) {
								// No focus move to the block around it (which would select that one instead).
								e.preventDefault();
								e.stopPropagation();
								wp.data.dispatch( 'core/block-editor' ).selectBlock( props.clientId );
							},
						},
						el( SSR, { block: name, attributes: a } )
					)
				);
			},
			save: function () {
				return null;
			},
		} );
	} );
} )( window.wp );
