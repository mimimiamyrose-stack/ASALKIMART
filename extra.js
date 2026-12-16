/* MEGASTRUCTURE - adições */
const KV=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const E=(css,txt,p=document.body)=>{const d=document.createElement('div');d.style.cssText=css;d.textContent=txt||'';p.appendChild(d);return d};
const mesh=(p,m,x,y,z,sx,sy,sz,G=BG)=>{const o=new T.Mesh(G,typeof m=='number'?mat(m):m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);p.add(o);return o};
const glow=c=>new T.MeshBasicMaterial({color:c});
sc.fog.density=.0065;sc.fog.color.set(0x0d1217);sc.background.set(0x0d1217);

/* HUD pequeno no canto de baixo */
const oDef=defPos,oCfg=applyCfg;
const small=()=>Math.min(1,innerHeight/620);
defPos=k=>{if(k!='hero'&&k!='stat')return oDef(k);const hw=52*CFG.heroSize*CFG.hud,x0=touch?128*CFG.joySize+44:18,H=innerHeight;
 return k=='hero'?[x0+hw/2,H-hw*.8-H*.06]:[x0+hw+55,H-34-H*.06]};
applyCfg=()=>{oCfg();const s=CFG.scale;hero.style.width=52*CFG.heroSize*CFG.hud*(s.hero||1)+'px';hero.style.height=83*CFG.heroSize*CFG.hud*(s.hero||1)+'px';
 stat.style.transform='translate(-50%,-50%) scale('+CFG.hud*(s.stat||1)*(.6+.2*small())+')';hero.style.opacity=stat.style.opacity=.72;resizeHero()};
if(!CFG.v2){delete CFG.pos.hero;delete CFG.pos.stat;CFG.v2=1;saveCfg()}

/* homem / mulher + NPCs bonitos */
let MALE=0;const oSan=sanitLook,oDress=dressDoll,oRoupa=roupa;
sanitLook=l=>Object.assign(oSan(l),{sexo:l&&l.sexo=='m'?'m':'f'});
try{LOOK.sexo=JSON.parse(KV(LOOK_KEY)).sexo||'f'}catch(e){LOOK.sexo='f'}
roupa=(d,w,A_,tor,hip,legs,arms)=>{if(!MALE)return oRoupa(d,w,A_,tor,hip,legs,arms);const[A,B,C]=TEMAS[w.i/10|0];
 A_(tor,QC,B,0,1.2,0,.13,.44,.09);A_(tor,QS,A,0,1.39,0,.205,.085,.11);for(const s of[-1,1])A_(tor,QB,A,s*.1,1.19,0,.09,.42,.21);
 A_(hip,QC,0x25222c,0,.97,0,.135,.13,.095);A_(hip,QB,C,0,1.01,0,.27,.035,.19);
 for(const[l,k]of legs){A_(l,QC,0x2c2935,0,-.22,0,.082,.46,.082);A_(k,QC,0x2c2935,0,-.19,0,.068,.4,.068)}
 for(const[a,e]of arms){A_(a,QC,A,0,-.13,0,.06,.3,.06);A_(e,QC,A,0,-.12,0,.05,.25,.05)}
 if(/mago|gotico|kimono/.test(w.t))A_(hip,skirtG(.6),A,0,.74,.02,.23,.55,.16)};
dressDoll=(d,l)=>{MALE=l.sexo=='m';oDress(d,MALE?Object.assign({},l,{meia:{t:'nada',i:0}}):l);if(MALE)for(const s of[-1,1])add(d.HG,QB,0x241a18,s*.075,.055,-.208,.08,.016,.012,0,0,s*.12);MALE=0};
const oWd=buildWd;buildWd=()=>{oWd();for(const[v,n]of[['m','♂ Homem'],['f','♀ Mulher']]){const b=chip($('wdtabs'),n,LOOK.sexo==v,()=>{LOOK.sexo=v;if(v=='m')LOOK.cabelo={t:'curto',i:LOOK.cabelo.i};changed();buildWd()});$('wdtabs').prepend(b)}};
mkNPC2=()=>{const r=n=>Math.random()*n|0,d=mkDoll(),g=new T.Group(),ks=Object.keys(ARM.roupa.tipos),m=r(2);
 dressDoll(d,sanitLook({sexo:m?'m':'f',cabelo:{t:m?'curto':'chanel',i:r(100)},roupa:{t:ks[r(ks.length)],i:r(100)},meia:{t:'calca',i:20},sapato:{t:'bota',i:r(100)},corCabelo:['#2b1d18','#7a4a2a','#e8c46a','#c0392b'][r(4)],pele:r(5)}));
 const gs=[];d.g.traverse(o=>{if(o.material&&o.material.map)o.userData.k=1;if(o.isGroup)gs.push(o)});gs.forEach(mrg);
 d.g.rotation.y=Math.PI;g.add(d.g);g.userData={L:[d.L,d.R],A:[d.AL,d.AR]};return g};
