
(function(){var cols=document.querySelector('.foot-cols');if(!cols)return;
var mq=matchMedia('(max-width:820px)');
var ch='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 6l4.5 4.5L12.5 6"/></svg>';
[].forEach.call(cols.children,function(d,i){var h=d.querySelector('h2'),u=d.querySelector('ul');if(!h||!u||h.querySelector('.fm-b'))return;
  if(!u.id)u.id='fm-l'+i;
  var b=document.createElement('button');b.type='button';b.className='fm-b';b.setAttribute('aria-controls',u.id);
  b.innerHTML='<span>'+h.innerHTML+'</span>'+ch;h.innerHTML='';h.appendChild(b);
  function set(on){d.classList.toggle('fm-open',on);b.setAttribute('aria-expanded',on?'true':'false');
    u.style.maxHeight=mq.matches?(on?u.scrollHeight+'px':'0px'):'';}
  b.addEventListener('click',function(){if(mq.matches)set(!d.classList.contains('fm-open'));});
  set(false);
  (mq.addEventListener?mq.addEventListener('change',function(){set(false);}):mq.addListener(function(){set(false);}));
});})();
