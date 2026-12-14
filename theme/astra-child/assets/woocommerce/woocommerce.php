<?php
/**
 * WooCommerce: checkout, cart and My Account changes, the same for every brand.
 * Everything for WooCommerce is in this folder (assets/woocommerce/): this file, woocommerce.css and fonts/.
 * Loaded by functions.php only when WooCommerce is active. To remove it: delete that line and this folder.
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/* ---------------------------------------------------------------- Checkout */

// WooCommerce's own First name & Last name (billing address) are used; checkout.js shows Email right after them.

// The billing step holds the name, email and address (checkout.js, woocommerce.css): it gets a title that says so,
// unless the Checkout block already has its own (a title other than WooCommerce's defaults).
// Filter: astra_child_checkout_billing_step (array( 'title' => …, 'description' => … )).
add_filter(
	'render_block_data',
	static function ( $block ) {
		if ( 'woocommerce/checkout-billing-address-block' !== ( $block['blockName'] ?? '' ) ) {
			return $block;
		}
		$step     = apply_filters(
			'astra_child_checkout_billing_step',
			array(
				'title'       => __( 'Billing address', 'astra-child' ),
				'description' => __( 'Your name, email and address for the invoice and receipt.', 'astra-child' ),
			)
		);
		$defaults = array( '', 'Billing address', 'Billing and shipping address', __( 'Billing address', 'woocommerce' ), __( 'Billing and shipping address', 'woocommerce' ) );
		if ( in_array( $block['attrs']['title'] ?? '', $defaults, true ) ) {
			$block['attrs']['title'] = $step['title'];
			$texts                   = array( '', 'Enter the billing and shipping address that matches your payment method.', __( 'Enter the billing and shipping address that matches your payment method.', 'woocommerce' ) );
			if ( in_array( $block['attrs']['description'] ?? '', $texts, true ) ) {
				$block['attrs']['description'] = $step['description'];
			}
		}
		return $block;
	}
);

// Checkout opens with the United States selected.
add_filter(
	'default_checkout_billing_country',
	static function () {
		return 'US';
	}
);

// Payment methods by billing country: India → bank transfer only; everywhere else → PayPal / Stripe, no bank transfer.
add_filter(
	'woocommerce_available_payment_gateways',
	static function ( $gateways ) {
		if ( is_admin() || ! WC()->customer ) {
			return $gateways;
		}
		$country = WC()->customer->get_billing_country();
		if ( 'IN' === ( $country ? $country : 'US' ) ) {
			unset( $gateways['ppcp-gateway'], $gateways['paypal'], $gateways['stripe'] );
		} else {
			unset( $gateways['bacs'] );
		}
		return $gateways;
	}
);

/* -------------------------------------------------------------------- Cart */

// No cart page: to checkout, or to the shop when the cart is empty.
add_action(
	'template_redirect',
	static function () {
		if ( ! is_cart() || ! WC()->cart ) {
			return;
		}
		wp_safe_redirect( WC()->cart->is_empty() ? wc_get_page_permalink( 'shop' ) : wc_get_checkout_url() );
		exit;
	}
);

// One product per order: adding a product empties the cart first.
add_filter(
	'woocommerce_add_to_cart_validation',
	static function ( $passed ) {
		if ( WC()->cart && ! WC()->cart->is_empty() ) {
			WC()->cart->empty_cart();
		}
		return $passed;
	},
	20
);

// Mini cart: no "View cart" button, no quantity.
remove_action( 'woocommerce_widget_shopping_cart_buttons', 'woocommerce_widget_shopping_cart_button_view_cart', 10 );
add_filter( 'woocommerce_widget_cart_item_quantity', '__return_empty_string' );

/* -------------------------------------------------------------- My Account */

/**
 * Links of the My Account page. Filter astra_child_account_links to change them for a brand.
 *
 * @return array{support:string,affiliate:string,email:string,logout_to:string}
 */
