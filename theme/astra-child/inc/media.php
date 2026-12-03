<?php
/**
 * Site images live in the Media Library, not in the theme.
 *
 * The Kadence code links each image as <site>/wp-content/uploads/<brand>-<name> (e.g. multivendorx-home-h0.png,
 * the files in theme/kadence-code/<brand>/images/). The user uploads those files in Media → Add New; WordPress
 * may store them in a year/month folder or add -1 / -scaled to the name. These filters point every such link at
 * the uploaded file, in the editor (the code loaded into the block editor) and on the site (rendered blocks), so
 * the saved page ends up with the real Media Library URL.
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/**
 * URL of the uploaded file for a Media Library file name of the Kadence code, or '' when it is not uploaded.
 *
 * @param string $name File name, e.g. multivendorx-home-h0.png.
 */
function astra_child_media_url( $name ) {
	static $cache = array();
	$name = sanitize_file_name( (string) $name );
	if ( '' === $name ) {
		return '';
	}
	if ( isset( $cache[ $name ] ) ) {
		return $cache[ $name ];
	}
	global $wpdb;
	$base = pathinfo( $name, PATHINFO_FILENAME );
	$ext  = pathinfo( $name, PATHINFO_EXTENSION );
	// The file as uploaded (any folder), or renamed by WordPress: name-1.png, name-scaled.png.
	$rows = $wpdb->get_results( // phpcs:ignore WordPress.DB.DirectQuery, WordPress.DB.DirectQuery.DirectQuery, WordPress.DB.DirectQuery.NoCaching
		$wpdb->prepare(
			"SELECT post_id, meta_value FROM {$wpdb->postmeta} WHERE meta_key = '_wp_attached_file' AND ( meta_value = %s OR meta_value LIKE %s OR meta_value LIKE %s ) ORDER BY post_id ASC",
			$name,
			'%/' . $wpdb->esc_like( $name ),
			'%' . $wpdb->esc_like( $base ) . '-%.' . $wpdb->esc_like( $ext )
		)
	);
	$url = '';
	foreach ( (array) $rows as $row ) {
		$file = basename( (string) $row->meta_value );
		if ( $file === $name || preg_match( '/^' . preg_quote( $base, '/' ) . '-(\d+|scaled)\.' . preg_quote( $ext, '/' ) . '$/', $file ) ) {
			$url = (string) wp_get_attachment_url( (int) $row->post_id );
			if ( $file === $name ) {
				break;
			}
		}
	}
	$cache[ $name ] = $url;
	return $url;
}

/** Points the Kadence code's image links (…/wp-content/uploads/<brand>-<name>) at the uploaded files. */
function astra_child_media_links( $html ) {
	if ( ! is_string( $html ) || false === strpos( $html, '/wp-content/uploads/' ) ) {
		return $html;
	}
	$slugs = array_map( 'preg_quote', array_keys( astra_child_brands() ) );
	if ( ! $slugs ) {
		return $html;
	}
	return (string) preg_replace_callback(
		'#(?:https?://[^\s"\'()<>]+)?/wp-content/uploads/((?:' . implode( '|', $slugs ) . ')-[\w.-]+\.(?:png|jpe?g|gif|webp|avif|svg))#i',
		static function ( $m ) {
			$url = astra_child_media_url( $m[1] );
			return '' !== $url ? $url : $m[0];
		},
		$html
	);
}

/* On the site: every block's HTML (pages, patterns, graphics, mega menus). */
add_filter( 'render_block', 'astra_child_media_links', 20 );

/* In the block editor: the code it loads, so the editor shows the image and saving keeps the real URL. */
add_action(
	'rest_api_init',
	static function () {
		foreach ( get_post_types( array( 'show_in_rest' => true ) ) as $type ) {
			add_filter(
				'rest_prepare_' . $type,
				static function ( $response ) {
					if ( isset( $response->data['content']['raw'] ) ) {
						$response->data['content']['raw'] = astra_child_media_links( $response->data['content']['raw'] );
					}
					return $response;
				}
			);
		}
	}
);

/**
 * SVG images (partner logos …) can be uploaded by users who may already add any HTML (administrators).
 * Others still cannot upload SVG.
 */
add_filter(
	'upload_mimes',
	static function ( $mimes ) {
		if ( current_user_can( 'unfiltered_html' ) ) {
			$mimes['svg'] = 'image/svg+xml';
		}
		return $mimes;
	}
);
add_filter(
	'wp_check_filetype_and_ext',
	static function ( $data, $file, $filename ) {
		if ( current_user_can( 'unfiltered_html' ) && 'svg' === strtolower( pathinfo( (string) $filename, PATHINFO_EXTENSION ) ) ) {
			$data['ext']  = 'svg';
			$data['type'] = 'image/svg+xml';
		}
		return $data;
	},
	10,
	3
);
