<?php
/**
 * home-2 (wp-block-vuloform-graphic). Its CSS: brands/vuloform/style.css, "Home page graphics".
 * Used on: home
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div class="wp-block-vuloform-graphic"><div class="vf-scope vf-graphic vf-graphic-builder-app">
<div class="vf-app vfg-app" data-vf="builder-app">
	<div class="vfg-app-head">
		<span class="vfg-app-name">Contact form</span>
		<span class="vfg-status"><span class="vf-on-0 vf-on-1">Draft, saved automatically</span><span class="vf-on-2">Preview, nothing is sent</span><span class="vf-on-3 is-live">Live on your site</span></span>
	</div>

	<!-- Steps 1 and 2: the three panes -->
	<div class="vfg-stage vf-on-0 vf-on-1"><div class="vfg-panes">
		<div class="vfg-pane vfg-pane-types">
			<p class="vfg-pane-name"><b>1</b>Fields</p>
				<span class="vfg-type"><i aria-hidden="true">Aa</i>Short text</span>
				<span class="vfg-type vf-app-pick"><i aria-hidden="true">¶</i>Long text</span>
				<span class="vfg-type"><i aria-hidden="true">@</i>Email</span>
				<span class="vfg-type"><i aria-hidden="true">☏</i>Phone</span>
				<span class="vfg-type"><i aria-hidden="true">#</i>Number</span>
				<span class="vfg-type"><i aria-hidden="true">▾</i>Dropdown</span>
				<span class="vfg-type"><i aria-hidden="true">◉</i>Single choice</span>
				<span class="vfg-type"><i aria-hidden="true">↥</i>File upload</span>
			<span class="vfg-note">21 types in all</span>
		</div>
		<div class="vfg-pane vfg-pane-form">
			<p class="vfg-pane-name"><b>2</b>Your form</p>
			<div class="vfg-field"><span>Name</span><i></i></div>
			<div class="vfg-field"><span>Email address</span><i></i></div>
			<div class="vfg-field vf-app-topic"><span>Topic</span><i class="is-select">Choose one</i></div>
			<div class="vf-on-0"><div class="vfg-drop">Drop the field here</div></div>
			<div class="vf-on-1"><div class="vfg-field"><span>Your message</span><i class="is-tall"></i></div></div>
		</div>
		<div class="vfg-pane vfg-pane-set">
			<p class="vfg-pane-name"><b>3</b>Settings</p>
			<div class="vf-on-0"><p class="vfg-hint">Select a field in your form to change it here.</p></div>
			<div class="vf-on-1">
				<p class="vfg-for">Topic field</p>
				<div class="vfg-set"><span>Label</span><strong>Topic</strong></div>
				<div class="vfg-set"><span>Required</span><span class="vfg-switch"></span></div>
				<div class="vfg-set is-col"><span>Choices</span><strong>Sales</strong><strong>Support</strong><strong>Order</strong></div>
			</div>
		</div>
		<span class="vf-on-0 vfg-ghost" aria-hidden="true">Long text</span>
	</div></div>

	<!-- Step 3: what visitors see -->
	<div class="vfg-stage vf-on-2"><div class="vfg-single">
		<p class="vfg-caption">This is what your visitors see</p>
		<div class="vfg-visitor">
			<div class="vfg-field"><span>Name</span><i>Ada Lovelace</i></div>
			<div class="vfg-field"><span>Email address</span><i>ada@example.com</i></div>
			<div class="vfg-field"><span>Topic</span><i class="is-select">Support</i></div>
			<div class="vfg-field"><span>Your message</span><i class="is-tall">Can I change my delivery date?</i></div>
		</div>
	</div></div>

	<!-- Step 4: where the form goes -->
	<div class="vfg-stage vf-on-3"><div class="vfg-single">
		<p class="vfg-caption">Your form is live. Add it anywhere:</p>
		<div class="vfg-places">
			<div class="vfg-place"><b>1</b><div><strong>WordPress page or post</strong><span>Add the VuloForm block and pick your form.</span></div></div>
			<div class="vfg-place"><b>2</b><div><strong>Page builder or widget</strong><span>Paste the shortcode.</span></div></div>
			<div class="vfg-place"><b>3</b><div><strong>Another website</strong><span>Paste a short snippet. No WordPress needed there.</span></div></div>
		</div>
	</div></div>
</div>
</div></div>
