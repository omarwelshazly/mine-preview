/* mine. redesign: the motion layer shared by versions A and B (GSAP + ScrollTrigger + Lenis).
   Markup hooks:
   [data-split]        heading: words rise from a mask when it enters
   [data-scrub]        paragraph: words light up one by one with the scroll
   [data-clip]         media: opens from the bottom edge (clip-path) when it enters
   [data-speed="0.2"]  parallax drift (desktop)
   [data-magnetic]     button leans toward the pointer (desktop)
   [data-marquee]      row that loops; speeds up with the scroll (data-dir="1|-1")
   [data-draw]         svg path / bar that draws as the section scrolls */
(function(){
'use strict';
var D=document,root=D.documentElement;
var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
var G=window.gsap,ST=window.ScrollTrigger;
if(!G||!ST){root.classList.add('no-fx');return;}
G.registerPlugin(ST);
root.classList.add('fx');

/* ---------- smooth scroll ---------- */
var lenis=null;
if(window.Lenis){
  lenis=new Lenis({duration:1.15,easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t));},smoothWheel:true});
  lenis.on('scroll',ST.update);
  G.ticker.add(function(t){lenis.raf(t*1000);});G.ticker.lagSmoothing(0);
  D.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a)return;var id=a.getAttribute('href');if(id.length<2)return;var el=D.querySelector(id);if(!el)return;e.preventDefault();lenis.scrollTo(el,{offset:-60,duration:1.4});});
}
window.MineFX={lenis:lenis,refresh:function(){ST.refresh();}};

/* ---------- words ---------- */
function words(el,cls){
  var out=[];
  (function walk(node){
    [].slice.call(node.childNodes).forEach(function(n){
      if(n.nodeType===3){var parts=n.textContent.split(/(\s+)/),f=D.createDocumentFragment();
        parts.forEach(function(p){if(!p)return;if(/^\s+$/.test(p)){f.appendChild(D.createTextNode(p));return;}
          var w=D.createElement('span');w.className=cls;var i=D.createElement('span');i.textContent=p;w.appendChild(i);f.appendChild(w);out.push(w);});
        n.parentNode.replaceChild(f,n);}
      else if(n.nodeType===1&&!n.hasAttribute('data-keep'))walk(n);
    });
  })(el);
  return out;
}
G.utils.toArray('[data-split]').forEach(function(el){
  var ws=words(el,'sw');
  G.set(ws.map(function(w){return w.firstChild;}),{yPercent:110});
  ST.create({trigger:el,start:'top 88%',once:true,onEnter:function(){
    G.to(ws.map(function(w){return w.firstChild;}),{yPercent:0,duration:1.1,ease:'expo.out',stagger:.06,delay:+(el.dataset.delay||0)});}});
});
G.utils.toArray('[data-scrub]').forEach(function(el){
  var ws=words(el,'mw');
  G.fromTo(ws,{opacity:.14},{opacity:1,ease:'none',stagger:.5,scrollTrigger:{trigger:el,start:el.dataset.start||'top 75%',end:el.dataset.end||'bottom 45%',scrub:.6}});
});

/* ---------- media ---------- */
G.utils.toArray('[data-clip]').forEach(function(el){
  G.fromTo(el,{clipPath:'inset(18% 6% 0% 6% round 28px)',scale:1.04},{clipPath:'inset(0% 0% 0% 0% round 28px)',scale:1,duration:1.4,ease:'expo.out',
    scrollTrigger:{trigger:el,start:'top 85%',once:true}});
});
if(fine)G.utils.toArray('[data-speed]:not([data-marquee])').forEach(function(el){
  var s=+el.dataset.speed||.15;
  G.fromTo(el,{yPercent:-s*50},{yPercent:s*50,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:true}});
});
G.utils.toArray('[data-draw]').forEach(function(el){
  var len=el.getTotalLength?el.getTotalLength():0;
  if(len){G.set(el,{strokeDasharray:len,strokeDashoffset:len});G.to(el,{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:el.closest('section')||el,start:'top 70%',end:'bottom 70%',scrub:.5}});}
  else G.fromTo(el,{scaleX:0},{scaleX:1,ease:'none',transformOrigin:'100% 50%',scrollTrigger:{trigger:el.closest('section')||el,start:'top 70%',end:'bottom 70%',scrub:.5}});
});

/* ---------- loops that answer the scroll ---------- */
var vel=0;
ST.create({onUpdate:function(s){vel=G.utils.clamp(-6,6,s.getVelocity()/320);}});
G.utils.toArray('[data-marquee]').forEach(function(row){
  var track=row.firstElementChild;if(!track)return;
  track.innerHTML+=track.innerHTML;[].slice.call(track.children).slice(track.children.length/2).forEach(function(c){c.setAttribute('aria-hidden','true');});
  var dir=+(row.dataset.dir||1),base=+(row.dataset.speed||40),x=0,w=0,hover=false;
  var measure=function(){w=track.scrollWidth/2;};measure();addEventListener('resize',measure);
  if(fine){row.addEventListener('mouseenter',function(){hover=true;});row.addEventListener('mouseleave',function(){hover=false;});}
  G.ticker.add(function(t,dt){if(!w)return;var sp=(hover?.15:1)*(base+Math.abs(vel)*base*1.4);x+=dir*sp*dt/1000;x=((x%w)+w)%w;track.style.transform='translate3d('+(x-w)+'px,0,0)';});
});
G.ticker.add(function(){vel*=.92;});

/* ---------- header: steps aside going down, comes back going up ---------- */
var nav=D.getElementById('nav');
if(nav&&nav.hasAttribute('data-autohide')){
  var lastY=0;ST.create({onUpdate:function(s){var y=s.scroll();var hide=y>lastY&&y>420&&!root.classList.contains('menu-open');nav.classList.toggle('away',hide);lastY=y;}});
}

/* ---------- magnetic buttons + a cursor that says what you can do ---------- */
if(fine){
  G.utils.toArray('[data-magnetic]').forEach(function(b){
    var xT=G.quickTo(b,'x',{duration:.6,ease:'power3.out'}),yT=G.quickTo(b,'y',{duration:.6,ease:'power3.out'});
    b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();xT((e.clientX-r.left-r.width/2)*.28);yT((e.clientY-r.top-r.height/2)*.38);});
    b.addEventListener('pointerleave',function(){xT(0);yT(0);});
  });
  var cur=D.createElement('div');cur.className='cursor';cur.innerHTML='<span></span>';D.body.appendChild(cur);
  var cx=G.quickTo(cur,'x',{duration:.35,ease:'power3.out'}),cy=G.quickTo(cur,'y',{duration:.35,ease:'power3.out'});
  addEventListener('pointermove',function(e){cx(e.clientX);cy(e.clientY);var t=e.target.closest&&e.target.closest('[data-cursor]');
    cur.classList.toggle('big',!!t);cur.firstChild.textContent=t?t.dataset.cursor:'';cur.classList.toggle('on',!e.target.closest('a,button,input,label,summary'));},{passive:true});
  D.addEventListener('pointerleave',function(){cur.classList.remove('on');});
}

addEventListener('load',function(){ST.refresh();});
})();
