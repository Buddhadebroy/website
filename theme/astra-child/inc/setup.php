<?php
/**
 * Shared theme setup.
 *
 * @package UniversalAstraChild
 */
defined( 'ABSPATH' ) || exit;

add_action(
    'after_setup_theme',
    static function () {
        load_child_theme_textdomain( 'universal-astra-child', get_stylesheet_directory() . '/languages' );
        add_theme_support( 'title-tag' );
        add_theme_support( 'post-thumbnails' );
        add_theme_support( 'responsive-embeds' );
    }
);
