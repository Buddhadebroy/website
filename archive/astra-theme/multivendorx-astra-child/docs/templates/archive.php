<?php
/**
 * Docs home (all categories as cards) and a single docs category (its docs as a list),
 * in the MultiVendorX design.
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

$mvx_term = ( taxonomy_exists( 'doc_category' ) && is_tax( 'doc_category' ) ) ? get_queried_object() : null;
$mvx_tree = mvx_docs_tree();

get_header();
?>
<main id="mvx-main" class="mvx-docs">
	<section class="bp-hero dc-hero dc-hero-c">
		<div class="wrap">
			<div class="bp-head rv">
				<div class="crumbs"><a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'multivendorx-child' ); ?></a>/<a href="<?php echo esc_url( mvx_docs_url() ); ?>"><?php esc_html_e( 'Docs', 'multivendorx-child' ); ?></a><?php if ( $mvx_term ) : ?>/<span><?php echo esc_html( $mvx_term->name ); ?></span><?php endif; ?></div>
				<span class="bp-cat"><?php esc_html_e( 'Documentation', 'multivendorx-child' ); ?></span>
				<h1><?php echo $mvx_term ? esc_html( $mvx_term->name ) : esc_html__( 'How can we help you?', 'multivendorx-child' ); ?></h1>
				<p class="dc-sub"><?php echo $mvx_term && $mvx_term->description ? esc_html( $mvx_term->description ) : esc_html__( 'Guides for setting up and getting the most out of MultiVendorX and MultiVendorX Pro.', 'multivendorx-child' ); ?></p>
				<?php mvx_docs_search( 'lg' ); ?>
			</div>
		</div>
	</section>

	<section class="bp-body dc-body">
		<div class="wrap">
			<?php if ( $mvx_term ) : ?>
				<?php
				$mvx_docs = array();
				foreach ( $mvx_tree as $node ) {
					if ( (int) $node['term']->term_id === (int) $mvx_term->term_id ) {
						$mvx_docs = $node['docs'];
					}
				}
				?>
				<div class="dc-list">
					<?php foreach ( $mvx_docs as $d ) : ?>
						<a class="dc-row" href="<?php echo esc_url( get_permalink( $d ) ); ?>">
							<span class="dc-ic"><?php echo mvx_icon( 'book' ); // phpcs:ignore ?></span>
							<span class="dc-row-t"><b><?php echo esc_html( get_the_title( $d ) ); ?></b><small><?php echo esc_html( wp_trim_words( wp_strip_all_tags( has_excerpt( $d ) ? get_the_excerpt( $d ) : preg_replace( '/<a[^>]*b[ae]tterdocs-anchor[^>]*>.*?<\/a>|<h[1-6][^>]*>.*?<\/h[1-6]>/is', ' ', $d->post_content ) ), 22 ) ); ?></small></span>
							<?php echo mvx_icon( 'arrow' ); // phpcs:ignore ?>
						</a>
					<?php endforeach; ?>
					<?php if ( ! $mvx_docs ) : ?><p class="dc-empty"><?php esc_html_e( 'No docs in this category yet.', 'multivendorx-child' ); ?></p><?php endif; ?>
				</div>
				<p class="dc-back"><a href="<?php echo esc_url( mvx_docs_url() ); ?>"><?php echo mvx_icon( 'arrow' ); // phpcs:ignore ?> <?php esc_html_e( 'All docs', 'multivendorx-child' ); ?></a></p>
			<?php else : ?>
				<div class="dc-cards">
					<?php
					$mvx_icons = array( 'book', 'grid', 'star', 'layers', 'store', 'headset' );
					foreach ( $mvx_tree as $i => $node ) :
						$n = count( $node['docs'] );
						?>
						<div class="dc-card">
							<a class="dc-card-h" href="<?php echo esc_url( get_term_link( $node['term'] ) ); ?>">
								<span class="dc-ic lg"><?php echo mvx_icon( $mvx_icons[ $i % count( $mvx_icons ) ] ); // phpcs:ignore ?></span>
								<b><?php echo esc_html( $node['term']->name ); ?></b>
								<span class="dc-n"><?php echo esc_html( sprintf( _n( '%d doc', '%d docs', $n, 'multivendorx-child' ), $n ) ); ?></span>
							</a>
							<ul>
								<?php foreach ( array_slice( $node['docs'], 0, 5 ) as $d ) : ?>
									<li><a href="<?php echo esc_url( get_permalink( $d ) ); ?>"><?php echo mvx_icon( 'book' ); // phpcs:ignore ?><?php echo esc_html( get_the_title( $d ) ); ?></a></li>
								<?php endforeach; ?>
							</ul>
							<a class="dc-more" href="<?php echo esc_url( get_term_link( $node['term'] ) ); ?>"><?php esc_html_e( 'View all', 'multivendorx-child' ); ?> <?php echo mvx_icon( 'arrow' ); // phpcs:ignore ?></a>
						</div>
					<?php endforeach; ?>
					<?php if ( ! $mvx_tree ) : ?><p class="dc-empty"><?php esc_html_e( 'No docs published yet.', 'multivendorx-child' ); ?></p><?php endif; ?>
				</div>
			<?php endif; ?>

			<div class="dc-help dc-help-wide">
				<span class="bp-cta-ic"><?php echo mvx_icon( 'headset' ); // phpcs:ignore ?></span>
				<div><b><?php esc_html_e( 'Can\'t find what you need?', 'multivendorx-child' ); ?></b><p><?php esc_html_e( 'Ask our team. Free and Pro users can both get help.', 'multivendorx-child' ); ?></p></div>
				<a class="btn btn-primary btn-sm" href="<?php echo esc_url( mvx_opt( 'support_url' ) ); ?>"><?php esc_html_e( 'Contact support', 'multivendorx-child' ); ?> <?php echo mvx_icon( 'arrow' ); // phpcs:ignore ?></a>
			</div>
		</div>
	</section>
</main>
<?php
get_footer();
