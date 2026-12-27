// Räume: turm1 (Klapstower, Stockwerke 0 bis 3)
{
const h=TW_K,A0=bildAtlas(2048),HF='"Lilita One",sans-serif';
// alle Felder etwas verkleinert, damit ein Atlas reicht
const A={...A0,feld:(n,w,ho,fn)=>A0.feld(n,round(w*.75),round(ho*.75),x=>{x.scale(.75,.75);fn(x,w,ho)})};
const re=(x,c,a,b,w,h_)=>{x.fillStyle=c;x.fillRect(a,b,w,h_)},kr=(x,c,a,b,r,s=r)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,r,s,0,0,TAU);x.fill()},
 tx=(x,t,a,b,g,c,m=1e4)=>{x.fillStyle=c;x.font=g+'px '+HF;x.textAlign='center';x.textBaseline='middle';x.fillText(t,a,b,m)},
 pin=(x,a,b,s,c)=>{kr(x,'#22243c',a,b,s*.62,s);kr(x,'#fff',a,b+s*.2,s*.42,s*.72);for(const q of[-1,1]){kr(x,'#fff',a+q*s*.2,b-s*.5,s*.15);kr(x,'#111',a+q*s*.17,b-s*.5,s*.07)}x.fillStyle='#ffa21a';x.beginPath();x.moveTo(a-s*.13,b-s*.36);x.lineTo(a+s*.13,b-s*.36);x.lineTo(a,b-s*.16);x.fill();if(c)re(x,c,a-s*.45,b-s*.12,s*.9,s*.16)};
