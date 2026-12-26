<?php
/**
 * features-ai-search-4 (vp-scope)
 * Used on: features-ai-search
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div style="--radius-sm:4px" class="vp-scope vp-graphic-block wp-block-vulopilot-graphic">
	<div class="vp-scope vp-graphic vp-graphic-aeo-demo"><div class="card overflow-hidden" data-vpg="loop" data-every="10000">
	<div class="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-3.5">
		<div class="flex items-center gap-2.5 text-sm font-semibold"><span class="grid h-7 w-7 place-items-center rounded-sm bg-lilac-soft text-lilac"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-circle-question " aria-hidden="true"><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg></span>AEO check</div>
		<span class="font-mono text-[11px] text-muted">/custom-cakes/</span>
	</div>
	<div class="p-5">
		<div class="ml-auto w-fit max-w-[85%] rounded-sm bg-ink px-4 py-2.5 text-sm text-bg" data-m="view" style="--fo:0;--fy:8px;--mt:0.4s">How far ahead should I order a custom cake?</div>

		<div class="mt-5 text-[11px] font-semibold uppercase tracking-widest text-muted">Answer readiness</div>
		<ul class="mt-2 space-y-1.5">
							<li class="flex items-center gap-2.5 text-sm" data-m="view" style="--fo:0;--fx:-8px;--mt:0.35s;--md:0.15s">
											<span class="vpg-ok"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span><span class="flex-1">Answers the question in the first two sentences</span>
									</li>
							<li class="flex items-center gap-2.5 text-sm" data-m="view" style="--fo:0;--fx:-8px;--mt:0.35s;--md:0.25s">
											<span class="vpg-ok"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span><span class="flex-1">The question is used as a heading</span>
									</li>
							<li class="flex items-center gap-2.5 text-sm" data-m="view" style="--fo:0;--fx:-8px;--mt:0.35s;--md:0.35s">
											<span class="flex flex-1 items-center gap-2.5" data-fx="swap" data-after="1.3">
							<span class="vpg-no" data-when="before"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x " aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></span>
							<span class="vpg-ok" data-when="after" hidden data-m="view" style="--fo:0;--fs:0.6;--mt:0.3s;--me:var(--vp-spring2)"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>
							<span class="flex-1">FAQ schema on the page</span>
							<span class="vpg-chip is-ink" data-when="before"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sparkles " aria-hidden="true"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/></svg>Add with AI</span>
							<span class="vpg-chip is-good" data-when="after" hidden>Added</span>
						</span>
									</li>
							<li class="flex items-center gap-2.5 text-sm" data-m="view" style="--fo:0;--fx:-8px;--mt:0.35s;--md:0.45s">
											<span class="vpg-ok"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span><span class="flex-1">Author and last-updated date shown</span>
									</li>
					</ul>

		<div class="mt-5 text-[11px] font-semibold uppercase tracking-widest text-muted">Engine test</div>
		<ul class="mt-2 divide-y divide-line rounded-sm border border-line">
							<li class="flex items-center gap-3 px-3.5 py-2.5 text-sm" data-fx="swap" data-after="2.4">
					<span class="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-bg text-muted"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bot " aria-hidden="true"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg></span>
					<span class="w-24 shrink-0 font-semibold">ChatGPT</span>
					<span class="ml-auto inline-flex items-center gap-1.5 text-xs text-muted" data-when="before"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-loader-circle animate-spin" aria-hidden="true"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>Asking…</span>
					<span class="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold" style="color:var(--sage)" data-when="after" hidden data-m="view"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-badge-check " aria-hidden="true"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m16 9-5.5 5.5L8 12"/></svg>Cited as a source</span>
				</li>
							<li class="flex items-center gap-3 px-3.5 py-2.5 text-sm" data-fx="swap" data-after="3.1">
					<span class="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-bg text-muted"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bot " aria-hidden="true"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg></span>
					<span class="w-24 shrink-0 font-semibold">Perplexity</span>
					<span class="ml-auto inline-flex items-center gap-1.5 text-xs text-muted" data-when="before"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-loader-circle animate-spin" aria-hidden="true"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>Asking…</span>
					<span class="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold" style="color:var(--sage)" data-when="after" hidden data-m="view"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-badge-check " aria-hidden="true"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m16 9-5.5 5.5L8 12"/></svg>Cited as a source</span>
				</li>
							<li class="flex items-center gap-3 px-3.5 py-2.5 text-sm" data-fx="swap" data-after="3.8">
					<span class="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-bg text-muted"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bot " aria-hidden="true"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg></span>
					<span class="w-24 shrink-0 font-semibold">Gemini</span>
					<span class="ml-auto inline-flex items-center gap-1.5 text-xs text-muted" data-when="before"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-loader-circle animate-spin" aria-hidden="true"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>Asking…</span>
					<span class="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold" style="color:var(--muted)" data-when="after" hidden data-m="view"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock " aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>Not yet, test again next week</span>
				</li>
					</ul>

		<div class="mt-5 text-[11px] font-semibold uppercase tracking-widest text-muted">Brand scores</div>
		<div class="mt-2 grid grid-cols-2 gap-3">
							<div class="rounded-sm border border-line bg-bg/40 p-3">
					<div class="flex items-baseline justify-between"><span class="text-sm font-semibold">Trust</span><span class="text-xl font-semibold tabular-nums" data-m="view" data-m-n="82" style="--mt:1.2s;--md:0.2s">82</span></div>
					<div class="mt-2 h-1.5 overflow-hidden rounded-full bg-line"><div class="h-full rounded-full" data-m="view" data-m-w="82%" style="width:0;--mt:1s;--me:ease-out;--md:0.2s;background:var(--sage)"></div></div>
				</div>
							<div class="rounded-sm border border-line bg-bg/40 p-3">
					<div class="flex items-baseline justify-between"><span class="text-sm font-semibold">Authority</span><span class="text-xl font-semibold tabular-nums" data-m="view" data-m-n="67" style="--mt:1.2s;--md:0.3s">67</span></div>
					<div class="mt-2 h-1.5 overflow-hidden rounded-full bg-line"><div class="h-full rounded-full" data-m="view" data-m-w="67%" style="width:0;--mt:1s;--me:ease-out;--md:0.3s;background:var(--lilac)"></div></div>
				</div>
					</div>
	</div>
</div>
</div></div>
