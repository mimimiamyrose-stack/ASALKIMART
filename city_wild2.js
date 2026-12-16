/* MEGASTRUCTURE · monstros extras: Safeguard, Enxame, Parasita, Mãe-Casulo, Torre, Devorador, Gigante de Cabos, Fantasma de Rede */
(()=>{
const C=CITY,{bx,cy,pv,leg,MT,MK,ANIM,wrap,lp,KINDS}=C.WL,TAU=Math.PI*2;
const SM=(c,m)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:.6,flatShading:true});
MT.pale=SM(0xcfcac0,.1);MT.pale2=SM(0x9d998f,.2);MT.larva=SM(0xb8a58a,.05);MT.egg=new T.MeshBasicMaterial({color:0xd8e08a});
const dum=()=>new T.Group(),snd=k=>{try{SFX.hit(k)}catch(_){}};
Object.assign(KINDS,{
 safeguard:{n:'Safeguard',w:1,h:2.4,hp:120,sp:5.2,dm:14,ty:3,rg:1,xp:40,mi:7,sc:1},
 enxame:{n:'Enxame de Cabos',w:.5,h:.5,hp:14,sp:8.5,dm:4,ty:0,rg:0,xp:3,mi:3,sc:1},
 cria:{n:'Cria de Casulo',w:.55,h:.6,hp:16,sp:7,dm:5,ty:0,rg:0,xp:2,mi:3,sc:1},
 parasita:{n:'Parasita de Teto',w:1.2,h:1.7,hp:90,sp:6,dm:20,ty:0,rg:0,xp:28,mi:5,sc:1},
 mae:{n:'Mãe-Casulo',w:2.4,h:4.6,hp:280,sp:0,dm:8,ty:1,rg:1,xp:60,mi:5,sc:1},
 torre:{n:'Torre Biomecânica',w:1.4,h:3.2,hp:160,sp:0,dm:16,ty:9,rg:1,xp:45,mi:7,sc:1},
 devorador:{n:'Devorador',w:2.4,h:2.2,hp:300,sp:2.4,dm:28,ty:9,rg:0,xp:70,mi:7,sc:1},
 gigante:{n:'Gigante de Cabos',w:3,h:7.5,hp:800,sp:2.4,dm:26,ty:9,rg:0,xp:190,mi:7,sc:1},
 fantasma:{n:'Fantasma de Rede',w:1,h:2.2,hp:80,sp:5.5,dm:15,ty:0,rg:0,xp:34,mi:5,sc:1}});

/* ===== 1. SAFEGUARD: pálido, veloz, mira laser, teleporta atrás de você ===== */
MK.safeguard=()=>{const g=new T.Group(),b=pv(g,0,0,0),X={body:b};
 const tr=X.tr=pv(b,0,1.45,0);bx(tr,MT.pale,0,.2,0,.4,.85,.24);bx(tr,MT.pale2,0,-.32,0,.34,.22,.22);bx(tr,MT.dark,0,.15,.15,.34,.95,.05);
 const hd=X.hd=pv(tr,0,.72,0);bx(hd,MT.pale,0,.12,0,.22,.32,.24);bx(hd,MT.dark,0,.14,-.13,.18,.09,.03);X.ey=bx(hd,MT.red,0,.14,-.15,.06,.06,.03);
 const mkA=s=>{const a=pv(tr,s*.29,.55,0),f=pv(a,0,-.8,0);bx(a,MT.pale,0,-.4,0,.09,.8,.09);bx(f,MT.pale2,0,-.4,0,.08,.8,.08);if(s>0){bx(f,MT.steel,0,-.85,-.2,.1,.1,.6);bx(f,MT.red,0,-.85,-.52,.06,.06,.05)}else bx(f,MT.pale,0,-.85,-.05,.14,.3,.04);return a};
 const aL=mkA(-1),aR=mkA(1);X.tails=[];for(const x of[-.12,.12]){const p=pv(b,x,1.15,.12);bx(p,MT.dark,0,-.5,.05,.12,1,.04);X.tails.push(p)}
 X.legs=[leg(b,-.11,1.05,0,.52,.55,.1,MT.pale,MT.pale2),leg(b,.11,1.05,0,.52,.55,.1,MT.pale,MT.pale2)];
 return{g,lg:[X.legs[0].p1,X.legs[1].p1],am:[aL,aR],x:X}};
