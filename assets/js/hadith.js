/* الحديث وعلومه: الكتب الستة والرواة والمصطلح والشروح */
import {$,$$,esc,ar,latin,norm,icon,get,put,data,api,sheet,share,copy,speaker,player,marked,toggleMark,link,segs,external,hl,pager} from './core.js';
let H,N,L;const B={};
export async function load(){if(!H){H=await data('hadith.json');H.books.forEach(b=>B[b.id]=b)}return H}
export async function people(){if(!N){N=(await data('narrators.json')).map((n,i)=>({i,id:n[0],name:n[1],bio:n[2],g:n[3],t:n[4],occ:n[5],by:n[6],up:n[7],down:n[8]}));N.id={};N.forEach(n=>N.id[n.id]=n)}return N}
const G=[['صحابي','#a97b0f'],['ثقة فما فوقها','#178a50'],['صدوق ونحوه','#7d5cd6'],['مقبول','#1f7fb8'],['مجهول أو مستور','#8e8e93'],['ضعيف أو لين','#d9730d'],['متروك أو متهم','#c4001a'],['غير مصنف','#8e8e93']];
const dot=g=>`<span class="dot" style="background:${G[g][1]}"></span>`;
const tabs=c=>segs([['#/hadith','الكتب'],['#/hadith/narrators','الرواة'],['#/hadith/terms','المصطلح'],['#/hadith/lessons','الشروح']],c);
export const title=(b,n)=>`${B[b].ar} · ${ar(n)}`;
const WARN='<p class="note"><b>تنبيه:</b> سلاسل الرواة مستخرجة آليًا ولم يراجعها متخصص، وقد يسقط منها اسم أو يلتبس. النص الكامل هو المرجع، فلا تعتمد عليها وحدها في الحكم على حديث.</p>';

export async function index(v,p){await load();const[a,b,c]=p;
 if(a==='narrators')return narrators(v);if(a==='narrator')return narrator(v,+b);if(a==='terms')return terms(v);if(a==='lessons')return lessons(v);
 if(B[a]&&b==='n')return single(v,a,+c);if(B[a]&&b)return chapter(v,a,b);if(B[a])return book(v,a);
 const last=get('last-hadith');
 v.innerHTML=`<div class="stack">${tabs('#/hadith')}<form class="find" action="#"><input class="field" id="h-find" type="search" placeholder="عبارة من حديث" aria-label="بحث في الكتب الستة" autocomplete="off"><button class="btn">بحث</button></form>
 ${last&&B[last[0]]?`<div class="list">${link(`#/hadith/${last[0]}/n/${last[1]}`,'mark','تابع القراءة',esc(title(...last)))}</div>`:''}
 <div class="list">${H.books.map(b=>`<a href="#/hadith/${b.id}"><span class="ico">${icon('book',22)}</span><span class="grow"><b>${b.ar}</b><small>${b.author} · ت ${b.died}</small><small>${ar(b.count)} موضع في ${ar(b.chapters.filter(c=>c[0]>=0).length)} كتابًا</small></span><span class="chev">${icon('chev',18)}</span></a>`).join('')}</div>${WARN}</div>`;
 $('form',v).onsubmit=e=>{e.preventDefault();const q=$('#h-find').value.trim();if(q)location.hash='#/search/hadith?q='+encodeURIComponent(q)}}
function book(v,id){const b=B[id];v.innerHTML=`<div class="stack"><div class="lead"><h1>${b.ar}</h1><p>${b.author} · ت ${b.died} · ${ar(b.count)} موضع حديث</p></div>
 <form class="find"><input class="field" inputmode="numeric" aria-label="رقم الحديث" placeholder="اذهب إلى حديث رقم…"><button class="btn soft">اذهب</button></form>
 <div class="list">${b.chapters.map((c,i)=>`<a href="#/hadith/${id}/${c[0]}"><span class="no">${ar(i+1)}</span><span class="grow"><b>${esc(c[1])}</b><small>${ar(c[2])} حديثًا · من ${ar(c[3])} إلى ${ar(c[4])}</small></span><span class="chev">${icon('chev',18)}</span></a>`).join('')}</div></div>`;
 $('form',v).onsubmit=e=>{e.preventDefault();const n=parseFloat(latin($('.field',v).value));if(n>0)location.hash=`#/hadith/${id}/n/${n}`}}

