{ // ═════════ Ort "station": Labor und Gelände der Forschungsstation. Lokal ab RS, y ab FY ═════════
const h=ORT.station,gy=(x,z)=>H(RS[0]+x,RS[1]+z)-FY,A=bildAtlas(2048);
// ── Malhilfen ──
const re=(x,c,a,b,w,h_)=>{x.fillStyle=c;x.fillRect(a,b,w,h_)},kr=(x,c,a,b,q,s=q)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,q,s,0,0,TAU);x.fill()},
 tx=(x,t,a,b,g,c,m=1e4)=>{x.fillStyle=c;x.font=g+'px "Lilita One",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,a,b,m)},
 li=(x,c,w,...p)=>{x.strokeStyle=c;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()},
 pin=(x,a,b,s,c)=>{kr(x,'#22243c',a,b,s*.62,s);kr(x,'#fff',a,b+s*.2,s*.42,s*.72);for(const q of[-1,1]){kr(x,'#fff',a+q*s*.2,b-s*.5,s*.15);kr(x,'#111',a+q*s*.17,b-s*.5,s*.07)}re(x,'#ffa21a',a-s*.12,b-s*.36,s*.24,s*.13);if(c)re(x,c,a-s*.45,b-s*.12,s*.9,s*.16)};
const tafel=(n,w,h_,t,bg,fg='#fff',u)=>A.feld(n,w,h_,x=>{re(x,'#fff6ea',0,0,w,h_);re(x,bg,5,5,w-10,h_-10);tx(x,t,w/2,u?h_*.37:h_*.54,u?h_*.42:h_*.54,fg,w-22);if(u)tx(x,u,w/2,h_*.75,h_*.23,fg,w-22)});
// Forschungswand: Fotos, Zettel, rote Fäden
A.feld('wand',768,440,(x,w,h_)=>{re(x,'#8a5a30',0,0,w,h_);re(x,'#d9a66a',12,12,w-24,h_-24);tx(x,'WARUM KLAPSEN PINGUINE?',w/2,44,34,'#7a1f1f');
 const F=[[95,140,'Proband A','#e8364f'],[290,120,'Proband B','#2f5fa8'],[495,150,'Proband C','#22a86b'],[665,125,'Ein Eimer','#e8b02a'],[120,330,'Tatort','#ff7a1a'],[345,320,'DER KLAPS','#7a4fd0'],[610,330,'Verdächtig','#1f8fa0']];
 li(x,'#d8322f',3,[95,90],[345,270],[290,70],[610,280],[95,90],[495,100],[345,270],[665,75],[610,280],[120,280],[495,100]);
 F.forEach(([a,b,n,c],i)=>{x.save();x.translate(a,b);x.rotate((i%3-1)*.06);re(x,'#fff6ea',-64,-55,128,125);re(x,'#bfe6f5',-56,-47,112,86);if(i===3){re(x,'#8f99b3',-22,-20,44,48);li(x,'#5a5566',5,[-22,-18],[0,-38],[22,-18])}else pin(x,0,-2,32,c);tx(x,n,0,55,20,'#30241a',118);x.restore();kr(x,'#d8322f',a,b-50,7)});
 for(const[a,b,t]of[[190,220,'n = 3'],[480,250,'Fisch?'],[230,405,'Mittwochs öfter!'],[490,405,'Nochmal prüfen'],[700,230,'??']]){re(x,'#ffe36e',a-58,b-20,116,40);tx(x,t,a,b,19,'#30241a',108)}});
// Whiteboard
A.feld('formel',640,420,(x,w,h_)=>{re(x,'#8b93ad',0,0,w,h_);re(x,'#fdfdfa',10,10,w-20,h_-20);tx(x,'DIE KLAPS-FORMEL',w/2,48,36,'#1f3a7a');li(x,'#d8322f',5,[140,74],[500,74]);
 tx(x,'K = m · c²  + Fisch',w/2,128,50,'#22243c');tx(x,'Fisch = K − K + Fisch (!)',w/2,190,28,'#22243c');tx(x,'2 + 2 = Klaps',180,250,30,'#2f7d5b');li(x,'#22243c',4,[60,360],[60,285],[60,360],[260,360]);li(x,'#d8322f',4,[65,355],[110,330],[140,345],[190,300],[245,288]);tx(x,'Spass',95,385,18,'#22243c');pin(x,440,310,52,'#e8364f');tx(x,'Beweis:',550,255,26,'#d8322f');tx(x,'autsch.',550,295,30,'#d8322f');tx(x,'NICHT WEGWISCHEN',w/2+60,392,20,'#d8322f')});
A.feld('karte',512,320,x=>{re(x,'#8a5a30',0,0,512,320);re(x,'#8fd0f0',10,10,492,300);for(const[a,b,q,s]of[[180,170,120,75],[370,110,75,48],[400,240,55,35],[70,70,40,28]]){kr(x,'#fff',a,b,q,s);kr(x,'#dfeef8',a+10,b+8,q*.5,s*.45)}x.setLineDash([9,8]);li(x,'#d8322f',4,[140,190],[230,120],[360,110],[400,230]);x.setLineDash([]);for(const[a,b,t]of[[140,190,'Wir'],[360,110,'Klapswil'],[400,235,'Fischgrund']]){li(x,'#d8322f',5,[a-8,b-8],[a+8,b+8]);li(x,'#d8322f',5,[a+8,b-8],[a-8,b+8]);tx(x,t,a,b+26,20,'#22243c')}tx(x,'HIER DRACHEN? (nein)',150,290,18,'#1f3a7a');tx(x,'N',470,40,28,'#22243c')});
A.feld('kal',200,260,x=>{re(x,'#fff6ea',0,0,200,260);re(x,'#d8322f',0,0,200,52);tx(x,'DEZEMBER',100,28,28,'#fff');for(let i=0;i<31;i++){const a=22+i%7*26,b=78+(i/7|0)*30;tx(x,String(i+1),a,b,15,'#30241a');if(i<23){li(x,'#2f5fa8',3,[a-9,b-9],[a+9,b+9]);li(x,'#2f5fa8',3,[a+9,b-9],[a-9,b+9])}}tx(x,'Noch 84 Tage bis Käse',100,238,16,'#d8322f',188)});
A.feld('latte',96,512,x=>{re(x,'#ffd23d',0,0,96,512);for(let i=0;i<22;i++)re(x,'#30241a',0,500-i*22,i%5?26:44,4);for(const[b,t]of[[400,'Küken'],[290,'Lasse'],[180,'Dr. Vera'],[70,'Yeti?']]){li(x,'#d8322f',4,[20,b],[96,b]);tx(x,t,60,b-16,17,'#30241a',70)}});
tafel('hilfe',256,200,'+','#e2263f','#fff','Erste Hilfe: Pusten');tafel('proben',384,110,'SCHNEEPROBEN','#2f5fa8','#fff','Nur Proben. KEIN Glace!');
tafel('kerne',512,100,'EISKERNE','#1f2b52','#ffd23d','Bitte nicht lutschen');tafel('kueche',384,100,'KOCHNISCHE','#6b4526','#ffd23d','Heute: Fischstäbli. Immer.');
tafel('aus',512,80,'AUSGANG ZUR KÄLTE','#2f7d5b');tafel('spind',192,128,'SPINDE','#30364d','#fff','Riecht nach Fisch');
A.feld('teppich',384,448,x=>{kr(x,'#2f5fa8',192,224,190,222);kr(x,'#fff6ea',192,224,160,190);kr(x,'#4ac8e8',192,224,140,168);pin(x,192,235,85,'#e8364f');tx(x,'FORSCHEN',192,95,38,'#fff');tx(x,'& KLAPSEN',192,370,38,'#fff')});
// Draussen
tafel('niemand',384,100,'HIER IST NIEMAND','#8a5a30','#fff','Bitte weitergehen');tafel('messfeld',384,100,'MESSFELD 7','#e8862a','#fff','Schnee wird gezählt. Flocke für Flocke.');
tafel('bohr',384,100,'BOHRSTELLE','#c4283c','#fff','Bisher gefunden: Eis');tafel('klo',256,128,'BESETZT','#c4283c','#fff','seit Dienstag');
['SÜDPOL 2 km','KLAPSWIL weit','KÄSE 9000 km','WC (kalt)'].forEach((t,i)=>tafel('weg'+i,320,72,t,['#2f5fa8','#2f7d5b','#e8862a','#c4283c'][i]));

// Schild mit Brett: Bild auf beiden Seiten
const SCH=[],schild=(n,x,y,z,ry,w,hh)=>SCH.push([n,x,y,z,ry,w,hh]);
schild('niemand',-13.2,.85,-8.9,PI/2,1.3,.34);schild('messfeld',7.2,1.2,8.6,-PI*.75,1.5,.4);schild('bohr',7.3,1.2,-11.2,-PI/4,1.4,.36);
[[0,2.25,.3],[1,1.9,-1.9],[2,1.55,2.5],[3,1.2,-.6]].forEach(([i,y,ry])=>schild('weg'+i,-12,y,7.8,ry,1.25,.28));

// ───────── Labor ─────────
raum(h,0,y=>{const W='#eef1f7',D='#2a3355',AL='#aeb8cc',HO='#a9733f',G='#8f99b3';
 // Werkbank mit Mikroskop und Reagenzgläsern
 kBox(6.6,y+.82,-5,.75,.08,2.6,W,2);kBox(6.6,y,-5,.7,.82,2.5,'#5f7fa8',1);for(const z of[-5.8,-5,-4.2]){kBox(6.97,y+.55,z,.02,.04,.35,AL,0)}
 kBox(6.55,y+.9,-4.6,.3,.06,.4,D,0);kBox(6.45,y+.96,-4.6,.09,.42,.1,D,0);kP('cyl 9 1',M4(6.55,y+1.14,-4.6,0,0,-.5,.07,.36,.07),W);kP('cyl 9 1',M4(6.75,y+1.48,-4.6,0,0,-.5,.085,.08,.085),D);kBox(6.62,y+1.08,-4.6,.24,.03,.22,AL,0);
 kBox(6.55,y+.9,-5.65,.18,.06,.75,HO,0);kBox(6.55,y+1.12,-5.65,.14,.04,.75,HO,0);for(let i=0;i<5;i++){const z=-5.95+i*.15,c=['#4aff8a','#ff5a4a','#ffd23d','#6fc6ff','#c48aff'][i];kCyl(6.55,y+.96,z,.04,.2,c,7,1,0);kCyl(6.55,y+1.16,z,.043,.14,'#dff6ff',7,1,0)}
 kP('cyl 9 .25',M4(6.6,y+.9,-4.05,0,0,0,.17,.3,.17),'#7ad8a0');kCyl(6.6,y+1.18,-4.05,.045,.14,'#dff6ff',7,1,0);for(const[z,c]of[[-6.15,'#e8364f'],[-3.85,'#2f7bff']])kBox(6.55,y+.9,z,.3,.07,.22,c,0,.3);
 kCyl(7.35,y,-6.2,.22,.45,G,9,1.15,0);for(let i=0;i<3;i++)kP('sph 7 5',M4(7.3+i*.08,y+.48+i*.03,-6.2+(i-1)*.09,0,0,0,.09),'#fdfdf6');
 // Gefriertruhe und Uhr in der Ecke
 kBox(11.66,y,-5.92,.98,.9,1.6,W,1);kBox(11.66,y+.9,-5.92,1.02,.08,1.64,'#cfe6ff',0);kBox(11.14,y+.82,-5.92,.04,.05,.7,AL,0);
 kP('cyl 13 1',M4(12.19,y+2.4,-5.8,0,0,PI/2,.4,.05,.4),D);kP('cyl 13 1',M4(12.14,y+2.4,-5.8,0,0,PI/2,.34,.02,.34),'#fff');kBox(12.11,y+2.4,-5.8,.01,.26,.035,D,0);kBox(12.11,y+2.39,-5.72,.01,.035,.18,D,0);
 // Bücherbrett über den Eiskernen
 kBox(9.2,y+1.98,-6.65,3,.05,.3,HO,0);for(let i=0,x=7.8;i<17;i++){const w=.09+(i*7%5)*.015,hh=.28+(i*3%4)*.04;if(i!==11)kBox(x+w/2,y+2.03,-6.65,w,hh,.22,['#e8364f','#2f5fa8','#ffb81c','#22a86b','#7a4fd0'][i%5],0);x+=w+.025}kP('sph 9 7',M4(10.45,y+2.19,-6.65,0,0,0,.17),'#3f8fd0');
 // Drehstühle am Computer
 for(const[x,z,r]of[[10.4,-1.9,.1],[10.35,-3,-.6]]){kCyl(x,y+.04,z,.05,.45,D,7,1,0);for(let i=0;i<4;i++)kP('box',M4(x,y+.04,z,0,r+i*PI/2,0,.6,.06,.08),D);kCyl(x,y+.46,z,.29,.1,'#c4283c',11,1,2);kBox(x-.26*cos(r),y+.66,z+.26*sin(r),.08,.55,.48,'#c4283c',0,r)}
 // Spind, halb offen
 kBox(11.9,y,2.6,.56,2.2,1.5,'#5f7fa8',1);for(let i=0;i<3;i++){const z=2.1+i*.5;kBox(11.61,y+.08,z,.03,2.05,.46,i===1?'#30364d':'#7b9ac0',0);if(i!==1){for(let k=0;k<3;k++)kBox(11.59,y+1.75+k*.08,z,.01,.03,.28,D,0);kBox(11.58,y+1.05,z+.15,.02,.16,.04,AL,0)}}
 kBox(11.36,y+.08,2.82,.46,2.05,.04,'#7b9ac0',0,.2);kBox(11.57,y+.95,2.6,.04,.75,.32,'#e8542f',0);kBox(11.57,y+.1,2.6,.1,.2,.34,'#3a2a24',0);kBox(11.9,y+2.2,2.3,.4,.28,.5,'#c98f52',0,.2);kP('dom 13',M4(11.9,y+2.2,3.05,0,0,0,.22),'#ffd23d');
 // Kajütenbett, oben schläft ein Berg unter der Decke
 kBox(11.65,y+.25,5.6,.96,.2,2.3,HO,1);for(const[x,z]of[[11.2,4.5],[12.1,4.5],[11.2,6.7],[12.1,6.7]])kBox(x,y,z,.09,2.25,.09,HO,0);kBox(11.65,y+1.3,5.6,.96,.12,2.3,HO,0);
 for(const[b,c]of[[.45,'#2f9bdb'],[1.42,'#e8364f']]){kBox(11.65,y+b,5.6,.88,.14,2.2,'#fff',0);kBox(11.65,y+b+.12,5.3,.92,.06,1.55,c,0);kP('sph 9 7',M4(11.65,y+b+.2,6.42,0,0,0,.3,.11,.2),'#fff6ea')}
 kP('sph 9 7',M4(11.7,y+1.62,5.45,0,.2,0,.34,.27,.75),'#e8364f');kP('sph 7 5',M4(11.6,y+1.68,6.3,0,0,0,.17),'#22243c');kBox(11.19,y+1.62,5.6,.05,.07,1.6,HO,0);for(let i=0;i<4;i++)kBox(11.14,y+.35+i*.34,4.75,.05,.05,.42,AL,0);for(const z of[4.54,4.96])kBox(11.14,y,z,.05,1.65,.05,AL,0);
 kP('sph 9 7',M4(11.5,y+.68,4.9,0,0,0,.14,.18,.14),'#c98f52');kP('sph 7 5',M4(11.5,y+.9,4.9,0,0,0,.1),'#c98f52');for(const s of[-1,1])kBox(10.85,y,5.2+s*.16,.34,.13,.18,'#ffb3c8',0,.2);
 // Kochnische
 kBox(10.3,y,6.48,1.4,.86,.6,'#7b9ac0',1);kBox(10.3,y+.86,6.48,1.46,.06,.64,'#e9e4da',0);for(const x of[9.95,10.65]){kBox(x,y+.45,6.16,.05,.28,.03,AL,0);kCyl(x,y+.92,6.45,.17,.02,'#1a1d2e',11,1,0)}
 kCyl(9.95,y+.94,6.45,.16,.22,'#c4283c',11,1,0);kCyl(9.95,y+1.16,6.45,.17,.03,AL,11,1,0);kCyl(9.95,y+1.19,6.45,.03,.05,D,7,1,0);kBox(10.65,y+.94,6.45,.3,.05,.3,D,0);kBox(10.88,y+.95,6.45,.24,.03,.04,D,0);kP('sph 9 7',M4(10.65,y+1.02,6.45,0,.5,0,.15,.045,.07),'#ff9f5a');
 kBox(10.3,y+1.55,6.65,1.4,.05,.3,HO,0);for(let i=0;i<6;i++)kCyl(9.72+i*.23,y+1.6,6.66,.08,.2+(i%3)*.05,['#e8364f','#22a86b','#ffd23d'][i%3],7,1,0);
 // Trockenleine mit Socken
 kBox(8.6,y+2.82,6.15,4.6,.02,.02,D,0);for(let i=0;i<9;i++){const x=6.6+i*.5,c=['#e8364f','#ffd23d','#22a86b','#2f7bff','#ff6fae'][i%5];if(i===4){kBox(x,y+2.3,6.15,.42,.48,.05,'#fff',0);kBox(x,y+2.52,6.15,.44,.07,.06,'#e8364f',0);continue}kBox(x,y+2.46,6.15,.14,.34,.06,c,0);kBox(x+.07,y+2.38,6.15,.26,.13,.06,c,0);kBox(x,y+2.8,6.15,.04,.07,.08,HO,0)}
 // Erste Hilfe, Haken mit Jacken, Stiefel
 kBox(7.5,y+1.5,6.73,.55,.45,.14,W,0);
 for(const[z,c]of[[-3.45,'#1f8fd6']]){kBox(6.28,y+1.95,z,.1,.06,.4,HO,0);kBox(6.3,y+1.18,z,.14,.74,.34,c,0);kP('sph 7 5',M4(6.3,y+1.93,z,0,0,0,.09,.12,.15),'#ffd23d');for(const s of[-1,1])kP('box',M4(6.33,y+1.22,z+s*.24,-s*.16,0,0,.11,.66,.12),c);kBox(6.38,y+1.2,z,.02,.7,.03,'#ffd23d',0)}
 for(const[x,z,c]of[[6.45,3.55,'#3a2a24'],[6.45,3.8,'#3a2a24'],[6.45,4.25,'#c4283c'],[6.45,4.5,'#c4283c']]){kBox(x,y,z,.22,.3,.17,c,0);kBox(x+.14,y,z,.2,.13,.17,c,0)}
 // Sitzkiste und Zettelkram unter dem Whiteboard
 kBox(6.55,y,5.6,.6,.45,1.3,HO,1);kBox(6.55,y+.45,5.6,.62,.07,1.32,'#c4283c',0);for(let i=0;i<3;i++)kCyl(6.28,y+1.24,4.3+i*.14,.022,.12,['#e8364f','#2f5fa8','#22a86b'][i],7,1,0);kBox(6.28,y+1.2,4.75,.12,.04,1.3,AL,0);
 // Kabel und Zettel am Boden
 for(const[x,z,r]of[[7.7,-3.4,.4],[9.9,2,-.7],[7.4,1.9,1.9],[10,-4.7,.9]])kBox(x,y+.038,z,.24,.006,.32,'#fdfdf6',0,r);
});

// ───────── Gelände ─────────
raum(h,0,y0=>{const SN='#f3f5ff',S2='#dfe8f7',HO='#a9733f',H2='#6b4526',D='#2a3355',AL='#aeb8cc',RD='#e2263f',OR='#ff7a1a';
 const Y=(x,z)=>y0+gy(x,z),seg=(x0,z0,x1,z1,d,c,hh=.02)=>{const dx=x1-x0,dz=z1-z0,n=Math.ceil(hypot(dx,dz)/3.5);for(let i=0;i<n;i++){const a=x0+dx*(i+.5)/n,b=z0+dz*(i+.5)/n;kBox(a,Y(a,b)+hh,b,hypot(dx,dz)/n+.03,d,d,c,0,-atan2(dz,dx))}};
 // Schilder und Pfosten
 for(const[n,x,y,z,ry,w,hh]of SCH)kBox(x,Y(x,z)+y-hh/2-.02,z,w+.05,hh+.04,.05,HO,0,ry);
 for(const[x,z,t]of[[-13.2,-8.9,.66],[7.2,8.6,1],[7.3,-11.2,1],[-12,7.8,2.4]])kCyl(x,Y(x,z),z,.03,t,H2,7,1,0);
 // Beobachtungsversteck: ein völlig unauffälliger Schneehaufen
 {const x=-14.6,z=-7.4,y=Y(x,z);kCyl(x,y,z,.95,.6,SN,11,1,1);kP('dom 13',M4(x,y,z,0,0,0,1.35,1.3,1.35),SN);for(const[a,b,s]of[[-.9,.9,.55],[-.7,-1,.6],[.5,1.15,.35],[.7,-1,.4]])kP('sph 7 5',M4(x+a,y+s*.4,z+b,0,0,0,s,s*.7,s),S2);
  kBox(x+1.17,y+.68,z,.14,.24,.85,'#1a1d2e',0);for(const s of[-.13,.13]){kP('cyl 9 1',M4(x+1.15,y+.8,z+s,0,0,-PI/2,.1,.36,.1),'#30364d');kP('cyl 9 1',M4(x+1.5,y+.8,z+s,0,0,-PI/2,.075,.02,.075),'#6fc6ff')}
  for(const s of[-.22,.22]){kBox(x-1.5,y,z+s,.5,.16,.2,OR,0);kBox(x-1.72,y+.16,z+s,.08,.14,.2,OR,0)}
  kP('dom 7',M4(x+.1,y+1.25,z,0,0,0,.3,.34,.3),RD);kP('sph 7 5',M4(x+.1,y+1.64,z,0,0,0,.13),'#fff');for(const[a,b,r]of[[-.5,.4,.6],[-.1,-.6,-.7]]){kP('cyl 5 .4',M4(x+a,y+.9,z+b,r,0,r*.6,.05,.8,.05),H2);kP('sph 7 5',M4(x+a-r*.3,y+1.6,z+b+r*.45,0,0,0,.2,.07,.1),'#22a86b')}}
 // Messfeld mit Stangen und Schnüren
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){const x=7.8+i*1.5,z=9.6+j*1.6,y=Y(x,z),t=1.1+((i*5+j*3)%4)*.18;for(let k=0;k<3;k++)kBox(x,y+k*t/3,z,.06,t/3,.06,k%2?'#fff':RD,0);if((i+j)%2===0)kBox(x+.13,y+t-.18,z,.24,.16,.02,'#ffd23d',0)}
 for(let j=0;j<3;j++)seg(7.8,9.6+j*1.6,12.3,9.6+j*1.6,.018,'#2f7bff',.65);
 kBox(9.3,Y(9.3,10.4),10.4,.5,.34,.36,'#ffb52e',0,.4);kBox(9.3,Y(9.3,10.4)+.34,10.4,.36,.04,.26,D,0,.4);
 // Bohrkernstelle
 {const x=9,z=-13,y=Y(x,z);kCyl(x,y+.01,z,.6,.04,'#35507a',13,1,0);kP('tor 9 .22',M4(x,y+.06,z,0,0,0,.6),S2);for(let i=0;i<3;i++){const a=i*TAU/3+.3;kP('box',M4(x+cos(a)*1.05,y,z+sin(a)*1.05,sin(a)*-.36,0,cos(a)*.36,.11,3,.11),OR)}
  kCyl(x,y+.05,z,.09,2.5,AL,9,1,2);kBox(x,y+1.45,z,.55,.5,.45,RD,0);kBox(x+.4,y+1.65,z,.3,.07,.07,D,0);kP('cyl 9 1',M4(x,y+2.78,z,0,0,0,.18,.2,.18),D);
  for(const a of[10.2,11]){kBox(a,y,z+.4,.1,.55,.7,H2,2)}for(let i=0;i<3;i++){const b=z+.18+i*.22;kP('cyl 9 1',M4(9.85,y+.64,b,0,0,-PI/2,.09,1.5,.09),i===1?'#4fb7e6':'#dff6ff')}}
 // Absperrband um die Bohrstelle
 {const P_=[[7.3,-14.6],[10.9,-14.6],[11.6,-11.4],[8.2,-11]];for(const[x,z]of P_)kCyl(x,Y(x,z),z,.04,1,D,7,1,0);for(let i=0;i<3;i++){const[a,b]=P_[i],[c,d]=P_[i+1],dx=c-a,dz=d-b,L=hypot(dx,dz);for(let k=0;k<6;k++){const u=(k+.5)/6;kBox(a+dx*u,Y(a+dx*u,b+dz*u)+.78-.06*sin(u*PI),b+dz*u,L/6+.01,.13,.02,k%2?'#1a1d2e':'#ffd23d',0,-atan2(dz,dx))}}}
 // Feuerstelle mit Klappstühlen
 {const x=-10,z=12,y=Y(x,z);kCyl(x,y+.005,z,.8,.02,'#7d8aa8',11,1,0);for(let i=0;i<8;i++){const a=i/8*TAU;kP('sph 5 4',M4(x+cos(a)*.6,y+.08,z+sin(a)*.6,0,a,0,.19,.13,.15),i%2?'#8f8d9c':'#a09eac')}
  for(let i=0;i<3;i++)kP('cyl 7 1',M4(x-cos(i*2.1)*.4,y+.08,z-sin(i*2.1)*.4,0,-i*2.1,-PI/2,.08,.8,.08),H2);
  for(const a of[.3,2.2,4.3]){const c=x+cos(a)*1.7,d=z+sin(a)*1.7,w=-a-PI/2,yy=Y(c,d),q=['#e8364f','#2f7bff','#22a86b'][a<1?0:a<3?1:2],P_=(u,v)=>[c+u*cos(w)+v*sin(w),d-u*sin(w)+v*cos(w)];
   kBox(c,yy+.42,d,.6,.06,.5,q,2,w);const[e,f]=P_(0,-.28);kBox(e,yy+.55,f,.6,.45,.05,q,0,w);for(const u of[-.27,.27]){const[g,k]=P_(u,0);for(const s of[-1,1])kP('box',M4(g,yy,k,s*.5,w,0,.04,.5,.04),AL);const[m,n]=P_(u,-.26);kBox(m,yy+.42,n,.04,.55,.04,AL,0,w)}}
  for(const s of[-1,1])kP('box',M4(x+s*.6,y,z,0,0,s*.42,.05,1.35,.05),D);kBox(x,y+1.2,z,.14,.05,.05,D,0);kBox(x,y+.82,z,.02,.4,.02,D,0);kCyl(x,y+.6,z,.22,.24,'#30364d',9,1,0);
  kBox(x+1.9,y,z-1.2,.55,.3,.4,HO,1,.4);for(let i=0;i<3;i++)kCyl(x+1.75+i*.15,y+.3,z-1.25+i*.06,.05,.14,['#fff','#ffd23d','#fff'][i],7,1,0)}
 // Schneemann im Laborkittel
 {const x=4.1,z=-8.6,y=Y(x,z);kCyl(x,y,z,.35,.8,SN,9,1,1);kP('sph 9 7',M4(x,y+.45,z,0,0,0,.55,.5,.55),SN);kP('sph 9 7',M4(x,y+1.1,z,0,0,0,.4),SN);kP('sph 9 7',M4(x,y+1.65,z,0,0,0,.29),SN);
  kP('cyl 11 .75',M4(x,y+.55,z,0,0,0,.53,.82,.53),'#e4ebfa');kBox(x-.45,y+.62,z,.05,.62,.05,D,0);for(let i=0;i<3;i++)kP('sph 7 5',M4(x-.49+i*.03,y+.75+i*.18,z+.09,0,0,0,.04),D);
  kP('cyl 7 .1',M4(x-.26,y+1.65,z,0,0,PI/2,.06,.3,.06),OR);for(const s of[-.11,.11]){kP('tor 7 .18',M4(x-.29,y+1.74,z+s,0,0,PI/2,.08),D);kP('sph 7 5',M4(x-.27,y+1.74,z+s,0,0,0,.03),'#111122')}
  for(const s of[-1,1]){kP('cyl 5 .6',M4(x,y+1.2,z+s*.35,s*1.15,0,0,.04,.6,.04),H2)}kBox(x-.2,y+1.3,z-.92,.05,.42,.32,HO,0);kBox(x-.235,y+1.33,z-.92,.02,.33,.26,'#fdfdf6',0);kCyl(x,y+1.9,z,.2,.05,D,11,1,0);kCyl(x,y+1.95,z,.13,.2,D,11,1,0)}
 // Plumpsklo
 {const x=15,z=-1.6,y=Y(x,z);kBox(x,y,z,1.1,2.1,1.2,HO,1);kBox(x,y+2.1,z,1.35,.14,1.45,H2,0);kBox(x,y+2.24,z,1.3,.14,1.4,SN,0);kBox(x+.57,y+.05,z,.04,1.9,.82,H2,0);kBox(x+.61,y+1,z-.28,.05,.06,.12,AL,0);for(let i=0;i<4;i++)kBox(x,y,z-.45+i*.3,1.12,2.08,.015,H2,0)}
 // Vorräte hinter dem Labor
 for(const[x,z,s,c,r]of[[13.5,-4.6,.95,'#c98f52',.1],[13.55,-3.55,.8,'#a9733f',-.2],[13.5,-4.55,.7,'#3f8fd0',.5],[13.6,.6,.9,'#22a86b',.15]]){const b=c==='#3f8fd0'?.95:0,y=Y(x,z)+b;kBox(x,y,z,s,s,s,c,b?0:1,r);for(const k of[.08,s-.14])kBox(x,y+k,z,s+.03,.07,s+.03,H2,0,r)}
 for(let i=0;i<3;i++){const x=13.2,z=1.8+i*.42;kCyl(x,Y(x,z),z,.17,1.05,i%2?OR:'#c4283c',9,1,2);kCyl(x,Y(x,z)+1.05,z,.06,.14,AL,7,1,0)}
 // Skier, Stöcke und Schlitten an der Südwand
 for(let i=0;i<4;i++){const x=6.7+i*.34,c=[RD,RD,'#2f7bff','#2f7bff'][i];kP('box',M4(x,Y(x,7.85),7.85,-.2,0,0,.13,2.1,.04),c);kP('box',M4(x,Y(x,7.85)+2.05,7.44,.5,0,0,.13,.22,.04),c)}
 for(const x of[8.25,8.45]){kP('box',M4(x,Y(x,7.8),7.8,-.22,0,0,.03,1.45,.03),AL);kCyl(x,Y(x,7.8)+.12,7.77,.09,.02,D,7,1,0)}
 {const x=10.4,z=8.3,y=Y(x,z);for(const s of[-.32,.32]){kBox(x,y,z+s,1.7,.07,.07,RD,0);kP('box',M4(x-.87,y+.03,z+s,0,0,.9,.07,.34,.07),RD);for(const a of[-.55,.55])kBox(x+a,y+.07,z+s,.07,.25,.07,H2,0)}for(let i=0;i<5;i++)kBox(x-.56+i*.28,y+.32,z,.22,.05,.75,HO,0);kBox(x+.15,y+.37,z,.8,.4,.55,'#3f8fd0',2);kBox(x+.15,y+.77,z,.82,.08,.57,'#fff',0)}
 // Kabel: Windrad und Schüssel zum Labor, dazu eine Trommel
 seg(14.4,-10.8,12.7,-7.6,.06,'#1a1d2e');seg(-4.9,-10.8,.5,-8,.06,'#1a1d2e');seg(.5,-8,5.6,-7.6,.06,'#1a1d2e');seg(14.6,-10.6,15.2,-5,.05,OR);seg(15.2,-5,13,-.8,.05,OR);
 {const x=7.2,z=-8.2,y=Y(x,z);for(const s of[-.24,.24])kP('cyl 9 1',M4(x+s,y+.4,z,0,0,PI/2,.4,.06,.4),HO);kP('cyl 7 1',M4(x+.24,y+.4,z,0,0,PI/2,.25,.48,.25),'#1a1d2e');kBox(x,y,z,.5,.2,.4,H2,2)}
 // Schlafsäcke in den Zelteingängen
 for(const[x,z,r,c,c2]of[[2.62,11.45,.3,'#22a86b','#ffd23d'],[-2.9,12.75,-.2,'#7a4fd0','#ff6fae']]){const y=Y(x,z),s=sin(r),k=cos(r);kP('sph 7 5',M4(x,y+.14,z,0,r,0,.36,.19,.8),c);kP('sph 7 5',M4(x-s*.5,y+.2,z-k*.5,0,r,0,.3,.14,.26),'#fff');kP('sph 7 5',M4(x+s*.15,y+.2,z+k*.15,0,r,0,.37,.17,.42),c2);
  const a=x+.8*k,b=z-.8*s;kCyl(a,Y(a,b),b,.11,.2,'#c4283c',7,1,0);kBox(a,Y(a,b)+.2,b,.14,.09,.14,'#ffd23d',0)}
 // Schneeblöcke als halbe Windmauer
 for(const[x,z,r]of[[-15.6,9.6,1.2],[-14.9,11,1],[-13.9,12.2,.75]])for(let j=0;j<2;j++)for(let i=0;i<(j?1:2);i++){const o=j?0:i-.5;kBox(x+o*.78*cos(r),Y(x,z)+j*.42,z-o*.78*sin(r),.74,.4,.4,(i+j)%2?S2:SN,j?0:1,r)}
 // Kleine Fähnchen und Schneebrocken
 {const r=rng(377);for(const[x,z]of[[-7.5,-13.6],[-11.8,-11],[6.5,14.8],[12.6,7.2],[-1,-15.5],[-16,-3.5],[14.5,8.5],[5,-16],[-16.2,4.6],[.3,16.2]])for(let i=0;i<3;i++){const a=x+(r()-.5)*1.6,b=z+(r()-.5)*1.6,s=.14+r()*.22;kP('oct',M4(a,Y(a,b)+s*.25,b,0,r()*3,0,s,s*.6,s*.85),i%2?S2:SN)}}
});

