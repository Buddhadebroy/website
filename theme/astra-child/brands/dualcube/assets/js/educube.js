/* js/educube.js */
/* Educube pages: header shadow, reveal on scroll, graphics that build up and replay, hero notifications.
   Without this script every section and graphic is shown in full. */
(function(){
  var d=document,root=d.documentElement;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var head=d.querySelector('.site-head');
  addEventListener('scroll',function(){head&&head.classList.toggle('scrolled',scrollY>8)},{passive:true});
  if(reduce||!('IntersectionObserver' in window)){[].forEach.call(d.querySelectorAll('.ec-g'),function(g){g.classList.add('on')});return}
  root.classList.add('ec-js');

  /* Sections fade in, staggered within each group */
  var seen=new Map();
  [].forEach.call(d.querySelectorAll('.ec-r'),function(el){var p=el.parentNode,i=seen.get(p)||0;seen.set(p,i+1);el.style.transitionDelay=Math.min(i,5)*0.08+'s'});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -8% 0px'});
  [].forEach.call(d.querySelectorAll('.ec-r'),function(el){io.observe(el)});

  /* Graphics: build up when seen, replay every few seconds while on screen */
  function replay(g){g.classList.remove('on');void g.offsetWidth;g.classList.add('on')}
  var gio=new IntersectionObserver(function(es){es.forEach(function(e){var g=e.target;
    if(e.isIntersecting){if(!g._t){replay(g);g._t=setInterval(function(){replay(g)},+(g.dataset.loop||9000))}}
    else if(g._t){clearInterval(g._t);g._t=null}
  })},{threshold:.35});
  [].forEach.call(d.querySelectorAll('.ec-g'),function(g){gio.observe(g)});

  /* Hero: notifications one after another */
  [].forEach.call(d.querySelectorAll('.ec-toast[data-msgs]'),function(t){
    var m=JSON.parse(t.dataset.msgs),i=0,ic=t.querySelector('.ui-ic'),b=t.querySelector('b'),s=t.querySelector('small');
    setInterval(function(){i=(i+1)%m.length;ic.textContent=m[i][0];ic.style.setProperty('--c',m[i][3]||'#16a34a');b.textContent=m[i][1];s.textContent=m[i][2];t.classList.remove('swap');void t.offsetWidth;t.classList.add('swap')},3200);
  });
})();

;