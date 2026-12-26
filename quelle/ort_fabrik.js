// Ausschmücken: fabrik (Haupthalle, Verbindungsgang, Rentierstall). Lokal: Ursprung Mitte Halle, Wandflächen innen bei x ±12.7, z ±8.7
{const h=ORT.fabrik,A=bildAtlas(2048),kR=kRnd;kRnd=0;
// Alle Felder mit 3/4 Auflösung, sonst wird der Atlas zu voll
{const f0=A.feld;A.feld=(n,w,hh,fn)=>f0(n,w*.75,hh*.75,x=>{x.scale(.75,.75);fn(x,w,hh)})}
const tx=(x,t,a,b,g,c,m=1e4)=>{x.fillStyle=c;x.font=g+'px "Lilita One",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,a,b,m)};
const re=(x,c,a,b,w,hh)=>{x.fillStyle=c;x.fillRect(a,b,w,hh)},kr=(x,c,a,b,r,s=r)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,r,s,0,0,TAU);x.fill()};
const li=(x,c,d,...p)=>{x.strokeStyle=c;x.lineWidth=d;x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()};
const rahm=(x,w,hh,c,i)=>{re(x,c,0,0,w,hh);re(x,i,10,10,w-20,hh-20)};
const sch=(n,w,hh,bg,rand,z)=>A.feld(n,w,hh,x=>{rahm(x,w,hh,rand,bg);const S=z.reduce((s,q)=>s+q[1]*1.15,0);let y=(hh-S)/2;for(const[t,g,c]of z){tx(x,t,w/2,y+g*.6,g,c,w-30);y+=g*1.15}});
const DUNKEL='#3a2418',ROT='#b8243a',GRUEN='#1f7a4b',CREME='#fff6e2',GELB='#ffd23d';
// ───────── Bilder ─────────
A.feld('liste',512,320,x=>{rahm(x,512,320,'#7a4630','#26352e');tx(x,'ARTIG  |  UNARTIG',256,40,40,GELB);li(x,'#f3efe6',4,[256,70],[256,300]);li(x,'#f3efe6',3,[30,70],[482,70]);
 [['Grosi Klaps',0],['Kuh Berta',0],['Mandel',0]].forEach(([n],i)=>{tx(x,n,135,105+i*44,28,'#9dff8a');kr(x,'#9dff8a',36,105+i*44,7)});['du','du (nochmals)','der andere du','Gemeindepräsident','Rentier Rita'].forEach((n,i)=>tx(x,n,378,103+i*40,26,'#ff8a9a',210));tx(x,'(Liste wird laufend länger)',135,276,19,'#c8d8cc',220)});
A.feld('briefe',512,320,x=>{rahm(x,512,320,'#7a4630','#c9925a');tx(x,'WUNSCHBRIEFE',256,36,36,CREME);const r=rng(7),W=['ein Pony','Fisch. Viel.','Ruhe (Mama)','ein Trotti','noch ein Trotti','Klaps-Verbot','Schnee','ein Wal?','eine 6 in Mathe','Socken (nein)','Güetzli','Weltfrieden'];
 W.forEach((w,i)=>{x.save();x.translate(75+(i%4)*120+r()*10-5,100+(i/4|0)*78);x.rotate(r()*.24-.12);re(x,['#fff','#ffe98a','#cdeaf8','#ffd6de'][i%4],-54,-32,108,64);kr(x,ROT,0,-28,7);tx(x,w,0,6,19,DUNKEL,100);x.restore()})});