function astra_child_account_links() {
	$pricing = get_page_by_path( 'pricing' );
	return apply_filters(
		'astra_child_account_links',
		array(
			'support'   => home_url( '/support/' ),
			'affiliate' => home_url( '/affiliate-dashboard/' ),
			'email'     => 'contact@' . wp_parse_url( home_url(), PHP_URL_HOST ),
			'logout_to' => $pricing ? get_permalink( $pricing ) : home_url( '/' ),
		)
	);
}

// Header above the account menu: the customer's profile and the support box.
add_action(
	'woocommerce_before_account_navigation',
	static function () {
		$user  = wp_get_current_user();
		$links = astra_child_account_links();
		?>
		<div class="enable-customer-support">
			<div class="support-profile">
				<?php echo get_avatar( $user->user_email, 160 ); ?>
				<div class="shape-text">
					<h3><span><?php esc_html_e( 'Hello', 'astra-child' ); ?></span> <?php echo esc_html( $user->user_firstname ); ?></h3>
					<p><?php /* translators: %s: display name */ printf( esc_html__( 'Not %s?', 'astra-child' ), esc_html( $user->display_name ) ); ?></p>
					<a class="sign-out" href="<?php echo esc_url( wp_logout_url( $links['logout_to'] ) ); ?>"><?php esc_html_e( '... Sign Out', 'astra-child' ); ?></a>
				</div>
			</div>
			<div class="customer-support-img">
				<div class="support-team">
					<p><?php esc_html_e( 'If you need help', 'astra-child' ); ?></p>
					<a href="<?php echo esc_url( $links['support'] ); ?>" class="ticket"><?php esc_html_e( 'Create Support ticket', 'astra-child' ); ?><span class="arrow-account"></span></a>
					<section>
						<div class="icon-container"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M20,4H4C2.895,4,2,4.895,2,6v12c0,1.105,0.895,2,2,2h16c1.105,0,2-0.895,2-2V6C22,4.895,21.105,4,20,4z M20,8.236l-8,4.882 L4,8.236V6h16V8.236z"></path></svg></div>
						<a href="<?php echo esc_url( 'mailto:' . $links['email'] . '?subject=' . rawurlencode( 'Support Request: - ' . $user->display_name . ' - ' ) ); ?>" target="_top"><?php echo esc_html( $links['email'] ); ?></a>
					</section>
				</div>
			</div>
		</div>
		<?php
	}
);

/**
 * Whether an affiliate plugin is active (AffiliateWP, SliceWP, YITH Affiliates, Solid Affiliate, Easy Affiliate,
 * Ultimate Affiliate Pro, Affiliates Manager, Coupon Affiliates). Filter astra_child_affiliate_active for another plugin.
 */
function astra_child_affiliate_active() {
	$active = function_exists( 'affiliate_wp' )
		|| class_exists( 'SliceWP' )
		|| function_exists( 'YITH_WCAF' ) || defined( 'YITH_WCAF' )
		|| defined( 'SOLID_AFFILIATE_DIR' ) || defined( 'SOLID_AFFILIATE_FILE' )
		|| defined( 'ESAF_VERSION' ) || defined( 'EASY_AFFILIATE_VERSION' )
		|| defined( 'UAP_PATH' )
		|| class_exists( 'WPAM_Plugin' )
		|| function_exists( 'wcusage_get_setting_value' );
	return (bool) apply_filters( 'astra_child_affiliate_active', $active );
}

// Account menu: no Downloads, no Support Ticket; Affiliate Dashboard before Logout when an affiliate plugin is active.
add_filter(
	'woocommerce_account_menu_items',
	static function ( $items ) {
		unset( $items['downloads'], $items['topics'] );
		$logout = $items['customer-logout'] ?? null;
		unset( $items['customer-logout'] );
		if ( astra_child_affiliate_active() ) {
			$items['affiliate-dashboard'] = __( 'Affiliate Dashboard', 'astra-child' );
		} else {
			unset( $items['affiliate-dashboard'] );
		}
		if ( null !== $logout ) {
			$items['customer-logout'] = $logout;
		}
		return $items;
	},
	999
);

// Affiliate Dashboard opens its own page.
add_filter(
	'woocommerce_get_endpoint_url',
	static function ( $url, $endpoint ) {
		return 'affiliate-dashboard' === $endpoint ? astra_child_account_links()['affiliate'] : $url;
	},
	10,
	2
);

