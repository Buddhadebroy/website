/* Tabs. */
jQuery(function ($) {
  var $w = $(window);

  /* tabs */
  $('[data-tabs]').each(function () {
    var $box = $(this);
    $box.find('[data-tab]').on('click', function () {
      var id = $(this).data('tab');
      $box.find('[data-tab]').removeClass('on').attr('aria-selected', 'false');
      $(this).addClass('on').attr('aria-selected', 'true');
      $box.find('[data-panel]').removeClass('on').filter('[data-panel="' + id + '"]').addClass('on');
    });
  });
});
