// Ausschmücken: bunker2. Unartigen-Amt: Schwebekammer (Norden Mitte) und Ersatz-Santa-Halle (Osten)
{const H=ORT.bunker,A=bildAtlas(2048),Q_=[],F=(n,w,h,f)=>Q_.push([n,w,h,f]);
// ───────── Malhilfen ─────────
const txt=(x,t,a,b,g,c,m=1e4)=>{x.fillStyle=c;x.font=g+'px "Lilita One",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,a,b,m)};
const re=(x,c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},kr=(x,c,a,b,q,s=q)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,q,s,0,0,TAU);x.fill()};
const li=(x,c,d,...p)=>{x.strokeStyle=c;x.lineWidth=d;x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()};
const rahm=(x,w,h,c,i='#fff6ea')=>{re(x,c,0,0,w,h);re(x,i,8,8,w-16,h-16)};
const schild=(n,w,h,bg,fg,...z)=>F(n,w,h,x=>{rahm(x,w,h,'#3a2418',bg);z.forEach((t,i)=>txt(x,t,w/2,h*(i+.5)/z.length,min(h/z.length*.74,54)*(i?.75:1),fg,w-28))});
schild('schwer',768,192,'#14101c','#9fd8ff','HEUTE SCHWERKRAFT: NEIN','Morgen vielleicht. Güetzli bitte festhalten.');
schild('hoho',640,160,'#b8322f','#fff6ea','HO-HO-HO-ÜBUNGSRAUM','Lautstärke: mindestens «Ho»');
schild('bart',640,160,'#fff6ea','#b8322f','BART-PFLEGE','Waschen, föhnen, weissen');
schild('tank',512,128,'#2f5fa8','#fff','MILCH- UND GÜETZLI-TANK','Nachschub für 2 Milliarden Kamine');
schild('garde',512,128,'#ffd23d','#14101c','RAUMANZÜGE FÜR RENTIERE','Geweih selber einfädeln');
schild('bank',384,96,'#f3ead2','#30241a','BEOBACHTUNGSBANK','Nur schauen. Nicht schweben.');
schild('dusche',256,128,'#22a86b','#fff','NOTDUSCHE','auch gegen Russ');
schild('guetz',448,96,'#c98f52','#30241a','GÜETZLI-VERSUCH Nr. 812','Ergebnis: schwebt. Schmeckt.');
schild('helium',320,96,'#fff6ea','#b8322f','HELIUM','Ho wird zu Hi');
schild('ersatz',448,96,'#c7cedd','#30241a','ERSATZTEILE','Stiefel links: ausverkauft');
schild('reserve',512,96,'#fff6ea','#b8322f','RESERVE-BÄRTE UND -MÄNTEL','Grösse: rund');
schild('kamin',512,128,'#8a3b2c','#fff6ea','ÜBUNGSKAMIN','Einatmen. Bauch einziehen. Plumps.');
schild('dreh',320,96,'#fff6ea','#2f5fa8','DREHSTUHL','Vor dem Güetzli, nicht nachher');
schild('werkb',384,96,'#6b4526','#ffd23d','GLÖCKCHEN-SERVICE','Bimmelt es nicht, kommt es weg');
F('zentr',512,320,x=>{rahm(x,512,320,'#5a5566','#1a2338');txt(x,'SCHWERKRAFT-ZENTRALE',256,34,34,'#9fd8ff');for(let i=0;i<4;i++){const a=70+i*124;kr(x,'#fff',a,112,46);li(x,'#e8364f',7,[a,112],[a+cos(-3+i*.8)*36,112+sin(-3+i*.8)*36]);txt(x,['OBEN','UNTEN','QUER','MILCH'][i],a,178,22,'#fff6ea')}x.strokeStyle='#7dffa8';x.lineWidth=4;x.beginPath();for(let i=0;i<=44;i++){const a=34+i*10,b=235+sin(i*.8)*22*(i<30?1:.1);i?x.lineTo(a,b):x.moveTo(a,b)}x.stroke();txt(x,'g = 0,0  (laut Praktikant)',256,292,24,'#ffd23d')});
F('proto',384,480,x=>{rahm(x,384,480,'#8a5a30','#c9925a');txt(x,'TESTPROTOKOLLE',192,40,34,'#30241a');[['Rudi','dreht sich noch'],['Sack Nr. 4','Inhalt überall'],['Santa 9','Hose oben, Santa unten'],['Kakao','eine grosse Kugel'],['Wichtel Ueli','an der Decke. Seit Di.'],['Fondue','NIE WIEDER']].forEach(([a,b],i)=>{const u=24+(i%2)*176,v=72+(i/2|0)*132;re(x,['#fff','#ffe98a','#dff1fa'][i%3],u,v,160,118);kr(x,'#e8364f',u+80,v+8,8);txt(x,a,u+80,v+40,28,'#30241a',150);txt(x,b,u+80,v+76,20,'#30241a',150);li(x,'#999',2,[u+20,v+100],[u+140,v+100])})});
F('formel',384,256,x=>{rahm(x,384,256,'#6b4526','#1f4a3a');const c='#f4f0e4';txt(x,'F = m · Ho³',192,50,40,c);txt(x,'Rentier + Schwung = Decke',192,108,28,c);txt(x,'Decke − Schwung = Rentier',192,150,28,c);li(x,c,4,[60,230],[110,200],[160,230],[210,185],[260,230],[320,190]);txt(x,'q.e.d. (vermutlich)',270,238,20,'#ffd23d')});
F('mond',256,320,x=>{re(x,'#171a3a',0,0,256,320);const r=rng(4);for(let i=0;i<60;i++)kr(x,'#fff',r()*256,r()*320,1+r()*2);kr(x,'#e9e4c8',150,120,70);for(const[a,b,q]of[[130,100,14],[180,140,20],[140,160,9]])kr(x,'#c9c4a8',a,b,q);kr(x,'#8a5a30',70,200,34,20);kr(x,'#8a5a30',104,180,17);kr(x,'#e8364f',120,180,7);li(x,'#8a5a30',5,[100,166],[90,138],[104,146]);txt(x,'ZIEL: MOND',128,262,34,'#ffd23d');txt(x,'Lieferung bis 24.',128,298,22,'#fff')});
const plan=(n,t,u,fu)=>F(n,320,256,x=>{re(x,'#f3ead2',0,0,320,256);re(x,'#22406e',8,8,304,240);for(let i=1;i<10;i++){li(x,'rgba(255,255,255,.12)',1,[i*32,8],[i*32,248]);li(x,'rgba(255,255,255,.12)',1,[8,i*26],[312,i*26])}txt(x,t,160,32,26,'#fff',290);fu(x);txt(x,u,160,230,19,'#ffd23d',290)});
const W='#dfeaff';
plan('pl0','SANTA, SCHNITT A–A','Teil 7: Güetzlifach (vergrössert)',x=>{x.strokeStyle=W;x.lineWidth=3;x.beginPath();x.arc(160,86,26,0,TAU);x.stroke();x.beginPath();x.ellipse(160,152,52,44,0,0,TAU);x.stroke();li(x,W,3,[136,62],[190,44],[186,70]);li(x,W,3,[132,192],[128,210],[150,210]);li(x,W,3,[188,192],[192,210],[170,210]);li(x,'#ffd23d',2,[180,150],[270,120]);txt(x,'7',280,116,22,'#ffd23d')});
plan('pl1','HO-LEITUNG','Ho nie knicken',x=>{li(x,W,6,[40,70],[140,70],[140,170],[260,170],[260,90]);for(const[a,b,t]of[[40,70,'Ho'],[140,120,'Ho'],[200,170,'Ho!'],[260,90,'HO']]){kr(x,'#e8364f',a,b,20);txt(x,t,a,b,18,'#fff')}});
plan('pl2','BARTWUCHS','Ab 3 m: Stolpergefahr',x=>{[20,44,70,102,140].forEach((h,i)=>{const a=56+i*52;kr(x,'#f2c8a8',a,72,14);x.fillStyle='#fff';x.beginPath();x.moveTo(a-18,78);x.lineTo(a+18,78);x.lineTo(a,88+h*.95);x.fill();txt(x,(i+1)+'.',a,54,16,W)})});
plan('pl3','WARTUNGSPLAN','Nr. 12 schnarcht: ölen',x=>{for(let j=0;j<5;j++){txt(x,['Bauch','Bart','Stiefel','Lachen','Schlaf'][j],60,66+j*32,20,W);for(let i=0;i<6;i++){x.strokeStyle=W;x.lineWidth=2;x.strokeRect(112+i*32,54+j*32,24,24);if((i*7+j*3)%5<3)li(x,'#7dffa8',4,[116+i*32,66+j*32],[122+i*32,73+j*32],[134+i*32,57+j*32])}}});
F('bauch',768,448,x=>{rahm(x,768,448,'#6b4526','#fff6ea');txt(x,'BAUCHMASS-TAFEL',384,44,44,'#b8322f');[['zu schmal',42,'Kissen'],['fast',64,'Fondue'],['SANTA',88,'perfekt'],['zu rund',118,'Kamin zu']].forEach(([a,r,b],i)=>{const u=110+i*185;kr(x,'#e2263f',u,220,r,r*.9);re(x,'#14101c',u-r,214,r*2,20);re(x,'#ffd23d',u-14,210,28,28);kr(x,'#f2c8a8',u,220-r*.9-26,28);kr(x,'#fff',u,220-r*.9-6,26,18);txt(x,a,u,356,32,'#30241a');txt(x,b,u,394,26,'#8a5a30')});li(x,'#22a86b',8,[438,424],[522,424])});
F('schlaf',512,320,x=>{rahm(x,512,320,'#5a5566','#0b1a18');txt(x,'SCHLAFANZEIGE: DER ECHTE',256,34,30,'#7dffa8');x.strokeStyle='#7dffa8';x.lineWidth=5;x.beginPath();for(let i=0;i<=46;i++){const a=26+i*10,b=130-(i%12===6?60:i%12===7?-30:0)+sin(i*.5)*6;i?x.lineTo(a,b):x.moveTo(a,b)}x.stroke();txt(x,'Z z z',420,88,44,'#9fd8ff');txt(x,'Schnarchpegel: 74 dB',256,214,30,'#fff6ea');txt(x,'Traum: Güetzli',256,254,30,'#fff6ea');txt(x,'Geweckt seit 1962: 0 mal',256,294,26,'#ffd23d')});
F('mess',192,480,x=>{rahm(x,192,480,'#3a2418','#14101c');txt(x,'HO-METER',96,34,30,'#fff6ea');[['FENSTER KAPUTT','#e8364f'],['SEHR GUT','#ff9d3a'],['HO!','#ffd23d'],['ho','#7dffa8'],['hüstel','#9fd8ff']].forEach(([t,c],i)=>{re(x,c,18,66+i*80,30,72);txt(x,t,118,102+i*80,24,c,126)})});
F('noten',192,128,x=>{re(x,'#fff6ea',0,0,192,128);txt(x,'Ho-ho-Arie',96,18,22,'#30241a');for(let j=0;j<2;j++){for(let i=0;i<5;i++)li(x,'#555',1.500,[10,40+j*48+i*7],[182,40+j*48+i*7]);for(let i=0;i<6;i++){const a=28+i*28,b=44+j*48+((i*3+j)%5)*5;kr(x,'#111',a,b,7,5);li(x,'#111',2,[a+6,b],[a+6,b-24])}}});
F('teppich',768,256,x=>{rahm(x,768,256,'#ffd23d','#7a2a3a');for(let i=0;i<11;i++){txt(x,'HO',50+i*67,i%2?70:186,24+i*4,'rgba(255,246,234,.4)')}});
F('fliese',768,256,x=>{for(let j=0;j<4;j++)for(let i=0;i<12;i++)re(x,(i+j)%2?'#e9eef4':'#9fc3da',i*64,j*64,64,64);const r=rng(9);for(let i=0;i<90;i++)kr(x,'#fff',r()*768,r()*256,3+r()*9,2+r()*3)});
F('gelb',192,192,x=>{re(x,'#ffd23d',0,0,192,192);for(let i=-8;i<8;i++)li(x,'#14101c',16,[i*32,0],[i*32+192,192]);re(x,'#22a86b',26,26,140,140);txt(x,'HIER',96,72,38,'#fff');txt(x,'STEHEN',96,116,32,'#fff')});
for(const q of Q_.sort((a,b)=>b[2]-a[2]))A.feld(...q);