refreshDoll();ch.forEach(c=>sc.remove(c.g));ch.clear();lcx=NaN;

/* conquistas estilo Xbox */
const ACH={go:['Chegou ao Aterro','Comece a jogar'],k1:['Primeiro sangue','Destrua 1 robô'],k25:['Caçador de latas','Destrua 25 robôs'],m1:['Trabalhador','Conclua uma missão'],m10:['Veterano do Aterro','Conclua 10 missões'],sl:['Bom descanso','Durma numa cama de hotel'],drv:['Pé na tábua','Dirija um carro'],lv5:['Calejado','Chegue ao nível 5'],lv15:['Lenda local','Chegue ao nível 15'],rich:['Magnata de lata','Junte 500 drox'],hug:['Calor humano','Abrace alguém'],mp:['Não está só','Jogue com alguém']};
let got={};try{got=JSON.parse(KV('mega_ach'))||{}}catch(e){}
const queue=[];let busy=0;
function unlock(k){if(got[k])return;got[k]=Date.now();KV('mega_ach',JSON.stringify(got));queue.push(k);toast()}
function toast(){if(busy||!queue.length)return;busy=1;const k=queue.shift(),t=E('position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 14px);z-index:30;display:flex;gap:10px;align-items:center;background:#1f1f1ff2;color:#fff;border-radius:40px;padding:6px 22px 6px 6px;font:12px sans-serif;white-space:nowrap;pointer-events:none;box-shadow:0 4px 18px #000a');
 E('width:38px;height:38px;border-radius:50%;background:#107c10;display:flex;align-items:center;justify-content:center;font-size:20px','🏆',t);const x=E('line-height:1.4','',t);E('opacity:.7','Conquista desbloqueada',x);E('font-weight:bold;font-size:14px',ACH[k][0],x);
 t.animate([{transform:'translate(-50%,-90px) scale(.4)',opacity:0},{transform:'translate(-50%,0) scale(1.06)',opacity:1,offset:.1},{transform:'translate(-50%,0)',opacity:1,offset:.9},{transform:'translate(-50%,-90px)',opacity:0}],{duration:4200,fill:'forwards'});
 SFX.ach();setTimeout(()=>{t.remove();busy=0;toast()},4300)}
setInterval(()=>{if(!on)return;unlock('go');if(kills>0)unlock('k1');if(kills>24)unlock('k25');const d=Object.keys(CITY.S.q.done).length;if(d>=1)unlock('m1');if(d>=10)unlock('m10');if(typeof RM_!='undefined'&&Object.keys(RM_).length)unlock('mp')},700);

/* abraço, pontos azuis, táxi */
const hugB=E('position:fixed;left:50%;bottom:26%;transform:translateX(-50%);z-index:8;display:none;padding:12px 24px;border-radius:30px;background:#c2457acc;color:#fff;font:bold 14px monospace',touch?'ABRAÇAR':'Aperte P para abraçar');
let target=null,look=0,hugT={},last=performance.now();
function hug(a){hugT[a]=performance.now()+3000;hugT[myId]=hugT[a];unlock('hug');[392,523,659].forEach((f,i)=>setTimeout(()=>snd(f,.6,.1,'sine'),i*160));const h=E('position:fixed;left:50%;top:40%;z-index:9;font-size:52px;pointer-events:none','💗');h.animate([{opacity:1,transform:'translate(-50%,0)'},{opacity:0,transform:'translate(-50%,-140px) scale(1.8)'}],2600);setTimeout(()=>h.remove(),2600)}
const doHug=()=>{if(!target)return;send({t:'hug',to:target});hug(target);look=0;target=null;hugB.style.display='none'};
hugB.addEventListener('touchstart',e=>{e.preventDefault();e.stopPropagation();doHug()});hugB.onclick=doHug;
addEventListener('keydown',e=>{if(e.code=='KeyP'&&on&&!chatOpen)doHug()});
const oApply=apply;apply=m=>{if(m.t=='hug'){if(m.to==myId&&RM_[m.id])hug(m.id);return}oApply(m)};
const DOTS={},V=new T.Vector3(),oNet=netFrame;
netFrame=dt=>{oNet(dt);const now=performance.now(),el_=Math.min((now-last)/1000,.1);last=now;
 let found=null;const d_=new T.Vector3();cam.getWorldDirection(d_);
 for(const id in DOTS)if(!RM_[id]){DOTS[id].remove();delete DOTS[id]}
 for(const id in RM_){const p=RM_[id];V.set(p.x-P.x,p.y-P.y,p.z-P.z);const d=V.length();V.set(p.x-cam.position.x,p.y+1.2-cam.position.y,p.z-cam.position.z).normalize();if(d<2.8&&V.dot(d_)>.85)found=id;
  const q=DOTS[id]||(DOTS[id]=E('position:fixed;width:8px;height:8px;margin:-4px;border-radius:50%;background:#4aa8ff;box-shadow:0 0 6px #4aa8ff;opacity:.75;z-index:3;pointer-events:none'));
  V.set(p.x,p.y+1.5,p.z).project(cam);let x=V.x,y=V.y;if(V.z>1){x=x>0?-1:1;y=0}q.style.display=d>50&&on?'':'none';q.style.left=(Math.max(-.93,Math.min(.93,x))+1)/2*innerWidth+'px';q.style.top=(1-Math.max(-.85,Math.min(.85,y)))/2*innerHeight+'px';
  if(hugT[id]>now){p.C.AL.rotation.x=p.C.AR.rotation.x=1.45}}
 if(hugT[myId]>now)CHR.AL.rotation.x=CHR.AR.rotation.x=1.45;
 look=found&&found==target?look+el_:0;target=found;hugB.style.display=on&&target&&look>=10?'block':'none';
 const t=now/1000,by=Math.floor((P.y+1)/LH)*LH;
};

