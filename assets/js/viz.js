/* شجرة الرواية ومدارات الرواة ورحلة الحديث، منقولة من واحة الحديث بالرسم نفسه */
import {motion,ar as arNum} from './core.js';
export let NARRATORS=[];export const NARR_BY_ID={};let STUDENTS_OF={},TEACHERS_OF={},TOP_COMPANIONS=[];
const CATS=['companion','thiqa','saduq','maqbul','majhul','daif','matruk','unclassified'],BK=['bukhari','muslim','abudawud','tirmidhi','nasai','ibnmajah'];
export const state={view:'tree',mode:'all',book:'',grade:'',selected:null,pathFrom:null,pathTo:null,pathResult:null,treeSelected:null,treeCollapsed:{},treeExtra:{}};
export function setup(people,links){if(NARRATORS.length)return;NARRATORS=people.map(n=>({idx:n.i,id:n.id,name:n.name,gradeCat:CATS[n.g],tabaqa:n.t,occ:n.occ,teachers:n.up,students:n.down,books:BK.filter((b,i)=>n.by[i]).join(',')}));NARRATORS.forEach(n=>NARR_BY_ID[n.id]=n);STUDENTS_OF=links.down;TEACHERS_OF=links.up;TOP_COMPANIONS=NARRATORS.filter(n=>n.gradeCat==='companion'&&n.occ).sort((a,b)=>b.occ-a.occ)}
/* ألوان الرسوم من لوحة الطين المختارة، وتُقرأ مرة لكل لوحة */
let cvKey,cvMap={};const cv=n=>{const d=document.documentElement,k=d.dataset.theme+d.dataset.look;if(k!==cvKey){cvKey=k;cvMap={}}return cvMap[n]??=getComputedStyle(d).getPropertyValue('--'+n).trim()};
const isDark=()=>document.documentElement.dataset.look==='dark',fxOn=motion;
var GRADE_COLORS={companion:"#a97b0f",thiqa:"#178a50",saduq:"#7d5cd6",maqbul:"#1f7fb8",majhul:"#8e8e93",daif:"#d97a1f",matruk:"#d6455b",unclassified:"#6b7c8d"};
var GRADE_COLORS_DARK={companion:"#ffd60a",thiqa:"#30d158",saduq:"#bf5af2",maqbul:"#64d2ff",majhul:"#aeaeb2",daif:"#ff9f0a",matruk:"#ff6482",unclassified:"#8fa3b8"};
export var GRADE_LABELS={companion:"صحابي",thiqa:"ثقة فما فوقها",saduq:"صدوق ونحوه",maqbul:"مقبول",majhul:"مجهول أو مستور",daif:"ضعيف أو لين",matruk:"متروك أو متهم",unclassified:"غير مصنف"};
function gradeColor(c){return (isDark()?GRADE_COLORS_DARK:GRADE_COLORS)[c]||"#8fa3b8"}
export {gradeColor,mountTree,mountOrbits,treeNodeClick,computePath,vizViews,activeViz};
function canvasPalette(){
 return isDark()?{
  gold:"#ffd60a",goldGlow:"#f6cd73",
  ring:"rgba(174,174,178,0.16)",ringGold:"rgba(255,214,10,0.4)",
  layerText:"rgba(174,174,178,0.75)",layerTextGold:"rgba(255,233,176,0.95)",
  labelBg:"rgba(28,28,30,0.82)",labelText:"#ffffff",labelBorder:"rgba(255,255,255,0.18)",
  pillBg:"rgba(28,28,30,0.88)",pillBorder:"rgba(255,214,10,0.55)",pillText:"#ffd60a",
  path:"rgba(255,233,176,0.95)",pathSoft:"rgba(246,205,115,0.35)"
 }:{
  gold:"#a97b0f",goldGlow:"#e8c766",
  ring:"rgba(60,60,67,0.14)",ringGold:"rgba(169,123,15,0.45)",
  layerText:"rgba(92,92,99,0.85)",layerTextGold:"#8a6408",
  labelBg:"rgba(255,255,255,0.95)",labelText:"#1c1c1e",labelBorder:"rgba(60,60,67,0.16)",
  pillBg:"rgba(255,255,255,0.97)",pillBorder:"rgba(169,123,15,0.65)",pillText:"#6b4e05",
  path:"#a97b0f",pathSoft:"rgba(169,123,15,0.3)"
 };
}
var GOLDEN=Math.PI*(3-Math.sqrt(5));
var LAYER_LABELS=["","الصحابة","كبار التابعين","الطبقة ٣","الطبقة ٤","الطبقة ٥","الطبقة ٦","الطبقة ٧","الطبقة ٨","الطبقة ٩","الطبقة ١٠","الطبقة ١١","الطبقة ١٢","أصحاب الكتب"];
var COMPILERS=["البخاري","مسلم","أبو داود","الترمذي","النسائي","ابن ماجه"];
function shortName(name){var t=name.split(" ");
 if(t[0]==="أبو"||t[0]==="أم")return t.slice(0,3).join(" ");
 var bin=t.indexOf("بن"); if(bin>0&&bin+1<t.length)return t.slice(0,bin+2).join(" ");
 var bint=t.indexOf("بنت"); if(bint>0&&bint+1<t.length)return t.slice(0,bint+2).join(" ");
 return t.slice(0,3).join(" ");}
