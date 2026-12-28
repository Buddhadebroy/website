<?php
/**
 * Website import: Appearance → Customize → Website Brand → Import website settings.
 *
 * The theme holds no website settings. Each converted website comes with one file,
 * theme/kadence-code/<site>/<site>-import.json.gz, made by the converter. Importing it in the Customizer:
 *
 *   1. saves the website's settings in the database (option astra_child_data_<site>): which CSS/JS each page loads,
 *      header, menu and mega menus, colours, fonts, buttons, drawings, shared sections;
 *   2. if ticked, creates the pages that do not exist yet (by slug) with their Kadence code. Existing pages are never
 *      changed (their content, links and edits stay) unless "Replace existing pages" is ticked too;
 *   3. selects the website (Website Brand);
 *   4. when the Customizer reloads: creates what is missing — Astra header settings, colours, fonts, buttons, logo,
 *      footer, shared sections, mega menus and the menu.
 *
 * Importing again (after a theme update) updates only the settings: page content is kept; Customizer, menu and mega
 * menu changes are kept unless "Reset" is ticked. The footer, mega menus and shared sections (patterns): their block
 * code comes in the import file ("patterns" part; the theme ZIP has none). Those nobody edited get the file's code on
 * import; edited ones only when "Update patterns" is ticked.
 * The file carries page code and scripts, so only users who may add any HTML (unfiltered_html) can import.
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/** The parts of the settings an import file may hold (the names Astra_Child_Brand::data() reads). */
function astra_child_import_parts() {
	return array( 'pages', 'scripts', 'inline-classes', 'svgs', 'tokens', 'fonts', 'buttons', 'theme', 'shared', 'header/menu', 'header/astra', 'patterns' );
}

/** The imported settings of a website: part => array (empty when it was never imported). */
function astra_child_imported_data( $slug ) {
	static $cache = array();
	if ( ! isset( $cache[ $slug ] ) ) {
		$list            = (array) get_option( 'astra_child_imported', array() );
		$data            = isset( $list[ $slug ] ) ? get_option( 'astra_child_data_' . $slug ) : array();
		$cache[ $slug ] = is_array( $data ) ? $data : array();
	}
	return $cache[ $slug ];
}

/**
 * Import a website from the text of an import file (JSON, gzip allowed).
 *
 * @param string $raw  File contents.
 * @param array  $args pages (bool, create the missing pages), overwrite (bool, also replace existing pages), products
 *                     (bool, replace the descriptions of existing WooCommerce products), patterns
 *                     (bool, update the footer, mega menus and shared sections to the theme's code, edited or not), select (bool, select the website), reset (bool, write the
 *                     Astra header, colours, fonts, buttons, the menu's sub items and the mega menus again).
 * @return array|WP_Error array( slug, label, pages => list of titles, products => list of titles ).
 */
