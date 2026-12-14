(function(){
  'use strict';
  /* one cart: limited pieces live in the store's single cart drawer (#drawer), on every page */
  var D=document,root=D.documentElement,lang=root.lang==='ar'?'ar':'en';
  var CODES=["0012a3bfe813dddf9dbb0fba162b828806ddfa7ac8181f8473b3b3f3b7e010e5","01a950ca86bfd67a37a2fa2e0d964d3701217f3ba60dfbf7d28bb9b74a0b83e8","0517a0fedc65e9d3d114dbdac761a02284c0cccf5ec7f4f9e5a06813363f629c","090459a4157fb71e0976e475c7eb4ab49b605dcfa7f1a5cee22b53922fe34576","0ee7b0a8d70db13a7f6e128f21a63ac909c785b7890a7070def55705fbf203d4","13fe0534de295aea14b7c8cd08bdbff200d07218d4ed5a9a25b4e52f8d922ee6","1808dd4a8468acca72d346c33a016bf5f8a06f79babb3afa79b88778355bf0be","1c1eec12a9a57aa7f53415f385de078ef072e6661fd1767a23ff7191750e072b","2232d843625cf82f7a69768d6c6a38681f4c55c5ee12acb059a6db550452c3b7","225e8d1da01c24982edaf396b2f380668aa67753f7ca8f5b14954844181cc917","24d4f6a73bcc7a266cf2ba36ebabaf27e501b49cf14b59937270b4110b56bc98","2511fd5b02565591798031f4393ab98b15642111f91b60ccfc297c9723b000a7","2585362f322fbe7f4f14b9af0adfc585cd2c5203d38ca85f8fda12c19b6aea9e","25bf0d00aa5f3dbc2c6ae4c8c2086ffdb763973b8a993dd6393b690df545d10e","27a840567b3c74224cd8f247f70a70c1e0b3130fe2100e6d6685ebf3db960618","27f974799306af4807b96ae54b44248124c90ae8d88cce9442f81cc324bc5377","2c46ca4b798eeb3f7b06607b4cb7e7e8bd79570445474206acd0300ee21e6f10","41e8828abc043a7aaabf456010ff56887ee7a2d479e41161d1bf91e2f1fd5c7d","44ceb608498bb59fbd0046514b61b3d66a8b22583eefc644727256c794d4c4bc","4b141eebc2fa867b054355dc8625ea0616194274295b2ac85c7c578767be264a","4da9d09e43d3700e17f5929dc9199537a92c7d899679529bf42b88a51bfb7f2f","514966a503b50e76c39529d05f9f09f1a91750f32fe53ce1ec34a9633a6441c4","69fd6c2d5321100a1c7e2e29fa09199dcfa43d3546b4fb65348748f6d3328bd8","6a2bf17b2a0942bbc1a79b60ebd5fd8a96d84a8bc5def42ef15515a1dba1b73c","6a80a8578cbd3f8b43a4c8daa6a151bae6d78f18a9bd798d042e98734a420f4c","7099dd8398ce77f84588387c5648b7b72d652508db6e106e7d7f6a5bf7672fd7","78f215c3ec3f3784e28bf7d4804d7e31575d0c6f1d5acc857ec7ed52677b8a7f","7b11a0e190886e30dc7e4483b9235381b846ca4796f8025ae1ab5a291350d421","7c964bde2465fb76e916334a150f542e0a16a01f5bb2ed4cb89ffa2705d4db95","86b33f3a4aa39a65ff9f0e724875921f5a1a9deca1f80e7071a78245b7c698d4","885adc9f9e1282c38a33de366e3f1544dcd71d5e1b74b59e6f9ab8532952ac26","9fa2e55737893294b6860d354f0309b22eb4ff04506fec94313d1bedb61d9019","a1454cef1a6d99d228bfd543286df7af2fbaa36a53b1506f0325e4f26aaba6e8","ad55bab7e1865894724b99ed1d5177666e096b157bd45e071ab82b72b40bc862","bc474a867f29f80fbed59458b0da1d5058cea55f39a029d33ddd693f6446de08","c09b4e0240f64351bb3ac756e557a4fd9efb1ae566a3b8f9e7ccbac776cd8b45","c7cc332f5654f18c272683d7f5e4f4fc833197c09e8561f32ad6f973bca8466c","c8863ce504d95642ce4b9c20fc380edbe3a0d205817715fd66bd42018f69300f","cb1ad649130eaaa928950fc4321524fbd8cfce244cf9065c6f469327ecd33101","cfa3597ca845b7df9fd7487f714969a1a7edd4af1ffa152d1d19e02c1ea13b76","d110e24fb277071d178a212821e619381518dc87b0674ff7767277693a0420b5","d3b4ebc3b9c60287e238b68e178be7c884ddabd9efa6ccbe7a4f33228b05c49c","de5123484f35e5cbc719a664336e4517b6c1ac73c44b29d1d14a0d567d058c4b","e0bc864d9af1649aa72971d803da607c875a156379b4309ec19e89a8b43f12fe","e3349a5d5e6291509f825b269d97339996e9faf2629daa603ab8fc1ee112050e","e4be0c884e80570274627e124e4a33ed76eacc2bbe8f0399fc8ff1fde4a9fa21","eb40bcff57695983bf0b46cec7e47dce8af61186809777e36299a5969785cd59","fca7d1950c62907cf876a07958e83b15c85f101eddc0ac48c652f42e56c44a9a","ff67aa456978f955e99de17e6f773d157741b76d74a8928d1cff9eda6ad407d3","ffdd08c444d167c1fa11ccf9bbace9cf6a3363a73eb6502a9ccae13c7db80f38"];
  function $(id){return D.getElementById(id);}
  var M={en:{bad:"this code isn't valid.",need:'enter your invitation code first.',remove:'remove',add:'add to cart',added:'in your cart',code:'invitation code',apply:'apply',ok:'invitation accepted.',brand:'mine.',not_yet:'not on sale yet.'},
         ar:{bad:'الرمز غير صحيح.',need:'اكتب رمز الدعوة أول.',remove:'إزالة',add:'أضف للسلة',added:'في سلتك',code:'رمز الدعوة',apply:'تطبيق',ok:'تم قبول الدعوة.',brand:'ماين',not_yet:'ما نزل للبيع بعد.'}}[lang];
  var AR='٠١٢٣٤٥٦٧٨٩';
  var latin=function(s){return String(s).replace(/[٠-٩]/g,function(d){return String(AR.indexOf(d));});};
  var num=function(n){return lang==='ar'?String(n).replace(/\d/g,function(d){return AR[d];}):String(n);};
  var drawer=$('drawer'),lines=$('lines');if(!drawer||!lines)return;
  var foot=drawer.querySelector('.drawer-foot'),checkout=$('checkout'),msg=$('dr-msg'),countEl=$('cart-count');
  var KEY='mine.limited.bag.v1',IKEY='mine.limited.inv',bag=[],inv='';
  var adds=[].slice.call(D.querySelectorAll('.lim-add')),known={};
  adds.forEach(function(b){known[b.dataset.item]={k:b.dataset.item,name:b.dataset.name,img:b.dataset.img};});
  try{bag=JSON.parse(localStorage.getItem(KEY))||[];}catch(e){bag=[];}
  bag=bag.map(function(x){return typeof x==='string'?known[x]:x;}).filter(function(x){return x&&x.k&&x.name;});
  try{inv=sessionStorage.getItem(IKEY)||'';}catch(e){}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(bag));}catch(e){}}
  function has(k){return bag.some(function(x){return x.k===k;});}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

  var box=D.createElement('div');box.className='lim-inv';box.hidden=true;
  box.innerHTML='<div class="lc-code"><label class="field" data-f="code"><span>'+M.code+'</span><input id="lc-in" autocomplete="off" autocapitalize="characters" spellcheck="false" dir="ltr" placeholder="MINE-XXXXXX"><em class="err"></em></label><button class="lc-apply" id="lc-apply" type="button">'+M.apply+'</button></div>'+
    '<p class="lc-ok" id="lc-ok" tabindex="-1" hidden><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'+M.ok+'</p>';
  if(foot)foot.insertBefore(box,foot.firstChild);
  var codeBox=box.querySelector('.lc-code'),cin=box.querySelector('input'),apply=box.querySelector('.lc-apply'),okEl=box.querySelector('.lc-ok'),codeField=box.querySelector('.field');

  var busy=false;
  function paint(){
    if(busy)return;busy=true;
    [].slice.call(lines.querySelectorAll('.lim-line')).forEach(function(n){n.remove();});
    var html=bag.map(function(x){return '<div class="line lim-line"><div class="li-img"><img src="'+esc(x.img)+'" alt=""></div><div><h4>'+esc(x.name)+'</h4><p class="small">'+M.brand+'</p><button type="button" class="lc-rm" data-rm="'+esc(x.k)+'">'+M.remove+'</button></div><span></span></div>';}).join('');
    if(html)lines.insertAdjacentHTML('beforeend',html);
    lines.classList.toggle('has-lim',!!bag.length);
    box.hidden=!bag.length;codeBox.hidden=!!inv;okEl.hidden=!inv;
    if(bag.length&&checkout)checkout.disabled=false;
    if(countEl&&bag.length&&countEl.hidden){countEl.textContent=num(bag.length);countEl.hidden=false;}
    if(countEl&&!bag.length&&countEl.dataset.lim){countEl.hidden=true;}
    if(countEl)countEl.dataset.lim=bag.length?'1':'';
    adds.forEach(function(b){var on=has(b.dataset.item);b.setAttribute('aria-pressed',on?'true':'false');b.textContent=on?M.added:M.add;});
    busy=false;
  }
  new MutationObserver(function(){if(!busy&&bag.length&&!lines.querySelector('.lim-line'))paint();else if(!busy&&bag.length&&checkout&&checkout.disabled)checkout.disabled=false;}).observe(lines,{childList:true});
  if(checkout)new MutationObserver(function(){if(bag.length&&checkout.disabled)checkout.disabled=false;}).observe(checkout,{attributes:true,attributeFilter:['disabled']});

  adds.forEach(function(b){b.addEventListener('click',function(){
    var k=b.dataset.item;if(!has(k)){bag.push(known[k]);save();}
    paint();var o=$('cart-open');if(o)o.click();});});
  lines.addEventListener('click',function(e){var r=e.target.closest('[data-rm]');if(!r||!r.closest('.lim-line'))return;
    bag=bag.filter(function(x){return x.k!==r.dataset.rm;});save();
    if(countEl&&!bag.length){var c=lines.querySelectorAll('.line:not(.lim-line)').length;if(!c){countEl.hidden=true;if(checkout)checkout.disabled=true;}}
    if(msg)msg.textContent='';paint();});

  function core(s){s=latin(s).toUpperCase().replace(/[^A-Z0-9]/g,'');if(s.length>6&&s.indexOf('MINE')===0)s=s.slice(4);return s;}
  function sha(s){
    if(!(window.crypto&&crypto.subtle&&window.TextEncoder))return Promise.resolve(null);
    return crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)).then(function(b){
      return [].map.call(new Uint8Array(b),function(x){return ('0'+x.toString(16)).slice(-2);}).join('');});}
  function badCode(t){codeField.classList.add('bad');codeField.querySelector('.err').textContent=t||M.bad;cin.focus();cin.select();}
  function tryCode(){
    var c=core(cin.value);
    if(c.length!==6){badCode();return;}
    apply.disabled=true;
    sha('mine.limited:'+c).then(function(h){
      apply.disabled=false;
      if(h!==null&&CODES.indexOf(h)<0){badCode();return;}
      inv=c;try{sessionStorage.setItem(IKEY,c);}catch(e){}
      if(msg)msg.textContent='';paint();okEl.focus();
    }).catch(function(){apply.disabled=false;});
  }
  apply.addEventListener('click',tryCode);
  cin.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();tryCode();}});
  cin.addEventListener('input',function(){codeField.classList.remove('bad');});

  /* checkout with limited pieces: code first, then Salla checkout once the pieces are Salla products */
  window.addEventListener('click',function(e){
    if(!bag.length||!e.target.closest||!e.target.closest('#checkout'))return;
    e.preventDefault();e.stopImmediatePropagation();
    if(!inv){badCode(M.need);return;}
    if(window.MINE_LIM_PAY&&window.MINE_LIM_PAY())return;
    if(msg)msg.textContent=M.not_yet;
  },true);
  paint();
})();
