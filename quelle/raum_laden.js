// Räume: laden (Bäckerei, Salon, Mode, Beiz, Fonduestube, Hotel)
{
const kA=kRnd;kRnd=0;
const A=bildAtlas(2048),H=i=>HAUS[i],BK=H(2),CO=H(3),MO=H(4),BZ=H(6),FO=H(37),HO=H(29);
const F=(n,w,h,f)=>A.feld(n,w*.72|0,h*.72|0,x=>{x.scale(.72,.72);const re=(c,a,b,q,s)=>{x.fillStyle=c;x.fillRect(a,b,q,s)},kr=(c,a,b,q,s=q)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,q,s,0,0,TAU);x.fill()},
  tx=(t,a,b,g,c,m=w-12)=>{x.fillStyle=c;x.font=g+'px "Lilita One",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,a,b,m)},li=(c,d,...p)=>{x.strokeStyle=c;x.lineWidth=d;x.lineCap='round';x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()},
  fl=(c,...p)=>{x.fillStyle=c;x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.fill()},pin=(a,b,s,c)=>{kr('#22243c',a,b,s*.62,s);kr('#fff',a,b+s*.2,s*.42,s*.72);for(const q of[-1,1]){kr('#fff',a+q*s*.2,b-s*.5,s*.15);kr('#111',a+q*s*.17,b-s*.5,s*.07)}fl('#ffa21a',[a-s*.13,b-s*.36],[a+s*.13,b-s*.36],[a,b-s*.16]);if(c)re(c,a-s*.45,b-s*.12,s*.9,s*.16)};
 f({x,w,h,re,kr,tx,li,fl,pin})});
// Schild: Name, Breite, Höhe, Hintergrund, Rand, Zeilen [Text,Grösse,Farbe]
const schild=(n,w,h,bg,rd,z)=>F(n,w,h,({re,tx})=>{re(rd,0,0,w,h);re(bg,8,8,w-16,h-16);z.forEach(([t,g,c],i)=>tx(t,w/2,h*(i+.5+(z.length>1?.15*(.5-i/(z.length-1)):0))/z.length,g,c,w-28))});
const plakat=(n,bg,a,b,c,fn)=>F(n,200,260,o=>{o.re('#fff6ea',0,0,200,260);o.re(bg,8,8,184,244);fn(o);o.tx(a,100,36,34,c,170);o.tx(b,100,228,24,c,170)});
const kacheln=(n,a,b,nx,ny)=>F(n,256,256,({re})=>{for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)re((i+j)%2?a:b,i*256/nx,j*256/ny,256/nx+1,256/ny+1)});
// Bild an die Wand: b hinten, f Türseite, l links, r rechts; u läuft entlang der Wand
const W=(h,f,n,s,u,y,w,hh,d=0)=>{const X=h.b/2-.31-d,Z=h.t/2-.31-d;A.bild(h,f,n,s==='l'?-X:s==='r'?X:u,y,s==='b'?-Z:s==='f'?Z:u,{b:0,f:PI,l:PI/2,r:-PI/2}[s],w,hh)};
const rund=(x,z,y,r,h=.72,c='#c98f52')=>{kCyl(x,y,z,.07,h-.06,'#5a5566',8,1,2);kCyl(x,y+h-.06,z,r,.06,c,16,1,2)};
const hocker=(x,z,y,c='#b8322f',h=.55)=>{kCyl(x,y,z,.05,h-.08,'#5a5566',6,1,0);kCyl(x,y+h-.08,z,.22,.1,c,12,1,2)};
const flaschen=(x,y,z,n,dx,dz,cs=['#2f7d5b','#e8b02a','#b8322f','#7fd0f0'])=>{for(let i=0;i<n;i++){const c=cs[i%cs.length];kCyl(x+i*dx,y,z+i*dz,.06,.22,c,6,1,0);kCyl(x+i*dx,y+.22,z+i*dz,.025,.1,c,5,1,0)}};
const pflanz=(x,z,y)=>{kCyl(x,y,z,.22,.38,'#b85a36',10,1.2,2);for(let i=0;i<4;i++)kP('sph 6 5',M4(x+sin(i*1.6)*.13,y+.55+i*.12,z+cos(i*1.6)*.13,.3,i,0,.15,.3,.2),i%2?'#2f8f3e':'#5aa84a')};

