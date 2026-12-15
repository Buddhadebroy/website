<?php
/**
 * problems-website-too-slow-4 (vp-scope)
 * Used on: problems-website-too-slow
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div style="--radius-sm:4px" class="vp-scope vp-graphic-block wp-block-vulopilot-graphic">
	<div class="vp-scope vp-graphic vp-graphic-website-too-slow-4"><div class="card vpx"><div class="vpx-head"><div class="vpx-title"><span class="vpx-ic"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bar-chart3 " aria-hidden="true"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg></span>Slow server response</div><span class="vpx-path">Before cache</span></div><div class="vpx-body"><div class="vpx-row" style="justify-content:space-between"><span class="vpx-cap">Step</span><span class="vpx-small vpx-muted">0 · 0.5s · 1s · 1.5s · 2s</span></div>
<div class="vpx-wf">
		<span class="vpx-row" style="gap:6px"><span class="vpx-mono vpx-trunc" style="font-size:11px">DNS + connect</span><span class="vpx-muted" style="font-size:10px;margin-left:auto;flex:none">0.1s</span></span>
	<span class="vpx-wf-track"><i data-m="view" data-m-w="6%" style="width:0;--mt:0.6s;--me:ease-out;--md:0.1s;left:0%;background:var(--sage)"></i></span>
		<span class="vpx-row" style="gap:6px"><i class="vpx-dot" style="background:var(--rose)"></i><span class="vpx-mono vpx-trunc" style="font-size:11px">PHP + 214 queries</span><span class="vpx-muted" style="font-size:10px;margin-left:auto;flex:none">1.6s</span></span>
	<span class="vpx-wf-track"><i data-m="view" data-m-w="78%" style="width:0;--mt:0.6s;--me:ease-out;--md:0.172s;left:6%;background:var(--rose)"></i></span>
		<span class="vpx-row" style="gap:6px"><i class="vpx-dot" style="background:var(--lilac)"></i><span class="vpx-mono vpx-trunc" style="font-size:11px">First byte</span><span class="vpx-muted" style="font-size:10px;margin-left:auto;flex:none"></span></span>
	<span class="vpx-wf-track"><i data-m="view" data-m-w="4%" style="width:0;--mt:0.6s;--me:ease-out;--md:1.108s;left:84%;background:var(--lilac)"></i></span>
		<span class="vpx-row" style="gap:6px"><span class="vpx-mono vpx-trunc" style="font-size:11px">HTML download</span><span class="vpx-muted" style="font-size:10px;margin-left:auto;flex:none">0.2s</span></span>
	<span class="vpx-wf-track"><i data-m="view" data-m-w="10%" style="width:0;--mt:0.6s;--me:ease-out;--md:1.156s;left:88%;background:var(--sage)"></i></span>
	</div>
<div class="vpx-grid3">
	<div class="vpx-soft"><div class="vpx-cap">TTFB</div><div class="vpx-num" style="font-size:18px;margin-top:4px;color:var(--rose)">2.2 s</div></div><div class="vpx-soft"><div class="vpx-cap">With page cache</div><div class="vpx-num" style="font-size:18px;margin-top:4px;color:var(--sage)">0.3 s</div></div><div class="vpx-soft"><div class="vpx-cap">Queries</div><div class="vpx-num" style="font-size:18px;margin-top:4px;color:var(--rose)">214</div></div></div>
</div></div></div></div>