function hash01(n){var x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);}

var activeViz=[];
function registerViz(v){activeViz.push(v);ensureLoop();}
var loopRunning=false,lastFrame=0;
function ensureLoop(){ if(loopRunning)return; loopRunning=true;
 function tick(now){ requestAnimationFrame(tick);
  if(document.hidden)return;
  if(now-lastFrame<33&&!activeViz.some(function(v){return v.interacting;}))return;
  lastFrame=now;
  activeViz=activeViz.filter(function(v){return v.canvas.isConnected;});
  activeViz.forEach(function(v){ if(!v.visible())return;var a=v.view,key=[a.x,a.y,a.k,v.canvas.clientWidth,isDark(),document.documentElement.dataset.theme].join(":");if(!fxOn()&&v.staticKey===key)return;v.staticKey=fxOn()?null:key;v.draw(fxOn()?now/1000:0); });
 }
 requestAnimationFrame(tick);
}
var vizViews={};
function makeViz(canvas,height,key){
 var saved=key?vizViews[key]:null;
 var viz={canvas:canvas,view:saved?{x:saved.x,y:saved.y,k:saved.k}:{x:0,y:0,k:1},_key:key,_restored:!!saved,interacting:false,dpr:Math.min(1.5,window.devicePixelRatio||1),h:height,
  visible:function(){var r=canvas.getBoundingClientRect();return r.bottom>0&&r.top<window.innerHeight&&r.width>0;},
  resize:function(){var w=canvas.clientWidth||canvas.parentElement.clientWidth||600;
   canvas.width=Math.round(w*viz.dpr);canvas.height=Math.round(viz.h*viz.dpr);
   canvas.style.height=viz.h+"px";viz.w=w;},
  ctx:function(){var c=canvas.getContext("2d");c.setTransform(viz.dpr,0,0,viz.dpr,0,0);return c;}
 };
 viz.resize();
 /* تحريك وتقريب ولمس */
 var pointers={},pinchD=0,moved=0,downAt=0;
 canvas.addEventListener("pointerdown",function(e){canvas.setPointerCapture(e.pointerId);
  pointers[e.pointerId]={x:e.clientX,y:e.clientY};moved=0;downAt=Date.now();viz.interacting=true;});
 canvas.addEventListener("pointermove",function(e){var p=pointers[e.pointerId];if(!p)return;
  var dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
  var ids=Object.keys(pointers);
  if(ids.length===2){var a=pointers[ids[0]],b=pointers[ids[1]];
   var d=Math.hypot(a.x-b.x,a.y-b.y);
   if(pinchD>0){viz.view.k=Math.max(.09,Math.min(6,viz.view.k*d/pinchD));}
   pinchD=d;moved+=Math.abs(dx)+Math.abs(dy);return;}
  viz.view.x+=dx;viz.view.y+=dy;moved+=Math.abs(dx)+Math.abs(dy);});
 function endPointer(e){var wasClick=moved<7&&Date.now()-downAt<600&&Object.keys(pointers).length===1;
  delete pointers[e.pointerId];pinchD=0;viz.interacting=false;
  if(wasClick&&viz.onClick){var r=canvas.getBoundingClientRect();
   viz.onClick(e.clientX-r.left,e.clientY-r.top);}}
 canvas.addEventListener("pointerup",endPointer);
 canvas.addEventListener("pointercancel",function(e){delete pointers[e.pointerId];pinchD=0;viz.interacting=false;});
 canvas.addEventListener("wheel",function(e){e.preventDefault();
  var f=e.deltaY<0?1.12:0.89;viz.view.k=Math.max(.09,Math.min(6,viz.view.k*f));},{passive:false});
 return viz;
}
function vizBackground(ctx,w,h,t,fx){
 var dark=isDark();
 var g=ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,Math.max(w,h)*.75);
 if(dark){g.addColorStop(0,"#121a3d");g.addColorStop(.55,"#0a1028");g.addColorStop(1,"#05081a");}
 else{g.addColorStop(0,cv("panel"));g.addColorStop(.55,cv("project1"));g.addColorStop(1,cv("card1"));}
 ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 (dark?[[.22,.24,.42,"rgba(96,120,255,0.13)"],[.82,.78,.38,"rgba(246,205,115,0.10)"],[.65,.15,.3,"rgba(127,224,180,0.08)"]]
      :[[.22,.24,.42,"rgba(27,122,77,0.07)"],[.82,.78,.38,"rgba(232,199,102,0.12)"],[.65,.15,.3,"rgba(100,180,255,0.07)"]]
 ).forEach(function(nb){
  var rg=ctx.createRadialGradient(w*nb[0],h*nb[1],0,w*nb[0],h*nb[1],w*nb[2]);
  rg.addColorStop(0,nb[3]);rg.addColorStop(1,"rgba(0,0,0,0)");
  ctx.fillStyle=rg;ctx.fillRect(0,0,w,h);});
 var stars=dark?130:70;
 for(var i=0;i<stars;i++){var x=hash01(i*3+1)*w,y=hash01(i*7+2)*h;
  var tw=fx?.35+.65*Math.abs(Math.sin(t*.8+i)):.7;
  ctx.globalAlpha=(dark?.5:.22)*tw;ctx.fillStyle=dark?"#ffeec2":cv("tint");
  ctx.beginPath();ctx.arc(x,y,hash01(i)*1.4+.4,0,6.283);ctx.fill();}
 ctx.globalAlpha=1;
}

