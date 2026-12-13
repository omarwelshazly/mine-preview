/* pale.js (pale.py): the one-drop intro, the floating-bottles first screen with touch water, the colours carousel.
   {"names":["\u0639\u0646\u0627\u0628\u064a","\u0641\u0636\u064a","\u0648\u0631\u062f\u064a","\u0628\u0646\u0641\u0633\u062c\u064a","\u062a\u064a\u0641\u0627\u0646\u064a","\u0643\u062d\u0644\u064a"],"first":2,"hex":["#6d2737","#8a8d8f","#f57eb6","#7474c1","#5cb8b2","#1f2d4f"],"base":"assets/media/float/","ar":true} is replaced by pale.py: {names:[6], first:i, hex:[6], base:'/media/float/'} */
(function(){
'use strict';
var L={"names":["\u0639\u0646\u0627\u0628\u064a","\u0641\u0636\u064a","\u0648\u0631\u062f\u064a","\u0628\u0646\u0641\u0633\u062c\u064a","\u062a\u064a\u0641\u0627\u0646\u064a","\u0643\u062d\u0644\u064a"],"first":2,"hex":["#6d2737","#8a8d8f","#f57eb6","#7474c1","#5cb8b2","#1f2d4f"],"base":"assets/media/float/","ar":true}, doc=document, root=doc.documentElement;
var reduce=matchMedia('(prefers-reduced-motion: reduce) and (max-width:0px)').matches;
var ORDER=['burgundy','silver','pink','purple','teal','navy'];
var IO='IntersectionObserver' in window;

/* ---------- intro: once per visit ----------
   The head script decides (html.intro-on) before the first paint, so the CSS animation starts with the page.
   It stays until the drop and the three rings have finished (2.3 s) and the page has loaded (at most 4.5 s).
   A tap or a key skips it, but only after the drop has landed; scrolling never cuts it short. */
(function(){
  var el=doc.getElementById('intro'),root=doc.documentElement; if(!el) return;
  if(!root.classList.contains('intro-on')){el.remove();return;}
  try{sessionStorage.setItem('mine.intro','1');}catch(e){}
  el.hidden=false;
  var lz=function(){return window.MineFX&&MineFX.lenis;};if(lz())lz().stop();
  var done=false,loaded=doc.readyState==='complete',MIN=2300,MAX=4500;
  function end(){ if(done) return; done=true; el.classList.add('out'); root.classList.remove('intro-on'); if(lz())lz().start(); setTimeout(function(){ if(el.parentNode) el.remove(); },900); }
  (function check(){ if(done) return; var t=performance.now(); if(t>=MIN&&(loaded||t>=MAX)) end(); else setTimeout(check,100); })();
  addEventListener('load',function(){loaded=true;});
  function skip(){ if(performance.now()>700) end(); }
  addEventListener('pointerdown',skip,{passive:true}); addEventListener('keydown',skip);
})();

/* ---------- first screen ---------- */
(function(){
  var sec=doc.getElementById('float'); if(!sec) return;
  var inZZ=!!(sec.closest&&sec.closest('.zz'));   /* zigzag v5 kept the water inside the locked stage; since v6 it is a normal section above it */
  var gcv=sec.querySelector('.fl-gl'), c2=sec.querySelector('.fl-2d');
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
      ' c=c+(hl*.2-sd*.13)*(1.-ink)+(hl*.2-sd*.25)*ink;',   /* ink 1 = dark page: light the crests, not the troughs */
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

  var W=0,H=0,D=1, items=[], fontOK=false, bg='#fff', ink='#1d1d1f', dark=false;
  var AR=!!L.ar, WORD='\u0645\u0627\u064a\u0646';
  /*ARLOGO*/ var ARW={w:375.106,h:250.988,b:195,dot:[15.83, 179.11, 15.67],d:'M347.29 133.41 C340.63 130.14 333.7 131.37 326.78 137.21 C334.62 145.1 344.68 150.54 356.96 153.26 C357.23 143.2 353.96 136.67 347.16 133.41ZM327.51 128.43 C333.89 117.17 341.22 111.54 349.4 111.54 C361.72 111.86 370.22 127.05 374.79 156.91 C375.11 158.92 374.79 160.41 373.94 161.58 L358.96 177.19 C357.68 179 355.98 179.64 353.75 179.11 C339.73 175.07 327.41 168.59 316.57 159.45 C307.97 183.25 297.77 195.25 285.76 195.25 C284.49 195.25 283.11 193.34 281.62 189.52 C278.75 183.36 278.65 181.44 281.3 178.9 C282.37 177.94 283.85 177.51 285.66 177.51 C294.05 177.3 302.02 170.4 309.67 160.41 C312.22 156.91 318.17 145.11 327.41 128.54ZM244.23 1.81 C244.97 0.53 245.61 0 246.14 0.21 C247.1 0.21 247.73 2.12 248.37 5.95 C251.66 34.21 253.79 58.32 254.96 78.29 C255.91 97.2 256.66 112.39 257.29 123.87 C257.93 135.34 258.36 143.09 258.57 147.03 C259.84 165.93 268.98 176.45 285.87 177.51 C290.76 177.83 292.67 179.64 291.61 183.68 C290.01 190.9 288.1 195.25 285.87 195.25 C262.93 195.25 250.18 185.27 248.48 164.02 C247.73 154.78 246.88 146.49 246.35 137.15 C245.93 127.8 245.29 118.34 244.87 108.89 C244.01 89.98 242.95 74.58 241.25 62.89 C239.55 51.2 237.43 37.82 234.67 22.84 C234.14 20.08 234.35 17.85 235.52 16.04ZM220.23 216.63 C220.5 216.19 221.12 216.01 222.11 216.19 C225.14 217.26 228 218.6 230.67 220.11 C233.35 221.63 235.94 223.5 238.35 225.65 C238.97 226.27 239.06 226.98 238.62 227.7 L227.64 245.1 C227.37 245.54 226.66 245.37 225.59 244.65 C225.14 244.21 223.8 243.31 221.66 241.97 C219.52 240.64 216.48 238.85 212.47 236.62 L203.72 250.19 C203.28 250.99 202.47 250.9 201.4 249.92 C200.78 249.47 199.17 248.4 196.59 246.71 C194 245.01 190.25 242.69 185.34 239.83 C184.72 239.39 184.63 238.94 185.07 238.5 L196.32 221.72 C196.59 221.27 197.21 221.09 198.19 221.27 C200.78 222.08 203.28 223.06 205.51 224.4 C207.83 225.74 209.97 227.16 211.93 228.86 L220.23 216.72ZM210.87 110.16 C210.87 107.83 211.83 106.66 213.63 106.66 C215.65 106.66 216.71 107.72 216.93 109.95 C218.41 123.23 216.4 131.51 212.25 138.74 C208.11 145.86 201.31 150.53 190.9 152.12 C183.99 153.4 179.21 152.76 174.43 150.74 C172.1 149.68 171.35 146.71 172.2 142.03 L174.22 126.63 C174.54 124.29 175.18 123.02 176.13 122.8 C177.09 122.59 178.04 123.33 179.11 125.03 C181.44 130.13 185.38 132.05 190.9 132.68 C196.32 133.22 201.1 131.73 205.13 128.33 C209.28 124.72 211.19 117.6 210.87 110.38ZM114.43 64.36 C114.69 63.92 115.31 63.74 116.26 63.92 C122.27 66.01 127.5 69.15 132.12 73.33 C132.73 73.94 132.81 74.55 132.38 75.16 L121.84 92.14 C121.4 92.93 120.62 92.84 119.57 91.88 C118.96 91.45 117.39 90.4 114.87 88.75 C112.34 87.09 108.68 84.83 103.89 82.04 C103.11 81.6 103.02 81.17 103.46 80.73ZM176.77 119.19 C184.95 129.92 188.56 145.75 187.39 166.68 C186.12 187.29 180.28 203.01 171.56 216.18 C168.38 220.86 164.55 225.11 159.99 229.04 C155.31 233.18 149.79 236.69 143.52 239.98 C130.77 247.1 117.17 250.28 100.6 250.07 C66.39 249.86 48.97 235.62 48.97 207.37 C48.97 200.78 50.78 190.9 55.03 177.62 C57.05 171.99 59.06 166.78 61.08 162.22 C63.1 157.54 65.12 153.29 67.14 149.47 C67.67 148.41 68.63 147.88 69.9 147.88 C70.86 147.88 71.49 148.3 72.13 149.26 C72.66 150 72.66 151.06 72.13 152.55 C68.09 161.26 65.01 168.59 62.89 174.54 C60.66 180.49 59.6 186.12 59.6 189.73 C59.28 216.4 74.04 229.99 104.11 230.52 C137.04 231.27 161.69 219.9 175.07 198.65 C175.6 197.91 176.03 196.74 176.45 195.15 C178.68 180.06 176.03 161.47 168.59 144.26 C167.53 142.46 167.42 140.44 168.27 138.21 L173.9 120.47 C174.86 118.24 175.81 117.92 176.88 119.41Z'}, ARP=null;   /* the designer's logo outline without its full stop (17 Nov) */   /* the Arabic name, written out in the Arabic page's wordmark */
  /* the full stop of mine. is a solid disc in the label colour (user, 11 Nov ~15:47); each ripple that reaches it hands it the next colour */
  var SEQ=[2,5,4,0,3,1,6];   /* pink, navy, teal, burgundy, purple, silver, black (indexes into L.hex: burgundy, silver, pink, purple, teal, navy; 6 = black, user 11 Nov ~15:58) */
  var RGB=L.hex.map(function(h){ return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]; });
  RGB.push([17,17,17]);   /* black (the limited edition label); skipped on the dark page, where it would vanish */
  var ci=-1, fromC=[29,29,31], toC=[29,29,31], fadeT=-1e9, FADE=420, pend=[];   /* starts as the plain ink full stop; the first drop turns it pink */
  var dotX=.5, dotY=.46, dotR=0, met=null, metS=0;
  function next(){ do{ ci=(ci+1)%SEQ.length; }while(dark&&SEQ[ci]===6); fromC=cur(performance.now()); toC=RGB[SEQ[ci]]; fadeT=performance.now(); }
  function cur(now){ var k=Math.min(1,(now-fadeT)/FADE); k=k*k*(3-2*k);
    return [fromC[0]+(toC[0]-fromC[0])*k, fromC[1]+(toC[1]-fromC[1])*k, fromC[2]+(toC[2]-fromC[2])*k]; }
  /* a ring takes time to reach the full stop: 150 ms when the drop lands on it, up to ~750 ms from the far corner */
  function reach(x,y,now){ var d=Math.hypot((x-dotX)*W,(y-dotY)*H)/Math.hypot(W,H); pend.push(now+150+d*1200); }
  var GW=96,GH=170,A,B,U8;
  function theme(){ var cs=getComputedStyle(doc.body); bg=cs.backgroundColor||'#fff'; ink=cs.color||'#000';
    if(ci<0){ var m=/(\d+)\D+(\d+)\D+(\d+)/.exec(ink); if(m) fromC=toC=[+m[1],+m[2],+m[3]]; }
    var d2=root.getAttribute('data-theme')==='dark'; if(gl) gl.uniform1f(uInk,d2?1:0); if(d2!==dark){ dark=d2; build(); if(dark&&ci>=0&&SEQ[ci]===6) next(); } }
  function size(){
    var r=sec.getBoundingClientRect(); D=Math.min(1.5,devicePixelRatio||1);
    W=Math.round(r.width*D); H=Math.round(r.height*D);
    var lnE=sec.querySelector('.fl-line'); LT=lnE?Math.round((lnE.getBoundingClientRect().top-r.top)*D):H;   /* review 13 Dec: where the brand line starts, so the wordmark never runs into it */
    c2.width=gcv.width=W; c2.height=gcv.height=H;
    if(gl){ gl.viewport(0,0,W,H); }
    GW=W>H?128:96; GH=Math.min(230,Math.round(GW*H/W));
    A=new Float32Array(GW*GH); B=new Float32Array(GW*GH); U8=new Uint8Array(GW*GH);
    if(gl) gl.uniform2f(uPx,1/GW,1/GH);
    theme(); build(); kick();
  }
  function build(){ items=[]; }   /* the discs are gone (user, 11 Nov ~13:50: "dont like the circles, just keep the water animations feel"): the wordmark and the water only */
  function load(){
    function ok(){ fontOK=true; build(); kick(); }
    if(doc.fonts&&doc.fonts.load) doc.fonts.load(AR?'400 100px "Amiri mine"':'500 100px "Cormorant Garamond"',AR?WORD:'mine.').then(ok,ok); else ok();
  }
  /* pointer + scroll parallax */
  var LT=1e9;
  var px=0,py=0,tx=0,ty=0, t0=performance.now();
  function compose(now){
    var t=now-t0, sy=inZZ&&root.classList.contains('zz-on')?0:Math.min(H,(scrollY||0)*D);   /* zigzag v5: the page is pinned, the word stays put */
    tx+=(px-tx)*.05; ty+=(py-ty)*.05;
    ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);
    /* the wordmark: "mine" as type, the full stop as a solid disc in the label colour (bottom on the baseline, like the period) */
    if(fontOK){
      var gap=Math.max(28*D,H*.05), S=Math.min(W*.42,H*.55,AR?(LT-gap-H*.46)/(.3975*1.17):(LT-gap-H*.46)/.32), cx=W/2+tx*W*.012, dx, dy;   /* capped: the ink (incl. the descender) ends a clear gap above the line */
      ctx.fillStyle=ink; ctx.textBaseline='alphabetic';
      if(AR){
        /* the Arabic page draws the Arabic wordmark (user, 12 Nov): as in the brand kit, Amiri mine Regular at 1.17 x the English size (the lockup's ratio),
           the round full stop on the LEFT at 1.4 x the font's period, one stop-width of space before the word, its bottom on the baseline.
           Fixed shares of the font size (Amiri mine incl. its 85 % size-adjust; not actualBoundingBox, see the Safari note below): word ink starts .0553 em
           inside the advance's left edge and ends .0519 em inside its right edge, ascent .618, descent .177; the period's ink is .091 em wide, .0094 em under the baseline. */
        /* 17 Nov: the designer's outline from the print files (period closer and smaller than the typeset version); same ink height and centre as before:
           .795 em of the old 1.17 x size, the full stop = the outline's own dot, drawn as the coloured disc. */
        var F=S*1.17, k=.795*F/ARW.h, tw=ARW.w*k, x0=cx-tw/2, yb=H*.46+F*.2205-sy*.08+ty*H*.01;   /* ink centred on 46 % like the English */
        if(!ARP) ARP=new Path2D(ARW.d);
        ctx.save(); ctx.translate(x0,yb-ARW.b*k); ctx.scale(k,k); ctx.fill(ARP); ctx.restore();
        dotR=Math.max(ARW.dot[2]*k, S*.03);
        dx=x0+ARW.dot[0]*k; dy=yb-(ARW.b-ARW.dot[1])*k;
      } else {
        ctx.textAlign='left'; ctx.direction='ltr';
        ctx.font='500 '+S+'px "Cormorant Garamond",Georgia,serif';
        if(!met||metS!==S){ var mA=ctx.measureText('mine.'), mN=ctx.measureText('mine'), mP=ctx.measureText('.');
          /* the full stop's ink box as fixed shares of the font size (Cormorant Garamond 500: ink from .0517 to .1492 em, .011 em under the baseline).
             Not from measureText: Safari reports actualBoundingBoxLeft with the other sign, which drew the stop twice as big and against the "e" on iPhones (user, 12 Nov). */
          met={all:mA.width, n:mN.width, pl:-S*.0517, pr:S*.1492, pd:S*.011}; metS=S; }
        var yb=H*.46+S*.3-sy*.08+ty*H*.01, x0=cx-met.all/2;
        ctx.fillText('mine',x0,yb);
        var pw=met.pr+met.pl; dotR=Math.max(pw*.5*1.4, S*.05);
        dx=x0+met.n+(met.pr-met.pl)/2; dy=yb+met.pd-dotR;
      }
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
  /* ripple field */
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
  /* the falling full stop: 0 idle, 1 swell, 2 fall, 3 gone, 4 grows back */
  var FS=0, fT=0, falls=0, nextFall=t0+2000, fx=0, fy0=0, fy1=0, fdur=0, fr=0, fci=0, fFade=1e9, lastWake=0, fQuick=false, scrollFall=false, growK=1, down=false;
  var disc=doc.createElement('i'); disc.className='fl-dot'; disc.setAttribute('aria-hidden','true'); sec.appendChild(disc);
  function frame(now){
    raf=0; if(!on||hidden||!fontOK||zzSleep) return;
    if(!reduce) fallTick(now);
    compose(now);
    if(gl){
      if(!reduce){
        if(!firstDrop){ if(now-t0>700){ firstDrop=true; auto=now; drop(dotX,dotY,4,2); reach(dotX,dotY,now); } }   /* 0.7 s in: a drop lands on the full stop */
        else if(!FS&&now-lastTouch>6000&&now-auto>2300){ auto=now; var rx=.2+Math.random()*.6, ry=.15+Math.random()*.7; drop(rx,ry,4,2); reach(rx,ry,now); }
        step();
      }
      for(var q=pend.length-1;q>=0;q--) if(pend[q]<=now){ pend.splice(q,1); next(); }   /* the ring reached the full stop: next colour */
      for(var i=0;i<GW*GH;i++){ var v=128+A[i]*95; U8[i]=v<0?0:v>255?255:v; }
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,tImg);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,c2);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D,tH);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,GW,GH,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,U8);
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    }
    raf=requestAnimationFrame(frame);
  }
  function kick(){ if(on&&!hidden&&!raf) raf=requestAnimationFrame(frame); }
  /* the full stop falls (user, 12 Nov): 2 s on the first screen and the coloured full stop swells, lets go and falls straight down, out of the screen
     (behind the phone order bar), leaving a wake in the water. The wordmark reads "mine" for a moment, then a full stop in the next colour grows back.
     Again 7 s later, 3 times at most; the first scroll drops it too. While someone plays with the water it waits until 1.2 s after the last touch. */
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
    if(FS===1){   /* swell: the canvas stops drawing the stop, the disc sits exactly on it */
      k=Math.min(1,t/220); var e=1-(1-k)*(1-k); fx=dotX*W/D; fy0=dotY*H/D; place(fx,fy0+2*e,1+.12*e,1+.16*e,1);
      if(k>=1){
        var sr=sec.getBoundingClientRect(), vb=innerHeight-sr.top, bar=doc.querySelector('.buybar'), br=bar?bar.getBoundingClientRect():null;
        if(!fQuick&&br&&br.height>0&&br.top<innerHeight-8&&br.top-sr.top>fy0+fr*3){ fy1=br.top-sr.top+fr+4; fFade=br.top-sr.top-fr; }   /* phones: it slips behind the order bar */
        else{ fy1=Math.min(sr.height,vb)+fr+2; fFade=(fQuick||sr.height<vb-2)?fy1-Math.max(3*fr,(fy1-fy0)*.3):1e9; }   /* else out through the bottom of the screen */
        fdur=46*Math.sqrt(Math.max(40,fy1-fy0)); FS=2; fT=now; lastWake=fy0; drop(dotX,dotY,4,1.6);
      }
      return;
    }
    if(FS===2){   /* free fall: y = d * (t/T)^2 */
      k=Math.min(1,t/fdur); var y=fy0+2+(fy1-fy0-2)*k*k, s=Math.max(0,1-k/.3);
      place(fx,y,1+.12*s-.05*k,1+.16*s+.1*k,y<fFade?1:Math.max(0,1-(y-fFade)/(fy1-fFade)));
      if(y-lastWake>H/D/GH*2.5&&y<H/D*.8){ drop(fx*D/W,y*D/H,2.5,.35); lastWake=y; }
      if(k>=1){ FS=3; fT=now; disc.style.display='none'; }
      return;
    }
    if(FS===3){ if(t>=500){ FS=4; fT=now; growK=0; if(ci===fci) next(); fromC=toC; drop(dotX,dotY,3,1.2); } return; }   /* "mine", then the next colour */
    k=Math.min(1,t/420); var u=k-1; growK=1+2.4*u*u*u+1.4*u*u;   /* grows back with a small overshoot */
    if(k>=1){ FS=0; growK=1; falls++; nextFall=now+7000; auto=now; }
  }
  var wasTop=true;
  function onScroll(){ kick(); var top=(window.scrollY||0)<=12;
    if(!top&&wasTop&&!scrollFall&&firstDrop&&!(inZZ&&root.classList.contains('zz-on'))){ scrollFall=true; fallStart(performance.now(),true); }   /* the thumb drops it */
    if(top&&!wasTop) nextFall=Math.max(nextFall,performance.now()+2000);
    wasTop=top; }
  if(IO) new IntersectionObserver(function(es){ on=es[0].isIntersecting; if(!on) fallReset(); kick(); },{threshold:[0,.55,1]}).observe(sec); else on=true;
  doc.addEventListener('visibilitychange',function(){ hidden=doc.hidden; if(hidden) fallReset(); kick(); });
  addEventListener('resize',function(){ fallReset(); size(); }); addEventListener('scroll',onScroll,{passive:true});
  new MutationObserver(theme).observe(root,{attributes:true,attributeFilter:['data-theme']});
  /* touch */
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
  /* zigzag scroll (zigzag.js): where the full stop is and its colour; hold = no falling stop while the page dives into it; sleep = stop drawing while the water is hidden */
  var zzHold=false, zzSleep=false;
  window.__mineStop={get:function(){ var c=cur(performance.now()); return {x:dotX*W/D,y:dotY*H/D,r:dotR/D,c:[Math.round(c[0]),Math.round(c[1]),Math.round(c[2])],ready:fontOK&&dotR>0}; },
    hold:function(v){ v=!!v; if(v===zzHold) return; zzHold=v; if(v) fallReset(); kick(); },
    sleep:function(v){ v=!!v; if(v===zzSleep) return; zzSleep=v; kick(); }};
  size(); load();
})();

})();
