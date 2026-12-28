const $=s=>document.querySelector(s), byId=Object.fromEntries(DATA.pages.map(p=>[p.id,p]));
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const href=id=>'#/'+encodeURIComponent(id);
const link=(id,text)=>`<a class="wl" href="${href(id)}">${text||esc(byId[id].title)}</a>`;
const fold=s=>s.replace(/[İIı]/g,'i').toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
const index=DATA.pages.map(p=>({p,t:fold(p.title),x:fold(p.text)}));
const main=$('#content'), nav=$('.shell nav'), box=$('#results'), input=$('#q'), peek=$('#peek'), dlg=$('dialog');
const ICONS={'Hikâye':'M6 4h9a3 3 0 013 3v13H9a3 3 0 01-3-3zM9 8h6M9 12h6','Karakterler':'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z','Kişiler':'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-5 4-7 8-7s7 2 8 7','Yerler':'M12 21s7-7 7-12a7 7 0 10-14 0c0 5 7 12 7 12zM12 11a2 2 0 100-4 2 2 0 000 4z','İmparatorluk':'M3 8l4 4 5-7 5 7 4-4-2 11H5z','Kurumlar':'M3 9l9-5 9 5M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18','Dünya':'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18','Sırlar ve yaratıklar':'M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z'};
const pennant=c=>`<span class="pennant" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${ICONS[c]}"/></svg></span>`;
function mono(p){const ch=esc([...p.title][0]);return `<svg class="mono" viewBox="0 0 100 100" aria-hidden="true"><rect x="0" y="0" width="100" height="100" fill="#17284a"/><path d="M50 8l34 12v30c0 22-17 36-34 42-17-6-34-20-34-42V20z" fill="#8c1d2c" stroke="#f1dc9d" stroke-width="2"/><text x="50" y="64" text-anchor="middle" font-family="Pagella,serif" font-weight="700" font-size="40" fill="#f1dc9d">${ch}</text></svg>`}

function infobox(p){
  const person=p.cat==='Karakterler'||p.cat==='Kişiler';
  if(!p.facts.length&&!p.img&&!person)return '';
  let h=`<aside class="box"><h2>${esc(p.title)}</h2>`;
  if(p.img) h+=`<img class="pic ${p.crest?'crest':''}" data-img="${p.img}" alt="${esc(p.title)}">`; else if(person) h+=mono(p);
  if(p.facts.length) h+='<dl>'+p.facts.map(f=>`<dt>${f[0]}</dt><dd>${f[1]}</dd>`).join('')+'</dl>';
  if(p.full) h+=`<button class="btn" data-full="${p.full}">Karakter dosyasını aç</button>`;
  return h+'</aside>';
}

