// ═════════ Die Leute von Tokoro: Wege aus der gemeinsamen Uhr, Klapse, Gespräche, Stempeltische, Verspätung, Fischauktion ═════════
Object.assign(SFX,{
 tlhammer:()=>{tone(210,90,.09,.6,'triangle',0,.001);hiss(900,.05,.4,1,300);tone(190,80,.1,.5,'triangle',.2,.001)},
 tlgebot:()=>{tone(740,1100,.1,.22,'triangle',0,.004);tone(1100,1100,.12,.16,'sine',.1,.004)},
 tlsorry:()=>{tone(620,440,.28,.2,'sine',0,.03);tone(440,520,.2,.12,'triangle',.24,.03)},
 tlfisch:()=>{hiss(420,.22,.8,.8,130);tone(120,46,.25,.6,'sine',0,.002);hiss(2600,.12,.3,1,900,.04)}});
// Trachten: Jacke, Beine, Akzent, Haut, Haar, Zubehör, Handschuhe
const tlRock=(c,s,u=.2)=>[LOFT([[u,.36,.32,0],[.5,.35,.31,0],[.78,.32,.28,0]].map(([y,a,b])=>[y,a*2,b*2,0]),20).rotateX(-PI/2),p=>abs(p.x)<.03+p.y*.02&&p.z>0?s:sin(p.x*17+floor(p.y*7)*2)*sin(p.y*19)>.62?s:c],
 tlGurt=c=>[cyl(.315,.315,.17,20),c,M4(0,.98,0,0,0,0,1.06,1,.86)],tlTuch=(c,y=1.9)=>[new T.TorusGeometry(.243,.035,7,22),c,M4(0,y,-.01,PI/2-.12)],
 tlStroh=c=>[[LOFT([[0,1.05,1.05,0],[.1,.8,.8,0],[.3,.12,.12,0]],20).rotateX(-PI/2),p=>sin(hypot(p.x,p.z)*60)>.3?c:'#c9a45e',M4(0,1.93,0)]],
 tlSack=c=>[[RBX(.46,.56,.26),c,M4(0,1.2,-.36)],[RBX(.36,.22,.1),'#30364d',M4(0,1.08,-.52)],[RBX(.5,.12,.14),'#c9ccd6',M4(0,1.54,-.36)]];
const TLTR=[
 ()=>['#2f5fa8','#e7c7a4','#ffffff',0,1,[tlRock('#2f5fa8','#dfe9f6'),tlGurt('#ffc22e')],{schuh:'#6b4a30'}],
 ()=>['#e87fa4','#e7c7a4','#fff6ea',4,5,[tlRock('#e87fa4','#fff6ea'),tlGurt('#1fae9a')],{schuh:'#6b4a30',lang:1}],
 ()=>['#d8322f','#2a2f45','#fff',2,1,[tlTuch('#fff'),[RBX(.34,.34,.02),'#fff',M4(0,1.16,-.3)],[cyl(.1,.1,.03,16),'#d8322f',M4(0,1.16,-.312,PI/2)]]],
 ()=>['#22406e','#22406e','#fff',3,5,[tlTuch('#dfe9f6'),[LOFT([[-.45,.52,.04,0],[.3,.42,.04,.01]],10).rotateX(PI/2),'#f4f6fa',M4(0,.82,.3)]],{schuh:'#f4f6fa'}],
 ()=>['#f6f7fb','#30364d','#d8322f',2,0,[[LOFT([[-.42,.5,.03,0],[.3,.4,.03,.02]],10).rotateX(PI/2),'#d8322f',M4(0,.85,.29)],[cyl(.25,.24,.22,18),'#fff',M4(0,2.05,-.02)],tlTuch('#d8322f',1.95)]],
 ()=>['#22305a','#22305a','#ffc22e',0,1,flHut('#22305a'),{},'#ffffff'],
 ()=>['#ff8a5a','#5b4a3a','#1f8fd6',4,3,[...tlSack('#1fae9a'),[cyl(.25,.26,.13,18),'#ffb81c',M4(0,1.96,-.02)],[sph(12,6),'#ffb81c',M4(0,1.92,.22,.15,0,0,.18,.025,.16)]]],
 ()=>['#c9d98a','#c9b8a0','#8a5bc0',2,4,[[cyl(.42,.42,.025,20),'#efe2c4',M4(0,1.94,0)],[cyl(.2,.25,.2,18),'#efe2c4',M4(0,2.04,0)],[RBX(.24,.16,.12),'#1a1d2e',M4(0,1.16,.33)],[cyl(.06,.06,.1,12),'#5d6478',M4(0,1.16,.42,PI/2)]]],
 ()=>['#f4f6fa','#30364d','#d8322f',0,1,[[RBX(.05,.36,.02),'#d8322f',M4(0,1.2,.3)],[RBX(.12,.3,.42),'#4a3226',M4(.47,.62,.08)]]],
 ()=>['#f2c09a','#f2c09a','#f2c09a',0,5,[[RBX(.4,.07,.3),'#fff',M4(0,2.03,-.02)],[RBX(.4,.02,.08),'#2f5fa8',M4(0,2.07,-.02)],[cyl(.31,.31,.3,20),'#fff',M4(0,.8,0,0,0,0,1.06,1,.86)]],{jo:'#f2c09a',schuh:'#f2c09a'}],
 ()=>['#1c1a22','#30364d','#d8322f',2,4,[[sph(16,8),'#b8322f',M4(.05,1.98,-.02,0,0,-.18,.31,.09,.29)],[cyl(.02,.02,.08,6),'#b8322f',M4(.03,2.09,0)],...[-1,1].map(s=>[new T.TorusGeometry(.07,.012,6,16),'#1a1d2e',M4(s*.088,1.795,.235)]),[LOFT([[0,.12,.05,0],[.6,.16,.04,0]],8).rotateX(-PI/2),'#ffc22e',M4(.12,.86,.3,-.06)]],{lang:1}],
 ()=>['#3a4a6e','#3a4a6e','#c9b8a0',3,4,[...tlStroh('#e6cf94'),tlGurt('#c9b8a0'),[LOFT([[-.2,.03,.02,0],[0,.16,.07,0]],8).rotateX(-PI/2),'#dfe2ea',M4(0,1.68,.2)]],{schuh:'#b99a68'}],
 ()=>['#a8482a','#4a3a5a','#1fae9a',4,1,[[new T.TorusGeometry(.2,.1,8,20),'#1fae9a',M4(0,1.5,.01,PI/2)],[RBX(.13,.5,.06),'#1fae9a',M4(.14,1.24,.3,0,0,.1)],[new T.SphereGeometry(.29,18,10,0,TAU,0,PI*.55),'#fff6ea',M4(0,1.8,-.03,-.2)],[sph(10,8),'#ff6f9c',M4(0,2.12,-.06,0,0,0,.09)],[cyl(.33,.38,.5,18),'#a8482a',M4(0,.6,0,0,0,0,1.05,1,.9)]],{lang:1}],
 ()=>['#5a8f3a','#6b5a3a','#ffc22e',1,1,[...tlStroh('#f0dca6'),[cyl(.315,.33,.3,18),'#8a6a42',M4(0,.82,0,0,0,0,1.05,1,.87)]],{schuh:'#30364d'}]];
