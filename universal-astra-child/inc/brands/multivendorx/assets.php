<?php
/**
 * CSS, JS, fonts and icons of the HTML site.
 *
 * data/pages.json lists, for every page, the files its HTML page loaded, in the same order.
 * "_default" holds the files every page shares; it is used on normal WordPress pages (blog posts …).
 *
 * CSS layers, weakest first: wp (WordPress core and plugins), astra (Astra), kit (assets/kit/bridge.css resets), kadence (Kadence's default block CSS), site (the site CSS, made for the
 * Kadence markup when the theme was built). The CSS Kadence prints for a block's own settings has no layer, so a
 * setting changed in the Kadence sidebar always wins over the site CSS.
 *
 * @package UniversalAstraChild
 */

defined( 'ABSPATH' ) || exit;

/** Enqueue a list of CSS and JS entries from data/pages.json. */
function mvx_enqueue( array $page ) {
	foreach ( (array) ( $page['css'] ?? array() ) as $i => $css ) {
		$handle = 'mvx-css-' . sanitize_title( basename( $css ) ) . '-' . $i;
		if ( preg_match( '#^(https?:)?//#', $css ) ) {
			wp_enqueue_style( $handle, $css, array(), null ); // phpcs:ignore WordPress.WP.EnqueuedResourceParameters
		} else {
			wp_enqueue_style( $handle, MVX_URI . '/' . $css, array(), mvx_ver( $css ) );
		}
	}
	foreach ( (array) ( $page['js'] ?? array() ) as $i => $js ) {
		$handle = 'mvx-js-' . sanitize_title( basename( $js ) ) . '-' . $i;
		if ( preg_match( '#^(https?:)?//#', $js ) ) {
			wp_enqueue_script( $handle, $js, array( 'jquery' ), null, true ); // phpcs:ignore WordPress.WP.EnqueuedResourceParameters
		} else {
			wp_enqueue_script( $handle, MVX_URI . '/' . $js, array( 'jquery' ), mvx_ver( $js ), true );
		}
	}
}

add_action(
	'wp_enqueue_scripts',
	function () {
		mvx_enqueue( mvx_page() );
		// The site's scripts use jQuery as $ (WordPress loads jQuery in no-conflict mode).
		wp_add_inline_script( 'jquery-core', 'window.$=window.$||window.jQuery;' );
		wp_enqueue_script( 'mvx-kit-compat', MVX_URI . '/assets/kit/compat.js', array( 'jquery' ), mvx_ver( 'assets/kit/compat.js' ), false );
		wp_enqueue_style( 'mvx-kit-inline', MVX_URI . '/assets/kit/inline.css', array(), mvx_ver( 'assets/kit/inline.css' ) );
		wp_enqueue_style( 'mvx-kit', MVX_URI . '/assets/kit/bridge.css', array(), mvx_ver( 'assets/kit/bridge.css' ) );
	},
	20
);

/* <head> extras of the HTML page: preconnects, font preloads and small inline scripts. */
add_action(
	'wp_head',
	function () {
		$page = mvx_page();
		echo '<style id="mvx-layers">@layer wp,astra,kadence,kit,site;</style>' . "\n";
		foreach ( (array) ( $page['head'] ?? array() ) as $tag ) {
			echo str_replace( '{theme}', esc_url( MVX_URI ), $tag ) . "\n"; // phpcs:ignore WordPress.Security.EscapeOutput -- from the theme's own data file.
		}
	},
	1
);

/**
 * Layer of a stylesheet that is not the theme's own: wp (WordPress core and plugins), astra, kadence (Kadence's
 * default block CSS), or '' for no layer (Kadence's CSS for each block's own settings, which must win).
 */
function mvx_layer_of( $handle, $href = '' ) {
	// Kadence's navigation/header CSS: the site CSS has no rules for that markup, but its resets (* { padding:0 }
	// …) would win over a layer, so it stays unlayered.
	if ( 0 === strpos( $handle, 'mvx-' ) || 0 === strpos( $handle, 'uac-' ) || 'kadence_blocks_css' === $handle || 0 === strpos( $handle, 'kadence-blocks-global-variables' ) || preg_match( '/^kadence-blocks-(navigation|header)/', $handle ) ) {
		return '';
	}
	if ( 0 === strpos( $handle, 'astra' ) ) {
		return 'astra';
	}
	if ( false !== strpos( (string) $href, '/kadence-blocks/' ) || 0 === strpos( $handle, 'kadence' ) || 0 === strpos( $handle, 'kb-' ) ) {
		return 'kadence';
	}
	return 'wp';
}

/* Stylesheet links of WordPress, Astra and Kadence: imported into their layer. */
add_filter(
	'style_loader_tag',
	function ( $tag, $handle, $href ) {
		if ( is_admin() || ! $href ) {
			return $tag;
		}
		$layer = mvx_layer_of( $handle, $href );
		if ( '' === $layer ) {
			return $tag;
		}
		return '<style id="' . esc_attr( $handle ) . '-layer">@import url("' . esc_url_raw( $href ) . '") layer(' . $layer . ');</style>' . "\n";
	},
	10,
	3
);

/* Their inline CSS (global styles, block library, Astra's dynamic CSS …): wrapped in the same layer. */
function mvx_layer_inline() {
	if ( is_admin() ) {
		return;
	}
	$styles = wp_styles();
	foreach ( $styles->registered as $handle => $style ) {
		$layer = mvx_layer_of( $handle, (string) $style->src );
		if ( '' === $layer || empty( $style->extra['after'] ) || ! empty( $style->extra['mvx_layered'] ) ) {
			continue;
		}
		$css                            = implode( "\n", array_filter( (array) $style->extra['after'], 'is_string' ) );
		$style->extra['after']          = array( '@layer ' . $layer . '{' . $css . '}' );
		$style->extra['mvx_layered'] = true;
	}
}
add_action( 'wp_print_styles', 'mvx_layer_inline', 999 );
add_action( 'wp_print_footer_scripts', 'mvx_layer_inline', 1 );

