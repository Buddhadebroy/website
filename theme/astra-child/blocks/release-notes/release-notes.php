<?php
/**
 * Release Notes block: reads a changelog from a link, on the server, and prints it in the chosen website's design.
 *
 * Links: a GitHub repository (the chosen plugin's folder, plugins/<plugin>/; else its releases, else readme.txt /
 * changelog.txt / CHANGELOG.md), a folder of one
 * (github.com/o/r/tree/main/plugins/x), a file, a wordpress.org plugin page, or any raw readme/changelog/releases JSON.
 * Private repositories: define( 'ASTRA_CHILD_GITHUB_TOKEN', '…' ) in wp-config.php. It is sent to GitHub only, and only
 * someone who may edit pages can choose the link.
 *
 * Source "Written here": the changelog typed in the block's settings (Pro release notes, which are not public), in
 * readme.txt format: "= 4.3.0 - 2026-12-02 =" then lines "* New - …", "* Fix - …".
 *
 * Add a design: templates/<name>.css, starting with a "Template: Name" comment. Only the chosen one is loaded.
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/** Designs: file name => label. */
function astra_child_release_templates() {
	static $out = null;
	if ( null === $out ) {
		$out = array();
		foreach ( (array) glob( __DIR__ . '/templates/*.css' ) as $file ) {
			$head                              = (string) file_get_contents( $file, false, null, 0, 200 ); // phpcs:ignore WordPress.WP.AlternativeFunctions
			$out[ basename( $file, '.css' ) ] = preg_match( '/Template:\s*([^*\n]+)/', $head, $m ) ? trim( $m[1] ) : basename( $file, '.css' );
		}
	}
	return $out;
}

/** The design a block uses: the chosen one, else the active brand's, else "simple". */
function astra_child_release_template( $name ) {
	$all = astra_child_release_templates();
	foreach ( array( (string) $name, astra_child_active_brand() ) as $try ) {
		if ( isset( $all[ $try ] ) ) {
			return $try;
		}
	}
	return 'simple';
}

/** Change type of a word ("Fix", "Added", "Tweak" …), or ''. */
function astra_child_release_type( $word ) {
	$types = array(
		'added'    => 'new|add|adds|added|feature|features|enhancement|introduced',
		'improved' => 'improve|improved|improvement|improvements|update|updated|updates|tweak|tweaked|change|changed|changes|performance|dev',
		'fixed'    => 'fix|fixes|fixed|bug ?fix|bug ?fixes|bug',
		'security' => 'security',
		'removed'  => 'remove|removed|deprecated|deprecate',
	);
	foreach ( $types as $type => $words ) {
		if ( preg_match( '/^(?:' . $words . ')$/i', trim( $word, " \t*_[]:" ) ) ) {
			return $type;
		}
	}
	return '';
}

/** A list line's text as a change: type, label, text. */
function astra_child_release_item( $text, $heading = '' ) {
	$type  = astra_child_release_type( $heading );
	$label = $heading;
	// "New - text", "**Fixed:** text", "[Update] text".
	if ( preg_match( '/^(?:\*\*|__)?\[?([A-Za-z][A-Za-z ]{1,14}?)\]?(?:\*\*|__)?\s*(?::(?:\*\*|__)?|\s[-–—]|(?<=\]))\s*(.+)$/su', $text, $m ) && astra_child_release_type( $m[1] ) ) {
		$type  = astra_child_release_type( $m[1] );
		$label = $m[1];
		$text  = $m[2];
	}
	return array(
		'type'  => $type ? $type : 'other',
		'label' => $type ? ucfirst( strtolower( trim( $label, " \t*_[]:" ) ) ) : 'Other',
		'text'  => trim( $text ),
	);
}

