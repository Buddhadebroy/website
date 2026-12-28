/* js/inline-moodle-plugins-themes-fe3c.js */
(function(){
 var q=document.getElementById('apq'),cards=[].slice.call(document.querySelectorAll('.ap-c')),n=document.getElementById('apn'),e=document.getElementById('ape');
 var cb=document.querySelectorAll('.ap-filters button'),tb=document.querySelectorAll('.ap-type button'),c='all',t='all';
 function run(){var s=(q.value||'').trim().toLowerCase(),k=0;cards.forEach(function(x){var ok=(c==='all'||x.dataset.cat===c)&&(t==='all'||x.dataset.type===t)&&(!s||x.dataset.q.indexOf(s)>-1);x.hidden=!ok;if(ok)k++});n.textContent=k;e.hidden=k>0}
 function set(list,b){list.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')})}
 cb.forEach(function(b){b.addEventListener('click',function(){c=b.dataset.c;set(cb,b);run();if(window.scrollY<200)document.getElementById('catalogue').scrollIntoView({behavior:'smooth'})})});
 tb.forEach(function(b){b.addEventListener('click',function(){t=b.dataset.t;set(tb,b);run()})});
 q.addEventListener('input',run);
 document.getElementById('apr').addEventListener('click',function(){q.value='';c='all';t='all';set(cb,cb[0]);set(tb,tb[0]);run()});
})();

;