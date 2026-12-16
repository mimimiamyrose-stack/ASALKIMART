/* MEGASTRUCTURE · integração: estado, salvamento, loop, chuva, céu, fluxo de jogo */
(()=>{
const C=CITY,KEY='mega_city_v1',TAU=Math.PI*2;
const fresh=()=>({v:1,seed:(Math.random()*2147483647)|0,lvl:1,xp:0,sp:0,skills:{},q:{active:[],done:{}},flags:{},expl:{},bn:{},cuts:{},act:1,tr:null,pos:null,bed:null,played:0,hp:0,end:0});
C.S=fresh();C.wanted=0;C.rain=.7;
C.hasSave=()=>{try{return !!localStorage.getItem(KEY)}catch(e){return false}};
C.save=q=>{if(!C.S||!C.ready||typeof started=='undefined'||!started)return;const S=C.S;if(!C.dying&&!C.cin){S.pos={x:P.x,y:Math.max(0,P.y),z:P.z,yaw};S.hp=P.hp}S.drox=drox;S.inv=inv.slice();S.cur=cur;S.arm=arm;S.kills=kills;S.stN={dmg:st.dmg,hp:st.hp,res:st.res};try{localStorage.setItem(KEY,JSON.stringify(S));save()}catch(e){}};
function load(){try{const S=JSON.parse(localStorage.getItem(KEY));if(S&&S.v==1){C.S=Object.assign(fresh(),S);return true}}catch(e){}return false}
function newState(){C.S=fresh();try{localStorage.removeItem('mega_save')}catch(e){}inv.splice(0,inv.length,0);cur=0;drox=25;kills=0;opened=0;st.dmg=st.hp=st.res=0;try{setArm(0)}catch(e){}C.looted={};C.wanted=0}
C.homeButtons=()=>{const g=$('go'),n=$('newg');if(!g)return;const sv=started||C.hasSave();g.textContent=sv?'CONTINUAR':'JOGAR';n.style.display=sv?'':'none';if(!sv)g.dataset.new=1;else delete g.dataset.new};
/* ---- início / continuação ---- */
C.begin=mode=>{SFX.init();
 if(started&&mode=='continue'){C.fmenu(0);SFX.music(C.musicFor());play();return}
 if(!C.hasSave())mode='new';
 if(mode=='new'&&C.hasSave()&&!confirm('Começar um NOVO JOGO apaga o progresso salvo. Continuar?'))return;
 ov.style.display='none';
 C.loading(()=>{C.init(()=>{if(mode=='new'){newState()}else{if(!load())newState();inv.length||inv.push(0);}C.startWorld(mode)})},5000);
 C.init(()=>{})};
C.init=cb=>{if(C.ready){cb&&cb();return}if(C.initing){C.initQ=C.initQ||[];cb&&C.initQ.push(cb);return}C.initing=1;C.initQ=[cb];C.mats();C.buildPool(26,p=>{if(p>=1){C.ready=1;C.initing=0;for(const f of C.initQ)f&&f();C.initQ=[]}})};
C.startWorld=mode=>{const S=C.S;C.seedSet=1;C.seed=20260101;try{C.voiceOn=localStorage.getItem('mega_voz')!='0'}catch(e){}
 for(const[k,c]of ch){C.free(c);sc.remove(c.g)}ch.clear();NC.length=0;lcx=lcz=NaN;pl=1;C.drv=null;C.left.length=0;
 C.applySkills();C.hudInit();sc.traverse(l=>{if(l.isHemisphereLight){l.intensity=.5;l.color.set(0x7f93a4);l.groundColor.set(0x1c1a18)}else if(l.isDirectionalLight){l.intensity=.3;l.color.set(0x7a90b0)}else if(l.isPointLight&&l.distance>0&&l.distance<=60){l.intensity=1.6;l.distance=60;l.color.set(0xffd9a8)}});
 const L=C.lm('rodov');let sp=S.pos;if(mode=='new'||!sp)sp={x:L.x-6,y:0,z:L.z-4,yaw:0};
 P.x=sp.x;P.y=sp.y||0;P.z=sp.z;P.vy=0;yaw=sp.yaw||0;pitch=0;vx=vz=0;started=false;play();P.hp=mode=='new'?MH():Math.max(20,S.hp||MH());lh=P.hp;
 SFX.music('dark');SFX.rain(C.rain);
 if(mode=='new'){S.q.active=[];S.q.done={};setTimeout(()=>C.Q.start(C.Q.MAIN[0]),600)}
 else{const a=S.q.active;for(const x of a){const q=C.Q.get(x.id);if(q&&q.bico)C.Q.tmp=C.Q.tmp||{}}/* bicos regenerados sob demanda */ for(let i=a.length-1;i>=0;i--){if(typeof a[i].id!='number'&&!(C.Q.tmp&&C.Q.tmp[a[i].id])){const g=String(a[i].id).split(':');const n={id:g[1]};const sv=S.bn[g[1]];S.bn[g[1]]=+g[2];const q=C.Q.makeBico(n);S.bn[g[1]]=sv;if(q){C.Q.tmp=C.Q.tmp||{};C.Q.tmp[q.id]=q}else a.splice(i,1)}}
  C.toast('Bem-vindo de volta','Nível '+S.lvl+' · '+C.areaName(Math.floor(P.x/44),Math.floor(P.z/44)))}
 try{unlock('go')}catch(e){}};
/* ---- chuva e teto da megaestrutura ---- */
let rainL=null,sky=null,rpos=null;const RN_=sc?0:0;
function mkRain(){const N=C.mob()?420:800;rpos=new Float32Array(N*6);for(let i=0;i<N;i++){const x=(Math.random()-.5)*60,y=Math.random()*34,z=(Math.random()-.5)*60;rpos.set([x,y,z,x,y-.9,z],i*6)}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(rpos,3));rainL=new T.LineSegments(g,new T.LineBasicMaterial({color:0x9bb8c8,transparent:true,opacity:.38,depthWrite:false}));rainL.frustumCulled=false;rainL.userData.keep=1;sc.add(rainL)}
C.rainFollow=pos=>{if(!rainL)mkRain();rainL.position.set(pos.x,pos.y-12,pos.z)};
function rainStep(dt){if(!rainL)mkRain();const a=rpos,k=C.rain>.08&&!C.inside&&!C.cin?1:0;rainL.visible=!!k||!!C.cin;if(!rainL.visible)return;rainL.material.opacity=.15+.3*C.rain;for(let i=0;i<a.length;i+=6){a[i+1]-=dt*30;a[i+4]-=dt*30;if(a[i+1]<-6){const y=30+Math.random()*6;a[i+1]=y;a[i+4]=y-.9}}rainL.geometry.attributes.position.needsUpdate=true;rainL.position.set(cam.position.x,cam.position.y-12,cam.position.z)}
function mkSky(){sky=new T.Group();const m=new T.MeshBasicMaterial({color:0x0b0d11}),b=new T.MeshBasicMaterial({color:0x14171c}),pl=new T.Mesh(new T.PlaneGeometry(1400,1400),m);pl.rotation.x=Math.PI/2;pl.position.y=175;sky.add(pl);const G=new T.BoxGeometry(1400,8,10),G2=new T.BoxGeometry(10,8,1400);for(let i=-11;i<=11;i++){const a=new T.Mesh(G,b);a.position.set(0,171,i*60);sky.add(a);const c=new T.Mesh(G2,b);c.position.set(i*60,171,0);sky.add(c)}
 const lg=new T.MeshBasicMaterial({color:0x3a6a80}),LG=new T.BoxGeometry(2,1,2);for(let i=0;i<60;i++){const l=new T.Mesh(LG,lg);l.position.set((Math.random()-.5)*1200,168,(Math.random()-.5)*1200);sky.add(l)}sky.traverse(o=>{if(o.geometry)o.userData.keep=1});sc.add(sky)}
/* ---- helpers de estado do mundo ---- */
C.areaHere=()=>{const c=ch.get(Math.floor(P.x/44)+','+0+','+Math.floor(P.z/44));return c?c.name.split(' · ')[0]:'aqui'};
C.inside=null;
function whereAmI(){C.inside=null;if(P.y>7)return;for(const c of NC){if(!c.rects)continue;for(const L of c.rects){const r=L.rect,x0=c.ox+r[0],z0=c.oz+r[1],x1=c.ox+r[2],z1=c.oz+r[3];if(P.x>x0+.4&&P.x<x1-.4&&P.z>z0+.4&&P.z<z1-.4){const lm=c.P.lm&&L.name==c.P.lm.n?c.P.lm.id:null;C.inside={lm,kind:L.kind,name:L.name,L};return}}}}
C.surf=()=>{if(C.inside)return C.inside.kind=='factory'||C.inside.kind=='warehouse'||C.inside.kind=='precinct'||C.inside.kind=='citadel'?'metal':'wood';if(P.y>3)return'metal';if(C.rain>.5&&Math.random()<.3)return'water';const c=ch.get(Math.floor(P.x/44)+',0,'+Math.floor(P.z/44));return c&&c.P&&c.P.d=='industrial'?'metal':'c'};
C.musicFor=()=>{for(const c of NC)for(const e of c.en)if(e.ag&&e.hp>0&&Math.hypot(e.x-P.x,e.z-P.z)<45)return'tense';return'dark'};
C.aggroK=e=>1-.08*(C.S.skills.furtivo||0);
C.hostile=e=>{if(C.wanted>0||e.prov)return true;if(e.guard&&P.x>e.guard[0]&&P.x<e.guard[2]&&P.z>e.guard[1]&&P.z<e.guard[3])return true;return false};
C.addWanted=n=>{C.wanted=0};
C.onKill=e=>{C.S.stats=C.S.stats||{};const xp=Math.round((e.xp||12)*(1+(C.S.act-1)*.15));C.xp(xp,e.kind?(C.KINDS[e.kind]||{}).n:'robô');C.Q.event('kill',{kind:e.kind,x:e.x,z:e.z});SFX.robDie();if(e.pol){C.addWanted(1)}if(Math.random()<.02*(C.S.skills.sorte||0)+.0)drox+=15;
 try{if(kills>=1)unlock('k1');if(kills>=25)unlock('k25')}catch(er){}};
C.sleep=(id,name)=>{if(C.dying||C.sleeping)return;C.sleeping=1;C.fadeTo(1,1200,'');SFX.sleep();setTimeout(()=>{P.hp=MH();const S=C.S;S.bed={id,name,x:P.x,z:P.z};C.wanted=0;for(const c of NC)for(const e of c.en)e.ag=0;C.Q.event('sleep');C.save();C.toast('Progresso salvo','Cama: '+name);try{unlock('sl')}catch(e){}C.fadeTo(0,1600)},1900);setTimeout(()=>{C.sleeping=0},3600)};
C.heal=(cost,loud)=>{if(drox<cost){SFX.deny();return false}drox-=cost;P.hp=MH();SFX.buy();if(!loud)C.note('Tratamento concluído',2500);return true};
C.die=()=>{if(C.dying)return;C.dying=1;if(C.drv)C.exitCar();SFX.die();SFX.music('sad');C.fadeTo(1,1800,'VOCÊ CAIU');for(const k in K)K[k]=0;
 setTimeout(()=>{const S=C.S,lost=Math.floor(drox*.1);drox-=lost;let b=S.bed,x,z;if(b){x=b.x;z=b.z}else{const L=C.lm('rodov');x=L.x-6;z=L.z-4}P.x=x;P.z=z;P.y=0;P.vy=0;P.hp=MH();C.wanted=0;vx=vz=0;for(const c of NC)for(const e of c.en)e.ag=0;C.toast('Você acordou','Perdeu '+lost+' drox'+(b?' · cama: '+b.name:''));SFX.music('dark');C.fadeTo(0,1800);C.dying=0;C.save()},2600)};
/* ---- interação (E) ---- */
function nearest(){let best=null,bd=1e9;const add=(type,o,x,z,r,label)=>{const d=Math.hypot(x-P.x,z-P.z);if(d<r&&d<bd){bd=d;best={type,o,label}}};
 if(C.drv)return{type:'exit',label:'E: sair do carro'};
 for(const c of NC){for(const n of c.np)if(n.alive!==false&&n.state!='beaten'&&n.state!='down'&&Math.abs(P.y-0)<4)add('npc',n,n.x,n.z,3.2,'E: falar com '+n.def.name+' ('+n.def.role+')');else if(n.state=='beaten'&&n.alive!==false)add('npc',n,n.x,n.z,3,'E: ajudar '+n.def.name);
  for(const it of c.it)if(!it.hide&&Math.abs((it.y||0)+0-P.y)<4.2)add('it',it,it.x,it.z,it.r,it.label)}
 const car=C.nearCar();if(car)add('car',car,car.x,car.z,3.6,'E: entrar no carro '+(car.kind=='hover'?'(hover)':'(velho)'));return best}
C.hint=()=>{if(C.dlg||C.cin)return'';const n=nearest();return n?(touch?n.label.replace('E: ','USAR: '):n.label):''};
const oUse=use;
use=()=>{if(C.dlg||C.cin||C.sleeping||C.dying)return;const n=nearest();if(!n)return oUse();
 if(n.type=='exit')return C.exitCar();if(n.type=='car')return C.enterCar(n.o);if(n.type=='it'){SFX.click();return n.o.fn(n.o)}
 if(n.type=='npc'){const v=n.o;if(v.state=='beaten'){v.state='idle';v.hits=0;v.rel=(v.rel||0)+2;C.xp(6,'ajudou');C.note('Você ajudou '+v.def.name,2500)}return C.talk(v)}};
talk=n=>C.talk(n);
/* ---- tick principal ---- */
let tMap=0,tQ=0,tSave=0,lastDist='',prevHp=100,tHurt=0,tHB=0,tAmb=0,tHud=0,lastIn=null,musT=0,wT=0,ascT=0;
C.tick=(t,dt)=>{if(!C.ready||!started||C.cin)return;const S=C.S;S.played+=dt;
 C.mats();if(!sky)mkSky();sky.position.set(Math.round(P.x/60)*60,0,Math.round(P.z/60)*60);
 if(C.rain>0)rainStep(dt);else if(rainL)rainL.visible=false;
 C.rainT=(C.rainT||0)-dt;if(C.rainT<=0){C.rainT=40+Math.random()*80;C.rain=Math.random()<.35?0.05+Math.random()*.2:.45+Math.random()*.55;SFX.rain(C.rain)}
 if(C.drv)C.driveTick(dt,t);else{wp.style.visibility='';CHR.g.visible=!!cam3}
 /* carros deixados na rua entram nas colisões */
  whereAmI();const ins=C.inside?C.inside.name||C.inside.kind:null;if(ins!==lastIn){if(ins||lastIn)SFX.door();if(ins)C.areaTitle(C.inside.name||'Interior');lastIn=ins}
 /* ambiente sonoro */
 const c0=ch.get(Math.floor(P.x/44)+',0,'+Math.floor(P.z/44));if(c0&&c0.P){const d=c0.P.d;SFX.setZone(d=='resid'||d=='tower'||d=='hotel'?'street':d,!!C.inside,C.rain);if(c0!==C.lastCh){C.lastCh=c0;if(!C.inside)C.areaTitle(c0.name)}}
 SFX.ambUpdate(dt);
 tAmb-=dt;if(tAmb<=0){tAmb=1.5;const m=C.musicFor();if(m!=C.curMus&&!C.dying){C.curMus=m;SFX.music(m)}}
 /* mapa explorado */
 tMap-=dt;if(tMap<=0){tMap=.35;for(let dx=-3;dx<=3;dx++)for(let dz=-3;dz<=3;dz++){const wx=P.x+dx*11,wz=P.z+dz*11;if(dx*dx+dz*dz>10)continue;const cx=Math.floor(wx/44),cz=Math.floor(wz/44),sx=Math.floor((wx-cx*44)/11),sz=Math.floor((wz-cz*44)/11),k=cx+','+cz;S.expl[k]=(S.expl[k]||0)|(1<<(sz*4+sx))}}
 /* robôs: comportamento ocioso e alerta */
 for(const c of NC)for(const e of c.en){if(e.hp<=0)continue;if(!e.ag)C.robIdle(e,dt,t,c);else if(!e.al){e.al=1;if(Math.hypot(e.x-P.x,e.z-P.z)<45)SFX.alert();if(e.pol)C.addWanted(1)}if(e.ag&&e.pol&&e.hl&&e.hp<e.hl){C.addWanted(1)}}
 if(C.wanted>0){C.wantedT-=dt;let any=0;for(const c of NC)for(const e of c.en)if(e.ag&&e.pol)any=1;if(any)C.wantedT=Math.max(C.wantedT,12);if(C.wantedT<=0){C.wanted=0;C.toast('Você sumiu de vista','Procurado: 0')}}
 /* dano ao jogador: som */
 if(P.hp<prevHp-.5&&t>tHurt){tHurt=t+.35;SFX.hurt()}prevHp=P.hp;if(P.hp<MH()*.28&&P.hp>0&&t>tHB){tHB=t+.85;SFX.heart()}
 /* missões */
 tQ-=dt;if(tQ<=0){tQ=.2;C.Q.tick(.2)}
 tHud-=dt;if(tHud<=0){tHud=.2;C.hudTick();if(C.menuOpen)C.fmRefresh()}
 /* atualiza hp cap e salvar periodicamente */
 tSave-=dt;if(tSave<=0){tSave=25;C.save()}
 try{if(S.lvl>=5)unlock('lv5');if(S.lvl>=15)unlock('lv15');if(drox>=500)unlock('rich');if(C.drv)unlock('drv')}catch(e){}
};
/* ---- salvar ao sair ---- */
const bye=()=>{try{C.save()}catch(e){}};addEventListener('pagehide',bye);addEventListener('beforeunload',bye);document.addEventListener('visibilitychange',()=>{if(document.hidden)bye()});document.addEventListener('pause',bye,false);
try{if(window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App){Capacitor.Plugins.App.addListener('pause',bye);Capacitor.Plugins.App.addListener('appStateChange',s=>{if(!s.isActive)bye()})}}catch(e){}
/* ---- loop: cutscenes ---- */
const oLoop=loop;loop=()=>{if(C.cin){requestAnimationFrame(loop);const n=performance.now()/1000,d=Math.min(.05,n-lt);lt=n;try{C.cutFrame(d)}catch(e){console.error(e);C.cutEnd()}return}oLoop()};
/* ---- ESC / bloqueio do ponteiro: menu flutuante sem pausar ---- */
if(!touch)document.addEventListener('pointerlockchange',()=>{if(document.pointerLockElement){if(C.menuOpen)C.fmenu(0);return}if(on&&!chatOpen&&!C.cin&&!C.dlg&&SHP.style.display!='block'&&started&&!C.dying)C.fmenu(1)});
try{screen('home')}catch(e){}
})();