// ───────── Bilder ─────────
kacheln('kbk','#d9b98a','#f3e6cc',16,6);kacheln('krosa','#f4b6c8','#fbf3ee',12,12);kacheln('ktisch','#c92f34','#fff3e6',10,8);kacheln('kbad','#8fd8ff','#f3fbff',10,8);
schild('menu',640,180,'#26352e','#8a5a30',[['HEUTE FRISCH',44,'#ffd23d'],['Gipfeli 2.80  ·  Zopf 5.–  ·  Weggli 1.20',30,'#f3efe6'],['Gipfeli von gestern: halb so frisch, gleich teuer',26,'#ff9fc8']]);
schild('ofenw',320,120,'#fff6ea','#b8322f',[['HEISS!',44,'#b8322f'],['Nicht reinsetzen. Auch nicht zum Aufwärmen.',24,'#30241a']]);
schild('mehl',200,120,'#e8dcc0','#c9b48a',[['MEHL',52,'#6b4526'],['(oder Schnee)',26,'#6b4526']]);
plakat('gipf','#e8862a','GIPFELI','des Monats','#fff',({kr,x})=>{x.lineWidth=34;x.strokeStyle='#c9822e';x.lineCap='round';x.beginPath();x.arc(100,122,48,.15*PI,.85*PI);x.stroke();kr('#fff6ea',76,116,7);kr('#fff6ea',124,116,7);kr('#30241a',76,117,3);kr('#30241a',124,117,3)});
plakat('kaffee','#6b4526','KAFFEE','Weckt Tote','#ffd23d',({kr,re,li})=>{re('#fff6ea',60,100,70,70);kr('#fff6ea',95,170,35,10);li('#fff6ea',12,[130,115],[152,125],[130,150]);li('#c7cedd',7,[78,88],[86,68],[78,54]);li('#c7cedd',7,[108,88],[116,68],[108,54]);kr('#4a2a18',95,102,33,9)});
plakat('frueh','#22243c','02:59','Aufstehen!','#ffd23d',({kr,li})=>{kr('#fff6ea',100,128,55);li('#22243c',8,[100,128],[100,85]);li('#22243c',8,[100,128],[136,128]);kr('#b8322f',100,128,7)});
F('grue',256,128,({re,tx})=>{re('#8a5a30',0,0,256,128);re('#a9733f',10,10,236,108);tx('GRÜEZI',128,66,56,'#fff6ea')});
F('tritt',256,256,({kr})=>{for(let i=0;i<9;i++){const a=40+i*22+(i%2)*26,b=230-i*24;kr('rgba(255,255,255,.8)',a,b,9,12);for(const d of[-1,0,1])kr('rgba(255,255,255,.8)',a+d*9,b-15,4,7)}});
// Salon
const frisur=(n,name,bg,fn)=>plakat(n,bg,'Nr. '+n.slice(2),name,'#fff',o=>{o.pin(100,150,62);fn(o)});
frisur('fr1','Der Iro','#7a4fd0',({fl})=>{for(let i=0;i<6;i++)fl(i%2?'#ff3fa0':'#7dff5a',[66+i*11,100],[78+i*11,52],[90+i*11,100])});
frisur('fr2','Die Tolle','#2f5fa8',({kr})=>{kr('#e8b02a',100,92,46,22);kr('#e8b02a',126,78,30,22)});
frisur('fr3','Vokuhila','#2f7d5b',({kr})=>{kr('#8a4a2c',100,92,40,16);kr('#8a4a2c',56,150,18,55);kr('#8a4a2c',144,150,18,55)});
frisur('fr4','Die Glatze','#e8862a',({kr,li})=>{kr('rgba(255,255,255,.7)',84,96,12,8);li('#22243c',4,[100,92],[104,62],[116,58])});
schild('preis',300,260,'#fff6ea','#ff7fb8',[['PREISE',46,'#b8322f'],['Federn schneiden 12.–',28,'#30241a'],['Föhnen 8.–',28,'#30241a'],['Dauerwelle: frag nicht',28,'#30241a'],['Glatze: gratis',28,'#2f7d5b']]);
schild('salon',640,130,'#ff7fb8','#fff6ea',[['SALON HAARSCHARF',58,'#fff'],['Wir schneiden. Meistens Haare.',30,'#30241a']]);
F('haare',256,256,({li})=>{const r=rng(5);for(let i=0;i<70;i++){const a=r()*256,b=r()*256;li(['#3a2418','#e8b02a','#8a4a2c','#b8322f'][i%4],4,[a,b],[a+r()*18-9,b+r()*18-9])}});
F('spiegl',128,200,({re,li})=>{re('#e8b02a',0,0,128,200);re('#bfe6f5',8,8,112,184);li('rgba(255,255,255,.85)',10,[26,90],[74,30]);li('rgba(255,255,255,.7)',5,[40,110],[96,42])});
// Mode
F('schuhe',320,320,({re,kr})=>{re('#f3e6cc',0,0,320,320);const c=['#b8322f','#22243c','#e8b02a','#2f5fa8','#ff7fb8','#2f7d5b','#6b4526'];for(let j=0;j<5;j++){re('#8a5a30',0,54+j*62,320,9);for(let i=0;i<4;i++){const a=14+i*78,b=54+j*62,q=c[(i*3+j)%7];kr(q,a+18,b-12,17,12);kr(q,a+36,b-7,20,7);re('#30241a',a+1,b-4,56,4)}}});
schild('frack',520,150,'#22243c','#e8b02a',[['FRACK & CO.',60,'#ffd23d'],['Jeder Pinguin hat schon einen. Kauf noch einen.',26,'#fff6ea']]);
plakat('sale','#b8322f','SALE','Nur Grösse Pinguin','#fff',({pin})=>pin(100,135,60,'#ffd23d'));
plakat('mode','#f0c93a','NEU','Schwarz-Weiss','#22243c',({pin})=>{pin(62,140,44);pin(138,140,44,'#b8322f')});
schild('kab',256,100,'#fff6ea','#b8322f',[['UMKLEIDE',40,'#b8322f'],['Bitte mit Vorhang',24,'#30241a']]);
schild('besetzt',256,100,'#fff6ea','#22243c',[['BESETZT',40,'#22243c'],['seit Dienstag',24,'#30241a']]);
// Beiz
schild('stamm',360,110,'#6b4526','#e8b02a',[['STAMMTISCH',50,'#ffd23d'],['Hier sitzt man seit 1987',22,'#fff6ea']]);
schild('karte',300,360,'#26352e','#8a5a30',[['SPEISEKARTE',40,'#ffd23d'],['Wurst-Käse-Salat',30,'#f3efe6'],['Käse-Wurst-Salat',30,'#f3efe6'],['Fischstäbli, ganze',30,'#f3efe6'],['Rösti mit Rösti',30,'#f3efe6'],['Dessert: nochmal Wurst',26,'#ff9fc8']]);
F('jasst',256,220,({re,tx,li})=>{re('#8a5a30',0,0,256,220);re('#26352e',10,10,236,200);tx('JASS',128,34,34,'#ffd23d');li('#f3efe6',3,[128,60],[128,200]);li('#f3efe6',3,[30,62],[226,62]);tx('Sepp',72,82,26,'#f3efe6');tx('Vreni',184,82,26,'#f3efe6');for(let i=0;i<4;i++){for(let j=0;j<4;j++)li('#f3efe6',3,[36+j*14,104+i*24],[36+j*14,120+i*24]);if(i<3)for(let j=0;j<2;j++)li('#f3efe6',3,[150+j*14,104+i*24],[150+j*14,120+i*24])}});
F('dart',256,256,({kr,fl,x})=>{kr('#22222a',128,128,126);for(let i=0;i<20;i++){x.fillStyle=i%2?'#f3e6cc':'#30241a';x.beginPath();x.moveTo(128,128);x.arc(128,128,108,i*TAU/20,(i+1)*TAU/20);x.fill()}for(const[r,c]of[[70,'#b8322f'],[60,'#f3e6cc'],[22,'#2f7d5b'],[9,'#b8322f']])kr(c,128,128,r);fl('#ffd23d',[190,60],[214,44],[206,70])});
F('karten',256,160,({re,x,tx})=>{re('#2f7d5b',0,0,256,160);for(let i=0;i<5;i++){x.save();x.translate(46+i*42,80+(i%2)*18);x.rotate((i-2)*.35);re('#fff',-18,-28,36,56);tx(['♥','♠','♦','♣','♥'][i],0,0,28,i%2?'#22222a':'#c92f34',40);x.restore()}});
schild('garde',300,90,'#fff6ea','#6b4526',[['Für Mäntel wird nicht gehaftet',26,'#30241a'],['Für Schnäbel auch nicht',24,'#30241a']]);
plakat('fisch','#2f5fa8','GANZ GROSS','Selber gefangen','#fff',({kr,fl})=>{kr('#8fd8ff',94,130,62,30);fl('#8fd8ff',[146,130],[184,100],[184,160]);kr('#22243c',60,122,6)});
// Fondue
F('holz',256,128,({re,li,kr})=>{for(let i=0;i<8;i++){re(i%2?'#a9733f':'#96622f',i*32,0,32,128);li('#6b4526',3,[i*32+1,0],[i*32+1,128]);kr('#6b4526',i*32+16,20+(i*37)%90,4,7)}re('#6b4526',0,0,256,10)});
schild('kkarte',320,320,'#fff3d0','#8a3b2c',[['KÄSEKARTE',46,'#8a3b2c'],['Moitié-moitié',32,'#30241a'],['Moitié-ganz',32,'#30241a'],['Mit Knoblauch',32,'#30241a'],['Mit noch mehr Knoblauch',28,'#30241a'],['Ohne Käse: nein.',28,'#b8322f']]);
schild('brot',420,110,'#fff6ea','#b8322f',[['Wer sein Brot verliert,',34,'#b8322f'],['wäscht ab. Mit dem Schnabel.',28,'#30241a']]);
F('berg',320,220,({re,fl,kr,tx})=>{re('#6b4526',0,0,320,220);re('#8fd8ff',12,12,296,196);fl('#6d6679',[40,170],[150,40],[180,75],[200,62],[280,170]);fl('#fff',[120,76],[150,40],[180,75],[165,86],[150,74],[136,92]);re('#5aa84a',12,170,296,38);kr('#fff',62,188,20,12);kr('#22222a',56,186,7,6);tx('MATTERKLAPS',160,32,26,'#22406e')});
F('kuckuck',160,220,({re,fl,kr,li})=>{re('#8a5a30',24,60,112,120);fl('#6b4526',[4,70],[80,8],[156,70]);kr('#fff6ea',80,128,36);li('#30241a',5,[80,128],[80,104]);li('#30241a',5,[80,128],[100,134]);kr('#22243c',80,72,13,16);fl('#ffa21a',[72,74],[88,74],[80,86]);li('#30241a',3,[60,180],[60,206]);li('#30241a',3,[100,180],[100,200]);kr('#e8b02a',60,208,7,12);kr('#e8b02a',100,202,7,12)});
// Hotel
F('schl',384,200,({re,tx,kr,li})=>{re('#6b4526',0,0,384,200);re('#8a5a30',8,8,368,184);for(let j=0;j<3;j++)for(let i=0;i<7;i++){const a=34+i*52,b=34+j*56;tx(String(j*7+i+1),a,b-12,20,'#fff6ea',40);if((i*3+j)%4){li('#ffd23d',5,[a,b+6],[a,b+30]);kr('#ffd23d',a,b+6,8);li('#ffd23d',4,[a,b+28],[a+8,b+28])}else kr('#4a2a18',a,b+6,4)}});
schild('hbahn',640,120,'#8a2f4a','#e8b02a',[['HOTEL BAHNHÖFLI',56,'#ffd23d'],['Jedes Zimmer mit Zugdurchsage',28,'#fff6ea']]);
const uhr=(n,t,a,b)=>F(n,140,180,({kr,li,tx})=>{kr('#e8b02a',70,70,66);kr('#fff6ea',70,70,57);li('#22243c',7,[70,70],[70+cos(a)*30,70+sin(a)*30]);li('#22243c',5,[70,70],[70+cos(b)*46,70+sin(b)*46]);tx(t,70,160,26,'#30241a')});
uhr('u1','Klapswil',-2.6,-1.57);uhr('u2','Südpol',.4,1.9);uhr('u3','Fischmarkt',2.6,-.3);
for(let i=1;i<5;i++)F('z'+i,100,100,({kr,tx})=>{kr('#e8b02a',50,50,48);kr('#fff6ea',50,50,40);tx(String(i),50,54,58,'#30241a')});
schild('bad',300,100,'#2f5fa8','#fff6ea',[['BAD',46,'#fff'],['Eines für alle',24,'#fff']]);
schild('ruhe',420,90,'#fff6ea','#8a2f4a',[['Ruhe bitte. Zimmer 3 schnarcht schon.',26,'#8a2f4a']]);
schild('fbuf',360,90,'#26352e','#8a5a30',[['ZMORGE bis 9 Uhr. Oder bis leer.',28,'#ffd23d']]);
F('perser',256,192,({re,x,kr})=>{re('#e8b02a',0,0,256,192);re('#8a2f4a',8,8,240,176);x.strokeStyle='#f3e6cc';x.lineWidth=5;x.strokeRect(22,22,212,148);for(let i=0;i<5;i++)for(let j=0;j<3;j++){kr('#2f5fa8',52+i*38,52+j*44,13);kr('#ffd23d',52+i*38,52+j*44,5)}});
F('laeufer',256,64,({re})=>{re('#e8b02a',0,0,256,64);re('#b8322f',0,8,256,48);for(let i=0;i<10;i++)re('#e8b02a',i*26+8,26,10,12)});
plakat('land1','#8fd8ff','BAD KLAPS','Kur & Käse','#22406e',({fl,kr})=>{kr('#ffd23d',150,82,24);fl('#5aa84a',[8,190],[70,100],[130,190]);fl('#2f7d5b',[70,190],[140,120],[192,190])});
plakat('land2','#ffc9a0','KLAPSALP','1 Stern','#8a3b2c',({fl,kr,pin})=>{fl('#fff',[20,190],[100,76],[180,190]);pin(100,166,28,'#b8322f');kr('#ffd23d',46,86,18)});

