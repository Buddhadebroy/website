<?php
/**
 * problems-poor-core-web-vitals-3 (vp-scope)
 * Used on: problems-poor-core-web-vitals
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div style="--radius-sm:4px" class="vp-scope vp-graphic-block wp-block-vulopilot-graphic">
	<div class="vp-scope vp-graphic vp-graphic-poor-core-web-vitals-3"><div class="card vpx"><div class="vpx-head"><div class="vpx-title"><span class="vpx-ic"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bar-chart3 " aria-hidden="true"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg></span>Why INP is slow</div><span class="vpx-path">Main thread on a tap</span></div><div class="vpx-body"><div class="vpx-row" style="justify-content:space-between"><span class="vpx-cap">Task</span><span class="vpx-small vpx-muted">0 · 100 · 200 · 300 · 400 ms</span></div>
<div class="vpx-wf">
		<span class="vpx-row" style="gap:6px"><span class="vpx-mono vpx-trunc" style="font-size:11px">Tap on &quot;Book now&quot;</span><span class="vpx-muted" style="font-size:10px;margin-left:auto;flex:none"></span></span>
	<span class="vpx-wf-track"><i data-m="view" data-m-w="6%" style="width:0;--mt:0.6s;--me:ease-out;--md:0.1s;left:0%;background:var(--sage)"></i></span>
		<span class="vpx-row" style="gap:6px"><i class="vpx-dot" style="background:var(--rose)"></i><span class="vpx-mono vpx-trunc" style="font-size:11px">page-builder.js</span><span class="vpx-muted" style="font-size:10px;margin-left:auto;flex:none">190ms</span></span>
	<span class="vpx-wf-track"><i data-m="view" data-m-w="48%" style="width:0;--mt:0.6s;--me:ease-out;--md:0.172s;left:6%;background:var(--rose)"></i></span>
		<span class="vpx-row" style="gap:6px"><i class="vpx-dot" style="background:var(--rose)"></i><span class="vpx-mono vpx-trunc" style="font-size:11px">chat-widget.js</span><span class="vpx-muted" style="font-size:10px;margin-left:auto;flex:none">110ms</span></span>
	<span class="vpx-wf-track"><i data-m="view" data-m-w="28%" style="width:0;--mt:0.6s;--me:ease-out;--md:0.748s;left:54%;background:var(--rose)"></i></span>
		<span class="vpx-row" style="gap:6px"><i class="vpx-dot" style="background:var(--lilac)"></i><span class="vpx-mono vpx-trunc" style="font-size:11px">analytics</span><span class="vpx-muted" style="font-size:10px;margin-left:auto;flex:none">40ms</span></span>
	<span class="vpx-wf-track"><i data-m="view" data-m-w="10%" style="width:0;--mt:0.6s;--me:ease-out;--md:1.084s;left:82%;background:var(--lilac)"></i></span>
		<span class="vpx-row" style="gap:6px"><span class="vpx-mono vpx-trunc" style="font-size:11px">Next paint</span><span class="vpx-muted" style="font-size:10px;margin-left:auto;flex:none"></span></span>
	<span class="vpx-wf-track"><i data-m="view" data-m-w="6%" style="width:0;--mt:0.6s;--me:ease-out;--md:1.204s;left:92%;background:var(--sage)"></i></span>
	</div>
<div class="vpx-grid3">
	<div class="vpx-soft"><div class="vpx-cap">INP</div><div class="vpx-num" style="font-size:18px;margin-top:4px;color:var(--rose)">380 ms</div></div><div class="vpx-soft"><div class="vpx-cap">Target</div><div class="vpx-num" style="font-size:18px;margin-top:4px;color:var(--sage)">&lt; 200 ms</div></div><div class="vpx-soft"><div class="vpx-cap">Main cause</div><div class="vpx-num" style="font-size:18px;margin-top:4px;color:var(--rose)">Builder JS</div></div></div>
</div></div></div></div>
