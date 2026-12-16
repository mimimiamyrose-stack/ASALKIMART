/* MEGASTRUCTURE · clouds.js — nuvens volumétricas (raymarching) integradas à chuva e aos trovões
   Camada de nuvens entre os prédios altos e o teto da megaestrutura. Custo só onde o céu aparece:
   o volume é um cubo desenhado POR TRÁS (BackSide) com teste de profundidade, então todo pixel
   tapado por prédio/chão/céu-teto é descartado pela GPU antes de rodar o shader.
   Otimizações:
   · ruído 3D por UMA leitura de textura 2D (truque do canal deslocado) — sem textura 3D, funciona em WebGL1
   · forma barata primeiro; erosão de detalhe e iluminação só onde há nuvem de verdade
   · passos adaptativos (>=4 m) + jitter fixo, saída antecipada quando opaco, alcance máx. 300 m
   · 3 níveis de qualidade (alto / médio-celular / baixo) e governador de FPS que desce sozinho até desligar
   · some dentro de interiores e durante cutscenes
   Tudo em try/catch: se algo falhar, o jogo segue sem nuvens. */
(function(){
const FX=window.MEGAFX||(window.MEGAFX={err:[]});
const note=(w,e)=>{try{console.error('CLOUDS '+w,e);(FX.err=FX.err||[]).push('nuvens '+w+': '+(e&&e.message||e))}catch(_){}};
try{
const C=CITY,MOB=!!touch,qCfg=()=>((typeof CFG!=='undefined'&&CFG.q)|0);

/* ---------- parâmetros de ajuste ---------- */
const K={
 y0:60,y1:166.5,half:240,    /* caixa do volume: termina antes das vigas do teto (que descem até y=167) */
 maxD:300,                   /* alcance máximo do raio (a neblina engole além disso) */
 fogK:.62,                   /* fração da neblina do jogo aplicada às nuvens (para não sumirem) */
 wind:[2.2,1.3],             /* m/s */
 tau:4                       /* segundos para as nuvens se formarem/dissiparem quando a chuva muda */
};

/* ---------- ruído: branco 256², canal G = R deslocado (37,17) => ruído de valor 3D com 1 leitura ---------- */
function mkNoise(){
 const N=256,r=new Uint8Array(N*N);let s=0x9e3779b9;
 for(let i=0;i<N*N;i++){s^=s<<13;s^=s>>>17;s^=s<<5;s>>>=0;r[i]=(Math.imul(s,2654435761)>>>24)&255}
 const d=new Uint8Array(N*N*4);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;d[i*4]=r[i];d[i*4+1]=r[((y+17)&255)*N+((x+37)&255)];d[i*4+2]=0;d[i*4+3]=255}
 const t=new T.DataTexture(d,N,N,T.RGBAFormat,T.UnsignedByteType);
 t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;t.flipY=false;t.needsUpdate=true;return t}

const VS=
'uniform vec3 uBox;varying vec3 vW;\n'+
'void main(){vec3 w=vec3(cameraPosition.x+position.x*2.*uBox.x,mix(uBox.y,uBox.z,position.y+.5),cameraPosition.z+position.z*2.*uBox.x);\n'+
' vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}';

const FS=
'uniform sampler2D tN;\n'+
'uniform float uCov,uQ,uSteps,uBase,uTop,uFl,uFogD,uMaxD,uDark;\n'+
'uniform vec3 uOff,uLD,uLC,uBolt,uFogC,uAmbL,uAmbH,uCity;\n'+
'varying vec3 vW;\n'+
/* ruído de valor 3D, interpolação suave, 1 leitura */
'float n3(vec3 x){vec3 p=floor(x),f=fract(x);f=f*f*(3.-2.*f);\n'+
' vec2 uv=(p.xy+vec2(37.,17.)*p.z+f.xy+.5)*.00390625;vec2 rg=texture2D(tN,uv).xy;return mix(rg.x,rg.y,f.z);}\n'+
/* forma: massas largas + perfil vertical (base reta, topo arredondado). barata: 2 leituras */
'float shp(vec3 p){\n'+
' float y=(p.y-uBase)/(uTop-uBase);if(y<=0.||y>=1.)return 0.;\n'+
' vec3 q=p*vec3(.0105,.0165,.0105)+uOff;\n'+
' float n0=n3(q),n1=n3(q*2.13+vec3(5.2,1.3,8.7));\n'+
' float n=n0*.62+n1*.30+n3(q*4.37+vec3(1.9,6.1,2.3))*.08;\n'+
' float pr=smoothstep(0.,.14,y)*(1.-smoothstep(.40,1.,y));\n'+
' n+=(pr-.5)*.30;\n'+
' float th=1.-uCov;\n'+
/* base irregular (barriga em gomos) e topo suave */
' float bz=.05+.34*n1;\n'+
' return smoothstep(th,th+.085+.26*uDark,n)*smoothstep(bz,bz+.12,y)*(1.-smoothstep(.80,1.,y));}\n'+
/* erosão de detalhe (bordas esfiapadas / couve-flor) */
'float ero(vec3 p,float d,float near){\n'+
' vec3 q=p*vec3(.052,.075,.052)+uOff*5.;\n'+
' float e=n3(q);if(uQ>2.5){e=e*.5+n3(q*2.43+vec3(3.1,7.7,1.9))*.3;e+=near*n3(q*5.7+vec3(9.3,2.2,4.8))*.2;e+=(1.-near)*.2*e;}\n'+
' e=e*e*(3.-2.*e);\n'+
' return clamp((d-(1.-e)*.85*(1.-d*.22))/.45,0.,1.);}\n'+
'float hg(float c,float g){float g2=g*g;return(1.-g2)/pow(1.+g2-2.*g*c,1.5)*.0796;}\n'+
'void main(){\n'+
' vec3 ro=cameraPosition,rd=normalize(vW-ro);float far=length(vW-ro);\n'+
' float iy=1./(rd.y>=0.?max(rd.y,1e-3):min(rd.y,-1e-3));\n'+
' float ta=(uBase-ro.y)*iy,tb=(uTop-ro.y)*iy;\n'+
' float t0=max(min(ta,tb),0.),t1=min(max(ta,tb),min(far,uMaxD));\n'+
' if(t1<=t0){gl_FragColor=vec4(0.);return;}\n'+
' float n=min(uSteps,max(4.,floor((t1-t0)/4.)));float dt=(t1-t0)/n;\n'+
' float jit=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));\n'+
' float t=t0+dt*jit;\n'+
' float cs=dot(rd,uLD);float ph=hg(cs,.55)*.6+hg(cs,-.25)*.4+.07;\n'+   /* silver lining + retro-espalhamento */
' float Tr=1.,wd=0.,ws=0.;vec3 col=vec3(0.);\n'+
' for(int i=0;i<20;i++){\n'+
'  if(float(i)>=n)break;\n'+
'  vec3 p=ro+rd*t;float d=shp(p);\n'+
'  if(d>.012){\n'+
'   if(uQ>1.5&&t<190.)d=ero(p,d,1.-smoothstep(40.,120.,t));\n'+
'   if(d>.012){\n'+
'    float y=(p.y-uBase)/(uTop-uBase);\n'+
'    float sh=0.,sd=0.;\n'+
'    if(uQ>1.5){sh=shp(p+uLD*9.)*9.;sd=shp(p-vec3(0.,9.,0.))*9.;if(uQ>2.5){sh+=shp(p+uLD*26.)*17.;sd+=shp(p-vec3(0.,24.,0.))*15.;}}else{sh=(1.-y)*14.*uCov;sd=y*14.*uCov;}\n'+
'    float tl=exp(-sh*.07),tc=exp(-sd*.075);\n'+
'    vec3 L=uLC*(tl*ph*3.1+pow(tl,.3)*.05)+uCity*(tc*.8+.2*tl)+mix(uAmbL,uAmbH,y)*(1.-.4*d);\n'+
/* trovão: clarão global + brilho forte perto do raio */
'    if(uFl>.002){float bd=length(p-uBolt);L+=vec3(.62,.74,1.)*uFl*(.30+1.5/(1.+bd*bd*.00035));}\n'+
'    float a=1.-exp(-d*dt*.052);\n'+
'    col+=Tr*a*L;wd+=Tr*a*t;ws+=Tr*a;Tr*=1.-a;\n'+
'    if(Tr<.03)break;}\n'+
'  }\n'+
'  t+=dt;\n'+
' }\n'+
' float al=1.-Tr;if(al<.004){gl_FragColor=vec4(0.);return;}\n'+
' float dist=ws>0.?wd/ws:t1;\n'+
' float fk=uFogD*dist,ff=1.-exp(-fk*fk);\n'+
' float fade=1.-smoothstep(uMaxD*.62,uMaxD,dist);\n'+
' col=(col*(1.-ff)+uFogC*ff*al)*fade;al*=fade;\n'+
' gl_FragColor=vec4(col,al);}';

/* ---------- material + malha ---------- */
const tex=mkNoise();
const U={
 tN:{value:tex},uBox:{value:new T.Vector3(K.half,K.y0,K.y1)},
 uCov:{value:.4},uQ:{value:MOB?2:3},uSteps:{value:MOB?11:18},uBase:{value:116},uTop:{value:166},uFl:{value:0},uMaxD:{value:K.maxD},uDark:{value:0},
 uFogD:{value:.004},uFogC:{value:new T.Color(0x1c1916)},
 uOff:{value:new T.Vector3()},uLD:{value:new T.Vector3(.4,.8,.45).normalize()},uLC:{value:new T.Color(.9,.9,.92)},
 uBolt:{value:new T.Vector3(0,110,0)},uCity:{value:new T.Color(.3,.22,.17)},uAmbL:{value:new T.Color(.1,.062,.036)},uAmbH:{value:new T.Color(.06,.095,.12)}
};
const mat=new T.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,depthTest:true,side:T.BackSide,premultipliedAlpha:true,fog:false});
const mesh=new T.Mesh(new T.BoxGeometry(1,1,1),mat);
mesh.frustumCulled=false;mesh.renderOrder=-5;mesh.userData.keep=1;mesh.userData.clouds=1;mesh.matrixAutoUpdate=false;mesh.visible=false;

