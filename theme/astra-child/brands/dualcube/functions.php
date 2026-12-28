<?php
/**
 * DualCube only (inc/setup.php loads this file when DualCube is the selected brand).
 *
 * - inc/shortcodes.php                     [variation_display], [variable_product_variations], [api_meta]
 * - inc/woocommerce.php                    the single product page and the My Account links
 * - woocommerce/content-single-product.php the single product template
 * - 404.php                                the 404 page: the website's own page "not-found"
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

if ( class_exists( 'WooCommerce' ) ) {
	require_once __DIR__ . '/inc/shortcodes.php';
	require_once __DIR__ . '/inc/woocommerce.php';
}

/* The website also uses the light (300) and black (900) weights of the font picked in Customize → Typography. */
add_filter( 'astra_child_font_weights', static fn() => array( '300', '900' ) );

/*
 * A Section in a row that is centred on phones: Kadence prints "flex-start" and then "center" for it. The shared clean-up
 * (inc/kit.php, right after these) takes away the "center" of converted Sections, so the "flex-start" goes too: then the
 * page's own CSS centres the row, as on the website.
 */
function astra_child_dc_row_center( $css ) {
	return str_replace( 'justify-content:flex-start;justify-content:center;', 'justify-content:center;', (string) $css );
}
add_action(
	'wp_print_styles',
	static function () {
		$style = wp_styles()->registered['kadence_blocks_css'] ?? null;
		if ( ! is_admin() && $style && ! empty( $style->extra['after'] ) ) {
			$style->extra['after'] = array_map( 'astra_child_dc_row_center', array_filter( (array) $style->extra['after'], 'is_string' ) );
		}
	},
	997
);
add_filter( 'render_block', static fn( $html ) => ! is_admin() && str_contains( (string) $html, '<style' ) ? astra_child_dc_row_center( $html ) : $html, 19 );

/* bbPress forums: no post author line, and Kadence's layout assets. */
add_filter(
	'astra_single_post_meta',
	static function ( $html ) {
		return 'forum' === get_post_type() ? '' : $html;
	}
);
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

/*
 * The 404 page: the published page "not-found" (404.php), with its CSS and JS, at the wrong address and with the 404
 * status WordPress has already sent. After redirect_canonical (10), which still leads old addresses to their new one.
 * Without that page the theme's shared 404 page is shown.
 */
add_action(
	'template_redirect',
	static function () {
		if ( ! is_404() ) {
			return;
		}
		$page = get_page_by_path( 'not-found' );
		if ( ! $page || 'publish' !== $page->post_status ) {
			return;
		}
		query_posts( array( 'page_id' => $page->ID ) ); // phpcs:ignore WordPress.WP.DiscouragedFunctions -- the page takes the place of the empty 404 query.
		add_filter( 'template_include', static fn() => __DIR__ . '/404.php' );
	},
	99
);
