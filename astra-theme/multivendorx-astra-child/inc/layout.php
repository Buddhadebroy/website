<?php
/**
 * Header, footer and full-width pages.
 * The header and footer are the synced patterns "Header" and "Footer".
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

add_action(
	'wp',
	function () {
		foreach ( array( 'header', 'footer' ) as $part ) {
			if ( mvx_opt( 'use_' . $part ) ) {
				remove_all_actions( 'astra_' . $part );
				add_action(
					'astra_' . $part,
					function () use ( $part ) {
						echo mvx_render_pattern( $part ); // phpcs:ignore WordPress.Security.EscapeOutput
					}
				);
			}
		}
	}
);

/* Make the header, footer and 404 page before <head>, so their Kadence CSS is in <head>. */
add_action(
	'wp_enqueue_scripts',
	function () {
		foreach ( array( 'header', 'footer' ) as $part ) {
			if ( mvx_opt( 'use_' . $part ) ) {
				mvx_render_pattern( $part );
			}
		}
		if ( is_404() ) {
			mvx_render_pattern( '404' );
		}
	},
	30
);

/* Pages built from the theme's sections: full width, no Astra title, sidebar or featured image. */
add_filter(
	'astra_page_layout',
	function ( $layout ) {
		return mvx_is_design_page() ? 'no-sidebar' : $layout;
	}
);
add_filter(
	'astra_get_content_layout',
	function ( $layout ) {
		return mvx_is_design_page() ? 'page-builder' : $layout;
	}
);
foreach ( array( 'astra_the_title_enabled', 'astra_featured_image_enabled', 'astra_single_post_navigation_enabled' ) as $mvx_hook ) {
	add_filter(
		$mvx_hook,
		function ( $on ) {
			return mvx_is_design_page() ? false : $on;
		}
	);
}
