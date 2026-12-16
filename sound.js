/* MEGASTRUCTURE · motor de som novo (tudo sintetizado, sem arquivos) */
const SFX=(()=>{
let A=null,M,comp,rev,revG,bSfx,bAmb,bMus,bVoc,ready=0,NB_={};
const V={m:1,mu:.55,sf:1,am:.8};try{Object.assign(V,JSON.parse(localStorage.getItem('mega_vol')||'{}'))}catch(e){}
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],now=()=>A?A.currentTime:0;
function init(){
 if(A){if(A.state=='suspended')A.resume();return A}
 try{A=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return null}
 /* cadeia de saída anti-estouro: ganho de folga -> filtro de graves -> compressor/limitador -> saturação suave -> filtro de agudos */
 comp=A.createDynamicsCompressor();comp.threshold.value=-26;comp.knee.value=24;comp.ratio.value=10;comp.attack.value=.002;comp.release.value=.2;
 M=A.createGain();M.gain.value=V.m;
 const trim=A.createGain();trim.gain.value=.42;
 const hpf=A.createBiquadFilter();hpf.type='highpass';hpf.frequency.value=30;hpf.Q.value=.5;
 const lpf=A.createBiquadFilter();lpf.type='lowpass';lpf.frequency.value=13500;lpf.Q.value=.5;
 const ws=A.createWaveShaper(),cv=new Float32Array(2048);for(let i=0;i<2048;i++){const x=i/1023.5-1;cv[i]=Math.tanh(x*1.15)/Math.tanh(1.15)}ws.curve=cv;ws.oversample='4x';
 const post=A.createGain();post.gain.value=.85;
 M.connect(trim);trim.connect(hpf);hpf.connect(comp);comp.connect(ws);ws.connect(lpf);lpf.connect(post);post.connect(A.destination);
 bSfx=A.createGain();bAmb=A.createGain();bMus=A.createGain();bVoc=A.createGain();
 bSfx.gain.value=V.sf;bAmb.gain.value=V.am;bMus.gain.value=V.mu;bVoc.gain.value=1;
 rev=A.createConvolver();rev.buffer=ir(2.6,2.4);revG=A.createGain();revG.gain.value=.22;rev.connect(revG);revG.connect(M);
 for(const b of[bSfx,bAmb,bMus,bVoc]){b.connect(M);const s=A.createGain();s.gain.value=b==bMus?.5:b==bAmb?.25:.28;b.connect(s);s.connect(rev)}
 ready=1;ambStart();return A}
function ir(sec,dec){const n=A.sampleRate*sec|0,b=A.createBuffer(2,n,A.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0;for(let i=0;i<n;i++){const k=Math.pow(1-i/n,dec);l+=((Math.random()*2-1)-l)*.55;d[i]=l*k}}return b}
function noise(kind){if(NB_[kind])return NB_[kind];const n=A.sampleRate*3|0,b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);let l=0,b0=0,b1=0,b2=0;
 for(let i=0;i<n;i++){const w=Math.random()*2-1;if(kind=='w'){l=l*.35+w*.65;d[i]=l*.9}else if(kind=='b'){l=(l+.02*w)/1.02;d[i]=l*3.5}else{b0=.99765*b0+w*.099;b1=.963*b1+w*.2965;b2=.57*b2+w*1.05;d[i]=(b0+b1+b2+w*.18)*.17}}{const m=A.sampleRate*.35|0;for(let i=0;i<m;i++){const w=i/m;d[n-m+i]=d[n-m+i]*(1-w)+d[i]*w}let pk=0;for(let i=0;i<n;i++)pk=Math.max(pk,Math.abs(d[i]));if(pk>.9)for(let i=0;i<n;i++)d[i]*=.9/pk;b._le=(n-m)/A.sampleRate}return NB_[kind]=b}
