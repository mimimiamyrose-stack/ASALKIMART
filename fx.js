/* MEGASTRUCTURE · FX leve: bloom + poças refletivas + sombras dinâmicas + trovões */
(function(){
const FX=window.MEGAFX={on:true,bloom:true,puddles:true,shadows:true,bshadows:!touch,far:true,storm:true,gov:true,lvl:0,rs:1,err:[]};
const toast=(a,b)=>{try{CITY.toast(a,b)}catch(e){}};const fail=(w,e)=>{console.error('MEGAFX '+w,e);FX.err.push(w+': '+(e&&e.message||e));toast('FX: '+w+' desativado',String(e&&e.message||e).slice(0,70))};
const C=CITY,MOB=touch;
const orig=R.render.bind(R);
const V2=T.Vector2,rnd=(a,b)=>a+Math.random()*(b-a);
const q=()=>((typeof CFG!=='undefined'&&CFG.q)|0);

/* ---------- alvos de render ---------- */
let W=0,H_=0,rt0,rtH,b0,b1,c0,c1;
const lin={minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat,depthBuffer:false,stencilBuffer:false};
let msaa=!MOB&&R.capabilities.isWebGL2&&!!T.WebGLMultisampleRenderTarget;
function mkRT(w,h){return new T.WebGLRenderTarget(Math.max(2,w|0),Math.max(2,h|0),lin)}
function sizeRTs(){const s=R.getDrawingBufferSize(new V2()),w=Math.max(2,Math.round(s.x*FX.rs)),h=Math.max(2,Math.round(s.y*FX.rs));if(w===W&&h===H_&&rt0)return;W=w;H_=h;
 [rt0,rtH,b0,b1,c0,c1].forEach(r=>r&&r.dispose());
 const o={minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat,depthBuffer:true,stencilBuffer:false};
 rt0=msaa?new T.WebGLMultisampleRenderTarget(w,h,o):new T.WebGLRenderTarget(w,h,o);
 if(msaa)rt0.samples=4;
 rtH=mkRT(w/2,h/2);b0=mkRT(w/4,h/4);b1=mkRT(w/4,h/4);c0=mkRT(w/8,h/8);c1=mkRT(w/8,h/8)}

/* ---------- passes de tela cheia ---------- */
const fsG=new T.BufferGeometry();fsG.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));
const fsCam=new T.OrthographicCamera(-1,1,1,-1,0,1),fsScene=new T.Scene(),fsMesh=new T.Mesh(fsG,null);fsMesh.frustumCulled=false;fsScene.add(fsMesh);
const VS='varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
const mkM=(fs,u)=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false});
const mDown=mkM('uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=texture2D(t,vUv);}',{t:{value:null}});
const mBright=mkM('uniform sampler2D t;uniform vec2 px;uniform float th;varying vec2 vUv;'+
 'vec3 s(vec2 o){vec3 c=texture2D(t,vUv+o*px).rgb;float m=max(c.r,max(c.g,c.b));float sa=(m-min(c.r,min(c.g,c.b)))/max(m,.001);return c*smoothstep(th,th+.25,m)*mix(.1,1.,smoothstep(.15,.45,sa));}'+
 'void main(){vec3 c=(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.25;gl_FragColor=vec4(c,1.);}',
 {t:{value:null},px:{value:new V2()},th:{value:.68}});
const mBlur=mkM('uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){'+
 'vec3 c=texture2D(t,vUv).rgb*.227027;'+
 'c+=(texture2D(t,vUv+d*1.3846).rgb+texture2D(t,vUv-d*1.3846).rgb)*.3162162;'+
 'c+=(texture2D(t,vUv+d*3.2308).rgb+texture2D(t,vUv-d*3.2308).rgb)*.0702703;gl_FragColor=vec4(c,1.);}',
 {t:{value:null},d:{value:new V2()}});
const mComp=mkM('uniform sampler2D tS,tB,tC;uniform float k0,k1,fl;varying vec2 vUv;void main(){'+
 'vec3 c=texture2D(tS,vUv).rgb;vec3 b=texture2D(tB,vUv).rgb*k0+texture2D(tC,vUv).rgb*k1;'+
 'c+=b*(1.-.85*smoothstep(.45,.95,dot(c,vec3(.3,.59,.11))));c+=vec3(.55,.68,1.)*fl;gl_FragColor=vec4(c,1.);}',
 {tS:{value:null},tB:{value:null},tC:{value:null},k0:{value:.7},k1:{value:.9},fl:{value:0}});
