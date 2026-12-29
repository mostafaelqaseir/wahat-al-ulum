/* بطاقة المشاركة: ترسم الآية أو الحديث صورة جاهزة للإرسال.
   ShareCard.open({kind:'ayah'|'hadith',text,ref,note,app,link}) */
window.ShareCard=(()=>{
const F=/\/assets\/js\//.test(document.currentScript.src)?new URL('../fonts/',document.currentScript.src).href:'/wahat-al-ulum/assets/fonts/';
const COLORS=[['#dbe9f7','سماوي'],['#d9efe5','نعناعي'],['#e7e2f6','خزامي'],['#f8e0e4','وردي'],['#fbe5d3','مشمشي'],['#f2e9d8','رملي'],['#f1f1f4','أبيض'],['#0f6254','أخضر'],['#1c2431','ليلي']];
/* كل ألوان البطاقة تُشتق من لون الخلفية، والنص داكن أو أبيض بحسب الأوضح عليها */
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),css3=c=>'rgb('+c.map(Math.round).join(',')+')',mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const lum=c=>c.map(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0),WH=[255,255,255];
function look(hex){const b=rgb(hex),l=lum(b),dark=1.05/(l+.05)>(l+.05)/.0615;
 if(dark)return{dark,base:b,bg:[css3(mix(b,WH,.09)),css3(mix(b,[0,0,0],.28))],ink:'#fff',strong:'#fff',dim:css3(mix(b,WH,.8)),line:css3(mix(b,WH,.72)),panel:'rgba(0,0,0,.14)',edge:'rgba(255,255,255,.16)'};
 const deep=mix(b.map(v=>v*.34),[29,29,31],.35);return{dark,base:b,bg:[css3(mix(b,WH,.42)),css3(b)],ink:'#1d1d1f',strong:css3(deep),dim:css3(mix(deep,b,.12)),line:css3(deep),panel:'rgba(255,255,255,.66)',edge:'rgba(255,255,255,.9)'}}
const MARKS={palm:'<g fill="none" stroke="C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M32 39c.6-5 .5-9-.2-13.500"/><path d="M31.800 25C29 18.500 23 15.500 15.500 18.500M31.800 25c2.800-6.500 9-9.500 16.500-6.500M31.800 25c-5.500-2-11.800.2-14 7M31.800 25c5.500-2 11.800.2 14 7M31.800 25c-1.500-5-4.800-9.500-9.800-12M31.800 25c1.500-5 4.800-9.500 9.800-12"/></g><path fill="C" d="M30.600 53.500c-5-3.600-11.500-4.600-18.600-3.400V38.700c7.100-1.200 13.600-.2 18.600 3.900ZM33.400 53.500c5-3.600 11.500-4.600 18.600-3.400V38.700c-7.100-1.200-13.600-.2-18.600 3.900Z"/>',
 leaf:'<g fill="none" stroke="C" stroke-width="4.200" stroke-linecap="round"><path d="M18 46C18 28 31 17 49 14.500c-1 19-11.500 31-28 31"/><path d="M18 46c5-13 14-22 26-27"/></g>',
 book:'<g fill="none" stroke="C" stroke-width="3.600" stroke-linejoin="round" stroke-linecap="round"><path d="M32 18C25 13.500 16 13 9 15v33c7-2 16-1.500 23 3 7-4.500 16-5 23-3V15c-7-2-16-1.500-23 3Z"/><path d="M32 18v33"/></g>'};
const get=k=>{try{return localStorage.getItem(k)}catch{return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const ar=n=>Number(n).toLocaleString('ar-EG',{useGrouping:false});
let ready;const fonts=()=>ready??=Promise.all([['Card Quran','amiri-quran.woff2'],['Card Naskh','amiri.woff2'],['Card UI','plex-arabic-600.woff2']].map(async([n,f])=>{const x=new FontFace(n,`url(${F}${f})`);await x.load();document.fonts.add(x)})).catch(e=>{ready=null;console.warn(e)});
const image=svg=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src='data:image/svg+xml,'+encodeURIComponent(svg)});
const W=1080,PAD=108,MAXH=1920;
const tidy=t=>String(t).normalize('NFC').replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,'').replace(/\s+/g,' ').replace(/"\s*([^"]+?)\s*"/g,'«$1»').replace(/"/g,' ').replace(/\s+/g,' ').replace(/\s+([،.؛:؟!»])/g,'$1').trim();
/* بلا سند: يبدأ من ذكر النبي ﷺ قبل قوله مباشرة. إن لم تطابق الصيغة بيقين لا نعرض هذا الخيار */
const bare=w=>w.replace(/[^\u0621-\u064aﷺ]/g,'').replace(/[إأآ]/g,'ا');
function matn(t){const w=tidy(t).split(' '),n=w.map(bare);
 for(let i=3;i<n.length-6;i++){if(!/^(النبي|رسول|نبي)$/.test(n[i])||!/^(قال|سمعت|سمع|عن|ان)$/.test(n[i-1]))continue;
  let k=i+1;if(n[i]!=='النبي'){if(n[k]!=='الله')continue;k++}
  if(n[k]==='ﷺ')k++;else{if(n[k]!=='صلي'&&n[k]!=='صلى')continue;while(k<i+9&&!/^وسلم$/.test(n[k]))k++;if(n[k]!=='وسلم')continue;k++}
  if(n[k]==='انه')k++;const said=n[i-1]==='قال'||/^(قال|يقول)$/.test(n[k]);if(!said)return null;
  const pre=n.slice(0,i-1),near=pre.slice(-14);
  return pre.some(x=>/^و?(حدثنا|حدثني|اخبرنا|اخبرني)$/.test(x))&&near.some(x=>/^(عن|حدثه|حدثهم|اخبره|حدثنا|حدثني|سمعت|سمع)$/.test(x))&&!/[؟?«]/.test(w.slice(0,i-1).join(' '))?w.slice(i-1).join(' '):null}
 return null}
