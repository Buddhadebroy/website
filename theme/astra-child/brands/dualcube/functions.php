<?php
/**
 * DualCube: the PHP of the dualcube.com child theme. Loaded only when DualCube is the selected brand (inc/setup.php),
 * which also loads assets/css/style.css and assets/js/custom.js.
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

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

/* The theme's mega menus (Appearance → Mega Menus) with this site's class names, which its CSS styles. */
add_filter(
	'astra_child_mega_item_class',
	static function () {
		return 'mega-menu-enabled';
	}
);
add_filter(
	'astra_child_mega_panel_class',
	static function ( $class ) {
		return trim( $class . ' mega-menu-content' );
	}
);

/* Blog posts, blog lists and docs pages: the theme's shared design (templates/, assets/single-post/, assets/betterdocs/). */

/* bbPress forums: no post author line. */
add_filter(
	'astra_single_post_meta',
	static function ( $html ) {
		return 'forum' === get_post_type() ? '' : $html;
	}
);

/* Products in the block editor. */
add_filter(
	'use_block_editor_for_post_type',
	static function ( $can_edit, $post_type ) {
		return 'product' === $post_type ? true : $can_edit;
	},
	10,
	2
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