ANIM.safeguard=wrap((e,X,dt,t,c,d)=>{
 if(e.tp==null){e.tp=0;e.tpc=t+3}
 if(e.tp==0&&e.ag&&!e.wu&&d>7&&d<32&&t>e.tpc){e.tp=1;e.tt=.14}
 else if(e.tp==1){e.tt-=dt;if(e.tt<=0){for(let k=0;k<8;k++){const a=yaw+(k?(Math.random()-.5)*2.4:0),r=5+Math.random()*2.5,nx=P.x+Math.sin(a)*r,nz=P.z+Math.cos(a)*r;if(!hit({x:nx,y:P.y+1,z:nz})&&!hit({x:nx,y:P.y+.3,z:nz})){e.x=nx;e.z=nz;e.hx=nx;e.hz=nz;break}}e.tp=2;e.tt=.16;e.tpc=t+4+Math.random()*3}}
 else if(e.tp==2){e.tt-=dt;if(e.tt<=0)e.tp=0}
 const k=e.tp==1?Math.max(0,e.tt/.14):e.tp==2?1-Math.max(0,e.tt/.16):1;
 e.m.scale.set(.2+.8*k,1+(1-k)*1.2,.2+.8*k);e.m.position.x=e.x;e.m.position.z=e.z;
 const A=c.mA,rn=c.rn,sw=Math.sin(e.ph),aim=c.wu||c.sa;
 X.legs.forEach((L,i)=>{const s=i?1:-1;L.p1.rotation.x=sw*s*(.55+.5*rn)*A;L.p2.rotation.x=Math.max(0,-Math.cos(e.ph+(i?0:Math.PI)))*A+.2*rn});
 X.body.position.y=Math.abs(sw)*.07*A+Math.sin(t*1.4)*.015;X.body.rotation.x=.08+.22*rn*A;X.tr.rotation.y=sw*.1*A;
 e.am[1].rotation.x=aim?-1.45+c.sa*.3:sw*.8*A*(1+rn)+Math.sin(t*1.2)*.04;e.am[0].rotation.x=aim?-.9:-sw*.8*A*(1+rn)+Math.sin(t*1.2+1)*.04;
 X.ey.scale.set(1+c.wu*3,1+c.wu*3,1);X.hd.rotation.x=aim?0:-.06+Math.sin(t*.8)*.05;X.hd.rotation.y=aim?0:Math.sin(t*.7+e.fy)*.3*(1-A);
 X.tails.forEach((p,i)=>{p.rotation.x=.15+Math.sin(t*3-i)*.12+rn*.6*A})});

/* ===== 2. ENXAME DE CABOS (e crias): pequenos, em grupo, se agarram ===== */
const mkCrit=(s,cl)=>{const g=new T.Group(),X={segs:[],legs:[]},h=X.head=pv(g,0,0,0);
 bx(h,cl[0],0,.22*s,-.12*s,.3*s,.26*s,.3*s);bx(h,MT.red,.07*s,.28*s,-.28*s,.05*s,.05*s,.03*s);bx(h,MT.red,-.07*s,.28*s,-.28*s,.05*s,.05*s,.03*s);
 const m0=pv(h,-.08*s,.16*s,-.27*s),m1=pv(h,.08*s,.16*s,-.27*s);bx(m0,MT.steel,.03*s,0,-.1*s,.04*s,.04*s,.22*s);bx(m1,MT.steel,-.03*s,0,-.1*s,.04*s,.04*s,.22*s);
 for(let i=0;i<3;i++){const sg=pv(g,0,0,.2*s+i*.26*s),k=1-i*.18;bx(sg,i%2?cl[1]:cl[0],0,.2*s*k,0,.26*s*k,.22*s*k,.28*s);
  const L=pv(sg,-.14*s*k,.16*s,0),R=pv(sg,.14*s*k,.16*s,0);bx(L,MT.steel,-.1*s,-.07*s,0,.2*s,.03*s,.03*s,0,.5);bx(R,MT.steel,.1*s,-.07*s,0,.2*s,.03*s,.03*s,0,-.5);X.segs.push(sg);X.legs.push([L,R])}
 return{g,lg:[dum(),dum()],am:[m0,m1],x:X}};
