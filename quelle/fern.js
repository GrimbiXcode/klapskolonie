// ═════════ Fernflug ab Gate 2: Kabine, Pass mit Stempeln, Kapitel von Tokoro, Fähigkeiten des Astes «Tokoro» ═════════
// Die Kabine gehört zum Spiel und nicht zum Weltteil, weil sie läuft, während das Ziel lädt. Sie liegt weit draussen (x > KABA) und
// antwortet auf dieselben Fragen wie ein Weltteil (KAB, siehe fernO in b.js). Modi: 71 schweben, 73 Servierwagen, 74 Sitzplatz
{const b=BR.length;Object.assign(SK,{
 quell:{b,n:'Quell\u00adkörper',m:3,g:'M12 3a3 3 0 0 1 0 6 3 3 0 0 1 0-6zM7 21c-1-7 1-11 5-11s6 4 5 11zM3 9L1 7M21 9l2-2M3 14H0M21 14h3'},
 puenk:{b,n:'Pünkt\u00adlich',m:2,g:'M12 4a9 9 0 1 0 .1 0zM12 8v5l4 2M9 1h6'},
 kauto:{b,n:'Kleiner Automat',m:2,g:'M6 2h12v20H6zM8.500 5h7v7h-7zM8.500 16h7v3h-7zM8.500 8.500h7'}})}
BR.push('Tokoro');ORTZ.tokoro='M4 9h16M6 4h12M7 4v16M17 4v16M12 4v5';
SK.quell.o=SK.puenk.o=SK.kauto.o='tokoro';SK.quell.q=()=>S.s.jkbad||0;SK.puenk.q=()=>S.s.jkrohr||S.s.jkspaet||0;SK.kauto.q=()=>S.s.jkauto||0;
Object.assign(LBT,{feein:'Abfliegen',feheim:'Heimfliegen',fesitz:'Hinsetzen',feschl:'Schlafen',fewag:'Auf den Wagen',fecock:'Sind wir schon da?',feklo:'Anklopfen',fetom:'Tomatensaft nehmen',festeh:'Aufstehen'});
Object.assign(SFX,{
 automat:()=>{tone(180,90,.1,.3,'square');for(let i=0;i<4;i++)tone(900-i*120,700-i*110,.05,.16,'square',.12+i*.07,.003);hiss(400,.12,.6,1,200,.42)},
 stemp:()=>{hiss(300,.09,.9,1,120);tone(120,60,.12,.5,'triangle',0,.002);hiss(2400,.05,.3,2,1200,.16)},
 wachs:()=>{tone(180,520,.5,.3,'sine',0,.02);tone(240,760,.45,.16,'triangle',.05,.02)},
 schrumpf:()=>{tone(620,150,.35,.3,'sine',0,.01);tone(1400,900,.06,.2,'sine',.34,.002)},
 dose_:()=>{hiss(3600,.18,.3,1,900);tone(1100,1500,.05,.12,'square',.04)},
 wupp:()=>{tone(90,240,.4,.35,'sine',0,.06);hiss(500,.5,.25,.7,1200,0,.1)}});
SHARED.add(WEAR[26]=merge([ // Bademantel mit Tuch auf dem Kopf
 [LOFT([[.02,1.08,.98,.02],[.2,1.12,1,.02],[.5,1.02,.94,.02],[.78,.84,.8,.01],[.96,.66,.62,0]],26).rotateX(-PI/2),p=>{const a=atan2(p.x,p.z);return abs(a)<.16||p.y>.88?'#f6f2e8':floor((p.y+a*.12)*9)%2?'#2f5fa8':'#dfe9f6'}],
 [new T.TorusGeometry(.5,.05,8,30),'#d8322f',M4(0,.48,.02,PI/2,0,0,1.06,1,1)],[RBX(.1,.3,.05),'#d8322f',M4(.2,.33,.51,-.12,0,.2)],[RBX(.42,.07,.32),'#fff',M4(0,1.38,-.02)],[RBX(.42,.02,.1),'#e8364f',M4(0,1.42,-.02)]]));
const KABA=8000,KABX=8400,KABY=200,KABL=14,KABB=4.9,FEW=12;                 // FEW: Dauer des Starts
const inKab=x=>x>KABA;

// ───────── Viele Menschen in wenigen Zeichenaufrufen ─────────
// V: Trachten {b,a,l,l1,l2,f}. f ist die grobe Fassung für die Ferne. Pro Bild: neu(), dann put(…) für jeden, dann fertig()
const mGrob=(C,B,h=HAUT[0],H_=HAAR[0])=>merge([[cyl(.24,.27,.8,7),C,M4(0,1.080,0,0,0,0,1.1,1,.85)],[new T.IcosahedronGeometry(.24,1),p=>p.y>1.84||p.z<-.06?H_:h,M4(0,1.77,0)],...[-1,1].flatMap(s=>[[cyl(.08,.1,.7,5),B,M4(s*.125,.34,0)],[cyl(.07,.06,.55,5),C,M4(s*.32,1.1,0,0,0,s*.14)]])]);
function menge(g,V,n,m=HFM){
 const mk=(q,k)=>{const o=new T.InstancedMesh(q,m,k);o.frustumCulled=false;o.castShadow=true;o.receiveShadow=true;o.count=0;g.add(o);return o},L=V.map(v=>({b:mk(v.b,n),a:mk(v.a,n*2),l:mk(v.l,n*2),l1:mk(v.l1,n*2),l2:mk(v.l2,n*2),f:mk(v.f,n),nb:0,ns:0,nt:0,nf:0}));
 const W=new T.Matrix4(),A=new T.Matrix4(),B_=new T.Matrix4();
 return{L,neu(){for(const q of L)q.nb=q.ns=q.nt=q.nf=0},
  /** o: {x,y,z,yaw,ph,sp,sc}, w: Haltung wie bei rigP, dazu m für freie Drehung und bow für die Verbeugung aus der Hüfte */
  put(v,o,w={}){const q=L[v%L.length],i=o.ph||0,t=now,k=min(1,(o.sp||0)/2),s=sin(t*3*max(.7,o.sp||0)+i),d=(o.x-cam.position.x)**2+(o.z-cam.position.z)**2,sc=o.sc||1;if(d>32400||q.nb>=n)return;
   let y=abs(s)*.07*k,rx=k*.12,rz=0,a0=-s*.9*k-.05,a1=s*.9*k-.05,z0=.13+.05*sin(t*1.7+i),z1=-z0,l0=s*k,l1=-l0;
   if(w.sit){y=-.22+(w.uh||0);rx=0;l0=-1.28;l1=-1.24}if(w.up){a0=-2.8+sin(t*11+i)*.25;a1=-2.8-sin(t*11+i)*.25}if(w.wink){a1=-2.7;z1=-.35+.4*sin(t*9+i)}if(w.schieb){a0=a1=-1.500;rx=.3}if(w.ess){a1=-2.150+.2*sin(t*3+i);z1=.35}
   if(w.zeig){a1=-1.5;z1=-.1}if(w.buch){a0=a1=-1.150;z0=-.3;z1=.3}if(w.tuck){a0=a1=-.8-.25*sin(t*4+i)}if(w.hark){a0=-1+.3*sin(t*2);a1=-1.1+.3*sin(t*2);rx=.2}if(w.lie){rx=-PI/2;y=.22}if(w.panik){a0=-2.900;a1=-2.700;z0=.5+.4*sin(t*17+i);z1=-z0}if(w.lach){rx=.25+.18*sin(t*15+i);a0=a1=-.8;z0=-.5;z1=.5}
   W.copy(M4(o.x,o.y+(w.gy||0),o.z,0,o.yaw||0,0,sc));if(w.m)W.multiply(w.m);W.multiply(M4(0,y,0,rx,0,rz));
   if(d>576&&!w.sit){if(q.nf<n)q.f.setMatrixAt(q.nf++,W);return}
   const U=w.bow?B_.copy(W).multiply(M4(0,.72,0,w.bow)).multiply(M4(0,-.72,0)):W;q.b.setMatrixAt(q.nb,U);q.a.setMatrixAt(q.nb*2,A.copy(U).multiply(M4(.3,1.370,0,a0,0,z0)));q.a.setMatrixAt(q.nb*2+1,A.copy(U).multiply(M4(-.3,1.370,0,a1,0,z1)));q.nb++;
   for(const[e,r]of[[1,l0],[-1,l1]]){A.copy(W).multiply(M4(e*.125,.68,0,r));if(w.sit){q.l1.setMatrixAt(q.ns,A);q.l2.setMatrixAt(q.ns++,A.multiply(M4(0,-.34,0,1.26+.1*sin(t*1.3+i+e))))}else q.l.setMatrixAt(q.nt++,A)}},
  fertig(){for(const q of L)for(const[o,c]of[[q.b,q.nb],[q.a,q.nb*2],[q.l,q.nt],[q.l1,q.ns],[q.l2,q.ns],[q.f,q.nf]]){o.count=c;o.visible=c>0;if(c)o.instanceMatrix.needsUpdate=true}}}}

