<?php
/**
 * features-5 (vm-graphic)
 * Used on: features
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div class="vm-graphic vm-g-diagnostics-list vm-mt-12 vm-rv vm-rv-d10"><div class="vm:card vm:overflow-hidden" data-vm-diaglist>
	<div class="vm:flex vm:items-center vm:justify-between vm:border-b vm:border-line vm:px-5 vm:py-4">
		<span class="vm:text-sm vm:font-medium">Tools → Diagnostics</span>
		<button type="button" data-vm-rerun class="vm:rounded-full vm:border vm:border-line vm:px-3 vm:py-1 vm:text-xs vm:transition-colors vm:hover:border-ink">Run diagnostics again</button>
	</div>
	<ul>
					<li class="vm:flex vm:items-start vm:justify-between vm:gap-4 vm:border-b vm:border-line/70 vm:px-5 vm:py-3 vm:last:border-0" style="opacity:0;transform:translateX(-10px)">
				<span><span class="vm:block vm:text-sm vm:font-medium">Email routing</span><span class="vm:block vm:text-xs vm:text-ink-mute">Mailgun is primary; SMTP is the backup.</span></span>
				<span class="vm:shrink-0 vm:rounded-full vm:px-2.5 vm:py-1 vm:text-[0.68rem] vm:font-medium vm:bg-green-soft vm:text-green">Passed</span>
			</li>
					<li class="vm:flex vm:items-start vm:justify-between vm:gap-4 vm:border-b vm:border-line/70 vm:px-5 vm:py-3 vm:last:border-0" style="opacity:0;transform:translateX(-10px)">
				<span><span class="vm:block vm:text-sm vm:font-medium">wp_mail() delivery</span><span class="vm:block vm:text-xs vm:text-ink-mute">VuloMail handles wp_mail() on this site.</span></span>
				<span class="vm:shrink-0 vm:rounded-full vm:px-2.5 vm:py-1 vm:text-[0.68rem] vm:font-medium vm:bg-green-soft vm:text-green">Passed</span>
			</li>
					<li class="vm:flex vm:items-start vm:justify-between vm:gap-4 vm:border-b vm:border-line/70 vm:px-5 vm:py-3 vm:last:border-0" style="opacity:0;transform:translateX(-10px)">
				<span><span class="vm:block vm:text-sm vm:font-medium">Recent email delivery</span><span class="vm:block vm:text-xs vm:text-ink-mute">Email has been going out, according to the log.</span></span>
				<span class="vm:shrink-0 vm:rounded-full vm:px-2.5 vm:py-1 vm:text-[0.68rem] vm:font-medium vm:bg-green-soft vm:text-green">Passed</span>
			</li>
					<li class="vm:flex vm:items-start vm:justify-between vm:gap-4 vm:border-b vm:border-line/70 vm:px-5 vm:py-3 vm:last:border-0" style="opacity:0;transform:translateX(-10px)">
				<span><span class="vm:block vm:text-sm vm:font-medium">Sender address</span><span class="vm:block vm:text-xs vm:text-ink-mute">A sender email is configured.</span></span>
				<span class="vm:shrink-0 vm:rounded-full vm:px-2.5 vm:py-1 vm:text-[0.68rem] vm:font-medium vm:bg-green-soft vm:text-green">Passed</span>
			</li>
					<li class="vm:flex vm:items-start vm:justify-between vm:gap-4 vm:border-b vm:border-line/70 vm:px-5 vm:py-3 vm:last:border-0" style="opacity:0;transform:translateX(-10px)">
				<span><span class="vm:block vm:text-sm vm:font-medium">Sender domain DNS</span><span class="vm:block vm:text-xs vm:text-ink-mute">SPF found. No DMARC record published.</span></span>
				<span class="vm:shrink-0 vm:rounded-full vm:px-2.5 vm:py-1 vm:text-[0.68rem] vm:font-medium vm:bg-amber-soft vm:text-amber-ink">Needs attention</span>
			</li>
					<li class="vm:flex vm:items-start vm:justify-between vm:gap-4 vm:border-b vm:border-line/70 vm:px-5 vm:py-3 vm:last:border-0" style="opacity:0;transform:translateX(-10px)">
				<span><span class="vm:block vm:text-sm vm:font-medium">Other email plugins</span><span class="vm:block vm:text-xs vm:text-ink-mute">No other delivery plugin is active.</span></span>
				<span class="vm:shrink-0 vm:rounded-full vm:px-2.5 vm:py-1 vm:text-[0.68rem] vm:font-medium vm:bg-green-soft vm:text-green">Passed</span>
			</li>
					<li class="vm:flex vm:items-start vm:justify-between vm:gap-4 vm:border-b vm:border-line/70 vm:px-5 vm:py-3 vm:last:border-0" style="opacity:0;transform:translateX(-10px)">
				<span><span class="vm:block vm:text-sm vm:font-medium">SMS routing</span><span class="vm:block vm:text-xs vm:text-ink-mute">Twilio is the primary gateway.</span></span>
				<span class="vm:shrink-0 vm:rounded-full vm:px-2.5 vm:py-1 vm:text-[0.68rem] vm:font-medium vm:bg-green-soft vm:text-green">Passed</span>
			</li>
					<li class="vm:flex vm:items-start vm:justify-between vm:gap-4 vm:border-b vm:border-line/70 vm:px-5 vm:py-3 vm:last:border-0" style="opacity:0;transform:translateX(-10px)">
				<span><span class="vm:block vm:text-sm vm:font-medium">Connections</span><span class="vm:block vm:text-xs vm:text-ink-mute">“Old SMTP” has a password that can no longer be read.</span></span>
				<span class="vm:shrink-0 vm:rounded-full vm:px-2.5 vm:py-1 vm:text-[0.68rem] vm:font-medium vm:bg-red-soft vm:text-red">Problem</span>
			</li>
					<li class="vm:flex vm:items-start vm:justify-between vm:gap-4 vm:border-b vm:border-line/70 vm:px-5 vm:py-3 vm:last:border-0" style="opacity:0;transform:translateX(-10px)">
				<span><span class="vm:block vm:text-sm vm:font-medium">Server</span><span class="vm:block vm:text-xs vm:text-ink-mute">PHP, WordPress and encryption support.</span></span>
				<span class="vm:shrink-0 vm:rounded-full vm:px-2.5 vm:py-1 vm:text-[0.68rem] vm:font-medium vm:bg-blue-soft vm:text-blue">Info</span>
			</li>
					<li class="vm:flex vm:items-start vm:justify-between vm:gap-4 vm:border-b vm:border-line/70 vm:px-5 vm:py-3 vm:last:border-0" style="opacity:0;transform:translateX(-10px)">
				<span><span class="vm:block vm:text-sm vm:font-medium">Delivery log</span><span class="vm:block vm:text-xs vm:text-ink-mute">Table present; entries kept for 30 days.</span></span>
				<span class="vm:shrink-0 vm:rounded-full vm:px-2.5 vm:py-1 vm:text-[0.68rem] vm:font-medium vm:bg-green-soft vm:text-green">Passed</span>
			</li>
					<li class="vm:flex vm:items-start vm:justify-between vm:gap-4 vm:border-b vm:border-line/70 vm:px-5 vm:py-3 vm:last:border-0" style="opacity:0;transform:translateX(-10px)">
				<span><span class="vm:block vm:text-sm vm:font-medium">Scheduled tasks</span><span class="vm:block vm:text-xs vm:text-ink-mute">WordPress&#039;s scheduler is running.</span></span>
				<span class="vm:shrink-0 vm:rounded-full vm:px-2.5 vm:py-1 vm:text-[0.68rem] vm:font-medium vm:bg-blue-soft vm:text-blue">Info</span>
			</li>
			</ul>
</div>
</div>
