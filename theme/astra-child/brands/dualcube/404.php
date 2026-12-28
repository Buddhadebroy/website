<?php
/**
 * DualCube's 404 page: the content of the page "not-found" (functions.php makes it the page being shown).
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>

<div id="primary" <?php astra_primary_class( 'custom-404-wrapper' ); ?>>
	<?php astra_content_page_loop(); ?>
</div>

<?php
get_footer();
