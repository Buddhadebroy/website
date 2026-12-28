/* js/inline-payment-gateway-integration-a63a.js */
(function(){var f=document.getElementById('plan');if(!f)return;
function list(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1]}
function pick(g){return [].map.call(f.querySelectorAll('[data-g="'+g+'"] [aria-pressed="true"]'),function(b){return b.dataset.v})}
function upd(){var p=pick('platform'),g=pick('gateway'),c=pick('pricing');
 var t='<b>Your integration:</b> '+(p.length?list(p):'your platform')+' with '+(g.length?list(g):'your gateway')+(c.length?', for '+list(c):'')+'.';
 document.getElementById('pq-line').innerHTML=t.charAt(0)+t.slice(1);
 var q=['platform='+encodeURIComponent(p.join(', ')),'gateway='+encodeURIComponent(g.join(', ')),'pricing='+encodeURIComponent(c.join(', '))].join('&');
 var a=document.getElementById('pq-go');a.href=a.href.split('?')[0]+'?'+q}
f.addEventListener('click',function(e){var b=e.target.closest('button[data-v]');if(!b)return;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');upd()});
f.addEventListener('submit',function(e){e.preventDefault()});upd()})();

;