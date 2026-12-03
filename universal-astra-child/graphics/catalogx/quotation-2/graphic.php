<?php
/**
 * quotation-2 (ui)
 * Used on: quotation
 *
 * @package UniversalAstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div class="ui rv" aria-hidden="true">
      <div class="ui-bar"><i></i><i></i><i></i><span>Quotes · Create quote</span></div>
      <div class="ui-body">
        <div class="cq-head"><h5 style="margin:0">Create Quote</h5><div class="btns"><span class="ui-btn o">Preview PDF</span><span class="ui-btn">Save Quote</span></div></div>
        <div class="cq-meta"><div><small>Customer</small>John Doe · john@acme.com</div><div><small>Quote</small>#1003 · valid until Nov 30</div></div>
        <table class="cq-tbl">
          <thead><tr><th>Item</th><th>Qty</th><th>Price</th><th>Total</th></tr></thead>
          <tbody>
            <tr><td>Hoodie</td><td>2</td><td>$42.00</td><td>$84.00</td></tr>
            <tr class="hl-row"><td>Beanie</td><td>5</td><td>$18.00</td><td>$90.00</td></tr>
            <tr><td>Logo Collection</td><td>3</td><td>$18.00</td><td>$54.00</td></tr>
            <tr><td>Album</td><td>2</td><td>$15.00</td><td>$30.00</td></tr>
          </tbody>
        </table>
        <div class="cq-sum"><span>Subtotal $258.00</span><span>Tax (10%) $25.80</span><b>Total $283.80</b></div>
      </div>
    </div>