// Schild: Titel oben, Zeilen darunter
const schild=(n,w,h_,bg,fg,zeilen,gr,titel='#ffd23d')=>A.feld(n,w,h_,x=>{re(x,'#fff6ea',0,0,w,h_);re(x,bg,6,6,w-12,h_-12);zeilen.forEach((t,i)=>tx(x,t,w/2,(i+.5)*(h_-20)/zeilen.length+10,i?gr:gr*1.25,i?fg:titel,w-24))});
// Bodenplatten
const plat=(n,a,b,fug,fn)=>A.feld(n,256,256,x=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){re(x,fug,i*64,j*64,64,64);re(x,(i+j)%2?a:b,i*64+2,j*64+2,61,61)}if(fn)fn(x)});
plat('marmor','#cdbfae','#e6ddcd','#a99d8e');plat('fliese','#a9d3d8','#e4f0ee','#8fb0b4');plat('gummi','#6a6a78','#747488','#5a5a68',x=>{for(let i=0;i<60;i++)re(x,['#8ab8c0','#c09a98','#b0b0c0'][i%3],wRnd(i)*253,wRnd(i+500)*253,3,3)});
A.feld('dielen',256,256,x=>{for(let i=0;i<8;i++){re(x,['#b07a45','#a06c3a','#bd8950','#aa7440'][i%4],i*32,0,32,256);re(x,'#7a5030',i*32,0,2,256);re(x,'#7a5030',i*32,(i*97)%256,32,2)}});
const boden=(f,n)=>{for(let i=0;i<6;i++)for(let j=0;j<5;j++)A.boden(h,f,n,-11.72+(i+.5)*3.907,-9.22+(j+.5)*3.688,0,3.95,3.73,(i+j)%2?.011:.007)};
const teppich=(n,a,b,fn)=>A.feld(n,320,224,x=>{re(x,a,0,0,320,224);x.strokeStyle=b;x.lineWidth=10;x.strokeRect(14,14,292,196);x.lineWidth=4;x.strokeRect(30,30,260,164);if(fn)fn(x)});
// ── Bilder Eingang
A.feld('post',512,192,x=>{re(x,'#5a5566',0,0,512,192);const N=['Dreier','Müller?','Sockenloch','Hürlimann','Käthi','Frackmann','Laib','Gustav','Resi','Flosse','Watsch','Nicht da','Keine Werbung','Ei & Sohn','Pingu jun.','Voll'];for(let i=0;i<32;i++){const a=i%8*63+6,b=(i/8|0)*46+5;re(x,['#d9a53a','#c98f52','#e0b860'][(i*5)%3],a,b,58,42);re(x,'#3a2a24',a+9,b+8,40,6);re(x,'#fff6ea',a+5,b+22,48,15);tx(x,N[(i*7)%16],a+29,b+30,11,'#3a2a24',46);if(i%9===4){re(x,'#fff',a+14,b-3,30,13);re(x,'#e8364f',a+36,b-1,6,5)}}});
schild('posttitel',512,64,'#2f5fa8','#fff',['BRIEFKÄSTEN. Fische bitte klingeln.'],30,'#fff');
schild('tafel',320,400,'#22406e','#fff6ea',['KLAPSTOWER',...h.fn.map((n,i)=>(i||'E')+'   '+n).reverse()],27);
schild('ordnung',224,288,'#8a3b2c','#fff6ea',['HAUSORDNUNG','1. Klapsen erlaubt','2. Aber leise','3. Kein Fisch im Lift','4. Auch kein halber','5. Der Hauswart','hat recht'],24);
schild('nummer',288,160,'#1c1a28','#ff6f5a',['NUMMER','3','Wir sind bei 1'],38);
schild('wcs',128,64,'#2f7d5b','#fff',['WC'],40,'#fff');
schild('hauswart',320,96,'#c9702a','#fff',['HAUSWART','Sprechstunde: nie'],30,'#fff');
A.feld('schluessel',256,192,x=>{re(x,'#8a5a30',0,0,256,192);re(x,'#c98f52',8,8,240,176);for(let i=0;i<15;i++){const a=32+i%5*48,b=28+(i/5|0)*55;kr(x,'#555',a,b,4);if(i!==7){x.strokeStyle=['#ffd23d','#c7cedd','#e8b02a'][i%3];x.lineWidth=6;x.beginPath();x.arc(a,b+16,9,0,TAU);x.stroke();re(x,x.strokeStyle,a-3,b+24,6,18);re(x,x.strokeStyle,a,b+36,9,5)}else tx(x,'?',a,b+24,26,'#8a2f4a')}});
A.feld('automat',160,256,x=>{re(x,'#2f5fa8',0,0,160,256);re(x,'#fff',0,0,160,44);tx(x,'FISCHSTÄBLI',80,24,24,'#2f5fa8',150);re(x,'#12223a',12,54,108,160);for(let i=0;i<5;i++){re(x,'#c7cedd',14,80+i*31,104,3);for(let j=0;j<4;j++)re(x,'#e8a03a',18+j*26,62+i*31,16,17)}for(let i=0;i<6;i++)kr(x,'#ffd23d',139,66+i*18,6);re(x,'#111',20,226,100,20);tx(x,'kalt',139,190,16,'#fff')});
teppich('laeufer','#8a2f4a','#e8b02a',x=>{for(let i=0;i<5;i++)kr(x,'#e8b02a',62+i*49,112,13)});
A.feld('matte',256,128,x=>{re(x,'#6b4a30',0,0,256,128);re(x,'#8a6238',8,8,240,112);tx(x,'GRÜEZI',128,50,44,'#fff6ea');tx(x,'Flossen abputzen',128,94,22,'#fff6ea')});
A.feld('logo',384,384,x=>{kr(x,'#22406e',192,192,190);kr(x,'#f0e6d2',192,192,168);for(let i=0;i<16;i++)kr(x,i%2?'#e8a03a':'#b8322f',192+cos(i*TAU/16)*150,192+sin(i*TAU/16)*150,13);pin(x,192,178,80,'#e8364f');tx(x,'KLAPSTOWER',192,296,40,'#22406e',230)});
teppich('wartet','#2f7d5b','#f0d090');
A.feld('heft',128,96,x=>{re(x,'#e8364f',4,8,56,76);re(x,'#fff',12,16,40,12);pin(x,32,58,18);re(x,'#2f5fa8',68,12,56,76);tx(x,'FISCH',96,30,18,'#fff');tx(x,'heute',96,50,14,'#fff')});
// ── Bilder Waschküche
schild('waschplan',448,320,'#f3efe6','#22243c',['WASCHPLAN','Mo: Hürlimann','Di: Hürlimann','Mi: Hürlimann (schon wieder)','Do: Käthi, nur Schals','Fr: Herr Dreier (3x)','Sa: wer sich traut'],30,'#b8322f');
A.feld('socken',384,240,x=>{re(x,'#c98f52',0,0,384,240);tx(x,'EINSAME SOCKEN',192,28,34,'#3a2a24');const C=['#e8364f','#ffc22e','#2f5fa8','#5aa84a','#ff7fb8','#fff6ea','#7a4fd0','#4ac8e8'];for(let i=0;i<14;i++){const a=22+i%7*52,b=58+(i/7|0)*88,c=C[(i*3)%8];re(x,c,a,b,22,48);re(x,c,a,b+40,36,20);kr(x,c,a+36,b+50,10);re(x,'#8a5a30',a+4,b+10,14,6);kr(x,'#c7cedd',a+11,b-2,5)}tx(x,'Bitte abholen. Sie weinen.',192,226,20,'#3a2a24')});
schild('trockner',320,96,'#c9702a','#fff',['TROCKNER','Keine Pinguine!'],30,'#fff');
A.feld('stapel',128,128,x=>{const C=['#e8364f','#fff6ea','#4ac8e8','#ffc22e','#ff7fb8','#5aa84a'];for(let i=0;i<6;i++){re(x,C[i],6+i%2*5,108-i*18,110,17);re(x,'rgba(0,0,0,.18)',6+i%2*5,121-i*18,110,4)}});
A.feld('pulver',256,96,x=>{['#e8364f','#2f5fa8','#22a86b','#ffc22e'].forEach((c,i)=>{re(x,c,6+i*63,10,52,82);kr(x,'#fff',32+i*63,44,19);tx(x,['FLOCK','BLITZ','SCHAUM','OHA'][i],32+i*63,76,15,'#fff',48)})});
schild('leise',224,160,'#2f5fa8','#fff',['FUSSELSIEB','leeren!','Ja, du.'],30);
// ── Bilder Herr Dreier
A.feld('familie',256,384,x=>{re(x,'#8a5a30',0,0,256,384);re(x,'#e9d8b0',14,14,228,356);pin(x,128,86,42);pin(x,128,170,48);pin(x,128,262,52);x.fillStyle='#6b4a3a';x.beginPath();x.moveTo(92,112);x.lineTo(164,112);x.lineTo(204,318);x.lineTo(52,318);x.fill();pin(x,128,74,30);for(let i=0;i<4;i++)kr(x,'#ffd23d',128,150+i*42,7);tx(x,'ICH (1 Person)',128,346,26,'#3a2418')});
A.feld('messlatte',96,512,x=>{re(x,'#f0d090',0,0,96,512);for(let i=0;i<=32;i++)re(x,'#5b3a28',0,500-i*15.6,i%5?18:34,3);[['EINER',346],['ZWEI',190],['ICH',40]].forEach(([t,b])=>{re(x,'#e8364f',0,b+16,96,5);tx(x,t,60,b,24,'#e8364f',62)})});
schild('gross',256,320,'#7a4fd0','#fff',['SO WIRKT MAN','GROSS','1. Kragen hoch','2. Unten nicht reden','3. Gleichschritt','4. Nie husten'],28);
schild('drei',256,128,'#b8322f','#fff6ea',['HOME','sweet home sweet home'],30);
A.feld('buecher',320,256,x=>{re(x,'#6b4526',0,0,320,256);for(let k=0;k<3;k++){re(x,'#3a2a24',10,10+k*82,300,70);for(let i=0;i<22;i++)re(x,['#e8364f','#ffc22e','#2f5fa8','#22a86b','#c9b6d6'][(i+k*2)%5],14+i*13.5,18+k*82+wRnd(i+k*40)*14,12,62-wRnd(i+k*40)*14)}re(x,'#fff6ea',60,100,200,40);tx(x,'Anatomie für Einzelne',160,121,19,'#22243c',190)});
teppich('dreit','#19a0d8','#fff6ea',x=>{for(let i=0;i<3;i++)pin(x,90+i*70,112,44,['#e8364f','#ffb81c','#19a0d8'][i])});
teppich('badt','#4ac8e8','#fff',x=>{for(let i=0;i<3;i++)kr(x,'#fff',90+i*70,112,28)});
A.feld('spiegel',192,224,x=>{re(x,'#e8b02a',0,0,192,224);re(x,'#bfe6f5',10,10,172,204);x.strokeStyle='#fff';x.lineWidth=12;for(const a of[30,70]){x.beginPath();x.moveTo(a,190);x.lineTo(a+90,30);x.stroke()}});
schild('zahn',256,64,'#2f7d5b','#fff',['oben  mitte  unten'],30,'#fff');
// ── Bilder Klapsfit
schild('fit',1024,128,'#1c1a28','#7dff9a',['KLAPSFIT   Stärker klapsen in nur 30 Jahren'],50,'#7dff9a');
A.feld('mirr',192,352,x=>{re(x,'#8f99b3',0,0,192,352);const g=x.createLinearGradient(0,0,192,352);g.addColorStop(0,'#e3f6ff');g.addColorStop(1,'#8fc4dc');x.fillStyle=g;x.fillRect(8,8,176,336);x.globalAlpha=.5;pin(x,96,268,58,'#e8364f');x.globalAlpha=.8;x.strokeStyle='#fff';x.lineWidth=10;for(const a of[20,52]){x.beginPath();x.moveTo(a,150);x.lineTo(a+80,30);x.stroke()}});
schild('pl1',224,288,'#b8322f','#fff',['NIE AUFGEBEN','höchstens','kurz liegen'],34);
schild('pl2',224,288,'#2f5fa8','#fff',['HEUTE','Beintag','(wir haben','kaum Beine)'],32);
schild('menu',320,256,'#26352e','#f3efe6',['SAFTBAR','Algen-Shake 3.–','Fisch-Smoothie 4.–','Rüebli pur 2.–','Wasser: gefroren'],28);
schild('umkl',320,96,'#7a1f4a','#fff',['UMKLEIDE','Frack bitte anbehalten'],28);
schild('waage',192,128,'#e8862a','#fff',['WAAGE','nur einzeln!'],30,'#fff');
A.feld('spind',384,256,x=>{for(let i=0;i<6;i++){const a=i*64;re(x,'#3a3346',a,0,64,256);re(x,['#e8364f','#ffc22e','#4ac8e8','#5aa84a','#ff7fb8','#7a4fd0'][i],a+3,4,58,248);for(let k=0;k<4;k++)re(x,'rgba(0,0,0,.35)',a+14,22+k*9,36,4);re(x,'#fff6ea',a+18,70,28,20);tx(x,String(i+1),a+32,81,17,'#22243c');kr(x,'#c7cedd',a+48,140,6)}});
A.feld('yoga',96,224,x=>{re(x,'#7a4fd0',0,0,96,224);x.strokeStyle='#ffd23d';x.lineWidth=5;x.strokeRect(8,8,80,208);kr(x,'#ffd23d',48,112,20)});
A.feld('yoga2',96,224,x=>{re(x,'#22a86b',0,0,96,224);x.strokeStyle='#fff';x.lineWidth=5;x.strokeRect(8,8,80,208);pin(x,48,112,30)});
A.feld('ring',320,320,x=>{re(x,'#e8364f',0,0,320,320);re(x,'#3a6ac8',26,26,268,268);kr(x,'#fff6ea',160,160,62);tx(x,'WATSCH!',160,162,30,'#b8322f')});