const TLEUT=[];let TLM=null,tlSpat=0,TLSUNA=null,TLOKA=null,tlHut=null,tlGab=null,tlRech=null,tlTun=null;
// ───────── Sätze: [einfach so, nach einem Klaps] ─────────
const TLS={
 geh:[['Ich habe elf Sekunden Vorsprung.','Zum Bad geht es immer bergauf.','Haben Sie meinen Hut gesehen? Er war gestern kleiner.','Schöner Tag. Er dauert noch bis zum Abend.'],['Ich war pünktlich! Bis eben!','Das steht in keinem Fahrplan!','Entschuldigung. Wofür eigentlich?']],
 laden:[['Bitte schauen Sie sich um. Bitte nicht so.','Heute alles in Übergrösse.','Umtausch nur ungewaschen.'],['Das kostet extra!','Der Laden ist noch offen! Ich bin nur kurz weg!','Willkommen im Regal!']],
 kunde:[['Ich nehme zwei. Wovon?','Ich warte, bis es aufquillt.','Gibt es das auch in Klein?'],['Ich war zuerst!','Meine Tüte!','So steht es nicht auf dem Kassenzettel!']],
 fisch:[['Frisch von heute. Von heute früh.','Der da ist noch wach. Psst.','Zwei zum Preis von zweien.'],['Der Fisch war unschuldig!','Nicht vor den Fischen!','Ich rieche jetzt nach mir!']],
 biet:[['Ich biete nicht. Ich strecke mich.','Letzte Woche habe ich aus Versehen ein Boot gekauft.','Wer niest, zahlt.'],['Das war KEIN Gebot!','Wer hat geboten? Ich nicht!']],
 bahn:[['Drei, zwei, eins. Da ist er.','Bitte hinter der gelben Linie frieren.','Der Zug wartet nicht. Er hat es nie gelernt.'],['Mein Zug!','Bin ich jetzt schon da?']],
 bad:[['Nur noch zehn Minuten.','Meine Zehen sind schon Grösse 60.','Der Berg hat vorhin gerülpst. Vulkanisch, sagen sie.','Das Wasser ist nett zu einem.'],['Ich bin nass! Ach so.','Mein Tuch!','Das war MEINE Ecke!']],
 bank:[['Heute sieht er zufrieden aus. Der Berg.','Die Schneekappe lag gestern links.','Psst. Er atmet. Also der Wind.'],['Jetzt habe ich den Berg verpasst!','Die Aussicht dreht sich!']],
 kies:[['Pst. Er harkt.','Ich sehe eine Linie. Und Sie?'],['So viel Bewegung am Vormittag!']],
 crew:[['Aufnahme 4117. Die letzte. Wie immer.','Das Monster hat gekündigt.','Wir brauchen mehr Karton.'],['Schnitt! Schnitt!','Das war nicht im Drehbuch! Lassen wir drin!']],
 bauer:[['Der dort ist erst drei Wochen alt.','Nicht ziehen. Er zieht zurück.','Im Winter wohnen wir im Rettich.'],['Nicht auf die Setzlinge!','Ich wachse hier!']],
 haus:[['Die Wäsche war zu heiss. Jetzt ist sie ein Zelt.','Links wohnt eine Socke.'],['Meine Wäsche!','Nachbarschaftshilfe geht anders!']],
 reis:[['Mein Koffer ist jetzt eine Hüpfburg.','Ich dachte, das wäre Tokio.'],['Dafür habe ich Ferien genommen!','Fünf Sterne! Ich sehe sie alle!']],
 aut:[['Dieser hier verkauft nur Luft. Gute Luft.','Ich drücke seit Montag.'],['Mein Rückgeld!']],
 kind:[['Nochmals!','Ich bin schon fast so gross wie du!'],['Juhuu!','High Five!','Nochmals!']],
 Auk:[['Verkauft wird, was sich nicht wehrt. Meistens.','Bitte die Flossen unten lassen. Alles andere ist ein Gebot.','Alle zwölf Minuten kommt der Grosse. Vier Meter. Niemand will ihn. Einer bekommt ihn.'],['Verkauft! Äh. Autsch!','Zum Ersten! Zum Zweiten! Aua!']],
 Jikan:[['Der Punkt-Express fährt nicht ungefähr. Er fährt.','Mitfahren? Ich? Und wer schaut dann auf die Uhr?','Die Uhr zeigt Hundertstel. Die Tausendstel fühle ich.','Ich war einmal zu früh. Es war furchtbar.'],['Vier Sekunden Rückstand. Ihretwegen.','Ich war ZU SPÄT! Bei mir selbst!']],
 Yuge:[['Ist Ihnen auch so kalt? Es sind nur 42 Grad.','Baden? Ich? Und nachher ist es kalt?','Der Berg? Der war schon hier. Er war aber einmal kleiner.','Machen Sie bitte die Tür zu. Ja, die Gartentür auch.'],['Und jetzt zieht es auch noch!','Warm! Endlich warm! … Nein, vorbei.']],
 Suna:[['Dreissig Jahre. Eine Linie. Fast gerade.','Rutschen ist verboten. Ich schaue jetzt dorthin.','Eine Sechs gibt es nicht. Eine Sechs wäre das Ende.'],['… Schöner Bogen. Vergessen Sie, dass ich das gesagt habe.','Meine Linie! … Nicht schlecht.']],
 Okawari:[['Das war perfekt. Nochmals, bitte.','Wir drehen seit elf Jahren dieselbe Szene. Sie wird langsam gut.','Weniger spielen. Mehr sein. Und lauter.','Haben Sie Karton dabei? Man hat nie genug Karton.'],['Wunderbar! Nochmals, bitte!','Das nehmen wir! Hatte jemand die Kamera an?']],
 Rued:[['Der Ausgang ist gleich dort vorn. Sagt Herbert. Seit vier Tagen.','Wir wollten nach Tokio. Wir suchen nur kurz den Ausgang.','Die Strasse ist gerade. Das ist ja das Verwirrende.','Wir haben schon zwölf Magnete.','Papi, wir waren hier schon. Papi. Papi.'],['Dort! Der Ausgang! Ich habe ihn im Flug gesehen!','Zusammenbleiben!','Herbert, die Karte!']]};
