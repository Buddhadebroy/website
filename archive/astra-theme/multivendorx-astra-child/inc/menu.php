<?php
/**
 * Menus and mega menus.
 *
 * The header uses WordPress's own Navigation block with the class "mvx-nav" (desktop) or "mvx-nav-mobile".
 * Its links come from Appearance → Menus → location "MultiVendorX header".
 * Every top-level menu item has a "Mega menu" setting: choose a synced pattern. Its content is only edited with
 * Kadence, in Appearance → Patterns. Phones show the same pattern inside the phone menu.
 * Without a mega menu, sub items show as a small dropdown.
 * An icon for a sub item: CSS class "icon-NAME" (turn on CSS Classes under Screen Options).
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

add_action(
	'after_setup_theme',
	function () {
		register_nav_menus( array( 'mvx_header' => __( 'MultiVendorX header', 'multivendorx-child' ) ) );
	}
);

/** Menu items of the header, grouped by parent ID. */
function mvx_menu_items() {
	static $tree = null;
	if ( null === $tree ) {
		$tree      = array();
		$locations = get_nav_menu_locations();
		$items     = empty( $locations['mvx_header'] ) ? array() : wp_get_nav_menu_items( $locations['mvx_header'] );
		foreach ( (array) $items as $item ) {
			$tree[ (int) $item->menu_item_parent ][] = $item;
		}
	}
	return $tree;
}

/** Icon of a menu item, from its "icon-NAME" class. */
function mvx_menu_icon( $item ) {
	foreach ( (array) $item->classes as $class ) {
		if ( 0 === strpos( (string) $class, 'icon-' ) ) {
			return mvx_icon( substr( $class, 5 ) ) . ' ';
		}
	}
	return '';
}

/** Link attributes of a menu item. */
function mvx_menu_link( $item ) {
	return 'href="' . esc_url( $item->url ) . '"' . ( $item->target ? ' target="' . esc_attr( $item->target ) . '" rel="noopener"' : '' );
}

/** Is this menu item the page being shown? */
function mvx_menu_is_current( $item ) {
	return is_singular() && 'post_type' === $item->type && (int) $item->object_id === get_queried_object_id();
}

/** HTML of the mega menu chosen for a menu item, or an empty string. */
function mvx_mega_menu( $item ) {
	$id = (int) get_post_meta( $item->ID, '_mvx_mega', true );
	if ( ! $id || 'wp_block' !== get_post_type( $id ) || 'publish' !== get_post_status( $id ) ) {
		return '';
	}
	return do_shortcode( do_blocks( (string) get_post_field( 'post_content', $id ) ) );
}

/** Desktop menu. */
function mvx_desktop_menu() {
	$tree = mvx_menu_items();
	$out  = '<nav class="nav" aria-label="' . esc_attr__( 'Main', 'multivendorx-child' ) . '">';
	foreach ( $tree[0] ?? array() as $item ) {
		$children = $tree[ $item->ID ] ?? array();
		$panel    = mvx_mega_menu( $item );
		if ( ! $panel && $children ) {
			foreach ( $children as $child ) {
				$panel .= '<a class="mr-i" ' . mvx_menu_link( $child ) . '>' . mvx_menu_icon( $child ) . '<div><b>' . esc_html( $child->title ) . '</b>' . ( $child->description ? '<span>' . esc_html( $child->description ) . '</span>' : '' ) . '</div></a>';
			}
			$panel = '<div class="mega-in mvx-drop">' . $panel . '</div>';
		}
		$on = mvx_menu_is_current( $item );
		foreach ( $children as $child ) {
			$on = $on || mvx_menu_is_current( $child );
		}
		// A link to this page inside the mega menu also marks the item.
		$on = $on || ( $panel && is_singular() && ! is_front_page() && false !== strpos( $panel, 'href="' . esc_url( get_permalink( get_queried_object_id() ) ) . '"' ) );
		$out .= '<div class="item' . ( $panel ? ' has-mega' : '' ) . '"><a class="nl' . ( $on ? ' on' : '' ) . '" ' . mvx_menu_link( $item ) . ( $panel ? ' aria-haspopup="true"' : '' ) . '>'
			. esc_html( $item->title ) . ( $panel ? ' ' . mvx_icon( 'chev' ) : '' ) . '</a>'
			. ( $panel ? '<div class="mega">' . $panel . '</div>' : '' ) . '</div>';
	}
	return $out . '<span class="nav-pill" aria-hidden="true"></span></nav>';
}

