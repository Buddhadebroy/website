<?php
/**
 * DualCube's product shortcodes, in the website's design:
 * - [variation_display]             The plan picker, Buy Now and the price bar at the bottom of the screen.
 * - [plan_price]                    The price, saving or price per site of one plan, for the price cards.
 * - [variable_product_variations]   Plans and an "Add to Cart" button for any product by ID (service rates).
 * - [api_meta]                      A product meta value.
 *
 * Names and prices come from the product's variations: change them in WooCommerce only.
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/** A price as the website writes it: $49, or $49.50. */
function astra_child_dc_price( $price ) {
	$price = (float) $price;
	return html_entity_decode( wp_strip_all_tags( wc_price( $price, array( 'decimals' => floor( $price ) === $price ? 0 : wc_get_price_decimals() ) ) ) );
}

/**
 * The plans of a product: name, price and link that puts the plan in the cart. A product without variations is one plan.
 * Plans named by their number of sites ("3 Sites License, Yearly Package") are in the order 1, 3, 10, however they are
 * sorted in WooCommerce: the picker, the price bar and the price cards take a plan by its place.
 *
 * @return array[] id, name, label (short name: "3 Sites"), sites (0: not in the name), amount, price, url.
 */
function astra_child_dc_plans( $product ) {
	$plans = array();
	foreach ( $product->is_type( 'variable' ) ? $product->get_available_variations( 'objects' ) : array( $product ) as $item ) {
		if ( ! $item->is_purchasable() || ! $item->is_in_stock() ) {
			continue;
		}
		$args = array( 'add-to-cart' => $product->get_id(), 'quantity' => 1 );
		$name = $product->get_name();
		if ( $item->is_type( 'variation' ) ) {
			$args = array_merge( $args, array( 'variation_id' => $item->get_id() ), array_map( 'rawurlencode', array_filter( $item->get_variation_attributes() ) ) );
			$name = wc_get_formatted_variation( $item, true, false );
		}
		$sites   = preg_match( '/^\s*(\d+)\s*sites?\b/i', $name, $m );
		$amount  = (float) wc_get_price_to_display( $item );
		$plans[] = array(
			'id'     => $item->get_id(),
			'name'   => $name,
			'label'  => $sites ? trim( $m[0] ) : $name,
			'sites'  => $sites ? (int) $m[1] : 0,
			'amount' => $amount,
			'price'  => astra_child_dc_price( $amount ),
			'url'    => add_query_arg( $args, wc_get_cart_url() ),
		);
	}
	if ( ! in_array( 0, array_column( $plans, 'sites' ), true ) ) {
		usort( $plans, static fn( $a, $b ) => $a['sites'] <=> $b['sites'] );
	}
	return $plans;
}

/** The product a shortcode is about: its id="", else the product being shown. */
function astra_child_dc_shortcode_product( $id ) {
	$product = $id ? wc_get_product( (int) $id ) : ( $GLOBALS['product'] ?? null );
	return $product instanceof WC_Product ? $product : null;
}

/** A note for editors only; visitors see nothing. */
function astra_child_dc_shortcode_note( $text ) {
	return current_user_can( 'edit_posts' ) ? '<p><em>' . esc_html( $text ) . '</em></p>' : '';
}

/**
 * [variation_display id="" period="Year" button="Buy Now" note_title="" note=""]
 *
 * The markup of the website's product pages (.mz-pt, .mz-buynow, .mz-bar), so their CSS and JS work here too. data-cart:
 * the link Buy Now opens while that plan is selected. The price bar goes to the end of the page (wp_footer).
 */
