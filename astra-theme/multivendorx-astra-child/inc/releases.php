<?php
/**
 * Release notes that update themselves.
 *
 * Reads the changelog from WordPress.org and, if set, the releases of a GitHub repository
 * (Customize → MultiVendorX → Settings). The list is kept for an hour. If no source answers, the last good
 * list is used, or data/releases.json on a new site.
 *
 * Shortcodes: [mvx_release_notes] and [mvx_version].
 * GitHub webhook: POST /wp-json/mvx/v1/releases/refresh, signed with the option mvx_rel_secret.
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

const MVX_REL_CACHE = 'mvx_releases_v1';

/** Labels of the change types, in filter order. */
function mvx_rel_types() {
	return array(
		'new'     => __( 'New', 'multivendorx-child' ),
		'fixed'   => __( 'Fixed', 'multivendorx-child' ),
		'update'  => __( 'Update', 'multivendorx-child' ),
		'add'     => __( 'Add', 'multivendorx-child' ),
		'tweak'   => __( 'Tweak', 'multivendorx-child' ),
		'dev'     => __( 'Dev', 'multivendorx-child' ),
		'removed' => __( 'Removed', 'multivendorx-child' ),
	);
}

/** "Added - Something" / "Fix: something" / "[New] something" → [ type, text ]. */
function mvx_rel_item( $line ) {
	$line = trim( wp_strip_all_tags( html_entity_decode( $line, ENT_QUOTES, 'UTF-8' ) ) );
	$line = preg_replace( '/^[\-\*\x{2022}]\s*/u', '', $line );
	$map  = array(
		'new' => 'new', 'feature' => 'new', 'features' => 'new', 'compatibility' => 'new',
		'add' => 'add', 'added' => 'new', 'adds' => 'new', 'enhanced' => 'update', 'enhance' => 'update', 'optimized' => 'update', 'security' => 'fixed',
		'update' => 'update', 'updated' => 'update', 'updates' => 'update', 'improve' => 'update', 'improved' => 'update', 'improvement' => 'update', 'enhancement' => 'update', 'change' => 'update', 'changed' => 'update',
		'tweak' => 'tweak', 'tweaked' => 'tweak',
		'fix' => 'fixed', 'fixed' => 'fixed', 'fixes' => 'fixed', 'bugfix' => 'fixed', 'bug' => 'fixed',
		'dev' => 'dev', 'developer' => 'dev',
		'remove' => 'removed', 'removed' => 'removed', 'deprecated' => 'removed',
	);
	if ( preg_match( '/^\[?([A-Za-z]+)\]?\s*(?:-|–|—|:|\])\s*(.+)$/u', $line, $m ) && isset( $map[ strtolower( $m[1] ) ] ) ) {
		return array( $map[ strtolower( $m[1] ) ], trim( $m[2] ) );
	}
	if ( preg_match( '/^(compatib|support for|works with)/i', $line ) ) {
		return array( 'new', $line );
	}
	return array( preg_match( '/\bfix/i', $line ) ? 'fixed' : 'update', $line );
}

/** "2026-11-03", "03/11/2026", "3rd Nov 2026" … → "03-11-2026" (empty if none). */
function mvx_rel_date( $s ) {
	$s = trim( preg_replace( '/(\d)(st|nd|rd|th)\b/i', '$1', (string) $s ) );
	$s = trim( preg_replace( '/\s*,\s*/', ' ', $s ) ); // "16 July, 2025" would read 2025 as a time
	if ( '' === $s ) {
		return '';
	}
	if ( preg_match( '#^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$#', $s, $m ) ) { // day/month/year
		$s = $m[3] . '-' . $m[2] . '-' . $m[1];
	}
	$time = strtotime( $s . ' UTC' );
	return $time ? gmdate( 'd-m-Y', $time ) : '';
}

/** "25-12-2026" in another date format. */
function mvx_rel_format( $date, $format ) {
	$day = DateTimeImmutable::createFromFormat( '!d-m-Y', (string) $date, new DateTimeZone( 'UTC' ) );
	return $day ? $day->format( $format ) : '';
}

