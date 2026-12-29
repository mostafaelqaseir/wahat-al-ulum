/* الصوت: قراءة عربية أوضح، وبحث صوتي يتحمّل اختلاف النطق.
   Voice kit: clearer Arabic read-aloud and pronunciation-tolerant voice search. */
(()=>{
const synth=window.speechSynthesis,Rec=window.SpeechRecognition||window.webkitSpeechRecognition;
const get=(k,d)=>{try{return localStorage.getItem(k)??d}catch{return d}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};

/* ---------- قراءة النص ---------- */
const good=[[/natural|neural|online/i,60],[/premium|enhanced|محس/i,50],[/google/i,30],[/hamed|zariyah|shakir|salma|majed|ماجد|maged|tarik/i,20]];
const voices=()=>(synth?.getVoices()||[]).filter(v=>/^ar([-_]|$)/i.test(v.lang)).map(v=>[v,good.reduce((s,[r,n])=>s+(r.test(v.name)?n:0),/sa$/i.test(v.lang)?8:/eg$/i.test(v.lang)?5:0)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
const voice=()=>{const l=voices(),n=get('voice-name','');return l.find(v=>v.voiceURI===n)||l[0]};
function clean(t){
 return String(t).normalize('NFC')
  .replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,'')      // رموز اتجاه غير مرئية كانت تقطع الكلمات
  .replace(/[\u06d6-\u06ed۞۩]/g,'').replace(/\u0640/g,'')
  .replace(/\u0671/g,'ا').replace(/ﷺ/g,'صلى الله عليه وسلم').replace(/\bح\b(?=\s+و?حدث)/g,'،')
  .replace(/["«»“”{}\[\]()*_﴿﴾]/g,' ').replace(/\s-\s/g,'، ').replace(/\s*([،؛:.!؟])[\s،؛:.!؟]*/g,'$1 ').replace(/\s+/g,' ').trim()
}
/* تقسيم عند الوقفات الطبيعية. split: افصل عند كل نهاية جملة */
function phrases(t,max=220,split=true){
 const parts=clean(t).match(/[^،؛:.!؟]+[،؛:.!؟]?/g)||[],out=[];let cur='';
 for(let p of parts){p=p.trim();if(!p)continue;
  if(cur&&(cur.length+p.length>max||split&&/[.!؟]$/.test(cur))){out.push(cur);cur=''}
  while(p.length>max){let i=p.lastIndexOf(' و',max);if(i<max*.4)i=p.lastIndexOf(' ',max);if(i<1)i=max;out.push((cur?cur+' ':'')+p.slice(0,i));cur='';p=p.slice(i).trim()}
  cur+=(cur?' ':'')+p}
 if(cur)out.push(cur);return out
}
const speed=()=>+get('voice-speed','1')||1;
let run=0,playing=[],asking=null,reading=null,gain=null;
/* مستوى القراءة الآلية: مستقل عن التلاوات والتسجيلات */
const storedLevel=Number(get('ulum-tts-volume','35'));
let level=Number.isFinite(storedLevel)&&storedLevel>=5&&storedLevel<=100?Math.round(storedLevel):35;
function levels(){
 const row=document.createElement('label'),title=document.createElement('span'),value=document.createElement('b'),slider=document.createElement('input');
 row.style.cssText='flex:1 0 100%;display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:.92rem';
 title.textContent='مستوى القراءة الآلية';value.style.marginInlineStart='auto';
 slider.type='range';slider.min=5;slider.max=100;slider.step=1;slider.dir='ltr';slider.setAttribute('aria-label',title.textContent);
 slider.style.cssText='flex:1 0 100%;width:100%;height:40px;margin:0;accent-color:var(--accent,#178060)';
 function paint(){slider.value=level;value.textContent=level.toLocaleString('ar-EG')+'٪';slider.setAttribute('aria-valuetext',value.textContent)}
 row.className='ttsLevel';row.updateVolume=paint;paint();
 slider.oninput=()=>{level=Number(slider.value);put('ulum-tts-volume',level);if(gain)gain.gain.value=level/100;document.querySelectorAll('.ttsLevel').forEach(x=>x.updateVolume?.())};
 slider.onchange=()=>{slider.oninput();reading?.resume?.()};
 row.append(title,value,slider);return row
}
function stop(){const previous=reading;reading=null;run++;synth?.cancel();playing.forEach(s=>{s.onended=null;try{s.stop()}catch{}});playing=[];const d=asking;asking=null;d?.close();if(note.dataset.voice){delete note.dataset.voice;note.textContent=''}previous?.cancel()}

/* الصوت الطبيعي: نموذج «كريم» (Piper) بمحرك نُطق، يعمل داخل الجهاز ولا يرسل النص إلى أحد.
   التفاصيل والتراخيص في wahat-al-ulum/assets/tts/README.md */
const TTS=/\/assets\/js\//.test(document.currentScript.src)?new URL('../tts/',document.currentScript.src).href:'/wahat-al-ulum/assets/tts/';
const ORT='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/ort.wasm.min.mjs';
const canNatural=!!(window.Worker&&window.WebAssembly&&(window.AudioContext||window.webkitAudioContext));
const natural=()=>canNatural&&get('voice-mode','kareem')==='kareem';
let model=null,ctx=null,share=0;
const busy=t=>{say(t,120000);note.dataset.voice=1};
function load(){return model??=import(TTS+'src/index.js').then(m=>m.createVoice('kareem',{device:'wasm',ortUrl:ORT,onProgress(p){if(p.totalBytes)share=Math.round(p.loaded/p.totalBytes*100);if(note.dataset.voice)busy(p.stage==='session'?'يُجهَّز الصوت الطبيعي…':get('voice-ready','')?'يُفتح الصوت الطبيعي…':'يُنزَّل الصوت الطبيعي مرة واحدة… '+share.toLocaleString('ar-EG')+'٪')}})).then(v=>{put('voice-ready','1');return v}).catch(e=>{model=null;throw e})}
function wake(){ // داخل لمسة المستخدم، وإلا منعها آيفون
 try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
 if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();gain=ctx.createGain();gain.connect(ctx.destination)}gain.gain.value=level/100;ctx.resume()}
async function speakNatural(text,cb,id){
 try{const list=phrases(text,200);if(!model||!get('voice-ready',''))busy('يُجهَّز الصوت الطبيعي…');
  const v=await load();let at=0;
  for(let i=0;i<list.length;i++){
   if(id!==run)return;const r=await v.synthesize(list[i],{speed:speed()});if(id!==run)return;
   if(note.dataset.voice){delete note.dataset.voice;say('',1)}
   const b=ctx.createBuffer(1,r.audio.length,r.sampleRate),s=ctx.createBufferSource();b.copyToChannel(r.audio,0);s.buffer=b;s.connect(gain);
   at=Math.max(at,ctx.currentTime+.06);s.start(at);at+=b.duration+(/[.!؟]$/.test(list[i])?.32:/[،؛:]$/.test(list[i])?.12:0);playing.push(s);cb.progress(i,list.length);
   s.onended=()=>{playing=playing.filter(x=>x!==s);if(id===run&&i===list.length-1)cb.end()};
   while(id===run&&at-ctx.currentTime>20)await new Promise(r=>setTimeout(r,400))} // نسبق القارئ بعشرين ثانية فقط
 }catch(e){console.warn('natural voice',e);if(id!==run)return;delete note.dataset.voice;
  if(playing.length){reading=null;stop();return cb.fail(e)}
  say('تعذّر فتح الصوت الطبيعي الآن، فنقرأ بصوت الجهاز.');speakDevice(text,cb,id)}
}
function ask(yes,no){ // قبل أول تنزيل فقط
 const d=asking=document.createElement('dialog');d.className='voiceAsk';d.setAttribute('aria-label','الصوت الطبيعي');
 d.style.cssText='position:fixed;inset:0;margin:auto;width:min(90vw,380px);height:max-content;border:0;border-radius:24px;padding:22px;background:var(--card,#fff);color:var(--text,#17322c);direction:rtl;text-align:start;font:1rem/1.7 -apple-system,system-ui,"Segoe UI",sans-serif;box-shadow:0 24px 80px #0006';
 const B='display:block;width:100%;min-height:48px;margin-top:10px;border:0;border-radius:99px;font:inherit;font-weight:700;cursor:pointer;';
 d.innerHTML='<b style="font-size:1.15rem">قراءة بصوت طبيعي</b><p style="margin:.5rem 0 1rem">يُنزَّل الصوت مرة واحدة (نحو ٤٥ ميجابايت)، ثم يقرأ من جهازك مباشرة. الأفضل على الواي فاي.</p><button data-v="y" style="'+B+'background:#0b6e5d;color:#fff">تنزيل وتشغيل</button><button data-v="n" style="'+B+'background:#7f8f8a2b;color:inherit">صوت الجهاز الآن</button>';
 d.onclick=e=>{e.stopPropagation();const v=e.target.closest('[data-v]')?.dataset.v;if(v){asking=null;d.close(v)}else if(e.target===d)d.close()};
 d.addEventListener('close',()=>{d.remove();if(d.returnValue==='y')yes();else no(d.returnValue==='n')});document.body.append(d);d.showModal()
}
function speak(text,{end=()=>{},fail=()=>{},progress=()=>{},cancel=()=>{}}={}){
 stop();if(!clean(text))return false;
 const id=run,cb={end(){reading=null;end()},fail(e){reading=null;fail(e)},progress};reading={cancel};
 if(!natural())return speakDevice(text,cb,id);
 if(get('voice-ready','')||model){wake();speakNatural(text,cb,id)}
 else ask(()=>{if(id===run){wake();speakNatural(text,cb,id)}},device=>{if(id!==run)return;if(device)speakDevice(text,cb,id);else cb.end()});
 return true
}
function speakDevice(text,{end,fail,progress},id){
 if(!synth||!window.SpeechSynthesisUtterance){fail('none');return false}
 let position=0;
 const begin=()=>{if(id!==run)return;const v=voice(),keep=[],list=phrases(text,v&&v.localService===false?200:600,false); // قطع أطول، فلا تتكرر الفجوات
  if(reading)reading.resume=()=>{synth.cancel();run++;const now=run;setTimeout(()=>{if(now===run)speakDevice(list.slice(position).join(' '),{end,fail,progress},now)},60)};
  list.forEach((p,i)=>{const u=new SpeechSynthesisUtterance(p);if(v)u.voice=v;u.lang=v?.lang||'ar-SA';u.rate=speed();u.pitch=1;u.volume=level/100;
   u.onstart=()=>{if(id===run){position=i;progress(i,list.length)}};
   u.onend=()=>{if(id===run&&i===list.length-1)end()};
   u.onerror=e=>{if(id===run&&!/interrupted|canceled/.test(e.error||'')){reading=null;stop();fail(e.error)}};keep.push(u);synth.speak(u)});
  speak.keep=keep};
 if(voices().length)setTimeout(begin,60);else{let once=false;const go=()=>{if(!once){once=true;begin()}};synth.addEventListener?.('voiceschanged',go,{once:true});setTimeout(go,900)}
 return true
}
function picker(){ // قائمة اختيار الصوت والسرعة
 const box=document.createElement('div'),l=voices(),now=voice(),nat=natural();box.className='voicePick';
 const s=document.createElement('select'),r=document.createElement('select');s.setAttribute('aria-label','صوت القراءة');r.setAttribute('aria-label','سرعة القراءة');
 if(canNatural)s.add(new Option('صوت طبيعي (كريم)','kareem',false,nat));
 if(!l.length)s.add(new Option('صوت الجهاز','',false,!nat));
 l.forEach(v=>s.add(new Option('الجهاز: '+v.name.replace(/Microsoft |Online |\(Natural\)| - Arabic.*/g,'').trim()+' · '+v.lang,v.voiceURI,false,!nat&&v===now)));
 [['0.85','هادئ'],['1','معتاد'],['1.2','سريع']].forEach(([v,t])=>r.add(new Option(t,v,false,String(speed())===v)));
 s.onchange=()=>{if(s.value==='kareem')put('voice-mode','kareem');else{put('voice-mode','device');put('voice-name',s.value)}};r.onchange=()=>put('voice-speed',r.value);box.append(s,r,levels());return box
}

/* ---------- المطابقة المرنة ---------- */
const norm=s=>String(s).normalize('NFC').replace(/[\u064b-\u065f\u0670\u0640\u06d6-\u06ed\u200b-\u200f]/g,'').replace(/[إأآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^\u0621-\u064a0-9٠-٩]+/g,' ').trim();
const P={ث:'س',ص:'س',ذ:'ز',ظ:'ز',ض:'د',ط:'ت',ق:'ك',ح:'ه',غ:'خ'};
const phon=w=>{let x=w.replace(/^(?:و|ف)?(?:ال|لل)(?=..)/,'').replace(/[ءعاوي]/g,'').replace(/[ثصذظضطقحغ]/g,c=>P[c]).replace(/(.)\1+/g,'$1');return x.length>1?x:w.replace(/[ثصذظضطقحغ]/g,c=>P[c])};
const phrase=s=>' '+norm(s).split(' ').map(phon).join(' ')+' ';
const cache=new WeakMap();
/* docs كائنات، وtext دالة تعيد نصها. تعيد [{doc,score}] مرتبة */
function fuzzy(docs,query,text,limit=30,min=.6){
 const q=norm(query).split(' ').filter(w=>w.length>1);if(!q.length)return[];
 const w=q.map(phon),wt=w.map(x=>Math.min(4,x.length)),sum=wt.reduce((a,b)=>a+b,0),hits=[];
 for(const d of docs){let t=cache.get(d);if(!t)cache.set(d,t=phrase(text(d)));
  let s=0,pos=-1,seq=0;for(let i=0;i<w.length;i++){const at=t.indexOf(' '+w[i]+' ');if(at<0){if(w[i].length>2&&t.includes(' '+w[i].slice(0,-1)))s+=wt[i]*.6;continue}s+=wt[i];if(t.indexOf(' '+w[i]+' ',Math.max(pos,0))>=0){const n=t.indexOf(' '+w[i]+' ',Math.max(pos,0));if(pos>=0&&n-pos<=w[i-1]?.length+2)seq++;pos=n}}
  const c=s/sum;if(c>=min)hits.push({doc:d,score:c+.8*seq/Math.max(1,w.length-1)-Math.min(.1,t.length/40000)})}
 return hits.sort((a,b)=>b.score-a.score).slice(0,limit)
}

/* ---------- البحث بالصوت ---------- */
const note=document.createElement('div');note.id='spmsg';note.setAttribute('role','status');
let active=null,hide;
const say=(t,ms=5200)=>{if(!note.isConnected)document.body.append(note);clearTimeout(hide);note.textContent=t;hide=setTimeout(()=>note.textContent='',ms)};
function finish(a,abort){if(active!==a)return;active=null;clearTimeout(a.timer);clearTimeout(a.quiet);a.btn.setAttribute('aria-pressed','false');say('');if(abort)try{a.rec.abort()}catch{}}
const tidy=t=>t.replace(/[؟،.!؛"]/g,' ').replace(/^\s*(?:ابحث لي عن|ابحث عن|ابحث|إبحث عن|دور لي على|دور على|هات لي|هات|عايز|أريد)\s+/,'').replace(/\s+/g,' ').trim();
/* opts.choose(قائمة البدائل) تعيد أنسبها، وopts.done(النص، البدائل) تنفّذ البحث */
function listen(input,btn,{choose=a=>a[0],done=()=>{}}={}){
 stop();if(active){const same=active.btn===btn;finish(active,true);if(same)return}
 if(!Rec){input.focus();say('متصفحك لا يدعم البحث الصوتي. استخدم ميكروفون لوحة المفاتيح.');return}
 if(get('mic-ok','')!=='1'){if(!confirm('قد يرسل المتصفح صوتك إلى خدمة التعرف عبر الإنترنت. لا يحفظ التطبيق أي تسجيل. هل تبدأ؟'))return;put('mic-ok','1')}
 try{
  const rec=new Rec(),a=active={rec,btn,input,got:null};
  rec.lang=(navigator.languages||[]).find(l=>/^ar-/i.test(l))||'ar-SA';rec.continuous=false;rec.interimResults=true;rec.maxAlternatives=5;
  const commit=()=>{if(active!==a||!a.got)return;const alts=a.got;finish(a,true);if(alts[0].length<2)return say('لم ألتقط عبارة واضحة. حاول مرة أخرى.');
   const t=choose(alts)||alts[0];input.value=t;input.dispatchEvent(new Event('input',{bubbles:true}));done(t,alts);say('بحثت عن «'+t+'»',2600)};
  rec.onresult=e=>{if(active!==a||!input.isConnected)return;clearTimeout(a.quiet);
   /* جمع كل المقاطع لا المقطع الأخير وحده */
   const rs=[...e.results],best=rs.map(r=>r[0].transcript).join(' '),last=rs[rs.length-1];
   const head=rs.slice(0,-1).map(r=>r[0].transcript).join(' ');
   a.got=[...new Set([best,...[...last].map(x=>head+' '+x.transcript)].map(tidy))].filter(Boolean);if(!a.got.length)a.got=null;
   say(a.got?.[0]||'أستمع…',15000);
   if(last.isFinal)commit();else a.quiet=setTimeout(()=>{try{rec.stop()}catch{}},2200)};
  rec.onerror=e=>{if(active!==a)return;if(a.got)return commit();finish(a);say({'not-allowed':'لم يُسمح بالميكروفون. فعّله من إعدادات المتصفح أو اكتب بحثك.','service-not-allowed':'خدمة التعرف على الصوت مغلقة في هذا الجهاز.','no-speech':'لم أسمع صوتًا. قرّب الهاتف وحاول مرة أخرى.','network':'البحث الصوتي يحتاج إلى الإنترنت.','language-not-supported':'اللغة العربية غير مدعومة في خدمة الصوت هنا.'}[e.error]||'تعذّر التعرف على الصوت. حاول مرة أخرى أو اكتب.')};
  rec.onend=()=>{if(active!==a)return;if(a.got)commit();else{finish(a);say('لم أسمع عبارة واضحة. حاول مجددًا.')}};
  a.timer=setTimeout(()=>{if(active===a){if(a.got)commit();else{finish(a,true);say('انتهى وقت الاستماع.')}}},20000);
  btn.setAttribute('aria-pressed','true');say('أستمع… قل العبارة كاملة',20000);rec.start()
 }catch{if(active)finish(active,true);say('البحث الصوتي غير متاح هنا. اكتب بحثك.')}
}
const MIC='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M9 22h6"/></svg>';
/* إضافة زر الميكروفون لحقول البحث المعروفة، حتى بعد إعادة الرسم */
function attachAll(ids,options=()=>({})){
 const run=()=>{if(active&&!active.input.isConnected)finish(active,true);
  for(const id of ids){const input=document.getElementById(id);if(!input||input.parentElement.classList.contains('spbox'))continue;
   const box=document.createElement('div'),btn=document.createElement('button'),f=input===document.activeElement,pos=input.selectionStart;box.className='spbox';input.before(box);box.append(input,btn);if(f){input.focus({preventScroll:true});try{input.setSelectionRange(pos,pos)}catch{}}
   btn.type='button';btn.className='spmic';btn.title='بحث بالصوت';btn.setAttribute('aria-label',btn.title);btn.setAttribute('aria-pressed','false');btn.innerHTML=MIC;
   btn.onclick=()=>listen(input,btn,options(id,input))}};
 new MutationObserver(run).observe(document.body,{childList:true,subtree:true});run()
}
addEventListener('pagehide',()=>{stop();if(active)finish(active,true)});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&active)finish(active,true)});
synth?.getVoices();
window.VoiceKit={speak,stop,picker,voices,phrases,fuzzy,norm,listen,attachAll,say,MIC};
})();
