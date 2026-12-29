/* الهيكل والتنقل والصفحة الرئيسية والبحث الشامل والمحفوظات */
import {$,$$,esc,ar,norm,icon,logo,star,get,put,data,sheet,closeSheet,toast,marks,link,segs,fail,share,copy,motion,reveal,tilt} from './core.js';
import * as Qr from './quran.js';import * as Hd from './hadith.js';import * as Cr from './creed.js';

const view=$('#view'),bar=$('#bar'),nav=$('#nav');
const TABS=[['','home','الرئيسية'],['quran','book','القرآن'],['hadith','hadith','الحديث'],['aqida','creed','العقيدة'],['more','more','المزيد']];
nav.innerHTML=`<div class="brand"><i class="lg">${logo()}</i><span>واحة العلوم<br>الإسلامية</span></div>`+TABS.map(([r,i,t])=>`<a href="#/${r}" data-r="${r}">${icon(i,24)}<span>${t}</span></a>`).join('');
const TITLES={'':'واحة العلوم الإسلامية',quran:'القرآن وعلومه',hadith:'الحديث وعلومه',aqida:'العقيدة وعلومها',tawhid:'التوحيد',library:'المكتبة',search:'البحث',saved:'محفوظاتي',more:'المزيد',settings:'الإعدادات',about:'المصادر والمنهجية'};
const PAGES={'':home,quran:(v,p)=>p[0]==='s'?Qr.surah(v,p.slice(1)):p[0]==='page'?Qr.page(v,p.slice(1)):Qr.index(v,p),hadith:Hd.index,aqida:Cr.aqida,tawhid:Cr.tawhid,library:(v,p)=>Cr.library(v,p),search,saved,settings,about,more};
let ver=0,trail=0;const pos=new Map();let cur='';
async function route(){closeSheet();document.body.style.overflow='';$$('dialog.trip').forEach(d=>d.close());VoiceKit.stop();const[path,qs]=location.hash.replace(/^#\/?/,'').split('?'),p=path.split('/').filter(Boolean).map(x=>{try{return decodeURIComponent(x)}catch{return x}}),r=p[0]||'',my=++ver;pos.set(cur,scrollY);cur=location.hash;
 const fn=PAGES[r]||PAGES[''],tab=r==='tawhid'?'aqida':['library','saved','settings','about'].includes(r)?'more':r;$$('a',nav).forEach(a=>a.dataset.r===tab?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 bar.innerHTML=`<div>${r?`<button class="ib" id="bk" aria-label="رجوع">${icon('back')}</button>`:''}<h2>${TITLES[r]||TITLES['']}</h2>${r==='search'?'':`<a class="find1" href="#/search">${icon('search',20)} بحث</a>`}</div>`;
 if(r)$('#bk').onclick=()=>{if(trail>0){trail-=2;history.back()}else location.hash='#/'+(p.length>1?parent(p):'')};trail++;
 const box=document.createElement('div');box.id='view';const t=setTimeout(()=>{if(my===ver){$('#view').innerHTML='<div class="load">جارٍ التحميل…</div>'}},180);
 const host=$('#view');try{host.style.animation='none';host.replaceChildren();void host.offsetWidth;host.style.animation='';await fn(host,p.slice(1),new URLSearchParams(qs||''));clearTimeout(t)}
 catch(e){clearTimeout(t);if(my!==ver)return;console.error(e);host.innerHTML=fail();$('[data-again]',host).onclick=route}
 if(my!==ver)return;const h=$('h1',host);document.title=(h&&r?h.textContent.trim()+' · ':'')+'واحة العلوم الإسلامية';if(!/^quran\/s\/\d+\/\d+/.test(path))scrollTo(0,back?pos.get(cur)||0:0);back=false;reveal(host)}
const parent=p=>p[1]==='network'?'hadith':p[0]==='quran'&&(p[1]==='s'||p[1]==='page')?'quran':p[0]==='quran'&&p[1]==='rule'?'quran/rules':p[0]==='hadith'&&p[1]==='narrator'?'hadith/narrators':p[0]==='hadith'&&p.length>2?'hadith/'+p[1]:p[0];
let back=false;addEventListener('popstate',()=>back=true);document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))setTimeout(()=>back=false)},true);
addEventListener('hashchange',route);