/** Versions in a readme.txt or Markdown changelog. */
function astra_child_release_parse( $text ) {
	$text = str_replace( array( "\r\n", "\r" ), "\n", $text );
	if ( preg_match( '/^==\s*Changelog\s*==\s*$(.*?)(?=^==[^=].*==\s*$|\z)/smi', $text, $m ) ) {
		$text = $m[1];
	}
	$out     = array();
	$i       = -1;
	$heading = '';
	$open    = false;
	foreach ( explode( "\n", $text ) as $line ) {
		$t = trim( $line );
		if ( '' === $t ) {
			$open = false;
			continue;
		}
		$title = preg_match( '/^(?:=+\s*(.+?)\s*=+|#{1,6}\s*(.+?)\s*#*|\*\*(.+?)\*\*)$/u', $t, $m ) ? end( $m ) : '';
		if ( '' !== $title && preg_match( '/^\W*(?:[a-z][\w .-]*?[\s@-])?v?(\d+(?:\.\d+)+(?:[.+-]?[a-z][\w.-]*)?)(.*)$/iu', $title, $m ) ) {
			$out[]   = array(
				'version' => $m[1],
				'date'    => astra_child_release_date( $m[2] ),
				'items'   => array(),
			);
			$i       = count( $out ) - 1;
			$heading = '';
			$open    = false;
			continue;
		}
		if ( '' !== $title ) {
			$heading = $title;
			$open    = false;
			continue;
		}
		if ( preg_match( '/^[*+-]\s+(.+)$/u', $t, $m ) ) {
			if ( $i >= 0 ) {
				$out[ $i ]['items'][] = astra_child_release_item( $m[1], $heading );
				$open                 = true;
			}
		} elseif ( $open ) {
			// A wrapped line of the item above.
			$out[ $i ]['items'][ count( $out[ $i ]['items'] ) - 1 ]['text'] .= ' ' . $t;
		}
	}
	return array_values(
		array_filter(
			$out,
			static function ( $r ) {
				return (bool) $r['items'];
			}
		)
	);
}

/** The date in the rest of a version heading, as Y-m-d, or ''. */
function astra_child_release_date( $text ) {
	if ( preg_match( '/\d{4}[-\/.]\d{1,2}[-\/.]\d{1,2}|\d{1,2}(?:st|nd|rd|th)?\s+[A-Za-z]{3,9},?\s+\d{4}|[A-Za-z]{3,9}\s+\d{1,2}(?:st|nd|rd|th)?,?\s+\d{4}/', $text, $m ) ) {
		$time = strtotime( str_replace( array( '/', '.' ), '-', $m[0] ) );
		return $time ? gmdate( 'Y-m-d', $time ) : '';
	}
	return '';
}

/** Versions in GitHub's releases JSON. Releases without a list in their text are left out. */
function astra_child_release_github( $json, $tag ) {
	$out = array();
	foreach ( (array) json_decode( $json, true ) as $r ) {
		if ( ! is_array( $r ) || empty( $r['tag_name'] ) || ! empty( $r['draft'] ) || ! empty( $r['prerelease'] ) || ( '' !== $tag && false === stripos( $r['tag_name'], $tag ) ) ) {
			continue;
		}
		$version = preg_match( '/\d+(?:\.\d+)*(?:-[\w.]+)?$/', $r['tag_name'], $m ) ? $m[0] : $r['tag_name'];
		// The release's own text may have version headings; only its list is wanted.
		$items   = array();
		foreach ( astra_child_release_parse( "= 0.0 =\n" . ( $r['body'] ?? '' ) ) as $part ) {
			$items = array_merge( $items, $part['items'] );
		}
		if ( $items ) {
			$out[] = array(
				'version' => $version,
				'date'    => substr( (string) ( $r['published_at'] ?? '' ), 0, 10 ),
				'items'   => $items,
			);
		}
	}
	return $out;
}

/** Text of a web address, or '' when it cannot be read. */
function astra_child_release_get( $url ) {
	$args = array(
		'timeout'             => 8,
		'limit_response_size' => 3 * MB_IN_BYTES,
		'user-agent'          => 'WordPress',
	);
	$host = strtolower( (string) wp_parse_url( $url, PHP_URL_HOST ) );
	if ( defined( 'ASTRA_CHILD_GITHUB_TOKEN' ) && ASTRA_CHILD_GITHUB_TOKEN && 'https' === wp_parse_url( $url, PHP_URL_SCHEME ) && in_array( $host, array( 'api.github.com', 'raw.githubusercontent.com' ), true ) ) {
		$args['headers']     = array( 'Authorization' => 'Bearer ' . ASTRA_CHILD_GITHUB_TOKEN );
		$args['redirection'] = 0;
	}
	$res = wp_safe_remote_get( $url, $args );
	return 200 === wp_remote_retrieve_response_code( $res ) ? (string) wp_remote_retrieve_body( $res ) : '';
}

/** Versions in a folder's readme.txt and changelog.txt (older versions are often only in the second), newest first. */
function astra_child_release_folder( $base ) {
	$out = array();
	foreach ( array( 'readme.txt', 'changelog.txt', 'CHANGELOG.md' ) as $file ) {
		if ( 'CHANGELOG.md' === $file && $out ) {
			break;
		}
		foreach ( astra_child_release_parse( astra_child_release_get( $base . $file ) ) as $r ) {
			$out += array( 'v' . $r['version'] => $r );
		}
	}
	uasort(
		$out,
		static function ( $a, $b ) {
			return version_compare( $b['version'], $a['version'] );
		}
	);
	return array_values( $out );
}

