// ═════════ Drunten: Kapitel, Pass und Fähigkeiten des Astes «Drunten». Alles, was auch ausserhalb der Insel gilt ═════════
// Die Insel selbst liegt in welt/drunten/. Hier: Kopfstand der Kamera (P.kz), Bumerang (buWurf), Emu, Wellenreiten, Hüte 28 und 29
{const b=BR.length;Object.assign(SK,{
 bumer:{b,n:'Bumerang',m:2,q:()=>S.s.drbum||0,g:'M3 5c9-3 17 3 18 14l-4 1c-1-7-6-11-13-11zM7 6l1 3M18 15l3-1'},
 beute:{b,n:'Beutel',m:2,q:()=>S.s.drhops||0,g:'M4 9c1 8 3 12 8 12s7-4 8-12M4 9c5 3 11 3 16 0M9 9V5M15 9V5M9 5l-1-3M15 5l1-3M12 6v3'},
 kopfu:{b,n:'Kopf\u00adüber',m:2,q:()=>S.s.drdecke||0,g:'M3 3h18M9 3v5M15 3v5M8 8h8v6H8zM12 14a3 3 0 1 0 .1 0M12 24v-2'},
 emuru:{b,n:'Emu-Ruf',m:2,q:()=>S.s.dremu||0,g:'M8 21v-6M13 21v-6M4 12c3-5 11-5 13-1 0 5-10 6-13 1zM16 11c2-3 0-6 2-8M18 3a1.500 1.500 0 1 0 .1 0M19 4l3 1'},
 wellr:{b,n:'Wellen\u00adreiter',m:2,q:()=>S.s.drsurf||0,g:'M2 18c5 0 5-3 8-3s4 3 7 3 3-1 5-2M3 12C6 4 14 3 18 8c-4-1-6 1-5 4M7 13l9-3'}});
 Object.assign(SK,{
 jagdr:{b,n:'Jagd\u00adrausch',m:2,q:()=>S.s.drjagd||0,g:'M2 12c4-6 10-6 14 0-4 6-10 6-14 0zM16 12l6-5v10zM6 11h.1M10 9c1 2 1 4 0 6'},
 kugel:{b,n:'Kugel\u00adfisch',m:2,q:()=>S.s.drkugel||0,g:'M12 5a7 7 0 1 0 .1 0M12 5V2M19 12h3M12 19v3M5 12H2M7 7L5 5M17 7l2-2M7 17l-2 2M17 17l2 2M10 11h.1M14 11h.1M11 14h2'}});
 for(const k of['bumer','beute','kopfu','emuru','wellr','jagdr','kugel'])SK[k].o='drunten'}
BR.push('Drunten');ORTZ.drunten='M12 3v14M7 12l5 5 5-5M4 21h16';
Object.assign(SFX,{
 drbum:()=>{for(let i=0;i<9;i++)hiss(500+i%2*300,.06,.28,1.500,300,i*.085,.01)},
 drfang:()=>{tone(300,200,.06,.5,'triangle',0,.001);hiss(1600,.05,.5,1.500,500);tone(700,1050,.12,.2,'sine',.05,.01)},
 drkipp:()=>{tone(130,640,.7,.3,'sine',0,.05);tone(195,960,.6,.14,'triangle',.08,.05);hiss(300,.7,.25,.8,1800,0,.1)},
 drkippab:()=>{tone(640,130,.7,.3,'sine',0,.03);hiss(1800,.6,.2,.8,300,0,.05)},
 dremu:()=>{for(let i=0;i<3;i++)tone(92,62,.16,.6,'sine',i*.2,.01);tone(46,40,.6,.3,'triangle',0,.02)},
 drhops:()=>{tone(110,330,.16,.35,'sine',0,.005);hiss(240,.1,.5,1,90)},
 drgross:()=>{tone(130,620,.3,.4,'sine',0,.005);tone(260,1240,.22,.12,'triangle',.02,.005);hiss(260,.12,.6,1,90)},
 drschraub:()=>{tone(70,52,.9,.5,'sawtooth',0,.05);tone(420,360,.7,.12,'square',.05,.05);hiss(900,.8,.35,3,400,0,.05)},
 drrech:()=>{tone(1900,1500,.03,.2,'square',0,.001);hiss(3600,.025,.2,3)},
 drmahn:()=>{for(let i=0;i<5;i++)tone(1900,1500,.03,.18,'square',i*.06,.001);tone(2093,2093,.5,.2,'sine',.36,.002);hiss(2400,.2,.25,2,900,.34)},
 drhai:()=>{vox([90,120,70],.6,.5,{fo:[[300,3,1],[700,5,.4]],rauh:20});hiss(300,.4,.4,.8,120)},
 drnies:()=>{vox([160,240,300],.5,.4,{fo:[[700,3,1],[1200,5,.5]]});hiss(2600,.5,.9,.6,600,.5,.01);tone(420,90,.35,.5,'sawtooth',.5,.005)},
 drauf:()=>{hiss(900,.35,.4,2,2600,0,.02);tone(140,420,.35,.35,'triangle',0,.02);tone(420,160,.3,.3,'sine',.4,.01)},
 drwelle:()=>{hiss(300,1.800,.8,.6,1100,0,.5);tone(60,44,1.400,.35,'sine',0,.3)}});
