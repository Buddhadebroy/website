/* Show the full comparison. */
jQuery(function ($) {
  var $w = $(window);

  /* pricing: show full comparison */
  $('[data-expand]').on('click', function (e) {
    e.preventDefault();
    var $t = $('#' + $(this).data('expand')); if (!$t.length) return;  $t.toggleClass('expanded');
    $(this).find('.kt-btn-inner-text').text($t.hasClass('expanded') ? 'Show less' : 'Show the full comparison');
  });
});
