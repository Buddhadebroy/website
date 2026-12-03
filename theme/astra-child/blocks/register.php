<?php
/**
 * Register all shared custom blocks globally.
 *
 * Blocks are intentionally independent of the selected brand.
 *
 * @package UniversalAstraChild
 */
defined( 'ABSPATH' ) || exit;

add_action(
    'init',
    static function () {
        $blocks_dir = get_stylesheet_directory() . '/blocks';
        if ( ! is_dir( $blocks_dir ) ) {
            return;
        }

        foreach ( glob( $blocks_dir . '/*/block.json' ) ?: array() as $block_json ) {
            register_block_type( dirname( $block_json ) );
        }
    }
);
