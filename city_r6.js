/* MEGASTRUCTURE · NPCs da cidade em R6 low poly (baseado em roblox-r6-rigged.fbx) + roupas + LOD + mipmapping + pré-shading
   Proporções R6 do FBX: torso 2x2x1, braços/pernas 1x2x1, cabeça ~1.2 (aqui reescalado p/ 1.78 m).
   Cada parte é UMA malha com cores por vértice (pouquíssimos draw calls), em 2 níveis de detalhe. */
(()=>{
const C=CITY,TAU=Math.PI*2;
const FACE='data:image/png;base64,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';
/* ---------- textura do rosto (do Head1_diff.png do arquivo R6) ---------- */
const fcv=document.createElement('canvas');fcv.width=fcv.height=64;
const FT=new T.CanvasTexture(fcv);if(T.sRGBEncoding)FT.encoding=T.sRGBEncoding;
{const im=new Image();im.onload=()=>{fcv.getContext('2d').drawImage(im,0,0,64,64);FT.needsUpdate=true};im.src=FACE}
/* ---------- mipmapping melhor: trilinear + anisotropia máxima em todas as texturas ---------- */
const maxA=()=>{try{return Math.min(R.capabilities.getMaxAnisotropy(),C.mob()?4:8)}catch(e){return 4}};
C.fixTex=t=>{if(!t||t._fx)return;t._fx=1;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.anisotropy=maxA();t.needsUpdate=true};
C.fixMat=m=>{if(!m)return;for(const k of['map','emissiveMap','roughnessMap','metalnessMap','bumpMap','alphaMap'])if(m[k])C.fixTex(m[k])};
{const o=C.signTex;if(o)C.signTex=(a,b)=>{const t=o(a,b);C.fixTex(t);return t}}
C.fixTex(FT);
/* ---------- geometria: tudo com cor por vértice ---------- */
const Q=new T.Quaternion(),E=new T.Euler(),V=new T.Vector3(),S=new T.Vector3();
const mx=(x,y,z,sx,sy,sz,rx,ry,rz)=>new T.Matrix4().compose(V.set(x,y,z),Q.setFromEuler(E.set(rx||0,ry||0,rz||0)),S.set(sx,sy,sz));
const k3=c=>[(c>>16&255)/255,(c>>8&255)/255,(c&255)/255];
function fin(g,c,m){g=g.index?g.toNonIndexed():g;g.applyMatrix4(m);g.deleteAttribute('uv');g.deleteAttribute('normal');const n=g.attributes.position.count,k=k3(c),a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=k[0];a[i*3+1]=k[1];a[i*3+2]=k[2]}g.setAttribute('color',new T.BufferAttribute(a,3));return g}
/* tronco de cone octogonal (low poly) com a face reta virada p/ +Z */
const fr=(L,rt,rb,h,x,y,z,sx,sz,c,rx,rz)=>fin(new T.CylinderGeometry(rt,rb,h,L?8:5,1,false,Math.PI/(L?8:5)),c,mx(x,y,z,sx,1,sz,rx,0,rz));
const bo=(w,h,d,x,y,z,c,rx,ry,rz)=>fin(new T.BoxGeometry(w,h,d),c,mx(x,y,z,1,1,1,rx,ry,rz));
const sp=(L,r,x,y,z,sx,sy,sz,c)=>fin(new T.SphereGeometry(r,L?7:5,L?5:4),c,mx(x,y,z,sx,sy,sz));
function merge(list){let n=0;for(const g of list)n+=g.attributes.position.count;const p=new Float32Array(n*3),cc=new Float32Array(n*3);let o=0;for(const g of list){p.set(g.attributes.position.array,o*3);cc.set(g.attributes.color.array,o*3);o+=g.attributes.position.count;g.dispose()}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(p,3));G.setAttribute('color',new T.BufferAttribute(cc,3));G.computeVertexNormals();G.computeBoundingSphere();return G}
const MAT=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.86,metalness:.04});
const FMAT=new T.MeshStandardMaterial({map:FT,transparent:true,alphaTest:.22,roughness:1,metalness:0,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
C.R6mats=[MAT,FMAT];
/* ---------- paletas ---------- */
const SKIN=[0xe3cdb8,0xcdb7a0,0xa8795a,0x7a5a46,0x5a3d2e,0xd9b08c],HAIR=[0x2b1d18,0x7a4a2a,0xe8c46a,0x1a1a1a,0xcfcfc8,0x8a3a2a,0x4a3226],DYE=[0xc0392b,0x35b8c8,0x5dc87a,0xd84a98];
const SHIRT=[0x6a5a48,0x3f5a52,0x8a3a30,0x3a4a6a,0x9a8a62,0x4a4a52,0x6a5a7a,0xb0a58e,0x34423f,0xb0702a,0x7a8a6a,0x5a3a3a],
 PANTS=[0x2c2f3a,0x3a3326,0x4a4a44,0x2a3a3f,0x5a4a3a,0x3a3a44],SHOE=[0x1e1a18,0x3a2a20,0x2a2a30,0x6a6a60],
 COAT=[0x3a3530,0x4a3a2a,0x2a3036,0x5a5648,0x3a2a44],DRESS=[0x7a3a4a,0x4a5a7a,0x8a6a3a,0x3a6a5a,0x6a4a7a,0x9a8a7a];
const sh=(c,k)=>{const f=v=>Math.max(0,Math.min(255,v*k|0));return f(c>>16&255)<<16|f(c>>8&255)<<8|f(c&255)};
let seedN=0;
const mulb=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const OUT_M=['tee','long','hoodie','overall','coat','vest','long','tee'],OUT_F=['tee','long','dress','coat','hoodie','vest','dress','long'];
const HS_M=['bald','short','short','cap','beanie','mohawk','bandana','short'],HS_F=['long','bob','pony','bun','long','beanie','bandana','bob'];
/* ---------- constrói UM nível de detalhe do boneco ---------- */
function level(V_,L){
 const{fem,skin,hair,shirt,shirt2,pants,shoe,out,hs,bw,dye,wool}=V_;
 const long_=out=='long'||out=='hoodie'||out=='coat'||out=='vest'&&0,sleeveL=out!='tee'&&out!='overall'&&out!='dress'&&out!='vest';
 const shorts=V_.shorts&&!fem||out=='dress'&&V_.bare;
 /* torso (y .70–1.36) */
 const T_=[],tc=out=='coat'?V_.coat:out=='dress'?V_.dress:out=='overall'?V_.pants:shirt;
 T_.push(fr(L,.265*bw,.225*bw,.66,0,1.03,0,1,.56,out=='dress'?V_.dress:shirt));
 T_.push(fr(L,.07,.075,.1,0,1.4,0,1,1,skin));
 if(out=='coat'){T_.push(fr(L,.235*bw,.30*bw,.74,0,.69,0,1,.6,V_.coat));if(L){T_.push(bo(.06,.5,.03,0,.85,.175,sh(V_.coat,.7)));T_.push(bo(.3,.07,.1,0,1.33,.03,sh(V_.coat,1.15)))}T_.push(fr(L,.265*bw,.24*bw,.5,0,1.1,0,1.02,.58,V_.coat))}
 if(out=='dress'){T_.push(fr(L,.225*bw,.36,.40,0,.56,0,1,.8,V_.dress));if(L)T_.push(fr(L,.37,.37,.03,0,.37,0,1,.8,sh(V_.dress,.7)))}
 if(out=='overall'){T_.push(bo(.3,.3,.03,0,1.08,.145,V_.pants));for(const s of[-1,1])T_.push(bo(.05,.34,.3,s*.1,1.2,0,V_.pants,0,0,0));T_.push(fr(L,.23*bw,.22*bw,.18,0,.8,0,1.02,.58,V_.pants))}
 if(out=='vest'){T_.push(fr(L,.275*bw,.235*bw,.62,0,1.04,0,1.01,.585,V_.vest));if(L)T_.push(bo(.11,.55,.02,0,1.04,.152,shirt2))}
 if(out=='hoodie'){T_.push(sp(L,.12,0,1.37,-.12,1.15,.7,.8,shirt));if(L)T_.push(bo(.3,.13,.05,0,.82,.148,sh(shirt,.82)))}
 if(L){T_.push(fr(L,.228*bw,.228*bw,.07,0,.74,0,1.01,.575,V_.belt));T_.push(fr(L,.1,.12,.05,0,1.375,0,1,1,shirt2))}
 /* cabeça (y 1.40–1.78) */
 const H_=[fr(L,.17,.17,.24,0,1.58,0,1,.95,skin),fr(L,.105,.17,.08,0,1.74,0,1,.95,skin),fr(L,.16,.11,.07,0,1.435,0,1,.95,skin)];
 if(L)for(const s of[-1,1])H_.push(bo(.025,.06,.04,s*.172,1.57,0,skin));
 const hc=hs=='mohawk'?dye:hair,HC=[];
 const cap=(c,y,r,h)=>HC.push(fr(L,r*.9,r,h,0,y,-.005,1,.98,c));
 if(hs=='short'||hs=='bob'||hs=='long'||hs=='pony'||hs=='bun'||hs=='bandana'){cap(hc,1.735,.178,.1);HC.push(bo(.3,.2,.04,0,1.64,-.165,hc))}
 if(hs=='bob'||hs=='long')for(const s of[-1,1])HC.push(bo(.03,hs=='long'?.4:.22,.22,s*.172,hs=='long'?1.55:1.62,-.03,hc));
 if(hs=='long')HC.push(bo(.34,.46,.05,0,1.52,-.17,hc));if(hs=='bob')HC.push(bo(.34,.2,.05,0,1.58,-.17,hc));
 if(hs=='pony'){HC.push(fr(L,.045,.03,.32,0,1.6,-.23,1,1,hc,.35));HC.push(bo(.06,.04,.06,0,1.73,-.185,V_.dye))}
 if(hs=='bun')HC.push(sp(L,.075,0,1.82,-.1,1,1,1,hc));
 if(hs=='mohawk'){HC.push(bo(.05,.15,.3,0,1.8,-.02,dye));HC.push(bo(.05,.08,.1,0,1.7,-.16,dye))}
 if(hs=='beanie'){HC.push(fr(L,.15,.185,.13,0,1.725,0,1,1,wool));HC.push(fr(L,.19,.19,.04,0,1.665,0,1,1,sh(wool,.8)));if(L&&V_.pom)HC.push(sp(L,.05,0,1.82,0,1,1,1,sh(wool,1.2)))}
 if(hs=='cap'){HC.push(fr(L,.13,.18,.1,0,1.73,0,1,1,wool));HC.push(bo(.24,.02,.13,0,1.69,.2,sh(wool,.8)))}
 if(hs=='bandana'){HC.push(fr(L,.182,.182,.05,0,1.685,0,1,.98,V_.dye));if(L)HC.push(bo(.06,.07,.04,.04,1.67,-.185,V_.dye,0,0,.4))}
 if(out=='hoodie'&&hs!='beanie'&&hs!='cap')HC.push(sp(L,.2,0,1.6,-.06,1,.85,.9,shirt));
 /* braço (pivô no ombro) */
 const A_=[];const ac=sleeveL?shirt:shirt;
 A_.push(fr(L,.095,.085,.34,0,-.17,0,1,1,sleeveL?ac:out=='tee'||out=='overall'?skin:skin));
 if(!sleeveL&&(out=='tee'||out=='dress'||out=='vest'&&0))A_.push(fr(L,.1,.092,.17,0,-.085,0,1,1,out=='dress'?V_.dress:shirt));
 if(out=='vest')A_.push(fr(L,.098,.09,.34,0,-.17,0,1,1,shirt));
 if(out=='overall')A_.push(fr(L,.098,.09,.16,0,-.08,0,1,1,shirt));
 A_.push(fr(L,.08,.07,.3,0,-.49,0,1,1,sleeveL||out=='vest'?shirt:skin));
 if(L){A_.push(sp(L,.1,0,.0,0,1,.9,1,out=='overall'||out=='dress'||out=='tee'?(out=='dress'?V_.dress:shirt):shirt));if(sleeveL||out=='vest')A_.push(fr(L,.076,.076,.04,0,-.63,0,1,1,sh(shirt,.7)))}
 A_.push(L?sp(L,.062,0,-.69,.01,1,1.1,1,V_.glove||skin):bo(.1,.12,.1,0,-.68,0,skin));
 /* perna (pivô no quadril) */
 const G_=[],pc=V_.pants;
 const th=shorts?V_.bare?skin:pc:pc;
 G_.push(fr(L,.118,.1,.36,0,-.18,0,1,1,out=='dress'?(V_.bare?skin:pc):pc));
 G_.push(fr(L,.095,.08,.3,0,-.51,0,1,1,shorts?skin:out=='dress'&&V_.bare?skin:pc));
 if(V_.boots)G_.push(fr(L,.098,.09,.17,0,-.57,0,1,1,shoe));
 else if(L&&!shorts)G_.push(fr(L,.088,.088,.035,0,-.62,0,1,1,sh(pc,.75)));
 G_.push(bo(.16,.09,.28,0,-.655,.045,shoe));if(L)G_.push(bo(.165,.02,.285,0,-.695,.045,sh(shoe,.5)));
 const mk=a=>merge(a);
 return{head:mk(H_.concat(HC)),torso:mk(T_),arm:mk(A_),leg:mk(G_)}}
/* ---------- um boneco completo (variante) ---------- */
const D1=()=>C.mob()?26:40,D2=()=>C.mob()?85:130;
function lod(hi,lo){const l=new T.LOD();l.addLevel(hi,0);l.addLevel(lo,D1());l.addLevel(new T.Object3D(),D2());return l}
const mesh=g=>{const m=new T.Mesh(g,MAT);return m};
function mkR6(){const n=seedN++,r=mulb(n*104729+977),pk=a=>a[r()*a.length|0];
 const fem=r()<.46,V_={fem};
 V_.skin=pk(SKIN);V_.hair=pk(HAIR);V_.dye=pk(DYE);V_.wool=pk([0x4a4a50,0x6a3a2a,0x2f4a3f,0x8a8a80,0x3a3f5a]);V_.pom=r()<.4;
 V_.shirt=pk(SHIRT);V_.shirt2=sh(V_.shirt,1.25);V_.pants=pk(PANTS);V_.shoe=pk(SHOE);V_.coat=pk(COAT);V_.dress=pk(DRESS);V_.vest=pk(COAT);V_.belt=0x1d1a18;
 V_.out=(fem?OUT_F:OUT_M)[n%8];if(r()<.35&&V_.out=='tee')V_.out=pk(['long','vest']);
 V_.hs=(fem?HS_F:HS_M)[(n*3+((r()*3)|0))%8];if(V_.out=='hoodie'&&r()<.5)V_.hs=fem?'long':'short';
 V_.bw=.9+r()*.26;V_.shorts=r()<.22;V_.bare=r()<.3;V_.boots=r()<.55;V_.glove=r()<.18?0x2a2622:0;
 const hi=level(V_,1),lo=level(V_,0),g=new T.Group();
 /* cabeça + rosto (só no nível alto) */
 const hh=new T.Group();hh.add(mesh(hi.head));{const f=new T.Mesh(new T.PlaneGeometry(.23,.23),FMAT);f.position.set(0,1.585,.153);hh.add(f)}
 g.add(lod(hh,mesh(lo.head)));
 g.add(lod(mesh(hi.torso),mesh(lo.torso)));
 const mkL=(x,y,hg,lg)=>{const p=new T.Group();p.position.set(x,y,0);p.add(lod(mesh(hg),mesh(lg)));g.add(p);return p};
 const lg=[mkL(-.125,.70,hi.leg,lo.leg),mkL(.125,.70,hi.leg,lo.leg)],ar=[mkL(-.335,1.30,hi.arm,lo.arm),mkL(.335,1.30,hi.arm,lo.arm)];
 g.userData={L:lg,A:ar};return g}
mkNPC2=()=>mkR6();
C.mkR6=mkR6;
/* ---------- pré-shading: compila todos os shaders e sobe texturas/geometrias durante o carregamento ---------- */
C.preShade=()=>{
 const mats=new Set(),add=m=>{if(Array.isArray(m))m.forEach(add);else if(m&&m.isMaterial)mats.add(m)};
 const M=C.mats();for(const k in M){const v=M[k];if(Array.isArray(v))v.forEach(add);else add(v)}
 try{const w=C.wildMats&&C.wildMats();if(w)for(const k in w)add(w[k])}catch(e){}
 try{if(C.WL&&C.WL.MT)for(const k in C.WL.MT)add(C.WL.MT[k])}catch(e){}
 add(MAT);add(FMAT);
 mats.forEach(C.fixMat);
 const grp=new T.Group(),geo=new T.BoxGeometry(1,1,1);
 grp.position.copy(cam.position);grp.scale.setScalar(.001);
 mats.forEach(m=>{const o=new T.Mesh(geo,m);o.frustumCulled=false;grp.add(o)});
 for(let i=0;i<Math.min(C.poolN(),12);i++){const d=C.cloneDoll(i);if(d){d.traverse(o=>{o.frustumCulled=false});grp.add(d)}}
 sc.add(grp);
 try{mats.forEach(m=>{for(const k of['map','emissiveMap'])if(m[k]&&R.initTexture)R.initTexture(m[k])})}catch(e){}
 try{R.compile(sc,cam)}catch(e){}
 try{R.render(sc,cam)}catch(e){}
 sc.remove(grp);geo.dispose();C.preShaded=1};
{const o=C.buildPool;C.buildPool=(n,cb)=>o(n,p=>{if(p>=1){try{C.preShade()}catch(e){console.error(e)}}if(cb)cb(p)})}
/* ---------- LOD de simulação: NPCs longe não gastam animação ---------- */
{const o=C.npcTick;C.npcTick=(n,t,dt,c)=>{const g=n.m;if(g&&!(n.talking)&&n.state!='beaten'&&n.state!='down'){const dx=P.x-n.x,dz=P.z-n.z;if(dx*dx+dz*dz>(C.mob()?130*130:190*190)){g.visible=false;return}g.visible=true}return o(n,t,dt,c)}}
})();
