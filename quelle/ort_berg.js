// Orte: Skiberg. Restaurant «Zum Kevin» und die drei Gondelstationen
{const A=bildAtlas(2048,1),F='"Lilita One",sans-serif';
const re=(x,c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},kr=(x,c,a,b,r,s=r)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,r,s,0,0,TAU);x.fill()};
const tx=(x,t,a,b,g,c,m)=>{x.fillStyle=c;x.font=g+'px '+F;x.textAlign='center';x.textBaseline='middle';x.fillText(t,a,b,m)};
const tri=(x,c,...p)=>{x.fillStyle=c;x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.fill()};
// Schild: Zeilen [Text,Grösse,Farbe]
const sch=(n,w,h,bg,rand,z)=>A.feld(n,w,h,x=>{re(x,rand,0,0,w,h);re(x,bg,7,7,w-14,h-14);let y=(h-z.reduce((s,q)=>s+q[1]*1.18,0))/2;for(const[t,g,c]of z){tx(x,t,w/2,y+g*.62,g,c,w-24);y+=g*1.18}});

// ───── Bilder ─────
sch('karte',300,380,'#22303a','#8a5230',[['TAGESKARTE',40,'#ffd23d'],['Rösti mit Ei',30,'#fff'],['Rösti ohne Ei',30,'#fff'],['Ei mit Rösti',30,'#fff'],['Fondue (für Mutige)',27,'#fff'],['Schoggi heiss',30,'#fff'],['Schoggi lauwarm: gratis',23,'#9dff8a']]);
sch('pokal',360,100,'#f4e3c4','#8a5230',[['RÖSTI-POKAL',40,'#5d3420'],['3. Platz (von 3)',26,'#8a5230']]);
sch('stamm',320,90,'#5d3420','#d9a326',[['STAMMTISCH',44,'#ffd23d']]);
sch('gard',340,90,'#f4e3c4','#8a5230',[['GARDEROBE',36,'#5d3420'],['Für Helme. Nicht für Kinder.',21,'#8a5230']]);
sch('kueche',340,130,'#fff6ea','#d8322f',[['KÜCHE',46,'#d8322f'],['Klapsen auf eigene Gefahr',23,'#222']]);
// Yeti-Fotos: immer verwackelt
for(const[n,t,i]of[['y1','Yeti? 2021',0],['y2','Yeti!! (von hinten)',1],['y3','Daumen. Oder Yeti.',2]])A.feld(n,230,250,x=>{re(x,'#f6f3ea',0,0,230,250);const g=x.createLinearGradient(0,12,0,200);g.addColorStop(0,'#8fb6e0');g.addColorStop(1,'#e8eefa');re(x,g,12,12,206,190);x.filter='blur('+(5+i)+'px)';
 if(i<2){tri(x,'#c6d2ea',12,202,80,90,150,202);const a=i?140:100;kr(x,'#6f7f9f',a,130,34,48);kr(x,'#8595b5',a,78,24);for(const s of[-1,1]){kr(x,'#6f7f9f',a+s*34,135,11,34);kr(x,'#6f7f9f',a+s*16,180,13,26)}}else{kr(x,'#e0a080',150,130,62,95);kr(x,'#b8c4dc',62,120,22,30)}
 x.filter='none';tx(x,t,115,226,22,'#3a2418',210)});
sch('rech',120,150,'#fffdf4','#c7cedd',[['TISCH 4',22,'#222'],['2x Rösti',20,'#222'],['1x Ei',20,'#222'],['eilt!',24,'#d8322f']]);
sch('rech2',120,150,'#fff3a8','#c7cedd',[['TISCH 7',22,'#222'],['Fondue',20,'#222'],['ohne',20,'#222'],['Pinguin',22,'#2f5fa8']]);
A.feld('decke',256,256,x=>{x.beginPath();x.arc(128,128,126,0,TAU);x.clip();re(x,'#f6efe2',0,0,256,256);x.globalAlpha=.55;for(let i=0;i<8;i++){re(x,'#d8322f',i*32,0,16,256);re(x,'#d8322f',0,i*32,256,16)}x.globalAlpha=1;kr(x,'#f6efe2',128,128,30);tx(x,'K',128,132,40,'#8a2f2a')});
A.feld('fenster',320,240,x=>{re(x,'#5d3420',0,0,320,240);const g=x.createLinearGradient(0,14,0,226);g.addColorStop(0,'#9a78d8');g.addColorStop(1,'#ffc7a0');re(x,g,14,14,292,212);tri(x,'#7d7ba8',14,226,100,80,200,226);tri(x,'#fff',74,124,100,80,128,122);tri(x,'#9b96c0',120,226,220,60,306,226);tri(x,'#fff',186,116,220,60,252,120);re(x,'#f6f8ff',14,196,292,30);re(x,'#5d3420',154,14,12,212);re(x,'#5d3420',14,112,292,10);
 for(const[a,s]of[[14,1],[306,-1]])tri(x,'#d8322f',a,14,a+s*80,14,a+s*18,110,a+s*40,200,a,206)});