const TLROH=[];                                                           // Rohliste, Orte örtlich
{const n=(v,k,x,z,y,yaw,w={},o={})=>TLROH.push({v,k,x,z,y,yaw,w,...o}),E=EBN,W=(v,k,p,sp,o={})=>TLROH.push({v,k,p,sp,w:{},...o});
 // Läden: hinter der Theke, davor Kundschaft
 [4,0,2,1,7,2,8,0,5,1,13,3].forEach((v,i)=>{const[s,z]=tLadX(i);n(v,'laden',s*9.500,72+z-3.200,E+.16,-s*PI/2,i===0?{hark:1}:i===3?{up:1}:i===9?{ess:1}:i===10?{buch:1}:{tuck:i%3===2})});
 [[0,-1.6,6],[3,-3,2],[3,2.500,7],[5,-2.200,8],[10,2.500,8]].forEach(([i,u,v])=>{const[s,z]=tLadX(i);n(v,'kunde',s*6.450,72+z+u,E+.16,s*PI/2,i===3?{lach:1}:i===10?{buch:1}:i===0?{ess:1}:{})});
 // Fischmarkt
 n(2,'Auk',59.200,141.300,E+.7,-PI/2,{zeig:1},{name:'Aki'});for(const[x,z,y]of[[37,134.800,0],[45,134.800,0],[37,145,PI],[45,145,PI]])n(3,'fisch',x,z,E,y,{tuck:x>40});
 for(let i=0;i<6;i++)n([8,0,7,3,1,6][i],'biet',53.200,135+(i>>1)*3.200+(i%2?.55:-.55),E,PI/2,{sit:1,uh:.12},{sitzt:1});
 // Bahnhöfe
 const B=(st,ds,u,v,k,w={},o={})=>{const[x,y,z,a]=tNeben(TSTA[st],ds,u);n(v,k,x,z,y,a-TSTA[st].e*PI/2,w,o)};
 B(0,3.500,3.600,5,'Jikan',{},{name:'Jikan'});B(0,-9,3.300,8,'bahn',{buch:1});B(0,8,3.400,1,'bahn');B(0,-4.500,5.550,7,'bahn',{sit:1,uh:.12},{sitzt:1});B(0,-5.600,5.550,0,'bahn',{sit:1,uh:.12,buch:1},{sitzt:1});
 B(1,-7,3.400,5,'bahn',{zeig:1});B(1,5.200,5.550,1,'bahn',{sit:1,uh:.12},{sitzt:1});B(2,3.600,3.600,5,'bahn');B(2,-5.200,5.550,6,'bahn',{sit:1,uh:.12},{sitzt:1});
 // Badedorf: im Wasser am Rand, auf der Aussichtsbank, Yuge am Eingang
 [.95,1.250,2.050,2.450,2.900,-2.300].forEach((a,i)=>n(9,'bad',BEK[0]+cos(a)*15,BEK[1]+sin(a)*15,TER-.85,atan2(-cos(a),-sin(a)),{sit:1,ess:i===2},{sitzt:1}));
 for(const i of[0,1])n([7,1][i],'bank',-96.550+i*1.100,-103.900,TER,0,{sit:1,uh:.12},{sitzt:1});
 n(12,'Yuge',-99.300,-90.300,TER,.9,{tuck:1},{name:'Yuge'});
 // Kiesgarten
 TLROH.push({v:11,k:'Suna',name:'Suna',p:[[-78,32.300],[-53,32.300]],sp:.55,l:0,w:{hark:1}});for(const z of[20.700,27.500])n(z<24?0:7,'kies',-83.950,z,E+.300,PI/2,{sit:1},{sitzt:1});
 // Studio
 n(10,'Okawari',30,30.500,E,.35,{zeig:1},{name:'Okawari'});n(8,'crew',29.400,25.300,E,.9,{buch:1});n(2,'crew',46.300,22.500,E,PI,{tuck:1});
 // Rettichfeld, Automaten, Wohnquartier, Steg
 n(13,'bauer',-94.300,51,E,-PI/2,{hark:1});n(13,'bauer',-120,85.600,E,PI,{hark:1});
 n(8,'aut',-36.200,51,E,-PI/2);n(6,'aut',-31.800,64,E,PI/2,{zeig:1});
 n(1,'haus',115,91.400,E,PI,{up:1});n(13,'haus',142,96,E,1,{hark:1});for(let i=0;i<3;i++)TLROH.push({v:[6,1,2][i],k:'kind',kr:[104,93,3.400],ph0:i*2.100,sp:2.600,sc:.66,w:{}});
 n(5,'reis',-4,210,2.400,PI/2,{},{name:'Zoll'});n(7,'reis',3.300,215.500,2.200,-PI/2,{zeig:1});n(6,'reis',-3.500,220,2.200,2.600,{wink:1});
 // Familie Rüdisüli: hintereinander die Ladenstrasse auf und ab
 for(let i=0;i<4;i++)W([7,6,6,7][i],'Rued',[[0,112],[0,34]],1.100,{name:'Rüdisüli',ab:i*1.700,l:0,sc:i>1?.68:1,w:i===0?{zeig:1}:{},hx:i%2?.5:-.5});
 // Unterwegs. Niemand kreuzt die Bahn
 W(8,'geh',[[0,198],[0,152],[0,142]],1.700);W(0,'geh',[[-54,150.500],[0,150.500],[70,150.500]],1.500);W(3,'geh',[[70,150.500],[-54,150.500]],1.900,{ab:50});W(0,'geh',[[0,117],[0,30]],1.400,{ab:12});W(7,'geh',[[-34,117],[-34,36]],1.200);W(8,'geh',[[-34,41.500],[-70,41.500],[-90,57]],1.700,{ab:9});W(6,'geh',[[2,29],[36,34],[52,32]],1.300);W(2,'geh',[[84,66],[122,66],[122,97]],1.600);W(0,'geh',[[-112,-83.500],[-96,-77],[-86,-74]],1.100);W(1,'geh',[[-86,-74],[-96,-77],[-112,-83.500]],1.200,{ab:15});W(9,'geh',Array.from({length:9},(_,i)=>{const a=.86+i*.16;return[BEK[0]+cos(a)*19.700,BEK[1]+sin(a)*19.700]}),1.100,{l:0})}