/* ----------------------------------------------- Shop page that is a converted page */

/** The Shop page's ID when it is a converted page, else 0. */
function astra_child_kit_shop_page() {
	$shop = (int) wc_get_page_id( 'shop' );
	return astra_child_is_kit_post( $shop ) ? $shop : 0;
}

/*
 * A converted page set as WooCommerce's Shop page (Pricing as the shop): WooCommerce turns its address into the
 * product archive, so the page's blocks end up in the archive description, without the page's own CSS and layout,
 * above a product grid. When the Shop page is a converted page, its address shows the page itself, like any page;
 * WooCommerce still uses it as the Shop page for its links. Product search and category/tag archives stay archives.
 */
add_action(
	'pre_get_posts',
	static function ( $q ) {
		if ( is_admin() || ! $q->is_main_query() || '' !== (string) $q->get( 's' ) || ! $q->is_post_type_archive( 'product' ) || $q->is_tax() ) {
			return;
		}
		$shop = astra_child_kit_shop_page();
		if ( ! $shop ) {
			return;
		}
		$q->set( 'post_type', 'page' );
		$q->set( 'page_id', $shop );
		$q->set( 'tax_query', array() );
		$q->set( 'meta_query', array() );
		$q->set( 'wc_query', '' );
		$q->is_post_type_archive = false;
		$q->is_archive           = false;
		$q->is_page              = true;
		$q->is_singular          = true;
	},
	20
);

/* That page: WordPress's page template (WooCommerce would load its product archive template for the Shop page). */
add_filter(
	'template_include',
	static function ( $template ) {
		$shop = astra_child_kit_shop_page();
		if ( $shop && is_page( $shop ) ) {
			$page = get_page_template();
			return $page ? $page : ( get_singular_template() ? get_singular_template() : $template );
		}
		return $template;
	},
	100
);

/* ------------------------------------------------------------------ Assets */

/**
 * The theme's corner radius for WooCommerce pages: the button radius of Customize → Global → Buttons (Astra), the
 * same on the site's buttons. woocommerce.css uses it for buttons, and up to 10px for boxes (--wc-radius).
 */
function astra_child_wc_radius() {
	$fields = function_exists( 'astra_get_option' ) ? astra_get_option( 'button-radius-fields' ) : null;
	$top    = is_array( $fields ) && isset( $fields['desktop']['top'] ) && '' !== $fields['desktop']['top'] ? (float) $fields['desktop']['top'] : 6;
	$unit   = is_array( $fields ) && ! empty( $fields['desktop-unit'] ) && in_array( $fields['desktop-unit'], array( 'px', 'em', 'rem', '%' ), true ) ? $fields['desktop-unit'] : 'px';
	return $top . $unit;
}

/**
 * The money-back guarantee under the checkout's order summary (woocommerce.css): its title, text and the shield in
 * the brand colour (Astra global colour 1), as CSS values. Change or remove it with the filter
 * astra_child_checkout_guarantee (array( 'title' => …, 'text' => … ); an empty title hides it).
 */
function astra_child_checkout_guarantee_css() {
	$g = (array) apply_filters(
		'astra_child_checkout_guarantee',
		array(
			'title' => __( '30-Day Money-Back Guarantee', 'astra-child' ),
			'text'  => __( 'Full refund, no questions asked.', 'astra-child' ),
		)
	);
	if ( empty( $g['title'] ) ) {
		return '';
	}
	$str     = static function ( $v ) {
		return '"' . addcslashes( wp_strip_all_tags( (string) $v ), "\\\"\n\r" ) . '"';
	};
	$palette = function_exists( 'astra_get_option' ) ? astra_get_option( 'global-color-palette' ) : array();
	$color   = is_array( $palette ) && ! empty( $palette['palette'][0] ) ? (string) $palette['palette'][0] : '#046bd2';
	$color   = preg_match( '/^#[0-9a-f]{3,8}$/i', $color ) ? $color : '#046bd2';
	$svg     = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M12 2 4 5v6.2c0 5 3.4 9.4 8 10.8 4.6-1.4 8-5.8 8-10.8V5z' fill='" . $color . "'/><path d='m8.5 12 2.4 2.4 4.6-5' fill='none' stroke='%23fff' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/></svg>";
	$svg     = str_replace( array( '#', '<', '>' ), array( '%23', '%3C', '%3E' ), str_replace( '%23fff', '#fff', $svg ) );
	return 'body.woocommerce-checkout{--co-guarantee-title:' . $str( $g['title'] ) . ';--co-guarantee-text:' . $str( $g['text'] ?? '' ) . ';--co-guarantee-icon:url("data:image/svg+xml,' . $svg . '")}';
}

