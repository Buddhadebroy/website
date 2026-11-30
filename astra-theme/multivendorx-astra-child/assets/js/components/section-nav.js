/* Section menu that follows the scroll. */
jQuery(function ($) {
  var $w = $(window);

  /* sticky section nav with scrollspy (vs Dokan, compare) */
  $('[data-spy]').each(function () {
    var $n = $(this), $a = $n.find('a[href^="#"]'), $in = $n.find('.dk-nav-in');
    function spy() {
      var y = $w.scrollTop() + 170, cur = $a.first();
      $a.each(function () { var $t = $($(this).attr('href')); if ($t.length && $t.offset().top <= y) cur = $(this); });
      var item = mvxItem(cur[0]);
      if (!$(item).hasClass('on')) { $a.each(function () { $(mvxItem(this)).removeClass('on'); }); $(item).addClass('on'); $in.stop().animate({ scrollLeft: item.offsetLeft - 40 }, 250); }
    }
    $w.on('scroll', spy); spy();
  });
});
