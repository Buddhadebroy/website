/* Blog category buttons and search. */
jQuery(function ($) {
  var $w = $(window);

  /* blog: category chips + search */
  $('[data-bl]').each(function () {
    var $r = $(this), cat = 'All', $q = $('[data-bl-q]');
    function apply() {
      var q = ($q.val() || '').trim().toLowerCase(), n = 0;
      $r.find('.bl-card').each(function () {
        var ok = (cat === 'All' || $(this).data('bc') === cat) && (!q || $(this).data('n').indexOf(q) > -1);
        $(this).toggle(ok); if (ok) n++;
      });
      $r.find('[data-bl-n]').text(n); $r.find('.fp-empty').prop('hidden', n > 0);
    }
    $r.find('.bl-c').on('click', function () { cat = $(this).data('bc'); $(this).addClass('on').siblings().removeClass('on'); apply(); });
    $q.on('input', function () { apply(); if (this.value.length === 1) $('html,body').animate({ scrollTop: $r.offset().top - 90 }, 400); });
  });
});
