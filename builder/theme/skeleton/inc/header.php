<?php
/**
 * Creates the site's header, menu and footer in WordPress, from data/header/ (made by the builder):
 *
 *   "{{site_name}} Menu"    Kadence Navigation (post type kadence_navigation): the menu links, with the mega
 *                           menus inside them (Kadence's own mega menu: a link with "Mega menu" on)
 *   "{{site_name}} Header"  synced pattern: top bar, logo, the menu (Kadence Navigation block) and buttons
 *   "{{site_name}} Footer"  synced pattern
 *
 * inc/layout.php prints the two patterns instead of Astra's header and footer.
 *
 * They are created when the theme is activated, and from Appearance → Themes (notice) or the Customizer
 * ({{site_name}} section) when one is missing. Existing ones are never changed, so your edits are kept.
 *
 * @package {{package}}
 */

defined( 'ABSPATH' ) || exit;

/** A post of a type by its exact title (any status), or null. */
function {{prefix}}_post_by_title( $type, $title ) {
	$found = get_posts(
		array(
			'post_type'      => $type,
			'title'          => $title,
			'post_status'    => array( 'publish', 'draft', 'private' ),
			'posts_per_page' => 1,
			'no_found_rows'  => true,
		)
	);
	return $found ? $found[0] : null;
}

/** Block code from data/header/<name>.html, or ''. */
function {{prefix}}_header_file( $name ) {
	$file = {{PREFIX}}_DIR . '/data/header/' . $name . '.html';
	return file_exists( $file ) ? (string) file_get_contents( $file ) : ''; // phpcs:ignore WordPress.WP.AlternativeFunctions
}

/** What is still missing: list of titles. */
function {{prefix}}_header_missing() {
	$theme   = {{prefix}}_data( 'theme' );
	$missing = array();
	if ( '' !== {{prefix}}_header_file( 'navigation' ) && ! {{prefix}}_post_by_title( 'kadence_navigation', '{{site_name}} Menu' ) ) {
		$missing[] = '{{site_name}} Menu';
	}
	foreach ( array( 'header', 'footer' ) as $part ) {
		$title = (string) ( $theme[ $part . 'Pattern' ] ?? '' );
		if ( $title && '' !== {{prefix}}_header_file( $part ) && ! {{prefix}}_post_by_title( 'wp_block', $title ) ) {
			$missing[] = $title;
		}
	}
	return $missing;
}

/** Create what is missing. Returns the titles created. */
function {{prefix}}_setup_header() {
	$theme   = {{prefix}}_data( 'theme' );
	$created = array();

	// 1. The menu (needs Kadence Blocks for the kadence_navigation post type).
	$nav_id = 0;
	$links  = {{prefix}}_header_file( 'navigation' );
	if ( '' !== $links && post_type_exists( 'kadence_navigation' ) ) {
		$nav = {{prefix}}_post_by_title( 'kadence_navigation', '{{site_name}} Menu' );
		if ( $nav ) {
			$nav_id = $nav->ID;
		} else {
			$nav_id = (int) wp_insert_post(
				array(
					'post_type'    => 'kadence_navigation',
					'post_title'   => '{{site_name}} Menu',
					'post_status'  => 'publish',
					'post_content' => wp_slash( "<!-- wp:kadence/navigation -->\n" . $links . "<!-- /wp:kadence/navigation -->" ),
				)
			);
			if ( $nav_id ) {
				update_post_meta( $nav_id, '_kad_navigation_orientation', 'horizontal' );
				// The menu's look from the site (builder: link padding, colour, font).
				$meta_file = {{PREFIX}}_DIR . '/data/header/navigation.json';
				$meta      = file_exists( $meta_file ) ? (array) json_decode( (string) file_get_contents( $meta_file ), true ) : array(); // phpcs:ignore WordPress.WP.AlternativeFunctions
				foreach ( $meta as $key => $value ) {
					update_post_meta( $nav_id, '_kad_navigation_' . $key, $value );
				}
				$created[] = '{{site_name}} Menu';
			}
		}
	}

	// 2. Header and footer patterns.
	foreach ( array( 'header', 'footer' ) as $part ) {
		$title = (string) ( $theme[ $part . 'Pattern' ] ?? '' );
		$code  = {{prefix}}_header_file( $part );
		if ( ! $title || '' === $code || {{prefix}}_post_by_title( 'wp_block', $title ) ) {
			continue;
		}
		$menu = $nav_id ? '<!-- wp:kadence/navigation {"id":' . $nav_id . ',"uniqueID":"{{prefix}}_nav"} /-->' : '';
		$code = str_replace( '{{navigation}}', $menu, $code );
		$id   = wp_insert_post(
			array(
				'post_type'    => 'wp_block',
				'post_title'   => $title,
				'post_status'  => 'publish',
				'post_content' => wp_slash( $code ),
			)
		);
		if ( $id ) {
			$created[] = $title;
		}
	}
	return $created;
}

