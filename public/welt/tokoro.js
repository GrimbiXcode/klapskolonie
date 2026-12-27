import{CAUS,FAB,FEF,I,LIMB,LOFT,M4,NET,P,PASF,PI,RBX,S,SFX,SHINY,T,TAU,TRACHT,aCollide,abs,act,addS,adiff,atan2,avatar,bau,cam,camYaw,ck,clamp,confetti,cos,cyl,exp,feEin,feJet,floor,fr,gain,gl,hdr,hiss,hitMe,hypot,inc,jkText,kBox,kCyl,kFrame,kGeo,kP,kRamp,kS,kSol,kette,lerp,leutG,mGrob,max,menge,merge,mesh,min,now,num,patch,peersL,pick,play,puff,r2,remotes,rng,round,sag_,setBebe,sfxAt,sign,sin,sph,sqrt,sst,toAir,toast,tone,vNah,verpasst,weltUfer}from'/spiel.js?v=d14a9ff49c';
// ───────── Anmeldestelle: Jede Datei der Insel meldet hier an, was sie kann. z_teil.js fragt der Reihe nach ab ─────────
const TBAU=[],TTAKT=[],TCTX=[],TKLAPS=[],TMODI={},TKLM={},TKAM={},TEV={},TNETZ=[],TZIEL=[],TTREF=[],TWEG_=[],TANK=[];
// TBAU: function*(g), gibt 0…1 ab. TTAKT: dt=>{}. TCTX: (x,z)=>{t oder l, f, h}|null (örtlich). TKLAPS: (x,z)=>true, wenn getroffen
// TMODI[75]: (dt,wx,wz,mv,wy)=>{}. TKLM[75]: ()=>{} Klaps in diesem Modus. TKAM[75]: ()=>Abstand. TEV.name: (by,my,…werte), senden mit tAct('name',…)
// TNETZ: ()=>Wert oder 0, Platz im Feld ist der Index. Lesen mit tNetz(r,i). TZIEL: dot=>{}. TTREF: (n,x,y,z,R)=>{} für Rundumklapse, n(o,hit). TWEG_: beim Abräumen. TANK: bei jeder Ankunft
const tAct=(...a)=>act('we',...a),tNetz=(r,i)=>{const p=peersL().find(p=>p.peer===r.id),a=p&&p.presence.wt;return Array.isArray(a)&&a[0]==='tokoro'?a[i+1]:undefined};
const tDa=(x,z,R=60)=>(cam.position.x-TX-x)**2+(cam.position.z-z)**2<R*R,tNah=(x,z,y=P.y)=>hypot(P.x-TX-x,P.z-z)+max(0,abs(P.y-y)-2)*3;
// Bogenflug (Modus 77): trägt den Pinguin in sek Sekunden zu einem festen oder bewegten Ziel. z: ()=>[x,y,z] örtlich, dann: was am Ziel passiert
function tBogen(z,sek,hoch,dann){P.tb={x:P.x-TX,y:P.y,z0:P.z,t:0,d:sek,h:hoch,z,f:dann};P.mode=77;P.vx=P.vy=P.vz=0}
TMODI[77]=dt=>{const b=P.tb;if(!b){P.mode=0;return}b.t+=dt;const k=min(1,b.t/b.d),[x,y,z]=b.z(),X=TX+lerp(b.x,x,k),Z=lerp(b.z0,z,k),dx=X-P.x,dz=Z-P.z;P.x=X;P.z=Z;P.y=lerp(b.y,y,k)+sin(k*PI)*b.h;if(hypot(dx,dz)>.01)P.yaw=atan2(dx,dz);P.pitch=1.300;P.roll+=dt*4;P.sp=12;if(Math.random()<.6)puff(P.x,P.y,P.z,1,1,1);if(k>=1){P.tb=null;P.mode=0;P.pitch=P.roll=0;P.vx=P.vy=P.vz=0;b.f()}};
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
// ═════════ Punkt-Express, Rohrpost für Verspätete, Nudelrinne, Flugzeug am Steg, Stosszeit und Blütensturm ═════════
Object.assign(SFX,{
 tzbim:()=>{for(const[i,f]of[784,988,1175,1568].entries())tone(f,f,.22,.2,'sine',i*.13,.005)},
 tzrohr:()=>{hiss(240,.5,.7,1.200,3200,0,.02);tone(70,420,.35,.4,'sine',0,.01);tone(1300,1900,.06,.14,'triangle',.3,.002)},
 tzschiene:()=>{hiss(420,.8,.2,.8,520,0,.25);for(const a of[.05,.17,.55,.67])tone(150,90,.05,.16,'triangle',a,.002)},
 tznudel:()=>{hiss(520,.35,.35,2,1500,0,.08);tone(210,320,.18,.16,'sine',.05,.02)},
 tzstab:()=>{tone(1450,1250,.04,.26,'triangle',0,.001);tone(1150,1000,.05,.2,'triangle',.06,.001)}});
