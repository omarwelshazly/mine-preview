(function(){
var box=document.getElementById('cine');if(!box)return;
var P={"CS":3.0,"vw":720,"vh":1280,"focusY":0.5,"first":2,"base":"/mine-preview/client-v2-fixed/media/cine/","mv":"5eb9c396","models":[{"src":[[0.0,0.0],[0.15,0.0],[0.3,0.0],[0.45,0.0],[0.6,0.0],[0.75,0.0],[0.9,0.0],[1.0,0.0],[0.594728,0.562358],[0.893552,0.114888]],"hp":0.03187863503684014,"band":[0.55,0.85],"gate":[0.012,0.035],"c":[{"w":[[0.041408,-0.020118],[-0.002695,0.001309],[0.022903,-0.011128],[0.027152,-0.013192],[0.036151,-0.017564],[-0.19368,0.094101],[-0.624354,0.303347],[-0.192054,0.093311],[-0.227266,0.110419],[1.112434,-0.540484],[-0.007495,0.003641],[1.000806,-0.000392],[-0.311802,0.497195]],"dh":0.1284237873906085},{"w":[[0.007358,0.007063],[-0.000479,-0.00046],[0.00407,0.003907],[0.004825,0.004631],[0.006424,0.006166],[-0.034415,-0.033035],[-0.110942,-0.106494],[-0.034126,-0.032758],[-0.040383,-0.038764],[0.197669,0.189744],[-0.001332,-0.001278],[1.000143,0.000138],[0.087746,0.038048]],"dh":-2.186686078853697},{"w":[[-0.005891,-0.042535],[0.000383,0.002768],[-0.003259,-0.023527],[-0.003863,-0.027891],[-0.005144,-0.037135],[0.027557,0.198952],[0.088832,0.641348],[0.027325,0.197281],[0.032335,0.233452],[-0.158276,-1.142713],[0.001066,0.007699],[0.999885,-0.000828],[0.243214,0.760235]],"dh":-0.1704412581438355},{"w":[[0.013729,-0.026337],[-0.000893,0.001714],[0.007594,-0.014567],[0.009002,-0.01727],[0.011986,-0.022993],[-0.064215,0.123187],[-0.207006,0.397111],[-0.063676,0.122153],[-0.075351,0.144549],[0.368831,-0.707546],[-0.002485,0.004767],[1.000267,-0.000513],[0.012987,0.570164]],"dh":-1.3885863692055531},{"w":[[-0.003493,-0.015449],[0.000227,0.001005],[-0.001932,-0.008545],[-0.002291,-0.01013],[-0.00305,-0.013488],[0.01634,0.07226],[0.052674,0.232938],[0.016203,0.071653],[0.019173,0.08479],[-0.093851,-0.415035],[0.000632,0.002796],[0.999932,-0.000301],[0.215075,0.442402]],"dh":-3.003056424869911},{"w":[[0.051519,-0.006114],[-0.003353,0.000398],[0.028496,-0.003382],[0.033783,-0.004009],[0.044979,-0.005337],[-0.240976,0.028595],[-0.776818,0.092181],[-0.238953,0.028355],[-0.282763,0.033554],[1.384085,-0.164242],[-0.009325,0.001107],[1.001003,-0.000119],[-0.430452,0.332862]],"dh":-1.6760739278983436}]}],"segs":[[0.0,12.583,0,1]],"auto":false,"demo":true,"wide":{"vw":1920,"vh":1080,"ox":0.21875,"sx":0.5625,"files":["wide-1080.mp4","wide-2160.mp4"]}},NAMES=["\u0639\u0646\u0627\u0628\u064a", "\u0641\u0636\u064a", "\u0648\u0631\u062f\u064a", "\u0628\u0646\u0641\u0633\u062c\u064a", "\u062a\u064a\u0641\u0627\u0646\u064a", "\u0643\u062d\u0644\u064a"];
var cv=box.querySelector('canvas'),v=box.querySelector('video'),word=box.querySelector('.cine-w'),dots=box.querySelector('.cine-dots'),sup=box.querySelector('.cine-sup');
var btns=[].slice.call(dots.querySelectorAll('button'));
var reduce=matchMedia('(prefers-reduced-motion: reduce) and (max-width:0px)').matches;
var CARD=!!box.closest('.hl-card');
var cur=P.first,auto=!reduce&&P.auto!==false,picked=false,demo=!reduce&&!!P.demo,swiped=false,visible=true,ready=false,M=-2,segI=-1;
function press(i){btns.forEach(function(b,j){b.setAttribute('aria-checked',j===i?'true':'false');b.tabIndex=j===i?0:-1;});}
function say(i){word.classList.add('out');setTimeout(function(){word.textContent=NAMES[i];word.classList.remove('out');},120);}
var gl=null;try{gl=cv.getContext('webgl',{alpha:false,antialias:false,premultipliedAlpha:false});}catch(e){}
function noGL(){box.classList.add('no-gl');gl=null;demo=false;}
var NS=P.models.length?P.models[0].src.length:10,loc={},tex;
var FS=[
'precision highp float;',
'uniform sampler2D T;uniform vec2 R;uniform vec4 Q,RC;uniform float CS,E,G,HP;uniform vec2 HB,CG;',
'uniform vec2 X['+NS+'];uniform vec2 A['+(NS+3)+'];uniform float DA;',
'vec3 lin(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));}',
'vec3 enc(vec3 c){c=clamp(c,0.,1.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}',
'vec3 lab(vec3 c){vec3 l=mat3(.4122214708,.2119034982,.0883024619,.5363325363,.6806995451,.2817188376,.0514459929,.1073969566,.6299787005)*c;',
' l=pow(max(l,0.),vec3(1./3.));return mat3(.2104542553,1.9779984951,.0259040371,.7936177850,-2.4285922050,.7827717662,-.0040720468,.4505937099,-.8086757660)*l;}',
'vec3 unlab(vec3 c){vec3 l=mat3(1.,1.,1.,.3963377774,-.1055613458,-.0894841775,.2158037573,-.0638541728,-1.2914855480)*c;l=l*l*l;',
' return mat3(4.0767416621,-1.2684380046,-.0041960863,-3.3077115913,2.6097574011,-.7034186147,.2309699292,-.3413193965,1.7076147010)*l;}',
'vec2 tps(vec2 x){vec2 y=A['+NS+']+A['+(NS+1)+']*x.x+A['+(NS+2)+']*x.y;for(int i=0;i<'+NS+';i++){vec2 d=x-X[i];float r=dot(d,d);if(r>1e-12)y+=A[i]*(.5*r*log(r));}return y;}',
'float hz(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453)-.5;}',
'void main(){vec2 px=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 uv=(px-Q.xy)/Q.zw;',
' if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.){gl_FragColor=vec4(0.,0.,0.,1.);return;}',
' vec3 c=texture2D(T,uv).rgb;vec3 o=c;',
' if(G>.5){vec3 l=lab(lin(c));float L=l.x,C=length(l.yz),h=atan(l.z,l.y+1e-9);',
'  float d=h-HP;d=abs(atan(sin(d),cos(d)));',
'  float g=smoothstep(CG.x,CG.y,C)*(1.-smoothstep(HB.x,HB.y,d));',
'  g*=smoothstep(RC.x-.02,RC.x,uv.x)*(1.-smoothstep(RC.z,RC.z+.02,uv.x))*smoothstep(RC.y-.02,RC.y,uv.y)*(1.-smoothstep(RC.w,RC.w+.02,uv.y));',
'  if(g>0.){vec2 y=tps(vec2(L,C*CS));float C2=max(y.y/CS,0.),h2=h+DA;o=mix(c,enc(unlab(vec3(y.x,C2*cos(h2),C2*sin(h2)))),g);}}',
' float e=E>0.?smoothstep(0.,E,uv.x)*smoothstep(1.,1.-E,uv.x):1.;',
' gl_FragColor=vec4((o+hz(px)/255.)*e,1.);}'
].join('\n');
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o;}
if(gl){try{
  var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw gl.getProgramInfoLog(pr);gl.useProgram(pr);
  var bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  var pa=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(pa);gl.vertexAttribPointer(pa,2,gl.FLOAT,false,0,0);
  ['T','R','Q','RC','CS','E','G','HP','HB','CG','X','A','DA'].forEach(function(n){loc[n]=gl.getUniformLocation(pr,n);});
  tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.uniform1f(loc.CS,P.CS);gl.uniform1f(loc.G,0.);
}catch(e){noGL();}}else noGL();
function load(m){
  if(!gl)return;
  var inDemo=demo&&segI>=0&&P.segs[segI][3];
  if(m<0||(P.auto===false&&!picked&&!inDemo)){gl.uniform1f(loc.G,0.);if(m<0)M=m;return;}
  var md=P.models[m];
  if(m!==M){gl.uniform2fv(loc.X,new Float32Array([].concat.apply([],md.src)));gl.uniform1f(loc.HP,md.hp);
    var b=md.band||[.55,.85],g=md.gate||[.012,.035],r=md.rect||[-1,-1,2,2];
    if(WIDE&&md.rect)r=[P.wide.ox+P.wide.sx*r[0],r[1],P.wide.ox+P.wide.sx*r[2],r[3]];
    gl.uniform2f(loc.HB,b[0],b[1]);gl.uniform2f(loc.CG,g[0],g[1]);gl.uniform4f(loc.RC,r[0],r[1],r[2],r[3]);M=m;}
  var c=md.c[cur];gl.uniform2fv(loc.A,new Float32Array([].concat.apply([],c.w)));gl.uniform1f(loc.DA,c.dh);gl.uniform1f(loc.G,1.);
}
var FOC=P.focus||{last:.68},fy=P.focusY;
var WIDE=!!(P.wide&&innerWidth>innerHeight);
function focusFor(q){if(WIDE)return;var f=(q===P.segs.length-1&&FOC.last!=null)?FOC.last:(FOC[q]!=null?FOC[q]:P.focusY);if(f!==fy){fy=f;layout();}}
function layout(){
  if(!gl)return;var dpr=Math.min(2,devicePixelRatio||1),W=box.clientWidth,H=box.clientHeight;
  cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
  var vw=WIDE?P.wide.vw:P.vw,vh=WIDE?P.wide.vh:P.vh,s=Math.max(W/vw,H/vh);
  var w=vw*s,h=vh*s,x=(W-w)/2,y=(H-h)*fy;
  gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(loc.R,cv.width,cv.height);gl.uniform4f(loc.Q,x*dpr,y*dpr,w*dpr,h*dpr);
  gl.uniform1f(loc.E,w<W-2?.16:0.);
}
addEventListener('resize',layout);layout();
var big=innerWidth>820&&Math.max(innerWidth,innerHeight)*(devicePixelRatio||1)>1000;
var SRC=P.base+(WIDE?P.wide.files[innerWidth*(devicePixelRatio||1)>2200?1:0]:(big?'loop-1080.mp4':'loop-720.mp4'))+'?v='+P.mv;
var cardOn=!CARD;
function play(){if(!cardOn)return;if(!v.src){v.src=SRC;}var p=v.play();if(p&&p.catch)p.catch(function(){});}
if('IntersectionObserver' in window){var near=new IntersectionObserver(function(es){if(es[0].isIntersecting){near.disconnect();if(!v.src)v.src=SRC;}},{rootMargin:'350px 0px'});near.observe(box);}else if(!reduce)play();
function segAt(t){for(var q=0;q<P.segs.length;q++){var s=P.segs[q];if(t>=s[0]-.03&&t<s[1]+.01)return q;}return P.segs.length-1;}
function frame(){
  if(gl&&visible&&v.readyState>=2){
    try{gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,v);
      if(!ready){ready=true;box.classList.add('on');}}catch(e){noGL();}
    if(gl){
      var q=segAt(v.currentTime),s=P.segs[q];
      if(q!==segI){
        var prev=segI>=0?P.segs[segI]:null;segI=q;focusFor(q);
        if(auto&&s[2]>=0&&prev&&prev[2]!==s[2]){cur=(cur+1)%6;press(cur);say(cur);}
        if(sup)sup.classList.toggle('on',!!s[3]);
        box.classList.toggle('col',s[2]>=0);
        if(!picked&&prev&&prev[3]&&!s[3]&&cur!==P.first){cur=P.first;press(cur);say(cur);}
        load(s[2]);
      }
      if(demo&&!picked&&s[3]){var k=Math.min(5,Math.floor((v.currentTime-s[0])/(CARD?.55:(s[1]-s[0])/6))),
        c=(P.first+Math.max(0,k))%6;
        if(c!==cur){cur=c;press(c);say(c);load(s[2]);}}
      if(ready)gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    }
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
function pick(i){
  var was=picked;picked=true;box.classList.add('picked');
  if(i!==cur||!was){cur=i;press(i);say(i);if(segI>=0)load(P.segs[segI][2]);}
  if(segI>=0&&P.segs[segI][2]<0&&v.readyState>=1){for(var q=0;q<P.segs.length;q++)if(P.segs[q][3]){var to=P.segs[q][0]+.02;
    if(v.seekable.length&&v.seekable.end(v.seekable.length-1)>=to){try{v.currentTime=to;}catch(e){}if(!reduce)play();}break;}}
}
var sx=null,sy=0;
box.addEventListener('touchstart',function(e){if(CARD||e.target.closest('button')){sx=null;return;}sx=e.touches[0].clientX;sy=e.touches[0].clientY;},{passive:true});
box.addEventListener('touchend',function(e){if(sx===null)return;var t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;sx=null;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5){swiped=true;auto=false;pick((cur+(dx<0?1:5))%6);}},{passive:true});
box.addEventListener('click',function(e){if(e.target.closest('button,a'))return;if(swiped){swiped=false;return;}auto=false;pick((cur+1)%6);});
btns.forEach(function(b,i){b.addEventListener('click',function(){auto=false;pick(i);});
  b.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();auto=false;var j=(i+d+6)%6;pick(j);btns[j].focus();});});
press(cur);
if('IntersectionObserver' in window)new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible){if(!reduce)play();}else v.pause();},{threshold:0}).observe(box);
document.addEventListener('visibilitychange',function(){if(document.hidden)v.pause();else if(visible&&!reduce)play();});
window.__cine={arm:function(){if(!v.src)v.src=SRC;},
  show:function(fromStart){cardOn=true;if(reduce)return;if(fromStart&&!picked&&v.src&&v.readyState>=1&&v.seekable.length){try{v.currentTime=0;}catch(e){}}if(visible)play();},
  rest:function(){cardOn=false;v.pause();}};
})();