MK.enxame=()=>mkCrit(1,[MT.flesh2,MT.rot]);MK.cria=()=>mkCrit(1.3,[MT.larva,MT.flesh]);
ANIM.enxame=wrap((e,X,dt,t,c,d)=>{const ph=e.ph*1.6,A=.25+c.mA*.75;
 X.segs.forEach((s,i)=>{s.position.x=Math.sin(ph*1.3-i*.9)*.07*A;s.rotation.y=Math.cos(ph*1.3-i*.9)*.3*A;const L=X.legs[i];L[0].rotation.x=Math.sin(ph*2+i*1.7)*.9*c.mA+Math.sin(t*9+i)*.05;L[1].rotation.x=-Math.sin(ph*2+i*1.7)*.9*c.mA});
 X.head.rotation.x=-c.wu*.4+c.sa*.5-c.air*.4;X.head.position.y=Math.abs(Math.sin(ph))*.03*c.mA;
 e.am[0].rotation.y=-.1-c.jw*.9;e.am[1].rotation.y=.1+c.jw*.9;e.am[0].rotation.x=e.am[1].rotation.x=0;
 if(e.par&&(e.par.hp<=0||!e.par.c0.en.includes(e.par)))e.hp=0;
 if(e.kind=='enxame'&&e.ag&&d<1.4){const k=Math.min(1,dt*4);vx-=vx*k;vz-=vz*k}},{min:3,max:9,dur:.4,v:9,h:1.1,cd:1.8});
ANIM.cria=ANIM.enxame;

/* ===== 3. PARASITA DE TETO: pendurado num cabo, cai quando você passa ===== */
MK.parasita=()=>{const g=new T.Group(),b=pv(g,0,0,0),X={body:b,legs:[]};
 X.cab=bx(g,MT.dark,0,50,0,.07,100,.07);
 bx(b,MT.flesh,0,1.0,0,.85,.95,.9);bx(b,MT.flesh2,0,1.55,.05,.6,.3,.6);bx(b,MT.bone,0,1.2,.5,.6,.5,.3);for(let i=-1;i<=1;i++)bx(b,MT.bone2,i*.28,1.05,.46,.1,.7,.1);
 const hd=X.hd=pv(b,0,.95,-.5);bx(hd,MT.bone2,0,0,-.1,.55,.45,.5);const j0=pv(hd,-.15,-.12,-.35),j1=pv(hd,.15,-.12,-.35);bx(j0,MT.steel,.05,0,-.12,.08,.5,.1);bx(j1,MT.steel,-.05,0,-.12,.08,.5,.1);bx(hd,MT.red,.14,.12,-.36,.07,.07,.03);bx(hd,MT.red,-.14,.12,-.36,.07,.07,.03);
 for(let i=0;i<4;i++){const sd=i%2?1:-1,zz=i<2?-.25:.3,P0=pv(b,sd*.4,1.1,zz),K=pv(P0,sd*.7,.35,0);bx(P0,MT.steel,sd*.36,.17,0,.8,.1,.1,0,sd*.45);bx(K,MT.bone2,sd*.1,-.6,0,.09,1.3,.09,0,sd*-.1);bx(K,MT.steel,sd*.15,-1.25,0,.06,.25,.2);X.legs.push({P:P0,K,side:sd,i})}
 return{g,lg:[dum(),dum()],am:[j0,j1],x:X}};
ANIM.parasita=wrap((e,X,dt,t,c,d)=>{
 if(e.dorm){e.ag=0;e.y=6;e.m.position.y=6;e.sp=0;e.mov=false;if((Math.hypot(P.x-e.x,P.z-e.z)<6.5&&Math.abs(P.y)<3)||e.hp<e.hp0){e.dorm=0;e.fl=1;e.ag=1;e.sp=e.sp0;X.cab.visible=false}}
 else if(e.fl&&e.y<=gnd(e.x,e.z,e.y,e.w/2)+.2){e.fl=0;c.ld=.5;if(Math.hypot(P.x-e.x,P.z-e.z)<3.4&&P.y<e.y+2.2){P.hp-=e.dm*1.8;snd('flesh')}}
 c.ld=Math.max(0,(c.ld||0)-dt);
 const A=c.mA,rn=c.rn,a=c.air,H=e.dorm?1:0,F=e.fl?1:0;
 X.legs.forEach(L=>{const tri=L.i%2?0:Math.PI,s=Math.sin(e.ph+tri),lift=Math.max(0,Math.cos(e.ph+tri))*.8*A;L.P.rotation.y=s*.4*A*(L.i<2?1:-1);L.K.rotation.z=L.side*(-(H?2.4:0)+(F?.7:0)-lift-(H||F?0:.1)+(a>.1?.6*a:0)+Math.sin(t*1.3+L.i)*.04)});
 X.body.rotation.z=Math.sin(t*1.1+e.fy)*.08*H;X.body.rotation.x=-.2*a+c.wu*.3;X.body.position.y=-c.ld*.4+Math.abs(Math.sin(e.ph))*.08*A;
 X.hd.rotation.x=H?.5:-c.wu*.3;e.am[0].rotation.z=-(.15+c.jw*.9+(F?.5:0));e.am[1].rotation.z=.15+c.jw*.9+(F?.5:0);e.am[0].rotation.x=e.am[1].rotation.x=0},{min:5,max:13,dur:.6,v:13,h:2.6,cd:3.5});

