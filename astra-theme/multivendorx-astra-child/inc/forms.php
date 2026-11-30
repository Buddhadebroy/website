<?php
/**
 * Contact, migration, support and newsletter forms: emails what was typed to the support email
 * (Customize → MultiVendorX → Settings). A form works when it has the attribute data-mvxt-form="Form name".
 *
 * @package MultiVendorX_Child
 */

defined( 'ABSPATH' ) || exit;

/** Check the form and send the email. */
function mvxt_send_form() {
	$limit = 'mvxt_form_' . md5( (string) ( $_SERVER['REMOTE_ADDR'] ?? '' ) ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
	$sent  = (int) get_transient( $limit );
	// phpcs:disable WordPress.Security.NonceVerification -- public form on cached pages; it only sends an email to the site's own address.
	$raw   = json_decode( (string) wp_unslash( $_POST['fields'] ?? '' ), true ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
	$title = sanitize_text_field( wp_unslash( $_POST['form'] ?? '' ) );
	// phpcs:enable
	$to = mvxt_opt( 'support_email' );
	if ( $sent >= 5 || ! is_array( $raw ) || ! $raw || count( $raw ) > 20 || ! is_email( $to ) ) {
		wp_send_json_error( null, 400 );
	}
	$lines = array();
	$reply = '';
	foreach ( $raw as $field ) {
		if ( ! is_array( $field ) || ! is_scalar( $field['label'] ?? null ) || ! is_scalar( $field['value'] ?? null ) ) {
			continue;
		}
		$value = substr( sanitize_textarea_field( (string) $field['value'] ), 0, 5000 );
		if ( ! $reply && is_email( $value ) ) {
			$reply = sanitize_email( $value );
		}
		$lines[] = sanitize_text_field( (string) $field['label'] ) . ': ' . $value;
	}
	if ( ! $reply ) {
		wp_send_json_error( null, 400 );
	}
	set_transient( $limit, $sent + 1, HOUR_IN_SECONDS );
	$ok = wp_mail( $to, '[' . wp_specialchars_decode( get_bloginfo( 'name' ) ) . '] ' . $title, implode( "\n\n", $lines ), array( 'Reply-To: ' . $reply ) );
	if ( $ok ) {
		wp_send_json_success();
	}
	wp_send_json_error( null, 500 );
}
add_action( 'wp_ajax_mvxt_form', 'mvxt_send_form' );
add_action( 'wp_ajax_nopriv_mvxt_form', 'mvxt_send_form' );

add_action(
	'wp_enqueue_scripts',
	function () {
		mvxt_script( 'components/forms.js' );
		wp_localize_script(
			'mvxt-components-forms',
			'mvxtForms',
			array(
				'url'    => admin_url( 'admin-ajax.php' ),
				'sent'   => __( 'Sent ✓', 'multivendorx-child' ),
				'failed' => __( 'This could not be sent. Please try again, or email us.', 'multivendorx-child' ),
			)
		);
	},
	30
);
