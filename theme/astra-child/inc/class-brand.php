<?php
/**
 * The runtime of an integrated brand (one instance per brand), shared by every brand.
 *
 * The converter writes each brand's site files into brands/<slug>/assets/ and graphics/<slug>/,
 * and its settings and pattern code (footer, mega menus, shared sections) into one import file (Customize → Website Brand → Import, inc/import.php). This class turns them into the WordPress site:
 *
 *   Always, for every brand   shortcodes [<prefix>_icon], [<prefix>_year], [<prefix>_graphic], the brand's synced
 *                             patterns (shared sections), and the data the shared blocks and filters need.
 *   Only the selected brand   page CSS/JS, CSS layers, icon sprite, body classes, editor canvas CSS, Astra header,
 *                             menu and mega menus, footer and full-width kit pages.
 *
 * Everything WordPress stores keeps the brand's prefix (post type <prefix>_mega, meta _<prefix>_*, options
 * <prefix>_*_done), so sites set up with the earlier per-brand runtime keep working.
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/** One integrated brand. */
final class Astra_Child_Brand {

	/** @var string brands/<slug>/ */
	public $slug;
	/** @var string MultiVendorX */
	public $label;
	/** @var string mvx */
	public $prefix;
	/** @var string Path of brands/<slug>/ */
	public $dir;
	/** @var string URL of brands/<slug>/ */
	public $uri;
	/** @var string Path of graphics/<slug>/ */
	public $graphics_dir;

	/** @var array data/*.json cache */
	private $cache = array();

	/** @var array<string,string> The mega menus' content, printed at the end of the page (register_mega_menus()). */
	private static $mega_templates = array();
	/** @var string|null */
	private $page_key = null;
	/** @var array|null */
	private $shared_ids = null;
	/** @var array<string,string> */
	private $pattern_cache = array();

	/** @var Astra_Child_Brand[] */
	private static $all = array();

	/** Every integrated brand: slug => instance. */
	public static function all() {
		if ( ! self::$all ) {
			foreach ( astra_child_brands() as $slug => $b ) {
				if ( $b['integrated'] ) {
					self::$all[ $slug ] = new self( $b );
				}
			}
		}
		return self::$all;
	}

	/** The selected brand, when it is integrated. */
	public static function active() {
		return self::all()[ astra_child_active_brand() ] ?? null;
	}

	private function __construct( array $b ) {
		$this->slug         = $b['slug'];
		$this->label        = $b['label'];
		$this->prefix       = $b['prefix'];
		$this->dir          = $b['dir'];
		$this->uri          = $b['uri'];
		$this->graphics_dir = get_stylesheet_directory() . '/graphics/' . $b['slug'];
	}

	/* ------------------------------------------------------------------ Data */

	/**
	 * One part of the website's settings (pages, header/menu, tokens …) as an array (cached): from its import
	 * (Customize → Website Brand → Import, inc/import.php), else from data/<part>.json of themes built before imports.
	 */
	public function data( $name ) {
		if ( ! isset( $this->cache[ $name ] ) ) {
			$imported = astra_child_imported_data( $this->slug );
			if ( $imported ) {
				$this->cache[ $name ] = (array) ( $imported[ $name ] ?? array() );
			} else {
				$file                 = $this->dir . '/data/' . $name . '.json';
				$this->cache[ $name ] = file_exists( $file ) ? (array) json_decode( (string) file_get_contents( $file ), true ) : array(); // phpcs:ignore WordPress.WP.AlternativeFunctions
			}
			if ( 'pages' === $name ) {
				$this->cache[ $name ] = $this->complete_pages( $this->cache[ $name ] );
			}
		}
		return $this->cache[ $name ];
	}

	/**
	 * Pages added to the website after its settings were imported: the theme has their CSS
	 * (assets/css/pages/<key>.css) but the imported page list does not know them. They get the site-wide
	 * defaults plus their own CSS/JS, so a new page looks right before the settings are imported again.
	 */
	private function complete_pages( array $pages ) {
		if ( empty( $pages['_default'] ) ) {
			return $pages;
		}
		foreach ( (array) glob( $this->dir . '/assets/css/pages/*.css' ) as $file ) {
			$key = basename( (string) $file, '.css' );
			if ( isset( $pages[ $key ] ) || ! preg_match( '/^[a-z0-9_-]+$/', $key ) ) {
				continue;
			}
			$page          = (array) $pages['_default'];
			$page['css']   = array_merge( (array) ( $page['css'] ?? array() ), array( 'assets/css/pages/' . $key . '.css' ) );
			$js            = 'assets/js/pages/' . $key . '.js';
			$page['js']    = array_merge( (array) ( $page['js'] ?? array() ), file_exists( $this->dir . '/' . $js ) ? array( $js ) : array() );
			$page['added'] = true; // Only for pages (page_key()): a blog post keeps the shared post design.
			$pages[ $key ] = $page;
		}
		return $pages;
	}

	/** Version of a brand file, for cache busting. */
	public function ver( $file ) {
		$path = $this->dir . '/' . ltrim( $file, '/' );
		return file_exists( $path ) ? (string) filemtime( $path ) : astra_child_version();
	}

	/**
	 * Key of the page being shown ("home", "pricing" …), or '' for normal WordPress pages.
	 * Every page pasted from theme/kadence-code/<site>/ carries its key ("kitPage"), so the slug can be anything.
	 */
	public function page_key() {
		if ( null !== $this->page_key ) {
			return $this->page_key;
		}
		$this->page_key = '';
		$pages          = $this->data( 'pages' );
		if ( is_singular() ) {
			$id      = get_queried_object_id();
			$content = (string) get_post_field( 'post_content', $id );
			$slug    = (string) get_post_field( 'post_name', $id );
			// The marker of a converted page's first section. A section copied into a page written in WordPress (its
			// own paragraphs, headings, lists, which converted pages never have) brings the marker along: that page
			// stays a normal Astra page, with its container and spacing.
			$copied = preg_match( '/"kitPage":"([a-z0-9_-]+)"/', $content, $m ) && $m[1] !== $slug
				&& preg_match( '/<!-- wp:(paragraph|heading|list|table|quote)[\s{>]/', $content );
			$known = static function ( $key ) use ( $pages ) {
				return isset( $pages[ $key ] ) && ( empty( $pages[ $key ]['added'] ) || is_page() );
			};
			if ( $m && ! $copied && $known( $m[1] ) ) {
				$this->page_key = $m[1];
			} elseif ( $known( $slug ) && false !== strpos( $content, 'wp:kadence/' ) ) {
				$this->page_key = $slug;
			}
		}
		return $this->page_key;
	}

	/** Settings of the page being shown (CSS, JS, body classes), or the site-wide defaults. */
	public function page() {
		$pages = $this->data( 'pages' );
		$key   = $this->page_key();
		// A blog post: the site's own CSS/JS (fonts, header, footer); its design is the shared
		// assets/single-post/ (inc/single-post.php), not a per-site file.
		if ( ! $key && $this->is_single_design() ) {
			return $pages['_default'] ?? array();
		}
		return $key ? $pages[ $key ] : ( $pages['_default'] ?? array() );
	}

	/**
	 * Every blog post and blog archive of every brand: the shared templates/single-post.php and
	 * templates/archive-post.php (one structure each; their look is assets/single-post/single-post.css,
	 * inc/single-post.php).
	 */
	public static function single_template( $template ) {
		if ( ! astra_child_is_blog_view() ) {
			return $template;
		}
		$file = get_stylesheet_directory() . ( is_singular( 'post' ) ? '/templates/single-post.php' : '/templates/archive-post.php' );
		return file_exists( $file ) ? $file : $template;
	}

	/**
	 * The same blog design for a brand without a converted website (DualCube …): the shared templates, and their CSS
	 * and JS (inc/single-post.php), full width without Astra's sidebar, as on the converted websites (register_layout()).
	 */
	public static function register_plain_blog() {
		add_filter( 'template_include', array( __CLASS__, 'single_template' ), 99 );
		add_filter( 'astra_page_layout', static fn( $layout ) => astra_child_is_blog_view() ? 'no-sidebar' : $layout );
		add_filter( 'astra_get_content_layout', static fn( $layout ) => astra_child_is_blog_view() ? 'page-builder' : $layout );
		add_filter(
			'body_class',
			static fn( $classes ) => astra_child_is_blog_view() ? array_merge( $classes, array( 'kit-page', 'kit-single' ) ) : $classes
		);
	}

	/** A blog post or a list of blog posts: the shared blog design, for every brand (astra_child_is_blog_view()). */
	public function is_single_design() {
		return astra_child_is_blog_view();
	}

	/** Is this page built from the converter's Kadence code? */
	public function is_kit_page() {
		return '' !== $this->page_key();
	}

	/** Inline SVG drawing by hash (data/svgs.json), or ''. */
	public function svg( $hash ) {
		$svgs = $this->data( 'svgs' );
		return isset( $svgs[ $hash ] ) ? (string) $svgs[ $hash ] : '';
	}

	/**
	 * Block code of a pattern (footer, mega/<key>, shared/<key>, insert/<name>), or '': from the website's import file
	 * (its "patterns" part, Customize → Website Brand → Import). The theme has no pattern files.
	 */
	public function pattern_file( $name ) {
		$patterns = $this->data( 'patterns' );
		if ( isset( $patterns[ $name ] ) && is_string( $patterns[ $name ] ) ) {
			return $patterns[ $name ];
		}
		return '';
	}

	/** The hand-made insert patterns of the website: name => block code (from the import file). */
	private function insert_patterns() {
		$codes = array();
		foreach ( $this->data( 'patterns' ) as $name => $code ) {
			if ( is_string( $code ) && 0 === strpos( (string) $name, 'insert/' ) ) {
				$codes[ substr( (string) $name, 7 ) ] = $code;
			}
		}
		return $codes;
	}

	/* ------------------------------------------------------------- Graphics */

	/** Every graphic: name => label (first line of each graphic.php doc comment). */
	public function graphics() {
		if ( ! isset( $this->cache['_graphics'] ) ) {
			$list = array();
			foreach ( glob( $this->graphics_dir . '/*/graphic.php' ) ?: array() as $file ) {
				$head          = (string) file_get_contents( $file, false, null, 0, 400 ); // phpcs:ignore WordPress.WP.AlternativeFunctions
				$name          = basename( dirname( $file ) );
				$list[ $name ] = preg_match( '/\*\s+([^\n*][^\n]*)/', $head, $m ) ? trim( $m[1] ) : $name;
			}
			$this->cache['_graphics'] = (array) apply_filters( 'astra_child_graphics', $list, $this->slug );
		}
		return $this->cache['_graphics'];
	}