SHARED.add(WEAR[28]=merge([ // Korkenhut
 [cyl(.6,.62,.04,26),'#b98a4e',M4(0,1.330,-.02)],[LOFT([[0,.62,.62,0],[.2,.56,.56,0],[.3,.36,.36,0]],20).rotateX(-PI/2),'#c99a5c',M4(0,1.340,-.02)],[cyl(.318,.318,.08,24),'#6b4630',M4(0,1.400,-.02)],
 ...Array.from({length:10},(_,i)=>{const a=i/10*TAU,x=sin(a)*.58,z=-.02+cos(a)*.58,l=.16+i%3*.05;return[[cyl(.006,.006,l,4),'#efe2c4',M4(x,1.310-l/2,z)],[cyl(.03,.036,.075,8),i%2?'#d9b98a':'#c9a06a',M4(x,1.290-l,z)]]}).flat()]));
SHARED.add(WEAR[29]=merge([ // Kipphelm: gelb, mit Pfeilen in beide Richtungen und einem zweiten Helm obendrauf, falls man umkippt
 [new T.SphereGeometry(.4,26,14,0,TAU,0,PI*.5),p=>abs(p.x)<.05?'#1d2433':'#ffc22e',M4(0,1.220,-.02)],[cyl(.5,.5,.035,26),'#ffc22e',M4(0,1.225,.03)],[cyl(.1,.1,.12,12),'#8f99b3',M4(0,1.660,-.02)],
 [new T.SphereGeometry(.3,22,12,0,TAU,PI*.5,PI*.5),p=>abs(p.x)<.04?'#1d2433':'#d8322f',M4(0,2.020,-.02)],[cyl(.38,.38,.03,24),'#d8322f',M4(0,2.020,-.02)],
 ...[0,PI].flatMap(a=>[[RBX(.05,.16,.02),'#1d2433',M4(sin(a)*.4,1.350,-.02+cos(a)*.385,0,a)],[new T.ConeGeometry(.07,.09,3),'#1d2433',M4(sin(a)*.4,a?1.250:1.450,-.02+cos(a)*.385,a?PI:0,a)]])]));

SHARED.add(WEAR[32]=merge([ // Haimelone: Melone mit Rückenflosse
 [new T.SphereGeometry(.4,26,14,0,TAU,0,PI*.5),'#2a2f45',M4(0,1.240,-.02,0,0,0,1,.92,1)],[cyl(.41,.41,.08,28),'#d8322f',M4(0,1.280,-.02)],[LOFT([[0,.96,1.060,0],[.035,1.040,1.140,0],[.06,.9,1,0]],26).rotateX(-PI/2),'#2a2f45',M4(0,1.210,-.02)],
 [EXT([[-.2,0],[.24,0],[-.16,.42]],.07,.02),'#7f93a8',M4(0,1.560,-.02,0,-PI/2)]]));