// ───────── Fahrplan: Umlauf 90 s, drei Halte zu 8 s, 4 s Anfahren und Bremsen ─────────
const TZN=4,TZA=9.300,TZD=3.720,TZHS=[...TSTA].sort((a,b)=>a.s-b.s),TZV_=TGU/54;
const TZPL=[];{let t=0;TZHS.forEach((st,i)=>{const n=TZHS[(i+1)%3],D=(n.s-st.s+TGU)%TGU,T_=D/TZV_+4;TZPL.push({st,n,a:t,D,T:T_});t+=8+T_})}
/** Zug zur Zeit t: {s: Strecke der Mitte, v, st: Bahnhof (Halt oder nächster), halt: Rest des Halts, an: Sekunden bis zur Ankunft} */
const tzPlan=t=>{t=((t%90)+90)%90;let p=TZPL[0];for(const q of TZPL)if(t>=q.a)p=q;const e=t-p.a;if(e<8)return{s:p.st.s,v:0,st:p.st,halt:8-e,an:0};const u=e-8,T_=p.T,a=TZV_/4;let d,v;if(u<4){d=a*u*u/2;v=a*u}else if(u<T_-4){d=2*TZV_+(u-4)*TZV_;v=TZV_}else{const r=T_-u;d=p.D-a*r*r/2;v=a*r}return{s:p.st.s+d,v,st:p.n,halt:0,an:T_-u}};
// Verspätung: drei Sekunden, sanft hinein und wieder heraus
const tzSpaet=()=>{const e=tEreig(0);return e?3*(sst(0,8,e.t)-sst(e.d-9,e.d,e.t)):0},tzUhr=()=>ck()-tzSpaet();
let tzZ=tzPlan(0),tzW=[],tzBody=null,tzNase=null,tzTuer=null,tzM=null,tzKlar=null,tzRing=null,tzO=0,tzAn=0,tzHalt=null,tzRad=0;
const tzWagen=()=>{for(let c=0;c<TZN;c++){const[x,y,z,w,n]=tGleis(tzZ.s+(1.500-c)*TZA);tzW[c]={x,y,z,w,n,c:cos(w),s:sin(w)}}};
// Ort im Wagen → örtlich auf der Insel. u: quer, v: längs
const tzOrt=(c,u,v,h)=>{const q=tzW[c];return[q.x+u*q.c+v*q.s,q.y+h+tan_(q.n)*v,q.z-u*q.s+v*q.c]},tan_=a=>sin(a)/cos(a),tzLok=(c,X,Z)=>{const q=tzW[c],a=X-q.x,b=Z-q.z;return[a*q.c-b*q.s,a*q.s+b*q.c]};
const tzFG=[];{const r=rng(90);for(let c=0;c<TZN;c++)for(const s of[-1,1])for(const v of[-3.300,-2.350,2.350,3.300])if(r()<.62)tzFG.push({i:tzFG.length,c,s,v,t:tzFG.length%5,ph:r()*9,fl:-99})}
const TZSP=['Pst! Ruhewagen.','Ich fahre seit vier Tagen im Kreis. Pünktlich.','Bitte nicht klapsen, während sich der Zug bewegt.','Das war mein Schlafohr!','Nächster Halt: derselbe wie vorhin.'];
const tzLeut=()=>[1,4,7,10,12].map(q=>({...leutG(q),f:mGrob(TRACHT[q%10][0],TRACHT[q%10][1])}));
function*tzBauZug(g){
 const W='#f7f8fb',R='#d8322f',N='#26304a',G='#9aa2b8';
 const body=kGeo(()=>{kBox(0,.2,0,2.100,.7,8,N,0);kBox(0,.88,0,2.800,.12,8.700,G,0);for(const s of[-1,1]){for(const e of[-1,1]){kBox(s*1.360,1,e*2.750,.1,.95,3.200,W,0);kBox(s*1.375,1.550,e*2.750,.1,.18,3.200,R,0);for(const z of[1.240,2.800,4.240])kBox(s*1.360,1.950,e*z,.1,1,.16,W,0);kBox(s*1,1,e*2.850,.62,.46,2.700,'#2f5fa8',0);kBox(s*1.270,1.460,e*2.850,.12,.5,2.700,'#2f5fa8',0)}kBox(s*1.360,2.900,0,.12,.62,8.700,W,0);kBox(s*.6,3.420,0,.1,.05,8,hdr(2.400,2.200,1.900),0);for(const z of[-2.300,0,2.300])kP('tor 10 .16',M4(s*.62,2.720,z,PI/2,0,0,.1),'#ffc22e')}
  kBox(0,3.480,0,2.700,.16,8.700,W,0);kBox(0,3.620,0,2.200,.1,8.500,'#e6e9f1',0);kBox(0,3.700,0,1,.06,2.200,G,0);for(const e of[-1,1])for(const s of[-1,1]){kBox(s*1.030,1,e*4.330,.62,2.500,.1,W,0);kP('cyl 12 1',M4(s*.9,.3,e*2.900,0,0,PI/2,.32,.14,.32),'#14182b')}kBox(0,.95,0,1.700,.1,9.300,N,0)});
 yield .1;
 const nase=merge([[LOFT([[-.1,2.800,2.640,0],[.7,2.700,2.560,-.04],[1.700,2.100,2,-.2],[2.500,1.100,1.100,-.45],[2.800,.2,.2,-.55]],22),p=>p.y>.35&&p.y<1.050&&p.z>.5?'#141b30':p.y<-.8?R:W,M4(0,2.280,0)],[sph(14,8),R,M4(0,1.900,2.560,0,0,0,.34,.34,.18)],...[-1,1].map(s=>[sph(10,6),hdr(3,2.700,2.100),M4(s*.62,1.650,2.120,0,0,0,.17,.13,.12)])]);
 const mk=(q,m,n)=>{const o=new T.InstancedMesh(q,m,n);o.frustumCulled=false;o.castShadow=o.receiveShadow=true;g.add(o);return o};
 tzBody=mk(body,SHINY,TZN);tzNase=mk(nase,SHINY,2);tzTuer=mk(merge([[RBX(.07,1.850,1.180),W,M4(0,1.930,0)],[RBX(.09,.7,.8),'#22304f',M4(0,2.300,0)],[RBX(.09,.16,1.180),R,M4(0,1.550,0)]]),SHINY,TZN*4);
 tzM=menge(g,tzLeut(),14);yield .25;
 // Uhr mit Hundertsteln: eine Fläche pro Bahnhof und Seite, die Textur zeigt immer den nächsten Bahnhof
 const k=document.createElement('canvas');k.width=384;k.height=96;const tx=new T.CanvasTexture(k);tx.colorSpace=T.SRGBColorSpace;const m=new T.MeshStandardMaterial({map:tx,emissive:'#fff',emissiveMap:tx,emissiveIntensity:.7,roughness:.6});tzKlar={k,x:k.getContext('2d'),tx,t:0,l:''};
 const pg=new T.PlaneGeometry(2.800,.7);for(const st of TSTA){const p=tNeben(st,5.500,3.700);for(const e of[0,PI]){const o=new T.Mesh(pg,m);o.position.set(TX+p[0]+sin(p[3]+e)*.09,p[1]+2.900,p[2]+cos(p[3]+e)*.09);o.rotation.y=p[3]+e;g.add(o)}}
 bau(()=>{for(const st of TSTA){const p=tNeben(st,5.500,3.700);kFrame(TX+p[0],p[1],p[2],p[3]);kBox(0,2.480,0,3,.84,.16,'#14182b',0);for(const s of[-1,1])kBox(s*1.200,3.250,0,.06,.4,.06,'#14182b',0)}},tM,g);
 // Zielring der Rohrpost
 tzRing=new T.Mesh(new T.TorusGeometry(1,.09,8,30),new T.MeshBasicMaterial({color:'#fff',depthTest:false,transparent:true,fog:false}));tzRing.renderOrder=9;tzRing.visible=false;g.add(tzRing);yield .3;
}
const tzKr=(()=>{let b=0,m=1e9,y=0,w=0;for(const p of TNP)for(const q of TGL){const d=hypot(p.x-q.x,p.z-q.z);if(d<m){m=d;b=q.s;y=p.y;w=p}}return{s:b,y,x:w.x,z:w.z}})();
const tzRein=(c,u,v,d)=>{P.zt={c,u,v,d,h:0,vh:0,l:0,t:0,w:tzW[c].w,k:0};P.mode=75;P.vx=P.vy=P.vz=P.sp=0;P.pitch=P.roll=0;P.okx=undefined};
function tzAb(vx,vy,vz,p){const q=tzW[P.zt?.c||0],v=tzZ.v;P.zt=null;P.mode=0;toAir(p||0);P.vx=q.s*v+vx;P.vz=q.c*v+vz;P.vy=vy;P.tzS=now+.8}
TMODI[75]=(dt,wx,wz,mv)=>{const z=P.zt;if(!z){P.mode=0;return}const q=tzW[z.c],v=(z.d?3.600:3)*mv*(z.l?.35:1);z.t+=dt;
 if(mv){z.u+=(wx*q.c-wz*q.s)*v*dt;z.v+=(wx*q.s+wz*q.c)*v*dt;P.yaw+=adiff(atan2(wx,wz),P.yaw)*min(1,dt*10)}P.yaw+=adiff(q.w,z.w);z.w=q.w;P.sp=v;
 // Von Wagen zu Wagen
 if(z.v>TZA/2&&z.c>0){z.c--;z.v-=TZA;z.w=tzW[z.c].w}else if(z.v<-TZA/2&&z.c<TZN-1){z.c++;z.v+=TZA;z.w=tzW[z.c].w}
 const vorn=z.c===0?z.d?4.600:3.900:9,hint=z.c===TZN-1?z.d?-4.600:-3.900:-9;
 if(z.d){
  if(z.h>0||z.vh>0){z.vh-=17*dt;z.h+=z.vh*dt;if(z.h<=0){z.h=0;z.vh=0;SFX.tapp()}}else if(I.jp){z.vh=6;z.l=0;SFX.jump()}else if(I.dp){z.l=z.l?0:1;SFX.swing()}
  if(abs(z.u)>1.450||z.v>vorn||z.v<hint){const s=sign(z.u)||1;tzAb(q.c*s*3*(abs(z.u)>1.450),3,-q.s*s*3*(abs(z.u)>1.450));toast('Unterwegs ausgestiegen. Das ist nicht vorgesehen.');return}
  if(tzZ.v>3&&z.t>3&&!z.z){z.z=1;inc('jkdach');gain(15);if((S.s.jkdach|0)<2)toast('Auf dem Dach fährt man gratis. Bauch-Taste: hinlegen')}
  const ds=((tzZ.s+(1.500-z.c)*TZA+z.v-tzKr.s+TGU*1.500)%TGU)-TGU/2;if(ds>-46&&ds<-38&&tzZ.v>3&&!(z.wn>now)){z.wn=now+20;SFX.piepst();toast('Nudel voraus! Hinlegen!',1)}
  if(abs(ds)<.9&&!z.l&&z.h<1.600&&tzZ.v>3){SFX.slap();SFX.tznudel();puff(P.x,P.y+1,P.z,24,3,3);inc('jkhaeng');tzAb(-q.s*(tzZ.v+6),6,-q.c*(tzZ.v+6),1);toast('Die Nudel hat Vorfahrt.',1);return}
 }else{z.v=clamp(z.v,hint,vorn);const e=tzZ.st.e,auf=tzZ.halt>.6&&tzZ.halt<7.400;
  if(auf&&abs(z.v)<1.150&&z.u*e>.98){const p=tzOrt(z.c,e*2.300,z.v,1);P.x=TX+p[0];P.z=p[2];P.y=p[1];P.zt=null;P.mode=0;P.tzS=now+1.200;return}
  z.u=clamp(z.u,-1,1);if(abs(z.v)>1.450)z.u=clamp(z.u,-.5,.5);
  if(z.h>0||z.vh>0){z.vh-=17*dt;z.h=max(0,z.h+z.vh*dt);if(!z.h)z.vh=0;if(z.h>1.200){z.h=1.200;z.vh=-1;SFX.klick()}}else if(I.jp){z.vh=5;SFX.jump()}}
 const p=tzOrt(z.c,z.u,z.v,(z.d?TZD:1)+z.h);P.x=TX+p[0];P.y=p[1];P.z=p[2];P.pitch=lerp(P.pitch,z.d&&z.l?1.350:0,1-exp(-dt*12));P.roll=0};