/** Versions behind a link (uncached). */
function astra_child_release_load( $url, $plugin ) {
	if ( preg_match( '#^https?://(?:www\.|[a-z-]+\.)?wordpress\.org/plugins/([\w-]+)#i', $url, $m ) ) {
		return astra_child_release_parse( astra_child_release_get( 'https://plugins.svn.wordpress.org/' . $m[1] . '/trunk/readme.txt' ) );
	}
	if ( preg_match( '#^https?://(?:www\.)?github\.com/([\w.-]+)/([\w.-]+?)(?:\.git)?(?:/(tree|blob)/([^/?\#]+)/([^?\#]+)|[/?\#].*)?$#i', $url, $m ) ) {
		$raw  = 'https://raw.githubusercontent.com/' . $m[1] . '/' . $m[2] . '/';
		$kind = strtolower( $m[3] ?? '' );
		if ( 'blob' === $kind ) {
			return astra_child_release_parse( astra_child_release_get( $raw . $m[4] . '/' . $m[5] ) );
		}
		if ( 'tree' === $kind ) {
			return astra_child_release_folder( $raw . $m[4] . '/' . trim( $m[5], '/' ) . '/' );
		}
		// No plugin chosen: the one of the selected website, when the repository has it.
		$slug = sanitize_title( '' !== $plugin ? $plugin : astra_child_active_brand() );
		$out  = $slug ? astra_child_release_folder( $raw . 'HEAD/plugins/' . $slug . '/' ) : array();
		if ( ! $out ) {
			$out = astra_child_release_github( astra_child_release_get( 'https://api.github.com/repos/' . $m[1] . '/' . $m[2] . '/releases?per_page=100' ), $plugin );
		}
		if ( ! $out && '' === $plugin ) {
			$out = astra_child_release_folder( $raw . 'HEAD/' );
		}
		return $out;
	}
	$text = astra_child_release_get( $url );
	return '[' === substr( ltrim( $text ), 0, 1 ) && is_array( json_decode( $text, true ) ) ? astra_child_release_github( $text, $plugin ) : astra_child_release_parse( $text );
}

/** Versions behind a link. The last good list stays in use while the link cannot be read. */
function astra_child_releases( $url, $plugin, $hours ) {
	$url = trim( $url );
	if ( ! preg_match( '#^https?://#i', $url ) ) {
		return array();
	}
	$key   = 'astra_child_rel_' . md5( $url . '|' . ( '' !== $plugin ? $plugin : astra_child_active_brand() ) );
	$fresh = get_transient( $key );
	if ( is_array( $fresh ) ) {
		return $fresh;
	}
	$list = astra_child_release_load( $url, $plugin );
	if ( $list ) {
		update_option( $key, $list, false );
		set_transient( $key, $list, max( 1, (int) $hours ) * HOUR_IN_SECONDS );
		return $list;
	}
	$list = get_option( $key, array() );
	$list = is_array( $list ) ? $list : array();
	set_transient( $key, $list, 10 * MINUTE_IN_SECONDS );
	return $list;
}

/** One change's text: `code`, **bold** and [links](…), everything else escaped. */
function astra_child_release_text( $text ) {
	$html = esc_html( $text );
	$html = preg_replace( '/`([^`]+)`/', '<code>$1</code>', $html );
	$html = preg_replace( '/\*\*(.+?)\*\*/', '<strong>$1</strong>', $html );
	return (string) preg_replace_callback(
		'/\[([^\]]+)\]\((https?:[^)\s]+)\)/',
		static function ( $m ) {
			return '<a href="' . esc_url( html_entity_decode( $m[2], ENT_QUOTES ) ) . '">' . $m[1] . '</a>';
		},
		$html
	);
}

/** Loads the shared styles and one design. */
function astra_child_release_styles( $template ) {
	$dir = get_stylesheet_directory_uri() . '/blocks/release-notes/';
	$ver = astra_child_version();
	wp_enqueue_style( 'astra-child-release-notes', $dir . 'style.css', array(), $ver );
	wp_enqueue_style( 'astra-child-release-' . $template, $dir . 'templates/' . $template . '.css', array( 'astra-child-release-notes' ), $ver );
}

