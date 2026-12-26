<?php
/**
 * problems-website-security-issues-1 (vp-scope)
 * Used on: problems-website-security-issues
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div style="--radius-sm:4px" class="vp-scope vp-graphic-block wp-block-vulopilot-graphic">
	<div class="vp-scope vp-graphic vp-graphic-website-security-issues-1"><div class="card vpx vpx-hero"><div class="vpx-head"><div class="vpx-title"><span class="vpx-ic"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-scan-line " aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>Malware scan</div><span class="vpx-path">Full site</span></div><div class="vpx-body"><div>
	<div class="vpx-row" style="justify-content:space-between;margin-bottom:6px"><span class="vpx-small vpx-muted">Scanning files and database</span><b class="vpx-num"><span data-m="view" data-m-n="6120" style="--mt:2s">6120</span> files</b></div>
	<div class="vpx-bar"><i data-m="view" data-m-w="100%" style="width:0;--mt:2s;--me:linear;background:var(--sage)"></i></div>
</div>
<ul class="vpx-list">
		<li class="vpx-line vpx-row" data-m="view" style="--fo:0;--fx:-8px;--mt:0.35s;--md:0.2s">
		<span style="color:var(--rose);display:inline-flex"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-alert-triangle " aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg></span>
		<span class="vpx-grow vpx-mono vpx-trunc">wp-content/uploads/2024/09/icon.php</span>
		<span class="vpx-tag" style="background:color-mix(in srgb, var(--rose) 14%, var(--ast-global-color-4));color:var(--rose)">Backdoor</span>
	</li>
		<li class="vpx-line vpx-row" data-m="view" style="--fo:0;--fx:-8px;--mt:0.35s;--md:0.45s">
		<span style="color:var(--lilac);display:inline-flex"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-file-diff " aria-hidden="true"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M9 10h6"/><path d="M12 13V7"/><path d="M9 17h6"/></svg></span>
		<span class="vpx-grow vpx-mono vpx-trunc">wp-includes/load.php</span>
		<span class="vpx-tag" style="background:color-mix(in srgb, var(--lilac) 14%, var(--ast-global-color-4));color:var(--lilac)">Modified core</span>
	</li>
		<li class="vpx-line vpx-row" data-m="view" style="--fo:0;--fx:-8px;--mt:0.35s;--md:0.7s">
		<span style="color:var(--rose);display:inline-flex"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-alert-triangle " aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg></span>
		<span class="vpx-grow vpx-mono vpx-trunc">wp_options: siteurl</span>
		<span class="vpx-tag" style="background:color-mix(in srgb, var(--rose) 14%, var(--ast-global-color-4));color:var(--rose)">Spam redirect</span>
	</li>
		<li class="vpx-line vpx-row" data-m="view" style="--fo:0;--fx:-8px;--mt:0.35s;--md:0.95s">
		<span style="color:var(--sage);display:inline-flex"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-circle2 " aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/></svg></span>
		<span class="vpx-grow vpx-mono vpx-trunc">wp-content/themes/</span>
		<span class="vpx-tag" style="background:color-mix(in srgb, var(--sage) 14%, var(--ast-global-color-4));color:var(--sage)">Clean</span>
	</li>
	</ul>
</div><div class="vpx-foot"><span class="vpx-foot-ic"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-alert " aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg></span><span>Found, explained in plain English, and cleaned with your approval.</span></div></div></div></div>
