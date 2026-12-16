/* MEGASTRUCTURE · cutscenes 3D em tempo real */
(()=>{
const C=CITY,OX=60000,UB=new T.BoxGeometry(1,1,1),pick=C.pick;
const sm={},STD=(c,m,r)=>sm[c+'_'+m+'_'+r]||(sm[c+'_'+m+'_'+r]=new T.MeshStandardMaterial({color:c,metalness:m==null?.4:m,roughness:r==null?.7:r,flatShading:true})),GL=c=>new T.MeshBasicMaterial({color:c});
const bx=(g,m,x,y,z,w,h,d,ry)=>{const o=new T.Mesh(UB,m);o.position.set(x,y,z);o.scale.set(w,h,d);if(ry)o.rotation.y=ry;g.add(o);return o};
const lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),V3=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
const CHAR={ir:['Você','#9ae8ff',1,1],vo:['Você (narração)','#9ae8ff',1,.92],qz:['Madame Quartzo','#ff9ac8',1.0,.95],ke:['Keko','#ffd24a',1.8,1.15],ol:['Profeta Olavo','#ff6a5a',1.2,1.2],au:['AUDITOR','#ff3a2f',.12,.75],ri:['Iri','#5dff9a',1.25,1],ru:['Capitão Ruan','#c9bba5',.6,.9],fl:['Irmã Calada','#c9a8ff',.95,.8],gu:['Guarda','#ff8a3a',.3,.8]};
/* ---- cenários ---- */
function canyon(g,o){o=o||{};const M=C.mats(),B=new C.Bat(),r=rng(o.seed||5),len=o.len||90;
 B.quad(M.ground,[-len,0,40],[len,0,40],[len,0,-40],[-len,0,-40],0x3a3b40,[-len/6,40/6,len/6,40/6,len/6,-40/6,-len/6,-40/6]);
 for(let i=-len;i<len;i+=3)B.quad(M.glow,[i,.03,-.15],[i+1.6,.03,-.15],[i+1.6,.03,.15],[i,.03,.15],0x7a6a2a);
 for(const s of[-1,1]){B.box(M.plain,0,0,s*(10.5),len*2,.25,5,0x55575c,{ao:1});let x=-len;while(x<len){const w=10+r()*8,h=(o.low?14:28)+r()*(o.low?18:70),z=s*(14+w/2+r()*2);B.box(M.fac[(r()*4)|0],x+w/2,0,z,w,h,w,C.pickCol(r,[0xa4a8b0,0x9a9088,0x8a9496,0x8a8a98]),{ao:.45});if(r()<.7){const nc=C.NEON[r()*6|0];B.box(M.glow,x+w/2,2,z-s*(w/2+.05),.3,Math.min(h*.7,30),.3,nc,{ao:1});B.halo(x+w/2,Math.min(h*.5,15),z-s*(w/2+.6),Math.min(h,30)*.8,nc,false,.45)}
   if(r()<.8){const nc=C.NEON[r()*6|0];B.sign((r()*C.SIGNS.length)|0,x+w/2,5+r()*3,z-s*(w/2+.2),4,0);B.halo(x+w/2,6,z-s*(w/2+.5),7,nc,false,.45)}x+=w+1+r()*3}
  for(let i=-len;i<len;i+=15){B.box(M.metal,i,0,s*8.6,.3,5.2,.3,0x2a2c30,{ao:1});B.box(M.glow,i,5.1,s*8.4,.5,.14,.5,0xffd9a0,{ao:1});B.halo(i,4.9,s*8.4,6,0xffd9a0,false,.6);B.halo(i,.05,s*8.4,10,0xffd9a0,true,.35)}}
 for(let i=-len;i<len;i+=45){B.cyl(M.metal,i,0,-60-r()*20,7,300,12,0x4a4d54,{ao:.5,ts:20})}
 for(let i=-len;i<len;i+=30)B.box(M.metal,i,150,0,5,6,300,0x2c2e34,{ao:1});
 B.quad(M.plain,[-len,150,-150],[len,150,-150],[len,150,150],[-len,150,150],0x1a1b1e);
 B.mesh(g)}
function addLights(g,list){for(const[c,i,d,x,y,z]of list){const l=new T.PointLight(c,i,d);l.position.set(x,y,z);g.add(l)}}
function mkProt(){const d=mkDoll();dressDoll(d,LOOK);d.g.rotation.y=Math.PI;const g=new T.Group();g.add(d.g);g.userData.d=d;return g}
function mkAct(id){const h=[...id].reduce((a,c)=>a+c.charCodeAt(0)*31,7),g=C.cloneDoll(h)||new T.Group();return g}
const walk=(a,t,k=1)=>{const U=a.userData;if(U.d){const d=U.d,s=Math.sin(t*7)*.7*k;d.L.rotation.x=s;d.R.rotation.x=-s;d.AL.rotation.x=-s;d.AR.rotation.x=s}else if(U.L){const s=Math.sin(t*7)*.7*k;U.L[0].rotation.x=s;U.L[1].rotation.x=-s;U.A[0].rotation.x=-s;U.A[1].rotation.x=s}};
const idle=a=>{const U=a.userData;if(U.d){const d=U.d;d.L.rotation.x=d.R.rotation.x=d.AL.rotation.x=d.AR.rotation.x=0}else if(U.L){U.L[0].rotation.x=U.L[1].rotation.x=U.A[0].rotation.x=U.A[1].rotation.x=0}};
const place=(a,x,y,z,ry)=>{a.position.set(x,y,z);if(ry!=null)a.rotation.y=ry};
/* ---- roteiros ---- */
const SC={};
SC.bus={fog:[0x10161c,.011],bg:0x0b1016,music:'cine',build:(g,A)=>{canyon(g,{seed:11,len:110});addLights(g,[[0xffb070,2.2,40,-4,6,8],[0x35e8ff,1.6,50,10,8,-6],[0xff3ea5,1.2,40,-30,8,6]]);
  A.bus=C.mkBus(0x9a4a2a);g.add(A.bus);A.pr=mkProt();g.add(A.pr);A.pr.visible=false;
  const bag=new T.Mesh(UB,STD(0x3a4a3a,.1,.9));bag.scale.set(.4,.5,.25);bag.position.set(.22,.9,.1);A.pr.add(bag);
  bx(g,STD(0x3a3e44,.6,.5),10,0,-9,24,.4,8);bx(g,STD(0x3a3e44,.6,.5),10,5.2,-9,24,.3,8);for(const x of[-1,21])for(const z of[-12,-6])bx(g,STD(0x2a2c30),x,2.6,z,.4,5.2,.4);
  const sg=new T.Mesh(new T.PlaneGeometry(5,1.25),new T.MeshBasicMaterial({map:C.signTex('RODOVIÁRIA  KM 0','#ffb22e'),transparent:true}));sg.position.set(10,4.4,-5);g.add(sg);A.pr.userData.bag=bag;
  A.bus.position.set(-90,0,5);A.bus.rotation.y=Math.PI/2},
 shots:[
  {d:6,from:[-60,26,30],to:[-24,15,26],at:[0,7,0],fov:[62,50],say:['vo','Dizem que embaixo da megaestrutura ficam os que o mundo esqueceu. O Aterro: o último andar. O fim da linha.'],fn:(p,t,A)=>{A.bus.position.x=lerp(-90,-60,p)}},
  {d:7,from:[-20,1.5,14],to:[-6,1.7,11],at:[-30,2,5],atTo:[-12,2,5],fov:[52,42],fn:(p,t,A)=>{const e=1-Math.pow(1-p,2.2);A.bus.position.x=lerp(-60,-8,e);SFX.engineSet(Math.max(0,(1-e)*20+2),24);if(p>.78&&!A.hs){A.hs=1;SFX.burst(.9,{f:3500,to:1500,v:.25,k:'p'})}}},
  {d:4,from:[-2.5,.7,9],to:[-1.5,.9,9],at:[-6,.6,5],fov:[48,40],say:null,fn:(p,t,A)=>{A.bus.position.x=-8;if(p<.1&&!A.dr){A.dr=1;SFX.door();SFX.engine('old',0)}}},
  {d:6,from:[3,1.5,9],to:[1,1.9,9],at:[-6,1.4,4],atTo:[-4,1.5,6],fov:[50,46],say:['vo','Meu nome já não importa. Iri me mandou uma mensagem antes de desaparecer. Eu vim buscá-la.'],fn:(p,t,A)=>{A.pr.visible=true;const e=ease(Math.min(1,p*1.2));place(A.pr,lerp(-6,-1,e),0,lerp(4.2,7.5,e),-.4);walk(A.pr,t,p<.85?1:0);if(p>.85)idle(A.pr)}},
  {d:7,from:[-2,1.3,11.5],to:[0,6,16],at:[-1,1.4,7.5],atTo:[8,28,-20],fov:[55,70],say:['ir','Tanta luz... e nenhuma delas é do céu.'],fn:(p,t,A)=>{place(A.pr,-1,0,7.6,3.0+Math.sin(p*1.5)*.15);idle(A.pr);if(p>.5)A.pr.rotation.y=Math.PI+.2}},
  {d:5,from:[16,20,20],to:[30,36,6],at:[-2,2,6],atTo:[8,40,-30],fov:[58,72],title:['MEGASTRUCTURE','ATERRO — ÚLTIMO ANDAR'],fn:(p,t,A)=>{A.bus.position.x=lerp(-8,60,p*p)}}]};
SC.quartzo={fog:[0x120c0a,.02],bg:0x0a0605,music:'dark',build:(g,A)=>{const wall=STD(0x4a3a30,.1,.9),fl=STD(0x2a2018,.1,.8);bx(g,fl,0,-.1,0,20,.2,16);bx(g,wall,0,3,-8,20,6,.3);bx(g,wall,-10,3,0,.3,6,16);bx(g,wall,10,3,0,.3,6,16);bx(g,STD(0x1a1410),0,6.1,0,20,.3,16);
  bx(g,STD(0x3a2418,.2,.6),0,.55,-2.2,12,1.1,1.2);bx(g,STD(0x8a7a6a,.2,.5),0,1.15,-2.2,12.2,.1,1.4);bx(g,STD(0x2a2018),0,2.6,-7.6,16,3.2,.5);
  for(let i=0;i<28;i++){const m=GL([0xe8603a,0x8ac04a,0xf0c83a,0x6ad8ff,0xff7ab0][i%5]);bx(g,m,-7.5+i*.55,1.6+(i%3)*.8,-7.3,.3,.5,.3)}
  const nz=new T.Mesh(new T.PlaneGeometry(4.5,1.1),new T.MeshBasicMaterial({map:C.signTex('CABO SOLTO','#ff3ea5'),transparent:true}));nz.position.set(0,4.9,-7.7);g.add(nz);
  addLights(g,[[0xff3ea5,2.4,26,0,5,-5],[0xffb070,1.6,24,-5,4,2],[0x35e8ff,1.4,24,6,3,3]]);A.q=mkAct('quartzo');place(A.q,0,0,-3.4,0);g.add(A.q);A.pr=mkProt();place(A.pr,-1,0,1.4,Math.PI);g.add(A.pr);
  for(const x of[-6,-3.5,3.5,6]){const c=new T.Mesh(new T.CylinderGeometry(.3,.3,.7,8),STD(0x3a3a3e));c.position.set(x,.35,.4);g.add(c)}},
 shots:[{d:5,from:[-9,3.5,6],to:[-3,2.6,3],at:[0,1.6,-3],fov:[56,46],say:['qz','Você tem os olhos dela. A mesma teimosia no queixo.']},
  {d:5,from:[1.6,1.5,.4],to:[.6,1.55,-.2],at:[0,1.55,-3.4],fov:[38,32],say:['qz','Iri esteve aqui. Pediu uma dose, mandou uma mensagem e saiu pela porta dos fundos como quem foge de fantasma.']},
  {d:5,from:[-2.4,1.4,2.6],to:[-1.4,1.5,2],at:[-1,1.5,1.4],fov:[40,36],say:['ir','Onde ela foi?']},
  {d:6,from:[1,1.6,-.6],to:[-.5,1.6,-1.6],at:[0,1.55,-3.4],fov:[36,28],say:['qz','À Forja Fria. Pegar o que era "dela". Depois, nada. Se quer ajuda, aprenda a atirar primeiro. Esse bairro não perdoa quem hesita.']}]};
SC.repress={fog:[0x11141a,.014],bg:0x090b10,music:'tense',build:(g,A)=>{canyon(g,{seed:21,len:60,low:1});addLights(g,[[0xff3a2f,1.8,22,0,6,-2],[0x35e8ff,1.5,28,8,7,6]]);A.rob=mkRobotModel('vigia');place(A.rob,0,0,0,0);g.add(A.rob);A.v=mkAct('v1');place(A.v,0,0,-2.1,Math.PI);g.add(A.v);for(let i=0;i<5;i++){const c=mkAct('crowd'+i);place(c,-8+i*3.5,0,12+(i%2)*2,Math.PI);g.add(c);(A.cr=A.cr||[]).push(c)}},
 shots:[{d:5,from:[-14,2.4,10],to:[-9,2,8],at:[0,1.3,0],fov:[54,46],say:['vo','Em Aterro, o silêncio é lei. E a lei tem cassetete.'],fn:(p,t,A)=>{A.v.rotation.x=-.4;A.v.position.y=-.2}},
  {d:5,from:[1.5,1.6,-3.4],to:[.5,1.5,-3],at:[0,1.4,.4],fov:[40,34],fn:(p,t,A)=>{const s=Math.sin(t*5);A.rob.userData.arm.rotation.x=-2.1+Math.max(0,s)*2.2;if(s>.97)SFX.beat(0);A.v.rotation.x=-.6;A.v.position.y=-.35}},
  {d:4,from:[-3,1.2,3],to:[-1.2,1.5,2],at:[0,1.8,.2],fov:[34,28],say:['gu','Cidadão. Excesso de ruído. Dispersar.'],fn:(p,t,A)=>{const k=ease(Math.min(1,p*2));A.rob.rotation.y=lerp(0,Math.PI*.8,k)}},
  {d:5,from:[0,1.7,-.4],to:[0,1.75,.6],at:[0,1.95,3],fov:[28,22],say:['vo','Os olhos dele me encontraram. Alguns segundos. Não era ódio. Era cálculo.'],fn:(p,t,A)=>{A.rob.rotation.y=Math.PI}}]};
SC.prophet={fog:[0x14101c,.014],bg:0x0a0810,music:'cine',build:(g,A)=>{canyon(g,{seed:31,len:60});addLights(g,[[0x9a6bff,2.2,40,0,8,2],[0x35e8ff,1.5,30,6,3,4]]);A.ol=mkAct('olavo');place(A.ol,0,0,4,0);g.add(A.ol);const sg=new T.Mesh(new T.PlaneGeometry(1.6,.5),new T.MeshBasicMaterial({map:C.signTex('O FIM CHEGA SEXTA','#ff3a2f'),transparent:true}));sg.position.set(0,2.6,.2);A.ol.add(sg);
  A.cab=[];for(let i=0;i<10;i++){const c=new T.Mesh(new T.CylinderGeometry(.08,.08,60,5),GL(0x35e8ff));c.position.set(-18+i*4,30,-12);g.add(c);A.cab.push(c)}},
 shots:[{d:6,from:[5,1.4,9],to:[2,1.7,7],at:[0,2,4],fov:[48,36],say:['ol','VOCÊ AÍ! OS CABOS ESTÃO CANTANDO! SEXTA! O TETO VAI ABRIR! ARREPENDA-SE!'],fn:(p,t,A)=>{A.ol.userData.A[1].rotation.x=-2.6+Math.sin(t*6)*.3;A.ol.position.y=Math.abs(Math.sin(t*5))*.1}},
  {d:6,from:[1.4,1.1,7.5],to:[0,2.6,6],at:[0,50,-10],fov:[60,78],say:['ol','Eu vi uma fresta lá em cima! A luz branca! Sua irmã foi chamada! A Sé sabe!'],fn:(p,t,A)=>{A.cab.forEach((c,i)=>{c.material.color.setHex(i%2?0x35e8ff:0xff3ea5);c.scale.x=1+Math.sin(t*9+i)*.8});C.shakeCin=.2}},
  {d:5,from:[0,8,10],to:[0,44,0],at:[0,60,-18],atTo:[0,150,-18],fov:[58,82],say:['vo','Um tremor percorreu a rua. E eu soube: a Sé dos Cabos escondia algo.']}]};
SC.raid={fog:[0x10090a,.012],bg:0x090405,music:'tense',build:(g,A)=>{canyon(g,{seed:41,len:70,low:0});addLights(g,[[0xff3a2f,2.6,44,0,14,-8],[0xff3a2f,1.8,28,14,5,6]]);const tw=STD(0x3a3e46,.7,.4);bx(g,tw,0,22,-22,26,44,20);bx(g,GL(0xff3a2f),0,20,-11.8,18,.6,.2);for(let i=0;i<6;i++)bx(g,GL(0xff3a2f),-9+i*3.6,34,-11.8,.5,8,.2);
  A.rows=[];for(let i=0;i<10;i++){const r=mkRobotModel(i%4==0?'executor':'vigia');place(r,-14+i*3.1,0,-2+(i%2)*2,0);g.add(r);A.rows.push(r)}A.pr=mkProt();place(A.pr,0,0,12,0);g.add(A.pr);A.pr.rotation.y=Math.PI},
 shots:[{d:6,from:[-6,1.4,18],to:[0,1.6,15],at:[0,1.7,11],fov:[44,36],say:['vo','A Delegacia 7. Dez Guardiões imóveis, como estátuas em vigília.'],fn:(p,t,A)=>{idle(A.pr)}},
  {d:6,from:[-20,2,6],to:[20,2.4,6],at:[0,2,-2],fov:[40,44],say:['au','ORDEM. SILÊNCIO. OBEDIÊNCIA. Identifique-se, cidadão desconhecido.']},
  {d:6,from:[0,3,-1.4],to:[0,12,10],at:[0,2,-6],atTo:[0,20,-18],fov:[36,64],say:['vo','Era a voz do Auditor. Vinha de todas as luzes ao mesmo tempo.']}]};
SC.iri={fog:[0x06121a,.02],bg:0x040a10,music:'sad',build:(g,A)=>{const w=STD(0x2a3036,.3,.8);bx(g,STD(0x1a1e22),0,-.1,0,16,.2,16);bx(g,w,0,3,-8,16,6,.3);bx(g,w,-8,3,0,.3,6,16);bx(g,w,8,3,0,.3,6,16);bx(g,STD(0x14181c),0,6,0,16,.3,16);
  bx(g,STD(0x23282e,.6,.4),0,.5,-4,3,1,1.4);const hg=new T.Mesh(new T.CylinderGeometry(.9,1.1,.12,16),GL(0x35e8ff));hg.position.set(0,1.05,-4);g.add(hg);
  A.ri=mkAct('iri');A.ri.traverse(o=>{if(o.isMesh&&o.material&&!o.userData.cl){o.material=new T.MeshBasicMaterial({color:0x6ad8ff,transparent:true,opacity:.55,wireframe:false});o.userData.cl=1}});place(A.ri,0,1.1,-4,0);A.ri.scale.setScalar(.85);g.add(A.ri);
  A.pr=mkProt();place(A.pr,0,0,1,Math.PI);g.add(A.pr);addLights(g,[[0x35e8ff,2.4,18,0,3,-3.6]]);A.beam=new T.Mesh(new T.CylinderGeometry(.9,1.1,2.4,16,1,true),new T.MeshBasicMaterial({color:0x35e8ff,transparent:true,opacity:.18,side:2}));A.beam.position.set(0,2.2,-4);g.add(A.beam)},
 shots:[{d:5,from:[3.5,1.6,2],to:[1.5,1.7,0],at:[0,1.7,-4],fov:[48,38],say:['ri','Se você está vendo isso, eu fui longe demais. Desculpa por não ter dito antes.'],fn:(p,t,A)=>{A.ri.position.y=1.1+Math.sin(t*2)*.03;A.beam.material.opacity=.14+Math.sin(t*9)*.04}},
  {d:6,from:[-.7,1.7,-2],to:[-.3,1.7,-3],at:[0,1.8,-4],fov:[30,24],say:['ri','O Auditor foi criado pelo nosso pai pra proteger a cidade. Algo o corrompeu. Ele chama isso de ordem. Eu chamo de silêncio.']},
  {d:6,from:[2.4,1.6,-1],to:[0,1.7,.6],at:[0,1.6,-3],fov:[38,32],say:['ri','O núcleo está na Cidadela. Precisamos desligá-lo juntos. Eu espero. Eu sempre esperei.'],fn:(p,t,A)=>{A.ri.rotation.y=Math.sin(t*.5)*.1}},
  {d:4,from:[0,1.5,-2.8],to:[0,1.55,-2.2],at:[0,1.7,-4],fov:[24,20],say:['vo','Iri... eu vou te achar. Eu prometo.'],fn:(p,t,A)=>{A.ri.traverse(o=>{if(o.material&&o.userData.cl)o.material.opacity=.55*(1-p*.7)})}}]};
SC.lift={fog:[0x0b0f14,.01],bg:0x05080b,music:'cine',build:(g,A)=>{const w=STD(0x3a3e46,.6,.5);bx(g,STD(0x1a1c20),0,-.1,0,60,.2,60);for(const[x,z]of[[-12,-12],[12,-12],[-12,12],[12,12]])bx(g,w,x,100,z,4,200,4);for(let k=0;k<12;k++)for(const x of[-12,12])bx(g,GL(0x35e8ff),x*.999,k*16+3,x<0?-9.8:9.8,.3,.3,.3);
  bx(g,STD(0x2a2c30,.7,.4),0,.3,0,14,.6,14);bx(g,GL(0x35e8ff),0,.65,6.8,12,.1,.2);bx(g,STD(0x2a2c30),0,1.3,-5,3,1.4,1.2);A.pr=mkProt();place(A.pr,0,.6,2,Math.PI);g.add(A.pr);addLights(g,[[0x35e8ff,2.4,50,0,6,0],[0xff3a2f,1.4,60,0,60,0]]);
  A.shaft=[];for(let i=0;i<14;i++){const c=bx(g,GL(0x35e8ff),(i%2?-1:1)*11.7,i*14+8,11.7,.2,6,.2);A.shaft.push(c)}},
 shots:[{d:6,from:[0,1.6,16],to:[0,2.2,10],at:[0,9,0],atTo:[0,60,0],fov:[70,56],say:['vo','O Elevador Colossal. Duzentos metros de eixo e nenhuma saída que não passe pelo Auditor.']},
  {d:6,from:[0,.6,8],to:[0,22,9],at:[0,.6,2],atTo:[0,2,2],fov:[48,58],say:['ru','Se eu não voltar... não deixe ele vencer.'],fn:(p,t,A)=>{idle(A.pr)}},
  {d:5,from:[-9,3,12],to:[-3,2.4,9],at:[0,5,0],fov:[56,42],say:['vo','Eu sabia o que tinha que fazer. Não havia outro caminho.']}]};
SC.ending={fog:[0x0a0d12,.006],bg:0x06090c,music:'sad',build:(g,A)=>{const w=STD(0x3a3e46,.6,.5);bx(g,w,0,-.3,0,12,.6,12);for(const[x,z]of[[-6,-6],[6,-6],[-6,6],[6,6]])bx(g,w,x,100,z,1,200,1);A.pr=mkProt();place(A.pr,0,0,0,Math.PI);g.add(A.pr);A.ri=mkAct('iri');place(A.ri,1.6,0,.2,Math.PI);g.add(A.ri);addLights(g,[[0xffe2b0,2.2,30,0,6,0]]);
  A.plat=g;A.lights=[];for(let i=0;i<30;i++){const c=bx(g,GL(0xffb070),(Math.random()-.5)*40,-i*6,(Math.random()-.5)*40,.4,.4,.4);A.lights.push(c)}A.sun=new T.Mesh(new T.PlaneGeometry(40,40),new T.MeshBasicMaterial({color:0xfff6e0,transparent:true,opacity:0}));A.sun.rotation.x=Math.PI/2;A.sun.position.y=70;g.add(A.sun);A.up=0},
 shots:[{d:7,from:[8,2.4,8],to:[5,1.6,6],at:[0,1.4,0],fov:[50,40],say:['ri','Silêncio... você ouve? Dessa vez é paz.'],fn:(p,t,A)=>{A.lights.forEach((c,i)=>{c.position.y+=.35+i*.01})}},
  {d:7,from:[0,1,-4],to:[0,3,-3],at:[0,10,0],atTo:[0,60,0],fov:[60,76],say:['vo','Quando o Auditor se calou, a cidade inteira respirou ao mesmo tempo. Aterro não acabou — mas começou a lembrar.'],fn:(p,t,A)=>{A.lights.forEach((c,i)=>{c.position.y-=.7})}},
  {d:8,from:[0,3,-3],to:[0,18,-2],at:[0,60,0],atTo:[0,90,0],fov:[76,90],say:['vo','E acima de nós, pela primeira vez em muito tempo... uma luz que não era neon.'],fn:(p,t,A)=>{A.sun.material.opacity=Math.min(1,p*1.6)}},
  {d:6,from:[0,18,-2],to:[0,20,-2],at:[0,90,0],fov:[90,90],title:['FIM DO ATO ÚNICO','O ATERRO CONTINUA'],fn:(p,t,A)=>{A.sun.material.opacity=1}}]};
/* modelo simplificado de robô para cutscenes (reusa o dos jogos) */
function mkRobotModel(kind){const R=C.mkRobotModel(kind);return R.g}
/* ---- motor ---- */
let bars=null,sub=null,sk=null,ttl=null,old=null,stage=null,act=null;
const mk=(css,p)=>{const e=document.createElement('div');e.style.cssText=css;(p||document.body).appendChild(e);return e};
C.cut=(id,done)=>{if(C.cin)return;const S_=SC[id];if(!S_){done&&done();return}
 C.endTalk&&C.endTalk();closeMenusForCut();
 act={id,S:S_,done,i:0,t:0,A:{},spoke:-1,tt:0};stage=new T.Group();stage.position.set(OX,0,OX);sc.add(stage);
 old={fog:[sc.fog.color.getHex(),sc.fog.density],bg:sc.background.getHex(),fov:cam.fov,cf:CFG.fov};sc.fog.color.setHex(S_.fog[0]);sc.fog.density=S_.fog[1];sc.background.setHex(S_.bg);
 try{S_.build(stage,act.A)}catch(e){console.error(e)}
 bars=mk('position:fixed;inset:0;z-index:60;pointer-events:none');mk('position:absolute;left:0;right:0;top:0;height:11vh;background:#000',bars);mk('position:absolute;left:0;right:0;bottom:0;height:11vh;background:#000',bars);
 mk('position:absolute;inset:0;box-shadow:inset 0 0 18vmin 6vmin #000c',bars);
 sub=mk('position:fixed;left:6vw;right:6vw;bottom:13vh;z-index:61;text-align:center;font:600 clamp(13px,2.6vmin,20px)/1.45 Georgia,serif;color:#fff;text-shadow:0 2px 8px #000,0 0 3px #000;pointer-events:none');
 ttl=mk('position:fixed;left:0;right:0;top:38%;z-index:61;text-align:center;font:700 clamp(22px,6vmin,52px) monospace;letter-spacing:.35em;color:#fff;text-shadow:0 0 22px #35e8ff;opacity:0;pointer-events:none');
 sk=mk('position:fixed;right:14px;top:calc(env(safe-area-inset-top,0px) + 12vh);z-index:62;border:1px solid #fff9;background:#0009;color:#fff;font:bold 12px monospace;padding:9px 16px;cursor:pointer','');sk.textContent='PULAR ▸▸';sk.className='cui';sk.onclick=()=>C.cutEnd();
 document.body.classList.add('cine');C.cin=act;SFX.music(S_.music||'cine');C.hush&&C.hush();for(const k in K)K[k]=0;fire=0;jx=jy=0;document.exitPointerLock&&document.exitPointerLock();
 addEventListener('keydown',kk);cutNote=0;if(id=='bus')SFX.engine('old',1)};
const kk=e=>{if(['Escape','Enter','Space'].includes(e.code)){e.preventDefault();C.cutEnd()}};let cutNote=0;
function closeMenusForCut(){C.fmenu&&C.fmenu(0)}
C.cutEnd=()=>{if(!act)return;const a=act;act=null;C.cin=null;removeEventListener('keydown',kk);C.hush&&C.hush();SFX.engine('old',0);sc.remove(stage);stage.traverse(o=>{if(o.geometry&&o.geometry.dispose)o.geometry.dispose()});stage=null;
 sc.fog.color.setHex(old.fog[0]);sc.fog.density=old.fog[1];sc.background.setHex(old.bg);cam.fov=old.cf;cam.updateProjectionMatrix();[bars,sub,ttl,sk].forEach(e=>e&&e.remove());document.body.classList.remove('cine');
 C.cutsSeen=C.cutsSeen||{};C.S.cuts[a.id]=1;SFX.music(C.musicFor?C.musicFor():'dark');lt=performance.now()/1000;wp.style.visibility='';if(!touch)try{const pr=R.domElement.requestPointerLock();pr&&pr.catch&&pr.catch(()=>{})}catch(e){}if(a.done)a.done()};
C.cutFrame=dt=>{if(!act)return;const a=act,sh=a.S.shots[a.i];if(!sh){C.cutEnd();return}
 const sp=sh.say;let dur=sh.d;if(sp&&a.spoke!==a.i){a.spoke=a.i;const[who,txt]=sp,ch=CHAR[who];sub.innerHTML='<div style="font:700 12px monospace;letter-spacing:.2em;color:'+ch[1]+';margin-bottom:3px">'+ch[0].toUpperCase()+'</div>'+txt;sub.style.opacity=1;C.speak({def:{id:who,pitch:ch[2],rate:ch[3]}},txt);a.minD=Math.max(sh.d,txt.length*.064)}
 if(!sp&&a.spoke!==a.i){a.spoke=a.i;sub.innerHTML='';a.minD=sh.d}
 dur=a.minD||sh.d;a.t+=dt;a.tt+=dt;const p=Math.min(1,a.t/dur),e=ease(p);
 const f=V3(sh.from,sh.to||sh.from,e),l=V3(sh.at,sh.atTo||sh.at,e);cam.position.set(f[0]+OX,f[1],f[2]+OX);
 if(C.shakeCin>0){cam.position.x+=(Math.random()-.5)*C.shakeCin;cam.position.y+=(Math.random()-.5)*C.shakeCin*.6;C.shakeCin=Math.max(0,C.shakeCin-dt*.2)}else{cam.position.x+=Math.sin(a.tt*1.3)*.03;cam.position.y+=Math.sin(a.tt*1.9)*.02}
 cam.lookAt(l[0]+OX,l[1],l[2]+OX);if(sh.fov){cam.fov=lerp(sh.fov[0],sh.fov[1],e);cam.updateProjectionMatrix()}
 if(sh.fn)try{sh.fn(p,a.tt,a.A)}catch(er){}
 if(sh.title){ttl.innerHTML=sh.title[0]+'<div style="font-size:.28em;letter-spacing:.5em;margin-top:.8em;color:#9ab">'+sh.title[1]+'</div>';ttl.style.opacity=Math.min(1,p*3)*Math.min(1,(1-p)*3+.4)}else ttl.style.opacity=0;
 if(a.t>=dur+.5){a.i++;a.t=0;sub.style.opacity=0}
 /* chuva e luz da estática */
 if(C.rainFollow)C.rainFollow(cam.position);R.render(sc,cam)};
C.CINE={SC,bx,STD,GL,addLights,mkProt,mkAct,walk,idle,place,lerp,ease,CHAR,UB};C.SCENES=Object.keys(SC);
})();
