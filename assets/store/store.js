/* mine. store pages: prototype behaviour for the parts Salla supplies in the real theme
   (cart page, product form, recurring orders, search, order rating). Needs assets/motion/site.js (window.Mine). */
(function(){
'use strict';
var D=document,M=window.Mine;if(!M)return;
var ar=M.ar,SAR=M.SAR,PER=M.PER,PRICE=M.PRICE,cart=M.cart;
function $(s,c){return (c||D).querySelector(s);}
function $$(s,c){return [].slice.call((c||D).querySelectorAll(s));}
function money(n){var r=Math.round(n*100)/100;return ar(r%1?r.toFixed(2):String(r)).replace('.','٫');}
function get(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}
function set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
var NAME={'330':'ماين ٣٣٠ مل','200':'ماين ٢٠٠ مل'};
/* recurring orders: which sizes were added as a subscription, and how often (prototype of a Salla subscription app) */
var FREQ={w:'اشتراك أسبوعي',m:'اشتراك شهري',q:'اشتراك كل ٣ شهور'},PER_T={w:'أسبوعيًا',m:'شهريًا',q:'كل ٣ شهور'};
var subs=get('mine.sub',{});
function subLabel(k){return cart[k]>0&&subs[k]&&FREQ[subs[k]]?FREQ[subs[k]]:'';}
/* the home order card: remember the choice made there */
var og=D.getElementById('order-go');
if(og)og.addEventListener('click',function(){var oc=D.getElementById('ocard'),w=$('#sub-when [aria-checked=true]'),k=M.size||'330';if(oc&&oc.dataset.mode==='sub')subs[k]=w?w.dataset.v:'m';else delete subs[k];set('mine.sub',subs);M.paint();},true);

/* a few icons for the pages that do not carry the store icon set (the home page) */
if(!D.getElementById('x-x')){
  var sp=D.createElement('div');sp.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="x-x" viewBox="0 0 24 24"><path d="m6.5 6.5 11 11M17.5 6.5l-11 11"/></symbol><symbol id="x-star" viewBox="0 0 24 24"><path d="m12 3.2 2.7 5.6 6.1.8-4.500 4.200 1.100 6.100L12 17l-5.400 2.900 1.100-6.100-4.500-4.200 6.100-.8z"/></symbol></svg>';
  D.body.appendChild(sp.firstChild);
}
var X='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#x-x"/></svg>';

/* the header is solid on store pages (the clear one is for the home hero) */
if(D.body.dataset.page){var hd=D.getElementById('nav');if(hd)hd.classList.add('solid');}

/* ---------- modals ---------- */
var last=null;
function modal(id,cls,html){
  var m=D.getElementById(id);
  if(!m){m=D.createElement('div');m.id=id;m.className='modal '+(cls||'');m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');
    m.innerHTML='<div class="modal-b"><button type="button" class="icb modal-x" data-modal-x aria-label="إغلاق">'+X+'</button>'+html+'</div>';
    D.body.appendChild(m);
    m.addEventListener('click',function(e){if(e.target===m||e.target.closest('[data-modal-x]'))closeModal(m);});}
  return m;
}
function openModal(m){last=D.activeElement;m.offsetWidth;m.classList.add('on');D.body.style.overflow='hidden';var f=m.querySelector('input,button:not(.modal-x)');if(f)setTimeout(function(){f.focus();},60);}
function closeModal(m){m.classList.remove('on');D.body.style.overflow='';if(last&&last.focus)last.focus();}
addEventListener('keydown',function(e){if(e.key==='Escape')$$('.modal.on').forEach(closeModal);});

/* ---------- search (salla-search) ---------- */
function search(){
  var m=modal('m-search','top',
    '<h2 class="sr">البحث</h2><form class="srch" action="products.html" style="margin-inline-end:52px"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#ln-search"/></svg><label class="sr" for="q">ابحث</label><input id="q" name="q" placeholder="ابحث في المتجر" autocomplete="off"></form>'+
    '<div class="srch-r mt-s"><a href="product-330.html"><img src="assets/img/tile-330.jpg" alt="" class="studio-b"><span><span style="display:block;font-size:19px">ماين ٣٣٠ مل</span><span class="muted" style="font-size:15px">١٩٩ '+SAR+'</span></span></a>'+
    '<a href="product-200.html"><img src="assets/img/tile-200.jpg" alt="" class="studio-b"><span><span style="display:block;font-size:19px">ماين ٢٠٠ مل</span><span class="muted" style="font-size:15px">١٩٩ '+SAR+'</span></span></a></div>');
  openModal(m);
}

/* ---------- order rating (salla-rating-modal) ---------- */
function rating(){
  var stars='';for(var i=1;i<=5;i++)stars+='<button type="button" data-v="'+i+'" aria-label="'+ar(i)+' من ٥"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#x-star"/></svg></button>';
  var m=modal('m-rate','',
    '<h2 class="h-s">قيّم طلبك</h2><form class="mt-m" data-rf><p class="muted" style="font-size:16px">تقييم المتجر</p><div class="rate" data-rate>'+stars+'</div>'+
    '<p class="muted mt-s" style="font-size:16px">تقييم التوصيل</p><div class="rate" data-rate>'+stars+'</div>'+
    '<label class="field mt-m"><span>رأيك</span><textarea placeholder="اكتب رأيك هنا"></textarea></label><button class="pill lg wide mt-m">أرسل التقييم</button></form>');
  if(!m.dataset.ready){m.dataset.ready=1;
    $$('[data-rate]',m).forEach(function(g){g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var v=+b.dataset.v;$$('button',g).forEach(function(x){x.classList.toggle('on',+x.dataset.v<=v);});});});
    $('[data-rf]',m).addEventListener('submit',function(e){e.preventDefault();closeModal(m);M.say('شكرًا، وصلنا تقييمك.');});}
  openModal(m);
}

