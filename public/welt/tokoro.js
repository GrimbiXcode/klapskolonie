import{CAUS,FAB,LIMB,LOFT,M4,NET,P,PASF,PI,RBX,SFX,T,TAU,abs,act,addS,adiff,atan2,avatar,bau,cam,ck,clamp,cos,cyl,floor,fr,hdr,hypot,jkText,kBox,kCyl,kFrame,kP,kRamp,kS,kSol,lerp,max,merge,mesh,min,patch,peersL,puff,rng,round,sign,sin,sph,sqrt,sst,toast,weltUfer}from'/spiel.js?v=b64450516b';
// ───────── Anmeldestelle: Jede Datei der Insel meldet hier an, was sie kann. z_teil.js fragt der Reihe nach ab ─────────
const TBAU=[],TTAKT=[],TCTX=[],TKLAPS=[],TMODI={},TKLM={},TKAM={},TEV={},TNETZ=[],TZIEL=[],TTREF=[],TWEG_=[],TANK=[];
// TBAU: function*(g), gibt 0…1 ab. TTAKT: dt=>{}. TCTX: (x,z)=>{t oder l, f, h}|null (örtlich). TKLAPS: (x,z)=>true, wenn getroffen
// TMODI[75]: (dt,wx,wz,mv,wy)=>{}. TKLM[75]: ()=>{} Klaps in diesem Modus. TKAM[75]: ()=>Abstand. TEV.name: (by,my,…werte), senden mit tAct('name',…)
// TNETZ: ()=>Wert oder 0, Platz im Feld ist der Index. Lesen mit tNetz(r,i). TZIEL: dot=>{}. TTREF: (n,x,y,z,R)=>{} für Rundumklapse, n(o,hit). TWEG_: beim Abräumen. TANK: bei jeder Ankunft
const tAct=(...a)=>act('we',...a),tNetz=(r,i)=>{const p=peersL().find(p=>p.peer===r.id),a=p&&p.presence.wt;return Array.isArray(a)&&a[0]==='tokoro'?a[i+1]:undefined};
const tDa=(x,z,R=60)=>(cam.position.x-TX-x)**2+(cam.position.z-z)**2<R*R,tNah=(x,z,y=P.y)=>hypot(P.x-TX-x,P.z-z)+max(0,abs(P.y-y)-2)*3;
// Bogenflug (Modus 77): trägt den Pinguin in sek Sekunden zu einem festen oder bewegten Ziel. z: ()=>[x,y,z] örtlich, dann: was am Ziel passiert
function tBogen(z,sek,hoch,dann){P.tb={x:P.x-TX,y:P.y,z:P.z,t:0,d:sek,h:hoch,z,f:dann};P.mode=77;P.vx=P.vy=P.vz=0}
TMODI[77]=dt=>{const b=P.tb;if(!b){P.mode=0;return}b.t+=dt;const k=min(1,b.t/b.d),[x,y,z]=b.z(),X=TX+lerp(b.x,x,k),Z=lerp(b.z,z,k),dx=X-P.x,dz=Z-P.z;P.x=X;P.z=Z;P.y=lerp(b.y,y,k)+sin(k*PI)*b.h;if(hypot(dx,dz)>.01)P.yaw=atan2(dx,dz);P.pitch=1.300;P.roll+=dt*4;P.sp=12;if(Math.random()<.6)puff(P.x,P.y,P.z,1,1,1);if(k>=1){P.tb=null;P.mode=0;P.pitch=P.roll=0;P.vx=P.vy=P.vz=0;b.f()}};
TKAM[77]=()=>9;
// ───────── Ereignisse: alle 120 s aus der gemeinsamen Uhr, nie zweimal dasselbe hintereinander ─────────
// 0 Verspätung, 1 Stosszeit, 2 Fischauktion, 3 Automatenwanderung, 4 Blütensturm, 5 Klappe
const TEVN=[[40,'Verspätung! Drei Sekunden. Tokoro entschuldigt sich.'],[45,'Stosszeit am Bahnhof Hafen! Alle in einen Wagen.'],[50,'Fischauktion am Fischmarkt! Nicht klapsen. Oder doch.'],[60,'Die Automaten gehen baden. Bitte Platz machen.'],[45,'Blütensturm! Es schneit rosa. Schwimmen erlaubt.'],[60,'Klappe! Okawari dreht. Ungefragt.']],TEVF=[0,3,1,4,2,5];
let tEvZ=null,tEvN=-1;                                                   // tEvZ: in Tests ein festes Ereignis [Art, Beginn]
/** Läuft gerade Ereignis k? Dann {k,t,d,n}: Sekunden seit Beginn, Dauer, laufende Nummer. Sonst null */
const tEreig=k=>{let a,t,n;if(tEvZ){[a,t]=tEvZ;t=ck()-t;n=-1}else{const c=ck();n=floor(c/120);t=c-n*120;a=TEVF[n%6]}const d=TEVN[a][0];return(k===undefined||k===a)&&t>=0&&t<d?{k:a,t,d,n}:null};
const tEvTest=k=>{tEvZ=k<0?null:[k,ck()];tEvN=-2};
TTAKT.push(()=>{const e=tEreig();if(e&&e.n!==tEvN&&e.t<8){tEvN=e.n;SFX.gong();toast(TEVN[e.k][1],1)}});
// ═════════ Tokoro: die Insel, auf der alles aufquillt. Masse und Prüfung: quelle/plan/japan.md und japan.mjs ═════════
// Örtliche Masse mit Mitte 0/0. Im Spiel liegt sie bei x TX. Modi: 75 Punkt-Express, 76 Rohrpost zielen, 77 durch die Luft, 78 Nudel, 79 auf dem Automaten, 80 im Blütenmeer, 81 Reitfisch, 82 Schirmsegel
const TX=3200,EBN=6,TER=26,ONSEN=[-112,-104],GIPF=[8,-166],BEK=[-116,-106],
 tRand=(x,z)=>1-hypot(x/212,z/206)+sin(atan2(z,x)*5)*.022;
const tHoch=(X,z)=>{const x=X-TX,r=tRand(x,z);if(r<-.02)return max(-20,-1+(r+.02)*70);
 let h=lerp(-1,EBN,sst(-.02,.07,r));const g=1-sst(6,78,hypot((x-GIPF[0])*.7,z-GIPF[1]));h=lerp(h,58,g*sst(0,.12,r));
 h=lerp(h,TER,(1-sst(42,104,hypot(x-ONSEN[0],z-ONSEN[1])))*sst(-.01,.09,r));
 const b=hypot(x-BEK[0],z-BEK[1]);return b<17?h-.55*sst(17,15.6,b):h};
// ───────── Ringbahn und Nudel als Punktlisten ─────────
const tCr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
const TPK=[[-34,133,6],[10,131,6],[50,116,6],[66,84,6],[65,40,6],[64,0,6],[63,-40,8.5],[52,-74,12.7],[22,-92,16.8],[-20,-86,20.5],[-60,-75,22.5],[-84,-52,21],[-122,-32,17],[-156,4,13],[-164,52,9],[-146,96,6],[-108,122,6],[-72,132,6]];
const TGL=[];{const n=TPK.length;for(let i=0;i<n;i++)for(let k=0;k<20;k++){const q=j=>TPK[(i+j+n)%n],t=k/20,f=e=>tCr(q(-1)[e],q(0)[e],q(1)[e],q(2)[e],t);TGL.push({x:f(0),z:f(1),y:f(2)+.6,s:0})}
 const N=TGL.length;for(let r=0;r<20;r++){const y=TGL.map((p,i)=>(TGL[(i+N-1)%N].y+p.y*2+TGL[(i+1)%N].y)/4);TGL.forEach((p,i)=>p.y=y[i])}}
