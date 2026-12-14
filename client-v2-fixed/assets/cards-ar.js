window.__hlRest=function(media,R,wideQ,still){
'use strict';
var D=document;
var box=D.createElement('div'); box.className='hl-rest'; box.setAttribute('aria-hidden','true');
var img=new Image(); img.alt=''; img.decoding='async'; img.className='hl-plate';
var cv=D.createElement('canvas'); cv.className='hl-mist';
box.appendChild(img); box.appendChild(cv); media.appendChild(box);
var W=0,S=0,SET='',want='',ready=false,on=false,pending=null,running=false,raf=0;
function measure(){ W=media.clientWidth; S=media.clientHeight; }
function mapping(){ var wide=SET==='w', af=wide?1.85:2/3, as=W/S, ue=wide?1:2/3, ve=wide?1/1.85:1, du, dv;
  if(as>af){ du=ue; dv=ve*af/as; } else { dv=ve; du=ue*as/af; }
  return [.5-du/2,.5-dv/2,du,dv]; }
function plate(){ measure(); if(!(W>0&&S>0)) return; var set=wideQ.matches?'w':'t', list=R[set], need=W*Math.min(window.devicePixelRatio||1,3)*.9, pick=list[0];
  for(var i=0;i<list.length;i++){ if(list[i][1]>=need) pick=list[i]; }
  SET=set; if(pick[0]===want) return; want=pick[0]; ready=false; img.src=R.base+pick[0]+'?v='+R.v; }
img.onload=function(){ ready=true; if(pending!==null){ var m=pending; pending=null; show(m); } };
img.onerror=function(){ ready=false; };

var gl=null, glok=false, prog=null, U={}, cw=0, ch=0, t0=0, tOn=0, lastDraw=0, front=0;
var VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
var FS=[
'#ifdef GL_FRAGMENT_PRECISION_HIGH','precision highp float;','#else','precision mediump float;','#endif',
'uniform vec2 uRes;uniform vec4 uMap;uniform float uT,uF;uniform sampler2D uN;',
'const vec2 VP=vec2(.482,.4575);',
'const float ZC=4.16,XA=-1.09,XB=1.29;',
'const float HM=.42;const int N=16;',
'float n3(vec3 x){vec3 p=floor(x),f=fract(x);f=f*f*(3.-2.*f);vec2 uv=(p.xy+vec2(37.,17.)*p.z)+f.xy;vec2 rg=texture2D(uN,(uv+.5)/256.).yx;return mix(rg.x,rg.y,f.z);}',
'float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n3(p);p=p*2.03+vec3(17.1,3.7,9.2);a*=.5;}return s/.9375;}',
'float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}',
'float dens(vec3 p,out float lit){',
'  float vj=VP.y+1./p.z;',
'  float xl=((.757-vj)/.28-VP.x)*p.z,xr=((1.-(.7535-vj)/.28)-VP.x)*p.z;',
'  float side=smoothstep(xl-.04,xl+.22,p.x)*smoothstep(xr+.04,xr-.22,p.x);',
'  float inx=step(XA,p.x)*step(p.x,XB);',
'  float occ=mix(1.-smoothstep(ZC+.35,ZC+.7,p.z),1.-smoothstep(ZC-.14,ZC-.01,p.z),inx);',
'  if(side*occ<.002){lit=0.;return 0.;}',
'  float zf=p.z+uT*.36;',
'  float edge=p.z+.7*(n3(vec3(p.x*.9,uT*.11,zf*.35))-.5);',
'  float zr=mix(ZC+.5,-1.2,uF*uF*(3.-2.*uF));',
'  float fr=smoothstep(zr-.05,zr+.75,edge);',
'  float head=exp(-pow((edge-zr-.55)/.5,2.))*(1.-smoothstep(.75,1.,uF));',
'  float cover=.62*n3(vec3(p.x*.6+3.,zf*.42,uT*.04))+.38*n3(vec3(p.x*1.5,zf*1.1,uT*.07+5.));',
'  float top=(cover-.28)*.5+.06*smoothstep(ZC-1.6,ZC,p.z)+.15*head;',
'  float veil=.12*(1.-smoothstep(.0,.05,p.y));',
'  if(top<.012){lit=.2;return veil*side*occ*fr;}',
'  float prof=1.-p.y/top;',
'  if(prof<-.3){lit=0.;return 0.;}',
'  vec3 q=vec3(p.x*2.6,p.y*5.-uT*.08,zf*2.2);',
'  q.xz+=.6*(vec2(n3(q*.4+vec3(0.,uT*.05,2.)),n3(q*.4+vec3(7.3,uT*.05,4.1)))-.5);',
'  float n=clamp((fbm(q+vec3(0.,uT*.07,0.))-.26)*2.1,0.,1.);',
'  float d=smoothstep(0.,.26,prof*.85-(1.-n)*.62+.05);',
'  lit=clamp(.25+.75*n,0.,1.)*mix(.7,1.,clamp(p.y/top,0.,1.));',
'  return max(d,veil)*side*occ*fr;}',
'void main(){',
'  vec2 f=vec2(gl_FragCoord.x/uRes.x,1.-gl_FragCoord.y/uRes.y);vec2 uv=uMap.xy+f*uMap.zw;',
'  float dv=uv.y-VP.y,du=uv.x-VP.x;vec3 C=vec3(0.);float T=1.;',
'  if(dv>.012){',
'    float sl=sqrt(du*du+dv*dv+1.)/dv*HM/float(N);',
'    float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));',
'    for(int i=0;i<N;i++){',
'      float h=HM*(1.-(float(i)+j)/float(N));float z=(1.-h)/dv;',
'      if(z>ZC+.7)continue;',
'      float lit;float d=dens(vec3(du*z,h,z),lit);',
'      if(d>.003){float a=1.-exp(-d*4.2*sl);',
'        vec3 col=mix(vec3(.56,.63,.74),vec3(.97,.982,1.),smoothstep(.1,.95,lit));',
'        C+=T*a*col;T*=1.-a;}',
'      if(T<.03)break;}}',
'  float A=1.-T;float dth=(hash(gl_FragCoord.yx+7.)-.5)/255.;',
'  gl_FragColor=vec4(C+dth*A,A);}'
].join('\n');
function sh(type,src){ var s=gl.createShader(type); gl.shaderSource(s,src); gl.compileShader(s); if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){ window.__hlRestErr=gl.getShaderInfoLog(s); return null; } return s; }
function initGL(){
  try{ gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,powerPreference:'low-power'}); }catch(e){ gl=null; }
  if(!gl) return false;
  var a=sh(gl.VERTEX_SHADER,VS), b=sh(gl.FRAGMENT_SHADER,FS); if(!a||!b) return false;
  prog=gl.createProgram(); gl.attachShader(prog,a); gl.attachShader(prog,b); gl.linkProgram(prog); if(!gl.getProgramParameter(prog,gl.LINK_STATUS)) return false;
  gl.useProgram(prog);
  var buf=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,buf); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  var loc=gl.getAttribLocation(prog,'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  ['uRes','uMap','uT','uF','uN'].forEach(function(k){ U[k]=gl.getUniformLocation(prog,k); });
  var n=256, r=new Uint8Array(n*n), px=new Uint8Array(n*n*4), s=1234567, i, x, y;
  for(i=0;i<n*n;i++){ s=(s*1664525+1013904223)>>>0; r[i]=s>>>24; }
  for(y=0;y<n;y++) for(x=0;x<n;x++){ i=y*n+x; px[i*4]=r[i]; px[i*4+1]=r[((y-17+n)%n)*n+((x-37+n)%n)]; px[i*4+3]=255; }
  var tx=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,tx); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,n,n,0,gl.RGBA,gl.UNSIGNED_BYTE,px);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);
  gl.uniform1i(U.uN,0); gl.clearColor(0,0,0,0);
  cv.addEventListener('webglcontextlost',function(e){ e.preventDefault(); glok=false; });
  return true; }
