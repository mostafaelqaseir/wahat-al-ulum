/* القرآن وعلومه: الفهرس والقراءة والتجويد والتفسير والإعراب والاستماع */
import {$,$$,esc,ar,latin,norm,icon,star,get,put,data,api,sheet,share,copy,toast,speaker,player,marked,toggleMark,link,segs,external,hl} from './core.js';
let Q;const by={};
export async function load(){if(Q)return Q;const d=await data('quran.json');Q=d;Q.name={};Q.s={};
 d.surahs.forEach(s=>{const a={n:s[0],name:s[1].normalize('NFC').replace(/[\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g,'').replace(/ٱ/g,'ا'),plain:norm(s[1]),count:s[2],rev:s[3],page:s[4]};Q.s[a.n]=a});
 Q.a=d.ayahs.map(a=>{const o={s:a[0],a:a[1],page:a[2],juz:a[3],q:a[4],m:a[5],get t(){return this._t??=plain(this.m)},get n(){return this._n??=norm(this.t.replace(/ـ?ٰ/g,'ا'))}};by[o.s+':'+o.a]=o;return o});
 Q.rule={};d.rules.forEach(r=>Q.rule[r.code]=r);return Q}
const TOK=/\[([a-z])\[([^\]]*)\]/g;
export const plain=m=>m.replace(TOK,'$2').replace(/\u200c/g,'');
const color=m=>esc(m).replace(TOK,(_,c,t)=>`<span class="tj" style="color:${Q.rule[c]?.color||'inherit'}">${t}</span>`);
export const verse=k=>by[k];export const ref=a=>`${Q.s[a.s].name} · ${ar(a.a)}`;
const mk=n=>`&nbsp;<span class="mk">${star()}<i>${ar(n)}</i></span>`;
const tabs=c=>segs([['#/quran','السور'],['#/quran/juz','الأجزاء'],['#/quran/rules','التجويد'],['#/quran/knowledge','المعارف'],['#/quran/listen','الاستماع']],c);

/* ---------- البحث ---------- */
export function jump(q){const p=norm(latin(q)).replace(/^سوره /,'');let m=latin(q).match(/^\s*(\d+)\s*[:：]\s*(\d+)\s*$/);if(m&&by[m[1]+':'+m[2]])return m[1]+'/'+m[2];
 const bare=s=>s.replace(/^ال/,'');m=p.match(/^(.+?) (?:ايه|الايه)(?: رقم)? (\d+)$/);const f=n=>Object.values(Q.s).find(s=>bare(s.plain)===bare(n));if(m){const s=f(m[1]);if(s&&by[s.n+':'+m[2]])return s.n+'/'+m[2]}
 if(/ايه الكرسي/.test(p))return '2/255';const s=f(p);return s?String(s.n):null}
export function find(q,limit=40,min=.6){const n=norm(q);if(n.length<2)return{hits:[],near:false};const f=n.replace(/ا/g,'');
 let hits=Q.a.filter(a=>a.n.includes(n));if(!hits.length&&f.length>2)hits=Q.a.filter(a=>(a._f??=a.n.replace(/ا/g,'')).includes(f));
 if(hits.length)return{hits,near:false};return{hits:VoiceKit.fuzzy(Q.a,q,a=>a.t,limit,min).map(r=>r.doc),near:true}}
export function pick(alts){for(const t of alts)if(jump(t))return t;let b=alts[0],top=0;for(const t of alts){const r=VoiceKit.fuzzy(Q.a,t,a=>a.t,1,.4)[0];if(r&&r.score>top+.02){top=r.score;b=t}}return b}
export const hitRow=(a,q)=>`<a href="#/quran/s/${a.s}/${a.a}"><span class="grow"><small>${esc(ref(a))} · صفحة ${ar(a.page)}</small><span class="verse" style="font-size:1.3rem">${hl(a.t.length>230?a.t.slice(0,230)+'…':a.t,q)}</span></span></a>`;

/* ---------- الصفحات ---------- */
export async function index(v,[sub,id]){await load();
 if(sub==='juz')return juz(v);if(sub==='rules')return rules(v);if(sub==='rule')return rule(v,id);if(sub==='knowledge')return knowledge(v,id);if(sub==='listen')return listen(v);
 const last=get('last-ayah');const L=last&&by[last];
 v.innerHTML=`<div class="stack">${tabs('#/quran')}<div class="find"><input class="field" id="q-find" type="search" placeholder="سورة أو آية أو 2:255" aria-label="بحث في القرآن" autocomplete="off"></div><div id="res" aria-live="polite"></div>
 <div id="base" class="stack">${L?`<div class="list">${link(`#/quran/s/${L.s}/${L.a}`,'mark','تابع القراءة','سورة '+esc(Q.s[L.s].name)+' · الآية '+ar(L.a))}</div>`:''}
 <div class="list">${Object.values(Q.s).map(surahRow).join('')}</div></div></div>`;
 const i=$('#q-find'),r=$('#res');i.oninput=()=>{const q=i.value.trim();$('#base').hidden=!!q;if(!q)return r.innerHTML='';r.innerHTML=results(q)};
 i.onkeydown=e=>{const j=e.key==='Enter'&&jump(i.value);if(j)location.hash='#/quran/s/'+j}}
const surahRow=s=>`<a href="#/quran/s/${s.n}"><span class="no">${star()}${ar(s.n)}</span><span class="grow"><b>سورة ${esc(s.name)}</b><small>${s.rev} · ${ar(s.count)} آية · صفحة ${ar(s.page)}</small></span><span class="chev">${icon('chev',18)}</span></a>`;
export function results(q,max=20,min=.6){const n=norm(q).replace(/^سوره /,''),j=jump(q);const ss=/^\d+$/.test(latin(q))?[Q.s[+latin(q)]].filter(Boolean):Object.values(Q.s).filter(s=>n&&s.plain.includes(n));
 const f=/^\d+$/.test(latin(q))?{hits:[]}:find(q,40,min);let h='';if(j?.includes('/')){const a=by[j.replace('/',':')];h+=`<div class="list">${hitRow(a,'')}</div>`}
 if(ss.length)h+=`<div class="list">${ss.map(surahRow).join('')}</div>`;
 if(f.hits.length)h+=`<p class="dim small">${f.near?'لم نجد العبارة بلفظها. أقرب الآيات إليها:':ar(f.hits.length)+' آية مطابقة'}</p><div class="list">${f.hits.slice(0,f.near?8:max).map(a=>hitRow(a,q)).join('')}</div>`+(f.hits.length>max&&!f.near?`<p class="dim small">عُرضت أول ${ar(max)}. أضف كلمة لتضييق البحث.</p>`:'');
 return `<div class="stack">${h||'<p class="empty">لا توجد نتيجة. جرّب كلمات أقل.</p>'}</div>`}
function juz(v){const J=[];Q.a.forEach(a=>{if(!J[a.juz])J[a.juz]={n:a.juz,f:a,q:[]};if(!J[a.juz].q.some(x=>x.q===a.q))J[a.juz].q.push(a)});
 v.innerHTML=`<div class="stack">${tabs('#/quran/juz')}${J.filter(Boolean).map(j=>`<details class="card" style="padding:6px 18px"><summary>الجزء ${ar(j.n)} <span class="dim small" style="font-weight:400">· ${esc(ref(j.f))}</span></summary><div class="list" style="margin:6px 0 12px;border:0;box-shadow:none">${j.q.map(a=>{const h=(a.q-1)%4,z=Math.ceil(a.q/4);return `<a href="#/quran/s/${a.s}/${a.a}"><span class="grow"><b>${h?['','ربع','نصف','ثلاثة أرباع'][h]+' الحزب '+ar(z):'الحزب '+ar(z)}</b><small>${esc(ref(a))} · صفحة ${ar(a.page)}</small></span></a>`}).join('')}</div></details>`).join('')}</div>`}
const ruleCount=()=>{if(Q.rc)return Q.rc;const c=Q.rc={};Q.a.forEach(a=>new Set([...a.m.matchAll(TOK)].map(m=>m[1])).forEach(x=>c[x]=(c[x]||0)+1));return c};
function rules(v){const c=ruleCount();v.innerHTML=`<div class="stack">${tabs('#/quran/rules')}<div class="lead"><h1>أحكام التجويد</h1><p>كل لون في نص المصحف يدل على حكم. افتح الحكم لتقرأ تعريفه وأمثلته.</p></div>${Q.categories.map(k=>`<h2 class="small dim" style="margin-top:22px">${esc(k)}</h2><div class="list">${Q.rules.filter(r=>r.category===k).map(r=>`<a href="#/quran/rule/${r.code}"><span class="dot" style="background:${r.color}"></span><span class="grow"><b>${esc(r.name)}</b><small>في ${ar(c[r.code]||0)} آية</small></span><span class="chev">${icon('chev',18)}</span></a>`).join('')}</div>`).join('')}</div>`}
function rule(v,id){const r=Q.rule[id];if(!r)return location.replace('#/quran/rules');const ex=Q.a.filter(a=>a.m.includes('['+id+'[')).sort((a,b)=>a.m.length-b.m.length).slice(0,14);
 v.innerHTML=`<div class="stack"><div class="lead"><h1><span class="dot" style="display:inline-block;background:${r.color}"></span> ${esc(r.name)}</h1></div><div class="card gap"><p>${esc(r.definition)}</p>${r.letters?`<p><b>حروفه:</b> ${esc(r.letters)}</p>`:''}${r.how?`<p><b>كيف تنطقه:</b> ${esc(r.how)}</p>`:''}${r.source?`<p class="dim small">المصدر: ${esc(r.source)}</p>`:''}</div><div class="sec"><h2>أمثلة</h2></div><div class="list">${ex.map(a=>`<a href="#/quran/s/${a.s}/${a.a}"><span class="grow"><small>${esc(ref(a))}</small><span class="verse">${esc(a.m).replace(TOK,(_,c,t)=>c===id?`<span class="tj" style="color:${r.color}">${t}</span>`:t)}</span></span></a>`).join('')}</div></div>`}
async function knowledge(v,id){const K=await data('knowledge.json');const e=K.items.find(x=>x.id===id);
 if(e){v.innerHTML=`<article class="stack"><div class="lead"><h1>${esc(e.title)}</h1><p>${esc(e.subtitle||'')}</p></div>${(e.ayahs||[]).map(a=>by[a.surah+':'+a.ayah]).filter(Boolean).map(a=>`<a class="card" style="display:block;text-decoration:none;color:inherit" href="#/quran/s/${a.s}/${a.a}"><span class="verse">${esc(a.t)}</span><small class="dim">${esc(ref(a))}</small></a>`).join('')}<div class="card gap"><p>${esc(e.summary)}</p>${(e.points||[]).map(p=>`<h3>${esc(p.heading)}</h3><p>${esc(p.text)}</p>`).join('')}</div>${(e.sources||[]).length?`<div class="note"><b>المصادر</b>${e.sources.map(s=>`<p>${esc(s.book)} · ${esc(s.author||'')}${s.note?' · '+esc(s.note):''}</p>`).join('')}</div>`:''}</article>`;return}
 const s=K.sections.find(x=>x.id===id)||K.sections[0];
 v.innerHTML=`<div class="stack">${tabs('#/quran/knowledge')}<div class="scroll">${K.sections.map(x=>`<a class="chip" href="#/quran/knowledge/${x.id}" ${x===s?'aria-current="page"':''}>${esc(x.title)}</a>`).join('')}</div><p class="note">${esc(s.intro)}</p><div class="list">${K.items.filter(x=>x.section===s.id).map(x=>link('#/quran/knowledge/'+x.id,'',esc(x.title),esc(x.subtitle||''))).join('')}</div></div>`}

/* ---------- القراءة ---------- */
let seen;
export async function surah(v,[n,a]){await load();n=+n;const S=Q.s[n];if(!S)return location.replace('#/quran');const list=Q.a.filter(x=>x.s===n);const tj=get('tajweed',true);
 let pg=0,h='';list.forEach(x=>{if(x.page!==pg){h+=(pg?'</div>':'')+`<div class="pgno">صفحة ${ar(x.page)} · الجزء ${ar(x.juz)}</div><div class="pg">`;pg=x.page}
  h+=`<span class="ay" id="v${x.a}" data-a="${x.a}" role="button" tabindex="0" aria-label="الآية ${ar(x.a)}">${tj?color(x.m):esc(x.t)}${mk(x.a)}</span> `});h+='</div>';
 v.innerHTML=`<article><header class="band"><h1>سورة ${esc(S.name)}</h1><p class="dim small">${S.rev} · ${ar(S.count)} آية</p></header>
 <div class="row" style="margin-bottom:8px"><button class="btn" data-play>${icon('play',18)} استماع</button><button class="chip" data-tj aria-pressed="${tj}">ألوان التجويد</button><button class="chip" data-size="-1" aria-label="تصغير الخط">أ−</button><button class="chip" data-size="1" aria-label="تكبير الخط">أ+</button><a class="chip" href="#/quran/page/${list[0].page}">صورة المصحف</a></div>
 ${n!==1&&n!==9?'<p class="basm">بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ</p>':''}<div class="mushaf">${h}</div>
 <div class="row" style="justify-content:space-between;margin-top:26px">${n>1?`<a class="btn soft" href="#/quran/s/${n-1}">سورة ${esc(Q.s[n-1].name)}</a>`:'<i></i>'}${n<114?`<a class="btn soft" href="#/quran/s/${n+1}">سورة ${esc(Q.s[n+1].name)}</a>`:''}</div></article>`;
 $('[data-play]',v).onclick=()=>play(n,1);$('[data-tj]',v).onclick=()=>{put('tajweed',!tj);surah(v,[n,get('last-ayah','').split(':')[1]])};
 $$('[data-size]',v).forEach(b=>b.onclick=()=>size(+b.dataset.size));
 const open=e=>{const t=e.target.closest('.ay');if(t){e.preventDefault?.();ayah(by[n+':'+t.dataset.a])}};$('.mushaf',v).onclick=open;$('.mushaf',v).onkeydown=e=>{if(e.key==='Enter'||e.key===' ')open(e)};
 seen?.disconnect();if(a&&by[n+':'+a]){put('last-ayah',n+':'+a);const e=$('#v'+a);e.classList.add('on');const go=()=>e.isConnected&&e.scrollIntoView({block:'center'});go();setTimeout(go,120);setTimeout(go,420);setTimeout(()=>e.classList.remove('on'),3500)}else{put('last-ayah',n+':1')}
 setTimeout(()=>{if(!v.isConnected||!$('.mushaf',v))return;seen=new IntersectionObserver(es=>{const t=es.filter(x=>x.isIntersecting)[0];if(t)put('last-ayah',n+':'+t.target.dataset.a)},{rootMargin:'-25% 0px -65% 0px'});$$('.ay',v).forEach(e=>seen.observe(e))},1200)}
export function size(d){const s=Math.min(1.7,Math.max(.8,+(get('read',1)+d*.1).toFixed(2)));put('read',s);document.documentElement.style.setProperty('--read',s)}

export async function page(v,[p]){await load();p=Math.min(604,Math.max(1,+p||1));const l=Q.a.filter(a=>a.page===p),pad=String(p).padStart(3,'0');put('last-ayah',l[0].s+':'+l[0].a);
 v.innerHTML=`<div class="stack page"><div class="row" style="justify-content:space-between"><a class="btn soft" ${p>1?`href="#/quran/page/${p-1}"`:'hidden'}>السابقة</a><b>صفحة ${ar(p)}</b><a class="btn soft" ${p<604?`href="#/quran/page/${p+1}"`:'hidden'}>التالية</a></div>
 <img class="${p>(page.last||0)?'fwd':'bwd'}" alt="صفحة ${ar(p)} من مصحف المدينة" src="https://motakafi-mushaf.pages.dev/images/hafs/${pad}.webp"><p class="empty" hidden>تعذّرت صورة الصفحة. اقرأ النص بدلًا منها.</p><a class="btn" style="width:100%" href="#/quran/s/${l[0].s}/${l[0].a}">قراءة النص والتفسير</a>
 <form class="find"><input class="field" inputmode="numeric" aria-label="رقم الصفحة" placeholder="رقم الصفحة ١ إلى ٦٠٤"><button class="btn soft">اذهب</button></form></div>`;
 page.last=p;$('img',v).onerror=e=>{e.target.hidden=true;$('.empty',v).hidden=false};$('form',v).onsubmit=e=>{e.preventDefault();const n=+latin($('.field',v).value);if(n>0&&n<605)location.hash='#/quran/page/'+n};
 let x0;const im=$('img',v);im.ontouchstart=e=>x0=e.touches[0].clientX;im.ontouchend=e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>60){const n=p+(d>0?1:-1);if(n>0&&n<605)location.hash='#/quran/page/'+n}}}

