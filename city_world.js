/* MEGASTRUCTURE · ATERRO — gerador infinito da cidade (parte 1: base, materiais, planta) */
const CITY={seed:20260101,S:null,cin:0};
(()=>{
const C=CITY;C.mob=()=>typeof touch!='undefined'&&touch;const TAU=Math.PI*2,lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ri=(r,a,b)=>a+(r()*(b-a+1)|0),pick=(r,a)=>a[r()*a.length|0];
const CS=44,STR=5; // tamanho do bloco e largura de rua (de cada lado)
C.CS=CS;
const H=(a,b,c=0)=>{let h=(Math.imul(a|0,374761393)+Math.imul(b|0,668265263)+Math.imul(c|0,1442695041)+Math.imul(C.seed|0,1274126177))|0;h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0};
const RN=(a,b,c)=>rng(H(a,b,c));C.H=H;C.RN=RN;
const vn=(x,z,sc,k)=>{const fx=x/sc,fz=z/sc,ix=Math.floor(fx),iz=Math.floor(fz),tx=fx-ix,tz=fz-iz,s=t=>t*t*(3-2*t),g=(i,j)=>(H(i,j,k+50)&1023)/1023;return lerp(lerp(g(ix,iz),g(ix+1,iz),s(tx)),lerp(g(ix,iz+1),g(ix+1,iz+1),s(tx)),s(tz))};
const NEON=[0x35e8ff,0xff3ea5,0xffb22e,0xff3a2f,0x5dff9a,0x9a6bff];C.NEON=NEON;
/* ---------- pontos de referência (nomeados, fixos perto do ponto de partida) ---------- */
const LM=[
 {id:'rodov',n:'Rodoviária Km 0',cx:0,cz:0,k:'station',d:'plaza',sg:'RODOVIÁRIA'},
 {id:'hotel',n:'Hotel Poeira',cx:1,cz:0,k:'hotel',d:'hotel',sg:'HOTEL POEIRA'},
 {id:'mercado',n:'Mercado Podre',cx:-1,cz:0,k:'market',d:'market',sg:'MERCADO'},
 {id:'bar',n:'Bar Cabo Solto',cx:0,cz:1,k:'bar',d:'slum',sg:'CABO SOLTO'},
 {id:'clinica',n:'Clínica Ferrugem',cx:-1,cz:1,k:'clinic',d:'resid',sg:'CLÍNICA'},
 {id:'praca',n:'Praça dos Cegos',cx:-2,cz:-1,k:'plaza',d:'plaza',sg:'PRAÇA'},
 {id:'forja',n:'Forja Fria',cx:-2,cz:2,k:'factory',d:'industrial',sg:'FORJA FRIA'},
 {id:'se',n:'Sé dos Cabos',cx:1,cz:-2,k:'temple',d:'temple',sg:'SÉ DOS CABOS'},
 {id:'ferro',n:'Ferro-Velho do Zeca',cx:3,cz:1,k:'junk',d:'industrial',sg:'FERRO-VELHO'},
 {id:'delegacia',n:'Delegacia 7',cx:2,cz:-1,k:'precinct',d:'tower',sg:'GUARDIÃO'},
 {id:'deposito',n:'Depósito 9',cx:3,cz:-2,k:'warehouse',d:'industrial',sg:'DEPÓSITO 9'},
 {id:'antena',n:'Torre Antena',cx:-3,cz:0,k:'radio',d:'ruins',sg:'ANTENA'},
 {id:'ninho',n:'Hotel Ninho',cx:-3,cz:2,k:'hotel',d:'hotel',sg:'HOTEL NINHO'},
 {id:'biblio',n:'Biblioteca Soterrada',cx:-4,cz:-3,k:'library',d:'ruins',sg:'BIBLIOTECA'},
 {id:'cidadela',n:'Cidadela Cinza',cx:5,cz:-4,k:'citadel',d:'tower',sg:'CIDADELA'},
 {id:'elevador',n:'Elevador Colossal',cx:8,cz:-7,k:'lift',d:'plaza',sg:'ELEVADOR'}];
const LM_AT={};for(const l of LM){LM_AT[l.cx+','+l.cz]=l;l.x=l.cx*CS+CS/2;l.z=l.cz*CS+CS/2}
C.LM=LM;C.lm=id=>LM.find(l=>l.id==id);
function district(cx,cz){const L=LM_AT[cx+','+cz];if(L)return L.d;const a=vn(cx,cz,5,1),b=vn(cx,cz,3.2,2),c=vn(cx,cz,6.5,3);
 if(b>.8)return'ruins';if(c>.72&&a<.55)return'industrial';if(a>.72)return'tower';if(a<.3)return'slum';if(b<.2)return'market';if(c<.18)return'temple';if(b>.6&&c>.4)return'hotel';if(c>.45&&a>.35&&a<.5&&b>.3&&b<.45)return'plaza';return'resid'}
const DN={slum:'Favela de Cabos',market:'Feira',industrial:'Distrito de Ferro',tower:'Torres Gêmeas',hotel:'Quadra Dormida',temple:'Bairro Sagrado',plaza:'Praça',ruins:'Ruínas',resid:'Conjunto'};
const PRE=['Vale','Beco','Cais','Pátio','Fosso','Ladeira','Poço','Viaduto','Largo','Costela'],SUF=['dos Fios','da Ferrugem','do Silêncio','das Goteiras','dos Cegos','do Óleo','de Aço','das Sombras','do Cabo Podre','da Última Luz','dos Ratos','do Vapor','Sete','Cinza'];
function areaName(cx,cz){const L=LM_AT[cx+','+cz];if(L)return L.n;const r=RN(cx>>1,cz>>1,77);return pick(r,PRE)+' '+pick(r,SUF)}
C.areaName=areaName;C.district=district;C.DN=DN;
/* ---------- materiais e texturas ---------- */
let M=null;const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const R0=rng(4242);
function tex(c,rep){const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;if(T.sRGBEncoding)t.encoding=T.sRGBEncoding;t.magFilter=T.LinearFilter;return t}
function mkFacade(v){const W=256,c=cvs(W,W),x=c.getContext('2d'),e=cvs(W,W),y=e.getContext('2d'),r=rng(900+v*13);
 x.fillStyle=['#7a7873','#6c7076','#7a716a','#63696a'][v];x.fillRect(0,0,W,W);for(let i=0;i<1800;i++){const k=r()*50|0;x.fillStyle='rgba('+k+','+k+','+k+','+(r()*.1)+')';x.fillRect(r()*W,r()*W,r()*5+1,r()*6+1)}
 x.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<4;i++){x.fillRect(0,i*64,W,2);x.fillRect(i*64,0,2,W)}
 for(let i=0;i<14;i++){x.fillStyle='rgba(60,30,12,'+(.08+r()*.1)+')';x.fillRect(r()*W,0,2+r()*5,60+r()*190)}
 y.fillStyle='#000';y.fillRect(0,0,W,W);const lit=[.18,.3,.08,.46][v],cols=['#ffcf80','#ffd890','#9ae8ff','#ff8fc0','#b8ffb0','#ffe2a0'];
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){const px=j*64+14,py=i*64+9,w=36,h=42;
  x.fillStyle='#0b1015';x.fillRect(px-3,py-3,w+6,h+6);const g=x.createLinearGradient(0,py,0,py+h);g.addColorStop(0,'#1c2a34');g.addColorStop(1,'#0a0f14');x.fillStyle=g;x.fillRect(px,py,w,h);x.fillStyle='rgba(0,0,0,.6)';x.fillRect(px+w/2-1,py,2,h);x.fillRect(px,py+h*.45,w,2);
  if(r()<lit){const cc=cols[r()<.7?(r()*2|0):r()*cols.length|0];y.fillStyle=cc;y.globalAlpha=.55+r()*.45;y.fillRect(px,py,w,h);y.globalAlpha=.8;y.fillStyle='#000';y.fillRect(px+w/2-1,py,2,h);y.fillRect(px,py+h*.45,w,2);y.globalAlpha=1}
  else if(r()<.12){x.fillStyle='rgba(120,100,70,.35)';x.fillRect(px,py,w,h)}}
 return[tex(c),tex(e)]}
