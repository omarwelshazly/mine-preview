(function(){
  'use strict';
  var D=document,root=D.documentElement,body=D.body,lang=root.lang==='ar'?'ar':'en';
  var CODES=["0012a3bfe813dddf9dbb0fba162b828806ddfa7ac8181f8473b3b3f3b7e010e5","01a950ca86bfd67a37a2fa2e0d964d3701217f3ba60dfbf7d28bb9b74a0b83e8","0517a0fedc65e9d3d114dbdac761a02284c0cccf5ec7f4f9e5a06813363f629c","090459a4157fb71e0976e475c7eb4ab49b605dcfa7f1a5cee22b53922fe34576","0ee7b0a8d70db13a7f6e128f21a63ac909c785b7890a7070def55705fbf203d4","13fe0534de295aea14b7c8cd08bdbff200d07218d4ed5a9a25b4e52f8d922ee6","1808dd4a8468acca72d346c33a016bf5f8a06f79babb3afa79b88778355bf0be","1c1eec12a9a57aa7f53415f385de078ef072e6661fd1767a23ff7191750e072b","2232d843625cf82f7a69768d6c6a38681f4c55c5ee12acb059a6db550452c3b7","225e8d1da01c24982edaf396b2f380668aa67753f7ca8f5b14954844181cc917","24d4f6a73bcc7a266cf2ba36ebabaf27e501b49cf14b59937270b4110b56bc98","2511fd5b02565591798031f4393ab98b15642111f91b60ccfc297c9723b000a7","2585362f322fbe7f4f14b9af0adfc585cd2c5203d38ca85f8fda12c19b6aea9e","25bf0d00aa5f3dbc2c6ae4c8c2086ffdb763973b8a993dd6393b690df545d10e","27a840567b3c74224cd8f247f70a70c1e0b3130fe2100e6d6685ebf3db960618","27f974799306af4807b96ae54b44248124c90ae8d88cce9442f81cc324bc5377","2c46ca4b798eeb3f7b06607b4cb7e7e8bd79570445474206acd0300ee21e6f10","41e8828abc043a7aaabf456010ff56887ee7a2d479e41161d1bf91e2f1fd5c7d","44ceb608498bb59fbd0046514b61b3d66a8b22583eefc644727256c794d4c4bc","4b141eebc2fa867b054355dc8625ea0616194274295b2ac85c7c578767be264a","4da9d09e43d3700e17f5929dc9199537a92c7d899679529bf42b88a51bfb7f2f","514966a503b50e76c39529d05f9f09f1a91750f32fe53ce1ec34a9633a6441c4","69fd6c2d5321100a1c7e2e29fa09199dcfa43d3546b4fb65348748f6d3328bd8","6a2bf17b2a0942bbc1a79b60ebd5fd8a96d84a8bc5def42ef15515a1dba1b73c","6a80a8578cbd3f8b43a4c8daa6a151bae6d78f18a9bd798d042e98734a420f4c","7099dd8398ce77f84588387c5648b7b72d652508db6e106e7d7f6a5bf7672fd7","78f215c3ec3f3784e28bf7d4804d7e31575d0c6f1d5acc857ec7ed52677b8a7f","7b11a0e190886e30dc7e4483b9235381b846ca4796f8025ae1ab5a291350d421","7c964bde2465fb76e916334a150f542e0a16a01f5bb2ed4cb89ffa2705d4db95","86b33f3a4aa39a65ff9f0e724875921f5a1a9deca1f80e7071a78245b7c698d4","885adc9f9e1282c38a33de366e3f1544dcd71d5e1b74b59e6f9ab8532952ac26","9fa2e55737893294b6860d354f0309b22eb4ff04506fec94313d1bedb61d9019","a1454cef1a6d99d228bfd543286df7af2fbaa36a53b1506f0325e4f26aaba6e8","ad55bab7e1865894724b99ed1d5177666e096b157bd45e071ab82b72b40bc862","bc474a867f29f80fbed59458b0da1d5058cea55f39a029d33ddd693f6446de08","c09b4e0240f64351bb3ac756e557a4fd9efb1ae566a3b8f9e7ccbac776cd8b45","c7cc332f5654f18c272683d7f5e4f4fc833197c09e8561f32ad6f973bca8466c","c8863ce504d95642ce4b9c20fc380edbe3a0d205817715fd66bd42018f69300f","cb1ad649130eaaa928950fc4321524fbd8cfce244cf9065c6f469327ecd33101","cfa3597ca845b7df9fd7487f714969a1a7edd4af1ffa152d1d19e02c1ea13b76","d110e24fb277071d178a212821e619381518dc87b0674ff7767277693a0420b5","d3b4ebc3b9c60287e238b68e178be7c884ddabd9efa6ccbe7a4f33228b05c49c","de5123484f35e5cbc719a664336e4517b6c1ac73c44b29d1d14a0d567d058c4b","e0bc864d9af1649aa72971d803da607c875a156379b4309ec19e89a8b43f12fe","e3349a5d5e6291509f825b269d97339996e9faf2629daa603ab8fc1ee112050e","e4be0c884e80570274627e124e4a33ed76eacc2bbe8f0399fc8ff1fde4a9fa21","eb40bcff57695983bf0b46cec7e47dce8af61186809777e36299a5969785cd59","fca7d1950c62907cf876a07958e83b15c85f101eddc0ac48c652f42e56c44a9a","ff67aa456978f955e99de17e6f773d157741b76d74a8928d1cff9eda6ad407d3","ffdd08c444d167c1fa11ccf9bbace9cf6a3363a73eb6502a9ccae13c7db80f38"];
  function $(id){return D.getElementById(id);}
  var M={en:{req:'required',phone:'enter a valid phone number',fail:"couldn't send. please try again.",sending:'sending\u2026',bad:"this code isn't valid.",remove:'remove',add:'add to cart',added:'in your cart',pick:'choose at least one piece.',short:'tell us a little more.'},
         ar:{req:'\u0645\u0637\u0644\u0648\u0628',phone:'\u0623\u062f\u062e\u0644 \u0631\u0642\u0645 \u062c\u0648\u0627\u0644 \u0635\u062d\u064a\u062d',fail:'\u062a\u0639\u0630\u0651\u0631 \u0627\u0644\u0625\u0631\u0633\u0627\u0644. \u062d\u0627\u0648\u0644 \u0645\u0631\u0629 \u062b\u0627\u0646\u064a\u0629.',sending:'\u062c\u0627\u0631\u064d \u0627\u0644\u0625\u0631\u0633\u0627\u0644\u2026',bad:'\u0627\u0644\u0631\u0645\u0632 \u063a\u064a\u0631 \u0635\u062d\u064a\u062d.',remove:'\u0625\u0632\u0627\u0644\u0629',add:'\u0623\u0636\u0641 \u0644\u0644\u0633\u0644\u0629',added:'\u0641\u064a \u0633\u0644\u062a\u0643',pick:'\u0627\u062e\u062a\u0631 \u0642\u0637\u0639\u0629 \u0648\u062d\u062f\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644.',short:'\u0627\u0643\u062a\u0628 \u0644\u0646\u0627 \u0634\u0648\u064a \u0623\u0643\u062b\u0631.'}}[lang];
  var AR='\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669';
  var latin=function(s){return String(s).replace(/[\u0660-\u0669]/g,function(d){return String(AR.indexOf(d));});};
  var num=function(n){return lang==='ar'?String(n).replace(/\d/g,function(d){return AR[d];}):String(n);};
  var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  var reduce=matchMedia('(prefers-reduced-motion: reduce) and (max-width:0px)').matches;
  function err(form,n,on,t){var f=form.querySelector('[data-f="'+n+'"]');if(!f)return;f.classList.toggle('bad',on);var e=f.querySelector('.err');if(e&&t)e.textContent=t;}
  function checkContact(form){
    var nm=form.elements.name.value.trim(),ph=latin(form.elements.phone.value).replace(/[^\d]/g,''),ok=true;
    err(form,'name',!nm,M.req);if(!nm)ok=false;
    var pb=ph.length<9||ph.length>15;err(form,'phone',pb,form.elements.phone.value.trim()?M.phone:M.req);if(pb)ok=false;
    if(!ok)(nm?form.elements.phone:form.elements.name).focus();
    else form.elements.phone.value=latin(form.elements.phone.value).trim();
    return ok;}
  function post(form,drop){var fd=new FormData(form);if(drop)fd.delete(drop);
    return fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(fd).toString()})
    .then(function(r){if(!r.ok)throw new Error(r.status);});}
  function clearBad(form){form.addEventListener('input',function(e){var f=e.target.closest('.field');if(f)f.classList.remove('bad');});}

  var ask=$('ask'),go=$('ask-go'),form=$('invite-form');
  var pks=form?[].slice.call(form.querySelectorAll('.dd-o input')):[];
  var dd=$('dd'),ddBtn=$('dd-btn'),ddList=$('dd-list'),ddV=$('dd-v');
  function pkSync(){var names=[];
    pks.forEach(function(i){i.closest('.dd-o').classList.toggle('on',i.checked);if(i.checked)names.push(i.closest('.dd-o').querySelector('.dd-n').textContent);});
    if(ddV){ddV.textContent=names.length?names.join(lang==='ar'?'\u060c ':', '):ddV.dataset.ph;ddV.classList.toggle('ph',!names.length);}}
  function ddOpen(on){if(!ddList)return;ddList.hidden=!on;ddBtn.setAttribute('aria-expanded',on?'true':'false');dd.classList.toggle('open',on);}
  pks.forEach(function(i){i.addEventListener('change',pkSync);});
  if(ddBtn){
    ddBtn.addEventListener('click',function(){var on=ddList.hidden;ddOpen(on);if(on&&fine)pks[0].focus({preventScroll:true});});
    D.addEventListener('click',function(e){if(!ddList.hidden&&!dd.contains(e.target))ddOpen(false);});
    dd.addEventListener('keydown',function(e){if(e.key==='Escape'&&!ddList.hidden){e.stopPropagation();ddOpen(false);ddBtn.focus();}
      if((e.key==='ArrowDown'||e.key==='ArrowUp')&&!ddList.hidden){e.preventDefault();var k=pks.indexOf(D.activeElement);
        k=k<0?0:(k+(e.key==='ArrowDown'?1:-1)+pks.length)%pks.length;pks[k].focus();}
      if(e.key==='ArrowDown'&&e.target===ddBtn&&ddList.hidden){e.preventDefault();ddOpen(true);pks[0].focus();}});
    dd.addEventListener('focusout',function(e){if(e.relatedTarget&&!dd.contains(e.relatedTarget))ddOpen(false);});
  }
  function toAsk(pre){if(!ask)return;
    if(pre&&pre.length)pks.forEach(function(i){if(pre.indexOf(i.dataset.item)>-1)i.checked=true;});pkSync();
    ask.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
    if(fine&&form)setTimeout(function(){if(ddBtn&&!form.hidden)ddBtn.focus({preventScroll:true});},650);}
  if(go)go.addEventListener('click',function(e){e.preventDefault();toAsk();});
  if(ask&&form){
    var send=$('i-send'),msg=$('i-msg'),label=send.textContent;
    clearBad(form);
    form.addEventListener('submit',function(e){e.preventDefault();
      var picked=pks.filter(function(i){return i.checked;}),why=form.elements.why.value.trim(),first=null;
      err(form,'pieces',!picked.length,M.pick);if(!picked.length)first=ddBtn;
      var nm=form.elements.name.value.trim(),ph=latin(form.elements.phone.value).replace(/[^\d]/g,'');
      err(form,'name',!nm,M.req);if(!nm)first=first||form.elements.name;
      var pb=ph.length<9||ph.length>15;err(form,'phone',pb,form.elements.phone.value.trim()?M.phone:M.req);if(pb)first=first||form.elements.phone;
      var wb=why.length<12;err(form,'why',wb,why?M.short:M.req);if(wb)first=first||form.elements.why;
      if(first){first.focus();if(first===ddBtn)dd.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});return;}
      form.elements.phone.value=latin(form.elements.phone.value).trim();
      form.elements.pieces.value=picked.map(function(i){return i.value;}).join(', ');
      form.elements.lang.value=lang;msg.textContent='';send.disabled=true;send.textContent=M.sending;
      post(form,'piece').then(function(){ask.classList.add('done');form.hidden=true;var d=$('ask-done');if(d){d.hidden=false;d.focus();}})
        .catch(function(){msg.textContent=M.fail;})
        .then(function(){send.disabled=false;send.textContent=label;});});
  }

  var lc=$('lc');if(!lc)return;
  var KEY='mine.limited.bag.v1',IKEY='mine.limited.inv',bag=[],inv='';
  try{bag=JSON.parse(localStorage.getItem(KEY))||[];}catch(e){bag=[];}
  try{inv=sessionStorage.getItem(IKEY)||'';}catch(e){}
  var adds=[].slice.call(D.querySelectorAll('.lim-add'));
  var known={};adds.forEach(function(b){known[b.dataset.item]=b;});
  bag=bag.filter(function(k){return known[k];});
  var scrim=$('lc-scrim'),lines=$('lc-lines'),empty=$('lc-empty'),codeBox=$('lc-code'),cin=$('lc-in'),apply=$('lc-apply'),
      oform=$('lc-form'),done=$('lc-done'),tab=$('lc-tab'),tabN=$('lc-n'),osend=$('lc-send'),omsg=$('lc-msg'),opener=null,isOpen=false,finished=false,askOn=false;
  var askT=0;function askCheck(){askT=0;if(!form)return;var r=form.getBoundingClientRect(),on=!form.hidden&&r.top<innerHeight-16&&r.bottom>innerHeight-90;if(on!==askOn){askOn=on;render();}}
  function askQ(){if(!askT)askT=requestAnimationFrame(askCheck);}
  addEventListener('scroll',askQ,{passive:true});addEventListener('resize',askQ);
  function save(){try{localStorage.setItem(KEY,JSON.stringify(bag));}catch(e){}}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function render(){
    var n=bag.length;
    lines.innerHTML=bag.map(function(k){var b=known[k];
      var im=function(c,src){return '<img class="'+c+'" src="'+esc(src)+'" alt="" width="64" height="80" loading="lazy">';};
      return '<li>'+im('tl',b.dataset.img)+im('td',b.dataset.img.replace('/mine-preview/client-v2/limited/','/mine-preview/client-v2/limited/dark/'))+'<div><b>'+esc(b.closest('li').querySelector('.lim-brand').textContent)+'</b><span>'+esc(b.dataset.name)+'</span></div>'+
        '<button type="button" class="lc-rm" data-rm="'+k+'">'+M.remove+'</button></li>';}).join('');
    adds.forEach(function(b){var on=bag.indexOf(b.dataset.item)>-1;b.setAttribute('aria-pressed',on?'true':'false');b.textContent=on?M.added:M.add;});
    empty.hidden=!!n||finished;lines.hidden=finished;
    codeBox.hidden=!n||!!inv||finished;oform.hidden=!n||!inv||finished;done.hidden=!finished;
    tabN.textContent=num(n);tab.hidden=!n||isOpen||finished||askOn;
  }
  function open(focusCode){
    if(isOpen)return;isOpen=true;opener=D.activeElement;
    lc.removeAttribute('inert');lc.setAttribute('aria-hidden','false');body.classList.add('lc-open');render();
    setTimeout(function(){var t=null;
      if(fine&&focusCode&&!codeBox.hidden)t=cin;else if(fine&&!oform.hidden)t=oform.elements.name;
      (t||$('lc-close')).focus({preventScroll:true});},80);}
  function close(){
    if(!isOpen)return;isOpen=false;body.classList.remove('lc-open');lc.setAttribute('aria-hidden','true');lc.setAttribute('inert','');
    finished=false;render();
    if(opener&&opener.focus&&body.contains(opener))opener.focus({preventScroll:true});}
  lc.setAttribute('inert','');
  adds.forEach(function(b){b.addEventListener('click',function(){
    var k=b.dataset.item;finished=false;
    if(bag.indexOf(k)<0){bag.push(k);save();}
    render();open(true);});});
  lines.addEventListener('click',function(e){var r=e.target.closest('[data-rm]');if(!r)return;
    bag=bag.filter(function(k){return k!==r.dataset.rm;});save();render();if(!bag.length)$('lc-close').focus();});
  $('lc-close').addEventListener('click',close);
  scrim.addEventListener('click',close);
  tab.addEventListener('click',function(){open(true);});
  $('lc-req').addEventListener('click',function(e){e.preventDefault();var pre=bag.slice();close();setTimeout(function(){toAsk(pre);},120);});
  addEventListener('keydown',function(e){
    if(!isOpen)return;
    if(e.key==='Escape'){close();return;}
    if(e.key==='Tab'){var f=[].slice.call(lc.querySelectorAll('a[href],button:not([disabled]),input:not([type=hidden])')).filter(function(x){return x.offsetParent!==null&&!x.closest('.hp');});
      if(!f.length)return;var first=f[0],last=f[f.length-1];
      if(e.shiftKey&&D.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&D.activeElement===last){e.preventDefault();first.focus();}}
  });

  function core(s){s=latin(s).toUpperCase().replace(/[^A-Z0-9]/g,'');if(s.length>6&&s.indexOf('MINE')===0)s=s.slice(4);return s;}
  function sha(s){
    if(!(window.crypto&&crypto.subtle&&window.TextEncoder))return Promise.resolve(null);
    return crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)).then(function(b){
      return [].map.call(new Uint8Array(b),function(x){return ('0'+x.toString(16)).slice(-2);}).join('');});}
  var codeField=codeBox.querySelector('.field');
  function badCode(){codeField.classList.add('bad');codeField.querySelector('.err').textContent=M.bad;cin.focus();cin.select();}
  function tryCode(){
    var c=core(cin.value);
    if(c.length!==6){badCode();return;}
    apply.disabled=true;
    sha('mine.limited:'+c).then(function(h){
      apply.disabled=false;
      if(h!==null&&CODES.indexOf(h)<0){badCode();return;}
      inv=c;try{sessionStorage.setItem(IKEY,c);}catch(e){}
      render();if(fine)oform.elements.name.focus();else{var ok=$('lc-ok');if(ok)ok.focus();}
    }).catch(function(){apply.disabled=false;});
  }
  apply.addEventListener('click',tryCode);
  cin.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();tryCode();}});
  cin.addEventListener('input',function(){codeField.classList.remove('bad');});

  var olabel=osend.textContent;
  clearBad(oform);
  oform.addEventListener('submit',function(e){e.preventDefault();
    if(!bag.length||!inv)return;if(!checkContact(oform))return;
    oform.elements.items.value=bag.map(function(k){return known[k].dataset.en;}).join(', ');
    oform.elements.code.value='MINE-'+inv;oform.elements.lang.value=lang;
    omsg.textContent='';osend.disabled=true;osend.textContent=M.sending;
    post(oform).then(function(){bag=[];save();oform.reset();finished=true;render();done.focus();})
      .catch(function(){omsg.textContent=M.fail;})
      .then(function(){osend.disabled=false;osend.textContent=olabel;});});
  askCheck();render();
})();
