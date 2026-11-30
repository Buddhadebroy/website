<?php
/**
 * Small helpers used by the other files.
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

/** Version of a theme file, changes when the file changes. */
function mvxt_ver( $file ) {
	$path = MVXT_DIR . '/' . $file;
	return MVXT_VERSION . ( is_readable( $path ) ? '.' . filemtime( $path ) : '' );
}

/** A JSON file from /data as an array. */
function mvxt_data( $name ) {
	static $cache = array();
	if ( ! isset( $cache[ $name ] ) ) {
		$data           = json_decode( (string) file_get_contents( MVXT_DIR . '/data/' . sanitize_key( $name ) . '.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		$cache[ $name ] = is_array( $data ) ? $data : array();
	}
	return $cache[ $name ];
}

/** Content files use placeholder addresses, so they work on any domain and in a subfolder. */
function mvxt_fill_urls( $content ) {
	return str_replace(
		array( 'https://mvx.home/', 'https://mvx.theme/' ),
		array( home_url( '/' ), MVXT_URI . '/' ),
		$content
	);
}

/** An icon from assets/img/icons.svg. */
function mvxt_icon( $name ) {
	return '<svg class="i" aria-hidden="true"><use href="#' . esc_attr( $name ) . '"></use></svg>';
}

/** Reading time of a post in minutes. */
function mvxt_read_time( $post = null ) {
	$words = str_word_count( wp_strip_all_tags( strip_shortcodes( (string) get_post_field( 'post_content', $post ) ) ) );
	return max( 1, (int) round( $words / 220 ) ) . ' min';
}