	/**
	 * The table of a post made with a brand's earlier theme (VuloMail 1.x: {"part":"table"}). The converted graphic is
	 * the <table> itself and has no marker: it is the only table made for the post being shown, else $name (nothing).
	 */
	private function post_table( $name ) {
		$slug   = is_singular() ? (string) get_post_field( 'post_name', get_queried_object_id() ) : '';
		$tables = array();
		foreach ( '' === $slug ? array() : ( glob( $this->graphics_dir . '/' . $slug . '-*/graphic.php' ) ?: array() ) as $file ) {
			$folder = basename( dirname( $file ) );
			$code   = (string) file_get_contents( $file ); // phpcs:ignore WordPress.WP.AlternativeFunctions
			if ( preg_match( '/\?>\s*<table\b/', $code ) && in_array( $slug, $this->graphic_pages( $folder ), true ) ) {
				$tables[] = $folder;
			}
		}
		return 1 === count( $tables ) ? $tables[0] : $name;
	}

	/**
	 * HTML of one graphic. Its root element gets the classes (kit-graphic kit-graphic-<name> + class), style and
	 * other attributes, so there is no wrapper around the graphic's own HTML (the site CSS expects none).
	 *
	 * @param string $name Graphic name (folder in graphics/<slug>/).
	 * @param array  $opt  class, style, attrs (more attributes), args (passed to graphic.php as $args).
	 */
	/**
	 * The folder of a graphic in graphics/<slug>/. Pages made before graphics were named by page ("home-11") name them
	 * by their marker ("cost-chart", the class <prefix>-graphic-<marker> of the graphic's root element): those names
	 * still work. A marker used by several graphics gets the one made for the page being shown, else the one used on
	 * the most pages.
	 */
	public function graphic_folder( $name ) {
		$name = sanitize_key( $name );
		if ( '' === $name || file_exists( $this->graphics_dir . '/' . $name . '/graphic.php' ) ) {
			return $name;
		}
		if ( ! isset( $this->cache['_graphic_markers'] ) ) {
			$markers = array();
			foreach ( glob( $this->graphics_dir . '/*/graphic.php' ) ?: array() as $file ) {
				$code = (string) file_get_contents( $file ); // phpcs:ignore WordPress.WP.AlternativeFunctions
				if ( preg_match( '/-graphic-([a-z0-9-]+)/', $code, $m ) ) {
					$markers[ $m[1] ][] = basename( dirname( $file ) );
				}
				// The class of a graphic made from an earlier theme's part ("vm-graphic vm-g-postmark"): that part.
				if ( preg_match( '/class="[a-z]+-graphic\s+[a-z]+-g-([a-z0-9-]+)/', $code, $m ) ) {
					$markers[ $m[1] ][] = basename( dirname( $file ) );
				}
			}
			$this->cache['_graphic_markers'] = $markers;
		}
		$found = $this->cache['_graphic_markers'][ $name ] ?? array();
		if ( ! $found ) {
			return 'table' === $name ? $this->post_table( $name ) : $name;
		}
		// The page being shown, by its key, its slug, or parent and slug (/compare/wpforms/ → compare-wpforms).
		$keys = array( $this->page_key() );
		if ( is_singular() ) {
			$id     = get_queried_object_id();
			$slug   = (string) get_post_field( 'post_name', $id );
			$parent = (int) wp_get_post_parent_id( $id );
			$keys[] = $slug;
			$keys[] = $parent ? get_post_field( 'post_name', $parent ) . '-' . $slug : '';
		}
		$keys = array_filter( $keys );
		foreach ( $found as $folder ) {
			if ( array_intersect( $keys, $this->graphic_pages( $folder ) ) ) {
				return $folder;
			}
		}
		// Else the one used on the most pages (the general version).
		natsort( $found );
		$best = (string) reset( $found );
		foreach ( $found as $folder ) {
			if ( count( $this->graphic_pages( $folder ) ) > count( $this->graphic_pages( $best ) ) ) {
				$best = $folder;
			}
		}
		return $best;
	}

	public function graphic( $name, $opt = array() ) {
		$name = $this->graphic_folder( $name );
		$file = $this->graphics_dir . '/' . $name . '/graphic.php';
		if ( '' === $name || ! file_exists( $file ) ) {
			return current_user_can( 'edit_posts' ) ? '<p style="color:#c00">' . esc_html( $this->label ) . ': unknown graphic "' . esc_html( $name ) . '"</p>' : '';
		}
		ob_start();
		$args = $opt['args'] ?? array(); // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals -- read by graphic.php.
		include $file;
		$html = trim( (string) ob_get_clean() );
		$p    = new WP_HTML_Tag_Processor( $html );
		if ( ! $p->next_tag() ) {
			return $html;
		}
		foreach ( preg_split( '/\s+/', trim( 'kit-graphic kit-graphic-' . $name . ' ' . ( $opt['class'] ?? '' ) ) ) as $class ) {
			$p->add_class( $class );
		}
		if ( ! empty( $opt['style'] ) ) {
			$p->set_attribute( 'style', trim( (string) $p->get_attribute( 'style' ) . ';' . $opt['style'], ';' ) );
		}
		foreach ( (array) ( $opt['attrs'] ?? array() ) as $key => $value ) {
			$p->set_attribute( $key, $value );
		}
		return $p->get_updated_html();
	}

	/** The pages a graphic was made for ("Used on:" in its graphic.php): there their page CSS styles it. */
	public function graphic_pages( $name ) {
		$file = $this->graphics_dir . '/' . $this->graphic_folder( $name ) . '/graphic.php';
		$head = file_exists( $file ) ? (string) file_get_contents( $file, false, null, 0, 400 ) : ''; // phpcs:ignore WordPress.WP.AlternativeFunctions
		return preg_match( '/Used on:\s*([^\n]*)/', $head, $m ) ? array_filter( array_map( 'trim', explode( ',', $m[1] ) ) ) : array();
	}

	/**
	 * A graphic's own CSS (graphics/<slug>/<name>/style.css, its rules from its page's CSS, made by the build) for
	 * every graphic of this brand used in $content on a page it was not made for, so it looks the same on any page.
	 * Graphics in synced patterns count too. $editor: the editor copies (style.editor.css) of every graphic.
	 */
	public function enqueue_graphics( $content, $editor = false ) {
		$names = array();
		if ( $editor ) {
			$names = array_keys( $this->graphics() );
		} else {
			$content = (string) $content;
			if ( preg_match_all( '/<!-- wp:block \{"ref":(\d+)/', $content, $refs ) ) {
				foreach ( array_unique( $refs[1] ) as $ref ) {
					$content .= (string) get_post_field( 'post_content', (int) $ref );
				}
			}
			if ( ! preg_match_all( '#<!-- wp:' . preg_quote( $this->slug, '#' ) . '/graphic \{[^}]*"name":"([a-z0-9_-]+)"#', $content, $m ) ) {
				return;
			}
			$key = $this->page_key();
			foreach ( array_unique( array_map( array( $this, 'graphic_folder' ), $m[1] ) ) as $name ) {
				if ( '' === $key || ! in_array( $key, $this->graphic_pages( $name ), true ) ) {
					$names[] = $name;
				}
			}
		}
		$file = $editor ? 'style.editor.css' : 'style.css';
		foreach ( $names as $name ) {
			$path = $this->graphics_dir . '/' . $name . '/' . $file;
			if ( file_exists( $path ) ) {
				wp_enqueue_style( 'astra-child-graphic-' . $this->slug . '-' . $name, get_stylesheet_directory_uri() . '/graphics/' . $this->slug . '/' . $name . '/' . $file, array(), (string) filemtime( $path ) );
			}
		}
	}

	/* ------------------------------------------------ Shared sections (patterns) */

	/** The synced pattern made for a shared section, or null. */
	public function shared_post( $key ) {
		$found = get_posts(
			array(
				'post_type'      => 'wp_block',
				'post_status'    => array( 'publish', 'draft', 'private' ),
				'meta_key'       => '_' . $this->prefix . '_shared_key', // phpcs:ignore WordPress.DB.SlowDBQuery
				'meta_value'     => $key, // phpcs:ignore WordPress.DB.SlowDBQuery
				'posts_per_page' => 1,
				'no_found_rows'  => true,
			)
		);
		return $found ? $found[0] : null;
	}

	/** Shared section key → synced pattern ID, for the ones that exist. */
	public function shared_ids() {
		if ( null === $this->shared_ids ) {
			$this->shared_ids = array();
			foreach ( array_keys( $this->data( 'shared' ) ) as $key ) {
				$post = $this->shared_post( $key );
				if ( $post ) {
					$this->shared_ids[ $key ] = (int) $post->ID;
				}
			}
		}
		return $this->shared_ids;
	}

	/** Create the missing synced patterns (pattern_file( 'shared/<key>' ), never changed after that). */
	public function setup_shared( $reset = false ) {
		$created = array();
		foreach ( $this->data( 'shared' ) as $key => $section ) {
			$code = $this->pattern_file( 'shared/' . $key );
			$post = '' !== $code ? $this->shared_post( $key ) : null;
			if ( $post && $this->refresh_post( $post, $code, $reset ) ) {
				/* translators: %s: pattern name */
				$created[] = sprintf( __( '%s updated', 'astra-child' ), $post->post_title );
			}
			if ( '' === $code || $post ) {
				continue;
			}
			$title = $this->label . ': ' . $section['title'];
			$id    = wp_insert_post(
				array(
					'post_type'    => 'wp_block',
					'post_title'   => $title,
					'post_status'  => 'publish',
					'post_content' => wp_slash( $code ),
				)
			);
			if ( $id && ! is_wp_error( $id ) ) {
				update_post_meta( $id, '_' . $this->prefix . '_shared_key', $key );
				$this->remember_code( $id );
				$created[] = $title;
			}
		}
		return $created;
	}

	/* ------------------------------------------------ Colours, fonts, buttons (Customizer) */

	/** An Astra setting, or $default when Astra (or the setting) is missing. */
	private static function astra( $key, $default = '' ) {
		$value = function_exists( 'astra_get_option' ) ? astra_get_option( $key, $default ) : $default;
		return is_string( $value ) && '' !== $value ? $value : $default;
	}

	/** A colour or font value safe inside a CSS declaration. */
	public static function css_value( $value ) {
		return trim( (string) preg_replace( '/[;{}<>]/', '', (string) $value ) );
	}

