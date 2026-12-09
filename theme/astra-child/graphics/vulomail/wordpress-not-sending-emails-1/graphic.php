<?php
/**
 * wordpress-not-sending-emails-1 (vm:w-full)
 * Used on: wordpress-not-sending-emails
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<table class="vm:w-full vm:min-w-[34rem] vm:border-collapse vm:text-left vm:text-sm">
		<thead><tr class="vm:border-b vm:border-line vm:bg-paper-deep/60"><th scope="col" class="vm:px-4 vm:py-3 vm:font-semibold vm:text-ink">What you see</th><th scope="col" class="vm:px-4 vm:py-3 vm:font-semibold vm:text-ink">Most likely cause</th><th scope="col" class="vm:px-4 vm:py-3 vm:font-semibold vm:text-ink">First thing to try</th></tr></thead>
		<tbody>
							<tr class="vm:border-b vm:border-line vm:last:border-0"><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:font-medium vm:text-ink">No email at all, no error</td><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:text-ink-soft">Host blocks PHP mail</td><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:text-ink-soft">Connect SMTP or an email API</td></tr>
							<tr class="vm:border-b vm:border-line vm:last:border-0"><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:font-medium vm:text-ink">Arrives in spam</td><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:text-ink-soft">Missing SPF, DKIM or DMARC</td><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:text-ink-soft">Run a DNS check on your sending domain</td></tr>
							<tr class="vm:border-b vm:border-line vm:last:border-0"><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:font-medium vm:text-ink">Connection or timeout error</td><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:text-ink-soft">Blocked port or wrong host</td><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:text-ink-soft">Switch to port 587 or 465</td></tr>
							<tr class="vm:border-b vm:border-line vm:last:border-0"><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:font-medium vm:text-ink">Authentication failed</td><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:text-ink-soft">Wrong or normal password</td><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:text-ink-soft">Create an app password or API key</td></tr>
							<tr class="vm:border-b vm:border-line vm:last:border-0"><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:font-medium vm:text-ink">Only some emails send</td><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:text-ink-soft">A plugin bypasses wp_mail()</td><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:text-ink-soft">Review that plugin&#039;s mail settings</td></tr>
					</tbody>
	</table>
