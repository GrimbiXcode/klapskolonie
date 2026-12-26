// Räume: turm2. Klapstower 4 (Kochshow), 5 (Stille Disco), 6 (Haustiere), 7 (Dachbad)
{const h=TW_K,A=bildAtlas(2048),L=(f,fn)=>raum(h,f,fn),kR=kRnd;kRnd=0; // ohne Fasen wie die übrige Stadt
const F='"Lilita One",sans-serif';
const tx=(x,t,a,b,g,c,m)=>{x.fillStyle=c;x.font=g+'px '+F;x.textAlign='center';x.textBaseline='middle';x.fillText(t,a,b,m)};
const kr=(x,c,a,b,r,s=r)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,r,s,0,0,TAU);x.fill()};
const re=(x,c,a,b,w,hh)=>{x.fillStyle=c;x.fillRect(a,b,w,hh)};
// Schild: Zeilen [Text,Grösse,Farbe]
const sch=(n,w,hh,bg,rand,z,f)=>A.feld(n,w,hh,x=>{if(bg){re(x,rand,0,0,w,hh);re(x,bg,8,8,w-16,hh-16)}f&&f(x,w,hh);const S=z.reduce((s,q)=>s+q[1]*1.15,0);let y=(hh-S)/2;for(const[t,g,c]of z){tx(x,t,w/2,y+g*.6,g,c,w-28);y+=g*1.15}});
const neon=(n,w,hh,t,c,g=hh*.7)=>A.feld(n,w,hh,x=>{re(x,'#171228',0,0,w,hh);x.shadowColor=c;x.shadowBlur=22;for(let i=0;i<2;i++)tx(x,t,w/2,hh/2+4,g,c,w-30);x.shadowBlur=0;tx(x,t,w/2,hh/2+4,g,'rgba(255,255,255,.55)',w-30)});
const post=(x,y,z,n,ry,w,hh,yy=1.45)=>{kCyl(x,y,z,.05,yy,'#5a5566',6,1,0);kBox(x,y+yy-hh/2-.03,z,w+.06,hh+.06,.05,'#6b4526',0,ry);if(kS)A.bild(h,7,n,x+sin(ry)*.06,yy,z+cos(ry)*.06,ry,w,hh)};
const lok=(x,y,z,ry)=>(k,a,b,c,sx,sy,sz,col,rx=0,rz=0)=>kP(k,M4(x,y,z,0,ry,0).multiply(M4(a,b,c,rx,0,rz,sx,sy,sz)),col);

// ───── Bilder ─────
neon('disko',1024,150,'STILLE DISCO','#ff4fd8');neon('bar',320,130,'BAR','#4af0ff');neon('psst',512,110,'PSSST! Hier tanzt man leise','#ffe04a',46);neon('gard',512,110,'GARDEROBE','#7dff9a');neon('kopf',512,110,'KOPFHÖRER','#ff9a3a');
sch('einl',300,200,'#171228','#ff4fd8',[['EINLASS',52,'#fff'],['nur mit Flossen',30,'#ffe04a'],['Schuhe egal.',24,'#4af0ff']]);
sch('karte',256,320,'#22303a','#8a5a30',[['KARTE',40,'#ffd23d'],['Eiswasser 2.–',28,'#fff'],['Fischsaft 4.–',28,'#fff'],['Schlumi-Schorle',28,'#fff'],['Stille (gratis)',28,'#9dff8a']]);
A.feld('flaschen',320,260,x=>{re(x,'#2a1f3a',0,0,320,260);const c=['#e8364f','#ffb81c','#4ac8e8','#5aa84a','#ff7fb8','#c9b6ff'],r=rng(5);for(let j=0;j<3;j++){const y=80+j*85;for(let i=0;i<9;i++){const a=10+i*34,hh=42+r()*22,q=c[floor(r()*6)];re(x,q,a,y-hh,22,hh);re(x,q,a+7,y-hh-13,8,14);re(x,'rgba(255,255,255,.7)',a+3,y-hh*.6,16,12)}re(x,'#8a5a30',0,y,320,7)}});
for(const[n,bg,a,b]of[['po1','#7a4fd0','LEISE','LAUT'],['po2','#e8364f','DJ FLOSSE','jeden Freitag'],['po3','#2f8f7a','SCHAUMPARTY','ohne Schaum'],['po4','#2f5fa8','VERMISST','1 linker Schuh']])sch(n,200,280,bg,'#fff6ea',[[a,44,'#ffd23d'],[b,28,'#fff']],(x,w)=>{kr(x,'#22243c',w/2,215,26,34);kr(x,'#fff',w/2,222,17,24);for(const s of[-1,1])kr(x,'#fff',w/2+s*9,200,6),kr(x,'#111',w/2+s*9,200,3);kr(x,'rgba(255,255,255,.25)',44,50,18)});
A.feld('nummern',512,70,x=>{for(let i=0;i<8;i++){kr(x,'#e8b02a',32+i*64,35,26);tx(x,String([3,8,12,19,23,47,48,99][i]),32+i*64,37,28,'#3a2418')}});
// Kochshow
sch('gold',1024,160,'#1c1a17','#d9a326',[['DER GOLDENE KOCH',86,'#ffd23d'],['Die grosse Klapswiler Kochshow',32,'#f3ece0']],x=>{for(const a of[80,944])kr(x,'#d9a326',a,70,34),kr(x,'#d9a326',a,116,12,26)});
sch('send',300,110,'#b8322f','#22222a',[['AUF SENDUNG',42,'#fff']]);sch('klat',512,110,'#f3ece0','#8a2f4a',[['BITTE KLATSCHEN',52,'#8a2f4a']]);
sch('regel',256,320,'#f3ece0','#7d6233',[['REGELN',42,'#7d6233'],['1. Flossen waschen',24,'#222'],['2. Jury nicht klapsen',24,'#222'],['3. Salz ist kein',24,'#222'],['Konfetti',24,'#222']]);
sch('sieger',256,320,'#2f5fa8','#d9a326',[['SIEGER',44,'#ffd23d'],['Vorjahr:',24,'#fff'],['ein Toast',32,'#fff'],['(leicht verbrannt)',22,'#fff']]);
A.feld('emblem',384,384,x=>{kr(x,'#d9a326',192,192,190);kr(x,'#1c1a17',192,192,174);kr(x,'#d9a326',192,192,120);kr(x,'#fbf5ea',192,192,110);kr(x,'#fff',192,152,52,40);for(const s of[-1,1])kr(x,'#fff',192+s*40,164,32);re(x,'#fff',150,170,84,62);x.strokeStyle='#8a2f4a';x.lineWidth=5;x.strokeRect(150,212,84,20);tx(x,'★ GOLD ★',192,262,28,'#7d6233');tx(x,'DER GOLDENE KOCH',192,42,27,'#ffd23d')});
// Haustiere
sch('praxis',720,130,'#2f8f7a','#fff6ea',[['TIERARZT & TIERHOTEL',56,'#fff'],['Dr. Schnäbeli',30,'#ffe9b0']]);
sch('warte',400,130,'#fff6ea','#2f8f7a',[['WARTEZIMMER',48,'#2f8f7a'],['Bitte nicht bellen.',28,'#3a2418']]);
for(const[n,t]of[['n1','Bello'],['n2','Frau Miau'],['n3','Hoppel'],['n4','Gurke'],['n5','Sir Quak'],['n6','Frei']])sch(n,200,56,'#fff6ea','#8a5a30',[[t,32,'#3a2418']]);
A.feld('roentgen',260,220,x=>{re(x,'#c7cedd',0,0,260,220);re(x,'#0d2030',10,10,240,200);const c='#bfeeff';x.strokeStyle=c;x.lineWidth=8;x.beginPath();x.moveTo(60,110);x.lineTo(180,110);x.stroke();for(let i=0;i<5;i++){x.beginPath();x.arc(85+i*19,128,18,PI*1.1,PI*1.9,true);x.stroke()}kr(x,c,200,90,26);kr(x,'#0d2030',206,85,7);for(const a of[70,95,150,170]){x.beginPath();x.moveTo(a,115);x.lineTo(a-8,170);x.stroke()}tx(x,'Socke!',120,185,28,'#ffd23d');kr(x,'#ffd23d',120,115,12,8)});
A.feld('tierposter',280,200,x=>{re(x,'#ffc22e',0,0,280,200);for(const[a,c]of[[70,'#8a5a30'],[200,'#5a5566']]){kr(x,c,a,100,46);for(const s of[-1,1])kr(x,c,a+s*36,62,18,24),kr(x,'#111',a+s*16,92,6);kr(x,'#111',a,110,9,6)}tx(x,'Impfen ist cool',140,175,30,'#3a2418')});
A.feld('pfoten',512,128,x=>{for(let i=0;i<8;i++){const a=30+i*64,b=i%2?86:42;kr(x,'#6b5a4a',a,b+8,13,11);for(let j=0;j<4;j++)kr(x,'#6b5a4a',a-18+j*12,b-11-(j===1||j===2?6:0),6)}});
sch('leine',400,110,'#8a5a30','#e8b02a',[['LEINEN',40,'#ffd23d'],['Menschen bitte anleinen',28,'#fff']]);
// Dachbad
sch('s1',420,200,'#fff6ea','#2f5fa8',[['BADEORDNUNG',48,'#2f5fa8'],['Nicht vom Beckenrand',30,'#222'],['klapsen. Ausser',30,'#222'],['mit Anlauf.',30,'#222']]);
sch('s2',420,160,'#4ac8e8','#fff',[['DACHBAD',68,'#fff'],['Wasser: frisch(e Farbe)',26,'#fff']]);
sch('s3',420,160,'#e8364f','#fff',[['BADEMEISTER',46,'#fff'],['sieht alles. Fast.',28,'#ffe9b0']]);
sch('s4',420,160,'#2f7d5b','#e8b02a',[['POOLBAR',64,'#ffd23d'],['Alles mit Schirmli',28,'#fff']]);
sch('s5',420,130,'#ffc22e','#3a2418',[['UMKLEIDE',56,'#3a2418']]);
sch('s6',420,160,'#fff6ea','#e8862a',[['SONNENCREME',44,'#e8862a'],['Faktor 50 Pinguin',28,'#222']]);
for(const[n,a,b]of[['t1','#e8364f','#fff'],['t2','#2f5fa8','#ffd23d'],['t3','#2f8f7a','#ff9ecb']])A.feld(n,96,200,x=>{re(x,a,0,0,96,200);for(let i=0;i<5;i++)re(x,b,0,14+i*40,96,14);kr(x,b,48,100,18);kr(x,a,48,100,9)});

