/* MEGASTRUCTURE · props_core: gerador de sprites pixel-art de 8 ângulos (estilo Doom)
   Cada prop é modelado em voxels (metros) e "fotografado" de 8 direções para canvas 2D de baixa resolução.
   Não depende de THREE: só de <canvas>. */
(function(root){
'use strict';
const PPM0=32;                       // pixels (e voxels) por metro
const ELEV=13*Math.PI/180;           // leve inclinação de câmera (vê o topo, como nos sprites do Doom)
const NANG=8;
const rgb=h=>[(h>>16)&255,(h>>8)&255,h&255];
const hash=(a,b,c)=>{let h=(Math.imul(a|0,374761393)+Math.imul(b|0,668265263)+Math.imul(c|0,1442695041))|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967295};

/* ---------- grade de voxels ---------- */
function Vox(W,H,D,ppm){
 this.W=W;this.H=H;this.D=D;this.ppm=ppm;
 this.nx=Math.ceil(W*ppm);this.ny=Math.ceil(H*ppm);this.nz=Math.ceil(D*ppm);
 const n=this.nx*this.ny*this.nz;
 this.occ=new Uint8Array(n);this.c=new Uint8Array(n*3);this.em=new Uint8Array(n);
}
Vox.prototype.idx=function(i,j,k){return(j*this.nz+k)*this.nx+i};
Vox.prototype.get=function(i,j,k){if(i<0||j<0||k<0||i>=this.nx||j>=this.ny||k>=this.nz)return 0;return this.occ[(j*this.nz+k)*this.nx+i]};
Vox.prototype.set=function(i,j,k,col,em,noise){
 if(i<0||j<0||k<0||i>=this.nx||j>=this.ny||k>=this.nz)return;
 const p=(j*this.nz+k)*this.nx+i;this.occ[p]=1;this.em[p]=em?1:0;
 let r=col[0],g=col[1],b=col[2];
 if(noise&&!em){const f=1+(hash(i,j,k)-.5)*noise;r*=f;g*=f;b*=f}
 this.c[p*3]=r<0?0:r>255?255:r;this.c[p*3+1]=g<0?0:g>255?255:g;this.c[p*3+2]=b<0?0:b>255?255:b;
};
/* coordenadas do modelo (metros): x e z centrados, y a partir do chão; frente do prop = +z */
Vox.prototype.fill=function(x0,y0,z0,x1,y1,z1,test,col,o){
 const P=this.ppm,hw=this.W/2,hd=this.D/2;
 let i0=Math.floor((x0+hw)*P),i1=Math.ceil((x1+hw)*P),j0=Math.floor(y0*P),j1=Math.ceil(y1*P),k0=Math.floor((z0+hd)*P),k1=Math.ceil((z1+hd)*P);
 i0=Math.max(0,i0);j0=Math.max(0,j0);k0=Math.max(0,k0);i1=Math.min(this.nx,i1);j1=Math.min(this.ny,j1);k1=Math.min(this.nz,k1);
 const em=o&&o.em,nz=o&&o.noise!=null?o.noise:.10,isf=typeof col=='function',cc=isf?null:rgb(col);
 for(let j=j0;j<j1;j++){const y=(j+.5)/P;for(let k=k0;k<k1;k++){const z=(k+.5)/P-hd;for(let i=i0;i<i1;i++){const x=(i+.5)/P-hw;
  if(!test(x,y,z))continue;
  let c=cc;if(isf){const v=col(x,y,z);if(v==null||v<0)continue;c=rgb(v)}
  this.set(i,j,k,c,em,nz)}}}
};
/* rotação (rx,ry,rz) em torno do centro; devolve [matriz inversa, AABB] */
function rotInfo(cx,cy,cz,hx,hy,hz,o){
 if(!o||(!o.rx&&!o.ry&&!o.rz))return null;
 const a=o.rx||0,b=o.ry||0,c=o.rz||0,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),cg=Math.cos(c),sg=Math.sin(c);
 // R = Ry * Rx * Rz  (aplicada ao vetor local)
 const Rz=[cg,-sg,0,sg,cg,0,0,0,1],Rx=[1,0,0,0,ca,-sa,0,sa,ca],Ry=[cb,0,sb,0,1,0,-sb,0,cb];
 const mul=(A,B)=>{const r=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)r.push(A[i*3]*B[j]+A[i*3+1]*B[3+j]+A[i*3+2]*B[6+j]);return r};
 const R=mul(Ry,mul(Rx,Rz)),Ri=[R[0],R[3],R[6],R[1],R[4],R[7],R[2],R[5],R[8]];
 let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];
 for(const sx of[-1,1])for(const sy of[-1,1])for(const sz of[-1,1]){const v=[sx*hx,sy*hy,sz*hz],w=[R[0]*v[0]+R[1]*v[1]+R[2]*v[2]+cx,R[3]*v[0]+R[4]*v[1]+R[5]*v[2]+cy,R[6]*v[0]+R[7]*v[1]+R[8]*v[2]+cz];for(let i=0;i<3;i++){mn[i]=Math.min(mn[i],w[i]);mx[i]=Math.max(mx[i],w[i])}}
 return{Ri,mn,mx};
}
/* col pode ser número 0xRRGGBB ou função (x,y,z,u,v,w)=>cor (coordenadas locais da peça) */
const API={
 box(V,x,y,z,w,h,d,col,o){ // x,z = centro; y = base
  const cx=x,cy=y+h/2,cz=z,hx=w/2,hy=h/2,hz=d/2,ri=rotInfo(cx,cy,cz,hx,hy,hz,o);
  const wrap=typeof col=='function'?(px,py,pz)=>col(px-cx,py-y,pz-cz,(px-cx)/w+.5,(py-y)/h,(pz-cz)/d+.5):col;
  if(!ri)V.fill(x-hx,y,z-hz,x+hx,y+h,z+hz,()=>true,wrap,o);
  else{const R=ri.Ri;V.fill(ri.mn[0],ri.mn[1],ri.mn[2],ri.mx[0],ri.mx[1],ri.mx[2],(px,py,pz)=>{const dx=px-cx,dy=py-cy,dz=pz-cz;const lx=R[0]*dx+R[1]*dy+R[2]*dz,ly=R[3]*dx+R[4]*dy+R[5]*dz,lz=R[6]*dx+R[7]*dy+R[8]*dz;return Math.abs(lx)<=hx&&Math.abs(ly)<=hy&&Math.abs(lz)<=hz},wrap,o)}
 },
 cyl(V,x,y,z,r,h,col,o){ // r no chão, o.r1 no topo, o.ri = raio interno (anel), o.axis='x'|'z' para deitar
  o=o||{};const r1=o.r1!=null?o.r1:r,rin=o.ri||0,ax=o.axis;
  const wrap=typeof col=='function'?(px,py,pz)=>col(px-x,py-y,pz-z,Math.atan2(pz-z,px-x),(py-y)/h):col;
  if(!ax)V.fill(x-r,y,z-r,x+r,y+h,z+r,(px,py,pz)=>{const t=(py-y)/h,rr=r+(r1-r)*t,dx=px-x,dz=pz-z,q=dx*dx+dz*dz;return q<=rr*rr&&q>=rin*rin},wrap,o);
  else if(ax=='x')V.fill(x-h/2,y-r,z-r,x+h/2,y+r,z+r,(px,py,pz)=>{const dy=py-y,dz=pz-z,q=dy*dy+dz*dz;return q<=r*r&&q>=rin*rin},wrap,o); // y = centro, h = comprimento
  else V.fill(x-r,y-r,z-h/2,x+r,y+r,z+h/2,(px,py,pz)=>{const dy=py-y,dx=px-x,q=dy*dy+dx*dx;return q<=r*r&&q>=rin*rin},wrap,o);
 },
 sph(V,x,y,z,r,col,o){ // y = centro; o.sx/sy/sz = escala do elipsóide
  o=o||{};const sx=o.sx||1,sy=o.sy||1,sz=o.sz||1,rx=r*sx,ry=r*sy,rz=r*sz;
  const wrap=typeof col=='function'?(px,py,pz)=>col(px-x,py-y,pz-z):col;
  V.fill(x-rx,y-ry,z-rz,x+rx,y+ry,z+rz,(px,py,pz)=>{const a=(px-x)/rx,b=(py-y)/ry,c=(pz-z)/rz;return a*a+b*b+c*c<=1},wrap,o);
 },
 line(V,x0,y0,z0,x1,y1,z1,t,col,o){ // cápsula (tubo) de espessura t
  const r=t/2,wrap=typeof col=='function'?(px,py,pz)=>col(px,py,pz):col;
  const dx=x1-x0,dy=y1-y0,dz=z1-z0,L2=dx*dx+dy*dy+dz*dz||1e-6;
  V.fill(Math.min(x0,x1)-r,Math.min(y0,y1)-r,Math.min(z0,z1)-r,Math.max(x0,x1)+r,Math.max(y0,y1)+r,Math.max(z0,z1)+r,(px,py,pz)=>{
   let u=((px-x0)*dx+(py-y0)*dy+(pz-z0)*dz)/L2;u=u<0?0:u>1?1:u;const qx=x0+dx*u-px,qy=y0+dy*u-py,qz=z0+dz*u-pz;return qx*qx+qy*qy+qz*qz<=r*r},wrap,o);
 }
};
function mkBuilder(V){const M={};for(const k in API)M[k]=(...a)=>API[k](V,...a);M.V=V;return M}

