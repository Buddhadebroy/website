<?php
/**
 * Clean front-end markup for Kadence blocks.
 *
 * Blocks carry two extra settings (block sidebar → "MultiVendorX element"):
 *   mvxTag    HTML tag to print ("none" prints only the inner blocks)
 *   mvxAttrs  extra HTML attributes, for example { "data-stagger": "90" }
 * A block with mvxTag prints without Kadence's wrapper divs, so the design CSS applies as is.
 * When you change a Row, Section or Button style in Kadence, its wrappers stay so those styles work.
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

/** Is this attribute set to something a person chose? Kadence saves empty arrays and units by itself. */
function mvxt_is_filled( $value ) {
	if ( is_array( $value ) ) {
		foreach ( $value as $key => $item ) {
			if ( ! in_array( $key, array( 'unit', 'sizeType', 'lineType', 'letterType', 'uniqueID' ), true ) && mvxt_is_filled( $item ) ) {
				return true;
			}
		}
		return false;
	}
	return ! in_array( $value, array( '', null, false, 'px', 'custom', 'default', 'none' ), true );
}

/** Has the person changed Kadence style settings on this wrapper block? */
function mvxt_has_kadence_style( $name, $attrs ) {
	$ignore = array(
		'uniqueID', 'className', 'anchor', 'mvxTag', 'mvxAttrs', 'kbVersion', 'metadata', 'lock', 'align', 'htmlTag', 'columns', 'colLayout',
		'tabletLayout', 'mobileLayout', 'id', 'direction', 'text', 'link', 'target', 'noFollow', 'sponsored', 'download', 'label', 'inheritStyles',
		'noCustomDefaults', 'inQueryBlock', 'lockPaddingControl', 'hAlign', 'templateLock', 'btnCount', 'widthType', 'sizePreset',
	);
	foreach ( array_diff_key( $attrs, array_flip( $ignore ) ) as $key => $value ) {
		if ( ! preg_match( '/(Unit|Type|Variable)$/', $key ) && mvxt_is_filled( $value ) ) {
			return true;
		}
	}
	return false;
}

/** Allowed extra attributes as a string. Event handlers and unknown names are dropped. */
function mvxt_attr_string( $attrs ) {
	$out     = '';
	$allowed = array( 'style', 'href', 'target', 'rel', 'title', 'type', 'role', 'tabindex', 'datetime', 'for', 'hidden', 'open', 'cite', 'lang' );
	foreach ( (array) $attrs as $name => $value ) {
		$name = strtolower( (string) $name );
		if ( ! is_scalar( $value ) || ( ! in_array( $name, $allowed, true ) && ! preg_match( '/^(data|aria)-[a-z0-9-]+$/', $name ) ) ) {
			continue;
		}
		$out .= ' ' . $name . '="' . ( 'href' === $name ? esc_url( mvxt_fill_urls( $value ) ) : esc_attr( $value ) ) . '"';
	}
	return $out;
}

/** The tag to print; anything not on the list becomes a div. */
function mvxt_tag( $tag ) {
	$tags = array( 'none', 'section', 'div', 'article', 'aside', 'header', 'footer', 'nav', 'main', 'figure', 'figcaption', 'blockquote', 'ul', 'ol', 'li', 'dl', 'dt', 'dd', 'a', 'button', 'label', 'details', 'summary', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'span', 'b', 'strong', 'em', 'i', 'small', 'time', 'code', 'pre', 's', 'sup', 'sub', 'cite', 'q', 'mark' );
	return in_array( $tag, $tags, true ) ? $tag : 'div';
}

/** Open and close an element. */
function mvxt_element( $tag, $attrs, $inner, $extra_class = '' ) {
	if ( 'none' === $tag ) {
		return $inner;
	}
	$class = trim( ( $attrs['className'] ?? '' ) . ' ' . $extra_class );
	return '<' . $tag
		. ( $class ? ' class="' . esc_attr( $class ) . '"' : '' )
		. ( empty( $attrs['anchor'] ) ? '' : ' id="' . esc_attr( $attrs['anchor'] ) . '"' )
		. mvxt_attr_string( $attrs['mvxAttrs'] ?? array() )
		. '>' . $inner . '</' . $tag . '>';
}

