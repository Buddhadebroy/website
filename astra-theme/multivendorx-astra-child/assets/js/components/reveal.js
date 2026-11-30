/* Sections fade in on scroll; numbers count up. */
jQuery(function ($) {
  var $w = $(window);

  /* reveal on scroll + stagger */
  $('[data-stagger]').each(function () {
    var step = +$(this).data('stagger') || 80;
    $(this).children().each(function (i) { $(this).addClass('rv').css('transition-delay', (i * step) + 'ms'); });
  });
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { $(e.target).addClass('in'); io.unobserve(e.target); } });
  }, { threshold: .12, rootMargin: '0px 0px -40px 0px' }) : null;
  $('.rv').each(function () { io ? io.observe(this) : $(this).addClass('in'); });

  /* count up */
  function countUp(el) {
    var $e = $(el), to = parseFloat($e.data('to')), dec = ($e.data('to') + '').split('.')[1], d = dec ? dec.length : 0,
        pre = $e.data('pre') || '', suf = $e.data('suf') || '';
    $({ v: 0 }).animate({ v: to }, { duration: 1600, easing: 'swing',
      step: function (v) { $e.text(pre + Number(v.toFixed(d)).toLocaleString('en-US', { minimumFractionDigits: d }) + suf); },
      complete: function () { $e.text(pre + Number(to).toLocaleString('en-US', { minimumFractionDigits: d }) + suf); } });
  }
  var co = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); co.unobserve(e.target); } });
  }, { threshold: .6 }) : null;
  $('.count[data-to]').each(function () { co ? co.observe(this) : countUp(this); });
});
