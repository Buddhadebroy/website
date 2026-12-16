<?php
/**
 * problems-poor-core-web-vitals-4 (vp-scope)
 * Used on: problems-poor-core-web-vitals
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div style="--radius-sm:4px" class="vp-scope vp-graphic-block wp-block-vulopilot-graphic">
	<div class="vp-scope vp-graphic vp-graphic-poor-core-web-vitals-4"><div class="card vpx"><div class="vpx-head"><div class="vpx-title"><span class="vpx-ic"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-code2 " aria-hidden="true"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg></span>The layout shift</div><span class="vpx-path">Cookie banner</span></div><div class="vpx-body"><div class="vpx-code">
	<div class="vpx-code-tabs"><span class="is-on">style.css</span></div>
		<div class="vpx-code-line is-com" data-m="view" style="--fo:0;--fx:-6px;--mt:0.3s;--md:0s"><b>1</b><span>/* banner pushes the page down after load */</span></div>
		<div class="vpx-code-line is-del" data-m="view" style="--fo:0;--fx:-6px;--mt:0.3s;--md:0.88s"><b>2</b><span>.cookie-bar { position: relative; }</span></div>
		<div class="vpx-code-line is-add" data-m="view" style="--fo:0;--fx:-6px;--mt:0.3s;--md:0.96s"><b>3</b><span>.cookie-bar { position: fixed; bottom: 0; }</span></div>
		<div class="vpx-code-line is-add" data-m="view" style="--fo:0;--fx:-6px;--mt:0.3s;--md:1.04s"><b>4</b><span>img { aspect-ratio: attr(width) / attr(height); }</span></div>
	</div>
<ul class="vpx-list">
		<li class="vpx-row" data-m="view" style="--fo:0;--fy:6px;--mt:0.4s;--md:1s"><span class="vpg-ok"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span><span class="vpx-muted">CLS 0.22 → 0.03</span></li>
	</ul>
</div></div></div></div>
