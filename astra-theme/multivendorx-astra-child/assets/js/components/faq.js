/* FAQ accordion. */
jQuery(function ($) {
  var $w = $(window);

  /* accordion */
  $('.faq .q').on('click', function () {
    var $it = $(this).closest('.item'), open = $it.hasClass('open');
    $it.siblings('.open').removeClass('open').find('.a').slideUp(240);
    $it.toggleClass('open', !open).find('.a').stop().slideToggle(240);
  });
  $('.faq .item.open .a').show();
});