// ───── 4: Der Goldene Koch, nur Wände und Ränder ─────
L(4,y=>{
 // Kameras auf Stativ in den Ecken
 for(const[x,z,ry]of[[-10.6,-8.3,.8],[-10.6,7.9,2.3],[10.6,7.9,-2.3]]){const m=lok(x,y,z,ry);for(const a of[0,2.1,4.2])m('box',sin(a)*.22,0,cos(a)*.22,.05,1.3,.05,'#5a5566',-cos(a)*.3,sin(a)*.3);m('box',0,1.25,0,.36,.34,.6,'#22222a');m('cyl 8 1',0,1.42,.3,.13,.3,.13,'#3a3346',PI/2);m('box',.1,1.6,-.2,.07,.07,.07,hdr(3,.3,.2));kBox(x,y,z,.5,1.5,.5,'#22222a',0);if(!kS){const[X,Z]=kW(x,z);addS({t:1,x:X,z:Z,r:.35,y0:fr.y+y,y1:fr.y+y+1.5,th:1})}}
 // Scheinwerferattrappen an einer Schiene
 for(const z of[-5,7]){kBox(-2,y+3.12,z,15,.06,.06,'#22222a',0);for(let i=0;i<8;i++){const x=-9+i*2;kBox(x,y+2.95,z,.05,.18,.05,'#22222a',0);kP('cyl 8 .7',M4(x,y+2.9,z,z<0?.7:-.7,0,0,.13,.24,.13),'#33303c');kP('cyl 8 1',M4(x,y+2.89,z+(z<0?.01:-.01),z<0?.7:-.7,0,0,.1,.02,.1),hdr(2.4,2,1.3))}}
 // Pokalvitrine rechts hinten bei der Jury
 kBox(11.42,y,5.35,.55,.8,2.4,'#6b4526',2);kBox(11.66,y+.8,5.35,.06,1.6,2.4,'#8a2f4a',0);kBox(11.42,y+2.4,5.35,.55,.08,2.45,'#6b4526',0);for(const s of[-1,1])kBox(11.42,y+.8,5.35+s*1.18,.55,1.6,.05,'#d9a326',0);kBox(11.42,y+1.6,5.35,.5,.04,2.3,'#cfe3ee',0);
 for(let j=0;j<2;j++)for(let i=0;i<4;i++){const z=4.5+i*.57,Y=y+.8+j*.84,k=.8+((i+j)%3)*.2,g=j&&i===2?'#a9733f':'#e8b02a';kP('cyl 8 1',M4(11.4,Y,z,0,0,0,.12,.07,.12),'#3a2a24');if(j&&i===2){kP('box',M4(11.4,Y+.07,z,0,0,0,.08,.3,.34),g);kP('box',M4(11.355,Y+.11,z,0,0,0,.012,.22,.26),'#5b3a28')}else{kP('cyl 8 1',M4(11.4,Y+.07,z,0,0,0,.03,.15*k,.03),g);kP('cyl 12 1.6',M4(11.4,Y+.07+.15*k,z,0,0,0,.09,.2*k,.09),g)}}
 // Kabel am Rand
 for(let i=0;i<2;i++)kBox(-11.2+i*.25,y+.004,0,.06,.025,13,'#22222a',0);
});
A.bild(h,4,'gold',-1.75,2.82,-9.18,0,7.4,.82);A.bild(h,4,'send',6.7,2.8,-9.18,0,1.8,.66);A.bild(h,4,'regel',-8.36,1.72,-9.18,0,1.05,1.3);A.bild(h,4,'sieger',5.01,1.72,-9.18,0,1.05,1.3);
A.bild(h,4,'klat',0,2.82,9.18,PI,4.2,.9);A.bild(h,4,'sieger',8.36,1.72,9.18,PI,1.05,1.3);A.bild(h,4,'regel',-8.36,1.72,9.18,PI,1.05,1.3);
for(const z of[-5.35,1.78])A.bild(h,4,'gold',-11.68,2.82,z,PI/2,3.2,.5);A.bild(h,4,'send',11.68,2.8,5.35,-PI/2,1.6,.58);A.bild(h,4,'sieger',11.68,1.72,-1.78,-PI/2,1.05,1.3);
A.boden(h,4,'emblem',-.5,1,0,3.2,3.2);

