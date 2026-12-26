// Flourishes for both versions; nothing here is needed to read the site.
(()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(tag,props)=>Object.assign(document.createElement(tag),props);
const replay=(node,cls)=>{node.classList.remove(cls);void node.offsetWidth;node.classList.add(cls)};

const content=document.querySelector('#content');
if(content){ // wiki: entrance on every article, reading progress, back to top
  const enter=()=>{content.querySelectorAll('.pin').forEach((p,i)=>p.style.setProperty('--n',i));replay(content,'enter');scroll()};
  const bar=el('div',{id:'progress'}),top=el('button',{id:'top',type:'button',ariaLabel:'Sayfanın başına dön'});
  top.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="12" cy="12" r="10.5"/><path d="M12 3.5l3 8.5h-6z" fill="currentColor"/><path d="M12 20.5l3-8.5h-6z"/></svg>';
  document.body.append(bar,top);
  function scroll(){const max=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${max>0?Math.min(1,scrollY/max):0})`;top.classList.toggle('show',scrollY>500)}
  addEventListener('scroll',scroll,{passive:true});
  top.onclick=()=>scrollTo({top:0,behavior:calm?'auto':'smooth'});
  new MutationObserver(enter).observe(content,{childList:true});enter();
}
const flow=document.querySelector('.flow');
if(flow){ // notebook: ink settles on each new page
  const view=flow.parentElement;
  new MutationObserver(()=>replay(view,'ink')).observe(flow,{childList:true});
}
if(calm)return;

const motes=el('div',{className:'motes',ariaHidden:'true'});
for(let i=0;i<22;i++){const m=el('i'),r=(a,b)=>a+Math.random()*(b-a);
  m.style.cssText=`left:${r(0,100)}%;--s:${r(2,4)}px;--d:${r(11,22)}s;--w:${-r(0,20)}s;--x:${r(-60,60)}px`;motes.append(m)}
document.body.append(motes);

// a small burst of gilt where a button is pressed
addEventListener('pointerdown',e=>{if(!e.target.closest('.btn,.turn,.sw-btn,.ribbons a,.chips a,.company a,#top,.pin'))return;
  for(let i=0;i<8;i++){const s=el('i',{className:'spark'}),a=i*Math.PI/4;
    s.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;--x:${Math.cos(a)*28}px;--y:${Math.sin(a)*28}px`;document.body.append(s);setTimeout(()=>s.remove(),650)}});

const cover=document.querySelector('.cover');
if(cover){const book=cover.querySelector('.closed');
  cover.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;
    book.style.setProperty('--ry',((e.clientX/innerWidth-.5)*10)+'deg');book.style.setProperty('--rx',((.5-e.clientY/innerHeight)*7)+'deg')});}
})();