// Ort auf dem Weg: hin und zurück, mit Pause an den Enden, allein aus der Uhr
function tlWeg(o,t){const L=o.L,p=2.500,T_=2*(L/o.sp+p),q=((t-o.ab*1.300)%T_+T_)%T_,h=T_/2,hin=q<h,u=min(L,(hin?q:q-h)*o.sp),st=u>=L,s=hin?u:L-u;let i=0;while(i<o.S.length-2&&o.S[i+1]<=s)i++;const a=o.p[i],b=o.p[i+1],f=clamp((s-o.S[i])/(o.S[i+1]-o.S[i]),0,1),w=atan2(b[0]-a[0],b[1]-a[1])+(hin?0:PI),l=o.l??1.150;
 o.sx=lerp(a[0],b[0],f)-cos(w)*l+(o.hx||0);o.sz=lerp(a[1],b[1],f)+sin(w)*l;o.sw=w;o.ss=st?0:o.sp}
function tLeutWirf(i,dx,dz){const l=hypot(dx,dz)||1;tAct('tlk',i,r2(dx/l),r2(dz/l))}
const tlFrei=o=>now-o.fl>3.600&&!(o.weg>now);
// Lokal umwerfen: d Weite. Gelandet wird nie in einer Wand
function tlFall(o,dx,dz,d=6){const x=o.x,z=o.z,R=o.k==='Jikan'?.4:o.k==='Suna'?3:d;o.fl=now;o.ox=o.oz=0;for(let q=R;q>.3;q-=.8){const X=x+dx*q,Z=z+dz*q,h=gl(X,Z,o.y+.4);if(h>1&&!aIn(X,h+.9,Z,.35)){o.ox=dx*q;o.oz=dz*q;break}}
 o.fx=x;o.fz=z;o.fy=o.y;o.gy=gl(x+o.ox,z+o.oz,o.y+.4);o.nass=0;o.st=o.k==='Jikan'?1:o.k==='Suna'?4:o.i%4}
TEV.tlk=(by,my,i,dx,dz)=>{const o=TLEUT[num(i,0,999)|0];if(!o||!tlFrei(o))return;dx=num(dx,-1,1);dz=num(dz,-1,1);const L=o.k==='Rued'?TLEUT.filter(q=>q.k==='Rued'):[o];
 L.forEach((q,j)=>{if(!tlFrei(q))return;const a=j*.5;tlFall(q,dx*cos(a)-dz*sin(a),dx*sin(a)+dz*cos(a),6-j*.7)});sfxAt('slap',o.x,o.z,40);sfxAt('squawk',o.x,o.z,50);puff(o.x,o.y+1.300,o.z,12,3,3);
 setTimeout(()=>{if(TLM)sag_(o,pick((TLS[o.k]||TLS.geh)[1]))},2500);if(my){gain(5);inc('jkleut');kette('Tokoro')}};
TEV.tlh=(by,my,i)=>{const o=TLEUT[num(i,0,999)|0];if(!o||now-(o.hf||-9)<1.200)return;o.hf=now;sfxAt('klatsch',o.x,o.z,40);sfxAt('juhu',o.x,o.z,40);confetti(o.x,o.y+1.600,o.z,14);sag_(o,pick(TLS.kind[1]),1.900);if(my){gain(6);inc('jkfive')}};
const tlNah=(R,f)=>{let b=null,m=R;for(const o of TLEUT){if(o.weg>now||abs(o.y-P.y)>1.900||f&&!f(o))continue;const dx=o.x-P.x,dz=o.z-P.z,d=hypot(dx,dz);if(d<m&&(d<1||(dx*sin(P.yaw)+dz*cos(P.yaw))/d>.15)){m=d;b=o}}return b};

// ───────── Gespräche ─────────
// Bei wem das nächste Kapitel wartet. Der geht auch während der Verspätung vor
const tlWart=()=>(S.jk|0)===9?'Okawari':jkF()?['','Jikan','Yuge','Okawari','Okawari','','','','','','Okawari','Okawari','Kozeni'][S.jk|0]||'':'';
const tlBlick=o=>{P.yaw=atan2(o.x-P.x,o.z-P.z);o.red=now+6};
function tlRede(o){tlBlick(o);if(o===TLOKA&&typeof trOkawari==='function'&&trOkawari()||o.rede?.())return;const n=S.jk|0,F=jkF(),g=(k,l)=>rede(k,l);
 const neu=k=>rede(o.name,JKA[k].a,()=>{if((S.jk|0)===k-1)jkGo(k)});
 if(o.k==='Jikan'){if(n<1){g('Jikan',(S.fk|0)<5?['Sie sind früh. Etwa vier Kapitel.','Beat Boarding in Klapswil hat noch zu tun mit Ihnen. Danach fährt mein Zug für Sie. Er fährt auch sonst.']:['Haben Sie schon mit Beat Boarding geredet? In Klapswil, am Schalter.','Er hat etwas herausgefunden. Es hat ihn mitgenommen.']);return}
  if(n===1){if(F)neu(2);else g('Jikan',['Zuerst der Stempel. Auf dem Steg steht der Tisch. Klapsen genügt.','Ohne Stempel waren Sie nie hier. Rein amtlich.']);return}if(n===2){g('Jikan',F?['Eingeholt. Mit dem Rohr. Ich habe geweint. Pünktlich.','Oben im Badedorf wartet Yuge. Ziehen Sie sich warm an, sie friert.']:['Warten, bis der Zug weg ist. Dann ins Rohr. Dann zielen.','Der Zug hält acht Sekunden. Keine neun. Ich zähle mit.']);return}}
 if(o.k==='Yuge'){if(n===10&&!F){g('Yuge',['Ich habe es allen gesagt. Mein zweiter Mann hat nicht gehört.','Er wohnt jetzt im ersten.']);return}if(n===2&&F){neu(3);return}if(n===3){g('Yuge',F?['Alles aufgequollen. Schön haben Sie das gemacht. Mir ist trotzdem kalt.','Das Studio hat nach Ihnen gefragt. Okawari. Sie wollte wissen, wie gross Sie werden.']:['Eimer nehmen, am Becken füllen, ausschütten. Fünfmal.','Bitte nicht auf mich. Ich trockne so schlecht.']);return}if(n<3){g('Yuge',['Kommen Sie wegen des Wassers? Alle kommen wegen des Wassers.','Nehmen Sie das nächste Mal den Zug. Jikan am Hafen weiss, wann. Er weiss nur das.']);return}}
 if(o.k==='Okawari'){if(n===3&&F){neu(4);return}if(n===4){if(F)neu(5);else g('Okawari',['Der letzte Automat in der Gasse. Fünf Stäbli. Er verkauft Automaten!','Mit dem Zug hinauf, auf der Nudel herunter. Ich weiss, ich sagte ohne Nudel. Sie werden sehen.']);return}if(n<4){g('Okawari',['Sie! Bleiben Sie so! Nein, doch nicht.','Zu trocken. Zu klein. Reden Sie mit Yuge im Badedorf und kommen Sie grösser wieder.']);return}}
 g(o.name,[pick((TLS[o.k]||TLS.reis)[0])])}