const ROLES={'Soren Faelor':['Soren','Düzenbaz','#3b2153'],'Logan Bjorn Grimnar':['Logan','Barbar','#5a2a1c'],'Lucian':['Lucian','Ozan','#7a1d2c'],'Kaine':['Kaine','Ateş yumruklu','#7a4312'],'Balthasar JFK Aldorf Caladorian':['Balthasar','Archon’lu','#1f3a68']};
function home(){
  const pins=DATA.pins.map(([id,label,x,y])=>`<a class="pin ${x>640?'flip':''}" style="left:${x/10.24}%;top:${y/7.24}%" href="${href(id)}" aria-label="${esc(label)}"><i></i><span>${esc(label)}</span></a>`).join('');
  const party=Object.entries(ROLES).map(([id,[name,role,c]])=>{const p=byId[id];return `<li><a style="--c:${c}" href="${href(id)}">${p.img?`<img data-img="${p.thumb}" alt="">`:mono(p)}<span>${name}<small>${role}</small></span></a></li>`}).join('');
  const list=ids=>'<ul>'+ids.map(i=>`<li>${link(i)}</li>`).join('')+'</ul>';
  const card=(id,art,sub)=>`<a href="${href(id)}" data-art="${art}"><span><b>${esc(byId[id].title)}</b><small>${sub}</small></span></a>`;
  return `<div class="hero" data-art="hero-party">${pennant('Dünya')}<div><h1>Teneris Wiki</h1><p>Sürgün Toprakları kampanyasının ansiklopedisi, 315 ZGS</p></div></div>
<p class="lead">${link('Teneris')}, ${link('İmparatorluk','Kızıl Kartal İmparatorluğu')}'nun hüküm sürdüğü karanlık bir diyardır. Hikâye, ${link('Akşelale')}'nin güneyindeki ${link('Gümüşgeçit')} kasabasında başlar: pazarda boşanan atlar beş yabancıyı aynı masaya oturtur. Aynı gün kayıp oduncuların peşine düşerler ve ${link('Karakoru')}'nun altında, anahtar deliği olmayan ${link('Mühürlü Kapı','bir kapının')} önüne varırlar. Kapının ardından ${link('Sessiz Eller')} çıkagelir; ${link('Soren Faelor','Soren')} kardeşi ${link('Toren Faelor','Toren')}'i onların kampında, ölü bulur.</p>
<div class="map"><div class="in"><img data-img="map" alt="Sürgün Toprakları haritası">${pins}</div></div>
<p class="note">Haritadaki işaretler ilgili maddeyi açar. Gümüşgeçit işaretli değildir; Ak Şelale eyaletinin güneyindedir.</p>
<h2>Grup</h2><ul class="company">${party}</ul>
<h2>Seanslar</h2><div class="cards">${card('seans-0','b-karakoru','Pazardan mahzene')}${card('seans-1','s-combat','Tünel, sunak ve kapı')}${card('seans-2','b-gate','Sikke ve Sessiz Eller')}</div>
<h2>Sahneler</h2><div class="cards">${card('Akşelale','s-falls','Elf etkisindeki güney eyaleti')}${card('Nehirsonu Hanı','s-inn','Herkesin tanıştığı masa')}${card('Galeri','s-twins','Bütün resimler')}</div>
<div class="cols"><section><h2>Açık görevler</h2><ul><li>${link('Toren Faelor','Toren')}'in uyarısının nedenini anlamak</li><li>${link('Mühürlü Kapı')}'nın ardını öğrenmek</li><li>${link('Sessiz Eller Komutanı','Komutanın')} istediği mektup</li></ul></section>
<section><h2>Çözülmeyenler</h2>${list(['Açık Sorular','Teoriler'])}</section></div>`;
}

function article(p){
  let toc='';
  if(p.heads.length>1) toc=`<details class="toc" open><summary>İçindekiler</summary>${p.heads.map(h=>`<a href="${href(p.id)}" data-sec="${h[0]}" class="l${h[1]}">${h[2]}</a>`).join('')}</details>`;
  const back=p.back.length?`<div class="back"><h2>Bu maddeye bağlananlar</h2><ul class="chips">${p.back.map(i=>`<li>${link(i)}</li>`).join('')}</ul></div>`:'';
  const sessions=DATA.pages.filter(x=>x.id.startsWith('seans-')).map(x=>x.id),n=sessions.indexOf(p.id);
  const pager=n<0?'':`<div class="pager"><span>${n?'Önceki: '+link(sessions[n-1]):''}</span><span>${sessions[n+1]?'Sonraki: '+link(sessions[n+1]):''}</span></div>`;
  const head=`<div>${pennant(p.cat)}<div><h1>${esc(p.title)}</h1><p class="from">${p.cat}, ${p.kind.toLocaleLowerCase('tr')}</p></div></div>`;
  return `${p.banner?head.replace('<div>',`<div class="banner" data-art="${p.banner}" style="background-position:50% ${p.focus*100}%">`):head.replace('<div>','<div class="head">')}${infobox(p)}<div class="body">${toc}${p.html}</div>${pager}${back}`;
}

function route(){
  let id=''; try{id=decodeURIComponent(location.hash.slice(2))}catch(e){}
  const p=byId[id];
  main.innerHTML=p?article(p):home();
  main.querySelectorAll('.banner,.hero,.cards a').forEach(b=>b.style.backgroundImage=`url("${DATA.images[b.dataset.art]}")`);
  main.querySelectorAll('img[data-img]').forEach(i=>{i.src=DATA.images[i.dataset.img]; if(!i.closest('.company')){i.tabIndex=0;i.dataset.full=i.dataset.img}});
  document.title=(p?p.title+' | ':'')+'Teneris Wiki';
  nav.querySelectorAll('a').forEach(a=>{const on=a.getAttribute('href')===(p?href(p.id):'#/');if(on){a.setAttribute('aria-current','page');const d=a.closest('details');if(d)d.open=true}else a.removeAttribute('aria-current')});
  nav.classList.remove('open'); $('#menu').setAttribute('aria-expanded','false'); peek.hidden=true; box.innerHTML=''; scrollTo(0,0);
}