sch('tage',384,256,CREME,ROT,[['TAGE OHNE',44,DUNKEL],['KLAPS:',44,DUNKEL],['0',116,ROT]]);
sch('record',320,90,GELB,DUNKEL,[['Rekord: 0,4',40,DUNKEL]]);
A.feld('plan',420,300,x=>{re(x,'#2a5a9a',0,0,420,300);for(let i=0;i<14;i++)li(x,'rgba(255,255,255,.13)',2,[i*32,0],[i*32,300]),li(x,'rgba(255,255,255,.13)',2,[0,i*32],[420,i*32]);x.strokeStyle='#eaf4ff';x.lineWidth=4;x.strokeRect(70,120,180,110);x.beginPath();x.arc(310,170,60,0,TAU);x.stroke();li(x,'#eaf4ff',4,[250,150],[260,170]);li(x,'#eaf4ff',4,[160,120],[160,70],[300,70],[310,110]);for(const a of[110,210]){x.beginPath();x.arc(a,245,16,0,TAU);x.stroke()}tx(x,'GESCHENKOMAT 3000',210,34,32,'#fff');tx(x,'Schritt 4: nicht klapsen',210,280,22,'#ffe9a8')});
A.feld('plan2',300,300,x=>{re(x,'#2a5a9a',0,0,300,300);x.strokeStyle='#eaf4ff';x.lineWidth=5;x.strokeRect(80,110,140,120);li(x,'#eaf4ff',5,[150,110],[150,230]);li(x,'#eaf4ff',5,[80,170],[220,170]);for(const s of[-1,1]){x.beginPath();x.ellipse(150+s*32,90,32,18,s*.5,0,TAU);x.stroke()}tx(x,'SCHLEIFE Typ B',150,34,30,'#fff');tx(x,'3 Arme nötig',150,268,26,'#ffe9a8')});
A.feld('wzg',448,256,x=>{rahm(x,448,256,'#5a3a24','#c9a26a');tx(x,'WERKZEUG (zurückhängen!)',224,30,26,DUNKEL);li(x,'#6b4526',11,[55,70],[55,225]);re(x,'#5a5566',28,62,56,28);li(x,'#6b4526',10,[130,150],[130,230]);re(x,'#8f99b3',120,60,20,95);for(let i=0;i<5;i++)li(x,'#5a5566',4,[118,68+i*18],[108,74+i*18]);x.strokeStyle='#8f99b3';x.lineWidth=13;x.beginPath();x.arc(205,95,26,PI*.8,PI*2.2);x.stroke();li(x,'#8f99b3',13,[205,122],[205,225]);li(x,ROT,9,[275,70],[275,140]);li(x,'#8f99b3',6,[275,140],[275,220]);x.strokeStyle='#8f99b3';x.lineWidth=8;for(const s of[-1,1]){x.beginPath();x.arc(355+s*22,200,18,0,TAU);x.stroke();li(x,'#8f99b3',9,[355+s*14,184],[355-s*26,70])}x.setLineDash([8,7]);x.strokeStyle=ROT;x.lineWidth=4;x.strokeRect(395,70,32,160);x.setLineDash([]);tx(x,'?',411,150,40,ROT)});
sch('qk',512,120,GRUEN,GELB,[['QUALITÄTSKONTROLLE',46,'#fff'],['wackelt es, ist es gut',28,GELB]]);
sch('stempel',300,200,CREME,DUNKEL,[['ARTIG',56,GRUEN],['UNARTIG',56,ROT]]);
sch('uhr',384,110,DUNKEL,GELB,[['STEMPELUHR',48,GELB],['Flossen abtrocknen!',26,'#fff']]);
A.feld('karten',320,256,x=>{rahm(x,320,256,'#5a5566','#cfd8e2');['Pippin','Zimtel','Nuss','Mandel','Krümel','Socke','Santa','(Santa)'].forEach((n,i)=>{const a=24+(i%4)*72,b=22+(i/4|0)*116;re(x,i>5?'#ffd6de':CREME,a,b,60,100);re(x,'#8f99b3',a-4,b+68,68,40);tx(x,n,a+30,b+20,17,DUNKEL,56);if(i<6)for(let k=0;k<3;k++)re(x,GRUEN,a+10,b+32+k*11,40,4)})});
sch('pause',420,130,ROT,CREME,[['PAUSENECKE',56,CREME],['nur für Helfer (und Mäuse)',26,GELB]]);
sch('menu',300,300,'#22303a','#8a5a30',[['HEUTE',44,GELB],['Kakao',32,'#fff'],['Kakao mit Kakao',30,'#fff'],['Güetzli',32,'#fff'],['Karotte (Rentier)',26,'#fc9']]);
sch('band',512,100,GRUEN,CREME,[['SCHLEIFENSTATION',52,CREME]]);
sch('knoten',300,200,CREME,GRUEN,[['Erst Finger raus,',30,DUNKEL],['dann Knoten zu.',30,DUNKEL],['— die Leitung',24,ROT]]);
sch('psst',300,200,'#2a2450',GELB,[['PSSST!',64,GELB],['Chef schläft.',34,'#fff'],['Seit Januar.',26,'#c9b6ff']]);
sch('portrait',256,300,'#8a2f4a',GELB,[['MITARBEITER',30,GELB],['DES MONATS',30,GELB],[' ',60,GELB],['Santa (schläft)',28,'#fff']]);
sch('vorsicht',300,220,GELB,'#1a1420',[['VORSICHT',52,'#1a1420'],['Maschine',32,'#1a1420'],['kitzlig',32,'#1a1420']]);
sch('gang',420,110,GRUEN,CREME,[['LAGER  →',60,CREME]]);
sch('gang2',420,110,GRUEN,CREME,[['←  WERKSTATT',54,CREME]]);
sch('nichtsitzen',300,200,CREME,ROT,[['Nicht aufs',36,DUNKEL],['Förderband sitzen.',30,DUNKEL],['Ja, auch du.',34,ROT]]);
A.feld('count',512,256,x=>{rahm(x,512,256,GELB,'#20184a');tx(x,'NOCH BIS WEIHNACHTEN',256,52,38,'#fff');tx(x,'364',256,140,110,'#ff5a6a');tx(x,'Tage. Keine Panik.',256,218,32,GELB)});
A.feld('banner',768,200,x=>{re(x,ROT,0,0,768,200);re(x,GELB,0,14,768,8);re(x,GELB,0,178,768,8);tx(x,'WIR PACKEN DAS!',384,82,78,CREME,720);tx(x,'(und zwar ein)',384,146,40,GELB)});
A.feld('uhrblatt',256,256,x=>{kr(x,GELB,128,128,126);kr(x,CREME,128,128,108);for(let i=0;i<12;i++){const a=i/12*TAU;li(x,DUNKEL,7,[128+cos(a)*86,128+sin(a)*86],[128+cos(a)*102,128+sin(a)*102])}li(x,DUNKEL,11,[128,128],[128,58]);li(x,ROT,7,[128,128],[190,160]);kr(x,DUNKEL,128,128,12);tx(x,'BALD',128,184,32,ROT)});
// Stall
for(const[n,t,s]of[['n1','BLITZ-BRUNO','bremst nie'],['n2','ROTE RITA','Nase: bitte Sonnenbrille'],['n3','KOMET KURT','Flugangst']])sch(n,300,100,CREME,'#7a4630',[[t,38,DUNKEL],[s,23,ROT]]);
A.feld('flug',420,300,x=>{rahm(x,420,300,'#7a4630','#cdeaf8');tx(x,'FLUGPLAN 24.12.',210,36,34,DUNKEL);x.setLineDash([12,9]);li(x,ROT,6,[50,240],[110,110],[200,200],[260,90],[360,150]);x.setLineDash([]);for(const[a,b,n]of[[50,240,'Start'],[110,110,'Bern'],[200,200,'Kamin 1'],[260,90,'Pause'],[360,150,'alle']]){kr(x,GRUEN,a,b,10);tx(x,n,a,b+28,22,DUNKEL)}tx(x,'Umleitung wegen Kuh',210,278,22,ROT)});
sch('tritt',300,200,GELB,'#1a1420',[['ACHTUNG',48,'#1a1420'],['Rentier tritt',34,'#1a1420'],['zurück.',34,'#1a1420']]);
// Böden
A.feld('warn',512,48,x=>{re(x,GELB,0,0,512,48);x.fillStyle='#1a1420';for(let i=-1;i<12;i++){x.beginPath();x.moveTo(i*48,48);x.lineTo(i*48+24,48);x.lineTo(i*48+72,0);x.lineTo(i*48+48,0);x.fill()}});
A.feld('teppich',384,320,x=>{re(x,'#7b1f38',0,0,384,320);re(x,GELB,16,16,352,288);re(x,'#8e2743',26,26,332,268);x.save();x.translate(192,160);for(let i=0;i<8;i++){x.rotate(TAU/8);li(x,GELB,9,[0,0],[0,-80]);li(x,GELB,6,[-18,-62],[0,-46],[18,-62])}x.restore();for(let i=0;i<13;i++)kr(x,CREME,32+i*26.6,9,5),kr(x,CREME,32+i*26.6,311,5)});
A.feld('pfeil',256,128,x=>{x.fillStyle=GRUEN;x.beginPath();[[10,44],[150,44],[150,10],[246,64],[150,118],[150,84],[10,84]].forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.fill()});
A.feld('nurhelfer',420,90,x=>{re(x,GELB,0,0,420,90);tx(x,'STEHEN VERBOTEN. RUTSCHEN OK.',210,48,28,'#1a1420',400)});