/* ===== 4. MÃE-CASULO: imóvel, cheia de ovos, solta crias ===== */
MK.mae=()=>{const g=new T.Group(),b=pv(g,0,0,0),X={body:b,eggs:[],legs:[]};
 for(let i=0;i<4;i++)bx(b,i%2?MT.bone:MT.bone2,0,i*.55,0,1.1-i*.08,.6,1.1-i*.08);
 const sac=X.sac=pv(b,0,2.5,0);bx(sac,MT.flesh,0,0,0,2.2,2,1.9);bx(sac,MT.flesh2,0,.9,0,1.6,.6,1.4);bx(sac,MT.flesh,0,-.9,0,1.4,.5,1.2);
 for(let i=0;i<7;i++){const a=i/7*TAU,m=bx(sac,MT.egg,Math.cos(a)*1.05,(i%3-1)*.6,Math.sin(a)*.95,.42,.42,.42);X.eggs.push(m)}
 const hd=X.hd=pv(sac,0,.1,-1.0);bx(hd,MT.bone,0,0,-.1,.9,.7,.6);bx(hd,MT.red,.25,.12,-.42,.1,.1,.04);bx(hd,MT.red,-.25,.12,-.42,.1,.1,.04);bx(hd,MT.dark,0,-.2,-.4,.5,.12,.1);
 X.ov=pv(sac,0,-1.0,-.2);bx(X.ov,MT.steel,0,-.4,-.2,.16,.9,.16);
 for(let i=0;i<4;i++){const sd=i%2?1:-1,p=pv(sac,sd*1.1,.3,i<2?-.5:.5);bx(p,MT.bone2,sd*.5,-.5,0,.18,1.4,.18,0,sd*.5);X.legs.push({p,sd})}
 return{g,lg:[dum(),dum()],am:[dum(),dum()],x:X}};
ANIM.mae=wrap((e,X,dt,t,c,d)=>{
 if(e.ag&&d<32&&t>(e.sc||0)){e.sc=t+3.6;e.kids=e.kids.filter(k=>k.hp>0&&k.c0.en.includes(k));if(e.kids.length<4&&e.c0){const n=1+(Math.random()<.4?1:0);for(let i=0;i<n;i++){const a=Math.random()*TAU,k=C.spawnMon(e.c0,'cria',e.x-e.c0.ox+Math.cos(a)*2.4,e.z-e.c0.oz+Math.sin(a)*2.4);k.par=e;k.ag=1;e.kids.push(k)}e.ob=t+.7}}
 const br=Math.sin(t*1.5),ob=Math.max(0,((e.ob||0)-t)/.7);
 X.sac.scale.set(1+br*.04+ob*.1,1+br*.05,1+br*.04+ob*.1);X.eggs.forEach((m,i)=>{const k=1+Math.sin(t*2.2+i*1.3)*.12+ob*.25;m.scale.set(.42*k,.42*k,.42*k)});
 X.hd.position.z=-1.0+c.wu*.35-c.sa*.4;X.hd.rotation.x=-c.wu*.3+c.sa*.2+Math.sin(t*.8)*.05;X.ov.rotation.x=ob*.9+Math.sin(t*3)*.05;
 X.legs.forEach((L,i)=>{L.p.rotation.z=L.sd*(Math.sin(t*1.1+i)*.06+(c.wu?-.2:0))});X.body.rotation.z=Math.sin(t*.6)*.015});

