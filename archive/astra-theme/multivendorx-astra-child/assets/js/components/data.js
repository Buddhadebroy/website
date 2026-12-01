/* Small helpers for Kadence blocks. Loads before the other scripts of a page. */
(function ($) {
  /* A class like "mvx-set-data-c--rental" becomes the attribute data-c="rental", for the scripts below. */
  document.querySelectorAll('[class*="mvx-set-"]').forEach(function (el) {
    var found = {};
    el.className.split(/\s+/).forEach(function (name) {
      var m = /^mvx-set-([a-z-]+?)(?:--(.+))?$/.exec(name);
      if (m) { (found[m[1]] = found[m[1]] || []).push(m[2] || ''); }
      if (name === 'mvx-set-hidden') { el.classList.remove(name); }
    });
    Object.keys(found).forEach(function (key) { el.setAttribute(key, found[key].join(' ')); });
  });

  /* The box that holds the inner blocks of a Section, Row Layout or Icon List. */
  window.mvxBox = function (el) {
    return el.querySelector(':scope > .kt-inside-inner-col, :scope > .kt-row-column-wrap, :scope > ul') || el;
  };

  /* The block that a link or text belongs to. */
  window.mvxItem = function (el) {
    return el.closest('.wp-block-kadence-advancedheading, .kb-button, .wp-block-kadence-column') || el;
  };

  /* Blocks used as buttons also work with the keyboard. */
  $('.mvx-click').each(function () {
    if (!$(this).is('a, button')) { $(this).attr({ role: 'button', tabindex: 0 }); }
  }).on('keydown', function (e) {
    if (e.target === this && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); $(this).trigger('click'); }
  });
})(jQuery);
