const $=s=>document.querySelector(s);
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const href=id=>'#/'+encodeURIComponent(id);
const fold=s=>s.replace(/[İIı]/g,'i').toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
const flow=$('.flow'),view=$('.view'),paper=$('.paper'),input=$('#q'),box=$('#results'),dlg=$('dialog');
const GAP=96; let cur='toc',spread=0,spreads=1,cols=1,colW=0;
let mine=[];
const P=DATA.pages;

function order(){const o=[...DATA.order];o.splice(o.indexOf('yeni'),0,...mine.map(m=>m.id));return o}
function info(id){
  if(P[id])return P[id];
  if(id==='toc')return{title:'İçindekiler',chapter:'İçindekiler',ribbon:'toc'};
  if(id==='yeni')return{title:'Sıradaki sayfa',chapter:'I. Günlük',ribbon:'gunluk'};
  const m=mine.find(x=>x.id===id); return m?{title:m.title,chapter:'I. Günlük',ribbon:'gunluk'}:null;
}
const wiki=s=>s.replace(/\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/g,(a,t,l)=>{const id=Object.keys(P).find(k=>fold(k)===fold(t)||fold(P[k].title)===fold(t));return id?`<a class="wl" href="${href(id)}">${l||t}</a>`:l||t});
// a small subset of Markdown, the way the notebook is written
const inline=s=>wiki(esc(s)).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/__([^_]+)__/g,'<u>$1</u>').replace(/~~([^~]+)~~/g,'<s>$1</s>');
const CIRCLES='<svg class="doodle" viewBox="0 0 220 90" role="img" aria-label="Üç dairenin karalaması"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path pathLength="1" d="M40 18c18-3 30 12 28 28s-18 27-34 22-22-24-12-37c5-7 12-12 22-12M108 20c17-2 29 11 28 27s-15 28-32 24-24-20-16-35c4-9 11-14 22-15M176 19c18-1 28 14 26 29s-17 25-33 21-22-23-13-36c5-8 11-13 22-13"/><path pathLength="1" d="M38 30a15 15 0 1 1-12 9M106 32a15 15 0 1 1-12 9"/></g><text x="178" y="52" font-size="22" fill="currentColor" text-anchor="middle">?</text></svg>';
function markdown(src){
  return src.replace(/\n(?=\^ )/g,'\n\n').split(/\n\s*\n/).map(block=>{
    const l=block.split('\n').filter(x=>x.trim()); if(!l.length)return '';
    let m;
    if((m=l[0].match(/^\{resim:([^|}]+)\|([^|}]+)(?:\|([^}]*))?\}$/)))return `<figure class="taped${m[1].startsWith('k-')&&!/-(altar|combat|falls|inn|leech|wall|twins|drums|forest|creature)$/.test(m[1])||m[1].endsWith('karakalem')||m[1]==='k-forest'?' tall':''}"><img data-img="${m[1]}" data-full="${m[2]}" alt="${esc(m[3]||'Soren\'in çizimi')}">${m[3]?`<figcaption>${inline(m[3])}</figcaption>`:''}</figure>`+markdown(l.slice(1).join('\n'));
    if(l[0]==='{daireler}')return CIRCLES+markdown(l.slice(1).join('\n'));
    if(l[0]==='---')return '<hr>'+markdown(l.slice(1).join('\n'));
    if(l.every(x=>/^\s*- /.test(x)))return '<ul>'+l.map(x=>`<li>${inline(x.replace(/^\s*- /,''))}</li>`).join('')+'</ul>';
    if(l.every(x=>x.startsWith('>')))return '<blockquote><p>'+l.map(x=>inline(x.replace(/^>\s?/,''))).join('<br>')+'</p></blockquote>';
    if(l.every(x=>x.startsWith('^ ')))return `<p class="margin">${l.map(x=>inline(x.slice(2))).join('<br>')}</p>`;
    if(/^#{2,3} /.test(l[0]))return `<h2>${inline(l[0].replace(/^#+ /,''))}</h2>`+markdown(l.slice(1).join('\n'));
    return `<p>${l.map(inline).join('<br>')}</p>`}).join('');
}
const plain=s=>s.replace(/\{[^}]*\}|\[\[|\]\]|\*\*|__|~~|^[>^] ?/gm,'').replace(/\s+/g,' ').trim();
// defter/liste.txt names one file per line; each file: "# title", then "date: ...", then the entry
async function loadEntries(){
  const get=async f=>{const r=await fetch(f,{cache:'no-cache'});if(!r.ok)throw new Error(f);return (await r.text()).replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n')};
  try{
    const names=(await get('defter/liste.txt')).split('\n').map(x=>x.trim()).filter(x=>x&&!x.startsWith('#'));
    const all=await Promise.all(names.map(async n=>{
      try{
        const lines=(await get('defter/'+encodeURIComponent(n))).split('\n');
        while(lines.length&&!lines[0].trim())lines.shift();
        const title=lines[0]?.startsWith('# ')?lines.shift().slice(2).trim():n.replace(/\.\w+$/,'');
        while(lines.length&&!lines[0].trim())lines.shift();
        const date=/^(tarih|date):/i.test(lines[0]||'')?lines.shift().replace(/^\w+:\s*/,''):'';
        return{id:'defter-'+n.replace(/\.\w+$/,''),title,date,text:lines.join('\n').trim()};
      }catch(e){return null}
    }));
    return all.filter(Boolean);
  }catch(e){return[]} // opened from disk: browsers do not allow reading files
}

function render(id){
  if(id==='toc'){
    return `<div class="toc"><h1>İçindekiler</h1><p class="label">Kimse okumasın.</p>`+DATA.chapters.map(c=>{
      let ids=c.ids; if(c.ribbon==='gunluk')ids=[...ids.filter(i=>i!=='yeni'),...mine.map(m=>m.id),'yeni'];
      return `<h2>${c.name}</h2><ol>${ids.map((i,n)=>`<li><a href="${href(i)}"><span>${esc(info(i).title)}</span><i></i><span>${c.num?c.num+'.':''}${n+1}</span></a></li>`).join('')}</ol>`}).join('')+'</div>';
  }
  if(id==='yeni'){
    const d=store.get('teneris-taslak',{t:'',x:''});
    return `<h1>Sıradaki sayfa</h1><p class="label">Henüz yaşanmadı</p><label for="nt">Başlık</label><input class="title-in" id="nt" value="${esc(d.t||'')}">
<label for="nx">Bugün olanlar</label><textarea class="lined" id="nx">${esc(d.x||'')}</textarea><button class="btn" id="save">Sayfayı indir</button><p id="msg" role="status"></p>
<p class="margin">İndirdiğin dosyayı depodaki defter klasörüne yükle, adını da liste.txt içine yaz. O zaman herkesin defterinde görünür. Bir adı çift köşeli ayraç içine alırsan bağlantıya döner.</p>`;
  }
  const m=mine.find(x=>x.id===id);
  if(m) return `<h1>${esc(m.title)}</h1><p class="label">${esc(m.date)}</p>${markdown(m.text)}`;
  const p=P[id];
  return `<h1>${esc(p.title)}</h1>${p.label?`<p class="label">${esc(p.label)}</p>`:''}${markdown(p.src)}`;
}

function open(id,at=0){
  if(!info(id))id='toc';
  cur=id; flow.innerHTML=render(id)+'<span id="end"></span>';
  flow.querySelectorAll('img[data-img]').forEach(i=>{i.src=DATA.images[i.dataset.img];i.tabIndex=0;i.onload=()=>layout()});
  const inf=info(id);
  $('#chapter').textContent=inf.chapter;
  document.title=(id==='toc'?'':inf.title+' | ')+"Soren'in Seyahatnamesi";
  document.querySelectorAll('.ribbons a').forEach(a=>a.dataset.r===inf.ribbon?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  box.innerHTML=''; spread=0; layout(at); scrollTo(0,0);
}

function layout(at){
  const scroll=innerWidth<900||innerHeight<560;
  document.body.classList.toggle('scroll',scroll);
  if(scroll){flow.style.cssText='';view.style.width='';spreads=1;spread=0;return foot()}
  view.style.width='100%';
  const avail=view.clientWidth; colW=Math.floor((avail-GAP)/2);
  view.style.width=(colW*2+GAP)+'px';
  flow.style.columnCount=2; flow.style.setProperty('--ph',view.clientHeight+'px');
  const end=$('#end'); cols=Math.floor((end.getBoundingClientRect().left-flow.getBoundingClientRect().left)/(colW+GAP)+.05)+1;
  spreads=Math.max(1,Math.ceil(cols/2));
  if(at!==undefined)spread=at<0?spreads-1:at;
  spread=Math.min(spread,spreads-1);
  show();
}
function show(){flow.style.transform=`translateX(${-spread*2*(colW+GAP)}px)`;foot()}
function foot(){
  const o=order(),i=o.indexOf(cur),scroll=document.body.classList.contains('scroll');
  $('#prev').disabled=i<=0&&spread===0; $('#next').disabled=i>=o.length-1&&spread>=spreads-1;
  $('#folio').textContent=scroll?info(cur).title:`sayfa ${spread*2+1}-${spread*2+2} / ${spreads*2}`;
}
function leaf(back){const l=document.createElement('div');l.className='leaf'+(back?' rev':'');paper.append(l);l.onanimationend=()=>l.remove();setTimeout(()=>l.remove(),800)}
function turn(d){
  if(d>0&&$('#next').disabled||d<0&&$('#prev').disabled)return;
  if(!document.body.classList.contains('scroll'))leaf(d<0);
  if(spread+d>=0&&spread+d<spreads){spread+=d;show();return}
  const o=order(),id=o[o.indexOf(cur)+d];
  history.pushState(null,'',href(id)); open(id,d<0?-1:0);
}
function route(){
  let id=''; try{id=decodeURIComponent(location.hash.slice(2))}catch(e){}
  if(id)$('.cover').hidden=true;
  open(id||'toc');
}

let sel=0;
function search(){
  const q=fold(input.value.trim()); if(!q){box.innerHTML='';return}
  const words=q.split(/\s+/);
  const all=[...Object.entries(P).map(([id,p])=>({id,title:p.title,text:plain(p.src)})),...mine.map(m=>({id:m.id,title:m.title,text:plain(m.text)}))];
  const hits=all.map(e=>({...e,t:fold(e.title),x:fold(e.text)})).filter(e=>words.every(w=>e.t.includes(w)||e.x.includes(w)))
    .map(e=>({...e,score:e.t.startsWith(q)?3:e.t.includes(q)?2:words.every(w=>e.t.includes(w))?1:0})).sort((a,b)=>b.score-a.score).slice(0,12);
  sel=0;
  box.innerHTML=hits.length?hits.map((e,i)=>{const at=Math.max(0,e.x.indexOf(words[0])-30);return `<a href="${href(e.id)}" class="${i?'':'on'}"><b>${esc(e.title)}</b><br>${esc(e.text.slice(at,at+90))}…</a>`}).join(''):'<p>Defterde böyle bir şey yazmıyor. Daha kısa bir sözcük dene.</p>';
}
input.addEventListener('input',search);
input.addEventListener('keydown',e=>{
  const a=[...box.querySelectorAll('a')];
  if(e.key==='Escape'){box.innerHTML='';input.blur()}
  if(!a.length)return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:-1)+a.length)%a.length;a.forEach((x,i)=>x.classList.toggle('on',i===sel))}
  if(e.key==='Enter'){a[sel].click();input.value='';input.blur()}
});

