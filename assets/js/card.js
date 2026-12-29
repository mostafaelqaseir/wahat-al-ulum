/* بطاقة المشاركة: ترسم الآية أو الحديث صورة جاهزة للإرسال.
   ShareCard.open({kind:'ayah'|'hadith',text,ref,note,app,link}) */
window.ShareCard=(()=>{
const F=/\/assets\/js\//.test(document.currentScript.src)?new URL('../fonts/',document.currentScript.src).href:'/wahat-al-ulum/assets/fonts/';
const LOOKS={
 green:{name:'أخضر',bg:['#0f6254','#083a32'],ink:'#fdfaf1',dim:'#c4ded5',line:'#bfe3d6',strong:'#ffffff'},
 paper:{name:'ورقي',bg:['#fffdf6','#f3ead6'],ink:'#1d2b27',dim:'#6b6a5c',line:'#a57e33',strong:'#0b5a4c'},
 night:{name:'ليلي',bg:['#1b2430','#0b1016'],ink:'#f3f1ea',dim:'#a9b4bf',line:'#8fa6bb',strong:'#ffffff'}};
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
async function draw(o,look){await fonts();const L=LOOKS[look],q=o.kind==='ayah',fam=q?'"Card Quran","Amiri Quran",serif':'"Card Naskh","Amiri Quran",serif';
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
  x.strokeStyle=L.line;for(const[d,a]of[[44,.55],[60,.28]]){x.globalAlpha=a;x.lineWidth=d===44?2.500:1.500;x.beginPath();const t=d+4,s=d+178;x.moveTo(d,H-d);x.lineTo(d,s);x.bezierCurveTo(d,s-92,W*.3,t+78,W/2,t);x.bezierCurveTo(W*.7,t+78,W-d,s-92,W-d,s);x.lineTo(W-d,H-d);x.closePath();x.stroke()}x.globalAlpha=1;
  x.textAlign='center';x.fillStyle=L.dim;x.font='34px "Card UI",sans-serif';x.fillText(o.kicker||(q?'قال الله تعالى':'حديث شريف'),W/2,192,width);
  x.font=`${size}px ${fam}`;x.textAlign='right';const sp=x.measureText(' ').width;let y=top+(H-top-foot-body)/2+lh*.64;
  for(const[ws,w]of part){let px=W/2+w/2;for(const[t,b]of ws){x.fillStyle=b?L.line:q?L.strong:L.ink;x.fillText(t,px,y);px-=x.measureText(t).width+sp}y+=lh}x.globalAlpha=1;
  x.strokeStyle=L.line;x.globalAlpha=.5;x.lineWidth=2;x.beginPath();x.moveTo(W/2-60,H-foot+18);x.lineTo(W/2+60,H-foot+18);x.stroke();x.globalAlpha=1;
  x.textAlign='center';x.fillStyle=L.strong;x.font='38px "Card UI",sans-serif';x.fillText(o.ref+(n>1?` · ${ar(p+1)} من ${ar(n)}`:''),W/2,H-foot+76,width);
  x.font='27px "Card UI",sans-serif';x.fillStyle=L.dim;const tw=x.measureText(o.app).width;x.fillText(o.app,W/2-24,H-78);x.drawImage(mk,W/2-24+tw/2+8,H-112,46,46);
  out.push(c)}
 return out}
const css=`.scard{position:fixed;inset:0;margin:auto;width:min(94vw,460px);max-width:none;max-height:92dvh;padding:16px;border:0;border-radius:26px;background:var(--bg,#f4f5f4);color:var(--text,#17322c);overflow:auto;box-shadow:0 24px 80px #0007;font:500 1rem/1.6 -apple-system,system-ui,"Segoe UI",sans-serif;text-align:start;direction:rtl}.scard::backdrop{background:#04120fb0}
.scard header{display:flex;align-items:center;gap:8px;margin-bottom:10px;position:static;padding:0;border:0;background:none}.scard header b{flex:1;font-size:1.12rem}.scard button{font:inherit;color:inherit;border:0;cursor:pointer;min-height:44px;border-radius:99px;padding:8px 16px;background:#7f8f8a2b}.scard .sc-x{width:44px;padding:0;font-size:1.2rem}
.scard .sc-v{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;background:#7f8f8a1f;border-radius:18px;padding:10px;min-height:220px;align-items:center;justify-content:safe center}.scard .sc-v img{max-height:52dvh;max-width:100%;flex:none;border-radius:12px;scroll-snap-align:center;box-shadow:0 6px 22px #0003;display:block}
.scard .sc-r{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.scard .sc-r button{flex:1;white-space:nowrap}.scard [aria-pressed=true]{background:#0b6e5d;color:#fff}.scard .sc-go{background:#0b6e5d;color:#fff;font-weight:700;flex:2 1 100%!important;min-height:50px}.scard small{display:block;text-align:center;margin-top:8px;opacity:.75;min-height:1.6em}.scard .sc-w{margin:auto;opacity:.7}`;
async function open(o){
 if(!document.getElementById('scard-css')){const s=document.createElement('style');s.id='scard-css';s.textContent=css;document.head.append(s)}
 const q=o.kind==='ayah',m=q?null:matn(o.text);let look=get('card-look')||'green',only=!!m,files=[],run=0;if(!LOOKS[look])look='green';
 const d=document.createElement('dialog');d.className='scard';d.setAttribute('aria-label','مشاركة كبطاقة');
 d.innerHTML=`<header><b>مشاركة كبطاقة</b><button class="sc-x" aria-label="إغلاق">✕</button></header><div class="sc-v" aria-live="polite"></div>
 <div class="sc-r" role="group" aria-label="لون البطاقة">${Object.entries(LOOKS).map(([k,v])=>`<button data-l="${k}">${v.name}</button>`).join('')}</div>
 ${m?'<div class="sc-r" role="group" aria-label="نص البطاقة"><button data-m="1">بدون السند</button><button data-m="0">مع السند</button></div>':''}
 <div class="sc-r"><button class="sc-go" disabled>إرسال البطاقة</button><button data-a="save">حفظ الصورة</button><button data-a="copy">نسخ النص</button><button data-a="link">الرابط</button></div><small role="status"></small>`;
 const $=s=>d.querySelector(s),note=t=>$('small').textContent=t,close=()=>d.close();
 const paint=async()=>{const my=++run;d.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===look));d.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.m==='1')===only));$('.sc-go').disabled=true;if(!$('.sc-v img'))$('.sc-v').innerHTML='<span class="sc-w">تُجهَّز البطاقة…</span>';
  try{const cs=await draw({...o,text:only?m:o.text},look),bs=await Promise.all(cs.map(c=>new Promise(r=>c.toBlob(r,'image/png'))));if(my!==run)return;
   d.querySelectorAll('.sc-v img').forEach(i=>URL.revokeObjectURL(i.src));files=bs.map((b,i)=>new File([b],`${o.ref.replace(/[^\u0621-\u064a0-9٠-٩]+/g,'-')}${bs.length>1?'-'+(i+1):''}.png`,{type:'image/png'}));
   $('.sc-v').replaceChildren(...files.map((f,i)=>{const im=new Image();im.src=URL.createObjectURL(f);im.alt=`${o.ref}${files.length>1?' · بطاقة '+ar(i+1):''}`;return im}));if(files.length>1)note(`النص طويل، فهو في ${ar(files.length)} بطاقات تُرسل معًا`);else note('');$('.sc-go').disabled=false}
  catch(e){console.error(e);if(my===run){$('.sc-v').innerHTML='<span class="sc-w">تعذّر رسم البطاقة</span>'}}};
 const save=()=>{files.forEach((f,i)=>setTimeout(()=>{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)},i*350));note('حُفظت الصورة في التنزيلات')};
 const clip=async(t,ok)=>{try{await navigator.clipboard.writeText(t);note(ok)}catch{note('تعذّر النسخ في هذا المتصفح')}};
 d.onclick=async e=>{e.stopPropagation();if(e.target===d||e.target.closest('.sc-x'))return close();const b=e.target.closest('button');if(!b)return;
  if(b.dataset.l){look=b.dataset.l;put('card-look',look);paint()}else if(b.dataset.m){only=b.dataset.m==='1';paint()}
  else if(b.matches('.sc-go')){try{if(navigator.canShare?.({files})){await navigator.share({files});return close()}}catch(err){if(err.name==='AbortError')return}save()}
  else if(b.dataset.a==='save')save();else if(b.dataset.a==='copy')clip((q?`﴿${tidy(o.text)}﴾`:tidy(only?m:o.text))+`\n${o.ref}`,'نُسخ النص');else if(b.dataset.a==='link')clip(o.link,'نُسخ الرابط')};
 d.addEventListener('close',()=>{run++;d.remove()});document.body.append(d);d.showModal();paint()}
return{open,draw,matn}})();
