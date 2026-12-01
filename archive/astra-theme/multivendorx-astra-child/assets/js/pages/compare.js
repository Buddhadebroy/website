(function ($) {
/* compare features: search, differences, exclusives, collapse, area nav */
$(function(){
  var $r=$('[data-nc]'); if(!$r.length)return;
  var $rows=$r.find('.nc-r');
  $rows.each(function(){var $n=$(this).find('.nm');$n.data('raw',$n.text());});
  function apply(){
    var q=$.trim($r.find('.mvx-search').val()||'').toLowerCase(),diff=$r.find('[data-nc-diff]').hasClass('on'),ex=$r.find('[data-nc-ex]').hasClass('on'),n=0,
        re=q?new RegExp('('+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig'):null;
    $r.find('.nc-s').each(function(){
      var $s=$(this),c=0;
      $s.find('.nc-r').each(function(){
        var $c=$(this),$n=$c.find('.nm'),raw=$n.data('raw'),ok=(!q||raw.toLowerCase().indexOf(q)>-1)&&(!diff||$c.data('diff')==1)&&(!ex||$c.data('ex')==1);
        $c.toggle(ok);if(ok)c++;
        var h=$('<i>').text(raw).html();$n.html(re&&ok?h.replace(re,'<mark>$1</mark>'):h);
      });
      $s.toggle(c>0);if(q||diff||ex)$s.addClass('open');n+=c;
    });
    $r.find('[data-nc-n]').text(n);$r.find('.nc-empty').prop('hidden',n>0);
  }
  $r.on('input','.mvx-search',apply);
  $r.find('[data-nc-diff],[data-nc-ex]').addClass('mvx-click').attr({role:'button',tabindex:0}).on('click',function(){$(this).toggleClass('on').attr('aria-pressed',$(this).hasClass('on'));apply();}).on('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();$(this).trigger('click');}});
  $r.on('click','.nc-sh',function(){var $s=$(this).closest('.nc-s').toggleClass('open');$(this).attr('aria-expanded',$s.hasClass('open'));});
  var $a=$r.find('.nc-side a'),secs=$a.map(function(){return document.querySelector($(this).attr('href'));}).get();
  $a.on('click',function(){$($(this).attr('href')).addClass('open');});
  function spy(){var k=-1;secs.forEach(function(s,i){if(s&&s.offsetParent&&s.getBoundingClientRect().top<=220)k=i;});$a.each(function(){$(mvxItem(this)).removeClass('on');});if(k>-1)$(mvxItem($a[k])).addClass('on');}
  $(window).on('scroll',spy);spy();
});
})(jQuery);
