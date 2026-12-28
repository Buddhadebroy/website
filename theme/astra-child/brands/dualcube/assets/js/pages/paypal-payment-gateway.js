/* js/inline-paypal-payment-gateway-90a5.js */
document.addEventListener('DOMContentLoaded',function(){
  var hero=document.getElementById('top-hero'),bar=document.getElementById('mz-bar');
  var heroOpts=[].slice.call(document.querySelectorAll('#buy button')),barOpts=[].slice.call(bar.querySelectorAll('.mz-bar-pt button'));
  var ind=bar.querySelector('.mz-bar-ind'),cur=0;
  /* Slide the highlight under the selected plan */
  function place(){var b=barOpts[cur];ind.style.width=b.offsetWidth+'px';ind.style.transform='translateX('+b.offsetLeft+'px)'}
  function pick(i){
    cur=i;
    heroOpts.forEach(function(b,j){b.setAttribute('aria-checked',j===i)});
    barOpts.forEach(function(b,j){b.setAttribute('aria-checked',j===i)});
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
  place();
  check();
});

;