// ───────── Das Flugzeug: KA 7, mit Rädern UND Schwimmern, man weiss ja nie ─────────
const FESG=merge([...[-1,1].flatMap(s=>[[LOFT([[-5,.3,.3,.4],[-3.5,1.1,.9,.3],[2,1.200,1,.28],[4.600,.8,.7,.5],[5.600,.1,.1,.8]],16),'#ffc22e',M4(s*2.7,-.3,0)],...[-2.4,1.6].map(z=>[RBX(.18,2.400,.3),'#8f99b3',M4(s*2.45,.95,z,0,0,s*.24)])])]);
SHARED.add(FESG);
const feJet=()=>{const g=flJet('KLAPS AIR',1);g.removeFromParent();g.add(mesh(FESG,SHINY));const d=mesh(FEDG,SHINY);g.add(d);return g},
 FEDG=merge([[LOFT([[-8.6,2.6,.5,2.75,3],[-5,3.05,1.500,3.250,3],[5,3.05,1.500,3.250,3],[6.7,2.7,.9,2.95,3]],22),p=>p.y>3.55?'#d8322f':'#f4f6fa'],...[-1,1].flatMap(s=>Array.from({length:9},(_,i)=>[RBX(.06,.34,.5),'#26303f',M4(s*1.500,3.150,-5+i*1.1,0,0,s*.06)]))]);
SHARED.add(FEDG);
const FEJ=feJet();scene.add(FEJ);const FEA=[-526,700],FEG=[-363,700],FEF={t:0,d:20,hin:0,z:0},FEL={t:-99};
// Lage am Flughafen: wartet im Wasser an der Slipanlage, holt am Gate ab und startet wieder übers Meer
function feJetLage(){const c=ck()-FEF.t,l=now-FEL.t,y=x=>max(.55,HFl(x,700)+.62);let x=FEA[0],w=PI/2,h=null,v=0,p=0;
 if(l<11){const k=1-(1-l/11)**2;x=lerp(-1150,FEA[0],k);h=max(.55,lerp(95,.55,min(1,l/8.500)));p=l<8.500?.06:0;v=30*(1-k)}
 else if(FEF.hin>0&&c>=0&&c<FEF.d+FEW+8){if(c<6){const k=sst(0,6,c);x=lerp(FEA[0],FEG[0],k);v=26}else if(c<FEF.d){x=FEG[0]}else{const e=c-FEF.d;w=-PI/2;if(e<5){x=lerp(FEG[0],FEA[0],sst(0,5,e));v=30}else{const q=e-5;x=FEA[0]-q*q*2.800;h=max(.55,(q-4)**2*sign(q-4)*.55);p=q>4?-.16:0;v=40}}}
 return{x,y:h??y(x),z:700,w,p,v}}

// ───────── Kabine ─────────
// Sitze: 14 Reihen, zwei Gänge. Bug ist +z. Reisende sitzen fest auf ihren Plätzen
const KAR=i=>-9.750+i*1.5,KAC=[-4.250,-3.350,-.9,0,.9,3.350,4.250],KAG=2.120,KP_=[],KFR=[],KDI=[];
{const r=rng(707),da=new Set();while(KP_.length<30){const i=r()*14|0,c=r()*7|0,k=i*7+c;if(da.has(k)||i===13&&c>4)continue;da.add(k);KP_.push({i:KP_.length,r:i,c,v:KP_.length%5,ph:r()*9,x:KAC[c],z:KAR(i),fl:-99,dx:0,dz:0,weg:0})}
 // Freie Plätze neben jemandem: dort gibt es Krieg um die Lehne
 for(const p of KP_)for(const d of[-1,1]){const c=p.c+d;if(c<0||c>6||(p.c<2)!==(c<2)||(p.c>4)!==(c>4)||da.has(p.r*7+c)||KFR.some(f=>f.r===p.r&&f.c===c))continue;KFR.push({r:p.r,c,x:KAC[c],z:KAR(p.r),n:p.i})}
 for(let i=0;i<44;i++){const p=KP_[i%30],a=i%4;KDI.push({a,x:p.x+(r()-.5)*.4,y:a===3?2.62:a===2?.62:.92,z:p.z+(a===3?(r()-.5):.42),ph:r()*9,q:r()})}}
const FKS=['Bei Turbulenzen bitte schweben.','Ist das der Flug nach Tokio?','Ich habe Hähnchen bestellt. Es kam ein Formular.','Mein Bildschirm zeigt nur Moni.','Entschuldigung. Das ist meine Lehne.','Fensterplatz! Ich sehe eine Wolke. Und nochmals dieselbe.','Wir landen auf Wasser? Freiwillig?','Ich war schon einmal in Tokio. Glaube ich.'],
 FKK=['Ich ruf die Flugbegleitung!','Mein Saft!','Das ist KEIN Bordservice!','Ich sass hier!','Sind wir gelandet?'];