/** The block's HTML. */
function astra_child_release_render( $a ) {
	$template = astra_child_release_template( $a['template'] ?? '' );
	$limit    = max( 1, (int) ( $a['limit'] ?? 10 ) );
	$written  = 'text' === ( $a['source'] ?? 'link' );
	$all      = $written ? astra_child_release_parse( (string) ( $a['notes'] ?? '' ) ) : astra_child_releases( (string) ( $a['url'] ?? '' ), trim( (string) ( $a['plugin'] ?? '' ) ), $a['cacheHours'] ?? 6 );
	$list     = array_slice( $all, 0, $limit );
	if ( ! $list ) {
		if ( ! current_user_can( 'edit_posts' ) ) {
			return '';
		}
		if ( $written ) {
			$msg = 'Write the release notes in the block settings: "= 4.3.0 - 2026-12-02 =", then one line per change: "* New - …", "* Fix - …". (Only editors see this message.)';
		} else {
			$msg = empty( $a['url'] ) ? 'Add the GitHub or wordpress.org link in the block settings.' : 'No release notes found at this link. Check that it is public and has a changelog. (Only editors see this message.)';
		}
		return '<div ' . get_block_wrapper_attributes( array( 'class' => 'acr-empty' ) ) . '>' . esc_html( $msg ) . '</div>';
	}
	astra_child_release_styles( $template );
	wp_enqueue_script( 'astra-child-release-view', get_stylesheet_directory_uri() . '/blocks/release-notes/view.js', array(), astra_child_version(), true );

	$uid    = wp_unique_id( 'r' );
	$labels = array();
	$index  = '';
	$body   = '';
	foreach ( $list as $n => $r ) {
		$id    = ( 'r1' === $uid ? '' : $uid . '-' ) . 'v' . sanitize_title( str_replace( '.', '-', $r['version'] ) );
		$types = array();
		$items = '';
		foreach ( $r['items'] as $item ) {
			$types[ $item['type'] ] = true;
			$labels[ $item['type'] ][ $item['label'] ] = ( $labels[ $item['type'] ][ $item['label'] ] ?? 0 ) + 1;
			$items .= '<li data-t="' . esc_attr( $item['type'] ) . '"><span class="acr-tag acr-tag-' . esc_attr( $item['type'] ) . '">' . esc_html( $item['label'] ) . '</span><span class="acr-text">' . astra_child_release_text( $item['text'] ) . '</span></li>';
		}
		$date = ! empty( $a['showDate'] ) && $r['date'] ? strtotime( $r['date'] . ' UTC' ) : 0;
		$index .= '<a href="#' . esc_attr( $id ) . '">' . esc_html( $r['version'] ) . ( $date ? ' <small>' . esc_html( wp_date( 'M Y', $date, new DateTimeZone( 'UTC' ) ) ) . '</small>' : '' ) . '</a>';
		$body  .= '<article class="acr-rel" id="' . esc_attr( $id ) . '"><div class="acr-card"><div class="acr-h"><h2>' . esc_html( ( $a['prefix'] ?? '' ) . $r['version'] ) . '</h2>'
			. ( $date ? '<time datetime="' . esc_attr( $r['date'] ) . '">' . esc_html( wp_date( 'jS M Y', $date, new DateTimeZone( 'UTC' ) ) ) . '</time>' : '' )
			. ( 0 === $n ? '<span class="acr-latest">' . esc_html__( 'Latest', 'astra-child' ) . '</span>' : '' ) . '</div><ul>' . $items . '</ul></div></article>';
	}

	$side = '';
	if ( ! empty( $a['showFilter'] ) && count( $labels ) > 1 ) {
		$side .= '<div class="acr-box"><p class="acr-label">' . esc_html__( 'Filter', 'astra-child' ) . '</p><div class="acr-filter"><button type="button" class="on" aria-pressed="true" data-t="all">' . esc_html__( 'All', 'astra-child' ) . '</button>';
		foreach ( array( 'added', 'improved', 'fixed', 'security', 'removed', 'other' ) as $type ) {
			if ( isset( $labels[ $type ] ) ) {
				arsort( $labels[ $type ] ); // The word the changelog itself uses most.
				$side .= '<button type="button" aria-pressed="false" data-t="' . esc_attr( $type ) . '">' . esc_html( (string) array_key_first( $labels[ $type ] ) ) . '</button>';
			}
		}
		$side .= '</div></div>';
	}
	if ( ! empty( $a['showIndex'] ) ) {
		$side .= '<div class="acr-box acr-versions"><p class="acr-label">' . esc_html__( 'Versions', 'astra-child' ) . '</p><nav class="acr-index" aria-label="' . esc_attr__( 'Versions', 'astra-child' ) . '">' . $index . '</nav></div>';
	}
	if ( ! empty( $a['helpTitle'] ) ) {
		$side .= '<div class="acr-box acr-help"><strong>' . esc_html( $a['helpTitle'] ) . '</strong>' . ( empty( $a['helpText'] ) ? '' : '<p>' . esc_html( $a['helpText'] ) . '</p>' )
			. ( empty( $a['helpUrl'] ) ? '' : '<a href="' . esc_url( $a['helpUrl'] ) . '">' . esc_html( empty( $a['helpLabel'] ) ? __( 'Contact us', 'astra-child' ) : $a['helpLabel'] ) . '</a>' ) . '</div>';
	}
	$class = 'acr acr-tpl-' . $template . ( $side ? '' : ' acr-full' );
	return '<div ' . get_block_wrapper_attributes( array( 'class' => $class ) ) . '>' . ( $side ? '<aside class="acr-side">' . $side . '</aside>' : '' ) . '<div class="acr-list">' . $body . '</div></div>';
}

