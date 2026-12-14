(function(){
  'use strict';
  var CFG={"menus":{"header":true,"footer":false},"policy":{"returns":1429674198},"policy_ar_on_en":false,"blog":{"whose-water-is-this":null,"where-mayana-runs-out":null,"at-the-door":null,"purple":null},"legal":true,"forms":"","ttl":15,"store_id":511739043,"store_url":"https://mine.sa","api":"https://api.salla.dev/store/v1/","email":"minestoresa@gmail.com"},TX={"en":{"brand":"mine.","cr":"commercial register","vat":"vat number","free":"freelance document","nf":"nothing here.","back":"back to mine.","tr_bad":"enter your order number.","tr_none":"we couldn't find that order in your account.","fail":"couldn't reach the store. please try again.","no_track":"the tracking number shows here once your order ships.","req":"required","bad_phone":"enter a valid phone number","sending":"sending\u2026","sent":"received. we'll get back to you.","mail_done":"your message is ready in your mail app. press send, or write to us at","k_inquiry":"question","k_complaint":"complaint","m_name":"name","m_phone":"mobile","m_order":"order number","sample":{"name":"returns and exchange","content":"<h4>exchange</h4><p>unopened cartons can be exchanged within 5 days of delivery.</p><h4>returns</h4><p>unopened cartons can be returned within 5 days of delivery. opened bottles can't be returned.</p><ul><li>return delivery is on you, unless the mistake is ours.</li><li>if something arrives damaged or wrong, we make it right at our cost.</li></ul>"},"sample_order":218734591},"ar":{"brand":"\u0645\u0627\u064a\u0646","cr":"\u0627\u0644\u0633\u062c\u0644 \u0627\u0644\u062a\u062c\u0627\u0631\u064a","vat":"\u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0636\u0631\u064a\u0628\u064a","free":"\u0648\u062b\u064a\u0642\u0629 \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u062d\u0631","nf":"\u0645\u0627 \u0641\u064a\u0647 \u0634\u064a \u0647\u0646\u0627.","back":"\u0631\u062c\u0648\u0639 \u0644\u0645\u0627\u064a\u0646","tr_bad":"\u0627\u0643\u062a\u0628 \u0631\u0642\u0645 \u0627\u0644\u0637\u0644\u0628.","tr_none":"\u0645\u0627 \u0644\u0642\u064a\u0646\u0627 \u0637\u0644\u0628 \u0628\u0647\u0627\u0644\u0631\u0642\u0645 \u0641\u064a \u062d\u0633\u0627\u0628\u0643.","fail":"\u0645\u0627 \u0642\u062f\u0631\u0646\u0627 \u0646\u0648\u0635\u0644 \u0644\u0644\u0645\u062a\u062c\u0631. \u062d\u0627\u0648\u0644 \u0645\u0631\u0629 \u062b\u0627\u0646\u064a\u0629.","no_track":"\u0631\u0642\u0645 \u0627\u0644\u062a\u062a\u0628\u0651\u0639 \u064a\u0638\u0647\u0631 \u0647\u0646\u0627 \u0623\u0648\u0644 \u0645\u0627 \u064a\u062a\u062d\u0631\u0651\u0643 \u0637\u0644\u0628\u0643.","req":"\u0645\u0637\u0644\u0648\u0628","bad_phone":"\u0623\u062f\u062e\u0644 \u0631\u0642\u0645 \u062c\u0648\u0627\u0644 \u0635\u062d\u064a\u062d","sending":"\u062c\u0627\u0631\u064d \u0627\u0644\u0625\u0631\u0633\u0627\u0644\u2026","sent":"\u0648\u0635\u0644\u062a\u0646\u0627 \u0631\u0633\u0627\u0644\u062a\u0643. \u0628\u0646\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0643.","mail_done":"\u0631\u0633\u0627\u0644\u062a\u0643 \u062c\u0627\u0647\u0632\u0629 \u0641\u064a \u0628\u0631\u064a\u062f\u0643. \u0627\u0636\u063a\u0637 \u0625\u0631\u0633\u0627\u0644\u060c \u0623\u0648 \u0631\u0627\u0633\u0644\u0646\u0627 \u0639\u0644\u0649","k_inquiry":"\u0627\u0633\u062a\u0641\u0633\u0627\u0631","k_complaint":"\u0634\u0643\u0648\u0649","m_name":"\u0627\u0644\u0627\u0633\u0645","m_phone":"\u0627\u0644\u062c\u0648\u0627\u0644","m_order":"\u0631\u0642\u0645 \u0627\u0644\u0637\u0644\u0628","sample":{"name":"\u0633\u064a\u0627\u0633\u0629 \u0627\u0644\u0627\u0633\u062a\u0628\u062f\u0627\u0644 \u0648\u0627\u0644\u0627\u0633\u062a\u0631\u062c\u0627\u0639","content":"<h4>\u0627\u0644\u0627\u0633\u062a\u0628\u062f\u0627\u0644</h4><p>\u0627\u0644\u0643\u0631\u0627\u062a\u064a\u0646 \u0627\u0644\u0644\u064a \u0645\u0627 \u0627\u0646\u0641\u062a\u062d\u062a \u062a\u0642\u062f\u0631 \u062a\u0633\u062a\u0628\u062f\u0644\u0647\u0627 \u062e\u0644\u0627\u0644 \u0665 \u0623\u064a\u0627\u0645 \u0645\u0646 \u0627\u0633\u062a\u0644\u0627\u0645\u0647\u0627.</p><h4>\u0627\u0644\u0627\u0633\u062a\u0631\u062c\u0627\u0639</h4><p>\u0627\u0644\u0643\u0631\u0627\u062a\u064a\u0646 \u0627\u0644\u0644\u064a \u0645\u0627 \u0627\u0646\u0641\u062a\u062d\u062a \u062a\u0642\u062f\u0631 \u062a\u0631\u062c\u0651\u0639\u0647\u0627 \u062e\u0644\u0627\u0644 \u0665 \u0623\u064a\u0627\u0645 \u0645\u0646 \u0627\u0633\u062a\u0644\u0627\u0645\u0647\u0627. \u0627\u0644\u0639\u0644\u0628 \u0627\u0644\u0645\u0641\u062a\u0648\u062d\u0629 \u0645\u0627 \u062a\u0646\u0631\u062c\u0639.</p><ul><li>\u062a\u0643\u0644\u0641\u0629 \u0627\u0644\u0625\u0631\u062c\u0627\u0639 \u0639\u0644\u064a\u0643\u060c \u0625\u0644\u0627 \u0625\u0630\u0627 \u0643\u0627\u0646 \u0627\u0644\u063a\u0644\u0637 \u0645\u0646\u0651\u0627.</li><li>\u0644\u0648 \u0648\u0635\u0644\u0643 \u0634\u064a \u062a\u0627\u0644\u0641 \u0623\u0648 \u063a\u0644\u0637\u060c \u0646\u0639\u0648\u0651\u0636\u0643 \u0639\u0644\u0649 \u062d\u0633\u0627\u0628\u0646\u0627.</li></ul>"},"sample_order":218734591}};
  var D=document,W=window,lang=D.documentElement.lang==='ar'?'ar':'en',L=TX[lang],PRE=lang==='ar'?'/mine-preview/client-v2-fixed/ar':'/mine-preview/client-v2-fixed',HOME=PRE+'/';
  var TOKEN='mine.salla.token',DKEY='mine.acc.demo',DIG='\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669';
  var DEMO=/[?&]demo(=|&|$)/.test(location.search);
  W.MINE_NO_TRACK=L.no_track;
  function num(s){s=String(s);return lang==='ar'?s.replace(/[0-9]/g,function(d){return DIG.charAt(+d);}):s;}
  function latin(s){return String(s).replace(/[\u0660-\u0669]/g,function(d){return d.charCodeAt(0)-0x660;}).replace(/[\u06f0-\u06f9]/g,function(d){return d.charCodeAt(0)-0x6f0;});}
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function ls(k){try{return localStorage.getItem(k);}catch(e){return null;}}
  function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v);}catch(e){}return null;}
  function $(id){return D.getElementById(id);}
  function arabic(s){var t=String(s).replace(/<[^>]*>/g,''),a=(t.match(/[\u0600-\u06ff]/g)||[]).length,l=(t.match(/[A-Za-z]/g)||[]).length;return a>l;}

  var live={};
  function get(path,auth){var k='mine.sl.'+lang+'.'+path;
    if(!auth){var c=null;try{c=JSON.parse(ss(k));}catch(e){}if(c&&Date.now()-c.t<CFG.ttl*6e4)return Promise.resolve(c.d);if(live[k])return live[k];}
    var h={'Store-Identifier':String(CFG.store_id),'Accept':'application/json','Accept-Language':lang};if(auth)h.Authorization='Bearer '+ls(TOKEN);
    var p=fetch(CFG.api+path,{headers:h}).then(function(r){return r.json().catch(function(){return {};}).then(function(j){
      if(!r.ok||j.success===false){var e=new Error('api');e.status=r.status;throw e;}var d=j.data!==undefined?j.data:j;if(!auth)ss(k,JSON.stringify({t:Date.now(),d:d}));return d;});});
    if(!auth){live[k]=p;p.catch(function(){delete live[k];});}return p;}

  function pageId(u){var m=String(u||'').match(/\/page-(\d+)\/?(?:[?#].*)?$/);return m?m[1]:null;}
  function policyKey(id){for(var k in CFG.policy){if(String(CFG.policy[k])===String(id))return k;}return null;}
  function local(u){var x;try{x=new URL(u,CFG.store_url);}catch(e){return u;}
    var id=pageId(x.pathname);if(id){var k=policyKey(id);return PRE+'/policies/'+(k?'#'+k:'');}
    if(/\/p\d+\/?$/.test(x.pathname))return PRE+'/products/';
    var sh;try{sh=new URL(CFG.store_url).hostname.replace(/^www\./,'');}catch(e){sh='';}
    if(x.hostname.replace(/^www\./,'')===sh){var p=x.pathname.replace(/^\/(ar|en)(?=\/|$)/,'')||'/';return (p==='/'?HOME:PRE+p)+x.search+x.hash;}
    return x.href;}
  function norm(h){try{var x=new URL(h,location.href);return (x.pathname.replace(/\/+$/,'')||'/')+x.search+x.hash;}catch(e){return h;}}

  function flat(items){var out=[];(items||[]).forEach(function(it){if(!it)return;if(it.title&&it.url)out.push(it);(it.children||[]).forEach(function(c){if(c&&c.title&&c.url)out.push(c);});});
    return out.sort(function(a,b){return (a.order||0)-(b.order||0);});}
  function fresh(box,it,href){var as=box.querySelectorAll('a'),t=String(it.title).trim();
    for(var i=0;i<as.length;i++){if(norm(as[i].getAttribute('href'))===norm(href)||as[i].textContent.trim()===t)return false;}return true;}
  function link(it){var href=local(it.url),a=D.createElement('a');a.href=href;a.textContent=String(it.title).trim();a.setAttribute('data-sl','menu');
    if(/^https?:/.test(href)&&href.indexOf(location.origin)!==0){a.target='_blank';a.rel='noopener';}
    if(lang==='en'&&arabic(it.title))a.lang='ar';return a;}
  function menuHead(items){var nav=D.querySelector('#sheet nav');if(!nav)return;var n=nav.querySelectorAll('a').length;
    flat(items).forEach(function(it){var u=local(it.url);if(pageId(it.url)||/^(\/ar)?\/?$/.test(String(u).split(/[?#]/)[0])||String(u).split(/[?#]/)[0]===HOME||!fresh(nav,it,u))return;   var a=link(it);a.style.setProperty('--i',n++);nav.appendChild(a);});
    var pl=D.querySelector('#sheet>.pill');if(pl)pl.style.setProperty('--i',n+1);}
  function menus(){if(CFG.menus.header)get('menus/header?store_id='+CFG.store_id+'&lang='+lang).then(menuHead).catch(function(){});}

  var KEEP={P:'p',H1:'h3',H2:'h3',H3:'h3',H4:'h3',H5:'h3',H6:'h3',UL:'ul',OL:'ol',LI:'li',STRONG:'strong',B:'strong',EM:'em',I:'em',U:'u',BR:'br',A:'a',
    BLOCKQUOTE:'blockquote',TABLE:'table',THEAD:'thead',TBODY:'tbody',TR:'tr',TD:'td',TH:'th',IMG:'img',HR:'hr'};
  var DROP={SCRIPT:1,STYLE:1,IFRAME:1,OBJECT:1,EMBED:1,FORM:1,INPUT:1,BUTTON:1,LINK:1,META:1,SVG:1,VIDEO:1,AUDIO:1,NOSCRIPT:1,TEMPLATE:1};
  function walk(src,dst){[].forEach.call(src.childNodes,function(n){
      if(n.nodeType===3){dst.appendChild(D.createTextNode(n.nodeValue.replace(/\u00a0/g,' ')));return;}
      if(n.nodeType!==1||DROP[n.tagName.toUpperCase()])return;
      var t=KEEP[n.tagName.toUpperCase()];if(!t){walk(n,dst);return;}
      var el=D.createElement(t);
      if(t==='a'){var h=n.getAttribute('href')||'';if(/^(https?:|mailto:|tel:|\/|#)/i.test(h)){el.setAttribute('href',/^https?:/i.test(h)?local(h):h);if(/^https?:/i.test(el.getAttribute('href'))){el.target='_blank';el.rel='noopener';}}}
      if(t==='img'){var s=n.getAttribute('src')||'';if(!/^https:/i.test(s))return;el.setAttribute('src',s);el.setAttribute('alt',n.getAttribute('alt')||'');el.loading='lazy';}
      if(t!=='br'&&t!=='img'&&t!=='hr')walk(n,el);
      if((t==='p'||t==='h3'||t==='li')&&!el.textContent.trim()&&!el.querySelector('img'))return;
      dst.appendChild(el);});}
  function clean(html){var doc=new DOMParser().parseFromString('<div>'+String(html||'')+'</div>','text/html'),out=D.createElement('div');walk(doc.body.firstChild,out);
    if(!out.querySelector('p,h3,ul,ol,table')&&out.textContent.trim()){var p=D.createElement('p');while(out.firstChild)p.appendChild(out.firstChild);out.appendChild(p);}
    return out;}
  function fillRich(box,html){var c=clean(html);box.textContent='';box.classList.add('sl-rich');if(arabic(c.textContent)!==(lang==='ar'))box.setAttribute('lang',lang==='ar'?'en':'ar'),box.setAttribute('dir',lang==='ar'?'ltr':'rtl');
    while(c.firstChild)box.appendChild(c.firstChild);}

  function policies(){var qa=D.querySelector('.pl-page .qa');if(!qa)return;
    Object.keys(CFG.policy).forEach(function(key){var id=CFG.policy[key],fold=$(key);if(!id||!fold)return;get('pages/'+id).then(function(p){if(!p||!p.content)return;
        if(lang==='en'&&arabic(p.content)&&!CFG.policy_ar_on_en)return;
        fillRich(fold.querySelector('.a'),p.content);fold.setAttribute('data-sl','salla');
        if(location.hash.slice(1)===fold.id)fold.open=true;}).catch(function(){});});}

  function blogPost(){var art=D.querySelector('article.post');if(!art)return;var slug=(location.pathname.match(/\/blog\/([^\/]+)\/?$/)||[])[1],id=slug&&CFG.blog&&CFG.blog[slug];if(!id)return;
    get('pages/'+id).then(function(p){if(!p||!p.content)return;if(lang==='en'&&arabic(p.content))return;
      var h=art.querySelector('.post-head h1'),body=art.querySelector('.body');if(!body)return;if(h&&p.name)h.textContent=p.name;
      var c=clean(p.content),keep=body.querySelector('.b-order');
      [].slice.call(body.children).forEach(function(el){if(el.tagName==='FIGURE'&&el.classList.contains('lead'))return;if(el.classList.contains('b-order')||el.classList.contains('b-next'))return;body.removeChild(el);});
      while(c.firstChild){var el=c.firstChild;if(el.nodeType===1)el.classList.add('sl-in');body.insertBefore(el,keep||null);}
      body.classList.add('sl-rich');}).catch(function(){});}

  function track(){var f=$('tr-f');if(!f)return;var inp=f.elements.no,msg=f.querySelector('.fmsg'),btn=f.querySelector('.fb'),fld=f.querySelector('.ff-f');
    function say(t){msg.textContent=t||'';}
    function bad(t){fld.classList.toggle('bad',!!t);fld.querySelector('.ferr').textContent=t||'';if(t)inp.focus();}
    function open(id,demo){location.href=PRE+'/account/order/?id='+encodeURIComponent(id)+(demo?'&demo':'');}
    function find(n){btn.disabled=true;say('');
      return get('orders/'+n,true).then(function(d){var o=(d&&d.order)||d||{};if(o.id)return o.id;throw {status:404};})
        .catch(function(e){if(e&&(e.status===401||e.status===400||e.status===403))throw e;
          return get('orders?per_page=50',true).then(function(arr){var hit=(arr||[]).filter(function(o){return String(o.reference_id)===n||String(o.id)===n||String(o.reference)===n;})[0];if(hit)return hit.id;throw {status:404};});})
        .then(function(id){open(id);})
        .catch(function(e){btn.disabled=false;if(e&&(e.status===401||e.status===400||e.status===403)){try{localStorage.removeItem(TOKEN);}catch(x){}ask(n);return;}say(e&&e.status===404?L.tr_none:L.fail);});}
    function ask(n){if(W.MINE_SIGNIN)W.MINE_SIGNIN.open(PRE+'/track/?no='+n);else location.href=PRE+'/account/';}
    function go(n){if(ss(DKEY)==='1'||DEMO){open(L.sample_order,true);return;}if(ls(TOKEN))find(n);else ask(n);}
    f.addEventListener('submit',function(e){e.preventDefault();var n=latin(inp.value).replace(/\D/g,'');if(n.length<4){bad(L.tr_bad);return;}bad('');go(n);});
    inp.addEventListener('input',function(){if(fld.classList.contains('bad'))bad('');say('');});
    var q=(location.search.match(/[?&]no=(\d+)/)||[])[1];if(q){inp.value=q;if(ls(TOKEN)||ss(DKEY)==='1')go(q);}}

  function contact(){var f=$('cf');if(!f)return;var send=$('cf-send'),msg=$('cf-msg'),done=$('cf-done'),label=send?send.textContent:'';
    function bad(n,on,t){var x=f.querySelector('[data-f="'+n+'"]');if(!x)return;x.classList.toggle('bad',on);var e=x.querySelector('.err');if(e&&t)e.textContent=t;}
    try{var u=JSON.parse(ss('mine.salla.user'));if(u&&u.first_name&&!f.elements.name.value)f.elements.name.value=[u.first_name,u.last_name].filter(Boolean).join(' ');}catch(e){}
    D.addEventListener('submit',function(e){if(e.target!==f)return;e.preventDefault();e.stopImmediatePropagation();
      var el=f.elements,nm=el.name.value.trim(),ph=latin(el.phone.value).replace(/[^\d]/g,''),tx=el.message.value.trim(),first=null;
      bad('name',!nm,L.req);if(!nm)first=first||el.name;
      var pb=ph.length<9||ph.length>15;bad('phone',pb,el.phone.value.trim()?L.bad_phone:L.req);if(pb)first=first||el.phone;
      bad('message',!tx,L.req);if(!tx)first=first||el.message;if(first){first.focus();return;}
      var kind=(f.querySelector('input[name="type"]:checked')||{}).value||'inquiry',ord=el.order?latin(el.order.value).replace(/\D/g,''):'';
      var data={form:'contact',type:kind,name:nm,phone:ph,order:ord,message:tx,lang:lang,page:location.href};
      function ok(t){f.hidden=true;done.textContent=t;done.hidden=false;done.focus();}
      function mail(){var kt=kind==='complaint'?L.k_complaint:L.k_inquiry,body=tx+'\n\n'+L.m_name+': '+nm+'\n'+L.m_phone+': '+ph+(ord?'\n'+L.m_order+': '+ord:'');
        location.href='mailto:'+CFG.email+'?subject='+encodeURIComponent(kt+' \u2014 '+nm)+'&body='+encodeURIComponent(body);
        f.hidden=true;done.innerHTML=esc(L.mail_done)+' <a href="mailto:'+CFG.email+'" dir="ltr">'+CFG.email+'</a>';done.hidden=false;done.focus();}
      if(!CFG.forms){mail();return;}
      msg.textContent='';send.disabled=true;send.textContent=L.sending;
      fetch(CFG.forms,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)})
        .then(function(r){if(!r.ok)throw new Error(r.status);return r.json().catch(function(){throw new Error('not json');});})
        .then(function(j){if(j&&j.ok===false)throw new Error('refused');ok(L.sent);})
        .catch(function(){mail();})
        .then(function(){send.disabled=false;send.textContent=label;});},true);}

  function legal(d){var leg=D.querySelector('.legal'),line=leg&&leg.querySelector('.legal-l');if(!line)return;var s=(d&&d.store&&d.store.settings)||{};
    var cr=line.querySelector('[data-sl="cr"]'),no=String(s.commercial_number||'').replace(/\D/g,'');
    if(cr&&no&&latin(cr.textContent).replace(/\D/g,'')!==no)cr.textContent=L.cr+' '+num(no);
    function span(key,label,val){var x=line.querySelector('[data-sl="'+key+'"]');if(!val){if(x)x.remove();return;}
      if(!x){x=D.createElement('span');x.setAttribute('data-sl',key);var after=line.querySelector('[data-sl="vat"]')||cr;if(after&&after.nextSibling)line.insertBefore(x,after.nextSibling);else line.appendChild(x);}
      x.textContent=label+' '+num(val);}
    var tax=s.tax||{},vat=String(tax.number||'').replace(/\D/g,'');
    span('vat',L.vat,vat);span('free',L.free,String(s.freelance_number||'').replace(/\D/g,''));
}

  function idle(fn){if(W.requestIdleCallback)W.requestIdleCallback(fn,{timeout:2500});else setTimeout(fn,600);}
  contact();track();blogPost();
  policies();idle(menus);
  if(CFG.legal)idle(function(){get('store/settings').then(legal).catch(function(){});});
  W.MINE_SALLA_LINK={legal:legal,menuHead:menuHead,clean:clean,local:local,get:get};
})();