// ═════════ Bäckerei Gipfeli (2) ═════════
raum(BK,0,y=>{
 // Holzofen hinten links
 const ox=-3.82,oz=-4.6;kBox(ox,y,oz,1.7,1,1.2,'#b5745a',2);kBox(ox,y+1,oz,1.8,.1,1.3,'#8a3b2c',0);kP('dom 8',M4(ox,y+1.1,oz,0,0,0,.82,.75,.6),'#c9826a');kBox(ox,y+1.6,oz-.25,.34,1.6,.34,'#8a3b2c',0);
 kBox(ox,y+.28,oz+.59,.8,.5,.04,'#2a1a16',0);kBox(ox,y+.3,oz+.62,.62,.16,.03,hdr(2.6,.9,.2),0);for(let i=0;i<3;i++)kP('sph 6 5',M4(ox-.2+i*.2,y+.48,oz+.61,0,0,0,.07,.13,.02),hdr(2.4,1.3,.2));
 // Mehlsäcke, Ofenschieber
 for(const[x,z,h,r]of[[-4.34,-3.3,0,.2],[-4.3,-2.7,0,-.3],[-4.34,-3,.55,.1],[-4.32,-2.05,0,.4]]){kP('cyl 10 .8',M4(x,y+h,z,0,r,0,.3,.58,.3),'#e8dcc0');kP('sph 8 6',M4(x,y+h+.58,z,0,r,0,.2,.1,.2),'#e8dcc0')}if(!kS){const[X,Z]=kW(-4.32,-2.7);addS({t:0,x:X,z:Z,hx:.34,hz:.95,y0:fr.y+y,y1:fr.y+y+.7,c:fr.c,s:fr.s,th:1})}
 kP('box',M4(-2.82,y,-5,-.06,0,.05,.05,2.1,.05),'#a9733f');kP('box',M4(-2.93,y+2.05,-5.12,-.06,0,.05,.34,.44,.03),'#8a5a30');
 // Teigtisch
 kBox(-1.6,y+.8,-3.9,1.4,.08,.8,'#f0e0c0',2);for(const s of[-1,1])kBox(-1.6+s*.62,y,-3.9,.1,.8,.7,'#8a5a30',0);for(const[a,b]of[[-2,-3.8],[-1.75,-4.05],[-1.3,-3.75]])kP('sph 8 6',M4(a,y+.95,b,0,0,0,.16,.09,.14),'#fbe9c0');kP('cyl 8 1',M4(-1.3,y+.93,-4.1,0,.4,PI/2,.06,.5,.06),'#c98f52');kBox(-1.6,y+.2,-3.9,1.2,.05,.65,'#c98f52',0);for(let i=0;i<3;i++)kP('sph 8 6',M4(-2+i*.4,y+.35,-3.9,0,.3,0,.17,.11,.13),'#c9822e');
 // Theke: Vitrine mit Torten, Kasse, Zopf
 for(const[a,c]of[[-1.2,'#ff9fc8'],[-.5,'#fff6ea'],[.2,'#8a5a30']]){kCyl(a,y+1.08,-1.75,.2,.06,'#fff6ea',9,1,0);kCyl(a,y+1.14,-1.75,.16,.14,c,9,1,0);kP('sph 6 5',M4(a,y+1.32,-1.75,0,0,0,.045),'#c92f34')}
 kBox(2.9,y+1.08,-1.65,.45,.25,.4,'#b8322f',0);kBox(2.9,y+1.33,-1.72,.3,.18,.08,'#e8b02a',0);for(let i=0;i<5;i++)kP('sph 8 6',M4(1.5+i*.14,y+1.15,-1.6,0,i%2?.6:-.6,0,.15,.08,.09),'#d99a3e');
 // Brotinsel
 kBox(-1.05,y,1.4,1.3,.55,.8,'#a9733f',2);kBox(-1.05,y+.55,1.4,1.4,.06,.9,'#8a5a30',0);for(let i=0;i<7;i++)kP('cyl 8 .7',M4(-1.6+i*.09,y+.61,1.15+(i%3)*.06,0,0,(i-3)*.08,.06,.7,.06),'#d99a3e');for(let i=0;i<6;i++)kP('sph 8 6',M4(-.85+(i%3)*.27,y+.72,1.2+(i/3|0)*.35,0,i,0,.14,.1,.14),i%2?'#c9822e':'#a8642a');kBox(-1.4,y+.61,1.65,.55,.14,.3,'#c98f52',0);for(let i=0;i<3;i++)kP('tor 10 .40',M4(-1.55+i*.16,y+.8,1.65,0,i,0,.08),'#c9822e');
 // Kaffee-Ecke rechts
 kBox(4.4,y,.05,.62,.9,1.25,'#6b4526',2);kBox(4.45,y+.9,-.2,.45,.48,.45,'#c92f34',0);kBox(4.2,y+1.12,-.2,.08,.1,.3,'#c7cedd',0);for(let i=0;i<3;i++)kCyl(4.4,y+.9,.2+i*.18,.065,.1,'#fff6ea',8,1.2,0);
 rund(4,4.35,y,.36,1,'#fff6ea');kCyl(3.95,y+1,4.35,.08,.11,'#e8b02a',8,1.2,0);
 for(const[a,b]of[[2.8,2.5],[3.2,2.7]]){kCyl(a,y+.8,b,.11,.02,'#fff6ea',10,1,0);kCyl(a,y+.82,b,.055,.09,'#8fd8ff',8,1.2,0)}pflanz(-2.55,4.8,y);
 dg(BK,'mehlb',-3.7,-2.6,0);
});
A.boden(BK,0,'kbk',.86,-3.5,0,7.6,3.3,.02);A.boden(BK,0,'grue',0,4.45,0,1.5,.75);A.boden(BK,0,'tritt',-2.3,-2.5,.5,1.3,1.3,.05);
W(BK,0,'menu','b',.1,2.75,2.7,.76);A.bild(BK,0,'ofenw',-3.82,1.18,-3.95,0,.6,.22);A.bild(BK,0,'mehl',-4,.33,-2.7,PI/2,.4,.24);
W(BK,0,'gipf','r',1.65,1.8,.85,1.1);W(BK,0,'kaffee','r',-1.65,1.9,.75,.97);W(BK,0,'frueh','f',3.85,1.9,.8,1.04);W(BK,0,'kaffee','f',-3.85,2.6,.55,.7);
// oben: Wohnung des Bäckers
raum(BK,1,y=>{
 M_.tisch(BK,-.3,-2.4,1,1.2,.9);kCyl(-.3,y+.8,-2.4,.2,.07,'#c9822e',10,1.3,0);kP('tor 10 .40',M4(-.3,y+.93,-2.4,0,1,0,.13),'#e0a858');
 M_.sofa(BK,1.2,.9,1,0,'#e8862a');M_.teppich(BK,1.2,2.4,2.8,1.9,'#2f5fa8',1);rund(1.2,2.4,y,.45,.45);kCyl(1.3,y+.45,2.4,.08,.12,'#fff6ea',8,1.2,0);
 // Nachttisch mit Wecker, Kommode, Schürzen, Wäschekorb
 kBox(2.3,y,-4.85,.5,.55,.5,'#8a5a30',2);kP('sph 8 6',M4(2.3,y+.69,-4.85,0,0,0,.14,.14,.09),'#c92f34');for(const s of[-1,1])kP('sph 6 5',M4(2.3+s*.11,y+.83,-4.85,0,0,0,.055),'#c7cedd');
 kBox(-4.35,y,-4.4,.65,1.9,1.4,'#a9733f',2);kBox(-4.01,y+.2,-4.4,.02,1.5,.03,'#5b3a28',0);
 kBox(4.4,y,.3,.6,.85,1.3,'#a9733f',2);for(let i=0;i<3;i++)kP('sph 8 6',M4(4.4,y+.99,-.1+i*.4,0,i,0,.18,.14,.18),['#c9822e','#a8642a','#e0a858'][i]);
 kCyl(3.9,y,1.9,.3,.55,'#c9a96e',12,1.15,2);kP('sph 8 6',M4(3.9,y+.58,1.9,0,0,0,.27,.13,.27),'#fff');
 for(const[x,c]of[[-1.9,'#fff6ea'],[-1.35,'#8fd8ff']]){kBox(x,y+1.1,5.14,.34,.7,.05,c,0);kBox(x,y+1.8,5.14,.12,.18,.05,c,0)}
 pflanz(-1.9,4.7,y);
});
W(BK,1,'frueh','b',0,2,.7,.91);W(BK,1,'gipf','r',-1.65,1.9,.75,.98);W(BK,1,'kaffee','r',1.65,1.9,.75,.97);W(BK,1,'berg','f',0,1.9,1.2,.83);

