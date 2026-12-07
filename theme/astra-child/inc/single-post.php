<?php
/**
 * Data for the single-post templates (templates/single-post.php and a brand's brands/<slug>/single-post.php): the
 * post's content with an id on every <h2> and the table of contents made from them, the reading time, related posts
 * and the "<Brand>: Blog post end" pattern. Shared by every brand's post design, so it exists once.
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

/** Share links of the current post: [ url, label, sprite icon ]. */
function astra_child_share_links() {
	$url   = rawurlencode( get_permalink() );
	$title = rawurlencode( get_the_title() );
	return array(
		array( 'https://twitter.com/intent/tweet?url=' . $url . '&text=' . $title, __( 'Share on X', 'astra-child' ), 'xlogo' ),
		array( 'https://www.facebook.com/sharer/sharer.php?u=' . $url, __( 'Share on Facebook', 'astra-child' ), 'fb' ),
		array( 'mailto:?subject=' . $title . '&body=' . $url, __( 'Share by email', 'astra-child' ), 'mail' ),
	);
}
