<?php
/**
 * Theme setup and the selected brand's hand-written style.css / script.js (brands/<brand>/, or its assets/css/style.css /
 * assets/js/custom.js; optional).
 *
 * Astra loads its own CSS, and this theme's style.css holds only the theme header, so neither is enqueued here.
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

add_action(
	'after_setup_theme',
	static function () {
		add_theme_support( 'title-tag' );
		add_theme_support( 'post-thumbnails' );
		add_theme_support( 'responsive-embeds' );
	}
);

/* The selected brand's own PHP (brands/<brand>/functions.php, optional). Never another brand's. */
add_action(
	'after_setup_theme',
	static function () {
		$brand = astra_child_brands()[ astra_child_active_brand() ] ?? null;
		if ( $brand && is_readable( $brand['dir'] . '/functions.php' ) ) {
			require_once $brand['dir'] . '/functions.php';
		}
	},
	20
);

/**
 * The selected brand's hand-written file, or null when it is missing or empty. style.css is brands/<brand>/style.css
 * or brands/<brand>/assets/css/style.css; script.js is brands/<brand>/script.js or brands/<brand>/assets/js/custom.js.
 */
function astra_child_brand_file( $name ) {
	$brand = astra_child_brands()[ astra_child_active_brand() ] ?? null;
	// A standalone brand loads its own files (its functions.php), as its own theme did.
	if ( ! $brand || $brand['standalone'] ) {
		return null;
	}
	$places = array(
		'style.css' => array( 'style.css', 'assets/css/style.css' ),
		'script.js' => array( 'script.js', 'assets/js/custom.js' ),
	);
	foreach ( $places[ $name ] ?? array( $name ) as $file ) {
		$path = $brand['dir'] . '/' . $file;
		if ( is_readable( $path ) && filesize( $path ) ) {
			return array(
				'handle' => 'astra-child-brand-' . $brand['slug'],
				'url'    => $brand['uri'] . '/' . $file,
				'path'   => $path,
				'ver'    => (string) filemtime( $path ),
			);
		}
	}
	return null;
}

add_action(
	'wp_enqueue_scripts',
	static function () {
		$css = astra_child_brand_file( 'style.css' );
		if ( $css ) {
			wp_enqueue_style( $css['handle'], $css['url'], array(), $css['ver'] );
			// A small file: WordPress prints it inline (no extra render-blocking request).
			wp_style_add_data( $css['handle'], 'path', $css['path'] );
		}
		$js = astra_child_brand_file( 'script.js' );
		if ( $js ) {
			wp_enqueue_script( $js['handle'], $js['url'], array( 'jquery' ), $js['ver'], true );
		}
	},
	30
);

/* The same CSS in the editor, so the editor looks like the site. */
add_action(
	'enqueue_block_editor_assets',
	static function () {
		$css = astra_child_brand_file( 'style.css' );
		if ( $css ) {
			wp_enqueue_style( $css['handle'] . '-editor', $css['url'], array(), $css['ver'] );
		}
	}
);

/*
 * VuloForm: every website's form design (assets/vuloform/vuloform.css, one section per brand). Every form on every
 * site is a VuloForm form, so the file loads only when the VuloForm plugin is active (its VuloForm() accessor or [vuloform] shortcode is
 * registered), on the site and in the editor. It will move into the VuloForm plugin as its design templates.
 */
function astra_child_vuloform_css( $handle ) {
	if ( ( ! function_exists( 'VuloForm' ) && ! shortcode_exists( 'vuloform' ) ) || astra_child_standalone() ) {
		return;
	}
	$path = get_stylesheet_directory() . '/assets/vuloform/vuloform.css';
	wp_enqueue_style( $handle, get_stylesheet_directory_uri() . '/assets/vuloform/vuloform.css', array(), (string) filemtime( $path ) );
	wp_style_add_data( $handle, 'path', $path );
}
add_action( 'wp_enqueue_scripts', static fn() => astra_child_vuloform_css( 'astra-child-vuloform' ), 31 );
add_action( 'enqueue_block_editor_assets', static fn() => astra_child_vuloform_css( 'astra-child-vuloform-editor' ) );

/*
 * Every page this theme delivers is Kadence Blocks markup: rows, buttons and icons are drawn by the plugin. Without it
 * WordPress prints only the leftover inner columns and the pages look broken, so the dashboard says so.
 */
add_action(
	'admin_notices',
	static function () {
		if ( defined( 'KADENCE_BLOCKS_VERSION' ) || ! current_user_can( 'install_plugins' ) ) {
			return;
		}
		$url = admin_url( 'plugin-install.php?s=kadence-blocks&tab=search&type=term' );
		printf(
			'<div class="notice notice-error"><p><strong>%1$s</strong> %2$s <a href="%3$s">%4$s</a></p></div>',
			esc_html__( 'Astra Child needs the Kadence Blocks plugin.', 'astra-child' ),
			esc_html__( 'The pages are built with Kadence blocks: without it, sections, buttons and icons are not shown.', 'astra-child' ),
			esc_url( $url ),
			esc_html__( 'Install Kadence Blocks', 'astra-child' )
		);
	}
);