// ═════════ Salon Haarscharf (3) ═════════
raum(CO,0,y=>{
 // Waschbecken hinten rechts
 for(const x of[1.45,3.35]){kBox(x,y,-4.95,.3,.8,.3,'#c7cedd',0);kBox(x,y+.8,-4.92,.75,.18,.55,'#fff',0);kBox(x,y+.99,-4.9,.5,.02,.32,'#7fd0f0',0);kCyl(x,y+.98,-5.14,.03,.25,'#c7cedd',6,1,0);
  kBox(x,y+.4,-4.15,.6,.14,.75,'#22243c',2);kP('box',M4(x,y+.62,-4.52,-.75,0,0,.6,.5,.12),'#22243c');kCyl(x,y,-4.15,.1,.4,'#8f99b3',8,1,0);for(let i=0;i<5;i++)kP('sph 6 5',M4(x-.18+i*.09,y+1.02,-4.9+(i%2)*.07,0,0,0,.08),'#fff')}
 flaschen(2.05,y+.9,-5,5,.2,0,['#ff7fb8','#7fd0f0','#9dff8a','#ffd23d']);kBox(2.45,y,-5,1,.9,.4,'#fff6ea',2);
 // Perücken links hinten
 kBox(-4.45,y,-3.4,.5,.85,2.6,'#a9733f',2);for(let i=0;i<5;i++){const z=-4.45+i*.53,c=['#ff3fa0','#e8b02a','#7a4fd0','#e8364f','#7dff5a'][i];kCyl(-4.45,y+.85,z,.05,.18,'#5a5566',6,1,0);kP('sph 8 6',M4(-4.45,y+1.13,z,0,0,0,.13,.16,.13),'#f3e6cc');kP('dom 8',M4(-4.47,y+1.15,z,0,0,-.15,.19,.2,.19),c);if(i%2)for(const s of[-1,1])kP('sph 6 5',M4(-4.47,y+1.02,z+s*.15,0,0,0,.07,.17,.07),c);else kP('sph 6 5',M4(-4.45,y+1.38,z,0,0,0,.1),c)}
 // Frisierplätze: Ablagen mit Kram
 for(let a=0;a<3;a++){const z=-3.3+a*2.3;flaschen(4.4,y+.98,z-.45,3,0,.17);kBox(4.4,y+.98,z+.35,.18,.04,.45,a%2?'#ff3fa0':'#22243c',0)}
 // Farbwagen, Föhnständer
 kBox(1.2,y+.35,.15,.55,.05,.45,'#c7cedd',2);kBox(1.2,y+.75,.15,.55,.05,.45,'#c7cedd',0);for(const s of[-1,1])for(const q of[-1,1])kCyl(1.2+s*.24,y,.15+q*.19,.025,.75,'#8f99b3',6,1,0);for(let i=0;i<3;i++)kCyl(1.04+i*.17,y+.8,.15,.07,.12,['#ff3fa0','#7dff5a','#7a4fd0'][i],8,1.2,0);
 kCyl(-1.3,y,.6,.3,.06,'#5a5566',9,1,0);kCyl(-1.3,y,.6,.04,1.5,'#8f99b3',8,1,2);kP('cyl 12 .65',M4(-1.3,y+1.55,.6,PI/2,0,0,.2,.45,.2),'#ff7fb8');kBox(-1.3,y+1.28,.6,.09,.22,.12,'#c94f88',0);
 // Warte-Ecke vorne rechts
 M_.sofa(CO,4.2,3.6,0,-PI/2,'#7a4fd0');rund(2.75,3.7,y,.42,.5,'#fff6ea');for(let i=0;i<4;i++)kP('box',M4(2.75,y+.51+i*.025,3.7,0,i*.7,0,.36,.02,.28),['#ff7fb8','#fff','#7fd0f0','#ffd23d'][i]);
 pflanz(-2.5,4.8,y);pflanz(1.95,4.8,y);
 // Empfang vorne links: Kasse und Kamm in Übergrösse
 kBox(-2.35,y,2.2,.55,.95,1.1,'#ff7fb8',2);kBox(-2.35,y+.95,2.2,.65,.07,1.2,'#fff6ea',0);kBox(-2.35,y+1.02,1.95,.3,.22,.35,'#22243c',0);kBox(-2.35,y+1.02,2.5,.1,.06,.55,'#2f5fa8',0);for(let i=0;i<7;i++)kBox(-2.27,y+1.02,2.27+i*.075,.1,.05,.03,'#2f5fa8',0);
 dg(CO,'foehn',-1.3,1.15,0);
});
inH(CO,4.1,3.3,0,-PI/2,'r','sitz',{uh:.04});
A.boden(CO,0,'krosa',.85,-.5,0,7.6,9.4,.015);A.boden(CO,0,'haare',3,-1.1,0,1.5,1.5,.04);A.boden(CO,0,'haare',3,1.4,1.9,1.4,1.4,.045);A.boden(CO,0,'grue',0,4.5,0,1.4,.7,.05);
W(CO,0,'salon','b',-.6,2.78,2.8,.57);W(CO,0,'fr1','b',-3.75,2.1,.8,1.04);W(CO,0,'fr2','l',-1.65,1.9,.8,1.04);W(CO,0,'fr3','f',-3.85,2.45,.7,.9);W(CO,0,'preis','f',3.85,1.95,1.2,1.04);W(CO,0,'fr4','f',1.45,1.9,.52,.68);
for(let a=0;a<3;a++)W(CO,0,'spiegl','r',-3.3+a*2.3,1.65,1.1,1.25,.19);
// oben: Wohnung
raum(CO,1,y=>{
 M_.sofa(CO,.6,.6,1,0,'#ff7fb8');M_.teppich(CO,.6,2.1,2.8,1.8,'#7a4fd0',1);rund(.6,2.2,y,.42,.45,'#fff6ea');kP('dom 8',M4(.6,y+.45,2.2,0,0,0,.17,.14,.17),'#e8862a');
 M_.tisch(CO,-.2,-2.3,1,1.1,.85);kCyl(-.4,y+.8,-2.3,.07,.11,'#2f5fa8',8,1.2,0);
 // Schminktisch und Übungskopf
 kBox(4.4,y+.7,-.6,.6,.06,1.3,'#fff6ea',2);for(const s of[-1,1])kBox(4.4,y,-.6+s*.58,.5,.7,.06,'#e8b02a',0);hocker(3.7,-.6,y,'#ff7fb8',.42);flaschen(4.45,y+.76,-1.1,4,0,.18);kP('sph 8 6',M4(4.4,y+.92,-.15,0,0,0,.14,.17,.14),'#f3e6cc');kP('dom 8',M4(4.4,y+.95,-.15,0,0,0,.2,.2,.2),'#7dff5a');
 kBox(-4.35,y,-4.2,.6,1.1,1.6,'#c9b6d6',2);for(let i=0;i<3;i++){kP('sph 8 6',M4(-4.35,y+1.24,-4.7+i*.5,0,0,0,.14,.16,.14),'#f3e6cc');kP('dom 8',M4(-4.35,y+1.27,-4.7+i*.5,0,0,0,.2,.23,.2),['#e8364f','#e8b02a','#7a4fd0'][i])}
 pflanz(-1.9,4.7,y);pflanz(2.2,-4.8,y);
});
W(CO,1,'fr2','b',.3,2.55,.55,.7);W(CO,1,'spiegl','r',-.6,1.75,.8,1.1);W(CO,1,'fr1','r',1.65,1.9,.75,.97);W(CO,1,'land1','f',0,1.9,.9,1.17);

