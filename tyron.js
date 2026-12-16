/* MEGASTRUCTURE · TYRON, a Armadura Negra — tirano dono da cidade, no Palácio Negro (célula ao norte da Rodoviária).
   Modelo, poses, panos, bala roxa com raios, faíscas e anéis portados 1:1 do visualizador "Armadura Negra".
   Ataque 1: tiro básico, 28 de dano, recarga 4 s.  Ataque 2: tiro grande ajoelhado, 50 de dano, recarga 10 s. */
(()=>{
const C=CITY,T=THREE;
if(!C||!C.WL||!C.plan||!C.gen)return;
const PX=0,PZ=-1,KEYF='tyronDead',SC=1.2,HP=8000,RES=.5,DMG1=28,DMG2=50,CD1=4,CD2=10,ELEV=240,DMB=30,DMS=40,CDM=5;
const {MK,ANIM,KINDS}=C.WL;
KINDS.tyron={n:'Tyron, o Tirano',w:1.5,h:2.23,hp:HP,sp:0,dm:DMG1,ty:4,rg:1,xp:3500,mi:0,sc:1};

/* ================= MODELO (idêntico ao visualizador) ================= */
const GC={},gb=(w,h,d)=>{const k=w+','+h+','+d;return GC[k]||(GC[k]=new T.BoxGeometry(w,h,d))};
const MC={},M=c=>MC[c]||(MC[c]=new T.MeshStandardMaterial({color:c,roughness:.7,metalness:.2}));
const grp=(p,x,y,z)=>{const o=new T.Group();o.position.set(x,y,z);p.add(o);return o};
const box=(p,w,h,d,x,y,z,c)=>{const m=new T.Mesh(gb(w,h,d),M(c));m.position.set(x,y,z);p.add(m);return m};
const BM=new T.MeshStandardMaterial({color:0x121217,roughness:.4,metalness:.55,flatShading:true}),B2=new T.MeshStandardMaterial({color:0x2c2c36,roughness:.5,metalness:.5,flatShading:true}),
CLO=new T.MeshStandardMaterial({color:0x0b0b0d,roughness:.95,metalness:0,flatShading:true,side:2}),EYE=new T.MeshBasicMaterial({color:0xffffff}),VIS=new T.MeshBasicMaterial({color:0x020203});
const place=(o,p,x,y,z,rx,ry,rz)=>{o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);p.add(o);return o};
const bx=(p,w,h,d,x,y,z,m,rx,ry,rz)=>place(new T.Mesh(gb(w,h,d),m||BM),p,x,y,z,rx,ry,rz),
 cn=(p,r,h,s,x,y,z,m,rx,ry,rz)=>place(new T.Mesh(new T.ConeGeometry(r,h,s),m||BM),p,x,y,z,rx,ry,rz),
 ba=(p,r,x,y,z,m)=>place(new T.Mesh(new T.SphereGeometry(r,8,6),m),p,x,y,z);
const CL=0x14141a;
function mkTyron(){
 const g=new T.Group(),G=new T.Group();G.scale.setScalar(SC);g.add(G);const D={};
 box(G,.36,.5,.2,0,1.2,0,CL);box(G,.3,.2,.18,0,.95,0,CL);D.HG=grp(G,0,1.5,0);box(D.HG,.22,.24,.22,0,.16,0,CL);
 D.L=grp(G,-.1,.92,0);D.R=grp(G,.1,.92,0);D.KL=grp(D.L,0,-.45,0);D.KR=grp(D.R,0,-.45,0);
 for(const[a,b]of[[D.L,D.KL],[D.R,D.KR]]){box(a,.15,.45,.16,0,-.225,0,CL);box(b,.13,.45,.14,0,-.225,0,CL)}
 D.AL=grp(G,-.26,1.43,0);D.AR=grp(G,.26,1.43,0);D.EL=grp(D.AL,0,-.3,0);D.ER=grp(D.AR,0,-.3,0);
 for(const[a,b]of[[D.AL,D.EL],[D.AR,D.ER]]){box(a,.11,.3,.11,0,-.15,0,CL);box(b,.1,.3,.1,0,-.15,0,CL)}
 D.AR.children.forEach(c=>c.visible=false);
 /* tronco */
 bx(G,.58,.44,.4,0,1.28,0);bx(G,.42,.17,.42,0,1.48,0,B2);bx(G,.46,.3,.34,0,1.52,.2,BM,.35);
 for(let i=0;i<3;i++)bx(G,.44-i*.04,.09,.32,0,1.06-i*.09,0,B2);bx(G,.52,.18,.34,0,.9,0);bx(G,.14,.3,.3,-.29,.86,0);bx(G,.14,.3,.3,.29,.86,0);
 bx(G,.52,.5,.12,0,1.24,.25);for(let i=0;i<5;i++)cn(G,.05,.3,4,0,1.55-i*.12,.32,BM,1.1);for(const x of[-.13,.13])bx(G,.04,.3,.04,x,1.28,-.21,B2);
 /* capacete */
 const H=D.HG;bx(H,.36,.38,.36,0,.16,0);bx(H,.3,.13,.14,0,.01,-.16,B2);bx(H,.34,.17,.04,0,.18,-.185,VIS);bx(H,.07,.08,.34,0,.37,0,B2);
 for(const x of[-.075,.075])for(const y of[.225,.155])ba(H,.02,x,y,-.2,EYE);
 for(const x of[-.1,-.05,0,.05,.1])cn(H,.024,.13,4,x,-.08,-.19,B2,Math.PI);
 cn(H,.07,.58,5,0,.38,.36,BM,1.2);cn(H,.045,.38,5,-.1,.34,.3,BM,1.3,0,.35);cn(H,.045,.38,5,.1,.34,.3,BM,1.3,0,-.35);for(const s of[-1,1])cn(H,.04,.26,4,s*.19,.36,0,BM,0,0,-s*.6);
 /* braço esquerdo */
 {const A=D.AL,E=D.EL;bx(A,.34,.2,.34,0,.04,0);cn(A,.06,.26,4,-.16,.14,0,BM,0,0,.9);cn(A,.05,.2,4,-.12,.16,.1,BM,0,0,.6);bx(A,.2,.3,.2,0,-.15,0);bx(E,.21,.3,.21,0,-.15,0);cn(E,.04,.16,4,0,-.02,.13,B2,1.57);cn(E,.035,.14,4,-.12,-.1,0,B2,0,0,1.57);
  for(const x of[-.06,-.02,.02,.06])cn(E,.028,.22,4,x,-.4,-.04,BM,Math.PI)}
 /* braço direito = canhão gigante */
 const A=D.AR;bx(A,.34,.2,.36,0,.04,0);cn(A,.06,.28,4,.16,.14,0,BM,0,0,-.9);cn(A,.05,.2,4,.12,.16,.1,BM,0,0,-.6);
 bx(A,.28,.58,.3,0,-.32,0);bx(A,.16,.3,.12,0,-.22,.2,B2);bx(A,.06,.5,.06,0,-.55,-.19,B2);bx(A,.08,.08,.14,0,-.55,-.27,B2);
 bx(A,.12,1.3,.12,0,-1.25,0);for(let i=0;i<6;i++)bx(A,.2,.06,.2,0,-.82-i*.18,0,B2);bx(A,.1,.7,.1,0,-1.2,-.1,B2);
 bx(A,.26,.28,.26,0,-1.95,0);for(const x of[-.15,.15])bx(A,.06,.22,.2,x,-1.95,0,B2);
 cn(A,.04,.36,4,0,-.66,.24,BM,3.0);cn(A,.035,.28,4,.14,-.52,.12,BM,3.0,0,-.3);cn(A,.035,.28,4,-.14,-.52,.12,BM,3.0,0,.3);
 const MZ=new T.Object3D();MZ.position.set(0,-2.12,0);A.add(MZ);
 /* pernas */
 for(const[L,K,s]of[[D.L,D.KL,-1],[D.R,D.KR,1]]){bx(L,.24,.38,.26,0,-.22,0);bx(L,.07,.3,.18,s*.14,-.22,0,B2);
  bx(K,.25,.17,.27,0,-.02,-.05);cn(K,.06,.22,4,0,0,-.22,BM,-1.57);bx(K,.2,.36,.21,0,-.27,.02);bx(K,.2,.12,.06,0,-.2,.14,B2);
  bx(K,.15,.12,.17,0,-.45,.03,B2);cn(K,.05,.26,4,0,-.4,.17,BM,2.1);bx(K,.26,.09,.3,0,-.5,-.1);
  for(const x of[-.09,0,.09]){cn(K,.04,.24,4,x,-.5,-.3,BM,-1.45);bx(K,.06,.06,.12,x,-.48,-.22,B2)}}
 /* panos pretos */
 const CLS=[];function cloth(par,x,y,z,n,w,len,ry,ph,k){let p=par;const S=[];for(let j=0;j<n;j++){const q=new T.Group();if(j)q.position.y=-len;else{q.position.set(x,y,z);q.rotation.y=ry}p.add(q);const m=new T.Mesh(gb(w*(1-j*.13),len*1.04,.012),CLO);m.position.y=-len/2;q.add(m);S.push({g:q,a:0,v:0});p=q}CLS.push({S,ph,k:k||1})}
 for(let i=0;i<8;i++){const a=i/8*6.283;cloth(G,Math.sin(a)*.25,.95,Math.cos(a)*.21,4,.16,.2,a,i*1.3,1)}
 for(let i=0;i<4;i++)cloth(G,-.21+i*.14,1.62,.27,5,.14,.26,0,i*.9+3,1.15);
 for(const[q,s]of[[D.AL,-1],[D.AR,1]]){cloth(q,s*.14,-.02,.12,4,.15,.2,0,s+2,1.2);cloth(q,s*.15,-.02,-.12,3,.13,.18,0,s+4,1)}
 cloth(D.EL,0,-.05,.12,3,.12,.14,0,7,1);cloth(D.HG,0,.04,.19,4,.14,.2,0,5,1.2);
 const dm=()=>new T.Group();
 return{g,lg:[dm(),dm()],am:[dm(),dm()],x:{D,G,MZ,CLS}}}
MK.tyron=mkTyron;

/* ================= EFEITOS: faíscas, raios, anéis, bala roxa ================= */
let FX=null;
const NS=420,NA=5,NG=6,NBUL=3;
function haloTex(){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)}
function ensureFX(){
 if(FX)return FX;
 const sg=new T.BufferGeometry(),sP=new Float32Array(NS*6),sC=new Float32Array(NS*6);sg.setAttribute('position',new T.BufferAttribute(sP,3));sg.setAttribute('color',new T.BufferAttribute(sC,3));
 const sl=new T.LineSegments(sg,new T.LineBasicMaterial({vertexColors:true,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));sl.frustumCulled=false;sc.add(sl);
 const SP=[];for(let i=0;i<NS;i++)SP.push({p:new T.Vector3(),v:new T.Vector3(),l:0,m:1,c:[.7,.3,1]});
 const rings=[];for(let i=0;i<3;i++){const r=new T.Mesh(new T.RingGeometry(.12,.17,24),new T.MeshBasicMaterial({color:0xc08cff,transparent:true,side:2,blending:T.AdditiveBlending,depthWrite:false}));r.visible=false;r.userData={t:1,s:1};sc.add(r);rings.push(r)}
 const ht=haloTex(),mkSpr=col=>{const s=new T.Sprite(new T.SpriteMaterial({map:ht,color:col,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));s.visible=false;sc.add(s);return s};
 const bl=[];
 for(let i=0;i<NBUL;i++){
  const BG=new T.Group(),core=new T.Mesh(new T.IcosahedronGeometry(.09,1),new T.MeshBasicMaterial({color:0xf0dcff})),shell=new T.Mesh(new T.IcosahedronGeometry(.17,1),new T.MeshBasicMaterial({color:0x9a40ff,transparent:true,opacity:.45,blending:T.AdditiveBlending,depthWrite:false}));
  BG.add(core,shell);BG.visible=false;sc.add(BG);
  const ag=new T.BufferGeometry(),aP=new Float32Array(NA*NG*6);ag.setAttribute('position',new T.BufferAttribute(aP,3));
  const arcs=new T.LineSegments(ag,new T.LineBasicMaterial({color:0xe2c4ff,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));arcs.frustumCulled=false;arcs.visible=false;sc.add(arcs);
  bl.push({on:0,p:new T.Vector3(),d:new T.Vector3(),s:1,tr:0,L:70,big:0,dm:0,BG,arcs,ag,aP,glow:mkSpr(0xa050ff)})}
 FX={sg,sP,sC,sl,SP,rings,bl,mz:mkSpr(0xb070ff),mzI:0};
 return FX}
const emit=(p,d,n,spr,spd)=>{const F=ensureFX();let k=0;for(const s of F.SP){if(s.l>0)continue;s.p.copy(p);s.v.set(d.x+(Math.random()-.5)*spr*2,d.y+(Math.random()-.5)*spr*2,d.z+(Math.random()-.5)*spr*2).multiplyScalar(spd*(.4+Math.random()*.8));s.m=s.l=.25+Math.random()*.5;s.c=Math.random()<.3?[1,.85,1]:[.72,.32,1];if(++k>=n)break}};
const ring=(p,d,s)=>{const F=ensureFX(),r=F.rings.find(x=>!x.visible)||F.rings[0];r.position.copy(p);r.lookAt(p.clone().add(d));r.userData={t:0,s};r.visible=true};
const v1=new T.Vector3(),v2=new T.Vector3(),q1=new T.Quaternion(),VZERO=new T.Vector3();
function fxUpdate(dt,t){
 if(!FX)return;const{SP,sP,sC,sg,rings,bl}=FX;let alive=0;
 for(let i=0;i<NS;i++){const s=SP[i],o=i*6;if(s.l>0){alive++;s.l-=dt;s.v.y-=5*dt;s.p.addScaledVector(s.v,dt);const f=Math.max(0,s.l/s.m);sP[o]=s.p.x;sP[o+1]=s.p.y;sP[o+2]=s.p.z;sP[o+3]=s.p.x-s.v.x*.05;sP[o+4]=s.p.y-s.v.y*.05;sP[o+5]=s.p.z-s.v.z*.05;
  sC[o]=sC[o+3]=s.c[0]*f;sC[o+1]=sC[o+4]=s.c[1]*f;sC[o+2]=sC[o+5]=s.c[2]*f}else{for(let j=0;j<6;j++)sC[o+j]=0}}
 FX.sl.visible=alive>0;if(alive){sg.attributes.position.needsUpdate=sg.attributes.color.needsUpdate=true}
 for(const r of rings)if(r.visible){const u=r.userData;u.t+=dt*2.2;r.scale.setScalar(u.s*(1+u.t*7));r.material.opacity=Math.max(0,1-u.t);if(u.t>=1)r.visible=false}
 FX.mzI*=Math.exp(-dt*18);const mz=FX.mz;mz.visible=FX.mzI>.05;if(mz.visible){mz.material.opacity=Math.min(1,FX.mzI/5);mz.scale.setScalar(2+FX.mzI*.5)}}
/* ================= balas ================= */
function bulletsUpdate(dt,t){
 if(!FX)return;
 for(const b of FX.bl){
  if(!b.on){b.BG.visible=false;b.arcs.visible=false;b.glow.visible=false;continue}
  let rem=28*dt,dead=0,hitP=0;
  while(rem>0&&!dead){const s=Math.min(.4,rem);rem-=s;b.p.addScaledVector(b.d,s);b.tr+=s;
   if(hit(b.p)){dead=1;break}
   const R_=b.big?1.7:1;if(!C.dying&&Math.hypot(b.p.x-P.x,b.p.z-P.z)<R_&&b.p.y>P.y-.3&&b.p.y<P.y+2.1){dead=1;hitP=1;break}
   if(b.tr>=b.L){dead=1;break}}
  b.BG.position.copy(b.p);b.BG.visible=true;b.BG.scale.setScalar(b.s*(1+Math.sin(t*50)*.12));
  b.glow.visible=true;b.glow.position.copy(b.p);b.glow.scale.setScalar(2.6*b.s);b.glow.material.opacity=.55;
  emit(b.p,v2.copy(b.d).multiplyScalar(-.3),2,.6,1.8);b.arcs.visible=true;let o=0;const aP=b.aP;
  for(let a=0;a<NA;a++){let x=b.p.x,y=b.p.y,z=b.p.z;const rx=Math.random()-.5-b.d.x*.9,ry=Math.random()-.5-b.d.y*.9,rz=Math.random()-.5-b.d.z*.9,L=.14*b.s;
   for(let j=0;j<NG;j++){const nx=x+rx*L+(Math.random()-.5)*L*.8,ny=y+ry*L+(Math.random()-.5)*L*.8,nz=z+rz*L+(Math.random()-.5)*L*.8;aP[o++]=x;aP[o++]=y;aP[o++]=z;aP[o++]=nx;aP[o++]=ny;aP[o++]=nz;x=nx;y=ny;z=nz}}
  b.ag.attributes.position.needsUpdate=true;
  if(dead){b.on=0;b.BG.visible=false;b.arcs.visible=false;b.glow.visible=false;
   emit(b.p,VZERO,b.s>1?150:80,1,b.s>1?8:6);ring(b.p,v2.copy(b.d).negate(),b.s*1.3);FX.mzI=0;
   try{SFX.hit('metal')}catch(e){}
   if(hitP){P.hp-=b.dm;if(b.big){dT=.22;dvx=b.d.x*16;dvz=b.d.z*16}onHurtPlayer(b.big)}}}}

/* ================= VOZ (voz masculina grave do aparelho; legenda sempre aparece) ================= */
const SY=typeof speechSynthesis!='undefined';let VZ=null,vzTried=0;
const FEM=/(female|fem[ií]nin|maria|luciana|francisca|vit[oó]ria|fernanda|camila|helena|in[eê]s|raquel|joana|amelie|afs)/i,MAL=/(male|masc|homem|ricardo|felipe|ant[oô]nio|jorge|lucas|daniel|thiago|diego|marcos|paulo|ptd|pte)/i;
function pickV(){vzTried=1;try{const vs=speechSynthesis.getVoices();if(!vs.length){vzTried=0;return}const pt=vs.filter(v=>/^pt/i.test(v.lang)||/portug/i.test(v.name));let best=null,bs=-99;
 for(const v of pt){const n=v.name+' '+(v.voiceURI||'');let s=0;if(/pt[-_]BR/i.test(v.lang))s+=4;if(MAL.test(n))s+=6;if(FEM.test(n))s-=8;if(/network|neural|natural|online|premium|enhanced/i.test(n))s+=2;if(v.localService===false)s+=1;if(s>bs){bs=s;best=v}}VZ=best}catch(e){}}
if(SY){try{speechSynthesis.onvoiceschanged=()=>{vzTried=0;VZ=null}}catch(e){}}
let subEl=null,subT=0,barEl=null,barF=null,barN=null,vNext=0;
function mkUI(){if(subEl)return;
 subEl=document.createElement('div');subEl.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 34%);z-index:9;max-width:84vw;text-align:center;font:bold 15px monospace;color:#f2e8ff;text-shadow:0 0 6px #000,0 0 3px #000,0 0 14px #7a2cff;pointer-events:none;opacity:0;transition:opacity .35s;padding:4px 10px;background:linear-gradient(90deg,transparent,#000a,transparent)';document.body.appendChild(subEl);
 barEl=document.createElement('div');barEl.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 10px);width:min(70vw,420px);z-index:9;pointer-events:none;display:none;text-align:center;font:bold 12px monospace;letter-spacing:2px;color:#d9c2ff;text-shadow:0 0 4px #000';
 barN=document.createElement('div');barN.textContent='TYRON · O TIRANO DA CIDADE';barEl.appendChild(barN);const bo=document.createElement('div');bo.style.cssText='margin-top:4px;height:10px;border:1px solid #b05cff;background:#000b;box-shadow:0 0 10px #7a2cff88';barF=document.createElement('div');barF.style.cssText='height:100%;width:100%;background:linear-gradient(90deg,#5a1aa8,#b05cff)';bo.appendChild(barF);barEl.appendChild(bo);document.body.appendChild(barEl)}
function sub(txt){mkUI();subEl.innerHTML='<span style="color:#b05cff">TYRON:</span> '+txt;subEl.style.opacity=1;clearTimeout(subT);subT=setTimeout(()=>{subEl.style.opacity=0},1800+txt.length*60)}
function say(txt,o){o=o||{};const n=performance.now();if(!o.f&&n<vNext)return;vNext=n+(o.gap||6500);sub(txt);
 if(!SY||C.voiceOn===false)return;
 setTimeout(()=>{try{if(!vzTried)pickV();speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt.replace(/\.\.\./g,', '));u.lang='pt-BR';if(VZ)u.voice=VZ;u.pitch=.82+Math.random()*.1;u.rate=.97+Math.random()*.06;u.volume=1;speechSynthesis.speak(u)}catch(e){}},50)}
