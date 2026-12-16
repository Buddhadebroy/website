<?php
/**
 * features-search-visibility-3 (vp-scope)
 * Used on: features-search-visibility
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div style="--radius-sm:4px" class="vp-scope vp-graphic-block wp-block-vulopilot-graphic">
	<div class="vp-scope vp-graphic vp-graphic-click-demo"><div class="card overflow-hidden" data-vpg="loop" data-every="9000">
	<div data-fx="swap" data-after="2.6">
		<div class="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-3.5">
			<div class="flex items-center gap-2.5 text-sm font-semibold"><span class="grid h-7 w-7 place-items-center rounded-sm bg-sage-soft text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search " aria-hidden="true"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg></span>Google preview <span class="vpg-sm-inline font-mono text-[11px] font-normal text-muted">/services/web-design/</span></div>
			<div class="vpg-seg"><span class="is-b">Before</span><span class="is-a">After</span></div>
		</div>

		<div class="p-5">
			<div class="vpg-serp rounded-sm border border-line bg-surface p-4">
				<div class="flex items-center gap-2.5">
					<span class="grid h-7 w-7 place-items-center rounded-full bg-bg text-[11px] font-bold text-sage">SN</span>
					<span class="min-w-0"><span class="block text-[13px] font-medium leading-tight">Studio North</span><span class="block truncate text-[11px] text-muted">studionorth.com › services › web-design</span></span>
				</div>
				<div data-when="before">
					<div class="vpg-serp-title mt-2">Services – Studio North</div>
					<p class="mt-1 text-[13px] leading-relaxed text-muted">Welcome to our website. We do many things for many clients. Click here to learn more about what we…</p>
				</div>
				<div data-when="after" hidden>
					<div class="vpg-serp-title mt-2" data-m="view" style="--fo:0;--fy:6px;--mt:0.4s">Web Design for Growing Brands | Studio North</div>
					<div class="mt-1 flex items-center gap-1.5 text-[12px] text-muted" data-m="view" style="--fo:0;--mt:0.4s;--md:0.15s"><span class="vpg-stars">★★★★★</span>4.9 · 38 reviews</div>
					<p class="mt-1 text-[13px] leading-relaxed text-muted" data-m="view" style="--fo:0;--mt:0.4s;--md:0.25s">Fast, accessible WordPress websites for small businesses in Austin. Fixed prices from $2,900. Book a free call.</p>
					<div class="mt-2 divide-y divide-line border-t border-line" data-m="view" style="--fo:0;--fy:6px;--mt:0.4s;--md:0.4s">
													<div class="flex items-center justify-between py-1.5 text-[13px]">How long does a new website take?<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down text-muted" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></div>
													<div class="flex items-center justify-between py-1.5 text-[13px]">Do you build on WordPress?<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down text-muted" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></div>
											</div>
				</div>
			</div>

			<div class="mt-3 grid gap-2 sm:grid-cols-3">
									<div class="rounded-sm border border-line bg-bg/40 px-3 py-2">
						<div class="text-[10px] font-semibold uppercase tracking-widest text-muted">Title</div>
						<div class="mt-0.5 flex items-center gap-1.5 text-xs font-semibold" style="color:var(--rose)" data-when="before"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x " aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>23 / 60, too vague</div>
						<div class="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-sage" data-when="after" hidden data-m="view" style="--fo:0;--fs:0.9;--mt:0.3s"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>45 / 60 characters</div>
					</div>
									<div class="rounded-sm border border-line bg-bg/40 px-3 py-2">
						<div class="text-[10px] font-semibold uppercase tracking-widest text-muted">Description</div>
						<div class="mt-0.5 flex items-center gap-1.5 text-xs font-semibold" style="color:var(--rose)" data-when="before"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x " aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>Generic text</div>
						<div class="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-sage" data-when="after" hidden data-m="view" style="--fo:0;--fs:0.9;--mt:0.3s"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>112 / 160 characters</div>
					</div>
									<div class="rounded-sm border border-line bg-bg/40 px-3 py-2">
						<div class="text-[10px] font-semibold uppercase tracking-widest text-muted">Rich result</div>
						<div class="mt-0.5 flex items-center gap-1.5 text-xs font-semibold" style="color:var(--rose)" data-when="before"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x " aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>None</div>
						<div class="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-sage" data-when="after" hidden data-m="view" style="--fo:0;--fs:0.9;--mt:0.3s"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>Reviews + FAQ</div>
					</div>
							</div>

			<div class="mt-4 space-y-2">
				<div class="flex flex-wrap items-center gap-2 rounded-sm border border-line px-3.5 py-2.5 text-xs" data-m="view" style="--fo:0;--fy:8px;--mt:0.4s;--md:0.2s">
					<span class="grid h-6 w-6 place-items-center rounded-sm bg-sage-soft text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-signpost " aria-hidden="true"><path d="M12 13v8"/><path d="M12 3v3"/><path d="M2.354 10.354a1.207 1.207 0 0 1 0-1.708l2.06-2.06A2 2 0 0 1 5.828 6h12.344a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H5.828a2 2 0 0 1-1.414-.586z"/></svg></span>
					<span class="font-semibold">Automatic redirect</span>
					<span class="font-mono text-muted">/web-design-services/</span><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right text-muted" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg><span class="font-mono">/services/web-design/</span>
					<span class="vpg-chip is-good ml-auto">301</span>
				</div>
				<div class="flex flex-wrap items-center gap-2 rounded-sm border border-line px-3.5 py-2.5 text-xs" data-m="view" style="--fo:0;--fy:8px;--mt:0.4s;--md:0.3s">
					<span class="grid h-6 w-6 place-items-center rounded-sm" style="background:color-mix(in srgb, var(--rose) 14%, var(--ast-global-color-4));color:var(--rose)"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-link-2 " aria-hidden="true"><path d="M9 17H7A5 5 0 0 1 7 7h2"/><path d="M15 7h2a5 5 0 1 1 0 10h-2"/><line x1="8" x2="16" y1="12" y2="12"/></svg></span>
					<span class="font-semibold">404 log</span>
					<span class="font-mono" style="color:var(--rose)">/pricng/</span>
					<span class="text-muted">12 visits this week</span>
					<span class="vpg-chip is-ink ml-auto" data-when="before">Redirect</span>
					<span class="vpg-chip is-good ml-auto" data-when="after" hidden><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>/pricing/</span>
				</div>
			</div>
		</div>
	</div>
</div>
</div></div>