// Stationen
for(const[n,t,u,c]of[['n0','TALSTATION','Klapswil Dorf · 1200 m','#2f7bff'],['n1','MITTELSTATION','Halbwegs · 1850 m','#e2523f'],['n2','GIPFEL','Klapshorn · 2500 m (gefühlt)','#c98a10']])sch(n,512,120,'#fff',c,[[t,54,c],[u,28,'#232b47']]);
A.feld('plan',640,340,x=>{re(x,'#232b47',0,0,640,340);const g=x.createLinearGradient(0,8,0,332);g.addColorStop(0,'#9fd0ff');g.addColorStop(1,'#eaf4ff');re(x,g,8,8,624,324);tri(x,'#fff',8,332,200,110,330,240,450,60,632,332);tri(x,'#d5e2f5',450,60,632,332,500,300);
 x.lineWidth=7;for(const[c,p]of[['#2f7bff',[450,70,390,150,460,210,330,300]],['#d8322f',[450,70,520,170,470,250,580,310]],['#1a1d2e',[450,70,300,160,200,120,150,230,80,300]]]){x.strokeStyle=c;x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.stroke()}
 x.strokeStyle='#5a5566';x.lineWidth=3;x.setLineDash([9,6]);x.beginPath();x.moveTo(90,310);x.lineTo(280,230);x.lineTo(450,66);x.stroke();x.setLineDash([]);for(const[a,b]of[[90,310],[280,230],[450,66]])kr(x,'#ffc22e',a,b,11);
 re(x,'#232b47',8,8,250,56);tx(x,'PISTENPLAN',133,38,38,'#fff');kr(x,'#d8322f',280,230,6);tx(x,'Du bist hier. Vielleicht.',410,316,24,'#232b47')});
sch('preise',300,340,'#fff','#2f7bff',[['BILLETTE',46,'#2f7bff'],['Erwachsene 12.–',28,'#222'],['Kinder 6.–',28,'#222'],['Pinguine 1 Fisch',28,'#222'],['Yetis gratis',28,'#222'],['(bitte melden)',22,'#777']]);
sch('kasse',420,110,'#2f7bff','#fff',[['KASSE',64,'#fff']]);
sch('zu',260,110,'#fff6ea','#d8322f',[['Bin in 5 Min. zurück',24,'#222'],['(seit Dienstag)',22,'#d8322f']]);
sch('verleih',512,110,'#ffc22e','#3a2418',[['SKIVERLEIH',52,'#3a2418'],['Alle Ski links. Gratis-Zweitski: keiner.',20,'#3a2418']]);
sch('anst',512,90,'#2f7bff','#fff',[['BITTE ANSTEHEN, NICHT ANKLAPSEN',28,'#fff']]);
sch('regeln',340,380,'#fff','#e2523f',[['PISTENREGELN',42,'#e2523f'],['1. Unten ist unten.',27,'#222'],['2. Bremsen erlaubt.',27,'#222'],['3. Nicht im Liegen',27,'#222'],['überholen.',27,'#222'],['4. Kanonen nicht',27,'#222'],['essen.',27,'#222'],['5. Yeti hat Vortritt.',27,'#222']]);
sch('rett',512,110,'#e2523f','#fff',[['PISTENRETTUNG',50,'#fff'],['Wir holen auch Würde ab',24,'#ffe9b0']]);
sch('fund',420,120,'#fff6ea','#e2523f',[['FUNDSACHEN',48,'#e2523f'],['47 linke Handschuhe',26,'#222']]);
sch('lawine',220,200,'#ffc22e','#222',[['!',80,'#222'],['LAWINEN',34,'#222'],['nicht niesen',24,'#222']]);
A.feld('kreuz',128,128,x=>{re(x,'#fff',0,0,128,128);re(x,'#d8322f',48,16,32,96);re(x,'#d8322f',16,48,96,32)});
A.feld('pano',768,220,x=>{const g=x.createLinearGradient(0,0,0,220);g.addColorStop(0,'#8fa8f0');g.addColorStop(1,'#ffd9c0');re(x,g,0,0,768,220);const B=[[90,70,'Klapshorn'],[260,100,'Mönchli'],[440,50,'Grosser Zeh'],[620,95,'Eiger-nicht']];for(const[a,h,t]of B){tri(x,'#8785b4',a-140,220,a,h,a+140,220);tri(x,'#fff',a-36,h+40,a,h,a+36,h+40,a+12,h+30,a-8,h+44);tx(x,t,a,h-18,24,'#232b47')}re(x,'#232b47',0,0,768,6);re(x,'#232b47',0,214,768,6)});
sch('buch',200,140,'#fffdf4','#8a5230',[['GIPFELBUCH',28,'#5d3420'],['«War oben.» – Ueli',17,'#222'],['«Kalt.» – Beat',17,'#222'],['«Wo Lift?» – anonym',17,'#222']]);
for(const[n,t,c]of[['w1','Klapswil 1300 m tiefer','#2f7bff'],['w2','Nordpol 4812 km','#d8322f'],['w3','WC: unten im Tal','#19a974']])sch(n,400,80,'#fff6ea',c,[[t,36,'#232b47']]);
sch('hoehe',300,130,'#232b47','#ffc22e',[['2500 m',60,'#ffc22e'],['ü. M. (Meer nicht in Sicht)',22,'#fff']]);
A.feld('pfeil',128,128,x=>{tri(x,'#ffc22e',14,64,64,14,64,42,114,42,114,86,64,86,64,114)});

