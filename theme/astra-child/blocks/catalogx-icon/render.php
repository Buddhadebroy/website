<?php
/**
 * "CatalogX Icon" block: the SVG itself, no wrapper (the site CSS styles the <svg> where it is, like
 * ".mm-i > svg.i"). The block's classes, anchor and margin go on the <svg>; size and colour too.
 *
 * @var array $attributes
 * @package CatalogX_Astra_Child
 */

defined( 'ABSPATH' ) || exit;

echo cx_icon_svg( // phpcs:ignore WordPress.Security.EscapeOutput -- sanitized in cx_icon_svg().
	(string) ( $attributes['svg'] ?? '' ),
	(int) ( $attributes['size'] ?? 0 ),
	(string) ( $attributes['color'] ?? '' ),
	get_block_wrapper_attributes()
);
