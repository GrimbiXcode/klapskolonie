// ═════════ Rucksack: Fächer, Werkzeuge, Fundstücke, lebende Fracht, Plündern und Auskippen ═════════
Object.assign(SK,{
 ruck:{b:8,n:'Rucksack',m:3,g:'M6 11a6 6 0 0 1 12 0v9.500H6zM9.500 5V3.500h5V5M6 13.500h12M10 13.500V17h4v-3.500M3 14.500V19M21 14.500V19'},
 pack:{b:8,n:'Pack\u00adkünstler',m:2,r:'ruck',g:'M4 13h7v7H4zM13 13h7v7h-7zM8.500 4h7v7h-7z'},
 kuehl:{b:8,n:'Kühl\u00adtasche',m:1,r:'pack',g:'M12 3v18M4 7.500l16 9M20 7.500l-16 9M9 4l3 2 3-2M9 20l3-2 3 2'},
 werk:{b:8,n:'Hand\u00adwerk',m:2,r:'kuehl',g:'M14 4l6 6-3 1-4-4zM13 8L4 17l3 3 9-9'},
 kipp:{b:8,n:'Aus\u00adkippen',m:2,r:'werk',g:'M5 4l9 3-4 9-7-3zM15 12l1 1M18 9l1 1M14 17l1 1M19 15l1 1M17 20l1 1'}});
BR.push('Rucksack');
Object.assign(LBT,{graben:'Graben',krpack:'Krebs einpacken',pluend:'Rucksack plündern',fundab:'Fundstück abgeben',wz1:'Schaufel nehmen',wz2:'Saugglocke nehmen',wz3:'Regenschirm nehmen'});

// ───────── Was hineinpasst ─────────
const RU={},RUG={hut:'M4 16h16M7 16c0-7 2-9 5-9s5 2 5 9',glas:'M7 11h10l-5 10zM7 11a5 5 0 0 1 10 0',tuch:'M5 4h14v14c-3 2-4-1-7 0s-4 2-7 0zM5 8h14',brett:'M12 2c4 4 4 16 0 20-4-4-4-16 0-20zM12 5v14',teller:'M3 13h18c0 4-4 6-9 6s-9-2-9-6zM8 9c-1-2 1-2 0-4M12 9c-1-2 1-2 0-4M16 9c-1-2 1-2 0-4',fund:'M10 10m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0M14.500 14.500L20 20'},
 ruDef=(k,n,m,g,t)=>{RU[k]={n,m,g,t}},ruK=()=>4+rk('pack')*3;
ruDef('st','Steine',ruK,'M4 15c0-5 4-8 9-8s7 4 7 7-3 5-8 5-8-1-8-4z','Füllen sich von selbst nach, wenn du keine mehr trägst.');
ruDef('fi','Fische',ruK,'M3 12c4-6 10-6 14 0-4 6-10 6-14 0zM17 12l4-4v8z','Immer der nächste liegt oben. Riecht leicht.');
ruDef('mu','Muscheln',ruK,'M12 20L3 11c2-9 16-9 18 0zM12 20V6M12 20L7 8M12 20l5-12','Rauschen im Chor.');
ruDef('pe','Perlen',ruK,'M12 12m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0M10 9a3 3 0 0 1 2-1','Gut verpackt in einer Socke.');
ruDef('gi','Geschenke',()=>2+rk('pack'),'M4 10h16v10H4zM4 7h16v3H4zM12 7v13M12 7c-5 0-5-4-2-4 2 0 2 4 2 4s0-4 2-4c3 0 3 4-2 4','Nicht schütteln.');
FON.forEach((n,i)=>ruDef('e'+i,n,()=>3,RUG.teller,['Lose eingefüllt. Ein Fehler.','Die Wurst schaut oben raus.','Hält überraschend dicht.','Findest du noch in Wochen.','War einmal eine Torte.','Ab jetzt mit Fusseln.','In einem Rucksack. Suppe.','Beeil dich.'][i]));
['Erdbeer\u00adglace','Pistazien\u00adglace','Schokoladen\u00adglace','Vanille\u00adglace'].forEach((n,i)=>ruDef('g'+(i+1),n,()=>2,RUG.glas,'Schmilzt. Ausser in der Kühltasche.'));
ruDef('gs','Glacesuppe',()=>9,RUG.teller,'Alles klebt. Trinkbar, aber warum?');
for(let i=1;i<7;i++)ruDef('t'+i,'Badetuch',()=>1,RUG.tuch,'Gehört jemandem, der gerade friert.');
for(let i=1;i<4;i++)ruDef('b'+i,'Surfbrett',()=>1,RUG.brett,'Passt hinein. Frag nicht, wie.');
['Skier','Snowboard','Schlitten'].forEach((n,i)=>ruDef('s'+(i+1),n,()=>1,'M7 3v18M7 3c0-1 2-1 2 0v18M15 3v18M15 3c0-1 2-1 2 0v18','Auf dem Berg angeschnallt mit der Bauchtaste.'));
ruDef('ro','Rollschuhe',()=>1,'M5 4h6v7l7 2v4H5zM8 20m-1.500 0a1.500 1.500 0 1 0 3 0a1.500 1.500 0 1 0-3 0M15 20m-1.500 0a1.500 1.500 0 1 0 3 0a1.500 1.500 0 1 0-3 0','Rollen am Strand und in den Strassen von Klapswil.');
['Bommelmütze','Sonnenbrille','Kopfhörer','Kaffeetasse','Kamera','Kapitänsmütze','Krone','Haifischkostüm','Strohhut','Herr Müllers Mantel','Kuhkostüm','Amtszylinder','Zwergenmütze','Trammütze','Kochmütze','Irokese','Kartonschachtel','Käsehut','Sennenkäppli','Agentenuniform','Schmutzlis Kapuze','Weisser Anzug','Heldenumhang'].forEach((n,i)=>ruDef('w'+(i+1),n,()=>1,RUG.hut,['Warm.','Für undurchsichtige Geschäfte.','Es läuft Jodel.','Noch halb voll.','Bitte lächeln.','Das Schiff sucht sie noch.','Zerdrückt, aber royal.','Zusammengefaltet noch gruseliger.','Von Pasqual.','Mit seinem Portemonnaie. Leer.','Muh.','Der Gemeinderat hat angerufen.','Sitzt nie gerade.','Fahrscheine, bitte.','Mit Saucenflecken.','Eine Frisur im Rucksack.','Ein Rucksack im Rucksack.','Reift nach.','Mit Edelweiss. Kitzelt.','Existiert offiziell nicht.','Riecht nach Kamin.','Die Schulterpolster sind echt.','Flattert auch ohne Wind.'][i]));
ruDef('h1','Schaufel',()=>1,'M12 3v11M9 3h6M8 13h8v4c0 3-4 5-4 5s-4-2-4-5z','In der Flosse: stillstehen und graben.');
ruDef('h2','Saugglocke',()=>1,'M12 3v11M6 20c0-4 2-6 6-6s6 2 6 6zM5 20h14','In der Flosse: Klaps schiesst sie ab. Haftet an Dächern, Wänden und Gesichtern.');
ruDef('h3','Regenschirm',()=>1,'M3 12c1-11 17-11 18 0zM12 12v7a2 2 0 0 1-4 0M12 3V2','In der Flosse: im Fallen die Sprungtaste halten.');
['Alter Stiefel','Dinoknochen','Goldzahn','Römische Münze','Taucheruhr','Fernbedienung','Linke Socke','Mumienwurst'].forEach((n,i)=>ruDef('f'+i,n,()=>1,RUG.fund,['Grösse 47. Bewohnt.','Vom Kleinsten der Grossen.','Der Besitzer lächelt nicht mehr.','Pinguin auf der Rückseite.','Tickt noch. Unter Wasser nicht.','Schaltet irgendwo etwas aus.','Die rechte sucht seit Jahren.','Haltbar bis 1200 vor Christus.'][i]+' Das Labor und das Museum nehmen Fundstücke.'));
ruDef('kr','Krebs',()=>1,'M12 14m-5 0a5 4 0 1 0 10 0a5 4 0 1 0-10 0M7 12L3 9l2-4 2 3M17 12l4-3-2-4-2 3M8 18l-3 3M16 18l3 3','Frisst deinen Fisch. Zwickt jeden, der hineinlangt. Freilassen kann wehtun.');
ruDef('zw','Gartenzwerg',()=>3,'M12 2l5 9H7zM7 11h10v3a5 5 0 0 1-10 0zM8 18l4 3 4-3','Hält Wache und schlägt Diebe.');
const ruOk=q=>Array.isArray(q)&&Object.hasOwn(RU,q[0])&&q[1]>0,ruN=()=>[0,4,7,10][rk('ruck')],ruCnt=k=>S.ru.reduce((s,q)=>q[0]===k?s+q[1]:s,0),ruFill=()=>rk('ruck')?min(1,S.ru.length/ruN()):0;
// Legt n Stück ab, zuerst auf angefangene Stapel. Gibt zurück, wie viele Platz hatten
function ruPut(k,n=1){const m=RU[k].m();let r=n;for(const q of S.ru)if(q[0]===k&&q[1]<m){const a=min(r,m-q[1]);q[1]+=a;r-=a}while(r>0&&S.ru.length<ruN()){const a=min(r,m);S.ru.push([k,a]);r-=a}if(r<n){dirty=true;ruPl=now}return n-r}
function ruTake(k,n=1){let r=n;for(let i=S.ru.length;i--&&r>0;){const q=S.ru[i];if(q[0]!==k)continue;const a=min(r,q[1]);q[1]-=a;r-=a;if(!q[1])S.ru.splice(i,1)}if(r<n)dirty=true;return n-r}
let ruPl=-9;
// Diese Dinge fliessen von selbst zwischen Flossen und Rucksack
const RUA={st:()=>capSt(),fi:()=>capFi(),mu:()=>muC(),pe:()=>peCap(),gi:()=>giCap},ruSum=k=>(S[k]|0)+ruCnt(k);
function ruFluss(){for(const k in RUA){const c=RUA[k](),v=S[k]|0;if(v>=c&&ruPut(k,1))S[k]=v-1;else if(v<1&&ruCnt(k))S[k]=ruTake(k,max(1,c-1))}}
// Etwas bekommen: erst in die Flossen, dann in den Rucksack, der Rest fällt hin
function ruGib(k,n=1){if(RUA[k]){const a=min(n,max(0,RUA[k]()-(S[k]|0)));S[k]=(S[k]|0)+a;n-=a}if(n>0&&k[0]==='h'&&!S.hd){S.hd=+k[1];n--}if(n>0)n-=ruPut(k,n);dirty=true;if(n>0)ruWirf([[k,n]]);return n}