// ───────── Möbel ─────────
const rohr=(ax,x,y,z,L,r,c)=>kP('cyl 9 1',M4(x,y,z,ax==='z'?PI/2:0,0,ax==='x'?-PI/2:0,r,L,r),c,0);
// nur Kollision (für zusammengesetzte Möbel)
const sperr=(x,y,z,w,hh,d)=>{if(!kS){const[X,Z]=kW(x,z);kSol({t:0,x:X,z:Z,hx:w/2,hz:d/2,y0:fr.y+y,y1:fr.y+y+hh,c:1,s:0})}};
const tisch=(x,y,z,w,d,hh,c,c2)=>{kBox(x,y+hh-.09,z,w,.09,d,c,0);for(const s of[-1,1])for(const q of[-1,1])kBox(x+s*(w/2-.08),y,z+q*(d/2-.08),.09,hh-.09,.09,c2,0);
  sperr(x,y,z,w,hh,d)};
const tasse=(x,y,z,c)=>{kCyl(x,y,z,.075,.14,c,9,1.1,0);kCyl(x,y+.13,z,.066,.015,'#5a3020',9,1,0);kP('tor 9 .2',M4(x+.09,y+.07,z,PI/2,0,0,.04),c)};
const guetzli=(x,y,z,n,r=rng(n+round(x*9)))=>{kCyl(x,y,z,.2,.025,'#f3f5ff',11,1.15,0);for(let i=0;i<n;i++){const a=i*2.4,d=.05+r()*.09;kP('cyl 7 1',M4(x+cos(a)*d,y+.025+(i%3)*.025,z+sin(a)*d,0,a,0,.06,.03,.06),['#c98a4e','#e8b56a','#a86a38'][i%3])}};
const sack=(x,y,z,s,c='#8a5a35')=>{kP('sph 9 7',M4(x,y+.36*s,z,0,0,0,.34*s,.38*s,.32*s),c);kCyl(x,y+.68*s,z,.1*s,.2*s,c,7,1.6,0);kP('tor 9 .2',M4(x,y+.72*s,z,0,0,0,.11*s),GELB)};
const rolle=(x,y,z,r,L,c)=>{rohr('z',x,y,z-L/2,L,r,c);rohr('z',x,y,z-L/2-.03,L+.06,r*.35,'#e8c79a')};

