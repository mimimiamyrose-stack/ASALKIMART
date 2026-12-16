/* MEGASTRUCTURE · NPCs, robôs, população do mundo */
(()=>{
const C=CITY,pick=C.pick,ri=C.ri,TAU=Math.PI*2;
/* ---------- robôs (Guardiões) ---------- */
const UB=new T.BoxGeometry(1,1,1);
const RM={plate:new T.MeshStandardMaterial({color:0x585d66,metalness:.85,roughness:.38,flatShading:true}),dark:new T.MeshStandardMaterial({color:0x1d1f24,metalness:.7,roughness:.55,flatShading:true}),white:new T.MeshStandardMaterial({color:0xb8bcc2,metalness:.6,roughness:.4,flatShading:true}),
 red:new T.MeshBasicMaterial({color:0xff3a2f}),amb:new T.MeshBasicMaterial({color:0xffb22e}),blu:new T.MeshBasicMaterial({color:0x35e8ff})};
const bm=(g,m,x,y,z,w,h,d,rx,rz)=>{const o=new T.Mesh(UB,m);o.position.set(x,y,z);o.scale.set(w,h,d);if(rx)o.rotation.x=rx;if(rz)o.rotation.z=rz;g.add(o);return o};
const KINDS={
 vigia:{n:'Guardião',w:1,h:2.2,hp:90,sp:3.2,dm:12,ty:0,rg:0,xp:14,mi:9,sc:1},
 atirador:{n:'Sentinela',w:.95,h:2.2,hp:70,sp:2.6,dm:14,ty:1,rg:1,xp:18,mi:5,sc:1},
 cao:{n:'Cão-Cego',w:1.2,h:1,hp:45,sp:7,dm:10,ty:2,rg:0,xp:10,mi:3,sc:1},
 executor:{n:'Executor',w:2.2,h:3.7,hp:320,sp:1.9,dm:22,ty:3,rg:0,xp:70,mi:7,sc:1.6}};
C.KINDS=KINDS;
function mkRobot(kind,pol){const g=new T.Group(),K=KINDS[kind],s=K.sc,eye=pol?RM.blu:kind=='executor'?RM.red:RM.amb;let lg,am;
 const leg=(x,y)=>{const l=new T.Group();l.position.set(x*s,y*s,0);bm(l,RM.plate,0,-.4*s,0,.28*s,.8*s,.3*s);bm(l,RM.dark,0,-.88*s,-.05*s,.24*s,.14*s,.4*s);g.add(l);return l};
 const arm=(x,y,gun)=>{const a=new T.Group();a.position.set(x*s,y*s,0);bm(a,RM.plate,0,-.32*s,0,.2*s,.64*s,.22*s);bm(a,RM.dark,0,-.7*s,0,.17*s,.2*s,.19*s);if(gun)bm(a,RM.dark,0,-.78*s,-.4*s,.14*s,.16*s,.8*s);if(gun==2)bm(a,eye,0,-.78*s,-.82*s,.1*s,.1*s,.06*s);g.add(a);return a};
 if(kind=='cao'){bm(g,RM.plate,0,.62,0,.6,.42,1.4);bm(g,RM.dark,0,.5,.1,.5,.3,1);bm(g,RM.plate,0,.78,-.85,.38,.34,.5);bm(g,eye,0,.82,-1.12,.3,.1,.05);bm(g,RM.dark,0,.95,.5,.04,.5,.04,.4);
  const fl=new T.Group(),rl=new T.Group();fl.position.set(0,.5,-.45);rl.position.set(0,.5,.5);for(const s2 of [-1,1]){bm(fl,RM.dark,s2*.34,-.25,0,.12,.55,.14);bm(rl,RM.dark,s2*.34,-.25,0,.12,.55,.14)}g.add(fl,rl);lg=[fl,rl];am=[new T.Group(),new T.Group()];g.add(am[0],am[1])}
 else{const t=kind=='executor'?1.55:1;bm(g,RM.plate,0,1.5*s,0,.82*s,1.05*s,.5*s);bm(g,RM.dark,0,1.95*s,0,.9*s,.18*s,.56*s);bm(g,RM.dark,0,1.0*s,0,.5*s,.24*s,.34*s);bm(g,RM.plate,0,2.2*s,-.02*s,.42*s,.38*s,.4*s);bm(g,eye,0,2.22*s,-.22*s,.34*s,.09*s,.04*s);bm(g,eye,0,1.55*s,-.26*s,.32*s,.12*s,.04*s);
  for(const q of[-1,1]){bm(g,RM.white,q*.5*s,1.95*s,0,.3*s,.22*s,.4*s);}bm(g,RM.dark,0,1.6*s,.34*s,.5*s,.7*s,.2*s);bm(g,RM.dark,.2*s,2.55*s,.2*s,.04*s,.6*s,.04*s);
  lg=[leg(-.22,.98),leg(.22,.98)];am=kind=='atirador'?[arm(-.56,1.95,2),arm(.56,1.95,2)]:kind=='executor'?[arm(-.9,2.2,2),arm(.9,2.2,0)]:[arm(-.56,1.95,0),arm(.56,1.95,0)];
  if(kind=='vigia'){const b=am[1];bm(b,RM.blu,0,-.78,-.45,.07,.07,.9)}}
 return{g,lg,am,K}}
C.mkRobotModel=kind=>{const R=mkRobot(kind,1);R.g.userData.arm=R.am[1];return R};
C.spawnRobot=(c,kind,x,z,o)=>{o=o||{};const K=KINDS[kind],R=mkRobot(kind,o.pol),act=(C.S&&C.S.act)||1,hp=K.hp*(1+(act-1)*.25)*(o.hpm||1);R.g.position.set(x+c.ox,0,z+c.oz);c.g.add(R.g);
 const e={id:c.cx+','+c.cz+':r'+c.en.length+kind,m:R.g,lg:R.lg,am:R.am,x:c.ox+x,y:0,z:c.oz+z,w:K.w,h:K.h,hp,sp:K.sp,bs:0,ty:K.ty,mi:K.mi,rg:K.rg,dm:K.dm*(1+(act-1)*.12),nx:0,cd:0,ag:0,kind,pol:o.pol||0,guard:o.guard?[c.ox+o.guard[0],c.oz+o.guard[1],c.ox+o.guard[2],c.oz+o.guard[3]]:null,hx:c.ox+x,hz:c.oz+z,fy:Math.random()*TAU,xp:K.xp,wp:0};
 c.en.push(e);return e};
C.robIdle=(e,dt,t,c)=>{/* comportamento sem alvo: patrulha ou reprimir civil */
 if(e.vic&&e.vic.alive!==false&&!e.vic.gone){const v=e.vic,dx=v.x-e.x,dz=v.z-e.z,d=Math.hypot(dx,dz);e.fy=Math.atan2(-dx,-dz);if(d>1.6){const sp=e.sp*.9*dt;mv(e,dx/d*sp,dz/d*sp,e.w/2)}else{e.sa=Math.max(e.sa||0,0);e.bt=(e.bt||0)-dt;if(e.bt<=0){e.bt=1.1+Math.random()*.6;e.sa=.3;SFX.beat(0);if(v.hits==null)v.hits=0;v.hits++;v.state='beaten';if(v.hits>9){v.alive=false;v.state='down'}}}return}
 e.wt=(e.wt||0)-dt;if(e.wt<=0){e.wt=2+Math.random()*4;const a=Math.random()*TAU,rr=Math.random()*9;e.tx=e.hx+Math.cos(a)*rr;e.tz=e.hz+Math.sin(a)*rr;e.mov=Math.random()<.75}
 if(e.mov){const dx=e.tx-e.x,dz=e.tz-e.z,d=Math.hypot(dx,dz);if(d>.6){const sp=e.sp*.55*dt;mv(e,dx/d*sp,dz/d*sp,e.w/2);e.fy=Math.atan2(-dx,-dz);e.ph2=(e.ph2||0)+dt*e.sp*1.5;if(Math.sin(e.ph2)>.98&&t>(e.fs||0)){e.fs=t+.35;if(Math.hypot(P.x-e.x,P.z-e.z)<30)SFX.robStep(e.kind=='executor')}}else e.mov=false}};
/* ---------- bonecos de NPC (modelos do criador de personagem clonados) ---------- */
const pool=[],cache={};
const path=(root,o)=>{const p=[];while(o!==root){p.unshift(o.parent.children.indexOf(o));o=o.parent}return p},follow=(root,p)=>{let o=root;for(const i of p)o=o.children[i];return o};
C.buildPool=(n,cb)=>{let i=0;const step=()=>{const t0=performance.now();while(i<n&&performance.now()-t0<40){try{const g=mkNPC2(),u=g.userData;pool.push({g,pL:u.L.map(o=>path(g,o)),pA:u.A.map(o=>path(g,o))})}catch(e){console.error(e)}i++}if(cb)cb(i/n);if(i<n)setTimeout(step,0)};step()};
function cloneDoll(seed){if(!pool.length)return null;const t=pool[seed%pool.length],g=t.g.clone(true);g.userData={L:t.pL.map(p=>follow(g,p)),A:t.pA.map(p=>follow(g,p))};return g}
C.cloneDoll=s=>cloneDoll(s);C.poolN=()=>pool.length;
const textCache={};
function signBoard(txt,col){const k=txt;let m=textCache[k];if(!m){const t=C.signTex(txt,col||'#ffb22e');m=textCache[k]=new T.MeshBasicMaterial({map:t,side:2,transparent:true})}const g=new T.Group(),p=new T.Mesh(new T.PlaneGeometry(1.5,.45),m);p.position.set(0,2.45,.28);const st=new T.Mesh(UB,new T.MeshStandardMaterial({color:0x4a3a2a}));st.scale.set(.05,1.4,.05);st.position.set(0,1.7,.28);g.add(p,st);const bk=new T.Mesh(UB,new T.MeshStandardMaterial({color:0x2a2a2e}));bk.scale.set(1.5,.45,.04);bk.position.set(0,2.45,.26);g.add(bk);return g}
const accMat=c=>new T.MeshStandardMaterial({color:c,roughness:.9,flatShading:true});
const ACC={};const am_=c=>ACC[c]||(ACC[c]=accMat(c));
function accessorize(g,arch,def){const add=(m,x,y,z,w,h,d)=>{const o=new T.Mesh(UB,m);o.position.set(x,y,z);o.scale.set(w,h,d);g.add(o);return o};
 if(arch=='cultist'){const rb=new T.Mesh(new T.CylinderGeometry(.18,.34,1.3,8),am_(0x3a2a52));rb.position.y=.95;g.add(rb);const hd=new T.Mesh(new T.ConeGeometry(.2,.4,8),am_(0x3a2a52));hd.position.y=1.7;g.add(hd)}
 if(arch=='courier'||arch=='merchant'||arch=='scrapper'||arch=='viajante'||arch=='refugee')add(am_(arch=='scrapper'?0x6a4a2a:0x3a4a3a),0,1.2,.2,.38,.55,.2);
 if(arch=='poor'||arch=='refugee'||arch=='beggar'){add(am_(0x5a524a),0,1.35,-.02,.5,.28,.3)}
 if(arch=='medic'||arch=='scholar')add(am_(0xd8dcdc),0,1.0,0,.46,.7,.28);
 if(arch=='cook')add(am_(0xeeeeee),0,1.88,0,.26,.22,.26);
 if(arch=='prophet'||arch=='flatearth'||arch=='conspiracist'){const sg=signBoard(def.sign,arch=='prophet'?'#ff3a2f':arch=='flatearth'?'#5dff9a':'#9a6bff');g.add(sg)}
 if(def.sc)g.scale.setScalar(def.sc)}
const NAMES_M=['Tonho','Beto','Jorge','Nando','Zé','Caio','Bento','Miro','Dudu','Ivo','Rui','Teco','Lauro','Otávio','Pedro','Kleber','Wallace','Damião','Orlei','Sebastião'],NAMES_F=['Nilce','Rita','Cida','Lúcia','Marta','Dora','Neide','Zefa','Tânia','Bia','Luzia','Odete','Samira','Cléo','Vera','Jussara','Dalva'],NICK=['do Cabo','Sem-Dedo','Zinco','Cobre','da Goteira','Fumaça','Ferrugem','Mancha','Pó','Sombra','Estaca','Mudo','Tampa','Rolha','Faísca'];
/* ---------- arquétipos ---------- */
const ARCH={
 poor:{label:'Morador pobre',style:'tired',pitch:[.7,1.1],bio:['Mora debaixo de uma passarela há anos.','Trabalhava na Forja Fria até a demissão em massa.','Perdeu os filhos para a fila do abrigo.'],hint:'um morador pobre'},
 beggar:{label:'Pedinte',style:'tired',pitch:[.8,1.1],bio:['Vive de esmolas na rodoviária.'],hint:'um pedinte'},
 merchant:{label:'Mercante',style:'cheery',pitch:[.8,1.3],bio:['Vende o que acha, compra o que ninguém quer.'],hint:'um mercante',shop:1},
 drunk:{label:'Bêbado',style:'drunk',pitch:[.6,1],bio:['Bebe destilado de cabo queimado.'],hint:'um bêbado'},
 gambler:{label:'Apostador',style:'sly',pitch:[.8,1.2],bio:['Aposta com fichas de metal em lutas de cães-ferro.'],hint:'um apostador'},
 worker:{label:'Operário',style:'bored',pitch:[.7,1],bio:['Turno de 16 horas na Forja Fria.'],hint:'um operário'},
 scrapper:{label:'Catador',style:'gruff',pitch:[.6,.95],bio:['Garimpa sucata nas ruínas.'],hint:'um catador'},
 informant:{label:'Informante',style:'sly',pitch:[.9,1.3],bio:['Vende o que ouve.'],hint:'um informante'},
 courier:{label:'Entregador',style:'scared',pitch:[1,1.5],bio:['Entrega encomendas sem perguntar o que são.'],hint:'um entregador'},
 cultist:{label:'Fiel da Sé',style:'preacher',pitch:[.6,.9],bio:['Ouve a voz nos cabos.'],hint:'um fiel da Sé'},
 prophet:{label:'Profeta do Fim',style:'paranoid',pitch:[.9,1.4],signs:['O FIM CHEGA SEXTA','ARREPENDAM-SE','O CÉU É UM TETO','O FIM ESTÁ NOS CABOS','ÚLTIMO AVISO'],bio:['Garante que o fim do mundo é na próxima sexta.'],hint:'um profeta do fim do mundo'},
 flatearth:{label:'Terraplanista',style:'flat',pitch:[.7,1.3],signs:['A TERRA É PLANA','NÃO HÁ CURVA','O TETO É MENTIRA','ACORDE: TUDO É PLANO'],bio:['Sustenta que o mundo é um prato de metal.'],hint:'um terraplanista'},
 conspiracist:{label:'Teórico',style:'paranoid',pitch:[.8,1.3],signs:['OS ROBÔS OUVEM','ELES ESTÃO NOS CABOS','NÃO CONFIE NA LUZ','VIGIADOS'],bio:['Cobre as paredes com recortes de jornal.'],hint:'um teórico da conspiração'},
 scholar:{label:'Estudioso',style:'scholar',pitch:[.8,1.2],bio:['Cataloga o que a cidade esqueceu.'],hint:'um estudioso'},
 medic:{label:'Enfermeiro',style:'kind',pitch:[.9,1.3],bio:['Cuida de todos sem cobrar.'],hint:'um enfermeiro'},
 cook:{label:'Cozinheiro',style:'cheery',pitch:[.7,1.1],bio:['Faz sopa com o que sobra.'],hint:'um cozinheiro',food:1},
 barman:{label:'Barman',style:'bored',pitch:[.7,1],bio:['Já ouviu de tudo.'],hint:'um barman'},
 clerk:{label:'Recepcionista',style:'tired',pitch:[.8,1.2],bio:['Dorme em pé atrás do balcão.'],hint:'um recepcionista',rest:1},
 prisoner:{label:'Detento',style:'scared',pitch:[.7,1.2],bio:['Preso por "perturbar o silêncio".'],hint:'um detento'},
 kid:{label:'Criança de rua',style:'kid',pitch:[1.6,1.9],bio:['Rouba carteiras e vende por pão.'],hint:'uma criança',sc:.72},
 veteran:{label:'Veterano',style:'gruff',pitch:[.5,.8],bio:['Serviu a milícia antes dos Guardiões.'],hint:'um veterano'},
 refugee:{label:'Refugiado',style:'scared',pitch:[.8,1.3],bio:['Fugiu dos andares de cima.'],hint:'um refugiado'},
 viajante:{label:'Viajante',style:'tired',pitch:[.8,1.2],bio:['Também veio de ônibus, cansado.'],hint:'um viajante'},
 mother:{label:'Mãe',style:'kind',pitch:[1.1,1.4],bio:['Procura leite em pó há três dias.'],hint:'uma mãe'}};
C.ARCH=ARCH;
const NAMED={
 teodoro:{n:'Seu Teodoro',role:'Recepcionista do Hotel Poeira',style:'tired',pitch:.78,rate:.88,arch:'clerk',rest:1,bio:['Trabalha no Poeira há 31 anos.','Guarda uma chave mestra de cada quarto.','Diz que o hotel é o último lugar onde ninguém pergunta nada.']},
 quartzo:{n:'Madame Quartzo',role:'Dona do Bar Cabo Solto',style:'sly',pitch:1.0,rate:.95,arch:'barman',bio:['Vende drinks e informações, nessa ordem.','Já foi mensageira do Auditor — não gosta de falar disso.']},
 bram:{n:'Bram',role:'Mercador de armas',style:'gruff',pitch:.55,rate:.9,arch:'merchant',shop:'s',bio:['Monta armas com peças de Guardiões abatidos.']},
 ravi:{n:'Ravi',role:'Armeiro e vendedor de peças',style:'cheery',pitch:1.15,rate:1.15,arch:'merchant',shop:'a',bio:['Fala sem parar e nunca erra o preço.']},
 zeca:{n:'Zeca',role:'Dono do Ferro-Velho',style:'cheery',pitch:.8,rate:1.05,arch:'scrapper',car:1,bio:['Conserta qualquer carro, mesmo os que não deveriam andar.']},
 ferrugem:{n:'Dr. Ferrugem',role:'Médico da Clínica Ferrugem',style:'cold',pitch:.7,rate:.95,arch:'medic',heal:1,bio:['Opera com ferramentas de oficina e boa vontade.']},
 irma:{n:'Irmã Calada',role:'Líder da Sé dos Cabos',style:'preacher',pitch:.95,rate:.8,arch:'cultist',bio:['Fala baixo para que os cabos escutem.']},
 olavo:{n:'Profeta Olavo',role:'Profeta do fim do mundo',style:'paranoid',pitch:1.2,rate:1.2,arch:'prophet',sign:'O FIM CHEGA SEXTA',bio:['Já marcou o fim do mundo onze vezes.']},
 lidia:{n:'Dona Lídia',role:'Terraplanista',style:'flat',pitch:1.25,rate:1.05,arch:'flatearth',sign:'NÃO HÁ CURVA',bio:['Nunca viu o céu, mas garante que é plano.']},
 keko:{n:'Keko',role:'Guia e batedor de carteira',style:'kid',pitch:1.8,rate:1.2,arch:'kid',bio:['Conhece cada beco do Aterro.']},
 ruan:{n:'Capitão Ruan',role:'Ex-programador dos Guardiões',style:'gruff',pitch:.6,rate:.9,arch:'veteran',bio:['Escreveu parte do código que hoje o persegue.']},
 wu:{n:'Oráculo Wu',role:'Mestre de treinamento',style:'scholar',pitch:.9,rate:.85,arch:'scholar',trainer:1,bio:['Ensina a sobreviver por drox.']},
 nilce:{n:'Tia Nilce',role:'Vende sopa no Mercado',style:'kind',pitch:1.2,rate:.95,arch:'cook',food:1,bio:['Dá sopa fiado, mas lembra de tudo.']},
 iri:{n:'Iri',role:'Sua irmã (desaparecida)',style:'kind',pitch:1.25,rate:1,arch:'scholar',bio:['Sumiu depois de mandar uma mensagem cifrada.']}};
C.NAMED=NAMED;
let npcN=0;
C.spawnNPC=(c,def,x,z,ry)=>{const hs=C.H(c.cx*7+Math.floor(x),c.cz*7+Math.floor(z),npcN++),r=rng(hs);let d={};
 if(def.id){const N=NAMED[def.id],A=ARCH[N.arch];d=Object.assign({arch:N.arch,id:def.id,name:N.n,role:N.role,style:N.style,pitch:N.pitch,rate:N.rate,bio:N.bio,named:1},N,{aid:def.id})}
 else{const A=ARCH[def.arch]||ARCH.poor,nm=A.sign?pick(r,[NAMES_M,NAMES_F][r()<.5?0:1]):pick(r,r()<.5?NAMES_M:NAMES_F);d=Object.assign({arch:def.arch,id:def.arch+':'+hs,name:nm+(r()<.45?' '+pick(r,NICK):''),role:A.label,style:A.style,pitch:A.pitch[0]+r()*(A.pitch[1]-A.pitch[0]),rate:.85+r()*.3,bio:A.bio,sign:A.signs?pick(r,A.signs):null,shop:A.shop?pick(r,['s','a',0,0]):0,food:A.food,rest:A.rest},def)}
 const g=cloneDoll(hs);if(!g)return null;accessorize(g,d.arch,d);g.position.set(x+c.ox,0,z+c.oz);g.rotation.order='YXZ';g.rotation.y=ry||0;c.g.add(g);
 const n={m:g,x:c.ox+x,y:0,z:c.oz+z,t:'k',ph:r()*6,def:d,id:d.id,hx:c.ox+x,hz:c.oz+z,st:'idle',alive:true,hp:40,fy:ry||0,wt:r()*4,mov:0,home:C.nearbyLm?1:0,rel:0,c};
 if(!d.named&&!def.still&&r()<.55&&d.arch!='prisoner'&&d.arch!='clerk'&&d.arch!='cook'&&d.arch!='barman'&&!d.sign)n.walker=1;
 g.rotation.y=n.fy;c.np.push(n);return n};
/* comportamento por frame dos civis */
C.npcTick=(n,t,dt,c)=>{const g=n.m,U=g.userData;if(!U||!U.L)return;
 const dxp=P.x-n.x,dzp=P.z-n.z,dp=Math.hypot(dxp,dzp);let sw=0;
 if(n.state=='beaten'||n.state=='down'){const down=n.state=='down'||n.alive===false;g.rotation.x+=((down?-1.5:-.75)-g.rotation.x)*Math.min(1,dt*4);n.y=gnd(n.x,n.z,n.y+.6,.3);if(n.y<-1)n.y=0;g.position.y=n.y+(down?-.55:-.25);g.position.x=n.x+(down?0:Math.sin(t*38)*.04);g.position.z=n.z;g.rotation.y=n.fy;U.A[0].rotation.x=U.A[1].rotation.x=-2.4;return}
 g.rotation.x*=.85;n.y=gnd(n.x,n.z,n.y+.6,.3);if(n.y<-1)n.y=0;g.position.y=n.y+Math.sin(t*2+n.ph)*.012;
 const near=C.nearThreat?C.nearThreat(n):0;
 if(near){n.flee=3;}
 if(n.flee>0){n.flee-=dt;const a=Math.atan2(n.x-near.x||dxp*-1,n.z-near.z||dzp*-1);const sp=4.2*dt;mv(n,Math.sin(a)*sp,Math.cos(a)*sp,.35);n.fy=a;sw=Math.sin(t*14)*.8}
 else if(n.walker){n.wt-=dt;if(n.wt<=0){n.wt=2+Math.random()*5;const a=Math.random()*TAU,rr=2+Math.random()*7;n.tx=n.hx+Math.cos(a)*rr;n.tz=n.hz+Math.sin(a)*rr;n.mov=Math.random()<.8}
  if(n.mov){const dx=n.tx-n.x,dz=n.tz-n.z,d=Math.hypot(dx,dz);if(d>.5&&dp<70){const sp=1.35*dt;mv(n,dx/d*sp,dz/d*sp,.35);n.fy=Math.atan2(dx,dz);sw=Math.sin(t*7+n.ph)*.5}else n.mov=false}}
 else if(dp<9&&!n.def.sign||n.talking){n.fy=Math.atan2(dxp,dzp);}
 else{sw=Math.sin(t*1.5+n.ph)*.04}
 U.L[0].rotation.x=sw;U.L[1].rotation.x=-sw;U.A[0].rotation.x=-sw;U.A[1].rotation.x=sw;
 let dy=n.fy-g.rotation.y;dy=Math.atan2(Math.sin(dy),Math.cos(dy));g.rotation.y+=dy*Math.min(1,dt*6);
 g.position.x=n.x;g.position.z=n.z;
 if(n.def.arch=='prophet'||n.def.arch=='flatearth'){U.A[1].rotation.x=-2.6+Math.sin(t*3+n.ph)*.25}}
C.nearThreat=n=>{for(const c of NC)for(const e of c.en){if(e.ag&&Math.abs(e.x-n.x)<9&&Math.abs(e.z-n.z)<9)return e}return 0};
/* ---------- população do bloco ---------- */
const FRIENDLY={slum:[['poor',5],['beggar',2],['drunk',1],['scrapper',1],['mother',1],['kid',1],['conspiracist',1],['prophet',1],['refugee',1]],market:[['merchant',4],['poor',2],['courier',1],['gambler',1],['cook',1],['informant',1],['kid',1],['flatearth',1],['drunk',1]],industrial:[['worker',4],['scrapper',2],['veteran',1]],tower:[['courier',2],['worker',1],['informant',1]],hotel:[['drunk',2],['gambler',1],['informant',1],['poor',1],['viajante',1],['courier',1]],temple:[['cultist',4],['poor',1],['prophet',1]],plaza:[['prophet',2],['flatearth',2],['poor',2],['kid',1],['conspiracist',1],['viajante',1],['mother',1]],ruins:[['scrapper',2],['refugee',1],['drunk',1]],resid:[['poor',2],['worker',1],['mother',1],['courier',1],['viajante',1],['kid',1]]};
const NCOUNT={slum:7,market:9,industrial:3,tower:2,hotel:4,temple:5,plaza:7,ruins:1.5,resid:3};
function wpick(r,list){let t=0;for(const[,w]of list)t+=w;let k=r()*t;for(const[a,w]of list){k-=w;if(k<=0)return a}return list[0][0]}
C.populate=(c,P,r)=>{const D=P.d,lm=P.lm,rr=C.RN(c.cx,c.cz,99),N=Math.round(NCOUNT[D]*(.6+rr()*.8)*(C.mob()?.7:1));
 const freeXZ=(rad=1.2)=>{for(let k=0;k<24;k++){const x=4+rr()*36,z=4+rr()*36;if(!C.overlap(P,x,z,rad+1))return[x,z]}return null};
 const sp=(def,rad)=>{const p=freeXZ(rad);if(p)return C.spawnNPC(c,def,p[0],p[1],rr()*TAU)};
 const named=(id,x,z,ry)=>C.spawnNPC(c,{id},x,z,ry);
 /* elenco fixo dos pontos de referência */
 if(lm){switch(lm.id){
  case'rodov':named('keko',20,30,Math.PI);for(let i=0;i<4;i++)sp({arch:'viajante'});sp({arch:'beggar'});C.stationProps&&C.stationProps(c,P);break;
  case'mercado':named('wu',16,24,1.5);named('nilce',28,18,3.1);for(let i=0;i<5;i++)sp({arch:pick(rr,['merchant','poor','gambler','flatearth'])});break;
  case'praca':named('olavo',16,20,.5);named('lidia',28,24,3.9);for(let i=0;i<6;i++)sp({arch:pick(rr,['poor','prophet','conspiracist','kid'])});break;
  case'antena':named('ruan',30,28,3.5);C.antennaProps&&C.antennaProps(c,P);break;
  case'elevador':C.liftProps&&C.liftProps(c,P);for(let i=0;i<5;i++){const p=freeXZ(2);if(p)C.spawnRobot(c,i%3?'vigia':'executor',p[0],p[1],{pol:1})}break;
  case'cidadela':for(let i=0;i<7;i++){const p=freeXZ(2);if(p)C.spawnRobot(c,i%3==0?'executor':i%3==1?'atirador':'vigia',p[0],p[1],{pol:1})}break;
  case'ferro':for(let i=0;i<3;i++){const p=freeXZ(2.6);if(p)C.parkCar(c,p[0],p[1],rr()*TAU,'old')}for(let i=0;i<3;i++){const p=freeXZ(2);if(p)C.parkCar(c,p[0],p[1],rr()*TAU,'hover')}break;
  case'delegacia':{for(let i=0;i<3;i++){const p=freeXZ(2);if(p)C.spawnRobot(c,'vigia',p[0],p[1],{pol:1})}break}
  case'deposito':case'forja':break;
  case'se':for(let i=0;i<3;i++)sp({arch:'cultist'});break;
  case'bar':case'hotel':case'ninho':case'clinica':case'biblio':for(let i=0;i<2;i++)sp({arch:pick(rr,['poor','drunk','courier'])});break}}
 if(!lm||['praca','bar','hotel','ninho','clinica','mercado','se'].includes(lm.id)||false){for(let i=0;i<N;i++){const a=wpick(rr,FRIENDLY[D]);sp({arch:a})}}
 /* repressão: robô batendo num civil */
 const rp=D=='slum'?.3:D=='market'?.3:D=='plaza'?.22:.1;
 if((!lm||lm.id=='praca'||lm.id=='mercado')&&rr()<rp){const p=freeXZ(2.4);if(p){const vc=C.spawnNPC(c,{arch:pick(rr,['poor','mother','courier','refugee','drunk']),still:1},p[0],p[1],rr()*TAU);const rb=C.spawnRobot(c,'vigia',p[0]+1.2,p[1]+1.2,{pol:1});if(vc&&rb){vc.walker=0;vc.fy=rr()*TAU;rb.vic=vc;rb.beater=1;vc.beaten=1;vc.state='beaten'}}}
 /* patrulhas */
 const patrol=D=='tower'?.55:D=='industrial'?.55:D=='hotel'?.35:D=='resid'?.35:D=='market'?.25:D=='slum'?.12:D=='plaza'?.4:.08;
 if(!lm&&rr()<patrol){const n=1+(rr()<.4?1:0)+(D=='industrial'&&rr()<.3?1:0);for(let i=0;i<n;i++){const p=freeXZ(2);if(p)C.spawnRobot(c,pick(rr,['vigia','vigia','atirador','cao','executor'].slice(0,D=='tower'||D=='industrial'?5:4)),p[0],p[1],{pol:1})}}
 if(D=='ruins'&&!lm&&rr()<.35){const p=freeXZ(2);if(p)C.spawnRobot(c,'cao',p[0],p[1],{pol:0})}
 /* carros estacionados */
 if(C.parkCar){const nc=rr()<.45?1+(rr()<.4?1:0):0;for(let i=0;i<nc;i++){const side=rr()<.5,x=side?2.2+rr()*1.4:41-rr()*1.4,z=9+rr()*26;C.parkCar(c,x,z,(side?0:Math.PI)+(rr()-.5)*.08,rr()<.5?'old':'hover')}}
 /* armas no chão ocasionais */
 if(rr()<.12&&typeof pk=='function'){const p=freeXZ(1);if(p)pk(c,c.ox+p[0],1.1,c.oz+p[1],rr()*154|0)}
};
})();
