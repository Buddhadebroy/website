<?php
/**
 * Shortcodes:
 * - [api_meta]                      Prints a product meta value.
 * - [variation_display]             Variation picker + Buy Now button.
 * - [variable_product_variations]   Variation picker + add-to-cart form for any product by ID.
 * Also includes the variation dropdown -> radio buttons filter they rely on.
 *
 * @package Astra Child
 */

defined( 'ABSPATH' ) || exit;

/**
 * Convert WooCommerce's variation attribute <select> into radio buttons
 * (markup only; wiring lives in inc/footer-scripts.php).
 */
add_filter( 'woocommerce_dropdown_variation_attribute_options_html', 'astra_variation_radio_buttons', 10, 2 );

function astra_variation_radio_buttons( $html, $args ) {

	if ( is_admin() ) {
		return $html;
	}

	$options   = $args['options'];
	$attribute = $args['attribute'];
	$name      = $args['name'];

	if ( empty( $options ) ) {
		return $html;
	}

	$radios = '<div class="variation-radios">';

	foreach ( $options as $index => $option ) {

		$term = get_term_by( 'slug', $option, $attribute );

		$label = $term ? $term->name : $option;

		$checked = ( $index === 0 ) ? 'checked="checked"' : '';

		$radios .= '
		<label class="variation-radio">
			<input type="radio"
				   name="' . esc_attr( $name ) . '_radio"
				   value="' . esc_attr( $option ) . '"
				   ' . $checked . '>
			<span>' . esc_html( $label ) . '</span>
		</label>';
	}

	$radios .= '</div>';

	return $html . $radios;
}

/**
 * [api_meta key="" product_id="" label="" format=""]
 * Prints a product meta value, optionally formatted as a date.
 */
add_shortcode( 'api_meta', 'api_meta_shortcode' );
function api_meta_shortcode( $atts ) {
	$atts = shortcode_atts( array(
		'key'        => '',
		'product_id' => 0,
		'label'      => '',
		'format'     => '',
	), $atts );

	if ( empty( $atts['key'] ) ) {
		return '';
	}

	// Get product ID.
	$product_id = intval( $atts['product_id'] );
	if ( $product_id === 0 ) {
		global $product;
		if ( $product && is_a( $product, 'WC_Product' ) ) {
			$product_id = $product->get_id();
		}
	}

	if ( $product_id === 0 ) {
		return '';
	}

	// Get meta value.
	$value = get_post_meta( $product_id, $atts['key'], true );

	if ( empty( $value ) ) {
		return '';
	}

	if ( $atts['format'] === 'date' ) {
		try {
			$date  = new DateTime( $value );
			$value = $date->format( 'jS F, Y' );
		} catch ( Exception $e ) {}
	}

	return '<span class="value">' . esc_html( $value ) . '</span>';
}

/**
 * [variation_display]
 * Variation picker (price per variation) + Buy Now button for the current product.
 */
