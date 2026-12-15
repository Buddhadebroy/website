<?php
/**
 * features-automation-4 (vp-scope)
 * Used on: features-automation
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div style="--radius-sm:4px" class="vp-scope vp-graphic-block wp-block-vulopilot-graphic">
	<div class="vp-scope vp-graphic vp-graphic-workflow-demo"><div class="card overflow-hidden" data-vpg="loop" data-every="11000">
	<div class="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-3.5">
		<div class="flex items-center gap-2.5 text-sm font-semibold"><span class="grid h-7 w-7 place-items-center rounded-sm bg-sage-soft text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-workflow " aria-hidden="true"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/></svg></span>Workflow builder <span class="font-normal text-muted">· Weekly SEO guard</span></div>
		<span class="vpg-chip is-bad"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sparkles " aria-hidden="true"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/></svg>Paid plans</span>
	</div>
	<div class="p-5">
		<ol class="vpg-flow">
							<li class="vpg-flow-step" data-m="view" style="--fo:0;--fx:-12px;--mt:0.45s;--me:var(--vp-spring2);--md:0.15s">
					<span class="vpg-flow-kind" style="background:color-mix(in srgb, var(--sage) 14%, var(--ast-global-color-4));color:var(--sage)">When</span>
					<span class="flex min-w-0 flex-1 items-center gap-3 rounded-sm border border-line bg-surface px-3.5 py-2.5">
						<span class="grid h-8 w-8 shrink-0 place-items-center rounded-sm" style="background:color-mix(in srgb, var(--sage) 14%, var(--ast-global-color-4));color:var(--sage)"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar-clock " aria-hidden="true"><path d="M16 14v2.2l1.6 1"/><path d="M16 2v3"/><path d="M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338"/><path d="M3 9h5.859"/><path d="M8 2v3"/><circle cx="16" cy="16" r="6"/></svg></span>
						<span class="min-w-0">
							<span class="block text-sm font-semibold leading-snug">Every Monday, 03:00</span>
							<span class="block text-xs text-muted">Scheduled trigger</span>
						</span>
					</span>
				</li>
							<li class="vpg-flow-step" data-m="view" style="--fo:0;--fx:-12px;--mt:0.45s;--me:var(--vp-spring2);--md:0.55s">
					<span class="vpg-flow-kind" style="background:color-mix(in srgb, var(--lilac) 14%, var(--ast-global-color-4));color:var(--lilac)">If</span>
					<span class="flex min-w-0 flex-1 items-center gap-3 rounded-sm border border-line bg-surface px-3.5 py-2.5">
						<span class="grid h-8 w-8 shrink-0 place-items-center rounded-sm" style="background:color-mix(in srgb, var(--lilac) 14%, var(--ast-global-color-4));color:var(--lilac)"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-filter " aria-hidden="true"><path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"/></svg></span>
						<span class="min-w-0">
							<span class="block text-sm font-semibold leading-snug">SEO score drops by 5 or more</span>
							<span class="block text-xs text-muted">Condition</span>
						</span>
					</span>
				</li>
							<li class="vpg-flow-step" data-m="view" style="--fo:0;--fx:-12px;--mt:0.45s;--me:var(--vp-spring2);--md:0.95s">
					<span class="vpg-flow-kind" style="background:color-mix(in srgb, var(--flare) 14%, var(--ast-global-color-4));color:var(--flare)">Then</span>
					<span class="flex min-w-0 flex-1 items-center gap-3 rounded-sm border border-line bg-surface px-3.5 py-2.5">
						<span class="grid h-8 w-8 shrink-0 place-items-center rounded-sm" style="background:color-mix(in srgb, var(--flare) 14%, var(--ast-global-color-4));color:var(--flare)"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-wand-sparkles " aria-hidden="true"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M10 2v2"/><path d="M7 8H3"/><path d="M21 16h-4"/><path d="M11 3H9"/></svg></span>
						<span class="min-w-0">
							<span class="block text-sm font-semibold leading-snug">Draft AI fixes for the top 3 issues</span>
							<span class="block text-xs text-muted">Waits for your approval</span>
						</span>
					</span>
				</li>
							<li class="vpg-flow-step" data-m="view" style="--fo:0;--fx:-12px;--mt:0.45s;--me:var(--vp-spring2);--md:1.35s">
					<span class="vpg-flow-kind" style="background:color-mix(in srgb, var(--flare) 14%, var(--ast-global-color-4));color:var(--flare)">Then</span>
					<span class="flex min-w-0 flex-1 items-center gap-3 rounded-sm border border-line bg-surface px-3.5 py-2.5">
						<span class="grid h-8 w-8 shrink-0 place-items-center rounded-sm" style="background:color-mix(in srgb, var(--flare) 14%, var(--ast-global-color-4));color:var(--flare)"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail " aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
						<span class="min-w-0">
							<span class="block text-sm font-semibold leading-snug">Email a custom PDF report</span>
							<span class="block text-xs text-muted">To you and your client</span>
						</span>
					</span>
				</li>
					</ol>
	</div>
	<div class="border-t border-line bg-bg px-5 py-4">
		<div class="text-[11px] font-semibold uppercase tracking-widest text-muted">Run log</div>
		<ul class="mt-3 space-y-1.5">
							<li class="flex items-center gap-3 text-sm" data-m="view" style="--fo:0;--fy:6px;--mt:0.35s;--md:1.9s">
					<span class="grid h-6 w-6 shrink-0 place-items-center rounded-full" style="background:color-mix(in srgb, var(--sage) 14%, var(--ast-global-color-4));color:var(--sage)"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>
					<span class="shrink-0 font-semibold">Run #128</span>
					<span class="min-w-0 flex-1 truncate text-xs text-muted">Score 86 → 86. Nothing to do.</span>
					<span class="shrink-0 font-mono text-[11px] text-muted">2m</span>
				</li>
							<li class="flex items-center gap-3 text-sm" data-m="view" style="--fo:0;--fy:6px;--mt:0.35s;--md:2.1s">
					<span class="grid h-6 w-6 shrink-0 place-items-center rounded-full" style="background:color-mix(in srgb, var(--flare) 14%, var(--ast-global-color-4));color:var(--flare)"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-rotate-ccw " aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg></span>
					<span class="shrink-0 font-semibold">Run #127</span>
					<span class="min-w-0 flex-1 truncate text-xs text-muted">Report timed out. Retried once, then sent.</span>
					<span class="shrink-0 font-mono text-[11px] text-muted">4m</span>
				</li>
							<li class="flex items-center gap-3 text-sm" data-m="view" style="--fo:0;--fy:6px;--mt:0.35s;--md:2.3s">
					<span class="grid h-6 w-6 shrink-0 place-items-center rounded-full" style="background:color-mix(in srgb, var(--sage) 14%, var(--ast-global-color-4));color:var(--sage)"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>
					<span class="shrink-0 font-semibold">Run #126</span>
					<span class="min-w-0 flex-1 truncate text-xs text-muted">3 fixes drafted, report sent.</span>
					<span class="shrink-0 font-mono text-[11px] text-muted">3m</span>
				</li>
					</ul>
	</div>
</div>
</div></div>
