<?php
/**
 * Blog Archive block (astra-child/blog-archive): the list of blog posts in the blog design of any website, in the
 * theme's colours. The theme's own blog lists (the posts page, category, tag, author and date archives:
 * templates/archive-post.php) are made by the same code, in the design chosen in Customize → Website Brand →
 * Blog archive design.
 *
 *   bar        the categories ("All posts", then the biggest categories) and a search field
 *   featured   the newest post, larger (first page only, not while searching)
 *   side       designs with "Layout: side": the next posts as a list beside the featured post
 *   grid       a card per post: image, category, title, excerpt, author, date, reading time, "Read article"
 *   pages      the page numbers
 *
 * One structure for every design: a design is templates/template-<n>.css (shapes and layout only; every colour is an
 * Astra global colour or a mix), shown as "Template <n>". Its first comment names it and sets its defaults:
 *   Template: <Label>   Brand: <brand slug the design is the default for, or ->
 *   Featured: on|off    Images: on|off    Layout: grid|side
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/** Designs: name => [ label, brand, featured, images, layout ], in number order (Template 1, 2 … 10). */
function astra_child_blog_templates() {
	static $out = null;
	if ( null === $out ) {
		$out = array();
		foreach ( (array) glob( __DIR__ . '/templates/*.css' ) as $file ) {
			$head = (string) file_get_contents( $file, false, null, 0, 400 ); // phpcs:ignore WordPress.WP.AlternativeFunctions
			$get  = static fn( $key, $default ) => preg_match( '/' . $key . ':\s*([^*\n]+?)\s*(?:\*|\n|$)/', $head, $m ) ? trim( $m[1] ) : $default;
			$name = basename( $file, '.css' );

			$out[ $name ] = array(
				'label'    => $get( 'Template', $name ),
				'brand'    => strtolower( $get( 'Brand', '' ) ),
				'featured' => 'off' !== strtolower( $get( 'Featured', 'on' ) ),
				'images'   => 'off' !== strtolower( $get( 'Images', 'on' ) ),
				'layout'   => strtolower( $get( 'Layout', 'grid' ) ),
			);
		}
		uksort( $out, 'strnatcmp' );
	}
	return $out;
}

/** The design named, or the design of a brand ("catalogx": its Brand line), or ''. */
function astra_child_blog_template_find( $name ) {
	$name = strtolower( trim( (string) $name ) );
	if ( '' === $name ) {
		return '';
	}
	$all = astra_child_blog_templates();
	if ( isset( $all[ $name ] ) ) {
		return $name;
	}
	foreach ( $all as $key => $t ) {
		if ( $t['brand'] === $name ) {
			return $key;
		}
	}
	return '';
}

/** Design labels for the editor and the Customizer: name => label. */
function astra_child_blog_template_labels() {
	return array_map( static fn( $t ) => $t['label'], astra_child_blog_templates() );
}

/** The design to use: the chosen one, else the Customizer's, else the active brand's, else the last (the plain one). */
function astra_child_blog_template( $name = '' ) {
	foreach ( array( $name, get_theme_mod( 'astra_child_blog_archive', '' ), astra_child_active_brand() ) as $try ) {
		$found = astra_child_blog_template_find( $try );
		if ( '' !== $found ) {
			return $found;
		}
	}
	$all = array_keys( astra_child_blog_templates() );
	return $all ? (string) end( $all ) : 'template-1';
}

/** Loads the shared styles and one design. */
function astra_child_blog_styles( $template ) {
	$dir = get_stylesheet_directory_uri() . '/blocks/blog-archive/';
	$ver = astra_child_version();
	wp_enqueue_style( 'astra-child-blog-archive', $dir . 'style.css', array(), $ver );
	wp_enqueue_style( 'astra-child-blog-' . $template, $dir . 'templates/' . $template . '.css', array( 'astra-child-blog-archive' ), $ver );
}

/** Settings with their defaults. */
function astra_child_blog_attrs( $a ) {
	$defaults = array();
	foreach ( (array) ( astra_child_block_meta( 'blog-archive' )['attributes'] ?? array() ) as $key => $spec ) {
		$defaults[ $key ] = $spec['default'] ?? null;
	}
	return array_merge( $defaults, array_intersect_key( (array) $a, $defaults ) );
}

/** The search text of the request (?q=). */
function astra_child_blog_search() {
	return isset( $_GET['q'] ) ? trim( sanitize_text_field( wp_unslash( $_GET['q'] ) ) ) : ''; // phpcs:ignore WordPress.Security.NonceVerification
}