function wrap(x,list,width){const lines=[];let cur=[],w=0;const sp=x.measureText(' ').width;for(const it of list){const l=x.measureText(it[0]).width;if(cur.length&&w+sp+l>width){lines.push([cur,w]);cur=[];w=0}w+=(cur.length?sp:0)+l;cur.push(it)}if(cur.length)lines.push([cur,w]);return lines}
async function draw(o,color,shape){await fonts();const L=look(color),apple=shape!=='arch',q=o.kind==='ayah',fam=q?'"Card Quran","Amiri Quran",serif':'"Card Naskh","Amiri Quran",serif';
 const c=document.createElement('canvas');let x=c.getContext('2d');x.direction='rtl';const width=W-PAD*2;
 const list=tidy(o.text).split(' ').map(w=>[w,false]);if(q)list.push([`﴿${ar(o.n)}﴾`,true]);
 // أكبر خط يسع النص، فإن طال وُزّع على أكثر من بطاقة
 let size=q?74:62,lines,lh;const top=250,foot=210,room=MAXH-top-foot,min=q?46:40;
 for(;;size-=2){x.font=`${size}px ${fam}`;lh=Math.round(size*(q?2.35:1.85));lines=wrap(x,list,width);if(lines.length*lh<=W-top-foot||size<=min)break;if(lines.length*lh<=room&&size<=(q?56:48))break}
 const per=Math.floor(room/lh),n=Math.ceil(lines.length/per),each=Math.ceil(lines.length/n),out=[];
 const mk=await image(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="160" height="160">${MARKS[o.mark||'palm'].replace(/"C"/g,`"${L.strong}"`)}</svg>`);
 for(let p=0;p<n;p++){const part=lines.slice(p*each,(p+1)*each),body=part.length*lh,H=Math.max(W,Math.min(MAXH,body+top+foot+20));
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.direction='rtl';
  const g=x.createLinearGradient(0,0,W*.4,H);g.addColorStop(0,L.bg[0]);g.addColorStop(1,L.bg[1]);x.fillStyle=g;x.fillRect(0,0,W,H);
  if(apple){ // خلفية ناعمة ولوح زجاجي بزوايا مستديرة
   for(const[px,py,r,t,a]of[[W*.88,H*.06,W*.62,.75,.75],[W*.04,H*.96,W*.7,L.dark?.22:.55,.6]]){const m=css3(mix(L.base,L.dark&&t>.7?mix(L.base,WH,.35):WH,t)),k=x.createRadialGradient(px,py,0,px,py,r);k.addColorStop(0,m.replace('rgb','rgba').replace(')',`,${a})`));k.addColorStop(1,m.replace('rgb','rgba').replace(')',',0)'));x.fillStyle=k;x.fillRect(0,0,W,H)}
   x.save();x.beginPath();x.rect(0,0,W,H);x.roundRect(54,54,W-108,H-108,72);x.clip('evenodd');x.shadowColor=L.dark?'rgba(0,0,0,.28)':css3(L.base.map(v=>v*.45)).replace('rgb','rgba').replace(')',',.22)');x.shadowBlur=60;x.shadowOffsetY=20;x.beginPath();x.roundRect(54,54,W-108,H-108,72);x.fillStyle='#000';x.fill();x.restore();
   x.beginPath();x.roundRect(54,54,W-108,H-108,72);x.fillStyle=L.panel;x.fill();
   x.beginPath();x.roundRect(55,55,W-110,H-110,71);x.strokeStyle=L.edge;x.lineWidth=2;x.stroke()
  }else{x.strokeStyle=L.line;for(const[d,a]of[[44,.55],[60,.28]]){x.globalAlpha=a;x.lineWidth=d===44?2.500:1.500;x.beginPath();const t=d+4,s=d+178;x.moveTo(d,H-d);x.lineTo(d,s);x.bezierCurveTo(d,s-92,W*.3,t+78,W/2,t);x.bezierCurveTo(W*.7,t+78,W-d,s-92,W-d,s);x.lineTo(W-d,H-d);x.closePath();x.stroke()}x.globalAlpha=1;}
  x.textAlign='center';x.fillStyle=L.dim;x.font='34px "Card UI",sans-serif';x.fillText(o.kicker||(q?'قال الله تعالى':'حديث شريف'),W/2,apple?166:192,width);
  x.font=`${size}px ${fam}`;x.textAlign='right';const sp=x.measureText(' ').width;let y=top+(H-top-foot-body)/2+lh*.64-(apple?22:0);
  for(const[ws,w]of part){let px=W/2+w/2;for(const[t,b]of ws){x.fillStyle=b?L.line:q?L.strong:L.ink;x.fillText(t,px,y);px-=x.measureText(t).width+sp}y+=lh}x.globalAlpha=1;
  if(!apple){x.strokeStyle=L.line;x.globalAlpha=.5;x.lineWidth=2;x.beginPath();x.moveTo(W/2-60,H-foot+18);x.lineTo(W/2+60,H-foot+18);x.stroke();x.globalAlpha=1}
  x.textAlign='center';x.fillStyle=L.strong;x.font='38px "Card UI",sans-serif';x.fillText(o.ref+(n>1?` · ${ar(p+1)} من ${ar(n)}`:''),W/2,H-foot+(apple?50:76),width);
  x.font='27px "Card UI",sans-serif';x.fillStyle=L.dim;const tw=x.measureText(o.app).width;x.fillText(o.app,W/2-24,H-(apple?104:78));x.drawImage(mk,W/2-24+tw/2+8,H-(apple?138:112),46,46);
  out.push(c)}
 return out}
const css=`.scard{position:fixed;inset:0;margin:auto;width:min(94vw,440px);max-width:none;height:max-content;max-height:94dvh;padding:10px 18px calc(18px + env(safe-area-inset-bottom));border:0;border-radius:32px;background:#f2f2f7;color:#1d1d1f;overflow:auto;overscroll-behavior:contain;box-shadow:0 24px 80px #0005;font:500 1rem/1.5 -apple-system,system-ui,"Segoe UI",sans-serif;text-align:start;direction:rtl;--f:#fff;--g:#7676801f;--a:#0b6e5d}.scard::backdrop{background:#00000059;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
.scard.dk{background:#1c1c1e;color:#f5f5f7;--f:#3a3a3c;--g:#7676803d;--a:#168a75}
@media(max-width:560px){.scard{inset:auto 0 0;margin:0;width:100%;border-radius:32px 32px 0 0}.scard::before{content:"";display:block;width:38px;height:5px;border-radius:9px;background:#7f7f8466;margin:0 auto 4px}}
@media(prefers-reduced-motion:no-preference){.scard[open]{animation:scUp .38s cubic-bezier(.2,.9,.25,1)}@keyframes scUp{from{transform:translateY(60px);opacity:0}}.scard button:active,.scard .sc-c>*:active{transform:scale(.95)}.scard button{transition:transform .15s}}
.scard header{display:flex;align-items:center;margin:0 0 10px;padding:0;position:static;border:0;background:none}.scard header b{flex:1;font-size:1.2rem;font-weight:700}.scard button{font:inherit;color:inherit;border:0;cursor:pointer;min-height:44px;padding:6px 10px;background:none;box-shadow:none}.scard .sc-x{width:44px;min-width:44px;padding:0;display:grid;place-items:center;margin-inline-end:-7px}.scard .sc-x i{width:30px;height:30px;border-radius:50%;background:var(--g);display:grid;place-items:center;font-style:normal;font-size:.85rem;opacity:.8}
.scard .sc-v{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 4px 18px;min-height:200px;align-items:center;justify-content:safe center}.scard .sc-v>img,.scard .sc-v>canvas{width:auto;height:auto;max-height:40dvh;max-width:100%;flex:none;border-radius:20px;scroll-snap-align:center;box-shadow:0 8px 26px #00000024;display:block}
.scard .sc-c{display:flex;gap:4px;overflow-x:auto;padding:2px;margin:0 -4px;scrollbar-width:none;justify-content:safe center}.scard .sc-c>*{flex:none;width:44px;height:44px;min-height:0;padding:0;border-radius:50%;display:grid;place-items:center;position:relative;cursor:pointer}.scard .sc-c>*>i{width:32px;height:32px;border-radius:50%;box-shadow:inset 0 0 0 1px #00000022}.scard .sc-c>[aria-pressed=true]{background:none;box-shadow:inset 0 0 0 2.5px var(--a)}.scard .sc-c label>i{background:conic-gradient(#f5b5b5,#f6e3a1,#b9e5bd,#aed9ef,#cdbdf0,#f5b5b5)}.scard .sc-c input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;margin:0;padding:0;border:0}.scard .sc-c label:focus-within{outline:3px solid var(--a)}
.scard .sc-s{display:flex;background:var(--g);border-radius:14px;padding:3px;margin-top:10px}.scard .sc-s button{flex:1;border-radius:11px;font-size:.95rem;min-height:40px}.scard .sc-s [aria-pressed=true]{background:var(--f);font-weight:650;box-shadow:0 2px 8px #0000001f}
.scard .sc-go{display:block;width:100%;background:var(--a)!important;color:#fff!important;font-weight:700!important;min-height:52px!important;border-radius:16px;margin-top:14px}.scard .sc-go:disabled{opacity:.5}.scard .sc-r{display:flex;gap:8px;margin-top:10px}.scard .sc-r button{flex:1;background:var(--f);border-radius:16px;font-size:.88rem;display:grid;justify-items:center;gap:3px;padding:10px 4px}.scard .sc-r svg{width:22px;height:22px;color:var(--a)}.scard.dk .sc-r svg{color:#4fd0b6}.scard small{display:block;text-align:center;margin-top:8px;opacity:.75}.scard small:empty{display:none}.scard .sc-w{margin:auto;opacity:.7}`;
const IC=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
async function open(o){
 if(!document.getElementById('scard-css')){const s=document.createElement('style');s.id='scard-css';s.textContent=css;document.head.append(s)}
 const q=o.kind==='ayah',m=q?null:matn(o.text);let color=get('card-color')||COLORS[0][0],shape=get('card-shape')||'apple',only=!!m,files=[],urls=[],run=0,wait;if(!/^#[0-9a-f]{6}$/i.test(color))color=COLORS[0][0];
 const d=document.createElement('dialog');d.className='scard';d.setAttribute('aria-label','مشاركة كبطاقة');
 d.innerHTML=`<header><b>مشاركة</b><button class="sc-x" aria-label="إغلاق"><i>✕</i></button></header><div class="sc-v" aria-live="polite"></div>
 <div class="sc-c" role="group" aria-label="لون خلفية البطاقة"><label title="لون من اختيارك"><i></i><input type="color" value="${color}" aria-label="لون من اختيارك"></label>${COLORS.map(([h,n])=>`<button data-l="${h}" aria-label="${n}" title="${n}"><i style="background:${h}"></i></button>`).join('')}</div>
 <div class="sc-s" role="group" aria-label="شكل البطاقة"><button data-f="apple">بسيط</button><button data-f="arch">محراب</button></div>
 ${m?'<div class="sc-s" role="group" aria-label="نص البطاقة"><button data-m="1">بدون السند</button><button data-m="0">مع السند</button></div>':''}
 <button class="sc-go" disabled>إرسال البطاقة</button><div class="sc-r"><button data-a="save">${IC('<path d="M12 4v11m-4-4 4 4 4-4M5 19h14"/>')}حفظ الصورة</button><button data-a="copy">${IC('<rect x="8" y="8" width="12" height="12" rx="3"/><path d="M4 15V7a3 3 0 0 1 3-3h8"/>')}نسخ النص</button><button data-a="link">${IC('<path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700l-1.500 1.500M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700l1.500-1.500"/>')}الرابط</button></div><small role="status"></small>`;
 {const c=getComputedStyle(document.body),t=(c.color.match(/[\d.]+/g)||[0,0,0]).slice(0,3).map(Number);if(lum(t)>.45)d.classList.add('dk')}
 const $=s=>d.querySelector(s),note=t=>$('small').textContent=t,close=()=>d.close();
 const paint=async()=>{const my=++run;d.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===color));$('.sc-c label').setAttribute('aria-pressed',!COLORS.some(c=>c[0]===color));$('.sc-c label i').style.background=COLORS.some(c=>c[0]===color)?'':color;d.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===shape));d.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.m==='1')===only));$('.sc-go').disabled=true;if(!$('.sc-v').childElementCount)$('.sc-v').innerHTML='<span class="sc-w">تُجهَّز البطاقة…</span>';
  try{const cs=await draw({...o,text:only?m:o.text},color,shape);if(my!==run)return;
   $('.sc-v').replaceChildren(...cs); // المعاينة فورًا، ثم يحل محلها ملف الصورة
   const bs=await Promise.all(cs.map(c=>new Promise(r=>c.toBlob(r,'image/png'))));if(my!==run)return;
   urls.forEach(u=>URL.revokeObjectURL(u));urls=[];files=bs.map((b,i)=>new File([b],`${o.ref.replace(/[^\u0621-\u064a0-9٠-٩]+/g,'-')}${bs.length>1?'-'+(i+1):''}.png`,{type:'image/png'}));
   $('.sc-v').replaceChildren(...files.map((f,i)=>{const im=new Image();im.src=URL.createObjectURL(f);urls.push(im.src);im.alt=`${o.ref}${files.length>1?' · بطاقة '+ar(i+1):''}`;return im}));if(files.length>1)note(files.length===2?'النص طويل، فهو في بطاقتين تُرسلان معًا':`النص طويل، فهو في ${ar(files.length)} بطاقات تُرسل معًا`);else note('');$('.sc-go').disabled=false}
  catch(e){console.error(e);if(my===run){$('.sc-v').innerHTML='<span class="sc-w">تعذّر رسم البطاقة</span>'}}};
 const save=()=>{files.forEach((f,i)=>setTimeout(()=>{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)},i*350));note('حُفظت الصورة في التنزيلات')};
 const clip=async(t,ok)=>{try{await navigator.clipboard.writeText(t);note(ok)}catch{note('تعذّر النسخ في هذا المتصفح')}};
 d.onclick=async e=>{e.stopPropagation();if(e.target===d||e.target.closest('.sc-x'))return close();const b=e.target.closest('button');if(!b)return;
  if(b.dataset.l){color=b.dataset.l;put('card-color',color);paint()}else if(b.dataset.f){shape=b.dataset.f;put('card-shape',shape);paint()}else if(b.dataset.m){only=b.dataset.m==='1';paint()}
  else if(b.matches('.sc-go')){try{if(navigator.canShare?.({files})){await navigator.share({files});return close()}}catch(err){if(err.name==='AbortError')return}save()}
  else if(b.dataset.a==='save')save();else if(b.dataset.a==='copy')clip((q?`﴿${tidy(o.text)}﴾`:tidy(only?m:o.text))+`\n${o.ref}`,'نُسخ النص');else if(b.dataset.a==='link')clip(o.link,'نُسخ الرابط')};
 $('[type=color]').oninput=e=>{color=e.target.value;put('card-color',color);clearTimeout(wait);wait=setTimeout(paint,90)};
 d.addEventListener('close',()=>{run++;d.remove()});document.body.append(d);d.showModal();paint()}
return{open,draw,matn}})();
