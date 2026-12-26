<?php
/**
 * solutions-wordpress-security-1 (vp-scope)
 * Used on: solutions-wordpress-security
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div style="--radius-sm:4px" class="vp-scope vp-graphic-block wp-block-vulopilot-graphic">
	<div class="vp-scope vp-graphic vp-graphic-wordpress-security-1"><div class="card vpx vpx-hero" data-vpg="loop" data-every="12000"><div class="vpx-head"><div class="vpx-title"><span class="vpx-ic"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-lock " aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>Security settings</div><span class="vpx-path">Security</span></div><div class="vpx-body"><div data-fx="swap" data-after="1.2">
<ul class="vpx-list">
		<li class="vpx-line vpx-row">
		<span class="vpx-ic"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-key-round " aria-hidden="true"><path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/></svg></span>
		<span class="vpx-grow"><span style="display:block;font-weight:600">Two-factor login for admins</span><span class="vpx-small vpx-muted">Stops stolen passwords working</span></span>
		<span class="vpx-toggle" data-when="before"></span>
		<span class="vpx-toggle is-on" data-when="after" hidden data-m="view" style="--fo:0.3;--mt:0.3s;--md:0s"></span>
	</li>
		<li class="vpx-line vpx-row">
		<span class="vpx-ic"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-ban " aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M4.929 4.929 19.07 19.071"/></svg></span>
		<span class="vpx-grow"><span style="display:block;font-weight:600">Limit login attempts</span><span class="vpx-small vpx-muted">Locks out after 5 tries</span></span>
		<span class="vpx-toggle" data-when="before"></span>
		<span class="vpx-toggle is-on" data-when="after" hidden data-m="view" style="--fo:0.3;--mt:0.3s;--md:0.3s"></span>
	</li>
		<li class="vpx-line vpx-row">
		<span class="vpx-ic"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield " aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg></span>
		<span class="vpx-grow"><span style="display:block;font-weight:600">Firewall</span><span class="vpx-small vpx-muted">Blocks known attack patterns</span></span>
		<span class="vpx-toggle is-on" data-when="before"></span>
		<span class="vpx-toggle is-on" data-when="after" hidden data-m="view" style="--fo:0.3;--mt:0.3s;--md:0.6s"></span>
	</li>
		<li class="vpx-line vpx-row">
		<span class="vpx-ic"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-eye-off " aria-hidden="true"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/></svg></span>
		<span class="vpx-grow"><span style="display:block;font-weight:600">Hide WordPress version</span><span class="vpx-small vpx-muted">Gives attackers less to go on</span></span>
		<span class="vpx-toggle" data-when="before"></span>
		<span class="vpx-toggle is-on" data-when="after" hidden data-m="view" style="--fo:0.3;--mt:0.3s;--md:0.9s"></span>
	</li>
		<li class="vpx-line vpx-row">
		<span class="vpx-ic"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-file-x " aria-hidden="true"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="m14.5 12.5-5 5"/><path d="m9.5 12.5 5 5"/></svg></span>
		<span class="vpx-grow"><span style="display:block;font-weight:600">Block PHP in uploads</span><span class="vpx-small vpx-muted">Stops uploaded backdoors running</span></span>
		<span class="vpx-toggle" data-when="before"></span>
		<span class="vpx-toggle is-on" data-when="after" hidden data-m="view" style="--fo:0.3;--mt:0.3s;--md:1.2s"></span>
	</li>
	</ul>
</div>
<div class="vpx-soft vpx-row"><span class="vpx-grow">Security score</span><b class="vpx-num" style="color:var(--sage)" data-m="view" data-m-n="92">92</b><span class="vpx-muted">/100</span></div></div><div class="vpx-foot"><span class="vpx-foot-ic"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-info " aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg></span><span>Each switch says in plain English what it protects you from.</span></div></div></div></div>
