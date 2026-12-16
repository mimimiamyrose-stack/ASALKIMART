/* MEGASTRUCTURE · exterior inspirado em BLAME!: salões colossais (arcos e pontes, colunas cruzadas, poço da máquina, cânion de placas).
   Só age fora do muro. Sem escadarias que descem. */
(()=>{
const C=CITY,CS=44;
C.wildGS=()=>null;
C.wildHall=(cx,cz)=>{const q=C.RN(cx,cz,4242)();if(q>.5)return null;return{v:Math.floor(C.RN(cx,cz,4244)()*4),H:80+Math.floor(C.RN(cx,cz,4245)()*40)}};
C.wildExtra=W=>{
 const{c,B,M,lb,glow,rr,HL,ox,oz,solids,mob,GLc,gate,tn,mp}=W,pk=a=>a[rr()*a.length|0];
 const CON=[0x5a5c60,0x66686c,0x4e5054,0x707276],DK=[0x2a2c30,0x23252a],GR=[0x3f6b35,0x4f7a3a,0x35592e];
 const tuft=(x,y,z)=>{for(let k=0;k<3;k++)B.cyl(M.plain,x+(rr()-.5)*1.2,y,z+(rr()-.5)*1.2,.25,1.2+rr()*1.4,4,pk(GR),{rt:.02,ao:1,cap:false})};
 const stairsX=(x0,dir,y1,z,w)=>{const n=Math.round(y1/.5);for(let i=0;i<n;i++)lb(M.metal,x0+dir*(i*.9+.45),0,z,.9,(i+1)*.5,w,0x55585f,1,{ao:1})};
 const win=(x,y,z,face)=>{ /* janela em arco escura numa face de parede */
  const q=(w,h,dy)=>face<2?lb(M.plain,x,y+dy,z,.5,h,w,0x0c0d10,0):lb(M.plain,x,y+dy,z,w,h,.5,0x0c0d10,0);
  q(2.6,5,0);q(2,1,5);q(1.1,.8,6)};
 /* ---------- salão colossal ---------- */
 if(HL){const H=HL.H,wc=pk(CON);c.name='Salão Colossal · Megaestrutura';
  const G=[0,13],G2=[31,44];
  for(const[a,b]of[G,G2]){const L=b-a,m=(a+b)/2;
   lb(M.plain,m,0,1,L,H,2,wc,1);lb(M.plain,m,0,43,L,H,2,wc,1);lb(M.plain,1,0,m,2,H,L,wc,1);lb(M.plain,43,0,m,2,H,L,wc,1);
   /* emendas das placas */
   for(let k=a+3;k<b;k+=6){lb(M.plain,k,0,2.05,.25,H-2,.2,0x1c1d20,0);lb(M.plain,k,0,41.95,.25,H-2,.2,0x1c1d20,0);lb(M.plain,2.05,0,k,.2,H-2,.25,0x1c1d20,0);lb(M.plain,41.95,0,k,.2,H-2,.25,0x1c1d20,0)}}
  lb(M.metal,22,H-12,1,18,12,2.4,0x2a2c30,0);lb(M.metal,22,H-12,43,18,12,2.4,0x2a2c30,0);lb(M.metal,1,H-12,22,2.4,12,18,0x2a2c30,0);lb(M.metal,43,H-12,22,2.4,12,18,0x2a2c30,0);
  /* teto de dutos e vigas em camadas */
  lb(M.plain,22,H,22,44,3,44,0x25272b,0,{bot:true});
  for(let k=0;k<3;k++){const y=H-4-k*3.4;for(let u=4;u<44;u+=9){lb(M.metal,u,y,22,1.6,1.6,44,pk(DK),0);lb(M.metal,22,y-1.7,u,44,1.4,1.4,pk(W.RU),0)}}
  for(const x of[8,22,36])for(const z of[8,22,36])B.quad(M.glow,[x-3,H-.05,z-3],[x+3,H-.05,z-3],[x+3,H-.05,z+3],[x-3,H-.05,z+3],pk([0x6a5a22,0x1f5560,0x5a2a30]));
  for(let i=0;i<(mob?4:10);i++)B.cyl(M.plain,3+rr()*38,H*.4+rr()*H*.4,3+rr()*38,.15+rr()*.2,H*.5,5,0x2a2326,{ao:1,cap:false});
  if(HL.v==0){ /* catedral de arcos e pontes (imagem 1) */
   for(const y of[10,28,46,64]){if(y>H-14)break;for(let k=5;k<40;k+=4.6){if(k>11&&k<33)continue;for(const[x,z,f]of[[2.3,k,0],[41.7,k,1],[k,2.3,2],[k,41.7,3]])win(x,y,z,f)}}
   stairsX(3,1,7,14,3);lb(M.metal,28,6.2,14,26,1,4,0x4a4d54,1);for(const x of[18,28,38]){lb(M.plain,x,0,14,2,6.2,2,0x34373c,1)}
   lb(M.plain,22,23.6,30,40,1.4,4,0x474a50,0);for(const x of[8,36]){lb(M.plain,x,16,30,6,7.6,3,0x474a50,0);lb(M.plain,x,19,30,3.4,4.6,3.2,0x474a50,0)}
   lb(M.plain,30,43.6,22,4,1.4,40,0x474a50,0);for(const z of[8,36]){lb(M.plain,30,36,z,3,7.6,6,0x474a50,0)}
   for(let k=0;k<3;k++)lb(M.plain,6+k*3,0,6+k*3,4,12-k*3,4,0x4a4d54,1);
   solids.push([3,12,42,16]);
  }else if(HL.v==1){ /* colunas gigantes com vigas cruzadas, dutos e mato (imagem 2) */
   const cols=[[11,11],[33,11],[11,33],[33,33]];
   for(const[x,z]of cols){lb(M.metal,x,0,z,7,2.5,7,0x2a2c30,1);lb(M.plain,x,2.5,z,5,H-8,5,pk(CON),1);lb(M.metal,x,H-8,z,6.4,2.6,6.4,0x23252a,0);for(let y=14;y<H-12;y+=16)lb(M.metal,x,y,z,5.8,.8,5.8,0x23252a,0);tuft(x,H-5.4,z);solids.push([x-5,z-5,x+5,z+5])}
   const beam=(x,y,z,al,L)=>{al?lb(M.plain,x,y,z,L,2.4,2.4,pk(CON),1):lb(M.plain,x,y,z,2.4,2.4,L,pk(CON),1);for(let k=-1;k<=1;k++){al?lb(M.metal,x,y-.9,z+k*.8,L-4,.5,.5,pk(W.RU),0):lb(M.metal,x+k*.8,y-.9,z,.5,.5,L-4,pk(W.RU),0)}for(let t=-L/2+3;t<L/2-2;t+=7)al?tuft(x+t,y+2.4,z):tuft(x,y+2.4,z+t)};
   beam(22,.6,11,true,22);stairsX(3,1,3,11,3);
   beam(22,18,11,true,22);beam(22,18,33,true,22);beam(11,30,22,false,22);beam(33,30,22,false,22);beam(22,42,33,true,22);beam(22,56,22,true,22);
   for(let i=0;i<8;i++)lb(M.metal,17+i*.9,0,22,.9,.4+i*.5,2.6,0x55585f,0,{ao:1});
   solids.push([3,9,42,13]);
  }else if(HL.v==2){ /* poço com a máquina pendurada em cabos (imagem 3) */
   const my=H*.5;for(const x of[20.4,23.6]){B.cyl(M.plain,x,my,22,.9,H-my,8,0x23252a,{ao:1});for(let y=my+2;y<H-2;y+=1.8)lb(M.metal,x,y,22,2.1,.35,2.1,0x15171a,0)}
   lb(M.metal,22,my-8,22,10,8,8,0x4a4d54,0);lb(M.metal,22,my-3,22,12,2,10,0x2a2c30,0);
   for(let i=0;i<10;i++){const a=i/10*6.283,x=22+Math.cos(a)*7,z=22+Math.sin(a)*6;B.cyl(M.metal,x,my-16-rr()*5,z,.7,10+rr()*4,6,pk(CON),{ao:.8});lb(M.metal,x,my-6,z,1.6,1.4,1.6,0x2a2c30,0)}
   glow(22,my-9,26.1,3,.5,.3,pk(GLc),mob?0:12);
   for(const[x,z]of[[8,8],[36,8],[8,36],[36,36]]){for(const[a,b]of[[-2,-2],[2,-2],[-2,2],[2,2]])lb(M.metal,x+a,0,z+b,.6,H*.75,.6,0x2a2c30,1);for(let y=5;y<H*.75;y+=6){lb(M.metal,x,y,z-2,4.6,.4,.5,0x2a2c30,0);lb(M.metal,x,y,z+2,4.6,.4,.5,0x2a2c30,0);lb(M.metal,x-2,y,z,.5,.4,4.6,0x2a2c30,0);lb(M.metal,x+2,y,z,.5,.4,4.6,0x2a2c30,0)}solids.push([x-4,z-4,x+4,z+4])}
   stairsX(3,1,3.5,22,3);lb(M.metal,10,3.5,22,13,.5,3,0x4a4d54,1);
   lb(M.metal,22,H*.35,8,44,1.2,1.2,pk(W.RU),0);lb(M.metal,22,H*.55,36,44,1.2,1.2,pk(W.RU),0);
  }else{ /* cânion de placas gigantes com passarela (imagem 4) */
   for(const x of[11,33])for(const[a,b]of[[3,17],[27,41]]){const L=b-a,m=(a+b)/2;lb(M.plain,x,0,m,3,H-10,L,pk(CON),1);for(let k=a+2;k<b;k+=5)lb(M.plain,x+(x<22?1.55:-1.55),0,k,.12,H-12,.3,0x1c1d20,0);for(let y=10;y<H-14;y+=14)lb(M.plain,x+(x<22?1.55:-1.55),y,m,.12,.3,L,0x1c1d20,0);solids.push([x-3,a-1,x+3,b+1])}
   stairsX(3,1,7,22,3.4);lb(M.metal,28.5,6.2,22,25.4,1,3.4,0x4a4d54,1);for(const s of[-1,1])lb(M.metal,28.5,7.2,22+s*1.6,25.4,1,.12,0x2a2c30,0,{ao:1});
   lb(M.plain,10,6.2,22,5,.8,3.4,0x4a4d54,0);
   for(let i=0;i<(mob?6:14);i++)B.cyl(M.plain,6+rr()*32,H*.5+rr()*H*.3,6+rr()*32,.12+rr()*.15,H*.4,5,pk(W.FL),{ao:1,cap:false});
   lb(M.metal,22,H*.3,22,44,2.2,2.2,0x34373c,0);lb(M.metal,22,H*.62,22,2.2,2.2,44,0x34373c,0);
  }
  if(!mob)for(let i=0;i<3;i++)B.halo(8+rr()*28,10+rr()*(H-20),8+rr()*28,10,pk(GLc),false,.3);
  return}
 /* ---------- fora dos salões: colunas, vigas cruzadas com mato, e às vezes a máquina pendurada ---------- */
 if(gate)return;
 if(rr()<.5){const x=10+rr()*24,z=10+rr()*24,y=10+rr()*30,al=rr()<.5,L=26+rr()*10;
  if(al){lb(M.plain,x,y,z,L,2.2,2.2,pk(CON),0);lb(M.metal,x,y-.9,z,L-4,.5,.5,pk(W.RU),0)}else{lb(M.plain,x,y,z,2.2,2.2,L,pk(CON),0);lb(M.metal,x,y-.9,z,.5,.5,L-4,pk(W.RU),0)}
  tuft(x,y+2.2,z)}
 if(rr()<.18){const x=12+rr()*20,z=12+rr()*20;if(!solids.some(s=>x>s[0]&&x<s[2]&&z>s[1]&&z<s[3])){const my=45+rr()*20;for(const dx of[-1.2,1.2])B.cyl(M.plain,x+dx,my,z,.7,60,7,0x23252a,{ao:1});lb(M.metal,x,my-6,z,7,6,6,0x4a4d54,0);for(let i=0;i<6;i++){const a=i/6*6.283;B.cyl(M.metal,x+Math.cos(a)*4.5,my-14,z+Math.sin(a)*4.5,.55,8,6,pk(CON),{ao:.8})}}}
};
})();
