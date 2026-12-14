
(function(){var n=document.getElementById('nav');if(!n)return;var t=0;
function f(){t=0;n.classList.toggle('nav-sc',(window.scrollY||0)>2);}
f();addEventListener('scroll',function(){if(!t){t=requestAnimationFrame(f);}},{passive:true});})();
(function(){var h=document.documentElement;h.classList.add('pt');
addEventListener('pointerdown',function(){h.classList.add('pt');},true);
addEventListener('keydown',function(e){if(e.key==='Tab')h.classList.remove('pt');},true);})();