// ── Bilder Zusatz
A.feld('aqua',384,128,x=>{re(x,'#3ab0e0',0,0,384,128);re(x,'#e8c878',0,108,384,20);for(let i=0;i<7;i++){x.strokeStyle='#2f8f3e';x.lineWidth=7;x.beginPath();x.moveTo(20+i*57,110);x.quadraticCurveTo(34+i*57,80,18+i*57,54+i%3*10);x.stroke()}for(let i=0;i<6;i++){const a=44+i*58,b=30+(i*37)%60,c=['#ff7a1a','#ffd23d','#e8364f'][i%3];kr(x,c,a,b,20,11);x.fillStyle=c;x.beginPath();x.moveTo(a+16,b);x.lineTo(a+32,b-11);x.lineTo(a+32,b+11);x.fill();kr(x,'#111',a-9,b-2,3)}for(let i=0;i<14;i++)kr(x,'#cfefff',wRnd(i)*380,wRnd(i+20)*100,3)});
A.feld('uhr',96,96,x=>{kr(x,'#e8b02a',48,48,47);kr(x,'#fff6ea',48,48,39);x.strokeStyle='#22243c';x.lineWidth=5;x.beginPath();x.moveTo(48,18);x.lineTo(48,48);x.lineTo(70,58);x.stroke();tx(x,'3',76,48,18,'#22243c')});
A.feld('spur',256,192,x=>{for(let i=0;i<6;i++)for(let k=0;k<3;k++){const a=24+i*42,b=34+k*62+(i%2)*18;x.fillStyle=['#e8364f','#ffb81c','#19a0d8'][k];x.beginPath();x.moveTo(a-12,b);x.lineTo(a+14,b-13);x.lineTo(a+8,b);x.lineTo(a+14,b+13);x.fill()}});
schild('enten',256,192,'#2f7d5b','#fff',['BADEPLAN','oben: Dienstag','mitte: Mittwoch','unten: nie'],26);
teppich('spiel','#ffc22e','#e8364f',x=>{for(let i=0;i<5;i++)kr(x,['#e8364f','#2f5fa8','#22a86b','#7a4fd0','#fff'][i],60+i*50,112,20)});

// Baukasten: ohne Fasen, sonst kostet jede Kiste ein Vielfaches
const R=(f,fn)=>raum(h,f,y=>{const k0=kRnd;kRnd=0;fn(y);kRnd=k0});
const B=(f,n,x,y,z,ry,w,ho)=>A.bild(h,f,n,x,y,z,ry,w,ho),BD=(f,n,x,z,w,d,ry=0,e=.022)=>A.boden(h,f,n,x,z,ry,w,d,e);
const L=11.72,T_=9.22;                                              // Innenwände
const bein=(x,y,z,w,d,hh,c)=>{for(const a of[-1,1])for(const b of[-1,1])kBox(x+a*(w/2-.07),y,z+b*(d/2-.07),.07,hh,.07,c,0)};
const tisch=(x,y,z,w,d,c='#c98f52',hh=.72)=>{kBox(x,y+hh,z,w,.07,d,c,2);bein(x,y,z,w,d,hh,'#8a5a30')};
const pflanze=(x,z,f)=>M_.pflanze(h,x,z,f);

