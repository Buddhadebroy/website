<?php
/**
 * Shortcodes used inside the Kadence text blocks.
 *
 *   [mvx_icon arrow]   an icon from assets/img/icons.svg
 *   [mvx_year]         the current year
 *
 * @package UniversalAstraChild
 */

defined( 'ABSPATH' ) || exit;

add_shortcode(
	'mvx_icon',
	function ( $atts ) {
		$atts = (array) $atts;
		return mvx_icon( $atts['name'] ?? ( $atts[0] ?? 'arrow' ) );
	}
);

add_shortcode(
	'mvx_year',
	function () {
		return esc_html( wp_date( 'Y' ) );
	}
);