/* ===== 5. TORRE BIOMECÂNICA: fixa, abre a carapaça e atira projétil lento ===== */
MK.torre=()=>{const g=new T.Group(),X={sh:[]};
 bx(g,MT.steel,0,.25,0,1.9,.5,1.9);cy(g,MT.bone2,0,.9,0,.65,.5,1.0,6);
 for(const s of[-1,1]){const p=pv(g,s*.7,1.3,0);bx(p,MT.bone,s*.2,.45,0,.4,1.1,1.3);X.sh.push({p,s})}
 const hd=X.hd=pv(g,0,.9,0);X.ring=cy(hd,MT.bone2,0,.9,0,.62,.62,.14,8);bx(hd,MT.steel,0,.6,0,.7,.5,.7);X.core=bx(hd,MT.amb,0,.62,-.36,.28,.28,.12);
 X.br=[-1,1].map(s=>{const p=pv(hd,s*.28,.7,-.35);bx(p,MT.dark,0,0,-.5,.14,.14,1.0);bx(p,MT.steel,0,0,-.05,.22,.22,.3);return p});bx(hd,MT.steel,.3,1.2,.2,.05,.7,.05);
 return{g,lg:[dum(),dum()],am:[dum(),dum()],x:X}};
ANIM.torre=wrap((e,X,dt,t,c,d)=>{
 e.up=(e.up||0)+((e.ag&&d<48?1:0)-(e.up||0))*Math.min(1,dt*2.5);
 if(e.ag&&d<45&&e.up>.9&&!e.ch&&t>(e.tcd||0))e.ch=t+.9;
 const chg=e.ch?1-Math.max(0,(e.ch-t)/.9):0;
 if(e.ch&&t>=e.ch){e.ch=0;e.tcd=t+2.8;const v=new T.Vector3(P.x-e.x,P.y+1.1-(e.y+e.h*.8),P.z-e.z);eshot(e,v,13,.5,e.dm);const q=PR[PR.length-1];if(q&&q.m)q.m.scale.set(.2,1.6,.2);e.rc=.35;try{SFX.robShot()}catch(_){}}
 e.rc=Math.max(0,(e.rc||0)-dt);
 X.hd.position.y=lp(-.35,.9,e.up);X.hd.rotation.y=(1-e.up)*Math.sin(t*.7+e.fy)*.7;X.ring.rotation.y=t*(1+3*e.up+chg*6);
 X.sh.forEach(o=>{o.p.rotation.z=-o.s*1.1*e.up});X.core.scale.setScalar(.7+e.up*.3+chg*1.1+Math.sin(t*8)*.05*chg);
 X.br.forEach(p=>{p.position.z=-.35+e.rc*.6;p.rotation.x=-.05*e.up})});

/* ===== 6. DEVORADOR: enterrado, emerge e engole ===== */
MK.devorador=()=>{const g=new T.Group(),b=pv(g,0,0,0),X={body:b,teeth:[],segs:[],legs:[],tg:[]};
 const mo=X.mouth=pv(b,0,1.15,-.6);bx(mo,MT.flesh,0,1.15,0,2.4,.45,.8);bx(mo,MT.flesh,0,-1.15,0,2.4,.45,.8);bx(mo,MT.flesh,1.15,0,0,.45,2.4,.8);bx(mo,MT.flesh,-1.15,0,0,.45,2.4,.8);bx(mo,MT.dark,0,0,.15,1.7,1.7,.3);
 for(let i=0;i<8;i++){const a=i/8*TAU,p=pv(mo,Math.cos(a)*.95,Math.sin(a)*.95,-.2);p.rotation.z=a-Math.PI/2;bx(p,MT.bone,0,-.25,0,.2,.55,.12);X.teeth.push(p)}
 let tp=pv(mo,0,-.2,.2);for(let i=0;i<3;i++){bx(tp,MT.flesh2,0,0,-.2,.3,.16,.5);X.tg.push(tp);tp=pv(tp,0,0,-.45)}
 for(let i=0;i<4;i++){const s=pv(b,0,0,i*1.1),k=1-i*.12;bx(s,i%2?MT.flesh2:MT.flesh,0,.9,.5,1.9*k,1.7*k,1.1);bx(s,MT.bone2,0,1.8*k,.5,1.1*k,.14,.8);X.segs.push(s);for(const sd of[-1,1]){const L=pv(s,sd*.9*k,.5,.5);bx(L,MT.steel,sd*.35,-.1,0,.8,.1,.1,0,sd*.3);X.legs.push(L)}}
 return{g,lg:[dum(),dum()],am:[dum(),dum()],x:X}};