// ───── 5: Stille Disco ─────
const neonK=(y,x,z,w,hh,ry,c)=>{for(const s of[-1,1])kP('box',M4(x,y+s*hh/2,z,0,ry,0,w+.08,.05,.05),c)};
L(5,y=>{
 // Tanzfläche: dunkler Rahmen
 for(const s of[-1,1]){kBox(s*5.1,y,-.9,.16,.035,10.2,'#22222a',0);kBox(0,y,-.9+s*5.1,10.36,.035,.16,'#22222a',0)}
 // Bühne und DJ-Pult
 kBox(0,y,-8.05,7.2,.35,2.3,'#2a2440',1);kBox(0,y+.3,-6.89,7.2,.05,.04,hdr(2.4,.4,2),0);
 kBox(0,y+.35,-7.6,3,.95,.7,'#1a1628',2);kBox(0,y+1.3,-7.6,3.15,.07,.82,'#8f99b3',0);for(let i=0;i<11;i++)kBox(-1.25+i*.25,y+.6,-7.235,.12,.2+.5*wRnd(i+90),.02,[hdr(2,.4,1.8),hdr(.3,1.8,2),hdr(2,1.6,.3)][i%3],0);
 kBox(0,y+1.37,-7.6,.6,.08,.5,'#33303c',0);for(let i=0;i<4;i++){kBox(-.18+i*.12,y+1.45,-7.5,.05,.03,.12,'#fff',0);kBox(-.18+i*.12,y+1.45,-7.72,.06,.06,.06,hdr(.3,2,1),0)}
 for(const s of[-1,1]){kBox(s*.85,y+1.37,-7.6,.78,.05,.7,'#c7cedd',0)}
 kP('box',M4(1.3,y+1.52,-7.8,-.25,.0,0,.34,.3,.03),'#22222a');
 // Boxentürme
 for(const s of[-1,1]){const x=s*4.35;kBox(x,y,-8.6,1.1,2.5,.9,'#22202c',2);for(const[b,r]of[[.55,.36],[1.35,.36],[2.05,.2]]){kP('cyl 9 1',M4(x,y+b,-8.14,PI/2,0,0,r,.03,r),'#5a5566');kP('cyl 7 .3',M4(x,y+b,-8.13,PI/2,0,0,r*.55,.1,r*.55),'#111018')}kBox(x,y+2.5,-8.6,.9,.05,.7,hdr(.4,1.8,2),0)}
 // Lange Theke links, Barkeeper dahinter
 kBox(-9.9,y,-2.25,.7,1,6.6,'#7a4fd0',2);kBox(-9.9,y+1,-2.25,.9,.08,6.75,'#fff6ea',0);kBox(-9.54,y+.18,-2.25,.04,.06,6.5,hdr(.3,1.9,2.2),0);
 for(let i=0;i<6;i++){const z=-5+i*1.1;kCyl(-9.05,y,z,.06,.6,'#8f99b3',6,1,0);kCyl(-9.05,y,z,.24,.04,'#5a5566',9,1,0);kCyl(-9.05,y+.6,z,.23,.09,i%2?'#e8364f':'#ffc22e',12,1,0)}
 for(let i=0;i<7;i++){const z=-5.1+i*.95,c=['#e8364f','#4ac8e8','#ffc22e','#5aa84a'][i%4];kCyl(-9.9+(i%3-1)*.14,y+1.08,z,.07,.18,c,6,1.3,0)}
 for(const z of[-5.35,-1.78]){kBox(-11.6,y+.92,z,.2,.06,1.6,'#8a5a30',0);for(let i=0;i<5;i++)kCyl(-11.56,y+.98,z-.6+i*.3,.07,.3,['#e8364f','#4ac8e8','#ffb81c','#5aa84a','#ff7fb8'][i],6,.5,0)}
 neonK(y+2.82,-11.66,-1.78,1.5,.66,PI/2,PNK);
 // Sitznischen rechts
 for(const z of[-2.2,1.4,5]){for(const s of[-1,1]){const b=z+s*1.05;kBox(10.6,y,b,2,.4,.6,'#b8322f',2);kBox(10.6,y+.4,b+s*.24,2,.75,.14,'#8a2430',0)}
  kCyl(10.4,y,z,.07,.66,'#8f99b3',6,1,0);kCyl(10.4,y+.66,z,.5,.06,'#22222a',9,1,0);if(!kS){const[X,Z]=kW(10.4,z);addS({t:1,x:X,z:Z,r:.45,y0:fr.y+y,y1:fr.y+y+.72,th:1})}
  kCyl(10.25,y+.72,z-.15,.07,.2,'#4ac8e8',6,1.3,0);kCyl(10.55,y+.72,z+.18,.07,.2,'#ffc22e',6,1.3,0);kP('sph 7 5',M4(11.4,y+1.75,z,0,0,0,.14),hdr(2.4,1.2,2))}
 // Absperrkordel beim Lift
 for(const z of[-6.1,-4.9,-3.7]){kCyl(8.35,y,z,.2,.04,'#d9a326',9,1,0);kCyl(8.35,y,z,.045,.98,'#d9a326',6,1,0);kP('sph 7 5',M4(8.35,y+1,z,0,0,0,.08),'#e8b02a')}
 for(const z of[-5.5,-4.3]){for(const s of[-1,1])kP('box',M4(8.35,y+.83,z+s*.3,s*.22,0,0,.06,.06,.61),'#c81e3a')}
 // Garderobe vorne rechts
 kBox(6.3,y,7.3,3.6,1,.55,'#2f7d5b',2);kBox(6.3,y+1,7.3,3.75,.07,.7,'#fff6ea',0);kBox(6.3,y+1.72,8.95,4,.05,.05,'#8f99b3',0);for(const s of[-1,1])kBox(6.3+s*2,y,8.95,.07,1.75,.07,'#8f99b3',0);
 for(let i=0;i<12;i++){const x=4.55+i*.32,c=['#e8364f','#2f5fa8','#ffc22e','#5aa84a','#ff7fb8','#8a5a30','#22222a'][(i*3)%7];kBox(x,y+.82,8.95,.2,.78,.44,c,0);kBox(x,y+1.6,8.95,.03,.12,.03,'#c7cedd',0);if(i%3===0)kP('sph 7 5',M4(x,y+1.86,8.95,0,0,0,.13,.11,.13),c)}
 kCyl(5,y+1.07,7.3,.15,.05,'#d9a326',9,.7,0);kP('dom 14',M4(5,y+1.12,7.3,0,0,0,.09),'#e8b02a');
 // Kopfhörer-Ausgabe vorne links
 kBox(-6.7,y,8.2,3.2,.95,.7,'#e8862a',2);kBox(-6.7,y+.95,8.2,3.35,.07,.82,'#fff6ea',0);
 for(let i=0;i<10;i++){const x=i<5?-7.95+i*.62:-7.95+(i-5)*.62,b=i<5?1.02:null,c=['#ff4fd8','#4af0ff','#7dff9a'][i%3],X=b?x:x,Y=b?y+1.15:y+1.75,Z=b?8.15:9.1;kP('tor 8 .2',M4(X,Y,Z,PI/2,0,0,.16),'#22222a');for(const s of[-1,1])kP('box',M4(X+s*.16,Y-.14,Z,0,0,0,.08,.15,.13),c)}
 // Fotokasten hinten links
 kBox(-8.2,y,-8.65,1.8,2.45,1,'#2f5fa8',2);kBox(-7.75,y+.1,-8.135,.75,1.9,.03,'#e8364f',0);for(let i=0;i<4;i++)kBox(-8.03+i*.19,y+.1,-8.11,.07,1.9,.03,'#b8322f',0);kBox(-8.65,y+1.1,-8.13,.55,.6,.03,'#c7cedd',0);kBox(-8.2,y+2.45,-8.6,1.2,.14,.3,hdr(2.4,2,1),0);
 // Chill-Ecke hinten rechts und vorne links
 M_.sofa(h,6.5,-8.6,5,0,'#7a4fd0');kCyl(6.5,y,-7.3,.45,.4,'#22222a',9,1,2);kCyl(6.45,y+.4,-7.3,.07,.22,'#ff7fb8',6,1.3,0);
 for(const[x,z,c]of[[-10.4,4,'#ff7fb8'],[-10.6,6.4,'#4ac8e8'],[-10,8,'#ffc22e']]){kCyl(x,y,z,.55,.34,c,9,.75,2);kP('sph 10 6',M4(x,y+.34,z,0,0,0,.42,.14,.42),mixc(c,'#fff',.25))}
 M_.pflanze(h,11,8.4,5);M_.pflanze(h,-11.1,2,5);
});
A.bild(h,5,'disko',0,2.82,-9.17,0,6.4,.82);for(const s of[-1,1])A.bild(h,5,s<0?'po1':'po2',s*1.67,1.7,-9.18,0,1.05,1.45);
A.bild(h,5,'einl',8.36,1.75,-9.18,0,1.2,.8);A.bild(h,5,'psst',6.3,2.82,-9.18,0,3.2,.66);
A.bild(h,5,'bar',-11.66,2.82,-1.78,PI/2,1.5,.6);for(const z of[-5.35,-1.78])A.bild(h,5,'flaschen',-11.68,1.72,z,PI/2,1.55,1.26);A.bild(h,5,'karte',-11.68,1.72,1.78,PI/2,1.05,1.3);
A.bild(h,5,'po3',11.68,1.72,-1.78,-PI/2,1,1.4);A.bild(h,5,'po4',11.68,1.72,1.78,-PI/2,1,1.4);A.bild(h,5,'po1',11.68,1.72,5.35,-PI/2,1,1.4);
A.bild(h,5,'gard',6.3,2.82,9.18,PI,3,.65);A.bild(h,5,'nummern',6.3,2.15,9.18,PI,3.8,.52);A.bild(h,5,'kopf',-6.7,2.82,9.18,PI,3,.65);
A.bild(h,5,'po2',1.67,1.7,9.18,PI,1.05,1.45);A.bild(h,5,'po3',-1.67,1.7,9.18,PI,1.05,1.45);
// Leute: DJ auf der Bühne, Barkeeper, Garderobe
{const dj=inH(h,0,-8.35,5,0,'r','tanz');dj.y=dj.hy_=dj.y+.35;inH(h,-10.75,-2,5,PI/2,'r','markt');inH(h,6.3,8.1,5,PI,'r','markt')}
// Bewegtes: Leuchtfliesen, Plattenteller, Discokugel, Lichtflecken
let scratch=0;
{const N=100,fl=new T.InstancedMesh(new T.PlaneGeometry(.95,.95).rotateX(-PI/2),new T.MeshBasicMaterial(),N),C=new T.Color(),FA=[[.9,.04,.55],[.02,.6,.85],[.95,.55,.02],[.08,.75,.1],[.3,.08,.95]];
 for(let i=0;i<N;i++){fl.setMatrixAt(i,M4((i%10)-4.5,0,(i/10|0)-4.5));fl.setColorAt(i,C.setRGB(.1,.08,.18))}
 raumDing(h,5,fl,0,.022,-.9);
 const teller=[-1,1].map(s=>{const g=new T.Group();g.add(new T.Mesh(new T.CylinderGeometry(.3,.3,.03,18),new T.MeshStandardMaterial({color:'#15121c',roughness:.4})));const m=new T.Mesh(new T.BoxGeometry(.2,.012,.07),new T.MeshBasicMaterial({color:'#ff4fd8'}));m.position.set(.1,.022,0);g.add(m);return raumDing(h,5,g,s*.85,1.44,-7.6)});
 const kugel=raumDing(h,5,new T.Mesh(new T.IcosahedronGeometry(.3,2),new T.MeshStandardMaterial({color:'#e8f0ff',metalness:.7,roughness:.18,emissive:'#556',flatShading:true})),0,2.75,-.9);
 const P_=new T.InstancedMesh(new T.PlaneGeometry(.16,.16).rotateX(PI/2),new T.MeshBasicMaterial(),36);for(let i=0;i<36;i++)P_.setColorAt(i,C.setRGB(...FA[i%5]));raumDing(h,5,P_,0,3.22,-.9);
 let takt=-1;
 raumLeben(h,5,dt=>{const s=scratch>now,n=floor(now*(s?7:1.8));for(const t of teller)t.rotation.y+=dt*(s?sin(now*30)*18:3.5);kugel.rotation.y+=dt*(s?4:.7);
  for(let i=0;i<36;i++){const a=i*2.4+now*(s?1.6:.35),r=1.2+(i%7)*1.05;P_.setMatrixAt(i,M4(cos(a)*r,0,clamp(sin(a)*r,-7,7)))}P_.instanceMatrix.needsUpdate=true;
  if(n===takt)return;takt=n;for(let i=0;i<N;i++){const x=i%10,z=i/10|0,m=n/8|0,k=m%3===0?x+z+n:m%3===1?floor(hypot(x-4.5,z-4.5))-n+900:floor(wRnd(i*3.1+n*1.7)*5),f=FA[k%5],d=(x+z)%2?1:.45;fl.setColorAt(i,C.setRGB(f[0]*d,f[1]*d,f[2]*d))}fl.instanceColor.needsUpdate=true})}