// ───────── Am Körper ─────────
// Alles, was man an sich hat, lässt sich ablegen. Neues hier eintragen: [Schlüssel, Ablegen]. Schlüssel aus RK lassen sich nicht einpacken
const RK={gl:{n:'Wander\u00adglocke',g:'M7 16c0-8 1-11 5-11s5 3 5 11l2 2H5zM10 20h4M12 3v2',t:'Bimmelt bei jedem Schritt. Wer gewinnt, bekommt sie wieder.'},
 ri:{n:'Fussring',g:'M12 12m-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0',t:'Von der Forschung. Leuchtet.'},
 ka:{n:'Kari',g:'M5 14c0-5 4-8 8-8l5 3-3 2c1 5-3 8-6 8s-4-2-4-5zM11 10h.1',t:'Fliegt zurück ins Nest.'},
 dy:{n:'Dynamit',g:'M8 9h8v12H8zM8 13h8M12 9c0-4 4-2 4-6',t:'Ganz sanft hinlegen.'},
 br:{n:'Brocken',g:'M4 16l3-8 6-3 6 5 1 7-6 3H7z',t:'Panade am Stück.'},
 mo:{n:'Maulwurf',g:'M5 18c0-9 3-12 7-12s7 3 7 12zM9 11h.1M15 11h.1M12 14v1',t:'Schwimmt zurück.'},
 ga:{n:'Geschenk',g:RUG.fund,t:'Für jemanden mit Gefühl.'},
 zu:{n:'Zutat',g:RUG.teller,t:'Der Koch schaut schon.'},
 pa:{n:'Panade',g:RUG.teller,t:'Knusprig. Schützt noch ein wenig.'},
 wo:{n:'Wolle',g:'M7 16a4 4 0 0 1-1-8 5 5 0 0 1 9-2 4 4 0 0 1 4 7 4 4 0 0 1-5 4 5 5 0 0 1-7-1z',t:'Kratzt.'},
 fu:{n:'Ding auf dem Kopf',g:RUG.hut,t:'Sitzt wie angegossen. Leider.'},
 rk:{n:'Riesen\u00adkostüm',g:RUG.tuch,t:'Eine Nummer zu gross. Oder zwölf.'},
 et:{n:'Etikett',g:'M3 12l9-9h8v8l-9 9zM16 8h.1',t:'Santa merkt es bestimmt nicht.'},
 ye:{n:'Yetifell',g:RUG.tuch,t:'Zurück an den Yeti. Er wartet schon.'},
 ku:{n:'Preiskuh',g:'M5 8c0-3 3-3 3-1h8c0-2 3-2 3 1l-2 3v4c0 4-2 6-5 6s-5-2-5-6v-4zM10 16h.1M14 16h.1',t:'Läuft dir nach. Klapsen gibt Milch.'},
 hs:{n:'Heisses Schnitzel',g:RUG.teller,t:'Es zischt. Fallen lassen!'}},ruD=k=>RU[k]||RK[k];
const ruExtra=()=>{const l=[],f=(an,k,fn)=>{if(an)l.push([k,fn])};f(ZS.gl,'gl',()=>{ZS.gl=0;ZS.gm=0;toast('Diese Stille.')});f(S.ring,'ri',()=>{S.ring=0;ruGar('ri')});
 f(P.kar,'ka',()=>{P.kar=0;SFX.karip()});f(P.dyn,'dy',()=>P.dyn=0);f(P.br?.length,'br',()=>P.br=[]);f(P.mol,'mo',()=>P.mol=0);f(P.gab,'ga',()=>P.gab=null);f(KO_S.on&&KO_S.z>=0,'zu',()=>KO_S.z=-1);f(P.pan>now,'pa',()=>{P.pan=0;SFX.knusper()});f(P.qvW>now,'wo',()=>P.qvW=0);f(P.qvH>now,'fu',()=>P.qvH=0);f(P.trk&&P.mode<5,'rk',()=>P.trk=0);f(ZS.et,'et',()=>ZS.et=0);
 const E=ZE[8];f(E&&zeU(8).an&&E.n===zeU(8).n&&E.y===NET.me&&!E.e,'ye',()=>act('zs','yf','y'));f(ZS.kuh,'ku',()=>{ZS.kuh=0;SFX.muh();toast('Sie geht heim. Ohne sich umzudrehen.')});
 const H_=ZE[13];f(H_&&zeU(13).an&&H_.n===zeU(13).n&&H_.h===NET.me&&!H_.e,'hs',()=>act('zs','hs','b0'));return l};