function astra_child_import( $raw, $args = array() ) {
	$args = wp_parse_args(
		$args,
		array(
			'pages'     => false,
			'overwrite' => false,
			'products'  => false,
			'patterns'  => false,
			'select'    => true,
			'reset'  => false,
		)
	);
	if ( "\x1f\x8b" === substr( (string) $raw, 0, 2 ) ) {
		$raw = function_exists( 'gzdecode' ) ? @gzdecode( $raw ) : false; // phpcs:ignore WordPress.PHP.NoSilencedErrors
		if ( false === $raw ) {
			return new WP_Error( 'astra_child_import', __( 'The file could not be unpacked.', 'astra-child' ) );
		}
	}
	$file = json_decode( (string) $raw, true );
	if ( ! is_array( $file ) || 'astra-child-import' !== ( $file['format'] ?? '' ) || empty( $file['data'] ) || ! is_array( $file['data'] ) ) {
		return new WP_Error( 'astra_child_import', __( 'This is not a website import file (<site>-import.json.gz from the Kadence code folder).', 'astra-child' ) );
	}
	$slug   = (string) ( $file['site'] ?? '' );
	$brands = astra_child_brands();
	if ( ! preg_match( '/^[a-z0-9-]+$/', $slug ) || ! isset( $brands[ $slug ] ) || '' === $brands[ $slug ]['prefix'] ) {
		/* translators: %s: website slug */
		return new WP_Error( 'astra_child_import', sprintf( __( 'This theme does not have the website "%s" yet. Upload the newest Astra Child theme first, then import again.', 'astra-child' ), $slug ) );
	}
	$data = array();
	foreach ( astra_child_import_parts() as $part ) {
		if ( isset( $file['data'][ $part ] ) && is_array( $file['data'][ $part ] ) ) {
			$data[ $part ] = $file['data'][ $part ];
		}
	}
	if ( empty( $data['pages'] ) ) {
		return new WP_Error( 'astra_child_import', __( 'The import file has no page settings.', 'astra-child' ) );
	}
	update_option( 'astra_child_data_' . $slug, $data, false );
	$list          = (array) get_option( 'astra_child_imported', array() );
	$list[ $slug ] = (string) ( $file['version'] ?? '' );
	update_option( 'astra_child_imported', $list, true );

	// Pages, by slug: missing ones created; existing ones kept as they are (the user's content and links), replaced
	// only on request. Never duplicated.
	$done = array();
	if ( $args['pages'] && current_user_can( 'publish_pages' ) ) {
		// Parents first: a slug like "features/security" is the page "security" under the page "features".
		$pages = (array) ( $file['pages'] ?? array() );
		usort(
			$pages,
			function ( $a, $b ) {
				return substr_count( (string) ( $a['slug'] ?? '' ), '/' ) <=> substr_count( (string) ( $b['slug'] ?? '' ), '/' );
			}
		);
		foreach ( $pages as $page ) {
			$parts = array_values( array_filter( array_map( 'sanitize_title', explode( '/', (string) ( $page['slug'] ?? '' ) ) ) ) );
			$name  = $parts ? end( $parts ) : '';
			if ( '' === $name || ! isset( $page['content'] ) ) {
				continue;
			}
			$parent = 0;
			if ( count( $parts ) > 1 ) {
				$parent_page = get_page_by_path( implode( '/', array_slice( $parts, 0, -1 ) ) );
				$parent      = $parent_page ? (int) $parent_page->ID : 0;
			}
			if ( $parent ) {
				$found_page = get_page_by_path( implode( '/', $parts ), OBJECT, 'page' );
				$found      = $found_page ? array( (int) $found_page->ID ) : array();
			} else {
				$found = get_posts(
					array(
						'post_type'      => 'page',
						'name'           => $name,
						'post_status'    => 'any',
						'posts_per_page' => 1,
						'fields'         => 'ids',
					)
				);
			}
			if ( $found && ! $args['overwrite'] ) {
				continue;
			}
			$post  = array(
				'post_type'    => 'page',
				'post_title'   => sanitize_text_field( (string) ( $page['title'] ?? $name ) ),
				'post_name'    => $name,
				'post_status'  => 'publish',
				'post_content' => wp_slash( (string) $page['content'] ),
			);
			if ( $parent ) {
				$post['post_parent'] = $parent;
			}
			if ( $found ) {
				$post['ID'] = (int) $found[0];
			}
			$id = $found ? wp_update_post( $post, true ) : wp_insert_post( $post, true );
			if ( is_wp_error( $id ) ) {
				continue;
			}
			$done[] = $post['post_title'];
			if ( ! empty( $page['front'] ) ) {
				update_option( 'show_on_front', 'page' );
				update_option( 'page_on_front', (int) $id );
			}
		}
	}

	// WooCommerce products, by slug, only on request and only ones that exist: their description. Name, prices, plans and
	// every other setting stay. A description that is not the website's own is kept in the product's data.
	$products = array();
	if ( $args['products'] && post_type_exists( 'product' ) && current_user_can( 'edit_others_posts' ) ) {
		foreach ( (array) ( $file['products'] ?? array() ) as $item ) {
			$product = get_page_by_path( sanitize_title( (string) ( $item['slug'] ?? '' ) ), OBJECT, 'product' );
			$code    = (string) ( $item['content'] ?? '' );
			if ( ! $product || '' === $code || $code === $product->post_content ) {
				continue;
			}
			if ( '' !== $product->post_content && false === strpos( $product->post_content, '"kitPage"' ) ) {
				update_post_meta( $product->ID, '_astra_child_old_description', wp_slash( $product->post_content ) );
			}
			$id = wp_update_post(
				array(
					'ID'           => $product->ID,
					'post_content' => wp_slash( $code ),
				),
				true
			);
			if ( ! is_wp_error( $id ) ) {
				$products[] = $product->post_title;
			}
		}
	}

	if ( $args['select'] ) {
		set_theme_mod( 'astra_child_brand', $slug );
	}
	$prefix = $brands[ $slug ]['prefix'];
	if ( $args['reset'] ) {
		foreach ( array( 'astra', 'fonts', 'buttons' ) as $part ) {
			delete_option( $prefix . '_' . $part . '_done' );
		}
	}
	// The rest needs the website's runtime with the new settings: on the next admin page (setup_pending()).
	astra_child_queue_setup( $slug, 1 | ( $args['reset'] ? 2 : 0 ) | ( $args['patterns'] ? 4 : 0 ) );

	return array(
		'slug'  => $slug,
		'label' => $brands[ $slug ]['label'],
		'pages' => $done,
		'products' => $products,
	);
}

