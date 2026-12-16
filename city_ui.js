/* MEGASTRUCTURE · interface: HUD, menu flutuante com mapa/missões/habilidades, tela de loading */
(()=>{
const C=CITY,mk=(t,css,p,txt)=>{const e=document.createElement(t);if(css)e.style.cssText=css;if(p)p.appendChild(e);if(txt!=null)e.textContent=txt;return e};
const st=document.createElement('style');st.textContent=`
.cui{font-family:monospace}
body.cine #hud,body.cine #stat,body.cine #hero,body.cine .b,body.cine #joy,body.cine #menubtn,body.cine #x,body.cine #hint,body.cine #wp,body.cine .cH{display:none!important}
body.talking .b[data-k=f]{opacity:.3}
#fm{position:fixed;z-index:40;left:50%;top:50%;transform:translate(-50%,-50%);width:min(96vw,780px);height:min(86vh,580px);display:none;flex-direction:column;background:linear-gradient(160deg,#0b1218ee,#080c10f2);border:1px solid #35e8ff77;box-shadow:0 0 40px #35e8ff22,0 0 0 1px #000,inset 0 0 60px #00000099;backdrop-filter:blur(6px);color:#cfe4e8}
#fm:before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(0deg,#ffffff06 0 1px,transparent 1px 3px);pointer-events:none}
#fm .tabs{display:flex;gap:2px;border-bottom:1px solid #35e8ff44;padding:6px 6px 0;align-items:flex-end;flex-wrap:wrap}
#fm .tab{background:#0a1217;color:#6a8a92;border:1px solid #35e8ff33;border-bottom:none;padding:8px 12px;font:bold 12px monospace;letter-spacing:.08em;cursor:pointer}
#fm .tab.on{background:#102530;color:#35e8ff;border-color:#35e8ff99}
#fm .x{margin-left:auto;background:none;border:1px solid #ff3a2f88;color:#ff6a5a;padding:6px 12px;font:bold 12px monospace;cursor:pointer;margin-bottom:3px}
#fm .body{flex:1;overflow:auto;padding:12px;position:relative;-webkit-overflow-scrolling:touch}
#fm h4{margin:14px 0 6px;color:#35e8ff;font-size:12px;letter-spacing:.15em}
#fm .row{display:flex;justify-content:space-between;align-items:center;gap:10px;border:1px solid #35e8ff22;background:#0a1419aa;padding:9px 11px;margin:6px 0;font-size:13px}
#fm button.sm{background:#0a1a20;color:#9ae8ff;border:1px solid #35e8ff77;font:bold 12px monospace;padding:6px 11px;cursor:pointer}
#fm button.sm:disabled{opacity:.35}
#fm .bar{height:7px;background:#ffffff14;margin:4px 0}#fm .bar i{display:block;height:100%;background:linear-gradient(90deg,#35e8ff,#9a6bff)}
#fm .pip{display:inline-block;width:9px;height:9px;border:1px solid #35e8ff88;margin-right:3px}#fm .pip.f{background:#35e8ff}
#fm input[type=range]{width:100%}
#qt{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 6px);transform:translateX(-50%);z-index:6;max-width:min(52vw,380px);text-align:center;pointer-events:none;text-shadow:0 0 4px #000,0 0 2px #000;font:12px monospace;color:#d8eef0}
#qt b{color:#ffd24a;letter-spacing:.1em;font-size:11px}#qt .o{margin-top:2px;font-size:12px}#qt .w{color:#ff5a4a;font-weight:bold}
#xpb{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 5px);transform:translateX(-50%);width:min(44vw,300px);z-index:5;pointer-events:none;font:10px monospace;color:#9ad;text-align:center}
#xpb div{height:5px;background:#ffffff18;margin-top:2px}#xpb i{display:block;height:100%;background:linear-gradient(90deg,#35e8ff,#9a6bff)}
#toasts{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 74px);transform:translateX(-50%);z-index:30;display:flex;flex-direction:column;align-items:center;gap:6px;pointer-events:none}
.toast{background:#0a1218ee;border:1px solid #35e8ffaa;border-left:4px solid #ffd24a;padding:8px 18px;font:12px monospace;color:#fff;text-align:center;box-shadow:0 0 14px #35e8ff44;animation:tin .35s}
.toast b{display:block;color:#ffd24a;letter-spacing:.2em;font-size:11px}
@keyframes tin{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:none}}
#wp3{position:fixed;z-index:4;pointer-events:none;display:none;font:bold 11px monospace;color:#ffd24a;text-shadow:0 0 4px #000;text-align:center;transform:translate(-50%,-50%)}
#wp3 i{display:block;width:12px;height:12px;margin:0 auto 2px;border:2px solid #ffd24a;transform:rotate(45deg);box-shadow:0 0 8px #ffd24a}
#dname{position:fixed;left:0;right:0;top:24%;z-index:7;text-align:center;pointer-events:none;font:300 clamp(16px,4vmin,34px) monospace;letter-spacing:.5em;color:#e8f4f6;text-shadow:0 0 16px #35e8ff;opacity:0;transition:opacity 1.2s}
#fade{position:fixed;inset:0;background:#000;z-index:70;opacity:0;pointer-events:none;transition:opacity .8s;display:flex;align-items:center;justify-content:center;color:#ff5a4a;font:bold 26px monospace;letter-spacing:.4em}
#load{position:fixed;inset:0;z-index:80;background:#05070a;display:none;overflow:hidden;font-family:monospace}
#load .sl{position:absolute;inset:0;opacity:0;transition:opacity .7s}#load .sl.on{opacity:1}#load .sl svg{width:100%;height:100%;display:block;animation:kb 7s ease-out forwards}
@keyframes kb{from{transform:scale(1.02) translate(0,0)}to{transform:scale(1.14) translate(-1.5%,-1%)}}
#load .vg{position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 50%,#000c 100%),linear-gradient(0deg,#000e 0,transparent 36%);pointer-events:none}
#load .t{position:absolute;left:5vw;bottom:15vh;color:#fff}#load .t h1{margin:0;font:300 clamp(26px,7vmin,64px) monospace;letter-spacing:.3em;text-shadow:0 0 24px #35e8ff}#load .t p{margin:6px 0 0;color:#9ab;font-size:clamp(11px,2vmin,14px);letter-spacing:.2em}
#load .tip{position:absolute;left:5vw;right:5vw;bottom:8vh;color:#cfe4e8;font-size:clamp(11px,2.1vmin,14px)}#load .bar{position:absolute;left:5vw;right:5vw;bottom:5vh;height:3px;background:#ffffff22}#load .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#35e8ff,#ff3ea5);box-shadow:0 0 10px #35e8ff}
#load .cap{position:absolute;right:5vw;bottom:15vh;color:#ffffff99;font-size:11px;letter-spacing:.25em;text-align:right}
`;document.head.appendChild(st);
/* ---------- HUD ---------- */
let qt,xpb,toasts,wp3,dname,fade,hudMade=0;
C.hudInit=()=>{if(hudMade)return;hudMade=1;qt=mk('div','',document.body);qt.id='qt';xpb=mk('div','',document.body);xpb.id='xpb';toasts=mk('div','',document.body);toasts.id='toasts';wp3=mk('div','',document.body);wp3.id='wp3';wp3.innerHTML='<i></i><span></span>';dname=mk('div','',document.body);dname.id='dname';fade=mk('div','',document.body);fade.id='fade';
 [qt,xpb,wp3].forEach(e=>e.classList.add('cH'))};
C.toast=(a,b)=>{C.hudInit();const t=mk('div','',toasts);t.className='toast';t.innerHTML='<b>'+a+'</b>'+(b||'');setTimeout(()=>{t.style.transition='opacity .5s';t.style.opacity=0;setTimeout(()=>t.remove(),600)},3800)};
C.note=(txt,ms)=>{note=txt;nt=performance.now()+(ms||3000)};
C.floatXP=(n,why)=>{if(!n)return;const e=mk('div','position:fixed;left:50%;top:46%;z-index:9;font:bold 15px monospace;color:#35e8ff;text-shadow:0 0 8px #000;pointer-events:none',document.body,'+'+n+' XP'+(why?' · '+why:''));e.animate([{opacity:0,transform:'translate(-50%,0)'},{opacity:1,transform:'translate(-50%,-20px)',offset:.2},{opacity:0,transform:'translate(-50%,-70px)'}],{duration:1800});setTimeout(()=>e.remove(),1800)};
C.areaTitle=(txt)=>{C.hudInit();dname.textContent=txt;dname.style.opacity=1;clearTimeout(dname._t);dname._t=setTimeout(()=>dname.style.opacity=0,3200)};
C.fadeTo=(a,ms,txt)=>{C.hudInit();fade.style.transition='opacity '+(ms||800)/1000+'s';fade.style.opacity=a;fade.textContent=a&&txt?txt:''};
const dirName=a=>['N','NE','L','SE','S','SO','O','NO'][Math.round(((a%(Math.PI*2))+Math.PI*2)%(Math.PI*2)/(Math.PI/4))%8];
C.hudTick=()=>{C.hudInit();const S=C.S,t=C.Q.target(),nx=C.need(S.lvl);
 xpb.innerHTML='NV '+S.lvl+' · '+S.xp+'/'+nx+' XP'+(S.sp?' · <b style="color:#ffd24a">'+S.sp+' pts</b>':'')+'<div><i style="width:'+Math.min(100,S.xp/nx*100)+'%"></i></div>';
 let h='';if(C.wanted>0)h+='<div class="w">⚠ PROCURADO '+'★'.repeat(Math.min(3,C.wanted))+'</div>';
 if(t){const d=t.x!=null?Math.hypot(t.x-P.x,t.z-P.z):null;h+='<b>'+(t.q.bico?'BICO':'ATO '+t.q.act)+' · '+t.q.title.toUpperCase()+'</b><div class="o">'+(t.text||'')+(d!=null?' · '+Math.round(d)+'m':'')+'</div>'}else h+='<b>LIVRE</b><div class="o">Explore o Aterro · fale com os moradores</div>';
 qt.innerHTML=h;
 if(t&&t.x!=null&&!C.cin){const v=new T.Vector3(t.x,P.y+3,t.z).project(cam);if(v.z<1){const x=Math.max(.06,Math.min(.94,(v.x+1)/2)),y=Math.max(.12,Math.min(.85,(1-v.y)/2));wp3.style.display='block';wp3.style.left=x*innerWidth+'px';wp3.style.top=y*innerHeight+'px';wp3.lastChild.textContent=Math.round(Math.hypot(t.x-P.x,t.z-P.z))+'m'}else wp3.style.display='none'}else wp3.style.display='none'};
/* ---------- mapa ---------- */
const DC={slum:'#4a3a30',market:'#4a3050',industrial:'#3a3c40',tower:'#2f3a4a',hotel:'#4a2a3a',temple:'#352f50',plaza:'#2e4a44',ruins:'#3a3630',resid:'#34383a'};
const LI={station:'🚌',hotel:'🛏',market:'🛒',bar:'🍸',clinic:'✚',plaza:'◎',factory:'⚙',temple:'✦',junk:'🔧',precinct:'⚠',warehouse:'▣',radio:'📡',library:'📖',citadel:'⬢',lift:'⇧'};
const MV={x:0,z:0,zoom:1.5,drag:null};
function drawMap(cv){const x=cv.getContext('2d'),W=cv.width,H=cv.height,S=C.S,z=MV.zoom,CS=44;x.fillStyle='#05080b';x.fillRect(0,0,W,H);
 const wx=sx=>(sx-W/2)/z+MV.x,wz=sy=>(sy-H/2)/z+MV.z,sx=w=>(w-MV.x)*z+W/2,sy=w=>(w-MV.z)*z+H/2;
 const c0=Math.floor(wx(0)/CS),c1=Math.floor(wx(W)/CS),r0=Math.floor(wz(0)/CS),r1=Math.floor(wz(H)/CS);
 let n=0;for(let cx=c0;cx<=c1;cx++)for(let cz=r0;cz<=r1;cz++){const m=S.expl[cx+','+cz];if(!m)continue;if(++n>400)break;const p=C.plan(cx,cz),ox=sx(cx*CS),oz=sy(cz*CS),cs=CS*z;
  x.save();if(m!=65535){x.beginPath();for(let i=0;i<16;i++)if(m>>i&1){x.rect(ox+(i%4)*cs/4-.5,oz+(i>>2)*cs/4-.5,cs/4+1,cs/4+1)}x.clip()}
  x.fillStyle='#16191d';x.fillRect(ox,oz,cs,cs);x.fillStyle=DC[p.d]||'#333';x.globalAlpha=.55;x.fillRect(ox+5*z,oz+5*z,cs-10*z,cs-10*z);x.globalAlpha=1;
  for(const L of p.lots){x.fillStyle=L.ent?'#9a8a5a':L.k=='tank'||L.k=='chimney'||L.k=='pillar'?'#6a6e74':'#2a2e34';x.strokeStyle='#59707a';x.lineWidth=1;x.fillRect(ox+(L.x-L.w/2)*z,oz+(L.z-L.d/2)*z,L.w*z,L.d*z);x.strokeRect(ox+(L.x-L.w/2)*z,oz+(L.z-L.d/2)*z,L.w*z,L.d*z)}
  x.restore()}
 x.font='bold '+Math.max(10,12*Math.min(1.4,z))+'px monospace';x.textAlign='center';
 for(const L of C.LM){const k=L.cx+','+L.cz;if(!S.expl[k])continue;const px=sx(L.x),py=sy(L.z);if(px<-40||px>W+40||py<-20||py>H+20)continue;x.fillStyle='#0b1318dd';x.fillRect(px-11,py-11,22,22);x.strokeStyle='#35e8ff';x.strokeRect(px-11,py-11,22,22);x.fillStyle='#fff';x.fillText(LI[L.k]||'•',px,py+5);x.fillStyle='#9ae8ff';x.font='10px monospace';x.fillText(L.n,px,py+24);x.font='bold '+Math.max(10,12*Math.min(1.4,z))+'px monospace'}
 if(S.bed){const px=sx(S.bed.x),py=sy(S.bed.z);x.fillStyle='#ff9ac8';x.fillText('🛏',px,py+5)}
 const t=C.Q.target();if(t&&t.x!=null){const px=sx(t.x),py=sy(t.z),k=1+Math.sin(performance.now()/300)*.2;x.save();x.translate(px,py-4);x.rotate(Math.PI/4);x.fillStyle='#ffd24a';x.fillRect(-8*k,-8*k,16*k,16*k);x.restore();x.fillStyle='#ffd24a';x.fillText(t.q.title,px,py-18)}
 x.save();x.translate(sx(P.x),sy(P.z));x.rotate(-yaw);x.fillStyle='#35e8ff';x.shadowColor='#35e8ff';x.shadowBlur=10;x.beginPath();x.moveTo(0,-11);x.lineTo(7,8);x.lineTo(0,4);x.lineTo(-7,8);x.closePath();x.fill();x.restore();
 x.fillStyle='#ffffff66';x.font='10px monospace';x.textAlign='left';x.fillText('Arraste · roda/pinça = zoom · N ↑',8,H-8)}
/* ---------- menu flutuante ---------- */
let fm=null,body=null,tabs={},cur='map',mapCv=null,mapT=0;
const TABS=[['map','MAPA'],['mis','MISSÕES'],['skills','HABILIDADES'],['perf','PERFIL'],['snd','SOM'],['cfg','CONFIG']];
C.fmenu=(mode,tab)=>{if(!fm)build();const open=fm.style.display=='flex',want=mode==2?!open:!!mode;if(tab)cur=tab;
 if(want){if(C.cin)return;C.endTalk&&C.endTalk();fm.style.display='flex';C.menuOpen=1;MV.x=P.x;MV.z=P.z;render();document.exitPointerLock&&document.exitPointerLock();SFX.click()}
 else if(open){fm.style.display='none';C.menuOpen=0;if(!touch&&on)try{const p=R.domElement.requestPointerLock();p&&p.catch&&p.catch(()=>{})}catch(e){}}};
function build(){fm=mk('div','',document.body);fm.id='fm';fm.className='cui';const tb=mk('div','',fm);tb.className='tabs';
 for(const[k,n]of TABS){const b=mk('button','',tb,n);b.className='tab';b.type='button';b.onclick=()=>{cur=k;SFX.click();render()};tabs[k]=b}
 const x=mk('button','',tb,'✕ FECHAR');x.className='x';x.type='button';x.onclick=()=>C.fmenu(0);body=mk('div','',fm);body.className='body';
 ['mousedown','touchstart','pointerdown','wheel'].forEach(ev=>fm.addEventListener(ev,e=>e.stopPropagation(),{passive:true}));
 addEventListener('keydown',e=>{if(e.code=='Escape'&&C.menuOpen){C.fmenu(0)}});
 setInterval(()=>{if(C.menuOpen&&cur=='map')drawMap(mapCv)},600)}
function render(){for(const k in tabs)tabs[k].classList.toggle('on',k==cur);body.innerHTML='';mapCv=null;({map:rMap,mis:rMis,skills:rSk,perf:rPerf,snd:rSnd,cfg:rCfg})[cur]()}
C.fmRefresh=()=>{if(C.menuOpen&&cur!='map')render()};
function rMap(){body.style.padding='0';const cv=mk('canvas','position:absolute;left:0;top:0;width:100%;height:100%;display:block;touch-action:none;cursor:grab',body);mapCv=cv;const rz=()=>{cv.width=body.clientWidth;cv.height=body.clientHeight;drawMap(cv)};setTimeout(rz,0);
 const pts=new Map();let pd=0;cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY])};
 cv.onpointermove=e=>{const o=pts.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY];pts.set(e.pointerId,n);if(pts.size==2){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)MV.zoom=Math.max(.35,Math.min(4,MV.zoom*d/pd));pd=d}else{MV.x-=(n[0]-o[0])/MV.zoom;MV.z-=(n[1]-o[1])/MV.zoom}drawMap(cv)};
 const up=e=>{pts.delete(e.pointerId);pd=0};cv.onpointerup=up;cv.onpointercancel=up;cv.onwheel=e=>{e.preventDefault();MV.zoom=Math.max(.35,Math.min(4,MV.zoom*(e.deltaY<0?1.15:.87)));drawMap(cv)};
 const bar=mk('div','position:absolute;right:10px;bottom:10px;display:flex;gap:6px',body);for(const[l,f]of[['−',()=>{MV.zoom=Math.max(.35,MV.zoom*.8)}],['+',()=>{MV.zoom=Math.min(4,MV.zoom*1.25)}],['◎',()=>{MV.x=P.x;MV.z=P.z}]]){const b=mk('button','width:38px;height:38px;font-size:18px',bar,l);b.className='sm';b.type='button';b.onclick=()=>{f();drawMap(cv)}}
 const k=Object.keys(C.S.expl).length;mk('div','position:absolute;left:10px;top:8px;font:11px monospace;color:#9ad;text-shadow:0 0 3px #000',body,'EXPLORADO: '+k+' blocos · '+C.areaHere())}
