/* المتون: ألفية ابن مالك ومتون المصطلح والأربعون النووية، نصًا وصوتًا، مع بطاقات المراجعة */
import {$,$$,esc,ar,norm,icon,get,put,data,marked,toggleMark,link,external,speaker,player,toast,count,SITE} from './core.js';
const IA='https://archive.org/download/',enc=n=>n.split('/').map(encodeURIComponent).join('/');
const B={
 malik:{t:'ألفية ابن مالك',by:'محمد بن مالك · ت ٦٧٢هـ',s:'النحو والصرف · ١٠٠٢ بيت في ٨٢ بابًا',ic:'text',verse:1,item:'Alfiyat_ibn-Malik',reader:'سليمان العيوني',les:['malik'],src:'النص المشكول قورن بيتًا بيتًا بنسخة OpenITI، وصُحح منه ٢٢ بيتًا سقطت منها كلمة أو تصحفت.'},
 bayquni:{t:'المنظومة البيقونية',by:'عمر بن محمد البيقوني · كان حيًّا قبل ١٠٨٠هـ',s:'مصطلح الحديث للمبتدئ · ٣٤ بيتًا',ic:'cap',verse:1,whole:['shaydzmi1','baykouniah.mp3','أبو أحمد الشيظمي'],les:['bayquni','bayquni2'],src:'النص المشكول قورن بنسخة OpenITI، وبين النسخ فروق يسيرة في الرواية.'},
 nukhba:{t:'نخبة الفكر',by:'ابن حجر العسقلاني · ت ٨٥٢هـ',s:'أصل كتب المصطلح · متن منثور كامل',ic:'page',les:['nukhba','nukhba2'],src:'النص من مشروع OpenITI بعد حذف التعليقات المدرجة بين الأقواس، وعناوين الفقرات للتيسير وليست من المتن.'},
 suyuti:{t:'ألفية السيوطي',by:'جلال الدين السيوطي · ت ٩١١هـ',s:'علم الحديث · ٩٩٤ بيتًا في ٧٦ بابًا',ic:'shelf',verse:1,whole:['Mutun_elm_al-Hadeeth','alsewte.mp3','طه الفهد'],les:['kubra'],lesT:'للتوسع',src:'النص المشكول مطابق في ألفاظه لنسخة OpenITI.'}};
const list=(...x)=>`<div class="list">${x.join('')}</div>`,sec=t=>`<div class="sec"><h2>${t}</h2></div>`;
const row=k=>link('#/matn/'+k,B[k].ic,B[k].t,B[k].s);
const done=()=>{const r=get('rev',{});return Object.values(r).filter(x=>x>0).length};

export async function matn(v,[k,n]){if(k==='hadith')return mustalah(v);if(k==='lesson')return lesson(v,n);if(k==='review')return review(v);if(k==='nawawi')return n?hadith(v,+n):forty(v);if(B[k])return n!=null?chapter(v,k,+n):book(v,k);
 v.innerHTML=`<div class="stack"><div class="lead"><h1>المتون</h1><p>كل متن هنا تقرؤه كاملًا وتسمعه، ومعه شرحه الصوتي.</p></div>
 ${sec('النحو والصرف')}${list(row('malik'))}${sec('مصطلح الحديث')}${list(row('bayquni'),row('nukhba'),row('suyuti'),link('#/matn/hadith','ear','دروس المصطلح ومراجعته','الشيخ طارق عوض الله · بطاقات المراجعة'))}
 ${sec('الحديث')}${list(link('#/matn/nawawi','hadith','الأربعون النووية','٤٢ حديثًا بشرح ابن عثيمين'))}</div>`}