TCTX.push(()=>{if(P.mode>1)return null;
 const e=tEreig(0),wk=tlWart();if(e){const o=tlNah(2.600,o=>o.k!==wk&&tlBiegt(o,e)>.3&&o.ent!==e.n);if(o)return{l:'Zurückentschuldigen',k:o.i,f:()=>tlEnt(o,e)}}
 const o=tlNah(2.700,o=>o.name&&tlFrei(o));if(!o)return null;return{l:o.k==='Rued'?'Mit Familie Rüdisüli reden':o.name==='Zoll'?'Mit dem Zoll reden':'Mit '+o.name+' reden',k:o.i,f:()=>tlRede(o)}});
// Gewöhnliche Leute kommen zuletzt dran, damit sie Theken und Automaten nicht verdecken
const tlSpaet=()=>{const o=P.mode>1?null:tlNah(1.500,o=>!o.name&&o.k!=='laden'&&o.k!=='kunde'&&tlFrei(o));return o?{l:o.k==='kind'?'High Five':'Ansprechen',k:o.i,f:()=>{if(o.k==='kind'){tAct('tlh',o.i);return}tlBlick(o);SFX.murmel();sag_(o,pick((TLS[o.k]||TLS.geh)[0]))}}:null};

// ───────── Klaps: Stempeltische, Thunfisch, Gebote, Leute ─────────
TKLAPS.push((x,z)=>{
 if(P.tun>now){tlWurf();return true}
 for(let i=0;i<TSTP.length;i++){const[a,y,b]=TSTP[i],d=hypot(a-x,b-z);if(d<1.900&&abs(P.y-y)<1.600&&(d<.8||((a-x)*sin(P.yaw)+(b-z)*cos(P.yaw))/d>.2)){puff(TX+a,y+1,b,8,1.500,2);setBebe(.12);passStempel(i);return true}}
 let da=false;const e=tEreig(2);if(e&&e.t<TLAE&&tlMarkt(x,z)){tAct('tlg');da=true}
 const o=tlNah(2.500,tlFrei);if(o){if(o.k==='kind')tAct('tlh',o.i);else tLeutWirf(o.i,(o.x-P.x)*.6+sin(P.yaw)*.5,(o.z-P.z)*.6+cos(P.yaw)*.5);return true}return da});
TTREF.push(n=>{for(const o of TLEUT)if(tlFrei(o)&&o.k!=='kind')n(o,(a,b)=>tLeutWirf(o.i,a,b))});

// ───────── Ereignis 0: drei Sekunden Verspätung ─────────
const tlBiegt=(o,e)=>{if(o.k==='kind'||o.k==='Rued'||!tlFrei(o))return 0;const t=e.t-(o.i%26)*.45;if(t<0||e.t>37)return 0;const q=t%9;return q<4.500?sst(0,.5,q)*(1-sst(3.700,4.500,q)):0};
const TLGE=[['Trockenfisch in Geschenkpapier',1],['Eine Entschuldigung, gerahmt',0],['Drei Sekunden, in einer Dose',0],['Ein halber Fahrplan',0],['Ein warmes Handtuch',0]];
function tlEnt(o,e){o.ent=e.n;const t=e.t-(o.i%26)*.45,q=t%9,l=q<1.500?5:q<2.800?3:1;if(P.entN!==e.n){P.entN=e.n;P.entZ=0}P.entZ++;SFX.tlsorry();tlBlick(o);geld(l);gain(4);puff(o.x,o.y+1.200,o.z,10,1.500,2);const g=TLGE[(o.i+P.entZ)%5];if(g[1])S.en=min(magen(),S.en+15);
 toast((l===5?'Blitzschnell! ':'')+g[0]+', '+l+' Stäbli');sag_(o,l===5?'So schnell! Verzeihung!':pick(['Nein, WIR entschuldigen uns!','Das können wir nicht annehmen. Doch.','Es wird nie wieder pünktlicher.']));
 if(P.entZ===5){inc('jkentsch');geld(10);gain(30);confetti(P.x,P.y+2,P.z,30);setTimeout(()=>toast('Fünfmal zurückentschuldigt!',1),900)}}

// ───────── Ereignis 2: Fischauktion ─────────
const TLAE=44,TLAK=[5,10,15.500,21,27,33,37.500],TLMK=[50,140],tlMarkt=(x,z)=>hypot(x-TLMK[0],z-TLMK[1])<15;let TLA=null,tlFlug=[];
const tlNeuA=n=>({n,p:3,by:'',i:0,m:0,aus:0});
TEV.tlg=(by,my)=>{const e=tEreig(2);if(!e||e.t>=TLAE)return;if(!TLA||TLA.n!==e.n)TLA=tlNeuA(e.n);const a=TLA;if(a.aus)return;a.p++;a.by=by;SFX.tlgebot();const o=TLEUT.find(o=>o.k==='Auk');if(my){gain(2);if(!P.gebT||now>P.gebT){P.gebT=now+4;toast('Das war ein Gebot: '+a.p+' Stäbli')}}if(o)sag_(o,a.p+' Stäbli! '+(my?'Der Pinguin!':'Noch ein Pinguin!'))};
function tlAukt(e){if(!TLA||TLA.n!==e.n)TLA=tlNeuA(e.n);const a=TLA,o=TLEUT.find(o=>o.k==='Auk'),nah=tlMarkt(P.x-TX,P.z),L=TLEUT.filter(q=>q.k==='biet'),wer=i=>L[(i*5+max(0,e.n))%L.length];
 while(a.i<TLAK.length&&e.t>TLAK[a.i]){const spat=e.t>TLAK[a.i]+1;a.p++;a.by='';if(!spat){const b=wer(a.i);b.geb=now;sfxAt('tlgebot',b.x,b.z,40);sag_(b,pick(['Ich! Also nein! Doch!',a.p+' Stäbli!','Hatschi! … Oh nein.']))}a.i++}
 const m=[3,TLAE-5,TLAE-2.600];if(a.m<3&&e.t>m[a.m]){a.m++;if(o){sfxAt('tlhammer',o.x,o.z,50);sag_(o,['Ein Thun! Vier Meter! Wer klapst, bietet!','Zum Ersten!','Zum Zweiten!'][a.m-1])}}
 if(e.t>=TLAE&&!a.aus){a.aus=1;if(e.t>TLAE+2)return;if(o){sfxAt('tlhammer',o.x,o.z,60);sag_(o,a.by?'Verkauft an den Pinguin für '+a.p+' Stäbli!':'Verkauft! An Herrn Hatschi.')}
  if(a.by===NET.me){geld(-min(a.p,max(0,CY().g|0)));P.tun=now+90;P.tunT=0;inc('jkthun');gain(40);confetti(P.x,P.y+2,P.z,40);SFX.fanfare();toast('Du besitzt jetzt einen Thunfisch. Vier Meter.',1);setTimeout(()=>toast('Klapsen: loswerden'),1500)}
  else if(!a.by){const b=wer(TLAK.length-1);tlFlug=[{x:TX+59,y:EBN+2,z:140,vx:(b.x-TX-59)*.9,vy:7,vz:(b.z-140)*.9,t:0,by:'',w:0,n:0}]}}}