let KG=null,KABM=null,KABU={kfl:{value:0},kfs:{value:0}},KI=[],KW=null,KANZ=null,KST=null;
const kabW=(x,y,z)=>[KABX+x,KABY+y,z];
function kabBau(){if(KG)return;const g=KG=new T.Group();scene.add(g);const kr=kRnd;kRnd=0;
 const M=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.75}),'kabine',{color:`diffuseColor.rgb*=.9+.16*vn(vWP.xz*6.+vWP.y*5.);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*(vec3(.36,.34,.33)+vec3(.34,.27,.2)*smoothstep(1.6,3.2,vWP.y-${KABY.toFixed(1)}));`});
 bau(()=>{const W='#f1f3f8',N='#1d2a52',R='#d8322f',G='#8f99b3',Y='#ffc22e';kFrame(KABX,KABY,0,0);
  for(const s of[-1,1]){kBox(s*5.1,-.1,0,.3,1.25,28.4,W,1);kBox(s*5.1,2.05,0,.3,1.5,28.4,W,1);kBox(s*5,1.12,0,.16,.07,28,R,0);for(let i=0;i<=14;i++)kBox(s*5.1,1.150,-14+i*2,.3,.9,.72,W,2);kBox(s*4.2,2.5,0,1.700,.55,22,'#e3e8f1',1);kBox(s*3.330,2.62,0,.06,.32,21.800,G,0);for(let i=0;i<14;i++)kBox(s*3.28,2.72,KAR(i),.04,.05,.5,N,0);kBox(s*3.4,2.44,0,.16,.05,21,hdr(2.400,2,1.500),0)}
  kBox(0,3.300,0,10.400,.3,28.4,W,1);kBox(0,2.62,0,2.600,.5,22,'#e3e8f1',1);for(const s of[-1,1])kBox(s*1.25,2.56,0,.16,.05,21,hdr(2.400,2,1.500),0);
  for(const s of[-1,1]){kBox(0,-.1,s*14.1,10.400,3.5,.3,W,1);kBox(s*4,0,s*12.700,1.800,3.300,2.500,'#dfe4ee',1)}
  // Bug: Cockpittür, Küche. Heck: Toilette, Küche mit Saft
  kBox(0,0,13.900,1.300,2.300,.12,N,0);kBox(-3.500,0,13.300,2.600,1.1,1.200,G,1);kBox(-3.500,1.1,13.300,2.700,.07,1.300,W,0);for(let i=0;i<4;i++)kBox(-4.500+i*.66,1.600,13.700,.56,1.1,.4,i%2?'#c7cedd':'#aab3c6',0);
  kBox(2.900,0,-13.300,2.600,1.1,1.200,G,1);kBox(2.900,1.1,-13.300,2.700,.07,1.300,W,0);for(let i=0;i<5;i++)kP('cyl 10 .8',M4(2+i*.4,1.17,-13.100,0,0,0,.1,.26,.1),'#d8322f');
  kBox(4.920,0,11.700,.1,2.350,1.400,R,0);kP('box',M4(4.850,1.200,11.700,0,0,0,.1,.12,.7),Y);
  // Sitze: Fläche, Lehne, Kissen, Armlehnen
  const S_=[[-3.800,2],[0,3],[3.800,2]];for(let i=0;i<14;i++)for(const[x,n]of S_){const z=KAR(i),b=n*.9;kBox(x,.0,z,b-.3,.36,.4,G,0);kBox(x,.34,z,b,.16,.72,N,1);kBox(x,.5,z-.38,b,.72,.14,N,2);for(let j=0;j<n;j++){const X=x+(j-(n-1)/2)*.9;kBox(X,1.12,z-.38,.5,.26,.17,(i+j)%5?W:R,0);kBox(X,.6,z-.47,.52,.36,.03,(i*3+j)%4?hdr(.2,.5,.9):hdr(.9,.5,.2),0)}for(let j=0;j<=n;j++)kBox(x+(j-n/2)*.9,.68,z,.08,.06,.62,'#30364d',0)}
 },M,g);
 // Boden: Teppich mit Klapsflossen
 {const k=document.createElement('canvas');k.width=k.height=256;const x=k.getContext('2d');x.fillStyle='#2b3a6b';x.fillRect(0,0,256,256);const r=rng(5);for(let i=0;i<46;i++){x.save();x.translate(r()*256,r()*256);x.rotate(r()*6);x.fillStyle=['#3a4c86','#d8322f','#ffc22e','#3a4c86'][i%4];x.beginPath();x.ellipse(0,0,13,5,0,0,TAU);x.fill();x.restore()}const tx=new T.CanvasTexture(k);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(5,14);tx.anisotropy=4;
  const o=new T.Mesh(new T.PlaneGeometry(10,28.2).rotateX(-PI/2),new T.MeshStandardMaterial({map:tx,roughness:1,emissive:'#fff',emissiveMap:tx,emissiveIntensity:.3}));o.position.set(...kabW(0,.012,0));o.receiveShadow=true;g.add(o)}
 // Draussen: Vorfeld, dann Wolken
 {const m=patch(new T.MeshBasicMaterial({color:'#fff'}),'kabaus',{pars:'uniform float kfl,kfs;',color:`vec2 q_=vec2(vWP.z*.16+kfs,(vWP.y-${KABY.toFixed(1)})*.42);float w_=smoothstep(.42,.72,fbm(q_*vec2(1.,1.6))+.16*(1.-q_.y*.5));vec3 h_=mix(mix(vec3(.98,.68,.42),vec3(.30,.56,.92),smoothstep(-.2,1.2,q_.y)),vec3(1.,.95,.90),w_);
   vec3 b_=mix(vec3(.44,.45,.48),vec3(.62,.80,.95),step(.62,q_.y));b_=mix(b_,vec3(.82,.20,.18),step(.62,q_.y)*step(q_.y,.8)*step(.45,fract(q_.x*.7)));diffuseColor.rgb=mix(b_,h_,smoothstep(0.,1.,kfl+.5*(q_.y-.6)*(1.-kfl)*step(.01,kfl)));`});m.userData.u=KABU;for(const s of[-1,1]){const o=new T.Mesh(new T.PlaneGeometry(40,9),m);o.position.set(...kabW(s*6.6,1.500,0));o.rotation.y=-s*PI/2;g.add(o)}}
 const sch=(t,w,h,x,y,z,ry,bg,fg)=>{const m=textP(t,w,h,bg,fg,.6);m.material.emissive=new T.Color('#fff');m.material.emissiveMap=m.userData.tx;m.material.emissiveIntensity=.35;m.position.set(...kabW(x,y,z));m.rotation.y=ry;g.add(m);return m};
 sch('NOTAUSGANG. Nicht öffnen.',2.600,.34,4.900,2.600,11.700,-PI/2,'#d8322f','#fff');sch('Wirklich nicht.',1.300,.24,4.840,1.750,11.700,-PI/2,'#fff6ea','#1d2433');sch('COCKPIT. Bitte klopfen, Moni liest.',3.200,.32,0,2.600,13.880,PI,'#1d2a52','#fff');sch('WC: besetzt seit Zürich',2.200,.32,-3.090,2.500,-12.700,PI/2,'#ffc22e','#1d2433');sch('Saft. Rot. Mehr wissen wir nicht.',2.600,.3,2.900,2.300,-13.900,0,'#fff6ea','#1d2433');sch('Schwimmweste unter dem Sitz. Bad inbegriffen.',3.600,.3,0,2.350,-13.900,0,'#1d2a52','#fff');
 KANZ=sch('',5,.42,0,2.880,11.100,PI,'#14182b','#ffc22e');KST=sch('',5,.42,0,2.880,11.060,0,'#14182b','#ffc22e');
 KABM=menge(g,[1,4,7,10,12].map((q,i)=>({...leutG(q),f:mGrob(TRACHT[q%10][0],TRACHT[q%10][1])})),14);
 const G_=[merge([[cyl(.075,.06,.2,10),'#f4f6fa'],[cyl(.068,.068,.02,10),'#d8322f',M4(0,.1,0)]]),merge([[RBX(.42,.05,.3),'#c7cedd'],[sph(8,6),'#e2a55c',M4(-.08,.06,0,0,0,0,.1,.05,.08)],[RBX(.12,.05,.1),'#7ed957',M4(.12,.05,0)]]),merge([[LOFT([[-.16,.1,.1,0],[0,.5,.34,0],[.16,.1,.1,0]],12),'#dfe9f6']]),merge([[RBX(.62,.42,.26),'#ffffff'],[RBX(.2,.05,.05),'#30364d',M4(0,.24,0)]])];
 KI=G_.map((q,a)=>{const o=new T.InstancedMesh(q,SHINY,12);o.frustumCulled=false;g.add(o);if(a===3)for(let i=0;i<12;i++)o.setColorAt(i,col(FKOC[i%5]));return o});
 KW=mesh(KWG,SHINY);g.add(KW);kRnd=kr}
const KWG=merge([[RBX(.62,.95,1.1),'#c7cedd',M4(0,.62,0)],[RBX(.66,.06,1.16),'#f4f6fa',M4(0,1.120,0)],...[0,1,2].map(i=>[RBX(.64,.03,.9),'#8f99b3',M4(0,.36+i*.26,.02)]),...[-1,1].flatMap(a=>[-1,1].map(b=>[cyl(.08,.08,.05,10),'#1a1d2e',M4(a*.24,.08,b*.42,0,0,PI/2)])),...[0,1,2,3].map(i=>[cyl(.07,.055,.18,8),'#d8322f',M4(-.2+i*.13,1.240,.3)]),[RBX(.3,.12,.24),'#e2a55c',M4(.05,1.220,-.2)]]);SHARED.add(KWG);