/* ---------- ورقة الآية ---------- */
const BOOKS=[[16,'الميسر','نخبة من العلماء'],[91,'السعدي','عبد الرحمن السعدي'],[14,'ابن كثير','إسماعيل بن كثير'],[94,'البغوي','الحسين البغوي'],[90,'القرطبي','محمد القرطبي'],[15,'الطبري','ابن جرير الطبري'],[93,'الوسيط','محمد سيد طنطاوي']];
const clean=h=>{const d=new DOMParser().parseFromString(h.replace(/<br\s*\/?>|<\/p>/gi,'\n'),'text/html');return d.body.textContent.replace(/\n{3,}/g,'\n\n').trim()};
export function ayah(a,tab='tafsir'){const id='q'+a.s+':'+a.a,href=`#/quran/s/${a.s}/${a.a}`;put('last-ayah',a.s+':'+a.a);
 const d=sheet('سورة '+Q.s[a.s].name+' · '+ar(a.a),`<p class="verse">${color(a.m)}${mk(a.a)}</p>
 <div class="row"><button class="btn" data-x="play">${icon('play',18)} استماع</button><button class="chip" data-x="mark" aria-pressed="${marked(id)}">${icon('mark',18)} حفظ</button><button class="chip" data-x="copy">نسخ</button><button class="chip" data-x="share">مشاركة</button></div>
 <div class="seg" role="tablist">${[['tafsir','التفسير'],['irab','الإعراب'],['rules','التجويد'],['more','فوائد']].map(([k,t])=>`<button role="tab" data-t="${k}">${t}</button>`).join('')}</div><div id="ay-body" class="gap" aria-live="polite"></div>
 <div class="row" style="justify-content:space-between"><button class="btn soft" data-x="prev">السابقة</button><button class="btn soft" data-x="next">التالية</button></div>`);
 const body=$('#ay-body',d),txt=`﴿${a.t.replace(/۞\s*/,'')}﴾ [${Q.s[a.s].name}: ${ar(a.a)}]`;let ver=0;
 const show=async t=>{const my=++ver;$$('[data-t]',d).forEach(b=>b.setAttribute('aria-selected',b.dataset.t===t));
  if(t==='tafsir'){const b=get('tafsir',16);body.innerHTML=`<div class="scroll">${BOOKS.map(x=>`<button class="chip" data-b="${x[0]}" aria-pressed="${x[0]===b}">${x[1]}</button>`).join('')}</div><div id="tx" class="load">جارٍ جلب التفسير…</div>`;$('[aria-pressed=true]',body)?.scrollIntoView({inline:'center',block:'nearest'});
   $$('[data-b]',body).forEach(x=>x.onclick=()=>{put('tafsir',+x.dataset.b);show('tafsir')});
   try{const j=await api(`https://api.quran.com/api/v4/tafsirs/${b}/by_ayah/${a.s}:${a.a}`);if(my!==ver)return;const s=clean(j.tafsir?.text||'');if(!s)throw 0;const B=BOOKS.find(x=>x[0]===b);$('#tx',body).className='card gap';$('#tx',body).innerHTML=`<p style="white-space:pre-line;line-height:2">${esc(s)}</p><p class="dim small">${B[1]} · ${B[2]} · عبر Quran.com</p><div class="row"><button class="chip" data-say>${icon('ear',18)} قراءة بصوت الجهاز</button></div>`;$('[data-say]',body).onclick=e=>speaker(e.currentTarget,s)}
   catch{if(my===ver)err('تعذّر جلب التفسير.',()=>show(t))}}
  if(t==='irab'){body.innerHTML='<div id="tx" class="load">جارٍ جلب كتب الإعراب…</div>';try{const base=`https://api.quranpedia.net/v1/ayah/${a.s}/${a.a}/`;const l=await api(base+'e3rab');if(my!==ver)return;const books=(Array.isArray(l)?l:l.books||l.data||[]).filter(b=>b&&b.id);if(!books.length)throw 0;
    const cur=books.find(b=>b.id===get('irab'))||books[0];body.innerHTML=`<select class="field" aria-label="كتاب الإعراب">${books.map(b=>`<option value="${esc(b.id)}" ${b===cur?'selected':''}>${esc(b.name)}</option>`).join('')}</select><div id="tx" class="load">جارٍ جلب النص…</div>`;$('select',body).onchange=e=>{put('irab',books.find(b=>String(b.id)===e.target.value).id);show('irab')};
    const j=await api(base+'book/'+cur.id);if(my!==ver)return;const s=(j.content||[]).map(c=>clean(c.text||'')).filter(Boolean).join('\n\n');if(!s)throw 0;$('#tx',body).className='card';$('#tx',body).innerHTML=`<p style="white-space:pre-line;line-height:2">${esc(s)}</p><p class="dim small">${esc(cur.name)} · عبر Quranpedia</p>`}
   catch{if(my===ver)err('تعذّر جلب الإعراب لهذه الآية.',()=>show(t))}}
  if(t==='rules'){const c=[...new Set([...a.m.matchAll(TOK)].map(m=>m[1]))].map(x=>Q.rule[x]).filter(Boolean);body.innerHTML=`<div class="list">${c.map(r=>`<a href="#/quran/rule/${r.code}"><span class="dot" style="background:${r.color}"></span><span class="grow"><b>${esc(r.name)}</b><small>${esc(r.definition)}</small></span></a>`).join('')}</div>`}
  if(t==='more'){const K=await data('knowledge.json').catch(()=>({items:[]}));if(my!==ver)return;const k=K.items.filter(e=>e.ayahs.some(x=>x.surah===a.s&&x.ayah===a.a));body.innerHTML=`${k.length?`<div class="list">${k.map(e=>link('#/quran/knowledge/'+e.id,'leaf',esc(e.title),esc(e.subtitle||''))).join('')}</div>`:'<p class="dim">لا توجد فائدة مسجّلة لهذه الآية.</p>'}<p class="dim small">صفحة ${ar(a.page)} · الجزء ${ar(a.juz)} · الحزب ${ar(Math.ceil(a.q/4))}</p><label class="small" for="nt"><b>ملاحظتي</b></label><textarea id="nt" class="field" rows="3" placeholder="تُحفظ في هذا المتصفح فقط">${esc(get('notes',{})[id]||'')}</textarea>`;$('#nt',body).oninput=e=>{const n=get('notes',{});e.target.value.trim()?n[id]=e.target.value:delete n[id];put('notes',n)}}};
 const err=(m,f)=>{const t=$('#tx',body)||body;t.className='';t.innerHTML=`<p class="dim">${m}</p><button class="btn soft">إعادة المحاولة</button>`;$('button',t).onclick=f};
 d.onclick=e=>{const t=e.target.closest('[data-t]');if(t)return show(t.dataset.t);const l=e.target.closest('a[href^="#/"]');if(l)return d.close();const x=e.target.closest('[data-x]')?.dataset.x;if(!x)return;
  if(x==='play'){d.close();play(a.s,a.a)}if(x==='mark')e.target.closest('button').setAttribute('aria-pressed',toggleMark({id,type:'آية',title:ref(a),text:a.t.slice(0,110),href}));if(x==='copy')copy(txt);if(x==='share')share('القرآن الكريم',txt,href);
  if(x==='next'||x==='prev'){const n=Q.a[Q.a.indexOf(a)+(x==='next'?1:-1)];if(n)ayah(n)}};
 show(tab)}