TKAM[75]=()=>P.zt?.d?9:4.600;
TKLM[75]=()=>{const z=P.zt;if(!z)return;let b=null,m=2.700;
 for(const r of remotes.values()){const a=r.mode===75&&tNetz(r,TZI);if(Array.isArray(a)&&hypot(r.x-P.x,r.z-P.z)<2.200&&abs(r.y-P.y)<1.500){tAct('tzst',r.id,r2(sin(P.yaw)),r2(cos(P.yaw)));SFX.slap();gain(5);return}}
 if(z.d){puff(P.x,P.y+.2,P.z,8,2,2);return}for(const o of tzFG)if(o.c===z.c&&now-o.fl>2.500){const d=hypot(o.s-z.u,o.v-z.v);if(d<m){m=d;b=o}}if(b){tAct('tzfg',b.i);gain(4);inc('jkfahrg');kette('Fahrgast')}};
TEV.tzfg=(by,my,i)=>{const o=tzFG[num(i,0,tzFG.length-1)|0];if(now-o.fl<2)return;o.fl=now;const p=tzOrt(o.c,o.s*.95,o.v,1.500);sfxAt('slap',TX+p[0],p[2],40);sfxAt('squawk',TX+p[0],p[2],40);if(P.mode===75&&!P.zt?.d&&P.zt?.c===o.c)sag_({get x(){return TX+tzOrt(o.c,o.s*.95,o.v,1)[0]},get y(){return tzOrt(o.c,0,o.v,.6)[1]},get z(){return tzOrt(o.c,o.s*.95,o.v,1)[2]}},pick(TZSP),2.100)};
TEV.tzst=(by,my,id,a,b)=>{if(id!==NET.me||P.mode!==75||!P.zt)return;SFX.squawk();a=num(a,-1,1);b=num(b,-1,1);if(P.zt.d)tzAb(a*8,5,b*8,1);else P.zt.vh=5};
const TZI=TNETZ.length;TNETZ.push(()=>P.mode===75&&P.zt?[P.zt.c,r2(P.zt.u),r2(P.zt.v),P.zt.d?1:0,r2(P.zt.h)]:0);
TCTX.immer={...TCTX.immer,75:1,76:1};
TCTX.push((x,z)=>{if(P.mode!==75||!P.zt)return null;const q=P.zt;if(q.d)return{t:'tzin',l:'Hineinklettern',f:()=>{q.d=0;q.h=q.vh=q.l=0;q.u=clamp(q.u,-.5,.5);q.v=clamp(q.v,-3.500,3.500);P.pitch=0;SFX.gate()}};
 if(tzZ.halt>.6)return{t:'tzaus',l:'Aussteigen',f:()=>{const e=tzZ.st.e,p=tzOrt(q.c,e*2.500,0,1.050);P.zt=null;P.mode=0;P.x=TX+p[0];P.y=p[1];P.z=p[2];P.tzS=now+1.200;SFX.gate()}};
 return{t:'tzdach',l:'Aufs Dach klettern',f:()=>{q.d=1;q.h=0;q.vh=0;q.t=0;SFX.jump()}}});
// ───────── Rohrpost ─────────
const tzZielt=()=>{const p=tzOrt(TZN-1,0,0,TZD),a=atan2(p[0]+TX-P.x,p[2]-P.z);return{p,d:hypot(p[0]+TX-P.x,p[2]-P.z),a:adiff(a,P.yaw)}};
TCTX.push((x,z)=>{if(P.mode===76)return{t:'tzschuss',l:'Abschiessen',f:tzSchuss};if(P.mode>1)return null;for(const[i,r]of TROH.entries())if(tNah(r[0]+sin(r[3])*.6,r[2]+cos(r[3])*.6,r[1])<2.700)return{t:'tzrohr',l:'Ins Rohr steigen',f:()=>{P.mode=76;P.tz6=i;P.tzT=now;P.vx=P.vy=P.vz=P.sp=0;SFX.gate();toast('Auf den Ring am Zug zielen, dann klapsen',1)}};return null});
TMODI[76]=dt=>{const r=TROH[P.tz6|0];P.x=TX+r[0]+sin(r[3])*.9;P.z=r[2]+cos(r[3])*.9;P.y=r[1]+1.250;P.pitch=.35;P.roll=0;if(abs(I.x)>.15){P.yaw-=I.x*1.700*dt;P.sp=1.400}else{P.yaw+=adiff(camYaw,P.yaw)*min(1,dt*12);P.sp=0}if(I.jp&&now-P.tzT>.4){P.mode=0;toAir(0);P.vx=sin(r[3])*5;P.vz=cos(r[3])*5;P.vy=4}};
TKAM[76]=()=>6.500;
function tzSchuss(){if(now-(P.tzT||0)<.35)return;const z=tzZielt();SFX.tzrohr();setBebe(.3);puff(P.x,P.y+.5,P.z,40,4,5);inc('jkrohrs');
 if(abs(z.a)<.2){tBogen(()=>tzOrt(TZN-1,0,0,TZD),clamp(z.d/36,.9,4),6+z.d*.13,()=>{tzRein(TZN-1,0,0,1);SFX.dumpf();puff(P.x,P.y+.3,P.z,20,3,3);inc('jkrohr');gain(30);toast('Eingeholt! Der Zug tut, als hätte er nichts gemerkt.',1)})}
 else{P.mode=0;toAir(1);P.launch=true;P.vx=sin(P.yaw)*24;P.vz=cos(P.yaw)*24;P.vy=17;inc('jkdaneb');toast(pick(['Daneben. Das Rohr entschuldigt sich.','Zugestellt. Aber wohin?','Kein Zug, dafür Aussicht.']))}}
