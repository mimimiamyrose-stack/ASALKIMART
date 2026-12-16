/* MEGASTRUCTURE · mundo exterior estilo BLAME + monstros biomecânicos + muro e portões da cidade */
(()=>{
const C=CITY,TAU=Math.PI*2,CS=44,R=10;C.WR=R;
C.isWild=(cx,cz)=>Math.abs(cx)>R||Math.abs(cz)>R;
const rnd=(r,a,b)=>a+r()*(b-a),pk=(r,a)=>a[Math.floor(r()*a.length)%a.length];
const ST=[0x3a3d44,0x2e3136,0x474a50,0x34373c,0x40434a],RU=[0x5a3a2a,0x4a3226,0x62422e],BO=[0x8f8a7c,0x77736a,0x6c685f],FL=[0x4a2626,0x3a2430,0x2c3a30,0x52302c],GL=[0xff3a2f,0xffb22e,0x35e8ff,0x7dff6a];
/* variedade de cores por região (cinza, azul escuro, petróleo, roxo escuro); preto original continua */
const T_GRAY=[2.6,2.6,2.6],T_NAVY=[.45,.95,2.5],T_TEAL=[.4,1.7,1.9],T_PURP=[1.6,.6,2.1];
let TMAT=null;const tmats=M=>TMAT||(TMAT={metal:new T.MeshStandardMaterial({map:M.metal.map,vertexColors:true,roughness:.75,metalness:.12}),plain:new T.MeshStandardMaterial({map:M.plain.map,vertexColors:true,roughness:.85,metalness:.08})});
C.wildMats=()=>tmats(C.mats());
const wTheme=(cx,cz)=>{const q=C.RN(Math.floor((cx+60)/3),Math.floor((cz+60)/3),733)();return q<.12?null:q<.64?T_GRAY:q<.8?T_NAVY:q<.92?T_TEAL:T_PURP};
const tnt=(c,m)=>{const f=(v,k)=>Math.min(255,v*k|0);return f(c>>16&255,m[0])<<16|f(c>>8&255,m[1])<<8|f(c&255,m[2])};
const SEC=['Poço','Nave','Dorsal','Câmara','Costela','Artéria','Abismo','Jazigo','Viga','Ducto'];

/* ================= mundo exterior ================= */
C.genWild=(cx,cy,cz)=>{
 const c={g:new T.Group(),bx:[],en:[],pk:[],lv:[],el:[],np:[],it:[],vh:[],cx,cy,cz,name:'',ox:cx*CS,oz:cz*CS};
 const M=C.mats(),B=new C.Bat(),r=C.RN(cx,cz,501),ox=c.ox,oz=c.oz,mob=C.mob(),dist=Math.max(Math.abs(cx),Math.abs(cz))-R;
 c.name=pk(r,SEC)+' '+(10+Math.abs(cx*7+cz*13)%90)+' · Megaestrutura';c.P={cx,cz,d:'wild',lots:[],lm:null};c.M=M;c.B=B;
 const solids=[];
 const TH=wTheme(cx,cz),tn=col=>TH?tnt(col,TH):col,TM=TH?tmats(M):null,mp=mt=>TM?(mt===M.metal?TM.metal:mt===M.plain?TM.plain:mt):mt;
 const box=(mt,x,y,z,w,h,d,col,sol,o)=>{B.box(mp(mt),x,y,z,w,h,d,tn(col),o);if(sol){c.bx.push({x0:ox+x-w/2,x1:ox+x+w/2,y0:y,y1:y+h,z0:oz+z-d/2,z1:oz+z+d/2});if(y<3)solids.push([x-w/2-1.5,z-d/2-1.5,x+w/2+1.5,z+d/2+1.5])}};
 const glow=(x,y,z,w,h,d,col,halo)=>{B.box(M.glow,x,y,z,w,h,d,col,{ao:1});if(halo)B.halo(x,y+h/2,z,halo,col,false,.55)};
 c.box=box;c.glowBox=glow;
 /* corredor livre diante dos portões */
 const gate=(Math.abs(cx)==R+1&&cz==0)||(Math.abs(cz)==R+1&&cx==0);
 const gl=(x,z,w,d)=>gate&&(Math.abs(cx)==R+1?Math.abs(z-22)<10+d/2:Math.abs(x-22)<10+w/2);
 /* BLAME: corredores gigantes contínuos (linhas/colunas inteiras), poços de escada que descem a outro andar */
 const CW=26,WT=2.4,LV=-36,ND=6,DR=6,rr=C.RN(cx,cz,777);
 const rowC=false,colC=false;
 const WHr=34+(C.RN(cz,1,904)()*36|0),WHc=34+(C.RN(cx,2,905)()*36|0);
 const sh1=rr(),sx_=12+rr()*20,sz_=12+rr()*20;
 const SH=false&&sh1<.5,xc=colC?22:sx_,zc=rowC?22:sz_,hx0=xc-10,hx1=xc+10,hz0=zc-10,hz1=zc+10;
 const shaftHit=(x,z,w,d)=>SH&&Math.abs(x-xc)<12+w/2&&Math.abs(z-zc)<12+d/2;
 const corr=(x,z,w,d)=>(rowC&&Math.abs(z-22)<CW/2+WT+d/2+.5)||(colC&&Math.abs(x-22)<CW/2+WT+w/2+.5);
 /* BLAME+: grande escadaria (rua gigante que desce) e sala colossal — gerados em city_wild3.js */
 const GS=!gate&&!SH&&!rowC&&!colC&&C.wildGS?C.wildGS(cx,cz):null,HL=!gate&&!SH&&!rowC&&!colC&&!GS&&C.wildHall?C.wildHall(cx,cz):null;
 const STX=!gate&&!SH&&!rowC&&!colC&&!GS&&!HL&&C.wildStruct?C.wildStruct(cx,cz):null;
 const stHit=(x,z,w,d)=>STX&&x+w/2>STX.x0-2&&x-w/2<STX.x1+2&&z+d/2>STX.z0-2&&z-d/2<STX.z1+2;
 const gsHit=(x,z,w,d)=>GS&&x+w/2>GS.x0-3&&x-w/2<GS.x1+3&&z+d/2>GS.z0-3&&z-d/2<GS.z1+3;
 const lane=(x,z,w,d)=>gl(x,z,w,d)||corr(x,z,w,d)||shaftHit(x,z,w,d)||gsHit(x,z,w,d)||stHit(x,z,w,d);
 if(SH)solids.push([hx0-2,hz0-2,hx1+2,hz1+2]);
 if(GS)solids.push([GS.x0-2,GS.z0-2,GS.x1+2,GS.z1+2]);
 if(STX)solids.push([STX.x0-2,STX.z0-2,STX.x1+2,STX.z1+2]);
 /* chão */
  {const gcol=tn(0x25272b),gq=(x0,z0,x1,z1)=>{if(x1-x0<.01||z1-z0<.01)return;B.quad(M.ground,[x0,0,z1],[x1,0,z1],[x1,0,z0],[x0,0,z0],gcol,[x0/6,z1/6,x1/6,z1/6,x1/6,z0/6,x0/6,z0/6]);c.bx.push({x0:ox+x0,x1:ox+x1,y0:-4,y1:0,z0:oz+z0,z1:oz+z1})};
  if(SH){gq(0,0,CS,hz0);gq(0,hz1,CS,CS);gq(0,hz0,hx0,hz1);gq(hx1,hz0,CS,hz1)}else if(GS){gq(0,0,CS,GS.z0);gq(0,GS.z1,CS,CS);gq(0,GS.z0,GS.x0,GS.z1);gq(GS.x1,GS.z0,CS,GS.z1)}else gq(0,0,CS,CS)}
 for(let i=0;i<4;i++){const x=rnd(r,3,38),z=rnd(r,3,38);if(!lane(x,z,4,4))box(M.plain,x,0,z,rnd(r,4,10),rnd(r,.15,.5),rnd(r,4,10),pk(r,ST),1,{ao:1})}
 /* pilares gigantes */
 const np=mob?2:1+(r()*3|0);
 for(let i=0;i<np;i++){const w=rnd(r,3,8),d=w*rnd(r,.6,1.4),x=rnd(r,5,39),z=rnd(r,5,39);if(lane(x,z,w,d))continue;const h=rnd(r,55,150),col=pk(r,ST);
  box(M.metal,x,0,z,w+2,2.5,d+2,0x2a2c30,1);box(M.metal,x,2.5,z,w,h,d,col,1);
  for(let y=14;y<h;y+=rnd(r,10,16))box(M.metal,x,y,z,w+1.2,.9,d+1.2,0x23252a,0);
  if(r()<.55)for(let y=6;y<Math.min(h,60);y+=rnd(r,14,22))glow(x+(r()<.5?-1:1)*(w/2+.05),y,z,.1,rnd(r,1.5,4),.5,pk(r,GL),0);
  if(r()<.5)for(let k=0;k<3;k++)cyl(x+rnd(r,-w/2,w/2),z+d/2+.5,rnd(r,.3,.7),h*rnd(r,.4,1))}
 function cyl(x,z,rad,h){B.cyl(mp(M.metal),x,0,z,rad,h,6,tn(pk(r,RU)),{ao:.8});if(!lane(x,z,1,1))c.bx.push({x0:ox+x-rad,x1:ox+x+rad,y0:0,y1:h,z0:oz+z-rad,z1:oz+z+rad})}
 /* vigas e dutos horizontais */
 const nb=STX?0:(mob?1:1+(r()*3|0));
 for(let i=0;i<nb;i++){const y=rnd(r,7,70),t=rnd(r,1.2,3.4),alongX=r()<.5,col=pk(r,r()<.5?RU:ST),p=rnd(r,4,40);
  if(alongX){box(M.metal,22,y,p,CS,t,t,col,1);for(let k=3;k<CS;k+=9)box(M.metal,k,y-.2,p,.8,t+.4,t+.4,0x23252a,0)}
  else{box(M.metal,p,y,22,t,t,CS,col,1);for(let k=3;k<CS;k+=9)box(M.metal,p,y-.2,k,t+.4,t+.4,.8,0x23252a,0)}}
 /* passarela com escada */
 if(false&&r()<.65){const H=r()<.6?4.2:8.4,len=rnd(r,16,28),wd=rnd(r,4,6),x=rnd(r,len/2+2,CS-len/2-2),z=rnd(r,wd/2+2,CS-wd/2-2);
  if(!lane(x,z,len,wd)){box(M.metal,x,H-.35,z,len,.35,wd,0x4a4d54,1);
   for(const s of[-1,1]){box(M.metal,x,H,z+s*(wd/2-.1),len,1.1,.12,0x2a2c30,1,{ao:1})}
   for(let k=-len/2;k<=len/2;k+=4)box(M.metal,x+k,0,z,.5,H-.35,.5,0x2a2c30,0);
   const n=Math.round(H/.42);for(let i=0;i<n;i++){const sx=x-len/2-.5-(n-i)*.9;if(sx>1)box(M.metal,sx,0,z,.9,(i+1)*.42,Math.min(wd,3),0x55585f,1,{ao:1})}
   glow(x,H+1.2,z,.3,.2,.3,pk(r,GL),4)}}
 /* massas biomecânicas */
 const nk=mob?2:2+(r()*4|0);
 for(let i=0;i<nk;i++){const x=rnd(r,4,40),z=rnd(r,4,40);if(lane(x,z,5,5))continue;let rad=rnd(r,1.5,3.4),y=0,hh=rnd(r,3,8);const col=pk(r,FL);
  c.bx.push({x0:ox+x-rad,x1:ox+x+rad,y0:0,y1:hh,z0:oz+z-rad,z1:oz+z+rad});solids.push([x-rad-1.5,z-rad-1.5,x+rad+1.5,z+rad+1.5]);
  for(let k=0;k<4;k++){B.cyl(M.plain,x+rnd(r,-.4,.4),y,z+rnd(r,-.4,.4),rad,hh,7,k%2?pk(r,BO):col,{rt:rad*.6,ao:.7});y+=hh*.85;rad*=.7;hh*=.9}
  if(r()<.6)glow(x+rnd(r,-1,1),rnd(r,1,4),z+rad+.2,.4,.4,.4,pk(r,[0xff3a2f,0xffb22e]),3)}
 /* cabos pendurados */
 for(let i=0;i<(mob?4:9);i++){const x=rnd(r,1,43),z=rnd(r,1,43),h=rnd(r,20,90);B.cyl(M.plain,x,rnd(r,10,60),z,rnd(r,.12,.4),h,5,pk(r,FL),{ao:1,cap:false})}
 /* arcos de costela */
 if(r()<.4){const x=rnd(r,10,34),z=rnd(r,10,34),w=rnd(r,8,12),hh=rnd(r,10,15);if(!lane(x,z,w,3)){box(M.plain,x-w/2,0,z,1.4,hh,1.4,pk(r,BO),1);box(M.plain,x+w/2,0,z,1.4,hh,1.4,pk(r,BO),1);box(M.plain,x,hh,z,w+1.4,1.2,1.6,pk(r,BO),0)}}
 /* entulho e caixas */
 for(let i=0;i<(mob?3:6);i++){const x=rnd(r,2,42),z=rnd(r,2,42);if(lane(x,z,2,2))continue;box(M.metal,x,0,z,rnd(r,.8,2.4),rnd(r,.6,1.6),rnd(r,.8,2.4),pk(r,RU.concat(ST)),1)}
 /* luzes esparsas */
 for(let i=0;i<5;i++)B.halo(rnd(r,2,42),rnd(r,3,30),rnd(r,2,42),rnd(r,5,9),pk(r,GL),false,.28);

 /* ===== BLAME · estruturas novas (mesmo estilo dos quadrinhos) ===== */
 const lb=(mt,x,y,z,w,h,d,col,sol,o)=>{B.box(mp(mt),x,y,z,w,h,d,tn(col),o);if(sol)c.bx.push({x0:ox+x-w/2,x1:ox+x+w/2,y0:y,y1:y+h,z0:oz+z-d/2,z1:oz+z+d/2})};
 const upq=(x0,z0,x1,z1,y,col)=>B.quad(M.glow,[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0],col);
 const GLc=[0xff3a2f,0xffb22e,0x35e8ff,0x7dff6a];
 /* poço de escadas: lances em zigue-zague descendo ND andares */
 if(SH){
  lb(M.plain,xc,LV,hz0-.6,20+2.4,-LV,1.2,0x2a2c31,1);lb(M.plain,xc,LV,hz1+.6,20+2.4,-LV,1.2,0x2a2c31,1);
  lb(M.plain,hx0-.6,LV,zc,1.2,-LV,20,0x2a2c31,1);lb(M.plain,hx1+.6,LV,zc,1.2,-LV,20,0x2a2c31,1);
  for(const[x,z]of[[hx0-.3,hz0-.3],[hx1+.3,hz0-.3],[hx0-.3,hz1+.3],[hx1+.3,hz1+.3]])glow(x,0,z,.4,2.2,.4,0xffb22e,5);
  lb(M.plain,xc-8,-.5,zc,4,.5,18,0x474a50,1);
  for(let k=0;k<ND;k++){const dir=k%2==0?1:-1,z=zc+(k%2==0?-7.5:7.5),h0=-k*DR,xs=dir>0?xc-6:xc+6,steps=14,sd=12/steps,sh=DR/steps;
   for(let i=0;i<steps;i++){const top=h0-(i+1)*sh,x=xs+dir*(i+.5)*sd;lb(M.metal,x,top-.3,z,sd+.02,.3,5.2,0x4a4d54,1,{ao:1})}
   if(k+1<ND){const lx=k%2==0?xc+8:xc-8;lb(M.plain,lx,-(k+1)*DR-.5,zc,4,.5,18,0x474a50,1);glow(lx,-(k+1)*DR+.1,zc,.5,.3,.5,pk(rr,GLc),5)}
   glow(xs,h0+.1,z,.4,.3,.4,pk(rr,GLc),0)}
 }
 if(C.wildExtra)try{C.wildExtra({c,B,M,lb,glow,upq,tn,mp,rr,r,GS,HL,LV,ox,oz,solids,rowC,colC,gate,SH,CW,WT,WHr,WHc,mob,dist,GLc,cx,cz,ST,RU,BO,FL})}catch(e){console.error('wild+',e)}
 B.mesh(c.g,ox,oz);
 /* monstros */
 const ng=mob?(r()<.3?1:0):(r()<.55?1+(r()<.2?1:0):0);
 for(let g=0;g<ng;g++){let x=0,z=0,ok=0;for(let t=0;t<8&&!ok;t++){x=rnd(r,4,40);z=rnd(r,4,40);ok=!solids.some(s=>x>s[0]&&x<s[2]&&z>s[1]&&z<s[3])&&!gl(x,z,6,6)&&!shaftHit(x,z,6,6)}if(!ok)continue;
  const pool=['sabujo','aranha','verme','ceifador'];if(dist>=2)pool.push('arraia','ceifador');if(dist>=3&&r()<.3)pool.push('colosso');
  const kind=pk(r,C.wildPool?C.wildPool(pool,dist,r):pool),n=(C.wildN&&C.wildN(kind,r))||(kind=='sabujo'?2+(r()*2|0):kind=='colosso'?1:1+(r()<.4?1:0));
  for(let i=0;i<n;i++)C.spawnMon(c,kind,x+i*2.2,z+(i%2)*2)}
 return c};

/* ================= muro e portões da cidade ================= */
C.ring=(c,P,box,glowBox)=>{
 const cx=c.cx,cz=c.cz,M=C.mats(),H=20,sides=[];
 if(cx==R)sides.push('e');if(cx==-R)sides.push('w');if(cz==R)sides.push('s');if(cz==-R)sides.push('n');
 for(const s of sides){const ew=s=='e'||s=='w',gt=ew?cz==0:cx==0,e=(s=='e'||s=='s')?CS-1:1,segs=gt?[[0,16],[28,CS]]:[[0,CS]],ins=(s=='e'||s=='s')?-1.3:1.3;
  for(const[a,b]of segs){const L=b-a,m=(a+b)/2;
   if(ew){box(M.metal,e,0,m,2,H,L,0x34373c,1);box(M.metal,e,H,m,3,1.2,L,0x24262a,0);for(let k=a+3;k<b;k+=8)glowBox(e+ins,7,k,.3,.3,.3,0xff3a2f,1,3)}
   else{box(M.metal,m,0,e,L,H,2,0x34373c,1);box(M.metal,m,H,e,L,1.2,3,0x24262a,0);for(let k=a+3;k<b;k+=8)glowBox(k,7,e+ins,.3,.3,.3,0xff3a2f,1,3)}}
  if(gt){if(ew){box(M.metal,e,12,22,2.8,H+3-12,12.4,0x2a2c30,1);for(const z of[15,29])box(M.metal,e,0,z,3.4,H+3,2.4,0x2a2c30,1);for(const z of[16.4,27.6])glowBox(e+ins,3,z,.4,5,.4,0xffb22e,1,5)}
   else{box(M.metal,22,12,e,12.4,H+3-12,2.8,0x2a2c30,1);for(const x of[15,29])box(M.metal,x,0,e,2.4,H+3,3.4,0x2a2c30,1);for(const x of[16.4,27.6])glowBox(x,3,e+ins,.4,5,.4,0xffb22e,1,5)}}}};

/* ================= monstros biomecânicos ================= */
const UB=new T.BoxGeometry(1,1,1),CYG={},cyg=(rt,rb,h,s)=>{const k=[rt,rb,h,s].join();return CYG[k]||(CYG[k]=new T.CylinderGeometry(rt,rb,h,s))};
const S=(c,m,f)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:.6,flatShading:true});
const MT={bone:S(0x9a958a,.15),bone2:S(0x6e6a60,.2),steel:S(0x3a3e46,.8),dark:S(0x15171a,.6),flesh:S(0x5a2a2c,.1),flesh2:S(0x3a2a3a,.1),rot:S(0x2f3d33,.1),
 red:new T.MeshBasicMaterial({color:0xff3a2f}),amb:new T.MeshBasicMaterial({color:0xffb22e}),cyn:new T.MeshBasicMaterial({color:0x35e8ff}),grn:new T.MeshBasicMaterial({color:0x7dff6a})};