// Aktionen
L(5,y=>{dg(h,'scratch',0,-6.55,5);dg(h,'jacke',6.3,6.6,5)});
Object.assign(LBT,{scratch:'Platte scratchen',jacke:'Jacke abholen'});
Object.assign(DTU,{
 scratch:d=>{if(scratch>now)return;scratch=now+6;for(let i=0;i<4;i++)hiss(i%2?3200:700,.16,.45,3,i%2?600:3000,i*.19);toast('Kritz-kratz! Alle tanzen doppelt so wild. Zu hören ist nichts.');inc('lscratch');gain(4);
  for(const o of LEU_S)if(o.h===d.h.i&&o.f===5&&o.a==='tanz')o.eig=o=>{if(scratch<now){o.eig=null;return null}o.yaw+=.12;return{tanz:1,up:1,hop:abs(sin(now*13+o.i))*.3}}},
 jacke:()=>{SFX.klick();toast(pick(['Nummer 47. Das ist nicht deine Jacke.','Deine Jacke? Du hast nur Federn.','Gefunden: ein einzelner Handschuh. Gratuliere.','Die Garderobe nimmt auch Klapse. Keine Rückgabe.']));inc('ljacke')}});

// ───── 6: Tierarzt und Tierhotel ─────
// Tier: sitzt auf y, schaut nach ry. art: 0 Hund, 1 Katze, 2 Hase, 3 Küken
const tier=(x,y,z,ry,c,art,s=1,schlaf)=>{const m=lok(x,y,z,ry),d=mixc(c,'#000',.25);m('sph 7 5',0,.16*s,0,.18*s,.16*s,.24*s,c);const hy=schlaf?.17:.34;m('sph 7 5',0,hy*s,.18*s,.14*s,.13*s,.13*s,c);
 for(const q of[-1,1]){if(art===0)m('sph 7 5',q*.13*s,(hy+.02)*s,.17*s,.04*s,.1*s,.07*s,d);else if(art<3)m('cyl 6 0',q*.07*s,(hy+.09)*s,.17*s,.045*s,(art===2?.26:.11)*s,.035*s,d);if(!schlaf)m('box',q*.055*s,hy*s,.3*s,.03*s,.035*s,.02*s,'#15121c')}
 if(art===3)m('cyl 6 0',0,(hy-.02)*s,.29*s,.04*s,.12*s,.04*s,'#ffa21a',PI/2);else m('sph 7 5',0,(hy-.04)*s,.3*s,.045*s,.035*s,.035*s,'#3a2a24');if(art<2)m('box',0,.14*s,-.22*s,.05*s,.05*s,.26*s,d,.6)};
