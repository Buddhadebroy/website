<?php
/**
 * Shared custom blocks, registered for every brand, whatever brand is selected:
 *
 *   <slug>/icon      every brand     blocks/icon/     (SVG icon with an optional background box)
 *   <slug>/graphic   brands that have graphics/<slug>/  blocks/graphic/  (the brand's UI mockups and drawings)
 *   astra-child/release-notes  one block for all websites  blocks/release-notes/ (changelog read from a Git link)
 *   <slug>/features  brands that have brands/<slug>/features.json  blocks/features/  (feature list with filters)
 *   astra-child/blog-archive   one block for all websites  blocks/blog-archive/  (blog list in any website's design)
 *
 * The blocks for every website (Release Notes, Blog Archive) are in the block category "Astra Child"; each brand's
 * own blocks in the brand's category.
 *
 * One implementation per block: blocks/<block>/block.json holds its settings, and each brand gets a copy named
 * <slug>/<block> in its own block category ("<Label>"), so pages keep their block names (multivendorx/icon …).
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

require_once __DIR__ . '/icon/icon.php';
require_once __DIR__ . '/release-notes/release-notes.php';
require_once __DIR__ . '/features/features.php';
require_once __DIR__ . '/blog-archive/blog-archive.php';

/**
 * Every icon of every brand's sprite (brands/<slug>/assets/icons.svg), as full SVG code for the Icon block's
 * picker: [ { brand: label, icons: { name: svg } } ]. An icon that another brand already lists with the same
 * drawing is left out, so the picker shows each icon once.
 */
function astra_child_icon_library() {
	$out  = array();
	$seen = array();
	foreach ( astra_child_brands() as $slug => $brand ) {
		$file = get_stylesheet_directory() . '/brands/' . $slug . '/assets/icons.svg';
		if ( ! is_readable( $file ) || ! preg_match_all( '#<symbol\b([^>]*)>(.*?)</symbol>#s', (string) file_get_contents( $file ), $all, PREG_SET_ORDER ) ) { // phpcs:ignore WordPress.WP.AlternativeFunctions
			continue;
		}
		$icons = array();
		foreach ( $all as $m ) {
			if ( ! preg_match( '/\bid="([\w-]+)"/', $m[1], $id ) ) {
				continue;
			}
			$view  = preg_match( '/\bviewBox="([^"]+)"/i', $m[1], $v ) ? $v[1] : '0 0 24 24';
			$inner = trim( $m[2] );
			if ( isset( $seen[ $inner ] ) ) {
				continue;
			}
			$seen[ $inner ]   = true;
			$icons[ $id[1] ] = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' . esc_attr( $view ) . '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' . $inner . '</svg>';
		}
		if ( $icons ) {
			$out[] = array(
				'brand' => $brand['label'],
				'icons' => $icons,
			);
		}
	}
	return $out;
}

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
		'icon'          => array(),
		'graphic'       => array(),
		'features'      => array(),
	);
	foreach ( astra_child_brands() as $slug => $brand ) {
		$out['icon'][] = $brand;
		if ( glob( get_stylesheet_directory() . '/graphics/' . $slug . '/*/graphic.php' ) ) {
			$out['graphic'][] = $brand;
		}
		if ( astra_child_features_data( $slug ) ) {
			$out['features'][] = $brand;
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
		// Tiny: printed inline by WordPress instead of a render-blocking request.
		wp_style_add_data( 'astra-child-icon-block', 'path', get_stylesheet_directory() . '/blocks/icon/style.css' );
		wp_register_script( 'astra-child-graphic-block', $dir . '/graphic/index.js', array( 'wp-blocks', 'wp-block-editor', 'wp-components', 'wp-element', 'wp-server-side-render' ), $ver, true );

		wp_register_script( 'astra-child-features-block', $dir . '/features/index.js', array( 'wp-blocks', 'wp-block-editor', 'wp-components', 'wp-element', 'wp-server-side-render' ), $ver, true );
		wp_register_style( 'astra-child-features-block', $dir . '/features/style.css', array(), $ver );
		wp_style_add_data( 'astra-child-features-block', 'path', get_stylesheet_directory() . '/blocks/features/style.css' );

		wp_register_script( 'astra-child-blog-archive-block', $dir . '/blog-archive/index.js', array( 'wp-blocks', 'wp-block-editor', 'wp-components', 'wp-element', 'wp-data', 'wp-core-data', 'wp-server-side-render' ), $ver, true );
		$blog = astra_child_block_meta( 'blog-archive' );
		register_block_type(
			$blog['name'],
			array(
				'api_version'           => 3,
				'title'                 => $blog['title'],
				'category'              => 'astra-child',
				'icon'                  => $blog['icon'],
				'description'           => $blog['description'],
				'keywords'              => $blog['keywords'],
				'attributes'            => $blog['attributes'],
				'supports'              => $blog['supports'],
				'render_callback'       => 'astra_child_blog_render',
				'editor_script_handles' => array( 'astra-child-blog-archive-block' ),
			)
		);

		wp_register_script( 'astra-child-release-notes-block', $dir . '/release-notes/index.js', array( 'wp-blocks', 'wp-block-editor', 'wp-components', 'wp-element', 'wp-server-side-render', 'wp-api-fetch' ), $ver, true );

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
					// "part": the name the same block had in a brand's earlier theme (VuloMail 1.x: vulomail/graphic
					// {"part":"postmark"}); graphic_folder() finds the converted graphic made from it.
					$name = (string) ( $attributes['name'] ?? '' );
					if ( '' === $name && ! empty( $attributes['part'] ) ) {
						$name = (string) $attributes['part'];
					}
					return $runtime->graphic(
						$name,
						array(
							'class' => (string) $wrapper->get_attribute( 'class' ),
							'style' => trim( (string) $wrapper->get_attribute( 'style' ) . ( $w ? ";max-width:{$w}px;margin-inline:auto" : '' ), ';' ),
							'attrs' => $id ? array( 'id' => $id ) : array(),
						)
					);
				};
			},
			'features' => static function ( $brand ) {
				return static function ( $attributes ) use ( $brand ) {
					return astra_child_features_render( $brand['slug'], (array) $attributes, get_block_wrapper_attributes( array( 'class' => 'flx' ) ) );
				};
			},
		);

		// One Release Notes block, for every website (the design is a setting). The earlier one-per-brand names still
		// work on pages that have them, but are not offered in the inserter.
		$release = astra_child_block_meta( 'release-notes' );
		$names   = array( $release['name'] );
		foreach ( astra_child_brands() as $slug => $brand ) {
			$names[] = $slug . '/release-notes';
		}
		foreach ( $names as $i => $name ) {
			register_block_type(
				$name,
				array(
					'api_version'           => 3,
					'title'                 => $release['title'],
					'category'              => 'astra-child',
					'icon'                  => $release['icon'],
					'description'           => $release['description'],
					'keywords'              => $release['keywords'],
					'attributes'            => $release['attributes'],
					'supports'              => array( 'inserter' => 0 === $i ) + $release['supports'],
					'render_callback'       => 'astra_child_release_render',
					'editor_script_handles' => array( 'astra-child-release-notes-block' ),
				)
			);
		}
		wp_add_inline_script( 'astra-child-release-notes-block', 'window.ASTRA_CHILD_RELEASE_BLOCKS=' . wp_json_encode( $names ) . ';', 'before' );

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
						'style_handles'         => in_array( $block, array( 'icon', 'features' ), true ) ? array( 'astra-child-' . $block . '-block' ) : array(),
					)
				);
			}
		}
	}
);

