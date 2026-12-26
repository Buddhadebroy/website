/**
 * Editor side of the Blog Archive block (astra-child/blog-archive). The preview is the real PHP output.
 */
( function ( wp ) {
	var el = wp.element.createElement;
	var be = wp.blockEditor;
	var c = wp.components;
	var SSR = wp.serverSideRender;
	var templates = window.ASTRA_CHILD_BLOG_TEMPLATES || {};
	var designs = [ { value: '', label: 'Same as the selected website' } ].concat(
		Object.keys( templates ).map( function ( k ) {
			return { value: k, label: templates[ k ] };
		} )
	);

	function Edit( props ) {
		var a = props.attributes;
		var cats = wp.data.useSelect( function ( select ) {
			return select( 'core' ).getEntityRecords( 'taxonomy', 'category', { per_page: 100, hide_empty: true } ) || [];
		}, [] );
		var set = function ( key ) {
			return function ( v ) {
				var o = {};
				o[ key ] = v;
				props.setAttributes( o );
			};
		};
		var toggle = function ( key, label ) {
			return el( c.ToggleControl, { key: key, label: label, checked: !! a[ key ], onChange: set( key ), __nextHasNoMarginBottom: true } );
		};
		return el(
			'div',
			be.useBlockProps(),
			el(
				be.InspectorControls,
				null,
				el(
					c.PanelBody,
					{ title: 'Design' },
					el( c.SelectControl, { label: 'Blog design', help: 'The blog list of any website, in this theme\'s colours.', value: a.template, options: designs, onChange: set( 'template' ), __nextHasNoMarginBottom: true } ),
					el( c.SelectControl, {
						label: 'First post big',
						value: a.featured,
						options: [
							{ value: '', label: 'As the design has it' },
							{ value: 'on', label: 'Yes, the first post is big' },
							{ value: 'off', label: 'No, all posts the same size' },
						],
						onChange: set( 'featured' ),
						__nextHasNoMarginBottom: true,
					} ),
					el( c.SelectControl, {
						label: 'Pictures',
						value: a.images,
						options: [
							{ value: '', label: 'As the design has it' },
							{ value: 'show', label: 'Show featured images' },
							{ value: 'hide', label: 'Text cards only' },
						],
						onChange: set( 'images' ),
						__nextHasNoMarginBottom: true,
					} )
				),
				el(
					c.PanelBody,
					{ title: 'Posts' },
					el( c.SelectControl, {
						label: 'Cards in a row',
						value: String( a.columns || 0 ),
						options: [ { value: '0', label: 'As the design has it' }, { value: '1', label: '1' }, { value: '2', label: '2' }, { value: '3', label: '3' }, { value: '4', label: '4' } ],
						onChange: function ( v ) {
							props.setAttributes( { columns: parseInt( v, 10 ) || 0 } );
						},
						__nextHasNoMarginBottom: true,
					} ),
					el( c.RangeControl, { label: 'Posts per page', min: 1, max: 48, value: a.postsPerPage, onChange: set( 'postsPerPage' ) } ),
					el( c.SelectControl, {
						label: 'Category',
						value: String( a.category || 0 ),
						options: [ { value: '0', label: 'All categories' } ].concat(
							cats.map( function ( t ) {
								return { value: String( t.id ), label: t.name };
							} )
						),
						onChange: function ( v ) {
							props.setAttributes( { category: parseInt( v, 10 ) || 0 } );
						},
						__nextHasNoMarginBottom: true,
					} )
				),
				el(
					c.PanelBody,
					{ title: 'Show' },
					toggle( 'showFilter', 'Category buttons' ),
					toggle( 'showSearch', 'Search field' ),
					toggle( 'showExcerpt', 'Excerpt' ),
					toggle( 'showAuthor', 'Author' ),
					toggle( 'showMore', '"Read article" link' ),
					toggle( 'pagination', 'Page numbers' ),
					el( c.TextControl, { label: 'First category button', value: a.allLabel, onChange: set( 'allLabel' ), __nextHasNoMarginBottom: true } ),
					el( c.TextControl, { label: 'Link text', value: a.moreLabel, onChange: set( 'moreLabel' ), __nextHasNoMarginBottom: true } )
				)
			),
			el( SSR, { block: props.name, attributes: a, httpMethod: 'POST' } )
		);
	}

	wp.blocks.registerBlockType( 'astra-child/blog-archive', {
		edit: Edit,
		save: function () {
			return null;
		},
	} );
} )( window.wp );
