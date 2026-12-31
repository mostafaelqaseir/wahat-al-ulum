/* يعمل دون اتصال بما فُتح من قبل: الواجهة من الشبكة أولًا، والبيانات والخط من الذاكرة أولًا.
   غيّر رقم DATA هنا وDATA_VERSION في core.js عند تحديث ملفات assets/data. */
const SHELL='shell-15',DATA='data-7';
const FILES=['./','index.html','assets/css/app.css','assets/css/themes.css','assets/css/clay.css','assets/js/clay.js','assets/js/app.js','assets/js/core.js','assets/js/quran.js','assets/js/hadith.js','assets/js/creed.js','assets/js/voice.js','assets/js/viz.js','assets/js/card.js','assets/js/matn.js','assets/fonts/amiri-quran.woff2','assets/icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^(shell|data)-/.test(x)&&![SHELL,DATA].includes(x)).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(registration.scope))return;
 const data=/\/assets\/(data|fonts|vendor|tts)\//.test(u.pathname);
 e.respondWith((async()=>{const c=await caches.open(data?DATA:SHELL);if(data){const hit=await c.match(e.request);if(hit)return hit}
  try{const r=await fetch(e.request,data?{}:{cache:'no-cache'});if(r.ok)c.put(e.request,r.clone());return r}catch(err){const hit=await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&await c.match('index.html'));if(hit)return hit;throw err}})())});
