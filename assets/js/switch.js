// The header name doubles as a menu between the two versions of the site.
(()=>{const sw=document.querySelector('.sw'),btn=sw.querySelector('.sw-btn');let t;
const set=o=>{clearTimeout(t);sw.classList.toggle('open',o);btn.setAttribute('aria-expanded',o)};
let hovered=0;
sw.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=Date.now();set(true)}});
sw.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')t=setTimeout(()=>set(false),220)});
// a click right after hovering keeps the menu open instead of closing it again
btn.addEventListener('click',()=>set(Date.now()-hovered<600?true:!sw.classList.contains('open')));
addEventListener('click',e=>{if(!sw.contains(e.target))set(false)});
sw.addEventListener('keydown',e=>{if(e.key==='Escape'){set(false);btn.focus()}e.stopPropagation()});
sw.addEventListener('focusout',e=>{if(!sw.contains(e.relatedTarget)&&!sw.matches(':hover'))set(false)});
})();
