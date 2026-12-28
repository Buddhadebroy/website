<?php
/**
 * plugin-development-for-moodle-1 (pq)
 * Used on: plugin-development-for-moodle
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<form class="pq" id="plan" action="/get-a-quote/" method="get" aria-label="Plan your plugin" data-fmt="it will {does}, for {who}, on {version}." data-lab="Your plugin:" data-svc="Plugin development for Moodle">
        <div class="pq-hd"><b>Plan your plugin</b><span>Fixed quote</span></div>
        <fieldset class="pq-g" data-g="does" data-empty="add a feature"><legend><i>1</i>What it should do</legend><div class="pq-c"><button type="button" data-v="automate a workflow" aria-pressed="true">Automate a workflow</button><button type="button" data-v="add a report or dashboard" aria-pressed="false">Add a report</button><button type="button" data-v="connect another system" aria-pressed="false">Connect a system</button><button type="button" data-v="add an activity type" aria-pressed="false">Add an activity</button><button type="button" data-v="take payments" aria-pressed="false">Take payments</button></div></fieldset><fieldset class="pq-g" data-g="who" data-empty="your team"><legend><i>2</i>Who uses it</legend><div class="pq-c"><button type="button" data-v="admins" aria-pressed="true">Admins</button><button type="button" data-v="teachers" aria-pressed="false">Teachers</button><button type="button" data-v="students" aria-pressed="false">Students</button><button type="button" data-v="managers" aria-pressed="false">Managers</button></div></fieldset><fieldset class="pq-g" data-g="version" data-empty="your Moodle version" data-single><legend><i>3</i>Your Moodle</legend><div class="pq-c"><button type="button" data-v="Moodle 4.x" aria-pressed="false">Moodle 4.x</button><button type="button" data-v="Moodle 5.x" aria-pressed="true">Moodle 5.x</button><button type="button" data-v="a version we check together" aria-pressed="false">Not sure</button></div></fieldset>
        <div class="pq-sum" aria-live="polite"><p id="pq-line"><b>Your plugin:</b> …</p>
          <ul><li>Moodle Plugin API standards</li><li>No core changes</li><li>Tested on a copy of your Moodle</li><li>Code and docs handed over</li></ul></div>
        <div class="pq-cta"><a class="btn btn-p" id="pq-go" href="/get-a-quote/">Get my fixed quote</a><small>or <a href="https://calendly.com/moodle-partner/meeting-with-dualcube">book a free 30-minute call</a></small></div>
        <p class="pq-nt">Looking for a ready-made plugin? <a href="/moodle-plugins-themes/">See our Moodle plugins</a></p>
      </form>
