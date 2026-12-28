<?php
/**
 * VuloPilot: small fixes that need PHP. Loaded only when VuloPilot is the selected brand (inc/setup.php).
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

/*
 * Customize → Additional CSS of the old vulopilot.com: its rules are in the brand's CSS already, adapted to the blocks,
 * and the old ones, which load last and in no layer, would override the new design. The rules listed below are
 * therefore not printed; rules that are not in the list, or were changed, are. What is saved in the Customizer stays
 * as it is.
 */

/** A stylesheet's top-level rules ("selector{…}", "@media …{…}"), keyed by the rule without comments and spaces. */
function astra_child_vp_css_rules( $css ) {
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
 * The old rules: the first 8 characters of the md5 of each rule without comments and spaces. Their text is in the git
 * history (brands/vulopilot/old-additional.css, removed 2026-12-24).
 */
const ASTRA_CHILD_VP_OLD_CSS = '
	074ff4c2 b75f8f9d 8ecd0bc4 938a3977 84323e78 33b1086f 5b02e689 022609ae 966089f0 a1e574d0 b3fa32aa 4ed580ea
	ad05297f 56b4b3e3 57d34805 6b3703f2 6a22c710 4593607e c4ba8dac 835c9330 503cc10c c409d5b3 84297006 06940651
	3d16aba5 c304fd30 0c67ed2a d785d62c 4d01d209 db25b025 e3a07f77 46d253c3 864c3ae3 6bca5294 d7830667 24efe7a2
	814871c4 aa145301 e40a42bc c3e0dc5e 2ad13eec c597e60e cd7a591e 14875568 d5292ceb 5e007c8b a2ab7eec a656beae
	78c634e3 df5345ec 5b885107 64f828a0 739628c4 697e36d6 bf07ef0d 6ba49439 f83c1698 7cb7b30d 924cb60f af645657
	ee19a249 b2339ae6 5266d96b c0839120 ce81cb3f 93f8321d b9e8083f 4206d0fe cc9c3850 54961e12 cfc04d1e df9df427
	5fbf394f 519677f7 e9eb7ac8 e45cf422 437b30c3 4645aee7 ffa7d653 34818fd1 e98f270e 69b3baaa b4d2ce8d 9539eab4
	1d7b5b17 83927bb9 bf8179c1 13d9f0ae 03c18d77 6df7d162 5dc52eae 38999746 c2038582 0b776f60 99c995de 85bfad26
	4261aa8f aa44d54d eb13ff6c 68890a2d b2687f37 d5b3180e 70bc29c1 bffb20cb 8e366a5c c31ef5f0 af524065 d100341d
	2cf85d3c e25f2797 990600d8 2070d939 1656bdf1 243bb8e8 b590239f 8616dc8d ee7e2615 b1e63b5e 0a89b93f 8d5b35b4
	acf4e00b 2dea47af 7788443c 7e7a5de5 d8b3bf73 d184c496 551d339d 500e9e3f 9c000701 aee7828d 68d16bd0 d484fc5f
	fa713f54 e863bc9c d0c3e70d aecff011 619ef3f0 7a65b28f 002e3a75 2e6c62e1 d769838c 63bead44 635eed73 4dfd8a11
	47826d1a 1139c2e9 5b3b78d1 c6c8569f 682ed6e7 907b835a 7186ada5 69003932 6d805181 f92cbc4a bf7ca9e2 c44bd27c
	7bdc7457 e9bc558d 5b1def4f 46a1f457 218674fd 6b7dbd6f facac252 fe01edaa 45c7aa20 66f35cae 9fca6d13 33a902bd
	c4624da4 75cba0de 1ca49816 4f02f8ff 391dc9d5 7b7a078e e59bbdad 26b7bfd3 f2dddf9b e0e3b6ad f5e247de a55f7474
	acf8474c a9d0d5b6 38088ce6 27d712b2 cbecf887 a2e005e5 22901764 45f5460f b5bda884 27a3028e debf95e0 a708a339
	7765d5f7
';

add_filter(
	'wp_get_custom_css',
	static function ( $css ) {
		if ( is_admin() || '' === trim( (string) $css ) || 'vulopilot' !== astra_child_active_brand() ) {
			return $css;
		}
		$old = array_flip( preg_split( '/\s+/', trim( ASTRA_CHILD_VP_OLD_CSS ) ) );
		return implode(
			"\n",
			array_filter(
				astra_child_vp_css_rules( $css ),
				static fn( $rule ) => ! isset( $old[ substr( md5( $rule ), 0, 8 ) ] ),
				ARRAY_FILTER_USE_KEY
			)
		);
	}
);

/*
 * The old website loaded Google's Material Components script (unpkg.com) on every page, and the import file still lists
 * it. Nothing on the site uses it, so it is not loaded.
 */
add_action(
	'wp_enqueue_scripts',
	static function () {
		wp_dequeue_script( 'astra-child-js-material-components-web-min-js-0' );
	},
	30
);

/*
 * Two old addresses whose pages are empty: the WordPress SEO guide's misspelled address and the old home page. By address,
 * so it also works when the empty pages are in the bin.
 */
add_action(
	'template_redirect',
	static function () {
		if ( is_preview() ) {
			return;
		}
		$path = (string) wp_parse_url( isset( $_SERVER['REQUEST_URI'] ) ? esc_url_raw( wp_unslash( $_SERVER['REQUEST_URI'] ) ) : '', PHP_URL_PATH );
		$home = untrailingslashit( (string) wp_parse_url( home_url( '/' ), PHP_URL_PATH ) );
		if ( untrailingslashit( $path ) === $home . '/home-page' && 'page' === get_option( 'show_on_front' ) ) {
			wp_safe_redirect( home_url( '/' ), 301 );
			exit;
		}
		if ( untrailingslashit( $path ) === $home . '/guides/wordpres-seo' ) {
			$page = get_page_by_path( 'guides/wordpress-seo' );
			if ( $page && 'publish' === $page->post_status ) {
				wp_safe_redirect( get_permalink( $page ), 301 );
				exit;
			}
		}
	},
	1
);

/*
 * "Request a free consultation" (the popup of the footer, assets/js/site.js): the request is emailed to the site's
 * administration address (Settings → General). The address below has no nonce, so it also works on cached pages; the
 * hidden company_url field is for robots only.
 */
add_action(
	'rest_api_init',
	static function () {
		$text = static function ( $max, $required = true ) {
			return array(
				'type'              => 'string',
				'required'          => $required,
				'minLength'         => $required ? 1 : 0,
				'maxLength'         => $max,
				'default'           => $required ? null : '',
				'validate_callback' => 'rest_validate_request_arg',
				'sanitize_callback' => 'sanitize_textarea_field',
			);
		};
		register_rest_route(
			'astra-child/v1',
			'/consult',
			array(
				'methods'             => 'POST',
				'permission_callback' => '__return_true',
				'args'                => array(
					'name'        => $text( 200 ),
					'email'       => array( 'format' => 'email' ) + $text( 200 ),
					'site'        => $text( 300, false ),
					'question'    => $text( 5000 ),
					'company_url' => $text( 300, false ),
				),
				'callback'            => static function ( $request ) {
					if ( '' !== $request['company_url'] ) {
						return array( 'ok' => true );
					}
					$sent = wp_mail(
						get_option( 'admin_email' ),
						sprintf( '[%s] Free consultation request', wp_specialchars_decode( get_bloginfo( 'name' ), ENT_QUOTES ) ),
						sprintf( "Name: %s\nEmail: %s\nWebsite: %s\n\n%s\n", sanitize_text_field( $request['name'] ), $request['email'], '' === $request['site'] ? '-' : sanitize_text_field( $request['site'] ), $request['question'] ),
						array( 'Reply-To: ' . sanitize_email( $request['email'] ) )
					);
					return $sent ? array( 'ok' => true ) : new WP_Error( 'astra_child_consult', 'The email could not be sent.', array( 'status' => 500 ) );
				},
			)
		);
	}
);

/* The popup's script reads where to send the request from window.VP_SITE. */
add_action(
	'wp_enqueue_scripts',
	static function () {
		wp_add_inline_script( 'astra-child-kit-compat', 'window.VP_SITE=Object.assign(window.VP_SITE||{},' . wp_json_encode( array( 'endpoint' => esc_url_raw( rest_url( 'astra-child/v1/consult' ) ) ) ) . ');', 'before' );
	},
	30
);

/* The consult popup shows the VuloForm contact form (form 1): its styles and script load on every page with a popup. */
add_action(
	'wp_enqueue_scripts',
	static function () {
		if ( ! function_exists( 'astra_child_popups' ) || ! astra_child_popups() ) {
			return;
		}
		wp_enqueue_style( 'vuloform-form-css' );
		wp_enqueue_script( 'vuloform-form-js' );
	},
	30
);
