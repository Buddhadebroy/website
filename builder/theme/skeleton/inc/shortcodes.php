<?php
/**
 * Shortcodes used inside the Kadence text blocks.
 *
 *   [{{prefix}}_icon arrow]   an icon from assets/img/icons.svg
 *   [{{prefix}}_year]         the current year
 *
 * @package {{package}}
 */

defined( 'ABSPATH' ) || exit;

add_shortcode(
	'{{prefix}}_icon',
	function ( $atts ) {
		$atts = (array) $atts;
		return {{prefix}}_icon( $atts['name'] ?? ( $atts[0] ?? 'arrow' ) );
	}
);

add_shortcode(
	'{{prefix}}_year',
	function () {
		return esc_html( wp_date( 'Y' ) );
	}
);