/* The icon sprite, right after <body>. */
add_action(
	'wp_body_open',
	function () {
		echo file_get_contents( MVX_DIR . '/assets/img/icons.svg' ); // phpcs:ignore WordPress
	}
);

/* The body classes of the HTML page (pg-home, pg-pricing …). */
add_filter(
	'body_class',
	function ( $classes ) {
		if ( mvx_is_kit_page() ) {
			$classes   = array_merge( $classes, (array) ( mvx_page()['body'] ?? array() ) );
			$classes[] = 'mvx-page';
		}
		return array_unique( $classes );
	}
);

/* Keep the text exactly as written (no curly quotes) on kit pages. */
add_action(
	'template_redirect',
	function () {
		if ( mvx_is_kit_page() ) {
			remove_filter( 'the_content', 'wptexturize' );
		}
	}
);

/* Editor: the CSS of the page being edited (or the shared CSS), so text and graphics look like the site. */
add_action(
	'enqueue_block_assets',
	function () {
		// Only into the editor canvas (the page), never WordPress's own editor screen: the site CSS restyles buttons,
		// links and lists, which breaks the toolbar and sidebars. WordPress turns this off while it collects the
		// canvas styles (_wp_get_iframed_editor_assets), so "on" here means the outer screen.
		if ( ! is_admin() || wp_should_load_block_editor_scripts_and_styles() ) {
			return;
		}
		$pages = mvx_data( 'pages' );
		$post  = get_post();
		$key   = $post && preg_match( '/"kitPage":"([a-z0-9_-]+)"/', (string) $post->post_content, $m ) ? $m[1] : '';
		// The editor copies (*.editor.css): same rules without the "site" layer, because the editor's own CSS
		// (WordPress, Kadence) is not layered there.
		$css = array_map(
			function ( $file ) {
				$copy = preg_replace( '/\.css$/', '.editor.css', $file );
				return file_exists( MVX_DIR . '/' . $copy ) ? $copy : $file;
			},
			(array) ( ( $pages[ $key ] ?? $pages['_default'] ?? array() )['css'] ?? array() )
		);
		mvx_enqueue( array( 'css' => $css ) );
		wp_enqueue_style( 'mvx-kit-inline', MVX_URI . '/assets/kit/inline.editor.css', array(), mvx_ver( 'assets/kit/inline.editor.css' ) );
		wp_enqueue_style( 'mvx-kit', MVX_URI . '/assets/kit/bridge.css', array(), mvx_ver( 'assets/kit/bridge.css' ) );
		wp_enqueue_style( 'mvx-kit-editor', MVX_URI . '/assets/kit/editor.css', array(), mvx_ver( 'assets/kit/editor.css' ) );
		// The icon sprite in the editor canvas, for graphics and icons (<use href="#name">).
		wp_enqueue_script( 'mvx-kit-sprite', MVX_URI . '/assets/kit/sprite.js', array(), mvx_ver( 'assets/kit/sprite.js' ), true );
		wp_add_inline_script( 'mvx-kit-sprite', 'window.MVX_SPRITE=' . wp_json_encode( (string) file_get_contents( MVX_DIR . '/assets/img/icons.svg' ) ) . ';', 'before' ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		// Classes the site makes inline-level (data/inline-classes.json): assets/kit/sprite.js keeps them in place.
		wp_add_inline_script( 'mvx-kit-sprite', 'window.MVX_INLINE=' . wp_json_encode( array_values( (array) mvx_data( 'inline-classes' ) ) ) . ';', 'before' );
		// A mega menu: its blocks sit in the site's panel element (.mega …) on the site, so the editor's content area
		// gets the panel's classes too (assets/kit/sprite.js), and editor.css keeps the panel visible there.
		if ( $post && 'mvx_mega' === $post->post_type && function_exists( 'mvx_mega_class' ) ) {
			$panel = preg_split( '/\s+/', mvx_mega_class( $post->ID ) . ' kit-mega-panel kit-mega-root' );
			wp_add_inline_script( 'mvx-kit-sprite', 'window.MVX_ROOT=' . wp_json_encode( array_values( array_filter( array_map( 'sanitize_html_class', $panel ) ) ) ) . ';', 'before' );
		}
		// The page's body classes (pg-home …) on the canvas body: much of the site CSS is written for them.
		$body = (array) ( ( $pages[ $key ] ?? array() )['body'] ?? array() );
		if ( $body ) {
			wp_add_inline_script( 'mvx-kit-sprite', 'window.MVX_BODY=' . wp_json_encode( array_values( array_map( 'sanitize_html_class', $body ) ) ) . ';', 'before' );
		}
	}
);
add_action(
	'enqueue_block_editor_assets',
	function () {
		wp_enqueue_script( 'mvx-kit-editor', MVX_URI . '/assets/kit/editor.js', array( 'wp-hooks', 'wp-blocks' ), mvx_ver( 'assets/kit/editor.js' ), false );
	}
);

/* Inline <script>s that were inside the page content (data/scripts.json), after the page's own scripts. */
add_action(
	'wp_footer',
	function () {
		$key = mvx_page_key();
		if ( $key ) {
			foreach ( (array) ( mvx_data( 'scripts' )[ $key ] ?? array() ) as $script ) {
				echo $script . "\n"; // phpcs:ignore WordPress.Security.EscapeOutput -- from the theme's own data file.
			}
		}
	},
	99
);
