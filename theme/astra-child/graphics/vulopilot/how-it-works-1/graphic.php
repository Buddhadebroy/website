<?php
/**
 * how-it-works-1 (vp-scope)
 * Used on: how-it-works
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div style="--radius-sm:4px" class="vp-scope vp-graphic-block wp-block-vulopilot-graphic">
	<div class="vp-scope vp-graphic vp-graphic-how"><section id="how" class="px-5 py-16">
	<div class="mx-auto max-w-6xl">
				<div class="mx-auto max-w-3xl text-center" data-m="view" style="--fo:0;--fy:24px;--mt:0.8s">
			<div class="inline-flex items-center gap-2 rounded-sm border border-line bg-surface/70 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-sage"><span class="h-1.5 w-1.5 rounded-full bg-apricot"></span>How VuloPilot works</div>			<h2 class="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">“What’s wrong?” becomes <span class="text-sage">“We’ve got this.”</span></h2>
			<p class="mt-4 text-lg text-muted">Every problem goes from found to fixed, and proven.</p>		</div>
		
		<div class="mt-10" data-vp="stepper" data-interval="5600">
			<div class="relative grid grid-cols-5" style="grid-template-columns:repeat(5,minmax(0,1fr))">
				<div class="absolute top-6 h-1 rounded-full bg-line" style="left:10%;right:10%">
					<div class="vp-step-bar absolute inset-y-0 left-0 rounded-sm bg-sage" style="width:0%" data-bar></div>
					<div class="vp-step-next absolute inset-y-0 rounded-sm bg-sage/40" style="left:0%;--to:25%;--step:5.6s" data-next></div>
				</div>
									<button type="button" class="group relative flex flex-col items-center gap-2.5 text-center" aria-current="true" data-step-btn>
						<span class="vp-step-ic relative grid h-12 w-12 place-items-center rounded-sm border-2 transition-colors border-sage bg-sage text-white shadow-[0_10px_30px_-8px_rgba(0,41,145,.6)]" data-step-ic>
							<span data-ic-step><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-scan-search " aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3"/><path d="m16 16-1.9-1.9"/></svg></span>
							<span data-ic-done hidden><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>
							<span class="absolute -inset-1.5 rounded-sm border border-sage/30" data-halo></span>
						</span>
						<span class="font-mono text-[10px] text-sage" data-step-num>01</span>
						<span class="-mt-1.5 text-sm font-semibold sm:text-base text-ink" data-step-label>Find</span>
					</button>
									<button type="button" class="group relative flex flex-col items-center gap-2.5 text-center" aria-current="false" data-step-btn>
						<span class="vp-step-ic relative grid h-12 w-12 place-items-center rounded-sm border-2 transition-colors border-line bg-surface text-muted group-hover:border-sage/50" data-step-ic>
							<span data-ic-step><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-eye " aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg></span>
							<span data-ic-done hidden><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>
							<span class="absolute -inset-1.5 rounded-sm border border-sage/30" data-halo hidden></span>
						</span>
						<span class="font-mono text-[10px] text-muted" data-step-num>02</span>
						<span class="-mt-1.5 text-sm font-semibold sm:text-base text-muted" data-step-label>Understand</span>
					</button>
									<button type="button" class="group relative flex flex-col items-center gap-2.5 text-center" aria-current="false" data-step-btn>
						<span class="vp-step-ic relative grid h-12 w-12 place-items-center rounded-sm border-2 transition-colors border-line bg-surface text-muted group-hover:border-sage/50" data-step-ic>
							<span data-ic-step><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-list-ordered " aria-hidden="true"><path d="M11 5h10"/><path d="M11 12h10"/><path d="M11 19h10"/><path d="M4 4h1v5"/><path d="M4 9h2"/><path d="M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02"/></svg></span>
							<span data-ic-done hidden><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>
							<span class="absolute -inset-1.5 rounded-sm border border-sage/30" data-halo hidden></span>
						</span>
						<span class="font-mono text-[10px] text-muted" data-step-num>03</span>
						<span class="-mt-1.5 text-sm font-semibold sm:text-base text-muted" data-step-label>Prioritize</span>
					</button>
									<button type="button" class="group relative flex flex-col items-center gap-2.5 text-center" aria-current="false" data-step-btn>
						<span class="vp-step-ic relative grid h-12 w-12 place-items-center rounded-sm border-2 transition-colors border-line bg-surface text-muted group-hover:border-sage/50" data-step-ic>
							<span data-ic-step><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-wand-sparkles " aria-hidden="true"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M10 2v2"/><path d="M7 8H3"/><path d="M21 16h-4"/><path d="M11 3H9"/></svg></span>
							<span data-ic-done hidden><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>
							<span class="absolute -inset-1.5 rounded-sm border border-sage/30" data-halo hidden></span>
						</span>
						<span class="font-mono text-[10px] text-muted" data-step-num>04</span>
						<span class="-mt-1.5 text-sm font-semibold sm:text-base text-muted" data-step-label>Fix</span>
					</button>
									<button type="button" class="group relative flex flex-col items-center gap-2.5 text-center" aria-current="false" data-step-btn>
						<span class="vp-step-ic relative grid h-12 w-12 place-items-center rounded-sm border-2 transition-colors border-line bg-surface text-muted group-hover:border-sage/50" data-step-ic>
							<span data-ic-step><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-badge-check " aria-hidden="true"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m16 9-5.5 5.5L8 12"/></svg></span>
							<span data-ic-done hidden><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>
							<span class="absolute -inset-1.5 rounded-sm border border-sage/30" data-halo hidden></span>
						</span>
						<span class="font-mono text-[10px] text-muted" data-step-num>05</span>
						<span class="-mt-1.5 text-sm font-semibold sm:text-base text-muted" data-step-label>Verify</span>
					</button>
							</div>

			<div class="relative mt-8 overflow-hidden rounded-sm border border-line bg-surface shadow-[0_40px_90px_-50px_rgba(0,41,145,.4)]">
				<div class="grid lg:grid-cols-[0.85fr_1.15fr]">
					<div class="relative p-8 sm:p-10">
													<div data-panel="0" data-m="view" style="--fo:0;--fy:16px;--mt:0.3s">
								<div class="select-none text-8xl font-semibold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1.5px_var(--line)]">01</div>
								<h3 class="mt-4 text-4xl font-semibold tracking-tight">Find</h3>
								<p class="mt-3 text-lg text-muted">One scan looks at your whole website.</p>
								<ul class="mt-6 space-y-2.5">
																			<li class="flex gap-3 text-[15px]" data-m="view" style="--fo:0;--fx:-10px;--md:0.15s"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage-soft text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>Pages, plugins, speed, search, content and AI visibility</li>
																			<li class="flex gap-3 text-[15px]" data-m="view" style="--fo:0;--fx:-10px;--md:0.23s"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage-soft text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>Runs from your WordPress dashboard</li>
																			<li class="flex gap-3 text-[15px]" data-m="view" style="--fo:0;--fx:-10px;--md:0.31s"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage-soft text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>Re-run any time, or on a schedule</li>
																	</ul>
							</div>
													<div data-panel="1" hidden data-m="view" style="--fo:0;--fy:16px;--mt:0.3s">
								<div class="select-none text-8xl font-semibold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1.5px_var(--line)]">02</div>
								<h3 class="mt-4 text-4xl font-semibold tracking-tight">Understand</h3>
								<p class="mt-3 text-lg text-muted">See the exact page with the problem, what is wrong, and why it matters.</p>
								<ul class="mt-6 space-y-2.5">
																			<li class="flex gap-3 text-[15px]" data-m="view" style="--fo:0;--fx:-10px;--md:0.15s"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage-soft text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>The exact page and element</li>
																			<li class="flex gap-3 text-[15px]" data-m="view" style="--fo:0;--fx:-10px;--md:0.23s"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage-soft text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>A plain-language explanation</li>
																			<li class="flex gap-3 text-[15px]" data-m="view" style="--fo:0;--fx:-10px;--md:0.31s"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage-soft text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>Severity, so you can judge the impact</li>
																	</ul>
							</div>
													<div data-panel="2" hidden data-m="view" style="--fo:0;--fy:16px;--mt:0.3s">
								<div class="select-none text-8xl font-semibold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1.5px_var(--line)]">03</div>
								<h3 class="mt-4 text-4xl font-semibold tracking-tight">Prioritize</h3>
								<p class="mt-3 text-lg text-muted">Know what to fix first and what can wait.</p>
								<ul class="mt-6 space-y-2.5">
																			<li class="flex gap-3 text-[15px]" data-m="view" style="--fo:0;--fx:-10px;--md:0.15s"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage-soft text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>Ranked from critical to low</li>
																			<li class="flex gap-3 text-[15px]" data-m="view" style="--fo:0;--fx:-10px;--md:0.23s"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage-soft text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>Quick wins surfaced first</li>
																			<li class="flex gap-3 text-[15px]" data-m="view" style="--fo:0;--fx:-10px;--md:0.31s"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage-soft text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>Skip what can safely wait</li>
																	</ul>
							</div>
													<div data-panel="3" hidden data-m="view" style="--fo:0;--fy:16px;--mt:0.3s">
								<div class="select-none text-8xl font-semibold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1.5px_var(--line)]">04</div>
								<h3 class="mt-4 text-4xl font-semibold tracking-tight">Fix</h3>
								<p class="mt-3 text-lg text-muted">One click, an AI draft you approve, or a clear note for your developer.</p>
								<ul class="mt-6 space-y-2.5">
																			<li class="flex gap-3 text-[15px]" data-m="view" style="--fo:0;--fx:-10px;--md:0.15s"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage-soft text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>One-click AI fix</li>
																			<li class="flex gap-3 text-[15px]" data-m="view" style="--fo:0;--fx:-10px;--md:0.23s"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage-soft text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>Preview before and after, then approve</li>
																			<li class="flex gap-3 text-[15px]" data-m="view" style="--fo:0;--fx:-10px;--md:0.31s"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage-soft text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>Or send a note to your developer</li>
																	</ul>
							</div>
													<div data-panel="4" hidden data-m="view" style="--fo:0;--fy:16px;--mt:0.3s">
								<div class="select-none text-8xl font-semibold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1.5px_var(--line)]">05</div>
								<h3 class="mt-4 text-4xl font-semibold tracking-tight">Verify</h3>
								<p class="mt-3 text-lg text-muted">See the result for yourself, with proof it worked.</p>
								<ul class="mt-6 space-y-2.5">
																			<li class="flex gap-3 text-[15px]" data-m="view" style="--fo:0;--fx:-10px;--md:0.15s"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage-soft text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>Scan again after the fix</li>
																			<li class="flex gap-3 text-[15px]" data-m="view" style="--fo:0;--fx:-10px;--md:0.23s"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage-soft text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>Scores and history show the change</li>
																			<li class="flex gap-3 text-[15px]" data-m="view" style="--fo:0;--fx:-10px;--md:0.31s"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage-soft text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>Undo any applied change</li>
																	</ul>
							</div>
												<div class="mt-8 flex items-center gap-2">
							<button type="button" aria-label="Previous step" class="grid h-10 w-10 place-items-center rounded-full border border-line transition hover:border-ink" data-prev><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-left " aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg></button>
							<button type="button" aria-label="Next step" class="grid h-10 w-10 place-items-center rounded-full bg-ink text-bg transition hover:bg-sage" data-next-btn><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right " aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></button>
							<span class="ml-2 text-xs text-muted" data-status data-play="Auto-playing" data-pause="Paused">Auto-playing</span>
						</div>
					</div>
					<div class="relative overflow-hidden bg-gradient-to-br from-sage-soft/70 via-bg to-apricot-soft/60 p-6 sm:p-9">
						<div class="absolute inset-0 opacity-40 [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:22px_22px]"></div>
						<div class="relative min-h-[340px]" data-graphic>
															<div data-panel="0" data-m="view" style="--fo:0;--fy:24px;--fs:0.97;--mt:0.35s">
									<div class="overflow-hidden rounded-sm border border-line bg-surface shadow-[0_24px_60px_-34px_rgba(0,41,145,.45)] "><div class="flex items-center gap-1.5 border-b border-line bg-bg/70 px-4 py-2.5"><span class="h-2 w-2 rounded-full bg-rose/70"></span><span class="h-2 w-2 rounded-full bg-flare/60"></span><span class="h-2 w-2 rounded-full bg-sage/70"></span><span class="ml-2 truncate font-mono text-[10px] text-muted">yourstore.com · scanning</span></div><div class="p-5">
	<div class="relative overflow-hidden rounded-sm bg-bg/60 p-4">
					<div class="mb-2.5 h-2.5 rounded-full bg-line" style="width:90%"></div>
					<div class="mb-2.5 h-2.5 rounded-full bg-line" style="width:70%"></div>
					<div class="mb-2.5 h-2.5 rounded-full bg-line" style="width:82%"></div>
					<div class="mb-2.5 h-2.5 rounded-full bg-line" style="width:55%"></div>
					<div class="mb-2.5 h-2.5 rounded-full bg-line" style="width:76%"></div>
				<div class="vp-scanline absolute inset-x-0 h-10 -translate-y-1/2 bg-gradient-to-b from-transparent via-sage/25 to-transparent" style="top:-10%"></div>
		<div class="vp-scanline absolute inset-x-0 h-px bg-sage" style="top:-10%"></div>
	</div>
	<div class="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
					<div class="flex items-center gap-2 rounded-sm border border-line bg-surface px-3 py-2.5 text-xs" data-m="view" style="--fo:0;--fy:10px;--md:0.3s">
				<span class="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage text-white" data-m="view" style="--fs:0;--me:var(--vp-spring2);--mt:.6s;--md:0.6s"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>
				<span><span class="block font-semibold">Pages</span><span class="text-muted">128</span></span>
			</div>
					<div class="flex items-center gap-2 rounded-sm border border-line bg-surface px-3 py-2.5 text-xs" data-m="view" style="--fo:0;--fy:10px;--md:0.58s">
				<span class="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage text-white" data-m="view" style="--fs:0;--me:var(--vp-spring2);--mt:.6s;--md:0.88s"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>
				<span><span class="block font-semibold">Plugins</span><span class="text-muted">24</span></span>
			</div>
					<div class="flex items-center gap-2 rounded-sm border border-line bg-surface px-3 py-2.5 text-xs" data-m="view" style="--fo:0;--fy:10px;--md:0.86s">
				<span class="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage text-white" data-m="view" style="--fs:0;--me:var(--vp-spring2);--mt:.6s;--md:1.16s"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>
				<span><span class="block font-semibold">Speed</span><span class="text-muted">6 tests</span></span>
			</div>
					<div class="flex items-center gap-2 rounded-sm border border-line bg-surface px-3 py-2.5 text-xs" data-m="view" style="--fo:0;--fy:10px;--md:1.14s">
				<span class="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage text-white" data-m="view" style="--fs:0;--me:var(--vp-spring2);--mt:.6s;--md:1.44s"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>
				<span><span class="block font-semibold">Search</span><span class="text-muted">41 checks</span></span>
			</div>
					<div class="flex items-center gap-2 rounded-sm border border-line bg-surface px-3 py-2.5 text-xs" data-m="view" style="--fo:0;--fy:10px;--md:1.42s">
				<span class="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage text-white" data-m="view" style="--fs:0;--me:var(--vp-spring2);--mt:.6s;--md:1.72s"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>
				<span><span class="block font-semibold">Content</span><span class="text-muted">52 posts</span></span>
			</div>
					<div class="flex items-center gap-2 rounded-sm border border-line bg-surface px-3 py-2.5 text-xs" data-m="view" style="--fo:0;--fy:10px;--md:1.7s">
				<span class="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage text-white" data-m="view" style="--fs:0;--me:var(--vp-spring2);--mt:.6s;--md:2s"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>
				<span><span class="block font-semibold">AI visibility</span><span class="text-muted">9 signals</span></span>
			</div>
			</div>
</div>
</div>
								</div>
															<div data-panel="1" hidden data-m="view" style="--fo:0;--fy:24px;--fs:0.97;--mt:0.35s">
									<div class="overflow-hidden rounded-sm border border-line bg-surface shadow-[0_24px_60px_-34px_rgba(0,41,145,.45)] "><div class="flex items-center gap-1.5 border-b border-line bg-bg/70 px-4 py-2.5"><span class="h-2 w-2 rounded-full bg-rose/70"></span><span class="h-2 w-2 rounded-full bg-flare/60"></span><span class="h-2 w-2 rounded-full bg-sage/70"></span><span class="ml-2 truncate font-mono text-[10px] text-muted">yourstore.com/services/web-design</span></div><div class="p-5">
	<div class="rounded-sm bg-bg/60 p-4">
		<div class="relative inline-block">
			<div class="vp-pulse-ring rounded-sm border-2 border-dashed border-rose bg-rose/5 px-3 py-1.5 text-sm text-muted">&lt;title&gt; (empty)</div>
			<span class="absolute -right-3 -top-3 rounded-sm bg-rose px-2.5 py-0.5 text-[10px] font-semibold text-white" data-m="view" style="--fo:0;--fs:0.6;--fy:6px;--md:0.5s;--me:var(--vp-spring2);--mt:.6s">Missing title</span>
		</div>
					<div class="mt-3 h-2 rounded-full bg-line" style="width:85%"></div>
					<div class="mt-3 h-2 rounded-full bg-line" style="width:60%"></div>
					<div class="mt-3 h-2 rounded-full bg-line" style="width:72%"></div>
			</div>
	<div class="mt-4 rounded-sm border border-line bg-surface p-4" data-m="view" style="--fo:0;--fy:14px;--md:0.9s">
		<div class="flex items-center justify-between">
			<span class="text-sm font-semibold">Page title is missing</span>
			<span class="rounded-sm bg-rose/10 px-2.5 py-0.5 text-[11px] font-semibold text-rose">High</span>
		</div>
		<p class="mt-1.5 text-sm text-muted"><span class="font-semibold text-ink">Why it matters:</span> Google shows a random snippet instead of your offer, so fewer people click from search.</p>
	</div>
</div>
</div>
								</div>
															<div data-panel="2" hidden data-m="view" style="--fo:0;--fy:24px;--fs:0.97;--mt:0.35s">
									<div class="overflow-hidden rounded-sm border border-line bg-surface shadow-[0_24px_60px_-34px_rgba(0,41,145,.45)] "><div class="flex items-center gap-1.5 border-b border-line bg-bg/70 px-4 py-2.5"><span class="h-2 w-2 rounded-full bg-rose/70"></span><span class="h-2 w-2 rounded-full bg-flare/60"></span><span class="h-2 w-2 rounded-full bg-sage/70"></span><span class="ml-2 truncate font-mono text-[10px] text-muted">VuloPilot · Needs your attention</span></div><div class="p-5" data-fx="sort" data-after="1.1">
	<div class="mb-3 flex items-center justify-between text-[11px] font-semibold uppercase tracking-widest text-muted">
		<span><span data-when="before">Unsorted findings</span><span data-when="after" hidden>Ranked by impact</span></span>
		<span class="text-rose" data-when="before">Where to begin?</span>
		<span class="text-sage" data-when="after" hidden data-m="view" style="--fo:0;--mt:0.3s">Start at #1</span>
	</div>
	<ul class="space-y-2">
					<li class="flex items-center gap-3 rounded-sm border border-line bg-surface px-3.5 py-3" data-rank="2" data-color="var(--lilac)">
				<span class="grid h-6 w-6 shrink-0 place-items-center rounded-full font-mono text-[11px] font-semibold" style="background:var(--line);color:var(--muted)" data-rank-badge>·</span>
				<span class="grid h-8 w-8 shrink-0 place-items-center rounded-sm" style="background:color-mix(in srgb, var(--lilac) 14%, var(--ast-global-color-4));color:var(--lilac)"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-link-2 " aria-hidden="true"><path d="M9 17H7A5 5 0 0 1 7 7h2"/><path d="M15 7h2a5 5 0 1 1 0 10h-2"/><line x1="8" x2="16" y1="12" y2="12"/></svg></span>
				<span class="min-w-0 flex-1">
					<span class="block truncate text-sm font-semibold">Repair 12 broken links</span>
					<span class="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-line"><span class="block h-full rounded-full" data-m="view" data-m-w="45%" style="width:0;--mt:0.9s;--md:0.2s;--me:ease-out;background:var(--lilac)"></span></span>
				</span>
				<span class="rounded-sm px-2.5 py-0.5 text-[11px] font-semibold" style="background:color-mix(in srgb, var(--lilac) 14%, var(--ast-global-color-4));color:var(--lilac)">Medium</span>
			</li>
					<li class="flex items-center gap-3 rounded-sm border border-line bg-surface px-3.5 py-3" data-rank="3" data-color="var(--sage)">
				<span class="grid h-6 w-6 shrink-0 place-items-center rounded-full font-mono text-[11px] font-semibold" style="background:var(--line);color:var(--muted)" data-rank-badge>·</span>
				<span class="grid h-8 w-8 shrink-0 place-items-center rounded-sm" style="background:color-mix(in srgb, var(--sage) 14%, var(--ast-global-color-4));color:var(--sage)"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-file-text " aria-hidden="true"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg></span>
				<span class="min-w-0 flex-1">
					<span class="block truncate text-sm font-semibold">Add alt text to 48 images</span>
					<span class="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-line"><span class="block h-full rounded-full" data-m="view" data-m-w="22%" style="width:0;--mt:0.9s;--md:0.2s;--me:ease-out;background:var(--sage)"></span></span>
				</span>
				<span class="rounded-sm px-2.5 py-0.5 text-[11px] font-semibold" style="background:color-mix(in srgb, var(--sage) 14%, var(--ast-global-color-4));color:var(--sage)">Low</span>
			</li>
					<li class="flex items-center gap-3 rounded-sm border border-line bg-surface px-3.5 py-3" data-rank="0" data-color="var(--rose)">
				<span class="grid h-6 w-6 shrink-0 place-items-center rounded-full font-mono text-[11px] font-semibold" style="background:var(--line);color:var(--muted)" data-rank-badge>·</span>
				<span class="grid h-8 w-8 shrink-0 place-items-center rounded-sm" style="background:color-mix(in srgb, var(--rose) 14%, var(--ast-global-color-4));color:var(--rose)"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-alert " aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg></span>
				<span class="min-w-0 flex-1">
					<span class="block truncate text-sm font-semibold">Update 2 vulnerable plugins</span>
					<span class="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-line"><span class="block h-full rounded-full" data-m="view" data-m-w="96%" style="width:0;--mt:0.9s;--md:0.2s;--me:ease-out;background:var(--rose)"></span></span>
				</span>
				<span class="rounded-sm px-2.5 py-0.5 text-[11px] font-semibold" style="background:color-mix(in srgb, var(--rose) 14%, var(--ast-global-color-4));color:var(--rose)">Critical</span>
			</li>
					<li class="flex items-center gap-3 rounded-sm border border-line bg-surface px-3.5 py-3" data-rank="1" data-color="var(--flare)">
				<span class="grid h-6 w-6 shrink-0 place-items-center rounded-full font-mono text-[11px] font-semibold" style="background:var(--line);color:var(--muted)" data-rank-badge>·</span>
				<span class="grid h-8 w-8 shrink-0 place-items-center rounded-sm" style="background:color-mix(in srgb, var(--flare) 14%, var(--ast-global-color-4));color:var(--flare)"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-gauge " aria-hidden="true"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg></span>
				<span class="min-w-0 flex-1">
					<span class="block truncate text-sm font-semibold">Fix the slow homepage hero</span>
					<span class="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-line"><span class="block h-full rounded-full" data-m="view" data-m-w="72%" style="width:0;--mt:0.9s;--md:0.2s;--me:ease-out;background:var(--flare)"></span></span>
				</span>
				<span class="rounded-sm px-2.5 py-0.5 text-[11px] font-semibold" style="background:color-mix(in srgb, var(--flare) 14%, var(--ast-global-color-4));color:var(--flare)">High</span>
			</li>
			</ul>
</div>
</div>
								</div>
															<div data-panel="3" hidden data-m="view" style="--fo:0;--fy:24px;--fs:0.97;--mt:0.35s">
									<div class="overflow-hidden rounded-sm border border-line bg-surface shadow-[0_24px_60px_-34px_rgba(0,41,145,.45)] "><div class="flex items-center gap-1.5 border-b border-line bg-bg/70 px-4 py-2.5"><span class="h-2 w-2 rounded-full bg-rose/70"></span><span class="h-2 w-2 rounded-full bg-flare/60"></span><span class="h-2 w-2 rounded-full bg-sage/70"></span><span class="ml-2 truncate font-mono text-[10px] text-muted">VuloPilot · AI fix · /services/web-design</span></div><div class="p-5" data-fx="swap" data-after="3.3">
	<div class="grid gap-3 sm:grid-cols-2">
		<div class="rounded-sm bg-bg/70 p-3.5">
			<div class="text-[10px] font-semibold uppercase tracking-widest text-muted">Before</div>
			<p class="mt-1.5 text-sm text-muted line-through decoration-rose/60">(no title)</p>
		</div>
		<div class="rounded-sm bg-sage-soft/70 p-3.5">
			<div class="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-widest text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sparkles " aria-hidden="true"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/></svg>AI draft</div>
			<p class="mt-1.5 min-h-[40px] text-sm font-semibold"><span data-fx="type" data-step="2" data-ms="45">Web Design for Growing Brands | Studio North</span></p>
		</div>
	</div>
	<div class="mt-4 flex flex-wrap items-center gap-2">
		<span class="rounded-sm bg-ink px-4 py-2 text-sm font-semibold text-bg ring-4 ring-sage/20" data-when="before">Approve &amp; publish</span>
		<span class="inline-flex items-center gap-1.5 rounded-sm bg-sage px-4 py-2 text-sm font-semibold text-white" data-when="after" hidden data-m="view" style="--fo:0;--fs:0.9;--mt:0.3s"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>Approved and applied</span>
		<span class="inline-flex items-center gap-1.5 rounded-sm border border-line px-4 py-2 text-sm" data-when="before"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-send " aria-hidden="true"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/></svg>Send to developer</span>
		<span class="inline-flex items-center gap-1.5 rounded-sm border border-line px-4 py-2 text-sm text-muted" data-when="after" hidden><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-undo-2 " aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/></svg>Undo</span>
	</div>
</div>
</div>
								</div>
															<div data-panel="4" hidden data-m="view" style="--fo:0;--fy:24px;--fs:0.97;--mt:0.35s">
									<div class="overflow-hidden rounded-sm border border-line bg-surface shadow-[0_24px_60px_-34px_rgba(0,41,145,.45)] "><div class="flex items-center gap-1.5 border-b border-line bg-bg/70 px-4 py-2.5"><span class="h-2 w-2 rounded-full bg-rose/70"></span><span class="h-2 w-2 rounded-full bg-flare/60"></span><span class="h-2 w-2 rounded-full bg-sage/70"></span><span class="ml-2 truncate font-mono text-[10px] text-muted">VuloPilot · Scan again</span></div><div class="p-5">
	<div class="flex items-center justify-around gap-2">
		<div class="text-center">
			<div class="vp-ring relative" style="width:104px;height:104px"><svg width="104" height="104" class="-rotate-90" aria-hidden="true"><circle cx="52" cy="52" r="44" fill="none" stroke="var(--line)" stroke-width="8"/><circle class="vp-ring-arc" cx="52" cy="52" r="44" fill="none" stroke="var(--rose)" stroke-width="8" stroke-linecap="round" pathLength="100" stroke-dasharray="100" data-value="42" style="stroke-dashoffset:58"/></svg><div class="absolute inset-0 grid place-items-center text-center"><div><div class="font-display text-3xl leading-none"><span class="vp-ring-num" data-n="42">42</span></div></div></div></div>			<div class="mt-1 text-[11px] font-semibold uppercase tracking-widest text-muted">Before</div>
		</div>
		<div class="grid h-12 w-12 place-items-center rounded-full bg-sage-soft text-sage" data-m="view" style="--fs:0;--fr:-90deg;--md:0.8s;--me:var(--vp-spring2);--mt:.6s"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right " aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></div>
		<div class="text-center">
			<div class="vp-ring relative" style="width:104px;height:104px"><svg width="104" height="104" class="-rotate-90" aria-hidden="true"><circle cx="52" cy="52" r="44" fill="none" stroke="var(--line)" stroke-width="8"/><circle class="vp-ring-arc" cx="52" cy="52" r="44" fill="none" stroke="var(--sage)" stroke-width="8" stroke-linecap="round" pathLength="100" stroke-dasharray="100" data-value="91" style="stroke-dashoffset:9"/></svg><div class="absolute inset-0 grid place-items-center text-center"><div><div class="font-display text-3xl leading-none"><span class="vp-ring-num" data-n="91">91</span></div></div></div></div>			<div class="mt-1 text-[11px] font-semibold uppercase tracking-widest text-sage">After</div>
		</div>
	</div>
	<div class="mt-5 rounded-sm bg-bg/60 p-3.5">
		<div class="flex items-end gap-1.5">
							<div class="flex-1 rounded-t-sm" data-m="view" data-m-h="23.1px" style="height:0;--mt:0.5s;--me:ease-out;--md:0.2s;background:var(--sage-soft)"></div>
							<div class="flex-1 rounded-t-sm" data-m="view" data-m-h="24.2px" style="height:0;--mt:0.5s;--me:ease-out;--md:0.28s;background:var(--sage-soft)"></div>
							<div class="flex-1 rounded-t-sm" data-m="view" data-m-h="25.85px" style="height:0;--mt:0.5s;--me:ease-out;--md:0.36s;background:var(--sage-soft)"></div>
							<div class="flex-1 rounded-t-sm" data-m="view" data-m-h="28.05px" style="height:0;--mt:0.5s;--me:ease-out;--md:0.44s;background:var(--sage-soft)"></div>
							<div class="flex-1 rounded-t-sm" data-m="view" data-m-h="31.9px" style="height:0;--mt:0.5s;--me:ease-out;--md:0.52s;background:var(--sage-soft)"></div>
							<div class="flex-1 rounded-t-sm" data-m="view" data-m-h="36.3px" style="height:0;--mt:0.5s;--me:ease-out;--md:0.6s;background:var(--sage-soft)"></div>
							<div class="flex-1 rounded-t-sm" data-m="view" data-m-h="42.9px" style="height:0;--mt:0.5s;--me:ease-out;--md:0.68s;background:var(--sage-soft)"></div>
							<div class="flex-1 rounded-t-sm" data-m="view" data-m-h="50.05px" style="height:0;--mt:0.5s;--me:ease-out;--md:0.76s;background:var(--sage)"></div>
					</div>
		<div class="mt-2 flex items-center justify-between text-[11px] text-muted">
			<span>Score history</span>
			<span class="inline-flex items-center gap-1 font-semibold text-sage" data-m="view" style="--fo:0;--md:1.2s"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-badge-check " aria-hidden="true"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m16 9-5.5 5.5L8 12"/></svg>Problem gone, 12 findings fixed</span>
		</div>
	</div>
</div>
</div>
								</div>
													</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
</div></div>
