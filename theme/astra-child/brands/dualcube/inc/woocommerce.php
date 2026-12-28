<?php
/**
 * DualCube: the single product page and its links in the shared My Account header. The cart, checkout, payment and
 * My Account code is the theme's, for every brand (assets/woocommerce/woocommerce.php).
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/** Is this product's description a page built with Kadence blocks (or the plan picker)? */
function astra_child_dc_built_product( $id = 0 ) {
	$content = (string) get_post_field( 'post_content', $id ? $id : get_the_ID() );
	return str_contains( $content, '<!-- wp:kadence/' ) || has_shortcode( $content, 'variation_display' );
}

/* The single product template of this brand. */
add_filter(
	'wc_get_template_part',
	static function ( $template, $slug, $name ) {
		return 'content' === $slug && 'single-product' === $name && astra_child_dc_built_product() ? dirname( __DIR__ ) . '/woocommerce/content-single-product.php' : $template;
	},
	10,
	3
);

/* There the description fills the page: no tabs, "Description" heading, upsells or related products around it. */
add_action(
	'woocommerce_before_single_product',
	static function () {
		if ( ! astra_child_dc_built_product() ) {
			return;
		}
		remove_action( 'woocommerce_after_single_product_summary', 'woocommerce_output_product_data_tabs', 10 );
		remove_action( 'woocommerce_after_single_product_summary', 'woocommerce_upsell_display', 15 );
		remove_action( 'woocommerce_after_single_product_summary', 'woocommerce_output_related_products', 20 );
		add_action(
			'woocommerce_after_single_product_summary',
			static function () {
				echo '<div class="entry-content clear">';
				the_content();
				echo '</div>';
			},
			10
		);
	},
	1
);

/* Full width, without a sidebar, like the website's pages. */
foreach ( array( 'astra_page_layout' => 'no-sidebar', 'astra_get_content_layout' => 'page-builder' ) as $astra_child_dc_hook => $astra_child_dc_value ) {
	add_filter(
		$astra_child_dc_hook,
		static fn( $layout ) => is_product() && astra_child_dc_built_product( get_queried_object_id() ) ? $astra_child_dc_value : $layout,
		20
	);
}

/*
 * A description that is not the website's page code but has the plan picker: the CSS and JS of the website's product
 * pages (MooWoodle Pro), which style the picker, Buy Now and the price bar and make them work.
 */
add_action(
	'wp_enqueue_scripts',
	static function () {
		$brand = Astra_Child_Brand::active();
		if ( ! $brand || $brand->is_kit_page() || ! is_singular() || ! has_shortcode( (string) get_post_field( 'post_content', get_queried_object_id() ), 'variation_display' ) ) {
			return;
		}
		$pages = $brand->data( 'pages' );
		if ( isset( $pages['moowoodle-pro'] ) ) {
			$brand->enqueue( $pages['moowoodle-pro'] );
		}
	},
	21
);

/*
 * The plugins are products, not pages. Their file names on the static website (moowoodle-pro.html) go to the product;
 * without this WordPress guesses an address that starts the same, e.g. the changelog page.
 */
add_action(
	'template_redirect',
	static function () {
		$products = array(
			'moowoodle-pro'          => 'moowoodle-pro',
			'learncommerce-pro'      => 'learncommerce-pro',
			'stripe-payment-pro'     => 'moodle-stripe-payment-pro',
			'stripe-payment-gateway' => 'moodle-stripe-payment-gateway',
			'paypal-payment-gateway' => 'moodle-paypal-payment-gateway',
		);
		$name = is_404() ? trim( (string) $GLOBALS['wp']->request, '/' ) : '';
		$post = isset( $products[ $name ] ) ? get_page_by_path( $products[ $name ], OBJECT, 'product' ) : null;
		if ( $post && 'publish' === $post->post_status ) {
			wp_safe_redirect( get_permalink( $post ), 301 );
			exit;
		}
	},
	5
);

/* Products are edited in the block editor. */
add_filter(
	'use_block_editor_for_post_type',
	static fn( $can_edit, $post_type ) => 'product' === $post_type ? true : $can_edit,
	10,
	2
);

/* The links in the shared My Account header. */
add_filter(
	'astra_child_account_links',
	static function ( $links ) {
		$links['support'] = 'https://dualcube.com/support/';
		$links['email']   = 'admin@dualcube.com';
		return $links;
	}
);
