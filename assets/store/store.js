/* mine. store pages: prototype behaviour for the parts Salla supplies in the real theme
   (cart page, product form, wishlist, login, search, order rating). Needs assets/motion/site.js (window.Mine). */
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

/* ---------- login (salla-login-modal): mobile number, then the code ---------- */
function login(next){
  var m=modal('m-login','',
    '<div data-step="1"><h2 class="h-s">تسجيل الدخول</h2><p class="muted mt-s" style="font-size:17px">اكتب رقم جوالك، ونرسل لك رمز التحقق.</p>'+
    '<form class="mt-m" data-f1><label class="field"><span>رقم الجوال</span><input dir="ltr" inputmode="tel" autocomplete="tel" placeholder="05X XXX XXXX" required></label>'+
    '<button class="pill lg wide mt-m">أرسل الرمز</button></form>'+
    '<button type="button" class="tlink mt-s" data-mail>الدخول بالبريد الإلكتروني</button></div>'+
    '<div data-step="2" hidden><h2 class="h-s">رمز التحقق</h2><p class="muted mt-s" style="font-size:17px">أرسلنا رمز من ٤ أرقام على جوالك.</p>'+
    '<form class="mt-m" data-f2><div class="otp"><input inputmode="numeric" maxlength="1" aria-label="الرقم ١"><input inputmode="numeric" maxlength="1" aria-label="الرقم ٢"><input inputmode="numeric" maxlength="1" aria-label="الرقم ٣"><input inputmode="numeric" maxlength="1" aria-label="الرقم ٤"></div>'+
    '<button class="pill lg wide mt-m">تحقق</button></form>'+
    '<button type="button" class="tlink mt-s" data-back>غيّر الرقم</button></div>');
  if(!m.dataset.ready){m.dataset.ready=1;
    var s1=$('[data-step="1"]',m),s2=$('[data-step="2"]',m),os=$$('.otp input',m);
    $('[data-f1]',m).addEventListener('submit',function(e){e.preventDefault();s1.hidden=true;s2.hidden=false;os[0].focus();});
    $('[data-back]',m).addEventListener('click',function(){s2.hidden=true;s1.hidden=false;});
    $('[data-mail]',m).addEventListener('click',function(){var i=$('[data-f1] input',m),l=$('[data-f1] .field span',m),mail=i.type!=='email';i.type=mail?'email':'text';i.inputMode=mail?'email':'tel';i.placeholder=mail?'you@example.com':'05X XXX XXXX';l.textContent=mail?'البريد الإلكتروني':'رقم الجوال';this.textContent=mail?'الدخول برقم الجوال':'الدخول بالبريد الإلكتروني';i.focus();});
    os.forEach(function(o,i){o.addEventListener('input',function(){o.value=o.value.replace(/\D/g,'').slice(0,1);if(o.value&&os[i+1])os[i+1].focus();});
      o.addEventListener('keydown',function(e){if(e.key==='Backspace'&&!o.value&&os[i-1])os[i-1].focus();});});
    $('[data-f2]',m).addEventListener('submit',function(e){e.preventDefault();try{sessionStorage.setItem('mine.user','1');}catch(x){}location.href=m.dataset.next||'account-orders.html';});
  }
  m.dataset.next=next||'account-orders.html';
  $('[data-step="1"]',m).hidden=false;$('[data-step="2"]',m).hidden=true;
  openModal(m);
}
function signedIn(){try{return !!sessionStorage.getItem('mine.user');}catch(e){return false;}}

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

/* ---------- wishlist (salla.wishlist.toggle; guests are asked to sign in on Salla) ---------- */
var wish=get('mine.wish',null);
if(!wish){wish=D.body.dataset.page==='wishlist'?['330','200']:[];}
function paintWish(){
  $$('[data-wish]').forEach(function(b){var on=wish.indexOf(b.dataset.wish)>-1;b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'احذف من المفضلة':'أضف للمفضلة');});
  var list=$('[data-wish-list]');
  if(list){var n=0;$$('[data-wish-item]',list).forEach(function(el){var on=wish.indexOf(el.dataset.wishItem)>-1;el.hidden=!on;if(on)n++;});
    list.hidden=!n;$('[data-wish-empty]').hidden=!!n;$$('[data-wish-has]').forEach(function(el){el.hidden=!n;});}
}
paintWish();

/* ---------- clicks ---------- */
D.addEventListener('click',function(e){
  var t=e.target,b;
  if((b=t.closest('[data-account]'))){if(!signedIn()){e.preventDefault();login(b.getAttribute('href'));}return;}
  if(t.closest('[data-logout]')){try{sessionStorage.removeItem('mine.user');}catch(x){}return;}
  if(t.closest('[data-search-open]')){search();return;}
  if((b=t.closest('[data-wish]'))){var k=b.dataset.wish,i=wish.indexOf(k);if(i>-1)wish.splice(i,1);else wish.push(k);set('mine.wish',wish);paintWish();M.say(i>-1?'انحذف من المفضلة':'انضاف للمفضلة');return;}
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
  $$('[data-pd-add]').forEach(function(b){b.addEventListener('click',function(){M.add(size,n);setTimeout(function(){M.openCart(true);},300);});});
  $('[data-pd-buy]',pd).addEventListener('click',function(){M.add(size,n);setTimeout(function(){location.href='checkout.html';},350);});
  var tabs=$$('[role=tab]',pd);
  tabs.forEach(function(tb){tb.addEventListener('click',function(){tabs.forEach(function(x){var on=x===tb;x.setAttribute('aria-selected',on);D.getElementById(x.getAttribute('aria-controls')).hidden=!on;});});});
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
      '<div><p class="ci-n"><a href="product-'+k+'.html">'+NAME[k]+'</a></p><p class="ci-s">'+ar(cart[k])+' كرتون، '+ar(cart[k]*PER[k])+' علبة بالألوان الستة</p><p class="ci-s nowrap">'+ar(PRICE)+' '+SAR+' للطلب</p></div>'+
      '<div class="ci-e"><p class="ci-t">'+ar(q*PRICE)+' '+SAR+'</p><div class="ci-r"><div class="qty sm"><button type="button" data-step="'+k+'" data-d="1" aria-label="زيادة">+</button><output>'+ar(q)+'</output><button type="button" data-step="'+k+'" data-d="-1" aria-label="نقص">−</button></div>'+
      '<button type="button" class="icb" data-rm="'+k+'" aria-label="احذف '+NAME[k]+'"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#x-trash"/></svg></button></div></div></div>';}).join('');
    $$('[data-cart-has]').forEach(function(el){el.hidden=!ks.length;});
    $('[data-cart-empty]').hidden=!!ks.length;
    var cn=$('[data-cart-n]');if(cn)cn.textContent=ks.length?'('+ar(orders)+')':'';
  }
  if(coLines){
    coLines.innerHTML=ks.length?ks.map(function(k){return '<div class="kv"><span>'+NAME[k]+'<span class="k" style="display:block;font-size:15px">'+ar(cart[k])+' كرتون</span></span><span class="v nowrap">'+ar(cart[k]/12*PRICE)+' '+SAR+'</span></div>';}).join(''):'<div class="kv"><span class="k">سلتك فاضية.</span></div>';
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
