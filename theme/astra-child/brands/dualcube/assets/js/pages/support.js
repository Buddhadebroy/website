/* js/inline-support-494d.js */
(function(){var f=document.getElementById('sp-form');if(!f||!f.querySelector('.sp-pane'))return;var s=1,p=f.querySelectorAll('.sp-pane'),d=f.querySelectorAll('.sp-steps li'),b=f.querySelector('[data-go="-1"]'),n=f.querySelector('[data-go="1"]'),sub=f.querySelector('[type=submit]'),note=f.querySelector('.sp-note');
function go(k){s=Math.max(1,Math.min(3,k));p.forEach(function(x){x.classList.toggle('on',+x.dataset.step===s)});d.forEach(function(x,i){x.classList.toggle('on',i<s)});b.hidden=s===1;n.hidden=s===3;sub.hidden=s!==3}
f.addEventListener('click',function(e){var g=e.target.closest('[data-go]');if(g)go(s+(+g.dataset.go))});
f.addEventListener('submit',function(e){e.preventDefault();note.hidden=false});})();

;