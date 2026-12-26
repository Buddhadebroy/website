<?php
/**
 * The 404 page of every brand: ONE template, in the selected website's colours (Astra global colours), under the
 * site's own header and footer. Search, a button home, and the newest posts when the site has a blog.
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

$astra_child_dir = get_stylesheet_directory();
wp_enqueue_style( 'astra-child-404', get_stylesheet_directory_uri() . '/assets/404/404.css', array(), (string) filemtime( $astra_child_dir . '/assets/404/404.css' ) );

$astra_child_blog  = (int) get_option( 'page_for_posts' ) ? get_permalink( (int) get_option( 'page_for_posts' ) ) : '';
$astra_child_posts = get_posts( array( 'numberposts' => 3, 'post_status' => 'publish', 'ignore_sticky_posts' => true ) );

get_header();
?>
<div id="primary" class="content-area primary"><main id="main" class="site-main e404">
	<section class="e404-hero"><div class="e404-wrap">
		<p class="e404-code" aria-hidden="true">404</p>
		<h1 class="e404-title"><?php esc_html_e( 'This page could not be found', 'astra-child' ); ?></h1>
		<p class="e404-text"><?php esc_html_e( 'The link may be old or mistyped, or the page was moved. Search the site, or go back to the start.', 'astra-child' ); ?></p>
		<form class="e404-search" role="search" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>">
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
			<input type="search" name="s" placeholder="<?php esc_attr_e( 'Search the site', 'astra-child' ); ?>" aria-label="<?php esc_attr_e( 'Search the site', 'astra-child' ); ?>">
			<button type="submit"><?php esc_html_e( 'Search', 'astra-child' ); ?></button>
		</form>
		<p class="e404-actions">
			<a class="e404-btn" href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Back to home', 'astra-child' ); ?></a>
			<?php if ( $astra_child_blog ) : ?>
				<a class="e404-btn e404-btn-o" href="<?php echo esc_url( $astra_child_blog ); ?>"><?php esc_html_e( 'Read the blog', 'astra-child' ); ?></a>
			<?php endif; ?>
		</p>
	</div></section>
	<?php if ( $astra_child_posts ) : ?>
		<section class="e404-posts"><div class="e404-wrap">
			<h2><?php esc_html_e( 'Latest articles', 'astra-child' ); ?></h2>
			<ul>
				<?php foreach ( $astra_child_posts as $astra_child_p ) : ?>
					<li><a href="<?php echo esc_url( get_permalink( $astra_child_p ) ); ?>"><?php echo esc_html( get_the_title( $astra_child_p ) ); ?><span aria-hidden="true">→</span></a></li>
				<?php endforeach; ?>
			</ul>
		</div></section>
	<?php endif; ?>
</main></div>
<?php
get_footer();