function tlWurf(){P.tun=0;const w=P.yaw;SFX.swing();tAct('tlt',r2(P.x+sin(w)*1.500),r2(P.y+2.200),r2(P.z+cos(w)*1.500),r2(w%TAU));P.vx-=sin(w)*4;P.vz-=cos(w)*4}
TEV.tlt=(by,my,x,y,z,w)=>{w=num(w,-7,7);x=num(x,TX-230,TX+230,TX);y=num(y,-2,120);z=num(z,-230,230);if(tlFlug.length>3)tlFlug.shift();tlFlug.push({x,y,z,vx:sin(w)*17,vy:6.500,vz:cos(w)*17,t:0,by,w,n:0});sfxAt('whoosh',x,z,60)};
function tlFische(dt){let k=0;const D=(x,y,z,w,p,r,s=1)=>{if(k<6)tlTun.setMatrixAt(k++,M4(x,y,z,p,w,r,s))};
 for(const q of tlFlug){q.t+=dt;if(!q.boden){q.vy-=17*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;const g=max(-.3,gl(q.x,q.z,q.y+.5)),me=q.by===NET.me;
   if(me||q.by==='')for(const o of TLEUT)if(tlFrei(o)&&o.k!=='kind'&&o.k!=='Auk'&&hypot(o.x-q.x,o.z-q.z)<2.600&&abs(o.y+1-q.y)<2.400){if(me)tLeutWirf(o.i,q.vx,q.vz);else tlFall(o,q.vx/9,q.vz/9,4);if(++q.n===3&&me){gain(30);toast('Drei auf einen Fisch!',1)}}
   if(play&&!me&&hypot(P.x-q.x,P.z-q.z)<2&&abs(P.y+.7-q.y)<2&&!q.tr){q.tr=1;const l=hypot(q.vx,q.vz)||1;hitMe(q.vx/l,q.vz/l,11,'Thunfisch')}
   if(aIn(q.x,q.y,q.z,.6)){q.vx*=-.3;q.vz*=-.3;q.x+=q.vx*dt*3;q.z+=q.vz*dt*3}
   if(q.y<=g+.5&&q.vy<0){q.y=g+.5;if(q.vy<-5){q.vy*=-.42;q.vx*=.6;q.vz*=.6;sfxAt('tlfisch',q.x,q.z,60,1.500);puff(q.x,q.y,q.z,20,5,4);if(hypot(P.x-q.x,P.z-q.z)<20)setBebe(.2)}else q.boden=q.t}}
  const b=q.boden?q.t-q.boden:0;D(q.x,q.y+(q.boden?abs(sin(b*9))*.5*max(0,1-b/6):0),q.z,q.w+(q.boden?sin(b*9)*.4:0),0,q.boden?PI/2:q.t*3,q.boden?max(.01,1-sst(7,8,b)):1)}
 tlFlug=tlFlug.filter(q=>q.t<20&&!(q.boden&&q.t-q.boden>8));
 // Auf dem Kopf: der eigene und jene der Mitspieler
 if(P.tun>now&&play){if(P.mode>2&&P.mode!==4){P.tun=0;toast('Der Thunfisch ist nicht mitgekommen.')}else{const s=scl()*(P.gr||1);if(P.mode===0){P.x-=P.vx*dt*.25;P.z-=P.vz*dt*.25}D(P.x,P.y+1.350*s+.5+sin(now*7)*.05,P.z,P.yaw+sin(now*2)*.12,0,sin(now*5)*.12);if(now>(P.tunT||0)){P.tunT=now+6;const o=TLEUT.find(o=>!o.name&&tlFrei(o)&&hypot(o.x-P.x,o.z-P.z)<7);if(o)sag_(o,pick(['Ist der noch zu haben? Nein? Gut.','Bitte nicht drehen!','Der schaut mich an.']))}}}
 else if(P.tun){P.tun=0;toast('Der Thunfisch ist von selbst gegangen.')}
 for(const r of remotes.values())if(fernW(r.x)&&tNetz(r,tlNz)===1)D(r.x,r.y+1.700,r.z,r.yaw,0,sin(now*5)*.12);
 // Während der Auktion liegt er auf dem Podest
 const e=tEreig(2);if(e&&e.t<TLAE)D(TX+57,EBN+1.250+abs(sin(now*8))*.12*(sin(now*.9)>.6?1:0),139.300,.2,0,PI/2);
 tlTun.count=k;tlTun.visible=k>0;tlTun.instanceMatrix.needsUpdate=true}
const tlNz=TNETZ.push(()=>P.tun>now?1:0)-1;