function rMis(){body.style.padding='12px';const S=C.S,Q=C.Q;let n=0;for(const k in S.q.done)if(typeof +k=='number'&&!String(k).startsWith('b:'))n++;
 mk('div','font-size:12px;color:#9ab',body,'Campanha: '+Object.keys(S.q.done).filter(k=>!k.startsWith('b:')).length+'/120 · bicos concluídos: '+Object.keys(S.q.done).filter(k=>k.startsWith('b:')).length);
 mk('h4','',body,'EM ANDAMENTO');if(!S.q.active.length)mk('div','color:#6a8a92',body,'Nada ativo. Fale com os moradores (comando "missão") para pegar bicos.');
 for(const a of S.q.active){const q=Q.get(a.id);if(!q)continue;const r=mk('div','',body);r.className='row';const l=mk('div','flex:1',r);l.innerHTML='<b style="color:#ffd24a">'+(q.bico?'BICO':'ATO '+q.act+' · '+a.id)+'</b> '+q.title+'<div style="color:#9ab;font-size:11px;margin-top:3px">'+q.desc+'</div><div style="color:#9ae8ff;margin-top:4px">▶ '+Q.stepText(a)+'</div>';const b=mk('button','',r,S.tr===a.id?'RASTREANDO':'RASTREAR');b.className='sm';b.disabled=S.tr===a.id;b.onclick=()=>{S.tr=a.id;SFX.click();render()}}
 mk('h4','',body,'PRÓXIMAS DA CAMPANHA');const nx=Q.MAIN.filter(q=>!S.q.done[q.id]&&!Q.rec(q.id)).slice(0,3);for(const q of nx){mk('div','border-left:2px solid #35e8ff44;padding:4px 10px;margin:4px 0;color:#7a9aa2;font-size:12px',body,q.id+'. '+q.title)}}
