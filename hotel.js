/* MEGASTRUCTURE · Tutorial do Hotel Poeira
   Ônibus -> seta -> recepção -> elevador (cutscene) -> andar 30 -> varanda/chuva -> cama (abraço no multi) -> cidade */
(()=>{
const C=CITY,Q=C.Q,CN=C.CINE,T=THREE;
const {SC,bx,STD,GL,mkProt,mkAct,place,lerp,ease,CHAR}=CN;
const RY=100;                       // altura do 30º andar
const BX=-3.05,BZ=-.9;              // centro da cama (local)
const F=()=>C.S.flags;
const css=document.createElement('style');
css.textContent='body.unarmed #wp{display:none!important}body.unarmed .b[data-k=f],body.unarmed .b[data-k=q]{display:none!important}body.cine .cH{display:none!important}';
document.head.appendChild(css);
const el=(st,txt)=>{const e=document.createElement('div');e.style.cssText=st;if(txt!=null)e.textContent=txt;document.body.appendChild(e);return e};
CHAR.te=['Seu Teodoro','#e8c27a',.78,.88];
let seenBack=0,LOCK=0,CAMH=null,ROOM=null,BED={st:0},ARW=null,warned=0;
const q1=()=>{const a=Q.rec&&Q.rec(1);if(!a)return null;const q=Q.get?Q.get(1):Q.MAIN[0];return {a,q,s:q.steps[a.i],idx:k=>q.steps.findIndex(s=>s.k==k)}};

/* ---------- legenda + voz ---------- */
let subEl=null,subT=0;
function say(who,txt,ms){
  if(!subEl)subEl=el('position:fixed;left:6vw;right:6vw;bottom:15vh;z-index:61;text-align:center;font:600 clamp(13px,2.6vmin,20px)/1.45 Georgia,serif;color:#fff;text-shadow:0 2px 8px #000,0 0 3px #000;pointer-events:none;transition:opacity .5s;opacity:0');
  const ch=CHAR[who]||CHAR.ir;
  subEl.innerHTML='<div style="font:700 12px monospace;letter-spacing:.2em;color:'+ch[1]+';margin-bottom:3px">'+ch[0].toUpperCase()+'</div>'+txt;
  subEl.style.opacity=1;
  try{C.speak({def:{id:who,pitch:ch[2],rate:ch[3]}},txt)}catch(e){}
  clearTimeout(subT);subT=setTimeout(()=>subEl.style.opacity=0,ms||Math.max(3200,txt.length*75));
}
const run=l=>{let t=0;for(const[d,f]of l){t+=d;setTimeout(f,t)}};
const flash=()=>{const f=el('position:fixed;inset:0;background:#fff;opacity:.9;z-index:58;pointer-events:none;transition:opacity 1.2s');requestAnimationFrame(()=>f.style.opacity=0);setTimeout(()=>f.remove(),1500)};

/* ---------- posições (hotel) ---------- */
function hotelL(){
  const p=C.plan(1,0),L=p.lots.find(l=>l.ent&&(l.name=='Hotel Poeira'))||p.lots.find(l=>l.ent);
  if(!L)return null;const f=L.face||'s',ns=(f=='n'||f=='s');
  const W=ns?L.w:L.d,Dp=ns?L.d:L.w;
  const pos=(u,v)=>{const a=C.lpos(L,u,v);return {x:44+a[0],z:a[1]}};
  const EU=-W/2+1.51,EV=-1.4;
  return {L,W,Dp,pos,EU,EV,door:pos(0,-Dp/2-2.5),teo:pos(-W/2+4.2,-Dp/2+5.0),liftIn:pos(EU+1.9,EV),liftAt:pos(EU,EV)};
}
const yawTo=(a,b)=>Math.atan2(-(b.x-a.x),-(b.z-a.z));
function roomO(){const m=C.lm('hotel');return {x:m.x,z:m.z}}

/* ---------- sem arma ---------- */
const oSW=C.startWorld;
C.startWorld=mode=>{
  if(mode=='new'){C.S.unarmed=1;C.S.flags=C.S.flags||{}}
  C.unarmed=!!C.S.unarmed;
  oSW(mode);
  if(mode!='new'&&P.y>50){try{buildRoom();const o=roomO();if(P.z<o.z+4)LOCK=0}catch(e){P.y=0}}
};
const oShoot=shoot;shoot=t=>{if(C.unarmed)return;return oShoot(t)};
const oSend=send;send=(m,e)=>{if(m&&m.t=='st'&&C.unarmed)m.w=-1;return oSend(m,e)};

/* ---------- elevador no saguão ---------- */
const oHot=C.interior.hotel;
C.interior.hotel=function(c,L,X){
  const r=oHot.apply(this,arguments);
  try{
    const{W,Dp,IH,t,M,lb}=X;
    if(L.name!='Hotel Poeira')return r;
    const EU=-W/2+t+.16+.85,EV=-1.4,Y=.22;
    lb(M.plain,EU,EV,1.7,3.0,Y,3.4,0x2a2e34,1,{ao:.8});
    lb(M.glow,EU+.86,EV,.06,.9,Y+2.55,.28,0x35e8ff,0);
    const a=C.lpos(L,EU+1.9,EV);
    LIFTIT=C.addIt(c,a[0],a[1],{label:'E: chamar o elevador',r:2.4,fn:()=>liftUse()});
  }catch(e){console.warn('hotel elev',e)}
  return r;
};
let LIFTIT=null,EDR=null,EDO=0,EDT=0,liftBusy=0;
const mpOn=()=>netOn&&Object.keys(RM_).length>0;
function nearLift(){const H=hotelL();return H&&C.inside&&C.inside.lm=='hotel'&&Math.hypot(P.x-H.liftIn.x,P.z-H.liftIn.z)<5}
function partnerNear(){const H=hotelL();return H&&Object.values(RM_).some(p=>p.y<20&&Math.hypot(p.x-H.liftIn.x,p.z-H.liftIn.z)<3.6)}
function liftUse(){
  const s=q1();
  if(!(s&&s.s&&s.s.k=='lift')){SFX.deny&&SFX.deny();C.note(F().hKey?'O elevador não responde. Já subiu o bastante por hoje.':'Elevador fora de serviço. A recepção tem a chave.',3200);return}
  if(liftBusy)return;
  const mp=mpOn();
  if(EDT<.5){EDT=1;SFX.door&&SFX.door();
    if(!mp){liftBusy=1;setTimeout(()=>{liftBusy=0;startLift(s.a)},1600)}
    else C.note('Portas abertas. Os dois jogadores precisam entrar no elevador e apertar E.',4500);
    return}
  if(mp){
    if(!partnerNear()){SFX.deny&&SFX.deny();C.note('Falta o outro jogador entrar no elevador.',3000);return}
    try{send({t:'lf'})}catch(e){}
    startLift(s.a);
  }
}
function edoors(dt){
  const inLobby=C.inside&&C.inside.lm=='hotel',H=inLobby?hotelL():null;
  if(!H){if(EDR){sc.remove(EDR);EDR=null}EDO=0;EDT=0;return}
  if(!EDR){
    const n={x:H.liftIn.x-H.liftAt.x,z:H.liftIn.z-H.liftAt.z},l=Math.hypot(n.x,n.z)||1;n.x/=l;n.z/=l;
    const g=new T.Group();g.position.set(H.liftAt.x+n.x*.87,.22,H.liftAt.z+n.z*.87);g.rotation.y=Math.atan2(n.x,n.z);
    const mt=new T.MeshStandardMaterial({color:0x6a6e75,metalness:.7,roughness:.4,flatShading:true});
    const bk=new T.Mesh(new T.PlaneGeometry(1.2,2.3),new T.MeshBasicMaterial({color:0xb89868}));bk.position.set(0,1.15,.01);g.add(bk);
    const a=new T.Mesh(new T.BoxGeometry(.62,2.3,.07),mt),b=a.clone();a.position.y=b.position.y=1.15;a.position.z=b.position.z=.05;g.add(a,b);
    EDR={g,a,b};sc.add(g);
  }
  EDO+=(EDT-EDO)*Math.min(1,dt*3.5);
  EDR.a.position.x=-(.31+.62*EDO);EDR.b.position.x=.31+.62*EDO;
  if(Math.hypot(P.x-H.liftIn.x,P.z-H.liftIn.z)>14)EDT=0;
  if(LIFTIT)LIFTIT.label=EDT>.5?(mpOn()?'E: subir (precisa dos 2 jogadores)':'E: subir'):'E: chamar o elevador';
}

/* ---------- seta guia ---------- */
let arrEl=null,arrTxt=null;
function arrowInit(){
  if(ARW)return;
  ARW=new T.Group();
  const m=new T.MeshBasicMaterial({color:0xffd24a,fog:false,depthTest:false,transparent:true,opacity:.95});
  const cone=new T.Mesh(new T.ConeGeometry(.55,1.2,4),m);cone.rotation.x=Math.PI;cone.position.y=.6;
  const sh=new T.Mesh(new T.BoxGeometry(.28,.9,.28),m);sh.position.y=1.6;
  ARW.add(cone,sh);ARW.traverse(o=>o.renderOrder=999);ARW.visible=false;sc.add(ARW);
  arrEl=el('position:fixed;left:50%;top:19%;width:64px;height:64px;margin-left:-32px;z-index:40;pointer-events:none;display:none;text-align:center','');
  arrEl.className='cH';
  arrEl.innerHTML='<div id="ta_i" style="font-size:54px;line-height:56px;color:#ffd24a;text-shadow:0 2px 8px #000;transform-origin:50% 50%">▲</div><div id="ta_t" style="font:700 12px monospace;color:#ffd24a;text-shadow:0 1px 4px #000"></div>';
  arrTxt=arrEl.children[1];
}
function arrowTarget(){
  const s=q1();if(!s||!s.s)return null;const k=s.s.k||s.s.t,H=hotelL(),o=ROOM?roomO():null;
  if(k=='walk'&&H)return {x:H.door.x,z:H.door.z,y:7};
  if(s.s.t=='talk'&&H)return {x:H.teo.x,z:H.teo.z,y:3.6};
  if(k=='lift'&&H)return {x:H.liftIn.x,z:H.liftIn.z,y:3.6};
  if(ROOM&&k=='door')return {x:o.x,z:o.z-3.2,y:RY+3.2};
  if(ROOM&&k=='smoke')return {x:o.x,z:o.z+5.2,y:RY+3};
  if(ROOM&&k=='bed')return {x:o.x+BX+.6,z:o.z+BZ,y:RY+2.2};
  return null;
}
function arrowTick(t){
  arrowInit();
  const g=(!C.cin&&!C.dlg&&!LOCK)?arrowTarget():null;
  if(!g){ARW.visible=false;arrEl.style.display='none';return}
  const d=Math.hypot(g.x-P.x,g.z-P.z);
  ARW.visible=true;ARW.position.set(g.x,g.y+Math.sin(t*.004)*.35,g.z);ARW.scale.setScalar(Math.min(4,Math.max(1,d/12)));ARW.rotation.y=t*.002;
  if(d<3){ARW.visible=false;arrEl.style.display='none';return}
  const dx=g.x-P.x,dz=g.z-P.z,fx=-Math.sin(yaw),fz=-Math.cos(yaw),rx=Math.cos(yaw),rz=-Math.sin(yaw);
  const ang=Math.atan2(dx*rx+dz*rz,dx*fx+dz*fz)*180/Math.PI;
  arrEl.style.display='block';arrEl.children[0].style.transform='rotate('+ang.toFixed(0)+'deg)';arrTxt.textContent=Math.round(d)+' m';
}

/* ---------- cutscene do elevador ---------- */
function dispTex(){const cv=document.createElement('canvas');cv.width=128;cv.height=64;const x=cv.getContext('2d'),tx=new T.CanvasTexture(cv);tx.minFilter=T.LinearFilter;
  return {tx,set:(n)=>{x.fillStyle='#060809';x.fillRect(0,0,128,64);x.fillStyle='#ff9a3c';x.font='bold 46px monospace';x.textAlign='center';x.fillText(String(n),64,50);tx.needsUpdate=true}}}
SC.hlift={fog:[0x07080a,.04],bg:0x040506,music:'sad',
 build:(g,A)=>{
  const wl=STD(0x3b3e44,.5,.6),dk=STD(0x1c1e21,.3,.8),fl=STD(0x2b2723,.2,.9),mt=STD(0x6a6e75,.7,.4);
  bx(g,fl,0,-.05,0,2.5,.1,2.5);bx(g,STD(0x2e3136,.4,.7),0,2.65,0,2.6,.1,2.6);
  bx(g,wl,-1.25,1.3,0,.1,2.6,2.6);bx(g,wl,1.25,1.3,0,.1,2.6,2.6);bx(g,wl,0,1.3,1.25,2.6,2.6,.1);
  bx(g,wl,-.93,1.3,-1.25,.65,2.6,.1);bx(g,wl,.93,1.3,-1.25,.65,2.6,.1);bx(g,wl,0,2.45,-1.25,1.2,.3,.1);
  A.dl=bx(g,mt,-.3,1.15,-1.15,.6,2.3,.05);A.dr=bx(g,mt,.3,1.15,-1.15,.6,2.3,.05);
  bx(g,dk,1.19,1.3,-.35,.04,1.2,.5);
  for(let i=0;i<5;i++)for(let j=0;j<6;j++)bx(g,GL(i==4&&j==5?0xff9a3c:0x59503f),1.16,.85+j*.17,-.5+i*.1,.02,.08,.07);
  const d=dispTex();d.set(1);A.disp=d;
  const pl=new T.Mesh(new T.PlaneGeometry(.5,.25),new T.MeshBasicMaterial({map:d.tx}));pl.position.set(0,2.4,-1.18);pl.rotation.y=Math.PI;g.add(pl);
  // saguão (fora das portas)
  A.lob=new T.Group();g.add(A.lob);
  bx(A.lob,STD(0x24211e,.2,.9),0,-.05,-6,8,.1,10);bx(A.lob,STD(0x2e2a26,.3,.9),0,1.8,-11,8,3.6,.2);
  bx(A.lob,STD(0x3a2f26,.4,.7),-2.2,.55,-6.5,3.2,1.1,.9);bx(A.lob,GL(0xffc27a),-2.2,1.12,-6.5,3.0,.05,.7);
  A.teo=mkAct('teodoro');place(A.teo,-2.2,0,-7.4,0);g.add(A.teo);
  const lp=new T.PointLight(0xffb870,1.3,12);lp.position.set(-1.5,3,-6);A.lob.add(lp);A.lp=lp;
  // corredor do 30º (aparece na chegada)
  A.cor=new T.Group();A.cor.visible=false;g.add(A.cor);
  bx(A.cor,STD(0x1f1c1a,.2,.9),0,-.05,-8,3,.1,14);bx(A.cor,STD(0x34312c,.2,.9),-1.5,1.4,-8,.1,2.8,14);bx(A.cor,STD(0x34312c,.2,.9),1.5,1.4,-8,.1,2.8,14);bx(A.cor,dk,0,2.85,-8,3,.1,14);
  for(let i=0;i<4;i++){bx(A.cor,STD(0x211a15,.2,.9),-1.44,1.05,-3.5-i*3,.06,2.1,.9);bx(A.cor,STD(0x211a15,.2,.9),1.44,1.05,-4.5-i*3,.06,2.1,.9)}
  bx(A.cor,STD(0x151210,.2,.95),0,1.4,-15,3,2.8,.2);
  const cl=new T.PointLight(0x9fc4ff,1.1,11);cl.position.set(0,2.6,-6);A.cor.add(cl);A.cl=cl;
  A.pr=mkProt();place(A.pr,.3,0,.45,Math.PI);g.add(A.pr);
  A.L=new T.PointLight(0xffd29a,1.2,6);A.L.position.set(0,2.3,0);g.add(A.L);
  A.sd=(n)=>{if(A.fl!==n){A.fl=n;d.set(n)}};
  A.door=(k)=>{A.dl.position.x=lerp(-.3,-.95,k);A.dr.position.x=lerp(.3,.95,k)};
  A.door(1);A.fl=-1;
 },
 shots:[
  {d:7,from:[-.95,1.7,1.1],to:[-.88,1.62,1.0],at:[.1,1.1,-1.6],fov:[62,58],say:['vo','Seu Teodoro nem levantou a cabeça. Aqui ninguém levanta a cabeça.'],
   fn:(p,t,A)=>{A.sd(1);A.L.intensity=1.1+Math.random()*.2;A.door(p>.6?1-ease((p-.6)/.35):1);C.shakeCin=.0}},
  {d:7,from:[-.7,1.45,.15],to:[-.5,1.42,-.05],at:[1.2,1.3,-.5],fov:[46,40],say:['vo','Trinta andares. Quanto mais alto, mais barato o quarto. Eles sabem que ninguém quer olhar pra baixo.'],
   fn:(p,t,A)=>{if(p<.02&&!A.m1){A.m1=1;SFX.tone(58,7,{v:.16,type:'sine'});SFX.tone(1100,.3,{v:.1})}A.door(0);A.lob.visible=false;A.sd(1+Math.floor(p*9));A.L.intensity=.9+Math.random()*.5;C.shakeCin=.05}},
  {d:8,from:[.55,1.5,-.62],to:[.45,1.52,-.5],at:[.3,1.55,.45],fov:[34,28],say:['vo','Faz dias que eu não durmo de verdade. Faz semanas que eu não sinto nada de verdade.'],
   fn:(p,t,A)=>{A.sd(10+Math.floor(p*8));A.L.intensity=.7+Math.random()*.6;C.shakeCin=.05}},
  {d:8,from:[-1.0,2.2,1.1],to:[-.8,2.1,.9],at:[.25,1.0,-.1],fov:[62,56],say:['ir','Iri... se você estiver em algum lugar desta cidade, espero que esteja menos cansada do que eu.'],
   fn:(p,t,A)=>{A.sd(18+Math.floor(p*7));A.L.intensity=Math.random()<.15?.1:.8;C.shakeCin=.06}},
  {d:7,from:[.95,1.45,-.75],to:[.75,1.45,-.5],at:[.3,1.35,.45],fov:[46,42],say:['vo','Cada andar é uma promessa de que alguém, em algum lugar, ainda tem um quarto só pra si.'],
   fn:(p,t,A)=>{A.sd(25+Math.floor(p*5));A.L.intensity=Math.random()<.25?.15:.9;C.shakeCin=.05}},
  {d:8,from:[.95,1.75,1.0],to:[.7,1.6,.2],at:[0,1.3,-8],fov:[62,60],say:['vo','A porta abre. E a cidade, de algum jeito, veio junto.'],
   fn:(p,t,A)=>{A.sd(30);if(p<.03&&!A.m2){A.m2=1;SFX.tone(1200,.5,{v:.2});SFX.tone(900,.9,{v:.14,at:.35})}
     A.cor.visible=true;A.door(ease(Math.min(1,p*2.2)));A.cl.intensity=Math.random()<.3?.2:1.1;C.shakeCin=p<.15?.05:0}}
 ]};
function startLift(a){
  LOCK=1;EDT=0;EDO=0;
  C.cut('hlift',()=>{
    try{buildRoom()}catch(e){console.error(e)}
    const o=roomO();P.x=o.x;P.z=o.z-10.6;P.y=RY;P.vy=0;yaw=Math.PI;pitch=0;
    C.fadeTo(1,1);setTimeout(()=>{C.fadeTo(0,1800);LOCK=0},350);
    Q.next(a);
  });
}

/* ---------- quarto do 30º andar ---------- */
const mcache={};
const MT=(c,m,r)=>mcache[c+'_'+m+'_'+r]||(mcache[c+'_'+m+'_'+r]=new T.MeshStandardMaterial({color:c,metalness:m==null?.1:m,roughness:r==null?.9:r,flatShading:true}));
function buildRoom(){
  if(ROOM)return ROOM;
  const o=roomO(),g=new T.Group();g.position.set(o.x,RY,o.z);
  const boxes=[];ROOM={g,boxes,lights:[],o,smoke:[],doorOpen:false};
  const B=(mat,x0,x1,y0,y1,z0,z1,solid,vis)=>{
    if(vis!==0){const m=new T.Mesh(new T.BoxGeometry(x1-x0,y1-y0,z1-z0),mat);m.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);g.add(m)}
    if(solid){const b={x0:o.x+x0,x1:o.x+x1,y0:RY+y0,y1:RY+y1,z0:o.z+z0,z1:o.z+z1};boxes.push(b);return b}
  };
  const wall=MT(0x4a463b,.1,.95),wall2=MT(0x3b3a32,.1,.95),flo=MT(0x2a2520,.1,.95),ceil=MT(0x2f2c27,.1,1),rust=MT(0x5a3a22,.3,.8),dirt=MT(0x161310,0,1),metal=MT(0x55595f,.6,.5),wood=MT(0x3a2a1c,.1,.9);
  // chão
  B(flo,-1.5,1.5,-.5,0,-12.3,-3.4,1);B(flo,-4.35,4.35,-.5,0,-3.65,4.3,1);B(MT(0x2c2824,.2,.9),-2.4,2.4,-.5,0,4.3,6.7,1);
  // corredor
  B(wall2,-1.8,-1.5,0,2.9,-12.3,-3.4,1);B(wall2,1.5,1.8,0,2.9,-12.3,-3.4,1);B(wall2,-1.8,1.8,0,2.9,-12.45,-12.15,1);B(ceil,-1.8,1.8,2.9,3.2,-12.45,-3.4,0);
  // porta do elevador (fundo do corredor)
  B(metal,-.8,0,0,2.3,-12.15,-12.05,0);B(metal,0,.8,0,2.3,-12.15,-12.05,0);
  B(GL(0xff9a3c),-.12,.12,2.45,2.6,-12.14,-12.1,0);
  // portas escuras do corredor + sujeira
  const nums=['3011','3013','3010','3014'];
  for(let i=0;i<4;i++){
    B(wood,-1.5,-1.42,0,2.1,-5-i*2,-4.1-i*2,0);B(wood,1.42,1.5,0,2.1,-6.2-i*2,-5.3-i*2,0);
    B(dirt,-1.49,-1.4,0,.02,-5.6-i*2,-4.2-i*2,0);
  }
  for(let i=0;i<9;i++)B(dirt,-1.2+Math.random()*2.4,-.9+Math.random()*2,.001,.03,-11+Math.random()*7,-10.6+Math.random()*7,0);
  for(let i=0;i<6;i++)B(MT([0x6b5a3a,0x3c4a3a,0x57514a][i%3],.1,1),-1.3+Math.random()*2.6,-1.1+Math.random()*2.2,0,.18+Math.random()*.2,-11+Math.random()*7,-10.7+Math.random()*7,0);
  // parede da porta 3012 (com vão)
  B(wall,-4.35,-.5,0,2.8,-3.65,-3.35,1);B(wall,.5,4.35,0,2.8,-3.65,-3.35,1);B(wall,-.5,.5,2.2,2.8,-3.65,-3.35,0);
  // porta (pivô na dobradiça)
  const piv=new T.Group();piv.position.set(-.5,0,-3.5);g.add(piv);
  const dm=new T.Mesh(new T.BoxGeometry(1,2.2,.1),MT(0x4b3524,.1,.9));dm.position.set(.5,1.1,0);piv.add(dm);
  const sg=document.createElement('canvas');sg.width=128;sg.height=64;const sx=sg.getContext('2d');sx.fillStyle='#b89a5a';sx.fillRect(0,0,128,64);sx.fillStyle='#2a2118';sx.font='bold 40px monospace';sx.textAlign='center';sx.fillText('3012',64,46);
  const sp=new T.Mesh(new T.PlaneGeometry(.28,.14),new T.MeshBasicMaterial({map:new T.CanvasTexture(sg)}));sp.position.set(.5,1.7,-.06);sp.rotation.y=Math.PI;piv.add(sp);
  ROOM.piv=piv;ROOM.doorBox=B(wall,-.5,.5,0,2.2,-3.58,-3.42,1,0);
  // quarto: paredes
  B(wall,-4.5,-4.35,0,2.8,-3.65,4.3,1);B(wall,4.35,4.5,0,2.8,-3.65,4.3,1);
  B(wall,-4.5,-1.3,0,2.8,4.3,4.45,1);B(wall,1.3,4.5,0,2.8,4.3,4.45,1);B(wall,-1.3,1.3,2.2,2.8,4.3,4.45,0);
  B(ceil,-4.5,4.5,2.8,3.1,-3.65,4.45,0);
  // manchas/descascado
  for(let i=0;i<14;i++){const x=-4.3+Math.random()*8.6,y=.4+Math.random()*2,w=.3+Math.random()*.8;B(Math.random()<.5?dirt:rust,x,x+w,y,y+.3+Math.random()*.9,-3.34,-3.32,0)}
  for(let i=0;i<8;i++){const z=-3+Math.random()*7,y=.5+Math.random()*1.6;B(Math.random()<.5?dirt:wall2,4.34,4.35,y,y+.4+Math.random()*.7,z,z+.5+Math.random()*.9,0)}
  for(let i=0;i<10;i++)B(dirt,-3.5+Math.random()*7,-3.4+Math.random()*7.4,.001,.02,-3+Math.random()*6.5,-2.2+Math.random()*6.5,0);
  // cama
  B(MT(0x2a2018,.2,.9),-4.15,-1.95,0,.45,-1.75,-.05,0);
  B(MT(0x8a8068,0,1),-4.1,-2.0,.45,.62,-1.7,-.1,0);
  B(MT(0x6b6a60,0,1),-3.0,-2.0,.62,.7,-1.65,-.15,0);B(MT(0xb0a88e,0,1),-4.08,-3.55,.62,.76,-1.6,-1.0,0);B(MT(0xb0a88e,0,1),-4.08,-3.55,.62,.76,-.8,-.2,0);
  B(dirt,-3.6,-3.0,.621,.63,-1.3,-.6,0);
  B(null,-4.15,-1.95,0,.65,-1.75,-.05,1,0);
  // criado-mudo + abajur quebrado
  B(wood,-4.15,-3.55,0,.55,.1,.7,1);B(MT(0x777777,.5,.5),-3.95,-3.9,.55,.9,.35,.4,0);B(MT(0xb8a97a,0,1),-4.02,-3.82,.85,1.05,.26,.5,0);
  // cozinha suja
  B(MT(0x6a6760,.3,.6),2.2,4.35,0,.9,-3.35,-2.7,1);B(MT(0x2c2f30,.4,.5),3.4,3.9,.9,.92,-3.3,-2.8,0);B(MT(0x8a8d8f,.5,.5),3.55,4.3,0,1.0,-2.6,-2.0,1);
  for(let i=0;i<5;i++)B(MT([0x6b3a2a,0x395245,0x777064][i%3],.1,1),2.3+i*.35,2.5+i*.35,.9,1.02+Math.random()*.1,-3.3,-3.0,0);
  // mesa + cadeira
  B(wood,2.2,3.3,.72,.78,.9,1.6,0);B(wood,2.25,2.33,0,.72,.95,1.03,0);B(wood,3.17,3.25,0,.72,1.47,1.55,0);B(null,2.2,3.3,0,.78,.9,1.6,1,0);
  B(wood,3.4,3.9,.42,.46,.2,.7,0);B(wood,3.4,3.9,.46,.9,.66,.7,0);B(null,3.4,3.9,0,.9,.2,.7,1,0);
  // TV quebrada
  B(MT(0x101214,.3,.5),4.05,4.3,1.0,1.7,-.9,.2,0);const stat=B(GL(0x1a2226),4.04,4.05,1.05,1.65,-.85,.15,0);
  // lixo
  for(let i=0;i<22;i++){const x=-3.8+Math.random()*7.6,z=-3+Math.random()*6.8;B(MT([0x6b5a3a,0x3c4a3a,0x7a7468,0x4a3029][i%4],.1,1),x,x+.1+Math.random()*.2,0,.08+Math.random()*.15,z,z+.1+Math.random()*.2,0)}
  // cortina rasgada + vidro quebrado
  const cur=new T.Mesh(new T.PlaneGeometry(1.1,2.2),new T.MeshStandardMaterial({color:0x5a2a2a,side:T.DoubleSide,transparent:true,opacity:.8,roughness:1}));cur.position.set(-1.0,1.3,4.25);g.add(cur);
  const cur2=cur.clone();cur2.position.x=1.0;g.add(cur2);ROOM.cur=[cur,cur2];
  B(MT(0x8fb8c8,0,.1),-1.3,-1.25,.3,2.2,4.32,4.34,0,1);ROOM.vid=g.children[g.children.length-1];if(ROOM.vid.material)ROOM.vid.material=new T.MeshStandardMaterial({color:0x8fb8c8,transparent:true,opacity:.25,roughness:.1});
  // varanda: grade visual + paredes invisíveis altas
  const R=MT(0x3d4044,.7,.5);
  B(R,-2.45,-2.35,.9,1.0,4.45,6.7,0);B(R,2.35,2.45,.9,1.0,4.45,6.7,0);B(R,-2.45,2.45,.9,1.0,6.6,6.7,0);
  for(let i=0;i<=8;i++){const x=-2.4+i*.6;B(R,x-.03,x+.03,0,.95,6.62,6.68,0)}
  for(let i=0;i<=4;i++){const z=4.5+i*.55;B(R,-2.44,-2.38,0,.95,z-.03,z+.03,0);B(R,2.38,2.44,0,.95,z-.03,z+.03,0)}
  B(null,-2.55,-2.35,0,6,4.45,6.8,1,0);B(null,2.35,2.55,0,6,4.45,6.8,1,0);B(null,-2.55,2.55,0,6,6.6,6.8,1,0);
  // cadeira de plástico + guimbas
  B(MT(0x6e7a6a,0,1),1.2,1.7,.38,.43,5.2,5.7,0);B(MT(0x6e7a6a,0,1),1.2,1.7,.43,.9,5.62,5.7,0);B(null,1.2,1.7,0,.9,5.2,5.7,1,0);
  for(let i=0;i<6;i++)B(MT(0xd8d2c0,0,1),-.4+Math.random()*1.4,-.35+Math.random()*1.4,0,.02,5+Math.random()*1.2,5.1+Math.random()*1.2,0);
  // luzes
  const l1=new T.PointLight(0xffc27a,1.0,9);l1.position.set(0,2.4,.4);g.add(l1);ROOM.l1=l1;
  const l2=new T.PointLight(0x9fc4ff,1.0,11);l2.position.set(0,2.5,-8);g.add(l2);ROOM.l2=l2;
  const l3=new T.PointLight(0xff4aa8,1.1,18);l3.position.set(0,-2,8.5);g.add(l3);const l4=new T.PointLight(0x35e8ff,.9,18);l4.position.set(-3,-3,9);g.add(l4);
  const bulb=new T.Mesh(new T.SphereGeometry(.07,8,8),GL(0xffe2a8));bulb.position.set(0,2.55,.4);g.add(bulb);
  sc.add(g);C.xbox=boxes;
  return ROOM;
}
function destroyRoom(){
  if(!ROOM)return;sc.remove(ROOM.g);ROOM.g.traverse(o=>{if(o.geometry)o.geometry.dispose()});
  for(const s of ROOM.smoke)sc.remove(s.m);ROOM=null;C.xbox=null;
}
function roomLocal(){const o=roomO();return {x:P.x-o.x,z:P.z-o.z,in:ROOM&&P.y>RY-2&&P.y<RY+6}}

/* ---------- interações do quarto ---------- */
function roomHint(){
  if(!ROOM||C.cin||C.dlg)return null;
  if(BED.st==1)return touch?'Esperando... (USAR: dormir sozinho)':'Braços abertos, esperando... (E: dormir sozinho)';
  if(LOCK)return '';
  const s=q1(),l=roomLocal();if(!s||!l.in)return null;
  const k=s.s&&s.s.k;
  if(k=='door'&&!ROOM.doorOpen&&Math.hypot(l.x,l.z+3.5)<2.4)return 'E: abrir a porta do 3012';
  if(k=='smoke'&&l.z>4.6)return 'E: fumar um cigarro';
  if(k=='bed'&&Math.hypot(l.x-BX,l.z-BZ)<2.6)return 'E: deitar na cama';
  return null;
}
function roomUse(){
  if(!ROOM)return false;
  if(BED.st==1){soloSleep();return true}
  if(LOCK||C.cin||C.dlg)return LOCK?true:false;
  const s=q1(),l=roomLocal();if(!s||!l.in)return false;const k=s.s&&s.s.k;
  if(k=='door'&&!ROOM.doorOpen&&Math.hypot(l.x,l.z+3.5)<2.4){openDoor(s.a);return true}
  if(k=='smoke'&&l.z>4.6){smoke(s.a);return true}
  if(k=='bed'&&Math.hypot(l.x-BX,l.z-BZ)<2.6){bedUse(s.a);return true}
  return false;
}
const oHint=C.hint;C.hint=()=>{let r=null;try{r=roomHint()}catch(e){}return r!=null?r:oHint()};
const oUse=use;use=()=>{try{if(roomUse())return}catch(e){console.error(e)}oUse()};

function openDoor(a){
  ROOM.doorOpen=true;SFX.door&&SFX.door();LOCK=1;
  const t0=performance.now();
  const iv=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/1300);ROOM.piv.rotation.y=-ease(k)*1.7;if(k>=1){clearInterval(iv);LOCK=0}},16);
  const i=ROOM.boxes.indexOf(ROOM.doorBox);if(i>=0)ROOM.boxes.splice(i,1);
  Q.next(a);
  setTimeout(()=>say('vo','O quarto tinha o cheiro do resto da cidade: ferrugem, mofo e gente que foi embora sem avisar.',6200),1700);
}

