<?php
/**
 * solutions-website-performance-1 (vp-scope)
 * Used on: solutions-website-performance
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div style="--radius-sm:4px" class="vp-scope vp-graphic-block wp-block-vulopilot-graphic">
	<div class="vp-scope vp-graphic vp-graphic-website-performance-1"><div class="card vpx vpx-hero" data-vpg="loop" data-every="10000"><div class="vpx-head"><div class="vpx-title"><span class="vpx-ic"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-zap " aria-hidden="true"><path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"/></svg></span>Speed score</div><span class="vpx-path">Performance → Overview</span></div><div class="vpx-body"><div data-fx="swap" data-after="1.4" style="text-align:center">
	<div class="vpx-gauge" style="max-width:240px">
		<svg viewBox="0 0 120 68" aria-hidden="true"><path d="M10,62 A50,50 0 0 1 110,62" fill="none" stroke="var(--line)" stroke-width="9" stroke-linecap="round"/>
			<path data-when="before" d="M10,62 A50,50 0 0 1 110,62" fill="none" stroke="var(--rose)" stroke-width="9" stroke-linecap="round" pathLength="100" stroke-dasharray="38 100" data-m="view" data-m-path="1" style="--mt:0.9s;--me:ease-out"/>
			<path data-when="after" hidden="" d="M10,62 A50,50 0 0 1 110,62" fill="none" stroke="var(--sage)" stroke-width="9" stroke-linecap="round" pathLength="100" stroke-dasharray="91 100" data-m="view" data-m-path="1" style="--mt:1.1s;--me:ease-out"/></svg>
		<div class="vpx-gauge-v" style="font-size:34px"><span data-when="before">38</span><span data-when="after" hidden data-m="view" data-m-n="91" style="--mt:1s">91</span></div>
	</div>
	<div class="vpx-small" style="margin-top:8px"><span data-when="before" style="color:var(--rose);font-weight:600">Today</span><span data-when="after" hidden style="color:var(--sage);font-weight:600">After 3 fixes</span> · Mobile</div>
</div>
<div class="vpx-grid2">
		<div class="vpx-line"><div class="vpx-small vpx-muted">Load time</div><div class="vpx-row" style="margin-top:3px;gap:6px"><span class="vpx-muted" style="text-decoration:line-through">5.2 s</span><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right " aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg><b style="color:var(--sage)">1.6 s</b></div></div>
		<div class="vpx-line"><div class="vpx-small vpx-muted">Page weight</div><div class="vpx-row" style="margin-top:3px;gap:6px"><span class="vpx-muted" style="text-decoration:line-through">6.8 MB</span><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right " aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg><b style="color:var(--sage)">1.1 MB</b></div></div>
		<div class="vpx-line"><div class="vpx-small vpx-muted">Requests</div><div class="vpx-row" style="margin-top:3px;gap:6px"><span class="vpx-muted" style="text-decoration:line-through">148</span><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right " aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg><b style="color:var(--sage)">61</b></div></div>
		<div class="vpx-line"><div class="vpx-small vpx-muted">Server response</div><div class="vpx-row" style="margin-top:3px;gap:6px"><span class="vpx-muted" style="text-decoration:line-through">1.4 s</span><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right " aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg><b style="color:var(--sage)">0.3 s</b></div></div>
	</div>
</div><div class="vpx-foot"><span class="vpx-foot-ic"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-zap " aria-hidden="true"><path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"/></svg></span><span>Fixes are ranked by how many seconds each one saves.</span></div></div></div></div>
