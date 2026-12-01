<?php
/**
 * "{{site_name}} Graphic" block – same output as [{{prefix}}_graphic].
 *
 * @var array $attributes
 * @package {{package}}
 */

defined( 'ABSPATH' ) || exit;

$w = (int) ( $attributes['maxWidth'] ?? 0 );
// The block's classes, anchor and spacing go on the graphic's own root element (no wrapper).
$wrapper = new WP_HTML_Tag_Processor( '<div ' . get_block_wrapper_attributes() . '>' );
$wrapper->next_tag();
$style = trim( (string) $wrapper->get_attribute( 'style' ) . ( $w ? ";max-width:{$w}px;margin-inline:auto" : '' ), ';' );
$id    = $wrapper->get_attribute( 'id' );
echo {{prefix}}_graphic( // phpcs:ignore WordPress.Security.EscapeOutput
	$attributes['name'] ?? '',
	array(
		'class' => (string) $wrapper->get_attribute( 'class' ),
		'style' => $style,
		'attrs' => $id ? array( 'id' => $id ) : array(),
	)
);
