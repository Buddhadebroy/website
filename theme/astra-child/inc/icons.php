<?php
/**
 * The brands' own icons in Kadence: every drawing of a brand's sprite (brands/<slug>/assets/icons.svg) is registered
 * as a Kadence icon, fe_kit-<prefix>-<name>. The Icon List uses them like any other icon, and the icon picker lists
 * the selected brand's icons first. (Kadence draws names starting with fe_ as line icons.)
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/** The icons of one brand in Kadence's format: name => array( vB, cD => array( array( nE, aBs ) ) ). */
function astra_child_kadence_icons( $slug, $prefix ) {
	static $cache = array();
	if ( isset( $cache[ $slug ] ) ) {
		return $cache[ $slug ];
	}
	$cache[ $slug ] = array();
	$file           = get_stylesheet_directory() . '/brands/' . $slug . '/assets/icons.svg';
	if ( ! class_exists( 'DOMDocument' ) || ! file_exists( $file ) ) {
		return array();
	}
	$doc  = new DOMDocument();
	$prev = libxml_use_internal_errors( true );
	$ok   = $doc->loadXML( (string) file_get_contents( $file ) ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	libxml_clear_errors();
	libxml_use_internal_errors( $prev );
	if ( ! $ok ) {
		return array();
	}
	// The shapes of a node, groups (<g fill="none" stroke="currentColor">) flattened: Kadence draws one level of
	// shapes, so a group's attributes go onto each of its shapes (a shape's own attributes win).
	$flatten = static function ( $parent, $inherited ) use ( &$flatten ) {
		$out = array();
		foreach ( $parent->childNodes as $node ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName
			if ( XML_ELEMENT_NODE !== $node->nodeType ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName
				continue;
			}
			$attrs = $inherited;
			foreach ( $node->attributes as $attr ) {
				$attrs[ $attr->name ] = $attr->value;
			}
			if ( 'g' === $node->localName ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName
				unset( $attrs['transform'], $attrs['id'], $attrs['class'] );
				$out = array_merge( $out, $flatten( $node, $attrs ) );
				continue;
			}
			$out[] = array(
				'nE'  => $node->localName, // phpcs:ignore WordPress.NamingConventions.ValidVariableName
				'aBs' => $attrs,
			);
		}
		return $out;
	};
	foreach ( $doc->getElementsByTagName( 'symbol' ) as $symbol ) {
		$shapes = $flatten( $symbol, array() );
		if ( $shapes ) {
			$box = $symbol->getAttribute( 'viewBox' ) ? $symbol->getAttribute( 'viewBox' ) : $symbol->getAttribute( 'viewbox' );

			$cache[ $slug ][ 'fe_kit-' . $prefix . '-' . $symbol->getAttribute( 'id' ) ] = array(
				'vB' => $box ? $box : '0 0 24 24',
				'cD' => $shapes,
			);
		}
	}
	return $cache[ $slug ];
}

/* Front end: Kadence prints the icons of every brand (read only on pages that have Kadence icons). */
add_filter(
	'kadence_svg_icons',
	static function ( $icons ) {
		foreach ( astra_child_brands() as $slug => $brand ) {
			$icons = array_merge( (array) $icons, astra_child_kadence_icons( $slug, $brand['prefix'] ) );
		}
		return $icons;
	}
);

/* Editor: the selected brand's icons, drawn by Kadence's blocks and listed in its icon picker. */
add_action(
	'enqueue_block_editor_assets',
	static function () {
		$slug   = astra_child_active_brand();
		$brands = astra_child_brands();
		if ( empty( $brands[ $slug ] ) ) {
			return;
		}
		$icons = astra_child_kadence_icons( $slug, $brands[ $slug ]['prefix'] );
		if ( ! $icons ) {
			return;
		}
		wp_enqueue_script( 'astra-child-kit-icons', astra_child_kit_url( 'icons.js' ), array( 'wp-hooks' ), astra_child_kit_ver( 'icons.js' ), false );
		wp_add_inline_script(
			'astra-child-kit-icons',
			'window.KIT_ICONS=' . wp_json_encode(
				array(
					'label' => $brands[ $slug ]['label'],
					'icons' => $icons,
				)
			) . ';',
			'before'
		);
	},
	5
);