// ───────── Bausteine ─────────
const B=(x,y,z,w,h,d,c,sol=0,ry=0)=>kBox(x,y,z,w,h,d,c,sol,ry),Zy=(x,y,z,r,h,c,n=7,top=1,sol=0)=>kCyl(x,y,z,r,h,c,n,top,sol);
const Ku=(x,y,z,c,sx,sy=sx,sz=sx)=>kP(max(sx,sy,sz)<.2?'oct':'sph 6 5',M4(x,y,z,0,0,0,sx,sy,sz),c),Ok=(x,y,z,c,sx,sy=sx,sz=sx,ry=0)=>kP('oct',M4(x,y,z,0,ry,0,sx,sy,sz),c);
const Ro=(x,y,z,rx,rz,r,l,c)=>kP('cyl 5 1',M4(x,y,z,rx,0,rz,r,l,r),c); // Rohr: ab (x,y,z), rx=PI/2 → +z, rz=-PI/2 → +x
const Ri=(x,y,z,r,c,rx=0,ry=0)=>kP(r>.6?'tor 11 .1':'tor 7 .1',M4(x,y,z,rx,ry,0,r,r,r),c);
const M_='#c7cedd',D_='#33364c',H_='#a9733f',H2='#6b4526',RT='#c8243a',WS='#f4f0ea',SW='#14101c',GE='#ffd23d';
// Santamantel an der Stange, Rücken gegen +x
const mantel=(x,z)=>{Zy(x,1,z,.55,1.450,RT,7,.55);Zy(x,.95,z,.58,.18,WS,7,.98);Zy(x,1.650,z,.5,.14,SW,7,.93);B(x-.47,1.640,z,.06,.17,.22,GE);for(const s of[-1,1]){Ro(x,2.300,z+s*.3,PI+s*-.5,0,.14,.95,RT);Ku(x,1.450,z+s*.77,WS,.17)}B(x,2.450,z,.04,.25,.04,M_)};
// Bart: oben bei y
const bart=(x,y,z)=>{kP('cyl 9 0',M4(x,y,z,PI,0,0,.22,.85,.38),WS);for(const s of[-1,1])Ku(x-.12,y,z+s*.18,WS,.12,.12,.19);Ku(x-.16,y+.04,z,'#f2a8a0',.08)};
const stiefel=(x,y,z,c=SW)=>{B(x,y,z,.3,.5,.3,c);B(x-.14,y,z,.45,.22,.3,c);B(x,y+.42,z,.36,.14,.36,WS)};
const kiste=(x,z,s,c,ry)=>{B(x,0,z,s,s*.7,s,c,1,ry);B(x,0,z,s*.16,s*.72,s+.03,'#fff6ea',0,ry)};
const hocker=(x,z,c=RT,sol=1)=>{Zy(x,0,z,.35,.06,D_,7);Zy(x,.06,z,.08,.5,M_,7);Zy(x,.56,z,.42,.16,c,9,1,sol)};
const flasche=(x,y,z,c)=>{Zy(x,y,z,.09,.3,c,7);Zy(x,y+.3,z,.04,.1,WS,7)};

