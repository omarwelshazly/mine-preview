/* mine. redesign: shared page behaviour (theme, menu, film, sizes, the changing word, buy bar, cart, reveals).
   Every part is optional: it runs only when its element is on the page. */
(function(){
'use strict';
var D=document,root=D.documentElement;
var IO='IntersectionObserver' in window;
var DIG='٠١٢٣٤٥٦٧٨٩';
function ar(n){return String(n).replace(/[0-9]/g,function(d){return DIG.charAt(+d);}).replace(/,/g,'٬');}
function $(id){return D.getElementById(id);}
function $$(s,c){return [].slice.call((c||D).querySelectorAll(s));}
function tween(from,to,ms,step){var t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-k,3);step(from+(to-from)*e);if(k<1)requestAnimationFrame(f);})(t0);}
var SAR='<svg class="sar" viewBox="0 0 1124.14 1256.39" aria-label="ريال"><use href="#sar"/></svg>';
window.Mine={ar:ar,tween:tween,SAR:SAR};
root.classList.add('js');

/* ---------- theme: light unless the visitor picked dark ---------- */
var themeCbs=[];
Mine.onTheme=function(f){themeCbs.push(f);};
function setTheme(t){
  var go=function(){root.setAttribute('data-theme',t);try{localStorage.setItem('mine.theme',t);}catch(e){}
    $$('[data-theme-toggle]').forEach(function(b){b.setAttribute('aria-label',t==='dark'?'الوضع الفاتح':'الوضع الداكن');b.setAttribute('aria-pressed',t==='dark');var tt=b.querySelector('.tt');if(tt)tt.textContent=t==='dark'?'الوضع الفاتح':'الوضع الداكن';});
    if(window.__mineTheme)window.__mineTheme();themeCbs.forEach(function(f){f(t);});};
  root.classList.add('no-tr');
  var done=function(){requestAnimationFrame(function(){requestAnimationFrame(function(){root.classList.remove('no-tr');});});};
  if(D.startViewTransition){var v=D.startViewTransition(go);v.finished.then(done,done);}else{go();done();}
}
(function(t){$$('[data-theme-toggle]').forEach(function(b){b.setAttribute('aria-label',t==='dark'?'الوضع الفاتح':'الوضع الداكن');b.setAttribute('aria-pressed',t==='dark');var tt=b.querySelector('.tt');if(tt)tt.textContent=t==='dark'?'الوضع الفاتح':'الوضع الداكن';});})(root.getAttribute('data-theme'));
$$('[data-theme-toggle]').forEach(function(b){b.addEventListener('click',function(){setTheme(root.getAttribute('data-theme')==='dark'?'light':'dark');});});

/* ---------- header: a hairline once the page moves ---------- */
var nav=$('nav');
if(nav){var past=function(){nav.classList.toggle('past',scrollY>4);};addEventListener('scroll',past,{passive:true});past();}

/* ---------- phone menu ---------- */
var mb=$('menu-btn'),sheet=$('sheet');
if(mb&&sheet){
  var setM=function(o){if(o&&nav)sheet.style.top=Math.max(0,nav.getBoundingClientRect().bottom)+'px';sheet.classList.toggle('open',o);root.classList.toggle('menu-open',o);mb.setAttribute('aria-expanded',o);D.body.style.overflow=o?'hidden':'';};
  mb.addEventListener('click',function(){setM(!sheet.classList.contains('open'));});
  $$('a',sheet).forEach(function(a){a.addEventListener('click',function(){setM(false);});});
  addEventListener('keydown',function(e){if(e.key==='Escape')setM(false);});
}

/* ---------- the cartons film: plays once when it is on screen, then rests on the still; tap to play again ---------- */
var build=$('build'),bv=$('build-v');
if(build&&bv){
  var tall=matchMedia('(max-aspect-ratio: 1/1)'),started=false,timer;
  var finish=function(){clearTimeout(timer);build.dataset.state='done';};
  var src=function(){var l=root.getAttribute('data-theme')!=='dark';return build.dataset[(tall.matches?'tall':'wide')+(l?'Light':'Dark')];};
  bv.addEventListener('playing',function(){started=true;clearTimeout(timer);build.dataset.state='play';});
  bv.addEventListener('ended',finish);bv.addEventListener('error',finish);
  /* warm-up: start buffering the clip well before it scrolls in, so play() only has to start */
  if(IO){var pre=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;pre.disconnect();if(build.dataset.state==='done')return;bv.preload='auto';bv.src=src();},{rootMargin:'1400px 0px'});pre.observe(build);}
  var go=function(){var s=src();if(bv.getAttribute('src')!==s)bv.src=s;timer=setTimeout(function(){if(!started)finish();},5000);var p=bv.play();if(p&&p.catch)p.catch(finish);};
  if(IO){var bo=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;bo.disconnect();go();},{threshold:.5});bo.observe(build);}else go();
  build.addEventListener('click',function(){if(build.dataset.state!=='done')return;bv.src=src();bv.currentTime=0;var p=bv.play();if(p&&p.catch)p.catch(finish);});
  Mine.onTheme(function(){if(build.dataset.state!=='done'){bv.pause();finish();}});
}

