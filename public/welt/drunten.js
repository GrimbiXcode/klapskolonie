import{BUFL,BUG,CAUS,CY,DKA,EXT,FAB,FEF,FOGW,FZL,GLOW,HAAR,HAUT,HBAS,I,LIMB,LOFT,M4,NET,P,PI,RBX,S,SFX,SHINY,SPH,SPR,T,TAU,V3,aCollide,aIn,abs,act,addS,adiff,atan2,attr,avatar,bau,bauFrei,boost,buD,buKl,buOrt,cam,camYaw,capFi,ck,clamp,confetti,cos,cyl,drF,drK,drN,drRede,drText,emuSchar,exp,fade,feEin,feJet,floor,gain,geld,gl,gradL,hdr,hiss,hitMe,hypot,inc,jagdAn,kBox,kCyl,kFrame,kP,kRamp,kS,kette,klSpeich,kugelAuf,lerp,mGrob,magen,max,maxAir,menge,merge,mesh,min,now,num,passStempel,patch,peersL,pick,play,puff,r2,rede,remotes,rk,rnd,rng,round,sag_,scl,setBebe,sfxAt,sign,sin,sph,sqrt,sst,stage,swimV,toAir,toast,tone,vox,wKam,wWeg,wachs,wahl,weltUfer,ziele}from'/spiel.js?v=44202cbf45';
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
// 0 Emu-Manöver, 1 Schwerkraftausfall, 2 Schafstau, 3 Riesenwelle, 4 Pinguinparade, 5 Grillinspektion, 6 Hausbesuch, 7 Büchsenwanderung
const QEVN=[[50,'Emu-Manöver im Dorf! Bitte an die Wand stellen. Freundlich nicken.'],[40,'Schwerkraftausfall! Das Amt bittet, sich festzuhalten.'],[50,'Schafstau auf der Hauptstrasse! Kegeln erlaubt.'],[45,'Riesenwelle! Der Strand kommt heute ins Dorf.'],[60,'Pinguinparade! Sechs Zwerge, ein Schraubenschlüssel.'],[45,'Grillinspektion! Das Amt prüft die Wurst.'],[45,'Hausbesuch! Herr Zins kommt an Land. Auf Rollen.'],[50,'Büchsenwanderung in der Bucht! Vierzig Sardinen ziehen um.']],QEVF=[2,6,5,0,7,3,1,4];
let qEvZ=null,qEvN=-1;
/** Läuft gerade Ereignis k? Dann {k,t,d,n}: Sekunden seit Beginn, Dauer, laufende Nummer. Sonst null */
const qEreig=k=>{let a,t,n;if(qEvZ){[a,t]=qEvZ;t=ck()-t;n=-1}else{const c=ck();n=floor(c/120);t=c-n*120;a=QEVF[n%QEVF.length]}const d=QEVN[a][0];return(k===undefined||k===a)&&t>=0&&t<d?{k:a,t,d,n}:null};
const qEvTest=k=>{qEvZ=k<0?[0,-1e9]:[k,ck()];qEvN=-2};
QTAKT.push(()=>{const e=qEreig();if(e&&e.n!==qEvN&&e.t<8){qEvN=e.n;SFX.gong();toast(QEVN[e.k][1],1)}});
// ═════════ Drunten: die Insel, die richtig hängt. Masse und Prüfung: quelle/plan/australien.md und australien.mjs ═════════
// Örtliche Masse mit Mitte 0/0. Im Spiel liegt sie bei x QX. Modi: 86 Decke, 87 zur Decke oder zum Boden fallen, 88 Känguru, 89 Emu, 90 Surfen, 91 Schraube, 92 Himmelssturz
const QX=6750,QEB=5,QTA=30,QSR=18,QGR=6,QSCH=[110,-120],QSTR=[112,150],QTAF={x:-65,z:-60,b:190,t:100};
// Deckel über der Schlucht: Unterseite QDE.y0 ist der Boden von Oberdrunten
const QDE={x0:-120,x1:-10,z:-60,hb:26,y0:24,y1:30,lx:-65,lz:-60,lr:7},QKIP=[[-104,-60],[-84,-52],[-46,-68],[-26,-60]];
const qRand=(x,z)=>1-hypot(x/212,z/206)+sin(atan2(z,x)*4+1)*.025;
// Riffbucht vor dem Strand: der Meeresboden reicht hier weiter hinaus. Alles darin baut g_meer.js
const QMB=[152,229,76],qBucht=(x,z)=>hypot(x-QMB[0],z-QMB[1]);
const qHoch=(X,z)=>{const x=X-QX,r=qRand(x,z);if(r<-.02){const t=max(-20,-1+(r+.02)*70),d=qBucht(x,z);return d<98?max(t,lerp(-20,-13.500+1.800*sin(x*.07+1)*cos(z*.06)+.8*sin(x*.19+z*.13),1-sst(72,98,d))):t}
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
  if(hh_<-3.){float ti_=smoothstep(-4.,-11.,hh_);a_=mix(a_,mix(vec3(.62,.60,.50),vec3(.80,.72,.52),n1_)*(.8+.3*n2_)*(1.+.10*sin(q_.x*1.3+q_.y*2.1+n1_*9.)),ti_);a_=mix(a_,vec3(.52,.24,.36)*(.7+.6*n2_),ti_*smoothstep(.60,.72,fbm(q_*.11+20.))*.8);a_=mix(a_,vec3(.16,.40,.34)*(.7+.6*n2_),ti_*smoothstep(.62,.72,fbm(q_*.13+41.))*.8);}
  float w_=99.;${W}
  float de_=step(vWN.y,-.5);float ks_=smoothstep(2.9,2.3,w_+n2_*.7);a_=mix(a_,vec3(.93,.70,.47)*(.82+.3*n2_)*(1.-.14*smoothstep(.3,.0,abs(w_-1.1)-.1)),ks_*step(sl_,.35)*(1.-str_)*(1.-de_));
  float r_=bx_(q_,vec4(-130.,50.,27.,22.));a_=mix(a_,mix(vec3(.36,.46,.17),vec3(.60,.64,.28),n2_),smoothstep(.6,-.6,r_+n2_*2.)*(1.-ks_)*step(hh_,8.));
  float m_=bx_(q_,vec4(-50.,132.,13.,8.));a_=mix(a_,vec3(.62,.60,.58)*(.86+.22*n2_)*(.93+.07*step(.03,min(fract(q_.x/2.),fract(q_.y/2.)))),smoothstep(.3,-.3,m_));
  if(de_>.5){float lo_=length(q_-vec2(-65.,-60.));float wd_=min(abs(q_.y+60.),abs(lo_-10.));if(lo_<9.9)wd_=min(wd_,abs(lo_-10.));vec3 wi_=mix(vec3(.30,.44,.20),vec3(.52,.60,.28),n2_)*(.8+.4*n1_);vec2 pf_=abs(fract(q_/vec2(1.5,1.))-.5);vec3 ps_=mix(vec3(.42,.36,.33),vec3(.80,.72,.62)*(.8+.3*n2_),smoothstep(.5,.43,max(pf_.x,pf_.y)));a_=mix(wi_,ps_,smoothstep(2.1,1.8,wd_));}
  ${QKIP.map(k=>`{vec2 k_=q_-vec2(${k.map(v=>v.toFixed(1))});float l_=length(k_),s_=step(l_,2.6);if(hh_<7.||de_>.5){vec3 g_=mix(vec3(1.,.80,.12),vec3(.12,.13,.18),step(.5,fract((k_.x+k_.y)*.55))*step(2.05,l_));float pf_=step(abs(k_.x),.28)*step(abs(k_.y+.1),1.1)+step(abs(k_.x)+abs(k_.y-.95),1.05)*step(k_.y,.95)*step(0.,.95-k_.y);g_=mix(g_,vec3(.12,.13,.18),step(.5,pf_)*step(l_,1.9));a_=mix(a_,g_,s_);}}`).join('')}
  diffuseColor.rgb=a_*mix(vec3(.50,.44,.52),vec3(1.),ao_);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*(vec3(.12,.10,.10)+vec3(.30,.27,.24)*step(vWN.y,-.5)+vec3(.10,.08,.07)*step(abs(q_.y+60.),27.)*step(abs(q_.x+65.),58.)*step(vWP.y,24.));`+CAUS});
 const K=6,N=30,S=2.600,O=-K*N*S/2;let n=0;
 for(let b=0;b<=K;b++)for(let a=b<K?0:K/2;a<K;a++){const P_=[],Q=[],C=[],I_=[];let hoch=-99;
  for(let j=0;j<=N;j++){for(let i=0;i<=N;i++){const x=QX+O+(a*N+i)*S,z=O+(b*N+j)*S,h=qHoch(x,z);hoch=max(hoch,h);P_.push(x,h,z);const nx=qHoch(x-1.500,z)-qHoch(x+1.500,z),nz=qHoch(x,z-1.500)-qHoch(x,z+1.500),l=hypot(nx,3,nz);Q.push(nx/l,3/l,nz/l);let o=0;if(h>-3)for(let k=0;k<6;k++){const e=max(0,(qHoch(x+cos(k*PI/3)*8,z+sin(k*PI/3)*8)-h)/8);o+=e/sqrt(1+e*e)}C.push(1-o/6,0,0);if(i<N&&j<N){const q=j*(N+1)+i;I_.push(q,q+N+1,q+1,q+1,q+N+1,q+N+2)}}if(j%5===4)yield n/39*.8}
  n++;if(hoch<-8&&qBucht(O+(a+.5)*N*S,O+(b+.5)*N*S)>125)continue;const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P_,3));q.setAttribute('normal',new T.Float32BufferAttribute(Q,3));q.setAttribute('color',new T.Float32BufferAttribute(C,3));q.setIndex(I_);const o=new T.Mesh(q,M);o.receiveShadow=true;o.castShadow=hoch>20;g.add(o)}
 // Deckel mit rundem Himmelsloch. Oben Tafelberg, unten Oberdrunten
 {const s=new T.Shape(),L=[];const x0=QDE.x0,x1=QDE.x1,h=QDE.hb;for(let i=0;i<=26;i++)L.push([lerp(x0,x1,i/26),-h]);for(let i=0;i<=14;i++)L.push([x1+(i%14?1.600*sin(i*2.300):0),lerp(-h,h,i/14)]);for(let i=26;i>=0;i--)L.push([lerp(x0,x1,i/26),h]);for(let i=14;i>=0;i--)L.push([x0+(i%14?1.600*sin(i*1.700):0),lerp(-h,h,i/14)]);
  L.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));const l=new T.Path();l.absarc(QDE.lx,0,QDE.lr,0,TAU,true);s.holes.push(l);
  const q=new T.ExtrudeGeometry(s,{depth:QDE.y1-QDE.y0,bevelEnabled:false,curveSegments:30});q.rotateX(PI/2);q.translate(QX,QDE.y1+.02,QDE.z);const c=new Float32Array(q.attributes.position.count*3).fill(1);q.setAttribute('color',new T.BufferAttribute(c,3));q.deleteAttribute('uv');const o=new T.Mesh(q,M);o.receiveShadow=o.castShadow=true;g.add(o)}yield .85;
 // Feste Körper des Deckels, damit niemand durchspringt und die Kamera draussen bleibt
 for(const[a,b,c,d]of[[-120,-72,-86,-34],[-58,-10,-86,-34],[-72,-58,-86,-67],[-72,-58,-53,-34]])addS({t:0,x:QX+(a+b)/2,z:(c+d)/2,hx:(b-a)/2,hz:(d-c)/2,y0:QDE.y0,y1:QDE.y1,c:1,s:0});
 // Wolke
 {const r=rng(66),L=[];for(let i=0;i<26;i++){const a=r()*TAU,d=sqrt(r())*7;L.push([new T.IcosahedronGeometry(1.600+r()*1.800,2),p=>p.y<-.4?'#cfdcf0':'#ffffff',M4(cos(a)*d,-1.700-r()*.8,sin(a)*d,0,0,0,1.300,.62,1.300)])}L.push([cyl(8.600,7.500,.6,26),'#ffffff',M4(0,-.32,0)]);for(let i=0;i<L.length;i+=9){const o=mesh(merge(L.slice(i,i+9)),FAB);o.position.set(QX+QWO.x,QWO.y,QWO.z);g.add(o);yield .9+i*.003}}yield 1;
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
  for(const l of F.values()){const o=new T.InstancedMesh(q,FAB,l.length);o.castShadow=k<2||k===5;o.receiveShadow=true;l.forEach((p,i)=>o.setMatrixAt(i,m.copy(M4(p.x,qHoch(p.x,p.z)-.1,p.z,0,p.w,0,p.s))));o.computeBoundingSphere();g.add(o);yield .24+k*.12}}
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
// ═════════ Dorf Drunten, Post, Amt für Schwerkraft, das grosse Ding und das Mitmachen beim Schwerkraftausfall ═════════
// Benutzbares steht in QDN (ein Verteiler für E und Klaps), Fliegendes in QDF (ein Vorrat an Formen), Häuser in QDH. Alles in örtlichen Massen
Object.assign(SFX,{
 qdkast:()=>{tone(420,180,.1,.35,'square',0,.002);hiss(2600,.12,.4,2,900);for(let i=0;i<5;i++)hiss(3000+i*120,.03,.25,2,2000,.12+i*.05)},
 qdamb:()=>{tone(980,960,.7,.3,'triangle',0,.002);tone(1530,1500,.5,.16,'sine',0,.002);tone(90,40,.3,.6,'sine',0,.002)},
 qdtroet:()=>{for(const f of[98,147,196])tone(f,f*.94,1.100,.24,'sawtooth',0,.06);hiss(500,1,.4,.8,260,.05,.1)},
 qdnies:()=>{hiss(900,.35,.25,1,2600,0,.2);hiss(3200,.3,.8,.8,500,.38,.004);tone(300,90,.25,.4,'sawtooth',.38,.004)},
 qdfoehn:()=>{hiss(1500,1.200,.4,1.200,2400,0,.15);tone(190,260,1.200,.12,'sawtooth',0,.1)},
 qdhebel:()=>{for(let i=0;i<4;i++)tone(150+i*30,120,.05,.3,'square',i*.06,.002);tone(70,420,1,.3,'sine',.25,.1)}});
const qdPl=(x,z)=>hypot(P.x-QX-x,P.z-z),qdL=k=>QLEUT.find(o=>o.k===k),qdSag=(k,t)=>{const o=qdL(k);if(o)qSag(o,t)},qdLuft=(vx,vy,vz)=>{toAir(0);P.vx=vx;P.vy=vy;P.vz=vz};
// Später, in Spielzeit: hält beim Pausieren an und verfällt beim Abräumen
const QDB=[],qdBald=(f,ms)=>QDB.push([now+ms/1000,f]);
const qdDran=(k,s)=>{if(now<(P[k]||0))return false;P[k]=now+s;return true};      // Sperrfrist, true: es geht
const qdEss=n=>{S.en=min(magen(),S.en+n);SFX.eat()};

// ───────── Häuser: offene Läden, vorne begehbar. w: Blick zur Strasse ─────────
const QDH={post:{x:-12,z:116,b:11,h:3.900,c:'#d8322f',dc:'#ffc22e',n:'POST'},helm:{x:-12,z:104,b:8.400,c:'#e8c878',dc:'#8f99b3'},past:{x:-12,z:93.300,b:8.600,c:'#f4e7cf',dc:'#d8642e'},haar:{x:-12,z:80,b:8.400,c:'#d9a0b8',dc:'#c8d2da'},
 creme:{x:12,z:118.600,b:8.400,c:'#9fd0dc',dc:'#ffc22e'},sock:{x:12,z:107.600,b:8.400,c:'#8fb08a',dc:'#c8d2da'},eis:{x:12,z:97.400,b:7.400,c:'#f6d8e0',dc:'#1fae9a'},fund:{x:12,z:81.600,b:8.400,c:'#a9a4c8',dc:'#d8642e'}};
for(const k in QDH){const H=QDH[k];H.k=k;H.w=H.x<0?PI/2:-PI/2;H.d=6.600;H.h??=3.300}
const QDWO=[{x:-12,z:62.600,w:PI/2,b:6.400,d:6,h:3,c:'#c9b27a',dc:'#8f99b3'},{x:12,z:70.400,w:-PI/2,b:7,d:6,h:3,c:'#f4e7cf',dc:'#6f8f7a'}];
const qdW=(H,x,z)=>[H.x+x*cos(H.w)+z*sin(H.w),H.z-x*sin(H.w)+z*cos(H.w)],qdB=(H,n,x,y,z,ry,w,h)=>{const[a,b]=qdW(H,x,z);qBild(n,a,QEB+y,b,H.w+ry,w,h)};
function qdHaus(H,deko){const{b,d,h,c,dc}=H,f=.6;kFrame(QX+H.x,QEB,H.z,H.w);
 for(const s of[-1,1])for(const t of[-1,0,1])kBox(s*(b/2-.4),-.5,t*(d/2-.4),.4,1,.4,QFA.h,0);kBox(0,.4,.9,b+.2,.2,d+2,'#b98a5e',1);
 kBox(0,f,-d/2+.1,b,h,.2,c,1);for(const s of[-1,1]){kBox(s*(b/2-.1),f,0,.2,h,d,c,1);kBox(s*(b/2-.55),f,d/2-.1,1.100,h,.2,c,1);kBox(s*(b/2-.1),f,d/2+1.800,.16,h-.45,.16,QFA.h,0);kBox(s*b*.34,1.250,d/2+1.800,b*.28,.09,.09,QFA.h,0);kP('sph 10 7',M4(s*b*.25,f+h-.35,.4,0,0,0,.17),hdr(3,2.200,1.100))}
 kBox(0,f+h-.5,d/2-.1,b,.5,.2,c,0);kP('pri',M4(0,f+h,.1,0,0,0,b+1.200,h*.42,d+.8),dc,.1);kP('box',M4(0,f+h-.25,d/2+1.150,.16,0,0,b+.6,.1,2.200),dc);
 kBox(0,f+h-.22,d/2+2.180,b*.68,1.050,.1,'#30364d',0);kRamp(0,d/2+2.800,2.600,1.900,f,0,QFA.h);
 kBox(0,f,-.5,b*.6,1,.7,QFA.h,1);kBox(0,f+1,-.5,b*.64,.07,.9,'#e2b87a',0);deko?.(f+1.070)}

// ───────── Fliegendes: jede Form ein InstancedMesh, gebraucht von Läden, Kästen, Amt und Ding ─────────
const QDFG=[()=>[[RBX(.5,.34,.03),'#fff8ea',M4()],[RBX(.11,.11,.036),'#d8322f',M4(.16,.08,0)],[RBX(.3,.015,.036),'#c9a98a',M4(-.1,-.05,0,0,0,.5)],[RBX(.3,.015,.036),'#c9a98a',M4(.1,-.05,0,0,0,-.5)]], // 0 Brief
 ()=>[[cyl(.24,.17,.13,14),'#c98a3e',M4()],[sph(14,7),p=>abs(p.x)<.03||abs(p.z)<.03?'#a8642a':'#e2aa58',M4(0,.05,0,0,0,0,.23,.1,.23)]],                       // 1 Pastete
 ()=>[[RBX(.15,.42,.1),p=>floor((p.y+3)*11)%2?'#d8322f':'#fff6ea',M4()],[RBX(.32,.15,.1),'#2f5fa8',M4(.085,-.25,0)]],                                       // 2 Socke
 ()=>[[cyl(.12,.095,.17,14),'#ffffff',M4(0,.085,0)],[cyl(.1,.1,.012,12),'#4a2a18',M4(0,.17,0)],[new T.TorusGeometry(.055,.018,6,10),'#ffffff',M4(.14,.09,0)],[cyl(.05,.05,.03,6),'#ffc22e',M4(0,-.01,.13)]], // 3 Tasse mit Schraube
 ()=>[[RBX(.7,.5,.55),'#c9965a',M4()],[RBX(.1,.51,.56),'#efe2c4',M4()],[RBX(.2,.14,.56),'#fff8ea',M4(.2,.1,.004)]],                                          // 4 Paket
 ()=>[[RBX(.9,.24,.4),'#4a5064',M4(0,.5,0)],[RBX(.34,.3,.3),'#3a4054',M4(0,.26,0)],[RBX(.66,.16,.44),'#4a5064',M4(0,.06,0)],[new T.ConeGeometry(.13,.45,8),'#4a5064',M4(-.62,.52,0,0,0,PI/2)]], // 5 Amboss
 ()=>[[new T.IcosahedronGeometry(.17,1),'#fffaf0',M4()]],                                                                                               // 6 Klecks
 ()=>[[new T.SphereGeometry(.42,16,8,0,TAU,0,PI*.5),p=>abs(p.x)<.05?'#ffffff':'#ffc22e',M4()],[cyl(.52,.52,.035,18),'#ffc22e',M4(0,.01,.03)]],         // 7 Helm
 ()=>[[RBX(.5,.07,.5),'#a8683a',M4(0,.45,0)],[RBX(.5,.55,.07),'#a8683a',M4(0,.78,-.22)],...[-1,1].flatMap(a=>[-1,1].map(b=>[RBX(.06,.45,.06),'#7a4a28',M4(a*.2,.22,b*.2)]))]]; // 8 Stuhl
let qdFM=[],qdFn=[];const QDF=[],qdM=new T.Matrix4();
const qdZeig=(k,m)=>{const o=qdFM[k];if(o&&qdFn[k]<40)o.setMatrixAt(qdFn[k]++,m)};
/** Lässt Form k fliegen: Ort örtlich, Tempo, g Fall, d Dauer, dann(x,y,z) am Schluss */
function qdWurf(k,x,y,z,vx,vy,vz,d=1.600,g=9,dann,s=1){if(QDF.length<120)QDF.push({k,x,y,z,vx,vy,vz,d,g,dann,s,t:now,r:Math.random()*6})}
const qdZiel=(k,a,b,d,dann,s=1,g=9)=>qdWurf(k,...a,(b[0]-a[0])/d,(b[1]-a[1])/d+g*d/2,(b[2]-a[2])/d,d,g,dann,s);  // trifft genau b

// ───────── Benutzbares: E und Klaps ─────────
const QDN=[];
/** x,z,y Ort, R Reichweite, l: ()=>Text oder null, f: Aktion, kl: Klaps, kx/kz: wohin man dafür klapst */
const qdNutz=o=>{o.i=QDN.length;o.y??=QEB;o.R??=2.300;o.kx??=o.x;o.kz??=o.z;QDN.push(o);return o};
QCTX.push(()=>{if(P.mode>1||P.y>12)return null;let b=null,m=9;for(const o of QDN){if(!o.f)continue;const d=qNah(o.x,o.z,o.y);if(d<o.R&&d<m&&qBlick(o.x,o.z)&&(!o.l||o.l())){b=o;m=d}}return b?{l:b.l(),k:'qd'+b.i,f:b.f}:null});
QKLAPS.push(()=>{if(P.y>12)return false;let b=null,m=1.900;for(const o of QDN){if(!o.kl)continue;const d=qNah(o.kx,o.kz,o.y)-(o.kr||0);if(d<m&&qBlick(o.kx,o.kz)){b=o;m=d}}if(!b)return false;
 const l=qlNah(2.500,qlFrei);if(l&&!b.kr&&hypot(l.x-P.x,l.z-P.z)<m)return false;b.kl();return true});
// Fangen geht vor: Ist der Bumerang fast zurück, gilt der Klaps ihm und nicht dem Nachbarn
QKLAPS.unshift(()=>!!P.bu&&buKl());

/** Ladentheke: E-Stelle vor der Theke, Klaps auf die Ware rechts darauf */
const qdLad=(k,l,f,kl)=>{const H=QDH[k],[x,z]=qdW(H,-.4,.5),[kx,kz]=qdW(H,H.b*.2,-.4);qdNutz({k,x,z,y:QEB+.6,l,f,kl:kl||(()=>qAct('qdsp',k)),kx,kz,R:2.200})};
// Ware fliegt aus dem Laden auf die Strasse, wer davor steht, fällt um
const QDSP={post:[0,9],helm:[7,6],creme:[6,16],eis:[6,7],haar:[2,3],fund:[-1,9],sock:[2,12]},QDSPT={post:['Sortiert ist sortiert!','Das war Bezirk 4!'],helm:['Helme! Von aussen!','Alle tragen jetzt einen. Kurz.'],creme:['Faktor 900! Für alle!','Das schützt auch vor Sauberkeit!'],eis:['Drei Kugeln für den Herrn!','Zum Mitnehmen!'],haar:['Windstoss! Macht zwölf Stäbli!','So trägt man das heute!'],fund:['Jetzt ist es wieder verloren!','Das hatte ich gerade gefunden!'],sock:['Kurssturz! Verkaufen!','Panik! Aber paarweise!']};
QEV.qdsp=(by,my,k)=>{const H=QDH[k],a=QDSP[k];if(!H||!a)return;const[x,z]=qdW(H,H.b*.2,-.3),c=cos(H.w),s=sin(H.w);sfxAt(k==='haar'?'qdfoehn':'pop',QX+x,z,40);sfxAt('dumpf',QX+x,z,40);
 for(let i=0;i<a[1];i++){const u=rnd(-3,3),v=rnd(5,9);qdWurf(a[0]<0?[0,2,3,4,7,8][i%6]:a[0],x,QEB+1.900,z,s*v+c*u,rnd(2,5),c*v-s*u,1.300,9,(X,Y,Z)=>puff(QX+X,QEB+.2,Z,3,1.500,1),k==='creme'?1.500:1)}
 qdSag('qd'+k,pick(QDSPT[k]));if(k==='sock'){qdCr=ck();if(qdPl(H.x,H.z)<20)toast('Kurssturz! Socken so billig wie nie.',1)}
 if(my){gain(4);inc('drladen');let n=0;for(const o of QLEUT){const X=o.x-QX-x,Z=o.z-z,v=X*s+Z*c,u=X*c-Z*s;if(v>1.500&&v<9&&abs(u)<3.500&&qlFrei(o)&&o.k!=='kind'&&n++<3)qdBald(()=>{if(QLM)qLeutWirf(o,s,c)},450)}}};

// ── Pastetenbäcker
const QDPA=[['Pastete. Inhalt: Pastete.'],['Chili! Der Ausgang ist oben!',()=>{qdLuft(sin(P.yaw)*2,15,cos(P.yaw)*2);SFX.rakete()}],['Mit Kohl. Man spürt ihn kommen.',()=>{wachs(1.450,9);qdBald(()=>SFX.furz(),900)}],['Darin war eine kleinere Pastete. Auch gut.',()=>{S.en=min(magen(),S.en+20)}],['Rand verbrannt, Mitte gefroren. Perfekt.'],['Kaffeefüllung. Du bist sehr wach.',()=>{P.kof=now+15}]];
qdLad('past',()=>S.en>magen()-3?'Pastete verschenken':'Pastete essen',()=>{if(!qdDran('qdpT',.8))return;if(S.en>magen()-3){toast('Du bist satt. Jemand anders nicht.');qdPast();return}
 const q=QDPA[(P.qdpN=(P.qdpN??-1)+1)%QDPA.length];qdEss(45);SFX.knusper();gain(3);inc('drpast');toast(q[0]);q[1]?.()},()=>qdPast());
function qdPast(){const L=QLEUT.filter(o=>o.k!=='kind'&&!o.kopf&&qlFrei(o)&&hypot(o.x-P.x,o.z-P.z)<17&&o.k!=='qdpast');const o=L.length?pick(L):qdL('qdpast');if(o)qAct('qdpa',o.i)}
QEV.qdpa=(by,my,i)=>{const o=QLEUT[num(i,0,999)|0];if(!o)return;const H=QDH.past,[x,z]=qdW(H,H.b*.2,-.4);sfxAt('swing',QX+x,z,40);qdZiel(1,[x,QEB+1.900,z],[o.x-QX,o.y+1.700,o.z],.95,()=>{sfxAt('klatsch',o.x,o.z,50);puff(o.x,o.y+1.700,o.z,22,3,2);for(let j=0;j<5;j++)qdWurf(6,o.x-QX,o.y+1.700,o.z,rnd(-2,2),rnd(1,3),rnd(-2,2),.8);qSag(o,pick(['Rahm! Im Ohr!','Kohl. Eindeutig Kohl.','Ich hatte Rhabarber bestellt!','Lieferung ist im Preis inbegriffen?']));if(my){qLeutWirf(o,o.x-QX-x,o.z-z);gain(4);inc('drpastw')}},1.500)};

// ── Helmladen «Kopf unten»: getestet wird mit dem Amboss
const QDHE=[];qdLad('helm',()=>'Helm testen',()=>{if(!qdDran('qdhT',2.800))return;P.qdhN=(P.qdhN??-1)+1;qAct('qdam',r2(P.x-QX),r2(P.z),P.qdhN%3);qdSag('qdhelm',pick(['Stillhalten. Das ist nur ein Amboss.','Modell «Sonntag». Bis 200 Kilo.','Schauen Sie nicht nach oben. Niemand schaut nach oben.']))});
QEV.qdam=(by,my,x,z,n)=>{x=num(x,-234,234);z=num(z,-234,234);n=num(n,0,2)|0;QDHE.push({by,t:now});const o=qdL('qdhelm'),b=n===2&&o?[o.x-QX,o.y+1.900,o.z]:[x,QEB+1.900,z];
 qdWurf(5,b[0],b[1]+14,b[2],0,-4,0,1.350,19.300-.6,()=>{sfxAt('qdamb',QX+b[0],b[2],60);puff(QX+b[0],b[1],b[2],14,3,3);
  if(n===1)qdWurf(5,b[0],b[1],b[2],rnd(-1,1),17,rnd(-1,1),2.500,5);else qdWurf(5,b[0],b[1],b[2],rnd(-3,3),4,rnd(-3,3),1);
  if(!my)return;setBebe(.35);gain(6);inc('drhelm');if(n===2){if(o)qLeutWirf(o,rnd(-1,1),rnd(-1,1));toast('Daneben. Der Verkäufer übernimmt die Garantie.');return}
  if(P.mode<5){if(n){qdLuft(0,9,0);toast('Modell «Trampolin». Der Amboss ist auf dem Heimweg.')}else{P.mode=2;P.flatT=1.300;P.vx=P.vz=0;P.vy=2;P.y+=.1;toast('Helm: bestanden. Pinguin: nicht bestanden.')}}
  if((S.s.drhelm|0)%3===0){geld(6);toast('Testhonorar: 6 Stäbli')}})};

// ── Sonnencreme Faktor 900: nichts haftet mehr
qdLad('creme',()=>'Eincremen, Faktor 900',()=>{if(!qdDran('qdcT',2))return;P.qdG=now+14;SFX.quietsch();SFX.blub();for(let i=0;i<8;i++)qdWurf(6,P.x-QX,P.y+1.200,P.z,rnd(-2,2),rnd(1,3),rnd(-2,2),.7);gain(3);inc('drcreme');toast('Faktor 900. An dir haftet nichts mehr. Lauf los!');qdSag('qdcreme','Nicht rennen! … Er rennt.')});

// ── Sockenverkehr: Der Kurs folgt der gemeinsamen Uhr. Ein Klaps auf die Ware löst einen Kurssturz aus
let qdCr=-99;const qdKurs=(c=ck())=>{return max(1,round(7+4*sin(c/19)+2*sin(c/6.300+1)-7*(1-sst(9,24,c-qdCr))))};
qdLad('sock',()=>P.qdS?'Socke verkaufen: '+qdKurs():'Socke kaufen: '+qdKurs(),()=>{if(!qdDran('qdsT',.7))return;const k=qdKurs();if(P.qdS){const g=k-P.qdS.p;P.qdS=null;geld(k);gain(4+max(0,g));inc('drsock');toast(g>4?'Verkauft für '+k+'. Du bist ein Sockenbaron.':g>0?'Verkauft für '+k+'. '+g+' Stäbli Gewinn.':g?'Verkauft für '+k+'. '+-g+' Verlust. Kalte Füsse.':'Verkauft für '+k+'. Viel Aufwand für nichts.',g>4);return}
 if(CY().g<k){if(!qdDran('qdsG',60)){SFX.no();toast('Zu wenig Stäbli. Die Gratissocke war einmalig. Heute.');return}P.qdS={p:0};SFX.swing();toast('Eine Gratissocke. Links. Warte auf einen guten Kurs.');return}
 geld(-k);P.qdS={p:k};SFX.kasse();toast('Eine linke Socke für '+k+'. Teuer verkaufen, sagt man.')});

// ── Eis: Hirnfrost mit Schluckauf. ── Coiffeur: Volumen überall. ── Fundbüro
qdLad('eis',()=>'Eis essen, oben offen',()=>{if(!qdDran('qdeT',4.500))return;qdEss(24);gain(3);inc('dreis');P.qdK=5;P.qdKt=now+.9;SFX.brr();toast(pick(['Hirnfrost! Mit Schluckauf.','Zu schnell gegessen. Es will wieder hinauf.','Sorte Kokos. Oder Deckenfarbe. Hicks.']))});
qdLad('haar',()=>P.grT>now&&P.gr>1.400?'Luft ablassen':'Föhnen lassen',()=>{if(!qdDran('qdfT',1.500))return;if(P.grT>now&&P.gr>1.400){P.grT=now;const H=QDH.haar;SFX.furz();qdLuft(sin(H.w)*12,11,cos(H.w)*12);P.yaw=H.w;toast('Die Frisur ist draussen. Du auch.');inc('drfoehn');return}SFX.qdfoehn();wachs(1.700,16);gain(3);toast('Volumen. Überall.');qdSag('qdhaar','Steht Ihnen. Steht sogar von selbst.')});
const QDFU=[['Ein Gebiss. Nicht deines. Es lächelt.',2],['Dein Schatten von gestern. Er war müde.',2],['Ein Fisch. Vermisst seit Dienstag.',4,()=>{if((S.fi|0)<capFi())S.fi=(S.fi|0)+1;else qdEss(30)}],['Fünf Stäbli. Niemand hat danach gefragt.',4,()=>geld(5)],['Eine rechte Socke. Der Kurs steigt.',2,()=>{P.qdS??={p:0}}],['Ein Schirm. Er ist aufgegangen und gegangen.',0,()=>qdLuft(0,12,0)]];
qdLad('fund',()=>now<(P.qduT||0)?null:'Nach etwas fragen',()=>{P.qduT=now+12;const q=QDFU[(P.qduN=(P.qduN??-1)+1)%QDFU.length],H=QDH.fund,[x,z]=qdW(H,0,-1.700);SFX.stone();qdZiel(q[1],[x,QEB+4,z],[P.x-QX,P.y+1,P.z],.8,()=>{SFX.pling();toast(q[0]);q[2]?.()});gain(4);inc('drfund');qdSag('qdfund',pick(['Moment. Oben im Regal. Also unten.','Farbe? Form? Gefühle?','Hier. Oder etwas Ähnliches.']))});
// ── Postschalter: Jedes Paket kommt zurück, aber nicht unverändert
const QDPI=[['Retour. Inhalt jetzt: ein Fisch.',()=>{if((S.fi|0)<capFi())S.fi=(S.fi|0)+1}],['Retour. Jemand hat 4 Stäbli hineingelegt.',()=>geld(4)],['Retour. Darin ein kleineres Paket. Leer.'],['Retour. Schwerer als vorher. Viel schwerer.',()=>{if(P.mode<5){P.mode=2;P.flatT=1.200;P.vy=2;P.y+=.1}}],['Retour. Angebissen, mit Dankeskarte.',()=>qdEss(15)]];
qdLad('post',()=>P.qdPk>now?null:'Paket aufgeben',()=>{P.qdPk=now+4;qAct('qdpk');const q=QDPI[(P.qdpkN=(P.qdpkN??-1)+1)%QDPI.length];SFX.stemp();toast('Aufgegeben. Bitte kurz warten.');qdBald(()=>{if(QLM){SFX.dumpf();puff(P.x,P.y+1,P.z,10,2,2);toast(q[0]);q[1]?.();gain(5);inc('drpaket')}},3000)});
QEV.qdpk=by=>{const o=by===NET.me?P:remotes.get(by);if(!o)return;const[x,z]=qdW(QDH.post,0,1),a=[x,QEB+2.200,z];qdZiel(4,a,[x+22,QEB+7,z-9],1.500,(X,Y,Z)=>qdZiel(4,[X,Y,Z],[o.x-QX,o.y+1.200,o.z],1.400));sfxAt('whoosh',QX+x,z,40)};

// Was sonst noch in den Läden steht, will auch geklapst werden
const qdKl=(k,x,z,kl)=>{const[a,b]=qdW(QDH[k],x,z);qdNutz({x:a,z:b,y:QEB+.6,kl})},qdAb=(k,x,z,f,n=5)=>{const[a,b]=qdW(QDH[k],x,z);for(let i=0;i<n;i++)qdWurf(f<0?[0,2,3,7,8][i%5]:f,a,QEB+2,b,rnd(-3,3),rnd(3,6),rnd(-3,3),1.300)};
qdKl('creme',-3,4.300,()=>qAct('qdsp','creme'));qdKl('eis',-2.900,4.300,()=>qAct('qdsp','eis'));qdKl('helm',-3,1.600,()=>{SFX.dumpf();qdAb('helm',-3,1.600,7,2);gain(2);toast('Modell Kurt. Er probiert seit Jahren und kauft nie.')});
for(const s of[-1,1])qdKl('haar',s*2.700,1.700,()=>{SFX.quietsch();P.mode=2;P.flatT=1.600;P.vx=sin(P.yaw)*3;P.vz=cos(P.yaw)*3;P.vy=3;P.y+=.1;gain(2);toast('Der Stuhl dreht sich. Du jetzt auch.')});
qdKl('fund',-3,1.800,()=>{SFX.crash();qdAb('fund',-3,1.800,-1,10);gain(3);toast('Der Koffer war voll. Mit andern Koffern.')});qdKl('fund',3.100,1.700,()=>{SFX.blech();gain(2);toast('Im Schrank sitzt jemand. «Besetzt.»')});qdKl('past',3,-2.200,()=>{SFX.zisch();qdLuft(-sin(P.yaw)*5,7,-cos(P.yaw)*5);toast('Der Ofen ist heiss. Jetzt weiss man es.')});

// ───────── Zwei Wohnhäuser: klopfen. Beim dritten Mal kommt die Tür heraus ─────────
const QDKL=['Niemand da. Wir sind an der Decke.','Wer ist da? … Nein, wer sind wir?','Wir kaufen nichts. Wir verkaufen auch nichts. Tschüss.','Die Tür ist offen. Nach oben.','Grosi schläft. Seitwärts.'];
QDWO.forEach((H,i)=>{const[x,z]=qdW(H,0,H.d/2+.4);H.tx=x;H.tz=z;const f=()=>{if(qdDran('qdkT',1.200))qAct('qdkl',i,(P.qdkN=(P.qdkN|0)+1)%3?0:1)};qdNutz({x,z,y:QEB+.6,R:1.900,l:()=>'Klopfen',f,kl:f})});
QEV.qdkl=(by,my,i,a)=>{const H=QDWO[num(i,0,1)|0];if(!H)return;sfxAt('klopf',QX+H.tx,H.tz,40);qdBald(()=>{if(!QLM)return;const o={x:QX+H.tx,y:QEB+.8,z:H.tz};if(a!==1){sag_(o,pick(QDKL));return}H.auf=now;sfxAt('crash',o.x,o.z,50);puff(o.x,o.y+1,o.z,24,4,3);sag_(o,'Es hat geklopft!');if(my){gain(6);inc('drklopf');P.safe=min(P.safe,now);hitMe(sin(H.w),cos(H.w),9,'Die Tür')}},750)};

// ───────── Post: Ständer, Briefkästen, Rolfs Wurf ─────────
const QDST=[-5.900,112.700],QDRO=[-5.700,119.200];
qdNutz({x:QDST[0],z:QDST[1],R:2.200,l:()=>P.buL?'Bumerang zurückstellen':'Bumerang leihen',f:()=>{if(P.bu)return;P.buL=P.buL?0:1;SFX.swing();puff(P.x,P.y+1,P.z,6,1.500,2);if(P.buL){inc('drleih');toast('Klapsen wirft. Klapsen kurz vor der Rückkehr fängt.',1)}else toast('Zurückgestellt. Er wäre auch von selbst gekommen.')},kl:()=>{if(qdDran('qdstT',2.500))qAct('qdst')}});
QEV.qdst=(by,my)=>{for(let i=0;i<5;i++)BUFL.push({by:'qd',t:now+i*.07,x:QX+QDST[0],y:QEB+1.300,z:QDST[1],w:PI/2+(i-2)*.75,R:7+i*1.500,o:1});sfxAt('drbum',QX+QDST[0],QDST[1],50);qdBald(()=>{if(!QLM)return;qdSag('Rolf','Alle auf einmal! Und alle kommen zurück!');if(my){gain(5);const o=qlNah(9,o=>qlFrei(o)&&o.k!=='kind'&&o.k!=='Rolf');if(o)qLeutWirf(o,1,rnd(-.5,.5));if(P.mode<2&&qdPl(...QDST)<3){P.safe=min(P.safe,now);hitMe(-sin(P.yaw),-cos(P.yaw),7,'Fünf Bumerange')}}},1300)};
// Kästen: voll heisst, die Klappe ist zu und die Fahne oben. Darum gehören zu fünf Treffern mehrere Kästen. Der vorletzte ist scheu und duckt sich
const QDKO=[[-5.700,124.300],[5.700,113.100],[-5.700,98.700],[5.800,102.500],[-5.700,87.200],[5.700,86.900],[-5.700,75],[5.700,65.300]],QDK=[];let qdKM=null,qdKF=null;
const QDBR=['«Lieber Rolf, bitte hör auf.»','«Ihre Rechnung über 0 Stäbli. Zweite Mahnung.»','«Schöne Grüsse von oben. Oder unten.»','«Sie haben gewonnen! Einen Brief.»','«An den Finder: Bitte wieder verlieren.»','«Komme am Dienstag. Welcher, sage ich nicht.»','«Dieser Brief ist leer.» Stimmt nicht ganz.','«Retour an Absender. Absender: Retour.»'];
function qdPost(o){if(o.v>now){if(qdDran('qdkV',2)){SFX.no();toast('Dieser Kasten ist voll. Die Fahne ist oben.')}return}o.v=now+14;qAct('qdk',o.i);inc('drpost');gain(8);const n=drN(),d=S.dk===2;if(d&&n===5){SFX.fanfare();confetti(P.x,P.y+2,P.z,50);toast('Fünfmal zugestellt!',1);qdBald(()=>toast(DKA[2].f),1500)}else toast(d&&n<5?'Zugestellt! '+n+' von 5':pick(['Zugestellt! Es kommt trotzdem zurück.','Zugestellt! Rolf weint ein wenig.','Zugestellt! Das ist noch nie passiert.']))}
const qdSpuck=(o,n)=>{for(let i=0;i<n;i++)qdWurf(0,o.x-QX,o.y+1.300,o.z,rnd(-2.500,2.500),rnd(3,6),rnd(-2.500,2.500),1.500,7)};
QEV.qdk=(by,my,i)=>{const o=QDK[num(i,0,9)|0];if(!o)return;o.t=now;o.v=max(o.v,now+14);sfxAt('qdkast',o.x,o.z,60);puff(o.x,o.y+1.300,o.z,12,3,3);qdSpuck(o,8);if(hypot(P.x-o.x,P.z-o.z)<40&&Math.random()<.5)qdSag('Rolf',pick(['Angekommen! Es ist ANGEKOMMEN!','Dreissig Jahre! Und dann ein Pinguin!','Nochmals! Ich habe geblinzelt!']))};
QEV.qdkh=(by,my,i,k)=>{const o=QDK[num(i,0,9)|0];if(!o)return;o.t=now;sfxAt('blech',o.x,o.z,40);const p=my?P:remotes.get(by);if(p)qdZiel(0,[o.x-QX,o.y+1.300,o.z],[p.x-QX,p.y+1.100,p.z],.5);if(!my)return;gain(3);inc('drkasten');if(k===1){SFX.boing();qdLuft((P.x-o.x)*4,8,(P.z-o.z)*4);toast('Der Kasten klapst zurück. Zustellung nur per Bumerang.')}else toast('Von Hand gibt es nur fremde Post: '+pick(QDBR))};
QTREF.push(n=>{for(const o of QDK)n(o,()=>P.bu?qdPost(o):qAct('qdkh',o.i,0));for(const o of QDD)n(o,(a,b)=>qAct('qdds',o.i,r2(a),r2(b)))});
QKLAPS.push(()=>{const o=QDK.find(o=>hypot(P.x-o.x,P.z-o.z)<1.900&&abs(P.y-o.y)<2&&qBlick(o.x-QX,o.z));if(!o)return false;if(o.s>.6){toast('Er duckt sich. Nur ein Bumerang ist schneller.');return true}P.qdkh=(P.qdkh|0)+1;qAct('qdkh',o.i,P.qdkh%4?0:1);return true});
let qdRW=null;QEV.qdro=(by,my)=>{qdRW={by:'qd',t:now,x:QX+QDRO[0],y:QEB+2.350,z:QDRO[1],w:-PI/2-.27,R:7.200,o:1.500,my,h:0};BUFL.push(qdRW);sfxAt('drbum',qdRW.x,qdRW.z,50)};

// ───────── Gespräche ─────────
const qdR=(n,...l)=>{rede(n,l);return true};
QREDE.Rolf=()=>{const k=S.dk|0,n='Rolf Retour';if(k===1){if(!drF()){inc('drbrief');gain(10);SFX.pling()}return drRede(2)}
 if(k<1)return qdR(n,'Post? Für mich? Nein?','Dann holen Sie welche. Kapitänin Moni an Gate 2 hat seit acht Jahren einen Brief für uns.');
 if(k===2)return drF()?qdR(n,'Fünfmal zugestellt. Ich muss mich setzen.','Gloria Lot im Amt für Schwerkraft will Sie sehen. Hinter der Post, das Haus mit dem Netz.'):P.buL?qdR(n,'Noch '+(5-drN())+' Kästen. Die roten, der Strasse entlang.','Fahne oben heisst voll. Dann nehmen Sie den nächsten.'):qdR(n,'Der Ständer steht neben der Rampe. Nehmen Sie einen Bumerang.','Werfen kann jeder. Fangen ist Beamtensache.');
 if(k>8)return qdR(n,'Seit die Insel fest ist, kommen die Briefe an.','Es ist sehr still geworden. Ich werfe jetzt Ansichtskarten.');
 return qdR(n,pick(['Haben Sie etwas aufzugeben? Ausser der Hoffnung?','Ein Bumerang ist ein Brief, der seine Familie liebt.','Gestern kam ein Paket an. Beim Falschen. Trotzdem: angekommen.','Wenn Sie dreimal nacheinander fangen, fliegt er doppelt so weit.']))};
const QDGL=['','','','In die Schlucht. Auf das gelbe Feld stehen, dann an vier Türen klopfen. Mir wird schon beim Sagen übel.','Uschi Unterdach hat den Brief? Dann hören Sie auf Uschi. Sie hängt da oben sehr sicher.','Sie reiten für einen Emu die Front ab? Dafür hätten wir ein Formular.','Kurt Welle rettet an Land. Hier hat er mich viermal gerettet. Aus dem Stuhl.','Kleine Pinguine mit einem Schlüssel? Zählen Sie nach. Mir dreht sich alles.','Sie wollen an der Insel DREHEN? Warten Sie. Ich nehme die zweite Stange.'];
QREDE.Gloria=()=>{const k=S.dk|0,n='Gloria Lot';if(k===2&&drRede(3)||k===8&&drRede(9))return true;
 if(k<1)return qdR(n,'Sie haben keinen Antrag. Sie haben nicht einmal einen Brief.','Kapitänin Moni an Gate 2 hätte einen. Setzen Sie sich trotzdem. Fest.');
 if(k===1)return qdR(n,'Ein Brief? Nicht zu mir. Der muss zuerst zur Post, zu Rolf Retour.','Ordnung hält alles unten.');
 if(k===2)return qdR(n,'Sie sind zu früh. Zuerst muss Rolf fünfmal zugestellt haben.','Es fehlen noch '+(5-drN())+'. Ich warte seit 1998, ich kann das.');
 if(k>8)return qdR(n,pick(['Ich stehe. Einfach so. Schauen Sie, ohne Stange!','Das Amt bleibt offen. Irgendjemand muss ja schwindlig sein.','Fehlt Ihnen auch eine Unterlagscheibe? Aus Gold? Fragen Sie in Dubai.']));
 return qdR(n,'Mir ist schwindlig. Seit 1998. Nicht loslassen!',drF()?drK().f:QDGL[k])};
qWart.push(()=>S.dk===1?'Rolf':null,()=>(S.dk===2||S.dk===8)&&drF()?'Gloria':null);

// ───────── Amt für Schwerkraft: Nummern, Formular, Regler, Kaffee ─────────
const QDA={x:-50,z:132},qdA=(x,z)=>[QDA.x+x,QDA.z+z],qdImA=(x,z)=>abs(x-QDA.x)<13.700&&abs(z-QDA.z)<8.700,qdN=(x,z,o)=>{const[a,b]=qdA(x,z);qdNutz({x:a,z:b,...o})};
let qdSg=-99,qdSv=-99,qdHb=null;const qdAus=()=>now-qdSg<8,qdViel=()=>now-qdSv<4;
QEV.qdsg=(by,my)=>{if(qdAus())return;qdSg=now;const[x,z]=qdA(12.900,-.5);sfxAt('qdhebel',QX+x,z,70);if(qdImA(P.x-QX,P.z)&&P.mode<5){qdLuft(P.vx*.5,4.200,P.vz*.5);toast('Schwerkraft: aus. Bitte nicht am Netz hängen bleiben.')}qdBald(()=>qdSag('Gloria','Nein. Nein. Nein. Nein.'),600);if(my){gain(6);inc('drregler')}};
QEV.qdsv=(by,my)=>{if(qdViel())return;qdSg=-99;qdSv=now;const[x,z]=qdA(12.900,-.5);sfxAt('bumm',QX+x,z,70);if(qdImA(P.x-QX,P.z)&&P.mode<6){setBebe(.5);P.mode=2;P.flatT=2.600;P.vx=P.vz=0;P.vy=min(0,P.vy);toast('Schwerkraft: viel. Das Amt liegt.')}if(my){gain(6);inc('drregler')}};
qdN(12.700,-.5,{R:2.300,l:()=>qdAus()?null:'Schwerkraft ausschalten',f:()=>qAct('qdsg'),kl:()=>qAct('qdsv')});
// Nummern: Wer oft genug zieht, ist dran
qdN(4.200,6.200,{l:()=>'Nummer ziehen',f:()=>{if(!qdDran('qdnT',.35))return;SFX.automat();const n=P.qdnN=(now-(P.qdnZ||-9)<5?P.qdnN|0:0)+1;P.qdnZ=now;const[x,z]=qdA(4.200,6.200);qdZiel(0,[x,QEB+1.300,z],[P.x-QX,P.y+1,P.z],.4,null,.6);
  if(n<6){toast(['Nummer 4231. Dran ist 17.','Nummer 4232. Das war ein Rückschritt.','Nummer 98 000. Mit Kommastelle.','Nummer 17a. Knapp daneben.','Nummer «Bald».'][n-1]);return}P.qdnN=0;SFX.gong();toast('Nummer 17! Du bist dran. Alle hassen dich.',1);gain(20);inc('drnummer');if(qdDran('qdnL',90))geld(8);for(const o of QLEUT)if(o.k==='qdwart')qdBald(()=>{if(QLM)qSag(o,pick(['Ich sitze hier seit März!','Vordrängler!','Das ist MEINE 17!']))},Math.random()*1500)},
 kl:()=>{qAct('qdnk')}});
QEV.qdnk=(by,my)=>{const[x,z]=qdA(4.200,6.200);sfxAt('automat',QX+x,z,40);for(let i=0;i<18;i++)qdWurf(0,x,QEB+1.500,z,rnd(-3,3),rnd(3,7),rnd(-3,1),2,6,null,.6);if(my){gain(4);toast('Achtzehn Nummern. Keine davon ist deine.');const o=QLEUT.filter(o=>o.k==='qdwart'&&qlFrei(o));if(o.length)qLeutWirf(pick(o),rnd(-1,1),1)}};
// Formular B: vier Fragen, jede Antwort ist falsch, und am Schluss zählt die Haltung
const QDFO=[['Sind Sie zurzeit unten?',['Ja','Nein','Kommt darauf an']],['Hatten Sie im letzten Jahr Kontakt mit einer Decke?',['Nur flüchtig','Mit der Wolldecke','Wir sind verlobt']],['Bitte Formular A beilegen. Formular A gibt es nach Abgabe von Formular B.',['Logisch','Weinen','Formular A essen']],['Wie fest möchten Sie am Boden sein?',['Sehr','Mittel','Überrascht mich']]];
function qdForm(i,a){if(i>=4){SFX.stemp();setBebe(.15);const v=a[0]===2&&a[2]===2;inc('drform');if(qdDran('qdfL',60)){gain(25);geld(v?15:6)}
  if(a[3]===2){P.kz=0;SFX.wupp();qdLuft(0,16,0);toast('Bewilligt: nach oben.',1)}else if(a[3]===0){toast('Bewilligt: sehr fest.',1);P.mode=2;P.flatT=1.800;P.vx=P.vz=0;P.vy=0}else toast('Bewilligt, abgelehnt und abgelegt.',1);if(v)qdBald(()=>toast('Vorbildlich ausgefüllt. Man schmeckt es.'),900);qdSag('qdbea2',pick(['Der Nächste! … Es gibt keinen Nächsten.','Durchschlag gelb geht an die Decke.','Das legen wir nach oben ab.']));return}
 SFX.blaett();const[f,l]=QDFO[i];wahl('Formular B, Seite '+(i+1)+' von 4',f,l.map((t,j)=>[t,()=>qdForm(i+1,[...a,j])]))}
qdN(-2,-4,{l:()=>'Formular B ausfüllen',f:()=>qdForm(0,[]),kx:QDA.x-.6,kz:QDA.z-5.200,kl:()=>{const[x,z]=qdA(-.6,-5.200);SFX.blaett();for(let i=0;i<9;i++)qdWurf(0,x,QEB+1.400,z,rnd(-2,2),rnd(2,5),rnd(0,4),1.800,5);gain(3);toast('Der Stapel «Dringend» liegt jetzt am Boden. Wie immer.')}});
qdN(-8,-4,{l:()=>'Auskunft',f:()=>{SFX.murmel();const o=qdL('qdbea1');if(o)qSag(o,drF()?'Aufgabe erledigt. Fast verdächtig.':'Ich darf nichts sagen. Aber:');toast((S.dk|0)?drText()[1]:'Kapitänin Moni an Gate 2 hat Post für Drunten.')}});
// Kaffee: drei Umdrehungen, dann geht er nach oben. Fangen lohnt sich
const QDTA=[-9.600,6.300];let qdKa={n:0,t:-99,w:0};QEV.qdka=(by,my,n)=>{const[x,z]=qdA(...QDTA);n=num(n,1,3)|0;sfxAt('quietsch',QX+x,z,30);qdKa.n=n;qdKa.w=now;if(n>2){qdKa={n:0,t:now,w:now,g:0};sfxAt('pop',QX+x,z,40);qdSag('qdkaf','Er geht! Wie der von gestern!')}};
QEV.qdkt=by=>{qdKa.g=1};
qdN(...QDTA,{R:2.100,l:()=>{const t=now-qdKa.t;return t<2.600?qdKa.g?null:'Schnell trinken!':t<9?null:'Kaffee losschrauben'},f:()=>{if(now-qdKa.t<2.600){qAct('qdkt');qdEss(30);P.kof=now+20;gain(12);inc('drkaffee');toast('Im Flug getrunken. Du bist sehr, sehr wach.',1);return}if(qdDran('qdkaT',.3))qAct('qdka',qdKa.n+1)},kl:()=>{SFX.dumpf();setBebe(.1);gain(2);toast('Angeschraubt. Der Tisch auch. Der Boden auch.')}});

// ───────── Das grosse Ding ─────────
const QDD_=[47,90],qdTon=[262,294,330,392,440,523];let qdDG=null,qdPr=null,qdDt={w:-99,t:-99,p:-99,k:0};
const qdDn=(m=0)=>{inc('drding');gain(5+m)};
qdNutz({x:QDD_[0]-3.900,z:QDD_[1]+3,R:2.200,l:()=>'Kurbel drehen',f:()=>{if(!qdDran('qdcu',2.200))return;P.qdcN=(P.qdcN??-1)+1;qAct('qddk',P.qdcN%5);qdDn()}});
QEV.qddk=(by,my,n)=>{n=num(n,0,4)|0;const[X,Z]=QDD_,x=X-6.200,y=QEB+8.300;qdDt.w=now;qdDt.k++;sfxAt('trjing',QX+X,Z,50);const L=QLEUT.filter(o=>o.k==='qdding'&&qlFrei(o)),da=qdPl(X,Z)<13&&P.mode<5;
 qdBald(()=>{if(!QLM)return;
 if(n===0){sfxAt('qdtroet',QX+X,Z,90);for(let i=0;i<5;i++)puff(QX+x-i*2,y-i,Z,8,3,1);if(da&&P.x<QX+X-2){qdLuft(-13,8,(P.z-Z)*.8);toast('Es trötet. Du gehst.')}if(my)for(const o of L.slice(0,3))qLeutWirf(o,-1,rnd(-.4,.4))}
 else if(n===1){sfxAt('qdnies',QX+X,Z,80);for(let i=0;i<16;i++)qdWurf([0,1,2,3,4,7,8,6][i%8],x,y,Z,rnd(-10,-4),rnd(0,5),rnd(-4,4),1.900);if(my){if((S.fi|0)<capFi())S.fi=(S.fi|0)+1;toast('Gesundheit. Ein Fisch war auch dabei.')}}
 else if(n===2){qdDt.p=now;sfxAt('turbine',QX+X,Z,70);if(da)toast('Der Propeller läuft. Die Insel nicht. Du schon.')}
 else if(n===3){sfxAt('furz',QX+X,Z,80);confetti(QX+X+3,QEB+4,Z,80,7);if(my)toast('Hinten kam Konfetti heraus. Vorne ist also woanders.')}
 else{sfxAt('grol',QX+X,Z,80);sag_({x:QX+X,y:QEB+9.500,z:Z},pick(['Nein.','Dienstag.','Fast.','Links.','Fragen Sie das andere Ding.']),3);if(my)toast('Es hat etwas gesagt. Es hilft nicht.')}},420)};
// Farbfelder rundum sind Töne. Alle sechs nacheinander: es tanzt
qdNutz({x:QDD_[0],z:QDD_[1],kr:3.500,f:null,kl:()=>{const a=atan2(P.z-QDD_[1],P.x-QX-QDD_[0]),s=floor((a/TAU+1)*6)%6;qAct('qdto',s);qdDn(-3);P.qdto=now-(P.qdtT||0)<9?P.qdto||[]:[];P.qdtT=now;if(!P.qdto.includes(s))P.qdto.push(s);if(P.qdto.length>=6){P.qdto=[];qAct('qdtz');SFX.fanfare();toast('Alle sechs Töne! Das Ding tanzt!',1);gain(20);if(qdDran('qdtL',90)){gain(20);geld(12)}}else if(P.qdto.length>1)toast(P.qdto.length+' von 6 Tönen. Rundherum klingt es anders.')}});
QEV.qdto=(by,my,s)=>{s=num(s,0,5)|0;qdDt.w=now;qdDt.k++;if(qDa(...QDD_,60)){tone(qdTon[s],qdTon[s]*.99,.7,.35,'triangle',0,.004);tone(qdTon[s]*2,qdTon[s]*2,.4,.12,'sine',0,.004);tone(qdTon[s]/2,qdTon[s]/2.100,.3,.3,'sine')}const a=(s+.5)/6*TAU;puff(QX+QDD_[0]+cos(a)*3.700,QEB+2,QDD_[1]+sin(a)*3.700,8,2,2)};
QEV.qdtz=()=>{qdDt.t=now;confetti(QX+QDD_[0],QEB+12,QDD_[1],120,8);for(let i=0;i<14;i++)qdBald(()=>{if(QLM&&qDa(...QDD_,60))tone(qdTon[[0,2,3,5,3,2][i%6]],qdTon[[0,2,3,5,3,2][i%6]],.25,.25,'triangle',0,.004)},i*420)};
qdNutz({x:QDD_[0]-2.900,z:QDD_[1]-2.900,R:2.700,l:()=>'Türe 7 öffnen',f:()=>{if(!qdDran('qdtu',3))return;SFX.gate();qdDn(4);const m=P.mode;fade(()=>{if(P.mode!==m)return;qAct('qddk',0);P.x=QX+QDD_[0]-7.500;P.y=QEB+8;P.z=QDD_[1];P.yaw=-PI/2;qdLuft(-17,9,rnd(-2,2));wKam(-PI/2);toast('Innen ist es grösser. Und es will dich nicht.')})}});
const QDUM=['Eine Kartoffel in Uniform','Ein Musikinstrument für Riesen','Mein Onkel Heinz','Ein sehr altes Denkmal für später','Ein Tier, das wartet','Das Gegenteil von einem Ding'];
qdNutz({x:QDD_[0]-6.500,z:QDD_[1]-6.500,l:()=>'Umfrage: Was ist es?',f:()=>{const k=P.qduN2=(P.qduN2|0)+1,L=[0,1,2].map(i=>QDUM[(k*3+i)%6]);wahl('Was ist das grosse Ding?','Stand der Umfrage: 34 Prozent «Ja», 71 Prozent «Dienstag».',L.map(t=>[t,()=>{SFX.stemp();qdDn();toast(pick(['Danke. Sie liegen falsch, aber schön.','Danke. Das sagen alle ausser den andern.','Notiert. Das Ding hat gelacht.']));const o=pick(QLEUT.filter(o=>o.k==='qdding'));if(o)qdBald(()=>{if(QLM)qSag(o,'«'+t+'»? Niemals!')},900)}]))},kl:()=>{SFX.stone();qdDn();for(let i=0;i<8;i++)qdWurf(0,QDD_[0]-6.500,QEB+1.300,QDD_[1]-6.500,rnd(-2,2),rnd(3,5),rnd(-2,2),1.500,7,null,.6);toast('Wahlurne geöffnet. Alle Zettel sind leer.')}});

// ───────── Schwerkraftausfall: anstupsen. Dazu Dinge, die auch sonst wegfliegen und zurückkommen ─────────
const QDD=[],qdEv={n:-9,z:0,an:0},qdStD=10;
[[4,-6.200,108.900],[4,-6.900,109.600],[4,-6.300,122.500],[8,6.200,104.600],[8,6.300,100],[8,-6.300,89.600],[4,6.300,123.800],[8,-6.200,83.600],[4,6.500,78.200],[8,6.300,75.800],[4,-6.400,67.300],[8,40.200,97.300],[8,42,97.800],[4,53.500,84]].forEach(([k,x,z],i)=>QDD.push({i,k,X:x,Z:z,x:QX+x,y:QEB,z,dx:0,dz:0,t:-99,T:4}));
const qdWeg=(t,T,R)=>t<T?sin(t/T*PI)*R:0;
function qdStups(x){const e=qEreig(1);if(!e)return;qdEv.z++;gain(5);inc('drschweb');SFX.wupp();if(qdEv.z===5){toast('Fünf angestupst! 8 Stäbli Schwebezulage',1);gain(30);geld(8)}else if(qdEv.z===12){toast('Zwölf! Amtlich anerkannter Schwebewart: 15 Stäbli',1);gain(60);geld(15);confetti(P.x,P.y+2,P.z,60)}else toast('Angestupst: '+qdEv.z)}
QEV.qdds=(by,my,i,dx,dz)=>{const o=QDD[num(i,0,99)|0];if(!o||now-o.t<1)return;o.t=now;o.dx=num(dx,-1,1);o.dz=num(dz,-1,1);o.T=qEreig(1)?qdStD:3.200;sfxAt('dumpf',o.x,o.z,40);puff(o.x,o.y+.5,o.z,8,2,2);if(my){if(qEreig(1))qdStups();else{gain(3);if(qdDran('qdd',4))toast('Fliegt weg. Kommt zurück. Wie alles hier.')}}};
{const f=QEV.qlk;QEV.qlk=(by,my,i,dx,dz)=>{const o=QLEUT[num(i,0,999)|0];if(!o||o.kopf||qSchweb(o.i)<.3)return f(by,my,i,dx,dz);if(now-(o.qdt??-99)<1.200)return;o.qdt=now;o.qdx=num(dx,-1,1);o.qdz=num(dz,-1,1);sfxAt('slap',o.x,o.z,40);sfxAt('wupp',o.x,o.z,40);puff(o.x,o.y+2,o.z,10,2,2);qdBald(()=>{if(QLM)qSag(o,pick(['Ich treibe ab!','Winken Sie dem Amt von mir!','Jemand soll mich zurückklapsen!','Das ist die falsche Strasse!','Bin gleich zurück. Hoffe ich.']))},500);if(my){inc('drleut');qdStups()}}}
// Während des Ausfalls trifft man auch im Sprung
QKLAPS.push(()=>{if(!qEreig(1))return false;let b=null,m=3;for(const o of QLEUT){if(o.kopf||o.k==='kind'||now-(o.qdt??-99)<1.200)continue;const h=qSchweb(o.i),d=hypot(o.x-P.x,o.z-P.z);if(h>.3&&d<m&&abs(o.y+h-P.y)<2.800&&qBlick(o.x-QX,o.z)){m=d;b=o}}if(!b)return false;qLeutWirf(b,(b.x-P.x)*.5+sin(P.yaw),(b.z-P.z)*.5+cos(P.yaw));return true});
QKLAPS.push(()=>{let b=null,m=2.200;for(const o of QDD){const d=hypot(o.x-P.x,o.z-P.z);if(d<m&&abs(o.y-P.y)<3&&qBlick(o.x-QX,o.z)){m=d;b=o}}if(!b||now-b.t<1)return false;const l=qlNah(2.500,qlFrei);if(l&&hypot(l.x-P.x,l.z-P.z)<m)return false;qAct('qdds',b.i,r2(sin(P.yaw)),r2(cos(P.yaw)));return true});

// ───────── Bilder ─────────
QATL.push(function*(){const S_=(n,t,bg,fg,b=330)=>qSchild('qd'+n,t,b,62,bg,fg,.72,'rgba(255,255,255,.35)');
 S_('post',['POST','Alles kommt zurück.'],'#ffc22e','#a81f1c',420);S_('helm',['KOPF UNTEN','Helme für jede Richtung'],'#30364d','#ffc22e');S_('past',['PASTETEN','Inhalt verhandelbar'],'#7a2f2a','#ffe9b8');S_('haar',['STEHT ALLES','Coiffeur'],'#8a3f68','#ffffff');
 S_('creme',['FAKTOR 900','Sonnencreme'],'#1f8fd6','#ffffff');S_('sock',['SOCKENVERKEHR','Links gegen rechts'],'#2f5a3a','#ffe9b8');S_('eis',['OBEN OFFEN','Eis, das hält'],'#d8506e','#ffffff');S_('fund',['FUNDBÜRO','Nach oben verloren'],'#4a4478','#ffffff');yield .2;
 // Regale an der Rückwand
 const R=(n,bg,f)=>qFeld('qr'+n,256,96,(x,w,h)=>{x.fillStyle=bg;x.fillRect(0,0,w,h);const r=rng(n.length*7+n.charCodeAt(0));for(let j=0;j<3;j++){const y=30+j*31;for(let i=0;i<13;i++)f(x,12+i*19.500,y,r,i,j);x.fillStyle='#6b4630';x.fillRect(0,y,w,4)}});
 const rund=(x,a,b,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(a,b,r,0,TAU);x.fill()},FA=['#d8322f','#ffc22e','#1f8fd6','#1fae9a','#fff6ea','#d8642e'];
 R('post','#f0d9a8',(x,a,y,r)=>{x.fillStyle='#c9a470';x.fillRect(a-8,y-25,17,25);for(let q=0;q<4;q++)if(r()<.7){x.fillStyle=r()<.2?'#f0b8b0':'#fffaf0';x.fillRect(a-6,y-4-q*4,13,3)}});
 R('helm','#c9b48a',(x,a,y,r,i,j)=>{x.fillStyle=FA[(i+j*2)%6];x.beginPath();x.arc(a,y-1,8,PI,0);x.fill();x.fillRect(a-10,y-3,20,3)});
 R('past','#fff0d0',(x,a,y,r)=>{x.fillStyle='#c98a3e';x.beginPath();x.moveTo(a-8,y-9);x.lineTo(a+8,y-9);x.lineTo(a+6,y);x.lineTo(a-6,y);x.fill();x.fillStyle='#e8b060';x.beginPath();x.ellipse(a,y-9,8,4+r()*2,0,PI,0);x.fill()});
 R('haar','#f4dbe6',(x,a,y,r,i,j)=>{if(i%3===0){rund(x,a,y-13,6,'#f2c09a');x.fillStyle=['#6b3f22','#e0b050','#a8482a','#1a1418'][(i/3+j)%4];x.beginPath();x.moveTo(a-7,y-14);x.lineTo(a-9,y-29);x.lineTo(a,y-22);x.lineTo(a+9,y-29);x.lineTo(a+7,y-14);x.fill()}else{x.fillStyle=FA[(i+j)%6];x.fillRect(a-4,y-15,8,15);x.fillRect(a-2,y-19,4,4)}});yield .4;
 R('creme','#e6f6fa',(x,a,y,r,i)=>{x.fillStyle=i%2?'#ffc22e':'#ff8a3a';x.fillRect(a-5,y-20,11,20);x.fillStyle='#fff';x.fillRect(a-5,y-13,11,6);x.fillRect(a-3,y-24,6,4)});
 R('sock','#dfe8d0',(x,a,y,r,i,j)=>{x.fillStyle=FA[(i*2+j)%6];x.fillRect(a-4,y-25,7,18);x.fillRect(a-4,y-10,13,7);x.fillStyle='rgba(255,255,255,.7)';x.fillRect(a-4,y-21,7,3)});
 R('eis','#fff4f6',(x,a,y,r,i,j)=>{x.fillStyle='#d89a4e';x.beginPath();x.moveTo(a-6,y);x.lineTo(a+6,y);x.lineTo(a,y-14);x.fill();rund(x,a,y+0,0,'#fff');rund(x,a,y-18,6.500,['#f6a8c0','#fff2c0','#a8d8b0','#8a5a3a'][(i+j)%4])});
 R('fund','#cfcbe6',(x,a,y,r,i,j)=>{const q=(i*5+j*3)%5;x.fillStyle=FA[(i+j)%6];if(q===0){x.fillRect(a-7,y-14,15,14);x.fillStyle='#4a3226';x.fillRect(a-3,y-17,7,3)}else if(q===1)rund(x,a,y-7,7,FA[i%6]);else if(q===2){x.fillRect(a-1,y-24,3,24);x.beginPath();x.arc(a,y-16,8,PI,0);x.fill()}else if(q===3){x.fillRect(a-7,y-6,15,6);x.fillRect(a-4,y-13,9,7)}else{x.strokeStyle=FA[i%6];x.lineWidth=2;x.strokeRect(a-7,y-9,6,6);x.strokeRect(a+1,y-9,6,6)}});yield .6;
 // Amt
 qSchild('qdamt',['AMT FÜR SCHWERKRAFT','Bitte unten bleiben.'],480,84,'#e8e4da','#30364d',.78);qFeld('qdnetz',224,144,(x,w,h)=>{x.strokeStyle='#d8c9a0';x.lineWidth=1.500;for(let i=0;i<=14;i++){x.beginPath();x.moveTo(i*16,0);x.lineTo(i*16,h);x.stroke()}for(let i=0;i<=9;i++){x.beginPath();x.moveTo(0,i*16);x.lineTo(w,i*16);x.stroke()}x.fillStyle='#d8322f';x.fillRect(0,0,w,5);x.fillRect(0,h-5,w,5);x.fillRect(0,0,5,h);x.fillRect(w-5,0,5,h)});
 const Q=(n,t,bg,fg)=>qFeld('qp'+n,112,146,(x,w,h)=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.strokeStyle=x.fillStyle=fg;x.lineWidth=4;x.strokeRect(6,6,w-12,h-12);x.textAlign='center';x.textBaseline='middle';t.forEach((l,i)=>{x.font=(t.length<4?25:22)+'px '+QSFO;x.fillText(l,w/2,h*(i+.75)/(t.length+.5),w-24)})});Q(1,['Unten','ist, wo','die Füsse','sind.'],'#ffc22e','#30364d');Q(2,['Heute','schon','gefallen?'],'#1f8fd6','#ffffff');Q(3,['Fest','halten','lohnt','sich.'],'#d8322f','#fff6ea');Q(4,['Mitarbeiter','des Monats:','Schraube','M12'],'#fff6ea','#2f5a3a');Q(5,['Tage ohne','Ausfall:','0'],'#30364d','#ff8a5a');
 qSchild('qs1',['1','Auskunft'],150,70,'#30364d','#ffc22e',.8);qSchild('qs2',['2','Formular B'],150,70,'#30364d','#ffc22e',.8);qSchild('qsn',['Dran ist: 17','Seit März'],170,60,'#1a1d2e','#ff6a4a',.8);qSchild('qsr',['VIEL','ETWAS','AUS'],84,110,'#fff6ea','#d8322f',.72);yield .8;
 qSchild('qdding',['DAS GROSSE DING','Grösstes seiner Art. Welcher Art, wird abgeklärt.'],440,76,'#d8642e','#fff',.8);qSchild('qdum',['UMFRAGE','Was ist es?'],150,70,'#fff6ea','#d8322f',.76);qSchild('qdsteh',['Bumerang-Verleih','Rückgabe erfolgt von selbst'],250,52,'#ffc22e','#a81f1c',.8);qSchild('qd7','7',44,60,'#ffc22e','#30364d',.8);
 qFeld('qdtep',150,150,x=>{x.fillStyle='#7a2f3a';x.fillRect(0,0,150,150);x.strokeStyle='#ffc22e';x.lineWidth=5;x.strokeRect(9,9,132,132);x.lineWidth=3;for(let i=0;i<5;i++){x.beginPath();x.arc(75,75,12+i*11,i,i+5);x.stroke()}});yield 1});

// ───────── Bauen: Läden ─────────
let qdUm=null,qdTa=null,qdTu=null;
const QDDE={ // was auf der Theke und davor steht; y: Oberkante der Theke, Ware bei x = b·0.2
 post:y=>{kBox(2.200,y,-.5,.9,.55,.6,'#fff6ea',0);for(let i=0;i<4;i++)kBox(2.200+i%2*.1,y+.56+i*.09,-.5,.6,.07,.42,i%2?'#f0d9a8':'#fff8ea',0);kCyl(-1.900,y,-.5,.1,.3,'#d8322f',8,1,0);for(const s of[-1,1]){kBox(s*4,.6,-1.500,1.300,1.500+s*.3,1.200,'#c9965a',1);kBox(s*4,2.100+s*.3,-1.500,.8,.7,.8,'#b98a4e',0);kBox(s*4.900,.6,5.100,.12,4.700,.12,'#fff6ea',0);kP('pri',M4(s*4.300,4.700,5.100,0,0,-s*PI/2,.8,1.200,.05),'#d8322f')}},
 helm:y=>{for(let i=0;i<5;i++)kP('dom 14',M4(1.100+i%3*.75,y+(i>2?.36:0),-.5+(i%2)*.1,0,0,0,.34),['#ffc22e','#d8322f','#1fae9a','#fff6ea','#1f8fd6'][i]);kBox(-3,.6,1.600,.9,1.100,.9,'#8f99b3',1);kP('sph 12 8',M4(-3,2.100,1.600,0,0,0,.36),'#e8c89a');kP('dom 14',M4(-3,2.200,1.600,0,0,0,.44),'#d8322f')},
 past:y=>{for(let i=0;i<9;i++){const l=i<5?0:i<8?1:2,x=[.9,1.350,1.800,2.250,2.700,1.200,1.700,2.200,1.700][i];kP('cyl 12 1.300',M4(x,y+l*.2,-.5,0,0,0,.17,.14,.17),'#c98a3e');kP('dom 12',M4(x,y+.14+l*.2,-.5,0,0,0,.22,.09,.22),'#e8b060')}kBox(3,.6,-2.400,1.500,2,1.200,'#8a4a34',1);kP('box',M4(3,1.200,-1.780,0,0,0,.8,.5,.05),hdr(3,1.100,.3))},
 haar:y=>{kCyl(1.700,y,-.5,.05,.9,'#8f99b3',8,1,0);kP('dom 16',M4(1.700,y+.8,-.5,0,0,0,.42,.5,.42),'#ff8ab4');for(const s of[-1,1]){kBox(s*2.700,.6,1.700,.8,.5,.8,'#8a3f68',1);kBox(s*2.700,1.100,2.050,.8,.8,.12,'#8a3f68',0)}},
 creme:y=>{for(let i=0;i<5;i++)kCyl(1+i*.4,y,-.5+(i%2)*.2,.12,.5,i%2?'#ffc22e':'#ff8a3a',10,.8,0);kP('cyl 16 1',M4(-3,.6,4.300,0,0,0,.42,.4,.42),'#ffffff');kP('cyl 16 1',M4(-3,1,4.300,0,0,0,.62,2.200,.42),'#ff8a3a')},
 sock:y=>{for(let i=0;i<7;i++)kP('box',M4(.9+i*.27,y,-.5,0,i,0,.16,.2+i%3*.14,.36),['#d8322f','#fff6ea','#1f8fd6'][i%3]);for(let i=0;i<8;i++)kP('box',M4(-3.300+i*.94,2.700,5.080,0,0,.1*sin(i*3),.2,.55,.08),['#d8322f','#ffc22e','#1f8fd6','#fff6ea'][i%4]);kBox(0,3.250,5.080,8,.03,.03,'#fff6ea',0)},
 eis:y=>{for(let i=0;i<4;i++){kP('cyl 10 .1',M4(.9+i*.45,y+.5,-.5,PI,0,0,.13,.45,.13),'#d89a4e');kP('sph 10 8',M4(.9+i*.45,y+.6,-.5,0,0,0,.17),['#f6a8c0','#fff2c0','#a8d8b0','#8a5a3a'][i])}kP('cyl 14 .1',M4(-2.900,3.100,4.300,PI,0,0,.55,2.300,.55),'#d89a4e');kP('sph 14 10',M4(-2.900,3.350,4.300,0,0,0,.7),'#f6a8c0')},
 fund:y=>{kBox(1.500,y,-.5,.8,.4,.5,'#8a5a3a',0);kP('sph 12 8',M4(2.200,y+.2,-.5,0,0,0,.2),'#1fae9a');kBox(-3,.6,1.800,1.200,.7,.8,'#a8683a',1);kBox(-2.900,1.300,1.800,.9,.5,.6,'#1f8fd6',0);kBox(3.100,.6,1.700,.8,1.700,.8,'#6b7a4a',1)}};
QBAU.push(function*(g){
 qdFM=QDFG.map(f=>{const o=new T.InstancedMesh(merge(f()),FAB,40);o.frustumCulled=false;o.castShadow=true;o.count=0;g.add(o);return o});qdFn=qdFM.map(()=>0);yield .08;
 let i=0;for(const k in QDH){const H=QDH[k];bau(()=>qdHaus(H,QDDE[k]),qM,g);qdB(H,'qd'+k,0,.95+H.h,H.d/2+2.240,0,H.b*.66,.96);qdB(H,'qr'+k,0,.6+H.h/2,-H.d/2+.2,0,H.b-.5,H.h-.2);for(const s of[-1,1])qdB(H,'fen',s*H.b/2,2.200,-.3,s*PI/2,1.400,1.400);yield .08+ ++i*.07}
 for(const H of QDWO){bau(()=>{kFrame(QX+H.x,QEB,H.z,H.w);qHaus(H.b,H.d,H.h,H.c,H.dc);kBox(0,.6,H.d/2,1.260,2.120,.06,'#2a1c14',0);kBox(H.b*.3,H.h+.8,-1,.6,1.300,.6,'#8a4a34',0);for(const s of[-1,1])kBox(s*H.b*.33,.6,H.d/2+1.200,.7,.4,.5,'#a84e28',0)},qM,g);for(const s of[-1,1]){qdB(H,'fen',s*H.b*.33,2,H.d/2,0,1.200,1.200);qdB(H,'fen',s*H.b/2,2,0,s*PI/2,1.200,1.200)}yield .7}
 // Türen der Wohnhäuser gehen auf
 qdTu=QDWO.map((H,i)=>{const q=new T.Group(),m=bauFrei(()=>{kFrame(0,0,0,0);kBox(.65,0,0,1.300,2.150,.1,i?'#2f5fa8':'#2f7d5b',0);kP('sph 8 6',M4(1.150,1.050,.09,0,0,0,.07),'#ffc22e');for(const y of[.3,1.250])kBox(.65,y,.05,.9,.65,.04,i?'#4a7cc4':'#48986f',0)},qM,q),[x,z]=qdW(H,-.65,H.d/2+.09);q.position.set(QX+x,QEB+.6,z);q.rotation.y=H.w;g.add(q);return q});
 // Der Riesenbrief über der Post dreht seine Runde und kommt zurück
 qdUm=mesh(merge([[RBX(4.400,2.900,.3),'#fff8ea',M4()],...[-1,1].flatMap(s=>[[RBX(2.750,.14,.36),'#d8322f',M4(s*1.050,.5,0,0,0,s*.62)],[LOFT([[0,.5,.1,0],[1.200,.75,.1,.1],[2.400,.35,.06,.3]],8).rotateY(s*PI/2),'#ffc22e',M4(s*2.100,.4,0,0,0,s*.35)]]),[RBX(.8,.8,.34),'#1f8fd6',M4(1.550,-.8,0)]]),FAB);g.add(qdUm);yield .78;
 // Bumerang-Ständer und Stempel
 bau(()=>{kFrame(QX+QDST[0],QEB,QDST[1],PI/2);kBox(0,0,0,1.900,.12,.7,QFA.h,1);for(const s of[-1,1])kBox(s*.85,0,0,.1,1.900,.1,QFA.h,0);kBox(0,1.150,0,1.800,.1,.1,QFA.h,0);kBox(0,1.850,.02,2.100,.5,.08,'#a81f1c',0);qTisch(1,-6.200,QEB,109.900,PI/2)},qM,g);qBild('qdsteh',QDST[0]+.07,QEB+2.100,QDST[1],PI/2,2,.42);
 // Briefkästen
 QDK.length=0;QDKO.forEach(([x,z],i)=>{QDK.push({i,x:QX+x,y:QEB,z,w:x<0?PI/2:-PI/2,t:-99,v:0,s:0});if(i!==5)addS({t:1,x:QX+x,z,r:.32,y0:QEB,y1:QEB+1.500,th:1})});
 qdKM=new T.InstancedMesh(merge([[cyl(.09,.11,.85,8),'#6b7486',M4(0,.42,0)],[RBX(.62,.6,.56),'#d8322f',M4(0,1.120,0)],[cyl(.31,.31,.56,18),'#d8322f',M4(0,1.420,0,PI/2)],[RBX(.44,.06,.03),'#1a1d2e',M4(0,1.330,.29)],[RBX(.36,.24,.02),'#fff6ea',M4(0,1.060,.29)],[RBX(.2,.03,.03),'#d8322f',M4(0,1.080,.295,0,0,.5)]]),SHINY,8);qdKF=new T.InstancedMesh(merge([[RBX(.04,.6,.05),'#ffc22e',M4(0,.3,0)],[RBX(.04,.22,.34),'#ffc22e',M4(0,.52,.16)]]),SHINY,8);for(const o of[qdKM,qdKF]){o.frustumCulled=false;o.castShadow=true;g.add(o)}
 // Kurstafel
 {const k=document.createElement('canvas');k.width=192;k.height=112;const tx=new T.CanvasTexture(k);tx.colorSpace=T.SRGBColorSpace;const H=QDH.sock,[x,z]=qdW(H,-H.b/2-.9,H.d/2+1.900),o=new T.Mesh(new T.PlaneGeometry(2.050,1.200),new T.MeshBasicMaterial({map:tx}));o.position.set(QX+x,QEB+2.300,z);o.rotation.y=H.w;g.add(o);qdTa={k,x:k.getContext('2d'),tx,v:-1,l:Array.from({length:15},(_,i)=>qdKurs(ck()-45+i*3))};bau(()=>{const[a,b]=qdW(H,-H.b/2-.9,H.d/2+1.840);kFrame(QX+a,QEB,b,H.w);kBox(0,1.600,0,2.200,1.360,.08,'#30364d',0);for(const s of[-1,1])kBox(s*.9,0,0,.12,1.600,.1,'#30364d',2)},qM,g)}
 yield 1});

// ───────── Bauen: Amt. Kein Dach, nur ein Netz. Das Dach ging 1998 ─────────
let qdBu=null;
QBAU.push(function*(g){const{x:X,z:Z}=QDA,W='#e4dfd2',T_='#5d6f8c',B='#8f99b3',o4=(x,z,b,t)=>{for(const s of[-1,1])for(const u of[-1,1])kP('cyl 6 1',M4(x+s*b,.0,z+u*t,0,0,0,.13,.12,.13),'#ffc22e')};
 bau(()=>{kFrame(QX+X,QEB,Z,0);const w=(x,z,b,t)=>{kBox(x,0,z,b,4.400,t,W,1);kBox(x,0,z,b+.08,.5,t+.08,T_,0);kBox(x,4.250,z,b+.2,.3,t+.2,T_,0)};
  w(0,-8.850,28,.3);w(13.850,0,.3,18);w(-13.850,-6.250,.3,5.500);w(-13.850,4.450,.3,9.100);for(const s of[-1,1])w(s*8.100,8.850,11.800,.3);kBox(0,3.500,8.850,4.400,1.050,.3,W,0);kBox(-13.850,3.200,-1.800,.3,1.350,3.500,W,0);
  kP('pri',M4(0,4.550,9.300,0,0,0,13.500,2.500,1.400),T_,.1);kP('pri',M4(0,4.700,10.020,0,0,0,11,1.900,.06),W,0);for(const x of[-5.900,-3.200,3.200,5.900]){kCyl(x,0,9.700,.5,.3,B,12,1,0);kCyl(x,.3,9.700,.36,4.100,'#f4f0e6',14,.85,1);kBox(x,4.300,9.700,.95,.25,.95,B,0)}
  for(const[x,z]of[[-13.700,-8.700],[13.700,-8.700],[-13.700,8.700],[13.700,8.700]])kBox(x,4.400,z,.25,1.100,.25,QFA.h,0)},qM,g);yield .3;
 bau(()=>{kFrame(QX+X,QEB,Z,0);
  // Schalter
  kBox(-5,0,-5.400,13,1.100,.8,'#7a8699',1);kBox(-5,1.100,-5.400,13.300,.08,1,'#e2b87a',0);for(const x of[-11.400,-5,1.400])kBox(x,1.100,-5.400,.12,2.100,.8,B,0);kBox(-5,3.100,-5.400,13.300,.7,.14,'#30364d',0);kBox(-.6,1.180,-5.300,.5,.5,.4,'#fff8ea',0);kBox(-3.800,1.180,-5.300,.5,.25,.4,'#f0d9a8',0);kBox(-9.600,1.180,-5.300,.6,.4,.1,'#1a1d2e',0);
  // Aktenschränke, Uhr, Globus verkehrt herum
  for(let i=0;i<6;i++){kBox(4.200+i*1.550,0,-8.200,1.450,2.300+i%2*.5,.9,i%2?'#8f99b3':'#7d8aa6',1);for(let j=0;j<4;j++)kBox(4.200+i*1.550,.3+j*.55,-7.730,1.100,.06,.05,'#30364d',0)}
  kBox(8,0,-5.800,3.600,1,1.300,QFA.h,1);kBox(8,1,-5.800,3.800,.08,1.500,'#e2b87a',0);o4(8,-5.800,1.700,.7);kP('sph 16 10',M4(9.200,1.620,-5.800,0,0,0,.42),'#1f8fd6');kP('tor 16 .080',M4(9.200,1.620,-5.800,.5,0,.4,.48),'#ffc22e');kBox(6.900,1.080,-5.800,.7,.12,.5,'#fff8ea',0);
  // Glorias Stange und Haltestangen
  for(const[x,z]of[[6.500,-3.350],[-3.500,.5],[3.500,.5],[-9.500,.3],[9.800,2.200]]){kCyl(x,0,z,.055,4.600,'#ffc22e',8,1,2);kCyl(x,0,z,.24,.1,B,10,1,0);kP('tor 12 .200',M4(x,1.500,z,PI/2,0,0,.16),'#d8322f')}
  // Wartebänke mit Schrauben
  for(const s of[-1,1]){kBox(s*6.300,.36,3.500,5.200,.1,.62,QFA.h,1);kBox(s*6.300,.5,3.830,5.200,.6,.08,QFA.h,0);for(const u of[-1,1]){kBox(s*6.300+u*2.300,0,3.500,.12,.4,.6,B,0);o4(s*6.300+u*2.300,3.500,.14,.36)}}
  // Nummernautomat, Kaffeetisch, Regler
  kBox(4.200,0,6.200,.7,1.300,.6,'#d8322f',1);kBox(4.200,1.300,6.200,.8,.35,.7,'#ffc22e',0);kBox(4.200,.95,5.880,.4,.06,.06,'#1a1d2e',0);o4(4.200,6.200,.42,.36);
  kCyl(QDTA[0],0,QDTA[1],.1,.8,B,8,1,1);kCyl(QDTA[0],.8,QDTA[1],.75,.08,'#fff6ea',20,1,0);kCyl(QDTA[0],0,QDTA[1],.4,.06,B,14,1,0);for(let i=0;i<5;i++)kP('cyl 6 1',M4(QDTA[0]+cos(i*1.260)*.6,.88,QDTA[1]+sin(i*1.260)*.6,0,0,0,.05,.05,.05),'#ffc22e');kBox(-12.900,0,6.300,1,1.900,1.600,'#30364d',1);kBox(-12.380,1.050,6.300,.06,.5,1,hdr(1.800,.8,.3),0);
  kBox(13.350,.6,-.5,.7,2,1.900,'#30364d',1);kP('tor 20 .12',M4(12.980,1.550,-.5,0,0,PI/2,.62),'#ffc22e');for(const z of[-1.300,.3])for(const y of[.8,2.400])kP('cyl 6 1',M4(12.980,y,z,0,0,PI/2,.09,.08,.09),'#ffc22e');
  // Topfpflanze: angeschraubt, wächst seitwärts
  kCyl(11.600,0,7.300,.4,.6,'#a84e28',12,1.200,1);for(let i=0;i<6;i++)kP('sph 8 6',M4(11.600-i*.28,.9+i*.16,7.300+sin(i*2)*.2,0,i,.5,.34,.12,.26),i%2?'#4f8a52':'#6fa85e');o4(11.600,7.300,.4,.4)},qM,g);yield .7;
 const b=(n,x,y,z,ry,w,h)=>qBild(n,X+x,QEB+y,Z+z,ry,w,h);b('qdamt',0,5.350,10.080,0,6.400,1.150);qBoden('qdnetz',X,QEB+5.400,Z,0,27.600,17.600);qBoden('qdtep',X+6.500,QEB+.045,Z-2.600,0,4.600,4);
 b('qs1',-8,3.450,-5.320,0,1.500,.68);b('qs2',-2,3.450,-5.320,0,1.500,.68);b('qsn',-5,3.450,-5.320,0,1.900,.68);b('qp1',-10.500,2.150,-8.690,0,1.300,1.700);b('qp4',-5.500,2.150,-8.690,0,1.300,1.700);b('qp5',-1,2.150,-8.690,0,1.300,1.700);b('qp2',13.690,2.500,4.600,-PI/2,1.700,2.200);b('qp3',-13.690,2.500,3,PI/2,1.700,2.200);b('qp1',8,2.500,8.690,PI,1.700,2.200);b('qp3',-6,2.500,8.690,PI,1.700,2.200);b('qsr',12.990,3.150,-.5,-PI/2,.95,1.150);
 for(const s of[-1,1]){b('fen',s*10.500,2.300,9,0,1.700,1.700);b('fen',s*8,2.300,9,0,1.700,1.700);for(const x of[-9,-3,3,9])b('fen',x,2.300,-9,PI,1.700,1.700)}for(const z of[-5,0,5])b('fen',14,2.300,z,PI/2,1.700,1.700);
 {const q=qdHb=new T.Group();bauFrei(()=>{kFrame(0,0,0,0);kP('box',M4(0,0,0,0,0,0,.09,.95,.12),'#c8d2da');kP('sph 12 8',M4(0,1,0,0,0,0,.17),'#d8322f')},qM,q);q.position.set(QX+X+12.850,QEB+1.550,Z-.5);g.add(q)}
 // Geliehene Bumerange auf dem Rücken, auch die der Mitspieler, und die am Ständer
 qdBu=new T.InstancedMesh(BUG,SHINY,20);qdBu.frustumCulled=false;qdBu.count=0;g.add(qdBu);yield 1});

// ───────── Bauen: das Ding ─────────
QBAU.push(function*(g){const G=qdDG=new T.Group();G.position.set(QX+QDD_[0],QEB,QDD_[1]);g.add(G);const F=['#d8322f','#ffc22e','#1fae9a','#1f8fd6','#8a5bc0','#ff8a3a'];
 const L=[[LOFT([[.9,1.600,1.500,0],[1.300,3,2.800,0],[2.200,3.550,3.400,0],[3.600,3.500,3.400,0],[4.700,2.700,2.600,0],[5.700,1.700,1.700,0],[6.500,1.550,1.500,0],[7.500,2.300,2.200,0],[8.700,2.500,2.350,0],[9.900,1.900,1.800,0],[10.700,.7,.7,0]],36).rotateX(-PI/2),p=>{if(p.y<4.400){const a=atan2(p.z,p.x)/TAU+1;return p.y>4.100||p.y<1.350?'#fff6ea':F[floor(a*6)%6]}if(p.y<6.900)return floor(p.y*2.500)%2?'#e8a0b4':'#d8708a';return sin(p.x*3.300)*sin(p.y*3.300)*sin(p.z*3.300)>.32?'#d8642e':'#e8c050'}],
  // drei Stiefel, Trompete, Hahn, Rad, Bommel, Henkel
  ...[0,1,2].flatMap(i=>{const a=i*TAU/3+.5,x=cos(a)*1.900,z=sin(a)*1.900;return[[cyl(.62,.55,1.700,14),'#3a4a7a',M4(x,.85,z)],[sph(14,9),'#3a4a7a',M4(x+cos(a)*.55,.3,z+sin(a)*.55,0,-a,0,1,.42,.62)]]}),
  [LIMB([[-1.500,7.700,0],[-3,7.300,0],[-4.300,7.500,0],[-5.300,8,0],[-6.200,8.500,0]],[.45,.5,.62,1,1.750],18),p=>p.x<-5.900?'#8a5a1a':'#dd9a2c'],[cyl(1.550,1.550,.05,20),'#2a1c14',M4(-6.200,8.480,0,0,0,PI/2-.5)],
  [LIMB([[1.800,8.300,0],[3.700,8.600,0],[4.500,8.200,0],[4.600,7.300,0]],[.4,.4,.42,.36],12),'#c8d2da'],[RBX(1.300,.2,.24),'#d8322f',M4(3.300,9.400,0)],[cyl(.1,.1,.8,8),'#c8d2da',M4(3.300,9,0)],
  [new T.TorusGeometry(1.100,.24,8,22),'#30364d',M4(0,6.200,2.100,.15)],[cyl(.3,.3,.3,10),'#ffc22e',M4(0,6.200,2.100,PI/2)],...[0,1,2].map(i=>[RBX(2.100,.1,.1),'#c8d2da',M4(0,6.200,2.100,0,0,i*PI/3)]),
  [new T.TorusGeometry(1.300,.2,8,18,PI),'#1fae9a',M4(0,9.500,-1.400,-.9)],[new T.IcosahedronGeometry(.8,2),p=>sin(p.x*14)*sin(p.y*14)*sin(p.z*14)>0?'#fff6ea':'#d8506e',M4(1.300,10.600,-.7)],[cyl(.12,.16,1.800,8),'#8f99b3',M4(0,11.300,0)]];yield .3;
 G.add(mesh(merge(L),SHINY));yield .6;qdPr=mesh(merge([[sph(10,8),'#d8322f',M4(0,0,0,0,0,0,.3)],...[0,1,2].map(i=>[RBX(2.700,.08,.5),i?'#fff6ea':'#ffc22e',M4(cos(i*TAU/3)*1.450,0,-sin(i*TAU/3)*1.450,.25,i*TAU/3,0)])]),SHINY);qdPr.position.y=12.200;G.add(qdPr);
 addS({t:1,x:QX+QDD_[0],z:QDD_[1],r:3.450,y0:QEB-1,y1:QEB+10.500});
 bau(()=>{const[X,Z]=QDD_;kFrame(QX+X,QEB,Z,0);for(let i=0;i<14;i++){const a=(i+.5)/14*TAU;if(abs(adiff(a,PI))<1.100)continue;kCyl(cos(a)*7,0,sin(a)*7,.09,1,'#ffc22e',8,1,0);const b=(i+1.500)/14*TAU;if(i<13&&abs(adiff(b,PI))>1.100)kP('box',M4((cos(a)+cos(b))*3.500,.8,(sin(a)+sin(b))*3.500,0,-(a+b)/2+PI/2,0,3.120,.06,.06),'#d8322f')}
  // Kurbelkasten, Tür 7 mit Podest, Urne, Schild
  kFrame(QX+X-3.300,QEB,Z+2.600,-.9);kBox(0,0,0,.7,1.250,.7,'#30364d',1);kFrame(QX+X-2.450,QEB,Z-2.450,-2.356);kBox(0,0,.2,1.500,.2,1,'#8f99b3',0);kBox(0,.2,0,1.500,2.300,.3,'#fff6ea',0);kBox(0,.2,.12,1.150,2.050,.12,'#2f7d5b',0);kP('sph 8 6',M4(.42,1.200,.22,0,0,0,.08),'#ffc22e');
  kFrame(QX+X-6.500,QEB,Z-6.500,-.8);kBox(0,0,0,.8,1.100,.6,'#d8322f',1);kBox(0,1.100,0,.9,.08,.7,'#fff6ea',0);kFrame(QX+X-6.900,QEB,Z+6,-PI/2);for(const s of[-1,1])kBox(s*2,0,0,.16,2,.16,QFA.h,0);kBox(0,1.300,0,5.200,1,.1,QFA.h,0)},qM,g);
 qBild('qdding',QDD_[0]-6.840,QEB+1.800,QDD_[1]+6,PI/2,5,.88);qBild('qdding',QDD_[0]-6.960,QEB+1.800,QDD_[1]+6,-PI/2,5,.88);qBild('qdum',QDD_[0]-6.500-sin(.8)*.31,QEB+.62,QDD_[1]-6.500+cos(.8)*.31,-.8,.75,.36);{const a=-2.356;qBild('qd7',QDD_[0]-2.450+sin(a)*.19,QEB+1.750,QDD_[1]-2.450+cos(a)*.19,a,.34,.46)}
 {const q=new T.Group();bauFrei(()=>{kFrame(0,0,0,0);kP('box',M4(0,0,0,0,0,0,.1,.75,.1),'#c8d2da');kP('cyl 10 1',M4(0,.7,0,PI/2,0,0,.07,.45,.07),'#d8322f')},qM,q);q.position.set(QX+QDD_[0]-3.300+sin(-.9)*.4,QEB+1,QDD_[1]+2.600+cos(-.9)*.4);q.rotation.y=-.9;g.add(q);qdDG.kurb=q}yield 1});
QWEG_.push(()=>{qdFM=[];qdFn=[];QDF.length=QDB.length=QDK.length=QDHE.length=0;qdKM=qdKF=qdUm=qdTa=qdTu=qdBu=qdHb=qdDG=qdPr=qdRW=null;qdSg=qdSv=qdCr=-99;qdKa={n:0,t:-99,w:0};qdDt={w:-99,t:-99,p:-99,k:0};P.buL=0;P.qdG=P.qdK=0});

// ───────── Leute ─────────
const QDT={rolf:qTracht(()=>['#d8322f','#30364d','#ffc22e',0,4,[[cyl(.27,.28,.16,18),'#a81f1c',M4(0,1.960,-.02)],[RBX(.34,.03,.2),'#1a1d2e',M4(0,1.890,.24)],[RBX(.42,.4,.16),'#8a5a3a',M4(.3,.95,.12)],[RBX(.44,.16,.17),'#a8683a',M4(.3,1.080,.12)],[RBX(.07,.9,.03),'#8a5a3a',M4(0,1.250,.27,0,0,.6)],...[-1,1].map(s=>[sph(8,6),'#c9ccd4',M4(s*.09,1.660,.235,0,0,s*.4,.1,.04,.04)])],{lang:1,schuh:'#1a1d2e'}]),
 gloria:qTracht(()=>['#6a5a9a','#3a3358','#ffc22e',2,3,[...qHelm('#fff6ea'),[RBX(.05,.4,.02),'#ffc22e',M4(0,1.180,.3)],[new T.TorusGeometry(.38,.05,6,18),'#d8322f',M4(0,.93,0,PI/2)],[RBX(.1,.1,.06),'#c8d2da',M4(0,.93,.42)]],{lang:1,schuh:'#30364d'}]),
 laden:qTracht(()=>['#fff6ea','#4a4a5a','#d8322f',4,0,[[RBX(.5,.75,.04),'#d8642e',M4(0,.98,.3)],...qHutK('#fff6ea')],{lang:1,schuh:'#5a3a24'}]),laden2:qTracht(()=>['#1fae9a','#30364d','#fff6ea',5,1,[[RBX(.5,.75,.04),'#fff6ea',M4(0,.98,.3)],...qHelm('#d8322f')],{schuh:'#5a3a24'}])};
const qdLeut=(...L)=>L.forEach(o=>QROH.push({qd:1,...o}));
{const ld=(k,v,w={})=>{const[x,z]=qdW(QDH[k],-.7,-1.600);qdLeut({v,k:'qd'+k,x,z,y:QEB+.6,yaw:QDH[k].w,w})};ld('post',QT.dorf3,{tuck:1});ld('helm',QDT.laden2);ld('past',QDT.laden);ld('haar',QT.dorf3,{zeig:1});ld('creme',QT.strand);ld('sock',QDT.laden2,{zeig:1});ld('eis',QDT.laden);ld('fund',QT.dorf1,{buch:1});
 const A=(x,z)=>({x:QDA.x+x,z:QDA.z+z,y:QEB,am:1}),sz=(x,v,w={})=>qdLeut({v,k:'qdwart',...A(x,3.350),yaw:PI,sitzt:1,w:{sit:1,uh:.02,...w}});
 qdLeut({v:QDT.rolf,k:'Rolf',name:'Rolf Retour',x:QDRO[0],z:QDRO[1],y:QEB,yaw:PI/2,w:{}},{v:QDT.gloria,k:'Gloria',name:'Gloria Lot',...A(6.500,-3.900),yaw:0,sitzt:1,w:{}},{v:QT.amt,k:'qdbea1',...A(-8,-6.500),yaw:0,w:{tuck:1}},{v:QT.amt,k:'qdbea2',...A(-2,-6.500),yaw:0,w:{buch:1}},{v:QT.amt,k:'qdkaf',...A(-10.900,4.900),yaw:.8,w:{}},{v:QT.amt,k:'qdamt',p:[[-61,129.500],[-52,131],[-45,134.400],[-39.500,131.500]],sp:1.100,am:1});
 sz(-8,QT.dorf2,{buch:1});sz(-6.300,QT.reis1);sz(-4.600,QT.dorf1,{ess:1});sz(5.300,QT.reis2,{buch:1});sz(7.200,QT.dorf3);
 // Kundschaft und Spaziergänger
 qdLeut({v:QT.reis2,k:'reis',x:-7.900,z:102.300,y:QEB+.6,yaw:-PI/2,w:{zeig:1}},{v:QT.dorf1,k:'qdkund',x:-7.700,z:92,y:QEB+.6,yaw:-PI/2-.3,w:{ess:1}},{v:QT.reis1,k:'reis',x:7.800,z:106.200,y:QEB+.6,yaw:PI/2,w:{}},{v:QT.dorf2,k:'qdkund',x:7.600,z:98.600,y:QEB+.6,yaw:PI/2+.3,w:{ess:1}},
  {v:QT.dorf3,k:'geh',p:[[0,122],[1,96],[-1,64]],sp:1.300},{v:QT.dorf1,k:'geh',p:[[2.500,66],[2.500,90],[36,90]],sp:1.500,ab:14},{v:QT.reis2,k:'reis',p:[[0,140],[0,100],[-2,72]],sp:1.700,ab:30},{v:QT.dorf2,k:'geh',p:[[-50,146.500],[-12,146],[0,136],[0,108]],sp:1.400,ab:22},
  ...[0,1,2].map(i=>({v:QT.kind,k:'kind',sc:.62+i*.04,kr:[0,79,2.400],sp:2.300,ph0:i*2.100,w:{}})));
 // Vor dem Ding streiten sich alle, was es ist
 [[-6.300,1.500,QT.reis1,{zeig:1}],[-6.700,-1.300,QT.dorf2,{}],[-5.700,4.600,QT.reis2,{buch:1}],[-7.600,-3.500,QT.dorf1,{zeig:1}],[-8.200,.2,QT.amt,{tuck:1}]].forEach(([x,z,v,w])=>qdLeut({v,k:'qdding',x:QDD_[0]+x,z:QDD_[1]+z,y:QEB,yaw:atan2(-x,-z),dg:1,w}))}
const qdS=(k,a,b)=>QSA[k]=[a,b||QSA.geh[1]];
qdS('Rolf',['Post! Alles kommt zurück!','Der Brief von 1996 war heute wieder da. Er sieht gut aus.','Nicht ducken. Das verwirrt ihn.'],['Retour!','Annahme verweigert!','Das kommt zurück, junger Pinguin!']);qdS('Gloria',['Nicht wackeln. Bitte. Niemand.','Ist der Boden noch da? Schauen Sie für mich nach.'],['Ich habe LOSGELASSEN!','1998! Es ist wieder 1998!','Wo ist meine Stange?']);
qdS('qdpost',['Bezirk 4 liegt an der Decke. Den macht niemand gern.','Porto? Einfach. Zurück ist gratis.'],['Bitte hinten anstellen! Ich bin hinten!']);qdS('qdhelm',['Kopf unten, Helm oben. Oder umgekehrt.','Der Amboss ist im Preis inbegriffen.'],['Hält! Haben Sie gesehen? Hält!']);qdS('qdpast',['Frisch aus dem Ofen. Der Ofen auch.','Was drin ist? Zuversicht.'],['Meine Kruste!','Das gibt Hausverbot! Für eine Minute!']);qdS('qdhaar',['Waschen, schneiden, festhalten?','Hier fallen die Haare nach oben. Spart das Föhnen.'],['Jetzt sitzt meine auch!']);
qdS('qdcreme',['Faktor 900. Darunter ist man ein Toast.','Mein Vorgänger hat zu viel genommen. Er rutscht noch.'],['Ausgerutscht. Berufskrankheit.']);qdS('qdsock',['Links steigt! Rechts fällt!','Kaufen Sie tief. Am Fuss.'],['Das drückt den Kurs!','Handel ausgesetzt!']);qdS('qdeis',['In der Waffel. Von unten.','Es tropft nicht. Es steigt.'],['Kalt! Im Kragen!']);qdS('qdfund',['Gestern abgegeben: ein Dienstag.','Haben Sie Ihren Verstand schon abgeholt?'],['Jetzt habe ich den Faden verloren. Liegt er hier?']);
qdS('qdbea1',['Auskunft gibt es. Antworten nicht.'],['Das war ein Angriff auf Schalter eins!']);qdS('qdbea2',['Ohne Formular A kein Formular B. Ohne B kein A.'],['Dafür gibt es Formular C!']);qdS('qdkaf',['Meiner ist angeschraubt. Ich trinke ihn mit dem Halm.','Pause seit neun. Welches Neun, ist offen.'],['Nicht den Kaffee! Ach so, mich.']);qdS('qdamt',['Ich kontrolliere, ob alles unten ist. Bis jetzt ja.','Bitte nicht hüpfen. Das zählt als Flugverkehr.'],['Unerlaubter Abflug!','Das melde ich! Mir!']);
qdS('qdwart',['Ich habe die 18. Seit März.','Mein Antrag auf Boden läuft.','War die 17 schon? Sagen Sie nichts.','Ich wollte nur nach dem Weg fragen.'],['Mein Platz! Mein warmer Platz!','Bin ich dran?']);qdS('qdkund',['Eins für mich, eins für die Decke.','Beim Kauen Mund zu. Sonst geht es.'],['Mein Znüni!','Es war noch warm!']);
qdS('qdding',['Es ist eine Giesskanne.','Unsinn. Das ist mein Onkel.','Gestern hatte es einen Henkel weniger.','Der Reiseführer sagt: «Ja.»','Es schaut mich an. Womit, weiss ich nicht.','Ich glaube, wir stehen hinten.','Das Amt führt es unter «Übriges».'],['Jetzt weiss ich es! … Nein. Wieder weg.','Es war das Ding! Ich schwöre!','Von hier unten sieht es aus wie eine Birne!']);

// ───────── Takt ─────────
const qdNB=QNETZ.push(()=>P.buL?P.bu?2:1:0)-1;let qdSp=0,qdSb=0,qdSw=0;
QTAKT.push(dt=>{if(!QLM||!qdKM)return;const e=qEreig(1);for(let i=QDB.length;i--;)if(now>=QDB[i][0])QDB.splice(i,1)[0][1]();
 // Schwerkraft im Amt
 if(!WELTTEIL.qdAlt){const f=WELTTEIL.qdAlt=WELTTEIL.schwer;WELTTEIL.schwer=()=>qdAus()&&qdImA(P.x-QX,P.z)&&P.y<QEB+9?.14:f()}
 // Eis: Schluckauf, jeder Hickser ein Hüpfer. Creme: rutschen
 if(P.qdK>0&&now>P.qdKt&&P.mode<2){P.qdK--;P.qdKt=now+1.300;SFX.hicks();qdLuft(P.vx,4+(5-P.qdK)*.9,P.vz);for(let i=0;i<3;i++)qdWurf(6,P.x-QX,P.y+1.200,P.z,rnd(-1,1),rnd(3,5),rnd(-1,1),.9)}
 if(P.qdG>now){if(P.mode===0&&P.sp>2.200){P.mode=1;P.vx=sin(P.yaw)*13;P.vz=cos(P.yaw)*13;SFX.quietsch()}if(P.mode===1&&hypot(P.vx,P.vz)>4){if(Math.random()<.5)puff(P.x,P.y+.1,P.z,1,1,1);const o=qlNah(1.300,o=>qlFrei(o)&&o.k!=='kind');if(o&&now>qdSw){qdSw=now+.4;qLeutWirf(o,P.vx,P.vz)}}}
 // Rolfs Wurf in der Pause des Gesprächs, und kurz vor der Rückkehr des eigenen Bumerangs ein Zeichen
 if(SPR.l===DKA[2].a&&SPR.i===1&&!P.qdRo){P.qdRo=1;qAct('qdro')}else if(!SPR.l.length)P.qdRo=0;
 if(P.bu&&!P.bu.z&&now-P.bu.t>buD-.5){P.bu.z=1;SFX.piep()}
 if((S.s.drselbst|0)!==qdSb){if(qdSb<(S.s.drselbst|0)&&(S.s.drselbst|0)<4&&play)qdBald(()=>toast('Beim Piepsen klapsen, dann fängst du ihn.'),700);qdSb=S.s.drselbst|0}
 const nah=qDa(0,92,150)||qDa(QDA.x,QDA.z,110)||qDa(...QDD_,110);qdFn.fill(0);
 for(let i=QDF.length;i--;){const f=QDF[i],t=now-f.t;if(t>=f.d){QDF.splice(i,1);f.dann?.(f.x+f.vx*f.d,f.y+f.vy*f.d-f.g*f.d*f.d/2,f.z+f.vz*f.d);continue}if(nah){const r=f.k===5?0:t*7;qdZeig(f.k,M4(QX+f.x+f.vx*t,max(QEB+.1,f.y+f.vy*t-f.g*t*t/2),f.z+f.vz*t,r+f.r*(f.k!==5),r*.7,0,f.s))}}
 // Leute: im Amt schweben oder liegen, beim Ausfall abtreiben, am Ding tanzen
 const aus=qdAus()?sst(0,1.200,now-qdSg)*(1-sst(7.200,8,now-qdSg)):0,viel=qdViel(),tanz=now-qdDt.t<6;
 for(const o of QLEUT){if(!o.qd)continue;
  if(o.am){let h=null;if(aus>0&&qSchweb(o.i)<.05)h={m:M4(0,aus*(1.700+sin(now*.9+o.i*2)),0,0,0,0).multiply(M4(0,.9,0,sin(now*.7+o.i)*.8*aus,0,sin(now*.6+o.i*2)*aus)).multiply(M4(0,-.9,0)),panik:1,sit:0,buch:0,ess:0,tuck:0};else if(viel)h={lie:1,sit:0,panik:0};else if(o.k==='Gloria')h=(S.dk|0)>8?null:(S.dk===2||S.dk===8)&&drF()?{wink:1}:{schieb:1};o.haltung=h}
  else if(o.dg)o.haltung=tanz?{up:1,zeig:0,buch:0}:null;
  if(o.qdt!==undefined){const t=now-o.qdt;if(t<qdStD&&e){const r=qdWeg(t,qdStD,11);o.ox=o.qdx*r;o.oz=o.qdz*r}else o.qdt=undefined}}
 for(const o of QLEUT)if(!o.qd&&o.qdt!==undefined){const t=now-o.qdt;if(t<qdStD&&e){const r=qdWeg(t,qdStD,11);o.ox=o.qdx*r;o.oz=o.qdz*r}else o.qdt=undefined}
 // Ausfall zählen
 if(e){if(qdEv.n!==e.n||!qdEv.an){qdEv.n=e.n;qdEv.z=0;qdEv.an=1}}else if(qdEv.an){qdEv.an=0;setBebe(.3);SFX.dumpf();if(qdEv.z)toast('Alles wieder unten. '+qdEv.z+'-mal angestupst.',1)}
 // Einer redet immer
 if(play&&now>qdSp&&!SPR.l.length){qdSp=now+5+Math.random()*5;const L=QLEUT.filter(o=>o.qd&&QSA[o.k]&&o.k!=='kind'&&qlFrei(o)&&(o.x-P.x)**2+(o.z-P.z)**2<180);if(L.length){const o=S.dk===1&&L.find(o=>o.k==='Rolf')||pick(L);qSag(o,o.k==='Rolf'&&S.dk===1?'Ist das ein BRIEF?':pick(QSA[o.k][0]))}}
 if(!nah){for(const o of qdFM)o.visible=false;qdKM.visible=qdKF.visible=qdBu.visible=false;return}
 // Herumstehendes, Tasse
 for(const o of QDD){const t=now-o.t,r=qdWeg(t,o.T,e?9:7),h=qSchweb(o.i+40),b=o.k===4?.27:0,f=t<o.T&&!e?abs(sin(t*PI/o.T*3))*2:0;o.x=QX+o.X+o.dx*r;o.z=o.Z+o.dz*r;o.y=QEB+h+f;qdZeig(o.k,h>.05||f?M4(o.x,o.y+.4,o.z,now*.7+t*(t<o.T?3:0),o.i,now*.5+o.i).multiply(M4(0,b-.4,0)):M4(o.x,QEB+b,o.z,0,o.i*1.300,0))}
 {const[x,z]=qdA(...QDTA),t=now-qdKa.t,y=QEB+.89;if(t<4){if(!(qdKa.g&&t<4))qdZeig(3,M4(QX+x+sin(t*2)*.2,y+.3*t+t*t*.55,z,t*1.500,t*3,0,1.400))}else if(t>9)qdZeig(3,M4(QX+x,y+qdKa.n*.05+aus*.0,z,0,(qdKa.n+(now-qdKa.w<.25?(now-qdKa.w)*4-1:0))*2.100,0,1.400))}
 for(let i=QDHE.length;i--;){const h=QDHE[i],o=h.by===NET.me?P:remotes.get(h.by);if(now-h.t>2.800||!o){QDHE.splice(i,1);continue}qdZeig(7,M4(o.x,o.y+1.180*(P.mode===2&&o===P?.5:1),o.z,0,o.yaw||0,0,1.050))}
 if(qdRW){const k=(now-qdRW.t)/buD;if(k>=1){sfxAt('drfang',qdRW.x,qdRW.z,40);puff(qdRW.x,qdRW.y,qdRW.z,14,2,3);qdRW=null}else{const[x,y,z]=buOrt(qdRW,k);qdZeig(0,M4(x,y+.35,z,0,now*20,0,2.200));if(qdRW.my&&!qdRW.h&&k>.3){const o=QLEUT.find(o=>o.k!=='Rolf'&&o.k!=='kind'&&qlFrei(o)&&hypot(o.x-x,o.z-z)<2.200);if(o){qdRW.h=1;qLeutWirf(o,1,.3)}}}}
 qdFM.forEach((o,k)=>{o.count=qdFn[k];o.visible=o.count>0;if(o.count)o.instanceMatrix.needsUpdate=true});
 // Kästen
 qdKM.visible=qdKF.visible=qdBu.visible=true;QDK.forEach((o,i)=>{const t=now-o.t,q=t<1.500?sin(t*26)*.35*(1-t/1.500):0;o.s=lerp(o.s,i===5&&hypot(P.x-o.x,P.z-o.z)<4.500&&!(P.bu)?1:0,1-exp(-dt*7));const m=M4(o.x,o.y-o.s*1.350,o.z,0,o.w,q,1,1+(t<.4?sin(t/.4*PI)*.25:0),1);qdKM.setMatrixAt(i,m);o.f=lerp(o.f||0,o.v>now?1:0,1-exp(-dt*9));qdKF.setMatrixAt(i,qdM.copy(m).multiply(M4(.34,1.100,0,(1-o.f)*1.900)))});qdKM.instanceMatrix.needsUpdate=qdKF.instanceMatrix.needsUpdate=true;
 // Bumerange am Ständer und auf Rücken
 let n=0;for(let i=0;i<5-(P.buL?1:0);i++)qdBu.setMatrixAt(n++,M4(QX+QDST[0]+.08,QEB+1.080,QDST[1]-.7+i*.35,PI/2,PI/2,0,.75));const rk_=o=>qdBu.setMatrixAt(n++,M4(o.x-sin(o.yaw)*.42,o.y+.75,o.z-cos(o.yaw)*.42,PI/2-.2,o.yaw,0,.9));if(P.buL&&!P.bu&&P.mode<5)rk_(P);for(const r of remotes.values())if(n<20&&!wWeg(r)&&qNetz(r,qdNB)===1)rk_(r);qdBu.count=n;qdBu.instanceMatrix.needsUpdate=true;
 // Riesenbrief: alle 24 s eine Runde über das Dorf
 {const c=ck()%24,k=c<7?c/7:0,f=sin(k*PI)*24,s=sin(k*TAU)*9;qdUm.position.set(QX-12+f,QEB+7.900+sin(now*1.300)*.15+sin(k*PI)*6,116+s-f*.5);qdUm.rotation.set(0,PI/2+k*TAU*2,k?sin(now*9)*.15:sin(now)*.05)}
 // Türen
 qdTu.forEach((q,i)=>{const t=now-(QDWO[i].auf??-99);q.rotation.y=QDWO[i].w-(t<2.200?sst(0,.15,t)*(1-sst(1.500,2.200,t))*1.900:0)});
 // Regler
 qdHb.rotation.x=lerp(qdHb.rotation.x,aus>0||qdAus()?1:viel?-1:0,1-exp(-dt*10));
 // Kurstafel
 {const v=qdKurs();if(v!==qdTa.v&&qDa(QDH.sock.x,QDH.sock.z,45)){const{x,l,tx}=qdTa;qdTa.v=v;l.push(v);if(l.length>16)l.shift();x.fillStyle='#14202a';x.fillRect(0,0,192,112);x.fillStyle='#ffe9b8';x.font='20px '+QSFO;x.fillText('LINKE SOCKE',10,24);x.fillStyle=l.length>1&&l[l.length-2]>v?'#ff6a4a':'#6ae08a';x.font='38px '+QSFO;x.textAlign='right';x.fillText(v,184,38);x.textAlign='left';x.strokeStyle=x.fillStyle;x.lineWidth=4;x.beginPath();l.forEach((w,i)=>x[i?'lineTo':'moveTo'](12+i*11,102-w*4));x.stroke();tx.needsUpdate=true}}
 // Das Ding
 if(qDa(...QDD_,140)){const w=now-qdDt.w,t=now-qdDt.t,q=w<1.200?sin(w*22)*.07*(1-w/1.200):0,h=t<6?abs(sin(t*7.500)):0,p=now-qdDt.p<6.500;qdDG.scale.set(1+q-h*.05,1-q+h*.08+.008*sin(now*1.500),1+q-h*.05);qdDG.position.y=QEB+h*1.100;qdDG.rotation.y=t<6?sin(t*3.750)*.35:0;qdPr.rotation.y+=dt*(p?26:1.200);qdDG.kurb.rotation.z=lerp(qdDG.kurb.rotation.z,-qdDt.k*TAU/2,1-exp(-dt*5));
  if(p&&qdPl(...QDD_)<9&&P.mode<5&&P.y<QEB+13){if(P.mode<2)toAir(0);if(P.mode===4){P.vy=lerp(P.vy,6.500,dt*5);if(Math.random()<.4)puff(P.x,P.y,P.z,1,1,1)}}}
});
// Wohin es in Kapitel 1, 2 und 8 geht. Rolf, der nächste freie Kasten, dann Gloria
QZIEL.push(dot=>{const k=S.dk|0,f=drF(),r=6+sin(now*5);if(k===1)dot(QX+QDRO[0],QDRO[1],'#ffc22e',r,'#fff');else if(k===2&&!f){for(const o of QDK)if(!(o.v>now))dot(o.x,o.z,'#ffc22e',4,'#fff')}else if(k===2||k===8&&f){const[x,z]=qdA(6.500,-3.900);dot(QX+x,z,'#ffc22e',r,'#fff')}});
// ═════════ Tiere: Känguru-Bahnhof, Schafstation, Emu-Hauptquartier. Modus 88 Känguru, 89 Emu, Ereignisse 0 und 2 ═════════
// Alles Bewegte rechnet aus ck(). Wer umgeworfen, geritten oder weggerollt wurde (o.los), läuft von seinem Ort an den berechneten Platz zurück
const QVK=[],QVS=[],QVE=[],QVG=[],QVU={};                                 // Kängurus, Schafe, Emus, Gepäck, Zeichner
const QVBEU=[45.500,5.300,52.500];                                        // Fundbeutel am Bahnhof
const qvSchaf0=[-138,58];                                                 // Dieses Schaf steht immer still. Darunter ist Platz für jemanden sehr Kleinen
Object.assign(SFX,{qvmaeh:()=>{const f=rnd(300,420);vox([f,f*1.080,f*.96,f*.9],.75,.32,{fo:[[700,4,1],[1500,5,.5]],type:'sawtooth',a:.04,vib:9,vr:9})},qvbox:()=>{hiss(300,.09,.8,1,90);tone(150,60,.14,.6,'sine',0,.002);tone(900,300,.05,.2,'square',.01,.002)},
 qvtuba:()=>{tone(87,82,.5,.5,'sawtooth',0,.04);tone(87,82,.5,.5,'sawtooth',.6,.04);tone(116,104,1.300,.5,'sawtooth',1.200,.05);tone(58,52,1.300,.4,'triangle',1.200,.05)}});

// ───────── Bahnen: Linienzug mit Länge. Hin rechts, zurück links ─────────
const qvBahn=(p,l=1.500)=>{const n=p.length,v=(q,i)=>{const a=q[max(0,i-1)],b=q[min(n-1,i+1)],d=hypot(b[0]-a[0],b[1]-a[1])||1;return[q[i][0]-(b[1]-a[1])/d*l,q[i][1]+(b[0]-a[0])/d*l]},r=[...p].reverse(),Q=[...p.map((_,i)=>v(p,i)),...r.map((_,i)=>v(r,i))];Q.push(Q[0]);return qvLang(Q)},
 qvLang=Q=>{const S_=[0];for(let i=1;i<Q.length;i++)S_.push(S_[i-1]+hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]));return{Q,S:S_,L:S_[S_.length-1]}},
 qvAuf=(B,s)=>{s=clamp(s,0,B.L);let i=0;while(i<B.S.length-2&&B.S[i+1]<=s)i++;const a=B.Q[i],b=B.Q[i+1],k=(s-B.S[i])/((B.S[i+1]-B.S[i])||1);return[lerp(a[0],b[0],k),lerp(a[1],b[1],k)]},
 qvOrt=(B,s,ring,r=1.800)=>{const m=v=>ring?(v%B.L+B.L)%B.L:v,a=qvAuf(B,m(s-r)),b=qvAuf(B,m(s+r));return[(a[0]+b[0])/2,(a[1]+b[1])/2,atan2(b[0]-a[0],b[1]-a[1])]};
const qvY=(x,z)=>gl(QX+x,z,qHoch(QX+x,z)+.8);
/** Wie qEreig(k), aber bis n Sekunden nach dem Ende */
const qvEr=(k,n)=>{const f=(a,t,i)=>a===k&&t>=0&&t<QEVN[k][0]+n?{t,d:QEVN[k][0],n:i}:null;if(qEvZ)return f(qEvZ[0],ck()-qEvZ[1],-1-round(qEvZ[1]));const c=ck(),i=floor(c/120);return f(QEVF[i%QEVF.length],c-i*120,i)};
const QVNETZ=r=>{const a=qNetz(r,QVN);return Array.isArray(a)?a:null};
const QVN=QNETZ.push(()=>{const m=P.mode===88&&P.qk?1:P.mode===89&&P.qe?2:0,w=P.qvW>now?1:0,f=P.qvF|0;return m||w||f?[m,m===1?P.qk.i:m===2?P.qe.i:0,f,w]:0})-1;
// Welche Tiere gerade geritten werden, für alle gleich
let qvBel=new Set();
const qvLos=(o,x,z)=>{o.los={x,z}};
// Läuft vom Ort o.los zum Platz b. Gibt true zurück, solange es unterwegs ist
function qvHeim(o,b,v,dt){const l=o.los;let bx=b[0],bz=b[1];if(l.p&&l.p.length){[bx,bz]=l.p[0]}const dx=bx-l.x,dz=bz-l.z,d=hypot(dx,dz),s=v*dt;if(d<=s+.05){if(l.p&&l.p.length){l.p.shift();return true}o.los=null;return false}l.x+=dx/d*s;l.z+=dz/d*s;l.w=atan2(dx,dz);return true}

// ───────── Gemeinsamer Schritt fürs Reiten: Klippen, feste Körper, Wasser, Decke ─────────
const qvWas=(x,z,y)=>gl(x,z,y+.3)<-.25;
function qvGeht(X,Z,st,hoch){const h=gl(X,Z,P.y),b=qBoden_(X,Z,P.y);if(qvWas(X,Z,P.y))return 2;if(b-P.y>st*2.300+.05||h-P.y>.78)return 1;for(let y=.95;y<=hoch;y+=.5)if(aIn(X,max(P.y,h)+y,Z,.34)&&!aIn(P.x,P.y+y,P.z,.34))return 1;return 0}
/** Bewegt P um dt. Gibt 0, 1 (angestossen) oder 2 (Wasser) zurück */
function qvSchritt(dt,hoch){const v=hypot(P.vx,P.vz),n=max(1,Math.ceil(v*dt/.14));let r=0;for(let i=0;i<n;i++){const dx=P.vx*dt/n,dz=P.vz*dt/n,st=hypot(dx,dz);if(st<1e-5)break;const q=qvGeht(P.x+dx,P.z+dz,st,hoch);if(!q){P.x+=dx;P.z+=dz}else{r=q;if(!qvGeht(P.x+dx,P.z,abs(dx),hoch))P.x+=dx;else if(!qvGeht(P.x,P.z+dz,abs(dz),hoch))P.z+=dz;else break}
  const x=P.x,z=P.z;aCollide(P,.5,1);if(qvWas(P.x,P.z,P.y)){P.x=x;P.z=z}}return r}
const qvDecke=hoch=>!!aIn(P.x,P.y+hoch,P.z,.1);
function qvAb(){const o=P.qk||P.qe,x=P.x-QX,z=P.z;if(o)qvLos(o,x,z);P.qk=P.qe=null;if(P.mode===88||P.mode===89){const y=gl(P.x,P.z,P.y);P.y=max(P.y,y);toAir(0);P.vy=5;const w=P.yaw+PI/2;P.vx=sin(w)*2.500;P.vz=cos(w)*2.500;P.safe=max(P.safe,now+1);SFX.jump()}}
QCTX.unshift(()=>P.mode===88?{l:'Aussteigen',f:qvAb}:P.mode===89?{l:'Absteigen',f:qvAb}:null);(QCTX.immer??={})[88]=1;QCTX.immer[89]=1;
QTAKT.push(()=>{if(P.mode!==88&&P.qk){qvLos(P.qk,P.x-QX,P.z);P.qk=null}if(P.mode!==89&&P.qe){qvLos(P.qe,P.x-QX,P.z);P.qe=null}});
// Nach allem, was mitreitet oder im Weg steht
function qvRamm(R,alle){let n=0;for(const q of ziele(P.x,P.y,P.z,R,P)){if(q.o===P.qk||q.o===P.qe||P.qvR?.get(q.o)>now||!alle&&(QVK.includes(q.o)||QVE.includes(q.o)))continue;if(!P.qvR||P.qvR.size>200)P.qvR=new Map();P.qvR.set(q.o,now+4);const dx=q.x-P.x,dz=q.z-P.z,d=hypot(dx,dz)||1;q.hit(dx/d,dz/d);n++}return n}

// ═════════ Kängurus ═════════
const qvKG=()=>[merge([[LIMB([[0,.68,-.24],[0,1,-.08],[0,1.340,.1],[0,1.620,.22]],[.33,.36,.25,.13],16),p=>p.z>.12+(p.y-1)*.42&&abs(p.x)<.2?'#efd6ac':'#b8763f'],[LIMB([[0,.74,-.4],[0,.42,-.85],[0,.13,-1.250],[0,.1,-1.700]],[.21,.13,.085,.045],10),p=>p.z<-1.400?'#7a4a28':'#b06d38'],
  [LIMB([[0,1.550,.2],[0,1.720,.28],[0,1.840,.32]],[.14,.1,.1],9),'#b8763f'],[sph(16,12),p=>p.z>.45?'#e2bd8c':'#b8763f',M4(0,1.880,.34,0,0,0,.135,.14,.17)],[LOFT([[0,.2,.19,0],[.14,.15,.13,-.02],[.24,.11,.1,-.03],[.28,.04,.04,-.03]],12),p=>p.z>.67?'#2a1d18':'#e2bd8c',M4(0,1.850,.44)],
  ...[-1,1].flatMap(s=>[[sph(10,8),'#b8763f',M4(s*.1,2.120,.24,-.15,0,-s*.22,.058,.2,.03)],[sph(8,6),'#f2b9a0',M4(s*.1,2.110,.262,-.15,0,-s*.22,.036,.15,.02)],[sph(8,6),'#1a1216',M4(s*.112,1.915,.42,0,0,0,.03,.036,.028)],[SPH,new T.Color(3,3,3),M4(s*.124,1.930,.44,0,0,0,.009)]]),
  [sph(18,12),'#dcb583',M4(0,.88,.28,0,0,0,.31,.29,.25)],[new T.TorusGeometry(.23,.035,7,20),'#c9945a',M4(0,1.070,.36,PI/2+.35)],[cyl(.215,.215,.015,18),'#4a2c1c',M4(0,1.066,.358,.35)],
  [RBX(.32,.12,.14),hdr(1.900,1.300,.15),M4(0,2.060,.3)],[RBX(.22,.05,.15),'#1d2433',M4(0,2.060,.3)]]),
 merge([[LIMB([[0,0,0],[0,-.2,.14],[0,-.22,.34]],[.07,.05,.045],7),'#b8763f'],[sph(12,9),'#d8322f',M4(0,-.22,.42,0,0,0,.105,.095,.12)],[cyl(.07,.07,.05,10),'#fff6ea',M4(0,-.22,.32,PI/2)]]),
 merge([[sph(14,10),'#a96834',M4(0,-.14,.04,.2,0,0,.15,.3,.24)],[LIMB([[0,-.32,.14],[0,-.52,-.02],[0,-.7,-.08]],[.09,.06,.05],8),'#9a5c2e'],[RBX(.13,.08,.66),'#7a4a28',M4(0,-.74,.14)],[new T.ConeGeometry(.035,.12,5),'#2a1d18',M4(0,-.75,.52,PI/2)]])];
/** Zeichner: neu(), put({x,y,z,yaw,sc},{f,box,nick,m}), fertig(). f: Sprungphase 0…1, −1 steht */
function qvKSchar(g,n){const[A_,B_,C_]=qvKG(),mk=(q,k)=>{const o=new T.InstancedMesh(q,FAB,k);o.frustumCulled=false;o.castShadow=true;o.count=0;g.add(o);return o},a=mk(A_,n),b=mk(B_,n*2),c=mk(C_,n*2),W=new T.Matrix4(),X=new T.Matrix4();let i=0;
 return{neu(){i=0},put(o,w={}){if(i>=n||(o.x-cam.position.x)**2+(o.z-cam.position.z)**2>4e4)return;const f=w.f??-1,l=f>=0,k=l?sin(clamp(f,0,1)*PI):0,t=now+(o.ph||0);W.copy(M4(o.x,o.y,o.z,0,o.yaw,0,o.sc||1.350));if(w.m)W.multiply(w.m);
  a.setMatrixAt(i,X.copy(W).multiply(M4(0,.75+(l?-.1*(1-k):.012*sin(t*2.100)),-.1,(w.nick||0)+(l?.08+.26*k:.03*sin(t*.9)),0,0)).multiply(M4(0,-.75,.1)));const X0=X.clone();const r=l?f<.5?lerp(1.050,.1,f*2):lerp(.1,-.75,f*2-1):0;
  for(const s of[-1,1]){const j=i*2+(s>0?1:0),p=w.box?w.box*(.6+.4*sin(now*26+(s>0?0:PI))):0;b.setMatrixAt(j,X.copy(X0).multiply(M4(s*.23,1.430,.2,-.15-p*1.500+(l?.35*k:.12*sin(t*1.300+s)),s*.12,0,1,1,1+p*.7)));c.setMatrixAt(j,X.copy(W).multiply(M4(s*.24,.78-(l?.1*(1-k):0),-.1,r,0,0)))}i++;return X0},
  fertig(){a.count=i;b.count=c.count=i*2;for(const o of[a,b,c]){o.visible=i>0;if(i)o.instanceMatrix.needsUpdate=true}}}}
// Runden: zwei Taxis am Bahnhof, vier unterwegs. Halt am Bahnhof, so lange sie wollen
const qvKR=[{st:[34,60.500,PI/2]},{st:[40.500,60.500,PI/2]},{p:[[42,58],[2,60],[2,36],[64,12],[66,-14],[66,-54]],h:14},{p:[[30,58.500],[0,60],[0,146],[70,141]],h:10,ph:40},{p:[[66,-20],[64,-60],[20,-60],[-176,-60]],h:6,ph:25},{p:[[-120,-22],[8,-22]],h:5,ph:9}];
const qvKZ=(o,t)=>{if(o.st)return[...o.st,-1,0];const T_=o.n*.8+o.h,u=((t+(o.p0||0))%T_+T_)%T_;if(u>=o.n*.8){const q=qvOrt(o.B,0,1);return[...q,-1,0]}const j=floor(u/.8),f=u/.8-j,e=clamp((f-.1)/.8,0,1),q=qvOrt(o.B,(j+e)*o.B.L/o.n,1);return[...q,f,sin(e*PI)*1.150]};
const qvKFrei=o=>!qvBel.has('k'+o.i)&&!(o.bo&&now-o.bo.t<1.800);
QCTX.push(()=>{if(P.mode>1)return null;let b=null,m=3.300;for(const o of QVK){const d=hypot(o.x-P.x,o.z-P.z);if(d<m&&abs(o.y-P.y)<2.600&&qvKFrei(o)&&(d<1.500||qBlick(o.x-QX,o.z))){m=d;b=o}}return b?{l:'Einsteigen',k:'k'+b.i,f:()=>qvKAuf(b)}:null});
function qvKAuf(o){P.qk=o;o.los=null;P.mode=88;P.x=o.x;P.z=o.z;P.y=gl(o.x,o.z,o.y+.5);P.yaw=o.yaw;P.vx=P.vz=0;P.pitch=P.roll=0;P.qks={vy:4,n:0,ld:now,jp:0,sp:0,an:0,g:0,T:.8,big:0};inc('drhops');SFX.drhops();if((S.s.drhops|0)<4){toast('Springen, wenn der Ring sich schliesst: grosser Satz',1);setTimeout(()=>{if(P.mode===88)toast('Klapsen wirft Gepäck aus dem Beutel')},2400)}}
const qvG=()=>17*(qEreig(1)?.4:1);
// Wann und wo kommt es auf? Für den Ring am Boden
function qvAufk(k){const G=qvG();let t=0,h=gl(P.x,P.z,P.y);for(let i=0;i<3;i++){const D=k.vy*k.vy+2*G*(P.y-h);t=(k.vy+sqrt(max(0,D)))/G;h=gl(P.x+P.vx*t,P.z+P.vz*t,P.y+.5)}return{t,x:P.x+P.vx*t,z:P.z+P.vz*t,h}}
function qvSatz(k){k.jp=k.rs=0;k.big=1;k.vy=14.300;k.ld=now;P.y+=.04;k.n++;inc('drsatz');gain(3+min(6,k.n));SFX.drgross();puff(P.x,P.y+.1,P.z,16,4,2);setBebe(.12);const c=(S.dk|0)===4?drN():0;toast(c?'Grosser Satz: '+c+' von 10'+(k.n>1?', '+k.n+' am Stück':''):k.n>1?k.n+' grosse Sätze am Stück':'Grosser Satz!',1);if(k.n===5){confetti(P.x,P.y+2,P.z,40);SFX.juhu?.()}}
QMODI[88]=(dt,wx,wz,mv,wy)=>{const k=P.qks;if(!k||!P.qk){P.mode=0;return}if(mv)k.an=1;
 if(mv)P.yaw+=clamp(adiff(wy,P.yaw),-1,1)*min(1,dt*3.600);const x=P.x-QX,h0=gl(P.x,P.z,P.y),st=gl(P.x+sin(P.yaw)*1.200,P.z+cos(P.yaw)*1.200,P.y)-h0,v=(k.an?I.dive?1.500:9.500:0)*(P.y-h0<.5?1/(1+max(0,st)*.55):1);
 P.vx=lerp(P.vx,sin(P.yaw)*v,1-exp(-dt*7));P.vz=lerp(P.vz,cos(P.yaw)*v,1-exp(-dt*7));const r=qvSchritt(dt,2.500);
 if(r===2&&now>(k.wt||0)){k.wt=now+4;sag_(P,'Es will nicht baden.',3)}if(k.rs&&now>k.rs){k.rs=0;k.n=0}P.sp=hypot(P.vx,P.vz);
 if(I.jp){const a=qvAufk(k);if(now-k.ld<=.14&&!k.big)qvSatz(k);else if(a.t<=.155)k.jp=1;else if(a.t>.3&&!k.sp){k.sp=1;k.n=0;SFX.btick?.();if((k.zf=(k.zf|0)+1)<4)toast('Zu früh. Warte auf den grünen Ring.')}}
 const y0=P.y;k.vy-=qvG()*dt;P.y+=k.vy*dt;if(k.vy>0&&qvDecke(2.700)){P.y=y0;k.vy=-1;SFX.dumpf();setBebe(.15)}
 const g=gl(P.x,P.z,max(P.y,y0));if(P.y<=g){P.y=g;if(k.vy<=0){const gross=k.big;if(gross){SFX.dumpf();setBebe(.22);puff(P.x,P.y+.1,P.z,22,5,2);if(qvRamm(3)>1)gain(6)}else{SFX.drhops();puff(P.x,P.y+.1,P.z,5,2,1)}
  k.ld=now;k.sp=0;if(k.jp)qvSatz(k);else{if(!gross)k.rs=now+.15;k.big=0;k.vy=qvG()*.4;k.jp=0}}}
 k.f=k.big?clamp(.5-k.vy/28.600,0,1):clamp(.5-k.vy/(qvG()*.8),0,1);P.pitch=P.roll=0};
QKAM[88]=()=>P.qks?.big?11.500:9.500;
// ───────── Gepäck aus dem Beutel. Fliegt, trifft, bleibt liegen, lässt sich weiterklapsen und benutzen ─────────
const qvGG=()=>[merge([[RBX(.62,.44,.36),'#c8d2da'],[RBX(.44,.03,.07),'#1d2433',M4(0,.225,-.07)],[RBX(.44,.03,.07),'#1d2433',M4(0,.225,.07)],[RBX(.4,.22,.05),'#d9a050',M4(0,.27,-.07)],[RBX(.06,.09,.07),'#1d2433',M4(.34,.03,0)]]),
 merge([[RBX(.12,1.150,.09),'#1fae9a'],[RBX(.13,.34,.13),'#fff6ea',M4(0,.46,.09)],[RBX(.14,.06,.14),'#5dc8f0',M4(0,.46,.12)]]),
 merge([[LIMB([[0,.05,-.1],[0,.3,0],[0,.5,.08]],[.14,.16,.07],9),'#c98a50'],[sph(12,9),'#c98a50',M4(0,.62,.14,0,0,0,.11,.11,.14)],[sph(8,6),'#2a1d18',M4(0,.6,.28,0,0,0,.03)],...[-1,1].flatMap(s=>[[sph(8,6),'#c98a50',M4(s*.07,.8,.1,0,0,-s*.2,.04,.14,.025)],[sph(6,5),'#1a1216',M4(s*.08,.65,.22,0,0,0,.022)],[RBX(.07,.05,.3),'#7a4a28',M4(s*.1,.02,.08)]]),[LIMB([[0,.08,-.1],[0,.05,-.4],[0,.08,-.6]],[.07,.045,.02],6),'#b8763f']]),
 merge([[sph(16,12),'#ffc22e',M4(0,0,0,0,0,0,.3,.3,.16)],[cyl(.24,.24,.02,18),'#fffdf6',M4(0,0,.155,PI/2)],[RBX(.03,.17,.02),'#1d2433',M4(0,.07,.175)],[RBX(.12,.03,.02),'#1d2433',M4(.05,0,.175)],...[-1,1].map(s=>[sph(10,8),'#d8322f',M4(s*.17,.31,0,0,0,0,.11,.09,.11)])]),
 merge([[sph(20,14),p=>p.y>.2&&p.z>.08&&hypot(p.x,p.z-.17)<.1?'#e9edf5':'#2f3f8f',M4(0,0,0,0,0,0,.34)]]),
 merge([[LOFT([[-.2,.62,.12,0,3],[0,.7,.16,0,3],[.18,.66,.12,0,3]],14),p=>sin(p.x*40)>0?'#d8322f':'#fff6ea',M4(0,.1,0)],...[-1,1].map(s=>[RBX(.26,.3,.13),s>0?'#fff6ea':'#d8322f',M4(s*.2,-.12,0,0,0,s*.12)])]),
 merge([[RBX(.86,.6,.3),'#a8683a'],[RBX(.88,.07,.32),'#5a3f2b',M4(0,.12,0)],[RBX(.26,.05,.06),'#1d2433',M4(0,.34,0)],[RBX(.2,.14,.02),'#1f8fd6',M4(-.2,-.1,.16)],[RBX(.16,.16,.02),'#ffc22e',M4(.22,-.12,.16)]])];
const QVGN=['Toaster','Zahnbürste','Känguru','Wecker','Bowlingkugel','Unterhose','Koffer'],QVGR=[.24,.2,.05,.3,.34,.28,.32];
function qvWurf(x,y,z,w,v=13,hy=4.500){const k=P.qvGk=((P.qvGk??floor(Math.random()*7))+1+floor(Math.random()*3))%7;qAct('qvw',k,r2(x-QX),r2(y),r2(z),r2(sin(w)*v),hy,r2(cos(w)*v));inc('drbeut');return k}
QEV.qvw=(by,my,k,x,y,z,vx,vy,vz)=>{if(QVG.length>13)QVG.shift();QVG.push({k:num(k,0,6)|0,x:QX+num(x,-230,230),y:num(y,-2,80),z:num(z,-230,230),vx:num(vx,-30,30),vy:num(vy,-5,15),vz:num(vz,-30,30),t:now,my,h:new Set(),yaw:atan2(num(vx,-30,30),num(vz,-30,30)),dr:0});sfxAt('swing',QX+num(x,-230,230),num(z,-230,230),50)};
QEV.qvgk=(by,my,x,z,dx,dz)=>{x=QX+num(x,-230,230);z=num(z,-230,230);let b=null,m=3;for(const o of QVG){const d=hypot(o.x-x,o.z-z);if(d<m){m=d;b=o}}if(!b)return;Object.assign(b,{ru:0,t:now,my,h:new Set(),vx:num(dx,-1,1)*12,vz:num(dz,-1,1)*12,vy:4});sfxAt('slap',b.x,b.z,50)};
QKLM[88]=()=>{const k=qvWurf(P.x+sin(P.yaw)*1.300,P.y+1.900,P.z+cos(P.yaw)*1.300,P.yaw,P.sp+11,4);if((S.s.drbeut|0)<12||Math.random()<.25)toast(pick([['Ein Toaster. Noch warm.','Fremder Toaster, freier Flug.'],['Eine Zahnbürste. Gebraucht.'],['Noch ein Känguru. Kleineres.','Da war noch jemand drin.'],['Ein Wecker. Er war vor dir da.'],['Eine Bowlingkugel. Darum der Rücken.'],['Eine Unterhose. Nicht deine. Hoffentlich.'],['Ein Koffer. Er wollte nach Zürich.']][k]))};
const qvGNah=R=>{let b=null,m=R;for(const o of QVG)if(o.ru){const d=hypot(o.x-P.x,o.z-P.z);if(d<m&&abs(o.y-P.y)<1.500&&qBlick(o.x-QX,o.z)){m=d;b=o}}return b};
const QVGB=[o=>{S.en=min(magen(),S.en+18);SFX.pling();SFX.eat();o.weg=1;toast('Toast. Von unten gebräunt.')},()=>{SFX.spuel();confetti(P.x,P.y+1,P.z,16);toast('Schnabel geputzt. Alle Zähne. Beide.');gain(3)},o=>{SFX.klatsch?.();o.vy=6;o.vx=o.vz=0;o.ru=0;o.t=now;toast('High Five mit dem Känguru vom Känguru')},
 o=>{SFX.klingel();let n=0;for(const q of QLEUT)if(hypot(q.x-o.x,q.z-o.z)<16){q.hf=now+n*.12;if(n++<3)qSag(q,pick(['Schon Dienstag?','Ich war wach! Fast!','Noch fünf Minuten!']))}toast(n?n+' Leute geweckt':'Niemand schläft hier')},o=>{const w=P.yaw;qAct('qvgk',r2(o.x-QX),r2(o.z),r2(sin(w)),r2(cos(w)))},()=>{S.s.qvho=1;P.qvH=now+30;SFX.wupp();toast('Sitzt wie angegossen. Auf dem Kopf.')},o=>{o.weg=1;SFX.gate();qvWurf(o.x,o.y+.6,o.z,P.yaw+1,3,6);toast('Im Koffer war noch mehr Gepäck')}],
 QVGL=['Toast essen','Zähne putzen','High Five','Wecker stellen','Kegeln','Unterhose anziehen','Koffer öffnen'];
QCTX.push(()=>{if(P.mode>1)return null;const o=qvGNah(1.700);return o?{l:QVGL[o.k],k:'g'+o.k,f:()=>QVGB[o.k](o)}:null});
function qvGTakt(dt){for(let i=QVG.length;i--;){const o=QVG[i];if(o.weg||now-o.t>(o.ru?40:12)||o.y<-3){QVG.splice(i,1);puff(o.x,o.y+.3,o.z,6,2,2);continue}if(o.ru){if(o.k===2){const a=now*1.500+i;if(now-o.t>4&&now-o.t<30){o.x+=sin(o.yaw)*dt*1.500;o.z+=cos(o.yaw)*dt*1.500;o.yaw+=dt*.8;o.y=gl(o.x,o.z,o.y+.5)+abs(sin(a*3))*.4}}continue}
  o.vy-=15*dt;const X=o.x+o.vx*dt,Z=o.z+o.vz*dt;if(aIn(X,o.y+.2,Z,.15)){o.vx*=-.4;o.vz*=-.4}else{o.x=X;o.z=Z}o.y+=o.vy*dt;o.dr+=dt*9;const h=gl(o.x,o.z,o.y+.4),v=hypot(o.vx,o.vz);
  if(o.y<h+QVGR[o.k]){o.y=h+QVGR[o.k];if(h<-.2){puff(o.x,.1,o.z,20,3,5);sfxAt('splash',o.x,o.z,50);o.weg=1;continue}if(abs(o.vy)>2.500){sfxAt(o.k===3?'pling':'dumpf',o.x,o.z,40);o.vy=-o.vy*(o.k===2?.6:.38)}else o.vy=0;const f=o.k===4?.985:.62;o.vx*=f;o.vz*=f;if(v<.6&&o.vy===0){o.ru=1;o.t=now}}
  if(o.my&&v>2.500)for(const q of ziele(o.x,o.y-.5,o.z,1.450,P)){if(o.h.has(q.o)||q.o===P.qk)continue;o.h.add(q.o);const l=v||1;q.hit(o.vx/l,o.vz/l);gain(2);if(o.k!==4){o.vx*=.5;o.vz*=.5;o.vy=max(o.vy,3)}}
  if(o.my)for(const r of remotes.values())if(!o.h.has(r)&&!r.weg&&hypot(r.x-o.x,r.z-o.z)<1.200&&abs(r.y-o.y)<1.500){o.h.add(r);act('slap',r.id,r2(o.vx/(v||1)),r2(o.vz/(v||1)),8)}}
 const n=[0,0,0,0,0,0,0];for(const o of QVG){const m=QVU.g[o.k];if(n[o.k]>5)continue;m.setMatrixAt(n[o.k]++,o.ru?M4(o.x,o.y,o.z,o.k===1?PI/2:0,o.yaw):o.k===4?M4(o.x,o.y,o.z,o.dr,o.yaw,0):M4(o.x,o.y,o.z,o.dr,o.yaw,o.k===2?0:o.dr*.6))}
 if(P.qvH>now&&P.mode!==88)QVU.g[5].setMatrixAt(n[5]++,M4(P.x,P.y+1.340*scl(),P.z,0,P.yaw,PI,scl()*.95));QVU.g.forEach((m,k)=>{m.count=n[k];m.visible=n[k]>0;if(n[k])m.instanceMatrix.needsUpdate=true})}
// ───────── Klaps aufs Känguru: Es boxt zurück ─────────
const qvNah=(L,R,f)=>{let b=null,m=R;for(const o of L){if(!f(o))continue;const d=hypot(o.x-P.x,o.z-P.z);if(d<m&&abs(o.y-P.y)<2.400&&(d<1||qBlick(o.x-QX,o.z))){m=d;b=o}}return b};
QEV.qvkk=(by,my,i,dx,dz)=>{const o=QVK[num(i,0,9)|0];if(!o||!qvKFrei(o))return;o.bo={t:now,dx:num(dx,-1,1),dz:num(dz,-1,1),my,x:o.x-QX,z:o.z,y:gl(o.x,o.z,o.y+.3)};sfxAt('slap',o.x,o.z,50);puff(o.x,o.y+1.800,o.z,12,3,3);if(my){gain(5);inc('drboxer')}};
function qvKTakt(dt){const t=ck();QVU.k.neu();
 for(const o of QVK){const z=qvKZ(o,t);if(qvBel.has('k'+o.i))continue;let[x,zz,w,f,h]=z,m=null,box=0,nick=0;
  if(o.bo){const q=now-o.bo.t;x=o.bo.x;zz=o.bo.z;h=0;f=-1;w=atan2(-o.bo.dx,-o.bo.dz);if(q<.45)nick=-sin(q/.45*PI)*.7;else if(q<1.300){box=1;if(!o.bo.s){o.bo.s=1;if(o.bo.my&&hypot(P.x-o.x,P.z-o.z)<3.500&&abs(P.y-o.y)<1.500&&P.mode<3){SFX.qvbox();hitMe(sin(w),cos(w),10,'Känguru, linke Gerade')}else if(o.bo.my){SFX.swing();toast('Ausgewichen! Das Känguru nickt anerkennend.');gain(8)}}}else if(q>1.800){qvLos(o,x,zz);o.bo=null}}
  else if(o.los){if(qvHeim(o,z,11,dt)){x=o.los.x;zz=o.los.z;w=o.los.w??w;f=(now/.6+o.i*.3)%1;h=sin(f*PI)*1.100}}
  o.x=QX+x;o.z=zz;const da=qDa(x,zz,190);o.y=(da?qvY(x,zz):qHoch(QX+x,zz))+h;o.yaw=o.yaw===undefined?w:o.yaw+adiff(w,o.yaw)*min(1,dt*9);if(!da)continue;const s=qSchweb(o.i+40);QVU.k.put(s>.05?{...o,y:o.y+s+1,yaw:o.yaw+now*.4}:o,{f,box,nick})}
 if(P.mode===88&&P.qk){const k=P.qks,K={x:P.x,y:P.y,z:P.z,yaw:P.yaw,ph:0,sc:1.450};qvSitz(avatar,K,QVU.k.put(K,{f:k.f}))}
 for(const r of remotes.values())if(r.mode===88&&!r.weg){const b=gl(r.x,r.z,r.y+.3),h=r.y-b;r.qvv=lerp(r.qvv||0,(r.y-(r.qvy??r.y))/max(dt,.01),min(1,dt*12));r.qvy=r.y;const K={x:r.x,y:r.y,z:r.z,yaw:r.yaw,ph:1,sc:1.450};qvSitz(r.o,K,QVU.k.put(K,{f:h<.08?.02:clamp(.5-r.qvv/14,0,1)}))}
 QVU.k.fertig();qvRing()}
// Im Beutel: nur Kopf und Schultern schauen heraus
function qvSitz(a,K,M){if(!a||!M)return;a.position.set(0,1.070,.33).applyMatrix4(M);a.position.y-=.62*a.scale.y}
function qvRing(){const R=QVU.r,k=P.qks;if(P.mode!==88||!k){R.visible=false;return}const a=qvAufk(k),q=k.jp||a.t<=.15||now-k.ld<.12&&!k.big,rot=k.sp,[gx,gz]=gradL(a.x,a.z,a.h+.2),n=new V3(-gx,1,-gz).normalize(),Q=new T.Quaternion().setFromUnitVectors(new V3(0,1,0),n),e=q?0:clamp(a.t/.8,0,1.600);
 const c=rot?QVU.rc[2]:q?QVU.rc[1]:QVU.rc[0];const put=(i,s)=>{R.setMatrixAt(i,new T.Matrix4().compose(new V3(a.x,a.h+.14,a.z),Q,new V3(s,1,s)));R.setColorAt(i,c)};put(0,1.150);put(1,1.150+2.400*e);R.instanceMatrix.needsUpdate=R.instanceColor.needsUpdate=true;R.visible=true}

// ═════════ Schafe ═════════
// 0 steht fest, 1 bis 30 weiden. Ereignis 2: Alle ausser 0 stehen auf der Hauptstrasse
const qvZ=(i,n)=>{const v=sin(i*91.700+n*37.300)*43758.545;return v-floor(v)},qvWiese=(i,n)=>[-155+qvZ(i,n)*48,46+qvZ(i+50,n)*24],qvPlatz=i=>[-3.300+(i*7%5)*1.650+qvZ(i,3)*.5,62+(i*11%30)*2.080];
const qvTor=qvLang([[-108,50],[-102,50],[-70,54],[-14,70],[-3,72]]);
const qvSB=(i,t)=>{const T_=11+i%5,u=t/T_+qvZ(i,9)*7,n=floor(u),k=clamp((u-n)*T_/3.500,0,1),a=qvWiese(i,n-1),b=qvWiese(i,n),f=k*k*(3-2*k);return[lerp(a[0],b[0],f),lerp(a[1],b[1],f),atan2(b[0]-a[0],b[1]-a[1]),k<1?hypot(b[0]-a[0],b[1]-a[1])/3.500*(.3+sin(k*PI)):0]};
function qvSBasis(o,t,e){const i=o.i;if(!i)return[...qvSchaf0,.6,0];const w=qvSB(i,t);if(!e||o.hm===e.n)return w;const p=qvPlatz(i),A=qvSB(i,t),k=e.t<9?clamp((e.t-i*.05)/7,0,1):e.t<e.d?1:clamp(1-(e.t-e.d-i*.06)/15,0,1);if(k>=1)return[p[0],p[1],qvZ(i,5)*TAU,0,1];if(k<=0)return w;
 const s=k*(qvTor.L+60)-30,q=(i%5-2)*.8;if(s<0){const f=(s+30)/30;return[lerp(A[0],-108,f),lerp(A[1],50+q,f),atan2(-108-A[0],50-A[1])+(e.t>e.d?PI:0),6]}if(s>qvTor.L){const f=(s-qvTor.L)/30;return[lerp(-3,p[0],f),lerp(72+q,p[1],f),p[1]>72===e.t<e.d?0:PI,6]}const r=qvOrt(qvTor,s);return[r[0],r[1]+q,r[2]+(e.t>e.d?PI:0),6]}
const qvSG=()=>[merge([[LOFT([[-.52,.2,.26,.74],[-.4,.46,.5,.74],[0,.52,.56,.74],[.36,.44,.48,.76],[.5,.2,.26,.84]],14),'#f0c9b4'],[LIMB([[0,.86,.42],[0,1.020,.62]],[.14,.11],8),'#3a3230'],[LOFT([[0,.24,.25,0],[.16,.2,.19,-.03],[.3,.13,.12,-.06],[.33,.05,.05,-.06]],12),p=>p.z>.93?'#6a5650':'#2f2826',M4(0,1.080,.6)],...[-1,1].flatMap(s=>[[sph(8,6),'#2f2826',M4(s*.17,1.100,.62,0,0,s*.5,.1,.035,.05)],[sph(8,6),'#fff',M4(s*.092,1.130,.74,0,0,0,.042)],[sph(6,5),'#1a1216',M4(s*.1,1.130,.775,0,0,0,.02)]])]),
 merge([...Array.from({length:22},(_,i)=>{const a=i*2.399,y=1-(i+.5)/11,r=sqrt(max(0,1-y*y));return[new T.IcosahedronGeometry(.24,1),p=>{const n=sin(p.x*17)*sin(p.y*19)*sin(p.z*15);return n>.1?'#ffffff':n<-.2?'#d9d2c6':'#f1ece2'},M4(cos(a)*r*.36,y*.32,sin(a)*r*.5)]}),[sph(12,9),'#e9e2d6',M4(0,0,0,0,0,0,.42,.4,.55)]]),
 merge([[cyl(.055,.045,.42,6),'#2f2826',M4(0,-.21,0)]])];
const qvWolle=o=>o.sh?sst(25,70,now-o.sh):1;
/** Schaf rollt als Kugel. Die Strecke steht vorher fest, damit alle dasselbe sehen */
function qvRoll(o,dx,dz,my){let d=0;const x=o.x,z=o.z;let y=o.y;for(let q=.6;q<=13;q+=.6){const X=x+dx*q,Z=z+dz*q,h=gl(X,Z,y+.5);if(h<-.1||h-y>.9||aIn(X,h+.8,Z,.4))break;y=h;d=q}o.r={t:now,x,z,y:o.y,dx,dz,d,my,h:new Set([o])};o.los=null;sfxAt('slap',x,z,50);sfxAt('qvmaeh',x,z,60);puff(x,o.y+.8,z,12,3,2)}
QEV.qvr=(by,my,i,dx,dz)=>{const o=QVS[num(i,0,30)|0];if(!o||!o.i||o.r)return;dx=num(dx,-1,1);dz=num(dz,-1,1);const l=hypot(dx,dz)||1,e=qvEr(2,0);qvRoll(o,dx/l,dz/l,my);if(e&&o.dorf&&o.hm!==e.n){o.hm=e.n;if(my){if(P.qvKn!==e.n){P.qvKn=e.n;P.qvKg=0}P.qvKg++;inc('drkegel');gain(4);if(P.qvKg!==10)toast(P.qvKg+(P.qvKg>1?' Schafe':' Schaf')+' gekegelt',1);else{geld(12);gain(40);confetti(P.x,P.y+2,P.z,70);SFX.fanfare();toast('Zehn Schafe! 12 Stäbli vom Verkehrsamt',1)}}}else if(my){gain(4);inc('drschaf')}};
const qvSchub=(o,dx,dz)=>qAct('qvr',o.i,r2(dx),r2(dz));
QEV.qvs=(by,my,i)=>{const o=QVS[num(i,0,30)|0];if(!o||!o.i||qvWolle(o)<.9)return;o.sh=now;sfxAt('schnipp',o.x,o.z,40);sfxAt('qvmaeh',o.x,o.z,50);puff(o.x,o.y+.9,o.z,26,3,3,3);sag_(o,pick(['Mäh. Zugig.','Mäh! Endlich Sommer.','Mäh. Das war mein Sonntagspulli.']),1.500);if(my){inc('drschur');gain(6);P.qvW=now+75;SFX.wupp();toast((S.s.drschur|0)<3?'Du trägst jetzt Wolle. Die Schafe halten dich für eines.':'Frische Wolle. Kratzt.',1)}};
QEV.qvwl=(by,my,i)=>{const o=QLEUT[num(i,0,999)|0];if(!o)return;o.qvW=now+45;sfxAt('wupp',o.x,o.z,40);puff(o.x,o.y+1,o.z,14,2,2);qSag(o,pick(['Mäh? Ich meine: Danke?','Steht mir. Sagt meine Mutter. Mäh.','Warum schauen mich die Schafe so an?']))};
QCTX.push(()=>{if(P.mode>1)return null;const o=qvNah(QVS,2,o=>o.i&&!o.r&&qvWolle(o)>.9);return o?{l:'Scheren',k:'s',f:()=>qAct('qvs',o.i)}:null});
// Kleine Verhandlung: Wer Wolle trägt und jemanden klapst, zieht sie ihm über
QKLAPS.unshift(()=>{if(!(P.qvW>now)||P.mode>1)return false;const o=qlNah(2.300,o=>qlFrei(o)&&o.k!=='kind'&&o.k!=='qvSch');if(!o||qvNah(QVS,1.800,o=>o.i&&!o.r))return false;P.qvW=0;qAct('qvwl',o.i);gain(5);toast('Wolle verschenkt. Ungefragt.');return true});
function qvSTakt(dt){const t=ck(),e=qvEr(2,17),U=QVU,W=new T.Matrix4(),X=new T.Matrix4();let n=0,b=0;const wol=(M,s,c)=>{if(n<U.w.instanceMatrix.count){U.w.setMatrixAt(n,s===1?M:X.copy(M).multiply(M4(0,0,0,0,0,0,s)));U.w.setColorAt(n++,c)}};
 if(e&&e.t<e.d&&e.t>9&&qDa(0,92,60)&&Math.random()<dt*1.500){const o=pick(QVS);if(o.dorf)sfxAt('qvmaeh',o.x,o.z,50,.6)}else if(!e&&qDa(-130,54,45)&&Math.random()<dt*.5){const o=pick(QVS);sfxAt('qvmaeh',o.x,o.z,50,.6)}
 for(const o of QVS){const z=qvSBasis(o,t,e);let[x,zz,w,sp]=z,m=null,h=0,ro=0;o.dorf=z[4]&&!o.r&&!o.los;
  if(o.r){const r=o.r,q=(now-r.t)/1.900,k=min(1,q),s=r.d*(1-(1-k)**2);x=r.x-QX+r.dx*s;zz=r.z+r.dz*s;w=atan2(r.dx,r.dz);ro=1;h=abs(sin(k*PI*3))*(1-k)*1.700;m=M4(0,.72,0,q<1?s/.62:r.d/.62+(PI-(r.d/.62)%TAU)*min(1,(q-1)*8)).multiply(M4(0,-.72,0));if(q>1.500){const a=sst(1.500,1.750,q);m=M4(0,.72,0,PI*(1-a)).multiply(M4(0,-.72,0));h=sin(a*PI)*.6}
   if(q>1.760){o.r=null;qvLos(o,x,zz);if(e&&o.hm===e.n&&x>-20)o.los.p=[[-2,71],[-14,70],[-70,54],[-101,50],[-108,50]]}
   else if(r.my&&q<.8){for(const q_ of ziele(QX+x,o.y,zz,1.550,P)){const p=q_.o;if(r.h.has(p)||p===P.qk||p===P.qe||p.r)continue;r.h.add(p);const a=p.x-QX-x,c=p.z-zz,l=hypot(a,c)||1;q_.hit(a/l*.5+r.dx*.6,c/l*.5+r.dz*.6)}}}
  else if(o.los){const v=o.los.p?9:4.500;if(qvHeim(o,z,v,dt)){x=o.los.x;zz=o.los.z;w=o.los.w??w;sp=v}}
  else if(P.qvW>now&&o.i&&!e&&P.mode<2&&qDa(x,zz,60)){const d=hypot(P.x-o.x,P.z-o.z);if(d<11&&d>2.300+(o.i%6)*.5){const a=P.x-o.x,c=P.z-o.z;x=o.x-QX+a/d*4*dt;zz=o.z+c/d*4*dt;w=atan2(a,c);sp=4;o.fo=1}else if(d<11){x=o.x-QX;zz=o.z;w=atan2(P.x-o.x,P.z-o.z);o.fo=1}else if(o.fo){o.fo=0;qvLos(o,o.x-QX,o.z)}}
  else if(o.fo){o.fo=0;qvLos(o,o.x-QX,o.z);x=o.x-QX;zz=o.z}
  const da=qDa(x,zz,150);o.x=QX+x;o.z=zz;o.y=(da?qvY(x,zz):QEB)+h;o.yaw=o.yaw===undefined||ro?w:o.yaw+adiff(w,o.yaw)*min(1,dt*6);if(!da)continue;
  // Schafe versperren den Weg
  if(!ro&&P.mode<2&&abs(P.y-o.y)<.9){const a=P.x-o.x,c=P.z-o.z,d=hypot(a,c);if(d<.95&&d>.01){P.x=o.x+a/d*.95;P.z=o.z+c/d*.95}}
  const sch=qSchweb(o.i+70),k=min(1,sp/2),s=sin(now*(5+sp*1.800)+o.i),wk=o.wk>now?sin((o.wk-now)*30)*.16:0;W.copy(M4(o.x,o.y+sch+abs(s)*.1*k,o.z,sch?sin(now*.5+o.i):0,o.yaw,sch?sin(now*.6+o.i*2):wk));if(m)W.multiply(m);const fr=!sp&&!ro&&!sch&&sin(now*.4+o.i*1.900)>.1;
  U.s.setMatrixAt(b,X.copy(W).multiply(ro?M4(0,.72,0,0,0,0,.7).multiply(M4(0,-.72,0)):M4(0,.74,0,fr?.24+.03*sin(now*6+o.i):0).multiply(M4(0,-.74,0))));const wo=qvWolle(o);if(wo>.05)wol(new T.Matrix4().copy(W).multiply(M4(0,.8,-.04,fr?.12:0,0,0,(ro?1.080:1)*wo)),1,o.c);
  for(let j=0;j<4;j++){const a=j%2?1:-1,c=j<2?.3:-.3;U.sb.setMatrixAt(b*4+j,X.copy(W).multiply(M4(a*.17,.5,c,(j===0||j===3?s:-s)*.7*k,0,0,1,ro?.4:1,1)))}b++}
 const dr=(x,y,z,yaw,s)=>wol(M4(x,y,z,0,yaw,0,s),1,U.wc);if(P.qvW>now&&P.mode!==88)dr(P.x,P.y+.52*scl(),P.z,P.yaw,1.060*scl());for(const r of remotes.values()){const a=!r.weg&&r.mode!==88&&QVNETZ(r);if(a&&a[3]===1)dr(r.x,r.y+.42,r.z,r.yaw,.85)}
 for(const o of QLEUT)if(o.qvW>now&&qDa(o.x-QX,o.z,60)&&now-o.fl>2.900)dr(o.x,o.y+1.120,o.z,o.yaw||0,.95);
 for(const[m,c]of[[U.s,b],[U.sb,b*4],[U.w,n]]){m.count=c;m.visible=c>0;if(c)m.instanceMatrix.needsUpdate=true}if(n)U.w.instanceColor.needsUpdate=true;
 // Im Wollberg springt man. Scherer scheren alles, was Wolle hat
 if(P.mode<5&&P.mode!==2&&P.mode!==3&&P.vy<=0&&hypot(P.x-QX+152,P.z-34)<2.300&&P.y<7&&P.y>5.400){toAir(.2);P.launch=false;P.vy=10.500;SFX.wupp();puff(P.x,P.y+.2,P.z,16,3,3,3);inc('drwollb')}
 if(P.qvW>now&&P.mode===0)for(const o of QLEUT)if(o.k==='qvSch'&&qlFrei(o)&&hypot(o.x-P.x,o.z-P.z)<2.400){P.qvW=0;SFX.schnipp();SFX.kasse();puff(P.x,P.y+.7,P.z,30,3,3,3);geld(3);gain(8);inc('drgeschoren');qSag(o,pick(['Das nächste, bitte! Ui, ein kleines.','Hält schön still, das Schaf.','Komisches Schaf. Aber gute Wolle.']));toast('Du wurdest geschoren. 3 Stäbli für die Wolle.',1);break}
 // Wer ein Ereignis lang geholfen hat, darf nachher wieder
 if(!e)for(const o of QVS)if(o.hm!==undefined&&o.hm!==-9&&!qvEr(2,17))o.hm=undefined}

// ═════════ Emus ═════════
// 0 bis 5 im Schützengraben, 6 bis 11 marschieren, 100 bis 123 im Manöver
const QVF=[[94,-41],[128,-46],[161,-30],[157,11],[106,14]],qvPost=[[101.600,-32],[101.600,-25],[101.600,-6],[101.600,1],[121,5.600],[139,5.600]],QVBR=[129.200,-22.500];
const qvEBahn=qvLang([[112,-19],[112,-7],[116,-3],[146,-3],[150,-7],[150,-15],[146,-19],[112,-19]]),qvMB=qvBahn([[84,-15],[66,-15],[66,10],[0,34],[0,121]],2);
const qvMan=(j,e)=>{const v=(qvMB.L+27)/(e.d-1),s=v*e.t-floor(j/2)*2.100,q=(j%2?.85:-.85);let r;if(s<0)r=[84-s,-17,-PI/2];else if(s>qvMB.L)r=[84+s-qvMB.L,-13,PI/2];else r=qvOrt(qvMB,s,0,2.200);return[r[0]+cos(r[2])*q,r[1]-sin(r[2])*q,r[2],v]};
function qvEBasis(o,t){const i=o.i;if(i<6){const u=t*.13+i*1.700;return[...qvPost[i],i<4?-PI/2+.7*sin(u*3):(.7*sin(u*3)),0]}const h=t%46,s=(h<34?h:34)*2.400+floor(t/46)*81.600-(i-6)*2.300,q=qvOrt(qvEBahn,s,1);return[...q,h<34?2.400:0]}
const qvEFrei=o=>!qvBel.has('e'+o.i)&&!o.r&&!o.aus;
QEV.qve=(by,my,i,dx,dz)=>{i=num(i,0,123)|0;const o=QVE.find(o=>o.i===i);if(!o||!qvEFrei(o))return;dx=num(dx,-1,1);dz=num(dz,-1,1);let d=0;for(let q=.6;q<6;q+=.6){const X=o.x+dx*q,Z=o.z+dz*q,h=gl(X,Z,o.y+.5);if(h<.5||aIn(X,h+.8,Z,.4))break;d=q}o.r={t:now,x:o.x-QX,z:o.z,dx,dz,d,s:i%3};sfxAt('slap',o.x,o.z,50);sfxAt('dremu',o.x,o.z,40);puff(o.x,o.y+1.300,o.z,16,3,3);if(my){gain(5);inc('dremuk')}};
QCTX.push(()=>{if(P.mode>1)return null;const o=qvNah(QVE,2.900,qvEFrei);return o?{l:'Emu reiten',k:'e'+o.i,f:()=>qvEAuf(o)}:null});
const QVLA=['Dort hinten glänzt etwas.','Da war ein Käfer.','Es riecht nach Chips.','Es hat links vergessen, wo rechts ist.','Der Feind! Nein, ein Busch.','Es will heim. Es weiss nicht, wohin.','Kaffeepause.'];
function qvEAuf(o){P.qe=o;o.los=null;P.mode=89;P.x=o.x;P.z=o.z;P.y=gl(o.x,o.z,o.y+.5);P.yaw=o.yaw||0;P.vx=P.vz=0;P.pitch=P.roll=0;P.qes={n:now+3.500,l:null,vy:0,sp:0,geg:0};inc('dremu');SFX.dremu();if((S.s.dremu|0)<4){toast('Klapsen: Sprint. Der Pfeil zeigt, wohin es will.',1)}else toast(pick(['Es seufzt.','Es tut, als wärst du nicht da.','Es salutiert. Dir? Eher nicht.']))}
QMODI[89]=(dt,wx,wz,mv,wy)=>{const k=P.qes;if(!k||!P.qe){P.mode=0;return}if(I.jp){qvAb();return}
 if(!k.l&&now>k.n){const s=Math.random()<.5?-1:1;k.l={t:now,d:rnd(2.200,3),w:P.yaw+s*rnd(.8,1.700)};k.geg=0;if(Math.random()<.7)sag_(P,pick(QVLA),3.300)}
 const l=k.l;let will=0;if(l){will=clamp(adiff(l.w,P.yaw)*1.500,-1,1)*1.350;if(now>l.t+l.d){k.l=null;k.n=now+rnd(3.500,6);const enttaeuscht=k.geg>.7;sag_(P,enttaeuscht?pick(['Es ist enttäuscht.','Es schaut dich nicht mehr an.','Es wollte doch nur kurz.','Es schreibt das auf.']):pick(['Na also, denkt es.','Es ist zufrieden mit dir.']),3.300);if(!enttaeuscht)gain(2)}}
 let st=0;if(mv){st=clamp(adiff(wy,P.yaw)*3.500,-2.700,2.700);if(will&&sign(st)!==sign(will)&&abs(st)>.5)k.geg+=dt}P.yaw+=(st+will)*dt;
 const sp=k.sp>now,v=(sp?14:mv?8.200:l?5:2.500);P.vx=lerp(P.vx,sin(P.yaw)*v,1-exp(-dt*(sp?5:3)));P.vz=lerp(P.vz,cos(P.yaw)*v,1-exp(-dt*(sp?5:3)));const r=qvSchritt(dt,2.100);
 if(r===2){P.yaw+=dt*2.500;if(now>(k.wt||0)){k.wt=now+4;sag_(P,'Emus können schwimmen. Es sagt es nur nicht.',3.300)}}P.sp=hypot(P.vx,P.vz);
 k.vy-=qvG()*dt;P.y+=k.vy*dt;const g=gl(P.x,P.z,P.y+.3);if(P.y<=g||k.vy<=0&&P.y-g<.45){if(k.vy<-9){SFX.dumpf();puff(P.x,g+.1,P.z,14,3,2)}P.y=g;k.vy=0}
 if(P.sp>4.500&&qvRamm(sp?2:1.500)){SFX.dremu()}if(Math.random()<P.sp*dt*1.500)puff(P.x,P.y+.1,P.z,1,1.500,1);P.pitch=P.roll=0};
QKAM[89]=()=>9;QKLM[89]=()=>{const k=P.qes;if(!k)return;if(k.sp>now+4.500){sag_(P,'Schneller geht nicht. Es hat nur zwei Beine.',3.300);return}k.sp=now+6;k.l=null;k.n=now+rnd(5,7);SFX.dremu();SFX.whoosh();puff(P.x,P.y+.3,P.z,20,4,3);setBebe(.1)};
// Fahnen: Wer reitet und nah genug vorbeikommt, setzt seine Farbe
function qvFTakt(dt){const n=S.dk|0;if(P.qvDk!==n){P.qvDk=n;if(n===5)P.qvF=0}
 if(P.mode===89)for(let i=0;i<5;i++)if(!((P.qvF|0)>>i&1)&&hypot(P.x-QX-QVF[i][0],P.z-QVF[i][1])<5.500){if((P.qvF|0)===31)P.qvF=0;P.qvF|=1<<i;inc('drfahne');gain(12);SFX.fanfare();let c=0;for(let j=0;j<5;j++)c+=P.qvF>>j&1;confetti(QX+QVF[i][0],P.y+5,QVF[i][1],30);toast(c<5?'Fahne '+c+' von 5':'Die ganze Front abgeritten!',1);if(c===5){P.qvFz=now+90;gain(30);if(!((S.dk|0)===5))geld(8);else setTimeout(()=>toast(DKA[5].f),2300)}}
 if(P.qvF===31&&now>(P.qvFz||0)&&P.mode!==89)P.qvF=0;
 if(!qDa(128,-15,170)){QVU.f.visible=false;return}QVU.f.visible=true;const L=[];for(const r of remotes.values()){const a=QVNETZ(r);if(a)L.push([num(a[2],0,31)|0,r.col])}
 for(let i=0;i<5;i++){const[x,z]=QVF[i];let c=null;if((P.qvF|0)>>i&1)c=S.color;else for(const[m,k]of L)if(m>>i&1)c=k;const h=QVU.fh[i]=lerp(QVU.fh[i],c?1:0,min(1,dt*2.500)),w=.35+.25*sin(now*.3+i);QVU.f.setMatrixAt(i,M4(QX+x,QVU.fy[i]+lerp(4.300,7.300,h),z,0,w,lerp(-.95,0,h),lerp(.75,1.150,h)));QVU.f.setColorAt(i,QVU.fc.set(c||'#8a7a5a'))}QVU.f.instanceMatrix.needsUpdate=QVU.f.instanceColor.needsUpdate=true}
// Mitlaufen im Manöver
let qvMit=0,qvMitN=0;
function qvETakt(dt){const t=ck(),e=qvEr(0,0),al=QVU.al>now,U=QVU.e;U.neu();let mit=0;const o_=P.qvO>now;
 for(const o of QVE){const M=o.i>99;if(M){if(!e){if(!o.aus&&o.x&&qDa(o.x-QX,o.z,90)&&o.war&&o.i%4===0)puff(o.x,o.y+1,o.z,8,3,2);o.aus=1;o.war=0;o.los=null;if(!qvBel.has('e'+o.i))continue}else{o.aus=0;o.war=1}}if(qvBel.has('e'+o.i)||o.aus)continue;
  const b=M?qvMan(o.i-100,e):qvEBasis(o,t);let[x,z,w,sp]=b,m=null,nick=0,h=0;
  if(o.r){const r=o.r,q=now-r.t,k=min(1,q/1.100);x=r.x+r.dx*r.d*k;z=r.z+r.dz*r.d*k;w=o.yaw;sp=0;h=sin(k*PI)*1.800;if(r.s===1){m=M4(0,0,0,0,k*TAU*3);nick=.6}else m=M4(0,1,0,k*TAU*(r.s?-1:1)*(1+r.s/2)).multiply(M4(0,-1,0));if(k>=1){h=0;m=q<2.100?M4(0,.5,0,0,0,PI/2):null;if(q<2.100)h=-.25}if(q>2.300){o.r=null;qvLos(o,x,z);sag_(o,pick(['Blup.','Das kommt in den Bericht.','Verluste: ein Hut.','Blup blup.']),2.300)}}
  else if(o.los){const v=M?13:6;if(qvHeim(o,b,v,dt)){x=o.los.x;z=o.los.z;w=o.los.w??w;sp=v}}
  else{if(al){sp=0;nick=o.i<6?1.300:0;h=o.i<6?0:abs(sin(now*9+o.i))*.8;w+=now*3}if(o_&&!M&&hypot(P.x-QX-x,P.z-z)<9){nick=.45+.45*sin(now*3+o.i);w=atan2(P.x-QX-x,P.z-z)}else if(!M&&!sp&&!al&&sin(t*.7+o.i*2)>.6)nick=.7}
  o.x=QX+x;o.z=z;const da=qDa(x,z,190);o.y=(da?qvY(x,z):QEB)+h;o.yaw=o.yaw===undefined?w:o.yaw+adiff(w,o.yaw)*min(1,dt*9);if(!da)continue;const s=qSchweb(o.i+3);U.put({x:o.x,y:o.y+s,z:o.z,yaw:o.yaw,sp:s?6:sp,ph:o.i*1.300,sc:M?1.080:1.150},{nick,m});
  if(M&&!o.r&&!o.los){if(sp&&Math.random()<dt*5)puff(o.x,o.y+.1,o.z,1,2,1);const d=hypot(P.x-o.x,P.z-o.z);if(d<7)mit=1;if(d<1.200&&abs(P.y-o.y)<1.500&&P.mode<2&&now>P.safe&&P.vx*sin(w)+P.vz*cos(w)<3)hitMe(sin(w),cos(w),8,'Das Emu-Manöver');
   if(!qDa(x,z,120))continue;for(const p of QLEUT)if(p.k!=='kind'&&p.k!=='Dolm'&&abs(p.x-o.x)<1.200&&abs(p.z-o.z)<1.200&&qlFrei(p)){qlFall(p,cos(w)*(o.i%2?1:-1),-sin(w)*(o.i%2?1:-1),4);sfxAt('squawk',p.x,p.z,40);qSag(p,pick(['Ich habe Vortritt! Hatte.','Wer hat diese Vögel befördert?','Schon wieder Dienstag!']))}}}
 // Mitrennen und mitreiten zählt
 if(e){if(qvMitN!==e.n){qvMitN=e.n;qvMit=0}if(mit&&(P.sp>2.500)){const a=qvMit;qvMit+=dt;for(const[s,x]of[[3,'Du rennst im Manöver mit'],[8,'Befördert: Hilfsemu'],[15,'Befördert: Ehrenemu. 12 Stäbli Sold.']])if(a<s&&qvMit>=s){toast(x,1);gain(s*2);SFX.trstapf?.();if(s===15){geld(12);inc('drehren');confetti(P.x,P.y+2,P.z,50);SFX.fanfare()}}}}
 // Brigadier: grösser als alle, mit Mütze und Orden
 {const B=QVU.b;B.x=QX+QVBR[0];B.z=QVBR[1];const q=now-(B.fl||-99),d=hypot(P.x-B.x,P.z-B.z);let w=-.9,nick=0,m=null,h=0;if(q<2.600){const k=sst(0,.35,q)*(1-sst(2.100,2.500,q));m=M4(0,0,0,0,0,PI/2*k);h=.12*k;w=B.yaw}else if(d<9){w=atan2(P.x-B.x,P.z-B.z);nick=o_?.5+.4*sin(now*4):0}else if(sin(t*.5)>.3)nick=.12*sin(now*5);B.yaw=B.yaw===undefined?w:B.yaw+adiff(w,B.yaw)*min(1,dt*5);B.y=QVU.by+h+qSchweb(2);
  if(qDa(QVBR[0],QVBR[1],180)){U.put({x:B.x,y:B.y,z:B.z,yaw:B.yaw,sp:0,ph:5,sc:1.450},{nick,m});const A=M4(B.x,B.y,B.z,0,B.yaw,0,1.450);if(m)A.multiply(m);B.o.matrix.copy(A.multiply(M4(0,0,0,nick+.05*sin(now*2+5))));B.o.visible=true}else B.o.visible=false}
 if(P.mode===89&&P.qe){const k=P.qes,s=1.200,K={x:P.x,y:P.y,z:P.z,yaw:P.yaw,sp:P.sp,ph:0,sc:s};U.put(K,{nick:k.sp>now?.22:0});if(avatar)avatar.position.set(P.x-sin(P.yaw)*.12,P.y+1.230*s+abs(sin(now*(3+P.sp*1.300)))*.09,P.z-cos(P.yaw)*.12);const a=QVU.p,l=k.l;a.visible=!!l;if(l){a.position.set(P.x+sin(l.w)*.9,P.y+3.300+.12*sin(now*7),P.z+cos(l.w)*.9);a.rotation.set(-.3,l.w,0,'YXZ')}}else QVU.p.visible=false;
 for(const r of remotes.values())if(r.mode===89&&!r.weg){U.put({x:r.x,y:r.y,z:r.z,yaw:r.yaw,sp:r.sp,ph:1,sc:1.200},{});r.o.position.set(r.x-sin(r.yaw)*.12,r.y+1.480,r.z-cos(r.yaw)*.12)}
 U.fertig();const O=QVU.o;if(o_&&P.mode!==88&&avatar?.visible){const s=scl(),y=avatar.position.y;O.visible=true;O.position.set(P.x+sin(P.yaw)*.36*s,y+.66*s,P.z+cos(P.yaw)*.36*s);O.rotation.set(0,P.yaw,0);O.scale.setScalar(s)}else O.visible=false}

// ───────── Klaps und Rundumtreffer ─────────
const qvKn=(dx,dz)=>{const l=hypot(dx,dz)||1;return[r2(dx/l),r2(dz/l)]};
QEV.qvb=()=>{const B=QVU.b;if(!B||now-(B.fl||-99)<2.700)return;B.fl=now;sfxAt('slap',B.x,B.z,50);sfxAt('dremu',B.x,B.z,50);puff(B.x,B.y+2,B.z,16,3,3);setTimeout(()=>{const d=QLEUT.find(o=>o.k==='Dolm');if(QLM&&d)qSag(d,pick(['Er sagt, das war ein Hinterhalt.','Er sagt, er sei freiwillig gefallen.','Er sagt, das zählt als Sieg.','Er sagt nichts. Er ist beleidigt.']))},1500)};
QKLAPS.push(()=>{if(P.mode>1)return false;const g=qvGNah(1.900);if(g){const[a,b]=qvKn(sin(P.yaw),cos(P.yaw));qAct('qvgk',r2(g.x-QX),r2(g.z),a,b);inc('drgepkl');return true}
 const f=o=>[(o.x-P.x)*.6+sin(P.yaw)*.5,(o.z-P.z)*.6+cos(P.yaw)*.5],L=[[qvNah(QVS,2.200,o=>o.i&&!o.r),o=>qAct('qvr',o.i,...qvKn(...f(o)))],[qvNah(QVK,2.900,qvKFrei),o=>qAct('qvkk',o.i,...qvKn(o.x-P.x,o.z-P.z))],[qvNah(QVE,2.500,qvEFrei),o=>qAct('qve',o.i,...qvKn(...f(o)))],[QVU.b&&hypot(QVU.b.x-P.x,QVU.b.z-P.z)<3&&qBlick(...QVBR)?QVU.b:null,()=>{qAct('qvb');gain(5);inc('drbrig')}]].filter(q=>q[0]).sort((a,b)=>hypot(a[0].x-P.x,a[0].z-P.z)-hypot(b[0].x-P.x,b[0].z-P.z));
 const p=qlNah(2.500,qlFrei);if(L.length&&!(p&&hypot(p.x-P.x,p.z-P.z)<hypot(L[0][0].x-P.x,L[0][0].z-P.z))){L[0][1](L[0][0]);return true}
 // Schaf 0 rührt sich nicht vom Fleck. Es gibt den Klaps weiter, falls darunter jemand steckt
 const s=QVS[0];if(s&&hypot(s.x-P.x,s.z-P.z)<2.100&&qBlick(...qvSchaf0)){s.wk=now+.7;SFX.qvmaeh();if((S.dk|0)!==7){sag_(s,pick(['Mäh. Nein.','Mäh. Ich stehe hier aus Gründen.','Mäh. Hier ist nichts. Gezeichnet: Schaf.']),1.500);return true}}
 return p?false:qvDing()});
QTREF.push(n=>{for(const o of QVS)if(o.i&&!o.r)n(o,(a,b)=>qAct('qvr',o.i,r2(a),r2(b)));for(const o of QVE)if(qvEFrei(o)&&o.x)n(o,(a,b)=>qAct('qve',o.i,r2(a),r2(b)));for(const o of QVK)if(qvKFrei(o))n(o,(a,b)=>qAct('qvkk',o.i,r2(a),r2(b)));if(QVU.b)n(QVU.b,()=>qAct('qvb'))});
// ───────── Dinge zum Anfassen: E liest oder benutzt, Klapsen tut etwas anderes ─────────
QEV.qvt=()=>{QVU.al=now+6;sfxAt('qvtuba',QX+154,-36,140);for(const o of QLEUT)if(hypot(o.x-QX-128,o.z+15)<45)o.hf=now+Math.random()*.6};
const QVD=[
 {x:33.500,z:50.900,y:5.300,l:'Fahrplan lesen',f(){SFX.blaett();toast(pick(['Abfahrt: wenn es will. Ankunft: auch.','Gleis 1: pünktlich. Es weiss nur nicht, worauf.','Anschluss nach Zürich: bitte weit springen.','Hinweis: Das Känguru hat Vortritt. Immer.','Fahrplanwechsel am Dienstag. Welcher, ist offen.']))},s(){SFX.trklapp?.();SFX.klick();toast('Der Fahrplan ist jetzt anders. Es merkt niemand.');const o=QLEUT.find(o=>o.k==='qvVor');if(o)qSag(o,'Den hatte ich gerade auswendig!');gain(2)}},
 {x:QVBEU[0],z:QVBEU[2],y:5.300,l:'In den Fundbeutel greifen',f(){qvWurf(P.x-sin(P.yaw)*1.200,P.y+1.500,P.z-cos(P.yaw)*1.200,P.yaw+PI,2.500,5);SFX.wupp();toast('Etwas greift zurück. Dann fliegt es heraus.')},s(){for(let i=0;i<3;i++)setTimeout(()=>{if(QLM)qvWurf(QX+QVBEU[0]-1.200+i*1.200,7.200,QVBEU[2]+.9,(i-1)*.7,7,5)},i*160);SFX.dumpf();toast('Fundsachen. Jetzt Flugsachen.')}},
 {x:47.600,z:59,y:5,l:'Glocke läuten',f(){SFX.klingel();const o=QLEUT.find(o=>o.k==='qvVor');if(o)qSag(o,pick(['Es hat Sie gehört. Es will nicht.','Einmal läuten: kommt. Zweimal: kommt nicht.','Bitte nicht drängeln. Auch nicht allein.']))},s(){SFX.glocke_();for(const o of QLEUT)if(hypot(o.x-QX-38,o.z-56)<14)o.hf=now+Math.random()*.4;toast('Alle einsteigen! Niemand steigt ein.')}},
 ...[[31.500,64],[-110,60]].map(([x,z])=>({x,z,y:5,l:'Aus der Tränke trinken',f(){SFX.blub();puff(QX+x,5.700,z,8,1.500,2);S.en=min(magen(),S.en+3);toast(pick(['Schmeckt nach Känguru. Mit einer Note Schaf.','Wasser. Es fliesst hier links herum.']))},s(){SFX.splash();puff(QX+x,5.800,z,40,3,6);for(const o of QLEUT)if(hypot(o.x-QX-x,o.z-z)<5&&qlFrei(o))qSag(o,'Ich war fast trocken!');toast('Alle nass. Du auch.')}})),
 {x:-119,z:33.500,y:5,l:'Schertisch ausprobieren',f(){SFX.schnipp();if(P.qvW>now){P.qvW=0;geld(3);toast('Selbst geschoren. 3 Stäbli.')}else toast(pick(['Du hast keine Wolle. Du hast ein Gefieder. Lass das.','Schnipp. Zum Glück daneben.']))},s(){SFX.rollen();P.y+=.05;toAir(0);P.vy=7;P.vx=sin(P.yaw)*5;P.vz=cos(P.yaw)*5;toast('Der Tisch klappt hoch. Er heisst Schleuder.')}},
 {x:128,z:-31,y:5,l:'Karte studieren',f(){SFX.blaett();toast(pick(['Alle Pfeile zeigen auf einen Kiosk.','Die Front ist rund. Sie haben sich selbst eingekreist.','Kaffeefleck bei Planquadrat 4: strategisch wichtig.','Norden ist unten. Endlich jemand, der es richtig macht.']))},s(){SFX.slap();puff(QX+128,6.500,-31,20,3,3);const d=QLEUT.find(o=>o.k==='Dolm');if(d)qSag(d,pick(['Er sagt, die Front verläuft jetzt durch die Küche.','Er sagt, das war der Mittagsplan.']));toast('Front verschoben. Um ein Sandwich.');gain(2)}},
 {x:134.500,z:-31,y:5,l:'Orden anstecken',f(){P.qvO=now+180;SFX.fanfare();inc('drorden');toast(pick(['Orden für Tapferkeit vor dem Buffet','Orden für besondere Anwesenheit','Orden zweiter Klasse, erstes Fenster']),1);confetti(P.x,P.y+1.500,P.z,20)},s(){SFX.kasse();confetti(QX+134.500,6.800,-31,60);P.qvO=now+180;toast('Alle Orden heruntergefallen. Einer klebt an dir.')}},
 {x:112,z:-32,y:5,l:'Essen fassen',f(){S.en=min(magen(),S.en+30);SFX.eat();toast(pick(['Körnerbrei. Mit Körnern.','Eintopf Marke 1932. Hält.','Es schmeckt nach Sieg. Also nach nichts.']))},s(){SFX.dumpf();puff(QX+112,7,-32,26,4,5);S.en=min(magen(),S.en+8);toast('Es regnet Eintopf. Etwas davon trifft den Schnabel.')}},
 {x:154,z:-37.200,y:10.200,l:'Tuba blasen',f(){qAct('qvt');inc('drtuba');toast('Alarm! Die Emus gehen in Deckung. Sie glauben es zumindest.')},s(){SFX.slap();qAct('qvt');toast('Wer in die Tuba klapst, bläst auch')}},
 ...[[101.600,-28],[101.600,-2],[130,5.600]].map(([x,z])=>({x,z,y:5,R:1.300,l:'Emu spielen',f(){P.qvO=max(P.qvO||0,now+12);SFX.dremu();toast(pick(['Du streckst den Kopf hinaus. Kein Feind. Seit 1932.','Du machst Blup. Überzeugend.']))},s:null})),
];
const qvDNah=R=>{let b=null,m=9;for(const d of QVD){const q=hypot(d.x-P.x+QX,d.z-P.z);if(q<(d.R||R)&&q<m&&abs(P.y-d.y)<1.600&&qBlick(d.x,d.z)){m=q;b=d}}return b};
function qvDing(){const d=qvDNah(2.400);if(!d||!d.s||now-(d.t||-9)<.8)return false;d.t=now;d.s();puff(QX+d.x,d.y+1.200,d.z,6,2,2);setBebe(.08);return true}
QCTX.push(()=>{if(P.mode>1)return null;const d=qvDNah(2.200);return d?{l:d.l,k:'d'+d.x,f:()=>{if(now-(d.t||-9)<.6)return;d.t=now;d.f()}}:null});
QCTX.push(()=>P.mode<2&&QVU.b&&hypot(QVU.b.x-P.x,QVU.b.z-P.z)<3.200&&qBlick(...QVBR)?{l:'Brigadier ansprechen',k:'b',f:()=>{const d=QLEUT.find(o=>o.k==='Dolm');SFX.dremu();if(d)QREDE.Dolm(d)}}:null);

// ═════════ Bauen ═════════
QATL.push(function*(){
 qSchild('qvbh',['KÄNGURU-BAHNHOF','Drunten Hbf. Bitte nicht zurückboxen.'],470,104,'#ffc22e','#1d2433',.78);qSchild('qvgl','GLEIS 1',150,54,'#2f5fa8','#fff',.7);qSchild('qvgm','GLEIS 1a',150,54,'#2f5fa8','#fff',.7);qSchild('qvfu',['FUNDBEUTEL','Finger weg. Ausser hinein.'],250,64,'#6b4630','#ffe9b8',.78);
 qFeld('qvpl',250,290,x=>{x.fillStyle='#f6f1e4';x.fillRect(0,0,250,290);x.fillStyle='#d8322f';x.fillRect(0,0,250,48);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font='30px '+QSFO;x.fillText('ABFAHRT',125,26);x.font='17px '+QSFO;x.textAlign='left';x.fillStyle='#1d2433';[['wenn es will','Dorf'],['wenn es will','Schlucht'],['später','Schafe'],['nie','Zürich'],['war gestern','Emus'],['Dienstag','unbekannt']].forEach(([a,b],i)=>{const y=74+i*30;x.fillStyle=i%2?'#e9e0cc':'#f6f1e4';x.fillRect(6,y-15,238,30);x.fillStyle='#1d2433';x.fillText(a,12,y+1,120);x.fillText(b,142,y+1,100)});x.fillStyle='#d8322f';x.font='15px '+QSFO;x.fillText('Ankunft: auch wenn es will.',14,270,222)});yield .2;
 qSchild('qvsf',['SCHAFSTATION','30 Schafe. Und eines, das nicht will.'],440,104,'#5a8f3a','#fff',.78);qFeld('qvre',210,150,x=>{x.fillStyle='#2f4a3a';x.fillRect(0,0,210,150);x.strokeStyle='#8a5a34';x.lineWidth=10;x.strokeRect(5,5,200,140);x.fillStyle='#f4f6fa';x.font='19px '+QSFO;x.textAlign='center';['SCHUR-REKORD','Bruno: 41 Schafe','Doris: 40 Schafe','Bruno: 1 Bruno'].forEach((t,i)=>x.fillText(t,105,36+i*30,180))});yield .4;
 qSchild('qvhq',['EMU-HAUPTQUARTIER','Für Menschen verboten. Ausser Menschen.'],480,108,'#5a5f3a','#ffe9b8',.76);qSchild('qvkb',['FELDKÜCHE','Heute: Körner. Morgen: siehe heute.'],300,72,'#fff6ea','#5a5f3a',.76);
 qFeld('qvla',330,220,x=>{x.fillStyle='#e6d3a2';x.fillRect(0,0,330,220);x.fillStyle='#d2a86a';x.beginPath();x.ellipse(165,110,140,86,.1,0,TAU);x.fill();x.strokeStyle='#6b4630';x.lineWidth=3;x.stroke();x.strokeStyle='#d8322f';x.lineWidth=7;for(const[a,b,c,d]of[[60,60,140,100],[270,60,200,100],[80,170,145,125],[265,165,195,125]]){x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke();const w=atan2(d-b,c-a);x.beginPath();x.moveTo(c+10*cos(w),d+10*sin(w));x.lineTo(c-14*cos(w-.6),d-14*sin(w-.6));x.lineTo(c-14*cos(w+.6),d-14*sin(w+.6));x.fillStyle='#d8322f';x.fill()}x.fillStyle='#1d2433';x.font='20px '+QSFO;x.textAlign='center';x.fillText('KIOSK',168,118);x.font='15px '+QSFO;x.fillText('wir',62,48);x.fillText('auch wir',270,48);x.fillText('immer noch wir',90,195);x.strokeStyle='rgba(110,60,20,.45)';x.lineWidth=5;x.beginPath();x.arc(286,120,20,0,TAU);x.stroke()});yield .7;
 qFeld('qvpk',170,230,x=>{x.fillStyle='#c9b27a';x.fillRect(0,0,170,230);x.fillStyle='#5f4632';x.beginPath();x.ellipse(80,190,64,44,0,0,TAU);x.fill();x.fillStyle='#5d7f9c';x.beginPath();x.moveTo(74,165);x.lineTo(82,86);x.lineTo(102,86);x.lineTo(108,165);x.fill();x.fillStyle='#2e2620';x.beginPath();x.ellipse(94,76,25,21,0,0,TAU);x.fill();x.fillStyle='#ff9a2e';x.beginPath();x.arc(104,72,8,0,TAU);x.fill();x.fillStyle='#141018';x.beginPath();x.arc(105,72,4,0,TAU);x.fill();x.fillStyle='#3a3230';x.beginPath();x.moveTo(114,68);x.lineTo(152,82);x.lineTo(114,88);x.fill();x.fillStyle='#d8322f';x.font='25px '+QSFO;x.textAlign='center';x.fillText('BLUP BRAUCHT',85,26,158);x.fillText('DICH',85,50);x.fillStyle='#fff6ea';x.font='18px '+QSFO;x.fillText('Freiwillig. Um sechs.',85,216,158)});yield 1});

// ── Menschen: Vorstand, Reisende, Scherer, Dolmetscher, Reporterin, Köchin, Historiker ──
const QVT={vor:qTracht(()=>['#8a1f2a','#26304a','#ffc22e',0,4,[[cyl(.255,.265,.13,18),'#d8322f',M4(0,1.990,-.02)],[cyl(.29,.27,.05,18),'#d8322f',M4(0,2.070,-.02)],[RBX(.3,.02,.16),'#1a1d2e',M4(0,1.930,.24,.2)],[cyl(.045,.045,.03,10),'#ffc22e',M4(0,2,.245,PI/2)]]]),
 sch:qTracht(()=>['#e9e2d2','#4a5a7a','#d8642e',2,3,[...qHutK('#8a6a44'),[RBX(.1,.03,.42),'#c8d2da',M4(.42,.86,.2,.3)]],{jo:'#e8ac84',schuh:'#5a3a24'}]),
 dolm:qTracht(()=>['#8f99b3','#4a4f66','#d8322f',4,0,[[RBX(.3,.4,.03),'#fff6ea',M4(.36,1.050,.3,-.4,.3)],...[-1,1].map(s=>[new T.TorusGeometry(.055,.011,6,14),'#1d2433',M4(s*.086,1.795,.232)])]]),
 rep:qTracht(()=>['#5a6a4a','#c9b27a','#2f7bff',1,2,[...qHelm('#4a6fb0'),[RBX(.3,.14,.03),'#fff6ea',M4(0,1.940,.24,-.15)],[RBX(.24,.17,.14),'#1a1d2e',M4(0,1.170,.34)],[cyl(.06,.07,.12,12),'#30364d',M4(0,1.170,.45,PI/2)]],{lang:1}]),
 kue:qTracht(()=>['#fff6ea','#5a5f3a','#d8642e',3,1,[[cyl(.19,.21,.16,16),'#fff',M4(0,2.040,-.03)],[sph(14,9),'#fff',M4(0,2.180,-.03,0,0,0,.27,.15,.27)],[RBX(.42,.62,.03),'#d8642e',M4(0,.95,.26)]],{lang:1}]),
 his:qTracht(()=>['#7a5a3a','#5a4a3a','#8f99b3',2,4,[...[-1,1].map(s=>[new T.TorusGeometry(.06,.012,6,14),'#5a3f2b',M4(s*.088,1.795,.232)]),[RBX(.34,.44,.12),'#d8322f',M4(.36,1,.28,-.4,.3)],[RBX(.3,.4,.13),'#fff6ea',M4(.37,1.010,.28,-.4,.3)]]])};
QROH.push({v:QVT.vor,k:'qvVor',name:'Bahnhofsvorstand',x:44.500,z:57.500,yaw:-.6,w:{}},{v:QT.reis1,k:'qvReis',x:36,z:51.200,y:5.300,yaw:0,sitzt:1,w:{sit:1,uh:.06}},{v:QT.reis2,k:'qvReis',x:38,z:51.200,y:5.300,yaw:0,sitzt:1,w:{sit:1,uh:.06,buch:1}},{v:QT.dorf1,k:'qvReis',x:41.300,z:51.200,y:5.300,yaw:0,sitzt:1,w:{sit:1,uh:.06}},{v:QT.dorf3,k:'qvReis',x:39,z:55,yaw:2.600,w:{zeig:1}},{v:QT.kind,k:'kind',kr:[44,63.500,1.300],sp:1.500,sc:.66,w:{}},
 {v:QVT.sch,k:'qvSch',name:'Scherer Bruno',x:-119,z:31.600,yaw:0,w:{hark:1}},{v:QVT.sch,k:'qvSch',x:-138,z:44.500,yaw:2.800,w:{tuck:1}},{v:QVT.sch,k:'qvSch',p:[[-108,42],[-126,42.500],[-146,43]],sp:1.300,w:{}},
 {v:QVT.dolm,k:'Dolm',name:'Dolmetscher',x:126.400,z:-22.800,yaw:.5,w:{}},{v:QVT.rep,k:'qvRep',name:'Kriegsreporterin',x:133.500,z:-20.500,yaw:-1.800,w:{buch:1}},{v:QVT.kue,k:'qvKue',name:'Feldköchin',x:112,z:-33.900,yaw:0,w:{hark:1}},{v:QVT.his,k:'qvHis',name:'Historiker',x:121.500,z:-26.500,yaw:.8,w:{buch:1}},{v:QT.reis1,k:'qvTou',x:89,z:-9.500,yaw:1.400,w:{zeig:1}},{v:QT.reis2,k:'qvTou',p:[[90,-15],[107,-15],[107,-26.500],[118,-26.500]],sp:1.300,ab:7});
Object.assign(QSA,{
 qvVor:[['Der nächste Zug ist ein Känguru.','Bitte hinter der gelben Linie bleiben. Das Känguru bleibt es auch nicht.','Verspätung gibt es nicht. Es gibt nur andere Meinungen zur Zeit.'],['Tätlichkeit gegen die Bahn!','Dafür verfällt Ihr Halbtax!','Meine Mütze ist jetzt auf Gleis 2! Es gibt kein Gleis 2!']],
 qvReis:[['Ich warte seit Dienstag. Welcher, weiss ich nicht mehr.','Man sitzt im Beutel. Neben fremdem Gepäck. Und fremdem Kind.','Zweite Klasse ist hinten. Dort ist der Schwanz.','Ist hier noch frei? Ach, Sie sind ein Pinguin.'],['Endlich eine Verbindung!','War das schon die Abfahrt?','Ich hatte einen Sitzplatz!']],
 qvSch:[['Halt still. Ach so, du bist kein Schaf.','Einundvierzig Schafe am Tag. Wir haben nur dreissig.','Das eine dort hinten bewegt sich nie. Wir fragen nicht mehr.','Der Wollberg? Nicht hineinspringen. Alle springen hinein.'],['Nicht gegen den Strich!','Das wächst nicht nach!','Ich bin schon geschoren!']],
 Dolm:[['Er sagt etwas. Ich sage nicht, was.'],['Er sagt, das hätten Sie von ihm gelernt. Es tut mir leid.','Übersetzt heisst das: Aua.','Ich habe Romanistik studiert!']],
 qvRep:[['Live von der Front: Es ist ruhig. Es ist seit 1932 ruhig.','Ich habe ein Exklusivinterview. Es besteht aus Blup.','Können Sie kurz erschrocken schauen? Fürs Titelbild.','Fünf Fahnen, zwölf Emus, null Gegner. Das wird eine Serie.'],['Das kommt auf die Titelseite!','Kamera läuft! Leider rückwärts!','Unsere Reporterin wurde soeben Nachricht!']],
 qvKue:[['Körner oder Körner? Gute Wahl.','Der Brigadier isst nur, was zurückschaut. Oder glänzt.','Nehmen Sie. Es wird sonst morgen das Gleiche.'],['Mein Eintopf! Er lebt! Weiter!','Küche geschlossen! Von innen!','Das war die Suppe von 1932!']],
 qvHis:[['Streng genommen haben sie nicht gewonnen. Die anderen sind heimgegangen.','Laut Quellen gab es 1932 keinen Brigadier. Er sagt, ich lese die falschen Quellen.','Ich widerspreche ihm täglich um zehn. Um elf widerspreche ich mir.'],['Das ist quellenkritisch bedenklich!','Historisch gesehen: Aua!','Fussnote! Fussnote!']],
 qvTou:[['Im Prospekt stand Streichelzoo.','Der Vogel dort hat mich gemustert. Ich bin untauglich.','Sind die Schützengräben im Eintritt inbegriffen?'],['Ich bin neutral! Ich bin aus Olten!','Das war nicht im Pauschalpreis!']]});
QREDE.qvVor=o=>{const n=S.dk|0;if(n!==4)return false;rede('Bahnhofsvorstand',drF()?['Zehn Sätze. Das Känguru hat Sie weiterempfohlen.','Zum Emu-Hauptquartier: nach Osten. Zu Fuss geht es auch. Aber wer will das.']:['Einsteigen, sitzen, lenken. Hüpfen tut es selbst.','Am Boden sehen Sie zwei Ringe. Liegen sie aufeinander, wird es grün. Dann springen.','Zehn Stück verlangt Frau Unterdach. Sie haben '+drN()+'.']);return true};
QREDE.qvKue=()=>{S.en=min(magen(),S.en+20);SFX.eat();rede('Feldköchin',[pick(QSA.qvKue[0])]);return true};
QREDE.Dolm=()=>{if(drRede(5))return true;const n=S.dk|0;SFX.dremu();rede('Dolmetscher',n===5?drF()?['Er sagt, die Front steht noch.','Er sagt, Kurt Welle am Strand habe die Kleinen mit dem Schraubenschlüssel gesehen.','Er sagt, Sie dürfen gehen. Er sagt, das sei ein Sieg.']:['Er sagt, es fehlen noch '+(5-drN())+' Fahnen. Beim Reiten, bitte. Nicht beim Reden.','Er sagt, Emus wollen manchmal woandershin. Er sagt, das sei Taktik.']:n===4?['Er sagt, wer zu Fuss kommt, war gar nicht da.','Zehn grosse Sätze mit dem Känguru, sagt er. Ich habe ihn gebeten, höflicher zu sein. Das war die höfliche Fassung.']:n<4?[pick(['Er sagt, er habe einen Krieg gewonnen. Er sagt es jedem. Entschuldigung.','Er sagt, Ihre Uniform sei zu klein. Und angewachsen.','Er sagt, Sie sollen strammstehen. Ich bitte Sie, es nicht zu tun.'])]:n===9?['Er sagt, die Insel hängt richtig, weil er sie festgehalten hat.','Ich habe gekündigt. Er hat es als Beförderung verstanden.']:[pick(['Er sagt, Schrauben seien Sache der Kleinen. Er sagt, er sei gross.','Er sagt, er vermisse den Feind. Der Feind schreibt nicht.','Er sagt, Sie reiten wie ein Sack Körner. Er meint das als Lob. Er liebt Körner.'])]);return true};
qWart.push(()=>S.dk===4&&drF()?'Dolm':0);

// ── Bahnhof ──
QBAU.push(function*(g){bau(()=>{const B='#b9a489';kFrame(QX,5,0,0);kBox(39,-.3,52.200,17,.6,6.400,B,1);for(let i=0;i<9;i++)kBox(31.200+i*1.950,.302,55.150,1.200,.02,.22,'#ffc22e',0);kRamp(39,55.950,5,1.200,.3,0,B);
  for(const x of[31.200,39,46.800])kBox(x,.3,49.600,.26,3.300,.26,QFA.h,2);for(const x of[31.200,46.800])kBox(x,.3,54,.22,2.900,.22,QFA.h,2);kBox(39,.3,49.450,16,2.200,.12,QFA.w,1);kP('box',M4(39,3.450,51.900,.1,0,0,17.400,.12,6),QFA.r);
  for(const x of[37,41.500]){kBox(x,.68,51.100,3.400,.1,.62,QFA.h,2);kBox(x,.95,50.820,3.400,.5,.08,QFA.h,0);for(const a of[-1.500,1.500])kBox(x+a,.3,51.100,.1,.4,.5,'#30364d',0)}
  kBox(33.500,.3,50.350,2.100,2.500,.14,'#30364d',1);
  // Fundbeutel: hängt am Galgen und ist grösser als nötig
  for(const s of[-1,1])kBox(QVBEU[0]+s*1.050,.3,QVBEU[2]-.1,.16,2.700,.16,QFA.h,0);kBox(QVBEU[0],2.900,QVBEU[2]-.1,2.500,.16,.2,QFA.h,0);kP('sph 18 12',M4(QVBEU[0],1.450,QVBEU[2],0,0,0,.82,.85,.6),'#a9683a');kP('tor 22 .120',M4(QVBEU[0],2.080,QVBEU[2]+.06,.25,0,0,.62,.62,.44),'#7a4a28');kP('cyl 18 1',M4(QVBEU[0],2.050,QVBEU[2]+.06,.25,0,0,.58,.04,.4),'#2a1812');for(const s of[-1,1])kP('box',M4(QVBEU[0]+s*.55,2.050,QVBEU[2]-.1,0,0,0,.08,.9,.08),'#5a3f2b');addS({t:1,x:QX+QVBEU[0],z:QVBEU[2],r:.75,y0:5,y1:6.700,th:1});
  // Koffer, Glocke, Tränke
  for(const[x,z,c,h,w]of[[47.300,50.600,'#2f5fa8',.75,.2],[47.200,50.700,'#d8642e',.35,.5],[34.900,53.800,'#a8683a',.6,.4],[43.600,53.900,'#1fae9a',.5,1]])kBox(x,h===.35?1.050:.3,z,.9,h,.36,c,0,w);
  kBox(47.600,0,59.500,.16,2.300,.16,QFA.h,2);kBox(47.600,2.200,59.200,.12,.12,.8,QFA.h,0);kP('cyl 14 .5',M4(47.600,1.780,58.950,0,0,0,.24,.36,.24),'#ffc22e');kP('sph 8 6',M4(47.600,1.760,58.950,0,0,0,.07),'#6b4630');
  kBox(31.500,0,64,2.600,.5,.9,QFA.h,1);kBox(31.500,.42,64,2.300,.09,.62,'#5dbfe0',0);for(const x of[34,40.500])for(const s of[-1,1])kBox(x+s*1.500,.012,60.500,.12,.03,3,'#ffc22e',0)},qM,g);
 qBild('qvbh',39,9.050,55.050,0,7.600,1.680);qBild('qvbh',39,9.050,54.900,PI,7.600,1.680);qBild('qvpl',33.500,6.750,50.430,0,1.900,2.200);qBild('qvgl',38.900,8.050,49.560,0,1.800,.64);qBild('qvgm',43.800,8.050,49.560,0,1.800,.64);qBild('qvfu',QVBEU[0],7.900,QVBEU[2]+.06,0,2.400,.6);qBoden('qvgl',34,5.120,62.800,0,2.300,.8);qBoden('qvgm',40.500,5.120,62.800,0,2.300,.8);
 bau(()=>{kFrame(QX+39,8.100,54.970,0);for(const s of[-1,1])kBox(s*3.500,-.6,0,.14,2.400,.12,QFA.h,0)},qM,g);yield 1});
// ── Schafstation ──
QBAU.push(function*(g){bau(()=>{kFrame(QX,5,0,0);const Z='#8a6a4a',zaun=(a,b,c,d)=>{const l=hypot(c-a,d-b),n=round(l/3.200),w=atan2(c-a,d-b);for(let i=0;i<=n;i++)kBox(lerp(a,c,i/n),-.2,lerp(b,d,i/n),.16,1.450,.16,Z,0);for(const y of[.4,.85])kP('box',M4((a+c)/2,y,(b+d)/2,0,w,0,.07,.12,l),Z);addS({t:0,x:QX+(a+c)/2,z:(b+d)/2,hx:.12,hz:l/2,y0:4.500,y1:6.050,c:cos(w),s:sin(w),th:1})};
  zaun(-157,29,-157,72);zaun(-157,72,-103,72);zaun(-103,72,-103,54);zaun(-103,46,-103,29);zaun(-103,29,-110,29);zaun(-150,29,-157,29);
  for(const z of[46,54])kBox(-103,-.2,z,.36,4.400,.36,QFA.h,1);kBox(-103,4.100,50,.3,.3,8.800,QFA.h,0);
  // Scherschuppen: vorne offen
  kBox(-130,0,27.500,30,3.600,.2,QFA.r,1);for(const x of[-145,-115])kBox(x,0,30.700,.2,3.600,6.400,QFA.r,1);for(const x of[-145,-135,-125,-115])kBox(x,0,34,.26,3.500,.26,QFA.h,2);kP('box',M4(-130,3.750,31.200,.13,0,0,31.600,.14,8.600),QFA.b);kBox(-130,.01,30.800,29.500,.05,6.400,'#b08a5a',0);
  kBox(-119,0,33,2.600,.75,1.150,QFA.h,1);kBox(-119,.75,33,2.700,.08,1.250,'#c8d2da',0);kBox(-117.300,0,30,1,2.200,.6,'#6b4630',1);
  for(let i=0;i<4;i++){kBox(-141+i*3.200,0,29,1.500,1.100,1.300,'#f1ece2',1);if(i<2)kBox(-139.500+i*3.200,1.100,29,1.400,.95,1.200,'#e6dfd2',1,.2)}
  for(const z of[60,66])  kBox(-110,0,z,.9,.5,2.800,QFA.h,1);kBox(-110,.42,60,.6,.09,2.500,'#5dbfe0',0);kBox(-110,.42,66,.6,.16,2.500,'#e2b84a',0)},qM,g);yield .5;
 // Wollberg
 {const r=rng(31),L=[];for(let i=0;i<34;i++){const a=r()*TAU,d=sqrt(r())*1.900,h=1.150*(1-d/2.800);L.push([new T.IcosahedronGeometry(.55+r()*.35,1),p=>{const n=sin(p.x*9)*sin(p.y*11)*sin(p.z*8);return n>.1?'#ffffff':n<-.2?'#ddd5c8':'#f4efe6'},M4(cos(a)*d,h*r()+.15,sin(a)*d)])}const o=mesh(merge(L),FAB);o.position.set(QX-152,5,34);g.add(o);addS({t:1,x:QX-152,z:34,r:1.900,y0:4,y1:5.550,th:1})}
 bau(()=>qTisch(5,-106,5,45,PI/2),qM,g);qBild('qvsf',-102.780,8.350,50,PI/2,6.600,1.560);qBild('qvsf',-103.220,8.350,50,-PI/2,6.600,1.560);qBild('qvre',-129,7.200,27.650,0,2.500,1.800);
 // Einzelnes Schaf auf dem Schertisch gibt es nicht. Es ist weggelaufen. Dreimal
 yield 1});
// ── Emu-Hauptquartier ──
QBAU.push(function*(g){const HE='#d8bd7c',ZE='#7d8156';bau(()=>{kFrame(QX,5,0,0);const r=rng(1932),reihe=(a,b,c,d,h)=>{const l=hypot(c-a,d-b),n=round(l/1.700),w=atan2(-(d-b),c-a);for(let i=0;i<n;i++){const k=(i+.5)/n,x=lerp(a,c,k),z=lerp(b,d,k);kBox(x+(r()-.5)*.14,0,z+(r()-.5)*.14,1.660,.86,.86,HE,1,w+(r()-.5)*.1);if(h&&i%3===1)kBox(x,.86,z,1.500,.8,.8,HE,1,w+.12)}};
  for(const[z0,z1]of[[-37,-21],[-9,6]]){reihe(100,z0,100,z1,1);reihe(103.200,z0,103.200,z1,0)}reihe(114,4,127,4,0);reihe(133,4,146,4,0);reihe(114,7.400,146,7.400,1);
  for(const s of[-1,1])kBox(84,-.3,-15+s*4.600,.4,5.200,.4,QFA.h,1);kBox(84,4.700,-15,.36,.34,10.400,QFA.h,0);for(const s of[-1,1])reihe(84,-15+s*6,84,-15+s*13,1);
  // Zelt mit Kartentisch und Orden
  for(const x of[121.500,131,140])for(const z of[-35.500,-28])kBox(x-.5,0,z,.18,2.900,.18,QFA.h,2);kP('pri',M4(130.300,2.850,-31.700,0,PI/2,0,9.200,2.100,20.500),ZE,.1);kBox(130.300,0,-35.700,19,2.900,.1,ZE,1);
  kBox(128,0,-31,3.300,.85,2.100,QFA.h,1);kBox(134.500,0,-31,1.900,1,.9,'#7a2f2a',1);kBox(134.500,1,-31,2,.06,1,'#ffc22e',0);for(let i=0;i<6;i++){kCyl(133.750+i*.3,1.060,-30.900+i%2*.24-.1,.1,.04,i%2?'#ffc22e':'#e9edf5',10,1,0);kBox(133.750+i*.3,1.055,-31.150+i%2*.24,.08,.03,.2,i%3?'#d8322f':'#2f5fa8',0)}
  kBox(138.500,0,-34.500,1.200,1.300,.8,'#4a5a3a',1);kBox(138.500,.6,-34.080,.9,.5,.04,'#1d2433',0);kCyl(138.900,1.300,-34.500,.03,1.300,'#c8d2da',6,1,0);
  // Feldküche
  kBox(112,0,-32.600,3.200,.95,.8,QFA.h,1);kBox(112,.95,-32.600,3.400,.07,1,'#e6dccd',0);kCyl(111.200,1.020,-32.600,.42,.5,'#30364d',14,1.100,0);kCyl(111.200,1.480,-32.600,.38,.06,'#c98f3a',14,1,0);for(let i=0;i<4;i++)kCyl(112.500+i*.3,1.020,-32.500,.12,.09,'#fff6ea',10,1.300,0);for(const s of[-1,1])kBox(112+s*1.900,0,-32.600,.12,2.900,.12,QFA.h,0);kP('box',M4(112,2.950,-32.900,.14,0,0,4.600,.08,2.700),QFA.r);
  // Wachturm mit Rampe und Tuba
  for(const a of[-1,1])for(const b of[-1,1]){kBox(154+a*1.800,-.3,-36+b*1.800,.26,6.600,.26,QFA.h,2);if(b<0)kBox(154+a*1.800,5,-36+b*1.800,.14,1.100,.14,QFA.h,0)}kBox(154,4.900,-36,4.200,.3,4.200,QFA.h,1);kRamp(154,-28.900,1.700,10.200,5.200,0,QFA.h);kP('box',M4(154,6.100,-37.900,0,0,0,3.700,.1,.1),QFA.h);for(const s of[-1,1])kP('box',M4(154+s*1.800,6.100,-36,0,0,0,.1,.1,3.800),QFA.h);addS({t:0,x:QX+154,z:-37.950,hx:2.050,hz:.12,y0:10,y1:11.200,c:1,s:0,th:1});for(const s of[-1,1])addS({t:0,x:QX+154+s*1.950,z:-36,hx:.12,hz:2,y0:10,y1:11.200,c:1,s:0,th:1});
  kBox(154,5.200,-37.300,.3,.9,.3,QFA.h,0);kP('cyl 16 .25',M4(154,6.300,-37.500,-PI/2-.5,0,0,.6,1.100,.6),'#ffc22e');kP('tor 16 .2',M4(154,6.250,-37.200,0,0,PI/2,.3),'#ffb020');
  for(const[x,z]of QVF){const h=qHoch(QX+x,z)-5;kCyl(x,h-.3,z,.11,9,'#e6dccd',8,.6,2);kP('sph 10 8',M4(x,h+8.750,z,0,0,0,.2),'#ffc22e');kCyl(x,h-.2,z,.7,.45,HE,10,.8,1)}},qM,g);yield .5;
 bau(()=>qTisch(6,91,5,-22,-PI/2),qM,g);qBild('qvhq',83.780,8.750,-15,-PI/2,7,1.580);qBild('qvhq',84.220,8.750,-15,PI/2,7,1.580);qBoden('qvla',128,5.875,-31,0,3.100,1.950);qBild('qvkb',112,8,-31.480,0,3.300,.8);qBild('qvla',126,6.700,-35.600,0,3,2);qBild('qvpk',133.500,6.600,-35.600,0,1.500,2);qBild('qvpk',86.300,6.600,-26,-PI/2,1.500,2.030);
 bau(()=>{kFrame(QX+86.380,5,-26,0);kBox(0,0,0,.1,2.700,1.700,QFA.h,1)},qM,g);yield 1});
// ── Tiere und Zeichner ──
QBAU.push(function*(g){QVK.length=QVS.length=QVE.length=QVG.length=0;
 qvKR.forEach((k,i)=>{const o={i,ph:i*1.900,x:0,y:5,z:0};if(k.st)o.st=k.st;else{o.B=qvBahn(k.p,1.400);o.n=round(o.B.L/5);o.h=k.h;o.p0=k.ph||0}const z=qvKZ(o,0);o.x=QX+z[0];o.z=z[1];QVK.push(o)});
 for(let i=0;i<31;i++){const o={i,x:QX+qvSchaf0[0],y:5,z:qvSchaf0[1],c:new T.Color(i===7?'#3a3434':i===19?'#ffc6da':['#fffaf0','#f1e9da','#ffffff'][i%3])};if(i){const w=qvWiese(i,0);o.x=QX+w[0];o.z=w[1]}QVS.push(o)}
 for(let i=0;i<12;i++)QVE.push({i,x:QX+110,y:5,z:-12});for(let i=0;i<24;i++)QVE.push({i:100+i,x:0,y:5,z:0,aus:1});
 const U=QVU;U.k=qvKSchar(g,18);yield .2;U.e=emuSchar(g,52);const[a,b,c]=qvSG();yield .4;const mk=(q,n,m=FAB)=>{const o=new T.InstancedMesh(q,m,n);o.frustumCulled=false;o.castShadow=true;o.count=0;g.add(o);return o};
 U.s=mk(a,31);U.w=mk(b,56);U.sb=mk(c,124);U.wc=new T.Color('#fffaf0');for(let i=0;i<56;i++)U.w.setColorAt(i,U.wc);U.g=qvGG().map(q=>mk(q,7,SHINY));yield .6;
 // Ringe am Boden für den grossen Satz
 U.r=new T.InstancedMesh(new T.TorusGeometry(1,.055,6,40).rotateX(PI/2),new T.MeshBasicMaterial({}),2);U.r.frustumCulled=false;U.r.visible=false;U.rc=[hdr(1.900,1.200,.15),hdr(.25,2.600,.5),hdr(1.500,.25,.18)];for(let i=0;i<2;i++)U.r.setColorAt(i,U.rc[0]);g.add(U.r);
 // Fahnen: Welle im Shader
 const q=new T.PlaneGeometry(3.400,2,12,4).translate(1.700,0,0),fm=patch(new T.MeshStandardMaterial({roughness:.8,side:T.DoubleSide}),'qvfahne',{vert:'{float k_=position.x/3.4;transformed.z+=sin(position.x*2.2-t*6.+instanceMatrix[3].x)*.28*k_;transformed.y+=sin(position.x*1.6-t*4.)*.1*k_;}',color:'{vec2 q_=vLP.xy-vec2(1.7,0.);float e_=min(length((q_-vec2(-.1,-.25))*vec2(1.,1.4))-.48,min(max(abs(q_.x-.28)-.07,abs(q_.y-.2)-.42),length(q_-vec2(.34,.62))-.15));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.98,.94,.84),step(e_,0.));}',emis:'totalEmissiveRadiance+=diffuseColor.rgb*.16;'});
 U.f=new T.InstancedMesh(q,fm,5);U.f.frustumCulled=false;U.f.castShadow=true;U.fc=new T.Color();U.fh=[0,0,0,0,0];U.fy=QVF.map(([x,z])=>qHoch(QX+x,z));for(let i=0;i<5;i++)U.f.setColorAt(i,U.fc);g.add(U.f);yield .8;
 // Brigadier: Mütze und Orden in den Massen des Emus
 const o=mesh(merge([[cyl(.13,.12,.07,14),'#4a5a3a',M4(0,2.020,.72)],[cyl(.17,.13,.06,14),'#4a5a3a',M4(0,2.080,.72)],[RBX(.16,.015,.1),'#1a1d2e',M4(0,1.995,.86,.25)],[sph(8,6),'#ffc22e',M4(0,2.060,.86,0,0,0,.028)],...[0,1,2,3,4,5,6,7].map(i=>[cyl(.045,.045,.02,10),i%2?'#ffc22e':'#e9edf5',M4(-.15+i%4*.1,1.180-(i>>2)*.13,.6+(i>>2)*-.02,PI/2-.3)]),...[0,1,2,3,4,5,6,7].map(i=>[RBX(.04,.07,.015),['#d8322f','#2f5fa8','#1fae9a'][i%3],M4(-.15+i%4*.1,1.240-(i>>2)*.13,.585)]),...[-1,1].map(s=>[LIMB([[s*.38,1.300,.1],[s*.42,1.260,-.05],[s*.4,1.180,-.18]],[.06,.07,.03],6),'#ffc22e'])]),SHINY);o.matrixAutoUpdate=false;o.visible=false;g.add(o);U.b={o,x:QX+QVBR[0],y:5,z:QVBR[1]};
 U.by=qHoch(QX+QVBR[0],QVBR[1]);
 U.p=mesh(merge([[RBX(.2,.2,.9),hdr(2.600,1.200,.2)],[new T.ConeGeometry(.34,.6,4),hdr(2.600,1.200,.2),M4(0,0,.7,PI/2)]]),GLOW,false);U.p.visible=false;g.add(U.p);
 U.o=mesh(merge([[RBX(.09,.13,.02),'#d8322f',M4(0,.09,0)],[RBX(.03,.13,.022),'#fff',M4(0,.09,0)],[cyl(.085,.085,.025,16),'#ffc22e',M4(0,-.03,0,PI/2)]]),SHINY);U.o.visible=false;g.add(U.o);U.al=0;yield 1});
QTAKT.push(dt=>{if(!QVU.k)return;qvBel=new Set();if(P.mode===88&&P.qk)qvBel.add('k'+P.qk.i);if(P.mode===89&&P.qe)qvBel.add('e'+P.qe.i);
 for(const r of remotes.values()){const a=(r.mode===88||r.mode===89)&&QVNETZ(r),k=a?(a[0]===1?'k':'e')+num(a[1],0,123):0;if(k)qvBel.add(k);if(r.qvk&&r.qvk!==k){const i=+r.qvk.slice(1),o=r.qvk[0]==='k'?QVK[i]:QVE.find(o=>o.i===i);if(o)qvLos(o,r.x-QX,r.z)}r.qvk=k}
 qvKTakt(dt);qvGTakt(dt);qvSTakt(dt);qvETakt(dt);qvFTakt(dt)});
QZIEL.push(dot=>{const n=S.dk|0;for(const o of QVK)dot(o.x,o.z,'#c98a50',2.500);if(n===4&&!drF())dot(QX+38,57,'#ffc22e',6+sin(now*5),'#fff');if(n===4&&drF())dot(QX+QVBR[0],QVBR[1],'#ffc22e',6+sin(now*5),'#fff');if(n===5&&!drF()||P.mode===89)QVF.forEach(([x,z],i)=>{if(!((P.qvF|0)>>i&1))dot(QX+x,z,'#ffc22e',5+sin(now*5),'#fff')})});
QWEG_.push(()=>{if(P.mode===88||P.mode===89)P.mode=0;P.qk=P.qe=P.qks=P.qes=null;P.qvW=P.qvO=P.qvH=0;QVK.length=QVS.length=QVE.length=QVG.length=0;for(const k in QVU)delete QVU[k]});
// ═════════ Strand, Grillplatz, Zwergpinguine und die Schraube ═════════
// Modus 90 Surfen: P.qs={a Gefährt 0 Brett 1 Grill 2 Kurt 3 nur Bauch, g Riesenwelle …}. Modus 91: P.qs.k 's' Stange, 'f' schweben, 't' tragen, 'r' gerettet werden
// Strandmasse: u zeigt ins Meer hinaus, v dem Ufer entlang. Der Sand endet bei u 188
const QSNX=.5547,QSNZ=.8321,QSW0=atan2(QSNX,QSNZ),QSAND=188.2,qsUV=(x,z)=>[x*QSNX+z*QSNZ,x*QSNZ-z*QSNX],qsXZ=(u,v)=>[u*QSNX+v*QSNZ,u*QSNZ-v*QSNX];
const qsY=(x,z)=>qHoch(QX+x,z),qsFrei=()=>P.mode<2,QSTU=[128,132],qsTu=(x,z)=>[QSTU[0]+x*cos(QSW0)+z*sin(QSW0),QSTU[1]-x*sin(QSW0)+z*cos(QSW0)];
const QSGP=[78,143.500],QSKG=[74.800,148.800],QSBU=[110.500,139],QSRU=[[4,'Brett'],[9.500,'Grill'],[15,'Kurt']].map(([v,n])=>{const[x,z]=qsXZ(186.700,v);return{x,z,n}});
// ───────── Leute ─────────
const qsBart=[[sph(10,8),'#e9e6ea',M4(0,1.660,.18,0,0,0,.13,.1,.08)]];
const QSKU=qTracht(()=>['#f2c09a','#d8322f','#ffc22e',0,2,[[cyl(.25,.26,.1,16),'#d8322f',M4(0,1.980,-.02)],[cyl(.36,.36,.02,18),'#d8322f',M4(0,1.940,.04)],[new T.TorusGeometry(.3,.075,8,22),p=>floor((atan2(p.z,p.x)+9)*1.300)%2?'#fff':'#ff7a1a',M4(0,1.250,-.3,.15)],[RBX(.08,.05,.05),'#ffc22e',M4(0,1.330,.3)]],{schuh:'#f2c09a',jo:'#f2c09a'}]),
 QSS1=qTracht(()=>['#1b2a44','#1b2a44','#16c0b0',2,4,[],{lang:1,schuh:'#e8ac84',jo:'#16c0b0'}]),QSS2=qTracht(()=>['#ff6f9c','#26314f','#ffd23d',5,1,[],{lang:1,schuh:'#7a4a32',jo:'#ffd23d'}]),
 QSGM=qTracht(()=>['#f6f2e8','#33406e','#d8322f',4,0,[[RBX(.42,.72,.03),'#d8322f',M4(0,1,.3,-.04)],[RBX(.26,.05,.035),'#fff',M4(0,1.180,.31)],[LOFT([[0,.5,.5,0],[.16,.5,.5,0],[.24,.68,.66,0],[.4,.62,.6,0],[.46,.2,.2,0]],16).rotateX(-PI/2),'#ffffff',M4(0,1.930,0)],...qsBart]]),
 QSSK=qTracht(()=>['#7a4fd0','#4a4a5a','#ffc22e',1,4,[...qHelm('#ffc22e'),[new T.TorusGeometry(.16,.05,6,6),'#c8d2da',M4(0,1.150,.32)],[RBX(.12,.36,.06),'#8f99b3',M4(.33,.86,.12,0,0,.2)]]]),
 QSKI=qTracht(()=>['#ff8a5a','#1fae9a','#fff',2,3,[[cyl(.26,.28,.12,14),'#ffd23d',M4(0,1.960,-.02)],[new T.TorusGeometry(.4,.1,8,18),p=>floor((atan2(p.z,p.x)+9)*1.600)%2?'#fff':'#1f8fd6',M4(0,.9,0,PI/2)]],{schuh:'#e8ac84'}]);
const QSKH=qsTu(-4.600,1.500),QSTL=[[104.500,137,0],[99.500,141.500,1],[111,130.500,2],[93.500,147,3],[118.500,125,4],[88,152,5],[134.500,120.500,0]];
QROH.push({v:QSKU,k:'Kurt',name:'Kurt Welle',x:QSKH[0],z:QSKH[1],yaw:QSW0+PI,w:{}},
 {v:QSS1,k:'surf',x:101,z:150.500,yaw:QSW0,w:{zeig:1}},{v:QSS2,k:'surf',x:103,z:151.500,yaw:QSW0+2.400,w:{lach:1}},{v:QSS1,k:'surf',p:[[92,155],[110,143.500],[128,127],[139,117]],sp:3.100},{v:QSS2,k:'surf',x:119.500,z:137.500,yaw:QSW0+.7,w:{up:1}},
 ...[[0,QT.strand,{lie:1}],[1,QSS2,{lie:1}],[2,QT.reis2,{lie:1}],[3,QT.strand,{sit:1,uh:-.42}],[4,QSS1,{lie:1}],[6,QT.strand,{sit:1,uh:-.42}]].map(([i,v,w])=>{const[x,z]=QSTL[i];return{v,k:'sonn',x:x+QSNX*.8,z:z+QSNZ*.8,yaw:QSW0,sitzt:1,w}}),
 {v:QSKI,k:'kind',kr:[QSBU[0],QSBU[1],2.500],sp:1.700,sc:.64},{v:QT.kind,k:'kind',kr:[QSBU[0],QSBU[1],2.700],ph0:2.100,sp:1.700,sc:.6},{v:QSKI,k:'kind',kr:[121,133,3],sp:2.400,sc:.68},{v:QT.strand,k:'burg',x:QSBU[0]+2.200,z:QSBU[1]-2.600,yaw:-.7,w:{tuck:1}},
 {v:QSGM,k:'grill',name:'Grillmeister Glutz',x:QSGP[0],z:QSGP[1]-1.300,yaw:0,w:{tuck:1}},{v:QT.dorf3,k:'esser',x:83.600,z:147.500,yaw:PI/2,sitzt:1,w:{sit:1,ess:1}},{v:QT.reis1,k:'esser',x:86.600,z:148.100,yaw:-PI/2,sitzt:1,w:{sit:1}},{v:QT.dorf1,k:'esser',x:86.600,z:146.900,yaw:-PI/2,sitzt:1,w:{sit:1,ess:1}},{v:QT.dorf2,k:'esser',x:73,z:144.500,yaw:1.200,w:{ess:1}},
 {v:QSSK,k:'schraub',name:'Dr. Regula Gewinde',x:93,z:-105,yaw:.9,w:{buch:1}},{v:QT.reis1,k:'schrei',x:97.500,z:-134,yaw:.8,w:{zeig:1}},{v:QT.reis2,k:'schrei',p:[[90,-116],[95,-133],[108,-139],[122,-135]],sp:1.200},
 ...[0,1,2].map(i=>({v:QT.amt,k:'insp',x:70,z:141,yaw:0,nr:i,w:{}})),...[[-64,115.400],[-57,110.400],[-52,115.400],[-46,110.200],[-41,115.200],[-36,109.800],[88,-83],[90,-95]].map(([x,z],i)=>({v:[QT.dorf1,QT.reis1,QT.dorf3,QT.reis2][i%4],k:'spal',x,z,yaw:i>5?(i-6)*2+2.300:i%2?0:PI,nr:i,w:{}})));
Object.assign(QSA,{
 surf:[['Die beste Welle kommt alle neun Sekunden. Pünktlicher als der Bus.','Ich surfe seit zehn Jahren. Oben bin ich seit gestern.','Der Grill liegt besser im Wasser als mein Brett.','Weg vom Schaum. Der Schaum gewinnt immer.'],['Sauberer Abgang!','Neun Punkte! Abzug für die Landung!','Das war MEINE Welle!']],
 sonn:[['Ich drehe mich um zwölf. Bis dahin bin ich links roh.','Die Sonne kommt hier von unten. Sagt das Amt.','Dieses Tuch ist besetzt. Seit 1994.','Ist Kurt weg? Er hat mich heute schon viermal gerettet.'],['Danke, ich war auf der Seite noch nicht durch!','Endlich gewendet!','Mein Sonnenöl!']],
 burg:[['Das ist keine Sandburg. Das ist ein Baugesuch.','Der Turm hält. Bis man ihn anschaut.'],['Einsturz! Nicht versichert!','Zurück auf Feld eins!']],
 grill:[['Eine Wurst wendet man genau einmal. Hier wendet sie sich selbst.','Nehmen Sie eine. Bevor sie geht.','Der Kugelgrill bleibt zu. Er sagt, er sei besetzt.'],['Die Zange! Rettet die Zange!','Ich bin medium!']],
 esser:[['Senf kommt hier an die Decke.','Festhalten beim Abbeissen. Sonst beisst sie zurück.','Mein Kartoffelsalat ist noch da. Alle andern sind weg.'],['Meine Wurst fliegt! Diesmal war ich es!','Mit Schwung schmeckt es besser!']],
 schraub:[['Ein Linksgewinde. Unter einer ganzen Insel. Ich habe geweint.','Wer hat sie eingesetzt? Jemand mit sehr kleinen Händen und sehr viel Ausdauer.','Im Schlitz steckt eine Stange. Ich habe daran gezogen. Sie auch, oder?','Es fehlt eine Unterlagscheibe. Fragen Sie nicht. Doch, fragen Sie.'],['Faszinierend! Ich drehe durch! Nach links!','Das war ein Drehmoment!']],
 schrei:[['Im Prospekt stand Aussichtspunkt. Man sieht eine Schraube.','Halten Sie sie bitte nicht fest. Ich will ein Foto ohne Hände.','Von hier sieht man bis Dubai. Es glänzt.'],['Das gibt nur vier Sterne!','Bitte nochmals, ich hatte die Augen zu!']],
 insp:[['Formular 8: Steigt die Wurst, steigt die Gebühr.','Bitte nicht füttern. Ich bin im Dienst.','Drei Zentimeter über Rost. Das ist ein Flugkörper.'],['Das kommt ins Protokoll! Mit Senf!','Beamtenbeleidigung! Im Flug!']],
 spal:[['Sechs! Ich habe sie gezählt! Es waren sechs!','Jedes Jahr denke ich, der Schlüssel ist kleiner geworden.'],['Vor der Parade! Unerhört!','Ich falle aus der Reihe!']]});
qWart.push(()=>S.dk===5&&drF()&&'Kurt');
const QSKS=['Halt! Sie stehen an Land! Das kann jederzeit passieren!','Ich habe heute 41 Menschen gerettet. Alle standen.','Schwimmen? Ich? Nein. Wieso fragt das immer jemand?','Das Meer ist gefährlich. Darum stehe ich mit dem Rücken dazu.'],
 QSKD=['Ich war draussen! Ich habe geschrien wie ein Profi!','Seit den Wellen träume ich vom Meer. Ich schreie auch im Schlaf.'],QSKN=['Drei Wellen! Ich lebe! Schauen Sie in der Pinguinbucht nach, im Westen. Dort wohnt jemand Kleines.'];
QREDE.Kurt=o=>{if(drRede(6))return true;const n=S.dk|0;if(n===6&&!drF()){qsAuf(2);return true}rede('Kurt Welle',[n===6?QSKN[0]:pick(n>6?QSKD.concat(QSKS):QSKS)],()=>{if(P.mode<2&&n!==6)qsRett(o)});return true};
let qsKu=null;const qsLeut=k=>QLEUT.filter(o=>o.k===k);
/** Haltung einer Figur für dieses Bild übersteuern, null gibt sie zurück */
const qsHalt=(o,h)=>{if(h){if(!o.qsH){o.qsH=1;o.qsA=o.haltung}o.haltung=h}else if(o.qsH){o.qsH=0;o.haltung=o.qsA;o.qsA=undefined}};

// ───────── Bilder ─────────
QATL.push(function*(){const C=[['#d8322f','#fff6ea'],['#1f8fd6','#ffd23d'],['#1fae7a','#fff'],['#ff8a1f','#33406e'],['#7a4fd0','#7ef0c0'],['#ff6f9c','#fff6ea']];
 for(let i=0;i<6;i++){qFeld('qst'+i,84,164,(x,w,h)=>{const[a,b]=C[i];x.fillStyle=a;x.fillRect(0,0,w,h);x.fillStyle=b;if(i%3===0)for(let j=0;j<6;j++)x.fillRect(0,8+j*28,w,13);else if(i%3===1){for(let j=0;j<6;j++)for(let k=0;k<4;k++)if((j+k)%2)x.fillRect(k*21,j*28,21,28)}else{x.beginPath();x.arc(w/2,h/2,34,0,TAU);x.fill();x.fillStyle=a;x.beginPath();x.arc(w/2,h/2,20,0,TAU);x.fill()}x.fillStyle='rgba(255,255,255,.7)';x.fillRect(0,0,w,4);x.fillRect(0,h-4,w,4);x.font='15px '+QSFO;x.textAlign='center';x.fillText(['BESETZT','SEIT 6 UHR','MEINS','AUCH MEINS','VON KURT','GERETTET'][i],w/2,h-12)});yield i/12}
 qSchild('qsret',['RETTUNG AN LAND','Im Wasser bitte selber schauen.'],420,96,'#d8322f','#fff',.8);qSchild('qskur',['KURT','liegt hier bei Flut'],220,80,'#ffc22e','#26314f',.8);qSchild('qsgri',['GRILLSTELLE','Würste an der kurzen Leine führen.'],420,96,'#4a3226','#ffe9b8',.8);yield .7;
 qSchild('qsinsel',['INSEL','Bitte links herum. Gez. unleserlich, sehr klein.'],460,96,'#30364d','#ffc22e',.8);qSchild('qsnicht',['NICHT DREHEN','Danke, dass Sie nicht drehen.'],360,86,'#fff6ea','#d8322f',.8);qSchild('qsdw',['DIENSTWEG','Nur für Personal bis 40 cm'],240,60,'#2f5298','#fff',.82);
 qFeld('qstue',96,120,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#3a2418';x.beginPath();x.moveTo(4,h);x.lineTo(4,46);x.arc(48,46,44,PI,0);x.lineTo(92,h);x.fill();x.fillStyle='#2f5298';x.beginPath();x.moveTo(12,h);x.lineTo(12,48);x.arc(48,48,36,PI,0);x.lineTo(84,h);x.fill();x.fillStyle='rgba(255,255,255,.16)';for(let i=0;i<4;i++)x.fillRect(16+i*18,30,3,90);x.fillStyle='#ffe9b8';x.beginPath();x.arc(48,50,12,0,TAU);x.fill();x.fillStyle='#3a2418';x.fillRect(46,38,4,24);x.fillRect(36,48,24,4);x.fillStyle='#ffc22e';x.beginPath();x.arc(74,84,5,0,TAU);x.fill();x.font='15px '+QSFO;x.textAlign='center';x.fillText('6',48,108)});yield 1});
// ───────── Formen ─────────
const QSPR=[[0,0],[.25,.012],[.42,.13],[.47,.36],[.44,.6],[.375,.8],[.345,.93],[.35,1.060],[.3,1.190],[.19,1.280],[0,1.330]];
const qsAuge=y=>[-1,1].flatMap(s=>[[sph(9,7),'#eef6ff',M4(s*.15,y,.29,0,0,0,.075,.085,.05)],[sph(7,5),'#0b0f1c',M4(s*.145,y,.33,0,0,0,.038,.046,.03)]]),qsSchn=y=>[[new T.ConeGeometry(.06,.22,9),'#2a3150',M4(0,y,.42,PI/2+.15)]];
const qsZwG=()=>merge([[new T.LatheGeometry(new T.SplineCurve(QSPR.map(p=>new T.Vector2(...p))).getPoints(17),26),p=>{const a=abs(atan2(p.x,p.z)),b=p.y>.88?.45-(p.y-.88)*3:1.080;return a<b?'#fbfdff':p.y>1?'#2f5298':'#4a74c0'}],...qsAuge(1.090),...qsSchn(1),
  ...[-1,1].flatMap(s=>[[sph(9,7),'#3f69b4',M4(s*.47,.6,0,0,0,s*.3,.055,.32,.15)],[sph(8,6),'#f0b3ab',M4(s*.17,.04,.16,0,0,0,.12,.045,.2)]])]),
 qsPeek=()=>merge([[sph(12,8),'#2f5298',M4(0,1.040,.1,0,0,0,.36,.32,.2)],...qsAuge(1.090),...qsSchn(1)]);
const qsKeyG=()=>{const s=new T.Shape();s.absarc(0,0,.56,.62,TAU-.62,false);s.lineTo(.12,-.24);s.lineTo(-.12,-.24);s.lineTo(-.12,.24);s.lineTo(.12,.24);s.closePath();const e=q=>new T.ExtrudeGeometry(q,{depth:.16,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:16}).translate(0,0,-.08),r=new T.Shape();r.absarc(0,0,.44,0,TAU,false);const h=new T.Path();h.absarc(0,0,.2,0,TAU,true);r.holes.push(h);
 return merge([[e(s),'#c8d2da',M4(1.900,0,0,PI/2)],[RBX(3.300,.12,.3),'#aab6c4',M4(0,0,0)],[RBX(1.600,.14,.12),'#d8322f',M4(-.1,.01,0)],[e(r),'#c8d2da',M4(-1.900,0,0,PI/2)]])};
const qsBrG=()=>merge([[sph(20,10),p=>abs(p.x)<.05?'#d8322f':p.z>.5?'#ffd23d':'#fff6ea',M4(0,0,0,0,0,0,.34,.06,1.250)],[EXT([[0,0],[.22,0],[.05,.24]],.04,.01),'#26314f',M4(0,-.26,-1.050,0,PI/2)]]),
 qsGrG=()=>merge([[sph(18,10),p=>p.y>.03?'#d8322f':'#9c2320',M4(0,.36,0,0,0,0,.72,.42,.72)],[cyl(.7,.7,.05,20),'#3a3d4a',M4(0,.76,0)],...[0,1,2,3,4,5,6].map(i=>[new T.BoxGeometry(.03,.03,1.300),'#c8d2da',M4(-.45+i*.15,.8,0)]),...[0,1,2].map(i=>[LIMB([[cos(i*2.090)*.4,.2,sin(i*2.090)*.4],[cos(i*2.090)*.66,-.32,sin(i*2.090)*.66]],[.05,.04],6),'#30364d']),...[-1,1].map(s=>[RBX(.08,.08,.36),'#7a5236',M4(s*.78,.55,0)])]),
 qsWuG=()=>merge([[LIMB([[-.24,.03,0],[-.1,0,0],[.1,0,0],[.24,.03,0]],[.05,.075,.075,.05],9),p=>abs(sin(p.x*22))<.2?'#5a2a16':'#b5562c']]),
 qsSiG=()=>merge([[cyl(.035,.035,2.500,7),'#f4f6ff',M4(0,1.100,0)],[new T.ConeGeometry(1.500,.6,16,1,true),p=>floor((atan2(p.z,p.x)+PI)/PI*4+.01)%2?'#fff6ea':'#d8322f',M4(0,2.250,0)],[new T.ConeGeometry(1.480,.58,16,1,true).scale(-1,1,1),'#e7b7a4',M4(0,2.240,0)],[sph(8,6),'#ffc22e',M4(0,2.580,0,0,0,0,.07)]]),
 qsBaG=()=>merge([[sph(18,12),p=>floor((atan2(p.z,p.x)+PI)/PI*3+.01)%2?'#fff':p.x>0?'#1f8fd6':'#ffc22e',M4(0,.42,0,0,0,0,.42)]]);
// Welle: x von −1 bis 1 der Breite nach, y Höhe 0 bis 1, rollt nach +z
const QSWP=[[-3,-.6],[-2.200,0],[-1.500,.16],[-.9,.46],[-.45,.78],[-.05,.97],[.25,1],[.5,.93],[.6,.8],[.48,.66],[.36,.46],[.42,.24],[.7,.06],[1.100,-.6]];
function qsWeG(){const N=26,P_=[],I_=[],M=QSWP.length;for(let i=0;i<=N;i++){const x=i/N*2-1,k=sst(0,.22,1-abs(x))*(.93+.07*sin(i*1.700));for(const[z,y]of QSWP)P_.push(x,y<0?y:y*k,z*(.45+.55*k)-(1-k)*1.200+.12*sin(i*2.300))}for(let i=0;i<N;i++)for(let j=0;j<M-1;j++){const a=i*M+j;I_.push(a,a+1,a+M,a+M,a+1,a+M+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P_,3));g.setIndex(I_);g.computeVertexNormals();return g}
const qsWeM=()=>patch(new T.MeshStandardMaterial({roughness:.16,side:T.DoubleSide}),'druwelle',{color:`float y_=vLP.y,q_=vWP.x*.83-vWP.z*.55;vec3 a_=mix(vec3(.01,.14,.30),vec3(.03,.42,.50),smoothstep(0.,.6,y_));a_=mix(a_,vec3(.12,.72,.66),smoothstep(.5,.95,y_));
 float n_=fbm(vec2(q_*.8,y_*5.+t*1.4)),s_=smoothstep(.55,.75,fbm(vec2(q_*2.6,y_*1.6+t*.9)))*smoothstep(-.2,.3,vLP.z);float f_=max(max(smoothstep(.80,.93,y_+(n_-.5)*.34),smoothstep(.16,.02,y_+(n_-.5)*.2)*.8),s_*.55);diffuseColor.rgb=mix(a_,vec3(.93,.97,1.),f_);`,rough:`roughnessFactor=mix(.16,.8,f_);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(.22,.26,.27);`});
const QSM={};                                                            // alles Bewegte, als InstancedMesh
const qsPut=(k,m)=>{const o=QSM[k];if(o&&o.n_<o.max_)o.setMatrixAt(o.n_++,m)};
// ───────── Sachen am Strand: k 0 Schirm, 1 Deko-Brett, 2 Ball ─────────
const QSDI=[...[[104.500,137],[111,130.500],[93.500,147],[118.500,125],[134.500,120.500]].map(([x,z],i)=>({k:'si',x:x-QSNX*1.500+.9,z:z-QSNZ*1.500,w:i})),...[[99,152.500],[100.200,153.200],[101.400,154],[133.600,128.200],[134.700,127.400],[91,149.500]].map(([x,z],i)=>({k:'br',x,z,w:.4+i*.3,st:1})),...[[115,136],[107,146.500],[96,137]].map(([x,z])=>({k:'ba',x,z,w:0}))].map((o,i)=>({...o,i,fl:-99,dx:0,dz:1}));
const QSBG={h:1,o:null},QSWE=new Map();                                   // Sandburg; gegessene Würste

// ───────── Bauten ─────────
const qsFels=(x,z,w,L)=>{const y=qsY(x,z);for(const[a,b,c,r,s]of[[0,.5,-1.100,1.500,1],[-1.500,.2,-.8,1.100,2],[1.500,.3,-.9,1.200,3],[.2,1.300,-1.600,1.100,4],[-.9,1,-1.600,.9,5]]){const m=M4(QX+x,y,z,0,w).multiply(M4(a,b,c,s,s*2,0,r,r*.85,r));L.push([new T.IcosahedronGeometry(1,2),p=>sin(p.x*3+p.y*5)*sin(p.z*4)>.1?'#c96a3a':'#a84e28',m])}addS({t:1,x:QX+x-sin(w)*1.300,z:z-cos(w)*1.300,r:1.500,y0:y-1,y1:y+2.200})};
const QSTO=[[-119,120,-1.900],[-23,106.800,-1],[79.500,-79.500,.9]];            // die drei kleinen Türen: Bucht, Dorf, Schraube
QBAU.push(function*(g){
 const I_=(k,q,m,n,sh=true)=>{const o=new T.InstancedMesh(q,m,n);o.frustumCulled=false;o.castShadow=sh;o.receiveShadow=true;o.count=0;o.max_=n;o.n_=0;g.add(o);QSM[k]=o};
 I_('zw',qsZwG(),FAB,14);I_('pe',qsPeek(),FAB,5,false);yield .05;I_('br',qsBrG(),SHINY,20);I_('gr',qsGrG(),SHINY,8);I_('wu',qsWuG(),SHINY,30);yield .1;I_('si',qsSiG(),FAB,8);I_('ba',qsBaG(),SHINY,4);I_('sc',new T.IcosahedronGeometry(1,2),patch(new T.MeshStandardMaterial({color:'#dfeef6',roughness:1}),'druschaum',{color:`float b_=fbm(vWP.xz*2.6+vWP.y*3.);diffuseColor.rgb*=mix(vec3(.55,.80,.88),vec3(1.),smoothstep(.3,.62,b_+vWN.y*.22));`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*.16;`}),240,false);I_('we',qsWeG(),qsWeM(),3,false);yield .15;
 QSM.key=mesh(qsKeyG(),SHINY);QSM.key.frustumCulled=false;g.add(QSM.key);
 // Rettungsturm
 const ty=qsY(...QSTU);bau(()=>{kFrame(QX+QSTU[0],ty,QSTU[1],QSW0);const H=QFA.h,R='#d8322f',W='#fff6ea';for(const a of[-1,1])for(const b of[-1,1])kBox(a*1.500,-1.500,b*1.500,.26,4.500,.26,H,1);kBox(0,2.900,0,3.900,.2,3.900,'#c9945c',1);kRamp(0,-4.700,1.500,5.600,0,3.080,H);
  for(const a of[-1,1]){kBox(a*1.880,3.100,0,.1,.95,3.900,R,1);kBox(a*1.250,3.100,-1.900,1.300,.95,.1,R,1)}kBox(0,3.100,1.900,3.900,.95,.1,R,1);for(const a of[-1,1])for(const b of[-1,1])kBox(a*1.800,3.100,b*1.800,.12,2.500,.12,W,0);kP('pri',M4(0,5.500,0,0,0,0,4.700,1.100,4.500),R,.1);kBox(0,5.450,0,4.400,.1,4.200,W,0);
  kBox(0,3.100,1.250,.9,.8,.5,W,1);kP('cyl 14 .35',M4(0,4.150,1.500,PI/2+.15,0,0,.34,.7,.34),'#ffc22e');kCyl(1.900,3,-1.900,.05,5.200,W,8,1,0);kP('box',M4(2.750,7.350,-1.900,0,.1,0,1.600,.8,.04),R);kP('box',M4(2.750,7.650,-1.900,0,.1,0,1.600,.18,.05),'#ffc22e');for(const a of[-1,1])kP('tor 20 .24',M4(a*1.960,3.550,.2,0,0,PI/2,.4),W)},qM,g);
 {const[a,b]=qsTu(0,1.960);qBild('qsret',a,ty+3.570,b,QSW0,3.600,.82);const[c,d]=qsTu(0,-2.260);qBild('qsret',c,ty+5.240,d,QSW0+PI,2.600,.52);const[e,f]=qsTu(3.300,-5.500);bau(()=>qTisch(4,e,qsY(e,f),f,QSW0+PI),qM,g)}yield .25;
 // Badetücher folgen dem Sand
 for(const[x,z,i]of QSTL){const p=(a,b)=>{const X=x+a*QSNZ+b*QSNX,Z=z-a*QSNX+b*QSNZ;return[X,qsY(X,Z)+.05,Z]};qAt.l.push(['qst'+i,[p(-.62,-1.250),p(.62,-1.250),p(-.62,1.250),p(.62,1.250)],[0,1,0]])}
 // Schild an Kurts Liegeplatz, Sandburg
 {const k=QSRU[2],[x,z]=[k.x-QSNX*1.900,k.z-QSNZ*1.900],y=qsY(x,z);bau(()=>{kFrame(QX+x,y,z,QSW0);kBox(0,-.4,0,.1,1.300,.1,QFA.h,0);kBox(0,.800,0,1.300,.5,.08,'#4a3226',0)},qM,g);qBild('qskur',x+QSNX*.06,y+1.050,z+QSNZ*.06,QSW0,1.300,.48);qBild('qskur',x-QSNX*.06,y+1.050,z-QSNZ*.06,QSW0+PI,1.300,.48)}
 {const S_='#e2c08a',L=[[cyl(1.150,1.350,.4,18),S_,M4(0,.1,0)],[cyl(.42,.5,.95,14),S_,M4(0,.7,0)],[new T.ConeGeometry(.46,.4,14),'#d1a86c',M4(0,1.370,0)],[cyl(.015,.015,.5,5),'#7a5236',M4(0,1.700,0)],[RBX(.3,.18,.02),'#d8322f',M4(.16,1.860,0)]];for(let i=0;i<5;i++){const a=i*TAU/5;L.push([cyl(.22,.26,.6,10),S_,M4(cos(a)*.95,.5,sin(a)*.95)],[new T.ConeGeometry(.25,.25,10),'#d1a86c',M4(cos(a)*.95,.92,sin(a)*.95)])}QSBG.o=mesh(merge(L),FAB);QSBG.o.position.set(QX+QSBU[0],qsY(...QSBU),QSBU[1]);g.add(QSBG.o)}yield .35;
 // Grillplatz
 const gy=qsY(...QSGP);bau(()=>{const H=QFA.h;kFrame(QX+QSGP[0],gy,QSGP[1],0);kBox(0,-.5,0,3.600,1.450,1.300,'#a8542f',1);kBox(0,.95,0,3.800,.08,1.500,'#5a3a30',0);kBox(0,1.030,0,3.300,.03,1.050,hdr(2.600,.7,.12),0);for(let i=0;i<17;i++)kBox(-1.600+i*.2,1.080,0,.035,.035,1.150,'#30364d',0);kBox(-2.400,-.5,0,1,1.350,1.100,H,1);kBox(-2.400,.85,0,1.100,.06,1.200,'#fff6ea',0);kCyl(-2.620,.91,.2,.09,.34,'#d8322f',10,.6,0);kCyl(-2.380,.91,.25,.09,.34,'#ffc22e',10,.6,0);kP('sph 12 6',M4(-2.300,.95,-.25,0,0,0,.3,.14,.3),'#f4f6ff');kP('sph 12 6',M4(-2.300,1.020,-.25,0,0,0,.26,.12,.26),'#e8d79a');
  for(const s of[-1,1])kBox(s*2.700,-.5,-2.300,.16,4,.16,H,1);kP('box',M4(0,3.500,-2.300,.12,0,0,6.200,.09,1.900),QFA.b);kBox(0,2.760,-1.400,5.400,.98,.12,H,0);kBox(0,2.760,-3.200,5.400,.98,.12,H,0);
  const tx=85.100,tz=147.500;kFrame(QX+tx,qsY(tx,tz),tz,0);kBox(0,.78,0,1.300,.09,3,'#b98a4e',1);for(const s of[-1,1])kBox(0,-.3,s*1.100,.9,1.080,.12,H,0);for(const s of[-1,1]){kBox(s*1.500,.36,0,.5,.08,3,'#b98a4e',1);for(const q of[-1,1])kBox(s*1.500,-.3,q*1.200,.4,.68,.1,H,0)}for(const[a,b]of[[-.35,0],[.35,.6],[.35,-.6]]){kCyl(a,.87,b,.2,.03,'#fff6ea',12,1,0);kP('sph 8 6',M4(a,.92,b,0,0,0,.14,.05,.07),'#b5562c')}
  kFrame(QX+QSKG[0],qsY(...QSKG),QSKG[1],0);for(let i=0;i<3;i++)kP('box',M4(cos(i*2.090)*.4,0,sin(i*2.090)*.4,0,0,0,.08,.8,.08),'#30364d');if(!kS)kBox(0,0,0,1,1.200,1,H,1)},qM,g);qBild('qsgri',QSGP[0],gy+3.250,QSGP[1]-1.300,0,4.200,.95);qBild('qsgri',QSGP[0],gy+3.250,QSGP[1]-3.300,PI,4.200,.95);
 {const L=[[sph(18,9),'#26314f',M4(0,.95,0,0,0,0,.7,.5,.7)]],D=mesh(merge(L),SHINY);D.position.set(QX+QSKG[0],qsY(...QSKG),QSKG[1]);g.add(D);const d=QSM.dek=mesh(merge([[new T.SphereGeometry(.72,18,8,0,TAU,0,PI/2),'#d8322f',M4(0,0,.72,0,0,0,1,.62,1)],[RBX(.3,.07,.07),'#7a5236',M4(0,.5,.72)]]),SHINY);d.position.set(QX+QSKG[0],qsY(...QSKG)+1.020,QSKG[1]-.72);g.add(d)}yield .5;
 // Drei Felsen mit kleiner Türe, dazu Hausrat in der Bucht
 {const L=[];for(const[x,z,w]of QSTO){qsFels(x,z,w,L);const y=qsY(x,z),X=x+sin(w)*.42,Z=z+cos(w)*.42;L.push([RBX(1,1.300,.5),'#8a4a2a',M4(QX+x+sin(w)*.12,y+.5,z+cos(w)*.12,0,w)]);qBild('qstue',X,y+.52,Z,w,.78,.98);qBild('qsdw',X,y+1.200,Z,w,1.240,.31)}
  // Sechs Badetücher in Grösse S, Bank, Briefkasten
  const[bx,bz]=[-125,122.500];for(let i=0;i<6;i++){const x=bx-1.500+i*.62,z=bz+4.200;L.push([RBX(.4,.03,.72),['#d8322f','#1f8fd6','#1fae7a','#ff8a1f','#7a4fd0','#ff6f9c'][i],M4(QX+x,qsY(x,z)+.04,z)])}
  L.push([RBX(2.200,.07,.3),'#b98a4e',M4(QX+bx,qsY(bx,bz)+.26,bz)],...[-1,1].map(s=>[RBX(.08,.26,.26),'#7a5236',M4(QX+bx+s*.9,qsY(bx,bz)+.12,bz)]),[RBX(.06,.6,.06),'#7a5236',M4(QX-117.600,5.300,122.600)],[RBX(.26,.2,.34),'#d8322f',M4(QX-117.600,5.680,122.600,0,-1.900)]);
  g.add(mesh(merge(L),FAB));yield .65}
 // Die Schraube
 const[sx,sz]=QSCH,sy=QSR,K=QSM.schr=new T.Group(),a0=Math.asin(.62/7),s=new T.Shape();s.absarc(0,0,6.850,a0,PI-a0,false);s.closePath();const h=()=>new T.ExtrudeGeometry(s,{depth:1.150,bevelEnabled:true,bevelSize:.15,bevelThickness:.15,bevelSegments:3,curveSegments:40}).rotateX(-PI/2).translate(0,.35,0),fa=p=>{const r=hypot(p.x,p.z);return p.y<.3?'#6b7285':sin(r*9)>.86?'#8f99ab':sin(p.x*2.300+p.z)*sin(p.z*1.700)>.72?'#b5744a':'#aab4c4'};
 K.add(mesh(merge([[h(),fa,M4(0,0,0,0,PI/2)],[h(),fa,M4(0,0,0,0,-PI/2)],[cyl(6.900,6.900,.5,48),'#4a5062',M4(0,.25,0)]]),SHINY));
 K.add(mesh(merge([[cyl(.17,.17,21.600,12),'#8a5a30',M4(0,1.080,0,PI/2)],...[-1,1].flatMap(s=>[[cyl(.2,.2,2.600,12),p=>floor(p.z*2.500+40)%2?'#fff6ea':'#d8322f',M4(0,1.080,s*9.400,PI/2)],[sph(12,8),'#ffc22e',M4(0,1.080,s*10.850,0,0,0,.26)]])]),FAB));K.position.set(QX+sx,sy+.02,sz);g.add(K);addS({t:1,x:QX+sx,z:sz,r:7.050,y0:sy-1,y1:sy+1.650});yield .8;
 bau(()=>{kFrame(QX+sx,sy,sz,0);kP('cyl 48 1',M4(0,-.6,0,0,0,0,8.300,.66,8.300),'#7d6a5c');for(let i=0;i<16;i++){const a=i/16*TAU+.2;kP('box',M4(sin(a)*13.800,-.6,cos(a)*13.800,0,a,0,.16,1.500,.16),QFA.h)}const[x,z]=[-13.500,13];kFrame(QX+sx+x,qsY(sx+x,sz+z),sz+z,-.57);for(const s of[-1,1])kBox(s*1.900,-.4,0,.14,2.900,.14,QFA.h,0);kBox(0,1.580,0,4,.86,.12,'#30364d',0);kFrame(QX+sx+13.600,sy-.1,sz+6,1.150);kBox(0,-.4,0,.14,1.900,.14,QFA.h,0);kBox(0,1.290,0,2.200,.54,.1,QFA.h,0);
  kFrame(QX+sx-3,qsY(sx-3,sz-15),sz-15,PI);kBox(0,0,0,.16,1.350,.16,'#30364d',1);kP('cyl 12 .8',M4(0,1.500,-.2,PI/2,0,0,.16,.7,.16),'#1f8fd6')},qM,g);
 {const x=sx-13.500,z=sz+13,y=qsY(x,z);qBild('qsinsel',x+sin(-.57)*.1,y+2,z+cos(-.57)*.1,-.57,3.900,.82);qBild('qsinsel',x-sin(-.57)*.1,y+2,z-cos(-.57)*.1,PI-.57,3.900,.82);qBild('qsnicht',sx+13.600+sin(1.150)*.09,sy+1.450,sz+6+cos(1.150)*.09,1.150,2.100,.5);qBild('qsnicht',sx+13.600-sin(1.150)*.09,sy+1.450,sz+6-cos(1.150)*.09,1.150+PI,2.100,.5)}
 Object.assign(WELTTEIL.qTest,{qsWellen,qsGross,QSD,QSZ,qsZug,QSDI,QSM,qsUV,qsXZ,qsAuf,QSTO,QSWE});yield 1});
QWEG_.push(()=>{for(const k in QSM)delete QSM[k];QSBG.o=null;qsKu=null;QSWE.clear();QSSP.length=0;QSD.v=QSD.w=0;QSD.f=-99;if(P.mode===90||P.mode===91)P.mode=0;P.qs=null});

// ───────── Wellen ─────────
/** Die Wellen, die gerade laufen: alle 9 s eine. u Ort, h Höhe, f Grenze des Schaums auf der Seite d */
const qsWellen=()=>{const c=ck(),n=floor(c/9);return[n,n-1].map(m=>{const a=c-m*9,d=m%2?1:-1;return{m,a,d,u:219.500-3.150*a,h:1.550*sst(0,2,a)*(1-sst(9.700,10.700,a)),f:12-d*28+d*2.700*a}}).filter(w=>w.a<10.700)};
const QSG0=[122,180],QSGD=[-.8112,-.5848],QSGL=150.400,QSGW=atan2(QSGD[0],QSGD[1]);
/** Riesenwelle (Ereignis 3): s Weg vom Meer ins Dorf, h Höhe, y Fuss, b halbe Breite, roll: nimmt jetzt alles mit */
const qsGross=()=>{const e=qEreig(3);if(!e||e.t<1.500||e.t>31)return null;const t=e.t,s=t<12?-22+18*sst(1.500,12,t):min(QSGL,-4+(t-12)*9.600),k=1-sst(28.200,30.800,t),x=QSG0[0]+QSGD[0]*s,z=QSG0[1]+QSGD[1]*s,g=q=>max(0,qsY(x+QSGD[0]*q,z+QSGD[1]*q));
 return{s,t,n:e.n,x,z,y:(g(-4)+g(0)+g(5))/3-(1-k)*3,h:(5*sst(1.500,11,t)+1.500*sst(20,80,s))*k,b:lerp(27,21,sst(60,140,s)),roll:t>=12&&s<QSGL-1}};
const qsAlong=(x,z)=>[(x-QSG0[0])*QSGD[0]+(z-QSG0[1])*QSGD[1],-(x-QSG0[0])*QSGD[1]+(z-QSG0[1])*QSGD[0]];
const QSNA=['Brett','Grill','Kurt','Bauch'],QSKR=['AAAAH!','Nass! Es ist NASS!','Ist das noch Land?','Aaaa. Schön hier. Aaaa.','Ich rette Sie! Retten Sie mich!','Mama!'];
const qsFremd=a=>{for(const r of remotes.values())if(!r.weg&&r.mode===90&&num(qNetz(r,qsN),0,9)===a+1)return r;return null};
function qsAuf(a,gr){if(a===2&&!gr&&qsFremd(2)){toast('Kurt ist schon draussen. Man hört ihn.');return}const[u,v]=qsUV(P.x-QX,P.z);
 P.qs={a,t:0,u:gr?u:max(QSAND-1,min(u,QSAND+2)),v,w:QSW0,s:0,h:0,vh:0,dw:0,dr:0,p:0,y:P.y,g:gr||0};P.mode=90;P.vx=P.vy=P.vz=0;P.pitch=0;P.ride=null;if(!gr){P.yaw=QSW0;wKam(QSW0,.3);SFX.splash();if(a===2){SFX.squawk();if(qsKu)qSag(qsKu,'Bin ich noch an Land?')}if((S.s.drsurf|0)<2)toast('Hinaus paddeln. Die Welle kommt alle neun Sekunden.')}}
function qsAb(){const q=P.qs;if(!q)return;if(q.g||q.u<QSAND+1.500){P.mode=4;P.qs=null;toAir(0);P.vy=5;const d=q.g?0:-4;P.vx=QSNX*d;P.vz=QSNZ*d;P.qsNz=now+5;P.y+=.3;return}q.b={t:0,u:q.u,v:q.v,y:P.y};SFX.wupp()}
/** Am Sand angekommen. Zählt die Welle */
function qsAngekommen(q){inc('drsurf');if(q.a===1)inc('drgrill');if(q.a===2)inc('drkurt');const n=round(q.p/10)*10;gain(18+min(60,n/15));SFX.up();confetti(P.x,P.y+1,P.z,26);puff(P.x,P.y+.3,P.z,30,5,4);
 toast(S.dk===6&&!drF()?'Bis zum Sand! '+drN()+' von 3 Wellen':n+' Punkte, '+(q.dr|0)+(q.dr===1?' Drehung':' Drehungen')+', '+QSNA[q.a],1);if(S.dk===6&&drF())setTimeout(()=>{SFX.fanfare();toast(drK().f,1)},1400);else if(q.a===2&&qsKu)setTimeout(()=>{if(qsKu)qSag(qsKu,pick(['Land! Ich rette mich!','Nochmals? Nein. Doch. Nein.','War das alles? Ich schreie noch.']))},900)}
QMODI[90]=dt=>{const q=P.qs;if(!q||q.a===undefined){P.mode=0;return}q.t+=dt;P.vx=P.vz=P.vy=0;P.pitch=0;
 if(q.b){const b=q.b,k=min(1,(b.t+=dt)/1.300);q.u=lerp(b.u,182.500,k);q.v=b.v;const[x,z]=qsXZ(q.u,q.v);P.x=QX+x;P.z=z;P.y=lerp(b.y,max(0,qsY(x,z)),k)+sin(k*PI)*5;P.roll+=k*TAU*2;P.yaw=QSW0+PI;P.sp=8;if(k>=1){P.mode=0;P.qs=null;P.roll=0;SFX.dumpf();puff(P.x,P.y,P.z,14,3,2);toast(pick(['Das Meer gibt dich zurück. Ungebraucht.','Zurück an Land. Kurt schreibt es sich gut.']))}return}
 // Springen: Drehungen
 const luft=q.h>0||q.vh>0;if(luft){q.vh-=15*dt;q.h+=q.vh*dt;q.dw+=(q.rd||1)*8.200*dt;if(q.h<=0){q.h=q.vh=0;const n=round(abs(q.dw)/TAU);q.dw=0;puff(P.x,P.y,P.z,16,3,3);SFX.splash();if(n&&(q.s||q.g)){q.dr+=n;q.p+=100*n*q.dr;if(q.dr>1)toast(q.dr+' Drehungen',1)}}}else q.dw=0;P.roll=q.dw;
 if(q.g){const w=qsGross();if(!w?.roll){P.qs=null;toAir(0);P.vx=QSGD[0]*4;P.vz=QSGD[1]*4;P.vy=7;P.qsNz=now+9;P.safe=now+3;inc('drwelle');gain(40);if(q.a<3)qsAngekommen(q);confetti(P.x,P.y+1,P.z,50);puff(P.x,P.y,P.z,40,6,5);SFX.splash();setTimeout(()=>toast(pick(['Endstation Dorf. Der Strand ist mitgekommen.','Der Dorfplatz hat jetzt Meeranschluss.','Direktverbindung Strand–Dorf. Ohne Billett.']),1),500);return}
  q.l??=qsAlong(P.x-QX,P.z)[1];q.l=clamp(q.l+I.x*7*dt,-19,19);const f=lerp(1,.16,sst(95,QSGL,w.s)),l=q.l*f;P.x=QX+w.x-QSGD[1]*l+QSGD[0]*.5;P.z=w.z+QSGD[0]*l+QSGD[1]*.5;q.y=lerp(q.y,w.y+w.h*.98,1-exp(-dt*6));P.y=q.y+q.h;P.yaw+=adiff(QSGW-I.x*.7,P.yaw)*min(1,dt*7);P.sp=9;q.p+=dt*14;if(I.jp&&!luft){q.vh=8;q.rd=I.x>.2?-1:1;SFX.jump()}if(Math.random()<.7)puff(P.x+rnd(-1,1),P.y,P.z+rnd(-1,1),2,3,2);return}
 const L=qsWellen();let hw=0;for(const w of L)hw=max(hw,w.h*exp(-(((q.u-w.u)/1.900)**2)));
 if(q.s){const w=L.find(w=>w.m===q.s);if(!w){q.s=0;return}
  q.v=clamp(q.v+I.x*5.400*dt,-15,39);q.u=lerp(q.u,w.u-.6,1-exp(-dt*5));const im=(q.v-w.f)*w.d<0;q.im=im&&!luft?(q.im||0)+dt:0;q.p+=dt*(abs(q.v-w.f)<5?34:16);P.sp=6;q.w+=adiff(QSW0+PI-I.x*.75,q.w)*min(1,dt*6);
  if(Math.random()<.6)puff(P.x,P.y,P.z,2,2.500,2);if(q.im>.75){q.s=0;q.im=0;q.wa=now+1.300;q.wn=w.m;q.dr=q.p=0;SFX.splash();SFX.spuel();setBebe(.25);toast(pick(['Vom Schaum gewaschen. Vorwäsche gratis.','Schaumbad. Die nächste Welle kommt gleich.']))}
  else if(w.u<QSAND+1.300){q.s=0;q.u=QSAND-.6;q.h=q.vh=0;qsAngekommen(q);q.dr=q.p=0;q.we=now+1.100;q.wn=w.m}
  else if(I.jp&&!luft){q.vh=6.300;q.rd=I.x>.2?-1:1;SFX.jump()}}
 else{const wa=q.wa>now;if(q.we>now-1){if(q.we<now)q.w+=adiff(QSW0,q.w)*min(1,dt*4)}else if(!wa)q.w-=I.x*2.100*dt;const v=wa||q.we>now?0:(I.y>0?4.800:I.y<0?2.200:0)*I.y;q.vv=lerp(q.vv||0,v,1-exp(-dt*3));P.sp=abs(q.vv);const[a,b]=qsUV(sin(q.w)*q.vv*dt,cos(q.w)*q.vv*dt);q.u=clamp(q.u+a,QSAND-2.200,212);q.v=clamp(q.v+b,-15,39);if(wa)P.roll=(q.wa-now)*16;
  if(q.vv>1&&Math.random()<.2)puff(P.x,.1,P.z,2,1.500,1.500);
  for(const w of L)if(w.m!==q.wn&&w.h>.8&&w.u>194&&abs(q.u-w.u)<1.500&&q.h<.8&&!wa){q.s=w.m;q.dr=0;q.p=0;q.im=0;SFX.drwelle();SFX.up();toast((S.s.drsurf|0)<3?'Drauf! Links und rechts weg vom Schaum, springen dreht':'Drauf!',1);break}
  if(I.jp&&!luft){if(q.u<QSAND+1.500){qsAb();return}q.vh=5.500;SFX.jump()}}
 const[x,z]=qsXZ(q.u,q.v),y=max(sin(now*1.600)*.05,qsY(x,z)+.06,hw*.92);q.y=lerp(q.y,y,1-exp(-dt*9));P.x=QX+x;P.z=z;P.y=q.y+q.h+[.1,.86,.42][q.a];P.yaw+=adiff(q.w,P.yaw)*min(1,dt*10)};
QKAM[90]=()=>P.qs?.g?13:9;QKLM[90]=()=>{const q=P.qs;if(!q)return;if(q.a===1){SFX.eat();S.en=min(magen(),S.en+6);puff(P.x,P.y+.4,P.z,8,2,3);inc('drgw');if(S.s.drgw%4===1)toast('Eine Wurst ab dem fahrenden Grill. Geht.')}else if(q.a===2&&qsKu){SFX.slap();SFX.squawk();qSag(qsKu,pick(QSKR));q.vv=(q.vv||0)+3}else{SFX.splash();puff(P.x+sin(P.yaw),P.y,P.z+cos(P.yaw),14,3,3);if(!q.s)q.vv=min(7,(q.vv||0)+2.500)}};
const qsN=QNETZ.push(()=>P.mode===90&&P.qs?P.qs.a+1:0)-1,qsN2=QNETZ.push(()=>[r2(QSD.w),QSD.s?1:0])-1;

// ───────── Kurt rettet ─────────
function qsRett(o){if(P.mode>1||now-o.fl<3.600)return;const w=QSW0+PI+rnd(-.9,.9);P.mode=91;P.qs={k:'r',t:0,o,w,x:o.x,z:o.z};o.qsR=1;SFX.pfiff();qSag(o,'Ich habe Sie! Nicht zappeln!')}
function qsRettEnd(){const q=P.qs,o=q.o;o.qsR=0;o.ox=q.x-QX-QSKH[0];o.oz=q.z-QSKH[1];qsHalt(o,null);P.qs=null;P.mode=0;P.y=gl(P.x,P.z,P.y);P.vx=P.vz=P.roll=P.pitch=0}

// ───────── Die Schraube ─────────
const QSD={w:0,v:0,f:-99,s:0,q:0};                                         // w Winkel, v Viertel, f Beginn des Kippens, s ich schiebe
const qsKipp=()=>now-QSD.f<6.200?now-QSD.f:-1;
/** So hoch hängt beim Kippen alles, was lose ist */
const qsHub=i=>{const t=qsKipp();return t<0?0:sst(0,2.300,t)*(1-sst(3.800,6,t))*(4.200+1.300*sin(i*2.700)+.25*sin(now*2+i))};
QEV.qsq=(by,my,n)=>{n=num(n,1,1e6)|0;if(now-QSD.f<8)return;QSD.v=n;QSD.w=n*PI/2;QSD.f=now;SFX.drschraub();setTimeout(()=>SFX.drkipp(),200);setBebe(.6);if(P.mode===91&&P.qs?.k==='s'){const vor=drF();inc('drdreh');gain(20);toast(S.dk===8&&!vor?'Viertel '+drN()+' von 4. Festhalten!':'Eine Vierteldrehung. Festhalten!',1);if(S.dk===8&&drF()&&!vor){setTimeout(()=>{SFX.fanfare();confetti(P.x,P.y+2,P.z,80);toast(drK().f,1)},6400)}}else toast('Jemand zieht die Insel nach! Festhalten!',1)};
const QSQU=['Rechts quietscht. Rechts ist falsch.','Es quietscht. Irgendwo weint ein Ingenieur.','Andere Richtung. Die Insel ist Linkshänderin.'],QSKL=['Klemmt. Seit immer, sagt das Schild.','Du ziehst. Die Insel zieht nicht mit.','Klemmt. Hier fehlt jemand, der sich auskennt. Jemand Kleines.','Nichts. Nur dein Rücken hat geknackt.'];
function qsStange(){if((S.dk|0)<8){SFX.quietsch();SFX.oerk();setBebe(.15);toast(pick(QSKL));inc('drklemm');return}const[x,z]=[P.x-QX-QSCH[0],P.z-QSCH[1]],a=atan2(x,z),e=abs(adiff(a,QSD.w))<PI/2?0:PI;let n=0;for(const r of remotes.values())if(!r.weg&&r.mode===91&&hypot(r.x-P.x,r.z-P.z)<3)n++;P.mode=91;P.qs={k:'s',e,r:10-.9*(n%3),t:0};SFX.klick();if((S.s.drdreh|0)<2)toast('Schieben: Stick nach vorn. Links herum.')}
function qsLos(){const q=P.qs;P.qs=null;P.mode=0;QSD.s=0;P.vx=P.vz=0;if(q?.k==='r'){P.qs=q;qsRettEnd()}else if(q?.k==='f'){toAir(0);P.vy=0;P.qsNf=QSD.f}else{P.y=gl(P.x,P.z,P.y);if(q?.k==='s'&&qsKipp()>=0){toAir(0);P.vy=2}}}
QMODI[91]=(dt,wx,wz,mv,wy)=>{const q=P.qs;if(!q||!q.k){P.mode=0;return}q.t+=dt;P.vx=P.vy=P.vz=0;P.pitch=P.roll=0;if(I.jp&&q.t>.2){qsLos();SFX.jump();return}
 if(q.k==='s'){const t=qsKipp(),a=QSD.w+q.e,tx=cos(a),tz=-sin(a),roh=mv*(wx*tx+wz*tz);QSD.s=0;P.sp=0;
  // Einmal angeschoben gilt die Richtung, bis der Stick losgelassen wird. Sonst müsste man im Kreis mitlenken
  if(mv<.2||q.ri&&I.x*q.ix+I.y*q.iy<0)q.ri=0;if(mv>=.2&&!q.ri){q.ri=abs(roh)>.25?sign(roh):I.y<0?-1:1;q.ix=I.x;q.iy=I.y}const d=(q.ri||0)*mv;
  if(t<0&&now-QSD.f>8.500&&d>.25){let n=1;for(const r of remotes.values())if(!r.weg&&r.mode===91&&qNetz(r,qsN2)?.[1])n++;QSD.s=1;QSD.w+=PI/16*(1+.6*(n-1))*dt;P.sp=2;if(Math.random()<.2)puff(P.x,P.y+.1,P.z,1,1,1);if(now>(q.kn||0)){q.kn=now+1.500;SFX.kante()}if(QSD.w>=(QSD.v+1)*PI/2){QSD.s=0;qAct('qsq',QSD.v+1)}}
  else if(d<-.3&&now>(q.qu||0)){q.qu=now+1.600;SFX.quietsch();setBebe(.1);toast(pick(QSQU))}
  const b=QSD.w+q.e-.075;P.x=QX+QSCH[0]+sin(b)*q.r;P.z=QSCH[1]+cos(b)*q.r;P.y=QSR+(t>=0?2.400*sst(0,.7,t)*(1-sst(5.300,6.100,t)):0);P.yaw+=adiff(atan2(tx,tz),P.yaw)*min(1,dt*8);return}
 if(q.k==='f'){const t=qsKipp();if(t<0){P.mode=0;P.qs=null;P.y=gl(P.x,P.z,P.y+.3);SFX.dumpf();puff(P.x,P.y,P.z,12,3,2);return}const s={x:P.x+wx*mv*2.400*dt,z:P.z+wz*mv*2.400*dt,y:P.y-1,vx:0,vy:0,vz:0};aCollide(s,.45);if(gl(s.x,s.z,P.y)>-.4&&!aIn(s.x,P.y,s.z,.3)){P.x=s.x;P.z=s.z}q.y=lerp(q.y,gl(P.x,P.z,q.y+.6),min(1,dt*5));const k=sst(0,.5,t)*(1-sst(5.300,6,t));let h=qsHub(0)+1.150*k;for(let i=0;i<5&&aIn(P.x,q.y+h+.2,P.z,0);i++)h*=.7;P.y=q.y+h;P.sp=1;if(mv)P.yaw+=adiff(wy,P.yaw)*min(1,dt*6);return}
 if(q.k==='r'){const o=q.o,v=4.600,x=q.x+sin(q.w)*v*dt,z=q.z+cos(q.w)*v*dt;if(q.t>.5){if(aIn(x,gl(x,z,P.y)+.8,z,.5)||gl(x,z,P.y)<.2)q.t=9;else{q.x=x;q.z=z}}P.x=q.x;P.z=q.z;P.y=gl(q.x,q.z,P.y-1)+2.050+abs(sin(now*9))*.12;P.yaw=q.w;P.sp=6;if(q.t>2.700){qsRettEnd();inc('drrett');gain(8);SFX.dumpf();toast(pick(['Gerettet. Du standest an Land.','Zehn Meter weiter ist es genau gleich. Aber gerettet.','Kurt notiert: Nummer 42.']),1)}return}
 if(q.k==='t'){const e=qEreig(4),o=e&&qsZug(e.t,1.550);if(!o||!I.act&&(q.lo=(q.lo||0)+dt)>.3){qsLos();return}if(I.act)q.lo=0;if(o.z_!==q.z_){q.z_=o.z_;wKam(o.yaw)}if(!o.da&&!q.tu){q.tu=1;SFX.wupp();fade(()=>{});toast('Du passt nicht durch die Türe. Du bist durch die Türe.',1)}
  P.x=QX+o.x;P.z=o.z;P.y=o.y;P.yaw+=adiff(o.yaw,P.yaw)*min(1,dt*8);P.sp=3;q.n=(q.n||0)+dt;if(q.n>5&&P.qsPa!==e.n){P.qsPa=e.n;inc('drpar');gain(30);SFX.up();toast(pick(['Einer der Kleinen nickt. Das ist viel.','Schwer, sagt der vorderste. Du bist gemeint.']),1)}}};
QKAM[91]=()=>P.qs?.k==='s'?11:8;QKLM[91]=()=>{if(P.qs?.k==='s')SFX.glocke();else if(P.qs?.k==='r'&&qsKu){SFX.slap();qSag(qsKu,'Zappeln gehört zum Ertrinken! Sehr gut!')}};
Object.assign(QCTX.immer??={},{90:1,91:1});
QCTX.unshift((x,z)=>P.mode<2&&S.dk===6&&!drF()&&hypot(QSRU[2].x-x,QSRU[2].z-z)<2.400?{l:'Auf Kurt steigen',k:'qr2',f:()=>qsAuf(2)}:P.mode===90?{l:'Absteigen',k:'qs',f:qsAb}:P.mode===91&&P.qs?P.qs.k==='t'?{l:'Tragen (halten)',k:'qst',f(){}}:{l:'Loslassen',k:'qs',f:qsLos}:null);

// ───────── Sechs Zwergpinguine ─────────
// Verstecke 1 bis 5: Fundbeutel am Bahnhof (QVBEU in e_tiere.js, Öffnung bei y 7.05), Pub an der Decke, Kugelgrill, unter dem Schaf, Wolke
const QSZV=[[-123,123.800,-.3],[45.500,52.600,0],[-51,-48.600,.4],[QSKG[0],QSKG[1]+.15,0],[-138,58,.6],[-65,-60,1]],QSZ=QSZV.map(([x,z,yaw],i)=>({i,x,z,yaw,y:0,sp:0,fl:-99,j:0})),QSSP=[];
const qsAlle=()=>(S.dk|0)>7||S.dk===7&&drF(),qsHat=i=>!!S.s['drzw'+i],qsZs=o=>({get x(){return QX+o.x},get y(){return o.kopf?o.y-3.200:o.y-1.500},get z(){return o.z}});let qsWegT=-99;
const QSZW=[['Sechs.','Später.','Wir messen noch.','Der Schlüssel bleibt hier.','Kurt? Laut.'],['Einer fehlt nicht. Fünf fehlen.','Bahnhof. Pub. Grill. Schaf. Wolke.','Suchen.'],['Schraube.','Hügel. Oben.'],['Links.','Noch eine Viertel.','Festhalten.'],['Richtig herum.','Hält.','Fertig. Fast.','Unterlagscheibe. Gold. Dubai.']];
const QSZF=['','«Falsches Känguru.»','«Oben war unten.»','«Warm hier.»','«Das Schaf weiss nichts.»','«Weich.»'],QSZA=['Im Fundbeutel blinzelt etwas. Niemand hat es vermisst.','Das Loch in der Decke hat Augen.','Der Kugelgrill sagt: «Besetzt.»','Dieses Schaf hat sechs Beine. Zwei davon sind rosa.','Die Wolke schaut zurück.'];
function qsZwRede(o){const n=S.dk|0,k=qsAlle();if(k&&n===7&&drRede(8))return;if(n===6&&o.i===0&&drRede(7))return;sag_(qsZs(o),pick(QSZW[n>8||n===8&&drF()?4:n===8?3:k?2:n===7?1:0]),2);SFX.piep()}
function qsFund(o){if(S.dk!==7){sag_(qsZs(o),pick(['…','Nein.','Niemand da.']),2);toast(QSZA[o.i-1]);return}if(qsHat(o.i))return;inc('drzw'+o.i);inc('drzwerg');gain(25);SFX.plopp();confetti(QX+o.x,o.y+.6,o.z,20);o.fu=now;toast(QSZF[o.i]+' '+drN()+' von 5',1);if(drF()){qsWegT=now+5;setTimeout(()=>{SFX.fanfare();toast(drK().f,1)},2200)}}
const qsMit=o=>o.i>0&&!qsAlle()&&qsHat(o.i);                                // läuft dem Spieler nach
/** Nächster Zwerg. mit: nur Mitläufer, sonst nur die andern, damit der Gänsemarsch keine Aktion verdeckt */
const qsZwNah=(R,mit=false)=>{let b=null,m=R;for(const o of QSZ){if(!o.da||qsMit(o)!==mit)continue;const d=hypot(QX+o.x-P.x,o.z-P.z)+max(0,abs(P.y-o.y)-1.800)*3;if(d<m){m=d;b=o}}return b};
const qsVers=o=>o.i>0&&!qsAlle()&&!qsHat(o.i);                              // noch versteckt
function qsZwKl(o){if(qsVers(o)){qsFund(o);return}o.fl=now;SFX.slap();SFX.piep();puff(QX+o.x,o.y+.4,o.z,10,3,3);inc('drzkl');setTimeout(()=>sag_(qsZs(o),pick(['Klein. Nicht taub.','Unnötig.','Au.','Gezählt.','Nochmals. Nein.']),2),1300)}
// Gänsemarsch hinter dem Spieler her
function qsSpur(){const l=QSSP.at(-1),x=P.x-QX,k=P.kz>now&&P.mode===86;if(!l||hypot(x-l[0],P.y-l[1],P.z-l[2])>9)QSSP.length=0;if(!QSSP.length)for(let i=0;i<26;i++)QSSP.push([x-sin(P.yaw)*.28*(26-i),P.y,P.z-cos(P.yaw)*.28*(26-i),k]);else if(hypot(x-l[0],P.y-l[1],P.z-l[2])>.28){QSSP.push([x,P.mode===90||P.mode===3?max(0,P.y-.4):P.y,P.z,k]);if(QSSP.length>30)QSSP.shift()}}
/** Parade (Ereignis 4): Ort des Zugs nach t Sekunden, d Meter hinter der Spitze. da: 0 im Dienstweg */
const QSPA=[[-152,141],[-138,133],[-124,126.500],[-112,120],[-66,113],[-32,112.500],[-25,108]],QSPB=[[80.500,-78.500],[92,-92],[101,-104.500]],qsPf=L=>{const s=[0];for(let i=1;i<L.length;i++)s.push(s[i-1]+hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));return s},QSPS=[qsPf(QSPA),qsPf(QSPB)];
const qsZug=(t,d)=>{const b=t>40.500,L=b?QSPB:QSPA,s=QSPS[b?1:0],q=(b?(t-41)*2.100:(t-1)*3.550)-d+(b?0:3),ende=s[s.length-1],da=q>0&&q<ende||b&&q>=ende,u=clamp(q,0,ende);let i=0;while(i<L.length-2&&s[i+1]<=u)i++;const f=(u-s[i])/(s[i+1]-s[i]),x=lerp(L[i][0],L[i+1][0],f),z=lerp(L[i][1],L[i+1][1],f);return{x,z,y:max(-.25,qsY(x,z)),yaw:atan2(L[i+1][0]-L[i][0],L[i+1][1]-L[i][1]),da:da?1:0,z_:b?1:0,st:b&&q>=ende}};
const QSZG=.46;                                                          // so klein sind sie
function qsZwBild(o,h=0){const q=now-o.fl,k=min(1,o.sp/1.500),s=sin(now*(9+o.sp*3)+o.i*1.900);let y=o.y+abs(s)*.06*k+h,m=M4(0,0,0,.1*k,0,s*.2*k+(k<.1?.04*sin(now*1.700+o.i):0));if(q<1.300){const f=q/1.300;y+=sin(f*PI)*2.400;m=M4(0,.6,0,f*TAU*2,f*9).multiply(M4(0,-.6,0))}if(h>.05)m=M4(0,.6,0,PI*sst(0,1,h),0,0).multiply(M4(0,-.6,0));qsPut('zw',M4(QX+o.x,y,o.z,0,o.yaw,o.kopf?PI:0,QSZG).multiply(m))}
function qsZwerge(dt){const alle=qsAlle(),par=qEreig(4),geht=now<qsWegT;let n=0;const folg=S.dk===7&&(!alle||geht);if(folg)qsSpur();
 for(const o of QSZ){const v=QSZV[o.i],alt=[o.x,o.z];o.kopf=false;o.da=1;let vers=false;
  if(alle&&!geht){const a=-.57+(o.i-2.500)*.085,x=QSCH[0]+sin(a)*12.200,z=QSCH[1]+cos(a)*12.200;o.x=x;o.z=z;o.y=QSR;o.sp=0;o.yaw=hypot(P.x-QX-x,P.z-z)<9?atan2(P.x-QX-x,P.z-z):a}
  else if(o.i&&qsHat(o.i)&&folg){if(geht&&qsWegT-now<3){const a=atan2(QSCH[0]-o.x,QSCH[1]-o.z);o.x+=sin(a)*6*dt;o.z+=cos(a)*6*dt;if(o.y<QWO.y-2)o.y=gl(QX+o.x,o.z,o.y+.6);o.yaw=a;o.sp=6}else{const q=QSSP[max(0,QSSP.length-3-3*++n)];if(!q)continue;const f=now-(o.fu||-9)<.8?.12:1-exp(-dt*9);o.x=lerp(o.x,q[0],f);o.y=lerp(o.y,q[1],f);o.z=lerp(o.z,q[2],f);o.kopf=q[3];const d=hypot(o.x-alt[0],o.z-alt[1]);o.sp=lerp(o.sp,min(6,d/max(dt,.001)),.2);if(d>.004)o.yaw+=adiff(atan2(o.x-alt[0],o.z-alt[1]),o.yaw)*min(1,dt*9);if(o.sp<.4)o.yaw+=adiff(atan2(P.x-QX-o.x,P.z-o.z),o.yaw)*min(1,dt*3)}}
  else{[o.x,o.z]=v;o.sp=0;vers=o.i>0;o.kopf=o.i===2;o.y=o.i===2?QDE.y0:o.i===5?QWO.y:qsY(v[0],v[1])+(o.i===3?.72:o.i===1?1.950:0);o.yaw=v[2];if(o.i===0){o.da=par&&!alle?0:1;if(hypot(P.x-QX-o.x,P.z-o.z)<9)o.yaw=atan2(P.x-QX-o.x,P.z-o.z)}}
  if(!o.da||!qDa(o.x,o.z,95))continue;
  if(vers){const u=(now*.23+o.i*.37)%1,auf=u<.8,d=[0,.05,-.42,.12,-.44,-.56][o.i];if(o.i===1&&S.dk===7)qsZwBild(o,qsHub(21));else if(auf)qsPut('pe',M4(QX+o.x,o.y+(o.kopf?-d:d)+.05*sin(now*2+o.i),o.z,0,o.yaw+.5*sin(now*.8+o.i),o.kopf?PI:0,QSZG*1.250))}else qsZwBild(o,qsHub(o.i+20))}
 // Parade und Schlüssel
 const K=QSM.key;K.visible=true;
 if(par){for(let i=0;i<6;i++){const p=qsZug(par.t,i*.62);if(p.da&&qDa(p.x,p.z,120))qsZwBild({...p,i,fl:-99,sp:p.st?0:3.500})}const p=qsZug(par.t,1.550);K.visible=!!p.da;K.position.set(QX+p.x,p.y+.72+abs(sin(now*17))*.03,p.z);K.rotation.set(0,p.yaw-PI/2,.03*sin(now*9),'YXZ')}
 else if(alle){K.position.set(QX+QSCH[0]-10.500,QSR+.95,QSCH[1]+2.500);K.rotation.set(0,.9,.52,'YXZ')}else{K.position.set(QX-121.500,5.450+(P.qsK>now?abs(sin((P.qsK-now)*9))*.5:0),124.600);K.rotation.set(0,-.35,.2,'YXZ')}}
const qsKeyO=()=>qEreig(4)?null:qsAlle()?[QSCH[0]-10.500,QSCH[1]+2.500]:[-121.500,124.600];
const QSTA=['«Nein.»','«Zu gross.»','«Wir kaufen nichts. Auch nichts Kleines.»','«Sechs Uhr sechs. Dann wieder.»'];
// Dienstweg: Klaps auf eine kleine Türe quetscht einen zur nächsten, sobald die Sechs beisammen sind
function qsTuer(i){SFX.klopf();if(!qsAlle()){toast(pick(QSTA));return}const[x,z,w]=QSTO[(i+1)%3];SFX.wupp();inc('drdienst');fade(()=>{P.x=QX+x+sin(w)*1.600;P.z=z+cos(w)*1.600;P.y=gl(P.x,P.z,qsY(x,z)+1);P.vx=sin(w)*5;P.vz=cos(w)*5;P.vy=3;toAir(0);P.vy=3;P.yaw=w;wKam(w);SFX.plopp();toast(pick(['Dienstweg. Du bist jetzt etwas schmaler.','Es ging. Bitte nicht nachmessen.']))})}

// ───────── Grill und Würste ─────────
const qsEss=(e,t)=>{S.en=min(magen(),S.en+e);SFX.eat();puff(P.x,P.y+1,P.z,6,1.500,2);gain(2);if(t)toast(t)};
/** Fliegende Wurst i bei Grillinspektion: Ort, oder null */
const qsWurst=(i,t)=>{const a=t-11.500-i*.62;if(a<0||t>43)return null;const c=floor(a/9.900),b=a%9.900,n=i+c*16;return{n,x:QSGP[0]+cos(i*2.400+b*.35)*(1.500+b*.75),z:QSGP[1]+1+sin(i*2.400+b*.35)*(1.200+b*.65),y:qsY(...QSGP)+1.100+b*.2+(b/9.900)**3*6+.25*sin(b*3+i),b}};
QEV.qsw=(by,my,n)=>{QSWE.set(num(n,0,999)|0,now);if(QSWE.size>80)QSWE.clear();if(my){inc('drwurst');qsEss(14);gain(6);kette('Wurst');if(S.s.drwurst%5===1)toast(pick(['Gefangen und gegessen. Das Amt schaut weg.','Beweismittel vernichtet.','Knackig. Mit etwas Höhenluft.']))}};
const qsWNah=R=>{const e=qEreig(5);if(!e)return null;let b=null,m=R;for(let i=0;i<16;i++){const w=qsWurst(i,e.t);if(!w||now-(QSWE.get(w.n)??-99)<60)continue;const d=hypot(QX+w.x-P.x,w.y-P.y-.8,w.z-P.z);if(d<m){m=d;b=w}}return b},qsFang=w=>{if(now-(QSWE.get(w.n)??-99)>60)qAct('qsw',w.n)};

// ───────── Aktionen ─────────
QCTX.push((x,z)=>{if(P.mode>1&&P.mode!==86)return null;const z_=qsZwNah(2.700);if(z_)return qsVers(z_)?{l:S.dk===7?'Anstupsen':'Hineinschauen',k:'qz'+z_.i,f:()=>qsFund(z_)}:{l:'Nicken',k:'qz'+z_.i,f:()=>qsZwRede(z_)};if(P.mode>1)return null;
 {const e=qEreig(4);if(e){const p=qsZug(e.t,1.550);if(p.da&&!p.st&&hypot(p.x-x,p.z-z)<3)return{l:'Tragen helfen',k:'qpt',h:.25,f:()=>{P.mode=91;P.qs={k:'t',t:0,z_:p.z_};SFX.oerk()}}}}
 {const w=qsWNah(2.800);if(w)return{l:'Wurst fangen',k:'qsw',f:()=>qsFang(w)}}
 for(const[i,r]of QSRU.entries())if(hypot(r.x-x,r.z-z)<2.400)return{l:['Aufs Brett','Auf den Grill','Auf Kurt steigen'][i],k:'qr'+i,f:()=>qsAuf(i)};
 {const r=hypot(x-QSCH[0],z-QSCH[1]);if(r<11.800&&P.y>QSR-1.500){const a=atan2(x-QSCH[0],z-QSCH[1]),d=min(abs(adiff(a,QSD.w)),abs(adiff(a,QSD.w+PI)))*r;if(d<2.600)return{l:'Stange packen',k:'qss',f:qsStange}}}
 for(const[i,[a,b,w]]of QSTO.entries())if(hypot(a+sin(w)*.9-x,b+cos(w)*.9-z)<1.600)return{l:qsAlle()?'Hineinkriechen':'Anklopfen',k:'qt'+i,f:()=>qsTuer(i)};
 {const k=qsKeyO();if(k&&hypot(k[0]-x,k[1]-z)<2)return{l:'Schlüssel anheben',k:'qkey',f:()=>{P.qsK=now+.7;SFX.oerk();SFX.glocke();toast(pick(['Er hebt sich. Um einen Finger.','Sechs Kleine schaffen das. Du bist nur einer.','Der Schlüssel hebt dich an.']))}}}
 if(hypot(x-QSGP[0],z-QSGP[1])<2.900)return x<QSGP[0]-1.500?{l:'Senf und Ketchup',k:'qg1',f:qsSenf}:now>(P.qsGr||0)?{l:'Wurst nehmen',k:'qg0',f:()=>{P.qsGr=now+6;inc('drgrwu');qsEss(38,pick(['Eine Bratwurst. Sie wollte gerade gehen.','Aussen dunkel, innen Drunten.','Heiss! Gut! Heiss!']))}}:{l:'Auf den Rost liegen',k:'qg2',f:qsRost};
 {const[a,b]=qsTu(0,.6);if(hypot(a-x,b-z)<1.700&&P.y>qsY(...QSTU)+2.500)return{l:'Durchsage machen',k:'qdu',f:()=>qAct('qsdu',floor(Math.random()*5))}}
 if(hypot(x-QSBU[0],z-QSBU[1])<2.200)return{l:'Turm dazubauen',k:'qbu',f:()=>{QSBG.h=min(2.200,max(.4,QSBG.h)+.3);SFX.schnee();puff(P.x,P.y+.4,P.z,6,1,1);inc('drburg');toast(QSBG.h>=2.100?'Höher als erlaubt. Das Amt wird es merken.':pick(['Ein Turm mehr.','Mit Balkon. Meersicht.','Der Sand war vorher schon müde.']))}};
 for(const o of QSDI)if(o.k==='si'&&now-o.fl>3&&hypot(o.x-x,o.z-z)<1.300)return{l:'Am Schirm festhalten',k:'qsi'+o.i,f:()=>{toAir(0);P.vy=13;P.y+=.1;P.qsT=now+9;P.qsTi=o.i;SFX.whoosh();inc('drschirm');toast('Auf und davon. Der Schirm weiss, wohin.')}};
 for(const[a,b,i]of QSTL)if(hypot(a-x,b-z)<1)return{l:'Tuch besetzen',k:'qtu',f:()=>{qsBauch();inc('drtuch');toast(pick(['Besetzt. Seit jetzt.','Das Tuch gehört Kurt. Er rettet es täglich.','Du liegst. Kurt schaut schon.']))}};
 {const a=QSCH[0]-3,b=QSCH[1]-15;if(hypot(a-x,b-z)<1.800)return{l:'Durchs Fernrohr schauen',k:'qfe',f:()=>{SFX.klick();inc('drfern');toast(pick(['Man sieht Dubai. Etwas Rundes glänzt dort.','Man sieht den Strand. Kurt winkt. Er rettet dich vor.','Man sieht die eigene Hinterseite. Die Welt ist rund.']))}}}
 {const m=qsZwNah(1.500,true);if(m)return{l:'Nicken',k:'qz'+m.i,f:()=>qsZwRede(m)}}
 return null});
const qsBauch=()=>{P.mode=1;P.vx=P.vz=0;SFX.dumpf()};
function qsSenf(){SFX.pfrt();puff(P.x+sin(P.yaw)*1.500,P.y+1,P.z+cos(P.yaw)*1.500,16,3,3);const o=qlNah(5,o=>qlFrei(o)&&o.k!=='kind');if(o){qSag(o,pick(['Das war Senf. Auf dem Hemd.','Ketchup steht mir!','Ich wollte ohne!']));gain(3)}toast(pick(['Der Senf fliegt nach oben. Er kommt wieder.','Die Tube niest.','Halb Wurst, halb Meister getroffen.']));inc('drsenf')}
function qsRost(){SFX.frit();SFX.squawk();P.y+=.3;toAir(0);P.vy=13;P.launch=true;P.vz=4;puff(P.x,P.y,P.z,30,4,5);inc('drrost');toast(pick(['Auf den Rost gelegt. Du bist jetzt gestreift.','Medium. Kurz.','Schilder lesen. Dort stand: heiss.']))}
const QSDU=['Achtung, Achtung. Hier spricht der Strand.','Der kleine Kevin sucht seine Füsse. Sie sind unten.','Alle Personen an Land: Bitte an Land bleiben. Danke.','Es wurde ein Toaster gefunden. Er ist noch warm.','Kurt bitte nicht ins Wasser. Kurt weiss, warum.'];
QEV.qsdu=(by,my,i)=>{const t=QSDU[num(i,0,4)|0];if(!qDa(...QSTU,90))return;SFX.ansage();toast('«'+t+'»',1);if(my)inc('drdurch');QLEUT.forEach((o,j)=>{if(j%2&&hypot(o.x-QX-QSTU[0],o.z-QSTU[1])<45&&o.k!=='kind')o.red=now+4});if(qsKu)qSag(qsKu,'Das war MEIN Megafon.')};
QKLAPS.push((x,z)=>{const zw=qsZwNah(2.700)||qsZwNah(1.300,true);if(zw&&(!qsMit(zw)||qBlick(zw.x,zw.z))){qsZwKl(zw);return true}const wu=qsWNah(3);if(wu){qsFang(wu);return true}if(P.y>20.500&&P.y<25)return false;
 for(const[i,[a,b,w]]of QSTO.entries())if(hypot(a+sin(w)*.7-x,b+cos(w)*.7-z)<1.700&&qBlick(a,b)){qsTuer(i);return true}
 {const k=qsKeyO();if(k&&hypot(k[0]-x,k[1]-z)<2.300&&qBlick(...k)){P.qsK=now+.9;SFX.glocke();setBebe(.2);puff(QX+k[0],P.y+.6,k[1],10,2,2);toast('Kling. Der Schlüssel klapst zurück.');hitMe(-sin(P.yaw),-cos(P.yaw),6,'Der Schraubenschlüssel');return true}}
 for(const o of QSDI)if(hypot(o.x-x,o.z-z)<1.900&&now-o.fl>3&&qBlick(o.x,o.z)){o.fl=now;o.dx=sin(P.yaw);o.dz=cos(P.yaw);SFX.slap();SFX[o.k==='ba'?'boing':o.k==='si'?'whoosh':'klopf']();gain(3);inc('drding2');if(o.k==='br')for(const p of QSDI)if(p!==o&&p.k==='br'&&hypot(p.x-o.x,p.z-o.z)<4)setTimeout(()=>{p.fl=now;p.dx=o.dx;p.dz=o.dz;SFX.klopf()},220*hypot(p.x-o.x,p.z-o.z));return true}
 if(hypot(QSBU[0]-x,QSBU[1]-z)<2.300&&qBlick(...QSBU)){QSBG.h=.15;SFX.schnee();puff(QX+QSBU[0],P.y+.5,QSBU[1],40,4,4);inc('drburgk');toast('Baugesuch abgelehnt.');return true}
 if(hypot(QSKG[0]-x,QSKG[1]-z)<1.900&&qBlick(...QSKG)&&!qsVers(QSZ[3])){SFX.gong();QSM.dekT=now;toast('Der Deckel klappt. Leer. Es war gemütlich.');return true}
 if(hypot(x-QSGP[0],z-QSGP[1])<2.300&&z>QSGP[1]&&qBlick(...QSGP)){QSM.wuT=now;SFX.zisch();puff(QX+QSGP[0],P.y+1.200,QSGP[1],24,2,5);if(now>(P.qsGk||0)){P.qsGk=now+3;setTimeout(()=>qsEss(12,'Wurst hoch, Schnabel auf. Gelernt ist gelernt.'),900)}return true}
 {const r=hypot(x-QSCH[0],z-QSCH[1]);if(r<9.200&&P.y>QSR-1&&P.y<QSR+1.200&&qBlick(...QSCH)){SFX.gong();setBebe(.35);inc('drgong');for(const o of QLEUT)if(hypot(o.x-P.x,o.z-P.z)<30)o.hf=now;puff(P.x+sin(P.yaw),P.y+.8,P.z+cos(P.yaw),14,3,3);toast(pick(['Die ganze Insel klingt. In C.','Gong. Im Dorf fallen drei Tassen um. Nach oben.']));return true}}
 return false});
// Wer in Kapitel 7 noch gesucht wird, geht vor: Beutel, Pub und Schaf haben selber Aktionen
const qsSuch=()=>{if(S.dk!==7||P.mode>1&&P.mode!==86)return null;const o=qsZwNah(2.700);return o&&qsVers(o)?o:null};
QCTX.unshift(()=>{const o=qsSuch();return o?{l:'Anstupsen',k:'qz'+o.i,f:()=>qsFund(o)}:null});QKLAPS.unshift(()=>{const o=qsSuch();if(!o)return false;qsZwKl(o);return true});
QTREF.push(n=>{for(const o of QSZ)if(o.da&&!qsVers(o)&&now-o.fl>1.300)n({x:QX+o.x,y:o.y,z:o.z,i:'zw'+o.i},()=>qsZwKl(o))});
QZIEL.push(dot=>{const k=S.dk|0,f=drF(),r=6+sin(now*5);if(k===5&&f&&qsKu)dot(qsKu.x,qsKu.z,'#ffc22e',r,'#fff');else if(k===6&&!f)for(const q of QSRU)dot(QX+q.x,q.z,'#ffc22e',5,'#fff');else if(k===6)dot(QX+QSZV[0][0],QSZV[0][1],'#ffc22e',r,'#fff');else if(k===7&&!f){for(const o of QSZ)if(o.i&&!qsHat(o.i))dot(QX+o.x,o.z,'#ffc22e',5,'#fff')}else if(k===7||k===8&&!f)dot(QX+QSCH[0],QSCH[1],'#ffc22e',r,'#fff')});

// ───────── Takt ─────────
let qsNr=0,qsSir=0,qsWn=0;
QTAKT.push(dt=>{if(!QSM.zw)return;for(const k in QSM)if(QSM[k].max_)QSM[k].n_=0;qsKu??=QLEUT.find(o=>o.k==='Kurt')||null;
 const W=qsGross(),strand=qDa(112,150,130),t=qsKipp();
 // Kurt: am Turm, am Wasser, als Gefährt oder mit jemandem im Arm
 if(qsKu){const o=qsKu,q=P.qs,fr=qsFremd(2);let w=null,x=0,z=0,y;if(P.mode===90&&q?.a===2){w=P.yaw;x=P.x-QX;z=P.z;y=P.y-.42;if(now>(q.kr||0)){q.kr=now+2.600;qSag(o,pick(QSKR));SFX.squawk()}}else if(fr){w=fr.yaw;x=fr.x-QX;z=fr.z;y=fr.y-.42}
  if(w!==null){o.sx=x-sin(w)*.95;o.sz=z-cos(w)*.95;o.sw=w+PI;o.yaw=w+PI;o.sy=y;o.fl=-99;o.ox=o.oz=0;o.sitzt=1;o.ss=0;qsHalt(o,{lie:1,panik:1});o.qsG=1}
  else if(o.qsR&&P.mode===91&&q?.k==='r'){o.sx=q.x-QX;o.sz=q.z;o.sw=o.yaw=q.w;o.ss=q.t>.5?4.600:0;o.sy=undefined;o.ox=o.oz=0;qsHalt(o,{up:1})}
  else{if(o.qsG){o.qsG=0;o.y=0;puff(o.x,o.y+.5,o.z,16,3,3)}o.qsR=0;o.sy=undefined;o.ss=0;const l=S.dk===6&&!drF()&&!W?.roll;if(l){o.sx=QSRU[2].x-QSNX*.9;o.sz=QSRU[2].z-QSNZ*.9;o.sw=QSW0;o.sitzt=1;qsHalt(o,{lie:1})}else{[o.sx,o.sz]=QSKH;o.sw=QSW0+PI;o.sitzt=0;if(o.haltung?.lie||o.haltung?.up)qsHalt(o,null)}}}
 // Ereignisse mit Leuten: Beamte am Grill, Spalier
 {const e=qEreig(5);for(const o of qsLeut('insp')){if(!e){o.weg=1e12;continue}o.weg=0;const k=sst(0,6,e.t)*(1-sst(41,45,e.t)),i=o.nr,ax=[-1.500,.3,1.900][i],z0=QSGP[1]+1.900+(i===1?.3:0);o.sx=lerp(58-i*1.200,QSGP[0]+ax,k);o.sz=lerp(143+i,z0,k);const g=k>.01&&k<.98;o.ss=g?2.600:0;o.sw=g?(e.t<20?PI/2:-PI/2):PI;const fl=e.t>12&&e.t<41;if(now-o.fl>3)qsHalt(o,g?null:fl?i===1?{buch:1}:{up:1}:i===0?{zeig:1}:i===1?{buch:1}:{hark:1});if(fl&&now>(o.sp_||0)){o.sp_=now+5+i*2;qSag(o,pick(QSA.insp[0]))}}}
 {const e=qEreig(4);for(const o of qsLeut('spal')){o.weg=e?0:1e12;if(e&&now-o.fl>3)qsHalt(o,o.nr%2?{wink:1}:{up:1})}if(e){const p=qsZug(e.t,0);if(now>qsNr&&qDa(p.x,p.z,50)){qsNr=now+2.500;sfxAt('piep',QX+p.x,p.z,40);sag_({x:QX+p.x,y:p.y-1.400,z:p.z},pick(['Links.','Links.','Schwer.','Platz.','Sechs.','Weiter.']),2)}}}
 // Riesenwelle trägt Leute und Spieler ins Dorf
 if(W){if(W.t<10&&now>qsSir&&qDa(90,130,150)){qsSir=now+3.600;sfxAt('gsirene',QX+QSTU[0],QSTU[1],170);if(qsKu&&W.t<5)qSag(qsKu,'Alle an Land! Sie SIND an Land! Noch weiter an Land!')}
  if(W.roll){if(now>qsWn){qsWn=now+1.500;sfxAt('drwelle',QX+W.x,W.z,140,1.500)}const[a,l]=qsAlong(P.x-QX,P.z);if((P.mode<5||P.mode===90&&!P.qs?.g&&!P.qs?.b||P.mode===91&&P.qs?.k==='r')&&now>(P.qsNz||0)&&a>W.s-3&&a<W.s+2.500&&abs(l)<W.b-1&&P.y<W.y+W.h+1&&P.y>W.y-4){const g=P.mode===90?P.qs.a:3;if(P.mode===91)qsRettEnd();P.kd=0;P.launch=false;qsAuf(g,W);SFX.splash();toast('Die Riesenwelle nimmt dich mit! Springen dreht',1)}
   const[ba]=qsAlong(...QSBU);if(abs(ba-W.s)<3)QSBG.h=.1}}
 for(const o of QLEUT){if(o.kopf||o.weg>now||now-o.fl<3)continue;let an=false;
  if(W?.roll&&!(o===qsKu&&o.qsG)){const[a,l]=qsAlong(o.sx,o.sz),wt=26+o.i*37%64;if(abs(l)<W.b-2&&a>-14&&W.s>a&&W.s<a+wt){an=true;const d=min(W.s,QSGL-3)-a,f=lerp(1,.35,sst(100,QSGL,W.s))-1;o.ox=QSGD[0]*d-QSGD[1]*l*f;o.oz=QSGD[1]*d+QSGD[0]*l*f;const hh=W.h*(.75+.1*sin(now*3+o.i));qsHalt(o,{panik:1,lie:0,sit:0,m:M4(0,hh,0,0,0,0).multiply(o.i%3?M4(0,.9,0,now*3+o.i,0,sin(now*2+o.i)).multiply(M4(0,-.9,0)):M4(0,0,0,.2*sin(now*5)))});o.qsW=1}else if(o.qsW){o.qsW=0;qsHalt(o,null);puff(o.x,o.y+1,o.z,20,4,3);sfxAt('splash',o.x,o.z,50);if(o.i%3===0)qSag(o,pick(['Nochmals!','Bin ich im Dorf? Ich wollte ans Meer.','Der Strand war schneller.','Mein Tuch! Es war besetzt!']))}}
  else if(o.qsW&&!W?.roll){o.qsW=0;qsHalt(o,null)}
  if(!an){if(t>=0&&!(o===qsKu&&o.qsG)){const h=qsHub(o.i);o.qsF=1;qsHalt(o,{...o.w,sit:h>.2?0:o.w.sit,lie:h>.2?0:o.w.lie,panik:h>.2,m:M4(0,h,0).multiply(M4(0,.9,0,PI*sst(.1,2,h),now*.7+o.i,0)).multiply(M4(0,-.9,0))})}else if(o.qsF){o.qsF=0;qsHalt(o,null);if(o.i%4===0&&qDa(o.x-QX,o.z,60))qSag(o,pick(['War das vorgesehen?','Mein Helm hat sich gelohnt!','Oben war es schön.','Schon wieder Dienstag?']))}}}
 // Kippen: Bild steht kopf, wer frei steht, schwebt hinauf
 if(t>=0&&play){if(t<5.900&&P.mode!==86&&P.mode!==87&&P.mode!==92)P.kz=now+.1;if(t<4&&P.qsNf!==QSD.f&&(P.mode<3||P.mode===4)&&gl(P.x,P.z,P.y)>-.3){P.launch=false;P.mode=91;P.qs={k:'f',t:0,y:gl(P.x,P.z,P.y)}}for(const r of remotes.values())if(r.o&&!r.weg&&t<5.900)r.o.rotation.z=PI}
 // Winkel der Schraube mit den andern abgleichen: wer schiebt, gibt ihn vor. Wer dazukommt, übernimmt den höchsten
 if(t<0)for(const r of remotes.values()){if(r.weg)continue;const a=qNetz(r,qsN2);if(!Array.isArray(a))continue;const w=num(a[0],0,1e6),v=floor(w/(PI/2)+.02);if(w>QSD.w+.01){QSD.w=w;QSD.v=max(QSD.v,v)}}
 QSM.schr.rotation.y=QSD.w+(QSD.s?.008*sin(now*30):0);
 // Schirmflug
 if(P.qsT>now){if(P.mode!==4){P.qsT=0;if(P.qsTi!==undefined)QSDI[P.qsTi].fl=now-2.500}else{P.seg=now;P.launch=false;if(P.vy<-1.500)P.vy=-1.500;P.vx=lerp(P.vx,(sin(camYaw)*I.y-cos(camYaw)*I.x)*6,dt*2);P.vz=lerp(P.vz,(cos(camYaw)*I.y+sin(camYaw)*I.x)*6,dt*2)}}
 qsZwerge(dt);
 // Dinge zeichnen
 if(strand){if(QSBG.o){QSBG.h=lerp(QSBG.h,max(1,QSBG.h>1?QSBG.h:0),dt*.07);QSBG.o.scale.set(1+.1*(1-min(1,QSBG.h)),QSBG.h,1+.1*(1-min(1,QSBG.h)))}
  for(const o of QSDI){const q=now-o.fl,y0=qsY(o.x,o.z),f=P.qsT>now&&P.qsTi===o.i;let h=qsHub(o.i+40);if(W?.roll){const[a,l]=qsAlong(o.x,o.z);if(abs(l)<W.b)h+=W.h*exp(-(((a-W.s)/6)**2))}
   if(f){qsPut('si',M4(P.x,P.y-.4,P.z,0,now*2,.1*sin(now*3)));continue}
   if(o.k==='si'){const k=min(1,q/3);qsPut('si',M4(QX+o.x,y0-.1+h+sin(k*PI)*7,o.z,.12+.05*sin(now+o.i)+k%1*TAU,o.w+k*20,.1+h*.3))}
   else if(o.k==='br'){const k=q<2.600?sst(0,.5,q)*(1-sst(1.900,2.600,q)):0,ax=o.dz,az=-o.dx;qsPut('br',M4(QX+o.x,y0+h,o.z).multiply(new T.Matrix4().makeRotationAxis(new V3(ax,0,az),1.350*k+.04*sin(now*1.300+o.i)+h*.4)).multiply(M4(0,.95,0,-PI/2+.12,0,0)).multiply(M4(0,0,0,0,0,o.w)))}
   else{const k=min(1,q/2.800),d=sin(k*PI)*9;qsPut('ba',M4(QX+o.x+o.dx*d,y0+h+abs(sin(k*PI*3))*(1-k)*4,o.z+o.dz*d,d,0,d*.6))}}
  for(let i=0;i<2;i++){const r=QSRU[i];if(P.mode===90&&P.qs?.a===i)continue;qsPut(i?'gr':'br',M4(QX+r.x,qsY(r.x,r.z)+(i?.34:.12)+qsHub(i+60)+.03*sin(now*1.500+i),r.z,0,QSW0,.05*sin(now+i)))}
  if(Math.random()<.1&&!(P.mode===90&&P.qs?.a===1))puff(QX+QSRU[1].x,1.300,QSRU[1].z,1,.3,1.500,-1,1.500);
  // Wellen mit Schaum
  if(qDa(118,165,140))for(const w of qsWellen()){const[x,z]=qsXZ(w.u,12);qsPut('we',M4(QX+x,-.08,z,0,QSW0+PI,0,30,max(.02,w.h),1.500));for(let i=0;i<34;i++){const v=w.f-w.d*(i*.720+.5*sin(i*5.100)),b=sin(now*5+i*1.900);if(v<-19||v>43||w.h<.15)continue;const[a,c]=qsXZ(w.u-.7+.9*sin(i*3.700),v),s=(.27+.13*sin(i*2.900)+.05*b)*min(1,w.h);qsPut('sc',M4(QX+a,w.h*(.3+.42*abs(sin(i*2.300)))+.12*b,c,now+i,i,0,s*1.300,s,s))}if(w.a>8.500&&w.a<8.600&&qDa(112,152,50))sfxAt('drwelle',QX+112,152,60,.5)}}
 if(W&&W.h>.05){qsPut('we',M4(QX+W.x,W.y,W.z,0,QSGW,0,W.b,W.h,W.h*.75));for(let i=0;i<150;i++){const l=(i/149*2-1)*W.b*.95,b=sin(now*4+i*2.100),s=(.46+.24*sin(i*2.900)+.08*b)*W.h/6*(1-(l/W.b)**6),q=(.18+.42*sin(i*1.900))*W.h*.75;qsPut('sc',M4(QX+W.x-QSGD[1]*l+QSGD[0]*q,W.y+W.h*(.9+.06*sin(i*3.300))*sst(0,.22,1-abs(l/W.b))+.3*b,W.z+QSGD[0]*l+QSGD[1]*q,now*2+i,i,0,s*1.200,s,s))}for(let i=0;i<4;i++){const l=[-14,-6,8,15][i];qsPut(i%2?'br':'si',M4(QX+W.x-QSGD[1]*l,W.y+W.h*.95,W.z+QSGD[0]*l,.3*sin(now*3+i),now+i,1.200*(i%2?.2:1)))}}
 // Gefährte der Surfenden
 {const fahr=(a,x,y,z,yaw,rl)=>{if(a===0)qsPut('br',M4(x,y-.06,z,0,yaw+rl,.06*sin(now*3)));else if(a===1)qsPut('gr',M4(x,y-.82,z,.06*sin(now*2.300),yaw+rl,.06*sin(now*3)))};if(P.mode===90&&P.qs&&!P.qs.b)fahr(P.qs.a,P.x,P.y,P.z,P.yaw,P.roll);for(const r of remotes.values())if(!r.weg&&r.mode===90)fahr(num(qNetz(r,qsN),0,9)-1,r.x,r.y,r.z,r.yaw,r.roll)}
 // Würste: auf dem Rost, beim Grillklaps in der Luft, bei der Inspektion auf der Flucht
 if(qDa(...QSGP,70)){const gy=qsY(...QSGP)+1.180,k=clamp((now-(QSM.wuT||-9))/1.200,0,1),e=qEreig(5),leer=e&&e.t>11&&e.t<43;if(!leer)for(let i=0;i<10;i++)qsPut('wu',M4(QX+QSGP[0]-1.350+i*.3,gy+sin(k*PI)*(1.500+i%3*.6)+qsHub(i+70),QSGP[1]+.12*(i%2?1:-1)+.1,0,PI/2+.15*sin(i*4),k*TAU+(floor(now*.4+i*.37)%3)*2));
  if(e)for(let i=0;i<16;i++){const w=qsWurst(i,e.t);if(!w||now-(QSWE.get(w.n)??-99)<60)continue;qsPut('wu',M4(QX+w.x,w.y,w.z,now*2+i,now*1.300+i*2,sin(now+i),1.500));if(P.mode<5&&hypot(QX+w.x-P.x,w.y-P.y-.8,w.z-P.z)<1.250)qsFang(w)}
  if(Math.random()<.25)puff(QX+QSGP[0]+rnd(-1.300,1.300),gy,QSGP[1],1,.3,1.600,-1.500,1.600)}
 {const d=QSM.dek,q=now-(QSM.dekT||-9);if(d)d.rotation.x=q<1.600?-1.700*sin(q/1.600*PI):-(qsVers(QSZ[3])?.32+.12*max(0,sin(now*.9)):0)}
 for(const k in QSM){const o=QSM[k];if(!o.max_)continue;o.count=o.n_;o.visible=o.n_>0;if(o.n_)o.instanceMatrix.needsUpdate=true}});
// ═════════ Die Riffbucht: Beute jagen, von Herrn Zins gejagt werden, im Hai Akten suchen. Boden und Rand: QMB in a_land.js ═════════
// Alles örtlich (ohne QX). Modus 98: auf Herrn Zins reiten. Jeder wird von seinem eigenen Herrn Zins gejagt, die andern sehen ihn über QNETZ
const QMK=[150,236],QMT=[[127,212],[178,222],[148,270]],QMN=[67.100,172.800],QMX=620,QMY=200;
const qmHin=p=>qsY(p[0],p[1]),qmZu=()=>P.x-QX>500,qmIn=(x,z)=>qBucht(x,z)<QMB[2]+4&&qsY(x,z)<-2.200;
const QMF=(()=>{const r=rng(1932),L=[{x:QMK[0],z:QMK[1]-3.400,r:3.900,h:6}];for(let v=0;L.length<17&&v<900;v++){const a=r()*TAU,d=sqrt(r())*68,x=QMB[0]+cos(a)*d,z=QMB[1]+sin(a)*d,q=2+r()*2.400;if(qsY(x,z)>-9||hypot(x-QMK[0],z-QMK[1])<13+q||QMT.some(t=>hypot(t[0]-x,t[1]-z)<6.500+q)||L.some(o=>hypot(o.x-x,o.z-z)<o.r+q+5))continue;L.push({x,z,r:q,h:4+r()*7,w:r()*9})}return L})();
/** Innerhalb der Insel oder der Bucht halten */
function qmGrenze(o){const x=o.x-QX,z=o.z;if(x>500)return false;const d=hypot(x,z),b=qBucht(x,z);if(d<233||b<QMB[2])return false;if(b-QMB[2]<d-233){o.x=QX+QMB[0]+(x-QMB[0])*QMB[2]/b;o.z=QMB[1]+(z-QMB[1])*QMB[2]/b}else{o.x=QX+x*233/d;o.z*=233/d}return true}
const qmStoss=(o,r,y=o.y)=>{let k=false;for(const f of QMF){const dx=o.x-f.x,dz=o.z-f.z,d=hypot(dx,dz);if(d<f.r+r&&y<qsY(f.x,f.z)+f.h+.6){const l=d||1;o.x=f.x+dx/l*(f.r+r);o.z=f.z+dz/l*(f.r+r);k=true}}return k};
QCTX.immer[3]=1;QCTX.immer[98]=1;
// ───────── Leute ─────────
const qmHelm=c=>[[new T.SphereGeometry(.36,18,12),p=>p.z>.2&&hypot(p.x,p.y)<.19?'#9fe0ee':p.z>.17&&hypot(p.x,p.y)<.26?'#8a5a24':c,M4(0,1.800,.02)],[cyl(.3,.34,.12,16),'#8a5a24',M4(0,1.470,0)],...[-1,1].map(s=>[cyl(.12,.12,.09,12),'#8a5a24',M4(s*.35,1.800,.02,0,0,PI/2)]),[cyl(.13,.13,.6,12),'#ffc22e',M4(-.14,1.150,-.36)],[cyl(.13,.13,.6,12),'#d8322f',M4(.14,1.150,-.36)]];
const QMV={bank:qTracht(()=>['#30364d','#262b3f','#ffc22e',0,1,[...qmHelm('#c98a3a'),[RBX(.07,.38,.03),'#d8322f',M4(0,1.180,.3)]],{lang:1}]),tau:qTracht(()=>['#d8642e','#b8501f','#fff6ea',3,2,qmHelm('#d9a04a'),{lang:1,schuh:'#5d6478'}]),tau2:qTracht(()=>['#1fae9a','#17806f','#ffd23d',2,4,[...qmHelm('#ffc22e'),[RBX(.3,.2,.16),'#26314f',M4(0,1.180,.38)],[cyl(.07,.07,.1,12),'#8fd0f0',M4(0,1.180,.5,PI/2)]],{lang:1,schuh:'#ffc22e'}]),
 nell:qTracht(()=>['#ffc22e','#2f5fa8','#d8322f',4,3,[[LOFT([[0,.86,.98,0],[.04,.8,.9,0],[.07,.52,.54,0],[.26,.4,.42,0],[.3,.2,.2,0]],20).rotateX(-PI/2),'#ffc22e',M4(0,1.930,-.03)],[RBX(.4,.8,.03),'#2f5fa8',M4(0,1,.31)]],{lang:1,schuh:'#26314f'}]),
 mag:qTracht(()=>['#fff6ea','#8a5bc0','#ff6f9c',4,0,[[new T.TorusGeometry(.07,.012,6,14),'#1a1d2e',M4(.088,1.795,.235)],[new T.TorusGeometry(.07,.012,6,14),'#1a1d2e',M4(-.088,1.795,.235)],[RBX(.2,.1,.02),'#ff6f9c',M4(.12,1.300,.3)]]])};
QROH.push({v:QMV.nell,k:'Nell',name:'Nell Netz',x:QMN[0],z:QMN[1]-1.200,yaw:QSW0,w:{hark:1}},
 {v:QMV.bank,k:'Soll',name:'Frau Soll',x:QMK[0]-1.300,z:QMK[1]+1.200,yaw:0,w:{buch:1}},{v:QMV.bank,k:'Haben',name:'Herr Haben',x:QMK[0]+1.400,z:QMK[1]+1.200,yaw:0,w:{tuck:1}},
 {v:QMV.tau,k:'tauch',p:[[136,222],[143,236],[150,246],[162,250]],sp:.8},{v:QMV.tau2,k:'foto',x:141,z:219,yaw:.8,w:{buch:1}},{v:QMV.tau,k:'tauch',p:[[173,226],[164,234],[156,243]],sp:.7,ab:6},{v:QMV.tau2,k:'foto',x:160,z:262,yaw:-2,w:{zeig:1}},{v:QMV.tau,k:'mess',x:QMK[0]+5,z:QMK[1]+5,yaw:-1,w:{hark:1}},{v:QMV.tau2,k:'schlange',x:QMK[0]-1.300,z:QMK[1]+4.200,yaw:PI,w:{}},{v:QMV.tau,k:'schlange',x:QMK[0]-1.200,z:QMK[1]+5.700,yaw:PI,w:{}},
 ...[[-9,221],[-20,223],[27,222],[36,224.500]].map(([v,u],i)=>{const[x,z]=qsXZ(u,v);return{v:QSKI,k:'bade',x,z,y:-1.150,yaw:i*1.700,sitzt:1,w:{}}}),
 // Im Hai
 {v:QMV.mag,k:'Magen',name:'Frau Magenbrot',x:QMX-8.400,z:-3.200,y:QMY,yaw:PI/2,w:{tuck:1}},...[[-4.800,-5.600,0,QT.reis1,{sit:1,uh:-.1,buch:1}],[-3.200,-5.600,0,QSS1,{sit:1,uh:-.1}],[-1.600,-5.600,0,QT.dorf3,{sit:1,uh:-.1,lach:1}],[1.600,5.600,PI,QT.reis2,{sit:1,uh:-.1,buch:1}],[3.200,5.600,PI,QMV.tau,{sit:1,uh:-.1}]].map(([x,z,yaw,v,w])=>({v,k:'warte',x:QMX+x,z,y:QMY,yaw,sitzt:1,w})),{v:QT.dorf1,k:'warte',p:[[QMX-3,0],[QMX+4,1.500]],y:QMY,sp:.9},{v:QT.kind,k:'kind',x:QMX+5.500,z:-3.500,y:QMY,yaw:1,sc:.62,w:{up:1}});
Object.assign(QSA,{
 Nell:[['Ich halte die Rute seit zwanzig Jahren. Das andere Ende hat noch nie jemand gesehen.','Stiefel nehme ich auch. Lieber zwei.','Fisch ist frisch, wenn er widerspricht.'],['Mein Hut! Der war noch nicht verkauft!','Das zählt als Beifang!']],
 Soll:[['Bitte ziehen Sie eine Nummer. Sie ist nass. Das macht nichts.','Wir haben hier unten geöffnet, weil oben niemand kam.','Zinsen steigen. Das Wasser auch.'],['Das buche ich als Verlust!','Körperliche Einzahlung! Quittung folgt!']],
 Haben:[['Ich habe. Mehr sage ich nicht.','Frau Soll schickt die Mahnungen. Ich klebe die Marken. Unter Wasser. Seit Jahren.','Haben Sie? Ich habe.'],['Das hatte ich noch nicht!','Jetzt habe ich eine Beule!']],
 tauch:[['Blub.','Ich suche das Buffet.','Der Prospekt sagte: Zimmer mit Meersicht.','Ist das hier die Schlange für die Bank oder eine echte?'],['Blub! BLUB!','Mein Helm hallt!','Nochmals! Es kitzelt im Schlauch!']],
 foto:[['Bitte lächeln. Der Fisch hat auch gelächelt.','Alle Bilder sind blau geworden.','Ich fotografiere den Hai. Er hat gefragt, ob ich schuldenfrei bin.'],['Verwackelt!','Das wird das beste Bild!']],
 mess:[['Amt für Schwerkraft, Aussenstelle Tief. Ich messe, ob es nass ist.','Ergebnis: ja. Bericht folgt in acht Wochen.','Der Wasserstand ist überall.'],['Messfehler! Eindeutig ein Messfehler!']],
 schlange:[['Ich stehe hier seit der Ebbe.','Vor mir war noch jemand. Dann kam Herr Zins.','Nicht drängeln. Auch nicht schwimmend.'],['Hinten anstellen!','Vordrängler! Mit Flossen!']],
 bade:[['Schön warm. Moment. War das ich?','Da war eine Flosse. Bestimmt Kurts Brett.','Ich schwimme nur, wo ich stehen kann. Hier kann ich nicht stehen.'],['Überschlag! Mit Ring!','Ich habe das Meer getrunken!','Hilfe! Danke! Hilfe!']],
 Magen:[['Haben Sie einen Termin? Nein? Niemand hat das. Setzen Sie sich.','Bitte leise. Wir sind in jemandem.','Der Ausgang ist vorne. Der andere Ausgang ist nicht zu empfehlen.'],['Das melde ich dem Chef! Er ist überall!','Vorsicht, die Wand ist empfindlich!']],
 warte:[['Ich habe Nummer 4711. Jetzt ist zwölf.','Man gewöhnt sich. Montag gibt es Sardinen. Dienstag auch.','Die Hefte sind von 1932. Der Fortsetzungsroman ist spannend.','Ich war nur kurz schwimmen.','Der Aquariumhai schaut mich so an.'],['Endlich passiert etwas!','Bin ich dran?','Das war nicht meine Nummer!']]});
// ───────── Bilder ─────────
QATL.push(function*(){qSchild('qmb',['SOLL & HABEN','Kreditinstitut. Unter Wasser seit 1932.'],460,110,'#fff6ea','#30364d',.8);qSchild('qmt','TELEFON',220,52,'#d8322f','#fff',.76);qSchild('qmn',['NELL NETZ','Fisch, frisch überredet'],400,100,'#2f5fa8','#ffd23d',.8);qSchild('qmw',['JETZT: 12','Ihre Nummer: 4711'],300,120,'#1d2433','#ff7a4a',.8);qSchild('qmz',['ZÄPFCHEN','Bitte nicht klapsen. Er niest.'],340,96,'#ffc22e','#26314f',.8);qSchild('qma','AKTEN',200,60,'#5d6f8c','#fff',.7);qSchild('qmr',['WARTERAUM','Verdauung nur mit Termin'],420,96,'#1fae9a','#fff',.8);qSchild('qmk','DIE NÄCHSTE RATE IST HEUTE.',420,60,'#ffc22e','#26314f',.6);yield 1});
// ───────── Formen ─────────
const qmAug=(x,y,z,r=.07)=>[-1,1].flatMap(s=>[[sph(9,7),'#fff',M4(s*x,y,z,0,0,0,r)],[sph(7,5),'#10131f',M4(s*x*1.050,y,z+r*.62,0,0,0,r*.52)]]);
const QMG=[
 ()=>merge([[RBX(1.300,.3,.86),p=>abs(p.y)>.13?'#f0d060':'#d8322f',M4(0,0,0)],[RBX(1.140,.04,.7),'#c9ced8',M4(0,.15,0)],[cyl(.13,.13,1.160,12),'#e2e6ee',M4(0,.24,-.44,0,0,PI/2)],...[-1,0,1].flatMap(i=>[[sph(10,8),p=>p.y<-.02?'#e8eef6':'#6f8fb0',M4(i*.36,.27,.1,-.3,0,0,.13,.14,.27)],...[-1,1].map(s=>[sph(6,5),'#fff',M4(i*.36+s*.1,.34,.2,0,0,0,.045)]),...[-1,1].map(s=>[sph(5,4),'#10131f',M4(i*.36+s*.125,.345,.225,0,0,0,.024)])])]),
 ()=>merge([[LIMB([[0,.95,-.2],[0,.45,-.22],[0,.1,-.1],[0,.08,.4]],[.24,.21,.24,.19],12),p=>p.y>.82?'#8a5a34':'#5a3a24'],[RBX(.44,.1,.98),'#1d1a20',M4(0,-.1,.1)],...[0,1,2].map(i=>[RBX(.3,.035,.035),'#ffd23d',M4(0,.36+i*.16,.0-i*.035)]),...qmAug(.12,.72,.03,.09)]),
 ()=>merge([[LOFT([[-.1,.5,.44,0],[.3,.66,.56,0],[.9,.5,.42,0],[1.350,.1,.1,0]],16),p=>sin(p.x*17)*sin(p.z*13)>.5?'#ffb08a':'#e8604a'],[EXT([[-.55,0],[.55,0],[0,.5]],.07,.02),'#d84a3a',M4(0,0,.95,PI/2)],...Array.from({length:8},(_,i)=>{const a=i/8*TAU,x=cos(a)*.17,y=sin(a)*.15;return[LIMB([[x,y,-.05],[x*2.200,y*2.200,-.5],[x*1.500,y*1.500,-1-.12*(i%3)]],[.07,.05,.02],6),'#e8604a']}),...qmAug(.25,.06,.08,.11)]),
 ()=>merge([[sph(20,14),p=>p.y<-.1?'#fff6e0':sin(p.x*13)*sin(p.z*11)>.45?'#7a5a24':'#ffc84a',M4(0,0,0,0,0,0,.62)],...Array.from({length:34},(_,i)=>{const y=1-(i+.5)/17,r=sqrt(max(0,1-y*y)),a=i*2.400,n=new V3(cos(a)*r,y,sin(a)*r);return[new T.ConeGeometry(.045,.24,5),'#fff6e0',new T.Matrix4().compose(n.clone().multiplyScalar(.7),new T.Quaternion().setFromUnitVectors(new V3(0,1,0),n),new V3(1,1,1))]}),...qmAug(.27,.2,.5,.13),[new T.TorusGeometry(.1,.045,7,14),'#e8707a',M4(0,-.08,.62)],...[-1,1].map(s=>[sph(8,6),'#e8a030',M4(s*.68,0,0,0,0,s*.4,.17,.05,.12)])]),
 ()=>merge([[LOFT([[-.75,.1,.2,0],[-.4,.24,.5,0],[.15,.42,.8,0],[.6,.32,.5,0],[.85,.1,.14,-.03]],18),p=>sin(p.z*22+abs(p.y)*9)>.55?'#d8902a':'#ffcf3a'],[EXT([[0,-.45],[0,.45],[.45,.6],[.28,0],[.45,-.6]],.07,.02),'#f0a82a',M4(0,0,-.68,0,PI/2)],[EXT([[-.35,0],[.3,0],[-.2,.36]],.06,.02),'#f0a82a',M4(0,.34,0,0,-PI/2)],...qmAug(.15,.12,.58,.085),[cyl(.2,.2,.04,16),'#1d1a24',M4(0,.42,.35)],[cyl(.13,.13,.28,16),p=>p.y<.48?'#d8322f':'#1d1a24',M4(0,.57,.35)]])];
// Herr Zins: Nadelstreifen, Krawatte, Melone, Brille. Schaut nach +z, rund 6.500 m
const qmHaiG=()=>merge([[LOFT([[-2.500,.42,.56,.06],[-1.900,.8,.95,.02],[-.7,1.360,1.440,0],[.6,1.600,1.560,0],[1.700,1.350,1.200,.06],[2.500,.95,.7,.2],[3.050,.34,.3,.26]],30),p=>{const h=p.z>1.150,b=p.y<-.22;if(h)return b?'#f2f5f8':'#7f93a8';if(p.z<-1.750)return'#7f93a8';if(b&&abs(p.x)<.3+max(0,p.z)*.12)return'#ffffff';return abs(sin(p.x*15+(p.y>0?0:1)))>.94||abs(sin(p.y*13))>.965?'#9aa6c8':'#2a3050'}],
 [EXT([[-.75,0],[.75,0],[-.7,1.150]],.13,.04),'#6b7f94',M4(0,.68,.1,0,-PI/2)],...[-1,1].flatMap(s=>[[EXT([[0,.45],[0,-.45],[1.350,-.85],[1.150,-.45]],.11,.04),'#2a3050',M4(s*.72,-.28,.55,PI/2,0,0,s,1,1)],[RBX(.34,.09,.16),'#fff',M4(s*1.720,-.28,-.05)]]),
 [RBX(.2,.1,.18),'#d8322f',M4(0,-.72,1.300)],[EXT([[-.08,0],[.08,0],[.17,-1.050],[0,-1.250],[-.17,-1.050]],.05,.01),'#d8322f',M4(0,-.83,1.250,PI/2-.02)],
 [cyl(.72,.72,.06,26),'#1d2030',M4(0,.72,1.500,.1)],[new T.SphereGeometry(.5,22,12,0,TAU,0,PI/2),p=>p.y<.86?'#d8322f':'#1d2030',M4(0,.72,1.500,.1,0,0,1,.95,1)],
 ...[-1,1].flatMap(s=>[[sph(12,9),'#fff',M4(s*.5,.36,2.150,0,0,0,.15)],[sph(9,7),'#10131f',M4(s*.57,.36,2.240,0,0,0,.085)],[new T.TorusGeometry(.2,.028,8,20),'#ffc22e',M4(s*.56,.36,2.230,0,s*.75)],[RBX(.32,.06,.07),'#3c4a5a',M4(s*.5,.61,2.180,0,s*.7,-s*.35)]]),[cyl(.02,.02,.7,6),'#ffc22e',M4(0,.42,2.420,0,0,PI/2)],
 ...Array.from({length:12},(_,i)=>{const a=(i/11-.5)*2.200;return[new T.ConeGeometry(.06,.2,4),'#fff',M4(sin(a)*.42,-.07+.03*cos(a),2.200+cos(a)*.52,PI)]})]);
const qmKieG=()=>merge([[LOFT([[-.2,.9,.24,0],[.5,.8,.22,0],[1.050,.24,.14,.03]],18),p=>p.y>.04?'#d86a7a':'#f2f5f8',M4(0,0,0)],...Array.from({length:10},(_,i)=>{const a=(i/9-.5)*2;return[new T.ConeGeometry(.05,.17,4),'#fff',M4(sin(a)*.36,.16,.35+cos(a)*.5)]})]),
 qmSchG=()=>merge([[LOFT([[-1.100,.12,.2,.05],[0,.42,.54,0]],14),'#7f93a8'],[EXT([[.1,0],[-.85,1.350],[-.55,.2],[-.6,-.75]],.12,.04),'#6b7f94',M4(0,.05,-.75,0,-PI/2)]]),
 qmKofG=()=>merge([[RBX(.9,.62,.24),'#8a4a24'],[RBX(.94,.07,.27),'#5a2e16',M4(0,.1,0)],[RBX(.12,.12,.28),'#ffc22e',M4(0,.1,.01)],[new T.TorusGeometry(.14,.03,6,14,PI),'#5a2e16',M4(0,.31,0)]]),
 qmBreG=()=>merge([[RBX(1.300,.12,4.200),'#d8642e'],...[-1,1].flatMap(a=>[-1,1].map(b=>[cyl(.22,.22,.2,16),'#ffc22e',M4(a*.6,-.24,b*1.500,0,0,PI/2)]))]);
const QMI={},qmPut=(k,m)=>{const o=QMI[k];if(o&&o.n_<o.max_)o.setMatrixAt(o.n_++,m)};
let qmZap=null,qmWand=null;
QBAU.push(function*(g){
 const I_=(k,q,n,m=SHINY,sh=true)=>{const o=new T.InstancedMesh(q,m,n);o.frustumCulled=false;o.castShadow=sh;o.count=0;o.max_=n;o.n_=0;g.add(o);QMI[k]=o};
 I_('b0',QMG[0](),52);yield .04;I_('b1',QMG[1](),6,FAB);I_('b2',QMG[2](),5);yield .08;I_('b3',QMG[3](),5);I_('b4',QMG[4](),4);yield .12;I_('hb',qmHaiG(),7);yield .17;I_('hk',qmKieG(),7);I_('hs',qmSchG(),7);I_('hc',qmKofG(),7,FAB);I_('hr',qmBreG(),1,FAB);I_('ri',merge([[new T.TorusGeometry(1.050,.2,10,26),p=>floor((atan2(p.y,p.x)+9)*1.300)%2?'#fff':'#ff7a1a']]),7,FAB);I_('ti',new T.IcosahedronGeometry(1,2),14,new T.MeshStandardMaterial({color:'#120e1c',roughness:1}),false);yield .22;
 // Blaue Wand weit draussen: Sonst sieht man unter Wasser, wo der Meeresboden aufhört
 qmWand=new T.Mesh(new T.CylinderGeometry(104,104,30,48,1,true).translate(0,-15.200,0),new T.MeshBasicMaterial({color:FOGW,side:T.BackSide}));qmWand.position.set(QX+QMB[0],0,QMB[1]);g.add(qmWand);
 // Felsen
 {const L=[];for(const f of QMF.slice(1)){const y=qsY(f.x,f.z),r=rng(f.x*7+f.z|0);for(let i=0;i<5;i++){const h=i/4,s=f.r*(1.150-h*.55)*(.85+r()*.3);L.push([new T.IcosahedronGeometry(1,2),p=>{const v=sin(p.x*1.700+p.y*2.300)*sin(p.z*1.900+p.y);return v>.55?'#d86a8a':v<-.6?'#4a8a6a':v>.1?'#a8785a':'#8a5a48'},M4(QX+f.x+(r()-.5)*f.r*.5,y+h*f.h*.82,f.z+(r()-.5)*f.r*.5,r()*3,r()*3,0,s,f.h*.24,s)])}}for(let i=0;i<L.length;i+=20){const o=mesh(merge(L.slice(i,i+20)),FAB);o.receiveShadow=true;g.add(o);yield .24+i*.001}}
 // Korallen und Seegras
 {const K=[()=>merge(Array.from({length:7},(_,i)=>{const a=i*2.400,q=.25+i*.05;return[LIMB([[0,0,0],[cos(a)*q,.5,sin(a)*q],[cos(a)*q*1.900,1+.1*(i%3),sin(a)*q*1.900]],[.11,.09,.06],6),p=>p.y>.85?'#ffd0c0':'#ff6f7a']})),
  ()=>merge([[EXT([[0,0],[.5,.5],[.75,1.100],[.4,1.500],[0,1.600],[-.45,1.450],[-.75,1],[-.45,.45]],.07,.02),p=>abs(sin(p.x*13)*sin(p.y*11))<.22?'#5a2a80':'#a85ad8']]),
  ()=>merge([0,1,2,3,4].map(i=>[cyl(.2,.13,.7+i*.17,10),p=>p.y>.55+i*.17?'#fff0a0':'#ffb82e',M4(cos(i*1.300)*.34*(i?1:0),.35+i*.08,sin(i*1.300)*.34*(i?1:0))])),
  ()=>merge([0,1,2].map(i=>[LIMB([[i*.2-.2,0,0],[i*.2-.1,1.300,.12],[i*.24-.3,2.500+i*.5,-.1]],[.09,.08,.02],5),p=>p.y>1.800?'#8ac05a':'#3f8a4a']))],r=rng(66);
  for(let k=0;k<4;k++){const n=[62,40,46,90][k],o=new T.InstancedMesh(K[k](),FAB,n);o.receiveShadow=true;let i=0;for(let v=0;i<n&&v<2000;v++){const a=r()*TAU,d=sqrt(r())*73,x=QMB[0]+cos(a)*d,z=QMB[1]+sin(a)*d,y=qsY(x,z);if(y>-6||hypot(x-QMK[0],z-QMK[1]-2)<8||QMT.some(t=>hypot(t[0]-x,t[1]-z)<2.800))continue;const s=.8+r()*1.100;o.setMatrixAt(i++,M4(QX+x,y-.1,z,0,r()*6,0,s,s*(.8+r()*.5),s))}o.count=i;o.computeBoundingSphere();g.add(o);yield .32+k*.03}}
 // Bank am Riff
 const by=qmHin(QMK);bau(()=>{const W='#f1ead8',B='#d8cbb0';kFrame(QX+QMK[0],by,QMK[1]-3.400,0);kBox(0,-1,0,8,1.500,6.400,B,0);kBox(0,.5,-.8,6.600,3.600,4.200,W,0);kBox(0,.5,1.350,1.600,2.600,.12,'#26314f',0);for(const x of[-3,-1.500,1.500,3])kCyl(x,.5,2.400,.26,3.600,W,14,.86,0);kBox(0,4.100,.4,7.800,.5,5.800,B,0);kP('pri',M4(0,4.600,.4,0,0,0,7.800,1.500,5.800),W,.1);
  kFrame(QX+QMK[0],by,QMK[1]+2.200,0);kBox(0,-.3,0,5.200,1.300,.7,'#7a5236',0);kBox(0,1,0,5.500,.09,.95,'#ffc22e',0);kP('sph 12 6',M4(2.100,1.080,0,0,0,0,.14,.1,.14),'#c8d2da');for(const s of[-1,1]){kBox(s*2.300,-.3,3.600,.1,1.300,.1,'#8f99b3',0);kBox(s*.4-1.300,-.3,2+s*.02,.07,1.200,.07,'#ffc22e',0)}},qM,g);qBild('qmb',QMK[0],by+4.350,QMK[1]-.040,0,7,.480*3.500);qBild('qmk',QMK[0],by+.45,QMK[1]+2.560,0,4,.57);yield .46;
 // Telefonkabinen
 for(const t of QMT){const y=qmHin(t);bau(()=>{const R='#d8322f';kFrame(QX+t[0],y,t[1],.4);kBox(0,-.4,0,2.200,.55,2.200,R,0);for(const a of[-1,1])for(const b of[-1,1])kBox(a*.98,.1,b*.98,.18,3.100,.18,R,0);for(const s of[-1,1])for(let i=1;i<4;i++){kBox(s*.98,.1+i*.75,0,.05,.07,1.800,'#fff6ea',0);if(s<0)kBox(0,.1+i*.75,s*.98,1.800,.07,.05,'#fff6ea',0)}kBox(0,3.200,0,2.300,.6,2.300,R,0);kP('sph 16 8',M4(0,3.800,0,0,0,0,1.100,.4,1.100),R);kBox(0,1.100,-.8,.5,.75,.25,'#1d2433',0);kBox(.36,1.200,-.7,.1,.5,.14,'#30364d',0);kBox(0,2.980,0,1.300,.08,1.300,hdr(2,1.700,1),0)},qM,g);for(let k=0;k<4;k++){const w=.4+k*PI/2;qBild('qmt',t[0]+sin(w)*1.160,y+3.500,t[1]+cos(w)*1.160,w,1.900,.44)}}yield .52;
 // Nells Stand
 {const y=qmHin(QMN);bau(()=>{const H=QFA.h;kFrame(QX+QMN[0],y,QMN[1],QSW0);kBox(0,-.5,0,3.200,1.450,.9,'#2f5fa8',1);kBox(0,.95,0,3.400,.08,1.100,'#fff6ea',0);for(const s of[-1,1])kBox(s*1.700,-.5,-.9,.12,3.700,.12,H,1);kP('box',M4(0,3.200,-.5,.16,0,0,4,.1,2.300),'#ffc22e');for(let i=0;i<5;i++)kP('box',M4(-1.600+i*.8,3.270,-.5,.16,0,0,.36,.08,2.320),'#fff6ea');kBox(0,2.420,.52,3.400,.8,.08,H,0);for(let i=0;i<4;i++)kP('sph 10 6',M4(-1.150+i*.5,1.060,.05,0,.5,0,.2,.08,.1),['#6f8fb0','#e8604a','#ffcf3a','#6f8fb0'][i]);kCyl(1.200,1,.1,.24,.06,'#c8d2da',14,1,0);kBox(2.500,-.5,.1,1,1,1,'#7a5236',1);kP('sph 10 6',M4(2.500,.55,.1,0,0,0,.4,.16,.4),'#c8d2da')},qM,g);const s=sin(QSW0),c=cos(QSW0);qBild('qmn',QMN[0]+s*.57,y+2.820,QMN[1]+c*.57,QSW0,3.200,.8)}yield .56;
 // Im Hai: Warteraum
 const tM=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.5}),'druhai',{color:`vec3 p_=vWP;float fl_=step(vColor.g,vColor.r*.62)*step(vColor.g,vColor.b)*step(.55,vColor.r);float ad_=smoothstep(.06,.0,abs(fbm(p_.xz*.55+p_.y*.6)-.5));float fa_=.5+.5*sin(p_.x*2.2+fbm(p_.xz*.7+p_.y)*4.);
  diffuseColor.rgb*=mix(1.,.74+.34*fa_,fl_);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.08,.20),ad_*fl_*.6);diffuseColor.rgb*=.92+.14*fbm(p_.xz*2.+p_.y*3.);`,rough:`roughnessFactor=mix(.6,.28,fl_);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*(vec3(.62,.56,.56)+.05*sin(t*2.2));`});
 const R_='#ff8a9a',Y=QMY,G=(...a)=>kBox(...a);bau(()=>{kFrame(QX+QMX,Y,0,0);G(0,-1,0,26,1,16,R_,1);G(0,6.500,0,26,1,16,R_,1);for(const s of[-1,1]){G(0,0,s*7.500,26,6.500,1,R_,1);G(s*12.500,0,0,1,6.500,16,R_,1)}
  for(let i=0;i<6;i++)kP('tor 28 .045',M4(-10+i*4,.4,0,0,0,PI/2,6.900),'#ffd6c8');                                              // Rippen
  kP('box',M4(2.500,.03,0,0,0,0,17,.07,2.600),'#e8506a');for(const s of[-1,1])for(let i=0;i<9;i++)kP('cyl 8 0',M4(11.700,s>0?0:6.500,-5.200+i*1.300,s>0?0:PI,0,0,.55,s>0?1.500:1.900,.55),'#ffffff');
  // Empfang
  G(-7.200,0,-3.200,.9,1.100,4,'#7a5236',1);G(-7.200,1.100,-3.200,1.150,.08,4.300,'#fff6ea',0);kP('sph 12 6',M4(-7.100,1.200,-1.800,0,0,0,.14,.1,.14),'#ffc22e');G(-7.300,1.180,-4.300,.4,.5,.6,'#30364d',0);kCyl(-11,0,-6,.4,.6,'#d8642e',12,.8,0);kP('sph 10 8',M4(-11,1.300,-6,0,0,0,.6,.9,.6),'#3f9a5a');
  // Stühle, Tischchen, Aquarium
  for(const[s,x0]of[[-1,-4.800],[1,1.600]])for(let i=0;i<4;i++){const x=x0+i*1.600;G(x,.05,s*5.700,1,.5,.9,['#1f8fd6','#ffc22e'][i%2],1);G(x,.55,s*6.150,1,.9,.14,['#1f8fd6','#ffc22e'][i%2],0)}G(4.800,0,-5.600,1.100,.55,1.100,'#7a5236',1);for(let i=0;i<4;i++)kP('box',M4(4.800+.1*sin(i*4),.58+i*.045,-5.600+.1*cos(i*3),0,i*.7,0,.55,.04,.4),['#d8322f','#1fae9a','#ffd23d','#8a5bc0'][i]);
  G(-2.500,0,5.700,2.600,.9,1,'#7a5236',1);G(-2.500,.9,5.700,2.500,1.400,.9,'#5ab8d8',1);kP('sph 12 8',M4(-2.700,1.650,5.240,0,PI/2,0,.14,.16,.42),'#7f93a8');kP('cyl 4 0',M4(-2.700,1.850,5.240,0,0,0,.08,.2,.14),'#6b7f94');
  // Aktenschränke
  for(const[x,z,w]of QMAK){kFrame(QX+QMX+x,Y,z,w);G(0,0,0,1.200,2.300,.8,'#5d6f8c',1);for(let i=0;i<4;i++){G(0,.12+i*.54,.41,1.050,.46,.05,'#7f93b0',0);G(0,.3+i*.54,.45,.34,.06,.05,'#ffc22e',0)}}},tM,g);
 for(const[x,z,w]of QMAK)qBild('qma',QMX+x+sin(w)*.46,Y+2.080,z+cos(w)*.46,w,.8,.24);qBild('qmw',QMX-11.940,Y+4.500,-3.200,PI/2,3.400,1.360);qBild('qmr',QMX+1,Y+4.700,-6.930,0,5.200,1.200);qBild('qmz',QMX+8,Y+3.900,-6.930,0,3.400,.96);yield .8;
 qmZap=mesh(merge([[LIMB([[0,0,0],[0,-1.200,0],[0,-2.100,0]],[.3,.28,.5],12),'#ff5a78'],[sph(16,12),'#ff5a78',M4(0,-2.350,0,0,0,0,.62,.6,.62)]]),tM);qmZap.position.set(QX+QMX+8.800,Y+6.400,0);g.add(qmZap);
 Object.assign(WELTTEIL.qTest,{QMZ,QMP,QMF,QMT,QMK,QMX,QMI,qmRein,qmRaus,qmLand,qmStart,qmHin});yield 1});
// ───────── Beute: 0 Büchse, 1 Stiefel, 2 Tintenfisch, 3 Kugelfisch, 4 Goldbarsch. Bahn aus ck(), die Flucht rechnet jeder für sich ─────────
const QMNA=['Büchsensardinen','Stiefel','Tintenfisch','Kugelfisch','Goldbarsch'],QMPR=[1,1,2,3,6],QMVF=[4.600,6,5.400,3.200,9.400];
const QMP=(()=>{const r=rng(1933),L=[];[9,5,4,4,3].forEach((n,k)=>{for(let j=0;j<n;j++){const a=r()*TAU,d=sqrt(r())*46;L.push({i:L.length,k,cx:QMB[0]+4+cos(a)*d,cz:QMB[1]+5+sin(a)*d,R:5+r()*6,w:(.10+r()*.08)*(r()<.5?-1:1),ph:r()*9,ox:0,oy:0,oz:0,vx:0,vz:0,vy:0,au:1,weg:0,x:0,y:-6,z:0,yaw:0,tr:0})}});return L})();
const qmOrt=(o,t)=>{const a=o.ph+t*o.w,x=o.cx+cos(a)*o.R,z=o.cz+sin(a)*o.R,f=qsY(x,z);return[x,clamp(o.k===1?f+.7:-6+3.200*sin(t*.23+o.ph*3),f+.8,-1.400),z]};
const qmSack=()=>P.qmS??=[0,0,0,0,0],qmVoll=()=>qmSack().reduce((a,b)=>a+b,0);
function qmGut(k,leise){inc('drjagd');jagdAn();const K=P.qmC&&now-P.qmC.t<9?P.qmC:P.qmC={n:0};K.n++;K.t=now;gain(5+QMPR[k]*3+min(5,K.n-1)*4);const S_=qmSack();let t=QMNA[k];
 if(k===0&&S.fi<capFi()){S.fi++;SFX.fish();t='Büchse geknackt. Ein Fisch für dich'}else if(qmVoll()<12){S_[k]++;SFX.fish();t+=' im Netz ('+qmVoll()+' von 12)'}else{S.en=min(magen(),S.en+12);SFX.eat();t='Netz voll. Direkt gegessen'}
 if(k===1&&S_[1]&&!(S_[1]%2)){inc('drpaar');gain(15);t='Links und rechts. Ein Paar Stiefel!'}if(k===4){inc('drgold');SFX.up();confetti(P.x,P.y+1,P.z,20)}
 const c=S.dk===10?drN():0;if(c===8&&!P.qmF8){P.qmF8=1;SFX.fanfare();toast(DKA[10].f,1)}else if(c&&c<8)toast(t+'. '+c+' von 8 für Nell');else if(!leise||K.n<2)toast(t);if(K.n>2)toast('Jagd × '+K.n,1)}
QEV.qmf=(by,my,i)=>{const o=QMP[num(i,0,QMP.length-1)|0];if(!o||o.weg>now)return;o.weg=now+16;puff(QX+o.x,o.y,o.z,14,2.500,1.500,-2,1.500);if(my)qmGut(o.k)};
QEV.qmt=(by,my,i)=>{const o=QMP[num(i,0,QMP.length-1)|0];if(!o)return;QMTI.push({x:o.x,y:o.y,z:o.z,t:now});if(QMTI.length>2)QMTI.shift();sfxAt('blub',QX+o.x,o.z,40)};
const QMTI=[],QMTI_=new Set(['tauch','foto','mess','schlange','Soll','Haben']);// Leute am Grund: von oben erst aus der Nähe zeichnen
function qmBeute(dt){const c=ck(),x=P.x-QX,z=P.z,ritt=P.mode===98,jagt=play&&(P.mode===3||ritt);
 for(const o of QMP){if(o.weg>now)continue;const[a,b,d]=qmOrt(o,c),px=o.x,pz=o.z;let fl=false;
  if(jagt){const dx=o.x-x,dy=o.y-P.y-.3,dz=o.z-z,l=hypot(dx,dy,dz)||1,R=[7,8,8,6,12][o.k];
   if(l<R){fl=true;o.au=max(0,o.au-dt/(o.k===4?4.500:7));const v=QMVF[o.k]*(o.au>0?1:.55)*(ritt?1.150:1),zz=o.k===1?sin(now*5+o.i)*1.100:o.k===4?sin(now*2.300+o.i)*.7:0,cx=(QMB[0]-o.x)/60,cz=(QMB[1]-o.z)/60,rd=qBucht(o.x,o.z)>58?2.200:0;let ux=dx/l-dz/l*zz+cx*rd,uz=dz/l+dx/l*zz+cz*rd;const ul=hypot(ux,uz)||1;o.vx=lerp(o.vx,ux/ul*v,min(1,dt*5));o.vz=lerp(o.vz,uz/ul*v,min(1,dt*5));o.vy=lerp(o.vy,clamp(dy,-1,1)*v*.35,dt*3)}
   const r=ritt?3.200:P.dash>0?2.300:o.k===3?1.350:1.550;if(l<r&&!(o.sp>now)){o.sp=now+.6;
    if(o.k===2&&!o.tr&&!ritt){o.tr=1;qAct('qmt',o.i);const w=atan2(dx,dz)+rnd(-.9,.9);o.ox+=sin(w)*8;o.oz+=cos(w)*8;o.sp=now+1;toast('Tinte! Er ist irgendwo dahinter.')}
    else if(o.k===3&&!ritt&&!(P.dash>0||now-P.slapAt<.6)){inc('drkugel');SFX.drauf();SFX.boing();o.gr=now;o.sp=now+3;P.vy=15;P.wurf=now+.7;setBebe(.2);puff(P.x,P.y,P.z,24,4,3,-2);toast('Aufgeblasen! Er hat nur auf dich gewartet. Klapsen hilft.')}
    else{qAct('qmf',o.i);continue}}}
  if(!fl){o.au=min(1,o.au+dt*.25);const k=exp(-dt*.7);o.vx*=k;o.vz*=k;o.vy*=k;const q=exp(-dt*.22);o.ox*=q;o.oy*=q;o.oz*=q;if(hypot(o.ox,o.oz)<2)o.tr=0}
  o.ox+=o.vx*dt;o.oz+=o.vz*dt;o.oy+=o.vy*dt;{const l=hypot(o.ox,o.oz);if(l>34){o.ox*=34/l;o.oz*=34/l}}
  o.x=a+o.ox;o.z=d+o.oz;{const q=qBucht(o.x,o.z);if(q>72){o.x=QMB[0]+(o.x-QMB[0])*72/q;o.z=QMB[1]+(o.z-QMB[1])*72/q}}qmStoss(o,.6);const f=qsY(o.x,o.z);if(f>-2.600){o.ox*=.96;o.oz*=.96}o.y=clamp(b+o.oy,f+.7,-.9);
  if(dt>0&&hypot(o.x-px,o.z-pz)>.002)o.yaw+=adiff(atan2(o.x-px,o.z-pz),o.yaw)*min(1,dt*7);const s=o.k===3&&now-(o.gr||-9)<2?1+.9*sin(min(1,(now-o.gr)/2)*PI):1,m=M4(QX+o.x,o.y+(o.k===1?abs(sin(now*(fl?13:5)+o.i))*.35:0),o.z,o.k===1?.25*sin(now*(fl?13:5)+o.i):0,o.yaw,.12*sin(now*3+o.i),1.150*s);qmPut('b'+o.k,m);if(fl&&!o.au&&Math.random()<.2)puff(QX+o.x,o.y+.5,o.z,1,.4,1,-3,1.500)}
 for(const q of QMTI){const k=(now-q.t)/4.500;if(k<1)for(let i=0;i<7;i++){const s=(1.200+i%3*.5)*sst(0,.12,k)*(1-sst(.6,1,k))*1.700;if(s>.02)qmPut('ti',M4(QX+q.x+cos(i*2.400)*1.900,q.y+sin(i*1.700)*1.200,q.z+sin(i*2.400)*1.900,i,now*.2,0,s))}}}
// Büchsenwanderung (Ereignis 7)
const QMWE=new Map(),qmZugO=(i,t)=>{const s=(t-3)*4.600-i*2.300,v=-62+s;if(s<0||v>66)return null;const[x,z]=qsXZ(231+5*sin(v*.09)+(i%4-1.500)*1.500,v);return{x,z,y:-1.900+2.600*max(-.4,sin(s*.42+i%4))-.15*(i%3),yaw:atan2(QSNZ,-QSNX),s}};
QEV.qmw=(by,my,n)=>{n=num(n,-1e13,1e13);if(now-(QMWE.get(n)??-99)<70)return;QMWE.set(n,now);if(my){inc('drlauf');qmGut(0,1)}};
function qmZug(){const e=qEreig(7);if(!e){if(QMWE.size)QMWE.clear();return}for(let i=0;i<40;i++){const o=qmZugO(i,e.t),n=e.n*64+i;if(!o||now-(QMWE.get(n)??-99)<70)continue;qmPut('b0',M4(QX+o.x,o.y,o.z,-.7*cos(o.s*.42+i%4),o.yaw,.1*sin(now*6+i),1.250));if(play&&(P.mode<5||P.mode===90||P.mode===98)&&hypot(QX+o.x-P.x,o.y-P.y-.4,o.z-P.z)<(P.mode===98?3.200:2))qAct('qmw',n);if(i%8===0&&Math.random()<.03)sfxAt('splash',QX+o.x,o.z,40,.5)}}
// ───────── Herr Zins ─────────
const QMZ={st:'patr',x:QMB[0]+40,y:-6,z:QMB[1],yaw:0,pit:0,t:0,T:0,miss:0,hit:0,cd:0,ma:0,ht:-9,bt:0,sp:3},qmZO={get x(){return QX+QMZ.x},get y(){return QMZ.y-.7},get z(){return QMZ.z}};
const QMSP={warn:['Guten Tag. Es geht um Ihren Rückstand.','Haben Sie kurz Zeit? Nein? Trotzdem.','Ich rechne in Bissen.'],jagd:['Plus Mahngebühr!','Bleiben Sie stehen! Das ist ein Kundengespräch!','Ich habe Ihre Akte dabei!','Ratenzahlung? In Raten beissen kann ich!'],fest:['Mmpf! Mmmpf!','Das ist KEIN Haus! Das ist ein Stein!'],mued:['Moment. Seitenstechen.','Ich mache das seit 1932. Man wird nicht jünger.','Kurze Pause. Gewerkschaft.'],flucht:['Das ist ein Missverständnis!','Ich habe nur grosse Scheine!','Hilfe! Ein Kunde!','Bitte in Raten!'],rett:['Bleiben Sie ruhig! Ich rette Sie!','Sie schwimmen ja! Das ist gefährlich!','Maul auf, Rettung läuft!']};
const qmSag=(k,d)=>sag_(qmZO,pick(S.dk>13&&(k==='warn'||k==='jagd')?QMSP.rett:QMSP[k]),d||2.200),qmSt=st=>{QMZ.st=st;QMZ.t=0};
const qmBahn=t=>{const a=t/80*TAU,R=39+6*sin(a*3),x=QMB[0]+cos(a)*R,z=QMB[1]+3+sin(a)*R;return[x,max(-6+1.500*sin(a*5),qsY(x,z)+2.200),z]};
function qmFahr(tx,ty,tz,v,dt,dr=2.600,frei){const Z=QMZ,w=atan2(tx-Z.x,tz-Z.z);if(!frei)Z.yaw+=clamp(adiff(w,Z.yaw),-dr*dt,dr*dt);Z.sp=lerp(Z.sp,v,min(1,dt*3));Z.x+=sin(Z.yaw)*Z.sp*dt;Z.z+=cos(Z.yaw)*Z.sp*dt;const y0=Z.y;Z.y+=clamp(ty-Z.y,-4.500*dt,4.500*dt);const f=qsY(Z.x,Z.z)+1.100;Z.y=clamp(Z.y,f,-.55);if(f>-1.200){const l=hypot(QMB[0]-Z.x,QMB[1]-Z.z);Z.x+=(QMB[0]-Z.x)/l*8*dt;Z.z+=(QMB[1]-Z.z)/l*8*dt}Z.pit=lerp(Z.pit,clamp((Z.y-y0)/max(.001,dt)*.1,-.5,.5),dt*5);return qmStoss(Z,1.300)}
const qmEnde=(cd,t)=>{QMZ.cd=now+cd;QMZ.miss=QMZ.hit=QMZ.T=0;P.qmKr=0;P.gej=0;qmSt('patr');if(t)toast(t)};
function qmStart(){const Z=QMZ;if(S.dk===13&&!drF()){qmSt('flucht');Z.T=0;qmSag('flucht');return}qmSt('warn');Z.T=Z.miss=Z.hit=0;Z.ma++;SFX.drmahn();qmSag('warn',2.600);toast(S.dk>13?'Herr Zins will dich retten!':Z.ma>1?Z.ma+'. Mahnung. Herr Zins kommt!':'Herr Zins kommt! Weg vom Maul. Telefonkabinen sind sicher.',1)}
/** Ein Treffer: Er zahlt */
function qmTreff(){const Z=QMZ;Z.ht=now;Z.hit++;inc('drzins');geld(2);gain(8);SFX.slap();SFX.drhai();setBebe(.2);puff(QX+Z.x,Z.y,Z.z,22,4,3,-2);const c=S.dk===13?drN():0;
 if(S.dk===13&&drF()){SFX.fanfare();confetti(P.x,P.y+1,P.z,60);qmEnde(60,DKA[13].f);sag_(qmZO,'Bezahlt! Alles bezahlt! Ich fühle mich so leicht!',4);return}
 if(S.dk!==13&&Z.hit>=3){geld(6);SFX.up();confetti(P.x,P.y+1,P.z,40);qmEnde(70,'Abgerechnet! Herr Zins zahlt 12 Stäbli und geht.');return}
 toast(c?'Rate '+c+' von 5':'2 Stäbli! Er flieht. Hinterher!',1);if(Z.st!=='flucht')qmSt('flucht');else Z.t=min(Z.t,12);qmSag('flucht')}
const qmNahZ=R=>{const Z=QMZ,x=P.x-QX,s=sin(Z.yaw),c=cos(Z.yaw),k=clamp((x-Z.x)*s+(P.z-Z.z)*c,-2.800,2.600);return hypot(x-Z.x-s*k,P.y-Z.y,P.z-Z.z-c*k)<R};
function qmHai(dt){const Z=QMZ,x=P.x-QX,z=P.z,nass=play&&P.mode===3&&qmIn(x,z),d=hypot(x-Z.x,P.y-Z.y,z-Z.z),kab=nass&&P.y<-7&&QMT.some(t=>hypot(t[0]-x,t[1]-z)<2.300),k=S.dk|0;Z.t+=dt;
 if(Z.st==='ritt'){if(P.mode!==98)qmEnde(45);else return}
 const jagt=!['patr','flucht'].includes(Z.st);if(jagt||Z.st==='flucht')Z.T+=dt;if(jagt){P.gej=now+.3;if(now>(Z.ti||0)){Z.ti=now+clamp(d/34,.09,.7);SFX.drrech()}if(now>(Z.sa||0)&&Z.st==='jagd'){Z.sa=now+5+Math.random()*4;qmSag('jagd')}}
 if(jagt&&!nass){Z.fo=(Z.fo||0)+dt;if(Z.fo>3.500){Z.fo=0;qmEnde(22,P.mode<2?'An Land gilt das Postgeheimnis. Er dreht ab.':'');return}}else Z.fo=0;
 if(jagt&&kab&&Z.st!=='wart'&&Z.st!=='fest'&&Z.st!=='mued'){qmSt('wart');SFX.glocke();sag_(qmZO,'Er telefoniert. Ich warte.',2.500)}
 if(jagt&&Z.T>55&&Z.st==='jagd'){qmEnde(35,'Feierabend. Herr Zins stempelt aus.');return}
 switch(Z.st){
  case'patr':{const[a,b,c]=qmBahn(ck()),l=hypot(a-Z.x,c-Z.z);if(l>70||!qDa(QMB[0],QMB[1],150)){Z.x=a;Z.y=b;Z.z=c;Z.yaw+=adiff(PI/2-(atan2(c-QMB[1]-3,a-QMB[0])+PI/2),Z.yaw)}else qmFahr(a,b,c,clamp(l*.8,3,8),dt);
   if(nass&&!kab&&now>Z.cd&&P.safe<now&&!SPR.l.length&&(P.qmKr?now>P.qmKr:d<(k>10&&k<14&&!drF()?200:48)&&(k>10&&!(k<14&&drF())||qmVoll()>=3)))qmStart();break}
  case'warn':qmFahr(x,P.y,z,1.500,dt,4);if(Z.t>2)qmSt('jagd');break;
  case'jagd':{if(SPR.l.length)break;const v=d>24?12:swimV()*[.93,1,1.080][min(2,Z.miss)];qmFahr(x,P.y+.2,z,v,dt,2.900);if(d<7&&now>Z.bt&&abs(adiff(atan2(x-Z.x,z-Z.z),Z.yaw))<.6){qmSt('hol');SFX.drhai();if((S.s.drbiss|0)<3)toast('Er holt aus. Zur Seite!',1)}break}
  case'hol':qmFahr(x+P.vx*.2,P.y+.2,z+P.vz*.2,2,dt,Z.t<.45?3.400:0);if(Z.t>.85){qmSt('biss');Z.sp=20;Z.by=P.y+P.vy*.2;SFX.whoosh()}break;
  case'biss':{const s=qmFahr(0,Z.by,0,20,dt,0,1);const hx=Z.x+sin(Z.yaw)*2.500,hz=Z.z+cos(Z.yaw)*2.500;if(nass&&!kab&&hypot(hx-x,Z.y-P.y,hz-z)<1.650&&P.safe<now){if(kugelAuf()){Z.miss=3;qmSt('fest');break}qmRein(1);break}
   if(s){Z.miss++;inc('drbiss');SFX.gong();setBebe(.35);puff(QX+hx,Z.y,hz,26,4,3,-2);qmSt('fest');qmSag('fest');toast('Er steckt im Felsen! Klapsen oder aufsitzen.',1);if(k===11&&drF())qmF11();break}
   if(Z.t>.7){Z.miss++;Z.bt=now+1.500;inc('drbiss');gain(6);SFX.chomp();const c=k===11?drN():0;if(k===11&&drF())qmF11();else toast(c?'Daneben! '+c+' von 4':pick(['Daneben! Er hat Wasser gebissen.','Knapp! Er schreibt es auf.','Vorbei. Plus Verzugszins.']),1);if(Z.miss>=3){qmSt('mued');qmSag('mued',3);setTimeout(()=>{if(QMZ.st==='mued')toast('Er ist ausser Atem. Jetzt klapsen oder aufsitzen!',1)},900)}else qmSt('jagd')}break}
  case'fest':Z.pit=.25;if(Z.t>6)Z.miss>=3?qmEnde(35,'Herr Zins hat sich befreit. Er sucht seine Brille.'):qmSt('jagd');break;
  case'mued':qmFahr(Z.x+sin(Z.yaw)*5,Z.y,Z.z+cos(Z.yaw)*5,.7,dt);if(Math.random()<.3)puff(QX+Z.x+sin(Z.yaw)*2.600,Z.y,Z.z+cos(Z.yaw)*2.600,2,.6,1,-3,2);if(Z.t>10)qmEnde(35,'Herr Zins geht. Er schreibt dir.');break;
  case'wart':{const t=QMT.reduce((a,b)=>hypot(b[0]-x,b[1]-z)<hypot(a[0]-x,a[1]-z)?b:a),a=now*.6;qmFahr(t[0]+cos(a)*7,qmHin(t)+2.500,t[1]+sin(a)*7,5,dt,4);if(!kab)qmSt('jagd');else if(Z.t>8){inc('drkabine');qmEnde(40,pick(['Besetzt. Herr Zins versucht es morgen wieder.','Du hast aufgelegt. Er auch.']))}break}
  case'flucht':{const l=hypot(Z.x-x,Z.z-z)||1,q=qBucht(Z.x,Z.z),r=sst(40,66,q)*2.400,pu=Z.t%9>6,ux=(Z.x-x)/l+(QMB[0]-Z.x)/60*r+.5*sin(now*.9),uz=(Z.z-z)/l+(QMB[1]-Z.z)/60*r+.5*cos(now*.7),n=d<26;qmFahr(Z.x+ux*10,clamp(-6+4*sin(now*.6),-12,-1.500),Z.z+uz*10,(n?swimV()*(pu?.45:.9):4)+(now-Z.ht<1.200?6:0),dt,3.200);if(pu&&Math.random()<.2)puff(QX+Z.x,Z.y+.6,Z.z,1,.5,1,-3,2);if(now>(Z.sa||0)&&n){Z.sa=now+5;qmSag('flucht')}if(k!==13&&(Z.t>26||!play)||k===13&&(drF()||!nass&&P.mode!==4&&d>60))qmEnde(k===13?3:40,k===13?'':'Weg ist er. Seine Quittung treibt noch.');break}}
}
const qmF11=()=>{SFX.fanfare();toast(DKA[11].f,1);qmEnde(45)};
QNETZ.push(()=>P.mode===98||QMZ.st!=='patr'?[r2(QMZ.x),r2(QMZ.y),r2(QMZ.z),r2(QMZ.yaw%TAU),{ritt:1,fest:2,mued:2,hol:3,biss:3}[QMZ.st]||4]:0);const qmNI=QNETZ.length-1;
QEV.qmk=(by,my,id)=>{if(id!==NET.me||!['jagd','warn','hol','biss'].includes(QMZ.st))return;qmSt('fest');SFX.slap();toast('Jemand hat Herrn Zins abgelenkt!',1)};
QEV.qmr=(by,my,id,dx,dz)=>{if(id===NET.me&&P.mode===3)hitMe(num(dx,-1,1),num(dz,-1,1),9,'Haifahrt')};
const qmFern=()=>{const L=[];for(const r of remotes.values()){if(r.weg)continue;const a=qNetz(r,qmNI);if(!Array.isArray(a))continue;L.push({id:r.id,x:num(a[0],-300,300),y:num(a[1],-25,8),z:num(a[2],-300,400),yaw:num(a[3],-9,9),s:num(a[4],0,4)|0,r})}return L};
function qmZeich(x,y,z,yaw,pit,o={}){const m=M4(x,y,z,0,yaw).multiply(M4(0,0,0,-pit,0,(o.roll||0)+.05*sin(now*2))),v=o.v??1,s=sin(now*(2+v*.7));qmPut('hb',m);qmPut('hk',m.clone().multiply(M4(0,-.22,1.750,.12+(o.maul||0)*.85)));qmPut('hs',m.clone().multiply(M4(0,.06,-2.400,0,s*.42)));if(o.kof!==0)qmPut('hc',m.clone().multiply(M4(1.650,-.62,-.05,.2*s,PI/2)));if((S.dk|0)>13)qmPut('ri',m.clone().multiply(M4(0,0,-1.500)));if(o.br)qmPut('hr',M4(x,y-.95,z,0,yaw))}
// ── Reiten ──
function qmAuf(){const Z=QMZ;qmSt('ritt');P.mode=98;P.qmR={t:0,vy:0};P.yaw=Z.yaw;P.x=QX+Z.x;P.z=Z.z;P.y=Z.y+.95;P.vx=P.vy=P.vz=0;P.gej=0;inc('drritt');gain(15);SFX.drhai();toast('Du reitest Herrn Zins! Jetzt frisst er für dich.',1);sag_(qmZO,'Das steht nicht im Vertrag!',2.500)}
function qmAb(h=9){const w=P.yaw;P.qmR=null;toAir(0);P.vy=h;P.vx=sin(w)*4;P.vz=cos(w)*4;P.y+=.4;P.safe=now+2;qmEnde(50);SFX.wupp()}
QMODI[98]=(dt,wx,wz,mv,wy)=>{const r=P.qmR,Z=QMZ;if(!r||Z.st!=='ritt'){P.mode=3;return}r.t+=dt;if(mv)P.yaw+=clamp(adiff(wy,P.yaw),-2.600*dt,2.600*dt);const v=mv?13:8,y=P.y-.95,o={x:P.x-QX+sin(P.yaw)*v*dt,y,z:P.z+cos(P.yaw)*v*dt};qmStoss(o,1.400);P.x=QX+o.x;P.z=o.z;
 if(y>-.45){r.vy-=16*dt;if(!r.o){r.o=1;if(r.vy>3){r.vy+=3.500;SFX.splash();puff(P.x,.1,P.z,30,5,5)}}}else{if(r.o&&r.vy<-3){SFX.splash();puff(P.x,.1,P.z,40,6,6);setBebe(.2)}r.o=0;r.vy=lerp(r.vy,I.dive?-7:I.jump?8.500:clamp(-1.300-y,-1,1)*(y>-1.600?1:0),min(1,dt*4))}
 const f=qsY(o.x,o.z);let Y=y+r.vy*dt;if(Y<f+1){Y=f+1;r.vy=max(0,r.vy)}P.y=Y+.95;P.sp=v;P.vx=sin(P.yaw)*v;P.vz=cos(P.yaw)*v;P.vy=r.vy;P.pitch=0;P.roll=0;P.air=maxAir();Object.assign(Z,{x:o.x,y:Y,z:o.z,yaw:P.yaw,pit:clamp(r.vy*.07,-.7,.7),sp:v});
 if(now>(r.w||0))for(const q of remotes.values())if(!q.weg&&q.mode===3&&hypot(q.x-P.x,q.y-P.y,q.z-P.z)<3){r.w=now+2;qAct('qmr',q.id,r2(sin(P.yaw)),r2(cos(P.yaw)));SFX.slap();gain(6)}
 if(f>-2.200||r.t>16&&!r.o){toast(f>-2.200?'Zu flach. Er setzt dich ab.':pick(['Abgeworfen. Die Fahrt kostete nichts. Er weint.','Ende der Fahrt. Bitte bewerten Sie Ihren Hai.']));qmAb(10)}};
QKAM[98]=()=>12;QKLM[98]=()=>{SFX.drhai();sag_(qmZO,pick(['Au! Schneller geht nicht!','Das ist ein Massanzug!']),1.500)};
// ── Hausbesuch (Ereignis 6): auf dem Rollbrett am Strand ──
const QMH={t:-9,g:-99};function qmLand(t){const q=t=>{const u=t<7?lerp(230,186,sst(0,7,t)):t>38?lerp(186,230,sst(38,45,t)):186+2.200*sin((t-7)*1.100)*sst(7,9,t)*(1-sst(36,38,t)),v=6+(t>7&&t<38?36*sin((t-7)/31*TAU):0);return qsXZ(u,v)},[x,z]=q(t),[a,b]=q(t+.05);return{x,z,y:max(-1.200,qsY(x,z))+1.180,yaw:t>44?QSW0:atan2(a-x,b-z),da:t>.5&&t<44.500}}
QEV.qmh=(by,my)=>{if(now-QMH.t<2.600)return;QMH.t=now;const e=qEreig(6);if(!e)return;const o=qmLand(e.t);sfxAt('slap',QX+o.x,o.z,50);sfxAt('boing',QX+o.x,o.z,50);puff(QX+o.x,o.y+.5,o.z,20,4,4);sag_({x:QX+o.x,y:o.y-.4,z:o.z},pick(['Ich drehe mich! Das ist unseriös!','Nicht vor der Kundschaft!','Hausfriedensbruch! Von mir!']),2.200);if(my){inc('drhaus');inc('drzins');geld(3);gain(10);toast('Drei Stäbli aus der Westentasche!',1)}};
function qmHaus(){const e=qEreig(6);if(!e)return;const o=qmLand(e.t);if(!o.da)return;const q=now-QMH.t,dr=q<2.500?q*11*(1-q/2.700):0;qmZeich(QX+o.x,o.y,o.z,o.yaw+dr,0,{br:o.y>.2,maul:q<2.500?.2:.5+.5*sin(now*5),v:5});if(now>(QMH.ti||0)&&qDa(o.x,o.z,70)){QMH.ti=now+.3;sfxAt('drrech',QX+o.x,o.z,60)}
 for(const p of QLEUT){if(!qlFrei(p)||p.k==='bade'||abs(p.y-o.y)>4)continue;const dx=p.x-QX-o.x,dz=p.z-o.z,l=hypot(dx,dz);if(l<2.500&&p.k!=='kind'&&p.k!=='burg'){qlFall(p,dx/l,dz/l,5);sfxAt('squawk',p.x,p.z,50);if(p.i%2)setTimeout(()=>{if(QLM)qSag(p,pick(['Ich zahle! Ich zahle ja!','Ein Hai! Mit Aktenkoffer!','Ich wohne gar nicht hier!']))},2600)}}
 if(play&&P.mode<2&&q>2.500&&P.safe<now&&!SPR.l.length&&hypot(P.x-QX-o.x,P.z-o.z)<2.300&&P.y<o.y+1.600&&P.y>o.y-3){if(kugelAuf())qAct('qmh');else qmRein(1)}}
// ───────── Im Hai ─────────
const QMAK=[[-10.500,3,PI/2],[-7,6.500,PI],[6.500,6.500,PI],[8,-6.500,0]],QMAT=['Akte «Insel»: ein Montagevertrag. Er liegt verkehrt herum.','Akte «Pinguin»: ein Foto von dir. Von hinten. Beim Fischklauen.','Akte «Kurt»: 41 Rechnungen für Rettungen an Land. Alle an den Hai.','Akte «Geheim»: das Rezept für Magenbrot.'];
let qmWeg=0;
/** Verschluckt. v: ohne eigenen Wunsch, dann ist der Fang weg */
function qmRein(v){if(qmWeg>now)return;qmWeg=now+2;const n=qmVoll();SFX.chomp();setBebe(.6);inc('drbauch');P.safe=now+4;P.gej=0;fade(()=>{P.kd=0;P.rl=null;P.mode=0;P.x=QX+QMX+5.500;P.y=QMY+.1;P.z=0;P.vx=P.vy=P.vz=0;P.pitch=P.roll=0;P.yaw=-PI/2;P.air=maxAir();P.safe=now+2;wKam(-PI/2,.22);if(v&&n)P.qmS=null;const kr=P.qmKr;qmEnde(45);
 toast(S.dk>13?'Gerettet! Du sitzt jetzt im Rettungsraum.':'Verschluckt! Bitte eine Nummer ziehen.',1);setTimeout(()=>{if(!qmZu())return;toast(S.dk===12&&!drF()?'Die vier Aktenschränke öffnen. Hinaus über das Zäpfchen.':v&&n?'Dein Fang wurde gepfändet. Hinaus geht es über das Zäpfchen.':kr?'Der Kredit ist verrechnet. Hinaus geht es über das Zäpfchen.':'Vorne hängt ein Zäpfchen. Es sieht kitzlig aus.')},2600)})}
function qmRaus(){if(qmWeg>now)return;qmWeg=now+3;QMI.zt=now;SFX.drnies();setBebe(.3);inc('drnies');toast('Ha… Haa…',1);setTimeout(()=>{if(!qmZu())return;fade(()=>{const[x,z]=qsXZ(216,-6);P.x=QX+x;P.z=z;P.y=1.200;toAir(0);P.vy=15;P.vx=-QSNX*11;P.vz=-QSNZ*11;P.yaw=QSW0+PI;P.safe=now+4;wKam(QSW0+PI,.3);setBebe(.5);SFX.splash();puff(P.x,.3,P.z,50,7,9);toast(pick(['Gesundheit! Bis zum Strand geniest.','Hatschi. Sie wurden entlassen.','Ausgecheckt. Leicht feucht.']),1);QMZ.cd=now+30})},800)}
function qmAkte(i){SFX.klopf();SFX.blaett();puff(P.x+sin(P.yaw)*.6,P.y+1.400,P.z+cos(P.yaw)*.6,6,1,2);const m=P.qmA|0;if(S.dk===12&&!drF()&&!(m>>i&1)){P.qmA=m|1<<i;inc('drakte');gain(15);toast(QMAT[i]);const n=drN();setTimeout(()=>{if(n>=4){SFX.fanfare();toast(DKA[12].f,1)}else toast('Akte '+n+' von 4',1)},1500);return}toast(m>>i&1||S.dk>12?QMAT[i]:pick(['Abgelegt unter «Beine».','Leer. Nur eine Gräte und ein Knopf.','Ein Formular. Es ist angebissen.']))}
QCTX.unshift((x,z)=>{if(P.mode===98)return{l:'Absteigen',k:'qmx',f:()=>qmAb()};
 if(qmZu()){if(P.mode>1)return null;for(const[i,[a,b,w]]of QMAK.entries())if(hypot(a+sin(w)*.9-x+QMX,b+cos(w)*.9-z)<1.500)return{l:'Akte ziehen',k:'qma'+i,f:()=>qmAkte(i)};if(hypot(x-QMX-8.800,z)<2.200)return{l:'Zäpfchen kitzeln',k:'qmz',f:qmRaus};if(hypot(x-QMX+2.500,z-5)<1.800)return{l:'An die Scheibe klopfen',k:'qmq',f:()=>{SFX.klopf();toast(pick(['Im Hai hat es ein Aquarium. Darin ist ein Hai. Darin sitzt jemand.','Der kleine Hai trägt auch Krawatte.']))}};return null}
 if(P.mode<2&&hypot(x-QMN[0],z-QMN[1])<3.200&&qmVoll()&&(S.dk|0)!==9)return{l:'Fang verkaufen',k:'qmv',f:qmVerk};
 if(P.mode!==3)return null;const Z=QMZ;if((Z.st==='mued'||Z.st==='fest')&&qmNahZ(4.200))return{l:'Aufsitzen',k:'qmr',f:qmAuf};
 if(Z.st==='patr'&&qmNahZ(6)&&now>(P.qmKT||0)&&(S.dk|0)<13)return S.dk===12&&!drF()?{l:'Nach den Akten fragen',k:'qms',f:()=>{sag_(qmZO,'Die Akten? Kommen Sie herein.',2);setTimeout(()=>qmRein(),700)}}:{l:'Kredit aufnehmen',k:'qmc',f:()=>{P.qmKT=now+60;P.qmKr=now+7;geld(8);inc('drkredit');SFX.blaett();sag_(qmZO,'Acht Stäbli. Rückzahlbar in sieben Sekunden.',3);toast('Kredit erhalten. Die Frist läuft schon.',1)}};
 for(const t of QMT)if(hypot(t[0]-x,t[1]-z)<2&&P.y<-7)return{l:'Telefonieren',k:'qmt',f:()=>{SFX.klick();toast(pick(['«Hier ist die Zeitansage. Es ist nass.»','«Kurt Welle am Apparat. Wo stehen Sie? Im Wasser? Kein Anschluss.»','«Bitte legen Sie auf, damit andere sich verstecken können.»','«Pizzeria Riff. Wir liefern nur trocken.»']))}};
 return null});
function qmVerk(){const s=qmSack(),n=qmVoll(),g=s.reduce((a,b,i)=>a+b*QMPR[i],0)+(s[1]>>1)*3;P.qmS=null;geld(g);gain(n*4);inc('drmarkt',n);SFX.up();const o=QLEUT.find(o=>o.k==='Nell');toast(n+' Stück verkauft: '+g+' Stäbli',1);if(o)qSag(o,s[4]?'Ein Goldbarsch! Mit Hut!':s[1]?'Stiefel laufen gut.':'Der schaut mich noch an. Frisch!')}
QKLAPS.unshift((x,z)=>{if(qmZu()){if(hypot(x-QMX-8.800,z)<2.700){qmRaus();return true}for(const[i,[a,b]]of QMAK.entries())if(hypot(a-x+QMX,b-z)<2&&qBlick(a+QMX,b)){qmAkte(i);return true}return false}
 {const e=qEreig(6);if(e&&P.mode<2){const o=qmLand(e.t);if(o.da&&hypot(o.x-x,o.z-z)<3.900&&now-QMH.t>2.600){qAct('qmh');return true}}}
 if(P.mode!==3)return false;const Z=QMZ;if(qmNahZ(3.300)&&now-Z.ht>.7){if(['mued','fest','flucht'].includes(Z.st)){qmTreff();return true}if(Z.st==='patr'||Z.st==='jagd'||Z.st==='warn'){Z.ht=now;SFX.slap();SFX.boing();sag_(qmZO,pick(['Das erhöht den Zins!','Tätlicher Angriff. Fünf Prozent.','Au. Notiert.']),2);if(Z.st==='patr'&&now>Z.cd-30){Z.cd=0;P.qmKr=now}return true}}
 for(const q of qmFern())if(q.s>2&&hypot(q.x-x,q.y-P.y,q.z-z)<4){qAct('qmk',q.id);inc('drhilf');gain(12);SFX.slap();toast('Abgelenkt! Er steckt im Kundengespräch.',1);return true}return false});
QTREF.push(n=>{const Z=QMZ;if(['mued','fest','flucht'].includes(Z.st))n({x:QX+Z.x,y:Z.y,z:Z.z,i:'zins'},()=>{if(now-Z.ht>.7)qmTreff()})});
// ───────── Gespräche ─────────
QREDE.Nell=()=>{const n=S.dk|0;if(drRede(10)){P.qmF8=0;return true}if(n<9)return false;rede('Nell Netz',n===10?drF()?['Acht! Und einer trägt Hut. Ich wusste, dass da unten etwas los ist.','Frau Soll am Riff hat nach Ihnen gefragt. Mit Durchschlag. Das ist nie gut.']:rk('fed')?['Noch '+(8-drN())+'. Hinschwimmen reicht. Klapsen gibt Schub.','Der Tintenfisch schummelt. Den Kugelfisch müssen Sie überraschen. Der Goldbarsch wird irgendwann müde.']:['Ohne Federkleid erfrieren Sie dort draussen. Das lernt man im Skilltree.']:[pick(QSA.Nell[0])]);return true};
QREDE.Soll=()=>{const n=S.dk|0;if(n===10&&drRede(11)||n===11&&drRede(12)||n===12&&drRede(13)){P.qmA=0;QMZ.cd=now+4;return true}rede('Frau Soll',n===11?['Noch '+(4-drN())+' Bissen. Er holt aus, dann schnappt er. Dazwischen haben Sie Zeit für Panik.','Hinter einem Felsen beisst er sich die Zähne aus.']:n===12?drF()?['Der Vertrag! Geben Sie her!']:['Die Akten sind in Herrn Zins. Fragen Sie ihn. Oder schwimmen Sie langsam.']:n===13&&!drF()?['Er schuldet Ihnen fünf Raten. Wir rechnen in Klapsen.']:n>13?['Seit Herr Zins Leute rettet, sind die Mahnungen freundlicher. Er bringt sie persönlich.']:[pick(QSA.Soll[0])]);return true};
{const f=QREDE.Kurt;QREDE.Kurt=o=>{if(S.dk===13&&drRede(14))return true;if(S.dk>13&&Math.random()<.6){rede('Kurt Welle',[pick(['Mein Kollege Zins hat heute zwölf Menschen gerettet. Neun wollten schnorcheln.','Er rettet im Wasser, ich an Land. Niemand entkommt uns.','Er sitzt gern im Pausenraum. Das ist er selbst.'])]);return true}return f(o)}}
qWart.push(()=>S.dk===9?'Nell':null,()=>S.dk>9&&S.dk<13&&drF()?'Soll':null,()=>S.dk===13&&drF()?'Kurt':null);
QZIEL.push(dot=>{const n=S.dk|0,f=drF(),r=6+sin(now*5),Z=QMZ,da=play&&qmIn(P.x-QX,P.z);if(n===9)dot(QX+QMN[0],QMN[1],'#ffc22e',r,'#fff');else if(n>9&&n<13&&f)dot(QX+QMK[0],QMK[1],'#ffc22e',r,'#fff');else if(n===10)dot(QX+QMB[0]-12,QMB[1]-20,'#ffc22e',r,'#fff');else if(n===13&&f&&qsKu)dot(qsKu.x,qsKu.z,'#ffc22e',r,'#fff');if(da||n>10&&n<14&&!f)dot(QX+Z.x,Z.z,'#2a3050',n>10&&n<14&&!f?r:5,Z.st==='patr'?'#ffc22e':'#ff2d4a');if(da){for(const t of QMT)dot(QX+t[0],t[1],'#d8322f',4,'#fff');for(const o of QMP)if(!(o.weg>now))dot(QX+o.x,o.z,o.k===4?'#ffcf3a':'#bfe8ff',2.500)}});
// ───────── Takt ─────────
let qmRum=0,qmWs=0;
QTAKT.push(dt=>{if(!QMI.hb)return;for(const k in QMI)if(QMI[k]?.max_)QMI[k].n_=0;const x=P.x-QX,z=P.z,drin=play&&qmZu(),da=!drin&&qDa(QMB[0],QMB[1],175);
 if(play&&P.mode===3){const o={x,y:P.y,z};if(qmStoss(o,.5)){P.x=QX+o.x;P.z=o.z}const lu=hypot(x-QMK[0],z-QMK[1]-3)<7&&P.y<-7||QMT.some(t=>hypot(t[0]-x,t[1]-z)<2.300)&&P.y<qmHin(QMT[0])+6;if(lu)P.air=min(maxAir(),P.air+dt*14)}
 qmHai(dt);if(da){qmBeute(dt);qmZug();const Z=QMZ,m=Z.st==='hol'?min(1,Z.t*2.500):Z.st==='biss'?1:Z.st==='mued'?.4+.3*sin(now*6):Z.st==='fest'?0:.08;qmZeich(QX+Z.x,Z.y,Z.z,Z.yaw+(Z.st==='fest'?.14*sin(now*19):0),Z.pit,{maul:m,v:Z.sp,roll:Z.st==='mued'?.4:0,kof:Z.st==='flucht'||Z.st==='ritt'?0:1});
  for(const q of qmFern()){const r=q.s===1&&q.r.mode===98?q.r:null;qmZeich(r?r.x:QX+q.x,r?r.y-.95:q.y,r?r.z:q.z,r?r.yaw:q.yaw,0,{maul:q.s===3?1:.1,v:9})}
  if(Math.random()<.25){const t=pick(QMT);puff(QX+t[0]+rnd(-.5,.5),qmHin(t)+3.900,t[1]+rnd(-.5,.5),1,.3,1.500,-3,3)}
  if(play&&P.mode===3&&now>qmWs){qmWs=now+6+Math.random()*5;const L=QLEUT.filter(o=>['tauch','foto','mess','schlange','bade'].includes(o.k)&&hypot(o.x-P.x,o.z-P.z)<16&&qlFrei(o));if(L.length){const o=pick(L);qSag(o,pick(QSA[o.k][0]))}}}
 qmHaus();for(const o of QLEUT)if(o.k==='bade')o.sy=-1.150+.1*sin(now*1.300+o.i);else if(QMTI_.has(o.k))o.aus=cam.position.y>0&&(o.x-cam.position.x)**2+(o.z-cam.position.z)**2>1600;
 if(qmWand)qmWand.visible=cam.position.y<0;if(qmZap)qmZap.rotation.set(0,0,.12*sin(now*1.700)+(now-(QMI.zt||-9)<1.500?.7*sin(now*30):0));
 if(drin){if(P.y<QMY-3){P.x=QX+QMX+4;P.y=QMY+.1;P.z=0;P.mode=0;P.vy=0}if(now>qmRum){if(qmRum){setBebe(.3);SFX.blub();SFX.drhai();const L=QLEUT.filter(o=>o.k==='warte'&&qlFrei(o));if(L.length)qSag(pick(L),pick(['Er isst. Bitte anschnallen.','Kurve! Er nimmt immer die Kurven so!','Das war eine Sardine. Oder ein Kunde.','Er lacht. Selten.']));if(Math.random()<.5&&P.mode===0){P.vx+=rnd(-4,4);P.vz+=rnd(-4,4)}}qmRum=now+16+Math.random()*8}}else qmRum=0;
 for(const k in QMI){const o=QMI[k];if(!o?.max_)continue;o.count=o.n_;o.visible=o.n_>0;if(o.n_)o.instanceMatrix.needsUpdate=true}});
QWEG_.push(()=>{for(const k in QMI)delete QMI[k];qmZap=qmWand=null;QMWE.clear();QMTI.length=0;P.gej=0;P.qmKr=0;if(P.mode===98)P.mode=0;P.qmR=null;QMZ.st='patr'});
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
QMODI[86]=(dt,wx,wz,mv,wy)=>{P.kz=now+.1;const x0=P.x,z0=P.z,v=(3.700+stage()*.35)*(1+attr('wat')*.06)*boost()*mv;P.vx=lerp(P.vx,wx*v,1-exp(-dt*9));P.vz=lerp(P.vz,wz*v,1-exp(-dt*9));if(mv)P.yaw+=adiff(wy,P.yaw)*min(1,dt*10);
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
 if(qNah(-53.300,-46.700,QDE.y0)<1.700&&!(P.spT>now))return{l:'Holundersprudel (2 Stäbli)',f:()=>{if((CY().g|0)<2){SFX.no();toast('Uschi schenkt auch nach oben nichts.');return}geld(-2);P.spT=now+5;S.en=min(magen(),S.en+30);SFX.eat();inc('drsprudel');toast(pick(['Der Sprudel trinkt sich von selbst. Hinauf.','Prickelt bis in die Flossen.','Ein Schluck, und der Boden ruft.']));setTimeout(()=>{if(P.mode===86){SFX.hicks?.();P.vy=-10.500;P.y-=.05;puff(P.x,P.y-.4,P.z,16,2,2)}},1100)}};
 if(qNah(QMUS[0],QMUS[1]-1.200,QDE.y0)<1.500)return{l:'Musik an',f:()=>qAct('qkm')};
 if(qNah(...QTEI,QDE.y0)<3)return{l:'Ins Wasser fassen',f:()=>{if(P.teT>now){toast('Der Fisch schaut dich an. Von oben herab.');return}P.teT=now+30;SFX.splash();inc('drteich');if((S.fi|0)<capFi()){S.fi=(S.fi|0)+1;klSpeich();toast('Ein Fisch! Er fällt dir entgegen.')}else toast('Nass. Der Teich tropft nach oben zurück.')}};
 if(hypot(x-QDE.lx,z-QDE.lz)<QDE.lr+2.300)return{l:'Hineinrufen',f:()=>{SFX.juhu();setTimeout(()=>{SFX.murmel();toast(pick(['Das Echo antwortet: «Wir haben geschlossen.»','Es ruft zurück. Mit einer anderen Stimme.','Echo: «… drunten … runten … unten … Sie sind falsch verbunden.»']))},900)}};
 return null});
QCTX.push(()=>P.mode<2&&P.y>QWO.y-1&&qNah(QWO.x,QWO.z,QWO.y)<QWO.r?{l:'Im Verlorenen wühlen',f:()=>{if(P.wuT>now){toast('Nur Wolke. Fühlt sich an wie Montag.');return}P.wuT=now+20;SFX.blaett();inc('drfund');const i=Math.random()*4|0;if(!i)geld(4);if(i===1)S.en=min(magen(),S.en+20);toast(['Vier Stäbli Trinkgeld. Von Uschi?','Ein halbes Sandwich. Noch in der Luft frisch.','Eine Socke. Nur eine. Hier sind also alle.','Ein Brief: «Lieber Rolf, bitte hör auf.»'][i])}}:null);
QEV.qkm=()=>{qkMuT=now;if(P.y>12&&hypot(P.x-QX-QMUS[0],P.z-QMUS[1])<40){for(let i=0;i<16;i++)tone([262,330,392,330,294,349,440,349][i%8]*(i>7?1.500:1),0,.16,.18,'square',i*.2,.005);inc('drtanz')}};
QTAKT.push(()=>{const t=now-qkMuT<5;for(const o of QLEUT)if(o.k==='gast'||o.k==='gast2')o.haltung=t?{up:1,ess:0,lach:0,hark:0}:null;if(t)for(const o of QLEUT)if(o.k==='gast'&&Math.random()<.03)puff(o.x,o.y-2.200,o.z,2,1,1)});

// Kapitel 3 bis 5 melden hier, dass sie fertig sind. Die andern machen es dort, wo man sie spielt
let qkFe=0;QTAKT.push(()=>{const n=S.dk|0;if(n<3||n>5){qkFe=0;return}if(!drF())qkFe=n;else if(qkFe===n){qkFe=0;setTimeout(()=>{if((S.dk|0)===n&&QLM){SFX.fanfare();toast(DKA[n].f,1)}},1400)}});
// Kapitel 3 auf der Karte: unten die Kippstellen, oben die Türen, danach Uschis Pub
QZIEL.push(dot=>{if((S.dk|0)!==3)return;const r=5+sin(now*5);if(drF())dot(QX+QPUB[0],QPUB[1],'#ffc22e',r,'#fff');else if(P.mode===87)QTUER.forEach(([a,b],i)=>{if(!qkTu.has(i))dot(QX+a,b,'#ffc22e',3.500,'#fff')});else for(const[a,b]of QKIP)dot(QX+a,b,'#ffc22e',4,'#fff')});
// ───────── Was das Spiel vom Weltteil sieht ─────────
function*qkBau(g){const y=function*(it,a,b){for(let r=it.next();!r.done;r=it.next())yield a+(b-a)*(r.value||0)};
 qMat();yield*y(qLand(g),0,.25);yield*y(qPflanzen(g),.25,.35);yield*y(qAtlas(),.35,.42);
 for(let i=0;i<QBAU.length;i++)yield*y(QBAU[i](g),.42+.56*i/QBAU.length,.42+.56*(i+1)/QBAU.length);
 const q=qAlt();yield .99;const m=new T.Mesh(q,qAtMat(1));m.receiveShadow=true;g.add(m);yield 1;
}
const qErst=(L,...a)=>{for(const f of L){const r=f(...a);if(r)return r}return null};
const WELTTEIL={w:468,rand:233,grenze:qmGrenze,qEvTest,QLEUT,QTI,qTest:{get QDN(){return QDN},get QVD(){return QVD}},ufer:[QX,222,PI],H:qHoch,gl:qBoden_,bau:qkBau,text:()=>drText(),
 schwer:()=>qEreig(1)?.3:1,
 takt(dt){for(const f of QTAKT)f(dt)},ctx:()=>P.mode<2||P.mode===86||QCTX.immer?.[P.mode]?qErst(QCTX,P.x-QX,P.z):null,
 klaps:()=>!!qErst(QKLAPS,P.x-QX,P.z),klapsM(){if(P.slapCd>0)return;P.slapCd=.3;P.slaps++;if(avatar)avatar.u.slap=.3;SFX.swing();QKLM[P.mode]?.()},
 modi(dt,wx,wz,mv,wy){const f=QMODI[P.mode];if(f)f(dt,wx,wz,mv,wy);else P.mode=0},kam:()=>QKAM[P.mode]?.()||7,
 ereignis([k,...a],by){QEV[k]?.(by,by===NET.me,...a)},netz:()=>['drunten',...QNETZ.map(f=>f()||0)],ziele(dot){for(const f of QZIEL)f(dot)},
 treffer(l,x,y,z,R){const n=(o,hit)=>{const d=hypot(o.x-x,o.z-z);if(d<R&&abs(o.y-y)<3.500)l.push({o,x:o.x,y:o.y,z:o.z,d,hit})};for(const f of QTREF)f(n,x,y,z,R)},
 ankunft(){weltUfer();for(const f of QANK)f()},weg(){for(const f of QWEG_)f();qAt.k=qAt.x=qAt.m=null;qM=qLM=null}};
export default WELTTEIL;