/* ---- مدارات الرواة ---- */
var orbitPlaced=null;
function buildOrbits(){
 if(orbitPlaced)return orbitPlaced;
 var byLayer={};
 NARRATORS.forEach(function(n){ if(!n.occ)return;
  var layer=n.gradeCat==="companion"?1:Math.min(13,Math.max(2,n.tabaqa||13));
  (byLayer[layer]=byLayer[layer]||[]).push(n);});
 orbitPlaced=[];
 Object.keys(byLayer).forEach(function(layer){
  var arr=byLayer[layer].sort(function(a,b){return b.occ-a.occ;});
  var radius=52+Number(layer)*54;
  arr.forEach(function(n,i){
   var jitter=((n.id*2654435761)%1000)/1000-.5;
   var angle=i*GOLDEN+Number(layer)*.7, rr=radius+jitter*32;
   orbitPlaced.push({n:n,layer:Number(layer),angle:angle,radius:rr,
    r:Math.max(1.7,Math.min(11.5,1.5+Math.sqrt(n.occ)*.62)),short:shortName(n.name)});
  });
 });
 return orbitPlaced;
}
function mapLabels(viz,ctx,points,origin,P){
 var w=viz.w,h=viz.h,boxes=[{x:origin.x,y:origin.y,r:29}],hits=viz.labels=[];
 ctx.save();ctx.textAlign="center";ctx.textBaseline="middle";ctx.font="600 12px system-ui";
 points.sort(function(a,b){return b.rank-a.rank;});
 for(var p of points){
  if(hits.length>=Math.min(22,Math.max(3,Math.floor(w/65))))break;
  if(p.x<0||p.x>w||p.y<0||p.y>h)continue;
  var r=Math.min(79,ctx.measureText(p.name).width/2+10);
  for(var off of [-32,32,-66,66,-100,100]){
   var x=Math.max(r+5,Math.min(w-r-5,p.x+(p.x-origin.x)*.65)),y=p.y+off;
   if(y<16||y>h-16||boxes.some(b=>Math.abs(b.x-x)<b.r+r+5&&Math.abs(b.y-y)<31))continue;
   boxes.push({x,y,r});hits.push({x,y,r,p});break;
  }
 }
 for(var b of hits){
  ctx.strokeStyle=P.gold;ctx.globalAlpha=.72;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(b.p.x,b.p.y);ctx.lineTo(b.x,b.y);ctx.stroke();
  ctx.globalAlpha=1;ctx.fillStyle=P.gold;ctx.beginPath();ctx.arc(b.p.x,b.p.y,3,0,Math.PI*2);ctx.fill();
 }
 for(var b of hits){
  ctx.fillStyle=b.p.focus?P.gold:P.pillBg;ctx.strokeStyle=P.pillBorder;
  ctx.beginPath();ctx.roundRect(b.x-b.r,b.y-13,b.r*2,26,13);ctx.fill();ctx.stroke();
  ctx.fillStyle=b.p.focus?(isDark()?"#111":"#fff"):P.labelText;ctx.fillText(b.p.name,b.x,b.y,2*b.r-12);
 }
 ctx.restore();
}
function labelHit(viz,x,y){return (viz.labels||[]).find(b=>Math.abs(b.x-x)<=b.r&&Math.abs(b.y-y)<=15);}
function mountOrbits(canvas,opts){
 var viz=makeViz(canvas,opts.tall?560:380,opts.tall?"orbits-tall":"orbits-home");
 var placed=buildOrbits();
 if(!viz._restored){var fit=Math.min(viz.w,viz.h)/2/860; viz.view.k=fit;}
 viz.onClick=function(mx,my){
  var hit=labelHit(viz,mx,my);if(hit&&opts.onSelect)return opts.onSelect(hit.p.id);
  var cx=viz.w/2+viz.view.x,cy=viz.h/2+viz.view.y,k=viz.view.k,t=viz.lastT||0;
  var best=null,bestD=18;
  placed.forEach(function(p){ if(!orbitVisible(p,opts)||orbitDimmed(p,opts))return;
   var a=p.angle+(fxOn()?t*orbitSpeed(p.layer):0);
   var x=cx+Math.cos(a)*p.radius*k,y=cy+Math.sin(a)*p.radius*k;
   var d=Math.hypot(x-mx,y-my);
   if(d<bestD){bestD=d;best=p;}
  });
  if(opts.onSelect)opts.onSelect(best?best.n.id:null);
 };
 viz.draw=function(t){ viz.lastT=t; if(viz._key)vizViews[viz._key]={x:viz.view.x,y:viz.view.y,k:viz.view.k};
  var ctx=viz.ctx(),w=viz.w,h=viz.h,P=canvasPalette();
  if(canvas.clientWidth&&Math.abs(canvas.clientWidth-w)>2)viz.resize();
  vizBackground(ctx,w,h,t,fxOn());
  var cx=w/2+viz.view.x,cy=h/2+viz.view.y,k=viz.view.k;
  ctx.save();ctx.translate(cx,cy);ctx.scale(k,k);
  /* حلقات الطبقات */
  for(var layer=1;layer<=13;layer++){var rr=52+layer*54;
   ctx.beginPath();ctx.arc(0,0,rr,0,6.283);
   ctx.strokeStyle=layer===1?P.ringGold:P.ring;
   ctx.lineWidth=1/k;ctx.stroke();
   if(k>1.1){ctx.fillStyle=P.layerText;ctx.font=12/k+"px system-ui";ctx.textAlign="center";ctx.fillText(LAYER_LABELS[layer],0,-rr-4/k);}

  }
  /* خط التحديد إلى المركز */
  var sel=opts.selectedId?NARR_BY_ID[opts.selectedId]:null;
  /* العقد مجمّعة بلون الدرجة */
  var byColor={};
  placed.forEach(function(p){
   if(!orbitVisible(p,opts))return;
   var a=p.angle+(fxOn()?t*orbitSpeed(p.layer):0);
   p._x=Math.cos(a)*p.radius;p._y=Math.sin(a)*p.radius;
   var dim=orbitDimmed(p,opts);
   var key=gradeColor(p.n.gradeCat)+(dim?"|d":"");
   (byColor[key]=byColor[key]||[]).push(p);
  });
  Object.keys(byColor).forEach(function(key){
   var parts=key.split("|");ctx.fillStyle=parts[0];ctx.globalAlpha=parts[1]?.12:.52;
   ctx.beginPath();
   byColor[key].forEach(function(p){ctx.moveTo(p._x+p.r,p._y);ctx.arc(p._x,p._y,p.r,0,6.283);});
   ctx.fill();
  });
  ctx.globalAlpha=1;
  var labels=[];
  placed.forEach(function(p){
   if(!orbitVisible(p,opts)||orbitDimmed(p,opts))return;
   var focus=p.n.id===opts.selectedId;
   if(!focus&&p.n.occ<(k>.75?90:500))return;
   var x=p._x,y=p._y,r=Math.max(p.r,3.4/k),color=gradeColor(p.n.gradeCat);
   var halo=ctx.createRadialGradient(x,y,0,x,y,r*3);
   halo.addColorStop(0,color);halo.addColorStop(1,"transparent");
   ctx.fillStyle=halo;ctx.beginPath();ctx.arc(x,y,r*3,0,Math.PI*2);ctx.fill();
   var orb=ctx.createRadialGradient(x-r*.35,y-r*.4,0,x,y,r);
   orb.addColorStop(0,"#fff");orb.addColorStop(.5,color);orb.addColorStop(1,"#173344");
   ctx.fillStyle=orb;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
   labels.push({id:p.n.id,x:cx+x*k,y:cy+y*k,name:p.short,rank:focus?1e9:p.n.occ,focus});
  });

  /* طريق بين راويين */
  if(opts.pathIds&&opts.pathIds.length>1){
   ctx.strokeStyle=P.path;ctx.lineWidth=2.4/k;ctx.beginPath();
   var started=false;
   opts.pathIds.forEach(function(id){var p=placed.find(function(x){return x.n.id===id;});
    if(!p||p._x===undefined)return;
    if(!started){ctx.moveTo(p._x,p._y);started=true;}else ctx.lineTo(p._x,p._y);});
   ctx.stroke();
  }
  if(sel){var sp=placed.find(function(x){return x.n.id===sel.id;});
   if(sp&&sp._x!==undefined){
    ctx.strokeStyle=P.pathSoft;ctx.lineWidth=1.8/k;
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(sp._x,sp._y);ctx.stroke();
    ctx.strokeStyle=P.gold;ctx.lineWidth=2/k;
    ctx.beginPath();ctx.arc(sp._x,sp._y,sp.r+6/k,0,6.283);ctx.stroke();


   }}
  /* أصحاب الكتب الستة على الحافة */
  COMPILERS.forEach(function(name,i){
   var a=i/6*6.283-Math.PI/2+(fxOn()?t*.01:0),rr=52+13.7*54;
   var x=Math.cos(a)*rr,y=Math.sin(a)*rr;
   var rg=ctx.createRadialGradient(x,y,0,x,y,26);
   rg.addColorStop(0,"rgba(255,233,176,.95)");rg.addColorStop(.45,"rgba(246,205,115,.55)");rg.addColorStop(1,"rgba(246,205,115,0)");
   ctx.fillStyle=rg;ctx.beginPath();ctx.arc(x,y,26,0,6.283);ctx.fill();
   ctx.fillStyle="#231a05";ctx.font="700 13px 'Geeza Pro','SF Arabic',serif";ctx.textAlign="center";ctx.textBaseline="middle";
   if(k>.62)ctx.fillText(name,x,y);ctx.textBaseline="alphabetic";
  });
  /* المركز الذهبي */
  var pulse=fxOn()?1+Math.sin(t*1.6)*.06:1;
  var cg=ctx.createRadialGradient(0,0,0,0,0,58*pulse);
  cg.addColorStop(0,"#fff7dd");cg.addColorStop(.45,"#f6cd73");cg.addColorStop(1,"rgba(246,205,115,0)");
  ctx.fillStyle=cg;ctx.beginPath();ctx.arc(0,0,58*pulse,0,6.283);ctx.fill();
  ctx.fillStyle="#231a05";ctx.font="700 21px 'Geeza Pro','SF Arabic',serif";ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillText("النبي ﷺ",0,0);ctx.textBaseline="alphabetic";
  ctx.restore();
  mapLabels(viz,ctx,labels,{x:cx,y:cy},P);
 };
 registerViz(viz);
 return viz;
}
function orbitSpeed(layer){return .02/Math.sqrt(layer)*(layer%2?1:-1);}
function orbitVisible(p,opts){
 if(opts.mode==="top"&&p.n.occ<120)return false;
 return true;
}
function orbitDimmed(p,opts){
 if(opts.bookFilter&&p.n.books.split(",").indexOf(opts.bookFilter)<0)return true;
 if(opts.gradeFilter&&p.n.gradeCat!==opts.gradeFilter)return true;
 if(opts.pathIds&&opts.pathIds.length&&opts.pathIds.indexOf(p.n.id)<0)return true;
 return false;
}

