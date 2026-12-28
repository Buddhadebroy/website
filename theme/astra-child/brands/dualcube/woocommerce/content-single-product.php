<?php
/**
 * DualCube's single product: the product's description, built with blocks, is the whole page.
 *
 * The plan picker, the Buy Now button and the price bar come from [variation_display] in the description
 * (inc/shortcodes.php). The description itself is printed by the hook below (inc/woocommerce.php). A product without a
 * block description keeps WooCommerce's own layout.
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

global $product;

do_action( 'woocommerce_before_single_product' );

if ( post_password_required() ) {
	echo get_the_password_form(); // phpcs:ignore WordPress.Security.EscapeOutput
	return;
}
?>

<div id="product-<?php the_ID(); ?>" <?php wc_product_class( 'custom-single-product', $product ); ?>>
	<div class="custom-product-section">
		<?php do_action( 'woocommerce_after_single_product_summary' ); ?>
	</div>
</div>

<?php do_action( 'woocommerce_after_single_product' ); ?>
