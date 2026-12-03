<?php
/**
 * WooCommerce behaviour: single-item cart, checkout country default,
 * payment gateway restrictions by country, and My Account page extras.
 *
 * @package Astra Child
 */

defined( 'ABSPATH' ) || exit;

// Remove Cart Page - redirect straight to checkout (or shop if cart is empty).
add_action( 'template_redirect', 'remove_cart_system' );
function remove_cart_system() {
	if ( ! is_cart() || ! WC()->cart ) {
		return;
	}
	if ( WC()->cart->is_empty() ) {
		wp_safe_redirect( wc_get_page_permalink( 'shop' ) );
		exit;
	}
	wp_safe_redirect( wc_get_checkout_url() );
	exit;
}

// Make the cart empty before adding a product (single-item cart).
add_filter( 'woocommerce_add_to_cart_validation', 'remove_cart_item_before_add_to_cart', 20, 3 );
function remove_cart_item_before_add_to_cart( $passed, $product_id, $quantity ) {
	if ( ! WC()->cart->is_empty() ) {
		WC()->cart->empty_cart();
	}
	return $passed;
}

// Remove View Cart link from mini cart.
remove_action( 'woocommerce_widget_shopping_cart_buttons', 'woocommerce_widget_shopping_cart_button_view_cart', 10 );
add_filter( 'woocommerce_widget_cart_item_quantity', function() {
	return '';
} );

// Disable PayPal & Stripe for Indian customers (keep Bank Transfer instead).
// 1. Force the front-end layout to default to the United States.
add_filter( 'default_checkout_billing_country', 'change_default_checkout_country_to_us' );
function change_default_checkout_country_to_us( $default_country ) {
	return 'US';
}

// 2. Filter the payment gateways based purely on the selected country.
add_filter( 'woocommerce_available_payment_gateways', 'payment_gateway_disable_for_india_fixed' );
function payment_gateway_disable_for_india_fixed( $available_gateways ) {
	if ( is_admin() ) {
		return $available_gateways;
	}

	if ( ! WC()->customer ) {
		return $available_gateways;
	}

	// Get the country selected by the user on checkout.
	$billing_country = WC()->customer->get_billing_country();

	// Clean fallback: If the checkout session is completely fresh and empty, assume US.
	if ( empty( $billing_country ) ) {
		$billing_country = 'US';
	}

	// Apply strict conditional routing.
	if ( 'IN' === $billing_country ) {
		// For Indian Customers: Keep Bank Transfer, remove international methods.
		unset( $available_gateways['ppcp-gateway'] );
		unset( $available_gateways['paypal'] );
		unset( $available_gateways['stripe'] );
	} else {
		// For International Customers (US, NL, etc.): Keep Stripe/PayPal, remove Bank Transfer.
		unset( $available_gateways['bacs'] );
	}

	return $available_gateways;
}

// My account page additional header content.
add_action( 'woocommerce_before_account_navigation', 'include_personal_details_and_advertisement' );
function include_personal_details_and_advertisement() {
	$current_user = wp_get_current_user();
	?>
	<div class="enable-customer-support">
		<div class="support-profile">
			<?php echo get_avatar( $current_user->user_email, 160 ); ?>
			<div class="shape-text">
				<h3><span>Hello</span> <?php echo $current_user->user_firstname; ?></h3>
				<p>Not <?php echo $current_user->display_name; ?>?</p>
				<a class="sign-out" href="<?php echo wp_logout_url( get_permalink( get_page_by_path( 'pricing' ) ) ); ?>"> ... Sign Out</a>
			</div>
		</div>
		<div class="customer-support-img">
			<div class="support-team">
				<p>If you need help</p>
				<a href="https://dualcube.com/support/" class="ticket">
					Create Support ticket
					<span class="arrow-account"></span>
				</a>
				<section>
				<div class="icon-container"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">
						<path d="M20,4H4C2.895,4,2,4.895,2,6v12c0,1.105,0.895,2,2,2h16c1.105,0,2-0.895,2-2V6C22,4.895,21.105,4,20,4z M20,8.236l-8,4.882 L4,8.236V6h16V8.236z"></path>
					</svg></div>
				<a href="mailto:admin@dualcube.com?Subject=Support Request: - <?php echo $current_user->display_name; ?> - " target="_top"> admin@dualcube.com</a></section>
			</div>
		</div>

	</div>
	<?php
}
