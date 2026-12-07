<?php
/**
 * The blog post design shared by every brand (templates/single-post.php, assets/single-post/): the post's content with
 * an id on every <h2> and the table of contents made from them, the reading time, related posts, the
 * "<Brand>: Blog post end" pattern, share links and icons, the style chosen in the Customizer and the CSS/JS loading.
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/** Reading time of a post in minutes (200 words a minute, at least 1). */
function astra_child_reading_minutes( $post_id = 0 ) {
	$words = str_word_count( wp_strip_all_tags( (string) get_post_field( 'post_content', $post_id ? $post_id : get_the_ID() ) ) );
	return max( 1, (int) ceil( $words / 200 ) );
}

/**
 * The current post's content (filtered) with an id on every <h2>, and the table of contents.
 *
 * @return array{0:string,1:array<int,array{0:string,1:string}>} Content HTML, and [ anchor, text ] per heading.
 */
function astra_child_post_content_toc() {
	$toc     = array();
	$content = (string) apply_filters( 'the_content', get_the_content() );
	$content = (string) preg_replace_callback(
		'#<h2\b([^>]*)>(.*?)</h2>#is',
		static function ( $m ) use ( &$toc ) {
			$text = trim( wp_strip_all_tags( $m[2] ) );
			if ( preg_match( '/\bid="([^"]+)"/', $m[1], $id ) ) {
				$anchor = $id[1];
				$attrs  = $m[1];
			} else {
				$anchor = sanitize_title( $text );
				$attrs  = $m[1] . ' id="' . esc_attr( $anchor ) . '"';
			}
			$toc[] = array( $anchor, $text );
			return '<h2' . $attrs . '>' . $m[2] . '</h2>';
		},
		$content
	);
	return array( $content, $toc );
}

/** Three related posts: the same category first, then the latest posts. */
function astra_child_related_posts( $post_id, $count = 3 ) {
	$cats = wp_get_post_categories( $post_id );
	$args = array(
		'post_type'           => 'post',
		'posts_per_page'      => $count,
		'post__not_in'        => array( $post_id ),
		'ignore_sticky_posts' => true,
		'no_found_rows'       => true,
		'fields'              => 'ids',
	);
	$ids  = $cats ? get_posts( $args + array( 'category__in' => $cats ) ) : array();
	if ( count( $ids ) < $count ) {
		$args['post__not_in'] = array_merge( array( $post_id ), $ids );
		$ids                  = array_merge( $ids, get_posts( array_merge( $args, array( 'posts_per_page' => $count - count( $ids ) ) ) ) );
	}
	return new WP_Query(
		array(
			'post_type'           => 'post',
			'post__in'            => $ids ? $ids : array( 0 ),
			'orderby'             => 'post__in',
			'ignore_sticky_posts' => true,
			'no_found_rows'       => true,
		)
	);
}

/** The end of every post (call-to-action band …): the synced pattern "<Brand>: Blog post end", or ''. */
function astra_child_post_end() {
	$brand = Astra_Child_Brand::active();
	$id    = $brand ? (int) ( $brand->shared_ids()['single-post-end'] ?? 0 ) : 0;
	return $id ? do_blocks( '<!-- wp:block {"ref":' . $id . '} /-->' ) : '';
}

/** Share links of the current post: [ url, label, icon ] (astra_child_post_icon()). */
function astra_child_share_links() {
	$url   = rawurlencode( get_permalink() );
	$title = rawurlencode( get_the_title() );
	return array(
		array( 'https://twitter.com/intent/tweet?url=' . $url . '&text=' . $title, __( 'Share on X', 'astra-child' ), 'x' ),
		array( 'https://www.linkedin.com/sharing/share-offsite/?url=' . $url, __( 'Share on LinkedIn', 'astra-child' ), 'linkedin' ),
		array( 'https://www.facebook.com/sharer/sharer.php?u=' . $url, __( 'Share on Facebook', 'astra-child' ), 'facebook' ),
		array( 'mailto:?subject=' . $title . '&body=' . $url, __( 'Share by email', 'astra-child' ), 'mail' ),
	);
}

/** The post design's small icons (inline SVG, currentColor): the same for every brand, no brand sprite needed. */
function astra_child_post_icon( $name ) {
	$paths = array(
		'calendar' => '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
		'clock'    => '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
		'mail'     => '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
	);
	$fills = array(
		'x'        => '<path d="M17.8 3h3.1l-6.8 7.7 8 10.3h-6.2l-4.9-6.3L5.4 21H2.3l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.3 4.7H5.5l11.2 14.5Z"/>',
		'linkedin' => '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5c0-1.2-.02-2.73-1.66-2.73-1.67 0-1.92 1.3-1.92 2.64V21h-4V9.75Z"/>',
		'facebook' => '<path d="M14 8.5V6.8c0-.8.5-1 1-1h2.5V2h-3.4C10.6 2 10 4.6 10 6.3v2.2H7.5V12H10v10h4V12h3.1l.4-3.5H14Z"/>',
	);
	if ( isset( $fills[ $name ] ) ) {
		return '<svg class="sp-i" viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">' . $fills[ $name ] . '</svg>';
	}
	return isset( $paths[ $name ] ) ? '<svg class="sp-i" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' . $paths[ $name ] . '</svg>' : '';
}