// Was alle gleich sehen: aus dem Beginn des Flugs und der gemeinsamen Uhr
const feZ=()=>P.fe?ck()-P.fe.t:0,feTur=()=>{const e=feZ()-(P.fe?.d||0)-FEW;return P.fe&&e>0?e%15:-1},feNull=()=>feTur()>=11,feReif=()=>P.fe&&P.fe.da&&feZ()>P.fe.d+FEW;
const FZL=['tokoro','drunten'],feN=()=>WZIEL[P.fe?.z]?.n||'Tokoro';   // Ziele ab Gate 2. Der Platz in der Liste geht über das Netz: nur hinten anfügen
function feEin(hin,z=WELT?.k||'tokoro'){if(P.fe)return;const zi=max(0,FZL.indexOf(z)),c=ck(),mit=FEF.hin===hin&&FEF.z===zi&&c-FEF.t<FEF.d&&c>=FEF.t-5,t=mit?FEF.t:r2(c),d=mit?FEF.d:remotes.size?20:7;if(!mit)act('fef',t,hin,d,zi);
 P.fe={hin,z:FZL[zi],zi,t,d,da:hin<0,q:hin<0?1:0,err:'',tm:0,wn:-1};SFX.gate();fade(()=>{kabBau();P.x=KABX+(hin>0?-KAG:KAG);P.z=9.800+rnd(-.6,.6);P.y=KABY;P.vx=P.vy=P.vz=P.sp=P.pitch=P.roll=0;P.mode=0;P.ride=null;P.bat=0;P.okx=undefined;P.yaw=camYaw=PI;camPit=.3;camInit=false;P.safe=now+2;toast(hin>0?'Willkommen an Bord. Ziel: Irgendwo.':'Willkommen an Bord. Heimwärts.',1)});
 if(hin>0)feLad();inc('jkflug')}
function feLad(){const f=P.fe;if(!f)return;f.err='';weltLaden(f.z,q=>{f.q=q}).then(r=>{if(P.fe!==f)return;if(!r){f.da=1;f.q=1;return}f.err=r;feFehler(r)})}
// Klappt das Laden nicht, gibt es immer zwei Auswege. Bei einer neuen Fassung auf dem Server hilft nur Neuladen, nochmals versuchen brächte ewig dieselbe Meldung
function feFehler(r){SFX.gong();const heim_=['Heimfliegen',()=>feHeim('Zurück am Gate. Das Buffet war gut.')];
 if(r==='alt'){wahl('Durchsage von Moni','«Das Flugzeug wurde umgebaut, während du eingestiegen bist.» Einmal neu laden, dann geht der Flug nach '+feN()+' weiter.',[['Neu laden und abheben',feNeu],heim_]);return}
 wahl('Durchsage von Moni','«'+feN()+' ist gerade nicht da.» '+WMELD[r],[['Nochmals versuchen',feLad],heim_])}
// Neu laden, nur auf Knopfdruck. Vorher nachfragen, ob der Server da ist, sonst stünde man vor einer leeren Seite. feWeiter() steigt danach wieder ein
async function feNeu(){const f=P.fe;if(!f)return;f.err='';toast('Flugzeug wird gewechselt …');let ok=false;try{ok=(await fetch('/',{cache:'no-store',signal:AbortSignal.timeout?.(8e3)})).ok}catch(e){}
 if(P.fe!==f)return;if(!ok){f.err='netz';feFehler('netz');return}
 const[x,z]=WTOR2;S.ort=[x,r2(gl(x,z,20)),z,0];LSS('kk-flug',f.z+' '+Date.now());save();ZUR.weg=1;location.reload()}
function feWeiter(){const[z,t]=(LSS('kk-flug')||'').split(' ');LSS('kk-flug',null);if(FZL.includes(z)&&abs(Date.now()-t)<6e5)feEin(1,z)}
function feHeim(t){P.fe=null;P.feX=1;fade(()=>{const[x,z]=WTOR2;Object.assign(P,{x,z,y:gl(x,z,20),vx:0,vy:0,vz:0,sp:0,pitch:0,roll:0,mode:0,yaw:PI/2,okx:undefined});P.safe=now+2;camYaw=PI/2;camInit=false;SFX.gong();toast(t||'Klapswil. Tut uns leid.',1)})}
function feAnk(){const f=P.fe;if(!f||f.weg||!f.da)return;f.weg=1;if(f.hin<0){act('fel',-1);inc('jkheim');gain(15);feHeim();confetti(P.x,P.y+2,P.z,20);return}
 fade(()=>{const n=feN();P.fe=null;if(!WELT){feHeim(n+' ist wieder weg. Zurück am Gate.');return}act('fel',1);P.x=WELT.x;WELT.ankunft?WELT.ankunft():weltUfer();camInit=false})}
function feNot(){const x=P.x,z=P.z;SFX.crash();SFX.wupp();P.fe=null;P.feX=1;inc('jkraus');gain(20);fade(()=>{Object.assign(P,{x:-522,z:640,y:70,vx:4,vy:2,vz:3,sp:0,mode:0,pitch:0,roll:0,okx:undefined});toAir(0);P.bat=1;P.safe=now+1;camYaw=2;camInit=false;toast('Du bist jetzt draussen. Sprungtaste halten: Badetuch.',1)})}

