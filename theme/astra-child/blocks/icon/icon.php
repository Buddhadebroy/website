<?php
/**
 * Icon block renderer, shared by every brand's Icon block (<slug>/icon, registered in blocks/register.php).
 *
 * The block prints the <svg> itself. When a background is set (colour, width, height or radius) it prints one
 * <span> box around the svg instead of a separate Section: the icon and its background are one block.
 *
 * Attributes:
 *   svg         SVG code
 *   iconWidth   icon width in px  (0 = the site CSS decides; falls back to the legacy "size")
 *   iconHeight  icon height in px (0 = the site CSS decides; falls back to the legacy "size")
 *   color       icon colour
 *   background  background colour of the box
 *   boxWidth    background width in px
 *   boxHeight   background height in px
 *   box         always print the box (a box styled by the site CSS, e.g. <span class="ico">)
 *   boxRadius   background corner radius in px (-1 = the site CSS decides)
 *   kitAttrs    the source element's other attributes (data-*, aria-*, role …), set by the converter
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/** SVG tags and attributes an icon may use (anything else is removed). */
function astra_child_icon_kses() {
	$common = array_fill_keys(
		array( 'class', 'id', 'style', 'fill', 'fill-rule', 'clip-rule', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray', 'stroke-dashoffset', 'stroke-miterlimit', 'opacity', 'fill-opacity', 'stroke-opacity', 'transform', 'd', 'cx', 'cy', 'r', 'rx', 'ry', 'x', 'y', 'x1', 'x2', 'y1', 'y2', 'width', 'height', 'points', 'offset', 'stop-color', 'stop-opacity', 'href', 'xlink:href', 'gradientunits', 'gradienttransform', 'clip-path', 'mask' ),
		true
	);
	$svg  = array_merge( $common, array_fill_keys( array( 'xmlns', 'xmlns:xlink', 'viewbox', 'preserveaspectratio', 'aria-hidden', 'aria-label', 'role', 'focusable' ), true ) );
	$tags = array( 'svg' => $svg );
	foreach ( array( 'g', 'path', 'circle', 'ellipse', 'rect', 'line', 'polyline', 'polygon', 'use', 'defs', 'lineargradient', 'radialgradient', 'stop', 'title', 'symbol', 'clippath', 'mask' ) as $tag ) {
		$tags[ $tag ] = $common;
	}
	return $tags;
}

/** A CSS colour from the block settings, or '' when it is not a plain colour. */
function astra_child_icon_color( $color ) {
	$color = trim( (string) $color );
	return preg_match( '/^(#[0-9a-fA-F]{3,8}|var\(--[\w-]+\)|rgba?\([\d.,\s%]+\)|hsla?\([\d.,\s%deg]+\)|[a-z]+)$/', $color ) ? $color : '';
}

/** Adds declarations to a style attribute value. */
function astra_child_icon_style( $style, array $add ) {
	$out = trim( (string) $style, "; \t\n" );
	foreach ( $add as $prop => $value ) {
		$out .= ( '' === $out ? '' : ';' ) . $prop . ':' . $value;
	}
	return $out;
}

/**
 * The Icon block's HTML.
 *
 * @param array  $attributes  The block attributes.
 * @param string $wrapper     get_block_wrapper_attributes() (classes, anchor, margin).
 * @param string $block_class The block's own class (wp-block-<ns>-icon), left out of the front end.
 * @param string $label       Brand name for the editor-only "no SVG" notice.
 */
function astra_child_icon_render( array $attributes, $wrapper = '', $block_class = '', $label = '' ) {
	$svg = trim( wp_kses( (string) ( $attributes['svg'] ?? '' ), astra_child_icon_kses() ) );
	if ( '' === $svg || 0 !== stripos( $svg, '<svg' ) ) {
		return current_user_can( 'edit_posts' ) ? '<p style="color:#c00">' . esc_html( trim( $label . ' icon without SVG code' ) ) . '</p>' : '';
	}

	// The block wrapper's classes, id and style (margin), without the block's own class.
	$classes = array();
	$id      = '';
	$wstyle  = '';
	if ( '' !== $wrapper ) {
		$w = new WP_HTML_Tag_Processor( '<div ' . $wrapper . '>' );
		$w->next_tag();
		foreach ( preg_split( '/\s+/', trim( (string) $w->get_attribute( 'class' ) ) ) as $class ) {
			if ( '' !== $class && $class !== $block_class ) {
				$classes[] = $class;
			}
		}
		$id     = (string) $w->get_attribute( 'id' );
		$wstyle = trim( (string) $w->get_attribute( 'style' ), '; ' );
	}

	$size  = max( 0, (int) ( $attributes['size'] ?? 0 ) );
	$iw    = max( 0, (int) ( $attributes['iconWidth'] ?? 0 ) );
	$ih    = max( 0, (int) ( $attributes['iconHeight'] ?? 0 ) );
	$iw    = $iw ? $iw : $size;
	$ih    = $ih ? $ih : $size;
	$color = astra_child_icon_color( $attributes['color'] ?? '' );
	$bg    = astra_child_icon_color( $attributes['background'] ?? '' );
	$bw    = max( 0, (int) ( $attributes['boxWidth'] ?? 0 ) );
	$bh    = max( 0, (int) ( $attributes['boxHeight'] ?? 0 ) );
	$br    = (int) ( $attributes['boxRadius'] ?? -1 );
	$boxed = ! empty( $attributes['box'] ) || '' !== $bg || $bw || $bh || $br >= 0;

	$p = new WP_HTML_Tag_Processor( $svg );
	if ( ! $p->next_tag( 'svg' ) ) {
		return '';
	}
	$icon = array();
	if ( $iw ) {
		$icon['width'] = $iw . 'px';
	}
	if ( $ih ) {
		$icon['height'] = $ih . 'px';
	}
	if ( '' !== $color ) {
		$icon['color'] = $color;
	}
	if ( null === $p->get_attribute( 'aria-hidden' ) && null === $p->get_attribute( 'aria-label' ) ) {
		$p->set_attribute( 'aria-hidden', 'true' );
	}

	if ( ! $boxed ) {
		// No background: the svg itself carries the block's classes, id and margin (no wrapper).
		foreach ( $classes as $class ) {
			$p->add_class( $class );
		}
		if ( '' !== $id ) {
			$p->set_attribute( 'id', $id );
		}
		$style = astra_child_icon_style( (string) $p->get_attribute( 'style' ), $icon );
		$style = trim( $style . ( '' !== $wstyle ? ';' . $wstyle : '' ), '; ' );
		if ( '' !== $style ) {
			$p->set_attribute( 'style', $style );
		}
		return astra_child_add_attrs( $p->get_updated_html(), $attributes['kitAttrs'] ?? array() );
	}

	// With a background: one inline box around the svg; the box takes the block's classes, id and margin.
	if ( $icon ) {
		$p->set_attribute( 'style', astra_child_icon_style( (string) $p->get_attribute( 'style' ), $icon ) );
	}
	// Base layout (inline-flex, centred) comes from blocks/icon/style.css; only the settings go inline.
	$box = array();
	if ( $bw ) {
		$box['width'] = $bw . 'px';
	}
	if ( $bh ) {
		$box['height'] = $bh . 'px';
	}
	if ( '' !== $bg ) {
		$box['background'] = $bg;
	}
	if ( $br >= 0 ) {
		$box['border-radius'] = $br . 'px';
	}
	if ( $color ) {
		$box['color'] = $color;
	}
	$style = astra_child_icon_style( $wstyle, $box );
	$html = sprintf(
		'<span class="%s"%s%s>%s</span>',
		esc_attr( trim( 'kit-icon-box ' . implode( ' ', $classes ) ) ),
		'' !== $id ? ' id="' . esc_attr( $id ) . '"' : '',
		'' !== $style ? ' style="' . esc_attr( $style ) . '"' : '',
		$p->get_updated_html()
	);
	return astra_child_add_attrs( $html, $attributes['kitAttrs'] ?? array() );
}
