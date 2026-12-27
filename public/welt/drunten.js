import{CAUS,CY,FAB,FEF,FZL,HAAR,HAUT,HBAS,I,LIMB,LOFT,M4,NET,P,PI,RBX,S,SFX,T,TAU,aIn,abs,act,addS,adiff,atan2,avatar,bau,bauFrei,boost,buKl,cam,capFi,ck,clamp,confetti,cos,cyl,drF,drRede,drText,exp,fade,feEin,feJet,floor,gain,geld,gl,hdr,hypot,inc,kBox,kCyl,kFrame,kP,kRamp,kette,klSpeich,lerp,mGrob,max,menge,merge,mesh,min,now,num,passStempel,patch,peersL,pick,puff,r2,rede,rk,rnd,rng,round,sag_,setBebe,sfxAt,sign,sin,sph,sqrt,sst,stage,toAir,toast,tone,wKam,weltUfer}from'/spiel.js?v=1fdb271cfe';
// ───────── Anmeldestelle: Jede Datei der Insel meldet hier an, was sie kann. z_teil.js fragt der Reihe nach ab ─────────
const QBAU=[],QATL=[],QTAKT=[],QCTX=[],QKLAPS=[],QMODI={},QKLM={},QKAM={},QEV={},QNETZ=[],QZIEL=[],QTREF=[],QWEG_=[],QANK=[];
// QBAU: function*(g), gibt 0…1 ab. QATL: function*(), malt mit qFeld/qSchild in den Bildatlas. QTAKT: dt=>{}
// QCTX: (x,z)=>{l, f, h?, k?}|null (örtlich), gefragt in Modus 0, 1 und 86. An der Decke ist P.y>20: jede Datei prüft die Höhe selbst (qNah tut es)
// QKLAPS: (x,z)=>true, wenn getroffen. QMODI[88]: (dt,wx,wz,mv,wy)=>{}. QKLM[88]: ()=>{} Klaps in diesem Modus. QKAM[88]: ()=>Abstand
// QEV.name: (by,my,…werte), senden mit qAct('name',…). QNETZ: ()=>Wert oder 0, Platz im Feld ist der Index, lesen mit qNetz(r,i)
// QZIEL: dot=>{}. QTREF: n=>{} für Rundumklapse, n(o,hit). QWEG_: beim Abräumen. QANK: bei jeder Ankunft
const qAct=(...a)=>act('we',...a),qNetz=(r,i)=>{const p=peersL().find(p=>p.peer===r.id),a=p&&p.presence.wt;return Array.isArray(a)&&a[0]==='drunten'?a[i+1]:undefined};
const qDa=(x,z,R=60)=>(cam.position.x-QX-x)**2+(cam.position.z-z)**2<R*R,qNah=(x,z,y=P.y)=>hypot(P.x-QX-x,P.z-z)+max(0,abs(P.y-y)-2)*3;
const qBlick=(x,z)=>{const dx=QX+x-P.x,dz=z-P.z,d=hypot(dx,dz);return d<.8||(dx*sin(P.yaw)+dz*cos(P.yaw))/d>.2};
// ───────── Ereignisse: alle 120 s aus der gemeinsamen Uhr, nie zweimal dasselbe hintereinander ─────────
// 0 Emu-Manöver, 1 Schwerkraftausfall, 2 Schafstau, 3 Riesenwelle, 4 Pinguinparade, 5 Grillinspektion
const QEVN=[[50,'Emu-Manöver im Dorf! Bitte an die Wand stellen. Freundlich nicken.'],[40,'Schwerkraftausfall! Das Amt bittet, sich festzuhalten.'],[50,'Schafstau auf der Hauptstrasse! Kegeln erlaubt.'],[45,'Riesenwelle! Der Strand kommt heute ins Dorf.'],[60,'Pinguinparade! Sechs Zwerge, ein Schraubenschlüssel.'],[45,'Grillinspektion! Das Amt prüft die Wurst.']],QEVF=[2,5,0,3,1,4];
let qEvZ=null,qEvN=-1;
/** Läuft gerade Ereignis k? Dann {k,t,d,n}: Sekunden seit Beginn, Dauer, laufende Nummer. Sonst null */
const qEreig=k=>{let a,t,n;if(qEvZ){[a,t]=qEvZ;t=ck()-t;n=-1}else{const c=ck();n=floor(c/120);t=c-n*120;a=QEVF[n%6]}const d=QEVN[a][0];return(k===undefined||k===a)&&t>=0&&t<d?{k:a,t,d,n}:null};
const qEvTest=k=>{qEvZ=k<0?[0,-1e9]:[k,ck()];qEvN=-2};
QTAKT.push(()=>{const e=qEreig();if(e&&e.n!==qEvN&&e.t<8){qEvN=e.n;SFX.gong();toast(QEVN[e.k][1],1)}});
// ═════════ Drunten: die Insel, die richtig hängt. Masse und Prüfung: quelle/plan/australien.md und australien.mjs ═════════
// Örtliche Masse mit Mitte 0/0. Im Spiel liegt sie bei x QX. Modi: 86 Decke, 87 zur Decke oder zum Boden fallen, 88 Känguru, 89 Emu, 90 Surfen, 91 Schraube, 92 Himmelssturz
const QX=6750,QEB=5,QTA=30,QSR=18,QGR=6,QSCH=[110,-120],QSTR=[112,150],QTAF={x:-65,z:-60,b:190,t:100};
// Deckel über der Schlucht: Unterseite QDE.y0 ist der Boden von Oberdrunten
const QDE={x0:-120,x1:-10,z:-60,hb:26,y0:24,y1:30,lx:-65,lz:-60,lr:7},QKIP=[[-104,-60],[-84,-52],[-46,-68],[-26,-60]];
const qRand=(x,z)=>1-hypot(x/212,z/206)+sin(atan2(z,x)*4+1)*.025;
const qHoch=(X,z)=>{const x=X-QX,r=qRand(x,z);if(r<-.02)return max(-20,-1+(r+.02)*70);
 let h=lerp(-1,QEB,sst(-.02,.07,r));const s=1-sst(34,70,hypot((x-QSTR[0])*.75,z-QSTR[1]));h=lerp(h,lerp(-1,2.600,sst(-.03,.24,r)),s);
 const dx=max(0,abs(x-QTAF.x)-QTAF.b/2),dz=max(0,abs(z-QTAF.z)-QTAF.t/2);h=lerp(h,QTA,(1-sst(0,28,hypot(dx,dz)))*sst(0,.1,r));
 if(h>QGR)h=lerp(QGR,h,sst(21,25,abs(z-QDE.z)+sin(x*.13)*.8));
 return lerp(h,QSR,(1-sst(24,54,hypot(x-QSCH[0],z-QSCH[1])))*sst(-.01,.09,r))};