const KAB={k:'kab',n:'Kabine',x:KABX,w:44,ufer:[KABX-KAG,9.500,PI],H:()=>KABY,gl:()=>KABY,gradL:()=>[0,0],
 grenze(o){const x=clamp(o.x,KABX-4.650,KABX+4.650),z=clamp(o.z,-13.700,13.700);if(x===o.x&&z===o.z)return false;o.x=x;o.z=z;return true},
 kam:()=>P.mode===74?3.600:P.mode===73?4.600:4.500,
 get bild(){return KAB.b_??=(()=>{const k=document.createElement('canvas');k.width=k.height=208;const x=k.getContext('2d');x.fillStyle='#7fb4e8';x.fillRect(0,0,208,208);x.fillStyle='#fff';x.beginPath();x.ellipse(104,104,27,76,0,0,TAU);x.fill();x.fillRect(4,92,200,26);x.fillRect(74,24,60,12);x.fillStyle='#d8322f';x.fillRect(4,114,200,4);return k})()},
 text(){const f=P.fe;return['Klaps Air, '+(f?.hin<0?'heimwärts':'nach '+feN()),!f?'':f.err?WMELD[f.err]:!f.da?'Das Ziel wird gerade gebaut. '+round(f.q*100)+' von 100.':'Setz dich hin und halte Aktion, dann verschläfst du den Rest.']},
 netz:()=>P.fe?['kab',P.fe.t,P.fe.hin,P.mode===73?1:0,P.fe.d,P.fe.zi]:null,
 ziele(dot){},
 ctx(){const f=P.fe;if(!f)return null;const x=P.x-KABX,z=P.z;if(P.mode===73)return{t:'absp',f:kabAb};
  if(P.mode===74)return{t:'feschl',h:.8,f:()=>{if(feReif()){inc('jkschlaf');S.en=magen();SFX.schnarch?.();toast('Du verschläfst den Rest. Wie alle.',1);feAnk()}else{SFX.no();toast(f.da?'Beim Start schläft niemand.':'Noch nicht. '+feN()+' wird gerade gebaut.')}}};
  if(P.mode>1)return null;if(abs(x)<1.300&&z>12.300)return{t:'fecock',f:()=>{if(feReif()){SFX.gong();toast('«Wenn Sie darauf bestehen.»',1);feAnk()}else{SFX.gate();toast(pick(['«Nein.»','«Ich lese. Seite 4. Es geht um Landungen.»','«Wir sind schon da. Nur noch nicht dort.»']))}}};
  if(x<-2.600&&z<-10.900)return{t:'feklo',f:()=>{SFX.gate();toast(pick(['«Besetzt!»','«Immer noch besetzt.»','«Ich habe Meilen gesammelt. Hier drin.»']))}};
  if(x>1.200&&z<-11.500)return P.ftm>now?null:{t:'fetom',f:()=>{P.ftm=now+6;S.en=min(magen(),S.en+25);dirty=true;SFX.dose_();SFX.eat();inc('jksaft');gain(3);toast(pick(['Tomatensaft. Schmeckt nur über den Wolken.','Der Saft trinkt zurück.','Rot. Immerhin.']))}};
  if(!kabWag()&&hypot(x-KAG,z+10.300)<1.500)return{t:'fewag',f:()=>{P.mode=73;P.kw={v:0,z:-10.300,r:new Set()};P.vx=P.vz=0;SFX.klick();if((S.s.jkwag|0)<2)toast('Vorwärts und rückwärts rollen. Klapsen gibt Schub.');inc('jkwag')}};
  let b=null,bd=1.150;for(const q of KFR){if(KP_[q.n].weg>now)continue;const d=hypot(q.x-x,q.z+.1-z);if(d<bd){bd=d;b=q}}
  return b?{t:'fesitz',k:b.r*7+b.c,f:()=>{P.mode=74;P.ks={q:b,k:.5,s:0,t:now+1.200};P.vx=P.vz=0;SFX.gate();toast('Klapsen: um die Armlehne kämpfen')}}:null},
 klaps(){const x=P.x-KABX;if(x>3.400&&abs(P.z-11.700)<1.300){SFX.slap();inc('jknot');feNot();return true}
  let b=null,bd=2.100;for(const p of KP_){if(now-p.fl<3||p.weg>now)continue;const dx=p.x-x,dz=p.z-P.z,d=hypot(dx,dz);if(d<bd&&(d<.8||(dx*sin(P.yaw)+dz*cos(P.yaw))/d>.2)){bd=d;b=p}}
  if(!b)return false;act('fepk',b.i);gain(4);inc('jkpass');kette('Reisender');return true},
 klapsM(){if(P.slapCd>0)return;P.slapCd=.16;P.slaps++;if(avatar)avatar.u.slap=.3;SFX.swing();
  if(P.mode===73){P.kw.v+=(P.kw.v<0?-1:1)*4;puff(P.x,P.y-.8,P.z,6,2,1)}else if(P.mode===74){P.ks.k+=.085;const o=KP_[P.ks.q.n];o.zuck=now;SFX.klick()}},
 modi(dt,wx,wz,mv){if(P.mode===71){if(!feNull()){P.mode=0;toAir(0);P.vy=-1;return}const k=1-exp(-dt*1.500);P.vx=lerp(P.vx,wx*mv*4,k);P.vz=lerp(P.vz,wz*mv*4,k);P.vy=lerp(P.vy,I.jump?2:I.dive?-2:.25,k);P.x+=P.vx*dt;P.z+=P.vz*dt;P.y=clamp(P.y+P.vy*dt,KABY+.1,KABY+1.700);aCollide(P,.42);P.pitch+=dt*(.7+mv);P.roll+=dt*.5;P.sp=hypot(P.vx,P.vz)}
  else if(P.mode===73){const w=P.kw,v=mv?(wz>0?1:-1)*mv:0;w.v=clamp(w.v+(v*7-w.v*.35)*dt,-13,13);w.z+=w.v*dt;if(abs(w.z)>10.900){w.z=clamp(w.z,-10.900,10.900);if(abs(w.v)>3){SFX.dumpf();setBebe(.3)}w.v*=-.55}
    P.x=KABX+KAG;P.z=w.z;P.y=KABY+1.150;P.yaw=w.v<-.2?PI:0;P.pitch=P.roll=0;P.sp=abs(w.v);const r=round((w.z+9.750)/1.5);if(abs(w.v)>2.500&&r>=0&&r<14&&!w.r.has(r)){w.r.add(r);SFX.klick();puff(P.x-.6,P.y,P.z,4,2,2);if(w.r.size===14){geld(5);gain(25);inc('jkwagen');toast('Alle 14 Reihen bedient. Niemand hat bestellt.',1)}else if(w.r.size%5===0)toast(w.r.size+' Reihen bedient')}
    if(I.jp)kabAb()}
  else if(P.mode===74){const s=P.ks,o=KP_[s.q.n];P.x=KABX+s.q.x;P.z=s.q.z+.05;P.y=KABY+.5;P.yaw=0;P.sp=0;P.pitch=P.roll=0;if(now>s.t){s.k-=dt*(.16+.07*s.s);if(Math.random()<dt*3)o.zuck=now}
    if(s.k>=1){s.s++;s.k=.5;s.t=now+1.500;SFX.up();gain(8);inc('jklehne');if(s.s>2){o.weg=now+40;o.fl=now;geld(4);inc('jksitz');SFX.squawk();puff(KABX+o.x,KABY+1,o.z,20,3,3);toast('Drei Siege. Der ganze Sitz gehört dir.',1);s.t=now+1e9;s.k=1}else{sag_(kabO(o),pick(['Die Lehne war mir sowieso zu hart.','Das hat ein Nachspiel. In zwei Sekunden.','Wir sehen uns bei der Landung!']),1.900);toast('Lehne erobert: '+s.s+' von 3',1)}}
    else if(s.k<=0){s.k=.5;s.t=now+1.500;SFX.no();S.en=max(5,S.en-2);sag_(kabO(o),pick(['Meine Lehne.','Ellbogen sind auch Muskeln.','Ich fliege oft.']),1.900);toast('Die Lehne gehört wieder nebenan.')}
    if(I.jp){P.mode=0;P.x+=KP_[s.q.n].c<2?1.250:s.q.c>4?-1.250:s.q.c<4?-1.350:1.350;P.ks=null}}
  else P.mode=0},
 takt:kabTick};
const NULLM=new T.Matrix4().makeScale(0,0,0),kabO=p=>({x:KABX+p.x,y:KABY-.2,z:p.z}),kabWag=()=>[...remotes.values()].find(r=>r.mode===73&&inKab(r.x));
function kabAb(){P.mode=0;P.kw=null;P.x-=1;toAir(0);P.vy=3;P.vx=-2}
function kabTick(dt){const f=P.fe;if(!f){if(!P.feX)feHeim();return}P.feX=0;   // feX: die Heimreise läuft schon, die Blende braucht einen Moment
 if(f.err&&!anyDlg()){feHeim('Zurück am Gate. Das Buffet war gut.');return}                 // Meldung mit Esc geschlossen: heim, sonst sässe man ohne Ziel fest
 const e=feZ(),t=feTur(),nul=feNull(),st=e-f.d;
 // Boarding, Start, Reise, Landung
 if(!f.los&&st>0){f.los=1;SFX.turbine();toast('Start! Bitte alles festhalten, was dir gehört.',1);if(P.mode<2){P.vz=-5;P.mode=1}}
 if(st>0&&st<8){setBebe(.12);if(P.mode===1)P.vz-=dt*3}KABU.kfl.value=clamp((st-5)/4,0,1);KABU.kfs.value+=dt*(st>0?min(1.500,st*.12):0);
 const n=st>FEW?floor((st-FEW)/15):-1;if(t>8.500&&f.wn!==n){f.wn=n;SFX.gong();toast('«Turbulenzen. Bitte loslassen.»',1)}
 if(nul&&(P.mode<2||P.mode===4)){P.mode=71;P.vy=1.200;SFX.wupp();inc('jkschweb')}
 if(P.nul_&&!nul){SFX.dumpf();setBebe(.35);SFX.crash()}P.nul_=nul;
 if(f.da&&st>FEW+(f.hin>0?45:20)&&!f.rf){f.rf=now;SFX.gong();toast('Landung, sobald es passt.',1)}if(f.rf&&now-f.rf>25&&P.mode===73&&!nul){SFX.gong();toast('«Wagen verstauen. Wir landen jetzt.»',1);kabAb()}   // sonst flöge man mit dem Wagen ewig weiter
 if(f.rf&&now-f.rf>7&&!f.weg&&P.mode!==73&&!nul)feAnk();
 const s=f.err?'KEIN ZIEL':st<0?'BOARDING '+ceil(-st):f.rf?'LANDUNG, SOBALD ES PASST':f.da?'ZIEL IST DA. SCHLAFEN ERLAUBT.':'ZIEL WIRD GEBAUT '+round(f.q*100)+' %';if(f.an!==s){f.an=s;for(const m of[KANZ,KST]){const{k,x,tx}=m.userData;x.fillStyle='#14182b';x.fillRect(0,0,k.width,k.height);x.fillStyle='#ffc22e';x.fillText(s,256,k.height*.54,490);tx.needsUpdate=true}}
 // Reisende und alles, was nicht festgeschraubt ist
 const env=nul?sin((t-11)/4*PI):0,L=[0,0,0,0];KABM.neu();let red=null;
 for(const p of KP_){const a=now-p.fl;if(p.weg>now&&a>1.200)continue;const y=env*(.55+.25*sin(p.ph*3))+(a<1.200?sin(a/1.200*PI)*1.500:0),o={x:KABX+p.x,y:KABY,z:p.z+.06,yaw:0,ph:p.ph,sp:0};KABM.put(p.v,o,{sit:1,uh:.0,gy:y,m:M4(0,0,0,env*.5*sin(p.ph)+(a<1.200?a/1.200*TAU:0),env*sin(now+p.ph),env*.5*cos(p.ph*2)),up:nul||a<1.500,schieb:now-(p.zuck||-9)<.2,ess:!nul&&p.i%4===1,buch:!nul&&p.i%4===2});if(a>4&&hypot(p.x+KABX-P.x,p.z-P.z)<3.200&&!red)red=p}
 const cab={x:KABX-KAG,y:KABY,z:11.900,yaw:PI,ph:1,sp:0};KABM.put(2,cab,{gy:env*.6,wink:st<0,up:nul,zeig:st>0&&st<6});KABM.fertig();
 if(red&&now>(P.fkT||0)&&P.mode<2){P.fkT=now+7+Math.random()*7;sag_(kabO(red),pick(FKS),1.900)}
 for(const q of KDI){const o=KI[q.a],i=L[q.a]++;if(i>11)continue;const s_=q.a===3?env*(q.q>.4?1:.1):env;o.setMatrixAt(i,hypot(KABX+q.x-cam.position.x,q.z-cam.position.z)<1.300&&abs(cam.position.y-KABY-q.y)<1?NULLM:M4(KABX+q.x+s_*sin(now*.9+q.ph)*.7,KABY+q.y+s_*(q.a===3?-.9*q.q:.5+q.q*.9),q.z+s_*cos(now*.7+q.ph)*.8,s_*now*.8*q.q,q.ph,s_*now*.6))}
 for(let a=0;a<4;a++){KI[a].count=min(12,L[a]);KI[a].instanceMatrix.needsUpdate=true;if(KI[a].instanceColor)KI[a].instanceColor.needsUpdate=true}
 const r=kabWag();KW.position.set(KABX+KAG,KABY+env*.35,P.mode===73?P.z:r?r.z:-10.300);KW.rotation.z=env*.2;
}

