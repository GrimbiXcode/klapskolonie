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