/* ---------- cigarro, chuva ---------- */
function smoke(a){
  LOCK=1;const o=roomO(),t0=performance.now();
  P.x=o.x+.2;P.z=o.z+5.4;P.y=RY;P.vy=0;yaw=Math.PI;
  const cg=new T.Group(),cb=new T.Mesh(new T.BoxGeometry(.025,.025,.13),new T.MeshBasicMaterial({color:0xf0ebe0})),ember=new T.Mesh(new T.BoxGeometry(.03,.03,.03),new T.MeshBasicMaterial({color:0xff6a1a}));
  ember.position.z=-.07;cg.add(cb,ember);cg.position.set(0,-.62,-.05);
  let armOn=false;const lt=new T.PointLight(0xff8a2a,0,3);
  const hold=()=>{try{CHR.AR.add(cg);CHR.AR.add(lt)}catch(e){}};hold();
  let sm=0,rained=false;
  CAMH=()=>{
    const k=(performance.now()-t0)/1000;
    CHR.g.visible=true;CHR.g.position.set(o.x+.2,RY,o.z+5.4);CHR.g.rotation.y=Math.PI;
    const raise=k>1.1&&k<12?ease(Math.min(1,(k-1.1)/.9)):(k>=12?1-ease(Math.min(1,(k-12)/.8)):0);
    CHR.AR.rotation.x=raise*2.3;lt.intensity=(k>1.1&&k<2.6)?1.4+Math.random():.35;
    const kk=Math.min(1,k/14);
    cam.position.set(o.x+lerp(4.3,3.1,kk),RY+lerp(1.75,1.62,kk),o.z+lerp(5.9,5.5,kk));
    cam.lookAt(o.x+.2,RY+1.55,o.z+5.4);
    if(k>2.4&&k<11&&k>sm){sm=k+.16;puff(o.x+.28,RY+1.62,o.z+5.55)}
    if(rained&&k>9)ROOM.l3boost=1;
  };
  run([
   [300,()=>say('vo','Um cigarro amassado. O último do maço. Como tudo aqui, já nasceu gasto.',4300)],
   [900,()=>SFX.click&&SFX.click()],
   [1500,()=>say('vo','A cidade lá embaixo respira por tubos e neon. E eu aqui em cima, tentando lembrar a última vez que respirei sem pensar nisso.',7200)],
   [7600,()=>{flash();SFX.burst&&SFX.burst(2.2,{f:140,to:40,v:.5,k:'p'});C.noRain=false;F().rained=1;C.rain=.95;C.rainT=300;SFX.rain&&SFX.rain(.95);rained=true}],
   [900,()=>say('vo','...Começou a chover. Até o céu daqui é um teto, e mesmo assim chove.',4600)],
   [3800,()=>say('vo','Melhor entrar.',2000)],
   [1900,()=>{CAMH=null;try{CHR.AR.remove(cg);CHR.AR.remove(lt)}catch(e){}CHR.AR.rotation.x=0;LOCK=0;P.vy=0;F().rained=1;Q.next(a)}]
  ]);
}
function puff(x,y,z){
  const m=new T.Mesh(new T.SphereGeometry(.09,8,8),new T.MeshBasicMaterial({color:0xb8bcc2,transparent:true,opacity:.5,fog:true}));m.position.set(x,y,z);sc.add(m);
  ROOM&&ROOM.smoke.push({m,t:0,vx:(Math.random()-.5)*.3,vz:.1+Math.random()*.2});
}

