<?php
/**
 * Enqueue parent, child, and active-brand assets.
 *
 * @package UniversalAstraChild
 */
defined( 'ABSPATH' ) || exit;

add_action(
    'wp_enqueue_scripts',
    static function () {
        $parent = get_template_directory() . '/style.css';
        $child  = get_stylesheet_directory() . '/style.css';

        wp_enqueue_style(
            'astra-parent-style',
            get_template_directory_uri() . '/style.css',
            array(),
            file_exists( $parent ) ? (string) filemtime( $parent ) : null
        );

        wp_enqueue_style(
            'universal-astra-child-style',
            get_stylesheet_uri(),
            array( 'astra-parent-style' ),
            file_exists( $child ) ? (string) filemtime( $child ) : null
        );

        $brand = uac_get_active_brand();
        if ( ! $brand ) {
            return;
        }

        $brand_dir = get_stylesheet_directory() . '/brands/' . $brand;
        $brand_uri = get_stylesheet_directory_uri() . '/brands/' . $brand;
        $css       = $brand_dir . '/style.css';
        $js        = $brand_dir . '/script.js';

        if ( is_readable( $css ) ) {
            wp_enqueue_style(
                'uac-brand-' . $brand,
                $brand_uri . '/style.css',
                array( 'universal-astra-child-style' ),
                (string) filemtime( $css )
            );
        }

        if ( is_readable( $js ) && filesize( $js ) > 0 ) {
            wp_enqueue_script(
                'uac-brand-' . $brand,
                $brand_uri . '/script.js',
                array( 'jquery' ),
                (string) filemtime( $js ),
                true
            );
        }
    },
    20
);

/**
 * Load active-brand CSS in the block editor for editor/frontend parity.
 */
add_action(
    'enqueue_block_editor_assets',
    static function () {
        $brand = uac_get_active_brand();
        if ( ! $brand ) {
            return;
        }

        $css = get_stylesheet_directory() . '/brands/' . $brand . '/style.css';
        if ( is_readable( $css ) ) {
            wp_enqueue_style(
                'uac-brand-editor-' . $brand,
                get_stylesheet_directory_uri() . '/brands/' . $brand . '/style.css',
                array(),
                (string) filemtime( $css )
            );
        }
    }
);