add_action(
	'after_switch_theme',
	function () {
		{{prefix}}_setup_header();
	}
);

/* Kadence Blocks may load after the theme is activated: try again once it is there. */
add_action(
	'admin_init',
	function () {
		if ( post_type_exists( 'kadence_navigation' ) && ! get_option( '{{prefix}}_header_done' ) ) {
			{{prefix}}_setup_header();
			update_option( '{{prefix}}_header_done', 1, false );
		}
	}
);

/* Button: admin-post.php?action={{prefix}}_setup_header */
add_action(
	'admin_post_{{prefix}}_setup_header',
	function () {
		if ( ! current_user_can( 'edit_theme_options' ) ) {
			wp_die( esc_html__( 'Not allowed.', '{{text_domain}}' ) );
		}
		check_admin_referer( '{{prefix}}_setup_header' );
		$created = {{prefix}}_setup_header();
		wp_safe_redirect( add_query_arg( '{{prefix}}_created', rawurlencode( implode( ', ', $created ) ? implode( ', ', $created ) : '-' ), wp_get_referer() ? wp_get_referer() : admin_url( 'themes.php' ) ) );
		exit;
	}
);

/** Link that creates the missing parts. */
function {{prefix}}_setup_header_url() {
	return wp_nonce_url( admin_url( 'admin-post.php?action={{prefix}}_setup_header' ), '{{prefix}}_setup_header' );
}

/* Notice on Appearance screens when something is missing. */
add_action(
	'admin_notices',
	function () {
		$screen = get_current_screen();
		if ( ! current_user_can( 'edit_theme_options' ) || ! $screen || 0 !== strpos( (string) $screen->id, 'appearance' ) && 'themes' !== $screen->id ) {
			return;
		}
		if ( isset( $_GET['{{prefix}}_created'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
			echo '<div class="notice notice-success is-dismissible"><p>' . esc_html__( 'Created:', '{{text_domain}}' ) . ' ' . esc_html( sanitize_text_field( wp_unslash( $_GET['{{prefix}}_created'] ) ) ) . '</p></div>'; // phpcs:ignore WordPress.Security.NonceVerification
			return;
		}
		$missing = {{prefix}}_header_missing();
		if ( $missing ) {
			printf(
				'<div class="notice notice-info"><p>%s <strong>%s</strong>. <a class="button button-primary" href="%s">%s</a></p></div>',
				esc_html__( '{{site_name}} theme: not created yet:', '{{text_domain}}' ),
				esc_html( implode( ', ', $missing ) ),
				esc_url( {{prefix}}_setup_header_url() ),
				esc_html__( 'Create header, menu and footer', '{{text_domain}}' )
			);
		}
	}
);

/* Customizer: a {{site_name}} section with the same button. */
add_action(
	'customize_register',
	function ( $wp_customize ) {
		$missing = {{prefix}}_header_missing();
		$wp_customize->add_section(
			'{{prefix}}_site',
			array(
				'title'       => '{{site_name}}',
				'priority'    => 1,
				'description' => $missing
					? sprintf( '%s %s. <a class="button" href="%s">%s</a>', esc_html__( 'Not created yet:', '{{text_domain}}' ), esc_html( implode( ', ', $missing ) ), esc_url( {{prefix}}_setup_header_url() ), esc_html__( 'Create header and footer', '{{text_domain}}' ) )
					: esc_html__( 'Header, menu and footer are created. Edit them in Appearance → Patterns and Kadence Blocks → Navigations.', '{{text_domain}}' ),
			)
		);
		$wp_customize->add_setting( '{{prefix}}_site_note', array( 'sanitize_callback' => 'sanitize_text_field' ) );
		$wp_customize->add_control( '{{prefix}}_site_note', array( 'section' => '{{prefix}}_site', 'type' => 'hidden' ) );
	}
);