const korb=(x,y,z,c)=>{kP('tor 16 .25',M4(x,y+.12,z,0,0,0,.5,.5,.5),'#a9733f');kCyl(x,y,z,.5,.1,c,9,1,0)};
L(6,y=>{
 // Käfige an der linken Wand
 for(let i=0;i<6;i++){const z=-6.3+i*1.8,c=['#2f8f7a','#e8862a','#7a4fd0','#2f5fa8','#b8322f','#5aa84a'][i];kBox(-11.1,y,z,1,.2,1.5,c,2);kBox(-11.1,y+.95,z,1.04,.08,1.54,c,2);for(const s of[-1,1])kBox(-11.1,y+.2,z+s*.73,1,.75,.04,'#cfe3ee',0);for(let j=0;j<7;j++)kBox(-10.63,y+.2,z-.63+j*.21,.025,.75,.025,'#8f99b3',0);
  kCyl(-10.85,y+.2,z+.5,.12,.07,'#e8364f',6,1.2,0);if(i<5)tier(-11.1,y+.2,z-.1,PI/2+(i%2?.3:-.2),['#c98f52','#5a5566','#fff','#ffd84a','#d98a1a'][i],[0,1,2,3,1][i],1.25);else kP('tor 10 .3',M4(-11.1,y+.25,z,0,0,0,.14),'#e8b02a')}
 // Aquarium als Raumteiler: Schrank, Rahmen, Kies, Pflanzen
 kBox(-4.6,y,-3.4,3.4,.75,.9,'#6b4526',2);for(const a of[-1,1]){for(const b of[-1,1])kBox(-4.6+a*1.62,y+.75,-3.4+b*.38,.06,1.15,.06,'#22222a',0)}kBox(-4.6,y+1.9,-3.4,3.34,.16,.86,'#22222a',0);kBox(-4.6,y+.75,-3.4,3.2,.1,.72,'#c9a96e',0);
 for(let i=0;i<9;i++)kP('cyl 6 0',M4(-5.95+i*.34,y+.85,-3.4+(i%3-1)*.2,0,0,(i%2-.5)*.3,.06,.3+.35*wRnd(i+40),.06),i%2?'#2f8f3e':'#5aa84a');kP('sph 7 5',M4(-3.7,y+.95,-3.4,0,0,0,.22,.14,.18),'#8f99b3');if(!kS){const[X,Z]=kW(-4.6,-3.4);addS({t:0,x:X,z:Z,hx:1.7,hz:.45,y0:fr.y+y+.7,y1:fr.y+y+2.05,c:fr.c,s:fr.s,th:1})}
 // Futterregale hinten
 M_.regal(h,-8.4,-8.9,3,0,6,['#e8364f','#ffc22e','#2f5fa8','#5aa84a'],2);M_.regal(h,-1.7,-8.9,2.8,0,6,['#d98a1a','#fff','#7a4fd0','#ff7fb8'],2);
 for(let i=0;i<3;i++){kP('sph 7 5',M4(.6+i*.5,y+.26,-8.8,0,0,0,.24,.3,.22),['#c9a96e','#dcae72','#c98f52'][i]);kP('cyl 8 .6',M4(.6+i*.5,y+.5,-8.8,0,0,0,.09,.1,.09),'#8a5a30')}
 // Empfang beim Lift
 kBox(6,y,-4.4,2.8,1,.65,'#2f8f7a',2);kBox(6,y+1,-4.4,2.95,.07,.8,'#fff6ea',0);kBox(5.3,y+1.07,-4.45,.55,.38,.05,'#22222a',0);kCyl(6.9,y+1.07,-4.35,.13,.2,'#ffc22e',6,1,0);kP('dom 14',M4(6.3,y+1.07,-4.2,0,0,0,.08),'#e8b02a');
 // Behandlung rechts: Tisch, Schrank, Stellwand, Waage
 kBox(9.6,y+.85,.2,1.6,.08,.9,'#c7cedd',2);kCyl(9.6,y,.2,.1,.85,'#8f99b3',6,1,0);kCyl(9.6,y,.2,.4,.06,'#8f99b3',9,1,0);tier(9.5,y+.93,.2,-.3,'#d98a1a',1,1.2);kP('tor 10 .3',M4(9.55,y+1.22,.34,.3,0,0,.14),'#fff');
 kBox(11.4,y,.2,.6,.95,2.4,'#fff',2);for(let i=0;i<5;i++)kCyl(11.4,y+.95,-.75+i*.3,.09,.16+.08*(i%3),['#e8364f','#4ac8e8','#5aa84a','#ffc22e','#c9b6ff'][i],6,1,0);kBox(11.4,y+1.45,1.2,.1,.4,.4,'#fff',0);kBox(11.34,y+1.55,1.2,.03,.2,.07,'#e8364f',0);kBox(11.34,y+1.615,1.2,.03,.07,.2,'#e8364f',0);
 for(const z of[-2.2,2.6]){kBox(10.6,y+.15,z,1.9,1.55,.08,'#bfe6f5',2);for(const s of[-1,1])kBox(10.6+s*.85,y,z,.08,.15,.4,'#8f99b3',0)}
 kBox(10.9,y,4,.9,.1,.9,'#8f99b3',0);kBox(11.3,y+.1,4,.08,.9,.08,'#8f99b3',0);kBox(11.25,y+1,4,.12,.25,.35,'#fff',0);
 // Wartezimmer vorne
 for(let i=0;i<4;i++)M_.stuhl(h,-.9+i*.9,8.6,6,PI,['#2f8f7a','#ffc22e'][i%2]);kBox(3.3,y,3.4,.9,.45,.9,'#c98f52',2);for(let i=0;i<3;i++)kBox(3.3,y+.45+i*.025,3.4,.34,.02,.46,['#e8364f','#2f5fa8','#fff'][i],0,i*.4);
 tier(2.9,y,8.5,PI+.3,'#8a5a30',0,1.3);kBox(-1.9,y,8.7,.6,.45,.45,'#e8364f',2);for(let j=0;j<4;j++)kBox(-2.1+j*.13,y+.08,8.47,.025,.3,.02,'#fff',0);
 // Kratzbäume
 for(const[x,z,n]of[[-7.3,6.6,0],[-9.6,8.1,1]]){kBox(x,y,z,1.1,.12,1.1,'#8a5a30',2);kCyl(x,y+.1,z,.12,1.8,'#dcae72',6,1,2);kBox(x+.35,y+.75,z,.7,.1,.6,'#7a4fd0',0);kBox(x-.3,y+1.3,z,.65,.1,.6,'#2f8f7a',0);kBox(x,y+1.9,z,.7,.1,.7,'#7a4fd0',0);tier(x,y+2,z,2.4+n,n?'#fff':'#d98a1a',1,1.1);if(!n)tier(x+.4,y+.85,z,1.6,'#5a5566',1);kBox(x+.62,y+.45,z+.2,.015,.3,.015,'#22222a',0);kP('sph 7 5',M4(x+.62,y+.45,z+.2,0,0,0,.07),'#e8364f')}
 // Teppiche und Turnplatz in der Mitte: Reifen, Hürden, Tunnel, Wippe, Hundehütte
 M_.teppich(h,1.6,3,5.2,3.4,'#e8862a',6);M_.teppich(h,-1.4,.2,5.4,3.6,'#5aa84a',6);
 for(const s of[-1,1])kBox(-3.3+s*.55,y,.2,.07,.45,.07,'#8a5a30',0);kP('tor 12 .14',M4(-3.3,y+.75,.2,PI/2,0,0,.55),'#e8364f');
 for(const x of[-2,-1]){for(const s of[-1,1])kBox(x,y,.2+s*.6,.07,.5,.07,'#fff6ea',0);kBox(x,y+.3,.2,.06,.07,1.2,'#e8364f',0)}
 for(let i=0;i<4;i++)kP('tor 12 .14',M4(-.1+i*.32,y+.42,.2,0,0,PI/2,.42),i%2?'#ffc22e':'#2f5fa8');
 kP('box',M4(-1.4,y+.2,-1.1,0,0,.12,1.8,.07,.4),'#7a4fd0');kP('cyl 8 1',M4(-1.4,y+.12,-1.32,PI/2,0,0,.12,.44,.12),'#8a5a30');
 kBox(1.6,y,-7.6,1.2,.75,1,'#c98f52',2);kP('pri',M4(1.6,y+.75,-7.6,0,0,0,1.4,.55,1.15),'#b8322f');kBox(1.6,y,-7.09,.5,.55,.02,'#2a1c14',0);tier(1.6,y,-6.9,.2,'#d98a1a',0,1.1);
 // Körbchen, Knochen, Bällchen
 korb(-7.2,y,2.2,'#e8364f');tier(-7.2,y+.1,2.2,.8,'#c98f52',0,1.3,1);korb(-7.6,y,-.6,'#2f5fa8');tier(-7.6,y+.1,-.6,-2,'#5a5566',1,1.2,1);korb(-5.4,y,8.2,'#ffc22e');
 for(const[x,z]of[[-6,1],[-5,5.6],[-8.6,4.2]]){kBox(x,y+.02,z,.34,.06,.07,'#fff6ea',0,x);for(const s of[-1,1])kP('sph 7 5',M4(x+s*.18*cos(x),y+.06,z-s*.18*sin(x),0,0,0,.06),'#fff6ea')}
 for(let i=0;i<7;i++)kP('sph 7 5',M4(-8+wRnd(i+60)*4,y+.1,3+wRnd(i+70)*4,0,0,0,.1),['#e8364f','#ffc22e','#4ac8e8','#5aa84a'][i%4]);
});
for(let i=0;i<6;i++)A.bild(h,6,'n'+(i+1),-10.56,1.0,-6.3+i*1.8,PI/2,.7,.2);
A.bild(h,6,'praxis',-1.67,2.82,-9.18,0,4.4,.8);A.bild(h,6,'tierposter',-5.01,1.72,-9.18,0,1.15,.83);A.bild(h,6,'tierposter',5.01,1.72,-9.18,0,1.15,.83);
A.bild(h,6,'leine',-11.68,2.82,-1.78,PI/2,2.4,.66);A.bild(h,6,'tierposter',-11.68,1.75,5.35,PI/2,1.2,.86);
A.bild(h,6,'warte',0,2.82,9.18,PI,2.8,.9);A.bild(h,6,'tierposter',1.67,1.72,9.18,PI,1.2,.86);A.bild(h,6,'roentgen',11.68,1.72,1.78,-PI/2,1.25,1.05);A.bild(h,6,'praxis',11.68,2.82,0,-PI/2,3,.55);
A.boden(h,6,'pfoten',6,-2.2,PI/2,4,1);A.boden(h,6,'pfoten',1,-6,.2,4,1);
inH(h,6,-5.2,6,0,'r','markt');inH(h,9.4,-.85,6,0,'r','lehr');
// Fische hinter Glas
{const N=14,fg=merge([[sph(7,5),'#fff',M4(0,0,0,0,0,0,.13,.08,.05)],[new T.ConeGeometry(.07,.12,4),'#fff',M4(-.16,0,0,0,0,-PI/2,1,1,.4)]]),f=new T.InstancedMesh(fg,new T.MeshBasicMaterial({vertexColors:true}),N),C=new T.Color(),m=new T.Object3D();let hunger=0;
 for(let i=0;i<N;i++)f.setColorAt(i,C.set(['#ff8a3a','#ffd23d','#e8364f','#ff7fb8','#4af0ff','#fff'][i%6]));
 raumDing(h,6,f,-4.6,0,-3.4);raumDing(h,6,new T.Mesh(new T.BoxGeometry(3.22,1.06,.76),new T.MeshStandardMaterial({color:'#5fc8f0',transparent:true,opacity:.3,roughness:.1,depthWrite:false})),-4.6,1.37,-3.4);
 let t=0;raumLeben(h,6,dt=>{const hu=hunger>now;t+=dt*(hu?3:1);for(let i=0;i<N;i++){const a=t*(.35+.3*wRnd(i+3))+i*2.1,x=sin(a)*1.35,up=cos(a)>0;m.position.set(x,hu?1.72+sin(t*3+i)*.08:1.05+wRnd(i+9)*.65+sin(t+i)*.06,sin(a*1.7+i)*.24);m.rotation.set(0,up?0:PI,0);m.scale.setScalar(.75+wRnd(i)*.5);m.updateMatrix();f.setMatrixAt(i,m.matrix)}f.instanceMatrix.needsUpdate=true});
 L(6,y=>{dg(h,'fisch',-4.6,-2.6,6)});Object.assign(LBT,{fisch:'Fische füttern'});
 Object.assign(DTU,{fisch:d=>{if(hunger>now)return;hunger=now+5;SFX.blub();puff(d.x,d.y+2,d.z,12,1,1);toast(pick(['Alle 14 Fische kommen. Der dicke zuerst.','Blubb. Das heisst Danke. Oder mehr.','Frau Miau schaut sehr genau zu.']));inc('lfisch');gain(3)}})}

