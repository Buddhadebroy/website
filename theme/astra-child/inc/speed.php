<?php
/**
 * Page speed. Nothing here changes a page's Kadence blocks: only how the theme sends them to the browser.
 *
 * Every page of every brand (front end; not the Customizer preview, feeds or the editor):
 * - of the CSS Kadence makes for the page's blocks (all of it in <head>: 260–750 KB on a home page), only the rules
 *   that can apply to the header and the first sections stay in <head>; the rest is sent after the page content
 *   (astra_child_speed_split_kadence_css()), so the first screen is drawn once its own CSS has arrived;
 * - jQuery and the <head> scripts that need it moved to the end of the page, and the theme's scripts there deferred:
 *   none of them holds up the first paint (not on the WooCommerce cart, checkout and account pages);
 * - the reveal-on-scroll elements (.rv) of the first screen (the first two sections) shown at once, not after the
 *   scripts at the end of the page have loaded;
 * - every image of the page content, its synced patterns and the footer given its width and height when it has none
 *   (its space is kept while it loads), and WordPress's emoji script left out.
 * The mega menus' content is sent at the end of the page (inc/class-brand.php, register_mega_menus()).
 *
 * Only on the pages a brand lists in its brand.json "speed" (page keys, e.g. "speed": ["home"]):
 * - the latin web fonts of the site (Astra's local fonts) preloaded and the Google Fonts servers preconnected, so
 *   the first screen's headings are drawn in their own font at once instead of reflowing when it arrives;
 * - every image lazy-loaded and none with fetchpriority="high" (the first screen of a converted page is text; its
 *   graphics are HTML, not images);
 * - the stylesheets of BetterDocs, VuloForm and Spectra loaded without holding up the first paint (still applied,
 *   in case the page uses them).
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/** A page of the site being shown to a visitor (from the "wp" action on): the speed changes for every page apply. */
function astra_child_speed_front() {
	// A standalone brand's pages are sent as its own theme sent them (astra_child_standalone()).
	return ! astra_child_standalone() && did_action( 'wp' ) && ! is_admin() && ! is_feed() && ! is_embed() && ! is_customize_preview() && ! wp_doing_ajax() && ! ( defined( 'REST_REQUEST' ) && REST_REQUEST );
}

/*
 * Kadence's block CSS: the page is sent through astra_child_speed_split_kadence_css(). (Not Kadence's option to print
 * each block's CSS before the block: those <style> tags would sit between the blocks and break the site CSS that
 * counts siblings, such as :first-child or "+".)
 */
add_action(
	'template_redirect',
	static function () {
		if ( astra_child_speed_front() && ! is_404() && apply_filters( 'astra_child_speed_split_css', true ) ) {
			ob_start( 'astra_child_speed_split_kadence_css' );
		}
	},
	PHP_INT_MAX
);

/** The top-level rules of a stylesheet ("selector{…}" and "@media …{…}"), in order. */
function astra_child_speed_css_rules( $css ) {
	$rules = array();
	$depth = 0;
	$start = 0;
	$len   = strlen( $css );
	if ( ! preg_match_all( '/[{}]/', $css, $braces, PREG_OFFSET_CAPTURE ) ) {
		return trim( $css ) === '' ? array() : array( $css );
	}
	foreach ( $braces[0] as $b ) {
		if ( '{' === $b[0] ) {
			++$depth;
		} elseif ( $depth > 0 && 0 === --$depth ) {
			$rules[] = substr( $css, $start, $b[1] + 1 - $start );
			$start   = $b[1] + 1;
		}
	}
	if ( $start < $len && '' !== trim( substr( $css, $start ) ) ) {
		$rules[] = substr( $css, $start );
	}
	return $rules;
}

/**
 * Can this rule only apply to elements after the first part of the page? Yes when every selector of it names a class
 * or id that the first part does not have: a selector only looks at the element, its ancestors and the siblings
 * before it, which all come before the element in the page (Kadence uses no :has()).
 */
