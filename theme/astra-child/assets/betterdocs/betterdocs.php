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

/**
 * The site's own typography (Customize -> Global -> Typography) as the docs' type variables: size, weight and line height of
 * the text and of H1-H4, so a doc looks like the rest of that site. What a site has not set is left out (betterdocs.css has
 * the default).
 *
 * @return string CSS.
 */
function astra_child_docs_type_css() {
	if ( ! function_exists( 'astra_get_option' ) ) {
		return '';
	}
	$weight = static function ( $value ) {
		$value = 'normal' === $value ? '400' : ( 'bold' === $value ? '700' : (string) $value );
		return preg_match( '/^([1-9]\d{2})(italic)?$/', $value, $m ) ? $m[1] : '';
	};
	$css      = array(
		'desktop' => '',
		'tablet'  => '',
		'mobile'  => '',
	);
	$headings = $weight( astra_get_option( 'headings-font-weight' ) );
	if ( $headings ) {
		$css['desktop'] .= '--bd-w-heading:' . $headings . ';';
	}
	foreach ( array( 'body', 'h1', 'h2', 'h3', 'h4' ) as $tag ) {
		$body = 'body' === $tag;
		$size = (array) astra_get_option( 'font-size-' . $tag );
		foreach ( array_keys( $css ) as $device ) {
			$value = $size[ $device ] ?? '';
			$unit  = $size[ $device . '-unit' ] ?? 'px';
			$unit  = $unit ? $unit : 'px';
			if ( is_numeric( $value ) && $value > 0 && in_array( $unit, array( 'px', 'rem' ), true ) ) {
				$css[ $device ] .= '--bd-t-' . $tag . ':' . (float) $value . $unit . ';';
			}
		}
		$w = $weight( astra_get_option( $body ? 'body-font-weight' : 'font-weight-' . $tag ) );
		$w = $w || $body ? $w : $headings;
		if ( $w ) {
			$css['desktop'] .= '--bd-w-' . $tag . ':' . $w . ';';
		}
		// The line height without a unit, so it also fits the smaller sizes (a px line height is divided by the font size).
		$extras = (array) astra_get_option( $body ? 'body-font-extras' : 'font-extras-' . $tag );
		$line   = $extras['line-height'] ?? '';
		if ( is_numeric( $line ) && $line > 0 ) {
			if ( 'px' === ( $extras['line-height-unit'] ?? '' ) ) {
				$px   = is_numeric( $size['desktop'] ?? '' ) && 'px' === ( $size['desktop-unit'] ?? 'px' ) ? (float) $size['desktop'] : 0;
				$line = $px > 0 ? round( $line / $px, 3 ) : 0;
			}
			if ( $line >= 1 && $line <= 2.2 ) {
				$css['desktop'] .= '--bd-l-' . $tag . ':' . (float) $line . ';';
			}
		}
	}
	$tablet = function_exists( 'astra_get_tablet_breakpoint' ) ? (int) astra_get_tablet_breakpoint() : 921;
	$mobile = function_exists( 'astra_get_mobile_breakpoint' ) ? (int) astra_get_mobile_breakpoint() : 544;
	return ( $css['desktop'] ? ':root{' . $css['desktop'] . '}' : '' )
		. ( $css['tablet'] ? '@media (max-width:' . $tablet . 'px){:root{' . $css['tablet'] . '}}' : '' )
		. ( $css['mobile'] ? '@media (max-width:' . $mobile . 'px){:root{' . $css['mobile'] . '}}' : '' );
}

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
		wp_add_inline_style( 'astra-child-betterdocs', astra_child_docs_type_css() );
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

/*
 * "Keep reading" after a doc: up to three other docs, those of the same category first. Every brand;
 * the look is in betterdocs.css (.bd-related).
 */
add_action(
	'astra_content_after',
	static function () {
		if ( ! is_singular( 'docs' ) ) {
			return;
		}
		$id   = get_queried_object_id();
		$args = array(
			'post_type'      => 'docs',
			'post_status'    => 'publish',
			'posts_per_page' => 3,
			'has_password'   => false,
			'no_found_rows'  => true,
			'fields'         => 'ids',
		);
		$cats = wp_get_post_terms( $id, 'doc_category', array( 'fields' => 'ids' ) );
		$ids  = array();
		if ( $cats && ! is_wp_error( $cats ) ) {
			$same = array(
				'post__not_in' => array( $id ), // phpcs:ignore WordPressVIPMinimum.Performance.WPQueryParams -- one doc.
				'tax_query'    => array( // phpcs:ignore WordPress.DB.SlowDBQuery -- three docs.
					array(
						'taxonomy' => 'doc_category',
						'terms'    => $cats,
					),
				),
			);
			$ids  = get_posts( $args + $same );
		}
		if ( count( $ids ) < 3 ) {
			$ids = array_merge( $ids, get_posts( array_merge( $args, array( 'posts_per_page' => 3 - count( $ids ), 'post__not_in' => array_merge( array( $id ), $ids ) ) ) ) );
		}
		if ( ! $ids ) {
			return;
		}
		$home = get_post_type_archive_link( 'docs' );
		echo '<section class="bd-related"><div class="bd-related-in"><div class="bd-related-head"><h2>' . esc_html__( 'Keep reading', 'astra-child' ) . '</h2>';
		if ( $home ) {
			echo '<a href="' . esc_url( $home ) . '">' . esc_html__( 'All docs', 'astra-child' ) . ' <span aria-hidden="true">→</span></a>';
		}
		echo '</div><div class="bd-related-cards">';
		foreach ( $ids as $doc ) {
			$terms = get_the_terms( $doc, 'doc_category' );
			$text  = has_excerpt( $doc ) ? get_the_excerpt( $doc ) : '';
			// No excerpt written: the doc's first paragraph (its content starts with a heading).
			if ( '' === $text && preg_match_all( '#<p\b[^>]*>(.*?)</p>#is', (string) get_post_field( 'post_content', $doc ), $m ) ) {
				$text = (string) current( array_filter( array_map( static fn( $p ) => trim( wp_strip_all_tags( strip_shortcodes( $p ) ) ), $m[1] ) ) );
			}
			$minutes = astra_child_reading_minutes( $doc );
			echo '<a class="bd-related-card" href="' . esc_url( get_permalink( $doc ) ) . '">';
			if ( $terms && ! is_wp_error( $terms ) ) {
				echo '<i>' . esc_html( $terms[0]->name ) . '</i>';
			}
			echo '<b>' . esc_html( get_the_title( $doc ) ) . '</b>';
			if ( '' !== $text ) {
				echo '<span>' . esc_html( wp_trim_words( $text, 18 ) ) . '</span>';
			}
			/* translators: %d: minutes */
			echo '<small>' . esc_html( sprintf( _n( '%d min read', '%d min read', $minutes, 'astra-child' ), $minutes ) ) . '</small></a>';
		}
		echo '</div></div></section>';
	}
);