function src(kind,loop){const s=A.createBufferSource();s.buffer=noise(kind);s.loop=!!loop;if(loop){s.loopStart=0;s.loopEnd=s.buffer._le||s.buffer.duration}return s}
function out(bus,g,pan,wet){let n=g;if(pan&&A.createStereoPanner){const p=A.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));n.connect(p);n=p}n.connect(bus||bSfx);return n}
function env(g,t,v,a,d,s,r){g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v),t+a);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v*s),t+a+d);if(r)g.gain.exponentialRampToValueAtTime(.0001,t+a+d+r)}
/* tom */
function tone(f,dur,o={}){if(!ready)return;const t=now()+(o.at||0),os=A.createOscillator(),g=A.createGain();os.type=o.type||'sine';os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(Math.max(20,o.to),t+dur*(o.sl||1));
 if(o.det)os.detune.value=o.det;let n=os;if(o.lp){const fl=A.createBiquadFilter();fl.type='lowpass';fl.frequency.value=o.lp;if(o.lpTo)fl.frequency.exponentialRampToValueAtTime(o.lpTo,t+dur);os.connect(fl);n=fl}
 n.connect(g);env(g,t,o.v||.2,o.a||.004,dur*.4,.3,dur*.6);out(o.bus,g,o.pan);os.start(t);os.stop(t+dur+.1)}
/* ruído */
function burst(dur,o={}){if(!ready)return;const t=now()+(o.at||0),s=src(o.k||'w'),f=A.createBiquadFilter(),g=A.createGain();f.type=o.t||'bandpass';f.frequency.setValueAtTime(o.f||1500,t);if(o.to)f.frequency.exponentialRampToValueAtTime(Math.max(30,o.to),t+dur);f.Q.value=o.q||.8;
 s.connect(f);f.connect(g);env(g,t,o.v||.3,o.a||.002,dur*.3,.25,dur*.7);out(o.bus,g,o.pan);s.start(t,Math.random()*2);s.stop(t+dur+.1)}
/* ---- armas ---- */
const GUN=[
 [()=>{burst(.09,{f:2400,q:.6,v:.5});burst(.2,{t:'lowpass',f:900,v:.35,k:'p'});tone(150,.14,{to:55,v:.45,type:'triangle'})}],
 [()=>{burst(.06,{f:3200,q:.7,v:.34});tone(190,.07,{to:80,v:.28,type:'triangle'})}],
 [()=>{burst(.1,{f:2000,q:.6,v:.46});burst(.22,{t:'lowpass',f:700,v:.3,k:'p'});tone(120,.12,{to:48,v:.42,type:'triangle'})}],
 [()=>{burst(.32,{t:'lowpass',f:1500,to:300,v:.75,k:'p'});burst(.1,{f:3000,v:.4});tone(95,.25,{to:35,v:.65,type:'sine'});burst(.05,{f:1200,v:.25,at:.42});tone(260,.05,{v:.12,type:'square',at:.42});tone(180,.06,{v:.1,type:'square',at:.5})}],
 [()=>{burst(.7,{t:'lowpass',f:600,to:90,v:.85,k:'b'});tone(70,.7,{to:26,v:.9,type:'sine'});burst(.12,{f:900,v:.4});tone(38,1.1,{to:24,v:.4,type:'sine'})}],
 [()=>{burst(.07,{t:'highpass',f:3200,v:.6});burst(.5,{t:'lowpass',f:900,to:200,v:.55,k:'p'});tone(110,.35,{to:36,v:.6});tone(1900,.08,{to:600,v:.1,type:'sawtooth'})}],
 [()=>{for(let i=0;i<3;i++){burst(.07,{f:2600,q:.7,v:.4,at:i*.055});tone(150,.08,{to:60,v:.3,type:'triangle',at:i*.055})}}],
 [()=>{tone(220,.5,{to:1400,sl:.8,type:'sine',v:.3});tone(222,.5,{to:1420,type:'sawtooth',v:.07,lp:3000});tone(80,.3,{to:40,v:.3})}],
 [()=>{for(let i=0;i<2;i++){burst(.07,{f:2300,q:.7,v:.38,at:i*.07});tone(140,.09,{to:58,v:.32,type:'triangle',at:i*.07})}}],
 [()=>{for(let i=0;i<3;i++){burst(.15,{t:'lowpass',f:1100,v:.5,at:i*.04,k:'p'});tone(80,.2,{to:32,v:.5,at:i*.04})}}]];