const qLoch=(x,z)=>hypot(x-QDE.lx,z-QDE.lz)<QDE.lr,qUnter=(x,z)=>x>QDE.x0&&x<QDE.x1&&abs(z-QDE.z)<QDE.hb&&!qLoch(x,z);
// Wolke über dem Himmelsloch: Wer hindurchfällt, landet oben drauf
const QWO={x:-65,z:-60,r:9,y:66};
const qBoden_=(X,z,y)=>{const x=X-QX;if(y>QWO.y-2&&hypot(x-QWO.x,z-QWO.z)<QWO.r)return QWO.y;return y>QDE.y1-1.200&&qUnter(x,z)?QDE.y1:qHoch(X,z)};
const QWEG=[[[0,206],[0,124]],[[0,124],[0,34]],[[-50,146],[0,146]],[[0,146],[78,140]],[[0,60],[38,60]],[[16,90],[44,90]],[[0,34],[66,10],[66,-60],[20,-60]],[[20,-60],[-180,-60]],[[66,-15],[84,-15]],[[66,-60],[92,-92]],[[-14,70],[-70,54],[-102,50]],[[-50,132],[-114,124]]];
const qLinie=QWEG.flatMap(w=>w.slice(1).map((b,i)=>[w[i],b]));
let qLM=null;
function*qLand(g){
 const W=qLinie.map(([a,b])=>`w_=min(w_,sg_(q_,vec2(${a.map(v=>v.toFixed(1))}),vec2(${b.map(v=>v.toFixed(1))})));`).join('');
 const M=qLM=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.95}),'drunten',{pars:`float sg_(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));}float bx_(vec2 p,vec4 r){vec2 d=abs(p-r.xy)-r.zw;return max(d.x,d.y);}`,
  color:`vec2 q_=vWP.xz-vec2(${QX.toFixed(1)},0.);float ao_=vColor.r,n1_=fbm(q_*.045),n2_=fbm(q_*.9),sl_=1.-abs(vWN.y),hh_=vWP.y;
  vec3 a_=mix(vec3(.66,.27,.13),vec3(.82,.44,.22),n1_)*(.74+.5*n2_);
  float gr_=smoothstep(.5,.66,fbm(q_*.09+3.))*smoothstep(.35,.6,n2_);a_=mix(a_,vec3(.58,.56,.26)*(.8+.4*n2_),gr_*.75);
  float ri_=fbm(q_*.35+9.);a_*=1.-.3*smoothstep(.05,.0,abs(ri_-.5))*step(hh_,8.);
  float ba_=fbm(vec2(hh_*.9+fbm(q_*.05)*2.5,3.));vec3 fe_=mix(vec3(.44,.17,.10),vec3(.90,.52,.30),smoothstep(.25,.75,ba_))*(.7+.5*n2_);fe_=mix(fe_,vec3(.97,.80,.60),smoothstep(.72,.8,ba_)*.6);
  a_=mix(a_,fe_,smoothstep(.14,.3,sl_+n2_*.08));
  float str_=max(smoothstep(3.5,2.3,hh_+n1_*1.4),smoothstep(4.3,3.5,hh_+n1_*.5)*smoothstep(66.,54.,length((q_-vec2(112.,150.))*vec2(.75,1.))+n1_*8.));vec3 sa_=vec3(.95,.84,.62)*(.88+.18*n2_)*(1.+.05*sin(q_.x*2.+q_.y*3.+n2_*8.));sa_=mix(sa_,vec3(.66,.54,.38),smoothstep(.6,-.1,hh_));a_=mix(a_,sa_,str_);
  float w_=99.;${W}
  float de_=step(vWN.y,-.5);float ks_=smoothstep(2.9,2.3,w_+n2_*.7);a_=mix(a_,vec3(.93,.70,.47)*(.82+.3*n2_)*(1.-.14*smoothstep(.3,.0,abs(w_-1.1)-.1)),ks_*step(sl_,.35)*(1.-str_)*(1.-de_));
  float r_=bx_(q_,vec4(-130.,50.,27.,22.));a_=mix(a_,mix(vec3(.36,.46,.17),vec3(.60,.64,.28),n2_),smoothstep(.6,-.6,r_+n2_*2.)*(1.-ks_)*step(hh_,8.));
  float m_=bx_(q_,vec4(-50.,132.,13.,8.));a_=mix(a_,vec3(.62,.60,.58)*(.86+.22*n2_)*(.93+.07*step(.03,min(fract(q_.x/2.),fract(q_.y/2.)))),smoothstep(.3,-.3,m_));
  if(de_>.5){float lo_=length(q_-vec2(-65.,-60.));float wd_=min(abs(q_.y+60.),abs(lo_-10.));if(lo_<9.9)wd_=min(wd_,abs(lo_-10.));vec3 wi_=mix(vec3(.30,.44,.20),vec3(.52,.60,.28),n2_)*(.8+.4*n1_);vec2 pf_=abs(fract(q_/vec2(1.5,1.))-.5);vec3 ps_=mix(vec3(.42,.36,.33),vec3(.80,.72,.62)*(.8+.3*n2_),smoothstep(.5,.43,max(pf_.x,pf_.y)));a_=mix(wi_,ps_,smoothstep(2.1,1.8,wd_));}
  ${QKIP.map(k=>`{vec2 k_=q_-vec2(${k.map(v=>v.toFixed(1))});float l_=length(k_),s_=step(l_,2.6);if(hh_<7.||de_>.5){vec3 g_=mix(vec3(1.,.80,.12),vec3(.12,.13,.18),step(.5,fract((k_.x+k_.y)*.55))*step(2.05,l_));float pf_=step(abs(k_.x),.28)*step(abs(k_.y+.1),1.1)+step(abs(k_.x)+abs(k_.y-.95),1.05)*step(k_.y,.95)*step(0.,.95-k_.y);g_=mix(g_,vec3(.12,.13,.18),step(.5,pf_)*step(l_,1.9));a_=mix(a_,g_,s_);}}`).join('')}
  diffuseColor.rgb=a_*mix(vec3(.50,.44,.52),vec3(1.),ao_);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*(vec3(.12,.10,.10)+vec3(.30,.27,.24)*step(vWN.y,-.5)+vec3(.10,.08,.07)*step(abs(q_.y+60.),27.)*step(abs(q_.x+65.),58.)*step(vWP.y,24.));`+CAUS});
 const K=6,N=30,S=2.600,O=-K*N*S/2;let n=0;
 for(let a=0;a<K;a++)for(let b=0;b<K;b++){const P_=[],Q=[],C=[],I_=[];let hoch=-99;
  for(let j=0;j<=N;j++){for(let i=0;i<=N;i++){const x=QX+O+(a*N+i)*S,z=O+(b*N+j)*S,h=qHoch(x,z);hoch=max(hoch,h);P_.push(x,h,z);const nx=qHoch(x-1.500,z)-qHoch(x+1.500,z),nz=qHoch(x,z-1.500)-qHoch(x,z+1.500),l=hypot(nx,3,nz);Q.push(nx/l,3/l,nz/l);let o=0;if(h>-3)for(let k=0;k<6;k++){const e=max(0,(qHoch(x+cos(k*PI/3)*8,z+sin(k*PI/3)*8)-h)/8);o+=e/sqrt(1+e*e)}C.push(1-o/6,0,0);if(i<N&&j<N){const q=j*(N+1)+i;I_.push(q,q+N+1,q+1,q+1,q+N+1,q+N+2)}}if(j%5===4)yield n/36*.8}
  n++;if(hoch<-8)continue;const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P_,3));q.setAttribute('normal',new T.Float32BufferAttribute(Q,3));q.setAttribute('color',new T.Float32BufferAttribute(C,3));q.setIndex(I_);const o=new T.Mesh(q,M);o.receiveShadow=true;o.castShadow=hoch>20;g.add(o)}
 // Deckel mit rundem Himmelsloch. Oben Tafelberg, unten Oberdrunten
 {const s=new T.Shape(),L=[];const x0=QDE.x0,x1=QDE.x1,h=QDE.hb;for(let i=0;i<=26;i++)L.push([lerp(x0,x1,i/26),-h]);for(let i=0;i<=14;i++)L.push([x1+(i%14?1.600*sin(i*2.300):0),lerp(-h,h,i/14)]);for(let i=26;i>=0;i--)L.push([lerp(x0,x1,i/26),h]);for(let i=14;i>=0;i--)L.push([x0+(i%14?1.600*sin(i*1.700):0),lerp(-h,h,i/14)]);
  L.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));const l=new T.Path();l.absarc(QDE.lx,0,QDE.lr,0,TAU,true);s.holes.push(l);
  const q=new T.ExtrudeGeometry(s,{depth:QDE.y1-QDE.y0,bevelEnabled:false,curveSegments:30});q.rotateX(PI/2);q.translate(QX,QDE.y1+.02,QDE.z);const c=new Float32Array(q.attributes.position.count*3).fill(1);q.setAttribute('color',new T.BufferAttribute(c,3));q.deleteAttribute('uv');const o=new T.Mesh(q,M);o.receiveShadow=o.castShadow=true;g.add(o)}yield .85;
 // Feste Körper des Deckels, damit niemand durchspringt und die Kamera draussen bleibt
 for(const[a,b,c,d]of[[-120,-72,-86,-34],[-58,-10,-86,-34],[-72,-58,-86,-67],[-72,-58,-53,-34]])addS({t:2,x:QX+(a+b)/2,z:(c+d)/2,hx:(b-a)/2,hz:(d-c)/2,y0:QDE.y0,y1:QDE.y1,c:1,s:0});
 // Wolke
 {const r=rng(66),L=[];for(let i=0;i<26;i++){const a=r()*TAU,d=sqrt(r())*7;L.push([new T.IcosahedronGeometry(1.600+r()*1.800,2),p=>p.y<-.4?'#cfdcf0':'#ffffff',M4(cos(a)*d,-1.700-r()*.8,sin(a)*d,0,0,0,1.300,.62,1.300)])}L.push([cyl(8.600,7.500,.6,26),'#ffffff',M4(0,-.32,0)]);const o=mesh(merge(L),FAB);o.position.set(QX+QWO.x,QWO.y,QWO.z);g.add(o)}yield 1;
}
// ───────── Bewuchs: Eukalyptus, Flaschenbaum, Grasbüschel, Büsche, Steine, Termitenhügel ─────────
const QORT=[['Dorf',0,92,34,66],['Amt',-50,132,28,18],['Bahnhof',38,56,22,16],['Ding',44,90,16,16],['Schafe',-130,50,56,46],['Emu',125,-15,86,70],['Schraube',110,-120,36,36],['Bucht',-124,124,20,16],['Grill',78,146,18,12],['Turm',128,132,16,16]];
const qFrei=(x,z,m=2.500)=>{for(const[,X,Z,b,t]of QORT)if(abs(x-X)<b/2+m&&abs(z-Z)<t/2+m)return false;for(const[a,b]of qLinie){const dx=b[0]-a[0],dz=b[1]-a[1],k=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz),0,1);if(hypot(x-a[0]-dx*k,z-a[1]-dz*k)<3.500+m*.4)return false}return!(x>QDE.x0-4&&x<QDE.x1+4&&abs(z-QDE.z)<25)};
const qLaub=(L,c,s)=>L.map(([x,y,z,q])=>[new T.IcosahedronGeometry(q,1),p=>{const h=sin(p.x*7+s)*sin(p.y*6)*sin(p.z*7+1);return h>.12?c[0]:h<-.2?c[2]:c[1]},M4(x,y,z,0,0,0,1.150,.62,1.150)]);
const QBAUM=[()=>merge([[LIMB([[0,-.6,0],[.3,1.800,.1],[-.1,3.600,.1],[.3,5.400,0]],[.3,.22,.16,.08],8),p=>sin(p.y*5+p.x*9)>.3?'#cbb8a4':'#f1e8dc'],[LIMB([[.1,2.800,.1],[1.200,4.200,.5],[1.900,5,.6]],[.13,.09,.05],6),'#e6dccd'],[LIMB([[0,3.300,0],[-1.200,4.500,-.4],[-1.700,5.100,-.4]],[.12,.08,.05],6),'#e6dccd'],...qLaub([[.3,5.900,0,1.150],[1.900,5.400,.6,1],[-1.700,5.500,-.4,1.050],[.5,5.200,-1.200,.8]],['#9fb48a','#7b9a72','#567a58'],1)]),
 ()=>merge([[LOFT([[-.5,1.200,1.200,0],[.6,1.700,1.700,0],[1.800,1.900,1.900,0],[3,1.100,1.100,0],[3.900,.5,.5,0]],12).rotateX(-PI/2),p=>sin(p.y*8)>.6?'#8a7560':'#b09a80'],...[0,1,2,3].map(i=>[LIMB([[0,3.700,0],[cos(i*1.600)*.8,4.500,sin(i*1.600)*.8]],[.14,.05],5),'#a08a70']),...qLaub([[.7,4.800,.3,.7],[-.7,4.700,.4,.75],[0,5,-.6,.8]],['#a8b45e','#8a9a48','#66782f'],4)]),
 ()=>merge(Array.from({length:9},(_,i)=>[new T.ConeGeometry(.05,.75,3),i%3?'#c9b45c':'#9a9a48',M4(cos(i*2.400)*.16,.3,sin(i*2.400)*.16,sin(i*2.400)*.5,0,-cos(i*2.400)*.5)])),
 ()=>merge(qLaub([[0,.35,0,.7],[.6,.3,.2,.5],[-.5,.28,-.2,.52]],['#a8b070','#7f9058','#5d7040'],3)),
 ()=>merge([[new T.IcosahedronGeometry(.8,1),p=>p.y>.3?'#d88a5a':'#a8542f',M4(0,.2,0,0,0,0,1.200,.8,1)]]),
 ()=>merge([[LOFT([[-.4,1,1.100,0],[.6,.9,.8,.05],[1.600,.62,.6,-.05],[2.500,.2,.2,.05]],9).rotateX(-PI/2),p=>sin(p.y*9+p.x*7)>.2?'#c96a3a':'#a84e28'],[LOFT([[-.4,.6,.6,0],[.8,.45,.4,0],[1.500,.12,.12,0]],8).rotateX(-PI/2),'#b85a30',M4(.6,0,.2)]])];