add_shortcode(
	'variation_display',
	static function ( $atts ) {
		$atts    = shortcode_atts(
			array(
				'id'         => 0,
				'period'     => __( 'Year', 'astra-child' ),
				'button'     => __( 'Buy Now', 'astra-child' ),
				'note_title' => __( 'Every plan has every feature.', 'astra-child' ),
				'note'       => __( 'Pick how many sites you run.', 'astra-child' ),
			),
			$atts,
			'variation_display'
		);
		$product = astra_child_dc_shortcode_product( $atts['id'] );
		$plans   = $product ? astra_child_dc_plans( $product ) : array();
		if ( ! $plans ) {
			return astra_child_dc_shortcode_note( __( 'Plan picker: shown on a product that has variations with a price.', 'astra-child' ) );
		}

		$cards = '';
		foreach ( $plans as $i => $plan ) {
			$cards .= sprintf(
				'<button type="button" role="radio" aria-checked="%1$s" data-cart="%2$s"><span>%3$s</span><b>%4$s</b><small>/%5$s</small><svg class="tk" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 12.5l2.7 2.7L16.5 9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>',
				0 === $i ? 'true' : 'false',
				esc_url( $plan['url'] ),
				esc_html( $plan['label'] ),
				esc_html( $plan['price'] ),
				esc_html( $atts['period'] )
			);
		}

		static $bar = false; // One bar on a page.
		if ( ! $bar ) {
			$bar = true;
			add_action( 'wp_footer', static fn() => print astra_child_dc_price_bar( $plans, $atts ), 5 ); // phpcs:ignore WordPress.Security.EscapeOutput -- escaped there.
		}

		return sprintf(
			'<div class="mz-pt" id="buy" role="radiogroup" aria-label="%1$s">%2$s</div><a class="btn mz-buynow" href="%3$s" rel="nofollow">%4$s</a>',
			esc_attr__( 'Choose a plan', 'astra-child' ),
			$cards,
			esc_url( $plans[0]['url'] ),
			esc_html( $atts['button'] )
		);
	}
);

/** The price bar that slides in at the bottom once the first section has scrolled away. */
function astra_child_dc_price_bar( $plans, $atts ) {
	$period = 'year' === strtolower( $atts['period'] ) ? 'yr' : strtolower( $atts['period'] );
	$plan   = '';
	foreach ( $plans as $i => $p ) {
		// "3 Site" on the card is "3 sites" in the bar.
		$name  = $p['sites'] ? $p['sites'] . ( 1 === $p['sites'] ? ' site' : ' sites' ) : $p['label'];
		$plan .= sprintf( '<button type="button" role="radio" aria-checked="%s"><span class="n">%s</span><span class="p">%s<small>/%s</small></span></button>', 0 === $i ? 'true' : 'false', esc_html( $name ), esc_html( $p['price'] ), esc_html( $period ) );
	}
	return sprintf(
		'<div class="mz-bar" id="mz-bar" role="region" aria-label="%1$s"><div class="mz-bar-in"><p class="mz-bar-note"><b>%2$s</b>%3$s</p><div class="mz-bar-pt" role="radiogroup" aria-label="%4$s"><span class="mz-bar-ind" aria-hidden="true"></span>%5$s</div><a class="btn mz-buynow" href="%6$s" rel="nofollow">%7$s<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div></div>',
		esc_attr__( 'Choose a plan and buy', 'astra-child' ),
		esc_html( $atts['note_title'] ),
		esc_html( $atts['note'] ),
		esc_attr__( 'Choose a plan', 'astra-child' ),
		$plan,
		esc_url( $plans[0]['url'] ),
		esc_html( $atts['button'] )
	);
}

/**
 * [plan_price plan="2" show="price" id=""]
 *
 * One value of a plan, as text: plan="1" is the first plan of the picker. show: "price" ($349), "save" (Save 42%, against
 * the first plan's price per site) or "per-site" ($116 per site). Nothing when there is no saving or no number of sites.
 */