/** Phone menu. */
function mvx_mobile_menu() {
	$tree = mvx_menu_items();
	$out  = '';
	foreach ( $tree[0] ?? array() as $item ) {
		$label = mvx_menu_icon( $item ) . esc_html( $item->title );
		$mega  = mvx_mega_menu( $item );
		if ( ! $mega && empty( $tree[ $item->ID ] ) ) {
			$out .= '<a class="d-link" ' . mvx_menu_link( $item ) . '>' . $label . '</a>';
			continue;
		}
		$out .= '<div class="d-acc"><button type="button"><span>' . $label . '</span>' . mvx_icon( 'chev' ) . '</button><div class="d-body' . ( $mega ? ' d-mega' : '' ) . '">' . $mega;
		foreach ( $mega ? array() : $tree[ $item->ID ] as $child ) {
			$out .= '<a ' . mvx_menu_link( $child ) . '>' . mvx_menu_icon( $child ) . esc_html( $child->title ) . '</a>';
		}
		$out .= '</div></div>';
	}
	return $out;
}

/* The Navigation block prints the menu above. */
add_filter(
	'pre_render_block',
	function ( $pre, $block ) {
		if ( null !== $pre || 'core/navigation' !== ( $block['blockName'] ?? '' ) ) {
			return $pre;
		}
		$classes = explode( ' ', $block['attrs']['className'] ?? '' );
		if ( in_array( 'mvx-nav', $classes, true ) ) {
			return mvx_desktop_menu();
		}
		return in_array( 'mvx-nav-mobile', $classes, true ) ? mvx_mobile_menu() : $pre;
	},
	10,
	2
);

/* "Mega menu" setting in Appearance → Menus. */
add_action(
	'wp_nav_menu_item_custom_fields',
	function ( $item_id, $item, $depth ) {
		if ( $depth > 0 ) {
			return;
		}
		$current = (int) get_post_meta( $item_id, '_mvx_mega', true );
		echo '<p class="description description-wide"><label>' . esc_html__( 'Mega menu (a synced pattern)', 'multivendorx-child' ) . '<br><select class="widefat" name="mvx_mega[' . (int) $item_id . ']"><option value="0">' . esc_html__( 'None', 'multivendorx-child' ) . '</option>';
		foreach ( get_posts( array( 'post_type' => 'wp_block', 'numberposts' => 100, 'orderby' => 'title', 'order' => 'ASC' ) ) as $pattern ) {
			echo '<option value="' . (int) $pattern->ID . '"' . selected( $current, $pattern->ID, false ) . '>' . esc_html( $pattern->post_title ) . '</option>';
		}
		echo '</select></label>';
		if ( $current && get_edit_post_link( $current ) ) {
			echo ' <a href="' . esc_url( get_edit_post_link( $current ) ) . '">' . esc_html__( 'Edit this mega menu with Kadence', 'multivendorx-child' ) . '</a>';
		}
		echo '</p>';
	},
	10,
	3
);
add_action(
	'wp_update_nav_menu_item',
	function ( $menu_id, $item_id ) {
		// WordPress has checked the nonce of the menu screen before this runs.
		if ( current_user_can( 'edit_theme_options' ) && isset( $_POST['mvx_mega'][ $item_id ] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
			update_post_meta( $item_id, '_mvx_mega', absint( $_POST['mvx_mega'][ $item_id ] ) ); // phpcs:ignore WordPress.Security.NonceVerification
		}
	},
	10,
	2
);

/** Create a first header menu when the location is empty. Change it in Appearance → Menus. */
function mvx_create_menu() {
	$locations = get_nav_menu_locations();
	if ( ! empty( $locations['mvx_header'] ) && wp_get_nav_menu_object( $locations['mvx_header'] ) ) {
		return;
	}
	$menu = wp_get_nav_menu_object( 'MultiVendorX header' );
	$id   = $menu ? $menu->term_id : wp_create_nav_menu( 'MultiVendorX header' );
	if ( is_wp_error( $id ) ) {
		return;
	}
	if ( ! $menu ) {
		// Title, icon, page, mega menu pattern.
		$items = array(
			array( __( 'Features', 'multivendorx-child' ), 'grid', 'features', '' ),
			array( __( 'Marketplaces', 'multivendorx-child' ), 'store', '', 'mega-marketplaces' ),
			array( __( 'Resources', 'multivendorx-child' ), 'book', '', 'mega-resources' ),
			array( __( 'Pricing', 'multivendorx-child' ), 'tag', 'pricing', '' ),
		);
		foreach ( $items as $item ) {
			$args = array(
				'menu-item-title'   => $item[0],
				'menu-item-classes' => 'icon-' . $item[1],
				'menu-item-status'  => 'publish',
			);
			$page = $item[2] ? get_page_by_path( $item[2] ) : null;
			if ( $page ) {
				$args += array( 'menu-item-type' => 'post_type', 'menu-item-object' => 'page', 'menu-item-object-id' => $page->ID );
			} else {
				$args['menu-item-url'] = '#';
			}
			$item_id = wp_update_nav_menu_item( $id, 0, $args );
			$mega    = $item[3] ? mvx_synced_pattern( $item[3] ) : null;
			if ( $mega && ! is_wp_error( $item_id ) ) {
				update_post_meta( $item_id, '_mvx_mega', $mega->ID );
			}
		}
	}
	$locations['mvx_header'] = $id;
	set_theme_mod( 'nav_menu_locations', $locations );
}
