<?php
/**
 * Docs: BetterDocs pages in the MultiVendorX design. Everything for docs is in this folder.
 * BetterDocs keeps its own posts, categories and settings; only the page layout is ours.
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

/** Is this a BetterDocs page we draw? */
function mvxt_is_docs_page() {
	if ( ! post_type_exists( 'docs' ) ) {
		return false;
	}
	return is_singular( 'docs' ) || is_post_type_archive( 'docs' ) || ( taxonomy_exists( 'doc_category' ) && is_tax( 'doc_category' ) );
}

/** The docs home URL. */
function mvxt_docs_url() {
	$url = get_post_type_archive_link( 'docs' );
	return $url ? $url : home_url( '/docs/' );
}

/**
 * Docs categories with their docs, in the BetterDocs order.
 *
 * @return array[] Each: term (WP_Term), docs (WP_Post[]).
 */
function mvxt_docs_tree() {
	static $tree = null;
	if ( null !== $tree ) {
		return $tree;
	}
	$tree = array();
	if ( ! taxonomy_exists( 'doc_category' ) ) {
		return $tree;
	}
	$terms = get_terms(
		array(
			'taxonomy'   => 'doc_category',
			'hide_empty' => true,
			'parent'     => 0,
			'meta_key'   => 'doc_category_order', // phpcs:ignore -- BetterDocs' own category order
			'orderby'    => 'meta_value_num',
			'order'      => 'ASC',
		)
	);
	if ( is_wp_error( $terms ) || ! $terms ) {
		$terms = get_terms( array( 'taxonomy' => 'doc_category', 'hide_empty' => true, 'parent' => 0 ) );
	}
	if ( is_wp_error( $terms ) ) {
		return $tree;
	}
	foreach ( $terms as $term ) {
		$docs = get_posts(
			array(
				'post_type'      => 'docs',
				'posts_per_page' => 200,
				'orderby'        => array( 'menu_order' => 'ASC', 'title' => 'ASC' ),
				'tax_query'      => array( array( 'taxonomy' => 'doc_category', 'terms' => $term->term_id, 'include_children' => true ) ), // phpcs:ignore
			)
		);
		$tree[] = array( 'term' => $term, 'docs' => $docs );
	}
	return $tree;
}

/** The left docs menu (used on the single doc). */
function mvxt_docs_nav( $current_id = 0, $current_term = 0 ) {
	$tree = mvxt_docs_tree();
	if ( ! $tree ) {
		return;
	}
	echo '<nav class="dc-nav" aria-label="' . esc_attr__( 'Documentation', 'multivendorx-child' ) . '">';
	mvxt_docs_search( 'sm' );
	foreach ( $tree as $node ) {
		$open = (int) $node['term']->term_id === (int) $current_term;
		if ( ! $open && $current_id ) {
			foreach ( $node['docs'] as $d ) {
				if ( (int) $d->ID === (int) $current_id ) {
					$open = true;
				}
			}
		}
		echo '<details class="dc-cat"' . ( $open ? ' open' : '' ) . '><summary><span class="dc-ic">' . mvxt_icon( 'book' ) . '</span><b>' . esc_html( $node['term']->name ) . '</b><span class="dc-n">' . count( $node['docs'] ) . '</span>' . mvxt_icon( 'chev' ) . '</summary><ul>'; // phpcs:ignore
		foreach ( $node['docs'] as $d ) {
			$on = (int) $d->ID === (int) $current_id;
			echo '<li><a href="' . esc_url( get_permalink( $d ) ) . '"' . ( $on ? ' class="on" aria-current="page"' : '' ) . '>' . esc_html( get_the_title( $d ) ) . '</a></li>';
		}
		echo '</ul></details>';
	}
	echo '</nav>';
}

/** Search box that searches the docs only. */
function mvxt_docs_search( $size = '' ) {
	?>
	<form class="dc-search<?php echo $size ? ' ' . esc_attr( $size ) : ''; ?>" role="search" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>">
		<?php echo mvxt_icon( 'search' ); // phpcs:ignore ?>
		<input type="search" name="s" placeholder="<?php esc_attr_e( 'Search the docs…', 'multivendorx-child' ); ?>" value="<?php echo esc_attr( get_search_query() ); ?>" aria-label="<?php esc_attr_e( 'Search the docs', 'multivendorx-child' ); ?>">
		<input type="hidden" name="post_type" value="docs">
		<?php if ( 'lg' === $size ) : ?><button type="submit" class="btn btn-primary btn-sm"><?php esc_html_e( 'Search', 'multivendorx-child' ); ?></button><?php endif; ?>
	</form>
	<?php
}

/**
 * Give H2/H3 an id, drop BetterDocs' "#" copy links, and collect an "On this page" list.
 *
 * @return array [ content, toc[] ] with toc rows [ id, text, level ].
 */
function mvxt_docs_prepare( $content ) {
	$toc     = array();
	$content = preg_replace( '/<a[^>]*class="[^"]*b[ae]tterdocs-anchor[^"]*"[^>]*>.*?<\/a>/is', '', $content );
	$content = preg_replace_callback(
		'/<h([23])([^>]*)>(.*?)<\/h\1>/is',
		function ( $m ) use ( &$toc ) {
			$text = trim( wp_strip_all_tags( $m[3] ) );
			if ( '' === $text ) {
				return $m[0];
			}
			if ( preg_match( '/\sid="([^"]+)"/', $m[2], $x ) ) {
				$id = $x[1];
			} else {
				$id    = sanitize_title( $text ) . '-' . count( $toc );
				$m[2] .= ' id="' . esc_attr( $id ) . '"';
			}
			$toc[] = array( $id, $text, (int) $m[1] );
			return '<h' . $m[1] . $m[2] . '>' . $m[3] . '</h' . $m[1] . '>';
		},
		$content
	);
	return array( $content, $toc );
}

/* Use our templates, after BetterDocs has picked its own. */
add_filter(
	'template_include',
	function ( $template ) {
		return mvxt_is_docs_page() ? MVXT_DIR . '/docs/templates/' . ( is_singular( 'docs' ) ? 'single' : 'archive' ) . '.php' : $template;
	},
	10000
);

add_action(
	'wp_enqueue_scripts',
	function () {
		if ( mvxt_is_docs_page() ) {
			wp_enqueue_style( 'mvxt-docs', MVXT_URI . '/docs/css/docs.css', array(), mvxt_ver( 'docs/css/docs.css' ) );
		}
	},
	30
);
