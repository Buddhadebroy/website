<?php
/**
 * WooCommerce: header cart count and the My Account welcome box.
 * Everything for WooCommerce is in this folder. Runs only when WooCommerce is active.
 * Payment, cart and checkout rules are not changed.
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

if ( ! class_exists( 'WooCommerce' ) ) {
	return;
}

add_action(
	'wp_enqueue_scripts',
	function () {
		if ( is_account_page() ) {
			wp_enqueue_style( 'mvxt-woocommerce', MVXT_URI . '/woocommerce/css/woocommerce.css', array(), mvxt_ver( 'woocommerce/css/woocommerce.css' ) );
		}
		if ( mvxt_opt( 'use_header' ) ) {
			wp_enqueue_script( 'wc-cart-fragments' );
		}
	},
	30
);

/* The number on the header cart icon. */
add_filter(
	'woocommerce_add_to_cart_fragments',
	function ( $fragments ) {
		$fragments['.hdr .cart .n'] = '<span class="n">' . (int) WC()->cart->get_cart_contents_count() . '</span>';
		return $fragments;
	}
);

/* My Account: a welcome and support box above the account menu. */
add_action(
	'woocommerce_before_account_navigation',
	function () {
		$user  = wp_get_current_user();
		$email = mvxt_opt( 'support_email' );
		?>
		<div class="mvxt-account">
			<?php echo get_avatar( $user->ID, 64 ); ?>
			<div>
				<b><?php echo esc_html( sprintf( /* translators: %s: name */ __( 'Hello, %s', 'multivendorx-child' ), $user->display_name ) ); ?></b>
				<a href="<?php echo esc_url( wc_logout_url() ); ?>"><?php esc_html_e( 'Sign out', 'multivendorx-child' ); ?></a>
			</div>
			<p>
				<?php esc_html_e( 'Need help?', 'multivendorx-child' ); ?>
				<a href="<?php echo esc_url( mvxt_opt( 'support_url' ) ); ?>"><?php esc_html_e( 'Contact support', 'multivendorx-child' ); ?></a>
				<?php if ( $email ) : ?>
					<a href="<?php echo esc_url( 'mailto:' . $email ); ?>"><?php echo esc_html( $email ); ?></a>
				<?php endif; ?>
			</p>
		</div>
		<?php
	}
);
