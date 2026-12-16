/* MEGASTRUCTURE · PARRY, DASH e TP com animação, partículas roxas, som e rastros */
(()=>{
const C=CITY,now=()=>performance.now()/1000,lp=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const PRY={until:0,cd:0,inv:0,pose:0},FXS={dashT:0,dashD:.18,tpT:0,kick:0,line:0,ovA:0,gh:0};
if(!cam.parent)sc.add(cam);
/* ---------- tela: flash colorido ---------- */
const ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:4;opacity:0';document.body.appendChild(ov);
const flash=(a,mode)=>{FXS.ovA=a;ov.style.background=mode=='tp'?'radial-gradient(circle,rgba(255,255,255,.8),rgba(150,80,255,.6) 75%)':mode=='par'?'radial-gradient(circle at 50% 50%,rgba(210,160,255,.15) 12%,rgba(140,60,255,.65) 100%)':'radial-gradient(circle at 50% 50%,rgba(190,120,255,0) 45%,rgba(120,80,255,.4) 100%)'};
/* ---------- partículas aditivas ---------- */
const N=320,pos=new Float32Array(N*3),col=new Float32Array(N*3),vel=new Float32Array(N*3),base=new Float32Array(N*3),life=new Float32Array(N),mxl=new Float32Array(N),gr=new Float32Array(N);
for(let i=0;i<N;i++)pos[i*3+1]=-9999;
const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('color',new T.BufferAttribute(col,3));
const pts=new T.Points(geo,new T.PointsMaterial({size:.3,vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,sizeAttenuation:true}));pts.frustumCulled=false;sc.add(pts);
let pi=0;const COLS=[[.78,.5,1],[.55,.2,1],[1,1,1],[.42,.9,1],[.9,.7,1]];
function puff(x,y,z,vx,vy,vz,l,c,g){const i=(pi++)%N,k=i*3;pos[k]=x;pos[k+1]=y;pos[k+2]=z;vel[k]=vx;vel[k+1]=vy;vel[k+2]=vz;life[i]=mxl[i]=l;const q=COLS[c|0];base[k]=q[0];base[k+1]=q[1];base[k+2]=q[2];gr[i]=g||0}
function burst(x,y,z,n,sp,l,cs,g){for(let i=0;i<n;i++){const a=Math.random()*6.283,u=Math.random()*2-1,r=Math.sqrt(1-u*u),s=sp*(.35+Math.random()*.65);puff(x,y,z,Math.cos(a)*r*s,u*s,Math.sin(a)*r*s,l*(.6+Math.random()*.6),cs[Math.random()*cs.length|0],g)}}
/* ---------- anéis, raios de luz e fantasmas ---------- */
const RG=new T.RingGeometry(.82,1,44),rings=[];
function ring(x,y,z,mode,size,dur,color){let r=rings.find(o=>!o.on);if(!r){if(rings.length>=8)return;const m=new T.Mesh(RG,new T.MeshBasicMaterial({color:0xffffff,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:2}));m.visible=false;sc.add(m);r={m,on:0,t:0,d:1,s:1,md:'up'};rings.push(r)}
 r.on=1;r.t=0;r.d=dur;r.s=size;r.md=mode;r.m.material.color.setHex(color||0xb878ff);r.m.position.set(x,y,z);r.m.visible=true;if(mode=='up'){r.m.rotation.set(-Math.PI/2,0,0)}else r.m.quaternion.copy(cam.quaternion)}
const beams=[];const BG=new T.CylinderGeometry(.6,.6,16,16,1,true);
function beam(x,y,z,dir,color){let b=beams.find(o=>!o.on);if(!b){if(beams.length>=3)return;const m=new T.Mesh(BG,new T.MeshBasicMaterial({color:0xffffff,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:2}));m.visible=false;sc.add(m);b={m,on:0,t:0,dir:1};beams.push(b)}
 b.on=1;b.t=0;b.dir=dir;b.m.material.color.setHex(color||0xb878ff);b.m.position.set(x,y+8,z);b.m.visible=true}
const gh=[];
function ghost(mode,col){if(!CHR||!CHR.g||gh.length>9)return;const g=CHR.g.clone(true);g.visible=true;const mt=new T.MeshBasicMaterial({color:col,transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false});
 g.traverse(o=>{if(o.isMesh||o.isInstancedMesh){o.material=mt;o.castShadow=false}});sc.add(g);gh.push({g,mt,t:0,md:mode,sy:g.scale.y})}
/* ---------- linhas de velocidade presas à câmera ---------- */
const SL=new T.Group(),slm=new T.MeshBasicMaterial({color:0xd8b8ff,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}),sls=[];
for(let i=0;i<30;i++){const m=new T.Mesh(new T.BoxGeometry(.012,.012,1),slm),a=Math.random()*6.283,r=.45+Math.random()*1.9;m.userData={a,r,z:-.8-Math.random()*7,l:1.4+Math.random()*3};m.position.set(Math.cos(a)*r,Math.sin(a)*r*.75,m.userData.z);m.scale.z=m.userData.l;SL.add(m);sls.push(m)}
SL.visible=false;cam.add(SL);
/* ---------- fov ---------- */
let lastSet=null,lastBase=75;const fovStep=add=>{const base=(lastSet!=null&&Math.abs(cam.fov-lastSet)<1e-6)?lastBase:cam.fov;lastBase=base;lastSet=base+add;if(cam.fov!==lastSet){cam.fov=lastSet;cam.updateProjectionMatrix()}};
const fwd=()=>[-Math.sin(yaw),-Math.cos(yaw)];
/* ---------- DASH ---------- */
C.fxDash=(vx,vz,strong)=>{const L=Math.hypot(vx,vz)||1,dx=vx/L,dz=vz/L;FXS.dashT=FXS.dashD=strong?.32:.2;FXS.kick=Math.max(FXS.kick,strong?1.15:.8);FXS.line=strong?1:.8;FXS.gh=0;
 flash(strong?.55:.32,'dash');try{SFX.dashS()}catch(e){}
 burst(P.x,P.y+.15,P.z,26,3.2,.55,[4,0,1],-1);
 for(let i=0;i<14;i++)puff(P.x+(Math.random()-.5)*.6,P.y+.1+Math.random()*1.5,P.z+(Math.random()-.5)*.6,-dx*(4+Math.random()*6),(Math.random()-.5)*1.2,-dz*(4+Math.random()*6),.45,i%3?1:0,0);
 ring(P.x,P.y+.06,P.z,'up',strong?3.4:2.4,.4,0xb878ff)};
/* ---------- TELEPORTE ---------- */
C.fxTp=(a,b)=>{FXS.tpT=.38;FXS.kick=1.5;FXS.line=.9;try{SFX.tpS()}catch(e){}flash(.8,'tp');
 ghost('tp',0xb878ff);
 burst(a[0],a[1]+1,a[2],60,4.5,.9,[0,1,3],-.5);for(let i=0;i<40;i++){const an=i/40*6.283*2,h=i/40*2.6;puff(a[0]+Math.cos(an)*.9,a[1]+h,a[2]+Math.sin(an)*.9,-Math.sin(an)*1.8,2.8,Math.cos(an)*1.8,.9,i%2?0:3,0)}
 ring(a[0],a[1]+.06,a[2],'up',3.6,.5,0x7ad8ff);ring(a[0],a[1]+.5,a[2],'up',2.4,.65,0xb878ff);beam(a[0],a[1],a[2],-1,0x9a60ff);
 for(let i=0;i<46;i++){const an=Math.random()*6.283,u=Math.random()*2-1,r=Math.sqrt(1-u*u),R=3+Math.random()*1.5;puff(b[0]+Math.cos(an)*r*R,b[1]+1+u*R,b[2]+Math.sin(an)*r*R,-Math.cos(an)*r*R*2.4,-u*R*2.4,-Math.sin(an)*r*R*2.4,.42,i%2?3:2,0)}
 ring(b[0],b[1]+.06,b[2],'up',3.2,.55,0x7ad8ff);beam(b[0],b[1],b[2],1,0xc8a0ff)};
/* ---------- PARRY ---------- */
function guardFx(ok){const f=fwd(),x=P.x+f[0]*1.1,y=P.y+1.3,z=P.z+f[1]*1.1;ring(x,y,z,'cam',ok?1.7:.9,ok?.4:.22,ok?0xe0c0ff:0x9a60ff);if(!ok)burst(x,y,z,10,2,.25,[0,1],0)}
C.parry=()=>{const t=now();if(t<PRY.cd||dead||C.dying||C.cin)return;PRY.until=t+.3;PRY.cd=t+.95;PRY.pose=.4;try{SFX.parryMiss()}catch(e){}guardFx(0)};
function enemyNear(){for(const c of NC)for(const e of c.en)if(e.ag&&e.hp>0&&Math.hypot(e.x-P.x,e.z-P.z)<70)return 1;return 0}
function parryHit(dm){const t=now();if(t<PRY.inv)return true;if(dm<1||t>PRY.until+.04||!enemyNear())return false;
 PRY.inv=t+.65;PRY.until=0;PRY.cd=t+.3;PRY.pose=.45;
 const f=fwd(),x=P.x+f[0]*1.2,y=P.y+1.3,z=P.z+f[1]*1.2;
 try{SFX.parry()}catch(e){}C.note('PARRY PERFEITO!',900);flash(.6,'par');FXS.kick=1.1;
 burst(x,y,z,90,9,.7,[0,1,2,4],1.5);burst(x,y,z,30,3,.35,[2],0);ring(x,y,z,'cam',2.1,.45,0xe0c0ff);ring(x,y,z,'cam',3.9,.6,0xa070ff);ring(P.x,P.y+.06,P.z,'up',4.4,.55,0xb878ff);
 /* contra-dash mais longo */
 let mx=(K.KeyD?1:0)-(K.KeyA?1:0)+jx,my=(K.KeyW?1:0)-(K.KeyS?1:0)-jy;if(!mx&&!my)my=1;const hy=Math.hypot(mx,my);mx/=hy;my/=hy;
 dT=.32;dvx=(Math.cos(yaw)*mx-Math.sin(yaw)*my)*62;dvz=(-Math.sin(yaw)*mx-Math.cos(yaw)*my)*62;dcd=0;C.fxDash(dvx,dvz,1);return true}
/* intercepta TODO dano no jogador: janela do parry e invulnerabilidade curta */
{let h=P.hp;Object.defineProperty(P,'hp',{get(){return h},set(v){if(v<h&&parryHit(h-v))return;h=v},enumerable:true,configurable:true})}
/* ---------- pose do boneco (3ª pessoa) ---------- */
const a0=animDoll;animDoll=function(Cc,s,dt,t){a0(Cc,s,dt,t);if(Cc!==CHR)return;if(Cc.g.rotation.order!=='YXZ')Cc.g.rotation.order='YXZ';
 const d=FXS.dashT>0?Math.min(1,Math.sin((1-FXS.dashT/FXS.dashD)*Math.PI)*1.4):0,pr=PRY.pose>0?Math.min(1,PRY.pose/.15):0,tpk=FXS.tpT>0?1-FXS.tpT/.38:1;
 let lean=0;
 if(d>0){lean=-.8*d;Cc.L.rotation.x=lp(Cc.L.rotation.x,1.25,d);Cc.R.rotation.x=lp(Cc.R.rotation.x,-.95,d);Cc.KL.rotation.x=lp(Cc.KL.rotation.x,-.2,d);Cc.KR.rotation.x=lp(Cc.KR.rotation.x,-1.5,d);Cc.AL.rotation.x=lp(Cc.AL.rotation.x,-1.7,d);Cc.AR.rotation.x=lp(Cc.AR.rotation.x,-1.7,d);Cc.EL.rotation.x=lp(Cc.EL.rotation.x,.3,d);Cc.ER.rotation.x=lp(Cc.ER.rotation.x,.3,d);if(Cc.HG)Cc.HG.rotation.x=.5*d}
 if(pr>0){Cc.AR.rotation.x=lp(Cc.AR.rotation.x,1.95,pr);Cc.ER.rotation.x=lp(Cc.ER.rotation.x,1.3,pr);Cc.AL.rotation.x=lp(Cc.AL.rotation.x,.85,pr);Cc.EL.rotation.x=lp(Cc.EL.rotation.x,1.2,pr);Cc.AR.rotation.z=-.25*pr;lean+=.1*pr;Cc.L.rotation.x=lp(Cc.L.rotation.x,.45,pr);Cc.R.rotation.x=lp(Cc.R.rotation.x,-.35,pr)}else Cc.AR.rotation.z=0;
 Cc.g.rotation.x=lean;
 if(tpk<1){const e=tpk,ov_=1+Math.sin(Math.min(1,e)*Math.PI)*.18,k=Math.min(1,e*1.1),sx=lp(.15,1,k)*ov_,sy=lp(2.6,1,k);Cc.g.scale.set(sx,sy,sx)}else if(Cc.g.scale.x!==1||Cc.g.scale.y!==1)Cc.g.scale.set(1,1,1)};
/* ---------- laço ---------- */
const tick0=C.tick;C.tick=(t,dt)=>{tick0(t,dt);if(!C.ready)return;try{
 const D=Math.min(dt,.05);
 for(let i=0;i<N;i++){if(life[i]<=0)continue;life[i]-=D;const k=i*3;if(life[i]<=0){pos[k+1]=-9999;continue}vel[k+1]+=gr[i]*D;pos[k]+=vel[k]*D;pos[k+1]+=vel[k+1]*D;pos[k+2]+=vel[k+2]*D;const f=life[i]/mxl[i];col[k]=base[k]*f;col[k+1]=base[k+1]*f;col[k+2]=base[k+2]*f}
 geo.attributes.position.needsUpdate=true;geo.attributes.color.needsUpdate=true;
 for(const r of rings){if(!r.on)continue;r.t+=D;const u=r.t/r.d;if(u>=1){r.on=0;r.m.visible=false;continue}const e=1-Math.pow(1-u,3);r.m.scale.setScalar(Math.max(.01,r.s*(.15+e*.85)));r.m.material.opacity=(1-u)*.9;if(r.md=='cam')r.m.quaternion.copy(cam.quaternion)}
 for(const b of beams){if(!b.on)continue;b.t+=D;const u=b.t/.55;if(u>=1){b.on=0;b.m.visible=false;continue}const w=b.dir<0?1-u*.85:.15+u*.85;b.m.scale.set(w,1,w);b.m.material.opacity=(1-u)*.75}
 for(let i=gh.length-1;i>=0;i--){const o=gh[i];o.t+=D;const u=o.t/.4;if(u>=1){sc.remove(o.g);o.mt.dispose();gh.splice(i,1);continue}o.mt.opacity=.5*(1-u);if(o.md=='tp'){o.g.scale.set(1-.85*u,1+u*3,1-.85*u)}else{o.g.scale.set(1+u*.05,1,1+u*.05)}}
 if(FXS.dashT>0){FXS.dashT-=D;if(cam3&&(FXS.gh-=D)<=0){FXS.gh=.045;ghost('dash',(Math.random()<.5)?0xb878ff:0x7ad8ff)}if(Math.random()<.6)puff(P.x+(Math.random()-.5)*.5,P.y+.2+Math.random()*1.4,P.z+(Math.random()-.5)*.5,0,.3,0,.4,Math.random()<.5?1:0,0)}
 if(FXS.tpT>0)FXS.tpT-=D;if(PRY.pose>0)PRY.pose-=D;
 FXS.kick=Math.max(0,FXS.kick-D*3.2);FXS.line=Math.max(0,FXS.line-D*3.2);FXS.ovA=Math.max(0,FXS.ovA-D*2.4);ov.style.opacity=FXS.ovA;
 fovStep(FXS.kick*13);
 SL.visible=FXS.line>.02;if(SL.visible){slm.opacity=Math.min(.7,FXS.line*.8);for(const m of sls){const u=m.userData;u.z+=D*60*(.5+FXS.line);if(u.z>-.6){u.z=-8;u.a=Math.random()*6.283;u.r=.45+Math.random()*1.9}m.position.set(Math.cos(u.a)*u.r,Math.sin(u.a)*u.r*.75,u.z)}}
}catch(e){console.error('fx',e)}};
})();
