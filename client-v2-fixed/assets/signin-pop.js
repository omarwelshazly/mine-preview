(function(){
  'use strict';
  var CFG={"store_id":511739043,"store_url":"https://mine.sa","sdk":"https://cdn.salla.network/js/twilight/latest/twilight.js","api":"https://api.salla.dev/store/v1/","login":"https://accounts.salla.com","hosts":["mine.sa","www.mine.sa"]},TX={"en":{"title":"sign in.","mobile":"mobile number","email":"email","send":"send code","by_email":"continue with email","by_mobile":"continue with mobile","google":"continue with Google","apple":"continue with Apple","code_h":"enter the code.","code_sub":"we sent it to","resend":"send again","change_m":"change number","change_e":"change email","new_h":"welcome.","new_sub":"tell us your name.","first":"first name","last":"last name","done":"done","close":"close","bad_phone":"enter a valid mobile number.","bad_email":"enter a valid email.","bad_code":"that code didn't work.","fail":"couldn't reach the store. please try again."},"ar":{"title":"\u0633\u062c\u0651\u0644 \u062f\u062e\u0648\u0644\u0643.","mobile":"\u0631\u0642\u0645 \u0627\u0644\u062c\u0648\u0627\u0644","email":"\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a","send":"\u0623\u0631\u0633\u0644 \u0627\u0644\u0631\u0645\u0632","by_email":"\u0627\u0644\u062f\u062e\u0648\u0644 \u0628\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a","by_mobile":"\u0627\u0644\u062f\u062e\u0648\u0644 \u0628\u0631\u0642\u0645 \u0627\u0644\u062c\u0648\u0627\u0644","google":"\u0627\u0644\u062f\u062e\u0648\u0644 \u0628\u062d\u0633\u0627\u0628 <bdi>Google</bdi>","apple":"\u0627\u0644\u062f\u062e\u0648\u0644 \u0628\u062d\u0633\u0627\u0628 <bdi>Apple</bdi>","code_h":"\u0627\u0643\u062a\u0628 \u0627\u0644\u0631\u0645\u0632.","code_sub":"\u0623\u0631\u0633\u0644\u0646\u0627\u0647 \u0644\u0640","resend":"\u0623\u0631\u0633\u0644 \u0645\u0631\u0629 \u062b\u0627\u0646\u064a\u0629","change_m":"\u063a\u064a\u0651\u0631 \u0627\u0644\u0631\u0642\u0645","change_e":"\u063a\u064a\u0651\u0631 \u0627\u0644\u0628\u0631\u064a\u062f","new_h":"\u062d\u064a\u0627\u0643.","new_sub":"\u0639\u0631\u0651\u0641\u0646\u0627 \u0639\u0644\u064a\u0643.","first":"\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0623\u0648\u0644","last":"\u0627\u0633\u0645 \u0627\u0644\u0639\u0627\u0626\u0644\u0629","done":"\u062a\u0645","close":"\u0625\u063a\u0644\u0627\u0642","bad_phone":"\u0627\u0643\u062a\u0628 \u0631\u0642\u0645 \u062c\u0648\u0627\u0644 \u0635\u062d\u064a\u062d.","bad_email":"\u0627\u0643\u062a\u0628 \u0628\u0631\u064a\u062f \u0635\u062d\u064a\u062d.","bad_code":"\u0627\u0644\u0631\u0645\u0632 \u063a\u064a\u0631 \u0635\u062d\u064a\u062d.","fail":"\u0645\u0627 \u0642\u062f\u0631\u0646\u0627 \u0646\u0648\u0635\u0644 \u0644\u0644\u0645\u062a\u062c\u0631. \u062d\u0627\u0648\u0644 \u0645\u0631\u0629 \u062b\u0627\u0646\u064a\u0629."}};
  var D=document,W=window,lang=D.documentElement.lang==='ar'?'ar':'en',L=TX[lang],PRE=lang==='ar'?'/mine-preview/client-v2-fixed/ar':'/mine-preview/client-v2-fixed',HOME=PRE+'/';
  var TOKEN='mine.salla.token',UKEY='mine.salla.user',DKEY='mine.acc.demo';
  function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){}return null;}
  function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v);}catch(e){}return null;}
  function signed(){return !!ls(TOKEN)||ss(DKEY)==='1';}
  var LIVE=CFG.hosts.indexOf(location.hostname)>=0;
  var IN=D.getElementById('acc-in'),btn=D.getElementById('acc-btn');
  var box=null,isOpen=false,after=null,done=false,el=null,mode='phone';
  if(LIVE){var H=D.documentElement,dk=function(){H.classList.toggle('dark',H.getAttribute('data-theme')==='dark');};dk();
    new MutationObserver(dk).observe(H,{attributes:true,attributeFilter:['data-theme']});}
  D.documentElement.classList.add('sip-js');if(!btn)D.documentElement.classList.add('sip-c');

  var IC_X='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg>';
  var IC_M='<svg class="ln" viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="4.5" width="15" height="11" rx="1"/><path d="M3 5.5l7 5.5 7-5.500"/></svg>';
  var IC_P='<svg class="ln" viewBox="0 0 20 20" aria-hidden="true"><rect x="6" y="2.5" width="8" height="15" rx="1.6"/><path d="M9 14.800h2"/></svg>';
  var IC_G='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.480 10.920v3.280h7.840c-.240 1.840-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.400-6.053 2.400-4.827 0-8.600-3.893-8.600-8.720s3.773-8.720 8.600-8.720c2.600 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.440 16.133 0 12.480 0 5.867 0 .307 5.387.307 12s5.560 12 12.173 12c3.573 0 6.267-1.173 8.373-3.360 2.160-2.160 2.840-5.213 2.840-7.667 0-.760-.053-1.467-.173-2.053H12.480z"/></svg>';
  var IC_A='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.050 20.280c-.980.950-2.050.800-3.080.350-1.090-.460-2.090-.480-3.240 0-1.440.620-2.200.440-3.060-.350C2.790 15.250 3.510 7.590 9.050 7.310c1.350.070 2.290.740 3.080.800 1.180-.240 2.310-.930 3.570-.840 1.510.120 2.650.720 3.400 1.800-3.120 1.870-2.380 5.980.480 7.130-.570 1.500-1.310 2.990-2.540 4.090zM12.030 7.250c-.150-2.230 1.660-4.070 3.740-4.250.290 2.580-2.340 4.500-3.740 4.250z"/></svg>';

  function form(){var cells='',i;for(i=0;i<4;i++)cells+='<input class="sip-d" inputmode="numeric" maxlength="'+(i?1:4)+'" aria-label="'+(i+1)+'"'+(i?'':' autocomplete="one-time-code"')+'>';
    function row(a,t,ic){return '<button type="button" class="sip-row" data-a="'+a+'"><span>'+t+'</span>'+ic+'</button>';}
    return '<div class="sip-f">'+
      '<form class="sip-s" data-k="id" novalidate>'+
        '<h2 class="sip-t">'+L.title+'</h2>'+
        '<div class="sip-fld" dir="ltr"><span class="sip-cc">+966</span><input id="sip-v" name="v" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="5X XXX XXXX" maxlength="14" aria-label="'+L.mobile+'"></div>'+
        '<p class="sip-err" role="alert"></p>'+
        '<button class="sip-go" type="submit">'+L.send+'</button>'+
        '<div class="sip-rows">'+row('alt',L.by_email,IC_M)+row('soc',L.google,IC_G)+row('soc',L.apple,IC_A)+'</div>'+
      '</form>'+
      '<form class="sip-s" data-k="code" novalidate hidden>'+
        '<h2 class="sip-t">'+L.code_h+'</h2>'+
        '<p class="sip-sub">'+L.code_sub+' <bdi dir="ltr" class="sip-to"></bdi></p>'+
        '<div class="sip-otp" dir="ltr">'+cells+'</div>'+
        '<p class="sip-err" role="alert"></p>'+
        '<p class="sip-links"><button type="button" class="sip-lk" data-a="resend" disabled>'+L.resend+' <span dir="ltr"></span></button><button type="button" class="sip-lk" data-a="back"></button></p>'+
      '</form>'+
      '<form class="sip-s" data-k="new" novalidate hidden>'+
        '<h2 class="sip-t">'+L.new_h+'</h2>'+
        '<p class="sip-sub">'+L.new_sub+'</p>'+
        '<input class="sip-in" name="first_name" autocomplete="given-name" placeholder="'+L.first+'" aria-label="'+L.first+'">'+
        '<input class="sip-in" name="last_name" autocomplete="family-name" placeholder="'+L.last+'" aria-label="'+L.last+'">'+
        '<div class="sip-fld sip-np" dir="ltr" hidden><span class="sip-cc">+966</span><input name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="5X XXX XXXX" maxlength="14" aria-label="'+L.mobile+'"></div>'+
        '<input class="sip-in sip-ne" name="email" type="email" autocomplete="email" dir="ltr" placeholder="'+L.email+'" aria-label="'+L.email+'" hidden>'+
        '<p class="sip-err" role="alert"></p>'+
        '<button class="sip-go" type="submit">'+L.done+'</button>'+
      '</form></div>';}
  function state(s){if(box)box.setAttribute('data-s',s);}
  function latin(s){return String(s||'').replace(/[\u0660-\u0669]/g,function(d){return d.charCodeAt(0)-0x660;}).replace(/[\u06f0-\u06f9]/g,function(d){return d.charCodeAt(0)-0x6f0;});}
  function phoneOf(v){v=latin(v).replace(/\D/g,'');if(v.indexOf('966')===0)v=v.slice(3);if(v.charAt(0)==='0')v=v.slice(1);return v;}
  function post(path,body){return fetch(CFG.api+path,{method:'POST',headers:{'Store-Identifier':String(CFG.store_id),'Accept':'application/json','Accept-Language':lang,'Content-Type':'application/json'},body:JSON.stringify(body)})
    .then(function(r){return r.json().catch(function(){return {};}).then(function(j){if(!r.ok||j.success===false){var e=new Error('api');e.status=r.status;e.body=j;throw e;}return j;});});}
  var step=function(){},ID='',CODE='',tmr=0;
  function shell(){if(box)return;
    box=D.createElement('div');box.className='sip';box.id='sip';box.hidden=true;
    box.innerHTML='<div class="sip-scrim" data-sip-x></div><div class="sip-box" role="dialog" aria-modal="true" aria-label="'+L.title+'">'+
      '<button class="sip-x" type="button" data-sip-x aria-label="'+L.close+'">'+IC_X+'</button>'+
      '<div class="sip-load" role="status"><i></i></div><p class="sip-fail">'+L.fail+'</p>'+form()+'</div>';
    D.body.appendChild(box);
    box.addEventListener('click',function(e){if(e.target.closest('[data-sip-x]')){close();if(btn)btn.focus();}});
    var F={};[].forEach.call(box.querySelectorAll('.sip-s'),function(f){F[f.getAttribute('data-k')]=f;});
    var fI=F.id,fC=F.code,fN=F['new'],inp=fI.elements.v,fld=fI.querySelector('.sip-fld'),cc=fI.querySelector('.sip-cc'),alt=fI.querySelector('[data-a="alt"]');
    var cells=[].slice.call(fC.querySelectorAll('.sip-d')),otp=fC.querySelector('.sip-otp'),rs=fC.querySelector('[data-a="resend"]'),bk=fC.querySelector('[data-a="back"]');
    function err(f,t){f.querySelector('.sip-err').textContent=t||'';}
    function shake(n){n.classList.remove('shake');void n.offsetWidth;n.classList.add('shake');}
    function busy(b,on){if(on)b.setAttribute('aria-busy','true');else b.removeAttribute('aria-busy');}
    function fields(e){return (e&&e.body&&e.body.error&&e.body.error.fields)||{};}
    function who(){return mode==='phone'?{phone:ID,country_code:'SA'}:{email:ID};}
    function via(){return mode==='phone'?'mobile':'email';}
    function setMode(m){mode=m;var em=m==='email';err(fI);fld.classList.remove('bad');inp.value='';cc.hidden=em;fld.classList.toggle('em',em);
      alt.innerHTML='<span>'+(em?L.by_mobile:L.by_email)+'</span>'+(em?IC_P:IC_M);
      inp.type=em?'email':'tel';inp.setAttribute('inputmode',em?'email':'numeric');inp.setAttribute('autocomplete',em?'email':'tel-national');inp.setAttribute('aria-label',em?L.email:L.mobile);
      inp.placeholder=em?'name@example.com':'5X XXX XXXX';inp.maxLength=em?120:14;}
    step=function(k){Object.keys(F).forEach(function(n){var f=F[n],on=n===k;f.hidden=!on;if(on){f.classList.remove('in');void f.offsetWidth;f.classList.add('in');}});
      if(k==='id'&&mode!=='phone')setMode('phone');
      var i=F[k].querySelector('input:not([hidden])');if(i)setTimeout(function(){i.focus();},90);};
    function countdown(){var sp=rs.querySelector('span'),s=30;rs.disabled=true;clearInterval(tmr);sp.textContent='0:30';
      tmr=setInterval(function(){s--;sp.textContent=s>0?'0:'+('0'+s).slice(-2):'';if(s<=0){clearInterval(tmr);rs.disabled=false;}},1000);}
    function toCode(){cells.forEach(function(c){c.value='';});err(fC);bk.textContent=mode==='phone'?L.change_m:L.change_e;
      fC.querySelector('.sip-to').textContent=mode==='phone'?'+966 '+ID.replace(/(\d{2})(\d{3})(\d{4})/,'$1 $2 $3'):ID;step('code');countdown();}

    fI.addEventListener('submit',function(e){e.preventDefault();var go=fI.querySelector('.sip-go'),v;
      if(mode==='phone'){v=phoneOf(inp.value);if(!/^5\d{8}$/.test(v)){err(fI,L.bad_phone);fld.classList.add('bad');shake(fld);inp.focus();return;}}
      else{v=latin(inp.value).trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){err(fI,L.bad_email);fld.classList.add('bad');shake(fld);inp.focus();return;}}
      err(fI);fld.classList.remove('bad');ID=v;
      if(!LIVE){toCode();return;}
      busy(go,true);post('auth/'+via()+'/send_verification',who()).then(toCode)
        .catch(function(x){var f=fields(x);if(f.phone||f.email){err(fI,mode==='phone'?L.bad_phone:L.bad_email);fld.classList.add('bad');shake(fld);}else err(fI,L.fail);})
        .then(function(){busy(go,false);});});
    inp.addEventListener('input',function(){if(fI.querySelector('.sip-err').textContent){err(fI);fld.classList.remove('bad');}});
    alt.addEventListener('click',function(){setMode(mode==='phone'?'email':'phone');inp.focus();});
    [].forEach.call(fI.querySelectorAll('[data-a="soc"]'),function(b){b.addEventListener('click',function(){if(!LIVE){demoIn();return;}state('load');live();});});

    function code(){return cells.map(function(c){return latin(c.value);}).join('');}
    function verify(){var c=code();if(c.length!==4||otp.classList.contains('busy'))return;err(fC);CODE=c;
      if(!LIVE){demoIn();return;}
      otp.classList.add('busy');post('auth/'+via()+'/verify',Object.assign(who(),{code:c})).then(function(j){var d=j.data||{},tk=d.token||d.access_token||(d.auth&&d.auth.token);
          if(tk){finish(tk);return;}
          fN.querySelector('.sip-np').hidden=mode==='phone';step('new');})
        .catch(function(){err(fC,L.bad_code);shake(otp);cells.forEach(function(x){x.value='';});cells[0].focus();})
        .then(function(){otp.classList.remove('busy');});}
    cells.forEach(function(c,i){
      c.addEventListener('input',function(){var v=latin(c.value).replace(/\D/g,'');if(v.length>1){v.split('').slice(0,4-i).forEach(function(ch,j){cells[i+j].value=ch;});}else c.value=v;
        var nx=cells[Math.min(3,i+Math.max(1,v.length))];if(v&&nx&&nx!==c)nx.focus();if(code().length===4)setTimeout(verify,120);});
      c.addEventListener('keydown',function(e){if(e.key==='Backspace'&&!c.value&&cells[i-1]){cells[i-1].focus();cells[i-1].value='';}});
      c.addEventListener('paste',function(e){var t=latin((e.clipboardData||W.clipboardData).getData('text')||'').replace(/\D/g,'').slice(0,4);if(!t)return;e.preventDefault();
        cells.forEach(function(x,j){x.value=t.charAt(j)||'';});if(t.length===4)verify();});});
    fC.addEventListener('submit',function(e){e.preventDefault();verify();});
    bk.addEventListener('click',function(){var m=mode;step('id');if(m==='email')setMode('email');});
    rs.addEventListener('click',function(){if(!LIVE){countdown();return;}
      post('auth/resend_verification',Object.assign({type:via()},who())).then(countdown).catch(function(){err(fC,L.fail);});});

    fN.addEventListener('submit',function(e){e.preventDefault();var go=fN.querySelector('.sip-go'),fn=fN.elements.first_name,ln=fN.elements.last_name,np=fN.querySelector('.sip-np'),ne=fN.elements.email,ph=ID,miss=null;
      [fn,ln].forEach(function(x){var no=!x.value.trim();x.classList.toggle('bad',no);if(no&&!miss)miss=x;});
      if(mode==='email'){ph=phoneOf(fN.elements.phone.value);var no=!/^5\d{8}$/.test(ph);np.classList.toggle('bad',no);if(no&&!miss)miss=fN.elements.phone;}
      if(miss){shake(miss.closest('.sip-fld')||miss);miss.focus();return;}err(fN);
      var body={first_name:fn.value.trim(),last_name:ln.value.trim(),phone:ph,country_code:'SA',country_key:'966',verified_by:mode==='phone'?'phone':'email',code:CODE};
      var em=mode==='email'?ID:(ne.hidden?'':ne.value.trim());if(em)body.email=em;
      busy(go,true);post('auth/register',body).then(function(j){var d=j.data||{},tk=d.token||d.access_token||(d.auth&&d.auth.token);if(tk)finish(tk);else err(fN,L.fail);})
        .catch(function(x){var f=fields(x);if(f.email&&ne.hidden){ne.hidden=false;ne.focus();}
          err(fN,(x&&x.body&&x.body.error&&x.body.error.message)||L.fail);})
        .then(function(){busy(go,false);});});
  }

  function open(to){after=to||null;if(isOpen)return;isOpen=true;done=false;shell();
    var mb=D.getElementById('menu-btn');if(mb&&mb.getAttribute('aria-expanded')==='true')mb.click();
    if(W.MINE_ACCMENU)W.MINE_ACCMENU.open(false);
    if(btn)btn.setAttribute('aria-expanded','true');
    state('form');box.hidden=false;step('id');}
  function closed(){isOpen=false;clearInterval(tmr);if(box)box.hidden=true;if(btn)btn.setAttribute('aria-expanded','false');
    if(!done&&IN&&!IN.hidden)location.href=HOME;}
  function close(){if(!isOpen)return;var m=D.querySelector('.s-login-modal');
    if(LIVE&&m&&!m.classList.contains('s-hidden')){var x=m.querySelector('.s-modal-close');if(x){x.click();return;}}
    closed();}

  var own=null;
  function sdk(){if(W.MINE_SALLA_READY)return W.MINE_SALLA_READY();
    if(own)return own;
    own=new Promise(function(ok,no){if(W.salla&&W.salla.init&&W.salla.config&&W.salla.config.get('store.id')){ok(W.salla);return;}
      var s=D.createElement('script');s.src=CFG.sdk;s.async=true;s.onerror=function(){own=null;no(new Error('sdk'));};
      s.onload=function(){var n=0;(function wait(){if(W.salla&&W.salla.init){try{W.salla.init({debug:false,language_code:lang,store:{id:CFG.store_id,url:CFG.store_url},user:{id:null,type:'guest'}});}catch(e){}
        Promise.race([W.salla.onReady(),new Promise(function(r){setTimeout(r,8000);})]).then(function(){ok(W.salla);});}
        else if(++n<100)setTimeout(wait,60);else{own=null;no(new Error('sdk'));}})();};
      D.head.appendChild(s);});
    return own;}
  function sync(m){var hid=m.classList.contains('s-hidden');if(!hid){if(box)box.hidden=true;}else if(isOpen&&m.__sipOn)closed();m.__sipOn=!hid;}
  function watch(m){if(m.__sip)return;m.__sip=1;
    new MutationObserver(function(){sync(m);}).observe(m,{attributes:true,attributeFilter:['class']});
    m.addEventListener('click',function(e){var c=e.target.classList;if(c&&(c.contains('s-modal-wrapper')||c.contains('s-modal-overlay')))close();});}
  function live(){sdk().then(function(){
      try{W.salla.config.set('auth.mode','sessionless');W.salla.config.set('login.mode','sessionless');}catch(e){}
      if(!el){el=D.createElement('salla-login-modal');el.setAttribute('support-web-auth','');D.body.appendChild(el);}
      var n=0;(function go(){if(!isOpen)return;var m=D.querySelector('.s-login-modal');
        if(m){watch(m);if(m.classList.contains('s-hidden'))W.salla.event.dispatch('login::open',{withoutReload:true});
          setTimeout(function(){if(isOpen&&m.classList.contains('s-hidden'))state('fail');else sync(m);},1500);return;}
        if(++n<100)setTimeout(go,80);else state('fail');})();
    }).catch(function(){state('fail');});}
  W.addEventListener('message',function(e){if(!LIVE||!isOpen||e.origin!==CFG.login)return;var d=e.data||{};if(d.source!=='login'||!d.type)return;
    var t=String(d.type).replace('iframe::','');
    if(t==='authenticated'||t==='authenticated_web_auth'){var r=d.message||{},x=r.data||r;finish(x.token||(x.auth&&x.auth.token)||null);}});

  function land(demo){var go=after;after=null;
    if(IN){if(demo)location.href=PRE+'/account/?demo';else location.reload();return;}
    if(go){location.href=go+(demo?(go.indexOf('?')<0?'?demo':'&demo'):'');return;}
    if(isOpen)closed();if(W.MINE_ACCMENU)W.MINE_ACCMENU.open(true);}
  function finish(tk){done=true;if(tk)ls(TOKEN,tk);ss(UKEY,null);
    setTimeout(function(){if(!ls(TOKEN)){var t=ls('token');if(t){try{t=JSON.parse(t);}catch(e){}if(t&&typeof t==='string')ls(TOKEN,t);}}land(false);},400);}
  function demoIn(){done=true;ss(DKEY,'1');land(true);}

  D.addEventListener('click',function(e){var t=e.target&&e.target.closest?e.target.closest('#acc-btn,#accm-out,#acc-out,a[href]'):null;if(!t)return;
    if(t.id==='accm-out'||t.id==='acc-out'){ls('token',null);ls('user',null);return;}
    if(signed())return;
    if(t.id==='acc-btn'){e.preventDefault();e.stopImmediatePropagation();if(isOpen)close();else open();return;}
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button)return;
    var u;try{u=new URL(t.href,location.href);}catch(x){return;}
    if(u.origin!==location.origin||!/^\/(ar\/)?account\//.test(u.pathname))return;
    e.preventDefault();e.stopImmediatePropagation();open(u.pathname+u.search);},true);
  D.addEventListener('keydown',function(e){if(e.key==='Escape'&&isOpen){close();if(btn)btn.focus();return;}
    if(e.key!=='Tab'||!isOpen||!box||box.hidden)return;
    var f=[].filter.call(box.querySelectorAll('.sip-box button,.sip-box input'),function(n){return n.offsetParent!==null&&!n.disabled;});if(!f.length)return;
    var a=f[0],z=f[f.length-1],c=D.activeElement,inb=box.contains(c);
    if(e.shiftKey&&(c===a||!inb)){e.preventDefault();z.focus();}else if(!e.shiftKey&&(c===z||!inb)){e.preventDefault();a.focus();}});
  addEventListener('pageshow',function(e){if(e.persisted&&isOpen&&!IN)close();});
  if(IN){var chk=function(){if(!IN.hidden&&!isOpen)open();};new MutationObserver(chk).observe(IN,{attributes:true,attributeFilter:['hidden']});chk();}
  W.MINE_SIGNIN={open:open,close:close,live:LIVE};
})();
