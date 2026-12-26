<?php
/**
 * Popups: Appearance → Popups (after Mega Menus), for every brand with a prefix. A popup is built with blocks, like a
 * page; "Popup settings" beside it (assets/kit/popup-editor.js) say:
 *
 *   where   every page, only the chosen pages, or every page except the chosen ones
 *   when    the visitor is about to leave, a button with the popup's link is clicked, after some seconds (any of them)
 *   again   what happens once the visitor has seen it: every page visit, after 24 hours, never. A button always opens it.
 *   size    width and inner space
 *
 * Post type <prefix>_popup, settings in one meta _<prefix>_popup. A page prints only the popups that belong to it, as
 * closed <dialog>s at its end (assets/kit/popup.css, popup.js); a page without popups loads nothing. The browser shows
 * an open <dialog> above the whole page, so no part of the page can cut it off or cover it.
 *
 * A brand's own popups: brand.json "popups" (key => title, settings), block code in brands/<brand>/popups/<key>.html.
 * Each is created once; after that it belongs to the site (edited or deleted, it is never written again).
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/** The selected brand's popup post type (vp_popup …), or '': no prefix, or a standalone brand. */
function astra_child_popup_type() {
	$brand = astra_child_brands()[ astra_child_active_brand() ] ?? null;
	return $brand && ! $brand['standalone'] && '' !== $brand['prefix'] ? $brand['prefix'] . '_popup' : '';
}

/** A popup's settings, complete and safe, from anything (a saved meta, the editor, brand.json). */
function astra_child_popup_settings( $value ) {
	$value  = is_array( $value ) ? $value : array();
	$choice = static function ( $key, array $allowed ) use ( $value ) {
		return in_array( $value[ $key ] ?? null, $allowed, true ) ? $value[ $key ] : $allowed[0];
	};
	$number = static function ( $key, $default, $min, $max ) use ( $value ) {
		return is_numeric( $value[ $key ] ?? null ) ? max( $min, min( $max, (int) $value[ $key ] ) ) : $default;
	};
	return array(
		'where'   => $choice( 'where', array( 'all', 'only', 'except' ) ),
		// Page and post IDs, or "type:<post type>" for all of a kind.
		'pages'   => array_values( array_unique( preg_grep( '/^(\d+|type:[a-z0-9_-]+)$/', array_map( 'strval', array_filter( (array) ( $value['pages'] ?? array() ), 'is_scalar' ) ) ) ) ),
		'exit'    => (bool) ( $value['exit'] ?? true ),
		'click'   => (bool) ( $value['click'] ?? false ),
		'time'    => (bool) ( $value['time'] ?? false ),
		'seconds' => $number( 'seconds', 10, 0, 3600 ),
		// The buttons' link, without "#". Empty: popup-<ID>.
		'link'    => sanitize_title( (string) ( $value['link'] ?? '' ) ),
		'again'   => $choice( 'again', array( 'day', 'always', 'never' ) ),
		'width'   => $number( 'width', 640, 280, 1400 ),
		'space'   => $number( 'space', 40, 0, 120 ),
	);
}

/** The settings of a popup post, its link always filled in. */
function astra_child_popup_get( $id ) {
	$settings = astra_child_popup_settings( get_post_meta( $id, '_' . get_post_type( $id ), true ) );
	if ( '' === $settings['link'] ) {
		$settings['link'] = 'popup-' . (int) $id;
	}
	return $settings;
}

