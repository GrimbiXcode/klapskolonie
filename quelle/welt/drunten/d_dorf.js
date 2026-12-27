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
