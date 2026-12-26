<?php
/**
 * features-security-4 (vp-scope)
 * Used on: features-security
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div style="--radius-sm:4px" class="vp-scope vp-graphic-block wp-block-vulopilot-graphic">
	<div class="vp-scope vp-graphic vp-graphic-alarm-demo"><div class="card overflow-hidden" data-vpg="loop" data-every="11000">
	<div class="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-3.5">
		<div class="flex items-center gap-2.5 text-sm font-semibold"><span class="vpg-bell grid h-7 w-7 place-items-center rounded-sm" style="background:color-mix(in srgb, var(--rose) 14%, var(--ast-global-color-4));color:var(--rose)"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bell-ring " aria-hidden="true"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M22 8c0-2.3-.8-4.3-2-6"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/><path d="M4 2C2.8 3.7 2 5.7 2 8"/></svg></span>Security alerts</div>
		<span class="inline-flex items-center gap-2 text-[11px] text-muted"><span class="vpg-live"></span>Watching · checked every 6 hours</span>
	</div>
	<div class="p-5">
		<ul class="space-y-2.5">
							<li class="vpg-alert flex items-start gap-3 rounded-sm border border-line bg-surface p-3.5" style="--c:var(--rose)" data-m="view">
					<span class="grid h-8 w-8 shrink-0 place-items-center rounded-sm" style="background:color-mix(in srgb, var(--rose) 14%, var(--ast-global-color-4));color:var(--rose)"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-alert " aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg></span>
					<span class="min-w-0 flex-1">
						<span class="block text-sm font-semibold leading-snug">Known vulnerability in Slider Plugin 6.6.12</span>
						<span class="block text-xs text-muted">Fixed in 6.6.20. Update it first.</span>
					</span>
					<span class="flex shrink-0 flex-col items-end gap-1">
						<span class="rounded-sm px-2 py-0.5 text-[11px] font-semibold" style="background:color-mix(in srgb, var(--rose) 14%, var(--ast-global-color-4));color:var(--rose)">Critical</span>
						<span class="vpg-plan is-paid">Paid</span>
					</span>
				</li>
							<li class="vpg-alert flex items-start gap-3 rounded-sm border border-line bg-surface p-3.5" style="--c:var(--flare)" data-m="view">
					<span class="grid h-8 w-8 shrink-0 place-items-center rounded-sm" style="background:color-mix(in srgb, var(--flare) 14%, var(--ast-global-color-4));color:var(--flare)"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-file-diff " aria-hidden="true"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M9 10h6"/><path d="M12 13V7"/><path d="M9 17h6"/></svg></span>
					<span class="min-w-0 flex-1">
						<span class="block text-sm font-semibold leading-snug">Unexpected change to wp-config.php</span>
						<span class="block text-xs text-muted">Changed at 03:12, not by an update.</span>
					</span>
					<span class="flex shrink-0 flex-col items-end gap-1">
						<span class="rounded-sm px-2 py-0.5 text-[11px] font-semibold" style="background:color-mix(in srgb, var(--flare) 14%, var(--ast-global-color-4));color:var(--flare)">High</span>
						<span class="vpg-plan is-paid">Paid</span>
					</span>
				</li>
							<li class="vpg-alert flex items-start gap-3 rounded-sm border border-line bg-surface p-3.5" style="--c:var(--lilac)" data-m="view">
					<span class="grid h-8 w-8 shrink-0 place-items-center rounded-sm" style="background:color-mix(in srgb, var(--lilac) 14%, var(--ast-global-color-4));color:var(--lilac)"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-key-round " aria-hidden="true"><path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/></svg></span>
					<span class="min-w-0 flex-1">
						<span class="block text-sm font-semibold leading-snug">38 password guesses blocked</span>
						<span class="block text-xs text-muted">From 4 addresses, by login protection.</span>
					</span>
					<span class="flex shrink-0 flex-col items-end gap-1">
						<span class="rounded-sm px-2 py-0.5 text-[11px] font-semibold" style="background:color-mix(in srgb, var(--lilac) 14%, var(--ast-global-color-4));color:var(--lilac)">Info</span>
						<span class="vpg-plan ">Free</span>
					</span>
				</li>
					</ul>

		<div class="mt-3 flex items-center gap-3 rounded-sm bg-ink px-4 py-3 text-bg" data-m="view" style="--fo:0;--fx:24px;--mt:0.5s;--md:2.05s">
			<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail " aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>			<span class="min-w-0 flex-1 text-sm"><span class="block font-semibold">Alert emailed to you@yoursite.com</span><span class="block text-xs" style="opacity:.65">Also shown on your dashboard</span></span>
			<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check " aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>		</div>

		<div class="mt-5 text-[11px] font-semibold uppercase tracking-widest text-muted">Incident log</div>
		<ol class="vpg-log mt-2">
							<li class data-m="view" style="--fo:0;--mt:0.4s;--md:2.45s">
					<span class="font-mono text-xs text-muted">03:12</span>
					<span class="text-sm">File change detected</span>
				</li>
							<li class data-m="view" style="--fo:0;--mt:0.4s;--md:2.7s">
					<span class="font-mono text-xs text-muted">03:14</span>
					<span class="text-sm">Alert emailed</span>
				</li>
							<li class="is-done" data-m="view" style="--fo:0;--mt:0.4s;--md:2.95s">
					<span class="font-mono text-xs text-muted">09:40</span>
					<span class="text-sm">Reviewed and restored from backup</span>
				</li>
					</ol>
	</div>
</div>
</div></div>