/* ---- شجرة الرواية ---- */
function buildTreeRoots(){
 var BREADTH=[4,3,2,2,2,2,2],MIN_CNT=[5,4,3,2,2,1,1];
 function filteredStudents(n,depth,ancestors){
  return (STUDENTS_OF[n.idx]||[]).filter(function(pair){
   var s=NARRATORS[pair[0]],c=pair[1];
   if(!s||ancestors[s.idx]||c<(MIN_CNT[depth]||1))return false;
   if(s.gradeCat==="companion")return false;
   if(s.tabaqa!=null&&n.tabaqa!=null&&n.gradeCat!=="companion"&&s.tabaqa<=n.tabaqa)return false;
   if(s.tabaqa!=null&&n.gradeCat==="companion"&&s.tabaqa<2)return false;
   return true;
  });
 }
 function build(n,depth,cnt,ancestors,key){
  var filtered=filteredStudents(n,depth,ancestors);
  var shown=depth>=3?[]:filtered.slice(0,BREADTH[depth]||2);
  var node={n:n,cnt:cnt,key:key,studentsTotal:filtered.length,
   hasMore:filtered.length>shown.length,children:[]};
  var extra=state.treeExtra[key];
  if(extra&&extra.length){
   node.children=extra.map(function(pair,i){
    var s=NARRATORS[pair[0]];
    var na=Object.assign({},ancestors);na[n.idx]=1;
    return build(s,depth+1,pair[1],na,key+"/"+s.id+"-"+i);
   });
   node.hasMore=node.studentsTotal>node.children.length;
   return node;
  }
  var na2=Object.assign({},ancestors);na2[n.idx]=1;
  node.children=shown.map(function(pair,i){
   return build(NARRATORS[pair[0]],depth+1,pair[1],na2,key+"/"+NARRATORS[pair[0]].id+"-"+i);
  });
  return node;
 }
 return TOP_COMPANIONS.slice(0,9).map(function(n,i){return build(n,0,n.occ,{},n.id+"-"+i);});
}
var DEPTH_R=[345,500,635,755,860,950,1025,1090];
function layoutTree(roots){
 var placed=[];
 function weight(node){ if(state.treeCollapsed[node.key]||!node.children.length)return 1;
  return node.children.reduce(function(a,c){return a+weight(c);},0); }
 var total=roots.reduce(function(a,r){return a+weight(r);},0)||1;
 var cursor=Math.PI*.97,span=Math.PI*.94;
 function place(node,depth,a0,a1,parent){
  var angle=(a0+a1)/2,r=[345,545,730,910][depth]||910+(depth-3)*155;
  if(depth)r+= (hash01(node.n.id+depth)-.5)*Math.min(160,depth*65);
  var p={node:node,depth:depth,x:Math.cos(angle)*r,y:-Math.sin(angle)*r*1.14-120,
   angle:angle,parent:parent,terminal:!!state.treeCollapsed[node.key]||!node.children.length,
   short:shortName(node.n.name)};
  placed.push(p);
  if(p.terminal)return;
  var weights=node.children.map(weight),sum=weights.reduce(function(a,b){return a+b;},0)||1,c0=a0;
  node.children.forEach(function(child,i){
   var w=weights[i]/sum*(a1-a0);
   place(child,depth+1,c0,c0+w,p);c0+=w;
  });
 }
 roots.forEach(function(root){
  var w=weight(root)/total*span;
  place(root,0,cursor-w,cursor,null);cursor-=w;
 });
 return placed;
}
function mountTree(canvas,opts){
 var viz=makeViz(canvas,opts.tall?Math.round(Math.max(430,Math.min(580,(canvas.clientWidth||600)*1.3))):400,opts.tall?"tree-tall":"tree-home");
 var roots=buildTreeRoots();
 if(!viz._restored){viz.view.k=Math.min(viz.w/2110,viz.h/1790);viz.view.y=414*viz.view.k;}
 viz.onClick=function(mx,my){
  var hit=labelHit(viz,mx,my);if(hit&&opts.onNode)return opts.onNode(hit.p.node);
  var cx=viz.w/2+viz.view.x,cy=viz.h/2+viz.view.y,k=viz.view.k;
  var placed=viz._placed||[],best=null,bestD=18;
  placed.forEach(function(p){
   var x=cx+p.x*k,y=cy+p.y*k,d=Math.hypot(x-mx,y-my);
   if(d<bestD){bestD=d;best=p;}
  });
  if(best&&opts.onNode)opts.onNode(best.node);
 };
 viz.draw=function(t){
  if(viz._key)vizViews[viz._key]={x:viz.view.x,y:viz.view.y,k:viz.view.k};
  var ctx=viz.ctx(),w=viz.w,h=viz.h,P=canvasPalette(),dark=isDark();
  if(canvas.clientWidth&&Math.abs(canvas.clientWidth-w)>2)viz.resize();
  /* سماء الشجرة: فاتحة خضراء نهارًا، ليلية في المظهر الداكن */
  var g=ctx.createLinearGradient(0,0,0,h);
  if(dark){g.addColorStop(0,"#071426");g.addColorStop(.62,"#0a2018");g.addColorStop(1,"#12301c");}
  else{g.addColorStop(0,cv("panel"));g.addColorStop(.62,cv("project1"));g.addColorStop(1,cv("card1"));}
  ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  for(var i=0;i<(dark?90:36);i++){ctx.globalAlpha=dark?.35+.4*Math.abs(Math.sin(t*.7+i)):.1+.14*Math.abs(Math.sin(t*.7+i));
   ctx.fillStyle=dark?"#ffeec2":"#ffffff";ctx.beginPath();
   ctx.arc(hash01(i*3)*w,hash01(i*11)*h*.6,hash01(i)*1.3+.4,0,6.283);ctx.fill();}
  ctx.globalAlpha=1;
  var cx=w/2+viz.view.x,cy=h/2+viz.view.y,k=viz.view.k;
  ctx.save();ctx.translate(cx,cy);ctx.scale(k,k);
  var placed=viz._placed||layoutTree(roots);viz._placed=placed;
  /* الأرض والجذور */
  ctx.fillStyle=dark?"rgba(24,64,38,.9)":cv("accentsoft");
  ctx.beginPath();ctx.ellipse(0,330,1150,190,0,0,6.283);ctx.fill();
  ctx.strokeStyle="rgba(120,84,50,.75)";ctx.lineCap="round";
  for(var ri=-4;ri<=4;ri++){ctx.lineWidth=7-Math.abs(ri);
   ctx.beginPath();ctx.moveTo(0,300);
   ctx.quadraticCurveTo(ri*90,380,ri*190,440-Math.abs(ri)*18);ctx.stroke();}
  /* الجذع */
  var tg=ctx.createLinearGradient(-60,0,60,0);
  tg.addColorStop(0,"#5a3d22");tg.addColorStop(.5,"#8a6136");tg.addColorStop(1,"#4a3018");
  ctx.fillStyle=tg;ctx.beginPath();
  ctx.moveTo(-58,320);ctx.quadraticCurveTo(-34,60,-16,-190);
  ctx.lineTo(16,-190);ctx.quadraticCurveTo(34,60,58,320);ctx.closePath();ctx.fill();
  /* الفروع */
  placed.forEach(function(p){
   var from=p.parent?{x:p.parent.x,y:p.parent.y}:{x:0,y:-190};
   var sway=fxOn()?Math.sin(t*.9+p.node.n.id)*3:0;
   ctx.strokeStyle=p.depth>=3?"#4a6b35":p.depth===0?"#6b4722":"#7d5427";
   var DEPTH_W=[18,11,6,3,7,5.5,4.2,3.4];
   ctx.lineWidth=(DEPTH_W[Math.min(p.depth,7)])*Math.min(1.5,.55+Math.log1p(p.node.cnt)/5);
   ctx.beginPath();ctx.moveTo(from.x,from.y);
   ctx.bezierCurveTo(from.x+sway,from.y+(p.y-from.y)*.55,p.x+(from.x-p.x)*.32,p.y,p.x+sway,p.y);
   ctx.stroke();
   p._sx=p.x+sway;
   if(k>1.2&&p.depth<=1&&p.node.cnt>=90){
    ctx.fillStyle=dark?"rgba(255,238,194,.9)":"#6b4e05";ctx.font="700 "+(13/k)+"px -apple-system,'SF Arabic',system-ui,sans-serif";
    ctx.textAlign="center";
    ctx.fillText(arNum(p.node.cnt),(from.x+p.x)/2+sway,(from.y+p.y)/2-14);
   }
  });
  /* الأوراق وقلوب العقد */
  placed.forEach(function(p){
   var color=gradeColor(p.node.n.gradeCat);
   var leafCount=p.terminal?3:1;
   var leafLen=p.terminal?34:21;
   for(var li=0;li<leafCount;li++){
    var a=-Math.PI/2+(hash01(p.node.n.id*3+li*7)-.5)*2.5+(fxOn()?Math.sin(t*1.1+p.node.n.id+li)*.05:0);
    var lx=p._sx+Math.cos(a)*leafLen*.35,ly=p.y+Math.sin(a)*leafLen*.35;
    var len=leafLen*(.75+hash01(p.node.n.id+li)*.55);
    ctx.save();ctx.translate(lx,ly);ctx.rotate(a);
    var lg=ctx.createLinearGradient(0,0,len,0);
    lg.addColorStop(0,color);lg.addColorStop(1,"#2f7d4f");
    ctx.globalAlpha=.82;ctx.fillStyle=lg;ctx.beginPath();
    ctx.moveTo(0,0);ctx.quadraticCurveTo(len*.45,-len*.24,len,0);
    ctx.quadraticCurveTo(len*.45,len*.24,0,0);ctx.fill();
    ctx.globalAlpha=1;ctx.restore();
   }
   var r=Math.max(7,Math.min(30,6+Math.sqrt(p.node.n.occ)*.92));
   var core=ctx.createRadialGradient(p._sx-r*.35,p.y-r*.35,0,p._sx,p.y,r);
   core.addColorStop(0,"#fff7dd");core.addColorStop(.45,color);core.addColorStop(1,color);
   ctx.beginPath();ctx.arc(p._sx,p.y,r,0,6.283);ctx.fillStyle=core;ctx.fill();
   if(p.node.hasMore&&p.terminal){
    ctx.beginPath();ctx.arc(p._sx+r+9,p.y-r-9,14,0,6.283);
    ctx.fillStyle=P.pillBg;ctx.strokeStyle=P.pillBorder;ctx.lineWidth=2.4;
    ctx.fill();ctx.stroke();
    ctx.fillStyle=P.pillText;ctx.font="700 21px -apple-system,'SF Arabic',system-ui,sans-serif";ctx.textAlign="center";
    ctx.fillText("+",p._sx+r+9,p.y-r-1);
   }
   if(opts.selectedKey===p.node.key){
    ctx.strokeStyle=P.gold;ctx.lineWidth=2.4/k;
    ctx.beginPath();ctx.arc(p._sx,p.y,r+10,0,6.283);ctx.stroke();
   }
  });
  /* ثمار الكتب الستة الذهبية */
  COMPILERS.forEach(function(name,i){
   var a=Math.PI*(.17+i*.132),rr=925;
   var x=Math.cos(a)*rr,y=-Math.sin(a)*rr*1.14-120+(fxOn()?Math.sin(t*1.3+i*1.4)*7:0);
   var rg=ctx.createRadialGradient(x,y,0,x,y,44);
   rg.addColorStop(0,"rgba(255,240,200,.98)");rg.addColorStop(.5,"rgba(246,205,115,.75)");rg.addColorStop(1,"rgba(246,205,115,0)");
   ctx.fillStyle=rg;ctx.beginPath();ctx.arc(x,y,44,0,6.283);ctx.fill();
   ctx.fillStyle="#231a05";ctx.font="700 17px 'Geeza Pro','SF Arabic',serif";ctx.textAlign="center";ctx.textBaseline="middle";
   if(k>.55)ctx.fillText(name,x,y);ctx.textBaseline="alphabetic";
  });
  /* الأصل */
  var pulse=fxOn()?1+Math.sin(t*1.6)*.05:1;
  var cg=ctx.createRadialGradient(0,-215,0,0,-215,86*pulse);
  cg.addColorStop(0,"#fff7dd");cg.addColorStop(.45,"rgba(246,205,115,.92)");cg.addColorStop(1,"rgba(246,205,115,0)");
  ctx.fillStyle=cg;ctx.beginPath();ctx.arc(0,-215,86*pulse,0,6.283);ctx.fill();
  ctx.fillStyle="#231a05";ctx.font="700 27px 'Geeza Pro','SF Arabic',serif";ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillText("النبي ﷺ",0,-215);ctx.textBaseline="alphabetic";
  /* يراعات */
  if(fxOn())for(var fi=0;fi<26;fi++){
   var fx2=Math.sin(t*.32+fi*2.4)*880,fy=-160+Math.cos(t*.26+fi*1.9)*330;
   ctx.globalAlpha=.35+.55*Math.abs(Math.sin(t*1.4+fi));
   ctx.fillStyle=dark?"#ffe9a8":"#e8c766";ctx.beginPath();ctx.arc(fx2,fy,3.2,0,6.283);ctx.fill();}
  ctx.globalAlpha=1;
  ctx.restore();
  var labels=[];
  placed.forEach(function(p){
   var focus=opts.selectedKey===p.node.key;
   if(!focus&&p.depth>Math.floor(k*2))return;
   labels.push({node:p.node,x:cx+p._sx*k,y:cy+p.y*k,name:p.short,focus,rank:focus?1e9:p.node.cnt/(1+p.depth)});
  });
  mapLabels(viz,ctx,labels,{x:cx,y:cy-215*k},P);

 };
 registerViz(viz);
 return viz;
}

