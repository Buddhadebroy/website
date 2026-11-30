<?php
/**
 * Adds the MultiVendorX icons (data/icons.json) to Kadence, so you can choose them in the icon picker.
 * The editor gets them in assets/js/components/editor.js.
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

add_filter(
	'kadence_svg_icons',
	function ( $icons ) {
		return array_merge( $icons, mvx_data( 'icons' ) );
	}
);