function mkGrain(base,n,k){const c=cvs(64,64),x=c.getContext('2d'),r=rng(k);x.fillStyle=base;x.fillRect(0,0,64,64);for(let i=0;i<n;i++){const b=r()*70|0;x.fillStyle='rgba('+b+','+b+','+b+','+(r()*.12)+')';x.fillRect(r()*64,r()*64,r()*3+1,r()*3+1)}return tex(c)}
function mkAsphalt(){const c=cvs(128,128),x=c.getContext('2d'),r=rng(77);x.fillStyle='#4d4d50';x.fillRect(0,0,128,128);for(let i=0;i<900;i++){const b=r()*60|0;x.fillStyle='rgba('+b+','+b+','+(b+6)+','+(r()*.14)+')';x.fillRect(r()*128,r()*128,r()*3+1,r()*3+1)}
 x.strokeStyle='rgba(0,0,0,.4)';for(let i=0;i<5;i++){x.beginPath();let px=r()*128,py=r()*128;x.moveTo(px,py);for(let k=0;k<5;k++){px+=r()*24-12;py+=r()*24-12;x.lineTo(px,py)}x.stroke()}return tex(c)}
function mkHalo(){const c=cvs(64,64),x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return tex(c)}
const SIGNS=['HOTEL','BAR','24H','RAMEN','FARMÁCIA','CLÍNICA','ARMAS','OFICINA','O FIM CHEGA','SEGURANÇA','PROIBIDO','CÂMBIO','PENSÃO','TATTOO','NEON','GUARDIÃO','DROX','MERCADO','PEIXE','PEÇAS','CABOS','SORTE','CHÁ','BANHO','SOPA','TRANSPORTE','FERRO','REZA','VAGAS','JOGO','LUZ','BEBIDAS','USADOS','CRÉDITO','NINHO','ÓLEO','CONSERTA','FICHAS','DORMIR','PERDIDOS','SÓ 5 DROX','VENDE-SE','VIGIADO','SILÊNCIO','FILA','ABERTO','FECHADO','SAÍDA','NÃO HÁ CURVA','TERRA PLANA','ACORDE','AMÉM','FUMO','ANTENA','LIXO','OBEDEÇA','SALVE'];
C.SIGNS=SIGNS;
function mkSigns(){const c=cvs(1024,512),x=c.getContext('2d');x.textBaseline='middle';x.textAlign='center';SIGNS.forEach((s,i)=>{const cx=(i%8)*128,cy=(i/8|0)*64,col='#'+NEON[(i*7+3)%6].toString(16).padStart(6,'0');x.shadowColor=col;x.shadowBlur=10;x.strokeStyle=col;x.lineWidth=3;x.strokeRect(cx+6,cy+6,116,52);x.fillStyle='#fff';let fs=26;x.font='bold '+fs+'px monospace';while(x.measureText(s).width>104&&fs>11){fs--;x.font='bold '+fs+'px monospace'}x.fillText(s,cx+64,cy+33);x.shadowBlur=0;x.globalAlpha=.9;x.fillStyle=col;x.globalAlpha=.25;x.fillRect(cx+8,cy+8,112,48);x.globalAlpha=1;x.fillStyle='#fff';x.shadowColor=col;x.shadowBlur=8;x.fillText(s,cx+64,cy+33);x.shadowBlur=0});return tex(c)}
C.signTex=(txt,col)=>{const c=cvs(256,64),x=c.getContext('2d');x.textAlign='center';x.textBaseline='middle';x.shadowColor=col;x.shadowBlur=12;x.strokeStyle=col;x.lineWidth=4;x.strokeRect(4,4,248,56);let fs=32;x.font='bold '+fs+'px monospace';while(x.measureText(txt).width>228&&fs>10){fs--;x.font='bold '+fs+'px monospace'}x.fillStyle='#fff';x.fillText(txt,128,34);x.fillStyle=col;x.globalAlpha=.2;x.fillRect(6,6,244,52);return tex(c)};
C.mats=()=>{if(M)return M;M={fac:[],plain:null,int:null,glow:null,halo:null,sign:null,ground:null,wood:null};
 for(let v=0;v<4;v++){const[a,b]=mkFacade(v);M.fac.push(new T.MeshStandardMaterial({map:a,emissiveMap:b,emissive:0xffffff,emissiveIntensity:1.35,vertexColors:true,roughness:.88,metalness:.12}))}
 M.plain=new T.MeshStandardMaterial({map:mkGrain('#8a8a88',420,5),vertexColors:true,roughness:.85,metalness:.35});
 M.metal=new T.MeshStandardMaterial({map:mkGrain('#777',600,9),vertexColors:true,roughness:.45,metalness:.75});
 M.int=new T.MeshStandardMaterial({map:mkGrain('#9a948a',300,13),vertexColors:true,roughness:.9,metalness:.05});
 M.glow=new T.MeshBasicMaterial({vertexColors:true});
 M.halo=new T.MeshBasicMaterial({map:mkHalo(),vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
 M.sign=new T.MeshBasicMaterial({map:mkSigns(),transparent:true,alphaTest:.08,side:T.DoubleSide});
 M.ground=new T.MeshStandardMaterial({map:mkAsphalt(),vertexColors:true,roughness:.42,metalness:.25});
 return M};
/* ---------- agrupador de geometria (uma malha por material) ---------- */
class Bat{
 constructor(){this.m=new Map()}
 g(mt){let o=this.m.get(mt);if(!o){o={p:[],n:[],u:[],c:[],i:[]};this.m.set(mt,o)}return o}
 vert(o,x,y,z,nx,ny,nz,u,v,r,g,b){o.p.push(x,y,z);o.n.push(nx,ny,nz);o.u.push(u,v);o.c.push(r,g,b)}
 quad(mt,a,b,c,d,col,uv,sh){const o=this.g(mt),k=o.p.length/3;let ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
  const r=(col>>16&255)/255,g=(col>>8&255)/255,bb=(col&255)/255,q=uv||[0,0,1,0,1,1,0,1],s=sh||[1,1,1,1];[a,b,c,d].forEach((p,i)=>this.vert(o,p[0],p[1],p[2],nx,ny,nz,q[i*2],q[i*2+1],r*s[i],g*s[i],bb*s[i]));o.i.push(k,k+1,k+2,k,k+2,k+3)}
 box(mt,x,y,z,w,h,d,col,o2){o2=o2||{};const ao=o2.ao==null?Math.min(1,.55+h*.012):o2.ao,ts=o2.ts||12,ry=o2.ry||0,top=o2.top!==false,bot=!!o2.bot,jit=1+(((x*7.3+z*3.1+y)*1000|0)%17-8)/110;
  const o=this.g(mt),r=(col>>16&255)/255*jit,g=(col>>8&255)/255*jit,b=(col&255)/255*jit,hw=w/2,hd=d/2,cs=Math.cos(ry),sn=Math.sin(ry),uo=o2.uo||0;
  const T_=(lx,lz)=>[x+lx*cs+lz*sn,z-lx*sn+lz*cs];
  const F=[[1,0,0,[[hw,0,hd],[hw,0,-hd],[hw,h,-hd],[hw,h,hd]],'z'],[-1,0,0,[[-hw,0,-hd],[-hw,0,hd],[-hw,h,hd],[-hw,h,-hd]],'z'],[0,0,1,[[-hw,0,hd],[hw,0,hd],[hw,h,hd],[-hw,h,hd]],'x'],[0,0,-1,[[hw,0,-hd],[-hw,0,-hd],[-hw,h,-hd],[hw,h,-hd]],'x']];
  if(top)F.push([0,1,0,[[-hw,h,hd],[hw,h,hd],[hw,h,-hd],[-hw,h,-hd]],'t']);if(bot)F.push([0,-1,0,[[-hw,0,-hd],[hw,0,-hd],[hw,0,hd],[-hw,0,hd]],'t']);
  for(const[nx,ny,nz,vs,ax]of F){const k=o.p.length/3,N=[nx*cs+nz*sn,ny,-nx*sn+nz*cs];for(const[lx,ly,lz]of vs){const[wx,wz]=T_(lx,lz),yy=y+ly,sh=ny>0?1.12:ny<0?.5:(ly>0?1:ao);let u=ax=='z'?wz:wx,v=ax=='t'?(ax=='t'?wz:0):yy;if(ax=='t'){u=wx}this.vert(o,wx,yy,wz,N[0],N[1],N[2],(u+uo)/ts,v/ts,r*sh,g*sh,b*sh)}o.i.push(k,k+1,k+2,k,k+2,k+3)}}
 cyl(mt,x,y,z,rad,h,seg,col,o2){o2=o2||{};const o=this.g(mt),r=(col>>16&255)/255,g=(col>>8&255)/255,b=(col&255)/255,ao=o2.ao==null?Math.min(1,.55+h*.01):o2.ao,rt=o2.rt==null?rad:o2.rt,ts=o2.ts||12;
  for(let i=0;i<seg;i++){const a0=i/seg*TAU,a1=(i+1)/seg*TAU,k=o.p.length/3;for(const[a,y0,rr,sh]of[[a0,0,rad,ao],[a1,0,rad,ao],[a1,h,rt,1],[a0,h,rt,1]]){const cx=Math.cos(a),sz=Math.sin(a);this.vert(o,x+cx*rr,y+y0,z+sz*rr,cx,0,sz,(a/TAU)*rad*TAU/ts,(y+y0)/ts,r*sh,g*sh,b*sh)}o.i.push(k,k+1,k+2,k,k+2,k+3)}
  if(o2.cap!==false){const k=o.p.length/3;this.vert(o,x,y+h,z,0,1,0,.5,.5,r*1.1,g*1.1,b*1.1);for(let i=0;i<=seg;i++){const a=i/seg*TAU;this.vert(o,x+Math.cos(a)*rt,y+h,z+Math.sin(a)*rt,0,1,0,.5+Math.cos(a)*.5,.5+Math.sin(a)*.5,r*1.1,g*1.1,b*1.1)}for(let i=0;i<seg;i++)o.i.push(k,k+2+i,k+1+i)}}
 halo(x,y,z,sz,col,flat,a){const m=C.mats().halo,s=sz/2;a=a==null?.9:a;const cc=((col>>16&255)*a<<16)|((col>>8&255)*a<<8)|((col&255)*a);
  if(flat)this.quad(m,[x-s,y,z+s],[x+s,y,z+s],[x+s,y,z-s],[x-s,y,z-s],cc);
  else{this.quad(m,[x-s,y-s,z],[x+s,y-s,z],[x+s,y+s,z],[x-s,y+s,z],cc);this.quad(m,[x,y-s,z-s],[x,y-s,z+s],[x,y+s,z+s],[x,y+s,z-s],cc)}}
 sign(i,x,y,z,w,ry,flip){const m=C.mats().sign,u0=(i%8)/8,v1=1-(i/8|0)/8,u1=u0+1/8,v0=v1-1/8,hw=w/2,hh=w/4,cs=Math.cos(ry),sn=Math.sin(ry),P=(lx,ly)=>[x+lx*cs,y+ly,z-lx*sn];this.quad(m,P(-hw,-hh),P(hw,-hh),P(hw,hh),P(-hw,hh),0xffffff,[u0,v0,u1,v0,u1,v1,u0,v1])}
 mesh(grp,dx,dz){for(const[mt,o]of this.m){if(!o.i.length)continue;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(o.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(o.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(o.u,2));g.setAttribute('color',new T.Float32BufferAttribute(o.c,3));g.setIndex(o.p.length/3>65000?new T.Uint32BufferAttribute(o.i,1):new T.Uint16BufferAttribute(o.i,1));g.translate(dx||0,0,dz||0);g.computeBoundingSphere();const me=new T.Mesh(g,mt);me.userData.own=1;me.matrixAutoUpdate=false;me.updateMatrix();grp.add(me)}}}
C.Bat=Bat;
/* ---------- cores ---------- */
const WALLC=[0xb4aea4,0x9ea4ac,0xaa9c8e,0x8e9892,0xb9a48a,0x8a929e,0xa88f86],RUST=[0xa87250,0x8f5a3c,0x7a6a58],DARK=[0x4a4c52,0x3c3f46,0x55504b];
C.pickCol=(r,a)=>a[r()*a.length|0];
const PAL_D={slum:{v:2,c:[0xa08a78,0x8a7a6a,0xa87a5a,0x7f8a86]},market:{v:3,c:WALLC},industrial:{v:0,c:[0x8a8f94,0x7a7f84,0x9a8a7a]},tower:{v:1,c:[0x8a929e,0x7f8a96,0x9ea4ac]},hotel:{v:3,c:WALLC},temple:{v:1,c:[0x7a7a8a,0x8a8494,0x6c7080]},plaza:{v:0,c:WALLC},ruins:{v:2,c:[0x8a7e70,0x7a7266,0x6e6a64]},resid:{v:0,c:WALLC}};
C.PAL_D=PAL_D;
/* ---------- planta do bloco (barata, determinística; serve para o mapa também) ---------- */
const PL=new Map();
function plan(cx,cz){const key=cx+','+cz,hit=PL.get(key);if(hit)return hit;const r=RN(cx,cz,7),LMk=LM_AT[key],D=district(cx,cz),P={cx,cz,d:D,lm:LMk||null,lots:[],r:H(cx,cz,3)},A=STR,B=CS-STR,iw=B-A;
 const lot=(x,z,w,d,h,o)=>{const L=Object.assign({x,z,w,d,h,k:'bld',ent:0,v:PAL_D[D].v,col:pick(r,PAL_D[D].c)},o||{});P.lots.push(L);return L};
 const door=L=>{const e=[[L.x-L.w/2-A,'w'],[CS-(L.x+L.w/2)-A,'e'],[L.z-L.d/2-A,'n'],[CS-(L.z+L.d/2)-A,'s']].sort((a,b)=>a[0]-b[0])[0][1];L.face=e;return L};
 const K=LMk?LMk.k:null;
 if(K=='station'){lot(33,9,12,8,10,{k:'bld',v:3,col:0x8a929e});lot(10,34,12,8,18,{v:1,col:0x8a8a94});lot(33,35,12,10,26,{v:1});P.station=1}
 else if(K=='hotel'){const L=lot(22,19,24,18,26,{ent:1,kind:'hotel',name:LMk.n,col:0xb08a70,v:3,sg:LMk.sg});door(L);lot(9,34,9,8,12,{v:3});lot(35,34,9,8,14,{v:2});lot(36,9,8,8,10,{v:3})}
 else if(K=='bar'){const L=lot(22,18,18,14,9,{ent:1,kind:'bar',name:LMk.n,col:0x8a6a5a,v:3,sg:LMk.sg});door(L);lot(9,34,10,8,16,{v:2});lot(34,33,10,10,20,{v:2});lot(35,10,8,8,12,{v:2})}
 else if(K=='clinic'){const L=lot(22,20,20,16,16,{ent:1,kind:'clinic',name:LMk.n,col:0xaeb4b2,v:0,sg:LMk.sg});door(L);lot(8,33,9,9,22,{v:0});lot(35,33,9,9,18,{v:1})}
 else if(K=='market'){lot(10,9,10,7,7,{ent:1,kind:'shop',name:'Armas do Bram',sg:'ARMAS',v:3,col:0x8a6a5a,npcs:['bram']});lot(32,9,10,7,7,{ent:1,kind:'shop',name:'Ferragens Ravi',sg:'PEÇAS',v:3,col:0x6a7a7a,npcs:['ravi']});lot(22,36,16,6,8,{v:2});P.stalls=1}
 else if(K=='factory'){const L=lot(22,17,30,16,13,{ent:1,kind:'factory',name:LMk.n,col:0x6e7378,v:0,sg:LMk.sg});door(L);lot(9,35,8,8,9,{v:0});lot(36,34,6,6,6,{k:'tank',v:0})}
 else if(K=='temple'){const L=lot(22,20,22,24,22,{ent:1,kind:'temple',name:LMk.n,col:0x6e6a7a,v:1,sg:LMk.sg,spire:1});door(L);P.cult=1}
 else if(K=='junk'){const L=lot(14,15,14,12,8,{ent:1,kind:'junk',name:LMk.n,col:0x8a5a3a,v:2,sg:LMk.sg});door(L);P.junk=1;lot(36,34,9,9,9,{v:2})}
 else if(K=='precinct'){const L=lot(22,19,24,20,36,{ent:1,kind:'precinct',name:LMk.n,col:0x5a5e66,v:1,sg:LMk.sg});door(L);lot(8,35,8,8,16,{v:1});lot(36,35,8,8,16,{v:1})}
 else if(K=='warehouse'){const L=lot(22,20,28,20,12,{ent:1,kind:'warehouse',name:LMk.n,col:0x7a6a5a,v:0,sg:LMk.sg});door(L);lot(8,36,8,6,7,{v:0})}
 else if(K=='radio'){lot(22,22,10,10,10,{ent:0,v:2,col:0x6a6a6a});P.antenna=1;lot(9,34,9,8,10,{v:2});lot(35,10,8,8,8,{v:2})}
 else if(K=='library'){const L=lot(22,20,24,18,14,{ent:1,kind:'library',name:LMk.n,col:0x7a7266,v:2,sg:LMk.sg,ruin:1});door(L);P.rubble=1}
 else if(K=='citadel'){const L=lot(22,22,30,28,64,{ent:1,kind:'citadel',name:LMk.n,col:0x4a4e56,v:1,sg:LMk.sg,spire:2});door(L)}
 else if(K=='lift'){lot(22,22,16,16,200,{k:'liftshaft',v:0,col:0x555a60});P.lift=1}
 else if(K=='plaza'){P.plaza=1;lot(35,9,9,8,16,{v:0});lot(8,35,9,8,22,{v:1})}
 else switch(D){
  case'tower':{const n=2;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const w=12+r()*5,d=12+r()*5,h=r()<.12?95+r()*45:26+r()*58;lot(A+iw*(i+.5)/n+(r()-.5)*2,A+iw*(j+.5)/n+(r()-.5)*2,w,d,h,{tier:1,fins:r()<.5,neon:r()<.5,roof:r()<.7,ent:r()<.2?1:0,kind:'shop'})}break}
  case'resid':{const n=2;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const w=13+r()*3,d=12+r()*4,h=12+r()*28;const L=lot(A+iw*(i+.5)/n+(r()-.5)*2,A+iw*(j+.5)/n+(r()-.5)*2,w,d,h,{tier:r()<.6,roof:r()<.6,neon:r()<.3,balc:r()<.5});if(r()<.25){L.ent=1;L.kind=pick(r,['shop','noodle','shop','hotel']);L.name=L.kind=='hotel'?'Pensão '+pick(r,['Lua','Cinza','do Zé','Dona Rita']):L.kind=='noodle'?'Ramen do '+pick(r,['Kenji','Zé','Wu','Tonho']):'Loja do '+pick(r,['Bento','Nando','Orlei','Sil']);L.sg=L.kind=='hotel'?'HOTEL':L.kind=='noodle'?'RAMEN':pick(r,['USADOS','PEÇAS','CABOS','24H','BEBIDAS']);door(L)}}break}
  case'slum':{const n=3;for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(r()<.18)continue;const w=7+r()*4,d=7+r()*4,h=5+r()*11;const L=lot(A+iw*(i+.5)/n+(r()-.5)*2.4,A+iw*(j+.5)/n+(r()-.5)*2.4,w,d,h,{slum:1,tarp:r()<.5,neon:r()<.2});if(h<9&&r()<.22){L.ent=1;L.kind=pick(r,['shop','noodle','bar']);L.name=L.kind=='bar'?'Bar '+pick(r,['do Rato','da Goteira','Sem Nome']):L.kind=='noodle'?'Sopa da '+pick(r,['Nilce','Dona Cida','Vovó']):'Biroca do '+pick(r,['Tião','Nené','Beto']);L.sg=L.kind=='bar'?'BAR':L.kind=='noodle'?'SOPA':pick(r,['USADOS','FICHAS','CABOS']);door(L)}}break}
  case'market':{for(let i=0;i<3;i++){const w=8+r()*2;const L=lot(A+iw*(i+.5)/3,9,w,7,6+r()*3,{v:3,neon:1});if(r()<.5){L.ent=1;L.kind=pick(r,['shop','noodle','bar']);L.name=L.kind=='noodle'?'Barraca '+pick(r,['Nilce','Kito','Zefa']):L.kind=='bar'?'Bar do '+pick(r,['Mané','Ferro','Cobre']):'Loja '+pick(r,['Ouro Falso','Tudo Um Pouco','Sucata Bela']);L.sg=L.kind=='noodle'?'RAMEN':L.kind=='bar'?'BAR':pick(r,['USADOS','CÂMBIO','ARMAS','PEÇAS']);door(L)}}lot(22,37,28,5,7,{v:3,neon:1});P.stalls=1;break}
  case'industrial':{lot(22,15,28,14,12+r()*6,{tier:0,tank:0,v:0,roof:1,vents:1});lot(10,34,10,10,16,{k:'tank',v:0});lot(26,35,8,8,22,{k:'tank',v:0});lot(36,31,6,6,30,{k:'chimney',v:0});break}
  case'hotel':{const L=lot(22,17,20,14,22,{ent:1,kind:'hotel',name:'Hotel '+pick(r,['Sono Leve','Dois Mundos','Fim de Linha','Pernoite','Vazio']),col:pick(r,WALLC),v:3,neon:1,sg:'HOTEL'});door(L);lot(10,34,10,9,12,{v:3,neon:1});lot(34,34,10,9,14,{v:3,neon:1});break}
  case'temple':{const L=lot(22,22,18,22,16+r()*10,{spire:1,v:1,col:0x70728a,ent:r()<.5?1:0,kind:'temple',name:'Capela '+pick(r,['dos Cabos','do Último Dia','da Voz Baixa']),sg:'AMÉM'});if(L.ent)door(L);lot(8,8,6,6,10,{v:1});lot(36,36,6,6,10,{v:1});break}
  case'plaza':{P.plaza=1;lot(35,9,9,8,14+r()*10,{v:0});if(r()<.7)lot(8,35,9,8,12+r()*10,{v:1});break}
  case'ruins':{P.rubble=1;const n=3;for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(r()<.45)continue;lot(A+iw*(i+.5)/n,A+iw*(j+.5)/n,7+r()*4,7+r()*4,3+r()*12,{ruin:1,v:2,col:0x7a7066})}break}}
 if(r()<.05&&D!='plaza'&&!K&&D!='ruins'){P.lots.length=0;P.lots.push({x:22,z:22,w:12,d:12,h:210,k:'pillar',v:0,col:0x5a5c60});P.pillar=1}
 PL.set(key,P);if(PL.size>600)PL.delete(PL.keys().next().value);return P}
