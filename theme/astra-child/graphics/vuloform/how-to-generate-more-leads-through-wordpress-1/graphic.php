<?php
/**
 * how-to-generate-more-leads-through-wordpress-1 (style)
 * Used on: how-to-generate-more-leads-through-wordpress
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<style id="vf-blog-components">
.vf-b .wp-block-kadence-column[class*="vf-b-"] > .kt-inside-inner-col { min-width: 0; }
.wp-block-kadence-column.vf-b-feat { position: relative; overflow: hidden; border-radius: 32px; background: linear-gradient(135deg, var(--sky-soft), #fff 55%, var(--mint-soft)); box-shadow: inset 0 0 0 1px var(--line); }
.wp-block-kadence-column.vf-b-feat::before { content: ""; position: absolute; inset: 0; background-image: radial-gradient(rgba(13, 26, 69, .09) 1px, transparent 1px); background-size: 18px 18px; -webkit-mask-image: linear-gradient(90deg, transparent, #000 30%, #000 70%, transparent); mask-image: linear-gradient(90deg, transparent, #000 30%, #000 70%, transparent); pointer-events: none; }
.wp-block-kadence-column.vf-b-feat > .kt-inside-inner-col { position: relative; display: block; height: 25rem; }
.vf-b .vf-b-feat-chip.vf-b-feat-chip { position: absolute; z-index: 2; display: flex; align-items: center; gap: .5rem; border-radius: 16px; background: #fff; padding: .625rem .875rem; box-shadow: 0 14px 30px -14px rgba(13, 26, 69, .3), 0 0 0 1px var(--line); font-size: .8125rem; line-height: 1.3; font-weight: 700; color: var(--ink); }
.vf-b-feat-chip small { display: block; font-size: .6875rem; font-weight: 500; color: var(--ink-soft); }
.vf-b-feat-ic { display: grid; place-items: center; width: 1.875rem; height: 1.875rem; border-radius: 10px; background: var(--sky-soft); color: var(--navy); font-size: .875rem; }
.vf-b .vf-b-feat-chip-a.vf-b-feat-chip-a { left: 2rem; top: 4rem; transform: rotate(-3deg); }
.vf-b .vf-b-feat-chip-b.vf-b-feat-chip-b { right: 2rem; top: 9rem; transform: rotate(2deg); }
.vf-b .vf-b-feat-chip-c.vf-b-feat-chip-c { left: 2.5rem; bottom: 3rem; background: var(--butter-soft); transform: rotate(-2deg); }
.vf-b .vf-b-feat-chip-d.vf-b-feat-chip-d { right: 3rem; bottom: 3rem; }
.vf-b-feat-chip code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: .6875rem; color: var(--ink-soft); background: none; padding: 0; }
.vf-b-feat-ok { border-radius: 6px; background: var(--mint-soft); color: #0f7a53; padding: .1rem .375rem; font-size: .6875rem; }
.wp-block-kadence-column.vf-b-ff { position: absolute; z-index: 1; left: 50%; top: 2.25rem; width: 22rem; transform: translateX(-50%); border-radius: 24px; background: #fff; padding: 1.25rem 1.375rem; box-shadow: 0 30px 60px -25px rgba(13, 26, 69, .3), 0 0 0 1px var(--line); }
.wp-block-kadence-column.vf-b-ff > .kt-inside-inner-col { display: block; }
.vf-b .vf-b-ff-top.vf-b-ff-top { display: flex; justify-content: space-between; align-items: center; font-size: .6875rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--navy); }
.vf-b-ff-bar { display: flex; gap: .25rem; }
.vf-b-ff-bar i { width: 1.5rem; height: .25rem; border-radius: 9px; background: var(--line); }
.vf-b-ff-bar i.on { background: var(--navy); }
.vf-b .vf-b-ff-t.vf-b-ff-t { margin-top: .25rem; font-size: 1.0625rem; line-height: 1.4; font-weight: 700; color: var(--ink); }
.vf-b .vf-b-ff-l.vf-b-ff-l { margin-top: .75rem; display: flex; gap: .375rem; align-items: center; font-size: .75rem; line-height: 1.3; font-weight: 600; color: var(--ink-soft); }
.vf-b-ff-cond { border-radius: 6px; background: var(--lilac-soft); color: #6b45d6; font-size: .5625rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; padding: .125rem .375rem; }
.vf-b .vf-b-ff-i.vf-b-ff-i { margin-top: .3rem; height: 2.25rem; border-radius: .75rem; border: 1px solid var(--line); background: var(--cream); padding: 0 .75rem; display: flex; align-items: center; font-size: .8125rem; font-weight: 600; color: var(--ink); }
.vf-b .vf-b-ff-ok.vf-b-ff-ok { justify-content: space-between; border-color: var(--navy); background: #fff; box-shadow: 0 0 0 3px rgba(0, 75, 242, .12); }
.vf-b-ff-ok b { color: var(--mint); }
.wp-block-kadence-column.vf-b-ff-opts > .kt-inside-inner-col { display: grid; grid-template-columns: 1fr 1fr; gap: .375rem; margin-top: .3rem; }
.vf-b .vf-b-ff-opt.vf-b-ff-opt { border-radius: .75rem; border: 1px solid var(--line); padding: .45rem .625rem; font-size: .75rem; line-height: 1.3; font-weight: 600; color: var(--ink); }
.vf-b .vf-b-ff-opt.vf-on { border-color: var(--mint); background: var(--mint-soft); color: #0f7a53; }
.vf-b .vf-b-ff-btn.vf-b-ff-btn { margin-top: .875rem; height: 2.375rem; border-radius: .75rem; background: var(--navy); color: #fff; display: grid; place-items: center; font-size: .8125rem; font-weight: 700; }
.vf-b .vf-b-h2-num.vf-b-h2-num { display: block; width: max-content; margin-top: 3.5rem; border-radius: 99px; background: var(--mint-soft); color: #0f7a53; padding: .25rem .75rem; font-size: .75rem; line-height: 1rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
.vf-b .vf-b-h2-num + .vf-b-h2.vf-b-h2 { margin-top: .75rem; }
.vf-b-outro > .kt-inside-inner-col > .vf-b-h2-num.vf-b-h2-num:first-child { margin-top: 0; background: #fff; color: var(--navy); }
.wp-block-kadence-column.vf-b-guide { padding: 1.25rem 1.375rem; border-radius: 1.25rem; border: 1px dashed rgba(0, 75, 242, .25); background: rgba(233, 238, 255, .5); }
.wp-block-kadence-column.vf-b-guide > .kt-inside-inner-col { display: block; }
.vf-b .vf-b-guide-l.vf-b-guide-l { font-size: .75rem; line-height: 1rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--navy); }
.wp-block-kadence-column.vf-b-guide-chips > .kt-inside-inner-col { display: flex; flex-flow: row wrap; gap: .5rem; margin-top: .75rem; }
.vf-b .vf-b-guide-chip.vf-b-guide-chip { border-radius: 99px; background: #fff; border: 1px solid var(--line); padding: .375rem .875rem; font-size: .875rem; line-height: 1.25rem; font-weight: 600; color: var(--ink); }
.vf-b-defs-2 .wp-block-kadence-column.vf-b-def > .kt-inside-inner-col { display: grid; grid-template-columns: 13rem minmax(0, 1fr); gap: 1.25rem; }
.vf-b .vf-b-defs-2 .vf-b-def-p.vf-b-def-p { margin-top: 0; }
@media (min-width: 900px) { .vf-b-cards.vf-b-cards-3 > .kt-inside-inner-col { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.vf-b-outro .wp-block-kadence-column.vf-b-card { border-color: transparent; }
.wp-block-kadence-column.vf-b-formcards > .kt-inside-inner-col { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; align-items: start; }
@media (min-width: 640px) { .wp-block-kadence-column.vf-b-formcards > .kt-inside-inner-col { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.wp-block-kadence-column.vf-b-fc-col > .kt-inside-inner-col { display: grid; gap: .75rem; }
.vf-b .vf-b-fc-lead.vf-b-fc-lead { font-size: 1rem; line-height: 1.6; color: var(--ink-soft); }
.wp-block-kadence-column.vf-b-formcard { border-radius: 24px; background: #fff; padding: 1.25rem 1.375rem; box-shadow: 0 20px 40px -28px rgba(13, 26, 69, .35), 0 0 0 1px var(--line); }
.wp-block-kadence-column.vf-b-formcard > .kt-inside-inner-col { display: block; }
.wp-block-kadence-column.vf-b-fc-top > .kt-inside-inner-col { display: flex; justify-content: space-between; align-items: center; }
.vf-b .vf-b-fc-tag.vf-b-fc-tag { border-radius: 99px; background: var(--mint-soft); color: #0f7a53; padding: .2rem .625rem; font-size: .6875rem; line-height: 1rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; }
.vf-b .vf-b-fc-count.vf-b-fc-count { font-size: .75rem; font-weight: 600; color: var(--ink-soft); }
.vf-b .vf-b-fc-name.vf-b-fc-name { margin-top: .625rem; font-size: 1.125rem; line-height: 1.4; font-weight: 700; color: var(--ink); }
.vf-b .vf-b-fc-field.vf-b-fc-field { margin-top: .625rem; font-size: .75rem; line-height: 1.3; font-weight: 600; color: var(--ink-soft); }
.vf-b-fc-field::after { content: ""; display: block; margin-top: .25rem; height: 2rem; border-radius: .625rem; border: 1px solid var(--line); background: var(--cream); }
.vf-b-fc-field-tall::after { height: 3.25rem; }
.vf-b .vf-b-fc-btn.vf-b-fc-btn { margin-top: .875rem; height: 2.25rem; border-radius: .625rem; background: var(--navy); color: #fff; display: grid; place-items: center; font-size: .8125rem; font-weight: 700; }
.wp-block-kadence-column.vf-b-logic { padding: 1rem; border-radius: 28px; background: linear-gradient(135deg, var(--sky-soft), var(--lilac-soft)); }
.wp-block-kadence-column.vf-b-logic > .kt-inside-inner-col { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; }
@media (min-width: 768px) { .wp-block-kadence-column.vf-b-logic > .kt-inside-inner-col { grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); } }
.wp-block-kadence-column.vf-b-logic-form { border-radius: 20px; background: #fff; padding: 1.25rem; box-shadow: 0 0 0 1px var(--line); }
.wp-block-kadence-column.vf-b-logic-form > .kt-inside-inner-col { display: block; }
.vf-b .vf-b-logic-q.vf-b-logic-q { font-size: 1.0625rem; line-height: 1.4; font-weight: 700; color: var(--ink); }
.wp-block-kadence-column.vf-b-opts > .kt-inside-inner-col { display: flex; flex-flow: row wrap; gap: .5rem; margin-top: .75rem; }
.vf-b .vf-b-opt.vf-b-opt { border-radius: .75rem; border: 1px solid var(--line); padding: .5rem .875rem; font-size: .875rem; line-height: 1.25rem; font-weight: 600; color: var(--ink); }
.vf-b .vf-b-opt.vf-on { border-color: var(--mint); background: var(--mint-soft); color: #0f7a53; }
.vf-b-opt.vf-on::before { content: "● "; font-size: .7rem; }
.wp-block-kadence-column.vf-b-logic-follow { margin-top: 1rem; padding: .875rem; border-radius: 16px; border: 1.5px dashed rgba(107, 69, 214, .35); background: rgba(241, 235, 255, .4); }
.wp-block-kadence-column.vf-b-logic-follow > .kt-inside-inner-col { display: block; }
.vf-b .vf-b-cond.vf-b-cond { display: inline-block; border-radius: 6px; background: var(--lilac-soft); color: #6b45d6; font-size: .6875rem; line-height: 1rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; padding: .2rem .5rem; }
.vf-b-logic-follow .vf-b-fc-field::after { background: #fff; }
.wp-block-kadence-column.vf-b-logic-side { align-self: center; }
.wp-block-kadence-column.vf-b-logic-side > .kt-inside-inner-col { display: grid; gap: .5rem; padding: .5rem; }
.vf-b .vf-b-logic-hid.vf-b-logic-hid { font-size: .75rem; line-height: 1rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--ink-soft); }
.vf-b .vf-b-logic-off.vf-b-logic-off { border-radius: .75rem; border: 1px dashed rgba(74, 85, 122, .35); padding: .5rem .875rem; font-size: .875rem; line-height: 1.25rem; font-weight: 600; color: rgba(74, 85, 122, .6); text-decoration: line-through; background: rgba(255, 255, 255, .45); }
.wp-block-kadence-column.vf-b-map { padding: 1.25rem; border-radius: 1.25rem; border: 1px solid var(--line); background: #fff; }
.wp-block-kadence-column.vf-b-map > .kt-inside-inner-col { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; align-items: center; }
@media (min-width: 640px) { .wp-block-kadence-column.vf-b-map > .kt-inside-inner-col { grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr); } }
.vf-b .vf-b-map-q.vf-b-map-q { display: flex; gap: .75rem; align-items: center; font-size: 1.0625rem; line-height: 1.4; font-weight: 700; color: var(--ink); }
.wp-block-kadence-column.vf-b-map-as > .kt-inside-inner-col { display: grid; gap: .5rem; border-left: 2px solid var(--sky-soft); padding-left: 1rem; }
.vf-b .vf-b-map-a.vf-b-map-a { display: flex; gap: .625rem; align-items: center; font-size: .9375rem; line-height: 1.4; font-weight: 600; color: var(--ink); }
.vf-b-map-k { display: grid; place-items: center; flex: none; width: 2rem; height: 2rem; border-radius: 10px; background: var(--navy); color: #fff; font-size: .8125rem; font-weight: 800; }
.vf-b-map-a .vf-b-map-k { width: 1.625rem; height: 1.625rem; border-radius: 8px; background: var(--sky-soft); color: var(--navy); }
.wp-block-kadence-column.vf-b-steps { padding: 1.25rem; border-radius: 28px; background: #fff; box-shadow: 0 0 0 1px var(--line); }
.wp-block-kadence-column.vf-b-steps > .kt-inside-inner-col { display: block; }
.vf-b .vf-b-steps-bar.vf-b-steps-bar { display: grid; grid-template-columns: repeat(4, 1fr); gap: .375rem; }
.vf-b-steps-bar i { height: .3125rem; border-radius: 9px; background: var(--line); }
.vf-b-steps-bar i.on { background: var(--navy); }
.wp-block-kadence-column.vf-b-steps-grid > .kt-inside-inner-col { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .75rem; margin-top: 1rem; }
@media (min-width: 768px) { .wp-block-kadence-column.vf-b-steps-grid > .kt-inside-inner-col { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
.wp-block-kadence-column.vf-b-step { padding: 1rem; border-radius: 18px; background: var(--cream); border: 1px solid var(--line); }
.wp-block-kadence-column.vf-b-step.vf-on { background: var(--sky-soft); border-color: rgba(0, 75, 242, .25); }
.wp-block-kadence-column.vf-b-step > .kt-inside-inner-col { display: grid; gap: .25rem; }
.vf-b .vf-b-step-n.vf-b-step-n { width: max-content; border-radius: 99px; background: #fff; color: var(--navy); padding: .2rem .625rem; font-size: .6875rem; line-height: 1rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; box-shadow: 0 0 0 1px var(--line); }
.vf-b .vf-on .vf-b-step-n.vf-b-step-n { background: var(--navy); color: #fff; box-shadow: none; }
.vf-b .vf-b-step-t.vf-b-step-t { margin: .375rem 0 .25rem; font-size: .9375rem; line-height: 1.3; font-weight: 700; color: var(--ink); }
.vf-b .vf-b-step-li.vf-b-step-li { font-size: .8125rem; line-height: 1.4; color: var(--ink-soft); }
.vf-b-step-li::before { content: "· "; color: var(--navy); font-weight: 800; }
.wp-block-kadence-column.vf-b-msgs { overflow: hidden; border-radius: 1.25rem; border: 1px solid var(--line); background: #fff; }
.wp-block-kadence-column.vf-b-msgs > .kt-inside-inner-col { display: block; }
.wp-block-kadence-column:is(.vf-b-msgs-h, .vf-b-msg) > .kt-inside-inner-col { display: grid; grid-template-columns: minmax(0, 1fr) 2rem minmax(0, 1.4fr); align-items: center; padding: .75rem 1.25rem; }
.wp-block-kadence-column.vf-b-msgs-h { background: var(--sky-soft); }
.wp-block-kadence-column.vf-b-msg > .kt-inside-inner-col { border-top: 1px solid var(--line); }
.vf-b :is(.vf-b-msgs-bad-h, .vf-b-msgs-good-h):is(.vf-b-msgs-bad-h, .vf-b-msgs-good-h) { font-size: .75rem; line-height: 1rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.vf-b .vf-b-msgs-bad-h.vf-b-msgs-bad-h { color: #c2410c; }
.vf-b .vf-b-msgs-good-h.vf-b-msgs-good-h { grid-column: 3; color: #0f7a53; }
.vf-b :is(.vf-b-msg-bad, .vf-b-msg-good):is(.vf-b-msg-bad, .vf-b-msg-good) { width: max-content; max-width: 100%; border-radius: .625rem; padding: .3rem .75rem; font-size: .875rem; line-height: 1.4; font-weight: 700; }
.vf-b .vf-b-msg-bad.vf-b-msg-bad { background: var(--peach-soft); color: #c2410c; }
.vf-b .vf-b-msg-good.vf-b-msg-good { background: var(--mint-soft); color: #0f7a53; }
.vf-b .vf-b-msg-arrow.vf-b-msg-arrow { color: var(--navy); font-weight: 800; }
.wp-block-kadence-column.vf-b-checklist { padding: 1.25rem; border-radius: 28px; background: var(--ink); }
.wp-block-kadence-column.vf-b-checklist > .kt-inside-inner-col { display: block; }
.vf-b .vf-b-check-bar.vf-b-check-bar { display: flex; align-items: center; gap: 1rem; padding: .25rem .5rem 1rem; color: #fff; font-size: .875rem; line-height: 1.25rem; font-weight: 700; }
.vf-b-check-of { color: rgba(255, 255, 255, .6); font-weight: 600; }
.vf-b-check-prog { flex: 1; height: .375rem; border-radius: 9px; background: rgba(255, 255, 255, .15); overflow: hidden; }
.vf-b-check-prog i { display: block; width: 18%; height: 100%; background: var(--mint); }
.wp-block-kadence-column.vf-b-check-grid > .kt-inside-inner-col { display: grid; grid-template-columns: minmax(0, 1fr); gap: .75rem; }
@media (min-width: 640px) {
.wp-block-kadence-column.vf-b-check-grid > .kt-inside-inner-col { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.vf-b-check-grid .wp-block-kadence-column.vf-b-check-card:last-child:nth-child(odd) { grid-column: span 2; }
.vf-b-check-grid .vf-b-check-card:last-child:nth-child(odd) .vf-b-check-list > .kt-inside-inner-col { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
.wp-block-kadence-column.vf-b-check-card { padding: 1.125rem 1.25rem; border-radius: 20px; background: #fff; }
.wp-block-kadence-column.vf-b-check-card > .kt-inside-inner-col { display: block; }
.vf-b .vf-b-check-h.vf-b-check-h { display: flex; align-items: center; gap: .625rem; font-size: 1rem; line-height: 1.4; font-weight: 700; color: var(--ink); }
.vf-b-check-t { flex: 1; }
.vf-b-check-n { display: grid; place-items: center; width: 1.625rem; height: 1.625rem; border-radius: 8px; background: var(--sky-soft); color: var(--navy); font-size: .75rem; font-weight: 800; }
.vf-b-check-c { font-size: .75rem; font-weight: 700; color: var(--ink-soft); }
.wp-block-kadence-column.vf-b-check-list > .kt-inside-inner-col { display: grid; gap: .5rem; margin-top: .75rem; }
.vf-b .vf-b-check-li.vf-b-check-li { position: relative; padding-left: 1.75rem; font-size: .9375rem; line-height: 1.45; color: var(--ink-soft); }
.vf-b-check-li::before { content: ""; position: absolute; left: 0; top: .125rem; width: 1.125rem; height: 1.125rem; border-radius: 5px; border: 1.5px solid #c9c4b6; background: #fff; box-sizing: border-box; }
.vf-b-check-li.vf-on::before { content: "✓"; display: grid; place-items: center; border-color: var(--mint); background: var(--mint); color: #fff; font-size: .6875rem; font-weight: 800; }
.vf-b .vf-b-pull.vf-b-pull { position: relative; margin-top: 2rem; padding: 1.75rem 2rem 1.75rem 4.25rem; border-radius: 24px; background: var(--navy); color: #fff; font-size: 1.5rem; line-height: 1.35; font-weight: 700; letter-spacing: -.015em; }
.vf-b-pull::before { content: "“"; position: absolute; left: 1.5rem; top: .875rem; font-size: 3.5rem; line-height: 1; color: rgba(255, 255, 255, .45); }
.vf-b .vf-b-pull strong { color: #fff; }
.wp-block-kadence-column.vf-b-tk > .kt-inside-inner-col { display: grid; gap: .875rem; counter-reset: vftk; }
.vf-b .vf-b-tk-li.vf-b-tk-li { position: relative; padding-left: 2.625rem; counter-increment: vftk; font-size: 1.0625rem; line-height: 1.6; color: rgba(255, 255, 255, .78); }
.vf-b-tk-li::before { content: counter(vftk); position: absolute; left: 0; top: .125rem; display: grid; place-items: center; width: 1.75rem; height: 1.75rem; border-radius: 99px; background: var(--mint); color: #fff; font-size: .8125rem; line-height: 1; font-weight: 800; }
.vf-b .vf-b-tk-li strong { color: #fff; }
.vf-b .vf-b-bottom.vf-b-bottom { margin-top: 1.75rem; padding: 1.125rem 1.25rem; border-radius: 18px; background: rgba(255, 255, 255, .08); border: 1px solid rgba(255, 255, 255, .14); font-size: 1.0625rem; line-height: 1.6; color: rgba(255, 255, 255, .85); }
.vf-b .vf-b-bottom strong { color: var(--mint); }
@media (max-width: 639px) {
.wp-block-kadence-column.vf-b-feat > .kt-inside-inner-col { height: auto; padding: 1.25rem 1rem; }
.vf-b .vf-b-feat-chip.vf-b-feat-chip { display: none; }
.wp-block-kadence-column.vf-b-ff { position: relative; left: auto; top: auto; width: 100%; transform: none; }
.vf-b-defs-2 .wp-block-kadence-column.vf-b-def > .kt-inside-inner-col { grid-template-columns: minmax(0, 1fr); gap: .25rem; }
.wp-block-kadence-column:is(.vf-b-msgs-h, .vf-b-msg) > .kt-inside-inner-col { grid-template-columns: minmax(0, 1fr); gap: .375rem; }
.vf-b .vf-b-msgs-good-h.vf-b-msgs-good-h { grid-column: auto; }
.vf-b .vf-b-msg-arrow.vf-b-msg-arrow { transform: rotate(90deg); width: max-content; }
.vf-b .vf-b-pull.vf-b-pull { padding: 1.5rem 1.25rem 1.5rem 3.25rem; font-size: 1.25rem; }
.vf-b-pull::before { left: 1rem; }
.vf-b .vf-b-h2-num.vf-b-h2-num { margin-top: 2.75rem; }
}
.vf-b .wp-block-kadence-column.vf-b-grid > .kt-inside-inner-col { display: grid; row-gap: var(--global-kb-gap-sm, 1rem) !important; column-gap: var(--global-kb-gap-sm, 1rem) !important; }
.vf-b .wp-block-kadence-column.vf-b-grid > .kt-inside-inner-col > * { margin: 0 !important; }
.vf-b .wp-block-kadence-column.vf-b-chips > .kt-inside-inner-col { grid-template-columns: repeat(auto-fill, minmax(13rem, 1fr)); }
@media (min-width: 640px) {
.vf-b .vf-b-grid:is(.vf-b-fixes, .vf-b-features, .vf-b-flds, .vf-b-qcards, .vf-b-uses, .vf-b-a11y, .vf-b-tips, .vf-b-warns, .vf-b-askp-grid, .vf-b-priv-grid) > .kt-inside-inner-col { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.vf-b .vf-b-grid:is(.vf-b-branches, .vf-b-ntiles, .vf-b-manual-grid, .vf-b-tiers, .vf-b-metrics, .vf-b-tree-row) > .kt-inside-inner-col { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.vf-b .vf-b-grid:is(.vf-b-uses, .vf-b-warns) > .kt-inside-inner-col > :last-child:nth-child(odd) { grid-column: span 2; }
}
@media (max-width: 639px) { .vf-b .wp-block-kadence-column.vf-b-grid:not(.vf-b-chips):not(.vf-b-steps-grid) > .kt-inside-inner-col { grid-template-columns: minmax(0, 1fr); } }
.vf-b .vf-b-legend.vf-b-legend { display: flex; align-items: center; gap: .5rem; font-size: .75rem; line-height: 1rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--ink-soft); }
.vf-b-legend-arrow { color: var(--navy); }
.vf-b .vf-b-legend + .wp-block-kadence-column { margin-top: .75rem !important; }
.wp-block-kadence-column.vf-b-fix { padding: 1rem 1.125rem; border: 1px solid var(--line); border-radius: 1.25rem; background: #fff; }
.wp-block-kadence-column.vf-b-fix > .kt-inside-inner-col { display: grid; gap: .625rem; }
.vf-b :is(.vf-b-fix-p, .vf-b-fix-f):is(.vf-b-fix-p, .vf-b-fix-f) { position: relative; padding-left: 2rem; font-size: .9375rem; line-height: 1.45; }
.vf-b .vf-b-fix-p.vf-b-fix-p { font-weight: 700; color: var(--ink); }
.vf-b .vf-b-fix-f.vf-b-fix-f { padding-top: .625rem; border-top: 1px dashed var(--line); color: var(--ink-soft); }
.vf-b-fix-p::before, .vf-b-fix-f::before { position: absolute; left: 0; display: grid; place-items: center; width: 1.375rem; height: 1.375rem; border-radius: 99px; font-size: .6875rem; font-weight: 800; }
.vf-b-fix-p::before { content: "✕"; top: .05rem; background: var(--peach-soft); color: #c2410c; }
.vf-b-fix-f::before { content: "✓"; top: .675rem; background: var(--mint-soft); color: #0f7a53; }
.wp-block-kadence-column.vf-b-features > .kt-inside-inner-col { counter-reset: vffeat; }
.wp-block-kadence-column.vf-b-feature { counter-increment: vffeat; padding: 1rem 1.125rem 1rem 3.75rem; border-radius: 1.25rem; background: #fff; box-shadow: 0 0 0 1px var(--line); }
.wp-block-kadence-column.vf-b-feature::before { content: counter(vffeat, decimal-leading-zero); position: absolute; left: 1rem; top: 1rem; display: grid; place-items: center; width: 2rem; height: 2rem; border-radius: 10px; background: var(--sky-soft); color: var(--navy); font-size: .75rem; font-weight: 800; }
.vf-b .vf-b-feature-t.vf-b-feature-t { font-size: 1rem; line-height: 1.4; font-weight: 700; color: var(--ink); }
.vf-b .vf-b-feature-p.vf-b-feature-p { margin-top: .25rem; font-size: .9375rem; line-height: 1.5; color: var(--ink-soft); }
.wp-block-kadence-column.vf-b-fld { padding: 1rem 1.125rem; border-radius: 1.25rem; background: var(--cream); border: 1px solid var(--line); }
.wp-block-kadence-column.vf-b-fld > .kt-inside-inner-col { display: grid; gap: .5rem; }
.vf-b .vf-b-fld-t.vf-b-fld-t { font-size: .9375rem; line-height: 1.3; font-weight: 700; color: var(--ink); }
.vf-b .vf-b-fld-prev.vf-b-fld-prev { position: relative; display: flex; align-items: center; min-height: 2.5rem; padding: .5rem 2.25rem .5rem .75rem; border: 1px solid var(--line); border-radius: .75rem; background: #fff; font-size: .875rem; line-height: 1.3; color: rgba(74, 85, 122, .7); }
.vf-b-fld-prev::after { position: absolute; right: .75rem; top: 50%; transform: translateY(-50%); color: var(--navy); font-size: .875rem; }
.vf-b .vf-b-fld-area.vf-b-fld-area { align-items: flex-start; min-height: 4rem; }
.vf-b-fld-select::after { content: "▾"; }
.vf-b-fld-radio::after { content: "◉"; color: var(--mint); }
.vf-b-fld-check::after { content: "☑"; color: var(--mint); }
.vf-b-fld-date::after { content: "📅"; }
.vf-b-fld-time::after { content: "🕒"; }
.vf-b-fld-file::after { content: "⤒"; font-weight: 800; }
.vf-b-fld-email::after { content: "@"; font-weight: 800; }
.vf-b-fld-phone::after { content: "☎"; }
.vf-b .vf-b-fld-best.vf-b-fld-best { font-size: .8125rem; line-height: 1.4; color: var(--ink-soft); }
.vf-b-fld-best span { margin-right: .375rem; font-size: .6875rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: #0f7a53; }
.wp-block-kadence-column.vf-b-anno { padding: 1.25rem; border-radius: 24px; background: #fff; box-shadow: 0 20px 40px -28px rgba(13, 26, 69, .35), 0 0 0 1px var(--line); }
.wp-block-kadence-column.vf-b-anno > .kt-inside-inner-col { display: grid; gap: .625rem; }
.vf-b .vf-b-anno-head.vf-b-anno-head { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); padding-bottom: .5rem; border-bottom: 1px solid var(--line); font-size: .6875rem; line-height: 1rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--ink-soft); }
.vf-b-anno-head span:nth-child(2) { display: none; }
.wp-block-kadence-column.vf-b-anno-row > .kt-inside-inner-col { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 1rem; align-items: center; }
.vf-b .vf-b-anno-field.vf-b-anno-field { font-size: .8125rem; line-height: 1.3; font-weight: 600; color: var(--ink-soft); }
.vf-b-anno-field::after { content: ""; display: block; margin-top: .3rem; height: 2.125rem; border-radius: .625rem; border: 1px solid var(--line); background: var(--cream); }
.vf-b-anno-type { margin-left: .375rem; border-radius: 6px; background: var(--lilac-soft); color: #6b45d6; padding: .1rem .375rem; font-size: .625rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; }
.vf-b .vf-b-anno-note.vf-b-anno-note { position: relative; margin-top: 1.2rem; padding: .5rem .75rem; border-radius: .75rem; background: var(--sky-soft); font-size: .875rem; line-height: 1.35; font-weight: 600; color: var(--navy); }
.vf-b-anno-note::before { content: ""; position: absolute; left: -.375rem; top: 50%; width: .75rem; height: .75rem; margin-top: -.375rem; background: var(--sky-soft); transform: rotate(45deg); }
.vf-b .vf-b-anno-btn.vf-b-anno-btn { margin-top: .375rem; width: max-content; padding: .625rem 1.25rem; border-radius: 99px; background: var(--navy); color: #fff; font-size: .875rem; font-weight: 700; }
.wp-block-kadence-column.vf-b-branch { padding: 1rem 1.125rem; border-radius: 1.25rem; background: #fff; border: 1px solid var(--line); }
.wp-block-kadence-column.vf-b-branch.vf-on { border-color: var(--mint); background: var(--mint-soft); }
.vf-b .vf-b-branch-t.vf-b-branch-t { font-size: 1rem; line-height: 1.4; font-weight: 700; color: var(--ink); }
.vf-b-branch-t::before { content: "If selected"; display: block; margin-bottom: .25rem; font-size: .625rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: #6b45d6; }
.vf-b .vf-b-branch-p.vf-b-branch-p { margin-top: .375rem; font-size: .875rem; line-height: 1.5; color: var(--ink-soft); }
.wp-block-kadence-column.vf-b-tree { padding: 1.5rem 1.25rem; border-radius: 28px; background: linear-gradient(180deg, var(--sky-soft), #fff); box-shadow: inset 0 0 0 1px var(--line); }
.wp-block-kadence-column.vf-b-tree > .kt-inside-inner-col { display: grid; justify-items: center; }
.vf-b .vf-b-tree-q.vf-b-tree-q { position: relative; display: flex; align-items: center; gap: .625rem; padding: .75rem 1.25rem; border-radius: 1rem; background: var(--navy); color: #fff; font-size: 1.0625rem; line-height: 1.35; font-weight: 700; text-align: center; }
.vf-b-tree-q::after { content: ""; position: absolute; left: 50%; bottom: -1.25rem; width: 2px; height: 1.25rem; background: rgba(0, 75, 242, .35); }
.vf-b .vf-b-tree-q .vf-b-tree-k { background: rgba(255, 255, 255, .18); color: #fff; }
.vf-b-tree-k { display: inline-block; border-radius: 6px; background: var(--sky-soft); color: var(--navy); padding: .15rem .45rem; font-size: .625rem; line-height: 1rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
.wp-block-kadence-column.vf-b-tree-row { width: 100%; margin-top: 2.5rem; }
.wp-block-kadence-column.vf-b-tree-row > .kt-inside-inner-col { position: relative; }
.wp-block-kadence-column.vf-b-tree-row > .kt-inside-inner-col::before { content: ""; position: absolute; left: 16.66%; right: 16.66%; top: -1.25rem; height: 2px; background: rgba(0, 75, 242, .35); }
.wp-block-kadence-column.vf-b-tree-node { padding: .875rem 1rem; border-radius: 1rem; background: #fff; border: 1px solid var(--line); text-align: center; }
.wp-block-kadence-column.vf-b-tree-node::before { content: ""; position: absolute; left: 50%; top: -1.25rem; width: 2px; height: 1.25rem; background: rgba(0, 75, 242, .35); }
.vf-b .vf-b-tree-a.vf-b-tree-a { display: grid; justify-items: center; gap: .375rem; font-size: 1rem; line-height: 1.35; font-weight: 700; color: var(--ink); }
.vf-b .vf-b-tree-f.vf-b-tree-f { margin-top: .5rem; font-size: .75rem; line-height: 1.3; font-weight: 600; color: var(--ink-soft); }
@media (max-width: 639px) { .wp-block-kadence-column.vf-b-tree-row > .kt-inside-inner-col::before, .wp-block-kadence-column.vf-b-tree-node::before { display: none; } }
.vf-b .vf-b-qcard.vf-b-qcard { position: relative; display: flex; align-items: center; min-height: 3.5rem; padding: .75rem 1rem .75rem 3.25rem; border-radius: 1rem; background: #fff; border: 1px solid var(--line); font-size: .9375rem; line-height: 1.45; font-weight: 600; color: var(--ink); }
.vf-b-qcard::before { content: "?"; position: absolute; left: 1rem; top: 50%; margin-top: -.75rem; display: grid; place-items: center; width: 1.5rem; height: 1.5rem; border-radius: 99px; background: var(--sky-soft); color: var(--navy); font-size: .8125rem; font-weight: 800; }
.wp-block-kadence-column.vf-b-use { padding: 1rem 1.125rem; border-radius: 1.25rem; background: var(--lilac-soft); }
.vf-b .vf-b-use-t.vf-b-use-t { font-size: 1rem; line-height: 1.4; font-weight: 700; color: var(--ink); }
.vf-b-use-t::before { content: "⇢ "; color: #6b45d6; }
.vf-b .vf-b-use-p.vf-b-use-p { margin-top: .25rem; font-size: .9375rem; line-height: 1.5; color: var(--ink-soft); }
.wp-block-kadence-column.vf-b-ticks { padding: 1.125rem 1.25rem; border-radius: 1.25rem; background: #fff; border: 1px solid var(--line); }
.wp-block-kadence-column.vf-b-ticks > .kt-inside-inner-col { display: grid; gap: .625rem; }
.vf-b .vf-b-tick.vf-b-tick { position: relative; padding-left: 2.125rem; font-size: 1rem; line-height: 1.5; font-weight: 600; color: var(--ink); }
.vf-b-tick::before { content: "✓"; position: absolute; left: 0; top: 0; display: grid; place-items: center; width: 1.5rem; height: 1.5rem; border-radius: 99px; background: var(--mint); color: #fff; font-size: .75rem; font-weight: 800; }
.vf-b .vf-b-a11y-i.vf-b-a11y-i { position: relative; padding: .875rem 1rem .875rem 3.125rem; border-radius: 1rem; background: var(--sky-soft); font-size: .9375rem; line-height: 1.45; font-weight: 600; color: var(--ink); }
.vf-b-a11y-i::before { content: "✓"; position: absolute; left: 1rem; top: .875rem; display: grid; place-items: center; width: 1.375rem; height: 1.375rem; border-radius: 6px; background: var(--navy); color: #fff; font-size: .6875rem; font-weight: 800; }
.wp-block-kadence-column.vf-b-ntiles > .kt-inside-inner-col { counter-reset: vfnt; }
.vf-b .vf-b-ntile.vf-b-ntile { counter-increment: vfnt; padding: 1rem; border-radius: 1.25rem; background: #fff; border: 1px solid var(--line); font-size: .9375rem; line-height: 1.45; font-weight: 600; color: var(--ink); }
.vf-b-ntile::before { content: counter(vfnt); display: block; margin-bottom: .375rem; font-size: 1.75rem; line-height: 1; font-weight: 800; color: var(--mint); }
.wp-block-kadence-column.vf-b-tips { padding: 1rem; border-radius: 28px; background: var(--mint-soft); }
.wp-block-kadence-column.vf-b-tip { padding: 1rem 1.125rem; border-radius: 1.25rem; background: #fff; }
.vf-b .vf-b-tip-t.vf-b-tip-t { font-size: 1rem; line-height: 1.4; font-weight: 700; color: var(--ink); }
.vf-b-tip-t::before { content: "✓"; display: inline-grid; place-items: center; width: 1.25rem; height: 1.25rem; margin-right: .5rem; border-radius: 99px; background: var(--mint); color: #fff; font-size: .625rem; vertical-align: .1em; }
.vf-b .vf-b-tip-p.vf-b-tip-p { margin-top: .25rem; font-size: .9375rem; line-height: 1.5; color: var(--ink-soft); }
.wp-block-kadence-column.vf-b-tip-phone { display: grid; place-items: center; background: transparent; }
.vf-b .vf-b-phone.vf-b-phone { display: grid; gap: .25rem; width: 11rem; padding: 1.5rem .875rem 1rem; border: 6px solid var(--ink); border-radius: 26px; background: #fff; font-size: .6875rem; line-height: 1.3; }
.vf-b-phone-notch { justify-self: center; width: 3rem; height: .3rem; margin: -.875rem 0 .5rem; border-radius: 9px; background: var(--ink); }
.vf-b-phone-l { font-weight: 600; color: var(--ink-soft); }
.vf-b-phone-i { padding: .45rem .5rem; border: 1px solid var(--line); border-radius: .5rem; font-weight: 600; color: var(--ink); }
.vf-b-phone-err { border-color: #e2603a; }
.vf-b-phone-e { color: #c2410c; font-weight: 600; }
.vf-b-phone-b { margin-top: .375rem; padding: .5rem; border-radius: .5rem; background: var(--navy); color: #fff; text-align: center; font-weight: 700; }
.wp-block-kadence-column.vf-b-rules { border-radius: 1.25rem; background: #fff; border: 1px solid var(--line); overflow: hidden; }
.wp-block-kadence-column.vf-b-rules > .kt-inside-inner-col { display: block; }
.wp-block-kadence-column.vf-b-rule { padding: .875rem 1.25rem; }
.wp-block-kadence-column.vf-b-rule + .wp-block-kadence-column.vf-b-rule { border-top: 1px solid var(--line); }
.wp-block-kadence-column.vf-b-rule > .kt-inside-inner-col { display: grid; grid-template-columns: minmax(0, 15rem) minmax(0, 1fr); gap: 1rem; align-items: baseline; }
.vf-b .vf-b-rule-t.vf-b-rule-t { font-size: .9375rem; line-height: 1.4; font-weight: 700; color: var(--ink); }
.vf-b-rule-t::before { content: "Rule"; margin-right: .5rem; border-radius: 6px; background: var(--lilac-soft); color: #6b45d6; padding: .1rem .4rem; font-size: .625rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; vertical-align: .15em; }
.vf-b .vf-b-rule-p.vf-b-rule-p { font-size: .9375rem; line-height: 1.5; color: var(--ink-soft); }
@media (max-width: 639px) { .wp-block-kadence-column.vf-b-rule > .kt-inside-inner-col { grid-template-columns: minmax(0, 1fr); gap: .25rem; } }
.wp-block-kadence-column.vf-b-priv { padding: 1.25rem; border-radius: 24px; background: var(--butter-soft); }
.wp-block-kadence-column.vf-b-priv > .kt-inside-inner-col { display: block; }
.vf-b .vf-b-priv-l.vf-b-priv-l { margin-bottom: .875rem; font-size: .75rem; line-height: 1rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--ink); }
.vf-b-priv-l::before { content: "🔒 "; }
.wp-block-kadence-column.vf-b-priv-grid > .kt-inside-inner-col { counter-reset: vfpr; }
.vf-b .vf-b-priv-i.vf-b-priv-i { counter-increment: vfpr; position: relative; padding: .75rem .875rem .75rem 3rem; border-radius: .875rem; background: rgba(255, 255, 255, .75); font-size: .9375rem; line-height: 1.45; color: var(--ink); }
.vf-b-priv-i::before { content: counter(vfpr, decimal-leading-zero); position: absolute; left: .875rem; top: .8rem; font-size: .8125rem; font-weight: 800; color: var(--ink-soft); }
.wp-block-kadence-column.vf-b-manual { padding: 1.125rem; border-radius: 24px; border: 1.5px dashed #d8d2c3; background: var(--cream); }
.wp-block-kadence-column.vf-b-manual > .kt-inside-inner-col { display: block; }
.vf-b .vf-b-manual-l.vf-b-manual-l { margin-bottom: .75rem; width: max-content; border-radius: 99px; background: var(--peach-soft); color: #c2410c; padding: .25rem .75rem; font-size: .75rem; line-height: 1rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; }
.wp-block-kadence-column.vf-b-manual-grid > .kt-inside-inner-col { counter-reset: vfmn; }
.vf-b .vf-b-manual-i.vf-b-manual-i { counter-increment: vfmn; position: relative; padding: .75rem .875rem .75rem 2.75rem; border-radius: .875rem; border: 1px dashed #d8d2c3; background: #fff; font-size: .9375rem; line-height: 1.4; color: var(--ink-soft); }
.vf-b-manual-i::before { content: counter(vfmn); position: absolute; left: .875rem; top: .75rem; display: grid; place-items: center; width: 1.375rem; height: 1.375rem; border-radius: 99px; background: var(--line); color: var(--ink-soft); font-size: .6875rem; font-weight: 800; }
.vf-b .vf-b-tier.vf-b-tier { padding: 1.125rem; border-radius: 1.25rem; font-size: 1rem; line-height: 1.4; font-weight: 700; color: var(--ink); }
.vf-b-tier::before { content: ""; display: block; width: 1.75rem; height: .375rem; margin-bottom: .75rem; border-radius: 9px; }
.vf-b .vf-b-tier-mint { background: var(--mint-soft); } .vf-b-tier-mint::before { background: var(--mint); }
.vf-b .vf-b-tier-sky { background: var(--sky-soft); } .vf-b-tier-sky::before { background: var(--navy); }
.vf-b .vf-b-tier-butter { background: var(--butter-soft); } .vf-b-tier-butter::before { background: #e0b43a; }
.wp-block-kadence-column.vf-b-checkrows { border-radius: 1.25rem; background: #fff; border: 1px solid var(--line); padding: .375rem 1.25rem; }
.wp-block-kadence-column.vf-b-checkrows > .kt-inside-inner-col { display: block; }
.vf-b .vf-b-checkrow.vf-b-checkrow { position: relative; padding: .625rem 0 .625rem 2rem; font-size: .9375rem; line-height: 1.45; color: var(--ink); }
.vf-b .vf-b-checkrow + .vf-b-checkrow { border-top: 1px solid var(--line); }
.vf-b-checkrow::before { content: ""; position: absolute; left: 0; top: .75rem; width: 1.125rem; height: 1.125rem; border-radius: 5px; border: 1.5px solid #c9c4b6; box-sizing: border-box; }
.wp-block-kadence-column.vf-b-metric { padding: 1rem 1.125rem; border-radius: 1.25rem; background: #fff; border: 1px solid var(--line); }
.vf-b .vf-b-metric-bars.vf-b-metric-bars { display: flex; align-items: flex-end; gap: .25rem; height: 1.75rem; margin-bottom: .75rem; }
.vf-b-metric-bars i { width: .5rem; border-radius: 3px; background: var(--mint-soft); }
.vf-b-metric-bars i:nth-child(1) { height: 40%; } .vf-b-metric-bars i:nth-child(2) { height: 65%; } .vf-b-metric-bars i:nth-child(3) { height: 50%; } .vf-b-metric-bars i:nth-child(4) { height: 100%; background: var(--mint); }
.vf-b .vf-b-metric-t.vf-b-metric-t { font-size: 1rem; line-height: 1.4; font-weight: 700; color: var(--ink); }
.vf-b .vf-b-metric-p.vf-b-metric-p { margin-top: .25rem; font-size: .875rem; line-height: 1.5; color: var(--ink-soft); }
.wp-block-kadence-column.vf-b-timeline > .kt-inside-inner-col { position: relative; display: grid; gap: .5rem; counter-reset: vftl; }
.wp-block-kadence-column.vf-b-timeline > .kt-inside-inner-col::before { content: ""; position: absolute; left: .9375rem; top: .75rem; bottom: .75rem; width: 2px; background: linear-gradient(var(--navy), var(--mint)); opacity: .35; }
.vf-b .vf-b-tl-i.vf-b-tl-i { counter-increment: vftl; position: relative; margin-left: 2.75rem; padding: .625rem .875rem; border-radius: .875rem; background: #fff; border: 1px solid var(--line); font-size: .9375rem; line-height: 1.45; font-weight: 600; color: var(--ink); }
.vf-b-tl-i::before { content: counter(vftl); position: absolute; left: -2.75rem; top: 50%; margin-top: -.9375rem; display: grid; place-items: center; width: 1.875rem; height: 1.875rem; border-radius: 99px; background: var(--navy); color: #fff; font-size: .75rem; font-weight: 800; box-shadow: 0 0 0 4px var(--cream); }
.wp-block-kadence-column.vf-b-askp { padding: 1.25rem; border-radius: 24px; border: 1.5px dashed rgba(107, 69, 214, .4); background: rgba(241, 235, 255, .6); }
.wp-block-kadence-column.vf-b-askp > .kt-inside-inner-col { display: block; }
.vf-b .vf-b-askp-l.vf-b-askp-l { margin-bottom: .875rem; font-size: .75rem; line-height: 1rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: #6b45d6; }
.wp-block-kadence-column.vf-b-askp-grid > .kt-inside-inner-col { counter-reset: vfq; }
.vf-b .vf-b-askp-q.vf-b-askp-q { counter-increment: vfq; position: relative; padding: .75rem .875rem .75rem 3rem; border-radius: .875rem; background: #fff; font-size: .9375rem; line-height: 1.45; font-weight: 700; color: var(--ink); }
.vf-b-askp-q::before { content: "Q" counter(vfq); position: absolute; left: .75rem; top: .8rem; font-size: .75rem; font-weight: 800; color: #6b45d6; }
.wp-block-kadence-column.vf-b-vs > .kt-inside-inner-col { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); gap: var(--global-kb-gap-sm, 1rem); align-items: center; }
.wp-block-kadence-column.vf-b-vs-card { padding: 1.25rem; border-radius: 24px; background: #fff; border: 1px solid var(--line); }
.wp-block-kadence-column.vf-b-vs-alt { border-color: transparent; background: var(--ink); }
.wp-block-kadence-column.vf-b-vs-card > .kt-inside-inner-col { display: grid; gap: .75rem; }
.vf-b .vf-b-vs-h.vf-b-vs-h { font-size: 1.125rem; line-height: 1.3; font-weight: 700; color: var(--ink); }
.vf-b .vf-b-vs-alt .vf-b-vs-h.vf-b-vs-h { color: #fff; }
.vf-b .vf-b-vs-row.vf-b-vs-row { padding-top: .625rem; border-top: 1px solid var(--line); font-size: .9375rem; line-height: 1.4; font-weight: 600; color: var(--ink); }
.vf-b .vf-b-vs-alt .vf-b-vs-row.vf-b-vs-row { border-color: rgba(255, 255, 255, .14); color: #fff; }
.vf-b-vs-row span { display: block; margin-bottom: .125rem; font-size: .6875rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: var(--ink-soft); }
.vf-b-vs-alt .vf-b-vs-row span { color: var(--mint); }
.vf-b .vf-b-vs-badge.vf-b-vs-badge { display: grid; place-items: center; width: 2.5rem; height: 2.5rem; border-radius: 99px; background: var(--navy); color: #fff; font-size: .75rem; font-weight: 800; text-transform: uppercase; }
@media (max-width: 639px) { .wp-block-kadence-column.vf-b-vs > .kt-inside-inner-col { grid-template-columns: minmax(0, 1fr); justify-items: center; } .wp-block-kadence-column.vf-b-vs-card { width: 100%; } }
.vf-b-warns .wp-block-kadence-column.vf-b-card-warn { border: 0; }
.wp-block-kadence-column:is(.vf-b-feature, .vf-b-tree-node) { position: relative; }
.wp-block-kadence-column.vf-b-tip:not(.vf-b-tip-phone) { align-self: start; }
.vf-req, .vf-b-req { color: #d24b4b; font-weight: 800; }
.vf-b .vf-b-ff-err.vf-b-ff-err { border-color: #e2603a; background: #fff; box-shadow: 0 0 0 3px rgba(226, 96, 58, .12); }
.vf-b .vf-b-ff-msg.vf-b-ff-msg { margin-top: .3rem; font-size: .6875rem; line-height: 1.3; font-weight: 700; color: #c2410c; }
.vf-b-feat-chip-d .vf-b-feat-ok { display: inline-grid; place-items: center; width: 1.375rem; height: 1.375rem; padding: 0; border-radius: 99px; background: var(--mint); color: #fff; }
@media (min-width: 640px) {
.vf-b .vf-b-grid:is(.vf-b-duos, .vf-b-cts, .vf-b-reasons, .vf-b-mks) > .kt-inside-inner-col { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.vf-b .vf-b-grid:is(.vf-b-reasons, .vf-b-features-odd, .vf-b-mks) > .kt-inside-inner-col > :last-child:nth-child(odd) { grid-column: span 2; }
.vf-b .vf-b-grid.vf-b-toasts > .kt-inside-inner-col { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
.wp-block-kadence-column.vf-b-duo { padding: 1.25rem 1.375rem; border-radius: 24px; background: #fff; border: 1px solid var(--line); }
.wp-block-kadence-column.vf-b-duo-alt { border-color: transparent; background: var(--sky-soft); }
.wp-block-kadence-column.vf-b-duo > .kt-inside-inner-col { display: grid; gap: .625rem; }
.vf-b .vf-b-duo-k.vf-b-duo-k { width: max-content; border-radius: 99px; background: var(--ink); color: #fff; padding: .25rem .75rem; font-size: .75rem; line-height: 1rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; }
.vf-b .vf-b-duo-alt .vf-b-duo-k.vf-b-duo-k { background: var(--navy); }
.vf-b .vf-b-duo-p.vf-b-duo-p { font-size: 1.0625rem; line-height: 1.6; color: var(--ink); }
.wp-block-kadence-column.vf-b-ct { padding: 1.125rem 1.25rem; border-radius: 20px; }
.wp-block-kadence-column.vf-b-ct-good { background: var(--mint-soft); }
.wp-block-kadence-column.vf-b-ct-bad { background: var(--peach-soft); }
.wp-block-kadence-column.vf-b-ct > .kt-inside-inner-col { display: grid; gap: .5rem; }
.vf-b .vf-b-ct-k.vf-b-ct-k { display: flex; align-items: center; gap: .5rem; font-size: .75rem; line-height: 1rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; }
.vf-b-ct-k::before { display: grid; place-items: center; width: 1.5rem; height: 1.5rem; border-radius: 99px; color: #fff; font-size: .75rem; }
.vf-b .vf-b-ct-good .vf-b-ct-k { color: #0f7a53; } .vf-b-ct-good .vf-b-ct-k::before { content: "✓"; background: var(--mint); }
.vf-b .vf-b-ct-bad .vf-b-ct-k { color: #c2410c; } .vf-b-ct-bad .vf-b-ct-k::before { content: "✕"; background: #e2603a; }
.vf-b .vf-b-ct-p.vf-b-ct-p { font-size: 1rem; line-height: 1.6; color: var(--ink); }
.wp-block-kadence-column.vf-b-reason { padding: 1.25rem 1.375rem; border-radius: 24px; background: #fff; border: 1px solid var(--line); }
.wp-block-kadence-column.vf-b-reason > .kt-inside-inner-col { display: grid; gap: .5rem; align-content: start; }
.vf-b .vf-b-reason-n.vf-b-reason-n { font-size: 2rem; line-height: 1; font-weight: 800; letter-spacing: -.02em; color: var(--mint); }
.vf-b .vf-b-reason-t.vf-b-reason-t { margin: 0; font-size: 1.125rem; line-height: 1.35; font-weight: 700; color: var(--ink); }
.vf-b .vf-b-reason-p.vf-b-reason-p { font-size: .9375rem; line-height: 1.6; color: var(--ink-soft); }
.vf-b .vf-b-bp-h.vf-b-bp-h { display: flex; align-items: center; gap: .75rem; margin-top: 3rem; padding-top: 1.5rem; border-top: 1px solid var(--line); font-size: 1.375rem; line-height: 1.3; }
.vf-b-bp-n { display: inline-flex; align-items: baseline; flex: none; padding: .375rem .625rem; border-radius: .75rem; background: var(--navy); color: #fff; font-size: 1rem; font-weight: 800; }
.vf-b-bp-n small { font-size: .6875rem; font-weight: 700; opacity: .65; }
.vf-b .vf-b-h2 + .vf-b-p + .vf-b-bp-h.vf-b-bp-h { border-top: 0; padding-top: 0; }
.vf-b .vf-b-todo.vf-b-todo { position: relative; padding: 1rem 1.25rem 1rem 1.25rem; border-left: 4px solid var(--mint); border-radius: 0 1rem 1rem 0; background: var(--mint-soft); font-size: 1.0625rem; line-height: 1.6; font-weight: 600; color: var(--ink); }
.vf-b-todo-l { display: block; margin-bottom: .25rem; font-size: .6875rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: #0f7a53; }
.wp-block-kadence-column.vf-b-fc-single { max-width: 22rem; }
.wp-block-kadence-column.vf-b-relabel { padding: .5rem 1.25rem; border-radius: 1.25rem; background: #fff; border: 1px solid var(--line); }
.wp-block-kadence-column.vf-b-relabel > .kt-inside-inner-col { display: block; }
.wp-block-kadence-column.vf-b-rl-row > .kt-inside-inner-col { display: grid; grid-template-columns: minmax(0, .8fr) 2rem minmax(0, 1.4fr); align-items: center; padding: .75rem 0; }
.wp-block-kadence-column.vf-b-rl-row + .wp-block-kadence-column.vf-b-rl-row > .kt-inside-inner-col { border-top: 1px dashed var(--line); }
.vf-b .vf-b-rl-old.vf-b-rl-old { font-size: .875rem; line-height: 1.3; font-weight: 600; color: rgba(74, 85, 122, .7); text-decoration: line-through; text-decoration-color: #e2603a; }
.vf-b-rl-old::after, .vf-b-rl-new::after { content: ""; display: block; margin-top: .3rem; height: 1.75rem; border-radius: .5rem; border: 1px dashed #d8d2c3; }
.vf-b-rl-new::after { border: 1px solid var(--navy); box-shadow: 0 0 0 3px rgba(0, 75, 242, .1); }
.vf-b .vf-b-rl-new.vf-b-rl-new { font-size: .875rem; line-height: 1.3; font-weight: 700; color: var(--ink); }
.vf-b .vf-b-rl-arrow.vf-b-rl-arrow { color: var(--navy); font-weight: 800; }
.wp-block-kadence-column.vf-b-order { max-width: 26rem; padding: 1rem; border-radius: 24px; background: #fff; box-shadow: 0 20px 40px -28px rgba(13, 26, 69, .35), 0 0 0 1px var(--line); }
.wp-block-kadence-column.vf-b-order > .kt-inside-inner-col { display: grid; gap: .5rem; counter-reset: vfor; }
.vf-b .vf-b-order-i.vf-b-order-i { counter-increment: vfor; position: relative; display: flex; align-items: center; padding: .625rem .75rem .625rem 2.75rem; border: 1px solid var(--line); border-radius: .75rem; background: var(--cream); font-size: .9375rem; line-height: 1.3; font-weight: 600; color: var(--ink); }
.vf-b-order-i::before { content: counter(vfor); position: absolute; left: .625rem; display: grid; place-items: center; width: 1.375rem; height: 1.375rem; border-radius: 99px; background: var(--sky-soft); color: var(--navy); font-size: .6875rem; font-weight: 800; }
.vf-b-order-i::after { content: "⋮⋮"; margin-left: auto; color: #c9c4b6; letter-spacing: -.15em; }
.vf-b .vf-b-order-btn.vf-b-order-btn { counter-increment: vfor; padding: .7rem; border-radius: .75rem; background: var(--navy); color: #fff; text-align: center; font-size: .9375rem; font-weight: 700; }
.vf-b-order-btn::before { content: counter(vfor) ". "; opacity: .6; }
.wp-block-kadence-column.vf-b-reqform { max-width: 26rem; padding: 1rem 1.25rem 1.25rem; border-radius: 24px; background: #fff; border: 1px solid var(--line); }
.wp-block-kadence-column.vf-b-reqform > .kt-inside-inner-col { display: block; }
.vf-b-opt-tag { margin-left: .25rem; border-radius: 6px; background: var(--cream); padding: .05rem .375rem; font-size: .6875rem; font-weight: 700; color: var(--ink-soft); }
.wp-block-kadence-column.vf-b-mob { padding: 1.25rem; border-radius: 28px; background: linear-gradient(135deg, var(--sky-soft), var(--mint-soft)); }
.wp-block-kadence-column.vf-b-mob > .kt-inside-inner-col { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.25rem; align-items: center; }
@media (min-width: 640px) { .wp-block-kadence-column.vf-b-mob > .kt-inside-inner-col { grid-template-columns: 12.5rem minmax(0, 1fr); } }
.wp-block-kadence-column.vf-b-mob-phone > .kt-inside-inner-col { display: grid; justify-items: center; }
.vf-b-phone-kb { display: grid; grid-template-columns: repeat(5, 1fr); gap: .2rem; margin-top: .375rem; }
.vf-b-phone-kb i { padding: .3rem 0; border-radius: .3rem; background: var(--sky-soft); color: var(--ink); font-style: normal; font-size: .5625rem; font-weight: 700; text-align: center; }
.wp-block-kadence-column.vf-b-mob-list > .kt-inside-inner-col { display: grid; gap: .5rem; }
.vf-b .vf-b-mob-i.vf-b-mob-i { position: relative; padding: .625rem .875rem .625rem 2.5rem; border-radius: .875rem; background: rgba(255, 255, 255, .8); font-size: .9375rem; line-height: 1.4; font-weight: 600; color: var(--ink); }
.vf-b-mob-i::before { content: "📱"; position: absolute; left: .875rem; top: .6rem; font-size: .8125rem; }
.wp-block-kadence-column.vf-b-btnrow { padding: 1.25rem; border-radius: 24px; background: #fff; border: 1px solid var(--line); }
.wp-block-kadence-column.vf-b-btnrow > .kt-inside-inner-col { display: flex; flex-flow: row wrap; gap: .625rem; }
.vf-b .vf-b-btnx.vf-b-btnx { padding: .7rem 1.25rem; border-radius: 99px; background: var(--navy); color: #fff; font-size: .9375rem; line-height: 1.25rem; font-weight: 700; box-shadow: 0 8px 18px -10px rgba(0, 75, 242, .6); }
.vf-b-btnx::after { content: " →"; opacity: .7; }
.vf-b .vf-b-btnx-alt.vf-b-btnx-alt { background: var(--ink); box-shadow: none; }
.wp-block-kadence-column.vf-b-ifs > .kt-inside-inner-col { display: grid; gap: .5rem; }
.vf-b .vf-b-if.vf-b-if { position: relative; padding: .75rem 1rem .75rem 3.5rem; border-radius: 1rem; border: 1.5px dashed rgba(107, 69, 214, .35); background: rgba(241, 235, 255, .55); font-size: .9375rem; line-height: 1.45; font-weight: 600; color: var(--ink); }
.vf-b-if::before { content: "IF"; position: absolute; left: 1rem; top: .8rem; border-radius: 6px; background: #6b45d6; color: #fff; padding: .05rem .4rem; font-size: .625rem; font-weight: 800; letter-spacing: .06em; }
.wp-block-kadence-column.vf-b-hint { max-width: 30rem; padding: 1.125rem 1.25rem; border-radius: 20px; background: #fff; border: 1px solid var(--line); }
.wp-block-kadence-column.vf-b-hint > .kt-inside-inner-col { display: grid; gap: .375rem; }
.vf-b .vf-b-hint-l.vf-b-hint-l { font-size: .8125rem; font-weight: 700; color: var(--ink); }
.vf-b .vf-b-hint-i.vf-b-hint-i { padding: .55rem .75rem; border-radius: .75rem; border: 1px solid var(--navy); box-shadow: 0 0 0 3px rgba(0, 75, 242, .1); font-size: .875rem; font-weight: 600; color: var(--ink); }
.vf-b .vf-b-hint-t.vf-b-hint-t { position: relative; padding-left: 1.375rem; font-size: .875rem; line-height: 1.45; color: var(--ink-soft); }
.vf-b-hint-t::before { content: "ⓘ"; position: absolute; left: 0; color: var(--navy); font-weight: 700; }
.vf-b .vf-b-toast.vf-b-toast { position: relative; padding: .875rem 1rem .875rem 3rem; border-radius: 1rem; background: #fff; border: 1px solid rgba(25, 179, 123, .35); box-shadow: 0 12px 26px -18px rgba(13, 26, 69, .35); font-size: .9375rem; line-height: 1.45; font-weight: 600; color: var(--ink); }
.vf-b-toast::before { content: "✓"; position: absolute; left: 1rem; top: .875rem; display: grid; place-items: center; width: 1.375rem; height: 1.375rem; border-radius: 99px; background: var(--mint); color: #fff; font-size: .6875rem; font-weight: 800; }
.vf-b .vf-b-toast-lg.vf-b-toast-lg { padding: 1.25rem 1.5rem 1.25rem 4rem; background: var(--mint-soft); border-color: transparent; font-size: 1.125rem; }
.vf-b-toast-lg::before { left: 1.375rem; top: 1.25rem; width: 1.75rem; height: 1.75rem; font-size: .875rem; }
.wp-block-kadence-column.vf-b-mk { padding: 1rem 1.125rem; border-radius: 1.25rem; background: #fff; border: 1px solid var(--line); }
.wp-block-kadence-column.vf-b-mk > .kt-inside-inner-col { display: grid; gap: .375rem; }
.vf-b .vf-b-mk-t.vf-b-mk-t { display: flex; align-items: center; gap: .5rem; font-size: 1rem; line-height: 1.35; font-weight: 700; color: var(--ink); }
.vf-b-mk-t::before { content: "✕"; display: grid; place-items: center; flex: none; width: 1.375rem; height: 1.375rem; border-radius: 99px; background: var(--peach-soft); color: #c2410c; font-size: .6875rem; font-weight: 800; }
.vf-b .vf-b-mk-why.vf-b-mk-why { padding-left: 1.875rem; font-size: .875rem; line-height: 1.45; color: var(--ink-soft); }
.vf-b .vf-b-mk-fix.vf-b-mk-fix { margin-top: .25rem; padding: .45rem .75rem; border-radius: .75rem; background: var(--mint-soft); font-size: .875rem; line-height: 1.4; font-weight: 700; color: #0f7a53; }
.vf-b-mk-fix::before { content: "✓ "; }
.vf-b .vf-b-steps-3 .vf-b-steps-bar.vf-b-steps-bar { grid-template-columns: repeat(3, 1fr); }
@media (min-width: 768px) { .vf-b .vf-b-steps-3 .wp-block-kadence-column.vf-b-steps-grid > .kt-inside-inner-col { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.vf-b-phone-kb i { min-height: 1.1rem; }
.vf-b-phone-kb i:nth-child(1)::before { content: "q"; } .vf-b-phone-kb i:nth-child(2)::before { content: "w"; } .vf-b-phone-kb i:nth-child(3)::before { content: "e"; } .vf-b-phone-kb i:nth-child(4)::before { content: "@"; } .vf-b-phone-kb i:nth-child(5)::before { content: ".com"; }
.vf-b .vf-b-chip-mint.vf-b-chip-mint { background: var(--mint-soft); color: #0f7a53; }
.vf-b .vf-b-chip-sky.vf-b-chip-sky { background: var(--sky-soft); color: var(--navy); }
.vf-b .vf-b-chip-butter.vf-b-chip-butter { background: var(--butter-soft); color: #8a6100; }
.vf-b .vf-b-chip-peach.vf-b-chip-peach { background: var(--peach-soft); color: #c2410c; }
.vf-b [class*="vf-b-chip-"] { width: max-content; }
@media (min-width: 640px) { .vf-b .vf-b-grid.vf-b-purpose > .kt-inside-inner-col { grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; } }
.vf-b .vf-b-pc-purpose.vf-b-pc-purpose { margin-top: .75rem; font-size: .8125rem; line-height: 1.3; font-weight: 700; color: var(--navy); }
.vf-b .vf-b-purpose .vf-b-fc-name.vf-b-fc-name { margin-top: .125rem; }
.vf-b-fc-field-new::after { border-color: rgba(0, 75, 242, .35); background: var(--sky-soft); }
.wp-block-kadence-column.vf-b-audit { padding: 1.25rem 1.375rem 1.375rem; border-radius: 24px; background: #fff; box-shadow: 0 20px 40px -28px rgba(13, 26, 69, .35), 0 0 0 1px var(--line); }
.wp-block-kadence-column.vf-b-audit > .kt-inside-inner-col { display: grid; gap: .875rem; }
.wp-block-kadence-column.vf-b-audit-head > .kt-inside-inner-col { display: grid; grid-template-columns: minmax(0, 1fr) auto; column-gap: 1rem; align-items: end; }
.vf-b .vf-b-audit-k.vf-b-audit-k { grid-column: 1 / -1; font-size: .6875rem; line-height: 1rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--ink-soft); }
.vf-b .vf-b-audit-t.vf-b-audit-t { font-size: 1.125rem; line-height: 1.4; font-weight: 700; color: var(--ink); }
.vf-b .vf-b-audit-sum.vf-b-audit-sum { font-size: .9375rem; line-height: 1.4; color: var(--ink-soft); }
.vf-b-audit-sum strong { color: #0f7a53; }
.vf-b-audit-arrow { color: var(--navy); font-weight: 800; }
.vf-b .vf-b-audit-bar.vf-b-audit-bar { display: flex; gap: 3px; height: .5rem; }
.vf-b-audit-bar i { flex: 1; border-radius: 99px; }
.vf-b-seg-mint { background: var(--mint); } .vf-b-seg-sky { background: #8fb0ff; } .vf-b-seg-butter { background: #f2c94c; } .vf-b-seg-peach { background: #f3b49c; }
@media (min-width: 640px) { .vf-b .vf-b-grid.vf-b-audit-rows > .kt-inside-inner-col { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.wp-block-kadence-column.vf-b-audit-row > .kt-inside-inner-col { display: flex; align-items: center; justify-content: space-between; gap: .5rem; padding: .5rem .5rem .5rem .75rem; border: 1px solid var(--line); border-radius: .75rem; background: var(--cream); }
.vf-b .vf-b-audit-f.vf-b-audit-f { font-size: .875rem; line-height: 1.3; font-weight: 600; color: var(--ink); }
.vf-b .vf-b-audit-off.vf-b-audit-off { color: rgba(74, 85, 122, .6); text-decoration: line-through; }
@media (min-width: 640px) { .vf-b .vf-b-grid.vf-b-reqwrap > .kt-inside-inner-col { grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); align-items: center; } }
.vf-b .vf-b-reqwrap .wp-block-kadence-column.vf-b-reqform { max-width: none; }
.wp-block-kadence-column.vf-b-key { padding: 1.25rem 1.375rem; border-radius: 24px; background: var(--sky-soft); }
.wp-block-kadence-column.vf-b-key > .kt-inside-inner-col { display: grid; gap: .75rem; }
.wp-block-kadence-column.vf-b-key-row > .kt-inside-inner-col { display: grid; grid-template-columns: 5.5rem minmax(0, 1fr); align-items: center; gap: .75rem; padding: .625rem .75rem; border-radius: .875rem; background: #fff; }
.vf-b .vf-b-key-sym.vf-b-key-sym { text-align: center; font-size: 1.5rem; line-height: 1; }
.vf-b-key-sym .vf-b-opt-tag { margin: 0; font-size: .75rem; }
.vf-b .vf-b-key-t.vf-b-key-t { font-size: .875rem; line-height: 1.4; color: var(--ink-soft); }
.vf-b-key-t strong { display: block; font-size: .9375rem; color: var(--ink); }
.vf-b .vf-b-key-sum.vf-b-key-sum { font-size: .875rem; line-height: 1.4; color: var(--ink-soft); }
.vf-b-key-sum strong { color: var(--ink); }
.vf-b-key-dot { display: inline-block; width: 4px; height: 4px; margin: 0 .375rem; border-radius: 99px; background: var(--ink-soft); vertical-align: middle; }
@media (min-width: 640px) { .vf-b .vf-b-grid.vf-b-lts > .kt-inside-inner-col { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.wp-block-kadence-column.vf-b-lt { padding: 1rem 1rem 1.125rem; border-radius: 20px; background: #fff; border: 1px solid var(--line); }
.wp-block-kadence-column.vf-b-lt > .kt-inside-inner-col { display: grid; gap: .5rem; }
.vf-b .vf-b-wf.vf-b-wf { display: grid; align-content: start; min-height: 9.5rem; gap: .4rem; margin-bottom: .375rem; padding: .875rem; border-radius: .875rem; background: var(--cream); }
.vf-b-wf-row { display: flex; gap: .4rem; }
.vf-b-wf-row i { flex: 1; height: 1.25rem; border-radius: .375rem; border: 1px solid #d8d2c3; background: #fff; }
.vf-b-wf-btn { display: block; width: 45%; height: 1.25rem; margin-top: .2rem; border-radius: .375rem; background: var(--navy); }
.vf-b-lt-peach .vf-b-wf-row i { height: 1rem; border-color: rgba(226, 96, 58, .45); }
.vf-b-lt-peach .vf-b-wf { gap: .25rem; }
.vf-b-lt-peach .vf-b-wf-row { gap: .2rem; }
.vf-b .vf-b-lt-name.vf-b-lt-name { font-size: 1rem; line-height: 1.35; font-weight: 700; color: var(--ink); }
.vf-b .vf-b-lt-note.vf-b-lt-note { font-size: .875rem; line-height: 1.45; color: var(--ink-soft); }
.vf-b .vf-b-wsd-l.vf-b-wsd-l { display: flex; align-items: center; gap: .5rem; margin-top: .5rem; font-size: .75rem; line-height: 1rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: #0f7a53; }
.vf-b-wsd-l::before { content: ""; width: 1.25rem; height: 2px; border-radius: 2px; background: var(--mint); }
.vf-b .vf-b-wsd-l + .wp-block-kadence-column { margin-top: -.25rem !important; }
.vf-b .vf-b-p-strong.vf-b-p-strong { font-size: 1.25rem; font-weight: 800; color: var(--ink); }
.vf-b .vf-b-h4.vf-b-h4 { margin: .5rem 0 0; font-size: 1.125rem; line-height: 1.4; font-weight: 700; color: var(--ink); }
.vf-b-anno-head-2 span:nth-child(2) { display: block; }
.wp-block-kadence-column.vf-b-journey { padding: 1.25rem; border-radius: 24px; background: #fff; border: 1px solid var(--line); }
.wp-block-kadence-column.vf-b-journey > .kt-inside-inner-col { display: grid; gap: .875rem; }
.vf-b .vf-b-jr-l.vf-b-jr-l { font-size: .75rem; line-height: 1rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--ink-soft); }
@media (min-width: 640px) {
.vf-b .vf-b-grid.vf-b-jr-row > .kt-inside-inner-col { grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); }
.wp-block-kadence-column.vf-b-jr-stop:not(:last-child)::after { content: "→"; position: absolute; right: -.875rem; top: 1.125rem; z-index: 2; display: grid; place-items: center; width: 1.25rem; height: 1.25rem; border-radius: 99px; background: #fff; color: var(--navy); font-size: .75rem; font-weight: 800; }
}
.wp-block-kadence-column.vf-b-jr-stop { position: relative; padding: .875rem .875rem 1rem; border-radius: 1rem; background: var(--cream); }
.wp-block-kadence-column.vf-b-jr-stop > .kt-inside-inner-col { display: grid; gap: .25rem; align-content: start; }
.vf-b .vf-b-jr-n.vf-b-jr-n { display: grid; place-items: center; width: 1.75rem; height: 1.75rem; margin-bottom: .25rem; border-radius: 99px; background: var(--mint-soft); color: #0f7a53; font-size: .75rem; font-weight: 800; }
.vf-b .vf-b-jr-t.vf-b-jr-t { font-size: .9375rem; line-height: 1.3; font-weight: 700; color: var(--ink); }
.vf-b .vf-b-jr-s.vf-b-jr-s { font-size: .8125rem; line-height: 1.4; color: var(--ink-soft); }
.wp-block-kadence-column.vf-b-jr-warn { background: var(--butter-soft); }
.vf-b .vf-b-jr-warn .vf-b-jr-n.vf-b-jr-n { background: #fff; color: #8a6100; }
.wp-block-kadence-column.vf-b-jr-lost { background: var(--peach-soft); }
.vf-b .vf-b-jr-lost .vf-b-jr-n.vf-b-jr-n { background: #e2603a; color: #fff; }
.vf-b .vf-b-jr-lost .vf-b-jr-t.vf-b-jr-t { color: #c2410c; }
.vf-b .vf-b-jr-note.vf-b-jr-note { font-size: .9375rem; line-height: 1.5; color: var(--ink-soft); }
.vf-b-jr-note strong { color: var(--ink); }
.wp-block-kadence-column.vf-b-touch { padding: 1.125rem 1.25rem; border-radius: 20px; background: var(--sky-soft); }
.wp-block-kadence-column.vf-b-touch > .kt-inside-inner-col { display: grid; gap: .75rem; }
.wp-block-kadence-column.vf-b-tps > .kt-inside-inner-col { display: flex; flex-wrap: wrap; gap: .5rem; }
.vf-b .vf-b-tp.vf-b-tp { display: flex; align-items: center; gap: .5rem; padding: .45rem .875rem .45rem .45rem; border-radius: 99px; background: #fff; font-size: .875rem; line-height: 1.2; font-weight: 700; color: var(--ink); }
.vf-b-tp span { display: grid; place-items: center; width: 1.5rem; height: 1.5rem; border-radius: 99px; background: var(--navy); color: #fff; font-size: .75rem; }
.vf-b .vf-b-duo-quote.vf-b-duo-quote { font-style: italic; color: var(--ink-soft); }
@media (min-width: 640px) { .vf-b .vf-b-grid.vf-b-bals > .kt-inside-inner-col { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.wp-block-kadence-column.vf-b-bal { padding: 1rem 1.125rem; border-radius: 20px; text-align: center; }
.wp-block-kadence-column.vf-b-bal > .kt-inside-inner-col { display: grid; gap: .25rem; }
.wp-block-kadence-column.vf-b-bal-a { background: var(--mint-soft); } .wp-block-kadence-column.vf-b-bal-b { background: var(--sky-soft); } .wp-block-kadence-column.vf-b-bal-c { background: var(--lilac-soft); }
.vf-b .vf-b-bal-t.vf-b-bal-t { margin: 0; font-size: 1.0625rem; line-height: 1.35; font-weight: 800; color: var(--ink); }
.vf-b .vf-b-bal-p.vf-b-bal-p { font-size: .875rem; line-height: 1.45; color: var(--ink-soft); }
.wp-block-kadence-column.vf-b-ctas { padding: .5rem 1.25rem; border-radius: 20px; background: #fff; border: 1px solid var(--line); }
.wp-block-kadence-column.vf-b-ctas > .kt-inside-inner-col { display: block; }
.wp-block-kadence-column.vf-b-cta-row > .kt-inside-inner-col { display: grid; grid-template-columns: minmax(0, 1fr) 2rem minmax(0, 1.3fr); align-items: center; padding: .625rem 0; }
.wp-block-kadence-column.vf-b-cta-row + .wp-block-kadence-column.vf-b-cta-row > .kt-inside-inner-col { border-top: 1px dashed var(--line); }
.vf-b .vf-b-cta-old.vf-b-cta-old { width: max-content; max-width: 100%; padding: .45rem .875rem; border-radius: .5rem; border: 1px solid #d8d2c3; background: var(--cream); font-size: .875rem; line-height: 1.3; font-weight: 600; color: rgba(74, 85, 122, .75); }
.vf-b .vf-b-cta-arrow.vf-b-cta-arrow { color: var(--navy); font-weight: 800; text-align: center; }
.vf-b .vf-b-cta-new.vf-b-cta-new { width: max-content; max-width: 100%; padding: .5rem 1rem; border-radius: .5rem; background: var(--navy); font-size: .875rem; line-height: 1.3; font-weight: 700; color: #fff; }
.wp-block-kadence-column.vf-b-lp { padding: 1.5rem; border-radius: 24px; background: linear-gradient(135deg, var(--sky-soft), #fff 70%); box-shadow: 0 0 0 1px var(--line); }
.wp-block-kadence-column.vf-b-lp > .kt-inside-inner-col { display: grid; gap: .5rem; max-width: 34rem; }
.vf-b .vf-b-lp-k.vf-b-lp-k { width: max-content; padding: .2rem .625rem; border-radius: 99px; background: #fff; font-size: .6875rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: var(--navy); }
.vf-b .vf-b-lp-h.vf-b-lp-h { margin-top: .25rem; font-size: 1.5rem; line-height: 1.25; font-weight: 800; color: var(--ink); }
.vf-b .vf-b-lp-f.vf-b-lp-f { font-size: .75rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--ink-soft); }
.vf-b .vf-b-lp-p.vf-b-lp-p { font-size: 1rem; line-height: 1.55; color: var(--ink-soft); }
@media (min-width: 640px) { .vf-b .vf-b-grid.vf-b-lp-fields > .kt-inside-inner-col { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.vf-b-lp .vf-b-fc-field::after { background: #fff; }
.vf-b .vf-b-lp-btn.vf-b-lp-btn { width: max-content; margin-top: .375rem; padding: .625rem 1.25rem; border-radius: .625rem; background: var(--navy); color: #fff; font-size: .875rem; font-weight: 700; }
.wp-block-kadence-column.vf-b-ladder { padding: .5rem 1.25rem; border-radius: 20px; background: #fff; border: 1px solid var(--line); }
.wp-block-kadence-column.vf-b-ladder > .kt-inside-inner-col { display: block; }
.wp-block-kadence-column.vf-b-lad-row > .kt-inside-inner-col { display: grid; grid-template-columns: minmax(0, 13rem) minmax(0, 1fr); gap: .375rem 1rem; align-items: center; padding: .75rem 0; }
.wp-block-kadence-column.vf-b-lad-row + .wp-block-kadence-column.vf-b-lad-row > .kt-inside-inner-col { border-top: 1px solid var(--line); }
.vf-b .vf-b-lad-t.vf-b-lad-t { margin: 0; font-size: .9375rem; line-height: 1.35; font-weight: 700; color: var(--ink); }
.vf-b .vf-b-lad-fs.vf-b-lad-fs { display: flex; flex-wrap: wrap; gap: .375rem; }
.vf-b-lad-fs span { padding: .25rem .625rem; border-radius: .5rem; border: 1px solid var(--line); background: var(--cream); font-size: .8125rem; line-height: 1.3; font-weight: 600; color: var(--ink-soft); }
@media (max-width: 639px) { .wp-block-kadence-column.vf-b-lad-row > .kt-inside-inner-col { grid-template-columns: minmax(0, 1fr); } }
.vf-b .vf-b-test.vf-b-test { border-left-color: var(--navy); background: var(--sky-soft); }
.vf-b-test .vf-b-todo-l { color: var(--navy); }
@media (min-width: 640px) { .vf-b .vf-b-grid.vf-b-pgs > .kt-inside-inner-col { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.wp-block-kadence-column.vf-b-pg { padding: .875rem; border-radius: 20px; background: #fff; border: 1px solid var(--line); }
.wp-block-kadence-column.vf-b-pg > .kt-inside-inner-col { display: grid; gap: .5rem; }
.vf-b .vf-b-pg-wf.vf-b-pg-wf { display: grid; gap: .3rem; padding: .625rem; border-radius: .75rem; background: var(--cream); }
.vf-b-pg-wf i { display: block; height: .4rem; border-radius: 99px; background: #e4ded0; }
.vf-b-pg-wf i:nth-child(1) { width: 55%; height: .55rem; background: #cfc8b6; } .vf-b-pg-wf i:nth-child(3) { width: 75%; }
.vf-b .vf-b-pg-t.vf-b-pg-t { margin: .125rem 0 0; font-size: 1rem; line-height: 1.3; font-weight: 700; color: var(--ink); }
.vf-b .vf-b-pg-a.vf-b-pg-a { width: max-content; max-width: 100%; padding: .4rem .75rem; border-radius: .5rem; background: var(--navy); color: #fff; font-size: .8125rem; line-height: 1.3; font-weight: 700; }
@media (min-width: 640px) { .vf-b .vf-b-grid.vf-b-sts > .kt-inside-inner-col { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.wp-block-kadence-column.vf-b-st { padding: 1rem; border-radius: 20px; background: #fff; border: 1px solid var(--line); text-align: center; }
.wp-block-kadence-column.vf-b-st > .kt-inside-inner-col { display: grid; gap: .5rem; justify-items: center; }
.vf-b .vf-b-st-btn.vf-b-st-btn { padding: .55rem 1.125rem; border-radius: .625rem; font-size: .875rem; line-height: 1.3; font-weight: 700; }
.vf-b .vf-b-st-idle.vf-b-st-idle { background: var(--navy); color: #fff; }
.vf-b .vf-b-st-busy.vf-b-st-busy { background: rgba(0, 75, 242, .55); color: #fff; }
.vf-b .vf-b-st-done.vf-b-st-done { background: var(--mint); color: #fff; }
.vf-b .vf-b-st-c.vf-b-st-c { font-size: .75rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--ink-soft); }
@media (min-width: 640px) { .vf-b .vf-b-grid.vf-b-qfs > .kt-inside-inner-col { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.vf-b .vf-b-qf.vf-b-qf { padding: .75rem .875rem; border-radius: .875rem; border: 1px dashed rgba(107, 69, 214, .35); background: var(--lilac-soft); font-size: .9375rem; line-height: 1.35; font-weight: 700; color: var(--ink); }
.wp-block-kadence-column.vf-b-qo { max-width: 26rem; padding: 1.25rem; border-radius: 24px; background: #fff; box-shadow: 0 20px 40px -28px rgba(13, 26, 69, .35), 0 0 0 1px var(--line); }
.wp-block-kadence-column.vf-b-qo > .kt-inside-inner-col { display: grid; gap: .5rem; }
.vf-b .vf-b-qo-q.vf-b-qo-q { font-size: 1.0625rem; line-height: 1.4; font-weight: 700; color: var(--ink); }
.vf-b .vf-b-qo-l.vf-b-qo-l { font-size: .75rem; font-weight: 700; color: var(--ink-soft); }
.vf-b .vf-b-qo-o.vf-b-qo-o { display: flex; align-items: center; gap: .625rem; padding: .55rem .75rem; border-radius: .75rem; border: 1px solid var(--line); background: var(--cream); font-size: .9375rem; line-height: 1.3; font-weight: 600; color: var(--ink); }
.vf-b-qo-o::before { content: ""; flex: none; width: 1rem; height: 1rem; border-radius: 99px; border: 2px solid #c9c4b6; background: #fff; box-sizing: border-box; }
.vf-b .vf-b-qo-o.vf-on { border-color: var(--navy); background: var(--sky-soft); }
.vf-b-qo-o.vf-on::before { border: 5px solid var(--navy); }
.wp-block-kadence-column.vf-b-reason-sm { padding: 1rem 1.125rem; border-radius: 20px; }
.vf-b .vf-b-reason-sm .vf-b-reason-n.vf-b-reason-n { font-size: 1.375rem; }
.vf-b .vf-b-reason-sm .vf-b-reason-p.vf-b-reason-p { font-weight: 600; color: var(--ink); }
.wp-block-kadence-column.vf-b-flow > .kt-inside-inner-col { display: flex; flex-wrap: wrap; gap: .5rem; }
.vf-b .vf-b-flow-i.vf-b-flow-i { position: relative; display: flex; align-items: center; padding: .625rem .875rem; border-radius: .75rem; background: #fff; border: 1px solid var(--line); font-size: .875rem; line-height: 1.3; font-weight: 700; color: var(--ink); counter-increment: vfflow; }
.wp-block-kadence-column.vf-b-flow { counter-reset: vfflow; }
.vf-b-flow-i::before { content: counter(vfflow); display: grid; place-items: center; width: 1.375rem; height: 1.375rem; margin-right: .5rem; border-radius: 99px; background: var(--mint-soft); color: #0f7a53; font-size: .6875rem; font-weight: 800; }
.vf-b-flow-i:not(:last-child)::after { content: "→"; margin-left: .75rem; color: var(--navy); font-weight: 800; }
.vf-b .vf-b-flow-i.vf-b-flow-i:last-child { background: var(--mint-soft); border-color: transparent; }
@media (min-width: 640px) { .vf-b .vf-b-grid.vf-b-structs > .kt-inside-inner-col { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.wp-block-kadence-column.vf-b-struct { padding: 1rem 1.125rem; border-radius: 20px; }
.wp-block-kadence-column.vf-b-struct > .kt-inside-inner-col { display: grid; gap: .375rem; }
.wp-block-kadence-column.vf-b-struct-a { background: var(--mint-soft); } .wp-block-kadence-column.vf-b-struct-b { background: var(--butter-soft); }
.wp-block-kadence-column.vf-b-struct-c { background: var(--sky-soft); } .wp-block-kadence-column.vf-b-struct-d { background: var(--lilac-soft); }
.vf-b .vf-b-struct-k.vf-b-struct-k { font-size: .75rem; line-height: 1rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--ink); }
.vf-b .vf-b-struct-p.vf-b-struct-p { font-size: .9375rem; line-height: 1.5; color: var(--ink); }
@media (min-width: 640px) { .vf-b .vf-b-grid.vf-b-metrics-odd > .kt-inside-inner-col > :last-child { grid-column: 1 / -1; } }
.wp-block-kadence-column.vf-b-formula { padding: 1.5rem; border-radius: 24px; background: var(--ink); }
.wp-block-kadence-column.vf-b-formula > .kt-inside-inner-col { display: grid; gap: .75rem; }
.vf-b .vf-b-fx-k.vf-b-fx-k { font-size: .75rem; line-height: 1rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--mint); }
.vf-b .vf-b-fx.vf-b-fx { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem; font-size: 1.0625rem; line-height: 1.4; font-weight: 700; color: #fff; }
.vf-b-fx-v { padding: .375rem .75rem; border-radius: .625rem; background: rgba(255, 255, 255, .1); }
.vf-b-fx-op, .vf-b-fx-eq { color: rgba(255, 255, 255, .7); }
.wp-block-kadence-column.vf-b-fx-exs > .kt-inside-inner-col { display: flex; flex-wrap: wrap; gap: .5rem; padding-top: .75rem; border-top: 1px solid rgba(255, 255, 255, .15); }
.vf-b .vf-b-fx-ex.vf-b-fx-ex { padding: .375rem .75rem; border-radius: 99px; background: rgba(255, 255, 255, .08); font-size: .875rem; color: rgba(255, 255, 255, .8); }
.vf-b-fx-ex strong { color: #fff; }
.vf-b .vf-b-fx-res.vf-b-fx-res { background: var(--mint); color: #fff; }
@media (min-width: 640px) { .vf-b .vf-b-grid.vf-b-qqs > .kt-inside-inner-col { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.wp-block-kadence-column.vf-b-qq { padding: 1.125rem 1.25rem; border-radius: 20px; background: #fff; border: 1px solid var(--line); }
.wp-block-kadence-column.vf-b-qq > .kt-inside-inner-col { display: grid; gap: .375rem; }
.wp-block-kadence-column.vf-b-qq-b { border-color: rgba(25, 179, 123, .45); box-shadow: 0 0 0 3px var(--mint-soft); }
.vf-b .vf-b-qq-n.vf-b-qq-n { font-size: 1.5rem; line-height: 1.2; font-weight: 800; color: var(--ink); }
.vf-b .vf-b-qq-p.vf-b-qq-p { font-size: .9375rem; line-height: 1.45; color: var(--ink-soft); }
.vf-b .vf-b-qq-dots.vf-b-qq-dots { display: flex; flex-wrap: wrap; gap: .3rem; margin-top: .25rem; }
.vf-b-qq-dots i { width: .75rem; height: .75rem; border-radius: 99px; background: var(--mint); }
.vf-b-qq-few i { background: #e4ded0; } .vf-b-qq-few i:nth-child(-n+2) { background: var(--mint); }
@media (min-width: 640px) { .vf-b .vf-b-grid.vf-b-fixes-3 > .kt-inside-inner-col { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (min-width: 640px) { .vf-b .vf-b-grid.vf-b-plans > .kt-inside-inner-col { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.wp-block-kadence-column.vf-b-plan { padding: 1rem 1.125rem; border-radius: 20px; background: #fff; border: 1px solid var(--line); }
.wp-block-kadence-column.vf-b-plan > .kt-inside-inner-col { display: grid; gap: .375rem; }
.vf-b .vf-b-plan-t.vf-b-plan-t { display: flex; align-items: center; gap: .625rem; margin: 0; font-size: 1rem; line-height: 1.35; font-weight: 700; color: var(--ink); }
.vf-b-plan-n { display: grid; place-items: center; flex: none; width: 1.75rem; height: 1.75rem; border-radius: .5rem; background: var(--navy); color: #fff; font-size: .8125rem; font-weight: 800; }
.vf-b .vf-b-plan-p.vf-b-plan-p { padding-left: 2.375rem; font-size: .9375rem; line-height: 1.55; color: var(--ink-soft); }
.wp-block-kadence-column.vf-b-tgs { max-width: 30rem; padding: 1rem 1.25rem; border-radius: 20px; background: #fff; border: 1px solid var(--line); }
.wp-block-kadence-column.vf-b-tgs > .kt-inside-inner-col { display: grid; }
.vf-b .vf-b-tgs-l.vf-b-tgs-l { padding-bottom: .5rem; font-size: .75rem; line-height: 1rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--ink-soft); }
.vf-b .vf-b-tg.vf-b-tg { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .625rem 0; border-top: 1px solid var(--line); font-size: .9375rem; line-height: 1.3; font-weight: 600; color: var(--ink); }
.vf-b-tg::after { content: ""; flex: none; width: 2.25rem; height: 1.25rem; border-radius: 99px; background: var(--mint) radial-gradient(circle at calc(100% - .625rem) 50%, #fff .45rem, transparent .5rem); }
.vf-b .vf-b-wsd-l + .wp-block-kadence-column { margin-top: .25rem !important; }
.vf-b .vf-b-h4.vf-b-h4 { margin-top: 1rem; }
.vf-b > .kt-inside-inner-col { counter-reset: vfbp; }
.vf-b .vf-b-bp-c.vf-b-bp-c { counter-increment: vfbp; }
.vf-b-bp-c::before { content: counter(vfbp, decimal-leading-zero) "/10"; flex: none; padding: .375rem .625rem; border-radius: .75rem; background: var(--navy); color: #fff; font-size: 1rem; line-height: 1.3; font-weight: 800; }
.wp-block-kadence-column.vf-b-opening { padding: 1.5rem; border-radius: 28px; background: #fff; border: 1px solid var(--line); }
.wp-block-kadence-column.vf-b-opening > .kt-inside-inner-col { display: grid; gap: 1.25rem; }
@media (min-width: 640px) { .vf-b .vf-b-grid.vf-b-oks > .kt-inside-inner-col { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.wp-block-kadence-column.vf-b-ok > .kt-inside-inner-col { display: flex; align-items: center; gap: .75rem; height: 100%; padding: .875rem 1rem; border-radius: 1rem; background: var(--cream); }
.vf-b .vf-b-ok-ic.vf-b-ok-ic { flex: none; }
.vf-b-ok-ic i { display: grid; place-items: center; width: 1.75rem; height: 1.75rem; border-radius: 99px; background: var(--mint); color: #fff; font-style: normal; font-size: .8125rem; font-weight: 800; }
.vf-b .vf-b-ok-t.vf-b-ok-t { font-size: 1rem; line-height: 1.4; font-weight: 700; color: var(--ink); }
.wp-block-kadence-column.vf-b-gap > .kt-inside-inner-col { display: grid; gap: 1.25rem; align-items: center; padding: 1.25rem; border-radius: 1.25rem; background: var(--peach-soft); }
@media (min-width: 640px) { .wp-block-kadence-column.vf-b-gap > .kt-inside-inner-col { grid-template-columns: 13rem minmax(0, 1fr); } }
.wp-block-kadence-column.vf-b-gap-chart > .kt-inside-inner-col { display: grid; gap: .375rem; padding: .875rem; border-radius: 1rem; background: #fff; }
.vf-b .vf-b-gap-k.vf-b-gap-k { font-size: .6875rem; line-height: 1rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: #c2410c; }
.vf-b .vf-b-gap-bars.vf-b-gap-bars { display: grid; grid-template-columns: repeat(4, 1fr); align-items: end; gap: .5rem; height: 5rem; }
.vf-b-gap-bars i { display: block; border-radius: .375rem .375rem .125rem .125rem; background: var(--mint); }
.vf-b-gap-bars i.vf-b-gap-low { background: #e2603a; }
.vf-b .vf-b-gap-x.vf-b-gap-x { display: grid; grid-template-columns: repeat(4, 1fr); gap: .5rem; font-size: .625rem; line-height: 1.2; font-weight: 700; text-align: center; color: var(--ink-soft); }
.vf-b .vf-b-gap-t.vf-b-gap-t { font-size: 1.375rem; line-height: 1.4; font-weight: 800; color: var(--ink); }
.wp-block-kadence-column.vf-b-ok > .kt-inside-inner-col { flex-wrap: nowrap !important; flex-direction: row !important; }
.vf-b .vf-b-ok-t.vf-b-ok-t { flex: 1 1 auto; min-width: 0; }
.vf-b .vf-b-lede.vf-b-lede { font-size: 1.3125rem; line-height: 1.65; font-weight: 500; color: var(--ink-soft); }
.vf-b .vf-b-lede-turn.vf-b-lede-turn { padding: .25rem 0 .25rem 1.25rem; border-left: 3px solid var(--navy); font-size: 1.3125rem; line-height: 1.55; font-weight: 700; color: var(--ink); }
.vf-b .vf-b-lede-q.vf-b-lede-q { margin-top: .5rem; font-size: 1.625rem; line-height: 1.3; font-weight: 800; letter-spacing: -.01em; color: var(--navy); }
.vf-b .vf-b-lede-turn + .vf-b-lede-q { margin-top: 1.5rem !important; }
.vf-b .vf-b-jr-lost .vf-b-jr-t.vf-b-jr-t { font-size: 1.0625rem; font-weight: 800; }
.vf-b .vf-b-intro + .vf-b-tagline { margin-top: .75rem !important; }
</style>
