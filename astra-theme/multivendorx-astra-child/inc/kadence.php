<?php
/**
 * Small fixes for Kadence Blocks.
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

/*
 * Kadence's Section block gets an empty z-index by default. Kadence then adds "position: relative" to every Section,
 * which stops the theme from placing a Section (a fixed menu panel, a badge on a card …). Only a z-index you set
 * yourself adds it now.
 */
add_filter(
	'register_block_type_args',
	function ( $args, $name ) {
		if ( 'kadence/column' === $name && isset( $args['attributes']['zIndex'] ) ) {
			unset( $args['attributes']['zIndex']['default'] );
		}
		return $args;
	},
	10,
	2
);