raum(H,0,y=>{
// ═════ Schwebekammer (x ±16.5, z −40…−14.5; Ring um (0,−23) bleibt frei) ═════
// Warnstreifen um den Ring und am Pult
for(let i=0;i<28;i++){const a=(i+.5)/28*TAU;B(cos(a)*8.300,0,-23+sin(a)*8.300,.9,.025,.3,i%2?GE:SW,0,-a+PI/2)}
for(let i=0;i<12;i++)B(13.800,0,-26.300+i*.6,.25,.025,.6,i%2?GE:SW);
// Generatoren mit Spulen und Kabeln zum Ring
for(const s of[-1,1]){const x=s*9;B(x,0,-23,1.500,.9,2.400,'#4c5578',1);B(x,.9,-23,1.200,.2,2,GE);for(const t of[-1,1]){const z=-23+t*.6;Zy(x,1.100,z,.3,1.200,'#c98f52',9);for(let k=0;k<3;k++)Zy(x,1.300+k*.34,z,.4,.09,D_,7);Ku(x,2.500,z,hdr(.6,1.800,3),.26)}
 B(x-s*.76,.35,-23,.04,.3,1.400,SW);for(let i=0;i<5;i++)B(x-s*.79,.42,-23.500+i*.25,.03,.14,.14,i%2?hdr(.4,2.600,.9):hdr(3,.6,.3));
 for(const[dz,c]of[[-.7,SW],[0,RT],[.7,SW]])B(s*8.050,0,-23+dz,.5,.09,.14,c)}
B(10.800,0,-21.800,2.200,.05,.12,SW);B(11.900,0,-22.500,.12,.05,1.500,SW);B(13.500,0,-23.100,3.400,.05,.12,SW);
// Kontrollpult an der Ostwand, mit Hebeln
B(15.900,0,-23,1.200,1,5.600,'#5a6288',1);B(15.800,1,-23,1.400,.16,5.800,M_);kP('box',M4(16.100,1.280,-23,0,0,.5,.8,.1,5.600),D_);
for(let i=0;i<6;i++){const z=-25.300+i*.92,w=[.45,-.4,.2,-.15,.5,-.5][i];B(15.450,1.160,z,.34,.04,.16,SW);Ro(15.450,1.180,z,0,w,.04,.55,M_);Ku(15.450-sin(w)*.55,1.180+cos(w)*.55,z,[RT,GE,'#22a86b'][i%3],.12)}
for(let i=0;i<9;i++)Zy(15.950,1.160,-25.300+i*.58,.11,.1,[RT,GE,'#22a86b','#2f7bff'][i%4],7);
for(const z of[-25,-21]){hocker(14,z,'#2f5fa8');B(13.650,.72,z,.14,.8,.6,'#2f5fa8')}
Zy(15.500,1.160,-20.500,.14,.3,WS,7);Ri(15.320,1.330,-20.500,.09,WS);B(15.600,1.160,-25.800,.5,.04,.7,WS,0,.2);
// Beobachtungsbank an der Südwand (rechts), Protokolltisch (links)
B(9,.45,-14.850,5.600,.14,.75,H_,1);B(9,.59,-14.550,5.600,.7,.14,H_);for(const x of[6.500,9,11.500])B(x,0,-14.850,.16,.45,.65,D_);
for(const[x,c]of[[7.200,RT],[10.800,'#22a86b']]){Zy(x,.59,-14.900,.13,.3,c,7);Zy(x,.89,-14.900,.15,.06,WS,7)}Zy(9.200,.59,-14.900,.34,.05,M_,9);for(let i=0;i<5;i++)Ok(9.050+i*.08,.71,-14.950+(i%2)*.14,H_,.13,.07,.13,i);
B(-9,.75,-15,4.200,.1,.8,H_,1);for(const x of[-10.900,-7.100])B(x,0,-15,.14,.75,.7,H2);for(let i=0;i<6;i++)B(-10.600+i*.55,.85+(i%3)*.04,-15,.42,.04,.52,[WS,'#ffe98a','#dff1fa'][i%3],0,i*.4-1);
for(let i=0;i<5;i++)B(-7.600,.85+i*.09,-15,.5,.09,.66,i%2?'#2f5fa8':'#89a892',0,(i%2)*.15);
// Raumanzüge für Rentiere an der Westwand
Ro(-15.700,3.050,-28.400,PI/2,0,.06,9.400,M_);for(const z of[-28.400,-19])Ro(-16.550,3.050,z,0,-PI/2,.05,.9,M_);
for(let i=0;i<4;i++){const z=-27.200+i*2.350,x=-15.700,c=['#e9eef4','#ffb02e','#e9eef4','#d8d0f0'][i];
 Zy(x,1.150,z,.55,1.300,c,9,.85,0);B(x+.5,1.600,z,.1,.55,.6,'#8f98c0');Ku(x+.57,1.950,z-.15,hdr(3,.5,.3),.06);Ku(x+.57,1.950,z+.15,hdr(.4,2.600,.9),.06);Zy(x,1.150,z,.6,.16,D_,9);
 for(const s of[-1,1]){Zy(x-.05,.25,z+s*.28,.19,.95,c,7);B(x+.02,.05,z+s*.28,.5,.26,.32,D_);Ro(x,2.300,z+s*.4,s*2.500,0,.14,.85,c)}
 Ku(x,2.900,z,'#bfe6ff',.46);Zy(x,2.440,z,.4,.14,GE,9);for(const s of[-1,1]){Ro(x,3.250,z+s*.18,s*.55,0,.05,.6,H2);Ro(x,3.550,z+s*.35,s*-.35,0,.04,.35,H2)}if(i===1)Ku(x+.46,2.850,z,hdr(4,.3,.2),.1);
 B(-16.500,0,z,.16,3.400,1.500,'#6f7698')}
B(-15.400,0,-28.600,1.300,.45,.5,H_,1);B(-15.400,0,-18.700,1.300,.45,.5,H_,1);
// Sicherheitsdusche
Ro(-16.150,0,-16,0,0,.09,3.700,'#22a86b');Ro(-16.150,3.650,-16,0,-PI/2,.07,1.100,'#22a86b');Zy(-15.050,3.300,-16,.55,.3,GE,9,.4);Ro(-15.200,2.200,-16.200,0,0,.015,1.200,M_);Ri(-15.200,2.050,-16.200,.18,RT);Zy(-15.050,0,-16,.8,.04,M_,9);
// Nordwand hinter dem Gleis: Güetzliregal, Helium, Drehstuhl, Mondrakete
for(const x of[-5.400,-1.800,1.800,5.400])B(x,0,-39.550,.16,3.700,.8,H2);for(let k=0;k<4;k++){B(0,.5+k*.9,-39.550,11,.1,.85,H_,k?0:1);for(let i=0;i<9;i++){const x=-4.900+i*1.220;if((i+k)%3===0){Zy(x,.6+k*.9,-39.500,.3,.45,[RT,'#22a86b','#2f7bff'][k%3],5);Zy(x,1.050+k*.9,-39.500,.32,.08,GE,5)}else for(let j=0;j<2;j++)Ok(x+(j-.5)*.3,.72+k*.9+(j%2)*.1,-39.400,j%2?'#e8b06a':'#c98a4e',.17,.1,.17,i+j)}}
for(let i=0;i<5;i++){const x=-14.800+i*1.050,c=['#2f7bff','#e2263f','#2f7bff','#22a86b','#ffd23d'][i];Zy(x,0,-39.300,.4,2.200,c,9,1,1);Ku(x,2.200,-39.300,c,.4,.3,.4);Zy(x,2.400,-39.300,.1,.25,M_,7)}B(-12.700,1.400,-38.850,5.300,.08,.06,SW);
for(const[x,h,c]of[[-11,1.200,'#ff6fae'],[-8.600,.8,'#2f7bff']]){Ku(x,3.200+h,-39.200,c,.45,.55,.45);Ro(x,2.400,-39.200,0,0,.012,h+.3,WS)}
{const x=10.500,z=-38;Zy(x,0,z,1.200,.3,D_,9,1,1);Zy(x,.3,z,.2,.8,M_,7);Ri(x,2.300,z,1.350,GE);Ri(x,2.300,z,1.150,RT,0,PI/2);Ri(x,2.300,z,.95,'#2f7bff',PI/2);B(x,1.750,z,.7,.14,.6,'#5a3a22');B(x,1.880,z-.3,.7,.9,.14,'#5a3a22')}
{const x=15,z=-38.300;Zy(x,.9,z,.75,2.600,WS,9,1,1);kP('cyl 9 0',M4(x,3.500,z,0,0,0,.75,1.300,.75),RT);for(let i=0;i<3;i++){const a=i/3*TAU;B(x+cos(a)*.8,0,z+sin(a)*.8,.7,1.200,.16,RT,0,-a)}Ku(x,2.600,z+.72,'#bfe6ff',.28,.28,.1);Ri(x,2.600,z+.78,.3,D_)}

// ═════ Ersatz-Santa-Halle (x 17.5…43) ═════
// Milch- und Güetzlitanks an der Ostwand, Nordende
for(const[z,c,d]of[[-29,WS,'#2f7bff'],[-24.800,'#c98a4e','#8a3b2c']]){const x=41.400;for(const a of[-1,1])for(const b of[-1,1])B(x+a*.8,0,z+b*.8,.18,.9,.18,D_);Zy(x,.8,z,1.450,3.600,c,11,1,1);for(const h of[1.200,2.600,4])Zy(x,h,z,1.490,.16,d,11);kP('dom 13',M4(x,4.400,z,0,0,0,1.450,.8,1.450),d);
 Ro(x,5,z,0,0,.14,1.200,M_);Ro(x,6.200,z,0,-PI/2,.14,1.600,M_);Ro(x-1.400,1.300,z,0,PI/2,.11,.8,M_);Ri(x-2.050,1.500,z,.24,RT,0,PI/2)}
Ro(42.900,6.200,-29,PI/2,0,.14,4.200,M_);
B(39.600,0,-26.900,.7,.9,1.800,M_,1);for(let i=0;i<3;i++){const z=-27.500+i*.6;Zy(39.600,.9,z,.14,.34,WS,7);Zy(39.600,1.240,z,.15,.05,'#2f7bff',7)}
for(const z of[-29,-24.800])for(const[x,h,dz]of[[39.400,1.200,.3],[39.500,.7,.8],[39.700,.25,1.300]])Ku(x,h,z+(z<-27?dz:-dz)*.9,SW,.13);
// Ersatzteilregal: Stiefel, Gürtel, Mützen, Knöpfe
for(const z of[-17,-14,-11,-8,-5])B(42.500,0,z,.9,3.600,.14,H2);for(let k=0;k<4;k++)B(42.500,.35+k*1.050,-11,.95,.1,12.100,H_,k?0:1);
for(let i=0;i<6;i++){const z=-16.300+i*2;stiefel(42.500,.45,z,i%3?SW:'#3a2618');stiefel(42.500,.45,z+.5,i%3?SW:'#3a2618')}
for(let i=0;i<6;i++){const z=-16+i*2;Ri(42.400,2,z,.42,SW,0,PI/2);B(42.350,1.500,z,.08,.3,.34,GE)}
for(let i=0;i<9;i++){const z=-16.400+i*1.380;if(i%2){B(42.500,2.550,z,.7,.55,.8,['#c98f52','#a9733f'][(i>>1)%2]);B(42.140,2.720,z,.03,.2,.5,WS)}else{kP('cyl 9 0',M4(42.500,2.630,z,.25,0,0,.36,.8,.36),RT);Zy(42.500,2.550,z,.4,.16,WS,7);Ku(42.500,3.400,z+.2,WS,.12)}}
// Schlafanzeige: Tischchen mit Wecker (Schild hängt darüber)
B(42.300,0,0,1.200,.85,3,'#5a6288',1);Ku(42.200,1.150,-.8,RT,.28);for(const s of[-1,1])Ku(42.200,1.420,-.8+s*.18,GE,.12);Zy(42.200,.85,.4,.16,.34,'#2f5fa8',7);for(let i=0;i<3;i++)Ro(42.900,.9,.9+i*.2,0,0,.03,1.100,[RT,GE,'#22a86b'][i]);
// Reserve-Mäntel und -Bärte an Stangen
for(const z of[5.200,18])Ro(41.600,0,z,0,0,.09,2.800,D_);Ro(41.600,2.750,5.200,PI/2,0,.07,12.800,M_);for(let i=0;i<6;i++)mantel(41.600,6.500+i*2.050);B(41.600,0,11.600,.9,.4,12.400,H2,1);for(let i=0;i<6;i++){const z=6.500+i*2.050;stiefel(41.500,.4,z-.2);stiefel(41.500,.4,z+.25)}
B(42.920,3.100,11.600,.1,.14,11,H2);for(let i=0;i<7;i++)bart(42.760,3.200,6.700+i*1.630);
// Glöckchen-Werkbank am Südende
B(42.200,.85,27,1.300,.14,5.400,H_,1);for(const z of[24.600,29.400])B(42.200,0,z,1.100,.85,.16,H2);B(42.300,.3,27,.9,.08,4.600,H2);
for(let i=0;i<5;i++){const z=25.200+i*.9;Zy(42,1,z,.24,.3,GE,7,.5);Ku(42,1.320,z,GE,.09)}B(41.900,.99,29.200,.5,.3,.4,RT);for(let i=0;i<4;i++){const z=25+i*1.300;B(42.950,2+(i%2)*.3,z,.08,1.100,.14,H2);B(42.900,2.850+(i%2)*.3,z,.14,.26,.55,M_)}
kiste(41.700,31.800,1.300,'#22a86b',.3);kiste(41.900,-34,1.200,'#ff6fae',-.2);kiste(33.200,-29.300,1.200,'#ffc22e',.5);kiste(33.200,29.300,1.200,'#2f7bff',-.4);
// Ho-ho-ho-Übungsraum (zwischen Gleis und Röhren, Nordseite)
B(23.500,0,-30.800,3.200,.22,2,H_,1);B(23.500,.22,-30.800,2.800,.04,1.700,RT);
for(const x of[20.300,26.400,27.900]){Zy(x,0,-30.600,.35,.05,D_,7);Ro(x,0,-30.600,0,0,.04,1.250,M_);kP('box',M4(x,1.250,-30.600,-.4,0,0,.9,.6,.05),D_)}
B(30.400,0,-31.300,1.100,.3,.7,D_,1);B(30.400,.3,-31.400,.9,4.300,.3,SW);for(const x of[29.950,30.850])B(x,.3,-31.200,.08,4.300,.08,M_);
for(const x of[19.300,31.600]){Ro(x,0,-31.900,0,0,.08,4.100,D_)}B(25.450,3.950,-31.950,12.300,.1,.08,D_);
B(21,0,-31.500,1,1,.7,D_,1);for(const h of[.3,.72])Ri(21,h,-31.130,.2,M_);
// Bart-Pflegestation (Südseite)
for(const x of[21.500,25.500,29.500]){B(x,0,31.900,1.500,.12,.5,H2);for(const s of[-1,1])B(x+s*.72,0,31.900,.1,3,.1,H_);B(x,1.300,31.950,1.340,1.650,.08,H_);B(x,1.380,31.900,1.180,1.490,.03,'#cfe9f4');B(x-.25,1.700,31.870,.08,.9,.02,WS);
 B(x,.95,31.500,1.500,.08,.6,WS,1);B(x,0,31.500,.12,.95,.12,M_);flasche(x-.55,1.030,31.500,'#2f7bff');flasche(x-.35,1.030,31.550,'#ff6fae');B(x+.1,1.030,31.400,.5,.04,.14,'#8a3b2c');for(let i=0;i<5;i++)B(x-.1+i*.1,1.030,31.530,.03,.03,.14,'#8a3b2c');
 Ro(x+.4,1.150,31.450,0,-PI/2,.13,.34,RT);B(x+.5,1.030,31.450,.09,.14,.09,SW);
 hocker(x,30.200);B(x,.72,29.780,.8,.85,.12,RT)}
for(const x of[19.400,31.600])Ro(x,0,31.950,0,0,.08,4.300,D_);B(25.500,4.150,32,12.200,.1,.08,D_);
Ro(23.500,0,29.700,0,0,.05,1.800,M_);Zy(23.500,0,29.700,.3,.05,D_,7);kP('dom 13',M4(23.500,1.750,29.700,0,0,0,.45,.45,.45),'#ff9dbe');
// Übungskamin an der Nordwand
{const x=24,z=-39,c='#a2483a';for(const s of[-1,1])B(x+s*1.100,0,z,.6,3.200,1.600,c,1);B(x,2,z,1.600,1.200,1.600,c);B(x,0,z-.65,1.600,2,.3,SW,1);B(x,3.200,z,3.200,.25,1.900,H2);B(x,3.450,z,1.900,1.500,1.200,c);B(x,4.950,z,2.200,.22,1.500,'#f4f0ea');
 for(let j=0;j<6;j++)for(const s of[-1,1])B(x+s*(1.050+(j%2)*.14),.3+j*.48,z+.81,.34,.06,.03,'#d9a08a');
 for(const s of[-1,1]){Zy(x+s*.34,5.170,z,.2,.55,RT,7);stiefel(x+s*.34,5.700,z)}B(x,0,z+1.300,2.600,.14,1,'#2f5fa8')}
kiste(28,-38.800,1.400,RT,.2);for(let i=0;i<3;i++)Ku(28+i*.3-.3,1.300,-38.800+(i%2)*.3,'#8a5a30',.4,.36,.4);
B(19.600,0,-39.300,.14,4,.14,H_);B(21,0,-39.300,.14,4,.14,H_);for(let i=1;i<9;i++)B(20.300,i*.44,-39.300,1.400,.09,.09,H_);
// Bauchmass an der Südwand: Waage und Messband
B(33.500,0,39.100,1.800,.2,1.300,M_,1);Ro(33.500,0,39.700,0,0,.09,2.400,D_);Ku(33.500,2.500,39.700,WS,.45,.45,.16);B(33.500,2.480,39.530,.05,.34,.02,RT);
Zy(20.500,0,38.800,.8,.45,GE,9,1,1);Ri(20.500,.55,38.800,.55,RT,PI/2);Ri(20.500,.68,38.800,.45,WS,PI/2);
B(37.500,0,39.400,2.400,.5,.9,H_,1);for(let i=0;i<4;i++){Zy(36.600+i*.6,.5,39.400,.22,.06,M_,7);Ok(36.600+i*.6,.7,39.400,'#c98a4e',.2,.14,.2,i)}
// Wand zur grossen Halle: Feuerlöscher und Leisten unter den Plänen
for(const z of[-27,-19.800,-6.200,6.200,19.800,27]){Zy(17.700,.7,z,.2,.85,RT,7);Zy(17.700,1.550,z,.08,.18,SW,7)}
for(const s of[-1,1])B(17.460,1.250,s*16,.08,.1,19,H2)});

