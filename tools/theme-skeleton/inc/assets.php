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
 * @package {{package}}
 */

defined( 'ABSPATH' ) || exit;

/** Enqueue a list of CSS and JS entries from data/pages.json. */
function {{prefix}}_enqueue( array $page ) {
	foreach ( (array) ( $page['css'] ?? array() ) as $i => $css ) {
		$handle = '{{prefix}}-css-' . sanitize_title( basename( $css ) ) . '-' . $i;
		if ( preg_match( '#^(https?:)?//#', $css ) ) {
			wp_enqueue_style( $handle, $css, array(), null ); // phpcs:ignore WordPress.WP.EnqueuedResourceParameters
		} else {
			wp_enqueue_style( $handle, {{PREFIX}}_URI . '/' . $css, array(), {{prefix}}_ver( $css ) );
		}
	}
	foreach ( (array) ( $page['js'] ?? array() ) as $i => $js ) {
		$handle = '{{prefix}}-js-' . sanitize_title( basename( $js ) ) . '-' . $i;
		if ( preg_match( '#^(https?:)?//#', $js ) ) {
			wp_enqueue_script( $handle, $js, array( 'jquery' ), null, true ); // phpcs:ignore WordPress.WP.EnqueuedResourceParameters
		} else {
			wp_enqueue_script( $handle, {{PREFIX}}_URI . '/' . $js, array( 'jquery' ), {{prefix}}_ver( $js ), true );
		}
	}
}

add_action(
	'wp_enqueue_scripts',
	function () {
		{{prefix}}_enqueue( {{prefix}}_page() );
		// The site's scripts use jQuery as $ (WordPress loads jQuery in no-conflict mode).
		wp_add_inline_script( 'jquery-core', 'window.$=window.$||window.jQuery;' );
		wp_enqueue_script( '{{prefix}}-kit-compat', {{PREFIX}}_URI . '/assets/kit/compat.js', array( 'jquery' ), {{prefix}}_ver( 'assets/kit/compat.js' ), false );
		wp_enqueue_style( '{{prefix}}-kit-inline', {{PREFIX}}_URI . '/assets/kit/inline.css', array(), {{prefix}}_ver( 'assets/kit/inline.css' ) );
		wp_enqueue_style( '{{prefix}}-kit', {{PREFIX}}_URI . '/assets/kit/bridge.css', array(), {{prefix}}_ver( 'assets/kit/bridge.css' ) );
		wp_enqueue_style( '{{prefix}}-style', get_stylesheet_uri(), array(), {{prefix}}_ver( 'style.css' ) );
	},
	20
);

/* <head> extras of the HTML page: preconnects, font preloads and small inline scripts. */
add_action(
	'wp_head',
	function () {
		$page = {{prefix}}_page();
		echo '<style id="{{prefix}}-layers">@layer wp,astra,kadence,kit,site;</style>' . "\n";
		foreach ( (array) ( $page['head'] ?? array() ) as $tag ) {
			echo str_replace( '{theme}', esc_url( {{PREFIX}}_URI ), $tag ) . "\n"; // phpcs:ignore WordPress.Security.EscapeOutput -- from the theme's own data file.
		}
	},
	1
);

/**
 * Layer of a stylesheet that is not the theme's own: wp (WordPress core and plugins), astra, kadence (Kadence's
 * default block CSS), or '' for no layer (Kadence's CSS for each block's own settings, which must win).
 */
function {{prefix}}_layer_of( $handle, $href = '' ) {
	// Kadence's navigation/header CSS: the site CSS has no rules for that markup, but its resets (* { padding:0 }
	// …) would win over a layer, so it stays unlayered.
	if ( 0 === strpos( $handle, '{{prefix}}-' ) || 'kadence_blocks_css' === $handle || 0 === strpos( $handle, 'kadence-blocks-global-variables' ) || preg_match( '/^kadence-blocks-(navigation|header)/', $handle ) ) {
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
		$layer = {{prefix}}_layer_of( $handle, $href );
		if ( '' === $layer ) {
			return $tag;
		}
		return '<style id="' . esc_attr( $handle ) . '-layer">@import url("' . esc_url_raw( $href ) . '") layer(' . $layer . ');</style>' . "\n";
	},
	10,
	3
);

/* Their inline CSS (global styles, block library, Astra's dynamic CSS …): wrapped in the same layer. */
function {{prefix}}_layer_inline() {
	if ( is_admin() ) {
		return;
	}
	$styles = wp_styles();
	foreach ( $styles->registered as $handle => $style ) {
		$layer = {{prefix}}_layer_of( $handle, (string) $style->src );
		if ( '' === $layer || empty( $style->extra['after'] ) || ! empty( $style->extra['{{prefix}}_layered'] ) ) {
			continue;
		}
		$css                            = implode( "\n", array_filter( (array) $style->extra['after'], 'is_string' ) );
		$style->extra['after']          = array( '@layer ' . $layer . '{' . $css . '}' );
		$style->extra['{{prefix}}_layered'] = true;
	}
}
add_action( 'wp_print_styles', '{{prefix}}_layer_inline', 999 );
add_action( 'wp_print_footer_scripts', '{{prefix}}_layer_inline', 1 );

