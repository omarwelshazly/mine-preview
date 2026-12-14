/* mine. motion kit: the client's own WebGL/3D pieces (from mine.js), wrapped for the redesign prototypes.
   MineKit.coldMacro(box,canvas,hex) ice-cold drops on the label  ·  MineKit.bottle3d(box,canvas,hex,word) the 3D bottle
   MineKit.carton3d(box,canvas) the carton toy  ·  MineKit.loadThree(ok,fail)  ·  MineKit.whenNear(el,fn) */
(function(){
'use strict';
var D=document,root=D.documentElement,body=D.body,lang='ar';
var reduce=false;   /* the demo animates like the live site does */
var IO='IntersectionObserver' in window;
var themeCbs=[];window.__mineTheme=function(){themeCbs.forEach(function(f){try{f()}catch(e){}})};
function stageCol(el,light){var v=getComputedStyle(el).getPropertyValue('--stage').trim();return v||(light?'#ffffff':'#000000');}
var DIG='\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669';
function num(s){return String(s).replace(/[0-9]/g,function(d){return DIG.charAt(+d);});}
function $(id){return D.getElementById(id);}
function $$(s,c){return [].slice.call((c||D).querySelectorAll(s));}
/* the next small step of a warm-up: a short gap, never mid-scroll */
var soonQuiet=function(f){setTimeout(function(){if(performance.now()-SCR<700){soonQuiet(f);return;}f();},40);};
/* idle slot that also waits for the page to stop scrolling: warm-up work never lands mid-scroll */
var ric=function(f){var go=function(){if(performance.now()-SCR<700){setTimeout(function(){ric(f);},400);return;}f();};if(window.requestIdleCallback)requestIdleCallback(go,{timeout:2500});else setTimeout(go,80);};
function whenNear(el,fn){if(!IO){fn();return;}var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){o.disconnect();fn();}},{rootMargin:'600px 0px'});o.observe(el);}
  var threeQ=null;
  function loadThree(ok,fail){
    if(window.THREE){ok();return;}
    if(threeQ){threeQ.push([ok,fail]);return;}
    threeQ=[[ok,fail]];
    var s=D.createElement('script');s.src='https://cdn.jsdelivr.net/npm/three@0.150.1/build/three.min.js';s.async=true;
    s.onload=function(){var q=threeQ;threeQ=[];q.forEach(function(f){f[0]();});};
    s.onerror=function(){var q=threeQ;threeQ=null;q.forEach(function(f){f[1]();});};
    D.head.appendChild(s);
  }
  function coldMacro(box,cv,hex0){
    var opts={antialias:false,alpha:false,depth:false,stencil:false,premultipliedAlpha:false,powerPreference:'high-performance'},gl=null,gl2=false;
    try{gl=cv.getContext('webgl2',opts);gl2=!!gl;}catch(e){}
    if(!gl){try{gl=cv.getContext('webgl',opts);}catch(e){}}
    if(!gl){box.classList.add('no-gl');return null;}
    var VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
    var FS=['precision highp float;varying vec2 v;',
      'uniform sampler2D tL,tD,tW;uniform vec3 col;uniform vec2 res;uniform vec2 dpx;uniform vec4 run[4];uniform float runS[4];uniform vec3 foc;uniform float sh;',
      'float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}',
      'void main(){',
      ' vec2 uv=v,px=gl_FragCoord.xy;float sx=abs(uv.x-.5)*2.;',
      ' float lod=foc.z*clamp(pow(max(abs(uv.y-foc.x)-.13,0.)*2.4,1.25)*foc.y+pow(sx,4.)*1.4,0.,4.6),s=exp2(lod);',
      ' vec4 W=texture2D(tW,uv,lod);vec4 d=texture2D(tD,uv,lod);',
      ' float h=d.r*W.r;vec2 e=dpx*s;float run1=0.;',
      ' vec2 g=vec2(texture2D(tD,uv+vec2(e.x,0.),lod).r-texture2D(tD,uv-vec2(e.x,0.),lod).r,texture2D(tD,uv+vec2(0.,e.y),lod).r-texture2D(tD,uv-vec2(0.,e.y),lod).r)*.5*W.r/s;',
      ' for(int i=0;i<4;i++){vec4 R=run[i];if(R.w>0.){vec2 dd=px-R.xy;vec2 ab=vec2(R.z,R.z*runS[i]*(dd.y>0.?1.55:1.));vec2 q=dd/ab;float qq=dot(q,q);',
      '  if(qq<1.){float sq=sqrt(1.-qq);float rh=sq*R.w;if(rh>h){h=rh;run1=1.;g=-q/max(sq,.15)*.8;}}}}',
      ' float inD=smoothstep(.10,.22,h);',
      ' vec2 sl=run1>0.?g:g*max(d.b*40.,2.5)*.6;',
      ' vec3 n=normalize(vec3(-sl,1.));',
      ' float ef=clamp(length(n.xy)*1.5,0.,1.),ee=clamp(length(sl)/3.,0.,1.);',
      ' float x=uv.x+sh;',
      ' float cyl=.9+.15*exp(-pow((x-.32)/.24,2.))-.30*pow(sx,2.3);',
      ' vec3 base=col*cyl;',
      ' vec2 ruv=uv-n.xy*vec2(1.,res.x/res.y)*.011*inD;',
      ' float t=texture2D(tL,ruv,lod).a;',
      ' float fog=d.g*W.r*W.g*(1.-inD);',
      ' vec2 bo=vec2(.0025,.0025*res.x/res.y)*max(1.,s*.5);',
      ' float tb=(texture2D(tL,ruv+vec2(bo.x,0.),lod).a+texture2D(tL,ruv-vec2(bo.x,0.),lod).a+texture2D(tL,ruv+vec2(0.,bo.y),lod).a+texture2D(tL,ruv-vec2(0.,bo.y),lod).a)*.25;',
      ' t=mix(t,tb,fog*.6);',
      ' vec3 o=mix(base,vec3(1.),t);',
      ' float gr=hash(floor(px/1.7))*max(0.,1.-lod*.5);',
      ' vec3 mist=mix(o,vec3(1.),.15+.06*gr)*1.02;',
      ' o=mix(o,mist,fog);',
      ' vec2 od=normalize(n.xy+1e-5);float tp=max(od.y*.85-od.x*.3,0.),bt=max(-od.y*.85+od.x*.3,0.);',
      ' vec3 dc=o*.97;',
      ' dc*=1.-smoothstep(.4,.95,ee)*(.22+.5*tp);',
      ' dc*=1.-smoothstep(.86,1.,ee)*.22;',
      ' float caus=smoothstep(.12,.55,ee)*(1.-smoothstep(.72,.97,ee))*bt;',
      ' dc+=(col*.75+vec3(.32))*caus*.6;',
      ' vec3 Ls=normalize(vec3(-.5,.82,.05)),Hh=normalize(Ls+vec3(0.,0.,1.));float sp=max(dot(n,Hh),0.);',
      ' dc+=pow(sp,300./(1.+lod*2.5))*1.8/(1.+lod*.7)+smoothstep(.955,.985,sp)*.32/(1.+lod*.5);',
      ' vec3 L=normalize(vec3(-.5,.62,.62));',
      ' o=mix(o,dc,inD);',
      ' float we=smoothstep(.12,.45,W.r)*(1.-smoothstep(.45,.85,W.r));',
      ' o+=we*.06;',
      ' o+=.07*exp(-pow((x-.27)/.045,2.))*(1.-.5*inD)+.05*exp(-pow((x-.27)/.012,2.))*(1.-W.r*W.g*.6)+.035*exp(-pow((x-.79)/.016,2.));',
      ' float micro=fog*smoothstep(.015,.06,d.r)*(1.-smoothstep(.08,.11,d.r));',
      ' o+=pow(max(dot(n,L),0.),10.)*micro*.30*max(0.,1.-lod*.4);',
      ' o+=(hash(px+.37)-.5)/255.;',
      ' gl_FragColor=vec4(o,1.);}'].join('\n');
    function sh_(type,src){var s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s;}
    var prog;
    try{prog=gl.createProgram();gl.attachShader(prog,sh_(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh_(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);
      if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(prog));}
    catch(err){if(window.console)console.warn('mine. cold',err);box.classList.add('no-gl');return null;}
    gl.useProgram(prog);
    var buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    var ap=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(ap);gl.vertexAttribPointer(ap,2,gl.FLOAT,false,0,0);
    var U={};['tL','tD','tW','col','res','dpx','run','runS','foc','sh'].forEach(function(k){U[k]=gl.getUniformLocation(prog,k);});
    function mk(unit){var t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl2?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t;}
    var TL=mk(0),TD=mk(1),TW=mk(2);gl.uniform1i(U.tL,0);gl.uniform1i(U.tD,1);gl.uniform1i(U.tW,2);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
    function up(t,unit,c){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);if(gl2)gl.generateMipmap(gl.TEXTURE_2D);}

    function hx(h){var n=parseInt(h.slice(1),16);return [(n>>16&255)/255,(n>>8&255)/255,(n&255)/255];}
    var from=hx(hex0),to=from,t0=0,DUR=reduce?0:900;
    function colNow(){var k=DUR?Math.min(1,(performance.now()-t0)/DUR):1;k=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;return [0,1,2].map(function(j){return from[j]+(to[j]-from[j])*k;});}

    var cL=D.createElement('canvas'),xL=cL.getContext('2d'),cD=D.createElement('canvas'),xD=cD.getContext('2d'),cW=D.createElement('canvas'),xW=cW.getContext('2d'),cM=D.createElement('canvas'),xM=cM.getContext('2d');
    var W=0,H=0,dpr=1,WS=4,kd=1,Z=1,word={x:0,y:0,w:0,fs:0},mask=null,MW=0,MH=0;
    var drops=[],grid={},GC=48,dDirty=false,lastFlush=0,wDirty=false,lastWipe=0,last=null,visible=false,raf=0,ready=false,touchedW=false;
    function rnd(a,b){return a+Math.random()*(b-a);}
    function drawLabel(){cL.width=cv.width;cL.height=cv.height;var x=xL,w=cL.width,h=cL.height;x.clearRect(0,0,w,h);
      var fs=Math.min(w*.37,h*.30),ar=lang==='ar',txt=ar?'\u0645\u0627\u064a\u0646.':'mine.';x.fillStyle='#fff';x.textAlign='center';x.textBaseline='alphabetic';
      x.font=(ar?'400 ':'500 ')+(ar?fs*.92:fs).toFixed(1)+'px '+(ar?"'Amiri mine',serif":"'Cormorant Garamond',Georgia,serif");if(ar)x.direction='rtl';
      if(!ar&&'letterSpacing' in x)x.letterSpacing=(-.035*fs).toFixed(2)+'px';
      var by=h*.47+fs*.26,mw;if(ar){var k=.795*fs*.92/ARL.h;mw=ARL.w*k;arLogo(x,w/2,by-195*k+ARL.h*k/2,mw);}else{x.fillText(txt,w/2,by);mw=x.measureText(txt).width;}
      word={x:W/2,y:(by-fs*.22)/dpr,w:mw/dpr,fs:fs/dpr};up(TL,0,cL);}
    /* the dry swath round the wordmark, like a thumb wiped it: a wobbly chain of discs, feathered */
    function drawMask(){MW=cD.width;MH=cD.height;cM.width=MW;cM.height=MH;var x=xM;x.fillStyle='#fff';x.fillRect(0,0,MW,MH);
      var n=9,cx0=word.x-word.w*.56,step=word.w*1.12/(n-1),R=word.fs*.46,off=MW*3;
      x.save();x.shadowColor='#000';x.shadowBlur=word.fs*.09*kd;x.shadowOffsetX=off;x.fillStyle='#000';
      for(var i=0;i<n;i++){var r=R*(1+.14*Math.sin(i*2.3+.7)+.06*Math.sin(i*5.1)),yy=word.y+word.fs*(.05*Math.sin(i*1.7)-.02*i/n);
        x.beginPath();x.ellipse((cx0+step*i)*kd-off,yy*kd,r*kd*(1.05+.1*Math.sin(i*3.3)),r*kd,.08*Math.sin(i*1.1),0,7);x.fill();}
      x.restore();mask=x.getImageData(0,0,MW,MH).data;}
    function mAt(px,py){var X=Math.round(px*kd),Y=Math.round(py*kd);if(X<0||Y<0||X>=MW||Y>=MH)return 1;return mask[(Y*MW+X)*4]/255;}
    function clear(px,py,r){for(var a=0;a<8;a++){if(mAt(px+Math.cos(a*.785)*r*1.15,py+Math.sin(a*.785)*r*1.15)<.96)return false;}return mAt(px,py)>.96;}
    function gkey(x,y){return Math.floor(x/GC)+','+Math.floor(y/GC);}
    function addDrop(d){var k=gkey(d.x,d.y);(grid[k]=grid[k]||[]).push(d);drops.push(d);return d;}
    var PR=[[0,1],[.45,.89],[.7,.71],[.85,.53],[.95,.31],[1,0]];
    function paintDrop(d){var x=xD,hh=d.h*255,gr;x.save();x.translate(d.x*kd,d.y*kd);x.scale(1,d.el);var r=d.r*kd,b=Math.min(255,Math.round(r*Math.sqrt(d.el)/40*255));gr=x.createRadialGradient(0,d.r>6?r*.2:0,0,0,0,r);
      PR.forEach(function(s){gr.addColorStop(s[0],'rgb('+Math.round(hh*s[1])+',0,'+b+')');});x.fillStyle=gr;x.beginPath();x.arc(0,0,r,0,7);x.fill();x.restore();}
    function drawDrops(){cD.width=Math.max(8,Math.round(cv.width*.5));cD.height=Math.max(8,Math.round(cv.height*.5));kd=cD.width/W;Z=Math.max(.85,Math.min(1.5,W/900))*1.25;
      drawMask();drops=[];grid={};
      var x=xD,w=cD.width,h=cD.height,A=W*H,i,r,gr,v;
      x.globalCompositeOperation='source-over';x.fillStyle='rgb(0,190,0)';x.fillRect(0,0,w,h);
      for(i=0;i<24;i++){r=rnd(.12,.36)*Math.max(w,h);var gx=rnd(0,w),gy=rnd(0,h);v=Math.round(rnd(150,245));
        gr=x.createRadialGradient(gx,gy,0,gx,gy,r);gr.addColorStop(0,'rgba(0,'+v+',0,.55)');gr.addColorStop(1,'rgba(0,'+v+',0,0)');x.fillStyle=gr;x.fillRect(0,0,w,h);}
      x.globalCompositeOperation='multiply';x.drawImage(cM,0,0);x.globalCompositeOperation='source-over';
      function list(n,r0,r1,h0,h1,el,low){var a=[],t=0;while(a.length<n&&t<n*8){t++;var dx=rnd(0,W),dy=rnd(0,H),rr=rnd(r0,r1)*Z;
          if(low&&Math.random()>.35+.85*dy/H)continue;if(!clear(dx,dy,rr))continue;a.push({x:dx,y:dy,r:rr,h:rnd(h0,h1),el:el?rnd(1.04,1.24):1});}return a;}
      var zz=Z*Z,sm=list(Math.round(A/620/zz*1.15),1.7,3.2,.6,.9,false),md=list(Math.round(A/5600/zz*1.2),4,8.5,.85,1,true,true),lg=list(Math.round(A/40000/zz*1.3)+4,10,19,.92,1,true,true);
      md.concat(lg).forEach(function(dd){gr=x.createRadialGradient(dd.x*kd,dd.y*kd,dd.r*kd*.9,dd.x*kd,dd.y*kd,dd.r*kd*1.7);gr.addColorStop(0,'rgba(0,70,0,.55)');gr.addColorStop(1,'rgba(0,70,0,0)');
        x.fillStyle=gr;x.beginPath();x.arc(dd.x*kd,dd.y*kd,dd.r*kd*1.7,0,7);x.fill();});
      x.globalCompositeOperation='lighten';
      var nm=Math.round(A/34);for(i=0;i<nm;i++){var mx=rnd(0,W),my=rnd(0,H);if(mAt(mx,my)<.9)continue;v=Math.round(rnd(8,26));x.fillStyle='rgb('+v+',0,0)';x.beginPath();x.arc(mx*kd,my*kd,rnd(.35,1.05)*kd,0,7);x.fill();}
      sm.concat(md,lg).forEach(function(d){addDrop(d);paintDrop(d);});
      /* beads left at the edge of the wiped swath */
      for(i=0,v=0;i<9000&&v<Math.round(word.w*.45);i++){var bx=rnd(word.x-word.w,word.x+word.w),byy=rnd(word.y-word.fs,word.y+word.fs),m0=mAt(bx,byy);
        if(m0<.4||m0>.9)continue;var br=(1.3+Math.pow(Math.random(),1.8)*5)*Z*.8;if(mAt(bx,byy+br)<.3)continue;var bd=addDrop({x:bx,y:byy,r:br,h:rnd(.75,1),el:rnd(1,1.15)});paintDrop(bd);v++;}
      x.globalCompositeOperation='source-over';up(TD,1,cD);}
    function resetWipe(){cW.width=Math.max(8,Math.round(W/WS));cW.height=Math.max(8,Math.round(H/WS));xW.globalCompositeOperation='source-over';xW.fillStyle='#fff';xW.fillRect(0,0,cW.width,cW.height);up(TW,2,cW);wDirty=false;}
    function size(){var r=box.getBoundingClientRect(),w=Math.round(r.width),h=Math.round(r.height);if(!w||!h)return false;
      if(w===W&&Math.abs(h-H)<2)return true;
      dpr=Math.min(window.devicePixelRatio||1,1.5);W=w;H=h;cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);gl.viewport(0,0,cv.width,cv.height);
      drawLabel();drawDrops();resetWipe();runs=[];
      gl.uniform2f(U.res,cv.width,cv.height);gl.uniform2f(U.dpx,1/cD.width,1/cD.height);
      gl.uniform3f(U.foc,1-word.y/H,gl2&&!reduce?4.2:0,gl2?1:0);return true;}

    /* a finger (or the mouse) wipes it; it mists over again slowly */
    function brush(){return Math.max(36,Math.min(W,H)*.11);}
    function wipeAt(px,py,b){var x=xW,s=1/WS;x.globalCompositeOperation='source-over';x.strokeStyle='#000';x.fillStyle='#000';x.lineCap='round';x.lineJoin='round';x.lineWidth=b*s;
      if(last){x.beginPath();x.moveTo(last[0]*s,last[1]*s);x.lineTo(px*s,py*s);x.stroke();}else{x.beginPath();x.arc(px*s,py*s,b*s/2,0,7);x.fill();}
      last=[px,py];wDirty=true;lastWipe=performance.now();touchedW=true;kick();}
    function loc(cx,cy){var r=cv.getBoundingClientRect();return [cx-r.left,cy-r.top];}
    box.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var p=loc(e.clientX,e.clientY);wipeAt(p[0],p[1],brush()*.75);},{passive:true});
    box.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')last=null;},{passive:true});
    box.addEventListener('touchstart',function(e){var t=e.touches[0];last=null;var p=loc(t.clientX,t.clientY);wipeAt(p[0],p[1],brush());},{passive:true});
    box.addEventListener('touchmove',function(e){var t=e.touches[0];var p=loc(t.clientX,t.clientY);wipeAt(p[0],p[1],brush());},{passive:true});
    box.addEventListener('touchend',function(){last=null;},{passive:true});

    /* drops that let go */
    var runs=[],nextRun=performance.now()+1600;
    function eraseDrop(d){var x=xD;x.save();x.globalCompositeOperation='source-over';x.fillStyle='#000';x.translate(d.x*kd,d.y*kd);x.scale(1,d.el);
      x.beginPath();x.arc(0,0,d.r*kd*1.12+.6,0,7);x.fill();x.restore();d.gone=true;dDirty=true;}
    function spawn(){var c=drops.filter(function(d){return !d.gone&&d.r>8*Z&&d.y<H*.6&&d.y>H*.05&&d.x>W*.06&&d.x<W*.94;});
      for(var t=0;t<12&&c.length;t++){var d=c[Math.floor(Math.random()*c.length)],stop=H+60,yy;
        for(yy=d.y+d.r;yy<H+40;yy+=4)if(mAt(d.x,yy)<.97){stop=yy-d.r*1.7-6;break;}
        if(Math.random()<.55)stop=Math.min(stop,d.y+rnd(.18,.5)*H);
        if(stop-d.y<H*.12)continue;
        eraseDrop(d);runs.push({x:d.x,y:d.y,r:d.r,v:0,el:d.el,stop:stop,creep:rnd(250,700),dist:0,nextBead:rnd(30,70),wig:rnd(0,6.28)});return;}}
    function eat(R,y0,y1){var gx=Math.floor(R.x/GC),gy0=Math.floor((y0-40)/GC),gy1=Math.floor((y1+40)/GC);
      for(var gx2=gx-1;gx2<=gx+1;gx2++)for(var gy=gy0;gy<=gy1;gy++){var L=grid[gx2+','+gy];if(!L)continue;
        for(var k=0;k<L.length;k++){var d=L[k];if(d.gone||d.y<y0-R.r||d.y>y1+R.r*1.2)continue;
          if(Math.abs(d.x-R.x)<R.r*.85+d.r){eraseDrop(d);R.r=Math.min(30*Z,Math.sqrt(R.r*R.r+d.r*d.r*.8));R.v+=.05;R.x+=(d.x-R.x)*.15;}}}}
    function bakeRun(R){var d=addDrop({x:R.x,y:R.y,r:R.r,h:1,el:Math.min(1.35,R.el+.12)});xD.globalCompositeOperation='lighten';paintDrop(d);xD.globalCompositeOperation='source-over';dDirty=true;}
    function stepRuns(t,dt){
      if(!reduce&&t>nextRun&&runs.length<2){spawn();nextRun=t+rnd(2600,6500);}
      var moved=false;
      runs.forEach(function(R){
        if(R.creep>0){R.creep-=dt;R.y+=dt*.004;moved=true;return;}
        var a=.0008*Math.min(1.6,R.r/(11*Z))-.0005;
        if(Math.random()<dt/700)R.v*=rnd(.15,.6);
        R.v=Math.max(0,Math.min(.5,R.v+a*dt-R.v*.0018*dt));
        if(R.v<.004&&R.dist>40){R.stop=Math.min(R.stop,R.y);}
        var ny=Math.min(R.stop,R.y+Math.max(R.v,.004)*dt),nx=R.x+Math.sin(R.y*.03+R.wig)*.04*(ny-R.y);
        eat(R,R.y,ny);
        var x=xW,s=1/WS;x.globalCompositeOperation='darken';x.strokeStyle='rgb(255,0,255)';x.lineCap='round';x.lineWidth=R.r*1.15*s;
        x.beginPath();x.moveTo(R.x*s,R.y*s);x.lineTo(nx*s,ny*s);x.stroke();x.globalCompositeOperation='source-over';wDirty=true;lastWipe=t;
        R.dist+=ny-R.y;R.nextBead-=ny-R.y;
        if(R.nextBead<=0){R.nextBead=rnd(25,80)*Z;var bd=addDrop({x:R.x+rnd(-.3,.3)*R.r,y:R.y-R.r*1.3,r:rnd(1.1,2.6)*Z,h:rnd(.75,.95),el:1});
          xD.globalCompositeOperation='lighten';paintDrop(bd);xD.globalCompositeOperation='source-over';dDirty=true;R.r=Math.max(4*Z,R.r-.18*Z);}
        R.x=nx;R.y=ny;moved=true;
        if(R.y>=R.stop-.01){R.done=true;if(R.y<H+R.r)bakeRun(R);}});
      runs=runs.filter(function(R){return !R.done;});
      return moved;}
    var runArr=new Float32Array(16),runS=new Float32Array(4),lastT=performance.now(),shift=0,lastGrow=0,growT=0;
    function kick(){if(!raf&&ready&&visible)raf=requestAnimationFrame(frame);}
    var scT=0;
    function frame(t){raf=0;if(performance.now()-SCR<180&&t-lastWipe>600){clearTimeout(scT);scT=setTimeout(kick,200);return;}var dt=Math.min(50,t-lastT);lastT=t;
      var busy=stepRuns(t,dt);
      var regrow=false;
      if(wDirty){var since=t-lastWipe;if(since>600&&t-lastGrow>250){lastGrow=t;xW.globalCompositeOperation='source-over';xW.globalAlpha=since>24000?1:.03;xW.fillStyle='#fff';xW.fillRect(0,0,cW.width,cW.height);xW.globalAlpha=1;
          if(since>24000)wDirty=false;up(TW,2,cW);}else if(since<=600)up(TW,2,cW);regrow=wDirty;}
      if(dDirty&&t-lastFlush>110){lastFlush=t;dDirty=false;up(TD,1,cD);}
      if(dDirty)busy=true;
      var c=colNow();gl.uniform3f(U.col,c[0],c[1],c[2]);gl.uniform1f(U.sh,shift);
      runArr.fill(0);for(var i=0;i<Math.min(4,runs.length);i++){var R=runs[i];runArr[i*4]=R.x*dpr;runArr[i*4+1]=(H-R.y)*dpr;runArr[i*4+2]=R.r*dpr;runArr[i*4+3]=1;
        runS[i]=1.08+Math.min(.5,R.v*1.2);}
      gl.uniform4fv(U.run,runArr);gl.uniform1fv(U.runS,runS);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
      if(busy||runs.length||t-t0<DUR+60||t-lastWipe<600)kick();else if(regrow){clearTimeout(growT);growT=setTimeout(kick,260);}}
    /* the next run needs a frame even when nothing moves */
    setInterval(function(){if(visible&&ready&&!reduce&&performance.now()>nextRun)kick();},500);
    if(IO)new IntersectionObserver(function(es){visible=es[0].isIntersecting;kick();},{threshold:0}).observe(box);else visible=true;
    addEventListener('scroll',function(){if(!visible)return;var r=box.getBoundingClientRect(),k=(r.top+r.height/2)/innerHeight-.5;var s2=Math.max(-.5,Math.min(.5,k))*.05;if(Math.abs(s2-shift)>.0006){shift=s2;clearTimeout(scT);scT=setTimeout(kick,200);}},{passive:true});   /* redraw once the scroll settles, not on every scroll frame */
    cv.addEventListener('webglcontextlost',function(e){e.preventDefault();ready=false;box.classList.remove('ready');box.classList.add('no-gl');});
    var fonts=D.fonts&&D.fonts.load?Promise.race([Promise.all(["500 100px 'Cormorant Garamond'","400 100px 'Amiri mine'"].map(function(f){return D.fonts.load(f).catch(function(){});})),new Promise(function(r){setTimeout(r,1800);})]):Promise.resolve();
    fonts.then(function(){if(!size())return;ready=true;box.classList.add('ready');kick();
      ric(function(){if(!visible&&ready)gl.drawArrays(gl.TRIANGLE_STRIP,0,4);});   /* warm-up: first draw off screen, so the driver finishes the shader before it scrolls in */
      if('ResizeObserver' in window){var rt=0;new ResizeObserver(function(){clearTimeout(rt);rt=setTimeout(function(){if(size())kick();},180);}).observe(box);}});
    return {colour:function(h){from=colNow();to=hx(h);t0=performance.now();kick();},touched:function(){return touchedW;}};
  }
  /* ---------- 3D: shared pieces, ported from the approved viewer (mine 3D.html) ---------- */
  var SMimg=null;function saudiMark(){if(!SMimg){SMimg=new Image();SMimg.src='assets/img/saudi-made.png';}return SMimg;}
  /*ARLOGO*/ /* the designer's Arabic logo and green SAUDI MADE mark, outlines from the print files (17 Nov): never typeset the logo */
  var ARL={w:375.106,h:250.988,d:'M4.46 190.47 C1.49 187.61 0 183.68 0 178.68 C0 174.11 1.49 170.5 4.46 167.74 C7.44 164.98 11.26 163.6 16.04 163.6 C20.82 163.6 24.86 164.87 27.62 167.53 C30.38 170.18 31.66 173.8 31.66 178.58 C31.66 183.36 30.28 187.5 27.62 190.37 C24.86 193.24 21.03 194.62 16.04 194.62 C11.05 194.62 7.44 193.24 4.46 190.37ZM347.29 133.41 C340.63 130.14 333.7 131.37 326.78 137.21 C334.62 145.1 344.68 150.54 356.96 153.26 C357.23 143.2 353.96 136.67 347.16 133.41ZM327.51 128.43 C333.89 117.17 341.22 111.54 349.4 111.54 C361.72 111.86 370.22 127.05 374.79 156.91 C375.11 158.92 374.79 160.41 373.94 161.58 L358.96 177.19 C357.68 179 355.98 179.64 353.75 179.11 C339.73 175.07 327.41 168.59 316.57 159.45 C307.97 183.25 297.77 195.25 285.76 195.25 C284.49 195.25 283.11 193.34 281.62 189.52 C278.75 183.36 278.65 181.44 281.3 178.9 C282.37 177.94 283.85 177.51 285.66 177.51 C294.05 177.3 302.02 170.4 309.67 160.41 C312.22 156.91 318.17 145.11 327.41 128.54ZM244.23 1.81 C244.97 0.53 245.61 0 246.14 0.21 C247.1 0.21 247.73 2.12 248.37 5.95 C251.66 34.21 253.79 58.32 254.96 78.29 C255.91 97.2 256.66 112.39 257.29 123.87 C257.93 135.34 258.36 143.09 258.57 147.03 C259.84 165.93 268.98 176.45 285.87 177.51 C290.76 177.83 292.67 179.64 291.61 183.68 C290.01 190.9 288.1 195.25 285.87 195.25 C262.93 195.25 250.18 185.27 248.48 164.02 C247.73 154.78 246.88 146.49 246.35 137.15 C245.93 127.8 245.29 118.34 244.87 108.89 C244.01 89.98 242.95 74.58 241.25 62.89 C239.55 51.2 237.43 37.82 234.67 22.84 C234.14 20.08 234.35 17.85 235.52 16.04ZM220.23 216.63 C220.5 216.19 221.12 216.01 222.11 216.19 C225.14 217.26 228 218.6 230.67 220.11 C233.35 221.63 235.94 223.5 238.35 225.65 C238.97 226.27 239.06 226.98 238.62 227.7 L227.64 245.1 C227.37 245.54 226.66 245.37 225.59 244.65 C225.14 244.21 223.8 243.31 221.66 241.97 C219.52 240.64 216.48 238.85 212.47 236.62 L203.72 250.19 C203.28 250.99 202.47 250.9 201.4 249.92 C200.78 249.47 199.17 248.4 196.59 246.71 C194 245.01 190.25 242.69 185.34 239.83 C184.72 239.39 184.63 238.94 185.07 238.5 L196.32 221.72 C196.59 221.27 197.21 221.09 198.19 221.27 C200.78 222.08 203.28 223.06 205.51 224.4 C207.83 225.74 209.97 227.16 211.93 228.86 L220.23 216.72ZM210.87 110.16 C210.87 107.83 211.83 106.66 213.63 106.66 C215.65 106.66 216.71 107.72 216.93 109.95 C218.41 123.23 216.4 131.51 212.25 138.74 C208.11 145.86 201.31 150.53 190.9 152.12 C183.99 153.4 179.21 152.76 174.43 150.74 C172.1 149.68 171.35 146.71 172.2 142.03 L174.22 126.63 C174.54 124.29 175.18 123.02 176.13 122.8 C177.09 122.59 178.04 123.33 179.11 125.03 C181.44 130.13 185.38 132.05 190.9 132.68 C196.32 133.22 201.1 131.73 205.13 128.33 C209.28 124.72 211.19 117.6 210.87 110.38ZM114.43 64.36 C114.69 63.92 115.31 63.74 116.26 63.92 C122.27 66.01 127.5 69.15 132.12 73.33 C132.73 73.94 132.81 74.55 132.38 75.16 L121.84 92.14 C121.4 92.93 120.62 92.84 119.57 91.88 C118.96 91.45 117.39 90.4 114.87 88.75 C112.34 87.09 108.68 84.83 103.89 82.04 C103.11 81.6 103.02 81.17 103.46 80.73ZM176.77 119.19 C184.95 129.92 188.56 145.75 187.39 166.68 C186.12 187.29 180.28 203.01 171.56 216.18 C168.38 220.86 164.55 225.11 159.99 229.04 C155.31 233.18 149.79 236.69 143.52 239.98 C130.77 247.1 117.17 250.28 100.6 250.07 C66.39 249.86 48.97 235.62 48.97 207.37 C48.97 200.78 50.78 190.9 55.03 177.62 C57.05 171.99 59.06 166.78 61.08 162.22 C63.1 157.54 65.12 153.29 67.14 149.47 C67.67 148.41 68.63 147.88 69.9 147.88 C70.86 147.88 71.49 148.3 72.13 149.26 C72.66 150 72.66 151.06 72.13 152.55 C68.09 161.26 65.01 168.59 62.89 174.54 C60.66 180.49 59.6 186.12 59.6 189.73 C59.28 216.4 74.04 229.99 104.11 230.52 C137.04 231.27 161.69 219.9 175.07 198.65 C175.6 197.91 176.03 196.74 176.45 195.15 C178.68 180.06 176.03 161.47 168.59 144.26 C167.53 142.46 167.42 140.44 168.27 138.21 L173.9 120.47 C174.86 118.24 175.81 117.92 176.88 119.41Z'},SMG={w:46.011,h:76.545,c:'#00703f',d:'M0.03 76.41 C0.05 76.33 0.45 74 0.92 71.22 L1.77 66.16 L3.12 66.16 L4.47 66.16 L5.43 68.71 C5.96 70.12 6.43 71.35 6.48 71.45 C6.58 71.66 6.44 71.98 7.82 68.3 L8.62 66.15 L9.97 66.17 L11.32 66.19 L12.15 71.12 C12.61 73.83 13 76.16 13.03 76.3 L13.08 76.54 L11.72 76.52 L10.36 76.5 L9.94 73.6 C9.7 72 9.5 70.68 9.48 70.67 C9.46 70.65 8.91 71.95 8.24 73.57 L7.04 76.5 L6.49 76.52 L5.93 76.54 L5.49 75.4 C5.24 74.77 4.72 73.44 4.34 72.45 C3.86 71.21 3.62 70.68 3.58 70.77 C3.56 70.84 3.36 72.06 3.15 73.47 C2.94 74.89 2.75 76.16 2.73 76.29 L2.69 76.54 L1.34 76.54 C0.1 76.54 0 76.53 0.03 76.41 M14.58 76.52 C14.58 76.51 15.46 74.18 16.54 71.35 L18.5 66.19 L20.02 66.19 L21.53 66.19 L23.39 71.08 C24.41 73.78 25.3 76.1 25.36 76.26 L25.48 76.54 L24.03 76.54 L22.59 76.54 L22.27 75.64 L21.95 74.74 L20.01 74.76 L18.07 74.78 L17.76 75.66 L17.45 76.54 L16.01 76.54 C15.22 76.54 14.58 76.53 14.58 76.52 M27.42 71.35 L27.42 66.15 L29.94 66.17 C32.46 66.19 32.46 66.19 33.01 66.39 C33.82 66.69 34.33 67.02 35 67.69 C35.65 68.33 36.01 68.92 36.32 69.85 C36.46 70.29 36.49 70.53 36.49 71.35 C36.49 72.17 36.46 72.4 36.32 72.84 C36.02 73.73 35.64 74.36 35.03 74.97 C34.42 75.59 33.7 76.06 32.94 76.33 C32.48 76.49 32.35 76.5 29.94 76.52 L27.42 76.55ZM38.99 71.35 L38.99 66.16 L41.98 66.16 L44.97 66.16 L44.97 67.28 L44.97 68.4 L43.36 68.4 L41.76 68.4 L41.76 69.29 L41.76 70.19 L43.29 70.19 L44.82 70.19 L44.82 71.31 L44.82 72.43 L43.29 72.43 L41.76 72.43 L41.76 73.33 L41.76 74.22 L43.36 74.22 L44.97 74.22 L44.97 75.38 L44.97 76.54 L41.98 76.54 L38.99 76.54ZM32.13 73.95 C32.79 73.64 33.12 73.33 33.41 72.74 C33.64 72.27 33.65 72.21 33.65 71.39 C33.65 70.61 33.63 70.48 33.45 70.1 C33.18 69.51 32.92 69.19 32.51 68.93 C32.02 68.62 31.45 68.47 30.73 68.47 L30.11 68.47 L30.11 71.36 L30.11 74.24 L30.87 74.21 C31.54 74.18 31.7 74.15 32.13 73.95 M20.8 71.48 C20.57 70.83 20.32 70.1 20.23 69.85 C20.15 69.61 20.06 69.38 20.03 69.34 C20 69.31 19.73 70 19.43 70.88 C19.13 71.75 18.87 72.51 18.85 72.56 C18.82 72.63 19.09 72.65 20.02 72.65 L21.21 72.65ZM2.48 63.28 C2.21 63.23 1.77 63.1 1.5 63.01 C1.01 62.83 0.01 62.3 0.01 62.23 C0.01 62.2 0.27 61.7 0.58 61.11 L1.15 60.03 L1.42 60.24 C2.62 61.18 4.13 61.36 4.65 60.62 C4.94 60.22 4.82 59.6 4.4 59.33 C4.3 59.27 3.68 59.02 3.01 58.77 C1.79 58.32 1.43 58.12 1.04 57.69 C0.51 57.1 0.3 56.24 0.45 55.28 C0.67 53.87 1.54 52.88 2.89 52.53 C3.52 52.37 4.69 52.38 5.45 52.57 C6.17 52.74 7.18 53.14 7.18 53.26 C7.18 53.3 6.97 53.78 6.7 54.34 L6.22 55.34 L5.9 55.14 C5.4 54.83 5.13 54.73 4.66 54.69 C3.88 54.6 3.3 55 3.3 55.61 C3.3 56.02 3.61 56.23 4.81 56.65 C5.85 57.01 6.39 57.3 6.85 57.73 C7.37 58.22 7.63 58.81 7.68 59.58 C7.84 61.88 6.22 63.41 3.64 63.39 C3.27 63.38 2.75 63.34 2.48 63.28 M23.57 63.35 C22.09 63.11 21.1 62.45 20.59 61.36 C20.14 60.43 20.1 59.94 20.1 56.06 L20.1 52.64 L21.43 52.66 L22.75 52.68 L22.79 56.19 C22.83 59.67 22.83 59.7 23 60.05 C23.32 60.69 23.83 61 24.59 61 C25.14 61.01 25.66 60.81 25.93 60.51 C26.42 59.95 26.41 60.05 26.45 56.19 L26.48 52.68 L27.83 52.68 L29.17 52.68 L29.17 56.15 C29.17 60.05 29.13 60.41 28.65 61.42 C28.23 62.29 27.43 62.91 26.32 63.21 C25.89 63.33 24.04 63.42 23.57 63.35 M8.49 62.81 C8.58 62.56 12.18 53.07 12.3 52.77 C12.35 52.65 12.49 52.64 13.82 52.64 L15.29 52.64 L16.68 56.32 C17.45 58.34 18.35 60.69 18.68 61.55 L19.27 63.09 L17.83 63.09 L16.39 63.09 L16.07 62.2 L15.76 61.3 L13.81 61.32 L11.86 61.34 L11.57 62.22 L11.28 63.09 L9.83 63.09 L8.38 63.09ZM31.38 57.87 L31.38 52.64 L33.45 52.64 C34.59 52.64 35.75 52.68 36.03 52.72 C37.19 52.89 38.19 53.4 39.04 54.25 C39.44 54.66 39.65 54.95 39.91 55.49 C40.34 56.37 40.5 57.03 40.5 57.94 C40.49 58.81 40.3 59.6 39.91 60.35 C39.54 61.08 38.49 62.12 37.75 62.52 C36.76 63.04 36.37 63.09 33.72 63.09 L31.38 63.09ZM42.28 57.87 L42.28 52.64 L43.62 52.64 L44.97 52.64 L44.97 57.87 L44.97 63.09 L43.62 63.09 L42.28 63.09ZM35.76 60.67 C36.59 60.42 37.24 59.77 37.5 58.93 C37.89 57.66 37.47 56.22 36.51 55.57 C35.98 55.21 35.58 55.09 34.79 55.05 L34.06 55.01 L34.06 57.94 L34.06 60.88 L34.73 60.83 C35.1 60.8 35.56 60.73 35.76 60.67 M14.54 57.85 C14.28 57.1 14.02 56.37 13.97 56.23 C13.92 56.08 13.86 55.94 13.83 55.91 C13.81 55.88 13.54 56.56 13.24 57.43 C12.94 58.3 12.68 59.05 12.66 59.11 C12.62 59.2 12.83 59.21 13.82 59.21 L15.02 59.21ZM0.01 23.04 L0.01 0 L23.01 0 L46.01 0 L46.01 23.04 L46.01 46.07 L23.01 46.07 L0.01 46.07ZM25.87 29.71 L25.89 20 L27.17 21.48 C29.94 24.69 31.08 26.13 32.97 28.84 C33.45 29.54 34.13 30.54 34.48 31.08 C34.83 31.62 35.12 32.07 35.14 32.09 C35.18 32.13 36.14 30.57 37.2 28.77 L38.03 27.34 L37.38 26.32 C35.51 23.39 34.07 21.47 31.2 18.12 C30.47 17.26 29.89 16.55 29.91 16.52 C29.97 16.47 31.53 16.78 32.76 17.1 C34.45 17.54 36.18 18.16 37.92 18.97 C38.26 19.13 38.54 19.22 38.54 19.17 C38.54 19.01 38.01 17.27 37.64 16.2 L37.26 15.11 L36.61 14.73 C35.27 13.94 33.81 13.28 32.27 12.76 C31.39 12.46 29.5 11.95 29.27 11.95 C29.2 11.95 29.14 11.92 29.14 11.88 C29.14 11.8 30.41 10.84 31.04 10.46 C31.79 10 32.4 9.77 32.97 9.72 L33.48 9.69 L32.86 9.28 C32.1 8.78 30.82 8.13 30.17 7.91 C29.78 7.78 29.58 7.76 29.02 7.79 C28.3 7.82 27.7 8.01 26.18 8.69 C25.68 8.91 25.43 8.99 25.39 8.93 C25.37 8.89 25.33 8.55 25.3 8.18 C25.25 7.47 25.14 6.97 25.01 6.81 C24.95 6.74 24.47 6.72 23.04 6.72 L21.14 6.72 L21.04 6.97 C20.98 7.11 20.89 7.58 20.84 8.03 C20.79 8.48 20.73 8.89 20.7 8.94 C20.67 9 20.45 8.93 19.94 8.7 C18.52 8.06 17.8 7.83 17.11 7.78 C16.64 7.76 16.36 7.78 16.03 7.88 C15.4 8.06 14.22 8.65 13.34 9.22 L12.6 9.7 L12.98 9.71 C13.56 9.71 14.51 10.08 15.32 10.62 C15.85 10.98 16.96 11.82 16.96 11.87 C16.96 11.89 16.57 12.01 16.09 12.12 C14.81 12.43 12.81 13.1 11.74 13.57 C10.91 13.93 9.3 14.78 8.96 15.03 C8.9 15.09 8.69 15.55 8.5 16.08 C8.14 17.05 7.56 18.98 7.56 19.16 C7.56 19.24 7.71 19.19 8.06 19.01 C9.44 18.32 11.09 17.72 13.01 17.22 C14.26 16.89 16.07 16.49 16.16 16.52 C16.19 16.53 15.76 17.06 15.2 17.7 C12.12 21.2 10.08 23.89 8.24 26.89 L7.94 27.39 L9.36 29.77 C10.14 31.07 10.79 32.15 10.79 32.16 C10.81 32.17 11.07 31.77 11.39 31.27 C12.14 30.09 13.4 28.27 14.46 26.84 C15.43 25.53 16.5 24.22 18.57 21.81 L20.06 20.06 L20.08 29.74 L20.1 39.42 L22.98 39.42 L25.85 39.42Z'},ARP=null,SMP=null;
  function arLogo(x,cx,cy,w){if(!ARP)ARP=new Path2D(ARL.d);var k=w/ARL.w;x.save();x.translate(cx-ARL.w*k/2,cy-ARL.h*k/2);x.scale(k,k);x.fill(ARP);x.restore();}
  function smGreen(x,x0,y0,w){if(!SMP)SMP=new Path2D(SMG.d);var k=w/SMG.w;x.save();x.fillStyle=SMG.c;x.translate(x0,y0);x.scale(k,k);x.fill(SMP);x.restore();}

  /* the label: 195 x 39 mm at 10*S px/mm, drawn exactly like the viewer's drawSticker */
  function makeSticker(S){
    var TW=1950*S,TH=390*S,tex=D.createElement('canvas');tex.width=TW;tex.height=TH;var g=tex.getContext('2d');
    var BLACK='#0b0b0b',WHITE='#ffffff',SM=saudiMark();
    var QR=['1111111001110010001111111','1000001011010100001000001','1011101001000001001011101','1011101000100100001011101','1011101011101100101011101','1000001001001011001000001','1111111010101010101111111','0000000001010001000000000','1010101001101000100010010','0110000110100101011000001','1101001010011010000110111','1010000011110111000010010','1000011010000010111001011','0110000110010010111001001','1001001010100100010100111','0101010111110000011010010','1011011010101000111111000','0000000011011100100011011','1111111000111011101011011','1000001000001110100011001','1011101011010010111111010','1011101001110011100111110','1011101011000101000010001','1000001001010001100011010','1111111010101000111100011'];
    var ROWS=[['h','Cations','\u0643\u0627\u062a\u064a\u0648\u0646\u0627\u062a'],['s','Sodium (Na)','1','\u0635\u0648\u062f\u064a\u0648\u0645'],['d','Potassium','<10','\u0628\u0648\u062a\u0627\u0633\u064a\u0648\u0645'],['d','Calcium','28','\u0643\u0627\u0644\u0633\u064a\u0648\u0645'],['d','Magnesium','0.8','\u0645\u063a\u0646\u064a\u0633\u064a\u0648\u0645'],['d','Iron','<0.04','\u062d\u062f\u064a\u062f'],['h','Anions','\u0623\u0646\u064a\u0648\u0646\u0627\u062a'],['d','Bicarbonates','10','\u0628\u064a\u0643\u0631\u0628\u0648\u0646\u0627\u062a'],['d','Carbonates','<1','\u0643\u0631\u0628\u0648\u0646\u0627\u062a'],['d','Sulfates','2.5','\u0643\u0628\u0631\u064a\u062a\u0627\u062a'],['d','Chlorides','54','\u0643\u0644\u0648\u0631\u064a\u062f\u0627\u062a'],['d','Fluorides','0.9','\u0641\u0644\u0648\u0631\u064a\u062f\u0627\u062a'],['s','Nitrates (NO\u2083)','<2','\u0646\u062a\u0631\u0627\u062a'],['d','T.D.S.','120','\u0627\u0644\u0623\u0645\u0644\u0627\u062d \u0627\u0644\u0630\u0627\u0626\u0628\u0629 \u0627\u0644\u0643\u0644\u064a\u0629'],['d','pH','7.2','\u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0647\u064a\u062f\u0631\u0648\u062c\u064a\u0646\u064a'],['d','Bromates (PPB)','<5','\u0628\u0631\u0648\u0645\u0627\u062a (\u062c\u0632\u0621 \u0641\u064a \u0627\u0644\u0628\u0644\u064a\u0648\u0646)'],['d','Total Hardness','76','\u0627\u0644\u0639\u0633\u0631 \u0627\u0644\u0643\u0644\u064a'],['d','Fluoride Added','','\u0645\u0636\u0627\u0641 \u0625\u0644\u064a\u0647\u0627 \u0641\u0644\u0648\u0631\u0627\u064a\u062f'],['d','Sterilized by Ozone','','\u0645\u0639\u0627\u0644\u062c\u0629 \u0628\u0627\u0644\u0623\u0648\u0632\u0648\u0646']];
    function font(w,px,fam){g.font=w+' '+(px*S)+'px '+fam;}
    function wrapRTL(text,cx,y,maxW,lh){var words=text.split(' '),line='',lines=[];
      words.forEach(function(w){var t=line?line+' '+w:w;if(g.measureText(t).width>maxW*S&&line){lines.push(line);line=w;}else line=t;});
      if(line)lines.push(line);lines.forEach(function(l,i){g.fillText(l,cx*S,(y+i*lh)*S);});return y+lines.length*lh;}
    function sticker(fill,word){
      g.setTransform(1,0,0,1,0,0);g.direction='ltr';g.clearRect(0,0,TW,TH);var INK=WHITE;
      g.fillStyle=fill;g.beginPath();g.arc(620*S,195*S,160*S,0,Math.PI*2);g.fill();g.beginPath();g.arc(1400*S,195*S,160*S,0,Math.PI*2);g.fill();
      g.fillStyle=BLACK;g.direction='rtl';g.textAlign='center';g.textBaseline='top';
      font(700,20,"'Amiri mine',serif");g.fillText('\u0645\u064a\u0627\u0647 \u0634\u0631\u0628 \u0645\u0639\u0628\u0623\u0629',334*S,42*S);
      font(400,14,"'Amiri mine',serif");var y=68;
      ['\u0645\u0635\u062f\u0631\u0647\u0627 \u0622\u0628\u0627\u0631 \u062c\u0648\u0641\u064a\u0629.','\u0623\u064f\u0646\u062a\u062c\u062a \u0644\u0635\u0627\u0644\u062d \u0634\u0631\u0643\u0629 \u062f\u064a\u062c\u064a\u062a\u0627\u0644 \u0623\u0648\u0628\u0648\u0631\u062a\u0648\u0646\u064a\u062a\u064a\u0632\u060c \u0648\u0623\u064f\u0646\u062a\u062c\u062a \u0648\u0639\u064f\u0628\u0626\u062a \u0641\u064a \u0645\u0635\u0646\u0639 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0623\u0648\u0644 \u0644\u0644\u0645\u064a\u0627\u0647\u060c \u0627\u0644\u062e\u0631\u062c\u060c \u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0639\u0631\u0628\u064a\u0629 \u0627\u0644\u0633\u0639\u0648\u062f\u064a\u0629','\u062a\u064f\u062d\u0641\u0638 \u0641\u064a \u0645\u0643\u0627\u0646 \u0646\u0638\u064a\u0641 \u0648\u0628\u0627\u0631\u062f \u0648\u062e\u0627\u0644\u064d \u0645\u0646 \u0627\u0644\u0631\u0648\u0627\u0626\u062d \u0648\u0628\u0639\u064a\u062f\u064b\u0627 \u0639\u0646 \u0623\u0634\u0639\u0629 \u0627\u0644\u0634\u0645\u0633','\u0635\u0627\u0644\u062d\u0629 \u0644\u0645\u062f\u0629 \u0639\u0627\u0645 \u0645\u0646 \u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0625\u0646\u062a\u0627\u062c'].forEach(function(t){y=wrapRTL(t,334,y,196,17.5)+6;});
      font(600,14,"'Amiri mine',serif");wrapRTL('\u062a\u0631\u062e\u064a\u0635 \u0635\u0646\u0627\u0639\u064a \u0631\u0642\u0645 \u0661\u0664\u0663\u0668\u0661\u0660\u0660\u0661\u0668\u0665\u0669\u0663\u0663',334,y,196,17.5);
      g.direction='ltr';g.fillStyle=WHITE;g.fillRect(100*S,42*S,102*S,113*2.64*S);g.fillStyle=BLACK;
      (function(){var num='6287012440343',Lc=['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011'],
        Rc=Lc.map(function(c){return c.replace(/./g,function(b){return b==='0'?'1':'0';});}),Gc=Rc.map(function(c){return c.split('').reverse().join('');}),
        par=['LLLLLL','LLGLGG','LLGGLG','LLGGGL','LGLLGG','LGGLLG','LGGGLL','LGLGLG','LGLGGL','LGGLGL'][+num[0]],bits='101',i;
        for(i=1;i<7;i++)bits+=(par[i-1]==='L'?Lc:Gc)[+num[i]];bits+='01010';for(i=7;i<13;i++)bits+=Rc[+num[i]];bits+='101';
        var m=2.64,i0=0;while(i0<bits.length){if(bits[i0]==='1'){var j0=i0;while(j0<bits.length&&bits[j0]==='1')j0++;var yb=42+113*m-11*m-j0*m;g.fillRect(104*S,yb*S,76*S,(j0-i0)*m*S);i0=j0;}else i0++;}})();
      g.save();g.translate(190.5*S,(42+113*2.64/2)*S);g.rotate(-Math.PI/2);font(500,16,'Inter,sans-serif');g.textAlign='center';g.textBaseline='middle';g.fillText('6 287012 440343',0,0);g.restore();
      if(SM.complete&&SM.naturalWidth)g.drawImage(SM,308*S,250*S,52*S,52*SM.naturalHeight/SM.naturalWidth*S);
      g.fillStyle=WHITE;g.textAlign='center';g.textBaseline='middle';
      font(500,104,"'Cormorant Garamond',Georgia,serif");g.fillText('mine.',620*S,195*S);
      arLogo(g,1400.7*S,194.15*S,136.4*S);
      g.fillStyle=INK;g.textBaseline='top';
      font(600,15,'Inter,sans-serif');g.fillText('Bottled Drinking Water',1010*S,40*S);
      font(500,10,'Inter,sans-serif');g.fillText('Chemical Composition in PPM',1010*S,59*S);
      g.direction='rtl';font(600,13,"'Amiri mine',serif");g.fillText('\u0645\u0639\u062f\u0644 \u0627\u0644\u062a\u0631\u0643\u064a\u0628\u0627\u062a \u0641\u064a \u062c\u0632\u0621 \u0641\u064a \u0627\u0644\u0645\u0644\u064a\u0648\u0646',1010*S,72*S);g.direction='ltr';
      var ry=90,L=860,R=1160,C=1010;
      ROWS.forEach(function(r){g.textBaseline='middle';
        if(r[0]==='h'){font(500,9,'Inter,sans-serif');g.textAlign='left';g.fillStyle=INK;g.fillText(r[1],L*S,(ry+6)*S);
          g.direction='rtl';g.textAlign='right';font(600,9.5,"'Amiri mine',serif");g.fillText(r[2],R*S,(ry+6)*S);g.direction='ltr';
          g.fillRect(856*S,(ry+13)*S,308*S,1*S);ry+=14;return;}
        if(r[0]==='s'){g.fillStyle=fill;g.fillRect(856*S,ry*S,308*S,12*S);g.fillStyle=WHITE;}else g.fillStyle=INK;
        font(r[0]==='s'?600:400,9,'Inter,sans-serif');g.textAlign='left';g.fillText(r[1],L*S,(ry+6)*S);
        g.textAlign='center';g.fillText(r[2],C*S,(ry+6)*S);
        g.direction='rtl';g.textAlign='right';font(r[0]==='s'?600:400,9.5,"'Amiri mine',serif");g.fillText(r[3],R*S,(ry+6)*S);g.direction='ltr';ry+=12;});
      g.fillStyle=INK;g.fillRect(856*S,(ry+2)*S,308*S,1*S);
      g.textBaseline='top';g.textAlign='left';font(600,12,'Inter,sans-serif');g.fillText('330 ml',L*S,(ry+5)*S);
      g.direction='rtl';g.textAlign='right';font(600,15,"'Amiri mine',serif");g.fillText('\u0663\u0663\u0660 \u0645\u0644',R*S,(ry+4)*S);g.direction='ltr';
      var n=QR.length,qs=96/(n+6),qx=1672,qy=175;
      g.direction='rtl';g.textAlign='center';var t1='\u0645\u0648\u064a\u062a\u0643 '+word,t2='\u0644\u0627 \u062a\u0636\u064a\u0639\u0647\u0627!',fs=31;
      var fit=function(){font(500,fs,"'Amiri mine',serif");return Math.max(g.measureText(t1).width,g.measureText(t2).width)/S;};
      while(fit()>150&&fs>18)fs-=1;var tw=fit(),bw=Math.max(96,tw+24);g.textBaseline='middle';
      var a1=g.measureText(t1),a2=g.measureText(t2),iT=99-a1.actualBoundingBoxAscent/S,iB=131+a2.actualBoundingBoxDescent/S,dy=109-(iT+iB)/2;
      g.fillStyle=fill;g.fillRect((1720-bw/2)*S,66*S,bw*S,86*S);g.fillStyle=WHITE;g.fillText(t1,1720*S,(99+dy)*S);g.fillText(t2,1720*S,(131+dy)*S);g.direction='ltr';
      var qh=parseInt(fill.slice(1),16),ql=function(v){v/=255;return v<=0.04045?v/12.92:Math.pow((v+0.055)/1.055,2.4);},
        qL=0.2126*ql(qh>>16)+0.7152*ql(qh>>8&255)+0.0722*ql(qh&255);
      g.fillStyle=fill;g.fillRect(qx*S,qy*S,96*S,96*S);g.fillStyle=qL<0.1?WHITE:BLACK;
      QR.forEach(function(row,yy){for(var xx=0;xx<n;xx++)if(row[xx]==='1')g.fillRect((qx+(xx+3)*qs)*S,(qy+(yy+3)*qs)*S,qs*S+1,qs*S+1);});
      g.fillStyle=INK;g.textAlign='center';g.textBaseline='top';font(500,30,"'Cormorant Garamond',Georgia,serif");g.fillText('mine.sa',1720*S,281*S);
    }
    return {canvas:tex,draw:sticker,mark:SM};
  }
  /* studio light baked into reflections */
    function studioEnv(T,renderer){var sc=new T.Scene(),geo=new T.BoxGeometry();geo.deleteAttribute('uv');
      var roomMat=new T.MeshStandardMaterial({side:T.BackSide}),boxMat=new T.MeshStandardMaterial();
      var pl=new T.PointLight(0xffffff,5,28,2);pl.position.set(0.418,16.199,0.3);sc.add(pl);
      var room=new T.Mesh(geo,roomMat);room.position.set(-0.757,13.219,0.717);room.scale.set(31.713,28.305,28.591);sc.add(room);
      [[-10.906,2.009,1.846,-0.195,2.328,7.905,4.651],[-5.607,-0.754,-0.758,0.994,1.970,1.534,3.955],[6.167,0.857,7.803,0.561,3.927,6.285,3.687],[-2.017,0.018,6.124,0.333,2.002,4.566,2.064],[2.291,-0.756,-2.621,-0.286,1.546,1.552,1.496],[-2.193,-0.369,-5.547,0.516,3.875,3.487,2.986]].forEach(function(b){var m=new T.Mesh(geo,boxMat);m.position.set(b[0],b[1],b[2]);m.rotation.y=b[3];m.scale.set(b[4],b[5],b[6]);sc.add(m);});
      var Lt=function(i,p,s){var mat=new T.MeshBasicMaterial();mat.color.setScalar(i);var m=new T.Mesh(geo,mat);m.position.set(p[0],p[1],p[2]);m.scale.set(s[0],s[1],s[2]);sc.add(m);};
      Lt(22,[-16.116,14.37,8.208],[0.1,2.428,2.739]);Lt(22,[-16.109,18.021,-8.207],[0.1,2.425,2.751]);Lt(9,[14.904,12.198,-1.832],[0.15,4.265,6.331]);Lt(18,[-0.462,8.89,14.52],[4.38,5.441,0.088]);Lt(10,[3.235,11.486,-12.541],[2.5,2.0,0.1]);Lt(40,[0,20,0],[1,0.1,1]);
      var pm=new T.PMREMGenerator(renderer);return pm.fromScene(sc,0.04).texture;}
  /* 330 ml bottle (cm): traced profile + moulding */
    var cfg330={labelY:3.65,waterTop:15.05,
      /* profile re-traced from the approved renders (b-*.jpg / b330-*.jpg, scaled by the 32 mm logo disc): round shoulder, cap top at 17.5 cm, label centre 3.65 cm above the base */
      P:[[0,0.4],[0.9,0.3],[1.7,0.04],[2.45,0.03],[2.66,0.15],[2.76,0.35],[2.83,0.6],[2.87,0.9],[2.9,1.25],[2.9,8.9],[2.89,9.4],[2.87,9.9],[2.84,10.4],[2.8,10.9],[2.755,11.4],[2.695,11.9],[2.625,12.4],[2.55,12.9],[2.465,13.4],[2.365,13.9],[2.25,14.4],[2.115,14.9],[2.01,15.2],[1.93,15.4],[1.82,15.56],[1.7,15.7],[1.6,15.82],[1.545,15.92],[1.53,16.0],[1.53,16.09],[1.66,16.12],[1.66,16.24],[1.55,16.28],[1.53,16.35]],
      C:[[0,17.49],[1.42,17.49],[1.56,17.46],[1.62,17.4],[1.64,17.29],[1.64,16.39],[1.6,16.32],[1.5,16.32]],ridge:[16.44,17.25],rings:[2.08,2.36],
      /* the three swirl grooves run down to the right, as in the renders, from 7 to 12.4 cm */
      mod:function(y,th){var k=1;{var d330=(y-6.98)/0.13;k*=1-0.03*Math.exp(-d330*d330);if(y>7.0&&y<12.4){var t330=Math.min(1,2.4*Math.sin(Math.PI*(y-7.0)/5.4)),p330=(2*Math.PI*y/1.45+3*th)/(2*Math.PI),f330=p330-Math.floor(p330),s330=f330<0.05?f330/0.05:Math.max(0,1-(f330-0.05)/0.22);k*=1-0.032*t330*s330;}}return k;}};
    function dense(P,step){var out=[];for(var i=0;i<P.length-1;i++){var a=P[i],b=P[i+1],d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(d/step));
      for(var j=0;j<n;j++){var t=j/n;out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);}}out.push(P[P.length-1]);return out;}
    function latheShape(T,points,seg,inset,step){var cfg=cfg330;var geo=new T.LatheGeometry(dense(points,step||0.03).map(function(p){return new T.Vector2(Math.max(0,p[0]-(inset||0)),p[1]);}),seg);
      var pos=geo.attributes.position,v=new T.Vector3();
      for(var i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i);var y=v.y,th=Math.atan2(v.x,v.z),k=cfg.mod(y,th);
        cfg.rings.forEach(function(r){var d=(y-r)/0.07;k*=1-0.022*Math.exp(-d*d);});
        if(y<0.95)k*=1-0.08*(1-y/0.95)*Math.pow(0.5+0.5*Math.cos(5*th),2);
        v.x*=k;v.z*=k;pos.setXYZ(i,v.x,v.y,v.z);}
      geo.computeVertexNormals();return geo;}
    function labelMaterial(T,texture){return new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:true,   /* the print sits on the outside: it hides the plastic's sheen behind it, so the logo disc shows its true brand colour */
      uniforms:{map:{value:texture},rep:{value:1820/1950}},
      vertexShader:'varying vec2 vUv;varying vec3 vN;varying vec3 vV;void main(){vUv=uv;vec4 mv=modelViewMatrix*vec4(position,1.0);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
      fragmentShader:'uniform sampler2D map;uniform float rep;varying vec2 vUv;varying vec3 vN;varying vec3 vV;void main(){float f=clamp(abs(dot(normalize(vN),normalize(vV))),0.0,1.0);float shade=0.66+0.34*smoothstep(0.0,0.8,f);vec4 t=texture2D(map,vec2(vUv.x*rep,vUv.y));if(t.a<0.02)discard;vec3 c=gl_FrontFacing?t.rgb:t.rgb*0.35;gl_FragColor=vec4(c*shade,t.a);}'});}
    function rimMaterial(T){return new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{tint:{value:new T.Color(1,1,1)},strength:{value:0.18}},
      vertexShader:'varying vec3 vN;varying vec3 vV;void main(){vec4 mv=modelViewMatrix*vec4(position,1.0);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
      fragmentShader:'uniform vec3 tint;uniform float strength;varying vec3 vN;varying vec3 vV;void main(){float f=1.0-abs(dot(normalize(vN),normalize(vV)));gl_FragColor=vec4(tint,strength*pow(f,3.5));}'});}
    function bottleMats(T){
    var waterMat=new T.MeshPhysicalMaterial({color:0xffffff,metalness:0,roughness:0.04,transmission:1,ior:1.333,thickness:1.6,attenuationColor:new T.Color(0xd9eaf0),attenuationDistance:40,specularIntensity:0.35,envMapIntensity:0.4});
    var shellMat=new T.MeshPhysicalMaterial({color:0x000000,metalness:0,roughness:0.22,clearcoat:0.55,clearcoatRoughness:0.18,specularIntensity:0.6,envMapIntensity:0.55,transparent:true,blending:T.AdditiveBlending,depthWrite:false});
    var capMat=new T.MeshPhysicalMaterial({color:0xf3f3f1,roughness:0.42,clearcoat:0.25,clearcoatRoughness:0.5,envMapIntensity:0.9});
    var glossMat=new T.MeshPhysicalMaterial({color:0x000000,roughness:0.3,clearcoat:0.6,clearcoatRoughness:0.2,envMapIntensity:0.14,transparent:true,blending:T.AdditiveBlending,depthWrite:false});
      return {water:waterMat,shell:shellMat,cap:capMat,gloss:glossMat};}
  /* cold: condensation on the bottle, never on the two logo discs. Built from real photos of cold PET bottles:
     a dense field of round beads that never overlap (touching drops merge), from tiny to a few big heavy ones lower down,
     a fine frost between them, old run trails. Each drop is a lens: the middle shows what is behind it (flipped, no frost),
     the edges bend the view down/up into the studio (floor at the top of a drop, light at the bottom), plus a Fresnel
     reflection of the studio, a sharp highlight and a thin dark ring where light is trapped.
     Map 2048x1024 in (angle, height): R = drop profile 0..1, G = frost, B = drop radius (so every drop has the same
     contact angle whatever its size). Two passes: the scene, a copy of it, then a shell just outside the plastic.
     Now and then a drop lets go: it sticks and slips, swallows whole the drops it touches, leaves a clear trail
     and usually stops part-way (always above a logo). */
  function wetBottle(T,renderer,scene,camera,bottle,cfg){
    var TAU=Math.PI*2,R0=2.9,Y0=0.95,Y1=15.45,TW=2048,TH=1024,CX=TW/(TAU*R0),CY=TH/(Y1-Y0),SY=CY/CX,CIRC=TAU*R0,RB=48;
    var LY=cfg.labelY,DISCS=[620/1820*TAU,1400/1820*TAU],DR=1.6;
    var seed=11;function rnd(a,b){seed=(seed*16807)%2147483647;var r=(seed-1)/2147483646;return a===undefined?r:a+r*(b-a);}
    function wrap(a){return Math.abs(((a+Math.PI)%TAU+TAU)%TAU-Math.PI);}
    function discD(th,y){var b=99;DISCS.forEach(function(c){var d=Math.hypot(wrap(th-c)*R0,y-LY);if(d<b)b=d;});return b-DR;}
    function cx(th){return ((th/TAU)%1+1)%1*TW;}
    function cy(y){return (Y1-y)*CY;}
    var cv=D.createElement('canvas');cv.width=TW;cv.height=TH;var x=cv.getContext('2d');
    function at(px,rad,fn){fn(px);if(px-rad<0)fn(px+TW);if(px+rad>TW)fn(px-TW);}
    /* frost, in patches */
    x.fillStyle='rgb(0,190,0)';x.fillRect(0,0,TW,TH);
    for(var i=0;i<40;i++)(function(){var r=rnd(.05,.18)*TW,px=rnd(0,TW),py=rnd(0,TH),v=Math.round(rnd(95,255));
      at(px,r,function(q){var g=x.createRadialGradient(q,py,0,q,py,r);g.addColorStop(0,'rgba(0,'+v+',0,.5)');g.addColorStop(1,'rgba(0,'+v+',0,0)');x.fillStyle=g;x.fillRect(q-r,py-r,2*r,2*r);});})();
    /* old run trails */
    var trails=[];
    function tth(t,y){return t.th+(0.04*Math.sin(y*2.1+t.ph)+0.02*Math.sin(y*5.3+t.ph*2))/R0;}
    for(var n=0,tries=0;n<4&&tries<400;tries++){var t={th:rnd(0,TAU),top:rnd(9,14.6),w:rnd(.08,.14),ph:rnd(0,6.28)},ok1=true,yy;t.bot=Math.max(1.3,t.top-rnd(2.4,7));
      if(cx(t.th)<TW*.04||cx(t.th)>TW*.96)continue;
      for(yy=t.bot-0.3;yy<=t.top;yy+=0.1)if(discD(tth(t,yy),yy)<t.w+0.35){ok1=false;break;}
      trails.forEach(function(o){if(wrap(o.th-t.th)*R0<1.2)ok1=false;});
      if(ok1){trails.push(t);n++;}}
    function inTrail(th,y,r){for(var i=0;i<trails.length;i++){var t=trails[i];if(y>t.bot-0.25-r&&y<t.top+0.05&&wrap(th-tth(t,y))*R0<t.w*0.7+r)return true;}return false;}
    x.lineCap='round';x.lineJoin='round';
    trails.forEach(function(t){[[1.8,'rgba(0,0,0,.3)'],[1,'#000']].forEach(function(s){x.strokeStyle=s[1];x.lineWidth=t.w*CX*s[0];x.beginPath();
      for(var yy=t.top;yy>=t.bot;yy-=0.04){var px=cx(tth(t,yy)),py=cy(yy);if(yy===t.top)x.moveTo(px,py);else x.lineTo(px,py);}x.stroke();});});
    /* drops: packed without overlap (grid in cm, wraps round the bottle) */
    var GS=0.9,GXn=Math.ceil(CIRC/GS),grid={},drops=[];
    function key(i,j){return (((i%GXn)+GXn)%GXn)+','+j;}
    function near(s,y,fn){var i=Math.floor(s/GS),j=Math.floor(y/GS);for(var a=-1;a<=1;a++)for(var b=-1;b<=1;b++){var L=grid[key(i+a,j+b)];if(L)for(var k=0;k<L.length;k++)fn(L[k]);}}
    function fits(s,y,r){var ok=true;near(s,y,function(o){if(!ok||o.gone)return;var dx=Math.abs(s-o.s);dx=Math.min(dx,CIRC-dx);var dy=y-o.y,m=r+o.r+0.01+0.22*Math.min(r,o.r);if(dx*dx+dy*dy<m*m)ok=false;});return ok;}
    function put(o){o.s=((o.th*R0)%CIRC+CIRC)%CIRC;var k=key(Math.floor(o.s/GS),Math.floor(o.y/GS));(grid[k]=grid[k]||[]).push(o);drops.push(o);return o;}
    function dens(th,y,r){var k=0.62+0.38*Math.sin(th*3+y*0.9)*Math.sin(th*1.3-y*0.45+1.7)+0.15*Math.sin(y*1.7+th*5);
      if(y>13.3)k*=1-0.6*(y-13.3)/2.15;if(y<1.8)k*=0.7;if(r>0.11)k*=0.35+0.9*(1-(y-Y0)/(Y1-Y0));return k;}
    function scatter(cnt,tries,r0,r1,pw,e0,e1){for(var t=0,k=0;k<cnt&&t<tries;t++){var th=rnd(0,TAU),y=rnd(Y0+0.15,Y1-0.12),r=(r0+Math.pow(rnd(),pw)*(r1-r0))/42;
      if(rnd()>dens(th,y,r)||discD(th,y)<r+0.22||inTrail(th,y,r)||!fits(th*R0-Math.floor(th*R0/CIRC)*CIRC,y,r))continue;
      put({th:th,y:y,r:r,el:rnd(e0,e1),pk:1});k++;}}
    scatter(26,4000,10,18,1.5,1.08,1.28);
    scatter(230,9000,5,9.5,1.3,1.03,1.14);
    scatter(1500,26000,2.6,5,1.2,1,1.06);
    scatter(6200,70000,1.15,2.6,1,1,1.03);
    trails.forEach(function(t){for(var yy=t.top-rnd(.1,.4);yy>t.bot+0.3;yy-=rnd(.3,.75))put({th:tth(t,yy)+rnd(-.3,.3)*t.w/R0,y:yy,r:rnd(.025,.045),el:1,pk:.9});
      put({th:tth(t,t.bot),y:t.bot-0.1,r:t.w*0.85,el:1.3,pk:1,heavy:true});});
    /* a dry ring round the big ones (they pulled the frost in) */
    drops.forEach(function(d){if(d.r<0.1)return;var px=cx(d.th),py=cy(d.y),r=d.r*CX;
      at(px,r*1.8,function(q){x.save();x.translate(q,py);x.scale(1,SY);var g=x.createRadialGradient(0,0,r*.95,0,0,r*1.7);g.addColorStop(0,'rgba(0,60,0,.5)');g.addColorStop(1,'rgba(0,60,0,0)');
        x.fillStyle=g;x.beginPath();x.arc(0,0,r*1.7,0,7);x.fill();x.restore();});});
    var PR=[[0,1],[.45,.89],[.7,.71],[.85,.53],[.95,.31],[1,0]];
    function dome(d){var px=cx(d.th),py=cy(d.y),r=d.r*CX,b=Math.min(255,Math.round(r/RB*255)),pk=d.pk*255,bul=(d.r>0.09||d.heavy)?r*0.2:0;
      at(px,r,function(q){x.save();x.translate(q,py);x.scale(1,SY*d.el);var g=x.createRadialGradient(0,bul,0,0,0,r);
        PR.forEach(function(s){g.addColorStop(s[0],'rgb('+Math.round(pk*s[1])+',0,'+b+')');});x.fillStyle=g;x.beginPath();x.arc(0,0,r,0,7);x.fill();x.restore();});}
    x.globalCompositeOperation='lighten';drops.forEach(dome);x.globalCompositeOperation='source-over';
    /* the logo discs stay dry */
    DISCS.forEach(function(c){var px=cx(c),py=cy(LY),r=DR*CX,f=0.35*CX;
      at(px,r+f,function(q){x.save();x.translate(q,py);x.scale(1,SY);var g=x.createRadialGradient(0,0,r,0,0,r+f);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');
        x.fillStyle=g;x.beginPath();x.arc(0,0,r+f,0,7);x.fill();x.restore();});});
    var tD=new T.CanvasTexture(cv);tD.wrapS=T.RepeatWrapping;tD.wrapT=T.ClampToEdgeWrapping;tD.minFilter=T.LinearFilter;tD.generateMipmaps=false;
    /* the studio the drops see (equirect, behind the bottle = middle): page-coloured backdrop, floor, softboxes */
    var ce=D.createElement('canvas');ce.width=512;ce.height=256;var xe=ce.getContext('2d'),envLite=-1;
    var tE=new T.CanvasTexture(ce);tE.wrapS=T.RepeatWrapping;tE.minFilter=T.LinearFilter;tE.generateMipmaps=false;
    function studio(lite){var E=xe,g;function gy(v){return Math.round(v*255);}function c(v){return 'rgb('+gy(v)+','+gy(v)+','+gy(v)+')';}
      E.fillStyle=c(lite?0.8:0.05);E.fillRect(0,0,512,256);
      g=E.createLinearGradient(0,128,0,256);g.addColorStop(0,c(lite?0.56:0.06));g.addColorStop(.35,c(lite?0.3:0.03));g.addColorStop(1,c(lite?0.16:0.01));E.fillStyle=g;E.fillRect(0,128,512,128);
      E.fillStyle=c(lite?0.98:0.02);E.fillRect(150,50,212,90);
      E.fillStyle=c(lite?0.2:0.01);E.fillRect(0,60,70,80);E.fillRect(442,60,70,80);
      g=E.createLinearGradient(0,0,0,46);g.addColorStop(0,c(1));g.addColorStop(.7,c(lite?1:0.85));g.addColorStop(1,c(lite?0.8:0.05));E.fillStyle=g;E.fillRect(0,0,512,46);E.fillStyle=c(1);E.fillRect(30,40,80,52);E.fillStyle=c(lite?0.95:0.75);E.fillRect(372,48,18,78);
      tE.needsUpdate=true;}
    /* trails of the drops sliding now: white = as drawn, black = wiped */
    var WW=512,WH=256,cw=D.createElement('canvas');cw.width=WW;cw.height=WH;var xw=cw.getContext('2d');xw.fillStyle='#fff';xw.fillRect(0,0,WW,WH);
    var tW=new T.CanvasTexture(cw);tW.wrapS=T.RepeatWrapping;tW.minFilter=T.LinearFilter;tW.generateMipmaps=false;
    var fb=null,fbSize=new T.Vector2(),org=new T.Vector2(0,0),ok=!!(T.FramebufferTexture&&renderer.copyFramebufferToTexture);
    var U={tD:{value:tD},tW:{value:tW},tE:{value:tE},bg:{value:null},res:{value:new T.Vector2(1,1)},dpr:{value:1},lite:{value:1},
      run:{value:[new T.Vector4(),new T.Vector4(),new T.Vector4()]}};
    var f=function(v){return v.toFixed(5);};
    var mat=new T.ShaderMaterial({uniforms:U,extensions:{derivatives:true},
      vertexShader:['varying vec3 vP;varying vec3 vN;varying vec3 vA;varying vec3 vU;varying vec3 vV;',
        'void main(){vP=position;vN=normalize(normalMatrix*normal);vec3 ta=normalize(vec3(position.z,0.0,-position.x)+vec3(1e-6));',
        ' vA=normalize(normalMatrix*ta);vU=normalize(normalMatrix*cross(normal,ta));vec4 mv=modelViewMatrix*vec4(position,1.0);vV=-mv.xyz;gl_Position=projectionMatrix*mv;}'].join('\n'),
      fragmentShader:['uniform sampler2D tD;uniform sampler2D tW;uniform sampler2D tE;uniform sampler2D bg;uniform vec2 res;uniform float dpr;uniform float lite;uniform vec4 run[3];',
        'varying vec3 vP;varying vec3 vN;varying vec3 vA;varying vec3 vU;varying vec3 vV;',
        'float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}',
        'vec3 toW(vec3 d){return normalize(vec3(dot(viewMatrix[0].xyz,d),dot(viewMatrix[1].xyz,d),dot(viewMatrix[2].xyz,d)));}',
        'vec3 env(vec3 w){return texture2D(tE,vec2(atan(w.x,-w.z)/6.2831853+.5,asin(clamp(w.y,-1.,1.))/3.1415927+.5)).rgb;}',
        'void main(){float y=vP.y;if(y<'+f(Y0)+'||y>'+f(Y1)+')discard;',
        ' vec2 uv=vec2(atan(vP.x,vP.z)/6.2831853,(y-'+f(Y0)+')/'+f(Y1-Y0)+');',
        ' float w=texture2D(tW,uv).r;vec4 d=texture2D(tD,uv);float h=d.r*w,rt=d.b*'+f(RB)+';',
        ' vec2 e=vec2('+f(1/TW)+','+f(1/TH)+');',
        ' vec2 sl=vec2(texture2D(tD,uv+vec2(e.x,0.)).r-texture2D(tD,uv-vec2(e.x,0.)).r,(texture2D(tD,uv+vec2(0.,e.y)).r-texture2D(tD,uv-vec2(0.,e.y)).r)*'+f(SY)+')*.5*w*rt;',
        ' vec2 p=vec2(fract(uv.x)*'+f(TW)+',uv.y*'+f(TH)+');',
        ' for(int i=0;i<3;i++){vec4 R=run[i];if(R.w>0.){vec2 dd=p-R.xy;dd.x-='+f(TW)+'*floor(dd.x/'+f(TW)+'+.5);float fy=dd.y>0.?1.75:1.05;',
        '  vec2 q=dd/vec2(R.z,R.z*'+f(SY)+'*fy);float qq=dot(q,q);',
        '  if(qq<1.){float sq=sqrt(1.-qq);float rh=sq*R.w;if(rh>h){h=rh;rt=R.z;sl=-vec2(q.x,q.y/fy)/max(sq,.12)*R.w;}}}}',
        ' vec3 N=normalize(vN),V=normalize(vV);float ndv=abs(dot(N,V));',
        ' float inD=smoothstep(.06,.18,h)*smoothstep(.06,.3,ndv);',
        ' float fade=smoothstep('+f(Y0)+','+f(Y0+0.45)+',y)*(1.-smoothstep('+f(Y1-0.6)+','+f(Y1)+',y));',
        ' float fog=d.g*w*(1.-inD)*fade;',
        ' if(inD<.002&&fog<.003)discard;',
        ' vec2 sc=gl_FragCoord.xy;vec3 o=texture2D(bg,sc/res).rgb;',
        ' vec2 b=vec2(2.5*dpr,0.);vec3 ob=(texture2D(bg,(sc+b)/res).rgb+texture2D(bg,(sc-b)/res).rgb+texture2D(bg,(sc+b.yx)/res).rgb+texture2D(bg,(sc-b.yx)/res).rgb)*.25;',
        ' vec3 fr=mix(o,ob,fog*.6);fr=mix(fr,mix(fr,vec3(1.),.1+.05*hash(floor(sc/(1.7*dpr))))*1.015,fog);',
        ' if(inD<.002){gl_FragColor=vec4(fr,1.);return;}',
        /* the drop */
        ' vec3 nT=normalize(vec3(-sl*.8,1.));vec3 n=normalize(normalize(vA)*nT.x+normalize(vU)*nT.y+N*nT.z);',
        ' float tt=clamp(length(sl)*.8/3.2,0.,1.);',
        ' float cmpp=sqrt(length(dFdx(vP))*length(dFdy(vP)))+1e-5;float rd=rt/(cmpp*'+f(CX)+');',
        ' float cf=smoothstep(1.5,6.,rd);',
        ' vec3 thru=texture2D(bg,(sc-(n-N).xy*rd*1.2)/res).rgb*(.97-.05*lite);',
        ' vec3 rf=env(toW(normalize(-V+(N-n)*3.)));',
        ' vec3 dc=mix(thru,rf,smoothstep(.12,.7,tt)*mix(.55,1.,cf));',
        ' vec3 rv=reflect(-V,n),rw=toW(rv);float F=.02+.98*pow(1.-max(dot(n,V),0.),5.);',
        ' dc+=env(rw)*F*.9;',
        ' dc*=1.-smoothstep(.8,.99,tt)*(.3+.3*lite)*cf;',
        ' vec3 Lw=normalize(vec3(-.55,.62,.56));float sp=max(dot(rw,Lw),0.);dc+=pow(sp,320.)*1.6+pow(sp,60.)*.18*(1.-lite*.5);',
        ' dc+=(hash(sc+.37)-.5)/255.;',
        ' gl_FragColor=vec4(mix(fr,dc,inD*mix(.6,1.,cf)),1.);}'].join('\n')});
    var shell=new T.Mesh(latheShape(T,cfg.P,220,-0.06),mat);shell.layers.set(1);shell.frustumCulled=false;if(ok)bottle.add(shell);
    /* drops that let go */
    var runs=[],next=performance.now()+1800,last=performance.now(),wDirty=false,lastW=0,lastFade=0,born=0;
    function face(){return ((-bottle.rotation.y)%TAU+TAU)%TAU;}
    function rth(R,y){return R.th+0.04*Math.sin(y*2.3+R.ph)/R0;}
    function spawn(){var big=drops.filter(function(o){if(o.gone||o.r<0.1||o.y<9||o.y>14.6)return false;var dd=wrap(o.th-face());return dd<1.05&&cx(o.th)>TW*.05&&cx(o.th)<TW*.95;});
      for(var t=0;t<30&&big.length;t++){var o=big[Math.floor(Math.random()*big.length)],R={th:o.th,y:o.y,y0:o.y,r:Math.max(0.12,o.r),v:0,a:1,ph:Math.random()*6.28,eat:[o],stop:Math.random()<0.6?o.y-1.6-Math.random()*4:Y0+0.3},yy;
        for(yy=R.y;yy>R.stop;yy-=0.05)if(discD(rth(R,yy),yy)<R.r+0.35){R.stop=yy+0.3;break;}
        if(R.y-R.stop<1.2)continue;o.gone=true;erase(o);runs.push(R);born++;return;}}
    function erase(o){var rr=o.r*CX/4*1.3+1.2;at(cx(o.th)/4*4,o.r*CX*1.4,function(q){xw.fillStyle='#000';xw.beginPath();xw.ellipse(q/4,cy(o.y)/4,rr,rr*SY*o.el,0,0,7);xw.fill();});}
    function eat(R,y0,y1){var s=((rth(R,y1)*R0)%CIRC+CIRC)%CIRC;for(var yy=y1;yy<=y0+0.05;yy+=0.3)near(s,yy,function(o){if(o.gone)return;var dx=Math.abs(s-o.s);dx=Math.min(dx,CIRC-dx);
        if(dx<R.r*0.6+o.r+0.01&&o.y>y1-R.r-o.r&&o.y<y0+R.r){o.gone=true;R.eat.push(o);erase(o);R.r=Math.min(0.26,Math.sqrt(R.r*R.r+o.r*o.r*0.7));}});}
    function bake(R){var px,py,yy;
      x.globalCompositeOperation='source-over';x.strokeStyle='#000';x.lineCap='round';x.lineWidth=R.r*1.1*CX;x.beginPath();
      for(yy=R.y0;yy>=R.y;yy-=0.04){px=cx(rth(R,yy));py=cy(yy);if(yy===R.y0)x.moveTo(px,py);else x.lineTo(px,py);}x.stroke();
      R.eat.forEach(function(o){var rr=o.r*CX*1.25+1;at(cx(o.th),rr,function(q){x.fillStyle='#000';x.beginPath();x.ellipse(q,cy(o.y),rr,rr*SY*o.el,0,0,7);x.fill();});});
      x.globalCompositeOperation='lighten';
      for(yy=R.y0-0.2;yy>R.y+0.3;yy-=0.35+Math.random()*0.5)dome(put({th:rth(R,yy)+(Math.random()-0.5)*0.5*R.r/R0,y:yy,r:0.02+Math.random()*0.025,el:1,pk:.9}));
      if(R.y>Y0+0.5)dome(put({th:rth(R,R.y),y:R.y,r:R.r,el:1.3,pk:1,heavy:true}));
      x.globalCompositeOperation='source-over';tD.needsUpdate=true;}
    function step(){var now=performance.now(),dt=Math.min(0.05,(now-last)/1000);last=now;if(reduce||!ok)return false;
      if(now>next&&runs.length<2&&born<14){spawn();next=now+3200+Math.random()*5200;}
      var moved=runs.length>0;
      runs.forEach(function(R){
        if(Math.random()<dt*1.5)R.v=0.6+Math.random()*2.8;
        R.v=R.v*Math.pow(0.12,dt)+dt*0.35*(R.r/0.13);
        var ny=Math.max(R.stop,R.y-R.v*dt);if(ny>=R.y)return;eat(R,R.y,ny);
        xw.strokeStyle='#000';xw.lineCap='round';xw.lineWidth=R.r*1.1*CX/4;xw.beginPath();xw.moveTo(cx(rth(R,R.y))/4,cy(R.y)/4);xw.lineTo(cx(rth(R,ny))/4,cy(ny)/4);xw.stroke();
        wDirty=true;lastW=now;R.y=ny;
        if(R.y<=R.stop+1e-4){R.done=true;bake(R);}});
      runs=runs.filter(function(R){return !R.done;});
      if(wDirty){if(!runs.length&&now-lastW>800){xw.fillStyle='#fff';xw.fillRect(0,0,WW,WH);wDirty=false;}tW.needsUpdate=true;moved=true;}
      for(var i=0;i<3;i++){var R=runs[i];if(R)U.run.value[i].set(cx(rth(R,R.y)),(R.y-Y0)*CY,R.r*CX,0.98);else U.run.value[i].set(0,0,0,0);}
      return moved;}
    function render(){
      if(!ok){renderer.render(scene,camera);return;}
      var lt=(root.dataset.theme==='light'||renderer.domElement.closest('[data-light]'))?1:0;if(lt!==envLite){envLite=lt;studio(lt);}U.lite.value=lt;
      renderer.getDrawingBufferSize(fbSize);
      if(!fb||fb.image.width!==fbSize.x||fb.image.height!==fbSize.y){if(fb)fb.dispose();fb=new T.FramebufferTexture(fbSize.x,fbSize.y);fb.format=T.RGBAFormat;
        fb.minFilter=fb.magFilter=T.LinearFilter;U.bg.value=fb;U.res.value.copy(fbSize);}
      U.dpr.value=renderer.getPixelRatio();
      camera.layers.set(0);renderer.render(scene,camera);
      renderer.copyFramebufferToTexture(org,fb);
      var ac=renderer.autoClear;renderer.autoClear=false;camera.layers.set(1);renderer.render(scene,camera);camera.layers.set(0);renderer.autoClear=ac;}
    return {step:step,render:render};
  }
  function bottle3d(box,canvas,hex,arWord){
    var T=window.THREE;if(!T){box.classList.add('no-gl');return null;}
    var renderer;
    try{renderer=new T.WebGLRenderer({canvas:canvas,antialias:true,powerPreference:'high-performance'});}catch(e){box.classList.add('no-gl');return null;}
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));   /* scroll smoothness: 1.5x is sharp on retina and ~44% fewer pixels than 2x */
    renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=0.85;
    var scene=new T.Scene(),camera=new T.PerspectiveCamera(28,1,0.1,400);

    var stk=makeSticker(2),tex=stk.canvas,sticker=stk.draw,SM=stk.mark;
    scene.environment=studioEnv(T,renderer);

    /* floor (the tile colour, slightly see-through so the bottle reflects) and a soft shadow */
    var floorMat=new T.MeshBasicMaterial({transparent:true,opacity:0.88,toneMapped:false});
    var floor=new T.Mesh(new T.CircleGeometry(110,96),floorMat);floor.rotation.x=-Math.PI/2;floor.renderOrder=10;scene.add(floor);
    var sh=D.createElement('canvas');sh.width=sh.height=256;var sg=sh.getContext('2d'),gr=sg.createRadialGradient(128,128,4,128,128,128);
    gr.addColorStop(0,'rgba(0,0,0,0.75)');gr.addColorStop(0.45,'rgba(0,0,0,0.3)');gr.addColorStop(1,'rgba(0,0,0,0)');sg.fillStyle=gr;sg.fillRect(0,0,256,256);
    var shadow=new T.Mesh(new T.PlaneGeometry(9.5,9.5),new T.MeshBasicMaterial({map:new T.CanvasTexture(sh),transparent:true,depthWrite:false,toneMapped:false}));
    shadow.rotation.x=-Math.PI/2;shadow.position.y=0.01;shadow.renderOrder=11;scene.add(shadow);

    var cfg=cfg330;function shape(p,s,i){return latheShape(T,p,s,i,0.03);}
    var texture=new T.CanvasTexture(tex);texture.anisotropy=renderer.capabilities.getMaxAnisotropy();texture.wrapS=T.ClampToEdgeWrapping;
    var labelMat=labelMaterial(T,texture),rimMat=rimMaterial(T),bm=bottleMats(T),waterMat=bm.water,shellMat=bm.shell,capMat=bm.cap,glossMat=bm.gloss;
    var bottle=new T.Group();
    var W=dense(cfg.P,0.03).filter(function(p){return p[1]<=cfg.waterTop&&p[1]>0.05;});W.unshift([0,0.5]);W.push([0,cfg.waterTop]);
    bottle.add(new T.Mesh(shape(W,200,0.04),waterMat));
    var bodyGeo=shape(cfg.P,220,0),shell=new T.Mesh(bodyGeo,shellMat);shell.renderOrder=5;bottle.add(shell);
    var rim=new T.Mesh(bodyGeo,rimMat);rim.renderOrder=4;bottle.add(rim);
    var capGeo=new T.LatheGeometry(cfg.C.map(function(p){return new T.Vector2(p[0],p[1]);}),240);
    (function(){var pos=capGeo.attributes.position,v=new T.Vector3();for(var i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i);if(v.y>cfg.ridge[0]&&v.y<cfg.ridge[1]){var th=Math.atan2(v.x,v.z),k=1+0.018*Math.pow(Math.abs(Math.sin(40*th)),0.6);v.x*=k;v.z*=k;pos.setXYZ(i,v.x,v.y,v.z);}}capGeo.computeVertexNormals();})();
    bottle.add(new T.Mesh(capGeo,capMat));
    var label=new T.Mesh(new T.CylinderGeometry(2.925,2.925,3.9,240,1,true),labelMat);label.position.y=cfg.labelY;label.renderOrder=3;bottle.add(label);
    var gloss=new T.Mesh(new T.CylinderGeometry(2.932,2.932,3.9,240,1,true),glossMat);gloss.position.y=cfg.labelY;gloss.renderOrder=6;bottle.add(gloss);
    var BASE=-(620/1820)*Math.PI*2;bottle.rotation.y=BASE;scene.add(bottle);
    var mirror=bottle.clone();mirror.scale.y=-1;mirror.traverse(function(o){if(o.isMesh&&!o.material.transparent&&!o.material.transmission){o.material=o.material.clone();o.material.transparent=true;}});scene.add(mirror);
    var wet=wetBottle(T,renderer,scene,camera,bottle,cfg);

    function theme(){var light=root.dataset.theme==='light'||box.hasAttribute('data-light'),tile=stageCol(box,light);
      renderer.setClearColor(new T.Color(tile),1);floorMat.color.set(tile).convertSRGBToLinear();
      rimMat.uniforms.tint.value.set(light?0x1a1a1a:0xffffff);rimMat.uniforms.strength.value=light?0.26:0.16;dirty=true;}
    var cur={hex:hex,word:arWord},dirty=true;
    function paint(){sticker(cur.hex,cur.word);texture.needsUpdate=true;dirty=true;}
    function resize(){var w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();dirty=true;}

    /* turn: drag sideways (vertical drags scroll the page), slow idle spin, eases to the front on a colour change */
    var yaw=0,vel=0,drag=null,auto=!reduce,goal=null,visible=false;
    canvas.addEventListener('pointerdown',function(e){drag={x:e.clientX,id:e.pointerId};vel=0;goal=null;box.classList.add('touched');});
    canvas.addEventListener('pointermove',function(e){if(!drag||e.pointerId!==drag.id)return;var dx=e.clientX-drag.x;drag.x=e.clientX;
      if(Math.abs(dx)>0&&!drag.cap){try{canvas.setPointerCapture(e.pointerId);}catch(x){}drag.cap=true;}vel=dx*0.008;yaw+=vel;dirty=true;});
    var up=function(){drag=null;};canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
    themeCbs.push(theme);addEventListener('resize',resize);

    function frame(){if(!visible){raf=0;return;}raf=requestAnimationFrame(frame);
      if(!drag&&goal===null&&performance.now()-SCR<180)return;   /* while the page scrolls, the idle spin and the drops wait: the GPU goes to the scroll */
      if(goal!==null){var d=goal-yaw;yaw+=d*0.12;if(Math.abs(d)<0.002){yaw=goal;goal=null;}dirty=true;}
      else if(!drag){if(Math.abs(vel)>0.0004){yaw+=vel;vel*=0.93;dirty=true;}else if(auto){yaw+=0.0035;dirty=true;}}
      if(wet.step())dirty=true;
      if(!dirty)return;dirty=false;
      bottle.rotation.y=mirror.rotation.y=BASE+yaw;
      /* the bottle fills the box: cap near the top, a short reflection under the base */
      var tf=2*Math.tan(camera.fov*Math.PI/360),r=Math.max(19.6/tf,6.8/camera.aspect/tf),phi=1.45;
      camera.position.set(0,8.45+r*Math.cos(phi),r*Math.sin(phi));camera.lookAt(0,8.3,0);
      wet.render();}
    var raf=0;
    if(IO)new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible&&!raf){dirty=true;raf=requestAnimationFrame(frame);}}).observe(box);
    else{visible=true;raf=requestAnimationFrame(frame);}

    theme();resize();paint();
    var fonts=D.fonts&&D.fonts.load?Promise.all(["500 40px 'Cormorant Garamond'","400 20px 'Amiri mine'","700 20px 'Amiri mine'","500 12px Inter","600 12px Inter"].map(function(f){return D.fonts.load(f).catch(function(){});})):Promise.resolve();
    /* warm-up: draw one frame off screen in a quiet moment, so the shaders compile and the label uploads before it scrolls in */
    var bw=0;function bwarm(){clearTimeout(bw);bw=setTimeout(function(){ric(function(){if(visible)return;var s0=SCR;SCR=0;visible=true;dirty=true;frame();visible=false;SCR=s0;if(raf){cancelAnimationFrame(raf);raf=0;}});},400);}
    fonts.then(function(){paint();box.classList.add('ready');bwarm();});
    SM.addEventListener('load',function(){paint();bwarm();});
    return {colour:function(h,w){cur={hex:h,word:w};paint();
      var full=Math.PI*2,k=Math.round(yaw/full);goal=k*full;vel=0;}};
  }



