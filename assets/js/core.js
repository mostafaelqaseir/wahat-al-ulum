/* أدوات مشتركة: القوالب والأيقونات والتخزين والبيانات والأوراق السفلية */
export const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const ar=n=>Number(n).toLocaleString('ar-EG');
export const latin=s=>String(s).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
export const norm=s=>VoiceKit.norm(s);
export const count=(n,one,two,few,many)=>n===1?one:n===2?two:ar(n)+' '+(n%100>=3&&n%100<=10?few:many);

const I={
 home:'<path d="M4 11.2 12 4l8 7.2V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1Z"/>',
 book:'<path d="M12 6.2C9.2 4.4 5.6 4.2 3 5v14c2.6-.8 6.2-.6 9 1.2 2.8-1.8 6.4-2 9-1.2V5c-2.6-.8-6.2-.6-9 1.2Z"/><path d="M12 6.2v14"/>',
 hadith:'<path d="M5 19C5 10.5 10 5.2 20 4c.2 10-4.8 15-13 15"/><path d="M5 20c2.8-6 6.8-10.2 12-13"/>',
 creed:'<path d="M12 2.8 14.7 6h4.2v4.2L22 12l-3.1 1.8V18h-4.2L12 21.2 9.3 18H5.1v-4.2L2 12l3.1-1.8V6h4.2Z"/><circle cx="12" cy="12" r="2.6"/>',
 tawhid:'<path d="M12 3v18"/><path d="M8.5 8c-2 2.3-2 5.7 0 8M15.500 8c2 2.300 2 5.700 0 8M5 5.500c-3.300 3.800-3.300 9.200 0 13M19 5.500c3.300 3.800 3.300 9.200 0 13"/>',
 shelf:'<path d="M4 4h4v16H4zM8 4h4v16H8zM13.200 5l3.800-1 4 15.200-3.800 1z"/>',
 search:'<circle cx="11" cy="11" r="6.500"/><path d="m15.800 15.800 4.700 4.700"/>',mark:'<path d="M7 4h10v16.500L12 16l-5 4.500Z"/>',
 gear:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
 back:'<path d="m9 5 7 7-7 7"/>',chev:'<path d="m14.500 6-6 6 6 6"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',
 play:'<path d="M8 5.200v13.600L19 12Z" fill="currentColor"/>',pause:'<path d="M8.500 5v14M15.500 5v14" stroke-width="3"/>',next:'<path d="M17 5v14L7 12Z" fill="currentColor"/>',prev:'<path d="M7 5v14l10-7Z" fill="currentColor"/>',
 ear:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6.500" rx="2"/><rect x="17" y="14" width="4" height="6.500" rx="2"/>',
 share:'<path d="M12 15V3.500M8 7l4-3.700L16 7"/><path d="M7 11H5.500v9.500h13V11H17"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2.500"/><path d="M16 5.500V4.500A1.500 1.500 0 0 0 14.500 3h-10A1.500 1.500 0 0 0 3 4.500v10A1.500 1.500 0 0 0 4.500 16H5.500"/>',
 people:'<circle cx="9" cy="8" r="3.400"/><path d="M3.500 19.500c.7-3.200 2.900-4.900 5.500-4.900s4.800 1.700 5.500 4.900M16 5.300a3 3 0 0 1 .5 5.900M17 14.900c2 .400 3.300 1.900 3.700 4.200"/>',
 cap:'<path d="M12 5 2.500 9.500 12 14l9.500-4.500Z"/><path d="M6.500 11.700V16c1.600 1.700 3.400 2.500 5.500 2.500s3.900-.8 5.500-2.500v-4.300M21.500 9.500V15"/>',
 leaf:'<path d="M12 21v-9.500M12 11.500C12 7.800 9.200 5 4.800 4.800c.2 4.400 2.800 6.900 7.200 6.700ZM12 9.200c0-3.400 2.400-5.700 6.800-5.900-.2 4.200-2.600 6-6.800 5.900Z"/>',
 page:'<rect x="5" y="3" width="14" height="18" rx="2.500"/><path d="M8.500 8h7M8.500 12h7M8.500 16h4"/>',info:'<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5M12 7.800v.1"/>',text:'<path d="M4 18 9 6l5 12M5.700 14h6.600M16 18l2.500-6L21 18M16.800 16h3.400"/>'};