/* ---------- sizes: 330 / 200 ml (one price, a different count per carton) ---------- */
$$('[data-sizes]').forEach(function(g){
  var bs=$$('[role=radio]',g);
  var pick=function(b,focus){bs.forEach(function(x){var on=x===b;x.setAttribute('aria-checked',on);x.tabIndex=on?0:-1;});if(focus)b.focus();
    var per=+b.dataset.per,price=+b.dataset.price||199,packs=12,bottles=per*packs,hal=Math.round(price*100/bottles);
    $$('[data-bind=per]').forEach(function(el){var a=+(el.dataset.v||per);tween(a,per,500,function(v){el.textContent=ar(Math.round(v));});el.dataset.v=per;});
    $$('[data-bind=bottles]').forEach(function(el){var a=+(el.dataset.v||bottles);tween(a,bottles,600,function(v){el.textContent=ar(Math.round(v));});el.dataset.v=bottles;});
    $$('[data-bind=hal]').forEach(function(el){var a=+(el.dataset.v||hal);tween(a,hal,500,function(v){el.textContent=ar(Math.round(v));});el.dataset.v=hal;});
    $$('[data-bind=ml]').forEach(function(el){el.textContent=ar(b.dataset.ml);});
    D.dispatchEvent(new CustomEvent('mine:size',{detail:{ml:b.dataset.ml,per:per}}));
    Mine.size=b.dataset.ml;};
  bs.forEach(function(b){b.addEventListener('click',function(){pick(b);});});
  g.addEventListener('keydown',function(e){var d={ArrowLeft:1,ArrowRight:-1,ArrowDown:1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();var i=bs.findIndex(function(x){return x.getAttribute('aria-checked')==='true';});pick(bs[(i+d+bs.length)%bs.length],true);});
  Mine.size=(bs.filter(function(x){return x.getAttribute('aria-checked')==='true';})[0]||bs[0]).dataset.ml;
});

/* ---------- one order is enough for ___ ---------- */
$$('[data-words]').forEach(function(el){
  var w=el.dataset.words.split('|'),i=0,t=null,ms=+(el.dataset.every||2200);
  var tick=function(){el.classList.add('out');setTimeout(function(){i=(i+1)%w.length;el.textContent=w[i];el.classList.remove('out');},260);};
  if(IO)new IntersectionObserver(function(es){if(es[0].isIntersecting){if(!t)t=setInterval(tick,ms);}else{clearInterval(t);t=null;}}).observe(el);
});

/* ---------- reveals ---------- */
var rvs=$$('.rv');
if(IO){var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});rvs.forEach(function(el){ro.observe(el);});}
else rvs.forEach(function(el){el.classList.add('in');});

/* ---------- count-up numbers ---------- */
$$('[data-count]').forEach(function(el){
  var to=+el.dataset.count,dec=+(el.dataset.dec||0),done=false;
  var run=function(){if(done)return;done=true;tween(0,to,1400,function(v){el.textContent=ar(v.toFixed(dec)).replace('.','٫');});};
  if(IO){var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){o.disconnect();run();}},{threshold:.6});o.observe(el);}else run();
});

/* ---------- phone buy pill: shows once the order block has left the screen ---------- */
var bb=$('buybar');
if(bb&&IO){
  var f={cta:true,foot:false,hide:false},ctaEl=$(bb.dataset.watch||'hero-cta'),foot=D.querySelector('footer');
  var upd=function(){var on=!f.cta&&!f.foot&&!f.hide&&scrollY>200;bb.classList.toggle('on',on);if(on)bb.removeAttribute('inert');else bb.setAttribute('inert','');};
  if(ctaEl)new IntersectionObserver(function(es){f.cta=es[0].isIntersecting;upd();}).observe(ctaEl);else f.cta=false;
  if(foot)new IntersectionObserver(function(es){f.foot=es[0].isIntersecting;upd();}).observe(foot);
  $$('[data-hide-bar]').forEach(function(el){new IntersectionObserver(function(es){f.hide=es.some(function(e){return e.isIntersecting;});upd();}).observe(el);});
  addEventListener('scroll',upd,{passive:true});
  Mine.barHold=function(h){f.hide=h;upd();};
}

