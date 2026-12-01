<?php
/**
 * Graphic blocks: the site's UI mockups, dashboards and drawings as Gutenberg blocks.
 *
 * Each folder in blocks/ is one block: block.json (name, title, one attribute per text and colour) and
 * template.html (the graphic's HTML with {{t1}} … for texts, {{c1}} … for colours and {{theme}} for the theme URL).
 * Edit a graphic's texts and colours in the block sidebar. To change its layout, change the HTML site and rebuild.
 *
 * @package {{package}}
 */

defined( 'ABSPATH' ) || exit;

/** HTML of a graphic block with its attributes filled in. */
function {{prefix}}_graphic_html( $dir, $attrs ) {
	static $cache = array();
	if ( ! isset( $cache[ $dir ] ) ) {
		$meta           = json_decode( (string) file_get_contents( $dir . '/block.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		$cache[ $dir ] = array(
			'template' => (string) file_get_contents( $dir . '/template.html' ), // phpcs:ignore WordPress.WP.AlternativeFunctions
			'fields'   => (array) ( $meta['attributes'] ?? array() ),
		);
	}
	$fields = $cache[ $dir ]['fields'];
	$theme  = function_exists( 'get_stylesheet_directory_uri' ) ? get_stylesheet_directory_uri() : '';
	return preg_replace_callback(
		'/\{\{(t\d+|c\d+|theme)\}\}/',
		function ( $m ) use ( $attrs, $fields, $theme ) {
			$key = $m[1];
			if ( 'theme' === $key ) {
				return esc_url( $theme );
			}
			$value = (string) ( $attrs[ $key ] ?? ( $fields[ $key ]['default'] ?? '' ) );
			if ( 'c' === $key[0] ) {
				return preg_match( '/^#[0-9a-fA-F]{3,8}$/', $value ) ? $value : (string) ( $fields[ $key ]['default'] ?? '' );
			}
			return esc_html( $value );
		},
		$cache[ $dir ]['template']
	);
}

add_action(
	'init',
	function () {
		foreach ( glob( {{PREFIX}}_DIR . '/blocks/*/block.json' ) as $file ) {
			$dir = dirname( $file );
			register_block_type(
				$dir,
				array(
					'render_callback' => function ( $attrs ) use ( $dir ) {
						$html = {{prefix}}_graphic_html( $dir, (array) $attrs );
						// Editor preview: add the icon sprite, the editor has no wp_body_open.
						if ( defined( 'REST_REQUEST' ) && REST_REQUEST ) {
							$html .= file_get_contents( {{PREFIX}}_DIR . '/assets/img/icons.svg' ); // phpcs:ignore WordPress
						}
						return $html;
					},
				)
			);
		}
	}
);

add_filter(
	'block_categories_all',
	function ( $categories ) {
		array_unshift(
			$categories,
			array(
				'slug'  => '{{prefix}}-graphics',
				'title' => __( '{{site_name}} graphics', '{{text_domain}}' ),
				'icon'  => 'art',
			)
		);
		return $categories;
	}
);

/* The editor script that adds the sidebar fields. */
add_action(
	'enqueue_block_editor_assets',
	function () {
		wp_enqueue_script( '{{prefix}}-graphics', {{PREFIX}}_URI . '/assets/kit/graphics.js', array( 'wp-blocks', 'wp-element', 'wp-block-editor', 'wp-components', 'wp-server-side-render', 'wp-i18n' ), {{prefix}}_ver( 'assets/kit/graphics.js' ), true );
		wp_localize_script( '{{prefix}}-graphics', 'kitGraphics', {{prefix}}_data( 'graphics' ) );
	}
);