// ═════════ Frack & Co. (4) ═════════
const puppe=(x,z,y,c,hut,ry=0)=>{const P_=(k,M,f)=>kP(k,M4(x,y,z,0,ry,0).multiply(M),f);kCyl(x,y,z,.05,.25,'#c7cedd',6,1,0);P_('sph 8 6',M4(0,.66,0,0,0,0,.3,.45,.26),'#2a2d44');P_('sph 8 6',M4(0,.62,.13,0,0,0,.2,.34,.15),'#fff');P_('sph 8 6',M4(0,1.23,0,0,0,0,.21),'#2a2d44');P_('cyl 8 0',M4(0,1.2,.18,PI/2,0,0,.07,.16,.07),'#ffa21a');for(const s of[-1,1]){P_('sph 6 5',M4(s*.08,1.29,.18,0,0,0,.045),'#fff');P_('sph 6 5',M4(s*.3,.68,0,0,0,s*.3,.06,.3,.11),'#2a2d44')}
 P_('tor 9 .2',M4(0,1.04,0,0,0,0,.2,.25,.2),c);if(hut===1){P_('cyl 12 1',M4(0,1.4,0,0,0,0,.23,.03,.23),c);P_('cyl 12 1',M4(0,1.42,0,0,0,0,.14,.26,.14),c)}else if(hut===2)P_('cyl 12 0',M4(0,1.39,0,0,0,0,.15,.4,.15),c);else P_('dom 8',M4(0,1.33,0,0,0,0,.2,.16,.2),c)};
raum(MO,0,y=>{
 // Schaufenster
 for(const s of[-1,1]){kBox(s*3.8,y,4.62,2.1,.24,1.1,'#e9e6ea',2);puppe(s*3.3,4.65,y+.24,s<0?'#c92f34':'#2f5fa8',s<0?1:0,PI+s*.25);puppe(s*4.3,4.75,y+.24,s<0?'#e8b02a':'#2f7d5b',s<0?0:2,PI-s*.2)}
 // Kleiderständer längs
 for(const s of[-1,1]){const x=s*2.4;kBox(x,y+1.45,.7,.05,.05,2.5,'#8f99b3',0);for(const q of[-1,1])kBox(x,y,.7+q*1.22,.45,1.45,.06,'#8f99b3',2);for(let j=0;j<10;j++){const z=-.35+j*.23,c=['#22243c','#c92f34','#2f5fa8','#e8b02a','#2f7d5b'][(j+(s>0?2:0))%5];kBox(x,y+.6,z,.5,.75,.11,c,0);kBox(x,y+1.35,z,.03,.1,.03,'#5a5566',0)}
  if(!kS){const[X,Z]=kW(x,.7);addS({t:0,x:X,z:Z,hx:.27,hz:1.2,y0:fr.y+y,y1:fr.y+y+1.4,c:fr.c,s:fr.s,th:1})}}
 // Hutständer in der Mitte
 kCyl(0,y,.5,.35,.08,'#6b4526',9,1,0);kCyl(0,y,.5,.05,1.75,'#8a5a30',8,1,2);
 for(let i=0;i<7;i++){const a=i*TAU/3.5,h=.85+i*.13,x=sin(a)*.33,z=.5+cos(a)*.33,c=['#22243c','#c92f34','#e8b02a','#2f7d5b','#7a4fd0','#8a5a30','#ff7fb8'][i];kBox(x/2,y+h,(z+.5)/2,.04,.04,.33,'#8a5a30',0,a);kCyl(x,y+h+.03,z,.2,.03,c,9,1,0);kCyl(x,y+h+.06,z,.11,i%2?.2:.11,c,12,.85,0)}kCyl(0,y+1.75,.5,.22,.04,'#22243c',7,1,0);kCyl(0,y+1.79,.5,.14,.3,'#22243c',9,1,0);
 // Wühltisch
 kBox(0,y+.7,-1.9,1.7,.08,.9,'#fff6ea',2);for(const s of[-1,1])kBox(s*.75,y,-1.9,.08,.7,.8,'#8a5a30',0);for(let i=0;i<5;i++)for(let j=0;j<1+i%2;j++)kBox(-.64+i*.32,y+.78+j*.07,-1.9+(i%2?.15:-.15),.27,.06,.34,['#c92f34','#2f5fa8','#e8b02a','#2f7d5b','#ff7fb8'][(i+j)%5],0);
 // Umkleiden rechts, zwischen den Fenstern
 for(const[z,zu]of[[-1.65,1],[1.65,0]]){for(const s of[-1,1])kBox(5.08,y,z+s*.93,1.24,2.3,.07,'#c9a96e',2);kBox(4.46,y+2.2,z,.05,.05,1.86,'#8f99b3',0);const n=zu?7:3;for(let j=0;j<n;j++)kBox(4.46+(j%2)*.05,y+(zu?.35:.15),z-.8+j*.25,.06,zu?1.85:2.05,.24,j%2?'#a8283a':'#c92f34',0);
  if(zu){for(const s of[-1,1])kP('sph 8 6',M4(4.55,y+.06,z+s*.17,0,0,0,.16,.06,.11),'#ffa21a')}else hocker(5.3,z+.3,y,'#8a2f4a',.42)}
 // Standspiegel, Probierbank, Klo-Trennwand
 kP('box',M4(3.9,y+1.05,3.05,0,-.9,0,.85,1.8,.08),'#e8b02a');kBox(3.9,y,3.05,.55,.18,.35,'#8a5a30',2,-.9);
 kBox(-4.55,y,0,.55,.42,1.3,'#8a2f4a',2);for(const[a,b,c]of[[-4,.9,'#c92f34'],[-4.15,1.2,'#22243c']]){kP('sph 8 6',M4(a,y+.08,b,0,a*3,0,.11,.08,.2),c)}
 kBox(4.55,y,-4.6,.07,2.2,1.2,'#c9a96e',2);
 // Kasse auf der Theke, Schachteln
 kBox(-3.2,y+1.08,-3.7,.45,.25,.4,'#22243c',0);kBox(-3.2,y+1.33,-3.77,.3,.16,.08,'#9dff8a',0);for(let i=0;i<3;i++)kBox(-4.6+i*.06,y+1.08+i*.14,-3.7,.6-i*.08,.13,.45,['#ff7fb8','#fff6ea','#7fd0f0'][i],0);
 for(let i=0;i<5;i++)kBox(-5.25+(i%2)*.03,y+(i%3)*.26,-2.15+(i/3|0)*.55,.5,.25,.5,i%2?'#e9e6ea':'#c9a96e',i<3?2:0);
 pflanz(-1.9,4.8,y);
 dg(MO,'spiegl',3.35,2.65,0);
});
inH(MO,3.4,-.2,0,PI/2,'r','warten');
W(MO,0,'frack','b',-1.9,2.72,2.3,.66);W(MO,0,'sale','f',-2,1.85,.9,1.17);W(MO,0,'mode','f',2,1.85,.9,1.17);W(MO,0,'mode','b',-1.9,1.7,.8,1.04);
for(const z of[-1.65,1.65]){W(MO,0,'schuhe','l',z,1.3,1.85,1.9);A.bild(MO,0,z<0?'besetzt':'kab',4.4,2.55,z,-PI/2,1,.39)}
A.bild(MO,0,'spiegl',3.9-.05*.783,1.08,3.05+.05*.622,-.9,.72,1.66);A.boden(MO,0,'perser',0,2.6,0,2.6,1.8);

