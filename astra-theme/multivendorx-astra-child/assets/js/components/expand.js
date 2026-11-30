/* Show the full comparison. */
jQuery(function ($) {
  var $w = $(window);

  /* pricing: show full comparison */
  $('[data-expand]').on('click', function () {
    var $t = $($(this).data('expand')); $t.toggleClass('expanded');
    $(this).find('span').text($t.hasClass('expanded') ? 'Show less' : 'Show the full comparison');
  });
});