// ───────── Bilder ─────────
const b=(n,x,h,z,ry,w,q)=>A.bild(H,0,n,x,h,z,ry,w,q),bo=(n,x,z,w,q)=>A.boden(H,0,n,x,z,0,w,q);
b('schwer',0,6,-39.950,0,13,3.250);b('mond',-9,4.200,-39.950,0,2,2.500);b('helium',-12.700,3.200,-38.820,0,2.300,.7);b('guetz',0,4,-39.100,0,4.600,.98);b('dreh',10.500,4.600,-39.950,0,3,.9);
b('formel',-14.500,5.200,-39.950,0,3.600,2.400);
b('zentr',16.560,3.600,-23,-PI/2,5.600,3.500);b('formel',16.560,3.200,-17.300,-PI/2,2.700,1.800);b('mond',16.560,3.300,-27.800,-PI/2,1.900,2.370);
b('garde',-16.400,4.400,-23.700,PI/2,6.400,1.600);b('dusche',-16.560,4.500,-16,PI/2,2.200,1.100);bo('gelb',-15.050,-16,1.200,1.200);
b('bank',9,2.500,-14.440,PI,4.600,1.150);b('proto',-9,3.100,-14.440,PI,3.200,4);b('pl3',13.800,3,-14.440,PI,2.400,1.920);b('formel',-13.800,3,-14.440,PI,2.600,1.730);
b('tank',42.950,7.300,-27,-PI/2,7,1.750);b('ersatz',42.950,4.600,-11,-PI/2,5.600,1.200);b('schlaf',42.950,3.700,0,-PI/2,4.800,3);b('reserve',42.950,4.500,11.600,-PI/2,7.500,1.400);b('werkb',42.950,4.300,27,-PI/2,4.400,1.100);
[-24,-9,8.500,24].forEach((z,i)=>b('pl'+i,17.440,3.100,z,PI/2,3.800,3.040));[-16,16].forEach((z,i)=>b(['pl2','pl0'][i],17.440,3.100,z,PI/2,3.800,3.040));
b('hoho',25.450,4.600,-31.890,0,6.400,1.600);b('mess',30.400,2.500,-31.210,0,.8,4);bo('teppich',25,-30.300,12.800,3.900);for(const x of[20.300,26.400,27.900])A.bild(H,0,'noten',x,1.560,-30.500,0,.75,.5);
b('bart',25.500,4.800,31.940,PI,6.400,1.600);bo('fliese',25.500,30.300,12.600,3.800);
b('kamin',24,6.700,-39.950,0,5,1.250);b('pl1',31,3.200,-39.950,0,3.400,2.720);b('pl2',37,3.200,-39.950,0,3.400,2.720);
b('bauch',36.500,3.400,39.950,PI,8,4.670);b('pl0',20.500,3.200,39.950,PI,3.400,2.720);
A.fertig();

