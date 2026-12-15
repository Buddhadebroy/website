<?php
/**
 * features-website-health-2 (vp-scope)
 * Used on: features-website-health
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div style="--radius-sm:4px" class="vp-scope vp-graphic-block wp-block-vulopilot-graphic">
	<div class="vp-scope vp-graphic vp-graphic-health-score-demo"><div class="card overflow-hidden" data-vpg="loop" data-every="11000">
	<div class="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-3.5">
		<div class="flex items-center gap-2.5 text-sm font-semibold"><span class="grid h-7 w-7 place-items-center rounded-sm bg-sage-soft text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heart-pulse " aria-hidden="true"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/><path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/></svg></span>Health Score</div>
		<span class="font-mono text-[11px] text-muted">Last 8 weeks</span>
	</div>
	<div class="vpg-health p-5">
		<div class="flex flex-col items-center justify-center gap-2 text-center">
			<div class="vp-ring relative" style="width:116px;height:116px"><svg width="116" height="116" class="-rotate-90" aria-hidden="true"><circle cx="58" cy="58" r="50" fill="none" stroke="var(--line)" stroke-width="8"/><circle class="vp-ring-arc" cx="58" cy="58" r="50" fill="none" stroke="var(--sage)" stroke-width="8" stroke-linecap="round" pathLength="100" stroke-dasharray="100" data-value="84" style="stroke-dashoffset:16"/></svg><div class="absolute inset-0 grid place-items-center text-center"><div><div class="font-display text-3xl leading-none"><span class="vp-ring-num" data-n="84">84</span></div></div></div></div>			<span class="text-xs text-muted">Today</span>
			<span class="vpg-chip is-good" data-m="view" style="--fo:0;--fy:6px;--mt:0.4s;--md:1.4s"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trending-up " aria-hidden="true"><path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/></svg>+22 since you started</span>
		</div>
		<div class="vpg-bars" aria-hidden="true">
							<span class="vpg-bar-col"><span class="vpg-bar" data-m="view" data-m-h="42%" style="height:0;--mt:0.7s;--me:ease-out;--md:0.1s;background:var(--sage-soft)"></span></span>
							<span class="vpg-bar-col"><span class="vpg-bar" data-m="view" data-m-h="45%" style="height:0;--mt:0.7s;--me:ease-out;--md:0.19s;background:var(--sage-soft)"></span></span>
							<span class="vpg-bar-col"><span class="vpg-bar" data-m="view" data-m-h="44%" style="height:0;--mt:0.7s;--me:ease-out;--md:0.28s;background:var(--sage-soft)"></span></span>
							<span class="vpg-bar-col"><span class="vpg-bar" data-m="view" data-m-h="54%" style="height:0;--mt:0.7s;--me:ease-out;--md:0.37s;background:var(--sage-soft)"></span></span>
							<span class="vpg-bar-col"><span class="vpg-bar" data-m="view" data-m-h="61%" style="height:0;--mt:0.7s;--me:ease-out;--md:0.46s;background:var(--sage-soft)"></span></span>
							<span class="vpg-bar-col"><span class="vpg-bar" data-m="view" data-m-h="59%" style="height:0;--mt:0.7s;--me:ease-out;--md:0.55s;background:var(--sage-soft)"></span></span>
							<span class="vpg-bar-col"><span class="vpg-bar" data-m="view" data-m-h="70%" style="height:0;--mt:0.7s;--me:ease-out;--md:0.64s;background:var(--sage-soft)"></span></span>
							<span class="vpg-bar-col"><span class="vpg-bar" data-m="view" data-m-h="76%" style="height:0;--mt:0.7s;--me:ease-out;--md:0.73s;background:var(--sage)"></span></span>
					</div>
	</div>
	<div class="border-t border-line px-5 py-4">
		<div class="text-[11px] font-semibold uppercase tracking-widest text-muted">By area</div>
		<ul class="vpg-areas mt-3">
							<li class="flex items-center gap-2.5 rounded-sm border border-line bg-surface px-3 py-2" data-m="view" style="--fo:0;--fy:8px;--mt:0.4s;--md:0.6s">
					<span class="grid h-7 w-7 shrink-0 place-items-center rounded-sm" style="background:color-mix(in srgb, var(--flare) 14%, var(--ast-global-color-4));color:var(--flare)"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-refresh-cw " aria-hidden="true"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg></span>
					<span class="min-w-0 flex-1 truncate text-sm font-semibold">Updates</span>
					<span class="text-sm font-semibold tabular-nums" style="color:var(--flare)">72</span>
				</li>
							<li class="flex items-center gap-2.5 rounded-sm border border-line bg-surface px-3 py-2" data-m="view" style="--fo:0;--fy:8px;--mt:0.4s;--md:0.68s">
					<span class="grid h-7 w-7 shrink-0 place-items-center rounded-sm" style="background:color-mix(in srgb, var(--sage) 14%, var(--ast-global-color-4));color:var(--sage)"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-database " aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg></span>
					<span class="min-w-0 flex-1 truncate text-sm font-semibold">Database</span>
					<span class="text-sm font-semibold tabular-nums" style="color:var(--sage)">96</span>
				</li>
							<li class="flex items-center gap-2.5 rounded-sm border border-line bg-surface px-3 py-2" data-m="view" style="--fo:0;--fy:8px;--mt:0.4s;--md:0.76s">
					<span class="grid h-7 w-7 shrink-0 place-items-center rounded-sm" style="background:color-mix(in srgb, var(--sage) 14%, var(--ast-global-color-4));color:var(--sage)"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock " aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg></span>
					<span class="min-w-0 flex-1 truncate text-sm font-semibold">Scheduled tasks</span>
					<span class="text-sm font-semibold tabular-nums" style="color:var(--sage)">81</span>
				</li>
							<li class="flex items-center gap-2.5 rounded-sm border border-line bg-surface px-3 py-2" data-m="view" style="--fo:0;--fy:8px;--mt:0.4s;--md:0.84s">
					<span class="grid h-7 w-7 shrink-0 place-items-center rounded-sm" style="background:color-mix(in srgb, var(--sage) 14%, var(--ast-global-color-4));color:var(--sage)"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-server " aria-hidden="true"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg></span>
					<span class="min-w-0 flex-1 truncate text-sm font-semibold">Server setup</span>
					<span class="text-sm font-semibold tabular-nums" style="color:var(--sage)">94</span>
				</li>
							<li class="flex items-center gap-2.5 rounded-sm border border-line bg-surface px-3 py-2" data-m="view" style="--fo:0;--fy:8px;--mt:0.4s;--md:0.92s">
					<span class="grid h-7 w-7 shrink-0 place-items-center rounded-sm" style="background:color-mix(in srgb, var(--sage) 14%, var(--ast-global-color-4));color:var(--sage)"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-archive " aria-hidden="true"><rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/></svg></span>
					<span class="min-w-0 flex-1 truncate text-sm font-semibold">Backups</span>
					<span class="text-sm font-semibold tabular-nums" style="color:var(--sage)">100</span>
				</li>
							<li class="flex items-center gap-2.5 rounded-sm border border-line bg-surface px-3 py-2" data-m="view" style="--fo:0;--fy:8px;--mt:0.4s;--md:1s">
					<span class="grid h-7 w-7 shrink-0 place-items-center rounded-sm" style="background:color-mix(in srgb, var(--flare) 14%, var(--ast-global-color-4));color:var(--flare)"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-accessibility " aria-hidden="true"><circle cx="16" cy="4" r="1"/><path d="m18 19 1-7-6 1"/><path d="m5 8 3-3 5.5 3-2.36 3.5"/><path d="M4.24 14.5a5 5 0 0 0 6.88 6"/><path d="M13.76 17.5a5 5 0 0 0-6.88-6"/></svg></span>
					<span class="min-w-0 flex-1 truncate text-sm font-semibold">Accessibility</span>
					<span class="text-sm font-semibold tabular-nums" style="color:var(--flare)">78</span>
				</li>
					</ul>
	</div>
</div>
</div></div>