// ═══ 0: Eingangshalle
R(0,y=>{
 // Empfang an der vorhandenen Theke
 kBox(-4,y,-5,4.6,2.6,.2,'#22406e',1);kBox(-4,y+2.6,-5,4.8,.12,.3,'#e8b02a',0);M_.stuhl(h,-5.4,-4.2,0,0,'#2f7d5b');
 kBox(-4.9,y+1.08,-3,.45,.3,.06,'#1a1d2e',0);kP('sph 8 5',M4(-3,y+1.16,-2.95,0,0,0,.13,.1,.13),'#e8b02a');kCyl(-3.7,y+1.08,-3.1,.07,.16,'#b8322f',8,1,0);kBox(-3.7,y+1.2,-3.1,.02,.28,.02,'#fff',0);
 // Briefkastenwand, freistehend, mit Paketen
 kBox(2.6,y,-6.2,4.4,2.3,.3,'#8a5a30',1);kBox(2.6,y+2.3,-6.2,4.6,.12,.4,'#6b4526',0);
 for(const[x,z,s]of[[.7,-5.75,.5],[1.25,-5.8,.34],[4.5,-5.7,.62],[4.45,-7,.5],[.8,-6.7,.4]])kBox(x,y,z,s,s*.8,s,'#c98f52',1,s*3);kBox(4.55,y+.5,-5.7,.4,.32,.4,'#dcae72',0,.4);
 // Wartezone links: zweites Sofa, Tischchen, Nummernzettel
 M_.sofa(h,-8.6,.1,0,0,'#2f7d5b');tisch(-8.4,y,2.3,1.4,.9,'#c98f52',.42);
 kCyl(-6.2,y,4.6,.22,.05,'#5a5566',10,1,0);kCyl(-6.2,y,4.6,.06,1.1,'#5a5566',8,1,1);kBox(-6.2,y+1.05,4.6,.36,.3,.3,'#e8364f',0);kBox(-6.2,y+1.1,4.77,.16,.02,.08,'#fff',0);
 for(const x of[-6.9,-5.5])kBox(x,y,-.35,.05,.9,.05,'#e8b02a',0);kBox(-6.2,y+.86,-.35,1.45,.06,.04,'#b8322f',0);
 pflanze(-11.1,.1,0);pflanze(-11.1,5.3,0);
 // Schneeschlitten und Schirme beim Eingang
 for(let i=0;i<3;i++){const x=-10.6+i*1.3,c=['#e8364f','#ffc22e','#4ac8e8'][i];kBox(x,y+.12,8.4,.7,.08,1.2,c,1);for(const s of[-1,1])kBox(x+s*.28,y,8.4,.06,.12,1.3,'#8a5a30',0)}
 kCyl(-2.3,y,8.5,.25,.6,'#2f5fa8',10,1.15,1);for(let i=0;i<4;i++){const x=-2.4+(i%2)*.2,z=8.4+(i>>1)*.2;kBox(x,y+.2,z,.04,.85,.04,'#3a2a24',0);kP('cyl 8 0',M4(x,y+.75,z,PI,0,0,.09,.6,.09),['#e8364f','#ffc22e','#22a86b','#7a4fd0'][i])}
 kBox(2.6,y,8.8,1.6,.45,.5,'#8a5a30',2);for(let i=0;i<6;i++)kP('sph 6 4',M4(2+i*.24,y+.53,8.8,0,0,0,.1,.08,.17),['#ffa21a','#e8364f','#2f5fa8'][i>>1]);
 // Automat an der Rückwand
 kBox(-8.36,y,-8.8,1.34,2.15,.75,'#2f5fa8',1);dg(h,'tkautom',-8.36,-7.9);
 // Hauswartecke rechts
 tisch(8.6,y,3.2,.9,1.9,'#8a5a30');M_.stuhl(h,9.5,3.2,0,-PI/2,'#c9702a');kBox(8.55,y+.79,2.6,.35,.22,.5,'#b8322f',0);kCyl(8.5,y+.79,3.7,.09,.18,'#fff6ea',8,1,0);kBox(8.6,y+.8,3.1,.4,.02,.55,'#fff',0,.3);
 kBox(11.45,y,3.4,.5,1.9,1.2,'#5a5566',1);kBox(11.45,y+1.9,3.1,.4,.25,.4,'#c98f52',0);kBox(11.45,y+1.9,3.65,.35,.18,.3,'#e8364f',0);
 for(let i=0;i<3;i++){const z=4.6+i*.35;kBox(11.55,y+.15,z,.05,1.5,.05,'#c98f52',0);kBox(11.5,y,z,.16,.22,.28,['#e0c060','#8f99b3','#e0c060'][i],0)}
 kCyl(9.4,y,5.2,.28,.35,'#ffc22e',12,1.15,1);kCyl(9.4,y+.33,5.2,.28,.03,'#7fd0f0',12,1,0);kBox(9.55,y+.3,5.2,.05,1.1,.05,'#8a5a30',0);
 kP('pri',M4(7.3,y,5.3,0,.4,0,.5,.7,.35),'#ffc22e');
 for(const s of[-1,1])kBox(10.9+s*.25,y,.5,.06,1.8,.06,'#c7cedd',0);for(let i=0;i<5;i++)kBox(10.9,y+.25+i*.32,.5,.5,.04,.12,'#c7cedd',0);
 // Aquarium und Spielecke
 kBox(5.4,y,.9,2.8,.7,.9,'#22406e',1);kBox(5.4,y+.7,.9,2.7,.8,.8,'#4ac8e8',1);kBox(5.4,y+1.5,.9,2.8,.1,.9,'#22406e',0);
 tisch(-9.4,y,-5.6,1.1,.9,'#e8364f',.34);for(const[x,z]of[[-10.4,-5.6],[-8.4,-5.6],[-9.4,-4.5]])M_.stuhl(h,x,z,0,0,'#2f5fa8',.18);
 for(let i=0;i<9;i++)kBox(-11.1+(i%3)*.34+(i>5?.17:0),y+(i>5?.3:0),-7.4+(i>5?0:(i/3|0)*.34),.3,.3,.3,['#e8364f','#ffc22e','#2f5fa8','#22a86b'][i%4],0,i*.1);
 kP('dom 14',M4(-7,y,-6.9,0,0,0,.45,.55,.45),'#22243c');kP('sph 8 5',M4(-7,y+.62,-6.9,0,0,0,.27),'#22243c');kP('cyl 8 0',M4(-7,y+.6,-6.65,PI/2,0,0,.07,.2,.07),'#ffa21a');
 // WC-Sichtschutz
 kBox(9.6,y,8.5,.12,2.1,1.45,'#2f7d5b',2);
});
boden(0,'marmor');BD(0,'logo',0,0,4.6,4.6);BD(0,'laeufer',0,5.9,2.2,6.4,PI/2,.03);BD(0,'matte',0,8.45,2.2,1.1,0,.045);BD(0,'wartet',-8.7,2.2,4.6,5.6,0,.028);
for(let i=0;i<3;i++)BD(0,'laeufer',3.4+i*2.2,-3.6-i*.7,1.6,2.4,PI/2+.3,.026+i*.004);
B(0,'post',2.6,1.3,-6.03,0,4,1.5);B(0,'posttitel',2.6,2.17,-6.03,0,3.2,.4);B(0,'post',2.6,1.3,-6.37,PI,4,1.5);
B(0,'tafel',L-.03,1.7,-1.785,-PI/2,1.6,2);B(0,'ordnung',-4,1.75,-4.87,0,1.2,1.55);B(0,'ordnung',-L+.03,1.7,-1.785,PI/2,1.3,1.67);
B(0,'nummer',-L+.03,1.9,1.785,PI/2,1.6,.89);B(0,'schluessel',L-.03,1.65,1.785,-PI/2,1.5,1.12);B(0,'hauswart',L-.03,2.75,3.4,-PI/2,2.4,.72);
B(0,'automat',-8.36,1.08,-8.39,0,1.24,1.98);B(0,'wcs',9.53,1.7,8.5,-PI/2,.7,.35);
for(const[x,z,r]of[[-8.6,2.2,.3],[-8.1,2.45,-.6]])BD(0,'heft',x,z,.55,.42,r,.5);
B(0,'aqua',5.4,1.1,1.315,0,2.6,.78);B(0,'aqua',5.4,1.1,.485,PI,2.6,.78);BD(0,'spiel',-9.3,-5.8,3.8,3.2,0,.03);
inH(h,-4,-4,0,0,'r','markt');inH(h,9.5,3.2,0,-PI/2,'r','sitz');inH(h,-8.6,.2,0,0,'r','lese',{uh:.04});

