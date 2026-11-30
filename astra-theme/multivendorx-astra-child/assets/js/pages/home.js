(function ($) {
/* home: marketplace types change tab on scroll */
$(function () {
  var $pin = $('[data-mtx-pin]'); if (!$pin.length) return;
  var $x = $pin.find('[data-mtx]'), $t = $x.find('.mt-t'), n = $t.length, cur = -1;
  function active() { return $pin.height() > window.innerHeight + 100; }
  function show(i) {
    if (i === cur) return; cur = i;
    $t.removeClass('on').eq(i).addClass('on');
    $x.find('.mt-p').removeClass('on').filter('[data-mt="' + i + '"]').addClass('on');
  }
  function upd() {
    if (!active()) { $t.removeClass('done').find('.mt-pr').css('width', ''); return; }
    var top = $pin.offset().top, span = $pin.height() - window.innerHeight;
    var p = Math.min(0.9999, Math.max(0, ($(window).scrollTop() - top) / span));
    var f = p * n, i = Math.floor(f);
    show(i);
    $t.each(function (k) { $(this).toggleClass('done', k < i).find('.mt-pr').css('width', k === i ? ((f - i) * 100) + '%' : (k < i ? '100%' : '0')); });
  }
  $x.on('click', '.mt-t', function (e) {
    if (!active()) return;
    e.stopImmediatePropagation();
    var i = +$(this).data('mt'), top = $pin.offset().top, span = $pin.height() - window.innerHeight;
    $('html,body').animate({ scrollTop: top + span * (i + 0.05) / n }, 450);
  });
  $(window).on('scroll resize', upd); upd();
});


/* Home: FAQ accordion + modules filter (uploaded design) */
$(function(){
  var $f=$('.rf [data-faq]');
  if($f.length){
    var paint=function($it,open){
      var $b=$it.children('button'),$s=$b.children('span');
      $b.attr('aria-expanded',open?'true':'false');
      $it.children('p').prop('hidden',!open);
      $s.eq(0).css('color',open?'#5007aa':'#9ca3af');
      $s.eq(2).css({background:open?'#5007aa':'#f4eefb',color:open?'#fff':'#5007aa',transform:'rotate('+(open?45:0)+'deg)'});
    };
    $f.children('button').on('click',function(){
      var $it=$(this).parent(),open=$(this).attr('aria-expanded')!=='true';
      $f.each(function(){paint($(this),false)});
      if(open)paint($it,true);
    });
  }
  var $m=$('#modules');
  if(!$m.length)return;
  var CATS={"all": ["All modules", "Every module in MultiVendorX. Each one is a switch."], "marketplace_types": ["Marketplace Types", "Decide what kind of marketplace you run."], "product_types": ["Product Types", "Let stores sell more than simple products."], "store_management": ["Store Management", "The tools each store uses to run its shop."], "payment_management": ["Payment Management", "How money reaches your stores."], "shipping_management": ["Shipping Management", "How stores price and send parcels."], "customer_experience": ["Customer Experience", "Help shoppers trust and talk to stores."], "analytics_tools": ["Marketing Tools", "Help stores get found and sell more."], "marketplace_boosters": ["Marketplace Boosters", "Grow revenue and keep quality high."], "notification": ["Notification", "Keep every store in the loop."], "integration": ["Integration", "Connect the plugins you already use."]},cat='all',tier='all',$cards=$m.find('.rf-mxcard');
  var inT=function($c){var p=$c.attr('data-p')==='1';return tier==='all'||(tier==='pro'?p:!p)};
  var inC=function($c,id){return id==='all'||(' '+$c.attr('data-c')+' ').indexOf(' '+id+' ')>-1};
  var draw=function(){
    var n=0;
    $cards.each(function(){var $c=$(this),on=inC($c,cat)&&inT($c);$c.toggleClass('is-off',!on);if(on)n++});
    $m.find('[data-cat]').each(function(){
      var $b=$(this),id=$b.attr('data-cat'),on=id===cat,k=0;
      $cards.each(function(){if(inC($(this),id)&&inT($(this)))k++});
      $b.css({background:on?'#f1ebfb':'transparent',color:on?'#5007aa':'#3d4155',fontWeight:on?700:500}).attr('aria-pressed',on);
      $b.children('span').last().text(k);
    });
    $m.find('[data-tier]').each(function(){
      var $b=$(this),on=$b.attr('data-tier')===tier;
      $b.attr('aria-pressed',on);
    });
    var c=CATS[cat]||CATS.all;
    $m.find('[data-mt]').text(c[0]);$m.find('[data-mb]').text(c[1]);
    $m.find('[data-mn]').text(n===1?'1 module':n+' modules');
  };
  $m.on('click','[data-cat]',function(){cat=$(this).attr('data-cat');draw()});
  $m.on('click','[data-tier]',function(){tier=$(this).attr('data-tier');draw()});
});

/* Home: marketplace type tabs + "show all modules" */
$(function(){
  var $t=$('.nx-types');
  if($t.length){
    $t.on('click','.nx-tab',function(){
      var i=$(this).attr('data-tab');
      $t.find('.nx-tab').removeClass('is-on').attr('aria-selected','false');
      $(this).addClass('is-on').attr('aria-selected','true');
      $t.find('.nx-panel').each(function(){var on=$(this).attr('data-panel')===i;$(this).toggleClass('is-on',on).prop('hidden',!on)});
    });
  }
  var $w=$('.nx-mods');
  if(!$w.length)return;
  var open=false,LIMIT=12;
  var cut=function(){
    var n=0;
    $w.find('.rf-mxcard').each(function(){var $c=$(this);$c.removeClass('is-cut');if(!$c.hasClass('is-off')){n++;if(n>LIMIT)$c.addClass('is-cut')}});
    var short=!open&&n>LIMIT;
    $w.toggleClass('is-short',short);
    $w.find('.nx-more').prop('hidden',!short).find('button').text('Show all '+n+' modules');
  };
  $w.on('click','[data-cat],[data-tier]',function(){setTimeout(cut,0)});
  $('#modules').on('click','[data-tier]',function(){setTimeout(cut,0)});
  $w.on('click','[data-more]',function(){open=true;cut()});
  cut();
});

/* Home: how-it-works stepper */
$(function(){
  var $j=$('.nx-journey');
  if(!$j.length)return;
  var go=function(i){
    i=Math.max(0,Math.min(3,+i));
    $j[0].style.setProperty('--at',i);
    $j.find('.nx-node').each(function(k){$(this).toggleClass('is-on',k===i).toggleClass('is-done',k<i).attr('aria-current',k===i?'step':null)});
    $j.find('.nx-stage-i').each(function(k){$(this).toggleClass('is-on',k===i).prop('hidden',k!==i)});
  };
  $j.on('click','.nx-node',function(){go($(this).attr('data-step'))});
  $j.on('click','button[data-go]',function(){go($(this).attr('data-go'))});
  go(0);
});

/* Home: how-it-works scroll story */
$(function(){
  var $sx=$('.sx');
  if(!$sx.length)return;
  var $items=$sx.find('.sx-item'),$panes=$sx.find('.sx-pane'),cur=-1;
  var set=function(i){
    if(i===cur)return;cur=i;
    $items.each(function(k){$(this).toggleClass('is-on',k===i).toggleClass('is-done',k<i)});
    $panes.each(function(k){$(this).toggleClass('is-on',k===i)});
    $sx[0].style.setProperty('--sxp',(i/($items.length-1)*100)+'%');
  };
  var pick=function(){
    var mid=window.innerHeight*0.5,best=0,bd=1e9;
    $panes.each(function(k){var r=this.getBoundingClientRect(),c=r.top+r.height/2,d=Math.abs(c-mid);if(d<bd){bd=d;best=k}});
    set(best);
  };
  $(window).on('scroll resize',function(){window.requestAnimationFrame(pick)});
  $items.on('click',function(){
    var $p=$panes.eq(+$(this).attr('data-sx'));
    window.scrollTo({top:$p.offset().top-(window.innerHeight-$p.outerHeight())/2,behavior:'smooth'});
  });
  pick();
});

/* Home: migration animation (ported from the uploaded design) */
$(function(){
  var $m=$('#migrate.mg');
  if(!$m.length)return;
  var A='#5007aa',t=0,src=0,ys=[21,48,75];
  var TOT={rs:48,rp:1284,ro:3906},SP={rs:[12,40],rp:[28,72],ro:[48,96]};
  var STEPS=[[0,12],[12,40],[28,72],[48,96],[96,999]];
  var ICON={rs:['#5007aa','M3 9l1.5-5h15L21 9M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM5 14v6h14v-6'],rp:['#2563eb','M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8'],ro:['#16a34a','M6 2h12v20l-3-2-3 2-3-2-3 2zM9 7h6M9 11h6M9 15h4']};
  var TY={rs:34,rp:52,ro:70},DL={rs:[0,.8],rp:[.3,1.1],ro:[.6,1.4]};
  var $pk=$m.find('[data-pk]'),flows={};
  var pkHtml=function(k){var y=ys[src];return DL[k].map(function(d){return '<span style="--x1:30%;--y1:'+y+'%;--x2:60%;--y2:'+TY[k]+'%;animation-delay:'+d+'s"><span><svg viewBox="0 0 24 24" stroke="'+ICON[k][0]+'"><path d="'+ICON[k][1]+'"/></svg></span></span>'}).join('')};
  var prog=function(a,b){return Math.max(0,Math.min(1,(t-a)/(b-a)))};
  var render=function(){
    var done=t>=96,scan=t<12;
    $.each(TOT,function(k,tot){
      var p=prog(SP[k][0],SP[k][1]),$r=$m.find('[data-row="'+k+'"]');
      $r.find('[data-cnt]').text(Math.round(tot*p).toLocaleString('en-US'));
      $r.find('[data-bar]').css('width',(p*100).toFixed(1)+'%');
      $r.find('[data-dot]').text(p>=1?'✓':'').css('background',p>=1?'#16a34a':(p>0?A:'#d4d4dc'));
      var on=t>=SP[k][0]&&t<SP[k][1];
      if(on!==!!flows[k]){flows[k]=on;$pk.find('[data-k="'+k+'"]').remove();if(on)$pk.append($('<div data-k="'+k+'" style="display:contents">').html(pkHtml(k)))}
    });
    $m.find('[data-src]').each(function(){
      var i=+$(this).attr('data-src'),on=i===src;
      $(this).css({borderColor:on?A:'#ece6f6',opacity:on?1:.45});
      $(this).children('span').first().css('background',on?A:'#b6b3c4');
      $(this).find('[data-st]').text(on?(scan?'Scanning…':(done?'Exported ✓':'Exporting…')):'Supported');
    });
    $m.find('[data-line]').each(function(){var y=ys[src];$(this).attr('d','M30 '+y+' C45 '+y+' 45 '+[34,52,70][+$(this).attr('data-line')]+' 60 '+[34,52,70][+$(this).attr('data-line')])});
    $m.find('[data-mh]').text(done?'Complete':(scan?'Waiting':'Importing…')).css('color',done?'#15803d':A);
    $m.find('[data-done]').css('opacity',done?1:0);
    $m.find('[data-mstep]').each(function(){
      var i=+$(this).attr('data-mstep'),a=STEPS[i][0],b=STEPS[i][1],isDone=t>=b,isOn=t>=a&&t<b;
      $(this).css({background:isOn?A:'#fff',color:isOn?'#fff':(isDone?'#15803d':'#6b7280'),borderColor:isOn?A:(isDone?'#bbf7d0':'#ece6f6')});
      $(this).children('span').first().text(isDone?'✓':(i+1)).css('background',isOn?'rgba(255,255,255,.3)':(isDone?'#16a34a':'#c9c6d6'));
    });
  };
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  render();
  setInterval(function(){t++;if(t>125){t=0;src=(src+1)%3}render()},80);
});

/* Home: type cards spotlight follows the pointer */
$(function(){
  var $g=$('.bxc .bx');
  if(!$g.length)return;
  $g.on('pointermove',function(e){var r=this.getBoundingClientRect();this.style.setProperty('--mx',(e.clientX-r.left)+'px');this.style.setProperty('--my',(e.clientY-r.top)+'px')});
});
})(jQuery);