/* ---------- cama, abraço, noite ---------- */
const partners=()=>{if(!ROOM)return[];const o=roomO();return Object.keys(RM_).map(id=>({id,p:RM_[id]})).filter(e=>e.p.y>RY-3&&Math.abs(e.p.x-o.x)<7&&Math.abs(e.p.z-o.z)<10)};
const lyingQ=new T.Quaternion(),mx=new T.Matrix4(),V=(x,y,z)=>new T.Vector3(x,y,z);
function layQ(f){ // cabeça a oeste, rosto virado para f
  const Y=V(-1,0,0),Z=f.clone().multiplyScalar(-1),X=new T.Vector3().crossVectors(Y,Z);
  mx.makeBasis(X,Y,Z);return new T.Quaternion().setFromRotationMatrix(mx);
}
const QS=layQ(V(0,1,0)),QN=layQ(V(0,0,1)),QSo=layQ(V(0,0,-1));
const FEET=-2.15;
function bedSpot(role){ // role: 'wait' | 'a' | 'b' | 'solo'
  const o=roomO();
  if(role=='a'||role=='wait')return {x:o.x+FEET,y:RY+(role=='wait'?.8:.84),z:o.z+BZ-.28};
  if(role=='b')return {x:o.x+FEET,y:RY+.84,z:o.z+BZ+.28};
  return {x:o.x+FEET,y:RY+.8,z:o.z+BZ};
}
function setArmsOpen(av,on){
  if(!av||!av.AL)return;if(av.__z==null)av.__z=[av.AL.rotation.z,av.AR.rotation.z];
  if(on){const sl=Math.sign(av.AL.position.x)||1;av.AL.rotation.z=sl*1.35;av.AR.rotation.z=-sl*1.35}
  else{av.AL.rotation.z=av.__z[0];av.AR.rotation.z=av.__z[1]}
}
function applyLay(av,st){
  if(!av||!av.g)return;
  if(st==1){av.g.quaternion.copy(QS);setArmsOpen(av,true)}
  else if(st==3){av.g.quaternion.copy(QN);setArmsOpen(av,false);av.AL.rotation.x=av.AR.rotation.x=1.45}
  else if(st==2){av.g.quaternion.copy(QSo);setArmsOpen(av,false);av.AL.rotation.x=av.AR.rotation.x=1.45}
  else if(st==4){av.g.quaternion.copy(QS);setArmsOpen(av,false)}
}
const oNF=netFrame;
netFrame=dt=>{oNF(dt);try{for(const id in RM_){const p=RM_[id];if(p.bd&&(!ROOM||p.y<RY-3))p.bd=0;
  if(p.bd){applyLay(p.C,p.bd);p.__lay=1}
  else if(p.__lay&&p.C&&p.C.g){setArmsOpen(p.C,false);p.C.g.rotation.set(0,p.yaw||0,0);p.C.g.quaternion.setFromEuler(p.C.g.rotation);if(p.C.AL){p.C.AL.rotation.x=p.C.AR.rotation.x=0}p.__lay=0}}}catch(e){}};