// ═══ 1: Waschküche (Maschinen, Leinen und Wartende stehen schon)
R(1,y=>{
 // Trocknerreihe
 for(let i=0;i<3;i++){const x=3.3+i*1.6;kBox(x,y,-8.6,1.45,1.75,1.15,'#ffe9b0',2);kP('tor 16 .16',M4(x,y+.75,-8.0,PI/2,0,0,.45),'#c9702a');kP('cyl 14 1',M4(x,y+.75,-8.03,PI/2,0,0,.4,.02,.4),'#5a5566');kBox(x,y+1.45,-8.02,1.2,.18,.03,'#5a5566',0)}
 kBox(7.4,y+1.75,-8.6,.55,.4,.45,'#c9b6d6',0);
 // Waschmittelbord über den linken Maschinen und am Waschtrog
 kBox(-11.45,y,-5.4,.55,.9,2.8,'#8a5a30',2);
 kBox(-11.3,y,-1.8,.8,.8,1.6,'#c7cedd',2);kBox(-11.3,y+.8,-1.8,.66,.02,1.4,'#7fd0f0',0);kBox(-11.55,y+.82,-1.8,.08,.3,.08,'#8f99b3',0);kBox(-11.4,y+1.08,-1.8,.3,.06,.06,'#8f99b3',0);
 for(let i=0;i<5;i++)kP('sph 6 4',M4(-11.3+wRnd(i)*.3-.15,y+.85,-2.2+i*.2,0,0,0,.11),'#fff');
 // Körbe
 const korb=(x,z,i,r=.36)=>{kCyl(x,y,z,r,.45,['#c98f52','#4ac8e8','#ff9ecb'][i%3],12,1.2,1);for(let k=0;k<3;k++)kP('sph 6 4',M4(x+cos(k*2.1+i)*r*.45,y+.48+k*.03,z+sin(k*2.1+i)*r*.45,0,k,0,r*.55,r*.35,r*.55),['#e8364f','#fff','#ffc22e','#2f5fa8','#5aa84a'][(i+k)%5])};
 korb(-11.1,.4,0);korb(-10.4,.9,1,.3);korb(-10.9,1.6,2);korb(2.4,-6.9,1);korb(6.9,-7,2,.3);korb(-9.4,6.9,0,.3);korb(8.2,4.9,1);
 // Faltentisch vorne
 tisch(-1.5,y,7,4.6,1.2,'#e9e6ea',.82);for(let i=0;i<4;i++)korb(-3.4+i*1.3+(i>1?.4:0),8.5,i,.3);
 // Bügelstation rechts
 for(const z of[.4,3.3]){kBox(8.6,y+.86,z,.55,.07,1.6,'#7fd0f0',2);kP('cyl 12 1',M4(8.6,y+.86,z-.8,0,0,0,.275,.07,.275),'#7fd0f0');for(const s of[-1,1])kP('box',M4(8.6,y+.43,z,s*.75,0,0,.06,1.15,.06).multiply(M4(0,-.5,0)),'#8f99b3');kBox(8.55,y+.93,z+.45,.2,.1,.34,'#e8364f',0);kBox(8.55,y+1.03,z+.45,.06,.08,.2,'#3a2a24',0);kBox(8.65,y+.93,z-.35,.4,.03,.5,'#fff6ea',0)}
 kBox(10.9,y+1.7,1.8,.06,.06,3.2,'#8f99b3',0);for(const z of[.3,3.3])kBox(10.9,y,z,.08,1.72,.08,'#8f99b3',0);
 for(let i=0;i<7;i++){const z=.6+i*.4,c=['#fff','#2f5fa8','#e8364f','#ffc22e','#7a4fd0'][i%5];kBox(10.9,y+.95,z,.55,.7,.09,c,0);kBox(10.9,y+1.62,z,.04,.1,.04,'#5a5566',0)}
 // Wartebank und Sockenkiste
 kBox(-9.6,y+.34,8.7,2.8,.1,.55,'#2f7d5b',2);bein(-9.6,y,8.7,2.8,.55,.34,'#8a5a30');
 kBox(7.6,y,8.5,1.2,.55,.8,'#8a5a30',2);for(let i=0;i<9;i++)kP('sph 6 4',M4(7.15+i*.11,y+.58+wRnd(i+9)*.06,8.5+(i%3-1)*.2,0,i,.4,.17,.07,.09),['#e8364f','#ffc22e','#2f5fa8','#5aa84a','#ff7fb8'][i%5]);dg(h,'tksock',7.6,7.6,1);
});
boden(1,'fliese');B(1,'waschplan',-L+.03,1.75,1.785,PI/2,1.66,1.19);
B(1,'socken',L-.03,1.7,5.355,-PI/2,1.66,1.04);B(1,'leise',L-.03,1.75,-1.785,-PI/2,1.3,.93);B(1,'trockner',4.9,2.5,-T_+.03,0,3,.9);
B(1,'pulver',-11.3,1.15,-5.4,PI/2,1.3,.5);B(1,'pulver',-11.3,1.15,-6.3,PI/2,.9,.5);for(const[x,z]of[[-3.2,7],[-2.2,6.9],[-.5,7.1],[.3,6.9]])B(1,'stapel',x,1.14,z,0,.5,.5);
B(1,'stapel',-11.4,1.17,-4.5,PI/2,.55,.55);
inH(h,9.4,.4,1,-PI/2,'r','markt');