function sizeGL(){ var dpr=Math.min(window.devicePixelRatio||1,2), k=Math.min(.5*dpr,1100/Math.max(W,S));
  cw=Math.max(2,Math.round(W*k)); ch=Math.max(2,Math.round(S*k)); if(cv.width!==cw||cv.height!==ch){ cv.width=cw; cv.height=ch; } gl.viewport(0,0,cw,ch); }
function drawMist(now){
  if(!glok||now-lastDraw<30) return; lastDraw=now;
  var m=mapping(); front=Math.min(1,(now-tOn)/5200);
  gl.uniform2f(U.uRes,cw,ch); gl.uniform4f(U.uMap,m[0],m[1],m[2],m[3]); gl.uniform1f(U.uT,(now-t0)/1000); gl.uniform1f(U.uF,front);
  gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES,0,3); }
function tick(now){ raf=0; if(!running||!on||D.hidden) return; drawMist(now); raf=requestAnimationFrame(tick); }
function run(v){ running=!!v&&!still; if(!running||!on) return;
  if(gl===null){ glok=initGL(); if(!glok) gl=false; else t0=performance.now(); }
  if(glok){ measure(); sizeGL(); lastDraw=0; if(!raf) raf=requestAnimationFrame(tick); } }
function show(move){ if(!want) plate(); if(!ready){ pending=!!move; return; }
  if(on) return; on=true;
  if(move&&!still){ img.style.transition='none'; img.style.transform='scale('+(1/R.k).toFixed(4)+')'; void img.offsetWidth; img.style.transition=''; img.style.transform=''; }
  box.classList.add('on'); tOn=performance.now(); if(move) run(true); }