/**
 * Does this page need WooCommerce's shop scripts (add to cart, woocommerce.js, blockUI)? Its own pages (shop, product,
 * cart, checkout, account), a page whose content has WooCommerce blocks, shortcodes or AJAX add-to-cart buttons, and
 * any page while the cart has items (the header mini cart removes them with add-to-cart.js).
 */
function astra_child_needs_wc_scripts() {
	if ( is_woocommerce() || is_cart() || is_checkout() || is_account_page() ) {
		return true;
	}
	if ( function_exists( 'WC' ) && WC()->cart && ! WC()->cart->is_empty() ) {
		return true;
	}
	if ( is_singular() ) {
		$content = (string) get_post_field( 'post_content', get_queried_object_id() );
		foreach ( array( 'wp:woocommerce/', '[product', '[add_to_cart', '[woocommerce', 'ajax_add_to_cart', 'wp:kadence/products', 'kadence-woo' ) as $marker ) {
			if ( false !== stripos( $content, $marker ) ) {
				return true;
			}
		}
	}
	return (bool) apply_filters( 'astra_child_needs_wc_scripts', false );
}

/*
 * Other pages: without WooCommerce's shop scripts. Kept on every page: the cart fragments (the header cart count) and
 * order attribution (it records where a buyer first came from, often a page outside the shop). A script another
 * script needs is still printed: WordPress prints dependencies whether they are queued or not.
 */
add_action(
	'wp_enqueue_scripts',
	static function () {
		if ( is_admin() || astra_child_needs_wc_scripts() ) {
			return;
		}
		foreach ( array( 'wc-add-to-cart', 'woocommerce', 'wc-jquery-blockui', 'jquery-blockui' ) as $handle ) {
			wp_dequeue_script( $handle );
		}
	},
	100
);

// On WooCommerce pages only, before the brand's style.css (priority 30), so a brand can still override it.
add_action(
	'wp_enqueue_scripts',
	static function () {
		if ( ! ( is_woocommerce() || is_cart() || is_checkout() || is_account_page() ) ) {
			return;
		}
		wp_enqueue_style( 'astra-child-woocommerce', get_stylesheet_directory_uri() . '/assets/woocommerce/woocommerce.css', array(), (string) filemtime( __DIR__ . '/woocommerce.css' ) );
		// WooCommerce's icon font (account menu, show password): Astra replaces WooCommerce's CSS, which declares it.
		$fonts = plugins_url( 'assets/fonts/', WC_PLUGIN_FILE );
		wp_add_inline_style(
			'astra-child-woocommerce',
			'@font-face{font-family:"WooCommerce";src:url("' . esc_url( $fonts . 'WooCommerce.woff2' ) . '") format("woff2"),url("' . esc_url( $fonts . 'WooCommerce.woff' ) . '") format("woff");font-weight:400;font-style:normal;font-display:block}'
			. ':root{--wc-radius:' . astra_child_wc_radius() . '}'
		);
		if ( is_checkout() ) {
			wp_add_inline_style( 'astra-child-woocommerce', astra_child_checkout_guarantee_css() );
			wp_enqueue_script( 'astra-child-checkout', get_stylesheet_directory_uri() . '/assets/woocommerce/checkout.js', array(), (string) filemtime( __DIR__ . '/checkout.js' ), array( 'in_footer' => true ) );
		}
	},
	25
);
