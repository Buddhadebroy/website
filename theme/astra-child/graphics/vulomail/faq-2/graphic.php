<?php
/**
 * faq-2 (vm-graphic)
 * Used on: faq
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div class="vm-graphic vm-g-faq-explorer"><div data-vm-faqx>
	<div class="vm:flex vm:flex-col vm:gap-4 vm:sm:flex-row vm:sm:items-center vm:sm:justify-between">
		<div class="vm:flex vm:flex-wrap vm:gap-1">
							<button type="button" data-vm-cat="All" class="vm:relative vm:rounded-full vm:px-4 vm:py-2 vm:text-sm vm:transition-colors vm:text-paper"><span class="vm-seg-bg vm:absolute vm:inset-0 vm:rounded-full vm:bg-ink"></span><span class="vm:relative">All</span></button>
							<button type="button" data-vm-cat="Basics" class="vm:relative vm:rounded-full vm:px-4 vm:py-2 vm:text-sm vm:transition-colors vm:text-ink-soft vm:hover:text-ink"><span class="vm:relative">Basics</span></button>
							<button type="button" data-vm-cat="Delivery" class="vm:relative vm:rounded-full vm:px-4 vm:py-2 vm:text-sm vm:transition-colors vm:text-ink-soft vm:hover:text-ink"><span class="vm:relative">Delivery</span></button>
							<button type="button" data-vm-cat="Security" class="vm:relative vm:rounded-full vm:px-4 vm:py-2 vm:text-sm vm:transition-colors vm:text-ink-soft vm:hover:text-ink"><span class="vm:relative">Security</span></button>
							<button type="button" data-vm-cat="SMS" class="vm:relative vm:rounded-full vm:px-4 vm:py-2 vm:text-sm vm:transition-colors vm:text-ink-soft vm:hover:text-ink"><span class="vm:relative">SMS</span></button>
							<button type="button" data-vm-cat="Data" class="vm:relative vm:rounded-full vm:px-4 vm:py-2 vm:text-sm vm:transition-colors vm:text-ink-soft vm:hover:text-ink"><span class="vm:relative">Data</span></button>
					</div>
		<label class="vm:flex vm:h-11 vm:items-center vm:gap-2 vm:rounded-full vm:border vm:border-line vm:bg-surface vm:px-4 vm:text-sm vm:focus-within:border-ink vm:sm:w-72"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search vm:h-4 vm:w-4 vm:text-ink-mute" aria-hidden="true"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg><input data-vm-q placeholder="Search questions" class="vm:w-full vm:bg-transparent vm:outline-none vm:placeholder:text-ink-mute"></label>
	</div>
	<ul class="vm:mt-10 vm:divide-y vm:divide-line vm:border-y vm:border-line">
					<li data-cat="Basics" data-text="does activating vulomail change how my site sends email?no. nothing changes until you add a connection and set it as primary. until then wordpress sends exactly as it did before.">
				<button type="button" aria-expanded="true" class="vm:group vm:flex vm:w-full vm:items-start vm:justify-between vm:gap-6 vm:py-6 vm:text-left">
					<span><span class="vm:eyebrow vm:text-ink-mute">Basics</span><span class="vm:mt-1 vm:block vm:text-lg vm:font-medium vm:transition-colors vm:group-hover:text-red vm:sm:text-xl">Does activating VuloMail change how my site sends email?</span></span>
					<span class="vm-faq-plus vm:mt-4 vm:grid vm:h-8 vm:w-8 vm:shrink-0 vm:place-items-center vm:rounded-full vm:border vm:border-line-strong" style="transform:rotate(45deg);background-color:var(--ink);color:var(--paper)"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-4 vm:w-4" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg></span>
				</button>
				<div class="vm:overflow-hidden"><p class="vm:max-w-3xl vm:pb-7 vm:leading-relaxed vm:text-ink-soft">No. Nothing changes until you add a connection and set it as primary. Until then WordPress sends exactly as it did before.</p></div>
			</li>
					<li data-cat="Basics" data-text="do i need a vulolabs account or a paid plan?no. vulomail is free, has no pro edition, and contacts no vulolabs server. you use email and sms providers you already have.">
				<button type="button" aria-expanded="false" class="vm:group vm:flex vm:w-full vm:items-start vm:justify-between vm:gap-6 vm:py-6 vm:text-left">
					<span><span class="vm:eyebrow vm:text-ink-mute">Basics</span><span class="vm:mt-1 vm:block vm:text-lg vm:font-medium vm:transition-colors vm:group-hover:text-red vm:sm:text-xl">Do I need a VuloLabs account or a paid plan?</span></span>
					<span class="vm-faq-plus vm:mt-4 vm:grid vm:h-8 vm:w-8 vm:shrink-0 vm:place-items-center vm:rounded-full vm:border vm:border-line-strong" style="background-color:var(--surface);color:var(--ink)"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-4 vm:w-4" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg></span>
				</button>
				<div class="vm:overflow-hidden" hidden><p class="vm:max-w-3xl vm:pb-7 vm:leading-relaxed vm:text-ink-soft">No. VuloMail is free, has no Pro edition, and contacts no VuloLabs server. You use email and SMS providers you already have.</p></div>
			</li>
					<li data-cat="Basics" data-text="which emails does it cover?everything sent with wordpress&#039;s standard wp_mail() function: password resets, new-user emails, comment notifications, woocommerce order emails, contact form notifications and emails from most plugins. a plugin that talks to an email service directly, without wp_mail(), is not affected.">
				<button type="button" aria-expanded="false" class="vm:group vm:flex vm:w-full vm:items-start vm:justify-between vm:gap-6 vm:py-6 vm:text-left">
					<span><span class="vm:eyebrow vm:text-ink-mute">Basics</span><span class="vm:mt-1 vm:block vm:text-lg vm:font-medium vm:transition-colors vm:group-hover:text-red vm:sm:text-xl">Which emails does it cover?</span></span>
					<span class="vm-faq-plus vm:mt-4 vm:grid vm:h-8 vm:w-8 vm:shrink-0 vm:place-items-center vm:rounded-full vm:border vm:border-line-strong" style="background-color:var(--surface);color:var(--ink)"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-4 vm:w-4" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg></span>
				</button>
				<div class="vm:overflow-hidden" hidden><p class="vm:max-w-3xl vm:pb-7 vm:leading-relaxed vm:text-ink-soft">Everything sent with WordPress&#039;s standard wp_mail() function: password resets, new-user emails, comment notifications, WooCommerce order emails, contact form notifications and emails from most plugins. A plugin that talks to an email service directly, without wp_mail(), is not affected.</p></div>
			</li>
					<li data-cat="Basics" data-text="what do i need to run it?wordpress 6.4 or newer, php 7.4 or newer, an administrator account, and an email account: any smtp server, one of 22 email apis such as sendgrid, postmark or resend, or a one-click preset such as gmail, microsoft 365 or amazon ses. an sms provider and woocommerce are optional.">
				<button type="button" aria-expanded="false" class="vm:group vm:flex vm:w-full vm:items-start vm:justify-between vm:gap-6 vm:py-6 vm:text-left">
					<span><span class="vm:eyebrow vm:text-ink-mute">Basics</span><span class="vm:mt-1 vm:block vm:text-lg vm:font-medium vm:transition-colors vm:group-hover:text-red vm:sm:text-xl">What do I need to run it?</span></span>
					<span class="vm-faq-plus vm:mt-4 vm:grid vm:h-8 vm:w-8 vm:shrink-0 vm:place-items-center vm:rounded-full vm:border vm:border-line-strong" style="background-color:var(--surface);color:var(--ink)"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-4 vm:w-4" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg></span>
				</button>
				<div class="vm:overflow-hidden" hidden><p class="vm:max-w-3xl vm:pb-7 vm:leading-relaxed vm:text-ink-soft">WordPress 6.4 or newer, PHP 7.4 or newer, an administrator account, and an email account: any SMTP server, one of 22 email APIs such as SendGrid, Postmark or Resend, or a one-click preset such as Gmail, Microsoft 365 or Amazon SES. An SMS provider and WooCommerce are optional.</p></div>
			</li>
					<li data-cat="Delivery" data-text="does “sent” mean the email was delivered?it means your provider accepted it. delivery to the inbox is reported in your provider&#039;s own dashboard, and you can look the message up there using the provider id in the log entry.">
				<button type="button" aria-expanded="false" class="vm:group vm:flex vm:w-full vm:items-start vm:justify-between vm:gap-6 vm:py-6 vm:text-left">
					<span><span class="vm:eyebrow vm:text-ink-mute">Delivery</span><span class="vm:mt-1 vm:block vm:text-lg vm:font-medium vm:transition-colors vm:group-hover:text-red vm:sm:text-xl">Does “Sent” mean the email was delivered?</span></span>
					<span class="vm-faq-plus vm:mt-4 vm:grid vm:h-8 vm:w-8 vm:shrink-0 vm:place-items-center vm:rounded-full vm:border vm:border-line-strong" style="background-color:var(--surface);color:var(--ink)"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-4 vm:w-4" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg></span>
				</button>
				<div class="vm:overflow-hidden" hidden><p class="vm:max-w-3xl vm:pb-7 vm:leading-relaxed vm:text-ink-soft">It means your provider accepted it. Delivery to the inbox is reported in your provider&#039;s own dashboard, and you can look the message up there using the Provider ID in the log entry.</p></div>
			</li>
					<li data-cat="Delivery" data-text="will a customer get the same email twice when the backup is used?normally no: the backup is only tried when the primary reports a failure. in the rare case where a provider accepts a message but reports an error, the backup would send it again.">
				<button type="button" aria-expanded="false" class="vm:group vm:flex vm:w-full vm:items-start vm:justify-between vm:gap-6 vm:py-6 vm:text-left">
					<span><span class="vm:eyebrow vm:text-ink-mute">Delivery</span><span class="vm:mt-1 vm:block vm:text-lg vm:font-medium vm:transition-colors vm:group-hover:text-red vm:sm:text-xl">Will a customer get the same email twice when the backup is used?</span></span>
					<span class="vm-faq-plus vm:mt-4 vm:grid vm:h-8 vm:w-8 vm:shrink-0 vm:place-items-center vm:rounded-full vm:border vm:border-line-strong" style="background-color:var(--surface);color:var(--ink)"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-4 vm:w-4" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg></span>
				</button>
				<div class="vm:overflow-hidden" hidden><p class="vm:max-w-3xl vm:pb-7 vm:leading-relaxed vm:text-ink-soft">Normally no: the backup is only tried when the primary reports a failure. In the rare case where a provider accepts a message but reports an error, the backup would send it again.</p></div>
			</li>
					<li data-cat="Delivery" data-text="what happens when both my primary and backup fail?with “fall back to the wordpress default mailer” on (the default), the email is handed to wordpress as a last resort. switch it off if your host&#039;s mailer is unreliable or your provider must be the only sender for your domain.">
				<button type="button" aria-expanded="false" class="vm:group vm:flex vm:w-full vm:items-start vm:justify-between vm:gap-6 vm:py-6 vm:text-left">
					<span><span class="vm:eyebrow vm:text-ink-mute">Delivery</span><span class="vm:mt-1 vm:block vm:text-lg vm:font-medium vm:transition-colors vm:group-hover:text-red vm:sm:text-xl">What happens when both my primary and backup fail?</span></span>
					<span class="vm-faq-plus vm:mt-4 vm:grid vm:h-8 vm:w-8 vm:shrink-0 vm:place-items-center vm:rounded-full vm:border vm:border-line-strong" style="background-color:var(--surface);color:var(--ink)"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-4 vm:w-4" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg></span>
				</button>
				<div class="vm:overflow-hidden" hidden><p class="vm:max-w-3xl vm:pb-7 vm:leading-relaxed vm:text-ink-soft">With “Fall back to the WordPress default mailer” on (the default), the email is handed to WordPress as a last resort. Switch it off if your host&#039;s mailer is unreliable or your provider must be the only sender for your domain.</p></div>
			</li>
					<li data-cat="Delivery" data-text="my emails are sent but land in spam. why?run tools → diagnostics and read sender domain dns. add any missing spf or dmarc record, check dkim in your provider&#039;s dashboard, and use a sender address on your own domain rather than a free mailbox.">
				<button type="button" aria-expanded="false" class="vm:group vm:flex vm:w-full vm:items-start vm:justify-between vm:gap-6 vm:py-6 vm:text-left">
					<span><span class="vm:eyebrow vm:text-ink-mute">Delivery</span><span class="vm:mt-1 vm:block vm:text-lg vm:font-medium vm:transition-colors vm:group-hover:text-red vm:sm:text-xl">My emails are sent but land in spam. Why?</span></span>
					<span class="vm-faq-plus vm:mt-4 vm:grid vm:h-8 vm:w-8 vm:shrink-0 vm:place-items-center vm:rounded-full vm:border vm:border-line-strong" style="background-color:var(--surface);color:var(--ink)"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-4 vm:w-4" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg></span>
				</button>
				<div class="vm:overflow-hidden" hidden><p class="vm:max-w-3xl vm:pb-7 vm:leading-relaxed vm:text-ink-soft">Run Tools → Diagnostics and read Sender domain DNS. Add any missing SPF or DMARC record, check DKIM in your provider&#039;s dashboard, and use a sender address on your own domain rather than a free mailbox.</p></div>
			</li>
					<li data-cat="Delivery" data-text="another email plugin is installed. is that a problem?two plugins delivering email compete for the same messages. diagnostics lists the ones it recognises. to switch: add the same account as a vulomail connection, set it as primary, send a test, then deactivate the other plugin.">
				<button type="button" aria-expanded="false" class="vm:group vm:flex vm:w-full vm:items-start vm:justify-between vm:gap-6 vm:py-6 vm:text-left">
					<span><span class="vm:eyebrow vm:text-ink-mute">Delivery</span><span class="vm:mt-1 vm:block vm:text-lg vm:font-medium vm:transition-colors vm:group-hover:text-red vm:sm:text-xl">Another email plugin is installed. Is that a problem?</span></span>
					<span class="vm-faq-plus vm:mt-4 vm:grid vm:h-8 vm:w-8 vm:shrink-0 vm:place-items-center vm:rounded-full vm:border vm:border-line-strong" style="background-color:var(--surface);color:var(--ink)"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-4 vm:w-4" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg></span>
				</button>
				<div class="vm:overflow-hidden" hidden><p class="vm:max-w-3xl vm:pb-7 vm:leading-relaxed vm:text-ink-soft">Two plugins delivering email compete for the same messages. Diagnostics lists the ones it recognises. To switch: add the same account as a VuloMail connection, set it as primary, send a test, then deactivate the other plugin.</p></div>
			</li>
					<li data-cat="Security" data-text="where are my passwords stored?in your wordpress database, encrypted with libsodium. they are never shown again (only dots and the last four characters) and never sent anywhere except to the provider they belong to.">
				<button type="button" aria-expanded="false" class="vm:group vm:flex vm:w-full vm:items-start vm:justify-between vm:gap-6 vm:py-6 vm:text-left">
					<span><span class="vm:eyebrow vm:text-ink-mute">Security</span><span class="vm:mt-1 vm:block vm:text-lg vm:font-medium vm:transition-colors vm:group-hover:text-red vm:sm:text-xl">Where are my passwords stored?</span></span>
					<span class="vm-faq-plus vm:mt-4 vm:grid vm:h-8 vm:w-8 vm:shrink-0 vm:place-items-center vm:rounded-full vm:border vm:border-line-strong" style="background-color:var(--surface);color:var(--ink)"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-4 vm:w-4" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg></span>
				</button>
				<div class="vm:overflow-hidden" hidden><p class="vm:max-w-3xl vm:pb-7 vm:leading-relaxed vm:text-ink-soft">In your WordPress database, encrypted with libsodium. They are never shown again (only dots and the last four characters) and never sent anywhere except to the provider they belong to.</p></div>
			</li>
					<li data-cat="Security" data-text="why does a connection suddenly say “incomplete”?either a required detail is empty, or a saved key can no longer be read. the second happens when the security keys in wp-config.php change, for example after a migration. edit the connection and enter the key again.">
				<button type="button" aria-expanded="false" class="vm:group vm:flex vm:w-full vm:items-start vm:justify-between vm:gap-6 vm:py-6 vm:text-left">
					<span><span class="vm:eyebrow vm:text-ink-mute">Security</span><span class="vm:mt-1 vm:block vm:text-lg vm:font-medium vm:transition-colors vm:group-hover:text-red vm:sm:text-xl">Why does a connection suddenly say “Incomplete”?</span></span>
					<span class="vm-faq-plus vm:mt-4 vm:grid vm:h-8 vm:w-8 vm:shrink-0 vm:place-items-center vm:rounded-full vm:border vm:border-line-strong" style="background-color:var(--surface);color:var(--ink)"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-4 vm:w-4" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg></span>
				</button>
				<div class="vm:overflow-hidden" hidden><p class="vm:max-w-3xl vm:pb-7 vm:leading-relaxed vm:text-ink-soft">Either a required detail is empty, or a saved key can no longer be read. The second happens when the security keys in wp-config.php change, for example after a migration. Edit the connection and enter the key again.</p></div>
			</li>
					<li data-cat="Security" data-text="does vulomail send my data anywhere?only to the providers you connect, and only the messages sent through them. it has no tracking and the delivery log never leaves your site.">
				<button type="button" aria-expanded="false" class="vm:group vm:flex vm:w-full vm:items-start vm:justify-between vm:gap-6 vm:py-6 vm:text-left">
					<span><span class="vm:eyebrow vm:text-ink-mute">Security</span><span class="vm:mt-1 vm:block vm:text-lg vm:font-medium vm:transition-colors vm:group-hover:text-red vm:sm:text-xl">Does VuloMail send my data anywhere?</span></span>
					<span class="vm-faq-plus vm:mt-4 vm:grid vm:h-8 vm:w-8 vm:shrink-0 vm:place-items-center vm:rounded-full vm:border vm:border-line-strong" style="background-color:var(--surface);color:var(--ink)"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-4 vm:w-4" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg></span>
				</button>
				<div class="vm:overflow-hidden" hidden><p class="vm:max-w-3xl vm:pb-7 vm:leading-relaxed vm:text-ink-soft">Only to the providers you connect, and only the messages sent through them. It has no tracking and the delivery log never leaves your site.</p></div>
			</li>
					<li data-cat="SMS" data-text="can i use it for marketing text messages?vulomail sends what your site asks it to. you are responsible for having your recipients&#039; consent and for the rules on text messages in your country.">
				<button type="button" aria-expanded="false" class="vm:group vm:flex vm:w-full vm:items-start vm:justify-between vm:gap-6 vm:py-6 vm:text-left">
					<span><span class="vm:eyebrow vm:text-ink-mute">SMS</span><span class="vm:mt-1 vm:block vm:text-lg vm:font-medium vm:transition-colors vm:group-hover:text-red vm:sm:text-xl">Can I use it for marketing text messages?</span></span>
					<span class="vm-faq-plus vm:mt-4 vm:grid vm:h-8 vm:w-8 vm:shrink-0 vm:place-items-center vm:rounded-full vm:border vm:border-line-strong" style="background-color:var(--surface);color:var(--ink)"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-4 vm:w-4" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg></span>
				</button>
				<div class="vm:overflow-hidden" hidden><p class="vm:max-w-3xl vm:pb-7 vm:leading-relaxed vm:text-ink-soft">VuloMail sends what your site asks it to. You are responsible for having your recipients&#039; consent and for the rules on text messages in your country.</p></div>
			</li>
					<li data-cat="SMS" data-text="why was my text message rejected for an invalid number?numbers should be in international format, like +14155550123. if your customers enter numbers without a country code, set a default country code under settings → sms.">
				<button type="button" aria-expanded="false" class="vm:group vm:flex vm:w-full vm:items-start vm:justify-between vm:gap-6 vm:py-6 vm:text-left">
					<span><span class="vm:eyebrow vm:text-ink-mute">SMS</span><span class="vm:mt-1 vm:block vm:text-lg vm:font-medium vm:transition-colors vm:group-hover:text-red vm:sm:text-xl">Why was my text message rejected for an invalid number?</span></span>
					<span class="vm-faq-plus vm:mt-4 vm:grid vm:h-8 vm:w-8 vm:shrink-0 vm:place-items-center vm:rounded-full vm:border vm:border-line-strong" style="background-color:var(--surface);color:var(--ink)"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-4 vm:w-4" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg></span>
				</button>
				<div class="vm:overflow-hidden" hidden><p class="vm:max-w-3xl vm:pb-7 vm:leading-relaxed vm:text-ink-soft">Numbers should be in international format, like +14155550123. If your customers enter numbers without a country code, set a Default country code under Settings → SMS.</p></div>
			</li>
					<li data-cat="SMS" data-text="how long can a text message be?up to 1,530 characters. a text over 160 plain characters is billed as two or more messages, and emoji or non-latin scripts lower that to 70. every alert template shows its placeholders so you can keep messages short.">
				<button type="button" aria-expanded="false" class="vm:group vm:flex vm:w-full vm:items-start vm:justify-between vm:gap-6 vm:py-6 vm:text-left">
					<span><span class="vm:eyebrow vm:text-ink-mute">SMS</span><span class="vm:mt-1 vm:block vm:text-lg vm:font-medium vm:transition-colors vm:group-hover:text-red vm:sm:text-xl">How long can a text message be?</span></span>
					<span class="vm-faq-plus vm:mt-4 vm:grid vm:h-8 vm:w-8 vm:shrink-0 vm:place-items-center vm:rounded-full vm:border vm:border-line-strong" style="background-color:var(--surface);color:var(--ink)"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-4 vm:w-4" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg></span>
				</button>
				<div class="vm:overflow-hidden" hidden><p class="vm:max-w-3xl vm:pb-7 vm:leading-relaxed vm:text-ink-soft">Up to 1,530 characters. A text over 160 plain characters is billed as two or more messages, and emoji or non-Latin scripts lower that to 70. Every alert template shows its placeholders so you can keep messages short.</p></div>
			</li>
					<li data-cat="Data" data-text="what happens to my data if i uninstall?deactivating never deletes anything. when you delete the plugin, your data is kept by default. choose settings → data → delete everything first if you want the table, settings and connections removed.">
				<button type="button" aria-expanded="false" class="vm:group vm:flex vm:w-full vm:items-start vm:justify-between vm:gap-6 vm:py-6 vm:text-left">
					<span><span class="vm:eyebrow vm:text-ink-mute">Data</span><span class="vm:mt-1 vm:block vm:text-lg vm:font-medium vm:transition-colors vm:group-hover:text-red vm:sm:text-xl">What happens to my data if I uninstall?</span></span>
					<span class="vm-faq-plus vm:mt-4 vm:grid vm:h-8 vm:w-8 vm:shrink-0 vm:place-items-center vm:rounded-full vm:border vm:border-line-strong" style="background-color:var(--surface);color:var(--ink)"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus vm:h-4 vm:w-4" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg></span>
				</button>
				<div class="vm:overflow-hidden" hidden><p class="vm:max-w-3xl vm:pb-7 vm:leading-relaxed vm:text-ink-soft">Deactivating never deletes anything. When you delete the plugin, your data is kept by default. Choose Settings → Data → Delete everything first if you want the table, settings and connections removed.</p></div>
			</li>
				</ul>
	<template data-vm-none-tpl><li class="vm:py-12 vm:text-center vm:text-ink-mute" data-vm-none>No questions match “<span></span>”.</li></template>
</div>
</div>