function zoom(k){dlg.querySelector('img').src=DATA.images[k];dlg.showModal()}
addEventListener('keydown',e=>{
  if(dlg.open||e.target.matches('input,textarea'))return;
  if(e.key==='ArrowRight')turn(1); else if(e.key==='ArrowLeft')turn(-1);
  else if(e.key==='/'){e.preventDefault();input.focus()}
  else if(e.key==='Enter'&&e.target.matches('img[data-img]'))zoom(e.target.dataset.full||e.target.dataset.img);
});
addEventListener('click',e=>{
  const t=e.target;
  if(!t.closest('.search'))box.innerHTML=''; else if(t.closest('#results a')){box.innerHTML='';input.value=''}
  const img=t.closest('img[data-img]'); if(img){zoom(img.dataset.full||img.dataset.img);return}
  if(t.id==='save'){
    const title=$('#nt').value.trim(),text=$('#nx').value.trim();
    if(!title||!text){$('#msg').textContent='Önce bir başlık ve birkaç satır yaz.';return}
    const today=new Date(),file=(fold(title).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'sayfa')+'.txt';
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([`# ${title}\ntarih: ${today.toLocaleDateString('tr-TR')}\n\n${text}\n`],{type:'text/plain'}));
    a.download=file;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
    $('#msg').textContent=file+' indirildi.';
  }
});
flow.addEventListener('input',e=>{if(e.target.id==='nt'||e.target.id==='nx')store.set('teneris-taslak',{t:$('#nt').value,x:$('#nx').value})});
flow.addEventListener('focusin',e=>{
  if(document.body.classList.contains('scroll'))return;
  const c=Math.floor((e.target.getBoundingClientRect().left-flow.getBoundingClientRect().left)/(colW+GAP)+.05),s=Math.floor(c/2);
  if(s!==spread&&s>=0&&s<spreads){spread=s;show()}
});
let tx=null; view.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
view.addEventListener('touchend',e=>{if(tx===null||document.body.classList.contains('scroll'))return;const d=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(d)>60)turn(d<0?1:-1)},{passive:true});
dlg.addEventListener('click',()=>dlg.close());
$('#prev').onclick=()=>turn(-1); $('#next').onclick=()=>turn(1);
function pref(btn,key,attr,off,on,labels,def){
  const set=v=>{document.documentElement.dataset[attr]=v?on:off;btn.textContent=labels[v?1:0];btn.setAttribute('aria-pressed',v)};
  set(store.get(key,def));
  btn.onclick=()=>{const v=document.documentElement.dataset[attr]!==on;set(v);store.set(key,v);layout()};
}
pref($('#light'),'teneris-mum','light','day','candle',['Mum ışığı','Gün ışığı'],false);
pref($('#plain'),'teneris-okunakli','hand','on','off',['Okunaklı yazı','El yazısı'],false);
$('#open').onclick=()=>{const c=$('.closed');c.classList.add('open');setTimeout(()=>{$('.cover').hidden=true;location.hash=href('toc')},matchMedia('(prefers-reduced-motion:reduce)').matches?0:700)};
addEventListener('hashchange',route); addEventListener('popstate',route);
let rt; addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(layout,120)});
loadEntries().then(e=>{mine=e;route();document.fonts.ready.then(()=>layout())});
