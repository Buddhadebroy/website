<?php
/**
 * Single blog post banner, author bio box, and reading time.
 *
 * @package Astra Child
 */

defined( 'ABSPATH' ) || exit;

/**
 * Single blog page banner section (title + meta), printed after the header.
 */
function custom_banner_after_header() {
	if ( is_single() && is_main_query() && get_post_type() === 'post' ) {
		?>
		<section id="content" class="site-content single-blog-header" style="background: #FAF4E694; padding-top: 5rem;">
			<div class="ast-container">
				<div id="secondary"></div>
				<div id="primary">
					<?php
					// Astra breadcrumb.
					if ( function_exists( 'astra_breadcrumb_trail' ) ) {
						echo '<div class="ast-breadcrumb" style="margin-bottom: 1rem;">';
						astra_breadcrumb_trail();
						echo '</div>';
					}
					?>
					<h1><?php the_title(); ?></h1>
					<p style="margin-top: 0.5rem;">
						<?php
						// Show last updated date.
						$updated_date   = get_the_modified_date();
						$published_date = get_the_date();
						?>
						<?php if ( $updated_date != $published_date ) : ?>
							<span> <?php echo $updated_date; ?></span>
						<?php endif; ?>
						<span> &bull; <?php the_author(); ?></span>
						 <span> &bull; <?php
						// Show categories.
						$categories = get_the_category();
						if ( ! empty( $categories ) ) {
							$category_links = array();
							foreach ( $categories as $category ) {
								$category_links[] = '<a href="' . esc_url( get_category_link( $category->term_id ) ) . '">' . esc_html( $category->name ) . '</a>';
							}
							echo implode( ', ', $category_links );
						}
						?></span>
					</p>
				</div>
			</div>
		</section>
		<?php
	}
}
add_action( 'astra_header_after', 'custom_banner_after_header' );

// Forum - Remove author section.
add_filter( 'astra_single_post_meta', 'remove_post_author_section' );
function remove_post_author_section( $html_output ) {
	if ( get_post_type() == 'forum' ) {
		return '';
	} else {
		return $html_output;
	}
}

// Reading time for single blog page.
add_filter( 'astra_post_date', 'add_reading_time' );
function add_reading_time( $output ) {
	if ( get_post_type() != 'post' ) {
		return $output;
	}
	$word_count  = str_word_count( strip_tags( get_the_content() ) );
	$readingtime = ceil( $word_count / 200 );

	if ( $readingtime == 1 ) {
		$time_in_min = ' min read';
	} else {
		$time_in_min = ' mins read';
	}

	return $output . ' &bull; ' . $readingtime . $time_in_min;
}

/**
 * Author bio box printed after single post content.
 */
function custom_post_meta_design() {
	if ( ! is_single() ) {
		return;
	}
	$author_id          = get_the_author_meta( 'ID' );
	$author_name        = get_the_author();
	$avatar             = get_avatar_url( $author_id, array( 'size' => 100 ) );
	$author_description = get_the_author_meta( 'description' );
	?>

	<div class="ast-author-details">
		<div class="post-author-avatar">
			<img src="<?php echo esc_url( $avatar ); ?>" alt="<?php echo esc_attr( $author_name ); ?>">
		</div>
		<div class="post-author-bio">
			<h4 class="author-title"><?php echo esc_html( $author_name ); ?></h4>
			<div class="post-author-desc"><?php echo esc_html( $author_description ); ?></div>
		</div>
	</div>
	<?php
}
add_action( 'astra_entry_content_after', 'custom_post_meta_design' );

/**
 * Enable Gutenberg editor for products.
 */
function enable_gutenberg_for_products( $can_edit, $post_type ) {
	if ( $post_type === 'product' ) {
		return true;
	}
	return $can_edit;
}
add_filter( 'use_block_editor_for_post_type', 'enable_gutenberg_for_products', 10, 2 );
