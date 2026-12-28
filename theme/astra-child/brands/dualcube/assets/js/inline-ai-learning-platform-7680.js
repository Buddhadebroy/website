/* js/inline-ai-learning-platform-7680.js */
(function(){var f=document.getElementById('plan');if(!f)return;
function list(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1]}
function upd(){var t=f.dataset.fmt,q=[];
 [].forEach.call(f.querySelectorAll('fieldset[data-g]'),function(fs){var v=[].map.call(fs.querySelectorAll('[aria-pressed="true"]'),function(b){return b.dataset.v});
  t=t.replace('{'+fs.dataset.g+'}',v.length?list(v):fs.dataset.empty);q.push(fs.dataset.g+'='+encodeURIComponent(v.join(', ')))});
 document.getElementById('pq-line').innerHTML='<b>'+f.dataset.lab+'</b> '+t.charAt(0).toUpperCase()+t.slice(1);
 var a=document.getElementById('pq-go');a.href=a.href.split('?')[0]+'?service='+encodeURIComponent(f.dataset.svc)+'&'+q.join('&')}
f.addEventListener('click',function(e){var b=e.target.closest('button[data-v]');if(!b)return;var fs=b.closest('fieldset');
 if(fs.hasAttribute('data-single')){[].forEach.call(fs.querySelectorAll('button[data-v]'),function(x){x.setAttribute('aria-pressed',x===b?'true':'false')})}
 else b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');upd()});
f.addEventListener('submit',function(e){e.preventDefault()});upd()})();

;