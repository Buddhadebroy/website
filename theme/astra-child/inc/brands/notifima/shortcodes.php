<?php
/**
 * Shortcodes used inside the Kadence text blocks.
 *
 *   [nf_icon arrow]   an icon from assets/img/icons.svg
 *   [nf_year]         the current year
 *
 * @package UniversalAstraChild
 */

defined( 'ABSPATH' ) || exit;

add_shortcode(
	'nf_icon',
	function ( $atts ) {
		$atts = (array) $atts;
		return nf_icon( $atts['name'] ?? ( $atts[0] ?? 'arrow' ) );
	}
);

add_shortcode(
	'nf_year',
	function () {
		return esc_html( wp_date( 'Y' ) );
	}
);