const rp=a=>a[Math.random()*a.length|0];
const L_INTRO=['Então... um verme entra no palácio de Tyron.','Ajoelhe-se. Esta cidade é minha. Cada tijolo, cada alma.','Você ousa pisar no meu chão? Será sua última ousadia.'],
 L_A1=['Sinta o peso da minha lei!','Saia da minha frente!','Cai, verme!','Ninguém foge de Tyron.'],
 L_A2=['Ajoelhe-se... e morra!','Contemple o seu fim!','Esta cidade inteira treme por mim!'],
 L_HIT=['Fraco.','Patético.','Ouvi falar de heróis. Todos sangram igual.','Levante-se. Quero ver mais.'],
 L_HURT=['Você me fere? Que ousadia!','Impressionante... para um inseto.','Continue. Será mais doce quando eu esmagar você.'],
 L_66=['Chega de brincadeira.'],L_33=['Eu sou Tyron! O dono desta cidade!'],L_10=['Impossível... eu não posso cair!'],
 L_DEAD=['Esta cidade... era minha...'],L_WIN=['Mais um aos meus pés.'];

/* ================= IA / ANIMAÇÃO ================= */
const sm=(a,b,t)=>{t=Math.min(1,Math.max(0,(t-a)/(b-a)));return t*t*(3-2*t)},lp=(a,b,t)=>a+(b-a)*t,GB=1.05;
const L_BASH=['Sinta o peso da minha arma!','Esmagado!','Saia do meu caminho!'],L_DASH=['Não adianta correr!','Rápido demais pra você!','Te peguei!'],L_SLAM=['Que os céus caiam!','Tremam!','Sinta o chão rachar!'];
function onHurtPlayer(big){const e=BOSS();if(!e)return;if(Math.random()<(big?.8:.45))say(rp(L_HIT),{gap:7000})}
function BOSS(){for(const c of NC)for(const e of c.en)if(e.tyron)return e;return null}
const AXc=PX*44+22,AZc=PZ*44+22;
function mkZ(t){return{ph:0,cyc:0,atk:0,fired:0,kick:0,py:0,pey:0,st:'idle',u:0,cd:{bash:0,dash:0,slam:0,s1:t+1,s2:t+4},gap:0,seen:0,lh:1,hurt:0,sw:0,sd:1,imp:0,idleT:0,k:0,fy:0,won:0,fast:0,dir:null}}
/* dano no jogador com empurrão */
function hurtP(dm,kx,kz,kb,big){if(C.dying)return;P.hp-=dm;const L=Math.hypot(kx,kz)||1;dT=.2+kb*.006;dvx=kx/L*kb;dvz=kz/L*kb;onHurtPlayer(big)}
function walkE(e,ax,az,v,dt){const L=Math.hypot(ax,az)||1,s=v*dt,n=Math.max(1,Math.ceil(s/.7));for(let i=0;i<n;i++)mv(e,ax/L*s/n,az/L*s/n,e.w/2);e.x=Math.max(AXc-59,Math.min(AXc+59,e.x));e.z=Math.max(AZc-59,Math.min(AZc+59,e.z))}
const face=(e,x,z)=>{e.m.rotation.y=Math.atan2(-x,-z)};
function fire(e,Z,big,t){const F=ensureFX(),b=F.bl.find(x=>!x.on)||F.bl[0],R=e.R.x;R.G.updateMatrixWorld(true);R.MZ.getWorldPosition(v1);
 b.d.set(P.x-v1.x,P.y+1.15-v1.y,P.z-v1.z).normalize();b.p.copy(v1);b.s=big?2.2:1;b.tr=0;b.L=95;b.big=big;b.dm=big?DMG2:DMG1;b.on=1;
 emit(v1,b.d,big?160:80,big?.55:.4,big?10:7);emit(v1,v2.copy(b.d).negate(),20,.5,3);F.mzI=big?7:4;F.mz.position.copy(v1);ring(v1,b.d,big?1.6:1);
 try{big?(SFX.robShot(),SFX.robMelee()):SFX.robLaser()}catch(x){}
 if(big){Z.cd.s2=t+CD2;Z.cd.s1=Math.max(Z.cd.s1,t+2.4)}else Z.cd.s1=t+CD1;
 Z.kick=1}