	/**
	 * The site CSS has no hardcoded colours and no font families (fonts: Customize → Global → Typography only) (tools/kadence/tokens.ts, buttons.ts): it uses
	 *   --ast-global-color-N          Customize → Global → Colors (Astra prints these)
	 *   --kit-color-N                 Customize → <Brand> colours & fonts (brand colours outside the palette)
	 *   --kit-btn-*                   Customize → Global → Buttons (the site's primary button)
	 * This prints their values.
	 */
	public function tokens_css() {
		$tokens = $this->data( 'tokens' );
		$p      = $this->prefix;
		$out    = array();
		foreach ( (array) ( $tokens['colors'] ?? array() ) as $name => $default ) {
			$value = sanitize_hex_color( (string) get_theme_mod( $p . '_' . $name, $default ) );
			$out[] = '--' . $name . ':' . ( $value ? $value : $default );
		}
		$button = $this->data( 'buttons' );
		if ( ! empty( $button['primary'] ) ) {
			$vars = array(
				'bg'          => array( 'button-bg-color', $button['bg'] ?? '' ),
				'bg-hover'    => array( 'button-bg-h-color', $button['bgHover'] ?? '' ),
				'color'       => array( 'button-color', $button['color'] ?? '' ),
				'color-hover' => array( 'button-h-color', $button['colorHover'] ?? '' ),
			);
			// Kadence's own default button colours (--global-palette-btn-*) follow the same settings.
			$kadence = array(
				'bg'          => 'bg',
				'bg-hover'    => 'bg-hover',
				'color'       => '',
				'color-hover' => 'hover',
			);
			foreach ( $vars as $name => $v ) {
				$value = self::css_value( self::astra( $v[0], (string) $v[1] ) );
				if ( '' !== $value ) {
					$out[] = '--kit-btn-' . $name . ':' . $value;
					$out[] = '--global-palette-btn' . ( '' !== $kadence[ $name ] ? '-' . $kadence[ $name ] : '' ) . ':var(--kit-btn-' . $name . ')';
				}
			}
			if ( isset( $button['radius'] ) ) {
				$radius = function_exists( 'astra_get_option' ) ? astra_get_option( 'button-radius-fields' ) : null;
				$top    = is_array( $radius ) && isset( $radius['desktop']['top'] ) && '' !== $radius['desktop']['top'] ? $radius['desktop']['top'] : $button['radius'];
				$unit   = is_array( $radius ) && ! empty( $radius['desktop-unit'] ) ? $radius['desktop-unit'] : 'px';
				$out[]  = '--kit-btn-radius:' . (float) $top . ( in_array( $unit, array( 'px', 'em', 'rem', '%' ), true ) ? $unit : 'px' );
			}
		}
		return $out ? ':root{' . implode( ';', $out ) . '}' : '';
	}

	/** Customize → "<Brand> colours & fonts": the brand colours that are not Astra global settings. */
	private function register_tokens() {
		add_action(
			'wp_head',
			function () {
				$css = $this->tokens_css();
				if ( $css ) {
					echo '<style id="astra-child-tokens">' . $css . '</style>' . "\n"; // phpcs:ignore WordPress.Security.EscapeOutput -- built from sanitized values.
				}
			},
			2
		);
		add_action(
			'customize_register',
			function ( $wp_customize ) {
				$tokens = $this->data( 'tokens' );
				if ( empty( $tokens['colors'] ) ) {
					return;
				}
				$p       = $this->prefix;
				$section = $p . '_tokens';
				$wp_customize->add_section(
					$section,
					array(
						/* translators: %s: brand name */
						'title'       => sprintf( __( '%s colours & fonts', 'astra-child' ), $this->label ),
						'priority'    => 2,
						'description' => esc_html__( 'Main colours: Global → Colors. Buttons: Global → Buttons. Body and heading fonts: Global → Typography (when set there, it wins over the fonts below). Here: the brand\'s other colours and fonts.', 'astra-child' ),
					)
				);
				$i = 0;
				foreach ( (array) ( $tokens['colors'] ?? array() ) as $name => $default ) {
					++$i;
					$wp_customize->add_setting(
						$p . '_' . $name,
						array(
							'default'           => $default,
							'sanitize_callback' => 'sanitize_hex_color',
						)
					);
					$wp_customize->add_control(
						new WP_Customize_Color_Control(
							$wp_customize,
							$p . '_' . $name,
							array(
								/* translators: %d: number */
								'label'   => sprintf( __( 'Brand colour %d', 'astra-child' ), $i ),
								'section' => $section,
							)
						)
					);
				}
			}
		);
	}

	/* ------------------------------------------------ Always, for every brand */

	public function register_always() {
		$p = $this->prefix;

		// [<prefix>_icon arrow]: an icon from the sprite. [<prefix>_year]: the current year.
		add_shortcode(
			$p . '_icon',
			static function ( $atts ) {
				$atts = (array) $atts;
				return astra_child_sprite_icon( $atts['name'] ?? ( $atts[0] ?? 'arrow' ) );
			}
		);
		add_shortcode(
			$p . '_year',
			static function () {
				return esc_html( wp_date( 'Y' ) );
			}
		);
		// [<prefix>_graphic name="…" max_width="" class=""]
		add_shortcode(
			$p . '_graphic',
			function ( $a ) {
				$a = shortcode_atts( array( 'name' => '', 'max_width' => '', 'class' => '' ), $a );
				$w = (int) $a['max_width'];
				return $this->graphic( $a['name'], array( 'class' => sanitize_text_field( $a['class'] ), 'style' => $w ? "max-width:{$w}px;margin-inline:auto" : '' ) );
			}
		);

		// Synced patterns for the shared sections: on activation, and once more in case that ran too early.
		// Without arguments: WordPress passes the old theme's name, which setup_shared() would take for $reset and overwrite
		// patterns that were edited on the website.
		add_action(
			'after_switch_theme',
			function () {
				$this->setup_shared();
			}
		);
		add_action(
			'admin_init',
			function () {
				if ( ! get_option( $this->prefix . '_shared_done' ) && current_user_can( 'edit_theme_options' ) ) {
					$this->setup_shared();
					update_option( $this->prefix . '_shared_done', 1, false );
				}
			}
		);
	}

	/* ------------------------------------------------ Only the selected brand */

	public function register_active() {
		$this->register_assets();
		$this->register_tokens();
		$this->register_editor();
		$this->register_layout();
		$this->register_header();
		$this->register_insert_patterns();
		$this->register_page_hero();
	}

	/**
	 * Block patterns made by hand for this website: insert/<name> of its patterns (insert_patterns()), in the inserter under
	 * Patterns → <Label>. Not synced: every page gets its own copy to edit. The file starts with a comment holding
	 * "Title:", and optionally "Description:" and "Keywords:" lines. The build keeps this folder.
	 */
	private function register_insert_patterns() {
		add_action(
			'init',
			function () {
				$codes = $this->insert_patterns();
				if ( ! $codes || ! function_exists( 'register_block_pattern' ) ) {
					return;
				}
				register_block_pattern_category( $this->slug, array( 'label' => $this->label ) );
				foreach ( $codes as $name => $code ) {
					$head = preg_match( '/^\s*<!--(.*?)-->/s', $code, $m ) ? $m[1] : '';
					$code = trim( (string) preg_replace( '/^\s*<!--.*?-->/s', '', $code ) );
					$meta = array();
					foreach ( array( 'Title', 'Description', 'Keywords' ) as $key ) {
						$meta[ $key ] = preg_match( '/^\s*' . $key . ':\s*(.+)$/mi', $head, $v ) ? trim( $v[1] ) : '';
					}
					register_block_pattern(
						$this->slug . '/' . $name,
						array(
							'title'       => $this->label . ': ' . ( '' !== $meta['Title'] ? $meta['Title'] : $name ),
							'description' => $meta['Description'],
							'keywords'    => array_filter( array_map( 'trim', explode( ',', $meta['Keywords'] ) ) ),
							'categories'  => array( $this->slug ),
							'content'     => $code,
						)
					);
				}
			}
		);
	}

	/** Pages with their own hero: body class kit-has-hero, which drops Astra's space above the content. */
	private function register_page_hero() {
		add_filter(
			'body_class',
			function ( $classes ) {
				if ( ! $this->is_kit_page() && $this->has_page_hero() ) {
					$classes[] = 'kit-has-hero';
				}
				return $classes;
			}
		);
		add_action(
			'wp_head',
			function () {
				if ( ! $this->is_kit_page() && $this->has_page_hero() ) {
					echo '<style id="astra-child-page-hero">@layer kit{.kit-has-hero #primary{margin-top:0;padding-top:0}}</style>' . "\n";
				}
			},
			20
		);
	}

	/** Does the current page start with its own hero (the "Page hero" pattern, or a full-width Kadence section)? */
	private function has_page_hero() {
		if ( ! is_singular() ) {
			return false;
		}
		$content = ltrim( (string) get_post_field( 'post_content', get_queried_object_id() ) );
		// The Page hero pattern, or a full-width Kadence section first (a hero copied from a converted page).
		return false !== strpos( $content, 'kit-page-hero' )
			|| (bool) preg_match( '/^<!-- wp:kadence\/rowlayout \{[^\n]*"align":"full"/', $content );
	}

	/** Enqueue CSS and JS entries from data/pages.json. */
	public function enqueue( array $page ) {
		foreach ( (array) ( $page['css'] ?? array() ) as $i => $css ) {
			$handle = 'astra-child-css-' . sanitize_title( basename( $css ) ) . '-' . $i;
			if ( false !== strpos( $css, 'fonts.googleapis.com' ) ) {
				continue; // Fonts: Customize → Global → Typography only. Astra loads the ones picked there.
			}
			if ( preg_match( '#^(https?:)?//#', $css ) ) {
				wp_enqueue_style( $handle, $css, array(), null ); // phpcs:ignore WordPress.WP.EnqueuedResourceParameters
			} else {
				wp_enqueue_style( $handle, $this->uri . '/' . $css, array(), $this->ver( $css ) );
			}
		}
		foreach ( (array) ( $page['js'] ?? array() ) as $i => $js ) {
			$handle = 'astra-child-js-' . sanitize_title( basename( $js ) ) . '-' . $i;
			if ( preg_match( '#^(https?:)?//#', $js ) ) {
				wp_enqueue_script( $handle, $js, array( 'jquery', 'astra-child-kit-compat' ), null, true ); // phpcs:ignore WordPress.WP.EnqueuedResourceParameters
			} else {
				wp_enqueue_script( $handle, $this->uri . '/' . $js, array( 'jquery', 'astra-child-kit-compat' ), $this->ver( $js ), true );
			}
		}
	}