function pass(mat,target){fsMesh.material=mat;R.setRenderTarget(target);orig(fsScene,fsCam)}
function blur(src,tmp,w,h){mBlur.uniforms.t.value=src.texture;mBlur.uniforms.d.value.set(1/w,0);pass(mBlur,tmp);
 mBlur.uniforms.t.value=tmp.texture;mBlur.uniforms.d.value.set(0,1/h);pass(mBlur,src)}

/* ---------- poças (uma chamada de desenho, instanciadas) ---------- */
const PN=64,pscene=new T.Scene();
const pg=new T.InstancedBufferGeometry();pg.setAttribute('position',new T.Float32BufferAttribute([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3));pg.setIndex([0,2,1,0,3,2]);
const pAttr=new T.InstancedBufferAttribute(new Float32Array(PN*4),4);pAttr.setUsage(T.DynamicDrawUsage);pg.setAttribute('aP',pAttr);pg.instanceCount=0;
const pu={tH:{value:null},uVP:{value:new T.Matrix4()},uT:{value:0},uWet:{value:0},uRain:{value:0},uFlash:{value:0}};
const pm=new T.ShaderMaterial({uniforms:pu,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
vertexShader:'attribute vec4 aP;varying vec2 vUv;varying vec3 vW;varying float vS;void main(){vUv=position.xz;vS=aP.w;vW=vec3(aP.x+position.x*aP.z,.045,aP.y+position.z*aP.z);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}',
fragmentShader:'uniform sampler2D tH;uniform mat4 uVP;uniform float uT,uWet,uRain,uFlash;varying vec2 vUv;varying vec3 vW;varying float vS;'+
 'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}'+
 'float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
 'vec2 rip(vec2 p,float seed){vec2 g=floor(p),f=fract(p)-.5,o=vec2(0.);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 id=g+vec2(float(i),float(j));float r=h(id+seed);float ph=fract(uT*.8+r*7.);vec2 d=f-vec2(float(i),float(j))-(vec2(h(id*1.7+3.),h(id*2.3+9.))-.5)*.6;float L=length(d);float ring=exp(-pow((L-ph*.55)*16.,2.))*(1.-ph);o+=d/(L+.001)*ring;}return o;}'+
 'void main(){float r=length(vUv);float n=vn(vUv*1.8+vS*13.);float e=r+(n-.5)*.7;float m=smoothstep(1.,.62,e)*uWet;if(m<.01)discard;'+
 'vec3 V=normalize(vW-cameraPosition);float dist=length(vW-cameraPosition);'+
 'vec2 rp=rip(vUv*3.+vS*20.,vS)*uRain;vec3 N=normalize(vec3(rp.x*.22,1.,rp.y*.22));'+
 'vec3 Rf=reflect(V,N);vec3 col=vec3(.012,.016,.024);'+
 'vec4 cl=uVP*vec4(vW+Rf*24.,1.);'+
 'if(cl.w>0.){vec2 uv=cl.xy/cl.w*.5+.5;float ed=smoothstep(0.,.08,uv.x)*smoothstep(1.,.92,uv.x)*smoothstep(0.,.05,uv.y)*smoothstep(1.,.9,uv.y);'+
 'vec3 s=texture2D(tH,uv).rgb*.6+texture2D(tH,uv+vec2(.004,-.006)).rgb*.4;col=mix(col,s*1.9,ed);}'+
 'float fr=.3+.7*pow(1.-clamp(dot(-V,N),0.,1.),3.);col=col*fr+vec3(.05,.07,.1)*uFlash;'+
 'float a=m*clamp(.45+.5*fr,0.,.94)*smoothstep(44.,30.,dist);gl_FragColor=vec4(col,a);}'});
const pmesh=new T.Mesh(pg,pm);pmesh.frustumCulled=false;pscene.add(pmesh);
let lastPX=1e9,lastPZ=1e9,pTimer=0;
const hs=(x,z,k)=>{const s=Math.sin(x*127.1+z*311.7+k*74.7)*43758.5453;return s-Math.floor(s)};
function placePuddles(){lastPX=P.x;lastPZ=P.z;const a=pAttr.array,cs=5,R_=36,ix0=Math.floor((P.x-R_)/cs),ix1=Math.floor((P.x+R_)/cs),iz0=Math.floor((P.z-R_)/cs),iz1=Math.floor((P.z+R_)/cs);let n=0;const cand=[];
 for(let ix=ix0;ix<=ix1;ix++)for(let iz=iz0;iz<=iz1;iz++){if(hs(ix,iz,1)>.5)continue;
  const x=(ix+hs(ix,iz,2))*cs,z=(iz+hs(ix,iz,3))*cs,cx=Math.floor(x/44),cz=Math.floor(z/44),c=ch.get(cx+',0,'+cz);if(!c||!c.P||(C.isWild&&C.isWild(cx,cz)))continue;
  const lx=x-cx*44,lz=z-cz*44;if(Math.min(lx,44-lx,lz,44-lz)>3)continue;
  const d=(x-P.x)**2+(z-P.z)**2;cand.push([d,x,z,.9+hs(ix,iz,4)*1.5,hs(ix,iz,5)])}
 cand.sort((u,v)=>u[0]-v[0]);for(const c of cand){if(n>=PN)break;a.set([c[1],c[2],c[3],c[4]],n*4);n++}
 pg.instanceCount=n;pAttr.needsUpdate=true}

/* ---------- sombras dinâmicas ---------- */
const SH_R=MOB?20:26;let shOn=false,shT=0,shF=0;
const L0=new T.Vector3(.7,.85,.5).normalize();
function initShadows(){R.shadowMap.enabled=true;R.shadowMap.type=MOB?T.BasicShadowMap:T.PCFShadowMap;R.shadowMap.autoUpdate=false;
 dl.castShadow=true;const s=dl.shadow;s.mapSize.set(MOB?1024:1536,MOB?1024:1536);const c=s.camera;c.left=c.bottom=-SH_R;c.right=c.top=SH_R;c.near=5;c.far=420;s.bias=-.0003;s.normalBias=.05;c.updateProjectionMatrix();
 sc.add(dl.target);shOn=true}
function flagShadows(){const mx=SH_R+10,px=P.x,pz=P.z,M=C.mats();sc.traverse(o=>{if(!o.isMesh||o.userData.far)return;const m=o.material;if(!m||Array.isArray(m)||m.transparent||m.blending!==T.NormalBlending)return;
  if(o.userData.own){if(m.isMeshStandardMaterial)o.receiveShadow=true;
   if(FX.bshadows&&(M.fac.includes(m)||m===M.plain||m===M.metal)){const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const b=g.boundingSphere;o.castShadow=Math.hypot(b.center.x-px,b.center.z-pz)<b.radius+90}else o.castShadow=false;return}
  if(o.userData.keep)return;
  if(m.isMeshBasicMaterial){o.castShadow=false;return}
  const e=o.matrixWorld.elements,d=Math.abs(e[12]-px)+Math.abs(e[14]-pz);o.castShadow=d<mx*1.6})}

/* ---------- trovões ---------- */
const hemi=sc.children.find(o=>o.isHemisphereLight);
let skyMats=null,boltM=null,flashV=0,flashT=-1,nextStrike=3,bolts=[];
const PULSE=[[0,1],[.09,.55],[.19,.9],[.33,.35]];
function envF(t){let f=0;for(const[t0,a]of PULSE){const d=t-t0;if(d>=0)f=Math.max(f,a*Math.exp(-d*(t0?16:11)))}return f}
function ribbon(pts,w,pos,r){for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],ww=w*(1-i/pts.length*.4);pos.push(a[0]-r[0]*ww,a[1],a[2]-r[2]*ww,a[0]+r[0]*ww,a[1],a[2]+r[2]*ww,b[0]+r[0]*ww,b[1],b[2]+r[2]*ww,a[0]-r[0]*ww,a[1],a[2]-r[2]*ww,b[0]+r[0]*ww,b[1],b[2]+r[2]*ww,b[0]-r[0]*ww,b[1],b[2]-r[2]*ww)}}
function strike(dist,az){
 const fw=new T.Vector3();cam.getWorldDirection(fw);const base=Math.atan2(fw.x,fw.z);az=az==null?base+rnd(-1.2,1.2):az;dist=dist||rnd(70,170);
 const dx=Math.sin(az),dz=Math.cos(az),r=[dz,0,-dx],cx=cam.position.x+dx*dist,cz=cam.position.z+dz*dist,pos=[],main=[];let x=0,y=172;const yb=rnd(25,70),n=16;
 for(let i=0;i<=n;i++){main.push([cx+r[0]*x,y,cz+r[2]*x]);y-=(172-yb)/n;x+=rnd(-1,1)*dist*.045}
 ribbon(main,dist*.012,pos,r);
 for(let k=0;k<3;k++){const s=main[2+(Math.random()*(n-5)|0)],br=[s],dir=rnd(-1,1)>0?1:-1;let bx=0,by=s[1];for(let i=0;i<6;i++){bx+=dir*rnd(.4,1.4)*dist*.03;by-=rnd(4,9);br.push([s[0]+r[0]*bx,by,s[2]+r[2]*bx])}ribbon(br,dist*.006,pos,r)}
 FX.bolt=[cx,cz];const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 const mat=new T.MeshBasicMaterial({color:0xd6e8ff,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false,side:T.DoubleSide});
 const m=new T.Mesh(g,mat);m.frustumCulled=false;m.userData.keep=1;sc.add(m);bolts.push({m,t:0});
 const inside=!!C.inside,k=inside?.3:1;flashT=0;flashV=k;
 /* trovão: atraso proporcional à distância */
 if(SFX.ready){const d=dist/150*1.6+.15,v=(inside?.45:1)*Math.max(.45,1.2-dist/220),lp=inside?260:1;
  SFX.burst(.14,{f:2600*lp+200,q:.5,v:.5*v,at:d});SFX.tone(rnd(44,62),2.2,{to:26,v:.6*v,at:d});
  for(let i=0;i<5;i++)SFX.burst(rnd(.9,1.8),{t:'lowpass',f:rnd(350,800)*(inside?.45:1),to:70,v:.5*v*(1-i*.14),k:'b',at:d+.06+i*rnd(.28,.6)})}}