// Kleiderhaken: abgelegte Hüte gehen nicht verloren
const ruGar=k=>{if(!S.gar.includes(k))S.gar.push(k);dirty=true};
function ruAn(k){if(!S.gar.includes(k))return;S.gar=S.gar.filter(q=>q!==k);if(k==='ri')S.ring=1;else{if(S.wear>0)ruGar('w'+S.wear);S.wear=ruW=+k.slice(1);P.fa=0}puff(P.x,P.y+.8,P.z,12,2,2);SFX.gate();dirty=true}
function ruAb(q){const k=q[0],a=k[0];if(k in RUA){const n=S[k]|0;S[k]=0;ruWirf([[k,n]])}else if(RK[k])q[1]();else if(a==='w'){q[1]();ruGar(k)}else{q[1]();ruWirf([[k,1]])}SFX.swing();puff(P.x,P.y+.8,P.z,8,2,2);inc('ruab');dirty=true}
const ruHand=()=>Object.keys(RUA).filter(k=>S[k]>0).map(k=>[k,()=>S[k]=0,S[k]|0]);
const ruKoerper=()=>{const l=ruExtra();if(S.hd)l.push(['h'+S.hd,()=>S.hd=0]);if(S.gk)l.push(['s'+S.gk,()=>S.gk=0]);if(S.wear>0)l.push(['w'+S.wear,()=>{S.wear=0;ruW=0}]);if(P.tu)l.push(['t'+P.tu,()=>P.tu=0]);if(P.bd&&P.mode!==28)l.push(['b'+P.bd,()=>P.bd=0]);if(P.rol&&P.mode===30)l.push(['ro',()=>{P.rol=0;P.mode=0;P.roll=P.pitch=0}]);if(P.gl)l.push(['g'+P.gl,()=>P.gl=0]);P.es.forEach((k,i)=>l.push(['e'+k,()=>P.es.splice(i,1)]));if(P.zw)l.push(['zw',()=>P.zw--]);return l.filter(q=>ruD(q[0]))};
let ruW=0; // zuletzt gesehene Verkleidung
function ruRein(q){if(ruPut(q[0],1)){q[1]();SFX.swing();inc('ruein');return true}SFX.no();toast(rk('ruck')?'Der Rucksack ist voll.':'Dafür brauchst du einen Rucksack.');return false}
const ruVerb=k=>{const a=k[0];return RUA[k]?'':a==='e'?inG(P.x,P.z)&&P.es.length<tabC()?'In die Flossen':'Essen':a==='g'?k==='gs'?'Trinken':'Schlecken':a==='w'?'Anziehen':a==='h'?'In die Flosse':a==='f'?'':k==='kr'?'Freilassen':k==='zw'?'Aufwecken':k==='re'?'Weitergeben':k==='kk'?'Verhandeln lassen':'Herausnehmen'};
function ruRaus(i){const q=S.ru[i];if(!q)return false;const k=q[0],a=k[0],n=+k[1],nein=t=>{SFX.no();toast(t);return false},geht=P.mode===0||P.mode===1||P.mode===3&&(a==='e'||a==='g'||a==='w'||a==='h');if(!ruVerb(k)||!geht)return geht?false:nein('Jetzt geht das nicht.');
 // Tauschen: was du gerade trägst, wandert in das frei werdende Fach
 const tausch=(alt,fn)=>{ruTake(k,1);if(alt)ruPut(alt,1);fn();SFX.gate();inc('ruaus');return true};
 if(ruCnt('kr')&&k!=='kr'&&Math.random()<.22)setTimeout(ruZwick,250);
 if(a==='h')return tausch(S.hd?'h'+S.hd:'',()=>{S.hd=n;ruHilf()});
 if(a==='w'){const w=+k.slice(1);return tausch(S.wear>0?'w'+S.wear:'',()=>{S.wear=ruW=w;P.fa=0;puff(P.x,P.y+.8,P.z,12,2,2)})}
 if(a==='s')return tausch(S.gk?'s'+S.gk:'',()=>{S.gk=n;if(!inG(P.x,P.z))toast('Für den Berg.')});
 if(a==='t')return tausch(P.tu?'t'+P.tu:'',()=>P.tu=n);
 if(k==='ro'){if(P.mode!==0||!ruRoll())return nein('Hier rollt nichts. Am Strand und in Klapswil schon.');return tausch(P.bd?'b'+P.bd:'',()=>{P.bd=0;P.rol=1;P.mode=30;P.pitch=0;if(P.z>LZW)inc('rstadt')})}
 if(a==='b'){if(!strand())return nein('Das Brett will ans Meer.');return tausch(P.bd?'b'+P.bd:'',()=>P.bd=n)}
 if(k==='re'||k==='kk')return boWeiter(k);
 if(k==='gs'){ruTake(k,1);S.en=min(magen(),S.en+8);P.hz=max(0,P.hz-20);SFX.ruelps();toast('Lauwarm. Mit Sandkorn.');inc('rsuppe');return true}
 if(a==='g'){if(P.gl)return nein('Eins nach dem anderen.');ruTake(k,1);P.gl=n;P.glT=now+42;P.glM=now+99;if(!strEat())P.gl=0;return true}
 if(a==='e'){ruTake(k,1);if(inG(P.x,P.z)&&P.es.length<tabC()&&P.mode!==3){P.es.push(n);SFX.fish()}else{S.en=min(magen(),S.en+FEN[n]);SFX.eat();inc('schmaus');puff(P.x,P.y+1,P.z,6,1.5,2);if(n===0||n===6)P.kof=max(P.kof||0,now+9)}return true}
 if(k==='zw'){if(P.z<LZW)return nein('«Hier hat es keinen Rasen.» Er bleibt drin.');if((P.zw|0)>=zMax())return nein('Mehr Zwerge folgen dir nicht.');ruTake(k,1);P.zw=(P.zw|0)+1;SFX.plopp();toast('«Endlich Luft!»');return true}
 if(k==='kr'){ruTake(k,1);const o=ruNah(11);SFX.klick();if(o&&Math.random()<.85){ruHau(o,o.x-P.x,o.z-P.z,2);toast('Zwick!',1);inc('rkrebs')}else ruZwick();return true}
 return false}
const ruRoll=()=>strand()||P.z>LZW&&!vBord();
function ruZwick(){if(P.mode>1)return;SFX.klick();SFX.squawk();toast('Der Krebs hat dich erwischt.');P.vy=7;P.y+=.1;toAir(0);inc('rzwick')}
let ruHT={};function ruHilf(){const h=S.hd;if(ruHT[h]||!h)return;ruHT[h]=1;toast(['','Stillstehen und graben.','Klaps schiesst die Saugglocke ab.','Im Fallen Springen halten.'][h])}

// ───────── Leute in der Nähe, egal ob Strand oder Stadt ─────────
const ruLeu=()=>vBord()?[[],0]:P.z>LZW-30?[LEU_S,1]:strand()?[BP,0]:[[],0];
const ruFrei=o=>!(o.fl>now)&&o.k!=='c'&&!o.kl;
function ruNah(R,x=P.x,z=P.z,y=P.y,H_=2.4){const[L]=ruLeu();let b=null,bd=R;for(const o of L){if(!ruFrei(o))continue;const d=hypot(o.x-x,o.z-z);if(d<bd&&abs(o.y-y)<H_){bd=d;b=o}}return b}
function ruHau(o,dx,dz,k){const l=hypot(dx,dz)||1;act(ruLeu()[1]?'lsk':'srk',o.i,o.k==='k'?6:k,r2(dx/l),r2(dz/l))}

