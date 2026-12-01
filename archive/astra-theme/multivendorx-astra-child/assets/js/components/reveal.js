/* Sections fade in on scroll; numbers count up. */
jQuery(function ($) {
  var $w = $(window);

  /* reveal on scroll + stagger */
  $('[data-stagger]').each(function () {
    var step = +$(this).data('stagger') || 80;
    $(mvxBox(this)).children().each(function (i) { $(this).addClass('rv').css('transition-delay', (i * step) + 'ms'); });
  });
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { $(e.target).addClass('in'); io.unobserve(e.target); } });
  }, { threshold: .12, rootMargin: '0px 0px -40px 0px' }) : null;
  $('.rv').each(function () { io ? io.observe(this) : $(this).addClass('in'); });

  /* count up */
  function countUp(el) {
    var $e = $(el), m = /^([^\d]*)([\d,]*\.?\d+)(.*)$/.exec($e.text()); // text before the number, the number, text after it
    if (!m) return;
    var to = parseFloat(m[2].replace(/,/g, '')), d = (m[2].split('.')[1] || '').length;
    function show(v) { $e.text(m[1] + Number(v).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }) + m[3]); }
    $({ v: 0 }).animate({ v: to }, { duration: 1600, easing: 'swing', step: show, complete: function () { show(to); } });
  }
  var co = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); co.unobserve(e.target); } });
  }, { threshold: .6 }) : null;
  $('.count').each(function () { co ? co.observe(this) : countUp(this); });
});
