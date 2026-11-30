<?php
/**
 * 404 page: prints the synced pattern "404 page" (edit it in Appearance → Patterns).
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

get_header();
echo '<main id="mvxt-main">' . mvxt_render_pattern( '404' ) . '</main>'; // phpcs:ignore WordPress.Security.EscapeOutput
get_footer();