// ═════ Restaurant «Zum Kevin» ═════
const K=ORT.kevin,KF=.08,HZ='#8a5230',HD='#5d3420',HH='#d79a5e',ST='#8f8d9c',MT='#c7cedd',GD='#e8b02a';
raum(K,KF,y=>{
 // Cheminée an der Nordwand
 kBox(4.4,y,-8.55,2.2,.35,.9,'#7d7b8c',2);for(const s of[-1,1])kBox(4.4+s*.78,y+.35,-8.64,.44,1.05,.7,ST,2);kBox(4.4,y+.35,-8.93,1.15,1.05,.1,'#2a2028',0);
 kBox(4.4,y+1.4,-8.57,2.35,.16,.88,HD,0);kBox(4.4,y+1.56,-8.74,1.3,2.66,.48,ST,0);for(let i=0;i<14;i++)kBox(3.95+(i%3)*.45+(i%2)*.06,y+1.7+(i/3|0)*.52,-8.49,.34,.24,.04,i%2?'#a09eac':'#7d7b8c',0);
 for(const[a,r]of[[-.25,.5],[.25,-.5]])kP('cyl 7 1',M4(4.4+a,y+.44,-8.55,0,r,PI/2,.1,.6,.1),HD);
 // Rösti-Pokal auf dem Sims
 kCyl(3.6,y+1.56,-8.45,.16,.07,HD,9,1,0);kCyl(3.6,y+1.63,-8.45,.05,.18,GD,7,1,0);kCyl(3.6,y+1.81,-8.45,.1,.24,GD,9,1.9,0);kCyl(3.6,y+2.05,-8.45,.2,.06,'#c98a2a',11,.8,0);for(const s of[-1,1])kP('tor 9 .2',M4(3.6+s*.19,y+1.93,-8.45,0,0,0,.09),GD);
 for(const x of[5.05,5.35]){kCyl(x,y+1.56,-8.45,.09,.22,x>5.2?'#2f5fa8':'#d8322f',9,.8,0)}
 // Alte Ski, gekreuzt
 for(const s of[-1,1]){const m=M4(1.2,y+2.55,-8.9+s*.025,0,0,s*.75);kP('box',m.clone().multiply(M4(0,-1.05,0,0,0,0,.14,2.1,.03)),s>0?'#c98a52':'#a8693c');kP('box',m.clone().multiply(M4(.04,1.12,0,0,0,-.4,.13,.25,.03)),s>0?'#c98a52':'#a8693c');kP('box',m.clone().multiply(M4(0,-.1,s*.03,0,0,0,.18,.32,.04)),'#3a4260')}
 kCyl(1.2,y+2.42,-8.9,.11,.22,GD,9,.7,0);
 // Weinfässer in der Küchenecke
 const fass=(x,Y,z)=>{kP('cyl 9 1',M4(x,Y,z,PI/2,0,0,.36,.8,.36),'#a8693c');for(const e of[-.26,.26])kP('cyl 9 1',M4(x,Y,z+e,PI/2,0,0,.375,.07,.375),'#5b6580');kP('cyl 9 1',M4(x,Y,z+.42,PI/2,0,0,.28,.02,.28),'#c98a52');kP('cyl 7 1',M4(x,Y-.12,z+.47,PI/2,0,0,.05,.12,.05),GD)};
 kBox(9.2,y,-8.55,1.7,.12,.9,HD,2);fass(8.8,y+.48,-8.55);fass(9.55,y+.48,-8.55);fass(9.18,y+1.1,-8.55);
 // Garderobe: Brett mit Haken, Helme, Jacken, Bank mit Skischuhen
 kBox(3.9,y+1.85,8.92,2.9,.18,.08,HD,0);kBox(3.9,y+2.35,8.78,3,.07,.38,HH,0);
 for(let i=0;i<5;i++){const x=2.7+i*.6;kP('cyl 7 1',M4(x,y+1.93,8.84,PI/2,0,0,.03,.16,.03),MT);if(i%2){kBox(x,y+1.05,8.8,.42,.75,.18,['#2f7bff','#d8322f','#19a974'][i%3],0);kBox(x,y+1.78,8.8,.2,.14,.14,'#232b47',0)}else{const c=['#d8322f',GD,'#7a3cff'][i/2];kP('dom 9',M4(x,y+1.72,8.75,0,0,0,.23,.25,.23),c);kBox(x,y+1.7,8.75,.48,.05,.46,'#232b47',0)}}
 for(const[x,c]of[[2.9,'#19a974'],[3.9,'#ff7a1a'],[4.9,'#2f7bff']])kP('dom 9',M4(x,y+2.42,8.75,0,0,0,.21,.24,.21),c);
 kBox(3.9,y,8.68,2.9,.1,.55,HD,2);kBox(3.9,y+.4,8.68,2.9,.08,.55,HZ,0);for(const x of[2.55,5.25])kBox(x,y+.1,8.68,.1,.3,.5,HD,0);
 for(let i=0;i<4;i++)for(const s of[-1,1]){const x=2.95+i*.64+s*.11,c=['#d8322f','#232b47','#ff7a1a','#19a0d8'][i];kBox(x,y+.48,8.72,.17,.34,.22,c,0);kBox(x,y+.48,8.53,.17,.15,.2,c,0);kBox(x,y+.68,8.72,.19,.04,.24,MT,0)}
 // Kinderstuhl mit Plüschpinguin
 {const x=6.1,z=8.5;for(const a of[-.22,.22])for(const b of[-.2,.2])kBox(x+a,y,z+b,.07,.8,.07,HH,0);kBox(x,y+.75,z,.56,.07,.5,HH,0);kBox(x,y+.82,z+.22,.56,.55,.06,HH,0);kBox(x,y+1,z-.3,.6,.05,.2,HZ,0);kSol({t:0,...(([X,Z])=>({x:X,z:Z}))(hsW(K,x,z)),hx:.3,hz:.3,y0:K.y+y,y1:K.y+y+1,c:1,s:0,th:true});
  kP('sph 9 7',M4(x,y+1.04,z+.04,0,0,0,.17,.23,.15),'#232b47');kP('sph 9 7',M4(x,y+1.02,z-.05,0,0,0,.11,.17,.08),'#fff');kP('oct',M4(x,y+1.14,z-.14,0,0,0,.05,.035,.07),'#ff9a1a')}
 // Gewürzbord und Tellerregal hinten rechts
 for(const z of[6.6,8.8])kBox(9.7,y,z,.55,2.5,.08,HD,0);kBox(9.72,y,7.7,.5,.06,2.2,HD,2);for(const h of[.85,1.55,2.25])kBox(9.72,y+h,7.7,.52,.07,2.2,HH,0);
 for(let i=0;i<4;i++){const z=6.95+i*.48;for(let j=0;j<2;j++)kCyl(9.68,y+.92+j*.1,z,.2,.08,j?'#dfe5f0':'#fff',7,1,0);kCyl(9.72,y+1.62,z,.12,.32,['#d8322f','#2f8f5b',GD,'#8a5230'][i],7,1,0);kCyl(9.72,y+1.94,z,.13,.06,MT,7,1,0);if(i<3)kCyl(9.68,y+.06,z+.2,.26,.42,i%2?'#3a4260':MT,7,1,0)}
 for(let i=0;i<7;i++)kCyl(9.75,y+2.32,6.82+i*.29,.085,.22+(i%3)*.06,['#e8364f','#ffc22e','#5aa84a','#fff6ea'][i%4],7,.9,0);
 // Pfannen an der Ostwand
 kBox(9.86,y+2.42,1.7,.06,.05,2.6,HD,0);for(let i=0;i<5;i++){const z=.65+i*.52,r=.17+(i%3)*.045,c=i%2?'#3a4260':'#b86a3a';kBox(9.86,y+2.14,z,.04,.3,.06,c,0);kP('cyl 7 .8',M4(9.86,y+2.12-r,z,0,0,PI/2,r,.09,r),c)}
 // Tellerstapel auf den Herden
 for(const[z,n]of[[1.25,4],[-3.8,3],[.55,2]])for(let j=0;j<n;j++)kCyl(9.45,y+1+j*.1,z,.24,.08,j%2?'#dfe5f0':'#fff',7,1,0);
 // Zettelschiene über der Theke
 for(const z of[-4.6,.6])kBox(6.6,y+3,z,.03,1.25,.03,'#5b6580',0);kBox(6.6,y+2.98,-2,.06,.06,5.4,MT,0);
 // Stammtischglocke: Ausleger am Pfosten
 kBox(-.55,y+2.42,-4.5,.6,.07,.09,HD,0);kBox(-.3,y+1.95,-4.5,.02,.1,.02,MT,0);
 // Terrasse: Skiständer
 for(const z of[3.9,6.5])kBox(-10.65,y,z,.12,1.1,.12,HD,2);for(const h of[.45,1])kBox(-10.65,y+h,5.2,.1,.08,2.7,HZ,0);
 for(let i=0;i<4;i++)for(const s of[-1,1]){const z=4.3+i*.6+s*.09,c=['#d8322f','#2f7bff',GD,'#19a974'][i];kBox(-10.5,y,z,.05,1.95,.13,c,0);kP('box',M4(-10.54,y+2.02,z,0,0,.35,.05,.22,.12),c)}
 // Liegestühle mit Schaffellen
 for(const[x,z,c]of[[-6.9,8.9,'#2f7bff'],[-2.5,8.9,'#d8322f'],[-6.9,-8.9,'#d8322f'],[-2.5,-8.9,'#19a974']]){for(const a of[-.55,.55])kBox(x+a,y,z,.1,.36,.6,HD,0);kBox(x,y+.34,z,1.25,.08,.66,c,0);kP('box',M4(x-.82,y+.66,z,0,0,-.75,.8,.08,.66),c);for(let i=0;i<3;i++)kP('sph 7 5',M4(x-.3+i*.28,y+.45,z+(i-1)*.04,0,i,0,.24,.07,.3),'#fbf6ea');
  if(!kS){const[X,Z]=hsW(K,x-.15,z);kSol({t:0,x:X,z:Z,hx:.85,hz:.33,y0:K.y+y,y1:K.y+y+.45,c:1,s:0})}}
 // Sonnencreme-Station
 kBox(-10.5,y,8.95,.7,.9,.55,'#fff6ea',2);kBox(-10.5,y+.9,8.95,.8,.06,.65,'#ff9a1a',0);for(let i=0;i<3;i++){kCyl(-10.72+i*.22,y+.96,8.95,.08,.3+(i%2)*.08,['#ff9a1a','#fff','#ffc22e'][i],9,.85,0);kBox(-10.72+i*.22,y+1.26+(i%2)*.08,8.95,.05,.08,.05,'#d8322f',0)}
 // Blumenkisten auf den Geländern
 const kist=(x,z,w,d)=>{kBox(x,y+.95,z,w,.2,d,HH,0);const n=5;for(let i=0;i<n;i++){const u=(i/(n-1)-.5)*.88,a=x+(w>d?u*w:0),b=z+(w>d?0:u*d);kP('oct',M4(a,y+1.2,b,0,i,0,.11,.09,.11),'#2f8f5b');kP('oct',M4(a,y+1.3+(i%3)*.02,b,0,i*2,0,.09),['#ff5fa2','#ffc62e','#ff4a3d','#fff'][i%4])}};
 for(const s of[-1,1]){kist(-8.2,s*9.7,2.2,.3);kist(-4.6,s*9.7,2.2,.3);kist(-11.2,s*5,.3,2.2);kist(-11.2,s*8,.3,1.8)}
});
{const y=KF,b=(n,x,h,z,ry,w,hh)=>A.bild(K,y,n,x,h,z,ry,w,hh);
 b('pokal',3.6,2.5,-8.46,0,.9,.25);b('fenster',2.7,2.05,-8.93,0,1.5,1.12);b('fenster',-.0,2.05,-8.93,0,1.3,.98);b('stamm',6.6,3.3,-8.93,0,1.7,.48);
 b('karte',.9,2.05,8.93,PI,1.15,1.46);b('gard',3.9,2.85,8.93,PI,2.2,.58);b('y1',6.5,2.45,8.93,PI,.72,.78);b('y2',7.45,2.15,8.93,PI,.82,.89);b('y3',8.45,2.5,8.93,PI,.7,.76);
 b('kueche',9.93,3.35,4.6,-PI/2,1.9,.73);b('fenster',9.93,3.3,1.7,-PI/2,1.3,.9);
 for(let i=0;i<8;i++){const z=-4.2+i*.62,n=i%3===1?'rech2':'rech';b(n,6.57,2.76,z,-PI/2,.3,.38);b(n,6.63,2.76,z,PI/2,.3,.38)}
 for(const[x,z]of TIS)A.boden(K,y,'decke',x,z,x*.3+z,1.5,1.5,.777);}
