<?php
/**
 * Shared custom blocks, registered for every brand, whatever brand is selected:
 *
 *   <slug>/icon      every brand     blocks/icon/     (SVG icon with an optional background box)
 *   <slug>/graphic   brands that have graphics/<slug>/  blocks/graphic/  (the brand's UI mockups and drawings)
 *
 * One implementation per block: blocks/<block>/block.json holds its settings, and each brand gets a copy named
 * <slug>/<block> in its own block category ("<Label>"), so pages keep their block names (multivendorx/icon …).
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

require_once __DIR__ . '/icon/icon.php';

/** blocks/<block>/block.json as an array. */
function astra_child_block_meta( $block ) {
	static $cache = array();
	if ( ! isset( $cache[ $block ] ) ) {
		$cache[ $block ] = (array) json_decode( (string) file_get_contents( __DIR__ . '/' . $block . '/block.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	}
	return $cache[ $block ];
}

/** The brands each block is registered for: block => list of brand arrays. */
function astra_child_block_brands() {
	$out = array(
		'icon'    => array(),
		'graphic' => array(),
	);
	foreach ( astra_child_brands() as $slug => $brand ) {
		$out['icon'][] = $brand;
		if ( glob( get_stylesheet_directory() . '/graphics/' . $slug . '/*/graphic.php' ) ) {
			$out['graphic'][] = $brand;
		}
	}
	return $out;
}

add_action(
	'init',
	static function () {
		$dir = get_stylesheet_directory_uri() . '/blocks';
		$ver = astra_child_version();
		wp_register_script( 'astra-child-icon-block', $dir . '/icon/index.js', array( 'wp-blocks', 'wp-block-editor', 'wp-components', 'wp-element' ), $ver, true );
		wp_register_style( 'astra-child-icon-block', $dir . '/icon/style.css', array(), $ver );
		wp_register_script( 'astra-child-graphic-block', $dir . '/graphic/index.js', array( 'wp-blocks', 'wp-block-editor', 'wp-components', 'wp-element', 'wp-server-side-render' ), $ver, true );

		$render = array(
			'icon'    => static function ( $brand ) {
				return static function ( $attributes ) use ( $brand ) {
					return astra_child_icon_render( (array) $attributes, get_block_wrapper_attributes(), 'wp-block-' . $brand['slug'] . '-icon', $brand['label'] );
				};
			},
			'graphic' => static function ( $brand ) {
				return static function ( $attributes ) use ( $brand ) {
					$runtime = Astra_Child_Brand::all()[ $brand['slug'] ] ?? null;
					if ( ! $runtime ) {
						return '';
					}
					// The block's classes, anchor and spacing go on the graphic's own root element (no wrapper).
					$w       = (int) ( $attributes['maxWidth'] ?? 0 );
					$wrapper = new WP_HTML_Tag_Processor( '<div ' . get_block_wrapper_attributes() . '>' );
					$wrapper->next_tag();
					$id = $wrapper->get_attribute( 'id' );
					return $runtime->graphic(
						(string) ( $attributes['name'] ?? '' ),
						array(
							'class' => (string) $wrapper->get_attribute( 'class' ),
							'style' => trim( (string) $wrapper->get_attribute( 'style' ) . ( $w ? ";max-width:{$w}px;margin-inline:auto" : '' ), ';' ),
							'attrs' => $id ? array( 'id' => $id ) : array(),
						)
					);
				};
			},
		);

		foreach ( astra_child_block_brands() as $block => $brands ) {
			$meta = astra_child_block_meta( $block );
			foreach ( $brands as $brand ) {
				register_block_type(
					$brand['slug'] . '/' . $block,
					array(
						'api_version'           => 3,
						'title'                 => $brand['label'] . ' ' . $meta['title'],
						'category'              => 'astra-child-' . $brand['slug'],
						'icon'                  => $meta['icon'],
						'description'           => $meta['description'],
						'keywords'              => $meta['keywords'],
						'attributes'            => $meta['attributes'],
						'supports'              => $meta['supports'],
						'render_callback'       => $render[ $block ]( $brand ),
						'editor_script_handles' => array( 'astra-child-' . $block . '-block' ),
						'style_handles'         => 'icon' === $block ? array( 'astra-child-icon-block' ) : array(),
					)
				);
			}
		}
	}
);

/* One block category per brand. */
add_filter(
	'block_categories_all',
	static function ( $categories ) {
		$own = array();
		foreach ( astra_child_brands() as $slug => $brand ) {
			$own[] = array(
				'slug'  => 'astra-child-' . $slug,
				'title' => $brand['label'],
				'icon'  => 'art',
			);
		}
		return array_merge( $own, $categories );
	}
);

/* The editor scripts register the brands' blocks by name; the graphic block also gets each brand's graphic list. */
add_action(
	'enqueue_block_editor_assets',
	static function () {
		$names = static function ( $block ) {
			return array_map(
				static function ( $brand ) use ( $block ) {
					return $brand['slug'] . '/' . $block;
				},
				astra_child_block_brands()[ $block ]
			);
		};
		wp_add_inline_script( 'astra-child-icon-block', 'window.ASTRA_CHILD_ICON_BLOCKS=' . wp_json_encode( $names( 'icon' ) ) . ';', 'before' );
		$graphics = array();
		foreach ( astra_child_block_brands()['graphic'] as $brand ) {
			$runtime                                   = Astra_Child_Brand::all()[ $brand['slug'] ] ?? null;
			$graphics[ $brand['slug'] . '/graphic' ] = $runtime ? (object) $runtime->graphics() : new stdClass();
		}
		wp_add_inline_script( 'astra-child-graphic-block', 'window.ASTRA_CHILD_GRAPHICS=' . wp_json_encode( (object) $graphics ) . ';', 'before' );
	}
);
