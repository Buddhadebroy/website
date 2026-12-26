<?php
/**
 * The blog post design shared by every brand (templates/single-post.php, assets/single-post/): the post's content with
 * an id on every <h2> and the table of contents made from them, the reading time, related posts, the
 * "<Brand>: Blog post end" pattern, share links and icons, the style chosen in the Customizer and the CSS/JS loading.
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/**
 * A blog post, or a list of blog posts (the posts page, a category, tag, author or date archive, not the front page
 * and not WooCommerce or other post types): the shared blog design.
 */
function astra_child_is_blog_view() {
	// A standalone brand's blog is its own theme's (astra_child_standalone()).
	if ( astra_child_standalone() ) {
		return false;
	}
	if ( is_singular( 'post' ) ) {
		return true;
	}
	if ( is_front_page() || is_search() || is_post_type_archive() ) {
		return false;
	}
	return ( is_home() || is_category() || is_tag() || is_author() || is_date() );
}

/** The title and the description of the blog list being shown. */
function astra_child_archive_heading() {
	if ( is_home() ) {
		$page = (int) get_option( 'page_for_posts' );
		// The posts page's title, and its excerpt (Page → Excerpt) as the line under it.
		return array( $page ? get_the_title( $page ) : __( 'Blog', 'astra-child' ), $page && has_excerpt( $page ) ? get_the_excerpt( $page ) : '' );
	}
	if ( is_author() ) {
		return array( get_the_author_meta( 'display_name', (int) get_query_var( 'author' ) ), get_the_author_meta( 'description', (int) get_query_var( 'author' ) ) );
	}
	return array( wp_strip_all_tags( get_the_archive_title() ), wp_strip_all_tags( get_the_archive_description() ) );
}

/* Archive titles without the "Category:" / "Tag:" prefix. */
add_filter(
	'get_the_archive_title_prefix',
	static fn( $prefix ) => astra_child_is_blog_view() ? '' : $prefix
);

/* A post's title is in the blog design: not Astra's title banner (Customize → Single Post → Layout 2) above it as well. */
add_filter(
	'astra_apply_hero_header_banner',
	static fn( $on ) => is_singular( 'post' ) && astra_child_is_blog_view() ? false : $on
);

/** Reading time of a post in minutes (200 words a minute, at least 1). */
function astra_child_reading_minutes( $post_id = 0 ) {
	$words = str_word_count( wp_strip_all_tags( (string) get_post_field( 'post_content', $post_id ? $post_id : get_the_ID() ) ) );
	return max( 1, (int) ceil( $words / 200 ) );
}

/**
 * Tables that stand in a post without a frame (pasted HTML, the classic editor, a brand's table graphic) get the Table
 * block's <figure>: they look like the other tables, and a wide one scrolls inside its frame on a phone instead of
 * making the page wider. A table that is the first thing in its own box (<figure>, <div>) is left as it is.
 */
function astra_child_frame_tables( $content ) {
	$parts = preg_split( '#(<(script|style|pre|textarea)\b.*?</\2>|<table\b[^>]*>|</table>)#is', $content, -1, PREG_SPLIT_DELIM_CAPTURE );
	if ( ! $parts || substr_count( strtolower( $content ), '<table' ) !== substr_count( strtolower( $content ), '</table>' ) ) {
		return $content;
	}
	$out    = '';
	$depth  = 0;
	$framed = false;
	$skip   = false;
	foreach ( $parts as $part ) {
		// preg_split() also returns the tag's name of a <script> … (the inner group).
		if ( $skip ) {
			$skip = false;
			continue;
		}
		if ( preg_match( '#^<(script|style|pre|textarea)\b#i', $part ) && preg_match( '#</(script|style|pre|textarea)>$#i', $part ) ) {
			$skip = true;
			$out .= $part;
		} elseif ( preg_match( '#^<table\b[^>]*>$#i', $part ) ) {
			if ( 0 === $depth ) {
				$before = rtrim( $out );
				$tag    = '>' === substr( $before, -1 ) ? (string) substr( $before, (int) strrpos( $before, '<' ) ) : '';
				$framed = ! preg_match( '#^<(?!br\b|hr\b|img\b|input\b)[a-z]#i', $tag );
				$out   .= $framed ? '<figure class="wp-block-table">' : '';
			}
			++$depth;
			$out .= $part;
		} elseif ( preg_match( '#^</table>$#i', $part ) ) {
			--$depth;
			$out .= $part . ( 0 === $depth && $framed ? '</figure>' : '' );
		} else {
			$out .= $part;
		}
	}
	return $out;
}

/**
 * The current post's content (filtered) with an id on every <h2>, and the table of contents. An empty <h2> is not in
 * it, and two headings with the same text get different ids (…, …-2).
 *
 * @return array{0:string,1:array<int,array{0:string,1:string}>} Content HTML, and [ anchor, text ] per heading.
 */
