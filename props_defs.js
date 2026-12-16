/* MEGASTRUCTURE · props_defs: catálogo de props (modelos em voxel → sprites de 8 ângulos) */
(function(){
'use strict';
const G=window.PROPGEN,D=G.def,H=G.hash;
const sh=(c,f)=>{const r=Math.min(255,(c>>16&255)*f|0),g=Math.min(255,(c>>8&255)*f|0),b=Math.min(255,(c&255)*f|0);return r<<16|g<<8|b};
const mixc=(a,b,t)=>{const r=(a>>16&255)*(1-t)+(b>>16&255)*t,g=(a>>8&255)*(1-t)+(b>>8&255)*t,bl=(a&255)*(1-t)+(b&255)*t;return(r|0)<<16|(g|0)<<8|(bl|0)};
const WOOD=0x7a5a3a,WOOD2=0x8e6a44,WOODD=0x4e3824,STEEL=0x6a7078,IRON=0x34383e,WHITE=0xe4e4e0;
const hz=(x,y,z,k)=>H(Math.floor(x*40),Math.floor(y*40),Math.floor(z*40)+(k||0));

/* ---------- cadeiras ---------- */
function officeChair(col,base){return{w:.7,h:1.02,d:.7,ppm:40,solid:[.26,.26],sh:.45,build(M){
 for(let i=0;i<5;i++){const a=i*Math.PI*2/5+.3,x=Math.sin(a)*.3,z=Math.cos(a)*.3;M.line(0,.13,0,x,.075,z,.05,base);M.sph(x,.045,z,.045,IRON)}
 M.cyl(0,.1,0,.035,.3,0x9aa0a8);M.cyl(0,.36,0,.07,.07,IRON);
 M.box(0,.42,.01,.5,.1,.48,col);M.box(0,.5,.12,.44,.03,.28,sh(col,1.12),{noise:.05});
 M.box(0,.55,-.2,.46,.44,.09,col,{rx:-.1});M.box(0,.7,-.17,.34,.22,.03,sh(col,1.12),{rx:-.1,noise:.05});
 M.line(0,.4,-.08,0,.6,-.2,.05,IRON)}}}
D('chair_blue',officeChair(0x2f86e0,0xe6e6e6));
D('chair_red',officeChair(0xc83a3a,0xb8bcc2));
D('chair_green',officeChair(0x3f9a5a,0x30343a));
D('chair_wood',{w:.55,h:.95,d:.55,ppm:40,solid:[.22,.22],sh:.4,build(M){
 for(const sx of[-1,1])for(const sz of[-1,1])M.box(sx*.18,0,sz*.18,.05,.44,.05,WOOD);
 M.box(0,.44,0,.44,.045,.44,WOOD2);for(const sx of[-1,1])M.box(sx*.18,.48,-.19,.05,.46,.05,WOOD);
 for(let i=0;i<3;i++)M.box(0,.58+i*.11,-.19,.32,.07,.03,i%2?WOOD:WOOD2);
 M.line(-.18,.2,-.18,.18,.2,-.18,.03,WOODD);M.line(-.18,.2,.18,.18,.2,.18,.03,WOODD)}});
D('stool_metal',{w:.5,h:.72,d:.5,ppm:40,solid:[.2,.2],sh:.35,build(M){
 M.cyl(0,.66,0,.2,.07,0x8a3a3a);for(const a of[0,2.1,4.2])M.line(Math.sin(a)*.12,.66,Math.cos(a)*.12,Math.sin(a)*.2,0,Math.cos(a)*.2,.035,0x8a8e94);M.cyl(0,.25,0,.17,.025,0x8a8e94,{ri:.14})}});

/* ---------- mesas ---------- */
D('table_wood',{w:1.4,h:1,d:.9,solid:[.65,.4],sh:.75,build(M){
 for(const sx of[-1,1])for(const sz of[-1,1])M.box(sx*.6,0,sz*.33,.08,.72,.08,WOODD);
 M.box(0,.72,0,1.3,.06,.84,(x,y,z)=>(Math.floor((z+.5)*9)%2?WOOD2:WOOD));
 M.box(0,.64,0,1.1,.08,.64,WOODD);
 M.cyl(-.35,.78,.1,.05,.12,0xd8d8d0);M.cyl(.3,.78,-.1,.035,.24,0x3a6a3a);M.cyl(.3,1.02,-.1,.012,.06,0x3a6a3a);M.cyl(.05,.78,.15,.16,.015,0xd8d4c8)}});
D('desk_term',{w:1.4,h:1.3,d:.8,solid:[.65,.32],sh:.75,build(M){
 M.box(0,.7,0,1.3,.06,.68,0x6a5a48);for(const sx of[-1,1])M.box(sx*.62,0,0,.07,.7,.62,STEEL);M.box(0,.2,-.28,1.2,.4,.05,IRON);
 M.box(0,.76,-.1,.56,.46,.46,0xb8ad96);M.box(0,.76,-.1,.5,.05,.36,0xa49a84);
 M.box(-.01,.82,.14,.42,.34,.03,(x,y,z)=>{const r=Math.floor(y*32);if(r%2)return 0x1f8a78;return H(Math.floor(x*40),r,5)>.55?0x9afff0:0x35e8c8},{em:1});
 M.box(0,.76,.28,.46,.035,.16,0x8c8c82);for(let i=0;i<8;i++)M.box(-.18+i*.05,.8,.28,.035,.012,.1,0x5a5a56);
 M.cyl(.5,.76,.15,.04,.09,0xe8e0d0);M.cyl(-.5,.76,.1,.05,.02,IRON);M.line(-.5,.78,.1,-.42,1.12,.0,.02,IRON);M.sph(-.4,1.12,0,.05,0xffd890,{em:1})}});

/* ---------- barris, caixas, lixo ---------- */
function barrel(col,band,o){o=o||{};return{w:.8,h:o.fire?1.55:1,d:.8,solid:[.3,.3],sh:.45,build(M){
 M.cyl(0,0,0,.3,.9,(x,y,z)=>{const n=H(Math.floor(x*30),0,Math.floor(z*30))*.2;return o.rust&&y<.3&&hz(x,y,z,2)>.55?0x7a4020:sh(col,.88+n)});
 for(const y of[.06,.43,.8])M.cyl(0,y,0,.318,.05,band);
 M.cyl(0,.88,0,.27,.035,sh(col,.7));
 if(o.fire){M.cyl(0,.88,0,.27,.03,0x1a1410);M.sph(0,.99,0,.2,0xff6a1a,{em:1,sy:.7});M.sph(.02,1.17,0,.17,0xffa628,{em:1,sy:1.45});M.sph(-.03,1.34,.02,.1,0xffe27a,{em:1,sy:1.7});M.sph(.17,1.1,-.07,.07,0xffd45a,{em:1})}
 else{M.cyl(.1,.9,.1,.05,.03,0xb0b4b8);M.cyl(-.12,.9,-.08,.035,.03,0xb0b4b8)}
 if(o.toxic){M.box(0,.3,.3,.26,.34,.02,0xe8d020);M.box(0,.4,.32,.14,.06,.012,0x151510);M.box(0,.3,.32,.18,.04,.012,0x151510);M.sph(0,.2,.325,.025,0x5dff9a,{em:1,sx:1,sy:1,sz:.4});
  M.cyl(.04,.88,.02,.19,.02,0x5dff9a,{em:1,ri:.04})}
 if(o.leak){M.box(0,.45,.3,.07,.4,.03,0x4a8a30);M.box(0,.01,.55,.08,.01,.35,0x4a8a30)}}}}
D('barrel_rust',barrel(0x8a4a2a,0x5a3018,{rust:1}));
D('barrel_blue',barrel(0x2e5a8c,0x1e3a5a,{rust:1}));
D('barrel_red',barrel(0xa8302a,0x6a1c18,{}));
D('barrel_toxic',barrel(0x6a7a2a,0x3a4418,{toxic:1,rust:1}));
D('barrel_fire',barrel(0x5a4a40,0x2a2420,{fire:1,rust:1}));
const crateCol=(base,frame)=>(x,y,z,u,v,w)=>{const e=Math.min(u,1-u,w,1-w);if(e<.1)return frame;if(Math.floor(v*6.2)%1==0&&((v*6.2)%1)<.1)return sh(base,.7);return base};
D('crate_wood',{w:.9,h:.9,d:.9,solid:[.4,.4],sh:.55,build(M){M.box(0,0,0,.8,.8,.8,crateCol(WOOD2,WOOD),{ry:.12});M.line(-.3,.1,.4,.3,.7,.4,.05,WOODD,{noise:.05})}});
D('crate_stack',{w:1.2,h:1.5,d:1.2,solid:[.55,.5],sh:.7,build(M){M.box(0,0,0,.9,.85,.85,crateCol(WOOD2,WOOD),{ry:.08});M.box(.05,.85,0,.6,.55,.6,crateCol(0x9a7a4a,0x7a5a36),{ry:-.4});M.box(.6,0,.28,.5,.45,.5,crateCol(0x6a5030,0x4a3822),{ry:.5})}});
D('crate_ammo',{w:.7,h:.45,d:.5,ppm:44,solid:[.28,.18],sh:.4,build(M){M.box(0,0,0,.55,.32,.34,(x,y,z,u,v,w)=>{if(Math.abs(x)<.13&&z>0&&y>.1&&y<.24&&(Math.floor(x*34)%2))return 0xe8d050;return(v>.92)?0x3a4430:0x56683f});M.box(0,.32,0,.5,.03,.3,0x3a4430);M.line(-.12,.36,0,.12,.36,0,.03,0x1a1a1a)}});
D('crate_cardboard',{w:1.3,h:1,d:.9,solid:[.55,.35],sh:.6,build(M){
 const cb=b=>(x,y,z,u,v)=>Math.abs(x)<.03?0xdccb9c:H(Math.floor(x*20),Math.floor(y*20),Math.floor(z*20))>.93?0x8a6a40:sh(b,.9+H(Math.floor(y*10),0,0)*.1);
 M.box(-.2,0,0,.7,.5,.55,cb(0xb0905e),{ry:.1});M.box(-.15,.5,0,.5,.4,.45,cb(0xa88858),{ry:-.3});M.box(.42,0,.1,.5,.35,.5,cb(0xb89a68),{ry:.25})}});
D('bin_green',{w:.7,h:1,d:.7,solid:[.3,.3],sh:.45,build(M){
 M.cyl(0,0,0,.26,.82,(x,y,z)=>sh(0x2f6a45,.85+((Math.floor(Math.atan2(z,x)*5))%2?.08:0)+(y<.12?-.15:0)),{r1:.3});
 M.cyl(0,.82,0,.32,.07,0x244f34);M.box(0,.88,.1,.2,.03,.04,0x244f34);M.box(.2,.4,.27,.14,.18,.02,0xd8d040)}});
D('bin_grey',{w:.7,h:1,d:.7,solid:[.3,.3],sh:.45,build(M){
 M.cyl(0,0,0,.26,.82,(x,y,z)=>sh(0x7a7e84,.85+hz(x,y,z)*.2),{r1:.3});M.cyl(0,.82,0,.32,.07,0x4a4e54);M.sph(.14,.9,.06,.16,0x1d1d24,{noise:.3,sy:.7})}});
D('dumpster',{w:2.1,h:1.75,d:1.2,solid:[.95,.5],sh:1.1,build(M){
 M.box(0,0,0,1.9,.95,.95,(x,y,z,u,v)=>{let c=0x2e5a4a;if(Math.floor((x+1)*3.4)%1==0&&((x+1)*3.4)%1<.1)c=0x244a3c;if(v<.22&&hz(x,y,z,1)>.4)c=0x7a4a28;if(hz(x,y,z,3)>.97)c=0x7a4a28;return c});
 M.box(0,.95,.25,1.96,.07,.5,0x1f3a30);M.box(0,1.02,-.28,1.96,.06,.52,0x1f3a30,{rx:.95});
 for(const sx of[-.85,.85])M.cyl(sx,-.01,.45,.08,.08,IRON);
 M.sph(.2,1.02,-.15,.3,0x1d1d24,{noise:.3,sy:.8});M.sph(-.35,1.0,0,.26,0x2a2a32,{noise:.3,sy:.75});M.sph(.6,.98,.05,.2,0x24313a,{noise:.3})}});
D('trash_bags',{w:1.1,h:.7,d:1,solid:[.4,.35],sh:.6,build(M){const c=[0x1d1d24,0x2a2a30,0x24313a,0x1a1a20];
 const b=[[0,.22,0,.27],[.34,.18,.14,.22],[-.3,.19,.18,.23],[.04,.46,-.06,.22],[.22,.14,-.3,.19],[-.28,.15,-.26,.2]];
 b.forEach((q,i)=>{M.sph(q[0],q[1],q[2],q[3],c[i%4],{noise:.35,sy:.85});M.cyl(q[0],q[1]+q[3]*.75,q[2],.05,.12,0x3a3a42,{r1:.01})})}});
D('cone',{w:.55,h:.75,d:.55,ppm:44,solid:[.15,.15],sh:.3,build(M){M.box(0,0,0,.42,.04,.42,0x4a2a14);
 M.cyl(0,.04,0,.17,.66,(x,y)=>(y>.22&&y<.34)||(y>.42&&y<.5)?0xe8e8e0:0xe8601a,{r1:.035})}});
D('tires3',{w:.8,h:.85,d:.8,solid:[.33,.33],sh:.55,build(M){const f=(x,y,z,a)=>(Math.round(a*9)%2)?0x2e2e32:0x46464c;
 M.cyl(0,0,0,.33,.2,f,{ri:.17});M.cyl(.02,.2,-.01,.33,.2,f,{ri:.17});M.cyl(-.01,.4,.02,.33,.2,f,{ri:.17});M.cyl(0,.6,0,.33,.2,f,{ri:.17})}});
D('tire1',{w:.8,h:.4,d:.8,solid:[.33,.33],sh:.55,build(M){M.cyl(0,0,0,.33,.2,(x,y,z,a)=>(Math.round(a*9)%2)?0x2e2e32:0x46464c,{ri:.17});M.cyl(.2,0,.15,.3,.2,(x,y,z,a)=>(Math.round(a*9)%2)?0x2e2e32:0x46464c,{ri:.15})}});

/* ---------- máquinas e eletrônicos ---------- */
function vend(body,neon){return{w:1,h:1.95,d:.9,solid:[.45,.4],sh:.55,build(M){
 M.box(0,0,0,.88,1.85,.78,(x,y,z,u,v)=>sh(body,.85+H(Math.floor(y*14),Math.floor(x*14),Math.floor(z*14))*.12));
 M.box(-.06,.5,.39,.58,1.1,.03,0x14202a);
 const pal=[0xe8503a,0x3ac0e8,0xf0c83a,0x6ad85a,0xff7ab0,0xffffff];
 for(let r=0;r<5;r++)for(let c=0;c<3;c++){M.box(-.22+c*.16,.62+r*.2,.4,.12,.15,.02,pal[(r*3+c)%pal.length],{em:1});M.box(-.22+c*.16,.6+r*.2,.4,.13,.015,.025,0x808890)}
 M.box(.33,.9,.39,.16,.62,.03,0x24282e);for(let i=0;i<4;i++)M.box(.33,1.05+i*.1-.2,.41,.08,.05,.02,i==2?0xff3a3a:0x9ab0c0,{em:i==2});
 M.box(-.06,.12,.39,.5,.22,.03,0x07070a);M.box(.33,.62,.4,.1,.04,.02,0x0a0a0a);
 M.box(0,1.62,.39,.8,.2,.03,neon,{em:1});M.box(0,1.62,.405,.62,.04,.02,0xffffff,{em:1})}}}
D('vending_red',vend(0xa83a30,0xff3a4a));D('vending_blue',vend(0x2a5a9a,0x35e8ff));D('vending_purple',vend(0x5a3a8a,0xff3ea5));
D('tv_crt',{w:.8,h:1,d:.6,ppm:40,solid:[.3,.22],sh:.4,build(M){
 for(const sx of[-1,1])for(const sz of[-1,1])M.box(sx*.24,0,sz*.15,.06,.1,.06,IRON);
 M.box(0,.1,0,.62,.48,.5,0xb8ae98);M.box(0,.1,-.1,.5,.4,.4,0x9a907c);
 M.box(-.06,.16,.24,.4,.34,.03,(x,y,z)=>{const g=H(Math.floor(x*40),Math.floor(y*40),Math.floor(y*5))>.5?.85:.4;return((g*70+30)|0)<<16|((g*200+25)|0)<<8|((g*210+30)|0)},{em:1});
 for(let i=0;i<3;i++)M.cyl(.23,.18+i*.11,.25,.025,.03,0x3a3a3a);M.line(0,.58,0,-.26,.95,-.06,.018,0xaaaaaa);M.line(0,.58,0,.27,.9,-.06,.018,0xaaaaaa)}});
D('fridge',{w:.9,h:1.85,d:.85,solid:[.36,.35],sh:.5,build(M){
 M.box(0,0,0,.72,1.76,.7,(x,y,z,u,v)=>{if(z>.25&&Math.abs(y-1.15)<.014)return 0x3a3a34;let c=0xcdccc0;const dirt=(1-v)*.28+hz(x,y,z,4)*.1+(hz(x,y,z,9)>.96?.35:0);return sh(c,1-dirt)});
 M.box(.29,.55,.36,.04,.45,.05,0x8a8e92);M.box(.29,1.22,.36,.04,.4,.05,0x8a8e92);
 M.box(-.15,1.4,.355,.08,.08,.012,0xe84a4a);M.box(-.03,1.35,.355,.07,.07,.012,0x4a8ae8);M.box(0,.01,.34,.66,.05,.03,0x2a2a2a)}});
D('electric_box',{w:1.1,h:2.15,d:.8,solid:[.38,.2],sh:.45,build(M){
 M.box(0,0,0,.72,1.3,.36,(x,y,z,u,v)=>{if(z>.1&&Math.abs(x)<.012)return 0x2a2e34;if(z>.1&&y>.95&&y<1.0)return 0x2a2e34;return sh(0x5a6068,.9+hz(x,y,z)*.2)});
 for(let i=0;i<4;i++)M.box(0,.2+i*.06,.18,.4,.02,.02,0x1a1c20);
 const lc=[0xff3a2f,0x5dff9a,0xffb22e,0x5dff9a];for(let i=0;i<4;i++)M.box(-.22+i*.11,1.1,.185,.05,.05,.02,lc[i],{em:1});
 M.box(.22,.65,.185,.2,.26,.012,0xe8d020);M.box(.22,.65,.195,.04,.14,.01,0x151510);
 M.cyl(-.2,1.3,-.1,.05,.85,0x7a7e84);M.line(.1,1.3,-.1,.1,2.0,-.15,.03,0x1a1a1e);M.line(.2,1.3,-.1,.28,1.9,-.1,.025,0x2a2a2e);
 M.line(.36,1.0,.1,.45,.4,.25,.03,0x1a1a1e);M.line(.45,.4,.25,.42,0,.4,.03,0x1a1a1e);M.line(.36,.8,.1,.5,.5,.0,.02,0x7a2a2a)}});
D('jukebox',{w:1.1,h:1.7,d:.8,solid:[.42,.3],sh:.5,build(M){
 M.box(0,0,0,.84,1.15,.56,(x,y)=>sh(0x5a2a2a,.9+H(Math.floor(y*20),0,1)*.15));M.cyl(0,1.15,0,.42,.56,0x6a3030,{axis:'z'});
 M.box(0,.55,.28,.6,.55,.02,(x)=>{const i=Math.floor((x+.3)*7)%4;return[0xff3ea5,0x35e8ff,0xffb22e,0x9a6bff][i]},{em:1});
 M.cyl(0,1.15,.275,.3,.02,(x,y)=>y>0?0xffd890:0xffd890,{axis:'z',em:1,ri:.2});M.box(0,.2,.28,.6,.2,.02,0x1a0f0f);M.box(0,.4,.28,.5,.05,.02,0xd8c8a0)}});
D('floor_lamp',{w:.55,h:1.7,d:.55,ppm:40,solid:[.12,.12],sh:.3,build(M){
 M.cyl(0,0,0,.15,.04,IRON);M.cyl(0,.04,0,.02,1.3,0x8a7a5a);M.cyl(0,1.3,0,.22,.3,0xffc070,{r1:.14,em:1});M.cyl(0,1.58,0,.15,.02,0x7a5a30)}});

/* ---------- móveis, rua ---------- */
function sofa(col){return{w:2,h:1,d:1,solid:[.9,.4],sh:.9,build(M){
 const st=(x,y,z)=>{const h=hz(x,y,z,6);return h>.9?sh(col,.6):sh(col,.9+h*.18)};
 M.box(0,.1,0,1.8,.3,.82,st);for(let i=-1;i<=1;i++)M.box(i*.57,.4,.08,.56,.16,.62,(x,y,z)=>sh(st(x,y,z),1.1));
 M.box(0,.4,-.34,1.8,.5,.16,st,{rx:-.1});for(const s of[-1,1])M.box(s*.88,.1,0,.2,.52,.82,st);
 M.box(-.55,.56,.0,.34,.3,.1,0xd8a830,{ry:.4,rx:-.5});for(const s of[-1,1])M.box(s*.8,0,.35,.06,.1,.06,WOODD)}}}
D('sofa_wine',sofa(0x8a2a3a));D('sofa_ochre',sofa(0xa88a3a));D('sofa_teal',sofa(0x2a7a7a));
D('bench',{w:1.8,h:.95,d:.6,solid:[.8,.22],sh:.7,build(M){
 for(let i=0;i<3;i++){M.box(0,.44,-.16+i*.16,1.6,.04,.13,i%2?WOOD:WOOD2);M.box(0,.6+i*.12,-.24,1.6,.1,.03,i%2?WOOD2:WOOD)}
 for(const s of[-1,1]){M.box(s*.7,0,.12,.06,.44,.06,0x5a3a30);M.box(s*.7,0,-.12,.06,.9,.06,0x5a3a30)}M.box(0,.2,.12,1.4,.04,.04,0x5a3a30)}});
D('bench_stone',{w:1.8,h:.65,d:.7,solid:[.8,.3],sh:.7,build(M){M.box(0,.3,0,1.7,.12,.5,(x,y,z)=>sh(0x7a7a80,.85+hz(x,y,z)*.25));for(const s of[-1,1])M.box(s*.65,0,0,.2,.3,.45,(x,y,z)=>sh(0x6a6a70,.85+hz(x,y,z)*.25))}});
D('hydrant',{w:.6,h:.9,d:.6,ppm:44,solid:[.15,.15],sh:.3,build(M){
 M.cyl(0,0,0,.14,.55,0xc8281e,{r1:.12});M.cyl(0,.05,0,.17,.05,0x8a1a14);M.sph(0,.58,0,.13,0xc8281e,{sy:.8});M.cyl(0,.68,0,.04,.06,0xe8c030);
 M.cyl(0,.38,0,.07,.4,0xa81e16,{axis:'x'});for(const s of[-1,1])M.cyl(s*.22,.38,0,.055,.05,0xe8c030,{axis:'x'});M.cyl(0,.35,.16,.06,.1,0xe8c030,{axis:'z'})}});
D('extinguisher',{w:.35,h:.6,d:.35,ppm:48,solid:[.1,.1],sh:.25,build(M){
 M.cyl(0,0,0,.075,.4,0xc0202a);M.sph(0,.4,0,.075,0xc0202a);M.cyl(0,.46,0,.03,.07,0x2a2a2a);M.box(0,.5,.02,.09,.02,.14,0x2a2a2a);M.line(.05,.46,0,.1,.3,.05,.015,0x1a1a1a);M.box(0,.2,.073,.07,.14,.01,0xf0f0e8)}});
D('plant',{w:.9,h:1.35,d:.9,solid:[.2,.2],sh:.45,build(M){
 M.cyl(0,0,0,.15,.34,(x,y)=>y<.05?0x7a3a20:0xa5532f,{r1:.21});M.cyl(0,.32,0,.2,.03,0x2a1c10);
 const L=[0x2f7a3a,0x3f9a4a,0x245a2c,0x57b060];for(let i=0;i<9;i++){const a=i*.7,r=.15+H(i,1,1)*.2,y=.55+H(i,2,2)*.6;M.line(0,.34,0,Math.sin(a)*r,y-.08,Math.cos(a)*r,.025,0x2a5a2a);M.sph(Math.sin(a)*r,y,Math.cos(a)*r,.15+H(i,3,3)*.07,L[i%4],{noise:.3,sy:.7})}}});
D('plant_dead',{w:.9,h:1.2,d:.9,solid:[.2,.2],sh:.4,build(M){
 M.cyl(0,0,0,.15,.34,0x6a4a38,{r1:.21});M.cyl(0,.32,0,.2,.03,0x2a1c10);
 for(let i=0;i<6;i++){const a=i*1.1,r=.15+H(i,1,1)*.22,y=.6+H(i,2,2)*.45;M.line(0,.34,0,Math.sin(a)*r,y,Math.cos(a)*r,.03,0x5a4a30);if(i%2)M.sph(Math.sin(a)*r,y,Math.cos(a)*r,.07,0x7a6a3a,{noise:.3,sy:.6})}}});
D('brazier',{w:.8,h:1.6,d:.8,solid:[.25,.25],sh:.45,build(M){const fc=0xff8a2a;
 for(let i=0;i<3;i++){const a=i*2.1;M.line(Math.sin(a)*.3,0,Math.cos(a)*.3,Math.sin(a)*.12,.75,Math.cos(a)*.12,.045,0x2a2a2e)}
 M.cyl(0,.72,0,.3,.14,0x5a4a3a,{r1:.34,ri:.0});M.cyl(0,.86,0,.3,.02,0x1a1410);
 M.sph(0,.95,0,.22,0xff5a1a,{em:1,sy:.7});M.sph(.02,1.15,0,.17,fc,{em:1,sy:1.5});M.sph(-.02,1.35,.02,.09,0xffe27a,{em:1,sy:1.8})}});
D('brazier_violet',{w:.8,h:1.6,d:.8,solid:[.25,.25],sh:.45,build(M){
 for(let i=0;i<3;i++){const a=i*2.1;M.line(Math.sin(a)*.3,0,Math.cos(a)*.3,Math.sin(a)*.12,.75,Math.cos(a)*.12,.045,0x2a2a34)}
 M.cyl(0,.72,0,.3,.14,0x4a4458,{r1:.34});M.cyl(0,.86,0,.3,.02,0x14101c);
 M.sph(0,.95,0,.22,0x6a3ae0,{em:1,sy:.7});M.sph(.02,1.15,0,.17,0x9a6bff,{em:1,sy:1.5});M.sph(-.02,1.35,.02,.09,0xd8c0ff,{em:1,sy:1.8})}});
D('idol',{w:.9,h:2.35,d:.9,solid:[.3,.3],sh:.6,build(M){
 const st=(x,y,z)=>{const h=hz(x,y,z,7);return y<.9&&h>.62?0x4a6a3a:sh(0x7a7a84,.82+h*.3)};
 M.box(0,0,0,.66,.45,.66,st);M.box(0,.45,0,.5,.1,.5,st);
 for(const s of[-1,1])M.box(s*.1,.55,0,.15,.55,.16,st);M.box(0,1.08,0,.44,.62,.28,st);
 for(const s of[-1,1]){M.line(s*.24,1.55,0,s*.26,1.8,.14,.1,st);M.line(s*.26,1.8,.14,s*.1,2.0,.24,.09,st)}
 M.sph(0,1.86,0,.15,st);M.box(0,1.82,.1,.32,.07,.08,0x14101c);M.sph(0,2.12,.28,.12,0x9a6bff,{em:1})}});
D('vase',{w:.8,h:1.5,d:.8,solid:[.25,.25],sh:.45,build(M){
 M.sph(0,.4,0,.3,(x,y)=>(Math.floor(y*14)%3==0)?0xd8d0b0:0x2a4a7a,{sy:1.3});M.cyl(0,.72,0,.1,.2,0x2a4a7a,{r1:.13});M.cyl(0,.89,0,.14,.03,0xd8d0b0);
 for(let i=0;i<6;i++){const a=i*1.05;M.line(0,.9,0,Math.sin(a)*.2,1.3+H(i,0,0)*.15,Math.cos(a)*.2,.02,0x9a8a4a)}}});
D('cabinet',{w:.7,h:1.4,d:.75,solid:[.26,.3],sh:.5,build(M){
 M.box(0,0,0,.5,1.35,.6,(x,y,z)=>{if(z>.25&&(Math.abs(y-.34)<.012||Math.abs(y-.68)<.012||Math.abs(y-1.02)<.012))return 0x1a1c20;return sh(STEEL,.9+hz(x,y,z)*.15)});
 for(let i=0;i<4;i++){M.box(0,.12+i*.34,.3,.16,.025,.03,0xa8acb0);M.box(0,.22+i*.34,.31,.14,.06,.012,0xd8d4c0)}
 M.box(0,.68,.3,.44,.3,.14,0x5a6068)}});
D('bed_old',{w:1.2,h:.7,d:2.1,solid:[.55,.95],sh:1,build(M){
 for(const sx of[-1,1])for(const sz of[-1,1])M.box(sx*.52,0,sz*.95,.07,.3,.07,0x3a2c24);
 M.box(0,.28,0,1.04,.1,1.98,0x4a3626);M.box(0,.38,0,.98,.2,1.9,(x,y,z)=>hz(x,y,z,2)>.8?0xa08a58:H(Math.floor(x*5),0,Math.floor(z*5))>.8?0xb89c66:0xc8baa0,{noise:.08});
 M.box(0,.58,-.72,.6,.11,.38,0xd8d0c0);M.box(0,.58,.25,.94,.05,1.0,0x6a3a3a,{noise:.15});M.box(0,.28,-.99,1.04,.5,.06,0x3a2c24)}});
D('tv_static_stand',{w:1,h:1.6,d:.7,solid:[.3,.25],sh:.5,build(M){M.box(0,0,0,.7,.5,.5,0x3a2c24);M.box(-.02,.5,0,.6,.5,.46,0x2a2a2e);
 M.box(-.04,.56,.23,.4,.36,.03,(x,y,z)=>H(Math.floor(x*34),Math.floor(y*34),7)>.5?0x9ad8ff:0x2a5a7a,{em:1});M.cyl(.24,.7,.23,.025,.03,0x6a6a6a)}});
D('sandbags',{w:1.6,h:.8,d:.9,solid:[.65,.3],sh:.8,build(M){const c=[0x8a7a52,0x7a6a46,0x968660];
 for(let r=0;r<3;r++)for(let i=0;i<(r==2?2:3);i++)M.sph(-.5+i*.5+(r%2)*.25+(r==2?.25:0),.13+r*.2,0,.28,c[(i+r)%3],{sx:1.1,sy:.55,sz:.75,noise:.3})}});
})();
