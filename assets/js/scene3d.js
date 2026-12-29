/* مشاهد ثلاثية الأبعاد (three.js)، تُحمّل عند الحاجة وتتوقف خارج الشاشة */
import * as T from '../vendor/three.min.js';
const GOLD=0xd9b36a;
function stage(host,fov,z){
 const r=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(fov,1,.1,200);cam.position.z=z;host.append(r.domElement);
 const size=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;r.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();s.resize?.(w,h)};
 const s={r,scene,cam,on:true};const ro=new ResizeObserver(size);ro.observe(host);
 const io=new IntersectionObserver(e=>{s.on=e[0].isIntersecting});io.observe(host);let raf,t=0,was=performance.now();
 s.start=f=>{size();const loop=()=>{if(!host.isConnected)return s.end();raf=requestAnimationFrame(loop);const now=performance.now(),d=Math.min((now-was)/1000,.05);was=now;if(!s.on||document.hidden)return;t+=d;f(t,d);r.render(scene,cam)};loop()};
 s.end=()=>{cancelAnimationFrame(raf);ro.disconnect();io.disconnect();scene.traverse(o=>{o.geometry?.dispose();[o.material].flat().forEach(m=>{m?.map?.dispose();m?.dispose?.()})});scene.environment?.dispose();r.dispose();r.forceContextLoss?.()};
 r.domElement.addEventListener('webglcontextlost',e=>e.preventDefault());return s}
/* إضاءة استوديو ناعمة تنعكس على المعدن */
function studio(r){const s=new T.Scene();s.background=new T.Color(0xcdb98f);const box=(c,i,x,y,z,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 box(0xfff2d8,9,0,6,3,7,3);box(0xffffff,5,-6,1,3,2,6);box(0x9fe8d6,4,6,-1,2,2,6);box(0xffe0a0,3,0,-5,4,8,2);const g=new T.PMREMGenerator(r),t=g.fromScene(s,.03).texture;g.dispose();return t}
const starPts=(R,n=8,k=.765)=>Array.from({length:n*2},(_,i)=>{const a=i*Math.PI/n+Math.PI/n/2*0,q=i%2?R*k:R;return new T.Vector2(Math.cos(a)*q,Math.sin(a)*q)});
function starFrame(R,w,d){const s=new T.Shape(starPts(R));s.holes.push(new T.Path(starPts(R-w).reverse()));const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:.035,bevelSize:.03,bevelSegments:3});g.center();return g}
/* صفحة منحنية من عند الكعب */
function leaf(w,h,side,lift){const g=new T.PlaneGeometry(w,h,24,1);g.translate(w/2,0,0);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)/w;p.setZ(i,Math.sin(x*Math.PI*.9)*lift+x*.06);p.setX(i,side*p.getX(i)*(1-.05*x))}g.computeVertexNormals();return g}
function lines(){const c=document.createElement('canvas');c.width=256;c.height=360;const x=c.getContext('2d');x.fillStyle='#fffaf0';x.fillRect(0,0,256,360);x.strokeStyle='#c9a55a';x.lineWidth=3;x.strokeRect(16,16,224,328);x.lineWidth=1;x.strokeRect(22,22,212,316);x.fillStyle='#0b6e5d33';x.fillRect(60,34,136,22);x.fillStyle='#3b4a4633';for(let i=0;i<11;i++)x.fillRect(38+(i%3)*4,76+i*22,180-(i%4)*9,5);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}

export function hero(host){
 const s=stage(host,32,9.4),{scene,cam}=s;scene.environment=studio(s.r);
 const key=new T.DirectionalLight(0xfff0d0,1.6);key.position.set(3,5,6);scene.add(key);
 const gold=new T.MeshStandardMaterial({color:0xe3b85f,metalness:.92,roughness:.3}),jade=new T.MeshPhysicalMaterial({color:0x0b6e5d,metalness:.25,roughness:.28,clearcoat:1,clearcoatRoughness:.2});
 const all=new T.Group();scene.add(all);
 const a=new T.Mesh(starFrame(2.12,.16,.16),gold),b=new T.Mesh(starFrame(1.74,.07,.1),jade),c=new T.Mesh(new T.TorusGeometry(2.36,.026,12,120),gold);a.rotation.z=b.rotation.z=Math.PI/8;all.add(a,b,c);
 const beads=new T.InstancedMesh(new T.SphereGeometry(.052,14,14),gold,24),m=new T.Matrix4();for(let i=0;i<24;i++){const q=i*Math.PI/12;m.setPosition(Math.cos(q)*2.36,Math.sin(q)*2.36,0);beads.setMatrixAt(i,m)}all.add(beads);
 const book=new T.Group(),tex=lines(),paper=new T.MeshStandardMaterial({map:tex,side:T.DoubleSide,roughness:.85}),cover=new T.MeshPhysicalMaterial({color:0x07493e,roughness:.4,clearcoat:.6,side:T.DoubleSide});
 for(const d of[1,-1]){const p=new T.Mesh(leaf(1.08,1.5,d,.17),paper);const q=new T.Mesh(leaf(1.15,1.6,d,.13),cover);q.position.z=-.07;const e=new T.Mesh(leaf(1.08,1.5,d,.14),paper);e.position.z=-.035;book.add(p,q,e)}
 const turn=new T.Group(),tp=new T.Mesh(leaf(1.05,1.48,1,.13),paper);turn.add(tp);turn.position.z=.03;book.add(turn);book.rotation.x=-.5;book.position.y=-.04;book.scale.setScalar(.98);all.add(book);
 const N=90,pos=new Float32Array(N*3);for(let i=0;i<N;i++){const r=2.500+Math.random()*2,q=Math.random()*6.283;pos.set([Math.cos(q)*r,(Math.random()-.5)*5,Math.sin(q)*r*.8],i*3)}
 const dust=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(pos,3)),new T.PointsMaterial({color:GOLD,size:.035,transparent:true,opacity:.75,depthWrite:false}));scene.add(dust);
 let mx=0,my=0;const move=e=>{const b=host.getBoundingClientRect();mx=T.MathUtils.clamp((e.clientX-b.left-b.width/2)/innerWidth*2,-1,1);my=T.MathUtils.clamp((e.clientY-b.top-b.height/2)/innerHeight*2,-1,1)};addEventListener('pointermove',move,{passive:true});const end=s.end;s.end=()=>{removeEventListener('pointermove',move);end()};
 const ease=x=>1-Math.pow(1-x,4);
 s.start((t,d)=>{const k=ease(Math.min(1,t/1.8)),sy=Math.min(1,scrollY/500);all.scale.setScalar(.55+.45*k);
  a.rotation.y=Math.sin(t*.45)*.34+(1-k)*3.1;b.rotation.y=-Math.sin(t*.45+.6)*.42-(1-k)*3.1;c.rotation.z=beads.rotation.z=t*.07;
  book.position.y=-.04+Math.sin(t*1.1)*.05;book.rotation.y=Math.sin(t*.5)*.12;const f=(t%7)/2.4;turn.visible=f<1;const e=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;turn.rotation.y=-Math.PI*Math.min(1,e)*-1;
  dust.rotation.y=t*.05;all.rotation.y+=((mx*.45)-all.rotation.y)*Math.min(1,d*4);all.rotation.x+=((my*.3+sy*.7)-all.rotation.x)*Math.min(1,d*4);cam.position.z=9.4+sy*1.5});
 return s}
