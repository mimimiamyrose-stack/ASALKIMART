/* MEGASTRUCTURE · veículos (hovers futuristas e carros velhos) + cenário especial */
(()=>{
const C=CITY,UB=new T.BoxGeometry(1,1,1),UC=new T.CylinderGeometry(1,1,1,12);
const sm={},stdM=(c,m,r)=>sm[c+'_'+m]||(sm[c+'_'+m]=new T.MeshStandardMaterial({color:c,metalness:m==null?.6:m,roughness:r==null?.5:r,flatShading:true}));
const glowM={},gm=c=>glowM[c]||(glowM[c]=new T.MeshBasicMaterial({color:c}));
const bx=(g,m,x,y,z,w,h,d,rx,rz)=>{const o=new T.Mesh(UB,m);o.position.set(x,y,z);o.scale.set(w,h,d);if(rx)o.rotation.x=rx;if(rz)o.rotation.z=rz;g.add(o);return o};
let haloTex=null;const halo=(g,x,y,z,s,c)=>{if(!haloTex)haloTex=C.mats().halo.map;const o=new T.Mesh(new T.PlaneGeometry(s,s),new T.MeshBasicMaterial({map:haloTex,color:c,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.8}));o.position.set(x,y,z);o.rotation.x=-Math.PI/2;g.add(o);return o};
C.mkCar=(kind,col)=>{const g=new T.Group();
 if(kind=='hover'){const cs=col||[0x35e8ff,0xff3ea5,0xffb22e,0x9a6bff,0x5dff9a][Math.random()*5|0];const body=stdM(0x23262c,.8,.3),acc=gm(cs);
  bx(g,body,0,.55,0,1.9,.45,4.4);bx(g,body,0,.85,-.2,1.6,.4,2.4);bx(g,stdM(0x0a1a22,.9,.1),0,1.02,-.1,1.45,.3,2.0);bx(g,body,0,.62,1.9,1.5,.25,1.2,.2);bx(g,body,0,.75,-2.1,2.1,.1,.6);
  for(const s of[-1,1]){bx(g,acc,s*.96,.55,0,.05,.12,4.2);bx(g,body,s*1,.3,1.3,.3,.3,1);bx(g,body,s*1,.3,-1.3,.3,.3,1);bx(g,gm(0xffffff),s*.55,.62,2.52,.4,.12,.05);bx(g,gm(0xff2a2a),s*.7,.8,-2.4,.5,.08,.05)}
  halo(g,0,.12,0,6,cs);g.userData.under=1}
 else{const cs=col||[0x8a4a2a,0x4a5a6a,0x6a6a3a,0x7a2a2a,0x5a5a5e,0x3a5a4a][Math.random()*6|0];const body=stdM(cs,.35,.75);
  bx(g,body,0,.75,0,1.9,.8,4.3);bx(g,body,0,1.35,-.2,1.7,.65,2.3);bx(g,stdM(0x1a2024,.5,.2),0,1.37,-.2,1.72,.4,2.1);bx(g,stdM(0x3a3a3a,.8,.5),0,1.7+.05,-.2,1.5,.08,2.3);bx(g,body,0,.65,2.2,1.7,.3,.3);
  for(const s of[-1,1])for(const z of[-1.35,1.4]){const w=new T.Mesh(UC,stdM(0x111111,.2,.9));w.scale.set(.42,.28,.42);w.rotation.z=Math.PI/2;w.position.set(s*1.0,.42,z);g.add(w)}
  for(const s of[-1,1]){bx(g,gm(0xfff0b0),s*.6,.85,2.2,.35,.25,.05);bx(g,gm(0x8a1a1a),s*.7,.9,-2.17,.4,.22,.05)}halo(g,0,.1,0,3,0xffcc88)}
 g.userData.kind=kind;return g};
const live=[];C.left=[];
C.parkCar=(c,x,z,h,kind)=>{const m=C.mkCar(kind);m.position.set(c.ox+x,kind=='hover'?.5:0,c.oz+z);m.rotation.y=h;c.g.add(m);const ex=Math.abs(Math.sin(h))*2.2+Math.abs(Math.cos(h))*1,ez=Math.abs(Math.cos(h))*2.2+Math.abs(Math.sin(h))*1;
 const b={x0:c.ox+x-ex,x1:c.ox+x+ex,y0:0,y1:1.5,z0:c.oz+z-ez,z1:c.oz+z+ez},v={m,kind,x:c.ox+x,z:c.oz+z,h,v:0,hp:100,box:b,c,parked:1};c.bx.push(b);c.vh.push(v);return v};
C.nearCar=()=>{if(C.drv)return null;let best=null,bd=3.6;const chk=v=>{const d=Math.hypot(v.x-P.x,v.z-P.z);if(d<bd&&Math.abs(P.y)<2){bd=d;best=v}};for(const c of NC)for(const v of c.vh)chk(v);for(const v of C.left)chk(v);return best};
C.enterCar=v=>{if(C.drv||!v)return;const c=v.c;if(c){const i=c.bx.indexOf(v.box);if(i>=0)c.bx.splice(i,1);const j=c.vh.indexOf(v);if(j>=0)c.vh.splice(j,1);c.g.remove(v.m)}const k=C.left.indexOf(v);if(k>=0){C.left.splice(k,1)}
 v.m.position.set(v.x,v.kind=='hover'?.5:0,v.z);sc.add(v.m);v.c=null;v.parked=0;C.drv=v;v.step=0;SFX.door();SFX.engine(v.kind,1);document.body.classList.add('driving');CHR.g.visible=false;C.note('Dirigindo: WASD/joystick · Espaço freia · E sai',4000)};
C.exitCar=()=>{const v=C.drv;if(!v)return;SFX.engine(v.kind,0);const side=[1,-1];let ok=false;for(const s of side){const ex=v.x+Math.cos(v.h)*2.8*s,ez=v.z-Math.sin(v.h)*2.8*s;if(!blk(ex,0,ez,.5)){P.x=ex;P.z=ez;ok=true;break}}if(!ok){P.x=v.x;P.z=v.z+3}P.y=0;P.vy=0;yaw=v.h+Math.PI;
 v.parked=1;v.v=0;const ex=Math.abs(Math.sin(v.h))*2.2+Math.abs(Math.cos(v.h))*1,ez=Math.abs(Math.cos(v.h))*2.2+Math.abs(Math.sin(v.h))*1;v.box={x0:v.x-ex,x1:v.x+ex,y0:0,y1:1.5,z0:v.z-ez,z1:v.z+ez};C.left.push(v);if(C.left.length>8){const o=C.left.shift();sc.remove(o.m)}C.drv=null;SFX.door();document.body.classList.remove('driving');vx=vz=0};
C.driveTick=(dt,t)=>{const v=C.drv;if(!v)return;const S=C.S,mech=1+.07*(S.skills.mecanico||0),hov=v.kind=='hover',maxV=(hov?36:23)*mech,acc=(hov?30:19)*mech;
 let th=(K.KeyW?1:0)-(K.KeyS?1:0)-jy,st=(K.KeyD?1:0)-(K.KeyA?1:0)+jx;th=Math.max(-1,Math.min(1,th));st=Math.max(-1,Math.min(1,st));
 v.v+=th*acc*dt;if(K.Space)v.v*=Math.max(0,1-4*dt);else v.v*=1-Math.min(1,(th?.12:.9)*dt);v.v=Math.max(-maxV*.4,Math.min(maxV,v.v));
 const tr=(hov?2.3:1.8)*Math.min(1,Math.abs(v.v)/5)*Math.sign(v.v||1);v.h-=st*tr*dt;
 let nx=v.x+Math.sin(v.h)*v.v*dt,nz=v.z+Math.cos(v.h)*v.v*dt,R=1.25;
 if(blk(nx,0,nz,R)){if(!blk(nx,0,v.z,R))nz=v.z;else if(!blk(v.x,0,nz,R))nx=v.x;else{nx=v.x;nz=v.z}const imp=Math.abs(v.v);if(imp>4){v.hp-=imp*.5;SFX.hit('metal');SFX.spark();C.shake=Math.min(1,imp/20);if(v.hp<=0){C.note('O carro está destruído — pegue outro!',4000);v.hp=15}}v.v*=-.25}
 v.step=Math.hypot(nx-v.x,nz-v.z);v.x=nx;v.z=nz;P.x=nx;P.z=nz;P.y=0;P.vy=0;vx=vz=0;
 /* atropelar */
 if(Math.abs(v.v)>7)for(const c of NC){for(const n of c.np)if(n.alive!==false&&Math.hypot(n.x-v.x,n.z-v.z)<2.2){n.state='down';n.alive=false;n.hits=99;SFX.hit('flesh');C.addWanted&&C.addWanted(1)}for(const e of c.en)if(e.hp>0&&Math.hypot(e.x-v.x,e.z-v.z)<e.w/2+1.9){e.hp-=Math.abs(v.v)*3;e.ag=1;SFX.hit('metal');v.v*=.7;SFX.spark()}}
 const m=v.m,bob=hov?.5+Math.sin(t*3)*.07:Math.sin(t*14)*.015*Math.min(1,Math.abs(v.v)/10);m.position.set(v.x,bob,v.z);m.rotation.y=v.h;m.rotation.z=-st*Math.min(1,Math.abs(v.v)/20)*.12;m.rotation.x=-th*.03;
 SFX.engineSet(v.v,maxV);
 const fx=Math.sin(v.h),fz=Math.cos(v.h),cd=8.5+Math.abs(v.v)*.08;yaw=v.h+Math.PI;
 cam.position.set(v.x-fx*cd,3.6+Math.abs(v.v)*.04,v.z-fz*cd);cam.lookAt(v.x+fx*4,1.4,v.z+fz*4);cam.fov+=(CFG.fov+Math.abs(v.v)*.35-cam.fov)*.08;cam.updateProjectionMatrix();
 if(C.shake>0){cam.position.x+=(Math.random()-.5)*C.shake*.5;cam.position.y+=(Math.random()-.5)*C.shake*.5;C.shake-=dt*3}
 CHR.g.visible=false;fire=0;wp.style.visibility='hidden';C.drvSpd=Math.abs(v.v)*3.6};
/* ---------- cenário especial ---------- */
C.mkBus=(col)=>{const g=new T.Group(),b=stdM(col||0x9a4a2a,.4,.6),dk=stdM(0x15181c,.6,.5),gl=gm(0xffe2a0);bx(g,b,0,1.6,0,2.7,2.5,10.5);bx(g,stdM(0xcfcfc8,.3,.7),0,2.95,0,2.6,.18,10.2);bx(g,dk,0,.55,0,2.75,.5,10.6);
 for(let i=0;i<6;i++)for(const s of[-1,1]){bx(g,gl,s*1.37,1.95,-3.8+i*1.5,.06,.9,1.1)}bx(g,gm(0xfff2b0),0,2.5,5.28,2.0,.5,.05);bx(g,stdM(0x1a2a2e,.8,.1),0,1.9,5.27,2.4,1.1,.05);
 for(const s of[-1,1])for(const z of[-3.2,3.4]){const w=new T.Mesh(UC,stdM(0x0e0e0e,.2,.9));w.scale.set(.55,.4,.55);w.rotation.z=Math.PI/2;w.position.set(s*1.3,.55,z);g.add(w)}
 for(const s of[-1,1]){bx(g,gm(0xfff6c0),s*.9,1.0,5.3,.35,.25,.06);bx(g,gm(0xff2a2a),s*1,1.0,-5.3,.3,.25,.06)}
 const sg=new T.Mesh(new T.PlaneGeometry(2.2,.5),new T.MeshBasicMaterial({map:C.signTex('LINHA 13  ·  ATERRO','#ffb22e'),transparent:true}));sg.position.set(0,3.2,5.32);g.add(sg);g.userData.kind='bus';return g};
C.stationProps=(c,P)=>{const M=c.M,B=c.B,box=c.box;
 /* marquise */
 box(M.plain,16,5.2,24,16,.35,6,0x3a3e44,0);for(const x of[9,23])for(const z of[21.5,26.5])box(M.metal,x,0,z,.35,5.2,.35,0x2a2c30,1,{ao:1});
 c.glowBox(16,5.0,24,15,.08,5.6,0xffe2b0,1,12);for(let i=0;i<4;i++)box(M.plain,10+i*4,0,26.5,2.4,.5,.7,0x4a4036,1);
 const bus=C.mkBus(0x6a6a52);bus.position.set(c.ox+2.3,0,c.oz+18);bus.rotation.y=0;c.g.add(bus);c.bx.push({x0:c.ox+.9,x1:c.ox+3.7,y0:0,y1:3,z0:c.oz+12.5,z1:c.oz+23.5});
 B.sign(C.SIGNS.indexOf('SAÍDA'),16,6.5,21.2,3,0);B.halo(16,6.5,21.4,5,0x5dff9a,false,.5);B.sign(C.SIGNS.indexOf('VAGAS'),30,3.5,5.2,2.4,0);
 C.addIt(c,16,22,{label:'E: quadro de horários',fn:()=>{C.note('LINHA 13 — Última saída há 4 minutos. Próxima: nunca.',5000)},r:2.4});
 box(M.metal,12,0,24.4,1.6,1.2,.5,0x2a2e36,1);c.glowBox(12,.6,24.62,1.4,.7,.04,0x35e8ff,1,3)};
C.antennaProps=(c,P)=>{const M=c.M,B=c.B;B.cyl(M.metal,22,0,22,.5,70,6,0x6a6e72,{rt:.15});for(let k=1;k<8;k++){B.cyl(M.metal,22,k*8,22,1.4-k*.12,.2,6,0x4a4e52,{cap:false})}c.glowBox(22,70,22,.5,.5,.5,0xff2a2a,1,9);c.box(M.metal,22,0,29,3,1.1,1.2,0x3a3e44,1);c.glowBox(22,.8,28.35,2.4,.4,.04,0xffb22e,1,4);C.addIt(c,22,29,{label:'E: rádio da antena',fn:()=>C.interact('antena_rad'),r:2.8})};
C.liftProps=(c,P)=>{const M=c.M,B=c.B;c.box(M.metal,22,0,35,5,1.2,1.6,0x3a3e44,1);c.glowBox(22,.95,34.18,4,.5,.04,0x35e8ff,1,6);C.addIt(c,22,35,{label:'E: console do elevador',fn:()=>C.interact('elevador_console'),r:3});B.halo(22,.1,22,24,0x35e8ff,true,.35)};
})();