for(const[n,x,y,z,ry,w,hh]of SCH)for(const s of[-1,1])A.bild(h,0,n,x+sin(ry)*s*.04,gy(x,z)+y,z+cos(ry)*s*.04,s>0?ry:ry+PI,w,hh);
const b=(n,x,y,z,ry,w,hh)=>A.bild(h,0,n,x,y,z,ry,w,hh),VX=PI/2,VM=-PI/2;
b('wand',6.23,2.18,-5.02,VX,3.05,1.75);b('formel',6.23,2.05,4.95,VX,2.5,1.64);b('aus',6.29,3.12,0,VX,2.6,.4);
b('karte',12.17,2.5,-1.6,VM,2.1,1.31);b('kal',12.17,1.75,3.85,VM,.7,.91);b('spind',11.55,1.55,2.1,VM,.34,.23);b('proben',11.14,.5,-5.92,VM,1.3,.37);
b('kerne',9.2,2.75,-6.77,0,2,.39);b('kueche',10.3,2.05,6.77,PI,1.4,.36);b('latte',6.7,1.2,6.77,PI,.42,2.25);b('hilfe',7.5,1.725,6.65,PI,.45,.35);
b('klo',15.62,gy(15,-1.6)+1.5,-1.6,VX,.65,.33);
A.boden(h,0,'teppich',8.8,0,0,2.7,3.15);
A.fertig();

