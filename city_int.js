/* MEGASTRUCTURE · interiores dos prédios entráveis */
(()=>{
const C=CITY,Y=.22,pick=C.pick,ri=C.ri;C.interior={};
C.addIt=(c,x,z,o)=>{const it=Object.assign({x:c.ox+x,z:c.oz+z,y:0,r:2.3},o);c.it.push(it);return it};
function F_(c,L,X){const{lb,W,Dp,IH,r,B,M,glowBox}=X,Bn=c.B;
 const F={
  box(u,v,uw,vd,h,col,sol=1,mt=M.plain,y=Y,o){return lb(mt,u,v,uw,vd,y,h,col,sol,Object.assign({ao:.8},o))},
  glow(u,v,uw,vd,y,h,col,halo=0,hs=3){const[x,z]=lb(M.glow,u,v,uw,vd,y,h,col,0,{ao:1});if(halo)Bn.halo(x,y+h/2,z,hs,col,false,.6);return[x,z]},
  pos:(u,v)=>C.lpos(L,u,v),
  ang:(du,dv)=>{const a=C.lpos(L,0,0),b=C.lpos(L,du,dv);return Math.atan2(b[0]-a[0],b[1]-a[1])},
  npc(def,u,v,du=0,dv=-1){const[x,z]=C.lpos(L,u,v);return C.spawnNPC&&C.spawnNPC(c,def,x,z,F.ang(du,dv))},
  rob(kind,u,v,o){const[x,z]=C.lpos(L,u,v);return C.spawnRobot&&C.spawnRobot(c,kind,x,z,Object.assign({guard:L.rect},o))},
  it(u,v,label,fn,o){const[x,z]=C.lpos(L,u,v);return C.addIt(c,x,z,Object.assign({label,fn},o))},
  counter(u,v,len,vd=1.1,col=0x4a3a30){F.box(u,v,len,vd,1.1,col,1);F.box(u,v,len+.2,vd+.2,.1,0x8a7a6a,0,M.plain,Y+1.1)},
  shelf(u,v,len,h=2.2,vd=.6,rows=3){F.box(u,v,len,vd,h,0x3a342e,1);for(let k=0;k<rows;k++)for(let i=0;i<Math.floor(len/.7);i++)if(X.r()<.8)F.glow(u-len/2+.4+i*.7,v,.4,.3,Y+.3+k*(h/rows),.35,pick(r,[0xe8603a,0x8ac04a,0xf0c83a,0x6ad8ff,0xff7ab0,0x9a6bff]),0)},
  table(u,v,col=0x5a4632){F.box(u,v,1.6,1.1,.85,col,1);for(const s of[-1,1])F.stool(u+s*1.3,v)},
  stool(u,v){const[x,z]=C.lpos(L,u,v);Bn.cyl(M.metal,x,Y,z,.28,.55,8,0x3a3a3e)},
  plant(u,v){F.box(u,v,.6,.6,.5,0x4a3a2a,1);F.box(u,v,.8,.8,1.1,0x3a7a3a,0,M.plain,Y+.5)},
  crate(u,v,s=1,col=0x7a5a3a){F.box(u,v,s,s,s,col,1,M.plain,Y,{ry:r()*.6})},
  lampH(u,v,col=0xffb070){const[x,z]=C.lpos(L,u,v);glowBox(x,3.6,z,.5,.3,.5,col,1,5);Bn.box(M.metal,x,3.9,z,.04,IH-4.1,.04,0x222222,{ao:1})},
  sign(u,v,y,i,w,col){const[x,z]=C.lpos(L,u,v);const a=F.ang(0,-1);Bn.sign(i,x,y,z,w,a+Math.PI);Bn.halo(x,y,z,w*1.4,col||pick(r,C.NEON),false,.4)},
  bed(u,v,id,name,col=0x6a2a3a){F.box(u,v,1.2,2.3,.45,0x3a2c24,1);F.box(u,v+.1,1.1,2.1,.22,col,0,M.int,Y+.45);F.box(u,v-.8,.8,.45,.14,0xd8d0c0,0,M.int,Y+.67);F.box(u,v+1.2,1.3,.12,.9,0x2a2018,0,M.plain,Y);
   const it=F.it(u,v,'E: dormir aqui (salvar e curar)',()=>C.sleep(id,name),{type:'bed',id,name,r:2.6});return it},
  terminal(u,v,id,label,fn,col=0x35e8ff){F.box(u,v,1.0,.6,1.0,0x2a2e34,1);F.glow(u,v-.2,.8,.06,Y+.75,.5,col,1,2.5);return F.it(u,v,label,fn,{type:'term',id,r:2.4})}
 };return F}
/* ---- hotel ---- */
C.interior.hotel=(c,L,X)=>{const F=F_(c,L,X),{W,Dp,IH,t,r,M}=X,n=Math.max(2,Math.min(4,Math.floor((W-1)/5.2))),rw=(W-2*t)/n,pv=1.2;
 const tag=L.name||'Hotel';
 for(let i=0;i<n;i++){const u0=-W/2+t+i*rw,uc=u0+rw/2;
  const segW=(rw-2.2)/2;F.box(u0+segW/2,pv,segW,.3,IH-.5,0x6a625a,1,M.int,.2);F.box(u0+rw-segW/2,pv,segW,.3,IH-.5,0x6a625a,1,M.int,.2);F.box(uc,pv,2.2,.3,IH-3.5-.2,0x6a625a,0,M.int,3.5);
  if(i<n-1)F.box(u0+rw,(pv+Dp/2)/2,.3,Dp/2-pv-t,IH-.4,0x6a625a,1,M.int,.2);
  const bid=(L.name||'hotel')+':'+i;F.bed(uc-.6,Dp/2-2.6,bid,tag,[0x6a2a3a,0x2a4a6a,0x3a5a3a,0x6a5a2a][i%4]);F.box(uc+1.2,Dp/2-1.6,.6,.6,.6,0x3a2c24,1);F.glow(uc+1.2,Dp/2-1.6,.2,.2,Y+.6,.3,0xffb070,1,3.2);F.glow(uc,pv-.2,.9,.05,3.2,.35,0x35e8ff,1,2)}
 F.counter(-W/2+4.2,-Dp/2+4.2,5,1.2,0x4a3228);F.glow(-W/2+4.2,-Dp/2+4.9,3,.05,Y+1.4,.3,0xffb070,1,4);
 F.npc(L.name=='Hotel Poeira'?{id:'teodoro'}:{arch:'clerk'},-W/2+4.2,-Dp/2+5.6,0,-1);
 F.box(W/2-3,-Dp/2+3.5,2.6,1,.55,0x5a3a3a,1);F.box(W/2-3,-Dp/2+4.2,2.6,.3,.9,0x5a3a3a,1);F.plant(W/2-1.2,-Dp/2+1.3);F.plant(-W/2+1.2,Dp/2-4.5);F.lampH(0,-Dp/2+3);F.lampH(W/4,0,0x35e8ff);F.sign(0,-Dp/2+t+.06,3.3,3,2,0xffb22e)};
/* ---- bar ---- */
C.interior.bar=(c,L,X)=>{const F=F_(c,L,X),{W,Dp,IH,t,r,M}=X;
 F.counter(0,Dp/2-3.4,W-6,1.2,0x3a2a24);F.box(0,Dp/2-1.2,W-4,.5,2.4,0x2a2420,1);for(let i=0;i<(W-5)/.55|0;i++)F.glow(-W/2+2.7+i*.55,Dp/2-1.5,.3,.2,Y+1.1+(i%3)*.5,.38,pick(r,[0xe8603a,0x8ac04a,0xf0c83a,0x6ad8ff,0xff7ab0]),0);
 for(let i=0;i<4;i++)F.stool(-W/2+3.5+i*(W-7)/3,Dp/2-5);F.npc(L.name=='Bar Cabo Solto'?{id:'quartzo'}:{arch:'barman'},0,Dp/2-2.2,0,-1);
 for(let i=0;i<Math.min(3,(W/5|0));i++)F.table(-W/2+4+i*5.5,-1+(i%2)*2.5);
 F.box(W/2-1.6,-Dp/2+2.6,1,.8,1.7,0x2a2a38,1);F.glow(W/2-1.6,-Dp/2+2.15,.8,.05,Y+.5,1,pick(r,C.NEON),1,3.5);F.sign(0,Dp/2-t-.06,3.4,ri(r,0,C.SIGNS.length-1),3.2,0xff3ea5);F.lampH(-W/4,0,0xff7ab0);F.lampH(W/4,0,0x35e8ff);
 if(r()<.9)F.npc({arch:pick(r,['drunk','gambler','worker','scrapper'])},-W/2+4,-1,1,0);if(r()<.7)F.npc({arch:pick(r,['drunk','informant','courier'])},W/2-4,1,-1,0)};
/* ---- loja ---- */
C.interior.shop=(c,L,X)=>{const F=F_(c,L,X),{W,Dp,IH,t,r,M}=X,wep=(L.npcs&&L.npcs[0]=='bram');
 F.counter(-W/2+W*.3,.4,W*.6,1.1,wep?0x2a2a30:0x4a3a2c);F.shelf(0,Dp/2-1.1,W-3,2.4,.6);F.shelf(-W/2+1.2,Dp/2-4,3,2.2,.5);F.shelf(W/2-1.2,Dp/2-4,3,2.2,.5);
 if(wep){for(let i=0;i<5;i++){F.box(-W/2+2+i*(W-4)/4,Dp/2-1.5,.14,.14,1.2,0x1a1a1e,0);F.glow(-W/2+2+i*(W-4)/4,Dp/2-1.5,.06,.06,Y+1.1,.7,pick(r,[0xff3a2f,0x35e8ff,0xffb22e]),1,2.4)}}
 F.crate(W/2-1.2,-Dp/2+1.8,1.1);F.crate(W/2-2.4,-Dp/2+1.3,.8);F.lampH(0,-1,0xfff0d0);F.sign(0,Dp/2-t-.06,3.5,ri(r,0,C.SIGNS.length-1),2.6);
 F.npc(L.npcs&&L.npcs[0]?{id:L.npcs[0]}:{arch:'merchant'},-W/2+W*.3,Dp/2-2.4,0,-1);if(r()<.5)F.npc({arch:pick(r,['poor','worker','courier'])},W/2-2.5,-1.5,-1,0)};
/* ---- ramen ---- */
C.interior.noodle=(c,L,X)=>{const F=F_(c,L,X),{W,Dp,r,M}=X;F.counter(0,Dp/2-2.4,W-4,1.2,0x6a3a2a);const[x,z]=F.pos(0,Dp/2-2.5);X.B.cyl(M.metal,x,Y+1.1,z,.5,.5,10,0x7a7a80);X.B.halo(x,Y+2.2,z,3,0xdddddd,false,.45);for(let i=0;i<3;i++)F.stool(-W/2+3+i*(W-6)/2,Dp/2-4);F.npc({arch:'cook'},0,Dp/2-1.2,0,-1);F.lampH(0,0,0xff9a3a);F.glow(0,Dp/2-t_(X)-.06,W-3,.04,3.0,.35,0xff3a2f,1,5);if(r()<.6)F.npc({arch:pick(r,['poor','worker','drunk'])},-W/2+3,-1,1,0)};
const t_=X=>X.t;
/* ---- clínica ---- */
C.interior.clinic=(c,L,X)=>{const F=F_(c,L,X),{W,Dp,r,M}=X;for(let i=0;i<3;i++){const u=-W/2+3.4+i*(W-6.8)/2;F.box(u,Dp/2-2.2,1.2,2.2,.5,0xd8dcdc,1);F.box(u,Dp/2-3.2,1.2,.4,.2,0x9aa0a0,0,M.plain,Y+.5);F.box(u+(i<2?(W-6.8)/4:0),Dp/2-3.8,.1,.3,2.2,0x9ad0e8,0,M.plain,Y);F.it(u,Dp/2-2.4,'E: tratamento (15 drox)',()=>C.heal(15),{type:'cot',r:2.4})}
 F.counter(-W/2+3,-1.5,4,1.2,0xc8ccc8);F.npc(L.name=='Clínica Ferrugem'?{id:'ferrugem'}:{arch:'medic'},-W/2+3,-.2,0,-1);F.box(W/2-1.2,0,.8,3,2.2,0xb8bcbc,1);F.glow(W/2-1.2,0,.04,2.4,Y+.8,.9,0x5dff9a,1,3);F.lampH(0,0,0xd8f0ff);F.plant(W/2-1.4,-Dp/2+1.4);F.sign(0,Dp/2-t_(X)-.06,3.6,5,2.4,0x5dff9a)};
/* ---- fábrica ---- */
C.interior.factory=(c,L,X)=>{const F=F_(c,L,X),{W,Dp,IH,r,M}=X;
 for(let i=0;i<3;i++){const u=-W/2+5+i*7;F.box(u,2,3.2,2.4,2.8,0x4a4e54,1);F.glow(u,.78,2.6,.06,Y+1.2,1,pick(r,[0xff5a2a,0xffb22e]),1,3);F.box(u,2,1.4,1.4,.8,0x7a3a2a,0,M.metal,Y+2.8)}
 F.box(2,-1.2,16,1.2,.6,0x2a2a30,1);for(let i=0;i<8;i++)F.glow(-5+i*2,-1.2,.5,1.2,Y+.6,.05,0x7a6a2a,0);
 F.box(W/2-4,Dp/2-3,8,5,.35,0x3a3e44,1,M.metal,3.2);for(const[u,v]of[[W/2-.5,Dp/2-.5],[W/2-.5,Dp/2-5.5],[W/2-7.5,Dp/2-.5],[W/2-7.5,Dp/2-5.5]])F.box(u,v,.3,.3,3,0x2a2c30,1,M.metal,Y);
 for(let i=0;i<8;i++)F.box(W/2-8.8,Dp/2-3-2.2+i*.55,.8,.8,.4+i*.4,0x3a3e44,1,M.metal,Y,{ao:1});
 F.terminal(W/2-3,Dp/2-3,'forja_term','E: terminal da Forja',()=>C.interact('forja_term'));F.it(W/2-5.6,Dp/2-3.6,'E: abrir armário 14',()=>C.interact('forja_locker'),{type:'locker',id:'forja_locker',y:3.5});
 for(let i=0;i<4;i++)F.crate(-W/2+2+i*1.4,Dp/2-1.5,1.2);F.lampH(-6,0,0xffa040);F.lampH(6,0,0xffa040);
 F.rob('vigia',-4,3);F.rob('atirador',6,4);F.rob('vigia',0,-1)};
/* ---- templo (Sé dos Cabos) ---- */
C.interior.temple=(c,L,X)=>{const F=F_(c,L,X),{W,Dp,IH,r,M}=X;
 for(let k=0;k<5;k++)for(const s of[-1,1]){F.box(s*(W/4+.6),-Dp/2+4+k*2.7,W/2-3,.7,.95,0x3a2c26,1)}
 for(let k=0;k<3;k++)F.box(0,Dp/2-1.8-k*.6,W*.6-k*2,3+k*.3,.35+k*.35,0x4a4658,1);
 for(let i=0;i<16;i++){const a=(i-7.5)*.5;F.glow(a*1.5,Dp/2-2.4,.1,.1,Y+3+(i%3)*.8,3.2-(i%4)*.6,0x35e8ff,0);}
 const[cx,cz]=F.pos(0,Dp/2-3);X.B.halo(cx,Y+3.4,cz,10,0x35e8ff,false,.5);X.B.halo(cx,Y+.1,cz,8,0x35e8ff,true,.3);
 for(let i=0;i<8;i++){const u=(i<4?-1:1)*(W/2-1.2),v=-Dp/2+3+(i%4)*5;F.box(u,v,.3,.3,1.1,0x2a2a2a,1);F.glow(u,v,.14,.14,Y+1.1,.25,0xffb22e,1,2.5)}
 F.terminal(-W/2+2,Dp/2-3,'se_term','E: arquivo do altar',()=>C.interact('se_term'),0x9a6bff);F.it(W/2-2,Dp/2-3,'E: cofre de ofertas',()=>C.interact('se_cofre'),{type:'chest',id:'se_cofre'});
 F.npc({id:'irma'},0,Dp/2-4.6,0,-1);F.npc({arch:'cultist'},-3.5,-3,1,0);F.npc({arch:'cultist'},3.5,0,-1,0);F.npc({arch:'cultist'},-3.5,3,1,0);F.lampH(0,-3,0x9a6bff);F.lampH(0,3,0x9a6bff)};
/* ---- delegacia ---- */
C.interior.precinct=(c,L,X)=>{const F=F_(c,L,X),{W,Dp,IH,r,M}=X;
 F.counter(0,-Dp/2+4,W*.5,1.4,0x3a3e46);for(const u of[-W/2+3,W/2-3])F.terminal(u,-Dp/2+3,'dele_'+(u<0?'a':'b'),'E: terminal de registros',()=>C.interact('delegacia_term'),0xff4a3a);
 for(let i=0;i<3;i++){const u=-W/2+3.5+i*3.2,v=Dp/2-3;for(let k=0;k<9;k++)F.box(u-1.3+k*.33,v+1.4,.08,.08,3.6,0x2a2c30,1,M.metal);F.box(u,v-1.4,2.8,.1,3.6,0x2a2c30,1,M.metal);F.box(u-1.4,v,.1,2.8,3.6,0x2a2c30,1,M.metal);F.box(u+1.4,v,.1,2.8,3.6,0x2a2c30,1,M.metal);F.npc({arch:'prisoner'},u,v,0,-1)}
 F.box(W/2-3,Dp/2-4,4,3,.4,0x2a2c30,1,M.metal,Y);F.it(W/2-3,Dp/2-4,'E: arquivo de provas',()=>C.interact('dele_arquivo'),{type:'chest',id:'dele_arquivo'});
 F.rob('vigia',-3,0,{pol:1});F.rob('vigia',4,1,{pol:1});F.rob('atirador',0,4,{pol:1});F.rob('executor',W/2-4,-1,{pol:1});F.lampH(0,0,0xff4a3a)};
/* ---- depósito ---- */
C.interior.warehouse=(c,L,X)=>{const F=F_(c,L,X),{W,Dp,IH,r,M}=X;
 for(let i=0;i<4;i++)F.shelf(-W/2+4+i*6,1,.9,3.8,6,3);for(let i=0;i<6;i++)F.crate(-W/2+2+r()*(W-4),-Dp/2+2+r()*3,1+r()*.8);
 for(let i=0;i<3;i++)F.it(-W/2+3+i*7,Dp/2-2,'E: abrir caixote '+(i+1),()=>C.interact('deposito_c'+(i+1)),{type:'chest',id:'deposito_c'+(i+1)});
 F.terminal(W/2-2,0,'deposito_term','E: terminal do depósito',()=>C.interact('deposito_term'));F.rob('vigia',-4,-1);F.rob('atirador',5,2);F.lampH(-6,0,0xfff0d0);F.lampH(6,0,0xfff0d0)};
/* ---- ferro-velho ---- */
C.interior.junk=(c,L,X)=>{const F=F_(c,L,X),{W,Dp,IH,r,M}=X;F.counter(-W/2+3,0,4,1.3,0x4a4a3a);F.npc({id:'zeca'},-W/2+3,1.6,0,-1);for(let i=0;i<4;i++)F.box(W/2-1.4,-Dp/2+2+i*1.4,.9,.9,.5,0x1a1a1e,1,M.metal);F.box(0,Dp/2-1.5,3,1.2,1.2,0x6a4a30,1);F.box(0,Dp/2-1.5,1,.8,.7,0x4a4a50,0,M.metal,Y+1.2);F.lampH(0,0,0xffa040);F.crate(W/2-1.4,Dp/2-1.5,1.3)};
/* ---- biblioteca ---- */
C.interior.library=(c,L,X)=>{const F=F_(c,L,X),{W,Dp,IH,r,M,B}=X;for(let i=0;i<5;i++){if(r()<.25){F.box(-W/2+3+i*4.4,1+r()*3,1,3,.6,0x4a3a2a,1,M.plain,Y,{ry:r()*.4});continue}F.shelf(-W/2+3+i*4.4,1,1,3.6,5,4)}
 for(let i=0;i<10;i++)F.box(-W/2+2+r()*(W-4),-Dp/2+2+r()*(Dp-4),.4+r()*.4,.3,.3,pick(r,[0x7a3a2a,0x3a5a7a,0x6a6a3a]),0);
 for(let k=0;k<3;k++){const[x,z]=F.pos(-W/2+4+k*7,0);B.quad(M.halo,[x-1,0,z],[x+1,0,z],[x+2.2,IH,z],[x-2.2,IH,z],0x6a8aa0)}F.terminal(W/2-2.5,-1,'biblio_term','E: terminal danificado',()=>C.interact('biblio_term'),0xffb22e);F.it(-W/2+2,-Dp/2+2,'E: cofre de microfichas',()=>C.interact('biblio_cofre'),{type:'chest',id:'biblio_cofre'});F.npc({arch:'scholar'},-1,-2,1,0);F.rob('cao',0,2,{pol:0})};
/* ---- cidadela ---- */
C.interior.citadel=(c,L,X)=>{const F=F_(c,L,X),{W,Dp,IH,r,M,B}=X;
 for(const s of[-1,1])for(let i=0;i<3;i++)F.box(s*(W/2-3),-Dp/2+5+i*7,1.6,1.6,IH-.3,0x3a3e46,1,M.metal);
 F.box(0,Dp/2-6,8,8,.6,0x2a2c32,1,M.metal);F.box(0,Dp/2-6,4,4,1.2,0x2a2c32,1,M.metal,Y+.6);const[x,z]=F.pos(0,Dp/2-6);B.halo(x,Y+2.2,z,9,0xff3a2f,false,.7);B.halo(x,Y+.1,z,14,0xff3a2f,true,.35);F.glow(0,Dp/2-6,1.4,1.4,Y+1.8,2.2,0xff3a2f,1,6);
 F.terminal(W/2-3,Dp/2-3,'cidadela_term','E: console da Cidadela',()=>C.interact('cidadela_term'),0xff4a3a);F.it(0,Dp/2-8.2,'E: núcleo do Auditor',()=>C.interact('cidadela_core'),{type:'core',id:'cidadela_core',r:3.2});
 F.rob('executor',-5,2,{pol:1});F.rob('executor',5,2,{pol:1});F.rob('atirador',-8,-3,{pol:1});F.rob('atirador',8,-3,{pol:1});F.rob('vigia',0,-2,{pol:1});F.rob('cao',3,5,{pol:1});F.lampH(0,-4,0xff4a3a)};
})();
