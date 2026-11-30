<?php
/**
 * Pro release notes: typed in the Kadence editor, shown like the free release notes.
 *
 * Each version is a Section with the class "rel", inside a Section with the class "mvxt-relpro":
 *   text with class rel-ver (1.2.0), text with class rel-date (3 November 2026),
 *   and a list with one change per line ("Added - …", "Fixed - …", "Updated - …").
 * New version: insert the pattern "Pro release: one version" at the top of the list.
 *
 * Shortcode for other pages: [mvxt_release_notes_pro page="release-notes-pro"].
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

/** Text of the first element with this class inside $node. */
function mvxt_relpro_text( DOMXPath $xp, DOMNode $node, $class ) {
	$n = $xp->query( './/*[contains(concat(" ", normalize-space(@class), " "), " ' . $class . ' ")]', $node );
	return $n->length ? trim( preg_replace( '/\s+/u', ' ', $n->item( 0 )->textContent ) ) : '';
}

/** Markup of the "mvxt-relpro" Section → releases in the same shape as mvxt_releases(). */
function mvxt_relpro_parse( $html ) {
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
		$ver = preg_replace( '/^\s*(version|v)\s*/i', '', mvxt_relpro_text( $xp, $rel, 'rel-ver' ) );
		if ( '' === $ver ) {
			continue;
		}
		$items = array();
		foreach ( $xp->query( './/li', $rel ) as $li ) {
			$line = trim( preg_replace( '/\s+/u', ' ', $li->textContent ) );
			if ( '' !== $line ) {
				$items[] = mvxt_rel_item( $line ); // same types and labels as the free page
			}
		}
		$out[] = array(
			'version' => $ver,
			'time'    => mvxt_rel_time( mvxt_relpro_text( $xp, $rel, 'rel-date' ) ),
			'items'   => $items,
		);
	}
	return $out;
}

/** The "mvxt-relpro" block of a page's content (searched through nested blocks), or null. */
function mvxt_relpro_find_block( $blocks ) {
	foreach ( (array) $blocks as $b ) {
		$cls = isset( $b['attrs']['className'] ) ? ' ' . $b['attrs']['className'] . ' ' : '';
		if ( false !== strpos( $cls, ' mvxt-relpro ' ) ) {
			return $b;
		}
		if ( ! empty( $b['innerBlocks'] ) ) {
			$f = mvxt_relpro_find_block( $b['innerBlocks'] );
			if ( $f ) {
				return $f;
			}
		}
	}
	return null;
}

/** Releases typed on a page (newest first, as in the editor). */
function mvxt_relpro_releases( $post_id = 0 ) {
	$content = (string) get_post_field( 'post_content', $post_id ? $post_id : get_queried_object_id() );
	$b       = false !== strpos( $content, 'mvxt-relpro' ) ? mvxt_relpro_find_block( parse_blocks( $content ) ) : null;
	return $b ? mvxt_relpro_parse( serialize_block( $b ) ) : array();
}

/* On the site, the Section shows in the same design as the free release notes. */
add_filter(
	'render_block',
	function ( $html, $block ) {
		if ( 'kadence/column' !== $block['blockName'] || is_admin() || wp_is_json_request() ) {
			return $html;
		}
		$cls = isset( $block['attrs']['className'] ) ? ' ' . $block['attrs']['className'] . ' ' : '';
		if ( false === strpos( $cls, ' mvxt-relpro ' ) ) {
			return $html;
		}
		$rel = mvxt_relpro_parse( $html );
		return $rel ? '<div class="mvxt-release-notes">' . mvxt_release_notes_html( $rel, 'pro-v' ) . '</div>' : $html;
	},
	20,
	2
);

add_shortcode(
	'mvxt_release_notes_pro',
	function ( $atts ) {
		$atts = shortcode_atts( array( 'page' => 'release-notes-pro' ), $atts );
		$page = get_page_by_path( $atts['page'] );
		if ( ! $page || 'publish' !== $page->post_status ) {
			return '';
		}
		mvxt_release_assets();
		return '<div class="mvxt-release-notes">' . mvxt_release_notes_html( mvxt_relpro_releases( $page->ID ), 'pro-v' ) . '</div>';
	}
);