function rSk(){body.style.padding='12px';const S=C.S;mk('div','font-size:13px',body).innerHTML='NÍVEL <b style="color:#35e8ff;font-size:20px">'+S.lvl+'</b> &nbsp; XP '+S.xp+'/'+C.need(S.lvl)+' &nbsp; <b style="color:#ffd24a">'+S.sp+'</b> ponto(s) disponíveis<div class="bar"><i style="width:'+Math.min(100,S.xp/C.need(S.lvl)*100)+'%"></i></div>';
 for(const[id,n,d,max]of C.SKILLS){const r=C.S.skills[id]||0,row=mk('div','',body);row.className='row';const l=mk('div','flex:1',row);let pips='';for(let i=0;i<max;i++)pips+='<span class="pip'+(i<r?' f':'')+'"></span>';l.innerHTML='<b>'+n+'</b> <span style="color:#7a9aa2;font-size:11px">'+d+'</span><div style="margin-top:4px">'+pips+'</div>';const b=mk('button','',row,'+');b.className='sm';b.disabled=S.sp<1||r>=max;b.onclick=()=>{C.buySkill(id);render()}}
 mk('div','margin-top:10px;font-size:11px;color:#6a8a92',body,'Ganhe XP com missões, bicos de moradores e abatendo robôs. A cada nível: 1 ponto (2 a cada 5 níveis).')}