/* ---------- بطاقة الحديث ---------- */
const weak=g=>(g||[]).filter(x=>/ضعيف|موضوع|منكر|متروك/.test(x[1])).length>(g||[]).length/2;
export const text=t=>esc(t).replace(/&quot;\s*([^]*?)\s*&quot;/g,'<q>$1</q>');
export function card(b,h,q='',full){const[n,t,ch,g]=h,id='h'+b+':'+n,href=`#/hadith/${b}/n/${n}`;
 return `<article class="card gap" data-h="${b}:${n}"><div class="row"><a class="tag" href="${href}" style="text-decoration:none"><b>${B[b].ar} ${ar(n)}</b></a>${b==='bukhari'||b==='muslim'?'<span class="tag">من الصحيحين</span>':''}${weak(g)?'<span class="tag bad">ضعّفه أكثر من حكم عليه</span>':''}</div>
 <p class="hd">${q?hl(t,q):text(t)}</p>${g?`<p class="dim small">${g.map(x=>`${esc(x[1])} (${esc(x[0])})`).join(' · ')}</p>`:''}
 <div class="row"><button class="chip" data-c="say">${icon('ear',18)} استماع</button><button class="chip" data-c="mark" aria-pressed="${marked(id)}">${icon('mark',18)} حفظ</button><button class="chip" data-c="share">مشاركة</button>${H.explain[b]?.[n]?'<button class="chip" data-c="exp">الشرح</button>':''}${full?'':ch.length?`<button class="chip" data-c="chain">السند · ${ar(ch.length)}</button>`:''}</div></article>`}
export function wire(root,find){root.addEventListener('click',async e=>{const x=e.target.closest('[data-c]');if(!x)return;const[b,n]=x.closest('[data-h]').dataset.h.split(':'),h=find(b,+n);if(!h)return;const href=`#/hadith/${b}/n/${n}`,t=h[1];
 if(x.dataset.c==='say')speaker(x,t);if(x.dataset.c==='share')share(title(b,n),t+'\n'+title(b,n),href);
 if(x.dataset.c==='mark')x.setAttribute('aria-pressed',toggleMark({id:'h'+b+':'+n,type:'حديث',title:title(b,n),text:t.slice(0,130),href}));
 if(x.dataset.c==='chain'){const d=sheet('سند '+title(b,n),'<div class="load"></div>');await people();$('.stack',d).innerHTML=chain(h[2],b)+WARN;d.addEventListener('click',go=>go.target.closest('a')&&d.close())}
 if(x.dataset.c==='exp'){const id=H.explain[b][n],src=external('https://hadeethenc.com/ar/browse/hadith/'+id,'فتح المصدر');const d=sheet('شرح الحديث','<div class="load">جارٍ جلب الشرح…</div>');const s=$('.stack',d);
  try{const j=await api('https://hadeethenc.com/api/v1/hadeeths/one/?language=ar&id='+id);if(!j.explanation)throw 0;s.innerHTML=`<p class="note">الربط آلي بحسب اللفظ. قارن رواية الموسوعة بنص الكتاب.</p><p class="hd">${text(j.hadeeth)}</p><div class="card"><p style="white-space:pre-line;line-height:2">${esc(j.explanation)}</p></div>${(j.hints||[]).length?`<div class="card"><b>من فوائد الحديث</b><ul style="padding-inline-start:20px;margin:8px 0 0">${j.hints.map(z=>`<li>${esc(z)}</li>`).join('')}</ul></div>`:''}<div class="row"><button class="chip" data-s>${icon('ear',18)} قراءة بصوت الجهاز</button>${src}</div>`;$('[data-s]',s).onclick=q=>speaker(q.currentTarget,j.explanation)}
  catch{s.innerHTML=`<p class="empty">تعذّر جلب الشرح.</p>${src}`}}})}
export function chain(ids,b){const l=ids.slice().reverse().map(i=>N[i]).filter(Boolean);if(!l.length)return '<p class="dim">لم تُستخرج أسماء رواة لهذا الموضع.</p>';let h='',prev;
 l.forEach((n,i)=>{const cut=prev&&prev.t&&n.t&&prev.t-n.t>=3;if(cut)h+='<li class="way cut">طريق آخر (تحويل في السند)</li>';const nx=l[i+1],br=nx&&n.t&&nx.t&&n.t-nx.t>=3;h+=`<li class="${br?'cut':''}">${dot(n.g)}<a href="#/hadith/narrator/${n.id}" style="text-decoration:none;color:inherit"><b>${esc(n.name)}</b><small>${G[n.g][0]}${n.t?' · الطبقة '+ar(n.t):''}</small></a></li>`;prev=n});
 return `<ol class="chain">${h}<li><span class="dot" style="background:var(--accent)"></span><b>${B[b].author}</b><small>صاحب ${B[b].ar}</small></li></ol>`}
