<?php
/**
 * What every converted page needs, for every brand, registered once:
 *   - the runtime of each integrated brand (inc/class-brand.php), and the selected brand's front end
 *   - Kadence blocks made by the converter: their other attributes (kitAttrs: data-*, aria-*, role …) printed back,
 *     icons and drawings inside text printed as real inline SVG, and Kadence's forced CSS removed
 *   - shared sections: <!-- wp:block {"kitShared":"<key>"} /--> points to the brand's synced pattern
 *   - CSS layers (wp, astra, kadence, kit, site) and the shared kit files in assets/kit/
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/** The theme's version (style.css), for cache busting. */
function astra_child_version() {
	return (string) wp_get_theme()->get( 'Version' );
}

/** URL and version of a shared kit file (assets/kit/<file>). */
function astra_child_kit_url( $file ) {
	return get_stylesheet_directory_uri() . '/assets/kit/' . $file;
}
function astra_child_kit_ver( $file ) {
	$path = get_stylesheet_directory() . '/assets/kit/' . $file;
	return file_exists( $path ) ? (string) filemtime( $path ) : astra_child_version();
}

/** An icon from the page's sprite (brands/<slug>/assets/icons.svg, printed after <body>). */
function astra_child_sprite_icon( $name ) {
	return '<svg class="i" aria-hidden="true"><use href="#' . esc_attr( $name ) . '"/></svg>';
}

/* ------------------------------------------------------------- Brand runtimes */

foreach ( Astra_Child_Brand::all() as $astra_child_brand ) {
	$astra_child_brand->register_always();
}
if ( Astra_Child_Brand::active() ) {
	Astra_Child_Brand::active()->register_active();
}

/*
 * A brand without a converted website (DualCube …) gets the same mega menus as the converted ones: Appearance → Mega
 * Menus and "Mega menu" on menu items, mega.css and header.js; its code in brands/<brand>/mega/<key>.html (brand.json
 * "megas": key => menu item title). Its CSS styles the panels. Its blog posts, blog lists and docs pages are the
 * shared ones (templates/, assets/single-post/, assets/betterdocs/), as on the converted websites.
 */
$astra_child_plain = astra_child_brands()[ astra_child_active_brand() ] ?? null;
// Not for a standalone brand (astra_child_standalone()): its own theme code has its blog and its menus.
if ( ! Astra_Child_Brand::active() && $astra_child_plain && ! $astra_child_plain['standalone'] ) {
	Astra_Child_Brand::register_plain_blog();
}
if ( ! Astra_Child_Brand::active() && $astra_child_plain && ! $astra_child_plain['standalone'] && '' !== $astra_child_plain['prefix'] ) {
	$astra_child_meta = '_' . $astra_child_plain['prefix'] . '_mega_class';
	Astra_Child_Brand::register_mega_menus(
		$astra_child_plain['prefix'],
		static function ( $id ) use ( $astra_child_meta ) {
			return (string) get_post_meta( $id, $astra_child_meta, true );
		}
	);
	add_action(
		'wp_enqueue_scripts',
		static function () {
			wp_enqueue_style( 'astra-child-kit-mega', astra_child_kit_url( 'mega.css' ), array(), astra_child_kit_ver( 'mega.css' ) );
			wp_style_add_data( 'astra-child-kit-mega', 'path', get_stylesheet_directory() . '/assets/kit/mega.css' );
			wp_enqueue_script( 'astra-child-kit-header', astra_child_kit_url( 'header.js' ), array(), astra_child_kit_ver( 'header.js' ), true );
		},
		21
	);
	// Its mega menus are created once per theme version (never changed once they exist).
	add_action(
		'admin_init',
		static function () use ( $astra_child_plain ) {
			$done = $astra_child_plain['prefix'] . '_megas_version';
			if ( $astra_child_plain['megas'] && current_user_can( 'edit_theme_options' ) && get_option( $done ) !== astra_child_version() ) {
				astra_child_setup_plain_megas( $astra_child_plain );
				update_option( $done, astra_child_version(), false );
			}
		},
		20
	);
}

/**
 * The mega menus of a brand without a converted website: each one missing in Appearance → Mega Menus is created from
 * its file; one that exists is never changed (it may have been edited). A top-level item of the header menu with the
 * mega menu's title, and no mega menu yet, gets it.
 */