/** A placeholder for a post without a featured image: a brand-coloured panel with a page icon. */
function astra_child_blog_placeholder( $n ) {
	return '<span class="aba-ph aba-ph-' . ( $n % 3 + 1 ) . '" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg></span>';
}

/** One post as a card. $kind: featured, side or card. */
function astra_child_blog_card( $kind, $n, $a, $images ) {
	$id    = get_the_ID();
	$url   = get_permalink();
	$cats  = get_the_category();
	$mins  = astra_child_reading_minutes( $id );
	$title = get_the_title();
	$h     = 'featured' === $kind ? 'h2' : 'h3';

	$media = '';
	if ( $images ) {
		$img   = has_post_thumbnail() ? get_the_post_thumbnail( null, 'featured' === $kind ? 'large' : 'medium_large', array( 'loading' => 0 === $n ? 'eager' : 'lazy' ) ) : astra_child_blog_placeholder( $n );
		$media = '<a class="aba-media" href="' . esc_url( $url ) . '" tabindex="-1" aria-hidden="true">' . $img . '</a>';
	}
	$tag  = $cats ? '<a class="aba-tag" href="' . esc_url( get_category_link( $cats[0] ) ) . '">' . esc_html( $cats[0]->name ) . '</a>' : '';
	$text = 'side' !== $kind ? '<p class="aba-excerpt">' . esc_html( wp_trim_words( get_the_excerpt(), 'featured' === $kind ? 34 : 22 ) ) . '</p>' : '';
	$name = (string) get_the_author();
	$who  = '' === $name ? '' : '<span class="aba-who">' . get_avatar( (int) get_the_author_meta( 'ID' ), 28, '', '', array( 'class' => 'aba-avatar' ) ) . '<span class="aba-author">' . esc_html( $name ) . '</span></span>';
	/* translators: %d: minutes */
	$time = '<span class="aba-time">' . esc_html( sprintf( _n( '%d min read', '%d min read', $mins, 'astra-child' ), $mins ) ) . '</span>';
	$meta = '<div class="aba-meta">' . $who . '<time datetime="' . esc_attr( get_the_date( 'c' ) ) . '">' . esc_html( get_the_date() ) . '</time>' . $time . '</div>';
	$more = 'side' !== $kind ? '<a class="aba-more" href="' . esc_url( $url ) . '">' . esc_html( (string) $a['moreLabel'] ) . ' <span aria-hidden="true">→</span></a>' : '';

	return '<article class="aba-card aba-' . $kind . ( $media ? '' : ' aba-noimg' ) . '">' . $media
		. '<div class="aba-body">' . $tag
		. '<' . $h . ' class="aba-title"><a href="' . esc_url( $url ) . '">' . esc_html( $title ) . '</a></' . $h . '>'
		. $text . $meta . $more . '</div>'
		. '<span class="aba-arrow" aria-hidden="true">↗</span></article>';
}

/**
 * The list. $ctx: main (true: the page's own query, an archive), query (WP_Query), current (category id shown),
 * chip (fn( term|null ): url), action (search form URL), base / current_page (page numbers).
 */