const chap=(b,n)=>B[b].chapters.filter(c=>n>=c[3]&&n<=c[4]);
export async function get1(b,n){for(const c of chap(b,n)){const h=(await data(`hadith/${b}/${c[0]}.json`)).find(x=>x[0]===n);if(h)return[h,c]}return null}

async function chapter(v,b,c){const C=B[b].chapters.find(x=>String(x[0])===c);if(!C)return location.replace('#/hadith/'+b);const l=await data(`hadith/${b}/${c}.json`),i=B[b].chapters.indexOf(C),nx=B[b].chapters[i+1];put('last-hadith',[b,C[3]]);let p=0;const per=12;
 v.innerHTML=`<div class="stack"><div class="lead"><h1>${esc(C[1])}</h1><p><a href="#/hadith/${b}">${B[b].ar}</a> · ${ar(C[2])} حديثًا</p></div><div id="hs" class="stack"></div><div id="mo"></div></div>`;
 const add=()=>{$('#hs').insertAdjacentHTML('beforeend',l.slice(p*per,(p+1)*per).map(h=>card(b,h)).join(''));$('#mo').innerHTML=pager(l.length,p,per)||(nx?`<a class="btn soft" style="width:100%" href="#/hadith/${b}/${nx[0]}">التالي: ${esc(nx[1])}</a>`:'');p++};add();$('#mo').onclick=e=>{if(e.target.closest('[data-more]'))add()};wire($('#hs'),(_,n)=>l.find(h=>h[0]===n))}
async function single(v,b,n){const r=await get1(b,n);if(!r){v.innerHTML=`<div class="empty"><p>لا يوجد نص للحديث ${ar(n)} في هذه النسخة من ${B[b].ar}.</p><a class="btn soft" href="#/hadith/${b}">فهرس الكتاب</a></div>`;return}
 const[h,c]=r;await people();put('last-hadith',[b,n]);const l=await data(`hadith/${b}/${c[0]}.json`),i=l.indexOf(h),A=l[i-1],Z=l[i+1];
 v.innerHTML=`<div class="stack"><div class="lead"><h1>${B[b].ar} · ${ar(n)}</h1><p><a href="#/hadith/${b}/${c[0]}">${esc(c[1])}</a></p></div>${card(b,h,'',true)}<div class="row" style="justify-content:space-between">${A?`<a class="btn soft" href="#/hadith/${b}/n/${A[0]}">السابق</a>`:'<i></i>'}${Z?`<a class="btn soft" href="#/hadith/${b}/n/${Z[0]}">التالي</a>`:''}</div><div class="sec"><h2>رحلة السند</h2></div><div class="card">${chain(h[2],b)}</div>${WARN}</div>`;wire(v,()=>h)}

/* ---------- البحث ---------- */
const lines=new Map();
export async function search(q,only,alts=[],step=()=>{}){await load();const n=norm(q),w=n.split(' ').filter(Boolean),ex=[],any=[],bad=[];let pool=[],done=0;const bs=H.books.filter(b=>!only||b.id===only);
 await Promise.all(bs.map(async b=>{try{if(!lines.has(b.id)){const t=await data('search/'+b.id+'.txt');lines.set(b.id,t.split('\n').map(x=>{const[a,c,s]=x.split('\t');return{b:b.id,n:+a,c,s}}))}pool.push([b.id,lines.get(b.id)])}catch{bad.push(b.ar)}step(++done,bs.length)}));
 pool.sort((a,z)=>bs.findIndex(b=>b.id===a[0])-bs.findIndex(b=>b.id===z[0]));pool=pool.flatMap(x=>x[1]);
 for(const h of pool){if(h.s.includes(n))ex.push(h);else if(w.length>1&&w.every(x=>h.s.includes(x)))any.push(h)}
 let hits=ex.concat(any),near=false;
 if(!hits.length){const all=[...new Set([q,...alts])].slice(0,5),mx=Math.max(...all.map(x=>x.split(' ').length)),m=new Map();for(const t of all){const k=t.split(' ').length/mx;VoiceKit.fuzzy(pool,t,h=>h.s,30,.7).forEach(r=>{if((m.get(r.doc)||0)<r.score*k)m.set(r.doc,r.score*k)})}hits=[...m].sort((a,b)=>b[1]-a[1]).slice(0,30).map(x=>x[0]);near=hits.length>0}
 return{hits,near,exact:ex.length,bad}}
export const full=async h=>(await data(`hadith/${h.b}/${h.c}.json`)).find(x=>x[0]===h.n);

