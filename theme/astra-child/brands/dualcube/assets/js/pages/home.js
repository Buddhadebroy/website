/* js/inline-how-it-works-step-7105.js */
/* How it works: step 1, 2, 3 in turn; lines join your step and DualCube's step to the result */
(function(){
  var hx=document.querySelector('.hx');if(!hx)return;
  var you=hx.querySelectorAll('.hx-you li'),dc=hx.querySelectorAll('.hx-dc li'),res=hx.querySelector('.hx-res');
  var NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('class','hx-lines');svg.setAttribute('aria-hidden','true');hx.appendChild(svg);
  var step=1,timer,held=false,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,SLOW=.6;
  function slow(){requestAnimationFrame(function(){hx.getAnimations({subtree:true}).forEach(function(a){a.playbackRate=SLOW})})}
  function el(n,a){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);svg.appendChild(e);return e}
  function draw(){
    svg.innerHTML='';if(innerWidth<=1000)return;
    var b=hx.getBoundingClientRect(),rr=res.getBoundingClientRect(),x2=rr.left-b.left,y2=rr.top+rr.height/2-b.top;
    [you[step-1],dc[step-1]].forEach(function(li){
      var r=li.getBoundingClientRect(),x1=r.right-b.left,y1=r.top+r.height/2-b.top,m=(x2-x1)*.55;
      el('path',{d:'M'+x1+' '+y1+' C'+(x1+m)+' '+y1+' '+(x2-m)+' '+y2+' '+x2+' '+y2});
      el('circle',{cx:x1,cy:y1,r:5});
    });
    el('circle',{cx:x2,cy:y2,r:6,'class':'end'});
  }
  function go(n){
    step=n;
    var scr=hx.querySelectorAll('.hq-s');function show(k){scr.forEach(function(e,i){e.classList.toggle('on',i===k-1)})}
    show(0);void hx.offsetWidth;
    if(n===1&&!reduce){hx.setAttribute('data-s','0');setTimeout(function(){if(step===1){hx.setAttribute('data-s','1');show(1);slow()}},350)}else{hx.setAttribute('data-s',n);show(n)}slow();
    if(n===3)hx.querySelectorAll('.hx-stats b[data-to]').forEach(function(b){var to=+b.dataset.to,pre=b.dataset.pre||'',t0=null;
      if(reduce){b.textContent=pre+to.toLocaleString('en-US');return}
      function f(ts){t0=t0||ts;var k=Math.min(1,(ts-t0)/3000),v=Math.round(to*(1-Math.pow(1-k,3)));b.textContent=pre+v.toLocaleString('en-US');if(k<1&&step===3)requestAnimationFrame(f)}
      b.textContent=pre+'0';setTimeout(function(){requestAnimationFrame(f)},10200)});
    [you,dc].forEach(function(l){l.forEach(function(li,i){li.classList.toggle('on',i===n-1)})});
    draw();
  }
  var D=[28500,15000,16700];function loop(){clearTimeout(timer);if(held||reduce)return;timer=setTimeout(function(){go(step%3+1);loop()},D[step-1])}
  [you,dc].forEach(function(l){l.forEach(function(li,i){li.addEventListener('click',function(){held=true;clearInterval(timer);go(i+1)})})});
  go(reduce?3:1);loop();
  addEventListener('resize',draw);addEventListener('load',draw);
})();

;
/* js/inline-first-screen-scale-the-707e.js */
/* First screen: scale the classroom-to-academy picture to its column (from the original github.io homepage) */
(function(){var h=document.querySelector('.hz');if(!h)return;function f(){h.style.setProperty('--s',h.clientWidth/560)}f();if('ResizeObserver' in window)new ResizeObserver(f).observe(h);else addEventListener('resize',f)})();

;