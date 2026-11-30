(function ($) {
/* features page: readable list; area nav scrollspy, plan and search filters */
$(function(){
  var $r=$('[data-fl]'); if(!$r.length)return;
  var st={p:'all',q:''},$a=$r.find('.fl-nav a'),secs=$a.map(function(){return document.querySelector($(this).attr('href'));}).get();
  function run(){
    var n=0;
    $r.find('.fl-s').each(function(){var c=0;$(this).find('[data-p]').each(function(){var $l=$(this),ok=(st.p==='all'||$l.data('p')===st.p)&&(!st.q||$l.text().toLowerCase().indexOf(st.q)>-1);$l.toggle(ok);if(ok)c++;});$(this).toggle(c>0);n+=c;});
    $r.find('.fl-empty').prop('hidden',n>0);spy();
  }
  function spy(){var k=-1;secs.forEach(function(s,i){if(s&&s.offsetParent&&s.getBoundingClientRect().top<=160)k=i;});$a.each(function(){$(mvxItem(this)).removeClass('on');});if(k>-1)$(mvxItem($a[k])).addClass('on');
    var on=k>-1?mvxItem($a[k]):null;if(on&&window.innerWidth<=900){var nav=on.parentNode;nav.scrollLeft=on.offsetLeft-nav.clientWidth/2+on.clientWidth/2;}}
  $r.on('input','.mvx-search',function(){st.q=$.trim(this.value).toLowerCase();run();});
  $r.on('click','[data-fl-p]',function(){$r.find('[data-fl-p]').removeClass('on');$(this).addClass('on');st.p=$(this).data('fl-p');run();});
  $(window).on('scroll',spy);spy();
});
})(jQuery);
