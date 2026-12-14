(function(){
  'use strict';
  var CFG={"store_id":511739043,"store_url":"https://mine.sa","api":"https://api.salla.dev/store/v1/","ucp":"https://mine.sa/_app/ucp","city":"Riyadh","price":199,"per":{"330":40,"200":48},"products":{"330":{"id":844153133,"cartons":12},"200":{"id":1718768690,"cartons":12}}},TX={"en":{"ml":"ml","city":"riyadh only","cost_l":"delivery cost","del_free":"free delivery","go":"continue to payment","wait":"one moment\u2026","req":"required.","bad_phone":"enter a valid mobile number.","bad_email":"enter a valid email.","fail":"couldn't reach the store. please try again.","sar":"SAR"},"ar":{"ml":"\u0645\u0644","city":"\u0627\u0644\u0631\u064a\u0627\u0636 \u0641\u0642\u0637","cost_l":"\u062a\u0643\u0644\u0641\u0629 \u0627\u0644\u062a\u0648\u0635\u064a\u0644","del_free":"\u0627\u0644\u062a\u0648\u0635\u064a\u0644 \u0645\u062c\u0627\u0646\u064a","go":"\u0623\u0643\u0645\u0644 \u0644\u0644\u062f\u0641\u0639","wait":"\u0644\u062d\u0638\u0629\u2026","req":"\u0645\u0637\u0644\u0648\u0628.","bad_phone":"\u0627\u0643\u062a\u0628 \u0631\u0642\u0645 \u062c\u0648\u0627\u0644 \u0635\u062d\u064a\u062d.","bad_email":"\u0627\u0643\u062a\u0628 \u0628\u0631\u064a\u062f \u0635\u062d\u064a\u062d.","fail":"\u0645\u0627 \u0642\u062f\u0631\u0646\u0627 \u0646\u0648\u0635\u0644 \u0644\u0644\u0645\u062a\u062c\u0631. \u062d\u0627\u0648\u0644 \u0645\u0631\u0629 \u062b\u0627\u0646\u064a\u0629.","sar":"\u0631\u064a\u0627\u0644"}};
  var D=document,W=window,lang=D.documentElement.lang==='ar'?'ar':'en',L=TX[lang];
  var items=D.getElementById('or-items');if(!items)return;
  var KEY='mine.order',SKEY='mine.order.s',BKEY='mine.order.b',UKEY='mine.salla.user';
  var DEMO=/[?&]demo(=|&|$)/.test(location.search),DIG='\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669';
  function $(id){return D.getElementById(id);}
  function num(s){s=String(s);return lang==='ar'?s.replace(/[0-9]/g,function(d){return DIG.charAt(+d);}).replace(/\./g,'\u066b').replace(/,/g,'\u066c'):s;}
  function latin(s){return String(s||'').replace(/[\u0660-\u0669]/g,function(d){return String(d.charCodeAt(0)-1632);}).replace(/[\u06f0-\u06f9]/g,function(d){return String(d.charCodeAt(0)-1776);});}
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function fmt(n){return num(Number(n||0).toLocaleString('en-US',{maximumFractionDigits:2}));}
  function money(n){return '<span class="price"><span>'+fmt(n)+'</span><svg class="sar" viewBox="0 0 1124.14 1256.39" role="img" aria-label="'+L.sar+'"><use href="#sar"/></svg></span>';}
  function arCount(n,one,two,few,many){var r=n%100;if(n===1)return one;if(n===2)return two;if(r===0||r===1||r===2)return one;if(r>=3&&r<=10)return few;return many;}
  function cartons(n){return lang==='ar'?num(n)+' '+arCount(n,'\u0643\u0631\u062a\u0648\u0646','\u0643\u0631\u062a\u0648\u0646\u0627\u0646','\u0643\u0631\u0627\u062a\u064a\u0646','\u0643\u0631\u062a\u0648\u0646\u064b\u0627'):num(n)+(n===1?' carton':' cartons');}
  function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v);}catch(e){}return null;}
  function jget(k){try{return JSON.parse(ss(k));}catch(e){return null;}}

  var ORDER=(jget(KEY)||[]).filter(function(x){return x&&CFG.products[x.size]&&x.qty>0;});
  if(DEMO&&!ORDER.length)ORDER=[{size:'330',qty:1}];
  var MAXQ={},S=null,busy=0,chain=Promise.resolve(),dirty=false,waiting=false,drawn={},ctl=[],tap=0,LIMIT=8000;
  var form=$('or-f'),go=$('or-go'),msg=$('or-msg'),delv=$('or-del'),main=$('main');
  function save(){ss(KEY,JSON.stringify(ORDER));}
  function local(){return ORDER.reduce(function(a,x){return a+CFG.price*x.qty;},0);}
  function total(t){var out={};((S&&S.totals)||[]).forEach(function(x){out[x.type]=+x.amount;});
    var sc=out.subtotal!=null&&local()>0&&out.subtotal>local()*10?100:1;return out[t]==null?out[t]:out[t]/sc;}

  function tile(){var f='/mine-preview/client-v2/assets/carton-4x5'+(lang==='ar'?'-ar':'');
    return '<span class="ft"><img class="tl" src="'+f+'.jpg" alt="" width="960" height="1200"><img class="td" src="'+f+'-d.jpg" alt="" width="960" height="1200"></span>';}
  function put(el,k,h){if(drawn[k]!==h){drawn[k]=h;el.innerHTML=h;}}
  function paint(){
    if(!ORDER.length){main.classList.add('none');return;}
    put(items,'items',ORDER.map(function(x){var p=CFG.products[x.size];
      return '<div class="or-row">'+tile()+'<span class="fn">'+cartons(p.cartons*x.qty)+(lang==='ar'?'\u060c ':' \u00b7 ')+num(x.size)+' '+L.ml+'</span>'+
        '<span class="fp">'+money(CFG.price*x.qty)+'</span></div>';}).join(''));
    var sub=total('subtotal'),del=total('fulfillment'),disc=total('discount'),tot=total('total'),known=S&&!dirty,fee=null;
    if(known)fee=del!=null?del:(sub!=null&&tot!=null&&Math.abs(tot-sub+Math.abs(disc||0))<.005?0:null);
    put(delv,'del',esc(L.city)+(fee===0?' \u00b7 '+esc(L.del_free):(fee>0?' \u00b7 '+esc(L.cost_l)+' '+money(fee):'')));
    put(go,'go',waiting?esc(L.wait):esc(L.go)+(known&&tot>0?'<i class="sep" aria-hidden="true"></i>'+money(tot):''));
    go.disabled=waiting;
  }
  function say(t){msg.textContent=t||'';}

  function ucp(method,path,body){var ac=W.AbortController?new AbortController():null;if(ac)ctl.push(ac);
    function off(){var i=ctl.indexOf(ac);if(i>=0)ctl.splice(i,1);}
    return fetch(CFG.ucp+path,{method:method,headers:{'Content-Type':'application/json','Accept-Language':lang,'UCP-Agent':'profile="'+CFG.store_url.replace(/\/$/,'')+'/.well-known/ucp"'},body:body?JSON.stringify(body):undefined,signal:ac?ac.signal:undefined})
    .then(function(r){return r.json().catch(function(){return {};}).then(function(j){off();if(!r.ok||!j.id){var e=new Error('ucp');e.status=r.status;e.body=j;throw e;}return j;});},function(e){off();throw e;});}
  function payload(buyer){var b={currency:'SAR',line_items:ORDER.map(function(x){var id=String(CFG.products[x.size].id);return {id:id,item:{id:id},quantity:x.qty};}),
      fulfillment:{methods:[{type:'shipping',destinations:[{address_locality:CFG.city,address_region:CFG.city,address_country:'SA'}]}]}};
    if(buyer)b.buyer=buyer;return b;}
  function took(j){S=j;ss(SKEY,j.id);return j;}
  function sync(buyer,my){
    busy++;dirty=true;paint();
    chain=chain.catch(function(){}).then(function(){if(!ORDER.length)return null;
      if(my&&my!==tap)throw new Error('late');
      var id=S?S.id:ss(SKEY),p=payload(buyer);
      if(!id)return ucp('POST','/checkout-sessions',p).then(took);
      p.id=id;return ucp('PUT','/checkout-sessions/'+id,p).then(took).catch(function(e){
        if(e.status===404||e.status===410||e.status===409){ss(SKEY,null);S=null;return ucp('POST','/checkout-sessions',payload(buyer)).then(took);}throw e;});});
    return chain.then(function(j){busy--;dirty=busy>0;say('');paint();return j;},function(e){busy--;dirty=false;say(L.fail);paint();throw e;});
  }

  function limits(){Object.keys(CFG.products).forEach(function(sz){var c=jget('mine.order.max.'+sz);if(c!=null){MAXQ[sz]=+c;return;}
      fetch(CFG.api+'products/'+CFG.products[sz].id+'/details',{headers:{'Store-Identifier':String(CFG.store_id),'Accept':'application/json'}}).then(function(r){return r.json();})
        .then(function(j){var m=+(j.data&&j.data.max_quantity)||0;MAXQ[sz]=m;ss('mine.order.max.'+sz,String(m));
          var cut=false;ORDER.forEach(function(x){if(x.size===sz&&m&&x.qty>m){x.qty=m;cut=true;}});if(cut){save();sync().catch(function(){});}else paint();}).catch(function(){});});}

  function field(n,on,t){var x=form.querySelector('[data-f="'+n+'"]');if(!x)return;x.classList.toggle('bad',!!on);var e=x.querySelector('.ferr');if(e)e.textContent=on?(t||L.req):'';}
  function phone(v){var d=latin(v).replace(/\D/g,'');if(d.indexOf('966')===0)d=d.slice(3);if(d.charAt(0)==='0')d=d.slice(1);return d;}
  function prefill(){var el=form.elements,b=jget(BKEY)||{},u=null;try{u=JSON.parse(ss(UKEY));}catch(e){}u=u||{};
    var ph=u.phone&&typeof u.phone==='object'?u.phone.number:(u.mobile||u.phone);
    el.first_name.value=b.first_name||u.first_name||'';el.last_name.value=b.last_name||u.last_name||'';
    el.phone.value=b.phone||(ph?phone(ph):'');el.email.value=b.email||u.email||'';}
  form.addEventListener('input',function(e){var x=e.target.closest('.ff-f');if(x&&x.classList.contains('bad')){x.classList.remove('bad');var er=x.querySelector('.ferr');if(er)er.textContent='';}});
  form.addEventListener('submit',function(e){e.preventDefault();go.click();});

  go.addEventListener('click',function(){if(waiting||!ORDER.length)return;var el=form.elements,fn=el.first_name.value.trim(),ln=el.last_name.value.trim(),ph=phone(el.phone.value),em=el.email.value.trim(),first=null;
    field('first_name',!fn);if(!fn)first=first||el.first_name;field('last_name',!ln);if(!ln)first=first||el.last_name;
    var pb=!/^5\d{8}$/.test(ph);field('phone',pb,el.phone.value.trim()?L.bad_phone:L.req);if(pb)first=first||el.phone;
    var eb=!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em);field('email',eb,em?L.bad_email:L.req);if(eb)first=first||el.email;
    if(first){first.focus();return;}
    ss(BKEY,JSON.stringify({first_name:fn,last_name:ln,phone:ph,email:em}));
    if(DEMO)return;
    function rest(){waiting=false;go.removeAttribute('aria-busy');paint();}
    waiting=true;go.setAttribute('aria-busy','true');paint();
    var buyer={first_name:fn,last_name:ln,phone_number:'+966'+ph,email:em},my=++tap;
    var late=setTimeout(function(){if(my!==tap)return;tap++;ctl.slice().forEach(function(a){try{a.abort();}catch(e){}});rest();say(L.fail);},LIMIT);
    sync(buyer,my).then(function(j){if(my!==tap)return;clearTimeout(late);var url=j&&j.continue_url;if(!url)throw new Error('no url');
        url=url.replace(/\/(ar|en)\/checkout\//,'/'+lang+'/checkout/').replace(/([?&]lang=)[a-z]*/,'$1'+lang);
        try{if(W.ApplePaySession&&W.ApplePaySession.canMakePayments())url+=(url.indexOf('?')<0?'?':'&')+'has_apple_pay=true';}catch(e){}
        location.href=url;setTimeout(rest,4000);})
      .catch(function(){if(my!==tap)return;clearTimeout(late);rest();});});

  prefill();paint();main.classList.add('on');
  if(ORDER.length&&!DEMO){sync().catch(function(){});limits();}
  if(DEMO){S={totals:[{type:'subtotal',amount:local()},{type:'total',amount:local()}]};paint();}
  addEventListener('pageshow',function(e){if(e.persisted){waiting=false;go.removeAttribute('aria-busy');paint();prefill();}});
  W.MINE_ORDER={state:function(){return {order:ORDER,session:S};}};
})();