function astra_child_setup_plain_megas( array $brand ) {
	$type = $brand['prefix'] . '_mega';
	if ( ! post_type_exists( $type ) ) {
		return;
	}
	$ids = array();
	foreach ( $brand['megas'] as $key => $title ) {
		$key  = sanitize_key( $key );
		$file = $brand['dir'] . '/mega/' . $key . '.html';
		if ( '' === $key || ! is_readable( $file ) ) {
			continue;
		}
		$found = get_posts(
			array(
				'post_type'      => $type,
				'post_status'    => 'any',
				'meta_key'       => '_' . $brand['prefix'] . '_mega_key', // phpcs:ignore WordPress.DB.SlowDBQuery
				'meta_value'     => $key, // phpcs:ignore WordPress.DB.SlowDBQuery
				'posts_per_page' => 1,
				'fields'         => 'ids',
			)
		);
		if ( $found ) {
			$ids[ $title ] = (int) $found[0];
			continue;
		}
		$id = wp_insert_post(
			array(
				'post_type'    => $type,
				'post_status'  => 'publish',
				'post_title'   => $title,
				'post_content' => wp_slash( (string) file_get_contents( $file ) ), // phpcs:ignore WordPress.WP.AlternativeFunctions
			)
		);
		if ( $id && ! is_wp_error( $id ) ) {
			update_post_meta( $id, '_' . $brand['prefix'] . '_mega_key', $key );
			$ids[ $title ] = (int) $id;
		}
	}
	$menu = get_nav_menu_locations()['primary'] ?? 0;
	$meta = '_' . $brand['prefix'] . '_mega';
	foreach ( $menu ? (array) wp_get_nav_menu_items( $menu ) : array() as $item ) {
		if ( ! (int) $item->menu_item_parent && isset( $ids[ $item->title ] ) && ! get_post_meta( $item->ID, $meta, true ) ) {
			update_post_meta( $item->ID, $meta, $ids[ $item->title ] );
		}
	}
}

/* ------------------------------------------------------------------ CSS layers */

/**
 * Layer of a stylesheet that is not the theme's own: wp (WordPress core and plugins), astra, kadence (Kadence's
 * default block CSS), or '' for no layer (the theme's files and Kadence's CSS for each block's own settings).
 */
function astra_child_layer_of( $handle, $href = '' ) {
	// Kadence's navigation/header CSS: the site CSS has no rules for that markup, but its resets (* { padding:0 } …)
	// would win over a layer, so it stays unlayered.
	// WordPress's own toolbar (admin bar) and its icon font are not page content: unlayered, so Astra's and the site's
	// rules for ul, li, input … (in a layer) can never restyle the admin bar.
	if ( in_array( $handle, array( 'admin-bar', 'dashicons' ), true ) ) {
		return '';
	}
	if ( 0 === strpos( $handle, 'astra-child-' ) || 'kadence_blocks_css' === $handle || 0 === strpos( $handle, 'kadence-blocks-global-variables' ) || preg_match( '/^kadence-blocks-(navigation|header)/', $handle ) ) {
		return '';
	}
	if ( 0 === strpos( $handle, 'astra' ) ) {
		return 'astra';
	}
	if ( false !== strpos( (string) $href, '/kadence-blocks/' ) || 0 === strpos( $handle, 'kadence' ) || 0 === strpos( $handle, 'kb-' ) ) {
		return 'kadence';
	}
	return 'wp';
}

/**
 * The CSS of a stylesheet on this server (WordPress, a plugin or a theme), ready to print inline: relative url()s
 * made absolute, @charset removed. Null when it is external, missing, uses @import, or is larger than 64 KB (a big
 * file is better cached as its own request).
 */
