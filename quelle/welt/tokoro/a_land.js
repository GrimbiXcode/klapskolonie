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