// ───────── Bewegtes: Pultlämpchen, Ho-Meter, schwebende Güetzli ─────────
const lampen=c=>{const g=merge([...Array(5)].map((_,i)=>[RBX(.14,.14,.14),c,M4(0,0,i*1.100+(i%2)*.2)]));return mesh(g,FAB)};
const L1=lampen(hdr(.5,3,1)),L2=lampen(hdr(3.500,.8,.3));raumDing(H,0,L1,16.150,1.520,-25.500);raumDing(H,0,L2,16.150,1.520,-25);
const PEG=mesh(merge([[RBX(.22,1,.14),hdr(3,2.200,.3),M4(0,.5,0)]]),FAB);raumDing(H,0,PEG,30.400,.45,-31.100);
const GU=merge([[cyl(.22,.22,.09,9),'#c98a4e'],[cyl(.08,.08,.11,7),'#e2263f']]),GS=[[-3.500,3.600],[-1.200,4.700],[2.400,3.900],[4.300,4.900],[-12,3.700],[12.800,4.400]].map(([x,h],i)=>{const m=raumDing(H,0,mesh(GU,FAB),x,h,-37.800);return{m,i,y:m.position.y}});
let ho=-9,hebel=-9;
raumLeben(H,0,()=>{const an=now-hebel<5;L1.visible=sin(now*(an?18:4))>-.2;L2.visible=sin(now*(an?18:4))<.2;
 const d=now-ho;PEG.scale.y=d<2.500?max(.1,3.900*abs(sin(d*5))*(1-d/3)+.2):.25+.12*abs(sin(now*2.300));
 for(const g of GS){g.m.position.y=g.y+sin(now*.9+g.i*2)*.4+(an?sin(now*5+g.i)*.3+1:0);g.m.rotation.set(now*.6+g.i,now*.4,sin(now+g.i))}});

