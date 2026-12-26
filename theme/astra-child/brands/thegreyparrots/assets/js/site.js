/* js/thegreyparrots.js */
(function(){
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* nav */
  var hdr=$('#hdr'),b=$('#burger'),m=$('#menu');
  function closeM(){m.classList.remove('open');b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Open menu')}
  if(b&&m){
  b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu')});
  m.addEventListener('click',function(e){if(e.target.closest('a'))closeM()});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('open')){closeM();b.focus()}});
  }

  /* nav dropdowns: hover on desktop, click/tap everywhere, Esc or outside click closes */
  var desk=matchMedia('(min-width:981px) and (hover:hover)');
  (m?$$('.dd',m):[]).forEach(function(dd){var btn=$('.dd-btn',dd),t;if(!btn)return;
    function set(o){dd.classList.toggle('open',o);btn.setAttribute('aria-expanded',o)}
    btn.addEventListener('click',function(){set(desk.matches&&dd.matches(':hover')?true:!dd.classList.contains('open'))});
    dd.addEventListener('mouseenter',function(){if(desk.matches){clearTimeout(t);set(true)}});
    dd.addEventListener('mouseleave',function(){if(desk.matches)t=setTimeout(function(){set(false)},180)});
    dd.addEventListener('focusout',function(e){if(desk.matches&&!dd.contains(e.relatedTarget))set(false)});
    document.addEventListener('click',function(e){if(!dd.contains(e.target))set(false)});
    addEventListener('keydown',function(e){if(e.key==='Escape'&&dd.classList.contains('open')){set(false);btn.focus()}});
  });

  /* ---------- flight path: the parrot leads the story ---------- */
  var main=$('#main'),svg=$('#flight'),trail=$('#trail'),pilot=$('#pilot'),hero=$('#birdHero'),land=$('#landing');
  var samples=[],L=0,ticking=false,lastX=null;
  function off(el){var r=el.getBoundingClientRect(),mr=main.getBoundingClientRect();return {x:r.left-mr.left,y:r.top-mr.top,w:r.width,h:r.height}}
  function build(){
    if(innerWidth<1240)return;
    var W=main.clientWidth,H=main.scrollHeight;svg.setAttribute('width',W);svg.setAttribute('height',H);svg.setAttribute('viewBox','0 0 '+W+' '+H);
    var gut=(W-1200)/2, L1=Math.max(18,gut*.55), R1=W-L1;
    var hb=off(hero),start={x:hb.x+hb.w*.78,y:hb.y+hb.h*.8};
    var secs=['#problem','#how','#industries','#trust','#contact'];
    var d='M'+start.x+' '+start.y, cx=start.x, cy=start.y, side=R1;
    // leave the hero: drop to the right gutter just above the first section
    var f0=off($(secs[0])).y+40;
    d+=' C'+cx+' '+(cy+120)+' '+side+' '+(f0-120)+' '+side+' '+f0; cx=side; cy=f0;
    for(var i=1;i<secs.length;i++){
      var top=off($(secs[i])).y, yA=top+24, yB=top+96, other=(cx===R1?L1:R1);
      if(i===secs.length-1)other=L1;
      d+=' L'+cx+' '+yA;
      if(other!==cx){d+=' C'+cx+' '+(yA+46)+' '+other+' '+(yB-46)+' '+other+' '+yB}else{d+=' L'+cx+' '+yB}
      cx=other; cy=yB;
    }
    var lb=off(land), lx=lb.x-58, ly=lb.y+lb.h*.55;
    d+=' L'+cx+' '+(ly-50)+' C'+cx+' '+ly+' '+(lx-90)+' '+ly+' '+lx+' '+ly;
    trail.setAttribute('d',d);L=trail.getTotalLength();samples=[];
    for(var s=0;s<=L;s+=12){var pt=trail.getPointAtLength(s);samples.push([s,pt.x,pt.y])}
    trail.style.strokeDashoffset=0;
    update();
  }
  function update(){
    ticking=false;if(!samples.length)return;
    var mr=main.getBoundingClientRect(),target=innerHeight*.55-mr.top;
    var idx=0;for(var i=0;i<samples.length;i++){if(samples[i][2]<=target)idx=i;else break}
    var sl=samples[idx][0];
    /* reveal trail up to sl using a mask-free trick: dash pattern for visible part */
    var clip=document.getElementById('clipRect');
    clip.setAttribute('height',Math.max(0,samples[idx][2]+4));
    var p=samples[idx],nx=samples[Math.min(idx+2,samples.length-1)];
    var started=target>samples[0][2]+40, done=idx>=samples.length-2;
    pilot.classList.toggle('on',started&&!done);
    hero.style.opacity=started?.0001:1; hero.style.transition='opacity .4s';
    land.style.opacity=done?1:0;
    pilot.style.transform='translate('+(p[1]-37)+'px,'+(p[2]-40)+'px)';
    if(nx[1]-p[1]>1)pilot.classList.add('flip');else if(nx[1]-p[1]<-1)pilot.classList.remove('flip');
  }
  var hasFlight=svg&&trail&&pilot&&hero&&land&&['#problem','#how','#industries','#trust','#contact'].every(function(s){return $(s)});
  if(!RM&&innerWidth>=1240&&hasFlight){
    var ns='http://www.w3.org/2000/svg',defs=document.createElementNS(ns,'defs'),cp=document.createElementNS(ns,'clipPath'),rc=document.createElementNS(ns,'rect');
    cp.setAttribute('id','trailClip');rc.setAttribute('id','clipRect');rc.setAttribute('x','-50');rc.setAttribute('y','0');rc.setAttribute('width','99999');rc.setAttribute('height','0');
    cp.appendChild(rc);defs.appendChild(cp);svg.insertBefore(defs,trail);trail.setAttribute('clip-path','url(#trailClip)');
    land.style.opacity=0;land.style.transition='opacity .4s';
    addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});
    var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(build,200)});
    addEventListener('load',build);if(document.fonts)document.fonts.ready.then(build);build();
  }

  /* ---------- v3 fold: reveal, counters, toast, leak sync, progress ---------- */
  function countUp(el){/* the number in the text (edited in WordPress), else data-count */var m=(el.textContent||'').replace(/,/g,'').match(/\d*\.?\d+/),to=m?parseFloat(m[0]):parseFloat(el.dataset.count),pre=el.dataset.pre||'',suf=el.dataset.suf||'',dec=+(el.dataset.dec||0),fmt=el.dataset.fmt;
    function out(v){v=v.toFixed(dec);if(fmt)v=Number(v).toLocaleString('en-US');el.textContent=pre+v+suf}
    if(RM){out(to);return}var t0=null;(function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/1600,1);out(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(performance.now())}
  var rio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');$$('[data-count]',e.target).forEach(countUp);rio.unobserve(e.target)})},{threshold:.15});
  $$('.v3 .rv').forEach(function(el){rio.observe(el)});
  var toast=$('#toast'),tT=$('#toastT'),tm=[['New qualified enquiry','B2B · just now'],['Enrolment booked','Education · 2 min ago'],['Order #1042 · repeat buyer','eCommerce · 5 min ago'],['Lead routed to sales','WhatsApp · just now']],ti=0;
  if(toast&&toast.dataset.msgs)tm=toast.dataset.msgs.split(';;').map(function(x){return x.split('|')});
  if(toast&&!RM)setInterval(function(){toast.classList.add('hide');setTimeout(function(){ti=(ti+1)%tm.length;tT.innerHTML=tm[ti][0]+'<small>'+tm[ti][1]+'</small>';toast.classList.remove('hide')},450)},3200);
  var lcards=$$('.leak-card'),lks=$$('.fz .lk').concat($$('.lchip')),li=0,lHold=false;
  function lhot(n){lcards.forEach(function(c){c.classList.toggle('hot',c.dataset.leak==n)});lks.forEach(function(g){g.classList.toggle('hot',g.dataset.leak==n)})}
  lcards.forEach(function(c){c.addEventListener('mouseenter',function(){lHold=true;lhot(c.dataset.leak)});c.addEventListener('focus',function(){lHold=true;lhot(c.dataset.leak)});c.addEventListener('mouseleave',function(){lHold=false});c.addEventListener('blur',function(){lHold=false})});
  lhot(1);if(!RM)setInterval(function(){if(lHold)return;li=(li%3)+1;lhot(li)},2600);
  var prog=$('#prog');addEventListener('scroll',function(){var h=document.documentElement;if(prog)prog.style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+'%'},{passive:true});

  /* ---------- engine flywheel ---------- */
  (function(){
    var fw=$('#fw');if(!fw)return;
    var NS='http://www.w3.org/2000/svg',CX=280,CY=280,R=200,N=5,C=2*Math.PI*R;
    var icons=['i-search','i-target','i-cursor','i-loop','i-chart'],names=['Diagnose','Attract','Convert','Retain','Scale'];
    var g=$('.fw-nodes',fw),arc=$('.fw-arc',fw),comet=$('.fw-comet',fw),hubs=$$('.hub-p',fw),tabs=$$('.fw-list button'),own=$$('#fwOwn p'),nodes=[];
    arc.setAttribute('stroke-dasharray',C);arc.setAttribute('stroke-dashoffset',C);
    function ang(f){return -Math.PI/2+f*2*Math.PI}
    for(var i=0;i<N;i++){
      var a=ang(i/N),x=CX+R*Math.cos(a),y=CY+R*Math.sin(a),lx=CX+(R+70)*Math.cos(a),ly=CY+(R+70)*Math.sin(a);
      var n=document.createElementNS(NS,'g');n.setAttribute('class','fw-node');n.dataset.i=i;
      var anchor=Math.abs(Math.cos(a))<.2?'middle':(Math.cos(a)>0?'start':'end');
      if(i===0){ly=CY-R-58}
      n.innerHTML='<circle class="pulse" cx="'+x+'" cy="'+y+'" r="34"/><circle class="bg" cx="'+x+'" cy="'+y+'" r="34"/><use href="#'+icons[i]+'" x="'+(x-14)+'" y="'+(y-14)+'" width="28" height="28"/><text class="lbl" x="'+(anchor==='start'?x+48:anchor==='end'?x-48:x)+'" y="'+(i===0?y-50:y+6)+'" text-anchor="'+anchor+'">'+names[i]+'</text>';
      if(i>=1&&i<=3){n.innerHTML+='<g class="fw-badge" data-b="'+i+'"><circle cx="'+(x+26)+'" cy="'+(y-26)+'" r="12"/><text x="'+(x+26)+'" y="'+(y-22)+'" text-anchor="middle">0'+i+'</text></g>'}
      g.appendChild(n);nodes.push(n);
      (function(k){n.addEventListener('click',function(){pick(k)})})(i);
    }
    var cur=0,frac=0,anim=null,timer=null,hold=false,started=false;
    function place(f){arc.setAttribute('stroke-dashoffset',C*(1-f));var a=ang(f);comet.setAttribute('transform','translate('+(CX+R*Math.cos(a))+' '+(CY+R*Math.sin(a))+')')}
    function tween(to,done){cancelAnimationFrame(anim);var from=frac,t0=null,d=RM?1:900;
      (function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/d,1),e=1-Math.pow(1-p,3);frac=from+(to-from)*e;place(frac);if(p<1)anim=requestAnimationFrame(step);else if(done)done()})(performance.now())}
    function show(i){
      cur=i;
      nodes.forEach(function(n,k){n.classList.toggle('on',k===i);n.classList.toggle('done',k<i)});
      hubs.forEach(function(h,k){h.classList.toggle('on',k===i)});
      tabs.forEach(function(t,k){t.setAttribute('aria-selected',k===i);t.tabIndex=k===i?0:-1});
      own.forEach(function(p,k){p.hidden=k!==i});
      $$('.fw-badge',fw).forEach(function(bg){bg.classList.toggle('fixed',+bg.dataset.b<=i)});
    }
    function go(i){
      var target=i/N;
      if(i===0&&cur===N-1){tween(1,function(){frac=0;place(0)})}else tween(target);
      show(i);
    }
    function pick(i){go(i);pause(9000)}
    function next(){if(!hold)go((cur+1)%N)}
    function pause(ms){hold=true;clearTimeout(pause.t);pause.t=setTimeout(function(){hold=false},ms)}
    tabs.forEach(function(t,k){t.addEventListener('click',function(){pick(k)});
      t.addEventListener('keydown',function(e){var d=e.key==='ArrowDown'||e.key==='ArrowRight'?1:e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();var j=(cur+d+N)%N;pick(j);tabs[j].focus()}})});
    fw.addEventListener('mouseenter',function(){hold=true});fw.addEventListener('mouseleave',function(){hold=false});
    place(0);show(0);
    $$('.fixlink').forEach(function(a){a.addEventListener('click',function(){var k=+a.dataset.go;setTimeout(function(){pick(k)},500)})});
    new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){if(!started){started=true;go(0)}if(!RM&&!timer)timer=setInterval(next,3400)}
      else{clearInterval(timer);timer=null}
    })},{threshold:.35}).observe(fw);
  })();

  /* industries: before / after */
  (function(){var bx=$('#industries');if(!bx)return;var bs=$$('.sw button',bx),auto=true;
    function set(st){bx.classList.toggle('after',st==='after');bs.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.s===st)})}
    bs.forEach(function(x){x.addEventListener('click',function(){auto=false;set(x.dataset.s)})});
    new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();if(RM){set('after');return}setTimeout(function(){if(auto)set('after')},1400)}},{threshold:.45}).observe($('#bx'));
  })();

  /* offer staircase */
  (function(){var st=$('#stairs');if(!st)return;var steps=$$('.stp',st),hp=$('#hopper'),lines=$$('.st-line span'),cur=0,timer=null,auto=true;
    function pos(i,instant){var b=$('.blk',steps[i]),sr=st.getBoundingClientRect(),r=b.getBoundingClientRect();var x=r.left-sr.left+r.width/2-hp.offsetWidth/2,y=r.top-sr.top-hp.offsetHeight*.82;
      if(instant)hp.style.transition='none';hp.style.transform='translate('+x+'px,'+y+'px)';if(instant){hp.offsetWidth;hp.style.transition=''}}
    function go(i){var back=i<cur;hp.classList.toggle('flip',back);hp.classList.remove('hop');void hp.offsetWidth;if(!RM)hp.classList.add('hop');cur=i;
      steps.forEach(function(s,k){s.classList.toggle('on',k===i);s.setAttribute('aria-selected',k===i);s.tabIndex=k===i?0:-1});
      lines.forEach(function(l,k){l.classList.toggle('on',k===i)});pos(i)}
    steps.forEach(function(s,k){s.addEventListener('click',function(){auto=false;clearInterval(timer);go(k)});
      s.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){auto=false;clearInterval(timer);var j=(cur+d+4)%4;go(j);steps[j].focus()}})});
    addEventListener('resize',function(){pos(cur,true)});addEventListener('load',function(){pos(cur,true)});
    pos(0,true);
    new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){pos(cur,true);if(auto&&!RM&&!timer)timer=setInterval(function(){go((cur+1)%4)},2800)}else{clearInterval(timer);timer=null}})},{threshold:.4}).observe(st);
  })();

  (function(){var p=$('#pilot'),o=$('#offer');if(!p||!o)return;new IntersectionObserver(function(es){p.classList.toggle('away',es[0].isIntersecting)},{threshold:.25}).observe(o)})();
  (function(){var c=$('.close');if(!c||RM)return;c.style.opacity=0;new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();c.style.opacity=1;c.classList.add('go')}},{threshold:.6}).observe(c)})();
  (function(){var p=$('#pledge');if(!p)return;var fl=$$('.flip',p);
    fl.forEach(function(x){x.addEventListener('click',function(){x.classList.toggle('on')})});
    function run(){p.classList.add('go');fl.forEach(function(x,k){setTimeout(function(){x.classList.add('on')},RM?0:350+k*380)})}
    new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();run()}},{threshold:.4}).observe(p)})();
  /* testimonials */
  var qs=$$('.qslide'),qi=0;
  function q(n){qi=(qi+n+qs.length)%qs.length;qs.forEach(function(s,k){s.classList.toggle('on',k===qi)})}
  $$('.qp').forEach(function(x){x.addEventListener('click',function(){q(-1)})});$$('.qn').forEach(function(x){x.addEventListener('click',function(){q(1)})});

  /* form: connect to your real endpoint */
  var f=$('#enq');if(f)f.addEventListener('submit',function(e){e.preventDefault();if(!f.checkValidity()){f.reportValidity();return}$('#ok').style.display='block';f.querySelector('button[type=submit]').disabled=true});

  /* sticky nav */
  if(hdr){var stick=function(){hdr.classList.toggle('stuck',scrollY>40)};addEventListener('scroll',stick,{passive:true});stick()}

  /* ---------- service pages: a process step shows its screen ---------- */
  $$('.sp-process').forEach(function(s){
    var steps=$$('.sp-step',s),screens=$$('.sp-screen',s);
    function show(i){
      steps.forEach(function(o,k){o.classList.toggle('on',k===i);o.setAttribute('aria-pressed',k===i)});
      screens.forEach(function(c,k){c.classList.toggle('on',k===i)});
    }
    steps.forEach(function(b,i){
      b.setAttribute('role','button');b.tabIndex=0;b.setAttribute('aria-pressed',i===0);
      b.addEventListener('click',function(){show(i)});
      b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();show(i)}});
    });
  });
})();

;