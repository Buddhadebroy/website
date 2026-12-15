<?php
/**
 * problems-not-showing-on-google-1 (vp-scope)
 * Used on: problems-not-showing-on-google
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div style="--radius-sm:4px" class="vp-scope vp-graphic-block wp-block-vulopilot-graphic">
	<div class="vp-scope vp-graphic vp-graphic-not-showing-on-google-1"><div class="card vpx vpx-hero"><div class="vpx-head"><div class="vpx-title"><span class="vpx-ic"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-code2 " aria-hidden="true"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg></span>Why Google skips you</div><span class="vpx-path">Settings → Reading</span></div><div class="vpx-body"><div class="vpx-code">
	<div class="vpx-code-tabs"><span class="is-on">&lt;head&gt;</span><span class>robots.txt</span></div>
		<div class="vpx-code-line is-com" data-m="view" style="--fo:0;--fx:-6px;--mt:0.3s;--md:0s"><b>1</b><span>&lt;!&#8211; every page &#8211;&gt;</span></div>
		<div class="vpx-code-line is-bad" data-m="view" style="--fo:0;--fx:-6px;--mt:0.3s;--md:0.08s"><b>2</b><span>&lt;meta name=&quot;robots&quot; content=&quot;noindex, nofollow&quot;&gt;</span></div>
		<div class="vpx-code-line is-plain" data-m="view" style="--fo:0;--fx:-6px;--mt:0.3s;--md:0.16s"><b>3</b><span>&lt;title&gt;Bristol Flow Plumbing&lt;/title&gt;</span></div>
		<div class="vpx-code-line is-plain" data-m="view" style="--fo:0;--fx:-6px;--mt:0.3s;--md:0.24s"><b>4</b><span></span></div>
		<div class="vpx-code-line is-com" data-m="view" style="--fo:0;--fx:-6px;--mt:0.3s;--md:0.32s"><b>5</b><span># &quot;Discourage search engines&quot; is ticked</span></div>
		<div class="vpx-code-line is-add" data-m="view" style="--fo:0;--fx:-6px;--mt:0.3s;--md:1.2s"><b>6</b><span>&lt;meta name=&quot;robots&quot; content=&quot;index, follow&quot;&gt;</span></div>
	</div>
<ul class="vpx-list">
		<li class="vpx-row" data-m="view" style="--fo:0;--fy:6px;--mt:0.4s;--md:1s"><span class="vpg-no"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x " aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></span><span class="vpx-muted">&quot;Discourage search engines&quot; was left on after launch</span></li>
		<li class="vpx-row" data-m="view" style="--fo:0;--fy:6px;--mt:0.4s;--md:1.12s"><span class="vpg-ok"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span><span class="vpx-muted">Turned off and every page re-submitted</span></li>
	</ul>
</div><div class="vpx-foot"><span class="vpx-foot-ic"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search-x " aria-hidden="true"><path d="m13.5 8.5-5 5"/><path d="m8.5 8.5 5 5"/><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></span><span>One tick box can hide a whole site. VuloPilot checks it on every scan.</span></div></div></div></div>