FX.strike=strike;FX.pg=pg;FX.farCount=()=>farM.size;
function stormTick(dt,t){
 if(flashT>=0){flashT+=dt;if(flashT>.7){flashT=-1;flashV=0}}
 for(let i=bolts.length-1;i>=0;i--){const b=bolts[i];b.t+=dt;b.m.material.opacity=Math.max(0,envF(b.t)*1.2);if(b.t>.6){sc.remove(b.m);b.m.geometry.dispose();b.m.material.dispose();bolts.splice(i,1)}}
 if(!FX.storm||C.cin||!C.ready)return;
 const rn=C.rain||0;if(rn<.4){nextStrike=Math.max(nextStrike,3);return}
 nextStrike-=dt;if(nextStrike<=0){nextStrike=rnd(8,24)*(1.35-rn*.6);strike();if(Math.random()<.3)setTimeout(()=>{if(C.rain>.5)strike()},rnd(500,1400))}}
const flashNow=()=>flashT>=0?envF(flashT)*flashV:0;FX.flash=flashNow;

/* ---------- visão longa: chunks distantes em LOD (só silhueta de prédios) ---------- */
const FR=MOB?4:6,farG=new T.Group(),farM=new Map();let farQ=[],fcx=NaN,fcz=NaN,farT=0,farGround=null;farG.userData.keep=1;farG.userData.far=1;sc.add(farG);
function buildFar(cx,cz){if(C.isWild&&C.isWild(cx,cz))return null;const Pl=C.plan(cx,cz),M=C.mats(),B=new C.Bat();
 for(const L of Pl.lots)B.box(M.fac[L.v],L.x,0,L.z,L.w,L.h,L.d,L.col,{ao:Math.min(1,.5+L.h*.012)});
 const g=new T.Group();B.mesh(g,cx*44,cz*44);if(!g.children.length)return null;g.traverse(o=>{o.userData.far=1});return g}