const MEL=[
 ()=>{burst(.22,{f:600,to:4200,q:1.4,v:.35});tone(2200,.3,{to:1800,v:.04,type:'triangle'})},
 ()=>{burst(.35,{t:'lowpass',f:500,to:120,v:.5,k:'b'});tone(70,.3,{to:40,v:.3})},
 ()=>{burst(.3,{f:900,to:3000,q:1.2,v:.35});tone(1500,.4,{to:1200,v:.05,type:'triangle'})},
 ()=>{burst(.25,{t:'lowpass',f:700,to:200,v:.45,k:'p'})}];
function shoot(id){if(!ready)return;const b=id>=200?99:id/11|0;if(b==99){tone(1800,.22,{to:140,type:'sawtooth',v:.22,lp:5000,lpTo:400});tone(900,.2,{to:80,v:.15,type:'square'});return}
 if(b>=10){pick(MEL.slice(b-10,b-9))();return}(GUN[b]||GUN[0])[0]()}
function hit(kind,pan){if(!ready)return;if(kind=='metal'){const f=rnd(500,1500);tone(f,.9,{v:.12,type:'triangle'});tone(f*2.76,.6,{v:.07});tone(f*5.4,.3,{v:.04});burst(.05,{f:4000,v:.25})}else if(kind=='flesh'){burst(.12,{t:'lowpass',f:500,v:.4,k:'p'});tone(90,.12,{to:50,v:.3})}else{burst(.08,{f:2600,v:.22});tone(rnd(300,500),.1,{v:.06,type:'square'})}}
function ricochet(){if(!ready)return;tone(rnd(1800,2600),.45,{to:rnd(500,900),type:'sine',v:.08});burst(.04,{f:5000,v:.2})}
function step(surf,run){if(!ready)return;const v=(run?.2:.13)*rnd(.8,1.1);if(surf=='metal'){burst(.07,{f:rnd(900,1400),q:2,v:v});tone(rnd(140,200),.1,{to:90,v:v*.8,type:'triangle'});tone(rnd(1100,1700),.15,{v:v*.12})}
 else if(surf=='water'){burst(.16,{f:rnd(500,900),to:300,q:1,v:v*1.1,k:'p'});burst(.05,{f:3200,v:v*.4})}
 else if(surf=='wood'){burst(.06,{f:rnd(300,500),q:3,v:v*.9});tone(rnd(120,160),.08,{v:v*.7})}
 else{burst(.07,{t:'lowpass',f:rnd(600,900),v:v,k:'p'});burst(.03,{f:2200,v:v*.4})}}
