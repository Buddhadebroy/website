<?php
/**
 * The "{{site_name}} Icon" block (icon/block/): an SVG icon you can edit in the block sidebar (SVG code, size,
 * colour). The converter makes every icon that stands on its own into this block; icons inside text stay in the text.
 *
 * @package {{package}}
 */

defined( 'ABSPATH' ) || exit;

add_action(
	'init',
	function () {
		register_block_type( {{PREFIX}}_DIR . '/icon/block' );
	}
);

/** SVG tags and attributes an icon may use (anything else is removed). */
function {{prefix}}_icon_kses() {
	$common = array(
		'class'             => true,
		'id'                => true,
		'style'             => true,
		'fill'              => true,
		'fill-rule'         => true,
		'clip-rule'         => true,
		'stroke'            => true,
		'stroke-width'      => true,
		'stroke-linecap'    => true,
		'stroke-linejoin'   => true,
		'stroke-dasharray'  => true,
		'stroke-dashoffset' => true,
		'opacity'           => true,
		'transform'         => true,
		'd'                 => true,
		'cx'                => true,
		'cy'                => true,
		'r'                 => true,
		'rx'                => true,
		'ry'                => true,
		'x'                 => true,
		'y'                 => true,
		'x1'                => true,
		'x2'                => true,
		'y1'                => true,
		'y2'                => true,
		'width'             => true,
		'height'            => true,
		'points'            => true,
		'offset'            => true,
		'stop-color'        => true,
		'stop-opacity'      => true,
		'href'              => true,
		'xlink:href'        => true,
		'gradientunits'     => true,
		'gradienttransform' => true,
	);
	$svg = array_merge(
		$common,
		array(
			'xmlns'               => true,
			'xmlns:xlink'         => true,
			'viewbox'             => true,
			'preserveaspectratio' => true,
			'aria-hidden'         => true,
			'aria-label'          => true,
			'role'                => true,
			'focusable'           => true,
		)
	);
	$tags = array( 'svg' => $svg );
	foreach ( array( 'g', 'path', 'circle', 'ellipse', 'rect', 'line', 'polyline', 'polygon', 'use', 'defs', 'lineargradient', 'radialgradient', 'stop', 'title', 'symbol', 'clippath', 'mask' ) as $tag ) {
		$tags[ $tag ] = $common;
	}
	return $tags;
}

/**
 * An icon's SVG, ready to print.
 *
 * @param string $svg     The icon's SVG code.
 * @param int    $size    Width and height in px (0 = the site CSS decides).
 * @param string $color   CSS colour (#hex, var(--ast-global-color-N) …), '' = the site CSS decides.
 * @param string $wrapper The block's wrapper attributes (classes, id, style) for the <svg>.
 */
function {{prefix}}_icon_svg( $svg, $size = 0, $color = '', $wrapper = '' ) {
	$svg = trim( wp_kses( (string) $svg, {{prefix}}_icon_kses() ) );
	if ( '' === $svg || 0 !== stripos( $svg, '<svg' ) ) {
		return current_user_can( 'edit_posts' ) ? '<p style="color:#c00">{{site_name}}: icon without SVG code</p>' : '';
	}
	$p = new WP_HTML_Tag_Processor( $svg );
	if ( ! $p->next_tag( 'svg' ) ) {
		return '';
	}
	$style = trim( (string) $p->get_attribute( 'style' ), '; ' );
	if ( '' !== $wrapper ) {
		$w = new WP_HTML_Tag_Processor( '<div ' . $wrapper . '>' );
		$w->next_tag();
		foreach ( preg_split( '/\s+/', trim( (string) $w->get_attribute( 'class' ) ) ) as $class ) {
			// The block's own class (wp-block-…-icon) is left out: the site CSS knows only its own classes.
			if ( '' !== $class && 'wp-block-{{site}}-icon' !== $class ) {
				$p->add_class( $class );
			}
		}
		if ( $w->get_attribute( 'id' ) ) {
			$p->set_attribute( 'id', (string) $w->get_attribute( 'id' ) );
		}
		$style = trim( $style . ';' . trim( (string) $w->get_attribute( 'style' ), '; ' ), '; ' );
	}
	if ( $size > 0 ) {
		$style = trim( $style . ';width:' . $size . 'px;height:' . $size . 'px', '; ' );
	}
	$color = trim( (string) $color );
	if ( '' !== $color && preg_match( '/^(#[0-9a-fA-F]{3,8}|var\(--[\w-]+\)|rgba?\([\d.,\s%]+\)|[a-z]+)$/', $color ) ) {
		$style = trim( $style . ';color:' . $color, '; ' );
	}
	if ( '' !== $style ) {
		$p->set_attribute( 'style', $style );
	}
	if ( null === $p->get_attribute( 'aria-hidden' ) && null === $p->get_attribute( 'aria-label' ) ) {
		$p->set_attribute( 'aria-hidden', 'true' );
	}
	return $p->get_updated_html();
}
