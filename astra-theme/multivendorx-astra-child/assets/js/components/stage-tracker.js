(function ($) {
/* niche playbook: sticky stage tracker */
$(function(){
  var nav=document.querySelector('.np-snav'); if(!nav)return;
  var secs=[].slice.call(document.querySelectorAll('section[data-stage]')), links=[].slice.call(nav.querySelectorAll('a'));
  function upd(){
    var mid=window.innerHeight*0.45, cur=-1;
    secs.forEach(function(s){var r=s.getBoundingClientRect(); if(r.top<mid&&r.bottom>mid) cur=+s.getAttribute('data-stage');});
    nav.classList.toggle('show',cur>=0);
    links.forEach(function(a,i){var b=mvxItem(a);b.classList.toggle('on',i===cur);b.classList.toggle('done',cur>=0&&i<cur);});
  }
  window.addEventListener('scroll',upd,{passive:true}); window.addEventListener('resize',upd); upd();
});
})(jQuery);