	/**
	 * The site's CSS, JS, fonts and icons. data/pages.json lists, for every page, the files its HTML page loaded.
	 *
	 * CSS layers, weakest first: wp (WordPress core and plugins), astra, kadence (Kadence's default block CSS), kit
	 * (assets/kit/bridge.css resets), site (the site CSS, made for the Kadence markup). The CSS Kadence prints for a
	 * block's own settings has no layer, so a setting changed in the Kadence sidebar always wins over the site CSS.
	 */
	private function register_assets() {
		add_action(
			'wp_enqueue_scripts',
			function () {
				// compat.js first (in the footer, so it never blocks the first paint): the page scripts depend on it.
				wp_register_script( 'astra-child-kit-compat', astra_child_kit_url( 'compat.js' ), array( 'jquery' ), astra_child_kit_ver( 'compat.js' ), true );
				$this->enqueue( $this->page() );
				if ( is_singular() ) {
					$this->enqueue_graphics( get_post_field( 'post_content', get_queried_object_id() ) );
				}
				// The site's scripts use jQuery as $ (WordPress loads jQuery in no-conflict mode).
				wp_add_inline_script( 'jquery-core', 'window.$=window.$||window.jQuery;' );
				wp_enqueue_script( 'astra-child-kit-compat' );
				wp_enqueue_style( 'astra-child-kit-inline', $this->uri . '/assets/kit/inline.css', array(), $this->ver( 'assets/kit/inline.css' ) );
				wp_enqueue_style( 'astra-child-kit', astra_child_kit_url( 'bridge.css' ), array(), astra_child_kit_ver( 'bridge.css' ) );
				// Small theme files: WordPress prints them inline in <head> (no extra render-blocking request).
				wp_style_add_data( 'astra-child-kit', 'path', get_stylesheet_directory() . '/assets/kit/bridge.css' );
			},
			20
		);

		/*
		 * Astra loads only the weights picked in Customize → Global → Typography (often just 400); the site CSS uses
		 * 400–800. So those weights of whichever body and heading font is picked there.
		 */
		add_filter(
			'astra_render_fonts',
			static function ( $fonts ) {
				$first = static function ( $family ) {
					return trim( explode( ',', (string) $family )[0], "'\" " );
				};
				// Weights besides 400–800 that a brand's design uses (its functions.php).
				$more  = array_map( 'strval', (array) apply_filters( 'astra_child_font_weights', array() ) );
				$mine  = array_diff( array( $first( self::astra( 'body-font-family', '' ) ), $first( self::astra( 'headings-font-family', '' ) ) ), array( '', 'inherit' ) );
				foreach ( (array) $fonts as $name => $font ) {
					if ( in_array( $first( $name ), $mine, true ) ) {
						$fonts[ $name ]['variants'] = array_values( array_unique( array_merge( array_map( 'strval', (array) ( $font['variants'] ?? array() ) ), array( '400', '500', '600', '700', '800' ), $more ) ) );
					}
				}
				// Astra keeps its downloaded font files until they are flushed: once after these fonts change, so the
				// added weights are fetched (the same as Customize → Performance → Flush Local Font Files).
				$sign = implode( '|', $mine ) . ':400-800' . ( $more ? ',' . implode( ',', $more ) : '' );
				if ( $mine && ! is_admin() && ! is_customize_preview() && get_option( 'astra_child_font_files' ) !== $sign ) {
					update_option( 'astra_child_font_files', $sign );
					if ( function_exists( 'astra_webfont_loader_instance' ) ) {
						astra_webfont_loader_instance( '' )->astra_delete_fonts_folder();
						if ( class_exists( 'Astra_Theme_Options' ) ) {
							Astra_Theme_Options::refresh(); // This request already read the old file's address.
						}
					}
				}
				return $fonts;
			}
		);

		/*
		 * WooCommerce's stylesheets (Astra's shop grid and layout) only where there is shop content: not on converted
		 * pages without WooCommerce blocks or shortcodes. Shop, product, cart, checkout and account pages keep them.
		 */
		add_filter(
			'woocommerce_enqueue_styles',
			function ( $styles ) {
				if ( ! $this->is_kit_page() || ( function_exists( 'is_woocommerce' ) && ( is_woocommerce() || is_cart() || is_checkout() || is_account_page() ) ) ) {
					return $styles;
				}
				$content = (string) get_post_field( 'post_content', get_queried_object_id() );
				return preg_match( '/wp:woocommerce\/|\[(woocommerce_|product|add_to_cart)/', $content ) ? $styles : array();
			},
			20
		);

		/* <head> extras of the HTML page: preconnects, font preloads and small inline scripts. */
		add_action(
			'wp_head',
			function () {
				// "reset" holds the site's universal reset (* { margin:0; padding:0 }, tools/kadence/css.ts). Converted pages:
				// just under the site's CSS, as on the website. Other pages (written in WordPress): under everything, so
				// Astra's container, paragraph and list spacing stay.
				$order = $this->is_kit_page() || $this->is_single_design() ? 'wp,astra,kadence,kit,reset,docs,site' : 'reset,wp,astra,kadence,kit,docs,site';
				echo '<style id="astra-child-layers">@layer ' . $order . ';</style>' . "\n"; // phpcs:ignore WordPress.Security.EscapeOutput -- fixed names.
				foreach ( (array) ( $this->page()['head'] ?? array() ) as $tag ) {
					echo str_replace( '{theme}', esc_url( $this->uri ), $tag ) . "\n"; // phpcs:ignore WordPress.Security.EscapeOutput -- from the theme's own data file.
				}
			},
			1
		);

		/*
		 * Stylesheet links of WordPress, Astra and Kadence: into their layer. A small file on this server is printed
		 * inline (@layer x{…}): an @import is discovered only after the HTML and blocks the first paint as an extra
		 * request. Larger or external files keep the @import.
		 * The link's media stays a condition: WooCommerce's phone stylesheet (media="only screen and (max-width: …)")
		 * must not apply on a wide screen, where it turned every account table into stacked rows.
		 */
		add_filter(
			'style_loader_tag',
			static function ( $tag, $handle, $href, $media = 'all' ) {
				if ( is_admin() || ! $href ) {
					return $tag;
				}
				$layer = astra_child_layer_of( $handle, $href );
				if ( '' === $layer ) {
					return $tag;
				}
				$media = trim( (string) $media );
				$media = ( '' === $media || 'all' === strtolower( $media ) ) ? '' : wp_strip_all_tags( $media );
				$css   = astra_child_local_css( $href );
				if ( null !== $css ) {
					$css = '@layer ' . $layer . '{' . $css . '}';
					return '<style id="' . esc_attr( $handle ) . '-layer">' . ( '' !== $media ? '@media ' . $media . '{' . $css . '}' : $css ) . '</style>' . "\n";
				}
				return '<style id="' . esc_attr( $handle ) . '-layer">@import url("' . esc_url_raw( $href ) . '") layer(' . $layer . ')' . ( '' !== $media ? ' ' . $media : '' ) . ';</style>' . "\n";
			},
			10,
			4
		);
		/* Their inline CSS (global styles, block library, Astra's dynamic CSS …): wrapped in the same layer. */
		add_action( 'wp_print_styles', 'astra_child_layer_inline', 999 );
		add_action( 'wp_print_footer_scripts', 'astra_child_layer_inline', 1 );

		/* The icon sprite, right after <body>. */
		add_action(
			'wp_body_open',
			function () {
				$file = $this->dir . '/assets/icons.svg';
				if ( file_exists( $file ) ) {
					echo file_get_contents( $file ); // phpcs:ignore WordPress
				}
			}
		);

		/* The body classes of the HTML page (pg-home, pg-pricing …). */
		add_filter(
			'body_class',
			function ( $classes ) {
				if ( $this->is_kit_page() ) {
					$classes   = array_merge( $classes, (array) ( $this->page()['body'] ?? array() ) );
					$classes[] = 'kit-page';
				} elseif ( $this->is_single_design() ) {
					// The shared blog post design: kit-page, full width like a converted page.
					$classes[] = 'kit-page';
					$classes[] = 'kit-single';
				}
				return array_values( array_unique( $classes ) );
			}
		);

		/* Keep the text exactly as written (no curly quotes) on kit pages. */
		add_action(
			'template_redirect',
			function () {
				if ( $this->is_kit_page() ) {
					remove_filter( 'the_content', 'wptexturize' );
				}
			}
		);

		/* Inline <script>s that were inside the page content (data/scripts.json), after the page's own scripts. */
		add_action(
			'wp_footer',
			function () {
				$key = $this->page_key();
				if ( $key ) {
					foreach ( (array) ( $this->data( 'scripts' )[ $key ] ?? array() ) as $script ) {
						echo $script . "\n"; // phpcs:ignore WordPress.Security.EscapeOutput -- from the theme's own data file.
					}
				}
			},
			99
		);
	}