// ───────── Liegengebliebenes ─────────
const LOOT=new Map(),RUM={};let ruSeq=0;
const RUBG=merge([[sph(16,12),'#b98446',M4(0,.2,0,0,0,0,.24,.21,.22)],[cyl(.07,.13,.12,12),'#b98446',M4(0,.42,0)],[new T.TorusGeometry(.085,.022,6,14),'#e8364f',M4(0,.39,0,PI/2)]]),
 WZG=[null,
  merge([[cyl(.022,.022,.85,8),'#c98f52',M4(0,.1,0)],[cyl(.022,.022,.2,8),'#c98f52',M4(0,.53,0,0,0,PI/2)],[LOFT([[0,.22,.03,0],[.2,.24,.035,.01],[.36,.04,.02,.02]],12).rotateX(PI),'#9fb0c8',M4(0,-.28,0)]]),
  merge([[cyl(.026,.026,.8,8),'#c98f52',M4(0,.16,0)],[new T.SphereGeometry(.17,20,10,0,TAU,0,PI/2),'#d8322f',M4(0,-.36,0,0,0,0,1,1.05,1)],[new T.TorusGeometry(.165,.025,8,22),'#a81f2a',M4(0,-.36,0,PI/2)],[cyl(.06,.09,.08,12),'#d8322f',M4(0,-.18,0)]]),
  merge([[cyl(.016,.016,.95,8),'#33406e',M4(0,.05,0)],[new T.TorusGeometry(.06,.016,6,12,PI),'#c98f52',M4(.06,-.42,0,0,0,PI)],[new T.ConeGeometry(.075,.62,10),'#a045e0',M4(0,.2,0)]])],
 SCHUG=merge([[new T.SphereGeometry(.95,24,8,0,TAU,0,PI*.36),p=>floor((atan2(p.x,p.z)/TAU+.5)*8)%2?'#a045e0':'#ffd23d',M4(0,0,0)],[new T.SphereGeometry(.93,24,8,0,TAU,0,PI*.36).scale(1,1,1),'#7a2fb0',M4(0,-.01,0)],[cyl(.018,.018,1.15,8),'#33406e',M4(0,.4,0)],[sph(8,6),'#ffd23d',M4(0,.97,0,0,0,0,.035)]]);
const SCHM_R=SHINY.clone();SCHM_R.side=T.DoubleSide;SCHM_R.onBeforeCompile=SHINY.onBeforeCompile;SCHM_R.customProgramCacheKey=SHINY.customProgramCacheKey;
for(const g of[RUBG,SCHUG,...WZG])g&&SHARED.add(g);
const ruGeo=k=>k==='kk'?KRBG:k==='w31'?WEAR[31]:k==='st'?PEBG:k==='fi'?FISHG:k==='mu'?MUG[0]:k==='kr'?KRBG:k==='zw'?ZWG:k[0]==='h'?WZG[+k[1]]:k[0]==='e'?FOG[+k[1]]:k[0]==='s'?GEARB[+k[1]]:RUBG;
const ruMat=k=>k==='zw'?HFM:SHINY;
// Eigene Dinge hinlegen; e = Kraft, mit der sie davonfliegen
function ruWirf(l,e=1.6){for(let i=0;i<l.length;i+=6)act('rla',r2(P.x),r2(P.y),r2(P.z),l.slice(i,i+6),floor(Math.random()*1e6),e)}
function ruLoot(by,x,y,z,l,s,e){const r=rng(s),t=String(by).slice(0,8);l.slice(0,10).forEach((q,i)=>{if(!ruOk(q))return;const id=t+s+'-'+i;if(LOOT.has(id))return;if(LOOT.size>50){const f=LOOT.keys().next().value;LOOT.get(f).o.removeFromParent();LOOT.delete(f)}const a=r()*TAU,d=e*(.6+r()*.6),o=mesh(ruGeo(q[0]),ruMat(q[0]));o.scale.setScalar(q[0]==='st'?1.4:q[0]==='fi'?1.6:q[0]==='mu'?.24:q[0]==='zw'?.8:1);scene.add(o);LOOT.set(id,{k:q[0],n:num(q[1],1,30,1)|0,x0:x,y0:y+.8,z0:z,x:x+sin(a)*d,z:z+cos(a)*d,t:0,bis:now+80,w:now+(by===NET.me?5:1.2),o})})}
function ruLootTick(dt){for(const[id,q]of LOOT){if(now>q.bis){q.o.removeFromParent();LOOT.delete(id);continue}q.t=min(1,q.t+dt*1.7);const u=q.t;if(u<1||q.y===undefined){q.y=max(gl(q.x,q.z,q.y0+1.5),-.1);q.o.position.set(lerp(q.x0,q.x,u),lerp(q.y0,q.y+.12,u)+sin(u*PI)*1.6,lerp(q.z0,q.z,u));q.o.rotation.set(u*TAU,u*9,0)}else{q.o.position.y=q.y+.14+sin(now*3+q.x)*.05;q.o.rotation.set(0,now*.9+q.x,0);
   if(play&&now>q.w&&P.mode<5&&P.mode!==2&&hypot(q.x-P.x,q.z-P.z)<1.15&&abs(q.y-P.y)<1.6){const pl=RUA[q.k]?RUA[q.k]()-(S[q.k]|0):q.k[0]==='h'&&!S.hd?1:0,m=RU[q.k].m(),fr=pl+max(0,ruN()-S.ru.length)*m+S.ru.reduce((s,a)=>a[0]===q.k?s+m-a[1]:s,0);if(fr<q.n){if(now>(P.ruT||0)){P.ruT=now+4;SFX.no();toast(rk('ruck')?'Der Rucksack ist voll.':'Dafür brauchst du einen Rucksack.')}}else{act('rln',id);ruGib(q.k,q.n);SFX.fish();toast(RU[q.k].n+(q.n>1?' × '+q.n:''))}}}}}

// ───────── Werkzeuge liegen in der Welt, bis du sie hast (auf der Startinsel bewusst keine im Freien) ─────────
const WZO=[[1,-88,262,9],[1,-30,405,60],[2,RS[0]-7,RS[1]+6,FY+.5],[2,16,520,60],[2,-86,302,9],[3,34,300,9],[3,-12,566,60]].map(([k,x,z,y],i)=>{const o=mesh(WZG[k],SHINY);o.scale.setScalar(1.25);o.visible=false;scene.add(o);return{k,x,z,y0:y,o,i}});
const wzHab=k=>S.hd===k||ruCnt('h'+k)>0;
function wzTick(){for(const q of WZO){const d=hypot(q.x-cam.position.x,q.z-cam.position.z);q.o.visible=d<90&&!wzHab(q.k)&&(!P.ab||d>20);if(!q.o.visible)continue;q.y=gl(q.x,q.z,q.y0);q.o.position.set(q.x,q.y+.75+sin(now*2+q.i)*.08,q.z);q.o.rotation.set(0,now*1.1,.25)}}