// ═══ 2: Wohnung Herr Dreier. Alles dreifach
R(2,y=>{
 // Dreistöckiges Bett über dem vorhandenen
 for(const x of[-9.9,-8.1])for(const z of[2.85,5.15])kBox(x,y,z,.11,2.85,.11,'#8a5a30',1);
 for(const[u,c]of[[1.35,'#19a0d8'],[2.2,'#e8364f']]){kBox(-9,y+u,4,1.8,.14,2.3,'#8a5a30',0);kBox(-9,y+u+.14,4,1.7,.14,2.2,'#fff',0);kBox(-9,y+u+.22,4.35,1.74,.1,1.5,c,0);kBox(-9,y+u+.28,3.2,1.2,.12,.45,'#fff',0)}
 for(const s of[-1,1])kBox(-7.98,y,4.4+s*.25,.06,2.5,.06,'#c98f52',0);for(let i=0;i<7;i++)kBox(-7.98,y+.25+i*.33,4.4,.05,.05,.5,'#c98f52',0);
 // Nachttische gestapelt, drei Paar Pantoffeln
 for(let i=0;i<3;i++)kBox(-11.2,y+i*.36,2.2,.7-i*.1,.34,.6-i*.08,['#a9733f','#c98f52','#8a5a30'][i],i?0:2);
 for(let i=0;i<3;i++)for(const s of[-1,1])kP('sph 6 4',M4(-7.4,y+.07,3.1+i*.55+s*.1,0,0,0,.2-i*.03,.08,.09-i*.012),['#e8364f','#ffb81c','#19a0d8'][i]);
 // Küche: Zeile und Esstisch mit Dreifach-Gedeck
 kBox(-4.7,y,-8.85,1.2,.9,.65,'#f3ead2',2);kBox(-4.7,y+.9,-8.85,1.24,.06,.7,'#5a5566',0);
 tisch(-7,y,-4.6,2.4,1.3);M_.stuhl(h,-7.6,-5.6,2,0,'#b8322f');M_.stuhl(h,-6.4,-3.6,2,PI,'#b8322f');
 // Hochstuhl: drei Stühle aufeinander
 for(let i=0;i<3;i++){const u=y+i*.42,c=['#e8364f','#ffb81c','#19a0d8'][i];kBox(-5.25,u+.31,-4.6,.5-i*.03,.11,.5-i*.03,c,0,i*.2);kBox(-4.99,u+.33,-4.6,.08,.55,.46,c,0,i*.2);for(const s of[-1,1])kBox(-5.25+s*.17,u,-4.6+s*.17,.07,.32,.07,'#5b3a28',0)}
 for(let i=0;i<3;i++){const x=-7.7+i*.65;for(let k=0;k<3;k++)kCyl(x,y+.79+k*.05,-4.6,.26-k*.05,.03,['#fff','#7fd0f0','#fff'][k],10,1,0);kCyl(x,y+.79,-4.15,.07,.18,['#e8364f','#ffb81c','#19a0d8'][i],8,1,0)}
 kP('sph 8 5',M4(-7.05,y+1,-4.6,0,.3,0,.2,.07,.09),'#ff9a7a');
 // Garderobe: Ständer mit drei Hüten, langer Mantel
 kCyl(5,y,-8.4,.3,.08,'#5b3a28',10,1,0);kCyl(5,y,-8.4,.06,1.7,'#5b3a28',8,1,1);
 for(let i=0;i<3;i++){const u=y+1.7+i*.34;kCyl(5,u,-8.4,.42-i*.07,.05,'#3a2a24',14,1,0);kCyl(5,u+.04,-8.4,.26-i*.045,.3,['#6b4a30','#2f5fa8','#3a2a24'][i],12,.9,0);kCyl(5,u+.08,-8.4,.27-i*.045,.07,'#e8364f',12,1,0)}
 dg(h,'tkhut',5,-7.6,2);
 kBox(6.7,y+2.95,-9,1.2,.05,.1,'#8f99b3',0);kP('cyl 12 .45',M4(6.7,y+.15,-8.95,0,0,0,.55,2.6,.14),'#6b4a3a');for(const s of[-1,1])kBox(6.7+s*.38,y+1.6,-8.9,.16,1,.12,'#6b4a3a',0,0);for(let i=0;i<5;i++)kP('oct',M4(6.7,y+.7+i*.45,-8.77+i*.015,0,0,0,.08),'#ffd23d');
 // Sofaecke: Tischchen, Lesesessel, Hutschachteln
 tisch(0,y,.3,1.3,.7,'#c98f52',.4);for(let i=0;i<3;i++)kCyl(-.35+i*.35,y+.47,.3,.08,.14+i*.05,['#e8364f','#ffb81c','#19a0d8'][i],8,1,0);
 for(let i=0;i<3;i++)kCyl(11.2,y+i*.38,-1.8,.45-i*.09,.36,['#c9b6d6','#f2c9c0','#b9cfa8'][i],14,1,i?0:1);
 // Bücherschrank und Hantel für den Untersten
 kBox(11.45,y,1.8,.5,2,1.7,'#6b4526',1);
 kBox(8,y+.2,-1,.06,.06,1.1,'#8f99b3',0);for(const s of[-1,1])kP('cyl 12 1',M4(8,y+.23,-1+s*.55-.06,PI/2,0,0,.23,.12,.23),'#22222a');
 // Übungsecke: Spiegel und Trittleiter
 for(let i=0;i<3;i++)kBox(.5,y,8.3+i*.3-.3,1.1,.22*(i+1),.3,['#e8364f','#ffb81c','#19a0d8'][i],1);
 // Bad: Wand, Lavabo, drei Handtücher
 kBox(5,y,5.6,.14,2.3,3,'#cfe3ee',2);
 kBox(11.35,y+.7,5.3,.6,.18,1.6,'#fff',2);kBox(11.4,y,5.3,.3,.7,.4,'#fff',0);for(let i=0;i<3;i++){const z=4.8+i*.5;kCyl(11.3,y+.88,z,.06,.14,'#c7cedd',8,1,0);kBox(11.3,y+.95,z,.03,.3,.03,['#e8364f','#ffb81c','#19a0d8'][i],0);kBox(11.3,y+1.23,z-.03,.04,.06,.1,'#fff',0)}
 for(let i=0;i<3;i++){const u=y+.45+i*.6;kBox(5.11,u+.45,5.6+i*.7-.7,.08,.05,.6,'#8f99b3',0);kBox(5.13,u,5.6+i*.7-.7,.05,.48,.5,['#e8364f','#ffb81c','#19a0d8'][i],0)}
 for(const z of[4.6,5.9])kP('sph 6 4',M4(7,y+.62,z,0,0,0,.14,.11,.14),'#ffd23d');
 // Schneiderecke: Puppe mit drei Oberteilen, Stoffrollen
 tisch(-3.6,y,6.4,2.4,1.1,'#c98f52',.78);for(let i=0;i<3;i++)kP('cyl 10 1',M4(-4.5+i*.45,y+.96,6.4,PI/2,0,0,.11,.9,.11).multiply(M4(0,-.5,0)),['#e8364f','#ffb81c','#19a0d8'][i]);kBox(-2.85,y+.85,6.4,.4,.25,.25,'#22243c',0);
 kCyl(-5.6,y,6.6,.28,.08,'#5b3a28',10,1,0);kCyl(-5.6,y,6.6,.05,.7,'#5b3a28',8,1,1);for(let i=0;i<3;i++)kCyl(-5.6,y+.7+i*.52,6.6,.28-i*.04,.48,['#19a0d8','#ffb81c','#e8364f'][i],10,.65,0);
 // Schreibpult mit drei Lampen, drei Standuhren, Schuhgestell
 tisch(.9,y,-8.6,2.4,.8,'#8a5a30');for(let i=0;i<3;i++){const x=.1+i*.8;kBox(x,y+.79,-8.8,.04,.4,.04,'#22222a',0);kP('cyl 10 .45',M4(x,y+1.12,-8.8,0,0,0,.17,.18,.17),['#e8364f','#ffb81c','#19a0d8'][i]);kBox(x,y+.8,-8.45,.32,.02,.42,'#fff',0,i*.2-.2)}M_.stuhl(h,.9,-7.8,2,PI,'#22406e');
 for(let i=0;i<3;i++){const z=-6.4+i*1.1,u=2.3-i*.35;kBox(-11.45,y,z,.45,u,.55,'#6b4526',1)}
 kBox(-4.6,y,8.85,2.6,.08,.55,'#8a5a30',0);for(let k=0;k<3;k++){kBox(-4.6,y+.3+k*.36,8.9,2.6,.05,.45,'#8a5a30',0);for(let i=0;i<6;i++)kBox(-5.6+i*.4,y+.35+k*.36,8.85,.22,.13,.34,['#e8364f','#ffb81c','#19a0d8'][k],0)}for(const s of[-1,1])kBox(-4.6+s*1.3,y,8.9,.08,1.15,.5,'#6b4526',0);
 if(!kS){const[X,Z]=kW(-4.6,8.85);addS({t:0,x:X,z:Z,hx:1.35,hz:.3,y0:fr.y+y,y1:fr.y+y+1.15,c:fr.c,s:fr.s,th:1})}
 pflanze(-11,8.3,2);for(const[x,u]of[[-10.3,.5],[-9.6,.3]]){kCyl(x,y,8.6,.22,.3,'#b85a36',8,1.2,0);kCyl(x,y+.3,8.6,.08,u,'#2f8f3e',6,.8,0)}
});
boden(2,'dielen');BD(2,'dreit',0,.4,6,4.4);BD(2,'badt',8,6.2,3.4,2.4);BD(2,'dreit',-8.2,4,3.6,3,PI/2,.03);
B(2,'familie',L-.03,1.7,-1.785,-PI/2,1.2,1.8);B(2,'messlatte',-L+.03,1.65,-1.785,PI/2,.55,2.9);B(2,'gross',-L+.03,1.7,1.785,PI/2,1.3,1.62);
B(2,'drei',0,2.8,-T_+.03,0,1.9,.95);B(2,'familie',-L+.03,1.7,5.355,PI/2,.9,1.35);B(2,'buecher',11.19,1.1,1.8,-PI/2,1.6,1.8);
B(2,'spiegel',L-.03,1.65,5.355,-PI/2,1.4,1.63);B(2,'zahn',L-.03,2.65,5.355,-PI/2,1.6,.4);
B(2,'spiegel',.5,1.6,T_-.03,PI,1.2,1.9);for(let i=0;i<3;i++)B(2,'uhr',-11.21,1.98-i*.35,-6.4+i*1.1,PI/2,.45,.45);
B(2,'enten',4.91,1.55,5.6,-PI/2,1.6,1.2);BD(2,'spur',1.6,5.6,3.6,2.7,.3,.03);

