<?php
/**
 * CSS and JS, loaded only where they are needed.
 *
 * Every section has a class "mvx-s-NAME" (for example mvx-s-about). The theme looks for these names in the
 * content and loads the matching files. This also works when you use a hero on another page.
 * data/assets.json lists the files of each name.
 *
 * Cascade layers, weakest first: Astra, Kadence's default CSS, theme CSS, then (without a layer) the settings of
 * each Kadence block. So a style you set in the Kadence sidebar always wins.
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

/** Section names in some block content, including the synced patterns inside it. */
function mvx_find_styles( $content, $depth = 0 ) {
	preg_match_all( '/mvx-s-([a-z0-9-]+)/', $content, $found );
	$names = $found[1];
	if ( $depth < 3 && preg_match_all( '/<!-- wp:block \{[^}]*"ref":(\d+)/', $content, $refs ) ) {
		foreach ( array_unique( $refs[1] ) as $id ) {
			$names = array_merge( $names, mvx_find_styles( (string) get_post_field( 'post_content', (int) $id ), $depth + 1 ) );
		}
	}
	return array_values( array_unique( $names ) );
}

/** Content of the page being shown. */
function mvx_current_content() {
	if ( is_404() ) {
		return mvx_pattern_content( '404' );
	}
	return is_singular() ? (string) get_post_field( 'post_content', get_queried_object_id() ) : '';
}

/** Section names on the page being shown. */
function mvx_current_styles() {
	static $styles = null;
	if ( null === $styles ) {
		$styles = mvx_find_styles( mvx_current_content() );
	}
	return $styles;
}

/** Is the page being shown built from the theme's sections? */
function mvx_is_design_page() {
	return (bool) mvx_current_styles() || mvx_is_release_page() || mvx_is_docs_page();
}

/** Enqueue a theme CSS file inside the theme layer. Returns its handle. */
function mvx_style( $file ) {
	$handle = 'mvx-' . str_replace( array( '/', '.css' ), array( '-', '' ), $file );
	wp_enqueue_style( $handle, MVX_THEME_URI . '/assets/css/' . $file, array(), mvx_ver( 'assets/css/' . $file ) );
	return $handle;
}

/** Enqueue a theme JS file. */
function mvx_script( $file ) {
	wp_enqueue_script( 'mvx-' . str_replace( array( '/', '.js' ), array( '-', '' ), $file ), MVX_THEME_URI . '/assets/js/' . $file, array( 'jquery' ), mvx_ver( 'assets/js/' . $file ), true );
}

/** Load the files of these section names, in the order of data/assets.json. */
function mvx_load_styles( $names ) {
	$css = array();
	$js  = array();
	foreach ( $names as $name ) {
		$files = mvx_data( 'assets' )[ $name ] ?? array();
		$css   = array_merge( $css, $files['css'] ?? array() );
		$js    = array_merge( $js, $files['js'] ?? array() );
	}
	$order = mvx_data( 'assets' )['order'];
	$css   = array_unique( $css );
	usort(
		$css,
		function ( $a, $b ) use ( $order ) {
			return (int) array_search( $a, $order, true ) - (int) array_search( $b, $order, true );
		}
	);
	array_map( 'mvx_style', $css );
	array_map( 'mvx_script', array_unique( $js ) );
}