// ═════════ Zum nassen Frack (6) ═════════
raum(BZ,0,y=>{
 for(const x of[-4.7,-3.7,-1.3,-.3])hocker(x,-2.75,y,'#8a2430',.62);
 // Zapfhähne, Humpen
 kBox(-1.6,y+1.08,-3.55,.7,.12,.3,'#c7cedd',0);for(let i=0;i<3;i++){kCyl(-1.85+i*.25,y+1.2,-3.55,.035,.3,'#e8b02a',8,1,0);kP('sph 6 5',M4(-1.85+i*.25,y+1.53,-3.55,0,0,0,.06),['#c92f34','#2f5fa8','#2f7d5b'][i])}
 for(const x of[-5,-4.2,-3.4,-.6,0]){kCyl(x,y+1.08,-3.4,.09,.2,'#e8a03a',7,1.1,0);kCyl(x,y+1.28,-3.4,.1,.06,'#fff6ea',7,.8,0)}
 // Pokale über dem Regal
 kBox(-3.2,y+2.38,-5.02,3.6,.06,.36,'#6b4526',0);for(let i=0;i<6;i++){const x=-4.7+i*.6,s=.8+(i%3)*.2,c=i%3===1?'#c7cedd':'#e8b02a';kBox(x,y+2.44,-5.02,.2,.08,.2,'#30241a',0);kCyl(x,y+2.52,-5.02,.035,.14*s,c,6,1,0);kCyl(x,y+2.52+.14*s,-5.02,.08*s,.22*s,c,8,1.7,0)}
 // Fässer vorne rechts
 for(const[z,h]of[[3.35,.45],[4.3,.45],[3.82,1.25]]){kP('cyl 10 1',M4(6.95,y+h,z,0,0,PI/2,.45,1,.45),'#96622f');for(const a of[.2,.75])kP('cyl 10 1',M4(6.95-a,y+h,z,0,0,PI/2,.47,.08,.47),'#5a5566');kCyl(5.9,y+h-.08,z,.04,.1,'#e8b02a',6,1,0)}if(!kS){const[X,Z]=kW(6.45,3.82);addS({t:0,x:X,z:Z,hx:.52,hz:.95,y0:fr.y+y,y1:fr.y+y+1.6,c:fr.c,s:fr.s,th:1})}
 // Garderobe an der Türwand
 kBox(-2.7,y+1.7,5.14,2.4,.14,.07,'#6b4526',0);for(let i=0;i<5;i++){const x=-3.7+i*.5;kCyl(x,y+1.6,5.08,.03,.12,'#e8b02a',6,1,0);if(i!==3){const c=['#3a5a8a','#6b4526','#2f7d5b','','#b8322f'][i];kBox(x,y+.75,5.03,.38,.9,.14,c,0);kP('sph 8 6',M4(x,y+1.62,5.03,0,0,0,.2,.11,.09),c)}}
 kCyl(-2.2,y+1.95,5.02,.2,.04,'#30241a',9,1,0);kCyl(-2.2,y+1.99,5.02,.12,.16,'#30241a',7,.8,0);kCyl(-1.35,y,4.95,.16,.55,'#5a5566',10,1.1,2);for(let i=0;i<3;i++)kP('cyl 6 1',M4(-1.35,y+.2,4.95,(i-1)*.18,0,(i-1)*.2,.025,.85,.025),['#c92f34','#2f5fa8','#e8b02a'][i]);
 // Stammtisch: Schild, Glocke, Humpen. Jasstisch: Tuch und Gläser
 for(const s of[-1,1])kBox(4.3+s*.55,y+2.55,1.8,.02,.65,.02,'#22222a',0);kBox(4.3,y+2.24,1.8,1.45,.4,.05,'#6b4526',0);
 kCyl(4.3,y+.8,1.8,.09,.12,'#e8b02a',10,.5,0);kP('sph 6 5',M4(4.3,y+.95,1.8,0,0,0,.035),'#30241a');for(const[a,b]of[[3.8,1.55],[4.8,2.1],[-4.95,.85],[-4,1.55],[-1.5,2.4],[4.5,-2.4]]){kCyl(a,y+.8,b,.08,.18,'#e8a03a',7,1.1,0);kCyl(a,y+.98,b,.09,.05,'#fff6ea',7,.8,0)}
 kCyl(-1,y+.8,2,.22,.03,'#fff6ea',12,1.1,0);for(let i=0;i<3;i++)kP('cyl 8 1',M4(-1.14+i*.13,y+.87,2.1,PI/2,.3,0,.05,.26,.05),'#b0603a');
 // Ausgestopfter Fisch an der rechten Wand
 kBox(7.18,y+1.6,1.65,.05,.55,1.4,'#8a5a30',0);kP('sph 8 6',M4(7.05,y+1.87,1.55,0,0,0,.11,.19,.45),'#8fb6c9');kP('pri',M4(7.05,y+1.87,2.14,PI/2+PI,0,0,.08,.3,.45),'#6b96ab');kP('sph 6 5',M4(6.95,y+1.93,1.25,0,0,0,.04),'#22222a');
 pflanz(-6.7,4.7,y);pflanz(1.7,4.8,y);
 dg(BZ,'dartw',4.05,3.5,0);
});
A.bild(BZ,0,'stamm',4.3,2.44,1.84,0,1.4,.42);A.bild(BZ,0,'stamm',4.3,2.44,1.76,PI,1.4,.42);
A.boden(BZ,0,'karten',-4.5,1.2,0,1.15,.75,.815);for(const[x,z]of[[-1.2,2.2],[4.3,1.8],[4.8,-2.2]])A.boden(BZ,0,'ktisch',x,z,0,1.3,.85,.812);
A.boden(BZ,0,'perser',1.3,.2,0,2.8,2,.02);A.boden(BZ,0,'grue',0,4.55,0,1.4,.7,.035);A.boden(BZ,0,'laeufer',4.05,3.5,0,.9,.1,.04);
W(BZ,0,'karte','l',-1.65,1.7,1.2,1.44);W(BZ,0,'jasst','l',1.65,1.75,1.4,1.2);W(BZ,0,'garde','f',-2.7,2.25,1.5,.45);W(BZ,0,'dart','f',4.05,1.7,.8,.8);W(BZ,0,'fisch','f',2.2,1.9,.9,1.17);W(BZ,0,'berg','r',-1.65,1.85,1.5,1.03);W(BZ,0,'fisch','l',4.6,1.9,.7,.9);W(BZ,0,'stamm','b',3.55,2.3,1.5,.46);

// ═════════ Fonduestube (37) ═════════
const caq=(x,z,y)=>{kCyl(x,y,z,.11,.09,'#5a5566',8,1,0);kCyl(x,y+.09,z,.22,.17,'#b8322f',12,1.15,0);kCyl(x,y+.26,z,.22,.02,'#ffd23d',9,1,0);kBox(x+.34,y+.18,z,.22,.05,.07,'#30241a',0);for(let i=0;i<2;i++){const a=i*2.6+x;kP('cyl 6 1',M4(x+sin(a)*.1,y+.2,z+cos(a)*.1,cos(a)*.8,0,-sin(a)*.8,.012,.42,.012),'#c7cedd')}};
const TFO=[[-4.5,1.5],[4.5,1.5],[-4.5,-2.5],[4.5,-1.7],[-3.6,4.1]];
raum(FO,0,y=>{
 M_.tisch(FO,4.5,-1.7,0,1.4,1,2);M_.tisch(FO,-3.6,4.1,0,1.4,1,2);for(const[x,z]of TFO){caq(x,z,y+.81);kBox(x-.45,y+.8,z+.25,.2,.06,.2,'#c9a96e',0,.4);kBox(x+.45,y+.8,z-.28,.09,.14,.09,'#fff6ea',0)}
 // Balken mit Kuhglocken
 for(const z of[-3.3,0,3.3]){kBox(0,y+3.02,z,13.5,.2,.24,'#6b4526',0);for(let i=0;i<4;i++){const x=-4.5+i*2.8+(z?0:1.1),r=.075+((i+(z>0?1:0))%3)*.02;kBox(x,y+2.84,z,.07,.2,.03,i%2?'#b8322f':'#2f7d5b',0);kCyl(x,y+2.84-r*1.9,z,r*1.25,r*1.9,'#e8b02a',10,.62,0);kBox(x,y+2.8-r*1.9,z,.05,.05,.05,'#30241a',0)}}
 // Ausgabe hinten mit Caquelons und Käserad
 M_.theke(FO,1.7,-3.9,3,0,'#8a5a30');for(let i=0;i<3;i++){kCyl(.6,y+1.08+i*.15,-3.9,.24-i*.02,.13,i%2?'#2f5fa8':'#b8322f',12,1.1,0)}kCyl(2.6,y+1.08,-3.9,.36,.2,'#e8b23a',16,1,0);kBox(2.6,y+1.28,-3.9,.05,.04,.5,'#c7cedd',0);kBox(1.7,y+1.08,-3.95,.55,.12,.35,'#c9a96e',0);for(let i=0;i<5;i++)kBox(1.52+i*.09,y+1.2,-3.95+(i%2)*.08,.08,.08,.08,'#e0a858',0);
 kBox(1.7,y+1.55,-5.04,2.6,.06,.32,'#6b4526',0);for(let i=0;i<5;i++)kP('cyl 10 1',M4(.65+i*.52,y+1.84,-5.06,PI/2,0,0,.22,.14,.22),i%2?'#e8b23a':'#c98a2e');
 // Kachelofen mit Ofenbank
 kBox(6.25,y,.0,.9,1.7,1.3,'#2f7d5b',2);for(let i=0;i<3;i++)kBox(6.25,y+.45+i*.45,0,.92,.04,1.32,'#1f5a40',0);kBox(6.25,y+1.7,0,1,.12,1.4,'#1f5a40',0);kBox(6.25,y+1.82,0,.26,1.35,.26,'#30241a',0);kBox(5.79,y+.3,0,.02,.4,.5,'#22222a',0);kBox(5.77,y+.35,0,.02,.14,.36,hdr(2.4,.8,.15),0);
 // Holzstoss und Käselaibe in den Ecken
 for(let j=0;j<4;j++)for(let i=0;i<4-j%2;i++)kP('cyl 8 1',M4(6.7,y+.13+j*.23,-2.95+i*.25+(j%2)*.12,0,0,PI/2,.12,.5,.12),(i+j)%2?'#8a5a30':'#a9733f');if(!kS){const[X,Z]=kW(6.45,-2.45);addS({t:0,x:X,z:Z,hx:.28,hz:.68,y0:fr.y+y,y1:fr.y+y+.95,c:fr.c,s:fr.s,th:1})}
 for(let i=0;i<4;i++)kCyl(-6.15,y+i*.27,4.55,.48-i*.03,.25,i%2?'#e8b23a':'#d99a2e',14,1,i?0:2);kCyl(-5.35,y,4.85,.3,.22,'#c98a2e',14,1,2);
 // Skier an der Türwand
 for(const s of[-1,1]){kP('box',M4(-2.6,y+1.7,5.12-(s>0?.03:0),0,0,s*.55,.11,1.9,.03),s>0?'#c92f34':'#2f5fa8')}
 pflanz(-6.3,-4.7,y);
 dg(FO,'kuhgl',3.4,3,0);kBox(3.4,y+2.3,3,.02,.72,.02,'#22222a',0);kCyl(3.4,y+1.95,3,.21,.34,'#e8b02a',10,.6,0);kBox(3.4,y+1.88,3,.09,.09,.09,'#30241a',0);kBox(3.4,y+3.02,3,.5,.18,.2,'#6b4526',0);
});
inH(FO,.6,-4.6,0,0,'r','markt');inH(FO,-5.55,1.5,0,PI/2,'r','sitz');
for(const[x,z]of TFO)A.boden(FO,0,'ktisch',x,z,0,1.36,.96,.806);
for(const[s,L,n]of[['b',13.4,6],['l',10.4,5],['r',10.4,5]])for(let i=0;i<n;i++)W(FO,0,'holz',s,-L/2+(i+.5)*L/n,.47,L/n,.92);for(const s of[-1,1])for(let i=0;i<3;i++)W(FO,0,'holz','f',s*(2.1+i*1.8),.47,1.8,.92);
W(FO,0,'kkarte','b',-3.35,1.85,1.4,1.4);W(FO,0,'kuckuck','b',0,1.95,.7,.96);W(FO,0,'brot','b',3.35,2.1,1.5,.4);W(FO,0,'berg','l',-1.65,1.8,1.5,1.03);W(FO,0,'brot','l',1.65,1.9,1.5,.4);W(FO,0,'berg','f',2.6,1.9,1.5,1.03);W(FO,0,'kkarte','r',1.65,1.9,1.1,1.1);
A.boden(FO,0,'grue',0,4.55,0,1.4,.7,.02);A.boden(FO,0,'perser',0,2.7,0,2.4,1.5,.025);

