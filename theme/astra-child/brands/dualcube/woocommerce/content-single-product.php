<?php
defined( 'ABSPATH' ) || exit;

global $product;

do_action( 'woocommerce_before_single_product' );

if ( post_password_required() ) {
	echo get_the_password_form();
	return;
}
?>

<div id="product-<?php the_ID(); ?>" <?php wc_product_class( 'custom-single-product', $product ); ?>>
	<?php
	// Get available variations
	$variation_attributes = $product->get_variation_attributes();
	$available_variations = $product->get_available_variations();
	$attributes = $product->get_variation_attributes();
	?>
	

	<div class="custom-product-section">
		<?php
		do_action( 'woocommerce_after_single_product_summary' );
		?>
	</div>
</div>

<?php do_action( 'woocommerce_after_single_product' ); ?>