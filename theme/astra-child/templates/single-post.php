<?php
/**
 * A blog post in the brand's single-post design (site.config.ts theme.singlePost, css/single.css, js/single.js):
 * hero (breadcrumb, category, date, reading time, title, excerpt, author, share links), the article with a table of
 * contents built from its <h2> headings, and three related posts. The post's body is what the editor holds (Kadence
 * code from theme/kadence-code/<site>/posts/). Used by Astra_Child_Brand::single_template().
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>
<div id="primary" class="content-area primary"><main id="main" class="site-main">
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

	$astra_child_share = static function () {
		foreach ( astra_child_share_links() as $l ) {
			echo '<a href="' . esc_url( $l[0] ) . '" target="_blank" rel="noopener" aria-label="' . esc_attr( $l[1] ) . '">' . astra_child_sprite_icon( $l[2] ) . '</a>'; // phpcs:ignore WordPress.Security.EscapeOutput -- sprite icon markup.
		}
	};
	?>
	<section class="bp-hero"><div class="wrap">
		<div class="bp-head">
			<nav class="bp-crumb" aria-label="<?php esc_attr_e( 'Breadcrumb', 'astra-child' ); ?>">
				<a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'astra-child' ); ?></a><i aria-hidden="true">/</i>
				<a href="<?php echo esc_url( $astra_child_blog ); ?>"><?php esc_html_e( 'Blog', 'astra-child' ); ?></a>
				<?php if ( $astra_child_cat ) : ?>
					<i aria-hidden="true">/</i><span><?php echo esc_html( $astra_child_cat->name ); ?></span>
				<?php endif; ?>
			</nav>
			<div class="bp-info">
				<?php if ( $astra_child_cat ) : ?>
					<a class="bp-cat" href="<?php echo esc_url( get_category_link( $astra_child_cat ) ); ?>"><?php echo esc_html( $astra_child_cat->name ); ?></a>
				<?php endif; ?>
				<span><?php echo astra_child_sprite_icon( 'cal' ); // phpcs:ignore WordPress.Security.EscapeOutput ?> <?php echo esc_html( get_the_date() ); ?></span>
				<span><?php echo astra_child_sprite_icon( 'clock' ); // phpcs:ignore WordPress.Security.EscapeOutput ?> <?php echo esc_html( sprintf( /* translators: %d: minutes */ _n( '%d min read', '%d min read', $astra_child_minutes, 'astra-child' ), $astra_child_minutes ) ); ?></span>
			</div>
			<h1><?php the_title(); ?></h1>
			<?php if ( has_excerpt() ) : ?>
				<p class="bp-dek"><?php echo esc_html( get_the_excerpt() ); ?></p>
			<?php endif; ?>
			<div class="bp-meta">
				<div class="bp-who"><span class="av"><?php echo esc_html( mb_strtoupper( mb_substr( $astra_child_author, 0, 1 ) ) ); ?></span><div><b><?php echo esc_html( $astra_child_author ); ?></b>
					<?php if ( get_the_author_meta( 'description' ) ) : ?>
						<span><?php echo esc_html( wp_trim_words( get_the_author_meta( 'description' ), 8 ) ); ?></span>
					<?php endif; ?>
				</div></div>
				<div class="bp-share" aria-label="<?php esc_attr_e( 'Share this article', 'astra-child' ); ?>"><small><?php esc_html_e( 'Share', 'astra-child' ); ?></small> <?php $astra_child_share(); ?></div>
			</div>
		</div>
	</div></section>

	<section class="sec white"><div class="wrap"><div class="bp-layout">
		<aside class="bp-side" aria-label="<?php esc_attr_e( 'Table of contents', 'astra-child' ); ?>">
			<div class="bp-progress"><i id="bpProgress"></i></div>
			<div class="bp-toc">
				<b><?php esc_html_e( 'On this page', 'astra-child' ); ?></b>
				<?php if ( $astra_child_toc ) : ?>
					<ol>
						<?php foreach ( $astra_child_toc as $item ) : ?>
							<li><a href="#<?php echo esc_attr( $item[0] ); ?>"><?php echo esc_html( $item[1] ); ?></a></li>
						<?php endforeach; ?>
					</ol>
				<?php endif; ?>
				<div class="bp-toc-share" aria-label="<?php esc_attr_e( 'Share this article', 'astra-child' ); ?>"><?php $astra_child_share(); ?></div>
			</div>
		</aside>
		<div class="bp-wrap" style="max-width:none">
			<div class="bp-prose"><?php echo $astra_child_content; // phpcs:ignore WordPress.Security.EscapeOutput -- the post content, filtered by the_content. ?></div>
		</div>
	</div></div></section>

	<?php
	$astra_child_related = astra_child_related_posts( $astra_child_post_id );
	if ( $astra_child_related->have_posts() ) :
		?>
		<section class="sec bp-related"><div class="wrap">
			<h3><?php esc_html_e( 'Keep reading', 'astra-child' ); ?></h3>
			<div class="bl-grid">
				<?php
				while ( $astra_child_related->have_posts() ) :
					$astra_child_related->the_post();
					$astra_child_rc  = get_the_category();
					$astra_child_rm  = astra_child_reading_minutes( get_the_ID() );
					?>
					<a class="bl-card" href="<?php the_permalink(); ?>">
						<div class="bl-art"><?php the_post_thumbnail( 'medium_large', array( 'loading' => 'lazy' ) ); ?></div>
						<div class="bl-b">
							<?php if ( $astra_child_rc ) : ?>
								<span class="tag"><?php echo esc_html( $astra_child_rc[0]->name ); ?></span>
							<?php endif; ?>
							<h3><?php the_title(); ?></h3>
							<p><?php echo esc_html( wp_trim_words( get_the_excerpt(), 18 ) ); ?></p>
							<div class="by"><span><?php echo esc_html( get_the_date() ); ?></span><span><?php echo esc_html( sprintf( /* translators: %d: minutes */ _n( '%d min read', '%d min read', $astra_child_rm, 'astra-child' ), $astra_child_rm ) ); ?></span></div>
						</div>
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