/* ---------- الاستماع ---------- */
const RECITERS=[['Husary_128kbps','محمود خليل الحصري'],['Minshawy_Murattal_128kbps','محمد صديق المنشاوي'],['Alafasy_128kbps','مشاري العفاسي'],['Abdul_Basit_Murattal_192kbps','عبد الباسط عبد الصمد'],['MaherAlMuaiqly128kbps','ماهر المعيقلي'],['Abdurrahmaan_As-Sudais_192kbps','عبد الرحمن السديس']];
const reciter=()=>RECITERS.find(r=>r[0]===get('reciter'))||RECITERS[0];
export async function play(s,from=1){await load();const r=reciter(),z=n=>String(n).padStart(3,'0');const l=Q.a.filter(a=>a.s===+s&&a.a>=from).map(a=>({url:`https://everyayah.com/data/${r[0]}/${z(a.s)}${z(a.a)}.mp3`,title:ref(a),sub:r[1],s:a.s,a:a.a}));
 player.load(l,0,t=>{$$('.ay.on').forEach(e=>e.classList.remove('on'));if(t&&location.hash.startsWith('#/quran/s/'+t.s)){const e=$('#v'+t.a);if(e){e.classList.add('on');const b=e.getBoundingClientRect();if(b.top<90||b.bottom>innerHeight-190)e.scrollIntoView({block:'center',behavior:'smooth'})}}})}
