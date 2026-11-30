(function ($) {
$(function () {
  /* vs Dokan: feature tables with fixed side counter */
  $('[data-fscroll]').each(function () {
    var $w = $(this), $cats = $w.find('.fs-cat'), $li = $w.find('[data-fs-i]');
    var total = +$w.find('[data-fs-total]').data('fs-total') || 1, cur = -1;
    var $tm = $w.find('[data-fs-tm]'), $td = $w.find('[data-fs-td]'), $bm = $w.find('[data-fs-bm]'), $bd = $w.find('[data-fs-bd]');
    function count($el, to) {
      var el = $el[0]; if (!el) return;
      if (el._raf) cancelAnimationFrame(el._raf);
      var from = +el.textContent || 0, t0 = null; if (from === to) return;
      (function step(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / 450);
        el.textContent = Math.round(from + (to - from) * k); if (k < 1) el._raf = requestAnimationFrame(step); })(performance.now());
    }
    function upd() {
      var line = window.innerHeight * 0.45, idx = 0;
      $cats.each(function (i) { if (this.getBoundingClientRect().top <= line) idx = i; });
      if (idx === cur) return; cur = idx;
      var m = 0, d = 0;
      $cats.each(function (i) { if (i <= idx) { m += +$(this).data('m'); d += +$(this).data('d'); } });
      $li.each(function (i) { $(this).toggleClass('done', i < idx).toggleClass('on', i === idx); });
      count($tm, m); count($td, d);
      $bm.css('--w', (m / total * 100) + '%'); $bd.css('--w', (d / total * 100) + '%');
    }
    $li.on('click', function () {
      var t = $cats.eq(+$(this).data('fs-i')).offset().top - 150;
      $('html,body').animate({ scrollTop: t }, 500);
    });
    $(window).on('scroll resize', upd); upd();
  });
});

/* vs Dokan: pricing calculator (yearly list prices, checked 27 Nov 2026) */
$(function () {
  var $c = $('[data-dzcalc]'); if (!$c.length) return;
  var st = { s: 0, f: 2 };
  var DK = [
    { n: 'Starter', s: '1 site', m: '3 modules', p: 149 },
    { n: 'Professional', s: '3 sites', m: '23 modules', p: 249 },
    { n: 'Business', s: '5 sites', m: '42+ modules', p: 499 },
    { n: 'Enterprise', s: '10 sites', m: '42+ modules', p: 4995, life: 1 }
  ];
  var MX = [
    { n: 'Starter', s: '1 site', p: 149 }, { n: 'Growth', s: '3 sites', p: 199 },
    { n: 'Agency', s: '10 sites', p: 299 }, { n: 'Agency', s: '10 sites', p: 299 }
  ];
  function f(n) { return '$' + n.toLocaleString('en-US'); }
  function o(k) { return $c.find('[data-o="' + k + '"]'); }
  function upd() {
    var d = DK[Math.max(st.s, st.f)], m = MX[st.s];
    o('mp').text(m.n + ' · ' + m.s + ' · every module'); o('mv').text(f(m.p)); o('mu').text('/ year');
    o('dp').text(d.n + ' · ' + d.s + ' · ' + d.m); o('dv').text(f(d.p)); o('du').text(d.life ? 'one time' : '/ year');
    var $s = o('sv').parent();
    if (d.life) {
      o('mb').css('--w', '30%'); o('db').css('--w', '100%');
      o('sv').text('Dokan has no yearly plan for 10 sites');
      o('s3').text('Its lifetime Enterprise plan equals ' + Math.floor(d.p / m.p) + ' years of MultiVendorX Agency.');
      $s.removeClass('flip'); return;
    }
    var hi = Math.max(d.p, m.p);
    o('mb').css('--w', (m.p / hi * 100) + '%'); o('db').css('--w', (d.p / hi * 100) + '%');
    var sv = d.p - m.p;
    if (sv > 0) { o('sv').text('You keep ' + f(sv) + ' a year'); o('s3').text('That is ' + f(sv * 3) + ' over three years, with every module included.'); $s.removeClass('flip'); }
    else { o('sv').text('Same price, more included'); o('s3').text('MultiVendorX gives every module at this price. Dokan ' + d.n + ' has ' + d.m + '.'); $s.addClass('flip'); }
  }
  $c.on('click', '.dz-seg button', function () {
    var $b = $(this), $g = $b.parent(); $g.find('button').removeClass('on'); $b.addClass('on');
    st[$g.data('k')] = +$b.data('v'); upd();
  });
  upd();
});

/* vs Dokan: feature explorer (area tabs, filter, search) */
$(function () {
  var $x = $('[data-dzfx]'); if (!$x.length) return;
  var $t = $x.find('.dz-fx-t'), $p = $x.find('.dz-fx-p'), $q = $x.find('[data-q]'), $st = $x.find('[data-st]'), $e = $x.find('[data-empty]'), f = 'all';
  function show(i) {
    $t.removeClass('on').attr('aria-selected', 'false').eq(i).addClass('on').attr('aria-selected', 'true');
    $p.prop('hidden', true).eq(i).prop('hidden', false);
  }
  function apply() {
    var q = ($q.val() || '').trim().toLowerCase(), on = q || f !== 'all', n = 0;
    $x.toggleClass('searching', !!q).toggleClass('open-all', on);
    $x.find('.dz-fx-r').each(function () {
      var r = this.dataset, ok = (!q || r.q.indexOf(q) > -1) && (f === 'all' || r[f] === '1');
      $(this).toggleClass('hide', !ok); if (ok) n++;
    });
    $x.find('.dz-fx-g').each(function () { $(this).toggleClass('none', on && !$(this).find('.dz-fx-r:not(.hide)').length); });
    $p.each(function () { $(this).toggleClass('none', !!q && !$(this).find('.dz-fx-r:not(.hide)').length); });
    var vis = q ? n : $p.not('[hidden]').find('.dz-fx-r:not(.hide)').length;
    $st.text(on ? (q ? n + ' of 258 features match' : vis + ' features in this area') : '');
    $e.prop('hidden', !(q && !n));
  }
  $t.on('click', function () {
    if ($q.val()) { $q.val(''); }
    show(+$(this).data('t')); apply();
    if (window.innerWidth < 980) this.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  });
  $x.find('[data-f] button').on('click', function () {
    $(this).addClass('on').siblings().removeClass('on'); f = $(this).data('v'); apply();
  });
  $q.on('input', apply);
  var $b = $x.find('[data-body]'), $m = $x.find('.dz-fx-main');
  function edge() { var b = $b[0]; $m.toggleClass('at-end', b.scrollTop + b.clientHeight >= b.scrollHeight - 4); }
  $b.on('scroll', edge);
  $t.on('click', function () { $b.scrollTop(0); edge(); });
  $x.on('click', '.dz-fx-next', function () { $t.eq(+$(this).data('next')).trigger('click').trigger('focus'); });
  $t.on('keydown', function (e) {
    var k = e.key, i = $t.index(this), n = $t.length, j = -1;
    if (k === 'ArrowDown' || k === 'ArrowRight') j = (i + 1) % n;
    else if (k === 'ArrowUp' || k === 'ArrowLeft') j = (i - 1 + n) % n;
    else if (k === 'Home') j = 0; else if (k === 'End') j = n - 1;
    if (j > -1) { e.preventDefault(); $t.eq(j).trigger('click').trigger('focus'); }
  });
  $q.on('input', function () { $b.scrollTop(0); edge(); });
  apply(); edge();
});

/* vs Dokan (r49): flip tiles loop + sticky bar */
jQuery(function ($) {
  var $t = $('[data-flip] .bw-tile'); if (!$t.length) return;
  var rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var i = 0, paused = false, $wrap = $('[data-flip]');
  $wrap.on('mouseenter', function () { paused = true; $t.removeClass('f'); }).on('mouseleave', function () { paused = false; });
  if (!rm) setInterval(function () {
    if (paused || document.hidden) return;
    $t.removeClass('f'); $t.eq(i % $t.length).addClass('f'); i++;
  }, 2200);
});
jQuery(function ($) {
  var $s = $('[data-bwsticky]'), $h = $('.bw-hero'), $end = $('.bw-fin'); if (!$s.length) return;
  $(window).on('scroll', function () {
    var y = window.scrollY, past = y > $h.offset().top + $h.outerHeight() - 100;
    var atEnd = y + window.innerHeight > $end.offset().top + 120;
    var on = past && !atEnd; $s.toggleClass('on', on).attr('aria-hidden', on ? 'false' : 'true');
    $s.find('a').attr('tabindex', on ? '0' : '-1');
  });
});

/* vs Dokan (r55): idea picker, tabs open one by one on scroll (desktop) */
jQuery(function ($) {
  var $x = $('[data-ideas]'); if (!$x.length) return;
  var $scr = $('[data-scr]'), $tabs = $x.find('.bw-it'), n = $tabs.length, cur = -1;
  function show(i) {
    if (i === cur) return; cur = i;
    $tabs.removeClass('on').attr('aria-selected', 'false').eq(i).addClass('on').attr('aria-selected', 'true');
    $x.find('.bw-ip').removeClass('on').attr('hidden', true).filter('[data-p="' + i + '"]').addClass('on').removeAttr('hidden');
  }
  function desk() { return window.innerWidth > 900; }
  function onScroll() {
    if (!desk()) return;
    var top = $scr.offset().top, h = $scr.outerHeight(), vh = window.innerHeight;
    var p = (window.scrollY - top + 140) / Math.max(1, h - vh + 140);
    p = Math.min(.999, Math.max(0, p));
    show(Math.floor(p * n));
    $tabs.each(function (k) { this.style.setProperty('--pg', Math.min(1, Math.max(0, p * n - k))); });
  }
  $(window).on('scroll resize', onScroll); onScroll();
  $x.on('click', '.bw-it', function () {
    var i = $(this).data('i');
    if (!desk()) { show(i); return; }
    var top = $scr.offset().top, h = $scr.outerHeight(), vh = window.innerHeight;
    var y = top - 140 + (i + .5) / n * (h - vh + 140);
    window.scrollTo({ top: y, behavior: 'smooth' });
  });
});
})(jQuery);