// Feuer im Cheminée und Glocke
let gl_=0;{const L=[];for(let i=0;i<5;i++)L.push([cyl(0,.11+(i%2)*.05,.34+(i%3)*.14,6),i%2?hdr(3.2,1.7,.3):hdr(3,.8,.15),M4(-.3+i*.15,.17+(i%3)*.07,(i%2)*.06)]);
 const feu=raumDing(K,KF,new T.Mesh(merge(L),GLOW),4.4,.45,-8.6),gl=new T.Group(),m=mesh(merge([[cyl(.09,.22,.3,11),GD,M4(0,-.28,0)],[cyl(.025,.025,.14,6),GD,M4(0,-.07,0)],[SPH,HD,M4(0,-.46,0,0,0,0,.06)]]),SHINY);gl.add(m);raumDing(K,KF,gl,-.3,1.97,-4.5);
 raumLeben(K,KF,dt=>{feu.scale.set(1,1+.18*sin(now*11)+.1*sin(now*23),1);gl_=max(0,gl_-dt);gl.rotation.z=gl_*.3*sin(now*14)})}
ortDing(K,'obr_glocke',-.3,-4.5,KF);ortDing(K,'obr_yeti',7.45,8.35,KF);

// ═════ Gondelstationen ═════
const F_=.12,gr=(h,x,z)=>{const[X,Z]=hsW(h,x,z);return HB(X,Z)-h.y}; // Schneehöhe neben der Plattform
const DK='#232b47',HO='#a8693c';
const bank=(x,z,y,c)=>{const s=z>0?1:-1;kBox(x,y+.34,z,2.2,.08,.45,HO,0);kBox(x,y+.6,z+s*.2,2.2,.3,.07,c,0);for(const a of[-.95,.95])kBox(x+a,y,z,.12,.34,.4,DK,0);kBox(x,y,z,2,.34,.3,'#5b6580',2)};
const tafel=(x,z,y0,h,w,c=DK,yf=.12)=>{kBox(x,y0,z,w+.1,h+.1,.05,c,0);for(const s of[-1,1])kBox(x+s*(w/2-.12),yf,z,.07,y0-yf,.05,DK,0)};
// Schilder, die alle Stationen gleich haben: Name aussen an den Wänden und hängend an beiden Enden
const namen=(h,n)=>{for(const s of[-1,1]){A.bild(h,F_,n,2.2,2.12,s*4.69,s>0?0:PI,3.4,.8);for(const e of[-1,1])A.bild(h,F_,n,s*4.6+e*.045,3.95,0,e*PI/2,1.9,.45)}};
const haenger=y=>{for(const s of[-1,1]){tafel(2.2,s*4.65,y+1.55,.8,3.4,DK,y+.9);kBox(s*4.6,y+3.57,0,.04,.52,1.98,DK,0);for(const z of[-.8,.8])kBox(s*4.6,y+4.08,z,.04,2,.04,'#8f99b3',0)}};

