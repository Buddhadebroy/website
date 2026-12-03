<?php
/**
 * Small helpers used by the other files.
 *
 * @package UniversalAstraChild
 */

defined( 'ABSPATH' ) || exit;

/** A file from data/ as an array (cached). */
function nf_data( $name ) {
	static $cache = array();
	if ( ! isset( $cache[ $name ] ) ) {
		$file           = NF_DIR . '/data/' . $name . '.json';
		$cache[ $name ] = file_exists( $file ) ? (array) json_decode( (string) file_get_contents( $file ), true ) : array(); // phpcs:ignore WordPress.WP.AlternativeFunctions
	}
	return $cache[ $name ];
}

/** Version string of a theme file, for cache busting. */
function nf_ver( $file ) {
	$path = NF_DIR . '/' . ltrim( $file, '/' );
	return file_exists( $path ) ? (string) filemtime( $path ) : NF_VERSION;
}

/**
 * Key of the page being shown ("home", "pricing" …), or '' for normal WordPress pages.
 * Every page pasted from dist/notifima/kadence carries its key ("kitPage"), so the slug can be anything.
 */
function nf_page_key() {
	static $key = null;
	if ( null !== $key ) {
		return $key;
	}
	$key   = '';
	$pages = nf_data( 'pages' );
	if ( is_singular() ) {
		$content = (string) get_post_field( 'post_content', get_queried_object_id() );
		if ( preg_match( '/"kitPage":"([a-z0-9_-]+)"/', $content, $m ) && isset( $pages[ $m[1] ] ) ) {
			$key = $m[1];
		} elseif ( isset( $pages[ get_post_field( 'post_name', get_queried_object_id() ) ] ) && false !== strpos( $content, 'wp:kadence/' ) ) {
			$key = (string) get_post_field( 'post_name', get_queried_object_id() );
		}
	}
	return $key;
}

/** Settings of the page being shown (CSS, JS, body classes), or the site-wide defaults. */
function nf_page() {
	$pages = nf_data( 'pages' );
	$key   = nf_page_key();
	return $key ? $pages[ $key ] : ( $pages['_default'] ?? array() );
}

/** Is this page built from the kit's Kadence code? */
function nf_is_kit_page() {
	return '' !== nf_page_key();
}

/** An icon from assets/img/icons.svg. */
function nf_icon( $name ) {
	return '<svg class="i" aria-hidden="true"><use href="#' . esc_attr( $name ) . '"/></svg>';
}