I.palette='<path d="M12 3.500a8.500 8.500 0 1 0 0 17c1.500 0 2-1 1.600-2.100-.6-1.700.3-2.900 2-2.900h2.200a2.700 2.700 0 0 0 2.700-2.800C20.300 7.500 16.700 3.500 12 3.500Z"/><circle cx="8" cy="11" r=".9" fill="currentColor"/><circle cx="11" cy="7.600" r=".9" fill="currentColor"/><circle cx="15.500" cy="9" r=".9" fill="currentColor"/>';
I.sky='<circle cx="12" cy="12" r="2.500"/><ellipse cx="12" cy="12" rx="9.500" ry="4" transform="rotate(28 12 12)"/><ellipse cx="12" cy="12" rx="9.500" ry="4" transform="rotate(-28 12 12)"/>';
const skip=d=>`<g ${d>0?'':'transform="matrix(-1 0 0 1 24 0)"'}><path d="M12 4.200a8.300 8.300 0 1 0 7.600 5"/><path d="M11.800 1.300 15 4.200l-3.200 2.900"/></g><text x="12" y="15.800" text-anchor="middle" font-size="7.800" font-weight="700" fill="currentColor" stroke="none" style="font-family:system-ui">10</text>`;
I.fwd=skip(1);I.rew=skip(-1);
I.more='<circle cx="5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="19" cy="12" r="1.6" fill="currentColor"/>';
I.up='<path d="M12 19V5.500M6 11l6-6 6 6"/>';
export const icon=(n,s=24)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]||I.book}</svg>`;
export const star=(c='')=>`<svg class="${c}" viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="1.300" aria-hidden="true"><rect x="7.500" y="7.500" width="23" height="23" rx="2"/><rect x="7.500" y="7.500" width="23" height="23" rx="2" transform="rotate(45 19 19)"/></svg>`;
/* الشعار: نخلة الواحة تنبت من كتاب */
export const logo=(c='logo')=>`<svg class="${c}" viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M32 39c.600-5 .500-9-.200-13.500"/><path d="M31.800 25C29 18.500 23 15.500 15.500 18.500M31.800 25c2.800-6.500 9-9.500 16.500-6.500M31.800 25c-5.500-2-11.800.200-14 7M31.800 25c5.500-2 11.800.200 14 7M31.800 25c-1.500-5-4.800-9.500-9.800-12M31.800 25c1.500-5 4.800-9.500 9.800-12"/></g><path fill="currentColor" d="M30.600 53.500c-5-3.600-11.500-4.600-18.600-3.400V38.700c7.100-1.200 13.600-.200 18.600 3.900ZM33.400 53.500c5-3.600 11.500-4.600 18.600-3.400V38.700c-7.100-1.200-13.600-.200-18.600 3.900Z"/></svg>`;

/* التخزين */
const KEY='ulum3:';
export const SITE=location.origin+location.pathname;
export const get=(k,d)=>{try{const v=localStorage.getItem(KEY+k);return v==null?d:JSON.parse(v)}catch{return d}};
export const put=(k,v)=>{try{localStorage.setItem(KEY+k,JSON.stringify(v));return true}catch{toast('تعذّر الحفظ في هذا المتصفح');return false}};
export const marks=()=>{const m=get('marks',[]);return Array.isArray(m)?m.filter(x=>x&&typeof x.id==='string'&&typeof x.title==='string'&&/^#\//.test(x.href)):[]};
export const marked=id=>marks().some(m=>m.id===id);
export function toggleMark(o){const l=marks(),i=l.findIndex(m=>m.id===o.id);i<0?l.unshift({...o,at:Date.now()}):l.splice(i,1);if(put('marks',l))toast(i<0?'حُفظ في محفوظاتك':'أُزيل من محفوظاتك');return i<0}

/* البيانات: كل ملف يُحمّل مرة واحدة عند الحاجة */
const DATA_VERSION=7; // ارفعه مع رقم DATA في sw.js عند تغيير assets/data
const store=new Map();
export function data(f){if(!store.has(f)){const p=fetch('assets/data/'+f+'?v='+DATA_VERSION).then(r=>{if(!r.ok)throw Error(r.status);return f.endsWith('.txt')?r.text():r.json()});p.catch(()=>store.delete(f));store.set(f,p)}return store.get(f)}
export async function api(u){const r=await fetch(u,AbortSignal.timeout?{signal:AbortSignal.timeout(16000)}:{});if(!r.ok)throw Error(r.status);return r.json()}

/* الحركة: تتوقف مع إعداد الجهاز أو من إعدادات التطبيق */
export const motion=()=>get('motion',true)&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
export function reveal(root){if(!motion())return;const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
 $$('.card,.list,.sec,.note',root).forEach(e=>{if(e.getBoundingClientRect().top>innerHeight){e.classList.add('rv');io.observe(e)}})}
export function tilt(root){if(!motion()||!matchMedia('(hover:hover)').matches)return;$$('.path',root).forEach(e=>{e.onpointermove=p=>{const b=e.getBoundingClientRect(),x=(p.clientX-b.left)/b.width-.5,y=(p.clientY-b.top)/b.height-.5;e.style.transform=`perspective(700px) rotateX(${-y*9}deg) rotateY(${x*11}deg) translateZ(8px)`;e.style.setProperty('--mx',(x+.5)*100+'%');e.style.setProperty('--my',(y+.5)*100+'%')};e.onpointerleave=()=>e.style.transform=''})}

/* رسائل وأوراق */
let tt;export function toast(t){let e=$('#toast');clearTimeout(tt);e.textContent=t;tt=setTimeout(()=>e.textContent='',2600)}
let current;
export function sheet(title,html,onclose){
 closeSheet();const d=current=document.createElement('dialog');d.className='sheet';d.setAttribute('aria-label',title);
 d.innerHTML=`<header><h2>${esc(title)}</h2><button class="ib" data-close aria-label="إغلاق">${icon('x',20)}</button></header><div class="stack">${html}</div>`;
 d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()});
 d.addEventListener('close',()=>{VoiceKit.stop();if(current===d)current=null;d.remove();onclose?.()});document.body.append(d);d.showModal();return d}