/* ---------- مصطلح الحديث ---------- */
async function mustalah(v){const L=await data('matn/lessons.json');const r=(k,s)=>link('#/matn/lesson/'+k,'ear',L[k][0],`${s} · ${count(L[k][3].length,'درس','درسان','دروس','درسًا')}`);
 v.innerHTML=`<div class="stack"><div class="lead"><h1>مصطلح الحديث</h1><p>ابدأ بالمراجعة، أو اقرأ المتن، أو استمع إلى الشرح.</p></div>
 <a class="card revgo" href="#/matn/review"><span class="ico">${icon('cap',26)}</span><span class="grow"><b>راجع المصطلح</b><small>${done()?`أتقنت ${ar(done())} من ٣٦ بطاقة`:'٣٦ بطاقة: المصطلح وتعريفه وشاهده من البيقونية'}</small></span><span class="chev">${icon('chev',18)}</span></a>
 ${sec('المتون')}${list(row('bayquni'),row('nukhba'),row('suyuti'),link('#/hadith/terms','page','دروس قصيرة للمبتدئ','اثنا عشر مدخلًا مكتوبًا'))}
 ${sec('شروح الشيخ طارق عوض الله')}${list(r('taiseer','ابدأ من هنا'),r('bayquni','للمبتدئ'),r('lughah','منظومته وشرحها بصوته'),r('tahan','للمتوسط'),r('nukhba','للمتوسط'),r('kubra','للمتقدم'))}
 ${external('https://waqfeya.net/authors/%D8%B7%D8%A7%D8%B1%D9%82-%D8%A8%D9%86-%D8%B9%D9%88%D8%B6-%D8%A7%D9%84%D9%84%D9%87-%D8%A8%D9%86-%D9%85%D8%AD%D9%85%D8%AF-%D8%A3%D8%A8%D9%88-%D9%85%D8%B9%D8%A7%D8%B0-560d989a2b12422da0b4be80de0693ef','كتبه في المكتبة الوقفية')}
 ${sec('شروح ابن عثيمين')}${list(r('bayquni2','البيقونية'),r('nukhba2','النخبة'))}</div>`}
async function lesson(v,k){const L=(await data('matn/lessons.json'))[k];if(!L)return location.replace('#/matn/hadith');const[t,by,item,fs,read]=L,key='les:'+k,at=get(key,-1);
 const T=(f,i)=>f[1]||'الدرس '+ar(i+1);
 v.innerHTML=`<div class="stack"><div class="lead"><h1>${esc(t)}</h1><p>${esc(by)} · ${count(fs.length,'درس','درسان','دروس','درسًا')}</p></div>
 ${read.length?`<div class="card gap"><h2>اقرأ مع الشرح</h2><div class="row">${read.map(([x,h])=>h[0]==='#'?`<a class="btn soft" href="${h}">${icon('page',18)} ${esc(x)}</a>`:external(h,esc(x))).join('')}</div></div>`:''}
 <div class="row"><button class="btn" data-go>${icon('play',18)} ${at>=0?'تابع من '+esc(T(fs[at]||fs[0],at)):'ابدأ الاستماع'}</button></div>
 <div class="list" id="ls">${fs.map((f,i)=>`<button data-i="${i}" ${i===at?'aria-current="true"':''}><span class="no">${ar(i+1)}</span><span class="grow">${esc(T(f,i))}</span><span class="ico">${icon('play',16)}</span></button>`).join('')}</div>
 <p class="note">التسجيل من أرشيف الإنترنت، ويبدأ بعد ثوانٍ بحسب اتصالك.</p></div>`;
 const go=i=>player.load(fs.map((f,j)=>({url:IA+enc(item)+'/'+enc(f[0]),title:T(f,j),sub:t+' · '+by})),i,(x,j)=>{if(x){put(key,j);$$('#ls [data-i]').forEach(b=>+b.dataset.i===j?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))}});
 $('[data-go]',v).onclick=()=>go(Math.max(0,at));$('#ls').onclick=e=>{const b=e.target.closest('[data-i]');if(b)go(+b.dataset.i)}}