function*qPflanzen(g){const r=rng(6750),L=[[],[],[],[],[],[]];let v=0;
 while(v++<2600&&L.reduce((a,l)=>a+l.length,0)<760){const a=r()*TAU,d=sqrt(r())*203,x=cos(a)*d,z=sin(a)*d,h=qHoch(QX+x,z);if(v%150===0)yield .1;if(h<3||!qFrei(x,z))continue;const s=abs(qHoch(QX+x+1.500,z)-h)/1.500+abs(qHoch(QX+x,z+1.500)-h)/1.500;if(s>.6)continue;const q=r(),k=q<.5?2:q<.66?3:q<.74?4:q<.79?5:q<.83?1:0;
  L[k].push({x:QX+x,z,s:k===2?1+r()*.9:k===4?.5+r()*1.400:.8+r()*.6,w:r()*6});if(k<2||k===5)addS({t:1,x:QX+x,z,r:k===1?.95:k===5?.8:.4,y0:h-1,y1:h+(k===5?2.200:3.600),th:1})}
 for(let k=0;k<6;k++){const q=QBAUM[k]();yield .2+k*.12;const F=new Map(),m=new T.Matrix4();for(const p of L[k]){const f=floor((p.x-QX)/80)+','+floor(p.z/80);(F.get(f)||F.set(f,[]).get(f)).push(p)}
  for(const l of F.values()){const o=new T.InstancedMesh(q,FAB,l.length);o.castShadow=k<2||k===5;o.receiveShadow=true;l.forEach((p,i)=>o.setMatrixAt(i,m.copy(M4(p.x,qHoch(p.x,p.z)-.1,p.z,0,p.w,0,p.s))));o.computeBoundingSphere();g.add(o)}yield .28+k*.12}
}
// ───────── Baustoff: Holz auf Braun, Wellblech auf Schrägen, Putz sonst. Alles im Shader ─────────
let qM=null;
const qMat=()=>qM=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.8}),'drubau',{color:`vec3 p_=vWP;float hz_=smoothstep(.06,.18,vColor.r-vColor.b)*step(max(max(vColor.r,vColor.g),vColor.b),1.),ob_=abs(vWN.y);
 float u_=abs(vWN.x)>.6?p_.z:p_.x;float ma_=fbm(vec2(u_*1.2,p_.y*6.))*.6+vn(vec2(u_*2.,p_.y*24.))*.4;float br_=smoothstep(.0,.06,abs(fract(p_.y*2.6)-.5)-.44)*step(ob_,.5);
 vec3 h_=diffuseColor.rgb*(.74+.46*ma_)*(1.-.34*br_);vec3 w_=diffuseColor.rgb*(.86+.2*fbm(p_.xz*1.3+p_.y*1.7));
 w_=mix(w_,w_*vec3(1.05,.72,.52),smoothstep(1.4,0.,p_.y-5.)*step(4.5,p_.y)*(.4+.6*fbm(p_.xz*2.)));diffuseColor.rgb=mix(w_,h_,hz_);
 if(ob_>.3&&ob_<.97&&vColor.g>.0){float q_=abs(vWN.x)>abs(vWN.z)?p_.z:p_.x;float z_=.5+.5*sin(q_*16.);diffuseColor.rgb*=.66+.42*z_;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.22,.10),smoothstep(.52,.8,fbm(p_.xz*.7+3.))*.55);}`,
 emis:`totalEmissiveRadiance+=diffuseColor.rgb*(vec3(.15,.125,.11)+vec3(.20,.17,.15)*step(12.,vWP.y)*step(vWP.y,24.3));`+CAUS});
