<?php
/**
 * A docs category page (/docs-category/…/), the same for every brand: the hero of a doc page (Home / Docs, the category's
 * name, how many docs it has), then "All docs" on the left and one card per doc. betterdocs.php shows it in place of
 * BetterDocs' own two layouts. The docs, their order, the pages and the sidebar are BetterDocs' (its settings count).
 * The look: betterdocs.css, section 14.
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

$astra_child_cat   = get_queried_object();
$astra_child_paged = (bool) betterdocs()->settings->get( 'archive_enable_pagination' );
$astra_child_page  = max( 1, (int) get_query_var( 'paged' ) );
$astra_child_docs  = new WP_Query(
	betterdocs()->query->docs_query_args(
		array(
			'term_id'        => $astra_child_cat->term_id,
			'term_slug'      => $astra_child_cat->slug,
			'posts_per_page' => $astra_child_paged ? 10 : -1,
			'paged'          => $astra_child_paged ? $astra_child_page : 1,
			'orderby'        => betterdocs()->settings->get( 'alphabetically_order_post', 'betterdocs_order' ),
			'order'          => betterdocs()->settings->get( 'docs_order', 'ASC' ),
		)
	)
);
$astra_child_subs  = get_terms(
	array(
		'taxonomy'   => 'doc_category',
		'parent'     => $astra_child_cat->term_id,
		'hide_empty' => true,
	)
);
$astra_child_subs  = is_wp_error( $astra_child_subs ) ? array() : $astra_child_subs;
/* translators: %d: number of docs */
$astra_child_count = static fn( $n ) => sprintf( _n( '%d doc', '%d docs', $n, 'astra-child' ), $n );

get_header();
?>
<div class="betterdocs-wrapper betterdocs-taxonomy-wrapper betterdocs-category-archive-wrapper betterdocs-wraper bd-cat">
	<header class="bd-cat-hero">
		<nav class="bd-cat-crumb" aria-label="<?php esc_attr_e( 'Breadcrumb', 'astra-child' ); ?>">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'astra-child' ); ?></a>
			<?php if ( astra_child_docs_home() ) : ?>
				<a href="<?php echo esc_url( astra_child_docs_home() ); ?>"><?php esc_html_e( 'Docs', 'astra-child' ); ?></a>
			<?php endif; ?>
			<?php foreach ( array_reverse( get_ancestors( $astra_child_cat->term_id, 'doc_category', 'taxonomy' ) ) as $astra_child_id ) : ?>
				<a href="<?php echo esc_url( get_term_link( $astra_child_id, 'doc_category' ) ); ?>"><?php echo esc_html( get_term( $astra_child_id, 'doc_category' )->name ); ?></a>
			<?php endforeach; ?>
		</nav>
		<h1 class="bd-cat-title"><?php echo esc_html( $astra_child_cat->name ); ?></h1>
		<?php if ( '' !== trim( $astra_child_cat->description ) ) : ?>
			<div class="bd-cat-text"><?php echo wp_kses_post( wpautop( $astra_child_cat->description ) ); ?></div>
		<?php endif; ?>
		<p class="bd-cat-count"><?php echo esc_html( $astra_child_count( (int) $astra_child_docs->found_posts ) ); ?></p>
	</header>
	<div class="betterdocs-content-wrapper betterdocs-display-flex">
		<?php betterdocs()->template_helper->sidebar( 'layout-1', 'template', array( 'shortcode_attr' => array( 'nested_subcategory' => betterdocs()->settings->get( 'archive_nested_subcategory' ) ) ) ); ?>
		<div id="main" class="betterdocs-content-area">
			<div class="betterdocs-content-inner-area">
				<?php
				betterdocs()->views->get(
					'templates/parts/mobile-nav',
					array(
						'mobile_sidebar' => true,
						'mobile_toc'     => false,
					)
				);
				?>
				<ul class="bd-cat-list">
					<?php foreach ( $astra_child_subs as $astra_child_sub ) : ?>
						<li>
							<a class="bd-cat-doc" href="<?php echo esc_url( get_term_link( $astra_child_sub ) ); ?>">
								<h2><?php echo esc_html( $astra_child_sub->name ); ?></h2>
								<small><span><?php echo esc_html( $astra_child_count( (int) $astra_child_sub->count ) ); ?></span></small>
							</a>
						</li>
					<?php endforeach; ?>
					<?php
					foreach ( $astra_child_docs->posts as $astra_child_doc ) :
						$astra_child_text    = astra_child_doc_summary( $astra_child_doc->ID, 26 );
						$astra_child_minutes = astra_child_doc_minutes( $astra_child_doc->ID );
						?>
						<li>
							<a class="bd-cat-doc" href="<?php echo esc_url( get_permalink( $astra_child_doc ) ); ?>">
								<h2><?php echo esc_html( wp_strip_all_tags( get_the_title( $astra_child_doc ) ) ); ?></h2>
								<?php if ( '' !== $astra_child_text ) : ?>
									<p><?php echo esc_html( $astra_child_text ); ?></p>
								<?php endif; ?>
								<small>
									<?php
									/* translators: %s: date */
									echo '<span>' . esc_html( sprintf( __( 'Updated on %s', 'astra-child' ), get_the_modified_date( '', $astra_child_doc ) ) ) . '</span>';
									/* translators: %d: minutes */
									echo '<span>' . esc_html( sprintf( _n( '%d min read', '%d min read', $astra_child_minutes, 'astra-child' ), $astra_child_minutes ) ) . '</span>';
									?>
								</small>
							</a>
						</li>
					<?php endforeach; ?>
				</ul>
				<?php
				if ( $astra_child_paged ) {
					betterdocs()->views->get(
						'template-parts/pagination',
						array(
							'total_pages'  => (int) $astra_child_docs->max_num_pages,
							'link'         => get_term_link( $astra_child_cat ),
							'current_page' => $astra_child_page,
							'template'     => 'doc_category',
						)
					);
				}
				?>
			</div>
		</div>
	</div>
</div>
<?php
get_footer();
