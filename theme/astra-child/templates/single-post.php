<?php
/**
 * Every blog post of every brand: ONE structure, styled by ONE file (assets/single-post/single-post.css, colours from
 * the brand's Astra global colours), in the style chosen in Customize → Website Brand → Blog post style
 * (sp-style-<style> on <body>: sidebar, centered, magazine).
 *
 *   hero      breadcrumb, category, date, reading time, title, excerpt, author, share links
 *   cover     the featured image, when the post has one
 *   body      table of contents (made from the post's <h2> headings, the FAQ heading included) + the article
 *   related   three related posts
 *   end       the synced pattern "<Brand>: Blog post end", when the brand has one
 *
 * The article is what the editor holds: the Kadence code from theme/kadence-code/<site>/posts/ (tools/cli.ts post),
 * ending with the FAQ section (the VuloPilot FAQ block). Used by Astra_Child_Brand::single_template().
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>
<div id="primary" class="content-area primary"><main id="main" class="site-main sp">
<?php
while ( have_posts() ) :
	the_post();

	$astra_child_post_id = get_the_ID();
	$astra_child_cats    = get_the_category();
	$astra_child_cat     = $astra_child_cats ? $astra_child_cats[0] : null;
	$astra_child_blog    = (int) get_option( 'page_for_posts' ) ? get_permalink( (int) get_option( 'page_for_posts' ) ) : home_url( '/blog/' );
	$astra_child_minutes = astra_child_reading_minutes();
	$astra_child_author  = get_the_author();
	list( $astra_child_content, $astra_child_toc ) = astra_child_post_content_toc();
	/* translators: %d: minutes */
	$astra_child_read = sprintf( _n( '%d min read', '%d min read', $astra_child_minutes, 'astra-child' ), $astra_child_minutes );

	$astra_child_share = static function () {
		foreach ( astra_child_share_links() as $l ) {
			echo '<a href="' . esc_url( $l[0] ) . '" target="_blank" rel="noopener" aria-label="' . esc_attr( $l[1] ) . '">' . astra_child_post_icon( $l[2] ) . '</a>'; // phpcs:ignore WordPress.Security.EscapeOutput -- fixed SVG.
		}
	};
	?>
	<header class="sp-hero"><div class="sp-container">
		<nav class="sp-crumb" aria-label="<?php esc_attr_e( 'Breadcrumb', 'astra-child' ); ?>">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'astra-child' ); ?></a><span aria-hidden="true">/</span>
			<a href="<?php echo esc_url( $astra_child_blog ); ?>"><?php esc_html_e( 'Blog', 'astra-child' ); ?></a>
			<?php if ( $astra_child_cat ) : ?>
				<span aria-hidden="true">/</span><a href="<?php echo esc_url( get_category_link( $astra_child_cat ) ); ?>"><?php echo esc_html( $astra_child_cat->name ); ?></a>
			<?php endif; ?>
		</nav>
		<div class="sp-info">
			<?php if ( $astra_child_cat ) : ?>
				<a class="sp-cat" href="<?php echo esc_url( get_category_link( $astra_child_cat ) ); ?>"><?php echo esc_html( $astra_child_cat->name ); ?></a>
			<?php endif; ?>
			<span><?php echo astra_child_post_icon( 'calendar' ); // phpcs:ignore WordPress.Security.EscapeOutput ?><time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date() ); ?></time></span>
			<span><?php echo astra_child_post_icon( 'clock' ); // phpcs:ignore WordPress.Security.EscapeOutput ?><?php echo esc_html( $astra_child_read ); ?></span>
		</div>
		<h1 class="sp-title"><?php the_title(); ?></h1>
		<?php if ( has_excerpt() ) : ?>
			<p class="sp-excerpt"><?php echo esc_html( get_the_excerpt() ); ?></p>
		<?php endif; ?>
		<div class="sp-byline">
			<div class="sp-author">
				<?php echo get_avatar( get_the_author_meta( 'ID' ), 44, '', '', array( 'class' => 'sp-avatar' ) ); ?>
				<div><b><?php echo esc_html( $astra_child_author ); ?></b>
					<?php if ( get_the_author_meta( 'description' ) ) : ?>
						<span><?php echo esc_html( wp_trim_words( get_the_author_meta( 'description' ), 8 ) ); ?></span>
					<?php endif; ?>
				</div>
			</div>
			<div class="sp-share" aria-label="<?php esc_attr_e( 'Share this article', 'astra-child' ); ?>"><small><?php esc_html_e( 'Share', 'astra-child' ); ?></small><?php $astra_child_share(); ?></div>
		</div>
	</div></header>

	<?php if ( has_post_thumbnail() ) : ?>
		<figure class="sp-cover sp-container"><?php the_post_thumbnail( 'large', array( 'fetchpriority' => 'high' ) ); ?></figure>
	<?php endif; ?>

	<div class="sp-body sp-container">
		<?php if ( $astra_child_toc ) : ?>
			<aside class="sp-toc">
				<div class="sp-progress" aria-hidden="true"><i></i></div>
				<details class="sp-toc-box" open>
					<summary><?php esc_html_e( 'Table of contents', 'astra-child' ); ?></summary>
					<nav aria-label="<?php esc_attr_e( 'Table of contents', 'astra-child' ); ?>"><ol>
						<?php foreach ( $astra_child_toc as $astra_child_item ) : ?>
							<li><a href="#<?php echo esc_attr( $astra_child_item[0] ); ?>"><?php echo esc_html( $astra_child_item[1] ); ?></a></li>
						<?php endforeach; ?>
					</ol></nav>
				</details>
			</aside>
		<?php endif; ?>
		<article id="post-<?php the_ID(); ?>" <?php post_class( 'sp-content entry-content' ); ?>>
			<?php echo $astra_child_content; // phpcs:ignore WordPress.Security.EscapeOutput -- the post content, filtered by the_content. ?>
			<div class="sp-share sp-share-end" aria-label="<?php esc_attr_e( 'Share this article', 'astra-child' ); ?>"><small><?php esc_html_e( 'Share this article', 'astra-child' ); ?></small><?php $astra_child_share(); ?></div>
		</article>
	</div>

	<?php
	$astra_child_related = astra_child_related_posts( $astra_child_post_id );
	if ( $astra_child_related->have_posts() ) :
		?>
		<section class="sp-related"><div class="sp-container">
			<h2><?php esc_html_e( 'Keep reading', 'astra-child' ); ?></h2>
			<div class="sp-cards">
				<?php
				while ( $astra_child_related->have_posts() ) :
					$astra_child_related->the_post();
					$astra_child_rc = get_the_category();
					$astra_child_rm = astra_child_reading_minutes( get_the_ID() );
					?>
					<a class="sp-card" href="<?php the_permalink(); ?>">
						<span class="sp-card-img"><?php the_post_thumbnail( 'medium_large', array( 'loading' => 'lazy' ) ); ?></span>
						<span class="sp-card-body">
							<?php if ( $astra_child_rc ) : ?>
								<span class="sp-cat"><?php echo esc_html( $astra_child_rc[0]->name ); ?></span>
							<?php endif; ?>
							<b><?php the_title(); ?></b>
							<span class="sp-card-text"><?php echo esc_html( wp_trim_words( get_the_excerpt(), 18 ) ); ?></span>
							<small><?php echo esc_html( get_the_date() ); ?> · <?php echo esc_html( sprintf( /* translators: %d: minutes */ _n( '%d min read', '%d min read', $astra_child_rm, 'astra-child' ), $astra_child_rm ) ); ?></small>
						</span>
					</a>
				<?php endwhile; ?>
			</div>
		</div></section>
		<?php
		wp_reset_postdata();
	endif;

	// The end of every post: the synced pattern "<Brand>: Blog post end".
	echo astra_child_post_end(); // phpcs:ignore WordPress.Security.EscapeOutput -- block markup.

endwhile;
?>
</main></div>
<?php
get_footer();