function dropFar(k){const g=farM.get(k);if(!g)return;farG.remove(g);g.traverse(o=>{if(o.geometry)o.geometry.dispose()});farM.delete(k)}
function farTick(dt){if(!FX.far||!C.ready){farG.visible=false;return}farG.visible=true;
 if(!farGround){farGround=new T.Mesh(new T.PlaneGeometry(2400,2400),new T.MeshBasicMaterial({color:0x17181c}));farGround.rotation.x=-Math.PI/2;farGround.userData.far=1;farGround.userData.keep=1;farG.add(farGround)}
 farGround.position.set(P.x,-.08,P.z);
 const cx=Math.floor(P.x/44),cz=Math.floor(P.z/44);
 if(cx!==fcx||cz!==fcz){fcx=cx;fcz=cz;farQ=[];for(let i=-FR;i<=FR;i++)for(let j=-FR;j<=FR;j++){const k=(cx+i)+','+(cz+j);if(!farM.has(k))farQ.push({k,x:cx+i,z:cz+j,d:i*i+j*j})}farQ.sort((a,b)=>a.d-b.d);
  for(const k of [...farM.keys()]){const[x,z]=k.split(',').map(Number);if(Math.abs(x-cx)>FR+1||Math.abs(z-cz)>FR+1)dropFar(k)}}
 const t0=performance.now();while(farQ.length&&performance.now()-t0<2.5){const q=farQ.shift();if(farM.has(q.k))continue;const g=buildFar(q.x,q.z);farM.set(q.k,g||null);if(g)farG.add(g)}
 farT-=dt;if(farT<=0){farT=.2;for(const[k,g]of farM){if(!g)continue;const[x,z]=k.split(',');g.visible=!ch.has(x+',0,'+z)}}
 if(cam.far<700){cam.far=700;cam.updateProjectionMatrix()}}

