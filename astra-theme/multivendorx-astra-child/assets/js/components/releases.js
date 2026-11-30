/* Release notes: filter the changes by type. */
jQuery(function ($) {
  $('.mvxt-release-notes').on('click', '.cl-filter button', function () {
    var type = $(this).data('t'), $box = $(this).closest('.mvxt-release-notes');
    $(this).addClass('on').siblings().removeClass('on');
    $box.find('.rel').each(function () {
      var $items = $(this).find('li[data-t]');
      $items.each(function () { $(this).toggleClass('hide', type !== 'all' && $(this).data('t') !== type); });
      $(this).toggleClass('hide', !$items.not('.hide').length);
    });
  });
});
