<?php
/**
 * Sections that are the same on several pages: one synced pattern each ("{{site_name}}: <title>" in
 * Appearance → Patterns). Edit the pattern once and every page that uses it changes.
 *
 * The page code uses such a section as <!-- wp:block {"kitShared":"<key>"} /-->. This file:
 *   - creates the synced patterns from data/shared/<key>.html when the theme is activated (never changed after that)
 *   - fills in the pattern's ID for those blocks, on the site and in the editor (saving the page then stores it)
 *
 * @package {{package}}
 */

defined( 'ABSPATH' ) || exit;

/** The synced pattern made for a shared section, or null. */
function {{prefix}}_shared_post( $key ) {
	$found = get_posts(
		array(
			'post_type'      => 'wp_block',
			'post_status'    => array( 'publish', 'draft', 'private' ),
			'meta_key'       => '_{{prefix}}_shared_key', // phpcs:ignore WordPress.DB.SlowDBQuery
			'meta_value'     => $key, // phpcs:ignore WordPress.DB.SlowDBQuery
			'posts_per_page' => 1,
			'no_found_rows'  => true,
		)
	);
	return $found ? $found[0] : null;
}

/** Shared section key → synced pattern ID, for the ones that exist. */
function {{prefix}}_shared_ids() {
	static $ids = null;
	if ( null === $ids ) {
		$ids = array();
		foreach ( array_keys( {{prefix}}_data( 'shared' ) ) as $key ) {
			$post = {{prefix}}_shared_post( $key );
			if ( $post ) {
				$ids[ $key ] = (int) $post->ID;
			}
		}
	}
	return $ids;
}

/** Create the missing synced patterns. Returns their titles. */
function {{prefix}}_setup_shared() {
	$created = array();
	foreach ( {{prefix}}_data( 'shared' ) as $key => $section ) {
		$file = {{PREFIX}}_DIR . '/data/shared/' . $key . '.html';
		if ( {{prefix}}_shared_post( $key ) || ! file_exists( $file ) ) {
			continue;
		}
		$title = '{{site_name}}: ' . $section['title'];
		$id    = wp_insert_post(
			array(
				'post_type'    => 'wp_block',
				'post_title'   => $title,
				'post_status'  => 'publish',
				'post_content' => wp_slash( (string) file_get_contents( $file ) ), // phpcs:ignore WordPress.WP.AlternativeFunctions
			)
		);
		if ( $id && ! is_wp_error( $id ) ) {
			update_post_meta( $id, '_{{prefix}}_shared_key', $key );
			$created[] = $title;
		}
	}
	return $created;
}

add_action( 'after_switch_theme', '{{prefix}}_setup_shared' );

/* Once, in case the activation ran before everything was loaded. */
add_action(
	'admin_init',
	function () {
		if ( ! get_option( '{{prefix}}_shared_done' ) && current_user_can( 'edit_theme_options' ) ) {
			{{prefix}}_setup_shared();
			update_option( '{{prefix}}_shared_done', 1, false );
		}
	}
);

/* The pattern block accepts the "kitShared" key. */
add_filter(
	'register_block_type_args',
	function ( $args, $name ) {
		if ( 'core/block' === $name ) {
			$args['attributes'] = array_merge( (array) ( $args['attributes'] ?? array() ), array( 'kitShared' => array( 'type' => 'string' ) ) );
		}
		return $args;
	},
	10,
	2
);

/* Site: a pasted page's shared sections point to their synced pattern. */
add_filter(
	'render_block_data',
	function ( $block ) {
		if ( 'core/block' === ( $block['blockName'] ?? '' ) && empty( $block['attrs']['ref'] ) && ! empty( $block['attrs']['kitShared'] ) ) {
			$ids = {{prefix}}_shared_ids();
			$key = (string) $block['attrs']['kitShared'];
			if ( isset( $ids[ $key ] ) ) {
				$block['attrs']['ref'] = $ids[ $key ];
			}
		}
		return $block;
	}
);

/* Editor: the same, so the pattern shows (and saving the page stores its ID). */
add_action(
	'enqueue_block_editor_assets',
	function () {
		wp_add_inline_script( '{{prefix}}-kit-editor', 'window.{{PREFIX}}_SHARED=' . wp_json_encode( (object) {{prefix}}_shared_ids() ) . ';', 'before' );
	},
	20
);
