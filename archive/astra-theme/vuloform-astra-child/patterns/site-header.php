<?php
/**
 * Title: Site · Header
 * Slug: vuloform/site-header
 * Categories: vuloform
 * Keywords: vuloform, kadence
 * Viewport Width: 1440
 * Description: The floating pill header: logo image, menu (Appearance → Menus → "VuloForm header"), Get it free button, phone menu. Saved as the synced pattern "VuloForm Header".
 *
 * Only Kadence blocks (Row Layout, Section, Image, Advanced Text, Buttons) + the Animated Graphic theme block.
 * The logo and menu are plain PHP (vf_menu_links()), not custom blocks. Look: class names in assets/css/vf-kadence.css.
 *
 * @package VuloForm
 */

defined( 'ABSPATH' ) || exit;
?>
<!-- wp:kadence/rowlayout {"uniqueID":"46_6bfd87-b7","columns":1,"colLayout":"row","htmlTag":"header","align":"full","inheritMaxWidth":true,"padding":[16,"","0",""],"kbVersion":2,"className":"vf-k vf-site-header vf-nav"} -->
<!-- wp:kadence/column {"borderWidth":["","","",""],"uniqueID":"46_939aeb-f5","direction":["horizontal","",""],"justifyContent":["space-between","",""],"verticalAlignment":"middle","kbVersion":2,"className":"vf-nav-bar"} -->
<div class="wp-block-kadence-column kadence-column46_939aeb-f5 kb-section-dir-horizontal vf-nav-bar"><div class="kt-inside-inner-col"><!-- wp:kadence/image {"id":50,"imgMaxWidth":130,"sizeSlug":"large","linkDestination":"none","uniqueID":"46_9c50d3-94"} -->
<figure class="wp-block-kadence-image kb-image46_9c50d3-94 size-large"><img src="https://vuloform.com/wp-content/uploads/2026/11/brand-logo-1024x255.png" alt="" class="kb-img wp-image-50"/></figure>
<!-- /wp:kadence/image -->

<div class="vf-menu"><nav aria-label="Main"><ul class="vf-nav-links"><?php foreach ( vf_menu_links() as $vf_l ) : ?><li><a href="<?php echo esc_url( vf_url( $vf_l[0] ) ); ?>"><?php echo esc_html( $vf_l[1] ); ?></a></li><?php endforeach; ?></ul></nav><ul id="vf-mobile-menu" class="vf-mobile" hidden><?php foreach ( vf_menu_links() as $vf_l ) : ?><li><a href="<?php echo esc_url( vf_url( $vf_l[0] ) ); ?>"><?php echo esc_html( $vf_l[1] ); ?></a></li><?php endforeach; ?></ul></div>

<!-- wp:kadence/column {"borderWidth":["","","",""],"uniqueID":"46_8ae27b-ce","direction":["horizontal","",""],"justifyContent":["flex-end","",""],"maxWidth":[13,"",""],"maxWidthUnit":"%","align":"wide","kbVersion":2,"className":"vf-nav-actions"} -->
<div class="wp-block-kadence-column kadence-column46_8ae27b-ce alignwide kb-section-dir-horizontal vf-nav-actions"><div class="kt-inside-inner-col"><button type="button" class="vf-burger" aria-label="Menu" aria-expanded="false" aria-controls="vf-mobile-menu"><span class="vf-burger-box"><span class="vf-burger-a"></span><span class="vf-burger-b"></span></span></button>

<!-- wp:kadence/column {"borderWidth":["","","",""],"uniqueID":"46_da7443-25","justifyContent":["flex-end","",""],"padding":[0,0,0,0],"margin":["0","0","0","0"],"kbVersion":2,"className":"vf-nav-cta"} -->
<div class="wp-block-kadence-column kadence-column46_da7443-25 vf-nav-cta"><div class="kt-inside-inner-col"><!-- wp:kadence/advancedbtn {"hAlign":"left","uniqueID":"46_8f1e90-c9"} -->
<div class="wp-block-kadence-advancedbtn kb-buttons-wrap kb-btns46_8f1e90-c9"><!-- wp:kadence/singlebtn {"uniqueID":"46_5f989e-91","text":"Get it free","link":"<?php echo esc_url( vf_download_url() ); ?>","className":"vf-btn vf-btn-primary vf-btn-sm vf-btn-flat"} /--></div>
<!-- /wp:kadence/advancedbtn --></div></div>
<!-- /wp:kadence/column --></div></div>
<!-- /wp:kadence/column --></div></div>
<!-- /wp:kadence/column -->
<!-- /wp:kadence/rowlayout -->
