/* js/policy.js */
/* Policy pages: the contents list marks the section being read and opens its part; on phones the list opens and closes.
   Without this script the whole list is shown. */
(function(){
  var d=document,toc=d.querySelector('.po-toc');if(!toc)return;
  d.documentElement.classList.add('po-js');
  var links=[].slice.call(toc.querySelectorAll('.po-links a')),parts=[].slice.call(toc.querySelectorAll('.po-part')),title=toc.querySelector('.po-toc-t'),now=null;
  var marks=links.map(function(a){return{a:a,el:d.getElementById((a.hash||'').slice(1)),part:a.closest('.po-part')}}).filter(function(m){return m.el});
  if(!marks.length)return;
  function read(){
    var hit=marks[0],at=hit.el.getBoundingClientRect().top;
    marks.forEach(function(m){var y=m.el.getBoundingClientRect().top;
      /* two boxes side by side: the one the reader chose */
      if(y<170&&(y>at||m.a.hash===location.hash)){hit=m;at=y}});
    if(hit===now)return;now=hit;
    marks.forEach(function(m){m.a.classList.toggle('po-on',m===hit);if(m===hit)m.a.setAttribute('aria-current','true');else m.a.removeAttribute('aria-current')});
    parts.forEach(function(p){p.classList.toggle('po-open',p===hit.part)});
    if(toc.scrollHeight>toc.clientHeight+2){toc.scrollTop+=hit.a.getBoundingClientRect().top-toc.getBoundingClientRect().top-toc.clientHeight/2}
  }
  var wait=0;
  addEventListener('scroll',function(){if(!wait)wait=requestAnimationFrame(function(){wait=0;read()})},{passive:true});
  addEventListener('resize',read);addEventListener('hashchange',read);read();
  function flip(open){toc.classList.toggle('po-open',open);title.setAttribute('aria-expanded',toc.classList.contains('po-open'))}
  var small=matchMedia('(max-width:960px)');
  function mode(){if(small.matches){title.setAttribute('role','button');title.tabIndex=0;flip(false)}else{['role','tabindex','aria-expanded'].forEach(function(n){title.removeAttribute(n)})}}
  mode();small.addEventListener('change',mode);
  title.addEventListener('click',function(){if(small.matches)flip(!toc.classList.contains('po-open'))});
  title.addEventListener('keydown',function(e){if(small.matches&&(e.key==='Enter'||e.key===' ')){e.preventDefault();flip(!toc.classList.contains('po-open'))}});
  toc.addEventListener('click',function(e){if(small.matches&&e.target.closest('.po-links a'))flip(false)});
})();

;