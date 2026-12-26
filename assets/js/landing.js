// Scales each scene to its half, and wakes the side under the pointer or keyboard focus.
(()=>{const sides=[...document.querySelectorAll('.side')],seam=document.querySelector('.seam'),touch=matchMedia('(hover:none)').matches;
const fit=()=>sides.forEach(s=>{const w=s.clientWidth,h=s.clientHeight;
  // fill the panel, but never crop the object in the middle or push it under the caption
  s.querySelector('.stage').style.setProperty('--s',Math.min(Math.max(w/900,h/1000),w/620,(h-90)/520))});
const line=()=>{const tall=innerWidth<=760;seam.style.setProperty('--seam',(tall?sides[0].offsetHeight:sides[0].offsetWidth)+'px');fit()};
new ResizeObserver(line).observe(sides[0]);addEventListener('resize',line);line();
// touch screens have no hover, so both scenes stay alive there
const wake=s=>sides.forEach(x=>x.classList.toggle('live',x===s));
if(touch){sides.forEach(s=>s.classList.add('live'));return}
sides.forEach(s=>{s.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')wake(s)});s.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')wake()});
  s.addEventListener('focus',()=>{if(s.matches(':focus-visible'))wake(s)});s.addEventListener('blur',()=>wake())});
})();
