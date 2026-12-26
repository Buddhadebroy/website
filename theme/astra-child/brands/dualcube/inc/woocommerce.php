<?php
/**
 * DualCube: its own links in the shared My Account header (as in the dualcube.com child theme). The cart, checkout,
 * payment and My Account code is the theme's, for every brand (assets/woocommerce/woocommerce.php).
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

add_filter(
	'astra_child_account_links',
	static function ( $links ) {
		$links['support'] = 'https://dualcube.com/support/';
		$links['email']   = 'admin@dualcube.com';
		return $links;
	}
);