add_action(
	'wp_enqueue_scripts',
	function () {
		$names  = mvx_current_styles();
		$design = mvx_is_design_page();
		mvx_style( 'root.css' );
		mvx_style( 'components/reset.css' );
		mvx_style( 'components/kadence.css' );
		mvx_style( 'base.css' ); // In a weaker layer than Astra on normal pages, see wp_head below.
		if ( $design ) {
			mvx_style( 'components/reveal.css' );
			mvx_script( 'components/data.js' );
			mvx_script( 'components/reveal.js' );
		} else {
			mvx_style( 'components/wordpress-pages.css' );
		}
		mvx_style( 'common.css' );
		mvx_style( 'components/header-footer.css' );
		mvx_script( 'components/header.js' );
		mvx_load_styles( $names );
		mvx_style( 'components/utilities.css' );

		$content = mvx_current_content();
		if ( mvx_opt( 'google_fonts' ) ) {
			wp_enqueue_style( 'mvx-fonts', 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800' . ( $names ? '&family=Geist+Mono:wght@400;500' : '' ) . '&display=swap', array(), null ); // phpcs:ignore WordPress.WP.EnqueuedResourceParameters
		}
		if ( preg_match( '/mvx-(reveal|stagger|lift|float|count)/', $content ) ) {
			mvx_style( 'components/animations.css' );
			mvx_script( 'components/animations.js' );
		}
	},
	20
);

/* Astra's CSS and Kadence's default CSS go in weaker layers than the theme CSS. */
add_filter(
	'style_loader_tag',
	function ( $tag, $handle, $href ) {
		if ( ! is_admin() && false !== strpos( $href, '/kadence-blocks/dist/style-' ) ) {
			return '<style id="' . esc_attr( $handle ) . '-layer">@import url("' . esc_url_raw( $href ) . '") layer(kadence);</style>' . "\n";
		}
		if ( 'astra-theme-css' === $handle && ! is_admin() ) {
			return '<style id="astra-theme-css-layer">@import url("' . esc_url_raw( $href ) . '") layer(astra);</style>' . "\n";
		}
		return $tag;
	},
	10,
	3
);
add_action(
	'wp_print_styles',
	function () {
		$styles = wp_styles();
		if ( ! is_admin() && ! empty( $styles->registered['astra-theme-css']->extra['after'] ) ) {
			$after = implode( "\n", array_filter( (array) $styles->registered['astra-theme-css']->extra['after'], 'is_string' ) );
			$styles->registered['astra-theme-css']->extra['after'] = array( '@layer astra{' . $after . '}' );
		}
	},
	999
);

add_action(
	'wp_head',
	function () {
		echo '<style id="mvx-layers">@layer ' . ( mvx_is_design_page() ? 'astra,mvx-reset,kadence,mvx-base' : 'mvx-base,astra,mvx-reset,kadence' ) . ',mvx-kadence,mvx,mvx-style;</style>' . "\n";
		echo "<script>document.documentElement.classList.add('mvx-js');</script>\n";
	},
	0
);

/* Keep the text of the theme sections exactly as typed (no curly quotes). */
add_action(
	'template_redirect',
	function () {
		if ( mvx_current_styles() ) {
			remove_filter( 'the_content', 'wptexturize' );
		}
	}
);

/* Icons used by the sections, header and footer. */
add_action(
	'wp_body_open',
	function () {
		echo file_get_contents( MVX_THEME_DIR . '/assets/img/icons.svg' ); // phpcs:ignore WordPress
	}
);

/* The page classes the section CSS uses (pg-about, pg-pricing …). */
add_filter(
	'body_class',
	function ( $classes ) {
		$names = mvx_current_styles();
		foreach ( $names as $name ) {
			// The home hero on another page must not switch off that page's own styles.
			if ( 'home' !== $name || 'home' === $names[0] ) {
				$classes = array_merge( $classes, mvx_data( 'assets' )[ $name ]['body'] ?? array() );
			}
		}
		if ( mvx_is_design_page() ) {
			$classes[] = 'mvx-page';
		}
		return array_unique( $classes );
	}
);

/* Editor: the MultiVendorX icons, and the CSS of the page being edited. */
add_action(
	'enqueue_block_editor_assets',
	function () {
		wp_enqueue_script( 'mvx-editor', MVX_THEME_URI . '/assets/js/components/editor.js', array( 'wp-hooks', 'wp-data' ), mvx_ver( 'assets/js/components/editor.js' ), true );
		wp_localize_script(
			'mvx-editor',
			'mvxEditor',
			array(
				'assets' => mvx_data( 'assets' ),
				'picker' => mvx_data( 'icons' ),
				'icons'  => file_get_contents( MVX_THEME_DIR . '/assets/img/icons.svg' ), // phpcs:ignore WordPress.WP.AlternativeFunctions
			)
		);
	},
	0 // Before Kadence, so its icon picker gets the icons.
);
add_action(
	'enqueue_block_assets',
	function () {
		if ( ! is_admin() ) {
			return;
		}
		$post = get_post();
		foreach ( array( 'root.css', 'components/kadence.css', 'common.css', 'components/header-footer.css', 'components/utilities.css', 'components/editor.css' ) as $file ) {
			mvx_style( $file );
		}
		foreach ( $post ? mvx_find_styles( $post->post_content ) : array() as $name ) {
			array_map( 'mvx_style', mvx_data( 'assets' )[ $name ]['css'] ?? array() );
		}
	}
);
