<?php
/**
 * footer-1 (vp-consult)
 * Used on: footer
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div class="vp-consult fixed inset-0 z-[100] grid place-items-center overflow-y-auto p-4" data-vp-consult aria-hidden="true">
			<div class="absolute inset-0 bg-ink/50 backdrop-blur-sm" data-vp-close></div>
			<div role="dialog" aria-modal="true" aria-labelledby="consult-title" class="vp-consult-box relative grid w-full max-w-3xl overflow-hidden rounded-sm bg-surface shadow-2xl md:grid-cols-[0.9fr_1.1fr]">
				<button type="button" data-vp-close aria-label="Close" class="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-bg/80 text-muted transition hover:text-ink"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x " aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
				<div class="relative hidden overflow-hidden bg-ink p-8 text-bg md:block">
					<div class="vp-blob-c absolute -right-10 -top-10 h-52 w-52 rounded-full bg-sage blur-3xl"></div>
					<div class="vp-blob-d absolute -bottom-12 -left-10 h-52 w-52 rounded-full bg-flare/50 blur-3xl"></div>
					<div class="relative flex h-full flex-col justify-between">
						<div>
							<span class="vp-bob grid h-12 w-12 place-items-center rounded-sm bg-white/10 ring-1 ring-white/20"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-circle-question " aria-hidden="true"><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg></span>
							<h2 id="consult-title" class="mt-6 text-3xl font-semibold leading-tight tracking-tight">Got a question?</h2>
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
					<div class="vp-consult-done hidden h-full min-h-[300px] flex-col items-center justify-center text-center">
						<span class="vp-pop-in grid h-16 w-16 place-items-center rounded-full bg-sage-soft text-sage"><svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-circle2 " aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/></svg></span>
						<h3 class="mt-5 text-2xl font-semibold">Thank you.</h3>
						<p class="mt-2 max-w-xs text-muted">We have your question and will reply soon.</p>
						<button type="button" data-vp-close class="mt-6 rounded-sm bg-ink px-6 py-2.5 text-sm font-semibold text-bg hover:bg-sage">Close</button>
					</div>
					<form class="vp-consult-form space-y-3.5" novalidate>
						<div class="md:hidden"><h2 class="text-2xl font-semibold tracking-tight">Got a question?</h2><p class="mt-1 text-sm text-muted">Request a free consultation.</p></div>
						<div class="hidden text-sm font-semibold text-sage md:block">Request a free consultation</div>
						<div class="grid gap-3.5 sm:grid-cols-2">
							<label class="block text-xs font-semibold">Your name<input name="name" required autocomplete="name" class="mt-1.5 w-full rounded-sm border border-line bg-bg px-4 py-3 text-sm outline-none transition focus:border-sage focus:bg-surface focus:ring-4 focus:ring-sage/10" placeholder="Jane Doe"></label>
							<label class="block text-xs font-semibold">Email<input name="email" type="email" required autocomplete="email" class="mt-1.5 w-full rounded-sm border border-line bg-bg px-4 py-3 text-sm outline-none transition focus:border-sage focus:bg-surface focus:ring-4 focus:ring-sage/10" placeholder="jane@company.com"></label>
						</div>
						<label class="block text-xs font-semibold">Website <span class="font-normal text-muted">(optional)</span><input name="site" autocomplete="url" class="mt-1.5 w-full rounded-sm border border-line bg-bg px-4 py-3 text-sm outline-none transition focus:border-sage focus:bg-surface focus:ring-4 focus:ring-sage/10" placeholder="yourwebsite.com"></label>
						<label class="block text-xs font-semibold">Your question<textarea name="question" required rows="4" class="mt-1.5 w-full rounded-sm border border-line bg-bg px-4 py-3 text-sm outline-none transition focus:border-sage focus:bg-surface focus:ring-4 focus:ring-sage/10 resize-none" placeholder="What would you like to know?"></textarea></label>
						<input type="text" name="company_url" tabindex="-1" autocomplete="off" class="hidden" aria-hidden="true">
						<p role="alert" class="vp-consult-err hidden text-sm text-rose"></p>
						<button type="submit" class="group flex w-full items-center justify-center gap-2 rounded-sm bg-sage px-6 py-3.5 font-semibold text-white transition hover:bg-ink disabled:opacity-60"><span class="vp-consult-label">Request free consultation</span><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-send transition group-hover:translate-x-0.5" aria-hidden="true"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/></svg></button>
						<p class="text-center text-xs text-muted">We only use your details to reply to this request.</p>
					</form>
				</div>
			</div>
		</div>