// ───────── Aufbau ─────────
TBAU.push(function*(g){TLEUT.length=0;tlFlug=[];TLA=null;const V=[];for(let i=0;i<TLTR.length;i++){const[C,B,K,h,H_,ex,o={},hs]=TLTR[i](),q=HBAS(C,B,K,HAUT[h],HAAR[H_],o);yield i/TLTR.length*.8;V.push({b:merge([...q.b,...q.f,...q.h,...ex]),a:hs?HBAS(C,hs,K,HAUT[h],HAAR[H_],o).arm:q.arm,l:q.leg,l1:q.l1,l2:q.l2,f:mGrob(C,B,HAUT[h],HAAR[H_])});yield i/TLTR.length*.8}
 TLM=menge(g,V,14);yield .85;
 TLROH.forEach((q,i)=>{const o={i,fl:-99,nass:0,weg:0,ph:i*1.700%9,sp:0,sc:1,ab:0,ox:0,oz:0,...q};if(o.p){o.S=[0];for(let j=1;j<o.p.length;j++)o.S.push(o.S[j-1]+hypot(o.p[j][0]-o.p[j-1][0],o.p[j][1]-o.p[j-1][1]));o.L=o.S[o.S.length-1]}else if(!o.kr){o.sx=o.x;o.sz=o.z;o.sw=o.yaw;o.ss=0;o.sy=o.y}o.x=TX+(o.sx||0);o.z=o.sz||0;o.y=o.sy??EBN;TLEUT.push(o)});TLSUNA=TLEUT.find(o=>o.k==='Suna');TLOKA=TLEUT.find(o=>o.k==='Okawari');
 const im=(q,n)=>{const o=new T.InstancedMesh(q,SHINY,n);o.frustumCulled=false;o.castShadow=true;o.count=0;g.add(o);return o};
 tlHut=im(merge([[LOFT([[0,1.250,1.250,0],[.05,1.200,1.200,0],[.07,.62,.62,0],[.36,.5,.5,0],[.42,.3,.3,0]],24).rotateX(-PI/2),p=>p.y>.08&&p.y<.17?'#d8322f':sin(hypot(p.x,p.z)*50)>0?'#e6cf94':'#d0b06c']]),12);
 tlGab=im(merge([[RBX(.42,.3,.42),'#d8322f'],[RBX(.44,.31,.08),'#ffc22e'],[RBX(.08,.31,.44),'#ffc22e'],[sph(8,6),'#ffc22e',M4(.07,.19,0,0,0,.5,.1,.05,.06)],[sph(8,6),'#ffc22e',M4(-.07,.19,0,0,0,-.5,.1,.05,.06)]]),24);yield .92;
 tlRech=mesh(merge([[cyl(.025,.025,2.300,7),'#c9a45e',M4(0,0,0,PI/2)],[RBX(.8,.05,.08),'#8a6242',M4(0,0,1.150)],...[-3,-2,-1,0,1,2,3].map(i=>[RBX(.03,.16,.03),'#8a6242',M4(i*.115,-.08,1.160)])]),SHINY);g.add(tlRech);
 // Thun: 4 m, Kopf bei +x, damit er quer auf dem Kopf liegt
 const r=[[-1.700,.1],[-1.300,.3],[-.5,.52],[.4,.6],[1.200,.48],[1.700,.26],[1.950,.06]];tlTun=im(merge([[LOFT(r.map(([x,q])=>[x,q*1.500,q*2,0]),18).rotateY(PI/2),p=>p.y>.12?'#27406e':p.y>-.08?'#5d7fa8':'#e6edf4'],
  ...[-1,1].flatMap(s=>[[sph(10,8),'#fff',M4(1.350,.1,s*.3,0,0,0,.12,.12,.07)],[sph(8,6),'#10131f',M4(1.370,.1,s*.36,0,0,0,.065,.065,.04)],[sph(10,6),'#27406e',M4(.45,-.18,s*.55,s*.5,s*.5,0,.4,.04,.17)],[sph(10,6),'#27406e',M4(-1.850,s*.38,0,0,0,s*-.6,.2,.5,.05)]]),[sph(10,6),'#ffc22e',M4(0,.68,0,0,0,.6,.16,.4,.04)],...[0,1,2,3].map(i=>[new T.ConeGeometry(.05,.14,4),'#ffc22e',M4(-.55-i*.22,.45-i*.055,0,0,0,.4)])]),6);yield 1});
TWEG_.push(()=>{TLM=tlHut=tlGab=tlRech=tlTun=TLSUNA=TLOKA=null;TLEUT.length=0;tlFlug=[];P.tun=0});