function rPerf(){body.style.padding='12px';const S=C.S,mins=Math.floor(S.played/60);const g=[['Nível',S.lvl],['Ato',S.act],['Drox',drox],['Robôs destruídos',kills],['Tempo de jogo',Math.floor(mins/60)+'h '+mins%60+'min'],['Classe',className(CLID)],['Cama de retorno',S.bed?S.bed.name:'—']];
 for(const[a,b]of g){const r=mk('div','',body);r.className='row';r.innerHTML='<span style="color:#7a9aa2">'+a+'</span><b>'+b+'</b>'}
 const r=mk('div','display:flex;flex-wrap:wrap;gap:8px;margin-top:12px',body);for(const[l,f]of[['SALVAR AGORA',()=>{C.save();C.toast('Jogo salvo','')}],['MENU PRINCIPAL',()=>{C.save();C.fmenu(0);openMenu()}],['VER CUTSCENES',()=>{C.fmenu(0);C.cutsMenu()}]]){const b=mk('button','',r,l);b.className='sm';b.onclick=f}}
function rCfg(){body.style.padding='12px';const T_=!!touch,HID=['joySize','joySens','joyAlpha','joyFloat','joyRun','btnSize','btnAlpha'];
 for(const[k,n,a,b,step,un]of CFGUI){
  if(!n){if(k=='Controles'&&!T_){mk('h4','',body,'Controles')}else mk('h4','',body,k);continue}
  if(!T_&&HID.includes(k))continue;
  const row=mk('label','flex-wrap:wrap',body);row.className='row';mk('span','flex:1',row,n);
  if(a===undefined){const c=mk('input','width:22px;height:22px',row);c.type='checkbox';c.checked=!!CFG[k];c.onchange=()=>{CFG[k]=c.checked?1:0;saveCfg();applyCfg()}}
  else{const out=mk('output','color:#35e8ff',row,fmt(+CFG[k],un));const r=mk('input','width:100%',row);r.type='range';r.min=a;r.max=b;r.step=step;r.value=CFG[k];r.oninput=()=>{CFG[k]=+r.value;out.textContent=fmt(+r.value,un);saveCfg();applyCfg()}}}
 const b=mk('button','margin-top:10px',body,'RESTAURAR PADRÃO');b.className='sm';b.type='button';b.onclick=()=>{CFG=fresh();saveCfg();applyCfg();render()}}
