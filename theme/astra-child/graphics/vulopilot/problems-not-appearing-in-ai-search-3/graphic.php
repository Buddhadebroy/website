<?php
/**
 * problems-not-appearing-in-ai-search-3 (vp-scope)
 * Used on: problems-not-appearing-in-ai-search
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div style="--radius-sm:4px" class="vp-scope vp-graphic-block wp-block-vulopilot-graphic">
	<div class="vp-scope vp-graphic vp-graphic-not-appearing-in-ai-search-3"><div class="card vpx"><div class="vpx-head"><div class="vpx-title"><span class="vpx-ic"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-code2 " aria-hidden="true"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg></span>The blocking rule</div><span class="vpx-path">robots.txt</span></div><div class="vpx-body"><div class="vpx-code">
	<div class="vpx-code-tabs"><span class="is-on">robots.txt</span></div>
		<div class="vpx-code-line is-plain" data-m="view" style="--fo:0;--fx:-6px;--mt:0.3s;--md:0s"><b>1</b><span>User-agent: *</span></div>
		<div class="vpx-code-line is-plain" data-m="view" style="--fo:0;--fx:-6px;--mt:0.3s;--md:0.08s"><b>2</b><span>Disallow: /wp-admin/</span></div>
		<div class="vpx-code-line is-plain" data-m="view" style="--fo:0;--fx:-6px;--mt:0.3s;--md:0.16s"><b>3</b><span></span></div>
		<div class="vpx-code-line is-del" data-m="view" style="--fo:0;--fx:-6px;--mt:0.3s;--md:1.04s"><b>4</b><span>User-agent: GPTBot</span></div>
		<div class="vpx-code-line is-del" data-m="view" style="--fo:0;--fx:-6px;--mt:0.3s;--md:1.12s"><b>5</b><span>Disallow: /</span></div>
		<div class="vpx-code-line is-add" data-m="view" style="--fo:0;--fx:-6px;--mt:0.3s;--md:1.2s"><b>6</b><span>User-agent: GPTBot</span></div>
		<div class="vpx-code-line is-add" data-m="view" style="--fo:0;--fx:-6px;--mt:0.3s;--md:1.28s"><b>7</b><span>Allow: /</span></div>
	</div>
<ul class="vpx-list">
		<li class="vpx-row" data-m="view" style="--fo:0;--fy:6px;--mt:0.4s;--md:1s"><span class="vpg-no"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x " aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></span><span class="vpx-muted">Added by a plugin in 2023, never reviewed</span></li>
		<li class="vpx-row" data-m="view" style="--fo:0;--fy:6px;--mt:0.4s;--md:1.12s"><span class="vpg-ok"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span><span class="vpx-muted">Fixed with one switch, logged and reversible</span></li>
	</ul>
</div></div></div></div>