// ───────── Kapitel. Das erste gibt Moni an Gate 2, wenn man zum ersten Mal Drunten wählt ─────────
const DKA=[
 {t:'Unzustellbar',h:'Gate 2 im Terminal. Moni hat Post für Drunten.'},
 {t:'Unzustellbar',n:1,k:'drbrief',w:'Kapitänin Moni',a:['Sie fliegen nach Drunten? Dann nehmen Sie den mit.','Der Brief kommt seit acht Jahren zurück. Ich habe ihn schon zu Weihnachten bekommen. Zweimal.','Bitte in die Hand geben. Nicht werfen. Auf keinen Fall werfen.'],h:'Im Dorf Drunten bei der Post den Brief an Rolf Retour abgeben. Vom Steg geradeaus.',f:'Der Brief ist da. Rolf kann es nicht glauben.'},
 {t:'Kundentreue',n:5,k:'drpost',w:'Rolf Retour',a:['Ein Brief! Mit Marke! Moment.','…','Sehen Sie? Er kommt zurück. Das nenne ich Kundentreue.','Ich stelle per Bumerang zu. Dreissig Jahre. Es ist noch nie etwas angekommen, aber auch nie etwas verloren gegangen.','Versuchen Sie es. Vielleicht liegt es an mir.'],h:'Bumerang am Ständer vor der Post nehmen und die roten Briefkästen im Dorf treffen.',f:'Fünfmal zugestellt! Im Amt für Schwerkraft will Gloria Lot dich sprechen.'},
 {t:'Der Antrag',n:4,k:'drtuer',w:'Gloria Lot',a:['Bitte setzen Sie sich. Und halten Sie sich fest. Nein, fester.','Der Brief ist für Oberdrunten. Das liegt über uns. Sozusagen unter der Decke.','Ich gehe da nicht hinauf. Mir ist schon hier unten zu weit oben.'],h:'In der Schlucht auf eine gelbe Kippstelle stehen. Oben an vier Türen klopfen.',f:'Uschi Unterdach nimmt den Brief. Ihr Pub hängt gleich neben dem Himmelsloch.'},
 {t:'Eilsendung',n:10,k:'drsatz',w:'Uschi Unterdach',a:['Endlich! Die Rechnung vom Installateur!','Hier steht: Insel montiert, bitte nachziehen. Gezeichnet: unleserlich, sehr klein.','Nachziehen? Das muss Brigadier Federer-Stoss wissen. Nehmen Sie das Känguru. Zu Fuss kommt man bei dem nicht an.'],h:'Beim Känguru-Bahnhof einsteigen. Springen genau beim Aufkommen gibt einen grossen Satz.',f:'Zehn grosse Sätze. Der Brigadier empfängt dich im Emu-Hauptquartier.'},
 {t:'Der Krieg',n:5,k:'drfahne',w:'Dolmetscher',a:['Das ist Brigadier Federer-Stoss. Er sagt, sie haben 1932 gewonnen.','Er sagt es nochmals.','Er sagt, wer über Schrauben reden will, reitet zuerst die Front ab. Es tut mir leid.'],h:'Beim Emu-Hauptquartier auf ein Emu steigen und die fünf Fahnen abreiten.',f:'Die Front ist abgeritten. Der Brigadier sagt, Kurt Welle am Strand habe die Kleinen gesehen.'},
 {t:'Rettung an Land',n:3,k:'drsurf',w:'Kurt Welle',a:['Halt! Nicht bewegen! Sie stehen an Land, ich rette Sie!','Die Kleinen mit dem Schraubenschlüssel? Die kommen aus dem Meer. Da kann ich nicht hin. Da ist Wasser.','Bringen Sie mich hinaus. Ich schreie nur ein wenig.'],h:'Am Strand auf Brett, Grill oder Kurt steigen und drei Wellen bis zum Sand reiten.',f:'Kurt hat das Meer gesehen. In der Pinguinbucht steht jemand sehr Kleines.'},
 {t:'Die Kleinen',n:5,k:'drzwerg',w:'Ein Zwergpinguin',a:['Sechs.','Wir sind sechs. Hier ist einer.','Der Schlüssel ist schwer.'],h:'Fünf fehlen: einer im Beutel am Känguru-Bahnhof, einer im Pub, einer im Grill, einer unter einem Schaf, einer auf der Wolke über dem Himmelsloch.',f:'Alle sechs. Sie gehen zur Schraube auf dem Hügel.'},
 {t:'Linksgewinde',n:4,k:'drdreh',w:'Die Sechs',a:['Drehen.','Links.','Festhalten.'],h:'Auf dem Hügel im Nordosten die Stange am Schraubenkopf packen und im Kreis schieben.',f:'Die Insel ist angezogen. Gloria Lot steht ganz gerade im Amt.'},
 {t:'Alle andern',w:'Gloria Lot',a:['Mir ist nicht mehr schwindlig. Wieso ist mir nicht mehr schwindlig?','Zwergpinguine: «Drunten ist richtig. Schon immer.» «Alle andern hängen falsch.»','Hier fehlt übrigens eine Unterlagscheibe. Aus Gold. Die Rechnung ging nach Dubai.'],h:'Drunten hängt richtig. Und am Strand sucht Nell Netz jemanden, der tauchen kann.'},
 {t:'Frischer Fang',n:8,k:'drjagd',w:'Nell Netz',a:['Sie sind nass. Gut. Dann kommt es nicht mehr darauf an.','Ich fische seit zwanzig Jahren von oben. Unten soll es Fische geben.','Holen Sie mir acht Stück. Egal was. Wenn es wegschwimmt, ist es frisch.'],h:'Vor dem Strand tauchen und acht Tiere fangen. Hinschwimmen, Klapsen gibt Schub. Stiefel zählen.',f:'Acht Stück! Unten am Riff sucht dich Frau Soll. Bei der Bank mit den Säulen.'},
 {t:'Die Mahnung',n:4,k:'drbiss',w:'Frau Soll',a:['Willkommen bei Soll und Haben. Bitte nicht tropfen.','Diese Insel wurde auf Kredit montiert. 1932. Seither ist eine Rate offen.','Herr Zins kommt sie holen. Er ist ein Hai. Beruflich auch.','Wer hier schwimmt, haftet. Viel Glück.'],h:'Herr Zins jagt dich in der Bucht. Vier Bissen ausweichen: Reisst er das Maul auf, zur Seite. Telefonkabinen sind sicher.',f:'Viermal daneben! Zurück zu Frau Soll am Riff.'},
 {t:'Termin beim Chef',n:4,k:'drakte',w:'Frau Soll',a:['Er hat danebengebissen? Das steht in keinem Formular.','Sie wollen den Vertrag sehen? Der liegt bei Herrn Zins.','Nein. Nicht bei ihm zu Hause. In ihm.'],h:'Lass dich von Herrn Zins verschlucken und öffne drinnen die vier Aktenschränke.',f:'Alle vier Akten. Hinaus geht es über das Zäpfchen. Danach zu Frau Soll.'},
 {t:'Zahltag',n:5,k:'drzins',w:'Frau Soll',a:['Zeigen Sie her. Montagevertrag. Unterschrieben: unleserlich, sehr klein.','Moment. Der wurde auf Drunten unterschrieben. Kopfüber.','…','Dreht man ihn um, steht das Minus oben. Dann ist es ein Plus. Dann schulden wir IHNEN. Seit 1932. Mit Zins.','Herr Zins hat mitgehört. Er schwimmt schon.'],h:'Jetzt schuldet er dir. Jag Herrn Zins durch die Bucht und klaps ihn fünfmal.',f:'Fünf Raten eingetrieben! Kurt Welle am Strand hat alles gesehen. Von Land aus.'},
 {t:'Rettung zu Wasser',w:'Kurt Welle',a:['Ich habe es gesehen! Ein Hai, der Leuten nachschwimmt und sie aus dem Wasser holt!','Das ist kein Kredithai. Das ist ein Rettungsschwimmer!','Er ist eingestellt. Ich rette an Land, er rettet im Wasser. Ob jemand will, hat uns noch nie interessiert.'],h:'Herr Zins rettet jetzt im Meer. Jeden. Auch dich.'}];
