<?php
/**
 * Shortcodes. The release notes shortcodes are in releases.php and release-pro.php.
 *
 *   [mvx_icon store]               an icon from assets/img/icons.svg
 *   [mvx_posts count="12"]         blog cards with category buttons, from your posts
 *   [mvx_year]                     the current year
 *   [mvx_slider key="p" min="5" max="100" step="1" value="30"]   slider of the earnings calculator
 *   [mvx_search placeholder="Search"]   search box that filters the list on the same page
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

add_shortcode(
	'mvx_icon',
	function ( $atts ) {
		return mvx_icon( $atts['name'] ?? ( $atts[0] ?? 'sparkle' ) );
	}
);

add_shortcode(
	'mvx_year',
	function () {
		return esc_html( wp_date( 'Y' ) );
	}
);

add_shortcode(
	'mvx_posts',
	function ( $atts ) {
		$atts  = shortcode_atts( array( 'count' => 12 ), $atts );
		$posts = get_posts( array( 'numberposts' => min( 100, max( 1, (int) $atts['count'] ) ) ) );
		$cards = '';
		$names = array();
		foreach ( $posts as $post ) {
			$terms   = get_the_category( $post->ID );
			$name    = $terms ? $terms[0]->name : '';
			$excerpt = wp_trim_words( has_excerpt( $post ) ? $post->post_excerpt : wp_strip_all_tags( strip_shortcodes( excerpt_remove_blocks( $post->post_content ) ) ), 24 );
			if ( $name ) {
				$names[ $name ] = true;
			}
			$cards .= '<a class="bl-card" href="' . esc_url( get_permalink( $post ) ) . '" data-bc="' . esc_attr( $name ) . '" data-n="' . esc_attr( strtolower( get_the_title( $post ) . ' ' . $excerpt ) ) . '">'
				. '<div class="bl-art' . ( has_post_thumbnail( $post ) ? '' : ' a-models' ) . '">' . ( has_post_thumbnail( $post ) ? get_the_post_thumbnail( $post, 'medium_large', array( 'style' => 'width:100%;height:100%;object-fit:cover' ) ) : '<span class="sh s1"></span><span class="sh s2"></span><span class="sh s3"></span>' ) . '</div>'
				. '<div class="bl-b">' . ( $name ? '<span class="tag">' . esc_html( $name ) . '</span>' : '' ) . '<h3>' . esc_html( get_the_title( $post ) ) . '</h3><p>' . esc_html( $excerpt ) . '</p>'
				. '<span class="meta">' . esc_html( get_the_date( '', $post ) . ' · ' . mvx_read_time( $post ) ) . '</span></div></a>';
		}
		$chips = '<button type="button" class="bl-c on" data-bc="All">' . esc_html__( 'All', 'multivendorx-child' ) . '</button>';
		foreach ( array_keys( $names ) as $name ) {
			$chips .= '<button type="button" class="bl-c" data-bc="' . esc_attr( $name ) . '">' . esc_html( $name ) . '</button>';
		}
		return '<div data-bl><div class="bl-bar"><div class="bl-chips">' . $chips . '</div></div><div class="bl-grid">' . $cards . '</div>'
			. '<div class="fp-empty"' . ( $cards ? ' hidden' : '' ) . '><span>' . mvx_icon( 'search' ) . '</span><b>' . esc_html__( 'No articles found', 'multivendorx-child' ) . '</b></div></div>';
	}
);

add_shortcode(
	'mvx_slider',
	function ( $atts ) {
		$atts = shortcode_atts( array( 'key' => 'p', 'min' => 0, 'max' => 100, 'step' => 1, 'value' => 50 ), $atts );
		return '<input type="range" class="mvx-slider" data-k="' . esc_attr( $atts['key'] ) . '" min="' . (float) $atts['min'] . '" max="' . (float) $atts['max'] . '" step="' . (float) $atts['step'] . '" value="' . (float) $atts['value'] . '" aria-label="' . esc_attr__( 'Change this number', 'multivendorx-child' ) . '">';
	}
);

add_shortcode(
	'mvx_search',
	function ( $atts ) {
		$atts = shortcode_atts( array( 'placeholder' => __( 'Search', 'multivendorx-child' ) ), $atts );
		return '<input type="search" class="mvx-search" placeholder="' . esc_attr( $atts['placeholder'] ) . '" aria-label="' . esc_attr( $atts['placeholder'] ) . '">';
	}
);