const oApply=apply;
apply=m=>{
  try{
    if(m&&m.t=='lf'){const z=q1();if(z&&z.s&&z.s.k=='lift'&&nearLift()&&!liftBusy){EDT=1;startLift(z.a)}return}
    if(m&&m.t=='bd'){
      const p=RM_[m.id];
      if(p){p.bd=m.s||0;if(m.s==2&&m.to&&RM_[m.to])RM_[m.to].bd=3;if(m.s==2&&m.to===myId&&BED.st==1)hugStart()}
      if(m.s==1&&BED.st==1&&String(m.id)<String(myId)){ // empate: quem tem id maior entra pulando
        const e={id:m.id,p:RM_[m.id]};if(e.p){BED.st=0;send({t:'bd',s:0});joinHug(e)}}
      return;
    }
  }catch(e){console.error(e)}
  return oApply(m);
};
function sendBd(s,to){if(netOn)try{send({t:'bd',s,to})}catch(e){}}

function lookCam(spot,fy,yw,pt,sway,t){
  cam.position.set(spot.hx,spot.hy+Math.sin(t*1.3)*sway,spot.hz);cam.rotation.set(pt,yw,0,'YXZ');
}
function bedUse(a){
  if(BED.st)return;BED.a=a;
  const ps=partners(),w=ps.find(e=>e.p.bd==1);
  if(w){joinHug(w);return}
  if(netOn&&Object.keys(RM_).length)lieWait();else soloSleep(true);
}
function moveTo(spot,ms,fn){ // desliza o jogador até a cama
  LOCK=1;const o={x:P.x,y:P.y,z:P.z},t0=performance.now();
  const iv=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/ms),e=ease(k);P.x=lerp(o.x,spot.x,e);P.z=lerp(o.z,spot.z,e);P.y=lerp(o.y,spot.y,e)+Math.sin(k*Math.PI)*.35;P.vy=0;if(k>=1){clearInterval(iv);fn&&fn()}},16);
}
function lieWait(){
  BED.st=1;SFX.click&&SFX.click();
  moveTo(bedSpot('wait'),1100,()=>{
    sendBd(1);
    const t0=performance.now();
    CAMH=(t,dt)=>{if(BED.st!=1)return;const k=(performance.now()-t0)/1000,sp=bedSpot('wait');
      cam.position.set(sp.x-1.7,sp.y+.35+Math.sin(k*1.2)*.015,sp.z);cam.rotation.set(1.25,Math.PI/2,0,'YXZ')};
    say('vo','Deitei primeiro. Abri os braços sem pensar. Sozinho, o espaço ao lado parece ainda maior.',6000);
  });
}
function hugEffect(){
  const h=el('position:fixed;left:50%;top:40%;font-size:64px;z-index:60;pointer-events:none;transition:all 2.4s ease-out;opacity:1;transform:translate(-50%,0)','💗');
  requestAnimationFrame(()=>{h.style.transform='translate(-50%,-90px)';h.style.opacity=0});setTimeout(()=>h.remove(),2600);
  SFX.tone&&(SFX.tone(660,.5,{v:.12}),SFX.tone(880,.8,{v:.1,at:.25}));
  try{unlock('hug')}catch(e){}
}
function hugStart(){ // eu sou quem estava deitado: o outro se jogou nos meus braços
  BED.st=2;hugEffect();const sp=bedSpot('a');P.x=sp.x;P.y=sp.y;P.z=sp.z;
  const t0=performance.now(),a0=cam.rotation.y;
  CAMH=()=>{const k=Math.min(1,(performance.now()-t0)/1400),e=ease(k);cam.position.set(sp.x-1.75,sp.y+.35,sp.z);cam.rotation.set(lerp(1.25,-.05,e),lerp(Math.PI/2,Math.PI,e),0,'YXZ')};
  RM_&&Object.values(RM_).forEach(p=>{if(p.bd==2)p.bd=2});
  setTimeout(sleepNight,4200);
}
function joinHug(w){
  BED.st=2;LOCK=1;SFX.click&&SFX.click();
  const sp=bedSpot('b'),o={x:P.x,y:P.y,z:P.z},t0=performance.now(),D=1250;
  say('vo','Ele já estava com os braços abertos. Eu não pensei. Só me joguei.',4500);
  CAMH=()=>{
    const k=Math.min(1,(performance.now()-t0)/D),e=ease(k);
    P.x=lerp(o.x,sp.x,e);P.z=lerp(o.z,sp.z,e);P.y=lerp(o.y,sp.y,e)+Math.sin(k*Math.PI)*.9;P.vy=0;
    const hx=lerp(P.x,sp.x-1.75,k),hy=lerp(P.y+1.5,sp.y+.3,k),hz=P.z;
    cam.position.set(hx,hy,hz);cam.rotation.set(lerp(-.1,-.05,k),lerp(yaw,0,e),0,'YXZ');
  };
  setTimeout(()=>{P.x=sp.x;P.y=sp.y;P.z=sp.z;sendBd(2,w.id);if(w.p)w.p.bd=3;hugEffect();
    const t1=performance.now();CAMH=()=>{cam.position.set(sp.x-1.75,sp.y+.32,sp.z);cam.rotation.set(-.05,0+Math.sin((performance.now()-t1)/900)*.02,0,'YXZ')}},D);
  setTimeout(sleepNight,D+3500);
}
function soloSleep(fromWait){
  if(BED.st==2||BED.st==3)return;
  if(fromWait)sendBd(0);
  BED.st=3;const run_=()=>{
    const t0=performance.now();
    CAMH=()=>{const sp=bedSpot('solo');cam.position.set(sp.x-1.75,sp.y+.35+Math.sin((performance.now()-t0)/1200)*.015,sp.z);cam.rotation.set(1.25,Math.PI/2,0,'YXZ')};
    say('vo','Boa noite, cidade.',2200);setTimeout(sleepNight,3600);
  };
  moveTo(bedSpot('solo'),fromWait?300:1100,run_);
}
function sleepNight(){
  if(BED.st==4)return;BED.st=4;
  C.fadeTo(1,1600,'A NOITE PASSA');SFX.sleep&&SFX.sleep();
  setTimeout(()=>{
    P.hp=MH();C.wanted=0;sendBd(0);
    C.rain=.15;C.rainT=60;SFX.rain&&SFX.rain(.15);
    const H=hotelL();
    destroyRoom();CAMH=null;BED={st:0};LOCK=1;
    if(H){P.x=H.liftIn.x;P.z=H.liftIn.z;P.y=0;P.vy=0;yaw=yawTo(H.liftIn,H.liftAt);pitch=0;C.S.bed={id:'hotel30',name:'Hotel Poeira',x:H.liftIn.x,z:H.liftIn.z}}
    F().tutDone=1;F().hKey=1;
    try{C.save()}catch(e){}
    C.toast('Progresso salvo','Cama: Hotel Poeira · 3012');
  },3400);
  setTimeout(()=>{C.fadeTo(0,2200);},4600);
  setTimeout(()=>{say('vo','Amanheceu... ou o que passa por amanhecer aqui. Descemos sem olhar pra trás. A cidade continuava ali, igualzinha, esperando.',7500);LOCK=0},5600);
  setTimeout(()=>{const s=q1();if(s)Q.next(s.a)},9500);
}

