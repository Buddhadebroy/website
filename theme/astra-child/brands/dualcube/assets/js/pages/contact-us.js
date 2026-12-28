/* js/inline-company-pages-scroll-reveal-3e56.js */
/* Company pages: scroll reveal and stepped forms (Back / Next / Submit). */
(function(){
  var d=document;d.documentElement.classList.add('js');
  var els=[].slice.call(d.querySelectorAll('.rvl')),seen=new Map();
  els.forEach(function(el){var p=el.parentNode,i=seen.get(p)||0;seen.set(p,i+1);el.style.setProperty('--d',Math.min(i,5)*0.09+'s')});
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.12});els.forEach(function(e){io.observe(e)})}else els.forEach(function(e){e.classList.add('in')});
  d.querySelectorAll('.fm:has([data-back])').forEach(function(card){
    var form=card.querySelector('form'),sets=[].slice.call(form.querySelectorAll('fieldset')),dots=[].slice.call(card.querySelectorAll('.fm-steps span')),
        back=form.querySelector('[data-back]'),next=form.querySelector('[data-next]'),send=form.querySelector('[data-send]'),i=0;
    function show(k){i=k;sets.forEach(function(s,j){s.classList.toggle('on',j===k)});dots.forEach(function(s,j){s.classList.toggle('on',j===k);s.classList.toggle('done',j<k)});
      back.hidden=k===0;next.hidden=k===sets.length-1;send.hidden=k!==sets.length-1}
    function ok(){var bad=[].slice.call(sets[i].querySelectorAll('input,select,textarea')).filter(function(f){return !f.checkValidity()});if(bad.length){bad[0].reportValidity();return false}return true}
    next.addEventListener('click',function(){if(ok())show(i+1)});
    back.addEventListener('click',function(){show(i-1)});
    show(0);
  });
})();

;