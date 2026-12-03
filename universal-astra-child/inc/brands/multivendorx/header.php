<?php
/**
 * The site's header, menu, mega menus and footer in WordPress, from data/header/ (made by the builder):
 *
 *   Header      Astra's own header: Appearance → Customize → Header Builder. data/header/astra.json holds the
 *               Customizer values taken from the site: top bar (HTML 1), icon links (HTML 2), main button
 *               (Button 1), logo, heights, colours and menu font. They are written once, then they are yours.
 *   Mega menus  Appearance → Mega Menus: one post per mega menu. You add them: paste kadence/mega-menus/<name>.html
 *               (delivered next to the zip) in the Code editor. A top-level menu item shows one: Appearance → Menus
 *               → open the item → "Mega menu". Phones show the item's sub items instead.
 *   Menu        You add it in Appearance → Menus (GUIDE.md lists the items) and set it as Primary and Mobile Menu.
 *   Footer      "MultiVendorX Footer" synced pattern (inc/layout.php prints it).
 *
 * The look Astra has no setting for (rounded bar, shadow, sticky, the mega panels) is the site CSS:
 * assets/kit/header-site.css (the site's header rules on Astra's markup) and assets/kit/header.css.
 *
 * On activation the theme sets up Astra's header settings, the logo and the footer (never changed after that, so your
 * edits are kept). The menu and the mega menus are yours to add; only the local dev site creates them
 * (mvx_setup_header( true ), tools/dev/setup.sh).
 *
 * @package UniversalAstraChild
 */

defined( 'ABSPATH' ) || exit;

/* ---------- Mega Menu posts ---------- */

add_action(
	'init',
	function () {
		register_post_type(
			'mvx_mega',
			array(
				'labels'       => array(
					'name'          => __( 'Mega Menus', 'universal-astra-child' ),
					'singular_name' => __( 'Mega Menu', 'universal-astra-child' ),
					'add_new_item'  => __( 'Add New Mega Menu', 'universal-astra-child' ),
					'edit_item'     => __( 'Edit Mega Menu', 'universal-astra-child' ),
					'all_items'     => __( 'Mega Menus', 'universal-astra-child' ),
				),
				'public'       => false,
				'show_ui'      => true,
				'show_in_menu' => 'themes.php',
				'show_in_rest' => true,
				'supports'     => array( 'title', 'editor', 'revisions' ),
				'map_meta_cap' => true,
			)
		);
	}
);

/** The Mega Menu post made from patterns/multivendorx/mega/<key>.html, or null. */
function mvx_mega_post( $key ) {
	$found = get_posts(
		array(
			'post_type'      => 'mvx_mega',
			'post_status'    => array( 'publish', 'draft', 'private' ),
			'meta_key'       => '_mvx_mega_key', // phpcs:ignore WordPress.DB.SlowDBQuery
			'meta_value'     => $key, // phpcs:ignore WordPress.DB.SlowDBQuery
			'posts_per_page' => 1,
			'no_found_rows'  => true,
		)
	);
	return $found ? $found[0] : null;
}

/** The site's panel classes of a mega menu ("mega", "mega mega-features" …). */
function mvx_mega_class( $id ) {
	$class = (string) get_post_meta( $id, '_mvx_mega_class', true );
	if ( '' === $class ) {
		// A mega menu added by hand: the site's panel class from the menu data, by its title.
		$title = strtolower( trim( (string) get_the_title( $id ) ) );
		foreach ( (array) ( mvx_data( 'header/menu' )['megas'] ?? array() ) as $mega ) {
			if ( strtolower( (string) $mega['title'] ) === $title ) {
				$class = (string) ( $mega['className'] ?? '' );
			}
		}
	}
	return '' !== $class ? $class : 'mega';
}