/* ---------- clicks ---------- */
D.addEventListener('click',function(e){
  var t=e.target,b;
  if(t.closest('[data-search-open]')){search();return;}
  if(t.closest('[data-share]')){if(navigator.share){navigator.share({title:D.title,url:location.href}).catch(function(){});}else{if(navigator.clipboard)navigator.clipboard.writeText(location.href);M.say('انسخ الرابط');}return;}
  if((b=t.closest('[data-copy]'))){if(navigator.clipboard)navigator.clipboard.writeText(b.dataset.copy);M.say('انسخ رقم الطلب');return;}
  if((b=t.closest('[data-say]'))){M.say(b.dataset.say);return;}
  if(t.closest('[data-rate-open]')){rating();return;}
  if(t.closest('[data-print]')){window.print();return;}
  if(t.closest('[data-reorder]')){M.add('330',1);setTimeout(function(){location.href='cart.html';},500);return;}
  if(t.closest('[data-ntf-read]')){$$('.ntf.new').forEach(function(n){n.classList.remove('new');n.querySelector('i').style.removeProperty('--c');});$$('[data-ntf-count]').forEach(function(n){n.hidden=true;});return;}
  if((b=t.closest('[data-rm]'))){cart[b.dataset.rm]=0;M.paint();return;}
});
$$('[data-sort]').forEach(function(s){s.addEventListener('change',function(){M.say('الترتيب: '+s.value);});});
$$('[data-profile]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();M.say('انحفظت بياناتك.');});});

/* ---------- product page ---------- */
var pd=$('[data-pd]');
if(pd){
  var size=pd.dataset.pd,n=1;
  var mains=$$('.pd-main img',pd),ths=$$('.pd-th button',pd),gc=$('[data-gcount]',pd),gi=0;
  var show=function(i){gi=(i+mains.length)%mains.length;mains.forEach(function(im,j){im.classList.toggle('on',j===gi);});ths.forEach(function(th,j){th.setAttribute('aria-current',j===gi);});if(gc)gc.textContent=(gi+1)+' / '+mains.length;};
  ths.forEach(function(th,i){th.addEventListener('click',function(){show(i);});});
  var mainEl=$('.pd-main',pd),x0=null;
  mainEl.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;},{passive:true});
  mainEl.addEventListener('touchend',function(e){if(x0==null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>40)show(gi+(dx>0?1:-1));});
  var out=$('[data-qty] output',pd);
  var paintPd=function(){out.textContent=ar(n);$$('[data-pd-total]').forEach(function(el){el.textContent=ar(n*PRICE);});
    $('[data-pd-orders]',pd).textContent=n===1?'طلب واحد':n===2?'طلبين':ar(n)+' طلبات';
    $('[data-pd-cartons]',pd).textContent=ar(n*12)+' كرتون، '+ar(n*12*PER[size])+' علبة';};
  $('[data-qty]',pd).addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;n=Math.min(10,Math.max(1,n+(+b.dataset.d)));paintPd();});
  var mode='once',when='m',buyT=$('.pd-buy',pd);
  var paintMode=function(){buyT.dataset.mode=mode;$$('[data-pd-mode] [data-m]',pd).forEach(function(x){x.setAttribute('aria-checked',x.dataset.m===mode);});
    $$('.pd-freq [data-v]',pd).forEach(function(x){x.setAttribute('aria-checked',x.dataset.v===when);});
    $('[data-pd-when]',pd).hidden=mode!=='sub';$('[data-pd-per]',pd).textContent=mode==='sub'?PER_T[when]:'مرة وحدة';
    $$('[data-pd-add-t]').forEach(function(x){x.textContent=mode==='sub'?'اشترك الآن':'أضف للسلة';});};
  $('[data-pd-mode]',pd).addEventListener('click',function(e){var b=e.target.closest('[data-m]');if(!b)return;mode=b.dataset.m;paintMode();});
  $('.pd-freq',pd).addEventListener('click',function(e){var b=e.target.closest('[data-v]');if(!b)return;when=b.dataset.v;paintMode();});
  var keep=function(){if(mode==='sub')subs[size]=when;else delete subs[size];set('mine.sub',subs);};
  $$('[data-pd-add]').forEach(function(b){b.addEventListener('click',function(){keep();M.add(size,n);setTimeout(function(){M.openCart(true);},300);});});
  $('[data-pd-buy]',pd).addEventListener('click',function(){keep();M.add(size,n);setTimeout(function(){location.href='checkout.html';},350);});
  var tabs=$$('[role=tab]',pd);
  tabs.forEach(function(tb){tb.addEventListener('click',function(){tabs.forEach(function(x){var on=x===tb;x.setAttribute('aria-selected',on);D.getElementById(x.getAttribute('aria-controls')).hidden=!on;});});});
  $('.tabs',pd).addEventListener('keydown',function(e){var d={ArrowLeft:1,ArrowRight:-1}[e.key];if(!d)return;e.preventDefault();var i=tabs.indexOf(D.activeElement),nx=tabs[(i+d+tabs.length)%tabs.length];nx.focus();nx.click();});
  var bar=$('[data-pbar]'),buy=$('.pd-cta',pd);
  if(bar&&buy&&'IntersectionObserver' in window){new IntersectionObserver(function(es){var on=!es[0].isIntersecting&&es[0].boundingClientRect.top<0;bar.classList.toggle('on',on);if(on)bar.removeAttribute('inert');else bar.setAttribute('inert','');}).observe(buy);}
  paintPd();
}

