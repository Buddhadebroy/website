<?php
/**
 * CatalogX only.
 *
 * Release notes pages (CatalogX and CatalogX Pro): the card in the hero ("release-notes-1", "pro-release-notes-1") shows
 * the newest version, its date and the latest changes from the Release Notes block of the same page, so it changes by
 * itself with every release. Without that list the card keeps its own text (graphic.php).
 *
 * The old Releases page (/releases/) opens the CatalogX Pro release notes.
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/** The settings of the first Release Notes block in a list of blocks, or null. */
function astra_child_cx_release_block( $blocks ) {
	foreach ( $blocks as $b ) {
		if ( 'astra-child/release-notes' === $b['blockName'] ) {
			return $b['attrs'];
		}
		$found = astra_child_cx_release_block( $b['innerBlocks'] );
		if ( null !== $found ) {
			return $found;
		}
	}
	return null;
}

/** The card's HTML from a list of versions (newest first), or ''. */
function astra_child_cx_release_card( $name, $list ) {
	$compat  = array();
	$changes = '';
	$n       = 0;
	foreach ( $list as $r ) {
		$here = array();
		foreach ( $r['items'] as $item ) {
			if ( preg_match( '/^Compatib\w+\s+(?:with|of|for)\s+(.+?)\.?$/iu', $item['text'], $m ) ) {
				$here[] = $m[1];
				continue;
			}
			if ( $n >= 4 ) {
				continue;
			}
			++$n;
			$label = $item['label'];
			$class = array(
				'added'    => 'add',
				'improved' => preg_match( '/^(?:enhance|improve)/i', $label ) ? 'enh' : 'upd',
				'fixed'    => 'fix',
				'security' => 'sec',
			)[ $item['type'] ] ?? 'upd';
			if ( preg_match( '/^security\b/i', $item['text'] ) ) {
				$label = __( 'Security', 'astra-child' );
				$class = 'sec';
			}
			// Plain text without the ticket number, cut at a word.
			$text = trim( preg_replace( array( '/\[([^\]]+)\]\([^)]*\)/', '/[`*]/', '/\s*#\d+\s*$/' ), array( '$1', '', '' ), $item['text'] ) );
			if ( mb_strlen( $text ) > 70 ) {
				$text = preg_replace( '/[\s,;:.]+\S*$/u', '', mb_substr( $text, 0, 68 ) ) . '…';
			}
			$changes .= '<li><span class="rn-t ' . $class . '">' . esc_html( $label ) . '</span><span>' . esc_html( $text ) . '</span><em>' . esc_html( $r['version'] ) . '</em></li>';
		}
		$compat = $compat ? $compat : $here;
	}
	if ( ! $changes ) {
		return '';
	}
	$new  = $list[0];
	$time = $new['date'] ? strtotime( $new['date'] . ' UTC' ) : 0;
	$icon = static function ( $id ) {
		return '<svg class="i" aria-hidden="true"><use href="#' . $id . '"/></svg>';
	};
	return '<div class="rn-now"><div class="rn-now-hd"><span class="ico">' . $icon( 'sparkle' ) . '</span><div><b>' . esc_html( $name . ' ' . $new['version'] ) . '</b>'
		. ( $time ? '<small>' . esc_html( 'Released ' . wp_date( 'M j, Y', $time, new DateTimeZone( 'UTC' ) ) ) . '</small>' : '' ) . '</div><em class="pill ok">Latest</em></div>'
		. ( $compat ? '<div class="rn-now-ok">' . $icon( 'check' ) . ' ' . esc_html( 'Compatible with ' . implode( ' · ', $compat ) ) . '</div>' : '' )
		. '<b class="rn-now-t">Recent changes</b><ul>' . $changes . '</ul></div>';
}

add_filter(
	'render_block_catalogx/graphic',
	static function ( $html, $block ) {
		$names = array(
			'release-notes-1'     => 'CatalogX',
			'pro-release-notes-1' => 'CatalogX Pro',
		);
		$name  = $names[ $block['attrs']['name'] ?? '' ] ?? '';
		$post  = '' !== $name ? get_post() : null;
		$a     = $post ? astra_child_cx_release_block( parse_blocks( $post->post_content ) ) : null;
		if ( null === $a || ! function_exists( 'astra_child_releases' ) ) {
			return $html;
		}
		// The same call as the block's own, so both read one saved copy.
		$list = 'text' === ( $a['source'] ?? 'link' )
			? astra_child_release_parse( (string) ( $a['notes'] ?? '' ) )
			: astra_child_releases( (string) ( $a['url'] ?? '' ), trim( (string) ( $a['plugin'] ?? '' ) ), $a['cacheHours'] ?? 6 );
		$card = $list ? astra_child_cx_release_card( $name, $list ) : '';
		// The outer element (.rn-art, with the block's classes) stays; only the card in it is new.
		return $card && preg_match( '#^\s*(<div[^>]*>).*(</div>)\s*$#s', $html, $m ) ? $m[1] . $card . $m[2] : $html;
	},
	10,
	2
);

/**
 * /releases/ is the old Releases page: the same notes are on /pro-release-notes/. By address, so it also works when the
 * old page is in the bin. Only while the new page is published.
 */
add_action(
	'template_redirect',
	static function () {
		$path = (string) wp_parse_url( isset( $_SERVER['REQUEST_URI'] ) ? esc_url_raw( wp_unslash( $_SERVER['REQUEST_URI'] ) ) : '', PHP_URL_PATH );
		$home = (string) wp_parse_url( home_url( '/' ), PHP_URL_PATH );
		if ( untrailingslashit( $path ) !== untrailingslashit( $home ) . '/releases' || is_preview() ) {
			return;
		}
		$page = get_page_by_path( 'pro-release-notes' );
		if ( $page && 'publish' === $page->post_status ) {
			wp_safe_redirect( get_permalink( $page ), 301 );
			exit;
		}
	},
	1
);