TKLM[76]=tzSchuss;
// ───────── Zug im Takt ─────────
TTAKT.push(dt=>{const alt=tzZ;tzZ=tzPlan(tzUhr());tzWagen();if(!tzBody)return;tzRad+=dt;
 // Türen
 const auf=tzZ.halt?min(1,min(8-tzZ.halt,tzZ.halt)/.7):0;tzO=lerp(tzO,auf,1-exp(-dt*12));if(alt.v&&!tzZ.v||alt.halt&&!tzZ.halt){const p=tzW[1];sfxAt('tzbim',TX+p.x,p.z,70)}
 for(let c=0;c<TZN;c++){const q=tzW[c],m=M4(TX+q.x,q.y+(tzZ.v?sin(now*19+c)*.012:0),q.z,0,q.w).multiply(M4(0,0,0,-q.n));tzBody.setMatrixAt(c,m);if(!c)tzNase.setMatrixAt(0,m.clone().multiply(M4(0,0,4.300)));if(c===TZN-1)tzNase.setMatrixAt(1,m.clone().multiply(M4(0,0,-4.300,0,PI)));
  let j=c*4;for(const s of[-1,1])for(const e of[-1,1]){const o=s===tzZ.st.e?tzO:0;tzTuer.setMatrixAt(j++,m.clone().multiply(M4(s*(1.360+.09*o),0,e*(.6+1.150*o))))}}
 for(const o of[tzBody,tzNase,tzTuer])o.instanceMatrix.needsUpdate=true;
 // Fahrgäste
 tzM.neu();for(const o of tzFG){const a=now-o.fl,k=a<1.300?sin(a/1.300*PI):0,p=tzOrt(o.c,o.s*(1-.5*k),o.v,1.030+k*.75);tzM.put(o.t,{x:TX+p[0],y:p[1],z:p[2],yaw:tzW[o.c].w-o.s*PI/2,ph:o.ph,sp:0},{sit:1,up:a<1.500,buch:o.i%3===0,m:a<1.300?M4(0,0,0,a/1.300*TAU):undefined,uh:0})}tzM.fertig();
 // Mitspieler im Wagen genau dort zeigen, wo ihr Wagen gerade ist
 for(const r of remotes.values())if(r.mode===75&&r.o){const a=tNetz(r,TZI);if(Array.isArray(a)){const p=tzOrt(num(a[0],0,TZN-1)|0,num(a[1],-2,2),num(a[2],-6,6),(a[3]?TZD:1)+num(a[4],0,3));r.x=TX+p[0];r.y=p[1];r.z=p[2];r.o.position.set(r.x,r.y,r.z)}}
 // Zug gegen Fussgänger
 const X=P.x-TX;if(play&&!(P.tzS>now)&&(P.mode<3||P.mode===4))for(let c=0;c<TZN;c++){const q=tzW[c];if(abs(X-q.x)+abs(P.z-q.z)>14)continue;const[u,v]=tzLok(c,X,P.z),h=P.y-q.y-tan_(q.n)*v,e=tzZ.st.e;if(abs(v)>TZA/2+(tzZ.v?1.500:0)||abs(u)>1.800||h>4.300||h<-1.200)continue;
   if(h>3.100){if(P.vy<=0&&abs(u)<1.450&&h<TZD+.35){tzRein(c,u,clamp(v,-4.500,4.500),1);SFX.dumpf();break}continue}
   if(tzZ.halt>.6&&abs(v)<1.300&&u*e>0){if(u*e<1.500){tzRein(c,e*.6,v,0);SFX.gate();toast(pick(['Bitte sitzen bleiben. Es gibt keine freien Plätze.','Nächster Halt: '+tzHSN(tzZ.st)+'.']));break}continue}
   if(tzZ.v>1.500){const s=sign(u)||1;hitMe(q.c*s,-q.s*s,13,'Der Punkt-Express');if(P.mode===2||P.mode===4){P.vx+=q.s*tzZ.v*.6;P.vz+=q.c*tzZ.v*.6;P.tzS=now+.7;inc('jkgleis')}else{P.x+=q.c*s*.5;P.z-=q.s*s*.5}}else{const p=tzOrt(c,(sign(u)||1)*1.850,v,0);P.x=TX+p[0];P.z=p[2]}break}
 // Verpasst: Der Zug fährt genau vor der Nase weg
 if(alt.halt&&!tzZ.halt&&play&&P.mode===0){const p=tNeben(alt.st,0,4);if(hypot(X-p[0],P.z-p[2])<17&&abs(P.y-p[1])<2.500)verpasst('Der Punkt-Express ist weg. Das Rohr fährt hinterher.')}
 if(tzZ.v>5&&now>tzAn){tzAn=now+1.050;const q=tzW[1];sfxAt('tzschiene',TX+q.x,q.z,80)}
 // Uhr
 if(now-tzKlar.t>.045){tzKlar.t=now;let b=TSTA[0],m=1e9;for(const st of TSTA){const p=tNeben(st,0,4),d=hypot(p[0]+TX-cam.position.x,p[2]-cam.position.z);if(d<m){m=d;b=st}}if(m<55){const e=tzUhr();let r;const h=tzZ.halt&&tzZ.st===b;if(h)r=tzZ.halt;else{const p=TZPL.find(p=>p.st===b);r=((p.a-e%90)%90+90)%90}const sp=tzSpaet(),{x,tx}=tzKlar;x.fillStyle='#14182b';x.fillRect(0,0,384,96);x.fillStyle=h?'#7dff9a':'#ffc22e';x.textAlign='center';x.font='27px '+TSCH;x.fillText((h?'Abfahrt in':'Ankunft in')+(sp>.05?'  (+'+sp.toFixed(2)+')':''),192,32,370);x.font='54px '+TSCH;x.fillText(r.toFixed(2).padStart(5,'0'),192,82,370);tx.needsUpdate=true}}
 // Ring der Rohrpost
 tzRing.visible=P.mode===76;if(P.mode===76){const z=tzZielt(),g=abs(z.a)<.2;tzRing.position.set(TX+z.p[0],z.p[1]+1,z.p[2]);tzRing.quaternion.copy(cam.quaternion);tzRing.scale.setScalar(max(1.800,z.d*.045)*(1+.08*sin(now*8)));tzRing.material.color.set(g?'#6dff8a':'#ffb052')}
});
const tzHSN=st=>TZHS[(TZHS.indexOf(st)+1)%3].n;
TTREF.push((n,x,y,z,R)=>{for(const o of tzFG)if(P.mode===75&&now-o.fl>2.500){const p=tzOrt(o.c,o.s*.95,o.v,1);n({x:TX+p[0],y:p[1],z:p[2]},()=>tAct('tzfg',o.i))}});

