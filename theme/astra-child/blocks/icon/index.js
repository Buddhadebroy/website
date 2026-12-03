/**
 * Editor side of every brand's Icon block (<slug>/icon, registered in blocks/register.php; settings in block.json).
 * No build step: plain wp.* globals. The front end is printed by blocks/icon/icon.php (astra_child_icon_render),
 * and the preview here matches it.
 *
 * Sidebar
 *   Icon:       SVG code, width, height, colour
 *   Background: colour, width, height, corner radius — the box is part of this block (no Section around it).
 */
( function ( wp ) {
	var el = wp.element.createElement;
	var be = wp.blockEditor;
	var c = wp.components;

	/** The SVG code with the icon's width, height and colour, like astra_child_icon_render(). */
	function svgHtml( a ) {
		var svg = String( a.svg || '' ).trim();
		if ( 0 !== svg.toLowerCase().indexOf( '<svg' ) ) {
			return '';
		}
		var w = a.iconWidth || a.size;
		var h = a.iconHeight || a.size;
		var style = [];
		if ( w ) {
			style.push( 'width:' + w + 'px' );
		}
		if ( h ) {
			style.push( 'height:' + h + 'px' );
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

	function boxed( a ) {
		return !! ( a.box || a.background || a.boxWidth || a.boxHeight || a.boxRadius >= 0 );
	}

	function px( label, value, max, onChange, help ) {
		return el( c.RangeControl, {
			label: label,
			help: help,
			value: value,
			min: 0,
			max: max,
			allowReset: true,
			resetFallbackValue: 0,
			onChange: function ( v ) {
				onChange( v || 0 );
			},
		} );
	}

	function colorControl( label, id, colors, value, onChange ) {
		return el(
			c.BaseControl,
			{ label: label, id: id },
			el( c.ColorPalette, {
				colors: colors,
				value: value,
				onChange: function ( v ) {
					onChange( v || '' );
				},
			} )
		);
	}

	( window.ASTRA_CHILD_ICON_BLOCKS || [] ).forEach( function ( name ) {
		wp.blocks.registerBlockType( name, {
			edit: function ( props ) {
				var a = props.attributes;
				var set = props.setAttributes;
				var colors = ( be.useSettings ? be.useSettings( 'color.palette' )[ 0 ] : be.useSetting( 'color.palette' ) ) || [];
				var html = svgHtml( a );
				var box = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', lineHeight: 0 };
				if ( boxed( a ) ) {
					if ( a.boxWidth ) {
						box.width = a.boxWidth + 'px';
					}
					if ( a.boxHeight ) {
						box.height = a.boxHeight + 'px';
					}
					if ( a.background ) {
						box.background = a.background;
					}
					if ( a.boxRadius >= 0 ) {
						box.borderRadius = a.boxRadius + 'px';
					}
				}
				return el(
					'span',
					be.useBlockProps( { style: box } ),
					el(
						be.InspectorControls,
						null,
						el(
							c.PanelBody,
							{ title: 'Icon' },
							px( 'Icon width (px, 0 = as the site sets it)', a.iconWidth || a.size, 200, function ( v ) {
								set( { iconWidth: v, size: 0, iconHeight: a.iconHeight || a.size } );
							} ),
							px( 'Icon height (px, 0 = as the site sets it)', a.iconHeight || a.size, 200, function ( v ) {
								set( { iconHeight: v, size: 0, iconWidth: a.iconWidth || a.size } );
							} ),
							colorControl( 'Icon colour (empty = as the site sets it)', 'kit-icon-color', colors, a.color, function ( v ) {
								set( { color: v } );
							} ),
							el( c.TextareaControl, {
								label: 'SVG code',
								help: 'Paste any <svg>…</svg>. Use stroke="currentColor" or fill="currentColor" so the colour above applies.',
								value: a.svg,
								rows: 8,
								onChange: function ( v ) {
									set( { svg: v } );
								},
							} )
						),
						el(
							c.PanelBody,
							{ title: 'Background', initialOpen: boxed( a ) },
							el( c.ToggleControl, {
								label: 'Background box',
								help: 'Print the icon inside its own box (also on when a colour, size or radius is set below).',
								checked: boxed( a ),
								onChange: function ( v ) {
									set( v ? { box: true } : { box: false, background: '', boxWidth: 0, boxHeight: 0, boxRadius: -1 } );
								},
							} ),
							colorControl( 'Background colour (empty = none)', 'kit-icon-bg', colors, a.background, function ( v ) {
								set( { background: v } );
							} ),
							px( 'Background width (px, 0 = fit the icon)', a.boxWidth, 300, function ( v ) {
								set( { boxWidth: v } );
							} ),
							px( 'Background height (px, 0 = fit the icon)', a.boxHeight, 300, function ( v ) {
								set( { boxHeight: v } );
							} ),
							el( c.RangeControl, {
								label: 'Background corner radius (px, -1 = as the site sets it)',
								value: a.boxRadius,
								min: -1,
								max: 150,
								allowReset: true,
								resetFallbackValue: -1,
								onChange: function ( v ) {
									set( { boxRadius: undefined === v || null === v ? -1 : v } );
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
	} );
} )( window.wp );