/* ---------- avanço de missão + tick ---------- */
const oNext=Q.next;
Q.next=function(a){
  const r=oNext.apply(this,arguments);
  try{
    const s=q1();
    if(a&&a.id===1&&s&&s.s&&s.s.k=='lift'&&!F().hKey){F().hKey=1;SFX.pickup&&SFX.pickup();C.toast('Chave recebida','Quarto 3012 · 30º andar')}
  }catch(e){}
  return r;
};
const oStart=Q.start;
Q.start=function(q){
  try{
    if(q&&typeof q.id=='number'&&q.id>=3&&q.id<=5&&F().tutDone){
      const S=C.S;S.q.done[q.id]=1;S.flags.main=q.id;const nx=Q.MAIN[q.id];if(nx)Q.start(nx);return;
    }
  }catch(e){console.error(e)}
  return oStart.apply(this,arguments);
};
let tt=0;
const oTick=C.tick;
C.tick=(t,dt)=>{
  const live=C.ready&&typeof started!='undefined'&&started&&!C.cin;
  let s=null;
  if(live){try{
    s=q1();
    document.body.classList.toggle('unarmed',!!C.unarmed);
    if(s){ // sem chuva do ônibus até a varanda
      const i1=s.a.i,iBack=s.idx('back');
      C.noRain=i1>=1&&i1<iBack&&!F().rained;
      if(C.noRain){C.rain=0;C.rainT=Math.max(C.rainT||0,30)}
    }
    if(ROOM&&P.y>RY-2){C.inside=ROOM&&roomLocal().z<4.2?{lm:null,kind:'quarto',name:'Quarto 3012'}:null}
    if(LOCK){for(const k in K)K[k]=0;jx=jy=0;vx=vz=0;fire=0;P.vy=0}
  }catch(e){if(!warned++)console.error('hotel pre',e)}}
  oTick(t,dt);
  if(!live)return;
  try{
    if(C.noRain&&C.rain){C.rain=0}
    if(C.unarmed&&inv.length>1){inv.shift();cur=0;C.unarmed=false;C.S.unarmed=0;document.body.classList.remove('unarmed')}
    if(C.unarmed&&CHR.WH)CHR.WH.visible=false;
    /* v12: mãos vazias também esconde a arma em primeira pessoa (variável bare) */
    if(typeof bare!='undefined'){if(C.unarmed){bare=1;C._hb=1}else if(C._hb){bare=0;C._hb=0}}
    arrowTick(t);edoors(dt);
    if(s&&s.s&&s.s.k=='walk'&&C.inside&&C.inside.lm=='hotel')Q.next(s.a);
    if(ROOM){
      ROOM.l1.intensity=.85+Math.random()*.25*(Math.random()<.06?-3:1);ROOM.l2.intensity=Math.random()<.1?.15:1;
      for(let i=0;i<2;i++)ROOM.cur[i].rotation.y=Math.sin(t*.0013+i)*.25;
      for(let i=ROOM.smoke.length-1;i>=0;i--){const p=ROOM.smoke[i];p.t+=dt;p.m.position.y+=dt*.4;p.m.position.x+=p.vx*dt;p.m.position.z+=p.vz*dt;p.m.scale.setScalar(1+p.t*1.4);p.m.material.opacity=Math.max(0,.5-p.t*.2);if(p.t>2.5){sc.remove(p.m);ROOM.smoke.splice(i,1)}}
    }
    if(s&&ROOM){
      const k=s.s&&s.s.k,l=roomLocal();
      if(k=='back'&&l.z<3.9&&l.in&&!seenBack){seenBack=1;setTimeout(()=>{const z=q1();if(z&&z.s&&z.s.k=='back')Q.next(z.a)},1500);setTimeout(()=>say('ir','Cansado demais pra tirar a roupa. A cama serve.',4000),1700)}
      if(k=='back'&&l.z>3.9)seenBack=0;
      if(l.in&&!F().seenRoom&&l.z>-2.6&&k!='door'){F().seenRoom=1}
    }
    if(CAMH)CAMH(t,dt);
  }catch(e){if(warned++<3)console.error('hotel post',e)}
};
C.tutHotel=1;
})();