const drK=()=>DKA[S.dk|0]||DKA[0],drN=()=>{const k=drK();return k.n?clamp((S.s[k.k]||0)-(S.db|0),0,k.n):0},drF=()=>!!drK().n&&drN()>=drK().n;
const drText=()=>{const k=drK(),n=S.dk|0;return['Drunten'+(k.n?', Kapitel '+n:'')+': '+k.t,drF()?k.f:k.h+(k.n>1?' '+drN()+' von '+k.n+'.':'')]};
function drGo(n){const lohn=[0,30,70,90,140,160,180,160,300,0,120,160,180,300][S.dk|0]||0;if(S.dk)gain(lohn);S.dk=n;const k=DKA[n];S.db=k.k?S.s[k.k]||0:0;dirty=true;toast(k.t,1);setTimeout(()=>{if(S.dk===n)toast(k.h)},1000);
 if(n===5){geld(40);S.pts++;inc('drhalb');confetti(P.x,P.y+2,P.z,90);SFX.fanfare();ziehAn(28);setTimeout(()=>toast('40 Stäbli, ein Fähigkeitspunkt und ein Korkenhut',1),2300)}
 if(n===9){geld(60);S.pts+=2;inc('drende');confetti(P.x,P.y+2,P.z,140);SFX.fanfare();ziehAn(29);setTimeout(()=>toast('60 Stäbli, zwei Fähigkeitspunkte und der Kipphelm',1),2300)}
 if(n===14){geld(60);S.pts+=2;inc('drmende');confetti(P.x,P.y+2,P.z,140);SFX.fanfare();ziehAn(32);setTimeout(()=>toast('60 Stäbli, zwei Fähigkeitspunkte und die Haimelone',1),2300)}}
