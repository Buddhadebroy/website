<?php
/**
 * Astra Child: one Astra child theme for every brand website.
 *
 *   inc/brands.php       brand registry (brands/<slug>/brand.json) and the Website Brand selector
 *   inc/setup.php        theme supports, the selected brand's optional style.css / script.js
 *   inc/class-brand.php  the runtime every integrated brand shares (one instance per brand)
 *   inc/kit.php          brand bootstrap, Kadence/converter filters, CSS layers (registered once)
 *   inc/icons.php       the brands' icons in Kadence's blocks and icon picker
 *   inc/import.php       Customize → Website Brand → Import: a website's settings and pages from its import file
 *   inc/media.php        site images from the Media Library (links of the Kadence code → uploaded files)
 *   blocks/register.php  shared blocks (Icon, Graphic), registered for every brand
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

foreach ( array( 'inc/brands.php', 'inc/setup.php', 'inc/class-brand.php', 'inc/kit.php', 'inc/icons.php', 'inc/media.php', 'inc/import.php', 'blocks/register.php' ) as $astra_child_file ) {
	require_once __DIR__ . '/' . $astra_child_file;
}