raum(h,0,y=>{
 // ── Santas Ecke: Teppich, Nachttisch mit Milch und Guetzli, Pantoffeln, Pssst-Schild ──
 tisch(-8.75,y,-8.3,.6,.6,.62,'#7a3b26','#5b3226');kCyl(-8.9,y+.62,-8.38,.07,.24,'#fbfbff',9,.9,0);kCyl(-8.9,y+.86,-8.38,.04,.04,'#fbfbff',7,1,0);guetzli(-8.62,y+.62,-8.2,6);
 for(const s of[-1,1]){kP('sph 9 7',M4(-10.7+s*.22,y+.09,-5.35,0,s*.2,0,.14,.1,.25),ROT);kP('sph 9 7',M4(-10.7+s*.23,y+.15,-5.18,0,0,0,.07),'#fbfaff')}
 kCyl(-8.45,y,-5.5,.05,1.5,DUNKEL,7,1,0);kBox(-8.45,y+1.05,-5.5,.86,.6,.05,'#6b4526',0);kCyl(-8.45,y,-5.5,.24,.06,DUNKEL,11,.8,0);

 // Kleiderhaken mit rotem Mantel neben dem Kamin
 kBox(-12.64,y+2.05,-4.35,.1,.1,.7,'#5b3226',0);kP('cyl 9 .4',M4(-12.55,y+.85,-4.35,0,0,0,.12,1.2,.3),ROT);kBox(-12.45,y+.85,-4.35,.08,.14,.62,'#fbfaff',0);
 // Holzstapel
 for(const[z,yy]of[[-.75,0],[-.45,0],[-.15,0],[-.6,.25],[-.3,.25],[-.45,.5]])rohr('x',-12.7,y+.14+yy,z,.55,.14,'#8a5a35'),rohr('x',-12.16,y+.14+yy,z,.02,.1,'#e8c79a');
 sperr(-12.42,y,-.45,.55,.75,.95);
 // ── Werkbank mit Werkzeugbord (Nordwand) ──
 tisch(-7.6,y,-8.3,1.7,.66,.9,'#a8693c','#5b3226');kBox(-8.1,y+.9,-8.35,.3,.18,.22,'#8b93ad',0);rohr('x',-8.35,y+1,-8.35,.5,.03,'#5a5566');
 kBox(-7.45,y+.9,-8.25,.42,.05,.1,'#8a5a30',0,.4);kBox(-7.28,y+.9,-8.18,.1,.09,.22,'#5a5566',0,.4);for(let i=0;i<4;i++)kCyl(-7+(i%2)*.14,y+.9,-8.45+(i>>1)*.16,.055,.12,TOYC[i],7,1,0);
 kBox(-8,y+.2,-8.3,.55,.4,.5,ROT,0);kBox(-7.2,y+.2,-8.3,.55,.3,.5,'#2f5fa8',0);
 // ── Qualitätskontrolle mit Stempel ──
 tisch(8.5,y,-8.2,1.7,.8,.88,'#c98a4e','#7a4630');kBox(8.5,y+.88,-8.12,.6,.02,.42,'#2f7d5b',0);
 kCyl(8.45,y+.9,-8.1,.1,.09,'#5a5566',9,1,0);kCyl(8.45,y+.99,-8.1,.035,.14,'#8a5a30',7,1,0);kP('sph 9 7',M4(8.45,y+1.17,-8.1,0,0,0,.08),ROT);
 for(const[x,c]of[[7.95,GRUEN],[9.1,ROT]]){kBox(x,y+.88,-8.25,.36,.34,.36,c,0);kBox(x,y+1.02,-8.25,.38,.07,.38,CREME,0);kBox(x,y+1.22,-8.25,.08,.06,.38,CREME,0)}
 kCyl(8.9,y+.88,-7.98,.12,.04,'#3a2420',11,1,0);kBox(8.9,y+.92,-7.98,.16,.03,.16,ROT,0);
 kBox(7.85,y,-8.2,.5,.42,.55,'#8a6a4a',0);kBox(9.15,y,-8.2,.5,.5,.55,'#8a6a4a',0);
 // ── Ecke Nordost: Stempeluhr, Helfermützen, Säcke ──
 kBox(12.56,y+1.15,-6.5,.28,.75,.55,'#8b93ad',0);kBox(12.4,y+1.55,-6.5,.04,.26,.34,CREME,0);kBox(12.4,y+1.3,-6.5,.05,.06,.34,'#1a1420',0);kBox(12.4,y+1.72,-6.34,.04,.08,.08,hdr(.4,3,.8),0);
 kBox(12.64,y+1.75,-7.8,.1,.1,1.3,'#5b3226',0);for(let i=0;i<4;i++){const z=-8.3+i*.34;kP('cyl 9 0',M4(12.52,y+1.5,z,.25*(i%2?1:-1),0,.3,.15,.36,.15),i%2?GRUEN:ROT);kP('sph 9 7',M4(12.42,y+1.86,z,0,0,0,.05),'#fbfaff')}
 sack(12.2,y,-8.15,1.1);sack(12.25,y,-7.4,.9,'#a8743f');sperr(12.2,y,-7.8,.9,1,1.5);
 // ── Briefpost (Ostwand) ──
 kCyl(12.38,y,1.6,.26,1.05,ROT,13,1,1);kCyl(12.38,y+1.05,1.6,.3,.14,'#8a1626',13,.7,0);kBox(12.1,y+.8,1.6,.06,.06,.28,'#1a1420',0);kBox(12.11,y+.55,1.6,.03,.14,.2,CREME,0);
 sack(12.28,y,-1.9,1,'#a8743f');for(let i=0;i<5;i++)kBox(12.3-(i%3)*.12,y+.78+i*.015,-1.95+(i%2)*.18,.22,.015,.15,i%2?CREME:'#ffd6de',0,i*1.1);
 // ── Pausenecke: Kakao und Guetzli (Südwand) ──
 tisch(8.4,y,8.36,1.9,.64,.92,'#c98a4e','#7a4630');kCyl(7.75,y+.92,8.4,.22,.4,'#c96a3a',13,.85,0);kCyl(7.75,y+1.32,8.4,.2,.06,'#8a4a2a',13,.5,0);kBox(7.75,y+1.04,8.14,.07,.07,.12,GELB,0);
 guetzli(8.55,y+.92,8.3,9);tasse(8.1,y+.92,8.22,ROT);tasse(8.98,y+.92,8.42,GRUEN);tasse(9.2,y+.92,8.2,'#2f5fa8');
 kCyl(6.75,y,8.35,.24,.55,'#8a5a30',11,.85,1);kCyl(6.75,y+.55,8.35,.26,.08,ROT,11,1,0);kBox(8.4,y+.16,8.36,1.7,.08,.5,'#8a5a30',0);for(let i=0;i<3;i++)kBox(7.8+i*.6,y+.24,8.36,.42,.34,.4,['#8a6a4a','#a8743f','#8a6a4a'][i],0);
 // ── Schleifenstation (Südwand) ──
 tisch(-3.4,y,8.36,1.7,.64,.9,'#2f7d5b','#5b3226');for(let i=0;i<5;i++){const x=-4.05+i*.3;kCyl(x,y+.9,8.45,.11,.1+(i%2)*.06,TOYC[i],11,1,0);kCyl(x,y+1+(i%2)*.06,8.45,.035,.02,CREME,7,1,0)}
 kBox(-3.7,y+.9,8.18,.7,.008,.07,ROT,0,.25);kBox(-3.15,y+.9,8.2,.5,.008,.07,GELB,0,-.4);for(const s of[-1,1])kP('tor 9 .2',M4(-2.85+s*.09,y+.93,8.17,0,0,0,.075),'#8b93ad');
 kBox(-3.4,y+1.55,8.64,1.6,.05,.05,'#8b93ad',0);for(let i=0;i<8;i++){const x=-4.1+i*.2,L=.3+((i*3)%4)*.1;kBox(x,y+1.55-L,8.62,.09,L,.015,TOYC[i%6],0)}
 // ── Geschenkpapier (Westwand) ──
 for(const z of[2.65,4.9])kBox(-12.5,y,z,.34,2.05,.1,'#7a4630',0);
 for(let j=0;j<3;j++)rolle(-12.45,y+.5+j*.6,3.78,.19,1.95,TOYC[[0,2,3][j]]),rohr('z',-12.45,y+.5+j*.6,2.65,2.25,.03,'#5b3226');
 sperr(-12.45,y,3.78,.5,1.9,2.35);
 // ── Ecke Südwest: Besen und Kartons ──
 for(const[x,z,a]of[[-12.45,8.2,.12],[-12.2,8.45,-.1]]){kP('cyl 7 1',M4(x,y,z,a,0,a,.03,1.6,.03),'#c98a4e');kBox(x,y,z,.36,.18,.14,'#d9a53a',0,a*5)}
 kBox(-11.7,y,8.35,.55,.45,.55,'#a8743f',1,.2);kBox(-11.75,y+.45,8.35,.4,.35,.4,'#8a6a4a',0,-.3);
 // ── Rohre unter Dach und an den Wänden, Zuleitungen zu den Maschinen ──
 rohr('x',-12.65,y+4.38,-8.56,25.3,.1,'#8b93ad');rohr('x',-12.65,y+4.14,-8.6,25.3,.06,'#c4733a');rohr('z',-12.56,y+4.38,-8.6,17.2,.1,'#8b93ad');
 for(const x of[-12.3,-5.6,1.4,9.45,12.3])rohr('z',x,y+4.38,-8.62,.22,.13,ROT);
 for(const[x,c]of[[-12.5,'#c4733a'],[12.45,'#c4733a']])kCyl(x,y,-8.52,.07,4.38,c,9,1,0),kP('tor 11 .2',M4(x,y+1.5,-8.4,PI/2,0,0,.16),ROT);
 for(const x of[-5.6,1.4]){rohr('z',x,y+4.38,-8.56,2,.1,'#8b93ad');kP('sph 9 7',M4(x,y+4.38,-6.55,0,0,0,.15),'#8b93ad');kCyl(x,y+3.2,-6.55,.09,1.18,'#8b93ad',9,1,0);kCyl(x,y+3.02,-6.55,.17,.18,GELB,9,.6,0)}
 for(const x of[-8.95,.35,8.95]){rohr('z',x,y+4.5,-8.5,17,.05,'#ffc22e');for(const z of[-6,0,6])kBox(x,y+4.5,z,.14,.14,.12,'#5a5566',0)}
 // Kabel am Boden, von der Wand zur Maschine
 for(const x of[-5.9,1.1])kBox(x,y+.02,-8.3,.07,.04,.8,'#1a1420',0),kBox(x,y+.3,-8.66,.28,.34,.1,'#5a5566',0);
 kBox(12.25,y+.02,5.5,.9,.04,.07,'#1a1420',0);kBox(12.64,y+.3,5.5,.1,.34,.28,'#5a5566',0);
 // Kran unter dem First: Schiene mit Katze (Haken bewegt sich, siehe unten)
 kBox(0,y+6.9,2.2,25.4,.16,.16,'#ffc22e',0);kBox(4.3,y+6.7,2.2,.5,.2,.34,'#5a5566',0);
 // Papierketten zwischen den Balken
 for(const z of[-6.6,6.6])for(let i=0;i<52;i++){const x=-12.5+i*.49,k=((x+17.2)%8.6)/8.6;kP('box',M4(x,y+5.15-.5*sin(k*PI),z,0,0,cos(k*PI)*-.35,.3,.12,.05),TOYC[i%6])}
 // ── Verbindungsgang: Rohre und Lämpchen, nichts am Boden ──
 rohr('x',12.7,y+3.12,-5.62,5.9,.07,'#c4733a');rohr('x',12.7,y+3.12,-2.48,5.9,.09,'#8b93ad');for(let i=0;i<8;i++)kP('sph 7 5',M4(13.6+i*.6,y+3.02,-2.62,0,0,0,.06),BULB[i%5]);
 for(const x of[14,17.2])kBox(x,y+2.55,-5.75,.3,.3,.06,'#5a5566',0),kP('sph 9 7',M4(x,y+2.7,-5.68,0,0,0,.1),hdr(3.4,1.6,.45));

 // ── Rentierstall ──
 // Namenstafeln hängen vorne am Dach
 for(const x of[20.7,23.6,26.4]){kBox(x,y+2.18,16.44,1.24,.44,.04,'#5b3226',0);for(const s of[-1,1])kBox(x+s*.45,y+2.6,16.44,.04,.24,.04,DUNKEL,0)}
 // Futterraufen an der Rückwand, zwischen den Tieren
 for(const x of[22.3,24.9]){for(let i=0;i<8;i++)kBox(x-.46+i*.13,y+.55,12.3,.04,.6,.04,'#7a4630',0,0);kBox(x,y+1.13,12.3,1.05,.07,.09,'#7a4630',0);kBox(x,y+.52,12.2,1.05,.07,.4,'#7a4630',0);
  kP('sph 9 7',M4(x,y+.9,12.13,0,0,0,.48,.34,.16),'#e8c766');for(const s of[-1,1])kBox(x+s*.45,y,12.15,.09,.55,.2,'#5b3226',0);sperr(x,y,12.1,1.06,1.2,.2)}
 // Schlittenteile: Ersatzkufen links an der Wand, Kiste in der Ecke
 for(let j=0;j<2;j++){const yy=y+1.35+j*.55;kP('tor 15 .2',M4(19.6,yy,14.6,0,0,PI/2,.16,.3,.16),GELB);rohr('z',19.58,yy,13.25,1.35,.045,GELB);kBox(19.54,yy-.03,13.6,.14,.06,.12,DUNKEL,0)}
 kBox(19.85,y,12.5,.8,.65,.9,'#8a6a4a',1);kP('tor 11 .2',M4(19.85,y+.72,12.35,.3,0,0,.24),'#c91d36');kBox(19.8,y+.65,12.7,.5,.14,.16,'#c91d36',0,.5);kCyl(20.05,y+.65,12.75,.1,.2,'#8b93ad',7,1,0);
 // Glöckchen am Riemen, rechts
 kBox(27.48,y+1.95,13.1,.05,.08,1.5,ROT,0);for(let i=0;i<6;i++){const z=12.5+i*.25;kBox(27.46,y+1.74,z,.02,.22,.02,DUNKEL,0);kP('sph 9 7',M4(27.42,y+1.7,z,0,0,0,.075),GELB)}
 // Wassertrog, Heuballen, Karottenkiste
 kBox(27.22,y,14.6,.55,.4,1.2,'#7a4630',1);kBox(27.22,y+.4,14.6,.42,.02,1.05,'#4ac8e8',0);
 for(const[x,z,s]of[[19.9,15.6,1],[27.1,15.65,.9]]){kBox(x,y,z,.85*s,.5*s,.7*s,'#e0bc58',1);for(const q of[-.2,.2])kBox(x+q*s,y,z,.05,.515*s,.72*s,'#a8743f',0)}
 kBox(19.9,y+.5,15.6,.5,.28,.4,'#8a5a30',0,.2);for(let i=0;i<7;i++)kP('cyl 7 0',M4(19.72+i*.06,y+.8,15.55+(i%2)*.1,0,0,-1.3-i*.05,.05,.32,.05),'#ff7a1a');
 kBox(25.6,y+.02,15.7,.34,.14,.34,'#8b93ad',0,.4);sack(27.2,y,12.5,.85,'#a8743f');sperr(27.2,y,12.5,.6,.7,.6);
});

