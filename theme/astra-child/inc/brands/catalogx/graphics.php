<?php
/**
 * Graphics: the site's UI mockups, dashboards and drawings, as one "CatalogX Graphic" block.
 *
 *   graphic/parts/   one PHP file per graphic; file name = graphic name, first doc-comment line = its label
 *   graphic/block/   the block (catalogx/graphic): pick a graphic from the list in the sidebar
 *
 * Use a graphic anywhere:
 *   Block editor   add the block "CatalogX Graphic" and pick one from the list
 *   Shortcode      [cx_graphic name="…"]   optional: max_width="640" class="my-class"
 *   PHP            echo cx_graphic( 'name' );
 *
 * @package UniversalAstraChild
 */

defined( 'ABSPATH' ) || exit;

/** Every graphic: name => label (from the first line of each file's doc comment). */
function cx_graphics() {
	static $list = null;
	if ( null === $list ) {
		$list = array();
		foreach ( glob( CX_GRAPHICS_DIR . '/*/graphic.php' ) as $file ) {
			$head = file_get_contents( $file, false, null, 0, 400 ); // phpcs:ignore WordPress.WP.AlternativeFunctions
			$name = basename( dirname( $file ) );
			$list[ $name ] = preg_match( '/\*\s+([^\n*][^\n]*)/', $head, $m ) ? trim( $m[1] ) : $name;
		}
		$list = apply_filters( 'cx_graphics', $list );
	}
	return $list;
}

/**
 * HTML of one graphic. Its root element gets the classes (cx-graphic cx-graphic-<name> + class),
 * style and other attributes, so there is no wrapper around the graphic's own HTML (the site CSS expects none).
 *
 * @param string $name Graphic name (file name in graphic/parts/).
 * @param array  $opt  class, style, attrs (more attributes), args (passed to the part as $args).
 */
function cx_graphic( $name, $opt = array() ) {
	$name = sanitize_key( $name );
	$file = CX_GRAPHICS_DIR . '/' . $name . '/graphic.php';
	if ( ! file_exists( $file ) ) {
		return current_user_can( 'edit_posts' ) ? '<p style="color:#c00">CatalogX: unknown graphic "' . esc_html( $name ) . '"</p>' : '';
	}
	ob_start();
	$args = $opt['args'] ?? array(); // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals
	include $file;
	$html = trim( (string) ob_get_clean() );
	$p    = new WP_HTML_Tag_Processor( $html );
	if ( ! $p->next_tag() ) {
		return $html;
	}
	foreach ( preg_split( '/\s+/', trim( 'cx-graphic cx-graphic-' . $name . ' ' . ( $opt['class'] ?? '' ) ) ) as $class ) {
		$p->add_class( $class );
	}
	if ( ! empty( $opt['style'] ) ) {
		$p->set_attribute( 'style', trim( (string) $p->get_attribute( 'style' ) . ';' . $opt['style'], ';' ) );
	}
	foreach ( (array) ( $opt['attrs'] ?? array() ) as $key => $value ) {
		$p->set_attribute( $key, $value );
	}
	return $p->get_updated_html();
}

// [cx_graphic name="…" max_width="" class=""]
add_shortcode(
	'cx_graphic',
	function ( $a ) {
		$a = shortcode_atts( array( 'name' => '', 'max_width' => '', 'class' => '' ), $a );
		$w = (int) $a['max_width'];
		return cx_graphic( $a['name'], array( 'class' => sanitize_text_field( $a['class'] ), 'style' => $w ? "max-width:{$w}px;margin-inline:auto" : '' ) );
	}
);

// Block "CatalogX Graphic" (catalogx/graphic). The editor gets the list of graphics as CX_GRAPHICS.
add_action(
	'enqueue_block_editor_assets',
	function () {
		wp_add_inline_script( 'catalogx-graphic-editor-script', 'window.CX_GRAPHICS=' . wp_json_encode( cx_graphics() ) . ';', 'before' );
	}
);

add_filter(
	'block_categories_all',
	function ( $categories ) {
		array_unshift(
			$categories,
			array(
				'slug'  => 'cx-graphics',
				'title' => __( 'CatalogX graphics', 'universal-astra-child' ),
				'icon'  => 'art',
			)
		);
		return $categories;
	}
);
