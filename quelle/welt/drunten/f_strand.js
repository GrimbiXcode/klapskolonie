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
