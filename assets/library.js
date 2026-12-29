(()=>{
const names=['التفسير','علوم القرآن وأصول التفسير','التجويد والقراءات','كتب السنة','شروح الحديث','التخريج والأطراف','العلل والسؤلات الحديثية','علوم الحديث'];
let cache;
const norm=s=>s.normalize('NFD').replace(/[\u0640\u064b-\u065f\u0670]/g,'').replace(/ى/g,'ي').toLowerCase();
async function mount(el){
 if(el.dataset.loading)return;
 el.dataset.loading=1;
 el.textContent='جارٍ تحميل الفهرس…';
 try{
 const all=await(cache??=fetch('assets/'+(location.pathname.endsWith('/quran.html')?'quran':location.pathname.endsWith('/hadith.html')?'hadith':'shamela')+'.json').then(r=>{if(!r.ok)throw Error();return r.json()}));
 const rows=el.dataset.mode?all.filter(([cat,id,t])=>cat===1&&(el.dataset.mode==='aqida'||norm(t).includes('التوحيد'))):all;
 el.innerHTML='<p>ابحث في العناوين والمؤلفين. تفتح الكتب في موقع الشاملة.</p><select aria-label="القسم"></select><input type="search" aria-label="عنوان الكتاب أو المؤلف" placeholder="عنوان الكتاب أو المؤلف"><output aria-live="polite"></output><div class="books"></div><button type="button">عرض المزيد</button><a target="_blank" rel="noopener" href="https://shamela.ws/search">البحث في نصوص الكتب على الشاملة ↗</a>';
 const [sel,q,out,list,more]=el.querySelectorAll('select,input,output,.books,button');
 sel.add(new Option('كل الأقسام',''));
 for(const id of new Set(rows.map(r=>r[0])))sel.add(new Option((id===1?'العقيدة':names[id-3]),id));
 let result,pos;
 function next(){
 for(const [cat,id,title,author] of result.slice(pos,pos+10)){
 const link=document.createElement('a');link.href='https://shamela.ws/book/'+id;link.target='_blank';link.rel='noopener';link.textContent=title;
 const sm=document.createElement('small');sm.textContent=[author,(cat===1?'العقيدة':names[cat-3])].filter(Boolean).join(' · ')+' ↗';link.append(sm);list.append(link)
 }
 pos+=10;more.hidden=pos>=result.length
 }
 function filter(){
 const words=norm(q.value.trim()).split(/\s+/);
 result=rows.filter(([cat,id,t,a])=>(!sel.value||+sel.value===cat)&&words.every(w=>norm(t+' '+a).includes(w)));
 out.textContent=result.length?result.length.toLocaleString('ar-EG')+' نتيجة':'لا توجد نتائج. جرّب اسمًا أقصر.';
 pos=0;list.replaceChildren();next()
 }
 more.onclick=next;q.oninput=sel.onchange=filter;filter()
 }catch{cache=null;delete el.dataset.loading;el.innerHTML='تعذّر تحميل الفهرس. <a href="https://shamela.ws/search">افتح الشاملة</a>'}
}
window.openShelf=mount;document.addEventListener('toggle',e=>{if(e.target.matches?.('details.shLib[open]'))mount(e.target.querySelector('section'))},true);
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-appshare]');if(!b)return;
 const title=document.querySelector('[property="og:title"]').content,text=document.querySelector('[property="og:description"]').content,url=document.querySelector('[property="og:url"]').content;
 try{if(navigator.share)return await navigator.share({title,text:title+' — '+text,url})}catch(err){if(err.name==='AbortError')return}
 const value=title+'\n'+text+'\n'+url;
 try{await navigator.clipboard.writeText(value);b.textContent='تم نسخ الوصف والرابط';setTimeout(()=>b.textContent='مشاركة التطبيق',2300)}catch{prompt('انسخ الوصف والرابط',value)}
});
})();
