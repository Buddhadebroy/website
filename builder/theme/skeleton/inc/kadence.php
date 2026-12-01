<?php
/**
 * Prints the original HTML of the site for the Kadence blocks made by kit/kadence.
 *
 * Each block keeps its original tag and attributes in "kitTag" and "kitAttrs". On the front end the theme prints
 * that tag with the block's class (plus the Kadence ID class, so styles set in the Kadence sidebar still apply)
 * and skips Kadence's wrapper divs. The page then has exactly the HTML the site CSS and JS expect.
 *
 * Switch a block to Kadence's own output: select it → Advanced → "Print the original HTML" off.
 *
 * @package {{package}}
 */

defined( 'ABSPATH' ) || exit;

/** Is this one of the kit's blocks, printed as original HTML? */
function {{prefix}}_kit_block( $block ) {
	return ! empty( $block['attrs']['kitTag'] ) && empty( $block['attrs']['kitOff'] );
}

/** Original HTML of a kit block and everything inside it. */
function {{prefix}}_kit_html( $block ) {
	$a    = (array) $block['attrs'];
	$tag  = (string) $a['kitTag'];
	$name = (string) $block['blockName'];
	$uid  = (string) ( $a['uniqueID'] ?? '' );

	if ( 'kadence/singlebtn' === $name ) {
		$inner = (string) ( $a['text'] ?? '' );
	} elseif ( 'kadence/advancedheading' === $name ) {
		// The saved text, without the outer tag Kadence saved.
		$inner = (string) preg_replace( '#^\s*<([a-z0-9]+)\b[^>]*>(.*)</\1>\s*$#is', '$2', (string) $block['innerHTML'] );
	} else {
		$parts = array();
		foreach ( (array) $block['innerBlocks'] as $child ) {
			$parts[] = {{prefix}}_kit_block( $child ) ? {{prefix}}_kit_html( $child ) : render_block( $child );
		}
		$inner = implode( empty( $a['kitTight'] ) ? "\n" : '', $parts );
	}
	if ( 'none' === $tag || ! preg_match( '/^[a-z][a-z0-9-]*$/', $tag ) ) {
		return $inner;
	}

	$id_class = array(
		'kadence/column'          => 'kadence-column',
		'kadence/advancedheading' => 'kt-adv-heading',
		'kadence/singlebtn'       => 'kb-btn',
	);
	$class = trim( ( $a['className'] ?? '' ) . ( $uid && isset( $id_class[ $name ] ) ? ' ' . $id_class[ $name ] . $uid : '' ) );
	$attrs = $class ? array( 'class' => $class ) : array();
	if ( 'kadence/singlebtn' === $name ) {
		if ( isset( $a['link'] ) ) {
			$attrs['href'] = $a['link'];
		}
		if ( ! empty( $a['target'] ) ) {
			$attrs['target'] = $a['target'];
		}
	}
	$attrs = array_merge( $attrs, (array) ( $a['kitAttrs'] ?? array() ) );

	$html = '<' . $tag;
	foreach ( $attrs as $key => $value ) {
		if ( ! preg_match( '/^[a-zA-Z_:][a-zA-Z0-9_.:-]*$/', (string) $key ) ) {
			continue;
		}
		$value = (string) $value;
		$html .= '' === $value ? ' ' . $key : ' ' . $key . '="' . ( in_array( $key, array( 'href', 'src', 'action' ), true ) ? esc_url( $value ) : esc_attr( $value ) ) . '"';
	}
	$void = array( 'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr' );
	return in_array( $tag, $void, true ) ? $html . '>' : $html . '>' . $inner . '</' . $tag . '>';
}

/* Top-level blocks: print the original HTML instead of rendering the Kadence block. */
add_filter(
	'pre_render_block',
	function ( $pre, $block ) {
		return null === $pre && ! is_admin() && {{prefix}}_kit_block( $block ) ? {{prefix}}_kit_html( $block ) : $pre;
	},
	10,
	2
);

/* Kit blocks inside a block that uses Kadence's own output. */
add_filter(
	'render_block',
	function ( $html, $block ) {
		return ! is_admin() && {{prefix}}_kit_block( $block ) ? {{prefix}}_kit_html( $block ) : $html;
	},
	10,
	2
);

/* Keep the kit attributes when WordPress or Kadence check block attributes on the server. */
add_filter(
	'register_block_type_args',
	function ( $args, $name ) {
		if ( 0 === strpos( $name, 'kadence/' ) ) {
			$args['attributes'] = array_merge(
				(array) ( $args['attributes'] ?? array() ),
				array(
					'kitTag'   => array( 'type' => 'string' ),
					'kitAttrs' => array( 'type' => 'object' ),
					'kitPage'  => array( 'type' => 'string' ),
					'kitTight' => array( 'type' => 'boolean' ),
					'kitOff'   => array( 'type' => 'boolean' ),
				)
			);
		}
		return $args;
	},
	10,
	2
);
