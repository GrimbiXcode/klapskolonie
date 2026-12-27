import{$,CAUS,CY,D,FAB,FEF,FKOC,HAAR,HAUT,HBAS,HFM,I,JKA,KLEIN,LIMB,LOFT,M4,NET,P,PASF,PI,RBX,S,SFX,SHARED,SHINY,SPH,T,TAU,TRACHT,V3,WELT,aCollide,aIn,abs,act,addS,adiff,atan2,avatar,bau,bauFrei,cam,camPit,camYaw,capFi,ck,clamp,col,confetti,cos,cyl,exp,fade,feEin,feJet,fernW,flHut,floor,fr,gain,geld,gl,hdr,hiss,hitMe,hypot,inc,jkF,jkGo,jkK,jkN,jkText,kBox,kCyl,kFrame,kGeo,kP,kRamp,kS,kSol,kette,kitzeln,klSpeich,klein,lerp,leutG,mGrob,magen,makePenguin,max,menge,merge,mesh,min,now,num,passStempel,patch,peersL,pick,play,posePenguin,puff,r2,rede,remotes,rnd,rng,round,sag_,schrumpfe,scl,setBebe,sfxAt,sign,sin,sph,sqrt,sst,toAir,toast,tone,vNah,verpasst,vox,wKam,wachs,weltUfer,ziele}from'/spiel.js?v=85cd616c9d';
// ───────── Anmeldestelle: Jede Datei der Insel meldet hier an, was sie kann. z_teil.js fragt der Reihe nach ab ─────────
const TBAU=[],TTAKT=[],TCTX=[],TKLAPS=[],TMODI={},TKLM={},TKAM={},TEV={},TNETZ=[],TZIEL=[],TTREF=[],TWEG_=[],TANK=[],TATL=[];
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
// 0 Verspätung, 1 Stosszeit, 2 Fischauktion, 3 Automatenwanderung, 4 Blütensturm, 5 Klappe, 6 Rettichernte. TATL: ()=>{} Felder für den Bildatlas anmelden
const TEVN=[[40,'Verspätung! Drei Sekunden. Tokoro entschuldigt sich.'],[45,'Stosszeit am Bahnhof Hafen! Alle in einen Wagen.'],[50,'Fischauktion am Fischmarkt! Nicht klapsen. Oder doch.'],[60,'Die Automaten gehen baden. Bitte Platz machen.'],[45,'Blütensturm! Es schneit rosa. Schwimmen erlaubt.'],[60,'Klappe! Okawari dreht. Ungefragt.'],[60,'Grosse Rettichernte! Alle Mann ans Blatt.']],TEVF=[0,3,1,6,4,2,5];
let tEvZ=null,tEvN=-1;                                                   // tEvZ: in Tests ein festes Ereignis [Art, Beginn]
/** Läuft gerade Ereignis k? Dann {k,t,d,n}: Sekunden seit Beginn, Dauer, laufende Nummer. Sonst null */
const tEreig=k=>{let a,t,n;if(tEvZ){[a,t]=tEvZ;t=ck()-t;n=-1}else{const c=ck();n=floor(c/120);t=c-n*120;a=TEVF[n%TEVF.length]}const d=TEVN[a][0];return(k===undefined||k===a)&&t>=0&&t<d?{k:a,t,d,n}:null};
const tEvTest=k=>{tEvZ=k<0?null:[k,ck()];tEvN=-2};
TTAKT.push(()=>{const e=tEreig();if(e&&e.n!==tEvN&&e.t<8){tEvN=e.n;SFX.gong();toast(TEVN[e.k][1],1)}});
// ═════════ Tokoro: die Insel, auf der alles aufquillt. Masse und Prüfung: quelle/plan/japan.md und japan.mjs ═════════
// Örtliche Masse mit Mitte 0/0. Im Spiel liegt sie bei x TX. Modi: 75 Punkt-Express, 76 Rohrpost zielen, 77 durch die Luft, 78 Nudel, 79 auf dem Automaten, 80 im Blütenmeer, 81 Reitfisch, 82 Schirmsegel
const TX=3200,EBN=6,TER=26,ONSEN=[-112,-104],GIPF=[8,-166],BEK=[-116,-106],
 tRand=(x,z)=>1-hypot(x/212,z/206)+sin(atan2(z,x)*5)*.022;
const TIN=[640,200],TRODE=[[46,-126],[74,-116],[104,-106],[134,-98],[160,-88],[190,-72]];        // Innenraum des Automaten: Mitte und Boden. TRODE: Rodeobahn des Rettichs
const tHoch=(X,z)=>{const x=X-TX;if(x>500)return TIN[1];const r=tRand(x,z);if(r<-.02)return max(-20,-1+(r+.02)*70);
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
  {float na_=smoothstep(3.,.6,distance(cameraPosition,vWP));if(na_>0.)a_*=1.+na_*((vn(q_*31.)-.5)*.5+(vn(q_*90.)-.5)*.45);}
  diffuseColor.rgb=a_*mix(vec3(.48,.50,.62),vec3(1.),ao_);`.replace(`${BEK}.`,BEK.map(v=>v.toFixed(1)).join()),emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(.13,.11,.10);`+CAUS});
 const K=6,N=30,S=2.6,O=-K*N*S/2;let n=0;
 for(let a=0;a<K;a++)for(let b=0;b<K;b++){const P_=[],Q=[],C=[],I_=[];let hoch=-99;
  for(let j=0;j<=N;j++){for(let i=0;i<=N;i++){const x=TX+O+(a*N+i)*S,z=O+(b*N+j)*S,h=tHoch(x,z);hoch=max(hoch,h);P_.push(x,h,z);const nx=tHoch(x-1.5,z)-tHoch(x+1.5,z),nz=tHoch(x,z-1.5)-tHoch(x,z+1.5),l=hypot(nx,3,nz);Q.push(nx/l,3/l,nz/l);let o=0;if(h>-3)for(let k=0;k<6;k++){const e=max(0,(tHoch(x+cos(k*PI/3)*8,z+sin(k*PI/3)*8)-h)/8);o+=e/sqrt(1+e*e)}C.push(1-o/6,0,0);if(i<N&&j<N){const q=j*(N+1)+i;I_.push(q,q+N+1,q+1,q+1,q+N+1,q+N+2)}}if(j%6===5)yield n/36*.2}
  n++;if(hoch<-8)continue;const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P_,3));q.setAttribute('normal',new T.Float32BufferAttribute(Q,3));q.setAttribute('color',new T.Float32BufferAttribute(C,3));q.setIndex(I_);const o=new T.Mesh(q,M);o.receiveShadow=true;o.castShadow=hoch>20;g.add(o)}
}
// ───────── Bewuchs: Kirschen, Kiefern, Bambus, Büsche, Steine ─────────
const tFrei=(x,z)=>{for(const[,X,Z,b,t]of TORT)if(abs(x-X)<b/2+2.5&&abs(z-Z)<t/2+2.5)return false;for(const[a,b]of tLinie){const dx=b[0]-a[0],dz=b[1]-a[1],k=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz),0,1);if(hypot(x-a[0]-dx*k,z-a[1]-dz*k)<4)return false}for(let i=0;i<TGL.length;i+=3)if(hypot(TGL[i].x-x,TGL[i].z-z)<5.5)return false;for(let i=0;i<TNP.length;i+=3)if(hypot(TNP[i].x-x,TNP[i].z-z)<4)return false;for(let i=1;i<TRODE.length;i++){const[a,b]=TRODE[i-1],[c,d]=TRODE[i],k=clamp(((x-a)*(c-a)+(z-b)*(d-b))/((c-a)**2+(d-b)**2),0,1);if(hypot(x-a-(c-a)*k,z-b-(d-b)*k)<4)return false}return true};
const TORT=[['Bahnhof Hafen',-34,143,36,12],['Fischmarkt',48,140,34,18],['Kapselhotel',-52,102,16,16],['Ladenstrasse',0,72,22,84],['Automatengasse',-34,60,12,40],['Rettichfeld',-120,62,54,44],['Kiesgarten',-66,24,36,26],['Filmstudio',36,14,34,26],['Kartonstadt',122,-10,96,124],['Wohnquartier',124,92,64,50],['Badedorf',-112,-104,58,50],['Bahnhof Bad',-36,-72,26,8],['Bahnhof Studio',56,-14,8,22],['Kaltes Becken',-73,-107,12,12],['Örtchen',26,92,9,9],['Rettich Nr. 1',46,-126,8,8]];
const tKrone=(L,r,c,s)=>L.map(([x,y,z,q])=>[new T.IcosahedronGeometry(q,r||1),p=>{const h=sin(p.x*7+s)*sin(p.y*6)*sin(p.z*7+1);return h>.12?c[0]:h<-.2?c[2]:c[1]},M4(x,y,z,0,0,0,1,.78,1)]);
const TBAUM=[()=>merge([[LIMB([[0,-.6,0],[.1,1.4,.1],[-.25,2.6,.1],[.15,4,0]],[.34,.26,.2,.1],8),'#5a3a34'],[LIMB([[-.1,2,.1],[1,3,.5],[1.8,3.8,.6]],[.16,.11,.05],6),'#5a3a34'],[LIMB([[-.1,2.2,0],[-1.2,3.1,-.4],[-1.9,3.7,-.5]],[.15,.1,.05],6),'#5a3a34'],...tKrone([[0,4.7,0,1.7],[1.6,4.1,.6,1.3],[-1.6,4,-.5,1.35],[.4,4.3,-1.3,1.2],[-.5,4.2,1.4,1.15]],2,['#ffe3ee','#ffb7cf','#ef8fb2'],1)]),
 ()=>merge([[LIMB([[0,-.6,0],[.5,1.6,0],[-.2,3.4,.2],[.5,5.2,0]],[.3,.24,.18,.09],8),'#5b4030'],...tKrone([[1.3,3.1,.2,1],[-1.1,4,.1,1.1],[.6,5.4,0,1.3],[.2,4.4,-1,.8]],0,['#4f8a52','#2f6b46','#1d4a38'],2)]),
 ()=>merge([0,1,2,3,4].flatMap(i=>{const a=i*2.4,x=cos(a)*.5*i*.3,z=sin(a)*.5*i*.3,h=6+i%3*1.2;return[[cyl(.05,.075,h,5),p=>abs(((p.y+9)%.8)-.4)<.05?'#dfe8a0':'#7fae4a',M4(x,h/2-.4,z,.05*cos(a),0,.05*sin(a))],...[0,1,2,3].map(k=>[RBX(.9,.03,.16),k%2?'#8fc256':'#5f9a3e',M4(x+cos(k*1.7+i)*.45,h-1.6+k*.45,z+sin(k*1.7+i)*.45,0,-k*1.7-i,-.35)])]})),
 ()=>merge(tKrone([[0,.35,0,.75],[.6,.3,.2,.5],[-.5,.28,-.2,.55]],0,['#7fb04e','#4d8a3a','#35682f'],3)),
 ()=>merge([[new T.IcosahedronGeometry(.8,1),p=>p.y>.35?'#8a9a78':'#8b8790',M4(0,.2,0,0,0,0,1.2,.8,1)]])];
function*tPflanzen(g){const r=rng(3200),L=[[],[],[],[],[]];let v=0;
 while(v++<2600&&L.reduce((a,l)=>a+l.length,0)<640){const a=r()*TAU,d=sqrt(r())*205,x=cos(a)*d,z=sin(a)*d,h=tHoch(TX+x,z);if(v%150===0)yield .22;if(h<3.4||h>44||!tFrei(x,z))continue;const s=abs(tHoch(TX+x+1.5,z)-h)/1.5,b=fbmJ(x*.02,z*.02);if(s>.85){L[4].push({x:TX+x,z,s:1+r()*2,w:r()*6});continue}
  const q=r(),k=q<.28?3:q<.36?4:h>18?1:b>.52?2:b<.36?1:0;L[k].push({x:TX+x,z,s:k>2?.7+r()*.9:.8+r()*.55,w:r()*6});if(k<2&&L[k].length%2===0){/* Stämme halten auf */}if(k<2)addS({t:1,x:TX+x,z,r:.42,y0:h-1,y1:h+3.4,th:1})}
 for(const[x,z,s]of[[-9,124,1.2],[9,124,1.2],[-94,-72,1.3],[-128,-84,1.4],[-88,40,1.2],[-48,8,1],[20,34,1.1],[88,72,1.2],[-70,146,1.1],[30,122,1]])L[0].push({x:TX+x,z,s,w:x});
 for(let k=0;k<5;k++){const q=TBAUM[k]();yield .24;const F=new Map(),m=new T.Matrix4();for(const p of L[k]){const f=floor((p.x-TX)/80)+','+floor(p.z/80);(F.get(f)||F.set(f,[]).get(f)).push(p)}
  for(const l of F.values()){const o=new T.InstancedMesh(q,FAB,l.length);o.castShadow=k!==3;o.receiveShadow=true;l.forEach((p,i)=>o.setMatrixAt(i,m.copy(M4(p.x,tHoch(p.x,p.z)-.1,p.z,0,p.w,0,p.s))));o.computeBoundingSphere();g.add(o)}yield .26}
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
const tAt={k:null,x:null,R:[],Y:0,Z:{},l:[],m:null};
const TSCH='"Lilita One","Hiragino Sans","Noto Sans CJK JP","IPAGothic",sans-serif';
function tFeld(n,w,h,fn){const A=tAt,N=2048;let R=null;for(const q of A.R)if(q.H>=h&&q.X+w+4<=N&&(!R||q.H<R.H))R=q;if(!R||R.H>h*1.6&&A.Y+h+4<=N){if(A.Y+h+4>N)throw Error('Atlas voll bei '+n);R={X:0,Y:A.Y,H:h};A.R.push(R);A.Y+=h+4}const x=A.x;x.save();x.translate(R.X+2,R.Y+2);x.beginPath();x.rect(0,0,w,h);x.clip();fn(x,w,h);x.restore();A.Z[n]=[(R.X+2)/N,1-(R.Y+2)/N,(R.X+2+w)/N,1-(R.Y+2+h)/N];R.X+=w+4}
const tSchild=(n,t,w,h,bg,fg,g=.62,rand)=>tFeld(n,w,h,x=>{x.fillStyle=bg;x.fillRect(0,0,w,h);if(rand){x.strokeStyle=rand;x.lineWidth=h*.07;x.strokeRect(h*.06,h*.06,w-h*.12,h-h*.12)}x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';const l=[t].flat();l.forEach((s,i)=>{x.font=round(h*g/l.length)+'px '+TSCH;x.fillText(s,w/2,h*(i+.54)/l.length,w*.93)})}),
 tHochS=(n,t,w,h,bg,fg)=>tFeld(n,w,h,x=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';const q=min(w*.78,h/t.length*.86);x.font=round(q)+'px '+TSCH;[...t].forEach((c,i)=>x.fillText(c,w/2,h*(i+.55)/t.length))});
// Bild an die Wand: örtliche Masse der ganzen Insel, y absolut, ry wie bei textP
const tBild=(n,x,y,z,ry,w,h)=>{if(!tAt.Z[n])throw Error('Bild fehlt: '+n);const c=cos(ry)*w/2,s=sin(ry)*w/2;tAt.l.push([n,[[x-c,y+h/2,z+s],[x+c,y+h/2,z-s],[x-c,y-h/2,z+s],[x+c,y-h/2,z-s]],[sin(ry),0,cos(ry)]])},
 tBoden=(n,x,y,z,ry,w,d)=>{const c=cos(ry),s=sin(ry),p=(u,v)=>[x+u*c+v*s,y,z-u*s+v*c];tAt.l.push([n,[p(-w/2,-d/2),p(w/2,-d/2),p(-w/2,d/2),p(w/2,d/2)],[0,1,0]])};
function*tAtlas(){const N=2048,k=tAt.k=document.createElement('canvas');k.width=k.height=N;const x=tAt.x=k.getContext('2d');Object.assign(tAt,{R:[],Y:0,Z:{},l:[]});const r=rng(64),re=(x,c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},kr=(x,c,a,b,w,h=w)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,w,h,0,0,TAU);x.fill()};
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
 tFeld('mag',200,200,x=>{re(x,'#dfe6ee',0,0,200,200);for(let i=0;i<25;i++){const a=22+(i%5)*39,b=22+(i/5|0)*39;x.fillStyle='#8b8790';x.beginPath();x.ellipse(a,b,14,10,.2,0,TAU);x.fill();re(x,'#5a8f3a',a-14,b+9,28,4)}});for(const f of TATL)f();yield .9;
}
const tAlt=()=>{const A=tAt,P_=[],N_=[],U_=[],I_=[];for(const[n,p,o]of A.l){const[u0,v0,u1,v1]=A.Z[n],i=P_.length/3;p.forEach((q,j)=>{P_.push(TX+q[0]+o[0]*.03,q[1]+o[1]*.03,q[2]+o[2]*.03);N_.push(...o);U_.push(j%2?u1:u0,j<2?v0:v1)});I_.push(i,i+2,i+1,i+1,i+2,i+3)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P_,3));g.setAttribute('normal',new T.Float32BufferAttribute(N_,3));g.setAttribute('uv',new T.Float32BufferAttribute(U_,2));g.setIndex(I_);return g};
// Material des Atlas. Schon beim Bauen benutzbar; erst der Aufruf mit fertig=1 am Schluss verkleinert das Bild fürs Handy
function tAtMat(fertig){const A=tAt,N=2048;if(!A.m){const tx=new T.CanvasTexture(A.k);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;A.m=patch(new T.MeshStandardMaterial({map:tx,alphaTest:.4,roughness:.85,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),'tokbild',{emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(.30,.27,.25);`})}
 if(fertig&&matchMedia('(pointer:coarse)').matches){const q=document.createElement('canvas');q.width=q.height=N/2;q.getContext('2d').drawImage(A.k,0,0,N/2,N/2);A.m.map.image=q;A.m.map.needsUpdate=true}return A.m}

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
 F(-66,EBN,24,0,()=>{for(const s of[-1,1]){kBox(0,-.2,s*12.400,35.600,.62,.8,'#7d766f',1);kBox(s*17.400,-.2,0,.8,s>0?.62:.300,25.600,'#7d766f',1)}kBox(-19.500,-.2,0,3.400,.9,16,THZ.h,1);for(const z of[-7,0,7])kBox(-19.500,.7,z,.2,2.500,.2,THZ.h,1);tDach(4,17,3.200,1.500,THZ.d,-19.500,0);
  for(const[x,z,r]of[[-8,-4,1.500],[-5.800,-5.400,.8],[7,3,1.900],[9.600,4.600,.9],[2,-7,.8]]){kP('sph 9 6',M4(x,.0,z,0,x,0,r,r*.95,r*.8),'#77736f');if(!kS)addS({t:1,x:fr.x+x,z:fr.z+z,r:r*.8,y0:fr.y-1,y1:fr.y+r*.85})}});tBild('kies',-54,EBN+1.900,37.400,0,4.200,.84);tBild('kies',-54,EBN+1.900,37.300,PI,4.200,.84);F(-54,EBN,37.350,0,()=>{for(const s of[-1,1])kBox(s*1.900,0,0,.14,1.500,.1,THZ.h,0)});yield .68;
 // Filmstudio
 F(36,EBN,14,0,()=>{kBox(3,0,-4,26,9.500,16,'#46506e',1);kP('cyl 28 1',M4(3,9.500,4,-PI/2,0,0,13,16,3.200),'#5d6b8c');kBox(3,0,4.100,9,6.400,.4,'#d8dbe6',1);for(let i=0;i<6;i++)kBox(3,.6+i,4.340,8.800,.08,.1,'#8f95a8',0);for(const[x,z,h]of[[-13,-8,1.500],[-13.500,-5,1.200],[-12,-6.500,2.400],[-13,2,1.300]])kBox(x,0,z,2.200,h,2,'#c49a62',1);
  kBox(-8,0,9.500,.5,3.800,.5,'#30364d',1);kP('box',M4(-6.500,3.600,9.500,0,0,-.35,7,.22,.22),'#30364d');kBox(-3.800,2.100,9.500,1,.7,.6,'#1a1d2e',0);kP('cyl 12 1',M4(-3.300,2.450,9.500,0,0,-PI/2,.26,.5,.26),'#5d6478');
  for(let i=0;i<3;i++){kBox(8+i*2.200,0,7,.1,2,.1,'#8f95a8',0)}kBox(10.200,2,7,5,.1,.1,'#8f95a8',0);['#5a8f3a','#8a5bc0','#d8322f','#2f5fa8'].forEach((c,i)=>kP('cyl 10 .60',M4(8.400+i*1.200,.55,7,0,0,0,.42,1.400,.3),c))});
 tBild('okaw',39,EBN+7.900,18.250,0,11,1.900);tBild('film',30.500,EBN+4,18.250,0,4.200,1.100);tBild('plak',47.500,EBN+3.300,18.250,0,3.200,4.500);tBild('plak',22.980,EBN+3.300,8,-PI/2,3.200,4.500);yield .72;
 // Bauzaun rund um die Kartonstadt
 {const X=122,Z=-10,B=49,T_=63;for(const[x,z,L,w]of[[X,Z+T_,B*2,0],[X,Z-T_,B*2,0],[X-B,Z,T_*2,PI/2],[X+B,Z,T_*2,PI/2]])F(x,EBN,z,w,()=>{const n=round(L/7);for(let i=0;i<n;i++){const u=(i+.5)*L/n-L/2,h=EBN-tHoch(TX+x+cos(w)*u,z-sin(w)*u);if(z<Z+T_||i!==1)kBox(u,-h-.4,0,L/n-.1,3.900+h,.16,i%3?'#d9a05a':'#c98f4a',1);kBox(u-L/n/2,-h-.4,0,.22,4.300+h,.3,'#5d6478',0)}});
  for(let i=0;i<5;i++){const z=-58+i*24;tBild(['zaun1','plak','zaun2','plak','zaun3'][i],X-B-.12,EBN+2,z,-PI/2,i%2?2.200:5,i%2?3:1.300)}for(let i=0;i<4;i++)tBild(['zaun3','plak','zaun1','plak'][i],X-27+i*23,EBN+2,Z+T_+.12,0,i%2?2.200:5,i%2?3:1.300)}yield .74;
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
 const p=tzNP(n.s,n.u,(klein()?-.12:.12)+n.h);P.x=TX+p[0];P.y=p[1];P.z=p[2];P.yaw=p[3];P.pitch=1.250+q[4]*.6;P.roll=-n.u*.35;P.sp=n.v;if(Math.random()<dt*14)puff(P.x,P.y,P.z,1,1.200,1.500);
 if(now>(n.k||0)){n.k=now+.7;SFX.tznudel()}
 if(klein())n.u=clamp(n.u,-.4,.4);else if(abs(n.u)>1.280){const e=sign(n.u);P.tn=null;P.mode=0;toAir(1);P.vx=sin(p[3])*n.v*.7-cos(p[3])*e*4;P.vz=cos(p[3])*n.v*.7+sin(p[3])*e*4;P.vy=3;P.tzN=now+1.500;toast('Von der Nudel gerutscht. Passiert den Besten.');return}
 for(const o of TZGA){const d=o.s-n.s;if(d>0&&d<15&&n.wn!==o.i){n.wn=o.i;sag_(tzGO(o),pick(['Da kommt etwas Grosses!','Meins!','Ist das der Pinguin im Menu?']),2.300);SFX.tzstab()}if(abs(d)<.75&&tzStab(o).k>.6&&n.h<.8&&n.u*o.e>-.35){P.tn=null;SFX.tzstab();SFX.squawk();sag_(tzGO(o),pick(['Hab dich!','Zu zäh. Ab in die Suppe!','Der war noch nicht durch.']),2.300);const w=TSTP[7];tBogen(()=>[w[0]+1.500,w[1]+.1,w[2]+.6],2.800,20,()=>{SFX.splash();puff(P.x,P.y+.4,P.z,50,4,5);S.en=min(magen(),S.en+40);inc('jksuppe');gain(15);toast('In der Suppe. Das war der kürzere Weg.',1)});return}}
 if(n.s>=TNL-.6){P.tn=null;P.mode=0;toAir(0);P.vx=sin(p[3])*n.v*.8;P.vz=cos(p[3])*n.v*.8;P.vy=3.500;P.tzN=now+2;inc('jknudel');gain(30);toast(n.b>2?'Unten. Die Nudel ist jetzt etwas kürzer.':'Unten! '+n.t.toFixed(1)+' Sekunden auf der Nudel',1);if(P.toA&&S.jk===4){inc('jkliefer');SFX.fanfare();confetti(P.x,P.y+2,P.z,40)}}};
TKAM[78]=()=>8.500;
TKLM[78]=()=>{const n=P.tn;if(!n)return;for(const o of TZGA)if(abs(o.s-n.s)<3.400&&now-o.fl>6){tAct('tzga',o.i);gain(6);return}n.b=(n.b||0)+1;S.en=min(magen(),S.en+6);SFX.eat();puff(P.x,P.y+.3,P.z,6,1.500,2);inc('jkbiss');if(n.b===3)toast('Sie schmeckt nach Rinne.')};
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
const tzGrenze=o=>{const x=o.x-TX;if(x>500)return false;if(o.z>195&&o.z<236&&abs(x)<26)return false;const R=219,d=hypot(x,o.z);if(d<R)return false;o.x=TX+x*R/d;o.z*=R/d;return true};
TBAU.push(function*(g){WELTTEIL.grenze??=tzGrenze;Object.assign(WELTTEIL,{tzKr,TZGA,tzInfo:()=>({...tzZ,st:tzZ.st.k,e:tzZ.st.e,w:tzW,r:TROH}),tzFrei:v=>{for(const o of TZGA)o.fl=v?1e9:-99},tzSeite:s=>(TZGA.find(o=>o.s>s-.5)||TZGA[4]).e*.5}); // für Tests
 tzZ=tzPlan(tzUhr());tzWagen();yield*tzBauZug(g);yield*tzBauNudel(g);yield*tzBauRest(g)});
TZIEL.push(dot=>{for(const q of tzW)dot(TX+q.x,q.z,'#fff',3,'#d8322f');dot(TX+14,222,'#d8322f',4,'#fff');if(S.jk===2)for(const r of TROH)dot(TX+r[0],r[2],'#ffc22e',5,'#fff');if(S.jk===4&&P.toA)dot(TX-86,-95,'#ffc22e',6,'#fff');if(tEreig(1))dot(TX+TZSW[0],TZSW[1],'#ff6fae',6,'#fff')});
TWEG_.push(()=>{tzBody=tzNase=tzTuer=tzM=tzKlar=tzRing=tzNu=tzSt=tzGM=tzJet=tzSWg=tzSM=tzBl=tzFl=tzHalt=null;P.zt=P.tn=P.tb=null});
// ═════════ Die Leute von Tokoro: Wege aus der gemeinsamen Uhr, Klapse, Gespräche, Stempeltische, Verspätung, Fischauktion ═════════
Object.assign(SFX,{
 tlhammer:()=>{tone(210,90,.09,.6,'triangle',0,.001);hiss(900,.05,.4,1,300);tone(190,80,.1,.5,'triangle',.2,.001)},
 tlgebot:()=>{tone(740,1100,.1,.22,'triangle',0,.004);tone(1100,1100,.12,.16,'sine',.1,.004)},
 tlsorry:()=>{tone(620,440,.28,.2,'sine',0,.03);tone(440,520,.2,.12,'triangle',.24,.03)},
 tlfisch:()=>{hiss(420,.22,.8,.8,130);tone(120,46,.25,.6,'sine',0,.002);hiss(2600,.12,.3,1,900,.04)}});
// Trachten: Jacke, Beine, Akzent, Haut, Haar, Zubehör, Handschuhe
const tlRock=(c,s,u=.2)=>[LOFT([[u,.36,.32,0],[.5,.35,.31,0],[.78,.32,.28,0]].map(([y,a,b])=>[y,a*2,b*2,0]),20).rotateX(-PI/2),p=>abs(p.x)<.03+p.y*.02&&p.z>0?s:sin(p.x*17+floor(p.y*7)*2)*sin(p.y*19)>.62?s:c],
 tlGurt=c=>[cyl(.315,.315,.17,20),c,M4(0,.98,0,0,0,0,1.06,1,.86)],tlTuch=(c,y=1.9)=>[new T.TorusGeometry(.243,.035,7,22),c,M4(0,y,-.01,PI/2-.12)],
 tlStroh=c=>[[LOFT([[0,1.05,1.05,0],[.1,.8,.8,0],[.3,.12,.12,0]],20).rotateX(-PI/2),p=>sin(hypot(p.x,p.z)*60)>.3?c:'#c9a45e',M4(0,1.93,0)]],
 tlSack=c=>[[RBX(.46,.56,.26),c,M4(0,1.2,-.36)],[RBX(.36,.22,.1),'#30364d',M4(0,1.08,-.52)],[RBX(.5,.12,.14),'#c9ccd6',M4(0,1.54,-.36)]];
const TLTR=[
 ()=>['#2f5fa8','#e7c7a4','#ffffff',0,1,[tlRock('#2f5fa8','#dfe9f6'),tlGurt('#ffc22e')],{schuh:'#6b4a30'}],
 ()=>['#e87fa4','#e7c7a4','#fff6ea',4,5,[tlRock('#e87fa4','#fff6ea'),tlGurt('#1fae9a')],{schuh:'#6b4a30',lang:1}],
 ()=>['#d8322f','#2a2f45','#fff',2,1,[tlTuch('#fff'),[RBX(.34,.34,.02),'#fff',M4(0,1.16,-.3)],[cyl(.1,.1,.03,16),'#d8322f',M4(0,1.16,-.312,PI/2)]]],
 ()=>['#22406e','#22406e','#fff',3,5,[tlTuch('#dfe9f6'),[LOFT([[-.45,.52,.04,0],[.3,.42,.04,.01]],10).rotateX(PI/2),'#f4f6fa',M4(0,.82,.3)]],{schuh:'#f4f6fa'}],
 ()=>['#f6f7fb','#30364d','#d8322f',2,0,[[LOFT([[-.42,.5,.03,0],[.3,.4,.03,.02]],10).rotateX(PI/2),'#d8322f',M4(0,.85,.29)],[cyl(.25,.24,.22,18),'#fff',M4(0,2.05,-.02)],tlTuch('#d8322f',1.95)]],
 ()=>['#22305a','#22305a','#ffc22e',0,1,flHut('#22305a'),{},'#ffffff'],
 ()=>['#ff8a5a','#5b4a3a','#1f8fd6',4,3,[...tlSack('#1fae9a'),[cyl(.25,.26,.13,18),'#ffb81c',M4(0,1.96,-.02)],[sph(12,6),'#ffb81c',M4(0,1.92,.22,.15,0,0,.18,.025,.16)]]],
 ()=>['#c9d98a','#c9b8a0','#8a5bc0',2,4,[[cyl(.42,.42,.025,20),'#efe2c4',M4(0,1.94,0)],[cyl(.2,.25,.2,18),'#efe2c4',M4(0,2.04,0)],[RBX(.24,.16,.12),'#1a1d2e',M4(0,1.16,.33)],[cyl(.06,.06,.1,12),'#5d6478',M4(0,1.16,.42,PI/2)]]],
 ()=>['#f4f6fa','#30364d','#d8322f',0,1,[[RBX(.05,.36,.02),'#d8322f',M4(0,1.2,.3)],[RBX(.12,.3,.42),'#4a3226',M4(.47,.62,.08)]]],
 ()=>['#f2c09a','#f2c09a','#f2c09a',0,5,[[RBX(.4,.07,.3),'#fff',M4(0,2.03,-.02)],[RBX(.4,.02,.08),'#2f5fa8',M4(0,2.07,-.02)],[cyl(.31,.31,.3,20),'#fff',M4(0,.8,0,0,0,0,1.06,1,.86)]],{jo:'#f2c09a',schuh:'#f2c09a'}],
 ()=>['#1c1a22','#30364d','#d8322f',2,4,[[sph(16,8),'#b8322f',M4(.05,1.98,-.02,0,0,-.18,.31,.09,.29)],[cyl(.02,.02,.08,6),'#b8322f',M4(.03,2.09,0)],...[-1,1].map(s=>[new T.TorusGeometry(.07,.012,6,16),'#1a1d2e',M4(s*.088,1.795,.235)]),[LOFT([[0,.12,.05,0],[.6,.16,.04,0]],8).rotateX(-PI/2),'#ffc22e',M4(.12,.86,.3,-.06)]],{lang:1}],
 ()=>['#3a4a6e','#3a4a6e','#c9b8a0',3,4,[...tlStroh('#e6cf94'),tlGurt('#c9b8a0'),[LOFT([[-.2,.03,.02,0],[0,.16,.07,0]],8).rotateX(-PI/2),'#dfe2ea',M4(0,1.68,.2)]],{schuh:'#b99a68'}],
 ()=>['#a8482a','#4a3a5a','#1fae9a',4,1,[[new T.TorusGeometry(.2,.1,8,20),'#1fae9a',M4(0,1.5,.01,PI/2)],[RBX(.13,.5,.06),'#1fae9a',M4(.14,1.24,.3,0,0,.1)],[new T.SphereGeometry(.29,18,10,0,TAU,0,PI*.55),'#fff6ea',M4(0,1.8,-.03,-.2)],[sph(10,8),'#ff6f9c',M4(0,2.12,-.06,0,0,0,.09)],[cyl(.33,.38,.5,18),'#a8482a',M4(0,.6,0,0,0,0,1.05,1,.9)]],{lang:1}],
 ()=>['#5a8f3a','#6b5a3a','#ffc22e',1,1,[...tlStroh('#f0dca6'),[cyl(.315,.33,.3,18),'#8a6a42',M4(0,.82,0,0,0,0,1.05,1,.87)]],{schuh:'#30364d'}]];
const TLEUT=[];let TLM=null,tlSpat=0,TLSUNA=null,TLOKA=null,tlHut=null,tlGab=null,tlRech=null,tlTun=null;
// ───────── Sätze: [einfach so, nach einem Klaps] ─────────
const TLS={
 geh:[['Ich habe elf Sekunden Vorsprung.','Zum Bad geht es immer bergauf.','Haben Sie meinen Hut gesehen? Er war gestern kleiner.','Schöner Tag. Er dauert noch bis zum Abend.'],['Ich war pünktlich! Bis eben!','Das steht in keinem Fahrplan!','Entschuldigung. Wofür eigentlich?']],
 laden:[['Bitte schauen Sie sich um. Bitte nicht so.','Heute alles in Übergrösse.','Umtausch nur ungewaschen.'],['Das kostet extra!','Der Laden ist noch offen! Ich bin nur kurz weg!','Willkommen im Regal!']],
 kunde:[['Ich nehme zwei. Wovon?','Ich warte, bis es aufquillt.','Gibt es das auch in Klein?'],['Ich war zuerst!','Meine Tüte!','So steht es nicht auf dem Kassenzettel!']],
 fisch:[['Frisch von heute. Von heute früh.','Der da ist noch wach. Psst.','Zwei zum Preis von zweien.'],['Der Fisch war unschuldig!','Nicht vor den Fischen!','Ich rieche jetzt nach mir!']],
 biet:[['Ich biete nicht. Ich strecke mich.','Letzte Woche habe ich aus Versehen ein Boot gekauft.','Wer niest, zahlt.'],['Das war KEIN Gebot!','Wer hat geboten? Ich nicht!']],
 bahn:[['Drei, zwei, eins. Da ist er.','Bitte hinter der gelben Linie frieren.','Der Zug wartet nicht. Er hat es nie gelernt.'],['Mein Zug!','Bin ich jetzt schon da?']],
 bad:[['Nur noch zehn Minuten.','Meine Zehen sind schon Grösse 60.','Der Berg hat vorhin gerülpst. Vulkanisch, sagen sie.','Das Wasser ist nett zu einem.'],['Ich bin nass! Ach so.','Mein Tuch!','Das war MEINE Ecke!']],
 bank:[['Heute sieht er zufrieden aus. Der Berg.','Die Schneekappe lag gestern links.','Psst. Er atmet. Also der Wind.'],['Jetzt habe ich den Berg verpasst!','Die Aussicht dreht sich!']],
 kies:[['Pst. Er harkt.','Ich sehe eine Linie. Und Sie?'],['So viel Bewegung am Vormittag!']],
 crew:[['Aufnahme 4117. Die letzte. Wie immer.','Das Monster hat gekündigt.','Wir brauchen mehr Karton.'],['Schnitt! Schnitt!','Das war nicht im Drehbuch! Lassen wir drin!']],
 bauer:[['Der dort ist erst drei Wochen alt.','Nicht ziehen. Er zieht zurück.','Im Winter wohnen wir im Rettich.'],['Nicht auf die Setzlinge!','Ich wachse hier!']],
 haus:[['Die Wäsche war zu heiss. Jetzt ist sie ein Zelt.','Links wohnt eine Socke.'],['Meine Wäsche!','Nachbarschaftshilfe geht anders!']],
 reis:[['Mein Koffer ist jetzt eine Hüpfburg.','Ich dachte, das wäre Tokio.'],['Dafür habe ich Ferien genommen!','Fünf Sterne! Ich sehe sie alle!']],
 aut:[['Dieser hier verkauft nur Luft. Gute Luft.','Ich drücke seit Montag.'],['Mein Rückgeld!']],
 kind:[['Nochmals!','Ich bin schon fast so gross wie du!'],['Juhuu!','High Five!','Nochmals!']],
 Auk:[['Verkauft wird, was sich nicht wehrt. Meistens.','Bitte die Flossen unten lassen. Alles andere ist ein Gebot.','Alle zwölf Minuten kommt der Grosse. Vier Meter. Niemand will ihn. Einer bekommt ihn.'],['Verkauft! Äh. Autsch!','Zum Ersten! Zum Zweiten! Aua!']],
 Jikan:[['Der Punkt-Express fährt nicht ungefähr. Er fährt.','Mitfahren? Ich? Und wer schaut dann auf die Uhr?','Die Uhr zeigt Hundertstel. Die Tausendstel fühle ich.','Ich war einmal zu früh. Es war furchtbar.'],['Vier Sekunden Rückstand. Ihretwegen.','Ich war ZU SPÄT! Bei mir selbst!']],
 Yuge:[['Ist Ihnen auch so kalt? Es sind nur 42 Grad.','Baden? Ich? Und nachher ist es kalt?','Der Berg? Der war schon hier. Er war aber einmal kleiner.','Machen Sie bitte die Tür zu. Ja, die Gartentür auch.'],['Und jetzt zieht es auch noch!','Warm! Endlich warm! … Nein, vorbei.']],
 Suna:[['Dreissig Jahre. Eine Linie. Fast gerade.','Rutschen ist verboten. Ich schaue jetzt dorthin.','Eine Sechs gibt es nicht. Eine Sechs wäre das Ende.'],['… Schöner Bogen. Vergessen Sie, dass ich das gesagt habe.','Meine Linie! … Nicht schlecht.']],
 Okawari:[['Das war perfekt. Nochmals, bitte.','Wir drehen seit elf Jahren dieselbe Szene. Sie wird langsam gut.','Weniger spielen. Mehr sein. Und lauter.','Haben Sie Karton dabei? Man hat nie genug Karton.'],['Wunderbar! Nochmals, bitte!','Das nehmen wir! Hatte jemand die Kamera an?']],
 Rued:[['Der Ausgang ist gleich dort vorn. Sagt Herbert. Seit vier Tagen.','Wir wollten nach Tokio. Wir suchen nur kurz den Ausgang.','Die Strasse ist gerade. Das ist ja das Verwirrende.','Wir haben schon zwölf Magnete.','Papi, wir waren hier schon. Papi. Papi.'],['Dort! Der Ausgang! Ich habe ihn im Flug gesehen!','Zusammenbleiben!','Herbert, die Karte!']]};
const TLROH=[];                                                           // Rohliste, Orte örtlich
{const n=(v,k,x,z,y,yaw,w={},o={})=>TLROH.push({v,k,x,z,y,yaw,w,...o}),E=EBN,W=(v,k,p,sp,o={})=>TLROH.push({v,k,p,sp,w:{},...o});
 // Läden: hinter der Theke, davor Kundschaft
 [4,0,2,1,7,2,8,0,5,1,13,3].forEach((v,i)=>{const[s,z]=tLadX(i);n(v,'laden',s*9.500,72+z-3.200,E+.16,-s*PI/2,i===0?{hark:1}:i===3?{up:1}:i===9?{ess:1}:i===10?{buch:1}:{tuck:i%3===2})});
 [[0,-1.6,6],[3,-3,2],[3,2.500,7],[5,-2.200,8],[10,2.500,8]].forEach(([i,u,v])=>{const[s,z]=tLadX(i);n(v,'kunde',s*6.450,72+z+u,E+.16,s*PI/2,i===3?{lach:1}:i===10?{buch:1}:i===0?{ess:1}:{})});
 // Fischmarkt
 n(2,'Auk',59.200,141.300,E+.7,-PI/2,{zeig:1},{name:'Aki'});for(const[x,z,y]of[[37,134.800,0],[45,134.800,0],[37,145,PI],[45,145,PI]])n(3,'fisch',x,z,E,y,{tuck:x>40});
 for(let i=0;i<6;i++)n([8,0,7,3,1,6][i],'biet',53.200,135+(i>>1)*3.200+(i%2?.55:-.55),E,PI/2,{sit:1,uh:.12},{sitzt:1});
 // Bahnhöfe
 const B=(st,ds,u,v,k,w={},o={})=>{const[x,y,z,a]=tNeben(TSTA[st],ds,u);n(v,k,x,z,y,a-TSTA[st].e*PI/2,w,o)};
 B(0,3.500,3.600,5,'Jikan',{},{name:'Jikan'});B(0,-9,3.300,8,'bahn',{buch:1});B(0,8,3.400,1,'bahn');B(0,-4.500,5.550,7,'bahn',{sit:1,uh:.12},{sitzt:1});B(0,-5.600,5.550,0,'bahn',{sit:1,uh:.12,buch:1},{sitzt:1});
 B(1,-7,3.400,5,'bahn',{zeig:1});B(1,5.200,5.550,1,'bahn',{sit:1,uh:.12},{sitzt:1});B(2,3.600,3.600,5,'bahn');B(2,-5.200,5.550,6,'bahn',{sit:1,uh:.12},{sitzt:1});
 // Badedorf: im Wasser am Rand, auf der Aussichtsbank, Yuge am Eingang
 [.95,1.250,2.050,2.450,2.900,-2.300].forEach((a,i)=>n(9,'bad',BEK[0]+cos(a)*15,BEK[1]+sin(a)*15,TER-.85,atan2(-cos(a),-sin(a)),{sit:1,ess:i===2},{sitzt:1}));
 for(const i of[0,1])n([7,1][i],'bank',-96.550+i*1.100,-103.900,TER,0,{sit:1,uh:.12},{sitzt:1});
 n(12,'Yuge',-99.300,-90.300,TER,.9,{tuck:1},{name:'Yuge'});
 // Kiesgarten
 TLROH.push({v:11,k:'Suna',name:'Suna',p:[[-78,32.300],[-53,32.300]],sp:.55,l:0,w:{hark:1}});for(const z of[20.700,27.500])n(z<24?0:7,'kies',-83.950,z,E+.300,PI/2,{sit:1},{sitzt:1});
 // Studio
 n(10,'Okawari',30,30.500,E,.35,{zeig:1},{name:'Okawari'});n(8,'crew',29.400,25.300,E,.9,{buch:1});n(2,'crew',46.300,22.500,E,PI,{tuck:1});
 // Rettichfeld, Automaten, Wohnquartier, Steg
 n(13,'bauer',-94.300,51,E,-PI/2,{hark:1});n(13,'bauer',-120,85.600,E,PI,{hark:1});
 n(8,'aut',-36.200,51,E,-PI/2);n(6,'aut',-31.800,64,E,PI/2,{zeig:1});
 n(1,'haus',115,91.400,E,PI,{up:1});n(13,'haus',142,96,E,1,{hark:1});for(let i=0;i<3;i++)TLROH.push({v:[6,1,2][i],k:'kind',kr:[104,93,3.400],ph0:i*2.100,sp:2.600,sc:.66,w:{}});
 n(5,'reis',-4,210,2.400,PI/2,{},{name:'Zoll'});n(7,'reis',3.300,215.500,2.200,-PI/2,{zeig:1});n(6,'reis',-3.500,220,2.200,2.600,{wink:1});
 // Familie Rüdisüli: hintereinander die Ladenstrasse auf und ab
 for(let i=0;i<4;i++)W([7,6,6,7][i],'Rued',[[0,112],[0,34]],1.100,{name:'Rüdisüli',ab:i*1.700,l:0,sc:i>1?.68:1,w:i===0?{zeig:1}:{},hx:i%2?.5:-.5});
 // Unterwegs. Niemand kreuzt die Bahn
 W(8,'geh',[[0,198],[0,152],[0,142]],1.700);W(0,'geh',[[-54,150.500],[0,150.500],[70,150.500]],1.500);W(3,'geh',[[70,150.500],[-54,150.500]],1.900,{ab:50});W(0,'geh',[[0,117],[0,30]],1.400,{ab:12});W(7,'geh',[[-34,117],[-34,36]],1.200);W(8,'geh',[[-34,41.500],[-70,41.500],[-90,57]],1.700,{ab:9});W(6,'geh',[[2,29],[36,34],[52,32]],1.300);W(2,'geh',[[84,66],[122,66],[122,97]],1.600);W(0,'geh',[[-112,-83.500],[-96,-77],[-86,-74]],1.100);W(1,'geh',[[-86,-74],[-96,-77],[-112,-83.500]],1.200,{ab:15});W(9,'geh',Array.from({length:9},(_,i)=>{const a=.86+i*.16;return[BEK[0]+cos(a)*19.700,BEK[1]+sin(a)*19.700]}),1.100,{l:0})}
// Ort auf dem Weg: hin und zurück, mit Pause an den Enden, allein aus der Uhr
function tlWeg(o,t){const L=o.L,p=2.500,T_=2*(L/o.sp+p),q=((t-o.ab*1.300)%T_+T_)%T_,h=T_/2,hin=q<h,u=min(L,(hin?q:q-h)*o.sp),st=u>=L,s=hin?u:L-u;let i=0;while(i<o.S.length-2&&o.S[i+1]<=s)i++;const a=o.p[i],b=o.p[i+1],f=clamp((s-o.S[i])/(o.S[i+1]-o.S[i]),0,1),w=atan2(b[0]-a[0],b[1]-a[1])+(hin?0:PI),l=o.l??1.150;
 o.sx=lerp(a[0],b[0],f)-cos(w)*l+(o.hx||0);o.sz=lerp(a[1],b[1],f)+sin(w)*l;o.sw=w;o.ss=st?0:o.sp}
function tLeutWirf(i,dx,dz){const l=hypot(dx,dz)||1;tAct('tlk',i,r2(dx/l),r2(dz/l))}
const tlFrei=o=>now-o.fl>3.600&&!(o.weg>now);
// Lokal umwerfen: d Weite. Gelandet wird nie in einer Wand
function tlFall(o,dx,dz,d=6){const x=o.x,z=o.z,R=o.k==='Jikan'?.4:o.k==='Suna'?3:d;o.fl=now;o.ox=o.oz=0;for(let q=R;q>.3;q-=.8){const X=x+dx*q,Z=z+dz*q,h=gl(X,Z,o.y+.4);if(h>1&&!aIn(X,h+.9,Z,.35)){o.ox=dx*q;o.oz=dz*q;break}}
 o.fx=x;o.fz=z;o.fy=o.y;o.gy=gl(x+o.ox,z+o.oz,o.y+.4);o.nass=0;o.st=o.k==='Jikan'?1:o.k==='Suna'?4:o.i%4}
TEV.tlk=(by,my,i,dx,dz)=>{const o=TLEUT[num(i,0,999)|0];if(!o||!tlFrei(o))return;dx=num(dx,-1,1);dz=num(dz,-1,1);const L=o.k==='Rued'?TLEUT.filter(q=>q.k==='Rued'):[o];
 L.forEach((q,j)=>{if(!tlFrei(q))return;const a=j*.5;tlFall(q,dx*cos(a)-dz*sin(a),dx*sin(a)+dz*cos(a),6-j*.7)});sfxAt('slap',o.x,o.z,40);sfxAt('squawk',o.x,o.z,50);puff(o.x,o.y+1.300,o.z,12,3,3);
 setTimeout(()=>{if(TLM)sag_(o,pick((TLS[o.k]||TLS.geh)[1]))},2500);if(my){gain(5);inc('jkleut');kette('Tokoro')}};
TEV.tlh=(by,my,i)=>{const o=TLEUT[num(i,0,999)|0];if(!o||now-(o.hf||-9)<1.200)return;o.hf=now;sfxAt('klatsch',o.x,o.z,40);sfxAt('juhu',o.x,o.z,40);confetti(o.x,o.y+1.600,o.z,14);sag_(o,pick(TLS.kind[1]),1.900);if(my){gain(6);inc('jkfive')}};
const tlNah=(R,f)=>{let b=null,m=R;for(const o of TLEUT){if(o.weg>now||abs(o.y-P.y)>1.900||f&&!f(o))continue;const dx=o.x-P.x,dz=o.z-P.z,d=hypot(dx,dz);if(d<m&&(d<1||(dx*sin(P.yaw)+dz*cos(P.yaw))/d>.15)){m=d;b=o}}return b};

// ───────── Gespräche ─────────
// Bei wem das nächste Kapitel wartet. Der geht auch während der Verspätung vor
const tlWart=()=>(S.jk|0)===9?'Okawari':jkF()?['','Jikan','Yuge','Okawari','Okawari','','','','','','Okawari','Okawari','Kozeni'][S.jk|0]||'':'';
const tlBlick=o=>{P.yaw=atan2(o.x-P.x,o.z-P.z);o.red=now+6};
function tlRede(o){tlBlick(o);if(o===TLOKA&&typeof trOkawari==='function'&&trOkawari()||o.rede?.())return;const n=S.jk|0,F=jkF(),g=(k,l)=>rede(k,l);
 const neu=k=>rede(o.name,JKA[k].a,()=>{if((S.jk|0)===k-1)jkGo(k)});
 if(o.k==='Jikan'){if(n<1){g('Jikan',(S.fk|0)<5?['Sie sind früh. Etwa vier Kapitel.','Beat Boarding in Klapswil hat noch zu tun mit Ihnen. Danach fährt mein Zug für Sie. Er fährt auch sonst.']:['Haben Sie schon mit Beat Boarding geredet? In Klapswil, am Schalter.','Er hat etwas herausgefunden. Es hat ihn mitgenommen.']);return}
  if(n===1){if(F)neu(2);else g('Jikan',['Zuerst der Stempel. Auf dem Steg steht der Tisch. Klapsen genügt.','Ohne Stempel waren Sie nie hier. Rein amtlich.']);return}if(n===2){g('Jikan',F?['Eingeholt. Mit dem Rohr. Ich habe geweint. Pünktlich.','Oben im Badedorf wartet Yuge. Ziehen Sie sich warm an, sie friert.']:['Warten, bis der Zug weg ist. Dann ins Rohr. Dann zielen.','Der Zug hält acht Sekunden. Keine neun. Ich zähle mit.']);return}}
 if(o.k==='Yuge'){if(n===10&&!F){g('Yuge',['Ich habe es allen gesagt. Mein zweiter Mann hat nicht gehört.','Er wohnt jetzt im ersten.']);return}if(n===2&&F){neu(3);return}if(n===3){g('Yuge',F?['Alles aufgequollen. Schön haben Sie das gemacht. Mir ist trotzdem kalt.','Das Studio hat nach Ihnen gefragt. Okawari. Sie wollte wissen, wie gross Sie werden.']:['Eimer nehmen, am Becken füllen, ausschütten. Fünfmal.','Bitte nicht auf mich. Ich trockne so schlecht.']);return}if(n<3){g('Yuge',['Kommen Sie wegen des Wassers? Alle kommen wegen des Wassers.','Nehmen Sie das nächste Mal den Zug. Jikan am Hafen weiss, wann. Er weiss nur das.']);return}}
 if(o.k==='Okawari'){if(n===3&&F){neu(4);return}if(n===4){if(F)neu(5);else g('Okawari',['Der letzte Automat in der Gasse. Fünf Stäbli. Er verkauft Automaten!','Mit dem Zug hinauf, auf der Nudel herunter. Ich weiss, ich sagte ohne Nudel. Sie werden sehen.']);return}if(n<4){g('Okawari',['Sie! Bleiben Sie so! Nein, doch nicht.','Zu trocken. Zu klein. Reden Sie mit Yuge im Badedorf und kommen Sie grösser wieder.']);return}}
 g(o.name,[pick((TLS[o.k]||TLS.reis)[0])])}
TCTX.push(()=>{if(P.mode>1)return null;
 const e=tEreig(0),wk=tlWart();if(e){const o=tlNah(2.600,o=>o.k!==wk&&tlBiegt(o,e)>.3&&o.ent!==e.n);if(o)return{l:'Zurückentschuldigen',k:o.i,f:()=>tlEnt(o,e)}}
 const o=tlNah(2.700,o=>o.name&&tlFrei(o));if(!o)return null;return{l:o.k==='Rued'?'Mit Familie Rüdisüli reden':o.name==='Zoll'?'Mit dem Zoll reden':'Mit '+o.name+' reden',k:o.i,f:()=>tlRede(o)}});
// Gewöhnliche Leute kommen zuletzt dran, damit sie Theken und Automaten nicht verdecken
const tlSpaet=()=>{const o=P.mode>1?null:tlNah(1.500,o=>!o.name&&o.k!=='laden'&&o.k!=='kunde'&&tlFrei(o));return o?{l:o.k==='kind'?'High Five':'Ansprechen',k:o.i,f:()=>{if(o.k==='kind'){tAct('tlh',o.i);return}tlBlick(o);SFX.murmel();sag_(o,pick((TLS[o.k]||TLS.geh)[0]))}}:null};

// ───────── Klaps: Stempeltische, Thunfisch, Gebote, Leute ─────────
TKLAPS.push((x,z)=>{
 if(P.tun>now){tlWurf();return true}
 for(let i=0;i<TSTP.length;i++){const[a,y,b]=TSTP[i],d=hypot(a-x,b-z);if(d<1.900&&abs(P.y-y)<1.600&&(d<.8||((a-x)*sin(P.yaw)+(b-z)*cos(P.yaw))/d>.2)){puff(TX+a,y+1,b,8,1.500,2);setBebe(.12);passStempel(i);return true}}
 let da=false;const e=tEreig(2);if(e&&e.t<TLAE&&tlMarkt(x,z)){tAct('tlg');da=true}
 const o=tlNah(2.500,tlFrei);if(o){if(o.k==='kind')tAct('tlh',o.i);else tLeutWirf(o.i,(o.x-P.x)*.6+sin(P.yaw)*.5,(o.z-P.z)*.6+cos(P.yaw)*.5);return true}return da});
TTREF.push(n=>{for(const o of TLEUT)if(tlFrei(o)&&o.k!=='kind')n(o,(a,b)=>tLeutWirf(o.i,a,b))});

// ───────── Ereignis 0: drei Sekunden Verspätung ─────────
const tlBiegt=(o,e)=>{if(o.k==='kind'||o.k==='Rued'||!tlFrei(o))return 0;const t=e.t-(o.i%26)*.45;if(t<0||e.t>37)return 0;const q=t%9;return q<4.500?sst(0,.5,q)*(1-sst(3.700,4.500,q)):0};
const TLGE=[['Trockenfisch in Geschenkpapier',1],['Eine Entschuldigung, gerahmt',0],['Drei Sekunden, in einer Dose',0],['Ein halber Fahrplan',0],['Ein warmes Handtuch',0]];
function tlEnt(o,e){o.ent=e.n;const t=e.t-(o.i%26)*.45,q=t%9,l=q<1.500?5:q<2.800?3:1;if(P.entN!==e.n){P.entN=e.n;P.entZ=0}P.entZ++;SFX.tlsorry();tlBlick(o);geld(l);gain(4);puff(o.x,o.y+1.200,o.z,10,1.500,2);const g=TLGE[(o.i+P.entZ)%5];if(g[1])S.en=min(magen(),S.en+15);
 toast((l===5?'Blitzschnell! ':'')+g[0]+', '+l+' Stäbli');sag_(o,l===5?'So schnell! Verzeihung!':pick(['Nein, WIR entschuldigen uns!','Das können wir nicht annehmen. Doch.','Es wird nie wieder pünktlicher.']));
 if(P.entZ===5){inc('jkentsch');geld(10);gain(30);confetti(P.x,P.y+2,P.z,30);setTimeout(()=>toast('Fünfmal zurückentschuldigt!',1),900)}}

// ───────── Ereignis 2: Fischauktion ─────────
const TLAE=44,TLAK=[5,10,15.500,21,27,33,37.500],TLMK=[50,140],tlMarkt=(x,z)=>hypot(x-TLMK[0],z-TLMK[1])<15;let TLA=null,tlFlug=[];
const tlNeuA=n=>({n,p:3,by:'',i:0,m:0,aus:0});
TEV.tlg=(by,my)=>{const e=tEreig(2);if(!e||e.t>=TLAE)return;if(!TLA||TLA.n!==e.n)TLA=tlNeuA(e.n);const a=TLA;if(a.aus)return;a.p++;a.by=by;SFX.tlgebot();const o=TLEUT.find(o=>o.k==='Auk');if(my){gain(2);if(!P.gebT||now>P.gebT){P.gebT=now+4;toast('Das war ein Gebot: '+a.p+' Stäbli')}}if(o)sag_(o,a.p+' Stäbli! '+(my?'Der Pinguin!':'Noch ein Pinguin!'))};
function tlAukt(e){if(!TLA||TLA.n!==e.n)TLA=tlNeuA(e.n);const a=TLA,o=TLEUT.find(o=>o.k==='Auk'),nah=tlMarkt(P.x-TX,P.z),L=TLEUT.filter(q=>q.k==='biet'),wer=i=>L[(i*5+max(0,e.n))%L.length];
 while(a.i<TLAK.length&&e.t>TLAK[a.i]){const spat=e.t>TLAK[a.i]+1;a.p++;a.by='';if(!spat){const b=wer(a.i);b.geb=now;sfxAt('tlgebot',b.x,b.z,40);sag_(b,pick(['Ich! Also nein! Doch!',a.p+' Stäbli!','Hatschi! … Oh nein.']))}a.i++}
 const m=[3,TLAE-5,TLAE-2.600];if(a.m<3&&e.t>m[a.m]){a.m++;if(o){sfxAt('tlhammer',o.x,o.z,50);sag_(o,['Ein Thun! Vier Meter! Wer klapst, bietet!','Zum Ersten!','Zum Zweiten!'][a.m-1])}}
 if(e.t>=TLAE&&!a.aus){a.aus=1;if(e.t>TLAE+2)return;if(o){sfxAt('tlhammer',o.x,o.z,60);sag_(o,a.by?'Verkauft an den Pinguin für '+a.p+' Stäbli!':'Verkauft! An Herrn Hatschi.')}
  if(a.by===NET.me){geld(-min(a.p,max(0,CY().g|0)));P.tun=now+90;P.tunT=0;inc('jkthun');gain(40);confetti(P.x,P.y+2,P.z,40);SFX.fanfare();toast('Du besitzt jetzt einen Thunfisch. Vier Meter.',1);setTimeout(()=>toast('Klapsen: loswerden'),1500)}
  else if(!a.by){const b=wer(TLAK.length-1);tlFlug=[{x:TX+59,y:EBN+2,z:140,vx:(b.x-TX-59)*.9,vy:7,vz:(b.z-140)*.9,t:0,by:'',w:0,n:0}]}}}
function tlWurf(){P.tun=0;const w=P.yaw;SFX.swing();tAct('tlt',r2(P.x+sin(w)*1.500),r2(P.y+2.200),r2(P.z+cos(w)*1.500),r2(w%TAU));P.vx-=sin(w)*4;P.vz-=cos(w)*4}
TEV.tlt=(by,my,x,y,z,w)=>{w=num(w,-7,7);x=num(x,TX-230,TX+230,TX);y=num(y,-2,120);z=num(z,-230,230);if(tlFlug.length>3)tlFlug.shift();tlFlug.push({x,y,z,vx:sin(w)*17,vy:6.500,vz:cos(w)*17,t:0,by,w,n:0});sfxAt('whoosh',x,z,60)};
function tlFische(dt){let k=0;const D=(x,y,z,w,p,r,s=1)=>{if(k<6)tlTun.setMatrixAt(k++,M4(x,y,z,p,w,r,s))};
 for(const q of tlFlug){q.t+=dt;if(!q.boden){q.vy-=17*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;const g=max(-.3,gl(q.x,q.z,q.y+.5)),me=q.by===NET.me;
   if(me||q.by==='')for(const o of TLEUT)if(tlFrei(o)&&o.k!=='kind'&&o.k!=='Auk'&&hypot(o.x-q.x,o.z-q.z)<2.600&&abs(o.y+1-q.y)<2.400){if(me)tLeutWirf(o.i,q.vx,q.vz);else tlFall(o,q.vx/9,q.vz/9,4);if(++q.n===3&&me){gain(30);toast('Drei auf einen Fisch!',1)}}
   if(play&&!me&&hypot(P.x-q.x,P.z-q.z)<2&&abs(P.y+.7-q.y)<2&&!q.tr){q.tr=1;const l=hypot(q.vx,q.vz)||1;hitMe(q.vx/l,q.vz/l,11,'Thunfisch')}
   if(aIn(q.x,q.y,q.z,.6)){q.vx*=-.3;q.vz*=-.3;q.x+=q.vx*dt*3;q.z+=q.vz*dt*3}
   if(q.y<=g+.5&&q.vy<0){q.y=g+.5;if(q.vy<-5){q.vy*=-.42;q.vx*=.6;q.vz*=.6;sfxAt('tlfisch',q.x,q.z,60,1.500);puff(q.x,q.y,q.z,20,5,4);if(hypot(P.x-q.x,P.z-q.z)<20)setBebe(.2)}else q.boden=q.t}}
  const b=q.boden?q.t-q.boden:0;D(q.x,q.y+(q.boden?abs(sin(b*9))*.5*max(0,1-b/6):0),q.z,q.w+(q.boden?sin(b*9)*.4:0),0,q.boden?PI/2:q.t*3,q.boden?max(.01,1-sst(7,8,b)):1)}
 tlFlug=tlFlug.filter(q=>q.t<20&&!(q.boden&&q.t-q.boden>8));
 // Auf dem Kopf: der eigene und jene der Mitspieler
 if(P.tun>now&&play){if(P.mode>2&&P.mode!==4){P.tun=0;toast('Der Thunfisch ist nicht mitgekommen.')}else{const s=scl()*(P.gr||1);if(P.mode===0){P.x-=P.vx*dt*.25;P.z-=P.vz*dt*.25}D(P.x,P.y+1.350*s+.5+sin(now*7)*.05,P.z,P.yaw+sin(now*2)*.12,0,sin(now*5)*.12);if(now>(P.tunT||0)){P.tunT=now+6;const o=TLEUT.find(o=>!o.name&&tlFrei(o)&&hypot(o.x-P.x,o.z-P.z)<7);if(o)sag_(o,pick(['Ist der noch zu haben? Nein? Gut.','Bitte nicht drehen!','Der schaut mich an.']))}}}
 else if(P.tun){P.tun=0;toast('Der Thunfisch ist von selbst gegangen.')}
 for(const r of remotes.values())if(fernW(r.x)&&tNetz(r,tlNz)===1)D(r.x,r.y+1.700,r.z,r.yaw,0,sin(now*5)*.12);
 // Während der Auktion liegt er auf dem Podest
 const e=tEreig(2);if(e&&e.t<TLAE)D(TX+57,EBN+1.250+abs(sin(now*8))*.12*(sin(now*.9)>.6?1:0),139.300,.2,0,PI/2);
 tlTun.count=k;tlTun.visible=k>0;tlTun.instanceMatrix.needsUpdate=true}
const tlNz=TNETZ.push(()=>P.tun>now?1:0)-1;

// ───────── Aufbau ─────────
TBAU.push(function*(g){TLEUT.length=0;tlFlug=[];TLA=null;const V=[];for(let i=0;i<TLTR.length;i++){const[C,B,K,h,H_,ex,o={},hs]=TLTR[i](),q=HBAS(C,B,K,HAUT[h],HAAR[H_],o);yield i/TLTR.length*.8;V.push({b:merge([...q.b,...q.f,...q.h,...ex]),a:hs?HBAS(C,hs,K,HAUT[h],HAAR[H_],o).arm:q.arm,l:q.leg,l1:q.l1,l2:q.l2,f:mGrob(C,B,HAUT[h],HAAR[H_])});yield i/TLTR.length*.8}
 TLM=menge(g,V,14);yield .85;
 TLROH.forEach((q,i)=>{const o={i,fl:-99,nass:0,weg:0,ph:i*1.700%9,sp:0,sc:1,ab:0,ox:0,oz:0,...q};if(o.p){o.S=[0];for(let j=1;j<o.p.length;j++)o.S.push(o.S[j-1]+hypot(o.p[j][0]-o.p[j-1][0],o.p[j][1]-o.p[j-1][1]));o.L=o.S[o.S.length-1]}else if(!o.kr){o.sx=o.x;o.sz=o.z;o.sw=o.yaw;o.ss=0;o.sy=o.y}o.x=TX+(o.sx||0);o.z=o.sz||0;o.y=o.sy??EBN;TLEUT.push(o)});TLSUNA=TLEUT.find(o=>o.k==='Suna');TLOKA=TLEUT.find(o=>o.k==='Okawari');
 const im=(q,n)=>{const o=new T.InstancedMesh(q,SHINY,n);o.frustumCulled=false;o.castShadow=true;o.count=0;g.add(o);return o};
 tlHut=im(merge([[LOFT([[0,1.250,1.250,0],[.05,1.200,1.200,0],[.07,.62,.62,0],[.36,.5,.5,0],[.42,.3,.3,0]],24).rotateX(-PI/2),p=>p.y>.08&&p.y<.17?'#d8322f':sin(hypot(p.x,p.z)*50)>0?'#e6cf94':'#d0b06c']]),12);
 tlGab=im(merge([[RBX(.42,.3,.42),'#d8322f'],[RBX(.44,.31,.08),'#ffc22e'],[RBX(.08,.31,.44),'#ffc22e'],[sph(8,6),'#ffc22e',M4(.07,.19,0,0,0,.5,.1,.05,.06)],[sph(8,6),'#ffc22e',M4(-.07,.19,0,0,0,-.5,.1,.05,.06)]]),24);yield .92;
 tlRech=mesh(merge([[cyl(.025,.025,2.300,7),'#c9a45e',M4(0,0,0,PI/2)],[RBX(.8,.05,.08),'#8a6242',M4(0,0,1.150)],...[-3,-2,-1,0,1,2,3].map(i=>[RBX(.03,.16,.03),'#8a6242',M4(i*.115,-.08,1.160)])]),SHINY);g.add(tlRech);
 // Thun: 4 m, Kopf bei +x, damit er quer auf dem Kopf liegt
 const r=[[-1.700,.1],[-1.300,.3],[-.5,.52],[.4,.6],[1.200,.48],[1.700,.26],[1.950,.06]];tlTun=im(merge([[LOFT(r.map(([x,q])=>[x,q*1.500,q*2,0]),18).rotateY(PI/2),p=>p.y>.12?'#27406e':p.y>-.08?'#5d7fa8':'#e6edf4'],
  ...[-1,1].flatMap(s=>[[sph(10,8),'#fff',M4(1.350,.1,s*.3,0,0,0,.12,.12,.07)],[sph(8,6),'#10131f',M4(1.370,.1,s*.36,0,0,0,.065,.065,.04)],[sph(10,6),'#27406e',M4(.45,-.18,s*.55,s*.5,s*.5,0,.4,.04,.17)],[sph(10,6),'#27406e',M4(-1.850,s*.38,0,0,0,s*-.6,.2,.5,.05)]]),[sph(10,6),'#ffc22e',M4(0,.68,0,0,0,.6,.16,.4,.04)],...[0,1,2,3].map(i=>[new T.ConeGeometry(.05,.14,4),'#ffc22e',M4(-.55-i*.22,.45-i*.055,0,0,0,.4)])]),6);yield 1});
TWEG_.push(()=>{TLM=tlHut=tlGab=tlRech=tlTun=TLSUNA=TLOKA=null;TLEUT.length=0;tlFlug=[];P.tun=0});

// ───────── Jedes Bild ─────────
let tlRedT=0;
TTAKT.push(dt=>{if(!TLM)return;if(!tlSpat){tlSpat=1;TCTX.push(tlSpaet)}const t=ck(),e0=tEreig(0),e2=tEreig(2);if(e2)tlAukt(e2);
 TLM.neu();let h=0,gb=0;const wart=tlWart();
 for(const o of TLEUT){
  if(o.p)tlWeg(o,t);else if(o.kr){const a=t*o.sp/o.kr[2]+o.ph0,R=o.kr[2]+.7*sin(a*3+o.i);o.sx=o.kr[0]+cos(a)*R;o.sz=o.kr[1]+sin(a)*R;o.sw=atan2(-sin(a),cos(a));o.ss=o.sp}
  if(o.tu)o.tu(o,t);const w={...o.w},q=now-o.fl;let x=TX+o.sx,z=o.sz,yaw=o.sw,sp=o.ss,gy=0;const da=(x-cam.position.x)**2+(z-cam.position.z)**2<32400,sy=o.sy??(da?gl(x,z,tHoch(x,z)+.6):o.y);let y=sy;
  if(o.weg>now){o.x=x;o.z=z;o.y=y;continue}
  if(q<2.900){ // fliegen und liegen bleiben
   const k=min(1,q/1.350);x=o.fx+o.ox*k;z=o.fz+o.oz*k;y=lerp(o.fy,o.gy,k);yaw=o.yaw;w.sit=w.hark=w.zeig=w.buch=w.ess=w.tuck=w.wink=w.up=0;w.panik=k<1;sp=0;
   if(o.st===1){gy=sin(k*PI)*1.400;w.m=M4(0,0,0,0,sst(0,1,k)*TAU*(o.k==='Jikan'?11:6),.18*sin(q*16)*(1-k))}
   else if(o.st===2){gy=abs(sin(k*PI*3))*(1-k)*4;w.m=M4(0,.9,0,q*7*(1-k*.2)).multiply(M4(0,-.9,0))}
   else if(o.st===3){gy=sin(k*PI)*7;w.m=M4(0,.9,0,0,0,k*TAU*2).multiply(M4(0,-.9,0))}
   else if(o.st===4)w.m=M4(0,.25,0,PI/2*sst(0,.15,k)*(1-sst(2.200,2.850,q)));
   else{gy=sin(k*PI)*2.800;w.m=M4(0,.9,0,-k*TAU*2).multiply(M4(0,-.9,0))}
   if(k>=1&&o.st!==1&&o.st!==4){const l=1-sst(2.200,2.850,q);w.m=M4(0,.22*l,0,-PI/2*l);w.panik=q<1.900}
   if(k>=1&&!o.auf){o.auf=1;sfxAt('dumpf',x,z,40);puff(x,y+.2,z,8,2,1)}
  }else if(o.reit>now){o.auf=0;x=o.rx;z=o.rz;y=o.ry;yaw=o.rw;sp=o.rv;o.ox=x-TX-o.sx;o.oz=z-o.sz;w.sit=w.hark=w.zeig=w.buch=w.ess=w.tuck=w.up=0;w.panik=sp>3.500}else{o.auf=0;if(o.nass>now){ // Hut über den Augen: blind umherlaufen und Leute rammen
    if(!o.bl){o.bl=1;o.bw=o.ph;o.ox=o.x-x;o.oz=o.z-z;o.by=o.y}o.bw+=sin(now*1.300+o.ph)*dt*2.200;const X=o.x+sin(o.bw)*3*dt,Z=o.z+cos(o.bw)*3*dt,g_=gl(X,Z,o.by+.3);if(aIn(X,o.by+.9,Z,.4)||g_<1||abs(g_-o.by)>.8||hypot(X-TX-o.sx,Z-o.sz)>11){o.bw+=2.300;if(Math.random()<.3)sfxAt('dumpf',o.x,o.z,25)}else{o.ox=X-x;o.oz=Z-z;o.by=g_}x+=o.ox;z+=o.oz;y=o.by;yaw=o.bw;sp=3;w.sit=w.hark=w.buch=w.ess=w.zeig=w.tuck=0;w.panik=1;
    for(const p of TLEUT)if(p!==o&&tlFrei(p)&&!(p.nass>now)&&p.k!=='kind'&&hypot(p.x-x,p.z-z)<.9&&abs(p.y-y)<1){tlFall(p,sin(o.bw),cos(o.bw),4);sfxAt('squawk',p.x,p.z,35);sag_(p,pick(['Der Hut hat Vorfahrt?','Schauen Sie doch! Ach so.','Grosser Hut. Kein Mensch.']))}
   }else{if(o.bl){o.bl=0;sfxAt('schrumpf',o.x,o.z,40)}
    const d=hypot(o.ox,o.oz);if(d>.05){const s=min(d,(3.200+o.ss)*dt);o.ox-=o.ox/d*s;o.oz-=o.oz/d*s;x+=o.ox;z+=o.oz;yaw=atan2(-o.ox,-o.oz);sp=3;y=gl(x,z,max(sy,o.y)+.3);w.sit=w.hark=w.buch=w.ess=w.up=0}else o.ox=o.oz=0}
   if(o.hf&&now-o.hf<.9){gy=sin((now-o.hf)/.9*PI)*.9;w.up=1}
   const d2=(P.x-x)**2+(P.z-z)**2;if(!o.sitzt&&!o.kr&&!hypot(o.ox,o.oz)&&(o.name&&!o.p&&d2<30||o.red>now)&&abs(P.y-y)<2){yaw=atan2(P.x-x,P.z-z);if(o.red>now)w.zeig=0;if(o.k===wart)w.wink=1}
   if(o.geb&&now-o.geb<2){w.up=1;w.sit=0}
   const b=e0?tlBiegt(o,e0):0;if(b>0&&!(o.nass>now)){w.bow=b*(w.sit?.5:1.050);w.hark=w.buch=w.ess=w.zeig=w.up=0;w.schieb=1;if(b>.9&&d2<64&&o.sg!==e0.n&&now>tlRedT){o.sg=e0.n;tlRedT=now+1.100;sag_(o,pick(['Drei Sekunden! Es tut uns leid!','Wie konnte das geschehen!','Bitte nehmen Sie das!']));sfxAt('tlsorry',x,z,25,.7)}
     if(gb<24&&d2<1200&&o.ent!==e0.n&&!w.sit){const v=.62+.45*b,H_=1.370-.82*b;tlGab.setMatrixAt(gb++,M4(x+sin(yaw)*v,y+H_*o.sc,z+cos(yaw)*v,0,yaw,0,o.sc))}}}
  // Glatt drehen, damit niemand umspringt
  if(q>=2.900&&!o.kr){const a=adiff(yaw,o.yaw??yaw);yaw=(o.yaw??yaw)+a*min(1,dt*8)}
  o.x=x;o.y=y;o.z=z;o.yaw=yaw;
  if(da){TLM.put(o.v,{x,y,z,yaw,ph:o.ph,sp,sc:o.sc},{...w,gy});if(o.nass>now&&h<12){const k=clamp((20-(o.nass-now))*2.500,0,1)*min(1,(o.nass-now)*3);tlHut.setMatrixAt(h++,M4(x,y+gy+1.480*o.sc,z,.1*sin(now*9),yaw,.1*cos(now*8),lerp(.45,1.250,k)))}
   if(o===TLSUNA){tlRech.visible=true;const s=.22*sin(t*2);tlRech.position.set(x+sin(yaw)*(.85+s),y+.55+gy,z+cos(yaw)*(.85+s));tlRech.rotation.set(.36,yaw,0,'YXZ')}}else if(o===TLSUNA)tlRech.visible=false}
 TLM.fertig();tlHut.count=h;tlGab.count=gb;tlHut.visible=h>0;tlGab.visible=gb>0;tlHut.instanceMatrix.needsUpdate=tlGab.instanceMatrix.needsUpdate=true;tlFische(dt);
 // Ab und zu sagt jemand in der Nähe etwas
 if(play&&now>tlRedT&&!e0){tlRedT=now+3.500+Math.random()*4;const L=TLEUT.filter(o=>tlFrei(o)&&hypot(o.x-P.x,o.z-P.z)<9&&abs(o.y-P.y)<3);if(L.length){const o=pick(L);sag_(o,pick((TLS[o.k]||TLS.geh)[0]),o.sc<1?1.700:2.350);sfxAt('murmel',o.x,o.z,20,.5)}}
});

// ───────── Karte ─────────
const tlWer=n=>{const o=TLEUT.find(o=>o.k===n);return o?[o.x-TX,o.z]:[0,0]},
 tlZielP=()=>{const n=S.jk|0,F=jkF();if(P.tiD&&(n===12||n===13)){const o=n===12&&!F&&tiO.find(o=>!o.ok&&ck()-o.t<27);return n===13?[TIX+18.500,-5.700]:F?[TIX-10,-7]:[o?TIX-17+o.b*3:TIX-4,13.500]}return n===1?F?tlWer('Jikan'):[TSTP[0][0],TSTP[0][2]]:n===2?F?tlWer('Yuge'):[TROH[0][0],TROH[0][2]]:n===3?F?tlWer('Okawari'):[BEK[0]+11,BEK[1]+14]:n===4?F?tlWer('Okawari'):P.toA?[-90,-90]:[-34,42]:n===9||n>9&&n<12&&F?tlWer('Okawari'):n===10||n===11&&!klein()?[-73,-107]:n===12&&!F||n===12||n===13?[-29.100,41.450]:null};
TZIEL.push(dot=>{TSTP.forEach(([x,,z],i)=>{if(!((S.pt|0)>>i&1)&&i<7)dot(TX+x,z,'#fff6ea',3.500,'#d8322f')});if(tEreig(2))dot(TX+TLMK[0],TLMK[1],'#5d9fe8',6+2*sin(now*7),'#fff');const z=tlZielP();if(z)dot(TX+z[0],z[1],'#ffc22e',7+1.500*sin(now*6),'#fff')});
// ═════════ Dinge von Tokoro: Quellwasser, Becken mit Berg, Automaten, Kiesgarten, Kapselhotel, Rettiche, Riesensocke, Läden ═════════
// Modi: 79 auf einem wandernden Automaten, 81 Reitfisch, 82 Schirmsegel. Zustand am Pinguin: P.toE Eimer voll, P.toA trägt einen Automaten
Object.assign(SFX,{
 schub:()=>{hiss(240,.22,.6,1,520);tone(110,70,.1,.45,'triangle',.2,.002)},
 kipp:()=>{hiss(180,.5,.8,.8,70);tone(70,34,.4,.6,'sine',.05);for(let i=0;i<6;i++)tone(700+i*170,300,.05,.14,'square',.1+i*.06,.002)},
 schwapp:()=>{hiss(700,.4,.7,.7,2400,0,.03);hiss(1800,.35,.35,1,400,.22)},
 sing:()=>{const n=[262,294,330,392,349,330,294,392,440,392,262];n.forEach((f,i)=>vox([f*.97,f*1.02,f*(i%3?.99:.9)],.3,.42,{at:i*.31,vib:9,vr:6,br:.1}))},
 applaus:()=>{for(let i=0;i<34;i++)hiss(1300+i%7*260,.04,.22,1.5,1100,i*.06)},
 wring:()=>{tone(420,190,.35,.2,'sawtooth',0,.05);hiss(900,.5,.4,1,300,.1)}});
const tdLetzt=[],tdImmer=m=>{(TCTX.immer??={})[m]=1},tdM=new T.Matrix4(),tdX=()=>P.x-TX,tdPer=(o,X,y,z)=>({ph:0,get x(){return o?.().x??X},get y(){return o?.().y??y},get z(){return o?.().z??z}});
const tdIM=(g,q,n,m=tM,s=true)=>{const o=new T.InstancedMesh(q,m,n);o.frustumCulled=false;o.castShadow=s;o.receiveShadow=true;o.count=0;g.add(o);return o};
const tdWelt=x=>x<1500?x+TX:x;                                          // Leute dürfen ihren Ort örtlich oder in Weltmassen führen
const tdLeute=()=>typeof TLEUT==='undefined'?[]:TLEUT;
const tdEss=n=>{S.en=min(magen(),S.en+n);SFX.eat();gain(1)},tdZahl=n=>{if(CY().g<n)return false;geld(-n);SFX.kasse();return true};

// ───────── Grosses Becken mit Dampf und dem Berg ─────────
const TDBERG={g:null,x:BEK[0],y:TER-.6,z:BEK[1],h:14,wach:0,klaps:null}; // wach: Teil D schaltet damit Atmung, Schneekappe und Klapse hier ab
let tdKap=null,tdDampf=null,tdKapN=0,tdKapV=0,tdBlub=0,tdBZ=0;const TDDA=[];
const tdFels=p=>{const n=sin(p.x*1.7+sin(p.y*2.1))*sin(p.z*1.9+p.y)+.4*sin(p.y*5+p.x);return n>.55?'#7f9a62':n>.1?'#8f8b90':n>-.5?'#77747c':'#625f69'};
const tdBeule=(g,a)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+a*(sin(x*5+y*3)*sin(z*6+1)+.5*sin(y*11+x*4));p.setXYZ(i,x*k,y*k,z*k)}g.computeVertexNormals();return g};
TBAU.push(function*(g){
 const m=patch(new T.MeshStandardMaterial({color:'#8fd6d2',roughness:.12,transparent:true,opacity:.84,depthWrite:false}),'tdbad',{color:`vec2 q_=vWP.xz;float r_=length(q_-vec2(${(TX+BEK[0]).toFixed(1)},${BEK[1].toFixed(1)}));float w_=caus(q_*.09,t*.7)+.6*caus(q_.yx*.05+.4,t*.5);diffuseColor.rgb=mix(vec3(.36,.72,.70),vec3(.70,.93,.88),smoothstep(11.,17.,r_))+w_*.16;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.97),smoothstep(.35,.0,abs(r_-6.2-.3*vn(q_*2.+t)))*.7+smoothstep(.4,.0,abs(r_-16.7-.35*vn(q_*2.-t)))*.6);`,normal:`normal=normalize(normal+vec3(vn(vWP.xz*1.7+t*.7)-.5,0.,vn(vWP.zx*1.9-t*.6)-.5)*.18);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*.16;`});
 const w=new T.Mesh(new T.CircleGeometry(16.9,48).rotateX(-PI/2),m);w.position.set(TX+BEK[0],TER-.09,BEK[1]);w.renderOrder=2;g.add(w);yield .1;
 // Der Berg. Wer genau hinschaut, sieht einen Bauch, zwei Arme und einen Schnabel
 const G=TDBERG.g=new T.Group();G.position.set(TX+BEK[0],TDBERG.y,BEK[1]);G.rotation.y=PI/2;g.add(G);
 const K=(a,b,c,x,y,z,rx=0,rz=0,f=tdFels)=>[tdBeule(new T.IcosahedronGeometry(1,5),.035),f,M4(x,y,z,rx,0,rz,a,b,c)];
 const B1=[K(5.700,6.600,5.500,0,4.600,0),K(3.500,3.300,3.400,0,11.300,.2),K(1.300,4,2.300,5.200,5,.6,0,.2),K(1.300,4,2.300,-5.200,5,.6,0,-.2),K(4.300,5,1.500,0,4.200,4.500,0,0,p=>{const n=sin(p.y*3.4+sin(p.x))*.5+.5;return n>.8?'#8fa874':n>.4?'#a5a1a3':'#959197'}),
  K(.9,.5,1.500,0,10.900,3.600,.12,0,p=>p.y>10.950?'#9a8a5e':'#7f7357'),...[-1,1].map(s=>[LIMB([[s*.7,11.900,3.180],[s*1.250,11.700,3.120],[s*1.900,11.950,2.800]],[.05,.1,.04],6),'#45424c']),...[-1,1].map(s=>K(1.500,.7,2,s*2.300,.5,5))];yield .2;G.add(mesh(merge(B1),FAB));yield .3;
 G.add(mesh(merge([...[[4.300,8.600,1.200],[-4.600,8.300,-.6],[-3,9.300,-2.800],[2.800,9.600,-2.900]].flatMap(([x,y,z],i)=>[[cyl(.1,.16,1.500,6),'#5b4030',M4(x,y+.6,z)],...[0,1].map(k=>[new T.IcosahedronGeometry(.9-k*.25,1),k?'#4f8a52':'#2f6b46',M4(x,y+1.500+k*.75,z,0,i,0,1,.8,1)])])]),FAB));yield .4;
 tdKap=mesh(merge([[tdBeule(new T.SphereGeometry(1,24,10,0,TAU,0,PI*.52),.05),p=>p.y<.2?'#c9d8ea':'#f7faff',M4(0,0,0,0,0,0,3.300,2.200,3.200)]]),FAB);tdKap.position.set(0,12.750,.1);G.add(tdKap);
 TDBERG.fest=[addS({t:1,x:TX+BEK[0],z:BEK[1],r:5.500,y0:TER-2,y1:TER+9}),addS({t:1,x:TX+BEK[0],z:BEK[1],r:3.200,y0:TER+8,y1:TER+14})];yield .6;
 {const k=document.createElement('canvas');k.width=k.height=64;const x=k.getContext('2d'),d=x.createRadialGradient(32,32,2,32,32,32);d.addColorStop(0,'rgba(255,255,255,.5)');d.addColorStop(.5,'rgba(255,255,255,.2)');d.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=d;x.fillRect(0,0,64,64);
  tdDampf=tdIM(g,new T.PlaneGeometry(1,1),30,new T.MeshBasicMaterial({map:new T.CanvasTexture(k),transparent:true,depthWrite:false,color:'#fff3ee'}),false);tdDampf.receiveShadow=false;tdDampf.renderOrder=4;const r=rng(41);TDDA.length=0;for(let i=0;i<30;i++){const a=r()*TAU,q=7+r()*9.500;TDDA.push(i<24?[BEK[0]+cos(a)*q,TER,BEK[1]+sin(a)*q,3+r()*3,r()]:[-88.500+r(),TER+8.800,-101+r(),2+r()*2,r()])}}
});
const tdImBad=()=>{const d=hypot(tdX()-BEK[0],P.z-BEK[1]);return d<16.400&&d>5&&P.y<TER+.6&&P.y>TER-2},tdStufe=[1.350,1.700,2.050];
function tdBergKlaps(){if(TDBERG.wach)return false;const dx=BEK[0]-tdX(),dz=BEK[1]-P.z,d=hypot(dx,dz);if(d>8.300||P.y>TER+3||(dx*sin(P.yaw)+dz*cos(P.yaw))/d<.3)return false;if(TDBERG.klaps?.())return true;tAct('tdb');return true}
TEV.tdb=(by,my)=>{tdKapV=1;tdBZ=now+.9;sfxAt('dumpf',TX+BEK[0],BEK[1],90);sfxAt('blub',TX+BEK[0],BEK[1],90);puff(TX+BEK[0]+7,TER,BEK[1],26,3,4);if(my){setBebe(.2);gain(4);inc('jkberg');toast(pick(['Der Berg gibt nach. Er ist weich.','Der Berg gluckst. Das ist die Geologie.','Etwas Schnee fällt herunter. Er seufzt.','Laut Schild soll man ihn nicht kitzeln.']))}};
TTAKT.push(dt=>{if(!tDa(...BEK,190))return;
 if(!TDBERG.wach){const n=floor(ck()/75);if(n!==tdKapN){tdKapN=n;tdKapV=1}tdKapV=max(0,tdKapV-dt*.6);const w=(n*2.400)%TAU,q=.12+.1*sin(n*1.7);tdKap.rotation.x=lerp(tdKap.rotation.x,q*cos(w)+tdKapV*.12*sin(now*13),dt*3);tdKap.rotation.z=lerp(tdKap.rotation.z,q*sin(w),dt*3);tdKap.position.x=lerp(tdKap.position.x,sin(w)*.5,dt*2);const s=1+.006*sin(now*.9)+(tdBZ>now?.012*sin(now*28):0);TDBERG.g.scale.set(s,1+(s-1)*.6,s);
  if(now>tdBlub){tdBlub=now+6+Math.random()*7;const a=Math.random()*TAU;sfxAt('blub',TX+BEK[0],BEK[1],60);for(let i=0;i<4;i++)puff(TX+BEK[0]+cos(a+i*.1)*7,TER,BEK[1]+sin(a+i*.1)*7,5,.6,1.800,3)}}
 if(tDa(...BEK,130)){const c=cam.quaternion,v=new V3(),s=new V3();TDDA.forEach(([x,y,z,q,f],i)=>{const k=(now*.09+f)%1;v.set(TX+x+sin(now*.3+i)*.8+k*1.500,y+k*5,z);s.setScalar(q*(.5+k)*min(1,k*5,(1-k)*3)*clamp((cam.position.distanceTo(v)-7)/7,0,1));tdDampf.setMatrixAt(i,tdM.compose(v,c,s))});tdDampf.count=30;tdDampf.instanceMatrix.needsUpdate=true}else tdDampf.count=0;
 // Sitzen und wachsen
 if(play&&P.mode<2&&tdImBad()){if(P.sp>3)P.tdB=max(0,(P.tdB||0)-dt);else P.tdB=(P.tdB||0)+dt;const n=min(3,floor(P.tdB/3));if(Math.random()<dt*5)puff(P.x+rnd(-.5,.5),TER,P.z+rnd(-.5,.5),2,.6,1.500,2);S.en=min(magen(),S.en+dt*.8);
  if(n>(P.tdBs||0)){P.tdBs=n;wachs(tdStufe[n-1],30);SFX.wachs();toast(['Es kribbelt. Du bist grösser geworden.','Noch grösser. Der Schal spannt.','Doppelt so gross! Klapse treffen jetzt rundherum.'][n-1],n===3);if(n===3){P.grB=now+40;gain(20);inc('jkbad')}}
  else if(n===3&&P.grT-now<20){wachs(tdStufe[2],30);P.grB=now+40}}else if(P.tdB){if(!tdImBad()){P.tdB=0;P.tdBs=0}}
});

// ───────── Quellwasser: Eimer füllen, ausschütten, quellen lassen ─────────
const tdEimG=()=>merge([[cyl(.27,.21,.42,16),p=>abs(p.y+.1)<.03||abs(p.y-.12)<.03?'#8f95a8':floor(atan2(p.x,p.z)*3)%2?'#c98f5a':'#b57a48',M4()],[cyl(.24,.24,.02,16),hdr(.5,1.300,1.250),M4(0,.18,0)],[new T.TorusGeometry(.25,.018,6,16,PI),'#8f95a8',M4(0,.2,0)]]);
// Alles, was sonst noch aufquillt: Koffer 0, Fische 1, Schirme 2, Wäsche 3. y absolut, gr: Grösse im gequollenen Zustand
const TDQ=[],TDQG=[3.600,3.200,3.400,3];let tdQM=[];
{const n=(k,x,y,z,yaw,l=0)=>TDQ.push({i:TDQ.length,k,x,y,z,yaw,l,t:0,s:1,w:0,frei:0});
 [[-4.600,2.200,218,.4],[-29,EBN,151.500,1],[4.600,EBN,122,2],[-3.200,EBN,99,.2],[3.300,EBN,60,1.300],[-42,EBN,107,2.200],[29,EBN,150,.6],[-6,EBN,27,2.800]].forEach(a=>n(0,...a));
 [[36.200,137,.2],[38,136.200,1.400],[36.800,143.300,.5],[45,136.500,2],[46.200,143,.9],[44,142.500,2.700]].forEach(([x,z,w])=>n(1,x,EBN+1.080,z,w));
 [[-3.900,99.600],[-3.900,97.800],[-3.900,96],[3.900,89]].forEach(([x,z],i)=>n(2,x,EBN,z,i));
 for(let i=0;i<8;i++)n(3,(i<4?111.500:137.500)+(i%4)*2.500,EBN+3.200,90,0,i%4)}
const tdFis=()=>merge([[LOFT([[-.95,.03,.03,0],[-.7,.18,.24,0],[-.1,.36,.5,0],[.4,.32,.44,0],[.75,.12,.18,0]],14),p=>p.y>.08?'#3f6fa8':p.y>-.06?'#8fc0dc':'#f1f6fa'],[LOFT([[-.2,.04,.05,0],[.2,.05,.62,0]],8),'#2f5a90',M4(0,0,-.98,0,PI,0)],...[-1,1].flatMap(s=>[[SPH,'#fff',M4(s*.14,.07,.52,0,0,0,.065)],[SPH,'#10131f',M4(s*.175,.07,.55,0,0,0,.035)],[RBX(.3,.03,.16),'#2f5a90',M4(s*.27,-.1,.15,0,s*.5,s*-.4)]]),[LOFT([[-.3,.03,.03,0],[0,.03,.3,0],[.3,.02,.05,0]],6),'#2f5a90',M4(0,.24,0)]]);
const tdSchG=()=>merge([[new T.SphereGeometry(1,16,5,0,TAU,0,PI*.36),p=>floor((atan2(p.x,p.z)/TAU+1)*8)%2?'#d8322f':'#fff6ea',M4(0,.92,0,0,0,0,.92,.75,.92)],[cyl(.025,.025,1.700,6),'#5b3a28',M4(0,.85,0)],[new T.TorusGeometry(.09,.022,6,10,PI),'#5b3a28',M4(.09,.03,0,PI)]]);
const tdWaG=[()=>merge([[RBX(.26,.7,.09),p=>floor((p.y+3)*7)%2?'#e8364f':'#fff6ea',M4(0,-.35,0)],[RBX(.5,.24,.09),'#2f5fa8',M4(.13,-.75,0)]]),()=>merge([[RBX(.8,.8,.07),'#1fae9a',M4(0,-.42,0)],[RBX(.3,.3,.07),'#1fae9a',M4(.5,-.17,0,0,0,-.4)],[RBX(.3,.3,.07),'#1fae9a',M4(-.5,-.17,0,0,0,.4)],[RBX(.36,.06,.08),'#fff',M4(0,-.42,.01)]])];
const tdOrt=o=>[o.x,o.y,o.z];
TBAU.push(function*(g){tdQM=[tdIM(g,merge([[RBX(1,.8,.42),'#ffffff',M4(0,.46,0)],[RBX(.4,.08,.08),'#30364d',M4(0,.93,0)],[RBX(.12,.82,.45),'#fff6ea',M4(-.3,.46,0)],[RBX(.12,.82,.45),'#fff6ea',M4(.3,.46,0)],...[-1,1].map(s=>[cyl(.07,.07,.1,8),'#1a1d2e',M4(s*.36,.06,0,PI/2)])]),8,SHINY),tdIM(g,tdFis(),18,SHINY),tdIM(g,tdSchG(),16,SHINY),tdIM(g,tdWaG[0](),4,FAB),tdIM(g,tdWaG[1](),4,FAB),tdIM(g,tdEimG(),14,SHINY)];yield .5;
 for(let i=0;i<8;i++)tdQM[0].setColorAt(i,col(FKOC[i%5]));tdQM[0].instanceColor.needsUpdate=true});
function tdGiess(){if(!P.toE)return false;P.toE=0;tAct('tdw',r2(P.x),r2(P.y),r2(P.z),r2(P.yaw%TAU));return true}
TKLAPS.unshift(tdGiess);
TEV.tdw=(by,my,a,b,c,d)=>{const x=num(a,TX-240,TX+240,TX),y=num(b,-5,120),z=num(c,-240,240),w=num(d,-9,9),fx=sin(w),fz=cos(w);sfxAt('schwapp',x,z,70);for(let i=1;i<9;i++)puff(x+fx*i*.55,y+1-.05*i,z+fz*i*.55,7,1.200+i*.16,1.500);let n=0;
 const trifft=(X,Y,Z,r=0)=>{const dx=X-x,dz=Z-z,l=hypot(dx,dz)-r;return l<5.600&&abs(Y-y)<4.500&&(l<.9||(dx*fx+dz*fz)/hypot(dx,dz)>.55)};
 for(const o of tdLeute())if(!(o.nass>now)&&trifft(tdWelt(o.x),o.y,o.z)){o.nass=now+20;n++;sfxAt('wachs',tdWelt(o.x),o.z,50)}
 for(const o of TDQ)if(!(o.t>now)&&!o.frei&&trifft(TX+o.x,o.y-(o.k===3?1.500:0),o.z)){o.t=now+20;n++;sfxAt('wachs',TX+o.x,o.z,50)}
 for(const o of TDR)if(!(o.nass>now)&&trifft(TX+o.x,EBN,o.z,o.s*.2)){o.nass=now+20;n++}
 for(const o of TDAU)if(!(o.nass>now)&&trifft(TX+o.X,o.Y,o.Z)){o.nass=now+20;n++}
 if(!my&&play&&P.mode<5&&trifft(P.x,P.y,P.z)){wachs(1.800,20);P.grB=now+20;toast('Quellwasser! Du gehst auf.',1);n++}if(my)for(const r of remotes.values())if(trifft(r.x,r.y,r.z))n++;
 if(my){if(n){inc('jkquell',n);gain(8*n);if(n>1)toast(n+' auf einen Schwapp!',1);else if(S.s.jkquell<3)toast('Es quillt. 20 Sekunden lang.')}else toast('Daneben. Der Boden ist jetzt sehr nass.')}};
function tdGross(k,r=0){let b=null,m=9;for(const o of TDQ)if((k<0||o.k===k)&&o.s>2&&!o.frei){const d=tNah(o.x,o.z,o.k===1?EBN+.5:o.y)-(k<0?1.700:0);if(d<m){m=d;b=o}}return m<3+r?b:null}
TTAKT.push(dt=>{const Z=[0,0,0,0,0],nah=tDa(0,130,260);for(const o of TDQ){const z=o.t>now?TDQG[o.k]:1,a=o.s;o.s=lerp(o.s,z,1-exp(-dt*(z>1?3:7)));if(a>1.400&&o.s<=1.400&&z===1){sfxAt('schrumpf',TX+o.x,o.z,50);puff(TX+o.x,o.y+.6,o.z,10,2,2)}if(z===1&&o.s<1.020){o.s=1;o.frei=0}
  const m=o.k===3?3+o.l%2:o.k,q=tdQM[m],i=Z[m]++,w=.05*sin(now*3+o.i)*(o.s>1.200?2:1);let s=o.s,y=o.y;if(o.k===1)y=o.y+(s-1)*.42;if(o.frei)s=.0001;const h=o.w>now?.25*sin((o.w-now)*22)*(o.w-now):0;q.setMatrixAt(i,M4(TX+o.x,y,o.z,o.k===3?w*2:o.k===2&&s<1.500?.2:0,o.yaw+(o.k===1&&s>1.200?sin(now*4)*.15:0),o.k===3?0:h+(o.k===0&&s>1.200?w:0),s*(o.k===0?1+h:1),s*(o.k===0?1-h:1),s))}
 // Reitfische und Segel der Spieler
 const F=(r,x,y,z,w,m)=>{if(m===81){const k=(r?r.grN||1:P.gr||1)<.6?1:3;tdQM[1].setMatrixAt(Z[1]++,M4(x,y-.18*k,z,.12*sin(now*9),w+.2*sin(now*8),0,k))}else if(m===82)tdQM[2].setMatrixAt(Z[2]++,M4(x,y-.2,z,.12,w,.1*sin(now*2),3.200))};if(play&&(P.mode===81||P.mode===82))F(0,P.x,P.y,P.z,P.yaw,P.mode);for(const r of remotes.values())if((r.mode===81||r.mode===82)&&fernW(r.x)&&Z[1]<18&&Z[2]<16)F(r,r.x,r.y,r.z,r.yaw||0,r.mode);
 // Eimer in den Flossen
 let e=0;const E=(x,y,z,w,g_)=>tdQM[5].setMatrixAt(e++,M4(x+sin(w)*.62*g_,y+.62*g_,z+cos(w)*.62*g_,0,w,0,g_));if(play&&P.toE&&P.mode<5)E(P.x,P.y,P.z,P.yaw,(P.gr||1)*scl());for(const r of remotes.values()){const a=tNetz(r,TDNZ);if(Array.isArray(a)&&a[5]===1&&e<13)E(r.x,r.y,r.z,r.yaw||0,.9)}
 for(let i=0;i<5;i++){tdQM[i].count=Z[i];tdQM[i].visible=nah;tdQM[i].instanceMatrix.needsUpdate=true}tdQM[5].count=e;if(e)tdQM[5].instanceMatrix.needsUpdate=true;
 if(play&&P.toE&&P.mode>4&&P.mode!==75)P.toE=0;
 // Koffer als Hüpfburg
 if(play&&(P.mode<2||P.mode===4)&&P.vy<=.5)for(const o of TDQ)if(o.k===0&&o.s>2){const c=cos(o.yaw),s=sin(o.yaw),dx=tdX()-o.x,dz=P.z-o.z,u=dx*c-dz*s,v=dx*s+dz*c,h=o.y+.88*o.s;if(abs(u)<.5*o.s+.2&&abs(v)<.21*o.s+.55){if(P.y>h-1.300&&P.y<h+.6||P.y<o.y+1.100&&P.mode<2){P.y=max(P.y,h);toAir(0);P.vy=min(17,11+(P.tdH=(P.tdHt>now?P.tdH||0:0)+1)*1.200);P.tdHt=now+4;o.w=now+.8;SFX.plopp();SFX.wupp();if(P.tdH===3){inc('jkhuepf');gain(15);toast('Dritter Hüpfer. Der Koffer war Handgepäck.',1)}}break}}
});
// Reitfisch
function tdFischAuf(o){o.frei=1;P.mode=81;P.tdf={o,t:min(o.t,now+20),v:0,n:0};o.t=P.tdf.t;P.x=TX+o.x;P.z=o.z;P.y=max(P.y,EBN+1.200);P.vy=6;SFX.up();SFX.schwapp();inc('jkfisch');gain(20);toast('Er ist einverstanden. Glaubst du.',1)}
function tdFischAb(k){const f=P.tdf;P.tdf=null;P.mode=0;toAir(0);P.vy=5;if(k){SFX.schrumpf();toast('Der Fisch ist wieder ein Fisch. Du auch.')}else f.o.t=0;P.toE=0}
TMODI[81]=(dt,wx,wz,mv,wy)=>{const f=P.tdf;if(!f){P.mode=0;return}f.d=max(0,(f.d||0)-dt);const v=f.d?22:12*mv,k=1-exp(-dt*2.500);if(mv)P.yaw+=adiff(wy,P.yaw)*min(1,dt*4);P.vx=lerp(P.vx,sin(P.yaw)*v,k);P.vz=lerp(P.vz,cos(P.yaw)*v,k);P.vy-=19*dt;P.x+=P.vx*dt;P.z+=P.vz*dt;P.y+=P.vy*dt;aCollide(P,1);const g=max(gl(P.x,P.z,P.y),-.4)+(klein()?.38:1.050);P.sp=hypot(P.vx,P.vz);
 if(P.y<=g){P.y=g;if(I.jump||I.jp){P.vy=11;SFX.wupp()}else{P.vy=P.sp>2?4.200:2.200}if(P.sp>2)SFX.blub();puff(P.x,P.y-1,P.z,5,2,2)}P.pitch=-P.vy*.03;P.roll=.1*sin(now*7);
 if(now>(f.s||0)&&P.sp>5){f.s=now+.25;for(const q of ziele(P.x,P.y,P.z,2.300)){const l=q.d||1;q.hit((q.x-P.x)/l,(q.z-P.z)/l);f.n++;if(f.n%5===0){toast(f.n+' umgeflossen!',1);gain(15)}}}
 if(now>f.t)tdFischAb(1)};
TKLM[81]=()=>{P.tdf.d=.5;SFX.schwapp();puff(P.x,P.y-.5,P.z,20,4,3)};TKAM[81]=()=>10;tdImmer(81);
// Schirm als Segel
TMODI[82]=(dt,wx,wz,mv,wy)=>{const f=P.tdf;if(!f){P.mode=0;return}const a=now*.25,bx=sin(a)*3,bz=cos(a)*3,k=1-exp(-dt*1.200);f.d=max(0,(f.d||0)-dt);const v=f.d?17:9;P.vx=lerp(P.vx,wx*mv*v+bx,k);P.vz=lerp(P.vz,wz*mv*v+bz,k);const h=max(gl(P.x,P.z,P.y),0)+(abs(tdX())<5&&abs(P.z-72)<44&&P.y<EBN+5?2.200:7+2*sin(now*.8));P.vy=lerp(P.vy,clamp((h-P.y)*.9,-3,5),1-exp(-dt*2));P.x+=P.vx*dt;P.z+=P.vz*dt;P.y+=P.vy*dt;aCollide(P,.6);P.sp=hypot(P.vx,P.vz);if(P.sp>1)P.yaw+=adiff(atan2(P.vx,P.vz),P.yaw)*min(1,dt*3);P.pitch=0;P.roll=.2*sin(now*2);if(I.jp||now>f.t){if(now>f.t){SFX.schrumpf();toast('Plopp. Der Schirm ist wieder ein Schirm.')}f.o.t=0;P.tdf=null;P.mode=0;toAir(0);P.vy=2}};
TKLM[82]=()=>{P.tdf.d=.8;SFX.whoosh();puff(P.x,P.y+1,P.z,14,3,1)};TKAM[82]=()=>11;
function tdSchirmAuf(o){o.frei=1;P.mode=82;P.tdf={o,t:now+24};o.t=now+24;P.vy=6;P.toE=0;SFX.whoosh();SFX.wupp();inc('jkschirm');gain(20);toast('Der Wind hat dich. Springen lässt los.',1)}
TCTX.push((x,z)=>{if(P.mode===81)return{t:'vonbord',f:()=>tdFischAb(0)};if(P.mode===79)return{t:'vonbord',f:tdUmAb};if(P.mode>1)return null;
 const f=tdGross(1);if(f)return{l:'Fisch besteigen',f:()=>tdFischAuf(f)};const s=tdGross(2);if(s)return{l:'Am Schirm festhalten',f:()=>tdSchirmAuf(s)};
 const d=hypot(x-BEK[0],z-BEK[1]);if(!P.toE&&!P.toA&&P.y>TER-3&&P.y<TER+3&&(d<19.500||hypot(x+101,z+88)<2.800))return{l:'Eimer füllen',f:()=>{P.toE=1;SFX.schwapp();puff(P.x,P.y+.8,P.z,10,1,2);if(!(S.s.jkquell>4))toast('Voll. Klapsen schüttet ihn aus.')}};return null});
// Gequollenes klapsen: Fisch gibt Znacht für alle, Wäsche lässt sich auswringen, Koffer werfen einen um
TKLAPS.push((x,z)=>{const o=tdGross(-1);if(!o)return false;tAct('tdq',o.i);if(o.k===3){P.toE=1;toast('Ausgewrungen. Der Eimer ist wieder voll.')}else if(o.k===0){P.mode=2;P.flatT=.5;P.vx=-sin(P.yaw)*9;P.vz=-cos(P.yaw)*9;P.vy=5;P.y+=.1;toast('Der Koffer klapst zurück.')}return true});
TEV.tdq=(by,my,i)=>{const o=TDQ[num(i,0,TDQ.length-1)|0];o.w=now+.8;sfxAt('dumpf',TX+o.x,o.z,50);puff(TX+o.x,o.y+1,o.z,20,4,4);if(o.k===3){sfxAt('wring',TX+o.x,o.z,50);o.t=min(o.t,now+1)}if(o.k===1){o.t=now;if(play&&tNah(o.x,o.z)<10){tdEss(55);toast('Znacht für alle!',1);if(my)gain(12)}}};

// ───────── Automatengasse, Umzug, Automat im Automaten ─────────
const TDAU=[];for(let i=0;i<40;i++){const s=i%2?1:-1,j=i>>1;TDAU.push({i,ty:i===39?6:(i*5+(j>>1))%6,x:-34+s*4.900,z:78.500-j*1.950,yaw:s>0?-PI/2:PI/2,X:0,Y:EBN,Z:0,W:0,w:0,n:0,nt:0,kipp:0,war:0,nass:0,g:1});const o=TDAU[i];o.X=o.x;o.Z=o.z;o.W=o.yaw}
let tdAK=null,tdAF=[],tdA=null;                                          // tdA: der eigene, aufgestellte Automat {x,y,z,w,n,k,kipp,wa}. x in Weltmassen
const TDNZ=TNETZ.length;TNETZ.push(()=>tdA?[r2(tdA.x),r2(tdA.y),r2(tdA.z),r2(tdA.w),tdA.kipp>now?-tdA.n:tdA.n,P.toA?2:P.toE?1:0,tdKO]:P.toA||P.toE||tdKN?[0,0,0,0,0,P.toA?2:P.toE?1:0,tdKO]:0);
const TDWEG=[[-34,36],[-41,8],[-38,-30],[-46,-56],[-72,-67],[-94,-78],[-96.500,-92],[-102,-97]];
const tdWo=(i,t)=>{const o=TDAU[i],b=-1.100+(i*.618%1)*3,q_=8.500+i%6*1.150,P_=[[o.x,o.z],[o.x-sign(o.x+34)*2.500,o.z],...TDWEG,[BEK[0]+cos(b)*q_,BEK[1]+sin(b)*q_]];let L=0;const l=P_.slice(1).map((p,k)=>{const d=hypot(p[0]-P_[k][0],p[1]-P_[k][1]);L+=d;return d}),a=t-(19-(i>>1))*.32;let k=a<0?0:a<24?a/24:a<29?1:a<53?1-(a-29)/24:0,s=k*L,j=0;while(j<l.length-1&&s>l[j]){s-=l[j];j++}
 const p=P_[j],q=P_[j+1],f=clamp(s/l[j],0,1),w=atan2(q[0]-p[0],q[1]-p[1]),sd=(i%2?1:-1)*.85*min(1,j+f);return[lerp(p[0],q[0],f)+cos(w)*sd,lerp(p[1],q[1],f)-sin(w)*sd,w+(a>26.500&&a<53?PI:0),a>0&&a<53,a>=24&&a<29]};
TBAU.push(function*(g){const Z=tAt.Z;tdAK=tdIM(g,merge([[RBX(1.200,2.100,.8),'#ffffff',M4(0,1.150,0)],[RBX(1.260,.12,.86),'#3a4058',M4(0,.08,0)],[RBX(1.240,.1,.84),'#e3e8f1',M4(0,2.200,0)]]),66,SHINY);yield .4;
 const m=tAtMat();tdAF=['au0','au1','au2','au3','au4','au5','auA'].map(n=>{const q=new T.PlaneGeometry(1.040,1.940),u=q.attributes.uv,[a,b,c,d]=Z[n];for(let i=0;i<4;i++)u.setXY(i,u.getX(i)?c:a,u.getY(i)?b:d);const o=tdIM(g,q.translate(0,1.150,.415),20,m,false);return o});
 for(const o of TDAU)o.k_=addS({t:0,x:TX+o.x,z:o.z,hx:.42,hz:.62,c:1,s:0,y0:EBN-.5,y1:EBN+2.250})});
const TDFA=['#d8322f','#f4f6fa','#2f5fa8','#1fae9a','#ffb81c','#8a5bc0','#ffc22e'],tdAlle=()=>{const L=[];if(tdA)L.push({...tdA,ich:1,o:tdA});for(const r of remotes.values()){const a=tNetz(r,TDNZ);if(Array.isArray(a)&&num(a[4],-3,3)&&fernW(a[0]))L.push({x:num(a[0],TX-240,TX+240,TX),y:num(a[1],-5,90),z:num(a[2],-240,240),w:num(a[3],-9,9),n:abs(a[4])|0,kipp:a[4]<0?now+1:0,id:r.id,wa:r.tdw_||0})}return L};
const tdKl=(a,k)=>{const f=[0,1.150,1.950][k];return[a.x+cos(a.w)*f,a.z-sin(a.w)*f,[1,.6,.36][k]]};
TTAKT.push(dt=>{const e=tEreig(3),da=tDa(-50,10,190);let n=0;const C=[0,0,0,0,0,0,0];const zeig=(ty,x,y,z,w,rx,rz,s)=>{if(n>65||C[ty]>19)return;const m=M4(x,y,z,0,w,0,s).multiply(M4(0,0,0,rx,0,rz));tdAK.setMatrixAt(n,m);tdAK.setColorAt(n++,col(TDFA[ty]));tdAF[ty].setMatrixAt(C[ty]++,m)};
 if(da)for(const o of TDAU){const los=e&&o.i<39;let y=EBN,rx=0,rz=0;if(los){const[x,z,w,g_,b]=tdWo(o.i,e.t);o.X=x;o.Z=z;o.W=g_?w:o.yaw;y=tHoch(TX+x,z)+(g_?abs(sin(now*8+o.i))*(b?.7:.28):0);if(b)y=max(y,TER-.3);rz=g_?.16*sin(now*8+o.i):0}else{o.X=o.x;o.Z=o.z;o.W=o.yaw;y+=.12}
   if(o.k_.off!==!!los)o.k_.off=!!los;if(o.w>now)rz+=.14*sin(now*40)*(o.w-now)*2;if(o.kipp>now){const r=o.kipp-now;rx=PI/2*min(1,(12-r)*2.600,r*1.500);y+=.25*sin(rx)}o.Y=y;o.g=lerp(o.g,o.nass>now?1.600:1,1-exp(-dt*4));zeig(o.ty,TX+o.X,y,o.Z,o.W,rx,rz,o.g)}
 for(const a of tdAlle())for(let k=0;k<a.n;k++){const[x,z,s]=tdKl(a,k),r=a.kipp-now;zeig(k===2?2:6,x,a.y,z,a.w,k?0:a.kipp>now?a.ich?PI/2*min(1,(10-r)*2.600,r*1.500):PI/2:0,a.wa>now?.12*sin(now*40):0,s);if(play&&P.mode<3&&!(a.kipp>now)&&abs(P.y-a.y)<1.900){const dx=P.x-x,dz=P.z-z,d=hypot(dx,dz)||1,R=.85*s+.3;if(d<R){P.x=x+dx/d*R;P.z=z+dz/d*R}}}
 if(play&&P.toA&&P.mode!==77){const s=.62*(P.gr||1);zeig(6,P.x-sin(P.yaw)*.45,P.y+.75*(P.gr||1)*scl(),P.z-cos(P.yaw)*.45,P.yaw+PI,0,.05*sin(now*7)*min(1,P.sp),s)}
 for(const r of remotes.values()){const a=tNetz(r,TDNZ);if(Array.isArray(a)&&a[5]===2)zeig(6,r.x-sin(r.yaw||0)*.45,r.y+.7,r.z-cos(r.yaw||0)*.45,(r.yaw||0)+PI,0,0,.62)}
 tdAK.count=n;tdAK.visible=n>0;if(n){tdAK.instanceMatrix.needsUpdate=true;tdAK.instanceColor.needsUpdate=true}tdAF.forEach((o,i)=>{o.count=C[i];o.visible=C[i]>0;if(C[i])o.instanceMatrix.needsUpdate=true});
 if(e&&da&&Math.random()<dt*6)sfxAt('klick',TX+TDAU[10].X,TDAU[10].Z,60)});
TWEG_.push(()=>{tdA=null;P.toA=P.toE=0});
const tdAuNah=(x,z)=>{let b=null,m=2.300;for(const o of TDAU){const dx=o.X-x,dz=o.Z-z,d=hypot(dx,dz);if(d<m&&abs(o.Y-P.y)<2&&(d<1||(dx*sin(P.yaw)+dz*cos(P.yaw))/d>.2)){m=d;b=o}}return b};
const TDWA=[()=>{P.kof=now+15;toast(pick(['Kaffee aus der Büchse. Heiss. Du vibrierst.','Eistee. Er war einmal Eis.']))},()=>{tdEss(25);toast('Maissuppe. Aus der Büchse. Mit Trinkhalm.')},()=>{if((S.fi|0)<capFi()){S.fi=(S.fi|0)+1;gain(1);toast('Ein Fisch. Er hat gewartet.')}else{tdEss(30);toast('Ein Fisch. Kein Platz, also gleich gegessen.')}},()=>{wachs(1.250,8);toast('Eine Socke. Zu gross. Du wächst hinein.')},()=>{P.y+=.1;toAir(0);P.vy=13;SFX.whoosh();toast('Frische Luft. Unter Druck.')},()=>{geld(1+(Math.random()*2|0));toast(pick(['Wechselgeld! Fast neu.','Ein Münzfach. Fast leer.']))}];
TKLAPS.push((x,z)=>{const o=tdAuNah(x,z);if(!o)return false;tAct('tda',o.i);return true});
TEV.tda=(by,my,i)=>{const o=TDAU[num(i,0,39)|0];if(o.kipp>now)return;const X=TX+o.X;o.w=now+.6;o.n=now-o.nt<6?o.n+1:1;o.nt=now;sfxAt('automat',X,o.Z,50);puff(X,o.Y+.5,o.Z,8,2,2);
 if(o.n>2){o.n=0;o.kipp=now+12;sfxAt('kipp',X,o.Z,60);puff(X,o.Y+.3,o.Z,30,4,3);if(my){inc('jkauto');gain(15);if((S.fi|0)<capFi())S.fi=(S.fi|0)+1;geld(2);toast('Umgekippt! Alles kommt heraus. Er steht gleich wieder auf.',1)}return}
 if(my){if(o.war>now){SFX.no();toast(pick(['Klemmt. Noch zwei Klapse, dann klemmt nichts mehr.','Bitte nicht rütteln. Rütteln hilft.']));return}o.war=now+7;gain(2);if(o.ty===6)toast('Er verkauft nur Automaten. Fünf Stäbli.');else TDWA[o.ty]()}};
// Umzug: draufsitzen
function tdUmAb(){P.mode=0;P.tdu=null;toAir(0);P.vy=5}
TMODI[79]=dt=>{const u=P.tdu,o=u&&TDAU[u.i];if(!o||!tEreig(3)){P.tdu=null;P.mode=0;toAir(0);P.vy=4;toast('Endstation. Der Automat arbeitet wieder.');return}P.x=TX+o.X;P.z=o.Z;P.y=o.Y+2.250*o.g;P.yaw=o.W;P.sp=0;P.pitch=0;P.roll=.12*sin(now*8+o.i);u.t+=dt;if(u.t>8&&!u.ok){u.ok=1;inc('jkumzug');gain(30);toast('Du führst den Umzug an. Niemand folgt dir, alle gehen baden.',1)}if(I.jp)tdUmAb()};
TKLM[79]=()=>{const o=TDAU[P.tdu.i];o.w=now+.5;SFX.automat();TDWA[o.ty===4?0:o.ty]()};TKAM[79]=()=>9;tdImmer(79);
TCTX.push((x,z)=>{if(P.mode>1)return null;const o=tdAuNah(x,z);
 if(o&&tEreig(3)&&o.i<39&&!P.toA)return{l:'Auf den Automaten sitzen',f:()=>{P.mode=79;P.tdu={i:o.i,t:0};SFX.up()}};
 if(o&&o.i===39&&!P.toA&&!(o.kipp>now))return{l:'Automat kaufen (5 Stäbli)',f:()=>{const frei=(S.jk|0)===4&&CY().g<5;if(tdA){toast('Einer pro Kunde. Deiner steht noch irgendwo.');SFX.no();return}if(!frei&&!tdZahl(5)){SFX.no();toast('Fünf Stäbli. Du hast '+CY().g+'. Klaps einen «Fast neu».');return}P.toA=1;P.toE=0;SFX.automat();inc('jkauto');gain(10);puff(P.x,P.y+1,P.z,20,3,3);toast(frei?'Auf Rechnung des Studios. Er sitzt auf deinem Rücken.':'Ein Automat aus dem Automaten. Er sitzt auf deinem Rücken.',1)}};
 for(const a of tdAlle()){for(let k=a.n-1;k>=0;k--){const[X,Z,s]=tdKl(a,k);if(hypot(X-P.x,Z-P.z)>1+.7*s||abs(a.y-P.y)>1.800)continue;
   if(a.kipp>now){if(a.ich)return{l:'Automat aufheben',f:()=>{tdA=null;P.toA=1;P.toE=0;SFX.gate()}};continue}
   if(k===2)return{l:'Fisch kaufen (1 Stäbli)',f:()=>{if(!tdZahl(1)){SFX.no();toast('Ein Stäbli. Du hast keines.');return}SFX.automat();TDWA[2]()}};
   if(a.ich&&a.n===k+1)return{l:'Kleineren Automaten kaufen (1 Stäbli)',f:()=>{if(!tdZahl(1)){SFX.no();toast('Ein Stäbli. Du hast keines.');return}tdA.n++;SFX.automat();SFX.plopp();puff(X,a.y+.5,Z,14,2,3);gain(8);if(tdA.n===3){inc('jkau3');toast('Ein Automat vom Automaten des Automaten. Der hat Fisch.',1)}else toast('Er hat Junge bekommen.')}}}}
 return null});
TKLAPS.push(()=>{for(const a of tdAlle()){const dx=a.x-P.x,dz=a.z-P.z,d=hypot(dx,dz);if(d<2.200&&abs(a.y-P.y)<2&&(d<1||(dx*sin(P.yaw)+dz*cos(P.yaw))/d>.2)){tAct('tdp',a.ich?NET.me:a.id);return true}}return false});
TEV.tdp=(by,my,id)=>{const a=id===NET.me?tdA:null,r=remotes.get(id);if(r)r.tdw_=now+.6;const q=a||(r&&tdAlle().find(q=>q.id===id));if(!q)return;sfxAt('automat',q.x,q.z,50);puff(q.x,q.y+.5,q.z,8,2,2);if(a&&!(a.kipp>now)){a.wa=now+.6;a.k=now-(a.kt||0)<6?(a.k||0)+1:1;a.kt=now;if(a.k>2){a.k=0;a.kipp=now+10;SFX.kipp();toast('Dein Automat liegt. Jetzt lässt er sich aufheben.')}}if(my&&Math.random()<.4){tdEss(10);toast('Ein Riegel fällt heraus.')}};
const tdStell=()=>P.toA&&P.mode<2?{l:'Automat hinstellen',h:.3,f:()=>{const w=P.yaw,x=P.x+sin(w)*1.400,z=P.z+cos(w)*1.400,y=gl(x,z,P.y+.5);if(abs(y-P.y)>1.200||y<-.2){SFX.no();toast('Hier steht er nicht gerade.');return}P.toA=0;tdA={x,y,z,w:w+PI,n:1,kipp:0,wa:0};SFX.dumpf();puff(x,y+.2,z,16,3,2);toast('Er steht. Er verkauft kleinere Automaten.')}}:null;tdLetzt.push([TCTX,tdStell]);

// ───────── Kiesgarten ─────────
const TDK={x:-66,z:24,b:34,t:24,px:30};let tdKi=null,tdKn=-1,tdKs=null,tdKsend=[],tdKt=0,tdKneu=0;
const tdKiX=(x,z)=>[(x-TDK.x+TDK.b/2)*TDK.px,(z-TDK.z+TDK.t/2)*TDK.px],tdKiIn=(x,z)=>abs(x-TDK.x)<TDK.b/2-.3&&abs(z-TDK.z)<TDK.t/2-.3;
function tdHark(){const{x,k}=tdKi,r=rng(9);x.fillStyle='#d9d3c6';x.fillRect(0,0,k.width,k.height);x.lineWidth=2;for(let j=0;j<k.height;j+=9){for(const[d,c]of[[0,'rgba(120,112,100,.55)'],[2.500,'rgba(255,252,244,.8)']]){x.strokeStyle=c;x.beginPath();for(let i=0;i<=k.width;i+=30)x.lineTo(i,j+d+4*sin(i*.012+j*.02));x.stroke()}}
 for(const[a,b,q]of[[-8,-4,1.500],[-5.800,-5.400,.8],[7,3,1.900],[9.600,4.600,.9],[2,-7,.8]]){const X=(a+TDK.b/2)*30,Y=(b+TDK.t/2)*30;for(let i=5;i>=0;i--){x.beginPath();x.ellipse(X,Y,q*30+8+i*11,q*26+8+i*11,0,0,TAU);x.fillStyle=i%2?'#cfc8ba':'#e6e0d3';x.fill();x.strokeStyle='rgba(120,112,100,.5)';x.stroke()}x.fillStyle='#8fa36a';x.beginPath();x.ellipse(X,Y,q*30+7,q*26+7,0,0,TAU);x.fill()}
 for(let i=0;i<3000;i++){x.fillStyle=r()<.5?'rgba(90,84,76,.25)':'rgba(255,255,255,.4)';x.fillRect(r()*k.width,r()*k.height,2,2)}tdKi.tx.needsUpdate=true}
function tdFurche(a,b){const x=tdKi.x,[X,Y]=tdKiX(...a),[U,V]=tdKiX(...b),l=hypot(U-X,V-Y)||1,nx=-(V-Y)/l,ny=(U-X)/l;x.lineCap='round';for(const[o,w,c]of[[0,25,'#c4bcad'],[0,17,'#b2a999'],[12.500,3,'#fbf8f0'],[-12.500,3,'#fbf8f0'],[4,2,'#8f8777'],[-4,2,'#8f8777'],[0,2,'#ddd6c8']]){x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(X+nx*o,Y+ny*o);x.lineTo(U+nx*o,V+ny*o);x.stroke()}tdKneu=1}
TBAU.push(function*(g){const k=document.createElement('canvas');k.width=TDK.b*30;k.height=TDK.t*30;const tx=new T.CanvasTexture(k);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;tdKi={k,x:k.getContext('2d'),tx};tdHark();yield .6;const o=new T.Mesh(new T.PlaneGeometry(TDK.b,TDK.t).rotateX(-PI/2),patch(new T.MeshStandardMaterial({map:tx,roughness:1}),'tdkies',{color:`diffuseColor.rgb*=.8+.4*vn(vWP.xz*24.);{float na_=smoothstep(3.,.6,distance(cameraPosition,vWP));if(na_>0.)diffuseColor.rgb*=1.+na_*(vn(vWP.xz*70.)-.5)*.9;}`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*.1;`}));o.position.set(TX+TDK.x,EBN+.07,TDK.z);o.receiveShadow=true;g.add(o)});
const tdSuna=()=>typeof TLSUNA==='undefined'||!TLSUNA?null:TLSUNA,TDSU=tdPer(()=>{const s=tdSuna();return s?{x:tdWelt(s.x),y:s.y,z:s.z}:{}},TX-83,EBN,30),tdSag=t=>{sag_(TDSU,t.length>46?t.slice(0,44)+' …':t);toast('Suna: '+t)};
function tdNote(p){let L=0,dr=0,W=0,cx=0,cz=0;for(let i=1;i<p.length;i++){const a=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);L+=a;if(i>1){const w=adiff(atan2(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]),atan2(p[i-1][0]-p[i-2][0],p[i-1][1]-p[i-2][1]));dr+=w;W+=abs(w)}}for(const q of p){cx+=q[0]/p.length;cz+=q[1]/p.length}
 const R=p.map(q=>hypot(q[0]-cx,q[1]-cz)),m=R.reduce((a,b)=>a+b)/R.length,v=sqrt(R.reduce((a,b)=>a+(b-m)**2,0)/R.length)/m,zu=hypot(p[0][0]-p.at(-1)[0],p[0][1]-p.at(-1)[1]);
 if(abs(dr)>5&&zu<m*1.100&&v<.26&&m>1)return[5.500,'Ein Kreis. Dreissig Jahre habe ich darauf gewartet.'];if(W>9&&abs(dr)<4)return[4.500,'Eine Welle. Der Kies wird seekrank. Schön.'];if(abs(dr)>8)return[4,'Eine Spirale. Sie führt nirgends hin. Wie wir alle.'];if(L<4)return[1,'Das ist ein Bauch. Mehr sehe ich nicht.'];if(W<.5)return L>12?[5,'Eine Gerade. Die habe ich auch schon versucht.']:[3,'Gerade, aber kurz. Wie die Ferien.'];return L>18?[3.500,'Viel Weg, wenig Ziel. Ein Wanderer.']:pick([[2,'Hier wollte jemand abbiegen und hat es bereut.'],[2.500,'Eine Banane. Der Kies kennt keine Bananen.'],[3,'Mutig. Falsch, aber mutig.'],[1.500,'Mein Hund macht das besser. Ich habe keinen Hund.']])}
function tdBewerte(){const p=tdKs;tdKs=null;if(p.length<5)return;const[n,t]=tdNote(p);inc('jkkies');gain(round(n*3));tdSag('«'+t+'» Note '+String(n).replace('.',','));if(n===5.500){inc('jkkreis');SFX.fanfare();confetti(P.x,P.y+1,P.z,40)}}
TTAKT.push(dt=>{const n=floor(ck()/240);if(n!==tdKn){if(tdKn>=0){tdHark();if(tDa(TDK.x,TDK.z,60)){sfxAt('schnee',TX+TDK.x,TDK.z,50);for(let i=0;i<20;i++)puff(TX+TDK.x-16+i*1.700,EBN+.2,TDK.z,4,1,1);tdSag('Einmal geharkt. Bitte wieder ruinieren.')}}tdKn=n}
 if(!play)return;const x=tdX(),z=P.z,da=tdKiIn(x,z)&&P.y<EBN+.8;
 if(da&&P.mode===1){const v=hypot(P.vx,P.vz);if(v>.6&&v<8&&hypot(I.x,I.y)>.3){const k=1+dt*2.200;P.vx*=k;P.vz*=k}if(!tdKs)tdKs=[[x,z]];else{const l=tdKs.at(-1);if(hypot(l[0]-x,l[1]-z)>.45){tdFurche(l,[x,z]);if(!tdKsend.length)tdKsend.push(r2(l[0]),r2(l[1]));tdKsend.push(r2(x),r2(z));tdKs.push([x,z]);if(tdKs.length>160)tdKs.shift();if(Math.random()<.4)puff(P.x,P.y+.1,P.z,2,1.500,1.500)}}}else if(tdKs)tdBewerte();
 if(tdKsend.length>18||tdKsend.length&&!tdKs){tAct('tdk',...tdKsend.splice(0,20));if(tdKs)tdKsend=[r2(tdKs.at(-1)[0]),r2(tdKs.at(-1)[1])];else tdKsend=[]}
 if(tdKneu&&now>tdKt){tdKt=now+.1;tdKneu=0;tdKi.tx.needsUpdate=true}});
TEV.tdk=(by,my,...p)=>{if(my)return;for(let i=2;i+1<min(p.length,24);i+=2){const q=[0,1,2,3].map(j=>num(p[i-2+j],-100,60,NaN));if(q.every(isFinite))tdFurche([q[0],q[1]],[q[2],q[3]])}};

// ───────── Kapselhotel: eine Kommode zum Mitfahren ─────────
let tdKO=0b0100001000100101,tdKN=0,tdKM=null,tdKS=null;const TDSB=Array.from({length:16},(_,i)=>({i,...tSchub(i),o:tdKO>>i&1,f:null,v:null,gast:i%3===1&&i>2})),tdSpr=['Besetzt!','Tür zu, es zieht!','Ich hatte Socken gebucht, unten links.','Wir sind hier in der zweiten Schublade. Bitte leise.','Gute Nacht. Schon wieder.'];
const tdSx=s=>TKH.x+5.350+s.o*2.700,tdSz=s=>TKH.z-s.u;
TBAU.push(function*(g){
 tdKM=tdIM(g,merge([[RBX(3.300,2.600,.18),'#d9a05f',M4(0,1.400,0)],[RBX(2.900,2.200,.06),'#c98f5a',M4(0,1.400,.09)],[SPH,'#ffc22e',M4(0,1.400,.2,0,0,0,.17)],[RBX(3.200,.18,3),'#a8743f',M4(0,.2,-1.500)],...[-1,1].map(s=>[RBX(.12,.6,3),'#c98f5a',M4(s*1.560,.5,-1.500)]),[RBX(2.400,.22,2.500),'#f7f3ea',M4(0,.4,-1.450)],[RBX(2.420,.12,1.500),'#2f5fa8',M4(0,.5,-1.050)],[RBX(1.200,.18,.5),'#fff',M4(0,.58,-2.400)]]),16);yield .5;
 tdKS=tdIM(g,merge([[LOFT([[-.9,.3,.2,0],[-.2,.44,.3,0],[.5,.4,.26,0],[.8,.2,.14,0]],14),'#e8364f',M4(0,.72,-1.100)],[SPH,p=>p.y>.98||p.z<-2.380?'#3a2a24':'#e8ac84',M4(0,.82,-2.200,0,0,0,.25)],...[-1,1].map(s=>[RBX(.09,.02,.02),'#3a2a24',M4(s*.09,1.040,-2.080,-.9)]),[new T.ConeGeometry(.13,.5,10),'#fff6ea',M4(0,.86,-2.600,-1.500)]]),6);
 for(const s of TDSB){s.f=addS({t:0,x:TX+TKH.x+6.600,z:tdSz(s),hx:1.350,hz:1.600,c:1,s:0,y0:s.y,y1:s.y+.52,off:!s.o});s.v=addS({t:0,x:TX+TKH.x+8.050,z:tdSz(s),hx:.1,hz:1.650,c:1,s:0,y0:s.y,y1:s.y+2.700,off:!s.o,th:1})}});
const tdIn=()=>{const x=tdX(),z=P.z;return P.mode<5&&x>TKH.x+5.100&&x<TKH.x+8.100?TDSB.find(s=>tdKO>>s.i&1&&abs(z-tdSz(s))<1.650&&P.y>s.y+.2&&P.y<s.y+1.900):null};
TTAKT.push(dt=>{if(!tDa(TKH.x,TKH.z,120)){tdKM.visible=tdKS.visible=false;return}tdKM.visible=tdKS.visible=true;let n=0;for(const s of TDSB){const z=tdKO>>s.i&1;s.o=lerp(s.o,z,1-exp(-dt*9));const an=s.o>.6&&!!z;if(s.f.off===an){s.f.off=s.v.off=!an}const m=M4(TX+tdSx(s),s.y,tdSz(s),0,PI/2,0);tdKM.setMatrixAt(s.i,m);if(s.gast&&s.o>.05&&n<6)tdKS.setMatrixAt(n++,tdM.copy(m).multiply(M4(0,.02*sin(now*1.500+s.i),0)))}tdKM.count=16;tdKM.instanceMatrix.needsUpdate=true;tdKS.count=n;tdKS.instanceMatrix.needsUpdate=true});
const tdHoch=i=>i>11?-1:(i%4+1)%4+((i>>2)+1)*4;
TKLAPS.push((x,z)=>{let s=tdIn();if(!s){if(x<TKH.x+5||x>TKH.x+10.500)return false;let m=2.600;for(const q of TDSB){const d=hypot(x-tdSx(q),z-tdSz(q))+max(0,abs(P.y-q.y-.5)-1.600)*3;if(d<m){m=d;s=q}}}if(!s)return false;tAct('tds',s.i);return true});
TEV.tds=(by,my,i)=>{i=num(i,0,15)|0;const s=TDSB[i],auf=tdKO>>i&1,drin=play&&tdIn()===s,x=TX+tdSx(s),z=tdSz(s);tdKN=1;sfxAt('schub',x,z,60);puff(x,s.y+1,z,8,2,1);let j;
 if(auf){tdKO&=~(1<<i);j=tdHoch(i);if(j<0||tdKO>>j&1){let k=(i*7+3)%16;while(tdKO>>k&1||k===i)k=(k+1)%16;if(j<0||!drin)j=j<0?k:j;tdKO|=1<<k}if(j>=0)tdKO|=1<<j}
 else{tdKO|=1<<i;let k=(i+11)%16;while(!(tdKO>>k&1)||k===i)k=(k+1)%16;j=k;tdKO&=~(1<<k)}
 if(s.gast&&auf)sag_({ph:i,x,y:s.y-.6,z},pick(tdSpr));
 if(drin){SFX.wupp();P.vx=P.vz=0;P.safe=now+1;if(i>11){P.x=TX+TKH.x-1;P.z=TKH.z+3;P.y=EBN+12.700;P.mode=0;toAir(0);P.vy=7;inc('jkkapsel');gain(30);confetti(P.x,P.y+1,P.z,30);toast('Oberste Schublade. Du bist jetzt das Dach.',1)}
  else{const q=TDSB[tdHoch(i)];q.o=1;q.f.off=q.v.off=false;P.x=TX+TKH.x+6.700;P.z=tdSz(q);P.y=q.y+.55;P.mode=0;gain(4);toast('Zu. Und woanders wieder auf: '+['','zweiter','dritter','vierter'][q.i>>2]+' Stock')}}
 else if(my){gain(2);if(!auf)toast(pick(['Aufgeschoben. Irgendwo ging eine zu.','Schublade auf. Bitte leise zuklapsen.']))}};
TANK.push(()=>{for(const r of remotes.values()){const a=tNetz(r,TDNZ);if(Array.isArray(a)&&a[6]){tdKO=num(a[6],0,65535,tdKO)|0;tdKN=1;break}}});
TCTX.push(()=>{if(P.mode>1)return null;const s=tdIn();return s?{l:'Schlafen',h:.6,f:()=>{fade(()=>{S.en=magen();SFX.schnarch();inc('jkschl');toast(pick(['Geschlafen wie ein Pullover.','Ausgeruht. Die Falten gehen wieder raus.','Acht Stunden in zwei Sekunden. Pünktlich.']))})}}:null});

// ───────── Rettichfeld ─────────
const TDR=[],TDHAUS=[-126,68];{const r=rng(88);for(let i=0;i<7;i++)for(let j=0;j<6;j++){const x=-143+i*8+(r()-.5)*2.500,z=44+j*7.200+(r()-.5)*2.500;if(hypot(x-TDHAUS[0],z-TDHAUS[1])<6.500||x>-95.500||abs(x+120)>25.500||abs(z-62)>20.500)continue;TDR.push({i:TDR.length,x,z,s:r()<.2?6+r()*3:2+r()*2.600,w:r()*6,t:-99,nass:0,g:1,b:0})}}
let tdRM=null;const TDHA=['«Besetzt. Wir sind am Wachsen.»','«Der Rettich ist nicht da. Ich bin das Wohnzimmer.»','«Bitte nicht ziehen! Letztes Mal war das Bad im ersten Stock.»','«Wir kaufen nichts. Wir SIND das Gemüse.»','«Komm wieder im Herbst. Dann haben wir ein zweites Zimmer.»'];let tdHT=-99,tdHn=0;
TBAU.push(function*(g){
 tdRM=tdIM(g,merge([[LOFT([[-1,.02,.02,0],[-.6,.12,.12,0],[-.1,.21,.21,0],[.24,.24,.24,0],[.34,.15,.15,0]],14).rotateX(-PI/2),p=>p.y>.2?'#cfe0a0':abs(sin(p.y*19))<.12?'#e3ddd0':'#fbf8f1'],...Array.from({length:7},(_,i)=>[LOFT([[0,.02,.02,0],[.28,.12,.03,.05],[.5,.02,.02,.16]],6),i%2?'#5f9a3e':'#7fb84e',M4(0,.32,0,-PI/2+.5+.1*(i%3),i*.9,0,1).multiply(M4())])]),TDR.length);yield .4;
 for(const o of TDR){o.so={t:1,x:TX+o.x,z:o.z,r:.14*o.s,y0:EBN-1,y1:EBN+.32*o.s,th:o.s<4?1:0};addS(o.so)}
 const[hx,hz]=TDHAUS,o=mesh(merge([[LOFT([[-1,5.600,5.600,0],[1.500,6.300,6.300,0],[4,6.400,6.400,0],[5.500,5.200,5.200,0],[6.400,2.400,2.400,0],[6.600,.1,.1,0]],26).rotateX(-PI/2),p=>p.y>5.300?'#d3e2a6':abs(sin(p.y*2.300+sin(p.x*.8)))<.06?'#ddd6c6':'#fbf8f1'],...Array.from({length:9},(_,i)=>[LOFT([[0,.2,.2,0],[1.800,.75,.16,.3],[3.200,.1,.1,1]],8),i%2?'#5f9a3e':'#7fb84e',M4(0,6.300,0,-PI/2+.45+.12*(i%3),i*.7,0)]),[cyl(.35,.35,1.600,10),'#8b5a4a',M4(1.900,5.900,-.8)],[RBX(2,.2,1.500),'#8b8790',M4(0,.1,3.900)],[RBX(2.300,.18,1.400),'#4a5a78',M4(0,3.150,3.600,.25)]]),tM);o.position.set(TX+hx,EBN,hz);g.add(o);addS({t:1,x:TX+hx,z:hz,r:3.100,y0:EBN-1,y1:EBN+6});tBild('tuer',hx,EBN+1.550,hz+3.300,0,1.500,2.600);for(const s of[-1,1])tBild('fen',hx+s*2.150,EBN+2.300,hz+2.600,s*.68,1.300,1.300)});
TKLAPS.push((x,z)=>{let b=null,m=2.300;for(const o of TDR){const dx=o.x-x,dz=o.z-z,d=hypot(dx,dz)-.2*o.s;if(d<m&&(dx*sin(P.yaw)+dz*cos(P.yaw))/(hypot(dx,dz)||1)>.2){m=d;b=o}}if(b&&P.y<EBN+3){tAct('tdr',b.i);return true}if(tNah(...TDHAUS)<5.600){tAct('tdr',-1);return true}return false});
TEV.tdr=(by,my,i)=>{i=num(i,-1,TDR.length-1)|0;if(i<0){tdHT=now;sfxAt('dumpf',TX+TDHAUS[0],TDHAUS[1],60);sag_({ph:0,x:TX+TDHAUS[0],y:EBN+1,z:TDHAUS[1]+3.500},pick(['Wer rüttelt am Haus?!','Das Klavier! Es rollt!','Wir sind verwurzelt!']));if(my)gain(4);return}const o=TDR[i];if(now-o.t<3.500)return;o.t=now;sfxAt('plopp',TX+o.x,o.z,60);puff(TX+o.x,EBN+.3,o.z,16,3,4);if(my){gain(5);inc('jkrett');if(S.s.jkrett%7===1)toast(pick(['Er springt. Rettiche sind schreckhaft.','Kurz gelüftet. Er geht von selbst zurück.','Umgetopft. In der Luft.']))}};
TTAKT.push(dt=>{if(!(tdRM.visible=tDa(-120,62,150)))return;for(const o of TDR){o.g=lerp(o.g,o.nass>now?1.800:1,1-exp(-dt*3));const a=now-o.t,gr=o.s>5;let y=0,rx=0,rz=.03*sin(now+o.i),w=o.w;if(a<3.500){if(gr){rz+=.2*sin(a*14)*exp(-a*1.300)}else if(a<1.600){const k=a/1.600;y=o.s*1.700*4*k*(1-k)+o.s*.9*sin(k*PI);rx=k*TAU;w+=a*5}else{const k=(a-1.600)/1.900;y=o.s*.35*max(0,1-k*1.600)*abs(cos(k*9));rz+=.25*sin(k*26)*(1-k);if(!o.b){o.b=1;puff(TX+o.x,EBN+.2,o.z,14,3,2);sfxAt('dumpf',TX+o.x,o.z,40)}}}else o.b=0;tdRM.setMatrixAt(o.i,M4(TX+o.x,EBN+y,o.z,rx,w,rz,o.s*o.g))}tdRM.count=TDR.length;tdRM.instanceMatrix.needsUpdate=true});
TCTX.push((x,z)=>{if(P.mode>1)return null;if(hypot(x-TDHAUS[0],z-TDHAUS[1]-4)<1.900)return{l:'Anklopfen',f:()=>{SFX.gate();SFX.klick();setTimeout(()=>{toast(TDHA[tdHn++%TDHA.length]);if(!S.s.jkrh){inc('jkrh');gain(15)}},450)}};
 for(const o of TDR)if(hypot(o.x-x,o.z-z)<.2*o.s+1.300&&P.y<EBN+1&&now-o.t>3.500&&!(o.ess>now))return{l:'Vom Rettich abbeissen',f:()=>{o.ess=now+15;o.t=o.s>5?now:o.t;tdEss(18);puff(P.x,P.y+1,P.z,8,2,2);toast(pick(['Scharf. Der Rettich findet dich auch scharf.','Knackig. Er hat nichts gemerkt.','Drei Meter Gemüse. Du schaffst zwei Bissen.']))}};return null});

// ───────── Riesensocke ─────────
TCTX.push((x,z)=>P.mode<2&&hypot(x-126,z-113.300)<1.900&&P.y<EBN+2?{l:'In die Socke kriechen',f:()=>{P.toE=0;SFX.gate();sag_({ph:3,x:TX+126,y:EBN+1.500,z:113},pick(['Wer klopft da an die Ferse?','Bitte unten links abbiegen!','Das Loch ist die Küche!']));tBogen(()=>[126,EBN+.6,109.500],.55,.2,()=>{SFX.wupp();P.x=TX+126;P.z=110;P.y=EBN+8.300;P.mode=0;toAir(0);P.vy=16;P.vx=rnd(-3,3);P.vz=5;P.safe=now+1;puff(P.x,P.y,P.z,30,4,5);inc('jksocke');gain(20);toast(pick(['Oben hinaus. Dritter Stock, Bund.','Die Socke hat dich ausgezogen.']),1)})}}:null);

// ───────── Zwölf Läden ─────────
let tdReg=0,tdBla=0,tdBM=null,tdTee=0,tdFrag=0,tdSing=0;
const TDCO=[['… und darum trug er keine Hose.','Er hatte sie dem Hund geliehen.','Seite 1: Ein Mann ohne Hose tritt auf.'],['ENDE.','Das Monster war die ganze Zeit müde.','Es kommt! Es kommt! Rennt!','Titelseite. Aha. Von hinten anfangen.'],['«Zehn Minuten», sagte er. «Nur zehn Minuten.»','Vor sechzig Jahren stieg ein dicker Mann ins Bad.','Eine wahre Geschichte. Umschlag: ein Berg.']];
const TDLA=[
 ()=>{if(!tdZahl(2)){geld(3);SFX.schwapp();toast('Kein Geld? Dann Abwasch. Drei Stäbli Lohn.');return}tdEss(50);SFX.schwapp();toast(pick(['Schlürf. Die Nudel hat kein Ende. Du schon.','Eine Nudel, eine Schüssel, ein langer Abend.']))},
 ()=>{SFX.schwapp();P.mode=1;P.vx=(tdX()>0?-1:1)*9;P.vz=(P.z<72?1:-1)*15;for(let i=0;i<12;i++)puff(P.x+rnd(-1,1),P.y+.4,P.z+rnd(-1,1),2,1,2,2);toast('Seife. Du verlässt den Laden zügig.')},
 ()=>{tdReg=now+9;const o=TDQ.filter(o=>o.k===2&&!o.frei).sort((a,b)=>tNah(a.x,a.z)-tNah(b.x,b.z))[0];if(o)o.t=now+25;SFX.schwapp();toast('Es regnet sofort. Nur auf dich. Der Schirm draussen quillt.')},
 ()=>{if(now<tdSing)return;tdSing=now+5.500;SFX.sing();const p=[11,34,7,68,99,2][Math.random()*6|0];setTimeout(()=>{if(!WELT)return;SFX.applaus();toast(p+' von 100 Punkten. Applaus ab Band.',1);gain(p>90?25:6);inc('jksing');if(p>90)confetti(P.x,P.y+2,P.z,50)},3700)},
 ()=>{if(P.tdMg>now){toast('Der Magnet zeigt einen Magnetladen. Darin hängt ein Magnet.');return}P.tdMg=now+40;geld(2);puff(P.x,P.y+1,P.z,12,2,3);toast(pick(['Zwei Stäbli kleben an dir. Magnetisch.','Du ziehst Kleingeld an. Und einen Löffel.']))},
 ()=>{SFX.automat();toast('Der Greifer hat dich!',1);const z0=P.z;tBogen(()=>[tdX()>0?6:-6,EBN+4.200,z0],1.100,.6,()=>{SFX.no();const z=clamp(z0+pick([-19,-12,13,20]),36,108);tBogen(()=>[0,EBN+.1,z],1.200,.9,()=>{SFX.dumpf();setBebe(.15);inc('jkgreif');gain(6);toast(pick(['Knapp daneben. Wie immer.','Hauptgewinn: Du, zwei Läden weiter.']))})})},
 ()=>{P.puB=now+7;P.puN=1;SFX.piepst();toast('Elf Sekunden vorgestellt. Du hast Vorsprung. Renn!',1)},
 ()=>{wachs(1.550,14);SFX.wring();toast('Grösse 212. Passt. Du bist hineingewachsen.')},
 ()=>{tdFrag++;if(tdFrag%4){SFX.murmel();toast(['','«Der Ausgang? Geradeaus.»','«Immer noch geradeaus. Es gibt nur geradeaus.»','«Die Familie vor Ihnen fragt seit vier Tagen.»'][tdFrag%4]);return}toast('«Wir helfen Ihnen.»',1);SFX.wupp();tBogen(()=>[0,EBN,121],1.500,1.600,()=>{SFX.dumpf();gain(12);inc('jkausg');toast('Ausgang gefunden. Er war geradeaus.')})},
 ()=>{tdEss(22);if(++tdTee%3===0){P.y+=.1;toAir(0);P.vy=12;for(let i=0;i<6;i++)puff(P.x,P.y+i*.3,P.z,4,1,3,-1);SFX.dose_();toast('Dritter Tee. Du stehst unter Dampf.',1)}else toast(pick(['Tee. Er zieht noch. Du auch.','Heiss. Du wartest. Jetzt lauwarm.']))},
 ()=>rede('Comic, von hinten gelesen',pick(TDCO)),
 ()=>{tdBla=now+7;P.y+=.1;toAir(0);P.vy=11;P.tdBz=now;SFX.wachs();inc('jkgummi');toast('Die Blase trägt dich. Noch.')}];
const TDKR=['Die Nudel bitte nicht erschrecken!','Es schäumt! Es schäumt!','Drinnen öffnen bringt Glück. Uns.','Das war der Refrain!','Vorsicht, die ziehen sich an!','Nicht rütteln. Das macht der Greifer.','Jetzt gehen sie zwölf Sekunden vor.','Die gehören paarweise!','Auskunft: Das war ein Klaps.','Pst. Der Tee schläft.','Band 41 bis 60! Alphabetisch!','Klebt das? Es klebt.'];
TBAU.push(function*(g){bau(()=>{kFrame(TX,EBN+.16,72,0);const B=(i,f)=>{const[s,z]=tLadX(i);f(s*8,z-3.200,s,s*8.700,z+3)};
  B(0,(x,z,s,a,b)=>{for(let k=0;k<4;k++)kP('cyl 14 1.500',M4(x,.95,z-1.900+k*1.250,0,0,0,.16,.16,.16),k%2?'#d8322f':'#fff6ea');kCyl(a,0,b,.7,1,'#30364d',18,1.100);kP('cyl 18 1',M4(a,1,b,0,0,0,.66,.05,.66),'#ffe9a8')});
  B(1,(x,z,s,a,b)=>{for(let k=0;k<5;k++)kP('sph 10 8',M4(x,1.080,z-2+k,0,0,0,.17,.13,.2),['#ff9fc4','#9fe0d8','#ffe08a'][k%3]);kP('sph 16 12',M4(a,.9,b,0,0,0,.8,.7,1),'#ffd23d');kP('sph 12 9',M4(a,1.800,b+.5,0,0,0,.45),'#ffd23d');kP('box',M4(a,1.650,b+.95,0,0,0,.36,.1,.35),'#ff7a1a');if(!kS)kBox(a,0,b,1.200,1.500,1.600,'#000',2)});
  B(2,(x,z,s,a,b)=>{kCyl(a,0,b,.45,.7,'#6b4631',14);for(let k=0;k<5;k++)kP('cyl 8 .20',M4(a+cos(k*1.260)*.25,.3,b+sin(k*1.260)*.25,.1*cos(k),0,.1*sin(k),.09,1.300,.09),['#d8322f','#2f5fa8','#ffc22e','#1fae9a','#8a5bc0'][k])});
  B(3,(x,z,s,a,b)=>{kBox(a,0,b,3,.3,4,'#8a5bc0',1);kCyl(a-s*.6,.3,b,.04,1.300,'#30364d',8,1,2);kP('sph 10 8',M4(a-s*.6,1.700,b,0,0,0,.13,.16,.13),'#1a1d2e');for(const k of[-1,1]){kBox(a+s*1,.3,b+k*1.500,.6,1.500,.7,'#1a1d2e',1);kP('sph 10 8',M4(a+s*.72,1.250,b+k*1.500,0,0,0,.1,.24,.24),'#5d6478')}kP('sph 14 10',M4(a,3.800,b,0,0,0,.36),hdr(2.400,1.200,2.600))});
  B(4,(x,z,s,a,b)=>{kBox(a,0,b,.7,.5,.7,'#8b8790',1);kP('tor 20 .28',M4(a,1.400,b,PI/2,0,0,.62),'#d8322f');for(const k of[-1,1])kP('box',M4(a+k*.62,.55,b,0,0,0,.34,.45,.34),'#dfe6ee')});
  B(5,(x,z,s,a,b)=>{kBox(a,0,b,2,1,2.200,'#ff6f9c',1);for(const i of[-1,1])for(const j of[-1,1])kBox(a+i*.93,1,b+j*1.030,.12,2.100,.12,'#fff',0);kBox(a,3.050,b,2.100,.4,2.300,'#2f5fa8',0);kBox(a,2.600,b,.08,.5,.08,'#8f95a8',0);for(let k=0;k<3;k++)kP('box',M4(a+cos(k*2.100)*.16,2.300,b+sin(k*2.100)*.16,sin(k*2.100)*.5,0,-cos(k*2.100)*.5,.06,.36,.06),'#ffc22e');for(let k=0;k<9;k++)kP('sph 8 6',M4(a-.6+(k%3)*.6,1.200,b-.6+(k/3|0)*.6,0,0,0,.27),['#e8364f','#ffb81c','#19a974','#2f6bff'][k%4])});
  B(6,(x,z,s,a,b)=>{kBox(a,0,b,.9,3.200,1.200,'#5b3a28',1);kP('cyl 20 1',M4(a-s*.42,2.500,b,0,0,s*PI/2,.42,.08,.42),'#fff');kBox(a-s*.52,2.500,b,.03,.3,.05,'#1d2433',0);kP('box',M4(a-s*.52,2.500,b,1.200,0,0,.03,.22,.05),'#1d2433');kP('sph 10 8',M4(a-s*.5,1,b,0,0,0,.05,.2,.2),'#ffc22e')});
  B(7,(x,z,s,a,b)=>{for(let k=0;k<3;k++){kP('box',M4(a,.1+k*.62,b+k*.3-.4,0,.3*k,0,1.100,.55,.6),['#e8364f','#2f5fa8','#1fae9a'][k]);kP('box',M4(a-s*.6,.1+k*.62,b+k*.3-.4,0,.3*k,0,.8,.45,.5),['#fff6ea','#ffc22e','#fff6ea'][k])}if(!kS)kBox(a,0,b,1.300,1.800,1.200,'#000',2)});
  B(8,(x,z,s,a,b)=>{kCyl(a,0,b,.08,2.900,'#5d6478',8,1,2);for(let k=0;k<4;k++)kP('box',M4(a,1.400+k*.36,b+.5,0,.05*k,0,.1,.26,1.300),['#1fae5a','#2f5fa8','#d8322f','#ffc22e'][k]);kP('sph 10 8',M4(x,1.080,z,0,0,0,.14,.1,.14),'#ffc22e')});
  B(9,(x,z,s,a,b)=>{kP('sph 14 10',M4(x,1.120,z,0,0,0,.24,.19,.24),'#30364d');kP('tor 12 .14',M4(x,1.350,z,PI/2,0,0,.16),'#30364d');for(let k=0;k<3;k++)kP('cyl 10 1.300',M4(x,.95,z-1.500+k*.45,0,0,0,.08,.12,.08),'#8fc256');kBox(a,0,b,2.200,.35,2.200,'#6b4631',1);for(const k of[-1,1])kBox(a,0,b+k*1.600,.9,.16,.8,'#d8322f',0)});
  B(10,(x,z,s,a,b)=>{for(let k=0;k<14;k++)kP('box',M4(a+.04*sin(k*3),k*.13,b+.05*cos(k*2),0,.2*sin(k*5),0,.7,.12,.95),['#ffb81c','#e8364f','#2f6bff','#fff6ea'][k%4]);kP('box',M4(a,0,b+1.400,0,.4,0,.6,1.100,.8),'#2f5fa8');if(!kS)kBox(a,0,b,.8,1.800,1,'#000',2)});
  B(11,(x,z,s,a,b)=>{kCyl(a,0,b,.35,1.100,'#d8322f',14,.7);kP('sph 18 14',M4(a,1.800,b,0,0,0,.8),'#dff1fb');for(let k=0;k<26;k++)kP('sph 6 5',M4(a+.72*cos(k*2.400)*sin(k*.6+.4),1.800+.7*cos(k*.6+.4),b+.72*sin(k*2.400)*sin(k*.6+.4),0,0,0,.14),['#ff6fae','#ffb81c','#7ed957','#2f6bff'][k%4]);kP('cyl 14 .60',M4(a,2.500,b,0,0,0,.45,.35,.45),'#d8322f')});
 },tM,g);yield .8;tdBM=mesh(merge([[SPH,'#ff8fbf']]),SHINY);tdBM.visible=false;g.add(tdBM)});
const tdLad=(x,z)=>{const a=abs(x);if(a<4.300||a>10.800||P.y>EBN+3||z<31||z>113)return-1;const k=clamp(floor((115.900-z)/14),0,5);return k*2+(x>0?1:0)};
TCTX.push((x,z)=>{if(P.mode>1)return null;const i=tdLad(x,z);if(i<0)return null;const[s,Z]=tLadX(i),q=z-72-Z;if(!(abs(q+3.200)<3.200&&abs(abs(x)-8)<2.300||hypot(abs(x)-8.700,q-3)<2.400))return null;return{l:TLAD[i][1],f:()=>TDLA[i]()}});
TKLAPS.push((x,z)=>{const i=tdLad(x,z);if(i<0||abs(x)<5.300)return false;tAct('tdl',i,r2(P.x),r2(P.z));return true});
TEV.tdl=(by,my,i,a,b)=>{i=num(i,0,11)|0;const x=num(a,TX-12,TX+12,TX),z=num(b,30,115,72),[s,Z]=tLadX(i);sfxAt(i===3?'applaus':i===1||i===9?'schwapp':'automat',x,z,40);const X=TX+s*10;for(let k=0;k<4;k++)confetti(X,EBN+1+k*.6,72+Z+3-k*2,4,2);sag_({ph:i,x:TX+s*9,y:EBN+.4,z:72+Z-3},TDKR[i]);if(my){if(i===11)P.vy=0;if(now>(P.tdLg||0)){P.tdLg=now+6;gain(4)}if(i===5&&Math.random()<.3){geld(1);toast('Es fällt etwas heraus. Ein Stäbli.')}}};
TTAKT.push(dt=>{if(!play)return;if(tdReg>now){for(let i=0;i<2;i++)puff(P.x+rnd(-.8,.8),P.y+3.200,P.z+rnd(-.8,.8),1,.2,-3,9,.5);puff(P.x+rnd(-1,1),P.y+3.400,P.z+rnd(-1,1),1,.4,.2,0,.5);if(P.sp<.4&&tdReg-now<4&&!P.toE&&!P.toA&&P.mode<2){P.toE=1;tdReg=0;toast('Ein Eimer Regen. Auch Quellwasser.')}}
 const b=tdBla>now;tdBM.visible=b;if(b){const k=min(1,(now-P.tdBz)*1.500),s=.7*k*(P.gr||1);tdBM.position.set(P.x+sin(P.yaw)*(.35+s),P.y+.95*scl()+s*.3,P.z+cos(P.yaw)*(.35+s));tdBM.scale.setScalar(s+.05*sin(now*5));if(P.mode===4){P.vy=max(P.vy,-1.200);if(I.jump)P.vy=max(P.vy,1.500)}else if(now-P.tdBz>1&&P.mode!==4)tdBla=now}else if(P.tdBz){P.tdBz=0;SFX.plopp();puff(P.x,P.y+1,P.z,16,3,3)}});
TWEG_.push(()=>{tdReg=tdBla=0;P.tdBz=0;P.tdf=P.tdu=null});
// Rundumklapse und Reitfische treffen auch Rettiche und Automaten
TTREF.push((n,x,y,z,R)=>{for(const o of TDR)if(o.s<5&&now-o.t>4)n({x:TX+o.x,y:EBN,z:o.z},()=>tAct('tdr',o.i));for(const o of TDAU)if(!(o.kipp>now)&&!(o.war>now))n({x:TX+o.X,y:o.Y,z:o.Z},()=>tAct('tda',o.i))});
// Was erst drankommen soll, wenn sonst nichts zuständig ist (auch nach den Dateien weiter hinten im Alphabet)
tdLetzt.push([TKLAPS,tdBergKlaps]);
TBAU.push(function*(){for(const[l,f]of tdLetzt)if(!l.includes(f))l.push(f)});
// ═════════ Kartonstadt: Riesenpinguin, Statisten, Kartonpanzer, Filmteam, Onkel Urs. Kapitel 5 bis 8 ═════════
// Modi: 83 Riese, 84 Kartonpanzer, 85 auf dem Kopf eines Riesen. Örtliche Masse wie überall auf der Insel.
// Alles, was von selbst läuft (Statisten, Ersatzriese, Urs), folgt aus ck(). Übers Netz gehen gefallene Häuser, Würfe, Klapse und Bauchklatscher
const TRX=122,TRZ=-10,TRCB=49,TRCT=63,TRTOR=[83.500,53],TRS=[0,4,9,18],TRD_=120;           // TRS: Höhe je Stufe, TRD_: Dauer des Kostüms
const trIn=(x,z,r=0)=>abs(x-TRX)<TRCB+r&&abs(z-TRZ)<TRCT+r,trOff=()=>(S.jk|0)>=5,trKl=()=>P.mode<3||P.mode===4;
const TRBX=b=>86+b%4*24,TRBZ=b=>-58+(b>>2)*24;                             // Mitte von Block b
// ───────── Häuser: 80 Schachteln, ein Zeichenaufruf ─────────
const TRHS=[],TRBL=Array.from({length:20},()=>({t:-99,m:0,w:0}));
{const r=rng(517);for(let b=0;b<20;b++)for(let q=0;q<4;q++){const w=4.300+r()*.4,h=5+floor(r()*5)*.95;TRHS.push({b,q,x:TRBX(b)+(q&1?2.500:-2.500),z:TRBZ(b)+(q&2?2.500:-2.500),w,d:4.300+r()*.4,h,f:0,an:0,w_:0,lag:r()*.12,rut:1.500+r()*2.500,dreh:(r()-.5)*.7,wo:-9,hp:0,c:['#d9a869','#c9955a','#e0b47c','#cfa06a','#d3985c'][r()*5|0],s:null})}}
const TRLI={value:0};let TRHM=null,TRFM=null,TRKP=null,TRTB=null,TREW=null,TRER=null,TRUO=null,TRUE_=null,TRBG=null,TRTU=[],TRSI=[],TRLK=null,TRTR=null,TRAN=null;
const trHausMat=()=>patch(Object.assign(new T.MeshStandardMaterial({vertexColors:true,roughness:.9}),{userData:{u:{trL:TRLI}}}),'tokkarton',{pars:'uniform float trL;',
 color:`float li_=0.;{vec3 k_=diffuseColor.rgb;k_*=.90+.10*sin(vLP.y*210.)*smoothstep(60.,8.,length(vViewPosition))+.16*(fbm(vWP.xz*1.3+vWP.y)-.5);bool a_=abs(vLP.x)>.494&&abs(vLP.x)<.504,b_=abs(vLP.z)>.494&&abs(vLP.z)<.504;
  if((a_||b_)&&vLP.y<1.){float u_=a_?vLP.z:vLP.x;float tp_=smoothstep(.055,.045,abs(u_))*step(.80,vLP.y);vec2 g_=vec2((u_+.5)*4.,vLP.y*6.),c_=floor(g_),f_=abs(fract(g_)-.5);float w_=step(max(f_.x-.29,f_.y-.31),0.)*step(1.,c_.y)*step(c_.y,4.);float r_=step(max(f_.x-.36,f_.y-.38),0.)*step(1.,c_.y)*step(c_.y,4.);
   float h_=h21(c_+floor(vec2(vColor.r*913.,vColor.g*577.))+(a_?3.:11.)*sign(a_?vLP.x:vLP.z));vec3 v_=mix(vec3(.10,.15,.26),vec3(1.,.74,.30),step(.45,h_));k_=mix(k_,k_*.45,r_);k_=mix(k_,v_,w_);li_=w_*step(.45,h_);
   float d_=step(abs(u_+.02),.10)*step(vLP.y,.13);k_=mix(k_,vec3(.30,.14,.08),d_);k_=mix(k_,vec3(.80,.66,.42),tp_*.8);
   if(h_>.93&&w_>0.)k_=vec3(.85,.20,.16);}
  k_*=.62+.38*smoothstep(0.,.18,vLP.y);diffuseColor.rgb=k_;}`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*(vec3(.15,.13,.11)+li_*trL*1.1);`});
const trHausG=()=>merge([[new T.BoxGeometry(1,1,1).translate(0,.5,0),'#fff'],...[0,1,2,3].map(i=>[new T.BoxGeometry(.98,.012,.42).translate(0,0,.21),'#efe2cc',new T.Matrix4().makeRotationY(i*PI/2).multiply(M4(0,.995,.5,-.45+(i%2)*.75))])]);
const trMat4=(()=>{const A=new T.Matrix4(),B=new T.Matrix4();return o=>{const k=o.f,a=k*k*(PI/2-.06),w=o.w_,e=o.w/2,s=sin(w),c=cos(w),wo=now-o.wo<.7?sin((now-o.wo)*34)*.05*(.7-now+o.wo):0;
 // Kippen um die Unterkante, dann rutschen und sich dabei platt legen
 A.copy(M4(TX+o.x+s*(e+k*o.rut),EBN+sin(k*PI)*.4,o.z+c*(e+k*o.rut),0,w,0));B.copy(M4(0,0,0,a+wo,0,k*o.dreh*.25));A.multiply(B);A.multiply(M4(0,0,-e*(1-k*.55),0,-w+k*o.dreh,0,o.w,o.h*(1-.12*k),o.d));if(k>0){const q=1-.45*k;A.elements[0]*=lerp(1,q,.5);A.elements[8]*=lerp(1,q,.5)}return A}})();
const trSteht=o=>!(TRBL[o.b].m>>o.q&1);
/** Häuser eines Blocks umlegen. m: welche vier, w: Richtung. Gibt zurück, wie viele neu gefallen sind */
function trFall(b,m,w,t=ck()){const B=TRBL[b];if(!B)return 0;let n=0;const neu=m&~B.m;for(let q=0;q<4;q++)if(neu>>q&1){n++;const o=TRHS[b*4+q];o.an=1;o.w_=w+o.dreh*.5;o.hp=0;if(o.s)o.s.off=true;puff(TX+o.x,EBN+1,o.z,5,5,3)}if(n){B.m|=neu;B.t=t;B.w=w;sfxAt('trkarton',TX+TRBX(b),TRBZ(b),110)}return n}
/** Eigener Treffer: alle passenden Häuser in einem einzigen Ereignis melden */
function trUml(f,w){const l=[];for(let b=0;b<20;b++){let m=0;for(let q=0;q<4;q++){const o=TRHS[b*4+q];if(trSteht(o)&&f(o))m|=1<<q}if(m)l.push(b,m)}if(!l.length)return 0;act('we','trh',r2(w),...l.slice(0,24));return l.length/2}
TEV['trh']=(by,my,w,...l)=>{let n=0;const W=num(w,-99,99);for(let i=0;i+1<l.length&&i<24;i+=2)n+=trFall(num(l[i],0,19)|0,num(l[i+1],0,15)|0,W);if(my&&n){if(P.mode===83){const a=S.s.jkhaus|0;inc('jkhaus',n);gain(n*2);if((S.jk|0)===5&&!P.trZ5){const k=jkN();if(jkF()){P.trZ5=1;SFX.fanfare();toast('12 Häuser. Perfekt traurig.',1);setTimeout(()=>toast(jkK().f),1200)}else toast('Kartonhäuser: '+k+' von 12',1)}else if(floor(a/20)!==floor((a+n)/20))toast((a+n)+' Häuser umgelegt',1)}klSpeich()}};
// ───────── Bilder für Schilder ─────────
const TRRO=[['HELD','k'],['BAUM','s'],['ZWEITER BAUM','s'],['WIND','r'],['STUHL','s'],['PASSANT 7','r'],['BÖSEWICHT','k'],['LEICHE, LEBT','s']],TRRT={s:'Stillstehen. Acht Sekunden.',r:'Rennen. Mit Gefühl.',k:'Fünfmal klapsen. Egal wen.'};
const TRSC=[['tor','DREHORT','Ruhe! Oder schreien.','#d8322f','#fff'],['zu','DREHORT','Noch zu. Es staubt.','#1d2433','#ffc22e'],['kost','RIESENKOSTÜME','Bei 30 Grad waschen','#fff6ea','#1d2433'],['quel','QUELLWASSER','Macht alles grösser','#1fae9a','#fff'],['trom','TROCKNER','Nur für Riesen','#2f5fa8','#fff'],['eis','EISWÜRFEL','Falls es zu gross wird','#dff3ff','#1d2433'],['panz','KARTONPANZER','Munition: Filz','#5a8f3a','#fff'],['regi','REGIE','Bitte nicht umlaufen','#ffc22e','#1d2433']];
function trBild(){const k=document.createElement('canvas');k.width=k.height=1024;const x=k.getContext('2d'),z={};const f=(n,i,a,b,bg,fg)=>{const X=(i%2)*512,Y=(i>>1)*128;x.fillStyle=bg;x.fillRect(X,Y,512,128);x.strokeStyle=fg;x.lineWidth=5;x.strokeRect(X+9,Y+9,494,110);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.font=(b?58:66)+'px '+TSCH;x.fillText(a,X+256,Y+(b?50:68),470);if(b){x.font='29px '+TSCH;x.fillText(b,X+256,Y+95,460)}z[n]=[X/1024,1-Y/1024,(X+512)/1024,1-(Y+128)/1024]};
 TRSC.forEach(([n,a,b,c,d],i)=>f(n,i,a,b,c,d));TRRO.forEach(([a],i)=>f('r'+i,8+i,a,'',['#fff6ea','#e6f2dc'][i%2],'#1d2433'));const tx=new T.CanvasTexture(k);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;return{z,m:patch(new T.MeshStandardMaterial({map:tx,roughness:.85,side:T.DoubleSide}),'tokbild2',{emis:'totalEmissiveRadiance+=diffuseColor.rgb*.3;'})}}
const trSchG=(A,n,w,h)=>{const g=new T.PlaneGeometry(w,h),[a,b,c,d]=A.z[n],u=g.attributes.uv;for(let i=0;i<4;i++)u.setXY(i,i%2?c:a,i<2?b:d);return g};
// Kostüm über der eigenen Figur: Reissverschluss, Rückenzacken, Schwanz, Waschzettel
const TRKG=merge([...[0,1,2,3,4,5].map(i=>[new T.ConeGeometry([.1,.14,.17,.17,.14,.11][i],[.24,.34,.42,.4,.34,.26][i],5),i%2?'#ffc22e':'#ff7a3a',M4(0,1.300-i*.2,[-.2,-.33,-.43,-.48,-.5,-.47][i],-1.150)]),[new T.ConeGeometry(.17,.6,8),'#3f9a5a',M4(0,.16,-.62,-1.900)],
 [RBX(.035,.82,.03),'#c7cedd',M4(0,.56,.47,-.06)],[RBX(.09,.06,.05),'#ffc22e',M4(0,.9,.46)],[new T.TorusGeometry(.43,.045,7,26),'#3f9a5a',M4(0,.2,.01,PI/2,0,0,1.060,1.060,1)],[RBX(.12,.16,.015),'#fff',M4(.4,.3,.26,0,1,.2)],...[-1,1].flatMap(s=>[0,1].map(i=>[RBX(.13,.1,.03),i?'#ff7a3a':'#7ac08a',M4(s*(.24+i*.08),.42+i*.26,.40-i*.07,0,s*.6,s*.3)]))]);SHARED.add(TRKG);
function trKos(o,on){if(!o)return;if(on&&!o.u.trk){o.u.trk=mesh(TRKG,SHINY);o.u.b.add(o.u.trk)}if(o.u.trk)o.u.trk.visible=!!on}
const trHoehe=o=>{if(!o.u.trh){const g=o.u.body.geometry;if(!g.boundingBox)g.computeBoundingBox();o.u.trh=max(.9,g.boundingBox.max.y)*(o.u.gs||o.scale.x)}return o.u.trh};
// Ersatzkostüm für den Beleuchter: zu gross, geflickt, sein Gesicht schaut aus dem Bauch
const trErsG=()=>{const pr=[[.02,.16],[.46,.17],[.60,.34],[.58,.62],[.47,.95],[.35,1.200],[.33,1.380],[.26,1.550],[.02,1.620]].map(([x,y])=>new T.Vector2(x,y)),H_=HAUT[2];
 return{k:merge([[new T.LatheGeometry(new T.SplineCurve(pr).getPoints(22),28),p=>{const a=abs(atan2(p.x,p.z));return a<.95&&p.y<1.150?(sin(p.x*9+p.y*7)>.75?'#d8d2c2':'#f3eee2'):sin(p.y*31+p.x*4)>.9?'#2c3450':'#46527a'}],
   [new T.TorusGeometry(.56,.05,7,28),'#3a4468',M4(0,.24,0,PI/2)],[new T.TorusGeometry(.17,.035,7,20),'#2c3450',M4(0,.80,.50,-.24)],[sph(16,12),H_,M4(0,.79,.42,0,0,0,.155,.17,.15)],[sph(8,6),H_,M4(0,.78,.575,0,0,0,.028,.03,.03)],...[-1,1].flatMap(s=>[[sph(8,6),'#fff',M4(s*.055,.825,.545,0,0,0,.03)],[sph(6,5),'#1a1420',M4(s*.05,.822,.570,0,0,0,.013)],[RBX(.06,.014,.02),'#3a2a24',M4(s*.058,.870,.555,0,0,s*.2)]]),[RBX(.08,.014,.02),'#8a3030',M4(0,.715,.557,0,0,.12)],
   [new T.ConeGeometry(.09,.3,8),'#ff9a2a',M4(.02,1.380,.42,PI/2+.35)],[sph(12,9),'#fff',M4(.13,1.480,.23,0,0,0,.08)],[sph(12,9),'#fff',M4(-.15,1.420,.25,0,0,0,.08)],[sph(8,6),'#141018',M4(.15,1.495,.300,0,0,0,.034)],[sph(8,6),'#141018',M4(-.16,1.370,.315,0,0,0,.034)],[RBX(.2,.16,.02),'#d8322f',M4(.33,.62,.50,-.05,.55,.15)],[RBX(.16,.2,.02),'#ffc22e',M4(-.3,.42,.52,.1,-.5,-.2)],[RBX(.7,.03,.03),'#c7cedd',M4(0,1.180,-.36,0,0,.12)]]),
  a:merge([[sph(12,9),'#46527a',M4(0,-.27,0,0,0,0,.075,.34,.17)],[sph(10,8),H_,M4(0,-.62,.02,0,0,0,.055,.08,.05)]]),l:merge([[cyl(.095,.075,.24,10),'#3a3f52',M4(0,-.1,0)],[RBX(.17,.09,.3),'#fff',M4(0,-.2,.05)],[RBX(.175,.03,.31),'#d8322f',M4(0,-.235,.05)]])}};
// Kartonpanzer: hat keinen Boden, man läuft selbst
const TRPG=merge([[RBX(2.500,.75,3.300),p=>p.y<.55?'#a87b45':'#c9955a',M4(0,.78,0)],...[-1,1].flatMap(s=>[[RBX(.42,.62,3.500),'#7d5a34',M4(s*1.240,.58,0)],...[0,1,2,3].map(i=>[cyl(.27,.27,.06,14),'#e0b47c',M4(s*1.470,.55,-1.200+i*.8,0,0,PI/2)])]),[RBX(1.600,.52,1.600),'#d9a869',M4(0,1.370,-.75)],[cyl(.13,.13,2.200,12),'#8a6234',M4(0,1.400,1.050,PI/2)],[cyl(.17,.17,.24,12),'#6b4a26',M4(0,1.400,2.150,PI/2)],[RBX(.5,.02,3.320),'#e8d2a4',M4(0,1.165,0)],[RBX(.42,.42,.03),'#fff6ea',M4(.75,.85,1.660)],[RBX(.06,.3,.035),'#d8322f',M4(.75,.85,1.665)],[RBX(.3,.06,.035),'#d8322f',M4(.75,.85,1.665)]]);SHARED.add(TRPG);

// ───────── Bauen ─────────
TBAU.push(function*(g){
 const A=trBild();yield .1;
 TRHM=new T.InstancedMesh(trHausG(),trHausMat(),80);TRHM.frustumCulled=false;TRHM.castShadow=TRHM.receiveShadow=true;TRHS.forEach((o,i)=>{o.f=o.an=0;const c=col(o.c);c.offsetHSL(0,0,(i%9-4)*.008);TRHM.setColorAt(i,c);TRHM.setMatrixAt(i,trMat4(o))});g.add(TRHM);TRBL.forEach(b=>{b.m=0;b.t=-99});yield .2;
 for(const o of TRHS)o.s=addS({t:0,x:TX+o.x,z:o.z,hx:o.w/2,hz:o.d/2,c:1,s:0,y0:EBN-1,y1:EBN+o.h});yield .3;
 // Tor im Bauzaun mit zwei Flügeln
 const X=TRTOR[0],Z=TRTOR[1];bau(()=>{for(const s of[-1,1]){kFrame(TX+X+s*3.650,EBN,Z,0);kBox(0,-.4,0,.5,6.900,.5,'#5d6478',1)}kFrame(TX+X,EBN,Z,0);kBox(0,6.300,0,7.900,.4,.5,'#5d6478',0);
  // Kostümständer, Bottich, Kiste mit Eis, Regiestühle, Kamera
  kFrame(TX+90.500,EBN,50.600,0);for(const s of[-1,1])kBox(s*1.700,0,0,.12,2.400,.12,'#8f95a8',1);kBox(0,2.350,0,3.600,.1,.1,'#8f95a8',0);for(let i=0;i<4;i++){kP('sph 12 9',M4(-1.200+i*.8,1.350,0,0,0,0,.34,.62,.3),['#3f9a5a','#46527a','#8a5bc0','#ff7a3a'][i]);for(let j=0;j<3;j++)kP('oct',M4(-1.200+i*.8,1.750-j*.36,-.32,0,0,0,.13),'#ffc22e')}
  kFrame(TX+96,EBN,48,0);kCyl(0,0,0,2.300,1,'#8a5a36',22,1.080,0);kP('tor 26 .04',M4(0,.3,0,0,0,0,2.420),'#c9962e');kP('tor 26 .04',M4(0,.8,0,0,0,0,2.500),'#c9962e');kP('cyl 24 1',M4(0,.93,0,0,0,0,2.360,.06,2.360),'#8fe0d8');kBox(0,0,-3.200,1.400,.5,1.400,'#c98f5a',1);
  kFrame(TX+104.500,EBN,48,0);kBox(.8,0,0,5,6.800,6.400,'#e9edf5',1);kP('cyl 30 1',M4(-1.660,3.300,0,0,0,PI/2,2.650,.12,2.650),'#8f99b3');kP('cyl 30 1',M4(-1.740,3.300,0,0,0,PI/2,2.200,.12,2.200),'#1d2433');kBox(-1.720,6.050,-2,.1,.4,1.700,'#30364d',0);for(let i=0;i<3;i++)kP('cyl 14 1',M4(-1.720,6.250,.4+i*.75,0,0,PI/2,.22,.14,.22),['#d8322f','#ffc22e','#1fae9a'][i]);
  kFrame(TX+78,EBN,44,0);kBox(0,0,0,1.800,.9,1.300,'#dff3ff',1);for(let i=0;i<7;i++)kP('box',M4(-.6+(i%4)*.4,.85,-.3+(i>>2)*.5,.3*i,i,0,.34),'#bfeaff');
  kFrame(TX+76.500,EBN,49,0);for(const s of[-1,1]){kBox(s*.8,.55,0,.8,.1,.7,s>0?'#1d2433':'#d8322f',0);kBox(s*.8,.6,-.33,.8,.75,.08,s>0?'#1d2433':'#d8322f',0);for(const a of[-1,1])kBox(s*.8+a*.36,0,0,.07,.95,.6,'#8a5a36',0)}
  // Lampenmasten an den Ecken
  for(const a of[-1,1])for(const b of[-1,1]){kFrame(TX+TRX+a*46.500,EBN,TRZ+b*60.500,0);kCyl(0,0,0,.35,17,'#5d6478',8,.6);kBox(0,16.600,0,2.600,1.800,1,'#30364d',0)}},tM,g);
 yield .45;
 TRTU=[-1,1].map(s=>{const o=mesh(merge([[RBX(3.300,3.800,.14),p=>floor(p.x*2.200+9)%2?'#d9a05a':'#c98f4a',M4(-s*1.650,1.950,0)],[RBX(3.500,.16,.2),'#8a6234',M4(-s*1.650,1.950,0,0,0,s*.75)]]),tM);o.position.set(TX+X+s*3.350,EBN,Z);g.add(o);o.s=s;return o});TRTR=addS({t:0,x:TX+X,z:Z,hx:3.500,hz:.25,c:1,s:0,y0:EBN-1,y1:EBN+4});
 const tn=addS({t:1,x:TX+96,z:48,r:2.300,y0:EBN-1,y1:EBN+.9});tn.th=true;yield .5;
 // Schilder
 const sch=(n,x,y,z,ry,w,h)=>{const m=new T.Mesh(trSchG(A,n,w,h),A.m);m.position.set(TX+x,EBN+y,z);m.rotation.y=ry;m.receiveShadow=true;g.add(m);return m};
 const s0=sch('tor',X,5.300,Z+.32,0,6.400,1.600),s1=sch('zu',X,5.300,Z+.32,0,6.400,1.600);TRTU.t=[s0,s1];sch('tor',X,5.300,Z-.32,PI,6.400,1.600);sch('kost',90.500,2.900,50.700,PI,3.400,.85);sch('quel',96,2,51.600,PI,3.400,.85);sch('trom',102.700,7.400,48,-PI/2,5,1.250);sch('eis',78,1.700,44.700,PI,2.200,.55);sch('panz',74,2.700,21,PI/2,5,1.250);sch('regi',76.500,2.300,51.600,PI,2.600,.65);sch('kost',46,EBN-3.300,21.120,0,3.600,.9);yield .56;
 // Lichtkegel, nur wenn gedreht wird
 {const L=[];for(const a of[-1,1])for(const b of[-1,1]){const p=new V3(TX+TRX+a*46.500,EBN+17.400,TRZ+b*60.500),q=new V3(TX+TRX+a*10,EBN,TRZ+b*18),d=q.clone().sub(p),l=d.length(),m=new T.Matrix4().compose(p.clone().addScaledVector(d,.5),new T.Quaternion().setFromUnitVectors(new V3(0,-1,0),d.normalize()),new V3(1,1,1));L.push([new T.CylinderGeometry(.9,9,l,18,1,true),'#fff',m]);L.push([RBX(2.200,1.400,.12),'#fff',M4(p.x-a*.0,p.y+.1,p.z-b*.55)])}
  TRLK=new T.Mesh(merge(L),new T.MeshBasicMaterial({color:'#ffe9b0',transparent:true,opacity:.075,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));TRLK.castShadow=false;g.add(TRLK)}yield .6;
 TRKP=new T.InstancedMesh(TRPG,HFM,14);TRTB=new T.InstancedMesh(new T.SphereGeometry(.24,10,8),new T.MeshStandardMaterial({color:'#cfe23a',roughness:.95}),30);TREW=new T.InstancedMesh(new T.BoxGeometry(.6,.6,.6),new T.MeshStandardMaterial({color:'#c8efff',roughness:.1,transparent:true,opacity:.8}),30);for(const m of[TRKP,TRTB,TREW]){m.frustumCulled=false;m.castShadow=true;m.count=0;g.add(m)}yield .66;
 for(const q of[0,3,6,9])leutG(q);yield .7;for(const q of[11])leutG(q);
 TRFM=menge(g,[0,3,6,9,11].map(q=>({...leutG(q),f:mGrob(TRACHT[q%10][0],TRACHT[q%10][1])})),14);yield .76;
 // Requisiten in den Händen: Klappe, Tonangel, Kamera, Rollenschilder
 TRAN={k:mesh(merge([[RBX(1,.7,.06),'#1d2433'],[RBX(1,.14,.07),p=>floor(p.x*7+20)%2?'#fff':'#1d2433',M4(0,.44,0)],[RBX(.7,.05,.02),'#fff',M4(0,.08,.035)],[RBX(.5,.05,.02),'#fff',M4(-.1,-.1,.035)]]),SHINY),t:mesh(merge([[cyl(.03,.03,4,6),'#5d6478',M4(0,.6,1.700,1.250)],[sph(12,9),'#8b8790',M4(0,1.150,3.600,0,0,0,.2,.2,.4)]]),SHINY),c:mesh(merge([...[0,1,2].map(i=>[cyl(.03,.04,1.500,6),'#30364d',M4(cos(i*2.1)*.3,.7,sin(i*2.1)*.3,sin(i*2.1)*-.38,0,cos(i*2.1)*.38)]),[RBX(.5,.5,.9),'#1d2433',M4(0,1.600,0)],[cyl(.17,.2,.4,14),'#5d6478',M4(0,1.600,.6,PI/2)],...[-1,1].map(s=>[cyl(.26,.26,.12,16),'#30364d',M4(0,2,s*.26,0,0,PI/2)])]),SHINY)};for(const k in TRAN)g.add(TRAN[k]);
 TRSI=TRRO.map((r,i)=>{const o=new T.Group();o.add(new T.Mesh(trSchG(A,'r'+i,1.500,.375),A.m));const s=mesh(new T.CylinderGeometry(.025,.025,1.100,6),SHINY);s.geometry=merge([[s.geometry,'#8a5a36',M4(0,-.6,-.03)]]);o.add(s);o.visible=false;g.add(o);return o});yield .84;
 // Ersatzriese
 {const q=trErsG();TRER=new T.Group();const k=mesh(q.k,HFM);TRER.add(k);TRER.k=k;TRER.a=[-1,1].map(s=>{const a=mesh(q.a,HFM);a.position.set(s*.42,1.120,0);TRER.add(a);return a});TRER.l=[-1,1].map(s=>{const a=mesh(q.l,HFM);a.position.set(s*.2,.25,0);TRER.add(a);return a});TRER.scale.setScalar(12/1.620);TRER.visible=false;g.add(TRER)}yield .9;
 // Onkel Urs
 {const o=TRUO=makePenguin(2,'',0);o.scale.setScalar(16/1.380);const M='#5a7a3a',m=mesh(merge([...Array.from({length:16},(_,i)=>{const a=i*2.400,y=.55+(i%7)*.13,r=[.47,.46,.43,.39,.35,.31,.27][i%7];return[sph(8,6),i%3?M:'#7a944a',M4(sin(a)*r*.93,y,-abs(cos(a))*r*.86,0,0,0,.08+.02*(i%3),.06,.07)]}),[sph(12,8),'#eef4fa',M4(.02,1.360,-.02,0,0,.1,.17,.07,.17)],[sph(10,7),'#eef4fa',M4(.1,1.330,.06,0,0,0,.1,.05,.09)],...Array.from({length:9},(_,i)=>[new T.ConeGeometry(.035,.2-abs(i-4)*.02,5),'#e8ecf2',M4((i-4)*.05,.945,.335-abs(i-4)*.014,PI+.15)])]),FAB);o.u.b.add(m);
  o.lid=mesh(merge([-1,1].map(s=>[sph(12,8),'#2a3658',M4(s*.135,1.150,.225,0,s*.5,0,.085,.075,.05)])),SHINY);o.u.b.add(o.lid);
  o.tuch=mesh(merge([[LOFT([[-.5,.5,.03,.02],[-.2,.5,.05,0],[0,.46,.06,0],[.2,.5,.05,0],[.5,.5,.03,.02]],10).rotateY(PI/2),p=>floor((p.x+2)*9)%2?'#d8322f':'#fff6ea',M4(0,1.420,0,0,0,0,.62,1,.75)],...[-1,1].map(s=>[RBX(.05,.34,.42),p=>floor((p.y+2)*13)%2?'#d8322f':'#fff6ea',M4(s*.29,1.260,0,0,0,s*.12)])]),FAB);o.u.b.add(o.tuch);g.add(o);
  TRUE_=addS({t:1,x:TX+BEK[0],z:BEK[1],r:5.600,y0:TER-3,y1:TER+13.500})}yield .95;
 // Ein eigener Berg, falls das Badedorf keinen mitbringt
 if(typeof TDBERG==='undefined'){const q=new T.IcosahedronGeometry(1,4),p=q.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.1*sin(x*7+y*5)*cos(z*8)+.05*sin(y*19+x*11);p.setXYZ(i,x*k*(1-.28*max(0,y)),y*k,z*k*(1-.28*max(0,y)))}q.computeVertexNormals();TRBG=mesh(merge([[q,p=>p.y>12.500?'#eef4fa':sin(p.x*1.700)*cos(p.z*1.500+p.y)>.1?'#5a7a3a':sin(p.y*2.300)>.3?'#77736f':'#8b8790',M4(0,6,0,0,0,0,6.400,9.600,6.200)]]),HFM);TRBG.position.set(TX+BEK[0],TER-.6,BEK[1]);g.add(TRBG)}
 yield 1});

// ───────── Wer ist gerade gross? ─────────
let TRGL=[];const TRRE={x:98,z:26,yaw:0,sp:0,fl:-99,da:0,st:0},TRUR={x:BEK[0],z:BEK[1],y:0,yaw:.6,sp:0,k:0,hit:-99,eis:-99,fin:-99,fl:-99,an:0,ph:0,auf:-99};
// Rechteck durch die Strassen, für Ersatzriesen und Urs. d: Drehsinn
const trRund=(s,x0,x1,z0,z1)=>{const a=x1-x0,b=z1-z0;s=((s%(2*(a+b)))+2*(a+b))%(2*(a+b));return s<a?[x0+s,z0]:s<a+b?[x1,z0+s-a]:s<2*a+b?[x1-(s-a-b),z1]:[x0,z1-(s-2*a-b)]};
const trNach=(o,[x,z],v,dt)=>{const dx=x-o.x,dz=z-o.z,d=hypot(dx,dz);if(d>70){o.x=x;o.z=z;o.sp=0;return}const m=min(d,v*dt);if(d>.05){o.x+=dx/d*m;o.z+=dz/d*m;if(m>.004)o.yaw+=adiff(atan2(dx,dz),o.yaw)*min(1,dt*3)}o.sp=lerp(o.sp,m/max(dt,.001),min(1,dt*8))};
const trKampf=()=>play&&(S.jk|0)===8&&!(TRUR.fin>-50&&now-TRUR.fin>9)||[...remotes.values()].some(r=>r.trn&&r.trn[0]===1);
/** Kopf eines Riesen: [x,y,z,yaw,Höhe] in Weltmassen */
const trKopf=id=>{const g=TRGL.find(g=>g.id===id);if(!g)return null;const w=g.yaw;return[g.x+sin(w)*g.sz*.02,g.y+g.sz*(g.pi?.45:.97),g.z+cos(w)*g.sz*.02,w,g.sz]};
// ───────── Schritte: Jeder rechnet sie selbst aus dem Gang der Figur ─────────
function trStapf(x,y,z,sz,ich){const d=hypot(x-P.x,z-P.z),k=sz/18;sfxAt('trstapf',x,z,60+90*k,k);puff(x,y+.2,z,ich?5:9,5*k+1,2*k+1);if(!play)return;setBebe((ich?.16:.5*max(0,1-d/80))*k);TRHO=now;TRHX=x;TRHZ=z;TRHR=50*k;
 if(!ich&&P.mode<2&&d<44*k&&!(P.safe>now)){P.y+=.1;toAir(0);P.vy=2.600+3.400*k*(1-d/(44*k+1));if(d<30)trDram(1)}}
let TRHO=-9,TRHX=0,TRHZ=0,TRHR=0,trAcc=0;
function trDram(n){if(!play||(S.jk|0)<6&&!S.s.jkdram)  {if((S.jk|0)<5)return}const a=S.s.jkdram|0;inc('jkdram',n);klSpeich();if((S.jk|0)===6&&jkF()){if(!P.trZ6){P.trZ6=1;SFX.fanfare();toast('60 Punkte Dramatik. Ich weine.',1);setTimeout(()=>toast(jkK().f),1200)}return}
 if(floor(a/10)!==floor((a+n)/10)){gain(6);toast('Dramatik: '+((S.jk|0)===6?jkN()+' von 60':a+n),1)}}
// ───────── Schnitt! Das Kostüm läuft ein ─────────
function trSchnitt(t,weg){if(P.mode===83||P.mode===84||P.mode===85){const s=P.mode===83;P.mode=0;P.trB=P.trJ=P.trDr=null;P.vx=P.vy=P.vz=0;P.pitch=P.roll=0;P.safe=now+2;if(s){P.trS=0;P.grT=0;P.gr=min(P.gr,2.400);inc('jkschn');SFX.schrumpf();puff(P.x,P.y+2,P.z,40,7,6)}}
 SFX.trklapp();toast('Schnitt!',1);if(t)toast(t);const o=TRTE[0];if(tNah(o.x,o.z)<30)sag_({x:TX+o.x,y:EBN,z:o.z},'Schnitt!');if(weg)tBogen(()=>[TRTOR[0],EBN,TRTOR[1]+9],1.800,12,()=>{P.safe=now+1})}
// ───────── Riese (Modus 83) ─────────
const trGr=k=>TRS[k]/trHoehe(avatar);
function trWachs(k){P.trS=k;P.grZ=trGr(k);P.grT=now+1;SFX.wachs();if(k===3){P.trE=now+TRD_;inc('jkriese');setTimeout(()=>{if(P.mode===83)toast('18 Meter. Klaps fegt, Tauchen klatscht, Essen brüllt.')},900)}puff(P.x,P.y+1,P.z,30,6,5)}
TMODI[83]=(dt,wx,wz,mv,wy)=>{
 if(!avatar||!P.trS){P.mode=0;return}const k=P.trS,sz=TRS[k],q=sz/18,X=P.x-TX;P.grZ=trGr(k);P.grT=now+1;P.y=max(tHoch(P.x,P.z),0)+(P.trJ?P.trJ.y:0);S.en=max(S.en,6);
 // Trockner: 2,4 s Schleudern, dann in zwei Schüben heraus
 if(P.trDr){const u=now-P.trDr;if(u<2.400){P.x=TX+101.400;P.z=48;P.y=EBN+3.300-2*cos(u*9);P.yaw=-PI/2;P.pitch=0;P.roll=u*9;P.sp=0;setBebe(.12);if(Math.random()<.4)puff(P.x-3,EBN+3,48,2,3,2);return}P.trDr=null;P.roll=0;P.x=TX+97;P.z=47;P.trV=[-9,-3];trWachs(2);SFX.plopp();P.tr3=now+1.300}
 if(P.tr3&&now>P.tr3){P.tr3=0;trWachs(3);SFX.fanf()}
 if(k===3&&P.trE-now<20&&!P.trW20){P.trW20=1;toast('Das Kostüm wird eng. Noch 20 Sekunden.')}if(k===3&&P.trE-now>21)P.trW20=0;
 if(k===3&&now>P.trE){trSchnitt('Das Kostüm ist eingelaufen. Nochmals ins Quellwasser.');return}
 if(P.trE2&&now>P.trE2&&k<3&&!P.tr3){trSchnitt('Nur feucht geworden. Der Trockner steht daneben.');return}
 // Brüllen, solange die Essen-Taste gehalten wird
 if(I.eat&&!P.trB&&now>(P.trRc||0)){P.trR=now+.6;if(now>(P.trRs||0)){P.trRs=now+1.500;SFX.trbrull();inc('jkbrull');act('we','trr',r2(P.x),r2(P.z),r2(P.yaw%TAU),k)}}
 // Bauchklatscher: Absprung, Flug, Aufprall, liegen
 const B=P.trB;if(B){B.t+=dt;const u=B.t;P.yaw=B.w;if(u<.62){const s=sin(u/.62*PI);P.y+=s*5*q;P.vx=sin(B.w)*26*q;P.vz=cos(B.w)*26*q;P.pitch=lerp(0,PI/2,sst(.05,.5,u))}else{if(!B.da){B.da=1;trBauch(q)}P.vx*=exp(-dt*5);P.vz*=exp(-dt*5);P.pitch=PI/2*(1-sst(1.500,2,u));if(u>=2){P.trB=null;P.pitch=0}}P.x+=P.vx*dt;P.z+=P.vz*dt;P.sp=0}
 else{
  const v=[0,7,11,16][k]*(P.trR>now?.55:1)*mv,a=1-exp(-dt*(k===3?2.800:5));P.vx=lerp(P.vx,wx*v,a);P.vz=lerp(P.vz,wz*v,a);if(P.trV){P.vx+=P.trV[0];P.vz+=P.trV[1];P.trV=null}if(mv)P.yaw+=adiff(wy,P.yaw)*min(1,dt*4);P.x+=P.vx*dt;P.z+=P.vz*dt;P.sp=hypot(P.vx,P.vz);P.pitch=0;P.roll=0;
  if(I.dp&&!P.trJ&&k>1){P.trB={t:0,w:mv?wy:P.yaw};SFX.whoosh()}else if(I.jp&&!P.trJ){P.trJ={y:0,v:13*sqrt(q)+3};SFX.jump()}
  if(P.trJ){const j=P.trJ;j.y+=j.v*dt;j.v-=26*dt;if(j.y<=0){P.trJ=null;trStapf(P.x,P.y,P.z,sz*1.150,1);trUml(o=>hypot(TX+o.x-P.x,o.z-P.z)<9*q+2.500,P.yaw+PI/2)}}
  // Wer ein Haus berührt, schiebt es um. So bleibt der Riese nirgends stecken
  const R=6.200*q;if(!P.trJ&&P.sp>1){const w=atan2(P.vx,P.vz),n=trUml(o=>{const dx=TX+o.x-P.x,dz=o.z-P.z,ex=max(0,abs(dx)-o.w/2),ez=max(0,abs(dz)-o.d/2);return hypot(ex,ez)<R*.86&&dx*P.vx+dz*P.vz>-R},w);if(n){P.vx*=.55;P.vz*=.55;setBebe(.2)}}}
 const x=P.x-TX,z=P.z;if(k===1&&trIn(x,z,2)&&!trIn(x,z,-2)){P.x=TX+clamp(x,TRX-TRCB+2,TRX+TRCB-2);P.z=clamp(z,TRZ-TRCT+2,TRZ+TRCT-2)}
 if(x<70||z<-86||z>61||x>206||tHoch(P.x,P.z)<.1)trSchnitt('Das ist nicht mehr im Bild.',1)};
TKAM[83]=()=>[0,13,23,37][P.trS|0]*(P.trR>now?.9:1)/((P.gr||1)**.8*(.62+.38*scl()));
// Klaps fegt eine Häuserzeile seitlich weg
TKLM[83]=()=>{P.slapCd=.8;const q=TRS[P.trS]/18;if(avatar)avatar.u.slap=.3;const n=trUml(o=>{const dx=TX+o.x-P.x,dz=o.z-P.z,d=hypot(dx,dz);return d<21*q+3&&(d<5||cos(atan2(dx,dz)-P.yaw)>.25)},P.yaw+PI*.5);setBebe(.25*q);if(n){SFX.crash();kette('Häuserzeile')}
 let m=0;for(const o of TRST){const f=trStO(o);if(m<3&&hypot(f.x-P.x,f.z-P.z)<15*q&&now-o.fl>4){m++;const w=atan2(f.x-P.x,f.z-P.z);act('we','trsl',o.i,r2(sin(w)),r2(cos(w)))}}
 for(const g of TRGL)if(g.id!=='ich'&&hypot(g.x-P.x,g.z-P.z)<16*q+4){if(g.id==='e')act('we','trer');else if(g.id==='u')act('we','trul',0);else act('we','trs',g.id,r2(sin(P.yaw)),r2(cos(P.yaw)))}};
function trBauch(q){SFX.boom();trStapf(P.x,P.y,P.z,24*q,1);setBebe(.7*q);const s=sin(P.yaw),c=cos(P.yaw);const n=trUml(o=>{const dx=TX+o.x-P.x,dz=o.z-P.z,l=dx*s+dz*c,t=abs(dx*c-dz*s);return l>-8*q&&l<34*q&&t<(l<14*q?12:10.500)*q+1.500},P.yaw);if(n>2)inc('jkstrasse');for(let i=0;i<8;i++)puff(P.x+s*i*4*q,P.y+.4,P.z+c*i*4*q,8,8,4);
 act('we','trb',r2(P.x),r2(P.z),P.trS);
 const u=TRGL.find(g=>g.id==='u');if(u&&TRUR.k>.98){const dx=u.x-P.x,dz=u.z-P.z,d=hypot(dx,dz);if(d<24&&(dx*s+dz*c)/(d||1)>.1){if(P.trS<3){toast('Bauch zu klein. Zuerst in den Trockner.');return}if(trStoss()>0&&!(ck()-TRUR.eisC<5)){act('we','trul',1);P.trB=null;P.pitch=0;P.trV=[-dx/d*30,-dz/d*30];toast('Er war schneller! Warte, bis er ausholt.');return}act('we','tru',r2(dx/d),r2(dz/d));P.trV=[-dx/d*14,-dz/d*14]}}}
// ───────── Kartonpanzer (Modus 84) ─────────
TMODI[84]=(dt,wx,wz,mv,wy)=>{const t=P.tp_||(P.tp_={w:P.yaw,v:0});if(mv){const a=adiff(wy,t.w);t.w+=clamp(a,-2.400*dt,2.400*dt);t.v=lerp(t.v,abs(a)<1.200?7.500*mv:1.500,1-exp(-dt*4))}else t.v*=exp(-dt*4);P.vx=sin(t.w)*t.v;P.vz=cos(t.w)*t.v;P.x+=P.vx*dt;P.z+=P.vz*dt;aCollide(P,1.500,1);P.yaw=t.w;P.sp=abs(t.v);P.pitch=P.roll=0;const x=P.x-TX,z=P.z,X=clamp(x,75,169),Z=clamp(z,-71,60);if(X!==x||Z!==z){P.x=TX+X;P.z=Z;if(now>(P.trPg||0)){P.trPg=now+5;toast('Der Panzer gehört der Requisite. Er bleibt hier.')}}
 P.y=lerp(P.y,tHoch(P.x,P.z),min(1,dt*12));if(I.jp){P.mode=0;P.tp_=null;P.y+=.3;toAir(0);P.vy=7;return}};
TKAM[84]=()=>10;TKLM[84]=()=>{P.slapCd=.45;trWurf(1);inc('jktennis')};
/** Werfen oder schiessen: k 0 Eiswürfel, 1 Tennisball. Zielt von selbst auf Riesen in Blickrichtung */
function trWurf(k){const y0=P.y+(k?1.700:1.200),fx=sin(camYaw),fz=cos(camYaw);let b=null,bd=.55;for(const g of TRGL){if(g.id==='ich')continue;const dx=g.x-P.x,dz=g.z-P.z,d=hypot(dx,dz);if(d>75)continue;const a=abs(adiff(atan2(dx,dz),camYaw));if(a<bd){bd=a;b=g}}
 const v=k?32:24;let vx=fx*v,vz=fz*v,vy=clamp(.42-camPit,0,.9)*v*.55+3;if(b){const dx=b.x-P.x,dz=b.z-P.z,d=hypot(dx,dz)||1,t=max(.25,d/v);vx=dx/t;vz=dz/t;vy=(b.y+b.sz*.55-y0)/t+6.500*t}if(P.mode===84)P.tp_.v-=2.500;act('we','trw',r2(P.x+fx*1.200),r2(y0),r2(P.z+fz*1.200),r2(vx),r2(vy),r2(vz),k)}
const TRW_=[];TEV['trw']=(by,my,x,y,z,vx,vy,vz,k)=>{if(TRW_.length>28)TRW_.shift();const q=[x,y,z].map((v,i)=>num(v,[2900,-5,-300][i],[3500,90,300][i]));TRW_.push({x:q[0],y:q[1],z:q[2],vx:num(vx,-80,80),vy:num(vy,-60,60),vz:num(vz,-80,80),k:num(k,0,1)|0,my,t:5});sfxAt(k?'trtennis':'swing',q[0],q[2],50)};
function trWurfTakt(dt){let a=0,b=0;for(let i=TRW_.length;i--;){const s=TRW_[i];s.t-=dt;s.vy-=13*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt;let weg=s.t<0,h=gl(s.x,s.z,s.y);
  for(const g of TRGL)if(!weg&&!(s.my&&g.id==='ich')&&hypot(g.x-s.x,g.z-s.z)<g.sz*.36&&s.y<g.y+g.sz&&s.y>g.y){weg=1;puff(s.x,s.y,s.z,16,4,4);sfxAt(s.k?'trtennis':'splash',s.x,s.z,60);if(s.my){act('we','trt',g.id,s.k);gain(3);if(s.k)trDram(3);else inc('jkeis')}}
  if(!weg&&s.y<h+.2){if(s.k&&!s.hu&&abs(s.vy)>3){s.vy=abs(s.vy)*.6;s.y=h+.25;s.vx*=.7;s.vz*=.7;s.n=(s.n|0)+1;if(s.n>3)s.hu=1}else weg=1;if(s.my&&weg!==2&&!s.hw){const o=TRHS.find(o=>trSteht(o)&&abs(TX+o.x-s.x)<o.w/2+.6&&abs(o.z-s.z)<o.d/2+.6);if(o){s.hw=1;act('we','trk',TRHS.indexOf(o))}}if(weg)puff(s.x,s.y,s.z,6,2,2)}
  if(weg){TRW_.splice(i,1);continue}D.position.set(s.x,s.y,s.z);D.rotation.set(s.t*7,s.t*5,0);D.scale.setScalar(1);D.updateMatrix();if(s.k)TRTB.setMatrixAt(a++,D.matrix);else TREW.setMatrixAt(b++,D.matrix)}
 TRTB.count=a;TREW.count=b;TRTB.visible=a>0;TREW.visible=b>0;if(a)TRTB.instanceMatrix.needsUpdate=true;if(b)TREW.instanceMatrix.needsUpdate=true}
TEV['trt']=(by,my,id,k)=>{if(id==='e'){if(k)trErsSag(pick(['Aua! Filz!','Vorteil Panzer!','Das stand nicht im Vertrag!']));else{TRRE.fl=now;trErsSag('KALT! Ich kündige!');if(my)inc('jkersatz')}}
 else if(id==='u'){if(k)trUSag(pick(['Eine Mücke?','Hat da jemand Tennis gesagt?','Links hat es gekitzelt.']));else{TRUR.eis=now;TRUR.eisC=ck();trUSag(pick(['Huch! Kalt!','Ist das Wasser schon wieder kalt?','Brrr. Wer macht da auf?']))}}
 else if(id===NET.me&&P.mode===83&&!P.trDr){if(k){setBebe(.2);if(now>(P.trTs||0)){P.trTs=now+3;toast('Ein Tennisball. Sehr treffend.')}}else if((P.trS|0)>1){P.trS--;P.tr3=0;P.trE2=now+25;P.trE=now+25;SFX.schrumpf();toast('Eiswürfel! Das Kostüm läuft ein.',1)}else trSchnitt('Eiskalt eingelaufen.')}};
// ───────── Auf dem Kopf (Modus 85) ─────────
TMODI[85]=(dt,wx,wz,mv,wy)=>{const h=trKopf(P.trA);if(!h||I.jp){P.mode=0;P.trA=null;toAir(0);P.vy=h?7:2;P.vx=wx*6*mv;P.vz=wz*6*mv;return}P.x=h[0];P.y=h[1];P.z=h[2];if(mv)P.yaw=wy;P.sp=0;P.vx=P.vy=P.vz=0;P.pitch=P.roll=0};
TKAM[85]=()=>17;TKLM[85]=()=>{const id=P.trA;SFX.slap();puff(P.x,P.y,P.z,8,3,2);if(id==='e')trErsSag('Wer klopft da? Ich wohne hier nicht.');else if(id==='u')trUSag('Herein.');else act('we','trs',id,0,0);trDram(1)};
TEV['trs']=(by,my,id,dx,dz)=>{if(id!==NET.me||P.mode!==83)return;const a=num(dx,-1,1),b=num(dz,-1,1);SFX.slap();setBebe(.4);if(a||b){if(!P.trB)P.trV=[a*26,b*26];toast((remotes.get(by)?.name||'Jemand')+' klapst. In deiner Grösse.')}else toast('Jemand klopft auf deinen Kopf.')};
TEV['trr']=(by,my,x,z,w,k)=>{const X=num(x,2900,3500),Z=num(z,-300,300),W=num(w,-9,9),q=TRS[num(k,1,3)|0]/18;if(!my)sfxAt('trbrull',X,Z,200,1.200);for(let i=0;i<12;i++)puff(X+sin(W)*(6+i*3)*q,EBN+11*q,Z+cos(W)*(6+i*3)*q,2,3+i*.5,1,0,.7);for(const o of TRHS)if(trSteht(o)&&hypot(TX+o.x-X,o.z-Z)<45*q)o.wo=now;TRHO=now;TRHX=X;TRHZ=Z;TRHR=60*q;
 if(!my&&play&&P.mode<2&&!(P.safe>now)){const dx=P.x-X,dz=P.z-Z,d=hypot(dx,dz)||1;if(d<38*q&&(dx*sin(W)+dz*cos(W))/d>.4){P.y+=.1;P.vx=dx/d*13;P.vz=dz/d*13;P.vy=4;P.mode=2;P.flatT=.8;P.safe=now+1.500;trDram(4)}}};
TEV['trb']=(by,my,x,z,k)=>{if(!my)trStapf(num(x,2900,3500),EBN,num(z,-300,300),TRS[num(k,1,3)|0]*1.500,0)};
TEV['trk']=(by,my,i)=>{const o=TRHS[num(i,0,79)|0];if(!o||!trSteht(o))return;o.wo=now;sfxAt('trkarton',TX+o.x,o.z,40,.6);if(++o.hp>=3){o.hp=0;trFall(o.b,1<<o.q,Math.atan2(o.x-TRX,o.z-TRZ));if(my){inc('jkschacht');trDram(2);sag_({x:TX+o.x,y:EBN,z:o.z},pick(['Das war nur angeklebt.','Hinten steht: Bananen.','Wohnung frei!']))}}};

// ───────── Statisten: laufen auf Runden durch die Strassen, aus der gemeinsamen Uhr ─────────
const TRNX=[77,98,122,146,167],TRNZ=[-67,-46,-22,2,26,46],TRST=[];
{const r=rng(88);for(let i=0;i<20;i++){const a=r()*4|0,b=r()*5|0;TRST.push({i,v:i%4,x0:TRNX[a]+(r()-.5)*4,x1:TRNX[a+1]+(r()-.5)*4,z0:TRNZ[b]+(r()-.5)*4,z1:TRNZ[b+1]+(r()-.5)*4,s0:r()*90,d:r()<.5?1:-1,sp:1.900+r()*1.200,ph:r()*9,fl:-99,dx:0,dz:0,x:0,z:0,yaw:0,art:0})}}
const trStO=o=>({x:TX+o.x,y:EBN,z:o.z});
// Filmteam: 0 Regieassistentin Klara, 1 Kamera, 2 Ton, 3 Licht, 4 bis 7 Requisite. Sie stehen beim Tor
const TRTE=[[79.500,50.800,PI*.5],[80,45.500,PI*.75],[77,41,PI*.6],[75.500,37,PI*.5],[91,45,PI],[92.500,45.500,PI],[89,45.500,PI],[87.500,44.900,PI]].map(([x,z,w],i)=>({i:100+i,x,z,hx:x,hz:z,yaw:w,w0:w,v:[1,0,2,3,4,1,4,3][i],ph:i*1.700,sp:0,fl:-99,dx:0,dz:0,art:0}));
const TRSS=['Ich habe eine Textzeile. Sie lautet «Aaah».','Ich spiele Passant 7. Sieben ist wichtig.','Wegrennen kann ich. Hinrennen übe ich noch.','Mein Haus ist aus Karton. Die Miete nicht.','Ich sterbe in Szene 1. Seit elf Jahren.','Bin ich im Bild?'],TRSP=['AAAH! Mit Gefühl!','Er ist hinter mir! Bin ich im Bild?','Mein Karton!','Nochmals, bitte!','Rennen von Vorteil!'],TRSK=['Das war nicht mein Stuntdouble!','Autsch! War das gut?','Endlich eine Nahaufnahme!','Ich bin in der Gewerkschaft!','Bitte nochmals, ich habe geblinzelt.'],
 TRSC_=[['Wer das Tor offen lässt, wird Hauptrolle.','Okawari sagt, es sei perfekt. Also nochmals.','Szene 1. Elf Jahre. Ich bin zuversichtlich.'],['Ich glaube, die Kamera läuft. Ich glaube.','Unschärfe ist ein Stilmittel.'],['Der Ton ist wunderbar. Man hört nur mich.','Pssst. Ich nehme die Stille auf.'],['Das Licht ist an. Mehr kann ich nicht versprechen.','Wer steckt im Ersatzkostüm? Mein Bruder.'],['Haus aufstellen. Haus umfallen. Haus aufstellen.','Vorsicht, frisch geklebt!'],['Oben ist, wo der Pfeil hinzeigt.','Ich war Architekt. Es hat sich wenig geändert.'],['Klebeband ist alle. Wir nehmen Zuversicht.','Block sieben steht schief. Wie im Leben.'],['Vierzig Sekunden pro Haus. Rekord sind neun.','Bitte nicht atmen, es zieht.']];
TEV['trsl']=(by,my,i,dx,dz)=>{const n=num(i,0,107)|0,o=n>=100?TRTE[n-100]:TRST[n];if(!o||now-o.fl<3)return;o.fl=now;o.dx=num(dx,-1,1);o.dz=num(dz,-1,1);o.art=(o.i+floor(ck()/3))%4;const q=trStO(o);sfxAt('slap',q.x,q.z,50);puff(q.x,q.y+1,q.z,12,4,4);if(my){gain(5);inc('jkstat');kette('Statist')}setTimeout(()=>sag_(q,pick(TRSK)),500)};
function trLeute(dt){TRFM.neu();const off=trOff(),rs=TRGL.filter(g=>g.sz>6),e=tEreig(5);
 const fig=(o,w)=>{const a=now-o.fl,q={x:TX+o.x,y:EBN,z:o.z,yaw:o.yaw,ph:o.ph,sp:o.sp};if(a<3.200){q.sp=0;const u=min(1,a/1.100),b=1-sst(2.500,3.100,a);q.x+=o.dx*6*u*b;q.z+=o.dz*6*u*b;w={};
   if(o.art===0){w.gy=sin(u*PI)*5;w.m=M4(0,.9*(u<1?1:0),0,u*TAU,0,0).multiply(M4(0,-.9*(u<1?1:0),0));w.up=1;if(a>1.100)w={lach:1}}else if(o.art===1){w.gy=sin(u*PI)*1.500;w.lie=a<2.400?1:0}else if(o.art===2){w.panik=1;q.sp=6;q.yaw=now*7}else{w.gy=sin(u*PI)*3;w.m=M4(0,0,0,0,u*18,0);if(a>1.100)w={wink:1}}}
  else{const h=now-TRHO;if(h<.5&&hypot(q.x-TRHX,q.z-TRHZ)<TRHR)w.gy=(w.gy||0)+sin(h/.5*PI)*.9}
  TRFM.put(o.v,q,w)};
 if(off)for(const o of TRST){const a=o.x1-o.x0,b=o.z1-o.z0,[x,z]=trRund(o.s0+o.d*ck()*o.sp,o.x0,o.x1,o.z0,o.z1);const yw=atan2(x-o.x,z-o.z);if(hypot(x-o.x,z-o.z)>.004)o.yaw+=adiff(yw,o.yaw)*min(1,dt*8);o.x=x;o.z=z;o.sp=o.sp;let pa=0;for(const g of rs)if(hypot(g.x-TX-x,g.z-z)<34)pa=1;const zu=TRBL.some((B,i)=>B.m&&abs(TRBX(i)-x)<9&&abs(TRBZ(i)-z)<9);fig(o,pa?{panik:1}:zu?{lach:1}:o.i%5===0?{buch:1}:{});
  if(now>(TRFM.s||0)&&P.mode<3&&hypot(TX+x-P.x,z-P.z)<(pa?14:4.500)){TRFM.s=now+(pa?3:7);sag_(trStO(o),pick(pa?TRSP:TRSS),2.350)}}
 // Team: Requisite läuft zu gefallenen Blöcken, Kamera und Klappe bei Ereignis 5 zum Drehort
 const zu=[];TRBL.forEach((B,i)=>{if(B.m&&ck()-B.t>14)zu.push(i)});
 for(const o of TRTE){const n=o.i-100;let tx=o.hx,tz=o.hz,w={},v=3;if(n>3&&zu.length){const b=zu[(n-4)%zu.length];tx=TRBX(b)+(n-5.500)*1.800;tz=TRBZ(b)+7;v=8}else if(n<2&&e&&TRKL.da){tx=TRKL.x+(n?5:3.200);tz=TRKL.z+(n?4:5.500);v=30}
  if(n>3){const an=abs(o.z-tz)<.4;let ax=an?tx:77,az=o.x<77.600||an?tz:o.z;if(an&&abs(o.x-tx)<.3){ax=tx}const dx=ax-o.x,dz=az-o.z,d=hypot(dx,dz);if(d>.1){const m=min(d,v*dt);o.x+=dx/d*m;o.z+=dz/d*m;o.yaw=atan2(dx,dz);o.sp=v}else{o.sp=0;if(zu.length)w.schieb=1;else{o.yaw=o.w0;w.tuck=n%2}}}
  else{const d=hypot(tx-o.x,tz-o.z);if(d>.1){if(d>40){puff(TX+o.x,EBN+1,o.z,8);o.x=tx;o.z=tz}const m=min(d,v*dt);o.x+=(tx-o.x)/d*m;o.z+=(tz-o.z)/d*m;o.sp=0}const ev=e&&TRKL.da;o.yaw=ev?atan2(TRKL.x-o.x,TRKL.z-o.z):off?o.w0+sin(now*.4+n)*.2:PI*.75;w=n===0?{zeig:1}:n===2?{schieb:1}:n===3?{wink:sin(now*.3)>.5}:{buch:1}}
  const yb=n<2&&e&&TRKL.da?tHoch(TX+o.x,o.z)-EBN:0;if(yb)w.gy=yb;fig(o,w);
  const r=TRAN[['k','c','t'][n]];if(r){const s=sin(o.yaw),c=cos(o.yaw),f=n===1?1:n===0?.55:.3;r.position.set(TX+o.x+s*f+(n===1?c*.6:-c*.32),EBN+yb+(n===0?1.350:n===1?0:1),o.z+c*f+(n===1?-s*.6:s*.32));r.rotation.y=o.yaw}
  if(off&&now>(TRFM.t||0)&&P.mode<3&&hypot(TX+o.x-P.x,o.z-P.z)<4){TRFM.t=now+8;sag_(trStO(o),pick(TRSC_[n]),2.350)}}
 TRFM.fertig()}

// ───────── Ersatzriese ─────────
const trErsSag=t=>{if(now>(TRRE.sg||0)){TRRE.sg=now+2;sag_({x:TX+TRRE.x,y:EBN,z:TRRE.z},t,9)}};
TEV['trer']=(by,my)=>{if(now-TRRE.fl<5||!TRER.visible)return;TRRE.fl=now;sfxAt('slap',TX+TRRE.x,TRRE.z,60);if(my){inc('jkersatz');gain(10);trDram(5)}setTimeout(()=>{trErsSag(pick(['Zwanzig Franken die Stunde. Dafür falle ich nicht um. Doch.','Ich bin Beleuchter! Ich leuchte!','Von innen riecht es nach Pinguin.','Aufhelfen, bitte. Zu viert.']));trStapf(TX+TRRE.x,EBN,TRRE.z,14,0)},700)};
function trErsatz(dt){const an=trOff()&&!TRKF&&!TRGL.some(g=>g.sz>3);if(an!==!!TRRE.da){TRRE.da=an;puff(TX+TRRE.x,EBN+5,TRRE.z,30,8,6);if(!an)trErsSag('Endlich Pause!')}TRER.visible=an;if(!an)return;const a=now-TRRE.fl;
 if(a<5.500)TRRE.sp=lerp(TRRE.sp,0,min(1,dt*8));else trNach(TRRE,trRund(-ck()*4.200,98,146,-46,26),6.500,dt);TRRE.ph=(TRRE.ph||0)+TRRE.sp*dt*.34;const n=floor(TRRE.ph/PI);if(n!==TRRE.n){TRRE.n=n;if(TRRE.sp>1)trStapf(TX+TRRE.x,EBN,TRRE.z,11,0)}
 const s=sin(TRRE.ph),f=a<5.500?sst(0,.7,a)*(1-sst(4.600,5.400,a)):0,o=TRER;o.position.set(TX+TRRE.x,EBN+abs(s)*.25,TRRE.z);o.rotation.set(-f*1.450,TRRE.yaw,s*.09,'YXZ');o.l[0].rotation.x=s*.7;o.l[1].rotation.x=-s*.7;const p=f>.5?sin(now*9)*.5:0;o.a[0].rotation.set(-s*.5,0,-.5-p);o.a[1].rotation.set(s*.5,0,.5+p);
 TRGL.push({id:'e',x:TX+TRRE.x,y:EBN,z:TRRE.z,sz:12,yaw:TRRE.yaw,pi:f>.5});if(now>(TRRE.t||0)){TRRE.t=now+9+Math.random()*6;trErsSag(pick(['Grrr. Steht hier.','Ich sehe nichts! Links oder rechts?','Rennt weg! Bitte!','Hat jemand meine Leiter gesehen?','Ich bin furchterregend. Sagt meine Mutter.']))}}

// ───────── Onkel Urs ─────────
let TRKF=false;const trUSag=t=>{TRUR.sg=now;sag_({get x(){return TX+TRUR.x},get y(){return TRUR.y},get z(){return TRUR.z}},t,17.500)};
const trWach=()=>(S.jk|0)>7||(S.jk|0)===7&&jkF()||TRKF;
// Takt des Kampfes aus der Uhr, 9 s: gehen, ausholen (5 bis 6,6), stossen (6,6 bis 7,6). Gibt 0…1 während des Stosses, −1…0 beim Ausholen
const trStoss=()=>{const u=ck()%9;return u<5?0:u<6.600?-(u-5)/1.600:u<7.600?(u-6.600):0};
TEV['trbg']=(by,my)=>{TRUR.fl=now;const x=TX+BEK[0],z=BEK[1];sfxAt('dumpf',x,z,70);sfxAt('blub',x,z,60);for(let i=0;i<9;i++)puff(x+cos(i*.7)*7,TER,z+sin(i*.7)*7,4,1.500,4);puff(x,TER+14,z,16,5,1);
 if(!my)return;if((S.jk|0)===7&&!jkF()){inc('jkberg');klSpeich();const n=jkN();if(n===1)toast('Stabil. Er hat gerülpst.',1);else if(n===2)toast('Der Schnee ist verrutscht. Darunter ist es warm.',1);else{SFX.gong();setBebe(.4);TRUR.auf=now;setTimeout(()=>rede('Der Berg',['… Sind die zehn Minuten schon um?']),900)}}
 else if(!trWach()){gain(2);toast(pick(['Der Berg blubbert.','Ein Berg mit Gänsehaut.','Er ist warm. Berge sind nicht warm.']))}};
TEV['trul']=(by,my,k)=>{TRUR.fl=now;sfxAt('slap',TX+TRUR.x,TRUR.z,80);if(my&&!k){gain(4);inc('jkurs')}trUSag(k?'Hoppla. Bauch.':TRUR.k>.5?pick(['Ist das mein Badetuch? Nein, ein Haus.','Entschuldigung, ich suche etwas Gestreiftes.','Früher war das hier Wasser.']):pick(['Nur noch fünf Minuten.','Eines Tages gehe ich heim. Nach dem Bad.','Grüss die Kolonie von mir.','Ah, links. Dort juckt es.','Das Tuch ist wieder da. Die Finger bleiben schrumpelig.']));if(TRUR.k<.5){for(let i=0;i<12;i++)puff(TX+BEK[0]+cos(i)*8,TER,BEK[1]+sin(i)*8,4,3,6);sfxAt('splash',TX+BEK[0],BEK[1],60)}};
TEV['tru']=(by,my,dx,dz)=>{if(now-TRUR.hit<2.500||TRUR.k<.9)return;TRUR.hit=now;TRUR.hx=num(dx,-1,1);TRUR.hz=num(dz,-1,1);const x=TX+TRUR.x,z=TRUR.z;sfxAt('boom',x,z,200);sfxAt('trstapf',x,z,200,1.500);for(let i=0;i<20;i++)puff(x+cos(i)*8,EBN+7,z+sin(i)*8,4,8,5);if(tDa(TRUR.x,TRUR.z,150))setBebe(.8);
 if((S.jk|0)===8&&!jkF()&&hypot(P.x-x,P.z-z)<150){inc('jkbauch');gain(my?25:12);klSpeich();const n=jkN();if(n<3)toast('Bauch gegen Bauch: '+n+' von 3',1);trUSag(['','Uff! Das kitzelt. Bist du das Badetuch?','He! So hat mich zuletzt meine Tante begrüsst.','Uiuiui. Mir ist ganz … Badewanne.'][n]);if(n>=3)trFinale()}else trUSag('Uff!')};
function trFinale(){TRUR.fin=now;setTimeout(()=>{for(let b=0;b<20;b++)trFall(b,15,Math.atan2(TRBX(b)-TRUR.x,TRBZ(b)-TRUR.z));trStapf(TX+TRUR.x,EBN,TRUR.z,40,1);setBebe(1);SFX.boom();SFX.crash()},1500);
 setTimeout(()=>{SFX.trklapp();if(P.mode===83)trSchnitt('');rede('Okawari',['Schnitt! Das war die Szene. Elf Jahre. Das war sie.','… Hatte jemand die Kamera an?'],()=>{if((S.jk|0)===8)jkGo(9)})},4200)}
function trUrs(dt){const o=TRUO,w=trWach(),kf=TRKF;TRUR.k=clamp(TRUR.k+(kf?dt/11:-dt/11),0,1);
 const da=typeof TDBERG!=='undefined'?TDBERG.g:TRBG;if(da)da.visible=!w&&TRUR.k<=0;if(typeof TDBERG!=='undefined'){TDBERG.wach=da.visible?0:1;for(const q of TDBERG.fest||[])q.off=!da.visible}o.visible=w||TRUR.k>0;const im=TRUR.k<=0;TRUE_.off=!im;
 if(da&&da.visible){const a=now-TRUR.fl;if(da===TRBG)da.scale.set(1+(a<.8?sin(a*22)*.02*(.8-a):0)+sin(now*.8)*.004,1,1)}
 if(!o.visible)return;const a=now-TRUR.hit,f=now-TRUR.fin<9&&TRUR.fin>-50?sst(.4,1.500,now-TRUR.fin):0;let pit=0,sp=0,yo=0,wi=.13,wk=0;
 if(im){TRUR.x=BEK[0];TRUR.z=BEK[1];TRUR.y=TER-3.400;TRUR.yaw+=adiff(tDa(BEK[0],BEK[1],70)?atan2(P.x-TX-BEK[0],P.z-BEK[1]):.6,TRUR.yaw)*min(1,dt*.8);yo=sin(now*1.100)*.12;const q=now-TRUR.fl;if(q<1)yo+=sin(q*20)*.3*(1-q);wk=(S.jk|0)>8&&sin(now*.5)>-.2?1:0}
 else if(TRUR.k<1){const e=TRUR.k,ox=TRUR.x,oz=TRUR.z;TRUR.x=lerp(BEK[0],98,e);TRUR.z=lerp(BEK[1],-46,e);TRUR.y=lerp(TER-3.400,tHoch(TX+TRUR.x,TRUR.z),sst(0,.08,e));TRUR.yaw+=adiff(atan2(214,60)+(kf?0:PI),TRUR.yaw)*min(1,dt*3);sp=16}
 else{const st=trStoss(),fr=now-TRUR.eis<5;if(!f&&a>2.500&&!fr&&st===0)trNach(TRUR,trRund(ck()*4,98,146,-46,26),9,dt);else{TRUR.sp*=exp(-dt*6);if(a<.6&&!f){TRUR.x+=(TRUR.hx||0)*9*dt;TRUR.z+=(TRUR.hz||0)*9*dt}}
  TRUR.y=EBN;sp=TRUR.sp;if(fr){yo=sin(now*40)*.08}else if(st<0){wi=.3+2*-st;pit=.24*st;if(TRUR.an!==1){TRUR.an=1;const g=trNaechst();if(g)TRUR.zi=atan2(g.x-TX-TRUR.x,g.z-TRUR.z);trUSag(pick(['Achtung, Bauch!','Platz da, ich bücke mich!','Ist es dort? Moment.']))}if(TRUR.zi!=null)TRUR.yaw+=adiff(TRUR.zi,TRUR.yaw)*min(1,dt*3)}
  else if(st>0){yo=sin(st*PI)*2.500;pit=.24*sin(st*PI);wi=1.800;if(TRUR.an!==2&&a>3&&!f){TRUR.an=2;trStapf(TX+TRUR.x,EBN,TRUR.z,24,0);if(P.mode===83&&!P.trB){const dx=P.x-TX-TRUR.x,dz=P.z-TRUR.z,d=hypot(dx,dz)||1;if(d<19){P.trV=[dx/d*38,dz/d*38];setBebe(.6);toast('Hoppla! Sein Bauch war zuerst da.')}}for(const h of TRHS)if(hypot(h.x-TRUR.x,h.z-TRUR.z)<11.500)trFall(h.b,1<<h.q,atan2(h.x-TRUR.x,h.z-TRUR.z))}}else TRUR.an=0;
  if(a<2.500&&!f){pit=0;o.rotation.z=sin(a*9)*.16*(1-a/2.500)}else o.rotation.z=0;TRGL.push({id:'u',x:TX+TRUR.x,y:EBN,z:TRUR.z,sz:16,yaw:TRUR.yaw,pi:f>.5})}
 o.position.set(TX+TRUR.x,TRUR.y+yo,TRUR.z);o.rotation.order='YXZ';o.rotation.y=TRUR.yaw;o.rotation.x=-f*1.480;posePenguin(o,83,sp,pit,0,dt,now);if(!im){const n=floor(o.u.ph/PI);if(n!==TRUR.n){TRUR.n=n;if(sp>1)trStapf(TX+TRUR.x,TRUR.y,TRUR.z,16,0)}}
 if(wi>.2){o.u.L.rotation.z=wi;o.u.R.rotation.z=-wi}if(wk){o.u.R.rotation.set(0,0,-2.400-sin(now*5)*.35)}o.tuch.visible=(S.jk|0)>8;const l=now-TRUR.fl<.3||f>.6||sin(now*.7)>.992?1:(S.jk|0)===7?.55:.001;o.lid.visible=l>.01;o.lid.scale.set(1,l>.9?1:.96,1);o.lid.position.y=l>.9?0:.075;}
const trNaechst=()=>{let b=null,d=1e9;for(const g of TRGL)if(g.id!=='u'){const e=hypot(g.x-TX-TRUR.x,g.z-TRUR.z);if(e<d){d=e;b=g}}return b||(tDa(TRUR.x,TRUR.z,60)?P:null)};

// ───────── Ereignis 5: Klappe! Gedreht wird, wo die meisten stehen ─────────
const TRKL={da:0,x:0,z:0,n:null,r:0,p:0,f:0};
const trRolle=(id,n)=>{let h=n*7+3;for(const c of String(id))h=(h*31+c.charCodeAt(0))%9973;return h%8};
function trKlappe(dt){const e=tEreig(5);for(const s of TRSI)s.visible=false;if(!e||tdX()>500){TRKL.da=0;return}const l=[P,...[...remotes.values()].filter(r=>!r.weg&&fernW(r.x))];
 if(e.t<2||!TRKL.da){let b=P,m=-1;for(const p of l){let n=0;for(const q of l)if(hypot(p.x-q.x,p.z-q.z)<22)n++;if(n>m||n===m&&p.x+p.z<b.x+b.z){m=n;b=p}}TRKL.x=b.x-TX;TRKL.z=b.z;TRKL.da=1}
 if(TRKL.n!==e.n+'|'+floor(ck()-e.t)&&P.mode<5){TRKL.n=e.n+'|'+floor(ck()-e.t);TRKL.r=trRolle(NET.me||'ich',floor(ck()/120));TRKL.p=0;TRKL.f=0;TRKL.kl=P.slaps;SFX.trklapp();const r=TRRO[TRKL.r];setTimeout(()=>toast('Deine Rolle: '+r[0]+'. '+TRRT[r[1]]),1500)}
 let i=0;for(const p of l){if(i>7)break;const r=p===P?TRKL.r:trRolle(p.id,floor(ck()/120)),s=TRSI.find((s,j)=>j===r&&!s.visible)||TRSI.find(s=>!s.visible);if(!s||p.mode===83||p.mode===85)continue;i++;s.visible=true;s.position.set(p.x+cos(p.yaw||0)*-.5,p.y+1.900,p.z+sin(p.yaw||0)*.5);s.rotation.y=atan2(cam.position.x-p.x,cam.position.z-p.z);s.rotation.z=sin(now*3+i)*.06}
 if(!TRKL.f&&e.t>2){const r=TRRO[TRKL.r][1];if(r==='s')TRKL.p=P.sp<.3&&P.mode===0?TRKL.p+dt/8:0;else if(r==='r')TRKL.p+=P.sp>2.500?dt/8:0;else TRKL.p=(P.slaps-TRKL.kl)/5;if(TRKL.p>=1){TRKL.f=1;geld(6);gain(20);inc('jkrolle');SFX.fanf();confetti(P.x,P.y+2,P.z,30);toast(['Der beste Held seit Szene 1.','Ein sehr guter Baum. Gage: 6 Stäbli.','Fast so gut wie der erste Baum.','Man hat Sie gespürt. Gage: 6 Stäbli.','Man wollte sich setzen. Gage: 6 Stäbli.','Passant 7 lebt! Gage: 6 Stäbli.','So böse. Gage: 6 Stäbli.','Lebendiger war keine Leiche.'][TRKL.r],1)}}}

// ───────── Gespräche ─────────
/** Kapitel 5 bis 8. Gibt true zurück, wenn das Gespräch damit erledigt ist. Ruft Okawari auf und die Regieassistentin am Tor */
function trOkawari(w='Okawari'){const n=S.jk|0;if(n>8&&n<13){const F=n===9||jkF();if(F&&n<12){SFX.blaett();rede(w,[...(w==='Okawari'?[]:['Okawari lässt ausrichten:']),...JKA[n+1].a],()=>{if((S.jk|0)===n)jkGo(n+1)});return true}rede(w,[n===10?'Das kalte Becken liegt oben im Badedorf, neben dem Berg. Hineinspringen. Nicht nachdenken.':n===11?'Winzig sein, daneben stehen, klapsen. Noch '+(8-jkN())+' Leute. Mich dürfen Sie auch.':F?'Das war sehr gut. Ich habe nichts gesehen. Reden Sie im Automaten mit Herrn Kozeni.':'Der letzte Automat in der Gasse. Winzig durch den Münzschlitz. Oben leuchten die Knöpfe.']);return true}
 if(n<5||n>8)return false;const v=w==='Okawari'?[]:['Okawari lässt ausrichten:'];
 if(n<7&&jkF()){SFX.blaett();rede(w,[...v,...JKA[n+1].a],()=>{if((S.jk|0)===n)jkGo(n+1)});return true}
 rede(w,n===5?[pick(['Sie sind noch so klein. Zuerst das Kostüm, dann das Wasser, dann der Trockner.','Traurig schauen. Dann hindurchgehen. Noch '+(12-jkN())+' Häuser.'])]:n===6?[pick(['Mehr Gefühl! Rennen Sie, als hätten Sie den Herd angelassen.','Fallen Sie. Aber schön. Noch '+(60-jkN())+' Punkte.'])]:n===7?[jkF()?'Der Berg redet? Dann reden Sie doch zurück. Ich kann nicht mit Bergen.':'Der Berg steht im Grossen Becken, oben im Badedorf. Dreimal klopfen.']:['Er sucht sein Badetuch in meiner Stadt! Bauch gegen Bauch, bitte. Und niemand sagt es ihm.']);return true}
// ───────── Taste E ─────────
TCTX.immer=Object.assign(TCTX.immer||{},{83:1,84:1,85:1});
const trAnz=()=>{if(P.trk){P.trk=0;SFX.gate();toast('Kostüm zurückgehängt.');return}P.trk=1;SFX.gate();inc('jkkost');puff(P.x,P.y+.8,P.z,14,2,2);toast('Sitzt locker. Das Tor im Bauzaun ist offen.')};
TCTX.unshift((x,z)=>{const d=(a,b)=>hypot(x-a,z-b);
 if(P.mode===83){if((P.trS|0)<3&&!P.trDr&&!P.tr3&&d(101,48)<6.500)return{t:'trtro',l:'In den Trockner',f:()=>{P.trDr=now;SFX.trtrom()}};return P.trDr?null:{t:'traus',l:'Kostüm ausziehen',h:1,f:()=>trSchnitt('Freiwillig geschrumpft.')}}
 if(P.mode===84)return{t:'trpaus',l:'Aussteigen',f:()=>{P.mode=0;P.tp_=null;P.x+=cos(P.yaw)*1.600;P.z-=sin(P.yaw)*1.600;SFX.gate()}};if(P.mode===85)return{t:'trkab',l:'Abspringen',f:()=>{I.jp=1}};
 if(d(BEK[0],BEK[1])<13&&(S.jk|0)===7&&jkF())return{t:'trberg',l:'Mit dem Berg reden',f:()=>rede('Onkel Urs',JKA[8].a,()=>{if((S.jk|0)===7){jkGo(8);TRUR.fin=-99}})};
 if(d(BEK[0],BEK[1])<11&&(S.jk|0)>8)return{t:'truu',l:'Mit Onkel Urs reden',f:()=>rede('Onkel Urs',[pick(['Der Film soll gut sein. Ich habe ihn nicht gesehen. Ich war im Weg.','Sag daheim, ich komme zum Znacht. Sag nicht, an welchem Tag.','Zehn Minuten. Höchstens zwanzig Jahre.','Das Tuch lag die ganze Zeit unter mir. Sag es niemandem.'])])};
 if(!trOff())return null;
 if(d(46,22.500)<3.600||d(90.500,49.500)<2.600)return{t:P.trk?'trkaus':'trkan',l:P.trk?'Kostüm ausziehen':'Riesenkostüm anziehen',f:trAnz};
 if(!trIn(x,z,8))return null;
 if(d(96,48)<4.200)return{t:'trquel',l:'Ins Quellwasser steigen',f:()=>{if(!P.trk){toast('Zuerst das Kostüm. Der Ständer steht nebenan.');SFX.no();return}P.mode=83;P.vx=P.vz=0;P.trB=P.trJ=P.trDr=null;P.tr3=0;P.trE2=now+40;P.trZ5=0;SFX.splash();trWachs(1);P.z=min(P.z,46.500);toast('4 Meter. Jetzt in den Trockner nebenan.')}};
 if(d(TRTE[0].x,TRTE[0].z)<2.600)return{t:'trkla',l:'Mit der Regieassistentin reden',f:()=>{if(!trOkawari('Klara Klemm, Regieassistenz'))rede('Klara Klemm, Regieassistenz',[pick(['Der Film ist fertig. Wir drehen weiter. Aus Gewohnheit.','Kostüm, Wasser, Trockner. Danach gehört die Stadt Ihnen.'])])}};
 if(d(78,44)<2.400)return{t:'treis',l:'Drei Eiswürfel nehmen',f:()=>{P.trI=3;P.trIt=now+60;SFX.dose_();toast('Drei Eiswürfel. Klapsen wirft. Grosses wird kleiner.')}};
 for(const a of[28,14])if(d(77,a)<3)return{t:'trpan',l:'In den Kartonpanzer',f:()=>{P.mode=84;P.trk=0;P.tp_={w:PI/2,v:0};P.x=TX+79;P.yaw=PI/2;SFX.gate();inc('jkpanz');toast('Klapsen: Tennisball. Springen: aussteigen.')}};
 let g=null,gd=42;for(const q of TRGL){const e=hypot(q.x-P.x,q.z-P.z);if(q.id!=='ich'&&q.sz>6&&e<gd){gd=e;g=q}}
 if(g&&P.mode<2){if(gd<g.sz*.36+3.500)return{t:'trauf',l:'Auf den Kopf klettern',f:()=>{const id=g.id;tBogen(()=>{const h=trKopf(id);return h?[h[0]-TX,h[1],h[2]]:[P.x-TX,EBN,P.z]},1.100,5,()=>{if(trKopf(id)){P.mode=85;P.trA=id;inc('jkkopf');trDram(5);toast('Schöne Aussicht. Klapsen klopft an.')}})}};
  if(now>(P.trTh||0))return{t:'trthe',l:'Theatralisch fallen',f:()=>{P.trTh=now+4;P.y+=.12;P.vy=4;P.vx=sin(P.yaw)*5;P.vz=cos(P.yaw)*5;P.mode=2;P.flatT=1.300;SFX.squawk();trDram(5);const o=TRST.reduce((a,b)=>hypot(b.x-x,b.z-z)<hypot(a.x-x,a.z-z)?b:a);if(hypot(o.x-x,o.z-z)<14)sag_(trStO(o),pick(['Bravo!','So fällt nur, wer es gelernt hat.','Ich weine. Echt.']))}}}
 return null});
// ───────── Klaps ─────────
TKLAPS.unshift((x,z)=>{
 if(P.trI>0&&trIn(x,z,25)){P.trI--;trWurf(0);if(!P.trI)toast('Das war der letzte Eiswürfel.');return true}
 if(hypot(x-BEK[0],z-BEK[1])<9.500&&TRUR.k<=0&&(trWach()||(S.jk|0)===7)){if(cos(atan2(BEK[0]-x,BEK[1]-z)-P.yaw)<0)return false;SFX.slap();act('we',trWach()&&!((S.jk|0)===7)?'trul':'trbg',0);return true}
 if(!trIn(x,z,14))return false;const fx=sin(P.yaw),fz=cos(P.yaw),vor=(a,b,r)=>{const dx=a-x,dz=b-z,d=hypot(dx,dz);return d<r&&(d<.9||(dx*fx+dz*fz)/d>.2)?d:99};
 let b=null,bd=99;for(const o of[...TRTE,...(trOff()?TRST:[])]){if(now-o.fl<4)continue;const d=vor(o.x,o.z,2.400);if(d<bd){bd=d;b=o}}if(b){act('we','trsl',b.i,r2(fx),r2(fz));return true}
 for(const g of TRGL)if(g.id!=='ich'&&vor(g.x-TX,g.z,g.sz*.36+3)<99){if(g.id==='e')act('we','trer');else if(g.id==='u')act('we','trul',0);else act('we','trs',g.id,r2(fx*.4),r2(fz*.4));trDram(2);return true}
 for(let i=0;i<80;i++){const o=TRHS[i];if(trSteht(o)&&abs(o.x-x-fx)<o.w/2+.6&&abs(o.z-z-fz)<o.d/2+.6){SFX.slap();act('we','trk',i);return true}}
 return false});
TTREF.push((n,x,y,z,R)=>{if(!trOff()||!trIn(x-TX,z,10))return;for(const o of[...TRST,...TRTE])if(now-o.fl>4)n(trStO(o),(a,b)=>act('we','trsl',o.i,r2(a),r2(b)))});
TZIEL.push(dot=>{const n=S.jk|0;if(n===5||n===6)dot(TX+(jkF()?TRTE[0].hx:P.trk||n===6?TRTOR[0]:46),jkF()?TRTE[0].hz:P.trk||n===6?TRTOR[1]:22,'#ffc22e',6+sin(now*5),'#fff');else if(n===7)dot(TX+BEK[0],BEK[1],'#ffc22e',6+sin(now*5),'#fff');else if(n===8)dot(TX+TRUR.x,TRUR.z,'#d8322f',7+sin(now*5),'#ffc22e');for(const g of TRGL)if(g.id!=='ich'&&g.id!=='u')dot(g.x,g.z,'#3f9a5a',6)});
// ───────── Netz: [Kampf, Stufe, Brüllen, Sitz, Kostüm, gefallene Blöcke …] ─────────
const TRNI=TNETZ.length,trCode=(b,i)=>i*16+b.m+320*(round(b.t)%1000)+320000*(((round(b.w/TAU*16)%16)+16)%16);
TNETZ.push(()=>[(S.jk|0)===8&&trKampf()?1:0,P.mode===83?P.trS|0:0,P.trR>now?1:0,P.mode===85?P.trA:0,P.trk||P.mode===83?1:0,...TRBL.map((b,i)=>b.m?trCode(b,i):0).filter(Boolean)]);
let trNz=0;function trNetz(){if(now<trNz)return;trNz=now+.25;for(const r of remotes.values()){const a=tNetz(r,TRNI);r.trn=Array.isArray(a)?[num(a[0],0,1),num(a[1],0,3)|0,num(a[2],0,1),typeof a[3]==='string'?a[3].slice(0,40):0,num(a[4],0,1)]:null;if(!r.trn)continue;
  // Wer später kommt: gefallene Blöcke übernehmen
  for(const c of a.slice(5,25)){const v=num(c,0,6e6)|0,i=(v%320)>>4,m=v&15,t=floor(v/320)%1000,w=floor(v/320000)/16*TAU,al=((round(ck())%1000)-t+1000)%1000;if(i<20&&al<37&&al>2&&m&~TRBL[i].m&&ck()-(TRBL[i].auf||-99)>5)trFall(i,m,w,ck()-al)}}}

// ───────── Takt ─────────
TTAKT.push(dt=>{const off=trOff();trNetz();TRKF=trKampf();TRLI.value=lerp(TRLI.value,off?1:0,min(1,dt));TRLK.visible=off;TRLK.material.opacity=.07+.012*sin(now*13)*sin(now*3.100);
 for(const o of TRTU)o.rotation.y=lerp(o.rotation.y,off?o.s*1.900:0,min(1,dt*2));TRTR.off=off;TRTU.t[0].visible=off;TRTU.t[1].visible=!off;
 // Riesen sammeln: ich und die Mitspieler. Der Ersatzriese und Urs hängen sich selbst an
 TRGL=[];if(P.mode===83)TRGL.push({id:'ich',x:P.x,y:P.y,z:P.z,sz:TRS[P.trS|0],yaw:P.yaw});for(const r of remotes.values()){if(r.weg||!r.trn)continue;trKos(r.o,r.trn[4]);if(r.mode===83&&r.trn[1]){const sz=TRS[r.trn[1]];TRGL.push({id:r.id,x:r.x,y:r.y,z:r.z,sz,yaw:r.yaw,pi:r.pitch>1});const n=floor(r.o.u.ph/PI);if(n!==r.trs){r.trs=n;if(r.sp>1)trStapf(r.x,r.y,r.z,sz,0)}r.lb.position.y=r.y+sz+1.500}}
 trUrs(dt);trErsatz(dt);
 for(const r of remotes.values())if(r.trn&&r.mode===85&&r.trn[3]){const h=trKopf(r.trn[3]===NET.me?'ich':r.trn[3]);if(h){r.x=h[0];r.y=h[1];r.z=h[2];r.o.position.set(...h.slice(0,3));r.lb.position.set(h[0],h[1]+2,h[2])}}
 trKos(avatar,P.trk||P.mode===83);if(P.mode===83&&!P.trDr&&!P.trB&&!P.trJ&&avatar){const n=floor(avatar.u.ph/PI);if(n!==P.trn){P.trn=n;if(P.sp>1.500)trStapf(P.x,P.y,P.z,TRS[P.trS|0],1)}}
 for(const o of TRHS)if(o.s)o.s.th=P.mode===83&&P.trS>1||P.mode===85;
 // Häuser: fallen, liegen, nach 40 s wieder aufstehen
 let da=0;for(let b=0;b<20;b++){const B=TRBL[b];if(B.m&&ck()-B.t>40){B.m=0;B.auf=ck();for(let q=0;q<4;q++)TRHS[b*4+q].an=0;sfxAt('trkarton',TX+TRBX(b),TRBZ(b),60)}}
 TRHS.forEach((o,i)=>{const z=o.an,vor=o.f;if(z>o.f){o.t=(o.t||0)+dt;if(o.t>o.lag)o.f=min(1,o.f+dt*1.500*(.35+o.f*2))}else if(z<o.f)o.f=max(0,o.f-dt*.8);else o.t=0;if(o.f<.05&&!z&&o.s.off&&!(abs(P.x-TX-o.x)<o.w/2+.6&&abs(P.z-o.z)<o.d/2+.6&&P.y<EBN+3))o.s.off=false;if(o.f!==vor||now-o.wo<.8){da=1;TRHM.setMatrixAt(i,trMat4(o));if(o.f===1&&vor<1)puff(TX+o.x+sin(o.w_)*4,EBN+.4,o.z+cos(o.w_)*4,7,4,2)}});if(da)TRHM.instanceMatrix.needsUpdate=true;
 trWurfTakt(dt);
 // Panzer: zwei geparkte, dazu alle fahrenden
 let n=0;const pz=(x,y,z,w,s)=>{if(n<14)TRKP.setMatrixAt(n++,M4(x,y+(s?abs(sin(now*9))*.07:0),z,0,w,s?sin(now*9)*.03:0))};for(const a of[28,14])pz(TX+77,EBN,a,PI/2,0);if(P.mode===84)pz(P.x,P.y,P.z,P.yaw,P.sp>1);for(const r of remotes.values())if(r.mode===84&&!r.weg&&fernW(r.x))pz(r.x,r.y,r.z,r.yaw,r.sp>1);TRKP.count=n;TRKP.instanceMatrix.needsUpdate=true;
 trKlappe(dt);const nah=tDa(TRX,TRZ,150)||tEreig(5);if(nah)trLeute(dt);else{TRFM.neu();TRFM.fertig()}for(const k in TRAN)TRAN[k].visible=!!nah;
 if(!play)return;const x=P.x-TX,z=P.z;if(P.trI>0&&now>P.trIt){P.trI=0;toast('Die Eiswürfel sind geschmolzen.')}
 // Vor Kapitel 5 ist zu: Lärm und Staub, und wer hineingerät, fliegt hinaus
 if(!off){if(nah&&now>(TRKL.la||0)){TRKL.la=now+3+Math.random()*5;const a=TRBX(floor(Math.random()*20)),b=TRBZ(floor(Math.random()*20));sfxAt(pick(['dumpf','trkarton','trstapf','trklapp']),TX+a,b,120);for(let i=0;i<5;i++)puff(TX+a+i,EBN+3,b,10,6,7)}if(trIn(x,z,-.4)&&P.y<EBN+13&&trKl()&&P.mode!==77){inc('jkschn');trSchnitt('Wer ist das? Bitte ausserhalb der Stadt umherirren.',1)}return}
 // Dramatik: vor einem Riesen davonrennen
 if(P.mode!==83&&P.mode!==77){let g=null,gd=36;for(const q of TRGL){const e=hypot(q.x-P.x,q.z-P.z);if(q.sz>6&&e<gd){gd=e;g=q}}if(g){const weg=P.sp>2&&(P.vx*(P.x-g.x)+P.vz*(P.z-g.z))/(P.sp*gd+.1)>.2;trAcc+=dt*(P.mode===85?.5:P.mode===84?.5:weg?1.300:0);if(trAcc>=1){trAcc--;trDram(1)}}}});
TWEG_.push(()=>{if(P.mode>82&&P.mode<86)P.mode=0;P.trk=0;P.trS=0;P.trI=0;P.trA=null;for(const o of[avatar,...[...remotes.values()].map(r=>r.o)])if(o?.u?.trk){o.u.trk.removeFromParent();o.u.trk=null}TRGL=[];TRW_.length=0;TRUR.k=0;TRRE.da=0});
if(window.__test)Object.assign(window.__test,{TRUR,TRRE,TRBL,trOkawari});
// ═════════ Winzig auf Tokoro: kaltes Becken, Schuhe, Hüte, Rechen, Taschen. Grösse und Kitzelklaps selbst: quelle/winzig.js ═════════
// Modi: 93 auf einem Schuh oder im Hut, 94 auf dem Kiesrechen. P.kh={o: Person, hut, v: Schwung}
const TKB=[-73,-107];let tkW=null,tkWas=0;
TLS.kalt=[['Ich gehe hinein. Gleich. Morgen.','Ein Zeh ist drin. Er ist jetzt kleiner.','Kalt ist nur eine Meinung. Eine sehr starke.'],['Nicht ins Becken! Nicht ins Becken!','Ich trage Grösse 43! Noch!']];
TLROH.push({v:9,k:'kalt',x:-78.800,z:-104.200,y:TER,yaw:2.100,w:{tuck:1}});
TATL.push(()=>tSchild('tkalt',['KALT.','WIRKLICH.'],300,150,'#e4f2fa','#2f5fa8',.74,'#2f5fa8'));
TBAU.push(function*(g){const[X,Z]=TKB;
 bau(()=>{kFrame(TX+X,TER,Z,0);for(let i=0;i<28;i++){const a=i/28*TAU;kBox(sin(a)*4.300,-.500,cos(a)*4.300,1.020,.880+(i%4===0?.05:0),.62,i%2?'#2f6fb8':'#5fa4d8',1,a);kP('box',M4(sin(a)*4.300,.37+(i%4===0?.05:0),cos(a)*4.300,0,a,0,1.040,.05,.68),'#eef6fb')}
  for(let i=0;i<9;i++){const a=i*2.400;kP('oct',M4(sin(a)*4.400,.5,cos(a)*4.400,.2,a,.3,.12,.2+.1*(i%3),.12),'#dff2fc')}
  if(!kS)kCyl(0,-.5,0,4.200,.700,'#5fa4d8',20);kP('cyl 24 1',M4(0,-.3,0,0,0,0,4.100,.480,4.100),'#bfe0f4');
  // Leine mit eingegangener Wäsche, Schild und eine winzige Bank
  for(const s of[-1,1])kCyl(-2.200+s*2.400,0,-5.500,.06,2.300,THZ.h,7);kBox(-2.200,2.200,-5.500,4.800,.03,.03,'#fff',0);
  for(let i=0;i<7;i++){const x=-4.100+i*.62;kBox(x,1.950,-5.500,.2,.25,.04,['#e8364f','#ffc22e','#1fae9a','#ff6f9c','#2f5fa8'][i%5],0);for(const s of[-1,1])kBox(x+s*.13,2.080,-5.500,.09,.09,.04,['#e8364f','#ffc22e','#1fae9a','#ff6f9c','#2f5fa8'][i%5],0)}
  for(const s of[-1,1])kBox(4.700+s*.9,0,4.200,.1,1.500,.1,THZ.h,0)},tM,g);yield .5;
 tBild('tkalt',X+4.700,TER+1.350,Z+4.280,0,2.200,1.100);tBild('tkalt',X+4.700,TER+1.350,Z+4.200,PI,2.200,1.100);
 const m=patch(new T.MeshStandardMaterial({color:'#7fb8e8',roughness:.08,transparent:true,opacity:.86,depthWrite:false}),'tkbad',{color:`vec2 q_=vWP.xz;vec2 z_=abs(fract(q_*1.7)-.5);diffuseColor.rgb=mix(vec3(.30,.58,.86),vec3(.55,.80,.96),smoothstep(.40,.47,max(z_.x,z_.y)))+.14*caus(q_*.16,t*.25);float e_=smoothstep(.62,.78,fbm(q_*.8+3.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.98,1.),e_*.8);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*.18;`});
 tkW=new T.Mesh(new T.CircleGeometry(4.050,36).rotateX(-PI/2),m);tkW.position.set(TX+X,TER+.300,Z);tkW.renderOrder=2;g.add(tkW)});
TWEG_.push(()=>{tkW=null;P.kh=P.kr=null});
const tkIn=()=>hypot(tdX()-TKB[0],P.z-TKB[1])<3.750&&P.y<TER+.55&&P.y>TER-1;

// ───────── Wer steht mir auf den Füssen? ─────────
const tkFuss=(R,f)=>{let b=null,m=R;for(const o of TLEUT){if(!tlFrei(o)||o.tief||o===TLSUNA||f&&!f(o)||abs(o.y-P.y)>.8)continue;const d=hypot(o.x-P.x,o.z-P.z);if(d<m){m=d;b=o}}return b};
TTAKT.push(dt=>{if(tkW)tkW.visible=tDa(...TKB,150);if(!play)return;
 if(P.mode<5&&tkIn()&&!klein()&&!P.trk){if(P.tkZ===undefined){P.tkZ=now;SFX.splash();SFX.brr();puff(P.x,TER+.4,P.z,26,3,4)}P.vx*=.8;P.vz*=.8;if(now-P.tkZ>.5){P.tkZ=undefined;const e=!(S.s.jkklein>0);schrumpfe(120);SFX.brr();toast('Eingegangen!',1);if((S.jk|0)===10&&!P.tkF){P.tkF=1;setTimeout(()=>{if(jkF()&&(S.jk|0)===10){SFX.fanfare();toast(jkK().f)}},3600)}else if(e)setTimeout(()=>toast('Schuhe, Hüte und Münzschlitze sind jetzt anders interessant.'),3600)}}else if(!tkIn())P.tkZ=undefined;
 if(!klein()||P.mode>1)return;
 // Platt: jemand läuft über einen
 if(!(P.pla>now-2.500)&&P.y<gl(P.x,P.z,P.y+.1)+.1){const o=tkFuss(.42,o=>o.sp>.3&&o.k!=='kind');if(o){P.pla=now+3;P.y+=.1;toAir(0);P.vy=5.500;P.vx=sin(o.yaw)*3;P.vz=cos(o.yaw)*3;SFX.platt();inc('jkplatt');gain(8);toast('Platt wie eine Briefmarke.',1);sag_(o,pick(['Hat da etwas gequiekt?','Mein Schuh klebt.','Kaugummi. Mit Schal.']));return}}
 // Onkel Urs sucht seinen Schwamm
 if(hypot(tdX()-BEK[0],P.z-BEK[1])<13.500&&P.y<TER+1&&!(P.tkU>now)&&TRUR.k<=0){P.tkU=now+25;SFX.up();toast('Etwas Grosses greift nach dir.');tBogen(()=>[BEK[0]+5,TER+11,BEK[1]+3],1.200,2,()=>{SFX.schwapp();for(let i=0;i<5;i++)setTimeout(()=>{SFX.blub();puff(TX+BEK[0]+5,TER+11,BEK[1]+3,14,2,2)},i*260);inc('jkschwamm');gain(20);toast('Der Berg hat dich für einen Badeschwamm gehalten.',1);tBogen(()=>[-94,TER+.1,-84],1.600,7,()=>{SFX.plopp();P.safe=now+1;toast('Ausgewrungen und weggelegt.')})})}});

// ───────── Schuh und Hut (93) ─────────
const TKNZ=TNETZ.length;TNETZ.push(()=>P.mode===93&&P.kh?[P.kh.o.i,P.kh.hut?1:0]:0);
const tkReit=(o,x,z,y,w,v)=>{o.reit=now+.35;o.rx=x;o.rz=z;o.ry=y;o.rw=w;o.rv=v},tkOben=o=>o.y+(o.w.sit?1.500-.22+(o.w.uh||0):1.900)*o.sc-.04;
function tkAuf(o){P.mode=93;P.kh={o,hut:0,x:o.x,z:o.z,w:o.yaw||0,v:0,t:0};P.vx=P.vy=P.vz=0;SFX.up();inc('jkschuh');if((S.s.jkschuh|0)<4)toast('Auf dem Schuh. Aktion: in den Hut klettern. Springen: hinunter.')}
function tkAb(v=4){const k=P.kh;P.kh=null;P.mode=0;toAir(0);P.vy=v;P.vx=sin(P.yaw)*2;P.vz=cos(P.yaw)*2;if(k)k.o.reit=0}
TMODI[93]=(dt,wx,wz,mv,wy)=>{const k=P.kh,o=k&&k.o;if(!o||!klein()&&P.gr>.4||now-o.fl<2||o.weg>now){tkAb(5);return}k.t+=dt;
 if(k.hut){const sitzt=o.sitzt||o.w.sit||o.k==='laden'||o.k==='schicht';k.s=max(0,(k.s||0)-dt);const v=sitzt?0:k.s?7:2.900*mv;if(!sitzt){if(mv>.1)k.w+=adiff(wy,k.w)*min(1,dt*4);k.v=lerp(k.v,v,min(1,dt*4));const X=k.x+sin(k.w)*k.v*dt,Z=k.z+cos(k.w)*k.v*dt,y=o.y,h=gl(X,Z,y+.3);if(aIn(X,y+.9,Z,.35)||h<1||abs(h-y)>.8||hypot(X-TX-o.sx,Z-o.sz)>45){k.v=0;if(k.s){k.s=0;SFX.dumpf();sag_(o,'Wer hat die Wand dahin gestellt?')}}else{k.x=X;k.z=Z;tkReit(o,X,Z,h,k.w,k.v)}if(!(o.reit>now))tkReit(o,k.x,k.z,o.y,k.w,0);else if(k.v<.1)tkReit(o,k.x,k.z,o.y,k.w,0)}
  P.x=o.x;P.z=o.z;P.y=tkOben(o);P.yaw=sitzt?wy:k.w;P.sp=0;if(now>(k.r||0)){k.r=now+4+Math.random()*3;sag_(o,pick(['Warum gehe ich hierhin?','Mein Hut hat heute eigene Ideen.','Ich wollte doch zum Bahnhof.','Schwerer Hut. Schöner Schal.','Jemand denkt. Ich bin es nicht.']))}}
 else{const c=cos(o.yaw),s=sin(o.yaw);P.x=o.x+c*.13+s*.1;P.z=o.z-s*.13+c*.1;P.y=o.y+.14;P.yaw=o.yaw;P.sp=0;k.x=o.x;k.z=o.z}
 P.pitch=P.roll=0;if(I.jp)tkAb()};
TKLM[93]=()=>{const k=P.kh;if(!k)return;if(k.hut){k.s=1.300;SFX.kitzel_();sag_(k.o,pick(['Huch! Vorwärts!','Mein Kopf hat es eilig!']));sfxAt('squawk',P.x,P.z,30)}else{const o=k.o;tkAb(5);kitzeln({o,x:o.x,y:o.y,z:o.z,hit:(a,b)=>tLeutWirf(o.i,a,b)})}};
TKAM[93]=()=>P.kh?.hut?3.600:1.500;tdImmer(93);
TTAKT.push(()=>{for(const r of remotes.values())if(r.mode===93&&!r.weg){const a=tNetz(r,TKNZ),o=Array.isArray(a)&&a[1]===1&&TLEUT[num(a[0],0,999)|0];if(o&&tlFrei(o)&&!o.sitzt&&o.k!=='laden'&&!(P.kh&&P.kh.o===o))tkReit(o,r.x,r.z,r.y-1.860*o.sc,r.yaw||0,hypot(r.x-(o.rx||r.x),r.z-(o.rz||r.z))>.01?2.900:0)}});

// ───────── Kiesrechen (94): Suna recht, wir reiten ─────────
// Umriss eines Pinguins im Kies, Mitte und Mass in Metern
const TKPI=[[[0,-3.200],[1.200,-2.700],[1.500,-1.500],[2.200,0],[2.300,1.700],[1.300,3],[-1.300,3],[-2.300,1.700],[-2.200,0],[-1.500,-1.500],[-1.200,-2.700],[0,-3.200]],[[-.4,-1.900],[0,-1.400],[.4,-1.900]],[[2.200,.2],[3.100,1.500]],[[-2.200,.2],[-3.100,1.500]],[[-1.400,3.400],[-.4,3.400]],[[.4,3.400],[1.400,3.400]]];
TMODI[94]=dt=>{const s=TLSUNA,k=P.kr;if(!s||!k||now-s.fl<2){P.kr=null;P.mode=0;toAir(0);P.vy=4;return}k.t+=dt;k.u=clamp((k.u||0)+I.x*dt*1.400,-1.300,1.300);const w=s.yaw||0,q=2.050+.22*sin(ck()*2);P.x=s.x+sin(w)*q+cos(w)*k.u*.35;P.z=s.z+cos(w)*q-sin(w)*k.u*.35;P.y=s.y+.35;P.yaw=w;P.sp=2;P.pitch=.1*sin(now*6);P.roll=-k.u*.2;
 const x=tdX(),z=P.z-1.200-k.u*3;if(tdKiIn(x,z)){if(k.l&&hypot(k.l[0]-x,k.l[1]-z)>.3){tdFurche(k.l,[x,z]);k.l=[x,z]}else if(!k.l)k.l=[x,z]}if(Math.random()<dt*8)puff(P.x,P.y-.2,P.z,1,1,1);
 if(k.t>18&&!k.ok){k.ok=1;inc('jkrechen');gain(30);SFX.fanf();const c=[clamp(x,-79,-58),24.500],L=[];for(const p of TKPI)for(let i=1;i<p.length;i++){const a=[c[0]+p[i-1][0],c[1]+p[i-1][1]],b=[c[0]+p[i][0],c[1]+p[i][1]];tdFurche(a,b);L.push([a,b])}tAct('tkp',r2(c[0]));tdSag('«Ein Vogel. Mit Schal. Den habe ich nicht gemacht.»')}
 if(I.jp){P.kr=null;P.mode=0;toAir(0);P.vy=4.500}};
TKLM[94]=()=>{const s=TLSUNA;sag_(s,pick(['Der Rechen kichert.','Dreissig Jahre. Das ist neu.']));SFX.kitzel_()};TKAM[94]=()=>2.600;tdImmer(94);
TEV.tkp=(by,my,x)=>{if(my||!tdKi)return;x=num(x,-79,-58,-66);for(const p of TKPI)for(let i=1;i<p.length;i++)tdFurche([x+p[i-1][0],24.500+p[i-1][1]],[x+p[i][0],24.500+p[i][1]])};

// ───────── Taste E, winzig ─────────
TCTX.unshift((x,z)=>{
 if(P.mode===93)return P.kh?.hut?{l:'Hinunterspringen',f:()=>tkAb()}:{l:'In den Hut klettern',f:()=>{P.kh.hut=1;P.kh.w=P.kh.o.yaw||0;SFX.up();SFX.whoosh();inc('jkhutf');gain(12);toast(P.kh.o.sitzt||P.kh.o.w.sit?'Gute Aussicht. Er sitzt.':'Du lenkst jetzt einen Menschen. Klapsen: schneller.',1)}};
 if(P.mode===94)return{l:'Abspringen',f:()=>{I.jp=1}};
 if(P.mode>1||!klein()||x>500)return null;
 const n=tlNah(1.600,o=>o.name&&o.k===tlWart()&&tlFrei(o));if(n)return null;
 const s=TLSUNA;if(s&&tlFrei(s)&&hypot(s.x+sin(s.yaw||0)*2-P.x,s.z+cos(s.yaw||0)*2-P.z)<1.300)return{l:'Auf den Rechen steigen',f:()=>{P.mode=94;P.kr={t:0,u:0};P.vx=P.vy=P.vz=0;SFX.up();toast('Er recht dich mit. Links und rechts lenken.')}};
 for(const o of TDQ)if(o.k===1&&o.s<1.500&&!o.frei&&tNah(o.x,o.z,o.y-.5)<1.700)return{l:'Auf den kleinen Fisch steigen',f:()=>{o.t=now+20;tdFischAuf(o);P.vy=8}};
 const o=tkFuss(1.050);if(!o)return null;
 if(o.v===5)return{l:'In die Tasche des Kondukteurs',f:()=>{const h=TSTA.map((s,i)=>[hypot(s.x-x,s.z-z),i]).sort((a,b)=>a[0]-b[0])[0][1],q=TSTA[(h+1)%3],p=tNeben(q,3,4);SFX.gate();toast('Ein Fünftel Fahrkarte. Geht auf Rechnung des Hauses.');tBogen(()=>[p[0],p[1]+.1,p[2]],3.400,26,()=>{SFX.plopp();gain(10);inc('jktasche');toast(q.n+'. Bitte aus der Tasche aussteigen.',1)})}};
 return{l:'Auf den Schuh steigen',k:o.i,f:()=>tkAuf(o)}});
TANK.push(()=>{if((S.jk|0)===9)setTimeout(()=>{if(play&&(S.jk|0)===9)toast('Okawari sucht dich. Filmstudio. Es sei dringend und sehr klein.')},9000)});
if(window.__test)Object.assign(window.__test,{tkAuf,tkFuss,TKB,TCTX_:TCTX,TORT_:TORT});
// ═════════ Im letzten Automaten: drei Hallen, fünffach gross gebaut. Man läuft darin in normaler Grösse ═════════
// Örtlich bei x 618 bis 662, z -15 bis 15, Böden auf 200, 207 und 214. Modus 95: auf einer Dose oder Münze. P.tiD: drin
const TIX=TIN[0],TIY=TIN[1],TIH=[TIY,TIY+7,TIY+14],TIDR=x=>x>500,A39=TDAU[39];
Object.assign(SFX,{
 tihup:()=>{for(const f of[220,277])tone(f,f*.98,.7,.22,'sawtooth',0,.01);hiss(500,.6,.2,1,400)},
 muenz:()=>{for(let i=0;i<6;i++)tone(2100+i%2*700,1900,.12,.2/(1+i*.4),'triangle',i*.09,.002)},
 feder:()=>{for(let i=0;i<7;i++)tone(180+i*50,320+i*60,.07,.22,'square',i*.03,.003)},
 dosrol:()=>{hiss(320,.7,.4,1,260);tone(90,110,.5,.2,'triangle')}});
let tiA=null,tiK=null,tiM=null,tiL=null,tiP=null,tiF=null,tiS=null;           // Knöpfe, Dosen, Münzen, Lampen, Fensterladen, Feder, Schieber
TATL.push(()=>{const S=tSchild;S('ti0','AUSGABE',360,90,'#d8322f','#fff');S('ti1','LAGER',360,90,'#2f5fa8','#fff');S('ti2','KNÖPFE',360,90,'#1fae9a','#fff');S('tiv',['VERBEUGEN.','AUCH WENN ES NIEMAND SIEHT.'],420,130,'#fdf6e2','#1d2433',.66,'#1d2433');S('tiu',['UNFALLFREI SEIT','0 TAGEN'],320,130,'#1fae5a','#fff',.7);S('tir','RÜCKGABE',260,80,'#ffc22e','#1d2433');S('tip','PAUSENRAUM',360,80,'#8a5bc0','#fff');
 tFeld('tid',200,300,x=>{const g=x.createLinearGradient(0,0,200,0);g.addColorStop(0,'#c9cede');g.addColorStop(.5,'#fff');g.addColorStop(1,'#b5bccb');x.fillStyle=g;x.fillRect(0,0,200,300);x.fillStyle='#d8322f';x.fillRect(0,50,200,200);x.fillStyle='#fff';x.font='54px '+TSCH;x.textAlign='center';x.fillText('KAFFEE',100,140,180);x.fillText('oder so',100,200,180)})});
// ── Belegschaft: arbeitet und schläft abwechselnd am selben Platz ──
TLTR.push(()=>['#2f8f8a','#28506a','#ffc22e',0,1,[...flHut('#2f8f8a'),[RBX(.2,.14,.02),'#fff',M4(.13,1.2,.3)],tlGurt('#ffc22e')],{schuh:'#1d2433'}],
 ()=>['#f4f6fa','#30364d','#1fae9a',2,4,[[RBX(.09,.5,.03),'#1fae9a',M4(0,1.2,.3)],[RBX(.34,.44,.04),'#8a6242',M4(.3,1.12,.36,-.4)],[RBX(.28,.36,.02),'#fff',M4(.3,1.13,.385,-.4)],...[-1,1].map(s=>[new T.TorusGeometry(.06,.01,6,14),'#1a1d2e',M4(s*.088,1.795,.235)])],{schuh:'#1d2433'}]);
Object.assign(TLS,{schicht:[['Wir haben nie Pause. Dafür sechzig Sekunden Nacht.','Draussen soll es ein Draussen geben.','Gestern kam eine Münze mit Loch. Wir reden noch davon.','Knopf leuchtet, Dose schieben, verbeugen.','Mein Vater war schon Getränk. Also in der Abteilung.'],['Arbeitsunfall! Endlich!','Das zählt als Pause!','Schreiben Sie das auf! Null Tage!']],
 Kozeni:[['Der Kunde hat immer recht. Auch wenn er Suppe wollte und Socken bekommt.','Ich leite diese Schicht seit 1987. Sie ist noch nicht fertig.','Manchmal hört man oben jemanden «Nochmals, bitte» sagen. Das ist die Lüftung.'],['Bitte im Sitzen klapsen. Vorschrift.','Das kommt in den Rapport!']],
 Nejiko:[['Ich klebe Etiketten. «Fast neu» ist mein bestes.','Suppe, Socke, Fisch. Von hinten sieht alles gleich aus.','Heute habe ich mich selbst etikettiert. Ich bin jetzt Kaffee.'],['Jetzt klebt eine Etikette auf Ihnen. Da steht «Luft».','Vorsicht, frisch geklebt!']]});
// Plätze: x, Stock, z, Blick. Zwei Leute pro Platz, der neunte schläft immer
const TIPL=[[-12,2,10.500,0,{schieb:1}],[6,2,10.500,0,{schieb:1}],[-4,1,-2,PI/2,{tuck:1}],[9,0,-7.500,0,{schieb:1}]];
const tiSchicht=()=>{const c=ck();return[floor(c/60),c%60]};
for(let i=0;i<9;i++){const p=TIPL[i>>1],e=i%2,x=p?p[0]+e*1.700:15.500,f=p?p[1]:1,z=p?p[2]-e*1.200:7,o={v:14,k:'schicht',x:TIX+x,z,y:TIH[f],yaw:p?p[3]:PI,w:{},tief:0};
 o.tu=i>7?o=>{o.w={lie:1}}:(o,t)=>{const[n,s]=tiSchicht(),an=(n+i)%2===0,b=tiO.find(q=>now-q.dank<1.600);o.w=an&&!(s<1.500+i*.2)?b?{bow:sin(clamp((now-b.dank)/1.600,0,1)*PI)*1.050}:p[4]:{lie:1}};TLROH.push(o)}
TLROH.push({v:15,k:'Kozeni',name:'Kozeni',x:TIX-10,z:-7,y:TIH[0],yaw:.6,w:{buch:1}},{v:14,k:'Nejiko',name:'Nejiko',x:TIX-14.500,z:-7,y:TIH[1],yaw:PI/2,w:{tuck:1}});
TBAU.push(function*(g){const Z=tAt.Z;for(const n of['Kozeni','Nejiko']){const o=TLEUT.find(o=>o.k===n);if(o&&n==='Kozeni')o.rede=tiKozeni}
 const tMi=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.55}),'tokinn',{color:`vec3 p_=vWP,n_=abs(vWN);vec2 u_=n_.y>.6?p_.xz:n_.x>.6?p_.zy:p_.xy;float gr_=step(max(max(vColor.r,vColor.g),vColor.b)-min(min(vColor.r,vColor.g),vColor.b),.22);
  vec2 f_=abs(fract(u_/4.)-.5)*4.;float na_=smoothstep(1.92,1.975,max(f_.x,f_.y));vec2 r_=abs(f_-1.72);float ni_=smoothstep(.10,.06,length(r_));
  diffuseColor.rgb*=1.-.38*na_*gr_;diffuseColor.rgb*=1.+.22*ni_*gr_;diffuseColor.rgb*=.90+.16*fbm(u_*.7)+.05*vn(vec2(u_.x*9.,u_.y*.8));
  if(n_.y>.6&&gr_>.5){float w_=smoothstep(.62,.80,fbm(u_*.35+7.));diffuseColor.rgb*=1.-.18*w_;}
  if(gr_<.5){float s_=step(.5,fract((u_.x+u_.y)*.55));float gb_=step(.75,diffuseColor.r)*step(.4,diffuseColor.g)*step(diffuseColor.b,.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.035,.06),s_*gb_*.92);}`});
 const W='#e8edf5',B='#8f99b3',D='#5d6478',gi=new T.Group();g.add(gi);
 bau(()=>{kFrame(TX+TIX,TIY,0,0);
  // Hülle, vorn bei x 22 mit der Öffnung für das Schaufenster
  kBox(0,-1,0,46,1,32,B,1);kBox(0,21,0,46,1,32,D,1);for(const s of[-1,1])kBox(0,0,s*15.500,46,21,1,W,1);kBox(-22.500,0,0,1,21,30,'#d8322f',1);
  kBox(22.500,0,0,1,8.500,30,'#d8322f',1);kBox(22.500,13.500,0,1,7.500,30,'#d8322f',1);for(const s of[-1,1])kBox(22.500,8.500,s*10.500,1,5,9,'#d8322f',1);
  // Böden mit Rampen: hinauf in den ersten Stock an der Wand z 13, in den zweiten an der Wand z -13
  kBox(-1,6.600,-2,42,.4,26,B,1);kBox(21,6.600,0,2,.4,30,B,1);kRamp(0,13,3.400,40,0,7,'#c9a45e',PI/2);
  kBox(-1,13.600,2,42,.4,26,B,1);kBox(-21,13.600,0,2,.4,30,B,1);kRamp(0,-13,3.400,40,0,7,'#c9a45e',-PI/2)},tMi,gi);yield .3;
 bau(()=>{kFrame(TX+TIX,TIY+7,0,0);kRamp(0,-13,3.400,40,0,7,'#c9a45e',-PI/2);
  // Lager: zwei Regale, dazwischen die Gasse mit der Feder
  for(const s of[-1,1]){for(let i=0;i<5;i++)kBox(-15+i*5,0,-2+s*4.600,.3,5.600,2.600,D,1);for(let k=0;k<3;k++)kBox(-5,.2+k*2,-2+s*4.600,20.300,.2,2.600,'#c9cede',1);
   for(let i=0;i<4;i++)for(let k=0;k<3;k++){const x=-12.500+i*5,y=.4+k*2,q=(i*2+k+(s>0?1:0))%4;if(q===0)for(const a of[-1,1])kP('cyl 14 1',M4(x+a*1.050,y,-2+s*4.600,0,0,0,.75,1.550,.75),['#d8322f','#2f5fa8','#ffc22e'][(i+k)%3]);else if(q===1){kP('box',M4(x,y,-2+s*4.600,0,.2,0,1.900,.7,1.500),'#1fae9a');kP('box',M4(x-.5,y+.7,-2+s*4.600,0,.2,0,.9,.85,1.400),'#e8364f')}else if(q===2)for(const a of[-1,1])kP('cyl 16 1.250',M4(x+a*1.050,y,-2+s*4.600,0,0,0,.72,1.100,.72),'#fff6ea');else kP('sph 12 8',M4(x,y+.6,-2+s*4.600,0,.4,0,1.600,.62,.75),'#7fa8c8')}}
  // Pausenraum: Knopf als Tisch, Reiskorn als Bank, der Pausenautomat
  kBox(8,0,3,.25,2.600,9,W,1);kCyl(14,0,4,.25,.7,D,10);kCyl(14,.7,4,1.500,.16,'#ff6f9c',22);for(const a of[-1,1])for(const b of[-1,1])kP('cyl 10 1',M4(14+a*.4,.84,4+b*.4,0,0,0,.17,.03,.17),'#8a2f4a');for(const s of[-1,1]){kP('sph 14 10',M4(14,.3,4+s*2.500,0,0,0,1.300,.36,.45),'#fbf6e6');if(!kS)kBox(14,0,4+s*2.500,2.200,.6,.8,'#000',1)}
  kBox(18.500,0,-6,1.500,2.300,1,'#ffc22e',1);kBox(18.500,0,-5.450,.9,.3,.14,D,0)},tMi,gi);yield .6;
 bau(()=>{kFrame(TX+TIX,TIY,0,0);
  // Ausgabe: Förderband, Klappe
  kBox(0,0,-4,42,.5,3,D,1);for(const s of[-1,1])kBox(0,.5,-4+s*1.600,42,.35,.2,'#ffc22e',0);kBox(21.930,0,-4,.16,3.200,3.600,'#1d2433',0);for(let i=0;i<3;i++)kBox(21.800,.5+i*.9,-4,.1,.12,3.400,'#8f99b3',0);
  // Rückgabetasten: auf jedem Stock eine
  for(let f=0;f<3;f++){const y=f*7;kBox(-21.800,y+.9,-6,.4,1.300,1.300,D,0);kP('cyl 18 1',M4(-21.550,y+1.550,-6,0,0,-PI/2,.45,.25,.45),'#d8322f')}
  // Münzrinne und Waage am Eingang
  kBox(-16,0,-10,3,.3,3,'#c9cede',1);kBox(-20.500,0,-9.800,.3,3,.3,D,0);kP('cyl 24 1',M4(-20.400,3.600,-9.800,0,0,-PI/2,.9,.25,.9),'#fff');kP('box',M4(-20.100,3.800,-9.800,.5,0,0,.06,.7,.08),'#d8322f');
  // Zahnräder und Kabel an der Rückwand
  for(let i=0;i<5;i++){const x=-14+i*7,y=3+i%2*1.400;kP('cyl 24 1',M4(x,y,-14.900,PI/2,0,0,1.700-i%2*.5,.3,1.700-i%2*.5),['#c9a45e','#8f99b3'][i%2]);for(let k=0;k<10;k++){const a=k/10*TAU,r=1.800-i%2*.5;kP('box',M4(x+cos(a)*r,y+sin(a)*r,-14.750,0,0,a,.4,.35,.3),['#c9a45e','#8f99b3'][i%2])}}
  for(const[x,y]of[[-20,1],[-6,8],[12,15]])kP('box',M4(x,y+2.500,-14.700,0,0,0,.2,3.500,.2),'#e8364f')},tMi,gi);yield .75;
 const b=(n,x,f,h,z,ry,w,q)=>tBild(n,TIX+x,TIH[f]+h,z,ry,w,q);b('ti0',-3,0,5,14.940-3.700,PI,5.600,1.400);b('ti1',-21.900,1,4.400,2,PI/2,5.600,1.400);b('ti2',0,2,5.600,14.900,PI,5.600,1.400);b('tiv',-10,2,4.600,14.900,PI,5,1.550);b('tiu',10,2,4.600,14.900,PI,4,1.600);b('tip',7.840,1,3.200,3,-PI/2,3.600,.8);b('auA',18.500,1,1.250,-5.490,0,1.300,1.950);for(let f=0;f<3;f++)b('tir',-21.900,f,3,-6,PI/2,2.600,.8);
 for(const[x,z]of[[-6,-14.900],[8,-14.900]])b('tid',x,0,3.400,z,0,2.600,3.900);
 // Bewegliches
 tiA=tdIM(gi,merge([[cyl(1.050,1.050,1.200,22),'#ffffff',M4(0,0,0,PI/2)],[cyl(.5,.5,.4,16),'#b5bccb',M4(0,0,-.7,PI/2)]]),12,SHINY);
 tiK=tdIM(gi,merge([[new T.CylinderGeometry(1,1,2.600,24,26),p=>{const a=abs(p.y);return a>1.150?'#dfe4ee':a>.95?'#8f99b3':a<.3?'#fff6ea':a<.38?'#ffc22e':'#d8322f'},M4(0,0,0,PI/2)],[RBX(.4,.1,.1),'#8f99b3',M4(0,.3,1.330)]]),6,SHINY);
 tiM=tdIM(gi,merge([[cyl(1.300,1.300,.26,30),p=>hypot(p.x,p.z)>1.080?'#b98a2a':'#ffcf4a',M4(0,0,0,0,0,PI/2)],[RBX(.3,1.100,.8),'#d8a23a']]),5,SHINY);
 tiL=tdIM(gi,new T.SphereGeometry(.34,14,10),12,new T.MeshStandardMaterial({emissive:'#ffffff',emissiveIntensity:.25,roughness:.3}),false);
 tiP=bauFrei(()=>{kFrame(0,0,0,0);kBox(0,0,0,.5,5,12,'#b52a28',0);for(let i=0;i<5;i++)kBox(-.3,.4+i,0,.12,.2,11.600,'#8f1f1e',0)},tMi,gi);tiP.position.set(TX+TIX+22.500,TIY+8.500,0);tiP.s=addS({t:0,x:TX+TIX+22.500,z:0,hx:.5,hz:6,c:1,s:0,y0:TIY+8.500,y1:TIY+13.500});
 tiF=mesh(new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:73},(_,i)=>new V3(i/72,cos(i*.7)*.9,sin(i*.7)*.9))),220,.12,7),new T.MeshStandardMaterial({color:'#c9d2e6',roughness:.25,metalness:.4}));gi.add(tiF);tiS=bauFrei(()=>{kFrame(0,0,0,0);kBox(0,.2,0,.3,2.600,3.600,'#ffc22e',0);kBox(.16,.9,0,.05,.5,3.600,'#1d2433',0)},tMi,gi);
 // Draussen vor dem Fenster: ein Studio in einer Schuhschachtel
 bauFrei(()=>{kFrame(TX+TIX+46,TIY-22,0,0);kBox(0,0,0,1,60,110,'#c49a62',0);kBox(-12,0,0,30,1,110,'#d9a05a',0);for(const s of[-1,1]){kBox(-8,0,s*24,3,48,3,'#30364d',0);kP('box',M4(-9.500,46,s*24,0,0,.4,4,5,9),hdr(2.400,2,1.400))}kBox(-1,26,0,1,9,30,'#fff',0);kBox(-1.600,29,0,.2,3,26,'#d8322f',0)},tMi,gi);
 gi.traverse(o=>{if(o.isMesh)o.castShadow=false});yield 1});
TWEG_.push(()=>{tiA=tiK=tiM=tiL=tiP=tiF=tiS=null;P.tiD=0;P.mz=null;tiO.length=0});

// ───────── Hinein und hinaus ─────────
const tiVor=()=>{const o=A39;return[o.x+(o.x<-34?1.700:-1.700),EBN+.1,o.z]};
function tiRein(){P.tiR=max(30,(P.klT||0)-now);SFX.muenz();tBogen(()=>[A39.x+(A39.x<-34?.5:-.5),EBN+1.550,A39.z],.8,.9,()=>{fade(()=>{P.klT=0;P.klW=0;P.pla=0;P.gr=1;P.tiD=1;P.x=TX+TIX-16.500;P.z=-10;P.y=TIY+5.800;P.mode=0;toAir(0);P.vx=1;P.vy=0;P.vz=1.500;P.yaw=.9;P.safe=now+2;wKam(.9,.2);SFX.muenz();inc('jkmuenz');
  setTimeout(()=>{if(!TIDR(tdX()))return;toast('Gewogen: Falschgeld. Darf bleiben.',1);if(!P.tiG){P.tiG=1;setTimeout(()=>{if(TIDR(tdX())&&(S.jk|0)<13)rede('Herr Kozeni',['Sie sind die Verstärkung? Wir haben 1987 danach gefragt.','Oben leuchten Knöpfe. Knopf leuchtet, Dose schieben, verbeugen.','Der Kunde sieht es nicht. Wir verbeugen uns trotzdem.'])},1900)}},900)})})}
function tiRaus(t){P.mz=null;SFX.automat();fade(()=>{P.tiD=0;const[x,y,z]=tiVor();P.x=TX+x;P.y=y+.6;P.z=z;P.mode=0;toAir(0);P.vx=A39.x<-34?3:-3;P.vz=0;P.vy=3;P.yaw=A39.x<-34?PI/2:-PI/2;P.safe=now+1;schrumpfe(max(25,P.tiR||25));P.gr=KLEIN;wKam(P.yaw,.2);SFX.plopp();A39.w=now+.6;if(t)toast(t)})}

// ───────── Bestellungen: Alle neun Sekunden leuchtet ein Knopf, dazu jede Bestellung von draussen ─────────
// Eintrag {id, b: Knopf, t: Beginn (ck), von: Mitspieler, ok, dank}. Die gewöhnlichen folgen aus der gemeinsamen Uhr
const tiO=[],tiWas=['Suppe','Socken','ein Fisch','frische Luft','Kaffee','ein Knopf','noch ein Knopf','eine Erbse'];
const tiNeu=(id,b,t,von)=>{if(!tiO.some(o=>o.id===id))tiO.push({id,b,t,von,ok:0,dank:-99,an:now});while(tiO.length>14)tiO.shift()};
{const a=TEV.tda;TEV.tda=(by,my,i)=>{a(by,my,i);if(now-(TEV.tiZ||-9)>4){TEV.tiZ=now;const t=ck();tiNeu('k'+by+floor(t),floor(t*7)%12,t,by);tiMz=t}}}
let tiMz=-99;                                                           // letzte Münze von draussen
TEV.tib=(by,my,id,b,w)=>{const o=tiO.find(o=>o.id===id);if(o&&o.ok&&!my)return;b=num(b,0,11)|0;w=num(w,0,tiWas.length-1)|0;if(o){o.ok=1;o.dank=now}const x=TX+TIX-17+b*3;sfxAt('dosrol',x,14,60);sfxAt('klick',x,14,60);puff(x,TIH[2]+1.700,13.400,12,2,2);
 if(my){inc('jkschicht');gain(10);SFX.kasse();toast(pick(['Verbeugt. ','Geliefert. ','Der Kunde ist zufrieden. '])+'Er bekam: '+tiWas[w]+'.');if((S.jk|0)===12&&jkF()&&!P.tkF2){P.tkF2=1;setTimeout(()=>{SFX.fanfare();toast(jkK().f)},1400)}}
 else if(o&&o.von===NET.me){toast('Aus dem Automaten kommt noch etwas: '+tiWas[w]+'.');tdEss(12)}};
const tiKn=(x,z)=>{if(P.y<TIH[2]-1||z<8)return null;let b=null,m=2.600;for(const o of tiO){if(o.ok||ck()-o.t>27)continue;const d=hypot(x-(TIX-17+o.b*3),z-13.500);if(d<m){m=d;b=o}}return b},tiDien=o=>{o.ok=1;o.dank=now;tAct('tib',o.id,o.b,floor(Math.random()*tiWas.length))};

// ───────── Dosen auf dem Band und Münzen durch die Decke (95) ─────────
const tiDos=n=>{const t=ck()-n*7;return t<0||t>17?null:{x:TIX-21+t*2.480,y:TIY+1.500,z:-4,r:t*2.480,top:1}};
const tiMue=n=>{const t=ck()-n*13;if(t<0||t>24)return null;const a=n*1.700+max(0,t-1.200)*.42;return{x:TIX+cos(a)*13,y:TIY+1.300+(t<1.200?(1-t/1.200)**2*4.800:abs(sin((t-1.200)*7))*max(0,1.900-t)*1.200),z:4.600+sin(a)*3.600,w:atan2(-sin(a)*13,cos(a)*3.600),r:t*5,top:1.300,aus:t>23}};
const tiRoll=z=>z.d?tiDos(z.n):tiMue(z.n);
TMODI[95]=dt=>{const m=P.mz,q=m&&tiRoll(m);if(!q||q.aus){P.mz=null;P.mode=0;if(m&&m.d){SFX.dosrol();tiRaus('Ausgegeben. Du warst eine Dose.')}else{toAir(0);P.vy=5;toast('Die Münze ist umgefallen. Kopf.')}return}
 m.t+=dt;P.x=TX+q.x;P.y=q.y+q.top;P.z=q.z;P.yaw=m.d?PI/2:q.w;P.sp=5;P.pitch=0;m.u=(m.u||0)+(I.x*2.600+sin(now*1.900+m.n)*1.300)*dt;m.u*=1-dt*.6;P.roll=-m.u*.5;if(m.t>6&&!m.ok){m.ok=1;inc('jkroll');gain(20);toast('Rollerfahrung gesammelt.',1)}
 for(const o of TLEUT)if(o.k==='schicht'&&tlFrei(o)&&hypot(o.x-P.x,o.z-P.z)<1.500&&abs(o.y-P.y)<4)tLeutWirf(o.i,sin(P.yaw),cos(P.yaw));
 if(abs(m.u)>1.300||I.jp){const f=abs(m.u)>1.300;P.mz=null;P.mode=0;toAir(0);P.vy=f?3:5.500;P.vx=cos(P.yaw)*(m.u>0?-3:3)*(f?1:.4);P.vz=-sin(P.yaw)*(m.u>0?-3:3)*(f?1:.4);if(f)toast('Abgerollt.')}};
TKLM[95]=()=>{SFX.dose_?.();puff(P.x,P.y-.5,P.z,8,2,2)};TKAM[95]=()=>7;tdImmer(95);
// ───────── Pausenautomat und die Wendung ─────────
function tiPause(){SFX.automat();puff(TX+TIX+18.500,TIH[1]+1,-5,10,2,2);const n=S.jk|0;if(n===13&&!jkF()){inc('jkpause');gain(8);if(!jkF()){toast(jkN()===1?'Von drinnen: «Besetzt!»':'Von drinnen: «Wir haben 1987 nach Verstärkung gefragt.»');return}
  P.tiZ=now;SFX.kipp();setBebe(.3);toast('Die Rückwand geht auf.',1);const l=[...TLEUT.filter(o=>o.k==='schicht'&&o.y>TIH[1]-1&&o.y<TIH[1]+3)];l.forEach((o,i)=>setTimeout(()=>{if(TLM)sag_(o,pick(['Ist das … Draussen?','Es hat eine Mütze.']))},900+i*400));wKam(PI/2+.5,.05);
  setTimeout(()=>{if(TIDR(tdX()))rede('Okawari',['Und Schnitt! Das war die Szene.','Sie waren die ganze Zeit in meinem Studio. Der Automat steht in einer Schuhschachtel.','Alle Schauspieler waren echt. Niemand hat es ihnen gesagt.','Kozeni: «Bekommen wir jetzt Verstärkung?»'],()=>{if((S.jk|0)===13){jkGo(14);setTimeout(()=>toast('In der Rückgabe liegt eine Münze aus Gold. Zu gross für den Schlitz. Darauf steht: Dubai.'),6500)}})},3800);return}
 inc('jkpaus1');const k=(S.s.jkpaus1|0)%4;if(k===0){tdEss(45);toast('Eine ganze Erbse. Du schaffst einen Drittel.')}else if(k===1){P.y+=.1;toAir(0);P.vy=11;toast('Eine Druckknopffeder. Sie war gespannt.')}else if(k===2){geld(1);toast('Wechselgeld: ein Achtel Stäbli, aufgerundet.')}else toast('Darin arbeitet jemand. Noch kleiner. Er winkt.')}
function tiKozeni(){const n=S.jk|0;if(n===12&&jkF()){SFX.blaett();rede('Herr Kozeni',JKA[13].a,()=>{if((S.jk|0)===12)jkGo(13)});return true}
 if(n===12){rede('Herr Kozeni',['Oben leuchtet es. Rampe hinauf, noch eine Rampe hinauf.','Noch '+(3-jkN())+'. Danach dürfen Sie sechzig Sekunden müde sein.']);return true}if(n===13){rede('Herr Kozeni',['Der Pausenautomat steht im mittleren Stock. Klapsen Sie ihn. Freundlich.']);return true}return false}
TKLAPS.unshift((x,z)=>{if(!TIDR(x))return false;const f=[sin(P.yaw),cos(P.yaw)];if(hypot(x-TIX-18.500,z+5.700)<2.300&&abs(P.y-TIH[1])<2&&(TIX+18.500-x)*f[0]+(-6-z)*f[1]>0){tiPause();return true}const o=tiKn(x,z);if(o){tiDien(o);return true}return false});
TCTX.unshift((x,z)=>{
 if(P.mode===95)return{l:'Abspringen',f:()=>{I.jp=1}};if(P.mode>1)return null;
 if(!TIDR(x)){const[a,,b]=tiVor();if(klein()&&hypot(x-a,z-b)<1.900&&P.y<EBN+1.500&&!(A39.kipp>now))return{l:'In den Münzschlitz springen',f:tiRein};return null}
 if(x<TIX-19.800&&abs(z+6)<1.800)return{l:'Rückgabe drücken: hinaus',f:()=>tiRaus('Zurückgegeben. Ohne Quittung.')};
 if(x>TIX+19.500&&abs(z+4)<2.600&&P.y<TIY+3)return{l:'Durch die Ausgabeklappe',f:()=>tiRaus('Ausgegeben. Der Nächste, bitte.')};
 const o=tiKn(x,z);if(o)return{l:'Dose schieben und verbeugen',k:o.id,f:()=>tiDien(o)};
 if(hypot(x-TIX-18.500,z+5)<1.900&&abs(P.y-TIH[1])<1.500)return{l:'Pausenautomat klapsen',f:tiPause};
 const c=ck();if(P.y<TIY+4){for(let n=floor(c/7)-2;n<=c/7;n++){const q=tiDos(n);if(q&&hypot(x-q.x,z-q.z)<2.900)return{l:'Auf die Dose springen',f:()=>{P.mode=95;P.mz={d:1,n,t:0};SFX.dosrol()}}}
  for(let n=floor(c/13)-1;n<=c/13;n++){const q=tiMue(n);if(q&&!q.aus&&c-n*13>1.900&&hypot(x-q.x,z-q.z)<2.600)return{l:'Auf die Münze springen',f:()=>{P.mode=95;P.mz={d:0,n,t:0};SFX.muenz();toast('Links und rechts Gleichgewicht halten.')}}}}
 return null});
// ───────── Jedes Bild ─────────
let tiSch=-1,tiOn=-1,tiNo=0;const TIFA=['#ffc22e','#e8364f','#1fae9a','#2f6bff'];
TTAKT.push(dt=>{if(!tiA)return;const c=ck(),n=floor(c/9),drin=play&&TIDR(tdX());for(let i=n-2;i<=n;i++)if(i!==tiOn&&i>tiOn){tiOn=i;tiNeu('u'+i,(i*5+floor(i/12)*2)%12,i*9,'')}
 if(play){if(drin&&!P.tiD&&P.mode!==77){const[x,y,z]=tiVor();P.x=TX+x;P.y=y;P.z=z;P.mode=0;P.vx=P.vy=P.vz=0;wKam(P.yaw,.25);return}if(!drin)P.tiD=0;if(drin&&P.y>TIY+22){P.y=TIY+1;P.x=TX+TIX;P.z=0}}
 const da=cam.position.x>TX+500;tiA.parent.visible=da;if(!da)return;
 // Schichtwechsel
 const[sn,st]=tiSchicht();if(sn!==tiSch){if(tiSch>=0&&drin){SFX.tihup();toast('Schichtwechsel. Gute Nacht. Guten Morgen.')}tiSch=sn}
 // Knöpfe: leuchten, fahren herein und schleudern weg, wer davor steht
 const an=Array(12).fill(null);for(const o of tiO)if(!o.ok&&c-o.t<27&&c>=o.t)an[o.b]=o;
 for(let i=0;i<12;i++){const o=an[i],a=o?c-o.t:9,h=a<.5?sin(a/.5*PI)*1.500:0,x=TX+TIX-17+i*3;tiA.setMatrixAt(i,M4(x,TIH[2]+1.700,14.700-h,0));tiA.setColorAt(i,col(o?TIFA[i%4]:'#aeb6c8'));tiL.setMatrixAt(i,M4(x,TIH[2]+3.300,14.800));tiL.setColorAt(i,o&&sin(now*9)>-.3?hdr(3,2.200,.6):col('#5d6478'));
  if(o&&a<.4&&!o.ks){o.ks=1;sfxAt('klick',x,14,40);if(drin&&P.mode<2&&abs(P.x-x)<1.500&&P.z>11&&P.y>TIH[2]-1){P.y+=.1;toAir(0);P.vy=5;P.vz=-11;SFX.wupp();toast('Kundschaft! Der Knopf kam von aussen.')}for(const q of TLEUT)if(q.k==='schicht'&&tlFrei(q)&&abs(q.x-x)<1.300&&q.z>9&&q.y>TIH[2]-1)tlFall(q,0,-1,4)}}
 tiA.count=tiL.count=12;tiA.instanceMatrix.needsUpdate=tiA.instanceColor.needsUpdate=tiL.instanceMatrix.needsUpdate=tiL.instanceColor.needsUpdate=true;
 let k=0;for(let i=floor(c/7)-2;i<=c/7;i++){const q=tiDos(i);if(q)tiK.setMatrixAt(k++,M4(TX+q.x,q.y,q.z,0,0,-q.r))}tiK.count=k;tiK.instanceMatrix.needsUpdate=true;
 k=0;for(let i=floor(c/13)-1;i<=c/13;i++){const q=tiMue(i);if(!q)continue;tiM.setMatrixAt(k++,M4(TX+q.x,q.y,q.z,0,q.w).multiply(M4(0,0,0,q.r,0,q.aus?1.500:0)));if(drin&&P.mode<2&&!q.aus&&hypot(P.x-TX-q.x,P.z-q.z)<1.300&&P.y<q.y+1){hitMe(sin(q.w),cos(q.w),9,'Von einer Münze überrollt')}}
 {const t=c-tiMz;if(t>=0&&t<5){tiM.setMatrixAt(k++,M4(TX+TIX+4,TIY+1.300+max(0,1-t)**2*5,1,0,t*9,min(1.500,t*.4)))}}tiM.count=k;tiM.instanceMatrix.needsUpdate=true;
 // Feder und Schieber in der Lagergasse
 {const t=c%9,l=t<.35?lerp(3,17,t/.35):t<4?lerp(17,3,(t-.35)/3.650):3+.15*sin(now*40)*(t>7.500?1:0),X=TIX-20.500;tiF.position.set(TX+X,TIH[1]+1.500,-2);tiF.scale.set(l,1,1);tiS.position.set(TX+X+l,TIH[1],-2);if(t<.4&&tiNo!==floor(c/9)){tiNo=floor(c/9);sfxAt('feder',TX+X+6,-2,50);if(drin&&P.mode<2&&abs(P.z+2)<2&&abs(P.y-TIH[1])<1.500&&P.x-TX>X&&P.x-TX<X+17.500){P.y+=.15;toAir(0);P.vy=5;P.vx=19;toast('Nachgeschoben. Du stehst jetzt zuvorderst.',1)}}}
 // Schaufenster
 const auf=(S.jk|0)>13||P.tiZ&&(S.jk|0)===13,Y=auf?TIY+13.600:TIY+8.500;tiP.position.y=lerp(tiP.position.y,Y,1-exp(-dt*2));if(auf&&!P.tiE&&drin&&c%50<1&&(S.jk|0)>13){P.tiE=1;toast('Von draussen, sehr laut: «Nochmals, bitte.»')}else if(c%50>2)P.tiE=0;
 if(drin&&!auf&&c%70<dt)toast('Ganz leise, von irgendwo: «Nochmals, bitte.»')});
TTREF.push(n=>{});
// Okawari vor dem Fenster. Eigener Zusatz, weil sie dort riesig ist
{const r=TTAKT.findIndex(f=>String(f).includes('TLM.neu()'));const f=TTAKT[r];TTAKT[r]=dt=>{const m=TLM&&TLM.neu;if(m)TLM.neu=()=>{m.call(TLM);if(cam.position.x>TX+500&&((S.jk|0)>13?ck()%50<18:P.tiZ&&(S.jk|0)===13))TLM.put(10,{x:TX+TIX+30.500,y:TIH[1]+7.300-1.800*8,z:sin(now*.4)*1.500,yaw:-PI/2+.15*sin(now*.7),ph:0,sp:0,sc:8},{lach:(S.jk|0)>13?1:0,wink:1})};f(dt);if(m)TLM.neu=m}}
if(window.__test)Object.assign(window.__test,{ti:{rein:tiRein,raus:tiRaus,O:tiO,pause:tiPause,dos:tiDos,mue:tiMue}});
// ═════════ Das stille Örtchen: 40 Knöpfe ohne Beschriftung ═════════
// Modus 96: man sitzt, der Stick wählt, Aktion drückt. tjV ordnet Knöpfe den Wirkungen zu, jeden Tag neu und für alle gleich
const TJP=[26,92],TJB=[];let tjG=null,tjK=null,tjW=-1,tjN=0,tjS=0,tjZ=null,tjA=null,tjT=null;     // tjZ: {e, t} laufende Bewegung oder Wetter
const tjD=()=>{const d=floor(Date.now()/864e5);if(d!==tjW){tjW=d;const r=rng(d%99991+7);for(let i=0;i<40;i++)TJB[i]=i;for(let i=39;i>0;i--){const j=floor(r()*(i+1));[TJB[i],TJB[j]]=[TJB[j],TJB[i]]}}return TJB};
const tjFund=()=>{let n=0;for(let i=0;i<20;i++)n+=((S.o1|0)>>i&1)+((S.o2|0)>>i&1);return n};
const tjLied=(L,typ='sine',d=.24,v=.2)=>L.forEach((f,i)=>f&&tone(f,f,d*1.200,v,typ,i*d,.01));
TATL.push(()=>tSchild('tjs',['STILLES','ÖRTCHEN'],260,130,'#fff','#2f5fa8',.74,'#2f5fa8'));
TBAU.push(function*(g){tjG=new T.Group();g.add(tjG);const[X,Z]=TJP;
 // Haus: Tür nach Westen (örtlich +z), hinten der Sitz
 bauFrei(()=>{kFrame(0,0,0,0);kBox(0,0,0,4.200,.16,4.600,'#dfe4ee',0);for(const s of[-1,1])kBox(s*2,.16,0,.16,2.700,4.400,'#fbf8f1',0);for(const s of[-1,1])kBox(s*1.400,.16,2.150,1.150,2.700,.16,'#fbf8f1',0);kBox(0,2.300,2.150,1.700,.560,.16,'#fbf8f1',0);
  for(const s of[-1,1])for(let i=0;i<6;i++)kBox(s*2.090,.3+i*.42,0,.05,.05,4.300,'#cfd6e4',0);
  kP('box',M4(-1.150,3.080,0,0,0,.3,2.700,.16,5.200),THZ.h);kP('box',M4(1.150,3.080,0,0,0,-.3,2.700,.16,5.200),THZ.h);
  kBox(0,.16,-1.400,.75,.42,.95,'#ffffff',0);kP('cyl 22 1',M4(0,.58,-1.250,0,0,0,.52,.09,.6),'#f4f6fa');kBox(.62,.16,-1.500,.24,.9,.24,'#ffc22e',0);
  for(const s of[-1,1])kBox(s*.95,.9,-.1,.05,.05,.8,'#c9cede',0);kBox(0,.35,.32,2.120,1.300,.08,'#30364d',0);kBox(1.500,.16,1.500,.5,.8,.5,'#4f8a3c',0)},tM,tjG);
 bauFrei(()=>{kFrame(0,0,0,0);kBox(0,.16,-2.200,3.900,2.700,.12,'#eef2f8',0);kBox(0,.58,-1.800,.8,.75,.3,'#ffffff',0)},tM,tjG);tjA=tjG.children[tjG.children.length-1];
 tjK=new T.InstancedMesh(RBX(.19,.17,.09),new T.MeshStandardMaterial({roughness:.4}),40);tjK.castShadow=false;for(let i=0;i<40;i++)tjK.setColorAt(i,col('#fff'));tjG.add(tjK);
 tjG.position.set(TX+X,EBN,Z);tjG.rotation.y=-PI/2;
 // Feste Wände. Fährt das Haus herum, sind sie aus
 tjS=[];const W=(x,z,hx,hz)=>{const o={t:0,x:TX+X-z,z:Z+x,hx:hz,hz:hx,c:1,s:0,y0:EBN,y1:EBN+2.900};addS(o);tjS.push(o)};W(-2,0,.1,2.200);W(2,0,.1,2.200);W(-1.400,2.150,.570,.1);W(1.400,2.150,.570,.1);W(0,-2.200,1.950,.1);W(0,-1.600,.4,.6);W(0,.32,.85,.06);
 {const q=tAt.Z.tjs,p=new T.PlaneGeometry(1.500,.55),u=p.attributes.uv;for(let i=0;i<4;i++)u.setXY(i,u.getX(i)?q[2]:q[0],u.getY(i)?q[1]:q[3]);tjT=new T.Mesh(p);tjT.position.set(0,2.560,2.250);tjT.visible=false;tjG.add(tjT)}yield 1});
TWEG_.push(()=>{tjG=tjK=tjZ=tjA=tjT=null;tjS=0;P.tj=0});

// ───────── 40 Wirkungen. da: höchstens 45 m entfernt, my: selbst gedrückt ─────────
const tjSatz=t=>toast('«'+t+'»'),tjWet=(e,d)=>{tjZ={e,t:now,d}};
const TJF=[
 // 0 bis 5 Musik
 ()=>{SFX.jodel();tjSatz('Sie hören: Alphorn, leise. Leise gibt es nicht.')},
 ()=>{tjLied([523,659,784,659,1047,784,659,523],'triangle');tjSatz('Sie hören: Wartemusik des Amts.')},
 ()=>{tjLied([220,0,220,262,0,220,196,220],'sawtooth',.16,.14);tjSatz('Sie hören: Heavy Metall. Es sind die Rohre.')},
 ()=>{for(let i=0;i<4;i++)hiss(500,1.400,.22,1,900,i*1.200);tone(1500,1100,.2,.2,'square',2.500);tone(1500,1000,.3,.2,'square',2.900);tjSatz('Sie hören: Meeresrauschen. Die Möwe meint Sie.')},
 ()=>{SFX.applaus();tjSatz('Applaus. Wofür auch immer.')},
 ()=>{tjLied([392,392,440,392,523,494],'sine',.3,.24);tjSatz('Alles Gute zum Geburtstag. Falls heute.')},
 // 6 bis 13 Wetter
 ()=>{tjWet('w',5);SFX.whoosh();tjSatz('Föhn, Stufe elf.')},()=>{tjWet('n',7);hiss(300,2,.2,1,200);tjSatz('Nebel. Für die Stimmung.')},()=>{tjWet('s',8);tjSatz('Schneefall, örtlich. Sehr örtlich.')},
 ()=>{tjWet('d',4);tjSatz('Duft: Neuwagen.')},()=>{tjWet('d',4);tjSatz('Duft: Turnhalle, 1987.')},()=>{tjWet('r',6);SFX.schwapp();tjSatz('Regen. Das war so nicht bestellt.')},()=>{tjWet('b',6);tjSatz('Kirschblüten. Der Filter ist voll.')},()=>{hiss(120,2.500,.5,1,60);setBebe(.25);tjSatz('Gewitter, ohne Garantie.')},
 // 14 bis 21 Bewegung
 ()=>{tjWet('dreh',4);SFX.whoosh();tjSatz('Rundblick.')},()=>{tjWet('wipp',4);tjSatz('Wippen. Bitte festhalten. Woran, sagen wir nicht.')},()=>{tjWet('mass',4);hiss(90,4,.3,1,90);tjSatz('Massage, Programm Pflasterstein.')},()=>{tjWet('fahr',7);SFX.zuend();tjSatz('Vorwärts.')},()=>{tjWet('hoch',5);SFX.up();tjSatz('Erster Stock.')},()=>{tjWet('neig',5);tjSatz('Seitenlage. Aerodynamisch.')},()=>{tjWet('hopp',4);SFX.wupp();tjSatz('Hopp.')},()=>{tjWet('dreh2',5);SFX.whoosh();tjSatz('Rundblick. Diesmal richtig.')},
 // 22 bis 27 Post und Telefon
 my=>{if(my)act('klr',floor(Math.random()*3))},my=>{SFX.stemp();tjSatz('Ihr Aufenthalt wurde gestempelt.')},()=>{SFX.telef_();tjSatz('Besetzt. Wie hier.')},my=>{SFX.pling();if(my)tdEss(10);tjSatz('Zimmerservice: eine Reiskugel. Bitte nicht fragen.')},my=>{SFX.kasse();if(my&&!(P.tjg>now)){P.tjg=now+90;geld(1)}tjSatz('Rückerstattung: 1 Stäbli.')},()=>{SFX.telef_();tjSatz('Hier spricht das Örtchen. Wir haben Sie zurückgerufen.')},
 // 28 bis 32 Licht
 ()=>{tjWet('l0',5);tjSatz('Diskothek.')},()=>{tjWet('l1',5);tjSatz('Romantisch.')},()=>{tjWet('l2',4);tjSatz('Notlicht. Es ist nichts. Noch.')},()=>{tjWet('l3',4);tjSatz('Fernlicht.')},0,
 // 33 bis 37 nichts
 ...['Nichts. Danke, dass Sie nichts gewählt haben.','Wieder nichts. Sie haben Geschmack.','Dieser Knopf tut nichts. Er kann nichts dafür.','Nichts, aber mit Nachdruck.','Vielen Dank für nichts.'].map(s=>()=>{SFX.klick();tjSatz(s)}),
 ()=>{tjZ=null;SFX.kipp();tjSatz('Alles hört auf. Ausser Ihnen.')},
 my=>{SFX.wupp();SFX.applaus();puff(TX+TJP[0],EBN+2,TJP[1],50,6,8);tjG&&(tjZ={e:'dach',t:now,d:6});if(my){P.tj=0;P.mode=0;inc('jkschleu');gain(30);toast('Schleudersitz.',1);setTimeout(()=>{if(P.mode===77)toast('«Wir danken für Ihren Besuch.»')},1500);P.y+=1.500;tBogen(()=>[BEK[0],TER-.3,BEK[1]],5,62,()=>{SFX.splash();SFX.schwapp();puff(P.x,P.y+.5,P.z,40,5,6);P.safe=now+2;toast('Landung im Grossen Becken. Onkel Urs rückt nicht.')})}}];
TJF[32]=()=>{tjWet('aus',5);SFX.kipp();toast('Jemand hat auf der ganzen Insel das Licht ausgemacht.',1)};
TEV.tjk=(by,my,e)=>{e=num(e,0,39)|0;const da=tDa(...TJP,45);if(!da&&e!==32)return;TJF[e](my)};
function tjDruck(){const j=P.tj;if(!j||now<(j.z||0))return;j.z=now+.45;const e=tjD()[j.s];j.p=now;SFX.piep();const n=tjFund();if(e<20)S.o1=(S.o1|0)|1<<e;else S.o2=(S.o2|0)|1<<e-20;const m=tjFund();if(m>n){inc('jkklo');gain(m===40?60:3);if(m===40){inc('jkklo40');setTimeout(()=>{SFX.fanfare();toast('Alle 40 Knöpfe! Die Fernbedienung liegt in deinem Iglu.',1)},2200)}else if(m%10===0)setTimeout(()=>toast(m+' von 40 Knöpfen gefunden.'),2600)}tAct('tjk',e)}
const tjOrt=(x,y,z)=>{const v=new V3(x,y,z);tjG.updateMatrixWorld();return tjG.localToWorld(v)};
TMODI[96]=dt=>{const j=P.tj;if(!j||!tjG){P.tj=0;P.mode=0;return}const p=tjOrt(0,.62,-1.250);P.x=p.x;P.y=p.y;P.z=p.z;P.yaw=tjG.rotation.y;P.pitch=0;P.roll=0;P.sp=0;P.vx=P.vy=P.vz=0;
 // Auswahl mit dem Stick, mit Wiederholung
 const a=abs(I.x)>.5?sign(I.x):0,b=abs(I.y)>.5?sign(I.y):0;if(a||b){if(now>(j.r||0)){j.r=now+(j.h?.13:.3);j.h=1;const x=(j.s%8+a+8)%8,y=((j.s>>3)+(b?-b:0)+5)%5;j.s=y*8+x;SFX.klick()}}else{j.r=0;j.h=0}
 if(I.jp){P.tj=0;P.mode=0;const q=tjOrt(0,.2,3.400);P.x=q.x;P.z=q.z;P.y=max(gl(q.x,q.z,q.y+.5),q.y-.2);toAir(0);P.vy=2;P.safe=now+.5;SFX.spuel();toast('«Auf Wiedersehen. Der Deckel schliesst sich selbst.»')}};
TKLM[96]=()=>tjDruck();TKAM[96]=()=>3.100;tdImmer(96);
TCTX.unshift((x,z)=>{if(P.mode===96)return{l:'Knopf drücken',k:P.tj.s,f:tjDruck};if(P.mode>1||!tjG||klein())return null;
 const a=x-TJP[0],b=z-TJP[1];if(a>-3.900&&a<1.500&&abs(b)<1.700&&P.y<EBN+1.500&&!(tjZ&&/fahr|hoch|dreh/.test(tjZ.e)))return{l:'Platz nehmen',f:()=>{P.mode=96;P.tj={s:19};P.vx=P.vy=P.vz=0;wKam(tjG.rotation.y,.32);SFX.klick();toast('40 Knöpfe. Keine Beschriftung. Springen: aufstehen.')}};return null});
// ───────── Jedes Bild ─────────
TTAKT.push(dt=>{if(!tjG)return;if(!tjT.visible&&tAt.m){tjT.material=tAt.m;tjT.visible=true}const v=tDa(...TJP,160);tjG.visible=v;const e=tjZ&&now-tjZ.t<tjZ.d?tjZ.e:0,q=e?now-tjZ.t:0,d=e?tjZ.d:1,h=sin(clamp(q/d,0,1)*PI),fd=$('fade');
 // Licht aus auf der ganzen Insel
 if(e==='aus'){if(fd)fd.style.opacity=String(.86*clamp(min(q*6,(d-q)*2),0,1));tjN=1}else if(tjN){tjN=0;if(fd)fd.style.opacity=''}
 if(tjZ&&!e)tjZ=null;if(!v)return;
 let x=TJP[0],y=EBN,z=TJP[1],w=-PI/2,rz=0,rx=0;
 if(e==='dreh')w+=TAU*(q/d)**2*(3-2*q/d);else if(e==='dreh2')w+=TAU*4*(q/d)**2*(3-2*q/d);else if(e==='wipp')rx=.22*sin(q*6)*h;else if(e==='mass'){x+=.04*sin(q*70);y+=.03*abs(sin(q*50))}else if(e==='fahr'){const k=q<2?q/2:q<4.500?1:max(0,1-(q-4.500)/2.500);x-=5*k*k*(3-2*k);y+=.05*abs(sin(q*22))*(k>0&&k<1?1:0)}else if(e==='hoch')y+=3.200*h;else if(e==='neig')rz=.42*h;else if(e==='hopp')y+=1.300*abs(sin(q*PI*1.500));
 tjG.position.set(TX+x,y,z);tjG.rotation.set(rx,w,rz);const weg=/^(fahr|hoch|dreh|dreh2|neig)$/.test(e||'');if(tjS)for(const o of tjS)o.off=weg||P.mode===96||e==='dach';
 tjA.visible=P.mode!==96;
 const p=[P.x,P.y,P.z],nah=play&&hypot(P.x-TX-TJP[0],P.z-TJP[1])<9;
 if(e&&Math.random()<dt*24){const o=tjOrt((Math.random()-.5)*3,e==='w'?1.200:2.600,(Math.random()-.5)*3);if(e==='w')puff(o.x,o.y,o.z,2,7,1);else if(e==='n')puff(o.x,o.y-1.800,o.z,3,1.500,.5);else if(e==='s'||e==='r')puff(o.x,o.y,o.z,2,.6,.1);else if(e==='b'||e==='d')confetti(o.x,o.y,o.z,e==='b'?3:1)}
 if(e==='w'&&nah&&P.mode<2){P.vx+=(P.x-TX-TJP[0]<0?-1:1)*dt*22}
 // Knöpfe: gewählt gross und gelb, gedrückt hinein, Licht bunt
 const j=P.mode===96?P.tj:null;for(let i=0;i<40;i++){const s=j&&j.s===i,dr=s&&now-(j.p||-9)<.16;tjK.setMatrixAt(i,M4(-.875+(i%8)*.25,1.520-(i>>3)*.225,.255-(dr?-.05:s?.05:0),0,0,0,s?1.250:1,s?1.250:1,1));
  const c=e==='l0'?hdr(...[[2.500,.3,.6],[.3,2.200,.5],[.4,.6,3],[2.500,2,.2]][(i+floor(q*6))%4]):e==='l1'?hdr(1.400+.4*sin(q*2+i),.35,.45):e==='l2'?(q*3%1<.5?hdr(3,.15,.1):col('#5d6478')):e==='l3'?hdr(3,3,2.700):s?hdr(2.600,1.900,.4):col('#f4f6fa');tjK.setColorAt(i,c)}
 tjK.instanceMatrix.needsUpdate=tjK.instanceColor.needsUpdate=true});
if(window.__test)Object.assign(window.__test,{tj:{D:tjD,druck:tjDruck,fund:tjFund,F:TJF,z:()=>tjZ}});
// ═════════ Ereignis 6: Grosse Rettichernte. Alle ziehen im Feld, heraus kommt er am Berg ═════════
// Modus 97: Rettichrodeo. tqX: {t: Sekunde, in der er nachgab}, tqF: {t0: Start der Fahrt}. Zeiten aus ck()
const TQR=TDR.reduce((a,b)=>b.s>a.s?b:a),TQW=PI*.75,TQZ=30,TQS=[0],TQL=[],TQDA=60;let tqP=0,tqN=-9,tqX=null,tqF=null,tqM=null,tqH=null,tqC=null;
for(let i=1;i<TRODE.length;i++)TQS.push(TQS[i-1]+hypot(TRODE[i][0]-TRODE[i-1][0],TRODE[i][1]-TRODE[i-1][1]));
const tqCrv=new T.CatmullRomCurve3(TRODE.map(([x,z])=>new V3(x,0,z))),TQT=15;
Object.assign(SFX,{zieh:()=>{tone(130,190,.3,.3,'sawtooth',0,.05);hiss(400,.25,.2,1,300)},rutsch_:()=>{hiss(240,1.200,.45,1,160)}});
Object.assign(TLS,{zieher:[['Er hat gezuckt. Ich habe es gespürt.','Mein Grossvater hat hier angefangen zu ziehen.','Nicht reden. Ziehen.'],['Ich habe losgelassen! Nein! Doch nicht!','Falscher Rettich!']]});
// Die Reihe: vier Bauern und vier Neugierige. Stehen sonst am Feldrand
for(let i=0;i<8;i++){const o={v:i<4?13:[8,1,6,0][i-4],k:'zieher',x:-94.300+(i%2)*1.300,z:57+i*1.700,y:EBN,yaw:-PI/2,w:i%3?{}:{tuck:1}};const h=[o.x,o.z];
 o.tu=(o,t)=>{const e=tEreig(6),a=e&&!tqX?clamp((e.t-i*.4)/4.500,0,1):0;o.tk=a>(o.tk||0)?a:max(a,(o.tk||0)-.004);const k=o.tk,q=k*k*(3-2*k),X=TQR.x+sin(TQW)*(1.900+i*.95),Z=TQR.z+cos(TQW)*(1.900+i*.95);o.sx=lerp(h[0],X,q);o.sz=lerp(h[1],Z,q);const lauf=k>.01&&k<.99;o.ss=lauf?3:0;o.sw=lauf?atan2((X-h[0])*(a>0?1:-1),(Z-h[1])*(a>0?1:-1)):k>=.99?TQW+PI:-PI/2;o.w=k>=.99&&e?{schieb:1,bow:-.25-.18*sin(ck()*TAU)}:i%3?{}:{tuck:1}};TLROH.push(o)}
TBAU.push(function*(g){
 // Der Lange: liegt längs, Kopf voraus
 tqM=mesh(merge([[LOFT([[-6.500,.05,.05,0],[-5,.5,.5,0],[-2.500,.95,.95,0],[1,1.150,1.150,0],[3,1.100,1.100,0],[3.700,.6,.6,0]],20),p=>p.z>2.600?'#cfe0a0':abs(sin(p.z*4.300+p.x))<.1?'#e3ddd0':'#fbf8f1'],...Array.from({length:9},(_,i)=>[LOFT([[0,.08,.08,0],[1.500,.5,.1,.2],[2.900,.05,.05,.8]],7),i%2?'#5f9a3e':'#7fb84e',M4(0,0,3.400,-.55*sin(i*.700),.55*cos(i*.700),i*.700+PI/2)])]),tM);tqM.visible=false;g.add(tqM);
 tqH=new T.Group();const l=mesh(new T.CircleGeometry(1.700,24).rotateX(-PI/2),new T.MeshBasicMaterial({color:'#0d0a12'}));l.castShadow=false;l.position.y=.09;tqH.add(l);const rd=mesh(merge(Array.from({length:14},(_,i)=>{const a=i/14*TAU;return[new T.SphereGeometry(.42,7,5),i%2?'#6b4a2f':'#835d3c',M4(sin(a)*1.800,.05,cos(a)*1.800,0,a,0,1.200,.6,.9)]})),tM);tqH.add(rd);tqH.position.set(TX+TQR.x,EBN,TQR.z);tqH.visible=false;g.add(tqH);yield .5;
 // Erdwall oben am Berg: hier kommt er heraus
 const[bx,bz]=TRODE[0];bau(()=>{kFrame(TX+bx-3,tHoch(TX+bx-3,bz),bz,0);for(let i=0;i<9;i++){const a=PI*.5+i/8*PI;kP('sph 8 6',M4(cos(a)*3,.1,sin(a)*3*1,0,a,0,1.300,.8+.2*(i%2),1.100),i%2?'#6b4a2f':'#835d3c')}kBox(-3.500,0,3.600,.12,1.500,.12,THZ.h,0)},tM,g);yield 1});
TWEG_.push(()=>{tqM=tqH=tqX=tqF=null;tqP=0;tqN=-9;P.tqr=0});
// Wo liegt er zur Zeit t? Vor dem Start oben, nach der Fahrt als Steg im Wasser
const tqBahn=t=>{const k=clamp((t-2.500)/TQT,0,1),u=k*k*(1.700-.7*k),p=tqCrv.getPointAt(u),v=tqCrv.getTangentAt(u),h=(x,z)=>max(tHoch(TX+x,z),-.35),y=h(p.x,p.z),y2=h(p.x+v.x*3,p.z+v.z*3),y3=h(p.x-v.x*3,p.z-v.z*3),lauf=k>0&&k<1;return{x:p.x,z:p.z,y:max(y,(y2+y3)/2)+.95+(lauf?.18*abs(sin(t*8)):0)-(k>=1?.35:0),w:atan2(v.x,v.z),n:atan2(y3-y2,6),k,lauf}};
const tqWo=()=>tqF?tqBahn(ck()-tqF.t0):tqX?tqBahn(0):null,tqAktiv=()=>tqX&&ck()-tqX.t<(tqF?max(TQDA,tqF.t0-tqX.t+55):TQDA);
TNETZ.push(()=>tqAktiv()?[r2(tqX.t),tqF?r2(tqF.t0):0]:0);const TQNZ=TNETZ.length-1;
TEV.tqz=(by,my,k)=>{const e=tEreig(6);if(!e||tqX)return;tqP+=num(k,0,2);tqC=now;if(tDa(TQR.x,TQR.z,60))sfxAt('zieh',TX+TQR.x,TQR.z,50)};
TEV.tqx=(by,my)=>{if(!tqX)tqLos()};
function tqLos(){tqX={t:ck(),n:tqN};tqF=null;const x=TX+TQR.x,z=TQR.z;if(!tDa(TQR.x,TQR.z,120)){toast('Vom Feld her: ein sehr langes «Plopp».');return}
 sfxAt('plopp',x,z,120);sfxAt('wupp',x,z,120);setBebe(.3);puff(x,EBN+1,z,50,6,7);for(const o of TLEUT)if(o.k==='zieher'&&tlFrei(o))tlFall(o,sin(TQW)+(o.i%3-1)*.4,cos(TQW),3+o.i%4);
 if(play&&hypot(P.x-x,P.z-z)<12){inc('jkernte');gain(25);if(P.mode<2){P.y+=.1;toAir(0);P.vy=6;P.vx=sin(TQW)*9;P.vz=cos(TQW)*9}toast('Er gibt nach!',1);setTimeout(()=>toast('Nur ein Loch. Der Rest ist 250 m lang und am Berg herausgekommen.'),2600)}else toast('Der Rettich gibt nach. Alle liegen.')}
function tqZieh(){if(now<(P.tqz||0))return;P.tqz=now+.42;const f=(ck()%1),takt=f<.28||f>.8;P.yaw=TQW+PI;SFX.zieh();puff(TX+TQR.x,EBN+.5,TQR.z,takt?8:3,2,2);tAct('tqz',takt?2:1);if(!P.tqg||now-P.tqg>3){P.tqg=now;toast(takt?'Hau ruck! Im Takt zählt doppelt.':'Ruck hau. Beim Nicken der Leute ziehen!')}}
const tqFeld=()=>hypot(tdX()-TQR.x,P.z-TQR.z)<3.600&&P.y<EBN+2;
TKLAPS.unshift((x,z)=>{if(tEreig(6)&&!tqX&&tqFeld()){tqZieh();return true}return false});
// ───────── Mitfahren ─────────
TEV.tqt=(by,my,t)=>{t=num(t,0,1e10);if(tqX&&(!tqF||ck()-tqF.t0>TQT+9)&&abs(t-ck())<20)tqF={t0:t};else if(tqF&&abs(t-tqF.t0)<3)tqF.t0=min(t,tqF.t0)};
function tqAuf(){P.mode=97;P.tqr={u:0,s:floor(Math.random()*4)};P.vx=P.vy=P.vz=0;SFX.up()}
function tqLoch(){SFX.whoosh();fade(()=>{if(!tqX)return;if(!tqF||ck()-tqF.t0>TQT+6){tqF={t0:ck()+1.500};tAct('tqt',tqF.t0)}const t=ck()-tqF.t0;if(t<TQT+3){tqAuf();wKam(tqWo().w,.3)}else{const w=tqWo();P.x=TX+w.x;P.z=w.z;P.y=w.y+3;P.mode=0;toAir(0)}toast('Drei Sekunden Wurzel. Jetzt festhalten: links und rechts Gewicht verlagern.')})}
TEV.tqs=(by,my)=>{if(my||P.mode!==97)return;P.tqr.u+=(Math.random()<.5?-1:1)*1.100;SFX.slap();toast('Jemand macht sich Platz.')};
TMODI[97]=dt=>{const j=P.tqr,w=tqWo();if(!j||!w||!tqAktiv()){P.tqr=0;P.mode=0;toAir(0);P.vy=3;return}
 const sl=(j.s-1.500)*1.300,s=sin(w.w),c=cos(w.w);if(w.lauf){j.u+=(I.x*2.500+(sin(ck()*2.300+j.s)*1+sin(ck()*1.100)*.55)*(1+w.k*.4))*dt;j.u*=1-dt*.5}else j.u*=1-dt*3;
 P.x=TX+w.x+s*sl+c*j.u*.7;P.z=w.z+c*sl-s*j.u*.7;P.y=w.y+1.080-j.u*j.u*.2-sl*sin(w.n)*1;P.yaw=w.w;P.sp=w.lauf?12:0;P.roll=-j.u*.5;P.pitch=w.n*.6;if(w.lauf&&Math.random()<dt*30)puff(TX+w.x-s*5,w.y-.8,w.z-c*5,2,3,2);if(w.lauf&&now>(j.g||0)){j.g=now+1.100;SFX.rutsch_()}
 const ab=v=>{P.tqr=0;P.mode=0;P.pitch=P.roll=0;P.y+=.2;toAir(0);P.vy=v;P.vx=c*j.u*4+s*4;P.vz=-s*j.u*4+c*4};
 if(w.k>=1){inc('jkrodeo');gain(40);geld(5);SFX.splash();puff(P.x,.5,P.z,40,5,7);ab(5);toast('154 Meter Gemüse! 5 Stäbli Reitgeld.',1);return}
 if(abs(j.u)>1.600){ab(4);toast('Abgeworfen. Der Rettich hat gewonnen.');return}if(I.jp)ab(6.500)};
TKLM[97]=()=>{SFX.whoosh();tAct('tqs')};TKAM[97]=()=>9;tdImmer(97);
TCTX.unshift((x,z)=>{if(P.mode===97)return{l:'Abspringen',f:()=>{I.jp=1}};if(P.mode>1)return null;const e=tEreig(6);
 if(e&&!tqX&&tqFeld())return{l:'Ziehen, im Takt',f:tqZieh};if(!tqAktiv())return null;
 if(hypot(x-TQR.x,z-TQR.z)<3.200&&P.y<EBN+2)return{l:'Ins Loch springen',f:tqLoch};const w=tqWo();
 if(w&&hypot(x-w.x,z-w.z)<4.500&&abs(P.y-w.y)<4){if(w.k<=0)return{l:'Auf den Rettich steigen',f:()=>{if(!tqF||ck()-tqF.t0>TQT+9){tqF={t0:ck()+1};tAct('tqt',tqF.t0)}tqAuf();toast('Links und rechts Gewicht verlagern.')}};if(w.k>=1)return{l:'Vom Steg abbeissen',f:()=>{tdEss(25);puff(P.x,P.y+1,P.z,8,2,2);toast('Der Steg schmeckt nach Rettich. Es ist ein Rettich.')}}}return null});
TTAKT.push(dt=>{const e=tEreig(6);if(!tqX)for(const q of remotes.values()){const a=tNetz(q,TQNZ);if(Array.isArray(a)&&abs(ck()-num(a[0],0,1e10))<TQDA+30){tqX={t:num(a[0],0,1e10),n:tqN};tqF=a[1]?{t0:num(a[1],0,1e10)}:null;if(!tqAktiv())tqX=tqF=null;break}}if(e&&e.n!==tqN){tqN=e.n;tqP=0;if(!tqX||!tqAktiv())tqX=tqF=null}if(!e&&!tqAktiv())tqN=-9;
 if(e&&!tqX){const p=tqP+e.t*.3;if(p>=TQZ||e.t>56)if(tqP>=TQZ-e.t*.3||e.t>56){tAct('tqx')}
  // Der Rettich ruckt und kommt langsam hoch
  const k=clamp(p/TQZ,0,1),r=now-(tqC||0)<.3?.12:.03;tdRM.setMatrixAt(TQR.i,M4(TX+TQR.x+sin(now*31)*r,EBN+.15*TQR.s*k,TQR.z+cos(now*27)*r,sin(TQW)*0+.1*sin(ck()*TAU),TQR.w,-.12*k,TQR.s*1.350));tdRM.instanceMatrix.needsUpdate=true}
 const a=tqAktiv();if(tqX&&!a){tqX=tqF=null;if(tDa(...TRODE[5],120))puff(TX+TRODE[5][0],1,TRODE[5][1],30,4,5)}
 tqH.visible=!!a&&tDa(TQR.x,TQR.z,150);if(a){tdRM.setMatrixAt(TQR.i,M4(0,-90,0,0,0,0,.001));tdRM.instanceMatrix.needsUpdate=true}if(TQR.so)TQR.so.off=!!a;
 const w=a&&tqWo();tqM.visible=!!w;if(w){tqM.position.set(TX+w.x,w.y,w.z);tqM.rotation.set(w.n,w.w,w.lauf?.12*sin(ck()*2.300):0,'YXZ')
  if(w.lauf)for(const o of TLEUT)if(tlFrei(o)&&hypot(o.x-TX-w.x,o.z-w.z)<3&&abs(o.y-w.y)<3)tLeutWirf(o.i,sin(w.w),cos(w.w));
  if(w.lauf&&play&&P.mode<2&&hypot(P.x-TX-w.x,P.z-w.z)<2.200&&abs(P.y-w.y)<2.500)hitMe(sin(w.w),cos(w.w),14,'Vom Rettich überfahren')}});
if(window.__test)Object.assign(window.__test,{tq:{zieh:tqZieh,loch:tqLoch,st:()=>[tqP,tqX,tqF,tqAktiv()],R:TQR,wo:tqWo}});
// ───────── Was das Spiel vom Weltteil sieht ─────────
function*tkBau(g){const y=function*(it,a,b){for(let r=it.next();!r.done;r=it.next())yield a+(b-a)*(r.value||0)};
 tMat();yield*y(tLand(g),0,.2);yield*y(tPflanzen(g),.2,.28);yield*y(tAtlas(),.28,.36);yield*y(tBauten(g),.36,.7);
 for(let i=0;i<TBAU.length;i++)yield*y(TBAU[i](g),.7+.28*i/TBAU.length,.7+.28*(i+1)/TBAU.length);
 const q=tAlt();yield .99;const m=new T.Mesh(q,tAtMat(1));m.receiveShadow=true;g.add(m);yield 1;
}
const tErst=(L,...a)=>{for(const f of L){const r=f(...a);if(r)return r}return null};
const WELTTEIL={w:468,tEvTest,TLEUT,get TLOKA(){return TLOKA},TSTP,TROH,TDBERG,get TRUR(){return TRUR},ufer:[TX,222,PI],H:tHoch,bau:tkBau,text:()=>jkText(),
 takt(dt){for(const f of TTAKT)f(dt)},ctx:()=>P.mode<2||TCTX.immer?.[P.mode]?tErst(TCTX,P.x-TX,P.z):null,
 klaps:()=>!!tErst(TKLAPS,P.x-TX,P.z),klapsM(){if(P.slapCd>0)return;P.slapCd=.3;P.slaps++;if(avatar)avatar.u.slap=.3;SFX.swing();TKLM[P.mode]?.()},
 modi(dt,wx,wz,mv,wy){const f=TMODI[P.mode];if(f)f(dt,wx,wz,mv,wy);else P.mode=0},kam:()=>TKAM[P.mode]?.()||7,
 ereignis([k,...a],by){TEV[k]?.(by,by===NET.me,...a)},netz:()=>['tokoro',...TNETZ.map(f=>f()||0)],ziele(dot){for(const f of TZIEL)f(dot)},
 treffer(l,x,y,z,R){const n=(o,hit)=>{const d=hypot(o.x-x,o.z-z);if(d<R&&abs(o.y-y)<3.500)l.push({o,x:o.x,y:o.y,z:o.z,d,hit})};for(const f of TTREF)f(n,x,y,z,R)},
 ankunft(){weltUfer();for(const f of TANK)f()},weg(){for(const f of TWEG_)f();tAt.k=tAt.x=tAt.m=null;tM=null}};
export default WELTTEIL;
