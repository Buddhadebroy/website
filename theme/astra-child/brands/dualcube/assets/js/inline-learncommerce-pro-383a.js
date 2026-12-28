/* js/inline-learncommerce-pro-383a.js */
document.addEventListener('DOMContentLoaded',function(){
  var hero=document.getElementById('top-hero')||document.getElementById('buy'),bar=document.getElementById('mz-bar');
  var heroOpts=[].slice.call(document.querySelectorAll('#buy button')),barOpts=[].slice.call(bar.querySelectorAll('.mz-bar-pt button'));
  var ind=bar.querySelector('.mz-bar-ind'),cur=0;
  var buy=[].slice.call(document.querySelectorAll('.mz-buynow')),cards=[].slice.call(document.querySelectorAll('.mz-plans .mz-pb'));
  /* In the shop each plan has its own cart link (data-cart): Buy Now opens the selected plan, a price card its own */
  function link(a,i){var u=heroOpts[i]&&heroOpts[i].getAttribute('data-cart');if(u)a.href=u}
  /* Slide the highlight under the selected plan */
  function place(){var b=barOpts[cur];ind.style.width=b.offsetWidth+'px';ind.style.transform='translateX('+b.offsetLeft+'px)'}
  function pick(i){
    cur=i;
    heroOpts.forEach(function(b,j){b.setAttribute('aria-checked',j===i)});
    barOpts.forEach(function(b,j){b.setAttribute('aria-checked',j===i)});
    buy.forEach(function(a){link(a,i)});
    place();
  }
  heroOpts.forEach(function(b,i){b.addEventListener('click',function(){pick(i)})});
  barOpts.forEach(function(b,i){b.addEventListener('click',function(){pick(i)})});
  /* Show the bar only after the whole hero has scrolled above the screen */
  function check(){
    var on=hero.getBoundingClientRect().bottom<=0;
    bar.classList.toggle('on',on);
    document.body.classList.toggle('mz-bar-on',on);
  }
  addEventListener('scroll',check,{passive:true});
  addEventListener('resize',function(){check();place()});
  cards.forEach(link);
  pick(0);
  check();
});

;