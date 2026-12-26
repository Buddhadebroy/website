<?php
/**
 * providers-2 (vm-graphic)
 * Used on: providers
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div class="vm-graphic vm-g-provider-explorer"><div data-vm-providers>
	<div class="vm:flex vm:flex-wrap vm:items-center vm:justify-between vm:gap-4">
		<div class="vm:max-w-full vm:overflow-x-auto">
			<div class="vm:inline-flex vm:rounded-full vm:border vm:border-line vm:bg-surface vm:p-1" data-vm-seg>
									<button type="button" data-vm-filter="all" class="vm:relative vm:rounded-full vm:px-4 vm:py-2 vm:text-sm vm:transition-colors vm:text-paper"><span class="vm-seg-bg vm:absolute vm:inset-0 vm:rounded-full vm:bg-ink"></span><span class="vm:relative">All · 45</span></button>
									<button type="button" data-vm-filter="api" class="vm:relative vm:rounded-full vm:px-4 vm:py-2 vm:text-sm vm:transition-colors vm:text-ink-soft vm:hover:text-ink"><span class="vm:relative">Email APIs · 22</span></button>
									<button type="button" data-vm-filter="smtp" class="vm:relative vm:rounded-full vm:px-4 vm:py-2 vm:text-sm vm:transition-colors vm:text-ink-soft vm:hover:text-ink"><span class="vm:relative">SMTP · 19</span></button>
									<button type="button" data-vm-filter="sms" class="vm:relative vm:rounded-full vm:px-4 vm:py-2 vm:text-sm vm:transition-colors vm:text-ink-soft vm:hover:text-ink"><span class="vm:relative">SMS · 4</span></button>
							</div>
		</div>
		<label class="vm:relative vm:w-full vm:sm:w-64">
			<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search vm:pointer-events-none vm:absolute vm:left-4 vm:top-1/2 vm:h-4 vm:w-4 vm:-translate-y-1/2 vm:text-ink-mute" aria-hidden="true"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg>			<span class="vm:sr-only">Search providers</span>
			<input type="search" data-vm-search placeholder="Search providers" class="vm:h-11 vm:w-full vm:rounded-full vm:border vm:border-line vm:bg-surface vm:pl-10 vm:pr-4 vm:text-sm vm:outline-none vm:transition-colors vm:placeholder:text-ink-mute vm:focus:border-ink">
		</label>
	</div>
	<div class="vm:mt-8 vm:grid vm:gap-4 vm:sm:grid-cols-2 vm:lg:grid-cols-3 vm:xl:grid-cols-4" data-vm-cards>
					<button type="button" aria-expanded="false" data-kind="smtp" data-name="smtp" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Any SMTP</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">SMTP</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Any SMTP account. Works with Google Workspace, Microsoft 365, Amazon SES, Zoho and most others.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">SMTP host</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Port</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Encryption</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Username</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Password</li></ul>
						<p class="vm:mt-4 vm:text-xs vm:text-ink-mute">Find it: Your email host or service</p>						<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Uses the PHPMailer bundled with WordPress. Other plugins can still adjust content, but none can redirect the message.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="api" data-name="sendgrid" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Email API</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">SendGrid</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Transactional email over SendGrid&#039;s v3 Mail Send API.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">API key</li></ul>
						<p class="vm:mt-4 vm:text-xs vm:text-ink-mute">Find it: SendGrid → Settings → API Keys (needs “Mail Send”)</p>						<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Success is HTTP 202. The provider&#039;s message id is kept for you to look up later.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="api" data-name="mailgun" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Email API</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Mailgun</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Mailgun&#039;s messages API, in the US or EU region.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">API key</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Sending domain</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Region</li></ul>
						<p class="vm:mt-4 vm:text-xs vm:text-ink-mute">Find it: Mailgun → Sending → Domains</p>						<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">The sending domain is validated as a hostname before it is ever placed in a URL.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="api" data-name="brevo" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Email API</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Brevo</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Brevo&#039;s transactional email API.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">API key (v3)</li></ul>
						<p class="vm:mt-4 vm:text-xs vm:text-ink-mute">Find it: Brevo → SMTP &amp; API</p>						<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Any 2xx response from Brevo counts as accepted.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="api" data-name="postmark" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Email API</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Postmark</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Postmark&#039;s email API with message streams.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Server API token</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Message stream</li></ul>
						<p class="vm:mt-4 vm:text-xs vm:text-ink-mute">Find it: Postmark → your server → API Tokens</p>						<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Postmark reports some failures as HTTP 200, so VuloMail also checks ErrorCode.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="api" data-name="elastic email" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Email API</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Elastic Email</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Elastic Email transactional API.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">API key</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Create one in Elastic Email, under Settings → API.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="api" data-name="mailjet" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Email API</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Mailjet</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Mailjet transactional email API.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">API key</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Secret key</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Find both keys in Mailjet, under Account Settings → API Key Management.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="api" data-name="mailersend" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Email API</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">MailerSend</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">MailerSend transactional email API.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">API token</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Needs the &quot;Email: full access&quot; or &quot;Email: send&quot; permission. Create one in MailerSend, under Settings → API Tokens.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="api" data-name="maileroo" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Email API</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Maileroo</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Maileroo transactional email API.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Sending key</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Open your domain in Maileroo, then its Sending Keys page.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="api" data-name="mailtrap" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Email API</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Mailtrap</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Mailtrap transactional Email Sending API.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">API token</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Create it under Settings → API Tokens, with admin permission on the sending domain.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="api" data-name="mandrill" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Email API</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Mandrill</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Mandrill (Mailchimp Transactional) API.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">API key</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Needs a paid Mailchimp plan with Transactional Email. Create the key under SMTP &amp; API Info.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="api" data-name="netcore email api" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Email API</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Netcore Email API</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Netcore (formerly Pepipost) transactional email API v5.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">API key</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Find it under Settings → Integrations → API.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="api" data-name="resend" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Email API</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Resend</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Resend transactional email API.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">API key</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">A sending-only key is enough.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="api" data-name="sendlayer" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Email API</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">SendLayer</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">SendLayer transactional email API.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">API key</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Find it under Settings → API Keys.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="api" data-name="sparkpost" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Email API</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">SparkPost</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">SparkPost transactional email API.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">API key</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Region (optional)</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">The key is shown only once, when you create it. Pick the US or EU region your account is in.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="api" data-name="smtp2go" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Email API</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">SMTP2GO</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">SMTP2GO transactional email API.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">API key</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Create it under Sending → API Keys, with Email Send enabled.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="api" data-name="zeptomail" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Email API</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">ZeptoMail</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Zoho ZeptoMail transactional email API.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Send mail token</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Generated in your Mail Agent once a domain is verified, under Setup Info → API.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="api" data-name="socketlabs" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Email API</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">SocketLabs</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">SocketLabs Injection API.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Server ID</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">API key</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">The Server ID is the 4- or 5-digit number on your server dashboard. The API key is under Configuration → Key Manager.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="api" data-name="sendpulse" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Email API</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">SendPulse</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">SendPulse SMTP API.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Client ID</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Client secret</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Both are under Account → API → Client credentials.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="api" data-name="bird" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Email API</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Bird</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Bird (formerly MessageBird) email API.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Access key</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Workspace region (optional)</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Create the key under Developers → API keys. The region is the prefix shown with it, such as us1 or eu1.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="api" data-name="mailercloud" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Email API</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Mailercloud</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Mailercloud transactional Email API.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">API key</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Find it under Account → API Integrations.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="api" data-name="sweego" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Email API</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Sweego</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Sweego email and SMS API.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">API key</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">From the Email section of your dashboard. It&#039;s shown only once.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="api" data-name="emailit" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">Email API</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Emailit</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Emailit transactional email API.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">API key</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Create an API-type credential in your Emailit workspace.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="preset" data-name="gmail" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">SMTP preset</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Gmail</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Sends through Google&#039;s SMTP server using an app password.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Gmail address</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">App password</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Needs 2-Step Verification on, and an app password: your normal password won&#039;t work.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="preset" data-name="google workspace" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">SMTP preset</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Google Workspace</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Sends through Google&#039;s SMTP server using an app password.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Gmail address</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">App password</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Needs 2-Step Verification on, and an app password: your normal password won&#039;t work.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="preset" data-name="outlook.com" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">SMTP preset</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Outlook.com</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Sends through Microsoft&#039;s personal-account SMTP server.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Outlook.com address</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Password</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Use an app password if 2-step verification is on, under Advanced security options → App passwords.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="preset" data-name="microsoft 365" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">SMTP preset</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Microsoft 365</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Sends through Microsoft 365&#039;s business SMTP server.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Microsoft 365 address</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Password</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Use an app password if multi-factor authentication is on. Your admin must allow app passwords and SMTP AUTH.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="preset" data-name="zoho mail" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">SMTP preset</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Zoho Mail</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Sends through Zoho Mail&#039;s SMTP server.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Zoho Mail address</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Password</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Use an app-specific password if two-factor authentication is on, under Security → App Passwords.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="preset" data-name="yahoo mail" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">SMTP preset</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Yahoo Mail</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Sends through Yahoo Mail&#039;s SMTP server.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Yahoo address</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">App password</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Needs an app password, from Account Security → External connections. Your normal password won&#039;t work.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="preset" data-name="icloud mail" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">SMTP preset</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">iCloud Mail</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Sends through Apple&#039;s iCloud Mail SMTP server.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">iCloud address</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">App-specific password</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Needs an app-specific password, from Sign-In and Security. Your Apple ID password won&#039;t work.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="preset" data-name="aol mail" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">SMTP preset</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">AOL Mail</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Sends through AOL Mail&#039;s SMTP server.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">AOL address</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">App password</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Needs an app password, from your AOL Account Security page. Your normal password won&#039;t work.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="preset" data-name="yandex mail" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">SMTP preset</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Yandex Mail</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Sends through Yandex Mail&#039;s SMTP server.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Yandex address</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">App password</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Needs an app password, under App passwords. New ones take 2–3 hours to become active.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="preset" data-name="fastmail" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">SMTP preset</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Fastmail</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Sends through Fastmail&#039;s SMTP server.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Fastmail address</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">App password</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Needs an app password, under Settings → Password &amp; Security → App passwords.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="preset" data-name="titan email" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">SMTP preset</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Titan Email</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Sends through Titan Email&#039;s SMTP server.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Titan address</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Password</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Your Titan Email account password.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="preset" data-name="purelymail" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">SMTP preset</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Purelymail</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Sends through Purelymail&#039;s SMTP server.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Purelymail address</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Password</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Your Purelymail account password.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="preset" data-name="migadu" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">SMTP preset</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Migadu</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Sends through Migadu&#039;s SMTP server.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Migadu address</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Password</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Your Migadu mailbox password.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="preset" data-name="namecheap private email" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">SMTP preset</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Namecheap Private Email</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Sends through Namecheap Private Email&#039;s SMTP server.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Private Email address</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Password</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Your Private Email mailbox password.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="preset" data-name="rackspace email" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">SMTP preset</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Rackspace Email</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Sends through Rackspace Email&#039;s SMTP server.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Rackspace Email address</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Password</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Your Rackspace Email mailbox password.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="preset" data-name="amazon ses" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">SMTP preset</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Amazon SES</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Sends through Amazon SES&#039;s SMTP interface.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">AWS region</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">SMTP username</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">SMTP password</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Use SMTP credentials from the SES console, not your AWS access key. The region, such as us-east-1, must be the one SES is verified in.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="preset" data-name="amazon workmail" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">SMTP preset</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Amazon WorkMail</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Sends through Amazon WorkMail&#039;s SMTP server.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">AWS region</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">WorkMail address</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Password</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">The region must match your WorkMail organization&#039;s.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="preset" data-name="cloudflare email sending" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-blue-soft vm:text-blue"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail vm:h-5 vm:w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">SMTP preset</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Cloudflare Email Sending</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Sends through Cloudflare&#039;s Email Sending SMTP relay. Your sending domain must already be onboarded for Email Sending on the account that owns the token.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">API token</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Create the token in the Cloudflare dashboard, under Email → Email Routing → Email Sending.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="sms" data-name="twilio" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-amber-soft vm:text-amber-ink"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-square-text vm:h-5 vm:w-5" aria-hidden="true"><path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/><path d="M7 11h10"/><path d="M7 15h6"/><path d="M7 7h8"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">SMS</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Twilio</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Send from a Twilio number, a sender name, or a Messaging Service.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Account SID</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Auth token</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Sender</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">A sender starting with MG is sent as a Messaging Service SID.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="sms" data-name="vonage" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-amber-soft vm:text-amber-ink"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-square-text vm:h-5 vm:w-5" aria-hidden="true"><path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/><path d="M7 11h10"/><path d="M7 15h6"/><path d="M7 7h8"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">SMS</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Vonage</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Vonage SMS with automatic Unicode for non-Latin text.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">API key</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">API secret</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Sender</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">Vonage answers 200 for rejected messages, so VuloMail reads the per-message status.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="sms" data-name="plivo" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-amber-soft vm:text-amber-ink"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-square-text vm:h-5 vm:w-5" aria-hidden="true"><path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/><path d="M7 11h10"/><path d="M7 15h6"/><path d="M7 7h8"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">SMS</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Plivo</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Plivo&#039;s messaging API.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Auth ID</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Auth token</li><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">Sender</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">The Auth ID is format-checked before it goes into the request URL.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
					<button type="button" aria-expanded="false" data-kind="sms" data-name="clickatell" class="vm:card vm:group vm:relative vm:h-fit vm:overflow-hidden vm:p-5 vm:text-left">
				<div class="vm:flex vm:items-start vm:justify-between">
					<span class="vm:grid vm:h-10 vm:w-10 vm:place-items-center vm:rounded-2xl vm:bg-amber-soft vm:text-amber-ink"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-square-text vm:h-5 vm:w-5" aria-hidden="true"><path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/><path d="M7 11h10"/><path d="M7 15h6"/><path d="M7 7h8"/></svg></span>
					<span class="vm:eyebrow vm:text-ink-mute">SMS</span>
				</div>
				<h3 class="vm:display vm:mt-5 vm:text-2xl">Clickatell</h3>
				<p class="vm:mt-2 vm:text-sm vm:leading-relaxed vm:text-ink-soft">Clickatell&#039;s platform API. Sender is optional.</p>
				<div class="vm-prov-more vm:overflow-hidden" hidden>
					<div class="vm:mt-5 vm:border-t vm:border-dashed vm:border-line-strong vm:pt-5">
						<p class="vm:eyebrow vm:text-ink-mute">What you need</p>
						<ul class="vm:mt-3 vm:flex vm:flex-wrap vm:gap-2"><li class="vm:rounded-full vm:bg-paper-deep vm:px-3 vm:py-1 vm:font-mono vm:text-xs">API key</li></ul>
												<p class="vm:mt-3 vm:rounded-xl vm:bg-paper vm:p-3 vm:text-xs vm:leading-relaxed vm:text-ink-soft">A 202 can still carry a per-message rejection, and VuloMail catches it.</p>					</div>
				</div>
				<span class="vm:mt-5 vm:inline-flex vm:items-center vm:gap-1.5 vm:text-xs vm:font-medium vm:text-ink-soft"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-3.5 vm:w-3.5 vm:transition-transform vm:duration-300" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="vm-prov-label">Details</span></span>
			</button>
			</div>
	<p class="vm:mt-8 vm:rounded-3xl vm:border vm:border-dashed vm:border-line-strong vm:p-8 vm:text-center vm:text-sm vm:text-ink-soft" data-vm-empty hidden>No provider called “<span></span>”. Any service with SMTP access works through the SMTP connection.</p>
</div>
</div>