// ───────── Bilder an die Wände ─────────
const N=(n,x,yy,w,hh)=>A.bild(h,0,n,x,yy,-8.66,0,w,hh),S_=(n,x,yy,w,hh)=>A.bild(h,0,n,x,yy,8.66,PI,w,hh),W=(n,z,yy,w,hh)=>A.bild(h,0,n,-12.66,yy,z,PI/2,w,hh),O=(n,z,yy,w,hh)=>A.bild(h,0,n,12.66,yy,z,-PI/2,w,hh);
N('portrait',-11.35,2.55,1,1.17);N('wzg',-7.6,2.0,1.75,1);N('plan',-6.1,3.1,1.3,.93);N('plan2',-3.4,3.0,1.1,1.1);N('vorsicht',-4.75,2.6,.9,.66);
N('tage',1.3,3.0,1.6,1.07);N('record',1.3,2.3,1,.28);N('plan',3.3,2.9,1.3,.93);N('liste',7.6,2.75,2.5,1.56);N('qk',8.5,1.72,1.7,.4);
S_('uhr',3.35,2.4,1.6,.46);S_('karten',3.35,1.55,1.25,1);S_('pause',8.4,3.12,2.1,.65);S_('menu',8.4,2.05,1.1,1.1);S_('band',-3.9,3.0,2.5,.49);S_('knoten',-3.4,2.2,.95,.63);
S_('nichtsitzen',-8.35,2.3,1.35,.9);S_('stempel',12,2.4,1.05,.7);S_('vorsicht',-11.95,2.3,.9,.66);
A.bild(h,0,'psst',-8.45,1.35,-5.44,0,.8,.54);W('nichtsitzen',.0,2.4,1.1,.73);W('knoten',3.78,2.75,1.2,.8);
O('briefe',-.3,2.3,3.1,1.94);O('uhr',-6.5,2.35,1.5,.43);O('stempel',-7.8,2.6,1,.67);O('vorsicht',4.9,2.4,1,.73);O('gang',-1.5,3.6,1.6,.42);
// Giebel im Dachstuhl
A.bild(h,0,'count',-12.7,6.1,0,PI/2,4.6,2.3);A.bild(h,0,'banner',12.7,5.75,0,-PI/2,6.4,1.67);A.bild(h,0,'uhrblatt',12.7,7.35,0,-PI/2,1.3,1.3);
// Gang
A.bild(h,0,'gang',13.95,2.2,-5.74,0,1.3,.34);A.bild(h,0,'gang2',17.15,2.2,-2.36,PI,1.3,.34);A.bild(h,0,'nichtsitzen',13.95,1.9,-2.36,PI,1,.67);A.bild(h,0,'briefe',17.15,1.8,-5.74,0,1.2,.75);
// Stall
for(const[n,x]of[['n1',20.7],['n2',23.6],['n3',26.4]])A.bild(h,0,n,x,2.4,16.48,0,1.2,.4);
A.bild(h,0,'flug',27.46,1.3,15.0,-PI/2,1.2,.86);A.bild(h,0,'tritt',19.54,1.25,15.0,PI/2,.8,.53);
// Böden
A.boden(h,0,'teppich',-10.5,-6.1,0,3.9,3.2);A.boden(h,0,'teppich',-10.7,-2.7,PI/2,2.2,1.4);
for(const x of[-4.85,2.15])A.boden(h,0,'warn',x,-4.85,0,3.3,.3);A.boden(h,0,'warn',10.2,2.85,0,3.2,.3);A.boden(h,0,'warn',10.2,6.35,0,3.2,.3);
for(const[x,z,w]of[[0,-.85,18.4],[-7.25,3.05,8.6],[-7.25,5.15,8.6],[0,-2.95,18.4]])A.boden(h,0,'warn',x,z,0,w,.18);
A.boden(h,0,'nurhelfer',0,-.35,0,3.4,.72);A.boden(h,0,'nurhelfer',-7,2.55,0,3,.64);
for(const x of[11.6,14.4,17])A.boden(h,0,'pfeil',x,-2.85,0,.9,.45);
A.boden(h,0,'pfeil',0,7.2,PI/2,1.6,.8);
A.fertig();