	/** Editor canvas: the page's CSS (or the shared CSS), so text and graphics look like the site. */
	private function register_editor() {
		add_action(
			'enqueue_block_assets',
			function () {
				// Only into the editor canvas (the page), never WordPress's own editor screen: the site CSS restyles
				// buttons, links and lists, which breaks the toolbar and sidebars. WordPress turns this off while it
				// collects the canvas styles (_wp_get_iframed_editor_assets), so "on" here means the outer screen.
				if ( ! is_admin() || wp_should_load_block_editor_scripts_and_styles() ) {
					return;
				}
				$pages = $this->data( 'pages' );
				$post  = get_post();
				$key   = $post && preg_match( '/"kitPage":"([a-z0-9_-]+)"/', (string) $post->post_content, $m ) ? $m[1] : '';
				// A shared section opened on its own (Appearance → Patterns): the CSS of a page that has it, when the
				// website's data names one.
				if ( '' === $key && $post && 'wp_block' === $post->post_type ) {
					$key = (string) ( $this->data( 'shared' )[ (string) get_post_meta( $post->ID, '_' . $this->prefix . '_shared_key', true ) ]['page'] ?? '' );
				}
				// The editor copies (*.editor.css): same rules without the "site" layer, because the editor's own CSS
				// (WordPress, Kadence) is not layered there.
				$css = array_map(
					function ( $file ) {
						$copy = preg_replace( '/\.css$/', '.editor.css', $file );
						return file_exists( $this->dir . '/' . $copy ) ? $copy : $file;
					},
					(array) ( ( $pages[ $key ] ?? $pages['_default'] ?? array() )['css'] ?? array() )
				);
				$this->enqueue( array( 'css' => $css ) );
				$this->enqueue_graphics( '', true );
				wp_enqueue_style( 'astra-child-kit-inline', $this->uri . '/assets/kit/inline.editor.css', array(), $this->ver( 'assets/kit/inline.editor.css' ) );
				wp_add_inline_style( 'astra-child-kit-inline', $this->tokens_css() );
				wp_enqueue_style( 'astra-child-kit', astra_child_kit_url( 'bridge.css' ), array(), astra_child_kit_ver( 'bridge.css' ) );
				wp_enqueue_style( 'astra-child-kit-editor', astra_child_kit_url( 'editor.css' ), array(), astra_child_kit_ver( 'editor.css' ) );
				// The icon sprite in the canvas, for graphics and icons (<use href="#name">), and the classes the site
				// makes inline-level (data/inline-classes.json): assets/kit/sprite.js keeps them in place.
				$sprite = $this->dir . '/assets/icons.svg';
				$kit    = array(
					'sprite' => file_exists( $sprite ) ? (string) file_get_contents( $sprite ) : '', // phpcs:ignore WordPress.WP.AlternativeFunctions
					'inline' => array_values( (array) $this->data( 'inline-classes' ) ),
					// The page's body classes (pg-home …) on the canvas body: much of the site CSS is written for them.
					'body'   => array_values( array_map( 'sanitize_html_class', (array) ( ( $pages[ $key ] ?? array() )['body'] ?? array() ) ) ),
					'root'   => array(),
				);
				// A mega menu: its blocks sit in the site's panel element (.mega …), so the editor's content area gets
				// the panel's classes too, and editor.css keeps the panel visible there.
				if ( $post && $this->prefix . '_mega' === $post->post_type ) {
					$panel       = preg_split( '/\s+/', $this->mega_class( $post->ID ) . ' kit-mega-panel kit-mega-root' );
					$kit['root'] = array_values( array_filter( array_map( 'sanitize_html_class', $panel ) ) );
				}
				wp_enqueue_script( 'astra-child-kit-sprite', astra_child_kit_url( 'sprite.js' ), array(), astra_child_kit_ver( 'sprite.js' ), true );
				wp_add_inline_script( 'astra-child-kit-sprite', 'window.KIT_CANVAS=' . wp_json_encode( $kit ) . ';', 'before' );
			}
		);
	}

	/* --------------------------------------------------------- Footer, layout */

	/** Content of a synced pattern by its title, or ''. */
	private function pattern_by_title( $title ) {
		if ( ! isset( $this->pattern_cache[ $title ] ) ) {
			$found                         = '' === $title ? array() : get_posts(
				array(
					'post_type'      => 'wp_block',
					'title'          => $title,
					'post_status'    => 'publish',
					'posts_per_page' => 1,
					'no_found_rows'  => true,
				)
			);
			$this->pattern_cache[ $title ] = $found ? (string) $found[0]->post_content : '';
		}
		return $this->pattern_cache[ $title ];
	}

	/** The footer pattern as HTML, with the current menu item marked. */
	private function footer_html() {
		$html = do_shortcode( do_blocks( $this->pattern_by_title( (string) ( $this->data( 'theme' )['footerPattern'] ?? '' ) ) ) );
		$nav  = (string) ( $this->page()['nav'] ?? '' );
		if ( $nav ) {
			$html = str_replace( 'kit-nav-' . $nav, 'on', $html );
		}
		return (string) preg_replace( '/\s?kit-nav-[\w-]+/', '', $html );
	}

	/**
	 * Footer: the synced pattern "<Label> Footer" replaces Astra's footer when it exists.
	 * Kit pages: full width, no Astra title, sidebar or featured image.
	 */
	private function register_layout() {
		add_filter( 'template_include', array( $this, 'single_template' ), 99 );
		add_action(
			'wp',
			function () {
				if ( '' === $this->pattern_by_title( (string) ( $this->data( 'theme' )['footerPattern'] ?? '' ) ) ) {
					return;
				}
				// Astra's footer goes, but not its phone menu: Astra prints the off-canvas menu from the same hook
				// (Astra_Builder_Header::mobile_popup), and without it the menu button opens nothing.
				global $wp_filter;
				if ( isset( $wp_filter['astra_footer'] ) ) {
					foreach ( $wp_filter['astra_footer']->callbacks as $priority => $callbacks ) {
						foreach ( $callbacks as $callback ) {
							$fn = $callback['function'];
							if ( is_array( $fn ) && 'mobile_popup' === $fn[1] ) {
								continue;
							}
							remove_action( 'astra_footer', $fn, $priority );
						}
					}
				}
				add_action(
					'astra_footer',
					function () {
						echo $this->footer_html(); // phpcs:ignore WordPress.Security.EscapeOutput
					}
				);
			}
		);
		add_filter(
			'astra_page_layout',
			function ( $layout ) {
				return $this->is_kit_page() || $this->is_single_design() ? 'no-sidebar' : $layout;
			}
		);
		add_filter(
			'astra_get_content_layout',
			function ( $layout ) {
				return $this->is_kit_page() || $this->is_single_design() ? 'page-builder' : $layout;
			}
		);
		foreach ( array( 'astra_the_title_enabled', 'astra_featured_image_enabled', 'astra_single_post_navigation_enabled' ) as $hook ) {
			add_filter(
				$hook,
				function ( $on ) {
					// A page with its own hero (Page hero pattern) does not need Astra's title above it either.
					return $this->is_kit_page() || ( 'astra_the_title_enabled' === current_filter() && $this->has_page_hero() ) ? false : $on;
				}
			);
		}
	}

	/* ------------------------------------------------- Header, menu, mega menus */

	/** The Mega Menu post made from patterns/<slug>/mega/<key>.html, or null. */
	private function mega_post( $key ) {
		$found = get_posts(
			array(
				'post_type'      => $this->prefix . '_mega',
				'post_status'    => array( 'publish', 'draft', 'private' ),
				'meta_key'       => '_' . $this->prefix . '_mega_key', // phpcs:ignore WordPress.DB.SlowDBQuery
				'meta_value'     => $key, // phpcs:ignore WordPress.DB.SlowDBQuery
				'posts_per_page' => 1,
				'no_found_rows'  => true,
			)
		);
		return $found ? $found[0] : null;
	}

	/** The site's panel classes of a mega menu ("mega", "mega mega-features" …). */
	public function mega_class( $id ) {
		$class = (string) get_post_meta( $id, '_' . $this->prefix . '_mega_class', true );
		if ( '' === $class ) {
			// A mega menu added by hand: the site's panel class from the menu data, by its title.
			$title = strtolower( trim( (string) get_the_title( $id ) ) );
			foreach ( (array) ( $this->data( 'header/menu' )['megas'] ?? array() ) as $mega ) {
				if ( strtolower( (string) $mega['title'] ) === $title ) {
					$class = (string) ( $mega['className'] ?? '' );
				}
			}
		}
		return '' !== $class ? $class : 'mega';
	}

	/** Root-relative link from the converter (/pricing/) → full link of this site. */
	private function link( $url ) {
		$url = (string) $url;
		return ( '/' === substr( $url, 0, 1 ) && '//' !== substr( $url, 0, 2 ) ) ? home_url( $url ) : $url;
	}

	/** The same for every href/src and "url" value in Customizer settings. */
	private function links_in( $value, $key = '' ) {
		if ( is_array( $value ) ) {
			foreach ( $value as $k => $v ) {
				$value[ $k ] = $this->links_in( $v, (string) $k );
			}
			return $value;
		}
		if ( ! is_string( $value ) ) {
			return $value;
		}
		if ( 'url' === $key ) {
			return $this->link( $value );
		}
		return (string) preg_replace_callback(
			'#\b(href|src)="(/(?!/)[^"]*)"#',
			static function ( $m ) {
				return $m[1] . '="' . esc_url( home_url( $m[2] ) ) . '"';
			},
			$value
		);
	}

	/** Menu item fields for a link: the page it points to when there is one, else a custom link. */
	private function menu_item_args( $title, $url ) {
		$args = array(
			'menu-item-title'  => $title,
			'menu-item-status' => 'publish',
		);
		$page = 0;
		if ( '/' === substr( $url, 0, 1 ) && '//' !== substr( $url, 0, 2 ) && ! wp_parse_url( $url, PHP_URL_FRAGMENT ) ) {
			$path = trim( (string) wp_parse_url( $url, PHP_URL_PATH ), '/' );
			if ( '' === $path ) {
				$page = 'page' === get_option( 'show_on_front' ) ? (int) get_option( 'page_on_front' ) : 0;
			} else {
				$found = get_page_by_path( $path );
				$page  = $found ? $found->ID : 0;
			}
		}
		if ( $page ) {
			$args['menu-item-type']      = 'post_type';
			$args['menu-item-object']    = 'page';
			$args['menu-item-object-id'] = $page;
		} else {
			$args['menu-item-type'] = 'custom';
			$args['menu-item-url']  = '#' === $url ? '#' : $this->link( $url );
		}
		return $args;
	}

	/** Saves the hash of a generated post's content, so a later import can tell whether anybody edited it. */
	private function remember_code( $id ) {
		update_post_meta( $id, '_' . $this->prefix . '_code_hash', md5( (string) get_post_field( 'post_content', $id, 'raw' ) ) );
	}

	/**
	 * A post the theme generated (mega menu, shared section, footer) gets the website's current code when the import is
	 * a "Reset", or when nobody edited it since it was made (its content still matches the saved hash). Edited ones stay.
	 *
	 * @return bool Updated.
	 */
	private function refresh_post( $post, $code, $reset ) {
		$hash   = (string) get_post_meta( $post->ID, '_' . $this->prefix . '_code_hash', true );
		$hash   = '' !== $hash ? $hash : (string) get_post_meta( $post->ID, '_' . $this->prefix . '_mega_hash', true ); // 3.0.24 name.
		$intact = '' !== $hash && md5( $post->post_content ) === $hash;
		if ( '' === $code || $code === $post->post_content || ! ( $reset || $intact ) ) {
			return false;
		}
		$id = wp_update_post(
			array(
				'ID'           => $post->ID,
				'post_content' => wp_slash( $code ),
			)
		);
		if ( ! $id || is_wp_error( $id ) ) {
			return false;
		}
		$this->remember_code( $post->ID );
		return true;
	}

