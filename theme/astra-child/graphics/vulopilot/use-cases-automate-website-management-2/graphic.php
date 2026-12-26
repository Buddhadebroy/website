<?php
/**
 * use-cases-automate-website-management-2 (vp-scope)
 * Used on: use-cases-automate-website-management
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div style="--radius-sm:4px" class="vp-scope vp-graphic-block wp-block-vulopilot-graphic">
	<div class="vp-scope vp-graphic vp-graphic-automate-website-management-2"><div class="card vpx"><div class="vpx-head"><div class="vpx-title"><span class="vpx-ic"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-workflow " aria-hidden="true"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/></svg></span>Safe update rule</div><span class="vpx-path">Automation</span></div><div class="vpx-body"><div class="vpx-flow">
			<div class="vpx-node" data-m="view" style="--fo:0;--fy:10px;--mt:0.45s;--me:var(--vp-spring2);--md:0s">
		<span class="vpx-ic" style="background:color-mix(in srgb, var(--sage) 14%, var(--ast-global-color-4));color:var(--sage);width:32px;height:32px"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-refresh-cw " aria-hidden="true"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg></span>
		<span class="vpx-grow"><span class="vpx-node-k" style="color:var(--sage)">When</span><span style="display:block;font-weight:600">A plugin update is available</span></span>
	</div>
		<span class="vpx-link"></span>	<div class="vpx-node" data-m="view" style="--fo:0;--fy:10px;--mt:0.45s;--me:var(--vp-spring2);--md:0.3s">
		<span class="vpx-ic" style="background:color-mix(in srgb, var(--flare) 14%, var(--ast-global-color-4));color:var(--flare);width:32px;height:32px"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-database " aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg></span>
		<span class="vpx-grow"><span class="vpx-node-k" style="color:var(--flare)">Then</span><span style="display:block;font-weight:600">Take a backup first</span></span>
	</div>
		<span class="vpx-link"></span>	<div class="vpx-node" data-m="view" style="--fo:0;--fy:10px;--mt:0.45s;--me:var(--vp-spring2);--md:0.6s">
		<span class="vpx-ic" style="background:color-mix(in srgb, var(--flare) 14%, var(--ast-global-color-4));color:var(--flare);width:32px;height:32px"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-wrench " aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"/></svg></span>
		<span class="vpx-grow"><span class="vpx-node-k" style="color:var(--flare)">Then</span><span style="display:block;font-weight:600">Apply the update</span></span>
	</div>
		<span class="vpx-link"></span>	<div class="vpx-node" data-m="view" style="--fo:0;--fy:10px;--mt:0.45s;--me:var(--vp-spring2);--md:0.9s">
		<span class="vpx-ic" style="background:color-mix(in srgb, var(--lilac) 14%, var(--ast-global-color-4));color:var(--lilac);width:32px;height:32px"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-alert-triangle " aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg></span>
		<span class="vpx-grow"><span class="vpx-node-k" style="color:var(--lilac)">If</span><span style="display:block;font-weight:600">The site breaks, roll back and email me</span></span>
	</div>
	</div>
<div class="vpx-row" style="gap:6px;flex-wrap:wrap"><span class="vpx-cap" style="margin-right:4px">Last runs</span><span class="vpx-tag" style="background:color-mix(in srgb, var(--sage) 14%, var(--ast-global-color-4));color:var(--sage)" data-m="view">WooCommerce ✓</span><span class="vpx-tag" style="background:color-mix(in srgb, var(--sage) 14%, var(--ast-global-color-4));color:var(--sage)" data-m="view">Yoast ✓</span><span class="vpx-tag" style="background:color-mix(in srgb, var(--lilac) 14%, var(--ast-global-color-4));color:var(--lilac)" data-m="view">Slider Pro rolled back</span></div>
</div></div></div></div>
