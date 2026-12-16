/* MEGASTRUCTURE · estruturas do mundo exterior com interior interativo (estilo BLAME!)
   Só fora do muro da cidade. Cada célula tem ~17% de chance de ter uma estrutura; o desenho é sorteado entre dezenas de projetos.
   Portas, alavancas, terminais, elevadores, pontes e pistões ficam no estado em que o jogador deixou. */
(()=>{
const C=CITY,CS=44;
const FS=()=>{const S=C.S;if(!S)return{};return S.flags.ws||(S.flags.ws={})};
const ON=new Set();
const MA=(c,m,r)=>new T.MeshStandardMaterial({color:c,metalness:m==null?.7:m,roughness:r==null?.55:r,flatShading:true});
const MS={st:MA(0x4a4e56),dk:MA(0x1c1e22),dr:MA(0x30343a,.8,.45),rs:MA(0x5a3a2a,.4,.8),ws:MA(0x5a4228,.1,.9),bn:MA(0x9a958a,.15,.8),fl:MA(0x5a2a2c,.1,.8),gr:MA(0x6a6e74,.8,.4)};
const UB=new T.BoxGeometry(1,1,1);
const mb=(c,m,x,y,z,w,h,d)=>{const o=new T.Mesh(UB,m);o.position.set(x,y,z);o.scale.set(w,h,d);c.g.add(o);return o};
const GLc=[0xff3a2f,0xffb22e,0x35e8ff,0x7dff6a];
const CON=[0x4a4d54,0x3a3d44,0x55585f,0x2e3136],RUS=[0x5a3a2a,0x4a3226,0x62422e];
const D_=[];const D=(n,r,w,d,f)=>D_.push({n,raised:r,w,d,f});
C.wildDesigns=D_;
C.ixRemote=k=>{k=String(k);ON.add(k);try{FS()[k]=1}catch(e){}for(const c of NC)if(c.lkm&&c.lkm[k])c.lkm[k]()};

C.wildStruct=(cx,cz)=>{
 if(C.RN(cx,cz,9001)()>.17)return null;
 const i=Math.floor(C.RN(cx,cz,9002)()*D_.length),Dz=D_[i],o=Dz.raised?0:Math.floor(C.RN(cx,cz,9003)()*8);
 const sw=!!(o&1),fx=!!(o&2),fz=!!(o&4),fw=sw?Dz.d:Dz.w,fd=sw?Dz.w:Dz.d,rx=C.RN(cx,cz,9004)(),rz=C.RN(cx,cz,9005)();
 const x0=Math.floor(1+rx*(CS-2-fw)),z0=Math.floor(1+rz*(CS-2-fd));
 return{i,D:Dz,sw,fx,fz,fw,fd,x0,z0,x1:x0+fw,z1:z0+fd,id:cx+','+cz}};

const wrapTick=()=>{const t0=C.tick;C.tick=(t,dt)=>{t0(t,dt);try{for(const c of NC)if(c.dyn)for(const f of c.dyn)f(dt,t)}catch(e){console.error('ws',e)}}};
wrapTick();

const we=C.wildExtra;
C.wildExtra=W=>{if(we)we(W);if(W.HL||W.gate||W.SH||W.GS)return;const st=C.wildStruct(W.cx,W.cz);if(st)try{build(W,st)}catch(e){console.error('estrutura',e)}};

function build(W,st){
 const{c,B,M,lb,glow,ox,oz,mp,tn}=W,Dz=st.D,Yb=Dz.raised?4.2:1.6,DW=Dz.w,DD=Dz.d,rr=C.RN(W.cx,W.cz,9100),key=st.id+':',dyn=c.dyn||(c.dyn=[]);
 c.name=Dz.n+' · Megaestrutura';c.lkm={};
 const pick=a=>a[Math.floor(rr()*a.length)];
 const tf=(x,z,w,d)=>{let X=x,Z=z,A=w,Q=d;if(st.sw){X=z;Z=x;A=d;Q=w}if(st.fx)X=st.fw-X;if(st.fz)Z=st.fd-Z;return[st.x0+X,st.z0+Z,A,Q]};
 const bxa=(x,y,z,w,h,d,col,sol,mt,o)=>{const[X,Z,A,Q]=tf(x,z,w,d);lb(mt||M.metal,X,y,Z,A,h,Q,col,sol,o)};
 const bx=(x,y,z,w,h,d,col,sol,mt,o)=>bxa(x,Yb+y,z,w,h,d,col,sol,mt||M.plain,o);
 const wall=(x0,z0,x1,z1,h,col,t)=>{t=t||1.2;bx((x0+x1)/2,0,(z0+z1)/2,Math.abs(x1-x0)||t,h,Math.abs(z1-z0)||t,col||pick(CON),1,M.plain)};
 const wallG=(x0,z0,x1,z1,h,gc,gw,dh,col)=>{if(z0==z1){wall(x0,z0,gc-gw/2,z0,h,col);wall(gc+gw/2,z0,x1,z0,h,col);if(h-dh>.05)bx(gc,dh,z0,gw,h-dh,1.2,col||pick(CON),1,M.plain)}else{wall(x0,z0,x0,gc-gw/2,h,col);wall(x0,gc+gw/2,x0,z1,h,col);if(h-dh>.05)bx(x0,dh,gc,1.2,h-dh,gw,col||pick(CON),1,M.plain)}};
 const roof=(x0,z0,x1,z1,y,col)=>bx((x0+x1)/2,y,(z0+z1)/2,Math.abs(x1-x0),.6,Math.abs(z1-z0),col||0x25272b,1,M.plain);
 const slab=(x0,z0,x1,z1,y,th,col)=>bx((x0+x1)/2,y-th,(z0+z1)/2,Math.abs(x1-x0),th,Math.abs(z1-z0),col||0x4a4d54,1,M.metal);
 const gl=(x,y,z,w,h,d,col,halo)=>{const[X,Z,A,Q]=tf(x,z,w,d);glow(X,Yb+y,Z,A,h,Q,col,halo)};
 const cylS=(x,z,r,h,col,glc)=>{const[X,Z]=tf(x,z,0,0);B.cyl(mp(M.plain),X,Yb,Z,r,h,8,tn(col),{ao:.8});c.bx.push({x0:ox+X-r,x1:ox+X+r,y0:Yb,y1:Yb+h,z0:oz+Z-r,z1:oz+Z+r});if(glc)glow(X,Yb+h,Z,r*1.4,.15,r*1.4,glc,5)};
 const stairs=(x,z,ax,dir,n,rise,run,w,y0)=>{for(let i=0;i<n;i++){const p=(i+.5)*run*dir,h=(y0==null?Yb:y0)+(i+1)*rise;ax=='x'?bxa(x+p,0,z,run,h,w,0x55585f,1,M.metal):bxa(x,0,z+p,w,h,run,0x55585f,1,M.metal)}};
 const cab=(x,y,z,h,col)=>{const[X,Z]=tf(x,z,0,0);B.cyl(mp(M.plain),X,Yb+y,Z,.14+rr()*.1,h,5,tn(col||0x2a2326),{ao:1,cap:false})};
 /* ---- ligações (estado compartilhado entre alavanca/terminal/porta/elevador) ---- */
 const L={};
 const lk=n=>L[n]||(L[n]={n,on:!!FS()[key+n]||ON.has(key+n),subs:[]});
 const trig=(n,quiet,remote)=>{const l=lk(n);if(l.on&&!quiet)return;const was=l.on;l.on=true;if(!remote){try{FS()[key+n]=1}catch(e){}ON.add(key+n)}
  if(!was)for(const s of l.subs)s(true,!!quiet);if(!quiet&&!remote&&typeof netOn!='undefined'&&netOn)try{send({t:'ix',k:key+n})}catch(e){}};
 const sub=(n,fn)=>{const l=lk(n);l.subs.push(fn);if(l.on)fn(true,true);c.lkm[key+n]=()=>trig(n,false,true)};
 const all=(out,ins)=>{lk(out);for(const i of ins)sub(i,()=>{if(ins.every(k=>lk(k).on))trig(out)});c.lkm[key+out]=()=>trig(out,false,true)};
 /* ---- porta deslizante ---- */
 const door=(n,x,z,ax,len,h,o)=>{o=o||{};const dy=o.y||0;const[X,Z,A,Q]=tf(x,z,ax=='x'?len:.9,ax=='x'?.9:len),wx=ox+X,wz=oz+Z;
  const bo={x0:wx-A/2,x1:wx+A/2,y0:(Yb+dy),y1:(Yb+dy)+h,z0:wz-Q/2,z1:wz+Q/2};c.bx.push(bo);
  const m=mb(c,o.fl?MS.fl:MS.dr,wx,(Yb+dy)+h/2,wz,A,h,Q),lm=new T.MeshBasicMaterial({color:0xff3a2f});
  const lamp=mb(c,lm,wx,(Yb+dy)+h+.35,wz,A>Q?A*.5:A+.5,.22,A>Q?Q+.5:Q*.5);
  const d={t:0,tg:0};const setT=v=>{d.t=Math.max(0,Math.min(1,v));m.position.y=(Yb+dy)+h/2+d.t*(h-.1);const op=d.t>.55;bo.y0=op?-99:(Yb+dy);bo.y1=op?-98:(Yb+dy)+h};
  if(o.auto){(c.dbx||(c.dbx=[])).push(bo);lm.color.setHex(0x7dff6a);dyn.push(dt=>{const near=Math.hypot(P.x-wx,P.z-wz)<(o.r||4.2)&&Math.abs(P.y-(Yb+dy))<3.5;d.tg=near?1:0;if(d.t!=d.tg)setT(d.t+Math.sign(d.tg-d.t)*dt*2.4)});return d}
  dyn.push(dt=>{if(d.t!=d.tg)setT(d.t+Math.sign(d.tg-d.t)*dt*1.3)});
  sub(n,(on,quiet)=>{d.tg=1;lm.color.setHex(0x7dff6a);if(quiet)setT(1);else try{SFX.door()}catch(e){}});return d};
 /* ---- alavanca ---- */
 const lever=(n,x,z,o)=>{o=o||{};const[X,Z]=tf(x,z,0,0),wx=ox+X,wz=oz+Z,y=Yb+(o.y||0);
  mb(c,MS.dk,wx,y+.5,wz,.7,1,.5);const pv=new T.Group();pv.position.set(wx,y+1,wz);c.g.add(pv);
  const hm=mb({g:pv},MS.gr,0,.5,0,.12,1,.12);const lamp=mb(c,new T.MeshBasicMaterial({color:0xff3a2f}),wx,y+1.15,wz,.3,.12,.3);
  pv.rotation.z=-.8;const it={x:wx,z:wz,y,r:3.2,label:o.label||'E: puxar alavanca',fn:()=>{try{SFX.click();clang(.3)}catch(e){}if(o.msg)C.note(o.msg,3000);trig(n)}};c.it.push(it);
  const a={t:0};sub(n,(on,quiet)=>{lamp.material.color.setHex(0x7dff6a);it.hide=true;if(quiet)pv.rotation.z=.8;else{a.t=0;dyn.push(function f(dt){a.t+=dt*1.6;pv.rotation.z=-.8+1.6*Math.min(1,a.t);if(a.t>=1)dyn.splice(dyn.indexOf(f),1)})}})};
 /* ---- terminal ---- */
 const term=(n,x,z,msg,o)=>{o=o||{};const[X,Z]=tf(x,z,0,0),wx=ox+X,wz=oz+Z,y=Yb+(o.y||0);
  mb(c,MS.dk,wx,y+.5,wz,1.3,1,.8);const sc=new T.MeshBasicMaterial({color:o.col||0xff3a2f});mb(c,sc,wx,y+1.25,wz,1.1,.7,.12).rotation.x=-.25;
  const it={x:wx,z:wz,y,r:3,label:o.label||'E: usar terminal',fn:()=>{try{SFX.click()}catch(e){}C.note(msg||'Acesso liberado.',3500);trig(n)}};c.it.push(it);
  sub(n,()=>{sc.color.setHex(0x7dff6a);it.hide=true})};
 /* ---- elevador (plataforma que sobe e desce) ---- */
 const lift=(x,z,w,d,y1,y2,pw)=>{const[X,Z,A,Q]=tf(x,z,w,d),wx=ox+X,wz=oz+Z;
  const bo={x0:wx-A/2,x1:wx+A/2,y0:Yb+y1-.5,y1:Yb+y1,z0:wz-Q/2,z1:wz+Q/2};c.bx.push(bo);
  const m=mb(c,MS.gr,wx,Yb+y1-.25,wz,A,.5,Q),st_={y:y1,tg:y1};mb(c,new T.MeshBasicMaterial({color:0x35e8ff}),wx,Yb+y1+.02,wz,A*.7,.05,Q*.7).userData.rid=1;
  const lt=m.parent.children[m.parent.children.length-1];
  (c.lifts||(c.lifts=[])).push({x0:bo.x0,x1:bo.x1,z0:bo.z0,z1:bo.z1,ya:Yb+y1,yb:Yb+y2});
  dyn.push(dt=>{if(st_.y!=st_.tg){const s=Math.sign(st_.tg-st_.y)*3.4*dt;if(Math.abs(st_.tg-st_.y)<=Math.abs(s))st_.y=st_.tg;else st_.y+=s;bo.y0=Yb+st_.y-.5;bo.y1=Yb+st_.y;m.position.y=Yb+st_.y-.25;lt.position.y=Yb+st_.y+.02}});
  for(const yy of[y1,y2])c.it.push({x:wx,z:wz,y:Yb+yy,r:Math.max(A,Q)/2+2.3,label:'E: usar elevador',fn:()=>{if(pw&&!lk(pw).on){try{SFX.deny()}catch(e){}C.note('Sem energia. Procure o painel de força.',3000);return}try{SFX.door()}catch(e){}st_.tg=st_.tg==y1?y2:y1}});
  return st_};
 /* ---- ponte retrátil ---- */
 const bridge=(n,x,z,w,d,y)=>{const[X,Z,A,Q]=tf(x,z,w,d),wx=ox+X,wz=oz+Z;
  const bo={x0:wx-A/2,x1:wx+A/2,y0:-99,y1:-98,z0:wz-Q/2,z1:wz+Q/2};c.bx.push(bo);const m=mb(c,MS.gr,wx,Yb-4,wz,A,.5,Q),b={p:0,tg:0};
  const setP=v=>{b.p=Math.max(0,Math.min(1,v));m.position.y=Yb-4+b.p*(y-.25+4);if(b.p>=1){bo.y0=Yb+y-.5;bo.y1=Yb+y}};
  dyn.push(dt=>{if(b.p!=b.tg)setP(b.p+Math.sign(b.tg-b.p)*dt*.5)});sub(n,(on,quiet)=>{b.tg=1;if(quiet)setP(1);else try{SFX.door()}catch(e){}})};
 /* ---- pistão que sobe e desce no tempo ---- */
 const pist=(x,z,w,d,h,per,ph)=>{const[X,Z,A,Q]=tf(x,z,w,d),wx=ox+X,wz=oz+Z,bo={x0:wx-A/2,x1:wx+A/2,y0:Yb,y1:Yb+h,z0:wz-Q/2,z1:wz+Q/2};c.bx.push(bo);const m=mb(c,MS.rs,wx,Yb+h/2,wz,A,h,Q);(c.pbx||(c.pbx=[])).push(bo);
  dyn.push((dt,t)=>{const k=((t+ph)%per)/per,up=k<.5,p=up?1:0;m.position.y=Yb+h/2-(up?0:h-.25);bo.y0=up?Yb:-99;bo.y1=up?Yb+h:-98})};
 /* ---- barra giratória (cenário) ---- */
 const rot=(x,y,z,len,sp,col)=>{const[X,Z]=tf(x,z,0,0),g=new T.Group();g.position.set(ox+X,Yb+y,oz+Z);c.g.add(g);mb({g},MA(col||0x6a6e74),0,0,0,len,.35,.5);mb({g},MA(col||0x6a6e74),0,0,0,.5,.35,len);mb({g},MS.dk,0,0,0,1,.9,1);dyn.push(dt=>{g.rotation.y+=dt*sp})};
 /* ---- monstros / emboscada ---- */
 const mon=(k,x,z,yy)=>{const[X,Z]=tf(x,z,0,0);if(!C.KINDS[k])return;const e=C.spawnMon(c,k,X,Z);e.y=Yb+(yy||0);e.m.position.y=e.y;return e};
 let ti=0;const trap=(x,z,r,list,link)=>{const id=key+'T'+(ti++),go=()=>{try{FS()[id]=1}catch(e){}list.forEach((k,i)=>mon(k,x+(i%2?2:-2),z+(i>1?2:-1)));C.note('Emboscada!',2200);try{SFX.alert()}catch(e){}};
  if(FS()[id])return;const[X,Z]=tf(x,z,0,0);
  if(link)sub(link,(on,quiet)=>{if(!quiet)go()});else{let done=0;dyn.push(()=>{if(!done&&Math.hypot(P.x-ox-X,P.z-oz-Z)<r&&Math.abs(P.y-Yb)<4){done=1;go()}})}};
 /* ---- recompensas ---- */
 let li=0;const loot=(x,z,y,n,link)=>{const[X,Z]=tf(x,z,0,0),recs=[];let did=0;
  const spawn=()=>{if(did)return;did=1;for(let j=0;j<n;j++){const kk=key+'L'+(li0+j);if(FS()[kk])continue;const id=Math.floor(rr()*14)*11+pick([1,4,5,7,8,10]);pk(c,ox+X+(j-(n-1)/2)*1.3,Yb+y+1,oz+Z,id);recs.push({kk,p:c.pk[c.pk.length-1]})}};
  const li0=li;li+=n;mb(c,MS.dk,ox+X,Yb+y+.2,oz+Z,n*1.3+.6,.4,1.4);
  dyn.push(()=>{for(let i=recs.length-1;i>=0;i--)if(!c.pk.includes(recs[i].p)){try{FS()[recs[i].kk]=1}catch(e){}recs.splice(i,1)}});
  if(link)sub(link,()=>spawn());else spawn()};
 const chest=(x,z,y,drx,link)=>{const[X,Z]=tf(x,z,0,0),wx=ox+X,wz=oz+Z,yy=Yb+(y||0),kk=key+'C'+(li++),done=!!FS()[kk];
  mb(c,MS.ws,wx,yy+.45,wz,1.6,.9,1.1);const lid=mb(c,MS.gr,wx,yy+1,wz,1.7,.2,1.2),gm=mb(c,new T.MeshBasicMaterial({color:0xffb22e}),wx,yy+.6,wz,1.7,.12,1.2);
  const it={x:wx,z:wz,y:yy,r:2.8,label:'E: abrir cofre',fn:()=>{if(FS()[kk])return;try{FS()[kk]=1;SFX.pickup()}catch(e){}drox+=drx;C.xp(30,'cofre');C.note('Cofre aberto: +'+drx+' drox',3000);if(C.giveWire&&Math.random()<.1)C.giveWire();it.hide=true;lid.position.y+=.5;lid.rotation.x=-.9;gm.material.color.setHex(0x333333)}};
  if(done){it.hide=true;lid.position.y+=.5;lid.rotation.x=-.9;gm.material.color.setHex(0x333333)}
  const hide=()=>{it.hide=false};if(link){it.hide=!(lk(link).on);sub(link,()=>{if(!FS()[kk])it.hide=false})}c.it.push(it)};
 /* ---- bases ---- */
 const lights=(x0,x1,z0,z1,h,n)=>{for(let i=0;i<n;i++){const x=x0+(x1-x0)*(i+.5)/n;gl(x,h-.3,(z0+z1)/2,.5,.12,(z1-z0)*.8,pick(GLc),i%2?0:4)}};
 const gbase=(h,o)=>{o=o||{};
  bxa((4+DW)/2,0,DD/2,DW-4,Yb,DD,0x3a3d44,1,M.plain);
  for(let i=0;i<4;i++)bxa(.5+i,0,DD/2,1,(i+1)*.4,4.4,0x55585f,1,M.metal);
  wallG(6,.6,6,DD-.6,h,DD/2,4,3.4);wall(6,.6,DW-.6,.6,h);wall(6,DD-.6,DW-.6,DD-.6,h);wall(DW-.6,.6,DW-.6,DD-.6,h);
  if(!o.open)roof(6,.6,DW-.6,DD-.6,h);
  if(o.lock){door('in',6,DD/2,'z',4,3.4);lever('in',5,DD/2+3.4,{msg:'A porta de entrada se abre.'})}else door('in',6,DD/2,'z',4,3.4,{auto:1});
  gl(5,3.6,DD/2-2.6,.15,.5,.15,0xffb22e,5);gl(5,3.6,DD/2+2.6,.15,.5,.15,0xffb22e,5);
  if(!o.open&&!W.mob)lights(7,DW-1,2,DD-2,h,Math.max(2,Math.floor((DW-8)/7)))};
 const rbase=(o)=>{o=o||{};const h=o.h||5;
  /* escada e passarela que levam até a porta */
  for(let i=0;i<9;i++)bxa(.45+i*.9,0,DD/2,.9,(i+1)*(Yb/9),4,0x55585f,1,M.metal);
  bxa(12.3,Yb-.35,DD/2,8.4,.35,5.4,0x4a4d54,1,M.metal);
  for(const s of[-1,1]){bxa(12.3,Yb,DD/2+s*2.6,8.4,1.1,.14,0x2a2c30,1,M.metal);bxa(4.5,Yb*.5,DD/2+s*2.1,8.6,.12,.14,0x2a2c30,0,M.metal)}
  for(const x of[9.5,14])bxa(x,0,DD/2,.7,Yb-.35,.7,0x2a2c30,1,M.metal);
  bxa(23,Yb-.5,DD/2,14,.5,DD,0x4a4d54,1,M.metal);
  for(const[x,z]of[[17,1],[29,1],[17,DD-1],[29,DD-1],[23,1],[23,DD-1]])bxa(x,0,z,.9,Yb-.5,.9,0x2a2c30,1,M.metal);
  wallG(16,0,16,DD,h,DD/2,3.4,3.4);wall(16,0,30,0,h);wall(16,DD,30,DD,h);wall(30,0,30,DD,h);
  if(!o.open)roof(16,0,30,DD,h);
  if(o.lock=='lever'){door('in',16,DD/2,'z',3.4,3.4);lever('in',14.6,DD/2-2.1,{msg:'Algo se destrava lá dentro.'})}else door('in',16,DD/2,'z',3.4,3.4,{auto:1});
  gl(15.4,3.7,DD/2-1.9,.15,.5,.15,0xffb22e,5);gl(15.4,3.7,DD/2+1.9,.15,.5,.15,0xffb22e,5);
  if(!o.open&&!W.mob)for(const x of[19,25])gl(x,h-.3,DD/2,.5,.12,DD*.8,pick(GLc),x==19?5:0)};
 const Sx={M,DW,DD,Yb,rr,pick,cab,bx,bxa,wall,wallG,roof,slab,gl,cylS,stairs,lk,trig,sub,all,door,lever,term,lift,bridge,pist,rot,mon,trap,loot,chest,gbase,rbase,lights,mb:(...a)=>0};
 c.struct={name:Dz.n,x0:st.x0,z0:st.z0,x1:st.x1,z1:st.z1,Yb,ox,oz,tf,Yb};
 Dz.f(Sx);
}
window.__WSB=D_;
const RUSC=0x5a3a2a;
/* ================= PROJETOS EM TERRAÇO (entrada por escada e passarela) ================= */
D('Posto de Vigia',1,30,18,S=>{with(S){rbase({lock:'lever'});wallG(24,.6,24,DD-.6,5,14,2.6,3.2);door('h',24,14,'z',2.6,3.2);lever('h',19,3.6,{msg:'Um painel se abre ao fundo.'});
 loot(27,14,0,2);mon('sabujo',21,12);gl(20,.3,1.3,3,.2,.2,0xffb22e,0);bx(20,0,15.5,1.6,1,1.2,RUSC,1,M.metal)}});
D('Sala de Controle',1,30,18,S=>{with(S){rbase({h:6.6});term('pw',19,3,'Energia do elevador restaurada.',{col:0x35e8ff});
 for(const z of[5,13])bx(24,0,z,1.6,1,4,0x2a2c30,1,M.metal);for(const z of[5,13])gl(24,1,z,1.2,.1,3.4,0x35e8ff,3);
 lift(21.5,9,3.6,3.6,0,3.4,'pw');slab(23.3,1.5,29.2,16.5,3.4,.5,0x4a4d54);loot(27,9,3.4,2);mon('sabujo',26,4);gl(26,.2,16.2,2,.2,.2,0x35e8ff,0)}});
D('Câmara Dupla',1,30,18,S=>{with(S){rbase({lock:'lever'});wallG(22,.6,22,DD-.6,5,9,3.2,3.2);door('d2',22,9,'z',3.2,3.2);term('d2',19,3.4,'Segunda trava aberta.');
 gl(19,.3,15,.3,3,.3,0x7dff6a,4);chest(27,4,0,160);loot(27,14,0,2);mon('ceifador',26,10)}});
D('Eclusa Pressurizada',1,30,18,S=>{with(S){rbase();wallG(20.5,.6,20.5,DD-.6,5,9,3,3.2);door('e1',20.5,9,'z',3,3.2,{auto:1,r:3});
 wallG(24.5,.6,24.5,DD-.6,5,9,3,3.2);door('e2',24.5,9,'z',3,3.2);term('e2',22.5,3,'Câmara equalizada. Cuidado: algo se mexe lá dentro.');
 trap(0,0,0,['sabujo','sabujo'],'e2');chest(28,4,0,140);loot(28,14,0,2);gl(22.5,3.4,9,.3,.2,2.6,0xff3a2f,3)}});
D('Oficina de Cabos',1,30,18,S=>{with(S){rbase();for(let i=0;i<7;i++)cab(18+i*1.5,.5+rr()*1.5,1+rr()*16,4.5-0,0x2a2326);
 bx(20,0,3,4,1,1.4,RUSC,1,M.metal);bx(20,0,15,4,1,1.4,RUSC,1,M.metal);wallG(26,.6,26,DD-.6,5,9,6,3.2);door('r',26,9,'z',6,3.2,{fl:1});lever('r',19,9,{msg:'A porta da armaria se levanta.'});
 loot(28,5,0,1);loot(28,13,0,2);mon('aranha',22,6)}});
D('Capela de Ferro',1,30,18,S=>{with(S){rbase();for(let i=0;i<4;i++)for(const z of[2.4,13.6])bx(19+i*2.2,0,z,1,.9,3.4,0x5a4228,1,M.plain);
 bx(28.4,0,9,1.6,1.1,4,0x3a3d44,1,M.metal);term('cr',26.4,9,'O altar se move. Uma cripta se abre ao norte.',{col:0xffb22e});wallG(23,4.4,29.4,4.4,5,26,2.4,3.2);wall(23,0,23,4.4,5);door('cr',26,4.4,'x',2.4,3.2);loot(27,2.4,0,2);trap(0,0,0,['ceifador'],'cr');gl(24,.5,9,.2,3,.2,0xffb22e,5)}});
D('Torre de Antena',1,30,18,S=>{with(S){rbase({open:1});cylS(27,9,.8,9,0x4a4d54,0xff3a2f);stairs(18.8,1,'z',1,10,.36,1,2.4,Yb);slab(17.4,11,22,16.8,3.6,.5,0x4a4d54);
 for(const s of[-1,1])bx(17.5,3.6,14+s*2.7,.2,1.1,6,0x2a2c30,1,M.metal);lever('bn',19.5,15,{y:3.6,msg:'O farol da torre acende. Algo cai no convés.'});
 loot(21,14,3.6,2,'bn');gl(27,9,9,.5,3,.5,0xff3a2f,12);mon('sabujo',24,12)}});
D('Depósito de Energia',1,30,18,S=>{with(S){rbase();wallG(26,.6,26,DD-.6,5,9,3.2,3.2);door('v',26,9,'z',3.2,3.2,{fl:1});
 for(const[n,z]of[['e1',3],['e2',9],['e3',15]])lever(n,18.6,z,{msg:'Gerador '+n[1]+' ligado.'});all('v',['e1','e2','e3']);
 cylS(24,3.2,1,3,0x2a2c30,0x35e8ff);cylS(24,14.8,1,3,0x2a2c30,0x35e8ff);chest(28,4,0,200,'v');loot(28,13,0,2,'v')}});
D('Casulo Vivo',1,30,18,S=>{with(S){rbase();for(const[x,z,r,h]of[[21,4,1.6,3],[26,6,2,4],[21,14,1.8,3],[27,13,1.5,3.5],[24,9.5,1.2,2.4]])cylS(x,z,r,h,pick([0x5a2a2c,0x3a2a3a,0x6e6a60]),0);
 trap(23,9,5,['sabujo','sabujo','sabujo']);chest(28.6,9,0,180);loot(28.6,15.5,0,2);gl(23,.4,9,.4,.4,.4,0xff3a2f,6)}});
D('Doca de Carga',1,34,18,S=>{with(S){rbase();wallG(30,.6,30,DD-.6,5,9,3.6,3.4);door('dk',30,9,'z',3.6,3.4);term('dk',27,3,'Doca aberta. O elevador está energizado.',{col:0x35e8ff});all('pw',['dk']);
lift(32.4,9,4,4,0,-4.2,'pw');for(const[x,z]of[[26,14],[22,5]])bx(x,0,z,2.4,1.6,2.4,pick(RUS),1,M.metal);
 loot(32,15,-4.2,2);chest(32,4,-4.2,170);mon('ceifador',32,14,-4.2)}});
/* ================= PROJETOS NO TÉRREO (entrada por degraus) ================= */
D('Bunker de Concreto',0,28,22,S=>{with(S){gbase(5,{lock:1});wallG(17,.6,17,DD-.6,5,11,3.4,3.4);door('b',17,11,'z',3.4,3.4);lever('b',9,4);
 loot(24,11,0,2);mon('sabujo',23,5);mon('sabujo',23,17);gl(8,3.6,1.3,2,.2,.2,0xffb22e,4)}});
D('Cripta de Placas',0,30,26,S=>{with(S){gbase(5);wall(13,.6,13,17,5);wall(19,9,19,DD-.6,5);wallG(25,.6,25,DD-.6,5,21,3.4,3.4);door('v',25,21,'z',3.4,3.4,{fl:1});
 lever('v',21,4,{msg:'Um selo se rompe ao leste.'});loot(27.4,21,0,2);chest(27.4,13,0,150,'v');mon('aranha',10,22);mon('sabujo',16,4)}});
D('Estação de Metrô Selada',0,40,20,S=>{with(S){gbase(6);for(const z of[6,14])bx(23,0,z,30,.12,.4,0x15171a,0);bx(20,0,10,14,3.4,3.6,RUSC,1,M.metal);gl(20,2.2,8.1,10,.4,.1,0xffb22e,0);gl(20,2.2,11.9,10,.4,.1,0xffb22e,0);
 wallG(34,.6,34,DD-.6,6,10,5,4.2);door('gate',34,10,'z',5,4.2);term('gate',10,3,'Portão da plataforma 3 destravado.');loot(37,5,0,2);chest(37,15,0,190);mon('sabujo',28,4);mon('sabujo',28,16)}});
D('Torre de Elevadores',0,26,26,S=>{with(S){gbase(6);wall(11,8,21,8,12);wall(11,18,21,18,12);wall(21,8,21,18,12);wallG(11,8,11,18,12,13,3.4,3.4);door('t',11,13,'z',3.4,3.4,{auto:1});
 term('pw',8,4,'Elevador central energizado.',{col:0x35e8ff});lift(16,13,3.6,3.6,0,6.6,'pw');slab(12.2,8.6,19.8,11.2,6.6,.5);slab(12.2,14.8,19.8,17.4,6.6,.5);slab(12.2,11.2,14.2,14.8,6.6,.5);slab(17.8,11.2,19.8,14.8,6.6,.5);
 chest(18.6,9.8,6.6,260);loot(13.2,16.4,6.6,2);mon('arraia',22,22)}});
D('Fábrica Abandonada',0,34,24,S=>{with(S){gbase(5);for(const[x,n,z]of[[14,'a',12],[21,'b',12],[28,'c',12]]){wallG(x,.6,x,DD-.6,5,z,3.6,3.4);door(n,x,z,'z',3.6,3.4)}
 lever('a',10,4);lever('b',17,20);lever('c',24,4);for(const x of[10,17,24])for(const z of[2.8,21.2])bx(x+2,0,z,5,.6,1.2,RUSC,1,M.metal);gl(10,.7,2.8,5,.1,.2,0xffb22e,0);
 loot(31,6,0,2);chest(31,18,0,170);mon('ceifador',18,12)}});
D('Nave dos Dutos',0,32,20,S=>{with(S){gbase(6);bx(15,0,4,12,3.4,2.2,pick(CON),1,M.metal);bx(15,0,16,12,3.4,2.2,pick(CON),1,M.metal);
 wall(17,7.5,24,7.5,6);wall(24,7.5,24,12.5,6);wallG(17,12.5,24,12.5,6,20.5,3.2,3.2);wall(17,7.5,17,12.5,6);door('v',20.5,12.5,'x',3.2,3.2,{fl:1});
 lever('a',9,2.4);lever('b',27,17.6);all('v',['a','b']);chest(20.5,9.8,0,210,'v');loot(22,9,0,2,'v');mon('verme',28,10);mon('verme',10,10)}});
D('Arquivo Morto',0,30,24,S=>{with(S){gbase(5);for(const x of[11,15,19,23])bx(x,0,12,1.4,3,15,0x2e3136,1,M.metal);for(const x of[11,15,19,23])gl(x,3,12,.2,.1,13,0x35e8ff,0);
 wallG(26,.6,26,DD-.6,5,12,6,3.2);door('s',26,12,'z',6,3.2,{fl:1});term('s',8,3.4,'Uma estante se desloca ao leste.',{col:0xffb22e});loot(28.2,8,0,2);chest(28.2,16,0,150);mon('ceifador',14,3)}});
D('Reator Morto',0,30,30,S=>{with(S){gbase(7);wall(13,10,23,10,7);wall(13,20,23,20,7);wall(13,10,13,20,7);wallG(23,10,23,20,7,15,3.4,3.4);wall(13,10,13,20,7);door('core',23,15,'z',3.4,3.4,{fl:1});
 cylS(18,15,2,5,0x2a2c30,0x35e8ff);for(const[n,x,z]of[['l1',8.4,2],['l2',28,2],['l3',8.4,28],['l4',28,28]])lever(n,x,z);all('core',['l1','l2','l3','l4']);
 chest(20.4,13,0,320,'core');loot(20.4,17,0,3,'core');mon('ceifador',10,14);mon('ceifador',26,14)}});
D('Câmara de Pistões',0,30,16,S=>{with(S){gbase(5);for(let i=0;i<4;i++)pist(11+i*4.4,8,1.6,14.2,4.6,4,i*1.3);gl(9,3,8,.2,.2,14,0xff3a2f,0);gl(29,3,8,.2,.2,14,0x7dff6a,0);chest(27.6,8,0,240);loot(27.6,3,0,2)}});
D('Ponte Retrátil',0,34,22,S=>{with(S){gbase(8,{open:1});stairs(7,11,'x',1,8,.4,.9,4);slab(14.4,1.2,16.4,20.8,3.2,.5);slab(24,1.2,32.8,20.8,3.2,.5);
 bridge('br',20,11,8,4,3.2);term('br',15.4,5,'A ponte se estende.',{y:3.2,col:0x35e8ff});
 chest(30,6,3.2,250);loot(30,16,3.2,2);mon('sabujo',20,4);mon('sabujo',20,18)}});
D('Laboratório Úmido',0,28,24,S=>{with(S){gbase(5);for(let i=0;i<4;i++)cylS(11+i*4.2,5,1.3,3.6,0x2a3a40,0x35e8ff);for(let i=0;i<4;i++)cylS(11+i*4.2,19,1.3,3.6,0x2a3a40,0x7dff6a);
 wallG(24,.6,24,DD-.6,5,12,3.2,3.2);door('cab',24,12,'z',3.2,3.2);term('cab',8,12,'Armário refrigerado liberado.',{col:0x7dff6a});trap(0,0,0,['verme','verme'],'cab');chest(26.4,8,0,190,'cab');loot(26.4,16,0,2,'cab')}});
D('Observatório',0,24,24,S=>{with(S){gbase(9);cylS(15,12,2.2,3.4,0x2a2c30,0xffb22e);slab(7.2,1.5,12,11,5,.5);lift(9.6,12.8,3.6,3.6,0,5);
 wallG(19,16,23.4,16,5,21,3,3.2);wall(19,16,19,23.4,5);door('cap',21,16,'x',3,3.2);lever('cap',9.6,3,{y:5,msg:'Uma câmara se abre ao sudeste.'});chest(21.5,20,0,230,'cap');loot(21,19,0,2,'cap');mon('arraia',17,18)}});
D('Carceragem',0,32,22,S=>{with(S){gbase(5);for(let i=0;i<5;i++){const x0=7+i*4.6;wall(x0,.6,x0,6.4,5);}wall(30,.6,30,6.4,5);for(let i=0;i<5;i++){const xc=9.3+i*4.6;wallG(x0g(i),6.4,x0g(i)+4.6,6.4,5,xc,2.4,3);door('c'+i,xc,6.4,'x',2.4,3,{fl:1})}
 function x0g(i){return 7+i*4.6}lever('c0',9,17);for(let i=1;i<5;i++)all('c'+i,['c0']);lk('c0');mon('aranha',9.3,3);mon('aranha',27.7,3);loot(18.5,3,0,2);chest(23.1,3,0,150)}});
D('Armazém de Contêineres',0,34,28,S=>{with(S){gbase(7,{open:1});const cs=[[14,5],[21,5],[28,5],[17,11],[24,11],[11,17],[19,17],[27,17],[15,23],[22,23]];for(const[x,z]of cs){bx(x,0,z,5,2.6,2.4,pick([0x5a3a2a,0x3a4a5a,0x4a5a3a,0x62422e]),1,M.metal);if(rr()<.4)bx(x,2.6,z,5,2.6,2.4,pick(RUS),1,M.metal)}
 wallG(31,.6,31,DD-.6,7,14,5,4);door('cs',31,14,'z',5,4);lever('cs',9.5,25.5);loot(33,8,0,2);chest(33,20,0,200);mon('sabujo',20,14);mon('sabujo',26,22)}});
D('Fornalha',0,26,26,S=>{with(S){gbase(7);bx(15,0,13,6,3.4,8,0x3a2420,1,M.metal);cylS(15,13,1.4,12,0x2a2c30,0xff6a22);gl(12,1,13,.15,1.6,6,0xff6a22,6);gl(18,1,13,.15,1.6,6,0xff6a22,6);
 term('a',9,4,'Válvula A aberta.',{col:0xffb22e});term('b',9,22,'Válvula B aberta.',{col:0xffb22e});all('x',['a','b']);wallG(23,.6,23,DD-.6,7,13,3.2,3.2);door('x',23,13,'z',3.2,3.2,{fl:1});chest(24.6,9,0,220,'x');loot(24.6,17,0,2,'x');mon('ceifador',19,6)}});
D('Sala do Trono',0,30,20,S=>{with(S){gbase(6);for(const x of[11,15,19,23])for(const z of[7,15])bx(x,0,z,1.2,6,1.2,0x3a3d44,1,M.plain);
 bx(27.5,0,11,5,.6,10,0x2e3136,1,M.metal);bx(28.4,.6,11,2,1.2,2.4,0x5a2a2c,1,M.metal);bx(29,1.8,11,.8,2.2,2.4,0x2a2c30,1,M.metal);mon('ceifador',25,6);mon('ceifador',25,16);
 wallG(7,3.6,29.4,3.6,6,19,3,3.2);door('side',19,3.6,'x',3,3.2,{fl:1});lever('side',28.6,17.6,{msg:'Uma passagem se abre ao norte.'});chest(12,2,0,280,'side');loot(24,2,0,3,'side')}});
D('Hangar',0,36,28,S=>{with(S){gbase(7);bx(15,0,14,10,1.4,5,RUSC,1,M.metal);bx(17,1.4,14,4,1.2,3.4,0x3a3d44,1,M.metal);gl(10,.8,11.4,.2,.3,.2,0xff3a2f,4);
 wallG(31,.6,31,DD-.6,7,14,10,6);door('h',31,14,'z',10,6);term('h',9,5,'Portão do hangar abrindo.');loot(33.6,8,0,2);chest(33.6,20,0,270);mon('ceifador',34,14);mon('sabujo',16,5)}});
D('Sala de Servidores',0,28,24,S=>{with(S){gbase(5);for(let i=0;i<5;i++){const x=10+i*2.8;if(i!=2){bx(x,0,7,1.2,3.2,5,0x2a2c30,1,M.metal);bx(x,0,17,1.2,3.2,5,0x2a2c30,1,M.metal);gl(x+.7,1,7,.1,2,4,0x35e8ff,0);gl(x+.7,1,17,.1,2,4,0x7dff6a,0)}}
 term('a',8,2.6,'Nó A sincronizado.',{col:0x35e8ff});term('b',18,21.6,'Nó B sincronizado.',{col:0x35e8ff});term('c',26,2.6,'Nó C sincronizado.',{col:0x35e8ff});all('v',['a','b','c']);
 wall(23,9,27.4,9,5);wall(23,15,27.4,15,5);wallG(23,9,23,15,5,12,3,3.2);door('v',23,12,'z',3,3.2,{fl:1});chest(26,11,0,240,'v');loot(26,13.4,0,2,'v');mon('verme',16,12)}});
D('Mercado Morto',0,32,28,S=>{with(S){gbase(5,{open:1});for(let i=0;i<6;i++){const x=11+(i%3)*5.5,z=i<3?5:23;bx(x,0,z,3.4,1,1.6,0x5a4228,1,M.plain);bx(x-1.4,0,z-.6,.2,2.6,.2,0x2a2c30,0,M.metal);bx(x+1.4,0,z-.6,.2,2.6,.2,0x2a2c30,0,M.metal);bx(x,2.6,z,3.8,.15,2.4,pick(RUS),0,M.plain)}
 wall(27,8,31.4,8,5);wall(27,20,31.4,20,5);wallG(27,8,27,20,5,14,3.4,3.2);door('m',27,14,'z',3.4,3.2,{fl:1});lever('m',10.4,26.6,{msg:'Algo se mexe no fundo do mercado.'});loot(29.6,11,0,2);chest(29.6,17,0,230);mon('ceifador',19,14)}});
D('Poço Sem Energia',0,24,24,S=>{with(S){gbase(8,{open:1});lever('p1',20,3);lever('p2',20,21);all('pw',['p1','p2']);lift(15,12,4,4,0,6.6,'pw');slab(7.2,1.5,13,22.5,6.6,.5);
 chest(9,12,6.6,260);loot(9,6,6.6,2);mon('arraia',18,16)}});
D('Estufa Morta',0,30,22,S=>{with(S){gbase(5);for(let i=0;i<4;i++){bx(12+i*3.8,0,4,2.4,.9,1.2,0x2a3a2a,1,M.plain);bx(12+i*3.8,0,18,2.4,.9,1.2,0x2a3a2a,1,M.plain);gl(12+i*3.8,.9,4,2,.15,.2,0x4f7a3a,0)}
 for(let i=0;i<9;i++)gl(7.3+i*2.7,.3,.9,1.6,3.4,.1,0x1f5560,0);wallG(26,.6,26,DD-.6,5,11,3.2,3.2);door('g',26,11,'z',3.2,3.2,{fl:1});term('g',8.4,3.2,'O casulo da estufa se abre.',{col:0x7dff6a});trap(0,0,0,['aranha','aranha','aranha'],'g');chest(28,6,0,200,'g');loot(28,16,0,2,'g')}});
D('Túnel de Cabos',0,38,12,S=>{with(S){gbase(4.6);for(let i=0;i<10;i++){cab(9+i*3,.2,1.9,4.2);cab(9+i*3,.2,10.1,4.2)}for(const[x,n,z]of[[17,'a',1.8],[25,'b',10.2],[32,'c',1.8]]){wallG(x,.6,x,DD-.6,4.6,6,3.2,3.2);door(n,x,6,'z',3.2,3.2);lever(n,x-2,z)}
 trap(22,6,4,['sabujo','verme']);chest(35.6,6,0,210);loot(35.6,3,0,2)}});
D('Anfiteatro',0,32,28,S=>{with(S){gbase(7,{open:1});for(let i=0;i<4;i++)bx(9+i*2,0,14,1.6,.4*(i+1),20,0x3a3d44,1,M.plain);bx(22,0,14,8,1.2,16,0x2e3136,1,M.metal);stairs(16.2,14,'x',1,3,.4,.6,4);
 wallG(27,.6,27,DD-.6,7,14,3.2,3.2);door('ld',27,14,'z',3.2,3.2,{fl:1});term('ld',23,14,'A coxia do palco se abre.',{y:1.2,col:0xffb22e});chest(29.6,5,0,240,'ld');loot(29.6,22,0,2,'ld');mon('ceifador',16,8);mon('sabujo',17,20)}});
D('Garagem de Hover',0,34,22,S=>{with(S){gbase(5);for(let i=0;i<4;i++){const x0=7+i*6.4;wall(x0,.6,x0,6.4,5);const xc=x0+3.2;wallG(x0,6.4,x0+6.4,6.4,5,xc,3.6,3.2);door('b'+i,xc,6.4,'x',3.6,3.2,{fl:1});lever('b'+i,xc,9.2)}
 bx(14,0,15,4,.8,2,RUSC,1,M.metal);bx(26,0,16,4,.8,2,RUSC,1,M.metal);loot(10.4,3,0,2);mon('sabujo',16.6,3);mon('sabujo',16.6,4.6);chest(30.4,3,0,200);mon('ceifador',23.4,3)}});
D('Câmara Frigorífica',0,26,22,S=>{with(S){gbase(5);for(let i=0;i<6;i++){bx(9+i*2.8,0,1.8,2.2,2.4,1.2,0x3a5a6a,1,M.metal);}for(let i=0;i<6;i++)chest(9+i*2.8,3.2,0,60+i*20);
 for(const z of[8,14])bx(17,0,z,10,3,1.2,0x2e3a44,1,M.metal);gl(17,3,11,10,.1,.2,0x35e8ff,4);mon('verme',20,17);loot(22,18,0,1)}});
D('Ninho',0,28,28,S=>{with(S){gbase(6,{open:1,lock:1});for(const[x,z,r,h]of[[12,5,2.2,4],[20,7,1.8,3],[12,21,2.4,4.4],[21,22,2,3.4],[16,14,1.5,2.6],[25,14,1.8,3]])cylS(x,z,r,h,pick([0x5a2a2c,0x3a2a3a,0x6e6a60]),0);
 trap(18,14,6,['sabujo','sabujo','sabujo']);chest(26,22,0,260);loot(26,5,0,2);mon('aranha',24,18)}});
D('Mausoléu',0,28,24,S=>{with(S){gbase(5);for(const z of[5,19])for(let i=0;i<4;i++)bx(10+i*3.2,0,z,1.4,.9,3.4,0x6e6a60,1,M.plain);bx(17,0,12,1.6,2.6,1.6,0x2a2c30,1,M.metal);term('mv',17,14,'A estela estremece. Algo desperta.',{col:0xffb22e});trap(0,0,0,['ceifador'],'mv');
 wall(23,8,27.4,8,5);wall(23,16,27.4,16,5);wallG(23,8,23,16,5,12,3,3.2);door('mv',23,12,'z',3,3.2,{fl:1});chest(26,12,0,230,'mv');loot(26,14.6,0,2,'mv')}});
D('Sala das Engrenagens',0,30,24,S=>{with(S){gbase(7);rot(14,4.6,8,12,.9,0x6a6e74);rot(14,4.6,17,12,-.7,0x5a3a2a);rot(23,4.6,12,10,1.1,0x6a6e74);bx(8,0,12,1,2.6,1,0x2a2c30,1,M.metal);
 wallG(27,.6,27,DD-.6,7,12,3.2,3.2);door('gg',27,12,'z',3.2,3.2,{fl:1});lever('gg',8,20,{msg:'As engrenagens soltam a trava.'});chest(28.8,7,0,220,'gg');loot(28.8,17,0,2,'gg');mon('sabujo',18,12)}});
D('Posto Avançado',0,30,26,S=>{with(S){bxa(17,0,13,26,Yb,26,0x3a3d44,1,M.plain);for(let i=0;i<4;i++)bxa(.5+i,0,13,1,(i+1)*.4,4.4,0x55585f,1,M.metal);
 wall(6,.6,29,.6,1.4);wall(6,25.4,29,25.4,1.4);wall(29,.6,29,25.4,1.4);wallG(6,.6,6,25.4,1.4,13,4,1.4);door('gate',6,13,'z',4,2.8,{auto:1});
 for(const[x,z]of[[10,4],[14,4],[10,8],[14,8]])bx(x,0,z,.6,6,.6,0x2a2c30,1,M.metal);slab(8.7,2.7,15.3,9.3,6,.4);stairs(24.4,6,'x',-1,13,.46,.7,2.4);
 lever('cab',12,6,{y:6,label:'E: puxar alavanca da torre',msg:'A cabana ao leste destrava.'});wall(21,11,28,11,5);wall(21,19,28,19,5);wall(28,11,28,19,5);wallG(21,11,21,19,5,15,3,3.2);roof(21,11,28,19,5);door('cab',21,15,'z',3,3.2,{fl:1});
 chest(26,13,0,250,'cab');loot(26,17,0,3,'cab');mon('ceifador',17,19);mon('sabujo',12,20)}});
})();