// ───────── Nudelrinne ─────────
const TZGA=[[26,1],[52,-1],[79,1],[106,-1],[131,1]].map(([s,e],i)=>({i,s,e,fl:-99,ph:i*.71,v:i%5})),TZGP=3.400;
let tzNu=null,tzSt=null,tzGM=null;
// Stäbchen: 0…1 gesenkt. 1,3 s Vorwarnung (zittern), dann 0,9 s unten
const tzStab=o=>{if(o.fl>now||now-o.fl<6)return{k:0,w:0};const t=(ck()+o.ph)%TZGP;return{k:t<.9?1:t<1.150?1-(t-.9)/.25:t>TZGP-.2?(t-TZGP+.2)/.2:0,w:t>TZGP-1.300}};
const tzNP=(s,u,h=0)=>{const[x,y,z,w]=tNudel(s);return[x-cos(w)*u,y+h+u*u*.16,z+sin(w)*u,w]};
function*tzBauNudel(g){
 // Bambusrinne: gebogener Querschnitt entlang der Kurve, darin die Nudel als breites Band
 const N=round(TNL),band=(us,hs,cf,nm)=>{const P_=[],C=[],U_=[],I_=[],c=new T.Color(),m=us.length;for(let i=-4;i<=N;i++){let q;if(i<0){const k=-i/4;q=[lerp(TNU[0][0],-88.400,k),TNU[0][2]+k*1.200-k*k*.2,lerp(TNU[0][1],-100,k),tNudel(0)[3]-k*.4]}else{const a=tNudel(i/N*TNL);q=a}for(let j=0;j<m;j++){P_.push(TX+q[0]-cos(q[3])*us[j],q[1]+hs[j],q[2]+sin(q[3])*us[j]);c.set(cf(i,j));C.push(c.r,c.g,c.b);U_.push(j/(m-1),i*.25);if(i<N&&j<m-1){const a=(i+4)*m+j;I_.push(a,a+m,a+1,a+1,a+m,a+m+1)}}}const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(P_,3));b.setAttribute('color',new T.Float32BufferAttribute(C,3));b.setAttribute('uv',new T.Float32BufferAttribute(U_,2));b.setIndex(I_);b.computeVertexNormals();return b};
 const us=[-1.400,-1.250,-.9,-.45,0,.45,.9,1.250,1.400];const rm=FAB.clone();rm.onBeforeCompile=FAB.onBeforeCompile;rm.customProgramCacheKey=FAB.customProgramCacheKey;rm.side=T.DoubleSide;
 const r=new T.Mesh(band(us,us.map(u=>-.32+u*u*.36),(i,j)=>i%6===0?'#dfe8a0':j%2?'#7fae4a':'#93bf5c'),rm);r.castShadow=r.receiveShadow=true;g.add(r);yield .35;
 const k=document.createElement('canvas');k.width=128;k.height=128;const x=k.getContext('2d');x.fillStyle='#ffe6a0';x.fillRect(0,0,128,128);const q=rng(4);for(let i=0;i<9;i++){x.strokeStyle=i%2?'rgba(214,160,72,.55)':'rgba(255,250,222,.8)';x.lineWidth=3+q()*5;x.beginPath();const a=8+i*14;x.moveTo(a,0);x.bezierCurveTo(a+9,42,a-9,84,a,128);x.stroke()}for(let i=0;i<7;i++){x.fillStyle=i%2?'#6aa84a':'rgba(255,255,255,.8)';x.beginPath();x.ellipse(q()*110+9,q()*110+9,5,3,q()*3,0,TAU);x.fill()}
 const tx=new T.CanvasTexture(k);tx.colorSpace=T.SRGBColorSpace;tx.wrapT=T.RepeatWrapping;tx.anisotropy=4;const nu=[-1,-.7,-.35,0,.35,.7,1];tzNu=new T.Mesh(band(nu,nu.map(u=>.02-u*u*.12),()=>'#fff'),new T.MeshStandardMaterial({map:tx,roughness:.28,side:T.DoubleSide}));tzNu.receiveShadow=true;g.add(tzNu);yield .45;
 // Stützen, Plattformen der Gäste, hängende Nudel über der Bahn
 bau(()=>{for(let s=4;s<TNL;s+=12.500){const[X,Y,Z,w]=tNudel(s),h=tHoch(TX+X,Z);let f=true;for(const p of TGL)if(hypot(p.x-X,p.z-Z)<4)f=false;if(!f||Y-h<1.500)continue;kFrame(TX+X,0,Z,w);for(const e of[-1,1]){kP('cyl 8 .85',M4(e*1.350,h-.5,0,0,0,e*.0,.17,Y-h+.7,.17),'#8fb457');for(let k_=h+1;k_<Y-.4;k_+=1.600)kP('cyl 8 1',M4(e*1.350,k_,0,0,0,0,.2,.08,.2),'#dfe8a0');if(!kS)addS({t:1,x:fr.x+e*1.350*fr.c,z:fr.z-e*1.350*fr.s,r:.22,y0:h-1,y1:Y-.2,th:1})}kBox(0,Y-.62,0,3,.16,.2,'#7fae4a',0)}
  for(const o of TZGA){const[X,Y,Z,w]=tNudel(o.s),h=tHoch(TX+X-cos(w)*o.e*2.500,Z+sin(w)*o.e*2.500);kFrame(TX+X-cos(w)*o.e*2.500,0,Z+sin(w)*o.e*2.500,w);kBox(0,Y-.65,0,1.900,.18,1.900,THZ.h,1);for(const a of[-1,1])for(const b of[-1,1])kP('cyl 7 1',M4(a*.8,h-.5,b*.8,0,0,0,.09,Y-h,.09),'#8fb457');kBox(0,Y+.35,-.92,1.900,.08,.08,THZ.r,0);for(const a of[-1,1])kBox(a*.92,Y-.5,-.92,.08,.9,.08,THZ.r,0)}},tM,g);
 {const q=tGleis(tzKr.s),b=q[1]+TZD+.45,L=tzKr.y-.3-b,o=mesh(merge([-.55,-.18,.2,.6].map((u,i)=>[LIMB([[0,L,0],[.06*(i%2?1:-1),L*.6,.05],[-.05,L*.25,-.04],[0,i%2*.25,0]],[.13,.12,.13,.1],7),'#ffe6a0',M4(u,0,0)])),SHINY);o.position.set(TX+tzKr.x,b,tzKr.z);o.rotation.y=q[3];g.add(o);tzHalt=o}
 // Suppe in der Schüssel auf der Nudelküche
 {const w=TSTP[7],o=mesh(merge([[cyl(2.750,2.750,.12,30),'#d98a3a',M4(0,.06,0)],...[0,1,2,3,4].map(i=>[new T.TorusGeometry(.75+i*.16,.07,6,22),'#ffe6a0',M4(-1.100+i*.28,.12,.8-i*.33,PI/2,0,0)]),...[[-1.500,-1.200],[1.700,.9],[.3,1.900],[-1.900,.6]].map(([x,z],i)=>[cyl(.24,.24,.06,12),i%2?'#ff9fc0':'#6aa84a',M4(x,.15,z)])]),SHINY);o.position.set(TX+w[0],w[1],w[2]);g.add(o)}yield .8;
 // Gäste und ihre Stäbchen
 tzGM=menge(g,tzLeut(),2);const st=merge([-.16,.16].map(a=>[LIMB([[a,0,-.4],[a*.8,0,1.300],[a*.35,0,2.900]],[.075,.06,.035],7),p=>p.z<.5?'#c8322f':'#5a3226']));tzSt=new T.InstancedMesh(st,SHINY,TZGA.length);tzSt.frustumCulled=false;tzSt.castShadow=true;g.add(tzSt);
}
const tzAuf=(s,u)=>{P.tn={s,u,v:max(5,min(12,P.sp)),h:0,vh:0,t:0};P.mode=78;P.vx=P.vy=P.vz=0;P.roll=0;P.okx=undefined;SFX.tznudel();if((S.s.tznud|0)<2)toast('Links und rechts lehnen, springen, klapsen zum Beissen');inc('tznud')};
TCTX.push((x,z)=>P.mode<2&&tNah(-86.500,-96.300,33.500)<4.200?{t:'tznu',l:'Auf die Nudel',f:()=>tBogen(()=>tzNP(1,0,.2),.6,1.500,()=>tzAuf(1,0))}:null);
TMODI[78]=dt=>{const n=P.tn;if(!n){P.mode=0;return}n.t+=dt;const q=tNudel(n.s),zv=9+q[4]*6+(I.dive?3.500:0)+min(0,I.y)*3;n.v=lerp(n.v,zv,1-exp(-dt*1.500));n.s+=n.v*dt;n.u+=(I.x*2.100+q[5]*n.v*n.v*.55-n.u*.5)*dt;
 if(n.h>0||n.vh>0){n.vh-=15*dt;n.h+=n.vh*dt;if(n.h<=0){n.h=n.vh=0;SFX.tznudel();puff(P.x,P.y+.1,P.z,8,2,2)}}else if(I.jp){n.vh=5.600;SFX.jump()}
 const p=tzNP(n.s,n.u,.12+n.h);P.x=TX+p[0];P.y=p[1];P.z=p[2];P.yaw=p[3];P.pitch=1.250+q[4]*.6;P.roll=-n.u*.35;P.sp=n.v;if(Math.random()<dt*14)puff(P.x,P.y,P.z,1,1.200,1.500);
 if(now>(n.k||0)){n.k=now+.7;SFX.tznudel()}
 if(abs(n.u)>1.280){const e=sign(n.u);P.tn=null;P.mode=0;toAir(1);P.vx=sin(p[3])*n.v*.7-cos(p[3])*e*4;P.vz=cos(p[3])*n.v*.7+sin(p[3])*e*4;P.vy=3;P.tzN=now+1.500;toast('Von der Nudel gerutscht. Passiert den Besten.');return}
 for(const o of TZGA){const d=o.s-n.s;if(d>0&&d<15&&n.wn!==o.i){n.wn=o.i;sag_(tzGO(o),pick(['Da kommt etwas Grosses!','Meins!','Ist das der Pinguin im Menu?']),2.300);SFX.tzstab()}if(abs(d)<.75&&tzStab(o).k>.6&&n.h<.8&&n.u*o.e>-.35){P.tn=null;SFX.tzstab();SFX.squawk();sag_(tzGO(o),pick(['Hab dich!','Zu zäh. Ab in die Suppe!','Der war noch nicht durch.']),2.300);const w=TSTP[7];tBogen(()=>[w[0]+1.500,w[1]+.1,w[2]+.6],2.800,20,()=>{SFX.splash();puff(P.x,P.y+.4,P.z,50,4,5);S.en=min(100,S.en+40);inc('jksuppe');gain(15);toast('In der Suppe. Das war der kürzere Weg.',1)});return}}
 if(n.s>=TNL-.6){P.tn=null;P.mode=0;toAir(0);P.vx=sin(p[3])*n.v*.8;P.vz=cos(p[3])*n.v*.8;P.vy=3.500;P.tzN=now+2;inc('jknudel');gain(30);toast(n.b>2?'Unten. Die Nudel ist jetzt etwas kürzer.':'Unten! '+n.t.toFixed(1)+' Sekunden auf der Nudel',1);if(P.toA&&S.jk===4){inc('jkliefer');SFX.fanfare();confetti(P.x,P.y+2,P.z,40)}}};