add_shortcode( 'variation_display', 'custom_variation_display_shortcode' );
function custom_variation_display_shortcode( $atts ) {
	global $product;

	if ( ! $product || ! is_a( $product, 'WC_Product' ) ) {
		return '<p>Please use this shortcode on a single product page.</p>';
	}

	if ( ! $product->is_type( 'variable' ) ) {
		return '<p>This product does not have variations.</p>';
	}

	$variations = $product->get_available_variations();
	if ( empty( $variations ) ) {
		return '<p>No variations available.</p>';
	}

	ob_start();
	?>
	<div class="custom-variation-wrapper">
		<?php foreach ( $variations as $variation ) :
			$variation_obj = wc_get_product( $variation['variation_id'] );
			$price         = $variation_obj->get_price();

			// Get variation attributes.
			$attributes      = explode( '-', $variation_obj->name );
			$variation_name  = $attributes[1];
			$variation_id    = $variation['variation_id'];

			// Get add to cart URL.
			$add_to_cart_url = add_query_arg(
				array(
					'add-to-cart'   => $product->get_id(),
					'variation_id'  => $variation_id,
					'quantity'      => 1,
				),
				get_permalink( wc_get_page_id( 'cart' ) )
			);

			// Add variation attributes to URL.
			foreach ( $attributes as $key => $value ) {
				$add_to_cart_url = add_query_arg( $key, $value, $add_to_cart_url );
			}
			?>
			<div class="variation-item" data-variation-id="<?php echo esc_attr( $variation_id ); ?>" data-add-to-cart-url="<?php echo esc_url( $add_to_cart_url ); ?>">
				<div class="variation-inner">
					<div class="variation-icon">
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
							<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
							<polyline points="22 4 12 14.01 9 11.01"></polyline>
						</svg>
					</div>

					<h5 class="variation-title"><?php echo esc_html( $variation_name ); ?></h5>

					<div class="variation-price-wrap">
						<div class="variation-price">
							$<?php echo number_format( $price, 0 ); ?>
						</div>
						<span class="variation-period">/Year</span>
					</div>
				</div>
			</div>
		<?php endforeach; ?>
	</div>
	<div class="buy-now-container">
		<button id="buyNowBtn" class="buy-now-btn">
			Buy Now
		</button>
	</div>
	<script>
	document.addEventListener('DOMContentLoaded', function() {
		// Select first variation by default
		const items = document.querySelectorAll('.variation-item');
		if (items.length > 0) {
			items[0].classList.add('active');
		}

		// Handle variation click
		items.forEach(function(item) {
			item.addEventListener('click', function() {
				items.forEach(function(el) {
					el.classList.remove('active');
				});
				this.classList.add('active');
			});
		});

		// Handle Buy Now button
		document.getElementById('buyNowBtn').addEventListener('click', function() {
			const active = document.querySelector('.variation-item.active');
			if (active) {
				const url = active.getAttribute('data-add-to-cart-url');
				if (url) {
					window.location.href = url;
				}
			} else {
				alert('Please select a variation first.');
			}
		});
	});
	</script>

	<?php
	return ob_get_clean();
}

/**
 * [variable_product_variations id="123" button_text="Add to Cart"]
 * Variation picker + add-to-cart form for any variable product by ID
 * (used on service rate pages).
 */
