<?php
/**
 * Patterns.
 *
 *   patterns/common/  sections used on several pages. Each becomes one synced pattern (Appearance → Patterns):
 *                     edit it once and every page changes.
 *   patterns/heroes/  one hero per page, as normal patterns: insert one on any page and edit that copy freely.
 * Titles are in data/patterns.json.
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

/** Block markup of a pattern file. */
function mvxt_pattern_markup( $folder, $slug ) {
	$file = MVXT_DIR . '/patterns/' . $folder . '/' . sanitize_key( $slug ) . '.html';
	return is_readable( $file ) ? mvxt_fill_urls( (string) file_get_contents( $file ) ) : ''; // phpcs:ignore WordPress.WP.AlternativeFunctions
}

/** The synced pattern post of a common section, or null. */
function mvxt_synced_pattern( $slug ) {
	static $cache = array();
	if ( empty( $cache[ $slug ] ) ) {
		$found          = get_posts(
			array(
				'post_type'   => 'wp_block',
				'post_status' => 'publish',
				'name'        => 'mvxt-' . $slug,
				'numberposts' => 1,
			)
		);
		$cache[ $slug ] = $found ? $found[0] : null;
	}
	return $cache[ $slug ];
}

/** Create the synced patterns that do not exist yet. Existing ones are never changed. */
function mvxt_create_synced_patterns() {
	foreach ( mvxt_data( 'patterns' )['common'] as $slug => $title ) {
		if ( ! mvxt_synced_pattern( $slug ) ) {
			wp_insert_post(
				wp_slash(
					array(
						'post_type'    => 'wp_block',
						'post_status'  => 'publish',
						'post_name'    => 'mvxt-' . $slug,
						'post_title'   => 'MultiVendorX: ' . $title,
						'post_content' => mvxt_pattern_markup( 'common', $slug ),
					)
				)
			);
		}
	}
}

/** Content of a common section: the synced pattern, or the theme file before the first import. */
function mvxt_pattern_content( $slug ) {
	$post = mvxt_synced_pattern( $slug );
	return $post ? $post->post_content : mvxt_pattern_markup( 'common', $slug );
}

/** HTML of a common section. */
function mvxt_render_pattern( $slug ) {
	return do_shortcode( do_blocks( mvxt_pattern_content( $slug ) ) );
}

add_action(
	'init',
	function () {
		$list = mvxt_data( 'patterns' );
		register_block_pattern_category( 'mvxt-heroes', array( 'label' => __( 'MultiVendorX heroes', 'multivendorx-child' ) ) );
		register_block_pattern_category( 'mvxt-parts', array( 'label' => __( 'MultiVendorX parts', 'multivendorx-child' ) ) );
		foreach ( $list['heroes'] as $slug => $title ) {
			register_block_pattern(
				'mvxt/hero-' . $slug,
				array(
					'title'      => $title,
					'categories' => array( 'mvxt-heroes' ),
					'content'    => mvxt_pattern_markup( 'heroes', $slug ),
				)
			);
		}
		register_block_pattern(
			'mvxt/release-pro-version',
			array(
				'title'       => __( 'Pro release: one version', 'multivendorx-child' ),
				'description' => __( 'Put it at the top of the Pro release list, then change the number, date and lines.', 'multivendorx-child' ),
				'categories'  => array( 'mvxt-parts' ),
				'content'     => mvxt_fill_urls( (string) file_get_contents( MVXT_DIR . '/patterns/release-pro-version.html' ) ), // phpcs:ignore WordPress.WP.AlternativeFunctions
			)
		);
	}
);
