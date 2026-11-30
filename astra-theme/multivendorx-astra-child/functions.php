<?php
/**
 * MultiVendorX Astra Child: loads the theme files. See README.md for the file structure.
 * Functions use the prefix mvxt_ because the MultiVendorX plugin owns mvx_.
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

define( 'MVXT_VERSION', '1.0.0' );
define( 'MVXT_DIR', get_stylesheet_directory() );
define( 'MVXT_URI', get_stylesheet_directory_uri() );

foreach ( array(
	'inc/helpers.php',
	'inc/customizer.php',
	'inc/elements.php',
	'inc/patterns.php',
	'inc/assets.php',
	'inc/menu.php',
	'inc/layout.php',
	'inc/importer.php',
	'inc/shortcodes.php',
	'inc/forms.php',
	'inc/releases.php',
	'inc/release-pro.php',
	'woocommerce/woocommerce.php',
	'docs/docs.php',
) as $mvxt_file ) {
	require_once MVXT_DIR . '/' . $mvxt_file;
}
