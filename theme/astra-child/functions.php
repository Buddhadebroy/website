<?php
/**
 * Astra Child: one Astra child theme for every brand website.
 *
 *   inc/brands.php       brand registry (brands/<slug>/brand.json) and the Website Brand selector
 *   inc/links.php        links a brand lists in brand.json "links" (buttons with "#", replaced addresses)
 *   inc/setup.php        theme supports, the selected brand's optional style.css / script.js
 *   inc/class-brand.php  the runtime every integrated brand shares (one instance per brand)
 *   inc/kit.php          brand bootstrap, Kadence/converter filters, CSS layers (registered once)
 *   inc/icons.php       the brands' icons in Kadence's blocks and icon picker
 *   inc/import.php       Customize → Website Brand → Import: a website's settings and pages from its import file
 *   inc/popups.php       Appearance → Popups: popups built with blocks, with their pages and when they open
 *   inc/single-post.php  data for the blog post templates (table of contents, related posts, end pattern)
 *   inc/speed.php        page speed for the pages a brand lists in brand.json "speed" (fonts, images, first screen)
 *   inc/media.php        site images from the Media Library (links of the Kadence code → uploaded files)
 *   blocks/register.php  shared blocks (Icon, Graphic), registered for every brand
 *
 * Plugin add-ons, for every brand: each one is a folder in assets/, loaded at the end of this file only when its
 * plugin is active. To remove one, delete its lines below and its folder.
 *   assets/woocommerce/  WooCommerce checkout, cart and My Account
 *   assets/betterdocs/   BetterDocs documentation pages
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

foreach ( array( 'inc/brands.php', 'inc/links.php', 'inc/setup.php', 'inc/class-brand.php', 'inc/kit.php', 'inc/icons.php', 'inc/media.php', 'inc/import.php', 'inc/popups.php', 'inc/single-post.php', 'inc/speed.php', 'blocks/register.php' ) as $astra_child_file ) {
	require_once __DIR__ . '/' . $astra_child_file;
}

// Plugin add-ons: loaded only on a site that has the plugin active (plugins load before the theme).
// Not for a standalone brand (astra_child_standalone()): its own theme code styles those pages.
if ( class_exists( 'WooCommerce' ) && ! astra_child_standalone() ) {
	require_once __DIR__ . '/assets/woocommerce/woocommerce.php';
}
if ( ( defined( 'BETTERDOCS_VERSION' ) || class_exists( 'WPDeveloper\BetterDocs\Plugin' ) ) && ! astra_child_standalone() ) {
	require_once __DIR__ . '/assets/betterdocs/betterdocs.php';
}
