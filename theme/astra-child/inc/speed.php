<?php
/**
 * Page speed for the pages a brand lists in its brand.json "speed" (page keys, e.g. "speed": ["home"]). On those
 * pages only; every other page, and every brand without the list, is left exactly as it is:
 * - the latin web fonts of the site (Astra's local fonts) preloaded and the Google Fonts servers preconnected, so
 *   the first screen's headings are drawn in their own font at once instead of reflowing when it arrives;
 * - every image of the page content, its synced patterns and the footer lazy-loaded with its width and height, and
 *   none with fetchpriority="high" (the first screen of a converted page is text; its graphics are HTML, not images);
 * - the reveal-on-scroll elements (.rv) of the first screen shown at once, not after the scripts at the end of the
 *   page have loaded;
 * - the stylesheets of BetterDocs, VuloForm and Spectra loaded without holding up the first paint (still applied,
 *   in case the page uses them), and WordPress's emoji script left out.
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/** Is the page being shown one its brand lists in brand.json "speed"? (Known from the "wp" action on.) */
function astra_child_speed_page() {
	static $on = null;
	if ( null !== $on ) {
		return $on;
	}
	if ( is_admin() || ! did_action( 'wp' ) ) {
		return false;
	}
	$on    = false;
	$brand = Astra_Child_Brand::active();
	if ( $brand && is_singular() && ! is_customize_preview() ) {
		$list = (array) ( astra_child_brands()[ $brand->slug ]['speed'] ?? array() );
		$on   = $list && in_array( $brand->page_key(), $list, true );
	}
	return $on;
}

/** The latin font files of Astra's local fonts (wp-content/astra-local-fonts/astra-local-fonts.css), at most 4. */
function astra_child_speed_fonts() {
	$file = WP_CONTENT_DIR . '/astra-local-fonts/astra-local-fonts.css';
	$css  = is_readable( $file ) ? (string) file_get_contents( $file ) : ''; // phpcs:ignore WordPress.WP.AlternativeFunctions
	$urls = array();
	if ( preg_match_all( '/@font-face\s*\{([^}]*)\}/', $css, $faces ) ) {
		foreach ( $faces[1] as $face ) {
			if ( preg_match( '/unicode-range:\s*U\+0000-00FF\b/i', $face ) && preg_match( '/url\(\s*[\'"]?([^\'")]+\.woff2)[\'"]?\s*\)/', $face, $m ) ) {
				$urls[ $m[1] ] = true;
			}
		}
	}
	return array_slice( array_keys( $urls ), 0, 4 );
}

add_action(
	'wp',
	static function () {
		if ( ! astra_child_speed_page() ) {
			return;
		}

		// Fonts: preloaded first thing in <head>.
		add_action(
			'wp_head',
			static function () {
				// The site's Google Fonts (inc/class-brand.php loads them without blocking): their servers reached early.
				echo '<link rel="preconnect" href="https://fonts.googleapis.com">' . "\n" . '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' . "\n";
				foreach ( astra_child_speed_fonts() as $url ) {
					printf( '<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n", esc_url( $url ) );
				}
			},
			1
		);

		// WordPress's emoji detection script and styles.
		remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
		remove_action( 'wp_print_styles', 'print_emoji_styles' );
		remove_action( 'wp_enqueue_scripts', 'wp_enqueue_emoji_styles' );

		// The first screen (the first two sections of the page): its reveal-on-scroll elements visible from the start.
		add_action(
			'wp_head',
			static function () {
				$first = 'body.kit-page .entry-content > .wp-block-kadence-column > .kt-inside-inner-col > section:nth-of-type(-n+2)';
				echo '<style id="astra-child-speed">' . $first . ' .rv,' . $first . '.rv{opacity:1;transform:none;transition:none}' . $first . ' .rv > .kt-inside-inner-col{transition:none}</style>' . "\n"; // phpcs:ignore WordPress.Security.EscapeOutput
			},
			100
		);
	}
);

// Plugin stylesheets the page may not use: loaded without holding up the first paint.
add_filter(
	'style_loader_tag',
	static function ( $tag, $handle ) {
		if ( ! astra_child_speed_page() || false === strpos( $tag, '<link' ) || ! preg_match( '/^(astra-child-betterdocs|astra-child-vuloform|uag-|uagb-|spectra-)/', $handle ) ) {
			return $tag;
		}
		$async = (string) preg_replace( '/\smedia=([\'"])[^\'"]*\1/', '', $tag );
		$async = (string) preg_replace( '/\s*\/?>\s*$/', ' media="print" onload="this.media=\'all\';this.onload=null">', trim( $async ) );
		return $async . '<noscript>' . trim( $tag ) . '</noscript>' . "\n";
	},
	20,
	2
);

/**
 * Width and height of an image of this site's uploads folder, from its file ( array( w, h ) ), or null. Their ratio is
 * what the browser needs to keep the image's space before it loads; the CSS still sets its shown size.
 */
function astra_child_speed_image_size( $src ) {
	static $sizes = array();
	$src = strtok( (string) $src, '?' );
	if ( isset( $sizes[ $src ] ) ) {
		return $sizes[ $src ];
	}
	$sizes[ $src ] = null;
	$uploads       = wp_get_upload_dir();
	$base          = set_url_scheme( (string) $uploads['baseurl'], 'https' );
	$url           = set_url_scheme( $src, 'https' );
	if ( '' !== $base && 0 === strpos( $url, $base . '/' ) ) {
		$path = wp_normalize_path( $uploads['basedir'] . substr( $url, strlen( $base ) ) );
		if ( false === strpos( $path, '..' ) && is_readable( $path ) ) {
			$info = wp_getimagesize( $path );
			if ( $info && $info[0] > 0 && $info[1] > 0 ) {
				$sizes[ $src ] = array( (int) $info[0], (int) $info[1] );
			}
		}
	}
	return $sizes[ $src ];
}

// Images: lazy-loaded with their width and height (so their space is kept), never fetchpriority="high". An image
// whose size is not known is left as it is: lazy-loaded without a size, it would push the page down as it arrives.
add_filter(
	'render_block',
	static function ( $html ) {
		if ( '' === $html || false === stripos( $html, '<img' ) || ! astra_child_speed_page() ) {
			return $html;
		}
		$p = new WP_HTML_Tag_Processor( $html );
		while ( $p->next_tag( 'img' ) ) {
			if ( 'high' === $p->get_attribute( 'fetchpriority' ) ) {
				$p->remove_attribute( 'fetchpriority' );
			}
			if ( null !== $p->get_attribute( 'loading' ) ) {
				continue;
			}
			if ( null === $p->get_attribute( 'width' ) || null === $p->get_attribute( 'height' ) ) {
				$size = astra_child_speed_image_size( (string) $p->get_attribute( 'src' ) );
				if ( ! $size ) {
					continue;
				}
				$p->set_attribute( 'width', (string) $size[0] );
				$p->set_attribute( 'height', (string) $size[1] );
			}
			$p->set_attribute( 'loading', 'lazy' );
			if ( null === $p->get_attribute( 'decoding' ) ) {
				$p->set_attribute( 'decoding', 'async' );
			}
		}
		return $p->get_updated_html();
	},
	20
);