export const closeSheet=()=>current?.close();
export async function copy(t){try{await navigator.clipboard.writeText(t);toast('تم النسخ')}catch{const d=sheet('انسخ النص',`<textarea class="field" rows="8" readonly>${esc(t)}</textarea>`);$('textarea',d).select()}}
export async function share(title,text,href){const url=SITE+(href||location.hash);if(navigator.share)try{return await navigator.share({title,text,url})}catch(e){if(e.name==='AbortError')return}copy(text+'\n'+url)}
export function speaker(btn,text){
 if(btn.dataset.on){VoiceKit.stop();return off()}
 const label=btn.innerHTML;function off(){btn.innerHTML=btn.dataset.label;delete btn.dataset.on}
 btn.dataset.label=label;btn.dataset.on=1;btn.innerHTML=icon('pause',18)+' إيقاف';
 if(!btn.parentElement.nextElementSibling?.classList.contains('voicePick'))btn.parentElement.after(VoiceKit.picker());
 document.querySelectorAll('audio').forEach(a=>a.pause());player.stop();
 VoiceKit.speak(text,{end:off,cancel:off,fail(){off();toast('تعذّرت القراءة. تأكد من الإنترنت وحاول مرة أخرى.')}})}

/* مشغّل واحد عائم */
export const player={a:null,list:[],i:0,on:null,
 load(list,i,on){this.list=list;this.on=on;this.a??=this.make();this.go(i)},
 make(){const a=new Audio();a.preload='auto';a.onended=()=>this.i<this.list.length-1?this.go(this.i+1):this.stop();a.onplay=a.onpause=()=>this.draw();a.ontimeupdate=a.onloadedmetadata=()=>this.time();a.onwaiting=()=>this.busy(true);a.onplaying=()=>this.busy(false);a.onerror=()=>{const t=this.list[this.i];if(!t)return;if(t.fail){this.stop();return t.fail()}toast('تعذّر تشغيل التسجيل. تأكد من الاتصال.');a.pause();this.draw();this.busy(false)};return a},
 busy(on){$('#player')?.classList.toggle('busy',on)},
 time(){const r=$('#player input'),a=this.a;if(!r||!isFinite(a.duration))return;const f=s=>{s=Math.floor(s);const h=Math.floor(s/3600),m=Math.floor(s/60)%60,p=n=>String(n).padStart(2,'0');return (h?h+':'+p(m):m)+':'+p(s%60)};if(!r.matches(':active')){r.max=a.duration;r.value=a.currentTime;r.style.setProperty('--p',a.currentTime/a.duration*100+'%')}$('#player [data-a]').textContent=f(a.currentTime);$('#player [data-b]').textContent=f(a.duration)},
 go(i){if(!this.list[i])return;VoiceKit.stop();this.i=i;const t=this.list[i];this.a.src=t.url;this.a.play().catch(()=>{});this.on?.(t,i);this.draw();this.busy(true);
  if('mediaSession'in navigator)try{navigator.mediaSession.metadata=new MediaMetadata({title:t.title,artist:t.sub});navigator.mediaSession.setActionHandler('seekbackward',()=>this.seek(-10));navigator.mediaSession.setActionHandler('seekforward',()=>this.seek(10));navigator.mediaSession.setActionHandler('nexttrack',()=>this.go(this.i+1));navigator.mediaSession.setActionHandler('previoustrack',()=>this.go(this.i-1))}catch{}
  const n=this.list[i+1];if(n){this.pre=new Audio();this.pre.preload='auto';this.pre.src=n.url}},
 seek(s){const a=this.a;if(!isFinite(a.duration))return;const t=a.currentTime+s;if(t<0&&a.currentTime<2&&this.i)return this.go(this.i-1);if(t>=a.duration&&this.i<this.list.length-1)return this.go(this.i+1);a.currentTime=Math.max(0,Math.min(a.duration-.3,t));this.time()},
 toggle(){this.a.paused?this.a.play().catch(()=>{}):this.a.pause()},
 stop(){if(!this.a||!this.list.length)return;this.list=[];this.a.pause();this.a.removeAttribute('src');this.on?.(null);this.draw()},
 draw(){let p=$('#player');const t=this.list[this.i];document.body.classList.toggle('playing',!!t);if(!t){p?.remove();return}
  if(!p){p=document.createElement('section');p.id='player';p.setAttribute('aria-label','المشغّل');document.body.append(p);p.onclick=e=>{const b=e.target.closest('[data-p]')?.dataset.p;if(b==='t')this.toggle();if(b==='n')this.go(this.i+1);if(b==='b')this.go(this.i-1);if(b==='x')this.stop();if(b==='r')this.seek(-10);if(b==='f')this.seek(10)};p.oninput=e=>{if(e.target.type==='range')this.a.currentTime=+e.target.value}}
  const more=this.list.length>1;p.innerHTML=`<div class="row1"><div class="grow"><b>${esc(t.title)}</b><small class="dim">${esc(t.sub)}</small></div><button class="ib" data-p="x" aria-label="إغلاق المشغّل">${icon('x',18)}</button></div><div class="row2"><time data-a>0:00</time><input type="range" min="0" max="1" value="0" step="any" aria-label="موضع الاستماع"><time data-b>0:00</time></div><div class="row3">${more?`<button class="ib" data-p="b" aria-label="المقطع السابق" ${this.i?'':'disabled'}>${icon('prev',22)}</button>`:''}<button class="ib" data-p="r" aria-label="تأخير عشر ثوان">${icon('rew',30)}</button><button class="ib main" data-p="t" aria-label="${this.a.paused?'تشغيل':'إيقاف مؤقت'}">${icon(this.a.paused?'play':'pause',26)}</button><button class="ib" data-p="f" aria-label="تقديم عشر ثوان">${icon('fwd',30)}</button>${more?`<button class="ib" data-p="n" aria-label="المقطع التالي" ${this.i<this.list.length-1?'':'disabled'}>${icon('next',22)}</button>`:''}</div>`;this.time()}};