/* ---------- "fotografia" ortográfica de uma direção ---------- */
const LIGHT=(()=>{const l=[-.45,.85,.55],m=Math.hypot(...l);return l.map(v=>v/m)})();
function shadeLvl(v){ // posteriza em 5 níveis (cara de paleta antiga)
 v=Math.max(0,Math.min(1,v));return Math.round(v*4)/4;
}
function geom(V){
 const R=Math.hypot(V.W,V.D)/2,P=V.ppm;
 const vmin=-R*Math.sin(ELEV)-.02,vmax=V.H*Math.cos(ELEV)+R*Math.sin(ELEV)+.02;
 const cw=Math.ceil(2*R*P)+4,ch=Math.ceil((vmax-vmin)*P)+2;
 return{R,vmin,vmax,cw,ch};
}
function render(V,ang){
 const P=V.ppm,G=geom(V),cw=G.cw,ch=G.ch;
 const sa=Math.sin(ang),ca=Math.cos(ang),se=Math.sin(ELEV),ce=Math.cos(ELEV);
 const cx_=ce*sa,cy_=se,cz_=ce*ca;               // direção até a câmera
 const rx=ca,ry=0,rz=-sa;                         // direita da tela
 const ux=-se*sa,uy=ce,uz=-se*ca;                 // cima da tela
 const dx=-cx_,dy=-cy_,dz=-cz_;
 const img=new Uint8ClampedArray(cw*ch*4),emi=new Uint8ClampedArray(cw*ch*4);
 const hw=V.W/2,hd=V.D/2,step=.55/P,Lr=Math.hypot(V.W,V.H,V.D)+.5;
 // AABB do modelo
 const bmin=[-hw,0,-hd],bmax=[hw,V.H,hd];
 const origin=[0,0,0];
 for(let sy=0;sy<ch;sy++){const vv=G.vmax-(sy+.5)/P;
  for(let sx=0;sx<cw;sx++){const uu=(sx+.5-cw/2)/P;
   // ponto no plano da imagem (passando pela origem do modelo) + recuo até a câmera
   const px=rx*uu+ux*vv+cx_*Lr,py=ry*uu+uy*vv+cy_*Lr,pz=rz*uu+uz*vv+cz_*Lr;
   // interseção raio-AABB
   let t0=0,t1=Lr*2,ok=true;
   const o=[px,py,pz],d=[dx,dy,dz];
   for(let a=0;a<3;a++){if(Math.abs(d[a])<1e-9){if(o[a]<bmin[a]||o[a]>bmax[a]){ok=false;break}}else{let ta=(bmin[a]-o[a])/d[a],tb=(bmax[a]-o[a])/d[a];if(ta>tb){const q=ta;ta=tb;tb=q}if(ta>t0)t0=ta;if(tb<t1)t1=tb;if(t0>t1){ok=false;break}}}
   if(!ok)continue;
   let hit=-1,hi=0,hj=0,hk=0;
   for(let t=t0;t<=t1;t+=step){
    const wx=px+dx*t,wy=py+dy*t,wz=pz+dz*t;
    const i=Math.floor((wx+hw)*P),j=Math.floor(wy*P),k=Math.floor((wz+hd)*P);
    if(i<0||j<0||k<0||i>=V.nx||j>=V.ny||k>=V.nz)continue;
    if(V.occ[(j*V.nz+k)*V.nx+i]){hit=1;hi=i;hj=j;hk=k;break}
   }
   if(hit<0)continue;
   const p=(hj*V.nz+hk)*V.nx+hi,o4=(sy*cw+sx)*4;
   if(V.em[p]){const r=V.c[p*3],g=V.c[p*3+1],b=V.c[p*3+2];img[o4]=r;img[o4+1]=g;img[o4+2]=b;img[o4+3]=255;emi[o4]=r;emi[o4+1]=g;emi[o4+2]=b;emi[o4+3]=255;continue}
   // normal por gradiente de ocupação (vizinhança 3x3x3)
   let nx=0,ny=0,nz=0;
   for(let c=-1;c<=1;c++)for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){if(!(a|b|c))continue;if(V.get(hi+a,hj+b,hk+c)){nx-=a;ny-=b;nz-=c}}
   let m=Math.hypot(nx,ny,nz);if(m<.01){nx=cx_;ny=cy_;nz=cz_;m=1}
   nx/=m;ny/=m;nz/=m;
   const dif=nx*LIGHT[0]+ny*LIGHT[1]+nz*LIGHT[2];
   const view=nx*cx_+ny*cy_+nz*cz_;
   let s=.52+.5*Math.max(0,dif)+.06*Math.max(0,view);
   s=(.3+shadeLvl((s-.3)/.78)*.78)*1.16;
   const r=V.c[p*3]*s,g=V.c[p*3+1]*s,b=V.c[p*3+2]*s;
   img[o4]=r>255?255:r;img[o4+1]=g>255?255:g;img[o4+2]=b>255?255:b;img[o4+3]=255;
  }}
 // contorno interno escuro (1px) nas bordas da silhueta
 const out=new Uint8ClampedArray(img);
 for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){const o4=(y*cw+x)*4;if(!img[o4+3])continue;
  const e=x==0||y==0||x==cw-1||y==ch-1||!img[o4-4+3]||!img[o4+4+3]||!img[o4-cw*4+3]||!img[o4+cw*4+3];
  if(e&&!emi[o4+3]){out[o4]=img[o4]*.5;out[o4+1]=img[o4+1]*.5;out[o4+2]=img[o4+2]*.5}}
 return{img:out,emi,cw,ch};
}
function toCanvas(data,cw,ch){const c=document.createElement('canvas');c.width=cw;c.height=ch;const x=c.getContext('2d');x.putImageData(new ImageData(data,cw,ch),0,0);return c}

/* ---------- API pública ---------- */
const DEFS={};
function def(id,o){DEFS[id]=Object.assign({id,ppm:PPM0},o)}
const CACHE={};
function bake(id){
 if(CACHE[id])return CACHE[id];
 const d=DEFS[id];if(!d)throw new Error('prop desconhecido: '+id);
 const V=new Vox(d.w,d.h,d.d,d.ppm);d.build(mkBuilder(V),V);
 const G=geom(V),fr=[];
 for(let k=0;k<NANG;k++){const r=render(V,k*Math.PI*2/NANG);fr.push({map:toCanvas(r.img,r.cw,r.ch),emi:toCanvas(r.emi,r.cw,r.ch)})}
 return CACHE[id]={id,def:d,frames:fr,w:G.cw/d.ppm,h:G.ch/d.ppm,vmin:G.vmin,R:G.R,cw:G.cw,ch:G.ch};
}
root.PROPGEN={DEFS,def,bake,CACHE,NANG,ELEV,PPM0,hash,rgb};
})(typeof window!=='undefined'?window:globalThis);
