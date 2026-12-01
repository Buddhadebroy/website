<?php
/**
 * {{name}}: loads the theme files.
 *
 * Built by tools/ (the converter) from the {{site_name}} HTML site. The theme holds only the design (CSS, JS, fonts,
 * images, icons). The page content is Kadence block code from delivery/{{site}}/kadence/, pasted into each page.
 *
 * @package {{package}}
 */

defined( 'ABSPATH' ) || exit;

define( '{{PREFIX}}_VERSION', '{{version}}' );
define( '{{PREFIX}}_DIR', get_stylesheet_directory() );
define( '{{PREFIX}}_URI', get_stylesheet_directory_uri() );

foreach ( glob( {{PREFIX}}_DIR . '/inc/*.php' ) as ${{prefix}}_file ) {
	require_once ${{prefix}}_file;
}