// Tal: Billettkasse, Pistenplan, Skiverleih, Anstehen
{const h=ORT.bahn0;raum(h,F_,y=>{haenger(y);
 {const x=-2,z=-5.2,g=min(gr(h,x-1,z),gr(h,x+1,z))-.05; // Kassenhäuschen
  kBox(x,g,z,1.9,1.15,.95,'#2f7bff',2);kBox(x,g+1.15,z-.05,2,.08,1.15,HH,0);for(const s of[-1,1])kBox(x+s*.9,g+1.2,z,.1,1.25,.95,'#2f7bff',0);kBox(x,g+1.2,z+.42,1.8,1.25,.08,'#2a3560',0);
  kBox(x,g+2.45,z,2.15,.5,1.1,'#dfe5f0',0);kBox(x,g+2.95,z,2.3,.14,1.25,'#f4f6ff',0);kCyl(x-.55,g+1.23,z-.4,.11,.14,MT,9,.7,0);kBox(x+.45,g+1.23,z-.3,.4,.22,.3,DK,0);
  kP('sph 9 7',M4(x+.1,g+1.55,z+.12,0,0,0,.24,.32,.2),'#232b47');kP('sph 9 7',M4(x+.1,g+1.52,z-.03,0,0,0,.16,.22,.1),'#fff');kP('oct',M4(x+.1,g+1.7,z-.16,0,0,0,.07,.045,.1),'#ff9a1a')}
 // Skiverleih hinter der anderen Wand
 {const z=5.35,g=gr(h,-3,z)-.05;for(const x of[-3.4,.1])kBox(x,g,z,.14,2.55,.14,HD,2);for(const hh of[.5,1.35])kBox(-1.65,g+hh,z-.06,3.4,.09,.08,HZ,0);
  for(let i=0;i<7;i++){const x=-3+i*.44,c=['#d8322f','#2f7bff',GD,'#19a974','#7a3cff','#ff7a1a','#ff5fa2'][i];for(const s of[-1,1]){kBox(x+s*.08,g,z,.12,1.85-(i%3)*.15,.05,c,0);kP('box',M4(x+s*.08,g+1.91-(i%3)*.15,z+.04,-.35,0,0,.11,.2,.05),c)}}
  kBox(-1.65,g+2.3,z,3.6,.6,.06,HD,0);
  kBox(1,g,z,.9,.55,.6,HO,2);for(let i=0;i<3;i++){kBox(.72+i*.28,g+.55,z,.18,.32,.3,['#d8322f',DK,'#19a0d8'][i],0);kBox(.72+i*.28,g+.55,z+.2,.18,.14,.2,['#d8322f',DK,'#19a0d8'][i],0)}}
 // Warteschlange an der Wand
 for(let i=0;i<5;i++){const x=-2.4+i*1.2;kCyl(x,y,3.3,.16,.05,DK,9,1,0);kCyl(x,y,3.3,.04,.95,MT,7,1,0);kP('oct',M4(x,y+.98,3.3,0,0,0,.07),GD);if(i<4)kBox(x+.6,y+.8,3.3,1.18,.06,.04,'#d8322f',0)}
 bank(0,-3.7,y,'#2f7bff');
 tafel(0,-4.33,y+.96,1.54,2.9);tafel(-1.9,4.33,y+1.07,1.13,1);tafel(.8,4.33,y+1.62,.52,3);
});
 namen(h,'n0');
 A.bild(h,F_,'plan',0,1.85,-4.29,0,2.9,1.54);A.bild(h,F_,'preise',-1.9,1.75,4.29,PI,1,1.13);A.bild(h,F_,'anst',.8,2,4.29,PI,3,.52);
 {const z=-5.2,g=min(gr(h,-3,z),gr(h,-1,z))-.05;A.bild(h,F_,'kasse',-2,g+2.7,-5.78,PI,1.7,.45);A.bild(h,F_,'zu',-2.35,g+.7,-5.71,PI,.85,.36);A.bild(h,F_,'preise',-1.5,g+.62,-5.71,PI,.8,.9)}
 A.bild(h,F_,'verleih',-1.65,gr(h,-3,5.35)-.05+2.6,5.4,0,2.6,.55);
 for(const x of[-2.6,2.6])A.boden(h,F_,'pfeil',x,0,x>0?PI:0,.8,.8,.04);
}

