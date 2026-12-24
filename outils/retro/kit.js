import * as T from 'three';
export const rng=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}};
export const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),hex=c=>'#'+c.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
export const mix=(a,b,k)=>{const B=rgb(b);return hex(rgb(a).map((v,i)=>v+(B[i]-v)*k))};
export const lum=h=>{const c=rgb(h);return .3*c[0]+.59*c[1]+.11*c[2]};
export const vivid=h=>{const c=new T.Color(h),o={};c.getHSL(o);return'#'+new T.Color().setHSL(o.h,Math.max(.78,o.s),Math.min(.6,Math.max(.4,o.l))).getHexString()};
export const breathe=()=>new Promise(r=>setTimeout(r,0));
export const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
/* peinture : chaque coup de brosse écrit la couleur ET le relief */
export class Paint{
 constructor(w,h,seed,bg){this.w=w;this.h=h;this.R=rng(seed);this.c=cvs(w,h);this.b=cvs(w,h);this.x=this.c.getContext('2d');this.y=this.b.getContext('2d');if(bg){this.x.fillStyle=bg;this.x.fillRect(0,0,w,h)}this.y.fillStyle='#606060';this.y.fillRect(0,0,w,h);for(const k of[this.x,this.y]){k.lineCap='round';k.lineJoin='round'}}
 stroke(pts,w,col,o={}){const R=this.R,n=Math.max(6,Math.min(o.n||30,Math.round(w/1.7))),C=rgb(col),j=o.j??26,dry=o.dry??.35,lw=w/n*1.9;
  const dx=pts.at(-1)[0]-pts[0][0],dy=pts.at(-1)[1]-pts[0][1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,cv=(o.curve??.1)*(R()-.5)*2*L,m=pts.length-1;
  for(let i=0;i<n;i++){const s=(i+.5)/n-.5,e=(R()-.5)*2*j,tp=1-4*s*s,a0=(1-tp)*.13+R()*.07,a1=1-(1-tp)*.16-(R()<dry?R()*.42:R()*.08),jx=(R()-.5)*lw*.5;
   for(const k of[this.x,this.y]){const c=k==this.x;k.globalAlpha=(o.a??1)*(c?.95:.8);k.strokeStyle=c?hex(C.map(v=>v+e)):`rgb(${[0,0,0].map(()=>Math.round(116+e*2.2+(Math.abs(s)>.34?56:0)))})`;k.lineWidth=lw;k.beginPath();let st=0;
    for(let q=0;q<=10;q++){const u=a0+(a1-a0)*q/10,f=u*m,g=Math.min(m-1,Math.floor(f)),r=f-g,b=cv*4*u*(1-u),off=s*w*(.72+.28*Math.sin(u*Math.PI))+jx+b,x=pts[g][0]+(pts[g+1][0]-pts[g][0])*r+nx*off,y=pts[g][1]+(pts[g+1][1]-pts[g][1])*r+ny*off;st++?k.lineTo(x,y):k.moveTo(x,y)}k.stroke()}}
  this.x.globalAlpha=this.y.globalAlpha=1}
 dab(x,y,l,w,a,col,o){const c=Math.cos(a)*l/2,s=Math.sin(a)*l/2;this.stroke([[x-c,y-s],[x+c,y+s]],w,col,o)}
 fill(cols,{len=90,w=22,ang=()=>0,n,o}={}){n=n||Math.round(this.w*this.h/(len*w)*2.2);for(let i=0;i<n;i++){const x=this.R()*this.w,y=this.R()*this.h;this.dab(x,y,len*(.6+this.R()*.8),w*(.7+this.R()*.6),ang(x,y),typeof cols=='function'?cols(x,y,this.R):cols[Math.floor(this.R()*cols.length)],o)}}
 mat(o={}){const m=tex(this.c),b=tex(this.b,0);return new T.MeshStandardMaterial({map:m,bumpMap:b,bumpScale:o.bump??3,roughness:o.rough??.62,metalness:0,...(o.x||{})})}}
export const tex=(c,srgb=1)=>{const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
export const mesh=(g,m,x=0,y=0,z=0,sh=1)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=!!sh;o.receiveShadow=true;return o};
export const box=(w,h,d,m,x,y,z,s)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z,s);
export const std=(c,r=.8,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,...o});
export const spot=(sc,col,I,p,t,ang=.5,pen=.7,sh=1)=>{const l=new T.SpotLight(col,I,0,ang,pen,1.6);l.position.set(...p);l.target.position.set(...t);if(sh){l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.bias=-.0006;l.shadow.normalBias=.03;l.shadow.radius=5;l.shadow.camera.near=.5;l.shadow.camera.far=30}sc.add(l,l.target);return l};
/* enduit, parquet, pierre */
export function plaster(col,seed,k=9,s=512){const p=new Paint(s,s,seed,col);p.fill((x,y,R)=>mix(col,R()<.5?'#000000':'#ffffff',R()*k/100),{len:120,w:44,ang:()=>p.R()*6.3,n:260,o:{j:k*.6,n:20}});return p}
export function parquet(c1='#9a6a3f',s=1024){const p=new Paint(s,s,'par',c1),W=s/8,H=s/2,x=p.x;for(let i=0;i<8;i++)for(let j=-1;j<3;j++){const y=j*H+(i%2)*H/2,k=p.R(),c=mix(c1,k<.5?'#3d2413':'#e0b27c',Math.abs(k-.5)*.5);x.fillStyle=c;x.fillRect(i*W,y,W,H);for(let g=0;g<16;g++){x.strokeStyle=mix(c,'#2a1509',.12+p.R()*.2);x.globalAlpha=.5;x.lineWidth=1+p.R()*1.5;const u=i*W+p.R()*W;x.beginPath();x.moveTo(u,y);x.bezierCurveTo(u+6,y+H*.3,u-6,y+H*.6,u+3,y+H);x.stroke()}x.globalAlpha=1;x.strokeStyle='#2c190d';x.lineWidth=2;x.strokeRect(i*W,y,W,H)}return p}
const GOLD={};
export function gold(c='#c4912f'){return GOLD[c]??=(()=>{const p=new Paint(256,256,c,'#fff');p.fill(['#ffffff','#f4e6c4','#e8d3a0'],{len:40,w:14,ang:()=>p.R()*6,o:{j:30}});const b=tex(p.b,0);b.wrapS=b.wrapT=T.RepeatWrapping;return new T.MeshStandardMaterial({color:c,metalness:.92,roughness:.36,bumpMap:b,bumpScale:1.2,userData:{keep:1}})})()}
/* cadre mouluré : profil balayé autour du tableau */
export function frame(map,w,h,st='or',bump){const g=new T.Group(),k=Math.min(w,h),m=(st=='or'?.115:st=='fin'?.03:.06)*Math.max(k,.35),mat=st=='or'?gold():st=='fin'?std('#1c1a1e',.45):st=='bois'?std('#6b4326',.55):std('#f6f1e6',.6);
 const ring=(a,b,z,d,bv,mt)=>{const s=new T.Shape(),W=w/2+b,H=h/2+b,i=w/2+a,j=h/2+a;s.moveTo(-W,-H);s.lineTo(W,-H);s.lineTo(W,H);s.lineTo(-W,H);s.closePath();const o=new T.Path();o.moveTo(-i,-j);o.lineTo(-i,j);o.lineTo(i,j);o.lineTo(i,-j);o.closePath();s.holes.push(o);const e=mesh(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:bv,bevelThickness:bv,bevelSegments:3}),mt||mat);e.position.z=z;return e};
 if(st=='or'){g.add(ring(m*.05,m*.3,0,m*.18,m*.07),ring(m*.42,m*1,0,m*.5,m*.14),ring(m*.62,m*.8,m*.62,m*.06,m*.07));
  const orn=new T.TorusKnotGeometry(m*.24,m*.085,48,6,2,3);for(const[x,y]of[[1,1],[1,-1],[-1,1],[-1,-1]]){const o=mesh(orn,mat,x*(w/2+m*.7),y*(h/2+m*.7),m*.62);o.scale.z=.55;g.add(o)}
  const pe=new T.SphereGeometry(m*.075,8,6),N=Math.round((w+h)*2/(m*.26)),im=new T.InstancedMesh(pe,mat,N),M=new T.Matrix4(),a=w/2+m*.36,b=h/2+m*.36,P=4*(a+b);for(let i=0;i<N;i++){let d=i/N*P,x,y;if(d<2*a){x=-a+d;y=-b}else if((d-=2*a)<2*b){x=a;y=-b+d}else if((d-=2*b)<2*a){x=a-d;y=b}else{x=-a;y=b-(d-2*a)}im.setMatrixAt(i,M.makeTranslation(x,y,m*.28))}g.add(im)}
 else g.add(ring(0,m,0,m*1.1,m*.12));
 const pm=new T.MeshStandardMaterial({map,roughness:st=='or'?.5:.75});if(bump){pm.bumpMap=map;pm.bumpScale=bump}
 const pic=mesh(new T.PlaneGeometry(w+m*.08,h+m*.08),pm,0,0,m*.1,0);g.add(pic);g.userData={pic,w,h,m};return g}
