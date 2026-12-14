(function(){
  var R=document.querySelector('.pc');if(!R)return;
  var ar=document.documentElement.lang==='ar',d=R.dataset,PRICE=+d.price,PACK=+d.pack,MAX=+d.max,n=1;
  var cards=[].slice.call(R.querySelectorAll('.pc-card')),buy=R.querySelector('.pd-buy'),out=R.querySelector('.pc-stp output'),
      minus=R.querySelector('[data-step="-1"]'),plus=R.querySelector('[data-step="1"]'),qw=R.querySelector('.pc-q b'),qd=R.querySelector('.pc-q span');
  var AD='\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669';
  function num(x){x=String(x);return ar?x.replace(/\d/g,function(c){return AD[c];}).replace(/,/g,'\u066c'):x;}
  function fmt(x){return num(Number(x).toLocaleString('en-US'));}
  function sel(){for(var i=0;i<cards.length;i++)if(cards[i].getAttribute('aria-checked')==='true')return cards[i];return cards[0];}
  function words(){var t=n===1?d.q1:n===2?d.q2:n<=10?d.q3:d.q11;return t.replace('{n}',num(n));}
  function paint(){
    var c=sel();
    qw.textContent=words();
    qd.textContent=d.det.replace('{C}',num(PACK*n)).replace('{B}',fmt(PACK*n*(+c.dataset.per)));
    out.textContent=num(n);minus.disabled=n<=1;plus.disabled=n>=MAX;
    buy.dataset.size=c.dataset.size;buy.dataset.qty=String(n);
    var p=buy.querySelector('.price>span');if(p)p.textContent=fmt(PRICE*n);
  }
  function pick(c,focus){cards.forEach(function(x){var on=x===c;x.setAttribute('aria-checked',on?'true':'false');x.tabIndex=on?0:-1;});if(focus)c.focus();paint();}
  cards.forEach(function(c,i){
    c.addEventListener('click',function(){pick(c);});
    c.addEventListener('keydown',function(e){var k=e.key,j=-1;
      if(k==='ArrowRight'||k==='ArrowDown')j=(ar&&k==='ArrowRight')?i-1:i+1;
      if(k==='ArrowLeft'||k==='ArrowUp')j=(ar&&k==='ArrowLeft')?i+1:i-1;
      if(j<0&&j!==-1)j=cards.length-1;if(j>=cards.length)j=0;
      if(k.indexOf('Arrow')===0){e.preventDefault();pick(cards[(j+cards.length)%cards.length],true);}});
  });
  [minus,plus].forEach(function(b){b.addEventListener('click',function(){n=Math.max(1,Math.min(MAX,n+(+b.dataset.step)));paint();});});
  paint();
  var imgs=[].slice.call(R.querySelectorAll('.pc-pic img')),k=+d.start||0,N=6,timer=0,seen=true;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce) and (max-width:0px)').matches)return;
  function step(){var old=k;k=(k+1)%N;
    imgs.forEach(function(im){if(+im.dataset.i===k){im.classList.add('pc-up');void im.offsetWidth;im.classList.add('on');}});
    setTimeout(function(){imgs.forEach(function(im){var i=+im.dataset.i;if(i===old)im.classList.remove('on');if(i===k)im.classList.remove('pc-up');});},1250);}
  function run(){var go=seen&&!document.hidden;if(go&&!timer)timer=setInterval(step,1900);else if(!go&&timer){clearInterval(timer);timer=0;}}
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){seen=es[0].isIntersecting;run();}).observe(R.querySelector('.pc-sizes'));
  document.addEventListener('visibilitychange',run);run();
})();