// ───────── Bewegtes: Zahnräder im Giebel, Kranhaken mit Paket ─────────
const raeder=[[12.55,6.9,-3.4,1.5,1],[12.55,6.25,-4.5,.9,-1.67],[12.55,6.9,3.4,1.5,-1],[12.55,6.25,4.5,.9,1.67]].map(([x,yy,z,s,v],i)=>{const g=new T.Group(),q=mesh(GEAR,SHINY);q.scale.setScalar(s);q.rotation.y=-PI/2;g.add(q);raumDing(h,0,g,x,yy,z);return{q,v}});
const haken=new T.Group();haken.add(mesh(merge([[cyl(.02,.02,1.5,6),'#2a2438',M4(0,-.75,0)],[new T.TorusGeometry(.14,.035,6,12,PI*1.5),'#8b93ad',M4(0,-1.62,0,0,0,PI*.75)],[RBX(.7,.55,.7),'#e2263f',M4(0,-2.08,0)],[RBX(.74,.57,.12),GELB,M4(0,-2.08,0)],[RBX(.12,.57,.74),GELB,M4(0,-2.08,0)]]),FAB));raumDing(h,0,haken,4.3,6.7,2.2);
raumLeben(h,0,dt=>{for(const r of raeder)r.q.rotation.x+=dt*r.v*.7;haken.rotation.z=sin(now*.9)*.09;haken.rotation.x=sin(now*.7)*.05});

