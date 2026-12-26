<?php
/**
 * developers-2 (vm-graphic)
 * Used on: developers
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div class="vm-graphic vm-g-code-tabs vm-rv"><div class="vm:overflow-hidden vm:rounded-3xl vm:border vm:border-code-line vm:bg-code-bg vm:text-code-text vm:shadow-[0_40px_80px_-40px_rgba(19,20,27,0.7)]" data-vm-codetabs>
	<div class="vm:code-scroll vm:flex vm:gap-1 vm:overflow-x-auto vm:border-b vm:border-white/5 vm:p-2">
					<button type="button" data-vm-tab="0" data-file="my-plugin/includes/sms.php" class="vm:relative vm:shrink-0 vm:rounded-xl vm:px-4 vm:py-2 vm:text-sm vm:transition-colors vm:text-white"><span class="vm-seg-bg vm:absolute vm:inset-0 vm:rounded-xl vm:bg-white/10"></span><span class="vm:relative">Delegate SMS</span></button>
					<button type="button" data-vm-tab="1" data-file="my-plugin/includes/mail.php" class="vm:relative vm:shrink-0 vm:rounded-xl vm:px-4 vm:py-2 vm:text-sm vm:transition-colors vm:text-white/45 vm:hover:text-white/80"><span class="vm:relative">Send email</span></button>
					<button type="button" data-vm-tab="2" data-file="my-gateway.php" class="vm:relative vm:shrink-0 vm:rounded-xl vm:px-4 vm:py-2 vm:text-sm vm:transition-colors vm:text-white/45 vm:hover:text-white/80"><span class="vm:relative">Add a provider</span></button>
					<button type="button" data-vm-tab="3" data-file="my-forms/alerts.php" class="vm:relative vm:shrink-0 vm:rounded-xl vm:px-4 vm:py-2 vm:text-sm vm:transition-colors vm:text-white/45 vm:hover:text-white/80"><span class="vm:relative">Add an alert</span></button>
					<button type="button" data-vm-tab="4" data-file="my-plugin/includes/diagnostics.php" class="vm:relative vm:shrink-0 vm:rounded-xl vm:px-4 vm:py-2 vm:text-sm vm:transition-colors vm:text-white/45 vm:hover:text-white/80"><span class="vm:relative">Report in Diagnostics</span></button>
			</div>
	<div class="vm:flex vm:items-center vm:justify-between vm:px-5 vm:pt-4">
		<span class="vm:font-mono vm:text-xs vm:text-white/40" data-vm-file>my-plugin/includes/sms.php</span>
		<button type="button" data-vm-copy class="vm:flex vm:items-center vm:gap-1 vm:rounded-lg vm:px-2 vm:py-1 vm:font-mono vm:text-xs vm:text-white/50 vm:transition-colors vm:hover:bg-white/10 vm:hover:text-white"><span class="vm:flex vm:items-center vm:gap-1">Copy</span></button>
	</div>
			<div data-vm-panel="0">
			<pre class="vm:code-scroll vm:overflow-x-auto vm:px-5 vm:pb-5 vm:pt-3 vm:font-mono vm:text-[0.8rem] vm:leading-relaxed"><code>function my_plugin_send_sms( $number, $text ) {
	$delegate = function_exists( &#039;vulomail_send_sms&#039; )
		&amp;&amp; version_compare( vulomail_api_version(), &#039;1.0&#039;, &#039;&gt;=&#039; )
		&amp;&amp; vulomail_is_sms_ready()
		&amp;&amp; get_option( &#039;my_plugin_use_vulomail&#039; ); // your own opt-in

	if ( $delegate ) {
		$sent = vulomail_send_sms( $number, $text, array( &#039;source&#039; =&gt; &#039;my-plugin&#039; ) );
		if ( true === $sent ) {
			return true;
		}
	}

	return my_plugin_own_gateway()-&gt;send( $number, $text );
}</code></pre>
			<p class="vm:border-t vm:border-white/5 vm:px-5 vm:py-4 vm:text-sm vm:text-white/55">Make it opt-in, send once, and only fall back to your own gateway after VuloMail returns a WP_Error. Check readiness at send time, not at load.</p>
		</div>
			<div data-vm-panel="1" hidden>
			<pre class="vm:code-scroll vm:overflow-x-auto vm:px-5 vm:pb-5 vm:pt-3 vm:font-mono vm:text-[0.8rem] vm:leading-relaxed"><code>$result = vulomail_send_email( array(
	&#039;to&#039;      =&gt; $customer_email,
	&#039;subject&#039; =&gt; &#039;Your booking is confirmed&#039;,
	&#039;message&#039; =&gt; $html,
	&#039;headers&#039; =&gt; array( &#039;Content-Type: text/html; charset=UTF-8&#039; ),
	&#039;source&#039;  =&gt; &#039;my-plugin&#039;,
) );

if ( is_wp_error( $result ) ) {
	error_log( $result-&gt;get_error_message() );
}</code></pre>
			<p class="vm:border-t vm:border-white/5 vm:px-5 vm:py-4 vm:text-sm vm:text-white/55">Plain wp_mail() is already routed through VuloMail. Use this only for your plugin&#039;s name in the log and the real error back.</p>
		</div>
			<div data-vm-panel="2" hidden>
			<pre class="vm:code-scroll vm:overflow-x-auto vm:px-5 vm:pb-5 vm:pt-3 vm:font-mono vm:text-[0.8rem] vm:leading-relaxed"><code>use VuloMail\Delivery\Result;
use VuloMail\Sms\GatewayInterface;

class My_Gateway implements GatewayInterface {
	private $config;
	private $http;

	public function __construct( array $config, $http ) {
		$this-&gt;config = $config; // secrets already decrypted
		$this-&gt;http   = $http;   // VuloMail\Security\HttpClient
	}

	public static function definition() {
		return array(
			&#039;label&#039;  =&gt; &#039;My Gateway&#039;,
			&#039;fields&#039; =&gt; array(
				array( &#039;key&#039; =&gt; &#039;api_key&#039;, &#039;label&#039; =&gt; &#039;API key&#039;, &#039;type&#039; =&gt; &#039;password&#039;, &#039;secret&#039; =&gt; true, &#039;required&#039; =&gt; true ),
			),
		);
	}

	public function send( $to, $body ) {
		$response = $this-&gt;http-&gt;post( &#039;https://api.example.com/sms&#039;,
			array( &#039;Authorization&#039; =&gt; &#039;Bearer &#039; . $this-&gt;config[&#039;api_key&#039;] ),
			array( &#039;to&#039; =&gt; $to, &#039;text&#039; =&gt; $body ) );

		if ( is_wp_error( $response ) || 200 !== $response[&#039;code&#039;] ) {
			return Result::fail( &#039;my_gateway_error&#039;, &#039;Could not send.&#039; );
		}
		return Result::ok( $response[&#039;json&#039;][&#039;id&#039;] ?? &#039;&#039; );
	}
}

add_filter( &#039;vulomail_sms_providers&#039;, function ( $providers ) {
	$providers[&#039;my_gateway&#039;] = My_Gateway::class;
	return $providers;
} );</code></pre>
			<p class="vm:border-t vm:border-white/5 vm:px-5 vm:py-4 vm:text-sm vm:text-white/55">Adapters must never throw and never put a credential in an error. HttpClient::post() only allows HTTPS and never follows redirects. The connection form is generated from definition(): no JavaScript needed.</p>
		</div>
			<div data-vm-panel="3" hidden>
			<pre class="vm:code-scroll vm:overflow-x-auto vm:px-5 vm:pb-5 vm:pt-3 vm:font-mono vm:text-[0.8rem] vm:leading-relaxed"><code>add_filter( &#039;vulomail_sms_triggers&#039;, function ( $triggers ) {
	$triggers[&#039;my_form_submitted&#039;] = array(
		&#039;label&#039;        =&gt; &#039;Form submitted&#039;,
		&#039;desc&#039;         =&gt; &#039;Text the site admin when the contact form is submitted.&#039;,
		&#039;recipient&#039;    =&gt; &#039;admin&#039;,
		&#039;template&#039;     =&gt; &#039;New enquiry from {name} on {site_name}.&#039;,
		&#039;placeholders&#039; =&gt; array( &#039;site_name&#039;, &#039;name&#039; ),
		&#039;available&#039;    =&gt; true,
		&#039;requires&#039;     =&gt; &#039;&#039;,
	);
	return $triggers;
} );

// When it happens:
VuloMail()-&gt;sms_triggers-&gt;fire( &#039;my_form_submitted&#039;, &#039;&#039;, array( &#039;name&#039; =&gt; $name ) );</code></pre>
			<p class="vm:border-t vm:border-white/5 vm:px-5 vm:py-4 vm:text-sm vm:text-white/55">Set requires to &#039;woocommerce&#039; (and available accordingly) to have the admin lock your alert when WooCommerce is missing.</p>
		</div>
			<div data-vm-panel="4" hidden>
			<pre class="vm:code-scroll vm:overflow-x-auto vm:px-5 vm:pb-5 vm:pt-3 vm:font-mono vm:text-[0.8rem] vm:leading-relaxed"><code>add_filter( &#039;vulomail_diagnostics&#039;, function ( $checks ) {
	$checks[] = array(
		&#039;id&#039;      =&gt; &#039;my_plugin&#039;,
		&#039;label&#039;   =&gt; &#039;My Plugin&#039;,
		&#039;status&#039;  =&gt; vulomail_is_sms_ready() ? &#039;good&#039; : &#039;warning&#039;,
		&#039;message&#039; =&gt; vulomail_is_sms_ready()
			? &#039;My Plugin sends its text messages through VuloMail.&#039;
			: &#039;VuloMail has no SMS connection, so My Plugin uses its own gateway.&#039;,
	);
	return $checks;
} );</code></pre>
			<p class="vm:border-t vm:border-white/5 vm:px-5 vm:py-4 vm:text-sm vm:text-white/55">VuloMail ships no checks for other plugins. Add your own row so site owners can see whether your plugin delivers through VuloMail, and why not.</p>
		</div>
		<template data-vm-check><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check vm:h-3 vm:w-3" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></template>
</div>
</div>