/* The menu entry: after Mega Menus, which are registered at the default priority. */
add_action(
	'init',
	static function () {
		$type = astra_child_popup_type();
		if ( '' === $type ) {
			return;
		}
		register_post_type(
			$type,
			array(
				'labels'          => array(
					'name'               => __( 'Popups', 'astra-child' ),
					'singular_name'      => __( 'Popup', 'astra-child' ),
					'add_new'            => __( 'Add New Popup', 'astra-child' ),
					'add_new_item'       => __( 'Add New Popup', 'astra-child' ),
					'edit_item'          => __( 'Edit Popup', 'astra-child' ),
					'all_items'          => __( 'Popups', 'astra-child' ),
					'search_items'       => __( 'Search Popups', 'astra-child' ),
					'not_found'          => __( 'No popups yet.', 'astra-child' ),
					'not_found_in_trash' => __( 'No popups in the bin.', 'astra-child' ),
				),
				'public'          => false,
				'show_ui'         => true,
				'show_in_menu'    => 'themes.php',
				'show_in_rest'    => true,
				'supports'        => array( 'title', 'editor', 'revisions', 'custom-fields' ),
				// Shown on whole parts of the website: for those who may edit pages.
				'capability_type' => 'page',
				'map_meta_cap'    => true,
			)
		);
		$text = array( 'type' => 'string' );
		$bool = array( 'type' => 'boolean' );
		$int  = array( 'type' => 'integer' );
		register_post_meta(
			$type,
			'_' . $type,
			array(
				'type'              => 'object',
				'single'            => true,
				'default'           => astra_child_popup_settings( array() ),
				'sanitize_callback' => 'astra_child_popup_settings',
				'auth_callback'     => static function ( $allowed, $key, $id ) {
					return current_user_can( 'edit_post', $id );
				},
				'show_in_rest'      => array(
					'schema' => array(
						'type'                 => 'object',
						'additionalProperties' => false,
						'properties'           => array(
							'where'   => $text,
							'pages'   => array(
								'type'  => 'array',
								'items' => $text,
							),
							'exit'    => $bool,
							'click'   => $bool,
							'time'    => $bool,
							'seconds' => $int,
							'link'    => $text,
							'again'   => $text,
							'width'   => $int,
							'space'   => $int,
						),
					),
				),
			)
		);
	},
	11
);

/* ------------------------------------------------------------------ Website */

/** Does a popup with these settings belong to the page being shown? */
function astra_child_popup_here( array $settings ) {
	if ( 'all' === $settings['where'] ) {
		return true;
	}
	$here = array();
	if ( is_singular() || ( is_home() && ! is_front_page() ) ) {
		$here[] = (string) get_queried_object_id();
	}
	if ( is_singular() ) {
		$here[] = 'type:' . get_post_type();
	} elseif ( function_exists( 'is_shop' ) && is_shop() ) {
		$here[] = (string) wc_get_page_id( 'shop' );
	}
	return ( 'only' === $settings['where'] ) === (bool) array_intersect( $here, $settings['pages'] );
}

/** The popup somebody who may edit it wants to see ("See it on the website"), or 0. */
function astra_child_popup_preview() {
	$id = absint( $_GET['popup_preview'] ?? 0 ); // phpcs:ignore WordPress.Security.NonceVerification -- shows only.
	return $id && '' !== astra_child_popup_type() && get_post_type( $id ) === astra_child_popup_type() && current_user_can( 'edit_post', $id ) ? $id : 0;
}

/** This page's popups, newest first: array of array( post, settings ). */
function astra_child_popups() {
	static $list = null;
	if ( null !== $list ) {
		return $list;
	}
	$list    = array();
	$type    = astra_child_popup_type();
	$preview = astra_child_popup_preview();
	if ( '' === $type ) {
		return $list;
	}
	$posts = $preview ? array( get_post( $preview ) ) : get_posts(
		array(
			'post_type'   => $type,
			'numberposts' => 50,
		)
	);
	foreach ( $posts as $post ) {
		$settings = astra_child_popup_get( $post->ID );
		if ( $preview || ( ( $settings['exit'] || $settings['click'] || $settings['time'] ) && astra_child_popup_here( $settings ) ) ) {
			$list[] = array( $post, $settings );
		}
	}
	return $list;
}

add_action(
	'wp_enqueue_scripts',
	static function () {
		if ( ! astra_child_popups() ) {
			return;
		}
		wp_enqueue_style( 'astra-child-kit-popup', astra_child_kit_url( 'popup.css' ), array(), astra_child_kit_ver( 'popup.css' ) );
		wp_style_add_data( 'astra-child-kit-popup', 'path', get_stylesheet_directory() . '/assets/kit/popup.css' );
		wp_enqueue_script( 'astra-child-kit-popup', astra_child_kit_url( 'popup.js' ), array(), astra_child_kit_ver( 'popup.js' ), true );
		$active = Astra_Child_Brand::active();
		if ( $active ) {
			foreach ( astra_child_popups() as $popup ) {
				$active->enqueue_graphics( $popup[0]->post_content );
			}
		}
	},
	22
);

