<?php
/**
 * spf-dkim-dmarc-wordpress-email-deliverability-1 (vm:w-full)
 * Used on: spf-dkim-dmarc-wordpress-email-deliverability
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<table class="vm:w-full vm:min-w-[34rem] vm:border-collapse vm:text-left vm:text-sm">
		<thead><tr class="vm:border-b vm:border-line vm:bg-paper-deep/60"><th scope="col" class="vm:px-4 vm:py-3 vm:font-semibold vm:text-ink">Record</th><th scope="col" class="vm:px-4 vm:py-3 vm:font-semibold vm:text-ink">What it does</th><th scope="col" class="vm:px-4 vm:py-3 vm:font-semibold vm:text-ink">Where it lives</th></tr></thead>
		<tbody>
							<tr class="vm:border-b vm:border-line vm:last:border-0"><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:font-medium vm:text-ink">SPF</td><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:text-ink-soft">Lists the servers allowed to send for your domain</td><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:text-ink-soft">A TXT record on your domain</td></tr>
							<tr class="vm:border-b vm:border-line vm:last:border-0"><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:font-medium vm:text-ink">DKIM</td><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:text-ink-soft">Signs each message so receivers can verify it was not altered</td><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:text-ink-soft">A TXT or CNAME record your provider gives you</td></tr>
							<tr class="vm:border-b vm:border-line vm:last:border-0"><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:font-medium vm:text-ink">DMARC</td><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:text-ink-soft">Tells receivers what to do if SPF or DKIM fails, and sends you reports</td><td class="vm:px-4 vm:py-3 vm:align-top vm:leading-relaxed vm:text-ink-soft">A TXT record at _dmarc.yourdomain</td></tr>
					</tbody>
	</table>