	/**
	 * The menus from before the website was converted: the website's own (by name) and the header's, when one of their
	 * top-level items has a title only the old menu had (the website's data "old"). None is deleted; one that has the
	 * website's menu name gets "(old)" after it, so that the website's menu can be made. Returns their IDs.
	 */
	private function retire_menus( $name, array $titles ) {
		$plain     = static function ( $title ) {
			return strtolower( trim( wp_strip_all_tags( (string) $title ) ) );
		};
		$titles    = array_map( $plain, $titles );
		$locations = (array) get_theme_mod( 'nav_menu_locations', array() );
		$ids       = array();
		foreach ( $titles ? array( $name, $locations['primary'] ?? 0, $locations['mobile_menu'] ?? 0 ) : array() as $menu ) {
			$menu = $menu ? wp_get_nav_menu_object( $menu ) : false;
			foreach ( $menu ? (array) wp_get_nav_menu_items( $menu->term_id ) : array() as $item ) {
				if ( ! (int) $item->menu_item_parent && in_array( $plain( $item->title ), $titles, true ) ) {
					$ids[] = (int) $menu->term_id;
					break;
				}
			}
		}
		$ids  = array_values( array_unique( $ids ) );
		$same = $ids ? wp_get_nav_menu_object( $name ) : false;
		if ( $same && in_array( (int) $same->term_id, $ids, true ) ) {
			// WordPress also finds a menu by its slug, so that changes too.
			$old = $name . ' (old)';
			$old = wp_get_nav_menu_object( $old ) ? $name . ' (old ' . $same->term_id . ')' : $old;
			wp_update_term(
				$same->term_id,
				'nav_menu',
				array(
					'name' => $old,
					'slug' => sanitize_title( $old ),
				)
			);
		}
		return $ids;
	}

	/** The footer pattern, when it is not created yet: list of names. */
	private function header_missing() {
		$footer = (string) ( $this->data( 'theme' )['footerPattern'] ?? '' );
		$found  = $footer ? get_posts(
			array(
				'post_type'      => 'wp_block',
				'title'          => $footer,
				'post_status'    => array( 'publish', 'draft', 'private' ),
				'posts_per_page' => 1,
				'fields'         => 'ids',
			)
		) : array( 1 );
		return ( $footer && '' !== $this->pattern_file( 'footer' ) && ! $found ) ? array( $footer ) : array();
	}

	/**
	 * The logo image in the Media Library: the uploaded file of the site's logo (theme/kadence-code/<slug>/images/,
	 * e.g. multivendorx-logo-brand-logo.png). Returns its ID, or 0 while it is not uploaded.
	 */
	private function logo_id( $src ) {
		$src  = (string) $src;
		$name = false !== strpos( $src, '/wp-content/uploads/' )
			? basename( (string) wp_parse_url( $src, PHP_URL_PATH ) )
			: $this->slug . '-' . str_replace( '/', '-', (string) preg_replace( '#^.*?assets/(img|uploads)/#', '', $src ) );
		$url  = astra_child_media_url( strtolower( $name ) );
		return '' !== $url ? (int) attachment_url_to_postid( $url ) : 0;
	}

	/** The site's logo as Astra's logo (Customize → Site Identity), as soon as it is in the Media Library. */
	private function setup_logo() {
		$data = $this->data( 'header/astra' );
		if ( empty( $data['logo']['src'] ) || get_theme_mod( 'custom_logo' ) ) {
			return false;
		}
		$logo = $this->logo_id( (string) $data['logo']['src'] );
		if ( ! $logo ) {
			return false;
		}
		set_theme_mod( 'custom_logo', $logo );
		if ( ! empty( $data['logo']['alt'] ) && ! get_post_meta( $logo, '_wp_attachment_image_alt', true ) ) {
			update_post_meta( $logo, '_wp_attachment_image_alt', sanitize_text_field( $data['logo']['alt'] ) );
		}
		return true;
	}

	/** The site's primary button as Astra's button settings (Customize → Global → Buttons, once), see tokens_css(). */
	private function setup_buttons() {
		$button = $this->data( 'buttons' );
		if ( empty( $button['primary'] ) || get_option( $this->prefix . '_buttons_done' ) ) {
			return false;
		}
		$astra = (array) get_option( 'astra-settings', array() );
		$map   = array(
			'button-bg-color'   => $button['bg'] ?? '',
			'button-bg-h-color' => $button['bgHover'] ?? '',
			'button-color'      => $button['color'] ?? '',
			'button-h-color'    => $button['colorHover'] ?? '',
		);
		foreach ( $map as $key => $value ) {
			if ( '' !== (string) $value ) {
				$astra[ $key ] = self::css_value( $value );
			}
		}
		if ( isset( $button['radius'] ) ) {
			$r                             = (string) (float) $button['radius'];
			$side                          = array(
				'top'    => $r,
				'right'  => $r,
				'bottom' => $r,
				'left'   => $r,
			);
			$astra['button-radius-fields'] = array(
				'desktop'      => $side,
				'tablet'       => $side,
				'mobile'       => $side,
				'desktop-unit' => 'px',
				'tablet-unit'  => 'px',
				'mobile-unit'  => 'px',
			);
		}
		update_option( 'astra-settings', $astra );
		update_option( $this->prefix . '_buttons_done', 1, false );
		return true;
	}

	/** Astra's Customizer settings and colours from the site (once). The logo: setup_logo(). */
	private function setup_astra() {
		$data = $this->data( 'header/astra' );
		if ( empty( $data['settings'] ) || get_option( $this->prefix . '_astra_done' ) ) {
			return false;
		}
		$current = get_option( 'astra-settings' );
		update_option( 'astra-settings', array_merge( is_array( $current ) ? $current : array(), (array) $this->links_in( (array) $data['settings'] ) ) );
		// The site's 9 main colours as Astra's global colours (Customize → Global → Colors); the blocks use them.
		if ( ! empty( $data['palette'] ) && 9 === count( (array) $data['palette'] ) ) {
			$palettes                          = get_option( 'astra-color-palettes' );
			$palettes                          = is_array( $palettes ) ? $palettes : array( 'palettes' => array() );
			$palettes['currentPalette']        = 'palette_1';
			$palettes['palettes']['palette_1'] = array_values( array_map( 'sanitize_hex_color', (array) $data['palette'] ) );
			update_option( 'astra-color-palettes', $palettes );
			// Astra prints --ast-global-color-N from this setting (the option above is the Customizer's palette list).
			$astra                         = (array) get_option( 'astra-settings', array() );
			$astra['global-color-palette'] = array( 'palette' => $palettes['palettes']['palette_1'] );
			update_option( 'astra-settings', $astra );
		}
		update_option( $this->prefix . '_astra_done', 1, false );
		return true;
	}