function jump(){burst(.1,{t:'highpass',f:600,v:.1,k:'p'})}
function land(f){if(!ready)return;burst(.15,{t:'lowpass',f:500,v:Math.min(.5,.15+f*.02),k:'p'});tone(70,.18,{to:40,v:Math.min(.5,.2+f*.02)})}
function hurt(){if(!ready)return;tone(95,.25,{to:50,v:.45,type:'sawtooth',lp:500});burst(.18,{t:'lowpass',f:700,v:.4,k:'p'});tone(rnd(300,380),.22,{to:200,v:.1,type:'sawtooth',lp:900})}
function die(){if(!ready)return;tone(110,1.6,{to:30,v:.5,type:'sawtooth',lp:600,lpTo:80});burst(1.4,{t:'lowpass',f:400,to:60,v:.45,k:'b'})}
function heart(){if(!ready)return;tone(58,.12,{to:40,v:.45});tone(52,.14,{to:36,v:.35,at:.17})}
function pickup(){tone(660,.1,{type:'triangle',v:.12});tone(990,.18,{type:'triangle',v:.12,at:.07})}
function coin(){tone(1568,.08,{type:'square',v:.06,lp:4000});tone(2093,.25,{type:'square',v:.06,lp:4000,at:.07})}
function click(){tone(1200,.04,{type:'square',v:.05,lp:3000});burst(.02,{f:3000,v:.05})}
function deny(){tone(180,.18,{to:120,type:'sawtooth',v:.12,lp:700})}
function quest(){[392,523,659,784].forEach((f,i)=>tone(f,.5,{type:'triangle',v:.1,at:i*.09,lp:2500}))}
function complete(){[523,659,784,1047,1319].forEach((f,i)=>{tone(f,.7,{type:'triangle',v:.1,at:i*.1,lp:3500});tone(f/2,.7,{type:'sine',v:.07,at:i*.1})});burst(.5,{f:6000,t:'highpass',v:.05,at:.4})}
function levelup(){[261,329,392,523,659,784,1047].forEach((f,i)=>{tone(f,.9,{type:'sawtooth',v:.06,at:i*.07,lp:2400});tone(f*2,.6,{type:'sine',v:.07,at:i*.07})});tone(65,1.4,{to:130,v:.3,type:'sine'})}
function door(){burst(.5,{f:2000,to:800,q:.5,v:.22,k:'p'});tone(90,.4,{to:60,v:.2,type:'sawtooth',lp:300});burst(.06,{f:800,v:.25,at:.45})}
function ach(){[523,784,1047].forEach((f,i)=>tone(f,.35,{type:'sine',v:.1,at:i*.11}))}
function buy(){tone(880,.07,{type:'square',v:.07,lp:3000});tone(1320,.14,{type:'square',v:.07,lp:3000,at:.07});burst(.05,{f:5000,v:.08,at:.04})}
function sleep(){[196,261,329].forEach((f,i)=>tone(f,2.4,{type:'sine',v:.08,at:i*.35,lp:1200}))}
function horn(old){if(!ready)return;const f=old?260:420;for(const k of[1,1.26]){tone(f*k,.5,{type:'sawtooth',v:.07,lp:1500})}}
/* ---- robôs ---- */
function robStep(big){if(!ready)return;burst(.08,{f:big?260:600,q:2,v:big?.35:.2});tone(big?55:110,.14,{to:35,v:big?.35:.18,type:'triangle'});tone(rnd(900,1300),.2,{v:.03})}
function servo(pan){if(!ready)return;tone(rnd(300,500),.35,{to:rnd(700,1100),type:'sawtooth',v:.04,lp:1600,pan})}
function alert(){tone(880,.1,{type:'square',v:.1,lp:2500});tone(1175,.12,{type:'square',v:.1,lp:2500,at:.12});tone(880,.1,{type:'square',v:.1,lp:2500,at:.24})}
function charge(){tone(200,.45,{to:1600,type:'sawtooth',v:.1,lp:3000})}
function robMelee(){burst(.2,{t:'lowpass',f:700,v:.55,k:'p'});tone(60,.3,{to:30,v:.6});burst(.08,{f:2500,v:.25,at:.03});tone(rnd(250,400),.5,{v:.07,type:'triangle'})}
function robShot(){burst(.14,{f:1500,to:300,v:.35});tone(400,.2,{to:90,v:.25,type:'sawtooth',lp:1800})}
function robLaser(){tone(2400,.25,{to:300,type:'sawtooth',v:.12,lp:5000});burst(.2,{t:'highpass',f:3000,v:.1})}
function robDie(){burst(.9,{t:'lowpass',f:1200,to:100,v:.6,k:'p'});tone(80,.8,{to:28,v:.55});for(let i=0;i<5;i++){tone(rnd(1500,4000),.08,{type:'square',v:.05,at:rnd(.05,.5),lp:5000})}}
function beat(pan){burst(.14,{t:'lowpass',f:500,v:.35,k:'p',pan});tone(rnd(160,220),.08,{to:100,v:.1,pan,type:'triangle'})}
function spark(){burst(.1,{t:'highpass',f:4500,v:.16});tone(rnd(2500,5000),.05,{type:'square',v:.04})}
/* ---- vozes (blips) ---- */
function blip(p,type){if(!ready)return;tone(p*rnd(.92,1.12),.055,{type:type||'triangle',v:.05,lp:2600,bus:bVoc})}
/* ---- veículos ---- */
let eng=null;
function engine(kind,on){if(!ready)return;if(!on){if(eng){const e=eng;eng=null;const t=now();e.g.gain.cancelScheduledValues(t);e.g.gain.setTargetAtTime(0,t,.15);setTimeout(()=>{try{e.os.forEach(o=>o.stop())}catch(_){}},800)}return}
 if(eng)return;const g=A.createGain();g.gain.value=0;const os=[],f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=900;
 if(kind=='hover'){const a=A.createOscillator(),b=A.createOscillator();a.type='sine';b.type='triangle';a.frequency.value=90;b.frequency.value=180;a.connect(f);b.connect(f);os.push(a,b);const n=src('p',1);n.connect(f);os.push(n);const hs=A.createOscillator(),hg=A.createGain();hs.type='sine';hs.frequency.value=900;hg.gain.value=.03;hs.connect(hg);hg.connect(g);os.push(hs);eng={os,f,a,b,hs,kind,g}}
 else{const a=A.createOscillator(),b=A.createOscillator(),lf=A.createOscillator(),lg=A.createGain();a.type='sawtooth';b.type='square';a.frequency.value=48;b.frequency.value=24;lf.frequency.value=11;lg.gain.value=.5;lf.connect(lg);const am=A.createGain();am.gain.value=.6;lg.connect(am.gain);a.connect(am);b.connect(am);am.connect(f);os.push(a,b,lf);const n=src('b',1);const ng=A.createGain();ng.gain.value=.5;n.connect(ng);ng.connect(f);os.push(n);eng={os,f,a,b,lf,kind,g}}
 f.connect(g);g.connect(bSfx);os.forEach(o=>o.start());g.gain.setTargetAtTime(.25,now(),.2)}
