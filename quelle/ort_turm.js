{ // ═════════ Orte: Spielzeugturm (Einpacken, Teddywerkstatt, Santas Büro) und Lagerhalle mit Galerie ═════════
const FA=ORT.fabrik,O=9.2,G=4.6,A=bildAtlas(2048),FL=[],F=(n,w,h,f)=>FL.push([n,w,h,f]);
// ── Malhilfen ──
const re=(x,c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},kr=(x,c,a,b,q,s=q)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,q,s,0,0,TAU);x.fill()},
 tx=(x,t,a,b,g,c,m=1e4)=>{x.fillStyle=c;x.font=g+'px "Lilita One",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,a,b,m)},
 li=(x,c,w,...p)=>{x.strokeStyle=c;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()},
 fl=(x,c,...p)=>{x.fillStyle=c;x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.fill()},
 stern=(x,c,a,b,q)=>fl(x,c,...[...Array(10)].map((_,i)=>{const w=i*PI/5,r=i%2?q*.45:q;return[a+sin(w)*r,b-cos(w)*r]})),
 schild=(n,w,h,t,bg,fg='#fff',u)=>F(n,w,h,x=>{re(x,'#fff6ea',0,0,w,h);re(x,bg,5,5,w-10,h-10);tx(x,t,w/2,u?h*.37:h*.54,u?h*.44:h*.56,fg,w-24);if(u)tx(x,u,w/2,h*.76,h*.22,fg,w-24)});
F('karte',660,340,x=>{re(x,'#8a5a30',0,0,660,340);re(x,'#2f6f9f',12,12,636,316);for(const[a,b,q,s]of[[120,120,75,50],[190,240,40,60],[340,110,60,40],[370,210,45,62],[500,110,100,55],[560,260,50,30]])kr(x,'#8fbf5a',a,b,q,s);kr(x,'#fff',330,30,190,28);
 x.setLineDash([14,10]);li(x,'#ffd23d',5,[330,48],[120,110],[195,250],[380,190],[340,120],[520,90],[570,255],[420,290],[330,48]);x.setLineDash([]);for(const[a,b]of[[120,110],[195,250],[380,190],[340,120],[520,90],[570,255]])stern(x,'#ff5a5a',a,b,13);
 tx(x,'FLUGROUTE  24.12.',330,34,30,'#1f3a5a');tx(x,'Nordpol',330,74,18,'#fff');tx(x,'Klapswil (2× Guetzli)',190,285,19,'#fff');tx(x,'Kamin zu eng!',530,150,19,'#fff');tx(x,'Umleitung: Möwen',470,315,18,'#ffd23d')});
F('sternk',300,260,x=>{re(x,'#c9962e',0,0,300,260);re(x,'#141c44',9,9,282,242);for(let i=0;i<70;i++)kr(x,'#fff',16+i*97%268,16+i*61%228,1+i%3*.5);
 const B=(n,p,u,v)=>{li(x,'#7fa8e8',3,...p);for(const[a,b]of p)stern(x,'#ffe27a',a,b,7);tx(x,n,u,v,19,'#fff')};B('Grosser Fisch',[[40,80],[80,55],[125,80],[80,105],[40,80],[22,62],[22,100],[40,80]],82,130);B('Kleine Socke',[[190,45],[215,45],[217,100],[255,115],[245,138],[193,115],[190,45]],225,160);B('Gipfeli',[[60,200],[90,170],[140,162],[185,175],[210,205]],135,225);tx(x,'STERNKARTE',150,26,22,'#ffd23d')});
F('unartig',256,330,x=>{re(x,'#5a6a8a',0,0,256,330);for(let i=0;i<4;i++){const b=8+i*80;re(x,'#c7cedd',10,b,236,74);re(x,'#fff6ea',48,b+8,160,38);tx(x,['UNARTIG A–C','UNARTIG D','UNARTIG E–Y','UNARTIG Z'][i],128,b+28,23,'#8a1f2a',150);re(x,'#30364d',98,b+54,60,10)}});
schild('unart',420,90,'UNARTIG (AUSZUG)','#8a1f2a','#fff','Rest im Keller. 14 Räume.');
schild('brav',160,80,'BRAV','#2f7d5b','#fff','alle');
schild('archiv',420,90,'WUNSCHLISTEN-ARCHIV','#6b4526','#ffd23d','Sortiert nach Krakeligkeit');
schild('buero',520,100,'SANTAS BÜRO','#a8242f','#ffd23d','Anklopfen. Danach Guetzli.');
schild('einp',520,100,'EINPACKSTATION','#1d6b49','#fff','Knoten auf eigene Gefahr');
schild('tape',260,120,'KLEBEBAND','#c9962e','#30241a','Wer klebt, bleibt.');
F('tapeb',512,320,x=>{const r=rng(77);for(let i=0;i<26;i++){const a=40+r()*430,b=30+r()*260,w=r()*TAU,l=30+r()*80;li(x,i%5===0?'#d8322f':'#e8d27a',12,[a,b],[a+cos(w)*l,b+sin(w)*l*.6])}for(const[a,b]of[[120,90],[360,220]]){x.strokeStyle='#c9962e';x.lineWidth=16;x.beginPath();x.arc(a,b,26,0,TAU);x.stroke()}});
schild('teddy',560,130,'TEDDY- & PUPPENWERKSTATT','#7a4fd0','#ffd23d','Jeder Bär bekommt zwei Augen. Meistens.');
F('bauplan',320,270,x=>{re(x,'#2f5fa8',0,0,320,270);for(let i=0;i<320;i+=32){re(x,'#3f74c0',i,0,2,270);re(x,'#3f74c0',0,i,320,2)}const c=(a,b,q,s=q)=>{x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();x.ellipse(a,b,q,s,0,0,TAU);x.stroke()};
 c(120,160,46,58);c(120,75,36);c(92,42,13);c(148,42,13);c(70,150,14,34);c(170,150,14,34);c(96,224,22,16);c(146,224,22,16);tx(x,'BAUPLAN BÄR',160,22,26,'#fff');li(x,'#ffd23d',3,[200,75],[150,70]);tx(x,'Kopf (1×)',255,75,20,'#ffd23d');li(x,'#ffd23d',3,[200,170],[150,168]);tx(x,'Bauch: viel',258,170,20,'#ffd23d');tx(x,'Arme: nicht vertauschen',228,252,17,'#fff',170)});
schild('augen',320,100,'AUGENKNÖPFE','#2f5fa8','#fff','Immer paarweise entnehmen');
schild('ersatz',420,90,'ERSATZTEILE','#b8322f','#fff','Linke Ohren: ausverkauft');
F('abc',300,260,x=>{re(x,'#fff6ea',0,0,300,260);tx(x,'QUALITÄTSKONTROLLE',150,30,26,'#7a1f1f',280);['Drücken: quietscht','Werfen: fliegt','Kuscheln: 10 Min.','Klapsen: hält!'].forEach((t,i)=>{re(x,'#22a86b',24,66+i*46,24,24);li(x,'#fff',5,[29,78+i*46],[35,85+i*46],[44,72+i*46]);tx(x,t,170,78+i*46,24,'#30241a',220)})});
F('gleis',192,288,x=>{re(x,'#7fb85a',0,0,192,288);x.strokeStyle='#8a6a42';x.lineWidth=26;x.beginPath();x.ellipse(96,144,64,104,0,0,TAU);x.stroke();for(let i=0;i<34;i++){const a=i/34*TAU,c=cos(a),s=sin(a);li(x,'#5a3b28',5,[96+c*52,144+s*92],[96+c*76,144+s*116])}for(const q of[-8,8]){x.strokeStyle='#c7cedd';x.lineWidth=4;x.beginPath();x.ellipse(96,144,64+q,104+q,0,0,TAU);x.stroke()}kr(x,'#4ac8e8',96,160,30,42);tx(x,'Bad Klaps',96,100,20,'#30241a')});
schild('fach',760,70,'SORTIERUNG NACH LÄNDERN','#2f5492','#ffd23d');
F('faecher',640,420,x=>{re(x,'#8a5a30',0,0,640,420);['SCHWEIZ','NORDPOL','SÜDPOL','ATLANTIS','BAD KLAPS','ALP','UNTERWEGS','HIER','DORT','???','MOND','RETOUR'].forEach((n,i)=>{const a=8+i%4*158,b=8+(i/4|0)*138;re(x,'#4a2e1a',a,b,150,128);for(let k=0;k<(i*7+3)%5+1;k++){const u=a+8+k*27,v=b+92-30-(k*13+i*7)%34;re(x,['#c98f52','#dcae72','#e8364f','#bfe6f5','#22a86b'][(i+k)%5],u,v,26,b+96-v);re(x,'#fff6ea',u+10,v,5,b+96-v)}re(x,'#fff6ea',a+10,b+100,130,24);tx(x,n,a+75,b+113,20,'#30241a',124)})});
F('etik',480,290,x=>{re(x,'#8a5a30',0,0,480,290);re(x,'#d9a66a',8,8,464,274);tx(x,'ADRESSETIKETTEN',240,34,30,'#5a2a10');[['Nordpol','3. Iglu links'],['Frau Zwicky','Tafel 3, Strand'],['An den Yeti','Bitte nicht öffnen'],['Ursli','Museum, Sockel']].forEach(([a,b],i)=>{const u=24+i%2*226,v=62+(i>>1)*108;re(x,'#fff',u,v,206,92);re(x,'#d8322f',u,v,206,10);tx(x,a,u+103,v+40,26,'#30241a',192);tx(x,b,u+103,v+70,21,'#2f5fa8',192);kr(x,'#d8322f',u+103,v+5,8)})});
schild('versand',480,100,'VERSANDBÜRO','#b8322f','#ffd23d','Porto zahlt das Rentier');
schild('waag',256,100,'WAAGE','#2f7d5b','#fff','Ehrlich bis 500 kg');
schild('nordv',420,130,'NORDPOL-VERSAND','#1f3a7a','#fff','Lieferzeit: eine Nacht');
schild('reiha',200,110,'REIHE A','#ffc22e','#30241a','Dinge');
schild('reihb',200,110,'REIHE B','#ffc22e','#30241a','Mehr Dinge');
F('lade',512,384,x=>{x.strokeStyle='#ffd23d';x.lineWidth=18;x.strokeRect(12,12,488,360);x.save();x.beginPath();x.rect(12,12,488,360);x.clip();for(let i=-8;i<18;i++)li(x,'rgba(255,210,61,.35)',14,[i*60,384],[i*60+384,0]);x.restore();re(x,'#30241a',106,150,300,84);tx(x,'LADEZONE',256,194,60,'#ffd23d')});
schild('paus',420,110,'SCHLAFECKE','#22304f','#ffd23d','Psst. Nachtschicht.');
schild('hut',360,90,'ERSATZ-ZIPFELMÜTZEN','#a8242f','#fff','Einheitsgrösse: zu gross');
schild('verp',420,90,'VERPACKUNGSMATERIAL','#6b4526','#fff','Luftpolster nicht platzen lassen!');
F('socken',256,192,x=>{li(x,'#8a5a30',4,[6,20],[250,34]);['#e8364f','#22a86b','#ffc22e','#2f5fa8'].forEach((c,i)=>{const a=30+i*56,b=28+i*3;re(x,c,a,b,26,84);kr(x,c,a+22,b+88,24,18);re(x,'#fff',a,b,26,16)})});
FL.sort((a,b)=>b[2]-a[2]).forEach(a=>A.feld(...a));
// ── Bauteile (nur innerhalb von raum) ──
const box=(x,y,z,w,h,d,c,ry=0)=>kBox(x,y,z,w,h,d,c,0,ry),fest=(x,y,z,w,h,d,c)=>kBox(x,y,z,w,h,d,c,2),
 ball=(x,y,z,sx,sy,sz,c)=>kP(max(sx,sy,sz)<.05?'oct':max(sx,sy,sz)<.2?'sph 6 4':'sph 8 6',M4(x,y,z,0,0,0,sx,sy,sz),c),
 rolle=(x,y,z,r,l,c,ry=0)=>kP('cyl 9 1',M4(x,y,z,0,ry,-PI/2,r,l,r),c),stab=(x,y,z,r,h,c,rx=0,rz=0)=>kP('cyl 5 1',M4(x,y,z,rx,0,rz,r,h,r),c),
 sperr=(x,y,z,w,h,d)=>{if(!kS){const[X,Z]=kW(x,z);addS({t:0,x:X,z:Z,hx:w/2,hz:d/2,y0:fr.y+y,y1:fr.y+y+h,c:cos(fr.w),s:sin(fr.w),th:1})}},
 gesch=(x,y,z,s,i,ry=0)=>{const F=['#e2263f','#ffc22e','#22a86b','#2f7bff','#f4f0ff','#ff6fae'];box(x,y,z,s,s*.75,s,F[i%6],ry);box(x,y,z,s*1.04,s*.77,s*.16,F[(i+3)%6],ry);box(x,y,z,s*.16,s*.77,s*1.04,F[(i+3)%6],ry)},
 karton=(x,y,z,w,h,d,i=0,ry=0)=>{box(x,y,z,w,h,d,['#c98f52','#dcae72','#b57c45'][i%3],ry);box(x,y+h,z,w*.16,.012,d*1.01,'#f0d9a8',ry)},
 baer=(x,y,z,s,c='#b0713f')=>{ball(x,y+s,z,s*.8,s,s*.7,c);ball(x,y+s*2.3,z,s*.65,s*.6,s*.6,c);for(const q of[-1,1]){ball(x+q*s*.45,y+s*2.8,z,s*.24,s*.24,s*.2,c);ball(x+q*s*.7,y+s*1.1,z,s*.25,s*.55,s*.25,c)}};

// ═════ Turm unten: Einpackstation ═════
raum(FA,0,y=>{
 // Papierrollenwand unter der Treppe, stufig wie die Stufen
 const P=['#e2263f','#22a86b','#2f7bff','#ffc22e','#ff6fae','#7a4fd0'];[[1.25,-23.5,3],[1.72,-22.9,2],[2.19,-22.2,2],[2.66,-21.5,1]].forEach(([h,x0,n],j)=>{for(let i=0;i<n;i++){const x=x0+i*1.12,c=P[(i+j*2)%6];rolle(x,y+h,-3.17,.19,.95,c);rolle(x+.3,y+h,-3.17,.196,.12,'#fff6ea');rolle(x-.06,y+h,-3.17,.05,1.07,'#e8c79a')}});
 // Packtisch
 fest(-22.5,y+.8,-2.95,2.6,.1,.7,'#c98f52');for(const a of[-23.7,-21.3])for(const b of[-3.2,-2.7])box(a,y,b,.1,.8,.1,'#7a4630');sperr(-22.5,y,-2.95,2.6,.9,.7);
 box(-22.6,y+.9,-2.9,1,.012,.6,'#e2263f',.12);gesch(-22.6,y+.91,-2.95,.36,2,.3);kP('tor 11 .3',M4(-23.3,y+.94,-2.8,0,0,0,.14),'#e8d27a');kP('tor 11 .3',M4(-23.45,y+.94,-3.05,0,0,0,.11),'#d8322f');
 for(const s of[-1,1]){box(-21.85,y+.9,-2.85,.34,.025,.04,'#c7cedd',s*.35);kP('tor 9 .3',M4(-21.65,y+.92,-2.85+s*.1,0,0,0,.07),'#2f5fa8')}for(let i=0;i<4;i++)box(-21.5,y+.9+i*.015,-3.05,.24,.012,.14,i%2?'#fff':'#f3e9c8',i*.3);
 // Rollen und Schachteln unter dem Tisch
 for(let i=0;i<3;i++)rolle(-23.55,y+.14+(i==2?.22:0),-3.1+(i==2?.12:i*.25),.12,1,P[i+1]);karton(-21.8,y,-2.95,.6,.45,.45,1);
 // Schleifenspender
 kP('cyl 9 .8',M4(-25,y,-2.9,0,0,0,.34,.1,.34),'#3a3346');stab(-25,y+.1,-2.9,.045,1.2,'#c9962e');['#e2263f','#ffc22e','#2f7bff'].forEach((c,i)=>{kP('cyl 11 1',M4(-25,y+.42+i*.28,-2.9,0,0,0,.3-i*.04,.17,.3-i*.04),c);box(-25+(.3-i*.04),y+.2+i*.28,-2.84,.02,.38,.09,c)});ball(-25,y+1.38,-2.9,.1,.1,.1,'#ffd23d');sperr(-25,y,-2.9,.55,1.4,.55);
 // Klebebandknäuel in der Ecke
 for(let i=0;i<5;i++)kP('tor 11 .25',M4(-28.02,y+.3,2.95,i*1.3,i*.9,i*.7,.26),i%2?'#e8d27a':'#c9a84e');ball(-28.02,y+.3,2.95,.22,.2,.22,'#d9c06a');sperr(-28.02,y,2.95,.55,.6,.55);
 // Papierregal rechts
 for(const z of[1.7,3.2])box(-17.85,y,z,.45,1.5,.07,'#7a4630');for(let j=0;j<3;j++){box(-17.85,y+.25+j*.55,2.45,.45,.05,1.45,'#c98a4e');for(let i=0;i<4;i++)gesch(-17.85,y+.3+j*.55,1.98+i*.32,.26,i+j*2)}sperr(-17.85,y,2.45,.45,1.6,1.55);
 // Flachkartons und Anhänger vorn links
 for(let i=0;i<7;i++)box(-25.6,y+i*.07,5.05,1.1,.06,.62,i%2?'#c98f52':'#dcae72',(i%3-1)*.06);gesch(-25.7,y+.49,5.05,.42,0,.4);sperr(-25.6,y,5.05,1.1,.9,.65);
});
A.bild(FA,0,'einp',-23,3.62,5.36,PI,2.9,.56);A.bild(FA,0,'tape',-28.36,1.9,2.3,PI/2,1.2,.55);
A.boden(FA,0,'tapeb',-24.3,-1.3,.2,2.6,1.6);A.boden(FA,0,'tapeb',-20.3,-.6,2.6,1.8,1.1,.05);

// ═════ Turm Mitte: Teddy- und Puppenwerkstatt ═════
raum(FA,G,y=>{
 // Nähplatz vorn links
 fest(-27.3,y+.75,5.02,1.7,.08,.66,'#c98f52');for(const a of[-28.05,-26.55])box(a,y,5.02,.09,.75,.6,'#7a4630');sperr(-27.3,y,5.02,1.7,.85,.66);
 box(-27.6,y+.83,5.05,.7,.1,.28,'#22222a');box(-27.88,y+.93,5.05,.14,.34,.22,'#22222a');box(-27.6,y+1.2,5.05,.7,.14,.2,'#22222a');box(-27.3,y+.98,5.05,.06,.22,.06,'#c7cedd');kP('tor 9 .25',M4(-27.99,y+1.15,5.05,0,0,PI/2,.13),'#c9962e');box(-27.3,y+.84,4.85,.5,.02,.3,'#ff9fc8',.2);
 ['#e8364f','#ffc22e','#22a86b','#2f7bff','#ff6fae'].forEach((c,i)=>kP('cyl 7 1',M4(-26.95+i*.13,y+.83,5.2,0,0,0,.05,.16,.05),c));baer(-26.7,y+.83,4.9,.14);
 kP('cyl 9 1',M4(-27.3,y,4.35,0,0,0,.24,.45,.24),'#b8322f');sperr(-27.3,y,4.35,.45,.5,.45);
 // Wattekorb
 kP('cyl 11 1.25',M4(-27.9,y,3.15,0,0,0,.3,.55,.3),'#a9733f');for(let i=0;i<7;i++)ball(-27.9+cos(i*2.4)*.2,y+.6+(i%3)*.06,3.15+sin(i*2.4)*.2,.16,.13,.16,'#fff');sperr(-27.9,y,3.15,.65,.7,.65);
 // Augenknöpfe: Schrank mit Gläsern, ein Riesenknopf
 fest(-28.13,y,-2.2,.5,.95,1.2,'#8a5a30');box(-28.13,y+.95,-2.2,.56,.05,1.3,'#fff6ea');for(let i=0;i<3;i++){const z=-2.6+i*.38;kP('cyl 9 1',M4(-28.13,y+1,z,0,0,0,.15,.3,.15),['#bfe6f5','#d9efff','#cfe0ff'][i]);kP('cyl 9 1',M4(-28.13,y+1.3,z,0,0,0,.16,.05,.16),'#e8b02a');for(let k=0;k<4;k++)ball(-27.96,y+1.05+k*.06,z-.07+(k%2)*.13,.04,.04,.04,'#111')}
 // Ersatzteilregal unter der Treppe
 for(const a of[-25.65,-23.35])box(a,y,3.14,.07,1.85,.42,'#7a4630');for(let j=0;j<3;j++)box(-24.5,y+.2+j*.65,3.14,2.3,.05,.42,'#c98a4e');sperr(-24.5,y,3.14,2.4,1.85,.45);
 for(let i=0;i<5;i++){const x=-25.35+i*.43;ball(x,y+1.7,3.14,.17,.16,.16,'#b0713f');for(const q of[-1,1])ball(x+q*.11,y+1.84,3.14,.07,.07,.05,'#b0713f')}
 for(let i=0;i<6;i++){const x=-25.4+i*.36;kP('cyl 7 1',M4(x,y+.9,3.14,0,0,i%2?.15:-.15,.08,.42,.08),i%3?'#b0713f':'#f2c9a8')}
 for(let i=0;i<3;i++){const x=-25.2+i*.7;ball(x,y+.43,3.12,.18,.18,.18,'#f2c9a8');ball(x,y+.55,3.16,.21,.14,.19,['#ffc22e','#6b4526','#e8364f'][i]);for(const q of[-1,1])ball(x+q*.07,y+.45,2.95,.025,.025,.025,'#111')}
 // Puppen auf der Kiste
 fest(-22.6,y,3.0,.9,.55,.55,'#2f5fa8');for(let i=0;i<3;i++){const x=-22.9+i*.3,c=['#e8364f','#22a86b','#ff6fae'][i];kP('cyl 7 0',M4(x,y+.55,3,0,0,0,.16,.45,.16),c);ball(x,y+1.04,3,.11,.11,.11,'#f2c9a8');ball(x,y+1.11,3.03,.13,.08,.12,['#ffc22e','#6b4526','#30241a'][i])}
 // Eisenbahntisch rechts
 fest(-18.22,y+.62,2.05,1.2,.08,1.8,'#8a5a30');for(const a of[-18.72,-17.72])for(const b of[1.25,2.85])box(a,y,b,.09,.62,.09,'#5b3226');sperr(-18.22,y,2.05,1.2,.8,1.8);
 for(const[a,b]of[[-18.3,1.8],[-18.1,2.3],[-18.3,2.4]]){stab(a,y+.7,b,.025,.1,'#5b3226');kP('cyl 7 0',M4(a,y+.77,b,0,0,0,.11,.26,.11),'#1d6b49')}box(-18.1,y+.7,1.8,.22,.16,.18,'#fff6ea');kP('pri',M4(-18.1,y+.86,1.8,0,0,0,.28,.13,.22),'#e8364f');
 // Riesenbär in Arbeit: Kopf liegt noch daneben
 ball(-21,y+.35,2.95,.3,.35,.26,'#d99a55');ball(-20.45,y+.25,3.0,.26,.24,.24,'#d99a55');for(const q of[-1,1])ball(-20.45+q*.18,y+.45,3,.09,.09,.07,'#d99a55');sperr(-20.75,y,3,1.1,.6,.55);
});
A.boden(FA,G,'gleis',-18.22,2.05,0,1.2,1.8,.705);
A.bild(FA,G,'teddy',-28.36,2.35,.2,PI/2,3.4,.79);A.bild(FA,G,'augen',-28.36,1.85,-2.1,PI/2,1.15,.36);
A.bild(FA,G,'bauplan',-17.64,2.25,-1.8,-PI/2,1.75,1.48);A.bild(FA,G,'abc',-17.64,2.25,1.8,-PI/2,1.6,1.39);A.bild(FA,G,'ersatz',-24.5,2.18,3.34,PI,1.7,.37);

// ═════ Turm oben: Santas Büro und Sternwarte ═════
raum(FA,O,y=>{
 // Santas Sessel hinter dem Pult
 fest(-22.6,y,-4.55,1,.55,.8,'#a8242f');box(-22.6,y+.55,-4.85,1,1.2,.22,'#a8242f');for(const s of[-1,1]){box(-22.6+s*.52,y+.3,-4.55,.16,.55,.8,'#8c2230');ball(-22.6+s*.45,y+1.78,-4.85,.11,.11,.11,'#ffd23d')}box(-22.6,y+.55,-4.45,.75,.12,.6,'#fff6ea');
 // Milch und Guetzli auf dem Pult
 kP('cyl 9 1.15',M4(-23.65,y+1.07,-2.9,0,0,0,.08,.2,.08),'#fff');kP('cyl 11 1',M4(-23.6,y+1.07,-3.4,0,0,0,.2,.03,.2),'#bfe6f5');for(let i=0;i<4;i++)stab(-23.67+(i%2)*.14,y+1.1,-3.47+(i>>1)*.14,.07,.04,'#c9822e');
 // Aktenschrank «Unartig» und das Kästchen «Brav»
 fest(-25.2,y,-5.1,1.3,2,.55,'#8f99b3');box(-25.2,y+2,-5.1,1.38,.07,.62,'#5a6a8a');for(let i=0;i<3;i++)box(-25.5+i*.3,y+2.07,-5.1,.24,.3+i*.07,.34,['#f3e9c8','#fff','#dcae72'][i],i*.2);
 box(-24.3,y,-5.18,.26,.2,.24,'#2f7d5b');
 // Wunschlistenarchiv: Rollen im Regal
 for(const z of[1,3.1])box(-28.16,y,z,.46,2.3,.08,'#6b4526');for(let j=0;j<5;j++)box(-28.16,y+.1+j*.52,2.05,.46,.05,2.1,'#8a5a30');sperr(-28.16,y,2.05,.46,2.3,2.18);
 for(let j=0;j<4;j++)for(let i=0;i<7-(j%2);i++){const z=1.2+i*.28+(j%2)*.14;rolle(-28.34,y+.25+j*.52,z,.1,.36+((i*7+j*3)%5)*.03,['#fdf6df','#f3e9c8','#fff'][(i+j)%3]);rolle(-28.06,y+.25+j*.52,z,.104,.06,['#e2263f','#22a86b','#2f7bff'][(i*2+j)%3])}
 // eine endlose Liste rollt aus
 box(-27.6,y+.022,2.6,.9,.012,.5,'#fdf6df',.25);rolle(-27.12,y+.09,2.43,.08,.52,'#f3e9c8',-PI/2+.25);for(let i=0;i<5;i++)box(-27.7+i*.13,y+.036,2.6+i*.03,.05,.006,.36,'#3a3346',.25);
 // Hängematte vorn rechts (die Ecke links ist der Treppenausstieg)
 for(const z of[4,5.25]){kP('cyl 7 1',M4(-18.15,y,z,0,0,0,.08,1.35,.08),'#7a4630');kP('cyl 9 1',M4(-18.15,y,z,0,0,0,.24,.07,.24),'#5b3226')}
 for(let i=0;i<8;i++){const u=(i+.5)/8,v=2*u-1,z=4+u*1.25,h=.55+.5*v*v;kP('box',M4(-18.15,y+h,z,-atan2(2*v*.5,.63),0,0,.75,.05,.26),i%2?'#e2263f':'#fff6ea')}
 ball(-18.15,y+.95,5.05,.26,.09,.22,'#fff');box(-18.15,y+.62,4.5,.62,.07,.45,'#2f7d5b',.15);sperr(-18.15,y,4.63,.8,1.1,1.35);
 // Sternwarte: Planetensockel, Kissen, Teleskopschemel
 kP('cyl 9 .75',M4(-18.2,y,.35,0,0,0,.36,.75,.36),'#22304f');kP('cyl 11 1',M4(-18.2,y+.75,.35,0,0,0,.44,.05,.44),'#c9962e');stab(-18.2,y+.8,.35,.03,.55,'#c9962e');ball(-18.2,y+1.4,.35,.19,.19,.19,hdr(3,2,.5));sperr(-18.2,y,.35,.85,1.5,.85);
 kP('cyl 9 1',M4(-19.55,y,-1.8,0,0,0,.24,.45,.24),'#7a4fd0');sperr(-19.55,y,-1.8,.4,.5,.4);
 // Sterne an Fäden
 for(let i=0;i<11;i++){const x=-27.5+(i*3.7)%9.4,z=-4.6+(i*2.9)%7.4,h=3.5+(i%4)*.13;box(x,y+h,z,.012,4.42-h,.012,'#c7cedd');kP('oct',M4(x,y+h,z,0,i,0,.1,.14,.05),i%3?hdr(3,2.2,.6):hdr(1.2,2,3.4))}
 // Santas Ersatzstiefel
 for(let i=0;i<2;i++){const z=-5.05,x=-21.05+i*.34;kP('cyl 9 1.1',M4(x,y,z,0,0,0,.13,.42,.13),'#22222a');box(x,y,z+.14,.24,.16,.2,'#22222a');kP('cyl 9 1',M4(x,y+.4,z,0,0,0,.17,.09,.17),'#fff')}
});
A.bild(FA,O,'karte',-22.9,2.75,-5.36,0,3.7,1.9);A.bild(FA,O,'buero',-22.9,3.95,-5.36,0,2.5,.48);
A.bild(FA,O,'unartig',-25.2,1.01,-4.78,0,1.24,1.86);A.bild(FA,O,'unart',-25.2,2.75,-5.36,0,1.5,.34);A.bild(FA,O,'brav',-24.3,.11,-5.04,0,.24,.13);
A.bild(FA,O,'archiv',-28.36,2.65,2.05,PI/2,1.9,.41);A.bild(FA,O,'sternk',-17.64,2.3,1.8,-PI/2,1.9,1.65);

// ═════ Lagerhalle ═════
raum(FA,0,y=>{
 // Sortierfächer an der Rückwand
 fest(23.5,y,-7.12,3.1,2.55,.5,'#8a5a30');box(23.5,y+2.55,-7.1,3.24,.08,.6,'#6b4526');for(let i=0;i<4;i++)karton(22.3+i*.72+(i%2)*.1,y+2.63,-7.1,.5,.3+i%3*.08,.4,i,(i%3-1)*.2);
 // Waage
 box(27.7,y,-6.65,1.3,.09,1.2,'#8f99b3');box(27.7,y+.09,-6.65,1.14,.03,1.04,'#c7cedd');kP('cyl 7 1',M4(27.7,y,-7.2,0,0,0,.08,1.5,.08),'#5a5566');kP('cyl 13 1',M4(27.7,y+1.65,-7.22,PI/2,0,0,.4,.16,.4),'#e2263f');kP('cyl 13 1',M4(27.7,y+1.65,-7.07,PI/2,0,0,.33,.03,.33),'#fff6ea');box(27.7,y+1.64,-7.01,.035,.27,.02,'#22222a');sperr(27.7,y,-7.2,.8,2,.4);
 // Paletten: hinten links, rechts an der Wand
 const pal=(x,z,w,d)=>{for(let i=0;i<3;i++)box(x-w/2+.07+i*(w-.14)/2,y,z,.14,.09,d,'#a8703f');for(let i=0;i<4;i++)box(x,y+.09,z-d/2+.09+i*(d-.18)/3,w,.05,.17,'#c98a4e')};
 pal(19.55,-6.75,1.5,1.1);karton(19.2,y+.14,-6.8,.7,.6,.8,0,.05);karton(20,y+.14,-6.7,.6,.45,.7,1,-.1);karton(19.3,y+.74,-6.8,.55,.45,.55,2,.2);sperr(19.55,y,-6.75,1.55,1.3,1.15);
 pal(32.75,3.35,1.15,1.6);karton(32.75,y+.14,2.95,.85,.65,.7,1);karton(32.75,y+.14,3.75,.8,.5,.75,0,.1);karton(32.8,y+.79,3,.7,.5,.6,2,-.15);gesch(32.7,y+.64,3.75,.45,3,.3);sperr(32.75,y,3.35,1.2,1.35,1.65);
 pal(21.3,6.8,1.3,1);karton(21,y+.14,6.8,.6,.5,.7,2);karton(21.65,y+.14,6.8,.5,.35,.6,0,.2);sperr(21.3,y,6.8,1.35,.85,1.05);
 // Versandbüro vorn rechts
 fest(29.7,y+.78,6.85,1.9,.09,.8,'#c98f52');box(28.85,y,6.85,.1,.78,.74,'#7a4630');box(30.3,y,6.85,.65,.78,.74,'#8a5a30');for(let j=0;j<2;j++)box(30.3,y+.2+j*.3,6.46,.3,.05,.04,'#e8b02a');sperr(29.7,y,6.85,1.9,.9,.8);
 box(29.3,y+.87,6.85,.5,.02,.38,'#fff',.1);kP('cyl 7 1',M4(29.75,y+.87,6.7,0,0,0,.07,.08,.07),'#b8322f');ball(29.75,y+1.01,6.7,.06,.06,.06,'#5b3226');box(30.05,y+.87,6.75,.26,.06,.18,'#2f5fa8');for(let i=0;i<5;i++)box(30.35,y+.87+i*.035,6.95,.42,.03,.3,i%2?'#fff':'#f3e9c8',i*.15);kP('cyl 9 1',M4(28.95,y+.87,7,0,0,0,.14,.14,.14),'#e8d27a');
 kP('cyl 9 1',M4(29.6,y,5.95,0,0,0,.25,.48,.25),'#2f7d5b');sperr(29.6,y,5.95,.45,.5,.45);
 // Regalreihen: Markierungen am Boden
 for(const z of[-.65,1.5,3.65])box(25.5,y+.022,z,4.2,.014,.09,'#ffd23d');
 // Schild an den Pfosten
 for(const[x,z]of[[24,-2.4],[29.2,3]])box(x,y+2.7,z,.8,.46,.36,'#30364d');
});
A.boden(FA,0,'lade',26,6,0,3.4,2.4);
A.bild(FA,0,'faecher',23.5,1.3,-6.83,0,2.96,2.35);A.bild(FA,0,'fach',23.5,3.55,-7.36,0,3.4,.31);
A.bild(FA,0,'waag',27.7,2.45,-7.36,0,1.1,.43);A.bild(FA,0,'versand',29.1,2.75,7.36,PI,2.2,.46);
A.bild(FA,0,'etik',33.36,2.2,-2.25,-PI/2,2.3,1.39);A.bild(FA,0,'nordv',20.9,1.45,-.2,PI/2,2.2,.68);A.bild(FA,0,'socken',20.9,.65,2.2,PI/2,1.3,.9);
A.bild(FA,0,'reiha',24,2.93,-2.21,0,.76,.42);A.bild(FA,0,'reihb',29.2,2.93,3.19,0,.76,.42);A.bild(FA,0,'reihb',29.01,2.93,3,-PI/2,.34,.2);

// ═════ Galerie ═════
raum(FA,G,y=>{
 // Hochbetten der Helfer
 const bett=(z,a,b)=>{for(const s of[-1,1])for(const t of[-1,1])box(32.85+s*.48,y,z+t*.95,.1,1.9,.1,'#8a5a30');[[.3,a],[1.35,b]].forEach(([h,c])=>{box(32.85,y+h,z,1.05,.12,1.95,'#8a5a30');box(32.85,y+h+.12,z,.96,.14,1.85,'#fff');box(32.85,y+h+.2,z+.3,1,.12,1.25,c);box(32.85,y+h+.26,z-.65,.6,.13,.36,'#fff6ea')});
  for(let i=0;i<4;i++)box(32.32,y+.35+i*.32,z+.65,.05,.05,.42,'#c98a4e');for(const t of[.45,.86])box(32.32,y,z+t,.06,1.55,.06,'#c98a4e');box(32.34,y+1.65,z-.3,.05,.07,1.3,'#8a5a30');sperr(32.85,y,z,1.1,1.95,2)};
 bett(-2.6,'#e2263f','#22a86b');bett(.55,'#2f7bff','#ff6fae');
 ball(32.85,y+.8,-2.9,.16,.14,.16,'#b0713f');ball(32.85,y+.95,-3.05,.12,.12,.12,'#b0713f');for(const q of[-1,1])ball(32.85+q*.08,y+1.05,-3.05,.045,.045,.04,'#b0713f');
 for(const[x,z]of[[32.05,-1.75],[32.05,-1.5],[32.05,1.4],[31.95,1.65]])box(x,y,z,.3,.12,.16,'#22222a');
 fest(32.95,y,-1.02,.6,.6,.6,'#c98a4e');kP('cyl 7 1',M4(32.95,y+.6,-1.02,0,0,0,.09,.16,.09),'#c7cedd');kP('cyl 7 0',M4(32.95,y+.76,-1.02,0,0,0,.16,.16,.16),hdr(3,2,.7));
 // Verpackungsmaterial hinten
 for(let i=0;i<3;i++){const x=19.15+i*.55;kP('cyl 11 1',M4(x,y,-6.95,0,0,0,.26,1+i%2*.25,.26),'#d9efff');kP('cyl 7 1',M4(x,y,-6.95,0,0,0,.08,1.1+i%2*.25,.08),'#e8c79a')}sperr(19.7,y,-6.95,1.65,1.3,.55);
 for(let i=0;i<6;i++)box(20.95,y+i*.06,-6.9,.75,.05,.85,i%2?'#c98f52':'#dcae72',(i%3-1)*.08);sperr(20.95,y,-6.9,.75,.4,.85);
 kP('cyl 9 1.2',M4(24.15,y,-6.85,0,0,0,.34,.7,.34),'#2f5fa8');for(let i=0;i<10;i++)ball(24.15+cos(i*2.4)*.24*(i%3)/2,y+.73+(i%3)*.04,-6.85+sin(i*2.4)*.24,.09,.07,.09,i%2?'#fff':'#ffd9ec');sperr(24.15,y,-6.85,.75,.8,.75);
 // Mützenbrett
 box(29.45,y+1.2,-7.36,1.4,1.1,.06,'#8a5a30');for(let j=0;j<2;j++)for(let i=0;i<3;i++){const x=29+i*.45,h=y+1.32+j*.5,c=(i+j)%2?'#e2263f':'#22a86b';kP('cyl 9 0',M4(x,h+.04,-7.17,0,0,(i-1)*.15,.15,.38,.12),c);kP('cyl 9 1',M4(x,h,-7.17,0,0,0,.17,.07,.14),'#fff');ball(x-(i-1)*.06,h+.43,-7.17,.055,.055,.055,'#fff')}
 kP('cyl 9 1.2',M4(29.3,y,-6.9,0,0,0,.26,.45,.26),'#a9733f');kP('cyl 9 0',M4(29.3,y+.4,-6.9,0,0,.3,.17,.45,.17),'#e2263f');sperr(29.3,y,-6.9,.6,.55,.6);
});
A.bild(FA,G,'paus',33.36,3.0,-1,-PI/2,1.9,.5);A.boden(FA,G,'socken',31.4,-.9,PI/2,1.3,.9);
A.bild(FA,G,'verp',19.9,1.9,-7.36,0,1.6,.34);A.bild(FA,G,'hut',29.45,2.55,-7.36,0,1.45,.36);

A.fertig();

// ── Bewegtes: Spielzeugbahn, Planeten ──
let tempo=0,za=0;
const lok=(c,w)=>{const o=new T.Group();o.add(mesh(merge(w?[[RBX(.14,.1,.2),c,M4(0,.08,0)],...[-1,1].map(s=>[RBX(.16,.04,.04),'#22222a',M4(0,.03,s*.06)])]:[[RBX(.14,.08,.24),c,M4(0,.08,0)],[RBX(.14,.13,.09),'#e2263f',M4(0,.17,-.07)],[new T.CylinderGeometry(.045,.045,.13,7),'#22222a',M4(0,.15,.05,PI/2)],[new T.CylinderGeometry(.03,.022,.08,7),'#ffc22e',M4(0,.21,.08)],[RBX(.16,.05,.2),'#22222a',M4(0,.03,0)]]),FAB));return o};
const ZUG=[lok('#2f7bff'),lok('#ffc22e',1),lok('#22a86b',1)];ZUG.forEach(o=>raumDing(FA,G,o,-18.22,.7,2.05));
const PL=new T.Group();[['#4ac8e8',.34,.07,0],['#e8864a',.52,.09,2.3],['#d9b3ff',.68,.06,4.1]].forEach(([c,r,s,a])=>PL.add(mesh(merge([[sph(10,8),c,M4(cos(a)*r,(r-.5)*.3,sin(a)*r,0,0,0,s)],[new T.TorusGeometry(r,.008,4,24),'#c9962e',M4(0,(r-.5)*.3,0,PI/2)]]),FAB)));raumDing(FA,O,PL,-18.2,1.4,.35);
const zugStell=()=>ZUG.forEach((o,i)=>{const a=za-i*.42,[X,Z]=hsW(FA,-18.22+cos(a)*.4,2.05+sin(a)*.65);o.position.x=X;o.position.z=Z;o.rotation.y=atan2(-.4*sin(a),.65*cos(a))});zugStell();
raumLeben(FA,G,dt=>{tempo=max(0,tempo-dt*.6);za+=dt*(.5+tempo);zugStell()});
raumLeben(FA,O,dt=>PL.children.forEach((o,i)=>o.rotation.y+=dt*(.9-i*.25)));

// ── Aktionen ──
let gewogen=0;
Object.assign(LBT,{oturm_schleife:'Schleife ziehen',oturm_zug:'Zug anschieben',oturm_wunsch:'Wunschliste lesen',oturm_waage:'Sich wiegen'});
Object.assign(DTU,{
 oturm_schleife:d=>{SFX.rip();confetti(d.x,d.y+1.4,d.z-.3,30,3);toast(pick(['Drei Meter Schleife. Für ein Päckli von 10 cm.','Du hast dich selbst eingepackt. Schick!','Die Rolle ist leer. Du warst das nicht.']))},
 oturm_zug:d=>{tempo=5;SFX.tuut();puff(d.x,d.y+1.2,d.z,8,1,1.5,-1,1);toast(pick(['Tuut! Nächster Halt: Bad Klaps.','Der Zug ist pünktlich. Verdächtig.','Billette, bitte!']))},
 oturm_wunsch:d=>{SFX.klick();puff(d.x,d.y+1.2,d.z,10,1.2,1.5);toast(pick(['«Ein Pony. Oder ein Gipfeli.»','«Dass mein Bruder auf der Liste landet.»','«Socken. Ernst gemeint.» Santa ist besorgt.','«Liebes Christkind …» Falsche Adresse.']))},
 oturm_waage:d=>{SFX.dumpf();puff(d.x,d.y+.3,d.z,10,1.5,1);toast(pick(['42 kg. Davon 41 kg Fisch.','Ergebnis: «Bitte einzeln wiegen.»','Porto: 3 Heringe. Express: 5.','Zerbrechlich: ja. Vorsicht: auch.']));if(!gewogen){gewogen=1;gain(3)}}});
ortDing(FA,'oturm_schleife',-25,-2.45,0);ortDing(FA,'oturm_zug',-19.15,2.05,G);ortDing(FA,'oturm_wunsch',-27.55,2,O);ortDing(FA,'oturm_waage',27.7,-6.45,0);
}