// ───────── Schaufel ─────────
const GRB=[];const grabOk=()=>P.mode===0&&P.sp<.6&&!P.ab&&(P.z>-165||inL(P.x,P.z))&&P.y>.25&&gl(P.x,P.z,P.y)<=H(P.x,P.z)+.08&&!fNear(P.x,P.z)&&!inR(P.x,P.z,30)&&!(P.z>LZW&&(aufStr(P.x,P.z)||HAUS.some(h=>abs(P.x-h.x)<h.X+.5&&abs(P.z-h.z)<h.Z+.5)))&&!GRB.some(g=>hypot(g[0]-P.x,g[1]-P.z)<3)&&!(S.nest&&nD()<3);
function graben(){const x=P.x+sin(P.yaw)*.7,z=P.z+cos(P.yaw)*.7;GRB.push([P.x,P.z]);if(GRB.length>12)GRB.shift();inc('rgrab');gain(4);let r=Math.random(),k='',n=1;const fehlt=[0,1,2,3,4,5,6,7].filter(i=>!((S.fu|0)>>i&1)&&!ruCnt('f'+i));
 if(S.s.rgrab===2)r=.75; // der zweite Versuch zeigt, dass es Fundstücke gibt
 act('rgr',r2(x),r2(z));
 if(r<.26){k='st';n=1+(Math.random()*2|0)}else if(r<.4){k='mu';n=2}else if(r<.47)k='pe';else if(r<.54){k='fi';toast('Ein Fisch. Er ist genauso überrascht.')}
 else if(r<.61){toast('Ein Geysir!',1);SFX.whoosh();puff(P.x,P.y,P.z,60,2,12,3,1.6);P.vy=17;P.y+=.1;toAir(0);P.launch=true;inc('rgeysir');return}
 else if(r<.66){ruZwick();return}
 else if(r<.9&&fehlt.length){k='f'+pick(fehlt);inc('rfund');toast(RU[k].n+'!',1)}
 else if(r<.95&&rk('ruck')&&P.z>150){k='zw';toast('Ein vergrabener Zwerg. «Ich hatte ein Schläfchen.»')}
 else{toast(pick(['Erde. Mehr Erde.','Ein Regenwurm grüsst.','Hier hat schon jemand gegraben.','Ein Zettel: «Zu spät. Gustav»']));SFX.stone();return}
 SFX.fish();if(!k.startsWith('f')||k==='fi')toast(RU[k].n+(n>1?' × '+n:''));ruGib(k,n)}

// ───────── Saugglocke ─────────
const SEIL=new Map(),SEIM=new T.MeshBasicMaterial({color:'#f4e6c8'}),SEIG=cyl(1,1,1,6);SHARED.add(SEIG);
function saug(){if(S.hd!==2||![0,1,4].includes(P.mode)||P.slapCd>0||P.ab)return false;
 P.slapCd=.8;P.slaps++;avatar&&(avatar.u.slap=.3);SFX.plopp();const e=clamp(.62-camPit,-.35,1.25),w=camYaw,dx=sin(w)*cos(e),dy=sin(e),dz=cos(w)*cos(e),R=20+rk('werk')*8,x0=P.x,y0=P.y+.9*scl(),z0=P.z,[L]=ruLeu();P.yaw=w;let x=x0,y=y0,z=z0,hit=0;
 for(let s=.8;s<R;s+=.3){x=x0+dx*s;y=y0+dy*s;z=z0+dz*s;
  const o=L.find(o=>ruFrei(o)&&hypot(o.x-x,o.z-z)<.75&&y>o.y-.1&&y<o.y+2.3);if(o){hit=1;act('rsg',r2(x),r2(y),r2(z));ruHau(o,-dx,-dz,pick([3,4,5]));toast('Mitten ins Gesicht!',1);inc('rsaug');return true}
  for(const r of remotes.values())if(hypot(r.x-x,r.z-z)<.7&&y>r.y-.1&&y<r.y+1.6){act('rsg',r2(x),r2(y),r2(z),r.id,r2(-dx),r2(-dz));inc('rsaug');gain(6);return true}
  if(!inWorld(x,z))break;const b=aIn(x,y,z,.02),g=gl(x,z,y+.35);if(b||y<g+.04){hit=1;if(s<1.6)break;P.sg={x:x-dx*.55,y:b?y:max(g,y),z:z-dz*.55,b:b?b.y1:0,dx:sin(w),dz:cos(w),t:0,s};P.mode=40;P.pitch=P.roll=0;P.vx=P.vy=P.vz=0;P.ride=null;inc('rzug');act('rsg',r2(x),r2(y),r2(z));SFX.gate();return true}}
 act('rsg',r2(x),r2(y),r2(z));if(!hit&&now>(P.sgT||0)){P.sgT=now+9;toast('Zu weit weg.')}return true}
// Mode 40: am Seil. Erst hin, dann an der Wand hoch und aufs Dach
function seilTick(dt){const g=P.sg;if(!g){toAir(0);return}g.t+=dt;P.yaw+=adiff(atan2(g.dx,g.dz),P.yaw)*min(1,dt*12);const los=(vy,v=0)=>{P.sg=null;P.vx=g.dx*v;P.vz=g.dz*v;P.vy=vy;P.y+=.05;toAir(0);P.safe=max(P.safe,now+.6)};
 if(I.jp||g.t>3.5){los(6,4);return}
 if(!g.an){const x=g.x-P.x,y=g.y-P.y,z=g.z-P.z,d=hypot(x,y,z),v=min(d,dt*(17+rk('werk')*4));P.sp=9;if(d>.35){P.x+=x/d*v;P.y+=y/d*v;P.z+=z/d*v;return}g.an=1;SFX.klatsch();shake=max(shake,.12);
  if(!g.b){P.y=max(P.y,gl(P.x,P.z,P.y+.6));los(3,2);return}if(g.b-P.y>9||gl(P.x,P.z,g.b+1)>P.y+.8){los(4,-1.5);return}}
 P.y+=dt*8;P.sp=3;if(P.y>g.b+.25){const x=P.x+g.dx*1.2,z=P.z+g.dz*1.2,h=gl(x,z,g.b+4);P.x=x;P.z=z;P.y=max(P.y,h+.1);SFX.up();inc('rdach');los(2,1)}}
function seile(dt){for(const[id,q]of SEIL){q.t-=dt;const a=id===NET.me?P:remotes.get(id);if(q.t<=0||!a){q.o.visible=q.p.visible=false;if(!a){q.o.removeFromParent();q.p.removeFromParent();SEIL.delete(id)}continue}_t.set(a.x,a.y+.8,a.z);_q.set(q.x,q.y,q.z);q.p.position.copy(_q);const l=_t.distanceTo(_q);q.o.visible=q.p.visible=l>.6;q.o.position.copy(_t).lerp(_q,.5);q.o.scale.set(.025,l,.025);_q.sub(_t).normalize();q.o.quaternion.setFromUnitVectors(ruUP,_q);q.p.quaternion.setFromUnitVectors(ruUP,_q.negate())}}
const ruUP=new V3(0,1,0);

// ───────── Regenschirm ─────────
function schirm(dt){if(S.hd!==3||!I.jump||P.kd||P.vy>-1.2||P.mode!==4)return;const mx_=sin(camYaw)*I.y-cos(camYaw)*I.x,mz=cos(camYaw)*I.y+sin(camYaw)*I.x;if(!(P.seg>now-.2)){SFX.whoosh();inc('rschirm')}P.seg=now;P.vy=lerp(P.vy,-1.7,1-exp(-dt*26));P.vx=lerp(P.vx,mx_*7.5,dt*1.8);P.vz=lerp(P.vz,mz*7.5,dt*1.8);P.launch=false}

// ───────── Auskippen und Verlieren ─────────
function kippen(){const v=rk('kipp');if(!v)return;if(S.ru.length<3||now<(P.kiT||0)||P.mode>1){SFX.no();toast(S.ru.length<3?'Da ist zu wenig drin.':P.mode>1?'Jetzt geht das nicht.':'Kurz verschnaufen.');return}
 P.kiT=now+10;const l=S.ru.map(q=>q.slice()),n=l.length;S.ru=[];dirty=true;act('rki',r2(P.x),r2(P.y),r2(P.z),l,floor(Math.random()*1e6),v);const R=4+v*1.6+n*.25,[L]=ruLeu();let t=0;for(const o of L){if(t>5)break;if(ruFrei(o)&&hypot(o.x-P.x,o.z-P.z)<R&&abs(o.y-P.y)<2.4){ruHau(o,o.x-P.x,o.z-P.z,pick([2,3,5]));t++}}
 for(const o of NPC){if(t>6)break;if(o.k!=='o'&&o.st!==2&&hypot(o.x-P.x,o.z-P.z)<R&&abs(o.y-P.y)<2){const d=hypot(o.x-P.x,o.z-P.z)||1;act('slap','#'+o.i,r2((o.x-P.x)/d),r2((o.z-P.z)/d),10);t++}}
 inc('rkipp');gain(10+t*5);toast(t?'Ausgekippt! '+t+(t>1?' umgehauen':' umgehauen'):'Ausgekippt!',1);P.vy=6;P.y+=.1;toAir(0);P.launch=true;P.tr=.1}