function carton3d(box,canvas){
    var T=window.THREE;if(!T){box.classList.add('no-gl');return null;}
    var renderer;
    try{renderer=new T.WebGLRenderer({canvas:canvas,antialias:true,powerPreference:'high-performance'});}catch(e){box.classList.add('no-gl');return null;}
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));   /* scroll smoothness: 1.5x is sharp on retina and ~44% fewer pixels than 2x */
    renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=0.85;
    var scene=new T.Scene(),camera=new T.PerspectiveCamera(28,1,5,3000);
    scene.environment=studioEnv(T,renderer);
    var floorMat=new T.MeshBasicMaterial({toneMapped:false});
    var floor=new T.Mesh(new T.CircleGeometry(400,96),floorMat);floor.rotation.x=-Math.PI/2;floor.renderOrder=10;scene.add(floor);
    var sh=D.createElement('canvas');sh.width=sh.height=256;var sg=sh.getContext('2d'),gr=sg.createRadialGradient(128,128,4,128,128,128);
    gr.addColorStop(0,'rgba(0,0,0,0.75)');gr.addColorStop(0.45,'rgba(0,0,0,0.3)');gr.addColorStop(1,'rgba(0,0,0,0)');sg.fillStyle=gr;sg.fillRect(0,0,256,256);
    var shadow=new T.Mesh(new T.PlaneGeometry(9.5,9.5),new T.MeshBasicMaterial({map:new T.CanvasTexture(sh),transparent:true,depthWrite:false,toneMapped:false}));
    shadow.rotation.x=-Math.PI/2;shadow.position.y=0.012;shadow.renderOrder=11;shadow.scale.set(6.2,4.4,1);

    /* carton faces (483 x 302 x 180 mm), printed as in the viewer */
    var COL={Burgundy:'#6d2737',Silver:'#8a8d8f',Pink:'#f57eb6',Purple:'#7474c1',Teal:'#5cb8b2',Navy:'#1f2d4f'};
    var CG='#ffffff',CTEXT='#0b0b0b',CINK='#2f3134',PX=4,SM=saudiMark(),QRc=['1111111001110010001111111','1000001011010100001000001','1011101001000001001011101','1011101000100100001011101','1011101011101100101011101','1000001001001011001000001','1111111010101010101111111','0000000001010001000000000','1010101001101000100010010','0110000110100101011000001','1101001010011010000110111','1010000011110111000010010','1000011010000010111001011','0110000110010010111001001','1001001010100100010100111','0101010111110000011010010','1011011010101000111111000','0000000011011100100011011','1111111000111011101011011','1000001000001110100011001','1011101011010010111111010','1011101001110011100111110','1011101011000101000010001','1000001001010001100011010','1111111010101000111100011'];
    function face(w,h){var c=D.createElement('canvas');c.width=w*PX;c.height=h*PX;var x=c.getContext('2d');x.scale(PX,PX);x.fillStyle=CG;x.fillRect(0,0,w,h);
      x.globalAlpha=0.014;x.fillStyle='#000';for(var i=0;i<w;i+=3.2)x.fillRect(i,0,1.1,h);x.globalAlpha=1;return [c,x];}
    function wordmark(x,t,cx,cy,size,ar){x.save();x.fillStyle=CTEXT;x.textAlign='center';x.textBaseline='alphabetic';x.direction=ar?'rtl':'ltr';
      x.font=ar?'500 '+size+"px 'Amiri mine',serif":'500 '+size+"px 'Cormorant Garamond',Georgia,serif";x.fillText(t,cx,cy);x.restore();}
    function qr(x,x0,y0){var n=QRc.length,m=22/n;x.fillStyle='#fff';x.fillRect(x0-2,y0-2,26,26);x.fillStyle='#111';
      for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(QRc[r][c]==='1')x.fillRect(x0+c*m,y0+r*m,m+0.02,m+0.02);}
    function itf(x,cx,cy){var P={'0':'nnwwn','1':'wnnnw','2':'nwnnw','3':'wwnnn','4':'nnwnw','5':'wnwnn','6':'nwwnn','7':'nnnww','8':'wnnwn','9':'nwnwn'},code='06280713730010',X=0.813,h=26,br=3.2,seq=[[1,'n'],[0,'n'],[1,'n'],[0,'n']],i,k;
      for(i=0;i<14;i+=2){var a=P[code[i]],b=P[code[i+1]];for(k=0;k<5;k++)seq.push([1,a[k]],[0,b[k]]);}seq.push([1,'w'],[0,'n'],[1,'n']);
      var w=seq.reduce(function(s,q){return s+(q[1]==='w'?2.5*X:X);},0)+20*X,W=w+2*br,H=h+2*br+11,x0=cx-W/2,y0=cy-H/2;
      x.strokeStyle='#111';x.lineWidth=br;x.strokeRect(x0+br/2,y0+br/2,W-br,h+br);
      var px=x0+br+10*X;x.fillStyle='#111';seq.forEach(function(q){var ww=q[1]==='w'?2.5*X:X;if(q[0])x.fillRect(px,y0+br,ww,h);px+=ww;});
      x.font='500 6px Inter,sans-serif';x.textAlign='center';x.fillText('1 62 87012 44034 0',cx,y0+H-3);}
    function textures(){
      var top=face(483,302),x=top[1];x.save();x.fillStyle=CTEXT;x.textAlign='right';x.direction='rtl';x.textBaseline='alphabetic';
      var R=443,Q='\u0648\u0634\u0644\u0648\u0646\u0643\u061f',S1='\u0645\u064a\u0627\u0647 \u0634\u0631\u0628 \u0645\u0639\u0628\u0623\u0629 \u0628\u0623\u0644\u0648\u0627\u0646 \u0645\u062e\u062a\u0644\u0641\u0629',S2='\u0644\u0648\u0646\u0643 \u064a\u0645\u064a\u0651\u0632 \u0645\u0648\u064a\u062a\u0643',F1="600 10.5px 'Amiri mine',serif",F2="400 12.5px 'Amiri mine',serif",FQ="400 48px 'Amiri mine',serif";
      var mt=function(f,t){x.font=f;return x.measureText(t);},m1=mt(F1,S1),m2=mt(F2,S2),mq=mt(FQ,Q);
      var a1=m1.actualBoundingBoxAscent||8,d2=m2.actualBoundingBoxDescent||4,aq=mq.actualBoundingBoxAscent||29.8,dq=mq.actualBoundingBoxDescent||12;
      var LS=Math.max(15,(m1.actualBoundingBoxDescent||3.5)+(m2.actualBoundingBoxAscent||10.3)+1.25),Hh=a1+LS+d2+15+aq+dq,y1=226.5-Hh/2+a1,y2=y1+LS,BY=y2+d2+15+aq;
      x.globalAlpha=0.9;x.font=F1;x.fillText(S1,R,y1);x.font=F2;x.fillText(S2,R,y2);x.globalAlpha=1;x.font=FQ;x.fillText(Q,R,BY);
      var dr=4.32,dg=12.96,dx=R-mq.width-12.48,dy=BY-14.4;
      [COL.Teal,COL.Pink,COL.Navy].forEach(function(c,i){x.fillStyle=c;x.beginPath();x.arc(dx,dy+(i-1)*dg,dr,0,Math.PI*2);x.fill();});x.restore();
      var front=face(483,180);wordmark(front[1],'mine.',241.5,108,96);smGreen(front[1],452.9,138,16.2);
      qr(front[1],20,125);front[1].direction='ltr';front[1].textAlign='center';front[1].fillStyle=CINK;front[1].font="500 8px 'Cormorant Garamond',Georgia,serif";front[1].fillText('mine.sa',31,165);
      var back=face(483,180);back[1].fillStyle=CTEXT;arLogo(back[1],241.65,85.4,132.3);smGreen(back[1],449.5,132.7,16.2);
      qr(back[1],20,89);back[1].direction='ltr';back[1].textAlign='center';back[1].fillStyle=CINK;back[1].font="500 8px 'Cormorant Garamond',Georgia,serif";back[1].fillText('mine.sa',31,129);
      var end=function(bc){var e=face(302,180),x=e[1];x.fillStyle='rgba(0,0,0,0.12)';x.fillRect(0,89.5,302,1);
        x.fillStyle=CTEXT;x.font='500 7px Inter,sans-serif';x.textAlign='center';x.fillText('40 \u00d7 330 ml',151,48);
        if(bc)itf(x,151,135);else{x.font='500 7px Inter,sans-serif';x.fillText('@heyitsmywater',151.6,146);}return e;};
      var bot=face(483,302);
      return [end(true),end(false),top,bot,front,back].map(function(f){var t=new T.CanvasTexture(f[0]);t.encoding=T.sRGBEncoding;t.anisotropy=renderer.capabilities.getMaxAnisotropy();return t;});}
    var cartonMats=[0,1,2,3,4,5].map(function(){return new T.MeshStandardMaterial({roughness:0.86,metalness:0,envMapIntensity:1.8});});
    var group=new T.Group(),inner=new T.MeshStandardMaterial({color:0xe4e4e1,roughness:0.94,metalness:0}),edge=new T.LineBasicMaterial({color:0xc4c5c2,transparent:true,opacity:0.44});
    function mats(i,outer){var m=[inner,inner,inner,inner,inner,inner];m[i]=outer;return m;}
    function panel(parent,size,pos,m){var mesh=new T.Mesh(new T.BoxGeometry(size[0],size[1],size[2]),m);mesh.position.set(pos[0],pos[1],pos[2]);parent.add(mesh);
      var e=new T.LineSegments(new T.EdgesGeometry(mesh.geometry),edge);e.position.copy(mesh.position);parent.add(e);return mesh;}
    panel(group,[48.3,0.22,30.2],[0,0.02,0],mats(3,cartonMats[3]));
    panel(group,[48.3,18,0.22],[0,9,15.0],mats(4,cartonMats[4]));
    panel(group,[48.3,18,0.22],[0,9,-15.0],mats(5,cartonMats[5]));
    panel(group,[0.22,18,30.2],[24.0,9,0],mats(0,cartonMats[0]));
    panel(group,[0.22,18,30.2],[-24.0,9,0],mats(1,cartonMats[1]));
    var fp={front:new T.Group(),back:new T.Group(),right:new T.Group(),left:new T.Group()};
    fp.front.position.set(0,18.25,15.1);fp.back.position.set(0,18.25,-15.1);fp.right.position.set(24.15,18.05,0);fp.left.position.set(-24.15,18.05,0);
    [fp.front,fp.back,fp.right,fp.left].forEach(function(p){group.add(p);});
    var lidHalf=[0,0.5].map(function(off){var m=new T.MeshStandardMaterial({roughness:0.86,metalness:0,envMapIntensity:1.8});m.userData.v=off;return m;});
    panel(fp.front,[48.3,0.18,15.1],[0,0,-7.55],mats(2,lidHalf[0]));
    panel(fp.back,[48.3,0.18,15.1],[0,0,7.55],mats(2,lidHalf[1]));
    panel(fp.right,[15.1,0.18,29.8],[-7.55,0,0],mats(2,inner));
    panel(fp.left,[15.1,0.18,29.8],[7.55,0,0],mats(2,inner));
    function paintCarton(){var t=textures();cartonMats.forEach(function(m,i){if(m.map)m.map.dispose();m.map=t[i];m.needsUpdate=true;});
      lidHalf.forEach(function(m){if(m.map)m.map.dispose();var tt=t[2].clone();tt.needsUpdate=true;tt.repeat.set(1,0.5);tt.offset.set(0,m.userData.v);m.map=tt;m.needsUpdate=true;});dirty=true;}
    var e3=function(t){return t<0.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;},seg=function(t,a,b){return e3(Math.min(1,Math.max(0,(t-a)/(b-a))));};
    function poseFlaps(t){var L=seg(t,0,0.65)*2.0,Sx=seg(t,0.35,1)*1.75;fp.front.rotation.x=L;fp.back.rotation.x=-L;fp.right.rotation.z=-Sx;fp.left.rotation.z=Sx;}
    group.add(shadow);scene.add(group);

    /* forty packed bottles, all six colours, lighter geometry (as in the viewer) */
    var bm=bottleMats(T),rim=rimMaterial(T),cfg=cfg330;
    var pWater=new T.MeshStandardMaterial({color:0xdfeef2,roughness:0.05,metalness:0,transparent:true,opacity:0.18,depthWrite:true,envMapIntensity:0.6});
    var pShell=bm.shell.clone();pShell.envMapIntensity=0.2;pShell.clearcoat=0.35;
    var pRim=rim.clone();pRim.uniforms.strength.value=0.08;
    var pCap=bm.cap.clone();pCap.side=T.DoubleSide;
    var Wp=dense(cfg.P,0.12).filter(function(p){return p[1]<=cfg.waterTop&&p[1]>0.05;});Wp.unshift([0,0.5]);Wp.push([0,cfg.waterTop]);
    var G={water:latheShape(T,Wp,56,0.04,0.12),body:latheShape(T,cfg.P,72,0,0.08),cap:new T.LatheGeometry(cfg.C.map(function(p){return new T.Vector2(p[0],p[1]);}),56),
      label:new T.CylinderGeometry(2.925,2.925,3.9,96,1,true),gloss:new T.CylinderGeometry(2.932,2.932,3.9,96,1,true)};
    var ORDER=['Burgundy','Silver','Pink','Purple','Teal','Navy'],WORD={Burgundy:'\u0639\u0646\u0627\u0628\u064a\u0629',Silver:'\u0641\u0636\u0651\u064a\u0629',Pink:'\u0648\u0631\u062f\u064a\u0651\u0629',Purple:'\u0628\u0646\u0641\u0633\u062c\u064a\u0651\u0629',Teal:'\u062a\u064a\u0641\u0627\u0646\u064a',Navy:'\u0643\u062d\u0644\u064a\u0629'};
    var labels={};ORDER.forEach(function(n){var s=makeSticker(1),t=new T.CanvasTexture(s.canvas);t.anisotropy=4;t.wrapS=T.ClampToEdgeWrapping;labels[n]={s:s,t:t,m:labelMaterial(T,t)};});
    function paintLabels(){ORDER.forEach(function(n){labels[n].s.draw(COL[n],WORD[n]);labels[n].t.needsUpdate=true;});dirty=true;}
    var BASE=-(620/1820)*Math.PI*2,bottles=[];
    for(var row=0;row<5;row++)for(var col=0;col<8;col++){
      var b=new T.Group(),n=ORDER[(col+row*2)%6];
      b.add(new T.Mesh(G.water,pWater));
      var shl=new T.Mesh(G.body,pShell);shl.renderOrder=5;b.add(shl);var rm=new T.Mesh(G.body,pRim);rm.renderOrder=4;b.add(rm);
      b.add(new T.Mesh(G.cap,pCap));
      var lb=new T.Mesh(G.label,labels[n].m);lb.position.y=cfg.labelY;lb.renderOrder=3;b.add(lb);
      var gl=new T.Mesh(G.gloss,bm.gloss);gl.position.y=cfg.labelY;gl.renderOrder=6;b.add(gl);
      b.rotation.y=BASE;b.position.set((col-3.5)*5.95,0.13,(row-2)*5.95);b.visible=false;
      b.userData={home:b.position.clone(),i:row*8+col,drop:-1,hop:-1};group.add(b);bottles.push(b);}

    /* state */
    var open=0,openTo=0,filled=false,fillT0=-1,STAG=reduce?0:0.068,DUR=reduce?0:0.42,yaw=0.5,vel=0,drag=null,visible=false,dirty=true,raf=0,t0=performance.now();
    function now(){return (performance.now()-t0)/1000;}
    function theme(){var light=root.dataset.theme==='light',tile=stageCol(box,light);renderer.setClearColor(new T.Color(tile),1);floorMat.color.set(tile).convertSRGBToLinear();
      pRim.uniforms.tint.value.set(light?0x1a1a1a:0xffffff);dirty=true;}
    function resize(){var w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();dirty=true;}
    function toggle(){
      if(openTo<0.5){openTo=1;if(!filled){filled=true;fillT0=now()+(reduce?0:0.75);bottles.forEach(function(b,i){b.userData.drop=fillT0+i*STAG;});}}
      else{openTo=0;}
      box.classList.add('touched');kick();}
    function hop(b){b.userData.hop=now();box.classList.add('touched');kick();}

    /* input: drag sideways turns it (vertical drags scroll the page); a tap opens/closes, or makes a bottle hop */
    var ray=new T.Raycaster(),ptr=new T.Vector2();
    canvas.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY,id:e.pointerId,moved:0};vel=0;});
    canvas.addEventListener('pointermove',function(e){if(!drag||e.pointerId!==drag.id)return;var dx=e.clientX-drag.x;drag.x=e.clientX;drag.moved+=Math.abs(dx);
      if(drag.moved>4&&!drag.cap){try{canvas.setPointerCapture(e.pointerId);}catch(x){}drag.cap=true;}
      if(drag.cap){vel=dx*0.008;yaw+=vel;kick();}});
    canvas.addEventListener('pointerup',function(e){if(!drag)return;var tap=drag.moved<=4;drag=null;if(!tap)return;
      var r=canvas.getBoundingClientRect();ptr.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(ptr,camera);
      if(open>0.8){var hit=ray.intersectObjects(bottles.filter(function(b){return b.visible;}),true)[0];
        if(hit){var o=hit.object;while(o&&bottles.indexOf(o)<0)o=o.parent;if(o){hop(o);return;}}}
      if(ray.intersectObject(group,true).length)toggle();});
    canvas.addEventListener('pointercancel',function(){drag=null;});
    canvas.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();}
      var d={ArrowLeft:-0.15,ArrowRight:0.15}[e.key];if(d){yaw+=d;kick();}});
    themeCbs.push(theme);addEventListener('resize',resize);

    function kick(){dirty=true;if(visible&&!raf)raf=requestAnimationFrame(frame);}
    function frame(){raf=0;if(!visible)return;var t=now(),busy=false;
      if(Math.abs(openTo-open)>0.001){open+=(openTo-open)*(reduce?1:0.09);busy=true;}else open=openTo;
      poseFlaps(open);
      if(!drag&&Math.abs(vel)>0.0004){yaw+=vel;vel*=0.93;busy=true;}
      group.rotation.y=yaw;
      bottles.forEach(function(b){var u=b.userData;
        if(u.drop<0){b.visible=false;return;}
        if(t<u.drop){b.visible=false;busy=true;return;}
        b.visible=true;var p=DUR?Math.min(1,(t-u.drop)/DUR):1,y=u.home.y+46*(1-p*p),land=u.drop+DUR;
        if(t>land&&t<land+0.16){var k=(t-land)/0.16;y+=0.35*Math.sin(Math.PI*k)*(1-k);}
        if(p<1||t<land+0.16)busy=true;
        var ry=BASE+0.5*(1-(1-Math.pow(1-p,3)));
        if(u.hop>=0){var hk=(t-u.hop)/0.75;if(hk<1){y+=14*Math.sin(Math.PI*hk);ry+=Math.PI*2*e3(hk);busy=true;}else u.hop=-1;}
        b.position.y=y;b.rotation.y=ry;});
      var r=118*Math.max(1,1.3/camera.aspect),phi=0.92;
      camera.position.set(0,7+r*Math.cos(phi),r*Math.sin(phi));camera.lookAt(0,7,0);
      renderer.render(scene,camera);dirty=false;
      if(busy)raf=requestAnimationFrame(frame);}
    if(IO)new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible)kick();}).observe(box);else visible=true;
    canvas.tabIndex=0;
    theme();resize();poseFlaps(0);paintLabels();paintCarton();
    var fonts=D.fonts&&D.fonts.load?Promise.all(["500 40px 'Cormorant Garamond'","400 20px 'Amiri mine'","700 20px 'Amiri mine'","500 12px Inter","600 12px Inter"].map(function(f){return D.fonts.load(f).catch(function(){});})):Promise.resolve();
    fonts.then(function(){paintLabels();paintCarton();box.classList.add('ready');kick();});
    SM.addEventListener('load',function(){paintLabels();paintCarton();kick();});
    /* warm-up, in quiet moments before it scrolls in: compile every shader (the packed bottles too), upload each texture on its own idle slot, then draw one frame off screen */
    var warmT=0;
    function warm(){clearTimeout(warmT);warmT=setTimeout(function(){ric(function(){if(visible)return;
      bottles.forEach(function(b){b.visible=true;});
      try{renderer.compile(scene,camera);}catch(e){}
      var tx=[];cartonMats.concat(lidHalf).forEach(function(m){if(m.map)tx.push(m.map);});ORDER.forEach(function(n){tx.push(labels[n].t);});if(shadow.material.map)tx.push(shadow.material.map);
      (function nx(){if(visible){bottles.forEach(function(b){b.visible=false;});kick();return;}
        if(tx.length){var t=tx.shift();if(renderer.initTexture){try{renderer.initTexture(t);}catch(e){}}soonQuiet(nx);return;}
        soonQuiet(function(){if(!visible){var r=118*Math.max(1,1.3/camera.aspect),phi=0.92;camera.position.set(0,7+r*Math.cos(phi),r*Math.sin(phi));camera.lookAt(0,7,0);
          group.rotation.y=yaw;renderer.render(scene,camera);}
          bottles.forEach(function(b){b.visible=false;});dirty=true;kick();});})();});},400);}
    fonts.then(warm);SM.addEventListener('load',warm);
    return {toggle:toggle};
  }


var SCR=0;addEventListener('scroll',function(){SCR=performance.now();},{passive:true});
window.MineKit={coldMacro:coldMacro,bottle3d:bottle3d,carton3d:carton3d,loadThree:loadThree,whenNear:whenNear};
})();