/* ---------- المتن وأبوابه ---------- */
const reads=(k,c)=>c.map(([t,,,a])=>({url:IA+B[k].item+'/'+a+'.mp3',title:t,sub:B[k].t+' · '+B[k].reader}));
const wholeOf=k=>{const[i,f,r]=B[k].whole;return[{url:IA+i+'/'+f,title:B[k].t,sub:r}]};
async function lessonsOf(k){const L=await data('matn/lessons.json');return B[k].les.length?sec(B[k].lesT||'الشرح الصوتي')+list(...B[k].les.map(x=>link('#/matn/lesson/'+x,'ear',L[x][0],`${L[x][1]} · ${count(L[x][3].length,'درس','درسان','دروس','درسًا')}`))):''}
async function book(v,k){const b=B[k],c=await data(`matn/${k}.json`);if(c.length===1)return chapter(v,k,0);const last=get('matn:'+k,-1);
 v.innerHTML=`<div class="stack"><div class="lead"><h1>${b.t}</h1><p>${b.by}</p></div>
 <div class="row">${b.item||b.whole?`<button class="btn" data-all>${icon('play',18)} استمع للمتن كاملًا</button>`:''}${last>=0&&c[last]?`<a class="btn soft" href="#/matn/${k}/${last}">تابع: ${esc(c[last][0])}</a>`:''}</div>
 <div class="find"><input class="field" id="m-find" type="search" placeholder="باب أو كلمة من المتن" aria-label="بحث في ${b.t}" autocomplete="off"></div><div class="list" id="ml" aria-live="polite"></div>${await lessonsOf(k)}<p class="note">${b.src} راجع المطبوع عند النقل.</p></div>`;
 const draw=()=>{const q=norm($('#m-find').value);const head=c.map((x,i)=>[x,i]).filter(([x])=>!q||norm(x[0]).includes(q)).map(([x,i])=>`<a href="#/matn/${k}/${i}"><span class="no">${ar(i+1)}</span><span class="grow"><b>${esc(x[0])}</b>${b.verse?`<small>${count(x[2].length,'بيت واحد','بيتان','أبيات','بيتًا')}</small>`:''}</span><span class="chev">${icon('chev',18)}</span></a>`);
  $('#ml').innerHTML=head.concat(q.length>1?hits(k,c,q,30).map(h=>link(h[0],'',esc(h[1]),esc(h[2]))):[]).join('')||'<p class="empty" style="display:block">لا توجد نتيجة.</p>'};
 $('#m-find').oninput=draw;draw();const a=$('[data-all]',v);if(a)a.onclick=()=>player.load(b.item?reads(k,c):wholeOf(k),0)}
const hits=(k,c,q,max=8)=>{const o=[];c.forEach((x,i)=>{if(B[k].verse)x[2].forEach(([a,z],j)=>{if(o.length<max&&norm(a+' '+z).includes(q))o.push([`#/matn/${k}/${i}`,`${B[k].t} · البيت ${ar(x[1]+j)}`,a+' … '+z])});else x[1].forEach(p=>{if(o.length<max&&norm(p).includes(q))o.push([`#/matn/${k}/${i}`,`${B[k].t} · ${x[0]}`,p])})});return o};
async function chapter(v,k,n){const b=B[k],c=await data(`matn/${k}.json`),x=c[n];if(!x)return location.replace('#/matn/'+k);const one=c.length===1,id=`m-${k}-${n}`;if(!one)put('matn:'+k,n);
 const body=b.verse?`<ol class="bayt">${x[2].map(([a,z],i)=>`<li><button class="no" data-v="${i}" aria-label="مشاركة البيت ${ar(x[1]+i)}">${ar(x[1]+i).replace('٬','')}</button><p><span>${esc(a)}</span><span class="aj">${esc(z)}</span></p></li>`).join('')}</ol>`:x[1].map(p=>`<p>${esc(p)}</p>`).join('');
 v.innerHTML=`<article class="stack"><div class="lead"><h1>${esc(one?b.t:x[0])}</h1><p>${one?b.by:`<a href="#/matn/${k}">${b.t}</a> · ${ar(n+1)} من ${ar(c.length)}`}</p></div>
 <div class="row">${b.item||b.whole&&one?`<button class="btn" data-p>${icon('play',18)} استماع</button>`:''}${b.verse?`<button class="chip" data-h aria-pressed="false">اختبر حفظك</button>`:`<button class="btn" data-r>${icon('ear',18)} قراءة آلية</button>`}<button class="chip" data-m aria-pressed="${marked(id)}">${icon('mark',18)} حفظ</button></div>
 <p class="dim small" id="hh" hidden>اضغط على البيت ليظهر شطره الثاني.</p>
 <div class="card matn" id="mb">${body}</div>
 ${one?'':`<div class="row" style="justify-content:space-between">${n?`<a class="btn soft" href="#/matn/${k}/${n-1}">الباب السابق</a>`:'<i></i>'}${n<c.length-1?`<a class="btn soft" href="#/matn/${k}/${n+1}">الباب التالي</a>`:''}</div>`}
 ${one?await lessonsOf(k)+list(link('#/matn/review','cap','راجع المصطلح','بطاقات بشواهد من هذه المنظومة')):''}${b.whole&&!one?`<p class="note">تسجيل هذا المتن مقطع واحد لا يُفتح من باب بعينه. تجده في <a href="#/matn/${k}">صفحة المتن</a>.</p>`:''}${one?`<p class="note">${b.src} راجع المطبوع عند النقل.</p>`:''}</article>`;
 const p=$('[data-p]',v),r=$('[data-r]',v),h=$('[data-h]',v),mb=$('#mb');
 if(p)p.onclick=()=>b.item?player.load(reads(k,c),n):player.load(wholeOf(k),0);
 if(r)r.onclick=()=>speaker(r,x[0]+'. '+x[1].join(' '));
 if(h)h.onclick=()=>{const on=h.getAttribute('aria-pressed')!=='true';h.setAttribute('aria-pressed',on);mb.classList.toggle('hide',on);$('#hh').hidden=!on;$$('li',mb).forEach(l=>l.classList.remove('on'))};
 $('[data-m]',v).onclick=e=>e.currentTarget.setAttribute('aria-pressed',toggleMark({id,type:'المتون',title:one?b.t:b.t+' · '+x[0],text:b.verse?x[2][0].join(' … '):x[1][0].slice(0,110),href:`#/matn/${k}${one?'':'/'+n}`}));
 mb.onclick=e=>{const s=e.target.closest('[data-v]');if(s){const[a,z]=x[2][+s.dataset.v];return ShareCard.open({kind:'hadith',kicker:b.t,text:a+' … '+z,ref:`${one?'':x[0]+' · '}البيت ${ar(x[1]+ +s.dataset.v)}`,app:'واحة العلوم الإسلامية',mark:'palm',link:SITE+location.hash})}if(mb.classList.contains('hide'))e.target.closest('li')?.classList.toggle('on')}}
