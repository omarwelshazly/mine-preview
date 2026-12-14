
(function(){
  'use strict';
  var root=document.getElementById('strips');
  if(!root)return;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce) and (max-width:0px)').matches;
  var strips=[].map.call(root.querySelectorAll('.strip'),function(el){
    var tr=el.querySelector('.st-track');
    return {el:el,tr:tr,orig:[].slice.call(tr.children),dir:+el.getAttribute('data-dir')||-1,base:+el.getAttribute('data-speed')||36,
            pos:0,W:0,rate:1,want:1,fling:0,drag:null,moved:0};
  });
  var reveal=function(){strips.forEach(function(s){s.el.classList.add('in');});};
  if('IntersectionObserver' in window){
    var rv=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});
    strips.forEach(function(s){rv.observe(s.el);});
  }else reveal();
  if(reduce){reveal();return;}
  root.classList.add('live');

  var mod=function(a,b){return ((a%b)+b)%b;};
  function addSet(s){
    var f=document.createDocumentFragment();
    s.orig.forEach(function(n){var c=n.cloneNode(true);c.setAttribute('aria-hidden','true');if(c.tagName==='A')c.tabIndex=-1;f.appendChild(c);});
    s.tr.appendChild(f);
  }
  function layout(){
    var vw=innerWidth,k=Math.max(.72,Math.min(1,vw/1200));
    strips.forEach(function(s){
      while(s.tr.children.length>s.orig.length)s.tr.removeChild(s.tr.lastChild);
      addSet(s);
      s.W=s.tr.children[s.orig.length].offsetLeft-s.orig[0].offsetLeft;
      var cw=s.el.clientWidth,n=1;
      while(s.W>0&&s.W*(n+1)<s.W+cw+2&&n<14){addSet(s);n++;}
      s.speed=s.base*k;
    });
  }
  layout();
  root.addEventListener('mine:restrip',function(){strips.forEach(function(s){s.orig=[].filter.call(s.tr.children,function(c){return !c.hasAttribute('aria-hidden');});s.pos=0;});layout();wake();});
  var lw=innerWidth,rt=0;
  addEventListener('resize',function(){if(innerWidth===lw)return;lw=innerWidth;clearTimeout(rt);rt=setTimeout(layout,120);});
  addEventListener('load',layout);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(layout);

  var boost=0,ly=scrollY;
  addEventListener('scroll',function(){var y=scrollY;boost=Math.min(4,boost+Math.abs(y-ly)*.018);ly=y;wake();},{passive:true});

  var on=true,raf=0,last=0;
  function frame(now){
    raf=0;
    var dt=last?Math.min(.05,(now-last)/1000):0;last=now;
    boost*=Math.pow(.03,dt);
    strips.forEach(function(s){
      if(!s.W)return;
      if(!(s.drag&&s.drag.on)){
        s.rate+=(s.want-s.rate)*(1-Math.pow(.004,dt));
        s.fling*=Math.pow(.06,dt);
        s.pos+=s.dir*s.speed*dt*(s.rate+boost*(.4+.6*s.rate))+s.fling*dt;
      }
      var t=mod(s.pos,s.W)-s.W;
      s.tr.style.transform='translate3d('+t.toFixed(2)+'px,0,0)';
    });
    if(on&&!document.hidden)raf=requestAnimationFrame(frame);else last=0;
  }
  function wake(){if(!raf&&on&&!document.hidden){last=0;raf=requestAnimationFrame(frame);}}
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){on=es[0].isIntersecting;if(on)wake();},{rootMargin:'120px 0px'}).observe(root);
  }
  document.addEventListener('visibilitychange',wake);
  wake();

  strips.forEach(function(s){
    var el=s.el;
    el.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')s.want=.18;});
    el.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'&&!s.drag)s.want=1;});
    el.addEventListener('pointerdown',function(e){
      if(e.pointerType==='mouse'&&e.button!==0)return;
      s.drag={id:e.pointerId,x:e.clientX,y:e.clientY,on:false,lx:e.clientX,lt:e.timeStamp,v:0,p:0,type:e.pointerType};
      s.moved=0;if(e.pointerType!=='mouse')s.want=0;
    });
    el.addEventListener('pointermove',function(e){
      var d=s.drag;if(!d||e.pointerId!==d.id)return;
      var dx=e.clientX-d.x,dy=e.clientY-d.y;
      if(!d.on){
        if(Math.abs(dx)>7&&Math.abs(dx)>Math.abs(dy)*1.2){d.on=true;d.p=s.pos-dx;s.fling=0;try{el.setPointerCapture(e.pointerId);}catch(_){}el.classList.add('grab');}
        else{if(Math.abs(dy)>10){s.drag=null;s.want=1;}return;}
      }
      s.pos=d.p+dx;s.moved=1;
      var ms=e.timeStamp-d.lt;if(ms>0){d.v=d.v*.35+(e.clientX-d.lx)/ms*1000*.65;}
      d.lx=e.clientX;d.lt=e.timeStamp;wake();
    });
    var up=function(e){
      var d=s.drag;if(!d||(e&&e.pointerId!==d.id))return;
      if(d.on){
        if(e&&e.timeStamp-d.lt>90)d.v=0;
        s.fling=Math.max(-2600,Math.min(2600,d.v));s.rate=0;
      }
      s.drag=null;el.classList.remove('grab');
      s.want=(d.type==='mouse'&&e&&e.type!=='pointercancel'&&el.matches(':hover'))?.18:1;
    };
    el.addEventListener('pointerup',up);
    el.addEventListener('pointercancel',up);
    el.addEventListener('lostpointercapture',function(e){if(s.drag&&s.drag.on)up(e);});
    el.addEventListener('click',function(e){if(s.moved){e.preventDefault();e.stopPropagation();s.moved=0;}},true);
    el.addEventListener('dragstart',function(e){e.preventDefault();});
  });

})();

