<?php
/**
 * BetterDocs: the documentation pages' style and script, the same for every brand, loaded on those pages only.
 * Everything for BetterDocs is in this folder (assets/betterdocs/): this file, betterdocs.css and betterdocs.js.
 * Loaded by functions.php only when BetterDocs is active.
 * To remove it: delete that line and this folder.
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/**
 * Is this a documentation page? A doc, the docs archive, a doc category, tag or knowledge base, BetterDocs' docs
 * page, or a page whose content uses a BetterDocs shortcode or block. Only there do this folder's CSS and JS load.
 */
function astra_child_is_docs_page() {
	static $docs = null;
	if ( null !== $docs ) {
		return $docs;
	}
	if ( is_admin() || ! did_action( 'wp' ) ) {
		return false;
	}
	$docs = is_singular( array( 'docs', 'betterdocs_faq' ) ) || is_post_type_archive( array( 'docs', 'betterdocs_faq' ) )
		|| is_tax( array( 'doc_category', 'doc_tag', 'knowledge_base', 'betterdocs_faq_category' ) );
	if ( ! $docs && is_singular() ) {
		$id       = get_queried_object_id();
		$settings = (array) get_option( 'betterdocs_settings', array() );
		$content  = (string) get_post_field( 'post_content', $id );
		$docs     = ( ! empty( $settings['docs_page'] ) && (int) $settings['docs_page'] === $id )
			|| false !== stripos( $content, '[betterdocs' ) || false !== stripos( $content, 'wp:betterdocs/' );
	}
	$docs = (bool) apply_filters( 'astra_child_is_docs_page', $docs );
	return $docs;
}

/*
 * BetterDocs prints its Customizer CSS (about 200 KB of colours and sizes, long selectors) as a plain <style> in
 * wp_head at priority 10, outside the CSS layers. Put it in the plugins' layer ("wp", inc/kit.php) like the rest of
 * BetterDocs' CSS, so the one docs design in betterdocs.css (brand colours only) wins on every website. Only that
 * <style> is changed; anything else printed at the same time passes through as it is.
 */
add_action(
	'wp_head',
	static function () {
		if ( ! is_admin() && ! is_customize_preview() && astra_child_is_docs_page() ) {
			ob_start();
		}
	},
	9
);
add_action(
	'wp_head',
	static function () {
		if ( is_admin() || is_customize_preview() || ! astra_child_is_docs_page() || ! ob_get_level() ) {
			return;
		}
		$html = (string) ob_get_clean();
		echo preg_replace_callback( // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- the head's own output, only re-wrapped.
			'#<style type="text/css">(\s*\.betterdocs.*?)</style>#s',
			static function ( $m ) {
				return '<style id="betterdocs-customizer-layer">@layer wp{' . $m[1] . '}</style>';
			},
			$html
		);
	},
	11
);

/*
 * BetterDocs' stylesheets and their inline CSS in the "wp" layer too, whatever the brand: the theme's layers
 * (inc/class-brand.php) already do it once a brand's settings are imported; this keeps the docs design right before
 * that as well. A tag the theme already turned into a layer (<style …-layer>) is left as it is.
 */
add_filter(
	'style_loader_tag',
	static function ( $tag, $handle, $href, $media = 'all' ) {
		if ( is_admin() || ! $href || 0 !== strpos( $handle, 'betterdocs' ) || false === strpos( $tag, '<link' ) ) {
			return $tag;
		}
		$media = trim( (string) $media );
		$media = ( '' === $media || 'all' === strtolower( $media ) ) ? '' : ' ' . wp_strip_all_tags( $media );
		return '<style id="' . esc_attr( $handle ) . '-layer">@import url("' . esc_url_raw( $href ) . '") layer(wp)' . $media . ';</style>' . "\n";
	},
	11,
	4
);
$astra_child_betterdocs_inline = static function () {
	if ( is_admin() ) {
		return;
	}
	foreach ( wp_styles()->registered as $handle => $style ) {
		if ( 0 !== strpos( $handle, 'betterdocs' ) || empty( $style->extra['after'] ) || ! empty( $style->extra['astra_child_layered'] ) ) {
			continue;
		}
		$css                                 = implode( "\n", array_filter( (array) $style->extra['after'], 'is_string' ) );
		$style->extra['after']               = array( '@layer wp{' . $css . '}' );
		$style->extra['astra_child_layered'] = true;
	}
};
add_action( 'wp_print_styles', $astra_child_betterdocs_inline, 1000 );
add_action( 'wp_print_footer_scripts', $astra_child_betterdocs_inline, 2 );

// On documentation pages only (astra_child_is_docs_page()), after the brand's style.css (priority 30), so these rules
// win over the plugin's own.
add_action(
	'wp_enqueue_scripts',
	static function () {
		if ( ! astra_child_is_docs_page() ) {
			return;
		}
		$uri = get_stylesheet_directory_uri() . '/assets/betterdocs/';
		wp_enqueue_style( 'astra-child-betterdocs', $uri . 'betterdocs.css', array(), (string) filemtime( __DIR__ . '/betterdocs.css' ) );
		wp_enqueue_script(
			'astra-child-betterdocs',
			$uri . 'betterdocs.js',
			array(),
			(string) filemtime( __DIR__ . '/betterdocs.js' ),
			array(
				'in_footer' => true,
				'strategy'  => 'defer',
			)
		);
	},
	35
);
