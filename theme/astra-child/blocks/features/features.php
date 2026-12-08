<?php
/**
 * Feature List block (<slug>/features): a brand's features, read from brands/<slug>/features.json, in the brand's
 * feature-list design (.flx: area menu, who-uses-it / plan / search filters; the brand's site.js runs the filters).
 *
 * features.json: a list of features
 *   [ { marketplace, title, description, image, build_for [admin|store|customer], price free|premium, module,
 *       docs_link, list_items [] } ]
 * The areas (menu, sections) are made from "marketplace": named as written, in the order they first appear, with an
 * icon picked from words in the name (astra_child_features_icon).
 *
 * Counts for page text: [<prefix>_features_count of="all|free|premium|areas|admin|store|customer"].
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/** brands/<slug>/features.json as an array (cached), or null when the brand has none. */
function astra_child_features_data( $slug ) {
	static $cache = array();
	if ( ! array_key_exists( $slug, $cache ) ) {
		$file           = get_stylesheet_directory() . '/brands/' . sanitize_key( $slug ) . '/features.json';
		$data           = is_readable( $file ) ? json_decode( (string) file_get_contents( $file ), true ) : null; // phpcs:ignore WordPress.WP.AlternativeFunctions
		$cache[ $slug ] = is_array( $data ) && $data ? array( 'features' => array_values( $data ) ) : null;
	}
	return $cache[ $slug ];
}

/** Features grouped by area, in first-seen order: name => list. */
function astra_child_features_grouped( array $data ) {
	$out = array();
	foreach ( (array) $data['features'] as $f ) {
		$out[ (string) ( $f['marketplace'] ?? 'Other' ) ][] = $f;
	}
	return $out;
}

/**
 * The icon of a name, the same wherever the name is shown (filter button, card tag, area menu, section heading):
 * a role or plan by its key, an area by words in its name ("Shipping management" → truck), else "layers".
 */
function astra_child_features_icon( $name ) {
	$keys = array(
		'everyone' => 'users',
		'admin'    => 'shield',
		'store'    => 'store',
		'customer' => 'user',
		'plans'    => 'list',
		'free'     => 'tag',
		'premium'  => 'sparkle',
	);
	if ( isset( $keys[ $name ] ) ) {
		return $keys[ $name ];
	}
	$icons = array(
		'commission'   => 'percent',
		'membership'   => 'crown',
		'refund'       => 'refresh',
		'analytic'     => 'chart',
		'report'       => 'chart',
		'order'        => 'cart',
		'invoic'       => 'file',
		'payment'      => 'card',
		'payout'       => 'card',
		'product'      => 'box',
		'shipping'     => 'truck',
		'privacy'      => 'lock',
		'visibility'   => 'lock',
		'component'    => 'layers',
		'types'        => 'grid',
		'store'        => 'building',
		'operation'    => 'store',
	);
	foreach ( $icons as $word => $icon ) {
		if ( false !== stripos( $name, $word ) ) {
			return $icon;
		}
	}
	return 'layers';
}

/** The icon of a name, as SVG (the brand's sprite). */
function astra_child_features_icon_html( $name ) {
	return astra_child_sprite_icon( astra_child_features_icon( $name ) );
}

/** Counts: all, free, premium, areas, and one per role. */
function astra_child_features_counts( array $data ) {
	$n = array(
		'all'     => count( $data['features'] ),
		'free'    => 0,
		'premium' => 0,
		'areas'   => count( astra_child_features_grouped( $data ) ),
	);
	foreach ( $data['features'] as $f ) {
		$price       = (string) ( $f['price'] ?? '' );
		$n[ $price ] = ( $n[ $price ] ?? 0 ) + 1;
		foreach ( (array) ( $f['build_for'] ?? array() ) as $role ) {
			$n[ $role ] = ( $n[ $role ] ?? 0 ) + 1;
		}
	}
	return $n;
}

/** Role label: store → Store. */
function astra_child_features_role( $role ) {
	return ucfirst( (string) $role );
}

/** One feature card. */
function astra_child_features_card( array $f, $images ) {
	$price = 'premium' === ( $f['price'] ?? '' ) ? 'premium' : 'free';
	$roles = array_values( array_filter( array_map( 'sanitize_key', (array) ( $f['build_for'] ?? array() ) ) ) );
	$html  = '<li class="fl-f" data-p="' . esc_attr( $price ) . '" data-r="' . esc_attr( implode( ' ', $roles ) ) . '"><div class="fl-fb">';
	$html .= '<h3>' . esc_html( $f['title'] ?? '' ) . ' <span class="fl-tag ' . ( 'free' === $price ? 'fl-free' : 'fl-pro' ) . '">' . astra_child_features_icon_html( $price ) . ( 'free' === $price ? 'Free' : 'Pro' ) . '</span></h3>';
	if ( ! empty( $f['description'] ) ) {
		$html .= '<p>' . esc_html( $f['description'] ) . '</p>';
	}
	$items = array_filter( (array) ( $f['list_items'] ?? array() ) );
	if ( $items ) {
		$html .= '<ul class="fl-items">';
		foreach ( $items as $item ) {
			$html .= '<li>' . esc_html( $item ) . '</li>';
		}
		$html .= '</ul>';
	}
	if ( $images && ! empty( $f['image'] ) ) {
		$html .= '<figure class="fl-img"><img src="' . esc_url( $f['image'] ) . '" alt="' . esc_attr( $f['title'] ?? '' ) . '" loading="lazy" decoding="async"></figure>';
	}
	$html .= '</div><div class="fl-fm">';
	if ( $roles ) {
		$html .= '<span class="fl-roles" aria-label="Used by">';
		foreach ( $roles as $role ) {
			$html .= '<span class="fl-r">' . astra_child_features_icon_html( $role ) . esc_html( astra_child_features_role( $role ) ) . '</span>';
		}
		$html .= '</span>';
	}
	if ( ! empty( $f['module'] ) ) {
		$html .= '<span class="fl-mod">Module: <b>' . esc_html( $f['module'] ) . '</b></span>';
	}
	if ( ! empty( $f['docs_link'] ) ) {
		$html .= '<a class="fl-doc" href="' . esc_url( $f['docs_link'] ) . '" target="_blank" rel="noopener">Read docs ' . astra_child_sprite_icon( 'arrow' ) . '</a>';
	}
	return $html . '</div></li>';
}