(function(){
  var D=document,b=D.getElementById('rv-open'),d=D.getElementById('rvd');
  if(!b||!d)return;
  var f=D.getElementById('rvf'),M=JSON.parse(d.getAttribute('data-m')),send=D.getElementById('rvf-send'),label=send.textContent,msg=D.getElementById('rvf-msg');
  var st=f.querySelector('.rvd-st'),labs=[].slice.call(st.querySelectorAll('label')),val=0,tm=0;
  var paint=function(n){labs.forEach(function(l,i){l.classList.toggle('on',i<n);});};
  labs.forEach(function(l,i){
    var inp=l.querySelector('input');
    l.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')paint(i+1);});
    l.addEventListener('pointerleave',function(){paint(val);});
    inp.addEventListener('change',function(){val=i+1;paint(val);st.classList.remove('bad');
      labs.forEach(function(x,j){x.classList.toggle('pop',j<=i);});clearTimeout(tm);tm=setTimeout(function(){labs.forEach(function(x){x.classList.remove('pop');});},260);});
  });
  var shut=function(){
    if(!d.open||d.classList.contains('out'))return;
    d.classList.add('out');d.classList.remove('in');
    setTimeout(function(){d.classList.remove('out');if(d.close)d.close();else d.removeAttribute('open');D.body.style.overflow='';b.focus({preventScroll:true});},540);
  };
  b.addEventListener('click',function(){
    if(d.showModal)d.showModal();else d.setAttribute('open','');
    D.body.style.overflow='hidden';
    d.getBoundingClientRect();requestAnimationFrame(function(){d.classList.add('in');});
  });
  d.addEventListener('cancel',function(e){e.preventDefault();shut();});
  d.addEventListener('click',function(e){if(e.target===d)shut();});
  D.getElementById('rvd-x').addEventListener('click',shut);
  var bad=function(n,on){var x=f.querySelector('[data-f="'+n+'"]');if(!x)return;x.classList.toggle('bad',on);var e=x.querySelector('.err');if(e)e.textContent=M.req;};
  f.addEventListener('input',function(e){var x=e.target.closest&&e.target.closest('.field');if(x)x.classList.remove('bad');});
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var tx=f.elements.review.value.trim(),nm=f.elements.name.value.trim(),first=null;
    st.classList.toggle('bad',!val);if(!val)first=labs[0].querySelector('input');
    bad('review',!tx);if(!tx)first=first||f.elements.review;
    bad('name',!nm);if(!nm)first=first||f.elements.name;
    if(first){first.focus();return;}
    f.elements.lang.value=D.documentElement.lang;
    msg.textContent='';send.disabled=true;send.textContent=M.sending;
    (window.MINE_REVIEW_SEND?window.MINE_REVIEW_SEND({rating:val,text:tx,name:nm}):
      fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()})
        .then(function(r){if(!r.ok)throw new Error(r.status);}))
      .then(function(){f.hidden=true;var k=D.getElementById('rvd-done');k.hidden=false;k.focus();})
      .catch(function(e){if(e&&e.html)msg.innerHTML=e.html;else msg.textContent=M.fail;})
      .then(function(){send.disabled=false;send.textContent=label;});
  });
})();
