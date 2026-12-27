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
 tjS=[];const W=(x,z,hx,hz)=>{const o={t:0,x:TX+X-z,z:Z+x,hx:hz,hz:hx,c:1,s:0,y0:EBN,y1:EBN+2.900};addS(o);tjS.push(o)};W(-2,0,.1,2.200);W(2,0,.1,2.200);W(-1.400,2.150,.570,.1);W(1.400,2.150,.570,.1);W(0,-2.200,1.950,.1);W(0,-1.600,.4,.6);W(0,.32,1.060,.06);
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
