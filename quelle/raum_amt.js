{ // ═════════ Räume "amt": Polizei, Museum, Rathaus, Schule, Bahnhof, Post, Kino, Waschsalon ═════════
const kR_=kRnd;kRnd=0;                                                    // ohne Fasen wie die übrige Stadt
const PO=HAUS[5],MU=HAUS[7],RA=HAUS[8],SC=HAUS[9],BH=HAUS[26],PT=HAUS[27],KI=HAUS[43],SA=HAUS[46];
const A=bildAtlas(2048),FL=[],F=(n,w,h,f)=>FL.push([n,w,h,f]);
// ── Malhilfen ──
const re=(x,c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},kr=(x,c,a,b,q,s=q)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,q,s,0,0,TAU);x.fill()},
 tx=(x,t,a,b,g,c,m=1e4)=>{x.fillStyle=c;x.font=g+'px "Lilita One",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,a,b,m)},
 li=(x,c,w,...p)=>{x.strokeStyle=c;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()},
 fl=(x,c,...p)=>{x.fillStyle=c;x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.fill()},
 pin=(x,a,b,s,c)=>{kr(x,'#22243c',a,b,s*.62,s);kr(x,'#fff',a,b+s*.2,s*.42,s*.72);for(const q of[-1,1]){kr(x,'#fff',a+q*s*.2,b-s*.5,s*.15);kr(x,'#111',a+q*s*.17,b-s*.5,s*.07)}fl(x,'#ffa21a',[a-s*.13,b-s*.36],[a+s*.13,b-s*.36],[a,b-s*.16]);if(c)re(x,c,a-s*.45,b-s*.12,s*.9,s*.16)};
const schild=(n,w,h,t,bg,fg='#fff',u)=>F(n,w,h,x=>{re(x,'#fff6ea',0,0,w,h);re(x,bg,5,5,w-10,h-10);tx(x,t,w/2,u?h*.37:h*.54,u?h*.44:h*.56,fg,w-22);if(u)tx(x,u,w/2,h*.76,h*.23,fg,w-22)});
const rahmen_=(x,w,h,bg)=>{re(x,'#c9962e',0,0,w,h);re(x,'#f0c85a',5,5,w-10,h-10);re(x,'#8a6420',11,11,w-22,h-22);re(x,bg,15,15,w-30,h-30)};
F('uhr',128,128,x=>{kr(x,'#2a3047',64,64,63);kr(x,'#fff',64,64,56);for(let i=0;i<12;i++)kr(x,'#2a3047',64+sin(i*TAU/12)*46,64-cos(i*TAU/12)*46,3);li(x,'#2a3047',7,[64,64],[64,32]);li(x,'#2a3047',5,[64,64],[96,72]);kr(x,'#e8364f',64,64,5)});
// Polizei
F('fahnd',512,370,(x,w,h)=>{re(x,'#8a5a30',0,0,w,h);re(x,'#d9a66a',12,12,w-24,h-24);tx(x,'FAHNDUNG',w/2,42,42,'#7a1f1f');
 const L=[['FRITZ','Fischklau','#e8364f'],['ROSA','Falschwatscheln','#ff7fb8'],['KLAUS','Klapsen','#2f5fa8'],['DIE SOCKE','flüchtig','#5aa84a'],['BRUNO','Zu laut','#e8b02a'],['???','Sehr klein','#7a4fd0']];
 L.forEach(([n,d,c],i)=>{const a=30+i%3*160,b=72+(i/3|0)*140;re(x,'#fff6e0',a,b,134,130);if(i===3){re(x,'#5aa84a',a+56,b+18,24,48);re(x,'#5aa84a',a+56,b+52,44,20)}else pin(x,a+67,b+44,30,c);tx(x,n,a+67,b+90,22,'#3a2418',126);tx(x,d,a+67,b+113,16,'#7a1f1f',126);kr(x,c,a+67,b+4,7)});
 li(x,'#d8322f',3,[97,76],[257,216],[417,76],[97,216])});
schild('fundb',384,96,'FUNDBÜRO','#8a5a30','#fff','Verloren? Selber schuld.');
schild('watsch',384,150,'BIN AUF PATROUILLE','#2f5fa8','#fff','Bitte nicht selber verhaften. Wm. Watsch');
schild('kaff',320,120,'PAUSENECKE','#6b4526','#ffd23d','Donuts sind Beweismittel!');
F('strich',256,128,x=>{for(let g=0;g<7;g++){const a=14+g%4*62,b=14+(g/4|0)*56;for(let i=0;i<4;i++)li(x,'#5a5566',4,[a+i*9,b],[a+i*9+2,b+36]);if(g<6)li(x,'#5a5566',4,[a-6,b+28],[a+36,b+8])}tx(x,'Tag 1',216,104,22,'#5a5566')});
// Museum
F('gem1',320,240,x=>{rahmen_(x,320,240,'#8fd0f0');re(x,'#eef6fb',15,160,290,65);fl(x,'#fff',[40,165],[110,70],[170,165]);fl(x,'#dfeef8',[150,165],[220,95],[290,165]);pin(x,160,160,44,'#e8364f');kr(x,'#ffc22e',260,55,22);tx(x,'«Der erste Klaps», Öl auf Eis',160,214,18,'#1f3a5a')});
F('gem2',320,240,x=>{rahmen_(x,320,240,'#3a2a50');for(let i=0;i<40;i++)kr(x,'#fff',20+i*71%280,20+i*43%120,1.500);re(x,'#2a5a3a',15,170,290,55);for(let i=0;i<5;i++)pin(x,55+i*52,168-i%2*10,26+i%3*5);tx(x,'«Familie Klaps», 1824',160,212,18,'#fff6ea')});
F('gem3',320,240,x=>{rahmen_(x,320,240,'#e8b86a');kr(x,'#c98f52',160,230,200,70);fl(x,'#ffd23d',[80,190],[240,190],[215,100]);for(const[a,b]of[[150,170],[195,150],[180,175]])kr(x,'#c98a1e',a,b,9);pin(x,70,150,30,'#2f5fa8');tx(x,'«Stillleben mit Käse»',160,214,18,'#3a2418')});
F('taf1',320,230,x=>{rahmen_(x,320,230,'#fff6ea');tx(x,'DIE URZEIT',160,44,30,'#7a1f1f');pin(x,90,130,46);tx(x,'Flossen: 2',225,100,22,'#30241a');tx(x,'Verstand: 0',225,135,22,'#30241a');tx(x,'Fisch: viel',225,170,22,'#30241a');tx(x,'Manches bleibt.',160,200,18,'#30241a')});
F('taf2',320,230,x=>{rahmen_(x,320,230,'#fff6ea');tx(x,'STADTGRÜNDUNG',160,42,28,'#2f5fa8',280);for(const[a,h]of[[45,60],[90,95],[150,70],[205,110],[255,55]]){re(x,'#d98f6a',a,170-h,36,h);fl(x,'#a8452e',[a-5,170-h],[a+18,145-h],[a+41,170-h])}tx(x,'Jemand klapste. Man blieb.',160,196,19,'#30241a',280)});
F('zeit',1024,100,x=>{re(x,'#6b4526',0,0,1024,100);re(x,'#f5e6c0',5,5,1014,90);li(x,'#7a1f1f',5,[30,50],[994,50]);[['Eiszeit','nur Eis'],['1291','erster Fisch'],['1848','erster Klaps'],['1969','erstes WC'],['Gestern','Mittwoch'],['Heute','du']].forEach(([a,b],i)=>{const u=90+i*168;kr(x,'#7a1f1f',u,50,9);tx(x,a,u,27,22,'#30241a');tx(x,b,u,76,19,'#30241a')})});
schild('mushop',384,120,'MUSEUMSSHOP','#7a1f3a','#ffd23d','Alles echt nachgemacht');
schild('nicht',384,96,'BITTE NICHT KLAPSEN','#2f7d5b');
F('plak',256,80,x=>{re(x,'#30241a',0,0,256,80);re(x,'#e8c25a',4,4,248,72);tx(x,'Urzeug',128,27,28,'#30241a');tx(x,'(vermutlich)',128,58,20,'#30241a')});
F('plak2',256,80,x=>{re(x,'#30241a',0,0,256,80);re(x,'#e8c25a',4,4,248,72);tx(x,'Urpinguin Ursli',128,27,28,'#30241a',236);tx(x,'3 Rippen fehlen',128,58,20,'#30241a')});
F('laeufer',160,420,x=>{re(x,'#e8b02a',0,0,160,420);re(x,'#9a2f3a',10,0,140,420);for(let i=0;i<9;i++){fl(x,'#e8b02a',[80,14+i*46],[98,32+i*46],[80,50+i*46],[62,32+i*46])}});
F('postk',200,200,x=>{re(x,'#8a5a30',0,0,200,200);for(let i=0;i<9;i++){const a=8+i%3*64,b=8+(i/3|0)*64;re(x,'#fff',a,b,56,56);re(x,['#8fd0f0','#ffb3c8','#ffd23d','#9ddf9a'][i%4],a+4,b+4,48,48);pin(x,a+28,b+32,16)}});
// Rathaus
[['Hans I.','1848–1849','#e8364f'],['Vreni','die Lange','#2f7d5b'],['Ueli','kurz im Amt','#e8b02a'],['Heidi II.','Fischreform','#7a4fd0']].forEach(([n,d,c],i)=>F('por'+i,200,256,x=>{rahmen_(x,200,256,['#5a3a4a','#2f4a5a','#3a5a3a','#5a4a2a'][i]);pin(x,100,110,62,c);if(i%2)for(const q of[-1,1]){kr(x,'rgba(0,0,0,0)',100,100,1);x.strokeStyle='#e8c25a';x.lineWidth=4;x.beginPath();x.arc(100+q*13,79,11,0,TAU);x.stroke()}else{re(x,'#17171f',70,36,60,12);re(x,'#17171f',80,18,40,26)}re(x,'#f5e6c0',30,190,140,48);tx(x,n,100,204,24,'#30241a');tx(x,d,100,226,16,'#30241a')}));
schild('s1',320,100,'1 ANMELDUNG','#1f3a7a','#fff','Wer da ist');schild('s2',320,100,'2 ABMELDUNG','#1f3a7a','#fff','Wer weg will');schild('s3',320,100,'3 BESCHWERDEN','#8a2f4a','#fff','Geschlossen seit 1987');
F('num',320,200,x=>{re(x,'#2a3047',0,0,320,200);re(x,'#101424',10,10,300,180);tx(x,'JETZT BEDIENT',160,45,30,'#fff');tx(x,'3',160,115,96,'#ff5a3a');tx(x,'Deine Nummer: 847',160,175,24,'#ffd23d')});
F('brett',384,260,x=>{re(x,'#8a5a30',0,0,384,260);re(x,'#4a7a5a',12,12,360,236);[['Hundesteuer','auch für Fische','#fff6ea',30,30],['Vermisst:','1 Socke','#ffd23d',210,40],['Gemeinde-','versammlung','#bfe6f5',50,140],['Schnee','verboten','#ffb3c8',220,145]].forEach(([a,b,c,u,v])=>{re(x,c,u,v,135,88);tx(x,a,u+68,v+32,22,'#30241a',126);tx(x,b,u+68,v+62,22,'#30241a',126);kr(x,'#d8322f',u+68,v+6,6)})});
F('wappen',220,260,x=>{fl(x,'#c9962e',[5,5],[215,5],[215,150],[110,255],[5,150]);fl(x,'#b8322f',[18,18],[202,18],[202,145],[110,238],[18,145]);pin(x,110,110,62);tx(x,'KLAPSWIL',110,34,30,'#fff')});
F('tuch',512,140,x=>{re(x,'#1f5a46',0,0,512,140);re(x,'#e8b02a',6,6,500,4);re(x,'#e8b02a',6,130,500,4);for(let i=0;i<8;i++){const a=30+i*62,b=i%2?78:22;re(x,'#fff',a,b,34,44);for(let j=0;j<4;j++)re(x,'#8f99b3',a+5,b+8+j*9,24,3)}tx(x,'TRAKTANDUM 1: SCHNEE',256,70,26,'#ffd23d')});
schild('sitz_',384,100,'SITZUNGSSAAL','#6b4526','#ffd23d','Bitte leise schnarchen');
// Schule
F('karte',512,340,x=>{re(x,'#8a5a30',0,0,512,340);re(x,'#8fd0f0',12,12,488,316);for(const[a,b,q,s,c]of[[140,110,90,60,'#8fbf5a'],[340,90,70,45,'#e8c25a'],[300,220,120,55,'#8fbf5a'],[90,250,50,40,'#fff'],[430,250,40,55,'#e8c25a']])kr(x,c,a,b,q,s);kr(x,'#d8322f',300,215,9);tx(x,'Klapswil',300,192,26,'#30241a');tx(x,'Bad Klaps',140,105,22,'#30241a');tx(x,'Meer (nass)',420,160,22,'#1f4a7a');tx(x,'Hier: Drachen?',100,300,18,'#30241a');tx(x,'DIE WELT',256,36,32,'#1f3a7a')});
for(let i=0;i<6;i++)F('zei'+i,160,128,x=>{re(x,'#fff',0,0,160,128);const c=['#e8364f','#2f5fa8','#22a86b','#ff7a1a','#7a4fd0','#e8b02a'][i];li(x,'#5aa84a',7,[8,108],[60,104],[110,110],[152,105]);if(i%3===0){pin(x,80,70,34,c);kr(x,'#ffc22e',135,28,16)}else if(i%3===1){li(x,c,5,[40,108],[40,60],[80,30],[120,60],[120,108],[40,108]);li(x,c,5,[70,108],[70,80],[92,80],[92,108])}else{kr(x,c,70,60,36,22);fl(x,c,[100,60],[134,38],[134,82]);kr(x,'#fff',52,54,6);kr(x,'#111',52,54,3)}tx(x,['Mami','Haus','Fisch','Papi','Schule','Znüni'][i],80,120,15,'#30241a')});
F('abc',1024,80,x=>{'ABCDEFGHIJKLMNOP'.split('').forEach((c,i)=>{re(x,['#e8364f','#ffb81c','#2f5fa8','#22a86b'][i%4],i*64+2,4,60,72);tx(x,c,i*64+32,43,50,'#fff')})});
F('stpl',200,220,x=>{re(x,'#fff6ea',0,0,200,220);tx(x,'STUNDENPLAN',100,24,23,'#2f5fa8');[['Mo','Watscheln'],['Di','Klapsen'],['Mi','Fisch'],['Do','Rutschen'],['Fr','Pause']].forEach(([a,b],i)=>{re(x,i%2?'#ffe9b0':'#d9efff',8,46+i*33,184,30);tx(x,a,28,62+i*33,20,'#30241a');tx(x,b,122,62+i*33,20,'#30241a',130)})});
F('teppk',256,256,x=>{kr(x,'#e8364f',128,128,127);kr(x,'#ffb81c',128,128,100);kr(x,'#5aa84a',128,128,72);kr(x,'#4ac8e8',128,128,44);pin(x,128,130,28)});
schild('nib',256,96,'HERR NIBBELS','#22a86b','#fff','Nicht klapsen. Er beisst.');
schild('lese',384,96,'LESEECKE','#7a4fd0','#ffd23d','Psst!');
// Bahnhof
schild('abf',768,88,'ABFAHRT  ·  irgendwann','#ffc22e','#1f2440');
schild('kiosk',512,110,'KIOSK','#b8322f','#fff','Zeitungen von morgen (vielleicht)');
F('heft',768,100,x=>{re(x,'#6b4526',0,0,768,100);['BLETTLI','FLOSSE','FISCH+','KLAPS','SCHNEE','WATSCH','EI & DU','TUTTI'].forEach((t,i)=>{re(x,['#fff','#ffd23d','#8fd8ff','#ff9fc8'][i%4],8+i*95,8,85,84);tx(x,t,50+i*95,28,20,'#30241a',78);pin(x,50+i*95,66,20,'#e8364f')})});
F('schl',384,384,x=>{re(x,'#5a6a8a',0,0,384,384);for(let i=0;i<12;i++){const a=8+i%3*125,b=8+(i/3|0)*94;re(x,i===7?'#1a1d2e':'#c7cedd',a,b,119,88);if(i===7){kr(x,'#7fd0f0',a+58,b+52,34,14);fl(x,'#7fd0f0',[a+85,b+52],[a+108,b+36],[a+108,b+68])}else{re(x,'#8f99b3',a+88,b+38,16,16);tx(x,String(i+1),a+42,b+44,34,'#2a3047')}}});
F('bill',192,256,x=>{re(x,'#2a3047',0,0,192,256);re(x,'#bfe6f5',14,14,164,120);tx(x,'BILLETT',96,40,32,'#1f3a7a');tx(x,'Bitte Fisch',96,80,22,'#30241a');tx(x,'einwerfen',96,106,22,'#30241a');for(let i=0;i<9;i++)kr(x,'#c7cedd',48+i%3*48,158+(i/3|0)*24,10);re(x,'#000',40,228,112,14)});
F('netz',384,260,x=>{re(x,'#fff6ea',0,0,384,260);tx(x,'LINIENNETZ',192,28,30,'#1f3a7a');li(x,'#e8364f',10,[30,90],[140,90],[210,170],[350,170]);li(x,'#2f5fa8',10,[60,220],[140,150],[260,80],[340,60]);for(const[a,b,n]of[[30,90,'Klapswil'],[140,90,'Käsegasse'],[210,170,'Bad Klaps'],[340,60,'Klapsalp'],[60,220,'Nirgendwo'],[350,170,'Ende']]){kr(x,'#fff',a,b,11);kr(x,'#30241a',a,b,6);tx(x,n,clamp(a,50,330),b+28,19,'#30241a')}});
schild('fundk',384,96,'FUNDKOFFER','#22304f','#ffd23d','Bitte Koffer nicht bellen lassen');
for(const[n,bg,a,b]of[['pb0','#2f7d5b','FERIEN','auf der Eisscholle'],['pb1','#2f5fa8','TAUSCHE','Ski gegen Fisch'],['pb2','#e8862a','KÄSE','Rollt seit 1902']])F(n,200,270,x=>{re(x,'#fff6ea',0,0,200,270);re(x,bg,8,8,184,254);tx(x,a,100,45,40,'#fff',176);if(n==='pb2'){kr(x,'#ffd23d',100,140,65);for(const[u,v]of[[80,120],[125,150],[90,170]])kr(x,'#c98a1e',u,v,11)}else{kr(x,'#fff',100,185,70,20);pin(x,100,140,48,'#e8364f')}tx(x,b,100,234,23,'#fff',176)});
// Post
F('fach',512,240,x=>{re(x,'#8a5a30',0,0,512,240);for(let i=0;i<8;i++)for(let j=0;j<4;j++){const a=8+i*63,b=8+j*57;re(x,'#4a2e1a',a,b,57,50);const n=(i*7+j*3)%5;for(let k=0;k<n;k++)re(x,['#fff6ea','#ffd23d','#bfe6f5','#ffb3c8','#fff'][(i+k)%5],a+5+k*7,b+14+k%2*5,12,34-k%2*5);re(x,'#e8c25a',a+15,b+44,26,6)}});
schild('postn',512,100,'POST KLAPSWIL','#ffc22e','#30241a','Wir verlieren persönlich');
F('wart',768,72,x=>{re(x,'#ffc22e',0,0,768,72);for(let i=0;i<14;i++){fl(x,'#30241a',[i*60,0],[i*60+22,0],[i*60+8,14],[i*60-14,14])}tx(x,'BITTE HIER WARTEN. UND WARTEN. UND WARTEN.',384,44,30,'#30241a',740)});
F('pfach',320,240,x=>{re(x,'#c9962e',0,0,320,240);for(let i=0;i<20;i++){const a=8+i%5*62,b=8+(i/5|0)*57;re(x,'#ffd23d',a,b,56,51);re(x,'#30241a',a+12,b+12,32,5);tx(x,String(i+1),a+28,b+35,20,'#30241a')}});
schild('lager',512,100,'PAKETLAGER','#2f5fa8','#fff','Zerbrechlich? Jetzt nicht mehr.');
schild('ex',320,120,'EXPRESS','#d8322f','#fff','nur 3 Wochen');
// Kino
[['#1a2450','DIE FLOSSE','schlägt zurück'],['#7a1f3a','HERING','einer Liebe'],['#1f4a3a','DER KLAPS','aus dem All'],['#5a3a8a','PINGUIN 4','Noch kleiner']].forEach(([bg,a,b],i)=>F('plk'+i,200,290,x=>{re(x,'#e8c25a',0,0,200,290);re(x,bg,8,8,184,274);tx(x,a,100,42,34,'#ffd23d',176);tx(x,b,100,250,24,'#fff',176);if(i===1){kr(x,'#8fd8ff',100,145,62,28);fl(x,'#8fd8ff',[150,145],[185,115],[185,175]);kr(x,'#111',65,138,6);tx(x,'♥',100,95,44,'#ff6f9c')}else{pin(x,100,160,58,['#e8364f','','#7dff5a','#ffc22e'][i]);if(i===2){kr(x,'#7dff5a',150,90,22,9);for(let k=0;k<12;k++)kr(x,'#fff',20+k*47%165,70+k*31%150,2)}}}));
F('menu',512,220,x=>{re(x,'#c9962e',0,0,512,220);re(x,'#1a1d2e',8,8,496,204);tx(x,'SNACKS',256,36,38,'#ffd23d');[['Popcorn salzig','4.–'],['Popcorn Hering','4.50'],['Eiswürfel XL','2.–'],['Luft, gezapft','1.–']].forEach(([a,b],i)=>{tx(x,a,200,80+i*36,26,'#fff');tx(x,b,430,80+i*36,26,'#ffd23d')})});
schild('kass',320,120,'KASSE','#b8322f','#ffd23d','Kinder unter 1 m: auch zahlen');
F('rex',640,110,x=>{re(x,'#1a1030',0,0,640,110);for(let i=0;i<26;i++){kr(x,'#ffe27a',14+i*24.500,11,6);kr(x,'#ffe27a',14+i*24.500,99,6)}tx(x,'KINO REX',320,57,66,'#ff6fd0')});
F('exit',192,72,x=>{re(x,'#1f8f4a',0,0,192,72);tx(x,'AUSGANG',96,38,34,'#fff')});
F('kteppich',512,384,x=>{re(x,'#5a1f34',0,0,512,384);for(let j=0;j<10;j++)for(let i=0;i<13;i++){const a=i*40+(j%2)*20,b=j*40+10;fl(x,'#7a2a44',[a,b-9],[a+9,b],[a,b+9],[a-9,b]);kr(x,'#c9962e',a+20,b+20,2.500)}});
F('lauf',512,128,x=>{re(x,'#c9962e',0,0,512,128);re(x,'#a8242f',0,10,512,108);for(let i=0;i<8;i++)tx(x,'★',32+i*64,66,40,'#e8b02a')});
// Waschsalon
F('socken',512,370,x=>{re(x,'#fff6ea',0,0,512,370);re(x,'#bfe6f5',10,10,492,350);tx(x,'EINZELSOCKEN',256,42,40,'#1f3a7a');tx(x,'Wo ist dein Partner?',256,78,24,'#8a2f4a');for(let j=0;j<3;j++){const b=110+j*85;li(x,'#8a5a30',3,[20,b],[256,b+9],[492,b]);for(let i=0;i<6;i++){const a=44+i*78+j%2*16,c=['#e8364f','#ffb81c','#2f5fa8','#22a86b','#7a4fd0','#ff7fb8','#5a5566'][(i+j*3)%7];re(x,'#e8b02a',a+6,b-3,10,14);re(x,c,a,b+8,22,42);kr(x,c,a+20,b+48,18,11);re(x,'#fff',a,b+14,22,6)}}});
F('preis',320,260,x=>{re(x,'#2a3047',0,0,320,260);tx(x,'PREISE',160,36,38,'#ffd23d');[['Waschen','3.–'],['Trocknen','2.–'],['Falten','selber'],['Socke suchen','zwecklos'],['Pinguin 30°','verboten']].forEach(([a,b],i)=>{tx(x,a,105,86+i*36,24,'#fff',170);tx(x,b,255,86+i*36,24,'#8fd8ff',110)})});
schild('gang',768,100,'WASCHSALON SCHLEUDERGANG','#1f8fa0','#fff','Frisch gewaschen, leicht geschrumpft');
F('aut',192,320,x=>{re(x,'#d8322f',0,0,192,320);re(x,'#bfe6f5',16,50,160,180);tx(x,'PULVER',96,28,32,'#fff');for(let i=0;i<9;i++){const a=28+i%3*50,b=62+(i/3|0)*56;re(x,['#ffd23d','#7a4fd0','#22a86b'][i%3],a,b,36,44);kr(x,'#fff',a+18,b+20,9)}re(x,'#2a3047',40,250,112,40);tx(x,'Fr. 1.–',96,270,26,'#ffd23d')});
F('aut2',192,320,x=>{re(x,'#2f5fa8',0,0,192,320);re(x,'#101424',16,50,160,200);tx(x,'DURST',96,28,32,'#fff');for(let i=0;i<12;i++){const a=28+i%4*38,b=62+(i/4|0)*62;re(x,['#e8364f','#ffc22e','#4ac8e8','#5aa84a'][(i+i/4|0)%4],a,b+8,22,40);re(x,'#fff',a+6,b,10,10)}re(x,'#c7cedd',40,265,112,34)});
F('wfl',512,400,x=>{for(let i=0;i<16;i++)for(let j=0;j<12;j++)re(x,(i+j)%2?'#8fd0e0':'#f3f1ea',i*32,j*33.4,32,34);for(let i=0;i<60;i++)kr(x,'rgba(255,255,255,.7)',i*97%512,i*61%400,3+i%4)});
FL.sort((a,b)=>b[2]-a[2]).forEach(([n,w,h,f])=>A.feld(n,w*.78|0,h*.78|0,x=>{x.scale(.78,.78);f(x,w,h)}));   // verkleinert, damit alles in den Atlas passt

// ── Bauteile (nur innerhalb von raum) ──
const box=(x,y,z,w,h,d,c,ry=0)=>kBox(x,y,z,w,h,d,c,0,ry),fest=(x,y,z,w,h,d,c,ry=0)=>kBox(x,y,z,w,h,d,c,2,ry),ball=(x,y,z,sx,sy,sz,c,ry=0,rz=0)=>kP(max(sx,sy,sz)<.04?'oct':max(sx,sy,sz)<.21?'sph 6 4':'sph 8 6',M4(x,y,z,0,ry,rz,sx,sy,sz),c),stab=(x,y,z,r,h,c,rx=0,rz=0)=>kP('cyl 6 1',M4(x,y,z,rx,0,rz,r,h,r),c);
const plue=(x,y,z,s,ry=0,c='#22243c')=>{const a=sin(ry),b=cos(ry);ball(x,y+s,z,s*.7,s,s*.65,c,ry);ball(x+a*s*.25,y+s*.85,z+b*s*.25,s*.5,s*.75,s*.45,'#fff',ry);kP('cyl 6 0',M4(x+a*s*.6,y+s*1.450,z+b*s*.6,PI/2,ry,0,s*.14,s*.4,s*.14),'#ffa21a');for(const q of[-1,1])ball(x+a*s*.55+b*q*s*.22,y+s*1.650,z+b*s*.55-a*q*s*.22,s*.09,s*.09,s*.09,'#111')};
const bank=(x,z,w,f,ry=0,c='#8a5a30')=>{const y=mY(f),m=(a,b,e,u,v,d,k)=>kP('box',M4(x,y,z,0,ry,0).multiply(M4(a,b,e,0,0,0,u,v,d)),k);m(0,.34,0,w,.1,.55,c);m(0,.55,-.27,w,.4,.07,c);for(const s of[-1,1])m(s*(w/2-.12),0,0,.1,.34,.5,'#3a3346');if(!kS){const[X,Z]=kW(x,z);addS({t:0,x:X,z:Z,hx:w/2,hz:.3,y0:fr.y+y,y1:fr.y+y+.46,c:cos(fr.w+ry),s:sin(fr.w+ry),th:1})}};
const kordel=(P_,f,c='#b8322f')=>{const y=mY(f);P_.forEach(([x,z],i)=>{kCyl(x,y,z,.05,.95,'#e8b02a',8,1,0);kP('cyl 8 1',M4(x,y,z,0,0,0,.16,.05,.16),'#c9962e');ball(x,y+.99,z,.08,.08,.08,'#ffd23d');if(i){const[a,b]=P_[i-1],l=hypot(x-a,z-b);box((x+a)/2,y+.8,(z+b)/2,.05,.05,l,c,atan2(x-a,z-b))}})};
const paket=(x,y,z,s,i=0,ry=0)=>{box(x,y,z,s*1.300,s,s,['#c98f52','#dcae72','#b57c45'][i%3],ry);box(x,y+s,z,s*.18,.015,s*1.010,'#f0d9a8',ry)};
const koffer=(x,y,z,c,ry=0,s=1)=>{box(x,y,z,.7*s,.45*s,.3*s,c,ry);box(x,y+.45*s,z,.24*s,.07*s,.08*s,'#3a2a24',ry);box(x,y+.2*s,z,.71*s,.05*s,.31*s,'#f0d9a8',ry)};
const kasten=(x,y,z,s=1)=>{kCyl(x,y,z,.3*s,.4*s,'#e0b476',10,1.150,0);for(let i=0;i<4;i++)ball(x+cos(i*1.600)*.13*s,y+.42*s,z+sin(i*1.600)*.13*s,.17*s,.1*s,.17*s,['#e8364f','#fff','#2f5fa8','#ffb81c'][i])};
// Bilder an die vier Wände: hinten, vorn (bei der Tür), links, rechts
const BH_=(h,f,n,x,y,w,hh)=>A.bild(h,f,n,x,y,-h.t/2+.32,0,w,hh),VO=(h,f,n,x,y,w,hh)=>A.bild(h,f,n,x,y,h.t/2-.32,PI,w,hh),LI=(h,f,n,z,y,w,hh)=>A.bild(h,f,n,-h.b/2+.32,y,z,PI/2,w,hh),RE=(h,f,n,z,y,w,hh)=>A.bild(h,f,n,h.b/2-.32,y,z,-PI/2,w,hh);
Object.assign(LBT,{amtfahnd:'Fahndungswand studieren',amtskel:'Rippen zählen',amtnum:'Nummer ziehen',amthams:'Herrn Nibbels füttern',amtbill:'Billett lösen',amtstemp:'Stempeln',amtkino:'Billett kaufen',amtsock:'Sockenpartner suchen'});
Object.assign(DTU,{
 amtfahnd:()=>{SFX.klick();toast(pick(['Fritz sieht aus wie du. Zufall.','Belohnung: ein halbes Gipfeli.','Die Socke wurde zuletzt im Waschsalon gesehen.','Gesucht: jemand sehr Kleines. Hm.']))},
 amtskel:d=>{SFX.klick();puff(d.x,d.y+1.200,d.z,14,1.500,2);toast(pick(['Eins, zwei, viele.','Ursli klappert beleidigt.','Er hat auch mal klein angefangen. Und so aufgehört.']))},
 amtnum:()=>{SFX.piep();toast('Nummer '+(848+floor(Math.random()*90))+'. Jetzt bedient: 3.')},
 amthams:d=>{SFX.eat();hearts(d.x,d.y+1.300,d.z,6);toast(pick(['Herr Nibbels nimmt an.','Herr Nibbels versteckt es für später.','Herr Nibbels mustert dich streng.']))},
 amtbill:()=>{SFX.piep();toast(pick(['Kein Wechselfisch.','Billett nach Nirgendwo, einfach.','Bitte Fisch glatt streichen und erneut einwerfen.']))},
 amtstemp:d=>{SFX.dumpf();puff(d.x,d.y+1.100,d.z,8,1,1);toast(pick(['EXPRESS. Auf deine Flosse.','ZERBRECHLICH. Jetzt bist du vorsichtig.','BEZAHLT. Womit auch immer.']))},
 amtkino:()=>{SFX.piep();toast(pick(['Reihe 1. Nackenstarre inklusive.','Ein Billett, Pinguintarif: 1 Fisch.','Der Film läuft schon. Seit Dienstag.']))},
 amtsock:()=>{SFX.plopp();toast(pick(['Links gefunden. Rechts bleibt verschollen.','Fast! Andere Farbe.','Du findest einen Handschuh. Auch einzeln.']))}});

// ═════ Polizeiposten (x ±5.7, z ±5.2; Zelle hinten rechts) ═════
raum(PO,0,y=>{const h=PO;
 // Büro Watsch
 M_.teppich(h,-3.500,-3.200,3.200,2.200,'#2f5fa8');fest(-3.600,y,-3,1.900,.78,.85,'#8a5a30');box(-3.600,y+.78,-3,2,.05,.95,'#c98f52');M_.stuhl(h,-3.600,-3.800,0,0,'#2f5fa8');
 box(-4.200,y+.83,-3,.34,.1,.44,'#fff');box(-3.750,y+.83,-2.850,.3,.02,.4,'#f3e9c8',.3);kCyl(-3,y+.83,-3.200,.03,.4,'#22222a',6,1,0);kP('dom 14',M4(-3,y+1.200,-3.200,0,0,0,.18,.14,.18),'#2f7d5b');kP('cyl 8 1',M4(-3.200,y+.83,-2.700,0,0,0,.08,.14,.08),'#fff');box(-2.850,y+.83,-2.800,.22,.14,.16,'#22222a');
 for(let i=0;i<2;i++){const x=-5.350+i*.75;fest(x,y,-4.900,.7,1.500,.6,'#8f99b3');for(let j=0;j<3;j++){box(x,y+.15+j*.45,-4.590,.62,.38,.03,'#a9b3c9');box(x,y+.38+j*.45,-4.560,.2,.05,.03,'#5a5566')}}
 box(-5.350,y+1.500,-4.900,.5,.25,.4,'#f3e9c8');box(-4.600,y+1.500,-4.900,.4,.4,.4,'#c98f52');
 // Theke: Blaulicht, Glocke, Akten
 kCyl(-4.400,y+1.080,-1.200,.14,.18,'#2a3047',10,1,0);ball(-4.400,y+1.310,-1.200,.13,.14,.13,hdr(.4,.9,3));ball(-2.300,y+1.110,-1.100,.11,.07,.11,'#e8b02a');for(let i=0;i<4;i++)box(-3.300,y+1.080+i*.05,-1.250,.5,.05,.35,i%2?'#fff':'#dfe6ee',i*.2);
 // Fundbüro, linke Wand
 for(const s of[.35,3.650])box(-5.450,y,s,.45,1.500,.07,'#6b4526');for(let i=0;i<3;i++)box(-5.450,y+.12+i*.62,2,.45,.06,3.300,'#8a5a30');if(!kS){const[X,Z]=kW(-5.450,2);addS({t:0,x:X,z:Z,hx:.24,hz:1.700,y0:fr.y+y,y1:fr.y+y+1.450,c:fr.c,s:fr.s,th:1})}
 ball(-5.450,y+.32,.8,.2,.16,.24,'#ffd23d');ball(-5.350,y+.54,.95,.11,.11,.11,'#ffd23d');box(-5.450,y+.18,1.500,.3,.32,.42,'#b8322f');kasten(-5.450,y+.18,2.300,.8);koffer(-5.450,y+.18,3.100,'#2f5fa8',PI/2);
 plue(-5.450,y+.8,.75,.18,PI/2);ball(-5.450,y+.93,1.500,.22,.13,.22,'#5aa84a');box(-5.450,y+.8,2.100,.2,.35,.16,'#5a5566');box(-5.450,y+.8,2.450,.2,.35,.16,'#5a5566');kP('tor 16 .2',M4(-5.450,y+.86,3.100,0,0,0,.2),'#e8364f');
 for(let i=0;i<3;i++){stab(-5.450,y+1.460,1+i*.5,.04,.55,['#2f7d5b','#7a4fd0','#e8364f'][i],PI/2-.1,0)}
 // Wartebank und Schirmständer
 bank(3.500,4.850,2.400,0,PI);kCyl(5.350,y,4.850,.2,.55,'#5a5566',10,1,0);for(let i=0;i<3;i++)stab(5.250+i*.09,y+.2,4.850,.025,.8,['#e8364f','#ffc22e','#2f5fa8'][i],0,.12-i*.12);
 // Pausenecke mit Kaffee und Donuts
 fest(5.350,y,1.400,.65,.9,2.200,'#a9733f');box(5.350,y+.9,1.400,.72,.06,2.300,'#fff6ea');box(5.420,y+.96,.7,.45,.6,.5,'#22222a');box(5.170,y+1.200,.7,.05,.1,.3,hdr(2,.5,.3));kP('cyl 10 1',M4(5.130,y+.96,.7,0,0,0,.09,.14,.09),'#fff');
 box(5.350,y+.96,1.700,.5,.07,.75,'#ff9fc8');for(let i=0;i<6;i++)kP('tor 10 .40',M4(5.250+(i%2)*.22,y+1.070,1.450+(i>>1)*.25,0,0,0,.08),['#c9822e','#ff7fb8','#6b4526'][i%3]);
 kCyl(3.900,y,2,.07,1,'#5a5566',8,1,0);kCyl(3.900,y+1,2,.42,.05,'#fff6ea',14,1,0);if(!kS){const[X,Z]=kW(3.900,2);addS({t:1,x:X,z:Z,r:.3,y0:fr.y+y,y1:fr.y+y+1.050,th:1})}kP('cyl 8 1',M4(3.800,y+1.050,2,0,0,0,.07,.13,.07),'#2f5fa8');kP('tor 10 .40',M4(4.020,y+1.080,2.080,0,0,0,.08),'#ff7fb8');
 M_.pflanze(h,-5.100,4.600);M_.pflanze(h,.5,-4.700);
 dg(h,'amtfahnd',4.200,-.2)});
A.bild(PO,0,'fahnd',4.200,1.720,-.72,0,2.750,2);A.bild(PO,0,'watsch',-3.300,.62,-.81,0,1.600,.62);
LI(PO,0,'fundb',1.700,2.550,1.800,.45);RE(PO,0,'kaff',1.650,2.550,1.700,.64);BH_(PO,0,'strich',2.200,1.700,1.400,.7);VO(PO,0,'uhr',-2,2.300,.6,.6);BH_(PO,0,'uhr',1.900,2.750,.5,.5);
inH(PO,-1.300,-3.600,0,0,'r','essen',{art:'pol'});

// ═════ Ortsmuseum (x ±7.2, z ±5.2; Urflosse in der Mitte) ═════
raum(MU,0,y=>{const h=MU;
 kordel([[-.9,-.3],[-1.750,-1.200],[-1.750,-2.800],[-.9,-3.700],[.9,-3.700],[1.750,-2.800],[1.750,-1.200],[.9,-.3]],0);
 // Vitrinen: Rahmen um die Ausstellungsstücke
 for(const[x,z]of[[-5,-3],[5,-3],[-5,.6],[5,.6]]){for(const a of[-.62,.62])for(const b of[-.62,.62])box(x+a,y+.7,z+b,.05,.9,.05,'#c9962e');for(const s of[-.62,.62]){box(x,y+1.580,z+s,1.290,.05,.05,'#c9962e');box(x+s,y+1.580,z,.05,.05,1.290,'#c9962e')}box(x,y+.7,z,1,.06,1,'#8a2f4a')}
 // Skelett des Urpinguins
 const K='#efe6cf',X=-2.900,Z=1.900,b=y+.45;fest(X,y,Z,1.700,.45,1.300,'#6b4526');box(X,y+.45,Z,1.800,.05,1.400,'#c98f52');
 for(const s of[-1,1]){stab(X+s*.22,b,Z,.05,.55,K,0,s*.12);box(X+s*.26,b+.03,Z+.14,.2,.05,.38,K);for(let i=0;i<3;i++)stab(X+s*.26-.07+i*.07,b+.07,Z+.28,.018,.18,K,PI/2);stab(X+s*.36,b+1.300,Z,.04,.5,K,0,s*2.600);stab(X+s*.62,b+.9,Z,.03,.42,K,0,s*2.900)}
 stab(X,b+.5,Z-.05,.06,1,K,.05);box(X,b+.52,Z,.45,.14,.18,K);for(let i=0;i<4;i++)kP('tor 16 .2',M4(X,b+.82+i*.17,Z+.02,0,0,0,.32-i*.035,.16,.22-i*.02),K);
 ball(X,b+1.720,Z,.24,.22,.24,K);for(const s of[-1,1])ball(X+s*.09,b+1.750,Z+.2,.06,.07,.05,'#30241a');kP('cyl 6 0',M4(X,b+1.660,Z+.18,PI/2+.15,0,0,.08,.55,.06),K);
 // Steinzeit-Diorama: Eisscholle, Feuer, kleine Vorfahren
 fest(2.900,y,2.100,1.700,.35,1.400,'#bfe6f5');box(2.900,y+.35,2.100,1.600,.06,1.300,'#fff');plue(2.400,y+.41,1.900,.22,.5);plue(3.350,y+.41,1.800,.28,-.6,'#6b4526');plue(3.200,y+.41,2.450,.17,PI+.6);
 for(let i=0;i<4;i++)stab(2.800,y+.45,2.250,.03,.4,'#6b4526',PI/2,i*.8);kP('cyl 8 0',M4(2.800,y+.45,2.250,0,0,0,.13,.3,.13),hdr(2.600,1,.2));
 // Museumsshop vorne links
 fest(-4.900,y,3.400,2.300,.95,.65,'#7a1f3a');box(-4.900,y+.95,3.400,2.450,.07,.8,'#fff6ea');plue(-5.700,y+1.020,3.400,.17,PI);plue(-5.250,y+1.020,3.400,.13,PI,'#b8322f');box(-4.200,y+1.020,3.400,.4,.3,.3,'#8f99b3');
 for(let i=0;i<2;i++){box(-5,y+.55+i*.55,5,2.400,.05,.34,'#8a5a30');for(let j=0;j<4;j++)plue(-5.900+j*.62,y+.6+i*.55,5,.13+.03*(j%2),PI,['#22243c','#2f5fa8','#7a4fd0','#b8322f','#2f7d5b'][(i+j)%5])}for(const s of[-6.200,-3.800])box(s,y,5,.06,1.500,.34,'#8a5a30');if(!kS){const[x,z]=kW(-5,5);addS({t:0,x,z,hx:1.250,hz:.2,y0:fr.y+y,y1:fr.y+y+1.500,c:fr.c,s:fr.s,th:1})}
 kCyl(-3.200,y,3.700,.04,1.500,'#5a5566',6,1,0);kP('cyl 10 1',M4(-3.200,y,3.700,0,0,0,.25,.05,.25),'#3a3346');for(let i=0;i<8;i++){const a=i*PI/2+(i>3?.7:0);box(-3.200+sin(a)*.17,y+.75+(i>3)*.4,3.700+cos(a)*.17,.24,.32,.02,['#8fd0f0','#ffb3c8','#ffd23d','#9ddf9a'][i%4],a)}
 M_.pflanze(h,-6.600,-4.500);M_.pflanze(h,6.600,-4.500);bank(6.550,-1.300,2,0,-PI/2);
 dg(h,'amtskel',-2.900,3.100)});
for(const[n,x]of[['gem1',-3.600],['gem2',0],['gem3',3.600]])BH_(MU,0,n,x,1.850,1.950,1.460);
LI(MU,0,'taf1',-1.640,1.800,1.700,1.220);LI(MU,0,'taf2',1.640,1.800,1.700,1.220);RE(MU,0,'postk',1.640,1.800,1.200,1.200);RE(MU,0,'gem3',-1.640,1.800,1.800,1.350);
RE(MU,0,'zeit',0,2.800,8.200,.8);VO(MU,0,'mushop',-3.200,2.550,2,.62);VO(MU,0,'nicht',3.500,2.750,2.400,.6);
for(const[x,z]of[[-5,-3],[5,-3],[-5,.6],[5,.6]])A.bild(MU,0,'plak',x,.45,z+.68,0,.9,.28);A.bild(MU,0,'plak2',-2.900,.25,2.580,0,1.100,.34);A.boden(MU,0,'laeufer',0,1.900,0,1.500,4.200,.04);
inH(MU,-4.900,4.150,0,PI,'r','markt');

// ═════ Rathaus unten: Schalterhalle (x ±8.2, z ±6.2; Treppe links) ═════
raum(RA,0,y=>{const h=RA;
 // Schalterscheiben auf der Theke
 for(const x of[-1.350,.95,3.350]){box(x,y+1.080,-3.900,.07,1,.12,'#c9962e')}box(1,y+2.080,-3.900,4.780,.08,.14,'#c9962e');for(const x of[-.4,2.400]){box(x,y+1.080,-3.700,.45,.04,.3,'#2f5fa8');box(x-.6,y+1.080,-3.850,.3,.18,.24,'#22222a');kCyl(x+.55,y+1.080,-3.800,.07,.12,'#b8322f',8,1,0)}
 // Schalter 3: geschlossen
 fest(-4.500,y,-3.900,2.300,1,.7,'#6b4526');box(-4.500,y+1,-3.900,2.450,.08,.85,'#fff6ea');box(-4.500,y+1.080,-3.900,2.200,.55,.06,'#8a5a30');for(let i=0;i<5;i++)box(-5.300,y+1.080+i*.09,-3.550,.45,.08,.3,i%2?'#fff':'#e6d9b0',i*.15);
 // Aktenschränke hinten links
 for(let i=0;i<3;i++){const x=-7.500+i*.75;fest(x,y,-5.850,.7,1,.6,'#8f99b3');for(let j=0;j<2;j++)box(x,y+.12+j*.44,-5.540,.6,.36,.03,'#a9b3c9')}
 // Nummernautomat
 kCyl(-2.200,y,2.800,.06,1.100,'#5a5566',8,1,0);kP('cyl 10 1',M4(-2.200,y,2.800,0,0,0,.3,.05,.3),'#3a3346');fest(-2.200,y+1.100,2.800,.45,.45,.34,'#d8322f');box(-2.200,y+1.220,2.980,.16,.2,.02,'#fff');
 // Wartebänke mit Blick zum Schalter
 for(const z of[-.3,1.700])bank(-4,z,2.600,0,PI,'#a9733f');koffer(-2.400,y,.1,'#2f7d5b',.4,.8);
 // Absperrkordel
 kordel([[-1.200,-2.300],[.1,-2.300],[1.400,-2.300]],0);
 // Stempeltisch rechts, Fahne, Pflanzen
 M_.tisch(h,5.800,-3.400,0,1.400,.8,0);for(let i=0;i<3;i++)kCyl(5.400+i*.35,y+.8,-3.400,.08,.2,['#b8322f','#2f5fa8','#2f7d5b'][i],8,1,0);
 for(const x of[-5.900,7.900]){const z=x<0?-5:-2.600;kCyl(x,y,z,.04,2.600,'#c9962e',6,1,0);kP('cyl 10 1',M4(x,y,z,0,0,0,.25,.08,.25),'#5a5566');box(x-.32*Math.sign(x),y+1.800,z,.6,.7,.03,'#b8322f');box(x-.32*Math.sign(x),y+2.050,z,.36,.14,.05,'#fff')}
 M_.pflanze(h,-3,-5.600);M_.pflanze(h,7.600,-5.600);M_.pflanze(h,-5.500,5.500);
 dg(h,'amtnum',-2.200,3.400)});
for(const[n,x]of[['s1',-.25],['s2',2.200]])A.bild(RA,0,n,x,2.450,-3.800,0,1.600,.5);A.bild(RA,0,'s3',-4.500,1.400,-3.860,0,1.500,.47);
BH_(RA,0,'num',-1.640,2.300,1.500,.94);BH_(RA,0,'por0',1.640,2.350,1.100,1.400);BH_(RA,0,'por1',4.900,2.250,1.150,1.470);BH_(RA,0,'por2',-4.900,2.250,1.150,1.470);RE(RA,0,'por3',-1.950,1.900,1.150,1.470);RE(RA,0,'por0',1.950,1.900,1.150,1.470);
VO(RA,0,'brett',4.900,1.800,1.900,1.290);VO(RA,0,'wappen',-4.900,1.950,1.200,1.420);VO(RA,0,'uhr',2,2.400,.7,.7);
inH(RA,-4.500,-4.800,0,0,'r','lese');

// ═════ Rathaus oben: Sitzungssaal ═════
raum(RA,1,y=>{const h=RA;
 M_.teppich(h,1.500,-1,8,4.600,'#2f5f4a',1);
 for(const x of[.4,1.600,2.800,3.800]){M_.stuhl(h,x,-2.300,1,0,'#8a2f4a');M_.stuhl(h,x,.3,1,PI,'#8a2f4a')}
 kCyl(1.200,y+.8,-1,.09,.2,'#e8b02a',8,1,0);kP('cyl 8 1',M4(3.200,y+.8,-.9,0,0,0,.1,.3,.1),'#bfe6f5');box(.3,y+.8,-1,.35,.06,.2,'#8a5a30');
 // Rednerpult
 fest(-2.700,y,-1,.6,1.100,.9,'#6b4526');box(-2.680,y+1.100,-1,.75,.07,1,'#c98f52',0);stab(-2.500,y+1.170,-.75,.015,.3,'#22222a');ball(-2.500,y+1.480,-.75,.06,.06,.06,'#22222a');
 // Bücherwand hinten
 for(const x of[-4.900,-1.640,1.640,4.900])M_.regal(h,x,-5.950,1.900,0,1,['#8a2f4a','#1f5a46','#22406e','#c9962e'],4);
 // Publikum
 for(const z of[2.400,3.600])for(const x of[-4.600,-3.600,-2.600,3.800,4.800,5.800])M_.stuhl(h,x,z,1,PI,'#c98f52');
 // Kaffeewagen rechts
 fest(7.600,y,-1,.6,.85,1.700,'#a9733f');box(7.600,y+.85,-1,.66,.05,1.800,'#fff6ea');kCyl(7.600,y+.9,-1.500,.16,.35,'#c7cedd',10,.8,0);for(let i=0;i<4;i++)kP('cyl 8 1',M4(7.500,y+.9,-1.050+i*.22,0,0,0,.07,.11,.07),'#fff');kP('cyl 14 1',M4(7.600,y+.9,-.35,0,0,0,.24,.04,.24),'#e8b02a');for(let i=0;i<5;i++)ball(7.600+sin(i*1.250)*.12,y+.97,-.35+cos(i*1.250)*.12,.08,.04,.08,'#e0a858');
 M_.pflanze(h,7.600,4,1);M_.pflanze(h,-5.500,-4.700,1);M_.pflanze(h,7.600,-5.500,1)});
A.boden(RA,1,'tuch',2,-1,0,4.700,1.300,.815);RE(RA,1,'wappen',-1.970,1.950,1.400,1.650);RE(RA,1,'por2',1.970,1.900,1.150,1.470);VO(RA,1,'sitz_',-3.300,2.750,2.400,.62);VO(RA,1,'por1',-4.900,1.750,1,1.280);VO(RA,1,'por3',4.900,1.750,1,1.280);BH_(RA,1,'uhr',0,2.800,.6,.6);
inH(RA,.4,-2.300,1,0,'r','sitz');inH(RA,2.800,.3,1,PI,'r','sitz');

// ═════ Schule (x ±8.2, z ±6.2) ═════
raum(SC,0,y=>{const h=SC;
 // zwei Pulte mehr und Schulzeug
 for(const z of[-.6,1.600]){box(4,.75,z,1.500,.08,.7,'#c98f52');if(!kS){const[X,Z]=kW(4,z);addS({t:0,x:X,z:Z,hx:.75,hz:.35,y0:fr.y+y,y1:fr.y+y+.7,c:fr.c,s:fr.s,th:1})}for(const s of[-.65,.65])box(4+s,y,z,.07,.62,.6,'#8a5a30');M_.stuhl(h,4,z+.7,0,PI,'#2f5fa8',.19)}
 let i=0;for(const x of[-5,-2,1,4])for(const z of[-.6,1.600]){box(x-.3,.83,z,.34,.03,.26,['#e8364f','#ffb81c','#22a86b','#fff'][i%4],i*.4-.6);if(i%3===0)ball(x+.4,.9,z,.08,.08,.08,'#d8322f');else box(x+.3,.83,z+.05,.3,.03,.04,'#ffc22e',i);box(x+(i%2?.95:-.95),y,z+.5,.26,.34,.34,['#e8364f','#2f5fa8','#22a86b'][i%3],i*.3);i++}
 // Globus und Äpfel auf dem Lehrerpult
 kCyl(-2.300,y+1.080,-3.900,.1,.12,'#8a5a30',8,1,0);kP('sph 12 8',M4(-2.300,y+1.420,-3.900,0,0,.3,.24),'#2f7fd8');ball(-2.300,y+1.470,-3.720,.12,.09,.08,'#5aa84a');ball(-.8,y+1.160,-3.900,.09,.09,.09,'#d8322f');
 // Tierkäfig hinten links
 fest(-6.900,y,-5.450,1.500,.7,.9,'#8a5a30');box(-6.900,y+.7,-5.450,1.300,.07,.75,'#2f7d5b');for(let k=0;k<9;k++)for(const s of[-.36,.36])stab(-7.520+k*.155,y+.77,-5.450+s,.012,.65,'#c7cedd');for(let k=1;k<4;k++)for(const s of[-.62,.62])stab(-6.900+s,y+.77,-5.810+k*.18,.012,.65,'#c7cedd');box(-6.900,y+1.420,-5.450,1.300,.05,.76,'#2f7d5b');box(-6.900,y+.77,-5.450,1.220,.05,.66,'#e8c88a');
 ball(-6.950,y+.98,-5.400,.19,.17,.16,'#e8a03a');ball(-6.950,y+1.170,-5.320,.12,.11,.1,'#fff0d8');for(const s of[-1,1]){ball(-6.950+s*.09,y+1.270,-5.330,.05,.06,.03,'#e8a03a');ball(-6.950+s*.045,y+1.200,-5.220,.018,.018,.018,'#111')}kP('tor 16 .2',M4(-6.450,y+1.030,-5.500,0,0,PI/2,.2,.2,.2),'#e8364f');
 // Bastelecke vorne links
 M_.teppich(h,-6,3.500,3,2.400,'#d98a1a');fest(-6,y,3.500,1.900,.48,1.100,'#ffb81c');for(const[x,z]of[[-6.500,2.650],[-5.400,2.650],[-6.500,4.350],[-5.400,4.350]])kCyl(x,y,z,.22,.3,'#2f5fa8',10,1,0);
 for(let k=0;k<6;k++){box(-6.700+k*.3,y+.48+k*.002,3.350+(k%2)*.3,.3,.015,.4,['#fff','#ff9ecb','#7fd0f0','#9ddf9a','#ffd23d','#fff'][k],k*.7);kCyl(-6.500+k*.18,y+.48,3.800,.06,.12,['#e8364f','#ffb81c','#2f5fa8','#22a86b','#7a4fd0','#fff'][k],8,1,0)}
 fest(-7.800,y,3.500,.4,.9,1.800,'#8a5a30');for(let k=0;k<4;k++){kCyl(-7.800,y+.9,2.900+k*.4,.1,.22,'#c7cedd',8,1,0);stab(-7.800,y+1.100,2.900+k*.4,.015,.3,['#e8364f','#2f5fa8','#22a86b','#ffb81c'][k],0,.2)}
 // Garderobe rechts der Tür
 for(const[x,n]of[[1.950,3],[4.900,5]]){const w=n*.38;box(x,y+1.500,6.150,w,.1,.08,'#8a5a30');for(let k=0;k<n;k++){const u=x-w/2+.19+k*.38,c=['#e8364f','#2f5fa8','#ffb81c','#22a86b','#7a4fd0'][(k+n)%5];box(u,y+1.430,6.080,.05,.07,.1,'#c7cedd');box(u,y+.82,6.060,.3,.62,.14,c);ball(u,y+1.470,6.060,.13,.09,.09,mixc(c,'#000',.25));ball(u-.08,y+.08,5.650,.07,.08,.14,'#6b4526');ball(u+.08,y+.08,5.650,.07,.08,.14,'#6b4526')}bank(x,5.980,w,0,PI,'#c98f52')}
 // Leseecke rechts
 M_.teppich(h,6.300,2.700,2.800,2.600,'#7a4fd0');for(const[x,z,c]of[[5.600,2.100,'#e8364f'],[6.800,2.500,'#22a86b'],[5.900,3.500,'#ffb81c']]){ball(x,y+.18,z,.48,.24,.48,c);ball(x,y+.3,z,.3,.14,.3,mixc(c,'#fff',.25))}
 fest(7.950,y,2.700,.4,.9,2.200,'#8a5a30');for(let k=0;k<12;k++)for(let j=0;j<2;j++)box(7.730,y+.08+j*.42,1.750+k*.17,.04,.3+.04*((k+j)%2),.13,['#e8364f','#ffb81c','#2f5fa8','#22a86b','#7a4fd0'][(k+j*2)%5]);ball(7.900,y+1.030,2,.16,.13,.16,'#ff7fb8');plue(7.900,y+.9,3.300,.17,-PI/2);
 M_.pflanze(h,-7.600,-1.800);
 dg(h,'amthams',-6.900,-4.500)});
LI(SC,0,'karte',-1.970,1.900,2.500,1.660);
for(let i=0;i<6;i++)LI(SC,0,'zei'+i,1.050+(i%3)*.9,2.200-(i/3|0)*.72,.78,.62);
for(let i=0;i<3;i++)VO(SC,0,'zei'+(i*2),-4.900+(i-1)*.62,1.900-(i%2)*.15,.55,.44);
VO(SC,0,'abc',-4.200,2.750,6.400,.5);VO(SC,0,'zei1',-1.900,1.750,.9,.72);RE(SC,0,'lese',2.600,2.650,1.800,.45);BH_(SC,0,'stpl',2.150,2,.9,.99);VO(SC,0,'uhr',1.950,2.400,.6,.6);
A.bild(SC,0,'nib',-6.900,.4,-4.970,0,1,.38);A.boden(SC,0,'teppk',6.300,2.700,0,2,2,.05);
inH(SC,6.800,2.500,0,-PI/2,'k','sitz');

// ═════ Bahnhof (x ±12.7, z ±5.2) ═════
raum(BH,0,y=>{const h=BH;
 // Wartesaal: Bankreihen Rücken an Rücken
 for(const x of[-8,-4.800,-1.600])bank(x,-1.300,2.400,0,0);for(const x of[-8,-4.800])bank(x,3.200,2.400,0,PI);
 koffer(-6.400,y,1,'#b8322f',.3);koffer(-3.200,y,-1.200,'#2f7d5b',-.4,.8);koffer(-9.600,y,3.200,'#e8b02a',1.200);
 for(const x of[-6.400,-3.200]){kCyl(x,y,-1.350,.22,.75,'#2f7d5b',10,1,0);kP('tor 16 .2',M4(x,y+.76,-1.350,0,0,0,.2),'#3a3346')}
 // Schliessfächer links
 for(const z of[-1.640,1.640]){fest(-12.450,y,z,.55,1.900,1.940,'#5a6a8a');box(-12.450,y+1.900,z,.62,.08,2,'#3a3346')}koffer(-12.350,y+1.980,-1.900,'#7a4fd0',PI/2);kasten(-12.350,y+1.980,2,.9);
 // Billettautomat
 fest(2.350,y,4.800,.9,1.850,.55,'#ffc22e');box(2.350,y+1.850,4.800,1,.12,.62,'#b8322f');box(2.350,y+.45,4.500,.6,.06,.1,'#3a3346');
 // Kiosk: Vordach, Süssigkeiten, Zeitungen
 for(let i=0;i<14;i++)kP('box',M4(1.750+i*.5,y+2.350,-1.350,.3,0,0,.5,.07,.8),i%2?'#fff':'#b8322f');for(const x of[1.550,8.450])stab(x,y+1.080,-1.200,.04,1.300,'#8a5a30');
 for(let i=0;i<4;i++){const x=2.200+i*.45;kCyl(x,y+1.080,-1.350,.14,.3,'#cfe3ee',10,1,0);for(let j=0;j<3;j++)ball(x+(j-1)*.07,y+1.420,-1.350,.07,.07,.07,['#e8364f','#ffb81c','#22a86b','#ff7fb8'][(i+j)%4])}for(let i=0;i<5;i++)box(4.800+i*.03,y+1.080+i*.04,-1.300,.5,.04,.35,i%2?'#fff':'#e6e0d0');ball(8,y+1.200,-1.350,.16,.13,.16,'#e8b23a');
 // Fundkoffer und Gepäckwagen rechts
 [[10.300,0,-4.700,'#b8322f',0],[11.200,0,-4.600,'#2f5fa8',.2],[12,0,-4.400,'#6b4526',1.500],[10.600,.45,-4.700,'#2f7d5b',-.15],[11.400,.45,-4.600,'#e8b02a',.1],[11,.9,-4.650,'#7a4fd0',.3],[9.600,0,-4.800,'#5a5566',0]].forEach(([x,a,z,c,r])=>koffer(x,y+a,z,c,r,1.100));
 if(!kS){const[X,Z]=kW(10.900,-4.650);addS({t:0,x:X,z:Z,hx:1.700,hz:.4,y0:fr.y+y,y1:fr.y+y+1,c:fr.c,s:fr.s,th:1})}
 fest(9.600,y+.22,.6,1.700,.1,.9,'#8f99b3');for(const a of[-.7,.7])for(const b of[-.4,.4])kP('cyl 10 1',M4(9.600+a,y+.12,.6+b,PI/2,0,0,.12,.08,.12),'#22222a');stab(8.800,y+.3,.6,.04,.9,'#c7cedd');box(8.800,y+1.180,.6,.06,.06,.8,'#22222a');koffer(9.300,y+.32,.6,'#e8364f',.1);koffer(10.100,y+.32,.55,'#2f5fa8',-.2);koffer(9.700,y+.77,.6,'#c98f52',.4,.8);
 // Uhr am Pfosten, Blumen, Abfall
 M_.pflanze(h,-11.500,-4.500);M_.pflanze(h,-11.500,4.500);M_.pflanze(h,.8,-4.600);M_.pflanze(h,9,4.500);bank(12.150,-1,2.200,0,-PI/2);
 dg(h,'amtbill',2.350,4)});
BH_(BH,0,'abf',-6,2.950,6.800,.5);BH_(BH,0,'uhr',-1.750,2.500,.9,.9);BH_(BH,0,'fundk',9.100,2.200,1.900,.48);A.bild(BH,0,'kiosk',5,2.850,-1.200,0,3.200,.69);A.bild(BH,0,'heft',5,.55,-1.130,0,6.600,.86);
for(const z of[-1.640,1.640])A.bild(BH,0,'schl',-12.160,1.080,z,PI/2,1.860,1.680);LI(BH,0,'uhr',0,2.750,.55,.55);
A.bild(BH,0,'bill',2.350,1.300,4.510,PI,.65,.87);
for(const[n,x]of[['pb0',-9.070],['netz',-5.450],['pb1',-1.900],['pb2',9.070]])VO(BH,0,n,x,1.750,n==='netz'?1.700:1.100,n==='netz'?1.150:1.490);
RE(BH,0,'netz',1.640,1.750,1.800,1.220);RE(BH,0,'pb0',-1.640,1.750,1.100,1.490);
inH(BH,-7.500,1,0,PI,'r','sitz',{uh:.1});inH(BH,-4.300,-1.300,0,0,'r','sitz',{uh:.1});

// ═════ Post (x ±6.2, z ±5.2) ═════
raum(PT,0,y=>{const h=PT;
 // Waage, Stempel, Briefe auf der Theke
 box(2.600,y+1.080,-1.200,.6,.1,.45,'#8f99b3');box(2.600,y+1.180,-1.200,.55,.03,.42,'#c7cedd');paket(2.600,y+1.210,-1.200,.26,1);box(3.100,y+1.080,-1.150,.14,.4,.1,'#2a3047');box(3.100,y+1.480,-1.150,.34,.22,.12,'#2a3047');box(3.100,y+1.540,-1.080,.26,.1,.02,hdr(.4,1.800,.6));
 for(let i=0;i<3;i++){stab(-.9+i*.22,y+1.080,-1,.035,.16,'#8a5a30');ball(-.9+i*.22,y+1.260,-1,.06,.05,.06,'#b8322f')}box(-.3,y+1.080,-1.050,.3,.04,.2,'#7a1f3a');for(let i=0;i<8;i++)box(-3+i*.012,y+1.080+i*.012,-1.150,.4,.012,.26,i%3?'#fff':'#ffb3c8',i*.3);
 // Warteschlange
 kordel([[-3,.9],[-1.200,.9],[.6,.9]],0,'#2f5fa8');
 // Briefkästen vorn
 for(const x of[1.850,2.850]){fest(x,y+.75,4.780,.7,.85,.3,'#ffc22e');kP('dom 14',M4(x,y+1.600,4.780,0,0,0,.35,.18,.15),'#e8a81c');box(x,y+1.330,4.610,.46,.06,.03,'#30241a');box(x,y+.95,4.610,.4,.24,.02,'#fff');box(x,y,4.850,.12,.75,.12,'#5a5566')}
 // Paketwagen und Säcke rechts
 fest(5,y+.15,1.500,1.100,.12,1.600,'#8f99b3');for(const a of[-.45,.45])for(const b of[-.65,.65])ball(5+a,y+.09,1.500+b,.09,.09,.09,'#22222a');stab(5,y+.27,2.280,.035,.8,'#c7cedd');box(5,y+1.070,2.280,.8,.06,.06,'#22222a');
 paket(4.750,y+.27,1,.45,0);paket(5.300,y+.27,1.100,.35,1,.3);paket(5,y+.27,1.750,.55,2,-.15);paket(4.950,y+.82,1.750,.3,1,.4);paket(4.800,y+.72,1,.28,2,-.3);
 for(const[x,z]of[[5.500,-3.800],[4.900,-4.200],[5.450,-4.600]]){ball(x,y+.42,z,.4,.48,.4,'#c9b08a');ball(x,y+.9,z,.14,.1,.14,'#8a6238')}
 // Paketlager an der linken Wand: Gestelle zwischen den Fenstern, Säcke und Paketberg
 for(const z of[-1.640,1.640]){for(const s of[-.95,.95])box(-5.900,y,z+s,.6,2.200,.07,'#5a5566');for(let j=0;j<3;j++){box(-5.900,y+.2+j*.72,z,.62,.06,1.950,'#8a5a30');for(let k=0;k<3;k++)paket(-5.900,y+.26+j*.72,z-.6+k*.6,.3+.14*wRnd(z*3+j*5+k),(j+k)%3,PI/2+wRnd(k+j)*.3-.15)}
  if(!kS){const[X,Z]=kW(-5.900,z);addS({t:0,x:X,z:Z,hx:.32,hz:.98,y0:fr.y+y,y1:fr.y+y+2.100,c:fr.c,s:fr.s,th:1})}}
 [[-5.500,0,4.300,.6],[-4.750,0,4.500,.45],[-5.600,0,3.600,.45],[-5.400,.6,4.300,.4]].forEach(([x,a,z,s],i)=>paket(x,y+a,z,s,i,wRnd(i+9)*.6-.3));if(!kS){const[X,Z]=kW(-5.300,4.150);addS({t:0,x:X,z:Z,hx:.75,hz:.75,y0:fr.y+y,y1:fr.y+y+.65,c:fr.c,s:fr.s,th:1})}
 M_.pflanze(h,.1,-2.100);bank(-2.500,4.800,1.800,0,PI);
 dg(h,'amtstemp',1,-.4)});
for(const x of[-2.050,2.050])BH_(PT,0,'fach',x,2.420,2.300,1.080);RE(PT,0,'fach',1.650,1.750,1.900,.9);RE(PT,0,'ex',1.650,2.650,1.500,.56);A.boden(PT,0,'wart',-1.100,.35,0,5,.47,.045);VO(PT,0,'postn',2.400,2.550,2.200,.43);VO(PT,0,'pfach',-2.350,1.750,1.900,1.420);LI(PT,0,'lager',0,2.750,2.800,.55);LI(PT,0,'uhr',-4.500,2.500,.55,.55);RE(PT,0,'netz',-1.640,2.750,.8,.54);
inH(PT,1.700,1,0,PI,'r','warten');

// ═════ Kino Rex (x ±9.7, z ±7.7; Leinwand an der Rückwand bleibt frei) ═════
raum(KI,0,y=>{const h=KI;
 const sitz=(x,z)=>{fest(x,.13,z,.9,.34,.7,'#b8322f');box(x,.4,z+.33,.9,.7,.14,'#8a2430');for(const s of[-1,1])box(x+s*.44,.4,z,.09,.22,.62,'#8a2430')};
 for(let a=0;a<9;a++)sitz(-6+a*1.500,-1.400);for(const s of[-1,1])for(const z of[.2,1.800,3.400])sitz(s*8.200,z);
 for(let i=0;i<36;i++){const x=(wRnd(i*3+1)-.5)*13,z=-2+wRnd(i*3+2)*6.200;ball(x,y+.06,z,.038,.03,.038,i%5?'#fff0b0':'#e8364f')}
 // Kordel zum Foyer
 kordel([[-6.800,4.500],[-4.600,4.500],[-2.300,4.500]],0);kordel([[2.300,4.500],[4.600,4.500],[6.800,4.500]],0);
 // Snacktheke links
 fest(-4.400,y,6,3,1.050,.7,'#7a1f3a');box(-4.400,y+1.050,6,3.150,.08,.85,'#fff6ea');for(let i=0;i<7;i++)box(-5.700+i*.43,y+.1,5.630,.2,.85,.03,'#ffc22e');
 for(let i=0;i<4;i++){const x=-5.600+i*.36;kCyl(x,y+1.130,6,.11,.3,i%2?'#fff':'#e8364f',8,1.350,0);for(let j=0;j<3;j++)ball(x+(j-1)*.07,y+1.460+(j%2)*.04,6,.08,.07,.08,'#fff0b0')}box(-3.400,y+1.130,6,.55,.55,.4,'#c7cedd');for(let i=0;i<3;i++){box(-3.580+i*.18,y+1.450,5.780,.06,.14,.05,['#e8364f','#ffb81c','#22a86b'][i]);kP('cyl 8 1',M4(-3.580+i*.18,y+1.130,5.700,0,0,0,.06,.14,.06),'#bfe6f5')}
 fest(-4.400,y,7.450,3,.9,.45,'#6b4526');for(let i=0;i<8;i++)kCyl(-5.600+i*.34,y+.9,7.450,.1,.26,['#e8364f','#ffc22e','#4ac8e8','#5aa84a'][i%4],8,1,0);
 // Kasse rechts
 fest(3.900,y,6,1.900,1.050,.7,'#b8322f');box(3.900,y+1.050,6,2,.08,.85,'#ffc22e');for(const s of[-.95,.95])box(3.900+s,y+1.130,6,.07,1,.07,'#c9962e');box(3.900,y+2.130,6,2,.34,.4,'#b8322f');box(4.450,y+1.130,6,.45,.25,.35,'#22222a');box(3.500,y+1.130,5.850,.3,.02,.2,'#ff9ecb');
 // Sofas und Stehtische im Foyer
 M_.sofa(h,9.100,5,0,-PI/2,'#8a2f4a');for(const x of[-7.600,7]){kCyl(x,y,5.600,.07,1.050,'#c9962e',8,1,0);kCyl(x,y+1.050,5.600,.45,.05,'#1a1d2e',14,1,0);if(!kS){const[X,Z]=kW(x,5.600);addS({t:1,x:X,z:Z,r:.3,y0:fr.y+y,y1:fr.y+y+1.100,th:1})}kCyl(x+.1,y+1.100,5.600,.09,.2,'#e8364f',8,1.300,0);ball(x+.1,y+1.330,5.600,.11,.07,.11,'#fff0b0')}
 M_.pflanze(h,-9,3.900);M_.pflanze(h,7.500,7.100);
 // Wandlampen und Boxen
 for(const s of[-1,1]){for(const z of[-5,-2,1,3.800]){box(s*9.660,y+1.950,z,.1,.12,.25,'#c9962e');ball(s*9.580,y+2.150,z,.09,.16,.13,GLA)}box(s*6.650,y,-7.200,.6,1.100,.5,'#1a1d2e');for(const b of[.3,.75])kP('cyl 10 1',M4(s*6.650,y+b,-6.960,PI/2,0,0,.18,.05,.18),'#5a5566')}
 dg(h,'amtkino',3.900,5)});
A.boden(KI,0,'kteppich',0,-1,0,18.800,12,.035);A.boden(KI,0,'lauf',0,5.800,PI/2,3.400,1.500,.045);
VO(KI,0,'rex',0,3.020,2.600,.42);VO(KI,0,'menu',-4.400,2.200,2.800,1.200);A.bild(KI,0,'kass',3.900,2.300,5.780,PI,1.100,.41);
for(const[n,x]of[['plk0',-2],['plk1',2],['plk2',-7.200],['plk3',6.500]])VO(KI,0,n,x,1.750,1.100,1.600);
for(const[s,n,z]of[[LI,'plk3',5.800],[LI,'plk1',-3.500],[LI,'plk0',-.5],[RE,'plk2',-3.500],[RE,'plk0',-.5],[RE,'plk1',2.400],[LI,'plk2',2.400]])s(KI,0,n,z,1.700,1,1.450);
LI(KI,0,'exit',4.700,2.750,.9,.34);RE(KI,0,'exit',4.700,2.750,.9,.34);
inH(KI,-4.400,6.800,0,PI,'r','markt');inH(KI,3.900,6.800,0,PI,'r','markt');

// ═════ Waschsalon (x ±6.7, z ±5.2) ═════
const TRO=[-2.130,-1.150,1.150,2.130];
raum(SA,0,y=>{const h=SA;
 // Trockner, je zwei übereinander
 TRO.forEach((z,i)=>{fest(6.350,y,z,.7,1.900,.95,'#eef4f8');for(let j=0;j<2;j++){const b=y+.5+j*.9;kP('tor 12 .2',M4(5.990,b,z,0,0,PI/2,.3),'#8f99b3');kP('cyl 12 1',M4(6.005,b,z,0,0,PI/2,.28,.02,.28),(i+j)%3?'#2a3047':hdr(1.500,.7,.25));box(5.990,b+.34,z-.25,.02,.07,.2,'#2a3047');ball(5.990,b+.37,z+.28,.03,.03,.03,(i+j)%2?hdr(.4,2,.5):hdr(2.200,.5,.3))}})
 // Falttisch mit Wäschestapeln
 fest(-2.800,y,-1.200,2.400,.85,1,'#fff6ea');box(-2.800,y+.85,-1.200,2.500,.05,1.100,'#c98f52');for(let k=0;k<4;k++)for(let j=0;j<2+k%3;j++)box(-3.700+k*.55,y+.9+j*.08,-1.250,.42,.08,.34,['#e8364f','#fff','#2f5fa8','#ffb81c','#22a86b'][(k+j)%5],(k-1.500)*.1);ball(-1.850,y+1,-1,.24,.12,.2,'#ff9ecb');
 // Körbe
 kasten(-5,y,-.5,1.200);kasten(-4.700,y,-2.500,.9);kasten(3.600,y,-1.200,1.200);kasten(4.200,y,.2,1);kasten(-1,y,2.700,.9);
 // Sitzbank: Beine zur alten Sitzfläche, dazu eine zweite
 for(const x of[-2.300,0,2.300])box(x,y,1.500,.12,.47,.55,'#3a3346');box(-1.200,.7,1.500,.6,.04,.4,'#ffd23d',.3);box(-.4,.7,1.450,.3,.03,.4,'#ff9ecb',-.2);
 bank(3.800,2.700,1.800,0,PI,'#2f5fa8');
 // Automaten vorn
 for(const[x,c]of[[2.300,'#d8322f'],[3.500,'#2f5fa8']]){fest(x,y,4.680,.95,1.850,.5,c);box(x,y+1.850,4.680,1.050,.1,.56,'#3a3346')}
 // Einzelsocken: Leine mit Fundstücken
 box(-2.800,y+2.600,4.300,3,.02,.02,'#fff');for(const x of[-4.300,-1.300])stab(x,y+2.600,4.300,.012,.66,'#c7cedd');for(let i=0;i<9;i++){const x=-4.100+i*.33,c=['#e8364f','#ffb81c','#2f5fa8','#22a86b','#7a4fd0','#ff7fb8'][i%6];box(x,y+2.270,4.300,.13,.33,.04,c);box(x+.06,y+2.200,4.300,.22,.11,.05,c);box(x,y+2.560,4.300,.05,.09,.06,'#c98f52')}
 fest(-4.800,y,4.650,.8,.55,.6,'#8a5a30');for(let i=0;i<6;i++)ball(-5.050+(i%3)*.25,y+.6,4.550+(i>2)*.2,.14,.07,.1,['#e8364f','#ffb81c','#2f5fa8','#22a86b','#7a4fd0','#fff'][i],i);
 M_.pflanze(h,-6.100,4.500);M_.pflanze(h,5.900,-4.400);
 dg(h,'amtsock',-2.800,3.900)});
// Trommeln, die sich drehen
for(const[i,j]of[[1,0],[2,1]]){const o=raumDing(SA,0,mesh(merge([0,1,2,3,4].map(k=>[new T.SphereGeometry(1,7,5),['#e8364f','#ffb81c','#4ac8e8','#5aa84a','#ff7fb8'][k],M4(cos(k*1.260)*.13,sin(k*1.260)*.13,0,0,0,k,.11,.08,.04)])),HFM),5.940,.5+j*.9,TRO[i],-PI/2);raumLeben(SA,0,dt=>{o.rotation.z+=dt*(j?-3:4)})}
A.boden(SA,0,'wfl',0,0,0,13.400,10.400,.025);VO(SA,0,'socken',-2.800,1.250,2.700,1.950);A.bild(SA,0,'aut',2.300,1.020,4.400,PI,.8,1.340);A.bild(SA,0,'aut2',3.500,1.020,4.400,PI,.8,1.340);
BH_(SA,0,'gang',-.7,2.750,5.600,.73);LI(SA,0,'preis',-1.640,1.850,1.600,1.300);RE(SA,0,'uhr',0,2.750,.6,.6);
inH(SA,3.800,2.700,0,PI,'r','sitz',{uh:.1});
A.fertig();kRnd=kR_;
}
