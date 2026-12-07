<?php
/**
 * Every list of blog posts of every brand (the posts page, category, tag, author and date archives): ONE structure,
 * styled by assets/single-post/single-post.css (colours and fonts from the brand), like the blog posts
 * (templates/single-post.php).
 *
 *   hero    the archive's title, centred, its description and the categories to switch to
 *   grid    a card per post: featured image, category, title, excerpt, author, date, reading time
 *   pages   the page numbers
 *   end     the synced pattern "<Brand>: Blog post end", when the brand has one
 *
 * Used by Astra_Child_Brand::single_template() when astra_child_is_blog_view() is true and it is not a single post.
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

get_header();

list( $astra_child_title, $astra_child_desc ) = astra_child_archive_heading();
$astra_child_current = is_category() ? (int) get_queried_object_id() : 0;
$astra_child_blog    = (int) get_option( 'page_for_posts' ) ? get_permalink( (int) get_option( 'page_for_posts' ) ) : '';
$astra_child_cats    = get_categories(
	array(
		'orderby'    => 'count',
		'order'      => 'DESC',
		'number'     => 8,
		'hide_empty' => true,
	)
);
?>
<div id="primary" class="content-area primary"><main id="main" class="site-main sp sp-archive">
	<header class="sp-hero"><div class="sp-container">
		<h1 class="sp-title"><?php echo esc_html( $astra_child_title ); ?></h1>
		<?php if ( '' !== trim( (string) $astra_child_desc ) ) : ?>
			<p class="sp-lead"><?php echo esc_html( $astra_child_desc ); ?></p>
		<?php endif; ?>
		<?php if ( count( $astra_child_cats ) > 1 ) : ?>
			<nav class="sp-chips" aria-label="<?php esc_attr_e( 'Categories', 'astra-child' ); ?>">
				<?php if ( $astra_child_blog ) : ?>
					<a href="<?php echo esc_url( $astra_child_blog ); ?>"<?php echo is_home() ? ' aria-current="page"' : ''; ?>><?php esc_html_e( 'All', 'astra-child' ); ?></a>
				<?php endif; ?>
				<?php foreach ( $astra_child_cats as $astra_child_c ) : ?>
					<a href="<?php echo esc_url( get_category_link( $astra_child_c ) ); ?>"<?php echo $astra_child_current === (int) $astra_child_c->term_id ? ' aria-current="page"' : ''; ?>><?php echo esc_html( $astra_child_c->name ); ?></a>
				<?php endforeach; ?>
			</nav>
		<?php endif; ?>
	</div></header>

	<section class="sp-list"><div class="sp-container">
		<?php if ( have_posts() ) : ?>
			<div class="sp-cards">
				<?php
				while ( have_posts() ) :
					the_post();
					$astra_child_pc = get_the_category();
					$astra_child_pm = astra_child_reading_minutes( get_the_ID() );
					?>
					<article id="post-<?php the_ID(); ?>" class="sp-card">
						<a class="sp-card-img" href="<?php the_permalink(); ?>" tabindex="-1" aria-hidden="true"><?php the_post_thumbnail( 'medium_large', array( 'loading' => 'lazy' ) ); ?></a>
						<div class="sp-card-body">
							<?php if ( $astra_child_pc ) : ?>
								<a class="sp-cat" href="<?php echo esc_url( get_category_link( $astra_child_pc[0] ) ); ?>"><?php echo esc_html( $astra_child_pc[0]->name ); ?></a>
							<?php endif; ?>
							<h2 class="sp-card-title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
							<p class="sp-card-text"><?php echo esc_html( wp_trim_words( get_the_excerpt(), 22 ) ); ?></p>
							<small class="sp-card-meta">
								<?php echo get_avatar( get_the_author_meta( 'ID' ), 28, '', '', array( 'class' => 'sp-avatar' ) ); ?>
								<span><?php the_author(); ?> · <?php echo esc_html( get_the_date() ); ?> · <?php echo esc_html( sprintf( /* translators: %d: minutes */ _n( '%d min read', '%d min read', $astra_child_pm, 'astra-child' ), $astra_child_pm ) ); ?></span>
							</small>
						</div>
					</article>
				<?php endwhile; ?>
			</div>
			<?php
			the_posts_pagination(
				array(
					'class'     => 'sp-pages',
					'mid_size'  => 1,
					'prev_text' => '&larr; ' . __( 'Newer', 'astra-child' ),
					'next_text' => __( 'Older', 'astra-child' ) . ' &rarr;',
				)
			);
			?>
		<?php else : ?>
			<p class="sp-empty"><?php esc_html_e( 'No posts yet.', 'astra-child' ); ?></p>
		<?php endif; ?>
	</div></section>

	<?php
	// The end of every blog page: the synced pattern "<Brand>: Blog post end".
	echo astra_child_post_end(); // phpcs:ignore WordPress.Security.EscapeOutput -- block markup.
	?>
</main></div>
<?php
get_footer();