/** A mega menu as HTML: its blocks inside the site's panel element. */
function mvx_mega_html( $id ) {
	$content = do_shortcode( do_blocks( (string) get_post_field( 'post_content', $id ) ) );
	return '<div class="' . esc_attr( mvx_mega_class( $id ) . ' kit-mega-panel' ) . '">' . $content . '</div>';
}

/* ---------- Helpers ---------- */

/** A post of a type by its exact title (any status), or null. */
function mvx_post_by_title( $type, $title ) {
	$found = get_posts(
		array(
			'post_type'      => $type,
			'title'          => $title,
			'post_status'    => array( 'publish', 'draft', 'private' ),
			'posts_per_page' => 1,
			'no_found_rows'  => true,
		)
	);
	return $found ? $found[0] : null;
}

/** Block code from patterns/multivendorx/<name>.html (footer, mega/<key>), or ''. */
function mvx_header_file( $name ) {
	$file = MVX_PATTERNS_DIR . '/' . $name . '.html';
	return file_exists( $file ) ? (string) file_get_contents( $file ) : ''; // phpcs:ignore WordPress.WP.AlternativeFunctions
}

/** Root-relative link from the builder (/pricing/) → full link of this site. */
function mvx_link( $url ) {
	$url = (string) $url;
	return ( '/' === substr( $url, 0, 1 ) && '//' !== substr( $url, 0, 2 ) ) ? home_url( $url ) : $url;
}

/** The same for every href/src and "url" value in Customizer settings. */
function mvx_links_in( $value, $key = '' ) {
	if ( is_array( $value ) ) {
		foreach ( $value as $k => $v ) {
			$value[ $k ] = mvx_links_in( $v, (string) $k );
		}
		return $value;
	}
	if ( ! is_string( $value ) ) {
		return $value;
	}
	if ( 'url' === $key ) {
		return mvx_link( $value );
	}
	return (string) preg_replace_callback(
		'#\b(href|src)="(/(?!/)[^"]*)"#',
		function ( $m ) {
			return $m[1] . '="' . esc_url( home_url( $m[2] ) ) . '"';
		},
		$value
	);
}

/** Menu item fields for a link: the page it points to when there is one, else a custom link. */
function mvx_menu_item_args( $title, $url ) {
	$args = array(
		'menu-item-title'  => $title,
		'menu-item-status' => 'publish',
	);
	$page = 0;
	if ( '/' === substr( $url, 0, 1 ) && '//' !== substr( $url, 0, 2 ) && ! wp_parse_url( $url, PHP_URL_FRAGMENT ) ) {
		$path = trim( (string) wp_parse_url( $url, PHP_URL_PATH ), '/' );
		if ( '' === $path ) {
			$page = 'page' === get_option( 'show_on_front' ) ? (int) get_option( 'page_on_front' ) : 0;
		} else {
			$found = get_page_by_path( $path );
			$page  = $found ? $found->ID : 0;
		}
	}
	if ( $page ) {
		$args['menu-item-type']      = 'post_type';
		$args['menu-item-object']    = 'page';
		$args['menu-item-object-id'] = $page;
	} else {
		$args['menu-item-type'] = 'custom';
		$args['menu-item-url']  = '#' === $url ? '#' : mvx_link( $url );
	}
	return $args;
}

/* ---------- Setup ---------- */

/** What is still missing: list of names. */
function mvx_header_missing() {
	$theme   = mvx_data( 'theme' );
	$missing = array();
	// The menu and mega menus are added by hand (GUIDE.md), so only the footer is checked.
	$footer = (string) ( $theme['footerPattern'] ?? '' );
	if ( $footer && '' !== mvx_header_file( 'footer' ) && ! mvx_post_by_title( 'wp_block', $footer ) ) {
		$missing[] = $footer;
	}
	return $missing;
}

