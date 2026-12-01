<?php
/**
 * "{{site_name}} Graphic" block – same output as [{{prefix}}_graphic].
 *
 * @var array $attributes
 * @package {{package}}
 */

defined( 'ABSPATH' ) || exit;

$w = (int) ( $attributes['maxWidth'] ?? 0 );
echo '<div ' . get_block_wrapper_attributes() . '>' . {{prefix}}_graphic( $attributes['name'] ?? '', array( 'style' => $w ? "max-width:{$w}px;margin-inline:auto" : '' ) ) . '</div>'; // phpcs:ignore
