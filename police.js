/* MEGASTRUCTURE - police.js v6: sistema de estrelas estilo GTA (1 a 5), carros, sirene e barras de procurado. Carregar por ULTIMO.
   1*: bater em um policial -> ele (e os vizinhos) revidam
   2*: matar 2 policiais -> policia da regiao te persegue e vem de carro ate voce
   3*-5*: mais carros, mais policiais descendo, atiradores, caes e executores; mais dificil para despistar */
(()=>{
console.log('police.js v6: sistema de estrelas ativo');
const C=CITY,TAU=Math.PI*2,CS=44,KMIN=-9,KMAX=10,UB=new T.BoxGeometry(1,1,1);
const inCity=(x,z)=>!C.isWild(Math.floor(x/CS),Math.floor(z/CS));

/* ---------- tabelas por estrela (indice = numero de estrelas) ---------- */
const TK  =[0,0,2,4,7,10];        /* mortes de policiais para atingir cada nivel */
const RAD =[0,18,65,95,130,170];  /* raio em que policiais da cidade entram na briga */
const WANT=[0,0,1,2,3,4];         /* carros de policia ao mesmo tempo */
const SPW =[0,0,8,6,5,4];         /* segundos entre carros novos */
const SPD =[0,0,17,19,21,23];     /* velocidade dos carros */
const DMG =[0,0,4,6,8,10];        /* dano da batida do carro */
const CAP =[0,0,3,5,7,10];        /* maximo de policiais a pe vivos */
const CNT =[0,0,2,2,3,3];         /* policiais que saem de cada carro */
const POOL=[0,0,['vigia'],['vigia','atirador'],['vigia','atirador','cao'],['vigia','atirador','executor','cao']];
const COOL=[0,8,12,18,24,30];     /* segundos escondido ate perder as estrelas */
const MSG =['','Você atacou um policial!','A polícia está te perseguindo!','Procurado: nível 3','Procurado: nível 4','Procurado: nível máximo!'];

let stars=0,kills=0,cool=0,spawnT=2,flip=0,flipT=0,vol=1,volT=0,sph=0,nearCar=999,nearCop=999,lastSig='';
const cars=[],dir=new T.Vector3();
const hv=()=>{try{const v=JSON.parse(localStorage.getItem('mega_vol')||'{}');return(v.m==null?1:v.m)*(v.sf==null?1:v.sf)}catch(e){return 1}};
const lvl=k=>k>=TK[5]?5:k>=TK[4]?4:k>=TK[3]?3:k>=TK[2]?2:1;

/* ---------- HUD: barras de procurado ---------- */
document.querySelectorAll('#pmm,#pst').forEach(e=>e.remove());
const st=document.createElement('style');st.textContent=`
#pst{position:fixed;right:12px;top:calc(env(safe-area-inset-top,0px) + 12px);z-index:60;display:none;gap:5px;pointer-events:none}
#pst i{width:22px;height:10px;transform:skewX(-20deg);background:#ffffff18;border:1px solid #ffffff66;overflow:hidden;position:relative}
#pst i b{position:absolute;inset:0;background:#ffd24a;transform-origin:left;transform:scaleX(0)}
#pst[data-c=r] i b{background:#ff2a3a;box-shadow:0 0 8px #ff2a3a}#pst[data-c=b] i b{background:#2a6bff;box-shadow:0 0 8px #2a6bff}
body.cine #pst{display:none!important}`;
document.head.appendChild(st);
const pst=document.createElement('div');pst.id='pst';const bars=[];
for(let i=0;i<5;i++){const a=document.createElement('i'),b=document.createElement('b');a.appendChild(b);pst.appendChild(a);bars.push(b)}
const mount=()=>document.body.appendChild(pst);
if(document.body)mount();else addEventListener('DOMContentLoaded',mount);

/* ---------- sirene (sintetizada) ---------- */
let au=null;
function siren(v,fast,dt){
 const A=SFX.init&&SFX.init();if(!A)return;
 if(!au){const o=A.createOscillator(),o2=A.createOscillator(),f=A.createBiquadFilter(),lp=A.createBiquadFilter(),g=A.createGain();
  o.type='sawtooth';o2.type='square';f.type='bandpass';f.frequency.value=1200;f.Q.value=.6;lp.type='lowpass';lp.frequency.value=2800;g.gain.value=0;
  o.connect(f);o2.connect(f);f.connect(lp);lp.connect(g);g.connect(A.destination);o.start();o2.start();au={A,o,o2,g}}
 sph+=dt*TAU/(fast?.55:3.2);const f=650+720*(.5-.5*Math.cos(sph)),n=au.A.currentTime;
 au.o.frequency.setTargetAtTime(f,n,.03);au.o2.frequency.setTargetAtTime(f*1.004,n,.03);
 au.g.gain.setTargetAtTime(v*.13*vol,n,.12)}

/* ---------- carros de policia ---------- */
let glow=null;
function glowTex(){if(glow)return glow;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.3,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return glow=new T.CanvasTexture(c)}
function mkCop(){
 const m=C.mkCar('hover',0x2a6bff),mt=(c)=>new T.MeshBasicMaterial({color:c}),L=[];
 for(const[sx,col]of[[-1,0xff2a3a],[1,0x2a6bff]]){
  const b=new T.Mesh(UB,mt(col));b.position.set(sx*.45,1.3,-.2);b.scale.set(.8,.18,.35);m.add(b);
  const sp=new T.Sprite(new T.SpriteMaterial({map:glowTex(),color:col,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));sp.position.set(sx*.45,1.5,-.2);sp.scale.set(6,6,1);m.add(sp);L.push(sp)}
 for(const sx of[-1,1]){const w=new T.Mesh(UB,mt(0xe8eef5));w.position.set(sx*.97,.62,0);w.scale.set(.05,.22,2.2);m.add(w)}
 m.userData.L=L;return m}
function spawnCar(){
 for(let k=0;k<12;k++){
  const a=Math.random()*TAU,d=62+Math.random()*30,ax=Math.random()<.5?0:1;let x=P.x+Math.sin(a)*d,z=P.z+Math.cos(a)*d;
  if(ax)x=Math.round(x/CS)*CS;else z=Math.round(z/CS)*CS;
  const kx=Math.round(x/CS),kz=Math.round(z/CS);if(kx<KMIN||kx>KMAX||kz<KMIN||kz>KMAX)continue;
  const dx=x-P.x,dz=z-P.z,dd=Math.hypot(dx,dz);if(dd<50||dd>112)continue;
  cam.getWorldDirection(dir);if(dd<100&&(dir.x*dx+dir.z*dz)/dd/(Math.hypot(dir.x,dir.z)||1)>-.15)continue;
  if(!NC.some(c=>c.cx==Math.floor(x/CS)&&c.cz==Math.floor(z/CS)))continue;
  if(cars.some(c=>Math.hypot(c.x-x,c.z-z)<30))continue;
  const dr=ax?(P.z>z?1:-1):(P.x>x?1:-1),m=mkCop(),cr={m,x,z,ax,dir:dr,rl:ax?x:z,v:8,st:'chase',h:ax?(dr>0?0:Math.PI):(dr>0?Math.PI/2:-Math.PI/2),lm:null,cd:0,life:0,unl:0,ph:Math.random()*6};
  m.position.set(x,.5,z);m.rotation.y=cr.h;sc.add(m);cars.push(cr);return}}
function unload(cr){
 if(stars<2)return;
 let n=0;for(const c of NC)for(const e of c.en)if(e.cop&&e.hp>0)n++;
 const cnt=Math.min(CNT[stars],CAP[stars]-n);if(cnt<=0)return;
 const c=NC.find(c=>c.cx==Math.floor(cr.x/CS)&&c.cz==Math.floor(cr.z/CS));if(!c)return;
 const pool=POOL[stars];
 for(let i=0;i<cnt;i++){const sd=(i%2?1:-1)*(3.2+i*.5),e=C.spawnRobot(c,pool[(Math.random()*pool.length)|0],cr.x-c.ox+(cr.ax?sd:0),cr.z-c.oz+(cr.ax?0:sd),{pol:1});
  if(e){e.cop=1;e.pol=1;e.ag=1;e.al=1}}}
function carTick(cr,t,dt,d){
 let tv=SPD[stars]||19;if(!C.drv&&d<24&&cr.st=='chase')cr.st='park';
 if(cr.st=='park'){tv=0;if(d>55){cr.st='chase';cr.unl=0}}
 cr.v+=(tv-cr.v)*Math.min(1,dt*(tv?1.2:3));
 const s0=cr.ax?cr.z:cr.x;if(cr.ax)cr.z+=cr.dir*cr.v*dt;else cr.x+=cr.dir*cr.v*dt;
 const s1=cr.ax?cr.z:cr.x,ln=cr.rl+cr.dir*(cr.ax?2.3:-2.3),k=Math.min(1,dt*4);
 if(cr.ax)cr.x+=(ln-cr.x)*k;else cr.z+=(ln-cr.z)*k;
 const m=Math.round(s1/CS)*CS;
 if(cr.lm!==m&&(s0-m)*(s1-m)<=0&&cr.v>1){cr.lm=m;
  const nx=cr.ax?cr.rl:m,nz=cr.ax?m:cr.rl;let best=null,bs=1e9;
  for(const[a,dr]of[[0,1],[0,-1],[1,1],[1,-1]]){if(a==cr.ax&&dr==-cr.dir)continue;
   const x2=nx+(a?0:dr*CS),z2=nz+(a?dr*CS:0),kx=x2/CS,kz=z2/CS;if(kx<KMIN||kx>KMAX||kz<KMIN||kz>KMAX)continue;
   const sc2=Math.hypot(x2-P.x,z2-P.z)+Math.random()*30;if(sc2<bs){bs=sc2;best=[a,dr]}}
  if(!best)best=[cr.ax,-cr.dir];
  cr.ax=best[0];cr.dir=best[1];cr.rl=cr.ax?nx:nz;if(cr.ax)cr.z=m;else cr.x=m}
 const th=cr.ax?(cr.dir>0?0:Math.PI):(cr.dir>0?Math.PI/2:-Math.PI/2);cr.h+=Math.atan2(Math.sin(th-cr.h),Math.cos(th-cr.h))*Math.min(1,dt*6);
 cr.m.position.set(cr.x,.5+Math.sin(t*3+cr.ph)*.06,cr.z);cr.m.rotation.y=cr.h;
 const L=cr.m.userData.L;L[0].visible=!!flip;L[1].visible=!flip;
 if(C.drv&&stars>=2&&d<4.2&&t>cr.cd){cr.cd=t+1.2;C.drv.hp-=DMG[stars];C.drv.v*=.7;SFX.hit('metal');C.shake=.5}
 if(cr.st=='park'&&cr.v<1.5&&!cr.unl){cr.unl=1;unload(cr)}}
function rmCar(i){sc.remove(cars[i].m);cars.splice(i,1)}
function clearAll(){while(cars.length)rmCar(0);for(const c of NC)for(let i=c.en.length-1;i>=0;i--){const e=c.en[i];if(e.cop){c.g.remove(e.m);c.en.splice(i,1)}else e._pr=0}}

/* ---------- regras de estrelas ---------- */
const oh=C.hostile;
C.hostile=e=>(e.cop||e._pr)?true:(C.KINDS[e.kind]&&inCity(e.x,e.z))?false:oh(e);
C.addWanted=()=>{}; /* estrelas agora so vem de bater/matar policiais */
for(const f of['die','sleep','startWorld']){const o=C[f];if(typeof o!='function')continue;C[f]=function(){stars=0;kills=0;cool=0;clearAll();return o.apply(this,arguments)}}
function setStars(n){
 if(n<=stars)return;stars=Math.min(5,n);cool=0;spawnT=Math.min(spawnT,1.2);
 if(C.note)C.note(MSG[stars],3000)}
function endWanted(){
 stars=0;kills=0;cool=0;
 for(const c of NC)for(const e of c.en)e._pr=0;
 if(C.note)C.note('Você despistou a polícia',2500)}

function tick(t,dt){
 if(!C.ready||typeof started=='undefined'||!started||C.cin)return;
 dt=Math.min(dt,.1);
 const inC=inCity(P.x,P.z);
 flipT-=dt;if(flipT<=0){flipT=.3;flip^=1}
 volT-=dt;if(volT<=0){volT=1;vol=hv()}
 let hit=0,killed=0;nearCop=999;
 const R=RAD[stars];
 for(const c of NC)for(let i=c.en.length-1;i>=0;i--){const e=c.en[i];if(!C.KINDS[e.kind])continue;
  if(!e.cop&&!inCity(e.x,e.z))continue;
  const dx=P.x-e.x,dz=P.z-e.z,d=Math.hypot(dx,dz)||.01;
  /* sem estrelas: policiais de rua somem depois de um tempo */
  if(e.cop&&stars==0){e._l=(e._l||0)+dt;if(e._l>8||(e._l>3&&d>35)){c.g.remove(e.m);c.en.splice(i,1);continue}}
  /* morte de policial perto de voce */
  if(e.hp<=0){if(!e._dead){e._dead=1;if(d<50){kills++;killed=1}}continue}
  /* levou dano perto de voce = voce bateu nele */
  if(e._h!=null&&e.hp<e._h-.5&&d<40){hit=1;e._pr=1}
  e._h=e.hp;
  if(e.cop){e.ag=1;e.al=1}
  else{e.pol=1;if(stars>0&&d<R)e._pr=1;if(e._pr){e.ag=1;e.al=1}else e.ag=0}
  if((e.cop||e._pr)&&d<nearCop)nearCop=d}
 if(killed)setStars(Math.max(stars,lvl(kills)));
 if(hit)setStars(Math.max(stars,1));
 /* carros */
 spawnT-=dt;
 if(inC&&cars.length<WANT[stars]&&spawnT<=0){spawnT=SPW[stars]||6;spawnCar()}
 nearCar=999;
 for(let i=cars.length-1;i>=0;i--){const cr=cars[i],d=Math.hypot(P.x-cr.x,P.z-cr.z);
  if(d<nearCar)nearCar=d;
  if(stars<2||!inC){cr.life+=dt;if(d>70||cr.life>(inC?20:12)){rmCar(i);continue}}
  carTick(cr,t,dt,d)}
 /* despistar: ficar longe e escondido ate o tempo acabar */
 if(stars>0){
  if(hit||killed||nearCop<50||nearCar<55)cool=0;
  else{cool+=dt*(inC?1:2.5);if(cool>=COOL[stars])endWanted()}}
 /* sirene */
 const sv=cars.length&&stars>=2?Math.pow(Math.max(0,1-nearCar/130),1.6):0;
 if(sv>.01||au)siren(sv,stars>=4,dt);
 /* HUD de barras: cheias = estrelas, a proxima enche conforme as mortes */
 const prog=stars>0&&stars<5?Math.max(0,Math.min(1,(kills-TK[stars])/(TK[stars+1]-TK[stars]))):0;
 const sig=stars+'|'+((prog*10)|0)+'|'+flip+'|'+(cool>0?1:0);
 if(sig!==lastSig){lastSig=sig;
  pst.style.display=stars>0?'flex':'none';
  pst.dataset.c=stars>=3?(flip?'r':'b'):'';
  pst.style.opacity=cool>0&&!flip?'.35':'1';
  for(let i=0;i<5;i++)bars[i].style.transform='scaleX('+(i<stars?1:i==stars?prog:0)+')'}
}
const ot=C.tick;C.tick=(t,dt)=>{ot(t,dt);try{tick(t,dt)}catch(e){console.error('police',e)}};
})();
