/* p3-vv: on iPhone the keyboard shrinks the visible area; keep the open cart drawer fitted to what is visible */
(function(){var vv=window.visualViewport,d=document.getElementById('drawer');if(!vv||!d)return;
function fit(){if(document.body.classList.contains('cart-open')&&vv.height<document.documentElement.clientHeight-1){d.style.top=vv.offsetTop+'px';d.style.bottom='auto';d.style.height=vv.height+'px';}else{d.style.top=d.style.bottom=d.style.height='';}}
vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit);new MutationObserver(fit).observe(document.body,{attributes:true,attributeFilter:['class']});})();