/* ---------- الرواة ---------- */
const row=n=>`<a href="#/hadith/narrator/${n.id}">${dot(n.g)}<span class="grow"><b>${esc(n.name)}</b><small>${G[n.g][0]}${n.t?' · الطبقة '+ar(n.t):''} · ${ar(n.occ)} موضعًا</small></span><span class="chev">${icon('chev',18)}</span></a>`;
export const narratorHits=(q,max=30)=>{const n=norm(q),w=n.split(' ');let l=N.filter(x=>x.occ&&w.every(y=>(x._n??=norm(x.name+' '+x.bio.slice(0,160))).includes(y))).sort((a,b)=>b.occ-a.occ);return l.length?l.slice(0,max):VoiceKit.fuzzy(N.filter(x=>x.occ),q,x=>x.name,8,.6).map(r=>r.doc)};
export const pickName=alts=>{let b=alts[0],t=0;for(const a of alts){const r=VoiceKit.fuzzy(N||[],a,x=>x.name,1,.4)[0];if(r&&r.score>t){t=r.score;b=a}}return b};
export const rowOf=row;
async function narrators(v){await people();let g=-1;v.innerHTML=`<div class="stack">${tabs('#/hadith/narrators')}<div class="find"><input class="field" id="n-find" type="search" placeholder="اسم الراوي أو كنيته" aria-label="بحث في الرواة" autocomplete="off"></div><div class="scroll">${G.map((x,i)=>`<button class="chip" data-g="${i}" aria-pressed="false">${dot(i)}${x[0]}</button>`).join('')}</div><div class="list" id="nl" aria-live="polite"></div><p class="dim small">الدرجة من عبارة ابن حجر في «تقريب التهذيب»، صُنّفت آليًا. وهي حكم واحد من أحكام النقاد.</p></div>`;
 const draw=()=>{const q=$('#n-find').value.trim();let l=q?narratorHits(q,80):N.filter(n=>n.occ).sort((a,b)=>b.occ-a.occ);if(g>=0)l=l.filter(n=>n.g===g);$('#nl').innerHTML=l.slice(0,60).map(row).join('')||'<p class="empty" style="display:block">لا يوجد راوٍ بهذا الاسم.</p>'};
 $('#n-find').oninput=draw;$$('[data-g]',v).forEach(b=>b.onclick=()=>{g=g===+b.dataset.g?-1:+b.dataset.g;$$('[data-g]',v).forEach(x=>x.setAttribute('aria-pressed',+x.dataset.g===g));draw()});draw()}
async function links(){if(!L){const j=await data('links.json');L={up:{},down:{},ch:{}};j.edges.split(';').forEach(e=>{const[t,s,c]=e.split(',').map(x=>parseInt(x,36));(L.up[s]??=[]).push([t,c]);(L.down[t]??=[]).push([s,c])});for(const k of['up','down'])for(const i in L[k])L[k][i].sort((a,b)=>b[1]-a[1]);for(const b in j.chains)L.ch[b]=j.chains[b].split(';').map(c=>{const[k,x]=c.split(':');return[parseInt(k,36),x]})}return L}
const short=n=>{const w=n.name.split(' ');let i=/^(أبو|أم|عبد)$/.test(w[0])?2:1;if(w[0]==='أبو'||w[0]==='أم')return w.slice(0,2).join(' ');if(/^(بن|بنت|ابن)$/.test(w[i])){i+=2;if(/^(عبد|أبي|أبو)$/.test(w[i-1]))i++}return w.slice(0,i).join(' ')};
function net(n){const U=(L.up[n.i]||[]).slice(0,6),D=(L.down[n.i]||[]).slice(0,6);const W=360,xs=(l,i)=>l.length>1?46+i*(W-92)/(l.length-1):W/2;const pt=(l,y,d)=>l.map(([i,c],k)=>{const x=xs(l,k),m=N[i],yy=y+(k%2)*46*d;return{x,y:yy,m,c}});const P=pt(U,54,1),R=pt(D,346,-1);
 const node=p=>`<a href="#/hadith/narrator/${p.m.id}" aria-label="${esc(p.m.name)}"><circle cx="${p.x}" cy="${p.y}" r="9" fill="${G[p.m.g][1]}"/><text x="${p.x}" y="${p.y-14}" text-anchor="middle" font-size="10.5" font-weight="600">${esc(short(p.m))}</text></a>`;
 return `<svg class="net" viewBox="0 0 ${W} 380" direction="rtl" role="group" aria-label="شبكة شيوخ الراوي وتلاميذه">${[...P,...R].map(p=>`<path d="M${p.x} ${p.y}Q${p.x} 200 180 200" fill="none" stroke="${G[p.m.g][1]}" stroke-opacity=".45" stroke-width="${Math.min(6,1+Math.log2(p.c+1)*.7)}"/>`).join('')}<circle cx="180" cy="200" r="16" fill="${G[n.g][1]}"/><rect x="90" y="222" width="180" height="26" rx="13" fill="var(--surface)" stroke="var(--line)"/><text x="180" y="240" text-anchor="middle" font-size="13" font-weight="700">${esc(short(n))}</text>${P.map(node).join('')}${R.map(node).join('')}<text x="180" y="18" text-anchor="middle" font-size="12" fill="var(--gold)" style="fill:var(--gold)">${P.length?'شيوخه':''}</text><text x="180" y="376" text-anchor="middle" font-size="12" style="fill:var(--gold)">${R.length?'تلاميذه':''}</text></svg>`}
