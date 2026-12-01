<?php
/**
 * MultiVendorX Graphic block: prints one graphic from graphic/parts/.
 *
 * @var array $attributes Block settings.
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

echo mvx_graphic( $attributes['name'] ?? '', $attributes['className'] ?? '' ); // phpcs:ignore WordPress.Security.EscapeOutput