TKAM[78]=()=>8.500;
TKLM[78]=()=>{const n=P.tn;if(!n)return;for(const o of TZGA)if(abs(o.s-n.s)<3.400&&now-o.fl>6){tAct('tzga',o.i);gain(6);return}n.b=(n.b||0)+1;S.en=min(100,S.en+6);SFX.eat();puff(P.x,P.y+.3,P.z,6,1.500,2);inc('jkbiss');if(n.b===3)toast('Sie schmeckt nach Rinne.')};
const tzGO=o=>{const[X,Y,Z,w]=tNudel(o.s);return{x:TX+X-cos(w)*o.e*2.500,y:Y-.47,z:Z+sin(w)*o.e*2.500}};
TEV.tzga=(by,my,i)=>{const o=TZGA[num(i,0,4)|0];if(now-o.fl<5)return;o.fl=now;const p=tzGO(o);sfxAt('slap',p.x,p.z,50);sfxAt('squawk',p.x,p.z,50);puff(p.x,p.y+1.200,p.z,14,3,3);sag_(p,pick(['Meine Stäbchen!','Das Essen wehrt sich!','Ich bestelle nie wieder etwas Bewegliches.']),2.300)};
TTREF.push(n=>{for(const o of TZGA)if(now-o.fl>5)n(tzGO(o),()=>tAct('tzga',o.i))});
TKLAPS.push(()=>{for(const o of TZGA)if(now-o.fl>5&&vNah(tzGO(o),2.400)){tAct('tzga',o.i);gain(4);kette('Gast');return true}return false});
TTAKT.push(dt=>{if(!tzNu)return;tzNu.material.map.offset.y=(tzNu.material.map.offset.y-dt*2.200*.25)%1;tzHalt.rotation.x=.07*sin(now*1.300);
 tzGM.neu();for(const o of TZGA){const p=tzGO(o),w=tNudel(o.s)[3],{k,w:warn}=tzStab(o),a=now-o.fl,yaw=w+o.e*PI/2;tzGM.put(o.v,{...p,yaw,ph:o.ph,sp:0},{schieb:a>1.500,up:a<1.500,gy:a<1.200?sin(a/1.200*PI)*1.600:0,m:a<1.200?M4(0,0,0,a/1.200*TAU):undefined});
  const z=warn?sin(now*46)*.05:0;tzSt.setMatrixAt(o.i,M4(p.x,p.y+(a<6?.1:1.300),p.z,0,yaw).multiply(M4(0,0,.35,a<6?0:lerp(-.75,.14,k)+z)))}tzGM.fertig();tzSt.instanceMatrix.needsUpdate=true;
 // Draufspringen von irgendwo
 if(play&&(P.mode<2||P.mode===4)&&P.vy<=.5&&!(P.tzN>now)){const X=P.x-TX;if(P.y>9&&X<2&&X>-90&&P.z<30&&P.z>-96)for(const q of TNP){const dx=X-q.x,dz=P.z-q.z;if(dx*dx+dz*dz>2.500)continue;const[,y,,w]=tNudel(q.s),h=P.y-y;if(h>-.7&&h<.7){const u=-dx*cos(w)+dz*sin(w);if(abs(u)<1.150&&q.s<TNL-3){tzAuf(q.s,u);break}}}}
});

// ───────── Klaps Air am Steg ─────────
let tzJet=null,tzJF=-99;
TCTX.push((x,z)=>P.mode<2&&tNah(5,226,2.200)<3.600?{t:'feheim',f:()=>feEin(-1)}:null);
TANK.push(()=>{tzJF=now});
TTAKT.push(dt=>{if(!tzJet)return;const l=now-tzJF,c=ck()-FEF.t-FEF.d;let z=222,y=.55,p=0,v=0,w=PI/2*0;
 if(l<9){const k=1-(1-l/9)**2;z=lerp(520,222,k);y=max(.55,lerp(60,.55,min(1,l/6.500)));v=22*(1-k);w=PI;p=l<6.500?.06:0}else if(FEF.hin<0&&c>0&&c<26){if(c<9){const q=c;z=222+q*q*2.600;y=max(.55,(q-4)**2*sign(q-4)*.8);p=q>4?-.16:0;v=30}else{z=222;y=c<20?-90:.55}}
 tzJet.position.set(TX+14,y+sin(now*1.200)*.07*(y<.6),z);tzJet.rotation.set(p,w,0);for(const m of tzJet.f||[])m.rotation.z+=dt*(1+v);if(v>5&&y>0&&y<1)puff(TX+14,.2,z+3,3,4,3)});