/* ---- rachaduras e blocos do chão ---- */
const CKS=[],DBR=[];let DBM=null;
function mkCracks(x,y,z){const n=13,pos=[],gpos=[],idx=[],gi=[];let vi=0,gv=0;
 for(let k=0;k<n;k++){let px=x,pz=z,a=k/n*6.283+(Math.random()-.5)*.3;const segs=4+(Math.random()*4|0);
  for(let j=0;j<segs;j++){const L=1.3+Math.random()*1.6,a2=a+(Math.random()-.5)*.8,nx=px+Math.cos(a2)*L,nz=pz+Math.sin(a2)*L,w=Math.max(.05,.3*(1-j/segs)),ux=-Math.sin(a2),uz=Math.cos(a2);
   for(const[W,P_,I,o]of[[w,pos,idx,0],[w*2.4,gpos,gi,1]]){const b=P_.length/3;P_.push(px-ux*W,y,pz-uz*W,px+ux*W,y,pz+uz*W,nx+ux*W*.8,y,nz+uz*W*.8,nx-ux*W*.8,y,nz-uz*W*.8);I.push(b,b+2,b+1,b,b+3,b+2)}
   if(Math.random()<.22&&j>0){const a3=a2+(Math.random()<.5?1:-1)*(.7+Math.random()*.5),L3=1+Math.random()*1.4,bx2=px+Math.cos(a3)*L3,bz2=pz+Math.sin(a3)*L3,u3=-Math.sin(a3),v3=Math.cos(a3),w3=.07;const b=pos.length/3;pos.push(px-u3*w3,y,pz-v3*w3,px+u3*w3,y,pz+v3*w3,bx2+u3*w3,y,bz2+v3*w3,bx2-u3*w3,y,bz2-v3*w3);idx.push(b,b+2,b+1,b,b+3,b+2)}
   px=nx;pz=nz;a=a2}}
 const mk=(P_,I,mat,dy)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(P_),3));g.setIndex(I);const m=new T.Mesh(g,mat);m.position.y=dy;m.frustumCulled=false;m.renderOrder=2;return m};
 const grp=new T.Group(),m1=new T.MeshBasicMaterial({color:0x030304,transparent:true,depthWrite:false,side:2}),m2=new T.MeshBasicMaterial({color:0xb05cff,transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false,side:2});
 grp.add(mk(gpos,gi,m2,.03),mk(pos,idx,m1,.05));
 const cr=new T.Mesh(new T.CircleGeometry(3.4,24),new T.MeshBasicMaterial({color:0x020203,transparent:true,opacity:.75,depthWrite:false}));cr.rotation.x=-Math.PI/2;cr.position.set(x,y+.045,z);grp.add(cr);
 sc.add(grp);while(CKS.length>=2){const o=CKS.shift();sc.remove(o.g)}CKS.push({g:grp,t:0,m:[m1,m2,cr.material],o:[1,.7,.75]})}
