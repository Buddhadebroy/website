<?php
/**
 * Creates the pages from page-content/, the synced patterns and the menu.
 * Started by the buttons in Customize → MultiVendorX → Create content. Nothing runs by itself.
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

/** Content of a page file: heroes become normal blocks, common sections become links to the synced pattern. */
function mvxt_page_markup( $slug ) {
	$content = mvxt_fill_urls( (string) file_get_contents( MVXT_DIR . '/page-content/' . sanitize_key( $slug ) . '.html' ) ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	return preg_replace_callback(
		'#<!-- wp:pattern \{"slug":"mvxt/(hero|common)-([a-z0-9-]+)"\} /-->#',
		function ( $m ) {
			if ( 'hero' === $m[1] ) {
				return mvxt_pattern_markup( 'heroes', $m[2] );
			}
			$post = mvxt_synced_pattern( $m[2] );
			return $post ? '<!-- wp:block {"ref":' . $post->ID . '} /-->' : mvxt_pattern_markup( 'common', $m[2] );
		},
		$content
	);
}

/** Create the pages in data/pages.json. Returns how many were created or replaced. */
function mvxt_create_pages( $replace = false ) {
	$count = 0;
	foreach ( mvxt_data( 'pages' ) as $slug => $page ) {
		$type     = $page['type'] ?? 'page';
		$existing = get_page_by_path( $slug, OBJECT, $type );
		if ( $existing && ! $replace ) {
			continue;
		}
		$post = array( 'post_content' => mvxt_page_markup( $slug ) );
		if ( $existing ) {
			$post['ID'] = $existing->ID;
			$result     = wp_update_post( wp_slash( $post ), true );
		} else {
			$post  += array(
				'post_type'    => $type,
				'post_name'    => $slug,
				'post_title'   => $page['title'],
				'post_excerpt' => $page['excerpt'] ?? '',
				'post_status'  => $page['status'] ?? 'publish',
			);
			$result = wp_insert_post( wp_slash( $post ), true );
		}
		$count += is_wp_error( $result ) ? 0 : 1;
	}
	return $count;
}

add_action(
	'wp_ajax_mvxt_task',
	function () {
		check_ajax_referer( 'mvxt_task', 'nonce' );
		// The page content has SVG and forms, which only users with unfiltered_html can save.
		if ( ! current_user_can( 'edit_theme_options' ) || ! current_user_can( 'publish_pages' ) || ! current_user_can( 'unfiltered_html' ) ) {
			wp_send_json_error( null, 403 );
		}
		$task = sanitize_key( $_POST['task'] ?? '' );
		if ( 'create' === $task || 'replace' === $task ) {
			mvxt_create_synced_patterns();
			$count = mvxt_create_pages( 'replace' === $task );
			mvxt_create_menu();
			/* translators: %d: number of pages */
			wp_send_json_success( sprintf( __( 'Done. Pages created or replaced: %d.', 'multivendorx-child' ), $count ) );
		}
		if ( 'front' === $task ) {
			$home = get_page_by_path( 'home' );
			if ( ! $home ) {
				wp_send_json_success( __( 'Create the pages first.', 'multivendorx-child' ) );
			}
			update_option( 'show_on_front', 'page' );
			update_option( 'page_on_front', $home->ID );
			wp_send_json_success( __( 'Done. Home is now the front page.', 'multivendorx-child' ) );
		}
		if ( 'release' === $task ) {
			$list = mvxt_rel_refresh();
			/* translators: %s: version number */
			wp_send_json_success( $list ? sprintf( __( 'Done. Latest version: %s.', 'multivendorx-child' ), $list[0]['version'] ) : __( 'No releases were found.', 'multivendorx-child' ) );
		}
		wp_send_json_error( null, 400 );
	}
);