function treeNodeClick(node){
 var key=node.key;
 var hint;
 if(state.treeCollapsed[key]){
  delete state.treeCollapsed[key];
  hint=node.children.length?"المسه مرة أخرى لطيّ فرعه.":"نهاية هذا الفرع في الروابط المعروضة.";
 }else if(node.children.length){
  state.treeCollapsed[key]=1;
  hint="الفرع مطوي — المسه مرة أخرى لفتحه.";
 }else if(node.hasMore||(STUDENTS_OF[node.n.idx]||[]).length){
  /* إنبات فرع: أقوى التلاميذ من الروابط المضمّنة */
  var ancestors={};
  key.split("/").forEach(function(seg){var id=Number(seg.split("-")[0]);var an=NARR_BY_ID[id];if(an)ancestors[an.idx]=1;});
  var children=(STUDENTS_OF[node.n.idx]||[]).filter(function(pair){
   var s=NARRATORS[pair[0]];
   return pair[1]>=2&&s.gradeCat!=="companion"&&!ancestors[s.idx]&&
    (s.tabaqa===null||node.n.tabaqa===null||node.n.gradeCat==="companion"||s.tabaqa>node.n.tabaqa);
  }).slice(0,6);
  if(children.length){state.treeExtra[key]=children;hint="المسه مرة أخرى لطيّ فرعه.";}
  else hint="نهاية هذا الفرع في الروابط المعروضة.";
 }else hint="نهاية هذا الفرع في الروابط المعروضة.";
 state.treeSelected={n:node.n,cnt:node.cnt,studentsTotal:node.studentsTotal,key:key,hint:hint};
}
function computePath(){
 if(!state.pathFrom||!state.pathTo){state.pathResult=null;return;}
 var from=state.pathFrom.idx,to=state.pathTo.idx;
 var prev={};prev[from]=-1;var queue=[from];
 while(queue.length){
  var cur=queue.shift();
  if(cur===to)break;
  var nexts=[];
  (STUDENTS_OF[cur]||[]).forEach(function(p){nexts.push(p[0]);});
  (TEACHERS_OF[cur]||[]).forEach(function(p){nexts.push(p[0]);});
  for(var i=0;i<nexts.length;i++){
   if(prev[nexts[i]]===undefined){prev[nexts[i]]=cur;queue.push(nexts[i]);}
  }
 }
 if(prev[to]===undefined){state.pathResult={found:false,path:[]};return;}
 var path=[],c=to;
 while(c!==-1){path.unshift(NARRATORS[c]);c=prev[c];}
 state.pathResult={found:true,path:path};
}