/** Wer Kapitel n vergibt, ruft dies im Gespräch auf: Ist n dran (das vorige fertig), erzählt er es und gibt true zurück */
const drRede=n=>{if((S.dk|0)!==n-1||n>1&&n!==10&&!drF())return false;const k=DKA[n];SFX.blaett();rede(k.w,k.a,()=>{if((S.dk|0)===n-1)drGo(n)});return true};
PAZ.drunten={f:'dt',n:'Drunten',o:['Steg','Post','Oberdrunten','Pub','Strand','Schafstation','Emu-Hauptquartier','Geheim'],c:['#d8642e','#d8322f','#8a5bc0','#b98a4e','#1f8fd6','#5a8f3a','#6b4630','#1fae9a'],lohn:'Drunten ganz gestempelt! Ein Fähigkeitspunkt.',
 z:['M20 44V24h24v20M14 44h36M26 24v-6h12v6','M16 22h32v22H16zM16 22l16 13 16-13','M14 16h36M22 16v12h20V16M28 28v6M36 28v6M32 40l-5-5h10z','M22 18h18v28H22zM40 24h7v14h-7M22 26h18M27 14c2-3 8-3 10 0','M12 42c8 0 8-5 14-5s7 5 13 5 7-3 13-4M16 32c4-14 20-16 28-6-7-1-10 2-9 7','M20 34a7 7 0 0 1 6-10 9 9 0 0 1 16 4 6 6 0 0 1 0 12H24a5 5 0 0 1-4-6zM26 40v8M38 40v8M44 28l5 2','M26 50V38M34 50V38M18 32c5-9 18-9 22-2 0 9-17 11-22 2zM39 30c3-5 0-11 3-15M42 15l6 2','M18 38a8 8 0 0 1 6-13 10 10 0 0 1 19 3 7 7 0 0 1 1 13H22a5 5 0 0 1-4-3zM32 46v8M28 50l4-4 4 4']};

// ───────── Kopfstand: Bild und Steuerung drehen sich gemeinsam. Wer kopfüber steht, setzt jeden Schritt P.kz=now+.1 ─────────
let kDr=0,kDrF=0;
function kopfTick(dt){const z=P.kz>now?PI:0;if(calm){if(abs(kDr-z)>.01&&!kDrF){kDrF=1;fade(()=>{kDr=P.kz>now?PI:0;camInit=false;kDrF=0})}return}kDr=lerp(kDr,z,1-exp(-dt*4.200));if(abs(kDr-z)<.004)kDr=z}
const kopfO=m=>m===86||m===87||m===92;                                  // hängt an der Decke. Sonst ist es ein Kopfstand am Boden
let kDrH=0;const kopfH=dt=>{const z=kopfO(P.mode)?cos(kDr):1;return 1-(kDrH=calm?1-z:lerp(kDrH,1-z,1-exp(-dt*12)))};      // Kamerahöhe: an der Decke gespiegelt
const kopfK=()=>kDr>PI/2?-1:1;                                         // Vorzeichen für links und rechts