const bx=(g,m,x,y,z,w,h,d,rx,rz,ry)=>{const o=new T.Mesh(UB,m);o.position.set(x,y,z);o.scale.set(w,h,d);if(rx)o.rotation.x=rx;if(rz)o.rotation.z=rz;if(ry)o.rotation.y=ry;g.add(o);return o};
const cy=(g,m,x,y,z,rb,rt,h,s,rx,rz)=>{const o=new T.Mesh(cyg(rt,rb,h,s||6),m);o.position.set(x,y,z);if(rx)o.rotation.x=rx;if(rz)o.rotation.z=rz;g.add(o);return o};
const pv=(g,x,y,z)=>{const p=new T.Group();p.position.set(x,y,z);g.add(p);return p};
/* perna de 2 segmentos */
const leg=(g,x,y,z,l1,l2,w,m1,m2)=>{const p1=pv(g,x,y,z),p2=pv(p1,0,-l1,0);bx(p1,m1,0,-l1/2,0,w,l1,w);bx(p2,m2,0,-l2/2,0,w*.8,l2,w*.8);bx(p2,MT.dark,0,-l2,-w*.4,w*1.1,w*.4,w*1.8);return{p1,p2}};
const KINDS=C.KINDS;
Object.assign(KINDS,{
 sabujo:{n:'Sabujo de Osso',w:1.1,h:1.3,hp:70,sp:7,dm:10,ty:0,rg:0,xp:16,mi:3,sc:1},
 aranha:{n:'Tecelã de Ferro',w:1.5,h:1.5,hp:100,sp:5.5,dm:13,ty:0,rg:0,xp:24,mi:5,sc:1},
 verme:{n:'Verme-Cabo',w:1.1,h:1.1,hp:60,sp:7.5,dm:11,ty:0,rg:0,xp:18,mi:3,sc:1},
 ceifador:{n:'Ceifador',w:1,h:2.5,hp:150,sp:4.4,dm:17,ty:0,rg:0,xp:32,mi:7,sc:1},
 arraia:{n:'Arraia Orgânica',w:1.6,h:5.5,hp:85,sp:3.2,dm:14,ty:1,rg:1,xp:30,mi:5,sc:1},
 colosso:{n:'Colosso Vivo',w:3,h:7,hp:720,sp:2.2,dm:30,ty:2,rg:0,xp:170,mi:7,sc:1}});