function engineSet(spd,max){if(!eng||!ready)return;const k=Math.min(1,Math.abs(spd)/max),t=now();if(eng.kind=='hover'){eng.a.frequency.setTargetAtTime(80+k*180,t,.1);eng.b.frequency.setTargetAtTime(160+k*340,t,.1);eng.f.frequency.setTargetAtTime(500+k*2200,t,.1);eng.hs.frequency.setTargetAtTime(700+k*1700,t,.1);eng.g.gain.setTargetAtTime(.18+k*.22,t,.1)}
 else{eng.a.frequency.setTargetAtTime(44+k*70,t,.12);eng.b.frequency.setTargetAtTime(22+k*35,t,.12);eng.lf.frequency.setTargetAtTime(9+k*22,t,.12);eng.f.frequency.setTargetAtTime(380+k*900,t,.12);eng.g.gain.setTargetAtTime(.22+k*.26,t,.12)}}
/* ---- ambiente ---- */
let amb=null,zone='street',zt=0,ambT=0,rainI=1,inter=0,ownRain=1;
function ambStart(){
 const g=A.createGain();g.gain.value=0;g.connect(bAmb);const lowp=A.createBiquadFilter();lowp.type='lowpass';lowp.frequency.value=18000;lowp.connect(g);
 const L={};
 const mk=(k,type,f,q,gain,loop)=>{const s=src(k,1),fl=A.createBiquadFilter(),gg=A.createGain();fl.type=type;fl.frequency.value=f;fl.Q.value=q;gg.gain.value=gain;s.connect(fl);fl.connect(gg);gg.connect(lowp);s.start(0,Math.random()*2);return{s,fl,g:gg}};
 L.rain=mk('p','bandpass',2600,.3,.1);L.rain2=mk('w','highpass',7000,.4,.012);L.wind=mk('b','lowpass',160,.7,.45);L.hum=mk('b','lowpass',80,.9,.5);L.city=mk('p','bandpass',420,.4,.07);
 const d1=A.createOscillator(),d2=A.createOscillator(),df=A.createBiquadFilter(),dg=A.createGain(),lfo=A.createOscillator(),lg=A.createGain();d1.type=d2.type='sawtooth';d1.frequency.value=41.2;d2.frequency.value=41.6;df.type='lowpass';df.frequency.value=140;dg.gain.value=.07;lfo.frequency.value=.07;lg.gain.value=60;lfo.connect(lg);lg.connect(df.frequency);d1.connect(df);d2.connect(df);df.connect(dg);dg.connect(lowp);d1.start();d2.start();lfo.start();L.drone={g:dg};
 const fl=A.createOscillator(),fg=A.createGain();fl.type='sine';fl.frequency.value=100;fg.gain.value=0;fl.connect(fg);fg.connect(lowp);fl.start();L.fluo={g:fg};
 amb={g,lowp,L};g.gain.setTargetAtTime(1,now(),3);ambT=now()+3}
