/* Header, mega menus and phone menu. */
jQuery(function ($) {
  var $w = $(window);

  var $hdr = $('.hdr');

  /* sticky header shadow */
  $w.on('scroll', function () { $hdr.toggleClass('scrolled', $w.scrollTop() > 10); }).trigger('scroll');

  /* mega menus: hover on desktop, click as fallback (touch) */
  var t;
  $('.nav .has-mega').on('mouseenter', function () {
    clearTimeout(t); $(this).addClass('open').siblings().removeClass('open');
  }).on('mouseleave', function () {
    var $i = $(this); t = setTimeout(function () { $i.removeClass('open'); }, 160);
  }).children('.nl').on('click', function (e) {
    e.preventDefault(); $(this).parent().toggleClass('open').siblings().removeClass('open');
  });
  $(document).on('click', function (e) { if (!$(e.target).closest('.nav').length) $('.nav .item').removeClass('open'); });
  $(document).on('keydown', function (e) { if (e.key === 'Escape') { $('.nav .item').removeClass('open'); closeDrawer(); } });

  /* sliding hover pill behind nav links */
  var $pill = $('.nav-pill'), $bar = $('.hdr-bar');
  $('.nav .nl').on('mouseenter focus', function () {
    var r = this.getBoundingClientRect(), b = $bar[0].getBoundingClientRect();
    $pill.css({ left: r.left - b.left, width: r.width });
  });

  /* marketplace mega: hover a type to swap the animated preview */
  $('.mm-i').on('mouseenter focus', function () {
    var k = $(this).data('pv'), $m = $(this).closest('.mega-in');
    $(this).addClass('on').siblings('.mm-i').removeClass('on');
    $m.find('.pv').removeClass('on').filter('[data-pv="' + k + '"]').addClass('on');
  });

  /* soft spotlight that follows the cursor inside menus */
  $('[data-spot]').on('mousemove', function (e) {
    var r = this.getBoundingClientRect();
    this.style.setProperty('--mx', (e.clientX - r.left) + 'px'); this.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });

  /* mobile drawer */
  function closeDrawer() { $('.drawer').removeClass('open').attr('aria-hidden', 'true'); $('body').removeClass('scroll-lock'); }
  $('.hdr .burger').on('click', function () { $('.drawer').addClass('open').attr('aria-hidden', 'false'); $('body').addClass('scroll-lock'); });
  $('.drawer .scrim, .drawer .d-close').on('click', closeDrawer);
  $('.d-acc > button').on('click', function () {
    var $a = $(this).parent(); $a.toggleClass('open').find('.d-body').stop().slideToggle(220);
  });
});
