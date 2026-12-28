<?php
/**
 * theme-development-for-moodle-1 (pq)
 * Used on: theme-development-for-moodle
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<form class="pq" id="plan" action="/get-a-quote/" method="get" aria-label="Plan your theme" data-fmt="{start}, covering {pages}, on {version}." data-lab="Your theme:" data-svc="Theme development for Moodle">
        <div class="pq-hd"><b>Plan your theme</b><span>Fixed quote</span></div>
        <fieldset class="pq-g" data-g="start" data-empty="a theme" data-single><legend><i>1</i>Start from</legend><div class="pq-c"><button type="button" data-v="a new custom theme" aria-pressed="true">A new theme</button><button type="button" data-v="changes to your current theme" aria-pressed="false">Our current theme</button></div></fieldset><fieldset class="pq-g" data-g="pages" data-empty="every page"><legend><i>2</i>Pages to design</legend><div class="pq-c"><button type="button" data-v="the login page" aria-pressed="false">Login</button><button type="button" data-v="the dashboard" aria-pressed="true">Dashboard</button><button type="button" data-v="course pages" aria-pressed="false">Course page</button><button type="button" data-v="navigation" aria-pressed="false">Navigation</button><button type="button" data-v="certificates" aria-pressed="false">Certificates</button></div></fieldset><fieldset class="pq-g" data-g="version" data-empty="your Moodle version" data-single><legend><i>3</i>Your Moodle</legend><div class="pq-c"><button type="button" data-v="Moodle 4.x" aria-pressed="false">Moodle 4.x</button><button type="button" data-v="Moodle 5.x" aria-pressed="true">Moodle 5.x</button><button type="button" data-v="a version we check together" aria-pressed="false">Not sure</button></div></fieldset>
        <div class="pq-sum" aria-live="polite"><p id="pq-line"><b>Your theme:</b> …</p>
          <ul><li>Built on Moodle standards</li><li>No core changes</li><li>Tested on real devices</li><li>Handed over with docs</li></ul></div>
        <div class="pq-cta"><a class="btn btn-p" id="pq-go" href="/get-a-quote/">Get my fixed quote</a><small>or <a href="https://calendly.com/moodle-partner/meeting-with-dualcube">book a free 30-minute call</a></small></div>
        <p class="pq-nt">Need the brand and layouts designed first? <a href="/lms-branding-ui-design/">See branding and UI design</a></p>
      </form>