function mkDebris(x,y,z){if(!DBM)DBM=new T.MeshStandardMaterial({color:0x1b1b23,roughness:.6,metalness:.4,flatShading:true});
 for(let i=0;i<30;i++){let d=DBR[i];if(!d){const m=new T.Mesh(UB,DBM);m.visible=false;sc.add(m);d=DBR[i]={m,v:new T.Vector3(),w:new T.Vector3(),on:0,t:0,s:1,fy:0}}
  const a=Math.random()*6.283,r=.8+Math.random()*4.5,s=.35+Math.random()*1.1;d.s=s;d.m.scale.set(s*(.8+Math.random()*.6),s*(.5+Math.random()*.7),s*(.8+Math.random()*.6));d.m.position.set(x+Math.cos(a)*r,y+.3,z+Math.sin(a)*r);d.m.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6);
  d.v.set(Math.cos(a)*(2+Math.random()*7),9+Math.random()*13,Math.sin(a)*(2+Math.random()*7));d.w.set((Math.random()-.5)*10,(Math.random()-.5)*10,(Math.random()-.5)*10);d.on=1;d.t=0;d.fy=y;d.m.visible=true}}
function ckUpdate(dt){
 for(let i=CKS.length-1;i>=0;i--){const o=CKS[i];o.t+=dt;const f=o.t<6?1:Math.max(0,1-(o.t-6)/4);o.m.forEach((m,k)=>m.opacity=o.o[k]*f);if(o.t>10){sc.remove(o.g);CKS.splice(i,1)}}
 for(const d of DBR){if(!d.on)continue;d.t+=dt;d.v.y-=30*dt;d.m.position.addScaledVector(d.v,dt);d.m.rotation.x+=d.w.x*dt;d.m.rotation.y+=d.w.y*dt;d.m.rotation.z+=d.w.z*dt;
  const fy=d.fy+d.s*.3;if(d.m.position.y<=fy&&d.v.y<0){d.m.position.y=fy;d.v.y*=-.3;d.v.x*=.6;d.v.z*=.6;d.w.multiplyScalar(.5);if(Math.abs(d.v.y)<2.5)d.v.y=0}
  if(d.t>4.5){const k=Math.max(0,1-(d.t-4.5)/1.2);d.m.scale.multiplyScalar(Math.max(.01,k>0?.96:0));if(k<=0){d.on=0;d.m.visible=false}}}
 if(shakeT>0){shakeT-=dt;const k=Math.min(1,shakeT*3)*shakeA;cam.position.x+=(Math.random()-.5)*k;cam.position.y+=(Math.random()-.5)*k;cam.position.z+=(Math.random()-.5)*k}}
