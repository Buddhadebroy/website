<?php
/**
 * Customizer: Appearance → Customize → MultiVendorX. The theme adds no other admin page.
 *   Settings        header, footer, fonts, contact links, release notes source
 *   Create content  buttons that create pages, patterns and the menu (the work is in importer.php)
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

/** Every setting: key => [ label, type, default ]. */
function mvx_settings() {
	return array(
		'use_header'     => array( __( 'Use the MultiVendorX header', 'multivendorx-child' ), 'checkbox', true ),
		'use_footer'     => array( __( 'Use the MultiVendorX footer', 'multivendorx-child' ), 'checkbox', true ),
		'google_fonts'   => array( __( 'Load Figtree and Geist Mono from Google Fonts', 'multivendorx-child' ), 'checkbox', true ),
		'support_url'    => array( __( 'Support page', 'multivendorx-child' ), 'url', home_url( '/support/' ) ),
		'support_email'  => array( __( 'Support email', 'multivendorx-child' ), 'email', 'contact@multivendorx.com' ),
		'release_slug'   => array( __( 'Release notes: WordPress.org plugin slug', 'multivendorx-child' ), 'text', 'dc-woocommerce-multi-vendor' ),
		'release_github' => array( __( 'Release notes: GitHub owner/repository (optional)', 'multivendorx-child' ), 'text', '' ),
	);
}

/** Value of a setting. */
function mvx_opt( $key ) {
	return get_theme_mod( 'mvx_' . $key, mvx_settings()[ $key ][2] );
}

add_action(
	'customize_register',
	function ( $customizer ) {
		$customizer->add_panel( 'mvx', array( 'title' => 'MultiVendorX', 'priority' => 25 ) );
		$customizer->add_section( 'mvx_settings', array( 'title' => __( 'Settings', 'multivendorx-child' ), 'panel' => 'mvx' ) );
		$sanitize = array(
			'checkbox' => 'wp_validate_boolean',
			'url'      => 'esc_url_raw',
			'email'    => 'sanitize_email',
			'text'     => 'sanitize_text_field',
		);
		foreach ( mvx_settings() as $key => $field ) {
			$customizer->add_setting( 'mvx_' . $key, array( 'default' => $field[2], 'sanitize_callback' => $sanitize[ $field[1] ] ) );
			$customizer->add_control( 'mvx_' . $key, array( 'label' => $field[0], 'type' => $field[1], 'section' => 'mvx_settings' ) );
		}

		$customizer->add_section(
			'mvx_content',
			array(
				'title'       => __( 'Create content', 'multivendorx-child' ),
				'panel'       => 'mvx',
				'description' => __( 'Creates the patterns, the pages and the header menu. Pages, patterns and menus that already exist are not changed, unless you choose to replace the pages.', 'multivendorx-child' ),
			)
		);
		$buttons = array(
			'create'  => __( 'Create missing pages, patterns and menu', 'multivendorx-child' ),
			'replace' => __( 'Replace the content of all theme pages', 'multivendorx-child' ),
			'front'   => __( 'Use the Home page as the front page', 'multivendorx-child' ),
			'release' => __( 'Refresh release notes now', 'multivendorx-child' ),
		);
		foreach ( $buttons as $key => $label ) {
			$customizer->add_control(
				'mvx_do_' . $key,
				array(
					'type'        => 'button',
					'section'     => 'mvx_content',
					'settings'    => array(),
					'input_attrs' => array(
						'value'     => $label,
						'class'     => 'button mvx-do',
						'data-task' => $key,
						'style'     => 'white-space:normal;height:auto;width:100%',
					),
				)
			);
		}
	}
);

add_action(
	'customize_controls_enqueue_scripts',
	function () {
		wp_enqueue_script( 'mvx-customizer', MVX_THEME_URI . '/assets/js/components/customizer.js', array( 'jquery', 'customize-controls' ), mvx_ver( 'assets/js/components/customizer.js' ), true );
		wp_localize_script(
			'mvx-customizer',
			'mvxCustomizer',
			array(
				'url'     => admin_url( 'admin-ajax.php' ),
				'nonce'   => wp_create_nonce( 'mvx_task' ),
				'confirm' => __( 'This replaces your edits on every theme page. The old versions stay in each page\'s revisions. Continue?', 'multivendorx-child' ),
				'working' => __( 'Working…', 'multivendorx-child' ),
				'failed'  => __( 'That did not work. Reload this screen and try again.', 'multivendorx-child' ),
			)
		);
	}
);