C.plan=plan;C.ri=ri;C.cl=cl;C.lerp=lerp;C.pick=pick;
C.dist2=(x,z,a,b)=>Math.hypot(x-a,z-b);
})();
/* ---------- parte 2: construção do bloco ---------- */
(()=>{
const C=CITY,CS=44,STR=5,TAU=Math.PI*2,pick=C.pick,ri=C.ri,cl=C.cl;
const sh=(c,f)=>{const r=Math.min(255,(c>>16&255)*f|0),g=Math.min(255,(c>>8&255)*f|0),b=Math.min(255,(c&255)*f|0);return r<<16|g<<8|b};C.shade=sh;
const SGT={};let SGM=null;
C.addSign=(c,txt,col,x,y,z,w,ry)=>{const k=txt+col;let t=SGT[k];if(!t){t=SGT[k]=C.signTex(txt,'#'+col.toString(16).padStart(6,'0'))}const m=new T.Mesh(new T.PlaneGeometry(w,w/4),new T.MeshBasicMaterial({map:t,transparent:true,side:T.DoubleSide}));m.position.set(x+c.ox,y,z+c.oz);m.rotation.y=ry||0;m.userData.own=1;c.g.add(m);return m};
C.gen=(cx,cy,cz)=>{
 const c={g:new T.Group(),bx:[],en:[],pk:[],lv:[],el:[],np:[],it:[],vh:[],cx,cy,cz,name:'',ox:cx*CS,oz:cz*CS};
 if(cy!==0||!C.ready)return c;
 if(C.isWild&&C.isWild(cx,cz))return C.genWild(cx,cy,cz);
 const P=C.plan(cx,cz),M=C.mats(),B=new C.Bat(),r=C.RN(cx,cz,11),ox=c.ox,oz=c.oz,D=P.d,mob=C.mob();
 c.name=C.areaName(cx,cz)+' · '+C.DN[D];c.P=P;
 const box=(mt,x,y,z,w,h,d,col,sol,o)=>{B.box(mt,x,y,z,w,h,d,col,o);if(sol)c.bx.push({x0:ox+x-w/2,x1:ox+x+w/2,y0:y,y1:y+h,z0:oz+z-d/2,z1:oz+z+d/2})};
 const glowBox=(x,y,z,w,h,d,col,halo,hs)=>{B.box(M.glow,x,y,z,w,h,d,col,{ao:1});if(halo)B.halo(x,y+h/2,z,hs||3,col,false,.7)};
 const lamp=(x,z,col)=>{box(M.metal,x,0,z,.28,5.2,.28,0x2a2c30,1,{ao:1});box(M.metal,x,5.1,z,1.1,.18,.28,0x2a2c30,0,{ao:1});glowBox(x+(x<22?.45:-.45),4.95,z,.36,.14,.36,col||0xffd9a0,0);B.halo(x+(x<22?.45:-.45),4.8,z,5,col||0xffd9a0,false,.55);B.halo(x,.05,z,9,col||0xffd9a0,true,.38)};
 c.box=box;c.B=B;c.M=M;c.glowBox=glowBox;
 /* chão */
 const tint=D=='slum'?0x4a4540:D=='industrial'?0x45464a:D=='temple'?0x40404a:0x4a4a50;
 B.quad(M.ground,[0,0,CS],[CS,0,CS],[CS,0,0],[0,0,0],tint,[0,CS/6,CS/6,CS/6,CS/6,0,0,0]);
 c.bx.push({x0:ox,x1:ox+CS,y0:-4,y1:0,z0:oz,z1:oz+CS});
 const sw=D=='plaza'||P.stalls?0x6a6a6e:0x55575c;box(M.plain,CS/2,0,CS/2,CS-2*STR+1,.2,CS-2*STR+1,sw,1,{ao:1,top:true});
 for(let i=0;i<12;i++){const z=7+i*3;if(Math.abs(z-CS)>6){B.quad(M.glow,[-.12,.04,z],[.12,.04,z],[.12,.04,z+1.6],[-.12,.04,z+1.6],0x7a6a2a)}}
 for(let i=0;i<12;i++){const x=7+i*3;B.quad(M.glow,[x,.04,-.12],[x,.04,.12],[x+1.6,.04,.12],[x+1.6,.04,-.12],0x7a6a2a)}
 for(let i=-3;i<=3;i++){B.quad(M.glow,[i*1.3-.4,.05,STR+.8],[i*1.3+.4,.05,STR+.8],[i*1.3+.4,.05,STR+3],[i*1.3-.4,.05,STR+3],0x8a8a86)}
 for(let i=0;i<3;i++){const pc=pick(r,C.NEON),px=6+r()*32,pz=6+r()*32;B.halo(px,.05,pz,5+r()*5,pc,true,.16)}
 for(let i=0;i<3;i++){const mx=r()<.5?r()*3-1.5:36+r()*4+3,mz=8+r()*28;if(r()<.6){B.cyl(M.metal,mx<2?mx:mx,.02,mz,.75,.04,8,0x2a2c30);if(r()<.4)B.halo(mx,1.2,mz,2.4,0xaaaaaa,false,.14)}}
 for(const[lx,lz]of[[3.6,3.6],[40.4,3.6],[3.6,40.4],[40.4,40.4]])if(r()<.85)lamp(lx,lz,D=='market'||D=='hotel'?pick(r,[0xffb070,0xff8a5a,0x9ae8ff]):D=='temple'?0x9a8aff:D=='industrial'?0xffa040:0xffd9a0);
 /* lotes */
 for(const L of P.lots)buildLot(c,P,L,r,B,M,box,glowBox);
 /* adereços de rua */
 street(c,P,r,B,M,box,glowBox,lamp);
 if(C.ring)C.ring(c,P,box,glowBox);
 B.mesh(c.g,ox,oz);
 if(C.populate)C.populate(c,P,r);
 return c};
C.free=c=>{if(!c||!c.g)return;c.g.traverse(o=>{if(o.geometry&&o.userData.own)o.geometry.dispose()})};
function overlap(P,x,z,rad){for(const L of P.lots)if(Math.abs(x-L.x)<L.w/2+rad&&Math.abs(z-L.z)<L.d/2+rad)return 1;return 0}
C.overlap=overlap;
function street(c,P,r,B,M,box,glowBox,lamp){const D=P.d,N=C.mob()?.6:1;
 const free=(x,z,rad)=>!overlap(P,x,z,rad);
 /* canos suspensos cruzando a rua (Blame) */
 if(r()<(D=='industrial'?.7:D=='tower'?.4:.22)){const y=9+r()*5,z=r()<.5?2:42,rad=.6+r()*.9;B.cyl(M.metal,0,y,z,rad,CS,8,0x5a5448,{cap:false});for(const x of[0,CS])B.cyl(M.metal,x,0,z,.35,y,6,0x3a3c40);}
 const n=Math.floor((D=='slum'?16:D=='market'?9:D=='ruins'?12:D=='industrial'?10:6)*N);
 for(let i=0;i<n;i++){const x=6+r()*32,z=6+r()*32,k=r();if(!free(x,z,1.4))continue;
  if(k<.2){const bx=B;box(M.metal,x,0,z,1.8,1.2,1,pick(r,[0x3a5a40,0x40505a,0x5a3a38]),1,{ao:.7})}
  else if(k<.4){B.cyl(M.metal,x,0,z,.45,.95,8,pick(r,[0x6a4a2a,0x3a4a5a,0x7a3030]));c.bx.push({x0:c.ox+x-.45,x1:c.ox+x+.45,y0:0,y1:.95,z0:c.oz+z-.45,z1:c.oz+z+.45})}
  else if(k<.58){const m=ri(r,2,4);for(let j=0;j<m;j++)box(M.plain,x+(r()-.5)*2,0,z+(r()-.5)*2,.6+r()*.9,.5+r()*.9,.6+r()*.9,pick(r,[0x7a6a4a,0x5a4a3a,0x6a6a6a]),1,{ao:.7,ry:r()*3})}
  else if(k<.7&&(D=='slum'||D=='market'||D=='ruins')){box(M.plain,x,0,z,3.2,.2,2.4,0x504a44,0,{ao:1});box(M.plain,x,2,z,3.6,.1,2.8,pick(r,[0x7a3a3a,0x3a5a7a,0x6a6a3a,0x4a4a4a]),0,{ao:1});for(const[a,b]of[[-1.6,-1.2],[1.6,-1.2],[-1.6,1.2],[1.6,1.2]])box(M.metal,x+a,0,z+b,.1,2,.1,0x2a2a2a,0,{ao:1});glowBox(x,1.9,z,.3,.1,.3,pick(r,[0xffb070,0xff9a3a,0xffe0a0]),1,3.5);c.bx.push({x0:c.ox+x-1.4,x1:c.ox+x+1.4,y0:0,y1:.5,z0:c.oz+z-1.1,z1:c.oz+z+1.1})}
  else if(k<.8){box(M.metal,x,0,z,.9,2,.8,0x2a2e36,1,{ao:.7});glowBox(x,.5,z+.41,.7,1.2,.04,pick(r,C.NEON),1,2.5)}
  else if(k<.9){const h=1.6+r()*1.8;box(M.metal,x,0,z,.14,h+1,.14,0x303236,1,{ao:1});B.sign(ri(r,0,C.SIGNS.length-1),x,h+1,z+.1,1.5,0);B.halo(x,h+1,z+.2,3.5,pick(r,C.NEON),false,.4)}
  else{box(M.metal,x,0,z,1.2,.1,1.2,0x2a2a2a,0,{ao:1});B.halo(x,.8,z,2.6,0xcccccc,false,.2)}}
 if(P.stalls){const rows=D=='market'||P.lm&&P.lm.k=='market';for(let i=0;i<5;i++){const x=9+i*6.5,z=22+(i%2?4:-4),col=pick(r,[0xc04a3a,0x3a8ac0,0xc0a03a,0x4aa060,0xa04ac0]);
  box(M.plain,x,0,z,3.2,1,1.4,0x6a4a30,1,{ao:.8});for(const sx of[-1.5,1.5])box(M.metal,x+sx,0,z-.5,.12,2.8,.12,0x2a2a2a,0,{ao:1});box(M.plain,x,2.7,z-.1,3.6,.12,2.2,col,0,{ao:1});for(let j=0;j<5;j++)B.box(M.glow,x-1.2+j*.6,1,z+.1,.38,.26,.38,pick(r,[0xe8603a,0x8ac04a,0xf0c83a,0x6ad8ff,0xff7ab0]),{ao:1});glowBox(x,2.55,z+.7,2.8,.08,.08,0xffe0a0,1,4);B.sign(ri(r,0,C.SIGNS.length-1),x,3.6,z-.8,2.4,0);B.halo(x,3.4,z-.7,4,pick(r,C.NEON),false,.35)}}
 if(P.plaza){const x=22,z=22;box(M.plain,x,0,z,8,.6,8,0x5a5a5e,1);box(M.plain,x,.6,z,5,.6,5,0x6a6a6e,1);box(M.metal,x,1.2,z,1.4,7,1.4,0x44464a,1);for(let k=0;k<3;k++)B.cyl(M.metal,x,8+k*.5,z,1.6-k*.5,.25,10,0x383a3e);glowBox(x,6.1,z,1.7,.2,1.7,pick(r,C.NEON),1,8);for(let i=0;i<8;i++){const a=i/8*TAU;box(M.plain,x+Math.cos(a)*8,0,z+Math.sin(a)*8,2,.55,.6,0x55555a,1,{ry:-a+Math.PI/2,ao:.8})}}
 if(P.rubble||D=='ruins'){for(let i=0;i<14;i++){const x=6+r()*32,z=6+r()*32;if(!free(x,z,1))continue;box(M.plain,x,0,z,.8+r()*2.2,.5+r()*1.8,.8+r()*2.2,pick(r,[0x6a655e,0x5a554e,0x7a7268]),r()<.5,{ry:r()*3,ao:.7})}for(let i=0;i<4;i++){const x=8+r()*28,z=8+r()*28;if(!free(x,z,2))continue;box(M.metal,x,0,z,.35,3+r()*5,.35,0x6a4a3a,1,{ao:.8});box(M.metal,x+1,3,z,2.6,.3,.3,0x6a4a3a,0,{ao:1,ry:r()})}}
 if(P.cult)for(let i=0;i<6;i++){const a=i/6*TAU,x=22+Math.cos(a)*14,z=22+Math.sin(a)*15;if(!free(x,z,1))continue;box(M.metal,x,0,z,.5,3,.5,0x2a2a34,1);glowBox(x,3,z,.7,.7,.7,0x9a6bff,1,6)}}
function lbox(c,L,fr,mt,u,v,uw,vd,y,h,col,sol,o){let x,z,w,d;const f=L.face;if(f=='n'){x=L.x+u;z=L.z+v;w=uw;d=vd}else if(f=='s'){x=L.x-u;z=L.z-v;w=uw;d=vd}else if(f=='w'){x=L.x+v;z=L.z+u;w=vd;d=uw}else{x=L.x-v;z=L.z-u;w=vd;d=uw}c.box(mt,x,y,z,w,h,d,col,sol,o);return[x,z]}
function lpos(L,u,v){const f=L.face;return f=='n'?[L.x+u,L.z+v]:f=='s'?[L.x-u,L.z-v]:f=='w'?[L.x+v,L.z+u]:[L.x-v,L.z-u]}
C.lpos=lpos;
const FACEANG={n:Math.PI,s:0,w:-Math.PI/2,e:Math.PI/2};
function buildLot(c,P,L,r,B,M,box,glowBox){const{x,z,w,d,h}=L,fm=M.fac[L.v],col=L.col,neon=pick(r,C.NEON);
 if(L.k=='tank'){const rad=Math.min(w,d)/2;B.cyl(M.metal,x,0,z,rad,h,12,0x7a7e82,{ao:.6});B.cyl(M.metal,x,h,z,rad*.9,1.2,12,0x5a5e62,{rt:rad*.3});c.bx.push({x0:c.ox+x-rad,x1:c.ox+x+rad,y0:0,y1:h,z0:c.oz+z-rad,z1:c.oz+z+rad});for(let k=1;k<4;k++)B.cyl(M.metal,x,k*h/4,z,rad+.15,.35,12,0x4a4e52,{cap:false});glowBox(x+rad+.05,2,z,.12,.5,.5,0xff3a2f,1,3);return}
 if(L.k=='chimney'){B.cyl(M.metal,x,0,z,2.4,h,10,0x6a5a50,{rt:1.7});c.bx.push({x0:c.ox+x-2.2,x1:c.ox+x+2.2,y0:0,y1:h,z0:c.oz+z-2.2,z1:c.oz+z+2.2});glowBox(x,h-.2,z,2,.3,2,0xff5a2a,1,12);return}
 if(L.k=='pillar'){B.cyl(M.metal,x,0,z,6.2,h,12,0x55585e,{ao:.5,ts:20});for(let k=1;k<9;k++)B.cyl(M.metal,x,k*h/9,z,6.6,.8,12,0x3a3c42,{cap:false});c.bx.push({x0:c.ox+x-5.8,x1:c.ox+x+5.8,y0:0,y1:h,z0:c.oz+z-5.8,z1:c.oz+z+5.8});for(let k=0;k<4;k++){const a=k*1.57,yy=6+k*3;glowBox(x+Math.cos(a)*6.3,yy,z+Math.sin(a)*6.3,.3,1.4,.3,pick(r,C.NEON),1,4)}return}
 if(L.k=='liftshaft'){box(M.metal,x,0,z,w,h,d,0x5a5e66,1,{ao:.5,ts:20});for(let k=0;k<10;k++)glowBox(x,k*20+3,z+d/2+.05,w*.8,.25,.1,0x35e8ff,0);return}
 const tiers=[];if(L.ent&&!L.ruin){tiers.push([0,h,w,d])}else if(L.tier&&h>22){const h1=h*.55;tiers.push([0,h1,w,d],[h1,h-h1,w*.74,d*.74]);if(h>70)tiers.push([h,h*.2,w*.45,d*.45])}else if(L.slum){tiers.push([0,h,w,d])}else tiers.push([0,h,w,d]);
 if(L.ruin){/* ruínas: paredes quebradas */const hh=h;for(const[sx,sz,ww,dd]of[[-w/2,0,.6,d],[w/2,0,.6,d],[0,-d/2,w,.6],[0,d/2,w,.6]]){if(r()<.25)continue;const k=.3+r()*.7;box(fm,x+sx,0,z+sz,ww,hh*k,dd,col,1,{ao:.6})}if(r()<.6)box(M.plain,x,0,z,w*.4,hh*.2,d*.4,0x6a6256,1,{ry:r()});if(!L.ent)return}
 if(!L.ent){for(const[y0,hh,ww,dd]of tiers){box(fm,x,y0,z,ww,hh,dd,col,1,{ao:Math.min(1,.5+hh*.012)});}
  /* detalhes */
  const top=tiers[tiers.length-1][0]+tiers[tiers.length-1][1];
  if(L.fins&&!C.mob()){for(const s of[-1,1]){for(let k=-2;k<=2;k++){box(M.metal,x+k*w/5,0,z+s*(d/2+.25),.5,Math.min(h,60),.5,sh(col,.6),0,{ao:.5})}}}
  if(h>16)for(let y=11;y<h-3;y+=h>50?14:11){const t=tiers.find(T_=>y>=T_[0]&&y<T_[0]+T_[1])||tiers[0];box(M.metal,x,y,z,t[2]+1.1,.45,t[3]+1.1,sh(col,.55),0,{ao:1})}
  if(L.balc||L.slum){const f=ri(r,0,3);for(let y=5;y<Math.min(h-2,28);y+=3.4){if(r()<.4)continue;const dx=(r()-.5)*(w-3);const sd=L.slum?pick(r,[-1,1]):1;box(M.metal,x+dx,y,z+sd*(d/2+.7),2.4,.14,1.4,0x45474c,0,{ao:1});box(M.metal,x+dx,y+.14,z+sd*(d/2+1.3),2.4,.8,.06,0x45474c,0,{ao:1})}}
  if(L.slum){const n=ri(r,2,5);for(let k=0;k<n;k++){const sd=pick(r,[0,1,2,3]),jh=1.8+r()*3,jy=2+r()*Math.max(1,h-4),jw=2+r()*3;const px=sd<2?x+(sd?1:-1)*(w/2+.9):x+(r()-.5)*w,pz=sd>=2?z+(sd==3?1:-1)*(d/2+.9):z+(r()-.5)*d;box(fm,px,jy,pz,sd<2?1.8:jw,jh,sd<2?jw:1.8,pick(r,[0x8a7a6a,0x7a6a5a,0x6a7a7a,0xa08060]),0,{ao:.8})}
   if(L.tarp)B.quad(M.plain,[x-w/2-.4,h+.1,z-d/2],[x+w/2+.4,h+.1,z-d/2],[x+w/2+.4,h-.8,z+d/2+1],[x-w/2-.4,h-.8,z+d/2+1],pick(r,[0x3a6a8a,0x8a3a3a,0x7a7a3a]))}
  if(L.neon){const nc=neon;const sd=pick(r,[-1,1]);glowBox(x+sd*(w/2+.05),3,z+d/2*(r()<.5?1:-1)*.98,.22,Math.min(h*.7,26),.22,nc,0);B.halo(x+sd*(w/2+.5),Math.min(h*.5,14),z+d/2+.4,Math.min(h,28)*.7,nc,false,.28)}
  if(L.roof||h>30){const ty=tiers[tiers.length-1];const tw=ty[2],td=ty[3];for(const[a,b,cc,dd]of[[0,td/2,tw,.3],[0,-td/2,tw,.3],[tw/2,0,.3,td],[-tw/2,0,.3,td]])box(M.metal,x+a,top,z+b,cc,.9,dd,sh(col,.7),0,{ao:1});
   const k=r();if(k<.4){B.cyl(M.metal,x+(r()-.5)*tw*.5,top,z+(r()-.5)*td*.5,1.3,2.8,8,0x5a4a3a);}else if(k<.8){const ax=x+(r()-.5)*tw*.5,az=z+(r()-.5)*td*.5,ah=5+r()*14;box(M.metal,ax,top,az,.25,ah,.25,0x3a3a3e,0,{ao:1});glowBox(ax,top+ah,az,.35,.35,.35,0xff2a2a,1,5)}
   for(let i=0;i<ri(r,1,3);i++)box(M.metal,x+(r()-.5)*tw*.6,top,z+(r()-.5)*td*.6,1.6,1.1,1.2,0x6a6e72,0,{ao:1});
   if(h>40&&r()<.4){B.sign(ri(r,0,C.SIGNS.length-1),x,top+3.5,z+td/2+.4,Math.min(tw,9),0);B.halo(x,top+3.5,z+td/2+.6,Math.min(tw,9)*1.3,pick(r,C.NEON),false,.4)}}
  if(h>8&&r()<.75){const sd=pick(r,[[1,0],[-1,0],[0,1],[0,-1]]),i=ri(r,0,C.SIGNS.length-1);const px=x+sd[0]*(w/2+.35)+sd[1]*(r()-.5)*w*.6,pz=z+sd[1]*(d/2+.35)+sd[0]*(r()-.5)*d*.6,ry=sd[0]?Math.PI/2:0,sy=3.4+r()*3.6;box(M.metal,px,sy-.2,pz,sd[0]?.7:.1,.1,sd[0]?.1:.7,0x2a2a2a,0,{ao:1});B.sign(i,px+sd[0]*.5,sy+.4,pz+sd[1]*.5,2.2,ry);B.halo(px+sd[0]*.7,sy+.4,pz+sd[1]*.7,3.8,pick(r,C.NEON),false,.4)}
  if(L.vents)for(let i=0;i<3;i++)B.cyl(M.metal,x-w/2+3+i*4,h,z,.9,2+r()*2,8,0x5a5a60);
  if(h>10&&r()<.5){const a=pick(r,[-1,1]);B.cyl(M.metal,x+a*(w/2+.3),0,z+d/2,.22,Math.min(h,40),6,0x6a4a3a,{cap:false})}
  if(r()<.45){const sd=r()<.5?-1:1;B.box(M.metal,x+(r()-.5)*(w-3),2+r()*5,z+sd*(d/2+.25),1.3,.8,.5,0x6a6e72,{ao:1})}
  return}
 buildEnterable(c,P,L,r,B,M,box,glowBox);}
C.lbox=lbox;
function buildEnterable(c,P,L,r,B,M,box,glowBox){const{x,z,w,d,h}=L,f=L.face||'s',W=(f=='n'||f=='s')?w:d,Dp=(f=='n'||f=='s')?d:w,col=L.col,fm=M.fac[L.v],IH=L.kind=='factory'||L.kind=='warehouse'||L.kind=='temple'||L.kind=='citadel'||L.kind=='precinct'||L.kind=='library'?6.5:4.6,t=.5,DW=3.0;
 L.face=f;L.IH=IH;L.W=W;L.D=Dp;
 const lb=(mt,u,v,uw,vd,y,hh,cc,sol,o)=>lbox(c,L,0,mt,u,v,uw,vd,y,hh,cc,sol,o);
 /* paredes externas (fachada) + forro interno */
 lb(fm,0,Dp/2-t/2,W,t,0,IH,col,1);lb(fm,-W/2+t/2,0,t,Dp-2*t,0,IH,col,1);lb(fm,W/2-t/2,0,t,Dp-2*t,0,IH,col,1);
 const sw=(W-DW)/2;lb(fm,-W/2+sw/2,-Dp/2+t/2,sw,t,0,IH,col,1);lb(fm,W/2-sw/2,-Dp/2+t/2,sw,t,0,IH,col,1);lb(fm,0,-Dp/2+t/2,DW,t,3.4,IH-3.4,col,0);
 lb(M.int,0,Dp/2-t-.08,W-2*t,.16,0,IH,L.kind=='hotel'?0x8a7a6a:0x6a6862,0);lb(M.int,-W/2+t+.08,0,.16,Dp-2*t,0,IH,0x6a6862,0);lb(M.int,W/2-t-.08,0,.16,Dp-2*t,0,IH,0x6a6862,0);
 lb(M.int,-W/2+sw/2+t/2,-Dp/2+t+.08,sw-t,.16,0,IH,0x6a6862,0);lb(M.int,W/2-sw/2-t/2,-Dp/2+t+.08,sw-t,.16,0,IH,0x6a6862,0);
 lb(M.int,0,0,W-2*t,Dp-2*t,.2,.04,L.kind=='clinic'?0xa8aeac:L.kind=='temple'?0x54525e:0x6a5e52,0,{ao:1});
 lb(M.int,0,0,W,Dp,IH-.2,.2,0x4a4844,0,{ao:1,bot:true});
 /* massa superior */
 const up=h-IH;if(up>0){if(L.spire==2){lb(fm,0,0,W,Dp,IH,up*.7,col,1);lb(fm,0,0,W*.6,Dp*.6,IH+up*.7,up*.3,col,1)}else lb(fm,0,0,W,Dp,IH,up,col,1)}
 else lb(M.int,0,0,W,Dp,IH,.4,col,1);
 if(L.spire){const[sx,sz]=lpos(L,0,0);const sh_=L.spire==2?30:18;for(const k of[-1,1]){const[qx,qz]=lpos(L,k*W*.32,Dp*.1);B.cyl(M.metal,qx,h,qz,2.2,sh_,8,0x4a4a58,{rt:.2});glowBox(qx,h+sh_,qz,.5,.5,.5,0xff3a5a,1,8)}}
 /* parapeito + letreiro */
 const top=h;for(const[a,b,cc,dd]of[[0,Dp/2,W,.35],[0,-Dp/2,W,.35],[W/2,0,.35,Dp],[-W/2,0,.35,Dp]]){const[ex,ez]=lpos(L,a,b);const sw2=(f=='n'||f=='s');c.B.box(M.metal,ex,top,ez,sw2?cc:dd,.8,sw2?dd:cc,sh(col,.7),{ao:1})}
 const nc=pick(r,C.NEON),[dx,dz]=lpos(L,0,-Dp/2),ry=f=='s'?0:f=='n'?Math.PI:f=='w'?-Math.PI/2:Math.PI/2,ofs=f=='s'?[0,.9]:f=='n'?[0,-.9]:f=='w'?[-.9,0]:[.9,0];
 const stxt=L.sg||(L.kind||'LOJA').toUpperCase();C.addSign(c,stxt,nc,dx+ofs[0],IH+.9,dz+ofs[1],Math.min(7.5,W*.6),ry);B.halo(dx+ofs[0]*1.4,IH+.9,dz+ofs[1]*1.4,Math.min(7.5,W*.6)*1.4,nc,false,.35);
 /* moldura neon da porta + toldo */
 const[d1x,d1z]=lpos(L,-DW/2,-Dp/2-.12),[d2x,d2z]=lpos(L,DW/2,-Dp/2-.12);glowBox(d1x,0,d1z,.14,3.4,.14,nc,1,4);glowBox(d2x,0,d2z,.14,3.4,.14,nc,1,4);const[tx,tz]=lpos(L,0,-Dp/2-.12);glowBox(tx,3.4,tz,DW+.14,.14,.14,nc,1,5);
 B.halo(...(()=>{const[ax,az]=lpos(L,0,-Dp/2-1.4);return[ax,.06,az]})(),7,nc,true,.35);
 if(L.kind=='hotel'||L.kind=='bar'||L.kind=='noodle'){const[ax,az]=lpos(L,0,-Dp/2-.9);lbox(c,L,0,M.plain,0,-Dp/2-.9,DW+1.6,1.8,3.7,.12,pick(r,[0x8a2a2a,0x2a5a7a,0x6a2a6a,0x2a6a4a]),0)}
 const pr=Math.random;
 /* interior */
 const I=C.interior&&C.interior[L.kind];if(I)I(c,L,{lb,W,Dp,IH,r,B,M,glowBox,t,col,nc});
 /* luz interna (faixas no teto) */
 const lc=L.kind=='clinic'?0xd8f0ff:L.kind=='temple'?0x9a6bff:L.kind=='bar'||L.kind=='hotel'?0xffb070:L.kind=='precinct'||L.kind=='citadel'?0xff4a3a:0xfff0d0;
 for(let k=-1;k<=1;k++){lb(M.glow,k*W*.28,0,.5,Dp*.5,IH-.35,.15,lc,0,{ao:1});const[hx,hz]=lpos(L,k*W*.28,0);B.halo(hx,IH-.8,hz,Math.min(W,Dp)*.6,lc,false,.2);B.halo(hx,.06,hz,Math.min(W,Dp)*.55,lc,true,.18)}
 L.rect=[x-w/2,z-d/2,x+w/2,z+d/2];c.rects=(c.rects||[]);c.rects.push(L)}
})();
