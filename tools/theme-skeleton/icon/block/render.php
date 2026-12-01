<?php
/**
 * "{{site_name}} Icon" block: the SVG itself, no wrapper (the site CSS styles the <svg> where it is, like
 * ".mm-i > svg.i"). The block's classes, anchor and margin go on the <svg>; size and colour too.
 *
 * @var array $attributes
 * @package {{package}}
 */

defined( 'ABSPATH' ) || exit;

echo {{prefix}}_icon_svg( // phpcs:ignore WordPress.Security.EscapeOutput -- sanitized in {{prefix}}_icon_svg().
	(string) ( $attributes['svg'] ?? '' ),
	(int) ( $attributes['size'] ?? 0 ),
	(string) ( $attributes['color'] ?? '' ),
	get_block_wrapper_attributes()
);
