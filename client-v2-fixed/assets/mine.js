window.MINE_FORMS=window.MINE_FORMS||'/api/forms';
window.mineSend=function(form,drop){
  var fd=new FormData(form);if(drop)fd.delete(drop);
  var ac=window.AbortController?new AbortController():null,t=setTimeout(function(){if(ac)ac.abort();},20000);
  return fetch(window.MINE_FORMS,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded','Accept':'application/json'},body:new URLSearchParams(fd).toString(),signal:ac?ac.signal:undefined})
    .then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json();})
    .then(function(j){clearTimeout(t);if(!j||j.ok!==true)throw new Error('not accepted');},function(e){clearTimeout(t);throw e;});
};
(function(){
  'use strict';
  window.__mine=1;
  var D=document,root=D.documentElement,body=D.body;
  var lang=root.lang==='ar'?'ar':'en';
  var reduce=matchMedia('(prefers-reduced-motion: reduce) and (max-width:0px)').matches;
  var PACK=12,PRICE=199,MAXP=50;
  var SIZES={'330':{id:'carton-330x12',ml:330,per:40},'200':{id:'carton-200x12',ml:200,per:48}},SORDER=['330','200'];
  var DIG='\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669';
  function num(s){s=String(s);if(lang!=='ar')return s;
    return s.replace(/[0-9]/g,function(d){return DIG.charAt(+d);}).replace(/\./g,'\u066b').replace(/,/g,'\u066c');}
  function arCount(n,one,two,few,many){var r=n%100;
    if(n===1)return one;if(n===2)return two;if(r===0||r===1||r===2)return one;if(r>=3&&r<=10)return few;return many;}
  var J={
    en:{cartons:function(n){return num(n)+(n===1?' carton':' cartons');},
      bottles:function(n){return num(fmtn(n))+' bottles';},
      added:function(n){return num(n)+' cartons added';},
      detail:function(sz){return SIZES[sz].per+' bottles a carton';},ml:'ml',soon:'coming soon',empty:'your cart is empty.',shop:'order now',
      fewer:'12 fewer cartons',more:'12 more cartons',cart:'cart',details:'your details',
      theme_l:'Light mode',theme_d:'Dark mode',
      req:'required',phone:'enter a valid phone number',fail:"couldn't send. email us:",sending:'sending\u2026',send:'send order',sar:'SAR'},
    ar:{cartons:function(n){return num(n)+' '+arCount(n,'\u0643\u0631\u062a\u0648\u0646','\u0643\u0631\u062a\u0648\u0646\u0627\u0646','\u0643\u0631\u0627\u062a\u064a\u0646','\u0643\u0631\u062a\u0648\u0646\u064b\u0627');},
      bottles:function(n){return num(fmtn(n))+' '+arCount(n,'\u0639\u0644\u0628\u0629','\u0639\u0644\u0628\u062a\u0627\u0646','\u0639\u0644\u0628','\u0639\u0644\u0628\u0629');},
      added:function(n){return '\u0623\u064f\u0636\u064a\u0641\u062a '+J.ar.cartons(n);},
      detail:function(sz){return num(SIZES[sz].per)+' \u0639\u0644\u0628\u0629 \u0641\u064a \u0643\u0644 \u0643\u0631\u062a\u0648\u0646';},ml:'\u0645\u0644',soon:'\u0642\u0631\u064a\u0628\u064b\u0627',empty:'\u0633\u0644\u062a\u0643 \u0641\u0627\u0631\u063a\u0629.',shop:'\u0627\u0637\u0644\u0628 \u0627\u0644\u0622\u0646',
      fewer:'\u0623\u0642\u0644 \u0628\u0640\u0661\u0662 \u0643\u0631\u062a\u0648\u0646',more:'\u0623\u0643\u062b\u0631 \u0628\u0640\u0661\u0662 \u0643\u0631\u062a\u0648\u0646',cart:'\u0627\u0644\u0633\u0644\u0629',details:'\u0628\u064a\u0627\u0646\u0627\u062a\u0643',
      theme_l:'\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0641\u0627\u062a\u062d',theme_d:'\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u062f\u0627\u0643\u0646',
      req:'\u0645\u0637\u0644\u0648\u0628',phone:'\u0623\u062f\u062e\u0644 \u0631\u0642\u0645 \u062c\u0648\u0627\u0644 \u0635\u062d\u064a\u062d',fail:'\u0645\u0627 \u0627\u0646\u0631\u0633\u0644\u062a. \u0631\u0627\u0633\u0644\u0646\u0627:',sending:'\u062c\u0627\u0631\u064d \u0627\u0644\u0625\u0631\u0633\u0627\u0644\u2026',send:'\u0623\u0631\u0633\u0644 \u0627\u0644\u0637\u0644\u0628',sar:'\u0631\u064a\u0627\u0644'}
  };
  var L=J[lang],SEP=lang==='ar'?'\u060c ':' \u00b7 ';
  function $(id){return D.getElementById(id);}
  function $$(s,c){return [].slice.call((c||D).querySelectorAll(s));}
  function fmtn(n){return Number(n).toLocaleString('en-US',{maximumFractionDigits:2});}
  function fmt(n){return num(fmtn(n));}
  var SAR='<svg class="sar" viewBox="0 0 1124.14 1256.39" role="img" aria-label="'+L.sar+'"><use href="#sar"/></svg>';
  function money(n){return '<span class="price"><span>'+fmt(n)+'</span>'+SAR+'</span>';}
  var themeCbs=[];
  function swap(fn){
    root.classList.add('no-tr');
    var done=function(){requestAnimationFrame(function(){requestAnimationFrame(function(){root.classList.remove('no-tr');});});};
    if(D.startViewTransition&&!reduce){var v=D.startViewTransition(fn);v.finished.then(done,done);}else{fn();done();}
  }
  function tween(from,to,ms,step,done){
    if(reduce||from===to){step(to);if(done)done();return;}
    var t0=performance.now();
    (function f(t){var k=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-k,3);step(from+(to-from)*e);if(k<1)requestAnimationFrame(f);else if(done)done();})(t0);
  }

  var themeBtns=$$('.theme-tg'),meta=D.querySelector('meta[name="theme-color"]');
  var themeMq=null;
  function sysTheme(){return 'light';}
  function sysChange(){var s=null;try{s=localStorage.getItem('mine.theme');}catch(e){}
    var next=sysTheme();if(s==='light'||s==='dark'||root.dataset.theme===next)return;
    root.dataset.theme=next;themeUI();themeCbs.forEach(function(f){f(next);});}
  if(themeMq){if(themeMq.addEventListener)themeMq.addEventListener('change',sysChange);else if(themeMq.addListener)themeMq.addListener(sysChange);}
  function themeUI(){var light=root.dataset.theme==='light';
    themeBtns.forEach(function(b){b.setAttribute('aria-label',light?L.theme_d:L.theme_l);});
    if(meta)meta.setAttribute('content',light?'#ffffff':'#000000');}
  themeBtns.forEach(function(b){b.addEventListener('click',function(){
    var next=root.dataset.theme==='light'?'dark':'light';
    try{if(next===sysTheme())localStorage.removeItem('mine.theme');else localStorage.setItem('mine.theme',next);}catch(e){}
    swap(function(){root.dataset.theme=next;themeUI();themeCbs.forEach(function(f){f(next);});});
  });});
  themeUI();
  addEventListener('pageshow',function(e){if(!e.persisted)return;var s=null;try{s=localStorage.getItem('mine.theme');}catch(_){}
    var next=(s==='light'||s==='dark')?s:sysTheme();
    if(root.dataset.theme!==next){root.classList.add('no-tr');root.dataset.theme=next;themeCbs.forEach(function(f){f(next);});
      requestAnimationFrame(function(){requestAnimationFrame(function(){root.classList.remove('no-tr');});});}
    themeUI();});

  $$('a[data-lang]').forEach(function(a){a.addEventListener('click',function(){
    try{a.href=a.pathname+location.search+location.hash;}catch(e){}
    try{localStorage.setItem('mine.lang',a.dataset.lang);
      var h=Math.max(1,root.scrollHeight-innerHeight);
      sessionStorage.setItem('mine.place',JSON.stringify({to:a.pathname,r:scrollY/h}));}catch(e){}
  });});
  var placed=false;
  try{var pl=JSON.parse(sessionStorage.getItem('mine.place')||'null');sessionStorage.removeItem('mine.place');
    if(pl&&pl.to===location.pathname&&!location.hash&&pl.r>0){
      placed=true;
      if('scrollRestoration' in history)history.scrollRestoration='manual';
      root.style.scrollBehavior='auto';scrollTo(0,pl.r*Math.max(1,root.scrollHeight-innerHeight));
      addEventListener('load',function(){scrollTo(0,pl.r*Math.max(1,root.scrollHeight-innerHeight));root.style.scrollBehavior='';});
      $$('.rv').forEach(function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)el.classList.add('in');});
    }}catch(e){}

  $$('a[href^="/mine-preview/client-v2-fixed/#"],a[href^="/mine-preview/client-v2-fixed/ar/#"]').forEach(function(a){if(a.pathname===location.pathname)a.setAttribute('href',a.hash);});

  var mb=$('menu-btn'),sheet=$('sheet');
  function menu(on){if(!sheet||!mb)return;sheet.hidden=!on;mb.setAttribute('aria-expanded',on?'true':'false');body.classList.toggle('menu-open',on);[$('main'),D.querySelector('.foot')].forEach(function(x){if(x){if(on)x.setAttribute('inert','');else x.removeAttribute('inert');}});}
  if(mb)mb.addEventListener('click',function(){menu(sheet.hidden);});
  if(sheet)sheet.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;
    var h=a.getAttribute('href'),el=h&&h.charAt(0)==='#'?$(h.slice(1)):null;menu(false);
    if(el){e.preventDefault();history.pushState(null,'',h);requestAnimationFrame(function(){el.scrollIntoView();});}});
  addEventListener('resize',function(){if(sheet&&mb&&!sheet.hidden&&getComputedStyle(mb).display==='none')menu(false);});

  var nav=$('nav'),heroCta=$('hero-cta'),flags={hero:!heroCta,order:false};
  var IO='IntersectionObserver' in window;
  function count(el){
    var to=parseFloat(el.dataset.to),dec=(el.dataset.to.split('.')[1]||'').length;
    tween(0,to,1400,function(v){el.textContent=num(v.toFixed(dec));});
  }
  if(IO){
    var mark=$('mark');
    if(mark)new IntersectionObserver(function(es){nav.classList.toggle('past',!es[0].isIntersecting);},{rootMargin:'-52px 0px 0px 0px'}).observe(mark);
    var secLinks=$$('.links a[data-sec]');
    if(mark&&secLinks.length){
      var so=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;
        secLinks.forEach(function(a){if(a.dataset.sec===e.target.id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});});},{rootMargin:'-45% 0px -50% 0px'});
      $$('main section[id]').forEach(function(s){so.observe(s);});
    }
    var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px'});
    $$('.rv').forEach(function(el){ro.observe(el);});
    var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);co.unobserve(e.target);}});},{threshold:.6});
    $$('[data-to]').forEach(function(el){if(!placed)co.observe(el);});
    if(heroCta)new IntersectionObserver(function(es){flags.hero=!es[0].isIntersecting&&es[0].boundingClientRect.top<0;bar();}).observe(heroCta);
    var qAdd=$('q-add');
    if(qAdd)new IntersectionObserver(function(es){flags.order=es[0].isIntersecting;flags.below=!es[0].isIntersecting&&es[0].boundingClientRect.top>0;bar();}).observe(qAdd);
    var foot=document.querySelector('.foot');
    if(foot)new IntersectionObserver(function(es){flags.foot=es[0].isIntersecting;bar();}).observe(foot);
  }else{$$('.rv').forEach(function(el){el.classList.add('in');});if(nav)nav.classList.add('past');}

  var build=$('build'),bv=$('build-v');
  if(build&&bv){
    var tall=matchMedia('(max-aspect-ratio: 1/1)'),started=false,timer,seen=false,live=false,cur='';
    var stillNow=function(){var im=build.querySelector('.still.'+(root.dataset.theme==='light'?'tl':'td')+' img');if(im&&im.getAttribute('loading')==='lazy')im.setAttribute('loading','eager');};
    var finish=function(){clearTimeout(timer);live=false;stillNow();build.dataset.state='done';};
    var src=function(){var light=root.dataset.theme==='light';return '/mine-preview/client-v2-fixed/media/'+(lang==='ar'?'ar/':'')+(light?'light/':'')+(tall.matches?'build-tall.mp4':'build-wide.mp4')+'?v=dfb2b222m';};
    var saveData=navigator.connection&&navigator.connection.saveData;
    if(reduce||saveData){finish();}
    else{
      bv.addEventListener('playing',function(){if(!live)return;started=true;clearTimeout(timer);build.dataset.state='play';});
      bv.addEventListener('ended',finish);
      bv.addEventListener('error',finish);
      var fetchFilm=function(){cur=src();bv.src=cur;var p=bv.play();
        if(p&&p.then)p.then(function(){if(live)return;bv.pause();try{bv.currentTime=0;}catch(e){}},function(){});};
      var warm=function(){stillNow();if(!seen)fetchFilm();};
      var idle=function(){if(window.requestIdleCallback)requestIdleCallback(function(){warm();},{timeout:1500});else setTimeout(warm,250);};
      if(D.readyState==='complete')idle();else addEventListener('load',idle,{once:true});
      var go=function(){seen=true;
        if(cur===src()&&bv.readyState>=3){live=true;
          try{if(bv.currentTime>0)bv.currentTime=0;}catch(e){}
          timer=setTimeout(function(){if(!started){bv.pause();finish();}},2500);
          var p=bv.play();if(p&&p.catch)p.catch(finish);}
        else{finish();if(cur!==src())fetchFilm();}};
      if(IO){var bo=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;bo.disconnect();go();},{threshold:.55});bo.observe(build);}else go();
      build.addEventListener('click',function(){if(build.dataset.state!=='done'||!bv.getAttribute('src'))return;live=true;
        if(cur!==src()){cur=src();bv.src=cur;}else bv.currentTime=0;
        var p=bv.play();if(p&&p.then)p.then(function(){build.dataset.state='play';},function(){live=false;});else build.dataset.state='play';});
    }
    themeCbs.push(function(){if(build.dataset.state==='done')return;if(seen){bv.pause();finish();}else if(cur){stillNow();fetchFilm();}});
  }

  var buybar=$('buybar');
  function bar(){if(!buybar)return;var on=(flags.hero||flags.below)&&!flags.order&&!flags.foot&&!body.classList.contains('cart-open');
    buybar.classList.toggle('on',on);body.classList.toggle('bb-on',on);buybar.toggleAttribute('inert',!on);}
  var bbBtn=$('bb-buy'),bbMain=$('q-add'),bbSec=$('order');
  if(bbBtn&&bbMain&&bbSec)addEventListener('click',function(e){
    if(!bbBtn.contains(e.target))return;
    if(bbMain.getBoundingClientRect().top<(window.innerHeight||root.clientHeight))return;
    e.preventDefault();e.stopImmediatePropagation();
    bbSec.scrollIntoView({behavior:'smooth',block:'start'});
  },true);

  var KEY='mine.cart.v3',cart;
  try{cart=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){cart={};}
  function packs(sz){if(!sz)return SORDER.reduce(function(t,k){return t+packs(k);},0);return Math.max(0,Math.min(MAXP,cart[sz]|0));}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(cart));}catch(e){}}
  function setPacks(sz,n){n=Math.max(0,Math.min(MAXP,n));if(n)cart[sz]=n;else delete cart[sz];save();render();}
  function bottlesOf(sz,n){return n*PACK*SIZES[sz].per;}
  var countEl=$('cart-count'),lines=$('lines'),totalEl=$('total'),checkout=$('checkout'),sumEl=$('summary');
  var HOME=lang==='ar'?'/mine-preview/client-v2-fixed/ar/':'/mine-preview/client-v2-fixed/';
  function render(){
    var n=packs(),c=n*PACK,bt=0,html='';
    if(countEl){countEl.textContent=num(c);countEl.hidden=!n;}
    SORDER.forEach(function(sz){var k=packs(sz);if(!k)return;var cc=k*PACK;bt+=bottlesOf(sz,k);
      html+='<div class="line"><div class="li-img"><img class="td" src="/mine-preview/client-v2-fixed/assets/carton-4x5'+(lang==='ar'?'-ar':'')+'-d.jpg" alt=""><img class="tl" src="/mine-preview/client-v2-fixed/assets/carton-4x5'+(lang==='ar'?'-ar':'')+'.jpg" alt=""></div><div><h4>'+L.cartons(cc)+SEP+num(sz)+' '+L.ml+'</h4><p class="small">'+L.detail(sz)+'</p>'+
        '<div class="stepper"><button type="button" data-q="-1" data-s="'+sz+'" aria-label="'+L.fewer+'">\u2212</button><output>'+num(cc)+'</output><button type="button" data-q="1" data-s="'+sz+'" aria-label="'+L.more+'"'+(k>=MAXP?' disabled':'')+'>+</button></div></div>'+
        money(PRICE*k)+'</div>';});
    if(lines)lines.innerHTML=html||'<div class="empty"><span>'+L.empty+'</span><a class="pill sm" href="'+HOME+'#order" data-close>'+L.shop+'</a></div>';
    if(totalEl)totalEl.innerHTML=money(PRICE*n);
    if(checkout)checkout.disabled=!n;
    if(sumEl)sumEl.innerHTML='<span>'+L.cartons(c)+'</span>'+money(PRICE*n);
  }
  var toast=$('toast'),toastText=$('toast-text'),tt;
  function fly(from){
    var cb=$('cart-open');if(!from||!cb||reduce||!Element.prototype.animate)return 0;
    var a=from.getBoundingClientRect(),b=cb.getBoundingClientRect();
    if(!b.width)return 0;
    var x0=a.left+a.width/2,y0=a.top+a.height/2,x1=b.left+b.width/2,y1=b.top+b.height/2;
    var el=D.createElement('span');el.className='fly';body.appendChild(el);
    var mx=(x0+x1)/2,my=Math.min(y0,y1)-120;
    el.animate([
      {transform:'translate('+x0+'px,'+y0+'px) scale(1)',opacity:0},
      {transform:'translate('+x0+'px,'+(y0-24)+'px) scale(1.15)',opacity:1,offset:.12},
      {transform:'translate('+mx+'px,'+my+'px) scale(.9) rotate(-8deg)',opacity:1,offset:.55},
      {transform:'translate('+x1+'px,'+y1+'px) scale(.35) rotate(0deg)',opacity:.9}
    ],{duration:820,easing:'cubic-bezier(.5,0,.2,1)'}).onfinish=function(){el.remove();};
    return 760;
  }
  function add(p,src,sz){
    sz=SIZES[sz]?sz:'330';var delay=fly(src);
    setTimeout(function(){setPacks(sz,packs(sz)+p);
      if(countEl){countEl.classList.remove('bump');void countEl.offsetWidth;countEl.classList.add('bump');}},delay);
    if(toastText)toastText.textContent=L.added(p*PACK);
    if(toast){setTimeout(function(){toast.classList.add('on');},delay);clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('on');},delay+3400);}
  }
  D.addEventListener('click',function(e){
    var a=e.target.closest('[data-add]');if(a){e.preventDefault();
      if(a.dataset.buy){var bs=SIZES[a.dataset.size]?a.dataset.size:'330',bn=+(a.dataset.add||1)||1;if(packs(bs)<bn)setPacks(bs,bn);open();step('details');return;}
      add(+(a.dataset.add||1)||1,a,a.dataset.size);return;}
    var q=e.target.closest('[data-q]');if(q&&lines&&lines.contains(q)){setPacks(q.dataset.s,packs(q.dataset.s)+Number(q.dataset.q));return;}
    if(e.target.closest('[data-close]'))close();
  });

  var drawer=$('drawer'),opener=null,dTitle=$('drawer-title');
  function step(s){if(!drawer)return;drawer.dataset.step=s;if(dTitle)dTitle.textContent=s==='cart'?L.cart:s==='details'?L.details:'';}
  function open(){if(!drawer)return;opener=D.activeElement;menu(false);if(toast)toast.classList.remove('on');
    if(drawer.dataset.step==='done')step('cart');
    body.classList.add('cart-open');drawer.setAttribute('aria-hidden','false');drawer.removeAttribute('inert');bar();
    setTimeout(function(){var f=drawer.querySelector('.drawer-head .icon-btn');if(f)f.focus();},60);}
  function close(){if(!drawer)return;body.classList.remove('cart-open');drawer.setAttribute('aria-hidden','true');drawer.setAttribute('inert','');bar();
    if(drawer.dataset.step==='done')step('cart');
    if(opener&&opener.focus&&body.contains(opener))opener.focus();}
  if(drawer)drawer.setAttribute('inert','');
  ['cart-open','toast-view'].forEach(function(id){var b=$(id);if(b)b.addEventListener('click',open);});
  ['cart-close','scrim','done-close'].forEach(function(id){var b=$(id);if(b)b.addEventListener('click',close);});
  addEventListener('keydown',function(e){
    if(e.key==='Escape'&&sheet&&!sheet.hidden){menu(false);if(mb)mb.focus();return;}
    if(!body.classList.contains('cart-open'))return;
    if(e.key==='Escape'){close();return;}
    if(e.key==='Tab'){var f=$$('a[href],button:not([disabled]),input,textarea',drawer).filter(function(x){return x.offsetParent!==null;});
      if(!f.length)return;var first=f[0],last=f[f.length-1];
      if(e.shiftKey&&D.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&D.activeElement===last){e.preventDefault();first.focus();}}
  });
  if(checkout)checkout.addEventListener('click',function(){if(!packs())return;step('details');render();});

  var forW=$('for-w');
  if(forW&&!reduce){
    var fws=(forW.dataset.words||'').split('|'),fwi=0,fwt=null;
    var fwNext=function(){fwi=(fwi+1)%fws.length;forW.classList.add('out');setTimeout(function(){forW.textContent=fws[fwi];forW.classList.remove('out');},270);};
    if(IO&&fws.length>1)new IntersectionObserver(function(es){if(es[0].isIntersecting){if(!fwt)fwt=setInterval(fwNext,1700);}else{clearInterval(fwt);fwt=null;}},{threshold:.5}).observe(forW);
  }

  if($('q-add')&&$('sizes')){
    var cfg=1,qTot=$('q-total'),qAdd=$('q-add');
    var sizeBtns=$$('#sizes [role="radio"]'),sz=sizeBtns[0];
    var DASH='\u2014';
    var shownB=0,shownH=0,firstR=true;
    var cfgRender=function(){var per=+sz.dataset.per||0,price=+sz.dataset.price||0,ml=+sz.dataset.ml,ok=!!(per&&price);
      var bt=ok?per:0,hl=ok?Math.round(price/(PACK*per)*100):0,ms=firstR?0:520;firstR=false;
      var setB=function(v){var s=ok?fmt(Math.round(v)):DASH;$$('.js-bottles').forEach(function(e){e.textContent=s;});};
      var qp=$('q-per'),setH=function(v){if(qp)qp.textContent=ok?num(Math.round(v)):DASH;};
      if(ok){tween(ms?shownB:bt,bt,ms,setB);tween(ms?shownH:hl,hl,ms,setH);shownB=bt;shownH=hl;if(qTot)qTot.innerHTML=money(price*cfg);}
      else{setB(0);setH(0);if(qTot)qTot.textContent=L.soon;}
      qAdd.dataset.add=cfg;
      $$('[data-buy]').forEach(function(b){b.dataset.size=String(ml);b.disabled=!ok;});};
    sizeBtns.forEach(function(b){b.addEventListener('click',function(){sz=b;
      sizeBtns.forEach(function(x){x.setAttribute('aria-checked',x===b?'true':'false');x.tabIndex=x===b?0:-1;});
      if(!+b.dataset.price)cfg=1;cfgRender();});});
    var sizesEl=$('sizes');
    if(sizesEl)sizesEl.addEventListener('keydown',function(e){var d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();
      if(root.dir==='rtl'&&(e.key==='ArrowRight'||e.key==='ArrowLeft'))d=-d;var i=(sizeBtns.indexOf(sz)+d+sizeBtns.length)%sizeBtns.length;sizeBtns[i].click();sizeBtns[i].focus();});
    cfgRender();
  }


  var lb=$('lb'),gi=$$('.gal-it');
  if(lb&&gi.length){
    var glbi=$('lb-img'),gcur=0,gsx=null;
    var gshow=function(i){gcur=(i+gi.length)%gi.length;var b=gi[gcur];glbi.src=b.dataset.full;glbi.alt=b.querySelector('img').alt;};
    var gopen=function(i){gshow(i);if(lb.showModal)lb.showModal();else lb.setAttribute('open','');body.style.overflow='hidden';};
    var gshut=function(){if(lb.close)lb.close();else lb.removeAttribute('open');};
    lb.addEventListener('close',function(){body.style.overflow='';var b=gi[gcur];if(b)b.focus({preventScroll:true});});
    gi.forEach(function(b,i){b.addEventListener('click',function(){gopen(i);});});
    var gstep=function(d){gshow(gcur+(root.dir==='rtl'?-d:d));};
    $('lb-x').addEventListener('click',gshut);
    $('lb-p').addEventListener('click',function(){gstep(-1);});
    $('lb-n').addEventListener('click',function(){gstep(1);});
    lb.addEventListener('click',function(e){if(e.target===lb)gshut();});
    lb.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();gshow(gcur+1);}else if(e.key==='ArrowLeft'){e.preventDefault();gshow(gcur-1);}});
    lb.addEventListener('touchstart',function(e){gsx=e.touches[0].clientX;},{passive:true});
    lb.addEventListener('touchend',function(e){if(gsx===null)return;var dx=e.changedTouches[0].clientX-gsx;gsx=null;if(Math.abs(dx)>40)gstep(dx<0?1:-1);},{passive:true});
  }
  var old={'#/':'top','#/carton':'order','#/story':'water'}[location.hash];
  if(old&&$(old)){history.replaceState(null,'',location.pathname+location.search+'#'+old);setTimeout(function(){$(old).scrollIntoView();},0);}

  step('cart');render();bar();
})();
