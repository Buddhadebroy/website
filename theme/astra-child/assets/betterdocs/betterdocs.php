<?php
/**
 * BetterDocs: the documentation pages' style and script, the same for every brand.
 * Everything for BetterDocs is in this folder (assets/betterdocs/): this file, betterdocs.css and betterdocs.js.
 * Loaded by one line in functions.php; it does nothing when BetterDocs is not active.
 * To remove it: delete that line and this folder.
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

if ( ! defined( 'BETTERDOCS_VERSION' ) && ! class_exists( 'WPDeveloper\BetterDocs\Plugin' ) ) {
	return;
}

// On the site (not wp-admin), after the brand's style.css (priority 30), so these rules win over the plugin's own.
add_action(
	'wp_enqueue_scripts',
	static function () {
		$uri = get_stylesheet_directory_uri() . '/assets/betterdocs/';
		wp_enqueue_style( 'astra-child-betterdocs', $uri . 'betterdocs.css', array(), (string) filemtime( __DIR__ . '/betterdocs.css' ) );
		wp_enqueue_script(
			'astra-child-betterdocs',
			$uri . 'betterdocs.js',
			array(),
			(string) filemtime( __DIR__ . '/betterdocs.js' ),
			array(
				'in_footer' => true,
				'strategy'  => 'defer',
			)
		);
	},
	35
);