// Mitte: Rettung, Pistenregeln, Fundsachen
let fund=0;
{const h=ORT.bahn1;raum(h,F_,y=>{haenger(y);
 bank(0,3.7,y,'#e2523f');
 tafel(-.9,-4.33,y+.72,1.62,1.45);tafel(1.2,-4.33,y+1.15,.86,.95);tafel(0,4.33,y+1.52,.73,3.4);
 // Rettungsschlitten
 {const z=-5.45,g=gr(h,-1,z)-.02;for(const s of[-1,1]){kBox(-1.1,g,z+s*.3,2.5,.07,.09,MT,0);kP('box',M4(.22,g+.17,z+s*.3,0,0,.6,.42,.07,.09),MT);for(const a of[-1.9,-.4])kBox(a,g+.07,z+s*.3,.08,.2,.08,MT,0)}
  kBox(-1.1,g+.27,z,2.3,.32,.75,'#ff7a1a',0);kP('box',M4(.2,g+.47,z,0,0,.45,.45,.24,.66),'#ff7a1a');kBox(-1.2,g+.59,z,1.7,.14,.6,'#d8322f',0);kBox(-.45,g+.73,z,.36,.14,.45,'#fff',0);for(const a of[-1.7,-1])kBox(a,g+.58,z,.1,.17,.66,DK,0);
  kP('box',M4(-2.5,g+.55,z,0,0,.3,.06,1,.06),HD);
  if(!kS){const[X,Z]=hsW(h,-1.1,z);kSol({t:0,x:X,z:Z,hx:1.3,hz:.45,y0:h.y+g,y1:h.y+g+.75,c:h.c,s:h.s})}
  // SOS-Säule, Lawinenschild
  kBox(1.6,g,z,.45,1.5,.35,'#e2523f',2);kP('cyl 9 1',M4(1.6,g+1.2,z-.18,PI/2,0,0,.11,.03,.11),DK);kP('sph 9 7',M4(1.6,g+1.6,z,0,0,0,.13),hdr(3,1.6,.2));kCyl(3,g,z,.06,1.5,MT,7,1,1);kBox(3,g+1.2,z,.98,.9,.05,DK,0)}
 // Fundsachen: Leine voller Handschuhe
 {const z=5.3,g=gr(h,0,z)-.03;for(const x of[-1.7,1.7])kCyl(x,g,z,.07,2.3,HD,7,1,1);kBox(0,g+1.85,z,3.4,.02,.02,DK,0);
  for(let i=0;i<8;i++){const x=-1.4+i*.4,c=['#d8322f','#2f7bff',GD,'#19a974','#7a3cff','#ff5fa2','#ff7a1a','#232b47'][i];kBox(x,g+1.8,z,.04,.1,.05,HH,0);kBox(x,g+1.45,z,.2,.36,.07,c,0);kBox(x+.12,g+1.58,z,.09,.18,.06,c,0);kBox(x,g+1.72,z,.21,.09,.08,'#fff',0)}
  kBox(2.4,g,z,.8,.6,.6,HO,2);for(let i=0;i<6;i++)kP('oct',M4(2.2+(i%3)*.2,g+.66+(i>2)*.05,z-.12+(i>2)*.24,i,i*2,0,.13,.09,.17),['#d8322f','#2f7bff',GD,'#19a974'][i%4]);
  kBox(0,g+2.3,z,1.8,.55,.05,HD,0)}
});
 namen(h,'n1');
 A.bild(h,F_,'regeln',-.9,1.65,-4.29,0,1.45,1.62);A.bild(h,F_,'lawine',1.2,1.7,-4.29,0,.95,.86);A.bild(h,F_,'rett',0,2,4.29,PI,3.4,.73);
 {const g=gr(h,-1,-5.45)-.02;A.bild(h,F_,'kreuz',-1.2,g+.43,-5.84,PI,.28,.28);A.bild(h,F_,'lawine',3,g+1.65,-5.49,PI,.92,.84);A.bild(h,F_,'lawine',3,g+1.65,-5.41,0,.92,.84)}
 {const g=gr(h,0,5.3)-.03;for(const[z,r]of[[5.33,0],[5.27,PI]])A.bild(h,F_,'fund',0,g+2.57,z,r,1.7,.49)}
 A.boden(h,F_,'kreuz',0,0,0,.9,.9,.04);
}
ortDing(ORT.bahn1,'obr_fund',0,5.9,F_);