// ═══ 3: Klapsfit (Hantelbänke und Trampoline stehen schon)
R(3,y=>{
 // Laufbänder vor der Spiegelwand
 for(let i=0;i<3;i++){const x=1.6+i*2.3;kBox(x,y,-7.6,1,.22,2,'#8f99b3',1);kBox(x,y+.22,-7.55,.7,.02,1.75,'#22222a',0);for(const s of[-1,1]){kBox(x+s*.46,y+.2,-8.4,.07,1.1,.07,'#c7cedd',0);kBox(x+s*.46,y+1.22,-8.05,.07,.07,.75,'#c7cedd',0)}kBox(x,y+1.25,-8.45,1,.32,.14,'#2f5fa8',0);kBox(x,y+1.3,-8.37,.5,.18,.02,hdr(.3,1.5,1.1),0)}
 // Hantelregal links
 for(const u of[.35,.85]){kBox(-11.35,y+u,-4.3,.6,.07,4.4,'#5a5566',0);for(let i=0;i<7;i++){const z=-6.1+i*.6,r=.11+(i%4)*.02;kBox(-11.35,y+u+.07+r-.03,z,.45,.06,.06,'#c7cedd',0);for(const s of[-1,1])kP('cyl 6 1',M4(-11.35+s*.2+.05,y+u+.07+r,z,0,0,PI/2,r,.1,r),['#e8364f','#ffc22e','#4ac8e8','#22222a'][i%4])}}
 for(const z of[-6.5,-4.3,-2.1])kBox(-11.35,y,z,.6,.92,.1,'#3a3346',0);if(!kS){const[X,Z]=kW(-11.35,-4.3);addS({t:0,x:X,z:Z,hx:.3,hz:2.2,y0:fr.y+y,y1:fr.y+y+1.2,c:fr.c,s:fr.s,th:1})}
 for(let i=0;i<5;i++)kP('sph 8 5',M4(-9.9+wRnd(i+3)*.3,y+.34,-7.9+i*.02+(i>2?.75:0),0,0,0,.34),['#e8364f','#ffc22e','#4ac8e8','#5aa84a','#7a4fd0'][i]);
 // Boxecke rechts
 for(const x of[6.6,11.2])for(const z of[-2.8,1.8]){kCyl(x,y,z,.1,1.35,x<9?'#e8364f':'#2f5fa8',10,1,1)}
 for(const u of[.6,.95,1.28]){for(const z of[-2.8,1.8])kBox(8.9,y+u,z,4.6,.04,.04,'#fff6ea',0);kBox(11.2,y+u,-.5,.04,.04,4.6,'#fff6ea',0)}
 kBox(8.9,y+2.95,-.5,3.4,.09,.09,'#3a3346',0);for(const x of[7.2,10.6])kBox(x,y+3,-.5,.09,.24,.09,'#3a3346',0);
 kBox(10,y+2.2,-.5,.03,.75,.03,'#c7cedd',0);kP('cyl 12 1',M4(10,y+.85,-.5,0,0,0,.33,1.35,.33),'#2f5fa8');if(!kS){const[X,Z]=kW(10,-.5);addS({t:1,x:X,z:Z,r:.33,y0:fr.y+y+.85,y1:fr.y+y+2.2,th:1})}
 dg(h,'tkboxs',7.8,.3,3);
 // Saftbar vorne rechts
 M_.theke(h,7.6,6.8,4.6,3,'#22a86b');for(let i=0;i<4;i++){const x=5.9+i*1.15;kCyl(x,y,5.9,.06,.6,'#8f99b3',8,1,0);kCyl(x,y+.6,5.9,.26,.1,'#ffc22e',8,1,0)}
 for(let i=0;i<5;i++){const x=5.7+i*.5,c=['#5aa84a','#ff7a1a','#e8364f','#ffc22e','#7a4fd0'][i];kCyl(x,y+1.08,6.8,.08,.24,c,8,1.2,0);kBox(x+.04,y+1.25,6.8,.02,.2,.02,'#fff',0)}
 kCyl(9.4,y+1.08,6.8,.2,.34,'#e9e6ea',10,1,0);kP('sph 8 5',M4(9.4,y+1.55,6.8,0,0,0,.17),'#ff7a1a');
 kBox(7.6,y,8.9,3.6,.9,.55,'#8a5a30',2);for(let i=0;i<9;i++)kP('oct',M4(6.1+i*.37,y+1.03,8.9,0,i,0,.16),['#ff7a1a','#5aa84a','#e8364f'][i%3]);
 dg(h,'tksaft',6.9,5.5,3);
 // Umkleide vorne links
 kBox(-11.4,y,6.8,.6,1.95,3.6,'#3a3346',1);kBox(-9.6,y+.36,6.8,.55,.09,3,'#c98f52',2);bein(-9.6,y,6.8,.55,3,.36,'#8a5a30');
 kBox(-8.2,y,8.3,.12,2.2,1.8,'#7a1f4a',2);kBox(-9.6,y+.45,5.9,.5,.08,.6,'#fff',0);kBox(-9.6,y+.45,7.6,.45,.14,.5,'#4ac8e8',0);
 for(const[x,z]of[[-9.2,5.6],[-9.15,7.9]])kP('sph 6 4',M4(x,y+.08,z,0,.5,0,.22,.09,.13),'#e8364f');
 // Waage, Wasserspender
 kBox(-11.1,y,1.8,.9,.1,.9,'#c7cedd',1);kBox(-11.5,y+.1,1.8,.08,1.1,.08,'#8f99b3',0);kP('cyl 14 1',M4(-11.47,y+1.3,1.8,0,0,PI/2,.24,.08,.24),'#fff');
 kBox(11.35,y,3.8,.6,1,.6,'#eef4f8',1);kCyl(11.35,y+1,3.8,.24,.55,'#7fd0f0',12,.8,0);
 pflanze(3.9,8.6,3);
});
boden(3,'gummi');for(let i=0;i<5;i++)B(3,'mirr',-8.36+i*3.34,1.45,-T_+.03,0,1.36,2.5);
B(3,'fit',-1.7,2.92,-T_+.05,0,6.4,.6);BD(3,'ring',8.9,-.5,4.6,4.6,0,.03);
for(let i=0;i<4;i++)BD(3,i%2?'yoga2':'yoga',-5.3+i*1.7,7,1,2.3,(i-1.5)*.04,.03);
B(3,'spind',-11.08,.98,6.8,PI/2,3.6,1.9);B(3,'umkl',-L+.03,2.55,6.8,PI/2,2.4,.72);B(3,'menu',L-.03,1.75,5.355,-PI/2,1.6,1.28);
B(3,'pl1',L-.03,1.7,-5.355,-PI/2,1.2,1.54);B(3,'pl2',-L+.03,1.7,-1.785,PI/2,1.2,1.54);B(3,'waage',-L+.03,2.1,1.785,PI/2,1.2,.8);
inH(h,7.6,7.7,3,PI,'r','markt');inH(h,3.9,-7.4,3,PI,'r','turn',{uh:.22});

