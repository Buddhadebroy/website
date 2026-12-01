<?php
/**
 * Notifima blocks (Inserter → category "Notifima").
 *
 *   graphic/block       Animated Graphic (Notifima)   every mockup and picture of the site
 *   blocks/site-menu    Site Menu (Notifima)          menu + mega menus, phone menu, burger, cart/account icons
 *
 * The logo is a plain wordmark printed directly in patterns/site-header.php and site-footer.php — no block.
 *
 * Patterns: synced patterns made from patterns/*.php (inc/patterns.php), category "Notifima".
 *
 * @package Notifima
 */

defined( 'ABSPATH' ) || exit;

add_filter(
	'block_categories_all',
	function ( $cats ) {
		array_unshift( $cats, array( 'slug' => 'notifima', 'title' => __( 'Notifima', 'notifima' ), 'icon' => null ) );
		return $cats;
	}
);