ANIM.devorador=wrap((e,X,dt,t,c,d)=>{
 if(e.bur){e.m.visible=false;e.ag=0;e.sp=0;e.h=.1;e.w=.2;if(d<7.5){e.bur=0;e.m.visible=true;e.h=2.2;e.w=2.4;e.sp=e.sp0;e.ag=1;e.em=0;snd('flesh')}}
 else{e.em=Math.min(1,(e.em||0)+dt*2.2);if(Math.hypot(P.x-e.x,P.z-e.z)>32){e.bur=1;e.m.visible=false;e.sp=0}
  if(d<4.4&&e.em>.9&&t>e.ck&&!e.sw)e.sw=t+.55;
  if(e.sw&&t>=e.sw){e.sw=0;e.ck=t+3.2;e.sn=t+.25;if(d<4.8){P.hp-=e.dm*1.8;P.vy=10;e.vul=t+3;snd('flesh')}}}
 const em=e.em||0,A=c.mA,sn=t<(e.sn||0),wd=!!e.sw,vl=t<(e.vul||0);
 X.body.position.y=lp(-2.4,0,em)+Math.sin(t*1.5)*.04;X.body.rotation.x=lp(.6,0,em)+(vl?.25:0);
 const r=sn?.3:wd?1.15:vl?1.12:.95+Math.sin(t*2)*.03;
 X.teeth.forEach((p,i)=>{const a=i/8*TAU;p.position.set(Math.cos(a)*r,Math.sin(a)*r,-.2)});
 X.tg.forEach((p,i)=>{p.rotation.x=Math.sin(t*4-i*.9)*.3+(vl?.5:0)});X.mouth.rotation.z=t*.15*(1-A)+(wd?Math.sin(t*30)*.06:0);
 X.segs.forEach((s,i)=>{s.position.x=Math.sin(e.ph*1.1-i*.8)*.35*(.3+A);s.rotation.y=Math.cos(e.ph*1.1-i*.8)*.25*A});
 X.legs.forEach((L,i)=>{L.rotation.x=Math.sin(e.ph*2+i)*.6*A})});

/* ===== 7. GIGANTE DE CABOS: chicote que puxa + pancada no chão ===== */
MK.gigante=()=>{const g=new T.Group(),b=pv(g,0,0,0),X={body:b,wh:[],tn:[]};
 const tr=X.tr=pv(b,0,2.5,0);bx(tr,MT.bone2,0,.3,0,1.6,1.7,1.0);bx(tr,MT.steel,0,1.1,0,2.0,.4,1.1);bx(tr,MT.flesh,0,-.6,0,1.0,.5,.7);bx(tr,MT.red,0,.35,-.52,.5,.5,.1);for(let i=0;i<4;i++)bx(tr,MT.bone,0,-.25+i*.35,-.55,1.65,.07,.08);
 const hd=X.hd=pv(tr,0,1.5,-.1);bx(hd,MT.bone,0,0,0,.6,.5,.6);for(const x of[-.18,0,.18])bx(hd,MT.red,x,.04,-.32,.1,.1,.04);X.hair=[];for(let i=0;i<5;i++){const p=pv(hd,(i-2)*.12,.2,.25);bx(p,MT.dark,0,-.5,0,.04,1.0,.04);X.hair.push(p)}
 const mkArm=s=>{const a=pv(tr,s*1.15,.9,0),f=pv(a,0,-1.5,0);bx(a,MT.bone2,0,-.7,0,.5,1.5,.5);bx(a,MT.steel,0,.05,0,.8,.55,.8);bx(f,MT.flesh2,0,-.7,0,.6,1.2,.6);bx(f,MT.bone,0,-1.4,0,.85,.7,.85);X['f'+s]=f;return a};
 const aL=mkArm(-1),aR=mkArm(1);
 for(const s of[-1,1]){let p=pv(tr,s*.7,.5,-.5);const ch=[];for(let k=0;k<7;k++){bx(p,k%2?MT.dark:MT.flesh2,0,-.8,0,.3-k*.03,1.6,.3-k*.03);ch.push(p);p=pv(p,0,-1.6,0)}X.wh.push(ch)}
 for(let i=0;i<3;i++){let p=pv(tr,(i-1)*.6,.7,.6);const ch=[];for(let k=0;k<4;k++){bx(p,MT.flesh,0,-.5,0,.16,1,.16);ch.push(p);p=pv(p,0,-1,0)}X.tn.push(ch)}
 X.legs=[leg(b,-.55,2.4,0,1.2,1.2,.6,MT.bone2,MT.steel),leg(b,.55,2.4,0,1.2,1.2,.6,MT.bone2,MT.steel)];
 g.scale.setScalar(1.4);return{g,lg:[X.legs[0].p1,X.legs[1].p1],am:[aL,aR],x:X}};
