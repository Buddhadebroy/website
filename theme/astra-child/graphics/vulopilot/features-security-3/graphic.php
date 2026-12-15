<?php
/**
 * features-security-3 (vp-scope)
 * Used on: features-security
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div style="--radius-sm:4px" class="vp-scope vp-graphic-block wp-block-vulopilot-graphic">
	<div class="vp-scope vp-graphic vp-graphic-exposure-demo"><div class="card p-6" data-vpg="loop" data-every="12000">
	<div data-fx="swap" data-after="1.6">
		<div data-when="before" class="vpg-exposure-wait grid place-items-center text-sm text-muted">
			<span class="flex items-center gap-2"><span class="vpg-spin text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-loader-circle " aria-hidden="true"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg></span>Checking what is visible from outside…</span>
		</div>
		<div data-when="after" hidden>
			<div class="flex items-end justify-between">
				<span class="text-[11px] font-semibold uppercase tracking-widest text-muted">Security score</span>
				<span class="text-3xl font-semibold tabular-nums"><span data-fx="swap" data-after="3"><span data-when="before" data-m="view" data-m-n="48" style="--mt:0.8s">48</span><span data-when="after" hidden data-m="view" data-m-n="76" style="--mt:0.8s">76</span></span><span class="text-sm text-muted"> / 100</span></span>
			</div>
			<div class="vpg-meter mt-3">
				<div class="vpg-meter-fill" data-m="view" data-m-w="48%" style="width:0;--mt:0.8s;--me:ease-out;background:var(--rose)"></div>
				<div class="vpg-meter-fill" data-m="view" data-m-w="76%" style="width:0;--mt:0.9s;--me:ease-out;--md:3s;background:var(--flare)"></div>
			</div>
			<ul class="mt-5 space-y-2">
									<li class="rounded-sm border border-line bg-bg px-4 py-3" data-m="view" style="--fo:0;--fy:8px;--mt:0.35s;--md:0.2s">
						<div class="flex items-center gap-3">
							<span class="vpg-sev shrink-0 rounded-sm px-2 py-0.5 text-[11px] font-semibold" style="background:color-mix(in srgb, var(--rose) 12%, var(--ast-global-color-4));color:var(--rose)">High</span>
															<span class="min-w-0 flex-1 text-sm font-semibold" data-fx="swap" data-after="2.5"><span data-when="before">Usernames are public</span><span data-when="after" hidden class="text-muted line-through">Usernames are public</span></span>
								<span class="shrink-0 text-sage" data-m="view" style="--fo:0;--fs:0.5;--me:var(--vp-spring2);--mt:.6s;--md:2.5s"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>
													</div>
													<div class="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted" data-m="view" style="--fo:0;--mt:0.3s;--md:0.8s">
								<span class="min-w-0 flex-1">/?author=1 shows /author/admin/, so attackers know half the login.</span>
								<span class="rounded-sm bg-sage px-3 py-1 font-semibold text-white">Hide author usernames</span>
							</div>
											</li>
									<li class="rounded-sm border border-line bg-bg px-4 py-3" data-m="view" style="--fo:0;--fy:8px;--mt:0.35s;--md:0.3s">
						<div class="flex items-center gap-3">
							<span class="vpg-sev shrink-0 rounded-sm px-2 py-0.5 text-[11px] font-semibold" style="background:color-mix(in srgb, var(--rose) 12%, var(--ast-global-color-4));color:var(--rose)">High</span>
															<span class="min-w-0 flex-1 text-sm font-semibold" data-fx="swap" data-after="3"><span data-when="before">A backup file is downloadable</span><span data-when="after" hidden class="text-muted line-through">A backup file is downloadable</span></span>
								<span class="shrink-0 text-sage" data-m="view" style="--fo:0;--fs:0.5;--me:var(--vp-spring2);--mt:.6s;--md:3s"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>
													</div>
											</li>
									<li class="rounded-sm border border-line bg-bg px-4 py-3" data-m="view" style="--fo:0;--fy:8px;--mt:0.35s;--md:0.4s">
						<div class="flex items-center gap-3">
							<span class="vpg-sev shrink-0 rounded-sm px-2 py-0.5 text-[11px] font-semibold" style="background:color-mix(in srgb, var(--flare) 16%, var(--ast-global-color-4));color:var(--flare)">Medium</span>
															<span class="min-w-0 flex-1 text-sm font-semibold">Debug mode is on</span>
													</div>
											</li>
									<li class="rounded-sm border border-line bg-bg px-4 py-3" data-m="view" style="--fo:0;--fy:8px;--mt:0.35s;--md:0.5s">
						<div class="flex items-center gap-3">
							<span class="vpg-sev shrink-0 rounded-sm px-2 py-0.5 text-[11px] font-semibold" style="background:color-mix(in srgb, var(--flare) 16%, var(--ast-global-color-4));color:var(--flare)">Medium</span>
															<span class="min-w-0 flex-1 text-sm font-semibold">Secure connection not forced</span>
													</div>
											</li>
									<li class="rounded-sm border border-line bg-bg px-4 py-3" data-m="view" style="--fo:0;--fy:8px;--mt:0.35s;--md:0.6s">
						<div class="flex items-center gap-3">
							<span class="vpg-sev shrink-0 rounded-sm px-2 py-0.5 text-[11px] font-semibold" style="background:var(--sage-soft);color:var(--sage)">Low</span>
															<span class="min-w-0 flex-1 text-sm font-semibold">Browser safety headers missing</span>
													</div>
											</li>
							</ul>
			<p class="mt-4 text-xs text-muted">Each finding says what it means and fixes in one click.</p>
		</div>
	</div>
	<p class="mt-3 text-center text-xs text-muted">Made-up example for illustration.</p>
</div>
</div></div>
