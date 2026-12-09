<?php
/**
 * DualCube: the PHP of the dualcube.com child theme. Loaded only when DualCube is the selected brand (inc/setup.php),
 * which also loads assets/css/style.css and assets/js/custom.js.
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

require_once __DIR__ . '/inc/blog.php';        // Single post banner, author box, reading time.
require_once __DIR__ . '/inc/shortcodes.php';  // [api_meta], [variation_display], [variable_product_variations].
if ( class_exists( 'WooCommerce' ) ) {
	require_once __DIR__ . '/inc/woocommerce.php'; // Its links in the shared My Account header.
}

/* Home page flag for assets/js/custom.js (runs after inc/setup.php enqueues it at 30). */
add_action(
	'wp_enqueue_scripts',
	static function () {
		wp_localize_script( 'astra-child-brand-dualcube', 'astraChildData', array( 'isHome' => is_front_page() || is_home() ) );
	},
	31
);

/* bbPress pages: Kadence's layout assets. */
add_action(
	'wp_enqueue_scripts',
	static function () {
		if ( function_exists( 'is_bbpress' ) && is_bbpress() ) {
			wp_enqueue_style( 'kadence-global' );
			wp_enqueue_style( 'kadence-header' );
			wp_enqueue_script( 'kadence-navigation' );
		}
	},
	99
);

/* The single product content and the 404 page of this brand. */
add_filter(
	'wc_get_template_part',
	static function ( $template, $slug, $name ) {
		return 'content' === $slug && 'single-product' === $name ? __DIR__ . '/woocommerce/content-single-product.php' : $template;
	},
	10,
	3
);
add_filter(
	'404_template',
	static function () {
		return __DIR__ . '/404.php';
	}
);