/**
 * The blog post styles (Customize → Website Brand → Blog post style). Every style has the same sections; it sets the
 * layout (sidebar, centered, magazine: sp-style-<layout> on <body>) and the look (sp-look-<style>: shapes, hero,
 * cards). One style per website, made after its design, and three plain layouts. Colours always come from the
 * selected brand's global colours. The default is the selected website's own style.
 *
 * @return array<string,array{0:string,1:string}> style => [ layout, label ].
 */
function astra_child_post_styles() {
	return array(
		'multivendorx' => array( 'sidebar', __( 'MultiVendorX: tinted hero, contents beside the article', 'astra-child' ) ),
		'catalogx'     => array( 'sidebar', __( 'CatalogX: white card hero, soft shadows', 'astra-child' ) ),
		'notifima'     => array( 'magazine', __( 'Notifima: dark hero, round cards, contents on the right', 'astra-child' ) ),
		'vuloform'     => array( 'centered', __( 'VuloForm: centered, soft pastel, round shapes', 'astra-child' ) ),
		'dualcube'     => array( 'centered', __( 'DualCube: clean white, centered, pill buttons', 'astra-child' ) ),
		'purnendudash' => array( 'centered', __( 'Purnendu Dash: minimal, narrow reading column', 'astra-child' ) ),
		'vulolabs'     => array( 'magazine', __( 'VuloLabs: bold dark hero, contents on the right', 'astra-child' ) ),
		'sidebar'      => array( 'sidebar', __( 'Plain: table of contents beside the article', 'astra-child' ) ),
		'centered'     => array( 'centered', __( 'Plain: one narrow column, table of contents on top', 'astra-child' ) ),
		'magazine'     => array( 'magazine', __( 'Plain: dark hero, table of contents on the right', 'astra-child' ) ),
	);
}

/** The chosen blog post style: the Customizer's choice, else the selected website's own style, else "sidebar". */
function astra_child_post_style() {
	$styles = astra_child_post_styles();
	$style  = (string) get_theme_mod( 'astra_child_post_style', '' );
	if ( isset( $styles[ $style ] ) ) {
		return $style;
	}
	$brand = function_exists( 'astra_child_active_brand' ) ? (string) astra_child_active_brand() : '';
	return isset( $styles[ $brand ] ) ? $brand : 'sidebar';
}

add_action(
	'customize_register',
	static function ( $wp_customize ) {
		if ( ! $wp_customize->get_section( 'astra_child_brand_section' ) ) {
			return;
		}
		$wp_customize->add_setting(
			'astra_child_post_style',
			array(
				'default'           => '',
				'sanitize_callback' => static fn( $v ) => isset( astra_child_post_styles()[ $v ] ) ? $v : '',
				'transport'         => 'refresh',
			)
		);
		$wp_customize->add_control(
			'astra_child_post_style',
			array(
				'type'        => 'select',
				'section'     => 'astra_child_brand_section',
				'label'       => __( 'Blog post style', 'astra-child' ),
				'description' => __( 'Every blog post has the same sections (hero, table of contents, article with its FAQ, related posts). This chooses their layout and look; the colours are the brand\'s global colours.', 'astra-child' ),
				'choices'     => array( '' => __( 'The selected website\'s own style', 'astra-child' ) ) + wp_list_pluck( astra_child_post_styles(), 1 ),
				'priority'    => 20,
			)
		);
	},
	20
);

/* Blog posts: the shared design's CSS and JS (one file each, every brand), and the style class on <body>. */
add_action(
	'wp_enqueue_scripts',
	static function () {
		if ( ! is_singular( 'post' ) ) {
			return;
		}
		$dir = get_stylesheet_directory() . '/assets/single-post/';
		$uri = get_stylesheet_directory_uri() . '/assets/single-post/';
		wp_enqueue_style( 'astra-child-single-post', $uri . 'single-post.css', array(), (string) filemtime( $dir . 'single-post.css' ) );
		wp_style_add_data( 'astra-child-single-post', 'path', $dir . 'single-post.css' );
		wp_enqueue_script( 'astra-child-single-post', $uri . 'single-post.js', array(), (string) filemtime( $dir . 'single-post.js' ), array( 'in_footer' => true, 'strategy' => 'defer' ) );
	},
	32
);
add_filter(
	'body_class',
	static function ( $classes ) {
		if ( is_singular( 'post' ) ) {
			$style     = astra_child_post_style();
			$classes[] = 'sp-style-' . astra_child_post_styles()[ $style ][0];
			$classes[] = 'sp-look-' . $style;
		}
		return $classes;
	}
);
