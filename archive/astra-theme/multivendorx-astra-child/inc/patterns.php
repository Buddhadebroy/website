<?php
/**
 * Patterns. All of them are saved in WordPress, so you edit them in Appearance → Patterns.
 *
 *   patterns/common/   header, footer, mega menus, reviews … (synced: edit once and every page changes)
 *   patterns/heroes/   one hero per page (synced: to change only one copy, choose "Detach")
 *   patterns/release-pro-version.html   one Pro version (not synced: every copy is different)
 *
 * The files are only the starting content. Titles are in data/patterns.json.
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

/** Block markup of a pattern file. */
function mvx_pattern_markup( $folder, $slug ) {
	$file = MVX_THEME_DIR . '/patterns/' . ( $folder ? $folder . '/' : '' ) . sanitize_key( $slug ) . '.html';
	return is_readable( $file ) ? mvx_fill_urls( (string) file_get_contents( $file ) ) : ''; // phpcs:ignore WordPress.WP.AlternativeFunctions
}

/** A saved pattern, or null. Examples: "header", "hero-home". */
function mvx_synced_pattern( $slug ) {
	static $cache = array();
	if ( empty( $cache[ $slug ] ) ) {
		$found          = get_posts(
			array(
				'post_type'   => 'wp_block',
				'post_status' => 'publish',
				'name'        => 'mvx-' . $slug,
				'numberposts' => 1,
			)
		);
		$cache[ $slug ] = $found ? $found[0] : null;
	}
	return $cache[ $slug ];
}

/** Save one pattern, unless it already exists. */
function mvx_create_pattern( $slug, $title, $content, $category, $synced = true ) {
	if ( mvx_synced_pattern( $slug ) ) {
		return;
	}
	$id = wp_insert_post(
		wp_slash(
			array(
				'post_type'    => 'wp_block',
				'post_status'  => 'publish',
				'post_name'    => 'mvx-' . $slug,
				'post_title'   => 'MultiVendorX: ' . $title,
				'post_content' => $content,
			)
		)
	);
	if ( ! $id || is_wp_error( $id ) ) {
		return;
	}
	if ( ! $synced ) {
		update_post_meta( $id, 'wp_pattern_sync_status', 'unsynced' );
	}
	wp_set_object_terms( $id, $category, 'wp_pattern_category' );
}

/** Save every pattern that does not exist yet. Existing ones are never changed. */
function mvx_create_patterns() {
	$list = mvx_data( 'patterns' );
	foreach ( $list['common'] as $slug => $title ) {
		mvx_create_pattern( $slug, $title, mvx_pattern_markup( 'common', $slug ), 'MultiVendorX sections' );
	}
	foreach ( $list['heroes'] as $slug => $title ) {
		mvx_create_pattern( 'hero-' . $slug, $title, mvx_pattern_markup( 'heroes', $slug ), 'MultiVendorX heroes' );
	}
	mvx_create_pattern( 'release-pro-version', __( 'Pro release, one version', 'multivendorx-child' ), mvx_pattern_markup( '', 'release-pro-version' ), 'MultiVendorX sections', false );
}

/** Content of a common section: the saved pattern, or the theme file before the first import. */
function mvx_pattern_content( $slug ) {
	$post = mvx_synced_pattern( $slug );
	return $post ? $post->post_content : mvx_pattern_markup( 'common', $slug );
}

/** HTML of a common section. Kept, so it can be made before <head>, which puts its Kadence CSS in <head>. */
function mvx_render_pattern( $slug ) {
	static $html = array();
	if ( ! isset( $html[ $slug ] ) ) {
		$html[ $slug ] = do_shortcode( do_blocks( mvx_pattern_content( $slug ) ) );
	}
	return $html[ $slug ];
}