// ───────── Stosszeit: dreissig Leute, ein Wagen ─────────
const TZSW=[-12,154],TZSO=[];{const r=rng(30);for(let i=0;i<30;i++)TZSO.push({i,v:i%5,ph:r()*9,fl:-99,a:r()*TAU,b:7+r()*7,c:8+r()*5,x:0,y:0,z:0})}
let tzSN=0,tzSB=0,tzSE=null,tzSV=0,tzSWg=null,tzSM=null;
const TZSS=['Noch einer passt!','Bitte einatmen. Nicht mehr ausatmen.','Ich wohne ab jetzt in diesem Wagen.','Wem gehört dieser Ellbogen?'];
const tzVoll=e=>min(30,floor(e.t*.4)+tzSN),tzBoden=(x,z)=>tHoch(TX+x,z);
TEV.tzdr=(by,my)=>{const e=tEreig(1);if(!e||tzSB)return;tzSN++;tzSV=now;sfxAt('dumpf',TX+TZSW[0],TZSW[1],50);if(my&&tzVoll(e)>=30)tAct('tzpl')};
TEV.tzpl=()=>{const e=tEreig(1);if(!e||tzSB)return;tzSB=now;const[x,z]=TZSW;sfxAt('crash',TX+x,z,90,2);sfxAt('squawk',TX+x,z,90,2);puff(TX+x,EBN+2,z,60,9,7);confetti(TX+x,EBN+3,z,30,6);const d=hypot(P.x-TX-x,P.z-z);if(play&&d<15){setBebe(.5);inc('jkgedr');gain(40);toast('Dreissig! Die Tür hat aufgegeben.',1);if(d<8&&P.mode<2){const w=atan2(P.x-TX-x,P.z-z);toAir(1);P.vx=sin(w)*9;P.vz=cos(w)*9;P.vy=10}}};
const tzSchieb=()=>{const e=tEreig(1);if(!e||tzSB||e.t<2||tNah(TZSW[0],TZSW[1]+2.500,EBN)>5.500)return false;tAct('tzdr');gain(3);inc('jkschub');SFX.slap();if(Math.random()<.3)sag_({x:TX+TZSW[0],y:EBN+.3,z:TZSW[1]},pick(TZSS),3.400);const n=tzVoll(e);if(n%5===0)toast(n+' von 30 im Wagen');return true};
TKLAPS.push(tzSchieb);
function*tzBauRest(g){
 tzJet=feJet();g.add(tzJet);WELTTEIL.jetDa=()=>{tzJF=now};addS({t:0,x:TX+14,z:222,hx:1.500,hz:7,c:1,s:0,y0:-2,y1:2.600});yield .6;
 // Sonderwagen: quer zur Strasse, Tür nach Süden
 tzSWg=new T.Group();const w=mesh(tzBody.geometry,SHINY);w.position.y=-.2;tzSWg.add(w);tzSWg.position.set(TX+TZSW[0],EBN,TZSW[1]);tzSWg.rotation.y=PI/2;tzSWg.visible=false;g.add(tzSWg);tzSM=menge(g,tzLeut(),9);const s=addS({t:0,x:TX+TZSW[0],z:TZSW[1],hx:4.300,hz:1.350,c:1,s:0,y0:EBN,y1:EBN+3.500});s.off=true;tzSWg.k=s;yield .7;
 // Blütenmeer: folgt der Küste
 {const n=96,P_=[TX,0,0],I_=[];for(let i=0;i<n;i++){const a=i/n*TAU;let r=120;while(r<230&&tRand(cos(a)*r,sin(a)*r)>.045)r+=1.500;P_.push(TX+cos(a)*r,0,sin(a)*r);I_.push(0,1+(i+1)%n,1+i)}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P_,3));q.setIndex(I_);q.computeVertexNormals();
  const m=patch(new T.MeshStandardMaterial({color:'#ffc2d8',roughness:.9,side:T.DoubleSide,transparent:true,depthWrite:false}),'tokblueten',{color:`vec2 q_=vWP.xz*1.7;q_+=vec2(sin(t*.3+q_.y*.12),cos(t*.26+q_.x*.1))*.7;float z_=99.,f_=0.;vec2 i_=floor(q_),r_=fract(q_);for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){vec2 o=vec2(float(a),float(b)),h=vec2(h21(i_+o),h21(i_+o+17.3));vec2 d=o+h-r_;float w=h.x*6.28;d=mat2(cos(w),-sin(w),sin(w),cos(w))*d;float e=length(d*vec2(1.,1.9));if(e<z_){z_=e;f_=h.y;}}
   float bl_=smoothstep(.62,.5,z_);diffuseColor.rgb=mix(vec3(.93,.52,.68),mix(vec3(1.,.80,.88),vec3(1.,.62,.76),f_),bl_)*(.82+.3*fbm(vWP.xz*.16+t*.05));diffuseColor.a=mix(.86,.97,bl_);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*.16;`});
  tzBl=new T.Mesh(q,m);tzBl.frustumCulled=false;tzBl.visible=false;tzBl.receiveShadow=true;tzBl.renderOrder=3;g.add(tzBl);
  tzFl=new T.InstancedMesh(new T.CircleGeometry(.13,5),new T.MeshStandardMaterial({color:'#ffb4cf',side:T.DoubleSide,roughness:.8,emissive:'#ff9fc0',emissiveIntensity:.25}),260);tzFl.frustumCulled=false;tzFl.visible=false;g.add(tzFl)}yield 1;
}
TTAKT.push(dt=>{if(!tzSWg)return;const e=tEreig(1);if(e&&tzSE!==e.n&&e.t<e.d){tzSE=e.n;tzSN=0;tzSB=0}const an=!!e||tzSB&&now-tzSB<7;if(!an){if(!e)tzSE=null;tzSB=0}tzSWg.k.off=!an;tzSWg.visible=!!an;if(!an||!tDa(...TZSW,120)){tzSM.neu();tzSM.fertig();return}
 const voll=e?tzVoll(e):30,ruck=max(0,1-(now-tzSV)*4),[X,Z]=TZSW,b=now-tzSB;tzSWg.position.y=EBN+(e&&e.t<1.200?(1.200-e.t)**2*22:0);tzSWg.scale.set(1+voll*.006+ruck*.05,1+ruck*.03,1);tzSWg.rotation.z=voll>20&&!tzSB?sin(now*22)*.012*(voll-20)/10:0;
 if(e&&e.t>1.200&&e.t<1.300)setBebe(.2);if(e&&!tzSB&&e.t>e.d-.15&&!tzSWg.f&&tDa(X,Z,40)){tzSWg.f=1;toast(voll+' von 30. Der Wagen seufzt und fährt halb leer.')}else if(e&&e.t<5)tzSWg.f=0;
 tzSM.neu();for(const o of TZSO){const a=now-o.fl;let q,w={};
  if(tzSB){const t=min(1,b/1.500),d=o.b*t;q={x:X+cos(o.a)*d,z:Z+sin(o.a)*d,yaw:o.a};const h=tzBoden(q.x,q.z);q.y=h+max(0,sin(t*PI)*5);w=b<1.500?{up:1,m:M4(0,.9,0,b*o.c).multiply(M4(0,-.9,0))}:b<3+o.ph*.12?{lie:1}:{lach:o.i%2,panik:0};if(b>3.500+o.ph*.12){q.x+=cos(o.a)*(b-3.500)*2;q.z+=sin(o.a)*(b-3.500)*2;q.sp=2.400;q.yaw=PI/2-o.a;q.y=tzBoden(q.x,q.z)}}
  else if(o.i<voll){const r=o.i%10,c=o.i/10|0;q={x:X-3.700+r*.82,z:Z-.8+c*.75,y:EBN+.8,yaw:o.i%2?0:PI,sc:.94};w={tuck:1,up:o.i%4===0}}
  else{const r=o.i-voll;q={x:X+((r%3)-1)*.95+sin(o.ph)*.2,z:Z+3.300+floor(r/3)*1.050,yaw:PI,sp:.6};q.y=tzBoden(q.x,q.z);w={schieb:r<3}}
  if(a<1.400){w={up:1,m:M4(0,0,0,a/1.400*TAU)};q.y+=sin(a/1.400*PI)*1.600}Object.assign(o,{x:TX+q.x,y:q.y,z:q.z});tzSM.put(o.v,{...q,x:TX+q.x,ph:o.ph},w)}
 if(!tzSB)for(const s of[-1,1])tzSM.put(1,{x:TX+X+s*1.900,y:EBN,z:Z+2.300,yaw:PI-s*.35,ph:s,sp:1},{schieb:1});tzSM.fertig();if(e&&!tzSB&&now>tzAnS&&tDa(X,Z,40)){tzAnS=now+4;sag_({x:TX+X,y:EBN+.3,z:Z},pick(TZSS),3.400)}
});
let tzAnS=0;
TEV.tzso=(by,my,i)=>{const o=TZSO[num(i,0,29)|0];if(now-o.fl<2)return;o.fl=now;sfxAt('slap',o.x,o.z,40);sfxAt('squawk',o.x,o.z,40);sag_(o,pick(['Ich stand an!','Drücken ja, klapsen nein!','Jetzt bin ich zuhinterst.']),2.300)};
TKLAPS.push(()=>{if(!tzSB||now-tzSB<1.500||now-tzSB>7)return false;for(const o of TZSO)if(now-o.fl>2&&vNah(o,2.300)){tAct('tzso',o.i);gain(4);kette('Fahrgast');return true}return false});
// ───────── Blütensturm: Das Meer steigt bis auf die Dächer ─────────
let tzBl=null,tzFl=null,tzBh=0;
const tzPegel=()=>{const e=tEreig(4);return e?5.200+8.600*sst(1.500,16,e.t)*(1-sst(e.d-8,e.d,e.t)):0};
TTAKT.push(dt=>{if(!tzBl)return;const e=tEreig(4),L=tzBh=tzPegel();tzBl.visible=L>5.700;tzBl.position.y=L;tzFl.visible=!!e;if(!e)return;const m=new T.Matrix4(),c=cam.position,k=min(1,e.t/3)*min(1,(e.d-e.t)/3);
 for(let i=0;i<260;i++){const a=i*2.399,f=now*(.9+i%7*.12)+i*3.7,x=c.x+((cos(a)*i*.13+now*1.700+i)%34+34)%34-17,z=c.z+((sin(a)*i*.13+now*.9+i*1.700)%34+34)%34-17,y=c.y+8-((f*1.300)%16);tzFl.setMatrixAt(i,m.copy(M4(x,y,z,f*2,f*1.300,f,i<260*k?1+i%3*.4:0)))}tzFl.instanceMatrix.needsUpdate=true;
 if(play&&(P.mode<2||P.mode===4)&&L>P.y+.75&&L>6.700&&tRand(P.x-TX,P.z)>.045&&!(P.tzB>now)){P.mode=80;P.tzb=now;P.zt=null;SFX.wupp();P.vy*=.3;if((S.s.jkbluet|0)<2)toast('Schwimmen wie im Wasser. Springen: auftauchen')}});