async function narrator(v,id){await people();const n=N.id[id];if(!n)return location.replace('#/hadith/narrators');await links();const pos=[];for(const b of H.books)for(const[k,x]of L.ch[b.id])if((','+x+',').includes(','+n.i.toString(36)+','))pos.push([b.id,k]);
 const li=(t,l)=>l?.length?`<details class="card" style="padding:6px 18px"><summary>${t} · ${ar(l.length)}</summary><div class="list" style="border:0;box-shadow:none;margin-bottom:10px">${l.slice(0,60).map(([i,c])=>`<a href="#/hadith/narrator/${N[i].id}">${dot(N[i].g)}<span class="grow"><b>${esc(N[i].name)}</b><small>${ar(c)} موضعًا</small></span></a>`).join('')}</div></details>`:'';
 v.innerHTML=`<div class="stack"><div class="lead"><h1>${esc(n.name)}</h1><p class="row">${dot(n.g)} ${G[n.g][0]}${n.t?' · الطبقة '+ar(n.t):''}</p></div><div class="card stats"><div><b>${ar(n.occ)}</b><span>موضعًا</span></div><div><b>${ar(L.up[n.i]?.length||0)}</b><span>شيخًا</span></div><div><b>${ar(L.down[n.i]?.length||0)}</b><span>تلميذًا</span></div></div>
 <blockquote class="card" style="margin-inline:0"><p class="matn">${esc(n.bio)}</p><p class="dim small">ابن حجر، «تقريب التهذيب»، ترجمة ${ar(n.id)}</p></blockquote>${L.up[n.i]||L.down[n.i]?`<div class="card">${net(n)}</div>`:''}${li('شيوخه',L.up[n.i])}${li('تلاميذه',L.down[n.i])}
 <div class="sec"><h2>مواضعه في الكتب</h2></div><div class="row">${pos.slice(0,40).map(([b,k])=>`<a class="chip" href="#/hadith/${b}/n/${k}">${B[b].short} ${ar(k)}</a>`).join('')}</div>${pos.length>40?`<p class="dim small">عُرض أول ٤٠ من ${ar(pos.length)}.</p>`:''}${WARN}</div>`}

/* ---------- المصطلح والشروح ---------- */
async function terms(v){const t=await data('terms.json');v.innerHTML=`<div class="stack">${tabs('#/hadith/terms')}<div class="lead"><h1>مصطلح الحديث</h1><p>مداخل قصيرة لفهم أقسام الحديث وأحكامه.</p></div>${t.map(x=>`<details class="card" style="padding:6px 18px"><summary>${esc(x.title)}</summary><div class="gap" style="padding-bottom:14px"><p>${esc(x.body)}</p>${x.example?`<p class="note">${esc(x.example)}</p>`:''}</div></details>`).join('')}</div>`}
async function lessons(v){const l=await data('nawawi.json'),url=n=>`https://d1.islamhouse.com/data/ar/ih_sounds/chain_02/shar7-40-nawaweya-al-badr/ar-${n}-shar7-40-nawaweya-al-badr.mp3`;v.innerHTML=`<div class="stack">${tabs('#/hadith/lessons')}<div class="lead"><h1>شرح الأربعين النووية</h1><p>عبد الرزاق البدر · ${ar(l.length)} درسًا بصوته</p></div><div class="list">${l.map((x,i)=>`<button data-i="${i}"><span class="ico">${icon('play',18)}</span><span class="grow">${esc(x[1])}</span></button>`).join('')}</div></div>`;$('.list',v).onclick=e=>{const b=e.target.closest('[data-i]');if(b)player.load(l.map(x=>({url:url(x[0]),title:x[1],sub:'عبد الرزاق البدر'})),+b.dataset.i)}}
