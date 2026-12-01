<?php
/**
 * Small helpers used by the other files.
 *
 * @package {{package}}
 */

defined( 'ABSPATH' ) || exit;

/** A file from data/ as an array (cached). */
function {{prefix}}_data( $name ) {
	static $cache = array();
	if ( ! isset( $cache[ $name ] ) ) {
		$file           = {{PREFIX}}_DIR . '/data/' . $name . '.json';
		$cache[ $name ] = file_exists( $file ) ? (array) json_decode( (string) file_get_contents( $file ), true ) : array(); // phpcs:ignore WordPress.WP.AlternativeFunctions
	}
	return $cache[ $name ];
}

/** Version string of a theme file, for cache busting. */
function {{prefix}}_ver( $file ) {
	$path = {{PREFIX}}_DIR . '/' . ltrim( $file, '/' );
	return file_exists( $path ) ? (string) filemtime( $path ) : {{PREFIX}}_VERSION;
}

/**
 * Key of the page being shown ("home", "pricing" …), or '' for normal WordPress pages.
 * Every page pasted from dist/{{site}}/kadence carries its key ("kitPage"), so the slug can be anything.
 */
function {{prefix}}_page_key() {
	static $key = null;
	if ( null !== $key ) {
		return $key;
	}
	$key   = '';
	$pages = {{prefix}}_data( 'pages' );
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
function {{prefix}}_page() {
	$pages = {{prefix}}_data( 'pages' );
	$key   = {{prefix}}_page_key();
	return $key ? $pages[ $key ] : ( $pages['_default'] ?? array() );
}

/** Is this page built from the kit's Kadence code? */
function {{prefix}}_is_kit_page() {
	return '' !== {{prefix}}_page_key();
}

/** An icon from assets/img/icons.svg. */
function {{prefix}}_icon( $name ) {
	return '<svg class="i" aria-hidden="true"><use href="#' . esc_attr( $name ) . '"/></svg>';
}