/* The icon sprite, right after <body>. */
add_action(
	'wp_body_open',
	function () {
		echo file_get_contents( {{PREFIX}}_DIR . '/assets/img/icons.svg' ); // phpcs:ignore WordPress
	}
);

/* The body classes of the HTML page (pg-home, pg-pricing …). */
add_filter(
	'body_class',
	function ( $classes ) {
		if ( {{prefix}}_is_kit_page() ) {
			$classes   = array_merge( $classes, (array) ( {{prefix}}_page()['body'] ?? array() ) );
			$classes[] = '{{prefix}}-page';
		}
		return array_unique( $classes );
	}
);

/* Keep the text exactly as written (no curly quotes) on kit pages. */
add_action(
	'template_redirect',
	function () {
		if ( {{prefix}}_is_kit_page() ) {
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
		$pages = {{prefix}}_data( 'pages' );
		$post  = get_post();
		$key   = $post && preg_match( '/"kitPage":"([a-z0-9_-]+)"/', (string) $post->post_content, $m ) ? $m[1] : '';
		// The editor copies (*.editor.css): same rules without the "site" layer, because the editor's own CSS
		// (WordPress, Kadence) is not layered there.
		$css = array_map(
			function ( $file ) {
				$copy = preg_replace( '/\.css$/', '.editor.css', $file );
				return file_exists( {{PREFIX}}_DIR . '/' . $copy ) ? $copy : $file;
			},
			(array) ( ( $pages[ $key ] ?? $pages['_default'] ?? array() )['css'] ?? array() )
		);
		{{prefix}}_enqueue( array( 'css' => $css ) );
		wp_enqueue_style( '{{prefix}}-kit-inline', {{PREFIX}}_URI . '/assets/kit/inline.editor.css', array(), {{prefix}}_ver( 'assets/kit/inline.editor.css' ) );
		wp_enqueue_style( '{{prefix}}-kit', {{PREFIX}}_URI . '/assets/kit/bridge.css', array(), {{prefix}}_ver( 'assets/kit/bridge.css' ) );
		wp_enqueue_style( '{{prefix}}-kit-editor', {{PREFIX}}_URI . '/assets/kit/editor.css', array(), {{prefix}}_ver( 'assets/kit/editor.css' ) );
		// The icon sprite in the editor canvas, for graphics and icons (<use href="#name">).
		wp_enqueue_script( '{{prefix}}-kit-sprite', {{PREFIX}}_URI . '/assets/kit/sprite.js', array(), {{prefix}}_ver( 'assets/kit/sprite.js' ), true );
		wp_add_inline_script( '{{prefix}}-kit-sprite', 'window.{{PREFIX}}_SPRITE=' . wp_json_encode( (string) file_get_contents( {{PREFIX}}_DIR . '/assets/img/icons.svg' ) ) . ';', 'before' ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		// Classes the site makes inline-level (data/inline-classes.json): assets/kit/sprite.js keeps them in place.
		wp_add_inline_script( '{{prefix}}-kit-sprite', 'window.{{PREFIX}}_INLINE=' . wp_json_encode( array_values( (array) {{prefix}}_data( 'inline-classes' ) ) ) . ';', 'before' );
		// A mega menu: its blocks sit in the site's panel element (.mega …) on the site, so the editor's content area
		// gets the panel's classes too (assets/kit/sprite.js), and editor.css keeps the panel visible there.
		if ( $post && '{{prefix}}_mega' === $post->post_type && function_exists( '{{prefix}}_mega_class' ) ) {
			$panel = preg_split( '/\s+/', {{prefix}}_mega_class( $post->ID ) . ' kit-mega-panel kit-mega-root' );
			wp_add_inline_script( '{{prefix}}-kit-sprite', 'window.{{PREFIX}}_ROOT=' . wp_json_encode( array_values( array_filter( array_map( 'sanitize_html_class', $panel ) ) ) ) . ';', 'before' );
		}
		// The page's body classes (pg-home …) on the canvas body: much of the site CSS is written for them.
		$body = (array) ( ( $pages[ $key ] ?? array() )['body'] ?? array() );
		if ( $body ) {
			wp_add_inline_script( '{{prefix}}-kit-sprite', 'window.{{PREFIX}}_BODY=' . wp_json_encode( array_values( array_map( 'sanitize_html_class', $body ) ) ) . ';', 'before' );
		}
	}
);
add_action(
	'enqueue_block_editor_assets',
	function () {
		wp_enqueue_script( '{{prefix}}-kit-editor', {{PREFIX}}_URI . '/assets/kit/editor.js', array( 'wp-hooks', 'wp-blocks' ), {{prefix}}_ver( 'assets/kit/editor.js' ), false );
	}
);

/* Inline <script>s that were inside the page content (data/scripts.json), after the page's own scripts. */
add_action(
	'wp_footer',
	function () {
		$key = {{prefix}}_page_key();
		if ( $key ) {
			foreach ( (array) ( {{prefix}}_data( 'scripts' )[ $key ] ?? array() ) as $script ) {
				echo $script . "\n"; // phpcs:ignore WordPress.Security.EscapeOutput -- from the theme's own data file.
			}
		}
	},
	99
);
