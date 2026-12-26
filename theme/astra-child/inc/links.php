<?php
/**
 * Links a brand lists in its brand.json "links" (optional; a brand without it is not touched):
 *
 *   "buttons": { "Contact Support": "/contact-us/" }  a Kadence button with this text whose link is "#" gets this link.
 *                                                     A link set in the editor always wins.
 *   "replace": { "https://old/": "/new/" }            a link in the content with exactly this address goes to the new one.
 *   "blog":    "/blog/"                               the blog's address in blog posts when no posts page is set in
 *                                                     Settings → Reading.
 *
 * Addresses starting with "/" are on this site.
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/** The selected brand's "links" from its brand.json. */
function astra_child_links() {
	static $links = null;
	if ( null === $links ) {
		$file  = ( astra_child_brands()[ astra_child_active_brand() ]['dir'] ?? '' ) . '/brand.json';
		$meta  = is_readable( $file ) ? json_decode( (string) file_get_contents( $file ), true ) : array(); // phpcs:ignore WordPress.WP.AlternativeFunctions
		$links = (array) ( $meta['links'] ?? array() );
	}
	return $links;
}

/** A listed address as a full one. */
function astra_child_link_url( $url ) {
	return '/' === substr( (string) $url, 0, 1 ) ? home_url( $url ) : (string) $url;
}

/** The blog's address: the posts page, else the brand's "blog" link, else the home page. */
function astra_child_blog_url() {
	$page = (int) get_option( 'page_for_posts' );
	return $page ? get_permalink( $page ) : astra_child_link_url( astra_child_links()['blog'] ?? '/' );
}

add_filter(
	'render_block',
	static function ( $html, $block ) {
		$links = astra_child_links();
		if ( ! $links || is_admin() || false === stripos( (string) $html, '<a' ) ) {
			return $html;
		}
		$fill = '';
		if ( 'kadence/singlebtn' === ( $block['blockName'] ?? '' ) && ! empty( $links['buttons'] ) ) {
			$text = preg_replace( '/<(style|svg)\b.*?<\/\1>/is', '', $html );
			$text = trim( preg_replace( '/\s+/u', ' ', html_entity_decode( preg_replace( '/<[^>]+>/', ' ', $text ), ENT_QUOTES, 'UTF-8' ) ) );
			$fill = (string) ( $links['buttons'][ $text ] ?? '' );
		}
		$replace = array_filter(
			(array) ( $links['replace'] ?? array() ),
			static fn( $old ) => false !== strpos( $html, (string) $old ),
			ARRAY_FILTER_USE_KEY
		);
		if ( '' === $fill && ! $replace ) {
			return $html;
		}
		$tags = new WP_HTML_Tag_Processor( $html );
		while ( $tags->next_tag( 'a' ) ) {
			$href = $tags->get_attribute( 'href' );
			$href = is_string( $href ) ? trim( $href ) : '';
			if ( '' !== $fill && ( '' === $href || '#' === $href ) ) {
				$tags->set_attribute( 'href', astra_child_link_url( $fill ) );
				$tags->remove_attribute( 'role' ); // Kadence marks a button without a link as role="button".
			} elseif ( isset( $replace[ $href ] ) ) {
				$tags->set_attribute( 'href', astra_child_link_url( $replace[ $href ] ) );
			}
		}
		return $tags->get_updated_html();
	},
	20,
	2
);