// ═════════ Hotel Bahnhöfli (29) ═════════
const koffer=(x,y,z,w,h,d,c,ry=0,sol=0)=>{kBox(x,y,z,w,h,d,c,sol,ry);kBox(x,y+h,z,w*.3,.07,.05,'#30241a',0,ry);kBox(x,y+h*.42,z,w+.01,.06,d+.01,'#e8c25a',0,ry)};
raum(HO,0,y=>{
 // Réception: Klingel, Gästebuch, Lampe
 kCyl(.6,y+1.08,-3.45,.13,.04,'#30241a',9,1,0);kP('dom 8',M4(.6,y+1.12,-3.45,0,0,0,.11,.1,.11),'#e8b02a');kCyl(.6,y+1.21,-3.45,.025,.05,'#e8b02a',6,1,0);
 kBox(1.8,y+1.08,-3.55,.55,.05,.4,'#8a2430',0);kBox(1.8,y+1.13,-3.55,.5,.02,.36,'#fff6ea',0);kCyl(3.9,y+1.08,-3.6,.09,.04,'#e8b02a',10,1,0);kCyl(3.9,y+1.12,-3.6,.02,.3,'#e8b02a',6,1,0);kCyl(3.9,y+1.38,-3.6,.2,.16,GLA,10,.6,0);
 // Gepäckwagen
 const gx=-3.6,gz=1.2;kBox(gx,y+.18,gz,1.3,.08,.75,'#8a2430',2);for(const s of[-1,1]){kCyl(gx+s*.6,y+.2,gz,.035,1.6,'#e8b02a',8,1,0);for(const q of[-1,1])kP('cyl 10 1',M4(gx+s*.5-.04,y+.09,gz+q*.3,0,0,-PI/2,.09,.08,.09),'#30241a')}kBox(gx,y+1.78,gz,1.26,.05,.05,'#e8b02a',0);
 koffer(gx-.1,y+.26,gz,.85,.4,.55,'#8a5a30');koffer(gx+.05,y+.73,gz,.65,.35,.45,'#2f5fa8',.2);koffer(gx-.05,y+1.15,gz,.45,.3,.35,'#2f7d5b',-.3);kP('sph 8 6',M4(gx+.3,y+1.2,gz+.05,0,0,0,.14,.18,.12),'#22243c');
 // Gepäckablage hinten links
 kBox(-5.2,y+.9,-5.3,2.8,.06,.6,'#8a5a30',0);kBox(-5.2,y+1.65,-5.3,2.8,.06,.6,'#8a5a30',0);for(const s of[-1,0,1])kBox(-5.2+s*1.37,y,-5.3,.07,1.7,.6,'#6b4526',0);
 ['#8a5a30','#b8322f','#2f5fa8','#5a5566','#2f7d5b','#c9a96e','#7a4fd0','#d98a1a'].forEach((c,i)=>koffer(-6.15+(i%3)*.93+(i/3|0)*.05,y+(i/3|0)*.8+(i>5?.11:0),-5.3,.6+(i%2)*.14,.36+(i%3)*.08,.45,c,0));
 if(!kS){const[X,Z]=kW(-5.2,-5.3);addS({t:0,x:X,z:Z,hx:1.45,hz:.32,y0:fr.y+y,y1:fr.y+y+2.2,c:fr.c,s:fr.s,th:1})}
 // Lounge
 M_.sofa(HO,2,2.75,0,PI,'#2f7d5b');rund(2.6,.9,y,.6,.5,'#6b4526');kCyl(2.4,y+.5,.8,.14,.2,'#e9e6ea',7,.8,0);for(let i=0;i<3;i++)kP('sph 6 5',M4(2.34+i*.07,y+.82+(i%2)*.07,.8,0,0,0,.07),['#e8364f','#ffd23d','#ff7fb8'][i]);kBox(2.9,y+.5,1,.34,.04,.26,'#fff6ea',0);
 // Zmorge-Buffet rechts hinten
 kBox(8.3,y,-3.6,.75,.9,3,'#8a5a30',2);kBox(8.3,y+.9,-3.6,.85,.06,3.1,'#fff6ea',0);for(let i=0;i<3;i++)kP('sph 8 6',M4(8.3,y+1.06,-4.7+i*.22,0,i,0,.17,.1,.11),'#d99a3e');kCyl(8.3,y+.96,-3.8,.3,.18,'#e8b23a',14,1,0);for(const[z,c]of[[-3.15,'#ffa21a'],[-2.85,'#fff6ea']])kCyl(8.3,y+.96,z,.11,.32,c,10,.75,0);for(let i=0;i<6;i++)kP('sph 6 5',M4(8.2+(i%2)*.17,y+1.04,-2.55+(i/2|0)*.13,0,0,0,.07,.09,.07),'#fbe9c0');
 for(const[x,z]of[[6.2,-4.2],[6.2,-1.9]]){rund(x,z,y,.5,.75,'#fff6ea');for(const s of[-1,1])M_.stuhl(HO,x+s*.82,z,0,-s*PI/2,'#8a2f4a');for(const s of[-1,1]){kCyl(x+s*.22,y+.75,z,.14,.02,'#c7cedd',10,1,0);kCyl(x+s*.15,y+.77,z+.2,.05,.1,'#2f5fa8',8,1.2,0)}}
 // Garderobenständer, Postkarten, Schirme vorne
 for(const x of[-5.9,5.9]){kCyl(x,y,4.9,.28,.06,'#30241a',10,1,0);kCyl(x,y,4.9,.04,1.8,'#6b4526',8,1,2);for(let i=0;i<4;i++)kP('box',M4(x,y+1.65,4.9,0,i*PI/2,0,.04,.04,.42),'#6b4526')}kBox(-5.9,y+.85,4.75,.45,.8,.14,'#3a5a8a',0);kCyl(5.9,y+1.8,4.9,.2,.14,'#30241a',7,.8,0);
 koffer(7.3,y,4.5,.8,.5,.5,'#b8322f',.5,2);koffer(7.35,y+.57,4.5,.55,.3,.38,'#2f7d5b',.2);
 kCyl(-2.3,y,4.9,.18,.6,'#c7cedd',10,1.15,2);for(let i=0;i<3;i++)kP('cyl 6 1',M4(-2.3,y+.25,4.9,(i-1)*.18,0,(i-1)*.2,.03,.9,.03),['#c92f34','#22243c','#e8b02a'][i]);
 pflanz(-1.9,5.1,y);pflanz(1.9,5.1,y);pflanz(8.2,.4,y);pflanz(-.9,-3.9,y);
 dg(HO,'empfang',.6,-2.8,0);
});
inH(HO,3,2.67,0,PI,'r','sitz',{uh:.04});inH(HO,-4.9,1.2,0,PI/2,'r','markt');
A.boden(HO,0,'perser',1,1,0,6,4,.02);A.boden(HO,0,'laeufer',0,4.2,PI/2,2.8,1.4,.035);A.boden(HO,0,'krosa',6.9,-3.1,0,3.5,4,.018);
W(HO,0,'schl','b',1.75,1.8,2,1.04);W(HO,0,'hbahn','b',1.75,2.75,3.6,.68);W(HO,0,'u1','b',-4.6,2.72,.55,.7);W(HO,0,'u2','b',-3.5,2.75,.55,.7);W(HO,0,'u3','b',-2.4,2.72,.55,.7);W(HO,0,'fbuf','r',-1.85,2.1,2,.5);W(HO,0,'land1','r',1.8,1.85,1,1.3);W(HO,0,'land2','f',-5.2,1.9,1,1.3);W(HO,0,'land1','f',5.2,1.9,1,1.3);
// oben: vier Zimmer, Flur, Bad
const WD='#f2e2c4';
raum(HO,1,y=>{
 for(const x of[-5.3,-1.95,1.35,4.65])kBox(x,y,-3.76,.12,2.5,3.92,WD,2);
 for(const[a,b,c]of[[-5.3,-1.95,-3.1],[-1.95,1.35,.2],[1.35,4.65,3.5],[4.65,8.72,6]]){for(const[p,q]of[[a,c-.7],[c+.7,b]])if(q-p>.1)kBox((p+q)/2,y,-1.8,q-p,2.5,.12,WD,2);kBox(c,y+2.3,-1.8,1.4,.2,.12,WD,0);for(const s of[-1,1])kBox(c+s*.72,y,-1.8,.06,2.3,.16,'#8a5a30',0)}
 [[-3.6,-2.35],[-.3,.95],[3,4.25],[6.3,7.55]].forEach(([b,n],i)=>{kBox(n,y,-5.4,.45,.55,.45,'#8a5a30',2);kCyl(n,y+.55,-5.4,.03,.22,'#e8b02a',6,1,0);kCyl(n,y+.75,-5.4,.16,.18,GLA,10,.6,0)});
 koffer(-1.3,y,-2.5,.6,.36,.35,'#b8322f',.3,2);kBox(2,y,-2.4,.45,.45,.45,'#2f7d5b',2);kP('sph 8 6',M4(2,y+.58,-2.4,0,0,0,.14,.18,.12),'#22243c');kBox(8.35,y,-3,.55,1.8,1,'#a9733f',2);for(const s of[-1,1])kP('sph 8 6',M4(7+s*.16,y+.06,-3,0,0,0,.11,.06,.19),'#ff9fc8');
 // Bad mit Trennwand
 kBox(4.6,y,4.16,.12,2.3,3.12,'#cfe3ee',2);for(const[p,q]of[[4.6,5.8],[7.2,8.72]])kBox((p+q)/2,y,2.6,q-p,2.3,.12,'#cfe3ee',2);kBox(5,y,4.2,.5,.85,.5,'#fff',2);kBox(5,y+.86,4.2,.36,.02,.36,'#7fd0f0',0);
 // Sitzecke, Wäschewagen, Eiswürfel-Automat
 M_.sofa(HO,-2.6,5.1,1,PI,'#8a2f4a');rund(-2.6,3.7,y,.45,.5,'#6b4526');kBox(-2.6,y+.5,3.7,.4,.04,.3,'#fff6ea',0);
 kBox(-4.8,y+.2,1.6,.7,.65,1.1,'#c7cedd',2);for(let i=0;i<4;i++)kP('sph 8 6',M4(-4.8+(i%2)*.15-.07,y+.92,1.25+i*.23,0,i,0,.27,.15,.2),i%2?'#fff':'#e9f0f8');for(const s of[-1,1])for(const q of[-1,1])kP('sph 6 5',M4(-4.8+s*.28,y+.1,1.6+q*.45,0,0,0,.1),'#30241a');
 kBox(3.6,y,5.2,.8,1.8,.7,'#2f5fa8',2);kBox(3.6,y+.9,4.83,.45,.45,.03,'#8fd8ff',0);
 pflanz(-4.6,5.1,y);pflanz(-.6,5.1,y);pflanz(8.2,2,y);
 // Aufenthaltstisch mit Spielbrett
 rund(1.6,2.6,y,.55,.72);for(const s of[-1,1])M_.stuhl(HO,1.6+s*.9,2.6,1,-s*PI/2,'#2f5fa8');kBox(1.6,y+.72,2.6,.45,.03,.45,'#f3e6cc',0);for(let i=0;i<6;i++)kBox(1.45+(i%3)*.15,y+.75,2.48+(i/3|0)*.24,.07,.07,.07,i%2?'#c92f34':'#2f7d5b',0);
});
A.boden(HO,1,'laeufer',1,-.95,0,14,1,.02);A.boden(HO,1,'perser',-2.6,3.7,0,2.8,2,.022);A.boden(HO,1,'perser',1.6,2.6,0,2.6,1.9,.018);A.boden(HO,1,'kbad',6.65,4.15,0,3.9,3,.02);
for(const[x,c]of[[-3.6,'land1'],[-.3,'land2'],[3,'land1'],[6.3,'land2']]){W(HO,1,c,'b',x,2.05,.65,.85);A.boden(HO,1,'perser',x,-2.6,0,1.4,.9,.025)}
[-3.1,.2,3.5,6].forEach((c,i)=>A.bild(HO,1,'z'+(i+1),c+1,1.75,-1.71,0,.4,.4));
A.bild(HO,1,'bad',5.2,1.75,2.52,PI,.9,.3);A.bild(HO,1,'ruhe',1.35,2.75,-1.73,0,2.6,.55);
W(HO,1,'land2','f',0,1.9,.8,1.04);W(HO,1,'land1','f',-5.2,1.9,.8,1.04);W(HO,1,'u1','r',1.8,1.9,.6,.77);W(HO,1,'land2','r',-1.3,1.9,.8,1.04);W(HO,1,'land1','l',-3.6,1.9,.8,1.04);A.bild(HO,1,'land1',4.53,1.6,4.2,-PI/2,.8,1.04);A.bild(HO,1,'land2',-1.3,1.55,-1.73,0,.6,.78);A.bild(HO,1,'land1',2.1,1.55,-1.73,0,.6,.78);

