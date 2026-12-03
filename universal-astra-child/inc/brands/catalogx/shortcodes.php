<?php
/**
 * Shortcodes used inside the Kadence text blocks.
 *
 *   [cx_icon arrow]   an icon from assets/img/icons.svg
 *   [cx_year]         the current year
 *
 * @package UniversalAstraChild
 */

defined( 'ABSPATH' ) || exit;

add_shortcode(
	'cx_icon',
	function ( $atts ) {
		$atts = (array) $atts;
		return cx_icon( $atts['name'] ?? ( $atts[0] ?? 'arrow' ) );
	}
);

add_shortcode(
	'cx_year',
	function () {
		return esc_html( wp_date( 'Y' ) );
	}
);