export const link=(href,ic,title,sub,end='')=>`<a href="${href}">${ic?`<span class="ico">${icon(ic,22)}</span>`:''}<span class="grow"><b>${title}</b>${sub?`<small>${sub}</small>`:''}</span>${end}<span class="chev">${icon('chev',18)}</span></a>`;
export const segs=(items,cur)=>`<nav class="seg" aria-label="أقسام فرعية">${items.map(([h,t])=>`<a href="${h}" ${h===cur?'aria-current="page"':''}>${t}</a>`).join('')}</nav>`;
export const fail=(e,again)=>`<div class="empty">${icon('info')}<p>تعذّر التحميل. تأكد من الاتصال ثم حاول مرة أخرى.</p><button class="btn soft" data-again style="margin-top:14px">إعادة المحاولة</button></div>`;
export function hl(text,q){ // تمييز العبارة في نص مشكّل
 const n=norm(q);if(n.length<2)return esc(text);let out='',map=[];
 for(let i=0;i<text.length;i++){const c=norm(text[i]);if(c){out+=c;map.push(i)}else if(/\s/.test(text[i])&&out&&!out.endsWith(' ')){out+=' ';map.push(i)}}
 const at=out.indexOf(n);if(at<0)return esc(text);const a=map[at],b=(map[at+n.length]??text.length);return esc(text.slice(0,a))+'<mark>'+esc(text.slice(a,b))+'</mark>'+esc(text.slice(b))}
export const external=(u,t)=>`<a class="chip" target="_blank" rel="noopener" href="${esc(u)}">${esc(t)} ↗</a>`;
export const pager=(n,page,per)=>n>per*(page+1)?`<button class="btn soft" data-more style="width:100%">عرض المزيد · ${ar(n-per*(page+1))}</button>`:'';
