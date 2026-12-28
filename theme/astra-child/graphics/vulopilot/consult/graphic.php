<?php
/**
 * consult: the free consultation form. It shows the VuloForm contact form (form 1).
 * Used on: Appearance → Popups → Free consultation (brands/vulopilot/popups/consult.html)
 *
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div class="vp-scope vp-consult" data-vp-consult>
	<div class="relative grid w-full bg-surface md:grid-cols-[0.9fr_1.1fr]">
		<div class="relative hidden overflow-hidden bg-ink p-8 text-bg md:block">
			<div class="vp-blob-c absolute -right-10 -top-10 h-52 w-52 rounded-full bg-sage blur-3xl"></div>
			<div class="vp-blob-d absolute -bottom-12 -left-10 h-52 w-52 rounded-full bg-flare/50 blur-3xl"></div>
			<div class="relative flex h-full flex-col justify-between">
				<div>
					<span class="vp-bob grid h-12 w-12 place-items-center rounded-sm bg-white/10 ring-1 ring-white/20"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-circle-question " aria-hidden="true"><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg></span>
					<h2 class="mt-6 text-3xl font-semibold leading-tight tracking-tight">Got a question?</h2>
					<p class="mt-3 text-white/70">Before you go, ask us anything about your website. Request a free consultation and get a straight answer.</p>
				</div>
				<ul class="mt-8 space-y-2.5 text-sm text-white/80">
												<li class="flex gap-2.5"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-circle2 mt-0.5 shrink-0 text-flare" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/></svg>Free, no obligation</li>
												<li class="flex gap-2.5"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-circle2 mt-0.5 shrink-0 text-flare" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/></svg>Plain-language advice</li>
												<li class="flex gap-2.5"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-circle2 mt-0.5 shrink-0 text-flare" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/></svg>Reply within one business day</li>
											</ul>
			</div>
		</div>
		<div class="p-7 sm:p-9">
			<div class="md:hidden"><h2 class="text-2xl font-semibold tracking-tight">Got a question?</h2><p class="mt-1 text-sm text-muted">Request a free consultation.</p></div>
			<div class="hidden text-sm font-semibold text-sage md:block">Request a free consultation</div>
			<?php echo do_shortcode( '[vuloform id="1"]' ); ?>
		</div>
	</div>
</div>
