/* MEGASTRUCTURE · lanterna na cintura (só fora do muro) e Armadura de Fios (10% nos baús das estruturas) */
(()=>{
const C=CITY,CS=44;
const FL=()=>{const S=C.S;return S&&S.flags?S.flags:{}};
/* ---------- lanterna ---------- */
let spot=null,lamp=null,fl=0;
const mkLamp=()=>{spot=new T.SpotLight(0xfff0d8,0,75,Math.PI/5.2,.6,1.05);sc.add(spot);sc.add(spot.target);
 const belt=new T.Mesh(new T.BoxGeometry(.4,.05,.26),new T.MeshBasicMaterial({color:0x151515}));belt.position.set(0,.98,0);CHR.g.add(belt);
 lamp=new T.Mesh(new T.BoxGeometry(.09,.07,.12),new T.MeshBasicMaterial({color:0xfff2c0}));lamp.position.set(.15,1.0,-.15);CHR.g.add(lamp)};
const lantern=dt=>{if(!spot)mkLamp();const wild=C.isWild&&C.isWild(Math.floor(P.x/CS),Math.floor(P.z/CS));
 fl+=((wild&&!dead&&!C.drv?1:0)-fl)*Math.min(1,dt*4);spot.intensity=fl*2.4;spot.visible=fl>.02;lamp.visible=fl>.02;
 const cp=Math.cos(pitch),fx=-Math.sin(yaw)*cp,fy=Math.sin(pitch),fz=-Math.cos(yaw)*cp;
 spot.position.set(P.x+fx*.3,P.y+1.0,P.z+fz*.3);spot.target.position.set(P.x+fx*14,P.y+1.0+fy*14,P.z+fz*14)};
/* ---------- armadura de fios ---------- */
const WN=7,WS_=30,Mx=new T.Matrix4(),Qt=new T.Quaternion(),Vc=new T.Vector3(),Sc=new T.Vector3(),UP=new T.Vector3(0,1,0);
const BLK=new T.MeshStandardMaterial({color:0x0d0d0f,roughness:.45,metalness:.4}),WHT=new T.MeshStandardMaterial({color:0xe9e9ea,roughness:.5,metalness:.2});
const TG=new T.TorusGeometry(1,.1,4,10);
C.wireMake=doll=>{const g=new T.Group();doll.g.add(g);const W={g,doll,st:[],t:0,sv:new T.Vector3(),tk:0};
 const coil=(par,y,r,k)=>{const m=new T.Mesh(TG,k?WHT:BLK);m.scale.set(r,r,r);m.rotation.x=Math.PI/2;m.position.y=y;par.add(m);(W.coils||(W.coils=[])).push(m)};
 [[1.0,.17],[1.09,.175],[1.18,.18],[1.27,.18],[1.36,.175],[1.45,.16]].forEach((a,k)=>coil(doll.g,a[0],a[1],k%2));
 for(const[p,ys,r]of[[doll.L,[-.1,-.26,-.42],.08],[doll.R,[-.1,-.26,-.42],.08],[doll.KL,[-.08,-.22,-.36],.065],[doll.KR,[-.08,-.22,-.36],.065],[doll.AL,[-.08,-.2],.055],[doll.AR,[-.08,-.2],.055],[doll.EL,[-.08,-.2],.048],[doll.ER,[-.08,-.2],.048]])ys.forEach((y,k)=>coil(p,y,r,(k+(p==doll.R||p==doll.KR||p==doll.AR||p==doll.ER))%2));
 if(doll.HG)coil(doll.HG,.04,.07,1);
 const an=[];for(let k=0;k<12;k++){const a=k/12*6.283;an.push([Math.sin(a)*.18,1.32-(k%3)*.12,Math.cos(a)*.14,Math.sin(a),Math.cos(a)])}
 for(const s of[-1,1]){an.push([s*.24,1.5,0,s,0],[s*.25,1.42,.05,s,.3],[s*.12,.92,0,s,0],[s*.1,.88,.06,s,.5],[s*.1,.88,-.06,s,-.5])}
 for(let k=0;k<WS_;k++){const a=an[k%an.length];W.st.push({a:new T.Vector3(a[0],a[1],a[2]),n:new T.Vector3(a[3],0,a[4]).normalize(),len:.55+((k*37)%10)/10*.35,ph:k*1.7,att:0,w:k%2})}
 W.im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({color:0xffffff,roughness:.5,metalness:.3}),WS_*WN);W.im.frustumCulled=false;W.im.instanceMatrix.setUsage(T.DynamicDrawUsage);
 const c0=new T.Color(0x0d0d0f),c1=new T.Color(0xe9e9ea);for(let k=0;k<WS_;k++)for(let j=0;j<WN;j++)W.im.setColorAt(k*WN+j,((k+(j>>1))%2)?c1:c0);
 g.add(W.im);W.pts=Array.from({length:WN+1},()=>new T.Vector3());return W};
C.wireDrop=W=>{if(!W)return;W.doll.g.remove(W.g);for(const m of W.coils||[])if(m.parent)m.parent.remove(m)};
const CZ=new T.Color(0x9ae8ff);
/* vel = velocidade local (x,y,z); foes = [[lx,ly,lz],...] posições locais de inimigos a menos de 6.5 m */
C.wireUpd=(W,dt,vel,foes)=>{W.t+=dt;const t=W.t,k=Math.min(1,dt*6);W.sv.x+=(vel.x-W.sv.x)*k;W.sv.y+=(vel.y-W.sv.y)*k;W.sv.z+=(vel.z-W.sv.z)*k;
 const sv=W.sv,P_=W.pts;let ci=false;
 for(let s=0;s<W.st.length;s++){const S=W.st[s],tg=foes&&foes.length&&(s&1)==0?foes[(s>>1)%foes.length]:null;S.att+=((tg?1:0)-S.att)*Math.min(1,dt*9);
  const seg=S.len/WN,att=S.att;let T0=null;if(tg){T0=S.T||(S.T=new T.Vector3());T0.set(tg[0],tg[1],tg[2])}
  for(let j=0;j<=WN;j++){const p=P_[j],u=j/WN;
   /* fio solto: cai, balança com o movimento */
   let ix=S.a.x+S.n.x*.05*j-sv.x*.028*j*(1+u),iy=S.a.y-j*seg*.88-sv.y*.014*j*j*.3,iz=S.a.z+S.n.z*.05*j-sv.z*.028*j*(1+u);
   ix+=Math.sin(t*1.7+S.ph+j*.7)*.012*j;iz+=Math.cos(t*1.3+S.ph*1.3+j*.6)*.012*j;
   if(att>.01&&T0){const dx=T0.x-S.a.x,dy=T0.y-S.a.y,dz=T0.z-S.a.z,L=Math.hypot(dx,dy,dz)||1,w=Math.sin(u*Math.PI)*(.3+.1*Math.min(L,4))*(.6+.4*Math.sin(t*9+S.ph));
    const p1x=-dz/Math.hypot(dx,dz||1e-3),p1z=dx/Math.hypot(dx,dz||1e-3),s1=Math.sin(t*13+S.ph+j*.9)*w,s2=Math.cos(t*11+S.ph*1.7+j*.8)*w;
    const ax=S.a.x+dx*u+p1x*s1,ay=S.a.y+dy*u+s2,az=S.a.z+dz*u+p1z*s1;ix+=(ax-ix)*att;iy+=(ay-iy)*att;iz+=(az-iz)*att}
   p.set(ix,iy,iz)}
  const th=.02+att*.018;
  for(let j=0;j<WN;j++){const a=P_[j],b=P_[j+1],len=a.distanceTo(b)+.004;Vc.copy(a).add(b).multiplyScalar(.5);if(len>.005){Mx.lookAt(a,b,UP);Qt.setFromRotationMatrix(Mx)}Sc.set(th,th,len);Mx.compose(Vc,Qt,Sc);W.im.setMatrixAt(s*WN+j,Mx);
   if(att>.5&&(Math.sin(t*38+S.ph+j*2)>.2)){W.im.setColorAt(s*WN+j,CZ);ci=true}else if(S.zap){W.im.setColorAt(s*WN+j,((s+(j>>1))%2)?WHT.color:BLK.color);ci=true}}
  S.zap=att>.5}
 W.im.instanceMatrix.needsUpdate=true;if(ci&&W.im.instanceColor)W.im.instanceColor.needsUpdate=true};
/* ---------- uso local ---------- */
let LW=null,lastX=NaN,lastY=0,lastZ=0,zt=0;
const equipped=()=>{const f=FL();return !!f.wire&&!f.wireOff};
C.giveWire=()=>{const f=FL();f.wire=1;f.wireOff=0;C.note('ARMADURA DE FIOS encontrada! Equipada (tecla X liga/desliga)',5500);try{SFX.pickup()}catch(e){}};
addEventListener('keydown',e=>{if(e.code=='KeyX'&&!e.repeat&&typeof on!='undefined'&&on&&e.target.tagName!='INPUT'){const f=FL();if(f.wire){f.wireOff=f.wireOff?0:1;C.note(f.wireOff?'Armadura de Fios desligada':'Armadura de Fios equipada',2000)}}});
const t0=C.tick;C.tick=(t,dt)=>{t0(t,dt);if(!C.ready)return;try{lantern(dt);
 const eq=equipped();if(eq&&!LW)LW=C.wireMake(CHR);if(!eq&&LW){C.wireDrop(LW);LW=null}
 if(LW){const cs=Math.cos(yaw),sn=Math.sin(yaw);let vx=0,vy=0,vz=0;if(lastX==lastX&&dt>0){const dx=(P.x-lastX)/dt,dz=(P.z-lastZ)/dt;vx=dx*cs-dz*sn;vz=dx*sn+dz*cs;vy=(P.y-lastY)/dt}lastX=P.x;lastY=P.y;lastZ=P.z;
  const foes=[],hit=[];for(const c of NC)for(const e of c.en){if(e.hp<=0||Math.abs(e.y-P.y)>4.5)continue;const dx=e.x-P.x,dz=e.z-P.z;if(dx*dx+dz*dz>42){continue}foes.push([dx*cs-dz*sn,e.y+e.h*.6-P.y,dx*sn+dz*cs]);hit.push(e)}
  C.wireUpd(LW,dt,{x:Math.max(-12,Math.min(12,vx)),y:Math.max(-12,Math.min(12,vy)),z:Math.max(-12,Math.min(12,vz))},foes);
  zt-=dt;if(hit.length&&zt<=0){zt=.3;const d=7+((C.S&&C.S.act)||1)*2;for(const e of hit){e.hp-=d;e.ag=1;try{spk(e.x,e.y+e.h*.6,e.z,0x9ae8ff)}catch(_){}}try{SFX.spark&&SFX.spark()}catch(_){}}}
 }catch(e){console.error('gear',e)}};
})();