add_shortcode(
	'plan_price',
	static function ( $atts ) {
		$atts    = shortcode_atts( array( 'plan' => 1, 'show' => 'price', 'id' => 0 ), $atts, 'plan_price' );
		$product = astra_child_dc_shortcode_product( $atts['id'] );
		$plans   = $product ? astra_child_dc_plans( $product ) : array();
		$plan    = $plans[ (int) $atts['plan'] - 1 ] ?? null;
		if ( ! $plan ) {
			return '';
		}
		if ( 'price' === $atts['show'] ) {
			return esc_html( $plan['price'] );
		}
		if ( ! $plan['sites'] ) {
			return '';
		}
		if ( 'per-site' === $atts['show'] ) {
			/* translators: %s: price */
			return esc_html( sprintf( __( '%s per site', 'astra-child' ), astra_child_dc_price( round( $plan['amount'] / $plan['sites'] ) ) ) );
		}
		$full = $plans[0]['sites'] ? $plans[0]['amount'] / $plans[0]['sites'] * $plan['sites'] : 0;
		$save = $full > 0 ? (int) round( 100 - 100 * $plan['amount'] / $full ) : 0;
		/* translators: %d: percentage */
		return $save > 0 ? esc_html( sprintf( __( 'Save %d%%', 'astra-child' ), $save ) ) : '';
	}
);

/**
 * [variable_product_variations id="123" button_text="Add to Cart"]
 *
 * The plans of any product as radio buttons in the picker's look, each with its price, and one button. No JavaScript.
 */
add_shortcode(
	'variable_product_variations',
	static function ( $atts ) {
		$atts    = shortcode_atts( array( 'id' => 0, 'button_text' => __( 'Add to Cart', 'astra-child' ) ), $atts, 'variable_product_variations' );
		$product = $atts['id'] ? astra_child_dc_shortcode_product( $atts['id'] ) : null;
		$plans   = $product && $product->is_type( 'variable' ) ? astra_child_dc_plans( $product ) : array();
		if ( ! $plans ) {
			return astra_child_dc_shortcode_note( __( 'Rates: give the ID of a product that has variations, [variable_product_variations id="123"].', 'astra-child' ) );
		}
		$options = '';
		foreach ( $plans as $i => $plan ) {
			$options .= sprintf( '<label><input type="radio" name="variation_id" value="%d"%s><span>%s</span><b>%s</b></label>', $plan['id'], checked( 0, $i, false ), esc_html( $plan['name'] ), esc_html( $plan['price'] ) );
		}
		return sprintf(
			'<form class="dc-rates" action="%s" method="post"><input type="hidden" name="add-to-cart" value="%d"><div class="dc-rates-pt" role="radiogroup" aria-label="%s">%s</div><button type="submit" class="btn btn-p">%s</button></form>',
			esc_url( wc_get_cart_url() ),
			$product->get_id(),
			esc_attr( $product->get_name() ),
			$options,
			esc_html( $atts['button_text'] )
		);
	}
);

/**
 * [api_meta key="" product_id="" label="" format="" default=""]
 * A product meta value, format="date" as "1st January, 2026". default: the text shown while the product has no value.
 */
add_shortcode(
	'api_meta',
	static function ( $atts ) {
		$atts    = shortcode_atts( array( 'key' => '', 'product_id' => 0, 'label' => '', 'format' => '', 'default' => '' ), $atts, 'api_meta' );
		$product = astra_child_dc_shortcode_product( $atts['product_id'] );
		$value   = $product && '' !== $atts['key'] ? get_post_meta( $product->get_id(), $atts['key'], true ) : '';
		if ( ! is_scalar( $value ) || '' === (string) $value ) {
			$value = $atts['default'];
			if ( '' === $value ) {
				return '';
			}
		} elseif ( 'date' === $atts['format'] && false !== strtotime( (string) $value ) ) {
			$value = date_i18n( 'jS F, Y', strtotime( (string) $value ) );
		}
		return ( '' !== $atts['label'] ? '<span class="label">' . esc_html( $atts['label'] ) . '</span> ' : '' ) . '<span class="value">' . esc_html( $value ) . '</span>';
	}
);
