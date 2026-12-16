/* MEGASTRUCTURE · 52 torres de organizações antigas (vários andares, 1-2 inimigos por andar, alavancas, portas, terminais, baús).
   Só fora do muro. Entram no mesmo sorteio das outras estruturas (poucas por mapa). */
(()=>{
const C=CITY,D_=C.wildDesigns;if(!D_)return;
const NAMES=['Sede da Autoridade de Segurança','Torre do Conselho Silício','Arquivo Central de Genomas','Instituto de Contenção','Centro de Telemetria','Posto da Guarda Ancestral','Observatório de Dados','Bunker da Rede-Mãe','Estação Reguladora','Laboratório de Síntese','Torre de Vigilância Orbital','Escritório de Triagem','Complexo Médico Selado','Entreposto Logístico','Central de Energia Fria','Torre da Missão Perdida','Biblioteca dos Protocolos','Quartel do Saneamento','Estação de Quarentena','Torre do Censo','Câmara dos Tribunais','Fábrica de Sentinelas','Depósito do Ministério','Núcleo de Pesquisa Neural','Torre da Companhia de Cabos','Posto Sismográfico','Torre do Sindicato','Alfândega da Barreira','Escola de Operadores','Torre da Ordem dos Auditores','Central de Resíduos','Cofre do Banco Antigo','Estação de Retransmissão','Hospital da Rede','Torre do Arquivo Morto','Quartel dos Vigias','Centro de Previsão Climática','Agência de Fronteira','Câmara de Criogenia','Oficina de Reparo Mestre','Torre da Diretoria','Ala dos Experimentos','Terminal de Transporte','Torre dos Registradores','Fortaleza da Guarda Civil','Estufa Selada','Instituto Cartográfico','Central de Despacho','Torre da Cooperativa','Mina de Dados','Torre da Convenção','Sanatório Eletrônico'];
const FP=[[26,20],[28,24],[24,26],[30,22],[26,28],[32,26],[24,22],[28,30]];
const WC=[0x3a3d44,0x4a4e56,0x33363c,0x55585f,0x40444a,0x2e3136],GL=[0xff3a2f,0xffb22e,0x35e8ff,0x7dff6a];
const POOL=[['sabujo','aranha'],['verme','sabujo'],['aranha','ceifador'],['ceifador','verme'],['sabujo','ceifador'],['arraia','aranha']];
NAMES.forEach((nm,i)=>{const fp=FP[i%8];D_.push({n:nm,raised:0,w:fp[0],d:fp[1],f:S=>{with(S){
 const N=2+(i%4),FH=4.4,H=N*FH,x0=7.2,x1=DW-1.2,z0=1.4,z1=DD-1.4,mx=(x0+x1)/2,mz=(z0+z1)/2;
 const sm=(i>>1)%4,hs=(i*3)%5,ro=(i*7)%6,pz=(i*5)%6,wc=WC[i%6],gc=GL[(i*3)%4],pool=POOL[i%6];
 gbase(H+1.6,{open:1,lock:pz==1?1:0});
 const wy=(a,b,c2,d,y,h,col)=>bx((a+c2)/2,y,(b+d)/2,Math.abs(c2-a)||1.2,h,Math.abs(d-b)||1.2,col||wc,1,M.plain);
 const slabH=(k,h)=>{const y=k*FH;if(!h)return slab(x0-.4,z0-.4,x1+.4,z1+.4,y,.5,0x4a4d54);const[a,b,c2,d]=h;slab(x0-.4,z0-.4,a,z1+.4,y,.5,0x4a4d54);slab(c2,z0-.4,x1+.4,z1+.4,y,.5,0x4a4d54);slab(a,z0-.4,c2,b,y,.5,0x4a4d54);slab(a,d,c2,z1+.4,y,.5,0x4a4d54)};
 const steps=(k,sx,sz,ax,dir)=>{const n=10,rise=FH/n,run=.7;for(let j=0;j<n;j++){const p=(j+.5)*run*dir,top=k*FH+(j+1)*rise;ax=='x'?bx(sx+p,top-.3,sz,run,.3,2.6,0x5a5d64,1,M.metal):bx(sx,top-.3,sz+p,2.6,.3,run,0x5a5d64,1,M.metal)}
  const L=n*run;return ax=='x'?[Math.min(sx,sx+dir*L)-.15,sz-1.5,Math.max(sx,sx+dir*L)+.15,sz+1.5]:[sx-1.5,Math.min(sz,sz+dir*L)-.15,sx+1.5,Math.max(sz,sz+dir*L)+.15]};
 /* andares e escadas */
 const hole=[];const ex=[];
 for(let k=0;k<N;k++){const ev=k%2==0;let h;
  if(sm==0)h=steps(k,ev?x0+.4:x1-.4,ev?z0+2:z1-2,'x',ev?1:-1);
  else if(sm==1)h=steps(k,ev?x0+2:x0+5.6,ev?z0+.4:z1-.4,'z',ev?1:-1);
  else if(sm==2)h=steps(k,mx,ev?z0+.4:z1-.4,'z',ev?1:-1);
  else h=steps(k,ev?x0+.4:x1-.4,mz+(ev?-2:2),'x',ev?1:-1);
  slabH(k+1,h);ex.push(h)}
 /* fachada e paredes por andar */
 for(let k=0;k<N;k++){const y=k*FH;gl(DW-.05,y+2.4,DD/2,.14,.45,DD*.7,gc,k==0?4:0);gl(mx,y+2.4,.55,(DW-8)*.7,.45,.14,pick(GL),0);gl(mx,y+2.4,DD-.55,(DW-8)*.7,.45,.14,gc,0)}
 /* decoração do salão por andar (estilo do prédio) */
 const midx=()=>mx-3+rr()*6;
 for(let k=0;k<N;k++){const y=k*FH,zs=[z0+3.4,z1-3.4];
  if(hs==0){bx(midx(),y,zs[k%2],1.4,1.1,1.4,0x6a5a40,1,M.plain)}
  else if(hs==1){wy(mx-1,mz-.6,mx+4.5,mz-.6,y,2.6,wc);term('d'+k,mx+1.5,mz+1.5,'Registro do andar '+(k+1)+'.',{y,col:gc})}
  else if(hs==2){for(const dx of[-2.6,2.6])bx(mx+dx,y,mz+(k%2?2.5:-2.5),1.1,FH-.5,1.1,0x2a2c30,1,M.metal)}
  else if(hs==3){wy(mx,z0+4,mx,mz-2.5,y,1.4,wc);wy(mx,mz+2.5,mx,z1-4,y,1.4,wc)}
  else{for(let q=0;q<3;q++)gl(mx-2+q*2,y+.05,mz,.9,.06,.9,gc,0);bx(mx,y,mz-3,2.2,.9,.9,0x2a2c30,1,M.metal)}
  /* 1 ou 2 inimigos por andar */
  const nE=rr()<.5?1:2;for(let q=0;q<nE;q++)mon(pick(pool),sm==2?x0+3.5+rr()*3:midx()+(q?2.5:-2.5),mz+(rr()-.5)*(z1-z0-9),y);
  if(k%2==0&&rr()<.45)loot(mx+(rr()-.5)*4,k%2?z1-3.2:z0+3.2,y,1)}
 if(i%13==0)mon('colosso',mx,mz,0);
 /* puzzles */
 const top=(N-1)*FH;
 if(pz==0||pz==4){const vx=x1-5.2,vz=z0+.4;wy(vx,z0,vx,z0+6.6,top,3.4,0x25272b);wy(vx,z0+6.6,x1,z0+6.6,top,3.4,0x25272b);wy(vx,z0,vx,z0+2.2,top,3.4,0x25272b);wy(vx,z0+4.8,vx,z0+6.6,top,3.4,0x25272b);
  door('v',vx,z0+3.5,'z',2.6,3.2,{y:top,fl:1});chest(x1-2.2,z0+3.3,top,200,'v');loot(x1-2.2,z0+1.4,top,1,'v');
  if(pz==0)lever('v',mx,z1-2.4,{y:FH,msg:'Uma trava distante se solta.'});else{term('va',x0+2,z1-2,'Primeira trava aberta.',{col:gc});lever('vb',x1-2,z1-3,{y:FH,msg:'Segunda trava aberta.'});all('v',['va','vb'])}}
 else if(pz==1){chest(x1-2.4,mz,top,220);loot(x1-2.4,mz+2.4,top,2);lever('x1',x0+2,z1-2,{y:FH,msg:'O cofre da ala alta destrava.'})}
 else if(pz==2){term('ta',x0+2,z1-2,'Terminal térreo ativado.',{col:gc});term('tb',x1-2,z0+2.4,'Terminal superior ativado.',{y:FH,col:gc});all('open',['ta','tb']);
  wy(x1-4.5,z0,x1-4.5,z0+5.6,top,3.4,0x25272b);wy(x1-4.5,z0+5.6,x1,z0+5.6,top,3.4,0x25272b);door('open',x1-4.5,z0+2.8,'z',2.8,3.2,{y:top,fl:1});chest(x1-2,z0+2.8,top,230,'open');loot(x1-2,z0+4.4,top,2,'open')}
 else if(pz==3){lever('c',x0+2,z1-2,{y:FH,msg:'O baú treme. Algo está vindo.'});chest(x1-2.4,mz,top,240,'c');trap(mx,mz,3,['ceifador','sabujo','sabujo'],'c')}
 else{lever('br',mx,z1-2.4,{y:FH,msg:'Uma escotilha se abre no terraço.'});chest(mx,mz,H,260,'br');loot(mx+2.4,mz,H,2,'br')}
 /* teto/terraço (último slab = telhado) */
 for(let q=0;q<2;q++){const px=x0+4+q*(x1-x0-8);wy(px,z0,px,z0+.6,H,1.2,0x2a2c30)}
 if(ro==0)for(let q=0;q<5;q++)cab(x0+3+q*2.4,H,mz+(q%2?2:-2),5+rr()*3,0x2a2326);
 else if(ro==1){rot(mx,H+1.8,mz,7,1.1,0x6a6e74);bx(mx,H,mz,1,1.8,1,0x2a2c30,1,M.metal)}
 else if(ro==2){for(const dz of[-3,3])bx(mx,H,mz+dz,3,2.4,3,0x5a3a2a,1,M.metal)}
 else if(ro==3){for(let q=0;q<3;q++)gl(x0+3+q*4,H,z0+2,.4,3.2,.4,pick(GL),4)}
 else if(ro==4){bx(mx,H,mz,6,.3,6,0x2a2c30,1,M.metal);gl(mx,H+.9,mz,4,.05,4,gc,3)}
 else{rot(x0+4,H+1.4,mz,4,1.8,0x6a6e74);rot(x1-4,H+1.4,mz,4,-1.4,0x5a3a2a);bx(x0+4,H,mz,.8,1.6,.8,0x2a2c30,1,M.metal);bx(x1-4,H,mz,.8,1.6,.8,0x2a2c30,1,M.metal)}
}}})});
})();
