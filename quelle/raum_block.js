// Räume: block — Block B: Eingang, WG Sockenloch, Familie Hürlimann, Tante Käthi, Bastelkeller, Dachgarten
{
const H=BW,BF=['#e8364f','#ffb81c','#2f5fa8','#22a86b','#ff7fb8','#7a4fd0'],HO='#a9733f',DU='#8a5a30',WA='#e8e0d0';
// ── Bilder ──
const A=bildAtlas(2048),re=(x,c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},kr=(x,c,a,b,q,s=q,w=0)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,q,s,w,0,TAU);x.fill()},
 li=(x,c,w,...p)=>{x.strokeStyle=c;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()},
 tx=(x,t,a,b,g,c,m=1e4)=>{x.fillStyle=c;x.font=g+'px "Lilita One",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,a,b,m)},
 pin=(x,a,b,s,c)=>{kr(x,'#22243c',a,b,s*.62,s);kr(x,'#fff',a,b+s*.2,s*.42,s*.72);for(const q of[-1,1]){kr(x,'#fff',a+q*s*.2,b-s*.5,s*.15);kr(x,'#111',a+q*s*.17,b-s*.5,s*.07)}kr(x,'#ffa21a',a,b-s*.28,s*.14,s*.09);if(c)re(x,c,a-s*.45,b-s*.12,s*.9,s*.16)},
 F=(n,w,h,f)=>A.feld(n,w,h,f),rr=rng(451),R=(a,b)=>a+rr()*(b-a),
 schild=(n,w,h,bg,c,zeilen,g)=>F(n,w,h,x=>{re(x,'#8a5a30',0,0,w,h);re(x,bg,6,6,w-12,h-12);zeilen.forEach((t,i)=>tx(x,t,w/2,(i+.5)*(h-16)/zeilen.length+8,i?g:g*1.35,c,w-22))});
// grosse Felder zuerst
F('briefk',640,256,x=>{re(x,'#8f99b3',0,0,640,256);const N=['Sockenloch','Hürlimann','T. Käthi','Keller 4.OG','Dach (Tauben)','Niemand','Auch niemand','Hauswart','KEINE Werbung','Nur Werbung'];for(let i=0;i<10;i++){const a=8+i%5*126,b=10+(i/5|0)*122;re(x,'#c7cedd',a,b,118,114);re(x,'#3a3346',a+16,b+22,86,10);re(x,'#fff6ea',a+10,b+56,98,28);tx(x,N[i],a+59,b+70,17,'#30241a',92);kr(x,'#e8b02a',a+59,b+99,6);if(i%3===0)re(x,'#fff',a+30,b+4,44,24)}});
F('hauso',320,420,x=>{re(x,'#8a3b2c',0,0,320,420);re(x,'#fff6ea',10,10,300,400);tx(x,'HAUSORDNUNG',160,48,38,'#b8322f',280);['Rutschen im Treppenhaus','Fische im Lift','Trommeln vor 7 Uhr','Trommeln nach 7 Uhr','Klapsen ohne Voranmeldung','Raketen im Keller (4. OG)','Lachen über die Hausordnung'].forEach((t,i)=>{const b=102+i*42;kr(x,'#b8322f',34,b,13);kr(x,'#fff6ea',34,b,8);li(x,'#b8322f',5,[26,b-8],[42,b+8]);tx(x,'VERBOTEN: '+t,182,b,19,'#30241a',252)});tx(x,'Der Hauswart. Er sieht alles.',160,394,18,'#5b3a28')});
F('anschlag',512,300,x=>{re(x,DU,0,0,512,300);re(x,'#c9965a',12,12,488,276);const z=[['ENTLAUFEN','1 Socke, links'],['WOHNUNG FREI','(nein)'],['WASCHPLAN','Immer: Frau Huber'],['WER WAR DAS?','Im Lift. Pfui.'],['KURS','Klapsen für Senioren'],['SUCHE','Raketenspitze']];z.forEach(([a,b],i)=>{const u=34+i%3*160,v=30+(i/3|0)*128;x.save();x.translate(u+68,v+54);x.rotate(R(-.09,.09));re(x,['#fff6ea','#fff3a0','#cfe8ff','#ffd9e8'][i%4],-68,-52,136,108);tx(x,a,0,-22,22,'#b8322f',124);tx(x,b,0,16,17,'#30241a',124);kr(x,BF[i],0,-46,7);x.restore()})});
F('spielt',512,320,x=>{re(x,'#6fc06a',0,0,512,320);for(const[a,b,w,h]of[[30,40,452,40],[30,240,452,40],[30,40,40,240],[442,40,40,240],[230,40,40,240]])re(x,'#5a5566',a,b,w,h);li(x,'#ffd84a',3,[50,60],[462,60],[462,260],[50,260],[50,60]);li(x,'#ffd84a',3,[250,60],[250,260]);kr(x,'#4ac8e8',140,160,52,36);tx(x,'Teich',140,160,22,'#fff');re(x,'#e8364f',330,130,70,60);li(x,'#8a3b2c',14,[322,132],[365,100],[408,132]);tx(x,'SCHULE',365,164,18,'#fff')});
F('werkz',512,256,x=>{re(x,'#c9a06a',0,0,512,256);for(let a=14;a<512;a+=22)for(let b=14;b<256;b+=22)kr(x,'#8a6a44',a,b,2.5);const g='#3a3346';li(x,DU,14,[50,60],[50,190]);re(x,g,22,44,58,30);li(x,g,12,[130,200],[130,80]);kr(x,g,130,66,24);kr(x,'#c9a06a',130,56,12);x.fillStyle='#c7cedd';x.beginPath();x.moveTo(180,70);x.lineTo(300,82);x.lineTo(300,110);x.lineTo(180,130);x.fill();re(x,'#e8364f',296,74,40,48);for(let i=0;i<5;i++){li(x,BF[i],13,[360+i*30,60],[360+i*30,100]);li(x,g,6,[360+i*30,100],[360+i*30,150+i*8])}kr(x,'#ffb81c',80,224,22);kr(x,'#c9a06a',80,224,9);li(x,g,8,[190,170],[280,230]);li(x,g,8,[280,170],[190,230]);tx(x,'ALLES ZURÜCKHÄNGEN!',400,226,22,'#b8322f',200)});
F('plan',320,240,x=>{re(x,'#2f5fa8',0,0,320,240);for(let a=0;a<320;a+=20)li(x,'rgba(255,255,255,.18)',1,[a,0],[a,240]);for(let b=0;b<240;b+=20)li(x,'rgba(255,255,255,.18)',1,[0,b],[320,b]);li(x,'#fff',4,[80,200],[80,80],[110,30],[140,80],[140,200],[80,200]);li(x,'#fff',4,[80,150],[50,200],[80,200]);li(x,'#fff',4,[140,150],[170,200],[140,200]);kr(x,'#fff',110,100,18);kr(x,'#2f5fa8',110,100,12);tx(x,'RAKETE Mk 7',240,40,24,'#fff',150);tx(x,'Treibstoff:',240,100,18,'#fff');tx(x,'Sprudelwasser',240,124,18,'#ffd84a');tx(x,'Ziel: oben',240,180,18,'#fff')});
F('putz',256,300,x=>{re(x,'#fff6ea',0,0,256,300);tx(x,'PUTZPLAN',128,30,34,'#2f5fa8');['Mo','Di','Mi','Do','Fr','Sa','So'].forEach((t,i)=>{const b=66+i*31;li(x,'#c7cedd',2,[10,b+15],[246,b+15]);tx(x,t,30,b,20,'#30241a');tx(x,['niemand','Kevin (krank)','— ','morgen','morgen','WIRKLICH morgen','Ruhetag'][i],146,b,19,'#b8322f',180)});li(x,'rgba(122,79,208,.7)',5,[60,250],[120,100],[180,220],[210,90]);tx(x,'Stand: 2019',128,286,15,'#8f99b3')});
F('poster0',220,280,x=>{re(x,'#22243c',0,0,220,280);tx(x,'DIE NASSEN',110,34,32,'#ff7fb8',204);tx(x,'SOCKEN',110,70,40,'#ffd84a',204);pin(x,110,170,70,'#e8364f');li(x,'#c98f52',16,[60,215],[170,140]);kr(x,'#e8364f',70,208,26,20);tx(x,'Welttournee: Küche',110,262,19,'#fff',204)});
F('poster1',220,280,x=>{re(x,'#ffc22e',0,0,220,280);tx(x,'SCHLAF',110,40,40,'#30241a');kr(x,'#fff',110,140,66);li(x,'#30241a',9,[110,140],[110,96]);li(x,'#30241a',9,[110,140],[142,156]);tx(x,'ist für morgen',110,240,30,'#b8322f',204)});
F('socken',256,256,x=>{for(let i=0;i<22;i++){const a=R(30,226),b=R(30,226),w=R(0,TAU),c=BF[i%6];x.save();x.translate(a,b);x.rotate(w);re(x,c,-7,-24,14,30);kr(x,c,6,8,15,8);re(x,'#fff',-7,-24,14,6);x.restore()}});
F('pizza',128,128,x=>{re(x,'#e8d6b0',0,0,128,128);kr(x,'#b8322f',64,56,38);tx(x,'PIZZA PINGU',64,112,17,'#b8322f',118);pin(x,64,58,24)});
F('kicker',256,160,x=>{re(x,'#22a86b',0,0,256,160);x.strokeStyle='#fff';x.lineWidth=4;x.strokeRect(8,8,240,144);li(x,'#fff',4,[128,8],[128,152]);x.beginPath();x.arc(128,80,26,0,TAU);x.stroke();for(const a of[8,212])x.strokeRect(a,48,36,64)});
F('eier',512,100,x=>{re(x,'#8a8f7a',0,0,512,100);for(let a=0;a<16;a++)for(let b=0;b<3;b++){kr(x,'#6d7260',a*32+16,b*34+17,13);kr(x,'#a5aa94',a*32+14,b*34+14,8)}tx(x,'PROBERAUM (LEIDER)',256,50,44,'#fff')});
F('kette',512,60,x=>{li(x,'#22222a',3,[0,8],[128,28],[256,8],[384,28],[512,8]);for(let i=0;i<16;i++){const a=i*32+16,b=i%8<4?10+(i%4)*5:25-(i%4)*5;kr(x,['#ff6f5a','#ffd84a','#8fe08a','#8fd8ff','#ff9fd0'][i%5],a,b+14,8,11)}});
// Familie
const kz=(n,f)=>F(n,192,144,x=>{re(x,'#fff',0,0,192,144);re(x,'#8fd8ff',0,0,192,20);re(x,'#8fe08a',0,120,192,24);f(x);kr(x,'#e8364f',96,8,6)});
kz('kz0',x=>{for(let i=0;i<5;i++)pin(x,28+i*34,104-(i%2)*6,18+(i<2?14:i*2),BF[i]);tx(x,'UNS',96,38,28,'#2f5fa8')});
kz('kz1',x=>{kr(x,'#ffd23d',36,48,22);re(x,'#e8364f',76,68,70,54);li(x,'#8a3b2c',10,[68,70],[111,36],[154,70]);re(x,'#8a5a30',102,92,20,30)});
kz('kz2',x=>{pin(x,96,90,40,'#22a86b');tx(x,'PAPA BEIM KLAPS',96,34,19,'#b8322f',180)});
kz('kz3',x=>{li(x,'#7a4fd0',8,[20,100],[60,40],[90,110],[130,50],[170,100]);tx(x,'EIN HUND?',96,128,20,'#30241a')});
schild('schuh',256,64,'#fff6ea','#30241a',['Schuhe nach Grösse. IMMER.'],17);
schild('regel',256,200,'#fff6ea','#2f5fa8',['UNSERE REGELN','Am Tisch wird gesessen','Lego gehört nicht in die Suppe','Opa zählt auch als Kind','Gute Nacht um 8 (haha)'],19);
F('foto',256,192,x=>{re(x,DU,0,0,256,192);re(x,'#bfe6f5',12,12,232,168);for(let i=0;i<7;i++)pin(x,34+i*31,128-(i%3)*12,34-(i%3)*7,BF[i%6])});
// Tante Käthi
F('tapete',128,256,x=>{re(x,'#f6dfd8',0,0,128,256);for(let a=0;a<128;a+=32)re(x,'#eccfc9',a,0,12,256);for(let i=0;i<14;i++){const a=18+i%3*46+(i/3&1)*20,b=16+(i/3|0)*52;kr(x,'#5aa84a',a-10,b+8,9,4,.6);kr(x,'#5aa84a',a+10,b+8,9,4,-.6);for(let j=0;j<5;j++)kr(x,['#d85a7a','#e8884a','#8a6ac8'][i%3],a+cos(j*1.256)*7,b+sin(j*1.256)*7,6);kr(x,'#ffd84a',a,b,4)}});
F('borte',512,96,x=>{re(x,'#f6dfd8',0,0,512,96);re(x,'#a84a6a',0,0,512,8);re(x,'#a84a6a',0,88,512,8);for(let i=0;i<9;i++){const a=i*60+16;li(x,'#5aa84a',5,[a-26,56],[a,44],[a+30,58]);for(let j=0;j<6;j++)kr(x,i%2?'#d85a7a':'#8a6ac8',a+cos(j)*11,44+sin(j)*11,9);kr(x,'#ffd84a',a,44,6)}});
F('deckli',160,160,x=>{for(let i=0;i<18;i++){const a=i*TAU/18;kr(x,'#fffaf0',80+cos(a)*64,80+sin(a)*64,14)}kr(x,'#fffaf0',80,80,66);for(let q=14;q<66;q+=15)for(let i=0;i<q/3;i++){const a=i*TAU/floor(q/3);x.clearRect(80+cos(a)*q-3,80+sin(a)*q-3,6,6)}});
F('perser',384,256,x=>{re(x,'#8a2f4a',0,0,384,256);x.strokeStyle='#e8c87a';x.lineWidth=8;x.strokeRect(16,16,352,224);x.strokeRect(40,40,304,176);for(let i=0;i<9;i++){kr(x,'#2f5fa8',48+i*36,28,7);kr(x,'#2f5fa8',48+i*36,228,7)}for(const[q,c]of[[80,'#e8c87a'],[60,'#2f5fa8'],[40,'#e8c87a'],[22,'#b8322f']])kr(x,c,192,128,q*1.5,q)});
F('uhr',160,192,x=>{x.fillStyle='#6b4526';x.beginPath();x.moveTo(0,64);x.lineTo(80,0);x.lineTo(160,64);x.fill();re(x,'#8a5a30',20,58,120,134);re(x,'#3a2418',62,44,36,34);kr(x,'#fff6ea',80,128,46);for(let i=0;i<12;i++)kr(x,'#30241a',80+cos(i*TAU/12)*38,128+sin(i*TAU/12)*38,3);li(x,'#30241a',6,[80,128],[80,98]);li(x,'#30241a',6,[80,128],[102,140]);for(const q of[-1,1])kr(x,'#2f8f3e',80+q*54,70,16,8,q*.7)});
schild('spruch',256,140,'#fff6ea','#a84a6a',['Trautes Heim','Schuhe ab,','sonst Tee!'],28);
F('pingfoto',192,192,x=>{kr(x,DU,96,96,96);kr(x,'#f5e6c0',96,96,82);pin(x,96,108,58,'#a84a6a');for(let i=0;i<9;i++)kr(x,'#fffaf0',60+i*9,50+abs(i-4)*3,8)});
// Keller
F('beton',256,256,x=>{re(x,'#8d8a92',0,0,256,256);for(let i=0;i<260;i++)kr(x,['#7c7982','#9b98a0','#86838b'][i%3],R(0,256),R(0,256),R(1,4));li(x,'#6a6770',2,[20,0],[60,90],[44,150],[90,256])});
F('klecks',256,256,x=>{for(let i=0;i<9;i++){const a=R(50,206),b=R(50,206),c=BF[i%6];kr(x,c,a,b,R(12,28),R(9,20),R(0,3));for(let j=0;j<8;j++)kr(x,c,a+R(-48,48),b+R(-48,48),R(2,6))}});
schild('keller',384,110,'#f0c93a','#30241a',['BASTELKELLER','4. Stock. Fragt nicht.'],30);
schild('rak',256,110,'#fff6ea','#b8322f',['ZU 50 % FERTIG','fliegt also auch nur halb'],24);
// Küche, Bad, Diverses
F('kfl',256,256,x=>{for(let a=0;a<8;a++)for(let b=0;b<8;b++)re(x,(a+b)%2?'#f0e6d2':'#c9785a',a*32,b*32,32,32)});
F('bfl',256,256,x=>{re(x,'#e8f4f8',0,0,256,256);for(let a=0;a<8;a++)for(let b=0;b<8;b++)re(x,(a+b)%2?'#9fd0e8':'#7fbfe0',a*32+2,b*32+2,28,28)});
F('schr',512,80,x=>{re(x,'#c98f52',0,0,512,80);for(let i=0;i<8;i++){re(x,'#dcae72',i*64+4,6,56,68);kr(x,'#5b3a28',i*64+(i%2?14:50),56,4)}});
F('spieg',96,128,x=>{kr(x,DU,48,64,46,62);kr(x,'#cfeaf5',48,64,39,55);li(x,'#fff',7,[30,50],[52,28]);li(x,'#fff',4,[30,70],[40,60])});
F('lobby',256,256,x=>{for(let a=0;a<4;a++)for(let b=0;b<4;b++){re(x,(a+b)%2?'#d8d0c0':'#8a7f8f',a*64,b*64,64,64);kr(x,'rgba(255,255,255,.25)',a*64+20,b*64+22,9,4,.5)}});
F('matte',256,128,x=>{re(x,'#6b4526',0,0,256,128);re(x,'#a9733f',10,10,236,108);tx(x,'WILLKOMMEN',128,46,36,'#30241a',220);tx(x,'(Schuhe egal, Flossen putzen)',128,90,17,'#30241a',220)});
schild('gratis',192,104,'#fff6ea','#2f7d5b',['GRATIS','(bitte!!)'],32);
schild('stock',256,300,'#22406e','#fff',['BLOCK B','5  Dachgarten','4  Bastelkeller','3  Tante Käthi','2  Hürlimann','1  WG Sockenloch','0  Sie sind hier'],25);
schild('loge',256,80,'#fff6ea','#30241a',['HAUSWART','Bin gleich zurück (seit Mai)'],20);
F('klingel',96,160,x=>{re(x,'#c7cedd',0,0,96,160);for(let i=0;i<5;i++){re(x,'#fff6ea',8,12+i*30,54,20);kr(x,'#e8b02a',78,22+i*30,9);tx(x,['SOCKE','HÜRLI','KÄTHI','KELLER','DACH'][i],35,22+i*30,13,'#30241a',50)}});
F('rasen',256,256,x=>{re(x,'#5c9a3a',0,0,256,256);for(let i=0;i<420;i++){const a=R(0,256),b=R(6,256);li(x,['#66a742','#74b84e','#4c8a2e'][i%3],3,[a,b],[a+R(-3,3),b-7])}for(let i=0;i<20;i++)kr(x,i%2?'#fff':'#ffd84a',R(8,248),R(8,248),4)});
F('lampi',512,70,x=>{li(x,'#22222a',3,[0,8],[128,30],[256,40],[384,30],[512,8]);for(let i=0;i<13;i++){const a=i*40+16,b=40-((a-256)/256)**2*32;kr(x,['#ff6f5a','#ffd84a','#8fe08a','#8fd8ff','#ff9fd0'][i%5],a,b+14,9,13)}});
schild('taub',192,80,'#fff6ea','#30241a',['TAUBENPOST','Porto: 1 Brösmeli'],19);

// ── Bausteine ──
const kFase=kRnd;kRnd=0;                                             // ohne Fasen, sonst vervierfachen sich die Dreiecke
const bild=(f,n,x,y,z,ry,w,h)=>A.bild(H,f,n,x,y,z,ry,w,h),boden=(f,n,x,z,w,d,e,ry=0)=>A.boden(H,f,n,x,z,ry,w,d,e);
const hint=-7.690,vorn=7.690,links=-11.690,rechts=11.690;
const wand=(y,x,z,w,d,h=2.2,c=WA)=>{kBox(x,y,z,w,h,d,c,2);kBox(x,y+h,z,w+.04,.06,d+.04,DU,0)};
const tischli=(y,x,z,w,d,h=.55,c=HO)=>{kBox(x,y+h-.06,z,w,.06,d,c,2);for(const a of[-1,1])for(const b of[-1,1])kBox(x+a*(w/2-.08),y,z+b*(d/2-.08),.07,h-.06,.07,DU,0)};
const topf=(y,x,z,s=1,c='#2f8f3e')=>{kCyl(x,y,z,.17*s,.3*s,'#b85a36',8,1.2,0);kP('sph 6 4',M4(x,y+.52*s,z,0,x*3,0,.26*s,.3*s,.26*s),c);kP('sph 6 4',M4(x+.12*s,y+.72*s,z-.05,0,z,0,.17*s,.2*s,.17*s),'#5aa84a');0};
const bad=(y,f)=>{wand(y,7.2,5.16,.12,5.12,2.2,'#bfe0ee');wand(y,10.36,2.6,2.72,.12,2.2,'#bfe0ee');boden(f,'bfl',9.46,5.16,4.4,5,.035);
 kBox(8.36,y,7.4,.14,.75,.14,'#fff',2);kBox(8.36,y+.75,7.42,.8,.16,.55,'#fff',0);kBox(8.36,y+.91,7.6,.06,.16,.06,'#8f99b3',0);bild(f,'spieg',8.36,1.65,vorn,PI,.62,.83);
 kBox(7.32,y+1.1,3.8,.05,.05,1,'#8f99b3',0);kBox(7.34,y+.55,3.6,.06,.58,.4,'#ff7fb8',0);kBox(7.34,y+.6,4.1,.06,.53,.4,'#ffc22e',0);kCyl(9.5,y,7.3,.16,.45,'#8f99b3',10,1.1,0);
 if(!(f%2)){kBox(11.1,y,4.2,1.1,.08,1.3,'#fff',0);kBox(11.55,y+.08,4.2,.08,2.1,.08,'#8f99b3',0);kP('cyl 12 1',M4(11.25,y+2.1,4.2,0,0,0,.2,.07,.2),'#c7cedd');for(let i=0;i<4;i++)kBox(10.55,y+.3,3.7+i*.3,.04,1.7,.28,i%2?'#7fd0f0':'#ffb81c',0);kBox(10.55,y+2,4.15,.05,.05,1.3,'#8f99b3',0)}
 else{kP('sph 6 4',M4(11.45,y+.73,3.4,0,0,0,.14,.11,.14),'#ffd23d');kP('sph 6 4',M4(11.4,y+.86,3.4,0,0,0,.08),'#ffd23d')}};
const kueche=(y,f)=>{boden(f,'kfl',-8.15,-5.8,7.1,3.8,.03);for(const[x,w]of[[-9.87,1.6],[-6.12,3.04]]){kBox(x,y,-7.38,w,.86,.66,'#f3ead2',2);kBox(x,y+.86,-7.37,w+.02,.06,.7,'#5a5566',0)}
 kBox(-6.7,y+.925,-7.37,.8,.02,.45,'#c7cedd',0);kBox(-6.7,y+.92,-7.6,.06,.28,.06,'#8f99b3',0);kBox(-6.7,y+1.17,-7.48,.06,.05,.26,'#8f99b3',0);
 bild(f,'schr',-7.9,2.76,hint,0,5.4,.66);kP('cyl 12 1',M4(-5.2,y+.92,-7.35,0,0,0,.2,.24,.2),BF[f]);for(let i=0;i<3;i++)kP('cyl 8 1',M4(-10.3+i*.24,y+.92,-7.45,0,0,0,.09,.2+i*.04,.09),BF[(i+f)%6]);for(let i=0;i<4;i++)kP('cyl 12 1',M4(-5.9,y+.93+i*.04,-7.3,0,0,0,.22,.035,.22),i%2?'#fff':'#9fd0e8');
 kBox(-4.9,y,-4.4,.55,.7,.55,'#5aa84a',2);kBox(-4.9,y+.7,-4.4,.6,.06,.6,'#2f7d5b',0)};
const schlaf=(y,f)=>{wand(y,-9.46,1.45,4.52,.12,1.5);wand(y,-6,5.6,.12,4.24,1.5);kBox(-10.4,y,2.0,.55,.55,.5,DU,2);kCyl(-10.4,y+.55,2.0,.05,.25,'#22222a',6,1,0);kP('cyl 10 .6',M4(-10.4,y+.78,2.0,0,0,0,.2,.22,.2),hdr(2.4,1.7,.8));
 for(const q of[-1,1])kP('sph 6 4',M4(-9+q*.18,y+.07,4.4,0,0,0,.11,.07,.19),BF[(f+1)%6])};
const wohnung=(y,f)=>{kueche(y,f);schlaf(y,f);bad(y,f)};

// ── 0: Eingang ──
raum(H,0,y=>{
 boden(0,'lobby',0,4.6,4,6,.03);boden(0,'lobby',0,-1.4,4,6,.032);boden(0,'matte',0,6.6,2,1,.05);
 // Briefkästen links
 kBox(-11.5,y+.75,2,.4,1.25,4,'#8f99b3',2);bild(0,'briefk',-11.29,1.38,2,PI/2,3.9,1.2);for(let i=0;i<9;i++)kBox(-10.9+wRnd(i)*1.6,y+.01+i*.006,.4+wRnd(i+9)*3.2,.3,.008,.22,['#fff','#fff3a0','#ff9ecb','#9fd0e8'][i%4],0,wRnd(i+3)*3);
 dg(H,'bbrief',-10.7,2,0);kCyl(-11.2,y,4.6,.3,.7,'#2f5fa8',12,1.1,2);for(let i=0;i<5;i++)kBox(-11.2,y+.66+i*.045,4.6,.36,.04,.26,i%2?'#fff':'#ffd84a',0,i*.7);
 bild(0,'anschlag',links,1.75,-.0,PI/2,1.75,1.02);bild(0,'stock',-3.34/2,1.75,hint,0,1.15,1.35);bild(0,'hauso',1.67,1.72,hint,0,1.2,1.58);
 // Hauswart-Loge
 wand(y,-5.3,-5.6,.12,4.2,1.15,'#c98f52');bild(0,'loge',-7.5,.6,-2.62,0,1.8,.56);M_.stuhl(H,-7.5,-4.2,0,0,'#2f5fa8');kBox(-7.5,y+1.09,-2.95,.3,.12,.3,'#e8b02a',0);kP('dom 8',M4(-7.5,y+1.21,-2.95,0,0,0,.11),'#e8b02a');
 kBox(-9.6,y,-7.35,2.6,.9,.6,DU,2);for(let i=0;i<7;i++)kBox(-10.6+i*.35,y+.9,-7.35,.24,.3+.08*(i%3),.3,BF[i%6],0);kBox(-6.8,y+1.4,-7.67,1.2,.8,.05,'#c98f52',0);for(let i=0;i<12;i++)kBox(-7.25+i%4*.3,y+1.55+(i/4|0)*.22,-7.62,.07,.13,.04,'#e8b02a',0);
 kCyl(-10.9,y,-3.6,.22,.5,'#e8364f',10,1.15,0);kP('cyl 8 1',M4(-10.8,y+.2,-3.6,0,0,-.2,.03,1.4,.03),DU);kBox(-11.07,y+1.55,-3.6,.3,.12,.18,'#c9965a',0);
 // Velos hinten
 for(let i=0;i<4;i++){const x=.2+i*1.5,c=BF[[0,2,3,1][i]];for(const q of[-1,1]){kP('tor 10 .12',M4(x,y+.42,-6.6+q*.6,0,0,PI/2,.4),'#22222a');kP('cyl 8 1',M4(x-.06,y+.42,-6.6+q*.6,0,0,-PI/2,.05,.12,.05),'#8f99b3')}
  kBox(x,y+.68,-6.6,.06,.07,.9,c,0);kP('box',M4(x,y+.42,-6.9,.75,0,0,.05,.5,.05),c);kP('box',M4(x,y+.42,-6.3,-.6,0,0,.05,.5,.05),c);kBox(x,y+.42,-6.0,.05,.62,.05,c,0);kBox(x,y+1.02,-6.0,.55,.05,.05,'#22222a',0);kBox(x,y+.76,-6.92,.12,.09,.28,'#22222a',0);
  kBox(x+.3,y,-7.1,.05,.6,.7,'#8f99b3',2)}
 kBox(2.45,y,-7.4,5.6,.06,.08,'#8f99b3',0);if(!kS){const[X,Z]=kW(2.45,-6.6);addS({t:0,x:X,z:Z,hx:2.6,hz:.8,y0:fr.y+y,y1:fr.y+y+1,c:fr.c,s:fr.s,th:1})}
 // Velomatte mit Ölfleck
 boden(0,'beton',2.45,-6.55,6,2,.028);
 // Kinderwagen
 kBox(4.4,y+.42,5.8,.75,.45,1.15,'#2f5fa8',2);kP('dom 8',M4(4.4,y+.86,5.4,0,0,0,.4,.5,.38),'#22406e');kBox(4.4,y+.88,6.1,.62,.08,.5,'#fff6ea',0);kP('sph 5 4',M4(4.4,y+1.04,5.9,0,0,0,.17),'#8f99b3');kP('sph 6 4',M4(4.4,y+1.01,6.04,0,0,0,.06,.04,.08),'#ffa21a');
 for(const a of[-1,1])for(const b of[-1,1])kP('tor 8 .25',M4(4.4+a*.4,y+.18,5.8+b*.45,0,0,PI/2,.15),'#22222a');kP('box',M4(4.4,y+.7,6.35,.6,0,0,.6,.45,.05),'#8f99b3');
 // Klingeln an der Tür, Schirme, Trottinett
 bild(0,'klingel',-1.67,1.4,vorn,PI,.55,.92);dg(H,'bsonne',-1.7,7.0,0);kCyl(2.3,y,7.3,.22,.55,'#8a2f4a',10,1.1,2);for(let i=0;i<4;i++){kP('cyl 6 1',M4(2.3,y+.4,7.3,(i-1.5)*.14,0,(i%2-.5)*.3,.03,.8,.03),BF[i]);kP('tor 10 .3',M4(2.3+(i%2-.5)*-.22,y+1.2,7.3+(i-1.5)*.11,PI/2,0,0,.07),DU)}
 // Gratis-Ecke: was niemand mehr will
 boden(0,'perser',-6.4,2.4,3.4,2.6,.036);M_.sofa(H,-6.4,3.2,0,PI,'#a8a04a');bild(0,'gratis',-4.6,1.0,2.1,PI/2,.9,.5);kBox(-4.63,y,2.1,.05,.76,.05,DU,0);tischli(y,-6.4,1.7,1.1,.6,.42);
 kBox(-6.7,y+.42,1.7,.36,.28,.3,'#5a5566',0);kBox(-6.7,y+.47,1.86,.28,.2,.01,'#bfe6f5',0);kCyl(-6.1,y+.42,1.7,.09,.26,'#e8364f',8,.6,0);kBox(-8.4,y,2.2,.8,.5,.7,'#c98f52',2,.3);for(let i=0;i<5;i++)kBox(-8.65+i*.13,y+.45,2.2+(i%2)*.1,.09,.3+.08*(i%3),.3,BF[i],0,.3);
 // Bank, Pflanzen, Pakete
 kBox(-6,y+.38,7.35,2.8,.1,.55,HO,2);kBox(-6,y,7.35,2.6,.38,.4,DU,0);kBox(-6.8,y+.48,7.35,.5,.16,.4,'#8a2f4a',0);
 for(let i=0;i<9;i++){const s=.35+.3*wRnd(i+40);kBox(7.6+(i%3)*.8,y+(i/6|0)*.6,-1.4+(i/3%2|0)*.75,s+.25,s,s,i%2?'#c98f52':'#dcae72',i<6?2:0,wRnd(i)*.5)}
 topf(y,-2.4,7.2,1.2);topf(y,6,7.1,1.3);topf(y,11.2,-.6,1.4);topf(y,-11.2,-1.6,1.2);bad(y,0);
});

// ── 1: WG Sockenloch ──
raum(H,1,y=>{wohnung(y,1);
 // Matratzenlager
 [[-4,6.3,'#ff7fb8',.08],[-2.2,6.1,'#2f5fa8',-.14],[-.3,6.4,'#22a86b',.1]].forEach(([x,z,c,ry],i)=>{kBox(x,y,z,1.3,.2,2.2,'#e9e6ea',1,ry);kBox(x+sin(ry)*-.3,y+.2,z-.3,1.34,.08,1.4,c,0,ry);kP('sph 5 4',M4(x+sin(ry)*.8,y+.3,z+.8,0,ry,0,.45,.14,.27),'#fff6ea')});
 // Sockenberg
 kCyl(4.4,y,5.9,1.25,.75,'#b9a78c',14,.15,2);for(let i=0;i<46;i++){const a=i*2.4,q=(i%12)/12*1.25,x=4.4+cos(a)*q,z=5.9+sin(a)*q,h=.78*(1-q/1.35),c=BF[i%6];kBox(x,y+h,z,.13,.09,.34,c,0,a);kBox(x+cos(a)*.1,y+h+.01,z-sin(a)*.1,.22,.08,.13,c,0,a)}
 boden(1,'socken',4.1,3.9,2.4,2.4,.03);boden(1,'socken',-6.5,-1,1.8,1.8,.034,1.4);dg(H,'bsocke',3,5.2,1);
 // Tischfussball
 for(const a of[-1,1])for(const b of[-1,1])kBox(6.5+a*.7,y,-.6+b*.36,.1,.7,.1,DU,0);kBox(6.5,y+.6,-.6,1.6,.2,.95,'#8a2f4a',2);boden(1,'kicker',6.5,-.6,1.45,.8,.815);for(const b of[-1,1])kBox(6.5,y+.8,-.6+b*.44,1.6,.14,.07,DU,0);for(const a of[-1,1])kBox(6.5+a*.77,y+.8,-.6,.07,.14,.82,DU,0);
 for(let i=0;i<4;i++){const x=5.98+i*.35;kBox(x,y+1,-.6,.04,.04,1.3,'#c7cedd',0);for(const s of[-1,0,1])kBox(x,y+.87,-.6+s*.24,.07,.18,.07,i%2?'#e8364f':'#2f5fa8',0);kBox(x,y+.99,-.6+(i%2?.7:-.7),.07,.07,.16,'#22222a',0)}
 // Bandecke
 boden(1,'perser',1,-5.9,4.4,2.9,.03);kP('cyl 10 1',M4(1,y+.5,-6.35,PI/2,0,0,.5,.45,.5),'#e8364f');kP('cyl 10 1',M4(1,y+.5,-5.9,PI/2,0,0,.46,.02,.46),'#fff6ea');kP('cyl 12 1',M4(.3,y+.62,-6.2,.2,0,0,.3,.22,.3),'#e8364f');kP('cyl 12 1',M4(1.75,y+.55,-6.15,.2,0,0,.34,.3,.34),'#e8364f');
 for(const[x,c]of[[0,'#ffd23d'],[2.1,'#ffd23d']]){kCyl(x,y,-6.0,.025,1.15,'#c7cedd',6,1,0);kP('cyl 10 1',M4(x,y+1.15,-6.0,.12,0,0,.34,.02,.34),c)}
 if(!kS){const[X,Z]=kW(1,-6.3);addS({t:1,x:X,z:Z,r:.9,y0:fr.y+y,y1:fr.y+y+.9,th:1})}kCyl(1,y,-6.95,.24,.45,'#22222a',10,1,0);dg(H,'bdrum',1,-5.2,1);
 for(const x of[-2.2,3.9]){kBox(x,y,-7.3,1,.85,.55,'#22222a',2);kBox(x,y+.08,-7.01,.84,.6,.02,'#5a5566',0);kBox(x,y+.74,-7.01,.6,.05,.02,'#e8b02a',0)}
 kP('cyl 10 1',M4(-3.3,y+.5,-6.6,PI/2-.15,0,0,.36,.1,.44),'#22a86b');kBox(-3.3,y+.7,-6.66,.1,.85,.06,DU,0);kBox(-3.3,y+1.53,-6.66,.18,.2,.06,'#30241a',0);
 kCyl(2.6,y,-4.9,.02,1.3,'#8f99b3',6,1,0);kP('sph 5 4',M4(2.6,y+1.35,-4.9,0,0,0,.09),'#3a3346');kCyl(2.6,y,-4.9,.22,.04,'#22222a',10,1,0);
 bild(1,'eier',.8,2.78,hint,0,4.6,.7);bild(1,'kette',-4,2.95,vorn,PI,6,.7);bild(1,'kette',2.4,2.95,vorn,PI,6,.7);
 // Pizza und Flaschen
 for(let i=0;i<6;i++){kBox(.6,y+i*.09,.4,.75,.08,.75,'#e8d6b0',0,wRnd(i+7)*.6);}boden(1,'pizza',.6,.4,.6,.6,.545,wRnd(12)*.6);if(!kS){const[X,Z]=kW(.6,.4);addS({t:0,x:X,z:Z,hx:.38,hz:.38,y0:fr.y+y,y1:fr.y+y+.54,c:fr.c,s:fr.s,th:1})}
 for(const[x,z,r]of[[-4.4,.2,.4],[2,4.4,2],[-1,4.3,-.7]]){kBox(x,y,z,.75,.08,.75,'#e8d6b0',0,r);boden(1,'pizza',x,z,.6,.6,.09,r)}
 boden(1,'pizza',3,-1,.6,.6,.815,.3);for(let i=0;i<5;i++)kCyl(2.55+i*.22,y+.8,-1.3+(i%2)*.55,.06,.24,i%2?'#22a86b':'#ff8a3a',8,.5,0);
 // Wände
 bild(1,'putz',links,1.7,0,PI/2,1.15,1.35);bild(1,'poster0',rechts,1.75,0,-PI/2,1.2,1.53);bild(1,'poster1',-1.67,1.75,vorn,PI,1.05,1.34);bild(1,'poster0',5.01,1.75,vorn,PI,1.05,1.34);bild(1,'poster1',links,1.75,-3.71,PI/2,1.05,1.34);
 // Wäscheständer
 for(const a of[-1,1]){kBox(9,y+1,.6+a*.3,1.8,.04,.04,'#c7cedd',0);kBox(9+a*.85,y,.6,.05,1,.6,'#c7cedd',2)}for(let i=0;i<8;i++)kBox(8.3+i*.2,y+.58,.6+(i%2?.3:-.3),.13,.42,.05,BF[i%6],0);
 topf(y,-4.2,-7.2,.9,'#a8a04a');kBox(-6.2,y,.2,.9,.35,.9,'#7a4fd0',2);kP('sph 5 4',M4(-6.2,y+.4,.2,0,0,0,.55,.22,.55),'#7a4fd0');
});

// ── 2: Familie Hürlimann ──
raum(H,2,y=>{wohnung(y,2);
 // Esstisch für viele
 boden(2,'perser',3.3,-.8,5.2,3.2,.03);M_.tisch(H,3.3,-.8,2,3.4,1.3,2);for(let i=0;i<4;i++)for(const s of[-1,1])M_.stuhl(H,2.1+i*.8,-.8+s*.95,2,s>0?PI:0,BF[(i+(s>0?2:0))%6]);
 for(let i=0;i<4;i++)for(const s of[-1,1]){kP('cyl 12 1',M4(2.1+i*.8,y+.8,-.8+s*.38,0,0,0,.2,.025,.2),'#fff');kP('cyl 8 1',M4(2.35+i*.8,y+.8,-.8+s*.22,0,0,0,.06,.13,.06),BF[i])}kP('cyl 10 1',M4(3.3,y+.8,-.8,0,0,0,.34,.24,.34),'#b8322f');kP('dom 8',M4(3.3,y+1.04,-.8,0,0,0,.34,.14,.34),'#8f99b3');
 kBox(5.6,y+.4,-.8,.5,.06,.5,'#ff9ecb',0);for(const a of[-1,1])for(const b of[-1,1])kBox(5.6+a*.2,y,-.8+b*.2,.06,.7,.06,DU,0);kBox(5.82,y+.46,-.8,.06,.5,.5,'#ff9ecb',0);
 // Kinderzimmer vorne
 wand(y,-3.6,4.1,2.6,.12,.85,'#8fd8ff');wand(y,3.6,4.1,4,.12,.85,'#8fd8ff');boden(2,'spielt',-1.6,5.9,5,3.1,.03,PI);
 for(let i=0;i<18;i++){const a=i*TAU/18,x=-1.6+cos(a)*2,z=5.9+sin(a)*1.05,w=atan2(cos(a)*1.05,-sin(a)*2);kBox(x,y+.033,z,.5,.02,.07,DU,0,w);}
 for(const q of[-.13,.13])for(let i=0;i<18;i++){const a=(i+.5)*TAU/18,b=TAU/36,x0=-1.6+cos(a-b)*(2+q),z0=5.9+sin(a-b)*(1.05+q),x1=-1.6+cos(a+b)*(2+q),z1=5.9+sin(a+b)*(1.05+q);kBox((x0+x1)/2,y+.053,(z0+z1)/2,.035,.025,hypot(x1-x0,z1-z0),'#8f99b3',0,atan2(x1-x0,z1-z0))}
 dg(H,'bzug',-1.6,4.6,2);
 for(const[x,z,n]of[[1.6,6.6,6],[2.1,6.2,3],[1.7,5.6,2]])for(let i=0;i<n;i++)kBox(x,y+i*.22,z,.24,.22,.24,BF[(i+n)%6],0,i*.3);for(let i=0;i<10;i++)kBox(1+wRnd(i+60)*2,y+.02,4.6+wRnd(i+71)*1.4,.2,.14,.2,BF[i%6],0,i);kP('pri',M4(1.7,y+.44,5.6,0,0,0,.3,.22,.24),'#e8364f');
 // Stockbett
 for(const a of[-1,1])for(const b of[-1,1])kBox(4.45+a*1.05,y,7.05+b*.55,.1,1.9,.1,DU,0);for(const[h,c]of[[.3,'#e8364f'],[1.3,'#2f5fa8']]){kBox(4.45,y+h,7.05,2.2,.14,1.15,DU,2);kBox(4.45,y+h+.14,7.05,2.1,.14,1.05,'#fff',0);kBox(4.2,y+h+.25,7.05,1.5,.07,1.09,c,0);kBox(5.25,y+h+.28,7.05,.4,.12,.7,'#fff6ea',0)}for(let i=0;i<5;i++)kBox(3.35,y+.25+i*.3,6.45,.05,.05,.45,HO,0);
 // Teddy-Pinguin, Spielkiste, Ball
 kP('sph 5 4',M4(-4.3,y+.4,5.2,0,0,0,.34,.42,.3),'#22243c');kP('sph 5 4',M4(-4.2,y+.35,5.2,0,0,0,.28,.32,.22),'#fff');kP('sph 5 4',M4(-4.3,y+.9,5.2,0,0,0,.24),'#22243c');kP('cyl 8 0',M4(-4.08,y+.86,5.2,0,0,-PI/2,.07,.18,.07),'#ffa21a');for(const q of[-1,1])kP('sph 6 4',M4(-4.1,y+.98,5.2+q*.1,0,0,0,.05),'#fff');
 kBox(-4.6,y,7.2,1.3,.5,.7,'#ffb81c',2);for(let i=0;i<6;i++)kP('sph 6 4',M4(-5.05+i*.18,y+.55,7.15+(i%2)*.15,0,0,0,.13),BF[i]);kP('sph 8 5',M4(3.2,y+.24,4.8,0,0,0,.24),'#e8364f');
 // Schuhreihe nach Grösse
 kBox(-11.45,y,-.2,.5,.05,3.2,DU,0);for(let i=0;i<9;i++){const s=1-i*.075,z=-1.6+i*.34;for(const q of[-1,1])kBox(-11.42,y+.05,z+q*.08*s,.4*s,.15*s,.13*s,BF[i%6],0)}bild(2,'schuh',links,.72,-.2,PI/2,1.6,.4);
 kBox(-11.6,y+1.25,-.2,.08,.08,1.6,DU,0);for(let i=0;i<5;i++)kBox(-11.5,y+.85+(i%2)*.05,-.85+i*.33,.14,.46-i*.03,.24,BF[(i+2)%6],0);
 // Spielzeugregal und Bücher rechts
 M_.regal(H,11.4,.3,2.4,-PI/2,2,BF,2);for(let i=0;i<3;i++)kP('sph 6 4',M4(11.4,y+1.3,-.4+i*.7,0,0,0,.2),BF[i+1]);boden(2,'klecks',8.8,.4,1.2,1.2,.032);tischli(y,8.8,.4,1.1,.8,.45,'#8fd8ff');for(let i=0;i<4;i++)kCyl(8.45+i*.22,y+.45,.4,.035,.14,BF[i],6,1,0);M_.stuhl(H,8.8,1.15,2,PI,'#e8364f',.2);M_.stuhl(H,8.8,-.35,2,0,'#22a86b',.2);
 // Wände
 ['kz0','kz1','kz2','kz3'].forEach((n,i)=>bild(2,n,[-1.67,1.67,-5.01,5.01][i],1.62+(i%2)*.12,vorn,PI,.95,.72));bild(2,'foto',rechts,1.75,0,-PI/2,1.5,1.12);bild(2,'regel',-1.67,1.75,hint,0,1.2,.94);bild(2,'kz2',links,1.7,-3.71,PI/2,.95,.72);bild(2,'kz0',rechts,1.7,3.71-7.42,-PI/2,.95,.72);
 topf(y,-4.2,-7.2,1.1);topf(y,11.2,2,1.1);
});

// ── 3: Tante Käthi ──
raum(H,3,y=>{wohnung(y,3);
 // Blumentapete: Felder zwischen den Fenstern und Borte darüber
 for(const x of[-1.67,1.67,-5.01,5.01]){bild(3,'tapete',x,1.2,-7.70,0,1.32,2.36);bild(3,'tapete',x,1.2,7.70,PI,1.32,2.36)}
 for(const z of[0,-3.71]){bild(3,'tapete',-11.70,1.2,z,PI/2,1.66,2.36);bild(3,'tapete',11.70,1.2,z,-PI/2,1.66,2.36)}
 for(let i=0;i<5;i++){bild(3,'borte',-8.6+i*4.3,2.78,7.70,PI,4.3,.72);if(i<4)bild(3,'borte',-8.6+i*4.3,2.78,-7.70,0,4.3,.72)}for(let i=0;i<3;i++){bild(3,'borte',-11.70,2.78,-5.1+i*5.1,PI/2,5.1,.72);if(i)bild(3,'borte',11.70,2.78,-5.1+i*5.1,-PI/2,5.1,.72)}
 // Teppiche, Häkeldecken
 boden(3,'perser',-2,0,5.4,4.4,.03);boden(3,'perser',3.5,-.6,3.4,3.4,.032,.3);kBox(-2,y+1.02,2.19,1.3,.03,.26,'#fffaf0',0);boden(3,'deckli',-2,2.19,.5,.5,1.055);for(const q of[-1,1])boden(3,'deckli',-2+q*1.08,1.8,.42,.42,.73);boden(3,'deckli',-2.5,-2.4,.6,.6,.52);
 // Teetisch
 kCyl(3.5,y,-.6,.12,.7,DU,8,1,0);kCyl(3.5,y+.7,-.6,.85,.07,'#c98f52',20,1,2);boden(3,'deckli',3.5,-.6,1.5,1.5,.915);
 kP('sph 8 5',M4(3.5,y+.98,-.6,0,0,0,.21,.19,.21),'#fff');kP('cyl 8 .6',M4(3.66,y+.95,-.6,0,0,-.9,.06,.26,.06),'#fff');kP('tor 10 .2',M4(3.28,y+.98,-.6,PI/2,0,0,.1),'#fff');kP('sph 6 4',M4(3.5,y+1.19,-.6,0,0,0,.06),'#d85a7a');
 for(const[x,z]of[[3.05,-.3],[3.9,-1],[3.1,-1.05]]){kP('cyl 12 1',M4(x,y+.79,z,0,0,0,.15,.02,.15),'#d85a7a');kP('cyl 10 1.3',M4(x,y+.81,z,0,0,0,.065,.1,.065),'#fff')}kP('cyl 10 1',M4(3.95,y+.8,-.3,0,0,0,.24,.14,.24),'#c9822e');kP('cyl 10 1',M4(3.95,y+.94,-.3,0,0,0,.24,.05,.24),'#ff9ecb');kP('sph 6 4',M4(3.95,y+1.03,-.3,0,0,0,.06),'#e8364f');
 for(const[x,z,r]of[[2.2,-.6,PI/2],[4.8,-.6,-PI/2],[3.5,.7,PI]]){M_.stuhl(H,x,z,3,r,'#a84a6a');boden(3,'deckli',x,z,.4,.4,.39)}
 // Porzellan-Pinguine: Vitrine
 kBox(3.9,y,-7.35,2.6,.8,.55,'#6b4526',2);kBox(3.9,y+.8,-7.35,2.7,.05,.6,'#fffaf0',0);kBox(-1.67,y,-7.45,1.3,.5,.45,'#6b4526',2);for(const q of[-1,1])kBox(-1.67+q*.63,y+.5,-7.45,.05,1.4,.4,'#6b4526',0);for(const h of[.95,1.4,1.88])kBox(-1.67,y+h,-7.45,1.3,.04,.42,'#6b4526',0);
 const pg=(x,h,z,s)=>{kP('sph 5 4',M4(x,y+h+.13*s,z,0,0,0,.09*s,.14*s,.08*s),'#2f3f7a');kP('sph 5 4',M4(x,y+h+.11*s,z+.035*s,0,0,0,.065*s,.1*s,.06*s),'#fff');kP('cyl 5 0',M4(x,y+h+.2*s,z+.07*s,PI/2,0,0,.025*s,.07*s,.025*s),'#ffa21a')};
 for(let i=0;i<9;i++)pg(2.8+i*.27,.85,-7.3+(i%2)*.1,1+.5*wRnd(i+90));for(let i=0;i<9;i++)pg(-2.1+(i%3)*.43,[.5,.99,1.44][i/3|0],-7.36,1+.2*(i%2));
 // Kuckucksuhr
 bild(3,'uhr',1.67,2.0,-7.66,0,.8,.96);for(const q of[-.14,.14]){kBox(1.67+q,y+.95,-7.64,.015,.6,.015,'#8f99b3',0);kP('cyl 8 .5',M4(1.67+q,y+.78,-7.64,0,0,0,.07,.2,.07),'#8a6238')}dg(H,'bkuck',1.67,-6.6,3);
 // Schaukelstuhl und Wolle
 for(const q of[-1,1]){kBox(2.6+q*.32,y,5.8,.07,.08,1.1,DU,0);kBox(2.6+q*.32,y+.08,6.0,.07,.4,.07,DU,0);kBox(2.6+q*.34,y+.62,5.75,.09,.06,.75,DU,0)}kBox(2.6,y+.4,5.75,.75,.14,.75,'#a84a6a',2);kP('box',M4(2.6,y+.95,6.2,.25,0,0,.75,1,.12),'#a84a6a');boden(3,'deckli',2.6,5.75,.6,.6,.545);
 kCyl(3.8,y,5.6,.25,.28,'#c9965a',10,1.2,0);for(let i=0;i<5;i++)kP('sph 6 4',M4(3.7+(i%3)*.12,y+.36+(i>2?.1:0),5.55+(i%2)*.13,0,0,0,.12),BF[(i+4)%6]);for(const q of[-1,1])kP('cyl 5 1',M4(3.8,y+.3,5.6,.3,0,q*.5,.012,.55,.012),'#c7cedd');kP('sph 5 4',M4(1.5,y+.16,4.9,0,0,0,.16),'#d85a7a');kBox(2.1,y+.01,5.0,1.1,.012,.025,'#d85a7a',0,-.15);
 // viele Pflanzen
 for(const[x,z,s]of[[-4.3,7.2,1.3],[-3.4,7.3,.8],[-.6,7.2,1.1],[5.8,7.1,1.5],[6.5,7.3,.9],[11.2,.9,1.3],[11.2,-1.6,1.5],[-4.2,-7.2,1.3],[.4,-7.3,.9],[-11.2,-1.2,1.4],[-5.4,6.8,1.4]])topf(y,x,z,s);
 tischli(y,.9,6.9,1,.5,.6);topf(y+.6,.65,6.9,.55);topf(y+.6,1.15,6.9,.65);for(const x of[-5,2]){kBox(x,y+2.4,6.2,.02,.8,.02,DU,0);topf(y+2.05,x,6.2,.7)}
 bild(3,'spruch',-1.67,1.75,7.66,PI,1.15,.63);bild(3,'pingfoto',rechts,1.75,0,-PI/2,.95,.95);bild(3,'pingfoto',links,1.75,0,PI/2,.95,.95);bild(3,'pingfoto',5.01,1.75,7.66,PI,.9,.9);bild(3,'spruch',rechts,1.75,-3.71,-PI/2,1.15,.63);
});

// ── 4: Bastelkeller ──
raum(H,4,y=>{wohnung(y,4);
 boden(4,'beton',1.6,5.4,7,4.4,.03);boden(4,'beton',-1,-6,8,3.2,.032);boden(4,'beton',8.6,-.2,5.6,4.6,.034);
 bild(4,'keller',rechts,1.75,0,-PI/2,1.7,.49);bild(4,'keller',-1.67,2.78,7.68,PI,2.2,.63);
 // Werkbank mit Werkzeugwand (hinten)
 kBox(-1,y+.82,-7.25,5,.12,.85,'#c98f52',2);for(const x of[-3.35,-1,1.35])kBox(x,y,-7.25,.14,.82,.7,'#6b4526',2);bild(4,'werkz',-1.9,2.76,hint,0,1.6,.8);bild(4,'werkz',.3,2.76,hint,0,1.6,.8);bild(4,'werkz',-1.67,1.65,-7.66,0,1.3,.65);bild(4,'plan',1.67,1.7,hint,0,1.25,.94);
 kBox(-2.9,y+.94,-7,.3,.22,.25,'#5a5566',0);kBox(-2.9,y+1.02,-6.82,.34,.06,.06,'#8f99b3',0);kBox(-1.6,y+.94,-7.2,.55,.26,.3,'#e8364f',0);kBox(-1.6,y+1.2,-7.2,.36,.06,.05,'#22222a',0);
 kBox(-.4,y+.94,-7.1,.08,.06,.5,HO,0,.6);kBox(-.55,y+.94,-6.9,.28,.1,.12,'#5a5566',0,.6);for(let i=0;i<6;i++)kCyl(.4+i*.18,y+.94,-7.35+(i%2)*.14,.06,.14+.04*(i%3),BF[i],8,1,0);
 // halbfertige Rakete
 const rx=1.6,rz=5.1;kCyl(rx,y,rz,.72,.28,'#5a5566',14,.9,2);kCyl(rx,y+.28,rz,.5,1.9,'#e9ecf0',16,1,2);kCyl(rx,y+.8,rz,.515,.22,'#e8364f',16,1,0);kCyl(rx,y+2.18,rz,.5,.06,'#8f99b3',16,.9,0);for(let i=0;i<5;i++)kBox(rx+cos(i*1.3)*.25,y+2.24,rz+sin(i*1.3)*.25,.03,.25+.08*(i%3),.03,BF[i],0,i);
 kP('tor 10 .15',M4(rx,y+1.5,rz-.5,PI/2,0,0,.2),'#e8b02a');kP('cyl 10 1',M4(rx,y+1.5,rz-.46,-PI/2,0,0,.18,.06,.18),'#7fd0f0');for(const[a,b]of[[-1,0],[1,0],[0,1]])kP('box',M4(rx+a*.66,y+.25,rz+b*.66,b*-.35,0,a*.35,a?.45:.08,.8,b?.45:.08),'#e8364f');
 kP('cyl 10 0',M4(rx+1.5,y+.42,rz+.9,0,0,1.35,.48,.95,.48),'#e8364f');kBox(rx-.4,y,rz-1.3,.8,.07,.42,'#e8364f',0,.5);bild(4,'rak',rx,1.25,rz-.77,PI,.9,.39);kBox(rx,y,rz-.74,.06,1.05,.04,DU,0);
 for(const q of[-.22,.22])kP('box',M4(rx-1.15+.0,y,rz+q,0,0,-.22,.06,2.3,.06),HO);for(let i=0;i<6;i++)kBox(rx-1.11+i*.072,y+.25+i*.33,rz,.06,.05,.46,HO,0);
 dg(H,'brak',rx,3.6,4);
 // Seifenkiste
 kBox(-3.2,y+.25,5.6,.95,.4,1.9,'#2f5fa8',2);kBox(-3.2,y+.3,6.75,.7,.28,.4,'#2f5fa8',0);kBox(-3.2,y+.65,5.2,.7,.2,.6,HO,0);kP('tor 8 .15',M4(-3.2,y+.92,5.75,1.1,0,0,.22),'#22222a');kBox(-3.2,y+.65,6.1,.2,.02,1,'#ffd23d',0);
 for(const a of[-1,1])for(const b of[-1,1]){kP('cyl 10 1',M4(-3.2+a*.5,y+.28,5.6+b*.7,0,0,-a*PI/2,.28,.14,.28),'#22222a');kP('cyl 8 1',M4(-3.2+a*.64,y+.28,5.6+b*.7,0,0,-a*PI/2,.09,.03,.09),'#ffd23d')}kBox(-3.2,y+.3,4.64,.45,.3,.02,'#fff6ea',0);
 // Farbkübel
 [[4.4,6.9],[4.9,6.6],[5.4,7],[4.9,7.2],[4.2,4.3],[5.6,4.9]].forEach(([x,z],i)=>{kCyl(x,y,z,.23,.42,'#c7cedd',12,1.05,2);kP('cyl 12 1',M4(x,y+.42,z,0,0,0,.21,.02,.21),BF[i]);kBox(x,y+.25,z+.235,.06,.18,.02,BF[i],0)});kCyl(4.9,y+.42,6.9,.2,.36,'#c7cedd',10,1.05,0);
 boden(4,'klecks',4.7,5.6,2.4,2.4,.038);boden(4,'klecks',-1,4.2,1.6,1.6,.04,2);kP('box',M4(4.2,y+.05,5.4,0,.8,0,.06,.04,.7),HO);
 // Sägebock, Bretter, Kiste mit Schrauben
 for(const x of[7.8,9.6]){kBox(x,y+.6,.4,.12,.12,.9,HO,0);for(const a of[-1,1])for(const b of[-1,1])kP('box',M4(x,y,.4+b*.38,0,0,a*.25,.07,.64,.07).premultiply(M4(a*.16,0,0)),DU)}kBox(8.7,y+.72,.4,2.6,.08,.6,'#dcae72',2);kP('box',M4(8.4,y+.95,.4,0,0,.25,.6,.3,.03),'#c7cedd');
 for(let i=0;i<5;i++)kBox(11.3-i*.04,y+i*.09,-1.4,.5,.08,2.4-i*.2,i%2?'#dcae72':HO,i<1?2:0);for(let i=0;i<14;i++)kP('sph 6 4',M4(8.2+wRnd(i+20)*1.6,y+.02,1.2+wRnd(i+33),0,0,0,.1,.03,.08),'#e8c88a');
 kBox(6.6,y,7.3,1,.55,.6,HO,2);for(let i=0;i<9;i++)kP('cyl 6 1',M4(6.2+i*.1,y+.55,7.2+(i%3)*.09,(i%2)*.3,0,.2,.025,.22,.025),'#8f99b3');M_.stuhl(H,-1,-6,4,PI,'#5a5566',.4);
});

// ── 5: Dachgarten ──
raum(H,5,y=>{
 boden(5,'rasen',-2.6,2.8,8.4,8,.02);boden(5,'rasen',3.9,.6,4.4,4,.024);
 // Hochbeete
 [[-9.6,-5,0],[-9.6,-2,1],[-9.6,1,2],[-5.6,-5,3],[-2.2,-5,4],[1.2,-5,5]].forEach(([x,z,k])=>{kBox(x,y,z,2.4,.55,1.3,DU,2);kBox(x,y+.55,z,2.2,.03,1.1,'#4a3020',0);for(let i=0;i<8;i++){const a=x-.8+(i%4)*.55,b=z-.28+(i/4|0)*.56;
  if(k%3===0){kP('sph 5 4',M4(a,y+.7,b,0,i,0,.2,.15,.2),'#5aa84a')}else if(k%3===1){kBox(a,y+.55,b,.03,.45,.03,'#2f8f3e',0);kP('sph 6 4',M4(a,y+1.02,b,0,0,0,.11),BF[(i+k)%6])}else{kP('cyl 6 0',M4(a,y+.57,b,0,i,0,.12,.38,.12),'#2f8f3e');kP('sph 6 4',M4(a+.1,y+.66,b+.07,0,0,0,.08),i%2?'#e8364f':'#ff7a1a')}}});
 kP('sph 8 5',M4(-9.2,y+.8,1,0,0,0,.45,.34,.45),'#ff7a1a');kBox(-9.2,y+1.1,1,.07,.16,.07,'#2f7d5b',0);
 // Liegestühle und Sonnenschirm, Blick zur Strasse
 for(const[i,x]of[-2.6,-.6,2.6].entries()){const c=BF[[0,2,3][i]];kBox(x,y+.22,5.5,.8,.1,1.3,c,2);kP('box',M4(x,y+.3,4.95,-.65,0,0,.8,.9,.09),c);for(const a of[-1,1]){kBox(x+a*.38,y,5.95,.07,.25,.07,DU,0);kBox(x+a*.38,y,5,.07,.25,.07,DU,0);kBox(x+a*.44,y+.45,5.4,.08,.05,.9,DU,0)}kBox(x,y+.32,5.6,.82,.015,.2,'#fff',0)}
 kCyl(1,y,5.2,.04,2.3,'#e9e6ea',6,1,0);kCyl(1,y,5.2,.3,.08,'#5a5566',10,1,0);kP('cyl 10 0',M4(1,y+2.15,5.2,0,0,0,1.4,.45,1.4),'#ff6f61');tischli(y,1,6.4,.6,.6,.45,'#fff6ea');for(const q of[-1,1])kCyl(1+q*.14,y+.45,6.4,.06,.18,q>0?'#ff8a3a':'#8fe08a',8,1.2,0);
 // Grill und Festbank
 kP('dom 8',M4(5.2,y+.95,.2,PI,0,0,.5,.34,.5),'#22222a');kCyl(5.2,y+.95,.2,.5,.03,'#5a5566',14,1,0);for(let a=0;a<3;a++){const w=a*TAU/3;kP('box',M4(5.2+cos(w)*.32,y,.2+sin(w)*.32,sin(w)*.18,0,-cos(w)*.18,.05,.65,.05),'#22222a')}
 if(!kS){const[X,Z]=kW(5.2,.2);addS({t:1,x:X,z:Z,r:.55,y0:fr.y+y,y1:fr.y+y+.95,th:1})}for(let i=0;i<5;i++)kP('cyl 8 1',M4(4.9+i*.15,y+1.02,.02,PI/2,0,0,.05,.38,.05),'#c9582e');kBox(5.2,y+.975,.2,.6,.012,.55,hdr(1.6,.45,.12),0);dg(H,'bgrill',5.2,1.2,5);
 tischli(y,3.2,-1,1.9,.8,.75,'#c98f52');for(const s of[-1,1])tischli(y,3.2,-1+s*.75,1.9,.35,.42);kCyl(2.7,y+.75,-1,.07,.3,'#e8364f',8,.6,0);kCyl(3.0,y+.75,-.9,.07,.3,'#ffc22e',8,.6,0);kP('cyl 10 1',M4(3.7,y+.75,-1,0,0,0,.25,.03,.25),'#fff');
 // Taubenschlag
 for(const a of[-1,1])for(const b of[-1,1])kBox(-8+a*.7,y,6.2+b*.45,.1,1,.1,DU,0);kBox(-8,y+1,6.2,1.8,1,1.2,'#c98f52',2);kP('pri',M4(-8,y+2,6.2,0,0,0,2.1,.6,1.4),'#b8322f');for(let i=0;i<3;i++){kBox(-8.55+i*.55,y+1.35,5.585,.26,.34,.02,'#30241a',0);kBox(-8.55+i*.55,y+1.3,5.5,.34,.05,.2,HO,0)}bild(5,'taub',-8,1.14,5.58,PI,.55,.23);
 const taube=(x,h,z,r)=>{kP('sph 6 4',M4(x,y+h+.14,z,0,r,0,.13,.13,.2),'#9aa4bc');kP('sph 6 4',M4(x+sin(r)*.16,y+h+.3,z+cos(r)*.16,0,0,0,.08),'#7f8aa6');kP('cyl 5 0',M4(x+sin(r)*.23,y+h+.3,z+cos(r)*.23,PI/2,r,0,.03,.09,.03),'#ffa21a')};
 taube(-8.55,1.35,5.5,PI);taube(-7.45,1.35,5.5,PI+.5);taube(-8,2.55,6.2,2);taube(-6.6,0,5.6,1.2);taube(-6.2,0,6.5,3.9);taube(-7,0,4.8,5);dg(H,'btaub',-6.8,5.4,5);
 // Antennen, Lüftung, Wäsche
 for(const[x,z,h]of[[5.4,-6.6,3.6],[-7.6,-7,2.8],[3.8,-7.1,2.2]]){kCyl(x,y,z,.05,h,'#8f99b3',6,1,0);for(let i=0;i<4;i++)kBox(x,y+h-.15-i*.28,z,1.1-i*.18,.04,.04,'#8f99b3',0)}kP('dom 8',M4(6.8,y+1.1,-7,1.1,0,0,.6,.3,.6),'#e9e6ea');kCyl(6.8,y,-7,.06,1.05,'#8f99b3',6,1,0);
 for(const[x,z]of[[-6,-1.5],[7.6,6]]){kBox(x,y,z,.9,.8,.9,'#8f99b3',2);kBox(x,y+.8,z,1.1,.1,1.1,'#5a5566',0)}
 for(const z of[-1.6,2.2]){kBox(9.2,y,z,.1,1.9,.1,DU,0);kBox(9.2,y+1.85,z,.7,.07,.07,DU,0)}for(const q of[-.3,.3]){kBox(9.2+q,y+1.84,.3,.025,.025,3.8,'#fff',0);for(let i=0;i<6;i++)kBox(9.2+q,y+1.2+(i%2)*.1,-1.2+i*.55+q*.4,.05,.64-(i%2)*.1,.34,BF[(i+(q>0?2:0))%6],0)}
 // Lichterketten an Masten
 for(const x of[-11.2,-3.8,3.6])for(const z of[3.4,7.4])kBox(x,y,z,.08,2.6,.08,DU,0);for(const z of[3.4,7.4])for(const x of[-7.5,-.1])bild(5,'lampi',x,2.3,z,0,7.4,.85);
 topf(y,11.1,7,1.6);topf(y,-11.2,4.2,1.4);topf(y,4.6,7.2,1.2);topf(y,11.2,3.4,1);
});

kRnd=kFase;
// ── Bewegtes: Spielzeugbahn und Kuckuck ──
{const B=(w,h,d,x,y,z,c)=>[new T.BoxGeometry(w,h,d),c,M4(x,y,z)],teile=[
  [B(.2,.14,.42,0,.1,0,'#2f5fa8'),B(.22,.18,.16,0,.26,-.12,'#e8364f'),B(.09,.16,.09,0,.25,.13,'#22222a'),B(.24,.06,.3,0,.03,0,'#22222a')],
  [B(.2,.14,.34,0,.12,0,'#ffc22e'),B(.14,.1,.14,0,.23,0,'#22a86b'),B(.24,.06,.24,0,.03,0,'#22222a')],
  [B(.2,.14,.34,0,.12,0,'#ff7fb8'),B(.12,.14,.12,0,.25,0,'#7a4fd0'),B(.24,.06,.24,0,.03,0,'#22222a')]].map(p=>raumDing(H,2,mesh(merge(p),SHINY),-1.6,.08,5.9));
 const zug=()=>teile.forEach((o,i)=>{const a=now*.7-i*.24,x=-1.6+cos(a)*2,z=5.9+sin(a)*1.05,[X,Z]=hsW(H,x,z);o.position.x=X;o.position.z=Z;o.rotation.y=H.w+atan2(-sin(a)*2,cos(a)*1.05)});zug();raumLeben(H,2,zug);
 const ku=raumDing(H,3,mesh(merge([[new T.SphereGeometry(.07,8,6),'#ffc22e',M4(0,0,0)],[new T.ConeGeometry(.03,.09,6),'#e8364f',M4(0,0,.09,PI/2)]]),SHINY),1.67,2.26,-7.72);
 raumLeben(H,3,()=>{const t=now%6,v=t<1.2?abs(sin(t*PI/.4)):0,[X,Z]=hsW(H,1.67,-7.74+v*.24);ku.position.x=X;ku.position.z=Z;ku.visible=v>.15})}
A.fertig();

// ── Benutzbares ──
Object.assign(LBT,{bbrief:'Briefkasten durchwühlen',bsonne:'Sturmklingeln',bsocke:'Socke suchen',bdrum:'Schlagzeug verprügeln',bzug:'Zugpfeife ziehen',bkuck:'Kuckuck ärgern',brak:'Rakete zünden',bgrill:'Wurst klauen',btaub:'Tauben füttern'});
const nur=(d,t,fn)=>{if(now<(d.t||0))return;d.t=now+t;fn()};
Object.assign(DTU,{
 bbrief:d=>nur(d,1.5,()=>{SFX.klick();puff(P.x,P.y+1,P.z,14,1.5,2);toast(pick(['Rechnung. Rechnung. Ein Fisch.','Postkarte: «Wetter nass. Bin auch nass.»','Ein Prospekt für Sockenpflege.','Mahnung von der Bibliothek, seit 1987.']))}),
 bsonne:d=>nur(d,4,()=>{SFX.trjing();setTimeout(()=>SFX.trjing(),250);setTimeout(()=>toast(pick(['«Wir kaufen nichts!»','«Kevin, mach du auf!» «Nein, DU!»','«Ich bin nicht da!»','«Die Pizza? Endlich!»'])),900)}),
 bsocke:d=>nur(d,1.5,()=>{SFX.plopp();confetti(P.x,P.y+1.5,P.z,14);toast(pick(['Eine linke. Schon wieder eine linke.','Zwei gleiche! Nein. Doch nicht.','Diese Socke hat zurückgeknurrt.','Ein Loch mit etwas Socke drumherum.']));gain(2)}),
 bdrum:d=>nur(d,2,()=>{for(let i=0;i<5;i++)setTimeout(()=>SFX.trommel(),i*170);puff(d.x,d.y+1.1,d.z,16,2,2);toast(pick(['BUMM TSCHAK! Die Nachbarn klopfen.','Ein Solo. Niemand hat darum gebeten.']));gain(2)}),
 bzug:d=>nur(d,3,()=>{SFX.tuut();puff(d.x,d.y+.6,d.z,18,1,2);toast(pick(['Nächster Halt: Sockenschublade.','Der Zug hat null Minuten Verspätung. Verdächtig.']))}),
 bkuck:d=>nur(d,3,()=>{for(let i=0;i<3;i++)setTimeout(()=>{tone(880,880,.14,.18,'triangle');setTimeout(()=>tone(700,700,.2,.18,'triangle'),170)},i*480);toast(pick(['Kuckuck! Es ist Teezeit. Wie immer.','Tante Käthi: «Er ist sensibel!»']))}),
 brak:d=>nur(d,6,()=>{SFX.rakete();puff(d.x,d.y+.3,d.z+1,50,3,3);setTimeout(()=>{SFX.pfrt();toast('Pfft. Halb gezündet, halb fertig.')},1100)}),
 bgrill:d=>nur(d,8,()=>{SFX.eat();S.en=min(magen(),S.en+15);puff(d.x,d.y+1.1,d.z-1,14,1,1.5);toast('Cervelat vom Dach. Schmeckt nach Freiheit und Taube.')}),
 btaub:d=>nur(d,3,()=>{SFX.federn();puff(d.x,d.y+.5,d.z,30,3,3);hearts(d.x,d.y+1,d.z,6);toast(pick(['Gurr. (Das heisst: mehr.)','Eine Taube notiert sich dein Gesicht.']));gain(2)})});
}