export async function matnHits(q,max=40){const n=norm(q),o=[];if(n.length<3)return o;for(const k in B)o.push(...hits(k,await data(`matn/${k}.json`),n,max));(await data('matn/nawawi.json')).forEach(h=>{if(norm(h[1]+' '+h[2]).includes(n))o.push(['#/matn/nawawi/'+h[0],'الأربعون النووية · '+h[1],h[2]])});return o}

/* ---------- الأربعون النووية ---------- */
const sharh=l=>l.flatMap(h=>h[3].map((f,i)=>({url:IA+'abdelkarim_00/'+enc(f),title:`شرح الحديث ${ar(h[0])}${h[3].length>1?' · الجزء '+ar(i+1):''}`,sub:h[1]+' · ابن عثيمين',n:h[0]})));
async function forty(v){const l=await data('matn/nawawi.json'),at=get('nawawi',0);
 v.innerHTML=`<div class="stack"><div class="lead"><h1>الأربعون النووية</h1><p>يحيى بن شرف النووي · ت ٦٧٦هـ · بشرح ابن عثيمين</p></div><div class="row"><button class="btn" data-m>${icon('play',18)} استمع للمتن كاملًا</button>${at?`<a class="btn soft" href="#/matn/nawawi/${at}">تابع: الحديث ${ar(at)}</a>`:''}</div>
 <div class="find"><input class="field" id="n-find" type="search" placeholder="كلمة من الحديث أو موضوعه" aria-label="بحث في الأربعين" autocomplete="off"></div><div class="list" id="nl"></div>
 ${sec('شروح أخرى')}${list(link('#/hadith/lessons','ear','شرح عبد الرزاق البدر','٣٦ درسًا بصوته'))}<p class="note">المتن بصوت الشويهي. النص المشكول من مشروع hadith-api المفتوح، وعناوين الأحاديث من تسجيلات الشرح. راجع المطبوع عند النقل.</p></div>`;
 const draw=()=>{const q=norm($('#n-find').value);$('#nl').innerHTML=l.filter(h=>!q||norm(h[1]+' '+h[2]).includes(q)).map(h=>`<a href="#/matn/nawawi/${h[0]}"><span class="no">${ar(h[0])}</span><span class="grow"><b>${esc(h[1])}</b></span><span class="chev">${icon('chev',18)}</span></a>`).join('')||'<p class="empty" style="display:block">لا توجد نتيجة.</p>'};
 $('#n-find').oninput=draw;draw();$('[data-m]',v).onclick=()=>player.load([{url:IA+'hadithe_201412/'+enc('متن الأربعون النووية - الشويهي.mp3'),title:'الأربعون النووية',sub:'قراءة المتن · الشويهي'}],0)}
