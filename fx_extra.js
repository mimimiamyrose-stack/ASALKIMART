/* MEGASTRUCTURE · fx_extra: texturização estocástica (hex-tiling) + otimizações de FPS
   Tudo isolado em try/catch: se algo falhar, o jogo segue como estava. */
(function(){
const C=CITY,FX=window.MEGAFX||{err:[]};
const note=(w,e)=>{try{console.error('FXEXTRA '+w,e);FX.err.push('extra '+w+': '+(e&&e.message||e))}catch(_){}};

/* ---------- 1) Procedural stochastic texturing ----------
   Quebra a repetição visível do asfalto/concreto/metal: cada ponto mistura 3 amostras da
   mesma textura em deslocamentos aleatórios por célula (grade triangular). Só nos materiais
   de ruído/granulado; fachadas (janelas) ficam intactas. */
const STOCH_FN=
'vec2 sHash2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}\n'+
'vec4 stochTex(sampler2D t,vec2 uv){\n'+
' vec2 st=uv*3.4641016;\n'+
' vec2 sk=vec2(st.x-.57735027*st.y,1.1547005*st.y);\n'+
' vec2 b=floor(sk);vec2 f=fract(sk);float z=1.-f.x-f.y;\n'+
' vec3 w;vec2 v1,v2,v3;\n'+
' if(z>0.){w=vec3(z,f.y,f.x);v1=b;v2=b+vec2(0.,1.);v3=b+vec2(1.,0.);}\n'+
' else{w=vec3(-z,1.-f.y,1.-f.x);v1=b+vec2(1.,1.);v2=b+vec2(1.,0.);v3=b+vec2(0.,1.);}\n'+
' w=w*w*w;w/=(w.x+w.y+w.z);\n'+
' vec4 c=texture2D(t,uv+sHash2(v1))*w.x;\n'+
' c+=texture2D(t,uv+sHash2(v2))*w.y;\n'+
' c+=texture2D(t,uv+sHash2(v3))*w.z;\n'+
' return c;}\n';
const stochApplied=[];
function applyStoch(){
 const M=C.mats();
 for(const m of [M.ground,M.plain,M.metal,M.int]){
  if(!m||!m.map||m.userData.stoch)continue;
  m.userData.stoch=1;
  m.onBeforeCompile=sh=>{
   if(sh.fragmentShader.indexOf('#include <map_fragment>')<0)return;
   sh.fragmentShader=STOCH_FN+sh.fragmentShader.replace('#include <map_fragment>',
    '#ifdef USE_MAP\n vec4 texelColor=stochTex(map,vUv);\n texelColor=mapTexelToLinear(texelColor);\n diffuseColor*=texelColor;\n#endif');
  };
  m.customProgramCacheKey=()=>'stoch1';
  m.needsUpdate=true;
  stochApplied.push(m);
 }
}
/* rede de segurança: se o shader não compilar, volta ao material original */
let checked=0;
function checkStoch(){
 if(!stochApplied.length||checked>=3)return;checked++;
 try{
  const progs=(R.info&&R.info.programs)||[];let bad=false;
  for(const p of progs){const d=p.diagnostics;if(d&&d.runnable===false&&/stochTex|sHash2/.test((d.fragmentShader&&d.fragmentShader.prefix||'')+(d.programLog||'')+(d.fragmentShader&&d.fragmentShader.log||'')))bad=true}
  if(bad){for(const m of stochApplied){m.onBeforeCompile=()=>{};m.customProgramCacheKey=()=>'plain';m.needsUpdate=true}stochApplied.length=0;note('estocástico','shader não compilou, desativado');try{C.toast('FX: texturização estocástica desativada','')}catch(_){}}
 }catch(e){note('check',e)}
}
try{applyStoch()}catch(e){note('estocástico',e)}

/* ---------- 2) Resolução dinâmica (mantém FPS estável) ---------- */
const MOB=!!touch,RS_MIN=MOB?.6:.7;
FX.dyn=true;
let acc=0,n=0,last=performance.now(),good=0,holdUntil=0;
function dynTick(now){
 requestAnimationFrame(dynTick);
 const dt=Math.min(.25,(now-last)/1000);last=now;
 if(document.hidden||!FX.dyn||!FX.on||!C.ready||C.cin){acc=0;n=0;return}
 acc+=dt;n++;
 if(acc<1.2)return;
 const avg=acc/n;acc=0;n=0;
 if(now<holdUntil)return;
 if(avg>1/40&&FX.rs>RS_MIN+.001){FX.rs=Math.max(RS_MIN,+(FX.rs-.1).toFixed(2));good=0;holdUntil=now+2500}
 else if(avg<1/56&&FX.rs<1){if(++good>=5){FX.rs=Math.min(1,+(FX.rs+.05).toFixed(2));good=0;holdUntil=now+2500}}
 else good=0;
}
requestAnimationFrame(dynTick);

/* ---------- 3) Chunks distantes: matrizes congeladas (estáticos, sem recálculo por quadro) ---------- */
let frT=0;
function freezeFar(){
 for(const g of sc.children){
  if(!g.isGroup||!g.userData||!g.userData.far)continue;
  for(const c of g.children){
   if(c.userData.frz||c.isMesh)continue; // o plano de chão acompanha o jogador: não congelar
   c.userData.frz=1;c.updateMatrix();c.matrixAutoUpdate=false;
   c.traverse(o=>{if(o!==c){o.updateMatrix();o.matrixAutoUpdate=false}});
  }
 }
}
const oRender=R.render.bind(R);
R.render=function(s,c){
 if(s===sc){
  const now=performance.now();
  if(now-frT>1000){frT=now;try{freezeFar();checkStoch()}catch(e){note('rotina',e)}}
 }
 return oRender(s,c);
};
FX.extra=true;
})();