/* ---------- cart page, checkout summary ---------- */
var items=$('[data-cart-items]'),coLines=$('[data-co-lines]'),disc=0;
function keys(){return Object.keys(cart).filter(function(k){return cart[k]>0;});}
function paintCart(){
  var ks=keys(),total=M.total(),orders=0;ks.forEach(function(k){orders+=cart[k]/12;});
  if(items){
    items.innerHTML=ks.map(function(k){var q=cart[k]/12;return '<div class="ci"><a class="ci-im studio-b" href="product-'+k+'.html"><img src="assets/img/cartons-'+k+'.jpg" alt=""></a>'+
      '<div><p class="ci-n"><a href="product-'+k+'.html">'+NAME[k]+'</a></p><p class="ci-s">'+ar(cart[k])+' كرتون، '+ar(cart[k]*PER[k])+' علبة بالألوان الستة</p><p class="ci-s nowrap">'+ar(PRICE)+' '+SAR+' للطلب'+(subLabel(k)?'، '+subLabel(k):'')+'</p></div>'+
      '<div class="ci-e"><p class="ci-t">'+ar(q*PRICE)+' '+SAR+'</p><div class="ci-r"><div class="qty sm"><button type="button" data-step="'+k+'" data-d="1" aria-label="زيادة">+</button><output>'+ar(q)+'</output><button type="button" data-step="'+k+'" data-d="-1" aria-label="نقص">−</button></div>'+
      '<button type="button" class="icb" data-rm="'+k+'" aria-label="احذف '+NAME[k]+'"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#x-trash"/></svg></button></div></div></div>';}).join('');
    $$('[data-cart-has]').forEach(function(el){el.hidden=!ks.length;});
    $('[data-cart-empty]').hidden=!!ks.length;
    var cn=$('[data-cart-n]');if(cn)cn.textContent=ks.length?'('+ar(orders)+')':'';
  }
  if(coLines){
    coLines.innerHTML=ks.length?ks.map(function(k){return '<div class="kv"><span>'+NAME[k]+'<span class="k" style="display:block;font-size:15px">'+ar(cart[k])+' كرتون'+(subLabel(k)?'، '+subLabel(k):'')+'</span></span><span class="v nowrap">'+ar(cart[k]/12*PRICE)+' '+SAR+'</span></div>';}).join(''):'<div class="kv"><span class="k">سلتك فاضية.</span></div>';
    var pay=$('[data-pay]');if(pay&&!ks.length){pay.setAttribute('href','products.html');pay.textContent='شوف المنتجات';}
  }
  var d=total*disc,t=total-d,sub=t/1.15;
  $$('[data-s-sub]').forEach(function(el){el.textContent=money(total/1.15);});
  $$('[data-s-vat]').forEach(function(el){el.textContent=money(t-sub);});
  $$('[data-s-disc]').forEach(function(el){el.textContent=money(d/1.15);});
  $$('[data-s-disc-row]').forEach(function(el){el.hidden=!disc;});
  $$('[data-s-total]').forEach(function(el){el.textContent=money(t);});
}
if(items||coLines){D.addEventListener('mine:cart',paintCart);paintCart();}
$$('[data-coupon]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var v=f.coupon.value.trim().toUpperCase(),msg=$('[data-coupon-msg]');
  if(!v)return;disc=v==='MINE10'?.1:0;msg.hidden=false;msg.textContent=disc?'انطبق الكود: خصم ١٠٪.':'الكود غير صحيح.';paintCart();});});