function astra_child_local_css( $href ) {
	$url  = strtok( (string) $href, '?' );
	$home = set_url_scheme( site_url( '/' ) );
	$url  = set_url_scheme( 0 === strpos( $url, '//' ) ? 'https:' . $url : $url );
	if ( 0 !== strpos( $url, $home ) ) {
		return null;
	}
	$path = wp_normalize_path( ABSPATH . substr( $url, strlen( $home ) ) );
	if ( '.css' !== substr( $path, -4 ) || false !== strpos( $path, '..' ) || ! is_readable( $path ) || filesize( $path ) > 64 * 1024 ) {
		return null;
	}
	$css = (string) file_get_contents( $path ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	if ( false !== stripos( $css, '@import' ) ) {
		return null;
	}
	$css = (string) preg_replace( '/@charset\s+["\'][^"\']*["\'];?/i', '', $css );
	return function_exists( '_wp_normalize_relative_css_links' ) ? _wp_normalize_relative_css_links( $css, $url ) : $css;
}

/** Inline CSS of layered stylesheets (global styles, block library, Astra's dynamic CSS …): wrapped in their layer. */
function astra_child_layer_inline() {
	if ( is_admin() ) {
		return;
	}
	foreach ( wp_styles()->registered as $handle => $style ) {
		$layer = astra_child_layer_of( $handle, (string) $style->src );
		if ( '' === $layer || empty( $style->extra['after'] ) || ! empty( $style->extra['astra_child_layered'] ) ) {
			continue;
		}
		$css                                 = implode( "\n", array_filter( (array) $style->extra['after'], 'is_string' ) );
		$style->extra['after']               = array( '@layer ' . $layer . '{' . $css . '}' );
		$style->extra['astra_child_layered'] = true;
	}
}

/** The rules of a CSS text that style Astra's header markup (each rule keeps only its header selectors). */
function astra_child_astra_header_rules( $css ) {
	$header = '/#masthead|#ast-desktop-header|#ast-mobile-header|\.ast-builder-menu|\.ast-header-button-|\.ast-primary-header|\.ast-above-header|\.ast-below-header|\.site-(primary|above|below)-header-wrap|\.ast-header-html|\.site-logo-img|\.custom-logo-link|\.ast-mobile-popup|\.ast-mobile-header|\.main-header-bar|\.site-header-section|\.ast-builder-layout-element/';
	$out    = '';
	$len    = strlen( $css );
	$i      = 0;
	while ( $i < $len ) {
		$open = strpos( $css, '{', $i );
		if ( false === $open ) {
			break;
		}
		$prelude = trim( substr( $css, $i, $open - $i ) );
		$depth   = 1;
		$j       = $open + 1;
		while ( $j < $len && $depth ) {
			if ( '{' === $css[ $j ] ) {
				++$depth;
			} elseif ( '}' === $css[ $j ] ) {
				--$depth;
			}
			++$j;
		}
		$body = substr( $css, $open + 1, $j - $open - 2 );
		if ( '@' === substr( $prelude, 0, 1 ) ) {
			if ( preg_match( '/^@(media|supports)\b/i', $prelude ) ) {
				$inner = astra_child_astra_header_rules( $body );
				if ( '' !== $inner ) {
					$out .= $prelude . '{' . $inner . '}';
				}
			}
		} else {
			$keep = array();
			foreach ( explode( ',', $prelude ) as $selector ) {
				if ( preg_match( $header, $selector ) ) {
					$keep[] = trim( $selector );
				}
			}
			if ( $keep ) {
				$out .= implode( ',', $keep ) . '{' . $body . '}';
			}
		}
		$i = $j;
	}
	return $out;
}

/* ---------------------------------------------------- Kadence blocks of the converter */

/**
 * Icons and drawings inside text are images in the editor; the site prints the real SVG:
 *   <img class="kit-i" data-i="arrow" …>     → the sprite icon
 *   <img class="kit-svg" data-svg="<hash>" …> → the drawing from the brand's data/svgs.json
 * Older builds pointed src at brands/<slug>/assets/kit/(icons|svg)/<name>.svg instead: still understood.
 */
function astra_child_swap_svgs( $html ) {
	if ( false === strpos( $html, 'kit-i' ) && false === strpos( $html, 'kit-svg' ) ) {
		return $html;
	}
	return (string) preg_replace_callback(
		'#<img\b[^>]*\bclass="[^"]*\bkit-(i|svg)\b[^"]*"[^>]*>#',
		static function ( $m ) {
			$brand = null;
			if ( preg_match( '#\bdata-(i|svg)="([\w-]+)"#', $m[0], $d ) ) {
				$kind = 'i' === $d[1] ? 'icons' : 'svg';
				$name = $d[2];
			} elseif ( preg_match( '#/brands/([a-z0-9-]+)/assets/kit/(icons|svg)/([\w-]+)\.svg#', $m[0], $f ) ) {
				$kind  = $f[2];
				$name  = $f[3];
				$brand = Astra_Child_Brand::all()[ $f[1] ] ?? null;
			} else {
				return $m[0];
			}
			if ( 'icons' === $kind ) {
				return astra_child_sprite_icon( $name );
			}
			// A drawing: the active brand's first, then any brand that has it.
			$brands = array_filter( array_merge( array( $brand, Astra_Child_Brand::active() ), array_values( Astra_Child_Brand::all() ) ) );
			foreach ( $brands as $b ) {
				$svg = $b->svg( $name );
				if ( '' !== $svg ) {
					return $svg;
				}
			}
			// Not in the imported settings (block code copied from another build): the drawing in the image itself.
			$svg = astra_child_svg_from_img( $m[0] );
			return '' !== $svg ? $svg : $m[0];
		},
		$html
	);
}

/**
 * The SVG inside an image's data: URL (<img class="kit-svg" src="data:image/svg+xml,…">), as inline code that takes the
 * text colour. Only drawing elements and attributes are kept (no scripts, events, links or foreign content); '' when
 * there is none.
 */
function astra_child_svg_from_img( $img ) {
	if ( ! preg_match( '#\bsrc="data:image/svg\+xml(;base64)?,([^"]+)"#', $img, $m ) ) {
		return '';
	}
	$svg = $m[1] ? (string) base64_decode( $m[2], true ) : rawurldecode( html_entity_decode( $m[2], ENT_QUOTES ) ); // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions
	if ( false === stripos( $svg, '<svg' ) ) {
		return '';
	}
	static $allowed = null;
	if ( null === $allowed ) {
		$attrs   = array_fill_keys(
			array( 'xmlns', 'viewbox', 'width', 'height', 'fill', 'fill-rule', 'clip-rule', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray', 'stroke-opacity', 'opacity', 'transform', 'd', 'x', 'y', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'rx', 'ry', 'points', 'class', 'aria-hidden', 'role', 'focusable', 'preserveaspectratio', 'offset', 'stop-color', 'stop-opacity', 'gradientunits', 'gradienttransform', 'id', 'font-size', 'font-weight', 'text-anchor', 'dominant-baseline' ),
			true
		);
		$allowed = array_fill_keys( array( 'svg', 'g', 'path', 'circle', 'ellipse', 'rect', 'line', 'polyline', 'polygon', 'defs', 'lineargradient', 'radialgradient', 'stop', 'title', 'text', 'tspan' ), $attrs );
	}
	// The editor preview's grey (tools/kadence/svg-store.ts INK) was the text colour on the site.
	$svg = str_ireplace( array( "'#1f2937'", '"#1f2937"' ), array( "'currentColor'", '"currentColor"' ), $svg );
	$svg = (string) preg_replace( '#^.*?(<svg\b)#is', '$1', $svg );
	$svg = (string) preg_replace( '#<(script|style|foreignObject)\b.*?</\1\s*>#is', '', $svg );
	$svg = wp_kses( $svg, $allowed );
	if ( false === stripos( $svg, '<svg' ) ) {
		return '';
	}
	return false === stripos( $svg, 'aria-hidden' ) ? (string) preg_replace( '#<svg\b#i', '<svg aria-hidden="true"', $svg, 1 ) : $svg;
}

/** Regex (no delimiters) of the converter's block IDs: <prefix>_<6 hex>_<4 hex> (older builds <prefix><6 hex>_<4 hex>). */
function astra_child_kit_id_pattern() {
	static $id = null;
	if ( null === $id ) {
		$prefixes = array_map(
			static function ( $b ) {
				return preg_quote( $b->prefix, '/' );
			},
			Astra_Child_Brand::all()
		);
		$id       = $prefixes ? '(?:' . implode( '|', $prefixes ) . ')_?[0-9a-f]{6}_[0-9a-f]{4}' : '';
	}
	return $id;
}

/**
 * A converter block that Kadence gave a new ID in the editor (it does so for duplicated, pasted or inserted copies:
 * "<post ID>_<hex>-<hex>"): a Kadence block whose ID is not the converter's but which carries the converter's classes
 * or attributes. WordPress even adds inner-column-1 to the classes of such a column, which a new column never has.
 */
function astra_child_is_renamed_kit_block( $block ) {
	$attrs = (array) ( $block['attrs'] ?? array() );
	$uid   = (string) ( $attrs['uniqueID'] ?? '' );
	if ( '' === $uid || 0 !== strpos( (string) ( $block['blockName'] ?? '' ), 'kadence/' ) ) {
		return false;
	}
	$pattern = astra_child_kit_id_pattern();
	if ( '' !== $pattern && preg_match( '/^' . $pattern . '$/', $uid ) ) {
		return false;
	}
	return '' !== trim( (string) ( $attrs['className'] ?? '' ) ) || ! empty( $attrs['kitAttrs'] );
}

/** The renamed converter blocks (astra_child_is_renamed_kit_block) of some block content: their IDs. */
function astra_child_renamed_kit_ids( $content ) {
	$ids  = array();
	$walk = static function ( $blocks ) use ( &$walk, &$ids ) {
		foreach ( $blocks as $block ) {
			if ( astra_child_is_renamed_kit_block( $block ) ) {
				$ids[] = (string) $block['attrs']['uniqueID'];
			}
			if ( ! empty( $block['innerBlocks'] ) ) {
				$walk( $block['innerBlocks'] );
			}
		}
	};
	$walk( parse_blocks( (string) $content ) );
	return array_values( array_unique( $ids ) );
}

/**
 * Kadence prints a few values for every block even when no setting asks for them, and that CSS beats the site CSS:
 * position:relative on every Section (breaks fixed/absolute/sticky elements), display on headings, centring on
 * tablet/mobile, and margin, padding and box-shadow resets on buttons. Removed for the converter's blocks (IDs
 * <prefix>_<6 hex>_<4 hex>, older builds <prefix><6 hex>_<4 hex>), and for converter blocks Kadence gave a new ID
 * ($extra: see astra_child_renamed_kit_ids()); a value set in the Kadence sidebar is printed separately and stays.
 */
function astra_child_clean_kadence_css( $css, $extra = array() ) {
	$id = astra_child_kit_id_pattern();
	if ( '' === $id ) {
		return $css;
	}
	if ( $extra ) {
		$id = '(?:' . $id . '|' . implode( '|', array_map( 'preg_quote', $extra, array_fill( 0, count( $extra ), '/' ) ) ) . ')';
	}
	$css = (string) preg_replace( '/\.kadence-column' . $id . '\{position:relative;\}/', '', $css );
	$css = (string) preg_replace_callback(
		'/([^{}]*\.kt-adv-heading' . $id . '[^{]*\{)([^}]*)\}/',
		static function ( $m ) {
			return $m[1] . str_replace( 'display:block;', '', $m[2] ) . '}';
		},
		$css
	);
	$css = (string) preg_replace_callback(
		'/(\.kadence-column' . $id . ' > \.kt-inside-inner-col\{)([^}]*)\}/',
		static function ( $m ) {
			return $m[1] . str_replace( 'justify-content:center;', '', $m[2] ) . '}';
		},
		$css
	);
	$css = (string) preg_replace( '/(\.kadence-column' . $id . ' > \.kt-inside-inner-col\{)display:flex;\}/', '', $css );
	// Icon List: Kadence 3.9 always sets the list block's own top/bottom margin (0, or 1.5rem below when its margin
	// setting is empty), which cancels the site CSS margin of a converted list (.plan ul{margin-top:26px}).
	$css = (string) preg_replace( '/\.wp-block-kadence-iconlist\.kt-svg-icon-list-items' . $id . ':not\(\.this-stops-third-party-issues\)\{(?:margin-top:0px;)?margin-bottom:(?:0px|var\(--global-kb-spacing-sm, 1\.5rem\));\}/', '', $css );
	return (string) preg_replace_callback(
		'/(\.kb-btn' . $id . '\.kb-button\{)([^}]*)\}/',
		static function ( $m ) {
			return $m[1] . str_replace( array( 'padding:var(--kb-btn-padding);', 'margin:var(--kb-btn-margin);', 'box-shadow:none;' ), '', $m[2] ) . '}';
		},
		$css
	);
}

/** Adds attributes to the first tag of $html that is not a <style> (only those it does not have yet). */
function astra_child_add_attrs( $html, $attrs ) {
	if ( ! is_array( $attrs ) || ! $attrs ) {
		return $html;
	}
	$p = new WP_HTML_Tag_Processor( $html );
	while ( $p->next_tag() ) {
		if ( 'STYLE' === $p->get_tag() ) {
			continue;
		}
		foreach ( $attrs as $key => $value ) {
			if ( preg_match( '/^[a-zA-Z_:][a-zA-Z0-9_.:-]*$/', (string) $key ) && null === $p->get_attribute( $key ) ) {
				$p->set_attribute( $key, '' === $value ? true : (string) $value );
			}
		}
		break;
	}
	return $p->get_updated_html();
}

/* Kadence's CSS for the blocks of the page content, printed in <head>. */
add_action(
	'wp_print_styles',
	static function () {
		$style = wp_styles()->registered['kadence_blocks_css'] ?? null;
		if ( ! is_admin() && $style && ! empty( $style->extra['after'] ) ) {
			$extra                 = is_singular() ? astra_child_renamed_kit_ids( (string) get_post_field( 'post_content', get_queried_object_id(), 'raw' ) ) : array();
			$style->extra['after'] = array_map(
				static function ( $css ) use ( $extra ) {
					return astra_child_clean_kadence_css( $css, $extra );
				},
				array_filter( (array) $style->extra['after'], 'is_string' )
			);
		}
	},
	998
);

add_filter(
	'render_block',
	static function ( $html, $block ) {
		if ( is_admin() || '' === $html ) {
			return $html;
		}
		// Kadence's CSS printed next to a block (header and footer patterns …).
		if ( false !== strpos( $html, '<style' ) ) {
			$extra = astra_child_is_renamed_kit_block( $block ) ? array( (string) $block['attrs']['uniqueID'] ) : array();
			$html  = (string) preg_replace_callback(
				'#(<style[^>]*>)(.*?)(</style>)#s',
				static function ( $m ) use ( $extra ) {
					return $m[1] . astra_child_clean_kadence_css( $m[2], $extra ) . $m[3];
				},
				$html
			);
		}
		// An empty element the converter kept with a zero-width space (the editor drops empty elements): empty again.
		if ( false !== strpos( $html, "\u{200B}<" ) ) {
			$html = (string) preg_replace( '#(<([a-z][a-z0-9]*)\b[^>]*>)\x{200B}(</\2>)#u', '$1$3', $html );
		}
		return astra_child_swap_svgs( astra_child_add_attrs( $html, $block['attrs']['kitAttrs'] ?? array() ) );
	},
	20,
	2
);

/* Keep the converter's attributes when WordPress checks block attributes on the server. */
add_filter(
	'register_block_type_args',
	static function ( $args, $name ) {
		$extra = array();
		if ( 0 === strpos( $name, 'kadence/' ) || in_array( $name, array( 'core/image', 'core/table', 'vulopilot/faq', 'core/social-links' ), true ) ) {
			$extra = array(
				'kitAttrs' => array( 'type' => 'object' ),
				'kitPage'  => array( 'type' => 'string' ),
				'kitRows'  => array( 'type' => 'object' ),
			);
		} elseif ( 'core/block' === $name ) {
			$extra = array( 'kitShared' => array( 'type' => 'string' ) );
		}
		if ( $extra ) {
			$args['attributes'] = array_merge( (array) ( $args['attributes'] ?? array() ), $extra );
		}
		return $args;
	},
	10,
	2
);

/* Converted tables: the classes go from the <figure> to the <table>, the row classes (kitRows) to their rows. */
add_filter(
	'render_block_core/table',
	static function ( $html, $block ) {
		$class = (string) ( $block['attrs']['className'] ?? '' );
		if ( is_admin() || ! preg_match( '/\bkit-tbl\b/', $class ) ) {
			return $html;
		}
		$rows = (array) ( $block['attrs']['kitRows'] ?? array() );
		$p    = new WP_HTML_Tag_Processor( $html );
		$n    = 0;
		while ( $p->next_tag() ) {
			$tag = $p->get_tag();
			if ( 'FIGURE' === $tag ) {
				$p->set_attribute( 'class', 'wp-block-table kit-tbl' );
			} elseif ( 'TABLE' === $tag ) {
				$p->set_attribute( 'class', trim( str_replace( 'kit-tbl', 'kit-tbl-t', $class ) ) );
			} elseif ( 'TR' === $tag ) {
				foreach ( preg_split( '/\s+/', (string) ( $rows[ $n ] ?? '' ), -1, PREG_SPLIT_NO_EMPTY ) as $c ) {
					$p->add_class( $c );
				}
				++$n;
			}
		}
		return $p->get_updated_html();
	},
	10,
	2
);

/*
 * Converted social icons (kit-social): the site's icon and background colours. They are Customizer colours or mixes of
 * them (color-mix(…)), which WordPress's style filter removes from each link (style=""), so the links showed each
 * network's own colours. A link whose style came out empty gets the block's colours back.
 */
add_filter(
	'render_block_core/social-links',
	static function ( $html, $block ) {
		$attrs = (array) ( $block['attrs'] ?? array() );
		if ( is_admin() || ! preg_match( '/\bkit-social\b/', (string) ( $attrs['className'] ?? '' ) ) ) {
			return $html;
		}
		// Only colour values: names, #hex, var(), color-mix(), rgb() … (no ; { } or quotes).
		$clean = static function ( $v ) {
			$v = trim( (string) $v );
			return preg_match( '/^[#\w\s(),.%-]+$/', $v ) ? $v : '';
		};
		$style = array();
		$fg    = $clean( $attrs['iconColorValue'] ?? '' );
		$bg    = $clean( $attrs['iconBackgroundColorValue'] ?? '' );
		if ( '' !== $fg ) {
			$style[] = 'color:' . $fg;
		}
		if ( '' !== $bg ) {
			$style[] = 'background-color:' . $bg;
		}
		if ( ! $style ) {
			return $html;
		}
		$p = new WP_HTML_Tag_Processor( $html );
		while ( $p->next_tag( array( 'tag_name' => 'li' ) ) ) {
			if ( $p->has_class( 'wp-social-link' ) && '' === trim( (string) $p->get_attribute( 'style' ) ) ) {
				$p->set_attribute( 'style', implode( ';', $style ) );
			}
		}
		return $p->get_updated_html();
	},
	10,
	2
);

/*
 * FAQ blocks (VuloPilot FAQ, class kit-faq): one shared stylesheet (assets/kit/faq.css), the brand sets its look with
 * --faq-* variables. Loaded only where there is one: in <head> when the page's content has one, else when it renders.
 */
function astra_child_kit_faq_css() {
	wp_enqueue_style( 'astra-child-kit-faq', astra_child_kit_url( 'faq.css' ), array(), astra_child_kit_ver( 'faq.css' ) );
}
add_action(
	'wp_enqueue_scripts',
	static function () {
		if ( is_singular() && has_block( 'vulopilot/faq', get_queried_object() ) ) {
			astra_child_kit_faq_css();
		}
	},
	20
);
add_filter(
	'render_block_vulopilot/faq',
	static function ( $html, $block ) {
		if ( is_admin() ) {
			return $html;
		}
		$class = (string) ( $block['attrs']['className'] ?? '' );
		// A FAQ inside a blog post gets the brand's FAQ look without anyone adding the class (kit-faq).
		if ( ! preg_match( '/\bkit-faq\b/', $class ) && is_singular( 'post' ) ) {
			$html  = preg_replace( '/class="/', 'class="kit-faq ', $html, 1 );
			$class = 'kit-faq';
		}
		if ( preg_match( '/\bkit-faq\b/', $class ) ) {
			astra_child_kit_faq_css();
		}
		return $html;
	},
	10,
	2
);

/* --------------------------------------------------------------- Converted pages */

/**
 * Is this page a converted page (pasted from theme/kadence-code/<site>/, it carries its "kitPage" key)? Also used by
 * the WooCommerce add-on (a converted page as the Shop page, assets/woocommerce/woocommerce.php).
 */
function astra_child_is_kit_post( $post_id ) {
	return $post_id > 0 && false !== strpos( (string) get_post_field( 'post_content', $post_id ), '"kitPage":"' );
}

/** Shared section key → synced pattern ID, the selected brand's first. */
function astra_child_shared_ids() {
	$ids    = array();
	$active = Astra_Child_Brand::active();
	foreach ( Astra_Child_Brand::all() as $brand ) {
		if ( $brand !== $active ) {
			$ids += $brand->shared_ids();
		}
	}
	return ( $active ? $active->shared_ids() : array() ) + $ids;
}

/* Site: a pasted page's shared sections point to their synced pattern. */
add_filter(
	'render_block_data',
	static function ( $block ) {
		if ( 'core/block' === ( $block['blockName'] ?? '' ) && empty( $block['attrs']['ref'] ) && ! empty( $block['attrs']['kitShared'] ) ) {
			$ids = astra_child_shared_ids();
			$key = (string) $block['attrs']['kitShared'];
			if ( isset( $ids[ $key ] ) ) {
				$block['attrs']['ref'] = $ids[ $key ];
			}
		}
		return $block;
	}
);

/* Editor: the same attributes and shared-section IDs (assets/kit/editor.js). */
add_action(
	'enqueue_block_editor_assets',
	static function () {
		wp_enqueue_script( 'astra-child-kit-editor', astra_child_kit_url( 'editor.js' ), array( 'wp-hooks', 'wp-blocks', 'wp-data', 'wp-compose', 'wp-element' ), astra_child_kit_ver( 'editor.js' ), false );
		wp_add_inline_script( 'astra-child-kit-editor', 'window.KIT_SHARED=' . wp_json_encode( (object) astra_child_shared_ids() ) . ';', 'before' );
	}
);

/* ------------------------------------------------------------------ Additional CSS of the old website */

/** A stylesheet's top-level rules ("selector{…}", "@media …{…}"), keyed by the rule without comments and spaces. */
function astra_child_css_rules( $css ) {
	$css   = str_replace( '&gt;', '>', (string) preg_replace( '#/\*.*?\*/#s', '', (string) $css ) );
	$rules = array();
	$depth = 0;
	$start = 0;
	$size  = strlen( $css );
	for ( $i = 0; $i < $size; $i++ ) {
		$char = $css[ $i ];
		if ( '{' === $char ) {
			++$depth;
			continue;
		}
		if ( '}' === $char ) {
			$depth = max( 0, $depth - 1 );
		}
		if ( 0 === $depth && ( '}' === $char || ';' === $char ) ) {
			$rule = trim( substr( $css, $start, $i + 1 - $start ) );
			$rules[ preg_replace( '/\s+/', '', $rule ) ] = $rule;
			$start = $i + 1;
		}
	}
	$rest = trim( substr( $css, $start ) );
	if ( '' !== $rest ) {
		$rules[ preg_replace( '/\s+/', '', $rest ) ] = $rest;
	}
	return $rules;
}

/**
 * Customize → Additional CSS that came from the brand's old website: its rules are in the brand's CSS already, adapted
 * to the blocks, and the old ones, which load last and in no layer, would override the new design. The rules listed in
 * brands/<brand>/old-additional.css are therefore not printed; rules that are not in that list, or were changed, are.
 * What is saved in the Customizer stays as it is.
 */
add_filter(
	'wp_get_custom_css',
	static function ( $css ) {
		$file = get_stylesheet_directory() . '/brands/' . sanitize_key( astra_child_active_brand() ) . '/old-additional.css';
		if ( is_admin() || '' === trim( (string) $css ) || ! is_readable( $file ) ) {
			return $css;
		}
		$key  = 'astra_child_custom_css';
		$hash = md5( $css . '|' . filemtime( $file ) );
		$kept = get_transient( $key );
		if ( ! is_array( $kept ) || ( $kept['hash'] ?? '' ) !== $hash ) {
			$old  = astra_child_css_rules( file_get_contents( $file ) ); // phpcs:ignore WordPress.WP.AlternativeFunctions
			$kept = array(
				'hash' => $hash,
				'css'  => implode( "\n", array_diff_key( astra_child_css_rules( $css ), $old ) ),
			);
			set_transient( $key, $kept, WEEK_IN_SECONDS );
		}
		return $kept['css'];
	}
);
