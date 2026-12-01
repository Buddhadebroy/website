/**
 * Editor: keeps the kit attributes on Kadence blocks and adds a switch in the sidebar (Advanced panel):
 * "Print the original HTML". Off = the block is printed by Kadence with its own settings.
 */
( function ( wp ) {
	const { addFilter } = wp.hooks;
	const { createHigherOrderComponent } = wp.compose;
	const { createElement: el, Fragment } = wp.element;
	const { InspectorAdvancedControls } = wp.blockEditor;
	const { ToggleControl } = wp.components;
	const { __ } = wp.i18n;

	addFilter( 'blocks.registerBlockType', 'kit/attributes', ( settings, name ) => {
		if ( ! name.startsWith( 'kadence/' ) ) {
			return settings;
		}
		return {
			...settings,
			attributes: {
				...settings.attributes,
				kitTag: { type: 'string' },
				kitAttrs: { type: 'object' },
				kitPage: { type: 'string' },
				kitTight: { type: 'boolean' },
				kitOff: { type: 'boolean' },
			},
		};
	} );

	const withSwitch = createHigherOrderComponent(
		( BlockEdit ) => ( props ) => {
			const { kitTag, kitOff } = props.attributes;
			if ( ! kitTag || ! props.name.startsWith( 'kadence/' ) || ! props.isSelected ) {
				return el( BlockEdit, props );
			}
			return el(
				Fragment,
				null,
				el( BlockEdit, props ),
				el(
					InspectorAdvancedControls,
					null,
					el( ToggleControl, {
						label: __( 'Print the original HTML', '{{text_domain}}' ),
						help:
							'none' === kitTag
								? __( 'Wrapper used only in the editor. Nothing is printed for it.', '{{text_domain}}' )
								: __( 'Printed as <', '{{text_domain}}' ) + kitTag + '>. ' + __( 'Turn off to use the Kadence settings of this block.', '{{text_domain}}' ),
						checked: ! kitOff,
						onChange: ( on ) => props.setAttributes( { kitOff: on ? undefined : true } ),
					} )
				)
			);
		},
		'withKitSwitch'
	);
	addFilter( 'editor.BlockEdit', 'kit/switch', withSwitch );
} )( window.wp );