/* paying empties the cart */
$$('[data-pay]').forEach(function(a){a.addEventListener('click',function(){if(!keys().length)return;set('mine.last',JSON.parse(JSON.stringify(cart)));for(var k in cart)cart[k]=0;M.paint();});});
/* thank-you page shows what was just ordered */
var ty=$('[data-ty-lines]'),lastOrder=get('mine.last',null);
if(ty&&lastOrder){var lk=Object.keys(lastOrder).filter(function(k){return lastOrder[k]>0&&NAME[k];});
  if(lk.length&&!(lk.length===1&&lk[0]==='330'&&lastOrder['330']===12)){
    ty.innerHTML=lk.map(function(k){return '<div class="oi"><img src="assets/img/cartons-'+k+'.jpg" alt="" class="studio-b"><div><p style="font-size:19px">'+NAME[k]+'</p><p class="muted" style="font-size:15px">'+ar(lastOrder[k])+' كرتون، '+ar(lastOrder[k]*PER[k])+' علبة</p></div><p class="nowrap" style="font-size:19px">'+ar(lastOrder[k]/12*PRICE)+' '+SAR+'</p></div>';}).join('');
    var tot=0;lk.forEach(function(k){tot+=lastOrder[k]/12*PRICE;});var dl=$$('.tile dl .kv dd');
    if(dl.length>=5){dl[1].innerHTML=money(tot/1.15)+' '+SAR;dl[2].innerHTML=money(tot-tot/1.15)+' '+SAR;dl[4].innerHTML=money(tot)+' '+SAR;}
  }
}
})();