/**
 * Queue the setup of a website for the next admin page. Flags: 1 create what is missing and refresh the patterns
 * nobody edited, 2 reset (Astra header, colours, fonts, buttons, menu and every pattern), 4 refresh every pattern
 * (footer, mega menus, shared sections), edited or not. Flags of earlier requests are kept.
 */
function astra_child_queue_setup( $slug, $flags ) {
	$pending          = (array) get_option( 'astra_child_setup_pending', array() );
	$pending[ $slug ] = (int) ( $pending[ $slug ] ?? 0 ) | (int) $flags;
	update_option( 'astra_child_setup_pending', $pending, false );
}

/*
 * A new theme version (uploaded ZIP): its pattern files may be newer. The selected website's patterns that nobody
 * edited get the new code on the next admin page; edited ones and every page stay as they are.
 */
add_action(
	'admin_init',
	static function () {
		$version = astra_child_version();
		if ( get_option( 'astra_child_theme_version' ) === $version || ! current_user_can( 'edit_theme_options' ) ) {
			return;
		}
		update_option( 'astra_child_theme_version', $version, true );
		$active = Astra_Child_Brand::active();
		if ( $active && isset( ( (array) get_option( 'astra_child_imported', array() ) )[ $active->slug ] ) ) {
			astra_child_queue_setup( $active->slug, 1 );
		}
	},
	15
);

/** Create what an imported website still misses (header settings, footer, shared sections, menu …). */
function astra_child_setup_pending() {
	$pending = (array) get_option( 'astra_child_setup_pending', array() );
	if ( ! $pending || ! current_user_can( 'edit_theme_options' ) ) {
		return;
	}
	$active = Astra_Child_Brand::active();
	// The header, menu and mega menus belong to the selected website; the others wait until they are selected.
	if ( ! $active || empty( $pending[ $active->slug ] ) ) {
		return;
	}
	$flags    = (int) $pending[ $active->slug ];
	$reset    = (bool) ( $flags & 2 );
	$patterns = (bool) ( $flags & 4 );
	$created  = array_merge( $active->setup_header( true, $reset, $patterns ), $active->setup_shared( $reset || $patterns ) );
	update_option( $active->prefix . '_header_done', 1, false );
	update_option( $active->prefix . '_shared_done', 1, false );
	unset( $pending[ $active->slug ] );
	update_option( 'astra_child_setup_pending', $pending, false );
	set_transient( 'astra_child_import_created', $created, 300 );
}
add_action( 'admin_init', 'astra_child_setup_pending', 20 );

