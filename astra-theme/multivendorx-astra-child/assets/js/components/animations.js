/* Scroll animation classes. The list of classes is at the top of animations.css. */
jQuery(function ($) {
  var types = '.mvxt-reveal,.mvxt-reveal-left,.mvxt-reveal-right,.mvxt-reveal-down,.mvxt-reveal-zoom,.mvxt-reveal-fade';
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  $('.mvxt-stagger,.mvxt-stagger-fast,.mvxt-stagger-slow').each(function () {
    var $box = $(this), $items = $box.find('.mvxt-reveal-item');
    var step = $box.hasClass('mvxt-stagger-fast') ? 0.06 : $box.hasClass('mvxt-stagger-slow') ? 0.2 : 0.1;
    if (!$items.length) {
      var $parent = $box;
      while ($parent.children().length === 1 && $parent.children().children().length) $parent = $parent.children();
      $items = $parent.children();
    }
    $items.addClass('mvxt-anim').each(function (i) { this.style.setProperty('--delay', (i * step) + 's'); });
  });
  $(types).addClass('mvxt-anim');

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

  if (!('IntersectionObserver' in window)) { $('.mvxt-anim').addClass('mvxt-in'); return; }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var repeat = entry.target.classList.contains('mvxt-reveal-repeat');
      if (entry.isIntersecting) {
        entry.target.classList.add('mvxt-in');
        if (entry.target.classList.contains('mvxt-count')) count(entry.target);
        if (!repeat) observer.unobserve(entry.target);
      } else if (repeat) {
        entry.target.classList.remove('mvxt-in');
      }
    });
  }, { threshold: 0.1 });
  $('.mvxt-anim,.mvxt-count').each(function () { observer.observe(this); });
});
