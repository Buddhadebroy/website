<?php
/**
 * Pro release notes: typed in the Kadence editor, shown like the free release notes.
 *
 * Each version is a Section with the class "rel", inside a Section with the class "mvx-relpro":
 *   text with class rel-ver (1.2.0), text with class rel-date (3 November 2026),
 *   and a list with one change per line ("Added - …", "Fixed - …", "Updated - …").
 * New version: insert the pattern "Pro release: one version" at the top of the list.
 *
 * Shortcode for other pages: [mvx_release_notes_pro page="release-notes-pro"].
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

/** Text of the first element with this class inside $node. */
function mvx_relpro_text( DOMXPath $xp, DOMNode $node, $class ) {
	$n = $xp->query( './/*[contains(concat(" ", normalize-space(@class), " "), " ' . $class . ' ")]', $node );
	return $n->length ? trim( preg_replace( '/\s+/u', ' ', $n->item( 0 )->textContent ) ) : '';
}

/** Markup of the "mvx-relpro" Section → releases in the same shape as mvx_releases(). */
function mvx_relpro_parse( $html ) {
	if ( ! class_exists( 'DOMDocument' ) || '' === trim( (string) $html ) ) {
		return array();
	}
	$doc = new DOMDocument();
	libxml_use_internal_errors( true );
	$doc->loadHTML( '<?xml encoding="utf-8"?><div id="nfrp">' . $html . '</div>', LIBXML_HTML_NOIMPLIED | LIBXML_HTML_NODEFDTD );
	libxml_clear_errors();
	$xp  = new DOMXPath( $doc );
	$out = array();
	foreach ( $xp->query( '//*[contains(concat(" ", normalize-space(@class), " "), " rel ")]' ) as $rel ) {
		$ver = preg_replace( '/^\s*(version|v)\s*/i', '', mvx_relpro_text( $xp, $rel, 'rel-ver' ) );
		if ( '' === $ver ) {
			continue;
		}
		$items = array();
		foreach ( $xp->query( './/li', $rel ) as $li ) {
			$line = trim( preg_replace( '/\s+/u', ' ', $li->textContent ) );
			if ( '' !== $line ) {
				$items[] = mvx_rel_item( $line ); // same types and labels as the free page
			}
		}
		$out[] = array(
			'version' => $ver,
			'date'    => mvx_rel_date( mvx_relpro_text( $xp, $rel, 'rel-date' ) ),
			'items'   => $items,
		);
	}
	return $out;
}

/** The "mvx-relpro" block of a page's content (searched through nested blocks), or null. */
function mvx_relpro_find_block( $blocks ) {
	foreach ( (array) $blocks as $b ) {
		$cls = isset( $b['attrs']['className'] ) ? ' ' . $b['attrs']['className'] . ' ' : '';
		if ( false !== strpos( $cls, ' mvx-relpro ' ) ) {
			return $b;
		}
		if ( ! empty( $b['innerBlocks'] ) ) {
			$f = mvx_relpro_find_block( $b['innerBlocks'] );
			if ( $f ) {
				return $f;
			}
		}
	}
	return null;
}

/** Releases typed on a page (newest first, as in the editor). */
function mvx_relpro_releases( $post_id = 0 ) {
	$content = (string) get_post_field( 'post_content', $post_id ? $post_id : get_queried_object_id() );
	$b       = false !== strpos( $content, 'mvx-relpro' ) ? mvx_relpro_find_block( parse_blocks( $content ) ) : null;
	return $b ? mvx_relpro_parse( serialize_block( $b ) ) : array();
}

/* On the site, the Section shows in the same design as the free release notes. */
add_filter(
	'render_block',
	function ( $html, $block ) {
		if ( 'kadence/column' !== $block['blockName'] || is_admin() || wp_is_json_request() ) {
			return $html;
		}
		$cls = isset( $block['attrs']['className'] ) ? ' ' . $block['attrs']['className'] . ' ' : '';
		if ( false === strpos( $cls, ' mvx-relpro ' ) ) {
			return $html;
		}
		$rel = mvx_relpro_parse( $html );
		return $rel ? '<div class="mvx-release-notes">' . mvx_release_notes_html( $rel, 'pro-v' ) . '</div>' : $html;
	},
	20,
	2
);

add_shortcode(
	'mvx_release_notes_pro',
	function ( $atts ) {
		$atts = shortcode_atts( array( 'page' => 'release-notes-pro' ), $atts );
		$page = get_page_by_path( $atts['page'] );
		if ( ! $page || 'publish' !== $page->post_status ) {
			return '';
		}
		mvx_release_assets();
		return '<div class="mvx-release-notes">' . mvx_release_notes_html( mvx_relpro_releases( $page->ID ), 'pro-v' ) . '</div>';
	}
);
