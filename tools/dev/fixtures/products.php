<?php
/**
 * Local WordPress only (tools/dev/setup.sh): the site's WooCommerce products from .build/manifest.json "products", each
 * with its description (products/<slug>.html). A new product gets sample plans, 1, 3 and 10 sites, at the prices on
 * its page; an existing one keeps its own. Run: wp eval-file products.php <kadence-code/site folder>
 */

if ( ! class_exists( 'WooCommerce' ) ) {
	echo "products: WooCommerce is not active\n";
	return;
}
$dir  = $args[0];
$list = json_decode( (string) file_get_contents( "$dir/.build/manifest.json" ), true )['products'] ?? array();
foreach ( $list as $item ) {
	$slug = basename( $item['slug'] );
	$code = (string) file_get_contents( "$dir/{$item['file']}" );
	// The same page from before it was a product would stay in the menus.
	$page = get_page_by_path( $item['key'] );
	if ( $page && str_contains( $page->post_content, '"kitPage":"' . $item['key'] . '"' ) ) {
		wp_delete_post( $page->ID, true );
	}
	$post    = get_page_by_path( $slug, OBJECT, 'product' );
	$product = $post ? wc_get_product( $post->ID ) : new WC_Product_Variable();
	if ( ! $post ) {
		$plans = new WC_Product_Attribute();
		$plans->set_name( 'License' );
		$plans->set_options( array( '1 Site', '3 Site', '10 Site' ) );
		$plans->set_visible( true );
		$plans->set_variation( true );
		$product->set_name( $item['title'] );
		$product->set_slug( $slug );
		$product->set_status( 'publish' );
		$product->set_virtual( true );
		$product->set_attributes( array( $plans ) );
	}
	$product->set_description( $code );
	$id = $product->save();
	if ( ! $post ) {
		preg_match_all( '/<b>\$(\d+)<\/b>/', $code, $prices );
		foreach ( array( '1 Site', '3 Site', '10 Site' ) as $i => $plan ) {
			$variation = new WC_Product_Variation();
			$variation->set_parent_id( $id );
			$variation->set_attributes( array( 'license' => $plan ) );
			$variation->set_regular_price( $prices[1][ $i ] ?? '49' );
			$variation->set_virtual( true );
			$variation->set_menu_order( $i );
			$variation->save();
		}
	}
	WC_Product_Variable::sync( $id );
	echo "product: $slug ($id)\n";
}
