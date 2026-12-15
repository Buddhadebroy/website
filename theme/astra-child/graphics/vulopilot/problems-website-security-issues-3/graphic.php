<?php
/**
 * problems-website-security-issues-3 (vp-scope)
 * Used on: problems-website-security-issues
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div style="--radius-sm:4px" class="vp-scope vp-graphic-block wp-block-vulopilot-graphic">
	<div class="vp-scope vp-graphic vp-graphic-website-security-issues-3"><div class="card vpx" data-vpg="loop" data-every="12000"><div class="vpx-head"><div class="vpx-title"><span class="vpx-ic"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield " aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg></span>Still trying</div><span class="vpx-path">After cleanup</span></div><div class="vpx-body"><div class="vpx-grid3">
	<div class="vpx-soft"><div class="vpx-cap">Attacks blocked</div><div class="vpx-num" style="font-size:20px;margin-top:4px;color:var(--sage)" data-m="view" data-m-n="928">928</div></div><div class="vpx-soft"><div class="vpx-cap">Backdoor hits</div><div class="vpx-num" style="font-size:20px;margin-top:4px;color:var(--rose)" data-m="view" data-m-n="211">211</div></div><div class="vpx-soft"><div class="vpx-cap">Got in</div><div class="vpx-num" style="font-size:20px;margin-top:4px;color:var(--sage)" data-m="view" data-m-n="0">0</div></div></div>
<div class="vpx-row" style="justify-content:space-between"><span class="vpx-cap">Live log</span><span class="vpx-row vpx-small vpx-muted" style="gap:6px"><span class="vpg-live"></span>Watching</span></div>
<div class="vpx-log">
		<div class="vpx-log-row" data-m="view" style="--fo:0;--fy:-10px;--mt:0.4s;--me:var(--vp-spring2);--md:0.3s">
		<span class="vpx-mono vpx-small vpx-muted">11:20</span>
		<span class="vpx-trunc"><b>GET /wp-content/uploads/…/icon.php</b> <span class="vpx-muted">backdoor request</span></span>
		<span class="vpx-tag" style="background:color-mix(in srgb, var(--rose) 14%, var(--ast-global-color-4));color:var(--rose)">404</span>
	</div>
		<div class="vpx-log-row" data-m="view" style="--fo:0;--fy:-10px;--mt:0.4s;--me:var(--vp-spring2);--md:0.65s">
		<span class="vpx-mono vpx-small vpx-muted">11:22</span>
		<span class="vpx-trunc"><b>POST /xmlrpc.php</b> <span class="vpx-muted">password spray</span></span>
		<span class="vpx-tag" style="background:color-mix(in srgb, var(--rose) 14%, var(--ast-global-color-4));color:var(--rose)">Blocked</span>
	</div>
		<div class="vpx-log-row" data-m="view" style="--fo:0;--fy:-10px;--mt:0.4s;--me:var(--vp-spring2);--md:1s">
		<span class="vpx-mono vpx-small vpx-muted">11:31</span>
		<span class="vpx-trunc"><b>46.x.x.x</b> <span class="vpx-muted">File Manager exploit</span></span>
		<span class="vpx-tag" style="background:color-mix(in srgb, var(--rose) 14%, var(--ast-global-color-4));color:var(--rose)">Blocked</span>
	</div>
	</div>
</div></div></div></div>