/** The designs used by a list of blocks, with synced patterns. */
function astra_child_release_used( $blocks, $depth = 0 ) {
	$out = array();
	foreach ( $blocks as $b ) {
		if ( preg_match( '#/release-notes$#', (string) $b['blockName'] ) ) {
			$out[] = astra_child_release_template( $b['attrs']['template'] ?? '' );
		} elseif ( 'core/block' === $b['blockName'] && ! empty( $b['attrs']['ref'] ) && $depth < 3 ) {
			$out = array_merge( $out, astra_child_release_used( parse_blocks( (string) get_post_field( 'post_content', (int) $b['attrs']['ref'] ) ), $depth + 1 ) );
		}
		$out = array_merge( $out, astra_child_release_used( $b['innerBlocks'], $depth ) );
	}
	return array_unique( $out );
}

/* On the site: the chosen design only, in the head. (Elsewhere, e.g. a template part, the block itself loads it.) */
add_action(
	'wp_enqueue_scripts',
	static function () {
		$post = is_singular() ? get_post() : null;
		if ( $post && ( strpos( $post->post_content, '/release-notes' ) || has_block( 'core/block', $post ) ) ) {
			array_map( 'astra_child_release_styles', astra_child_release_used( parse_blocks( $post->post_content ) ) );
		}
	}
);

/* In the editor: every design, so changing the template shows at once. */
add_action(
	'enqueue_block_assets',
	static function () {
		if ( is_admin() ) {
			array_map( 'astra_child_release_styles', array_keys( astra_child_release_templates() ) );
		}
	}
);

/* "Check for new releases now" in the block settings. */
add_action(
	'rest_api_init',
	static function () {
		register_rest_route(
			'astra-child/v1',
			'/release-refresh',
			array(
				'methods'             => 'POST',
				'permission_callback' => static function () {
					return current_user_can( 'edit_posts' );
				},
				'callback'            => static function ( $request ) {
					delete_transient( 'astra_child_rel_' . md5( trim( (string) $request['url'] ) . '|' . ( '' !== trim( (string) $request['plugin'] ) ? trim( (string) $request['plugin'] ) : astra_child_active_brand() ) ) );
					return array( 'ok' => true );
				},
			)
		);
		// The plugins of a repository (its plugins/ folder), for the Plugin setting.
		register_rest_route(
			'astra-child/v1',
			'/release-plugins',
			array(
				'methods'             => 'GET',
				'permission_callback' => static function () {
					return current_user_can( 'edit_posts' );
				},
				'callback'            => static function ( $request ) {
					if ( ! preg_match( '#^https?://(?:www\.)?github\.com/([\w.-]+)/([\w.-]+?)(?:\.git)?/?$#i', trim( (string) $request['url'] ), $m ) ) {
						return array();
					}
					$key  = 'astra_child_relp_' . md5( $m[1] . '/' . $m[2] );
					$list = get_transient( $key );
					if ( ! is_array( $list ) ) {
						$list = array();
						foreach ( (array) json_decode( astra_child_release_get( 'https://api.github.com/repos/' . $m[1] . '/' . $m[2] . '/contents/plugins' ), true ) as $f ) {
							if ( is_array( $f ) && 'dir' === ( $f['type'] ?? '' ) ) {
								$list[] = $f['name'];
							}
						}
						set_transient( $key, $list, $list ? 6 * HOUR_IN_SECONDS : 5 * MINUTE_IN_SECONDS );
					}
					return $list;
				},
			)
		);
	}
);