// ───────── Bumerang ─────────
// Bahn: fast gerade hinaus, damit man zielen kann, und im weiten Bogen zurück. Trifft hin und zurück. Fangen: Klaps kurz vor der Rückkehr
const BUG=merge([[new T.TubeGeometry(new T.QuadraticBezierCurve3(new V3(-.42,0,-.2),new V3(0,0,.42),new V3(.42,0,-.2)),14,.06,6),p=>abs(p.x)>.3?'#fff3d0':abs(p.x)>.2?'#d8322f':'#a8683a',M4(0,0,0,0,0,0,1,.45,1)]]);SHARED.add(BUG);
const BUFL=[],buD=1.250;let buI=null;
const buOrt=(b,k)=>{const f=sin(k*PI)*b.R,s=sin(k*TAU)*b.R*(k<.5?.07:.3),z=b.by===NET.me?P:remotes.get(b.by)||b,q=k*k;return[lerp(b.x,z.x,q)+sin(b.w)*f+cos(b.w)*s,lerp(b.y,(z.y||0)+.75,q)+sin(k*PI)*.35*b.o,lerp(b.z,z.z,q)+cos(b.w)*f-sin(b.w)*s]};
/** Wirft einen Bumerang R Meter weit. o: −1 an der Decke. dann(o) wird für jeden Treffer gerufen */
function buWurf(R,dann){if(P.bu)return false;P.bu={t:now,R,w:P.yaw,hit:new Set(),dann};act('dbu',r2(P.x),r2(P.y),r2(P.z),r2(P.yaw),R,P.kz>now?-1:1);SFX.drbum();inc('drwurf');return true}
function buKl(){if(P.bu){if(!P.bu.f&&now-P.bu.t>buD-.5){P.bu.f=1;return true}return false}const n=P.buL?max(1,rk('bumer')):rk('bumer');if(!n||P.mode!==0&&P.mode!==86)return false;return buWurf((n>1?16:P.buL?13:10)*((P.buS|0)>2?2:1))}
function buTick(dt){
 buI??=(()=>{const o=new T.InstancedMesh(BUG,SHINY,8);o.frustumCulled=false;o.count=0;scene.add(o);return o})();let n=0;
 for(let i=BUFL.length;i--;){const b=BUFL[i],k=(now-b.t)/buD;if(k>=1){BUFL.splice(i,1);continue}const[x,y,z]=buOrt(b,k);if(n<8)buI.setMatrixAt(n++,M4(x,y,z,.25,-now*22,0,1.250));
  const m=P.bu;if(b.by===NET.me&&m){for(const q of ziele(x,y-.6,z,1.700,P)){const s=(k<.5?'h':'z')+(q.o.i??'')+round(q.x)+round(q.z);if(m.hit.has(q.o)&&k<.5||m.hit.has(s))continue;m.hit.add(q.o);m.hit.add(s);q.hit(sin(b.w)*(k<.5?1:-1),cos(b.w)*(k<.5?1:-1));gain(3);inc('drbutr')}m.dann?.(x,y,z,k)}}
 buI.count=n;if(n)buI.instanceMatrix.needsUpdate=true;
 const m=P.bu;if(m&&now-m.t>=buD){P.bu=null;if(m.f||!P.buL&&rk('bumer')>1){P.buS=(P.buS|0)+1;SFX.drfang();inc('drfang');gain(4);if(P.buS===3)toast('Dreimal gefangen: doppelt so weit!',1)}else if(P.mode===0||P.mode===86){P.buS=0;inc('drselbst');SFX.slap();if(P.mode===0){P.safe=min(P.safe,now);hitMe(-sin(m.w),-cos(m.w),6,'Dein Bumerang')}else{SFX.squawk();puff(P.x,P.y-.7,P.z,12,3,3);toast('Dein Bumerang!')}}else P.buS=0}}

// ───────── Emu: Geometrie für die Insel und den Emu-Ruf. Schaut nach +z, 2 m hoch ─────────
const EMUR=merge([[LOFT([[-.75,.06,.06,1.060],[-.5,.5,.44,1.080],[0,.72,.66,1.050],[.4,.5,.5,1.100],[.62,.16,.18,1.240]],16),p=>{const s=sin(p.x*23+p.z*9)*sin(p.y*17+p.z*14);return s>.35?'#8a6a4c':s<-.45?'#3f2d20':'#5f4632'}],
 [LIMB([[0,1.180,.5],[0,1.500,.72],[0,1.860,.7]],[.13,.075,.07],8),p=>p.y>1.450?'#5d7f9c':'#4a3728'],[sph(12,9),'#2e2620',M4(0,1.930,.74,0,0,0,.11,.1,.135)],[new T.ConeGeometry(.045,.19,7),'#3a3230',M4(0,1.900,.93,PI/2)],
 ...[-1,1].map(s=>[sph(8,6),'#ff9a2e',M4(s*.085,1.960,.8,0,0,0,.034)]),...[-1,1].map(s=>[sph(6,5),'#141018',M4(s*.112,1.962,.812,0,0,0,.017)]),...[0,1,2,3,4].map(i=>[new T.ConeGeometry(.012,.16,4),'#2e2620',M4((i-2)*.03,2.060,.7-abs(i-2)*.01,-.3,0,(2-i)*.25)])]),
 EMUB=merge([[cyl(.075,.045,.5,7),'#5f4632',M4(0,-.22,.02,.15)],[cyl(.035,.03,.52,6),'#7a6a58',M4(0,-.66,-.02,-.08)],...[-1,0,1].map(i=>[new T.ConeGeometry(.03,.2,5),'#7a6a58',M4(i*.05,-.92,.09,PI/2,0,0)])]);SHARED.add(EMUR);SHARED.add(EMUB);
