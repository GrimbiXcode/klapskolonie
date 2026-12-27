// Räume: werk (Hof, Stall, Käserei, Käselager, Klapsi-Markt, die drei Alphäuser)
{const kr_=kRnd;kRnd=0;
const A=bildAtlas(2048),Q_=[],F=(n,w,h,f)=>Q_.push([n,w,h,f]);
// ───────── Malhilfen ─────────
const txt=(x,t,a,b,g,c,m=1e4)=>{x.fillStyle=c;x.font=g+'px "Lilita One",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,a,b,m)};
const re=(x,c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},kr=(x,c,a,b,q,s=q)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,q,s,0,0,TAU);x.fill()};
const li=(x,c,d,...p)=>{x.strokeStyle=c;x.lineWidth=d;x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()};
const rahm=(x,w,h,c,i='#fff6ea')=>{re(x,c,0,0,w,h);re(x,i,8,8,w-16,h-16)};
const schild=(n,w,h,bg,fg,...z)=>F(n,w,h,x=>{rahm(x,w,h,'#3a2418',bg);z.forEach((t,i)=>txt(x,t,w/2,h*(i+.5)/z.length,min(h/z.length*.74,44)*(i?.8:1),fg,w-24))});
const boden=(n,w,h,a,b,fu,extra)=>F(n,w*.75,h*.75,x=>{x.scale(.75,.75);re(x,fu,0,0,w,h);const r=rng(w+h);for(let j=0;j*b<h;j++)for(let i=0;i*a<w;i++){re(x,r()<.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.05)',i*a,j*b,a-2,b-2)}extra&&extra(x,w,h,r)});
// Böden zuerst (gross), dann kleiner werdend
boden('bk',768,480,24,24,'#dcd8cf',(x,w,h)=>{const m=32,P=(a,b)=>[(a+12)*m,(b+7.5)*m];re(x,'#b8cdd8',...P(-9,-4.6),12.4*m,4.2*m);for(const a of[-7,-2.8,1.4])kr(x,'#8fa9b8',...P(a,-2.6),2*m);re(x,'#e8cf96',...P(4.6,1.2),7*m,5.6*m);for(let i=0;i<9;i++)li(x,'#f2b429',9,P(-.3+i*.02,6.4-i*.8),P(.1,6-i*.8));for(let i=0;i<7;i++)kr(x,'#6b7a86',...P(-9+i*1.9,.2),9)});
boden('bm',640,480,32,32,'#e4ded0',(x,w,h)=>{const m=32,P=(a,b,c,d,f)=>re(x,f,(a+10)*m,(b+7.5)*m,c*m,d*m);P(-9.7,-4.6,3.2,7.2,'#bcd9a0');P(-9.7,2.9,7.2,4.4,'#e9c48a');P(-.6,-7.2,6.2,2.6,'#f3d77a');P(5.7,-5,3.9,7.4,'#b9dcea');P(2.4,2.6,6.4,4.6,'#d9d0e6');for(let i=0;i<5;i++){kr(x,'#e8364f',(10-4+i*2)*m,(7.5+2.3)*m,6)}txt(x,'BITTE HIER WARTEN',(10+5.5)*m,(7.5+6.6)*m,20,'#6b4a3a');txt(x,'▲ GLÜCK  ▼ PECH',10*m,(7.5+2.4)*m,22,'#6b4a3a')});
boden('bl',640,440,80,80,'#a9a49c',(x,w,h,r)=>{const m=40,P=(a,b)=>[(a+8)*m,(b+5.5)*m];for(let i=0;i<300;i++)kr(x,r()<.5?'#98938c':'#bab5ad',r()*w,r()*h,1+r()*3);for(const a of[-4.6,-2.2,-.4,2])li(x,'#f2b429',7,P(a,-5),P(a,1.2));li(x,'#f2b429',8,P(-7.4,1.7),P(3.6,1.7),P(3.6,5.2));re(x,'#8a6a9a',...P(3.9,1.2),3.7*m,4*m);txt(x,'STAPLERWEG',...P(-3.4,2.1),22,'#3a3346')});
// Plakate, Schilder, Bilder
F('kach',256,256,x=>{re(x,'#e9e4d0',0,0,256,256);for(let j=0;j<4;j++)for(let i=0;i<4;i++){const a=i*64+3,b=j*64+3;re(x,(i+j)%2?'#2f7d5b':'#3a8f68',a,b,58,58);kr(x,'#8fd8a8',a+29,b+29,17);kr(x,(i+j)%2?'#ffd23d':'#fff6ea',a+29,b+29,7)}});
F('flick',256,384,x=>{const c=['#b8322f','#e8b02a','#2f5fa8','#f3ead2','#2f7d5b','#d98a8a'];for(let j=0;j<24;j++)re(x,c[(j*5)%6],14,j*16,228,16);for(let i=0;i<24;i++){li(x,'#f3ead2',5,[14+i*10,0],[6+i*10,0]);re(x,c[i%6],2,i*16+4,12,6);re(x,c[i%6],242,i*16+4,12,6)}});
F('pizza',256,256,x=>{re(x,'#cfe9f4',0,0,256,256);const r=rng(5);for(let j=0;j<2;j++)for(let i=0;i<2;i++){const a=i*124+12,b=j*124+12;re(x,['#e8364f','#2f5fa8','#2f7d5b','#e8862a'][i+2*j],a,b,108,108);kr(x,'#e8b23a',a+54,b+60,40);for(let k=0;k<9;k++)kr(x,['#b8322f','#5aa84a','#fff6d0'][k%3],a+30+r()*48,b+36+r()*48,6);txt(x,['PIZZA','FISCH','ERBSEN','GLACE'][i+2*j],a+54,b+14,20,'#fff')}});
F('kase',256,320,x=>{rahm(x,256,320,'#6b4526','#f3ead2');txt(x,'UNSERE SORTEN',128,34,28,'#6b4526');[['Mild','#ffe9a8','fast ein Joghurt'],['Rezent','#f0c040','zieht die Socken aus'],['Sehr rezent','#e0962a','zieht die Flossen aus'],['Uralt','#a8642a','spricht Latein'],['Loch','#ffd25a','ohne Käse drumherum']].forEach(([n,c,t],i)=>{const b=72+i*52;kr(x,c,46,b+10,24,18);kr(x,'#fff6d0',52,b+6,5);txt(x,n,148,b,24,'#3a2418',150);txt(x,t,148,b+22,17,'#8a5a30',160)})});
F('tages',256,320,x=>{rahm(x,256,320,'#8a5a30','#26352e');txt(x,'TAGESKARTE',128,36,32,'#ffd23d');[['Chäsfondue','fädig'],['Älplermagronen','mit Apfelmus'],['Rösti','so gross wie du'],['Alpentee','dampft'],['Fischstäbli','nur für Frackträger'],['Nachschlag','immer']].forEach(([a,b],i)=>{txt(x,a,128,80+i*40,24,'#f3efe6');txt(x,b,128,100+i*40,16,'#9fd8b0')})});
F('wzg',384,256,x=>{rahm(x,384,256,'#5a3a24','#c9a26a');txt(x,'WERKZEUG (zurückhängen!)',192,30,24,'#3a2418');li(x,'#6b4526',10,[50,60],[50,230]);for(let i=-1;i<2;i++)li(x,'#5a5566',6,[50+i*18,60],[50+i*18,100]);li(x,'#5a5566',6,[30,100],[70,100]);li(x,'#6b4526',10,[120,55],[120,200]);re(x,'#8f99b3',96,196,48,40);li(x,'#6b4526',9,[178,100],[178,230]);x.strokeStyle='#8f99b3';x.lineWidth=12;x.beginPath();x.arc(214,104,38,PI,PI*1.75);x.stroke();li(x,'#b8322f',8,[270,60],[270,150]);kr(x,'#8f99b3',270,170,28,34);li(x,'#c98f52',9,[320,60],[350,220]);x.strokeStyle='#e8b02a';x.lineWidth=8;for(let i=0;i<3;i++){x.beginPath();x.arc(320,190,20+i*9,0,TAU);x.stroke()}txt(x,'leer: Hammer',230,230,18,'#b8322f')});
F('stroh',256,256,x=>{const r=rng(3);for(let i=0;i<700;i++){const a=r()*256,b=r()*256,q=r()*TAU,l=8+r()*20,d=hypot(a-128,b-128);if(d<122)li(x,['#e8c860','#d0a83c','#f2dc8a'][i%3],3,[a,b],[a+cos(q)*l,b+sin(q)*l])}});
F('pinw',320,224,x=>{rahm(x,320,224,'#8a5a30','#c9925a');const r=rng(12);[['Inventur:','4711 Laibe','(ungefähr)'],['WER HAT','DEN SENF?'],['Maus-Sichtung','Di, Mi, Do, Fr'],['Ferien:','der Käse','nie']].forEach((z,i)=>{const a=18+i%2*150,b=16+(i/2|0)*100;re(x,['#fff','#ffe98a','#bfe6f5','#ffd0d8'][i],a,b,132,90);kr(x,'#e8364f',a+66,b+6,7);z.forEach((t,k)=>txt(x,t,a+66,b+30+k*22,19,'#30241a',124))})});
F('schuerz',384,256,x=>{re(x,'#8a5a30',0,24,384,20);[['#fff','Chef'],['#2f5fa8','Lehrling'],['#b8322f','Gast']].forEach(([c,n],i)=>{const a=64+i*128;kr(x,'#c7cedd',a,34,8);li(x,c,6,[a-22,82],[a,34],[a+22,82]);re(x,c,a-28,80,56,50);re(x,c,a-48,126,96,110);re(x,'rgba(0,0,0,.18)',a-26,160,52,34);txt(x,n,a,112,20,c==='#fff'?'#30241a':'#fff',52)});kr(x,'#e8b23a',90,205,9);kr(x,'#e8b23a',210,190,6)});
F('tafel',384,256,x=>{rahm(x,384,256,'#5a5566','#cfd8e2');txt(x,'KONTROLLZENTRALE',192,30,26,'#22406e');for(let i=0;i<4;i++){const a=58+i*90;kr(x,'#fff',a,92,36);x.strokeStyle='#30241a';x.lineWidth=4;x.beginPath();x.arc(a,92,36,0,TAU);x.stroke();li(x,'#e8364f',5,[a,92],[a+cos(-2.6+i*.9)*28,92+sin(-2.6+i*.9)*28]);txt(x,['MILCH','HITZE','LAB','LOCH'][i],a,146,18,'#30241a')}for(let i=0;i<8;i++){kr(x,['#2f7d5b','#e8b02a','#b8322f','#2f5fa8'][i%4],36+i*44,185,13)}txt(x,'Roter Knopf: bitte nie. Grüner: auch nicht.',192,226,19,'#b8322f',360)});
F('stein',320,224,x=>{rahm(x,320,224,'#5a3a24','#bfe0f5');const t=(c,...p)=>{x.fillStyle=c;x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.fill()};t('#6b7a9a',[8,190],[90,70],[150,190]);t('#8a8fa8',[90,190],[220,40],[312,170],[312,190]);t('#fff',[194,70],[220,40],[244,72],[220,64]);re(x,'#5aa84a',8,180,304,36);kr(x,'#8a6a4a',110,150,38,24);for(const a of[88,104,124,136])li(x,'#6b4a3a',7,[a,165],[a,196]);kr(x,'#8a6a4a',148,120,18,16);x.strokeStyle='#4a3020';x.lineWidth=8;x.beginPath();x.arc(120,108,36,-1.6,.2);x.stroke();kr(x,'#111',154,116,4);txt(x,'Steinbock Sepp, 1. Platz im Schauen',160,205,16,'#fff')});
for(const[n,c,f,nm]of[['kf0','#fff','#30241a','Vroni 1998'],['kf1','#c9822e','#fff6ea','Onkel Muni'],['kf2','#30241a','#fff','Lisi (Profil)']])F(n,160,192,x=>{rahm(x,160,192,'#e8b02a','#bfe0f5');re(x,'#6cae46',8,120,144,38);kr(x,c,80,90,42,46);kr(x,f,62,74,16,14);for(const s of[-1,1]){kr(x,c,80+s*46,66,18,10);li(x,'#f3ead2',9,[80+s*22,52],[80+s*34,26]);kr(x,'#111',80+s*17,80,5)}kr(x,'#f2b0a8',80,118,30,19);kr(x,'#8a3b2c',69,116,5);kr(x,'#8a3b2c',91,116,5);kr(x,'#e8b02a',80,150,10,11);re(x,'#fff6ea',8,160,144,24);txt(x,nm,80,173,19,'#30241a',138)});
F('mausl',160,128,x=>{x.fillStyle='#1a1018';x.beginPath();x.moveTo(30,126);x.lineTo(30,80);x.arc(80,80,50,PI,0);x.lineTo(130,126);x.fill();kr(x,'#fff',66,88,6);kr(x,'#fff',94,88,6);kr(x,'#111',67,89,3);kr(x,'#111',93,89,3)});
F('pfand',160,288,x=>{re(x,'#2f7d5b',0,0,160,288);re(x,'#fff6ea',10,10,140,56);txt(x,'PFAND',80,30,30,'#2f7d5b');txt(x,'rein damit',80,54,17,'#30241a');kr(x,'#111',80,120,38);kr(x,'#3a3346',80,120,26);re(x,'#111',20,180,120,30);txt(x,'0.00',80,196,24,'#7dff9a');kr(x,'#7dff9a',48,246,18);kr(x,'#e8364f',112,246,18);txt(x,'BON',48,246,13,'#111')});
F('jass',192,128,x=>{rahm(x,192,128,'#6b4526','#2f7d5b');const r=rng(8);for(let i=0;i<9;i++){x.save();x.translate(30+i%5*33+r()*8,36+(i/5|0)*52+r()*8);x.rotate(r()-.5);re(x,'#fff',-12,-18,24,36);kr(x,['#e8364f','#111','#e8b02a','#2f5fa8'][i%4],0,0,6);x.restore()}txt(x,'Stöck!',150,104,20,'#ffd23d')});
F('fell',256,192,x=>{const P=(c,p)=>{x.fillStyle=c;x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.fill()};P('#f0e4cc',[[8,22],[48,12],[80,40],[128,30],[178,40],[208,12],[250,24],[220,62],[228,80],[254,88],[254,106],[228,112],[220,130],[248,170],[208,182],[176,150],[128,162],[80,150],[48,182],[8,170],[36,128],[30,96],[36,64]]);P('#6b4526',[[60,56],[96,48],[118,70],[104,96],[68,90]]);P('#6b4526',[[140,88],[184,76],[206,100],[190,130],[150,124],[132,108]]);P('#6b4526',[[78,118],[108,112],[116,138],[88,142]]);P('#6b4526',[[14,28],[40,20],[52,40],[34,52]])});
F('medal',288,128,x=>{rahm(x,288,128,'#8a5a30','#3a2a4a');[['#ffd23d','1.'],['#c7cedd','2.'],['#c9822e','1.?']].forEach(([c,t],i)=>{const a=60+i*84;li(x,'#e8364f',12,[a-16,14],[a,56]);li(x,'#2f5fa8',12,[a+16,14],[a,56]);kr(x,c,a,68,28);txt(x,t,a,70,28,'#30241a')});txt(x,'Weltmeister im Löchermachen',144,110,19,'#fff6ea')});
schild('spruch',384,128,'#f3ead2','#b8322f','Wo eine Kuh ist,','ist auch ein Weg drumherum.');
schild('kal',192,160,'#fff6ea','#30241a','DEZEMBER','Kuh des Monats:','immer noch Vroni');
['Berta','Vroni','Lisi','Frau Direktor'].forEach((n,i)=>schild('kuh'+i,256,96,'#d9a668','#30241a',n,['frisst links','schläft rechts','gibt Schlagrahm','nur per Sie'][i]));
schild('melk',320,96,'#fff6ea','#2f5fa8','Melkzeit: wenn die Kuh will','Sonst: auch');
[['#c92a3a','#e8364f'],['#d9701a','#ff9a2a'],['#c9a21a','#ffd23d'],['#2f6f2f','#5aa84a']].forEach(([a,c],i)=>F('gem'+i,192,128,x=>{re(x,'#6b4526',0,0,192,128);const r=rng(i+40);for(let j=0;j<40;j++){const u=16+(j%8)*23+r()*6,v=16+(j/8|0)*24+r()*6;kr(x,j%3?c:a,u,v,13);kr(x,'rgba(255,255,255,.4)',u-4,v-4,4)}}));
schild('kschild',384,128,'#c7772e','#fff6ea','KÄSEREI RUNDLAUF','Rund seit es Räder gibt');
schild('hand',256,128,'#2f5fa8','#fff','Hände waschen!','Flossen auch.');
schild('degu',320,96,'#ffd23d','#30241a','DEGUSTATION','Nur EIN Würfeli. Pro Schnabel.');
schild('salz',288,80,'#bfe6f5','#22406e','SALZBAD','Nicht für Pinguine');
[['Jahrgang 1987','reift noch'],['Rezent','sehr, sehr'],['NICHT ANFASSEN','er lebt'],['Gang 3','Löcher, lose']].forEach((z,i)=>schild('lab'+i,192,128,i===2?'#ffd23d':'#fff6ea',i===2?'#b8322f':'#30241a',...z));
schild('att',256,96,'#c9a26a','#30241a','ATTRAPPE','Echter Stapler in den Ferien');
schild('mstand',256,128,'#fff6ea','#30241a','Maus 7 : 0 Falle','Stand heute');
schild('buero',256,80,'#22406e','#ffd23d','BÜRO','Klopfen. Dann gehen.');
[['#4f8f34','GEMÜSE','mit Erde dran'],['#c9702a','BROT','heute von gestern'],['#e8a81a','KÄSETHEKE','Nummer ziehen'],['#2f7fa8','TIEFKÜHL','Heimatgefühl']].forEach(([c,a,b],i)=>schild('abt'+i,320,96,c,'#fff',a,b));
[['AKTION!','2 für 3'],['NEU','Luft, gesalzen'],['-50%','auf die Hälfte'],['FISCH','Jetzt ohne Gräte*']].forEach((z,i)=>schild('akt'+i,256,128,i%2?'#ffd23d':'#e8364f',i%2?'#b8322f':'#fff',...z));
schild('kas1',128,80,'#2f5fa8','#fff','KASSE 1');schild('kas2',128,80,'#2f5fa8','#fff','KASSE 2');
schild('stamm',256,96,'#6b4526','#ffd23d','STAMMTISCH','auch für Geissen');
schild('gast',256,96,'#f3ead2','#30241a','Schuhe aus!','Du hast keine? Gut.');
schild('keller',320,96,'#3a2a24','#ffd25a','KÄSEKELLER','Bitte leise. Er reift.');
['Hansruedi','Tante Gerda','Der Stinker','Klein Fritzli','Sir Emmental','Gottfried III.'].forEach((n,i)=>schild('nam'+i,192,64,'#fff6d0','#6b4526',n));

for(const q of Q_.sort((a,b)=>b[2]-a[2]))A.feld(...q);

// ───────── Bausteine ─────────
// Ungerade Eckenzahl: eigene, ungefaste Zylinder (die geraden liegen gefast im Zwischenspeicher)
const Zyl=(x,y,z,r,h,c,n=14,top=1,sol=1)=>kCyl(x,y,z,r,h,c,n-1,top,sol);
const W_='#8a5a30',H_='#a9733f',M_C='#c7cedd',KF=['#f0b93a','#e0a32a','#ffd25a','#c98a2e'];
const kanne=(x,y,z,s=1,sol=1)=>{Zyl(x,y,z,.2*s,.5*s,M_C,10,1,sol);Zyl(x,y+.5*s,z,.2*s,.14*s,M_C,10,.6,0);Zyl(x,y+.64*s,z,.14*s,.07*s,'#8f99b3',10,1,0)};
const laib=(x,y,z,r,h,c=KF[0])=>Zyl(x,y,z,r,h,c,12,1,0);
const fass=(x,y,z,s=1)=>{Zyl(x,y,z,.38*s,.85*s,H_,12,1,1);for(const a of[.14,.66])Zyl(x,y+a*s,z,.39*s,.06*s,'#5a5566',12,1,0)};
const hocker=(x,y,z,c=W_)=>{Zyl(x,y+.3,z,.22,.07,c,10,1,0);for(let i=0;i<3;i++)kBox(x+cos(i*2.1)*.13,y,z+sin(i*2.1)*.13,.05,.3,.05,'#5b3a28',0)};
const glocke=(x,y,z,s=1)=>{kBox(x,y,z,.07*s,.3,.03,'#8a2f2f',0);kP('cyl 7 .6',M4(x,y-.3*s,z,0,0,0,.14*s,.3*s,.1*s),'#c9962e');kBox(x,y-.36*s,z,.06*s,.06*s,.06*s,'#5a5566',0)};
const bank=(x,y,z,l,ry,c=W_)=>{const m=(a,b,e,w,q,d,cc)=>kP('box',M4(x,y,z,0,ry,0).multiply(M4(a,b,e,0,0,0,w,q,d)),cc);m(0,.34,0,l,.09,.5,H_);m(0,.43,-.24,l,.5,.07,c);for(const s of[-1,1])m(s*(l/2-.1),0,0,.09,.34,.44,c);kBox(x,y,z,l,.43,.5,c,0,ry);if(!kS){const[X,Z]=kW(x,z);addS({t:0,x:X,z:Z,hx:l/2,hz:.26,y0:fr.y+y,y1:fr.y+y+.43,c:cos(fr.w+ry),s:sin(fr.w+ry),th:1})}};
const tischR=(x,y,z,w,d,hh=.72,c=H_)=>{kBox(x,y+hh,z,w,.08,d,c,2);for(const a of[-1,1])for(const b of[-1,1])kBox(x+a*(w/2-.09),y,z+b*(d/2-.09),.08,hh,.08,W_,0)};
const balken=(y,W,D,zs)=>{for(const z of zs)kBox(0,y+3.03,z,W*2-.6,.2,.22,'#6b4526',0)};
const holzbeige=(x,y,z,l,n,ry)=>{kBox(x,y,z,.5,n*.24,l,'#6b4526',1,ry);for(let j=0;j<n;j++)for(let i=0;i<l/.25-1;i++){const o=-l/2+.2+i*.25+(j%2)*.08;kP('cyl 7 1',M4(x+.29,y+.12+j*.23,z+o,0,0,PI/2,.11,.05,.11),(i+j)%3?'#e8c088':'#c98f52')}};
const stiefel=(x,y,z,c)=>{for(const s of[-.11,.11]){Zyl(x+s,y+.08,z+.03,.08,.3,c,8,1,0);kBox(x+s,y,z-.04,.16,.11,.28,c,0)}};

// ───────── Hof Muhmentaler: Bauernstube ─────────
{const h=HAUS[0],W=h.b/2,D=h.t/2;
raum(h,0,y=>{balken(y,W,D,[-3,0,3]);
 // Kachelofen mit Ofenbank und Rohr
 kBox(-3.8,y,-5.2,1.3,.3,1,'#8f8a92',1);kBox(-3.8,y+.3,-5.2,1.2,1.5,.9,'#2f7d5b',2);kBox(-3.8,y+1.8,-5.2,1.34,.12,1.02,'#e9e4d0',0);kBox(-3.8,y+1.92,-5.25,.8,.35,.6,'#3a8f68',0);Zyl(-3.8,y+2.27,-5.3,.14,.98,'#5a5566',8,1,0);kBox(-3.8,y+.55,-4.74,.4,.4,.03,'#22222a',0);kBox(-3.8,y+.62,-4.73,.26,.2,.03,hdr(2.4,.9,.2),0);
 kBox(-3.8,y,-4.45,1.3,.38,.45,W_,2);kBox(-3.8,y+.38,-4.45,1.4,.06,.5,H_,0);
 // Eckbank beim Tisch rechts
 bank(W-.6,y,-1.6,3.2,-PI/2);bank(5.4,y,-3.05,1.9,0);M_.stuhl(h,4.1,-1.7,0,PI/2,'#b8322f');M_.stuhl(h,5.4,-.6,0,PI,'#b8322f');
 laib(5.2,y+.8,-1.8,.22,.14);Zyl(5.9,y+.8,-1.5,.09,.22,'#fff6ea',10,1,0);kBox(5.5,y+.8,-1.4,.34,.07,.24,'#c9822e',0);
 // Kuhglocken an der Leiste
 kBox(1.3,y+2.9,-D+.34,4.2,.1,.1,W_,0);for(let i=0;i<6;i++)glocke(-.4+i*.68,y+2.6,-D+.4,.8+.5*wRnd(i+2));
 // Stiefelreihe und Garderobe an der Türwand
 kBox(-3.2,y,D-.6,2.8,.03,.6,'#6b4526',0);['#2f7d5b','#22222a','#e8b02a','#b8322f','#2f5fa8'].forEach((c,i)=>stiefel(-4.3+i*.55,y+.03,D-.55-.1*(i%2),c));
 kBox(3.2,y+1.6,D-.33,2.2,.14,.08,W_,0);for(let i=0;i<4;i++){const x=2.4+i*.55;kBox(x,y+1.55,D-.42,.05,.05,.16,M_C,0);if(i%2)kBox(x,y+.85,D-.44,.38,.72,.16,['#2f5fa8','#6b4526'][i>>1],0);else{Zyl(x,y+1.58,D-.44,.22,.04,'#6b4526',10,1,0);Zyl(x,y+1.62,D-.44,.12,.15,'#6b4526',10,.8,0)}}
 kanne(2.6,y,D-.65);kanne(3.15,y,D-.7,.85);
 // Lehnstuhl mit Zeitungstisch, Butterfass
 kBox(-3.4,y,3.4,1,.4,.9,'#8a2f4a',1);kBox(-3.4,y+.4,3.82,1,.7,.18,'#8a2f4a',0);for(const s of[-1,1])kBox(-3.4+s*.44,y+.4,3.4,.14,.24,.86,'#6b2438',0);kBox(-3.4,y+.4,3.3,.7,.08,.6,'#c95a70',0);
 tischR(-1.9,y,3.1,.7,.7,.5);kBox(-1.9,y+.58,3.1,.45,.03,.34,'#f3ead2',0,.3);Zyl(-2.05,y+.58,2.9,.08,.14,'#2f5fa8',8,1,0);
 Zyl(-4.6,y,4.2,.3,.85,H_,10,.75,1);Zyl(-4.6,y+.85,4.2,.03,.55,W_,6,1,0);kBox(-4.6,y+1.4,4.2,.36,.05,.07,W_,0);
 // Vorratsecke: Regal mit Gläsern und Käse, Fass
 for(const s of[-1,1])kBox(3.9+s*.8,y,-.0+D-.6,.08,1.3,.5,W_,0);for(let j=0;j<3;j++){kBox(3.9,y+.2+j*.5,D-.6,1.7,.06,.5,H_,0);for(let i=0;i<5;i++){if(j===1)laib(3.3+i*.31,y+.76,D-.6,.14,.14,KF[i%4]);else Zyl(3.3+i*.31,y+.26+j*.5,D-.6,.1,.24,['#b8322f','#e8b02a','#8a5bc0'][(i+j)%3],8,1,0)}}
 kBox(3.9,y,D-.6,1.7,1.3,.5,W_,0);if(!kS){const[X,Z]=kW(3.9,D-.6);addS({t:0,x:X,z:Z,hx:.85,hz:.27,y0:fr.y+y,y1:fr.y+y+1.3,c:fr.c,s:fr.s,th:1})}
 fass(5.1,y,D-.75,.9);
 // Kälbli-Körbli mit Plüschkalb
 Zyl(-1.6,y,-3.4,.55,.22,'#c98f52',12,1.15,0);Zyl(-1.6,y+.12,-3.4,.5,.12,'#e8c860',12,1,0);kP('sph 10 8',M4(-1.65,y+.4,-3.4,0,0,0,.34,.22,.24),'#fff6ea');kP('sph 8 6',M4(-1.3,y+.55,-3.4,0,0,0,.17),'#fff6ea');kP('sph 7 5',M4(-1.18,y+.5,-3.4,0,0,0,.09,.08,.11),'#f2b0a8');kP('sph 7 5',M4(-1.75,y+.55,-3.3,0,0,0,.14,.09,.12),'#30241a');
 // Wanduhr
 kBox(-W+.36,y+2.35,-1.8,.14,.55,.5,W_,0);kP('pri',M4(-W+.36,y+2.9,-1.8,0,PI/2,0,.66,.24,.18),'#6b4526');kP('cyl 13 1',M4(-W+.42,y+2.62,-1.8,0,0,PI/2,.17,.04,.17),'#fff6ea');kBox(-W+.47,y+2.6,-1.8,.02,.14,.03,'#22222a',0);for(const s of[-1,1])Zyl(-W+.4,y+1.75,-1.8+s*.1,.05,.18,'#c9962e',8,1,0);
 dg(h,'wkofen',-3.8,-3.9);dg(h,'wkglocke',.9,-4.9)});
const b=(n,x,y,z,ry,w,hh)=>A.bild(h,0,n,x,y,z,ry,w,hh);
for(const x of[-4.23,-3.37])b('kach',x,1.05,-4.73,0,.34,1.3);b('kach',-4.41,1.05,-5.2,-PI/2,.86,1.3);b('kach',-3.19,1.05,-5.2,PI/2,.86,1.3);
b('kf0',-.55,1.75,-D+.31,0,.7,.84);b('kf1',.45,1.75,-D+.31,0,.7,.84);b('kf2',-W+.31,1.65,-1.8,PI/2,.6,.72);b('kf0',-3.2,1.9,D-.31,PI,.75,.9);b('spruch',0,3.04,D-.31,PI,1.35,.42);b('kal',W-.31,1.7,1.8,-PI/2,.9,.75);b('spruch',W-.31,2.75,-1.6,-PI/2,1.8,.6);b('gast',-2,1.6,D-.31,PI,.9,.34);
A.boden(h,0,'flick',-2.6,1.7,PI/2,1.7,2.6);A.boden(h,0,'fell',-3.8,-3.45,0,1.5,1.1);
const katze=mesh(merge([[sph(10,8),'#e8862a',M4(0,.12,0,0,0,0,.28,.13,.18)],[sph(8,6),'#e8862a',M4(.26,.17,.05,0,0,0,.11)],...[-1,1].map(s=>[new T.ConeGeometry(.04,.09,5),'#c96a1a',M4(.27,.28,.05+s*.06)]),[sph(6,5),'#fff6ea',M4(.34,.14,.05,0,0,0,.05)],[sph(7,5),'#c96a1a',M4(-.2,.08,.14,0,.5,0,.18,.05,.05)]]),HFM);
raumDing(h,0,katze,-3.9,.44,-4.45);raumLeben(h,0,()=>{katze.scale.y=1+.08*sin(now*1.8)})}

// ───────── Stall ─────────
{const h=HAUS[1],W=h.b/2,D=h.t/2;
raum(h,0,y=>{balken(y,W,D,[-3.6,0,3]);
 // Zwei Kühe in den Boxen
 const kuh=(x,z,s,c,f)=>{const m=(a,b,e,w,q,d,cc)=>kP('box',M4(x+a*s,y+b*s,z+e*s,0,0,0,w*s,q*s,d*s),cc);m(0,.62,0,.95,.75,1.6,c);m(.36,1.12,.1,.24,.27,.42,f);m(-.4,1.1,-.45,.17,.29,.3,f);m(.4,.75,-.4,.17,.4,.45,f);m(-.4,.7,.4,.17,.45,.5,f);for(const a of[-.32,.32])for(const b of[-.6,.6])m(a,0,b,.2,.64,.22,c);m(0,.95,-1.05,.55,.5,.55,c);m(0,.92,-1.36,.44,.26,.12,'#f2b0a8');for(const q of[-1,1]){m(q*.15,1.28,-1.34,.07,.07,.03,'#22222a');m(q*.38,1.3,-.98,.24,.1,.08,f);kP('cyl 5 .2',M4(x+q*.2*s,y+1.44*s,z-.98*s,0,0,-q*.6,.05*s,.24*s,.05*s),'#f3ead2')}m(0,.66,-1.3,.14,.16,.14,'#e8b02a');m(0,.5,.3,.45,.16,.4,'#f2b0a8');kBox(x,y,z,.95*s,1.3*s,1.9*s,c,0);if(!kS){const[X,Z]=kW(x,z);addS({t:0,x:X,z:Z,hx:.5*s,hz:1*s,y0:fr.y+y,y1:fr.y+y+1.35*s,c:fr.c,s:fr.s,th:1})}};
 kuh(-6.3,-4,1,'#fff6ea','#30241a');kuh(.5,-4,.95,'#b87838','#fff6ea');
 for(const x of[-6.3,-2.9,.5,3.9]){kBox(x,y+2.1,-D+.34,.5,.08,.1,W_,0);glocke(x+.7,y+1.55,-D+.4,.7)}
 // Heuboden vorne links mit Leiter
 kBox(-7,y+2.3,D-1.55,5.4,.14,2.5,H_,1);for(const x of[-9.5,-4.4])kBox(x,y,D-2.7,.18,2.3,.18,'#6b4526',1);kBox(-7,y+2.44,D-2.76,5.4,.1,.1,'#6b4526',0);
 for(const[x,z,w]of[[-8.9,5.7,1.3],[-7.4,5.8,1.2],[-5.6,5.4,1.5],[-8.3,4.6,1],[-5,4.5,.9]]){kBox(x,y+2.44,z,w,.55,.8,'#dcb84e',0);kBox(x,y+2.66,z,w+.02,.06,.82,W_,0)}
 for(let i=0;i<9;i++)kBox(-6.6+i*.25,y+2.2-(i%3)*.08,D-2.82,.04,.2,.03,'#e8c860',0);
 for(const s of[-1,1])kP('box',M4(-3.95+0,y,D-1.55+s*.28,0,0,.33,.08,2.65,.08),W_);for(let i=1;i<8;i++)kBox(-3.95-i*.103,y+i*.31,D-1.55,.08,.05,.6,H_,0);
 // Kannenecke unter dem Heuboden
 kBox(-8,y,D-.75,2.4,.14,.8,W_,1);for(let i=0;i<4;i++)kanne(-8.9+i*.6,y+.14,D-.75,1,0);kanne(-6.3,y,D-.8,1.1);
 tischR(-5.4,y,D-.75,1.2,.7,.78);Zyl(-5.7,y+.86,D-.75,.2,.3,M_C,10,1.2,0);kBox(-5.1,y+.86,D-.75,.35,.12,.25,'#b8322f',0);
 // Werkzeug: Gabeln an der Wand, Sattelbock
 for(const z of[1.3,1.9]){kP('box',M4(-W+.6,y,z,0,0,.14,.05,1.7,.05),H_);for(let i=-1;i<2;i++)kBox(-W+.37,y+1.66,z+i*.09,.03,.34,.03,'#5a5566',0);kBox(-W+.37,y+1.65,z,.04,.04,.24,'#5a5566',0)}
 // Schubkarre mit Mist
 kBox(3.6,y+.35,2.6,1.1,.38,.7,'#2f7d5b',2);kP('dom 14',M4(3.6,y+.72,2.6,0,0,0,.5,.32,.3),'#6b4526');kP('cyl 11 1',M4(4.3,y+.22,2.53,PI/2,0,0,.22,.14,.22),'#22222a');for(const s of[-1,1]){kBox(3.1,y,2.6+s*.28,.07,.4,.07,'#5a5566',0);kBox(2.8,y+.6,2.6+s*.3,.6,.05,.05,W_,0)}
 kBox(3.62,y+.95,2.55,.05,.3,.05,W_,0);
 // Tränke rechts vorne, Strohballen als Sitz, Milchkühlwagen
 kBox(5.6,y,D-.75,2.6,.55,.8,'#8f8a92',2);kBox(5.6,y+.55,D-.75,2.35,.03,.55,'#7fd0f0',0);kBox(4.5,y+.55,D-.4,.14,.6,.14,'#8f8a92',0);kBox(4.6,y+1.05,D-.55,.12,.08,.4,M_C,0);
 for(const[x,z,r]of[[-1.8,3.6,.3],[7.6,2.6,-.2]]){kBox(x,y,z,1.3,.6,.8,'#dcb84e',1,r);kBox(x,y+.28,z,1.32,.07,.82,W_,0,r)}
 // Melkschemel, Eimer
 hocker(-4.9,y,-1.4);hocker(-.9,y,-1.3);for(const[x,z]of[[-5.5,-1.5],[1.4,-1.4]]){Zyl(x,y,z,.18,.32,M_C,10,1.25,0);Zyl(x,y+.31,z,.2,.03,'#fff',10,1,0)}
 Zyl(-2.5,y,1.2,.2,.04,'#b8322f',10,1,0);Zyl(-2.5,y+.04,1.2,.16,.02,'#fff',10,1,0);
 dg(h,'wkmelk',-4.9,-.9)});
const b=(n,x,y,z,ry,w,hh)=>A.bild(h,0,n,x,y,z,ry,w,hh);
[-6.3,-2.9,.5,3.9].forEach((x,i)=>b('kuh'+i,x,2.72,-D+.31,0,1.4,.52));
b('wzg',-W+.31,1.8,2.2,PI/2,2.3,1.5);b('melk',W-.31,2.75,-.2,-PI/2,2.4,.72);b('kal',W-.31,1.7,1.9,-PI/2,.9,.75);b('spruch',3.6,2.75,D-.31,PI,2,.66);b('kf1',-W+.31,1.75,-2,PI/2,.7,.84);
for(const x of[-6.3,-2.9,.5,3.9])A.boden(h,0,'stroh',x,-3.9,x,3,3);for(const[x,z]of[[-7,4],[7,-1.8],[1,3],[-3,5]])A.boden(h,0,'stroh',x,z,x*z,2.4,2.4);
const schw=[-6.3,.5].map((x,i)=>{const m=mesh(merge([[RBX(.07,.7,.07),'#30241a',M4(0,-.35,0)],[sph(7,5),'#30241a',M4(0,-.74,0,0,0,0,.09,.13,.09)]]),HFM);return raumDing(h,0,m,x,i?1.2:1.27,i?-3.16:-3.15)});
raumLeben(h,0,()=>schw.forEach((m,i)=>m.rotation.z=.5*sin(now*2.2+i*2)*max(0,sin(now*.7+i))))}

// ───────── Käserei Rundlauf ─────────
{const h=HAUS.find(h=>h.k==='kaese'),W=h.b/2,D=h.t/2,V=[-7,-2.8,1.4];
raum(h,0,y=>{
 // Kontrolltafel
 kBox(-8.35,y,-D+.55,1.9,.85,.5,'#8f99b3',1);kBox(-8.35,y+.85,-D+.42,1.9,1.55,.22,'#5a5566',0);for(let i=0;i<5;i++)Zyl(-9+i*.32,y+.85,-D+.68,.07,.07,['#e8364f','#22a86b','#ffd23d'][i%3],8,1,0);
 // Leitungen unter der Decke mit Hahn über jedem Kessel
 kP('cyl 7 1',M4(-9.4,y+2.95,-2.6,0,0,-PI/2,.09,11.6,.09),M_C);for(const x of V){Zyl(x,y+2.1,-2.6,.07,.86,M_C,8,1,0);Zyl(x,y+2,-2.6,.11,.14,'#b8322f',8,1,0);kP('tor 10 .2',M4(x,y+2.5,-2.6,0,0,0,.18),'#b8322f')}
 kP('cyl 7 1',M4(-9.4,y+2.95,-2.6,-PI/2,0,0,.09,4.6,.09),M_C);kP('sph 8 6',M4(-9.4,y+2.95,-2.6,0,0,0,.13),M_C);
 // Käsepressen an der linken Wand
 for(const z of[0,3.45]){const x=-W+.95;kBox(x,y,z,1.1,.6,1.2,W_,2);for(const s of[-1,1])kBox(x,y+.6,z+s*.55,.14,1.7,.12,'#6b4526',0);kBox(x,y+2.2,z,.2,.18,1.2,'#6b4526',0);Zyl(x,y+1.35,z,.06,.85,M_C,8,1,0);kP('tor 14 .15',M4(x,y+2.05,z,0,0,0,.3),'#5a5566');Zyl(x,y+1.27,z,.42,.1,H_,14,1,0);for(let j=0;j<2;j++){laib(x,y+.62+j*.32,z,.4,.28,KF[j+(z?1:0)]);Zyl(x,y+.76+j*.32,z,.41,.05,M_C,12,1,0)}}
 // Milchkannen vorne links
 for(const[x,z,s]of[[-11,6.6,1.2],[-10.4,6.7,1.1],[-9.8,6.55,1.25],[-11.1,5.95,1.1],[-10.5,6,1],[-9.1,6.7,1],[-11.15,5.3,1]])kanne(x,y,z,s);
 // Salzbad
 const sx=-5.4,sz=5;for(const s of[-1,1]){kBox(sx,y,sz+s*.85,3.4,.65,.16,'#8f8a92',2);kBox(sx+s*1.62,y,sz,.16,.65,1.54,'#8f8a92',2)}kBox(sx,y,sz,3.1,.45,1.55,'#9fd8e8',2);for(let i=0;i<6;i++)laib(sx-1+(i%3),y+.4,sz-.35+(i/3|0)*.7,.33,.13,KF[i%4]);kBox(sx+1.9,y,sz-.6,.07,1.5,.07,W_,0);kP('box',M4(sx+1.9,y+1.5,sz-.6,0,0,0,.4,.05,.3),M_C);
 // Regal mit Laiben an der rechten Wand
 for(let j=0;j<4;j++){kBox(W-.65,y+.3+j*.6,-1.9,.75,.07,4.6,W_,0);for(let i=0;i<5;i++)kP('cyl 11 1',M4(W-.65,y+.37+j*.6,-3.7+i*.9,0,0,0,.34,.24,.34),KF[(i+j)%4])}for(const z of[-4.2,-1.9,.4])kBox(W-.65,y,z,.75,2.4,.09,'#6b4526',0);if(!kS){const[X,Z]=kW(W-.65,-1.9);addS({t:0,x:X,z:Z,hx:.4,hz:2.35,y0:fr.y+y,y1:fr.y+y+2.4,c:fr.c,s:fr.s,th:1})}
 // Degustation
 M_.theke(h,8.4,4.9,2.6,0,H_);for(let i=0;i<4;i++){const x=7.5+i*.6;Zyl(x,y+1.08,4.9,.22,.03,'#fff',10,1,0);for(let j=0;j<4;j++){kBox(x-.08+(j%2)*.16,y+1.11,4.84+(j>>1)*.13,.09,.09,.09,KF[i],0);kBox(x-.08+(j%2)*.16,y+1.2,4.84+(j>>1)*.13,.012,.1,.012,'#e9e6ea',0)}kBox(x,y+1.11,5.2,.014,.22,.014,W_,0);kBox(x+.06,y+1.26,5.2,.11,.07,.01,['#e8364f','#fff','#2f5fa8','#22a86b'][i],0)}
 for(const x of[7.8,9])hocker(x,y,4.1,H_);
 // Schürzenhaken, Stiefel, Käsetransportwagen
 [2.9,3.3,3.7].forEach((x,i)=>stiefel(x+i*.25,y,D-.55,i%2?'#fff':'#2f5fa8'));
 kBox(9.7,y+.3,1,1,.08,1.3,M_C,1);for(const a of[-.4,.4])for(const b of[-.55,.55]){kP('cyl 7 1',M4(9.7+a,y+.12,1+b,PI/2,0,0,.12,.08,.12),'#22222a')}for(let i=0;i<3;i++)laib(9.7,y+.38+i*.22,1,.5-i*.06,.2,KF[i]);kBox(9.7,y+.3,1.68,.9,.7,.05,M_C,0);
 // Besen, Bottich-Rührer am Haken
 kBox(-W+.4,y,-3.4,.05,1.6,.05,W_,0);kBox(-W+.4,y,-3.4,.2,.3,.4,'#e8c860',0);
 dg(h,'wkdegu',8.4,4)});
const b=(n,x,y,z,ry,w,hh)=>A.bild(h,0,n,x,y,z,ry,w,hh);
A.boden(h,0,'bk',0,0,0,W*2-.6,D*2-.6);
b('tafel',-8.35,1.62,-D+.55,0,1.8,1.2);b('kschild',-.0,2.8,-D+.31,0,2.7,.9);b('medal',-5,2.8,-D+.31,0,1.8,.8);b('kase',5,2.0,D-.31,PI,1.4,1.75);b('schuerz',-W+.31,2.55,-3.5,PI/2,1.6,1.07);
b('schuerz',-8.4,1.7,D-.31,PI,1.9,1.27);b('hand',W-.31,1.7,3.4,-PI/2,1.3,.65);b('degu',8.4,.55,4.53,PI,1.9,.57);b('salz',-5.4,.35,4.06,PI,1.3,.36);b('kschild',0,2.95,D-.31,PI,1.8,.56);b('medal',W-.31,1.8,1.6,-PI/2,1.3,.58);
const ruehr=V.map(x=>{const m=mesh(merge([[RBX(2.5,.07,.09),'#8a5a30',M4(0,0,0)],[cyl(.06,.06,.45,6),'#8a5a30',M4(0,.2,0)],...[-1,1].map(s=>[RBX(.1,.2,.34),'#a9733f',M4(s*1.15,-.04,0)])]),HFM);return raumDing(h,0,m,x,1.26,-2.6)});
const lm=[0,1,2].map(i=>{const m=mesh(merge([[sph(8,6),['#ff5a4a','#4aff8a','#ffd23d'][i],M4(0,0,0,0,0,0,.06)]]),HFM);return raumDing(h,0,m,-7.9+i*.2,2.46,-D+.45)});
raumLeben(h,0,()=>{ruehr.forEach((m,i)=>m.rotation.y=h.w+now*.7*(i%2?-1:1));lm.forEach((m,i)=>m.visible=sin(now*3+i*2.1)>-.3)})}

// ───────── Käselager ─────────
{const h=HAUS.find(h=>h.k==='lager'),W=h.b/2,D=h.t/2;
raum(h,0,y=>{
 // Stapler-Attrappe
 const sx=-3.4,sz=3.4;kBox(sx,y+.2,sz,1.5,.7,1,'#ffc22e',2);kBox(sx-.55,y+.9,sz,.4,.3,1,'#e8a81a',0);kBox(sx-.15,y+.9,sz,.34,.1,.4,'#22222a',0);kBox(sx-.32,y+1,sz,.08,.4,.4,'#22222a',0);for(const a of[-.55,.55])for(const b of[-.52,.52])kP('cyl 9 1',M4(sx+a,y+.22,sz+b-.07,PI/2,0,0,.22,.14,.22),'#22222a');for(const a of[-.6,.4])for(const b of[-.4,.4])kBox(sx+a,y+.9,sz+b,.06,1.1,.06,'#5a5566',0);kBox(sx-.1,y+2,sz,1.15,.07,.95,'#5a5566',0);for(const b of[-.3,.3]){kBox(sx+.82,y+.1,sz+b,.08,2.1,.08,'#5a5566',0);kBox(sx+1.25,y+.14,sz+b,.85,.06,.14,'#8f99b3',0)}kBox(sx+.2,y+1.05,sz+.1,.3,.02,.3,'#22222a',0);
 kBox(sx+1.3,y+.2,sz,.8,.1,.8,'#c98f52',0);laib(sx+1.3,y+.3,sz,.38,.22);laib(sx+1.3,y+.52,sz,.34,.22,KF[2]);
 // Paletten mit Laiben und Kisten
 const pal=(x,z,n)=>{for(const s of[-.45,0,.45])kBox(x,y,z+s,1.1,.08,.12,W_,0);for(const s of[-.45,-.22,0,.22,.45])kBox(x+s,y+.08,z,.18,.04,1.1,'#c98f52',0);for(let i=0;i<n;i++)laib(x,y+.12+i*.24,z,.52-i*.03,.23,KF[i%4])};
 pal(-6.9,2.5,4);pal(-6.9,3.9,2);pal(-5.5,4.6,3);
 for(const[x,z,yy,c]of[[-7.2,-4.6,0,'#c98f52'],[-7.2,-3.6,0,'#dcae72'],[-7.2,-4.1,.8,'#c98f52'],[-7.2,-.6,0,'#dcae72'],[7.1,4.8,0,'#c98f52']]){kBox(x,y+yy,z,.85,.8,.85,c,1);kBox(x,y+yy+.35,z,.87,.12,.87,W_,0)}
 // Mausefalle
 const mx=-6.9,mz=-2.2;kBox(mx,y,mz,.6,.05,.35,'#c98f52',0);kBox(mx+.1,y+.05,mz,.03,.05,.3,M_C,0);kP('pri',M4(mx-.14,y+.05,mz,0,0,0,.2,.14,.14),'#ffd25a');kP('box',M4(mx+.14,y+.1,mz,0,0,.5,.26,.02,.28),M_C);kBox(-W+.34,y+.55,-2.2,.08,.05,.5,W_,0);
 // Büroecke mit halber Wand
 kBox(3.85,y,2.6,.14,1.05,2.6,'#8a6a9a',2);kBox(3.85,y+1.05,2.6,.2,.06,2.66,W_,0);
 tischR(6.4,y,3.3,1.7,.85);kBox(6.6,y+.8,3.5,.7,.5,.07,'#22222a',0);kBox(6.6,y+.86,3.46,.6,.38,.02,hdr(.3,1.1,1.6),0);kBox(6.6,y+.8,3.15,.5,.04,.18,'#e9e6ea',0);kBox(5.9,y+.8,3.3,.3,.2,.4,'#fff',0);Zyl(7.05,y+.8,3.15,.08,.16,'#b8322f',8,1,0);M_.stuhl(h,6.5,2.5,0,0,'#2f5fa8');
 for(let i=0;i<3;i++){kBox(4.4+i*.65,y,D-.55,.6,1.3,.5,'#8f99b3',2);for(let j=0;j<3;j++)kBox(4.4+i*.65,y+.2+j*.4,D-.81,.3,.05,.02,'#5a5566',0)}kBox(4.4,y+1.3,D-.55,.35,.45,.3,'#b8322f',0);Zyl(5.7,y+1.3,D-.55,.14,.2,'#c98f52',8,1.2,0);kP('sph 8 6',M4(5.7,y+1.65,D-.55,0,0,0,.22,.24,.22),'#5aa84a');
 M_.pflanze(h,7.2,1.6);
 // Etikettentisch und Waage
 tischR(5.6,y,-1.2,1.8,.9);kBox(5.1,y+.8,-1.2,.45,.14,.45,M_C,0);laib(5.1,y+.94,-1.2,.24,.14);for(let i=0;i<3;i++)Zyl(5.75+i*.28,y+.8,-1,.11,.1,'#fff6d0',10,1,0);kBox(6.2,y+.8,-1.4,.3,.12,.2,'#b8322f',0);
 dg(h,'wkmaus',-6.9,-1.6)});
const b=(n,x,y,z,ry,w,hh)=>A.bild(h,0,n,x,y,z,ry,w,hh);
A.boden(h,0,'bl',0,0,0,W*2-.6,D*2-.6);
[-5.5,-1.3,2.9].forEach((x,i)=>{b('lab'+i,x,1.9,1.04,0,.9,.6);b('nam'+i,x,.3,1.04,0,.8,.27)});
b('att',-3.4,.58,3.93,0,1.1,.4);b('mausl',-W+.31,.27,-2.2,PI/2,.6,.48);b('mstand',-W+.31,2.75,-2.2,PI/2,1.5,.75);b('pinw',W-.31,1.8,1.7,-PI/2,1.6,1.12);b('kal',W-.31,1.7,4.6,-PI/2,.8,.66);b('buero',3.77,.75,2.6,-PI/2,1.4,.44);b('lab3',-W+.31,2.0,1.7,PI/2,1,.67);b('kschild',-3.86,2.85,-D+.31,0,2.2,.73);b('kase',0,2.0,-D+.31,0,1.2,1.5);b('hand',-4.5,1.9,D-.31,PI,1.2,.6);
const maus=mesh(merge([[sph(8,6),'#8f8a92',M4(0,.07,0,0,0,0,.08,.07,.14)],[sph(7,5),'#8f8a92',M4(0,.09,.14,0,0,0,.05)],...[-1,1].map(s=>[sph(6,5),'#f2b0a8',M4(s*.05,.15,.12,0,0,0,.035,.035,.015)]),[RBX(.015,.015,.22),'#f2b0a8',M4(0,.04,-.22)],[RBX(.1,.09,.09),'#ffd25a',M4(0,.06,.23)]]),HFM);raumDing(h,0,maus,-3.4,.0,-1);
raumLeben(h,0,()=>{const u=(now*.22)%2,v=u<1?u:2-u,z=-4.6+6*sst(0,1,v);maus.position.set(...((x,zz)=>{const[X,Z]=hsW(h,x,zz);return[X,h.y+mY(0)+.03,Z]})(-3.4+.25*sin(now*3),z));maus.rotation.y=h.w+(u<1?0:PI)})}

// ───────── Klapsi-Markt ─────────
{const h=HAUS.find(h=>h.k==='markt'),W=h.b/2,D=h.t/2;
raum(h,0,y=>{
 // Gemüseabteilung: schräge Kisten an der linken Wand
 const GF=[['#e8364f','#a8d84a'],['#ff8a2a','#5aa84a'],['#ffd23d','#8a5bc0'],['#3f8f3a','#e8e0b0']];
 [-3.6,-1.8,0,1.8].forEach((z,i)=>{kBox(-9.15,y,z,1.05,.6,1.6,W_,2);kBox(-9.15,y+.6,z,1.12,.1,1.66,H_,0);for(let j=0;j<2;j++)for(let k=0;k<4;k++){const x=-9.35+(k%2)*.4,zz=z-.55+j*.7+(k>>1)*.3;kP(i===1?'cyl 6 .2':'oct',i===1?M4(x,y+.76,zz,0,0,PI/2+.2,.07,.3,.07):M4(x,y+.8,zz,0,k,0,.18,.15,.18),GF[i][j])}kBox(-9.15,y+.7,z,1.05,.09,.06,H_,0)});
 kBox(-7.8,y,2.6,.5,.55,.5,W_,1);kP('sph 12 8',M4(-7.8,y+.85,2.6,0,0,0,.36,.3,.36),'#e8862a');kBox(-7.8,y+1.1,2.6,.07,.14,.07,'#5aa84a',0);
 // Brotabteilung: Regal an der Türwand, Körbe auf Tisch
 kBox(-6.45,y,D-.55,1.85,2,.45,W_,2);for(let j=0;j<4;j++){kBox(-6.45,y+.3+j*.45,D-.83,1.85,.06,.3,H_,0);for(let i=0;i<4;i++)kP('sph 6 4',M4(-7.13+i*.45,y+.46+j*.45,D-.84,0,(i+j)%2*.4,0,.19,.11,.12),['#c9822e','#a8642a','#e0a858'][(i+j)%3])}
 tischR(-5.6,y,4.4,2.2,1,.66);for(const x of[-6.3,-5.6,-4.9]){Zyl(x,y+.74,4.4,.26,.2,'#c98f52',10,1.25,0);for(let i=0;i<3;i++){if(x<-6)kP('cyl 7 1',M4(x-.15+i*.15,y+.85,4.4,.25,0,.15,.06,.65,.06),'#d9a050');else kP(x>-5?'tor 10 .35':'sph 8 6',M4(x-.1+i*.1,y+.98+(i%2)*.06,4.4+(i-1)*.08,0,i,0,.14,x>-5?.14:.1,x>-5?.14:.14),x>-5?'#a8642a':'#c9822e')}}
 // Käsetheke mit Glasaufsatz und Waage
 kBox(2.5,y,-6.05,4.4,.85,.7,'#e8b23a',2);kBox(2.5,y+.85,-6.05,4.5,.06,.82,'#fff6ea',0);for(const x of[.35,1.8,3.2,4.65]){kBox(x,y+.91,-5.72,.05,.45,.05,M_C,0)}kBox(2.5,y+1.36,-5.85,4.45,.04,.36,'#bfe6f5',0);for(let i=0;i<8;i++){const x=.65+i*.52;if(i%3===2)kP('pri',M4(x,y+.91,-6,0,0,0,.4,.24,.3),KF[2]);else laib(x,y+.91,-6,.22,.16+(i%2)*.08,KF[i%4])}kBox(4.3,y+.91,-6.25,.34,.26,.2,M_C,0);
 for(let i=0;i<3;i++){kBox(1.2+i*1.3,y+1.6,-D+.45,.9,.07,.3,W_,0);laib(1.2+i*1.3,y+1.67,-D+.45,.2,.22,KF[i])}
 // Tiefkühltruhen
 for(const z of[-3.1,.1]){kBox(7.6,y,z,1.1,.82,2.3,'#eef4f8',2);kBox(7.6,y+.82,z,1.16,.06,2.36,M_C,0);for(const s of[-1,0,1])kBox(7.6,y+.9,z+s*.74,1.02,.03,.05,'#5a5566',0);kBox(7.04,y+.3,z,.02,.2,1.8,hdr(.3,1,1.7),0)}
 // Einkaufswagen
 const wagen=(x,z,voll,sol=1)=>{kBox(x,y+.45,z,.52,.05,.7,M_C,0);for(const s of[-1,1]){kBox(x+s*.25,y+.5,z,.03,.34,.7,M_C,0);kBox(x+s*.2,y+.14,z,.03,.32,.55,'#8f99b3',0);for(const t of[-.25,.25])kBox(x+s*.2,y,z+t,.06,.14,.14,'#22222a',0)}kBox(x,y+.5,z-.34,.52,.34,.03,M_C,0);kBox(x,y+.94,z+.45,.56,.05,.06,'#e8364f',0);for(const s of[-1,1])kBox(x+s*.24,y+.8,z+.41,.03,.16,.1,M_C,0);if(voll)for(let i=0;i<5;i++)kBox(x-.13+(i%2)*.26,y+.5+(i>3?.3:0),z-.2+(i>>1)*.18,.2,.34,.16,['#e8364f','#ffb81c','#2f5fa8','#22a86b','#fff'][i],0);if(sol&&!kS){const[X,Z]=kW(x,z);addS({t:0,x:X,z:Z,hx:.28,hz:.4,y0:fr.y+y,y1:fr.y+y+.9,c:fr.c,s:fr.s,th:1})}};
 for(let i=0;i<4;i++)wagen(-2.35-i*.62,D-.85,0);wagen(-4.2,.8,1);wagen(3,-3.4,1);
 // Kassen: Förderband, Kasse, Trenner, Süsses
 for(const x of[4,7]){kBox(x-.2,y+1.08,4.8,.95,.02,.5,'#22222a',0);for(let i=0;i<3;i++)kBox(x-.55+i*.25,y+1.1,4.75+(i%2)*.1,.14,.16,.14,['#ffb81c','#22a86b','#e8364f'][i],0);kBox(x+.45,y+1.08,4.85,.36,.22,.3,'#e9e6ea',0);kBox(x+.45,y+1.3,4.92,.3,.22,.06,'#22222a',0);
  kBox(x+.95,y,4.9,.35,1,.5,'#8a5bc0',1);for(let j=0;j<3;j++)for(let i=0;i<3;i++)kBox(x+.85+(i%2)*.18,y+1+j*.001,4.75+i*.15,.14,.08+i*.02,.1,['#ff7fb8','#ffd23d','#4ac8e8'][(i+j)%3],0)}
 // Pfandautomat mit Harass
 kBox(W-.62,y,3,.6,1.9,1,'#2f7d5b',2);for(let i=0;i<2;i++){kBox(W-.7,y+i*.34,1.8,.5,.3,.7,i?'#e8b02a':'#b8322f',1);for(let j=0;j<6;j++)Zyl(W-.82+(j%2)*.22,y+i*.34+.3,1.6+(j>>1)*.2,.05,.16,'#5aa84a',6,.6,0)}
 // Aktionsinsel mit Büchsenpyramide
 kBox(-8,y,5.6,.9,.3,.9,'#e8364f',1);for(let j=0;j<4;j++)for(let i=0;i<4-j;i++)Zyl(-8-.3+j*.1+i*.2,y+.3+j*.26,5.6,.095,.24,j%2?'#fff':'#e8364f',8,1,0);
 // Aufhängungen der Abteilungsschilder
 for(const[x,z]of[[-8.1,-1],[-4.2,4],[2.5,-5.3],[7.6,-1.4],[4,4.8],[7,4.8]])for(const s of[-.6,.6])kBox(x+s*(z===4.8?.4:1),y+2.8,z,.02,.45,.02,'#5a5566',0);
 dg(h,'wkpfand',W-1.4,3)});
const b=(n,x,y,z,ry,w,hh)=>A.bild(h,0,n,x,y,z,ry,w,hh),zwei=(n,x,y,z,w,hh)=>{b(n,x,y,z+.02,0,w,hh);b(n,x,y,z-.02,PI,w,hh)};
A.boden(h,0,'bm',0,0,0,W*2-.6,D*2-.6);[-3.6,-1.8,0,1.8].forEach((z,i)=>A.boden(h,0,'gem'+i,-9.15,z,PI/2,1.56,1,.715));
zwei('abt0',-8.1,2.55,-1,2.2,.66);zwei('abt1',-4.2,2.55,4,2.2,.66);zwei('abt2',2.5,2.55,-5.3,2.4,.72);zwei('abt3',7.6,2.55,-1.4,2.2,.66);zwei('kas1',4,2.75,4.8,.7,.44);zwei('kas2',7,2.75,4.8,.7,.44);
for(const z of[-3.1,.1]){A.boden(h,0,'pizza',7.6,z-.55,0,.95,.95,.94);A.boden(h,0,'pizza',7.6,z+.55,PI/2,.95,.95,.94)}
b('pfand',W-.93,1.1,3,-PI/2,.92,1.66);
[-6,-2.4,1.2,4.8].forEach((x,i)=>{zwei('akt'+i,x,2.45,1.55,1.3,.65);b('akt'+((i+2)%4),x,.5,1.55,0,.9,.45)});
b('akt0',-W+.31,2.75,3.6,PI/2,1.6,.8);b('akt2',W-.31,2.75,-3.4,-PI/2,1.6,.8);b('akt3',-3.3,2.85,D-.31,PI,1.4,.7);b('akt1',3.2,2.85,D-.31,PI,1.4,.7);b('kase',6.5,1.9,-D+.31,0,1.2,1.5);b('abt2',0,2.9,-D+.31,0,1.9,.57);b('hand',-6.45,2.65,D-.31,PI,1,.5)}

// ───────── Alp: Hütte ─────────
{const h=HAUS[47],W=h.b/2,D=h.t/2;
raum(h,0,y=>{balken(y,W,D,[-2,.6,3]);
 holzbeige(-W+.6,y,0,2.3,7,0);kBox(-W+1.3,y,1.7,.5,.4,.5,'#6b4526',1);kBox(-W+1.3,y+.4,1.7,.06,.4,.06,H_,0);kBox(-W+1.3,y+.72,1.7,.24,.14,.05,'#8f99b3',0);
 kBox(1.9,y+2.9,-D+.34,4.6,.1,.1,W_,0);for(let i=0;i<5;i++)glocke(.3+i*.85,y+2.62,-D+.4,.8+.5*wRnd(i+31));
 // Jasstisch
 tischR(-2.6,y,2.5,1.1,1.1,.6);for(const[x,z]of[[-3.55,2.5],[-1.65,2.5],[-2.6,1.55]])hocker(x,y,z);Zyl(-2.9,y+.68,2.2,.07,.18,'#c7cedd',8,1,0);
 // Käseregal mit Namen, rechte Wand
 for(let j=0;j<3;j++){kBox(W-.6,y+.45+j*.55,0,.6,.07,2.3,W_,0);for(let i=0;i<3;i++)laib(W-.6,y+.52+j*.55,-.75+i*.75,.27,.24,KF[(i+j)%4])}for(const s of[-1,1])kBox(W-.6,y,s*1.17,.6,1.7,.08,'#6b4526',0);if(!kS){const[X,Z]=kW(W-.6,0);addS({t:0,x:X,z:Z,hx:.32,hz:1.2,y0:fr.y+y,y1:fr.y+y+1.7,c:fr.c,s:fr.s,th:1})}
 // Schuhe, Ski, Schlitten
 stiefel(2.2,y,D-.55,'#6b4526');stiefel(2.75,y,D-.6,'#b8322f');for(const[x,c]of[[-4,'#b8322f'],[-3.75,'#b8322f'],[3.3,'#2f5fa8']]){kBox(x,y,D-.34,.14,2,.05,c,0);kBox(x,y+2,D-.38,.14,.2,.05,c,0)}
 kBox(-W+2.2,y,-.9,.9,.1,.4,W_,0);
 // Butterfass, Kannen, Körbli mit Holz
 kanne(2.4,y,-2.4,.9);kanne(2.85,y,-2.55,.75);Zyl(-2.4,y,-3.8,.28,.8,H_,10,.75,1);Zyl(-2.4,y+.8,-3.8,.03,.5,W_,6,1,0);
 tischR(.6,y,-.2,1,.55,.34);Zyl(.6,y+.42,-.2,.24,.16,'#b8322f',12,1.15,0);Zyl(.6,y+.57,-.2,.25,.02,hdr(1.4,1.05,.25),12,1,0);for(let i=0;i<3;i++)kP('cyl 5 1',M4(.6,y+.55,-.2,.7,i*2.1,0,.015,.5,.015),M_C);
 dg(h,'wkbuch',3.4,1.8)});
const b=(n,x,y,z,ry,w,hh)=>A.bild(h,0,n,x,y,z,ry,w,hh);
b('stein',-1.75,2.0,-D+.31,0,1.4,.98);b('gast',0,3.02,D-.31,PI,1.1,.42);b('kf2',-W+.31,2.55,0,PI/2,.55,.66);b('spruch',W-.31,2.6,0,-PI/2,1.9,.63);
[0,1,2].forEach(j=>[0,1,2].forEach(i=>j<2&&b('nam'+(i+j*3),W-.91,.48+j*.55,-.75+i*.75,-PI/2,.62,.21)));
A.boden(h,0,'fell',-2.9,-1.4,.5,2,1.5);A.boden(h,0,'fell',3,1.4,-.7,1.7,1.25);A.boden(h,0,'jass',-2.6,2.5,0,.9,.6,.69);A.boden(h,0,'flick',2.8,-1.9,PI/2,1.2,2);
raum(h,0,y=>{tischR(3.4,y,2.6,.7,.5,.62,W_);kBox(3.4,y+.7,2.6,.42,.07,.3,'#2f5fa8',0,.2);kBox(3.4,y+.77,2.6,.38,.02,.27,'#fff6ea',0,.2)})}

// ───────── Alpbeizli zum Klaps ─────────
{const h=HAUS[48],W=h.b/2,D=h.t/2;
raum(h,0,y=>{balken(y,W,D,[-2.6,.4,3.2]);
 // Kachelofen mit Ofenbank vorne links
 kBox(-W+.95,y,D-.95,1.2,.25,1.2,'#8f8a92',1);kBox(-W+.95,y+.25,D-.95,1.1,1.5,1.1,'#2f7d5b',2);kBox(-W+.95,y+1.75,D-.95,1.24,.12,1.24,'#e9e4d0',0);Zyl(-W+.95,y+1.87,D-.95,.14,1.35,'#5a5566',8,1,0);
 bank(-W+.6,y,1.1,2.2,PI/2);
 // Glocken an den Balken, Würste über der Theke
 for(let i=0;i<9;i++)glocke(-5.6+i*1.4,y+2.73,.4,.7+.5*wRnd(i+11));
 kBox(2,y+2.75,-3.6,6,.08,.08,W_,0);for(const s of[-2.9,2.9])kBox(2+s,y+2.8,-3.6,.03,.45,.03,'#22222a',0);for(let i=0;i<9;i++)kP('cyl 7 1',M4(-.4+i*.6,y+2.3+(i%2)*.08,-3.6,0,0,0,.07,.45-(i%2)*.08,.07),i%3?'#a8442e':'#8a3420');
 // Auf der Theke: Käse, Kannen, Teekrug
 for(let i=0;i<3;i++)laib(-.8+i*.1,y+1.08+i*.18,-3.7,.34-i*.04,.18,KF[i]);kanne(4.8,y+1.08,-3.7,.6,0);for(let i=0;i<5;i++)Zyl(.8+i*.45,y+1.08,-3.6,.08,.17,['#fff','#b8322f','#2f5fa8'][i%3],8,1,0);
 for(const x of[-.4,1,2.4,3.8])hocker(x,y+.0,-2.85,H_);
 // Musikecke mit Handorgel und Hackbrett
 kBox(-2.4,y,D-.85,1.9,.12,1,'#6b4526',1);hocker(-2.9,y+.12,D-.75);kBox(-2.2,y+.12,D-.8,.55,.45,.35,'#b8322f',0);for(let i=0;i<5;i++)kBox(-2.36+i*.08,y+.57,D-.8,.04,.02,.33,'#22222a',0);for(const s of[-1,1])kBox(-2.2+s*.31,y+.12,D-.8,.08,.47,.37,'#22222a',0);
 // Alphorn an der rechten Wand
 kP('cyl 9 .3',M4(W-.55,y+2.62,-2.9,PI/2,0,0,.14,3.6,.14),H_);kP('cyl 11 .45',M4(W-.55,y+2.62,1.15,-PI/2,0,0,.26,.55,.26),'#8a5a30');for(const z of[-2,0])kBox(W-.4,y+2.45,z,.25,.08,.1,W_,0);
 // Garderobe mit Hüten
 kBox(3.9,y+1.6,D-.33,1.8,.12,.08,W_,0);for(let i=0;i<3;i++){const x=3.3+i*.6;Zyl(x,y+1.5,D-.45,.21,.04,i%2?'#22222a':'#6b4526',10,1,0);Zyl(x,y+1.54,D-.45,.12,.16,i%2?'#22222a':'#6b4526',10,.75,0)}
 // Fässer und Vorrat
 fass(W-.7,y,-2.2);fass(W-.7,y,-1.35,.85);kanne(3.2,y,D-.7);
 // Jassteppich am zweiten Tisch
 for(const[x,z]of[[-4,2],[4.6,1.8]]){Zyl(x+.3,y+.8,z-.2,.09,.2,'#fff6ea',8,1,0);laib(x-.4,y+.8,z+.1,.18,.12)}
 dg(h,'wkjass',-4,2.9)});
const b=(n,x,y,z,ry,w,hh)=>A.bild(h,0,n,x,y,z,ry,w,hh);
b('tages',-3.8,1.85,D-.31,PI,1.2,1.5);b('stein',-W+.31,1.95,-1.65,PI/2,1.5,1.05);b('kf0',-W+.31,1.75,1.65,PI/2,.7,.84);b('stamm',-3.85,2.85,-D+.31,0,1.8,.68);b('spruch',0,3.02,D-.31,PI,1.3,.42);b('gast',W-.31,1.7,1.65,-PI/2,1.1,.42);
for(const x of[-W+.67,-W+1.23]){b('kach',x,1.0,D-1.53,PI,.5,1.3)}for(const z of[D-1.23,D-.67])b('kach',-W+1.53,1.0,z,PI/2,.5,1.3);
A.boden(h,0,'jass',-4,-1.5,0,1,.66,.82);A.boden(h,0,'jass',-4,2,0,1,.66,.82);A.boden(h,0,'fell',-1.3,.4,.4,2.4,1.8);A.boden(h,0,'fell',2,3.6,-.5,2,1.5);A.boden(h,0,'flick',2,-1.8,PI/2,1.3,5)}

// ───────── Käsekeller ─────────
{const h=HAUS[49],W=h.b/2,D=h.t/2;
raum(h,0,y=>{balken(y,W,D,[-2.6,.4,3]);
 // Gewölbepfeiler
 for(const x of[-W+.45,W-.45])for(const z of[-D+.45,D-.45])kBox(x,y,z,.34,3.2,.34,'#8f8a92',1);
 // Namensregal an der Rückwand
 for(let j=0;j<2;j++){kBox(0,y+.35+j*.6,-D+.65,6.6,.08,.7,W_,0);for(let i=0;i<6;i++)laib(-2.75+i*1.1,y+.43+j*.6,-D+.65,.4,.3,KF[(i+j)%4])}for(const x of[-3.3,-1.1,1.1,3.3])kBox(x,y,-D+.65,.09,1.4,.7,'#6b4526',0);if(!kS){const[X,Z]=kW(0,-D+.65);addS({t:0,x:X,z:Z,hx:3.35,hz:.36,y0:fr.y+y,y1:fr.y+y+1.4,c:fr.c,s:fr.s,th:1})}
 // Fässer, Kannen
 fass(-4.4,y,D-.8);fass(-3.55,y,D-.75,.85);fass(-4.2,y+.85,D-.8,.7);kanne(-2.7,y,D-.7,1.1);kanne(-2.2,y,D-.75);
 // Käsewaage auf dem Tisch, Lupe, Bohrer
 tischR(3.4,y,3.2,1.7,.95);kBox(3,y+.8,3.2,.55,.1,.55,M_C,0);laib(3,y+.9,3.2,.3,.22);Zyl(3.7,y+.8,3,.03,.5,'#5a5566',6,1,0);kP('cyl 13 1',M4(3.7,y+1.36,3,PI/2,0,0,.17,.06,.17),'#fff6ea');kBox(3.7,y+1.36,3.08,.02,.12,.02,'#b8322f',0);kBox(4.05,y+.8,3.3,.06,.06,.4,M_C,0);hocker(3.4,y,2.3,H_);
 // Laternen
 for(const[x,z]of[[-3,-1],[3,.6]]){kBox(x,y+2.6,z,.02,.45,.02,'#22222a',0);kBox(x,y+2.35,z,.22,.26,.22,hdr(2.4,1.5,.4),0);kBox(x,y+2.6,z,.3,.05,.3,'#22222a',0);kBox(x,y+2.3,z,.3,.05,.3,'#22222a',0)}
 // Salzfass, Bürste, Leiter
 Zyl(2.6,y,.9,.45,.55,H_,12,1.1,1);Zyl(2.6,y+.54,.9,.44,.03,'#fff',12,1,0);
 for(const s of[-.25,.25])kP('box',M4(-W+1.25,y,2.6+s,0,0,.2,.07,2.3,.07),W_);for(let i=1;i<7;i++)kBox(-W+1.25-i*.065,y+i*.32,2.6,.07,.05,.55,H_,0);
 dg(h,'wklaib',0,-3.4)});
const b=(n,x,y,z,ry,w,hh)=>A.bild(h,0,n,x,y,z,ry,w,hh);
for(let i=0;i<6;i++)b('nam'+i,-2.75+i*1.1,1.19,-D+1.08,0,.72,.24);
b('keller',0,2.8,-D+.31,0,2.6,.78);b('kase',-1.9,1.95,-D+.31,0,1,1.25);b('medal',1.9,1.95,-D+.31,0,1.4,.62);b('mstand',-3.5,2.75,D-.31,PI,1.3,.65);b('hand',3.4,1.8,D-.31,PI,1.2,.6);b('keller',0,3.02,D-.31,PI,1.4,.42);b('mausl',-1.3,.25,D-.31,PI,.6,.48);
for(const[x,z]of[[-3,1],[1.2,2.6],[3.2,-2.6]])A.boden(h,0,'stroh',x,z,x,2,2)}
A.fertig();kRnd=kr_}

// ───────── Aktionen ─────────
{const cd=(d,s)=>{if(now<(d.cd||0))return 0;d.cd=now+s;return 1};
Object.assign(LBT,{wkofen:'An den Ofen kuscheln',wkglocke:'Glocken läuten',wkmelk:'Melken',wkdegu:'Würfeli probieren',wkmaus:'Falle prüfen',wkpfand:'Pfand zurückgeben',wkbuch:'Ins Gästebuch schreiben',wkjass:'Mitjassen',wklaib:'Laib begrüssen'});
Object.assign(DTU,{
 wkofen:d=>{if(!cd(d,3))return;S.en=min(magen(),S.en+15);SFX.pust();puff(d.x,d.y+1,d.z,14,1,2);toast(pick(['Warm am Po. Für einen Pinguin eher zu warm.','Die Katze findet, das sei ihr Ofen.','Du dampfst ein bisschen.']))},
 wkglocke:d=>{if(!cd(d,2))return;for(let i=0;i<6;i++){const f=520+(i%3)*110;tone(f,f*.99,.5,.16,'square',i*.17);tone(f*1.51,f*1.5,.35,.07,'triangle',i*.17)}toast(pick(['Irgendwo kommt eine Kuh angerannt.','Vroni ist beleidigt: Das war IHRE Glocke.','Bimm. Bumm. Muh.']))},
 wkmelk:d=>{if(!cd(d,3))return;SFX.muh();setTimeout(()=>{SFX.splash();puff(d.x,d.y+.8,d.z,20,1.5,3)},450);S.en=min(magen(),S.en+10);toast(pick(['Ein Eimer Milch. Und ein Blick von der Kuh.','Du triffst vor allem deinen Schnabel.','Mit Flossen melken: mutig.']))},
 wkdegu:d=>{if(!cd(d,3))return;SFX.eat();S.en=min(magen(),S.en+10);gain(2);toast(pick(['Mild. Fast schon höflich.','Rezent! Deine Federn stehen auf.','Meister Laib hat mitgezählt. Das war Nummer zwei.','Schmeckt nach Alp, Heu und Socke.']))},
 wkmaus:d=>{if(!cd(d,3))return;SFX.klick();if(Math.random()<.5){SFX.squawk();P.vy=6;P.y+=.1;toAir(0);toast('SCHNAPP! Die Falle funktioniert. Bei Pinguinen.')}else toast('Käse weg, Falle zu, Maus satt.')},
 wkpfand:d=>{if(!cd(d,4))return;SFX.rollen();setTimeout(()=>{SFX.piep();toast(pick(['Bon: 0.05 Franken. Reich!','Flasche zurück. Du hast gar keine abgegeben.','Der Automat nimmt keine Pinguine.','Bitte Flasche mit dem Boden voran. Es war eine Socke.']))},700)},
 wkbuch:d=>{if(!cd(d,3))return;SFX.klick();rede('Gästebuch',[pick(['«Schön ruhig hier. Bis der Berg schnarcht.» Familie Sutter','«Die Geiss hat meine Mütze. Sonst alles bestens.»','«Ich war hier.» Ein Pinguin, mit Flossenabdruck.'])])},
 wkjass:d=>{if(!cd(d,3))return;SFX.klatsch();toast(pick(['Trumpf! Leider war es die Speisekarte.','Stöck, Wys, Stich. Du verstehst nichts, aber gewinnst.','«Schiebe!» Alle schauen dich schockiert an.']))},
 wklaib:d=>{if(!cd(d,2.5))return;SFX.klopf();toast(pick(['Klopf klopf. Hansruedi klingt reif.','Tante Gerda möchte nicht gestört werden.','Der Stinker grüsst zurück. Mit Duft.','Sir Emmental erwartet eine Verbeugung.']))}})}