/* ---------- الرئيسية ---------- */
const DAY=['20:114','2:152','2:186','3:139','13:28','14:7','39:53','65:3','94:5','2:286','16:97','49:13','3:103','25:63'];
async function home(v){const day=Math.floor(Date.now()/864e5);
 v.innerHTML=`<div class="stack"><section class="hero"><i class="lg">${logo()}</i><div><h1>واحة العلوم الإسلامية</h1><p>القرآن والحديث والعقيدة في مكان واحد</p></div></section>
 <form class="ask" id="hf"><input class="field" id="g-find" type="search" placeholder="عمّ تبحث؟" aria-label="بحث شامل" autocomplete="off"><button class="send" aria-label="بحث">${icon('up',22)}</button></form>
 <div class="scroll hints">${['إن مع العسر يسرا','إنما الأعمال بالنيات','آية الكرسي','بني الإسلام على خمس','فتح الباري'].map(x=>`<a class="chip" href="#/search?q=${encodeURIComponent(x)}">${x}</a>`).join('')}</div>
 <nav class="paths" aria-label="المسارات">${[['quran','book','القرآن وعلومه','قراءة وتفسير وتجويد واستماع'],['hadith','hadith','الحديث وعلومه','الكتب الستة والرواة والشروح'],['aqida','creed','العقيدة','الطحاوية وكتب العقيدة'],['tawhid','tawhid','التوحيد','كتاب التوحيد بأبوابه']].map(([h,i,t,s])=>`<a class="card path" href="#/${h}">${star('bgi')}<span class="ico">${icon(i,27)}</span><b>${t}</b><small>${s}</small></a>`).join('')}</nav>
 <div id="cont"></div><div class="two stack"><section class="card today"><header><b>آية اليوم</b><span id="ar"></span></header><div id="ad"><div class="load"></div></div></section><section class="card today"><header><b>حديث اليوم</b><span id="hr"></span></header><div id="hd"><div class="load"></div></div></section></div>
 <div class="list">${link('#/hadith/network/tree','hadith','شجرة الرواية','من النبي ﷺ إلى أصحاب الكتب الستة')}${link('#/hadith/network/orbits','sky','مدارات الرواة','الطبقات تدور جيلًا بعد جيل')}${link('#/library','shelf','المكتبة','٣٬٥٨٣ كتابًا في تسعة أقسام')}</div>
 <p style="text-align:center"><button class="btn soft" id="sh">مشاركة التطبيق</button></p></div>`;
 tilt(v);
 $('#hf').onsubmit=e=>{e.preventDefault();const q=$('#g-find').value.trim();if(q)location.hash='#/search?q='+encodeURIComponent(q)};
 $('#sh').onclick=shareApp;
 Qr.load().then(()=>{if(!$('#ad'))return;const a=Qr.verse(DAY[day%DAY.length]),l=Qr.verse(get('last-ayah',''));$('#ar').textContent=Qr.ref(a);$('#ad').innerHTML=`<p class="verse">${esc(a.t)}</p><a class="btn soft" style="margin-top:12px" href="#/quran/s/${a.s}/${a.a}">افتح الآية</a>`;
  const h=get('last-hadith');Hd.load().then(()=>{const c=$('#cont');if(c&&(l||h))c.innerHTML=`<div class="list">${l?link(`#/quran/s/${l.s}/${l.a}`,'mark','تابع القراءة في المصحف',esc(Qr.ref(l))):''}${h?link(`#/hadith/${h[0]}/n/${h[1]}`,'mark','تابع قراءة الحديث',esc(Hd.title(...h))):''}</div>`}).catch(()=>{})}).catch(()=>{$('#ad')&&($('#ad').textContent='تعذّر التحميل.')});
 Hd.load().then(async H=>{const[b,n]=H.daily[day%H.daily.length],r=await Hd.get1(b,n);if(!$('#hd')||!r)return;$('#hr').textContent=Hd.title(b,n);$('#hd').innerHTML=`<p class="hd">${Hd.text(r[0][1])}</p><div class="row" style="margin-top:12px" data-h="${b}:${n}"><button class="btn" data-c="say" data-rec="1">${icon('play',18)} استماع</button><a class="btn soft" href="#/hadith/${b}/n/${n}">افتح الحديث</a></div>`;$('[data-c=say]',$('#hd')).onclick=e=>Hd.sayHadith(e.currentTarget,b,r[0])}).catch(()=>{$('#hd')&&($('#hd').textContent='تعذّر التحميل.')})}

/* ---------- البحث الشامل ---------- */
let alts=[];
async function search(v,p,qs){const kind=p[0]||'all',q=(qs.get('q')||'').trim(),only=qs.get('b')||'';const u=(k,x=q)=>`#/search/${k}?q=${encodeURIComponent(x)}`;
 v.innerHTML=`<div class="stack"><form class="find"><input class="field" id="s-find" type="search" value="${esc(q)}" placeholder="اكتب أو تحدّث" aria-label="بحث شامل" autocomplete="off"><button class="btn">بحث</button></form>${q?`<nav class="scroll" aria-label="تصفية النتائج">${[['all','الكل'],['quran','القرآن'],['hadith','الحديث'],['people','الرواة'],['creed','العقيدة'],['books','الكتب']].map(([k,t])=>`<a class="chip" href="${u(k)}" ${k===kind?'aria-current="page"':''}>${t}</a>`).join('')}</nav>`:''}<div id="out" class="stack" aria-live="polite"></div></div>`;
 $('form',v).onsubmit=e=>{e.preventDefault();const x=$('#s-find').value.trim();if(x)location.hash=u(kind,x)};const out=$('#out'),A=alts;alts=[];
 if(!q){out.innerHTML=`<div class="note">أمثلة: ${['إن مع العسر يسرا','إنما الأعمال بالنيات','سورة الكهف','ابن تيمية'].map(x=>`<a href="${u('all',x)}">${x}</a>`).join(' · ')}</div>`;$('#s-find').focus();return}
 const sec=(t,k)=>{const d=document.createElement('section');d.className='gap';d.innerHTML=(kind==='all'?`<div class="sec"><h2>${t}</h2><a href="${u(k)}">الكل</a></div>`:'')+'<div class="load"></div>';out.append(d);return h=>{if(!d.isConnected)return;$('.load',d)?.remove();if(!h&&kind==='all')return d.remove();d.insertAdjacentHTML('beforeend',h||'<p class="empty">لا توجد نتيجة. جرّب كلمات أقل أو لفظًا آخر.</p>');return d}};const on=k=>kind==='all'||kind===k,max=kind==='all'?4:40;const jobs=[];
 const run=(k,t,f)=>{if(!on(k))return;const put=sec(t,k);jobs.push(f(put).catch(e=>{console.error(e);put('<p class="dim">تعذّر البحث في هذا القسم. تأكد من الاتصال.</p>')}))};
 run('quran','القرآن',async put=>{await Qr.load();const h=Qr.results(q,max,kind==='all'?.85:.6);put(h.includes('class="empty"')?'':h)});
 run('people','الرواة',async put=>{await Hd.people();const words=q.split(/\s+/).length;const l=kind==='all'&&words>5?[]:Hd.narratorHits(q,max).filter(n=>kind!=='all'||norm(n.name).includes(norm(q)));put(l.length?`<div class="list">${l.map(Hd.rowOf).join('')}</div>`:'')});
 run('creed','العقيدة والتوحيد',async put=>{const l=(await Cr.creedHits(q)).slice(0,max);put(l.length?`<div class="list">${l.map(([h,t,x])=>link(h,'',esc(t),esc(x.slice(0,150)))).join('')}</div>`:'')});
 run('books','الكتب',async put=>{const l=await Cr.bookHits(q);put(l.length?`<p class="dim small">${ar(l.length)} كتاب</p><div class="list">${l.slice(0,max).map(Cr.bookRow).join('')}</div>`:'')});
 run('hadith','الحديث',async put=>{const ld=$$('.load',out).at(-1);if(ld)ld.innerHTML='جارٍ البحث في الكتب الستة<br><progress max="6" value="0"></progress>';await Hd.load();const r=await Hd.search(q,only,A,d=>{const g=ld&&$('progress',ld);if(g)g.value=d});if(!r.hits.length)return put(r.bad.length?`<p class="dim">تعذّر تحميل: ${r.bad.join('، ')}</p>`:'');
  const seen=new Map();let n=0;const per=kind==='all'?3:12;const d=put(`<p class="dim small">${r.near?'لم نجد العبارة بلفظها. أقرب الأحاديث إليها:':ar(r.hits.length)+' نتيجة، والمطابق بلفظه أولًا'}${r.bad.length?' · لم يُحمّل: '+r.bad.join('، '):''}</p><div class="stack" data-l></div><div data-m></div>`);if(!d)return;
  const add=async()=>{const l=r.hits.slice(n,n+per);n+=per;const f=await Promise.all(l.map(h=>Hd.full(h)));l.forEach((h,i)=>{if(f[i]){seen.set(h.b+h.n,f[i]);$('[data-l]',d).insertAdjacentHTML('beforeend',Hd.card(h.b,f[i],r.near?'':q))}});$('[data-m]',d).innerHTML=kind!=='all'&&n<r.hits.length?`<button class="btn soft" style="width:100%">عرض المزيد · ${ar(r.hits.length-n)}</button>`:''};$('[data-m]',d).onclick=e=>e.target.closest('button')&&add();Hd.wire($('[data-l]',d),(b,x)=>seen.get(b+x));await add()});
 Promise.all(jobs).then(()=>{if(out.isConnected&&!out.children.length)out.innerHTML='<p class="empty">لا توجد نتيجة. جرّب كلمات أقل أو لفظًا آخر.</p>'})}

/* ---------- المزيد ---------- */
async function more(v){const n=marks().length;v.innerHTML=`<div class="stack"><div class="lead"><h1>المزيد</h1></div><div class="list">${link('#/saved','mark','محفوظاتي',n?ar(n)+' محفوظ':'ما تحفظه من آيات وأحاديث')}${link('#/library','shelf','المكتبة','٣٬٥٨٣ كتابًا في تسعة أقسام')}${link('#/settings','gear','الإعدادات','المظهر وحجم الخط والصوت')}</div>
 <div class="list">${link('#/quran/rules','text','أحكام التجويد','بالألوان والأمثلة')}${link('#/hadith/terms','cap','مصطلح الحديث','دروس قصيرة للمبتدئ')}</div>
 <div class="list">${link('#/about','info','المصادر والمنهجية','من أين جاءت النصوص والتسجيلات')}<button id="sh"><span class="ico">${icon('share',22)}</span><span class="grow"><b>مشاركة التطبيق</b><small>أرسل الرابط لمن تحب</small></span></button></div></div>`;$('#sh').onclick=shareApp}
const shareApp=()=>share('واحة العلوم الإسلامية','واحة العلوم الإسلامية: القرآن بتفسيره وتلاوته، والكتب الستة مسموعة، والعقيدة، في تطبيق واحد مجاني.','#/');

/* ---------- المحفوظات والإعدادات ---------- */
async function saved(v){const l=marks(),n=Object.entries(get('notes',{}));await Qr.load();
 v.innerHTML=`<div class="stack"><div class="lead"><h1>محفوظاتي</h1><p>محفوظة في هذا المتصفح فقط. صدّر نسخة إن أردت نقلها إلى جهاز آخر.</p></div>${l.length?`<div class="list">${l.map(m=>`<div><a class="grow" style="text-decoration:none;color:inherit" href="${esc(m.href)}"><small>${esc(m.type||'')}</small><b>${esc(m.title)}</b><small>${esc(m.text||'')}</small></a><button class="ib" data-d="${esc(m.id)}" aria-label="حذف ${esc(m.title)}">${icon('x',18)}</button></div>`).join('')}</div>`:`<div class="card empty">${icon('mark')}<p>لا توجد محفوظات بعد. اضغط «حفظ» عند أي آية أو حديث أو باب.</p></div>`}
 ${n.length?`<div class="sec"><h2>ملاحظاتي على الآيات</h2></div><div class="list">${n.map(([k,t])=>{const a=Qr.verse(k.slice(1));return a?link(`#/quran/s/${a.s}/${a.a}`,'',esc(Qr.ref(a)),esc(t)):''}).join('')}</div>`:''}
 <div class="row"><button class="btn soft" id="ex">تصدير نسخة</button><label class="btn soft">استيراد نسخة<input class="sr" type="file" accept="application/json" id="im"></label></div></div>`;
 $$('[data-d]',v).forEach(b=>b.onclick=()=>{put('marks',marks().filter(m=>m.id!==b.dataset.d));saved(v)});
 $('#ex').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'wahat-al-ulum',marks:marks(),notes:get('notes',{})},null,1)],{type:'application/json'}));a.download='wahat-al-ulum.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)};
 $('#im').onchange=async e=>{try{const j=JSON.parse(await e.target.files[0].text());if(j.app!=='wahat-al-ulum'||!Array.isArray(j.marks))throw 0;const m=marks(),ids=new Set(m.map(x=>x.id));put('marks',[...m,...j.marks.filter(x=>x&&typeof x.id==='string'&&!ids.has(x.id))]);const nn={};for(const[k,t]of Object.entries(j.notes||{}))if(typeof t==='string')nn[k]=t;put('notes',{...nn,...get('notes',{})});saved(v);toast('أُضيفت المحفوظات')}catch{toast('هذا الملف ليس نسخة محفوظات صحيحة')}}}
