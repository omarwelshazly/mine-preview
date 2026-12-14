(function(){var D=document,line=D.querySelector('.legal-l'),box=D.querySelector('.legal .marks');if(!line||!box||!window.MutationObserver)return;
  function sync(){['cr','vat'].forEach(function(k){var s=line.querySelector('[data-sl="'+k+'"]'),n=box.querySelector('[data-mk="'+k+'"] .mk-n');if(!s||!n)return;
    var m=s.textContent.match(/[0-9\u0660-\u0669]{6,}/);if(m&&n.textContent!==m[0])n.textContent=m[0];});}
  new MutationObserver(sync).observe(line,{childList:true,subtree:true,characterData:true});sync();})();