const dummy=()=>new T.Group();
const MK={
 sabujo(){const g=new T.Group(),b=pv(g,0,0,0),X={body:b,legs:[]};
  bx(b,MT.bone2,0,.95,0,.62,.5,1.5);bx(b,MT.flesh,0,.72,0,.5,.3,1.2);for(let i=-1;i<=1;i++){bx(b,MT.bone,0,.95,i*.45,.74,.1,.12);bx(b,MT.steel,0,1.25,i*.45,.08,.16,.2)}
  const nk=X.nk=pv(b,0,1.05,-.75);bx(nk,MT.bone2,0,.05,-.2,.28,.28,.5);bx(nk,MT.bone,0,.1,-.55,.42,.36,.6);const jw=X.jw=pv(nk,0,-.08,-.5);bx(jw,MT.bone,0,-.04,-.28,.34,.12,.55);bx(jw,MT.steel,0,.05,-.45,.3,.05,.08);
  bx(nk,MT.red,.15,.22,-.7,.07,.07,.04);bx(nk,MT.red,-.15,.22,-.7,.07,.07,.04);
  X.tl=[];let p=pv(b,0,1.0,.75);for(let i=0;i<3;i++){bx(p,MT.bone2,0,0,.28,.12,.12,.55);X.tl.push(p);p=pv(p,0,0,.55)}
  for(const[x,z]of[[-.3,-.55],[.3,-.55],[-.3,.55],[.3,.55]])X.legs.push(leg(b,x,.95,z,.55,.6,.14,MT.steel,MT.bone2));
  return{g,lg:[X.legs[0].p1,X.legs[1].p1],am:[dummy(),dummy()],x:X}},
 aranha(){const g=new T.Group(),b=pv(g,0,0,0),X={body:b,legs:[]};
  bx(b,MT.flesh,0,.95,0,.9,.6,1.1);const ab=bx(b,MT.flesh2,0,1.05,.95,1.2,.95,1.3);bx(b,MT.grn,.3,1.1,1.45,.22,.22,.12);bx(b,MT.grn,-.3,1.1,1.45,.22,.22,.12);bx(b,MT.bone,0,1.38,.2,.5,.12,1.4);
  bx(b,MT.bone2,0,1.0,-.7,.7,.5,.5);for(const[x,y]of[[-.2,.1],[.2,.1],[-.1,-.1],[.1,-.1]])bx(b,MT.red,x,1.1+y,-.97,.08,.08,.04);
  const f0=pv(b,-.28,.85,-.72),f1=pv(b,.28,.85,-.72);bx(f0,MT.steel,0,-.4,-.15,.1,.9,.1,.3);bx(f1,MT.steel,0,-.4,-.15,.1,.9,.1,.3);X.ab=ab;
  for(let i=0;i<6;i++){const side=i%2?1:-1,zz=-.4+(i>>1)*.5,P=pv(b,side*.4,.95,zz),K=pv(P,side*1.05,.55,0);bx(P,MT.steel,side*.52,.27,0,1.15,.13,.13,0,side*.5);bx(K,MT.bone2,side*.12,-.8,0,.11,1.7,.11,0,side*-.14);bx(K,MT.dark,side*.2,-1.62,0,.2,.1,.2);X.legs.push({P,K,side,i,y0:(i>>1)*.3-.3})}
  return{g,lg:[dummy(),dummy()],am:[f0,f1],x:X}},
 verme(){const g=new T.Group(),X={segs:[],legs:[]};
  const h=X.head=pv(g,0,0,0);bx(h,MT.bone,0,.6,-.45,.9,.7,.95);bx(h,MT.bone2,0,.98,-.4,.5,.12,.6);bx(h,MT.red,.22,.72,-.95,.09,.09,.04);bx(h,MT.red,-.22,.72,-.95,.09,.09,.04);bx(h,MT.amb,0,.55,-.95,.3,.05,.04);
  const m0=pv(h,-.3,.45,-.9),m1=pv(h,.3,.45,-.9);bx(m0,MT.steel,.1,0,-.35,.1,.12,.85,0,0,.3);bx(m1,MT.steel,-.1,0,-.35,.1,.12,.85,0,0,-.3);
  for(let i=0;i<9;i++){const s=pv(g,0,0,i*.78),k=1-i*.05;bx(s,i%2?MT.flesh:MT.bone2,0,.55,0,.85*k,.7*k,.8);bx(s,MT.steel,0,.95*k,0,.5*k,.1,.55);if(i%3==1)bx(s,MT.grn,0,.9*k,0,.12,.12,.12);
   const L=pv(s,-.45*k,.4,0),Rr=pv(s,.45*k,.4,0);bx(L,MT.steel,-.25,-.15,0,.5,.07,.07,0,.5);bx(Rr,MT.steel,.25,-.15,0,.5,.07,.07,0,-.5);X.segs.push(s);X.legs.push([L,Rr])}
  return{g,lg:[dummy(),dummy()],am:[m0,m1],x:X}},
 ceifador(){const g=new T.Group(),b=pv(g,0,0,0),X={body:b};
  const tr=X.tr=pv(b,0,1.45,0);bx(tr,MT.bone,0,.15,0,.55,.8,.36);bx(tr,MT.flesh,0,-.25,0,.3,.3,.28);for(let i=0;i<4;i++)bx(tr,MT.bone2,0,-.1+i*.18,-.19,.6,.04,.06);bx(tr,MT.steel,0,.15,.2,.12,.9,.08);
  cy(tr,MT.flesh,.34,.1,0,.05,.05,.8,5);cy(tr,MT.flesh,-.34,.1,0,.05,.05,.8,5);
  const hd=X.hd=pv(tr,0,.66,-.02);bx(hd,MT.bone2,0,.1,-.12,.26,.3,.5);bx(hd,MT.bone,0,.3,-.04,.2,.1,.4);bx(hd,MT.cyn,0,.12,-.38,.2,.05,.04);bx(hd,MT.dark,0,-.05,-.3,.2,.1,.2);
  X.cb=[];for(const x of[-.12,0,.12]){const p=pv(tr,x,.5,.2);bx(p,MT.dark,0,-.5,.08,.04,1,.04);X.cb.push(p)}
  const mkArm=s=>{const a=pv(tr,s*.42,.5,0),f=pv(a,0,-.75,0);bx(a,MT.bone2,0,-.38,0,.14,.75,.14);bx(f,MT.steel,0,-.35,-.05,.12,.7,.12);bx(f,MT.steel,0,-.75,-.25,.05,1.15,.2,.5);X['f'+s]=f;return a};
  const aL=mkArm(-1),aR=mkArm(1);X.legs=[leg(b,-.2,1.05,0,.55,.6,.15,MT.bone2,MT.steel),leg(b,.2,1.05,0,.55,.6,.15,MT.bone2,MT.steel)];
  return{g,lg:[X.legs[0].p1,X.legs[1].p1],am:[aL,aR],x:X}},
 arraia(){const g=new T.Group(),h=pv(g,0,3.4,0),X={hov:h,tn:[]};
  bx(h,MT.bone,0,0,0,1.7,.32,1.7,0,0,.785);bx(h,MT.flesh,0,-.35,.1,1,.5,1.1);bx(h,MT.bone2,0,.22,.2,.7,.2,.9);bx(h,MT.cyn,0,0,-.98,.5,.22,.1);bx(h,MT.steel,0,-.15,-1.2,.2,.2,.9);bx(h,MT.amb,0,-.15,-1.7,.12,.12,.08);
  const wl=pv(h,-.9,0,0),wr=pv(h,.9,0,0);bx(wl,MT.bone2,-.8,0,.1,1.7,.1,1.5);bx(wr,MT.bone2,.8,0,.1,1.7,.1,1.5);bx(wl,MT.flesh2,-1.6,0,.3,.3,.08,.9);bx(wr,MT.flesh2,1.6,0,.3,.3,.08,.9);
  for(let i=0;i<5;i++){const t=[],a=(i/5)*TAU;let p=pv(h,Math.cos(a)*.45,-.5,Math.sin(a)*.5+.2);for(let k=0;k<4;k++){bx(p,k%2?MT.flesh:MT.flesh2,0,-.3,0,.14-k*.02,.62,.14-k*.02);t.push(p);p=pv(p,0,-.6,0)}X.tn.push(t)}
  return{g,lg:[dummy(),dummy()],am:[wl,wr],x:X}},
 colosso(){const g=new T.Group(),b=pv(g,0,0,0),X={body:b};
  const tr=X.tr=pv(b,0,2.5,0);bx(tr,MT.bone2,0,.3,0,1.5,1.6,.95);bx(tr,MT.steel,0,1.05,0,1.9,.4,1.1);bx(tr,MT.flesh,0,-.55,0,.9,.5,.7);bx(tr,MT.red,0,.35,-.5,.5,.5,.1);for(let i=0;i<4;i++)bx(tr,MT.bone,0,-.25+i*.35,-.52,1.55,.07,.08);
  cy(tr,MT.steel,-.5,.5,.6,.15,.15,1.8,6);cy(tr,MT.steel,.5,.5,.6,.15,.15,1.8,6);X.cb=[];for(const x of[-.5,0,.5]){const p=pv(tr,x,.8,.55);bx(p,MT.dark,0,-.9,0,.07,1.8,.07);X.cb.push(p)}
  const hd=X.hd=pv(tr,0,1.45,-.1);bx(hd,MT.bone,0,0,0,.6,.5,.6);for(const x of[-.18,0,.18])bx(hd,MT.red,x,.04,-.32,.1,.1,.04);bx(hd,MT.dark,0,-.2,-.28,.4,.1,.1);
  const mkArm=s=>{const a=pv(tr,s*1.1,.9,0),f=pv(a,0,-1.5,0);bx(a,MT.bone2,0,-.7,0,.45,1.5,.45);bx(a,MT.steel,0,.05,0,.75,.55,.75);bx(f,MT.flesh2,0,-.7,0,.55,1.2,.55);bx(f,MT.bone,0,-1.4,0,.8,.7,.8);X['f'+s]=f;return a};
  const aL=mkArm(-1),aR=mkArm(1);X.legs=[leg(b,-.5,2.4,0,1.2,1.2,.55,MT.bone2,MT.steel),leg(b,.5,2.4,0,1.2,1.2,.55,MT.bone2,MT.steel)];
  g.scale.setScalar(1.45);return{g,lg:[X.legs[0].p1,X.legs[1].p1],am:[aL,aR],x:X}}};