export function look(){const m=get('look','light'),d=m==='dark'||m==='system'&&matchMedia('(prefers-color-scheme:dark)').matches;document.documentElement.dataset.look=d?'dark':'light';document.documentElement.toggleAttribute('data-still',!motion());$('meta[name=theme-color]').content=d?'#000000':'#f2f2f7'}
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',look);
async function settings(v){const m=get('look','light');v.innerHTML=`<div class="stack"><div class="lead"><h1>الإعدادات</h1></div><h2 class="small dim">المظهر</h2><div class="seg" role="group">${[['light','فاتح'],['dark','داكن'],['system','النظام']].map(([k,t])=>`<button data-k="${k}" aria-pressed="${k===m}">${t}</button>`).join('')}</div>
 <div class="list"><div><span class="grow"><b id="ml">الحركة</b><small>أوقفها لتوفير البطارية</small></span><button class="switch" role="switch" id="mo-sw" aria-labelledby="ml" aria-checked="${get('motion',true)}"></button></div><div><span class="grow"><b id="gl">بوابة الافتتاح</b><small>تظهر مرة عند فتح التطبيق</small></span><button class="switch" role="switch" id="ga-sw" aria-labelledby="gl" aria-checked="${get('gate',true)}"></button></div></div>
 <h2 class="small dim">حجم نص القراءة</h2><div class="card gap"><p class="verse" style="font-size:calc(1.55rem*var(--read))">وَقُل رَّبِّ زِدْنِى عِلْمًا</p><div class="row"><button class="chip" data-z="-1">أصغر</button><button class="chip" data-z="1">أكبر</button></div></div>
 <h2 class="small dim">صوت القراءة الآلية</h2><div class="card gap" id="vc"><p class="dim small">«كريم» صوت طبيعي يُنزَّل مرة واحدة (نحو ٤٥ ميجابايت) ثم يقرأ من جهازك. تلاوة القرآن وقراءة الحديث والشروح تسجيلات بشرية لا تتأثر بهذا الخيار.</p><div class="row"><button class="chip" id="tv">تجربة الصوت</button></div></div>
 <div class="list">${link('#/about','info','المصادر والمنهجية','')}${link('#/saved','mark','محفوظاتي','')}</div></div>`;
 $('#mo-sw').onclick=e=>{const n=!get('motion',true);put('motion',n);e.currentTarget.setAttribute('aria-checked',n);look()};
 $('#ga-sw').onclick=e=>{const n=!get('gate',true);put('gate',n);e.currentTarget.setAttribute('aria-checked',n)};
 $('#vc').insertBefore(VoiceKit.picker(),$('#vc .row'));$$('[data-k]',v).forEach(b=>b.onclick=()=>{put('look',b.dataset.k);look();settings(v)});$$('[data-z]',v).forEach(b=>b.onclick=()=>Qr.size(+b.dataset.z));$('#tv').onclick=()=>VoiceKit.speak('عن أبي هريرة رضي الله عنه، أن النبي صلى الله عليه وسلم قال: مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ.',{fail:()=>toast('تعذّرت القراءة على هذا الجهاز')})}