// Pendelnder Boxsack
let bx=-9;const sack=new T.Group(),sm=new T.MeshStandardMaterial({color:'#c42f3a',roughness:.6});
{const s=new T.Mesh(new T.CylinderGeometry(.36,.34,1.4,14),sm);s.position.y=-1.45;const k=new T.Mesh(new T.CylinderGeometry(.015,.015,.8,6),sm);k.position.y=-.38;const b=new T.Mesh(new T.CylinderGeometry(.37,.37,.16,14),new T.MeshStandardMaterial({color:'#fff6ea'}));b.position.y=-1.2;sack.add(s,k,b)}
raumDing(h,3,sack,7.8,3,-.5);
raumLeben(h,3,dt=>{const u=now-bx;sack.rotation.z=sin(now*1.3)*.02+(u<4?sin(u*5)*.55*(1-u/4):0)});
A.fertig();
Object.assign(LBT,{tkautom:'Fischstäbli ziehen',tksock:'Socke adoptieren',tkhut:'Drei Hüte anprobieren',tkboxs:'Boxsack klapsen',tksaft:'Shake trinken'});
Object.assign(DTU,{
 tkautom:()=>{S.en=min(magen(),S.en+15);SFX.piep();toast(pick(['Ein Fischstäbli. Tiefgefroren. Wie früher.','Klonk. Es klemmt. Klaps hilft.','Du bekommst zwei! Sie waren zusammengeklebt.']))},
 tksock:d=>{SFX.plopp();confetti(d.x,d.y+1.2,d.z,14,2);toast(pick(['Eine rote Socke. Sie heisst jetzt Ruedi.','Die Socke passt nicht. Du hast Flossen.','Grün mit Loch. Liebe auf den ersten Blick.']))},
 tkhut:d=>{SFX.klick();puff(d.x,d.y+2,d.z,10,1,2);toast(pick(['Jetzt bist du fast so gross wie Herr Dreier.','Der mittlere Hut riecht nach Mitte.','Drei Hüte, ein Kopf. Verschwendung.']))},
 tkboxs:()=>{bx=now;SFX.slap();setTimeout(()=>SFX.slap(),600);gain(1);toast(pick(['Der Sack klapst zurück!','Watsch! Er hat es verdient.','Training beendet. Uff.']))},
 tksaft:d=>{S.en=min(magen(),S.en+30);SFX.blub();hearts(d.x,d.y+1.4,d.z,5);toast(pick(['Algen-Shake. Schmeckt nach Teich.','Fisch-Smoothie. Mit Stückli!','Gesund. Leider.']))}});
}