/* ---------- pré-shader + mipmaps/anisotropia ---------- */
let warm=false,toasted=false;
function mips(){try{const mx=Math.min(MOB?2:8,R.capabilities.getMaxAnisotropy()),M=C.mats(),seen=new Set(),ms=[...Object.values(M).flat().filter(m=>m&&m.isMaterial)];if(typeof PAL!=='undefined')ms.push(...PAL);
 for(const m of ms)for(const k of['map','emissiveMap','bumpMap']){const t=m[k];if(t&&!seen.has(t)){seen.add(t);t.anisotropy=mx;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true}}}catch(e){fail('mipmaps',e)}}
function warmup(){warm=true;mips();try{if(shOn)flagShadows();R.compile(sc,cam);
 for(const m of[mDown,mBright,mBlur,mComp]){fsMesh.material=m;R.compile(fsScene,fsCam)}R.compile(pscene,cam)}catch(e){fail('pré-shader',e)}}

/* ---------- loop de render ---------- */
let wet=-1,lastT=performance.now(),slowT=0,sv={},frames=0;
function sceneLights(f,on){
 if(on){sv.h=hemi?hemi.intensity:0;sv.d=dl.intensity;sv.f=sc.fog?sc.fog.color.getHex():0;sv.fd=sc.fog?sc.fog.density:0;
  if(hemi)hemi.intensity=Math.max(0,hemi.intensity-(shOn?.18:0))+.8*f;dl.intensity+=(shOn?.34:0)+.7*f;if(sc.fog){sc.fog.color.lerp(new T.Color(.45,.55,.75),Math.min(1,f*.6));if(!C.cin&&FX.far)sc.fog.density*=.8}
  if(skyMats)for(const m of skyMats){m.userData.c0=m.color.getHex();m.color.lerp(new T.Color(.5,.6,.85),Math.min(1,f*.7))}}
 else{if(hemi)hemi.intensity=sv.h;dl.intensity=sv.d;if(sc.fog){sc.fog.color.setHex(sv.f);sc.fog.density=sv.fd}if(skyMats)for(const m of skyMats)m.color.setHex(m.userData.c0)}}