let shakeT=0,shakeA=0;
function slamImpact(e,Z){const fy=Z.fy;e.x=Z.tx;e.z=Z.tz;e.y=fy;v1.set(e.x,fy,e.z);ensureFX();
 mkCracks(e.x,fy,e.z);mkDebris(e.x,fy,e.z);emit(v1,v2.set(0,1,0),240,1.3,11);ring(v1,v2.set(0,1,0),2.4);ring(v1,v2,4.5);ring(v1,v2,7);
 try{SFX.robMelee();SFX.hit('metal');SFX.robShot()}catch(x){}shakeT=.7;shakeA=.9;
 const dx=P.x-e.x,dz=P.z-e.z;if(Math.hypot(dx,dz)<7.8&&P.y<fy+3.6)hurtP(DMS,dx,dz,26,1)}
function bashImpact(e,Z){const R=e.R.x;R.G.updateMatrixWorld(true);R.MZ.getWorldPosition(v1);const gy=Z.fy||e.y;
 const dx=P.x-e.x,dz=P.z-e.z,dd=Math.hypot(dx,dz),tip=Math.hypot(P.x-v1.x,P.z-v1.z);
 v1.y=Math.max(v1.y,gy+.1);emit(v1,v2.set(0,1,0),90,.9,7);ring(v1,v2.set(0,1,0),1.5);try{SFX.hit('metal');SFX.robMelee()}catch(x){}shakeT=.25;shakeA=.35;
 if((tip<3.4||dd<4.3)&&Math.abs(P.y-e.y)<3.5)hurtP(DMB,dx,dz,17,0)}
function pose(e,Z,mode,dt,t){
 const R=e.R.x,D=R.D,G=R.G,run=mode=='run',wk=mode=='walk'||run,st=Z.st,u=Z.u;
 Z.ph+=wk?dt*(run?(Z.fast?16:13):9):0;const sn=Math.sin(Z.ph),cs=Math.cos(Z.ph),br=Math.sin(t*1.9);
 let Lx=0,Rx=0,ALx=.04+br*.03,ARx=GB+br*.02,KLx=0,KRx=0,ELx=.14,lean=-.14+br*.015,bob=0,y=0,gz=0,ch=0,yw=0,rl=0,sp=run?2.2:wk?1:0;
 if(wk){const A=run?1.35:.75,B=run?2.0:1.2;Lx=sn*A;Rx=-sn*A;ALx=-sn*A*(run?1.4:1);ARx=GB+(run?.35:0)+sn*.12;KLx=-Math.max(0,-cs)*B;KRx=-Math.max(0,cs)*B;ELx=run?.9:.5;lean=run?-.6:-.24;bob=Math.abs(cs)*(run?.13:.04);yw=sn*(run?.14:.07);rl=sn*(run?.1:.04)}
 if(st=='bash'){const k1=sm(0,.5,u),k2=sm(.5,.62,u),k3=sm(.8,1,u);let a=lp(GB,-2.75,k1);a=lp(a,1.75,k2);a=lp(a,GB,k3);ARx=a;
  let l=lp(-.14,.22,k1);l=lp(l,-.7,k2);lean=lp(l,-.14,k3);let w=lp(0,.6,k1);w=lp(w,-.55,k2);yw=lp(w,0,k3);let q=lp(.04,-1.3,k1);q=lp(q,.9,k2);ALx=lp(q,.04,k3);ELx=.5;
  Lx=.55*k2*(1-k3);Rx=-.4*k2*(1-k3);KRx=-.5*k2*(1-k3);y=-.1*k2*(1-k3);bob=0;rl=0;sp=2.5}
 else if(st=='dtele'){const k=sm(0,.4,u);y=-.3*k;lean=lp(-.14,-.55,k);ARx=lp(GB,-1.9,k);ALx=lp(.04,1.1,k);Lx=.6*k;KLx=-1*k;Rx=-.5*k;KRx=-1*k;bob=0;yw=0;rl=0;sp=1}
 else if(st=='dash'){lean=-1.05;ARx=-2.1;ALx=1.4;Lx=1.3*sn;Rx=-1.3*sn;KLx=-.5-Math.max(0,sn)*.8;KRx=-.5-Math.max(0,-sn)*.8;ELx=.3;bob=0;yw=0;rl=0;sp=3.4}
 else if(st=='scrouch'){const k=sm(0,.4,u);y=-.45*k;lean=lp(-.14,-.42,k);ARx=lp(GB,-1.4,k);ALx=lp(.04,-1.2,k);Lx=1.2*k;KLx=-1.6*k;Rx=1.2*k;KRx=-1.6*k;bob=0;yw=0;rl=0;sp=1}
 else if(st=='leap'){const k=Z.k;Lx=-.9;KLx=-1.5;Rx=-.6;KRx=-1.3;ALx=-2.6;ARx=-2.85;ELx=.3;lean=-.15;bob=0;yw=0;rl=0;sp=3.2;
  if(k>.5){const f=sm(.5,.9,k);lean=lp(-.15,-.75,f);ARx=lp(-2.85,1.7,sm(.78,1,k));ALx=lp(-2.6,.6,sm(.7,1,k));Lx=lp(-.9,.5,f);KLx=lp(-1.5,-.4,f);Rx=lp(-.6,-.4,f);KRx=lp(-1.3,-.2,f)}}
 else if(st=='srecover'){const k=sm(0,.8,u);y=-.38*(1-k);lean=lp(-.5,-.14,k);ARx=lp(1.7,GB,k);ALx=lp(.5,.04,k);Lx=1.2*(1-k);KLx=-1.5*(1-k);Rx=1.1*(1-k);KRx=-1.5*(1-k);bob=0;yw=0;rl=0;sp=1}
 else if(Z.atk){const A1=Z.atk==1,TT=A1?2.8:4.4,uu=Z.cyc;let kn=0,aim,fu;
  if(A1){aim=sm(0,.6,uu)*(1-sm(1.8,2.5,uu));ch=uu<1?sm(.45,1,uu):0;fu=1}else{kn=sm(0,.9,uu)*(1-sm(3.4,4.2,uu));aim=sm(.6,1.3,uu)*(1-sm(3.2,3.9,uu));ch=uu<2.5?sm(1.2,2.5,uu):0;fu=2.5}
  if(uu>=fu&&!Z.fired){Z.fired=1;fire(e,Z,!A1,t)}
  ARx=lp(GB,A1?1.62:1.35,aim)-Z.kick*(A1?.3:.45);ALx=lp(.04,1.15,aim);ELx=lp(.14,.95,aim);
  if(A1){Lx=.35*aim;Rx=-.3*aim;KRx=-.25*aim;lean=-.1*aim}else{y=-.42*kn;lean=-.25*kn;Lx=1.4*kn;KLx=-1.4*kn;Rx=.05*kn;KRx=-1.55*kn}
  lean+=Z.kick*.1;gz=Z.kick*(A1?.1:.22);if(uu>=TT)Z.atk=0}
 Z.kick*=Math.exp(-dt*5);
 D.L.rotation.x=Lx;D.R.rotation.x=Rx;D.AL.rotation.x=ALx;D.AR.rotation.x=ARx;D.KL.rotation.x=KLx;D.KR.rotation.x=KRx;D.EL.rotation.x=ELx;G.rotation.x=lean;G.rotation.y=yw;G.rotation.z=rl;D.HG.rotation.x=-lean*.8;D.HG.rotation.y=mode=='idle'&&!st.length?0:(mode=='idle'?Math.sin(t*.6)*.35:0);G.position.set(0,(y+bob)*SC,gz*SC);
 const vy=(e.y-Z.pey)/Math.max(dt,.001);Z.pey=e.y;
 for(const c of R.CLS)c.S.forEach((s,j)=>{const f=Math.sin(t*(3+sp*2.5)+c.ph+j*.9)*(.07+sp*.06),tg=(-sp*.3-Math.min(2.5,Math.abs(vy)*.05)-Z.kick*.4+f)*c.k;s.v+=((tg-s.a)*(70-j*10)-s.v*7)*dt;s.a+=s.v*dt;s.g.rotation.x=s.a;s.g.rotation.z=Math.sin(t*2+c.ph+j)*.06*(1+sp)});
 G.updateMatrixWorld(true);
 if(ch>.05){R.MZ.getWorldPosition(v1);R.MZ.getWorldQuaternion(q1);v2.set(0,-1,0).applyQuaternion(q1);emit(v1.addScaledVector(v2,.05),v2.multiplyScalar(.15),1,.9,2.2)}
 if(st=='dash'||st=='dtele'){v1.set(e.x,e.y+.2,e.z);emit(v1,v2.set(0,.4,0),st=='dash'?4:2,.8,3)}}