TMODI[80]=(dt,wx,wz,mv,wy)=>{const L=tzBh,g=gl(P.x,P.z,P.y+.3);if(L<g+.55||tRand(P.x-TX,P.z)<.04){P.mode=0;P.pitch=0;P.vy=0;if(P.y-g>.5)toAir(0);return}
 const k=1-exp(-dt*3);P.vx=lerp(P.vx,wx*mv*7,k);P.vz=lerp(P.vz,wz*mv*7,k);const ob=P.y>L-.95;P.vy=lerp(P.vy,I.dive?-4.500:I.jump&&!ob?5:clamp((L-.75-P.y)*2,-3,3),k);
 const x=P.x+P.vx*dt,z=P.z+P.vz*dt;if(gl(x,z,P.y+.3)-P.y<.8){P.x=x;P.z=z}else{P.vx*=-.2;P.vz*=-.2}P.y=max(P.y+P.vy*dt,g);aCollide(P,.42);P.sp=hypot(P.vx,P.vz);if(mv)P.yaw+=adiff(wy,P.yaw)*min(1,dt*7);P.pitch=lerp(P.pitch,mv?1.250:.35,k);P.roll=.12*sin(now*3);
 if(Math.random()<dt*(3+P.sp*2))puff(P.x,max(P.y+.4,L-.2),P.z,2,2,2);if(P.tzb&&now-P.tzb>2.500){P.tzb=0;inc('jkbluet');gain(20);toast('Du schwimmst in Blüten. Es kitzelt.',1)}
 if(I.jp&&ob){P.mode=0;P.pitch=0;P.tzB=now+.5;toAir(1);P.vy=9;SFX.jump();puff(P.x,L,P.z,30,4,4)}};
TKAM[80]=()=>7.500;TKLM[80]=()=>{P.vx+=sin(P.yaw)*5;P.vz+=cos(P.yaw)*5;puff(P.x,P.y+.4,P.z,20,4,3)};

// ───────── Bau, Karte, Abräumen ─────────
// Der Kreis der Inselgrenze endet vor dem Stegkopf, darum gilt hier eine eigene
const tzGrenze=o=>{const x=o.x-TX;if(o.z>195&&o.z<236&&abs(x)<26)return false;const R=219,d=hypot(x,o.z);if(d<R)return false;o.x=TX+x*R/d;o.z*=R/d;return true};
TBAU.push(function*(g){WELTTEIL.grenze??=tzGrenze;Object.assign(WELTTEIL,{tzKr,tzInfo:()=>({...tzZ,st:tzZ.st.k,e:tzZ.st.e,w:tzW,r:TROH}),tzFrei:v=>{for(const o of TZGA)o.fl=v?1e9:-99},tzSeite:s=>(TZGA.find(o=>o.s>s-.5)||TZGA[4]).e*.5}); // für Tests
 tzZ=tzPlan(tzUhr());tzWagen();yield*tzBauZug(g);yield*tzBauNudel(g);yield*tzBauRest(g)});
TZIEL.push(dot=>{for(const q of tzW)dot(TX+q.x,q.z,'#fff',3,'#d8322f');dot(TX+14,222,'#d8322f',4,'#fff');if(S.jk===2)for(const r of TROH)dot(TX+r[0],r[2],'#ffc22e',5,'#fff');if(S.jk===4&&P.toA)dot(TX-86,-95,'#ffc22e',6,'#fff');if(tEreig(1))dot(TX+TZSW[0],TZSW[1],'#ff6fae',6,'#fff')});
TWEG_.push(()=>{tzBody=tzNase=tzTuer=tzM=tzKlar=tzRing=tzNu=tzSt=tzGM=tzJet=tzSWg=tzSM=tzBl=tzFl=tzHalt=null;P.zt=P.tn=P.tb=null});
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