const qAt={k:null,x:null,X:0,Y:0,H:0,Z:{},l:[],m:null};
const QSFO='"Lilita One",sans-serif';
function qFeld(n,w,h,fn){const A=qAt,N=2048;if(A.X+w+4>N){A.X=0;A.Y+=A.H+4;A.H=0}A.H=max(A.H,h);if(A.Y+h+4>N)throw Error('Atlas voll bei '+n);const x=A.x;x.save();x.translate(A.X+2,A.Y+2);x.beginPath();x.rect(0,0,w,h);x.clip();fn(x,w,h);x.restore();A.Z[n]=[(A.X+2)/N,1-(A.Y+2)/N,(A.X+2+w)/N,1-(A.Y+2+h)/N];A.X+=w+4}
const qSchild=(n,t,w,h,bg,fg,g=.62,rand)=>qFeld(n,w,h,x=>{x.fillStyle=bg;x.fillRect(0,0,w,h);if(rand){x.strokeStyle=rand;x.lineWidth=h*.07;x.strokeRect(h*.06,h*.06,w-h*.12,h-h*.12)}x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';const l=[t].flat();l.forEach((s,i)=>{x.font=round(h*g/l.length)+'px '+QSFO;x.fillText(s,w/2,h*(i+.54)/l.length,w*.93)})}),
 qHochS=(n,t,w,h,bg,fg)=>qFeld(n,w,h,x=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';const q=min(w*.78,h/t.length*.86);x.font=round(q)+'px '+QSFO;[...t].forEach((c,i)=>x.fillText(c,w/2,h*(i+.55)/t.length))});
// Bild an die Wand: örtliche Masse der ganzen Insel, y absolut, ry wie bei textP
const qBild=(n,x,y,z,ry,w,h)=>{if(!qAt.Z[n])throw Error('Bild fehlt: '+n);const c=cos(ry)*w/2,s=sin(ry)*w/2;qAt.l.push([n,[[x-c,y+h/2,z+s],[x+c,y+h/2,z-s],[x-c,y-h/2,z+s],[x+c,y-h/2,z-s]],[sin(ry),0,cos(ry)]])},
 qBoden=(n,x,y,z,ry,w,d)=>{const c=cos(ry),s=sin(ry),p=(u,v)=>[x+u*c+v*s,y,z-u*s+v*c];qAt.l.push([n,[p(-w/2,-d/2),p(w/2,-d/2),p(-w/2,d/2),p(w/2,d/2)],[0,1,0]])};
const qAlt=()=>{const A=qAt,P_=[],N_=[],U_=[],I_=[];for(const[n,p,o]of A.l){const[u0,v0,u1,v1]=A.Z[n],i=P_.length/3;p.forEach((q,j)=>{P_.push(QX+q[0]+o[0]*.03,q[1]+o[1]*.03,q[2]+o[2]*.03);N_.push(...o);U_.push(j%2?u1:u0,j<2?v0:v1)});I_.push(i,i+2,i+1,i+1,i+2,i+3)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P_,3));g.setAttribute('normal',new T.Float32BufferAttribute(N_,3));g.setAttribute('uv',new T.Float32BufferAttribute(U_,2));g.setIndex(I_);return g};
// Material des Atlas. Schon beim Bauen benutzbar; erst der Aufruf mit fertig=1 am Schluss verkleinert das Bild fürs Handy
function qAtMat(fertig){const A=qAt,N=2048;if(!A.m){const tx=new T.CanvasTexture(A.k);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;A.m=patch(new T.MeshStandardMaterial({map:tx,alphaTest:.4,roughness:.85,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),'drubild',{emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(.30,.27,.25);`})}
 if(fertig&&matchMedia('(pointer:coarse)').matches){const q=document.createElement('canvas');q.width=q.height=N/2;q.getContext('2d').drawImage(A.k,0,0,N/2,N/2);A.m.map.image=q;A.m.map.needsUpdate=true}return A.m}

function*qAtlas(){const N=2048,k=qAt.k=document.createElement('canvas');k.width=k.height=N;qAt.x=k.getContext('2d');Object.assign(qAt,{X:0,Y:0,H:0,Z:{},l:[]});
 qSchild('ter',['DRUNTEN','International. Bitte Helm auf.'],520,120,'#d8642e','#fff',.8);qSchild('steg','Klaps Air: Heimflug jederzeit',420,64,'#d8322f','#fff',.6);qSchild('stz','STEMPEL',170,60,'#fff6ea','#d8322f',.72);
 qFeld('fen',120,120,x=>{x.fillStyle='#5a3f2b';x.fillRect(0,0,120,120);x.fillStyle='#ffe9b8';x.fillRect(8,8,104,104);x.fillStyle='rgba(90,60,40,.2)';x.beginPath();x.ellipse(74,90,20,38,0,0,TAU);x.fill();x.fillStyle='#5a3f2b';x.fillRect(57,0,6,120);x.fillRect(0,57,120,6)});
 qFeld('tuer',120,200,x=>{x.fillStyle='#4a3226';x.fillRect(0,0,120,200);x.fillStyle='#2f7d5b';x.fillRect(8,8,104,192);x.fillStyle='rgba(0,0,0,.22)';for(const[a,b]of[[18,20],[66,20],[18,110],[66,110]])x.fillRect(a,b,36,76);x.fillStyle='#ffc22e';x.beginPath();x.arc(102,108,6,0,TAU);x.fill()});yield 0;
 for(let i=0;i<QATL.length;i++){yield*QATL[i]();yield (i+1)/QATL.length}}
// ───────── Bauteile: vor dem Aufruf kFrame(QX+x,y,z,w) setzen, in bau(()=>{…},qM,g) ─────────
const QFA={w:'#f4e7cf',h:'#7a5236',b:'#c8d2da',r:'#d8642e',g:'#6f8f7a',s:'#b9a489'};
// Haus auf Stelzen mit Blechdach und Veranda nach +z. w × d Grundfläche, h Wandhöhe. auf=−1: hängt kopfüber (nur Oberdrunten)
const qHaus=(w,d,h,c=QFA.w,dc=QFA.b)=>{for(const a of[-1,1])for(const b of[-1,0,1])kBox(a*(w/2-.4),-.5,b*(d/2-.4),.4,1,.4,QFA.h,1);kBox(0,.4,.9,w+.2,.2,d+2,QFA.h,1);kBox(0,.6,0,w,h,d,c,1);kP('pri',M4(0,.6+h,.1,0,0,0,w+1.200,h*.42,d+.8),dc,.1);
 kP('box',M4(0,.6+h-.25,d/2+1.150,.16,0,0,w+.6,.1,2.200),dc);for(const a of[-1,1])kBox(a*(w/2-.1),.6,d/2+1.800,.16,h-.45,.16,QFA.h,0);for(const a of[-1,1])kBox(a*w*.33,1.250,d/2+1.800,w*.3,.09,.09,QFA.h,0);kRamp(0,d/2+2.800,1.800,1.900,.6,0,QFA.h)};
QBAU.push(function*(g){ // Steg
 bau(()=>{kFrame(QX,2.200,216,0);kBox(0,-.4,.5,12,.4,31,'#9a724a',1);for(let i=0;i<10;i++)kBox(0,.0,-14+i*3.200,12,.02,.08,'#5a3f2b',0);for(let i=0;i<5;i++)for(const s of[-1,1])kCyl(s*5.600,-9,-12+i*6.500,.28,9.800+(i===4?.6:0),'#5a3f2b',8);kRamp(0,-19,8,9,2.700,0,'#9a724a');
  // Rettungsringe hängen am Geländer nach oben. Man gewöhnt sich daran
  for(const s of[-1,1])for(let i=0;i<4;i++){kBox(s*5.600,.02,-9+i*7,.16,1.500,.16,QFA.h,0);kP('tor 20 .22',M4(s*5.600,2.100,-9+i*7,0,s*PI/2,0,.42),i%2?'#fff6ea':'#d8322f')}},qM,g);
 qBild('ter',0,7.100,200.700,0,8.400,1.950);qBild('ter',0,7.100,200.600,PI,8.400,1.950);qBild('steg',4.200,4.100,231.400,PI,3.600,.56);qBild('steg',4.200,4.100,231.300,0,3.600,.56);
 bau(()=>{kFrame(QX,4.900,200.650,0);for(const s of[-1,1])kBox(s*4.600,-1,0,.4,4.700,.4,QFA.h,1);kBox(0,3.250,0,10.400,.36,.5,QFA.r,0);kFrame(QX+4.200,2.200,231.350,0);for(const s of[-1,1])kBox(s*1.700,0,0,.12,2.200,.08,QFA.h,0)},qM,g);yield 1});
// Heimflug: Das Flugzeug liegt am Kopf des Stegs
let qJet=null;QBAU.push(function*(g){qJet=feJet();qJet.position.set(QX,.55,238);qJet.rotation.y=PI/2;g.add(qJet);yield 1});QWEG_.push(()=>{qJet=null});
QTAKT.push(dt=>{if(!qJet)return;const c=ck()-FEF.t,e=FEF.hin<0&&FZL[FEF.z]==='drunten'?c-FEF.d:-1;let x=0,y=.55+sin(now*1.200)*.08;if(e>0&&e<20){x=e*e*2.600;y=.55+max(0,e-4)**2*.6}qJet.position.set(QX+x,y,238);qJet.rotation.set(0,PI/2,0);qJet.visible=e<14||e>=20});
QCTX.push(()=>P.mode<2&&qNah(0,229,2.200)<5.500?{l:'Heimfliegen',f:()=>feEin(-1,'drunten')}:null);
// ───────── Stempeltische: qTisch(i,x,y,z,w) beim Bauen. Klapsen stempelt ─────────
const QTI=[];
function qTisch(i,x,y,z,w){kFrame(QX+x,y,z,w);kBox(0,0,0,1.300,.9,.8,QFA.h,1);kBox(0,.9,0,1.400,.07,.9,'#fff6ea',0);kCyl(.25,.97,0,.11,.26,'#d8322f',10);kP('sph 10 8',M4(.25,1.280,0,0,0,0,.13),QFA.h);qBild('stz',x+sin(w)*.44,y+.55,z+cos(w)*.44,w,1.100,.4);QTI.push([i,x,y,z])}
QKLAPS.push((x,z)=>{for(const[i,a,y,b]of QTI)if(hypot(a-x,b-z)<1.900&&abs(P.y-y)<1.600&&qBlick(a,b)){puff(QX+a,y+1,b,8,1.500,2);setBebe(.12);passStempel(i,'drunten');return true}return false});
QWEG_.push(()=>{QTI.length=0});
QBAU.push(function*(g){bau(()=>qTisch(0,-3.800,2.200,211,PI/2),qM,g);yield 1});
// ═════════ Die Leute von Drunten: ein Motor für alle Dateien. Wer Leute hat, trägt sie in QROH, QTR und QSA ein ═════════
// QTR: Trachten, je ()=>[Jacke, Beine, Akzent, Haut 0–5, Haar 0–5, Zubehör[], {lang,schuh,jo}, Handschuhe?]. qTracht(f) gibt die Nummer zurück
// QROH: {v, k, x, z, y, yaw, w}: v Tracht, k Satzgruppe, w Haltung wie bei menge (sit, uh, up, wink, zeig, buch, tuck, hark, lie, ess, lach …)
//   dazu name (dann mit E ansprechbar), sc Grösse, sitzt:1 (dreht sich nicht um), kopf:1 (steht an der Decke), p:[[x,z],…] und sp für einen Weg hin und her, kr:[x,z,r] für Kinder im Kreis
// QSA[k]=[[einfach so …],[nach einem Klaps …]]. QREDE[k]=o=>true: eigenes Gespräch, sonst Satz aus QSA. qWart: Liste von ()=>k, wer ein Kapitel hat und winkt
const QTR=[],QROH=[],QLEUT=[],QREDE={},qWart=[];let QLM=null;
const qTracht=f=>QTR.push(f)-1;
// Helme trägt hier fast jeder
const qHelm=c=>[[new T.SphereGeometry(.275,18,10,0,TAU,0,PI*.5),c,M4(0,1.840,-.02)],[cyl(.33,.33,.025,20),c,M4(0,1.850,.02)],[RBX(.05,.03,.5),'#fff',M4(0,2.100,-.02)]],
 qHutK=c=>[[LOFT([[0,.95,.95,0],[.03,.9,.9,0],[.05,.5,.5,0],[.24,.42,.42,0],[.28,.24,.24,0]],20).rotateX(-PI/2),p=>p.y>.05&&p.y<.11?'#4a3226':c,M4(0,1.920,-.02)]],
 qSack=c=>[[RBX(.46,.56,.26),c,M4(0,1.200,-.36)],[RBX(.5,.12,.14),'#c9ccd6',M4(0,1.540,-.36)]];
const QT={ // Grundtrachten für alle
 dorf1:qTracht(()=>['#c9b27a','#6b5a3a','#d8642e',0,1,qHutK('#b98a4e'),{schuh:'#5a3a24'}]),dorf2:qTracht(()=>['#6f8fb8','#4a4a5a','#ffc22e',3,4,qHelm('#ffc22e'),{schuh:'#5a3a24'}]),
 dorf3:qTracht(()=>['#d8642e','#c9b27a','#fff6ea',4,3,qHelm('#d8322f'),{lang:1,schuh:'#6b4a30'}]),reis1:qTracht(()=>['#1fae9a','#c9b8a0','#ffb81c',1,2,[...qSack('#d8322f'),...qHutK('#e6cf94')]]),
 reis2:qTracht(()=>['#ff8a5a','#33406e','#1f8fd6',2,5,[...qSack('#2f5fa8'),...qHelm('#fff6ea')],{lang:1}]),amt:qTracht(()=>['#5d6f8c','#30364d','#ffc22e',0,1,[...qHelm('#c8d2da'),[RBX(.05,.36,.02),'#ffc22e',M4(0,1.200,.3)]]]),
 strand:qTracht(()=>['#1f8fd6','#ffb81c','#fff',3,3,[[cyl(.25,.26,.1,16),'#d8322f',M4(0,1.980,-.02)]],{schuh:'#e7c7a4'}]),kind:qTracht(()=>['#ffc22e','#2f5fa8','#d8322f',4,2,qHelm('#1fae9a'),{schuh:'#d8322f'}])};
const QSA={
 geh:[['Schöner Tag. Er hängt noch.','Haben Sie einen Helm? Nein? Mutig.','Mein Kaffee ist gestern gegangen. Nach oben.','Drunten ist es am schönsten. Man fällt immer weich. Fast.'],['Ich bin gefallen! In die richtige Richtung!','Dafür trage ich den Helm!','Nicht schon wieder seitwärts!']],
 reis:[['Ich wollte ans andere Ende der Welt. Es hat ein Gate.','Mein Reiseführer liegt verkehrt herum. Oder ich.','Mir steigt alles in den Kopf.'],['Fünf Sterne! Ich sehe sie alle!','Steht das im Reiseführer?']],
 kind:[['Nochmals!','Ich kann schon kopfüber!'],['Juhuu!','High Five!','Nochmals!']]};
const qSag=(o,t,d)=>sag_(o.kopf?o.mu:o,t,d);
function qlWeg(o,t){const L=o.L,p=2.500,T_=2*(L/o.sp+p),q=((t-(o.ab||0)*1.300)%T_+T_)%T_,h=T_/2,hin=q<h,u=min(L,(hin?q:q-h)*o.sp),st=u>=L,s=hin?u:L-u;let i=0;while(i<o.S.length-2&&o.S[i+1]<=s)i++;const a=o.p[i],b=o.p[i+1],f=clamp((s-o.S[i])/(o.S[i+1]-o.S[i]),0,1),w=atan2(b[0]-a[0],b[1]-a[1])+(hin?0:PI),l=o.l??1.150;
 o.sx=lerp(a[0],b[0],f)-cos(w)*l+(o.hx||0);o.sz=lerp(a[1],b[1],f)+sin(w)*l;o.sw=w;o.ss=st?0:o.sp}
const qlFrei=o=>now-o.fl>3.600&&!(o.weg>now);
/** Lokal umwerfen: dx/dz Richtung (Länge 1), d Weite. Alle stehen danach auf und gehen zurück an ihren Platz */
function qlFall(o,dx,dz,d=6){const x=o.x,z=o.z;o.fl=now;o.ox=o.oz=0;o.fx=x;o.fz=z;o.fy=o.y;o.gy=o.y;o.st=o.i%4;for(let q=d;q>.3;q-=.8){const X=x+dx*q,Z=z+dz*q;if(o.kopf){if(qUnter(X-QX,Z)&&!qObenZu(X-QX,Z,.4)){o.ox=dx*q;o.oz=dz*q;break}continue}const h=gl(X,Z,o.y+.4);if(h>.6&&!aIn(X,h+.9,Z,.35)){o.ox=dx*q;o.oz=dz*q;o.gy=h;break}}}
/** Umwerfen für alle Mitspieler. o aus QLEUT */
function qLeutWirf(o,dx,dz){const l=hypot(dx,dz)||1;qAct(o.k==='kind'?'qlh':'qlk',o.i,r2(dx/l),r2(dz/l))}
QEV.qlk=(by,my,i,dx,dz)=>{const o=QLEUT[num(i,0,999)|0];if(!o||!qlFrei(o))return;dx=num(dx,-1,1);dz=num(dz,-1,1);qlFall(o,dx,dz);sfxAt('slap',o.x,o.z,40);sfxAt('squawk',o.x,o.z,50);puff(o.x,o.y+(o.kopf?-1.300:1.300),o.z,12,3,3);setTimeout(()=>{if(QLM)qSag(o,pick((QSA[o.k]||QSA.geh)[1]))},2500);if(my){gain(5);inc('drleut');kette('Drunten')}};
QEV.qlh=(by,my,i)=>{const o=QLEUT[num(i,0,999)|0];if(!o||now-(o.hf||-9)<1.200)return;o.hf=now;sfxAt('klatsch',o.x,o.z,40);sfxAt('juhu',o.x,o.z,40);confetti(o.x,o.y+1.600,o.z,14);qSag(o,pick(QSA.kind[1]),1.900);if(my){gain(6);inc('drfive')}};
const qlNah=(R,f)=>{let b=null,m=R;for(const o of QLEUT){if(o.weg>now||abs(o.y-P.y)>1.900||f&&!f(o))continue;const dx=o.x-P.x,dz=o.z-P.z,d=hypot(dx,dz);if(d<m&&(d<1||(dx*sin(P.yaw)+dz*cos(P.yaw))/d>.15)){m=d;b=o}}return b};
const qlBlick=o=>{P.yaw=atan2(o.x-P.x,o.z-P.z);o.red=now+6};
function qlRede(o){qlBlick(o);SFX.murmel();if(QREDE[o.k]?.(o))return;if(o.name)rede(o.name,[pick((QSA[o.k]||QSA.geh)[0])]);else qSag(o,pick((QSA[o.k]||QSA.geh)[0]))}
QCTX.push(()=>{const o=qlNah(2.700,o=>o.name&&qlFrei(o));return o?{l:'Mit '+o.name+' reden',k:o.i,f:()=>qlRede(o)}:null});
const qlSpaet=()=>{const o=qlNah(1.500,o=>!o.name&&qlFrei(o));return o?{l:o.k==='kind'?'High Five':'Ansprechen',k:o.i,f:()=>o.k==='kind'?qAct('qlh',o.i):qlRede(o)}:null};
const qlKlaps=()=>{const o=qlNah(2.500,qlFrei);if(!o)return false;qLeutWirf(o,(o.x-P.x)*.6+sin(P.yaw)*.5,(o.z-P.z)*.6+cos(P.yaw)*.5);return true};
QTREF.push(n=>{for(const o of QLEUT)if(qlFrei(o)&&o.k!=='kind')n(o,(a,b)=>qLeutWirf(o,a,b))});
QBAU.push(function*(g){QLEUT.length=0;const V=[];for(let i=0;i<QTR.length;i++){const[C,B,K,h,H_,ex,o={},hs]=QTR[i](),q=HBAS(C,B,K,HAUT[h],HAAR[H_],o);yield i/QTR.length*.9;V.push({b:merge([...q.b,...q.f,...q.h,...ex]),a:hs?HBAS(C,hs,K,HAUT[h],HAAR[H_],o).arm:q.arm,l:q.leg,l1:q.l1,l2:q.l2,f:mGrob(C,B,HAUT[h],HAAR[H_])});yield i/QTR.length*.9}
 const Z=QTR.map((_,v)=>QROH.filter(o=>o.v===v).length);QLM=menge(g,V,max(4,...Z)+1);
 QROH.forEach((q,i)=>{const o={i,fl:-99,weg:0,ph:i*1.700%9,sp:0,sc:1,ox:0,oz:0,w:{},...q};if(o.p){o.S=[0];for(let j=1;j<o.p.length;j++)o.S.push(o.S[j-1]+hypot(o.p[j][0]-o.p[j-1][0],o.p[j][1]-o.p[j-1][1]));o.L=o.S[o.S.length-1];o.sx=o.p[0][0];o.sz=o.p[0][1]}else if(!o.kr){o.sx=o.x;o.sz=o.z;o.sw=o.yaw||0;o.ss=0;o.sy=o.kopf?QDE.y0-(o.y||0):o.y}
  o.x=QX+(o.sx||0);o.z=o.sz||0;o.y=o.sy??gl(o.x,o.z,20);if(o.kopf){o.sy??=QDE.y0;o.mu={get x(){return o.x},get y(){return o.y-3.600},get z(){return o.z}}}QLEUT.push(o)});QCTX.push(qlSpaet);QKLAPS.push(qlKlaps);yield 1});
QWEG_.push(()=>{QLM=null;QLEUT.length=0});
/** Schwebt gerade alles? Dann Höhe für Dinge und Leute: qSchweb(i) */
const qSchweb=i=>{const e=qEreig(1);return e?sst(0,4,e.t)*(1-sst(e.d-3,e.d,e.t))*(1.600+1.200*sin(now*.7+i*2.300)):0};
QTAKT.push(dt=>{if(!QLM)return;const t=ck(),W=new Set(qWart.map(f=>f()).filter(Boolean));QLM.neu();
 for(const o of QLEUT){
  if(o.p)qlWeg(o,t);else if(o.kr){const a=t*o.sp/o.kr[2]+(o.ph0||0),R=o.kr[2]+.7*sin(a*3+o.i);o.sx=o.kr[0]+cos(a)*R;o.sz=o.kr[1]+sin(a)*R;o.sw=atan2(-sin(a),cos(a));o.ss=o.sp}
  const w={...o.w},q=now-o.fl;let x=QX+o.sx,z=o.sz,yaw=o.sw,sp=o.ss,gy=0,m=null;const da=(x-cam.position.x)**2+(z-cam.position.z)**2<32400,sy=o.sy??(da?gl(x,z,qHoch(x,z)+.6):o.y);let y=sy;if(o.weg>now){o.x=x;o.z=z;o.y=y;continue}
  if(q<2.900){const k=min(1,q/1.350);x=o.fx+o.ox*k;z=o.fz+o.oz*k;y=lerp(o.fy,o.gy,k);yaw=o.yaw;w.sit=w.hark=w.zeig=w.buch=w.ess=w.tuck=w.wink=w.up=0;w.panik=k<1;sp=0;
   if(o.st===1){gy=sin(k*PI)*1.400;m=M4(0,0,0,0,sst(0,1,k)*TAU*6,.18*sin(q*16)*(1-k))}else if(o.st===2){gy=abs(sin(k*PI*3))*(1-k)*4;m=M4(0,.9,0,q*7*(1-k*.2)).multiply(M4(0,-.9,0))}else if(o.st===3){gy=sin(k*PI)*6;m=M4(0,.9,0,0,0,k*TAU*2).multiply(M4(0,-.9,0))}else{gy=sin(k*PI)*2.800;m=M4(0,.9,0,-k*TAU*2).multiply(M4(0,-.9,0))}
   if(k>=1&&o.st!==1){const l=1-sst(2.200,2.850,q);m=M4(0,.22*l,0,-PI/2*l);w.panik=q<1.900}if(k>=1&&!o.auf){o.auf=1;sfxAt('dumpf',x,z,40);puff(x,y+(o.kopf?-.2:.2),z,8,2,1)}
  }else{o.auf=0;const d=hypot(o.ox,o.oz);if(d>.05){const s=min(d,(3.200+o.ss)*dt);o.ox-=o.ox/d*s;o.oz-=o.oz/d*s;x+=o.ox;z+=o.oz;yaw=atan2(-o.ox,-o.oz);sp=3;y=o.kopf?QDE.y0:gl(x,z,max(sy,o.y)+.3);w.sit=w.hark=w.buch=w.ess=w.up=0}else o.ox=o.oz=0;
   if(o.hf&&now-o.hf<.9){gy=sin((now-o.hf)/.9*PI)*.9;w.up=1}const d2=(P.x-x)**2+(P.z-z)**2;if(!o.sitzt&&!o.kr&&!hypot(o.ox,o.oz)&&(o.name&&!o.p&&d2<30||o.red>now)&&abs(P.y-y)<2){yaw=atan2(P.x-x,P.z-z);if(W.has(o.k))w.wink=1}
   if(o.haltung)Object.assign(w,o.haltung);const s=o.kopf?0:qSchweb(o.i);if(s>.05){gy+=s;w.sit=0;w.panik=1;sp=0;m=M4(0,.9,0,sin(now*.6+o.i)*.7,0,sin(now*.5+o.i*2)*.9).multiply(M4(0,-.9,0))}}
  if(q>=2.900&&!o.kr){const a=adiff(yaw,o.yaw??yaw);yaw=(o.yaw??yaw)+a*min(1,dt*8)}
  o.x=x;o.y=y;o.z=z;o.yaw=yaw;if(o.kopf){gy=-gy;const u=M4(0,0,0,0,0,PI);m=m?u.multiply(m):u}if(m)w.m=m;if(da&&!o.aus)QLM.put(o.v,{x,y,z,yaw,ph:o.ph,sp,sc:o.sc},{...w,gy})}
 QLM.fertig()});
// Ein paar Leute, die einfach da sind. Alle übrigen bringt mit, wer den Ort baut
QROH.push({v:QT.amt,k:'zoll',name:'Zollbeamtin',x:-3.900,z:213.500,y:2.200,yaw:PI/2,w:{}},{v:QT.reis1,k:'reis',x:3.300,z:215,y:2.200,yaw:-PI/2,w:{zeig:1}},{v:QT.reis2,k:'reis',x:-3.200,z:221,y:2.200,yaw:2.400,w:{buch:1}},
 {v:QT.dorf1,k:'geh',p:[[0,196],[0,152],[0,128]],sp:1.600},{v:QT.reis1,k:'reis',p:[[0,58],[0,34],[66,10],[66,-52]],sp:1.700,ab:20},{v:QT.dorf2,k:'geh',p:[[-14,70],[-70,54],[-100,50]],sp:1.500},{v:QT.dorf3,k:'geh',p:[[0,146],[74,140]],sp:1.400,ab:9});
QSA.zoll=[['Etwas zu verzollen? Obst? Pinguine? Sie selbst?','Willkommen auf Drunten. Oben ist dort, wo der Helm ist.','Der Heimflug liegt am Ende des Stegs. Er fällt selten aus. Er fällt eher hinauf.'],['Das war KEINE Zollerklärung!','Beschlagnahmt! Ich mich!']];
// ═════════ Kopfüber: Kippstellen, Laufen an der Decke, Himmelssturz, Oberdrunten mit Pub ═════════
// Modus 86: P.y ist die Fusshöhe an der Decke, also höchstens QDE.y0. Modus 87: fällt nach oben (P.kr=1) oder nach unten (P.kr=-1). 92: in den Himmel
const QOB=[];                                                            // Häuser an der Decke: {x,z,b,t,h}, örtlich. Halten Leute und Spieler auf
const qObenZu=(x,z,r)=>QOB.some(o=>abs(x-o.x)<o.b/2+r&&abs(z-o.z)<o.t/2+r),qKipp=(x,z)=>QKIP.some(([a,b])=>hypot(x-a,z-b)<2.500);
const qSeite=(x,z)=>abs(z-QDE.z)<20.200;
let qkT=0,qkZ=0;                                                          // wie lange man schon auf der Kippstelle steht, wann wieder erlaubt
function qHinauf(){P.mode=87;P.kr=1;P.vy=1;P.vx*=.4;P.vz*=.4;P.pitch=P.roll=0;SFX.drkipp();inc('drdecke');if((S.s.drdecke|0)<3)toast('Oben ist jetzt unten. Kippstelle an der Decke: zurück',1)}
QTAKT.push(dt=>{const x=P.x-QX,z=P.z;
 if(P.mode===0&&P.y<8&&qKipp(x,z)&&now>qkZ){qkT+=dt;if(qkT>.3){qkT=0;qHinauf()}}else if(P.mode!==86)qkT=0;
 // Fähigkeit Kopfüber unter dem Deckel: Wer die Decke erreicht, bleibt oben
 if(P.mode===4&&P.kf>now&&P.vy>0&&P.y>QDE.y0-1.900&&P.y<QDE.y0&&qUnter(x,z)&&qSeite(x,z)){P.kf=0;P.mode=86;P.y=QDE.y0;P.vy=0;inc('drdecke')}});
QMODI[86]=(dt,wx,wz,mv,wy)=>{P.kz=now+.1;const x0=P.x,z0=P.z,v=(3.700+stage()*.35)*(1+rk('fuss')*.12)*boost()*mv;P.vx=lerp(P.vx,wx*v,1-exp(-dt*9));P.vz=lerp(P.vz,wz*v,1-exp(-dt*9));if(mv)P.yaw+=adiff(wy,P.yaw)*min(1,dt*10);
 const f=(X,Z)=>qSeite(X-QX,Z)&&!(qObenZu(X-QX,Z,.42)&&!qObenZu(P.x-QX,P.z,.42)),X=P.x+P.vx*dt,Z=P.z+P.vz*dt;if(f(X,Z)){P.x=X;P.z=Z}else if(f(X,P.z))P.x=X;else if(f(P.x,Z))P.z=Z;P.sp=hypot(P.x-x0,P.z-z0)/max(dt,.001);
 if(!qSeite(P.x-QX,P.z))P.z=QDE.z+sign(P.z-QDE.z)*20.100;P.pitch=P.roll=0;
 if(P.y<QDE.y0-.01||P.vy<0){P.vy+=17*dt;P.y+=P.vy*dt;if(P.y>=QDE.y0){P.y=QDE.y0;P.vy=0;puff(P.x,P.y-.1,P.z,4,1.500,1)}}else P.y=QDE.y0;
 if(I.jp&&P.y>=QDE.y0-.01){P.vy=-6.200;P.y-=.05;SFX.jump()}
 const x=P.x-QX,z=P.z;if(!qUnter(x,z)){const l=qLoch(x,z)||hypot(x-QDE.lx,z-QDE.lz)<QDE.lr+1;P.mode=92;P.hi={t:0,l};P.vy=5;SFX.squawk();SFX.drkipp();inc('drhimmel');return}
 if(qKipp(x,z)&&P.y>=QDE.y0-.01){if(now>qkZ)qkT+=dt;if(qkT>.35){qkT=0;P.mode=87;P.kr=-1;P.vy=-1;SFX.drkippab()}}else{qkT=0;if(!qKipp(x,z))qkZ=min(qkZ,now)}};
QKAM[86]=()=>6.400;QKLM[86]=()=>{if(!qErst(QKLAPS,P.x-QX,P.z))buKl()};
QMODI[87]=(dt,wx,wz,mv)=>{const d=P.kr||1,k=1-exp(-dt*2);if(d>0)P.kz=now+.1;P.vx=lerp(P.vx,wx*mv*2,k);P.vz=lerp(P.vz,wz*mv*2,k);P.x+=P.vx*dt;P.z=clamp(P.z+P.vz*dt,QDE.z-19,QDE.z+19);P.vy=clamp(P.vy+d*17*dt,-20,20);P.y+=P.vy*dt;P.pitch=0;P.sp=abs(P.vy);if(Math.random()<.4)puff(P.x,P.y+.6,P.z,1,1,1);
 if(d>0&&P.y>=QDE.y0){if(!qUnter(P.x-QX,P.z)){P.mode=92;P.hi={t:0,l:qLoch(P.x-QX,P.z)};return}P.y=QDE.y0;P.vy=0;P.mode=86;qkZ=now+1.800;SFX.dumpf();setBebe(.2);puff(P.x,P.y-.2,P.z,14,3,2)}
 else if(d<0&&P.y<=gl(P.x,P.z,P.y+1)){P.y=gl(P.x,P.z,P.y+1);P.vy=0;P.mode=0;qkZ=now+1.800;SFX.dumpf();setBebe(.2);puff(P.x,P.y+.1,P.z,14,3,2)}};
QKAM[87]=()=>7.500;
// Himmelssturz: durch das Loch auf die Wolke, über den Rand hinaus zum Strand
QMODI[92]=(dt,wx,wz,mv)=>{const h=P.hi||(P.hi={t:0,l:0});h.t+=dt;P.vy=min(24,P.vy+17*dt);P.y+=P.vy*dt;P.roll+=dt*3;P.pitch+=dt*2;P.sp=P.vy;if(h.t<1)P.kz=now+.1;if(Math.random()<.5)puff(P.x,P.y,P.z,1,1,1);
 if(h.l){P.x=lerp(P.x,QX+QWO.x,dt*2);P.z=lerp(P.z,QWO.z,dt*2);if(P.y>QWO.y+3.500){P.vy=2;P.vx=P.vz=0;toAir(0);P.vy=2;SFX.wupp();puff(P.x,QWO.y,P.z,40,5,4);if((S.s.drwolke|0)<2)toast('Eine Wolke. Hier landet, was unten fehlt.');inc('drwolke')}return}
 P.x+=wx*mv*dt*6;P.z+=wz*mv*dt*6;if(h.t>2.100&&!h.f){h.f=1;SFX.whoosh();fade(()=>{if(P.mode!==92)return;P.hi=null;P.x=QX+112+rnd(-9,9);P.z=126+rnd(-7,7);P.y=58;P.vx=P.vz=0;P.pitch=P.roll=0;toAir(1.300);P.vy=-4;wKam(.7);toast('Einmal um den Himmel herum. Der Strand fängt alle auf.')})}};
QKAM[92]=()=>11;
QTAKT.push(()=>{if(P.mode!==86&&P.mode!==87&&P.mode!==92)P.hi=null});

// ───────── Oberdrunten: zehn Häuser, Pub, Laternen. Alles hängt. Beim Bauen rechnet qOben mit y nach unten ─────────
// Baut f in einem Rahmen, der bei x/z an der Decke hängt: Alle Teile entstehen aufrecht und werden danach gespiegelt
function qOben(g,x,z,w,f){const o=bauFrei(()=>{kFrame(0,0,0,0);f()},qM,g),L=[o].flat().filter(Boolean);for(const m of L){m.position.set(QX+x,QDE.y0,z);m.rotation.set(0,w,PI,'YXZ')}return L}
const QOH=[[-112,-70,0,'w'],[-94,-71,0,'g'],[-83,-71.500,0,'r'],[-55,-73,0,'w'],[-34,-71,0,'r'],[-17,-71,0,'g'],[-112,-49,PI,'r'],[-95,-48.500,PI,'w'],[-35,-49,PI,'g'],[-17,-49,PI,'w']],QPUB=[-54,-47],QTUER=[];
QATL.push(function*(){qSchild('pub',['ZUM UMFALLEN','Pub. Bitte nach oben einschenken.'],460,110,'#7a2f2a','#ffe9b8',.78);qSchild('ober',['OBERDRUNTEN','Hier ist unten. Unten ist oben.'],460,110,'#2f5fa8','#fff',.78);qSchild('kipp',['KIPPSTELLE','Aufstehen auf eigene Gefahr'],420,100,'#ffc22e','#1d2433',.78);qSchild('loch',['Himmelsloch','Nicht hineinsehen. Es sieht zurück.'],440,100,'#fff6ea','#1d2433',.74);yield 0});
// Schild an der Decke: steht dort auf dem Kopf, damit man es kopfüber lesen kann
const qBildO=(n,x,y,z,ry,w,h)=>{const c=cos(ry)*w/2,s=sin(ry)*w/2,Y=QDE.y0-y;qAt.l.push([n,[[x+c,Y-h/2,z-s],[x-c,Y-h/2,z+s],[x+c,Y+h/2,z-s],[x-c,Y+h/2,z+s]],[sin(ry),0,cos(ry)]])};
QBAU.push(function*(g){QOB.length=QTUER.length=0;let i=0;
 for(const[x,z,w,c]of QOH){const b=7,t=6;qOben(g,x,z,w,()=>{kBox(0,0,0,b,3.300,t,QFA[c],1);kP('pri',M4(0,3.300,0,0,0,0,b+1,1.700,t+1),QFA.b,.1);kBox(0,0,t/2+.7,b,.14,1.400,QFA.h,0);for(const a of[-1,1])kBox(a*(b/2-.1),0,t/2+1.300,.14,2.500,.14,QFA.h,0);kP('box',M4(0,2.600,t/2+.8,.16,0,0,b+.2,.08,1.700),QFA.b);kBox(2,4,0,.6,1.300,.6,QFA.h,0)});
  QOB.push({x,z,b,t,h:5});const s=w?-1:1;QTUER.push([x,z+s*3]);qBildO('tuer',x,1.050,z+s*3.030,w,1.250,2.080);for(const a of[-1,1])qBildO('fen',x+a*2.300,1.800,z+s*3.030,w,1.200,1.200);if(i++%2)yield .05*i}
 const[a,b]=QPUB;qOben(g,a,b,0,()=>{kBox(0,0,4.600,12,4,.3,'#c4603f',1);for(const s of[-1,1])kBox(s*5.850,0,.6,.3,4,8.200,'#c4603f',1);kBox(0,4,.6,12.600,.3,8.600,'#4a3226',1);kBox(0,.02,.6,11.400,.08,8.100,'#c98f5a',0);for(const x of[-3.500,0,3.500]){kP('sph 12 9',M4(x,3.300,-.6,0,0,0,.26),hdr(3,2,.9));kBox(x,3.500,-.6,.04,.6,.04,'#30364d',0)}for(let i=0;i<14;i++)kCyl(-4.700+i*.72,2.050+i%2*.02,4.300,.1,.42,['#2f7d5b','#d8642e','#2f5fa8','#ffc22e'][i%4],8);kBox(0,1.950,4.300,10.800,.08,.5,QFA.h,0);kP('pri',M4(0,4.300,.6,0,0,0,12.600,2,8.600),QFA.b,.1);kBox(0,0,1.300,7,1.100,.8,QFA.h,1);kBox(0,1.100,1.300,7.400,.1,1.100,'#e2b87a',0);for(const x of[-4,4])for(const z of[-1.600])kCyl(x,0,z,.8,.8,QFA.h,12);for(let i=0;i<9;i++)kCyl(-3+i*.75,1.200,1.350,.09,.24,hdr(1.500,1.100,.3),8)});QOB.push({x:a,z:b+4.600,b:12,t:.5,h:4},{x:a,z:b+1.300,b:7,t:.8,h:1.100},{x:a-5.850,z:b+.6,b:.4,t:8.200,h:4},{x:a+5.850,z:b+.6,b:.4,t:8.200,h:4},{x:a-4,z:b-1.600,b:1.400,t:1.400,h:1},{x:a+4,z:b-1.600,b:1.400,t:1.400,h:1});yield .7;
 qBildO('pub',a,4.950,b-3.760,PI,6.600,1.550);qBildO('loch',QDE.lx+8.500,1.300,QDE.lz-8,PI*.75,3,.7);
 qOben(g,QDE.x0+6,QDE.z,PI/2,()=>{for(const s of[-1,1])kBox(s*3.300,0,0,.25,3.800,.25,QFA.h,0)});for(const w of[PI/2,-PI/2])qBildO('ober',QDE.x0+6+(w>0?.04:-.04),3.700,QDE.z,w,6.600,1.500);
 // Laternen, Wäsche und ein Baum, der wirklich hängt
 for(const[x,z]of[[-74,-56],[-74,-66],[-56,-68],[-100,-64],[-40,-57],[-22,-64],[-112,-56]])qOben(g,x,z,0,()=>{kBox(0,0,0,.16,2.900,.16,'#30364d',0);kP('sph 12 9',M4(0,3.150,0,0,0,0,.3),hdr(3,2,.9))});yield .85;
 bau(()=>{for(const[x,z]of QKIP){kFrame(QX+x,QGR,z-3.400,0);kBox(0,0,0,.14,2.200,.14,QFA.h,0)}},qM,g);for(const[x,z]of QKIP){qBild('kipp',x,QGR+2.500,z-3.300,0,2.900,.7);qBild('kipp',x,QGR+2.500,z-3.310,PI,2.900,.7)}yield 1});
QWEG_.push(()=>{QOB.length=QTUER.length=0});

// ───────── Stempeltische an der Decke und auf der Wolke, Teich, Musikkasten ─────────
const QTEI=[-28,-51.500],QMUS=[-48.800,-45.200];let qkMu=null,qkFi=null,qkMuT=-99;
QBAU.push(function*(g){const[a,b]=QPUB,T_=(i,x,z,w)=>{qOben(g,x,z,w,()=>{kBox(0,0,0,1.300,.9,.8,QFA.h,1);kBox(0,.9,0,1.400,.07,.9,'#fff6ea',0);kCyl(.25,.97,0,.11,.26,'#d8322f',10);kP('sph 10 8',M4(.25,1.280,0,0,0,0,.13),QFA.h)});qBildO('stz',x+sin(w)*.44,.55,z+cos(w)*.44,w,1.100,.4);QTI.push([i,x,QDE.y0,z]);QOB.push({x,z,b:1.100,t:1.100,h:1})};
 T_(2,-107,-55,PI);T_(3,a-3.400,b-4.900,PI);yield .3;
 bau(()=>qTisch(7,QWO.x+3.500,QWO.y,QWO.z+3,PI),qM,g);
 // Auf der Wolke liegt, was unten fehlt: Kaffeetassen, Briefe, Socken, ein Helm
 const r=rng(8),L=[];for(let i=0;i<26;i++){const u=r()*TAU,d=2.500+r()*5,x=cos(u)*d,z=sin(u)*d;L.push(i%4===0?[RBX(.5,.02,.34),'#fff6ea',M4(x,.05,z,0,r()*6,0)]:i%4===1?[cyl(.12,.09,.2,10),['#d8322f','#2f5fa8','#1fae9a'][i%3],M4(x,.1,z,0,0,i%3?PI/2:0)]:i%4===2?[RBX(.16,.06,.42),['#ffc22e','#8a5bc0','#d6197a'][i%3],M4(x,.05,z,0,r()*6,0)]:[new T.SphereGeometry(.24,12,8,0,TAU,0,PI*.5),['#ffc22e','#d8642e'][i%2],M4(x,.02,z,r(),0,r())])}
 const o=mesh(merge(L),FAB);o.position.set(QX+QWO.x,QWO.y,QWO.z);g.add(o);yield .5;
 // Teich an der Decke. Der Fisch schwimmt, als wäre nichts
 {const w=new T.Mesh(new T.CircleGeometry(2.200,28).rotateX(PI/2),patch(new T.MeshStandardMaterial({color:'#3f9fc4',roughness:.12,metalness:.1}),'druteich',{color:`diffuseColor.rgb*=.75+.5*fbm(vWP.xz*1.5+vec2(t*.3,t*.2));`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*.35;`}));w.position.set(QX+QTEI[0],QDE.y0-.05,QTEI[1]);g.add(w);
  qOben(g,QTEI[0],QTEI[1],0,()=>{for(let i=0;i<14;i++){const u=i/14*TAU;kP('sph 8 6',M4(cos(u)*2.300,.08,sin(u)*2.300,0,u,0,.38,.24,.3),i%2?'#b08a72':'#8f6c58')}});
  qkFi=mesh(merge([[sph(12,8),'#ff8a3a',M4(0,0,0,0,0,0,.16,.2,.42)],[new T.ConeGeometry(.2,.3,4),'#ffc22e',M4(0,0,-.5,PI/2,0,0,1,1,.4)],...[-1,1].map(s=>[sph(6,5),'#141018',M4(s*.13,.05,.26,0,0,0,.035)])]),FAB);g.add(qkFi)}
 qOben(g,...QMUS,0,()=>{kBox(0,0,0,1.500,2.100,.8,'#d8322f',1);kP('cyl 20 1',M4(0,2.100,0,PI/2,0,0,.75,.8,.75),'#ffc22e');kP('box',M4(0,1.500,-.42,0,0,0,1.100,.7,.04),hdr(.5,1.800,2.200));for(let i=0;i<5;i++)kP('box',M4(-.5+i*.25,.9,-.42,0,0,0,.14,.3,.05),hdr(2.200,1.200,.4))});QOB.push({x:QMUS[0],z:QMUS[1],b:1.500,t:1,h:2});for(const o of QOB)addS({t:0,x:QX+o.x,z:o.z,hx:o.b/2,hz:o.t/2,y0:QDE.y0-o.h,y1:QDE.y0,c:1,s:0});yield 1});
QWEG_.push(()=>{qkFi=null});
QTAKT.push(()=>{if(!qkFi||!(qkFi.visible=qDa(...QTEI,60)))return;const t=ck()*.8,x=cos(t)*1.300,z=sin(t*1.300)*1.100,j=max(0,sin(t*.7)-.93)*14;qkFi.position.set(QX+QTEI[0]+x,QDE.y0-.12-j*1.600,QTEI[1]+z);qkFi.rotation.set(j*2,atan2(-sin(t),1.100*cos(t*1.300)),PI,'YXZ')});

// ───────── Bewohner ─────────
QT.uschi=qTracht(()=>['#7a2f2a','#4a3226','#ffe9b8',1,3,[[LOFT([[-.42,.5,.03,0],[.3,.4,.03,.02]],10).rotateX(PI/2),'#fff6ea',M4(0,.85,.29)],[new T.SphereGeometry(.29,18,10,0,TAU,0,PI*.55),'#c9543a',M4(0,1.800,-.03,-.2)],[sph(10,8),'#c9543a',M4(0,2.120,-.08,0,0,0,.13)]],{lang:1}]);
QT.ober1=qTracht(()=>['#8a5bc0','#30364d','#ffc22e',2,1,[...qHutK('#6b4630'),[cyl(.015,.015,.5,5),'#1d2433',M4(0,1.700,.24)]]]);QT.ober2=qTracht(()=>['#5a8f3a','#c9b27a','#fff6ea',5,4,qHelm('#5a8f3a'),{lang:1}]);
const qO=(v,k,x,z,yaw,w={},o={})=>QROH.push({v,k,x,z,yaw,w,kopf:1,...o});
qO(QT.uschi,'Uschi',-54.500,-44.500,PI,{tuck:1},{name:'Uschi'});qO(QT.ober1,'gast',-51.700,-46.900,0,{ess:1});qO(QT.ober2,'gast',-56.800,-46.900,0,{lach:1});qO(QT.dorf1,'gast',-59,-50.300,PI/2,{ess:1});qO(QT.reis2,'gast2',-49,-50.200,-PI/2,{panik:1});
qO(QT.ober2,'ober',-100,-66.500,.6,{hark:1});qO(QT.ober1,'ober',-78,-61.500,2,{zeig:1});qO(QT.ober1,'ober',-24,-49.500,-PI/2,{sit:1,uh:.1},{sitzt:1});qO(QT.reis1,'gast2',-73.500,-64,1.100,{buch:1});
QROH.push({v:QT.ober2,k:'ober',kopf:1,p:[[-116,-60],[-76,-60]],sp:1.300,w:{}},{v:QT.ober1,k:'ober',kopf:1,p:[[-54,-60],[-13,-60]],sp:1.200,ab:7,w:{}});for(let i=0;i<2;i++)QROH.push({v:QT.kind,k:'kind',kopf:1,kr:[-40,-62,2.600],ph0:i*3,sp:2.500,sc:.66,w:{}});
Object.assign(QSA,{
 ober:[['Sie hängen gut. Zum ersten Mal hier?','Die da unten laufen alle kopfüber. Man gewöhnt sich an den Anblick.','Wenn es regnet, regnet es bei uns hinaus.','Mein Schirm ist ein Eimer.'],['Fast wäre ich hinuntergefallen! Also hinauf!','Achtung, da geht es bergab! In den Himmel!']],
 gast:[['Der Sprudel hier hat Zug.','Ich bleibe noch auf einen. Der Boden auch.','Prost! Bitte zielen!'],['Mein Glas! Es ist jetzt ein Meteorit!','Noch einen! Aua!']],
 gast2:[['Ich schaue NICHT hinunter. Oder hinauf.','Im Prospekt stand: Zimmer mit Aussicht nach allen Seiten.'],['Ich will zurück auf den Boden! Auf den anderen!']],
 Uschi:[['Bei mir fällt das Trinkgeld in den Schoss. Bauartbedingt.','Der Vorgänger hat den Ausgang verwechselt. Wir winken ihm manchmal. Er kommt alle neunzig Minuten vorbei.','Bitte das Glas immer verkehrt herum halten. Also richtig.'],['Lokalrunde! Um mich herum!','Zapfenstreich! Wörtlich!']]});
QREDE.Uschi=()=>{const n=S.dk|0;if(drRede(4))return true;if(n===3){rede('Uschi Unterdach',['Ein Brief? Für Oberdrunten? Das kann jeder sein.','Klopfen Sie an vier Türen. Dann wissen alle, dass Sie da sind. Das ist hier dasselbe wie Zustellen.']);return true}if(n===4){rede('Uschi Unterdach',drF()?['Zehn Sätze! Ich habe jeden an der Decke gespürt. Also am Boden.','Jetzt zum Brigadier. Nicken Sie viel.']:['Das Känguru steht beim Bahnhof. Unten. Springen, genau wenn es aufkommt.','Der Pöstler nimmt es nie. Ihm wird davon schlecht.']);return true}return false};
qWart.push(()=>(S.dk|0)===3&&drF()?'Uschi':'');

// ───────── Aktionen: Türen, Sprudel, Musik, Teich, Himmelsloch ─────────
const QKL=['«Post? Für mich? Bitte unter der Tür durch. Also über der Tür.»','«Moment, ich hänge gerade.»','«Wir kaufen nichts. Es fällt uns sowieso alles hinaus.»','«Haben Sie die Schuhe abgetreten? An der Decke?»','«Ein Brief! Nach acht Jahren! Er ist an die Nachbarin.»','«Niemand da! Alle ausgeflogen. Vorgestern.»','«Kommen Sie herein, aber halten Sie sich fest.»','«Falsche Tür. Probieren Sie die links. Von Ihnen aus rechts.»','«Oh, Besuch von unten! Sagt man oben oder unten?»','«Pst. Das Baby schläft auf der Lampe.»'];let qkTu=new Set();
QCTX.push((x,z)=>{if(P.mode!==86)return null;
 for(let i=0;i<QTUER.length;i++){const[a,b]=QTUER[i];if(qNah(a,b+(b<-60?.9:-.9),QDE.y0)<1.500)return{l:'Anklopfen',k:i,f:()=>{SFX.klick();setTimeout(()=>SFX.klick(),160);setTimeout(()=>SFX.murmel(),420);toast(QKL[i%QKL.length]);puff(QX+a,QDE.y0-1,b,6,1,1);if(!qkTu.has(i)){qkTu.add(i);if(qkTu.size===QTUER.length)qkTu.clear();inc('drtuer');gain(6)}else if(Math.random()<.4){P.vx=0;P.vz=(b<-60?1:-1)*7;toast('Die Tür geht auf. Schwungvoll.')}}}}
 if(qNah(-53.300,-46.700,QDE.y0)<1.700&&!(P.spT>now))return{l:'Holundersprudel (2 Stäbli)',f:()=>{if((CY().g|0)<2){SFX.no();toast('Uschi schenkt auch nach oben nichts.');return}geld(-2);P.spT=now+5;S.en=min(100,S.en+30);SFX.eat();inc('drsprudel');toast(pick(['Der Sprudel trinkt sich von selbst. Hinauf.','Prickelt bis in die Flossen.','Ein Schluck, und der Boden ruft.']));setTimeout(()=>{if(P.mode===86){SFX.hicks?.();P.vy=-10.500;P.y-=.05;puff(P.x,P.y-.4,P.z,16,2,2)}},1100)}};
 if(qNah(QMUS[0],QMUS[1]-1.200,QDE.y0)<1.500)return{l:'Musik an',f:()=>qAct('qkm')};
 if(qNah(...QTEI,QDE.y0)<3)return{l:'Ins Wasser fassen',f:()=>{if(P.teT>now){toast('Der Fisch schaut dich an. Von oben herab.');return}P.teT=now+30;SFX.splash();inc('drteich');if((S.fi|0)<capFi()){S.fi=(S.fi|0)+1;klSpeich();toast('Ein Fisch! Er fällt dir entgegen.')}else toast('Nass. Der Teich tropft nach oben zurück.')}};
 if(hypot(x-QDE.lx,z-QDE.lz)<QDE.lr+2.300)return{l:'Hineinrufen',f:()=>{SFX.juhu();setTimeout(()=>{SFX.murmel();toast(pick(['Das Echo antwortet: «Wir haben geschlossen.»','Es ruft zurück. Mit einer anderen Stimme.','Echo: «… drunten … runten … unten … Sie sind falsch verbunden.»']))},900)}};
 return null});
QCTX.push(()=>P.mode<2&&P.y>QWO.y-1&&qNah(QWO.x,QWO.z,QWO.y)<QWO.r?{l:'Im Verlorenen wühlen',f:()=>{if(P.wuT>now){toast('Nur Wolke. Fühlt sich an wie Montag.');return}P.wuT=now+20;SFX.blaett();inc('drfund');const i=Math.random()*4|0;if(!i)geld(4);if(i===1)S.en=min(100,S.en+20);toast(['Vier Stäbli Trinkgeld. Von Uschi?','Ein halbes Sandwich. Noch in der Luft frisch.','Eine Socke. Nur eine. Hier sind also alle.','Ein Brief: «Lieber Rolf, bitte hör auf.»'][i])}}:null);
QEV.qkm=()=>{qkMuT=now;if(P.y>12&&hypot(P.x-QX-QMUS[0],P.z-QMUS[1])<40){for(let i=0;i<16;i++)tone([262,330,392,330,294,349,440,349][i%8]*(i>7?1.500:1),0,.16,.18,'square',i*.2,.005);inc('drtanz')}};
QTAKT.push(()=>{const t=now-qkMuT<5;for(const o of QLEUT)if(o.k==='gast'||o.k==='gast2')o.haltung=t?{up:1,ess:0,lach:0,hark:0}:null;if(t)for(const o of QLEUT)if(o.k==='gast'&&Math.random()<.03)puff(o.x,o.y-2.200,o.z,2,1,1)});
// ───────── Was das Spiel vom Weltteil sieht ─────────
function*qkBau(g){const y=function*(it,a,b){for(let r=it.next();!r.done;r=it.next())yield a+(b-a)*(r.value||0)};
 qMat();yield*y(qLand(g),0,.25);yield*y(qPflanzen(g),.25,.35);yield*y(qAtlas(),.35,.42);
 for(let i=0;i<QBAU.length;i++)yield*y(QBAU[i](g),.42+.56*i/QBAU.length,.42+.56*(i+1)/QBAU.length);
 const q=qAlt();yield .99;const m=new T.Mesh(q,qAtMat(1));m.receiveShadow=true;g.add(m);yield 1;
}
const qErst=(L,...a)=>{for(const f of L){const r=f(...a);if(r)return r}return null};
const WELTTEIL={w:468,qEvTest,QLEUT,QTI,qTest:{},ufer:[QX,222,PI],H:qHoch,gl:qBoden_,bau:qkBau,text:()=>drText(),
 schwer:()=>qEreig(1)?.3:1,
 takt(dt){for(const f of QTAKT)f(dt)},ctx:()=>P.mode<2||P.mode===86||QCTX.immer?.[P.mode]?qErst(QCTX,P.x-QX,P.z):null,
 klaps:()=>!!qErst(QKLAPS,P.x-QX,P.z),klapsM(){if(P.slapCd>0)return;P.slapCd=.3;P.slaps++;if(avatar)avatar.u.slap=.3;SFX.swing();QKLM[P.mode]?.()},
 modi(dt,wx,wz,mv,wy){const f=QMODI[P.mode];if(f)f(dt,wx,wz,mv,wy);else P.mode=0},kam:()=>QKAM[P.mode]?.()||7,
 ereignis([k,...a],by){QEV[k]?.(by,by===NET.me,...a)},netz:()=>['drunten',...QNETZ.map(f=>f()||0)],ziele(dot){for(const f of QZIEL)f(dot)},
 treffer(l,x,y,z,R){const n=(o,hit)=>{const d=hypot(o.x-x,o.z-z);if(d<R&&abs(o.y-y)<3.500)l.push({o,x:o.x,y:o.y,z:o.z,d,hit})};for(const f of QTREF)f(n,x,y,z,R)},
 ankunft(){weltUfer();for(const f of QANK)f()},weg(){for(const f of QWEG_)f();qAt.k=qAt.x=qAt.m=null;qM=qLM=null}};
export default WELTTEIL;