const face=i=>byId[i].thumb?`<img src="${DATA.images[byId[i].thumb]}" alt="">`:'';
nav.innerHTML=`<ul><li><a href="#/">Ana sayfa</a></li></ul>`+DATA.groups.map(g=>`<details ${['Hikâye','Karakterler'].includes(g[0])?'open':''}><summary>${g[0]}</summary><ul>${g[1].map(i=>`<li><a href="${href(i)}">${face(i)}${esc(byId[i].title)}</a></li>`).join('')}</ul></details>`).join('');

let sel=0;
function search(){
  const q=fold(input.value.trim()); if(!q){box.innerHTML='';return}
  const words=q.split(/\s+/);
  const hits=index.filter(e=>words.every(w=>e.t.includes(w)||e.x.includes(w))).map(e=>({e,score:e.t.startsWith(q)?3:e.t.includes(q)?2:words.every(w=>e.t.includes(w))?1:0})).sort((a,b)=>b.score-a.score).slice(0,12);
  sel=0;
  box.innerHTML=hits.length?hits.map(({e},i)=>{const at=Math.max(0,e.x.indexOf(words[0])-40);return `<a href="${href(e.p.id)}" class="${i?'':'on'}"><b>${esc(e.p.title)}</b><br>${esc(e.p.text.slice(at,at+100))}…</a>`}).join(''):'<p>Bu aramayla eşleşen madde yok. Daha kısa bir sözcük deneyin.</p>';
}
input.addEventListener('input',search); input.addEventListener('focus',search);
input.addEventListener('keydown',e=>{
  const a=[...box.querySelectorAll('a')];
  if(e.key==='Escape'){box.innerHTML='';input.blur()}
  if(!a.length)return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:-1)+a.length)%a.length;a.forEach((x,i)=>x.classList.toggle('on',i===sel));a[sel].scrollIntoView({block:'nearest'})}
  if(e.key==='Enter'){a[sel].click();input.blur()}
});
function zoom(k){dlg.querySelector('img').src=DATA.images[k];dlg.showModal()}
addEventListener('keydown',e=>{if(e.key==='/'&&!e.target.matches('input')){e.preventDefault();input.focus()}
  if(e.key==='Enter'&&e.target.matches('img[data-full]'))zoom(e.target.dataset.full)});
addEventListener('click',e=>{
  if(!e.target.closest('.search'))box.innerHTML=''; else if(e.target.closest('#results a')){box.innerHTML='';input.value=''}
  const z=e.target.closest('[data-full]'); if(z){zoom(z.dataset.full);return}
  const s=e.target.closest('[data-sec]'); if(s){e.preventDefault();document.getElementById(s.dataset.sec).scrollIntoView()}
});
dlg.addEventListener('click',()=>dlg.close());
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',nav.classList.toggle('open'));
const light=$('#light');
function setLight(n){document.documentElement.dataset.light=n?'night':'day';light.textContent=n?'Gündüz':'Gece'}
let saved=null;try{saved=localStorage.getItem('teneris-wiki-gece')}catch(e){}
setLight(saved?saved==='1':matchMedia('(prefers-color-scheme: dark)').matches);
light.onclick=()=>{const n=document.documentElement.dataset.light!=='night';setLight(n);try{localStorage.setItem('teneris-wiki-gece',n?'1':'0')}catch(e){}};
if(matchMedia('(hover:hover)').matches){
  main.addEventListener('mouseover',e=>{const a=e.target.closest('a.wl');if(!a)return;const p=byId[decodeURIComponent(a.getAttribute('href').slice(2))];
    const pic=p.thumb||p.banner||p.img;
    peek.innerHTML=`${pic?`<img src="${DATA.images[pic]}" alt="">`:''}<b>${esc(p.title)}</b><p>${esc(p.text.slice(0,170))}${p.text.length>170?'…':''}</p>`;peek.hidden=false;
    const r=a.getBoundingClientRect();peek.style.left=Math.min(r.left+scrollX,scrollX+innerWidth-320)+'px';
    peek.style.top=(r.bottom+peek.offsetHeight+10>innerHeight?r.top+scrollY-peek.offsetHeight-8:r.bottom+scrollY+8)+'px'});
  main.addEventListener('mouseout',e=>{if(e.target.closest('a.wl'))peek.hidden=true});
}
addEventListener('hashchange',route); route();