/*
 * The theme's block categories, after WordPress's own (Text, Media, Design …) so the inserter starts with those:
 * "Astra Child" (the blocks for every website), then one per brand.
 */
add_filter(
	'block_categories_all',
	static function ( $categories ) {
		$own = array(
			array(
				'slug'  => 'astra-child',
				'title' => __( 'Astra Child', 'astra-child' ),
				'icon'  => 'admin-appearance',
			),
		);
		foreach ( astra_child_brands() as $slug => $brand ) {
			$own[] = array(
				'slug'  => 'astra-child-' . $slug,
				'title' => $brand['label'],
				'icon'  => 'art',
			);
		}
		return array_merge( $categories, $own );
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
		wp_add_inline_script( 'astra-child-icon-block', 'window.ASTRA_CHILD_ICON_LIBRARY=' . wp_json_encode( astra_child_icon_library() ) . ';', 'before' );
		wp_add_inline_script( 'astra-child-features-block', 'window.ASTRA_CHILD_FEATURES_BLOCKS=' . wp_json_encode( $names( 'features' ) ) . ';', 'before' );
		wp_add_inline_script( 'astra-child-blog-archive-block', 'window.ASTRA_CHILD_BLOG_TEMPLATES=' . wp_json_encode( astra_child_blog_template_labels() ) . ';', 'before' );
		wp_add_inline_script( 'astra-child-release-notes-block', 'window.ASTRA_CHILD_RELEASE_TEMPLATES=' . wp_json_encode( astra_child_release_templates() ) . ';', 'before' );
		$graphics = array();
		foreach ( astra_child_block_brands()['graphic'] as $brand ) {
			$runtime                                   = Astra_Child_Brand::all()[ $brand['slug'] ] ?? null;
			$graphics[ $brand['slug'] . '/graphic' ] = $runtime ? (object) $runtime->graphics() : new stdClass();
		}
		wp_add_inline_script( 'astra-child-graphic-block', 'window.ASTRA_CHILD_GRAPHICS=' . wp_json_encode( (object) $graphics ) . ';', 'before' );
	}
);