function hide(){ pending=null; if(!on) return; on=false; running=false; box.classList.remove('on'); if(glok) gl.clear(gl.COLOR_BUFFER_BIT); }
function resize(){ var w0=W, s0=S; if(want) plate(); else measure(); if(W===w0&&S===s0) return; if(glok&&on){ sizeGL(); lastDraw=0; } }
D.addEventListener('visibilitychange',function(){ if(!D.hidden&&running&&on&&glok&&!raf) raf=requestAnimationFrame(tick); });
return {arm:plate,show:show,hide:hide,run:run,resize:resize,on:function(){ return on||pending!==null; },
  state:function(){ return {on:on,ready:ready,file:want,set:SET,running:running,gl:glok,cv:[cw,ch],front:+front.toFixed(2),err:window.__hlRestErr||null}; }};
};
(function(){
'use strict';
var C={"base":"/mine-preview/client-v2-fixed/media/hl/ar/","v":"9fe0aecf","wide":"(min-width:820px) and (min-aspect-ratio:1/1)","plain":"\u0645\u0648\u064a\u0647","brand":"\u0645\u0627\u064a\u0646.","w":["\u062d\u0642\u0651\u062a\u064a.","\u0644\u0627\u060c \u062d\u0642\u0651\u062a\u064a."],"hex":["#6d2737","#8a8d8f","#f57eb6","#7474c1","#5cb8b2","#1f2d4f"],"dur":{"truck":4630},"ui":{"play":"\u062a\u0634\u063a\u064a\u0644","pause":"\u0625\u064a\u0642\u0627\u0641","replay":"\u0645\u0646 \u062c\u062f\u064a\u062f","card":"\u0628\u0637\u0627\u0642\u0629"},"rest":{"base":"/mine-preview/client-v2-fixed/media/hl/rest/","v":"15054e5b","k":1.0138,"t":[["t-1440.webp",1440],["t-1080.webp",1080]],"w":[["w-2520.webp",2520],["w-1680.webp",1680]]}}, D=document, root=D.documentElement, sec=D.getElementById('hl'); if(!sec) return;
var row=sec.querySelector('.hl-row'), cards=[].slice.call(row.querySelectorAll('.hl-card')), ctl=sec.querySelector('.hl-ctl');
if(!row||!ctl||!cards.length) return;
var dots=[].slice.call(ctl.querySelectorAll('.hl-dot')), btn=ctl.querySelector('.hl-play');
var N=cards.length, RTL=root.getAttribute('dir')==='rtl', still=matchMedia('(prefers-reduced-motion: reduce) and (max-width:0px)').matches, wideQ=matchMedia(C.wide), ME=2;
root.classList.add('hl-on');

function cl(x){return x<0?0:x>1?1:x;}
function seg(v,a,b){return cl((v-a)/(b-a));}
function io3(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;}
function back(t){var a=t-1;return 1+2.70158*a*a*a+1.70158*a*a;}
function mix(a,b,k){return a+(b-a)*k;}
function rnd(i){var s=Math.sin(i*12.9898+4.1)*43758.5453;return s-Math.floor(s);}

var BW=.38, BN=0, BP='M13.2 0H24.8Q26 0 26 1.2V6.5H25V7.2H26.4Q27.2 7.2 27.2 8Q27.2 8.8 26.4 8.8H25V10.5C31 12.5 35.5 17 36 25V27L35 29V51L36 53'+
  'Q37 57 35.3 61.5Q37 66 35.3 70Q37 74.5 35.3 78.5Q37 83 35.6 87L35.8 93Q36 100 30.5 100Q26.5 100 24.6 97.4Q22.5 100 19 100Q15.5 100 13.4 97.4Q11.5 100 7.5 100Q2 100 2.2 93L2.4 87'+
  'Q1 83 2.7 78.5Q1 74.5 2.7 70Q1 66 2.7 61.5Q1 57 2 53L3 51V29L2 27V25C2.5 17 7 12.5 13 10.5V8.8H11.6Q10.8 8.8 10.8 8Q10.8 7.2 11.6 7.2H13V6.5H12V1.2Q12 0 13.2 0Z';
function lvy(lv){ return 13+(100-lv)*.87; }
function disc(parent,hex){ var e=D.createElement('i'), id='hlb'+(BN++);
  e.innerHTML='<svg viewBox="0 0 38 100" focusable="false"><clipPath id="'+id+'"><path d="'+BP+'"/></clipPath><path class="k" d="'+BP+'"/><path class="o" d="'+BP+'"/>'+
    '<g clip-path="url(#'+id+')"><rect class="e" width="38" height="100"/><rect class="w" x="-131" width="300" height="300" transform="translate(0 13)"/>'+
    '<path class="r" d="M0 61.5H38M0 70H38M0 78.5H38M0 53H38M0 87H38M13.4 97.4V93.5M24.6 97.4V93.5M0 27H38"/>'+
    '<rect class="l" x="1" y="29" width="36" height="22"/><path class="p" d="M11 37.6H27M14.5 42H23.5"/>'+
    '<rect class="c" width="38" height="6.5"/><rect class="c" y="7.2" width="38" height="1.6"/><path class="n" d="M15 .8V5.7M17.7 .8V5.7M20.3 .8V5.7M23 .8V5.7"/><path class="s" d="'+BP+'"/></g></svg>';
  if(hex) e.style.setProperty('--c',hex);
  parent.appendChild(e); return {e:e,w:e.querySelector('.w'),tf:'',lv:100,r:0,on:false,me:false,vis:true}; }
function put(o,x,y,sx,sy,rot,vis,lv,t,on,me){ var e=o.e, tf, yl;
  if(vis!==o.vis){ o.vis=vis; e.style.visibility=vis?'':'hidden'; }
  if(!vis) return;
  rot=Math.round((rot||0)*10)/10;
  tf='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)'+(rot?
    ' rotate('+rot+'deg)':'')+((sx!==1||sy!==1)?' scale('+sx.toFixed(3)+','+sy.toFixed(3)+')':'');
  if(tf!==o.tf){ o.tf=tf; e.style.transform=tf; }
  lv=Math.round(lv*2)/2;
  if(lv!==o.lv||rot!==o.r){ o.lv=lv; o.r=rot; yl=lvy(lv).toFixed(1);
    o.w.setAttribute('transform','rotate('+(-rot)+' 19 '+yl+') translate(0 '+yl+')'); }
  if(on!==o.on){ o.on=on; e.classList.toggle('on',on); }
  if(me!==o.me){ o.me=me; e.classList.toggle('me',me); } }
function inner(field){ var e=D.createElement('div'); e.className='hl-in'; field.appendChild(e); return e; }
function six(fw,fh){ var cols=fw>=fh*1.25?6:3, rows=6/cols, d=Math.min(cols===6?240:170,fw*.8/(cols*BW*1.8),fh*.86/(rows*1.2)), sx=d*BW*1.8, sy=d*1.2, home=[], k;
  for(k=0;k<6;k++) home[k]=[(k%cols-(cols-1)/2)*sx,(Math.floor(k/cols)-(rows-1)/2)*sy-fh*.04];
  return {d:d,step:d*.86,home:home}; }
var PERM=[[0,1,2,3,4,5],[2,0,1,3,5,4],[4,2,0,5,1,3]];

var MAKE={
  lost:function(field){ var inn=inner(field), ds=[], L, k; for(k=0;k<6;k++) ds.push(disc(inn));
    return {dur:2200, layout:function(fw,fh){ L=six(fw,fh); field.style.setProperty('--d',L.d.toFixed(1)+'px'); },
      draw:function(t){ var kk=seg(t,.36,.94)*2, i0=Math.min(1,Math.floor(kk)), f=io3(cl(kk-i0));
        for(var k=0;k<6;k++){ var a=L.home[PERM[i0][k]], b=L.home[PERM[i0+1][k]];
          put(ds[k],mix(a[0],b[0],f),mix(a[1],b[1],f)-Math.sin(Math.PI*f)*(a===b?0:(k%2?1:-1))*L.step*.14,1,1,0,true,100,1,false,k===ME&&t>=.08&&t<.36); } }}; },

  waste:function(field){ var inn=inner(field), ds=[], n=18, d=60, grid=[], heap=[], k; for(k=0;k<18;k++) ds.push(disc(inn));
    return {dur:3000, layout:function(fw,fh){ var wide=fw>=fh*1.25, cols=wide?9:6, rows=wide?2:3, sx, sy, c, r, cells=[], order, per, by, bw;
        n=cols*rows; d=Math.min(wide?200:130,fw*.86/(cols*BW*1.55),fh*.8/(rows*1.14-.14)); bw=d*BW;    sx=bw*1.55; sy=d*1.14; field.style.setProperty('--d',d.toFixed(1)+'px');
        for(r=0;r<rows;r++) for(c=0;c<cols;c++){ var x=(c-(cols-1)/2)*sx, y=(r-(rows-1)/2)*sy; cells.push([x,y,x*x+y*y*2.25+rnd(r*cols+c+50)*sx*sx*.3]); }
        cells.sort(function(a,b){return a[2]-b[2];}); grid=cells;
        per=Math.max(3,Math.min(wide?7:6,Math.floor((fw-d)/(d*.56))+1)); order=[]; for(k=0;k<n;k++) order.push(k);
        order.sort(function(a,b){return grid[b][1]-grid[a][1]||grid[a][0]-grid[b][0];});
        for(r=0,c=0;c<n;r++){ var cnt=Math.max(2,per-r);
          by=order.slice(c,c+cnt).sort(function(a,b){return grid[a][0]-grid[b][0];}); c+=cnt;
          for(var q=0;q<by.length;q++) heap[by[q]]=[(q-(by.length-1)/2)*d*.56+(rnd(by[q]+9)-.5)*d*.1, fh/2-bw*.3-r*bw*.8, (rnd(by[q]+33)<.5?-1:1)*(90+(rnd(by[q]+21)-.5)*46)]; } },
      draw:function(t){ for(var k=0;k<18;k++){ if(k>=n){ put(ds[k],0,0,1,1,0,false,100,1,false,false); continue; }
          var g=grid[k], t0=k<6?-1:.04+(k-6)/(n-6)*.42, ap=k<6?1:seg(t,t0,t0+.06), h0=k<6?.05+k*.035:t0+.11, hh=io3(seg(t,h0,h0+.1)),
              f0=.66+rnd(k+3)*.12, fl=seg(t,f0,f0+.2), e=fl*fl, sc=ap<=0?0:ap>=1?1:back(ap);
          put(ds[k],mix(g[0],heap[k][0],e),mix(g[1],heap[k][1],e),sc,sc,heap[k][2]*e,ap>0,100-46*hh,1-hh,false,false); } }}; },

  home:function(field){ var inn=inner(field), o=disc(inn), w1=D.createElement('span'), w2=D.createElement('span'), d=120, amp=30,
        T=[[.12,0],[.24,-1],[.4,1],[.53,-.75],[.66,.75],[.78,-.4],[.88,.4],[1,0]];
    w1.className='hl-w'; w2.className='hl-w'; w1.textContent=C.w[0]; w2.textContent=C.w[1]; field.appendChild(w1); field.appendChild(w2);
    function tug(t){ if(t<=T[0][0]||t>=1) return 0; for(var k=1;k<T.length;k++) if(t<T[k][0]) return mix(T[k-1][1],T[k][1],io3((t-T[k-1][0])/(T[k][0]-T[k-1][0]))); return 0; }
    return {dur:2400, layout:function(fw,fh){ var room, fs, off, tall=fw<fh*1.25, cy=-fh*.04, bw;
        [w1,w2].forEach(function(w){ w.style.left=w.style.right=w.style.top=w.style.marginTop=''; });
        if(tall){
          fs=RTL?28:31; d=Math.min(230,fh-fs*5.6,fw*1.1); bw=d*BW; amp=bw*.62; field.style.setProperty('--d',d.toFixed(1)+'px'); w1.style.fontSize=w2.style.fontSize=fs+'px';
          off='calc(50% + '+(bw*.1).toFixed(1)+'px)';
          if(RTL){ w1.style.left=off; w2.style.right=off; } else { w1.style.right=off; w2.style.left=off; }
          w1.style.top='calc(50% + '+(cy-d/2-fs*1.9).toFixed(1)+'px)'; w2.style.top='calc(50% + '+(cy+d/2+fs*.75).toFixed(1)+'px)'; w1.style.marginTop=w2.style.marginTop='0'; }
        else {
          d=Math.min(320,fh*.72); bw=d*BW; amp=bw*.7; room=fw/2-bw/2-amp-d*.07-34; field.style.setProperty('--d',d.toFixed(1)+'px');
          fs=Math.min(RTL?42:46,room/(RTL?3.1:3.6)); w1.style.fontSize=w2.style.fontSize=fs.toFixed(1)+'px';
          for(var g=0;g<8&&Math.max(w1.offsetWidth,w2.offsetWidth)>room;g++){ fs*=.92; w1.style.fontSize=w2.style.fontSize=fs.toFixed(1)+'px'; }
          off='calc(50% + '+(bw/2+amp+d*.07+26).toFixed(1)+'px)';
          if(RTL){ w1.style.left=off; w2.style.right=off; } else { w1.style.right=off; w2.style.left=off; }
          w1.style.marginTop=w2.style.marginTop=(cy-fs*.6).toFixed(1)+'px'; }
        this.fh=fh; },
      draw:function(t){ var tv=tug(t)*(RTL?-1:1), p=Math.abs(tv)*.1;
        put(o,tv*amp,-(this.fh||0)*.04,1+p,1-p*.4,tv*7,true,100,1,false,false);
        w1.classList.toggle('on',t>=.1); w2.classList.toggle('on',t>=.22); }}; },

  answer:function(field){ var inn=inner(field), ds=[], L, k; for(k=0;k<6;k++) ds.push(disc(inn,C.hex[k]));
    return {dur:2000, layout:function(fw,fh){ L=six(fw,fh); field.style.setProperty('--d',L.d.toFixed(1)+'px'); },
      draw:function(t){ for(var k=0;k<6;k++){ var t0=.1+k*.11, s=1+.13*Math.sin(Math.PI*seg(t,t0,t0+.16)); put(ds[k],L.home[k][0],L.home[k][1],s,s,0,true,100,1,t>=t0,false); } }}; }
};

var items=cards.map(function(el,i){ var k=el.getAttribute('data-k'), v=el.querySelector('.hl-media video'), field=el.querySelector('.hl-field'), a=field&&MAKE[k]?MAKE[k](field):null;
  return {el:el,i:i,k:k,v:v,field:field,a:a,x:el.classList.contains('hl-cine'),dur:v?C.dur[k]:a?a.dur:0,at:0,src:'',set:'',noplay:false,
    rest:v&&C.rest&&window.__hlRest?window.__hlRest(el.querySelector('.hl-media'),C.rest,wideQ,still):null}; });
function layout(){ items.forEach(function(c){ if(!c.a) return; var w=c.field.clientWidth, h=c.field.clientHeight; if(!(w>0&&h>0)) return; c.ok=true; c.a.layout(w,h); c.a.draw(c.at/c.dur); }); }
var near=false;
function arm(c){ if(c&&c.x){ if(window.__cine) window.__cine.arm(); return; } if(!c||!c.v) return; if(c.rest) c.rest.arm(); if(still||c.noplay) return;
  var set=wideQ.matches?'w':'t', s=C.base+c.k+'-'+set+'.mp4?v='+C.v; if(c.src!==s){ c.src=s; c.set=set; c.v.preload='auto'; c.v.src=s; } }
function other(c){ var pic=c.el.querySelector('picture'), so=pic&&pic.querySelector('source'), im=pic&&pic.querySelector('img');
  if(c.rest&&near) c.rest.show(false);
  if(!pic||c.swapped) return; c.swapped=true; so.srcset=pic.getAttribute('data-alt-w'); im.src=pic.getAttribute('data-alt-t'); }
function playFilm(c,fromStart){ arm(c); if(!c.src) { other(c); return; }
  if(fromStart){ if(c.rest) c.rest.hide(); try{ c.v.currentTime=0; }catch(e){} }
  c.v.onended=function(){ if(c.rest) c.rest.show(true); };
  c.v.onplaying=function(){ c.el.classList.add('live'); };
  var pr=c.v.play(); if(pr&&pr.catch) pr.catch(function(){ c.noplay=true; c.v.removeAttribute('src'); c.v.load(); other(c); }); }
if(still) items.forEach(function(c){ if(c.v) other(c); else c.at=c.dur; });

var cur=0, state='paused', auto=!still, seen=false, inView=false, elapsed=0, raf=0, last=0, slide=null, started=-1, settle=0;
function pad(){ return parseFloat(getComputedStyle(row).paddingInlineStart)||0; }
function offset(i){ var cr=cards[i].getBoundingClientRect(), rr=row.getBoundingClientRect(), p=pad(); return RTL?cr.right-rr.right+p:cr.left-rr.left-p; }
function nearest(){ var b=0, bd=1e9; for(var i=0;i<N;i++){ var d=Math.abs(offset(i)); if(d<bd){ bd=d; b=i; } } return b; }
function hold(i){ var c=items[i]; return c.v?c.dur+700:c.x?3700:c.dur+800; }
function paint(){ for(var i=0;i<N;i++){ var on=i===cur; dots[i].classList.toggle('on',on); if(on) dots[i].setAttribute('aria-current','true'); else dots[i].removeAttribute('aria-current');
    dots[i].style.setProperty('--p',on?(state==='playing'?cl(elapsed/hold(cur)):1).toFixed(3):0); } }
function setState(s){ state=s; ctl.setAttribute('data-state',s); btn.setAttribute('aria-label',s==='playing'?C.ui.pause:s==='ended'?C.ui.replay:C.ui.play); paint(); kick(); }
function start(i){ var c=items[i]; started=i; if(!inView) return;
  if(c.v){ if(!still) playFilm(c,true); } else if(c.a&&!still){ c.at=0; if(c.ok) c.a.draw(0); } else if(c.x&&window.__cine) window.__cine.show(true);
  arm(items[i+1]); kick(); }
function leave(i){ var c=items[i]; if(c.x){ if(window.__cine) window.__cine.rest(); } else if(c.v){ try{ c.v.pause(); }catch(e){} if(c.rest) c.rest.run(false); } else if(c.a&&c.at>0&&c.at<c.dur){ c.at=c.dur; if(c.ok) c.a.draw(1); } }
function setCur(i){ if(i===cur) return; leave(cur); cur=i; elapsed=0; started=-1; paint(); }
function go(i,user){ i=i<0?0:i>N-1?N-1:i; if(user&&state!=='paused') setState('paused');
  var from=row.scrollLeft, to=from+offset(i); setCur(i); if(!user&&state==='playing') paint();
  if(Math.abs(to-from)<2){ if(started!==i) start(i); return; }
  if(still){ row.scrollLeft=to; start(i); return; }
  row.classList.add('hl-auto'); slide={from:from,to:to,t0:performance.now(),dur:Math.min(780,460+Math.abs(to-from)*.32)}; kick(); }
function stopSlide(){ if(slide){ slide=null; row.classList.remove('hl-auto'); } }
function tick(now){ raf=0; var dt=Math.min(100,now-last||16), busy=false; last=now;
  if(slide){ var k=cl((now-slide.t0)/slide.dur); row.scrollLeft=mix(slide.from,slide.to,io3(k)); busy=true;
    if(k>=1){ stopSlide(); if(started!==cur) start(cur); } }
  if(inView&&!D.hidden){ var c=items[cur];
    if(c.a&&c.ok&&started===cur&&c.at<c.dur){ c.at=Math.min(c.dur,c.at+dt); c.a.draw(c.at/c.dur); busy=true; }
    if(state==='playing'&&!slide){ elapsed+=dt; busy=true;
      if(elapsed>=hold(cur)){ if(cur<N-1) go(cur+1,false); else { setState('ended'); } }
      else dots[cur].style.setProperty('--p',cl(elapsed/hold(cur)).toFixed(3)); } }
  if(busy&&!raf) raf=requestAnimationFrame(tick); }
function kick(){ if(!raf){ last=performance.now(); raf=requestAnimationFrame(tick); } }

function hands(){ stopSlide(); if(state==='playing') setState('paused'); }
row.addEventListener('touchstart',hands,{passive:true});
row.addEventListener('pointerdown',function(e){ if(e.pointerType!=='mouse') hands(); },{passive:true});
row.addEventListener('wheel',function(e){ if(Math.abs(e.deltaX)>Math.abs(e.deltaY)) hands(); },{passive:true});
row.addEventListener('scroll',function(){ if(slide) return; var i=nearest(); if(i!==cur){ if(state==='ended') setState('paused'); setCur(i); }
  clearTimeout(settle); settle=setTimeout(function(){ if(!slide&&started!==cur) start(cur); },160); },{passive:true});
cards.forEach(function(el,i){ el.addEventListener('click',function(e){ if(i!==cur){ e.stopPropagation(); go(i,true); } },true); });
dots.forEach(function(b,i){ b.addEventListener('click',function(){ if(i===cur){ hands(); start(i); } else go(i,true); }); });
btn.addEventListener('click',function(){
  if(state==='playing') setState('paused');
  else if(state==='ended'){ elapsed=0; setState('playing'); if(cur===0) start(0); else go(0,false); }
  else { auto=true; setState('playing'); } });

function view(v){ if(v===inView) return; inView=v;
  if(v){ if(!seen){ seen=true; if(auto) setState('playing'); }
    var c=items[cur]; if(started!==cur) start(cur); else if(c.x){ if(window.__cine) window.__cine.show(false); } else if(c.rest&&c.rest.on()) c.rest.run(true); else if(c.v&&!c.v.ended&&c.v.paused&&!still&&c.src) playFilm(c,false); kick(); }
  else { stopSlide(); var c2=items[cur]; if(c2.v){ try{ c2.v.pause(); }catch(e){} if(c2.rest) c2.rest.run(false); } } }
if(window.IntersectionObserver){
  new IntersectionObserver(function(es){ view(es[es.length-1].intersectionRatio>=.5); },{threshold:[0,.5,1]}).observe(row);
  new IntersectionObserver(function(es){ if(es[es.length-1].isIntersecting){ near=true; arm(items[0]); items.forEach(function(c){ if(c.rest&&(still||c.noplay)) c.rest.show(false); }); var cp=sec.querySelector('.cine-poster'); if(cp) cp.loading='eager'; } },{rootMargin:'55% 0px'}).observe(sec);
} else { seen=true; view(true); }
D.addEventListener('visibilitychange',function(){ if(!D.hidden) kick(); });

var rsz=0;
function reshape(){ var set=wideQ.matches?'w':'t'; items.forEach(function(c){ if(!c.v||!c.src||c.set===set) return;
    var done=c.v.ended||(c.rest&&c.rest.on()); try{ c.v.pause(); }catch(e){} c.el.classList.remove('live'); c.src=''; c.set=''; c.v.removeAttribute('src'); c.v.load();
    if(done){ if(c.rest) c.rest.show(false); else other(c); } else if(c.i===cur&&inView&&started===cur) start(cur); }); }
function resize(){ layout(); items.forEach(function(c){ if(c.rest) c.rest.resize(); }); reshape(); if(!slide){ var o=offset(cur); if(Math.abs(o)>1) row.scrollLeft+=o; } }
addEventListener('resize',function(){ clearTimeout(rsz); rsz=setTimeout(resize,80); });
if(window.ResizeObserver) new ResizeObserver(function(){ clearTimeout(rsz); rsz=setTimeout(resize,80); }).observe(row);
if(D.fonts&&D.fonts.ready) D.fonts.ready.then(layout);
layout(); paint();
window.__hl={items:items,go:go,state:function(){ return {cur:cur,state:state,inView:inView,elapsed:Math.round(elapsed),started:started,slide:!!slide,
  films:items.filter(function(c){return c.v;}).map(function(c){ return {k:c.k,src:c.src.split('/').pop(),t:+c.v.currentTime.toFixed(2),paused:c.v.paused,ended:c.v.ended,noplay:c.noplay,set:c.set,rest:c.rest?c.rest.state():null}; })}; }};
})();
