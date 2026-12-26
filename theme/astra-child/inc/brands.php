<?php
/**
 * Brand registry and the Website Brand selector (Appearance → Customize → Website Brand).
 *
 * A brand is a folder brands/<slug>/ with brand.json: { "label": "MultiVendorX", "prefix": "mvx" }.
 * A brand is "integrated" when it has a prefix and its website was imported (Customize → Website Brand → Import), or (themes
 * built before imports) has brands/<slug>/data/pages.json; its
 * runtime is then the shared Astra_Child_Brand class (inc/class-brand.php).
 *
 * Only the selected brand's CSS, JS, header and footer load. Blocks are registered for every brand, always.
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/**
 * Every brand: slug => array( label, prefix, dir, uri, integrated, domains, megas, popups, speed ).
 *
 * @return array<string,array>
 */
function astra_child_brands() {
	static $brands = null;
	if ( null !== $brands ) {
		return $brands;
	}
	$brands   = array();
	$root     = get_stylesheet_directory() . '/brands';
	$imported = (array) get_option( 'astra_child_imported', array() );
	foreach ( glob( $root . '/*/brand.json' ) ?: array() as $file ) {
		$slug = basename( dirname( $file ) );
		if ( ! preg_match( '/^[a-z0-9-]+$/', $slug ) ) {
			continue;
		}
		$meta            = (array) json_decode( (string) file_get_contents( $file ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		$brands[ $slug ] = array(
			'slug'       => $slug,
			'label'      => (string) ( $meta['label'] ?? ucwords( str_replace( '-', ' ', $slug ) ) ),
			'prefix'     => (string) ( $meta['prefix'] ?? '' ),
			'dir'        => $root . '/' . $slug,
			'uri'        => get_stylesheet_directory_uri() . '/brands/' . $slug,
			// A standalone brand (its own theme code) never runs the converted websites' runtime.
			'integrated' => empty( $meta['standalone'] ) && '' !== (string) ( $meta['prefix'] ?? '' ) && ( isset( $imported[ $slug ] ) || file_exists( $root . '/' . $slug . '/data/pages.json' ) ),
			'domains'    => array_map( 'strtolower', array_map( 'strval', (array) ( $meta['domains'] ?? array() ) ) ),
			'megas'      => array_map( 'strval', (array) ( $meta['megas'] ?? array() ) ),
			// The brand's own popups, created once (inc/popups.php): key => array( title, settings ).
			'popups'     => array_filter( (array) ( $meta['popups'] ?? array() ), 'is_array' ),
			'speed'      => array_values( array_map( 'strval', (array) ( $meta['speed'] ?? array() ) ) ),
			// brand.json "editorCanvas": true: style.css goes only into the page of the editor, in the editor's markup (inc/setup.php).
			'canvas'     => ! empty( $meta['editorCanvas'] ),
			// A whole child theme of its own (brand.json "standalone": true): see astra_child_standalone().
			'standalone' => ! empty( $meta['standalone'] ),
		);
	}
	ksort( $brands );
	return $brands;
}

/**
 * Is the selected brand a whole child theme of its own (brand.json "standalone": true)? Its functions.php then does
 * everything its own theme did, and nothing of the theme's shared front end applies to it: no shared blog, docs,
 * forms or WooCommerce design, no mega menus, no speed changes, no brand style.css / script.js loaded by the theme.
 * Its site looks exactly as it did with its own theme.
 */
function astra_child_standalone() {
	return ! empty( astra_child_brands()[ astra_child_active_brand() ]['standalone'] );
}

/** Brand slug => label, for the selector. */
function astra_child_brand_labels() {
	return wp_list_pluck( astra_child_brands(), 'label' );
}

/** The selected brand's slug (the first brand when none is selected). */
function astra_child_active_brand() {
	$brands  = astra_child_brands();
	$default = $brands ? (string) array_key_first( $brands ) : '';
	$active  = (string) get_theme_mod( 'astra_child_brand', '' );
	if ( '' === $active ) {
		// The theme was called "universal-astra-child" before: keep the brand chosen there.
		$old    = get_option( 'theme_mods_universal-astra-child' );
		$active = is_array( $old ) ? (string) ( $old['uac_active_brand'] ?? '' ) : '';
	}
	if ( ! isset( $brands[ $active ] ) ) {
		// No brand chosen yet (the theme just replaced another one): the brand of this site's domain.
		$active = astra_child_brand_for_host( (string) wp_parse_url( home_url(), PHP_URL_HOST ) );
	}
	return isset( $brands[ $active ] ) ? $active : $default;
}

/**
 * The brand of a domain: the one whose brand.json "domains" lists it, else the one whose slug is its name
 * (dualcube.com → dualcube, www. and the ending ignored). '' when none matches (localhost, a staging domain …).
 */
function astra_child_brand_for_host( $host ) {
	$host = strtolower( preg_replace( '/^www\./i', '', $host ) );
	if ( '' === $host ) {
		return '';
	}
	foreach ( astra_child_brands() as $slug => $brand ) {
		if ( in_array( $host, $brand['domains'], true ) ) {
			return $slug;
		}
	}
	$name = strtolower( (string) strtok( $host, '.' ) );
	return isset( astra_child_brands()[ $name ] ) ? $name : '';
}

/* Body classes: <brand>-site on every page, pg-<slug> on single pages (legacy brand CSS uses them). */
add_filter(
	'body_class',
	static function ( $classes ) {
		$brand = astra_child_active_brand();
		if ( $brand ) {
			$classes[] = sanitize_html_class( $brand . '-site' );
		}
		if ( is_singular() ) {
			$slug = get_post_field( 'post_name', get_queried_object_id() );
			if ( is_string( $slug ) && '' !== $slug ) {
				$classes[] = sanitize_html_class( 'pg-' . $slug );
			}
		}
		return array_values( array_unique( $classes ) );
	}
);

/* Appearance → Customize → Website Brand. */
add_action(
	'customize_register',
	static function ( $wp_customize ) {
		$brands = astra_child_brand_labels();
		if ( ! $brands ) {
			return;
		}
		$wp_customize->add_section(
			'astra_child_brand_section',
			array(
				'title'       => __( 'Website Brand', 'astra-child' ),
				'description' => __( 'Choose which brand this site shows. Only that brand\'s CSS, JS, header and footer load; every brand\'s blocks stay available.', 'astra-child' ),
				'priority'    => 35,
			)
		);
		$wp_customize->add_setting(
			'astra_child_brand',
			array(
				'default'           => astra_child_active_brand(),
				'sanitize_callback' => static function ( $value ) use ( $brands ) {
					$value = sanitize_key( $value );
					return isset( $brands[ $value ] ) ? $value : (string) array_key_first( $brands );
				},
				'transport'         => 'refresh',
			)
		);
		$wp_customize->add_control(
			'astra_child_brand',
			array(
				'type'    => 'select',
				'section' => 'astra_child_brand_section',
				'label'   => __( 'Active brand', 'astra-child' ),
				'choices' => $brands,
			)
		);
	}
);
