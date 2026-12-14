(function(){
  'use strict';
  var CFG={"rows":{"pending":true,"notifications":true,"wallet":true,"loyalty":false,"wishlist":false},"links":{"signin":"/mine-preview/client-v2/account/","orders":"/mine-preview/client-v2/account/","pending":"/mine-preview/client-v2/account/","notifications":"/mine-preview/client-v2/account/notifications/","details":"/mine-preview/client-v2/account/details/","settings":"/mine-preview/client-v2/account/settings/","wallet":"{store}/account/wallet","loyalty":"{store}/loyalty","wishlist":"{store}/account/wishlist"},"store_id":511739043,"store_url":"https://mine.sa","api":"https://api.salla.dev/store/v1/"},TX={"en":{"label":"my account","title":"my account.","hi":"hi, {n}.","signin":"sign in","orders":"my orders","pending":"awaiting payment","notifications":"notifications","wallet":"wallet","loyalty":"loyalty points","wishlist":"wishlist","details":"my details","settings":"settings","signout":"sign out","demo":{"first_name":"Noura","notifications":1,"pending_orders":1,"wallet":50}},"ar":{"label":"\u062d\u0633\u0627\u0628\u064a","title":"\u062d\u0633\u0627\u0628\u064a.","hi":"\u0623\u0647\u0644\u064b\u0627\u060c {n}.","signin":"\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644","orders":"\u0637\u0644\u0628\u0627\u062a\u064a","pending":"\u0628\u0627\u0646\u062a\u0638\u0627\u0631 \u0627\u0644\u062f\u0641\u0639","notifications":"\u0627\u0644\u062a\u0646\u0628\u064a\u0647\u0627\u062a","wallet":"\u0645\u062d\u0641\u0638\u062a\u064a","loyalty":"\u0646\u0642\u0627\u0637 \u0627\u0644\u0648\u0644\u0627\u0621","wishlist":"\u0627\u0644\u0645\u0641\u0636\u0651\u0644\u0629","details":"\u0628\u064a\u0627\u0646\u0627\u062a\u064a","settings":"\u0627\u0644\u0625\u0639\u062f\u0627\u062f\u0627\u062a","signout":"\u062a\u0633\u062c\u064a\u0644 \u062e\u0631\u0648\u062c","demo":{"first_name":"\u0646\u0648\u0631\u0629","notifications":1,"pending_orders":1,"wallet":50}}};
  var D=document,lang=D.documentElement.lang==='ar'?'ar':'en',L=TX[lang],PRE=lang==='ar'?'/mine-preview/client-v2/ar':'/mine-preview/client-v2';
  var btn=D.getElementById('acc-btn'),box=D.getElementById('acc-menu');if(!btn||!box)return;
  var dot=btn.querySelector('.acc-dot');
  var TOKEN='mine.salla.token',UKEY='mine.salla.user',DKEY='mine.acc.demo';
  var DIG='\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669';
  function num(s){s=String(s);return lang==='ar'?s.replace(/[0-9]/g,function(d){return DIG.charAt(+d);}).replace(/\./g,'\u066b').replace(/,/g,'\u066c'):s;}
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){}return null;}
  function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v);}catch(e){}return null;}
  var q=location.search;
  if(/[?&]demo=signin/.test(q))ss(DKEY,null);else if(/[?&]demo(=|&|$)/.test(q))ss(DKEY,'1');
  function demo(){return ss(DKEY)==='1';}
  function token(){return ls(TOKEN);}
  function api(path){return fetch(CFG.api+path,{headers:{'Store-Identifier':String(CFG.store_id),'Accept':'application/json','Accept-Language':lang,'Authorization':'Bearer '+token()}})
    .then(function(r){return r.json().catch(function(){return {};}).then(function(j){if(!r.ok||j.success===false){var e=new Error('api');e.status=r.status;throw e;}return j;});});}
  function me(){if(demo())return Promise.resolve(L.demo);var c=null;try{c=JSON.parse(ss(UKEY));}catch(e){}if(c)return Promise.resolve(c);
    return api('auth/user').then(function(j){var u=j.data||{};ss(UKEY,JSON.stringify(u));return u;});}
  function href(k){var h=String(CFG.links[k]||'');if(h.indexOf('{store}')===0)return CFG.store_url+PRE+h.slice(7);
    return PRE+h+(demo()?(h.indexOf('?')<0?'?demo':'&demo'):'');}
  function here(k){var h=PRE+String(CFG.links[k]||'');return h.indexOf('{')<0&&location.pathname===h.split('?')[0];}
  function count(v){v=+v;return v>0?'<span class="accm-n b">'+num(v>99?'99+':v)+'</span>':'';}
  function sar(v){return '<span class="accm-n"><bdi>'+num(Number(v).toLocaleString('en-US',{maximumFractionDigits:2}))+'</bdi><svg class="sar" viewBox="0 0 1124.14 1256.39" role="img" aria-label="SAR"><use href="#sar"/></svg></span>';}
  function row(k,extra,i){return '<a class="accm-row" style="--i:'+i+'" href="'+esc(href(k))+'" data-k="'+k+'"'+(here(k)&&k!=='pending'?' aria-current="page"':'')+'><span>'+L[k]+'</span>'+(extra||'')+'</a>';}

  function paintOut(){box.innerHTML='<p class="accm-hi">'+L.title+'</p><a class="accm-go" href="'+PRE+CFG.links.signin+'">'+L.signin+'</a>';if(dot)dot.hidden=true;}
  function paintIn(u,wallet){u=u||{};var n=u.first_name,pend=+u.pending_orders||0,notes=+u.notifications||0,i=0,h='';
    h+='<p class="accm-hi">'+(n?L.hi.replace('{n}',esc(n)):L.title)+'</p><nav aria-label="'+L.title+'">';
    h+=row('orders','',i++);
    if(CFG.rows.pending&&pend>0)h+=row('pending',count(pend),i++);
    if(CFG.rows.notifications)h+=row('notifications',count(notes),i++);
    if(CFG.rows.wallet)h+=row('wallet',wallet!=null?sar(wallet):'',i++);
    if(CFG.rows.loyalty)h+=row('loyalty','',i++);
    if(CFG.rows.wishlist)h+=row('wishlist','',i++);
    h+=row('details','',i++);
    h+=row('settings','',i++);
    h+='</nav><button class="accm-row accm-out" type="button" id="accm-out" style="--i:'+i+'"><span>'+L.signout+'</span></button>';
    box.innerHTML=h;if(dot)dot.hidden=!(pend>0||notes>0);
    var o=D.getElementById('accm-out');if(o)o.addEventListener('click',signOut);}
  var bal;
  function balance(){if(!CFG.rows.wallet)return Promise.resolve(null);if(demo())return Promise.resolve(L.demo.wallet);if(bal!==undefined)return Promise.resolve(bal);
    return api('balance/wallet?light=1').then(function(j){var d=j.data||{},v=d.balance!=null?d.balance:d.amount;if(v&&typeof v==='object')v=v.amount;bal=v==null||isNaN(+v)?null:+v;return bal;}).catch(function(){bal=null;return null;});}
  function paint(){if(!demo()&&!token()){paintOut();return;}
    var c=null;try{c=demo()?L.demo:JSON.parse(ss(UKEY));}catch(e){}paintIn(c||{},bal);
    me().then(function(u){paintIn(u,bal);return balance().then(function(b){if(b!=null)paintIn(u,b);});})
      .catch(function(e){if(e&&(e.status===401||e.status===400)){ls(TOKEN,null);ss(UKEY,null);paintOut();}});}
  function signOut(){var onAcc=/\/account\//.test(location.pathname);
    if(demo()){ss(DKEY,null);if(onAcc){location.href=PRE+CFG.links.signin+'?demo=signin';return;}paintOut();return;}
    if(token())fetch(CFG.api+'auth/logout',{method:'POST',headers:{'Store-Identifier':String(CFG.store_id),'Accept':'application/json','Authorization':'Bearer '+token()}}).catch(function(){});
    ls(TOKEN,null);ss(UKEY,null);if(onAcc){location.href=PRE+CFG.links.signin;return;}paintOut();}

  function open(on){if(on===!box.hidden)return;if(on){var mb=D.getElementById('menu-btn');if(mb&&mb.getAttribute('aria-expanded')==='true')mb.click();paint();}
    box.hidden=!on;btn.setAttribute('aria-expanded',on?'true':'false');}
  btn.addEventListener('click',function(e){e.stopPropagation();open(box.hidden);});
  box.addEventListener('click',function(e){e.stopPropagation();if(e.target.closest('a'))open(false);});
  D.addEventListener('click',function(){open(false);});
  D.addEventListener('keydown',function(e){if(e.key==='Escape'&&!box.hidden){open(false);btn.focus();}});
  addEventListener('pageshow',function(e){if(e.persisted)open(false);});
  try{var c=demo()?L.demo:JSON.parse(ss(UKEY));if(c&&dot)dot.hidden=!((+c.pending_orders||0)>0||(+c.notifications||0)>0);}catch(e){}
  window.MINE_ACCMENU={open:open,paint:paint};
})();