// ── Feuer: flackert ──
const flamme=mesh(merge([[new T.ConeGeometry(.24,.65,7),hdr(3.2,1.3,.25),M4(0,.32,0)],[new T.ConeGeometry(.13,.42,5),hdr(4,2.8,.6),M4(.14,.21,.08)],[new T.ConeGeometry(.11,.34,5),hdr(3.5,.9,.2),M4(-.15,.17,-.06)]]),GLOW,false);
raumDing(h,0,flamme,-10,gy(-10,12)+.12,12);raumLeben(h,0,()=>{flamme.scale.set(1+.1*sin(now*11),.75+.22*sin(now*8.3)+.1*sin(now*19),1+.1*sin(now*13));flamme.rotation.y=sin(now*3)*.4});

// ───────── Aktionen ─────────
ortDing(h,'osta_mikro',7.4,-4.6);ortDing(h,'osta_bett',10.9,3.85);ortDing(h,'osta_guck',-13.1,-7.4,gy(-13.1,-7.4));ortDing(h,'osta_feuer',-9,12,gy(-9,12));
// Znünibox auf der Gefriertruhe
const zbox=mesh(merge([[RBX(.62,.3,.44),'#e8364f',M4(0,.15,0)],[RBX(.66,.1,.48),'#fff6ea',M4(0,.34,0)],[RBX(.14,.12,.05),'#ffd23d',M4(0,.28,.24)],[LIMB([[-.16,.39,0],[-.13,.52,0],[.13,.52,0],[.16,.39,0]],[.03,.03],6),'#2a3355']]),SHINY);
raumDing(h,0,zbox,11.6,.98,-5.9,-PI/2);raumLeben(h,0,()=>{zbox.visible=!S.zb;zbox.position.y=h.y+oY(h,0)+.98+abs(sin(now*3))*.06});
ortDing(h,'osta_box',10.75,-5.8,0,{weg:()=>S.zb});LBT.osta_box='Znünibox mitnehmen';
DTU.osta_box=()=>{if(S.zb)return;S.zb=1;S.zn=['fi','fi','e2'];SFX.up();gain(40);dirty=true;toast('Znünibox gefunden!',1);rede('Znünibox',['Auf dem Deckel steht: «Gehört Dr. Vera. FINGER WEG!» Du hast keine Finger.','Acht Fächer für Essen. Fische packst du ein, sobald deine Flossen voll sind. Und du wirst langsamer hungrig.'])};
const cd=(d,s)=>{if(now<(d.cd||0))return 0;d.cd=now+s;return 1};
Object.assign(LBT,{osta_mikro:'Ins Mikroskop schauen',osta_bett:'Kurz hinlegen',osta_guck:'Am Schneehaufen klopfen',osta_feuer:'Am Feuer wärmen'});
Object.assign(DTU,{
 osta_mikro:d=>{if(!cd(d,3))return;SFX.klick();toast(pick(['Eine Schneeflocke. Sie winkt.','Du siehst ein sehr grosses Auge. Es ist deins.','Ein winziger Pinguin. Er klapst eine Bakterie.','Forschungsergebnis: kalt.']))},
 osta_bett:d=>{if(!cd(d,5))return;S.en=min(magen(),S.en+15);SFX.pust();puff(d.x+.5,d.y+1,d.z+1,8,.6,1,-1,1.2);toast(pick(['Zzz. Von oben schnarcht es zurück.','Das Kissen riecht nach Fischstäbli.','Drei Sekunden Schlaf. Neuer Rekord.']))},
 osta_guck:d=>{if(!cd(d,3))return;SFX.klopf();setTimeout(()=>{SFX.hm();rede('Schneehaufen',[pick(['«Psst! Ich bin ein ganz normaler Schnee.»','«Du verscheuchst die Forschungsobjekte! Also dich.»','«Passwort?» ... «Falsch. Aber komm ruhig näher.»'])])},400)},
 osta_feuer:d=>{if(!cd(d,3))return;S.en=min(magen(),S.en+10);gain(2);SFX.pust();puff(RS[0]-10,d.y+.8,RS[1]+12,16,1,2.5,-1,1);toast(pick(['Warm! Deine Federn dampfen.','Die Suppe ist aus Schnee. Jetzt ist sie weg.','Ein Funke auf dem Po. Ausgezeichnet.']))}});
}