async function listen(v){const S=await data('sounds.json');const names={91:'تفسير السعدي المسموع',16:'التفسير الميسر مع التلاوة',15:'الخلاصة من تفسير الطبري',14:'التعليق على تفسير ابن كثير · عبد الكريم الخضير',90:'التعليق على تفسير القرطبي · عبد الكريم الخضير',gharib:'الميسّر في غريب القرآن'};
 const rows=k=>S[k].map(([a,b,c,d])=>k==='91'?{title:'سورة '+Q.s[a].name,url:b}:k==='15'?{title:b,url:'https://server17.mp3quran.net/tafseer/tabri/'+c}:{title:a,url:b});
 v.innerHTML=`<div class="stack">${tabs('#/quran/listen')}<div class="card gap"><h2>تلاوة آية بآية</h2><p class="dim small">يتابع النص الآية المقروءة أثناء الاستماع.</p><label class="sr" for="rc">القارئ</label><select id="rc" class="field">${RECITERS.map(r=>`<option value="${r[0]}" ${r===reciter()?'selected':''}>${r[1]}</option>`).join('')}</select><label class="sr" for="rs">السورة</label><select id="rs" class="field">${Object.values(Q.s).map(s=>`<option value="${s.n}">${ar(s.n)} · ${esc(s.name)}</option>`).join('')}</select><button class="btn" id="go">${icon('play',18)} تشغيل</button></div>
 <div class="card gap"><h2>دروس وتفاسير مسموعة</h2><label class="sr" for="sk">السلسلة</label><select id="sk" class="field">${Object.keys(names).filter(k=>S[k]).map(k=>`<option value="${k}">${names[k]}</option>`).join('')}</select><div class="list" id="sl" style="max-height:60vh;overflow:auto"></div></div></div>`;
 $('#rc').onchange=e=>put('reciter',e.target.value);$('#go').onclick=()=>{location.hash='#/quran/s/'+$('#rs').value;play($('#rs').value)};
 const draw=()=>{const k=$('#sk').value,l=rows(k);$('#sl').innerHTML=l.map((x,i)=>`<button data-i="${i}"><span class="ico">${icon('play',18)}</span><span class="grow">${esc(x.title)}</span></button>`).join('');$('#sl').onclick=e=>{const b=e.target.closest('[data-i]');if(b)player.load(l.map(x=>({...x,sub:names[k]})),+b.dataset.i)}};$('#sk').onchange=draw;draw()}
