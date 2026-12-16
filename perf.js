/* MEGASTRUCTURE · perf.js — otimizações seguras
   1) Spatial hashing da colisão (gnd/blk/hit) — resultado idêntico ao original, com verificação contínua
   2) AI LOD + Animation LOD dos civis (longe = atualiza menos, com dt acumulado)
   3) Streaming preditivo (gera, em tempo ocioso, o próximo chunk na direção em que você anda)
   4) Orçamento de memória (até 4 GB conforme o aparelho) + cache frio dos chunks distantes
   Tudo isolado em try/catch: se algo falhar, a parte some e o jogo segue como estava.
   Desligar tudo: localStorage.mega_perf_off = 1 (ou window.MEGAPERF.on=false no console). */
(function(){
const PF=window.MEGAPERF={on:true,err:[],spatial:true,aiLod:true,predict:true,mem:true,frame:0,
 st:{hq:0,hs:0,hbad:0,npcRun:0,npcSkip:0,pred:0,trim:0,farHit:0,farKeep:0,farEvict:0}};
const note=(w,e)=>{try{console.error('MEGAPERF '+w,e);PF.err.push(w+': '+(e&&e.message||e))}catch(_){}};
try{if(localStorage.getItem('mega_perf_off')==='1'){PF.on=false;return}}catch(_){}
const C=CITY,MOB=!!touch,MB=1048576;
const frameCnt=()=>{PF.frame++;requestAnimationFrame(frameCnt)};requestAnimationFrame(frameCnt);

/* ================= 4) ORÇAMENTO DE MEMÓRIA ================= */
const pm=()=>performance.memory||null;
function calcBudget(){
 const dm=navigator.deviceMemory||4;               // GB (o navegador reporta no máx. 8)
 let b=Math.min(4096,dm*1024*.5);                  // metade da RAM do aparelho, teto de 4 GB
 const m=pm();if(m&&m.jsHeapSizeLimit)b=Math.min(b,m.jsHeapSizeLimit/MB*.85); // nunca passa do limite real do motor JS
 return Math.max(256,Math.round(b))}
let budget=calcBudget();
const farC=new Map();let farBytes=0;                 // cache frio (LRU): grupos de prédios distantes já prontos
const farLimit=()=>budget*MB*.30;
function geoBytes(g){let n=0;g.traverse(o=>{const ge=o.geometry;if(!ge)return;for(const k in ge.attributes){const a=ge.attributes[k];if(a&&a.array)n+=a.array.byteLength}if(ge.index&&ge.index.array)n+=ge.index.array.byteLength});return n}
function freeGroup(g){try{g.traverse(o=>{if(o.geometry)o.geometry.dispose()})}catch(_){}}
function evictTo(limit){while(farBytes>limit&&farC.size){const k=farC.keys().next().value,e=farC.get(k);farC.delete(k);farBytes-=e.b;freeGroup(e.g);PF.st.farEvict++}}
window.MEGAMEM={
 farKeep(k,g){try{if(!PF.on||!PF.mem||!g)return false;const b=geoBytes(g);if(!b||b>farLimit()*.25)return false;
  const old=farC.get(k);if(old){farC.delete(k);farBytes-=old.b;if(old.g!==g)freeGroup(old.g)}
  farC.set(k,{g,b});farBytes+=b;PF.st.farKeep++;evictTo(farLimit());return true}catch(e){note('farKeep',e);return false}},
 farTake(k){try{const e=farC.get(k);if(!e)return null;farC.delete(k);farBytes-=e.b;PF.st.farHit++;return e.g}catch(_){return null}},
 trim(frac){try{evictTo(farLimit()*frac);PF.st.trim++}catch(_){}}};
function usedMB(){const m=pm();return m?m.usedJSHeapSize/MB:-1}
let pressure=0;
function memCheck(){try{if(!PF.mem)return;budget=calcBudget();const u=usedMB();if(u<0)return;
 const lim=(pm().jsHeapSizeLimit||0)/MB;
 if(u>budget*.9||(lim&&u>lim*.85)){pressure=2;MEGAMEM.trim(0)}
 else if(u>budget*.75||(lim&&u>lim*.7)){pressure=1;MEGAMEM.trim(.4)}
 else pressure=0}catch(e){note('mem',e)}}
setInterval(memCheck,2000);
document.addEventListener('visibilitychange',()=>{try{if(document.hidden)MEGAMEM.trim(.25)}catch(_){}});

/* ================= 1) SPATIAL HASHING DA COLISÃO ================= */
try{
 if(typeof MP==='undefined'||typeof NB==='undefined')throw new Error('ponte MP ausente');
 const CELL=6,PAD=2.5,KB=1048576;
 let gNB=null,gLen=-1;const cells=new Map(),pool=[],used=[],bigs=[];
 const key=(ix,iz)=>(ix+KB)*2097152+(iz+KB);
 function build(){
  for(let i=0;i<used.length;i++){used[i].length=0;pool.push(used[i])}used.length=0;cells.clear();bigs.length=0;
  const nb=NB;
  for(let i=0;i<nb.length;i++){const b=nb[i];
   const ix0=Math.floor((b.x0-PAD)/CELL),ix1=Math.floor((b.x1+PAD)/CELL),iz0=Math.floor((b.z0-PAD)/CELL),iz1=Math.floor((b.z1+PAD)/CELL);
   if(!((ix1-ix0+1)*(iz1-iz0+1)<=100)){bigs.push(b);continue}
   for(let x=ix0;x<=ix1;x++)for(let z=iz0;z<=iz1;z++){const k=key(x,z);let a=cells.get(k);if(!a){a=pool.pop()||[];cells.set(k,a);used.push(a)}a.push(b)}}
  gNB=nb;gLen=nb.length}
 const ensure=()=>{if(NB!==gNB||NB.length!==gLen)build()};
 const g0=MP.gnd0,b0=MP.blk0,h0=MP.hit0;
 function gndF(x,z,y,r){if(r>PAD)return g0(x,z,y,r);ensure();let m=-1e9;
  const a=cells.get(key(Math.floor(x/CELL),Math.floor(z/CELL)));
  if(a)for(let i=0;i<a.length;i++){const b=a[i];if(x>b.x0-r&&x<b.x1+r&&z>b.z0-r&&z<b.z1+r&&b.y1<=y+.6&&b.y1>m)m=b.y1}
  for(let i=0;i<bigs.length;i++){const b=bigs[i];if(x>b.x0-r&&x<b.x1+r&&z>b.z0-r&&z<b.z1+r&&b.y1<=y+.6&&b.y1>m)m=b.y1}
  return m}
 function blkF(x,y,z,r){if(r>PAD)return b0(x,y,z,r);ensure();
  const a=cells.get(key(Math.floor(x/CELL),Math.floor(z/CELL)));
  if(a)for(let i=0;i<a.length;i++){const b=a[i];if(x>b.x0-r&&x<b.x1+r&&z>b.z0-r&&z<b.z1+r&&b.y0<y+1.7&&b.y1>y+.6)return true}
  for(let i=0;i<bigs.length;i++){const b=bigs[i];if(x>b.x0-r&&x<b.x1+r&&z>b.z0-r&&z<b.z1+r&&b.y0<y+1.7&&b.y1>y+.6)return true}
  return false}
 function hitF(p){ensure();
  const a=cells.get(key(Math.floor(p.x/CELL),Math.floor(p.z/CELL)));
  if(a)for(let i=0;i<a.length;i++){const b=a[i];if(p.x>b.x0&&p.x<b.x1&&p.y>b.y0&&p.y<b.y1&&p.z>b.z0&&p.z<b.z1)return true}
  for(let i=0;i<bigs.length;i++){const b=bigs[i];if(p.x>b.x0&&p.x<b.x1&&p.y>b.y0&&p.y<b.y1&&p.z>b.z0&&p.z<b.z1)return true}
  return false}
 /* verificação: as primeiras consultas e 1 em 256 depois são comparadas com a versão original.
    Se divergir uma vez só, volta tudo para a versão original (sem travar nem mudar o jogo). */
 let cnt=0;const chk=()=>(++cnt<1500||(cnt&255)===0);
 const bail=(w,a,b)=>{PF.st.hbad++;PF.spatial=false;MP.gnd=g0;MP.blk=b0;MP.hit=h0;note('hash divergiu em '+w,JSON.stringify([a,b]))};
 MP.gnd=(x,z,y,r)=>{if(!PF.on||!PF.spatial)return g0(x,z,y,r);try{PF.st.hq++;const v=gndF(x,z,y,r);if(chk()){const o=g0(x,z,y,r);if(o!==v){bail('gnd',v,o);return o}}return v}catch(e){PF.spatial=false;note('gnd',e);return g0(x,z,y,r)}};
 MP.blk=(x,y,z,r)=>{if(!PF.on||!PF.spatial)return b0(x,y,z,r);try{PF.st.hq++;const v=blkF(x,y,z,r);if(chk()){const o=b0(x,y,z,r);if(o!==v){bail('blk',v,o);return o}}return v}catch(e){PF.spatial=false;note('blk',e);return b0(x,y,z,r)}};
 MP.hit=p=>{if(!PF.on||!PF.spatial)return h0(p);try{PF.st.hq++;const v=hitF(p);if(chk()){const o=h0(p);if(o!==v){bail('hit',v,o);return o}}return v}catch(e){PF.spatial=false;note('hit',e);return h0(p)}};
 PF.gridCells=()=>cells.size;
}catch(e){PF.spatial=false;note('spatial',e)}

/* ================= 2) AI LOD + ANIMATION LOD (civis) ================= */
try{
 const o=C.npcTick;if(typeof o!=='function')throw new Error('npcTick ausente');
 C.npcTick=(n,t,dt,c)=>{
  if(!PF.on||!PF.aiLod)return o(n,t,dt,c);
  const m=n.m;if(!m||n.talking||n.state==='beaten'||n.state==='down'||n.flee>0||n.alive===false)return o(n,t,dt,c);
  const dx=P.x-n.x,dz=P.z-n.z,d2=dx*dx+dz*dz;
  if(d2<2025)return o(n,t,dt,c);                          // até 45 m: igual ao original
  const every=d2<8100?2:4;                                // 45–90 m: metade; >90 m: um quarto
  n._pa=(n._pa||0)+dt;
  if(n._pi===undefined)n._pi=(Math.random()*4)|0;
  if((PF.frame+n._pi)%every!==0){PF.st.npcSkip++;return}
  const a=Math.min(.25,n._pa);n._pa=0;PF.st.npcRun++;
  return o(n,t,a,c)}
}catch(e){PF.aiLod=false;note('aiLod',e)}

/* ================= 3) STREAMING PREDITIVO ================= */
try{
 if(typeof genChunk!=='function')throw new Error('genChunk ausente');
 let genMs=2,lx=NaN,lz=NaN,lt=0,vxs=0,vzs=0,lastGen=0;
 const og=window.genChunk;
 window.genChunk=function(k,x,y,z){const t0=performance.now();try{return og.apply(this,arguments)}finally{genMs=genMs*.8+(performance.now()-t0)*.2}};
 PF.genMs=()=>+genMs.toFixed(2);
 const CS=C.CS||44;
 setInterval(()=>{try{
  if(!PF.on||!PF.predict||document.hidden||typeof on==='undefined'||!on||C.cin||!C.ready||C.inside)return;
  const now=performance.now(),dt=(now-lt)/1000;lt=now;
  if(!(dt>0&&dt<1.5)||!isFinite(lx)){lx=P.x;lz=P.z;return}
  vxs+=((P.x-lx)/dt-vxs)*.5;vzs+=((P.z-lz)/dt-vzs)*.5;lx=P.x;lz=P.z;
  const sp=Math.hypot(vxs,vzs);
  if(sp<3||P.y>6||pressure>0||(!PF.force&&(GQ.length>0||genMs>9))||now-lastGen<450)return;
  if(!PF.force&&typeof fpsE!=='undefined'&&fpsE>1/50)return;           // só quando o FPS está folgado
  const dx=vxs/sp,dz=vzs/sp,cx=Math.floor(P.x/CS),cz=Math.floor(P.z/CS);
  let best=null,bd=1e9;
  for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
   const d=Math.hypot(i,j);if(d<1.5)continue;
   const dot=(i*dx+j*dz)/d;if(dot<.55)continue;
   const k=(cx+i)+',0,'+(cz+j);if(ch.has(k))continue;
   const sc=d-dot*1.5;if(sc<bd){bd=sc;best={k,x:cx+i,z:cz+j}}}
  if(!best)return;
  lastGen=now;PF.st.pred++;genChunk(best.k,best.x,0,best.z)
 }catch(e){PF.predict=false;note('predict',e)}},250);
}catch(e){PF.predict=false;note('predict',e)}

PF.stats=()=>{const m=pm();return{budgetMB:budget,usedMB:Math.round(usedMB()),limitMB:m?Math.round(m.jsHeapSizeLimit/MB):-1,pressure,
 farCacheMB:+(farBytes/MB).toFixed(1),farCached:farC.size,hashCells:PF.gridCells?PF.gridCells():0,genMs:PF.genMs?PF.genMs():-1,...PF.st}};
})();
