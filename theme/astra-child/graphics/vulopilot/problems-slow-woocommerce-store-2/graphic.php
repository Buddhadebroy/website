<?php
/**
 * problems-slow-woocommerce-store-2 (vp-scope)
 * Used on: problems-slow-woocommerce-store
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div style="--radius-sm:4px" class="vp-scope vp-graphic-block wp-block-vulopilot-graphic">
	<div class="vp-scope vp-graphic vp-graphic-slow-woocommerce-store-2"><div class="card vpx"><div class="vpx-head"><div class="vpx-title"><span class="vpx-ic"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bar-chart3 " aria-hidden="true"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg></span>Why checkout is slow</div><span class="vpx-path">/checkout/</span></div><div class="vpx-body"><div class="vpx-row" style="justify-content:space-between"><span class="vpx-cap">Request</span><span class="vpx-small vpx-muted">0 · 2s · 4s · 6s · 8s</span></div>
<div class="vpx-wf">
		<span class="vpx-row" style="gap:6px"><i class="vpx-dot" style="background:var(--rose)"></i><span class="vpx-mono vpx-trunc" style="font-size:11px">/checkout/ (HTML)</span><span class="vpx-muted" style="font-size:10px;margin-left:auto;flex:none">2.9s</span></span>
	<span class="vpx-wf-track"><i data-m="view" data-m-w="36%" style="width:0;--mt:0.6s;--me:ease-out;--md:0.1s;left:0%;background:var(--rose)"></i></span>
		<span class="vpx-row" style="gap:6px"><i class="vpx-dot" style="background:var(--rose)"></i><span class="vpx-mono vpx-trunc" style="font-size:11px">wc-cart-fragments</span><span class="vpx-muted" style="font-size:10px;margin-left:auto;flex:none">1.1s</span></span>
	<span class="vpx-wf-track"><i data-m="view" data-m-w="14%" style="width:0;--mt:0.6s;--me:ease-out;--md:0.532s;left:36%;background:var(--rose)"></i></span>
		<span class="vpx-row" style="gap:6px"><i class="vpx-dot" style="background:var(--lilac)"></i><span class="vpx-mono vpx-trunc" style="font-size:11px">12 plugin scripts</span><span class="vpx-muted" style="font-size:10px;margin-left:auto;flex:none">780KB</span></span>
	<span class="vpx-wf-track"><i data-m="view" data-m-w="30%" style="width:0;--mt:0.6s;--me:ease-out;--md:0.556s;left:38%;background:var(--lilac)"></i></span>
		<span class="vpx-row" style="gap:6px"><span class="vpx-mono vpx-trunc" style="font-size:11px">payment.js</span><span class="vpx-muted" style="font-size:10px;margin-left:auto;flex:none">140KB</span></span>
	<span class="vpx-wf-track"><i data-m="view" data-m-w="10%" style="width:0;--mt:0.6s;--me:ease-out;--md:0.7s;left:50%;background:var(--sage)"></i></span>
		<span class="vpx-row" style="gap:6px"><i class="vpx-dot" style="background:var(--rose)"></i><span class="vpx-mono vpx-trunc" style="font-size:11px">upsell-popup.js</span><span class="vpx-muted" style="font-size:10px;margin-left:auto;flex:none">420KB</span></span>
	<span class="vpx-wf-track"><i data-m="view" data-m-w="24%" style="width:0;--mt:0.6s;--me:ease-out;--md:0.82s;left:60%;background:var(--rose)"></i></span>
	</div>
<div class="vpx-grid3">
	<div class="vpx-soft"><div class="vpx-cap">Uncached queries</div><div class="vpx-num" style="font-size:18px;margin-top:4px;color:var(--rose)">186</div></div><div class="vpx-soft"><div class="vpx-cap">Plugin scripts</div><div class="vpx-num" style="font-size:18px;margin-top:4px;color:var(--lilac)">12</div></div><div class="vpx-soft"><div class="vpx-cap">Server</div><div class="vpx-num" style="font-size:18px;margin-top:4px;color:var(--rose)">2.9 s</div></div></div>
</div></div></div></div>