// ───────── Wachsen, Pünktlich, Taschenautomat ─────────
const wachs=(g,d)=>{if(P.klT>now){kleinAus();return}if(g>=(P.grZ||1)||!(P.grT>now)){if(!(P.gr>1.05))SFX.wachs();P.grZ=g;P.grT=now+d}else P.grT=max(P.grT,now+d*.5)};
{const e=SFX.eat;SFX['eat']=()=>{e();if(play&&!strip&&rk('quell')&&!(P.klT>now))wachs(1.15+.2*rk('quell'),6+5*rk('quell'))}}
function verpasst(t){if(now<(P.puC||0))return;P.puC=now+12;inc('jkspaet');if(rk('puenk')){P.puB=now+6;P.puN=rk('puenk')>1?1:0;SFX.whoosh();toast(P.puN?'Verpasst! Renn! Springen in der Luft: Druckluft':'Verpasst! Renn!',1)}else if(t)toast(t)}
let kaT=0;
{const z=ziele;ziele=(x,y,...r)=>{const l=z(x,y,...r);if(fernW(x))fernO(x)?.treffer?.(l,x,y,...r);return l}}
function fernTick(dt){
 // Grösse: eigene und jene der Mitspieler
 const z=play&&P.klT>now?KLEIN:play&&P.grT>now?P.grZ:1,g0=P.gr||1;P.gr=lerp(g0,z,1-exp(-dt*(z<1?7:4)));if(z===1&&abs(P.gr-1)<.02){if(P.grZ>1){P.grZ=1;SFX.schrumpf()}P.gr=1}if(avatar){const k=P.gr*(avatar.u.gs??=avatar.scale.x);P.pla>now?avatar.scale.set(k*1.5,k*.1,k*1.5):P.auf>now?avatar.scale.set(k*1.9,k*1.5,k*1.9):avatar.scale.setScalar(k)};
 for(const r of remotes.values())if(r.o){r.gr=lerp(r.gr||1,r.grN||1,1-exp(-dt*4));r.o.scale.setScalar(r.gr*(r.o.u.gs??=r.o.scale.x))}
 if(play){
  for(const t of TRA){const f=t.v>1.500;if(f&&t.st_&&P.mode===0&&abs(P.y-LY)<2&&hypot(t.x-P.x,t.z-P.z)<11)verpasst();t.st_=!f}
  {const b=flPh();if(b==='flug'&&P.flb_==='board'&&P.mode===0&&obF()&&hypot(P.x+350,P.z-660)<24)verpasst('Der Rundflug ist weg. Er kommt wieder.');P.flb_=b}
  if(P.puB>now&&P.puN&&P.mode===4&&I.jp&&P.airT>.12){P.puN=0;P.vy=9.500;P.vx+=sin(P.yaw)*9;P.vz+=cos(P.yaw)*9;SFX.whoosh();puff(P.x,P.y+.3,P.z,18,3,1)}
  const k=rk('kauto');if(k){if(!kaT)kaT=now+20;if(now>kaT&&P.mode<5){kaT=now+(k>1?60:90);SFX.automat();if((S.fi|0)<capFi()){S.fi=(S.fi|0)+1;toast('Taschenautomat: ein Fisch')}else{S.en=min(magen(),S.en+30);toast('Taschenautomat: Znüni')}dirty=true}}
 }
 // Flugzeug am Flughafen, Mitreisende, Schild an Gate 2
 const nah=FLt.visible;FEJ.visible=nah||ck()-FEF.t<60&&cam.position.x<0;if(FEJ.visible){const o=feJetLage();FEJ.position.set(o.x,o.y+(o.y<.7?sin(now*1.200)*.08:0),o.z);FEJ.rotation.set(-o.p*-1,o.w,0);for(const m of FEJ.f)m.rotation.z+=dt*(1+o.v);if(o.v>5&&o.y<1)puff(o.x,.2,o.z,3,4,3)
  if(play&&o.v>5&&(P.mode<3||P.mode===4)&&!(P.safe>now)&&abs(P.x-o.x)<9&&abs(P.z-o.z)<3&&abs(P.y-o.y)<4){hitMe(0,sign(P.z-o.z)||1,14,'KA 7');inc('fhueber')}}
 FESI.visible=!!S.s.fhrund;FEPS.visible=(S.pt|0)===255;
 for(const r of remotes.values()){const p=r.x>KABA-900&&peersL().find(p=>p.peer===r.id),a=p&&p.presence.wt;if(Array.isArray(a)&&a[0]==='kab'){const t=num(a[1],0,1e11),h=num(a[2],-1,1);if(t>FEF.t+1&&ck()-t<60){FEF.t=t;FEF.hin=h;FEF.d=num(a[4],5,30,20);FEF.z=num(a[5],0,FZL.length-1,0)|0}}}
 if(KG)KG.visible=inKab(cam.position.x);if(play&&inKab(P.x)){kabBau();kabTick(dt)}
}
const FESI=flSch('Gate 2: TOKORO, DRUNTEN',3.900,.5,-347.63,FLY+FU+3.4,700,-PI/2,'#d8322f','#fff',.62),FESJ=flSch('↑ Gate 2: TOKORO, DRUNTEN',5,.6,FTMX-11.660,FLY+FU+3.200,FTZ,PI/2,'#d8322f','#fff',.6);FESI.position.x-=.05;
const FEPS=flSch('Einmal ganz Tokoro. Gestempelt.',7,.7,FTMX+11.500,FLY+FU+3.900,FTZ+22,-PI/2,'#1fae9a','#fff',.62);
const evFe=onEvent;onEvent=(e,by)=>{const[k,a,b,c,z_]=e,my=by===NET.me;
 if(k==='fef'){const zi=num(z_,0,FZL.length-1,0)|0,zn=WZIEL[FZL[zi]].n;const h=num(b,-1,1)<0?-1:1,t=num(a,ck()-30,ck()+5,ck());if(FEF.hin===h&&FEF.z===zi&&ck()-FEF.t<FEF.d)return;FEF.z=zi;FEF.t=t;FEF.hin=h;FEF.d=num(c,5,30,20);if(h>0&&!FK2.own){FK2.x=-398;FK2.z=790;FK2.yaw=PI*.9}if(play&&!my&&!inKab(P.x)){if(h>0&&!fernW(P.x)&&S.s.fhrund){SFX.gong();toast('Fernflug nach '+zn+': Boarding an Gate 2. Abflug in '+round(FEF.d)+' s',1)}else if(h<0&&fernW(P.x)&&WELT?.k===FZL[zi]){SFX.gong();toast('Heimflug: Boarding am Steg. Abflug in '+round(FEF.d)+' s',1)}}}
 else if(k==='fel'){if(num(a,-1,1)<0)FEL.t=now;else WELT?.jetDa?.()}
 else if(k==='fepk'){const p=KP_[num(a,0,29)|0];if(now-p.fl<3)return;p.fl=now;if(!play||!inKab(P.x))return;SFX.slap();SFX.squawk();puff(KABX+p.x,KABY+1.300,p.z,10,3,3);sag_(kabO(p),pick(FKK),1.900)}
 else evFe(e,by)};

