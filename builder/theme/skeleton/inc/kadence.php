<?php
/**
 * Kadence blocks made by the builder (child-themes/{{site}}/kadence).
 *
 * Kadence prints every block itself, on the site and in the editor, so both look the same. Its look is in the
 * block's Kadence settings; what Kadence has no setting for (hover, animation, grid …) is in the site CSS under
 * the block's class. This file only:
 *   - adds the element's other attributes back (kitAttrs: data-*, aria-*, role …) to the printed HTML
 *   - prints the real inline SVG for icons and drawings inside text (the editor shows them as images)
 *   - keeps the builder's attributes (kitAttrs, kitPage) when WordPress checks block attributes
 *
 * @package {{package}}
 */

defined( 'ABSPATH' ) || exit;

/** Inline SVGs by hash (data/svgs.json), for images with class kit-svg. */
function {{prefix}}_svg( $hash ) {
	$svgs = {{prefix}}_data( 'svgs' );
	return isset( $svgs[ $hash ] ) ? (string) $svgs[ $hash ] : '';
}

/** <img class="kit-i" src=".../icons/arrow.svg"> → the sprite icon; <img class="kit-svg" src=".../svg/<hash>.svg"> → the drawing. */
function {{prefix}}_swap_svgs( $html ) {
	if ( false === strpos( $html, 'kit-i' ) && false === strpos( $html, 'kit-svg' ) ) {
		return $html;
	}
	return (string) preg_replace_callback(
		'#<img\b[^>]*\bclass="[^"]*\bkit-(i|svg)\b[^"]*"[^>]*>#',
		function ( $m ) {
			if ( ! preg_match( '#/assets/kit/(icons|svg)/([\w-]+)\.svg#', $m[0], $f ) ) {
				return $m[0];
			}
			if ( 'icons' === $f[1] ) {
				return {{prefix}}_icon( $f[2] );
			}
			$svg = {{prefix}}_svg( $f[2] );
			return '' !== $svg ? $svg : $m[0];
		},
		$html
	);
}

/**
 * Kadence prints a few values for every block even when no setting asks for them, and that CSS beats the site
 * CSS: position:relative on every Section (breaks fixed/absolute/sticky elements), and margin, padding and
 * box-shadow resets on buttons. Removed for the builder's blocks (IDs {{prefix}}<6 hex>_<4 hex>); a value set in
 * the Kadence sidebar is printed separately and stays.
 */
function {{prefix}}_clean_kadence_css( $css ) {
	$id  = '{{prefix}}[0-9a-f]{6}_[0-9a-f]{4}';
	$css = (string) preg_replace( '/\.kadence-column' . $id . '\{position:relative;\}/', '', $css );
	// Headings: Kadence sets display:block on span/div headings; the site CSS has the real display.
	$css = (string) preg_replace_callback(
		'/([^{}]*\.kt-adv-heading' . $id . '[^{]*\{)([^}]*)\}/',
		function ( $m ) {
			return $m[1] . str_replace( 'display:block;', '', $m[2] ) . '}';
		},
		$css
	);
	// Kadence centres every vertical Section on tablet and mobile; the site CSS has the real alignment.
	$css = (string) preg_replace_callback(
		'/(\.kadence-column' . $id . ' > \.kt-inside-inner-col\{)([^}]*)\}/',
		function ( $m ) {
			return $m[1] . str_replace( 'justify-content:center;', '', $m[2] ) . '}';
		},
		$css
	);
	// The site CSS has each element's own display (grid, flex, block …).
	$css = (string) preg_replace( '/(\.kadence-column' . $id . ' > \.kt-inside-inner-col\{)display:flex;\}/', '', $css );
	return (string) preg_replace_callback(
		'/(\.kb-btn' . $id . '\.kb-button\{)([^}]*)\}/',
		function ( $m ) {
			return $m[1] . str_replace( array( 'padding:var(--kb-btn-padding);', 'margin:var(--kb-btn-margin);', 'box-shadow:none;' ), '', $m[2] ) . '}';
		},
		$css
	);
}

/* Kadence's CSS for the blocks of the page content, printed in <head>. */
add_action(
	'wp_print_styles',
	function () {
		$style = wp_styles()->registered['kadence_blocks_css'] ?? null;
		if ( ! is_admin() && $style && ! empty( $style->extra['after'] ) ) {
			$style->extra['after'] = array_map( '{{prefix}}_clean_kadence_css', array_filter( (array) $style->extra['after'], 'is_string' ) );
		}
	},
	998
);

add_filter(
	'render_block',
	function ( $html, $block ) {
		if ( is_admin() || '' === $html ) {
			return $html;
		}
		// Kadence's CSS printed next to a block (header and footer patterns …).
		if ( false !== strpos( $html, '<style' ) ) {
			$html = (string) preg_replace_callback(
				'#(<style[^>]*>)(.*?)(</style>)#s',
				function ( $m ) {
					return $m[1] . {{prefix}}_clean_kadence_css( $m[2] ) . $m[3];
				},
				$html
			);
		}
		$attrs = (array) ( $block['attrs']['kitAttrs'] ?? array() );
		if ( $attrs && class_exists( 'WP_HTML_Tag_Processor' ) ) {
			$p = new WP_HTML_Tag_Processor( $html );
			// The block's own element: the first tag that is not a <style> Kadence prints before it.
			while ( $p->next_tag() ) {
				if ( 'STYLE' === $p->get_tag() ) {
					continue;
				}
				foreach ( $attrs as $key => $value ) {
					if ( preg_match( '/^[a-zA-Z_:][a-zA-Z0-9_.:-]*$/', (string) $key ) && null === $p->get_attribute( $key ) ) {
						$p->set_attribute( $key, '' === $value ? true : (string) $value );
					}
				}
				break;
			}
			$html = $p->get_updated_html();
		}
		return {{prefix}}_swap_svgs( $html );
	},
	20,
	2
);

/* Keep the builder's attributes when WordPress or Kadence check block attributes on the server. */
add_filter(
	'register_block_type_args',
	function ( $args, $name ) {
		if ( 0 === strpos( $name, 'kadence/' ) || 'core/image' === $name ) {
			$args['attributes'] = array_merge(
				(array) ( $args['attributes'] ?? array() ),
				array(
					'kitAttrs' => array( 'type' => 'object' ),
					'kitPage'  => array( 'type' => 'string' ),
				)
			);
		}
		return $args;
	},
	10,
	2
);