function astra_child_blog_render_list( $a, $ctx, $extra_class = '' ) {
	$a        = astra_child_blog_attrs( $a );
	$template = astra_child_blog_template( (string) $a['template'] );
	$design   = astra_child_blog_templates()[ $template ] ?? array( 'featured' => true, 'images' => true, 'layout' => 'grid' );
	$images   = '' === $a['images'] ? $design['images'] : 'show' === $a['images'];
	$featured = '' === $a['featured'] ? $design['featured'] : 'on' === $a['featured'];
	$q        = $ctx['query'];
	$search   = astra_child_blog_search();
	astra_child_blog_styles( $template );

	$class = 'aba aba-tpl-' . $template . ( $images ? '' : ' aba-noimages' ) . ( (int) $a['columns'] > 0 ? ' aba-cols-' . min( 4, (int) $a['columns'] ) : '' ) . ( $a['showExcerpt'] ? '' : ' aba-hide-excerpt' ) . ( $a['showAuthor'] ? '' : ' aba-hide-author' ) . ( $a['showMore'] ? '' : ' aba-hide-more' );
	$out   = '';

	// Bar: categories and search.
	$bar = '';
	if ( $a['showFilter'] ) {
		$cats = get_categories(
			array(
				'orderby'    => 'count',
				'order'      => 'DESC',
				'number'     => 8,
				'hide_empty' => true,
			)
		);
		if ( count( $cats ) > 1 ) {
			$chips = '<a class="aba-chip' . ( $ctx['current'] ? '' : ' is-on' ) . '" href="' . esc_url( $ctx['chip']( null ) ) . '"' . ( $ctx['current'] ? '' : ' aria-current="page"' ) . '>' . esc_html( (string) $a['allLabel'] ) . '</a>';
			foreach ( $cats as $c ) {
				$on     = (int) $c->term_id === (int) $ctx['current'];
				$chips .= '<a class="aba-chip' . ( $on ? ' is-on' : '' ) . '" href="' . esc_url( $ctx['chip']( $c ) ) . '"' . ( $on ? ' aria-current="page"' : '' ) . '>' . esc_html( $c->name ) . '</a>';
			}
			$bar .= '<nav class="aba-chips" aria-label="' . esc_attr__( 'Categories', 'astra-child' ) . '">' . $chips . '</nav>';
		}
	}
	if ( $a['showSearch'] ) {
		$bar .= '<form class="aba-search" role="search" method="get" action="' . esc_url( $ctx['action'] ) . '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="search" name="q" value="' . esc_attr( $search ) . '" placeholder="' . esc_attr__( 'Search articles', 'astra-child' ) . '" aria-label="' . esc_attr__( 'Search articles', 'astra-child' ) . '"></form>';
	}
	if ( $bar ) {
		$out .= '<div class="aba-bar">' . $bar . '</div>';
	}

	if ( ! $q->have_posts() ) {
		$out .= '<p class="aba-empty">' . esc_html( '' !== $search ? __( 'No articles match your search.', 'astra-child' ) : __( 'No posts yet.', 'astra-child' ) ) . '</p>';
		return '<div class="' . esc_attr( trim( $class . ' ' . $extra_class ) ) . '">' . $out . '</div>';
	}

	$first = $featured && 1 === (int) $ctx['current_page'] && '' === $search;
	$side  = $first && 'side' === $design['layout'];
	$lead  = '';
	$list  = '';
	$aside = '';
	$n     = 0;
	while ( $q->have_posts() ) {
		$q->the_post();
		if ( 0 === $n && $first ) {
			$lead = astra_child_blog_card( 'featured', $n, $a, $images );
		} elseif ( $side && $n <= 4 ) {
			$aside .= astra_child_blog_card( 'side', $n, $a, $images );
		} else {
			$list .= astra_child_blog_card( 'card', $n, $a, $images );
		}
		++$n;
	}
	if ( empty( $ctx['main'] ) ) {
		wp_reset_postdata();
	}
	if ( $lead ) {
		$out .= $aside ? '<div class="aba-lead">' . $lead . '<div class="aba-side">' . $aside . '</div></div>' : $lead;
	}
	if ( $list ) {
		$out .= '<div class="aba-grid">' . $list . '</div>';
	}

	if ( $a['pagination'] && $q->max_num_pages > 1 ) {
		$links = paginate_links(
			array(
				'base'      => $ctx['base'],
				'format'    => $ctx['format'] ?? '',
				'current'   => (int) $ctx['current_page'],
				'total'     => (int) $q->max_num_pages,
				'mid_size'  => 1,
				'prev_text' => '← ' . __( 'Newer', 'astra-child' ),
				'next_text' => __( 'Older', 'astra-child' ) . ' →',
				'add_args'  => '' !== $search ? array( 'q' => $search ) : array(),
			)
		);
		$out .= '<nav class="aba-pages" aria-label="' . esc_attr__( 'Pages', 'astra-child' ) . '">' . $links . '</nav>';
	}
	return '<div class="' . esc_attr( trim( $class . ' ' . $extra_class ) ) . '">' . $out . '</div>';
}

/** The block: its own query; categories and pages are read from ?bcat= and ?bpage= on the same page. */
function astra_child_blog_render( $a ) {
	$a    = astra_child_blog_attrs( $a );
	$page = isset( $_GET['bpage'] ) ? max( 1, absint( $_GET['bpage'] ) ) : 1; // phpcs:ignore WordPress.Security.NonceVerification
	$slug = isset( $_GET['bcat'] ) ? sanitize_title( wp_unslash( $_GET['bcat'] ) ) : ''; // phpcs:ignore WordPress.Security.NonceVerification
	$term = '' !== $slug ? get_category_by_slug( $slug ) : null;
	$cat  = $term ? (int) $term->term_id : (int) $a['category'];
	$args = array(
		'post_type'           => 'post',
		'post_status'         => 'publish',
		'posts_per_page'      => max( 1, min( 48, (int) $a['postsPerPage'] ) ),
		'paged'               => $page,
		'ignore_sticky_posts' => true,
	);
	if ( $cat ) {
		$args['cat'] = $cat;
	}
	$search = astra_child_blog_search();
	if ( '' !== $search ) {
		$args['s'] = $search;
	}
	$here = remove_query_arg( array( 'bpage', 'bcat', 'q' ) );
	$html = astra_child_blog_render_list(
		$a,
		array(
			'query'        => new WP_Query( $args ),
			'current'      => $term ? $cat : 0,
			'chip'         => static fn( $t ) => $t ? add_query_arg( 'bcat', $t->slug, $here ) : $here,
			'action'       => $here,
			'base'         => add_query_arg( 'bpage', '%#%', remove_query_arg( 'bpage' ) ),
			'current_page' => $page,
		)
	);
	$wrapper = get_block_wrapper_attributes();
	return '<div ' . $wrapper . '>' . $html . '</div>';
}