// ───────── Auswahl mit zwei Knöpfen ─────────
function wahl(t,x,l){open_('wahl');setT('waht',t);setT('wahx',x);const b=$('wahb');b.replaceChildren(...l.map(([n,f],i)=>{const e=document.createElement('button');e.textContent=n;if(!i)e.className='go';e.onclick=()=>{dlgZu();f()};return e}));b.firstChild.focus()}

// ───────── Pass ─────────
const PASN_=['Steg','Bahnhof Hafen','Bahnhof Bad','Bahnhof Studio','Kiesgarten','Rettichfeld','Kapselhotel','Geheim'],PASF=['#d8322f','#2f5fa8','#1fae9a','#8a5bc0','#6b5a3a','#5a8f3a','#e0713c','#d6197a'],
 PASZ=['M20 44V24h24v20M14 44h36M26 24v-6h12v6','M18 40V20h28v20zM18 30h28M24 46l-4 6M40 46l4 6M32 20v10','M22 48c-6-8 6-10 0-18M32 48c-6-8 6-10 0-18M42 48c-6-8 6-10 0-18','M16 24h32v22H16zM16 24l6-8h26l-6 8M28 24l6-8','M14 24c8-5 28-5 36 0M14 32c8-5 28-5 36 0M14 40c8-5 28-5 36 0M14 48c8-5 28-5 36 0','M26 24c-2 12 2 22 6 30 4-8 8-18 6-30zM32 24V12M32 22L22 12M32 22l10-10','M18 14h28v38H18zM18 26h28M18 39h28M30 20h4M30 32h4M30 45h4','M26 12h12v20l12 8c4 6-2 12-10 10L26 40z'];
// Eine Doppelseite je Weltteil: f Feld im Spielstand, o Orte, c Farben, z Zeichnungen (64 × 64)
const PAZ={tokoro:{f:'pt',n:'Tokoro',o:PASN_,c:PASF,z:PASZ,lohn:'Pass voll! Ein Fähigkeitspunkt. In Klapswil hängt jetzt ein Schild.'}};let paN=-1,paS='tokoro';
function passStempel(i,w='tokoro'){const q=PAZ[w],v=S[q.f]|0;paS=w;if(v>>i&1){SFX.stemp();toast('Dieser Stempel ist schon im Pass. Doppelt gilt nicht.');return false}S[q.f]=v|1<<i;paN=i;dirty=true;SFX.stemp();gain(25);inc((w==='tokoro'?'jkst':'st'+w)+i);let n=0;for(let k=0;k<8;k++)n+=S[q.f]>>k&1;toast('Stempel «'+q.o[i]+'»: '+n+' von 8',1);
 if(S[q.f]===255){S.pts++;SFX.fanfare();confetti(P.x,P.y+2,P.z,80);setTimeout(()=>toast(q.lohn,1),1800)}return true}
function passAuf(){if(WELT&&fernW(P.x)&&PAZ[WELT.k]&&paN<0)paS=WELT.k;open_('pass');const n=S.name||'Pinguin';$('pasb').replaceChildren();const b=album[0]&&S.s.fhpass?new Image():null;if(b){b.src=LSS('kk-pass')||album[0];b.alt='Passfoto';$('pasb').append(b)}else $('pasb').textContent='Foto fehlt';setT('pasn',n);setT('pasg','Klapskolonie, Pinguin, Stufe '+S.lvl);
 $('pasw').replaceChildren(...Object.keys(PAZ).map(k=>{const e=document.createElement('button');e.textContent=PAZ[k].n;e.setAttribute('role','tab');e.onclick=()=>{paS=k;passSeite()};return e}));passSeite()}
function passSeite(){const q=PAZ[paS],v=S[q.f]|0;[...$('pasw').children].forEach((e,i)=>e.setAttribute('aria-selected',Object.keys(PAZ)[i]===paS));
 $('pass_').innerHTML=q.o.map((o,i)=>{const d=v>>i&1,r=[-9,7,-4,11,-12,5,9,-7][i];return`<li class="${d?'da':''}${d&&i===paN?' neu':''}"><svg viewBox="0 0 64 64" aria-hidden="true" style="transform:rotate(${d?r:0}deg);color:${d?q.c[i]:'#b9ad94'}"><circle cx="32" cy="32" r="29"${d?'':' stroke-dasharray="4 5"'}/>${d?`<circle cx="32" cy="32" r="25" stroke-width="1"/><path d="${q.z[i]}"/>`:''}</svg><span>${d||i<7?o:'???'}</span></li>`}).join('');paN=-1;let k=0;for(let i=0;i<8;i++)k+=v>>i&1;setT('pasz',k+' von 8 Stempeln')}
$('passb').onclick=passAuf;
{const f=flFoto;flFoto=()=>{if(now<fpT)return;f();setTimeout(()=>{if(album[0])LSS('kk-pass',album[0])},700)}}

