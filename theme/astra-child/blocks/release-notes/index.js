/** Editor side of the Release Notes block (astra-child/release-notes). The preview is the real PHP output. */
( function ( wp ) {
	var el = wp.element.createElement;
	var be = wp.blockEditor;
	var c = wp.components;
	var SSR = wp.serverSideRender;
	var templates = window.ASTRA_CHILD_RELEASE_TEMPLATES || {};
	var options = [ { value: '', label: 'Same as the selected website' } ].concat(
		Object.keys( templates ).map( function ( k ) {
			return { value: k, label: templates[ k ] };
		} )
	);

	function Edit( props ) {
		var a = props.attributes;
		var tick = wp.element.useState( 0 );
		// The link is applied when the field is left, so half-typed links are not fetched.
		var draft = wp.element.useState( a.url );
		var plugins = wp.element.useState( [] );
		wp.element.useEffect( function () {
			var live = true;
			plugins[ 1 ]( [] );
			if ( a.url ) {
				wp.apiFetch( { path: '/astra-child/v1/release-plugins?url=' + encodeURIComponent( a.url ) } ).then( function ( list ) {
					if ( live ) {
						plugins[ 1 ]( list );
					}
				}, function () {} );
			}
			return function () {
				live = false;
			};
		}, [ a.url ] );
		var known = plugins[ 0 ].indexOf( a.plugin ) < 0 && a.plugin ? plugins[ 0 ].concat( a.plugin ) : plugins[ 0 ];
		var set = function ( key ) {
			return function ( v ) {
				var o = {};
				o[ key ] = v === undefined ? 0 : v;
				props.setAttributes( o );
			};
		};
		var text = function ( key, label, help ) {
			return el( c.TextControl, { key: key, label: label, help: help, value: a[ key ], onChange: set( key ) } );
		};
		var toggle = function ( key, label ) {
			return el( c.ToggleControl, { key: key, label: label, checked: a[ key ], onChange: set( key ) } );
		};
		var apply = function () {
			props.setAttributes( { url: draft[ 0 ].trim() } );
		};
		var refresh = function () {
			apply();
			wp.apiFetch( { path: '/astra-child/v1/release-refresh', method: 'POST', data: { url: draft[ 0 ].trim(), plugin: a.plugin } } ).then( function () {
				tick[ 1 ]( tick[ 0 ] + 1 );
			} );
		};
		return el(
			'div',
			be.useBlockProps(),
			el(
				be.InspectorControls,
				null,
				el(
					c.PanelBody,
					{ title: 'Release source' },
					el( c.TextControl, {
						label: 'Git link',
						type: 'url',
						placeholder: 'https://github.com/owner/repo',
						help: 'GitHub repository, plugin folder or changelog file, or a wordpress.org plugin page.',
						value: draft[ 0 ],
						onChange: draft[ 1 ],
						onBlur: apply,
					} ),
					known.length
						? el( c.SelectControl, {
								label: 'Plugin',
								value: a.plugin,
								options: [ { value: '', label: 'Same as the selected website' } ].concat(
									known.map( function ( n ) {
										return { value: n, label: n };
									} )
								),
								onChange: set( 'plugin' ),
						  } )
						: null,
					el( c.RangeControl, { label: 'Versions to show', value: a.limit, min: 1, max: 50, onChange: set( 'limit' ) } ),
					el( c.RangeControl, { label: 'Check for updates every (hours)', value: a.cacheHours, min: 1, max: 48, onChange: set( 'cacheHours' ) } ),
					el( c.Button, { variant: 'secondary', onClick: refresh }, 'Check for new releases now' )
				),
				el(
					c.PanelBody,
					{ title: 'Design' },
					el( c.SelectControl, { label: 'Website template', value: a.template, options: options, onChange: set( 'template' ) } ),
					text( 'prefix', 'Text before the version' ),
					toggle( 'showFilter', 'Filter buttons' ),
					toggle( 'showIndex', 'Version list' ),
					toggle( 'showDate', 'Dates' )
				),
				el( c.PanelBody, { title: 'Help box', initialOpen: false }, text( 'helpTitle', 'Title', 'Empty: no help box.' ), text( 'helpText', 'Text' ), text( 'helpLabel', 'Link text' ), text( 'helpUrl', 'Link' ) )
			),
			el( 'div', { style: { pointerEvents: 'none' } }, el( SSR, { block: props.name, attributes: a, urlQueryArgs: { refresh: tick[ 0 ] } } ) )
		);
	}

	( window.ASTRA_CHILD_RELEASE_BLOCKS || [] ).forEach( function ( name ) {
		wp.blocks.registerBlockType( name, {
			edit: Edit,
			save: function () {
				return null;
			},
		} );
	} );
} )( window.wp );
