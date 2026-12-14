
(function(){
var X=[0.0936, 0.2562, 0.4186, 0.5811, 0.7435, 0.9061],W=0.1625,D=document;
function watch(el,th,cb){if(!('IntersectionObserver' in window)){cb(true);return;}
  new IntersectionObserver(function(es){cb(es[0].isIntersecting);},{threshold:th}).observe(el);}
var p1=D.querySelector('.idea-s[data-k="a"] .idea-pic');
if(p1&&p1.animate){
  var src=p1.querySelector(':scope>.idea-img'),b1=[];
  for(var i=0;i<6;i++){var b=D.createElement('div'),l=D.createElement('div'),left=X[i]-W/2;b.className='idea-b';l.className='idea-l';
    b.style.left=(left*100)+'%';b.style.width=(W*100)+'%';b.style.setProperty('--iw',(100/W)+'%');b.style.setProperty('--il',(-left/W*100)+'%');
    var c=src.cloneNode(true);c.querySelectorAll('img').forEach(function(m){m.alt='';m.setAttribute('aria-hidden','true');m.loading='eager';});
    l.appendChild(c);b.appendChild(l);p1.appendChild(b);b1.push(b);}
  p1.classList.add('live');
  var at=[0,1,2,3,4,5],seen=false,busy=false,tm=0,last=-1;
  var move=function(k,from,to){return b1[k].animate([{transform:'translateX('+((from-k)*100)+'%)'},{transform:'translateX('+((to-k)*100)+'%)'}],
    {duration:620,easing:'cubic-bezier(.65,0,.35,1)',fill:'forwards'});};
  var step=function(){tm=0;if(!seen||D.hidden){busy=false;return;}busy=true;
    var s;do{s=Math.floor(Math.random()*5);}while(s===last);last=s;
    var x=at[s],y=at[s+1];b1[x].style.zIndex=2;b1[y].style.zIndex=1;
    move(x,s,s+1);move(y,s+1,s).onfinish=function(){at[s]=y;at[s+1]=x;tm=setTimeout(step,260);};};
  var go=function(){if(seen&&!D.hidden&&!busy&&!tm)tm=setTimeout(step,450);};
  watch(p1,.35,function(v){seen=v;go();});D.addEventListener('visibilitychange',go);
}
})();