function ruFall(){if(!S.ru.length||Math.random()>.2+.4*ruFill())return;const q=pick(S.ru),k=q[0];if(boFang(k))return;ruTake(k,1);ruWirf([[k,1]],2.2);toast(RU[k].n+' verloren!')}
const ruListe=()=>S.ru.length?RU[pick(S.ru)[0]].n:'';

// ───────── Kontext ─────────
function ruCtx(){if(P.mode!==0&&P.mode!==1)return null;
 for(const q of WZO)if(q.o.visible&&hypot(q.x-P.x,q.z-P.z)<1.9&&abs(q.y-P.y)<2)return{t:'wz'+q.k,f:()=>{if(S.hd&&!ruPut('h'+S.hd,1)&&rk('ruck'))toast('Eine Flosse, ein Werkzeug.');S.hd=q.k;SFX.up();gain(S.s['rw'+q.k]?0:15);inc('rw'+q.k);dirty=true;ruHilf()}};
 if(rk('ruck'))for(const r of remotes.values())if(r.ru&&r.ru.n&&!r.safe&&hypot(r.x-P.x,r.z-P.z)<1.8&&abs(r.y-P.y)<1.4&&(P.x-r.x)*sin(r.yaw)+(P.z-r.z)*cos(r.yaw)<0)return{t:'pluend',k:r.id,h:1.6-rk('dieb')*.35,f:()=>act('rpl',r.id,S.name)};
 if(rk('ruck')&&!ruCnt('kr')&&S.ru.length<ruN()&&strand())for(const k of KRB)if(!(k.wg>now)&&hypot(k.x-P.x,k.z-P.z)<1.5)return{t:'krpack',k:k.i,f:()=>{k.wg=now+80;ruPut('kr',1);SFX.klick();toast('Der Krebs sitzt. Noch.');inc('rkrp')}};
 {const i=[0,1,2,3,4,5,6,7].find(i=>ruCnt('f'+i));if(i!==undefined&&(inLab(P.x,P.z)||P.z>LZW&&(()=>{const m=hTyp('museum'),[a,b]=m?hsL(m,P.x,P.z):[99,99];return m&&abs(a)<m.b/2&&abs(b)<m.t/2})()))return{t:'fundab',k:i,h:.4,f:()=>{ruTake('f'+i,1);const neu=!((S.fu|0)>>i&1);S.fu=(S.fu|0)|1<<i;const n=[0,1,2,3,4,5,6,7].filter(j=>S.fu>>j&1).length;gain(neu?35:8);SFX.up();inc('rmus');toast(RU['f'+i].n+' ausgestellt. '+n+' von 8',1);if(neu&&n===8){S.pts+=2;confetti(P.x,P.y+3,P.z,80);setTimeout(()=>toast('Sammlung komplett! Zwei Fähigkeitspunkte',1),1200)}dirty=true}}}
 if(S.hd===1&&grabOk())return{t:'graben',h:1.15-rk('werk')*.35,f:graben};
 return null}

// ───────── Ereignisse ─────────
const ev12=onEvent;onEvent=(e,by)=>{const[k,a,b,c,d,f,g]=e,my=by===NET.me;
 if(k==='rla'||k==='rki'){if(!Array.isArray(d))return;const x=num(a,-300,570),y=num(b,-60,300),z=num(c,-560,1300);ruLoot(by,x,y,z,d,num(f,0,1e6)|0,k==='rki'?3+num(g,1,2,1)*1.2:num(g,.5,4,1.6));
  if(k==='rki'){sfxAt('klatsch',x,z);sfxAt('teller',x,z);puff(x,y+.8,z,50,6,6);const D_=hypot(P.x-x,P.z-z);if(!my&&play&&D_<4+num(g,1,2,1)*1.6&&abs(P.y-y)<2)hitMe((P.x-x)/(D_||1),(P.z-z)/(D_||1),9,(remotes.get(by)?.name||'Jemand')+' hat ausgekippt')}}
 else if(k==='rln'){const q=LOOT.get(a);if(q){q.o.removeFromParent();LOOT.delete(a);puff(q.x,(q.y||q.y0)+.2,q.z,6,1.5,2)}}
 else if(k==='rgr'){const x=num(a,-300,570),z=num(b,-560,850);if(hypot(x-P.x,z-P.z)<60){puff(x,H(x,z)+.1,z,26,2.4,4);sfxAt('stone',x,z)}}
 else if(k==='rsg'){const x=num(a,-300,570),y=num(b,-60,300),z=num(c,-560,1300);let q=SEIL.get(by);if(!q){q={o:mesh(SEIG,SEIM,false),p:mesh(WZG[2],SHINY,false)};q.o.frustumCulled=false;scene.add(q.o,q.p);SEIL.set(by,q)}Object.assign(q,{x,y,z,t:my&&P.mode===40?1.2:.5});sfxAt('klatsch',x,z);
  if(d===NET.me&&!my)hitMe(num(f,-1,1),num(g,-1,1),9,(remotes.get(by)?.name||'Jemand')+' hat dich angesaugt')}
 else if(k==='rpl'){if(a!==NET.me||my)return;const n=remotes.get(by)?.name||'Jemand';if(ruCnt('zw')||ruCnt('kr')){act('rab',by,ruCnt('zw')?1:2);toast((ruCnt('zw')?'Dein Zwerg':'Dein Krebs')+' hat '+n+' erwischt!',1);gain(12);return}
  if(!S.ru.length||boDieb(by,n))return;const q=pick(S.ru)[0];ruTake(q,1);act('rgb',by,q);toast(n+' klaut dir: '+RU[q].n);SFX.rip()}
 else if(k==='rgb'){if(a!==NET.me||my||!ruOk([b,1]))return;ruGib(b,1);inc('rklau');gain(14);SFX.fish();toast('Beute: '+RU[b].n,1)}
 else if(k==='rab'){if(a!==NET.me||my)return;P.safe=0;hitMe(-sin(P.yaw),-cos(P.yaw),8,b===1?'Ein Zwerg im Rucksack':'Ein Krebs im Rucksack')}
 else ev12(e,by)};

// ───────── Aussehen ─────────
const RUC=['#e8364f','#ff8a1f','#2f6bff'],RUKG=[0,1,2].map(i=>{const c=RUC[i],d=mixc(c,'#000000',.35),l=mixc(c,'#ffffff',.3),h=.42+i*.08,w=.44+i*.07;return merge([[RBX(w,h,.28),c,M4(0,0,0)],[RBX(w*1.04,h*.3,.31),d,M4(0,h*.42,-.005)],[RBX(w*.66,h*.42,.1),l,M4(0,-h*.2,-.16)],[RBX(.06,.09,.03),'#ffd23d',M4(0,h*.22,-.165)],[new T.TorusGeometry(.06,.016,6,12,PI),d,M4(0,h*.56,.04)],...(i?[-1,1].map(s=>[RBX(.09,h*.5,.18),l,M4(s*(w/2+.03),-h*.18,0)]):[]),...(i>1?[[cyl(.075,.075,w*1.05,12),'#ffd23d',M4(0,h*.68,0,0,0,PI/2)]]:[])])}),
 BRKG=merge([[sph(16,12),p=>abs(p.x)<.02?'#fff':'#19a0d8',M4(0,0,0,0,0,0,.19,.75,.035)]]);