function rSnd(){body.style.padding='12px';for(const[k,n]of[['m','Volume geral'],['mu','Música'],['sf','Efeitos'],['am','Ambiente']]){const r=mk('div','margin:10px 0',body,n);const i=mk('input','',r);i.type='range';i.min=0;i.max=1;i.step=.05;i.value=SFX.V[k];i.oninput=()=>SFX.setVol(k,+i.value)}
 const r=mk('label','display:flex;gap:10px;align-items:center;margin:14px 0;font-size:13px',body);const c=mk('input','',r);c.type='checkbox';c.checked=C.voiceOn;c.onchange=()=>{C.voiceOn=c.checked;try{localStorage.setItem('mega_voz',c.checked?1:0)}catch(e){}};mk('span','',r,'Vozes dos NPCs (síntese de fala do aparelho)');
 mk('div','font-size:11px;color:#6a8a92',body,'Sem voz instalada, os NPCs usam blips sonoros ao falar.')}
C.cutsMenu=()=>{openMenu();const h=$('s-home');let box=$('s-cuts');if(!box){box=mk('div','display:none',ov.firstElementChild);box.className='scr';box.id='s-cuts'}box.innerHTML='<b>CUTSCENES VISTAS</b><br>';for(const id of C.SCENES){if(!C.S.cuts[id])continue;const b=mk('button','',box,id.toUpperCase());b.className='big';b.type='button';b.onclick=e=>{e.stopPropagation();ov.style.display='none';C.cut(id,()=>{ov.style.display='flex';screen('cuts')})}}const bk=mk('button','',box,'VOLTAR');bk.className='big';bk.onclick=e=>{e.stopPropagation();screen('home')};screen('cuts')};
/* ---------- tela de loading (falsa) com artes SVG ---------- */
const PALS=[['#1a0b2e','#ff3ea5','#35e8ff','#3a1a5a'],['#07131c','#ffb22e','#35e8ff','#10303a'],['#14081a','#9a6bff','#ff3a2f','#2a1040'],['#06140f','#5dff9a','#35a8ff','#0e2a22'],['#180808','#ff3a2f','#ffb22e','#2a1010'],['#08121a','#35e8ff','#ffffff','#14303c']];
const CAP=['RODOVIÁRIA KM 0 · CHUVA','AVENIDA DOS NEONS','TORRES SOBRE O VAZIO','MERCADO PODRE','PORTÃO DA CIDADELA','ELEVADOR COLOSSAL'];
function art(i){const P_=PALS[i%6],r=rng(i*977+13),W=1600,H=900,rr=(a,b)=>a+r()*(b-a);let s='<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g'+i+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+P_[0]+'"/><stop offset=".62" stop-color="'+P_[3]+'"/><stop offset="1" stop-color="#05070a"/></linearGradient><filter id="b'+i+'" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter><filter id="s'+i+'"><feGaussianBlur stdDeviation="2"/></filter><radialGradient id="h'+i+'"><stop offset="0" stop-color="'+P_[1]+'" stop-opacity=".8"/><stop offset="1" stop-color="'+P_[1]+'" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="900" fill="url(#g'+i+')"/>';
 s+='<ellipse cx="'+rr(300,1300)+'" cy="260" rx="520" ry="260" fill="url(#h'+i+')" opacity=".55"/>';
 for(let k=0;k<5;k++){const x=k*380+rr(-40,40);s+='<rect x="'+x+'" y="0" width="'+rr(50,90)+'" height="700" fill="#05070a" opacity=".78"/>'}
 for(let L=0;L<3;L++){const baseY=640+L*50,op=.35+L*.3,col=L==0?'#0c1218':L==1?'#080d12':'#04060a';let x=-40;while(x<1640){const w=rr(60,170)*(1+L*.3),h=rr(120,520)*(1-L*.18);s+='<rect x="'+x+'" y="'+(baseY-h)+'" width="'+w+'" height="'+(h+300)+'" fill="'+col+'" opacity="'+Math.min(1,op+.2)+'"/>';
   const n=Math.floor(w*h/1400*(1+L*.2));for(let j=0;j<n;j++){if(r()<.5)continue;const c=r()<.6?'#ffcf80':r()<.5?P_[2]:P_[1];s+='<rect x="'+(x+rr(4,w-8)|0)+'" y="'+(baseY-h+rr(6,h-6)|0)+'" width="4" height="6" fill="'+c+'" opacity="'+rr(.4,.95)+'"/>'}
   if(L==2&&r()<.55){const c=r()<.5?P_[1]:P_[2],sw=rr(40,90),sh=rr(18,28),sy=baseY-rr(60,h-30);s+='<g filter="url(#b'+i+')"><rect x="'+(x+8)+'" y="'+sy+'" width="'+sw+'" height="'+sh+'" fill="'+c+'"/></g><rect x="'+(x+8)+'" y="'+sy+'" width="'+sw+'" height="'+sh+'" fill="none" stroke="'+c+'" stroke-width="2"/>'}
   x+=w+rr(0,18)}}
 s+='<rect y="820" width="1600" height="80" fill="#05070a"/>';for(let k=0;k<10;k++)s+='<rect x="'+rr(0,1500)+'" y="826" width="'+rr(50,200)+'" height="3" fill="'+(k%2?P_[1]:P_[2])+'" opacity=".5" filter="url(#s'+i+')"/>';
 for(let k=0;k<3;k++){const x=rr(150,1450),y=rr(250,520);s+='<g opacity=".95"><ellipse cx="'+x+'" cy="'+y+'" rx="46" ry="9" fill="#0a0e14"/><rect x="'+(x-34)+'" y="'+(y-10)+'" width="68" height="8" rx="4" fill="#161c24"/><circle cx="'+(x+44)+'" cy="'+y+'" r="5" fill="#fff"/><circle cx="'+(x+44)+'" cy="'+y+'" r="22" fill="url(#h'+i+')"/></g>'}
 const px=rr(500,1100);s+='<g fill="#030406"><path d="M'+px+' 820 l10 -110 q14 -22 28 0 l10 110z"/><circle cx="'+(px+24)+'" cy="700" r="12"/><path d="M'+(px-20)+' 690 q44 -60 90 0z"/></g>';
 let rain='';for(let k=0;k<260;k++){const x=rr(0,1650),y=rr(-50,900);rain+='M'+(x|0)+' '+(y|0)+'l-6 22 '}s+='<path d="'+rain+'" stroke="#9ab8c8" stroke-width="1" opacity=".22" fill="none"/></svg>';return s}
