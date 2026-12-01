/**
 * Graphic blocks in the editor: a live preview (rendered by the theme) and the texts and colours in the sidebar.
 * The list of blocks and fields comes from data/graphics.json.
 */
( function ( wp, graphics ) {
	const { registerBlockType, getBlockType } = wp.blocks;
	const { createElement: el, Fragment } = wp.element;
	const { InspectorControls, useBlockProps, PanelColorSettings } = wp.blockEditor;
	const { PanelBody, TextControl, TextareaControl, Button } = wp.components;
	const ServerSideRender = wp.serverSideRender;
	const { __ } = wp.i18n;

	( graphics.blocks || [] ).forEach( ( g ) => {
		const texts = g.fields.filter( ( f ) => 'text' === f.type );
		const colors = g.fields.filter( ( f ) => 'color' === f.type );
		const attributes = { kitPage: { type: 'string' } };
		g.fields.forEach( ( f ) => ( attributes[ f.key ] = { type: 'string', default: f.default } ) );
		const settings = {
			apiVersion: 3,
			title: g.title,
			category: graphics.category,
			icon: 'art',
			description: g.description,
			attributes,
			supports: { html: false, className: false, customClassName: false },
			edit( props ) {
				const { attributes, setAttributes } = props;
				const value = ( f ) => ( undefined === attributes[ f.key ] ? f.default : attributes[ f.key ] );
				const changed = g.fields.some( ( f ) => undefined !== attributes[ f.key ] && attributes[ f.key ] !== f.default );
				return el(
					Fragment,
					null,
					el(
						InspectorControls,
						null,
						texts.length &&
							el(
								PanelBody,
								{ title: __( 'Texts', '{{text_domain}}' ), initialOpen: true },
								texts.map( ( f ) =>
									el( f.default.length > 60 ? TextareaControl : TextControl, {
										key: f.key,
										label: f.label,
										value: value( f ),
										onChange: ( v ) => setAttributes( { [ f.key ]: v } ),
										__nextHasNoMarginBottom: true,
									} )
								)
							),
						colors.length &&
							el( PanelColorSettings, {
								title: __( 'Colours', '{{text_domain}}' ),
								initialOpen: false,
								colorSettings: colors.map( ( f ) => ( {
									label: f.label + ' (' + f.default + ')',
									value: value( f ),
									onChange: ( v ) => setAttributes( { [ f.key ]: v || undefined } ),
								} ) ),
							} ),
						changed &&
							el(
								PanelBody,
								{ title: __( 'Reset', '{{text_domain}}' ), initialOpen: false },
								el(
									Button,
									{
										variant: 'secondary',
										onClick: () => setAttributes( Object.fromEntries( g.fields.map( ( f ) => [ f.key, undefined ] ) ) ),
									},
									__( 'Back to the original texts and colours', '{{text_domain}}' )
								)
							)
					),
					el( 'div', useBlockProps(), el( ServerSideRender, { block: g.name, attributes, httpMethod: 'POST' } ) )
				);
			},
			save: () => null,
		};
		// block.json is registered on the server; add the editor parts.
		if ( getBlockType( g.name ) ) {
			wp.blocks.unregisterBlockType( g.name );
		}
		registerBlockType( g.name, settings );
	} );
} )( window.wp, window.kitGraphics || {} );