function astra_child_speed_css_late( $rule, array $early ) {
	$rule = trim( $rule );
	if ( '' === $rule ) {
		return false;
	}
	if ( '@' === $rule[0] ) {
		if ( ! preg_match( '/^@(media|supports|container)\b/i', $rule ) ) {
			return false; // @font-face, @keyframes, @import …: stay where they are.
		}
		$inner = substr( $rule, strpos( $rule, '{' ) + 1, -1 );
		$rules = astra_child_speed_css_rules( $inner );
		foreach ( $rules as $r ) {
			if ( ! astra_child_speed_css_late( $r, $early ) ) {
				return false;
			}
		}
		return (bool) $rules;
	}
	$selectors = explode( ',', substr( $rule, 0, (int) strpos( $rule, '{' ) ) );
	foreach ( $selectors as $sel ) {
		$late = false;
		$sel  = (string) preg_replace( '/:not\([^()]*(\([^()]*\)[^()]*)*\)/', '', $sel ); // :not(.x) does not need .x.
		if ( preg_match_all( '/([.#])(-?[_a-zA-Z][_a-zA-Z0-9-]*)/', $sel, $names, PREG_SET_ORDER ) ) {
			foreach ( $names as $n ) {
				if ( ! isset( $early[ $n[1] . $n[2] ] ) ) {
					$late = true;
					break;
				}
			}
		}
		if ( ! $late ) {
			return false;
		}
	}
	return true;
}

/**
 * The page as sent: Kadence's block CSS (<style id="kadence_blocks_css-inline-css"> in <head>) split in two. In
 * <head>: the rules that can apply to the header and the first sections (up to the fourth row layout of the page
 * content, or its first 60 KB). After the page content (</main>): the others, in their order, before the footer they
 * may also style.
 */
function astra_child_speed_split_kadence_css( $html ) {
	if ( ! is_string( $html ) || false === strpos( $html, 'kadence_blocks_css-inline-css' ) || ! preg_match( '#<style id=([\'"])kadence_blocks_css-inline-css\1[^>]*>(.*?)</style>#s', $html, $m, PREG_OFFSET_CAPTURE ) ) {
		return $html;
	}
	$body = strpos( $html, '<body' );
	$main = false === $body ? false : strpos( $html, '<main', $body );
	if ( false === $main ) {
		return $html;
	}
	// The first part: up to the fourth row layout of the content, or its first 60 KB on a page with fewer rows.
	$cut = $main;
	for ( $n = 0; $n < 4 && false !== $cut; $n++ ) {
		$cut = strpos( $html, 'kb-row-layout-wrap', $cut + 1 );
	}
	if ( false === $cut ) {
		$cut = $main + 60000;
		if ( $cut >= strlen( $html ) ) {
			return $html; // A short page: nothing worth moving.
		}
	}
	$cut   = (int) strrpos( substr( $html, 0, $cut ), '<' );
	$first = substr( $html, $body, $cut - $body );
	$early = array();
	if ( preg_match_all( '/\sclass=([\'"])(.*?)\1/s', $first, $cls ) ) {
		foreach ( $cls[2] as $list ) {
			foreach ( preg_split( '/\s+/', $list, -1, PREG_SPLIT_NO_EMPTY ) as $c ) {
				$early[ '.' . $c ] = true;
			}
		}
	}
	if ( preg_match_all( '/\sid=([\'"])(.*?)\1/', $first, $ids ) ) {
		foreach ( $ids[2] as $id ) {
			$early[ '#' . $id ] = true;
		}
	}
	$head = '';
	$late = '';
	foreach ( astra_child_speed_css_rules( $m[2][0] ) as $rule ) {
		if ( astra_child_speed_css_late( $rule, $early ) ) {
			$late .= $rule;
		} else {
			$head .= $rule;
		}
	}
	if ( '' === $late ) {
		return $html;
	}
	$end = strpos( $html, '</main>', $cut );
	if ( false === $end ) {
		$end = strrpos( $html, '</body>' );
	} else {
		$end += strlen( '</main>' );
	}
	if ( false === $end ) {
		return $html;
	}
	$html = substr( $html, 0, $end ) . '<style id="kadence_blocks_css-late">' . $late . '</style>' . substr( $html, $end );
	return substr( $html, 0, $m[2][1] ) . $head . substr( $html, $m[2][1] + strlen( $m[2][0] ) );
}

/** May jQuery and its <head> scripts wait for the end of the page? Not on WooCommerce's cart, checkout, account pages. */
function astra_child_speed_scripts_late() {
	if ( ! astra_child_speed_front() ) {
		return false;
	}
	foreach ( array( 'is_cart', 'is_checkout', 'is_account_page' ) as $fn ) {
		if ( function_exists( $fn ) && $fn() ) {
			return false;
		}
	}
	return (bool) apply_filters( 'astra_child_speed_scripts_late', true );
}

/** Does this script need jQuery (itself or through its dependencies)? */
function astra_child_speed_needs_jquery( WP_Scripts $scripts, $handle, array &$seen = array() ) {
	if ( in_array( $handle, array( 'jquery', 'jquery-core', 'jquery-migrate' ), true ) ) {
		return true;
	}
	if ( isset( $seen[ $handle ] ) || ! isset( $scripts->registered[ $handle ] ) ) {
		return false;
	}
	$seen[ $handle ] = true;
	foreach ( (array) $scripts->registered[ $handle ]->deps as $dep ) {
		if ( astra_child_speed_needs_jquery( $scripts, $dep, $seen ) ) {
			return true;
		}
	}
	return false;
}