function lineHP(e,Z){const f=e.hp/e.mhp;if(f<.1&&Z.lh>.1){Z.lh=.1;say(rp(L_10),{f:1})}else if(f<.33&&Z.lh>.33){Z.lh=.33;say(rp(L_33),{f:1})}else if(f<.66&&Z.lh>.66){Z.lh=.66;say(rp(L_66),{f:1})}}
function begin(e,Z,st,t){Z.u=0;Z.imp=0;Z.fy=e.y;
 if(st=='bash'){Z.st='bash';say(rp(L_BASH),{gap:5200});try{SFX.charge()}catch(x){}}
 else if(st=='dash'){Z.st='dtele';say(rp(L_DASH),{gap:5200});try{SFX.charge()}catch(x){}}
 else if(st=='slam'){Z.st='scrouch';say(rp(L_SLAM),{f:1,gap:4000});try{SFX.charge()}catch(x){}}
 else{Z.st='shot';Z.atk=st=='s2'?2:1;Z.cyc=0;Z.fired=0;try{SFX.charge()}catch(x){}say(rp(Z.atk==2?L_A2:L_A1),{f:Z.atk==2,gap:Z.atk==2?3000:5200})}}
ANIM.tyron=(e,dt,t,mvE,d0)=>{
 e.wt=1e9;e.mov=false;e.sp=0;
 const Z=e.tyz||(e.tyz=mkZ(t)),dx=P.x-e.x,dz=P.z-e.z,dd=Math.hypot(dx,dz);let mode='idle';
 const inA=!C.dying&&!C.cin&&P.y>ELEV-6&&P.y<ELEV+60&&Math.abs(P.x-AXc)<66&&Math.abs(P.z-AZc)<66;
 if(C.dying||C.cin){if(e.ag&&C.dying&&!Z.won){Z.won=1;say(rp(L_WIN),{f:1})}}else Z.won=0;
 e.ag=inA?1:0;
 if(e.ag){
  if(!Z.seen){Z.seen=1;Z.st='intro';Z.u=0;say(rp(L_INTRO),{f:1,gap:8000})}
  Z.u+=dt;if(Z.st!='dash'&&Z.st!='leap')face(e,dx,dz);
  const rd=k=>t>=Z.cd[k]&&t>=Z.gap;
  switch(Z.st){
   case 'intro':{mode='idle';if(Z.u>2.4){Z.st='chase';Z.u=0}break}
   case 'chase':{Z.idleT+=dt;
    const R_=[];if(rd('bash')&&dd<=4.8)R_.push('bash','bash');if(rd('dash')&&dd>=11&&dd<=52)R_.push('dash','dash');if(rd('slam')&&dd>=7&&dd<=56)R_.push('slam');if(rd('s1')&&dd>=14)R_.push('s1');if(rd('s2')&&dd>=20)R_.push('s2');
    if(R_.length){Z.idleT=0;begin(e,Z,rp(R_),t);break}
    if(Z.idleT>6){Z.idleT=0;Z.cd.bash=Z.cd.dash=Z.cd.slam=0;Z.gap=0}   /* nunca fica sem atacar */
    Z.fast=dd>18;const DP=rd('bash')?2.6:13;
    if(dd>DP+2.5){walkE(e,dx,dz,dd>18?26:16,dt)}
    else if(dd<DP-3){walkE(e,dd<.4?AXc-e.x||1:-dx,dd<.4?AZc-e.z:-dz,13,dt)}
    else{if(t>Z.sw){Z.sw=t+1.2+Math.random()*1.6;Z.sd=Math.random()<.5?-1:1}walkE(e,-dz*Z.sd+dx*.12,dx*Z.sd+dz*.12,12,dt)}
    mode='run';break}
   case 'bash':{if(Z.u<.5&&Z.u>.25&&dd>2.8)walkE(e,dx,dz,12,dt);if(Z.u>=.58&&!Z.imp){Z.imp=1;bashImpact(e,Z)}if(Z.u>=1){Z.st='chase';Z.u=0;Z.cd.bash=t+CDM;Z.gap=t+.5}break}
   case 'dtele':{if(Z.u>=.45){const L=dd||1;Z.dir=[dx/L,dz/L];Z.dl=Math.min(dd+4,44);Z.dm=0;Z.st='dash';Z.u=0;try{SFX.robLaser()}catch(x){}}break}
   case 'dash':{const s=44*dt;walkE(e,Z.dir[0],Z.dir[1],44,dt);Z.dm+=s;e.m.rotation.y=Math.atan2(-Z.dir[0],-Z.dir[1]);Z.fast=1;
    if(Z.dm>=Z.dl||(Z.dm>3&&dd<3.1)||Z.u>1.2){Z.st='bash';Z.u=.32;Z.imp=0;Z.cd.dash=t+CDM}break}
   case 'scrouch':{if(Z.u>=.4){Z.st='leap';Z.u=0;Z.sx=e.x;Z.sz=e.z;Z.tx=P.x;Z.tz=P.z;try{SFX.robLaser()}catch(x){}}break}
   case 'leap':{const TA=1.25,k=Math.min(1,Z.u/TA);Z.k=k;if(k<.55){Z.tx=Math.max(AXc-58,Math.min(AXc+58,P.x));Z.tz=Math.max(AZc-58,Math.min(AZc+58,P.z))}
    e.x=lp(Z.sx,Z.tx,k);e.z=lp(Z.sz,Z.tz,k);e.y=Z.fy+16*4*k*(1-k);face(e,Z.tx-e.x,Z.tz-e.z);
    if(k>=1){slamImpact(e,Z);Z.st='srecover';Z.u=0}break}
   case 'srecover':{if(Z.u>=.85){Z.st='chase';Z.u=0;Z.cd.slam=t+CDM;Z.gap=t+.5}break}
   case 'shot':{Z.cyc+=dt;if(!Z.atk){Z.st='chase';Z.u=0;Z.gap=t+.6}break}
   default:Z.st='chase'}
  lineHP(e,Z);
  if(Z.hurt>140&&!Z.atk){Z.hurt=0;say(rp(L_HURT),{gap:12000})}
 }else{
  Z.st='idle';Z.atk=0;Z.seen=0;const hd=Math.hypot(AXc-e.x,AZc-e.z);if(e.y!==Z.fy&&Z.fy)e.y=Z.fy;
  if(hd>1.5){walkE(e,AXc-e.x,AZc-e.z,9,dt);face(e,AXc-e.x,AZc-e.z);mode='walk'}}
 if(!Z.fy)Z.fy=e.y;if(Z.st=='chase'||Z.st=='idle'||Z.st=='intro')Z.fy=e.y>Z.fy-.5&&e.y<Z.fy+.5||!Z.fy?e.y:Z.fy;
 pose(e,Z,mode,dt,t);
 if(barEl){const on=e.ag&&dd<150;if(on!==Z.bo){Z.bo=on;barEl.style.display=on?'block':'none'}if(on){const w=Math.max(0,e.hp/e.mhp*100).toFixed(1)+'%';if(w!==Z.bw){Z.bw=w;barF.style.width=w}}}
};

