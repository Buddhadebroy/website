<?php
/**
 * BetterDocs: the documentation pages' style and script, the same for every brand, loaded on those pages only.
 * Everything for BetterDocs is in this folder (assets/betterdocs/): this file, category.php,
 * betterdocs.css and betterdocs.js.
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
		// The text and the title from Customize -> Global -> Typography (inc/single-post.php).
		// The title in the layer "docs" with !important: old CSS saved on a site (layer "site") sizes it with !important.
		$title = '.betterdocs-wrapper :is(.betterdocs-entry-title:not(div), .bd-cat-title, .betterdocs-entry-heading, .docs-single-title h1, .betterdocs-search-heading .heading, .search-header .search-heading, .betterdocs-category-heading :is(h1, h2, .docs-cat-title), .docs-category-heading :is(h1, h2, .docs-cat-title))';
		wp_add_inline_style(
			'astra-child-betterdocs',
			astra_child_type_css( array( 'body' => '.betterdocs-wrapper .betterdocs-entry-content .betterdocs-content' ) )
			. '@layer docs{' . astra_child_type_css( array( 'h1' => $title ), true ) . '}'
		);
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

/** The docs home: the page chosen in BetterDocs' settings, or its own archive. */
function astra_child_docs_home() {
	$settings = (array) get_option( 'betterdocs_settings', array() );
	$page     = empty( $settings['builtin_doc_page'] ) ? (int) ( $settings['docs_page'] ?? 0 ) : 0;
	return (string) ( $page > 0 ? get_permalink( $page ) : get_post_type_archive_link( 'docs' ) );
}

/** Reading time of a doc in minutes, counted as BetterDocs does on the doc itself (200 words a minute, the nearest minute). */
function astra_child_doc_minutes( $id ) {
	$words = preg_match_all( '/[\p{L}\p{M}]+/u', wp_strip_all_tags( (string) get_post_field( 'post_content', $id ) ) );
	return max( 1, (int) round( $words / 200 ) );
}

/**
 * What a doc is about, in one or two lines: its excerpt, or its first paragraph that is a sentence (its content starts with a
 * heading, and some docs with a label such as "Brief introduction").
 */
function astra_child_doc_summary( $id, $words = 18 ) {
	$text = has_excerpt( $id ) ? get_the_excerpt( $id ) : '';
	if ( '' === $text && preg_match_all( '#<p\b[^>]*>(.*?)</p>#is', (string) get_post_field( 'post_content', $id ), $m ) ) {
		$all  = array_values( array_filter( array_map( static fn( $p ) => trim( wp_strip_all_tags( strip_shortcodes( $p ) ) ), $m[1] ) ) );
		$long = array_values( array_filter( $all, static fn( $p ) => str_word_count( $p ) > 5 ) );
		$text = $long[0] ?? $all[0] ?? '';
	}
	return '' === $text ? '' : wp_trim_words( $text, $words );
}

/*
 * A docs category page: one design for every brand (category.php), in place of BetterDocs' layouts. A BetterDocs without
 * the parts it uses (a later version) keeps its own template.
 */
add_filter(
	'template_include',
	static function ( $template ) {
		if ( ! is_tax( 'doc_category' ) || is_embed() || ! function_exists( 'betterdocs' ) ) {
			return $template;
		}
		$docs = betterdocs();
		$ok   = is_callable( array( $docs->query ?? null, 'docs_query_args' ) ) && is_callable( array( $docs->template_helper ?? null, 'sidebar' ) )
			&& is_callable( array( $docs->views ?? null, 'get' ) ) && is_callable( array( $docs->settings ?? null, 'get' ) );
		return $ok ? __DIR__ . '/category.php' : $template;
	},
	100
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
			$text  = astra_child_doc_summary( $doc );
			$minutes = astra_child_doc_minutes( $doc );
			echo '<a class="bd-related-card" href="' . esc_url( get_permalink( $doc ) ) . '">';
			if ( $terms && ! is_wp_error( $terms ) ) {
				echo '<i>' . esc_html( $terms[0]->name ) . '</i>';
			}
			echo '<b>' . esc_html( get_the_title( $doc ) ) . '</b>';
			if ( '' !== $text ) {
				echo '<span>' . esc_html( $text ) . '</span>';
			}
			/* translators: %d: minutes */
			echo '<small>' . esc_html( sprintf( _n( '%d min read', '%d min read', $minutes, 'astra-child' ), $minutes ) ) . '</small></a>';
		}
		echo '</div></div></section>';
	}
);
