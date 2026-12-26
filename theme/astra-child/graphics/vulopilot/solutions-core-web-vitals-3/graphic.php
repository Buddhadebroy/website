<?php
/**
 * solutions-core-web-vitals-3 (vp-scope)
 * Used on: solutions-core-web-vitals
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div style="--radius-sm:4px" class="vp-scope vp-graphic-block wp-block-vulopilot-graphic">
	<div class="vp-scope vp-graphic vp-graphic-core-web-vitals-3"><div class="card vpx"><div class="vpx-head"><div class="vpx-title"><span class="vpx-ic"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-code2 " aria-hidden="true"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg></span>The fix for LCP</div><span class="vpx-path">header.php</span></div><div class="vpx-body"><div class="vpx-code">
	<div class="vpx-code-tabs"><span class="is-on">header.php</span></div>
		<div class="vpx-code-line is-com" data-m="view" style="--fo:0;--fx:-6px;--mt:0.3s;--md:0s"><b>1</b><span>&lt;!&#8211; hero image &#8211;&gt;</span></div>
		<div class="vpx-code-line is-del" data-m="view" style="--fo:0;--fx:-6px;--mt:0.3s;--md:0.88s"><b>2</b><span>&lt;img src=&quot;hero.jpg&quot; loading=&quot;lazy&quot;&gt;</span></div>
		<div class="vpx-code-line is-add" data-m="view" style="--fo:0;--fx:-6px;--mt:0.3s;--md:0.96s"><b>3</b><span>&lt;link rel=&quot;preload&quot; as=&quot;image&quot; href=&quot;hero.webp&quot;&gt;</span></div>
		<div class="vpx-code-line is-add" data-m="view" style="--fo:0;--fx:-6px;--mt:0.3s;--md:1.04s"><b>4</b><span>&lt;img src=&quot;hero.webp&quot; fetchpriority=&quot;high&quot; width=&quot;1200&quot; height=&quot;640&quot;&gt;</span></div>
	</div>
<ul class="vpx-list">
		<li class="vpx-row" data-m="view" style="--fo:0;--fy:6px;--mt:0.4s;--md:1s"><span class="vpg-ok"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span><span class="vpx-muted">The hero image no longer waits to be lazy-loaded</span></li>
		<li class="vpx-row" data-m="view" style="--fo:0;--fy:6px;--mt:0.4s;--md:1.12s"><span class="vpg-ok"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span><span class="vpx-muted">Width and height stop the layout jumping (CLS)</span></li>
	</ul>
</div></div></div></div>