/* ---------- cart: cartons by size; the drawer ---------- */
var cart={},PRICE=199,PER={'330':40,'200':48};
try{var saved=JSON.parse(localStorage.getItem('mine.cart')||'{}');for(var sk in saved)if(PER[sk]&&saved[sk]>0)cart[sk]=saved[sk];}catch(e){}   /* the cart follows the visitor from page to page */
Mine.cart=cart;Mine.PRICE=PRICE;Mine.PER=PER;
var drawer=$('drawer'),scrim=$('scrim'),lines=$('lines'),toast=$('toast');
function count(){var n=0;for(var k in cart)n+=cart[k];return n;}
function total(){var n=0;for(var k in cart)n+=cart[k]/12*PRICE;return n;}
function paint(){
  try{localStorage.setItem('mine.cart',JSON.stringify(cart));}catch(e){}
  D.dispatchEvent(new CustomEvent('mine:cart'));
  $$('[data-cart-count]').forEach(function(el){var n=count()/12;   /* one order (12 cartons) is one cart item in Salla */el.textContent=ar(n);el.hidden=!n;});
  if(!lines)return;var ks=Object.keys(cart).filter(function(k){return cart[k]>0;});
  lines.innerHTML=ks.length?ks.map(function(k){var packs=cart[k]/12;return '<div class="flex items-center gap-4 py-4 border-b border-hair"><img src="assets/img/cartons-'+k+'.jpg" alt="" class="w-16 h-16 rounded-xl object-cover bg-tile"><div class="flex-1 min-w-0"><p class="text-[19px] leading-tight">'+ar(cart[k])+' كرتون، '+ar(k)+' مل</p><p class="text-[15px] text-muted mt-1">'+ar(cart[k]*PER[k])+' علبة بالألوان الستة</p></div><div class="flex items-center gap-1 rounded-full bg-tile p-1"><button class="w-8 h-8 rounded-full grid place-items-center text-lg" data-step="'+k+'" data-d="1" aria-label="أكثر">+</button><span class="min-w-[1.5em] text-center text-[15px]">'+ar(packs)+'</span><button class="w-8 h-8 rounded-full grid place-items-center text-lg" data-step="'+k+'" data-d="-1" aria-label="أقل">−</button></div></div>';}).join(''):'<p class="py-16 text-center text-muted text-[19px]">سلتك فاضية.</p>';
  $$('[data-cart-total]').forEach(function(el){el.innerHTML='<span>'+ar(total())+'</span> '+SAR;});
}
Mine.add=function(size,packs){size=size||Mine.size||'330';cart[size]=(cart[size]||0)+12*(packs||1);paint();say('أُضيفت '+ar(12*(packs||1))+' كرتون للسلة');};
function say(t){if(!toast)return;$('toast-text').textContent=t;toast.classList.add('on');clearTimeout(say.t);say.t=setTimeout(function(){toast.classList.remove('on');},2600);}
Mine.say=say;Mine.paint=paint;Mine.count=count;Mine.total=total;
function openCart(o){if(!drawer)return;drawer.classList.toggle('on',o);scrim.classList.toggle('on',o);drawer.setAttribute('aria-hidden',!o);D.body.style.overflow=o?'hidden':'';if(o){drawer.focus();if(toast)toast.classList.remove('on');}}
Mine.openCart=openCart;
D.addEventListener('click',function(e){
  var a=e.target.closest('[data-add]');if(a){Mine.add(a.dataset.size,+(a.dataset.packs||1));if(a.dataset.buy)setTimeout(function(){openCart(true);},250);return;}
  var s=e.target.closest('[data-step]');if(s){var k=s.dataset.step;cart[k]=Math.max(0,(cart[k]||0)+12*(+s.dataset.d));paint();return;}
  if(e.target.closest('[data-cart-open]')){openCart(true);return;}
  if(e.target.closest('[data-cart-close]')||e.target===scrim){openCart(false);return;}
  if(e.target.closest('[data-checkout]')){if(!count()){say('سلتك فاضية.');return;}openCart(false);say('ننقلك لصفحة الدفع الآمنة في سلة…');setTimeout(function(){location.href='checkout.html';},700);}
  if(e.target.closest('#toast-view')){openCart(true);}
});
addEventListener('keydown',function(e){if(e.key==='Escape')openCart(false);});
paint();
})();