/** The logo image of the theme in the Media Library (added once). Returns its ID or 0. */
function mvx_logo_id( $src ) {
	$found = get_posts(
		array(
			'post_type'      => 'attachment',
			'post_status'    => 'inherit',
			'meta_key'       => '_mvx_logo', // phpcs:ignore WordPress.DB.SlowDBQuery
			'meta_value'     => $src, // phpcs:ignore WordPress.DB.SlowDBQuery
			'posts_per_page' => 1,
			'fields'         => 'ids',
		)
	);
	if ( $found ) {
		return (int) $found[0];
	}
	$file = MVX_DIR . '/' . ltrim( $src, '/' );
	if ( ! $src || ! file_exists( $file ) ) {
		return 0;
	}
	$upload = wp_upload_bits( basename( $file ), null, (string) file_get_contents( $file ) ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	if ( ! empty( $upload['error'] ) ) {
		return 0;
	}
	$type = wp_check_filetype( $upload['file'] );
	$id   = wp_insert_attachment(
		array(
			'post_mime_type' => $type['type'],
			'post_title'     => 'MultiVendorX logo',
			'post_status'    => 'inherit',
		),
		$upload['file']
	);
	if ( ! $id || is_wp_error( $id ) ) {
		return 0;
	}
	// Only the size, no thumbnails: the logo is shown at its full size.
	$size = function_exists( 'wp_getimagesize' ) ? wp_getimagesize( $upload['file'] ) : getimagesize( $upload['file'] );
	wp_update_attachment_metadata(
		$id,
		array(
			'width'  => $size ? (int) $size[0] : 0,
			'height' => $size ? (int) $size[1] : 0,
			'file'   => _wp_relative_upload_path( $upload['file'] ),
		)
	);
	update_post_meta( $id, '_mvx_logo', $src );
	return (int) $id;
}

/** Astra's Customizer settings and the logo from the site (once). */
function mvx_setup_astra() {
	$data = mvx_data( 'header/astra' );
	if ( empty( $data['settings'] ) || get_option( 'mvx_astra_done' ) ) {
		return false;
	}
	$settings = (array) mvx_links_in( (array) $data['settings'] );
	$current  = get_option( 'astra-settings' );
	update_option( 'astra-settings', array_merge( is_array( $current ) ? $current : array(), $settings ) );
	// The site's 9 main colours as Astra's global colours (Customize → Global → Colors); the blocks use them.
	if ( ! empty( $data['palette'] ) && 9 === count( (array) $data['palette'] ) ) {
		$palettes = get_option( 'astra-color-palettes' );
		$palettes = is_array( $palettes ) ? $palettes : array( 'palettes' => array() );
		$palettes['currentPalette']          = 'palette_1';
		$palettes['palettes']['palette_1'] = array_values( array_map( 'sanitize_hex_color', (array) $data['palette'] ) );
		update_option( 'astra-color-palettes', $palettes );
		// Astra prints --ast-global-color-N from this setting (the option above is the Customizer's palette list).
		$astra                          = (array) get_option( 'astra-settings', array() );
		$astra['global-color-palette'] = array( 'palette' => $palettes['palettes']['palette_1'] );
		update_option( 'astra-settings', $astra );
	}
	if ( ! empty( $data['logo']['src'] ) ) {
		$logo = mvx_logo_id( (string) $data['logo']['src'] );
		if ( $logo ) {
			set_theme_mod( 'custom_logo', $logo );
			if ( ! empty( $data['logo']['alt'] ) ) {
				update_post_meta( $logo, '_wp_attachment_image_alt', sanitize_text_field( $data['logo']['alt'] ) );
			}
		}
	}
	update_option( 'mvx_astra_done', 1, false );
	return true;
}

/** Create what is missing. Returns the names created. */
function mvx_setup_header( $with_menu = false ) {
	$data    = mvx_data( 'header/menu' );
	$theme   = mvx_data( 'theme' );
	$created = array();

	// 1. Mega menus (Appearance → Mega Menus): only for the local dev site; you add them by hand.
	$mega_ids = array();
	foreach ( $with_menu ? (array) ( $data['megas'] ?? array() ) : array() as $key => $mega ) {
		$post = mvx_mega_post( $key );
		if ( $post ) {
			$mega_ids[ $key ] = $post->ID;
			continue;
		}
		$id = wp_insert_post(
			array(
				'post_type'    => 'mvx_mega',
				'post_title'   => (string) $mega['title'],
				'post_status'  => 'publish',
				'post_content' => wp_slash( mvx_header_file( 'mega/' . $key ) ),
			)
		);
		if ( $id && ! is_wp_error( $id ) ) {
			update_post_meta( $id, '_mvx_mega_key', $key );
			update_post_meta( $id, '_mvx_mega_class', (string) ( $mega['className'] ?? 'mega' ) );
			$mega_ids[ $key ] = $id;
			/* translators: %s: menu item title */
			$created[] = sprintf( __( '%s mega menu', 'universal-astra-child' ), $mega['title'] );
		}
	}

	// 2. The menu (Appearance → Menus), in Astra's Primary Menu and Mobile Menu locations.
	if ( $with_menu && ! empty( $data['menu'] ) && ! wp_get_nav_menu_object( 'MultiVendorX Menu' ) ) {
		$menu_id = wp_create_nav_menu( 'MultiVendorX Menu' );
		if ( ! is_wp_error( $menu_id ) ) {
			foreach ( (array) $data['menu'] as $item ) {
				$args = mvx_menu_item_args( (string) $item['title'], (string) $item['url'] );
				if ( ! empty( $item['classes'] ) ) {
					$args['menu-item-classes'] = (string) $item['classes'];
				}
				$item_id = wp_update_nav_menu_item( $menu_id, 0, $args );
				if ( is_wp_error( $item_id ) ) {
					continue;
				}
				if ( ! empty( $item['mega'] ) && ! empty( $mega_ids[ $item['mega'] ] ) ) {
					update_post_meta( $item_id, '_mvx_mega', (int) $mega_ids[ $item['mega'] ] );
				}
				foreach ( (array) ( $item['children'] ?? array() ) as $child ) {
					$child_args                          = mvx_menu_item_args( (string) $child['title'], (string) $child['url'] );
					$child_args['menu-item-parent-id'] = $item_id;
					wp_update_nav_menu_item( $menu_id, 0, $child_args );
				}
			}
			$locations = (array) get_theme_mod( 'nav_menu_locations', array() );
			foreach ( array( 'primary', 'mobile_menu' ) as $location ) {
				if ( empty( $locations[ $location ] ) || ! wp_get_nav_menu_object( $locations[ $location ] ) ) {
					$locations[ $location ] = $menu_id;
				}
			}
			set_theme_mod( 'nav_menu_locations', $locations );
			$created[] = 'MultiVendorX Menu';
		}
	}

	// 3. Astra's header settings and logo (once).
	if ( mvx_setup_astra() ) {
		$created[] = __( 'Astra header settings', 'universal-astra-child' );
	}

	// 4. Footer pattern.
	$footer = (string) ( $theme['footerPattern'] ?? '' );
	$code   = mvx_header_file( 'footer' );
	if ( $footer && '' !== $code && ! mvx_post_by_title( 'wp_block', $footer ) ) {
		$id = wp_insert_post(
			array(
				'post_type'    => 'wp_block',
				'post_title'   => $footer,
				'post_status'  => 'publish',
				'post_content' => wp_slash( $code ),
			)
		);
		if ( $id && ! is_wp_error( $id ) ) {
			$created[] = $footer;
		}
	}
	return $created;
}

add_action(
	'after_switch_theme',
	function () {
		mvx_setup_header();
	}
);

/* Once, in case the activation ran before the Mega Menu post type existed. */
add_action(
	'admin_init',
	function () {
		if ( ! get_option( 'mvx_header_done' ) && current_user_can( 'edit_theme_options' ) ) {
			mvx_setup_header();
			update_option( 'mvx_header_done', 1, false );
		}
	}
);

/* Button: admin-post.php?action=mvx_setup_header */
add_action(
	'admin_post_mvx_setup_header',
	function () {
		if ( ! current_user_can( 'edit_theme_options' ) ) {
			wp_die( esc_html__( 'Not allowed.', 'universal-astra-child' ) );
		}
		check_admin_referer( 'mvx_setup_header' );
		$created = mvx_setup_header();
		wp_safe_redirect( add_query_arg( 'mvx_created', rawurlencode( $created ? implode( ', ', $created ) : '-' ), wp_get_referer() ? wp_get_referer() : admin_url( 'themes.php' ) ) );
		exit;
	}
);

/** Link that creates the missing parts. */
function mvx_setup_header_url() {
	return wp_nonce_url( admin_url( 'admin-post.php?action=mvx_setup_header' ), 'mvx_setup_header' );
}

/* ---------- Front end ---------- */

/** Is this the desktop header menu (Astra's Primary Menu)? */
function mvx_is_header_menu( $args ) {
	return is_object( $args ) && isset( $args->theme_location ) && 'primary' === $args->theme_location;
}

/* The mega menu after its top-level link (desktop menu only; phones show the sub items). */
add_filter(
	'walker_nav_menu_start_el',
	function ( $output, $item, $depth, $args ) {
		if ( $depth || ! mvx_is_header_menu( $args ) ) {
			return $output;
		}
		$id = (int) get_post_meta( $item->ID, '_mvx_mega', true );
		if ( ! $id || 'mvx_mega' !== get_post_type( $id ) || 'publish' !== get_post_status( $id ) ) {
			return $output;
		}
		return $output . mvx_mega_html( $id );
	},
	10,
	4
);

add_filter(
	'nav_menu_css_class',
	function ( $classes, $item, $args, $depth ) {
		if ( ! $depth && (int) get_post_meta( $item->ID, '_mvx_mega', true ) ) {
			$classes[] = 'kit-has-mega';
		}
		return $classes;
	},
	10,
	4
);

/* The site's classes on the top-level links (its CSS styles them), and its "current page" class. */
add_filter(
	'nav_menu_link_attributes',
	function ( $atts, $item, $args, $depth ) {
		if ( $depth || ! mvx_is_header_menu( $args ) ) {
			return $atts;
		}
		$data    = mvx_data( 'header/menu' );
		$classes = array( (string) ( $data['linkClass'] ?? '' ) );
		if ( $item->current || $item->current_item_ancestor || $item->current_item_parent ) {
			$classes[] = (string) ( $data['activeClass'] ?? '' );
		}
		$classes       = trim( implode( ' ', array_filter( $classes ) ) );
		$atts['class'] = trim( ( $atts['class'] ?? '' ) . ' ' . $classes );
		return $atts;
	},
	10,
	4
);

/*
 * Order, all without a CSS layer so they win over the site CSS (whose resets would undo Astra's settings):
 *   1. Astra's own CSS for the header (its Customizer settings), copied out of Astra's layer
 *   2. header-site.css: the site's header rules on Astra's markup (without what the Customizer sets)
 *   3. header.css: mega menu placement
 */
add_action(
	'wp_enqueue_scripts',
	function () {
		wp_register_style( 'mvx-kit-astra-header', false, array(), MVX_VERSION );
		wp_enqueue_style( 'mvx-kit-astra-header' );
		$deps = array( 'mvx-kit-astra-header' );
		foreach ( array( 'header-site', 'header' ) as $name ) {
			if ( file_exists( MVX_DIR . '/assets/kit/' . $name . '.css' ) ) {
				wp_enqueue_style( 'mvx-kit-' . $name, MVX_URI . '/assets/kit/' . $name . '.css', $deps, mvx_ver( 'assets/kit/' . $name . '.css' ) );
				$deps = array( 'mvx-kit-' . $name );
			}
		}
		wp_enqueue_script( 'mvx-kit-header', MVX_URI . '/assets/kit/header.js', array(), mvx_ver( 'assets/kit/header.js' ), true );
	},
	21
);

/** The rules of a CSS text that style Astra's header markup (each rule keeps only its header selectors). */
function mvx_astra_header_rules( $css ) {
	$header = '/#masthead|#ast-desktop-header|#ast-mobile-header|\.ast-builder-menu|\.ast-header-button-|\.ast-primary-header|\.ast-above-header|\.ast-below-header|\.site-(primary|above|below)-header-wrap|\.ast-header-html|\.site-logo-img|\.custom-logo-link|\.ast-mobile-popup|\.ast-mobile-header|\.main-header-bar|\.site-header-section|\.ast-builder-layout-element/';
	$out    = '';
	$len    = strlen( $css );
	$i      = 0;
	while ( $i < $len ) {
		$open = strpos( $css, '{', $i );
		if ( false === $open ) {
			break;
		}
		$prelude = trim( substr( $css, $i, $open - $i ) );
		$depth   = 1;
		$j       = $open + 1;
		while ( $j < $len && $depth ) {
			if ( '{' === $css[ $j ] ) {
				++$depth;
			} elseif ( '}' === $css[ $j ] ) {
				--$depth;
			}
			++$j;
		}
		$body = substr( $css, $open + 1, $j - $open - 2 );
		if ( '@' === substr( $prelude, 0, 1 ) ) {
			if ( preg_match( '/^@(media|supports)\b/i', $prelude ) ) {
				$inner = mvx_astra_header_rules( $body );
				if ( '' !== $inner ) {
					$out .= $prelude . '{' . $inner . '}';
				}
			}
		} else {
			$keep = array();
			foreach ( explode( ',', $prelude ) as $selector ) {
				if ( preg_match( $header, $selector ) ) {
					$keep[] = trim( $selector );
				}
			}
			if ( $keep ) {
				$out .= implode( ',', $keep ) . '{' . $body . '}';
			}
		}
		$i = $j;
	}
	return $out;
}

/* Astra's header CSS (from its Customizer settings), before inc/assets.php puts Astra's CSS in its layer. */
add_action(
	'wp_print_styles',
	function () {
		$styles = wp_styles();
		$astra  = $styles->registered['astra-theme-css'] ?? null;
		if ( is_admin() || ! $astra || empty( $astra->extra['after'] ) || ! isset( $styles->registered['mvx-kit-astra-header'] ) ) {
			return;
		}
		$css = mvx_astra_header_rules( implode( "\n", array_filter( (array) $astra->extra['after'], 'is_string' ) ) );
		if ( '' !== $css ) {
			wp_add_inline_style( 'mvx-kit-astra-header', $css );
		}
	},
	998
);

/* ---------- Appearance → Menus: "Mega menu" on top-level items ---------- */

add_action(
	'wp_nav_menu_item_custom_fields',
	function ( $item_id, $item, $depth ) {
		if ( $depth > 0 ) {
			return;
		}
		$current = (int) get_post_meta( $item_id, '_mvx_mega', true );
		$megas   = get_posts(
			array(
				'post_type'   => 'mvx_mega',
				'numberposts' => 100,
				'orderby'     => 'title',
				'order'       => 'ASC',
			)
		);
		echo '<p class="description description-wide"><label>' . esc_html__( 'Mega menu', 'universal-astra-child' ) . '<br><select class="widefat" name="mvx_mega[' . (int) $item_id . ']"><option value="0">' . esc_html__( 'None (normal dropdown)', 'universal-astra-child' ) . '</option>';
		foreach ( $megas as $mega ) {
			echo '<option value="' . (int) $mega->ID . '"' . selected( $current, $mega->ID, false ) . '>' . esc_html( $mega->post_title ) . '</option>';
		}
		echo '</select></label>';
		if ( $current && get_edit_post_link( $current ) ) {
			echo '<a href="' . esc_url( (string) get_edit_post_link( $current ) ) . '">' . esc_html__( 'Edit this mega menu', 'universal-astra-child' ) . '</a> · ';
		}
		echo '<a href="' . esc_url( admin_url( 'post-new.php?post_type=mvx_mega' ) ) . '">' . esc_html__( 'New mega menu', 'universal-astra-child' ) . '</a>';
		echo '<br><span>' . esc_html__( 'Desktop shows the mega menu; phones show the sub items.', 'universal-astra-child' ) . '</span></p>';
	},
	10,
	3
);

add_action(
	'wp_update_nav_menu_item',
	function ( $menu_id, $item_id ) {
		// WordPress has checked the menu screen's nonce before this runs.
		if ( current_user_can( 'edit_theme_options' ) && isset( $_POST['mvx_mega'][ $item_id ] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
			$id = absint( $_POST['mvx_mega'][ $item_id ] ); // phpcs:ignore WordPress.Security.NonceVerification
			if ( $id ) {
				update_post_meta( $item_id, '_mvx_mega', $id );
			} else {
				delete_post_meta( $item_id, '_mvx_mega' );
			}
		}
	},
	10,
	2
);

/* ---------- Notice and Customizer ---------- */

/* Notice on Appearance screens when something is missing. */
add_action(
	'admin_notices',
	function () {
		$screen = get_current_screen();
		if ( ! current_user_can( 'edit_theme_options' ) || ! $screen || ( 0 !== strpos( (string) $screen->id, 'appearance' ) && 'themes' !== $screen->id && 'nav-menus' !== $screen->id ) ) {
			return;
		}
		if ( isset( $_GET['mvx_created'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
			echo '<div class="notice notice-success is-dismissible"><p>' . esc_html__( 'Created:', 'universal-astra-child' ) . ' ' . esc_html( sanitize_text_field( wp_unslash( $_GET['mvx_created'] ) ) ) . '</p></div>'; // phpcs:ignore WordPress.Security.NonceVerification
			return;
		}
		$missing = mvx_header_missing();
		if ( $missing ) {
			printf(
				'<div class="notice notice-info"><p>%s <strong>%s</strong>. <a class="button button-primary" href="%s">%s</a></p></div>',
				esc_html__( 'MultiVendorX theme: not created yet:', 'universal-astra-child' ),
				esc_html( implode( ', ', $missing ) ),
				esc_url( mvx_setup_header_url() ),
				esc_html__( 'Create the footer', 'universal-astra-child' )
			);
		}
	}
);

/* Customizer: a MultiVendorX section with the same button. */
add_action(
	'customize_register',
	function ( $wp_customize ) {
		$missing = mvx_header_missing();
		$help    = esc_html__( 'The header is Astra\'s Header Builder (HTML 1 = top bar, HTML 2 = icon links, Button 1 = main button). Menu: Appearance → Menus. Mega menus: Appearance → Mega Menus.', 'universal-astra-child' );
		$wp_customize->add_section(
			'mvx_site',
			array(
				'title'       => 'MultiVendorX',
				'priority'    => 1,
				'description' => $missing
					? sprintf( '%s %s. <a class="button" href="%s">%s</a><br><br>%s', esc_html__( 'Not created yet:', 'universal-astra-child' ), esc_html( implode( ', ', $missing ) ), esc_url( mvx_setup_header_url() ), esc_html__( 'Create the footer', 'universal-astra-child' ), $help )
					: $help,
			)
		);
		$wp_customize->add_setting( 'mvx_site_note', array( 'sanitize_callback' => 'sanitize_text_field' ) );
		$wp_customize->add_control( 'mvx_site_note', array( 'section' => 'mvx_site', 'type' => 'hidden' ) );
	}
);