/** The block's HTML for a brand. */
function astra_child_features_render( $slug, array $attributes, $wrapper ) {
	$data = astra_child_features_data( $slug );
	if ( ! $data ) {
		return '';
	}
	$filters = ! isset( $attributes['showFilters'] ) || $attributes['showFilters'];
	$images  = ! empty( $attributes['showImages'] ); // Off by default: turn on once the image links work.
	$groups  = astra_child_features_grouped( $data );
	$n       = astra_child_features_counts( $data );
	$ids     = array();
	foreach ( array_keys( $groups ) as $name ) {
		$ids[ $name ] = sanitize_title( $name );
	}

	$html = '<section ' . $wrapper . ' data-fl><div class="wrap">';
	if ( $filters ) {
		$html .= '<div class="fl-bar"><div class="fl-grp"><span class="fl-lbl">Who uses it</span><div class="fl-seg" role="group" aria-label="Who uses it">';
		$html .= '<button type="button" class="on" data-fl-r="all">' . astra_child_features_icon_html( 'everyone' ) . 'Everyone<em>' . (int) $n['all'] . '</em></button>';
		foreach ( array( 'admin', 'store', 'customer' ) as $role ) {
			if ( ! empty( $n[ $role ] ) ) {
				$html .= '<button type="button" data-fl-r="' . esc_attr( $role ) . '">' . astra_child_features_icon_html( $role ) . esc_html( astra_child_features_role( $role ) ) . '<em>' . (int) $n[ $role ] . '</em></button>';
			}
		}
		$html .= '</div></div>';
		$html .= '<div class="fl-grp"><span class="fl-lbl">Plan</span><div class="fl-seg" role="group" aria-label="Plan"><button type="button" class="on" data-fl-p="all">' . astra_child_features_icon_html( 'plans' ) . 'All</button><button type="button" data-fl-p="free">' . astra_child_features_icon_html( 'free' ) . 'Free</button><button type="button" data-fl-p="premium">' . astra_child_features_icon_html( 'premium' ) . 'Pro</button></div></div>';
		$html .= '<label class="fl-q">' . astra_child_sprite_icon( 'search' ) . '<input type="search" placeholder="Search features" data-fl-q aria-label="Search features"></label></div>';
		$html .= '<p class="fl-count" aria-live="polite">Showing <b data-fl-total>' . (int) $n['all'] . '</b> of ' . (int) $n['all'] . ' features</p>';
	}
	$html .= '<div class="fl-g"><nav class="fl-nav" aria-label="Feature areas"><span class="fl-lbl">Areas</span>';
	foreach ( $groups as $name => $list ) {
		$html .= '<a href="#' . esc_attr( $ids[ $name ] ) . '"><span class="fl-nl">' . astra_child_features_icon_html( $name ) . esc_html( $name ) . '</span><em data-fl-n>' . count( $list ) . '</em></a>';
	}
	$html .= '</nav><div class="fl-main">';
	foreach ( $groups as $name => $list ) {
		$c     = count( $list );
		$html .= '<section class="fl-s" id="' . esc_attr( $ids[ $name ] ) . '"><header class="fl-sh"><span class="fl-si">' . astra_child_features_icon_html( $name ) . '</span>';
		$html .= '<div><h2>' . esc_html( $name ) . '</h2></div>';
		$html .= '<small class="fl-sc"><b data-fl-n>' . $c . '</b> <span data-fl-w>' . ( 1 === $c ? 'feature' : 'features' ) . '</span></small></header><ol class="fl-list">';
		foreach ( $list as $f ) {
			$html .= astra_child_features_card( (array) $f, $images );
		}
		$html .= '</ol></section>';
	}
	$html .= '<div class="fl-empty" hidden><p>No features match.</p><button type="button" class="btn btn-ghost" data-fl-reset>Clear filters</button></div>';
	return $html . '</div></div></div></section>';
}

/* [<prefix>_features_count of="free"]: a count for the page text (hero, call to action), so it follows the JSON. */
add_action(
	'init',
	static function () {
		foreach ( astra_child_brands() as $slug => $brand ) {
			if ( ! astra_child_features_data( $slug ) ) {
				continue;
			}
			add_shortcode(
				$brand['prefix'] . '_features_count',
				static function ( $atts ) use ( $slug ) {
					$of = sanitize_key( ( (array) $atts )['of'] ?? 'all' );
					return (string) (int) ( astra_child_features_counts( astra_child_features_data( $slug ) )[ $of ] ?? 0 );
				}
			);
		}
	}
);