add_shortcode( 'variable_product_variations', 'display_variable_product_variations_shortcode' );
function display_variable_product_variations_shortcode( $atts ) {
	// Extract shortcode attributes.
	$atts = shortcode_atts( array(
		'id'          => null, // Product ID.
		'button_text' => 'Add to Cart',
	), $atts, 'variable_product_variations' );

	$product_id = intval( $atts['id'] );

	if ( ! $product_id ) {
		return '<p>Please provide a valid product ID: [variable_product_variations id="123"]</p>';
	}

	// Get the product.
	$product = wc_get_product( $product_id );

	if ( ! $product || $product->get_type() !== 'variable' ) {
		return '<p>This is not a valid variable product.</p>';
	}

	// Get variations.
	$variations = $product->get_available_variations();

	if ( empty( $variations ) ) {
		return '<p>No variations found for this product.</p>';
	}

	// Start output buffering.
	ob_start();
	?>
	<div class="variable-product-container" data-product-id="<?php echo esc_attr( $product_id ); ?>">

		<!-- Variation Selection Grid -->
		<div class="variation-wrapper">
			<?php
			$first_variation_id = null;
			foreach ( $variations as $index => $variation ) {
				$variation_id  = $variation['variation_id'];
				$variation_obj = wc_get_product( $variation_id );

				// Get the first attribute value as the label.
				$attributes  = $variation['attributes'];
				$first_attr  = reset( $attributes );
				$label       = $first_attr ? $first_attr : 'Option ' . ( $index + 1 );

				// If no attribute label, use the variation ID.
				if ( empty( $label ) || $label === 'Any' ) {
					$label = $variation_obj->get_name();
					$label = str_replace( $product->get_name(), '', $label );
					$label = trim( $label );
					if ( empty( $label ) ) {
						$label = 'Option ' . ( $index + 1 );
					}
				}

				// Extract time value from label (for formats like "5h", "10h").
				$display_label = $label;
				if ( strpos( $label, 'h' ) !== false ) {
					// Keep as is.
				}

				if ( $index === 0 ) {
					$first_variation_id = $variation_id;
				}
				?>
				<div class="variation-item <?php echo $index === 0 ? 'active' : ''; ?>"
					 data-variation-id="<?php echo esc_attr( $variation_id ); ?>"
					 data-variation-price="<?php echo esc_attr( $variation_obj->get_price() ); ?>"
					 data-variation-sku="<?php echo esc_attr( $variation_obj->get_sku() ); ?>"
					 data-variation-attributes='<?php echo json_encode( $variation['attributes'] ); ?>'>

					<h6><?php echo esc_html( $display_label ); ?></h6>
				</div>
				<?php
			}
			?>
		</div>
		<div class="variations-title">
			ESTIMATED PLAN COST
		</div>
		<!-- Variation Details -->
		<div class="variation-details" id="variation-details-<?php echo esc_attr( $product_id ); ?>">
			<?php if ( $first_variation_id ) :
				$first_variation = wc_get_product( $first_variation_id );
				?>
				<div class="variations-price">
					<span class="currency-symbol"><?php echo get_woocommerce_currency_symbol(); ?></span>
					<span id="display-price-<?php echo esc_attr( $product_id ); ?>"><?php echo esc_html( $first_variation->get_price() ); ?></span>
				</div>

				<form class="cart" action="<?php echo esc_url( wc_get_cart_url() ); ?>" method="post" enctype="multipart/form-data">
					<input type="hidden" name="add-to-cart" value="<?php echo esc_attr( $product_id ); ?>" />
					<input type="hidden" name="variation_id" id="variation-id-input-<?php echo esc_attr( $product_id ); ?>" value="<?php echo esc_attr( $first_variation_id ); ?>" />
					<button type="submit" class="add-to-cart-btn"><?php echo esc_html( $atts['button_text'] ); ?></button>
				</form>
			<?php endif; ?>
		</div>
	</div>
	<style>
		.variation-wrapper{
			display: flex;
			justify-content: space-between;
			background: #ff6c301c;
			padding: 0.25rem;
			border-radius: 0.313rem;
			 margin: 0.5rem 0 1.25rem 0;
		}
		.variation-item{
				width: 100%;
			text-align: center;
			cursor: pointer;
				}
		.variation-item h6{
			font-size: 0.813rem;
			padding: 0.313rem;
			border-radius: 0.313rem;
			transition: all 0.5s ease;
		}
		.variation-item.active h6{
			background: #FF6C30;
			color: #fff;
		}
		.variations-price{
			font-size: 32px;
			font-weight: 600;
			color: #000;
				padding-bottom: 20px;
    line-height: 1.5;
		}
		.variations-title{
			font-size: 16px;
			line-height: 1;
		}
		.add-to-cart-btn{
			width: 100%;
		}
	</style>
	<script>
	jQuery(document).ready(function($) {
		const productId = <?php echo esc_js( $product_id ); ?>;

		// Click handler for variation items
		$('.variation-item').on('click', function() {
			// Remove active class from all items
			$(this).siblings('.variation-item').removeClass('active');
			$(this).addClass('active');

			// Get variation data
			const variationId = $(this).data('variation-id');
			const variationPrice = $(this).data('variation-price');
			const variationSku = $(this).data('variation-sku');

			// Update display
			$('#display-price-' + productId).text(variationPrice);
			$('#display-sku-' + productId).text('SKU: ' + (variationSku || 'N/A'));
			$('#variation-id-input-' + productId).val(variationId);
		});


		// service rate page start
		$('.show-popup').on('click', function() {
			$('.popup-content-wrapper').addClass('show');
		});
		$('.close-btn').on('click', function() {
			$('.popup-content-wrapper').removeClass('show');
		});
		// service rate page end
	});
	</script>

	<?php
	return ob_get_clean();
}