let TGU=0;TGL.forEach((p,i)=>{p.s=TGU;const q=TGL[(i+1)%TGL.length];TGU+=hypot(q.x-p.x,q.z-p.z)});
// Ort auf dem Gleis bei Strecke s: [x,y,z,yaw,Neigung], örtlich
const tGleis=s=>{s=((s%TGU)+TGU)%TGU;let a=0,b=TGL.length-1;while(a<b){const m=(a+b+1)>>1;if(TGL[m].s<=s)a=m;else b=m-1}const p=TGL[a],q=TGL[(a+1)%TGL.length],o=TGL[(a+2)%TGL.length],l=hypot(q.x-p.x,q.z-p.z),f=(s-p.s)/l,w0=atan2(q.x-p.x,q.z-p.z),w1=atan2(o.x-q.x,o.z-q.z);return[lerp(p.x,q.x,f),lerp(p.y,q.y,f),lerp(p.z,q.z,f),w0+adiff(w1,w0)*f,atan2(q.y-p.y,l)]};
const TNU=[[-86,-94,34],[-72,-60,29.5],[-52,-14,20],[-28,16,13.5],[-2,28,10.2]],TNP=[];
for(let i=0;i<TNU.length-1;i++)for(let k=0;k<=(i===3?20:19);k++){const q=j=>TNU[clamp(i+j,0,TNU.length-1)],t=k/20,f=e=>tCr(q(-1)[e],q(0)[e],q(1)[e],q(2)[e],t);TNP.push({x:f(0),z:f(1),y:f(2),s:0})}
let TNL=0;TNP.forEach((p,i)=>{if(i){const o=TNP[i-1];TNL+=hypot(p.x-o.x,p.y-o.y,p.z-o.z)}p.s=TNL});
const tNudel=s=>{s=clamp(s,0,TNL-.01);let i=0;while(i<TNP.length-2&&TNP[i+1].s<=s)i++;const p=TNP[i],q=TNP[i+1],f=(s-p.s)/(q.s-p.s),o=TNP[min(i+2,TNP.length-1)],w0=atan2(q.x-p.x,q.z-p.z),w1=o===q?w0:atan2(o.x-q.x,o.z-q.z);return[lerp(p.x,q.x,f),lerp(p.y,q.y,f),lerp(p.z,q.z,f),w0+adiff(w1,w0)*f,atan2(p.y-q.y,hypot(q.x-p.x,q.z-p.z)),adiff(w1,w0)/(q.s-p.s)]};
// ───────── Wege: Mittellinien, für Boden, Leute und Laternen ─────────
const TWEG=[[[0,206],[0,150],[0,118]],[[-54,150],[0,150],[70,150]],[[0,118],[0,28]],[[-22,118],[24,118]],[[-34,118],[-34,34]],[[-34,84],[0,84]],[[-34,40],[-70,40],[-94,60]],[[0,28],[36,34],[52,32],[84,66]],[[84,66],[124,66],[124,116]],[[0,28],[-30,30]],[[-96,-78],[-52,-64],[-24,-66]],[[-112,-84],[-96,-78]],[[52,32],[50,-14]]];
let tFig=null;
// ───────── Gelände in 16 Kacheln, damit nur gezeichnet wird, was man sieht ─────────
const tLinie=TWEG.flatMap(w=>w.slice(1).map((b,i)=>[w[i],b])).slice(0,20);
function*tLand(g){
 const W=tLinie.map(([a,b])=>`w_=min(w_,sg_(q_,vec2(${a.map(v=>v.toFixed(1))}),vec2(${b.map(v=>v.toFixed(1))})));`).join('');
 const M=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.94}),'tokoro',{pars:`float sg_(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));}float bx_(vec2 p,vec4 r){vec2 d=abs(p-r.xy)-r.zw;return max(d.x,d.y);}`,
  color:`vec2 q_=vWP.xz-vec2(${TX.toFixed(1)},0.);float ao_=vColor.r,n1_=fbm(q_*.045),n2_=fbm(q_*.9),sl_=1.-vWN.y,hh_=vWP.y;
  vec3 a_=mix(vec3(.24,.42,.15),vec3(.50,.57,.22),n1_)*(.7+.55*n2_);
  float moos_=smoothstep(.52,.7,fbm(q_*.11+7.));a_=mix(a_,vec3(.22,.40,.20)*(.8+.4*n2_),moos_*.6);
  vec3 fe_=mix(vec3(.30,.28,.30),vec3(.62,.58,.55),fbm(vec2(hh_*.5,q_.x*.1+q_.y*.13)))*(.65+.6*n2_);
  a_=mix(a_,fe_,smoothstep(.16,.32,sl_+n2_*.08));
  a_=mix(a_,vec3(.93,.95,.99)*(.9+.12*n2_),smoothstep(43.,50.,hh_+n1_*9.)*smoothstep(.62,.35,sl_));
  float str_=smoothstep(4.6,2.4,hh_+n1_*1.6);vec3 sa_=vec3(.86,.76,.56)*(.86+.22*n2_);sa_=mix(sa_,vec3(.52,.44,.33),smoothstep(.7,-.1,hh_));a_=mix(a_,sa_,str_);
  float w_=99.;${W}
  vec2 pl_=q_+vec2(sin(floor(q_.y/1.1)*5.)*.4,0.);vec2 pf_=abs(fract(pl_/vec2(1.6,1.1))-.5);float fu_=smoothstep(.5,.44,max(pf_.x,pf_.y));vec3 st_=mix(vec3(.38,.36,.35),mix(vec3(.62,.59,.57),vec3(.76,.71,.66),fract(sin(dot(floor(pl_/vec2(1.6,1.1)),vec2(12.9,78.2)))*437.)),fu_)*(.85+.25*n2_);
  a_=mix(a_,st_,max(smoothstep(2.7,2.5,w_+n2_*.35),step(bx_(q_,vec4(0.,72.,4.9,42.)),0.))*step(sl_,.3));
  float r_=bx_(q_,vec4(-120.,62.,27.,22.));if(r_<1.){float fu2_=sin(q_.x*1.571);vec3 er_=mix(vec3(.25,.15,.09),vec3(.47,.31,.19),smoothstep(-.7,.8,fu2_))*(.75+.5*n2_);a_=mix(a_,er_,smoothstep(.4,-.4,r_+n2_));}
  float k_=bx_(q_,vec4(122.,-10.,46.,60.));if(k_<1.){vec3 as_=vec3(.33,.33,.35)*(.8+.4*n2_);vec2 r2_=abs(mod(q_-vec2(122.,-10.)+vec2(12.,12.),24.)-12.);as_=mix(as_,vec3(.92),step(min(abs(r2_.x-12.),abs(r2_.y-12.)),.16)*step(.5,fract((q_.x+q_.y)/3.)));a_=mix(a_,as_,smoothstep(.3,-.3,k_));}
  float m_=min(bx_(q_,vec4(48.,140.,17.,9.)),bx_(q_,vec4(36.,14.,18.,14.)));a_=mix(a_,mix(vec3(.50,.50,.52),vec3(.64,.62,.60),n2_)*(.94+.06*step(.03,min(fract(q_.x/4.),fract(q_.y/4.)))),smoothstep(.3,-.3,m_));
  float bl_=length(q_-vec2(${BEK}.))-17.;a_=mix(a_,mix(vec3(.40,.37,.36),vec3(.66,.62,.58),n2_),smoothstep(3.6,3.2,bl_+n2_)*step(25.,hh_)*step(hh_,27.));a_=mix(a_,vec3(.62,.72,.68)*(.8+.3*n2_),smoothstep(.1,-.4,bl_)*step(24.,hh_)*step(hh_,27.));
  diffuseColor.rgb=a_*mix(vec3(.48,.50,.62),vec3(1.),ao_);`.replace(`${BEK}.`,BEK.map(v=>v.toFixed(1)).join()),emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(.13,.11,.10);`+CAUS});
 const K=6,N=30,S=2.6,O=-K*N*S/2;let n=0;
 for(let a=0;a<K;a++)for(let b=0;b<K;b++){const P_=[],Q=[],C=[],I_=[];let hoch=-99;
  for(let j=0;j<=N;j++){for(let i=0;i<=N;i++){const x=TX+O+(a*N+i)*S,z=O+(b*N+j)*S,h=tHoch(x,z);hoch=max(hoch,h);P_.push(x,h,z);const nx=tHoch(x-1.5,z)-tHoch(x+1.5,z),nz=tHoch(x,z-1.5)-tHoch(x,z+1.5),l=hypot(nx,3,nz);Q.push(nx/l,3/l,nz/l);let o=0;if(h>-3)for(let k=0;k<6;k++){const e=max(0,(tHoch(x+cos(k*PI/3)*8,z+sin(k*PI/3)*8)-h)/8);o+=e/sqrt(1+e*e)}C.push(1-o/6,0,0);if(i<N&&j<N){const q=j*(N+1)+i;I_.push(q,q+N+1,q+1,q+1,q+N+1,q+N+2)}}if(j%6===5)yield n/36*.2}
  n++;if(hoch<-8)continue;const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P_,3));q.setAttribute('normal',new T.Float32BufferAttribute(Q,3));q.setAttribute('color',new T.Float32BufferAttribute(C,3));q.setIndex(I_);const o=new T.Mesh(q,M);o.receiveShadow=true;o.castShadow=hoch>20;g.add(o)}
}
// ───────── Bewuchs: Kirschen, Kiefern, Bambus, Büsche, Steine ─────────
const tFrei=(x,z)=>{for(const[,X,Z,b,t]of TORT)if(abs(x-X)<b/2+2.5&&abs(z-Z)<t/2+2.5)return false;for(const[a,b]of tLinie){const dx=b[0]-a[0],dz=b[1]-a[1],k=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz),0,1);if(hypot(x-a[0]-dx*k,z-a[1]-dz*k)<4)return false}for(let i=0;i<TGL.length;i+=3)if(hypot(TGL[i].x-x,TGL[i].z-z)<5.5)return false;for(let i=0;i<TNP.length;i+=3)if(hypot(TNP[i].x-x,TNP[i].z-z)<4)return false;return true};
const TORT=[['Bahnhof Hafen',-34,143,36,12],['Fischmarkt',48,140,34,18],['Kapselhotel',-52,102,16,16],['Ladenstrasse',0,72,22,84],['Automatengasse',-34,60,12,40],['Rettichfeld',-120,62,54,44],['Kiesgarten',-66,24,36,26],['Filmstudio',36,14,34,26],['Kartonstadt',122,-10,96,124],['Wohnquartier',124,92,64,50],['Badedorf',-112,-104,58,50],['Bahnhof Bad',-36,-72,26,8],['Bahnhof Studio',56,-14,8,22]];
const tKrone=(L,r,c,s)=>L.map(([x,y,z,q])=>[new T.IcosahedronGeometry(q,2),p=>{const h=sin(p.x*7+s)*sin(p.y*6)*sin(p.z*7+1);return h>.12?c[0]:h<-.2?c[2]:c[1]},M4(x,y,z,0,0,0,1,.78,1)]);
const TBAUM=[()=>merge([[LIMB([[0,-.6,0],[.1,1.4,.1],[-.25,2.6,.1],[.15,4,0]],[.34,.26,.2,.1],8),'#5a3a34'],[LIMB([[-.1,2,.1],[1,3,.5],[1.8,3.8,.6]],[.16,.11,.05],6),'#5a3a34'],[LIMB([[-.1,2.2,0],[-1.2,3.1,-.4],[-1.9,3.7,-.5]],[.15,.1,.05],6),'#5a3a34'],...tKrone([[0,4.7,0,1.7],[1.6,4.1,.6,1.3],[-1.6,4,-.5,1.35],[.4,4.3,-1.3,1.2],[-.5,4.2,1.4,1.15]],0,['#ffe3ee','#ffb7cf','#ef8fb2'],1)]),
 ()=>merge([[LIMB([[0,-.6,0],[.5,1.6,0],[-.2,3.4,.2],[.5,5.2,0]],[.3,.24,.18,.09],8),'#5b4030'],...tKrone([[1.3,3.1,.2,1],[-1.1,4,.1,1.1],[.6,5.4,0,1.3],[.2,4.4,-1,.8]],0,['#4f8a52','#2f6b46','#1d4a38'],2)]),
 ()=>merge([0,1,2,3,4].flatMap(i=>{const a=i*2.4,x=cos(a)*.5*i*.3,z=sin(a)*.5*i*.3,h=6+i%3*1.2;return[[cyl(.05,.075,h,6),p=>abs(((p.y+9)%.8)-.4)<.05?'#dfe8a0':'#7fae4a',M4(x,h/2-.4,z,.05*cos(a),0,.05*sin(a))],...[0,1,2,3].map(k=>[RBX(.9,.03,.16),k%2?'#8fc256':'#5f9a3e',M4(x+cos(k*1.7+i)*.45,h-1.6+k*.45,z+sin(k*1.7+i)*.45,0,-k*1.7-i,-.35)])]})),
 ()=>merge(tKrone([[0,.35,0,.75],[.6,.3,.2,.5],[-.5,.28,-.2,.55]],0,['#7fb04e','#4d8a3a','#35682f'],3)),
 ()=>merge([[new T.IcosahedronGeometry(.8,1),p=>p.y>.35?'#8a9a78':'#8b8790',M4(0,.2,0,0,0,0,1.2,.8,1)]])];
function*tPflanzen(g){const r=rng(3200),L=[[],[],[],[],[]];let v=0;
 while(v++<2600&&L.reduce((a,l)=>a+l.length,0)<640){const a=r()*TAU,d=sqrt(r())*205,x=cos(a)*d,z=sin(a)*d,h=tHoch(TX+x,z);if(v%150===0)yield .22;if(h<3.4||h>44||!tFrei(x,z))continue;const s=abs(tHoch(TX+x+1.5,z)-h)/1.5,b=fbmJ(x*.02,z*.02);if(s>.85){L[4].push({x:TX+x,z,s:1+r()*2,w:r()*6});continue}
  const q=r(),k=q<.28?3:q<.36?4:h>18?1:b>.52?2:b<.36?1:0;L[k].push({x:TX+x,z,s:k>2?.7+r()*.9:.8+r()*.55,w:r()*6});if(k<2&&L[k].length%2===0){/* Stämme halten auf */}if(k<2)addS({t:1,x:TX+x,z,r:.42,y0:h-1,y1:h+3.4,th:1})}
 for(const[x,z,s]of[[-9,124,1.2],[9,124,1.2],[-94,-72,1.3],[-128,-84,1.4],[-88,40,1.2],[-48,8,1],[20,34,1.1],[88,72,1.2],[-70,146,1.1],[30,122,1]])L[0].push({x:TX+x,z,s,w:x});
 for(let k=0;k<5;k++){const q=TBAUM[k]();yield .24;const o=new T.InstancedMesh(q,FAB,L[k].length);o.castShadow=o.receiveShadow=true;o.frustumCulled=false;const m=new T.Matrix4();L[k].forEach((p,i)=>{o.setMatrixAt(i,m.copy(M4(p.x,tHoch(p.x,p.z)-.1,p.z,0,p.w,0,p.s)))});g.add(o);yield .26}
}
const fbmJ=(x,z)=>.5+.25*sin(x*3.1+sin(z*2.3)*1.7)+.25*sin(z*2.7+sin(x*1.9)*2.1);
// ───────── Baustoff: Holzmaserung auf Braun, Ziegel auf Schrägen, Putz sonst. Alles im Shader ─────────
let tM=null;
const tMat=()=>tM=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.82}),'tokbau',{color:`vec3 p_=vWP;float hz_=smoothstep(.06,.18,vColor.r-vColor.b)*step(max(max(vColor.r,vColor.g),vColor.b),1.),ob_=vWN.y;
 float u_=abs(vWN.x)>.6?p_.z:p_.x;float ma_=fbm(vec2(u_*7.,p_.y*.8))*.6+vn(vec2(u_*26.,p_.y*1.6))*.4;float br_=smoothstep(.0,.06,abs(fract(u_*2.3)-.5)-.44);
 vec3 h_=diffuseColor.rgb*(.72+.5*ma_)*(1.-.35*br_*step(abs(ob_),.5));vec3 w_=diffuseColor.rgb*(.88+.18*fbm(p_.xz*1.3+p_.y*1.7))*(1.-.16*smoothstep(1.2,0.,fract((p_.y-6.)/40.)*40.));
 diffuseColor.rgb=mix(w_,h_,hz_);
 if(ob_>.35&&ob_<.95&&vColor.b>vColor.r+.02){float q_=abs(vWN.x)>abs(vWN.z)?p_.z:p_.x,r_=abs(vWN.x)>abs(vWN.z)?p_.x:p_.z;float z_=abs(fract(q_*2.2)-.5)*2.,s_=fract(r_*1.7);diffuseColor.rgb*=.62+.55*z_*z_+.18*s_;}`,
 emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(.16,.135,.12);`+CAUS});
