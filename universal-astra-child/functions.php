<?php
/**
 * Universal Astra Child Theme bootstrap.
 *
 * @package UniversalAstraChild
 */

defined( 'ABSPATH' ) || exit;

$uac_inc_files = array(
    'setup.php',
    'helpers.php',
    'enqueue.php',
    'kadence.php',
    'graphics.php',
    'integrations.php',
    'customizer.php',
);

foreach ( $uac_inc_files as $uac_inc_file ) {
    $uac_inc_path = get_stylesheet_directory() . '/inc/' . $uac_inc_file;
    if ( is_readable( $uac_inc_path ) ) {
        require_once $uac_inc_path;
    }
}

$uac_blocks_registry = get_stylesheet_directory() . '/blocks/register.php';
if ( is_readable( $uac_blocks_registry ) ) {
    require_once $uac_blocks_registry;
}

// Brand runtimes (inc/brands/{brand}/bootstrap.php). Each loads its CSS/JS, header and footer only for the
// brand selected in Appearance → Customize → Website Brand; its blocks are always available.
foreach ( glob( get_stylesheet_directory() . '/inc/brands/*/bootstrap.php' ) ?: array() as $uac_brand_bootstrap ) {
    require_once $uac_brand_bootstrap;
}
