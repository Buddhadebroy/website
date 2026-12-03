<?php
/**
 * Shared helpers and brand registry.
 *
 * @package UniversalAstraChild
 */
defined( 'ABSPATH' ) || exit;

/**
 * Return the available brands from the child theme's brands directory.
 *
 * @return array<string,string>
 */
function uac_get_brands() {
    $brands_dir = get_stylesheet_directory() . '/brands';
    $brands     = array();
    $labels     = array(
        'catalogx'      => 'CatalogX',
        'multivendorx'  => 'MultiVendorX',
        'notifima'      => 'Notifima',
        'vuloform'      => 'VuloForm',
        'vulolabs'      => 'VuloLabs',
        'purnendudash'  => 'Purnendu Dash',
    );

    if ( ! is_dir( $brands_dir ) ) {
        return $brands;
    }

    foreach ( scandir( $brands_dir ) as $slug ) {
        if ( '.' === $slug || '..' === $slug || ! is_dir( $brands_dir . '/' . $slug ) ) {
            continue;
        }
        if ( ! preg_match( '/^[a-z0-9-]+$/', $slug ) ) {
            continue;
        }
        $brands[ $slug ] = isset( $labels[ $slug ] ) ? $labels[ $slug ] : ucwords( str_replace( '-', ' ', $slug ) );
    }

    return $brands;
}

/**
 * Get the selected brand, falling back to the first registered brand.
 *
 * @return string
 */
function uac_get_active_brand() {
    $brands  = uac_get_brands();
    $default = $brands ? (string) array_key_first( $brands ) : '';
    $active  = (string) get_theme_mod( 'uac_active_brand', $default );

    return isset( $brands[ $active ] ) ? $active : $default;
}


/**
 * Add brand and page classes expected by legacy brand CSS.
 * These classes are limited to the active brand and the queried page.
 *
 * @param string[] $classes Existing body classes.
 * @return string[]
 */
function uac_add_brand_page_body_classes( $classes ) {
    $brand = uac_get_active_brand();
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
add_filter( 'body_class', 'uac_add_brand_page_body_classes' );