/** The editor must know these two attributes, or it would drop them when a page is saved. */
add_filter(
	'register_block_type_args',
	function ( $args, $name ) {
		if ( in_array( $name, array( 'kadence/rowlayout', 'kadence/column', 'kadence/advancedheading', 'kadence/advancedbtn', 'kadence/singlebtn' ), true ) ) {
			$args['attributes'] = array_merge(
				(array) ( $args['attributes'] ?? array() ),
				array(
					'mvxTag'   => array( 'type' => 'string' ),
					'mvxAttrs' => array( 'type' => 'object' ),
				)
			);
		}
		return $args;
	},
	10,
	2
);

add_filter(
	'render_block',
	function ( $html, $block ) {
		$attrs = $block['attrs'] ?? array();
		$name  = (string) ( $block['blockName'] ?? '' );
		if ( empty( $attrs['mvxTag'] ) || 0 !== strpos( $name, 'kadence/' ) ) {
			return $html;
		}
		$tag = mvxt_tag( $attrs['mvxTag'] );

		if ( 'kadence/advancedheading' === $name ) {
			if ( ! preg_match( '/^(.*?)<([a-z0-9]+)\s[^>]*wp-block-kadence-advancedheading[^>]*>(.*)<\/\2>\s*$/s', $html, $m ) ) {
				return $html;
			}
			$id = (string) ( $attrs['uniqueID'] ?? '' );
			$attrs['mvxAttrs'] = array_merge( (array) ( $attrs['mvxAttrs'] ?? array() ), array( 'data-kb-block' => 'kb-adv-heading' . $id ) );
			return $m[1] . mvxt_element( $tag, $attrs, mvxt_icons_in_text( $m[3] ), 'kt-adv-heading' . $id . ' wp-block-kadence-advancedheading' );
		}

		if ( mvxt_has_kadence_style( $name, $attrs ) ) {
			return 'kadence/singlebtn' === $name ? mvxt_icons_in_text( $html ) : $html;
		}

		if ( 'kadence/singlebtn' === $name ) {
			$extra = (array) ( $attrs['mvxAttrs'] ?? array() );
			if ( ! empty( $attrs['link'] ) ) {
				$extra['href'] = $attrs['link'];
			}
			if ( ! empty( $attrs['target'] ) ) {
				$extra['target'] = $attrs['target'];
				$extra['rel']    = 'noopener';
			}
			$attrs['mvxAttrs'] = $extra;
			return mvxt_element( $tag, $attrs, mvxt_icons_in_text( wp_kses_post( $attrs['text'] ?? '' ) ) );
		}

		return $html;
	},
	20,
	2
);

/**
 * Row, Section and Buttons with mvxTag: print the inner blocks directly. This runs before Kadence renders the
 * block, so the wrappers are never made.
 */
add_filter(
	'pre_render_block',
	function ( $pre, $block ) {
		$attrs = $block['attrs'] ?? array();
		$name  = (string) ( $block['blockName'] ?? '' );
		if ( null !== $pre || empty( $attrs['mvxTag'] ) || ! in_array( $name, array( 'kadence/rowlayout', 'kadence/column', 'kadence/advancedbtn' ), true ) || mvxt_has_kadence_style( $name, $attrs ) ) {
			return $pre;
		}
		$inner = '';
		foreach ( $block['innerBlocks'] as $child ) {
			$inner .= render_block( $child );
		}
		return mvxt_element( mvxt_tag( $attrs['mvxTag'] ), $attrs, $inner );
	},
	10,
	2
);

/** [mvxt_icon name] typed inside block text becomes the icon. */
function mvxt_icons_in_text( $html ) {
	return preg_replace_callback(
		'/\[mvxt_icon ([a-z0-9-]+)\]/',
		function ( $m ) {
			return mvxt_icon( $m[1] );
		},
		$html
	);
}
