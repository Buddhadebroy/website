<?php
/**
 * VuloForm: a blog post in the website's post design (website/vuloform/how-to-*.html; its CSS and JS are the brand's
 * css/single.css and js/single.js): table of contents on the left, the article (breadcrumb, title, author, date,
 * reading time, a table of contents for phones, the post's content) on the right, then "Keep reading" and the
 * "VuloForm: Blog post end" pattern. The data comes from inc/single-post.php (shared with every brand's design).
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

get_header();

while ( have_posts() ) :
	the_post();
	$astra_child_post_id = get_the_ID();
	$astra_child_cats    = get_the_category();
	$astra_child_cat     = $astra_child_cats ? $astra_child_cats[0] : null;
	$astra_child_blog    = (int) get_option( 'page_for_posts' ) ? get_permalink( (int) get_option( 'page_for_posts' ) ) : home_url( '/blog/' );
	$astra_child_minutes = astra_child_reading_minutes();
	list( $astra_child_content, $astra_child_toc ) = astra_child_post_content_toc();

	$astra_child_toc_list = static function () use ( $astra_child_toc ) {
		echo '<ol class="vf-toc space-y-1 border-l border-line">';
		foreach ( $astra_child_toc as $item ) {
			echo '<li><a href="#' . esc_attr( $item[0] ) . '" class="vf-toc-link -ml-px block border-l-2 border-transparent py-1.5 pr-2 pl-4 text-sm leading-snug text-ink-soft transition-colors hover:text-ink">' . esc_html( $item[1] ) . '</a></li>';
		}
		echo '</ol>';
	};
	?>
	<main id="vf-main" class="vf-template-main">
		<div class="vf-scope vf-page pt-28 sm:pt-36">
			<div class="mx-auto max-w-6xl gap-12 px-4 sm:px-6 lg:grid lg:grid-cols-[14rem_minmax(0,1fr)]">
				<div class="hidden lg:col-start-1 lg:row-start-1 lg:block lg:pt-1">
					<?php if ( $astra_child_toc ) : ?>
						<nav aria-label="<?php esc_attr_e( 'Table of contents', 'astra-child' ); ?>" class="vf-toc-nav sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto" data-lenis-prevent>
							<p class="mb-3 text-xs font-bold tracking-wide text-ink-soft uppercase"><?php esc_html_e( 'On this page', 'astra-child' ); ?></p>
							<?php $astra_child_toc_list(); ?>
						</nav>
					<?php endif; ?>
				</div>
				<article class="min-w-0 lg:col-start-2 lg:row-start-1">
					<nav aria-label="<?php esc_attr_e( 'Breadcrumb', 'astra-child' ); ?>" class="text-sm text-ink-soft"><a href="<?php echo esc_url( $astra_child_blog ); ?>" class="text-ink-soft hover:text-ink"><?php esc_html_e( 'Blog', 'astra-child' ); ?></a><?php if ( $astra_child_cat ) : ?> <span aria-hidden="true">/</span> <?php echo esc_html( $astra_child_cat->name ); ?><?php endif; ?></nav>
					<h1 class="mt-5 text-4xl leading-tight font-bold tracking-tight sm:text-5xl"><?php the_title(); ?></h1>
					<p class="mt-5 text-sm text-ink-soft"><?php esc_html_e( 'By', 'astra-child' ); ?> <a href="<?php echo esc_url( get_author_posts_url( (int) get_the_author_meta( 'ID' ) ) ); ?>" rel="author" class="text-ink-soft hover:text-ink"><?php the_author(); ?></a> · <time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date() ); ?></time> · <?php echo esc_html( sprintf( /* translators: %d: minutes */ _n( '%d min read', '%d min read', $astra_child_minutes, 'astra-child' ), $astra_child_minutes ) ); ?></p>
					<?php if ( $astra_child_toc ) : ?>
						<details class="mt-8 rounded-2xl border border-line bg-white px-5 py-3 lg:hidden">
							<summary class="cursor-pointer text-sm font-bold"><?php esc_html_e( 'Table of contents', 'astra-child' ); ?></summary>
							<nav aria-label="<?php esc_attr_e( 'Table of contents', 'astra-child' ); ?>" class="mt-3"><?php $astra_child_toc_list(); ?></nav>
						</details>
					<?php endif; ?>
					<div class="vf-prose entry-content mt-10"><?php echo $astra_child_content; // phpcs:ignore WordPress.Security.EscapeOutput -- the post content, filtered by the_content. ?></div>
				</article>
			</div>
			<?php
			$astra_child_related = astra_child_related_posts( $astra_child_post_id );
			if ( $astra_child_related->have_posts() ) :
				?>
				<section class="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
					<h2 class="text-2xl font-bold"><?php esc_html_e( 'Keep reading', 'astra-child' ); ?></h2>
					<ul class="vf-stagger mt-5 grid gap-4 md:grid-cols-3">
						<?php
						while ( $astra_child_related->have_posts() ) :
							$astra_child_related->the_post();
							$astra_child_rc = get_the_category();
							?>
							<li><a href="<?php the_permalink(); ?>" class="block h-full rounded-[24px] border border-line bg-white p-6 text-ink transition-all hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-lg">
								<?php if ( $astra_child_rc ) : ?>
									<span class="text-xs font-semibold tracking-wide text-[#0f7a53] uppercase"><?php echo esc_html( $astra_child_rc[0]->name ); ?></span>
								<?php endif; ?>
								<span class="mt-2 block leading-snug font-bold"><?php the_title(); ?></span>
							</a></li>
						<?php endwhile; ?>
					</ul>
				</section>
				<?php
				wp_reset_postdata();
			endif;
			echo astra_child_post_end(); // phpcs:ignore WordPress.Security.EscapeOutput -- block markup.
			?>
		</div>
	</main>
	<?php
endwhile;

get_footer();
