(function(){
'use strict';
var L={"hex":["#6d2737","#8a8d8f","#f57eb6","#7474c1","#5cb8b2","#1f2d4f"],"g":[0.42,0.55,0.46],"wm":{"t":[-695.0628,-464.67604,3.70595],"dot":[-636.398,199.097,58.072]}}, doc=document, root=doc.documentElement;
var reduce=matchMedia('(prefers-reduced-motion: reduce) and (max-width:0px)').matches;
var IO='IntersectionObserver' in window;

(function(){
  var sec=doc.getElementById('float'); if(!sec) return;
  var gcv=sec.querySelector('.fl-gl'), c2=sec.querySelector('.fl-2d');
  var wEl=sec.querySelector('.fl-w'), wPath=wEl&&wEl.querySelector('path'), WM=L.wm, GEO=L.g, WP=null;
  try{ WP=new Path2D(wPath.getAttribute('d')); }catch(e){}
  if(!WP) return;
  var ctx=c2.getContext('2d');
  var gl=null; try{ gl=gcv.getContext('webgl',{antialias:false,premultipliedAlpha:false,alpha:false}); }catch(e){}
  if(!gl) sec.classList.add('no-gl');
  var pr,tImg,tH,uPx,uInk;
  if(gl){
    function sh(t,s){ var o=gl.createShader(t); gl.shaderSource(o,s); gl.compileShader(o); return o; }
    pr=gl.createProgram();
    gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,[
      'precision mediump float;varying vec2 uv;uniform sampler2D img,hm;uniform vec2 px;uniform float ink;',
      'float h(vec2 q){return texture2D(hm,q).r;}',
      'void main(){',
      ' float l=h(uv-vec2(px.x,0.)),r=h(uv+vec2(px.x,0.)),t=h(uv-vec2(0.,px.y)),b=h(uv+vec2(0.,px.y));',
      ' vec2 g=vec2(r-l,b-t);',
      ' vec3 c=texture2D(img,clamp(uv+g*.09,0.,1.)).rgb;',
      ' vec3 n=normalize(vec3(-g*3.6,1.));',
      ' float hl=clamp(dot(n.xy,vec2(-.55,-.8))*1.5,0.,1.);',
      ' float sd=clamp(dot(n.xy,vec2(.55,.8))*1.1,0.,1.);',
      ' c=c+(hl*.2-sd*.13)*(1.-ink)+(hl*.2-sd*.25)*ink;',
      ' gl_FragColor=vec4(c,1.);}'].join('\n')));
    gl.linkProgram(pr); gl.useProgram(pr);
    var bf=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,bf);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    var lp=gl.getAttribLocation(pr,'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
    function mk(unit){ var t=gl.createTexture(); gl.activeTexture(gl.TEXTURE0+unit); gl.bindTexture(gl.TEXTURE_2D,t);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE); return t; }
    tImg=mk(0); tH=mk(1);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
    gl.uniform1i(gl.getUniformLocation(pr,'img'),0); gl.uniform1i(gl.getUniformLocation(pr,'hm'),1);
    uPx=gl.getUniformLocation(pr,'px'); uInk=gl.getUniformLocation(pr,'ink');
  }
  if(gl&&!gl.isContextLost()&&!gl.getProgramParameter(pr,gl.LINK_STATUS)){ gl=null; sec.classList.add('no-gl'); }

  var W=0,H=0,D=1, items=[], fontOK=false, bg='#fff', ink='#1d1d1f', dark=false;
  
  var SEQ=[2,4,3,0,1,5,6];
  var RGB=L.hex.map(function(h){ return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]; });
  RGB.push([17,17,17]);
  var ci=0, fromC=RGB[SEQ[0]], toC=fromC, fadeT=-1e9, FADE=420, pend=[];
  var dotX=.5, dotY=.46, dotR=0, offX=0, offY=0;
  function next(){ do{ ci=(ci+1)%SEQ.length; }while(dark&&SEQ[ci]===6); fromC=cur(performance.now()); toC=RGB[SEQ[ci]]; fadeT=performance.now(); }
  function cur(now){ var k=Math.min(1,(now-fadeT)/FADE); k=k*k*(3-2*k);
    return [fromC[0]+(toC[0]-fromC[0])*k, fromC[1]+(toC[1]-fromC[1])*k, fromC[2]+(toC[2]-fromC[2])*k]; }
  function reach(x,y,now){ var d=Math.hypot((x-dotX)*W,(y-dotY)*H)/Math.hypot(W,H); pend.push(now+150+d*1200); }
  var GW=96,GH=170,A,B,U8;
  function theme(){ var cs=getComputedStyle(doc.body), d0=root.getAttribute('data-theme')==='dark'; bg=cs.backgroundColor; ink=cs.color; if(!bg||/rgba\(0, 0, 0, 0\)|transparent/.test(bg)){ bg=d0?'#000':'#fff'; ink=d0?'#f5f5f7':'#1d1d1f'; }
    var d2=root.getAttribute('data-theme')==='dark'; if(gl) gl.uniform1f(uInk,d2?1:0); if(d2!==dark){ dark=d2; build(); if(dark&&ci>=0&&SEQ[ci]===6) next(); } }
  function size(){
    var r=sec.getBoundingClientRect(); D=Math.min(1.5,devicePixelRatio||1);
    W=Math.round(r.width*D); H=Math.round(r.height*D);
    c2.width=gcv.width=W; c2.height=gcv.height=H;
    if(gl){ gl.viewport(0,0,W,H); }
    GW=W>H?128:96; GH=Math.min(230,Math.round(GW*H/W));
    A=new Float32Array(GW*GH); B=new Float32Array(GW*GH); U8=new Uint8Array(GW*GH);
    if(gl) gl.uniform2f(uPx,1/GW,1/GH);
    theme(); build(); kick();
  }
  function build(){ items=[]; }
  function load(){ fontOK=true; theme(); build(); kick(); }
  addEventListener('load',function(){ theme(); kick(); }); addEventListener('pageshow',function(){ theme(); kick(); });
  var px=0,py=0,tx=0,ty=0, t0=performance.now();
  function compose(now){
    var t=now-t0, sy=Math.min(H,(scrollY||0)*D);
    tx+=(px-tx)*.05; ty+=(py-ty)*.05;
    ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);
    if(fontOK){
      var S=Math.min(W*GEO[0],H*GEO[1]), u=S/1000, k=WM.t[2]*u, dx, dy;
      offX=tx*W*.012; offY=ty*H*.01-sy*.08;
      var ox=W/2+offX, oy=H*GEO[2]+offY;
      ctx.fillStyle=ink;
      ctx.save(); ctx.translate(ox+WM.t[0]*u,oy+WM.t[1]*u); ctx.scale(k,k); ctx.fill(WP); ctx.restore();
      dotR=WM.dot[2]*u; dx=ox+WM.dot[0]*u; dy=oy+WM.dot[1]*u;
      dotX=dx/W; dotY=dy/H;
      var cc=cur(now); ctx.fillStyle='rgb('+Math.round(cc[0])+','+Math.round(cc[1])+','+Math.round(cc[2])+')';
      if(FS===0||FS===4){ ctx.beginPath(); ctx.arc(dx,dy,dotR*(FS===4?growK:1),0,6.2832); ctx.fill(); }
    }
    for(var i=0;i<items.length;i++){
      var b=items[i], z=b.z, s=Math.sin(t/b.T*6.2832+b.ph), c=Math.cos(t/(b.T*1.3)*6.2832+b.ph);
      var x=b.x*W+c*W*.008+tx*(z-.5)*W*.05, y=b.y*H+s*H*(.012+.014*z)+ty*(z-.5)*H*.04-sy*.3*(z-.45);
      ctx.save(); ctx.translate(x,y); ctx.globalAlpha=b.a;
      ctx.drawImage(b.bmp,-b.r-b.pad,-b.r-b.pad); ctx.restore();
    }
  }
  var energy=0;
  function drop(x,y,rad,amt){
    var gx=x*GW, gy=y*GH, r=rad, r2=r*r;
    for(var j=Math.max(1,Math.floor(gy-r));j<=Math.min(GH-2,Math.ceil(gy+r));j++)
      for(var i=Math.max(1,Math.floor(gx-r));i<=Math.min(GW-2,Math.ceil(gx+r));i++){
        var dx=i-gx, dy=j-gy, d2=dx*dx+dy*dy; if(d2<r2){ var f=Math.cos(Math.sqrt(d2)/r*Math.PI/2); A[j*GW+i]+=amt*f*f; }
      }
  }
  function step(){
    energy=0;
    for(var y=1;y<GH-1;y++){ var o=y*GW;
      for(var x=1;x<GW-1;x++){ var i=o+x; var n=(A[i-1]+A[i+1]+A[i-GW]+A[i+GW])*.5-B[i]; n*=.966; B[i]=n; energy+=n<0?-n:n; } }
    var t=A; A=B; B=t;
  }
  var on=false, raf=0, lastTouch=-1e9, auto=0, hidden=false, firstDrop=false;
  var FS=0, fT=0, falls=0, nextFall=t0+2000, fx=0, fy0=0, fy1=0, fdur=0, fr=0, fci=0, fFade=1e9, lastWake=0, fQuick=false, scrollFall=false, growK=1, down=false;
  var disc=doc.createElement('i'); disc.className='fl-dot'; disc.setAttribute('aria-hidden','true'); sec.appendChild(disc);
  var live=false, lost=!!(gl&&gl.isContextLost());
  function goLive(){ live=true; if(offX||offY) wEl.style.transform='translate('+(offX/D).toFixed(2)+'px,'+(offY/D).toFixed(2)+'px)'; sec.classList.add('live'); }
  if(gl) gcv.addEventListener('webglcontextlost',function(){ lost=true; live=false; fallReset(); wEl.style.transform=''; sec.classList.remove('live'); });
  function frame(now){
    raf=0; if(!on||hidden||!fontOK||zzSleep||lost) return;
    if(!reduce) fallTick(now);
    compose(now);
    if(gl){
      if(!reduce){
        if(!firstDrop){ if(now-t0>700){ firstDrop=true; auto=now; drop(dotX,dotY,4,2); reach(dotX,dotY,now); } }
        else if(!FS&&now-lastTouch>6000&&now-auto>2300){ auto=now; var rx=.2+Math.random()*.6, ry=.15+Math.random()*.7; drop(rx,ry,4,2); reach(rx,ry,now); }
        step();
      }
      for(var q=pend.length-1;q>=0;q--) if(pend[q]<=now){ pend.splice(q,1); next(); }
      for(var i=0;i<GW*GH;i++){ var v=128+A[i]*95; U8[i]=v<0?0:v>255?255:v; }
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,tImg);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,c2);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D,tH);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,GW,GH,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,U8);
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    }
    if(!live&&dotR>0) goLive();
    raf=requestAnimationFrame(frame);
  }
  function kick(){ if(on&&!hidden&&!raf) raf=requestAnimationFrame(frame); }
  function fallStart(now,quick){
    if(FS||reduce||!fontOK||!dotR||falls>=3||zzHold) return;
    var c=cur(now); FS=1; fQuick=quick; fT=quick?now-221:now; fci=ci; fr=dotR/D;
    disc.style.background='rgb('+Math.round(c[0])+','+Math.round(c[1])+','+Math.round(c[2])+')';
    disc.style.width=disc.style.height=(fr*2)+'px'; disc.style.opacity=1; disc.style.display='block';
  }
  function place(x,y,sx,sy,o){ disc.style.transform='translate3d('+(x-fr)+'px,'+(y-fr)+'px,0) scale('+sx+','+sy+')'; disc.style.opacity=o; }
  function fallReset(){ if(!FS) return; FS=0; growK=1; disc.style.display='none'; }
  function fallTick(now){
    if(!FS){ if(falls<3&&firstDrop&&!down&&now>=nextFall&&now-lastTouch>1200&&(window.scrollY||0)<=12) fallStart(now,false); if(!FS) return; }
    var t=now-fT, k;
    if(FS===1){
      k=Math.min(1,t/220); var e=1-(1-k)*(1-k); fx=dotX*W/D; fy0=dotY*H/D; place(fx,fy0+2*e,1+.12*e,1+.16*e,1);
      if(k>=1){
        var sr=sec.getBoundingClientRect(), vb=innerHeight-sr.top, bar=doc.querySelector('.buybar'), br=bar?bar.getBoundingClientRect():null;
        if(!fQuick&&br&&br.height>0&&br.top<innerHeight-8&&br.top-sr.top>fy0+fr*3){ fy1=br.top-sr.top+fr+4; fFade=br.top-sr.top-fr; }
        else{ fy1=Math.min(sr.height,vb)+fr+2; fFade=(fQuick||sr.height<vb-2)?fy1-Math.max(3*fr,(fy1-fy0)*.3):1e9; }
        fdur=46*Math.sqrt(Math.max(40,fy1-fy0)); FS=2; fT=now; lastWake=fy0; drop(dotX,dotY,4,1.6);
      }
      return;
    }
    if(FS===2){
      k=Math.min(1,t/fdur); var y=fy0+2+(fy1-fy0-2)*k*k, s=Math.max(0,1-k/.3);
      place(fx,y,1+.12*s-.05*k,1+.16*s+.1*k,y<fFade?1:Math.max(0,1-(y-fFade)/(fy1-fFade)));
      if(y-lastWake>H/D/GH*2.5&&y<H/D*.8){ drop(fx*D/W,y*D/H,2.5,.35); lastWake=y; }
      if(k>=1){ FS=3; fT=now; disc.style.display='none'; }
      return;
    }
    if(FS===3){ if(t>=500){ FS=4; fT=now; growK=0; if(ci===fci) next(); fromC=toC; drop(dotX,dotY,3,1.2); } return; }
    k=Math.min(1,t/420); var u=k-1; growK=1+2.4*u*u*u+1.4*u*u;
    if(k>=1){ FS=0; growK=1; falls++; nextFall=now+7000; auto=now; }
  }
  var wasTop=true;
  function onScroll(){ kick(); var top=(window.scrollY||0)<=12;
    if(!top&&wasTop&&!scrollFall&&firstDrop){ scrollFall=true; fallStart(performance.now(),true); }
    if(top&&!wasTop) nextFall=Math.max(nextFall,performance.now()+2000);
    wasTop=top; }
  if(IO) new IntersectionObserver(function(es){ on=es[0].isIntersecting; if(!on) fallReset(); kick(); },{threshold:[0,.55,1]}).observe(sec); else on=true;
  doc.addEventListener('visibilitychange',function(){ hidden=doc.hidden; if(hidden) fallReset(); kick(); });
  addEventListener('resize',function(){ fallReset(); size(); }); addEventListener('scroll',onScroll,{passive:true});
  new MutationObserver(theme).observe(root,{attributes:true,attributeFilter:['data-theme']});
  var cv=gl?gcv:c2, lx=-1, ly=-1;
  function pos(e){ var r=cv.getBoundingClientRect(); return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]; }
  function trail(x,y){ if(lx<0){lx=x;ly=y;} var dx=x-lx, dy=y-ly, n=Math.max(1,Math.ceil(Math.hypot(dx*GW,dy*GH)/2.5));
    for(var k=1;k<=n;k++) drop(lx+dx*k/n,ly+dy*k/n,3,down?.45:.28); lx=x; ly=y; }
  sec.addEventListener('pointermove',function(e){ var p=pos(e); px=p[0]*2-1; py=p[1]*2-1;
    if(!gl||reduce) return; if(down||e.pointerType==='mouse'){ lastTouch=performance.now(); trail(p[0],p[1]); kick(); } });
  sec.addEventListener('pointerdown',function(e){ if(!gl||reduce) return; down=true; lastTouch=performance.now(); var p=pos(e); lx=p[0]; ly=p[1]; drop(p[0],p[1],4.2,2.2); reach(p[0],p[1],lastTouch); kick(); });
  function up(){ down=false; lx=ly=-1; }
  sec.addEventListener('pointerup',up); sec.addEventListener('pointercancel',up);
  sec.addEventListener('pointerleave',function(){ if(!down){ lx=ly=-1; px=py=0; } });
  var zzHold=false, zzSleep=false;
  window.__mineStop={get:function(){ var c=cur(performance.now()); return {x:dotX*W/D,y:dotY*H/D,r:dotR/D,c:[Math.round(c[0]),Math.round(c[1]),Math.round(c[2])],ready:fontOK&&dotR>0}; },
    hold:function(v){ v=!!v; if(v===zzHold) return; zzHold=v; if(v) fallReset(); kick(); },
    sleep:function(v){ v=!!v; if(v===zzSleep) return; zzSleep=v; kick(); }};
  size(); load();
})();

})();