/* ================= PALÁCIO NO ALTO + PORTAL ================= */
const STD=(c,m,r)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r,flatShading:true});
const UB=new T.BoxGeometry(1,1,1);
let PM=null;
function mats(){return PM||(PM={b:STD(0x0b0b0f,.5,.45),b2:STD(0x17171f,.6,.4),f:new T.MeshStandardMaterial({color:0x08080b,metalness:.7,roughness:.25}),gp:new T.MeshBasicMaterial({color:0xb05cff}),gp2:new T.MeshBasicMaterial({color:0x7a2cff}),gr:new T.MeshBasicMaterial({color:0xff2a3a}),fl:new T.MeshBasicMaterial({color:0xc58cff,transparent:true,opacity:.85,blending:T.AdditiveBlending,depthWrite:false}),ring:new T.MeshBasicMaterial({color:0xb05cff,transparent:true,opacity:.55,side:2,blending:T.AdditiveBlending,depthWrite:false}),disc:new T.MeshBasicMaterial({color:0x9a40ff,transparent:true,opacity:.55,side:2,blending:T.AdditiveBlending,depthWrite:false})})}
function helpers(c){const m=mats(),ox=c.ox,oz=c.oz,fl=[],orb=[];
 const pb=(x,y,z,w,h,d,mt,sol)=>{const o=new T.Mesh(UB,mt||m.b);o.scale.set(w,h,d);o.position.set(ox+x,y+h/2,oz+z);c.g.add(o);if(sol!==0)c.bx.push({x0:ox+x-w/2,x1:ox+x+w/2,y0:y,y1:y+h,z0:oz+z-d/2,z1:oz+z+d/2});return o};
 const cone=(x,y,z,r,h,mt,s)=>{const o=new T.Mesh(new T.ConeGeometry(r,h,s||6),mt||m.b2);o.position.set(ox+x,y+h/2,oz+z);c.g.add(o);return o};
 const cyl=(x,y,z,r,h,mt,sol)=>{const o=new T.Mesh(new T.CylinderGeometry(r,r,h,10),mt||m.b2);o.position.set(ox+x,y+h/2,oz+z);c.g.add(o);if(sol!==0)c.bx.push({x0:ox+x-r,x1:ox+x+r,y0:y,y1:y+h,z0:oz+z-r,z1:oz+z+r});return o};
 const glow=(x,y,z,w,h,d,mt)=>pb(x,y,z,w,h,d,mt||m.gp,0);
 const sph=(x,y,z,r,mt)=>{const o=new T.Mesh(new T.SphereGeometry(r,10,8),mt||m.gp);o.position.set(ox+x,y,oz+z);c.g.add(o);orb.push(o);return o};
 const flame=(x,y,z,s)=>{const f=new T.Mesh(new T.ConeGeometry(.55*s,1.7*s,6),m.fl);f.position.set(ox+x,y,oz+z);c.g.add(f);fl.push(f);return f};
 return{m,ox,oz,pb,cone,cyl,glow,sph,flame,fl,orb}}
/* praça do portal (no chão da cidade) */
function plaza(c){const{m,ox,oz,pb,cone,glow,sph}=helpers(c);c.tyr=c.tyr||{fl:[],orb:[],spin:[]};
 pb(22,0,22,3,22,3,m.b);cone(22,22,22,2.4,6,m.b2,4);sph(22,30,22,.7);
 for(const x of[16,28]){pb(x,0,28,2,12,2,m.b);glow(x,3,28,2.1,5,.2)}pb(22,10.5,28,14,2.2,2.2,m.b2);glow(22,10.3,28,12,.25,2.3,m.gr);
 const ringM=new T.Mesh(new T.TorusGeometry(4.6,.32,8,36),m.gp);ringM.position.set(ox+22,5.8,oz+28);c.g.add(ringM);
 const disc=new T.Mesh(new T.CircleGeometry(4.4,28),m.disc);disc.position.set(ox+22,5.8,oz+28);c.g.add(disc);c.tyr.spin.push(disc);
 const beam=new T.Mesh(new T.CylinderGeometry(.9,.9,175,8,1,true),new T.MeshBasicMaterial({color:0xb05cff,transparent:true,opacity:.28,blending:T.AdditiveBlending,depthWrite:false,side:2}));beam.position.set(ox+22,87,oz+22);c.g.add(beam);
 const pl=new T.PointLight(0xb070ff,1.6,38);pl.position.set(ox+22,6,oz+26);c.g.add(pl);
 C.addSign(c,'PORTAL DE TYRON · 5 DROX',0xb05cff,22,14.5,29.2,13,0);
 c.it.push({x:ox+22,z:oz+28,y:0,r:5,label:'E: Portal de Tyron (5 drox)',fn:enter})}
/* colosseu gigante, acima do teto da cidade */
function arena(c){const{m,ox,oz,pb,cone,cyl,glow,sph,flame}=helpers(c),E=ELEV,X=22,Z=22;c.tyr=c.tyr||{fl:[],orb:[],spin:[]};
 pb(X,E-3,Z,124,3,124,m.f);
 for(const r of[10,22,36,50]){const rg=new T.Mesh(new T.RingGeometry(r-.4,r,64),m.ring);rg.rotation.x=-Math.PI/2;rg.position.set(ox+X,E+.1,oz+Z);c.g.add(rg)}
 glow(X,E,Z,120,.06,.7);glow(X,E,Z,.7,.06,120);
 /* muralhas do colosseu */
 pb(X,E,Z-62,136,14,4);pb(X,E,Z+62,136,14,4);pb(X-62,E,Z,4,14,128);pb(X+62,E,Z,4,14,128);
 glow(X,E+14,Z-60,130,.3,.3);glow(X,E+14,Z+60,130,.3,.3,m.gr);glow(X-60,E+14,Z,.3,.3,126);glow(X+60,E+14,Z,.3,.3,126);
 /* arquibancadas */
 for(let i=0;i<5;i++){const d=66+i*8,h=14+i*7,mt=i%2?m.b:m.b2;
  pb(X,E,Z-d-4,150,h,8,mt,0);pb(X,E,Z+d+4,150,h,8,mt,0);pb(X-d-4,E,Z,8,h,150,mt,0);pb(X+d+4,E,Z,8,h,150,mt,0);
  glow(X,E+h,Z-d,150,.25,.25,m.gp2);glow(X,E+h,Z+d,150,.25,.25,m.gp2);glow(X-d,E+h,Z,.25,.25,150,m.gp2);glow(X+d,E+h,Z,.25,.25,150,m.gp2)}
 /* colunata */
 for(const k of[-30,-10,10,30,50]){for(const s of[-1,1]){cyl(X+s*52,E,Z+k,1.7,36);cyl(X+s*52,E+30,Z+k,2.1,.5,m.gp,0)}}
 for(const k of[-30,-10,10,30]){cyl(X+k,E,Z+52,1.7,36);cyl(X+k,E+30,Z+52,2.1,.5,m.gp,0)}
 pb(X+52,E+36,Z+10,3,2.2,100,m.b2,0);pb(X-52,E+36,Z+10,3,2.2,100,m.b2,0);pb(X,E+36,Z+52,100,2.2,3,m.b2,0);
 for(const[x,z]of[[-52,-30],[52,-30],[-52,30],[52,30]])flame(X+x,E+36.5,Z+z,1.6);
 /* torres de canto */
 for(const[x,z]of[[-80,-80],[80,-80],[-80,80],[80,80]]){pb(X+x,E,Z+z,14,64,14,m.b,0);cone(X+x,E+64,Z+z,10,18,m.b2,4);sph(X+x,E+86,Z+z,1.4);glow(X+x,E+28,Z+z+(z>0?-7.1:7.1),1,26,.2)}
 /* trono ao norte */
 pb(X,E,Z-52,44,1.4,10,m.b2);pb(X,E+1.4,Z-53,34,1.4,8,m.b2);pb(X,E+2.8,Z-54,24,1.4,6,m.b);
 pb(X,E+4.2,Z-55.5,8,2,4,m.b);pb(X,E+4.2,Z-57.6,10,24,1.8,m.b);glow(X,E+10,Z-56.6,2,12,.2);glow(X-4.6,E+4.2,Z-56.6,.25,22,.2);glow(X+4.6,E+4.2,Z-56.6,.25,22,.2);
 cone(X,E+28.2,Z-57.6,5.6,10,m.b2,4);for(const s of[-1,1]){cone(X+s*7,E+4.2,Z-57,1.6,16,m.b2,4);flame(X+s*14,E+2.2,Z-52,1.9)}
 /* portão de chegada ao sul */
 for(const s of[-1,1])pb(X+s*9,E,Z+60,3,26,3,m.b,0);pb(X,E+23,Z+60,22,3.2,3.2,m.b2,0);glow(X,E+22.7,Z+58.3,22,.3,.2,m.gr);
 C.addSign(c,'COLISEU DE TYRON',0xb05cff,X,E+10,Z-61.8,28,0);
 /* portal de volta */
 const ex=new T.Mesh(new T.TorusGeometry(2.6,.22,8,28),m.gp);ex.position.set(ox+X,E+3.1,oz+Z+52);c.g.add(ex);const ed=new T.Mesh(new T.CircleGeometry(2.4,24),m.disc);ed.position.set(ox+X,E+3.1,oz+Z+52);c.g.add(ed);c.tyr.spin.push(ed);
 c.it.push({x:ox+X,z:oz+Z+52,y:E,r:4.2,label:'E: Voltar à cidade',fn:leave});
 /* anel no céu e luzes */
 const sk=new T.Mesh(new T.TorusGeometry(84,1.4,6,64),m.ring);sk.position.set(ox+X,E+96,oz+Z);sk.rotation.x=1.2;c.g.add(sk);c.tyr.spin.push(sk);
 const l1=new T.PointLight(0xb070ff,2.1,170);l1.position.set(ox+X,E+48,oz+Z);c.g.add(l1);const l2=new T.PointLight(0xdfe8ff,1,110);l2.position.set(ox+X,E+26,oz+Z+34);c.g.add(l2);
 c.tyr.fl.push(...helpersFl(c));}