	/**
	 * Create what is missing: Astra's header settings and logo, the footer pattern, and (local dev site only,
	 * $with_menu) the mega menus and the menu. Returns the names created.
	 */
	public function setup_header( $with_menu = false, $reset = false, $patterns = false ) {
		$data    = $this->data( 'header/menu' );
		$created = array();

		// 1. Mega menus (Appearance → Mega Menus).
		$mega_ids = array();
		foreach ( $with_menu ? (array) ( $data['megas'] ?? array() ) : array() as $key => $mega ) {
			$post = $this->mega_post( $key );
			if ( $post ) {
				$mega_ids[ $key ] = $post->ID;
				update_post_meta( $post->ID, '_' . $this->prefix . '_mega_class', (string) ( $mega['className'] ?? 'mega' ) );
				if ( $this->refresh_post( $post, $this->pattern_file( 'mega/' . $key ), $reset || $patterns ) ) {
					/* translators: %s: menu item title */
					$created[] = sprintf( __( '%s mega menu updated', 'astra-child' ), $mega['title'] );
				}
				continue;
			}
			if ( '' === $this->pattern_file( 'mega/' . $key ) ) {
				continue; // No code for it (an import file without patterns): never an empty mega menu.
			}
			$id = wp_insert_post(
				array(
					'post_type'    => $this->prefix . '_mega',
					'post_title'   => (string) $mega['title'],
					'post_status'  => 'publish',
					'post_content' => wp_slash( $this->pattern_file( 'mega/' . $key ) ),
				)
			);
			if ( $id && ! is_wp_error( $id ) ) {
				update_post_meta( $id, '_' . $this->prefix . '_mega_key', $key );
				update_post_meta( $id, '_' . $this->prefix . '_mega_class', (string) ( $mega['className'] ?? 'mega' ) );
				$this->remember_code( $id );
				$mega_ids[ $key ] = $id;
				/* translators: %s: menu item title */
				$created[] = sprintf( __( '%s mega menu', 'astra-child' ), $mega['title'] );
			}
		}

		// 2. The menu (Appearance → Menus), in Astra's Primary Menu and Mobile Menu locations.
		$menu_name = $this->label . ' Menu';
		$retired   = $with_menu && ! empty( $data['menu'] ) ? $this->retire_menus( $menu_name, (array) ( $data['old'] ?? array() ) ) : array();
		if ( $with_menu && ! empty( $data['menu'] ) && ! wp_get_nav_menu_object( $menu_name ) ) {
			$menu_id = wp_create_nav_menu( $menu_name );
			if ( ! is_wp_error( $menu_id ) ) {
				foreach ( (array) $data['menu'] as $item ) {
					$args = $this->menu_item_args( (string) $item['title'], (string) $item['url'] );
					if ( ! empty( $item['classes'] ) ) {
						$args['menu-item-classes'] = (string) $item['classes'];
					}
					$item_id = wp_update_nav_menu_item( $menu_id, 0, $args );
					if ( is_wp_error( $item_id ) ) {
						continue;
					}
					if ( ! empty( $item['mega'] ) && ! empty( $mega_ids[ $item['mega'] ] ) ) {
						update_post_meta( $item_id, '_' . $this->prefix . '_mega', (int) $mega_ids[ $item['mega'] ] );
					}
					foreach ( (array) ( $item['children'] ?? array() ) as $child ) {
						$child_args                        = $this->menu_item_args( (string) $child['title'], (string) $child['url'] );
						$child_args['menu-item-parent-id'] = $item_id;
						if ( '_blank' === ( $child['target'] ?? '' ) ) {
							$child_args['menu-item-target'] = '_blank';
						}
						wp_update_nav_menu_item( $menu_id, 0, $child_args );
					}
				}
				$locations = (array) get_theme_mod( 'nav_menu_locations', array() );
				foreach ( array( 'primary', 'mobile_menu' ) as $location ) {
					if ( empty( $locations[ $location ] ) || ! wp_get_nav_menu_object( $locations[ $location ] ) ) {
						$locations[ $location ] = $menu_id;
					}
				}
				set_theme_mod( 'nav_menu_locations', $locations );
				$created[] = $menu_name;
			}
		}

		// The website's menu in the place of the one from before the website was converted.
		$menu = $retired ? wp_get_nav_menu_object( $menu_name ) : false;
		if ( $menu ) {
			$locations = (array) get_theme_mod( 'nav_menu_locations', array() );
			foreach ( array( 'primary', 'mobile_menu' ) as $location ) {
				if ( in_array( (int) ( $locations[ $location ] ?? 0 ), $retired, true ) ) {
					$locations[ $location ] = (int) $menu->term_id;
				}
			}
			set_theme_mod( 'nav_menu_locations', $locations );
			/* translators: %s: menu name */
			$created[] = sprintf( __( '%s in the header (the old menu is kept in Appearance → Menus)', 'astra-child' ), $menu_name );
		}

		// 2b. The menu was already there (made by an earlier version, or by hand). Its top-level items, matched by title:
		//     - an item that should open a mega menu but has none gets its own;
		//     - import with "Reset": every matched item gets the website's mega menu and sub items (the phone menu's
		//       links) again. Items that are not in the website's menu are left alone.
		$menu = $with_menu && ! empty( $data['menu'] ) ? wp_get_nav_menu_object( $menu_name ) : false;
		if ( $menu ) {
			$by_title = array();
			foreach ( (array) $data['menu'] as $item ) {
				$by_title[ strtolower( trim( (string) $item['title'] ) ) ] = $item;
			}
			$items    = (array) wp_get_nav_menu_items( $menu->term_id );
			$linked   = 0;
			$replaced = 0;
			foreach ( $items as $menu_item ) {
				$key = strtolower( trim( wp_strip_all_tags( (string) $menu_item->title ) ) );
				if ( $menu_item->menu_item_parent || ! isset( $by_title[ $key ] ) ) {
					continue;
				}
				$item = $by_title[ $key ];
				$mega = ! empty( $item['mega'] ) && ! empty( $mega_ids[ $item['mega'] ] ) ? (int) $mega_ids[ $item['mega'] ] : 0;
				$meta = '_' . $this->prefix . '_mega';
				if ( $mega && ( $reset || ! get_post_meta( $menu_item->ID, $meta, true ) ) && (int) get_post_meta( $menu_item->ID, $meta, true ) !== $mega ) {
					update_post_meta( $menu_item->ID, $meta, $mega );
					++$linked;
				}
				if ( ! $reset ) {
					continue;
				}
				foreach ( $items as $child ) {
					if ( (int) $child->menu_item_parent === (int) $menu_item->ID ) {
						wp_delete_post( $child->ID, true );
					}
				}
				foreach ( (array) ( $item['children'] ?? array() ) as $child ) {
					$child_args                        = $this->menu_item_args( (string) $child['title'], (string) $child['url'] );
					$child_args['menu-item-parent-id'] = $menu_item->ID;
					if ( '_blank' === ( $child['target'] ?? '' ) ) {
						$child_args['menu-item-target'] = '_blank';
					}
					wp_update_nav_menu_item( $menu->term_id, 0, $child_args );
				}
				++$replaced;
			}
			if ( $linked ) {
				/* translators: %d: number of menu items */
				$created[] = sprintf( _n( '%d mega menu linked to the menu', '%d mega menus linked to the menu', $linked, 'astra-child' ), $linked );
			}
			if ( $replaced ) {
				/* translators: %d: number of menu items */
				$created[] = sprintf( _n( 'sub items of %d menu item updated', 'sub items of %d menu items updated', $replaced, 'astra-child' ), $replaced );
			}
		}

		// 3. Astra's header settings and logo, and the primary button's settings (once).
		if ( $this->setup_astra() ) {
			$created[] = __( 'Astra header settings', 'astra-child' );
		}
		if ( $this->setup_buttons() ) {
			$created[] = __( 'Astra button settings', 'astra-child' );
		}
		if ( $this->setup_logo() ) {
			$created[] = __( 'Logo', 'astra-child' );
		}

		// 4. Footer pattern.
		$footer = (string) ( $this->data( 'theme' )['footerPattern'] ?? '' );
		$code   = $this->pattern_file( 'footer' );
		if ( $this->header_missing() ) {
			$id = wp_insert_post(
				array(
					'post_type'    => 'wp_block',
					'post_title'   => $footer,
					'post_status'  => 'publish',
					'post_content' => wp_slash( $code ),
				)
			);
			if ( $id && ! is_wp_error( $id ) ) {
				$this->remember_code( $id );
				$created[] = $footer;
			}
		} elseif ( $with_menu && '' !== $footer && '' !== $code ) {
			$found = get_posts(
				array(
					'post_type'      => 'wp_block',
					'title'          => $footer,
					'post_status'    => array( 'publish', 'draft', 'private' ),
					'posts_per_page' => 1,
				)
			);
			if ( $found && $this->refresh_post( $found[0], $code, $reset || $patterns ) ) {
				/* translators: %s: pattern name */
				$created[] = sprintf( __( '%s updated', 'astra-child' ), $footer );
			}
		}
		return $created;
	}

	/** Link that creates the missing parts. */
	private function setup_url() {
		return wp_nonce_url( admin_url( 'admin-post.php?action=' . $this->prefix . '_setup_header' ), $this->prefix . '_setup_header' );
	}

	/** Is this the desktop header menu (Astra's Primary Menu)? */
	private static function is_header_menu( $args ) {
		return is_object( $args ) && isset( $args->theme_location ) && 'primary' === $args->theme_location;
	}

