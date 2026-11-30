/* Section menu that follows the scroll. */
jQuery(function ($) {
  var $w = $(window);

  /* sticky section nav with scrollspy (vs Dokan, compare) */
  $('[data-spy]').each(function () {
    var $n = $(this), $a = $n.find('a[href^="#"]'), $in = $n.find('.dk-nav-in');
    function spy() {
      var y = $w.scrollTop() + 170, cur = $a.first();
      $a.each(function () { var $t = $($(this).attr('href')); if ($t.length && $t.offset().top <= y) cur = $(this); });
      if (!cur.hasClass('on')) { $a.removeClass('on'); cur.addClass('on'); $in.stop().animate({ scrollLeft: cur[0].offsetLeft - 40 }, 250); }
    }
    $w.on('scroll', spy); spy();
  });
});