const TIPS=['O Aterro nunca dorme. Mas você precisa: camas de hotel salvam o progresso.','Os Guardiões batem em quem fala demais. Cuidado com o que atira.','Aperte E para falar, entrar em carros e usar terminais.','Converse livremente: digite o que quiser para cada morador.','ESC (ou ☰) abre o mapa e as habilidades sem pausar o mundo.','Hovers são rápidos. Carros velhos aguentam mais batida.','Cada bico concluído rende XP — alguns moradores precisam de ajuda.'];
C.loading=(done,ms)=>{ms=ms||5000;let L=$('load');if(!L){L=mk('div','',document.body);L.id='load'}L.innerHTML='';L.style.display='block';L.style.opacity=1;
 const sl=[];for(let i=0;i<4;i++){const d=mk('div','',L);d.className='sl';d.innerHTML=art(i+(Math.random()*2|0)*2);sl.push(d)}
 mk('div','',L).className='vg';const t=mk('div','',L);t.className='t';t.innerHTML='<h1>ATERRO</h1><p>ÚLTIMO ANDAR DA MEGAESTRUTURA</p>';const cap=mk('div','',L);cap.className='cap';const tip=mk('div','',L);tip.className='tip';tip.textContent=TIPS[Math.random()*TIPS.length|0];const bar=mk('div','',L);bar.className='bar';const bi=mk('i','',bar);
 SFX.music('calm');let k=0;sl[0].classList.add('on');cap.textContent=CAP[0];const t0=performance.now();
 const iv=setInterval(()=>{k++;sl.forEach((s,i)=>s.classList.toggle('on',i==k%4));cap.textContent=CAP[(Math.random()*6)|0];if(k%2==0)tip.textContent=TIPS[Math.random()*TIPS.length|0]},1250);
 const fk=p=>p<.5?p*1.5:p<.8?.75+(p-.5)*.25:.825+(p-.8)*.875;
 const raf=()=>{const p=Math.min(1,(performance.now()-t0)/ms);bi.style.width=fk(p)*100+'%';if(p<1)requestAnimationFrame(raf);else{clearInterval(iv);bi.style.width='100%';L.style.transition='opacity .7s';L.style.opacity=0;setTimeout(()=>{L.style.display='none';L.style.transition=''},720);done()}};raf()};
})();
