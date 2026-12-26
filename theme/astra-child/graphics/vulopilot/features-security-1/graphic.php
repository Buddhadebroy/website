<?php
/**
 * features-security-1 (vp-scope)
 * Used on: features-security
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div style="--radius-sm:4px" class="vp-scope vp-graphic-block wp-block-vulopilot-graphic">
	<div class="vp-scope vp-graphic vp-graphic-security-score-demo"><div class="card overflow-hidden" data-vpg="loop" data-every="10000">
	<div class="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-3.5">
		<div class="flex items-center gap-2.5 text-sm font-semibold"><span class="grid h-7 w-7 place-items-center rounded-sm bg-sage-soft text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-check " aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg></span>Security scan</div>
		<span class="font-mono text-[11px] text-muted">sweetlayers.example</span>
	</div>
	<div class="p-5">
		<div class="flex items-end justify-between gap-3">
			<span class="text-[11px] font-semibold uppercase tracking-widest text-muted">Security score</span>
			<span class="text-3xl font-semibold tabular-nums"><span data-fx="swap" data-after="2.85"><span data-when="before" data-m="view" data-m-n="48" style="--mt:0.9s">48</span><span data-when="after" hidden data-m="view" data-m-n="84" style="--mt:1s">84</span></span><span class="text-sm text-muted"> / 100</span></span>
		</div>
		<div class="vpg-meter mt-3">
			<div class="vpg-meter-fill" data-m="view" data-m-w="48%" style="width:0;--mt:0.9s;--me:ease-out;background:var(--rose)"></div>
			<div class="vpg-meter-fill" data-m="view" data-m-w="84%" style="width:0;--mt:1s;--me:ease-out;--md:2.85s;background:var(--sage)"></div>
		</div>
		<ul class="mt-5 space-y-2">
							<li class="vpg-finding flex items-center gap-3 rounded-sm border border-line bg-surface px-3.5 py-2.5" data-m="view" style="--fo:0;--fy:10px;--mt:0.4s;--md:0.15s">
					<span class="vpg-sev shrink-0 rounded-sm px-2 py-0.5 text-[11px] font-semibold" style="background:var(--rose);color:var(--ast-global-color-4)">Critical</span>
					<span class="min-w-0 flex-1">
						<span class="block text-sm font-semibold leading-snug">Login has no limit on password guesses</span>
						<span class="block truncate text-xs text-muted">Bots can try thousands of passwords a night.</span>
					</span>
											<span class="shrink-0" data-fx="swap" data-after="0.9">
							<span data-when="before" class="inline-block rounded-sm border border-line px-2.5 py-1 text-[11px] font-semibold">Fix</span>
							<span data-when="after" hidden class="inline-flex items-center gap-1 rounded-sm bg-sage-soft px-2.5 py-1 text-[11px] font-semibold text-sage" data-m="view" style="--fo:0;--fs:0.6;--me:var(--vp-spring2);--mt:.6s"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>Fixed</span>
						</span>
									</li>
							<li class="vpg-finding flex items-center gap-3 rounded-sm border border-line bg-surface px-3.5 py-2.5" data-m="view" style="--fo:0;--fy:10px;--mt:0.4s;--md:0.25s">
					<span class="vpg-sev shrink-0 rounded-sm px-2 py-0.5 text-[11px] font-semibold" style="background:color-mix(in srgb, var(--rose) 12%, var(--ast-global-color-4));color:var(--rose)">High</span>
					<span class="min-w-0 flex-1">
						<span class="block text-sm font-semibold leading-snug">Old backup file anyone can download</span>
						<span class="block truncate text-xs text-muted">/backup-2024.zip is public.</span>
					</span>
											<span class="shrink-0" data-fx="swap" data-after="1.45">
							<span data-when="before" class="inline-block rounded-sm border border-line px-2.5 py-1 text-[11px] font-semibold">Fix</span>
							<span data-when="after" hidden class="inline-flex items-center gap-1 rounded-sm bg-sage-soft px-2.5 py-1 text-[11px] font-semibold text-sage" data-m="view" style="--fo:0;--fs:0.6;--me:var(--vp-spring2);--mt:.6s"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>Fixed</span>
						</span>
									</li>
							<li class="vpg-finding flex items-center gap-3 rounded-sm border border-line bg-surface px-3.5 py-2.5" data-m="view" style="--fo:0;--fy:10px;--mt:0.4s;--md:0.35s">
					<span class="vpg-sev shrink-0 rounded-sm px-2 py-0.5 text-[11px] font-semibold" style="background:color-mix(in srgb, var(--rose) 12%, var(--ast-global-color-4));color:var(--rose)">High</span>
					<span class="min-w-0 flex-1">
						<span class="block text-sm font-semibold leading-snug">Plugin with a known vulnerability</span>
						<span class="block truncate text-xs text-muted">Slider Plugin 6.6.12, fixed in 6.6.20.</span>
					</span>
											<span class="shrink-0" data-fx="swap" data-after="2">
							<span data-when="before" class="inline-block rounded-sm border border-line px-2.5 py-1 text-[11px] font-semibold">Fix</span>
							<span data-when="after" hidden class="inline-flex items-center gap-1 rounded-sm bg-sage-soft px-2.5 py-1 text-[11px] font-semibold text-sage" data-m="view" style="--fo:0;--fs:0.6;--me:var(--vp-spring2);--mt:.6s"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>Fixed</span>
						</span>
									</li>
							<li class="vpg-finding flex items-center gap-3 rounded-sm border border-line bg-surface px-3.5 py-2.5" data-m="view" style="--fo:0;--fy:10px;--mt:0.4s;--md:0.45s">
					<span class="vpg-sev shrink-0 rounded-sm px-2 py-0.5 text-[11px] font-semibold" style="background:color-mix(in srgb, var(--flare) 16%, var(--ast-global-color-4));color:var(--flare)">Medium</span>
					<span class="min-w-0 flex-1">
						<span class="block text-sm font-semibold leading-snug">Author usernames are public</span>
						<span class="block truncate text-xs text-muted">/?author=1 shows “admin”.</span>
					</span>
											<span class="shrink-0 rounded-sm border border-line px-2.5 py-1 text-[11px] font-semibold">Fix</span>
									</li>
							<li class="vpg-finding flex items-center gap-3 rounded-sm border border-line bg-surface px-3.5 py-2.5" data-m="view" style="--fo:0;--fy:10px;--mt:0.4s;--md:0.55s">
					<span class="vpg-sev shrink-0 rounded-sm px-2 py-0.5 text-[11px] font-semibold" style="background:var(--sage-soft);color:var(--sage)">Low</span>
					<span class="min-w-0 flex-1">
						<span class="block text-sm font-semibold leading-snug">Security headers missing</span>
						<span class="block truncate text-xs text-muted">Add them in one click.</span>
					</span>
											<span class="shrink-0 rounded-sm border border-line px-2.5 py-1 text-[11px] font-semibold">Fix</span>
									</li>
					</ul>
		<p class="mt-4 text-xs text-muted">Most serious first, so your first fix is the one that matters.</p>
	</div>
</div>
</div></div>