/** Herde aus drei Zeichenaufrufen: neu(), put({x,y,z,yaw,sp,ph,sc},{nick,m}), fertig() */
function emuSchar(g,n){const mk=(q,k)=>{const o=new T.InstancedMesh(q,FAB,k);o.frustumCulled=false;o.castShadow=true;o.count=0;g.add(o);return o},a=mk(EMUR,n),b=mk(EMUB,n*2),A=new T.Matrix4(),B=new T.Matrix4();let i=0;
 return{neu(){i=0},put(o,w={}){if(i>=n||(o.x-cam.position.x)**2+(o.z-cam.position.z)**2>4e4)return;const k=min(1,(o.sp||0)/2),s=sin(now*(3+(o.sp||0)*1.300)+(o.ph||0));A.copy(M4(o.x,o.y+abs(s)*.09*k,o.z,0,o.yaw,0,o.sc||1));if(w.m)A.multiply(w.m);a.setMatrixAt(i,B.copy(A).multiply(M4(0,0,0,(w.nick||0)+.05*sin(now*2+(o.ph||0)),0,s*.05*k)));
  for(const e of[-1,1])b.setMatrixAt(i*2+(e>0?1:0),B.copy(A).multiply(M4(e*.16,.94,0,e*s*.85*k)));i++},fertig(){a.count=i;b.count=i*2;a.visible=b.visible=i>0;if(i)a.instanceMatrix.needsUpdate=b.instanceMatrix.needsUpdate=true}}}
let emuH=null;const EMRL=[];                                            // Emu-Ruf: rennt quer durch und nimmt alle mit
{const h=hitMe;hitMe=(dx,dz,pw,who)=>{const v=P.safe;h(dx,dz,pw,who);const n=rk('emuru');if(P.safe===v||P.mode!==2||!n||now<(P.emC||0)||who==='Dein Bumerang')return;P.emC=now+(n>1?20:40);act('demr',r2(P.x),r2(P.z),r2(atan2(-dx,-dz)))}}
function emuTick(dt){for(let i=EMRL.length;i--;){const e=EMRL[i],k=now-e.t;if(k>2.600){EMRL.splice(i,1);continue}const s=(k-1.100)*15,x=e.x+sin(e.w)*s,z=e.z+cos(e.w)*s;e.px=x;e.pz=z;if(Math.random()<.4)puff(x,gl(x,z,P.y+2)+.1,z,2,2,1);
  if(e.my&&k>.6)for(const q of ziele(x,gl(x,z,P.y+2),z,2.200,P)){if(e.h.has(q.o))continue;e.h.add(q.o);q.hit(sin(e.w),cos(e.w));gain(4)}}
 if(EMRL.length||emuH){emuH??=emuSchar(scene,6);emuH.neu();for(const e of EMRL)emuH.put({x:e.px,y:gl(e.px,e.pz,P.y+3),z:e.pz,yaw:e.w,sp:9,ph:e.t});emuH.fertig()}}

// ───────── Beutel, Wellenreiter, Kopfüber ─────────
{const e=enterWater;enterWater=()=>{const n=rk('wellr'),v=hypot(P.vx,P.vz);if(n&&P.mode===1&&!P.kd&&v>(n>1?3.500:5.500)&&!inU(P.x,P.y,P.z)&&!inS(P.x,P.y,P.z)){P.y=WL(P.x,P.y+.3,P.z)-.1;P.vy=0;P.vx*=.9985;P.vz*=.9985;if(Math.random()<.6)puff(P.x,P.y+.1,P.z,3,3,1.500);if(!(P.wrT>now-.4)){inc('drflitz');SFX.splash()}P.wrT=now;return}e()}}
// In der Luft Tauchtaste: kurz nach oben fallen. Gibt den Faktor für die Schwerkraft zurück (steht in airTick)
function kopfFall(dt){const n=rk('kopfu');if(P.airT<.05)P.kfN=0;if(n&&I.dp&&!P.kfN&&P.airT>.1&&!P.kd&&!P.ab){P.kfN=1;P.kf=now+(n>1?2:1.200);SFX.drkipp();inc('drkopf')}
 if(!(P.kf>now))return 1;P.kz=now+.1;P.launch=false;P.tp=P.tr=0;P.pitch*=.8;return P.vy<9?-.75:0}      // Grenze über den Faktor: airTick liest P.vy, bevor diese Funktion läuft

