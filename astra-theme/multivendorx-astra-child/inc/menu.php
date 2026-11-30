<?php
/**
 * Menus and mega menus.
 *
 * The header uses WordPress's own Navigation block with the class "mvxt-nav" (desktop) or "mvxt-nav-mobile".
 * Its links come from Appearance → Menus → location "MultiVendorX header".
 * Every top-level menu item has a "Mega menu" setting: choose a synced pattern, which you edit with Kadence.
 * On phones the item's sub items are listed instead. Without a mega menu, sub items show as a small dropdown.
 * An icon for a sub item: CSS class "icon-NAME" (turn on CSS Classes under Screen Options).
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

add_action(
	'after_setup_theme',
	function () {
		register_nav_menus( array( 'mvxt_header' => __( 'MultiVendorX header', 'multivendorx-child' ) ) );
	}
);

/** Menu items of the header, grouped by parent ID. */
function mvxt_menu_items() {
	static $tree = null;
	if ( null === $tree ) {
		$tree      = array();
		$locations = get_nav_menu_locations();
		$items     = empty( $locations['mvxt_header'] ) ? array() : wp_get_nav_menu_items( $locations['mvxt_header'] );
		foreach ( (array) $items as $item ) {
			$tree[ (int) $item->menu_item_parent ][] = $item;
		}
	}
	return $tree;
}

/** Icon of a menu item, from its "icon-NAME" class. */
function mvxt_menu_icon( $item ) {
	foreach ( (array) $item->classes as $class ) {
		if ( 0 === strpos( (string) $class, 'icon-' ) ) {
			return mvxt_icon( substr( $class, 5 ) ) . ' ';
		}
	}
	return '';
}

/** Link attributes of a menu item. */
function mvxt_menu_link( $item ) {
	return 'href="' . esc_url( $item->url ) . '"' . ( $item->target ? ' target="' . esc_attr( $item->target ) . '" rel="noopener"' : '' );
}

/** Is this menu item the page being shown? */
function mvxt_menu_is_current( $item ) {
	return is_singular() && 'post_type' === $item->type && (int) $item->object_id === get_queried_object_id();
}

/** Desktop menu. */
function mvxt_desktop_menu() {
	$tree = mvxt_menu_items();
	$out  = '<nav class="nav" aria-label="' . esc_attr__( 'Main', 'multivendorx-child' ) . '">';
	foreach ( $tree[0] ?? array() as $item ) {
		$children = $tree[ $item->ID ] ?? array();
		$mega     = (int) get_post_meta( $item->ID, '_mvxt_mega', true );
		$panel    = '';
		if ( $mega && 'wp_block' === get_post_type( $mega ) && 'publish' === get_post_status( $mega ) ) {
			$panel = do_shortcode( do_blocks( (string) get_post_field( 'post_content', $mega ) ) );
		} elseif ( $children ) {
			foreach ( $children as $child ) {
				$panel .= '<a class="mr-i" ' . mvxt_menu_link( $child ) . '>' . mvxt_menu_icon( $child ) . '<div><b>' . esc_html( $child->title ) . '</b>' . ( $child->description ? '<span>' . esc_html( $child->description ) . '</span>' : '' ) . '</div></a>';
			}
			$panel = '<div class="mega-in mvxt-drop">' . $panel . '</div>';
		}
		$on = mvxt_menu_is_current( $item );
		foreach ( $children as $child ) {
			$on = $on || mvxt_menu_is_current( $child );
		}
		$out .= '<div class="item' . ( $panel ? ' has-mega' : '' ) . '"><a class="nl' . ( $on ? ' on' : '' ) . '" ' . mvxt_menu_link( $item ) . ( $panel ? ' aria-haspopup="true"' : '' ) . '>'
			. esc_html( $item->title ) . ( $panel ? ' ' . mvxt_icon( 'chev' ) : '' ) . '</a>'
			. ( $panel ? '<div class="mega">' . $panel . '</div>' : '' ) . '</div>';
	}
	return $out . '<span class="nav-pill" aria-hidden="true"></span></nav>';
}

