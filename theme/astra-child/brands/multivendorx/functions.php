<?php
/**
 * MultiVendorX: small fixes that need PHP. Loaded only when MultiVendorX is the selected brand (inc/setup.php).
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/*
 * Kadence prints the CSS of blocks inside a synced pattern (the pricing plans, the testimonials) as a <style> tag before
 * each block. Those tags sit between the boxes, so the site CSS that counts boxes (:first-child, "+") missed them: the
 * pricing plans got lines the website does not have. They are joined into one <style> at the start of the page content.
 */
add_filter(
	'the_content',
	static function ( $html ) {
		if ( is_admin() || is_feed() || ! is_string( $html ) || ! in_the_loop() || ! is_main_query() || false === strpos( $html, '<style>' ) ) {
			return $html;
		}
		$css = '';
		$out = preg_replace_callback(
			'#<style>([^<]*)</style>\s*#',
			static function ( $m ) use ( &$css ) {
				if ( ! preg_match( '/\.(?:kadence-|kb-|kt-|wp-block-kadence-)/', $m[1] ) ) {
					return $m[0];
				}
				$css .= $m[1];
				return '';
			},
			$html
		);
		return null === $out || '' === $css ? $html : '<style>' . $css . '</style>' . $out;
	},
	9999
);

/*
 * Subscription marketplace, the message to sellers: "[products]" is example text there, but also a WooCommerce
 * shortcode, which printed the shop's products. Doubled brackets print it as text.
 */
add_filter(
	'the_content',
	static function ( $html ) {
		return is_string( $html ) ? str_replace( 'subscribe to [products] from', 'subscribe to [[products]] from', $html ) : $html;
	},
	10
);

/* Main menu: "Marketplaces" and "Resources" are marked as current on the pages of their mega menus, as on the website. */
add_filter(
	'wp_nav_menu_objects',
	static function ( $items ) {
		if ( is_page() ) {
			$slug = (string) get_post_field( 'post_name', get_queried_object_id() );
		} else {
			$slug = is_home() || is_singular( 'post' ) ? 'blog' : '';
		}
		$resources = array( 'about-us', 'affiliates', 'blog', 'brand-assets', 'community', 'contact-us', 'external-contributors', 'list-of-shortcodes', 'migration', 'release-notes', 'support', 'third-party-themes' );
		$title     = preg_match( '/-marketplace$/', $slug ) ? 'marketplaces' : ( in_array( $slug, $resources, true ) ? 'resources' : '' );
		if ( $title ) {
			foreach ( $items as $item ) {
				if ( ! (int) $item->menu_item_parent && strtolower( trim( wp_strip_all_tags( $item->title ) ) ) === $title ) {
					$item->current_item_ancestor = true;
					$item->classes[]             = 'current-menu-ancestor';
				}
			}
		}
		return $items;
	}
);

/* Menu links: the addresses replaced in the content (brand.json "links" → "replace") are replaced in the menus too. */
add_filter(
	'nav_menu_link_attributes',
	static function ( $atts ) {
		$replace = (array) ( astra_child_links()['replace'] ?? array() );
		$href    = trim( (string) ( $atts['href'] ?? '' ) );
		if ( isset( $replace[ $href ] ) ) {
			$atts['href'] = astra_child_link_url( $replace[ $href ] );
		}
		return $atts;
	}
);

/* Single links with a missing or wrong address: page or post slug => link text => ( the address it has now, the right one ). */
add_filter(
	'the_content',
	static function ( $html ) {
		$fixes = array(
			'list-of-shortcodes' => array( 'Hire Experts!' => array( '/support/', '/custom-development/' ) ),
			'contact-us'         => array( 'Hire Experts' => array( '/support/', '/custom-development/' ) ),
			'work-board'         => array( 'Store Deactivation documentation' => array( '/docs/knowledgebase/coupon-management/', '/docs/knowledgebase/vendor-account-deactivation-flow/' ) ),
			'etsy-airbnb-fiverr-which-marketplace-model-should-you-actually-build' => array( 'Build Your Marketplace with MultiVendorX' => array( '', '/pricing/' ) ),
		);
		$list  = $fixes[ (string) get_post_field( 'post_name', get_the_ID() ) ] ?? array();
		if ( ! $list || ! is_string( $html ) ) {
			return $html;
		}
		$out = preg_replace_callback(
			'#<a\b[^>]*>(?:(?!</a>).)*</a>#s',
			static function ( $m ) use ( $list ) {
				$text = trim( wp_strip_all_tags( $m[0] ) );
				if ( ! isset( $list[ $text ] ) ) {
					return $m[0];
				}
				$tag = new WP_HTML_Tag_Processor( $m[0] );
				$tag->next_tag( 'a' );
				$href = str_replace( untrailingslashit( home_url() ), '', (string) $tag->get_attribute( 'href' ) );
				if ( $href !== $list[ $text ][0] ) {
					return $m[0]; // Changed in the editor: that link wins.
				}
				$tag->set_attribute( 'href', home_url( $list[ $text ][1] ) );
				return $tag->get_updated_html();
			},
			$html
		);
		return null === $out ? $html : $out;
	},
	10000
);