// ───────── Aktionen ─────────
ortDing(h,'ofab_stempel',8.5,-7.45);ortDing(h,'ofab_uhr',3.35,8.15);ortDing(h,'ofab_brief',12.15,.75);ortDing(h,'ofab_kakao',8.4,7.8);
Object.assign(LBT,{ofab_stempel:'Stempeln',ofab_uhr:'Einstempeln',ofab_brief:'Wunschbrief lesen',ofab_kakao:'Kakao trinken'});
const BRIEF=['«Lieber Santa, ich war fast immer artig. Das Fast ist mein Bruder.»','«Ich wünsche mir einen Wal. Ein kleiner reicht. Die Badewanne ist vorbereitet.»','«Bitte keine Socken. Du weisst, was du letztes Jahr getan hast.»','«Ich habe nur sieben Mal geklapst. Pro Stunde. Gilt das?»','«Lieber Santa, wach auf. Gruss, alle.»','«Für Grosi: neue Handschuhe. Zum Klapsen, sagt sie.»','«Muuh. Muh muuuh. PS: Muh.»'];
let ib=0;
Object.assign(DTU,{
 ofab_stempel:d=>{if(now<d.t)return;d.t=now+1.2;const a=Math.random()<.3;SFX.dumpf();puff(d.x,d.y+1.2,d.z-.6,8,1.2,1.5);shake=max(shake,.12);
  toast(a?pick(['ARTIG! Da stimmt was nicht.','ARTIG! (Stempel war verkehrt herum.)']):pick(['UNARTIG!','UNARTIG! Sehr sogar.','UNARTIG, mit Schleife.','Du hast dich selbst gestempelt. UNARTIG.']),1);if(a)gain(3)},
 ofab_uhr:d=>{if(now<d.t)return;d.t=now+6;SFX.trjing();toast(pick(['KLONK. Arbeitszeit: 3 Sekunden. Feierabend!','KLONK. Du arbeitest jetzt hier. Lohn: Güetzli.','KLONK. Die Karte sagt: «Santa». Pssst.','KLONK. Zu spät. Um elf Monate.']),1);gain(2)},
 ofab_brief:d=>{if(now<d.t)return;d.t=now+2;SFX.klick();toast(BRIEF[ib++%BRIEF.length],1)},
 ofab_kakao:d=>{if(now<d.t){toast('Der Kakao muss erst nachkochen.');return}d.t=now+25;SFX.eat();puff(d.x,d.y+1.4,d.z+.4,10,.6,1.5);gain(5);toast(pick(['Kakao! Die Flossen kribbeln.','Heiss, süss, mit Schnäuzchen aus Schaum.','Ein Güetzli dazu. Niemand hat’s gesehen.']),1)}});
kRnd=kR;}