/** Phone menu. */
function mvxt_mobile_menu() {
	$tree = mvxt_menu_items();
	$out  = '';
	foreach ( $tree[0] ?? array() as $item ) {
		$label = mvxt_menu_icon( $item ) . esc_html( $item->title );
		if ( empty( $tree[ $item->ID ] ) ) {
			$out .= '<a class="d-link" ' . mvxt_menu_link( $item ) . '>' . $label . '</a>';
			continue;
		}
		$out .= '<div class="d-acc"><button type="button"><span>' . $label . '</span>' . mvxt_icon( 'chev' ) . '</button><div class="d-body">';
		foreach ( $tree[ $item->ID ] as $child ) {
			$out .= '<a ' . mvxt_menu_link( $child ) . '>' . mvxt_menu_icon( $child ) . esc_html( $child->title ) . '</a>';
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
		if ( in_array( 'mvxt-nav', $classes, true ) ) {
			return mvxt_desktop_menu();
		}
		return in_array( 'mvxt-nav-mobile', $classes, true ) ? mvxt_mobile_menu() : $pre;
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
		$current = (int) get_post_meta( $item_id, '_mvxt_mega', true );
		echo '<p class="description description-wide"><label>' . esc_html__( 'Mega menu (a synced pattern)', 'multivendorx-child' ) . '<br><select class="widefat" name="mvxt_mega[' . (int) $item_id . ']"><option value="0">' . esc_html__( 'None', 'multivendorx-child' ) . '</option>';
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
		if ( current_user_can( 'edit_theme_options' ) && isset( $_POST['mvxt_mega'][ $item_id ] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
			update_post_meta( $item_id, '_mvxt_mega', absint( $_POST['mvxt_mega'][ $item_id ] ) ); // phpcs:ignore WordPress.Security.NonceVerification
		}
	},
	10,
	2
);

/** Create the header menu from data/menu.json when the location is empty. */
function mvxt_create_menu() {
	$locations = get_nav_menu_locations();
	if ( ! empty( $locations['mvxt_header'] ) && wp_get_nav_menu_object( $locations['mvxt_header'] ) ) {
		return;
	}
	$menu = wp_get_nav_menu_object( 'MultiVendorX header' );
	$id   = $menu ? $menu->term_id : wp_create_nav_menu( 'MultiVendorX header' );
	if ( is_wp_error( $id ) ) {
		return;
	}
	if ( ! $menu ) {
		mvxt_add_menu_items( $id, mvxt_data( 'menu' ), 0 );
	}
	$locations['mvxt_header'] = $id;
	set_theme_mod( 'nav_menu_locations', $locations );
}

/** Add menu items and their sub items. */
function mvxt_add_menu_items( $menu_id, $items, $parent ) {
	foreach ( $items as $item ) {
		$args = array(
			'menu-item-title'     => $item['title'],
			'menu-item-classes'   => isset( $item['icon'] ) ? 'icon-' . $item['icon'] : '',
			'menu-item-parent-id' => $parent,
			'menu-item-status'    => 'publish',
		);
		$page = empty( $item['page'] ) ? null : get_page_by_path( $item['page'] );
		if ( $page ) {
			$args += array( 'menu-item-type' => 'post_type', 'menu-item-object' => 'page', 'menu-item-object-id' => $page->ID );
		} else {
			$args['menu-item-url'] = empty( $item['page'] ) ? '#' : home_url( '/' . $item['page'] . '/' );
		}
		$id = wp_update_nav_menu_item( $menu_id, 0, $args );
		if ( is_wp_error( $id ) ) {
			continue;
		}
		$mega = empty( $item['mega'] ) ? null : mvxt_synced_pattern( $item['mega'] );
		if ( $mega ) {
			update_post_meta( $id, '_mvxt_mega', $mega->ID );
		}
		mvxt_add_menu_items( $menu_id, $item['children'] ?? array(), $id );
	}
}
