<?php
/**
 * Universal theme brand selector.
 *
 * @package UniversalAstraChild
 */
defined( 'ABSPATH' ) || exit;

add_action(
    'customize_register',
    static function ( $wp_customize ) {
        $brands = uac_get_brands();
        if ( ! $brands ) {
            return;
        }

        $wp_customize->add_section(
            'uac_brand_section',
            array(
                'title'       => __( 'Website Brand', 'universal-astra-child' ),
                'description' => __( 'Choose which brand stylesheet and script this site should load.', 'universal-astra-child' ),
                'priority'    => 35,
            )
        );

        $wp_customize->add_setting(
            'uac_active_brand',
            array(
                'default'           => (string) array_key_first( $brands ),
                'sanitize_callback' => static function ( $value ) use ( $brands ) {
                    $value = sanitize_key( $value );
                    return isset( $brands[ $value ] ) ? $value : (string) array_key_first( $brands );
                },
                'transport'         => 'refresh',
            )
        );

        $wp_customize->add_control(
            'uac_active_brand',
            array(
                'type'        => 'select',
                'section'     => 'uac_brand_section',
                'label'       => __( 'Active brand', 'universal-astra-child' ),
                'choices'     => $brands,
            )
        );
    }
);