	/**
	 * Mega menus: Appearance → Mega Menus (post type <prefix>_mega) holds the panels, Appearance → Menus → "Mega menu"
	 * on a top-level item shows one after its link on desktop (assets/kit/mega.css, header.js open it); phones show
	 * the item's sub items. For every brand with a prefix: a converted website's (register_header) and a brand without
	 * one (inc/kit.php). $panel_class( $id ) gives a panel's own classes.
	 */
	public static function register_mega_menus( $prefix, callable $panel_class ) {
		$type = $prefix . '_mega';
		$meta = '_' . $prefix . '_mega';

		/* The mega menus' content (see below): at the start of the footer, then moved into its panel. */
		add_action(
			'wp_footer',
			static function () {
				if ( ! self::$mega_templates ) {
					return;
				}
				foreach ( self::$mega_templates as $slot => $content ) {
					echo '<template id="' . esc_attr( $slot ) . '">' . $content . '</template>'; // phpcs:ignore WordPress.Security.EscapeOutput -- rendered blocks.
				}
				echo '<script>document.querySelectorAll("[data-kit-mega]").forEach(function(p){var t=document.getElementById(p.getAttribute("data-kit-mega"));if(t){p.appendChild(t.content);t.remove();}p.removeAttribute("data-kit-mega");});</script>' . "\n";
				self::$mega_templates = array();
			},
			1
		);

		add_action(
			'init',
			static function () use ( $type ) {
				register_post_type(
					$type,
					array(
						'labels'       => array(
							'name'          => __( 'Mega Menus', 'astra-child' ),
							'singular_name' => __( 'Mega Menu', 'astra-child' ),
							'add_new_item'  => __( 'Add New Mega Menu', 'astra-child' ),
							'edit_item'     => __( 'Edit Mega Menu', 'astra-child' ),
							'all_items'     => __( 'Mega Menus', 'astra-child' ),
						),
						'public'       => false,
						'show_ui'      => true,
						'show_in_menu' => 'themes.php',
						'show_in_rest' => true,
						'supports'     => array( 'title', 'editor', 'revisions' ),
						'map_meta_cap' => true,
					)
				);
			}
		);

		/* The mega menu after its top-level link (desktop menu only). */
		add_filter(
			'walker_nav_menu_start_el',
			static function ( $output, $item, $depth, $args ) use ( $type, $meta, $panel_class ) {
				if ( $depth || ! self::is_header_menu( $args ) ) {
					return $output;
				}
				$id = (int) get_post_meta( $item->ID, $meta, true );
				if ( ! $id || get_post_type( $id ) !== $type || 'publish' !== get_post_status( $id ) ) {
					return $output;
				}
				// The dropdown arrow: Astra draws it only for an item with sub items, and a menu made by hand (or an
				// older import) can have a mega menu with none, which left the item without its arrow.
				if ( ! in_array( 'menu-item-has-children', (array) $item->classes, true ) && false === strpos( $output, 'ast-header-navigation-arrow' ) && false !== strpos( $output, '</a>' ) ) {
					$icon = class_exists( 'Astra_Icons' ) && method_exists( 'Astra_Icons', 'get_icons' ) ? Astra_Icons::get_icons( 'arrow' ) : '';
					if ( '' !== $icon ) {
						$arrow  = '<span role="presentation" class="dropdown-menu-toggle ast-header-navigation-arrow" aria-hidden="true">' . $icon . '</span>';
						$output = preg_replace( '~</a>~', $arrow . '</a>', $output, 1 );
					}
				}
				$content = do_shortcode( do_blocks( (string) get_post_field( 'post_content', $id ) ) );
				/** Filter astra_child_mega_panel_class: the panel's classes (a brand's own, e.g. "mega-menu-content"). */
				$class = (string) apply_filters( 'astra_child_mega_panel_class', (string) call_user_func( $panel_class, $id ), $id );
				$attrs = 'class="' . esc_attr( trim( $class . ' kit-mega-panel' ) ) . '"';
				// Page speed: the panel's content (often 50–100 KB with its block CSS) sent at the end of the page, so
				// it does not come before the page's first screen; put in its place before any script runs (it only
				// opens once header.js runs).
				if ( function_exists( 'astra_child_speed_front' ) && astra_child_speed_front() ) {
					$slot                          = 'kit-mega-' . ( count( self::$mega_templates ) + 1 );
					self::$mega_templates[ $slot ] = $content;
					return $output . '<div ' . $attrs . ' data-kit-mega="' . esc_attr( $slot ) . '"></div>';
				}
				return $output . '<div ' . $attrs . '>' . $content . '</div>';
			},
			10,
			4
		);
		add_filter(
			'nav_menu_css_class',
			static function ( $classes, $item, $args, $depth ) use ( $meta ) {
				if ( ! $depth && (int) get_post_meta( $item->ID, $meta, true ) ) {
					$classes[] = 'kit-has-mega';
					/** Filter astra_child_mega_item_class: more classes on an item with a mega menu (a brand's own). */
					$extra = (string) apply_filters( 'astra_child_mega_item_class', '', $item );
					if ( '' !== $extra ) {
						$classes = array_merge( $classes, preg_split( '/\s+/', trim( $extra ) ) );
					}
				}
				return $classes;
			},
			10,
			4
		);

		/* Appearance → Menus: "Mega menu" on top-level items. */
		add_action(
			'wp_nav_menu_item_custom_fields',
			static function ( $item_id, $item, $depth ) use ( $type, $meta ) {
				if ( $depth > 0 ) {
					return;
				}
				$current = (int) get_post_meta( $item_id, $meta, true );
				$megas   = get_posts(
					array(
						'post_type'   => $type,
						'numberposts' => 100,
						'orderby'     => 'title',
						'order'       => 'ASC',
					)
				);
				echo '<p class="description description-wide"><label>' . esc_html__( 'Mega menu', 'astra-child' ) . '<br><select class="widefat" name="astra_child_mega[' . (int) $item_id . ']"><option value="0">' . esc_html__( 'None (normal dropdown)', 'astra-child' ) . '</option>';
				foreach ( $megas as $mega ) {
					echo '<option value="' . (int) $mega->ID . '"' . selected( $current, $mega->ID, false ) . '>' . esc_html( $mega->post_title ) . '</option>';
				}
				echo '</select></label>';
				if ( $current && get_edit_post_link( $current ) ) {
					echo '<a href="' . esc_url( (string) get_edit_post_link( $current ) ) . '">' . esc_html__( 'Edit this mega menu', 'astra-child' ) . '</a> · ';
				}
				echo '<a href="' . esc_url( admin_url( 'post-new.php?post_type=' . $type ) ) . '">' . esc_html__( 'New mega menu', 'astra-child' ) . '</a>';
				echo '<br><span>' . esc_html__( 'Desktop shows the mega menu; phones show the sub items.', 'astra-child' ) . '</span></p>';
			},
			10,
			3
		);
		add_action(
			'wp_update_nav_menu_item',
			static function ( $menu_id, $item_id ) use ( $meta ) {
				// WordPress has checked the menu screen's nonce before this runs.
				if ( current_user_can( 'edit_theme_options' ) && isset( $_POST['astra_child_mega'][ $item_id ] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
					$id = absint( $_POST['astra_child_mega'][ $item_id ] ); // phpcs:ignore WordPress.Security.NonceVerification
					if ( $id ) {
						update_post_meta( $item_id, $meta, $id );
					} else {
						delete_post_meta( $item_id, $meta );
					}
				}
			},
			10,
			2
		);
	}

	/**
	 * The header is Astra's own (Customize → Header Builder): data/header/astra.json holds the values taken from the
	 * site, written once on activation. Mega menus: Appearance → Mega Menus (post type <prefix>_mega), shown by a
	 * top-level menu item (Appearance → Menus → "Mega menu"); phones show the item's sub items instead.
	 */
	private function register_header() {
		$p = $this->prefix;

		self::register_mega_menus( $p, array( $this, 'mega_class' ) );

		// Setup: on activation, once more in case that ran before the post type existed, and a button.
		add_action(
			'after_switch_theme',
			function () {
				$this->setup_header();
			}
		);
		add_action(
			'admin_init',
			function () use ( $p ) {
				if ( ! get_option( $p . '_header_done' ) && current_user_can( 'edit_theme_options' ) ) {
					$this->setup_header();
					update_option( $p . '_header_done', 1, false );
				}
			}
		);
		// The logo becomes Astra's logo when its file is uploaded to the Media Library (it is not in the theme).
		add_action(
			'add_attachment',
			function () {
				if ( $this === self::active() && current_user_can( 'edit_theme_options' ) ) {
					$this->setup_logo();
				}
			}
		);
		add_action(
			'admin_post_' . $p . '_setup_header',
			function () use ( $p ) {
				if ( ! current_user_can( 'edit_theme_options' ) ) {
					wp_die( esc_html__( 'Not allowed.', 'astra-child' ) );
				}
				check_admin_referer( $p . '_setup_header' );
				$created = $this->setup_header();
				wp_safe_redirect( add_query_arg( 'astra_child_created', rawurlencode( $created ? implode( ', ', $created ) : '-' ), wp_get_referer() ? wp_get_referer() : admin_url( 'themes.php' ) ) );
				exit;
			}
		);

		/*
		 * A link to a section of a page (/#builder) is not that page: WordPress marks it current on the page itself,
		 * so every section link would look active. Items active through their sub items (a mega menu "#") stay.
		 */
		add_filter(
			'nav_menu_css_class',
			static function ( $classes, $item ) {
				if ( ! $item->current_item_ancestor && preg_match( '/#[^#\s]+$/', (string) $item->url ) ) {
					$item->current = false;
					$classes       = array_values( array_diff( (array) $classes, array( 'current-menu-item', 'current_page_item' ) ) );
				}
				return $classes;
			},
			10,
			2
		);

		/* The site's classes on the top-level links (its CSS styles them), and its "current page" class. */
		add_filter(
			'nav_menu_link_attributes',
			function ( $atts, $item, $args, $depth ) {
				if ( $depth || ! self::is_header_menu( $args ) ) {
					return $atts;
				}
				$data    = $this->data( 'header/menu' );
				$classes = array( (string) ( $data['linkClass'] ?? '' ) );
				if ( $item->current || $item->current_item_ancestor || $item->current_item_parent ) {
					$classes[] = (string) ( $data['activeClass'] ?? '' );
				}
				$atts['class'] = trim( ( $atts['class'] ?? '' ) . ' ' . trim( implode( ' ', array_filter( $classes ) ) ) );
				return $atts;
			},
			10,
			4
		);

		/*
		 * Order, all without a CSS layer so they win over the site CSS (whose resets would undo Astra's settings):
		 *   1. Astra's own CSS for the header (its Customizer settings), copied out of Astra's layer
		 *   2. header-site.css: the site's header rules on Astra's markup (brands/<slug>/assets/kit/)
		 *   3. mega.css: mega menu placement, then header.css: Astra header fixes (assets/kit/, shared)
		 */
		add_action(
			'wp_enqueue_scripts',
			function () {
				wp_register_style( 'astra-child-kit-astra-header', false, array(), astra_child_version() );
				wp_enqueue_style( 'astra-child-kit-astra-header' );
				$deps = array( 'astra-child-kit-astra-header' );
				if ( file_exists( $this->dir . '/assets/kit/header-site.css' ) ) {
					wp_enqueue_style( 'astra-child-kit-header-site', $this->uri . '/assets/kit/header-site.css', $deps, $this->ver( 'assets/kit/header-site.css' ) );
					wp_style_add_data( 'astra-child-kit-header-site', 'path', $this->dir . '/assets/kit/header-site.css' );
					$deps = array( 'astra-child-kit-header-site' );
				}
				wp_enqueue_style( 'astra-child-kit-mega', astra_child_kit_url( 'mega.css' ), $deps, astra_child_kit_ver( 'mega.css' ) );
				wp_style_add_data( 'astra-child-kit-mega', 'path', get_stylesheet_directory() . '/assets/kit/mega.css' );
				$deps = array( 'astra-child-kit-mega' );
				wp_enqueue_style( 'astra-child-kit-header', astra_child_kit_url( 'header.css' ), $deps, astra_child_kit_ver( 'header.css' ) );
				wp_style_add_data( 'astra-child-kit-header', 'path', get_stylesheet_directory() . '/assets/kit/header.css' );
				wp_enqueue_script( 'astra-child-kit-header', astra_child_kit_url( 'header.js' ), array(), astra_child_kit_ver( 'header.js' ), true );
			},
			21
		);
		add_action(
			'wp_print_styles',
			static function () {
				$styles = wp_styles();
				$astra  = $styles->registered['astra-theme-css'] ?? null;
				if ( is_admin() || ! $astra || empty( $astra->extra['after'] ) || ! isset( $styles->registered['astra-child-kit-astra-header'] ) ) {
					return;
				}
				$css = astra_child_astra_header_rules( implode( "\n", array_filter( (array) $astra->extra['after'], 'is_string' ) ) );
				if ( '' !== $css ) {
					wp_add_inline_style( 'astra-child-kit-astra-header', $css );
				}
			},
			998
		);

		/* Notice on Appearance screens when the footer is missing, and a Customizer section with the same button. */
		add_action(
			'admin_notices',
			function () {
				$screen = get_current_screen();
				if ( ! current_user_can( 'edit_theme_options' ) || ! $screen || ( 0 !== strpos( (string) $screen->id, 'appearance' ) && 'themes' !== $screen->id && 'nav-menus' !== $screen->id ) ) {
					return;
				}
				if ( isset( $_GET['astra_child_created'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
					echo '<div class="notice notice-success is-dismissible"><p>' . esc_html__( 'Created:', 'astra-child' ) . ' ' . esc_html( sanitize_text_field( wp_unslash( $_GET['astra_child_created'] ) ) ) . '</p></div>'; // phpcs:ignore WordPress.Security.NonceVerification
					return;
				}
				$missing = $this->header_missing();
				if ( $missing ) {
					printf(
						'<div class="notice notice-info"><p>%s: %s <strong>%s</strong>. <a class="button button-primary" href="%s">%s</a></p></div>',
						esc_html( $this->label ),
						esc_html__( 'not created yet:', 'astra-child' ),
						esc_html( implode( ', ', $missing ) ),
						esc_url( $this->setup_url() ),
						esc_html__( 'Create the footer', 'astra-child' )
					);
				}
			}
		);
		add_action(
			'customize_register',
			function ( $wp_customize ) use ( $p ) {
				$missing = $this->header_missing();
				$help    = esc_html__( 'The header is Astra\'s Header Builder (HTML 1 = top bar, HTML 2 = icon links, Button 1 = main button). Menu: Appearance → Menus. Mega menus: Appearance → Mega Menus.', 'astra-child' );
				$wp_customize->add_section(
					$p . '_site',
					array(
						'title'       => $this->label,
						'priority'    => 1,
						'description' => $missing
							? sprintf( '%s %s. <a class="button" href="%s">%s</a><br><br>%s', esc_html__( 'Not created yet:', 'astra-child' ), esc_html( implode( ', ', $missing ) ), esc_url( $this->setup_url() ), esc_html__( 'Create the footer', 'astra-child' ), $help )
							: $help,
					)
				);
				$wp_customize->add_setting( $p . '_site_note', array( 'sanitize_callback' => 'sanitize_text_field' ) );
				$wp_customize->add_control( $p . '_site_note', array( 'section' => $p . '_site', 'type' => 'hidden' ) );
			}
		);
	}
}