/* surface nets : du champ de distance au maillage */
export function nets(f,lo,hi,s){const n=lo.map((v,i)=>Math.ceil((hi[i]-v)/s)+1),[nx,ny,nz]=n,V=new Float32Array(nx*ny*nz),id=(x,y,z)=>x+nx*(y+ny*z);
 for(let z=0;z<nz;z++)for(let y=0;y<ny;y++)for(let x=0;x<nx;x++)V[id(x,y,z)]=f(lo[0]+x*s,lo[1]+y*s,lo[2]+z*s);
 const I=new Int32Array(V.length).fill(-1),P=[],Q=[];
 for(let z=0;z<nz-1;z++)for(let y=0;y<ny-1;y++)for(let x=0;x<nx-1;x++){let c=0,a=0,b=0,d=0;const v=(i,j,k)=>V[id(x+i,y+j,z+k)];
  for(const[i,j,k,l,m,o]of E){const p=v(i,j,k),q=v(l,m,o);if(p<0!=q<0){const t=p/(p-q);a+=i+(l-i)*t;b+=j+(m-j)*t;d+=k+(o-k)*t;c++}}
  if(c){I[id(x,y,z)]=P.length/3;P.push(lo[0]+(x+a/c)*s,lo[1]+(y+b/c)*s,lo[2]+(z+d/c)*s)}}
 const q=(a,b,c,d,r)=>r?Q.push(a,b,c,a,c,d):Q.push(a,c,b,a,d,c);
 for(let z=1;z<nz-1;z++)for(let y=1;y<ny-1;y++)for(let x=1;x<nx-1;x++){const o=V[id(x,y,z)]<0;
  if(o!=V[id(x+1,y,z)]<0)q(I[id(x,y-1,z-1)],I[id(x,y,z-1)],I[id(x,y,z)],I[id(x,y-1,z)],o);
  if(o!=V[id(x,y+1,z)]<0)q(I[id(x-1,y,z-1)],I[id(x-1,y,z)],I[id(x,y,z)],I[id(x,y,z-1)],o);
  if(o!=V[id(x,y,z+1)]<0)q(I[id(x-1,y-1,z)],I[id(x,y-1,z)],I[id(x,y,z)],I[id(x-1,y,z)],o)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(Q);g.computeVertexNormals();return g}
const E=[[0,0,0,1,0,0],[0,1,0,1,1,0],[0,0,1,1,0,1],[0,1,1,1,1,1],[0,0,0,0,1,0],[1,0,0,1,1,0],[0,0,1,0,1,1],[1,0,1,1,1,1],[0,0,0,0,0,1],[1,0,0,1,0,1],[0,1,0,0,1,1],[1,1,0,1,1,1]];
