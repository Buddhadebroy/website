<?php
/**
 * CSS, JS, fonts and icons of the HTML site.
 *
 * data/pages.json lists, for every page, the files its HTML page loaded, in the same order.
 * "_default" holds the files every page shares; it is used on normal WordPress pages (blog posts …).
 *
 * CSS layers, weakest first: astra (Astra), kadence (Kadence's default block CSS), site (the site CSS, made for the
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
		echo '<style id="{{prefix}}-layers">@layer astra,kadence,site;</style>' . "\n";
		foreach ( (array) ( $page['head'] ?? array() ) as $tag ) {
			echo str_replace( '{theme}', esc_url( {{PREFIX}}_URI ), $tag ) . "\n"; // phpcs:ignore WordPress.Security.EscapeOutput -- from the theme's own data file.
		}
	},
	1
);

/* Astra's CSS and Kadence's default CSS go in weaker layers than the site CSS. */
add_filter(
	'style_loader_tag',
	function ( $tag, $handle, $href ) {
		if ( is_admin() ) {
			return $tag;
		}
		if ( false !== strpos( (string) $href, '/kadence-blocks/dist/style-' ) ) {
			return '<style id="' . esc_attr( $handle ) . '-layer">@import url("' . esc_url_raw( $href ) . '") layer(kadence);</style>' . "\n";
		}
		if ( 'astra-theme-css' === $handle ) {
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
		if ( ! is_admin() ) {
			return;
		}
		$pages = {{prefix}}_data( 'pages' );
		$post  = get_post();
		$key   = $post && preg_match( '/"kitPage":"([a-z0-9_-]+)"/', (string) $post->post_content, $m ) ? $m[1] : '';
		{{prefix}}_enqueue( array( 'css' => (array) ( ( $pages[ $key ] ?? $pages['_default'] ?? array() )['css'] ?? array() ) ) );
		wp_enqueue_style( '{{prefix}}-kit-inline', {{PREFIX}}_URI . '/assets/kit/inline.css', array(), {{prefix}}_ver( 'assets/kit/inline.css' ) );
		wp_enqueue_style( '{{prefix}}-kit', {{PREFIX}}_URI . '/assets/kit/bridge.css', array(), {{prefix}}_ver( 'assets/kit/bridge.css' ) );
		wp_enqueue_style( '{{prefix}}-kit-editor', {{PREFIX}}_URI . '/assets/kit/editor.css', array(), {{prefix}}_ver( 'assets/kit/editor.css' ) );
		// The icon sprite in the editor canvas, for graphics and icons (<use href="#name">).
		wp_enqueue_script( '{{prefix}}-kit-sprite', {{PREFIX}}_URI . '/assets/kit/sprite.js', array(), {{prefix}}_ver( 'assets/kit/sprite.js' ), true );
		wp_add_inline_script( '{{prefix}}-kit-sprite', 'window.{{PREFIX}}_SPRITE=' . wp_json_encode( (string) file_get_contents( {{PREFIX}}_DIR . '/assets/img/icons.svg' ) ) . ';', 'before' ); // phpcs:ignore WordPress.WP.AlternativeFunctions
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
