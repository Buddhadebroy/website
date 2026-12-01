<?php
/**
 * MultiVendorX Astra Child: loads the theme files. See README.md for the file structure.
 * Functions and shortcodes start with mvx_.
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

define( 'MVX_THEME_VERSION', '1.0.0' );
define( 'MVX_THEME_DIR', get_stylesheet_directory() );
define( 'MVX_THEME_URI', get_stylesheet_directory_uri() );

foreach ( array(
	'inc/helpers.php',
	'inc/customizer.php',
	'inc/icons.php',
	'inc/kadence.php',
	'inc/patterns.php',
	'inc/assets.php',
	'inc/menu.php',
	'inc/layout.php',
	'inc/importer.php',
	'inc/shortcodes.php',
	'inc/releases.php',
	'inc/release-pro.php',
	'woocommerce/woocommerce.php',
	'docs/docs.php',
	'graphic/graphic.php',
) as $mvx_file ) {
	require_once MVX_THEME_DIR . '/' . $mvx_file;
}