/* ---------- animações ---------- */
const lp=(a,b,k)=>a+(b-a)*k;
const wrap=(fn,jc)=>(e,dt,t,mvE,d)=>{if(!e.ag&&d>55)return;const R=e.R,X=R.x,c=e.cs||(e.cs={mA:0,rn:0,air:0,jw:0});
 c.mA+=((mvE?1:0)-c.mA)*Math.min(1,dt*8);c.rn+=((mvE&&d>12?1:0)-c.rn)*Math.min(1,dt*6);c.wu=e.wu?1:0;c.sa=e.sa>0?e.sa/.3:0;c.jw+=((c.wu?1:c.sa?.6:0)-c.jw)*Math.min(1,dt*14);
 if(jc){if(e.jt>0){e.jt-=dt;const u=1-Math.max(0,e.jt)/jc.dur;c.air=Math.sin(Math.PI*u);const dx=P.x-e.x,dz=P.z-e.z,dd=Math.hypot(dx,dz)||1;if(dd>1.8&&!e.rem)mv(e,dx/dd*jc.v*dt,dz/dd*jc.v*dt,e.w/2);if(e.jt<=0){c.air=0;e.jcd=t+jc.cd*(.7+Math.random()*.8)}}
  else{c.air*=.8;if(e.jcd==null)e.jcd=t+1+Math.random()*3;if(e.ag&&d>jc.min&&d<jc.max&&t>e.jcd&&!e.wu&&!(e.sa>0))e.jt=jc.dur}}
 fn(e,X,dt,t,c,d);if(jc)e.m.position.y+=c.air*jc.h};