/* menus: conquistas, prólogo, save online */
const home=$('s-home'),btn=(t,f,p=home)=>{const b=document.createElement('button');b.type='button';b.className='big';b.textContent=t;b.onclick=e=>{e.stopPropagation();f()};p.appendChild(b);return b};
const scr=id=>{const d=E('display:none','',ov.firstElementChild);d.className='scr';d.id='s-'+id;return d};
const sa=scr('ach'),ss=scr('cloud');
btn('CONQUISTAS',()=>{sa.innerHTML='';for(const k in ACH)E('border-bottom:1px solid #fff2;padding:6px;opacity:'+(got[k]?1:.45),(got[k]?'🏆 ':'🔒 ')+ACH[k][0]+' — '+ACH[k][1],sa);btn('VOLTAR',()=>screen('home'),sa);screen('ach')});
btn('CUTSCENES',()=>CITY.cutsMenu());
btn('SAVE ONLINE',()=>screen('cloud'));
const inp=(ph,v)=>{const i=document.createElement('input');i.type='text';i.placeholder=ph;i.value=v||'';i.style.cssText='width:100%;margin:5px 0';ss.appendChild(i);return i};
const url=inp('endereço do banco (https://...firebaseio.com)',KV('mega_url'));
const code=inp('código do save',KV('mega_code')||[...crypto.getRandomValues(new Uint8Array(20))].map(v=>'abcdefghjkmnpqrstuvwxyz23456789'[v%31]).join(''));
const msg=E('min-height:1.5em;color:#e8c27a','Guarde o código: use o mesmo no PC e no celular.',ss);
const KEYS=['mega_save','mega_look','mega_class','mega_ach','mega_intro','mega_nome','mega_city_v1'];
async function cloud(up,quiet){const u=url.value.trim().replace(/\/+$/,''),k=code.value.trim();if(!/^https:\/\//.test(u)||k.length<16){msg.textContent='Preencha o endereço https e um código de 16+ letras.';return}KV('mega_url',u);KV('mega_code',k);
 try{const a=u+'/saves/'+encodeURIComponent(k)+'.json';if(up){if(started)save();const d={t:Date.now()};KEYS.forEach(x=>{const v=KV(x);if(v!=null)d[x]=v});const q=await fetch(a,{method:'PUT',body:JSON.stringify(d)});if(!q.ok)throw q.status}
 else{const q=await fetch(a);if(!q.ok)throw q.status;const d=await q.json();if(!d){msg.textContent='Nada salvo com esse código.';return}KEYS.forEach(x=>{if(typeof d[x]=='string')KV(x,d[x])});KV('mega_sync',1);return location.reload()}
 KV('mega_sync',1);if(!quiet)msg.textContent='Salvo na nuvem!'}catch(e){msg.textContent='Falhou ('+(e.message||e)+'). Confira internet, endereço e regras.'}}
btn('ENVIAR PARA A NUVEM',()=>cloud(1),ss);btn('BAIXAR DA NUVEM',()=>cloud(0),ss);btn('VOLTAR',()=>screen('home'),ss);
setInterval(()=>{if(started&&KV('mega_sync'))cloud(1,1)},60000);

/* Windows: Esc abre o menu */
applyCfg();showTouch();
