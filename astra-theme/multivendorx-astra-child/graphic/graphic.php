<?php
/**
 * Graphics: pictures, demos, calculators and comparison tables that are too detailed for Kadence blocks.
 *
 *   graphic/parts/   one PHP file per graphic. The file name is its name, the first comment line its label.
 *   graphic/block/   the block "MultiVendorX Graphic" that shows one of them (Kadence pages use this block).
 *
 * Use a graphic: the block, the shortcode [mvx_graphic name="home-rf-dgi"], or mvx_graphic( 'home-rf-dgi' ) in PHP.
 * Add one: put a new PHP file in graphic/parts/. Its CSS goes in assets/css/.
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

/** Every graphic: name => label. */
function mvx_graphics() {
	static $list = null;
	if ( null === $list ) {
		$list = array();
		foreach ( (array) glob( MVX_THEME_DIR . '/graphic/parts/*.php' ) as $file ) {
			$head                             = (string) file_get_contents( $file, false, null, 0, 300 ); // phpcs:ignore WordPress.WP.AlternativeFunctions
			$list[ basename( $file, '.php' ) ] = preg_match( '/\*\s+([^\n*@][^\n]*)/', $head, $m ) ? trim( $m[1] ) : basename( $file, '.php' );
		}
	}
	return $list;
}

/** HTML of one graphic. An extra class adds a wrapper. */
function mvx_graphic( $name, $class = '' ) {
	$name = sanitize_key( $name );
	$file = MVX_THEME_DIR . '/graphic/parts/' . $name . '.php';
	if ( '' === $name || ! is_readable( $file ) ) {
		return current_user_can( 'edit_posts' ) ? '<p class="mvx-graphic-missing">' . esc_html( sprintf( /* translators: %s: graphic name */ __( 'MultiVendorX: there is no graphic "%s".', 'multivendorx-child' ), $name ) ) . '</p>' : '';
	}
	ob_start();
	include $file;
	$html = mvx_fill_urls( trim( (string) ob_get_clean() ) );
	return $class ? '<div class="' . esc_attr( $class ) . '">' . $html . '</div>' : $html;
}

add_shortcode(
	'mvx_graphic',
	function ( $atts ) {
		$atts = shortcode_atts( array( 'name' => '', 'class' => '' ), $atts );
		return mvx_graphic( $atts['name'], sanitize_html_class( $atts['class'] ) );
	}
);

add_action(
	'init',
	function () {
		wp_register_script( 'mvx-graphic-editor', MVX_THEME_URI . '/assets/js/components/graphic-editor.js', array( 'wp-blocks', 'wp-block-editor', 'wp-components', 'wp-element', 'wp-server-side-render' ), mvx_ver( 'assets/js/components/graphic-editor.js' ), true );
		wp_add_inline_script( 'mvx-graphic-editor', 'window.mvxGraphics=' . wp_json_encode( mvx_graphics() ) . ';', 'before' );
		register_block_type( MVX_THEME_DIR . '/graphic/block' );
	}
);
