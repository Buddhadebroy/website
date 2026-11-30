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
			if ( mvxt_opt( 'use_' . $part ) ) {
				remove_all_actions( 'astra_' . $part );
				add_action(
					'astra_' . $part,
					function () use ( $part ) {
						echo mvxt_render_pattern( $part ); // phpcs:ignore WordPress.Security.EscapeOutput
					}
				);
			}
		}
	}
);

/* Pages built from the theme's sections: full width, no Astra title, sidebar or featured image. */
add_filter(
	'astra_page_layout',
	function ( $layout ) {
		return mvxt_is_design_page() ? 'no-sidebar' : $layout;
	}
);
add_filter(
	'astra_get_content_layout',
	function ( $layout ) {
		return mvxt_is_design_page() ? 'page-builder' : $layout;
	}
);
foreach ( array( 'astra_the_title_enabled', 'astra_featured_image_enabled', 'astra_single_post_navigation_enabled' ) as $mvxt_hook ) {
	add_filter(
		$mvxt_hook,
		function ( $on ) {
			return mvxt_is_design_page() ? false : $on;
		}
	);
}
