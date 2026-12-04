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
	$astra_child_words   = str_word_count( wp_strip_all_tags( (string) get_post_field( 'post_content', $astra_child_post_id ) ) );
	$astra_child_minutes = max( 1, (int) ceil( $astra_child_words / 200 ) );
	$astra_child_author  = get_the_author();
	$astra_child_url     = rawurlencode( get_permalink() );
	$astra_child_title   = rawurlencode( get_the_title() );

	// The article, with an id on every <h2> (the table of contents links to them).
	$astra_child_content = (string) apply_filters( 'the_content', get_the_content() );
	$astra_child_toc     = array();
	$astra_child_content = (string) preg_replace_callback(
		'#<h2\b([^>]*)>(.*?)</h2>#is',
		static function ( $m ) use ( &$astra_child_toc ) {
			$text = trim( wp_strip_all_tags( $m[2] ) );
			if ( preg_match( '/\bid="([^"]+)"/', $m[1], $id ) ) {
				$anchor = $id[1];
				$attrs  = $m[1];
			} else {
				$anchor = sanitize_title( $text );
				$attrs  = $m[1] . ' id="' . esc_attr( $anchor ) . '"';
			}
			$astra_child_toc[] = array( $anchor, $text );
			return '<h2' . $attrs . '>' . $m[2] . '</h2>';
		},
		$astra_child_content
	);

	$astra_child_share = static function () use ( $astra_child_url, $astra_child_title ) {
		$links = array(
			array( 'https://twitter.com/intent/tweet?url=' . $astra_child_url . '&text=' . $astra_child_title, __( 'Share on X', 'astra-child' ), 'xlogo' ),
			array( 'https://www.facebook.com/sharer/sharer.php?u=' . $astra_child_url, __( 'Share on Facebook', 'astra-child' ), 'fb' ),
			array( 'mailto:?subject=' . $astra_child_title . '&body=' . $astra_child_url, __( 'Share by email', 'astra-child' ), 'mail' ),
		);
		foreach ( $links as $l ) {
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
	// Three related posts: the same category first, then the latest posts.
	$astra_child_args = array(
		'post_type'           => 'post',
		'posts_per_page'      => 3,
		'post__not_in'        => array( $astra_child_post_id ),
		'ignore_sticky_posts' => true,
		'no_found_rows'       => true,
		'fields'              => 'ids',
	);
	$astra_child_ids = $astra_child_cat ? get_posts( $astra_child_args + array( 'category__in' => array( $astra_child_cat->term_id ) ) ) : array();
	if ( count( $astra_child_ids ) < 3 ) {
		$astra_child_args['post__not_in'] = array_merge( array( $astra_child_post_id ), $astra_child_ids );
		$astra_child_ids                  = array_merge( $astra_child_ids, get_posts( array_merge( $astra_child_args, array( 'posts_per_page' => 3 - count( $astra_child_ids ) ) ) ) );
	}
	$astra_child_related = new WP_Query(
		array(
			'post_type'           => 'post',
			'post__in'            => $astra_child_ids ? $astra_child_ids : array( 0 ),
			'orderby'             => 'post__in',
			'ignore_sticky_posts' => true,
			'no_found_rows'       => true,
		)
	);
	if ( $astra_child_related->have_posts() ) :
		?>
		<section class="sec bp-related"><div class="wrap">
			<h3><?php esc_html_e( 'Keep reading', 'astra-child' ); ?></h3>
			<div class="bl-grid">
				<?php
				while ( $astra_child_related->have_posts() ) :
					$astra_child_related->the_post();
					$astra_child_rc  = get_the_category();
					$astra_child_rm  = max( 1, (int) ceil( str_word_count( wp_strip_all_tags( (string) get_the_content() ) ) / 200 ) );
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

	// The end of every post (call-to-action band …): the synced pattern "<Brand>: Blog post end".
	$astra_child_brand = Astra_Child_Brand::active();
	$astra_child_end   = $astra_child_brand ? (int) ( $astra_child_brand->shared_ids()['single-post-end'] ?? 0 ) : 0;
	if ( $astra_child_end ) {
		echo do_blocks( '<!-- wp:block {"ref":' . $astra_child_end . '} /-->' ); // phpcs:ignore WordPress.Security.EscapeOutput -- block markup.
	}

endwhile;
?>
</main></div>
<?php
get_footer();
