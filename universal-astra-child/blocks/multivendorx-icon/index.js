/**
 * Editor side of the "MultiVendorX Icon" block (no build step: plain wp.* globals).
 * Sidebar: the SVG code (paste any SVG), size in px and colour (the theme's global colours or any colour).
 * The preview is the SVG itself, with the same size and colour the site prints (icon/block/render.php).
 */
( function ( wp ) {
	var el = wp.element.createElement;
	var be = wp.blockEditor;
	var c = wp.components;

	/** The SVG code with size and colour, for the preview (the site does the same in PHP). */
	function preview( a ) {
		var svg = String( a.svg || '' ).trim();
		if ( 0 !== svg.toLowerCase().indexOf( '<svg' ) ) {
			return '';
		}
		var style = [];
		if ( a.size ) {
			style.push( 'width:' + a.size + 'px', 'height:' + a.size + 'px' );
		}
		if ( a.color ) {
			style.push( 'color:' + a.color );
		}
		if ( ! style.length ) {
			return svg;
		}
		return svg.replace( /^<svg\b([^>]*)>/i, function ( m, rest ) {
			var has = /\sstyle="([^"]*)"/i.exec( rest );
			if ( has ) {
				return '<svg' + rest.replace( has[ 0 ], ' style="' + has[ 1 ].replace( /;?\s*$/, ';' ) + style.join( ';' ) + '"' ) + '>';
			}
			return '<svg' + rest + ' style="' + style.join( ';' ) + '">';
		} );
	}

	wp.blocks.registerBlockType( 'multivendorx/icon', {
		edit: function ( props ) {
			var a = props.attributes;
			var set = props.setAttributes;
			var colors = ( be.useSettings ? be.useSettings( 'color.palette' )[ 0 ] : be.useSetting( 'color.palette' ) ) || [];
			var html = preview( a );
			return el(
				'div',
				be.useBlockProps( { style: { display: 'inline-flex', lineHeight: 0 } } ),
				el(
					be.InspectorControls,
					null,
					el(
						c.PanelBody,
						{ title: 'Icon' },
						el( c.RangeControl, {
							label: 'Size (px, 0 = as the site sets it)',
							value: a.size,
							min: 0,
							max: 200,
							onChange: function ( v ) {
								set( { size: v || 0 } );
							},
						} ),
						el( c.BaseControl, { label: 'Colour (empty = as the site sets it)', id: 'kit-icon-color' },
							el( c.ColorPalette, {
								colors: colors,
								value: a.color,
								onChange: function ( v ) {
									set( { color: v || '' } );
								},
							} )
						),
						el( c.TextareaControl, {
							label: 'SVG code',
							help: 'Paste any <svg>…</svg>. Use stroke="currentColor" or fill="currentColor" so the colour above applies.',
							value: a.svg,
							rows: 8,
							onChange: function ( v ) {
								set( { svg: v } );
							},
						} )
					)
				),
				html
					? el( wp.element.RawHTML, null, html )
					: el( 'span', { style: { color: '#c00', lineHeight: 1.4 } }, 'Add SVG code in the block sidebar' )
			);
		},
		save: function () {
			return null;
		},
	} );
} )( window.wp );