/* The import, called by the Customizer control (POST, the file as "import"). */
add_action(
	'rest_api_init',
	static function () {
		register_rest_route(
			'astra-child/v1',
			'/import',
			array(
				'methods'             => 'POST',
				'permission_callback' => static function () {
					return current_user_can( 'edit_theme_options' ) && current_user_can( 'unfiltered_html' );
				},
				'callback'            => static function ( $request ) {
					$upload = $request->get_file_params()['import'] ?? null;
					if ( ! is_array( $upload ) || UPLOAD_ERR_OK !== (int) $upload['error'] || ! is_uploaded_file( $upload['tmp_name'] ) || (int) $upload['size'] > 64 * MB_IN_BYTES ) {
						return new WP_Error( 'astra_child_import', __( 'No file was uploaded (it may be larger than the server allows).', 'astra-child' ), array( 'status' => 400 ) );
					}
					$result = astra_child_import(
						(string) file_get_contents( $upload['tmp_name'] ), // phpcs:ignore WordPress.WP.AlternativeFunctions
						array(
							'pages'     => rest_sanitize_boolean( $request['pages'] ) || rest_sanitize_boolean( $request['overwrite'] ),
							'overwrite' => rest_sanitize_boolean( $request['overwrite'] ),
							'products'  => rest_sanitize_boolean( $request['products'] ),
							'patterns'  => rest_sanitize_boolean( $request['patterns'] ),
							'select'    => true,
							'reset'  => rest_sanitize_boolean( $request['reset'] ),
						)
					);
					if ( is_wp_error( $result ) ) {
						$result->add_data( array( 'status' => 400 ) );
						return $result;
					}
					/* translators: %d: number of products */
					$products = $result['products'] ? sprintf( _n( '%d product description replaced. ', '%d product descriptions replaced. ', count( $result['products'] ), 'astra-child' ), count( $result['products'] ) ) : '';
					return array(
						/* translators: 1: website name, 2: number of pages */
						'message' => $products . $result['pages'] ? sprintf( __( '%1$s imported, with %2$d pages. Reloading…', 'astra-child' ), $result['label'], count( $result['pages'] ) ) : sprintf( __( '%s imported. Reloading…', 'astra-child' ), $result['label'] ),
					);
				},
			)
		);
	}
);

/* Customize → Website Brand: the import control. */
add_action(
	'customize_register',
	static function ( $wp_customize ) {
		if ( ! current_user_can( 'unfiltered_html' ) || ! $wp_customize->get_section( 'astra_child_brand_section' ) ) {
			return;
		}
		$wp_customize->add_setting(
			'astra_child_import',
			array(
				'type'              => 'option',
				'capability'        => 'unfiltered_html',
				'sanitize_callback' => '__return_empty_string',
			)
		);
		$wp_customize->add_control(
			new WP_Customize_Control(
				$wp_customize,
				'astra_child_import',
				array(
					'section'     => 'astra_child_brand_section',
					'priority'    => 20,
					'type'        => 'hidden',
					'label'       => __( 'Import website settings', 'astra-child' ),
					'description' => __( 'The website\'s <site>-import.json.gz from its Kadence code folder: header, menu, colours, fonts, buttons and page settings. Import again after every update.', 'astra-child' ),
				)
			)
		);
	}
);

/* The control's file field and button (the setting above only places it). */
add_action(
	'customize_controls_enqueue_scripts',
	static function () {
		if ( ! current_user_can( 'unfiltered_html' ) ) {
			return;
		}
		$imported = array_intersect_key( wp_list_pluck( astra_child_brands(), 'label' ), (array) get_option( 'astra_child_imported', array() ) );
		$created  = get_transient( 'astra_child_import_created' );
		delete_transient( 'astra_child_import_created' );
		wp_enqueue_script( 'astra-child-import', get_stylesheet_directory_uri() . '/assets/kit/import.js', array( 'customize-controls', 'wp-api-fetch' ), astra_child_version(), true );
		wp_localize_script(
			'astra-child-import',
			'ASTRA_CHILD_IMPORT',
			array(
				'imported' => $imported ? __( 'Imported: ', 'astra-child' ) . implode( ', ', $imported ) : __( 'No website imported yet.', 'astra-child' ),
				'created'  => is_array( $created ) && $created ? __( 'Created: ', 'astra-child' ) . implode( ', ', $created ) : '',
				'pages'    => __( 'Also create the pages that do not exist yet (existing pages are not changed)', 'astra-child' ),
				'patterns' => __( 'Update the footer, mega menus and shared sections to the code in this import file, even if they were edited', 'astra-child' ),
				'overwrite' => __( 'Replace existing pages with the website\'s code (your page edits and links are lost)', 'astra-child' ),
				'products' => __( 'Replace the descriptions of existing WooCommerce products with the website\'s (prices, plans and settings stay; your edits in these descriptions are lost)', 'astra-child' ),
				'reset'    => __( 'Reset the Astra header, colours, fonts, buttons, menu and mega menus to the website\'s', 'astra-child' ),
				'button'   => __( 'Import', 'astra-child' ),
				'busy'     => __( 'Importing…', 'astra-child' ),
			)
		);
	}
);