/** The first Blog Archive block in a list of blocks (inner blocks too), or null. */
function astra_child_blog_find_block( $blocks ) {
	foreach ( $blocks as $b ) {
		if ( 'astra-child/blog-archive' === $b['blockName'] ) {
			return $b;
		}
		$found = astra_child_blog_find_block( $b['innerBlocks'] );
		if ( $found ) {
			return $found;
		}
	}
	return null;
}

/**
 * The settings of a Blog Archive block placed on the posts page itself (Settings → Reading → Posts page): that page is
 * drawn by templates/archive-post.php, so the block's design, cards in a row, first post big, pictures and "Show"
 * options are used for the list. (Posts per page and category stay the site's reading settings.) Else array().
 */
function astra_child_blog_posts_page_attrs() {
	$page = is_home() ? (int) get_option( 'page_for_posts' ) : 0;
	if ( ! $page ) {
		return array();
	}
	$block = astra_child_blog_find_block( parse_blocks( (string) get_post_field( 'post_content', $page ) ) );
	if ( ! $block ) {
		return array();
	}
	return array_diff_key( (array) $block['attrs'], array_flip( array( 'postsPerPage', 'category' ) ) );
}

/** The theme's blog lists (templates/archive-post.php): the page's own query, in the Customizer's design. */
function astra_child_blog_archive_list() {
	global $wp_query;
	$blog = (int) get_option( 'page_for_posts' ) ? get_permalink( (int) get_option( 'page_for_posts' ) ) : home_url( '/' );
	return astra_child_blog_render_list(
		astra_child_blog_posts_page_attrs() + array(
			'template'   => '',
			'featured'   => (string) get_theme_mod( 'astra_child_blog_featured', '' ),
			'images'     => (string) get_theme_mod( 'astra_child_blog_images', '' ),
			'columns'    => (int) get_theme_mod( 'astra_child_blog_columns', 0 ),
			'showSearch' => (bool) get_theme_mod( 'astra_child_blog_search', true ),
		),
		array(
			'main'         => true,
			'query'        => $wp_query,
			'current'      => is_category() ? (int) get_queried_object_id() : 0,
			'chip'         => static fn( $t ) => $t ? get_category_link( $t ) : $blog,
			'action'       => get_pagenum_link( 1, false ),
			'base'         => str_replace( 999999999, '%#%', esc_url_raw( get_pagenum_link( 999999999, false ) ) ),
			'current_page' => max( 1, (int) get_query_var( 'paged' ) ),
		),
		'aba-archive'
	);
}

/* The theme's blog lists: ?q= searches the posts of the list (the page stays the blog, not the search page). */
add_action(
	'pre_get_posts',
	static function ( $query ) {
		if ( is_admin() || ! $query->is_main_query() || '' === astra_child_blog_search() ) {
			return;
		}
		if ( $query->is_home() || $query->is_category() || $query->is_tag() || $query->is_author() || $query->is_date() ) {
			$query->set( 's', astra_child_blog_search() );
		}
	}
);

/** The designs used by a list of blocks, with synced patterns. */
function astra_child_blog_used( $blocks, $depth = 0 ) {
	$out = array();
	foreach ( $blocks as $b ) {
		if ( 'astra-child/blog-archive' === $b['blockName'] ) {
			$out[] = astra_child_blog_template( $b['attrs']['template'] ?? '' );
		} elseif ( 'core/block' === $b['blockName'] && ! empty( $b['attrs']['ref'] ) && $depth < 3 ) {
			$out = array_merge( $out, astra_child_blog_used( parse_blocks( (string) get_post_field( 'post_content', (int) $b['attrs']['ref'] ) ), $depth + 1 ) );
		}
		$out = array_merge( $out, astra_child_blog_used( $b['innerBlocks'], $depth ) );
	}
	return array_unique( $out );
}

