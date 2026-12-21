<?php
/**
 * Every blog post of every brand: ONE structure, styled by ONE file (assets/single-post/single-post.css, colours from
 * the brand's Astra global colours), in the style chosen in Customize → Website Brand → Blog post style
 * (sp-style-<style> on <body>: sidebar, guide, feature).
 *
 *   hero      the title and the byline. sidebar: centred, "By <author> / <date>". guide: in the article's column
 *             beside the table of contents, "Blog / <category>", "By <author> · <date> · <n> min read". feature:
 *             "Home / Blog / <category>", category, date and reading time, the excerpt, an author card with share links
 *   body      the article (the featured image, when the post has one, the post, then the author box) + on its
 *             right the table of contents "On this page" (made from the post's <h2> headings, the FAQ heading included)
 *   related   three related posts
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
	$astra_child_author  = get_the_author();
	list( $astra_child_content, $astra_child_toc ) = astra_child_post_content_toc();

	$astra_child_share = static function () {
		foreach ( astra_child_share_links() as $l ) {
			echo '<a href="' . esc_url( $l[0] ) . '" target="_blank" rel="noopener" aria-label="' . esc_attr( $l[1] ) . '">' . astra_child_post_icon( $l[2] ) . '</a>'; // phpcs:ignore WordPress.Security.EscapeOutput -- fixed SVG.
		}
	};
	$astra_child_style = astra_child_post_style();
	$astra_child_cat   = get_the_category();
	$astra_child_cat   = $astra_child_cat ? $astra_child_cat[0] : null;
	$astra_child_min   = astra_child_reading_minutes( $astra_child_post_id );
	$astra_child_blog  = (int) get_option( 'page_for_posts' ) ? get_permalink( (int) get_option( 'page_for_posts' ) ) : home_url( '/' );
	$astra_child_aurl  = get_author_posts_url( (int) get_the_author_meta( 'ID' ) );
	$astra_child_mins  = sprintf( /* translators: %d: minutes */ _n( '%d min read', '%d min read', $astra_child_min, 'astra-child' ), $astra_child_min );

	// The hero: before the body (sidebar, feature), or in the article's column beside the table of contents (guide).
	$astra_child_hero = static function () use ( $astra_child_style, $astra_child_cat, $astra_child_blog, $astra_child_aurl, $astra_child_author, $astra_child_mins, $astra_child_share ) {
		?>
		<div class="sp-hero"><div class="sp-container">
		<?php if ( 'sidebar' !== $astra_child_style ) : ?>
			<nav class="sp-crumb" aria-label="<?php esc_attr_e( 'Breadcrumb', 'astra-child' ); ?>">
				<?php if ( 'feature' === $astra_child_style ) : ?>
					<a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'astra-child' ); ?></a><i aria-hidden="true">/</i>
				<?php endif; ?>
				<a href="<?php echo esc_url( $astra_child_blog ); ?>"><?php esc_html_e( 'Blog', 'astra-child' ); ?></a>
				<?php if ( $astra_child_cat ) : ?>
					<i aria-hidden="true">/</i><a href="<?php echo esc_url( get_category_link( $astra_child_cat ) ); ?>"><?php echo esc_html( $astra_child_cat->name ); ?></a>
				<?php endif; ?>
			</nav>
		<?php endif; ?>
		<?php if ( 'feature' === $astra_child_style ) : ?>
			<p class="sp-info">
				<?php if ( $astra_child_cat ) : ?>
					<a class="sp-cat" href="<?php echo esc_url( get_category_link( $astra_child_cat ) ); ?>"><?php echo esc_html( $astra_child_cat->name ); ?></a>
				<?php endif; ?>
				<span><?php echo astra_child_post_icon( 'calendar' ); // phpcs:ignore WordPress.Security.EscapeOutput -- fixed SVG. ?><time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date() ); ?></time></span>
				<span><?php echo astra_child_post_icon( 'clock' ); // phpcs:ignore WordPress.Security.EscapeOutput -- fixed SVG. ?><?php echo esc_html( $astra_child_mins ); ?></span>
			</p>
		<?php endif; ?>
		<h1 class="sp-title"><?php the_title(); ?></h1>
		<?php if ( 'feature' === $astra_child_style ) : ?>
			<?php if ( has_excerpt() ) : ?>
				<p class="sp-dek"><?php echo esc_html( get_the_excerpt() ); ?></p>
			<?php endif; ?>
			<div class="sp-meta">
				<a class="sp-who" href="<?php echo esc_url( $astra_child_aurl ); ?>">
					<?php echo get_avatar( (int) get_the_author_meta( 'ID' ), 88, '', '', array( 'class' => 'sp-avatar' ) ); // phpcs:ignore WordPress.Security.EscapeOutput -- core avatar. ?>
					<span><b><?php echo esc_html( $astra_child_author ); ?></b>
					<?php if ( get_the_author_meta( 'description' ) ) : ?>
						<small><?php echo esc_html( wp_trim_words( get_the_author_meta( 'description' ), 8 ) ); ?></small>
					<?php endif; ?></span>
				</a>
				<div class="sp-share" aria-label="<?php esc_attr_e( 'Share this article', 'astra-child' ); ?>"><small><?php esc_html_e( 'Share', 'astra-child' ); ?></small><?php $astra_child_share(); ?></div>
			</div>
		<?php else : ?>
			<p class="sp-byline">
				<?php esc_html_e( 'By', 'astra-child' ); ?> <a href="<?php echo esc_url( $astra_child_aurl ); ?>"><?php echo esc_html( $astra_child_author ); ?></a>
				<?php if ( 'guide' === $astra_child_style ) : ?>
					<span aria-hidden="true">·</span>
					<time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date() ); ?></time>
					<span aria-hidden="true">·</span>
					<span><?php echo esc_html( $astra_child_mins ); ?></span>
				<?php else : ?>
					<span aria-hidden="true">/</span>
					<time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date() ); ?></time>
					<span aria-hidden="true">/</span>
					<span><?php echo esc_html( $astra_child_mins ); ?></span>
				<?php endif; ?>
			</p>
		<?php endif; ?>
		</div></div>
		<?php
	};
	?>

	<?php if ( 'guide' !== $astra_child_style ) : ?>
		<header class="sp-head"><?php $astra_child_hero(); ?></header>
	<?php endif; ?>

	<div class="sp-body sp-container">
		<?php if ( 'guide' === $astra_child_style ) : ?>
			<header class="sp-head sp-main"><?php $astra_child_hero(); ?></header>
		<?php endif; ?>
		<article id="post-<?php the_ID(); ?>" <?php post_class( 'sp-content entry-content' ); ?>>
			<?php if ( has_post_thumbnail() ) : ?>
				<figure class="sp-cover"><?php the_post_thumbnail( 'large', array( 'fetchpriority' => 'high' ) ); ?></figure>
			<?php endif; ?>
			<?php echo $astra_child_content; // phpcs:ignore WordPress.Security.EscapeOutput -- the post content, filtered by the_content. ?>
			<?php
			// About the author: every style, at the end of the article (Users → Profile → Biographical Info).
			$astra_child_aid   = (int) get_the_author_meta( 'ID' );
			$astra_child_bio   = get_the_author_meta( 'description' );
			$astra_child_count = (int) count_user_posts( $astra_child_aid, 'post', true );
			?>
			<aside class="sp-author" aria-label="<?php esc_attr_e( 'About the author', 'astra-child' ); ?>">
				<a class="sp-author-pic" href="<?php echo esc_url( $astra_child_aurl ); ?>" tabindex="-1" aria-hidden="true"><?php echo get_avatar( $astra_child_aid, 160, '', '', array( 'class' => 'sp-avatar' ) ); // phpcs:ignore WordPress.Security.EscapeOutput -- core avatar. ?></a>
				<div class="sp-author-text">
					<span class="sp-author-label"><?php esc_html_e( 'Written by', 'astra-child' ); ?></span>
					<b class="sp-author-name"><a href="<?php echo esc_url( $astra_child_aurl ); ?>"><?php echo esc_html( $astra_child_author ); ?></a></b>
					<span class="sp-author-stats">
						<span>
						<?php
						/* translators: %d: number of posts */
						echo esc_html( sprintf( _n( '%d article', '%d articles', $astra_child_count, 'astra-child' ), $astra_child_count ) );
						?>
						</span>
						<span>
						<?php
						/* translators: %s: date */
						echo esc_html( sprintf( __( 'Updated %s', 'astra-child' ), get_the_modified_date() ) );
						?>
						</span>
					</span>
					<?php if ( $astra_child_bio ) : ?>
						<p><?php echo esc_html( $astra_child_bio ); ?></p>
					<?php endif; ?>
				</div>
				<a class="sp-author-more" href="<?php echo esc_url( $astra_child_aurl ); ?>"><?php esc_html_e( 'More articles', 'astra-child' ); ?> <span aria-hidden="true">→</span></a>
			</aside>
		</article>
		<?php if ( $astra_child_toc ) : ?>
			<aside class="sp-toc">
				<div class="sp-progress" aria-hidden="true"><i></i></div>
				<details class="sp-toc-box" open>
					<summary><?php esc_html_e( 'On this page', 'astra-child' ); ?></summary>
					<nav aria-label="<?php esc_attr_e( 'On this page', 'astra-child' ); ?>"><ol>
						<?php foreach ( $astra_child_toc as $astra_child_item ) : ?>
							<li><a href="#<?php echo esc_attr( $astra_child_item[0] ); ?>"><?php echo esc_html( $astra_child_item[1] ); ?></a></li>
						<?php endforeach; ?>
					</ol></nav>
				</details>
				<?php if ( 'feature' === $astra_child_style ) : ?>
					<div class="sp-share sp-toc-share" aria-label="<?php esc_attr_e( 'Share this article', 'astra-child' ); ?>"><?php $astra_child_share(); ?></div>
				<?php endif; ?>
			</aside>
		<?php endif; ?>
	</div>

	<?php
	$astra_child_related = astra_child_related_posts( $astra_child_post_id );
	if ( $astra_child_related->have_posts() ) :
		?>
		<section class="sp-related"><div class="sp-container">
			<div class="sp-related-head">
				<h2><?php esc_html_e( 'Keep reading', 'astra-child' ); ?></h2>
				<a href="<?php echo esc_url( $astra_child_blog ); ?>"><?php esc_html_e( 'All articles', 'astra-child' ); ?> <span aria-hidden="true">→</span></a>
			</div>
			<div class="sp-cards">
				<?php
				while ( $astra_child_related->have_posts() ) :
					$astra_child_related->the_post();
					$astra_child_rc = get_the_category();
					$astra_child_rm = astra_child_reading_minutes( get_the_ID() );
					?>
					<a class="sp-card" href="<?php the_permalink(); ?>">
						<?php if ( has_post_thumbnail() ) : ?>
							<span class="sp-card-img"><?php the_post_thumbnail( 'medium_large', array( 'loading' => 'lazy' ) ); ?></span>
						<?php else : ?>
							<span class="sp-card-img sp-card-img-none" aria-hidden="true"><i><?php echo esc_html( $astra_child_rc ? $astra_child_rc[0]->name : get_bloginfo( 'name' ) ); ?></i></span>
						<?php endif; ?>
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

endwhile;
?>
</main></div>
<?php
get_footer();
