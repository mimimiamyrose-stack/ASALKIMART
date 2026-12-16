/* MEGASTRUCTURE · props: props 2D estilo Doom (billboards de 8 ângulos) espalhados pela cidade e pelos interiores.
   - Cada prop é um sprite pixel-art que sempre encara a câmera (só no eixo Y) e troca de "foto" conforme
     o ângulo em que você o vê — igual aos monstros e objetos do Doom.
   - Props sólidos entram na colisão do chunk. Tudo isolado em try/catch: se algo falhar, o jogo segue como estava.
   Uso no console:  MEGAPROPS.test()  (anel com todos os props à sua frente)  ·  MEGAPROPS.on=false  (desliga novos)
                    MEGAPROPS.spawn('barrel_fire', x, z)  ·  MEGAPROPS.ids  (lista de props) */
(function(){
const C=CITY,T=THREE,PG=window.PROPGEN;
if(!PG||!C)return;
const MP=window.MEGAPROPS={on:true,err:[],ids:Object.keys(PG.DEFS),list:[],far:85,count:0};
const note=(w,e)=>{try{console.error('MEGAPROPS '+w,e);MP.err.push(w+': '+(e&&e.message||e))}catch(_){}};
const MOB=()=>typeof touch!=='undefined'&&touch;
const PI=Math.PI,TAU=PI*2;

/* ---------- texturas / materiais por prop (8 ângulos) ---------- */
const SETS={};
function mkTex(cv){const t=new T.CanvasTexture(cv);t.magFilter=T.NearestFilter;t.minFilter=T.NearestFilter;t.generateMipmaps=false;t.anisotropy=1;if(T.sRGBEncoding)t.encoding=T.sRGBEncoding;return t}
function prep(id){
 if(SETS[id])return SETS[id];
 const b=PG.bake(id),d=b.def,mats=[];
 for(const f of b.frames)mats.push(new T.MeshLambertMaterial({map:mkTex(f.map),emissive:0xffffff,emissiveMap:mkTex(f.emi),alphaTest:.5}));
 const geo=new T.PlaneGeometry(b.w,b.h);geo.translate(0,b.h/2,0);
 return SETS[id]={id,b,d,mats,geo,drop:b.vmin*.6};
}
/* sombra de contato (mancha escura no chão) */
let SHT=null,SHM=null,HAT=null;
function shadowMat(){if(SHM)return SHM;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(.55,'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64);
 SHT=new T.CanvasTexture(c);SHM=new T.MeshBasicMaterial({map:SHT,transparent:true,depthWrite:false,opacity:.7,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return SHM}
const SHG=new T.PlaneGeometry(1,1);SHG.rotateX(-PI/2);
/* brilho aditivo (fogo, neon, TV…) */
const HAL={};function haloMat(col){if(HAL[col])return HAL[col];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);const r=col>>16&255,gg=col>>8&255,b=col&255;
 g.addColorStop(0,`rgba(${r},${gg},${b},.9)`);g.addColorStop(.4,`rgba(${r},${gg},${b},.28)`);g.addColorStop(1,`rgba(${r},${gg},${b},0)`);x.fillStyle=g;x.fillRect(0,0,64,64);
 return HAL[col]=new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false,opacity:.5})}
const HALOS={ // id: [cor, altura, tamanho, opacidade, pisca]
 barrel_fire:[0xff8a2a,1.15,5.5,.62,1],brazier:[0xff8a2a,1.1,5,.55,1],brazier_violet:[0x9a6bff,1.1,5,.55,1],floor_lamp:[0xffc070,1.4,4.2,.5,0],
 vending_red:[0xff4a3a,1.2,3.2,.35,0],vending_blue:[0x35e8ff,1.2,3.2,.35,0],vending_purple:[0xff3ea5,1.2,3.2,.35,0],
 jukebox:[0xff3ea5,.9,3.4,.4,0],tv_crt:[0x6ad8ff,.4,2.2,.3,1],tv_static_stand:[0x6ad8ff,.75,2.2,.3,1],desk_term:[0x35e8c8,.9,2.2,.25,0],idol:[0x9a6bff,2.1,2.6,.35,0]};

/* ---------- criação de um prop ---------- */
function spawn(id,x,y,z,yaw,parent,c){
 const S=prep(id),d=S.d;
 const g=new T.Group();g.position.set(x,y,z);
 const bb=new T.Mesh(S.geo,S.mats[0]);bb.position.y=S.drop;bb.raycast=()=>{};bb.frustumCulled=true;g.add(bb);
 const sz=Math.max(d.w,d.d)*.95,sh=new T.Mesh(SHG,shadowMat());sh.position.y=.03;sh.scale.set(sz,1,sz);sh.raycast=()=>{};g.add(sh);
 const p={id,g,bb,sh,S,x,y,z,yaw:yaw||0,k:0,c:c||null,age:0,halo:null,ph:Math.random()*6.28};
 const hl=HALOS[id];if(hl){const s=new T.Sprite(haloMat(hl[0]));s.position.y=hl[1];s.scale.set(hl[2],hl[2],1);s.material=s.material.clone();s.material.opacity=hl[3];s.raycast=()=>{};p.halo={s,o:hl[3],f:hl[4]};g.add(s)}
 (parent||sc).add(g);MP.list.push(p);MP.count++;
 if(c){(c._props=c._props||[]).push(p)}
 return p;
}
MP.spawn=(id,x,z,yaw,y)=>{try{return spawn(id,x,y==null?0:y,z,yaw==null?Math.random()*TAU:yaw,sc,null)}catch(e){note('spawn '+id,e)}};

/* ---------- por quadro: gira o sprite para a câmera e escolhe o ângulo ---------- */
const cp=new T.Vector3(),Q=PI/4;let tt=0;
function tick(camera){
 if(!MP.list.length)return;
 camera.getWorldPosition(cp);tt=performance.now()/1000;
 const far2=MP.far*MP.far,L=MP.list;
 for(let i=L.length-1;i>=0;i--){const p=L[i];
  if(p.dead||(!p.g.parent)||(p.c&&!p.c.g.parent&&++p.age>240)){if(p.g.parent)p.g.parent.remove(p.g);L.splice(i,1);continue}
  if(p.c&&!p.c.g.parent)continue;
  const dx=cp.x-p.g.position.x,dz=cp.z-p.g.position.z,d2=dx*dx+dz*dz;
  if(d2>far2){p.g.visible=false;continue}p.g.visible=true;
  const phi=Math.atan2(dx,dz);p.bb.rotation.y=phi;
  const k=(((Math.round((phi-p.yaw)/Q))%8)+8)%8;
  if(k!==p.k){p.k=k;p.bb.material=p.S.mats[k]}
  if(p.halo&&p.halo.f)p.halo.s.material.opacity=p.halo.o*(.82+.18*Math.sin(tt*11+p.ph)*Math.sin(tt*5.3+p.ph*2));
 }
}
{const o=R.render;R.render=function(s,c){if(MP.on!==false&&s===sc){try{tick(c)}catch(e){note('tick',e);MP.list.length=0}}return o.apply(this,arguments)}}

/* ---------- colocação: ajuda ---------- */
const WANT=(tbl,r)=>{let t=0;for(const k in tbl)t+=tbl[k];let v=r()*t;for(const k in tbl){v-=tbl[k];if(v<=0)return k}return Object.keys(tbl)[0]};
function blocked(c,wx,wz,rad,extra){
 for(const b of c.bx){if(b.y1>.32&&b.y0<1.7&&wx>b.x0-rad&&wx<b.x1+rad&&wz>b.z0-rad&&wz<b.z1+rad)return true}
 for(const k of['it','np','el','pk','vh','lv','en']){const a=c[k];if(!a)continue;for(const o of a){if(o&&typeof o.x=='number'&&Math.hypot(o.x-wx,o.z-wz)<rad+(extra||1.6))return true}}
 if(c._props)for(const p of c._props){if(Math.hypot(p.x-wx,p.z-wz)<rad+p.S.d.solid[0]+.15)return true}
 return false;
}
function place(c,id,wx,wy,wz,yaw){
 const S=prep(id),d=S.d,p=spawn(id,wx,wy,wz,yaw,c.g,c);
 if(d.solid){const hx=d.solid[0],hz=d.solid[1],ca=Math.cos(yaw),sa=Math.sin(yaw);
  const ex=Math.abs(ca)*hx+Math.abs(sa)*hz,ez=Math.abs(sa)*hx+Math.abs(ca)*hz;
  const b={x0:wx-ex,x1:wx+ex,y0:wy,y1:wy+Math.max(d.h*.9,.95),z0:wz-ez,z1:wz+ez,prop:p};c.bx.push(b);p.box=b}
 return p;
}

/* ---------- ruas / praças ---------- */
const OUT={
 slum:{n:9,t:{barrel_fire:3,trash_bags:3,tires3:2,tire1:1,sofa_ochre:1,tv_static_stand:1,fridge:1,crate_wood:2,crate_cardboard:2,chair_wood:1,barrel_rust:2,barrel_toxic:1,dumpster:1,bin_grey:1}},
 market:{n:7,t:{crate_stack:2,crate_wood:2,crate_cardboard:2,table_wood:2,chair_wood:2,barrel_rust:1,plant:1,vending_red:1,bin_green:1,barrel_fire:1}},
 industrial:{n:7,t:{barrel_rust:3,barrel_blue:2,barrel_red:1,barrel_toxic:2,crate_stack:2,tires3:2,electric_box:2,cone:2,dumpster:1,crate_ammo:1,sandbags:1}},
 tower:{n:4,t:{bin_green:2,vending_blue:2,vending_purple:1,bench:2,plant:2,hydrant:1,electric_box:1}},
 resid:{n:4,t:{bin_green:2,bin_grey:1,bench:1,plant:2,hydrant:1,chair_wood:1,crate_wood:1,vending_red:1,cone:1,trash_bags:1}},
 hotel:{n:4,t:{bench:2,plant:2,bin_green:1,vending_purple:1,chair_wood:1,floor_lamp:1}},
 temple:{n:5,t:{brazier_violet:3,brazier:1,idol:2,vase:2,bench_stone:3,plant_dead:1}},
 plaza:{n:6,t:{bench:3,bench_stone:2,bin_green:2,plant:2,vending_blue:1,hydrant:1,idol:1,brazier:1}},
 ruins:{n:7,t:{crate_wood:2,tires3:1,tire1:1,sofa_ochre:1,sofa_wine:1,chair_wood:1,trash_bags:2,barrel_rust:2,sandbags:1,fridge:1,plant_dead:1,cone:1}}};
function scatter(c){
 const P=c.P,D=P.d,cfg=OUT[D]||OUT.resid,r=C.RN(c.cx,c.cz,901);
 const n=Math.max(1,Math.round(cfg.n*(.6+r()*.8)*(MOB()?.7:1)));
 for(let i=0;i<n;i++){
  for(let tr=0;tr<10;tr++){
   const x=6.6+r()*30.8,z=6.6+r()*30.8,id=WANT(cfg.t,r),d=PG.DEFS[id],rad=(d.solid?Math.max(d.solid[0],d.solid[1]):.3)+.35;
   const wx=c.ox+x,wz=c.oz+z;
   if(C.overlap(P,x,z,rad+.5)||blocked(c,wx,wz,rad))continue;
   place(c,id,wx,.2,wz,r()*TAU);break;
  }}
}
{const og=C.gen;C.gen=function(cx,cy,cz){const c=og.apply(this,arguments);try{if(MP.on!==false&&c&&c.P&&c.P.lots&&c.g&&!c._props)scatter(c)}catch(e){note('scatter',e)}return c}}
{const of=C.free;C.free=function(c){try{if(c&&c._props)for(const p of c._props)p.dead=1}catch(e){}return of.apply(this,arguments)}}

/* ---------- interiores ---------- */
const INT={
 hotel:{n:5,t:{sofa_wine:2,sofa_ochre:1,sofa_teal:1,floor_lamp:2,plant:2,chair_wood:1,tv_static_stand:1,bin_grey:1,extinguisher:1,vending_blue:1}},
 bar:{n:5,t:{jukebox:2,vending_red:1,barrel_rust:2,crate_wood:1,chair_wood:2,tv_crt:1,plant_dead:1,floor_lamp:1}},
 shop:{n:5,t:{crate_stack:2,crate_wood:2,barrel_rust:1,barrel_blue:1,cabinet:1,crate_cardboard:2,vending_red:1,tv_crt:1,extinguisher:1}},
 noodle:{n:4,t:{chair_wood:2,crate_cardboard:2,fridge:2,bin_grey:1,plant:1,tv_crt:1}},
 clinic:{n:5,t:{chair_blue:3,chair_red:1,chair_green:1,plant:2,extinguisher:1,vending_blue:1,bin_grey:1,bench:1}},
 factory:{n:7,t:{barrel_rust:2,barrel_blue:1,barrel_toxic:2,crate_stack:2,electric_box:2,tires3:1,cabinet:1,desk_term:1}},
 temple:{n:6,t:{brazier:1,brazier_violet:3,idol:2,vase:2,bench_stone:2,plant_dead:1}},
 precinct:{n:6,t:{desk_term:2,chair_red:2,chair_blue:1,cabinet:2,extinguisher:1,sandbags:1,crate_ammo:1,bin_grey:1}},
 warehouse:{n:8,t:{crate_stack:3,crate_wood:2,barrel_rust:2,tires3:1,crate_cardboard:2,electric_box:1,sandbags:1,crate_ammo:1}},
 junk:{n:7,t:{tires3:2,tire1:1,tv_crt:1,fridge:1,crate_cardboard:2,barrel_rust:1,barrel_toxic:1,sofa_ochre:1,chair_wood:1,bin_grey:1,trash_bags:2}},
 library:{n:5,t:{bench:1,chair_wood:2,vase:1,plant:2,floor_lamp:2,desk_term:1,cabinet:1}},
 citadel:{n:6,t:{desk_term:2,chair_red:1,cabinet:1,electric_box:1,extinguisher:1,brazier_violet:1,idol:1,vending_purple:1}}};
const FREE_CENTER=new Set(['bench','bench_stone','sofa_wine','sofa_ochre','sofa_teal']);
function interiorProps(c,L,X,kind){
 const cfg=INT[kind];if(!cfg||!c.g)return;
 const W=X.W,Dp=X.Dp,t=X.t,IH=X.IH,r=C.RN(c.cx,c.cz,Math.floor(L.x*13+L.z*7)+931);
 const area=(W-2*t)*(Dp-2*t),n=Math.max(1,Math.min(Math.round(cfg.n*(.6+r()*.8)*(MOB()?.75:1)),Math.round(area/16)));
 const poeira=L.name=='Hotel Poeira';
 for(let i=0;i<n;i++){
  for(let tr=0;tr<14;tr++){
   const id=WANT(cfg.t,r),d=PG.DEFS[id],rad=(d.solid?Math.max(d.solid[0],d.solid[1]):.3)+.3,m=rad+.45;
   // encostado numa das paredes (fundo, esquerda, direita), longe da porta
   const wall=r(),hu=W/2-t-m,hv=Dp/2-t-m,v0=-Dp/2+t+3.6;
   let u,v;
   if(wall<.5){u=(r()*2-1)*hu;v=hv}else if(wall<.75){u=-hu;v=v0+r()*(hv-v0)}else{u=hu;v=v0+r()*(hv-v0)}
   if(hv<v0||hu<1)continue;
   if(poeira&&u<-W/2+5.2)continue;
   const[x,z]=C.lpos(L,u,v),wx=c.ox+x,wz=c.oz+z;
   if(blocked(c,wx,wz,rad,1.3))continue;
   const[cx_,cz_]=C.lpos(L,0,0);let yaw=Math.atan2(c.ox+cx_-wx,c.oz+cz_-wz)+(r()-.5)*.5;
   place(c,id,wx,.22,wz,yaw);break;
  }}
}
for(const k of Object.keys(C.interior||{})){const f=C.interior[k];if(typeof f!=='function')continue;
 C.interior[k]=function(c,L,X){const out=f.apply(this,arguments);try{if(MP.on!==false)interiorProps(c,L,X,k)}catch(e){note('interior '+k,e)}return out}}

/* ---------- pré-assa os sprites em segundo plano (evita travadas ao andar) ---------- */
function warm(){const ids=MP.ids.slice();let i=0;const step=()=>{if(i>=ids.length)return;try{prep(ids[i])}catch(e){note('bake '+ids[i],e)}i++;setTimeout(step,i%2?30:60)};setTimeout(step,2500)}
if(document.readyState==='complete')warm();else addEventListener('load',warm);

/* ---------- teste: anel com todos os props à frente do jogador ---------- */
MP.test=()=>{try{const n=MP.ids.length,px=P.x,pz=P.z,yw=typeof yaw!=='undefined'?yaw:0;
 MP.ids.forEach((id,i)=>{const row=Math.floor(i/8),col=i%8,fx=-Math.sin(yw),fz=-Math.cos(yw),rx=Math.cos(yw),rz=-Math.sin(yw);
  const dd=3.5+row*2.6,sd=(col-3.5)*2.2;MP.spawn(id,px+fx*dd+rx*sd,pz+fz*dd+rz*sd,Math.PI,P.y)})}catch(e){note('test',e)}};
})();