Object.assign(LBT,{mehlb:'Mehlsack klapsen',foehn:'Föhn einschalten',spiegl:'In den Spiegel schauen',dartw:'Pfeil werfen',kuhgl:'Kuhglocke läuten',empfang:'An der Réception klingeln'});
Object.assign(DTU,{
 mehlb:()=>{SFX.dumpf();for(let i=0;i<5;i++)puff(P.x+rnd(-.6,.6),P.y+rnd(.4,1.6),P.z+rnd(-.6,.6),10,1.6,1.2);toast(pick(['Jetzt bist du ein Schneepinguin.','Mehl im Schnabel. Mehl überall.','Der Bäcker hat alles gesehen. Also fast, wegen dem Mehl.']));gain(2)},
 foehn:()=>{SFX.whoosh();P.vy=6.5;P.y+=.1;toAir(0);puff(P.x,P.y+1.4,P.z,24,3,3);toast(pick(['Frisur: Sturm.','Jetzt stehen alle Federn ab. Sehr modern.']));gain(2)},
 spiegl:()=>{SFX.pling();confetti(P.x,P.y+2.2,P.z,14);toast(pick(['Ein Pinguin im Frack. Gewagt!','Der Spiegel sagt: Nimm zwei.','Von der Seite bist du genauso rund.']))},
 dartw:()=>{SFX.klick();const r=Math.random();if(r<.12){toast('Volltreffer! Mitten ins Schwarze.',1);gain(8);confetti(P.x,P.y+2.2,P.z,30)}else toast(pick(['Daneben. Die Wand hat jetzt 1 Punkt.','Dreifache Sieben. Glaubst du.','Der Pfeil steckt im Trophäenfisch.']))},
 kuhgl:d=>{SFX.glocke_();for(const o of LEU_S)if(o.h===d.h.i)o.tz=now+3;toast(pick(['Muh? Nein, nur du.','Lokalrunde! Sagt leider keiner.']));gain(2)},
 empfang:d=>{SFX.pling();const o=wohnt(d)||LEU_S.find(o=>o.h===d.h.i);if(o)sag_(o,pick(['Willkommen! Frühstück war gestern.','Zimmer 3 ist frei. Also fast.','Haben Sie reserviert? Nein? Ich auch nicht.']))}});
A.fertig();kRnd=kA;
}