// Gipfel: Aussichtspunkt hinter der Wand, auf dem Schneeband
{const h=ORT.bahn2,G=(x,z)=>gr(h,x,z)-.04;let sack;
raum(h,F_,y=>{haenger(y);
 bank(0,-3.7,y,'#ffc22e');
 tafel(0,4.33,y+1.1,1.26,4.4);tafel(-.9,-4.33,y+1.42,.61,1.4);tafel(1.2,-4.33,y+1.17,1.01,1.9);
 // Wegweiser mit Höhenschild
 {const x=-3,z=-5.7,g=G(x,z);kCyl(x,g,z,.09,2.5,HD,7,.8,1);kP('oct',M4(x,g+2.56,z,0,0,0,.13),GD);for(const[hh,a]of[[2.2,.25],[1.85,-.3],[1.5,.1]])kBox(x,g+hh-.15,z,1.3,.3,.05,HD,0,a)}
 // Gipfelbuch auf dem Steinmann
 {const x=-1,z=-5.5,g=G(x,z);kCyl(x,g,z,.45,.35,ST,9,.85,1);kCyl(x,g+.35,z,.34,.35,'#a09eac',7,.8,0);kCyl(x,g+.7,z,.24,.25,ST,9,.9,0);kBox(x,g+.95,z,.6,.07,.45,HD,0);kBox(x,g+1.02,z,.5,.05,.36,'#f6f3ea',0)}
 // Fernrohr
 {const x=1.2,z=-5.7,g=G(x,z);kCyl(x,g,z,.3,.1,DK,11,1,0);kCyl(x,g,z,.08,1.2,'#5b6580',9,1,1);kP('cyl 11 .7',M4(x,g+1.35,z-.08,-PI/2-.12,0,0,.19,.85,.19),'#d8322f');kP('cyl 11 1',M4(x,g+1.4,z-.52,-PI/2-.12,0,0,.21,.1,.21),GD);kP('cyl 9 1',M4(x,g+1.3,z+.42,PI/2+.12,0,0,.08,.16,.08),DK);kBox(x,g+1.15,z-.05,.2,.12,.2,DK,0)}
 // Höhentafel und Mast für den Windsack
 {const g=G(3,-5.5);for(const s of[-1,1])kCyl(3+s*.55,g,-5.5,.05,.9,HD,7,1,0);kBox(3,g+.7,-5.5,1.45,.66,.06,DK,1)}
 {const g=G(4.4,-6.2);kCyl(4.4,g,-6.2,.07,3.4,MT,7,.7,1)}
});
{const L=[];for(let i=0;i<5;i++)L.push([cyl(.21-i*.028,.238-i*.028,.26,9),i%2?'#fff':'#ff5a1a',M4(.16+i*.25,-.01*i*i,0,0,0,-PI/2)]);sack=raumDing(h,F_,mesh(merge(L),FAB),4.4,G(4.4,-6.2)+3.25-F_,-6.2)}
raumLeben(h,F_,()=>{sack.rotation.y=h.w+.5*sin(now*.7)+.15*sin(now*3.1);sack.rotation.z=-.18+.1*sin(now*2.3)});
 namen(h,'n2');
 A.bild(h,F_,'pano',0,1.85,4.29,PI,4.4,1.26);A.bild(h,F_,'hoehe',-.9,1.85,-4.29,0,1.4,.61);A.bild(h,F_,'plan',1.2,1.8,-4.29,0,1.9,1.01);
 {const g=G(-3,-5.7);for(const[n,hh,a]of[['w1',2.2,.25],['w2',1.85,-.3],['w3',1.5,.1]])for(const[d,r]of[[-.055,PI],[.055,0]])A.bild(h,F_,n,-3+sin(a)*d,g+hh,-5.7+cos(a)*d,a+r,1.26,.27)}
 A.bild(h,F_,'hoehe',3,G(3,-5.5)+1.03,-5.56,PI,1.36,.59);A.boden(h,F_,'buch',-1,-5.5,0,.48,.34,G(-1,-5.5)+1.085-F_);
}
ortDing(ORT.bahn2,'obr_fern',1.2,-5.2,gr(ORT.bahn2,1.2,-5.2));
A.fertig();

