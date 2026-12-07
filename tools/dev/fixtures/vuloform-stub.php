<?php
/**
 * Plugin Name: VuloForm test stand-in (dev only)
 * Description: Test sites only (tools/dev): stands in for the VuloForm plugin, which is not built here. Every
 * vuloform/form block and [vuloform] shortcode prints a real VuloForm form's markup (copied from the plugin's output),
 * so the theme's assets/vuloform/vuloform.css can be checked on every website. Never install on a real site.
 */

defined( 'ABSPATH' ) || exit;

if ( ! function_exists( 'VuloForm' ) ) {
	/** The plugin's accessor: the theme loads its form CSS when it exists. */
	function VuloForm() { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName
		return null;
	}
}

/** The markup the VuloForm plugin printed for a support form (name, email, number, checkboxes, textarea, submit). */
function vuloform_stub_markup() {
	static $n = 0;
	$id = 'vuloform-8-' . ( ++$n );
	return '<div class="vuloform-wrap vuloform--labels-top vuloform--spacing-normal vuloform--button-left" id="' . $id . '"><form class="vuloform" method="post" action="#" novalidate><div class="vuloform-message" role="alert" aria-live="assertive" hidden=""></div><div class="vuloform-page" data-page="1"><div class="vuloform-fields">'
		. '<div class="vuloform-field vuloform-field--name vuloform-w-100"><fieldset class="vuloform-fieldset"><legend class="vuloform-label">Full Name <span class="vuloform-required" aria-hidden="true">*</span></legend><div class="vuloform-parts"><div class="vuloform-part vuloform-part--first"><label class="vuloform-sublabel" for="' . $id . '-first">First name</label><input class="vuloform-input" type="text" id="' . $id . '-first"></div><div class="vuloform-part vuloform-part--last"><label class="vuloform-sublabel" for="' . $id . '-last">Last name</label><input class="vuloform-input" type="text" id="' . $id . '-last"></div></div></fieldset><p class="vuloform-error" hidden=""></p></div>'
		. '<div class="vuloform-field vuloform-field--email vuloform-w-100"><label class="vuloform-label" for="' . $id . '-email">Email <span class="vuloform-required" aria-hidden="true">*</span></label><input class="vuloform-input" type="email" id="' . $id . '-email" required=""><p class="vuloform-error" hidden=""></p></div>'
		. '<div class="vuloform-field vuloform-field--number vuloform-w-100"><label class="vuloform-label" for="' . $id . '-num">Order Number <span class="vuloform-required" aria-hidden="true">*</span></label><input class="vuloform-input" type="number" id="' . $id . '-num" required=""><p class="vuloform-error" hidden=""></p></div>'
		. '<div class="vuloform-field vuloform-field--checkboxes vuloform-w-100"><fieldset class="vuloform-fieldset"><legend class="vuloform-label">What do you need help with? <span class="vuloform-required" aria-hidden="true">*</span></legend><label class="vuloform-choice"><input type="checkbox" value="1"> <span>Installation or activation</span></label><label class="vuloform-choice"><input type="checkbox" value="2"> <span>Configuration</span></label><label class="vuloform-choice"><input type="checkbox" value="3"> <span>Feature not working</span></label><label class="vuloform-choice"><input type="checkbox" value="4"> <span>Other</span></label></fieldset><p class="vuloform-error" hidden=""></p></div>'
		. '<div class="vuloform-field vuloform-field--textarea vuloform-w-100"><label class="vuloform-label" for="' . $id . '-q">Describe Your Query</label><textarea class="vuloform-input" id="' . $id . '-q" rows="5"></textarea><p class="vuloform-error" hidden=""></p></div>'
		. '</div></div><div class="vuloform-hp" aria-hidden="true"><label for="' . $id . '-hp">Leave this field empty</label><input type="text" id="' . $id . '-hp" tabindex="-1"></div><div class="vuloform-actions"><button type="button" class="vuloform-button vuloform-button--secondary vuloform-prev" hidden="">Back</button><button type="button" class="vuloform-button vuloform-next" hidden="">Next</button><button type="submit" class="vuloform-button vuloform-submit">Submit</button></div></form></div>';
}

add_action(
	'init',
	static function () {
		if ( ! WP_Block_Type_Registry::get_instance()->is_registered( 'vuloform/form' ) ) {
			register_block_type( 'vuloform/form', array( 'render_callback' => 'vuloform_stub_markup', 'attributes' => array( 'formId' => array( 'type' => 'number', 'default' => 0 ) ) ) );
		}
		if ( ! shortcode_exists( 'vuloform' ) ) {
			add_shortcode( 'vuloform', 'vuloform_stub_markup' );
		}
	}
);