async function about(v){v.innerHTML=`<div class="stack"><div class="lead"><h1>المصادر والمنهجية</h1><p>ما في التطبيق ومن أين جاء وما حدوده.</p></div>${[
 ['نص القرآن','رواية حفص بعلامات التجويد. قورنت الآيات كلها (٦٬٢٣٦) آليًا بنسخة ثانية مستقلة في الحروف والتشكيل، وصُحح ما اختلف. صور الصفحات والتفاسير والإعراب والتلاوات تُجلب من مواقعها عند الطلب.'],
 ['نصوص الحديث','الكتب الستة من مشروع hadith-api المفتوح، وقورنت آليًا بمجموعة hadith-json. بعض الأرقام بلا نص في المصدرين، ومنها أكثر مقدمة صحيح مسلم. أحكام الأحاديث منسوبة إلى قائليها.'],
 ['الرواة والأسانيد','التراجم من «تقريب التهذيب» لابن حجر بنص OpenITI. أسماء السند استُخرجت آليًا، وحُذف منها ما لا يوافق رموز ابن حجر للكتاب. قد يبقى فيها نقص أو التباس، ولم يراجعها متخصص.'],
 ['متون العقيدة','الطحاوية وكتاب التوحيد من نصوص OpenITI الرقمية، برخصة CC BY-NC-SA 4.0. حُذفت أرقام الحواشي والصفحات.'],
 ['المكتبة','فهرس عناوين ومؤلفين من المكتبة الشاملة. تُقرأ الكتب في موقعها.'],
 ['تسجيلات الحديث','قراءة بشرية من Internet Archive. صحيح البخاري مقسّم حديثًا بحديث (مجموعة Sahih_Bukhari_Hadith)، وبقية الكتب كتابًا بكتاب (مجموعة hadeethnabawi). لم يذكر الناشران اسم القارئ. حقوق التسجيل لأصحابه. رُبطت الملفات بالأحاديث آليًا بمقارنة طول التسجيل بطول النص، وتُركت المواضع غير المؤكدة للقراءة الآلية. إن سمعت ما لا يطابق النص فالنص هو المرجع.'],
 ['الصوت','التلاوات من EveryAyah، وشرح «القرآن تدبر وعمل» لد. ماهر الفحل من Internet Archive، ونص الكتاب وتسجيله الرسمي في altadabbur.com، وتفسير السعدي المسموع من Internet Archive (مؤسسة خزائن الرحمن)، والدروس من إسلام هاوس وأرشيف الإسلام وMP3Quran. زر «قراءة آلية» يستعمل صوت «كريم» المفتوح (Piper، رخصة MIT) بمحرك Nutuq (رخصة GPL-3.0)، أو صوت جهازك إن اخترته. يُنطق النص داخل جهازك، وقد يخطئ في التشكيل.'],
 ['الخصوصية','لا حسابات ولا تتبع. المحفوظات والملاحظات في متصفحك فقط. قد يرسل المتصفح صوتك إلى خدمة التعرف عند البحث بالصوت.']].map(([t,b])=>`<div class="card gap"><h2 style="font-size:1.1rem">${t}</h2><p>${b}</p></div>`).join('')}<p class="note">هذا التطبيق وسيلة قراءة وبحث، ولم يراجعه متخصص في العلوم الشرعية. ارجع إلى الكتب المطبوعة وأهل العلم في النقل والفتوى.</p></div>`}

/* ---------- البحث بالصوت ---------- */
VoiceKit.attachAll(['g-find','s-find','q-find','h-find','n-find','b-find','w-find','t-find'],id=>({
 choose(a){alts=a;if(id==='q-find')return Qr.pick(a);if(id==='n-find')return Hd.pickName(a);return a[0]},
 done(){const f=document.getElementById(id)?.form;if(f)f.requestSubmit()}}));
document.documentElement.style.setProperty('--read',get('read',1));look();route();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