for(const g of[...RUKG,BRKG])SHARED.add(g);
// Träger folgen der Körperform: um jede Flosse eine Schlaufe
const RUQ0={at:(a,y)=>({x:.42*sin(a),y,z:.42*cos(a)})},ruTrag=(q,fy,ch)=>{const g=merge([-1,1].map(s=>{const l=[[2.75,.02],[2.35,.13],[1.75,.17],[1.15,.13],[.85,0],[.9,-.17],[1.3,-.31],[1.95,-.33],[2.6,-.24]].map(([a,d])=>{const p=q.at(a,fy+d),k=ch?1.08:1.02;return[p.x*k*s,p.y,p.z*k]});return[TUB(l,.026,7,40),'#4a2d1e']}));SHARED.add(g);return g};
const RUGU=['b','s','kr','zw','fi','h'],ruGuck=()=>{const l=[];for(const g of RUGU){const q=S.ru.find(q=>g==='b'||g==='s'||g==='h'?q[0][0]===g&&q[0]!=='st':q[0]===g);if(q&&l.length<3)l.push(q[0])}return l};
const ruPack=()=>rk('ruck')||S.hd?[rk('ruck'),round(ruFill()*4),S.hd|0,ruGuck(),S.ru.length,P.seg>now-.15&&S.hd===3?1:0,(S.bok|0)>1?S.ru.map(q=>q[0]).join('.'):0]:null;
const ruLies=q=>Array.isArray(q)?{l:num(q[0],0,3)|0,f:num(q[1],0,4)|0,h:num(q[2],0,3)|0,g:(Array.isArray(q[3])?q[3]:[]).slice(0,3).filter(k=>Object.hasOwn(RU,k)),n:num(q[4],0,10)|0,o:q[5]===1,b:typeof q[6]==='string'?q[6].split('.').slice(0,10).filter(k=>Object.hasOwn(RU,k)):null}:null;
function ruPose(o,q,mode){const u=o.u,ch=u.st===0,key=q?q.l+'|'+q.f+'|'+q.h+'|'+q.g:'';if(u.ruk!==key){u.ruk=key;for(const m of['rug','ruh','rus','rut'])if(u[m]){u[m].removeFromParent();u[m]=null}
  if(q&&q.l){const g=u.rug=new T.Group();g.add(mesh(RUKG[q.l-1],SHINY));g.children[0].scale.set(1+q.f*.05,1+q.f*.03,1+q.f*.16);const Q=u.q||RUQ0,fy=u.L.position.y;u.rut=mesh(Q.tr=Q.tr||ruTrag(Q,fy,ch),SHINY);u.b.add(u.rut);
   q.g.forEach((k,i)=>{const m=mesh(k[0]==='b'?BRKG:ruGeo(k),ruMat(k)),x=(i-(q.g.length-1)/2)*.2,y=.24+q.l*.04;if(k[0]==='b'){m.position.set(x,y+.32,.02);m.rotation.z=-x*.9}else if(k[0]==='s'){m.position.set(x,y+.28,0);m.rotation.set(-PI/2,0,.12);m.scale.setScalar(.7)}else if(k==='kr'){m.position.set(x,y+.02,-.02);m.scale.setScalar(.62);m.rotation.y=PI}else if(k==='zw'){m.position.set(x,y-.22,0);m.scale.setScalar(.62);m.rotation.y=PI}else if(k==='fi'){m.position.set(x,y+.08,0);m.rotation.set(-PI/2+.2,0,.3)}else{m.position.set(x,y+.2,0);m.rotation.set(PI,0,.15);m.scale.setScalar(.75)}m.userData.k=k;g.add(m)});
   g.position.set(0,ch?.6:.68,Q.at(PI,ch?.6:.68).z*(ch?1.08:1)-.1);u.b.add(g)}
  if(q&&q.h){const m=u.ruh=mesh(WZG[q.h],SHINY);m.position.set(-.05,-.42,.12);m.rotation.set(1.05,0,0);m.scale.setScalar(.95);u.R.add(m);if(q.h===3){const s=u.rus=mesh(SCHUG,SCHM_R);s.position.set(-.1,1.35,0);s.visible=false;u.b.add(s)}}}
 if(u.rug){const w=mode===0?sin(u.ph*2)*.05:0;u.rug.rotation.x=w;u.rut.visible=u.rug.visible=mode!==7&&mode!==31;const kr=u.rug.children.find(c=>c.userData.k==='kr');if(kr)kr.position.x+=(sin(now*5)*.02-kr.position.x%.02)*.1}
 if(u.ruh){const an=!!(q&&q.o);if(u.rus)u.rus.visible=an;u.ruh.visible=!an&&mode!==7&&!(mode===40);if(an)u.R.rotation.set(0,0,-2.7)}}

// ───────── Ablauf ─────────
let ruT=0,ruS=null,ruG=0,ruLv=-1,ruKrT=0;
function ruckTick(dt){
 if(ruS!==S){ruS=S;S.ru=(Array.isArray(S.ru)?S.ru:[]).filter(ruOk).slice(0,ruN());S.hd=num(S.hd,0,3)|0;S.fu=num(S.fu,0,255)|0;ruW=S.wear|0;ruLv=rk('ruck');ruG=0}
 ruLootTick(dt);seile(dt);wzTick();
 for(const r of remotes.values()){r.ru=ruLies(NET.room&&NET.room.peers().find(p=>p.peer===r.id)?.presence?.ru);if(r.o)ruPose(r.o,r.ru,r.mode)}
 if(avatar&&play)ruPose(avatar,ruLies(ruPack()),P.mode);
 if(!play)return;
 if(ruLv!==rk('ruck')){if(!ruLv)setTimeout(()=>toast(touch?'Dein Rucksack ist oben links.':gerA==='pad'?'Dein Rucksack: Steuerkreuz rechts':'Dein Rucksack: Taste T'),500);ruLv=rk('ruck')}
 // Neue Verkleidung angezogen: die alte kommt in den Rucksack
 if((S.wear|0)!==ruW){if(ruW>0&&S.wear>0&&!ruCnt('w'+ruW)){if(rk('ruck')&&ruPut('w'+ruW,1))toast(RU['w'+ruW].n+' eingepackt.');else ruGar('w'+ruW)}S.gar=S.gar.filter(k=>k!=='w'+S.wear);ruW=S.wear|0}
 if(P.rol&&P.mode===30&&P.z>LZW){const v=P.sp;if(v>4.5){const o=ruNah(1);if(o){ruHau(o,P.vx,P.vz,5);inc('rkegel')}}}
 if(S.hd===3)P.hz=max(0,P.hz-dt*3);
 if(now<ruT)return;ruT=now+.3;ruFluss();
 const gls=S.ru.find(q=>q[0][0]==='g'&&q[0]!=='gs'&&q[0]!=='gi');if(gls&&!rk('kuehl')){if(!ruG)ruG=now+75;else if(now>ruG){ruG=0;const k=gls[0];ruTake(k,1);ruPut('gs',1);SFX.blub();toast('Im Rucksack schwimmt es.');inc('rschmelz')}}else ruG=0;
 if(ruCnt('kr')){if(!ruKrT)ruKrT=now+40;else if(now>ruKrT){ruKrT=now+40;const q=S.ru.find(q=>q[0]==='fi'||q[0][0]==='e');if(q){ruTake(q[0],1);SFX.eat();toast('Aus dem Rucksack: Mampf.')}else{SFX.klick();if(Math.random()<.3)ruZwick()}}}else ruKrT=0;
 if(rk('kuehl')&&S.en<12&&(S.fi|0)>0&&P.mode<5&&P.mode!==2)eat();
 zbTick();ruKnopf();if(!$('ruckd').hidden)ruZeig()}

