<?php
/**
 * Every list of blog posts of every brand (the posts page, category, tag, author and date archives): ONE structure,
 * the hero styled by assets/single-post/single-post.css, the list by blocks/blog-archive/ (colours from the brand), like the blog posts
 * (templates/single-post.php).
 *
 *   hero    the archive's title, centred, and its description
 *   list    categories, search, featured post, cards and page numbers: the Blog Archive block's code
 *           (blocks/blog-archive/), in the design chosen in Customize → Website Brand → Blog archive design
 *   end     the synced pattern "<Brand>: Blog post end", when the brand has one
 *
 * Used by Astra_Child_Brand::single_template() when astra_child_is_blog_view() is true and it is not a single post.
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

get_header();

list( $astra_child_title, $astra_child_desc ) = astra_child_archive_heading();
?>
<div id="primary" class="content-area primary"><main id="main" class="site-main sp sp-archive">
	<header class="sp-hero"><div class="sp-container">
		<h1 class="sp-title"><?php echo esc_html( $astra_child_title ); ?></h1>
		<?php if ( '' !== trim( (string) $astra_child_desc ) ) : ?>
			<p class="sp-lead"><?php echo esc_html( $astra_child_desc ); ?></p>
		<?php endif; ?>
	</div></header>

	<section class="sp-list"><div class="sp-container">
		<?php
		// Categories, search, featured post, cards and page numbers: the Blog Archive block's code, in the design chosen in
		// Customize → Website Brand → Blog archive design (blocks/blog-archive/).
		echo astra_child_blog_archive_list(); // phpcs:ignore WordPress.Security.EscapeOutput -- escaped while built.
		?>
	</div></section>

	<?php
	// The end of every blog page: the synced pattern "<Brand>: Blog post end".
	echo astra_child_post_end(); // phpcs:ignore WordPress.Security.EscapeOutput -- block markup.
	?>
</main></div>
<?php
get_footer();