function setZone(z,interior,rain){zone=z;inter=interior?1:0;ownRain=rain==null?1:rain}
function ambUpdate(dt,o){if(!ready||!amb)return;const t=now(),L=amb.L,r=inter?0:ownRain*rainI,Z={street:{c:.07,w:.45},market:{c:.2,w:.3},slum:{c:.1,w:.55},industrial:{c:.1,w:.5},temple:{c:.05,w:.35},plaza:{c:.09,w:.4},ruins:{c:.03,w:.7}}[zone]||{c:.07,w:.4};
 L.rain.g.gain.setTargetAtTime(.11*r,t,1.2);L.rain2.g.gain.setTargetAtTime(.02*r,t,1.2);L.wind.g.gain.setTargetAtTime(inter?.06:Z.w,t,1.2);L.city.g.gain.setTargetAtTime(inter?.012:Z.c,t,1.2);L.hum.g.gain.setTargetAtTime(inter?.25:.5,t,1.5);L.fluo.g.gain.setTargetAtTime(inter?.012:0,t,1);
 amb.lowp.frequency.setTargetAtTime(inter?2200:18000,t,.6);
 if(t>ambT){ambT=t+rnd(2.5,8)*(inter?1.4:1);oneShot(o||{})}}
function oneShot(o){const pan=rnd(-1,1),far=(v)=>v*rnd(.5,1),k=Math.random();
 if(inter){if(k<.3){tone(rnd(1800,2600),.5,{to:rnd(900,1300),v:.03,pan});}else if(k<.6)burst(.5,{t:'lowpass',f:400,v:.07,k:'b',pan});else burst(.15,{f:rnd(900,1500),q:3,v:.06,pan});return}
 if(k<.18){const f=rnd(300,900);tone(f,2.2,{v:far(.045),type:'triangle',pan,lp:1800});tone(f*2.76,1.2,{v:.02,pan})}
 else if(k<.3){const f=rnd(520,700);tone(f,1.4,{to:f*1.5,sl:.5,type:'sawtooth',v:.018,lp:1200,pan});tone(f*1.5,1.4,{to:f,type:'sawtooth',v:.018,lp:1200,pan,at:1.4})}
 else if(k<.45)burst(rnd(1,2.2),{t:'highpass',f:2500,v:.07,k:'w',pan,a:.3})
 else if(k<.55){tone(48,1.2,{to:28,v:.22,pan,type:'sine'});burst(.8,{t:'lowpass',f:200,v:.2,k:'b',pan})}
 else if(k<.68){for(let i=0;i<rnd(2,4);i++)burst(.12,{f:rnd(1500,3000),q:4,v:.05,pan,at:i*.09})}
 else if(k<.78){const sp=zone=='market'||zone=='slum';if(sp){for(let i=0;i<7;i++)burst(rnd(.1,.3),{f:rnd(300,900),q:6,v:.035,pan,at:i*.22,k:'p'})}else{burst(1.8,{t:'bandpass',f:rnd(80,140),q:1,v:.1,k:'b',pan})}}
 else if(k<.88){for(let i=0;i<3;i++){tone(rnd(1800,2500),.02,{type:'square',v:.012,pan,lp:3000,at:i*.04})}burst(.4,{f:100,q:4,v:.07,k:'b',pan})}
 else{const f=rnd(70,110);for(let i=0;i<4;i++){tone(f,.14,{to:f*.5,v:.11,type:'triangle',pan,at:i*.5})}}}
function rain(v){rainI=v}
/* ---- música generativa ---- */
let mus=null,mmode='',mnext=0,mstep=0;
const CH={calm:[[50,57,62,65,69],[46,53,57,62,65],[43,50,55,58,62],[45,52,57,60,64]],dark:[[38,45,50,53],[36,43,48,51],[34,41,46,49],[33,40,45,48]],tense:[[38,44,50],[37,43,49],[38,44,50],[39,45,51]],cine:[[43,50,55,58],[41,48,53,57],[38,45,50,53],[36,43,48,52]],sad:[[45,52,57,60],[41,48,53,57],[43,50,55,59],[40,47,52,56]]};
const mf=n=>440*Math.pow(2,(n-69)/12);
function music(mode){if(!ready){mmode=mode;return}if(mode==mmode&&mus)return;mmode=mode;if(mus){clearInterval(mus);mus=null}if(!mode)return;mnext=now()+.2;mstep=0;
 mus=setInterval(()=>{if(!A||A.state!='running')return;const t=now();if(t<mnext-.3)return;const ch=CH[mmode]||CH.calm,c=ch[mstep%ch.length],len=mmode=='tense'?4:mmode=='cine'?9:12;
  const base=mmode=='dark'||mmode=='tense'?.5:1;
  for(const n of c){pad(mf(n-12),len+2,.05*base,t-.2+Math.random()*.15)}
  if(mmode=='calm'||mmode=='sad'){for(let i=0;i<6;i++){const nn=c[(i*2+Math.floor(Math.random()*3))%c.length]+12*(Math.random()<.5?1:2);bell(mf(nn),t+i*len/6+Math.random()*.4,.05)}}
  if(mmode=='dark'&&Math.random()<.7)bell(mf(c[0]+24),t+rnd(2,7),.03);
  if(mmode=='tense'){for(let i=0;i<8;i++)tone(mf(c[0]-24),.18,{type:'sine',v:.14,at:i*.5,bus:bMus})}
  if(mmode=='cine'){tone(mf(c[0]-24),len,{type:'sine',v:.18,bus:bMus,a:2});burst(len*.6,{t:'lowpass',f:200,to:900,v:.05,k:'b',bus:bMus,a:len*.4})}
  mnext=t+len;mstep++},400)}