const ANIM={
 sabujo:wrap((e,X,dt,t,c)=>{const ph=e.ph,A=c.mA,rn=c.rn,a=c.air;
  X.legs.forEach((L,i)=>{const fr=i<2,p=ph+(fr?0:Math.PI*.8)+(i%2?.3:0);L.p1.rotation.x=lp(Math.sin(p)*(.5+.4*rn)*A,fr?-1.1:.9,a);L.p2.rotation.x=lp(Math.max(0,-Math.cos(p))*1*A+.2,fr?.2:-.3,a)});
  X.body.position.y=Math.abs(Math.sin(ph))*.12*A*(1+rn);X.body.rotation.x=lp(Math.sin(ph*2)*.04*A,-.3,a)+c.wu*.15;
  X.nk.rotation.x=lp(Math.sin(t*1.3)*.05,0,A)-c.wu*.5+c.sa*.6;X.jw.rotation.x=.05+c.jw*.9+Math.sin(t*1.7+e.fy)*.03;
  X.tl.forEach((p,i)=>{p.rotation.y=Math.sin(t*(3+rn*3)-i*.8)*.35;p.rotation.x=-.2});}, {min:6,max:18,dur:.7,v:15,h:3.2,cd:3.2}),
 aranha:wrap((e,X,dt,t,c)=>{const ph=e.ph,A=c.mA,a=c.air;
  X.legs.forEach(L=>{const tri=(L.i+(L.side>0?1:0))%2?0:Math.PI,s=Math.sin(ph+tri);L.P.rotation.y=L.side*(L.y0*.8)+lp(s*.45*A,L.side*.7*(L.y0>0?-1:1),a);L.K.rotation.z=L.side*lp(Math.max(0,Math.cos(ph+tri))*.8*A+Math.sin(t*1.5+L.i)*.04,-.7,a)});
  X.body.position.y=lp(Math.sin(ph*2)*.04*A+Math.sin(t*1.6)*.025,.1,a);X.body.rotation.x=-.15*a+c.wu*.35;X.ab.rotation.x=Math.sin(t*2.2)*.06+c.wu*.2;
  const f=e.am;f[0].rotation.x=f[1].rotation.x=lp(-.3+Math.sin(t*3)*.06,-1.1,c.jw);f[0].rotation.z=.35-c.jw*.5;f[1].rotation.z=-.35+c.jw*.5;}, {min:7,max:20,dur:.8,v:14,h:3.6,cd:3.6}),
 verme:wrap((e,X,dt,t,c)=>{const ph=e.ph,A=.35+c.mA*.65,w=ph*1.2;
  X.segs.forEach((s,i)=>{s.position.x=Math.sin(w-i*.7)*.4*A*(.5+i*.08);s.rotation.y=Math.cos(w-i*.7)*.28*A;s.position.y=Math.max(0,Math.sin(w*2-i))*.05*c.mA;const L=X.legs[i];L[0].rotation.x=Math.sin(ph*2+i)*.6*c.mA;L[1].rotation.x=-Math.sin(ph*2+i)*.6*c.mA});
  X.head.rotation.x=-c.wu*.45+c.sa*.4;X.head.rotation.y=Math.sin(w+.4)*.12*A;e.am[0].rotation.y=-.1-c.jw*.8-Math.sin(t*4)*.05;e.am[1].rotation.y=.1+c.jw*.8+Math.sin(t*4)*.05;e.am[0].rotation.x=e.am[1].rotation.x=0;}),
 ceifador:wrap((e,X,dt,t,c)=>{const ph=e.ph,A=c.mA,rn=c.rn,a=c.air,sw=Math.sin(ph);
  X.legs.forEach((L,i)=>{const s=i?1:-1;L.p1.rotation.x=lp(sw*s*(.6+.5*rn)*A,s*-.9,a);L.p2.rotation.x=lp(Math.max(0,-Math.cos(ph+(i?0:Math.PI)))*1.1*A+.25*rn,.8,a)});
  X.body.position.y=Math.abs(sw)*.1*A+Math.sin(t*1.6)*.015-.05*a;X.body.rotation.x=.12+rn*.2*A-.2*a;X.tr.rotation.y=sw*.12*A;X.hd.rotation.x=-.12-rn*.1+c.wu*-.25;X.hd.rotation.y=-sw*.1*A;
  const up=c.wu?-2.4:0;e.am[0].rotation.x=lp(-sw*.9*A*(1+rn)+Math.sin(t*1.2)*.04,up||(c.sa?1.7*c.sa:0),c.wu||c.sa?1:0)-a*.8;e.am[1].rotation.x=lp(sw*.9*A*(1+rn)+Math.sin(t*1.2+1)*.04,up||(c.sa?1.7*c.sa:0),c.wu||c.sa?1:0)-a*.8;X.f1.rotation.x=X.f1.rotation.x=-.5-c.wu*.4;X['f-1'].rotation.x=-.5-c.wu*.4;
  X.cb.forEach((p,i)=>{p.rotation.x=.2+Math.sin(t*2+i)*.1+rn*.5*A})}, {min:6,max:16,dur:.65,v:14,h:3,cd:4}),
 arraia:wrap((e,X,dt,t,c)=>{const A=c.mA;X.hov.position.y=3.3+Math.sin(t*1.6+e.fy)*.28+(c.wu?.3:0);X.hov.rotation.x=-.1*A-c.wu*.25;X.hov.rotation.z=Math.sin(t*.9+e.fy)*.06;
  const fl=Math.sin(t*(4+A*3))*(.35+.25*A);e.am[0].rotation.z=.15+fl;e.am[1].rotation.z=-.15-fl;e.am[0].rotation.x=e.am[1].rotation.x=0;
  X.tn.forEach((ch,i)=>ch.forEach((p,k)=>{p.rotation.x=Math.sin(t*2.4-k*.9+i)*.35;p.rotation.z=Math.cos(t*1.9-k*.8+i*1.7)*.3}));}),
 colosso:wrap((e,X,dt,t,c)=>{const ph=e.ph,A=c.mA,sw=Math.sin(ph);
  X.legs.forEach((L,i)=>{const s=i?1:-1;L.p1.rotation.x=sw*s*.55*A;L.p2.rotation.x=Math.max(0,-Math.cos(ph+(i?0:Math.PI)))*.8*A});
  X.body.position.y=Math.abs(sw)*.12*A+Math.sin(t*1.1)*.02;X.tr.rotation.y=sw*.1*A;X.tr.rotation.x=.08*A+c.wu*-.3+c.sa*.5;X.hd.rotation.x=-c.wu*.2;
  const up=c.wu?-2.7:c.sa?1.2*c.sa:null;for(let i=0;i<2;i++){const s=i?1:-1,v=up!=null?up:-sw*s*.5*A+Math.sin(t*1.1+i)*.03;e.am[i].rotation.x=v;X['f'+s].rotation.x=up!=null?-.4:-.3}
  X.cb.forEach((p,i)=>{p.rotation.x=Math.sin(t*1.5+i)*.1})})};
C.spawnMon=(c,kind,x,z)=>{const K=KINDS[kind],Rm=MK[kind](),act=(C.S&&C.S.act)||1,hp=K.hp*(1+(act-1)*.25);Rm.g.position.set(x+c.ox,0,z+c.oz);c.g.add(Rm.g);
 const e={id:c.cx+','+c.cz+':m'+c.en.length+kind,m:Rm.g,lg:Rm.lg,am:Rm.am,x:c.ox+x,y:0,z:c.oz+z,w:K.w,h:K.h,hp,sp:K.sp,bs:0,ty:K.ty,mi:K.mi,rg:K.rg,dm:K.dm*(1+(act-1)*.12),nx:0,cd:0,ag:0,kind,pol:0,guard:null,hx:c.ox+x,hz:c.oz+z,fy:Math.random()*TAU,xp:K.xp,wp:0,R:Rm,anim:ANIM[kind],mon:1};
 c.en.push(e);return e};
C.WL={bx,cy,pv,leg,MT,MK,ANIM,wrap,lp,KINDS};
})();