/** WordPress.org changelog → releases. */
function mvx_rel_from_wporg( $slug ) {
	$url = add_query_arg(
		array(
			'action'                    => 'plugin_information',
			'request[slug]'             => $slug,
			'request[fields][sections]' => 1,
		),
		'https://api.wordpress.org/plugins/info/1.2/'
	);
	$res = wp_remote_get( $url, array( 'timeout' => 12 ) );
	if ( is_wp_error( $res ) || 200 !== wp_remote_retrieve_response_code( $res ) ) {
		return null;
	}
	$d = json_decode( wp_remote_retrieve_body( $res ), true );
	if ( empty( $d['sections']['changelog'] ) ) {
		return null;
	}
	$out   = array();
	$parts = preg_split( '#<h4>#i', $d['sections']['changelog'] );
	foreach ( $parts as $part ) {
		if ( ! preg_match( '#^(.*?)</h4>(.*)$#is', $part, $m ) ) {
			continue;
		}
		$head = trim( html_entity_decode( wp_strip_all_tags( $m[1] ), ENT_QUOTES, 'UTF-8' ) );
		if ( ! preg_match( '/^\s*v?(?:ersion\s*)?(\d+(?:\.\d+)+)\s*(?:[-–—(:,]\s*([^)]*))?/iu', $head, $h ) ) {
			continue;
		}
		$items = array();
		if ( preg_match_all( '#<li>(.*?)</li>#is', $m[2], $li ) ) {
			foreach ( $li[1] as $l ) {
				$items[] = mvx_rel_item( $l );
			}
		} else {
			foreach ( preg_split( '/<br\s*\/?>|\n/', $m[2] ) as $l ) {
				if ( trim( wp_strip_all_tags( $l ) ) ) {
					$items[] = mvx_rel_item( $l );
				}
			}
		}
		$out[ $h[1] ] = array( 'version' => $h[1], 'date' => mvx_rel_date( isset( $h[2] ) ? $h[2] : '' ), 'items' => $items );
	}
	return $out;
}

/** GitHub Releases → releases. */
function mvx_rel_from_github( $repo ) {
	$res = wp_remote_get(
		'https://api.github.com/repos/' . $repo . '/releases?per_page=100',
		array( 'timeout' => 12, 'headers' => array( 'Accept' => 'application/vnd.github+json', 'User-Agent' => 'multivendorx-theme' ) )
	);
	if ( is_wp_error( $res ) || 200 !== wp_remote_retrieve_response_code( $res ) ) {
		return null;
	}
	$out = array();
	foreach ( (array) json_decode( wp_remote_retrieve_body( $res ), true ) as $r ) {
		if ( ! empty( $r['draft'] ) || ! empty( $r['prerelease'] ) || ! preg_match( '/(\d+(?:\.\d+)+)/', (string) $r['tag_name'], $v ) ) {
			continue;
		}
		$items = array();
		foreach ( preg_split( '/\r?\n/', (string) $r['body'] ) as $l ) {
			if ( preg_match( '/^\s*[\-\*]\s+\S/', $l ) ) {
				$items[] = mvx_rel_item( $l );
			}
		}
		$out[ $v[1] ] = array( 'version' => $v[1], 'date' => mvx_rel_date( substr( (string) $r['published_at'], 0, 10 ) ), 'items' => $items );
	}
	return $out;
}

/** Fetch from the sources now. Null when none answered. */
function mvx_rel_fetch() {
	$slug = trim( (string) mvx_opt( 'release_slug' ) );
	$repo = trim( (string) mvx_opt( 'release_github' ), " /\t" );
	$repo = preg_replace( '#^https?://github\.com/#', '', $repo );
	$all  = null;
	if ( $slug ) {
		$all = mvx_rel_from_wporg( $slug );
	}
	if ( $repo && preg_match( '#^[\w.-]+/[\w.-]+$#', $repo ) ) {
		$gh = mvx_rel_from_github( $repo );
		if ( null !== $gh ) {
			$all = array_merge( (array) $all, array_filter( $gh, function ( $r ) { return ! empty( $r['items'] ); } ) );
		}
	}
	if ( ! $all ) {
		return null;
	}
	uksort( $all, function ( $a, $b ) { return version_compare( $b, $a ); } );
	return array_values( $all );
}

/** The releases, newest first (cached for an hour). */
function mvx_releases( $refresh = false ) {
	$list = $refresh ? false : get_transient( MVX_REL_CACHE );
	if ( false === $list ) {
		$list = mvx_rel_fetch();
		if ( $list ) {
			update_option( 'mvx_releases_last', $list, false );
			update_option( 'mvx_releases_checked', time(), false );
		} else {
			$list = get_option( 'mvx_releases_last' );
			if ( ! $list ) {
				$list = mvx_data( 'releases' );
			}
		}
		set_transient( MVX_REL_CACHE, (array) $list, $list ? HOUR_IN_SECONDS : 10 * MINUTE_IN_SECONDS );
	}
	return (array) $list;
}

function mvx_rel_refresh() {
	delete_transient( MVX_REL_CACHE );
	return mvx_releases( true );
}

/** Latest version number. */
function mvx_latest_version() {
	$r = mvx_releases();
	return $r ? $r[0]['version'] : '';
}