function pad(f,dur,v,t){const g=A.createGain(),fl=A.createBiquadFilter();fl.type='lowpass';fl.frequency.setValueAtTime(400,t);fl.frequency.linearRampToValueAtTime(1500,t+dur*.5);fl.frequency.linearRampToValueAtTime(500,t+dur);
 for(const d of[-9,0,8]){const o=A.createOscillator();o.type='sawtooth';o.frequency.value=f;o.detune.value=d;o.connect(fl);o.start(t);o.stop(t+dur+1.5)}
 fl.connect(g);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+dur*.35);g.gain.linearRampToValueAtTime(v*.8,t+dur*.7);g.gain.linearRampToValueAtTime(.0001,t+dur+1.2);g.connect(bMus)}
function bell(f,t,v){const g=A.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+3.2);for(const [m,a] of[[1,1],[2.01,.35],[3.97,.15]]){const o=A.createOscillator(),gg=A.createGain();o.type='sine';o.frequency.value=f*m;gg.gain.value=a;o.connect(gg);gg.connect(g);o.start(t);o.stop(t+3.4)}g.connect(bMus)}
function setVol(k,v){V[k]=v;try{localStorage.setItem('mega_vol',JSON.stringify(V))}catch(e){}if(!A)return;if(k=='m')M.gain.value=v;if(k=='mu')bMus.gain.value=v;if(k=='sf')bSfx.gain.value=v;if(k=='am')bAmb.gain.value=v}
/* sons legados do código antigo */
function legacy(f,d,v,ty,n){if(!ready)return;tone(f,d,{type:ty==='sawtooth'?'triangle':ty,v:Math.min(.2,v),to:f*.5});if(n)burst(d,{v:v*n*.4,f:1500})}
function parry(){if(!ready)return;tone(2349,.55,{v:.1,type:'sine'});tone(3520,.5,{v:.07,type:'triangle',at:.012});tone(4699,.4,{v:.045,at:.024});tone(1568,.3,{to:3136,v:.06,type:'sine',at:.02});burst(.16,{f:7000,q:3,v:.09})}
function parryMiss(){if(!ready)return;burst(.12,{f:1800,to:500,q:1,v:.07});tone(420,.12,{to:260,v:.04,type:'triangle'})}
function dashS(){if(!ready)return;burst(.28,{f:600,to:3800,q:.9,v:.22});tone(220,.2,{to:90,v:.1,type:'triangle'})}
function tpS(){if(!ready)return;tone(300,.35,{to:2400,v:.1,type:'sine'});tone(450,.35,{to:3600,v:.06,type:'triangle',at:.05});burst(.4,{f:2000,to:7000,q:2,v:.1});tone(2600,.25,{to:900,v:.08,at:.2})}
return{init,V,shoot,hit,parry,parryMiss,dashS,tpS,ricochet,step,jump,land,hurt,die,heart,pickup,coin,click,deny,quest,complete,levelup,door,ach,buy,sleep,horn,robStep,servo,alert,charge,robMelee,robShot,robLaser,robDie,beat,spark,blip,engine,engineSet,setZone,ambUpdate,rain,music,setVol,legacy,tone,burst,get ready(){return ready},get ctx(){return A}}})();