function frame(s,c){
 const now=performance.now(),dt=Math.min(.1,(now-lastT)/1000);lastT=now;
 sizeRTs();
 const rain=C.rain||0,outside=!C.inside&&P.y<6&&!C.cin;
 if(wet<0)wet=.8;wet=Math.max(.55,Math.min(1,wet+(rain>.3?dt*.09*rain:-dt*.012)));
 if(C.ready&&!warm)warmup();
 try{farTick(dt)}catch(e){FX.far=false;fail('visão longa',e)}
 try{stormTick(dt,now/1000)}catch(e){FX.storm=false;fail('trovão',e)}
 const skyG=!skyMats&&sc.children.find(o=>o.isGroup&&o.children.some(m=>m.geometry&&m.geometry.type==='PlaneGeometry'&&m.geometry.parameters.width===1400));
 if(skyG){const set=new Set();skyG.traverse(o=>{if(o.material&&o.material.color)set.add(o.material)});skyMats=[...set]}
 /* governor */
 const lowQ=q()===1;
 if(FX.gov&&typeof fpsE!=="undefined"){if(fpsE>1/30&&PXR<=.7){slowT+=dt;if(slowT>4&&FX.lvl<4){FX.lvl++;slowT=0;if(FX.lvl==1)FX.bshadows=false;else if(FX.lvl==2)FX.shadows=false;else if(FX.lvl==3)FX.puddles=false}}else slowT=Math.max(0,slowT-dt*.5)}
 const useSh=FX.shadows&&!lowQ;
 if(useSh!==shOn){try{if(useSh&&!dl.castShadow)initShadows();else{dl.castShadow=useSh;R.shadowMap.enabled=useSh;shOn=useSh}}catch(e){FX.shadows=false;fail('sombras',e)}}
 if(shOn)try{shT-=dt;if(shT<=0){shT=.4;flagShadows()}
  cam.getWorldDirection(sv.fw=sv.fw||new T.Vector3());const tx=P.x+sv.fw.x*SH_R*.45,tz=P.z+sv.fw.z*SH_R*.45;dl.target.position.set(tx,0,tz);dl.target.updateMatrixWorld();dl.position.set(tx+L0.x*170,L0.y*170,tz+L0.z*170);shF++;{const mvd=Math.abs(tx-(sv.lx||0))+Math.abs(tz-(sv.lz||0))>.02;sv.lx=tx;sv.lz=tz;sv.still=mvd?0:(sv.still||0)+1;
  if(sv.still>20){if((shF&3)===0)R.shadowMap.needsUpdate=true}else if(!FX.bshadows||(shF&1)===0)R.shadowMap.needsUpdate=true}}catch(e){FX.shadows=false;fail('sombras',e)}
 const Mm=C.mats&&C.mats();if(Mm&&Mm.ground){Mm.ground.roughness=.42-.24*wet;Mm.ground.color.setScalar(1-.22*wet)}
 const fl=flashNow()*(C.inside?.35:1);
 sceneLights(fl,true);
 let ok=false;try{R.setRenderTarget(rt0);orig(s,c);ok=true}finally{sceneLights(fl,false)}
 if(frames++===1&&msaa){const gl=R.getContext();if(gl.getError()!==0){msaa=false;W=0;console.warn('MEGAFX: MSAA indisponível, usando sem')}}
 mDown.uniforms.t.value=rt0.texture;pass(mDown,rtH);
 const ac=R.autoClear;R.autoClear=false;
 if(FX.puddles&&outside&&wet>.04)try{if(Math.hypot(P.x-lastPX,P.z-lastPZ)>2.5||(pTimer-=dt)<=0){pTimer=1.5;placePuddles()}
  pu.tH.value=rtH.texture;pu.uVP.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);pu.uT.value=now/1000;pu.uWet.value=Math.min(1,wet*1.6);pu.uRain.value=Math.min(1,.25+rain*1.1);pu.uFlash.value=fl;
  R.setRenderTarget(rt0);orig(pscene,c)}catch(e){FX.puddles=false;fail('poças',e)}
 let bloomOK=FX.bloom;
 if(bloomOK)try{const bw=b0.width,bh=b0.height;
  mBright.uniforms.t.value=rtH.texture;mBright.uniforms.px.value.set(1/rtH.width,1/rtH.height);mBright.uniforms.th.value=.6-.1*Math.min(1,fl);pass(mBright,b0);
  blur(b0,b1,bw,bh);
  const useC=FX.lvl<4&&!lowQ;
  if(useC){mDown.uniforms.t.value=b0.texture;pass(mDown,c0);blur(c0,c1,c0.width,c0.height)}
  mComp.uniforms.tB.value=b0.texture;mComp.uniforms.tC.value=c0.texture;
  mComp.uniforms.k0.value=1.05*(1+fl*.6);mComp.uniforms.k1.value=useC?1.25*(1+fl*.6):0}catch(e){FX.bloom=false;bloomOK=false;fail('bloom',e)}
 if(!bloomOK){mComp.uniforms.tB.value=b0.texture;mComp.uniforms.tC.value=c0.texture;mComp.uniforms.k0.value=0;mComp.uniforms.k1.value=0}
 mComp.uniforms.tS.value=rt0.texture;mComp.uniforms.fl.value=fl*.1;
 R.autoClear=false;pass(mComp,null);R.autoClear=ac;
 if(!toasted&&typeof started!=='undefined'&&started&&!C.cin){toasted=true;toast('FX ativo','Bloom · Poças · Sombras · Trovões · Visão longa')}}

R.render=function(s,c){if(s!==sc||c!==cam||!FX.on)return orig(s,c);
 try{frame(s,c)}catch(e){fail('núcleo',e);FX.on=false;R.setRenderTarget(null);R.autoClear=true;orig(s,c)}};
try{if(!q()||q()>1)initShadows()}catch(e){FX.shadows=false;fail('sombras',e)}
})();