// ───────── Aktionen ─────────
Object.assign(LBT,{obn_pult:'Hebel ziehen',obn_ho:'Ho-ho-ho üben',obn_bart:'Bart föhnen',obn_milch:'Milch zapfen'});
Object.assign(DTU,{
 obn_pult:d=>{if(now-hebel<3)return;hebel=now;SFX.klick();SFX.up();shake=max(shake,.15);puff(d.x+1,d.y+1.500,d.z,12,2,2);toast(pick(['Schwerkraft: weiterhin nein.','Güetzli steigen. Alles normal.','Der Hebel war nur angeklebt.','Oben ist jetzt links.']),1)},
 obn_ho:d=>{if(now-ho<2.500)return;ho=now;SFX.ho();const t=pick(['HO!','Ho ho ho!','Hoooo!']);toast(pick([t+' Sehr gut. Fast echt.',t+' Die Scheibe hat gewackelt.',t+' Nummer 7 ist fast erwacht.','Hi hi? Weniger Helium.']),1);confetti(d.x,d.y+2.200,d.z,12,2)},
 obn_bart:d=>{if(now<(d.t||0))return;d.t=now+3;SFX.pust();puff(d.x,d.y+1.400,d.z,24,2,3);toast(pick(['Flauschstufe 9. Du hast keinen Bart. Egal.','Der Föhn pustet Schnee.','Jetzt sitzt die Frisur. Welche Frisur?']),1)},
 obn_milch:d=>{if(now<(d.t||0))return;d.t=now+8;SFX.blub();puff(d.x,d.y+1.200,d.z,8,1,1);gain(3);toast(pick(['Ein Glas Milch. Santa zählt mit.','Gluck. Ein Güetzli kommt gratis mit.','Milchbart! Passt zum Amt.']),1)}});
ortDing(H,'obn_pult',14.600,-23,0);ortDing(H,'obn_ho',23.500,-29.300,0);ortDing(H,'obn_bart',25.500,29.100,0);ortDing(H,'obn_milch',38.600+.4,-26.900,0);
}
