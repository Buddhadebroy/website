/* Scroll animation classes. The list of classes is at the top of animations.css. */
jQuery(function ($) {
  var types = '.mvx-reveal,.mvx-reveal-left,.mvx-reveal-right,.mvx-reveal-down,.mvx-reveal-zoom,.mvx-reveal-fade';
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  $('.mvx-stagger,.mvx-stagger-fast,.mvx-stagger-slow').each(function () {
    var $box = $(this), $items = $box.find('.mvx-reveal-item');
    var step = $box.hasClass('mvx-stagger-fast') ? 0.06 : $box.hasClass('mvx-stagger-slow') ? 0.2 : 0.1;
    if (!$items.length) {
      var $parent = $box;
      while ($parent.children().length === 1 && $parent.children().children().length) $parent = $parent.children();
      $items = $parent.children();
    }
    $items.addClass('mvx-anim').each(function (i) { this.style.setProperty('--delay', (i * step) + 's'); });
  });
  $(types).addClass('mvx-anim');

  function count(el) {
    var match = el.textContent.match(/^([^\d]*)([\d,.]+)([\s\S]*)$/);
    if (!match || still) return;
    var text = el.textContent, to = parseFloat(match[2].replace(/,/g, '')), digits = (match[2].split('.')[1] || '').length;
    $({ v: 0 }).animate({ v: to }, {
      duration: 1600,
      step: function (v) { el.textContent = match[1] + v.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits }) + match[3]; },
      complete: function () { el.textContent = text; }
    });
  }

  if (!('IntersectionObserver' in window)) { $('.mvx-anim').addClass('mvx-in'); return; }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var repeat = entry.target.classList.contains('mvx-reveal-repeat');
      if (entry.isIntersecting) {
        entry.target.classList.add('mvx-in');
        if (entry.target.classList.contains('mvx-count')) count(entry.target);
        if (!repeat) observer.unobserve(entry.target);
      } else if (repeat) {
        entry.target.classList.remove('mvx-in');
      }
    });
  }, { threshold: 0.1 });
  $('.mvx-anim,.mvx-count').each(function () { observer.observe(this); });
});
