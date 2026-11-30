<?php
/**
 * CSS and JS, loaded only where they are needed.
 *
 * Every section has a class "mvxt-s-NAME" (for example mvxt-s-about). The theme looks for these names in the
 * content and loads the matching files. This also works when you use a hero on another page.
 * data/assets.json lists the files of each name.
 *
 * Cascade layers, weakest first: Astra, theme CSS, then (without a layer) Kadence block settings. So Astra never
 * breaks the design, and a style set in the Kadence sidebar wins over the theme CSS.
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

/** Section names in some block content, including the synced patterns inside it. */
function mvxt_find_styles( $content, $depth = 0 ) {
	preg_match_all( '/mvxt-s-([a-z0-9-]+)/', $content, $found );
	$names = $found[1];
	if ( $depth < 3 && preg_match_all( '/<!-- wp:block \{[^}]*"ref":(\d+)/', $content, $refs ) ) {
		foreach ( array_unique( $refs[1] ) as $id ) {
			$names = array_merge( $names, mvxt_find_styles( (string) get_post_field( 'post_content', (int) $id ), $depth + 1 ) );
		}
	}
	return array_values( array_unique( $names ) );
}

/** Content of the page being shown. */
function mvxt_current_content() {
	if ( is_404() ) {
		return mvxt_pattern_content( '404' );
	}
	return is_singular() ? (string) get_post_field( 'post_content', get_queried_object_id() ) : '';
}

/** Section names on the page being shown. */
function mvxt_current_styles() {
	static $styles = null;
	if ( null === $styles ) {
		$styles = mvxt_find_styles( mvxt_current_content() );
	}
	return $styles;
}

/** Is the page being shown built from the theme's sections? */
function mvxt_is_design_page() {
	return (bool) mvxt_current_styles() || mvxt_is_release_page() || mvxt_is_docs_page();
}

/** Enqueue a theme CSS file inside the theme layer. Returns its handle. */
function mvxt_style( $file ) {
	$handle = 'mvxt-' . str_replace( array( '/', '.css' ), array( '-', '' ), $file );
	wp_enqueue_style( $handle, MVXT_URI . '/assets/css/' . $file, array(), mvxt_ver( 'assets/css/' . $file ) );
	return $handle;
}

/** Enqueue a theme JS file. */
function mvxt_script( $file ) {
	wp_enqueue_script( 'mvxt-' . str_replace( array( '/', '.js' ), array( '-', '' ), $file ), MVXT_URI . '/assets/js/' . $file, array( 'jquery' ), mvxt_ver( 'assets/js/' . $file ), true );
}

/** Load the files of these section names, in the order of data/assets.json. */
function mvxt_load_styles( $names ) {
	$css = array();
	$js  = array();
	foreach ( $names as $name ) {
		$files = mvxt_data( 'assets' )[ $name ] ?? array();
		$css   = array_merge( $css, $files['css'] ?? array() );
		$js    = array_merge( $js, $files['js'] ?? array() );
	}
	$order = mvxt_data( 'assets' )['order'];
	$css   = array_unique( $css );
	usort(
		$css,
		function ( $a, $b ) use ( $order ) {
			return (int) array_search( $a, $order, true ) - (int) array_search( $b, $order, true );
		}
	);
	array_map( 'mvxt_style', $css );
	array_map( 'mvxt_script', array_unique( $js ) );
}

add_action(
	'wp_enqueue_scripts',
	function () {
		$names  = mvxt_current_styles();
		$design = mvxt_is_design_page();
		mvxt_style( 'root.css' );
		mvxt_style( 'components/reset.css' );
		mvxt_style( 'base.css' ); // In a weaker layer than Astra on normal pages, see wp_head below.
		if ( $design ) {
			mvxt_style( 'components/reveal.css' );
			mvxt_script( 'components/reveal.js' );
		} else {
			mvxt_style( 'components/wordpress-pages.css' );
		}
		mvxt_style( 'common.css' );
		mvxt_style( 'components/header-footer.css' );
		mvxt_script( 'components/header.js' );
		mvxt_load_styles( $names );

		$content = mvxt_current_content();
		if ( mvxt_opt( 'google_fonts' ) ) {
			wp_enqueue_style( 'mvxt-fonts', 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800' . ( $names ? '&family=Geist+Mono:wght@400;500' : '' ) . '&display=swap', array(), null ); // phpcs:ignore WordPress.WP.EnqueuedResourceParameters
		}
		if ( preg_match( '/mvxt-(reveal|stagger|lift|float|count)/', $content ) ) {
			mvxt_style( 'components/animations.css' );
			mvxt_script( 'components/animations.js' );
		}
	},
	20
);

/* Astra's CSS goes in a weaker layer than the theme CSS. */
add_filter(
	'style_loader_tag',
	function ( $tag, $handle, $href ) {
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
		echo '<style id="mvxt-layers">@layer ' . ( mvxt_is_design_page() ? 'astra,mvxt-reset,mvxt-base' : 'mvxt-base,astra,mvxt-reset' ) . ',mvxt;</style>' . "\n";
		echo "<script>document.documentElement.classList.add('mvxt-js');</script>\n";
	},
	0
);

/* Keep the text of the theme sections exactly as typed (no curly quotes). */
add_action(
	'template_redirect',
	function () {
		if ( mvxt_current_styles() ) {
			remove_filter( 'the_content', 'wptexturize' );
		}
	}
);

/* Icons used by the sections, header and footer. */
add_action(
	'wp_body_open',
	function () {
		echo file_get_contents( MVXT_DIR . '/assets/img/icons.svg' ); // phpcs:ignore WordPress
	}
);

/* The page classes the section CSS uses (pg-about, pg-pricing …). */
add_filter(
	'body_class',
	function ( $classes ) {
		$names = mvxt_current_styles();
		foreach ( $names as $name ) {
			// The home hero on another page must not switch off that page's own styles.
			if ( 'home' !== $name || 'home' === $names[0] ) {
				$classes = array_merge( $classes, mvxt_data( 'assets' )[ $name ]['body'] ?? array() );
			}
		}
		if ( mvxt_is_design_page() ) {
			$classes[] = 'mvxt-page';
		}
		return array_unique( $classes );
	}
);

/* Editor: the "MultiVendorX element" settings, and the CSS of the page being edited. */
add_action(
	'enqueue_block_editor_assets',
	function () {
		wp_enqueue_script( 'mvxt-editor', MVXT_URI . '/assets/js/components/editor.js', array( 'wp-blocks', 'wp-hooks', 'wp-compose', 'wp-block-editor', 'wp-components', 'wp-element', 'wp-data' ), mvxt_ver( 'assets/js/components/editor.js' ), true );
		wp_localize_script(
			'mvxt-editor',
			'mvxtEditor',
			array(
				'assets' => mvxt_data( 'assets' ),
				'icons'  => file_get_contents( MVXT_DIR . '/assets/img/icons.svg' ), // phpcs:ignore WordPress.WP.AlternativeFunctions
			)
		);
	},
	0 // Before Kadence, so its blocks get the theme settings when they are registered.
);
add_action(
	'enqueue_block_assets',
	function () {
		if ( ! is_admin() ) {
			return;
		}
		$post = get_post();
		mvxt_style( 'root.css' );
		mvxt_style( 'common.css' );
		mvxt_style( 'components/header-footer.css' );
		mvxt_style( 'components/editor.css' );
		foreach ( $post ? mvxt_find_styles( $post->post_content ) : array() as $name ) {
			array_map( 'mvxt_style', mvxt_data( 'assets' )[ $name ]['css'] ?? array() );
		}
	}
);