function astra_child_post_content_toc() {
	$toc     = array();
	$content = astra_child_frame_tables( (string) apply_filters( 'the_content', get_the_content() ) );
	// The post's title is the page's only <h1>: one typed in the text is a section heading like the others.
	$content = (string) preg_replace( '#<(/?)h1\b#i', '<$1h2', $content );
	// The ids already in the post.
	preg_match_all( '/\sid="([^"]+)"/', $content, $ids );
	$used    = array_fill_keys( $ids[1], true );
	$content = (string) preg_replace_callback(
		'#<h2\b([^>]*)>(.*?)</h2>#is',
		static function ( $m ) use ( &$toc, &$used ) {
			$text = trim( str_replace( array( '&nbsp;', "\xC2\xA0" ), ' ', wp_strip_all_tags( $m[2] ) ) );
			if ( '' === $text ) {
				return $m[0];
			}
			if ( preg_match( '/\bid="([^"]+)"/', $m[1], $id ) ) {
				$anchor = $id[1];
				$attrs  = $m[1];
			} else {
				$base   = sanitize_title( $text );
				$base   = '' === $base ? 'section' : $base;
				$anchor = $base;
				for ( $n = 2; isset( $used[ $anchor ] ); $n++ ) {
					$anchor = $base . '-' . $n;
				}
				$used[ $anchor ] = true;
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

/** The blog post styles (Customize → Website Brand → Blog post style). Same structure, other layout and look. */
function astra_child_post_styles() {
	return array(
		'sidebar'  => __( 'Sidebar: table of contents beside the article', 'astra-child' ),
		'guide'    => __( 'Guide: table of contents on the left, title and byline beside it', 'astra-child' ),
		'feature'  => __( 'Feature: patterned hero with author card, table of contents on the left', 'astra-child' ),
	);
}

/** The chosen blog post style. */
function astra_child_post_style() {
	$style = (string) get_theme_mod( 'astra_child_post_style', 'sidebar' );
	return isset( astra_child_post_styles()[ $style ] ) ? $style : 'sidebar';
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
				'default'           => 'sidebar',
				'sanitize_callback' => static fn( $v ) => isset( astra_child_post_styles()[ $v ] ) ? $v : 'sidebar',
				'transport'         => 'refresh',
			)
		);
		$wp_customize->add_control(
			'astra_child_post_style',
			array(
				'type'        => 'select',
				'section'     => 'astra_child_brand_section',
				'label'       => __( 'Blog post style', 'astra-child' ),
				'description' => __( 'Every blog post has the same sections (hero, table of contents, article with its FAQ, related posts). This chooses their layout; the colours are the brand\'s global colours.', 'astra-child' ),
				'choices'     => astra_child_post_styles(),
				'priority'    => 20,
			)
		);
		$wp_customize->add_setting(
			'astra_child_post_radius',
			array(
				'default'           => '',
				'sanitize_callback' => static fn( $v ) => '' === trim( (string) $v ) ? '' : (string) min( 40, max( 0, absint( $v ) ) ),
				'transport'         => 'refresh',
			)
		);
		$wp_customize->add_control(
			'astra_child_post_radius',
			array(
				'type'        => 'number',
				'section'     => 'astra_child_brand_section',
				'label'       => __( 'Blog corner radius (px)', 'astra-child' ),
				'description' => __( 'Corners of the boxes and cards in blog posts; small items get half. Empty: 12.', 'astra-child' ),
				'input_attrs' => array(
					'min'  => 0,
					'max'  => 40,
					'step' => 1,
				),
				'priority'    => 21,
			)
		);
	},
	20
);

/** The blog's corner radius (Customize → Website Brand → Blog corner radius) as CSS, or '' for the default 12px. */
function astra_child_post_radius_css() {
	$r = (string) get_theme_mod( 'astra_child_post_radius', '' );
	if ( '' === $r ) {
		return '';
	}
	$r = min( 40, max( 0, absint( $r ) ) );
	return 'body{--sp-site-radius:' . $r . 'px;--sp-site-radius-sm:' . (int) round( $r / 2 ) . 'px}';
}

/**
 * The site's own typography (Customize → Global → Typography) for elements Astra's CSS does not reach by itself: the text of
 * a post or doc (a brand's website CSS sets its own size on <body>) and a doc's title (BetterDocs may print it as an H2).
 * Only what is set in the Customizer is printed; the theme has no sizes of its own for them.
 *
 * @param array $map       Typography setting ('body', 'h1' … 'h6') => CSS selector.
 * @param bool  $important With !important, for a rule in a CSS layer.
 * @return string CSS.
 */
function astra_child_type_css( array $map, $important = false ) {
	if ( ! function_exists( 'astra_get_option' ) ) {
		return '';
	}
	$css = array( 'desktop' => '', 'tablet' => '', 'mobile' => '' );
	foreach ( $map as $tag => $selector ) {
		$body = 'body' === $tag;
		$size = (array) astra_get_option( 'font-size-' . $tag );
		$rule = array( 'desktop' => '', 'tablet' => '', 'mobile' => '' );
		foreach ( array_keys( $rule ) as $device ) {
			$value = $size[ $device ] ?? '';
			$unit  = ! empty( $size[ $device . '-unit' ] ) ? $size[ $device . '-unit' ] : 'px';
			if ( is_numeric( $value ) && $value > 0 && in_array( $unit, array( 'px', 'rem', 'em', 'vw', '%' ), true ) ) {
				$rule[ $device ] = 'font-size:' . (float) $value . $unit . ';';
			}
		}
		$extras = (array) astra_get_option( $body ? 'body-font-extras' : 'font-extras-' . $tag );
		$line   = $extras['line-height'] ?? '';
		$unit   = $extras['line-height-unit'] ?? '';
		if ( is_numeric( $line ) && $line > 0 ) {
			$rule['desktop'] .= 'line-height:' . (float) $line . ( in_array( $unit, array( 'px', 'em' ), true ) ? $unit : '' ) . ';';
		}
		$space = $extras['letter-spacing'] ?? '';
		$unit  = $extras['letter-spacing-unit'] ?? 'px';
		if ( is_numeric( $space ) ) {
			$rule['desktop'] .= 'letter-spacing:' . (float) $space . ( in_array( $unit, array( 'px', 'em', 'rem' ), true ) ? $unit : 'px' ) . ';';
		} elseif ( ! $body ) {
			$rule['desktop'] .= 'letter-spacing:normal;'; // Not set: a plugin's own spacing and capitals do not count.
		}
		if ( ! $body ) {
			$case             = $extras['text-transform'] ?? '';
			$rule['desktop'] .= 'text-transform:' . ( in_array( $case, array( 'uppercase', 'lowercase', 'capitalize' ), true ) ? $case : 'none' ) . ';';
			$weight = (string) astra_get_option( 'font-weight-' . $tag );
			$weight = is_numeric( $weight ) ? $weight : (string) astra_get_option( 'headings-font-weight' );
			if ( is_numeric( $weight ) ) {
				$rule['desktop'] .= 'font-weight:' . (int) $weight . ';';
			}
		}
		foreach ( $rule as $device => $declarations ) {
			$declarations    = $important ? str_replace( ';', ' !important;', $declarations ) : $declarations;
			$css[ $device ] .= $declarations ? $selector . '{' . $declarations . '}' : '';
		}
	}
	$tablet = function_exists( 'astra_get_tablet_breakpoint' ) ? (int) astra_get_tablet_breakpoint() : 921;
	$mobile = function_exists( 'astra_get_mobile_breakpoint' ) ? (int) astra_get_mobile_breakpoint() : 544;
	return $css['desktop']
		. ( $css['tablet'] ? '@media (max-width:' . $tablet . 'px){' . $css['tablet'] . '}' : '' )
		. ( $css['mobile'] ? '@media (max-width:' . $mobile . 'px){' . $css['mobile'] . '}' : '' );
}

/* Blog posts: the shared design's CSS and JS (one file each, every brand), and the style class on <body>. */
add_action(
	'wp_enqueue_scripts',
	static function () {
		if ( ! astra_child_is_blog_view() ) {
			return;
		}
		$dir = get_stylesheet_directory() . '/assets/single-post/';
		$uri = get_stylesheet_directory_uri() . '/assets/single-post/';
		wp_enqueue_style( 'astra-child-single-post', $uri . 'single-post.css', array(), (string) filemtime( $dir . 'single-post.css' ) );
		wp_style_add_data( 'astra-child-single-post', 'path', $dir . 'single-post.css' );
		wp_add_inline_style( 'astra-child-single-post', astra_child_type_css( array( 'body' => '.sp-content' ) ) );
		$radius = astra_child_post_radius_css();
		if ( $radius ) {
			wp_add_inline_style( 'astra-child-single-post', $radius );
		}
		wp_enqueue_script( 'astra-child-single-post', $uri . 'single-post.js', array(), (string) filemtime( $dir . 'single-post.js' ), array( 'in_footer' => true, 'strategy' => 'defer' ) );
	},
	32
);
add_filter(
	'body_class',
	static function ( $classes ) {
		if ( astra_child_is_blog_view() ) {
			$classes[] = 'sp-style-' . astra_child_post_style();
		}
		return $classes;
	}
);