// ───── 7: Dachbad ─────
const schirm=(x,y,z,c)=>{kCyl(x,y,z,.045,2.25,'#fff6ea',6,1,0);kCyl(x,y,z,.28,.1,'#8f99b3',9,1,0);kP('cyl 10 .06',M4(x,y+1.95,z,0,0,0,1.25,.45,1.25),c);kP('sph 7 5',M4(x,y+2.43,z,0,0,0,.07),'#fff')};
const liege=(x,y,z,c)=>{kBox(x,y+.3,z,.8,.12,2,c,2);for(const a of[-1,1])for(const b of[-1,1])kBox(x+a*.32,y,z+b*.85,.08,.3,.08,'#8a5a30',0);kP('box',M4(x,y+.72,z+1.12,.75,0,0,.8,.85,.08).multiply(M4(0,-.5,0)),c)};
L(7,y=>{
 // Liegen (die gelben vorne gab es schon) und Schirme
 for(const x of[3,5.5]){kP('box',M4(x,y+.72,4.12,.75,0,0,.8,.85,.08).multiply(M4(0,-.5,0)),'#ffb81c');liege(x,y,-.6,'#4ac8e8')}
 liege(8.6,y,3,'#ff7fb8');liege(8.6,y,-.6,'#ff7fb8');schirm(4.25,y,3.3,'#e8364f');schirm(4.25,y,-.4,'#ffc22e');schirm(9.9,y,1.2,'#2f5fa8');
 for(const[x,z]of[[4.25,2.1],[4.25,-1.4],[9.7,2]]){kCyl(x,y,z,.05,.45,'#8a5a30',6,1,0);kCyl(x,y+.45,z,.3,.05,'#fff6ea',9,1,0);kCyl(x,y+.5,z,.07,.2,'#ff8a3a',6,1.3,0)}
 // Poolbar mit Strohdach
 kBox(3,y,-6.6,3.8,1,.65,'#c98f52',2);kBox(3,y+1,-6.6,4,.08,.85,'#8a5a30',0);for(let i=0;i<13;i++)kBox(1.25+i*.29,y+.05,-6.255,.14,.9,.03,'#dcae72',0);
 for(const x of[1.1,4.9])for(const z of[-8.3,-6.5])kCyl(x,y,z,.07,2.5,'#8a5a30',6,1,2);kP('pri',M4(3,y+2.45,-7.4,0,0,0,4.6,.85,2.6),'#d9a441');for(let i=0;i<16;i++)kP('cyl 6 0',M4(.85+i*.29,y+2.48,-6.12,PI,0,0,.13,.3,.05),i%2?'#c9922e':'#e0b450');
 for(let i=0;i<4;i++){const x=1.65+i*.9;kCyl(x,y,-5.75,.06,.6,'#8a5a30',6,1,0);kCyl(x,y+.6,-5.75,.23,.09,'#e8364f',9,1,0)}
 for(let i=0;i<5;i++){const x=1.5+i*.75,c=['#ff8a3a','#e8364f','#5aa84a','#ffd23d','#ff7fb8'][i];kCyl(x,y+1.08,-6.55,.08,.2,c,6,1.4,0);kP('cyl 8 0',M4(x+.07,y+1.38,-6.55,0,0,-.4,.13,.08,.13),['#2f5fa8','#fff'][i%2])}
 // Umkleidekabinen
 for(let i=0;i<4;i++)kBox(-8+i*1.4,y,-8.6,.08,2.1,1.2,'#fff6ea',2);kBox(-5.9,y,-9.16,4.2,2.1,.06,'#4ac8e8',2);for(let i=0;i<3;i++){const x=-7.3+i*1.4,c=['#e8364f','#ffc22e','#2f8f7a'][i];kBox(x,y+2,-8.02,1.32,.05,.05,'#8f99b3',0);const n=i===1?5:3;for(let j=0;j<n;j++)kBox(x-.55+j*.24,y+.35,-8.02,.25,1.65,.05+(j%2)*.05,j%2?c:mixc(c,'#fff',.3),0)}
 // Duschen
 for(const z of[-6.2,-4.4]){kCyl(-10.9,y,z,.6,.03,'#8f99b3',9,1,0);kCyl(-11.35,y,z,.06,2.4,'#c7cedd',6,1,2);kBox(-11.05,y+2.36,z,.65,.06,.06,'#c7cedd',0);kCyl(-10.75,y+2.26,z,.2,.12,'#c7cedd',9,.6,0);kBox(-11.27,y+1.2,z,.1,.12,.12,'#e8364f',0)}
 // Badetuchgestell beim Becken
 kBox(-10,y+1.15,1,.06,.06,3,'#8a5a30',0);for(const s of[-1,1])kBox(-10,y,1+s*1.5,.08,1.2,.08,'#8a5a30',2);for(let i=0;i<3;i++)kBox(-10,y+.45,.1+i*.9,.07,.75,.65,['#e8364f','#2f5fa8','#2f8f7a'][i],0);
 // Hochsitz und Rettungsring
 for(const a of[-1,1])for(const b of[-1,1])kBox(1.5+a*.4,y,-4+b*.4,.09,1.5,.09,'#fff6ea',0);kBox(1.5,y+1.5,-4,1.1,.1,1.1,'#e8364f',0);kBox(1.5,y+1.6,-4.5,1.1,.75,.1,'#e8364f',0);kBox(1.5,y,-4,.95,1.5,.95,'#fff6ea',0);
 kP('tor 16 .28',M4(1.5,y+.8,-3.49,PI/2,0,0,.34),'#e8364f');
 // Schwimmringe, Ball, Pflanzen
 for(const[x,z,c]of[[-5.5,0,'#ff7fb8'],[-2.6,2.6,'#ffc22e']])kP('tor 16 .3',M4(x,y+.43,z,0,0,0,.55),c);kP('sph 10 8',M4(-3,y+.55,-.5,0,0,0,.28),'#e8364f');kP('tor 12 .14',M4(-3,y+.55,-.5,0,0,.6,.285),'#fff');
 kP('tor 16 .3',M4(1.4,y+.14,6.4,0,0,0,.6),'#4ac8e8');
 for(const[x,z]of[[-11,8.5],[11,8.5],[11,-3],[0,-8.5]])M_.pflanze(h,x,z,7);
 // Lichterkette an Masten über der Bar-Ecke
 for(const x of[-2,8])kCyl(x,y,8.7,.06,2.6,'#8a5a30',6,1,0);for(let i=0;i<15;i++){const t=(i+.5)/15;kP('oct',M4(-2+t*10,y+2.55-t*(1-t)*1.6,8.7,0,0,0,.11),[hdr(2.4,.6,.4),hdr(2.2,1.7,.3),hdr(.4,1.8,2)][i%3])}for(let i=0;i<10;i++){const a=(i+.5)/10-.0,b=t=>2.55-t*(1-t)*1.6;kP('box',M4(-2+a*10,y+(b(a-.05)+b(a+.05))/2+.07,8.7,0,0,atan2(b(a+.05)-b(a-.05),1),hypot(1,b(a+.05)-b(a-.05)),.02,.02),'#22222a')}
 post(1.5,y,6.9,'s1',0,1.7,.8,1.7);post(7,y,6.6,'s2',PI,1.7,.65,1.8);post(.6,y,-3.6,'s3',0,1,.4,1.35);post(9.9,y,7,'s6',PI,1.3,.5);
 kBox(9.3,y,7,.4,.9,.4,'#fff6ea',2);kCyl(9.3,y+.9,7,.12,.34,'#e8862a',9,.8,0);
 kBox(3,y+2.02,-6.14,1.7,.5,.04,'#6b4526',0);kBox(-5.9,y+2.12,-8.02,2.2,.6,.05,'#6b4526',0);
 dg(h,'creme',9.3,6.4,7);
});
A.bild(h,7,'s4',3,2.27,-6.1,0,1.64,.44);A.bild(h,7,'s5',-5.9,2.42,-7.98,0,2.1,.56);
// Badetücher auf den Liegen (Höhe: Liegefläche)
for(const[n,x,z]of[['t1',3,-.6],['t2',5.5,3],['t3',8.6,-.6]])A.boden(h,7,n,x,z-.15,0,.62,1.6,.45);
inH(h,3,-7.5,7,0,'r','markt');inH(h,.9,-2.6,7,-1.2,'r','turn');
// Duschstrahl
{const N=30,d=new T.InstancedMesh(new T.BoxGeometry(.025,.13,.025),new T.MeshBasicMaterial({color:'#a8e8ff'}),N);raumDing(h,7,d,-10.75,0,-6.2);
 raumLeben(h,7,()=>{for(let i=0;i<N;i++){const t=(now*1.6+wRnd(i))%1,a=i*2.4,r=.04+wRnd(i+31)*.14+t*.06;d.setMatrixAt(i,M4(cos(a)*r,2.2-t*t*2.1,sin(a)*r))}d.instanceMatrix.needsUpdate=true})}
Object.assign(LBT,{creme:'Eincremen'});
Object.assign(DTU,{creme:d=>{SFX.plopp();puff(P.x,P.y+1,P.z,25,2,3);toast(pick(['Eingecremt. Jetzt rutschst du noch besser.','Faktor 50. Du bist jetzt ein weisser Pinguin.','Die Tube macht ein unanständiges Geräusch.']));inc('lcreme');gain(2)}});
A.fertig();kRnd=kR;
}
