<?php
/**
 * problems-website-health-issues-1 (vp-scope)
 * Used on: problems-website-health-issues
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div style="--radius-sm:4px" class="vp-scope vp-graphic-block wp-block-vulopilot-graphic">
	<div class="vp-scope vp-graphic vp-graphic-website-health-issues-1"><div class="card vpx vpx-hero" data-vpg="loop" data-every="13000"><div class="vpx-head"><div class="vpx-title"><span class="vpx-ic"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bell-ring " aria-hidden="true"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M22 8c0-2.3-.8-4.3-2-6"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/><path d="M4 2C2.8 3.7 2 5.7 2 8"/></svg></span>What is wrong right now</div><span class="vpx-path">Health</span></div><div class="vpx-body"><div class="vpx-log" style="gap:8px">
		<div class="vpx-line" style="border-left:3px solid var(--rose)" data-m="view">
		<div class="vpx-row"><span style="color:var(--rose);display:inline-flex"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-x " aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg></span><b class="vpx-grow vpx-trunc">Contact form is not sending</b><span class="vpx-small vpx-muted">Now</span></div>
		<div class="vpx-small vpx-muted" style="margin-top:4px;padding-left:24px">Mail is rejected by your host. Switch to SMTP to fix.</div>
	</div>
		<div class="vpx-line" style="border-left:3px solid var(--rose)" data-m="view">
		<div class="vpx-row"><span style="color:var(--rose);display:inline-flex"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-database " aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg></span><b class="vpx-grow vpx-trunc">Backups failing for 6 days</b><span class="vpx-small vpx-muted">6 days</span></div>
		<div class="vpx-small vpx-muted" style="margin-top:4px;padding-left:24px">Storage full. 3 old backups can go.</div>
	</div>
		<div class="vpx-line" style="border-left:3px solid var(--lilac)" data-m="view">
		<div class="vpx-row"><span style="color:var(--lilac);display:inline-flex"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-alert-triangle " aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg></span><b class="vpx-grow vpx-trunc">White screen on /shop/ for some visitors</b><span class="vpx-small vpx-muted">2 days</span></div>
		<div class="vpx-small vpx-muted" style="margin-top:4px;padding-left:24px">PHP memory limit hit. Raise to 256 MB.</div>
	</div>
		<div class="vpx-line" style="border-left:3px solid var(--lilac)" data-m="view">
		<div class="vpx-row"><span style="color:var(--lilac);display:inline-flex"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock " aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg></span><b class="vpx-grow vpx-trunc">Scheduled posts not publishing</b><span class="vpx-small vpx-muted">1 day</span></div>
		<div class="vpx-small vpx-muted" style="margin-top:4px;padding-left:24px">WP-Cron is not running.</div>
	</div>
	</div>
</div><div class="vpx-foot"><span class="vpx-foot-ic"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-stethoscope " aria-hidden="true"><path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/></svg></span><span>Each alert says what broke, why, and the fix.</span></div></div></div></div>
