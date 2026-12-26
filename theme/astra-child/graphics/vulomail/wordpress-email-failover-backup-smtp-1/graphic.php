<?php
/**
 * wordpress-email-failover-backup-smtp-1 (vm:w-full)
 * Used on: wordpress-email-failover-backup-smtp
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<table class="vm:w-full vm:min-w-[34rem] vm:border-collapse vm:text-left vm:text-sm">
		<thead><tr class="vm:border-b vm:border-line vm:bg-paper-deep/60"><th scope="col" class="vm:px-4 vm:py-3 vm:font-semibold vm:text-ink">Tier</th><th scope="col" class="vm:px-4 vm:py-3 vm:font-semibold vm:text-ink">What it is</th><th scope="col" class="vm:px-4 vm:py-3 vm:font-semibold vm:text-ink">When it runs</th></tr></thead>
		<tbody>
							<tr class="vm:border-b vm:border-line vm:last:border-0"><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:font-medium vm:text-ink">Primary</td><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:text-ink-soft">Your main provider, such as SendGrid or Postmark</td><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:text-ink-soft">Every message</td></tr>
							<tr class="vm:border-b vm:border-line vm:last:border-0"><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:font-medium vm:text-ink">Backup</td><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:text-ink-soft">A second provider or SMTP account</td><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:text-ink-soft">When the primary reports a failure</td></tr>
							<tr class="vm:border-b vm:border-line vm:last:border-0"><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:font-medium vm:text-ink">Last resort</td><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:text-ink-soft">WordPress&#039;s default mailer</td><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:text-ink-soft">When both fail, if enabled</td></tr>
					</tbody>
	</table>