/** The Release Notes list in the design of the original page (filters, version index, cards). */
function mvx_release_notes_html( $rel = null, $pre = 'v' ) {
	$rel = is_array( $rel ) ? $rel : mvx_releases();
	$pre = is_string( $pre ) && '' !== $pre ? $pre : 'v'; // shortcode passes attributes here
	if ( ! $rel ) {
		return '<p>' . esc_html__( 'Release notes are not available right now.', 'multivendorx-child' ) . '</p>';
	}
	$labels = mvx_rel_types();
	$used   = array();
	foreach ( $rel as $r ) {
		foreach ( $r['items'] as $it ) {
			$used[ $it[0] ] = true;
		}
	}
	$o  = '<div class="cl mvx-rel-live"><aside class="cl-side"><h6>' . esc_html__( 'Filter by type', 'multivendorx-child' ) . '</h6><div class="cl-filter">';
	$o .= '<button class="on" type="button" data-t="all">' . esc_html__( 'All', 'multivendorx-child' ) . '</button>';
	foreach ( $labels as $k => $l ) {
		if ( isset( $used[ $k ] ) ) {
			$o .= '<button type="button" data-t="' . esc_attr( $k ) . '">' . esc_html( $l ) . '</button>';
		}
	}
	$o .= '</div><h6>' . esc_html__( 'Versions', 'multivendorx-child' ) . '</h6><nav class="cl-index">';
	foreach ( $rel as $r ) {
		$o .= '<a href="#' . esc_attr( $pre ) . esc_attr( str_replace( '.', '-', $r['version'] ) ) . '">' . esc_html( $r['version'] ) . ( $r['date'] ? '<small>' . esc_html( mvx_rel_format( $r['date'], 'Y' ) ) . '</small>' : '' ) . '</a>';
	}
	$o .= '</nav></aside><div class="cl-list">';
	foreach ( $rel as $i => $r ) {
		$o .= '<article class="rel" id="' . esc_attr( $pre ) . esc_attr( str_replace( '.', '-', $r['version'] ) ) . '"><div class="rel-card"><div class="rel-h"><h2>' . esc_html( sprintf( __( 'Version %s', 'multivendorx-child' ), $r['version'] ) ) . '</h2>';
		if ( $r['date'] ) {
			$o .= '<time datetime="' . esc_attr( mvx_rel_format( $r['date'], 'Y-m-d' ) ) . '">' . esc_html( mvx_rel_format( $r['date'], 'jS M Y' ) ) . '</time>';
		}
		if ( 0 === $i ) {
			$o .= '<span class="latest">' . esc_html__( 'Latest', 'multivendorx-child' ) . '</span>';
		}
		$o .= '</div><ul>';
		foreach ( $r['items'] as $it ) {
			$t  = isset( $labels[ $it[0] ] ) ? $it[0] : 'update';
			$o .= '<li data-t="' . esc_attr( $t ) . '" class="mvx-t-' . esc_attr( $t ) . '"><span class="tg tg-' . esc_attr( $t ) . '">' . esc_html( $labels[ $t ] ) . '</span><span>' . esc_html( $it[1] ) . '</span></li>';
		}
		$o .= '</ul></div></article>';
	}
	return $o . '</div></div>';
}

add_shortcode( 'mvx_release_notes', function () {
	mvx_release_assets();
	return '<div class="mvx-release-notes">' . mvx_release_notes_html() . '</div>';
} );
add_shortcode( 'mvx_version', function () { return esc_html( mvx_latest_version() ); } );

/* GitHub webhook: POST /wp-json/mvx/v1/releases/refresh (signed with the secret). */
function mvx_rel_secret() {
	$s = get_option( 'mvx_rel_secret' );
	if ( ! $s ) {
		$s = wp_generate_password( 32, false );
		update_option( 'mvx_rel_secret', $s, false );
	}
	return $s;
}

add_action(
	'rest_api_init',
	function () {
		register_rest_route(
			'mvx/v1',
			'/releases/refresh',
			array(
				'methods'             => 'POST',
				'permission_callback' => function ( WP_REST_Request $req ) {
					$sig = (string) $req->get_header( 'x-hub-signature-256' );
					$key = (string) $req->get_param( 'key' );
					return ( $sig && hash_equals( 'sha256=' . hash_hmac( 'sha256', $req->get_body(), mvx_rel_secret() ), $sig ) )
						|| ( $key && hash_equals( mvx_rel_secret(), $key ) );
				},
				'callback'            => function () {
					$r = mvx_rel_refresh();
					return array( 'ok' => true, 'latest' => $r ? $r[0]['version'] : null, 'releases' => count( $r ) );
				},
			)
		);
	}
);

/* WordPress.org has no webhook: also check twice a day in the background. */
add_action( 'mvx_rel_cron', 'mvx_rel_refresh' );
add_action(
	'init',
	function () {
		if ( ! wp_next_scheduled( 'mvx_rel_cron' ) ) {
			wp_schedule_event( time() + HOUR_IN_SECONDS, 'twicedaily', 'mvx_rel_cron' );
		}
	}
);
add_action( 'switch_theme', function () { wp_clear_scheduled_hook( 'mvx_rel_cron' ); } );

/** Does the page being shown have release notes? */
function mvx_is_release_page() {
	return is_singular() && (bool) preg_match( '/\[mvx_release_notes|mvx-relpro/', mvx_current_content() );
}

/** Load the release notes CSS and JS. */
function mvx_release_assets() {
	mvx_style( 'components/releases.css' );
	mvx_script( 'components/releases.js' );
}
add_action(
	'wp_enqueue_scripts',
	function () {
		if ( mvx_is_release_page() ) {
			mvx_release_assets();
		}
	},
	30
);
