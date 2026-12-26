<?php
/**
 * features-3 (vm-graphic)
 * Used on: features
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div class="vm-graphic vm-g-dashboard-mock vm-mt-12 vm-rv vm-rv-d10"><div class="vm:card vm:overflow-hidden vm:p-6" data-vm-dash>
	<div class="vm:flex vm:flex-wrap vm:items-center vm:justify-between vm:gap-3">
		<div><p class="vm:eyebrow vm:text-ink-mute">Dashboard</p><p class="vm:display vm:mt-1 vm:text-3xl">Delivery</p></div>
		<div class="vm:inline-flex vm:rounded-full vm:border vm:border-line vm:bg-paper vm:p-1">
							<button type="button" data-vm-days="7" class="vm:relative vm:rounded-full vm:px-3 vm:py-1 vm:text-xs vm:bg-ink vm:text-paper"><span class="vm:relative">7D</span></button>
							<button type="button" data-vm-days="30" class="vm:relative vm:rounded-full vm:px-3 vm:py-1 vm:text-xs vm:text-ink-soft"><span class="vm:relative">30D</span></button>
							<button type="button" data-vm-days="90" class="vm:relative vm:rounded-full vm:px-3 vm:py-1 vm:text-xs vm:text-ink-soft"><span class="vm:relative">90D</span></button>
					</div>
	</div>
	<div class="vm:mt-6 vm:grid vm:grid-cols-4 vm:gap-3 vm:text-center">
					<div class="vm:rounded-xl vm:bg-paper vm:p-3"><p class="vm:h-2 vm:w-2 vm:rounded-full vm:bg-green vm:mx-auto"></p><p class="vm:mt-2 vm:text-[0.68rem] vm:text-ink-mute">Emails sent</p></div>
					<div class="vm:rounded-xl vm:bg-paper vm:p-3"><p class="vm:h-2 vm:w-2 vm:rounded-full vm:bg-red vm:mx-auto"></p><p class="vm:mt-2 vm:text-[0.68rem] vm:text-ink-mute">Emails failed</p></div>
					<div class="vm:rounded-xl vm:bg-paper vm:p-3"><p class="vm:h-2 vm:w-2 vm:rounded-full vm:bg-green vm:mx-auto"></p><p class="vm:mt-2 vm:text-[0.68rem] vm:text-ink-mute">SMS sent</p></div>
					<div class="vm:rounded-xl vm:bg-paper vm:p-3"><p class="vm:h-2 vm:w-2 vm:rounded-full vm:bg-red vm:mx-auto"></p><p class="vm:mt-2 vm:text-[0.68rem] vm:text-ink-mute">SMS failed</p></div>
			</div>
	<div class="vm:mt-6 vm:flex vm:h-40 vm:items-end vm:gap-1.5" data-vm-bars></div>
	<p class="vm:mt-4 vm:text-xs vm:text-ink-mute">Illustration. Your dashboard shows your own site’s totals for the period.</p>
</div>
</div>