// ───────── Kapitel ─────────
// Die Texte liegen hier, weil Beat das erste in Klapswil erzählt. Orte und Zähler setzt der Weltteil
const JKA=[
 {t:'Irgendwo',h:'Beat Boarding am Schalter hat etwas herausgefunden.'},
 {t:'Ausgebucht nach Irgendwo',n:1,k:'',w:'Beat Boarding',a:['Es ist nicht Tokio. Es ist Tokoro. Ich habe es nachgeschaut. Das heisst «Ort».','Wir fliegen also an einen Ort. Das können nicht viele Fluglinien garantieren.','Gate 2 ist offen. Nehmen Sie ein Badetuch mit. Moni sagt, die Landebahn sei nass.'],h:'Gate 2 im Terminal. Drüben steht auf dem Steg ein Tisch mit einem Stempel. Klaps ihn.',f:'Gestempelt. Rede mit Jikan, dem Vorstand vom Bahnhof Hafen.'},
 {t:'Elf Sekunden',n:1,k:'jkrohr',w:'Jikan',a:['Willkommen. Der Zug zum Bad fährt in elf Sekunden. Sie schaffen es nicht.','Niemand schafft es beim ersten Mal. Dafür haben wir das Rohr.','Bitte Flossen anlegen und nicht an das Rohr denken.'],h:'Bahnhof Hafen. Wenn der Punkt-Express weg ist: ins Rohr, auf den Zug zielen, klapsen.',f:'Eingeholt! Oben im Badedorf wartet Yuge.'},
 {t:'Zu heiss gewaschen',n:5,k:'jkquell',w:'Yuge',a:['Ziehen Sie die Tür zu, es zieht.','Das Wasser macht alles grösser. Mein Mann hat seine Socken gewaschen. Wir wohnen jetzt darin.','Das Studio braucht Wasser. Jeden Tag mehr. Fragen Sie nicht, wofür. Nehmen Sie einen Eimer.'],h:'Eimer am Grossen Becken füllen, dann Leute, Koffer, Fische oder Schirme begiessen: klapsen.',f:'Alles aufgequollen. Regisseurin Okawari beim Filmstudio will dich sehen.'},
 {t:'Lieferung für das Studio',n:1,k:'jkliefer',w:'Okawari',a:['Ein Automat, der Automaten verkauft? Den will ich in meinem Film!','Bringen Sie ihn her. Aber ohne Nudel. Beim letzten Mal kam er mit Nudel.'],h:'Letzter Automat der Automatengasse, 5 Stäbli. Mit dem Zug hinauf zum Bad, dann auf der Nudel bergab.',f:'Der Automat ist unten. Okawari hat ihn schon gesehen.'},
 {t:'Probeaufnahme',n:12,k:'jkhaus',w:'Okawari',a:['Wunderbar. Er hat eine Nudel.','Sagen Sie, haben Sie schon einmal ein Monster gespielt? Nein? Die Grösse ist kein Problem. Die Grösse kommt mit dem Waschen.','Unser Hauptdarsteller hat gekündigt. Er passte nicht mehr in seine Wohnung.','Es ist ganz einfach. Sie kommen, Sie sehen die Stadt, Sie sind traurig, Sie gehen hindurch.'],h:'Das Tor im Bauzaun ist offen. Kostüm an, ins Quellwasser, in den Trockner. Dann als Riese Häuser umlegen.',f:'Zwölf Häuser, eine Träne. Zurück zu Okawari oder zur Regieassistenz am Tor.'},
 {t:'Nochmals, bitte',n:60,k:'jkdram',w:'Okawari',a:['Das war perfekt. Nochmals, bitte.','Diesmal von unten. Ein Film braucht auch Leute, die wegrennen. Bitte mit Gefühl.'],h:'Klein in der Kartonstadt: vor dem Riesen wegrennen, theatralisch fallen, Kartonpanzer fahren. Das gibt Dramatik.',f:'So viel Gefühl. Zurück zu Okawari oder zur Regieassistenz am Tor.'},
 {t:'Der Berg',n:3,k:'jkberg',w:'Okawari',a:['Der Film braucht einen Berg. Wir haben einen. Er steht im Bad.','Klopfen Sie ihn bitte ab. Nur ob er stabil ist.'],h:'Den Berg im Grossen Becken oben im Badedorf dreimal klapsen.',f:'Der Berg hat ein Auge. Rede mit ihm.'},
 {t:'Schnitt!',n:3,k:'jkbauch',w:'Onkel Urs',a:['Ich bin der Urs. Wer sind Sie? Ist das Mittagessen schon vorbei?','Mir ist übrigens das Badetuch hinuntergefallen. Ungefähr 1966.'],h:'Urs sucht sein Badetuch in der Kartonstadt. Als Riese dreimal Bauch gegen Bauch: Tauchtaste. Eiswürfel halten ihn auf.',f:'Schnitt!'},
 {t:'Elf Jahre, ein Film',h:'Tokoro gehört dir. Im Kino von Klapswil läuft der Film. Und Okawari im Filmstudio hat schon wieder eine Idee.'},
 {t:'Der kleine Film',n:1,k:'jkklein',w:'Okawari',a:['Der Film war ein Erfolg. Darum drehen wir die Fortsetzung.','Das Budget ist geschrumpft. Die Kulissen sind geschrumpft. Es fehlt nur noch die Besetzung.','Oben im Bad gibt es ein kaltes Becken. Bitte nicht zu lange einwirken lassen.'],h:'Mit dem Zug zum Badedorf. Neben dem Grossen Becken liegt ein kaltes. Hineinspringen.',f:'Du bist 20 cm gross. Okawari sucht dich schon. Er steht vielleicht auf dir.'},
 {t:'Grosses Kino',n:8,k:'jkkitz',w:'Okawari',a:['Wunderbar. Ich sehe Sie kaum.','Die erste Szene heisst: Niemand bemerkt den Helden. Das können Sie bereits.'],h:'Winzig neben jemandem klapsen. Das kitzelt nur. Er klapst sich dann selbst.',f:'Acht Leute haben sich geklapst. Die Polizei sucht niemanden. Zurück zu Okawari.'},
 {t:'Schichtwechsel',n:3,k:'jkschicht',w:'Okawari',a:['Für die zweite Szene brauchen wir ein Hochhaus. Von innen.','Der letzte Automat in der Gasse summt manchmal. Ich glaube, er summt ein Lied.','Der Münzschlitz ist offen. Für Sie jedenfalls.'],h:'Winzig in den Münzschlitz des letzten Automaten. Oben drei leuchtende Knöpfe bedienen.',f:'Drei Kunden zufrieden. Einer wollte Suppe und hat jetzt Socken. Herr Kozeni im Automaten hat noch etwas.'},
 {t:'Noch kleiner',n:3,k:'jkpause',w:'Herr Kozeni',a:['Unser Pausenautomat klemmt. Das ist noch nie passiert.','Bitte schauen Sie hinein. Nur mit einem Auge. Die da drinnen sind schüchtern.'],h:'Im Automaten, mittlerer Stock: den Pausenautomaten dreimal klapsen.',f:'Und Schnitt!'},
 {t:'Alle Schauspieler waren echt',h:'Die Fortsetzung läuft im Kino von Klapswil. Die Leinwand ist so gross wie eine Briefmarke.'}];
const jkK=()=>JKA[S.jk|0]||JKA[0],jkN=()=>{const k=jkK();return !k.n?0:(S.jk|0)===1?(S.pt|0)&1:clamp((S.s[k.k]||0)-(S.jb|0),0,k.n)},jkF=()=>!!jkK().n&&jkN()>=jkK().n;
const jkText=()=>{const k=jkK(),n=S.jk|0;return['Tokoro'+(k.n?', Kapitel '+(n>9?n-1:n):'')+': '+k.t,jkF()?k.f:k.h+(k.n>1?' '+jkN()+' von '+k.n+'.':'')]};
function jkGo(n){const lohn=[0,30,60,90,140,160,180,120,300,0,120,140,160,300][S.jk|0]||0;if(S.jk)gain(lohn);S.jk=n;const k=JKA[n];S.jb=k.k?S.s[k.k]||0:0;dirty=true;toast(k.t,1);setTimeout(()=>{if(S.jk===n)toast(k.h)},1000);if(n===5){geld(40);S.pts++;inc('jkende');confetti(P.x,P.y+2,P.z,90);SFX.fanfare();ziehAn(26);setTimeout(()=>toast('40 Stäbli, ein Fähigkeitspunkt und ein Bademantel',1),2300)}
 if(n===9){geld(60);S.pts+=2;inc('jkfilm');confetti(P.x,P.y+2,P.z,140);SFX.fanfare();ziehAn(27);setTimeout(()=>toast('60 Stäbli, zwei Fähigkeitspunkte und die Monsterkapuze',1),2300)}
 if(n===14){geld(60);S.pts+=2;inc('jkklfilm');confetti(P.x,P.y+2,P.z,140);SFX.fanfare();ziehAn(30);setTimeout(()=>toast('60 Stäbli, zwei Fähigkeitspunkte und ein Fingerhut',1),2300)}}
{const b=beatRede;beatRede=()=>{if((S.fk|0)>4&&(S.jk|0)<1){P.yaw=atan2(BEAT.x-P.x,BEAT.z-P.z);SFX.blaett();rede('Beat Boarding',JKA[1].a,()=>jkGo(1));return}if((S.jk|0)===1&&!jkF()){P.yaw=atan2(BEAT.x-P.x,BEAT.z-P.z);rede('Beat Boarding',['Gate 2. Das zweite von links. Oder von rechts, je nachdem, wie Sie zu Ihrem Leben stehen.']);return}b()}}
const DISC_J=['jkflug','jkraus','jkschweb','jkwagen','jksitz','jkheim','jkst0','jkrohr','jkdach','jkbad','jkquell','jkfisch','jkschirm','jknudel','jkauto','jkkreis','jkkapsel','jksocke','jkthun','jkbluet','jkumzug','jkgedr','jkentsch','jkende'].map(k=>()=>S.s[k]);
