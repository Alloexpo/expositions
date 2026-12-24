import * as T from 'three';
import {breathe,mesh,std,spot,plaster,parquet,frame,box} from './kit.js';
import {loadTex,ratio} from './scenes.js';
const V=(...a)=>new T.Vector3(...a);
/* huit œuvres, huit manières de voir : g = genres conseillés ensuite, c = pigment */
export const OEIL={
neo:{t:'Œil classique',a:'classique',mv:'Néoclassicisme',s:'Dessin net, matières parfaites, aucune trace de pinceau. Ingres multipliait les études avant de poser un pli.',g:['Classicismes européens','Arts de la Renaissance','Histoire moderne (XVI-XVIIIe s.)','Baroque et rococo'],c:'#c9a24e'},
imp:{t:'Œil impressionniste',a:'impressionniste',mv:'Impressionnisme',s:'Peindre l’instant, vite, avant que la lumière ne tourne. Le mouvement doit son nom à ce tableau, et à un critique qui se croyait drôle.',g:['Impressionnisme et évolutions'],c:'#5f97d8'},
rom:{t:'Œil romantique',a:'romantique',mv:'Romantisme',s:'Un homme de dos, un paysage immense : ce n’est pas la montagne qu’on peint, c’est ce qu’elle nous fait.',g:['Romantisme et symbolisme','Théâtre, littérature et fantastique','Musique'],c:'#4f7f96'},
rea:{t:'Œil réaliste',a:'réaliste',mv:'Réalisme',s:'Trois paysannes au travail, peintes comme des héroïnes. Au Salon de 1857, cela a beaucoup agacé.',g:['Réalisme et naturalisme','Photographie','Histoire contemporaine (XIX-XXIe s.)','Sciences et techniques'],c:'#a8653c'},
exp:{t:'Œil incandescent',a:'incandescent',mv:'Postimpressionnisme',s:'Le ciel ne ressemble pas à ça. Il fait cet effet-là, et c’est tout le sujet.',g:['Art moderne d\'avant-garde','Impressionnisme et évolutions','Art moderne de transition'],c:'#f0b429'},
art:{t:'Œil doré',a:'doré',mv:'Sécession viennoise',s:'De vraies feuilles d’or, et une frontière abolie entre le tableau, le bijou et le papier peint.',g:['Arts décoratifs','Mode','Architecture et urbanisme'],c:'#d9a520'},
fau:{t:'Œil fauve',a:'fauve',mv:'Fauvisme',s:'La couleur ne décrit plus, elle décide. En 1905, un critique a crié aux fauves ; ils ont gardé le nom.',g:['Art moderne d\'avant-garde','Street art','Bande dessinée'],c:'#e0442c'},
abs:{t:'Œil abstrait',a:'abstrait',mv:'Abstraction',s:'Plus de sujet : des formes et des couleurs, composées comme de la musique. Kandinsky jouait d’ailleurs du violoncelle.',g:['Art contemporain','Installation(s)','Art moderne de transition'],c:'#2f55c4'}};
const DU=[['neo','imp','La perfection ou l’instant ?'],['rom','rea','Le vertige ou la terre ferme ?'],['exp','art','Le tourbillon ou l’étreinte ?'],['fau','abs','La ronde ou le compas ?']];
export async function duel(S,env){const s=new T.Scene();s.environment=env;s.environmentIntensity=.34;const D=S.duels,L={},io={top:(...a)=>S.io.top(...L.t=a),cap:(...a)=>S.io.cap(...L.c=a),next:(...a)=>S.io.next(...L.n=a)};s.background=new T.Color('#2b2140');
 const wl=plaster('#4a3a78','duel',8).mat({bump:1.6,rough:.95}),fp=parquet('#7a5236').mat({bump:1,rough:.55});for(const[m,k]of[[wl,5],[fp,4]])for(const t of[m.map,m.bumpMap]){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(k,k)}
 s.add(mesh(new T.PlaneGeometry(26,20),wl,0,2,0,0));await breathe();
 const G={};for(const k in OEIL){const o={w:D[k]},r=ratio(o);G[k]={o:D[k],r,tx:loadTex(o)}}for(const k in G)G[k].tx=await G[k].tx;
 const WB=S.land?5.4:3.3,HB=S.land?4.0:4.35,CY=.35;
 /* place n tableaux dans la boîte, au mieux */
 const place=(ks)=>{const gp=.42,rs=ks.map(k=>G[k].r);let B=null;const t=(rows)=>{const hs=rows.map(r=>(WB-gp*(r.length-1))/r.reduce((a,k)=>a+G[k].r,0)),H=hs.reduce((a,b)=>a+b,0)+gp*(rows.length-1),sc=Math.min(1,HB/H),ar=rows.reduce((a,r,i)=>a+r.reduce((q,k)=>q+G[k].r,0)*(hs[i]*sc)**2,0);if(!B||ar>B.ar){let y=H*sc/2,P=[];rows.forEach((r,i)=>{const h=hs[i]*sc,tw=r.reduce((a,k)=>a+G[k].r*h,0)+gp*sc*(r.length-1);let x=-tw/2;r.forEach(k=>{const w=G[k].r*h;P.push({k,w:w*.86,h:h*.86,x:x+w/2,y:CY+y-h/2});x+=w+gp*sc});y-=h+gp*sc});B={ar,P}}};
  if(ks.length==2){t([ks]);t([[ks[0]],[ks[1]]])}else{t([ks.slice(0,2),ks.slice(2)]);t([[ks[0],ks[2]],[ks[1],ks[3]]])}return B.P};
 let pick=[],step=0,win=[],fin=null,wait=0,out=[];const API={s,pick,hold:1};
 const mk=(P)=>{pick=API.pick=P.map((p,i)=>{const g=frame(G[p.k].tx,p.w,p.h,'or',.7);g.position.set(p.x,p.y+5.5,.05);g.userData={k:p.k,...p,vy:0,d:i*.12,z:.05,s:1};s.add(g);return g})};
 const ask=()=>{wait=0;if(step<4){mk(place(DU[step].slice(0,2)));io.top(DU[step][2],step?'':'Pas de bonne réponse, pas de note. Touchez celle que vous emporteriez chez vous.');io.cap('Duel '+(step+1)+' sur 4')}else{mk(place(win));io.top('N’en gardez qu’une','Il n’y a qu’un clou au-dessus du canapé.');io.cap('Le tour final')}io.next(null)};
 const show=(k)=>{const e=OEIL[k],w=G[k].o;io.cap('<b>'+w.t+'</b><br>'+w.d+'. '+w.m+'<br><em>'+e.mv+'.</em> '+e.s,1)};
 API.tap=(g)=>{if(!g||wait)return null;wait=1;const k=g.userData.k;pick.forEach(q=>{if(q!=g){q.userData.go=1;out.push(q)}else{const u=q.userData,m=Math.min((S.land?4.6:2.75)/u.w,(S.land?3.6:2.3)/u.h);u.x=0;u.y=CY+(S.land?0:.86);u.s=m;u.z=.3}});const last=step==4;if(last){fin=k;S.oeil=k;S.pots=win.map(x=>OEIL[x].c);S.duelFini&&S.duelFini();io.top(OEIL[k].t,S.n?'':'Et sans mettre un pied au musée de l’année.');show(k);io.next('Que me conseille-t-on ?',1)}else{win.push(k);io.top(DU[step][2],'');show(k);io.next(step==3?'Le tour final':'Duel suivant',()=>{out.push(...pick);pick.forEach(q=>q.userData.go=1);step++;ask()})}return null};
 API.start=()=>{if(L.t){S.io.top(...L.t);S.io.cap(...L.c);S.io.next(...L.n)}else ask()};
 spot(s,'#fff0d6',210,[-1.4,6.4,6.4],[0,.4,0],.5,.85);spot(s,'#ffd9b0',60,[3,3,6],[0,0,0],.6,1,0);s.add(new T.HemisphereLight('#efe6ff','#3a2a4a',.75));
 API.cam=(c,t,p)=>{c.position.set(p.x*1.2+Math.sin(t*.25)*.2,.3-p.y*.4,8.8);c.lookAt(p.x*.15,.1,0)};
 API.up=(t,dt)=>{for(const g of pick){const u=g.userData;if(u.go)continue;if(u.d>0){u.d-=dt;continue}const k=Math.min(1,dt*5);g.position.x+=(u.x-g.position.x)*k;g.position.y+=(u.y-g.position.y)*k;g.position.z+=(u.z-g.position.z)*k;g.scale.setScalar(g.scale.x+(u.s-g.scale.x)*k);g.rotation.z=(g.position.y-u.y)*.03}
  for(const g of out){const u=g.userData;u.vy-=dt*14;g.position.y+=u.vy*dt;g.position.z+=dt*1.4;g.rotation.z+=dt*(u.x<0?.7:-.7);g.rotation.x+=dt*.5;if(g.position.y<-9)g.visible=false}out=out.filter(g=>g.visible||(s.remove(g),0))};
 return API}
