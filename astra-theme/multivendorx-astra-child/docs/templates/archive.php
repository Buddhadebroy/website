<?php
/**
 * Docs home (all categories as cards) and a single docs category (its docs as a list),
 * in the MultiVendorX design.
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

$mvxt_term = ( taxonomy_exists( 'doc_category' ) && is_tax( 'doc_category' ) ) ? get_queried_object() : null;
$mvxt_tree = mvxt_docs_tree();

get_header();
?>
<main id="mvxt-main" class="mvxt-docs">
	<section class="bp-hero dc-hero dc-hero-c">
		<div class="wrap">
			<div class="bp-head rv">
				<div class="crumbs"><a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'multivendorx-child' ); ?></a>/<a href="<?php echo esc_url( mvxt_docs_url() ); ?>"><?php esc_html_e( 'Docs', 'multivendorx-child' ); ?></a><?php if ( $mvxt_term ) : ?>/<span><?php echo esc_html( $mvxt_term->name ); ?></span><?php endif; ?></div>
				<span class="bp-cat"><?php esc_html_e( 'Documentation', 'multivendorx-child' ); ?></span>
				<h1><?php echo $mvxt_term ? esc_html( $mvxt_term->name ) : esc_html__( 'How can we help you?', 'multivendorx-child' ); ?></h1>
				<p class="dc-sub"><?php echo $mvxt_term && $mvxt_term->description ? esc_html( $mvxt_term->description ) : esc_html__( 'Guides for setting up and getting the most out of MultiVendorX and MultiVendorX Pro.', 'multivendorx-child' ); ?></p>
				<?php mvxt_docs_search( 'lg' ); ?>
			</div>
		</div>
	</section>

	<section class="bp-body dc-body">
		<div class="wrap">
			<?php if ( $mvxt_term ) : ?>
				<?php
				$mvxt_docs = array();
				foreach ( $mvxt_tree as $node ) {
					if ( (int) $node['term']->term_id === (int) $mvxt_term->term_id ) {
						$mvxt_docs = $node['docs'];
					}
				}
				?>
				<div class="dc-list">
					<?php foreach ( $mvxt_docs as $d ) : ?>
						<a class="dc-row" href="<?php echo esc_url( get_permalink( $d ) ); ?>">
							<span class="dc-ic"><?php echo mvxt_icon( 'book' ); // phpcs:ignore ?></span>
							<span class="dc-row-t"><b><?php echo esc_html( get_the_title( $d ) ); ?></b><small><?php echo esc_html( wp_trim_words( wp_strip_all_tags( has_excerpt( $d ) ? get_the_excerpt( $d ) : preg_replace( '/<a[^>]*b[ae]tterdocs-anchor[^>]*>.*?<\/a>|<h[1-6][^>]*>.*?<\/h[1-6]>/is', ' ', $d->post_content ) ), 22 ) ); ?></small></span>
							<?php echo mvxt_icon( 'arrow' ); // phpcs:ignore ?>
						</a>
					<?php endforeach; ?>
					<?php if ( ! $mvxt_docs ) : ?><p class="dc-empty"><?php esc_html_e( 'No docs in this category yet.', 'multivendorx-child' ); ?></p><?php endif; ?>
				</div>
				<p class="dc-back"><a href="<?php echo esc_url( mvxt_docs_url() ); ?>"><?php echo mvxt_icon( 'arrow' ); // phpcs:ignore ?> <?php esc_html_e( 'All docs', 'multivendorx-child' ); ?></a></p>
			<?php else : ?>
				<div class="dc-cards">
					<?php
					$mvxt_icons = array( 'book', 'grid', 'star', 'layers', 'store', 'headset' );
					foreach ( $mvxt_tree as $i => $node ) :
						$n = count( $node['docs'] );
						?>
						<div class="dc-card">
							<a class="dc-card-h" href="<?php echo esc_url( get_term_link( $node['term'] ) ); ?>">
								<span class="dc-ic lg"><?php echo mvxt_icon( $mvxt_icons[ $i % count( $mvxt_icons ) ] ); // phpcs:ignore ?></span>
								<b><?php echo esc_html( $node['term']->name ); ?></b>
								<span class="dc-n"><?php echo esc_html( sprintf( _n( '%d doc', '%d docs', $n, 'multivendorx-child' ), $n ) ); ?></span>
							</a>
							<ul>
								<?php foreach ( array_slice( $node['docs'], 0, 5 ) as $d ) : ?>
									<li><a href="<?php echo esc_url( get_permalink( $d ) ); ?>"><?php echo mvxt_icon( 'book' ); // phpcs:ignore ?><?php echo esc_html( get_the_title( $d ) ); ?></a></li>
								<?php endforeach; ?>
							</ul>
							<a class="dc-more" href="<?php echo esc_url( get_term_link( $node['term'] ) ); ?>"><?php esc_html_e( 'View all', 'multivendorx-child' ); ?> <?php echo mvxt_icon( 'arrow' ); // phpcs:ignore ?></a>
						</div>
					<?php endforeach; ?>
					<?php if ( ! $mvxt_tree ) : ?><p class="dc-empty"><?php esc_html_e( 'No docs published yet.', 'multivendorx-child' ); ?></p><?php endif; ?>
				</div>
			<?php endif; ?>

			<div class="dc-help dc-help-wide">
				<span class="bp-cta-ic"><?php echo mvxt_icon( 'headset' ); // phpcs:ignore ?></span>
				<div><b><?php esc_html_e( 'Can\'t find what you need?', 'multivendorx-child' ); ?></b><p><?php esc_html_e( 'Ask our team. Free and Pro users can both get help.', 'multivendorx-child' ); ?></p></div>
				<a class="btn btn-primary btn-sm" href="<?php echo esc_url( mvxt_opt( 'support_url' ) ); ?>"><?php esc_html_e( 'Contact support', 'multivendorx-child' ); ?> <?php echo mvxt_icon( 'arrow' ); // phpcs:ignore ?></a>
			</div>
		</div>
	</section>
</main>
<?php
get_footer();
