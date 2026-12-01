<?php
/**
 * Footer and full-width pages.
 *
 * The header is Astra's own (Appearance → Customize → Header Builder, see inc/header.php).
 * Footer: the synced pattern "{{site_name}} Footer". When it exists it replaces Astra's footer on every page.
 *
 * @package {{package}}
 */

defined( 'ABSPATH' ) || exit;

/** Content of a synced pattern by its title, or ''. */
function {{prefix}}_pattern( $title ) {
	static $cache = array();
	if ( ! isset( $cache[ $title ] ) ) {
		$found           = get_posts(
			array(
				'post_type'      => 'wp_block',
				'title'          => $title,
				'post_status'    => 'publish',
				'posts_per_page' => 1,
				'no_found_rows'  => true,
			)
		);
		$cache[ $title ] = $found ? (string) $found[0]->post_content : '';
	}
	return $cache[ $title ];
}

/** The footer pattern as HTML, with the current menu item marked. */
function {{prefix}}_part( $part ) {
	$theme   = {{prefix}}_data( 'theme' );
	$content = {{prefix}}_pattern( $theme[ $part . 'Pattern' ] ?? '' );
	if ( '' === $content ) {
		return '';
	}
	$html = do_shortcode( do_blocks( $content ) );
	$nav  = (string) ( {{prefix}}_page()['nav'] ?? '' );
	if ( $nav ) {
		$html = str_replace( 'kit-nav-' . $nav, 'on', $html );
	}
	return (string) preg_replace( '/\s?kit-nav-[\w-]+/', '', $html );
}

add_action(
	'wp',
	function () {
		foreach ( array( 'footer' ) as $part ) {
			$theme = {{prefix}}_data( 'theme' );
			if ( '' === {{prefix}}_pattern( $theme[ $part . 'Pattern' ] ?? '' ) ) {
				continue;
			}
			remove_all_actions( 'astra_' . $part );
			add_action(
				'astra_' . $part,
				function () use ( $part ) {
					echo {{prefix}}_part( $part ); // phpcs:ignore WordPress.Security.EscapeOutput
				}
			);
		}
	}
);

/* Kit pages: full width, no Astra title, sidebar or featured image. */
add_filter(
	'astra_page_layout',
	function ( $layout ) {
		return {{prefix}}_is_kit_page() ? 'no-sidebar' : $layout;
	}
);
add_filter(
	'astra_get_content_layout',
	function ( $layout ) {
		return {{prefix}}_is_kit_page() ? 'page-builder' : $layout;
	}
);
foreach ( array( 'astra_the_title_enabled', 'astra_featured_image_enabled', 'astra_single_post_navigation_enabled' ) as ${{prefix}}_hook ) {
	add_filter(
		${{prefix}}_hook,
		function ( $on ) {
			return {{prefix}}_is_kit_page() ? false : $on;
		}
	);
}