const helpersFl=c=>c.g.children.filter(o=>o.geometry&&o.geometry.type=='ConeGeometry'&&o.material===PM.fl);
function build(c){c.tyr={fl:[],orb:[],spin:[]};plaza(c);arena(c);c.tyr.fl=helpersFl(c);c.tyr.orb=c.g.children.filter(o=>o.geometry&&o.geometry.type=='SphereGeometry');c.name='Portal e Coliseu de Tyron'}
/* teletransporte */
let inArena=0,rainSave=0;
function tele(x,y,z,yw){C.fadeTo(1,450,'');setTimeout(()=>{P.x=x;P.y=y;P.z=z;P.vy=0;yaw=yw;pitch=0;vx=vz=0;dT=0;C.fadeTo(0,900)},520)}
function enter(){if(C.dying||C.cin)return;if(drox<5){try{SFX.deny()}catch(e){}C.note('Você precisa de 5 drox para usar o portal',3000);return}
 drox-=5;try{SFX.buy()}catch(e){}C.note('-5 drox · o portal te leva ao alto',2500);tele(AXc,ELEV+.3,AZc+46,0)}
function leave(){if(C.dying||C.cin)return;tele(AXc,.3,AZc+16,Math.PI)}
/* ================= ligação com o gerador da cidade ================= */
const plan0=C.plan;C.plan=(cx,cz)=>{const P_=plan0(cx,cz);if(cx==PX&&cz==PZ&&!P_.tyr){P_.tyr=1;P_.pillar=0;P_.lots.length=0;P_.lots.push({x:22,z:22,w:40,d:40,h:.01,col:0x050507,v:0})}return P_};
const gen0=C.gen;C.gen=(cx,cy,cz)=>{const c=gen0(cx,cy,cz);
 if(cx==PX&&cz==PZ&&cy==0&&c.P){try{build(c);const S=C.S;if(!(S&&S.flags&&S.flags[KEYF])){const e=C.spawnMon(c,'tyron',22,22);e.tyron=1;e.pol=0;e.y=ELEV;e.m.position.y=ELEV;e.hx=c.ox+22;e.hz=c.oz+22;e.fy=Math.PI;e.bs=3;e.mhp=HP*(1+((S&&S.act||1)-1)*.25);let h=e.mhp;
   Object.defineProperty(e,'hp',{get:()=>h,set:v=>{if(v<h){const dl=(h-v)*RES;h-=dl;e.prov=1;if(e.tyz)e.tyz.hurt+=dl}else h=v},enumerable:true,configurable:true});
   e.dm=DMG1;e.id='tyron'}}catch(er){console.error('tyron',er)}}
 return c};
/* morte */
const kill0=C.onKill;C.onKill=e=>{kill0(e);if(e&&e.tyron){try{const S=C.S;S.flags=S.flags||{};S.flags[KEYF]=1;say(rp(L_DEAD),{f:1});ensureFX();emit(v1.set(e.x,e.y+1.2,e.z),VZERO,260,1,9);ring(v1,new T.Vector3(0,1,0),3);
  drox+=2500;C.toast('TYRON CAIU','O tirano da cidade foi derrotado · +2500 drox');C.save()}catch(er){console.error(er)}}};
/* laço de cada quadro */
let farP=null;
const tick0=C.tick;C.tick=(t,dt)=>{tick0(t,dt);if(!C.ready||C.cin)return;try{
 fxUpdate(dt,t);bulletsUpdate(dt,t);ckUpdate(dt);
 /* sem chuva lá em cima */
 const up_=P.y>ELEV-8;if(up_){if(!inArena){inArena=1;rainSave=C.rain;try{SFX.rain(0)}catch(e){}}C.rain=0}else if(inArena){inArena=0;C.rain=rainSave;try{SFX.rain(C.rain)}catch(e){}}
 if(!farP){farP=mkFar();sc.add(farP)}farP.visible=!(typeof ch!='undefined'&&ch.has&&ch.has(PX+',0,'+PZ));
 for(const c of NC)if(c.tyr){for(const f of c.tyr.fl){const k=1+Math.sin(t*9+f.position.x)*.22+Math.sin(t*14+f.position.z)*.12;f.scale.set(k*.9,k,k*.9)}for(const o of c.tyr.orb)o.scale.setScalar(1+Math.sin(t*2+o.position.x)*.18);
  for(const s of c.tyr.spin)s.rotation.z+=dt*.6;
  if(!C.S.flags.tyronSeen&&Math.hypot(P.x-(c.ox+22),P.z-(c.oz+22))<48){C.S.flags.tyronSeen=1;C.toast('PORTAL NEGRO','Tyron te espera no alto, acima do céu da cidade')}}
}catch(er){console.error('tyron',er)}};
/* marca distante: coluna de luz do portal (a visão longa só monta prédios comuns) */
function mkFar(){const g=new T.Group();g.userData.keep=1;g.userData.far=1;const b=new T.Mesh(new T.CylinderGeometry(.9,.9,175,8,1,true),new T.MeshBasicMaterial({color:0xb05cff,transparent:true,opacity:.3,blending:T.AdditiveBlending,depthWrite:false,side:2}));b.position.set(AXc,87,AZc);g.add(b);
 const o=new T.Mesh(new T.BoxGeometry(3,22,3),new T.MeshBasicMaterial({color:0x0b0b0f}));o.position.set(AXc,11,AZc);g.add(o);return g}
C.tyron={say,boss:BOSS};
})();