/* ---------- estado e qualidade ---------- */
const TIERS={3:{steps:18},2:{steps:11},1:{steps:7}};
const S={on:true,tier:MOB?2:3,rk:-1,ox:0,oz:0,tt:0,last:performance.now()/1000,acc:0,n:0,bad:0,lowMs:0};
if(qCfg()===1)S.tier=1;
function setTier(t){S.tier=t;if(t<=0){mesh.visible=false;return}U.uQ.value=t;U.uSteps.value=TIERS[t].steps}
setTier(S.tier);

/* governador: desce de nível se o FPS continuar baixo mesmo com a resolução dinâmica no mínimo */
function govern(dt){
 if(dt>.25||document.hidden||C.cin||C.inside||FX.cloudGov===false){S.acc=0;S.n=0;return}
 S.acc+=dt;S.n++;if(S.acc<2.4)return;
 const avg=S.acc/S.n;S.acc=0;S.n=0;
 const lowRes=(FX.rs==null)||FX.rs<=.85||!FX.dyn;
 if(avg>1/33&&lowRes){if(++S.bad>=2){S.bad=0;if(S.tier>1){setTier(S.tier-1);try{C.toast('Nuvens: qualidade reduzida','Para manter o FPS')}catch(_){}}else if(avg>1/22){setTier(0);FX.clouds=false;try{C.toast('Nuvens desativadas','FPS muito baixo')}catch(_){}}}}
 else S.bad=Math.max(0,S.bad-1)}