// ───────── Znünibox: liegt in der Forschungsstation. Hält Essen frisch, und der Hunger kommt langsamer ─────────
const ZBN=8,zbRein=k=>{if(!S.zb||S.zn.length>=ZBN)return false;S.zn.push(k);dirty=true;return true};
function zbEss(i=S.zn.length-1){const k=S.zn[i];if(!k)return false;if(S.en>magen()-3){toast('Du bist satt. Deckel zu.');return true}S.zn.splice(i,1);S.en=min(magen(),S.en+(k==='fi'?35:FEN[+k[1]]));inc('eat');SFX.eat();puff(P.x,P.y+1,P.z,6,1.5,2);dirty=true;return true}
function zbFuell(){let n=0;while(P.es.length&&zbRein('e'+P.es[P.es.length-1])){P.es.pop();n++}while(S.fi>0&&zbRein('fi')){S.fi--;n++}if(n)SFX.plopp();else SFX.no()}
// Sind die Flossen voll, wandert ein Fisch in die Box. So ist wieder Platz für den nächsten
let zbT=0;function zbTick(){if(!play||!S.zb||now<zbT||S.fi<capFi()||S.zn.length>=ZBN)return;zbT=now+.8;S.fi--;zbRein('fi');SFX.plopp();if(now>(P.zbT||0)){P.zbT=now+60;toast('Ab in die Znünibox. '+S.zn.length+' von '+ZBN)}}
const zbHtml=()=>S.zb?`<h3>Znünibox · ${S.zn.length} von ${ZBN}</h3><div class="rg">${S.zn.map((k,i)=>`<button class="rf" data-z="${i}" aria-label="${k==='fi'?'Fisch':FON[+k[1]]} essen">${ruSvg(k)}<b>${k==='fi'?'Fisch':FON[+k[1]]}</b></button>`).join('')}${'<div class="rf leer"></div>'.repeat(ZBN-S.zn.length)}</div><p>Antippen zum Essen. Mit der Box wirst du langsamer hungrig.</p>${(S.fi>0||P.es.length)&&S.zn.length<ZBN?'<div class="row"><button data-a="zin">Essen einpacken</button></div>':''}`:'';

// ───────── Fenster ─────────
let ruSel=null,ruHtml='';const ruSvg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ruD(k).g}"/></svg>`;
const ruNix=()=>!rk('ruck')&&!S.hd&&!S.zb&&!S.gar.length&&!ruKoerper().length;
function ruKnopf(){const b=$('brk'),r=rk('ruck');b.hidden=ruNix();b.setAttribute('aria-label',r?'Rucksack':'Ablegen');setT('rkn',r?S.ru.length+'/'+ruN():S.zb?S.zn.length+'/'+ZBN:'');b.classList.toggle('voll',!!r&&S.ru.length>=ruN());b.classList.toggle('pl',now-ruPl<.5)}
function ruZeig(){const n=ruN(),kb=[...ruKoerper(),...ruHand()],z=(q,i,w)=>`<button class="rf" data-${w}="${i}" aria-pressed="${ruSel===w+i}">${ruSvg(q[0])}<b lang="de">${ruD(q[0]).n}</b>${q[1]>1?`<i>${q[1]}</i>`:''}</button>`;
 if(ruSel&&!(ruSel[0]==='k'?kb[ruSel.slice(1)]:S.ru[ruSel.slice(1)]))ruSel=null;
 const wahl=ruSel&&ruSel[0]==='r'?S.ru[ruSel.slice(1)]:null,kw=ruSel&&ruSel[0]==='k'?kb[ruSel.slice(1)]:null,k=wahl?wahl[0]:kw?kw[0]:'';
 const h=(n?`<div class="rg">${S.ru.map((q,i)=>z(q,i,'r')).join('')}${'<div class="rf leer"></div>'.repeat(max(0,n-S.ru.length))}</div>`:'<p>Noch kein Rucksack. Du lernst ihn im Skilltree.</p>')+boHtml()+zbHtml()+(kb.length?`<h3>Am Körper</h3><div class="rg">${kb.map((q,i)=>z([q[0],q[2]||1],i,'k')).join('')}</div>`:'')+(S.gar.length?`<h3>Am Kleiderhaken</h3><div class="rg">${S.gar.map(k=>`<button class="rf" data-g="${k}" aria-label="${ruD(k).n} anziehen">${ruSvg(k)}<b lang="de">${ruD(k).n}</b></button>`).join('')}</div><p>Antippen zum Anziehen.</p>`:'')+`<div id="rdet">${k?`<p><b>${ruD(k).n}</b> ${ruD(k).t}</p><div class="row">${wahl?(ruVerb(k)?`<button class="go" data-a="raus">${ruVerb(k)}</button>`:'')+''+(boFn()>S.bof.length?'<button data-a="boin">Nach unten geben</button>':'')+'<button data-a="weg">Hinlegen</button>':'<button class="go" data-a="ab">Ablegen</button>'+(n&&RU[k]&&!(k in RUA)?'<button data-a="rein">Einpacken</button>':'')}</div>`:'<p>'+(S.ru.length||kb.length?'Tippe etwas an.':n?'Leer. Steine, Fische und Muscheln packt er von selbst ein.':'')+'</p>'}</div>`+(rk('kipp')&&S.ru.length>2?'<div class="row rk"><button data-a="kipp">Alles auskippen</button></div>':'');
 setT('rkh',n?'Rucksack':'Ablegen');setT('rkt',n?S.ru.length+' von '+n:'');if(h===ruHtml)return;ruHtml=h;const f=document.activeElement?.closest?.('#rkb button'),fs=f&&(f.dataset.r!==undefined?`[data-r="${f.dataset.r}"]`:f.dataset.k!==undefined?`[data-k="${f.dataset.k}"]`:f.dataset.b!==undefined?`[data-b="${f.dataset.b}"]`:f.dataset.z!==undefined?`[data-z="${f.dataset.z}"]`:f.dataset.a?`[data-a="${f.dataset.a}"]`:'');$('rkb').innerHTML=h;if(fs)$('rkb').querySelector(fs)?.focus({preventScroll:true})}
function ruAuf(){if(ruNix())return;ruSel=null;ruHtml='';open_('ruckd');ruZeig()}
$('brk').onclick=e=>{e.currentTarget.blur();ruAuf()};
$('rkb').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.r!==undefined)ruSel='r'+d.r;else if(d.k!==undefined)ruSel='k'+d.k;else if(d.z!==undefined)zbEss(+d.z);else if(d.b!==undefined)boNimm(+d.b);else if(d.g!==undefined){ruAn(d.g);ruSel=null}else if(d.a==='borein'){dlgZu();boRein(NET.me);return}else if(d.a==='zin')zbFuell();else if(d.a){const i=+(ruSel||'').slice(1),zu=dlgZu;
  if(d.a==='raus'){const k=S.ru[i]?.[0]||'';if(ruRaus(i)){ruSel=null;if('bhkrst'.includes(k[0])&&k!=='gs')zu()}}
  else if(d.a==='boin'){if(boGib(i))ruSel=null}
  else if(d.a==='weg'){const q=S.ru[i];if(q){S.ru.splice(i,1);ruWirf([q.slice()]);SFX.stone();dirty=true}ruSel=null}
  else if(d.a==='rein'){const q=ruKoerper()[i];if(q&&ruRein(q))ruSel=null}
  else if(d.a==='ab'){const q=[...ruKoerper(),...ruHand()][i];if(q)ruAb(q);ruSel=null}
  else if(d.a==='kipp'){zu();kippen();return}}
 ruKnopf();ruZeig()});
function ruTaste(e){if(e.code==='KeyT'){ruAuf();return true}const m=/^Digit(\d)$/.exec(e.code);if(m&&rk('ruck')){const i=(+m[1]+9)%10;if(S.ru[i])ruRaus(i);return true}return false}
