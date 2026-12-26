/**
 * The editor of a popup (Appearance → Popups, inc/popups.php): the panel "Popup settings", saved with the popup.
 */
( function ( wp ) {
	var el = wp.element.createElement;
	var __ = wp.i18n.__;
	var c = wp.components;
	var kit = window.KIT_POPUP;
	var useSelect = wp.data.useSelect;
	var useState = wp.element.useState;
	var useEffect = wp.element.useEffect;
	var Panel = ( wp.editor && wp.editor.PluginDocumentSettingPanel ) || ( wp.editPost && wp.editPost.PluginDocumentSettingPanel );
	var decode = function ( text ) {
		return new DOMParser().parseFromString( text || '', 'text/html' ).body.textContent;
	};

	function Section( props ) {
		return el( 'fieldset', { style: { margin: '0 0 24px', padding: '16px 0 0', border: 0, borderTop: '1px solid #ddd' } },
			el( 'legend', { style: { float: 'left', width: '100%', marginBottom: '12px', fontSize: '13px', fontWeight: 600 } }, props.title ),
			el( 'div', { style: { clear: 'both', display: 'grid', gap: '14px' } }, props.children )
		);
	}

	/** The chosen pages, and a search field that adds one. */
	function Pages( props ) {
		var pages = props.value;
		var names = useState( {} );
		var found = useState( [] );
		var search = function ( text ) {
			wp.apiFetch( { path: wp.url.addQueryArgs( '/wp/v2/search', { type: 'post', per_page: 20, search: text } ) } ).then( function ( list ) {
				found[ 1 ]( list.map( function ( item ) {
					return { value: String( item.id ), label: decode( item.title ) || item.url, path: '/' + ( wp.url.getPath( item.url ) || '' ) };
				} ) );
			} );
		};
		var find = wp.compose.useDebounce( search, 250 );
		useEffect( function () {
			search( '' );
			var ids = pages.filter( function ( page ) {
				return /^\d+$/.test( page );
			} );
			if ( ids.length ) {
				wp.apiFetch( { path: wp.url.addQueryArgs( '/wp/v2/search', { type: 'post', per_page: 100, include: ids } ) } ).then( function ( list ) {
					var titles = {};
					list.forEach( function ( item ) {
						titles[ item.id ] = decode( item.title ) || item.url;
					} );
					names[ 1 ]( titles );
				} );
			}
		}, [] );
		var name = function ( page ) {
			var kind = kit.kinds.filter( function ( k ) {
				return k.value === page;
			} )[ 0 ];
			return kind ? kind.label : names[ 0 ][ page ] || '#' + page;
		};
		return el( 'div', { style: { display: 'grid', gap: '8px' } },
			pages.map( function ( page ) {
				return el( 'div', { key: page, style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', padding: '2px 2px 2px 10px', background: '#f0f0f0', borderRadius: '2px' } },
					el( 'span', { style: { overflowWrap: 'anywhere' } }, name( page ) ),
					el( c.Button, {
						size: 'small',
						icon: 'no-alt',
						label: __( 'Remove', 'astra-child' ) + ' ' + name( page ),
						onClick: function () {
							props.onChange( pages.filter( function ( other ) {
								return other !== page;
							} ) );
						},
					} )
				);
			} ),
			el( c.ComboboxControl, {
				__next40pxDefaultSize: true,
				__nextHasNoMarginBottom: true,
				label: __( 'Add a page', 'astra-child' ),
				placeholder: __( 'Type its name…', 'astra-child' ),
				value: null,
				options: kit.kinds.concat( found[ 0 ].map( function ( item ) {
					return { value: item.value, label: item.label + ' (' + item.path + ')' };
				} ) ).filter( function ( option ) {
					return pages.indexOf( option.value ) < 0;
				} ),
				onFilterValueChange: find,
				onChange: function ( page ) {
					if ( ! page ) {
						return;
					}
					var item = found[ 0 ].filter( function ( other ) {
						return other.value === page;
					} )[ 0 ];
					if ( item ) {
						var titles = Object.assign( {}, names[ 0 ] );
						titles[ page ] = item.label;
						names[ 1 ]( titles );
					}
					props.onChange( pages.concat( page ) );
				},
			} )
		);
	}

	function Settings() {
		var state = useSelect( function ( select ) {
			var editor = select( 'core/editor' );
			return {
				id: editor.getCurrentPostId(),
				status: editor.getCurrentPostAttribute( 'status' ),
				dirty: editor.isEditedPostDirty(),
				all: ( editor.getEditedPostAttribute( 'meta' ) || {} )[ kit.meta ],
			};
		} );
		var all = state.all;
		var set = function ( key ) {
			return function ( value ) {
				var meta = {};
				meta[ kit.meta ] = Object.assign( {}, all );
				meta[ kit.meta ][ key ] = value;
				wp.data.dispatch( 'core/editor' ).editPost( { meta: meta } );
			};
		};
		// The editor's page is the popup's box: size changes show at once.
		useEffect( function () {
			if ( ! all ) {
				return;
			}
			var size = function () {
				var frame = document.querySelector( 'iframe[name="editor-canvas"]' );
				var doc = ( frame && frame.contentDocument ) || document;
				var box = doc.querySelector( '.is-root-container' );
				if ( box ) {
					box.classList.add( 'kit-popup-root' );
					doc.documentElement.style.setProperty( '--popup-width', all.width + 'px' );
					doc.documentElement.style.setProperty( '--popup-space', all.space + 'px' );
				}
			};
			size();
			var timer = setInterval( size, 1000 );
			return function () {
				clearInterval( timer );
			};
		}, [ all && all.width, all && all.space ] );
		var link = '#' + ( ( all && all.link ) || 'popup-' + state.id );
		var copy = wp.compose.useCopyToClipboard( link, function () {
			wp.data.dispatch( 'core/notices' ).createSuccessNotice( __( 'Link copied.', 'astra-child' ), { type: 'snackbar' } );
		} );
		if ( ! all ) {
			return null;
		}
		var check = function ( key, label, help ) {
			return el( c.CheckboxControl, { __nextHasNoMarginBottom: true, label: label, help: help, checked: all[ key ], onChange: set( key ) } );
		};
		var radio = function ( key, label, options ) {
			return el( c.RadioControl, { label: label, hideLabelFromVision: true, selected: all[ key ], options: options, onChange: set( key ) } );
		};
		var ready = 'auto-draft' !== state.status && ! state.dirty;
		return el( Panel, { name: 'kit-popup', title: __( 'Popup settings', 'astra-child' ) },
			el( Section, { title: __( 'Which pages show it?', 'astra-child' ) },
				radio( 'where', __( 'Which pages show it?', 'astra-child' ), [
					{ value: 'all', label: __( 'Every page', 'astra-child' ) },
					{ value: 'only', label: __( 'Only the pages I choose', 'astra-child' ) },
					{ value: 'except', label: __( 'Every page except the ones I choose', 'astra-child' ) },
				] ),
				'all' === all.where ? null : el( Pages, { value: all.pages, onChange: set( 'pages' ) } )
			),
			el( Section, { title: __( 'When does it open?', 'astra-child' ) },
				check( 'exit', __( 'When the visitor is about to leave', 'astra-child' ), __( 'Computer: the mouse moves up out of the page. Phone: a quick scroll back up.', 'astra-child' ) ),
				check( 'click', __( 'When a button is clicked', 'astra-child' ) ),
				all.click ? el( 'div', { style: { display: 'grid', gap: '8px', paddingLeft: '28px' } },
					el( c.TextControl, {
						__next40pxDefaultSize: true,
						__nextHasNoMarginBottom: true,
						label: __( 'Link for the button', 'astra-child' ),
						help: __( 'Put this as the link of any button or text on a page that shows this popup.', 'astra-child' ),
						value: link,
						onChange: function ( value ) {
							set( 'link' )( value.toLowerCase().replace( /[\s_]+/g, '-' ).replace( /[^a-z0-9-]/g, '' ) );
						},
					} ),
					el( 'div', null, el( c.Button, { variant: 'secondary', size: 'compact', ref: copy }, __( 'Copy link', 'astra-child' ) ) )
				) : null,
				check( 'time', __( 'After some seconds on the page', 'astra-child' ) ),
				all.time ? el( 'div', { style: { paddingLeft: '28px' } },
					el( c.TextControl, {
						__next40pxDefaultSize: true,
						__nextHasNoMarginBottom: true,
						type: 'number',
						min: 0,
						max: 3600,
						label: __( 'Seconds', 'astra-child' ),
						value: all.seconds,
						onChange: function ( value ) {
							set( 'seconds' )( Math.max( 0, Math.min( 3600, parseInt( value, 10 ) || 0 ) ) );
						},
					} )
				) : null,
				all.exit || all.click || all.time ? null : el( c.Notice, { status: 'warning', isDismissible: false }, __( 'Tick at least one, or the popup never opens.', 'astra-child' ) )
			),
			el( Section, { title: __( 'After the visitor closes it', 'astra-child' ) },
				radio( 'again', __( 'After the visitor closes it', 'astra-child' ), [
					{ value: 'always', label: __( 'Show it again on every page visit', 'astra-child' ) },
					{ value: 'day', label: __( 'Show it again after 24 hours', 'astra-child' ) },
					{ value: 'never', label: __( 'Never show it again', 'astra-child' ) },
				] ),
				all.click ? el( 'p', { style: { margin: 0, color: '#757575', fontSize: '12px' } }, __( 'A button always opens it.', 'astra-child' ) ) : null
			),
			el( Section, { title: __( 'Size', 'astra-child' ) },
				el( c.RangeControl, { __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, label: __( 'Width', 'astra-child' ), min: 280, max: 1400, step: 10, value: all.width, onChange: set( 'width' ) } ),
				el( c.RangeControl, { __next40pxDefaultSize: true, __nextHasNoMarginBottom: true, label: __( 'Space inside', 'astra-child' ), min: 0, max: 120, step: 4, value: all.space, onChange: set( 'space' ) } )
			),
			el( c.Button, { variant: 'secondary', href: ready ? kit.preview : undefined, target: '_blank', disabled: ! ready }, __( 'See it on the website', 'astra-child' ) ),
			ready ? null : el( 'p', { style: { margin: '8px 0 0', color: '#757575', fontSize: '12px' } }, __( 'Save the popup first.', 'astra-child' ) )
		);
	}

	wp.plugins.registerPlugin( 'kit-popup', { render: Settings, icon: null } );

	// The settings are the point of this screen: its panel is open and beside the popup from the start.
	wp.domReady( function () {
		var editor = wp.data.select( 'core/editor' );
		if ( editor.isEditorPanelOpened && ! editor.isEditorPanelOpened( 'kit-popup/kit-popup' ) ) {
			wp.data.dispatch( 'core/editor' ).toggleEditorPanelOpened( 'kit-popup/kit-popup' );
		}
		var screen = wp.data.dispatch( 'core/edit-post' );
		if ( screen && screen.openGeneralSidebar ) {
			screen.openGeneralSidebar( 'edit-post/document' );
		}
	} );
} )( window.wp );