// Bildatlas der Insel: ein Material für alle Schilder, Plakate, Vorhänge und Fronten
const tAt={k:null,x:null,X:0,Y:0,H:0,Z:{},l:[],m:null};
const TSCH='"Lilita One","Hiragino Sans","Noto Sans CJK JP","IPAGothic",sans-serif';
function tFeld(n,w,h,fn){const A=tAt,N=2048;if(A.X+w+4>N){A.X=0;A.Y+=A.H+4;A.H=0}A.H=max(A.H,h);if(A.Y+h+4>N)throw Error('Atlas voll bei '+n);const x=A.x;x.save();x.translate(A.X+2,A.Y+2);x.beginPath();x.rect(0,0,w,h);x.clip();fn(x,w,h);x.restore();A.Z[n]=[(A.X+2)/N,1-(A.Y+2)/N,(A.X+2+w)/N,1-(A.Y+2+h)/N];A.X+=w+4}
const tSchild=(n,t,w,h,bg,fg,g=.62,rand)=>tFeld(n,w,h,x=>{x.fillStyle=bg;x.fillRect(0,0,w,h);if(rand){x.strokeStyle=rand;x.lineWidth=h*.07;x.strokeRect(h*.06,h*.06,w-h*.12,h-h*.12)}x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';const l=[t].flat();l.forEach((s,i)=>{x.font=round(h*g/l.length)+'px '+TSCH;x.fillText(s,w/2,h*(i+.54)/l.length,w*.93)})}),
 tHochS=(n,t,w,h,bg,fg)=>tFeld(n,w,h,x=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';const q=min(w*.78,h/t.length*.86);x.font=round(q)+'px '+TSCH;[...t].forEach((c,i)=>x.fillText(c,w/2,h*(i+.55)/t.length))});
// Bild an die Wand: örtliche Masse der ganzen Insel, y absolut, ry wie bei textP
const tBild=(n,x,y,z,ry,w,h)=>{if(!tAt.Z[n])throw Error('Bild fehlt: '+n);const c=cos(ry)*w/2,s=sin(ry)*w/2;tAt.l.push([n,[[x-c,y+h/2,z+s],[x+c,y+h/2,z-s],[x-c,y-h/2,z+s],[x+c,y-h/2,z-s]],[sin(ry),0,cos(ry)]])},
 tBoden=(n,x,y,z,ry,w,d)=>{const c=cos(ry),s=sin(ry),p=(u,v)=>[x+u*c+v*s,y,z-u*s+v*c];tAt.l.push([n,[p(-w/2,-d/2),p(w/2,-d/2),p(-w/2,d/2),p(w/2,d/2)],[0,1,0]])};
function*tAtlas(){const N=2048,k=tAt.k=document.createElement('canvas');k.width=k.height=N;const x=tAt.x=k.getContext('2d');Object.assign(tAt,{X:0,Y:0,H:0,Z:{},l:[]});const r=rng(64),re=(x,c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},kr=(x,c,a,b,w,h=w)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,w,h,0,0,TAU);x.fill()};
 // Automatenfronten: 6 Sorten
 const AU=[['#d8322f','GETRÄNKE'],['#f4f6fa','SUPPE'],['#2f5fa8','FISCH'],['#1fae9a','SOCKEN'],['#ffb81c','LUFT'],['#8a5bc0','FAST NEU']];AU.forEach(([c,t],i)=>tFeld('au'+i,150,300,x=>{re(x,c,0,0,150,300);re(x,'#fdf6e2',8,34,134,160);for(let j=0;j<4;j++){re(x,'#c9cede',8,70+j*40,134,5);for(let q=0;q<6;q++){const X=20+q*22,Y=70+j*40;x.fillStyle=['#e8364f','#2f6bff','#19a974','#ffb81c','#fff','#ff6fae','#30364d'][(i*3+j*2+q*(j%2?1:3))%7];if(i===2){x.beginPath();x.ellipse(X,Y-12,9,6,0,0,TAU);x.fill();x.fillRect(X+6,Y-17,6,10)}else if(i===3){x.fillRect(X-5,Y-28,9,20);x.fillRect(X-5,Y-12,15,9)}else if(i===4){x.globalAlpha=.35;x.beginPath();x.arc(X,Y-14,9,0,TAU);x.fill();x.globalAlpha=1}else{x.beginPath();x.roundRect(X-7,Y-27,14,26,4);x.fill()}re(x,'#e8364f',X-5,Y+8,10,5)}}x.fillStyle=c==='#f4f6fa'||c==='#ffb81c'?'#1d2433':'#fff';x.font='24px '+TSCH;x.textAlign='center';x.fillText(t,75,26,138);re(x,'#1a1d2e',22,236,106,44);re(x,'#3a4058',22,236,106,8);re(x,'#30364d',112,202,20,24);re(x,'#fff',116,206,12,4)}));
 tFeld('auA',150,300,x=>{re(x,'#ffc22e',0,0,150,300);re(x,'#fdf6e2',8,34,134,160);for(let j=0;j<2;j++)for(let q=0;q<3;q++){re(x,['#d8322f','#2f5fa8','#1fae9a'][q],20+q*40,46+j*76,30,62);re(x,'#fdf6e2',23+q*40,52+j*76,24,30);re(x,'#1a1d2e',26+q*40,92+j*76,18,9)}x.fillStyle='#1d2433';x.font='25px '+TSCH;x.textAlign='center';x.fillText('AUTOMATEN',75,26,138);re(x,'#1a1d2e',14,210,122,74)});yield .3;
 // Vorhänge
 const NO=[['ゆ','#2f5fa8'],['麺','#d8322f'],['傘','#1fae9a'],['茶','#5a8f3a'],['魚','#22406e'],['宿','#8a5bc0']];NO.forEach(([t,c],i)=>tFeld('no'+i,240,120,x=>{for(let j=0;j<4;j++){re(x,c,j*60+2,0,56,104+(j%2)*10);re(x,'rgba(255,255,255,.14)',j*60+10,0,7,104)}x.fillStyle='#fff6ea';x.font='84px '+TSCH;x.textAlign='center';x.fillText(t,120,84)}));
 const S=tSchild;
 S('ter',['TOKORO','International Terminal 1 bis 1'],520,120,'#1d2a52','#fff',.8);S('ort','ところ',300,110,'#d8322f','#fff',.74,'#fff');S('hafen',['Bahnhof Hafen','駅'],420,104,'#fff','#1d2433',.78);S('bad',['Bahnhof Bad','駅'],420,104,'#fff','#1d2433',.78);S('studio',['Bahnhof Studio','駅'],420,104,'#fff','#1d2433',.78);
 S('rohr',['ROHRPOST','für Verspätete'],340,100,'#d8322f','#fff',.8);S('aus','出口  Ausgang: geradeaus',440,64,'#1fae5a','#fff',.6);S('aus2','出口  Ausgang: immer noch geradeaus',520,64,'#1fae5a','#fff',.56);
 S('markt','Fischmarkt. Jeder Klaps ist ein Gebot.',560,64,'#22406e','#fff',.58);S('kaps',['KAPSELHOTEL','Bitte leise zuklapsen'],420,110,'#1d2433','#ffc22e',.8);S('kueche',['BADEKÜCHE','Nudel des Hauses. Es ist eine.'],460,104,'#d8322f','#fff',.8);yield .5;
 S('bank',['Aussichtsbank','Berg. Bitte nicht kitzeln.'],380,96,'#6b4a30','#fff3d0',.76);S('bade',['Grosses Becken','Wer sitzt, wächst.'],380,96,'#2f5fa8','#fff',.76);S('eimer','Eimer. Bitte alles begiessen.',420,64,'#fff6ea','#1d2433',.58);S('kies',['Kiesgarten','Rutschen verboten. (Suna schaut weg.)'],480,96,'#5b4a35','#fff3d0',.74);
 S('rett',['Rettichfeld','大根'],360,100,'#5a8f3a','#fff',.8);S('okaw','STUDIO OKAWARI',560,96,'#ffc22e','#1d2433',.72);S('film',['DER GROSSE FILM','Jahr 11, Szene 1'],420,110,'#1d2433','#fff',.78);S('zaun1',['Bauzaun','Dahinter ist nichts. Fast nichts.'],420,100,'#fff6ea','#1d2433',.76);S('zaun2',['Achtung, Monster','kommt später'],380,100,'#ffb81c','#1d2433',.8);S('zaun3',['Statisten gesucht','Rennen von Vorteil'],380,100,'#d8322f','#fff',.8);
 S('socke','Familie Yuge. Bitte Socken ausziehen.',500,64,'#fff6ea','#1d2433',.56);S('gasse',['Automatengasse','自動販売機'],400,104,'#8a5bc0','#fff',.78);S('steg','Klaps Air: Heimflug jederzeit',420,64,'#d8322f','#fff',.6);S('stz','STEMPEL',170,60,'#fff6ea','#d8322f',.72);
 TLAD.forEach((l,i)=>S('la'+i,l[0],420,70,['#d8322f','#2f5fa8','#1fae9a','#8a5bc0','#e0713c','#30364d','#5a8f3a','#b8322f','#ffc22e','#4a7a5a','#22406e','#ff6f9c'][i],i===8?'#1d2433':'#fff',.62));yield .7;
 tHochS('h0','おみやげ',56,220,'#fff6ea','#d8322f');tHochS('h1','ラーメン',56,220,'#d8322f','#fff');tHochS('h2','いらっしゃい',56,280,'#1d2a52','#ffc22e');tHochS('h3','大安売り',56,220,'#ffc22e','#d8322f');tHochS('h4','ところ',56,180,'#1fae9a','#fff');
 // Ladenwände: Regale voller Zeug
 for(let i=0;i<4;i++)tFeld('re'+i,360,200,x=>{re(x,['#6b4a35','#4a5a72','#7a5a40','#54466b'][i],0,0,360,200);for(let j=0;j<4;j++){re(x,'rgba(0,0,0,.28)',6,8+j*48,348,40);for(let q=0,X=12;X<340;q++){const w=8+r()*16,h=16+r()*22;x.fillStyle=['#e8364f','#ffb81c','#19a974','#2f6bff','#fff6ea','#ff6fae','#12b5b0','#a045e0'][r()*8|0];if(i===1){x.beginPath();x.ellipse(X+w/2,46+j*48-w/2,w/2,w/2,0,0,TAU);x.fill()}else x.fillRect(X,48+j*48-h,w,h);X+=w+2+r()*4}re(x,'#d9b98a',4,48+j*48,352,5)}});
 tFeld('uhr',300,200,x=>{re(x,'#e8dcc4',0,0,300,200);for(let i=0;i<11;i++){const a=28+(i%4)*80+(i>7?40:0),b=34+(i/4|0)*64;kr(x,'#5b3a28',a,b,26);kr(x,'#fff',a,b,21);x.strokeStyle='#1d2433';x.lineWidth=4;x.beginPath();x.moveTo(a,b-14);x.lineTo(a,b);x.lineTo(a+10,b+6);x.stroke()}});
 tFeld('fen',120,120,x=>{re(x,'#3a2a24',0,0,120,120);re(x,'#ffe9b8',6,6,108,108);x.fillStyle='rgba(90,60,40,.18)';x.beginPath();x.ellipse(70,86,20,40,0,0,TAU);x.fill();for(let i=1;i<4;i++){re(x,'#3a2a24',i*30-2,0,4,120);re(x,'#3a2a24',0,i*30-2,120,4)}});
 tFeld('tuer',120,200,x=>{re(x,'#4a3226',0,0,120,200);for(let i=0;i<2;i++){re(x,'#f3e6c8',6+i*56,6,50,130);for(let j=1;j<6;j++)re(x,'#4a3226',6+i*56,6+j*22,50,3);re(x,'#4a3226',29+i*56,6,3,130)}});
 tFeld('kart',300,300,x=>{re(x,'#c49a62',0,0,300,300);for(let i=0;i<6;i++)for(let j=0;j<7;j++){re(x,(i*7+j*3)%5?'#5d6f8c':'#ffe08a',18+i*46,16+j*40,32,24);x.strokeStyle='#8a6234';x.lineWidth=3;x.strokeRect(18+i*46,16+j*40,32,24)}re(x,'rgba(255,240,200,.5)',0,140,300,16)});
 tFeld('plak',200,280,x=>{re(x,'#ffb052',0,0,200,280);kr(x,'#d8322f',100,110,80);x.fillStyle='#1d2433';x.beginPath();x.moveTo(40,280);x.quadraticCurveTo(30,120,100,104);x.quadraticCurveTo(170,120,160,280);x.fill();kr(x,'#fff',100,220,34,60);kr(x,'#fff',84,142,9);kr(x,'#fff',116,142,9);x.fillStyle='#fff';x.font='30px '+TSCH;x.textAlign='center';x.fillText('DAS TIER',100,36);x.font='17px '+TSCH;x.fillText('es kommt. nochmals.',100,268)});
 tFeld('mag',200,200,x=>{re(x,'#dfe6ee',0,0,200,200);for(let i=0;i<25;i++){const a=22+(i%5)*39,b=22+(i/5|0)*39;x.fillStyle='#8b8790';x.beginPath();x.ellipse(a,b,14,10,.2,0,TAU);x.fill();re(x,'#5a8f3a',a-14,b+9,28,4)}});yield .9;
}
const tAlt=()=>{const A=tAt,P_=[],N_=[],U_=[],I_=[];for(const[n,p,o]of A.l){const[u0,v0,u1,v1]=A.Z[n],i=P_.length/3;p.forEach((q,j)=>{P_.push(TX+q[0]+o[0]*.03,q[1]+o[1]*.03,q[2]+o[2]*.03);N_.push(...o);U_.push(j%2?u1:u0,j<2?v0:v1)});I_.push(i,i+2,i+1,i+1,i+2,i+3)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P_,3));g.setAttribute('normal',new T.Float32BufferAttribute(N_,3));g.setAttribute('uv',new T.Float32BufferAttribute(U_,2));g.setIndex(I_);return g};
function tAtMat(){let q=tAt.k;const N=2048;if(matchMedia('(pointer:coarse)').matches){q=document.createElement('canvas');q.width=q.height=N/2;q.getContext('2d').drawImage(tAt.k,0,0,N/2,N/2)}const tx=new T.CanvasTexture(q);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;return tAt.m=patch(new T.MeshStandardMaterial({map:tx,alphaTest:.4,roughness:.85,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),'tokbild',{emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(.30,.27,.25);`})}

// ───────── Läden: Name, Beschriftung der Taste, Wirkung ─────────
const TLAD=[['Nudelküche Eine Nudel','Suppe löffeln (2 Stäbli)'],['Bad-Bedarf Blubb','Seife ausprobieren'],['Schirme Trocken','Schirm hinausstellen'],['Karaoke Laut','Singen'],['Magnete. Nur Magnete','Magnet ansehen'],['Spielhalle Greifer','In den Automaten steigen'],['Uhren Elf Sekunden','Uhr stellen'],['Socken XXL','Socke anprobieren'],['Auskunft','Nach dem Ausgang fragen'],['Teehaus Zieht Noch','Tee trinken'],['Comics Rückwärts','Comic lesen'],['Kaugummi Luftikus','Kaugummi kauen']];
const tLadX=i=>[i%2?1:-1,37-(i>>1)*14];                                  // Seite und Mitte entlang der Strasse, örtlich zur Ladenstrasse

// ───────── Bauten, Ort für Ort ─────────
const THZ={w:'#f1ebe0',h:'#6b4631',d:'#4a5a78',r:'#c8322f',s:'#8b8790',g:'#5a6f52'};
// Walmdach mit aufgebogenen Ecken
const tDach=(w,d,y,h,c=THZ.d,x=0,z=0)=>{const q=w>d;kP('pri',M4(x,y,z,0,q?PI/2:0,0,q?d+1.4:w+1.4,h,q?w+1:d+1),c,.1);kBox(x,y+h-.12,z,q?w+1.3:.42,.3,q?.42:d+1.3,'#39465f',0);kBox(x,y,z,w*(q?1:.6),h*.5,d*(q?.6:1),THZ.h,1);for(const a of[-1,1])for(const b of[-1,1])kP('box',M4(x+a*(w/2+.55),y+.02,z+b*(d/2+.35),b*-.25,0,a*.25,.7,.16,.7),'#39465f')},
 tHaus=(w,d,h,c=THZ.w,dc=THZ.d)=>{kBox(0,-.4,0,w+.6,.6,d+.6,THZ.s,1);kBox(0,.2,0,w,h,d,c,1);for(const a of[-1,1])for(const b of[-1,1])kBox(a*w/2,.2,b*d/2,.28,h,.28,THZ.h,0);for(const s of[-1,1]){kBox(0,h*.5,s*d/2,w,.16,.18,THZ.h,0);kBox(s*w/2,h*.5,0,.18,.16,d,THZ.h,0)}tDach(w,d,h+.2,min(w,d)*.34,dc)};
const TSTA=[['hafen','Bahnhof Hafen',-34,143],['bad','Bahnhof Bad',-36,-72],['studio','Bahnhof Studio',56,-14]].map(([k,n,x,z],i)=>{let b=0,m=1e9;TGL.forEach(p=>{const d=hypot(p.x-x,p.z-z);if(d<m){m=d;b=p.s}});const q=tGleis(b),sx=cos(q[3]),sz=-sin(q[3]);return{i,k,n,s:b,e:sign((x-q[0])*sx+(z-q[2])*sz)}}); // e: Seite des Bahnsteigs
// Punkt neben dem Gleis: Strecke, seitlicher Abstand auf der Bahnsteigseite
const tNeben=(st,ds,u)=>{const[x,y,z,w]=tGleis(st.s+ds);return[x+cos(w)*u*st.e,y+1,z-sin(w)*u*st.e,w]};
const TROH=TSTA.map(st=>tNeben(st,15.6,4.4)),TSTP=[];
const TKH={x:-52,z:102,n:16,B:3.6,H:2.900},tSchub=i=>{const c=i%4,r=i>>2;return{u:(c-1.5)*TKH.B,y:EBN+.5+r*TKH.H}};
const THAE=[[100,78,0,9,7],[112,78,0,8,7],[138,78,0,9,7],[150,78,0,8,7],[100,108,PI,9,7],[138,108,PI,8,7],[150,108,PI,9,7]];
const TBAD=[[-92,-122,0,8,6,'no0'],[-106,-126,0,9,6,'no5'],[-122,-127,0,8,6,'no0'],[-136,-90,PI/2,8,6,'no3'],[-134,-116,PI/2,8,6,'no0']];
const tFl=[];                                                             // flackernde Laternen
function*tBauten(g){
 const F=(x,y,z,w,f)=>{const o=bau(()=>{kFrame(TX+x,y,z,w);f()},tM,g);return o};
 // Steg
 F(0,2.2,216,0,()=>{kBox(0,-.4,.5,12,.4,31,'#8a6242',1);for(let i=0;i<10;i++)kBox(0,.0,-14+i*3.2,12,.02,.08,'#5a3f2b',0);for(let i=0;i<5;i++)for(const s of[-1,1])kCyl(s*5.6,-9,-12+i*6.500,.28,9.8+(i===4?.6:0),'#5a3f2b',8);kRamp(0,-19,8,9,2.700,0,'#8a6242');
  kBox(-3.600,0,-6,3.400,.2,4,THZ.s,1);kBox(-4.900,.2,-6,.3,2.700,4,THZ.w,1);for(const s of[-1,1])kBox(-3.600,.2,-6+s*1.850,2.900,2.700,.3,THZ.w,1);kBox(-2.200,.2,-6,.16,1,3.400,THZ.h,1);tDach(3.600,4.200,2.900,1.300,THZ.d,-3.500,-6);
  for(const s of[-1,1])for(let i=0;i<4;i++){kBox(s*5.6,.02,-9+i*7,.16,2.400,.16,THZ.h,0);kP('sph 12 9',M4(s*5.6,2.400,-9+i*7,0,0,0,.26,.34,.26),hdr(2.600,1.500,.7))}});
 tBild('ter',0,6.900,200.700,0,8.400,1.950);tBild('ter',0,6.900,200.600,PI,8.400,1.950);tBild('steg',4.200,4.100,231.400,PI,3.600,.56);tBild('steg',4.200,4.100,231.300,0,3.600,.56);
 F(0,4.900,200.650,0,()=>{for(const s of[-1,1])kBox(s*4.600,-1,0,.4,4.600,.4,THZ.r,1);kBox(0,3.150,0,10.400,.36,.5,THZ.r,0)});F(4.200,2.200,231.350,0,()=>{for(const s of[-1,1])kBox(s*1.700,0,0,.12,2.200,.08,THZ.h,0)});yield .3;
 // Ringbahn: Träger und Stützen
 {const L=[];let s=0;while(s<TGU){L.push(s);s+=5}for(let k=0;k<L.length;k+=20){bau(()=>{for(const s of L.slice(k,k+20)){const[x,y,z,w,n]=tGleis(s+2.500),h=tHoch(TX+x,z);kFrame(TX+x,y,z,w);kP('box',M4(0,-.75,0,-n,0,0,1.500,.6,5.300),'#8f95a8');kP('box',M4(0,-.18,0,-n,0,0,.7,.2,5.300),'#3a4262');kSol({t:2,x:TX+x,z,hx:.8,hz:2.600,y0:y-1.200,y1:y+.3,ya:y-sin(n)*2.600,yb:y+sin(n)*2.600,c:cos(w),s:sin(w)});if(s%15===0&&y-h>1.300){kBox(0,h-y-1,0,1,y-h+.3,1,'#b9bccb',1);kBox(0,-1.400,0,2.600,.7,1.300,'#a4a8ba',0)}}},tM,g);yield .32+.1*k/L.length}}
 // Bahnhöfe: Bahnsteig folgt der Kurve
 for(const st of TSTA){bau(()=>{for(let k=-6;k<=6;k++){const[x,y,z,w]=tNeben(st,k*2.600,4.050),h=tHoch(TX+x,z);kFrame(TX+x,y,z,w);kBox(0,-.4,0,4.500,.4,2.900,'#c9ccd6',1);kBox(-st.e*2,.0,0,.34,.03,2.900,'#ffc22e',0);if(y-h>.8)kBox(0,h-y-.5,0,3.200,y-h+.2,1.200,'#a4a8ba',1);if(abs(k)<4){kBox(st.e*2.050,3.500,0,5,.16,2.900,k%2?'#d8322f':'#f4f6fa',1);if(k%3===0)kBox(st.e*2,0,0,.22,3.500,.22,THZ.h,1)}if(k===-2||k===2){kBox(st.e*1.500,.0,0,.6,.5,2.200,THZ.h,1)}}
   // Treppe hinaus zum Boden
   const[x,y,z,w]=tNeben(st,-1.300,6.300),a=w+st.e*PI/2;let L=5,h=y;for(let i=0;i<6;i++){h=tHoch(TX+x+sin(a)*L,z+cos(a)*L);L=max(3,min(24,abs(y-h)*1.950))}kFrame(TX+x,0,z,a);kRamp(0,L/2,3.200,L+.3,y,h,'#b9bccb');
   // Rohrpost
   {const[X,Y,Z,W]=TROH[st.i];kFrame(TX+X,Y,Z,W);kBox(0,-.4,0,4.200,.4,3.200,'#c9ccd6',1);kP('cyl 18 1',M4(0,.3,-.8,1.050,0,0,1.050,3.200,1.050),'#d8322f');kP('cyl 18 1',M4(0,.36,-.7,1.050,0,0,.9,3.200,.9),'#1a1d2e');kP('tor 24 .16',M4(0,1.850,1.900,1.050,0,0,1.050),'#ffc22e');kBox(-1.500,0,-.6,.4,1.300,.5,'#8f95a8',1);kP('sph 8 6',M4(-1.500,1.500,-.6,0,0,0,.2),hdr(3,.5,.4))}},tM,g);
  const p=tNeben(st,3.900,1.500),q=p[3]+(st.e>0?-PI/2:PI/2);tBild(st.k,p[0],p[1]+3.050,p[2],q,4.200,1.050);tBild(st.k,p[0],p[1]+3.050,p[2],q+PI,4.200,1.050);{const[X,Y,Z,W]=TROH[st.i];tBild('rohr',X-sin(W)*1.900,Y+2.900,Z-cos(W)*1.900,W+PI,2.800,.82);tBild('rohr',X-sin(W)*1.900,Y+2.900,Z-cos(W)*1.900,W,2.800,.82)}yield .45}
 // Fischmarkt
 F(48,EBN,140,0,()=>{for(let i=0;i<5;i++)for(const s of[-1,1])kBox(-15+i*7.500,0,s*7.500,.4,4.600,.4,THZ.h,1);tDach(33,17,4.600,3,'#3f6a86');for(const[x,z]of[[-11,-3.500],[-11,3],[-3,-3.500],[-3,3]]){kBox(x,0,z,5,.85,2.200,'#dfe9f2',1);kBox(x,.85,z,4.800,.1,2,'#f7fbff',0)}kBox(10,0,0,7,.7,8,THZ.h,1);kBox(12.400,.7,-2.500,1.200,1.100,.8,THZ.r,1);for(let i=0;i<4;i++)kBox(5.200,0,-5+i*3.200,.6,.5,2.200,THZ.h,1)});
 tBild('markt',48,EBN+5.500,148.750,0,9,1);tBild('no4',35,EBN+3.600,147.700,0,4,2);tBild('no4',57,EBN+3.600,147.700,0,4,2);tBild('h3',63.300,EBN+2.500,147.750,0,.8,3);yield .5;
 // Kapselhotel: eine Kommode
 F(TKH.x,EBN,TKH.z,PI/2,()=>{const W='#c98f5a';kBox(0,0,-1,16,.5,14,'#4a3226',1);kBox(0,.5,-1.6,15.600,11.600,11.400,W,1);for(const s of[-1,1])kBox(s*7.700,.5,4.600,.5,11.600,1.400,W,1);for(let i=0;i<5;i++)kBox(0,.35+i*TKH.H,4.600,15.600,.24,1.400,W,0);for(let i=1;i<4;i++)kBox((i-2)*TKH.B,.5,4.600,.24,11.600,1.400,W,0);kBox(0,12.100,-1,16.600,.5,14.800,'#8a5a36',1);
  kBox(-4,12.600,-3,1.200,2.200,1.200,'#4a3226',1);kP('sph 16 12',M4(4,14.600,-2,0,0,0,2.200,2.600,2.200),hdr(1.900,1.500,.9));kCyl(4,12.600,-2,.4,1,'#4a3226',10);for(const s of[-1,1])kBox(s*6.800,-.4,5,1,.5,1,'#4a3226',0)});
 tBild('kaps',-43.500,EBN+13.700,102,PI/2,8.400,2.200);yield .52;
 // Ladenstrasse
 F(0,EBN,72,0,()=>{TLAD.forEach((l,i)=>{const[s,z]=tLadX(i),c=['#f1ebe0','#e6d6bd','#dfe4ea'][i%3];kBox(s*7.800,0,z,6.600,.16,13.600,'#b99a78',1);kBox(s*10.950,.16,z,.3,4.500,13.900,c,1);for(const e of[-1,1])kBox(s*7.800,.16,z+e*6.850,6.600,4.500,.3,c,1);kBox(s*7.700,4.650,z,7,.35,14,THZ.h,1);kBox(s*4.450,3.600,z,.24,1.050,13.700,THZ.h,0);
   kBox(s*8,.16,z-3.200,.9,.95,5.200,THZ.h,1);kP('box',M4(s*3.700,3.500,z,0,0,s*.32,1.900,.1,13.200),['#d8322f','#2f5fa8','#1fae9a','#ffc22e','#8a5bc0','#e0713c'][i%6]);kBox(s*10.600,1.100,z+3,.5,.06,5,'#d9b98a',0)});
  for(let i=0;i<13;i++){const z=-42+i*7;for(const s of[-1,1])kBox(s*4.300,5,z,.3,2.400,.3,THZ.h,0);kP('box',M4(-2.150,7.400,z,0,0,.36,4.800,.24,.3),THZ.h);kP('box',M4(2.150,7.400,z,0,0,-.36,4.800,.24,.3),THZ.h)}
  for(let i=0;i<12;i++){const z=-38.500+i*7;if(i%3===1)continue;for(const s of[-1,1])kP('box',M4(s*2.150,7.560,z,0,0,-s*.36,4.900,.08,6.800),i%3?'#f3e2c0':'#e9c9c0')}for(let i=0;i<30;i++)kP('sph 10 7',M4((i%2?1:-1)*2.700,6.100+.12*sin(i*2),-40+i*2.750,0,0,0,.34,.44,.34),i%3?hdr(2.300,1.100,.7):hdr(2.300,1.900,1.300));
  for(const e of[-1,1]){for(const s of[-1,1])kBox(s*4.300,0,e*42.600,.6,8,.6,THZ.r,1);kBox(0,7.600,e*42.600,11.600,.6,.8,THZ.r,0);kBox(0,6.500,e*42.600,9.200,.34,.5,THZ.r,0)}
  // Riesenschüssel auf dem Dach der Nudelküche
  kCyl(-7.700,5,37,3.200,.3,'#d8322f',24,1);kP('cyl 28 1.220',M4(-7.700,5.300,37,PI,0,0,3.300,-.001,3.300),'#fff')});
 bau(()=>{kFrame(TX-7.700,EBN+5.200,109,0);for(let i=0;i<20;i++){const a=i/20*TAU;kP('box',M4(cos(a)*3.050,0,sin(a)*3.050,0,-a,-.36,.16,1.300,1.080),i%4<2?'#d8322f':'#fff6ea')}},tM,g);
 TLAD.forEach((l,i)=>{const[s,z]=tLadX(i),Z=72+z,ry=s>0?-PI/2:PI/2;tBild('la'+i,s*4.250,EBN+4.150,Z,ry,6.600,1.100);tBild(i===6?'uhr':i===4?'mag':'re'+i%4,s*10.760,EBN+2.300,Z-3,ry,6,3.200);tBild(['re1','re3','re2','re0'][i%4],s*10.760,EBN+2.300,Z+3.600,ry,6,3.200);if([0,1,2,9].includes(i))tBild('no'+{0:1,1:0,2:2,9:3}[i],s*4.300,EBN+3.050,Z+3.500,ry,3.400,1.500);tBild('h'+i%5,s*3.950,EBN+2.500,Z-6.700,0,.6,2.300);tBild('h'+i%5,s*3.950,EBN+2.500,Z-6.720,PI,.6,2.300)});
 for(const e of[-1,1]){tBild('ort',0,EBN+9.300,72+e*42.600,e>0?0:PI,5,1.900);tBild('ort',0,EBN+9.300,72+e*42.600,e>0?PI:0,5,1.900)}for(const[z,n]of[[92,'aus'],[72,'aus2'],[52,'aus2']]){tBild(n,0,EBN+6.200,z,0,4.600,.62);tBild(n,0,EBN+6.200,z,PI,4.600,.62)}yield .6;
 // Automatengasse
 F(-34,EBN,60,0,()=>{for(const s of[-1,1]){kBox(s*5,0,0,1.900,.12,40,'#a4a8ba',1);kBox(s*5.500,3.100,0,3.400,.16,40,'#d8dbe6',1);for(let i=0;i<5;i++)kBox(s*6.300,0,-19+i*9.500,.2,3.100,.2,'#5d6478',1);kBox(s*4,3,0,.14,.1,39,hdr(2.200,2.300,2.600),0)}});tBild('gasse',-34,EBN+4.300,80.300,0,5,1.300);tBild('gasse',-34,EBN+4.300,39.700,PI,5,1.300);
 // Rettichfeld
 F(-92.500,EBN,66,0,()=>{for(const s of[-1,1])kBox(0,0,s*1.600,.16,2.900,.16,THZ.h,1)});tBild('rett',-92.400,EBN+2.400,66,PI/2,3.400,.95);tBild('rett',-92.600,EBN+2.400,66,-PI/2,3.400,.95);yield .64;
 // Kiesgarten
 F(-66,EBN,24,0,()=>{for(const s of[-1,1]){kBox(0,-.2,s*12.400,35.600,.62,.8,'#7d766f',1);kBox(s*17.400,-.2,0,.8,s>0?.62:1.900,25.600,s>0?'#7d766f':THZ.w,1)}kBox(-19.500,-.2,0,3.400,.9,16,THZ.h,1);for(const z of[-7,0,7])kBox(-19.500,.7,z,.2,2.500,.2,THZ.h,1);tDach(4,17,3.200,1.500,THZ.d,-19.500,0);
  for(const[x,z,r]of[[-8,-4,1.500],[-5.800,-5.400,.8],[7,3,1.900],[9.600,4.600,.9],[2,-7,.8]]){kP('sph 9 6',M4(x,.0,z,0,x,0,r,r*.95,r*.8),'#77736f');if(!kS)addS({t:1,x:fr.x+x,z:fr.z+z,r:r*.8,y0:fr.y-1,y1:fr.y+r*.85})}});tBild('kies',-54,EBN+1.900,37.400,0,4.200,.84);tBild('kies',-54,EBN+1.900,37.300,PI,4.200,.84);F(-54,EBN,37.350,0,()=>{for(const s of[-1,1])kBox(s*1.900,0,0,.14,1.500,.1,THZ.h,0)});yield .68;
 // Filmstudio
 F(36,EBN,14,0,()=>{kBox(3,0,-4,26,9.500,16,'#46506e',1);kP('cyl 28 1',M4(3,9.500,4,-PI/2,0,0,13,16,3.200),'#5d6b8c');kBox(3,0,4.100,9,6.400,.4,'#d8dbe6',1);for(let i=0;i<6;i++)kBox(3,.6+i,4.340,8.800,.08,.1,'#8f95a8',0);for(const[x,z,h]of[[-13,-8,1.500],[-13.500,-5,1.200],[-12,-6.500,2.400],[-13,2,1.300]])kBox(x,0,z,2.200,h,2,'#c49a62',1);
  kBox(-8,0,9.500,.5,3.800,.5,'#30364d',1);kP('box',M4(-6.500,3.600,9.500,0,0,-.35,7,.22,.22),'#30364d');kBox(-3.800,2.100,9.500,1,.7,.6,'#1a1d2e',0);kP('cyl 12 1',M4(-3.300,2.450,9.500,0,0,-PI/2,.26,.5,.26),'#5d6478');
  for(let i=0;i<3;i++){kBox(8+i*2.200,0,7,.1,2,.1,'#8f95a8',0)}kBox(10.200,2,7,5,.1,.1,'#8f95a8',0);['#5a8f3a','#8a5bc0','#d8322f','#2f5fa8'].forEach((c,i)=>kP('cyl 10 .60',M4(8.400+i*1.200,.55,7,0,0,0,.42,1.400,.3),c))});
 tBild('okaw',39,EBN+7.900,18.250,0,11,1.900);tBild('film',30.500,EBN+4,18.250,0,4.200,1.100);tBild('plak',47.500,EBN+3.300,18.250,0,3.200,4.500);tBild('plak',22.980,EBN+3.300,8,-PI/2,3.200,4.500);yield .72;
 // Bauzaun rund um die Kartonstadt
 {const X=122,Z=-10,B=49,T_=63;for(const[x,z,L,w]of[[X,Z+T_,B*2,0],[X,Z-T_,B*2,0],[X-B,Z,T_*2,PI/2],[X+B,Z,T_*2,PI/2]])F(x,EBN,z,w,()=>{const n=round(L/7);for(let i=0;i<n;i++){const u=(i+.5)*L/n-L/2,h=EBN-tHoch(TX+x+cos(w)*u,z-sin(w)*u);kBox(u,-h-.4,0,L/n-.1,3.900+h,.16,i%3?'#d9a05a':'#c98f4a',1);kBox(u-L/n/2,-h-.4,0,.22,4.300+h,.3,'#5d6478',0)}});
  for(let i=0;i<5;i++){const z=-58+i*24;tBild(['zaun1','plak','zaun2','plak','zaun3'][i],X-B-.12,EBN+2,z,-PI/2,i%2?2.200:5,i%2?3:1.300)}for(let i=0;i<4;i++)tBild(['zaun3','plak','zaun1','plak'][i],X-36+i*24,EBN+2,Z+T_+.12,0,i%2?2.200:5,i%2?3:1.300)}yield .74;
 // Wohnquartier
 for(const[i,[x,z,w,b,t]]of THAE.entries()){F(x,EBN,z,w,()=>{tHaus(b,t,3.200,[THZ.w,'#e3d3b8','#d6dde4'][i%3],[THZ.d,'#54705f','#5a4f78'][i%3]);kBox(0,.2,t/2+.9,3,.16,1.800,THZ.h,1);kCyl(b/2-1,0,t/2+1.700,.35,.6,'#c05a3a',10)});const c=cos(w),s=sin(w),q=(u,v)=>[x+u*c+v*s,z-u*s+v*c];for(const[n,u,W,H_,y]of[['tuer',0,1.500,2.500,1.500],['fen',-b*.32,1.500,1.500,2],['fen',b*.32,1.500,1.500,2]]){const[a,d]=q(u,t/2+.03);tBild(n,a,EBN+y,d,w,W,H_)}for(const e of[-1,1]){const[a,d]=q(e*(b/2+.03),0);tBild('fen',a,EBN+2,d,w+e*PI/2,1.700,1.500)}}yield .78;
 // Wäscheleinen und die Riesensocke
 F(124,EBN,93,0,()=>{for(const[x,z]of[[-14,-3],[-2,-3],[12,-3],[24,-3]])kCyl(x,0,z,.09,3.400,THZ.h,7);for(const x of[-8,18])kBox(x,3.250,-3,12,.04,.04,'#fff',0)});
 {const o=mesh(merge([[LOFT([[0,2.300,2.300,0],[.8,2.500,2.500,0],[3,2.300,2.300,0],[6,2.350,2.350,0],[7.400,2.700,2.700,0],[8,2.500,2.500,0]],20).rotateX(-PI/2),p=>floor(p.y*1.500)%2?'#e8364f':'#fff6ea',M4(0,0,0)],[sph(20,14),p=>p.z>5?'#2f5fa8':floor(p.z*1.500)%2?'#e8364f':'#fff6ea',M4(0,1.900,3.200,0,0,0,2.300,2,4.200)],[cyl(.95,.95,.2,20),'#3a2a24',M4(0,1.500,-2.430,PI/2)],[RBX(1.600,.2,1.600),'#6b4631',M4(0,.1,-3)]]),tM);o.position.set(TX+126,EBN,110);o.rotation.y=PI;g.add(o);o.updateMatrixWorld();addS({t:1,x:TX+126,z:110,r:2.400,y0:EBN-1,y1:EBN+7.900});addS({t:0,x:TX+126,z:106,hx:2,hz:3.200,c:1,s:0,y0:EBN-1,y1:EBN+3.700})}tBild('socke',126,EBN+3.100,112.700,0,4.200,.54);yield .8;
 // Badedorf
 for(const[i,[x,z,w,b,t,n]]of TBAD.entries()){F(x,TER,z,w,()=>{tHaus(b,t,3,i%2?'#e3d3b8':THZ.w,['#4a5a78','#5a4f78','#54705f'][i%3]);kBox(0,.1,t/2+1.200,b+1,.24,2.200,THZ.h,1);for(const s of[-1,1])kBox(s*b*.46,.3,t/2+2.100,.16,2.600,.16,THZ.h,1);kBox(0,2.900,t/2+1.400,b+1.400,.12,2.900,'#5a4f78',0)});const c=cos(w),s=sin(w),q=(u,v)=>[x+u*c+v*s,z-u*s+v*c];{const[a,d]=q(0,t/2+.04);tBild('tuer',a,TER+1.500,d,w,1.600,2.600)}{const[a,d]=q(0,t/2+.4);tBild(n,a,TER+2.500,d,w,2.600,1.100)}for(const e of[-1,1]){const[a,d]=q(e*b*.31,t/2+.04);tBild('fen',a,TER+1.900,d,w,1.500,1.500)}}yield .84;
 bau(()=>{kFrame(TX+BEK[0],TER,BEK[1],0);for(let i=0;i<46;i++){const a=i/46*TAU,r=17.300+(i%3)*.3;if(a>.4&&a<.72||a>PI/2-.15&&a<PI/2+.15)continue;kP('sph 7 5',M4(cos(a)*r,-.05,sin(a)*r,0,a*7,0,.9+(i%4)*.18,.55+(i%5)*.12,.8),['#8b8790','#77736f','#9a958f'][i%3])}
  kFrame(TX-96,TER,-104,0);kBox(0,0,0,2.400,.5,.8,THZ.h,1);kBox(0,.5,-.35,2.400,.8,.12,THZ.h,0);
  kFrame(TX-101,TER,-88,0);kBox(0,0,0,3.400,.5,1.100,THZ.h,1);for(let i=0;i<5;i++)kP('cyl 12 1.150',M4(-1.300+i*.65,.5,0,0,0,0,.26,.42,.26),i%2?'#c98f5a':'#b57a48');
  // Badeküche mit Rampe
  kFrame(TX-90,TER,-100,0);kBox(0,-.4,0,9,7.600,8,THZ.w,1);for(const a of[-1,1])for(const b of[-1,1])kBox(a*4.400,0,b*3.900,.4,7.200,.4,THZ.h,0);kBox(0,3.500,4.050,9,.2,.16,THZ.h,0);kBox(0,7.100,0,9.600,.2,8.600,THZ.h,1);kRamp(-1.500,11.900,3,15.500,0,7.300,THZ.h,PI);for(const s of[-1,1])kP('box',M4(-1.500+s*1.600,4.500,11.900,.44,0,0,.12,.14,17),THZ.r);
  kCyl(1.500,7.300,-1,1.900,1.700,'#30364d',22,1.100);kP('cyl 22 1',M4(1.500,8.850,-1,0,0,0,1.850,.1,1.850),'#ffe9a8');kCyl(-2.800,0,-4.600,.6,9.800,'#8b5a4a',12)},tM,g);
 tBild('kueche',-87.600,TER+5.500,-95.850,0,4.400,1);tBild('no1',-87.200,TER+2.600,-95.850,0,3.400,1.600);tBild('bank',-94.300,TER+1.900,-104,PI/2,2.600,.66);tBild('bade',-103.500,TER+2.300,-86.600,0,3.200,.8);tBild('bade',-103.500,TER+2.300,-86.700,PI,3.200,.8);tBild('eimer',-101,TER+1.600,-88.650,0,3,.46);tBild('eimer',-101,TER+1.600,-88.700,PI,3,.46);yield .88;
 // Laternen entlang der Wege
 bau(()=>{for(const[a,b]of tLinie){const L=hypot(b[0]-a[0],b[1]-a[1]),w=atan2(b[0]-a[0],b[1]-a[1]);for(let d=6;d<L-3;d+=13){const s=(d/13|0)%2?1:-1,x=a[0]+(b[0]-a[0])*d/L+cos(w)*3.100*s,z=a[1]+(b[1]-a[1])*d/L-sin(w)*3.100*s;if(!tFreiO(x,z))continue;const h=tHoch(TX+x,z);kFrame(TX+x,h,z,w);kBox(0,-.4,0,.7,.7,.7,THZ.s,0);kBox(0,.3,0,.3,1,.3,THZ.s,1);kBox(0,1.300,0,.7,.12,.7,THZ.s,0);kP('box',M4(0,1.420,0,0,0,0,.44,.42,.44),hdr(2.200,1.250,.55));kP('cyl 4 .1',M4(0,1.840,0,0,PI/4,0,.7,.36,.7),THZ.s)}}},tM,g);yield .9;
 // Stempeltische
 const R=TSTA.map(st=>tNeben(st,9,4.600));TSTP.length=0;TSTP.push([3.600,2.200,209],...R.map(p=>[p[0],p[1],p[2]]),[-60,EBN,38.500],[-91.500,EBN,58],[-42.500,EBN,111.500],[-7.700,EBN+5.300,109]);
 bau(()=>{TSTP.forEach(([x,y,z],i)=>{kFrame(TX+x,y,z,0);kBox(0,0,0,.95,.8,.7,i===7?'#ffe9a8':THZ.h,1);kBox(0,.8,0,1.050,.07,.8,'#fff6ea',0);kP('cyl 14 1',M4(.2,.87,0,0,0,0,.14,.1,.14),PASF[i]);kP('cyl 10 .60',M4(.2,.97,0,0,0,0,.08,.22,.08),'#3a2a24')})},tM,g);TSTP.forEach(([x,y,z],i)=>{for(const e of[0,PI])tBild('stz',x,y+.45,z+(e?-.36:.36),e,.84,.3)});
}
const tFreiO=(x,z)=>{for(const[n,X,Z,b,t]of TORT)if(n!=='Badedorf'&&abs(x-X)<b/2+.6&&abs(z-Z)<t/2+.6)return false;for(let i=0;i<TGL.length;i+=2)if(hypot(TGL[i].x-x,TGL[i].z-z)<4)return false;return hypot(x+116,z+106)>18&&tHoch(TX+x,z)>3};
// ───────── Was das Spiel vom Weltteil sieht ─────────
function*tkBau(g){const y=function*(it,a,b){for(let r=it.next();!r.done;r=it.next())yield a+(b-a)*(r.value||0)};
 tMat();yield*y(tLand(g),0,.2);yield*y(tPflanzen(g),.2,.28);yield*y(tAtlas(),.28,.36);yield*y(tBauten(g),.36,.7);
 for(let i=0;i<TBAU.length;i++)yield*y(TBAU[i](g),.7+.28*i/TBAU.length,.7+.28*(i+1)/TBAU.length);
 const m=new T.Mesh(tAlt(),tAtMat());m.receiveShadow=true;g.add(m);yield 1;
}
const tErst=(L,...a)=>{for(const f of L){const r=f(...a);if(r)return r}return null};
const WELTTEIL={w:468,tEvTest,ufer:[TX,222,PI],H:tHoch,bau:tkBau,text:()=>jkText(),
 takt(dt){for(const f of TTAKT)f(dt)},ctx:()=>P.mode<2||TCTX.immer?.[P.mode]?tErst(TCTX,P.x-TX,P.z):null,
 klaps:()=>!!tErst(TKLAPS,P.x-TX,P.z),klapsM(){if(P.slapCd>0)return;P.slapCd=.3;P.slaps++;if(avatar)avatar.u.slap=.3;SFX.swing();TKLM[P.mode]?.()},
 modi(dt,wx,wz,mv,wy){const f=TMODI[P.mode];if(f)f(dt,wx,wz,mv,wy);else P.mode=0},kam:()=>TKAM[P.mode]?.()||7,
 ereignis([k,...a],by){TEV[k]?.(by,by===NET.me,...a)},netz:()=>['tokoro',...TNETZ.map(f=>f()||0)],ziele(dot){for(const f of TZIEL)f(dot)},
 treffer(l,x,y,z,R){const n=(o,hit)=>{const d=hypot(o.x-x,o.z-z);if(d<R&&abs(o.y-y)<3.500)l.push({o,x:o.x,y:o.y,z:o.z,d,hit})};for(const f of TTREF)f(n,x,y,z,R)},
 ankunft(){weltUfer();for(const f of TANK)f()},weg(){for(const f of TWEG_)f();tAt.k=tAt.x=tAt.m=null;tM=null}};
export default WELTTEIL;