/** A popup's blocks as HTML. Its pictures and videos load when it opens, not with the page. */
function astra_child_popup_html( $content ) {
	$html = do_shortcode( $GLOBALS['wp_embed']->autoembed( do_blocks( (string) $content ) ) );
	$tags = new WP_HTML_Tag_Processor( $html );
	while ( $tags->next_tag() ) {
		if ( in_array( $tags->get_tag(), array( 'IMG', 'IFRAME' ), true ) ) {
			$tags->set_attribute( 'loading', 'lazy' );
			$tags->remove_attribute( 'fetchpriority' );
		}
	}
	return $tags->get_updated_html();
}

/* Printed before the footer's styles and scripts, so what the popups' blocks need is still added to them. */
add_action(
	'wp_footer',
	static function () {
		$preview = astra_child_popup_preview();
		foreach ( astra_child_popups() as $popup ) {
			list( $post, $settings ) = $popup;
			$data = array(
				'id'    => $post->ID,
				'link'  => $settings['link'],
				'again' => $settings['again'],
				'exit'  => $settings['exit'] && ! is_customize_preview(),
				'click' => $settings['click'],
				'time'  => $settings['time'] && ! is_customize_preview() ? $settings['seconds'] : false,
				'show'  => (bool) $preview,
			);
			printf(
				'<dialog class="kit-popup" id="kit-popup-%1$d" aria-label="%2$s" data-kit-popup="%3$s"><div class="kit-popup-box" style="--popup-width:%4$dpx;--popup-space:%5$dpx" tabindex="-1"><div class="kit-popup-in">%6$s</div><button type="button" class="kit-popup-x" data-popup-close aria-label="%7$s"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div></dialog>' . "\n",
				(int) $post->ID,
				esc_attr( $post->post_title ),
				esc_attr( wp_json_encode( $data ) ),
				(int) $settings['width'],
				(int) $settings['space'],
				astra_child_popup_html( $post->post_content ), // phpcs:ignore WordPress.Security.EscapeOutput -- rendered blocks.
				esc_attr__( 'Close', 'astra-child' )
			);
		}
	},
	1
);

/* -------------------------------------------------------------------- Admin */

/* Popup settings beside the editor. */
add_action(
	'enqueue_block_editor_assets',
	static function () {
		$type = astra_child_popup_type();
		$post = get_post();
		if ( '' === $type || ! $post || $post->post_type !== $type ) {
			return;
		}
		$kinds = array();
		foreach ( get_post_types( array( 'public' => true ), 'objects' ) as $kind ) {
			if ( 'attachment' !== $kind->name ) {
				$kinds[] = array(
					'value' => 'type:' . $kind->name,
					/* translators: %s: a kind of content: Pages, Posts, Products … */
					'label' => sprintf( __( 'All %s', 'astra-child' ), $kind->labels->name ),
				);
			}
		}
		wp_enqueue_script( 'astra-child-popup-editor', astra_child_kit_url( 'popup-editor.js' ), array( 'wp-plugins', 'wp-editor', 'wp-components', 'wp-data', 'wp-element', 'wp-api-fetch', 'wp-url', 'wp-compose', 'wp-i18n', 'wp-dom-ready' ), astra_child_kit_ver( 'popup-editor.js' ), true );
		wp_add_inline_script(
			'astra-child-popup-editor',
			'window.KIT_POPUP=' . wp_json_encode(
				array(
					'meta'    => '_' . $type,
					'kinds'   => $kinds,
					'preview' => add_query_arg( 'popup_preview', $post->ID, home_url( '/' ) ),
				)
			) . ';',
			'before'
		);
	}
);

/* The editor's page looks like the open popup (popup-editor.js gives it the popup's size). */
add_action(
	'enqueue_block_assets',
	static function () {
		$post = is_admin() ? get_post() : null;
		if ( ! $post || '' === astra_child_popup_type() || $post->post_type !== astra_child_popup_type() ) {
			return;
		}
		wp_enqueue_style( 'astra-child-kit-popup', astra_child_kit_url( 'popup.css' ), array(), astra_child_kit_ver( 'popup.css' ) );
	}
);