ANIM.gigante=wrap((e,X,dt,t,c,d)=>{
 if(e.ck==null){e.ck=t+2;e.wk=t+3;e.ak=0}
 if(!e.ak&&e.ag&&d<40){if(d<6.5&&t>e.ck){e.ak=1;e.aw=t+.75;e.ck=t+3.4}else if(d>5&&d<17&&t>e.wk){e.ak=2;e.aw=t+.65;e.wk=t+4.2}}
 c.wu=e.ak&&t<e.aw?1:0;
 if(e.ak&&t>=e.aw){const dd=Math.hypot(P.x-e.x,P.z-e.z);if(e.ak==1){if(dd<8&&Math.abs(P.y-e.y)<2.2)P.hp-=e.dm*1.2;snd('metal')}else if(dd<18&&dd>.1){P.hp-=e.dm*.7;dvx=(e.x-P.x)/dd*18;dvz=(e.z-P.z)/dd*18;dT=.4;snd('flesh')}e.act=t+.4;e.ako=e.ak;e.ak=0}
 c.sa=t<(e.act||0)?(e.act-t)/.4:0;
 const ph=e.ph,A=c.mA,sw=Math.sin(ph),slam=(e.ak==1&&c.wu)||(e.ako==1&&c.sa>0),whW=e.ak==2&&c.wu,whS=e.ako==2&&c.sa>0;
 X.legs.forEach((L,i)=>{const s=i?1:-1;L.p1.rotation.x=sw*s*.55*A;L.p2.rotation.x=Math.max(0,-Math.cos(ph+(i?0:Math.PI)))*.8*A});
 X.body.position.y=Math.abs(sw)*.12*A+Math.sin(t*1.1)*.02;X.tr.rotation.y=sw*.1*A;X.tr.rotation.x=.08*A+(slam&&c.wu?-.3:0)+(slam&&c.sa?c.sa*.5:0);X.hd.rotation.x=-(slam&&c.wu?.2:0);
 for(let i=0;i<2;i++){const s=i?1:-1,up=slam?(c.wu?-2.7:1.2*c.sa):null,v=up!=null?up:-sw*s*.5*A+Math.sin(t*1.1+i)*.03;e.am[i].rotation.x=lp(e.am[i].rotation.x,v,Math.min(1,dt*14));X['f'+s].rotation.x=up!=null?-.4:-.3}
 X.wh.forEach((ch,ci)=>ch.forEach((p,k)=>{const tg=whS?(k?.04:1.45):whW?(k?-.35:-1.2):(k?.3+Math.sin(t*1.6-k*.6+ci)*.2:.9);p.rotation.x=lp(p.rotation.x,tg,Math.min(1,dt*(whS?28:9)))}));
 X.tn.forEach((ch,ci)=>ch.forEach((p,k)=>{p.rotation.x=.3+Math.sin(t*1.4-k*.8+ci*1.3)*.25+A*.2;p.rotation.z=Math.cos(t*1.1-k*.7+ci)*.2}));
 X.hair.forEach((p,i)=>{p.rotation.x=.2+Math.sin(t*2+i)*.1;p.rotation.z=Math.cos(t*1.7+i)*.1})});