/*
 * jQuery and every <head> script that needs it: printed at the end of the page instead (WordPress keeps their order,
 * and a script that needs jQuery is still printed after it). Scripts printed at the end of the page by the theme,
 * Astra and WooCommerce's tracking: deferred, when WordPress finds that safe (its own check: their dependents defer
 * too and no inline script must run right after them).
 */
add_action(
	'wp_enqueue_scripts',
	static function () {
		if ( ! astra_child_speed_scripts_late() ) {
			return;
		}
		$scripts = wp_scripts();
		foreach ( array_keys( $scripts->registered ) as $handle ) {
			if ( ! $scripts->get_data( $handle, 'group' ) && astra_child_speed_needs_jquery( $scripts, $handle ) ) {
				$scripts->add_data( $handle, 'group', 1 );
			}
		}
	},
	PHP_INT_MAX
);
add_action(
	'wp_print_footer_scripts',
	static function () {
		if ( ! astra_child_speed_scripts_late() ) {
			return;
		}
		$scripts = wp_scripts();
		foreach ( array_keys( $scripts->registered ) as $handle ) {
			if ( ! $scripts->get_data( $handle, 'strategy' ) && preg_match( '/^(astra-child-|astra-theme-js$|astra-mobile-cart$|sourcebuster-js$|wc-order-attribution$|uagb-|uag-script-)/', $handle ) ) {
				$scripts->add_data( $handle, 'strategy', 'defer' );
			}
		}
	},
	1
);

add_action(
	'wp',
	static function () {
		if ( ! astra_child_speed_front() ) {
			return;
		}
		// WordPress's emoji detection script and styles.
		remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
		remove_action( 'wp_print_styles', 'print_emoji_styles' );
		remove_action( 'wp_enqueue_scripts', 'wp_enqueue_emoji_styles' );

		// The first screen (the first two sections of a converted page): its reveal-on-scroll elements visible at once.
		add_action(
			'wp_head',
			static function () {
				$first = array(
					'body.kit-page .entry-content > section.kit-row:nth-of-type(-n+2)',
					'body.kit-page .entry-content > .wp-block-kadence-column > .kt-inside-inner-col > section:nth-of-type(-n+2)',
				);
				$css = array();
				foreach ( $first as $f ) {
					$css[] = $f . ' .rv,' . $f . '.rv{opacity:1;transform:none;transition:none}' . $f . ' .rv > .kt-inside-inner-col{transition:none}';
				}
				echo '<style id="astra-child-speed">' . implode( '', $css ) . '</style>' . "\n"; // phpcs:ignore WordPress.Security.EscapeOutput -- fixed CSS.
			},
			100
		);
	}
);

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
				$local = astra_child_speed_fonts();
				if ( ! $local ) {
					// Astra loads the fonts from Google (not "Load Google Fonts Locally"): their servers reached early.
					echo '<link rel="preconnect" href="https://fonts.googleapis.com">' . "\n" . '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' . "\n";
				}
				foreach ( $local as $url ) {
					printf( '<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n", esc_url( $url ) );
				}
			},
			1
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

// Images: every page gives an image without a size its width and height (so its space is kept while it loads); the
// pages listed in "speed" also lazy-load them and drop fetchpriority="high". An image whose size is not known is left
// as it is there: lazy-loaded without a size, it would push the page down as it arrives.
add_filter(
	'render_block',
	static function ( $html ) {
		if ( '' === $html || false === stripos( $html, '<img' ) || ! astra_child_speed_front() ) {
			return $html;
		}
		$lazy = astra_child_speed_page();
		$p    = new WP_HTML_Tag_Processor( $html );
		while ( $p->next_tag( 'img' ) ) {
			if ( $lazy && 'high' === $p->get_attribute( 'fetchpriority' ) ) {
				$p->remove_attribute( 'fetchpriority' );
			}
			if ( null === $p->get_attribute( 'width' ) || null === $p->get_attribute( 'height' ) ) {
				$size = astra_child_speed_image_size( (string) $p->get_attribute( 'src' ) );
				if ( ! $size ) {
					continue;
				}
				$p->set_attribute( 'width', (string) $size[0] );
				$p->set_attribute( 'height', (string) $size[1] );
			}
			if ( ! $lazy || null !== $p->get_attribute( 'loading' ) ) {
				continue;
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