/* The list: each popup's settings in words, and a link that shows it on the website. */
add_action(
	'admin_init',
	static function () {
		$type = astra_child_popup_type();
		if ( '' === $type ) {
			return;
		}
		add_filter(
			"manage_{$type}_posts_columns",
			static function ( $columns ) {
				$date = $columns['date'] ?? '';
				unset( $columns['date'] );
				return $columns + array(
					'popup_where' => __( 'Shows on', 'astra-child' ),
					'popup_when'  => __( 'Opens', 'astra-child' ),
					'popup_again' => __( 'Shows again', 'astra-child' ),
					'date'        => $date,
				);
			}
		);
		add_action(
			"manage_{$type}_posts_custom_column",
			static function ( $column, $id ) {
				$settings = astra_child_popup_get( $id );
				$out      = array();
				if ( 'popup_where' === $column ) {
					$names = array();
					foreach ( 'all' === $settings['where'] ? array() : $settings['pages'] as $page ) {
						$kind = 0 === strpos( $page, 'type:' ) ? get_post_type_object( substr( $page, 5 ) ) : null;
						/* translators: %s: a kind of content: Pages, Posts, Products … */
						$names[] = $kind ? sprintf( __( 'All %s', 'astra-child' ), $kind->labels->name ) : get_the_title( (int) $page );
					}
					$names = implode( ', ', array_filter( $names ) );
					if ( 'only' === $settings['where'] ) {
						$out[] = '' !== $names ? $names : __( 'No page chosen yet', 'astra-child' );
					} else {
						/* translators: %s: page names */
						$out[] = '' !== $names ? sprintf( __( 'Every page except %s', 'astra-child' ), $names ) : __( 'Every page', 'astra-child' );
					}
				} elseif ( 'popup_when' === $column ) {
					if ( $settings['exit'] ) {
						$out[] = __( 'When the visitor is about to leave', 'astra-child' );
					}
					if ( $settings['click'] ) {
						/* translators: %s: the button's link */
						$out[] = sprintf( __( 'Button with the link #%s', 'astra-child' ), $settings['link'] );
					}
					if ( $settings['time'] ) {
						/* translators: %d: seconds */
						$out[] = sprintf( _n( 'After %d second', 'After %d seconds', $settings['seconds'], 'astra-child' ), $settings['seconds'] );
					}
				} elseif ( 'popup_again' === $column ) {
					$again = array(
						'always' => __( 'Every page visit', 'astra-child' ),
						'day'    => __( 'After 24 hours', 'astra-child' ),
						'never'  => __( 'Never', 'astra-child' ),
					);
					$out[] = $again[ $settings['again'] ];
				}
				echo implode( '<br>', array_map( 'esc_html', $out ) ); // phpcs:ignore WordPress.Security.EscapeOutput -- escaped here.
			},
			10,
			2
		);
		add_filter(
			'post_row_actions',
			static function ( $actions, $post ) use ( $type ) {
				return $post->post_type !== $type || 'trash' === $post->post_status ? $actions : $actions + array(
					'popup_preview' => '<a href="' . esc_url( add_query_arg( 'popup_preview', $post->ID, home_url( '/' ) ) ) . '" target="_blank">' . esc_html__( 'See it on the website', 'astra-child' ) . '</a>',
				);
			},
			10,
			2
		);
	}
);

/* The brand's own popups, each created once. */
add_action(
	'admin_init',
	static function () {
		$type  = astra_child_popup_type();
		$brand = astra_child_brands()[ astra_child_active_brand() ] ?? null;
		if ( '' === $type || ! $brand['popups'] || ! current_user_can( 'edit_theme_options' ) ) {
			return;
		}
		$done = (array) get_option( $type . 's_made', array() );
		foreach ( array_diff_key( $brand['popups'], array_flip( $done ) ) as $key => $popup ) {
			$file = $brand['dir'] . '/popups/' . sanitize_key( $key ) . '.html';
			if ( ! is_readable( $file ) ) {
				continue;
			}
			$id = wp_insert_post(
				array(
					'post_type'    => $type,
					'post_status'  => 'publish',
					'post_title'   => (string) ( $popup['title'] ?? $key ),
					'post_content' => wp_slash( (string) file_get_contents( $file ) ), // phpcs:ignore WordPress.WP.AlternativeFunctions
				)
			);
			if ( $id && ! is_wp_error( $id ) ) {
				update_post_meta( $id, '_' . $type, astra_child_popup_settings( $popup['settings'] ?? array() ) );
				$done[] = $key;
				update_option( $type . 's_made', $done, false );
			}
		}
	},
	21
);
