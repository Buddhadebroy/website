<?php
/**
 * features-performance-3 (vp-scope)
 * Used on: features-performance
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div style="--radius-sm:4px" class="vp-scope vp-graphic-block wp-block-vulopilot-graphic">
	<div class="vp-scope vp-graphic vp-graphic-slow-pages-demo"><div class="card overflow-hidden" data-vpg="tabs" data-interval="3800">
	<div class="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-3.5">
		<div class="flex items-center gap-2.5 text-sm font-semibold"><span class="grid h-7 w-7 place-items-center rounded-sm bg-sage-soft text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-gauge " aria-hidden="true"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg></span>Slow pages, grouped by cause</div>
		<span class="font-mono text-[11px] text-muted">Mobile · 37 pages tested</span>
	</div>

	<div class="p-5">
		<div class="vpg-callout flex flex-wrap items-center gap-3 rounded-sm p-4" data-m="view" style="--fo:0;--fy:10px;--mt:0.5s">
			<span class="grid h-9 w-9 shrink-0 place-items-center rounded-sm bg-surface" style="color:var(--flare)"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-target " aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg></span>
			<span class="min-w-0 flex-1">
				<span class="block text-[10px] font-semibold uppercase tracking-widest" style="color:var(--flare)">Biggest opportunity</span>
				<span class="block text-sm font-semibold">Resize and compress 18 hero images</span>
				<span class="block text-xs text-muted">Saves about 1.8 s on 14 pages</span>
			</span>
			<span class="inline-flex items-center gap-1.5 rounded-sm bg-ink px-3 py-1.5 text-xs font-semibold text-bg"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sparkles " aria-hidden="true"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/></svg>Fix with AI</span>
		</div>

		<div class="vpg-tabs mt-5" role="tablist">
							<button type="button" role="tab" class="vpg-tab is-on" aria-selected="true" data-vpg-tab="0">
					<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-image " aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg><span>Images</span><span class="vpg-tab-count">14</span>
				</button>
							<button type="button" role="tab" class="vpg-tab" aria-selected="false" data-vpg-tab="1">
					<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-server " aria-hidden="true"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg><span>Server</span><span class="vpg-tab-count">6</span>
				</button>
							<button type="button" role="tab" class="vpg-tab" aria-selected="false" data-vpg-tab="2">
					<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-code " aria-hidden="true"><path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/></svg><span>Code</span><span class="vpg-tab-count">5</span>
				</button>
							<button type="button" role="tab" class="vpg-tab" aria-selected="false" data-vpg-tab="3">
					<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layers " aria-hidden="true"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/></svg><span>Caching</span><span class="vpg-tab-count">9</span>
				</button>
							<button type="button" role="tab" class="vpg-tab" aria-selected="false" data-vpg-tab="4">
					<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heading " aria-hidden="true"><path d="M6 12h12"/><path d="M6 20V4"/><path d="M18 20V4"/></svg><span>Fonts</span><span class="vpg-tab-count">3</span>
				</button>
					</div>

		<div class="vpg-panels mt-3">
							<ul class="vpg-panel space-y-2 is-on" data-vpg-panel="0">
											<li class="rounded-sm border border-line bg-bg/40 px-3.5 py-2.5" data-m="view" style="--fo:0;--fx:-8px;--mt:0.4s;--md:0s">
							<div class="flex items-center gap-3">
								<span class="min-w-0 flex-1 truncate font-mono text-xs">/</span>
								<span class="text-sm font-semibold tabular-nums" style="color:var(--rose)">4.8 s</span>
							</div>
							<div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line"><div class="h-full rounded-full" data-m="view" data-m-w="80%" style="width:0;--mt:0.8s;--me:ease-out;--md:0.1s;background:var(--rose)"></div></div>
							<div class="mt-1 text-xs text-muted">hero.jpg is 2.4 MB</div>
						</li>
											<li class="rounded-sm border border-line bg-bg/40 px-3.5 py-2.5" data-m="view" style="--fo:0;--fx:-8px;--mt:0.4s;--md:0.08s">
							<div class="flex items-center gap-3">
								<span class="min-w-0 flex-1 truncate font-mono text-xs">/shop/</span>
								<span class="text-sm font-semibold tabular-nums" style="color:var(--rose)">4.1 s</span>
							</div>
							<div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line"><div class="h-full rounded-full" data-m="view" data-m-w="68%" style="width:0;--mt:0.8s;--me:ease-out;--md:0.18s;background:var(--rose)"></div></div>
							<div class="mt-1 text-xs text-muted">32 product photos, not resized</div>
						</li>
											<li class="rounded-sm border border-line bg-bg/40 px-3.5 py-2.5" data-m="view" style="--fo:0;--fx:-8px;--mt:0.4s;--md:0.16s">
							<div class="flex items-center gap-3">
								<span class="min-w-0 flex-1 truncate font-mono text-xs">/blog/summer-menu/</span>
								<span class="text-sm font-semibold tabular-nums" style="color:var(--flare)">3.6 s</span>
							</div>
							<div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line"><div class="h-full rounded-full" data-m="view" data-m-w="60%" style="width:0;--mt:0.8s;--me:ease-out;--md:0.26s;background:var(--flare)"></div></div>
							<div class="mt-1 text-xs text-muted">Images load before they are seen</div>
						</li>
									</ul>
							<ul class="vpg-panel space-y-2" data-vpg-panel="1">
											<li class="rounded-sm border border-line bg-bg/40 px-3.5 py-2.5" data-m="view" style="--fo:0;--fx:-8px;--mt:0.4s;--md:0s">
							<div class="flex items-center gap-3">
								<span class="min-w-0 flex-1 truncate font-mono text-xs">/checkout/</span>
								<span class="text-sm font-semibold tabular-nums" style="color:var(--flare)">3.9 s</span>
							</div>
							<div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line"><div class="h-full rounded-full" data-m="view" data-m-w="65%" style="width:0;--mt:0.8s;--me:ease-out;--md:0.1s;background:var(--flare)"></div></div>
							<div class="mt-1 text-xs text-muted">Server took 1.6 s to answer</div>
						</li>
											<li class="rounded-sm border border-line bg-bg/40 px-3.5 py-2.5" data-m="view" style="--fo:0;--fx:-8px;--mt:0.4s;--md:0.08s">
							<div class="flex items-center gap-3">
								<span class="min-w-0 flex-1 truncate font-mono text-xs">/my-account/</span>
								<span class="text-sm font-semibold tabular-nums" style="color:var(--flare)">3.2 s</span>
							</div>
							<div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line"><div class="h-full rounded-full" data-m="view" data-m-w="53%" style="width:0;--mt:0.8s;--me:ease-out;--md:0.18s;background:var(--flare)"></div></div>
							<div class="mt-1 text-xs text-muted">No page cache for logged-in pages</div>
						</li>
											<li class="rounded-sm border border-line bg-bg/40 px-3.5 py-2.5" data-m="view" style="--fo:0;--fx:-8px;--mt:0.4s;--md:0.16s">
							<div class="flex items-center gap-3">
								<span class="min-w-0 flex-1 truncate font-mono text-xs">/search/</span>
								<span class="text-sm font-semibold tabular-nums" style="color:var(--lilac)">2.9 s</span>
							</div>
							<div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line"><div class="h-full rounded-full" data-m="view" data-m-w="48%" style="width:0;--mt:0.8s;--me:ease-out;--md:0.26s;background:var(--lilac)"></div></div>
							<div class="mt-1 text-xs text-muted">One slow database query</div>
						</li>
									</ul>
							<ul class="vpg-panel space-y-2" data-vpg-panel="2">
											<li class="rounded-sm border border-line bg-bg/40 px-3.5 py-2.5" data-m="view" style="--fo:0;--fx:-8px;--mt:0.4s;--md:0s">
							<div class="flex items-center gap-3">
								<span class="min-w-0 flex-1 truncate font-mono text-xs">/contact/</span>
								<span class="text-sm font-semibold tabular-nums" style="color:var(--flare)">3.4 s</span>
							</div>
							<div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line"><div class="h-full rounded-full" data-m="view" data-m-w="57%" style="width:0;--mt:0.8s;--me:ease-out;--md:0.1s;background:var(--flare)"></div></div>
							<div class="mt-1 text-xs text-muted">3 scripts block the page</div>
						</li>
											<li class="rounded-sm border border-line bg-bg/40 px-3.5 py-2.5" data-m="view" style="--fo:0;--fx:-8px;--mt:0.4s;--md:0.08s">
							<div class="flex items-center gap-3">
								<span class="min-w-0 flex-1 truncate font-mono text-xs">/</span>
								<span class="text-sm font-semibold tabular-nums" style="color:var(--flare)">3.1 s</span>
							</div>
							<div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line"><div class="h-full rounded-full" data-m="view" data-m-w="52%" style="width:0;--mt:0.8s;--me:ease-out;--md:0.18s;background:var(--flare)"></div></div>
							<div class="mt-1 text-xs text-muted">210 KB of unused CSS</div>
						</li>
											<li class="rounded-sm border border-line bg-bg/40 px-3.5 py-2.5" data-m="view" style="--fo:0;--fx:-8px;--mt:0.4s;--md:0.16s">
							<div class="flex items-center gap-3">
								<span class="min-w-0 flex-1 truncate font-mono text-xs">/events/</span>
								<span class="text-sm font-semibold tabular-nums" style="color:var(--lilac)">2.7 s</span>
							</div>
							<div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line"><div class="h-full rounded-full" data-m="view" data-m-w="45%" style="width:0;--mt:0.8s;--me:ease-out;--md:0.26s;background:var(--lilac)"></div></div>
							<div class="mt-1 text-xs text-muted">Slider script loads on every page</div>
						</li>
									</ul>
							<ul class="vpg-panel space-y-2" data-vpg-panel="3">
											<li class="rounded-sm border border-line bg-bg/40 px-3.5 py-2.5" data-m="view" style="--fo:0;--fx:-8px;--mt:0.4s;--md:0s">
							<div class="flex items-center gap-3">
								<span class="min-w-0 flex-1 truncate font-mono text-xs">/about/</span>
								<span class="text-sm font-semibold tabular-nums" style="color:var(--flare)">3.0 s</span>
							</div>
							<div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line"><div class="h-full rounded-full" data-m="view" data-m-w="50%" style="width:0;--mt:0.8s;--me:ease-out;--md:0.1s;background:var(--flare)"></div></div>
							<div class="mt-1 text-xs text-muted">Browser caching is off</div>
						</li>
											<li class="rounded-sm border border-line bg-bg/40 px-3.5 py-2.5" data-m="view" style="--fo:0;--fx:-8px;--mt:0.4s;--md:0.08s">
							<div class="flex items-center gap-3">
								<span class="min-w-0 flex-1 truncate font-mono text-xs">/services/</span>
								<span class="text-sm font-semibold tabular-nums" style="color:var(--lilac)">2.8 s</span>
							</div>
							<div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line"><div class="h-full rounded-full" data-m="view" data-m-w="47%" style="width:0;--mt:0.8s;--me:ease-out;--md:0.18s;background:var(--lilac)"></div></div>
							<div class="mt-1 text-xs text-muted">Page cache cleared on every update</div>
						</li>
											<li class="rounded-sm border border-line bg-bg/40 px-3.5 py-2.5" data-m="view" style="--fo:0;--fx:-8px;--mt:0.4s;--md:0.16s">
							<div class="flex items-center gap-3">
								<span class="min-w-0 flex-1 truncate font-mono text-xs">/team/</span>
								<span class="text-sm font-semibold tabular-nums" style="color:var(--lilac)">2.6 s</span>
							</div>
							<div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line"><div class="h-full rounded-full" data-m="view" data-m-w="43%" style="width:0;--mt:0.8s;--me:ease-out;--md:0.26s;background:var(--lilac)"></div></div>
							<div class="mt-1 text-xs text-muted">Images are not cached</div>
						</li>
									</ul>
							<ul class="vpg-panel space-y-2" data-vpg-panel="4">
											<li class="rounded-sm border border-line bg-bg/40 px-3.5 py-2.5" data-m="view" style="--fo:0;--fx:-8px;--mt:0.4s;--md:0s">
							<div class="flex items-center gap-3">
								<span class="min-w-0 flex-1 truncate font-mono text-xs">/</span>
								<span class="text-sm font-semibold tabular-nums" style="color:var(--lilac)">2.5 s</span>
							</div>
							<div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line"><div class="h-full rounded-full" data-m="view" data-m-w="42%" style="width:0;--mt:0.8s;--me:ease-out;--md:0.1s;background:var(--lilac)"></div></div>
							<div class="mt-1 text-xs text-muted">4 font files, 2 weights unused</div>
						</li>
											<li class="rounded-sm border border-line bg-bg/40 px-3.5 py-2.5" data-m="view" style="--fo:0;--fx:-8px;--mt:0.4s;--md:0.08s">
							<div class="flex items-center gap-3">
								<span class="min-w-0 flex-1 truncate font-mono text-xs">/blog/</span>
								<span class="text-sm font-semibold tabular-nums" style="color:var(--lilac)">2.3 s</span>
							</div>
							<div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line"><div class="h-full rounded-full" data-m="view" data-m-w="38%" style="width:0;--mt:0.8s;--me:ease-out;--md:0.18s;background:var(--lilac)"></div></div>
							<div class="mt-1 text-xs text-muted">Text hidden while fonts load</div>
						</li>
											<li class="rounded-sm border border-line bg-bg/40 px-3.5 py-2.5" data-m="view" style="--fo:0;--fx:-8px;--mt:0.4s;--md:0.16s">
							<div class="flex items-center gap-3">
								<span class="min-w-0 flex-1 truncate font-mono text-xs">/faq/</span>
								<span class="text-sm font-semibold tabular-nums" style="color:var(--lilac)">2.1 s</span>
							</div>
							<div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line"><div class="h-full rounded-full" data-m="view" data-m-w="35%" style="width:0;--mt:0.8s;--me:ease-out;--md:0.26s;background:var(--lilac)"></div></div>
							<div class="mt-1 text-xs text-muted">Icon font for 3 icons</div>
						</li>
									</ul>
					</div>

		<div class="mt-5 flex gap-3 border-t border-line pt-4">
			<span class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink text-bg"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bot " aria-hidden="true"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg></span>
			<div class="min-w-0 flex-1 text-sm">
				<div class="font-semibold">Why is /shop/ slow?</div>
				<p class="mt-1 text-muted" style="min-height:3em"><span data-fx="type" data-step="2" data-ms="22">Your product photos are about three times larger than they appear on screen. Compressing them should save around 1.2 seconds on phones.</span></p>
			</div>
		</div>
	</div>
</div>
</div></div>