async function hadith(v,n){const l=await data('matn/nawawi.json'),h=l[n-1];if(!h)return location.replace('#/matn/nawawi');const id='nw'+n;put('nawawi',n);
 v.innerHTML=`<article class="stack"><div class="lead"><h1>${esc(h[1])}</h1><p><a href="#/matn/nawawi">الأربعون النووية</a> · الحديث ${ar(n)}</p></div><div class="card matn"><p>${esc(h[2]).replace(/«([^»]*)»/g,'<span class="aya">«$1»</span>')}</p></div>
 <div class="row"><button class="btn" data-s>${icon('play',18)} شرح ابن عثيمين</button><button class="btn soft" data-r>${icon('ear',18)} قراءة آلية</button><button class="chip" data-m aria-pressed="${marked(id)}">${icon('mark',18)} حفظ</button><button class="chip" data-c>${icon('share',18)} بطاقة</button></div>
 <div class="row">${external('https://shamela.ws/book/21812/'+h[4],'اقرأ شرح ابن عثيمين لهذا الحديث')}</div>
 <div class="row" style="justify-content:space-between">${n>1?`<a class="btn soft" href="#/matn/nawawi/${n-1}">الحديث السابق</a>`:'<i></i>'}${n<l.length?`<a class="btn soft" href="#/matn/nawawi/${n+1}">الحديث التالي</a>`:''}</div></article>`;
 $('[data-s]',v).onclick=()=>{const t=sharh(l);player.load(t,t.findIndex(x=>x.n===n))};$('[data-r]',v).onclick=e=>speaker(e.currentTarget,h[2].replace(/\((?:رقم|راجع)[^)]*\)/g,''));
 $('[data-m]',v).onclick=e=>e.currentTarget.setAttribute('aria-pressed',toggleMark({id,type:'الأربعون النووية',title:h[1],text:h[2].slice(0,120),href:'#/matn/nawawi/'+n}));
 $('[data-c]',v).onclick=()=>ShareCard.open({kind:'hadith',text:h[2],ref:'الأربعون النووية · '+ar(n),app:'واحة العلوم الإسلامية',mark:'palm',link:SITE+location.hash})}

/* ---------- بطاقات المراجعة: ما لا تعرفه يعود إليك أولًا ---------- */
async function review(v){const[C,bq]=await Promise.all([data('matn/cards.json'),data('matn/bayquni.json')]);const bait=n=>bq[0][2][n-1];let q=[],cur=0,open=false;
 const lv=()=>get('rev',{}),fill=()=>{const r=lv();q=C.map((_,i)=>i).sort((a,b)=>(r[a]||0)-(r[b]||0)||Math.random()-.5)};fill();
 v.innerHTML=`<div class="stack"><div class="lead"><h1>راجع المصطلح</h1><p id="rp" aria-live="polite"></p></div><progress id="rg" max="${C.length}"></progress><section class="card flash" id="fc" aria-live="polite"></section><div class="row" id="fb"></div><p class="note">التعريفات مختصرة على المشهور في كتب المصطلح، ولم يراجعها متخصص. ارجع إلى شيخك أو إلى المتن وشرحه.</p><p style="text-align:center"><button class="btn soft" data-z>ابدأ من جديد</button></p></div>`;
 const draw=()=>{const i=q[cur],[t,a,b]=C[i],n=done();$('#rp').textContent=n===C.length?'أتقنت البطاقات كلها. راجعها من وقت لآخر.':`أتقنت ${ar(n)} من ${ar(C.length)}`;$('#rg').value=n;VoiceKit.stop();
  $('#fc').innerHTML=`<small class="dim">ما تعريفه؟</small><h2>${esc(t)}</h2>${open?`<p>${esc(a)}</p>${b.length?`<div class="ev"><small class="dim">من البيقونية</small>${b.map(x=>`<p class="matn">${esc(bait(x)[0])} … ${esc(bait(x)[1])}</p>`).join('')}</div>`:''}`:''}`;
  $('#fb').innerHTML=open?`<button class="btn" data-k="1">عرفته</button><button class="btn soft" data-k="0">أراجعه لاحقًا</button><button class="chip" data-r>${icon('ear',18)} قراءة آلية</button>`:'<button class="btn" data-o>أظهر الجواب</button>'};
 $('#fc').onclick=()=>{if(!open){open=true;draw()}};
 $('#fb').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.r!=null){const[t,a,x]=C[q[cur]];return speaker(b,t+'. '+a+' '+x.map(n=>bait(n).join('، ')).join('. '))}if(b.dataset.k){const r=lv(),i=q[cur];r[i]=b.dataset.k==='1'?(r[i]||0)+1:0;put('rev',r);if(b.dataset.k==='0'&&cur<q.length-1)q.splice(Math.min(q.length,cur+5),0,i);cur++;open=false;if(cur>=q.length){fill();cur=0;toast('أكملت جولة كاملة')}}else open=true;draw()};
 $('[data-z]',v).onclick=()=>{put('rev',{});fill();cur=0;open=false;draw()};draw()}