/* On the site: the design in the head (a blog list, or a page with the block). Elsewhere the block loads it itself. */
add_action(
	'wp_enqueue_scripts',
	static function () {
		if ( function_exists( 'astra_child_is_blog_view' ) && astra_child_is_blog_view() && ! is_singular() ) {
			astra_child_blog_styles( astra_child_blog_template( (string) ( astra_child_blog_posts_page_attrs()['template'] ?? '' ) ) );
			return;
		}
		$post = is_singular() ? get_post() : null;
		if ( $post && ( has_block( 'astra-child/blog-archive', $post ) || has_block( 'core/block', $post ) ) ) {
			array_map( 'astra_child_blog_styles', astra_child_blog_used( parse_blocks( $post->post_content ) ) );
		}
	}
);

/* In the editor: every design, so changing the design shows at once. */
add_action(
	'enqueue_block_assets',
	static function () {
		if ( is_admin() ) {
			array_map( 'astra_child_blog_styles', array_keys( astra_child_blog_templates() ) );
		}
	}
);

/* Customize → Website Brand: the design of the theme's blog lists, and their search field. */
add_action(
	'customize_register',
	static function ( $wp_customize ) {
		if ( ! $wp_customize->get_section( 'astra_child_brand_section' ) ) {
			return;
		}
		$choices = array( '' => __( 'Same as the selected website', 'astra-child' ) ) + astra_child_blog_template_labels();
		$wp_customize->add_setting(
			'astra_child_blog_archive',
			array(
				'default'           => '',
				'sanitize_callback' => static fn( $v ) => isset( $choices[ $v ] ) ? (string) $v : '',
				'transport'         => 'refresh',
			)
		);
		$wp_customize->add_control(
			'astra_child_blog_archive',
			array(
				'type'        => 'select',
				'section'     => 'astra_child_brand_section',
				'label'       => __( 'Blog archive design', 'astra-child' ),
				'description' => __( 'The look of the blog page and the category, tag, author and date archives (the Blog Archive block can choose its own). Colours are the theme\'s global colours.', 'astra-child' ),
				'choices'     => $choices,
				'priority'    => 22,
			)
		);
		$wp_customize->add_setting(
			'astra_child_blog_search',
			array(
				'default'           => true,
				'sanitize_callback' => 'wp_validate_boolean',
				'transport'         => 'refresh',
			)
		);
		$wp_customize->add_control(
			'astra_child_blog_search',
			array(
				'type'     => 'checkbox',
				'section'  => 'astra_child_brand_section',
				'label'    => __( 'Search field on the blog archive', 'astra-child' ),
				'priority' => 23,
			)
		);
		$onoff = array(
			'astra_child_blog_featured' => array( __( 'First post big', 'astra-child' ), array( 'on' => __( 'Yes, big', 'astra-child' ), 'off' => __( 'No, same size', 'astra-child' ) ), 24 ),
			'astra_child_blog_images'   => array( __( 'Featured images on the blog archive', 'astra-child' ), array( 'show' => __( 'Show', 'astra-child' ), 'hide' => __( 'Hide', 'astra-child' ) ), 25 ),
		);
		$cols_choices = array( '0' => __( 'Design default', 'astra-child' ), '1' => '1', '2' => '2', '3' => '3', '4' => '4' );
		$wp_customize->add_setting( 'astra_child_blog_columns', array( 'default' => 0, 'sanitize_callback' => static fn( $v ) => isset( $cols_choices[ (string) $v ] ) ? (int) $v : 0, 'transport' => 'refresh' ) );
		$wp_customize->add_control( 'astra_child_blog_columns', array( 'type' => 'select', 'section' => 'astra_child_brand_section', 'label' => __( 'Cards in a row (blog archive)', 'astra-child' ), 'choices' => $cols_choices, 'priority' => 26 ) );
		foreach ( $onoff as $id => $def ) {
			$opts = array( '' => __( 'Design default', 'astra-child' ) ) + $def[1];
			$wp_customize->add_setting(
				$id,
				array(
					'default'           => '',
					'sanitize_callback' => static fn( $v ) => isset( $opts[ $v ] ) ? (string) $v : '',
					'transport'         => 'refresh',
				)
			);
			$wp_customize->add_control(
				$id,
				array(
					'type'     => 'select',
					'section'  => 'astra_child_brand_section',
					'label'    => $def[0],
					'choices'  => $opts,
					'priority' => $def[2],
				)
			);
		}
	},
	20
);