// ───────── Jedes Bild ─────────
let tlRedT=0;
TTAKT.push(dt=>{if(!TLM)return;if(!tlSpat){tlSpat=1;TCTX.push(tlSpaet)}const t=ck(),e0=tEreig(0),e2=tEreig(2);if(e2)tlAukt(e2);
 TLM.neu();let h=0,gb=0;const wart=tlWart();
 for(const o of TLEUT){
  if(o.p)tlWeg(o,t);else if(o.kr){const a=t*o.sp/o.kr[2]+o.ph0,R=o.kr[2]+.7*sin(a*3+o.i);o.sx=o.kr[0]+cos(a)*R;o.sz=o.kr[1]+sin(a)*R;o.sw=atan2(-sin(a),cos(a));o.ss=o.sp}
  if(o.tu)o.tu(o,t);const w={...o.w},q=now-o.fl;let x=TX+o.sx,z=o.sz,yaw=o.sw,sp=o.ss,gy=0;const da=(x-cam.position.x)**2+(z-cam.position.z)**2<32400,sy=o.sy??(da?gl(x,z,tHoch(x,z)+.6):o.y);let y=sy;
  if(o.weg>now){o.x=x;o.z=z;o.y=y;continue}
  if(q<2.900){ // fliegen und liegen bleiben
   const k=min(1,q/1.350);x=o.fx+o.ox*k;z=o.fz+o.oz*k;y=lerp(o.fy,o.gy,k);yaw=o.yaw;w.sit=w.hark=w.zeig=w.buch=w.ess=w.tuck=w.wink=w.up=0;w.panik=k<1;sp=0;
   if(o.st===1){gy=sin(k*PI)*1.400;w.m=M4(0,0,0,0,sst(0,1,k)*TAU*(o.k==='Jikan'?11:6),.18*sin(q*16)*(1-k))}
   else if(o.st===2){gy=abs(sin(k*PI*3))*(1-k)*4;w.m=M4(0,.9,0,q*7*(1-k*.2)).multiply(M4(0,-.9,0))}
   else if(o.st===3){gy=sin(k*PI)*7;w.m=M4(0,.9,0,0,0,k*TAU*2).multiply(M4(0,-.9,0))}
   else if(o.st===4)w.m=M4(0,.25,0,PI/2*sst(0,.15,k)*(1-sst(2.200,2.850,q)));
   else{gy=sin(k*PI)*2.800;w.m=M4(0,.9,0,-k*TAU*2).multiply(M4(0,-.9,0))}
   if(k>=1&&o.st!==1&&o.st!==4){const l=1-sst(2.200,2.850,q);w.m=M4(0,.22*l,0,-PI/2*l);w.panik=q<1.900}
   if(k>=1&&!o.auf){o.auf=1;sfxAt('dumpf',x,z,40);puff(x,y+.2,z,8,2,1)}
  }else if(o.reit>now){o.auf=0;x=o.rx;z=o.rz;y=o.ry;yaw=o.rw;sp=o.rv;o.ox=x-TX-o.sx;o.oz=z-o.sz;w.sit=w.hark=w.zeig=w.buch=w.ess=w.tuck=w.up=0;w.panik=sp>3.500}else{o.auf=0;if(o.nass>now){ // Hut über den Augen: blind umherlaufen und Leute rammen
    if(!o.bl){o.bl=1;o.bw=o.ph;o.ox=o.x-x;o.oz=o.z-z;o.by=o.y}o.bw+=sin(now*1.300+o.ph)*dt*2.200;const X=o.x+sin(o.bw)*3*dt,Z=o.z+cos(o.bw)*3*dt,g_=gl(X,Z,o.by+.3);if(aIn(X,o.by+.9,Z,.4)||g_<1||abs(g_-o.by)>.8||hypot(X-TX-o.sx,Z-o.sz)>11){o.bw+=2.300;if(Math.random()<.3)sfxAt('dumpf',o.x,o.z,25)}else{o.ox=X-x;o.oz=Z-z;o.by=g_}x+=o.ox;z+=o.oz;y=o.by;yaw=o.bw;sp=3;w.sit=w.hark=w.buch=w.ess=w.zeig=w.tuck=0;w.panik=1;
    for(const p of TLEUT)if(p!==o&&tlFrei(p)&&!(p.nass>now)&&p.k!=='kind'&&hypot(p.x-x,p.z-z)<.9&&abs(p.y-y)<1){tlFall(p,sin(o.bw),cos(o.bw),4);sfxAt('squawk',p.x,p.z,35);sag_(p,pick(['Der Hut hat Vorfahrt?','Schauen Sie doch! Ach so.','Grosser Hut. Kein Mensch.']))}
   }else{if(o.bl){o.bl=0;sfxAt('schrumpf',o.x,o.z,40)}
    const d=hypot(o.ox,o.oz);if(d>.05){const s=min(d,(3.200+o.ss)*dt);o.ox-=o.ox/d*s;o.oz-=o.oz/d*s;x+=o.ox;z+=o.oz;yaw=atan2(-o.ox,-o.oz);sp=3;y=gl(x,z,max(sy,o.y)+.3);w.sit=w.hark=w.buch=w.ess=w.up=0}else o.ox=o.oz=0}
   if(o.hf&&now-o.hf<.9){gy=sin((now-o.hf)/.9*PI)*.9;w.up=1}
   const d2=(P.x-x)**2+(P.z-z)**2;if(!o.sitzt&&!o.kr&&!hypot(o.ox,o.oz)&&(o.name&&!o.p&&d2<30||o.red>now)&&abs(P.y-y)<2){yaw=atan2(P.x-x,P.z-z);if(o.red>now)w.zeig=0;if(o.k===wart)w.wink=1}
   if(o.geb&&now-o.geb<2){w.up=1;w.sit=0}
   const b=e0?tlBiegt(o,e0):0;if(b>0&&!(o.nass>now)){w.bow=b*(w.sit?.5:1.050);w.hark=w.buch=w.ess=w.zeig=w.up=0;w.schieb=1;if(b>.9&&d2<64&&o.sg!==e0.n&&now>tlRedT){o.sg=e0.n;tlRedT=now+1.100;sag_(o,pick(['Drei Sekunden! Es tut uns leid!','Wie konnte das geschehen!','Bitte nehmen Sie das!']));sfxAt('tlsorry',x,z,25,.7)}
     if(gb<24&&d2<1200&&o.ent!==e0.n&&!w.sit){const v=.62+.45*b,H_=1.370-.82*b;tlGab.setMatrixAt(gb++,M4(x+sin(yaw)*v,y+H_*o.sc,z+cos(yaw)*v,0,yaw,0,o.sc))}}}
  // Glatt drehen, damit niemand umspringt
  if(q>=2.900&&!o.kr){const a=adiff(yaw,o.yaw??yaw);yaw=(o.yaw??yaw)+a*min(1,dt*8)}
  o.x=x;o.y=y;o.z=z;o.yaw=yaw;
  if(da){TLM.put(o.v,{x,y,z,yaw,ph:o.ph,sp,sc:o.sc},{...w,gy});if(o.nass>now&&h<12){const k=clamp((20-(o.nass-now))*2.500,0,1)*min(1,(o.nass-now)*3);tlHut.setMatrixAt(h++,M4(x,y+gy+1.480*o.sc,z,.1*sin(now*9),yaw,.1*cos(now*8),lerp(.45,1.250,k)))}
   if(o===TLSUNA){tlRech.visible=true;const s=.22*sin(t*2);tlRech.position.set(x+sin(yaw)*(.85+s),y+.55+gy,z+cos(yaw)*(.85+s));tlRech.rotation.set(.36,yaw,0,'YXZ')}}else if(o===TLSUNA)tlRech.visible=false}
 TLM.fertig();tlHut.count=h;tlGab.count=gb;tlHut.visible=h>0;tlGab.visible=gb>0;tlHut.instanceMatrix.needsUpdate=tlGab.instanceMatrix.needsUpdate=true;tlFische(dt);
 // Ab und zu sagt jemand in der Nähe etwas
 if(play&&now>tlRedT&&!e0){tlRedT=now+3.500+Math.random()*4;const L=TLEUT.filter(o=>tlFrei(o)&&hypot(o.x-P.x,o.z-P.z)<9&&abs(o.y-P.y)<3);if(L.length){const o=pick(L);sag_(o,pick((TLS[o.k]||TLS.geh)[0]),o.sc<1?1.700:2.350);sfxAt('murmel',o.x,o.z,20,.5)}}
});

// ───────── Karte ─────────
const tlWer=n=>{const o=TLEUT.find(o=>o.k===n);return o?[o.x-TX,o.z]:[0,0]},
 tlZielP=()=>{const n=S.jk|0,F=jkF();if(P.tiD&&(n===12||n===13)){const o=n===12&&!F&&tiO.find(o=>!o.ok&&ck()-o.t<27);return n===13?[TIX+18.500,-5.700]:F?[TIX-10,-7]:[o?TIX-17+o.b*3:TIX-4,13.500]}return n===1?F?tlWer('Jikan'):[TSTP[0][0],TSTP[0][2]]:n===2?F?tlWer('Yuge'):[TROH[0][0],TROH[0][2]]:n===3?F?tlWer('Okawari'):[BEK[0]+11,BEK[1]+14]:n===4?F?tlWer('Okawari'):P.toA?[-90,-90]:[-34,42]:n===9||n>9&&n<12&&F?tlWer('Okawari'):n===10||n===11&&!klein()?[-73,-107]:n===12&&!F||n===12||n===13?[-29.100,41.450]:null};
TZIEL.push(dot=>{TSTP.forEach(([x,,z],i)=>{if(!((S.pt|0)>>i&1)&&i<7)dot(TX+x,z,'#fff6ea',3.500,'#d8322f')});if(tEreig(2))dot(TX+TLMK[0],TLMK[1],'#5d9fe8',6+2*sin(now*7),'#fff');const z=tlZielP();if(z)dot(TX+z[0],z[1],'#ffc22e',7+1.500*sin(now*6),'#fff')});