// ───── Aktionen ─────
let yn=0,fn=0;
Object.assign(LBT,{obr_glocke:'Stammtischglocke läuten',obr_yeti:'Yeti-Foto prüfen',obr_fern:'Durchs Fernrohr schauen',obr_fund:'Handschuh suchen'});
Object.assign(DTU,{
 obr_glocke:()=>{gl_=1.5;SFX.glocke();toast(pick(['Stammtischglocke! Alle tun, als hätten sie nichts gehört.','Lokalrunde Leitungswasser. Grosszügig!','Rösli ruft: «Wer läutet, wäscht ab!»']))},
 obr_yeti:()=>{SFX.hm();toast(['Unscharf.','Immer noch unscharf.','Ganz nah betrachtet: sehr, sehr unscharf.','Moment. Hat das Foto gerade gewinkt?'][yn++%4])},
 obr_fern:()=>{SFX.pling();toast(pick(['Du siehst Klapswil. Klapswil sieht dich nicht.','Ein Yeti! Ach nein, ein unscharfer Fleck.','Jemand schaut durch ein Fernrohr zurück.','Alles sehr klein. Beat ist trotzdem sauer.']));gain(1)},
 obr_fund:()=>{SFX.plopp();toast(['Ein linker Handschuh.','Noch ein linker Handschuh.','Wieder links. Langsam ist es Absicht.','Ein rechter! Nein. Ein linker, verkehrt herum.'][fn++%4])}});
}