const evDr=onEvent;onEvent=(e,by)=>{const k=e[0];
 if(k==='dbu')BUFL.push({by,t:now,x:num(e[1],-565,WXE),y:num(e[2],-90,300)+.75*(e[6]===-1?-1:1),z:num(e[3],-560,1300),w:num(e[4],-9,9),R:num(e[5],4,34),o:e[6]===-1?-1:1});
 else if(k==='demr'){const x=num(e[1],-565,WXE),z=num(e[2],-560,1300);EMRL.push({x,z,px:x,pz:z,w:num(e[3],-9,9),t:now,my:by===NET.me,h:new Set()});sfxAt('dremu',x,z,40)}
 else evDr(e,by)};
{const f=fernTick;fernTick=dt=>{f(dt);buTick(dt);emuTick(dt);if(play){if(P.buL&&!fernW(P.x))P.buL=0;if(P.kzB>now&&!fernW(P.x))P.kz=now+.1}}}

// ───────── Jagdrausch und Kugelfisch: gelten überall ─────────
/** Nach jedem Fang im Wasser aufrufen, auch daheim */
function jagdAn(){const n=rk('jagdr');if(n){if(!(P.jgT>now))SFX.up();P.jgT=now+3+n*2}}
/** Aufblasen statt einstecken. true: der Angriff prallt ab */
function kugelAuf(){const n=rk('kugel');if(!n||now<(P.kuC||0)||P.mode>4)return false;P.kuC=now+(n>1?18:35);P.auf=now+1.600;P.safe=now+2;SFX.drauf();SFX.boing();inc('drauf');puff(P.x,P.y+.6,P.z,24,4,4);if(P.mode!==3){toAir(0);P.vy=10;P.y+=.1}else P.vy=3;toast(pick(['Aufgeblasen. Prallt ab.','Rund ist auch eine Verteidigung.','Du bist jetzt ein Ball. Mit Meinung.']));return true}
{const h=hitMe,c=chomped;hitMe=(...a)=>{if(P.safe>now||a[3]==='Dein Bumerang'||!kugelAuf())h(...a)};chomped=()=>{if(P.safe>now||friend()||!kugelAuf())c()}}

// ───────── Die Karte in der Post: Nach der Geschichte lässt sie sich umdrehen. Dann steht Klapswil auf dem Kopf ─────────
{const f=DTU['jkkarte'];DTU['jkkarte']=()=>{if(!S.s.drende){f();return}if(P.kzB>now)return;SFX.drkipp();inc('drkarte');P.kzB=now+9;KLKA.o.rotation.z=PI;toast('Die Karte bleibt. Dafür hängt jetzt Klapswil verkehrt.',1);setTimeout(()=>toast('Oder richtig. Je nachdem, wen man fragt.'),4e3)}}

// ───────── Gate 2: Wohin? Alle gebauten Ziele sind nach dem Rundflug offen ─────────
function feWahl(){wahl('Gate 2: Wohin?','Moni schaut auf. «Ich fliege beides. Eines davon kopfüber.»',[['Tokoro',()=>feEin(1,'tokoro')],['Drunten',()=>{if((S.dk|0)<1){rede('Kapitänin Moni',DKA[1].a,()=>{if((S.dk|0)<1)drGo(1);feEin(1,'drunten')});return}feEin(1,'drunten')}],['Hierbleiben',()=>{}]])}
const DISC_D=['drbrief','drpost','drwurf','drfang','drselbst','drdecke','drhimmel','drtuer','drhops','drsatz','drbeut','dremu','drfahne','drsurf','drgrill','drkurt','drkegel','drzwerg','drpar','drdreh','drwurst','drding','drkopf','drflitz','drkarte','drende','drjagd','drpaar','drgold','drbiss','drkabine','drbauch','drakte','drnies','drzins','drritt','drkredit','drlauf','drhaus','drauf','drmende'].map(k=>()=>S.s[k]);
if(window.__test)Object.defineProperties(window.__test,Object.getOwnPropertyDescriptors({drGo,drK,drN,drF,DKA,drText,buWurf,buKl,BUFL,EMRL,feWahl,get kDr(){return kDr}}));