/* ---------- atualização por quadro (roda dentro do render da cena, após os trovões) ---------- */
const ld=new T.Vector3();
mesh.onBeforeRender=function(){
 try{
  const now=performance.now()/1000,dt=Math.min(.1,now-S.last);S.last=now;
  const r=Math.min(1,C.rain||0);
  if(S.rk<0)S.rk=r;S.rk+=(r-S.rk)*(1-Math.exp(-dt/K.tau));
  const rk=Math.min(1,S.rk*1.15),sp=1+1.2*rk;
  S.ox+=K.wind[0]*sp*dt;S.oz+=K.wind[1]*sp*dt;S.tt+=dt;
  U.uOff.value.set(-S.ox*.0105,S.tt*.0035,-S.oz*.0105);
  U.uCov.value=.40+.54*rk;U.uBase.value=114-40*rk;U.uTop.value=164-14*rk;U.uDark.value=rk;
  /* luz: direção do sol do jogo; escurece e esfria na tempestade; teto laranja da cidade ilumina a barriga */
  if(typeof dl!=='undefined'&&dl&&dl.target){ld.copy(dl.position).sub(dl.target.position);if(ld.lengthSq()>1e-4)U.uLD.value.copy(ld.normalize())}
  const li=.62-.30*rk;U.uLC.value.setRGB(.96*li,.94*li,1.*li);
  U.uCity.value.setRGB(.31+.02*rk,.25+.02*rk,.21+.01*rk);U.uAmbL.value.setRGB(.04+.02*rk,.032+.012*rk,.026+.004*rk);
  U.uAmbH.value.setRGB(.062-.03*rk,.098-.04*rk,.125-.045*rk);
  const f=FX.flash?FX.flash():0;U.uFl.value=f;
  if(FX.bolt)U.uBolt.value.set(FX.bolt[0],118,FX.bolt[1]);
  const sc_=(typeof sc!=='undefined'&&sc.fog)?sc.fog:null;
  if(sc_){U.uFogD.value=sc_.density*K.fogK;U.uFogC.value.copy(sc_.color)}
  govern(dt);
 }catch(e){note('quadro',e);mesh.visible=false;FX.clouds=false}};

/* liga/desliga: some em interiores e cutscenes (palco próprio); respeita FX.clouds */
function vis(){mesh.visible=FX.clouds!==false&&S.tier>0&&!C.inside&&!C.cin}
sc.add(mesh);
/* visibilidade checada a cada quadro por um gancho leve no render da cena */
const oRender=R.render.bind(R);
R.render=function(s,c){if(s===sc)try{vis()}catch(_){}return oRender(s,c)};

FX.clouds=true;FX.cloudQ=t=>{if(t===undefined)return S.tier;setTier(t|0);FX.clouds=t>0;return S.tier};FX.cloudMesh=mesh;FX.cloudU=U;FX.cloudK=K;FX.cloudState=S;
}catch(e){note('init',e)}
})();