/* ===== 8. FANTASMA DE REDE: quase invisível, só aparece ao atacar ===== */
MK.fantasma=()=>{const g=new T.Group(),X={},o=()=>({transparent:true,opacity:.1,depthWrite:false}),m1=new T.MeshBasicMaterial(Object.assign({color:0x7ffff0},o())),m2=new T.MeshBasicMaterial(Object.assign({color:0xff4ad0},o())),m3=new T.MeshBasicMaterial(Object.assign({color:0xffffff},o()));X.mats=[m1,m2,m3];
 const b=X.body=pv(g,0,.15,0),tr=X.tr=pv(b,0,1.3,0);bx(tr,m1,0,.2,0,.5,.9,.3);bx(tr,m2,0,-.35,0,.38,.5,.26);bx(tr,m1,0,.62,0,.7,.14,.34);
 const hd=X.hd=pv(tr,0,.72,0);bx(hd,m1,0,.12,0,.3,.36,.3);bx(hd,m3,.08,.16,-.16,.07,.07,.03);bx(hd,m3,-.08,.16,-.16,.07,.07,.03);
 const mkA=s=>{const a=pv(tr,s*.4,.6,0),f=pv(a,0,-.9,0);bx(a,m1,0,-.45,0,.1,.9,.1);bx(f,m2,0,-.5,0,.08,1,.08);bx(f,m3,0,-1.05,-.1,.2,.3,.04);return a};
 const aL=mkA(-1),aR=mkA(1);X.tn=[];for(let i=0;i<5;i++){let p=pv(tr,(i-2)*.13,-.6,0);const ch=[];for(let k=0;k<3;k++){bx(p,k%2?m2:m1,0,-.3,0,.12-k*.03,.6,.1);ch.push(p);p=pv(p,0,-.6,0)}X.tn.push(ch)}
 return{g,lg:[dum(),dum()],am:[aL,aR],x:X}};
ANIM.fantasma=wrap((e,X,dt,t,c,d)=>{
 if(e.pl==null){e.pl=e.hp;e.vo=0}if(e.hp<e.pl)e.fv=t+1.3;e.pl=e.hp;
 const att=c.wu||c.sa,vis=att?.85:(t<(e.fv||0)?.6:(d<9?.14+.1*Math.sin(t*9):.04));
 e.vo+=(vis-e.vo)*Math.min(1,dt*(att?20:3));X.mats.forEach((m,i)=>{m.opacity=e.vo*(i==1?.8:1)});e.m.visible=e.vo>.02;
 if(Math.random()<.04*(1+att*5))e.gj=t+.08;const j=t<(e.gj||0)?1:0;X.body.position.x=j*(Math.random()-.5)*.35;X.tr.scale.set(1+j*.3,1-j*.1,1+j*.3);
 const A=c.mA,rn=c.rn,sw=Math.sin(e.ph);
 X.body.position.y=.15+Math.sin(t*2)*.12+Math.abs(sw)*.05*A;X.body.rotation.x=.1*A+.3*rn*A;X.tr.rotation.y=sw*.12*A;
 e.am[0].rotation.x=att?-1.2-c.sa*.6:-sw*.5*A*(1+rn)+Math.sin(t*1.3)*.08;e.am[1].rotation.x=att?-1.4+c.sa*.9:sw*.5*A*(1+rn)+Math.sin(t*1.3+1)*.08;
 X.tn.forEach((ch,i)=>ch.forEach((p,k)=>{p.rotation.x=Math.sin(t*(2.5+A*3)-k*.9+i)*.3+(.25+rn*.5)*A;p.rotation.z=Math.cos(t*2-k*.8+i*1.4)*.25}))});

/* ===== integração: pontos de partida, grupos e sorteio ===== */
const INIT={parasita(e){e.y=6;e.dorm=1;e.hp0=e.hp;e.sp0=e.sp;e.sp=0;e.wt=1e9},torre(e){e.wt=1e9;e.tcd=0;e.up=0},mae(e){e.wt=1e9;e.kids=[];e.sc=0},
 devorador(e){e.bur=1;e.sp0=e.sp;e.sp=0;e.wt=1e9;e.m.visible=false;e.h=.1;e.w=.2;e.em=0;e.ck=0}};
const sp0=C.spawnMon;C.spawnMon=(c,k,x,z)=>{const e=sp0(c,k,x,z);e.c0=c;if(INIT[k])INIT[k](e);return e};
C.wildPool=(pool,dist,r)=>{pool.push('enxame','parasita','devorador');if(dist>=2)pool.push('safeguard','fantasma','torre');if(dist>=3)pool.push('mae');if(dist>=4&&r()<.35)pool.push('gigante');return pool};
C.wildN=(k,r)=>k=='enxame'?3+(r()*2|0):k=='safeguard'?1+(r()<.3?1:0):k=='parasita'?1:(k=='mae'||k=='torre'||k=='devorador'||k=='gigante'||k=='fantasma')?1:0;
})();
