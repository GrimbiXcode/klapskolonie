// Ausschmücken: bunker1 (Unartigen-Amt: mittlere Halle, Westen mit Kohle und Schmutzli, Süden mit Nachsitzen und Archiv)
{
const H=ORT.bunker,A=bildAtlas(2048),BL=[];                               // BL: [name,x,y,z,ry,b,h]
const FL=[],F=(n,w,h,f)=>FL.push([n,w,h,f]),B=(n,x,y,z,ry,b,h)=>BL.push([n,x,y,z,ry,b,h]);
// ── Malhilfen ──
const re=(x,c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},kr=(x,c,a,b,q,s=q)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,q,s,0,0,TAU);x.fill()},
 tx=(x,t,a,b,g,c,m=1e4)=>{x.fillStyle=c;x.font=g+'px "Lilita One",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,a,b,m)},
 li=(x,c,w,...p)=>{x.strokeStyle=c;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()},
 pin=(x,a,b,s,c)=>{kr(x,'#22243c',a,b,s*.62,s);kr(x,'#fff',a,b+s*.2,s*.42,s*.72);for(const q of[-1,1]){kr(x,'#fff',a+q*s*.2,b-s*.5,s*.15);kr(x,'#111',a+q*s*.17,b-s*.5,s*.07)}kr(x,'#ffa21a',a,b-s*.26,s*.14,s*.09);if(c)re(x,c,a-s*.45,b-s*.1,s*.9,s*.16)};
const schild=(n,w,h,t,bg,fg,u)=>F(n,w,h,x=>{re(x,'#e9e4da',0,0,w,h);re(x,bg,6,6,w-12,h-12);tx(x,t,w/2,u?h*.38:h*.54,u?h*.42:h*.52,fg,w-28);if(u)tx(x,u,w/2,h*.76,h*.22,fg,w-28)});
const plakat=(n,a,b,bg,f)=>F(n,300,400,x=>{re(x,'#f4e6c8',0,0,300,400);re(x,bg,12,12,276,376);f(x);tx(x,a,150,48,44,'#fff6ea',260);tx(x,b,150,352,38,'#ffd23d',260)});
plakat('augen','AUGEN AUF,','SACK ZU!','#b8322f',x=>{for(const s of[-1,1]){kr(x,'#fff',150+s*48,135,38,30);kr(x,'#14101c',150+s*48,140,15)}kr(x,'#6b4526',150,252,72,66);re(x,'#6b4526',128,176,44,30);li(x,'#ffd23d',10,[118,204],[182,204])});
plakat('notiert','WER KLAPST,','WIRD NOTIERT','#2f5fa8',x=>{re(x,'#fff6ea',80,100,140,200);for(let i=0;i<8;i++)li(x,'#9a96ae',6,[98,128+i*22],[202-(i%3)*22,128+i*22]);li(x,'#ffc22e',20,[240,130],[175,280])});
plakat('unauf','BLEIB','UNAUFFÄLLIG','#3a3f66',x=>{pin(x,150,200,95);for(const s of[-1,1])re(x,'#08070d',150+s*24-20,142,40,22);li(x,'#08070d',7,[130,150],[170,150])});
F('fahnd',760,460,(x,w,h)=>{re(x,'#6b4526',0,0,w,h);re(x,'#d9a66a',14,14,w-28,h-28);tx(x,'FAHNDUNGSWAND',w/2,48,46,'#7a1f1f');
 const L=[['GUSTAV','Falscher Präsident','#e8364f'],['KUH BERTA','Surft illegal','#7a5a3a'],['GROSI KLAPS','11 000 Klapse','#ff7fb8'],['DIE MÖWE','312 Glacen','#5aa8d8'],['WM. WATSCH','1 Büroklammer','#2f5fa8'],['SANTA NR. 12','Vermisst','#d8322f'],['???','Sehr klein (Karton)','#7a4fd0'],['DU','Platz 1!','#ffc22e']];
 L.forEach(([n,d,c],i)=>{const a=34+i%4*178+(i>3?14:0),b=90+(i>>2)*180;re(x,'#fff6e0',a,b,148,160);if(i===6){re(x,'#c98f52',a+38,b+36,72,58);tx(x,'?',a+74,b+66,40,'#3a2418')}else pin(x,a+74,b+58,40,c);tx(x,n,a+74,b+116,24,'#3a2418',138);tx(x,d,a+74,b+141,17,'#7a1f1f',138);kr(x,c,a+74,b+6,8)});
 li(x,'#d8322f',3,[108,96],[286,276],[464,96],[655,276]);li(x,'#d8322f',3,[108,276],[655,96]);li(x,'#d8322f',9,[588,268],[738,268],[738,430],[588,430],[588,268])});
const uhr=(n,t,h,m,c)=>F(n,200,246,x=>{kr(x,c,100,100,99);kr(x,'#fff6ea',100,100,86);for(let i=0;i<12;i++)kr(x,'#2a3047',100+sin(i*TAU/12)*71,100-cos(i*TAU/12)*71,5);li(x,'#2a3047',11,[100,100],[100+sin(h*TAU/12)*44,100-cos(h*TAU/12)*44]);li(x,'#2a3047',7,[100,100],[100+sin(m*TAU/60)*66,100-cos(m*TAU/60)*66]);kr(x,'#e8364f',100,100,7);re(x,'#14101c',8,204,184,40);tx(x,t,100,226,28,'#ffe9b0',176)});
uhr('u1','Nordpol',11.9,54,'#d8322f');uhr('u2','Klapswil',3.2,12,'#2f7bff');uhr('u3','Güetzlizeit',4,0,'#22a86b');uhr('u4','Zu spät',12,3,'#7a4fd0');
schild('beschw',620,190,'BESCHWERDEN','#2a3047','#ffd23d','(geschlossen)');
schild('zu',460,150,'Heute zu. Gestern auch.','#fff6ea','#7a1f1f','Morgen: Betriebsausflug');
schild('nummer',256,200,'90 213','#14101c','#ff6f5f','Jetzt dran: 4');
schild('wasser',340,110,'Schmelzwasser','#2f5fa8','#fff','frisch vom Eisberg');
const bod=(n,t,c)=>F(n,420,100,x=>{re(x,c,0,0,420,100);re(x,'#14101c',8,8,404,84);tx(x,t,210,54,50,c,390)});
bod('bkohle','KOHLE','#ff9d3a');bod('bsanta','SANTAS','#ff6f7f');bod('bschwebe','SCHWEBEKAMMER','#9fd8ff');bod('bnach','NACHSITZEN','#ffe9b0');bod('bwarte','BITTE WARTEN','#c7cedd');
// Westen
F('fahrplan',360,440,x=>{re(x,'#ffd23d',0,0,360,440);re(x,'#fff6ea',12,82,336,346);tx(x,'FAHRPLAN LORE',180,44,42,'#14101c',330);
 [['Kohlenberg','sofort'],['Lücke','Anlauf!'],['Kohlenberg','nach der Lücke'],['Kurve','quietscht'],['Kohlenberg','schon wieder'],['Feierabend','nie']].forEach(([a,b],i)=>{const y=122+i*48;tx(x,a,100,y,28,'#2a3047',150);tx(x,b,260,y,26,'#b8322f',160);li(x,'#c9beb2',3,[28,y+24],[332,y+24])});tx(x,'Ohne Gewähr. Ohne Bremse.',180,410,22,'#6b4526')});
F('warn',220,200,x=>{x.fillStyle='#14101c';x.beginPath();x.moveTo(110,4);x.lineTo(218,194);x.lineTo(2,194);x.fill();x.fillStyle='#ffd23d';x.beginPath();x.moveTo(110,28);x.lineTo(198,182);x.lineTo(22,182);x.fill();for(const[a,b,q]of[[110,140,30],[82,152,20],[140,150,23],[115,108,18]])kr(x,'#14101c',a,b,q)});
schild('russ',440,130,'VORSICHT RUSS','#14101c','#ffd23d','Weisse Hemden verboten');
schild('korb',440,130,'FÖRDERKORB','#8a3b2c','#fff','Max. 1 Pinguin oder 40 Mandarinen');
schild('s1',320,110,'Sorte 1','#6b4526','#fff','für Unartige');schild('s2',320,110,'Sorte 2','#6b4526','#ffd23d','für sehr Unartige');schild('s3',320,110,'Sorte 3','#6b4526','#ff8f7f','nur für Gustav');
F('skala',200,200,x=>{kr(x,'#c98f52',100,100,99);kr(x,'#fff6ea',100,100,88);for(let i=0;i<=10;i++){const a=(i-5)*.42;li(x,'#2a3047',5,[100+sin(a)*68,100-cos(a)*68],[100+sin(a)*82,100-cos(a)*82])}tx(x,'kg Kohle',100,142,28,'#2a3047');li(x,'#d8322f',8,[100,100],[140,48]);kr(x,'#2a3047',100,100,9)});
schild('smecke',460,170,'SCHMUTZLIS ECKE','#3a2618','#ffe9b0','Finger weg. Besonders von den Nüssen.');
schild('ruten',300,100,'Ruten (Deko!)','#fff6ea','#3a2618');
schild('manda',256,100,'Mandarinen','#e8802a','#fff');
F('strick',300,230,x=>{re(x,'#c98f52',0,0,300,230);re(x,'#fff6ea',10,10,280,210);tx(x,'Trainingsplan',150,42,34,'#3a2618');['Mo: Sack','Di: Sack','Mi: Stricken','Do: Sack','Fr: Russ nachfüllen'].forEach((t,i)=>tx(x,t,150,80+i*32,26,i===2?'#b8322f':'#2a3047'))});
// Süden
F('karte',640,440,(x,w,h)=>{re(x,'#6b4526',0,0,w,h);re(x,'#bfe0ee',14,14,w-28,h-28);tx(x,'KARTE DER SCHANDTATEN',320,46,38,'#14101c');
 for(const[a,b,q,s]of[[200,240,150,110],[440,210,130,100],[360,330,170,70]])kr(x,'#fff',a,b,q,s);for(const p of[[[90,250],[260,210],[420,260],[560,200]],[[240,120],[260,210],[330,360]]])li(x,'#c9beb2',12,...p);
 [['Glace geklaut',130,180],['Kuh geschubst',300,160],['Im Brunnen gebadet',450,130],['Zu laut gerutscht',160,320],['Gustav geklapst ×40',430,240],['Schneeball ins Amt!',390,350]].forEach(([t,a,b])=>{li(x,'#d8322f',9,[a-13,b-13],[a+13,b+13]);li(x,'#d8322f',9,[a+13,b-13],[a-13,b+13]);tx(x,t,a,b+30,21,'#3a2418')})});
F('straf',220,300,x=>{re(x,'#fff6ea',0,0,220,300);li(x,'#e8364f',3,[34,0],[34,300]);for(let i=0;i<11;i++){li(x,'#a8c4e8',2,[0,36+i*24],[220,36+i*24]);tx(x,i<10?'Ich soll nicht klapsen.':'Ausser Gustav.',126,28+i*24,17,i<10?'#22306a':'#b8322f',176)}});
schild('garder',520,120,'GARDEROBE','#2a3047','#ffe9b0','Mützen ab, Ausreden auch.');
schild('esel',300,120,'Stille Ecke','#fff6ea','#7a1f1f','mit Mütze');
F('ordnung',340,420,x=>{re(x,'#f4e6c8',0,0,340,420);tx(x,'HAUSORDNUNG',170,44,40,'#7a1f1f',310);['1. Nicht klapsen.','2. Wirklich nicht.','3. Kaugummi unters Pult','    ist verboten.','4. Der Lehrer schläft.','5. Er bleibt so.','6. Siehe Regel 1.'].forEach((t,i)=>tx(x,t,170,104+i*44,27,'#3a2418',310))});
F('abc',300,220,x=>{re(x,'#c98f52',0,0,300,220);re(x,'#fff6ea',10,10,280,200);tx(x,'A wie Artig',150,55,38,'#22a86b');tx(x,'B wie Brav',150,110,38,'#2f7bff');tx(x,'K wie Kohle',150,165,38,'#b8322f')});
F('akten',640,400,(x,w,h)=>{re(x,'#3a2618',0,0,w,h);const r=rng(31),C=['#b8322f','#2f5fa8','#22865a','#c98f52','#7a4fd0','#d8d0c0'],M=['A–C','Klapse','Glacen','Kühe','Santa','Sonstiges','Gustav','M–Ö'];
 for(let z=0;z<4;z++){const y=12+z*98;re(x,'#14101c',10,y,620,82);let a=14;while(a<612){const q=20+r()*22|0,t=60+r()*20|0;if(r()<.07){a+=q;continue}re(x,C[r()*6|0],a,y+82-t,min(q,626-a)-3,t);re(x,'#fff6ea',a+4,y+92-t,q-11,16);a+=q}re(x,'#8a5a30',0,y+82,w,14);for(const q of[60,380]){re(x,'#ffd23d',q+z*40,y+80,96,17);tx(x,M[(z*2+(q>100))%8],q+48+z*40,y+89,15,'#14101c')}}});
schild('archiv',520,130,'ARCHIV','#2a3047','#ffe9b0','Bitte leise ablegen');
schild('beweis',260,100,'BEWEISE','#ffd23d','#14101c');

// nach Höhe sortiert und leicht verkleinert passt alles in den Atlas
for(const[n,w,h,f]of FL.sort((a,b)=>b[2]-a[2]))A.feld(n,round(w*.85),round(h*.85),x=>{x.scale(.85,.85);f(x,w,h)});
// ── Bausteine ──
const HOLZ='#8a5a30',DKL='#4a3020',PAP_=['#f4e6c8','#e9d9b0','#fff6ea','#d9c49a'],AKT=['#b8322f','#2f5fa8','#22865a','#c98f52','#7a4fd0'];
const bau_=y=>{const R=rng(17),
 O=(x,z,y0,w,h,d,c,s=0,r=0)=>kBox(x,y+y0,z,w,h,d,c,s,r),C=(x,z,y0,r,h,c,n=7,t=1,s=0)=>kCyl(x,y+y0,z,r,h,c,n,t,s),
 S=(x,y0,z,r,c,sy=r)=>kP(r<.1?'oct':'sph 7 5',M4(x,y+y0,z,0,0,0,r,sy,r),c),
 rohrX=(a,b,y0,z,r,c)=>kP('cyl 7 1',M4(a,y+y0,z,0,0,-PI/2,r,b-a,r),c),rohrZ=(a,b,y0,x,r,c)=>kP('cyl 7 1',M4(x,y+y0,a,PI/2,0,0,r,b-a,r),c),rohrY=(x,z,a,b,r,c)=>kP('cyl 7 1',M4(x,y+a,z,0,0,0,r,b-a,r),c),
 stapel=(x,z,y0,n,c)=>{let h=y0;for(let i=0;i<n;i++){const d=.07+R()*.05;O(x+(R()-.5)*.08,z+(R()-.5)*.08,h,.5,d,.38,i%4===3?AKT[i%5]:c||PAP_[i%4],0,(R()-.5)*.5);h+=d}return h},
 berg=(x,z)=>{kBox(x,y,z,1.3,.5,1,'#c98f52',1);stapel(x-.34,z-.2,.5,9);stapel(x+.3,z+.15,.5,6);stapel(x+.25,z-.28,.5,3)},
 lampe=(x,z,y0,c='#1f9a55')=>{C(x,z,y0,.13,.05,'#33364c');rohrY(x,z,y0+.05,y0+.5,.025,'#33364c');C(x,z,y0+.44,.22,.17,c,9,.45);S(x,y0+.45,z,.09,hdr(2.6,2,1.2))},
 stuhl=(x,z,ry,c='#33364c')=>{const u=cos(ry),v=sin(ry);rohrY(x,z,0,.45,.07,'#14101c');O(x,z,.45,.65,.1,.65,c,0,ry);O(x-v*.3,z-u*.3,.55,.65,.7,.1,c,0,ry)},
 // Büroinsel an der Wand, s: Richtung in den Raum (x)
 buero=(x,z,s)=>{kBox(x,y+.74,z,1.1,.1,2.4,HOLZ,0);kBox(x-s*.02,y,z-.85,1,.74,.6,DKL,0);kBox(x-s*.02,y,z+.95,1,.74,.2,DKL,0);FEST(x,z,1.1,2.4,.84);
  lampe(x-s*.3,z-.85,.84);stapel(x-s*.2,z+.75,.84,8);stapel(x+s*.2,z+.35,.84,3);O(x+s*.05,z-.2,.84,.42,.14,.55,'#2a2f44');O(x-s*.12,z-.2,.98,.08,.3,.46,'#f4e6c8');O(x+s*.3,z+.05,.84,.14,.2,.14,'#e2263f');C(x+s*.25,z-.7,.84,.09,.18,'#fff6ea',9);stuhl(x+s*1,z-.1,-s*PI/2);stapel(x-s*.1,z+1.55,0,10);C(x+s*.3,z-1.55,0,.25,.45,'#8f98a8',9,1.2);S(x+s*.3,.47,z-1.55,.14,'#f4e6c8')},
 schreib=(x,z,ry=0)=>{const u=cos(ry),v=sin(ry);kBox(x,y+.74,z,2.2,.1,1,HOLZ,0,ry);for(const q of[-.95,.95])O(x+u*q,z-v*q,0,.2,.74,.9,DKL,0,ry);FEST(x,z,2.2,1,.84)},
 sack=(x,z,s=1,y0=0,c='#6b5040',offen)=>{C(x,z,y0,.45*s,.6*s,c,7,1.1);C(x,z,y0+.6*s,.5*s,.28*s,c,7,.45);if(offen){kP('oct',M4(x,y+y0+.93*s,z,.4,.7,0,.26*s),'#17141f');kP('oct',M4(x+.13*s,y+y0+.86*s,z+.1,1,.2,0,.2*s),'#26222f')}else{kP('box',M4(x,y+y0+.93*s,z,0,.5,0,.24*s,.14*s,.24*s),c);O(x,z,y0+.86*s,.3*s,.06*s,.3*s,'#ffd23d',0,.8)}},
 saecke=(x,z,lang)=>{const n=floor(lang/1.05);for(let i=0;i<=n;i++){const q=z-lang/2+i*lang/n;sack(x,q,1,0,i%3?'#6b5040':'#7a5c46',i%4===1);if(i%2===0&&i<n)sack(x+.05,q+lang/n/2,.9,.75,'#5e4638')}FEST(x,z,1,lang+.9,1.2)},
 kiste=(x,z,y0,w,h,d,c=HOLZ,ry=0)=>{O(x,z,y0,w,h,d,c,0,ry);for(const q of[.08,h-.18])O(x,z,y0+q,w+.04,.1,d+.04,DKL,0,ry)},
 schaufel=(x,z,s)=>{kP('box',M4(x+s*.12,y+1.15,z,0,0,s*.1,.07,1.5,.07),HOLZ);O(x+s*.02,z,1.9,.08,.07,.32,HOLZ);O(x+s*.2,z,.1,.09,.5,.42,'#8f98a8')},
 // Aktenregal: Rückwand, Seiten, Deckel und Bild vorn. n: Blickrichtung
 regal=(x,z,len,ry,h=3.4,tief=.6)=>{const u=cos(ry),v=sin(ry),P_=(a,b)=>[x+a*u+b*v,z-a*v+b*u];kBox(x,y,z,len,h,tief,DKL,1,ry);const q=Math.round(len/3.2)||1,w=(len-.16)/q;
  for(let i=0;i<q;i++){const[a,b]=P_(-len/2+.08+w*(i+.5),tief/2+.035);B('akten',a,.2+(h-.4)/2,b,ry,w-.06,h-.4)}
  for(let i=0;i<=q;i++){const[a,b]=P_(-len/2+.08+w*i,tief/2+.02);O(a,b,0,.1,h,.08,HOLZ,0,ry)}{const[a,b]=P_(0,.04);O(a,b,h,len+.1,.12,tief+.12,HOLZ,0,ry)}
  for(let i=0;i<len/1.3;i++){const[a,b]=P_(-len/2+.6+i*1.3,0);if(R()<.7){O(a,b,h+.12,.6,.2+R()*.3,.45,R()<.5?'#c98f52':AKT[i%5],0,ry+(R()-.5)*.4)}else stapel(a,b,h+.12,5)}};

 // ═══ Mittlere Halle ═══
 // Schalter «Beschwerden (geschlossen)»
 O(7,12,0,4.8,1.1,.8,HOLZ,1);O(7,11.95,1.1,5,.1,1,'#c98f52');for(const s of[-1,1])O(7+s*2.5,12.55,0,.24,3.1,1.9,'#4a5a8a',1);O(7,12.55,3.1,5.3,.2,2,'#33364c');
 for(let i=0;i<9;i++)O(7,12.1,1.2+i*.21,4.76,.19,.08,i%2?'#8f98a8':'#a7b0c0');O(7,12.02,1.24,.5,.1,.1,'#ffd23d');for(let i=0;i<4;i++)O(5+i*1.33,11.56,.15,.9,.8,.04,'#6b4526');
 B('beschw',7,3.85,11.55,PI,3.9,1.2);B('zu',6.6,2.05,12.02,PI,2.4,.78);
 C(8.7,11.8,1.2,.2,.08,'#33364c');S(8.7,1.28,11.8,.16,'#ffd23d',.13);S(8.7,1.43,11.8,.04,'#14101c');stapel(5.3,11.9,1.2,5);
 rohrY(10.1,10.9,0,1.25,.07,'#33364c');C(10.1,10.9,0,.35,.08,'#14101c',11);O(10.1,10.9,1.2,.4,.45,.3,'#e2263f');B('nummer',10.1,1.45,10.72,PI,.36,.28);
 for(const x of[4.7,6.6,8.5]){rohrY(x,10.3,0,1,.06,'#ffd23d');C(x,10.3,0,.24,.07,'#14101c',9);S(x,1.03,10.3,.09,'#ffd23d')}rohrX(4.7,8.5,.9,10.3,.035,'#b8322f');
 // Uhrenwand
 for(const[i,n]of['u1','u2','u3','u4'].entries())B(n,-5.2-i*1.75,3.6,13.56,PI,1.3,1.6);
 // Wasserspender und Wartebank
 O(-5.1,13,0,.7,1.1,.65,'#e9e4da',1);C(-5.1,13,1.1,.28,.62,'#8fd0ff',11);C(-5.1,13,1.72,.28,.18,'#8fd0ff',11,.4);O(-5.1,12.65,.75,.2,.1,.08,'#2f7bff');for(let i=0;i<3;i++)C(-4.62,13,.02+i*.001+i*.09,.08,.11,'#fff',7,1.3);B('wasser',-5.1,2.35,13.56,PI,1.6,.52);
 O(-8.4,13,.45,3.2,.14,.7,HOLZ);for(const s of[-1,1])O(-8.4+s*1.4,13,0,.2,.45,.6,DKL);O(-8.4,13.32,.75,3.2,.6,.1,HOLZ);FEST(-8.4,13,3.2,.75,.6);S(-7.5,.72,13,.2,'#e2263f',.13);stapel(-9.4,13,.59,4);
 // Norden: Fahndungswand und zwei Schreibtische
 B('fahnd',8.2,3.2,-13.56,0,6.2,3.75);for(const x of[5,11.4]){O(x,-13.5,5.15,.5,.14,.2,'#33364c');S(x,5.1,-13.4,.1,hdr(2.6,2,1.2))}
 schreib(9.6,-12.9);lampe(8.8,-13,.84);stapel(10.3,-12.9,.84,7);O(9.5,-12.75,.84,.55,.04,.4,'#fff6ea',0,.2);O(9.9,-12.7,.88,.3,.14,.14,'#b8322f');stuhl(9.4,-11.9,PI);
 schreib(-7.6,-12.95);lampe(-8.4,-13,.84,'#b8322f');stapel(-6.9,-12.9,.84,9);stapel(-7.7,-13.1,.84,3);C(-7.5,-12.7,.84,.1,.2,'#2f7bff');stuhl(-7.7,-11.95,PI);
 B('augen',-11,3,-13.56,0,1.8,2.4);B('notiert',-4.8,3,-13.56,0,1.6,2.13);
 // Büroinseln an den Seitenwänden
 buero(-15.9,5.9,1);buero(-15.9,-6.3,1);buero(15.9,6.6,-1);buero(15.9,-6.3,-1);
 B('unauf',-16.56,2.9,6,PI/2,1.7,2.27);B('augen',-16.56,2.9,-6.3,PI/2,1.7,2.27);B('notiert',16.56,2.9,6.6,-PI/2,1.7,2.27);B('unauf',16.56,2.9,-6.3,-PI/2,1.7,2.27);
 for(const[x,z]of[[-15.7,12.6],[15.7,12.7],[15.7,-12.7],[-15.6,-12.6]])berg(x,z);berg(15.8,-9.9);
 // Rohrpost: rundum, mit Fallrohren zu den Tischen
 for(const s of[-1,1]){const X=s*16.25;for(const[a,b]of[[-13.2,-4.3],[4.3,13.2]])rohrZ(a,b,4.55,X,.13,'#c98f52');
  for(const z of s<0?[-7.6,4.6]:[-7.6,5.3]){rohrY(X,z,1.3,4.55,.13,'#c98f52');S(X,4.55,z,.2,'#ffd23d');C(X,z,1.05,.22,.3,'#8a3b2c',9);O(X-s*.05,z,.95,.5,.1,.5,'#33364c')}}
 for(const[a,b]of[[-16.25,-4.3],[4.3,16.25]]){rohrX(a,b,5.55,-13.3,.13,'#c98f52');for(const x of[a<0?-16.25:16.25])rohrY(x,-13.3,4.55,5.55,.13,'#c98f52');rohrX(a,b,4.95,13.3,.13,'#8f98a8')}
 for(const x of[-12,-8,8,12])for(const s of[-1,1])S(x,s<0?5.55:4.95,s*13.3,.19,'#ffd23d',.19);
 // Bodenlinien zu den Abteilungen
 for(const[s,c]of[[-1,'#ff9d3a'],[1,'#e2263f']]){O(s*11.6,.6*s,0,9.6,.02,.22,c);O(s*11.6,-.6*s,0,9.6,.012,.08,'#c7cedd')}
 O(0,-10.2,0,.22,.02,6.4,'#4a9fe8');O(0,10.6,0,.22,.02,5.6,'#ffc22e');

 // ═══ Westen ═══
 // Sacklager hinter dem Gleis
 saecke(-42.1,9.5,7.4);saecke(-42.1,-10,6.6);sack(-40.6,12.6,.9,0,'#6b5040',1);sack(-40.7,-7,.8);
 B('fahrplan',-42.95,2.9,-1.5,PI/2,2.5,3.05);B('russ',-42.95,3.6,9.5,PI/2,3.2,.95);B('warn',-42.95,3.2,4,PI/2,1.3,1.18);B('warn',-42.95,3.2,-13.5,PI/2,1.3,1.18);
 O(-42.4,2.1,.45,.7,.14,2.6,HOLZ);for(const s of[-1,1])O(-42.4,2.1+s*1.1,0,.6,.45,.2,DKL);FEST(-42.4,2.1,.7,2.6,.6);stapel(-42.4,2.8,.59,2);
 // Schaufelwand
 O(-42.9,-29,1.5,.12,.14,4,HOLZ);for(let i=0;i<4;i++)schaufel(-42.65,-30.5+i,-1);
 // Förderkorb in der Ecke
 {const a=-40.6,b=-37.2;O(a,b,0,3,.18,3,'#33364c',1);for(const s of[-1,1])for(const t of[-1,1]){rohrY(a+s*1.45,b+t*1.45,0,UH,.1,'#6b4526')}
  for(const h of[1.1,3.4]){for(const s of[-1,1])O(a+s*1.45,b,h,.1,.12,2.9,'#ffd23d');O(a,b-1.45,h,2.9,.12,.1,'#ffd23d')}O(a,b+1.45,3.4,2.9,.12,.1,'#ffd23d');O(a,b,3.52,3.1,.14,3.1,'#8a3b2c');
  for(let i=1;i<6;i++){rohrY(a-1.45,b-1.45+i*.483,.18,3.4,.04,'#8f98a8');rohrY(a-1.45+i*.483,b-1.45,.18,3.4,.04,'#8f98a8')}rohrY(a,b,3.66,UH,.06,'#14101c');C(a,b,8.6,.7,.2,'#c98f52',9);
  kiste(a-.6,b-.6,.18,1,.8,1);for(let i=0;i<5;i++)kP('oct',M4(a-.8+R()*.45,y+1.02,b-.8+R()*.45,R()*3,R()*3,0,.22),'#17141f');FEST(a,b,3,3,3.4);B('korb',a,4.15,b+1.6,0,3,.9)}
 // Kohlebunker nach Sorten
 for(const[i,x]of[-33,-28.5,-24].entries()){const w=4;O(x,-39.6,0,w,1.8,.3,HOLZ);for(const s of[-1,1])O(x+s*w/2,-38.3,0,.24,1.4,2.4,HOLZ,1);O(x,-37.2,0,w,.6,.2,DKL);FEST(x,-38.4,w,2.6,1);
  C(x,-38.6,0,1.7,[1.1,.85,.6][i],'#1d1a26',11,.3);for(let j=0;j<22;j++){const a=R()*TAU,q=sqrt(R())*1.5;kP('oct',M4(x+cos(a)*q,y+.1+(1.5-q)*[.7,.55,.4][i]*R()+.1,-38.5+sin(a)*q*.7,R()*3,R()*3,0,.22+R()*.2),R()<.3?'#3a3545':'#17141f')}B('s'+(i+1),x,2.6,-39.95,0,2.4,.82)}
 sack(-19.2,-38.8,1,0,'#6b5040',1);sack(-18.4,-37.6);sack(-20.4,-39,.8);
 // Waage an der Ostwand
 {O(-18.4,-11,0,1.5,.22,1.7,'#8f98a8',1);O(-18.4,-11,.22,1.3,.05,1.5,'#33364c');O(-17.7,-11,0,.24,2.4,.3,'#8a3b2c',1);C(-17.7,-11,2.4,.12,.2,'#ffd23d',9);O(-17.55,-11,2.1,.12,1.2,1.2,'#8a3b2c');B('skala',-17.68,2.7,-11,-PI/2,1.1,1.1);sack(-18.4,-12.55,.8);for(let i=0;i<3;i++)C(-17.8,-9.6+i*.4,0,.18,.25+i*.1,'#4a4658',9,.8)}
 // Werkzeug und Säcke an der Ostwand
 O(-17.5,-6.3,1.5,.12,.14,3,HOLZ);for(let i=0;i<3;i++)schaufel(-17.75,-7.2+i*.9,1);B('warn',-17.45,3.2,-6.3,-PI/2,1.2,1.1);
 saecke(-18,6.8,4.2);B('russ',-17.45,3.2,7,-PI/2,3,.89);saecke(-18,-25,5.2);kiste(-18,-20.6,0,1,.8,1.2);kiste(-18,-20.6,.8,.8,.6,.8);FEST(-18,-20.6,1,1.2,1.4);
 // Schmutzlis Ecke
 B('smecke',-42.95,3.8,22.5,PI/2,4,1.48);B('strick',-42.95,2,26.6,PI/2,1.7,1.3);B('ruten',-42.95,2.45,17,PI/2,1.5,.5);
 C(-41.8,17,0,.55,.9,HOLZ,11,1.1,1);for(const h of[.15,.7])C(-41.8,17,h,.6,.08,'#33364c',11,1.04);for(let i=0;i<14;i++){const a=i*2.4,q=.1+(i%4)*.09;kP('cyl 7 1',M4(-41.8+cos(a)*q,y+.6,17+sin(a)*q,sin(a)*q*.9,0,-cos(a)*q*.9,.025,1.2+R()*.4,.025),i%2?'#a9733f':'#6b4526')}
 // Gestell für den Sandsack
 rohrY(-42.5,21,0,3.7,.12,'#33364c');rohrX(-42.5,-40.6,3.6,21,.1,'#33364c');C(-42.5,21,0,.5,.15,'#14101c',11);FEST(-42.5,21,.5,.5,3.6);C(-40.8,21,0,1.1,.035,'#8a3b2c',15);
 kiste(-41.9,24.2,0,1.4,.55,1.6);FEST(-41.9,24.2,1.4,1.6,.55);for(let i=0;i<14;i++)S(-42.35+(i%3)*.42+R()*.08,.62+(i>8?.22:0),23.6+(i%5)*.3,.19,'#ff9d1a',.16);for(let i=0;i<3;i++)O(-42.3+i*.42,23.6+(i%2)*.9,.8,.12,.04,.07,'#2f8a3a');B('manda',-41.17,.32,24.2,PI/2,1.3,.5);
 sack(-42.2,26.2,1,0,'#a9835a');for(let i=0;i<9;i++)S(-42.3+R()*.3,.95+R()*.08,26.05+R()*.3,.09,'#8a5a30');sack(-42.3,27.3,.8,0,'#a9835a');for(let i=0;i<10;i++)S(-41.4+R()*.7,.08,26.4+R()*1.2,.08,i%3?'#8a5a30':'#c98f52');
 // Sessel mit Strickzeug
 O(-41.8,29.4,0,1.4,.55,1.5,'#7a3a3a');O(-42.35,29.4,.55,.35,1.2,1.5,'#7a3a3a');for(const s of[-1,1])O(-41.8,29.4+s*.68,.55,1.4,.35,.25,'#8a4646');FEST(-41.9,29.4,1.4,1.6,.9);S(-41.6,.72,29.5,.22,'#22a86b');for(const s of[-1,1])kP('cyl 7 1',M4(-41.6,y+.7,29.5,s*.7,0,-.6,.02,.8,.02),'#e9e4da');O(-41.5,29.2,.56,.6,.05,.35,'#22a86b',0,.4);
 // Schlitten und Vorräte an der Südwand
 for(let i=0;i<3;i++){const x=-33+i*1.6;sack(x,39,1,0,'#6b5040',i===1)}sack(-32.2,38.9,.9,.75);FEST(-31.4,39,4.2,1,1.1);
 {const a=-24.5,b=38.3;for(const s of[-1,1]){rohrX(a-1.5,a+1.5,.08,b+s*.55,.07,'#ffd23d');for(const q of[-1,1])rohrY(a+q,b+s*.55,.1,.6,.05,'#8a3b2c')}O(a,b,.6,2.8,.16,1.3,'#b8322f');O(a-1.3,b,.76,.16,.8,1.3,'#b8322f');kiste(a+.4,b,.76,.9,.6,.8,'#c98f52');FEST(a,b,3,1.3,1.2);B('warn',a,3,39.95,PI,1.3,1.18)}
 kiste(-19.6,39,0,1.4,1,1.2);kiste(-19.6,39,1,1,.8,.9);kiste(-18.2,39.1,0,1,.8,1);FEST(-19.3,39,2.8,1.2,1.4);

 // ═══ Süden: Nachsitzen ═══
 // Garderobe
 O(-10,14.52,1.4,10.6,.5,.12,HOLZ);O(-10,14.75,2.35,10.6,.08,.55,HOLZ);B('garder',-10,3.7,14.45,0,3.9,.9);
 for(let i=0;i<9;i++){const x=-14.6+i*1.15;O(x,14.66,1.72,.08,.08,.16,'#ffd23d');if(i%3!==2){const c=['#e2263f','#2f7bff','#22a86b','#ffc22e','#7a4fd0','#ff6fae'][i%6];O(x,14.72,.75,.62,1,.22,c);for(const s of[-1,1])O(x+s*.36,14.72,.95,.14,.75,.18,c,0);S(x,2.54,14.75,.2,c,.17);S(x,2.74,14.75,.07,'#fff')}else rohrZ(14.6,14.75,1.7,x,.14,'#e9e4da')}
 O(-10,14.85,.38,10.4,.1,.5,HOLZ);for(let i=0;i<4;i++)O(-15+i*3.33,14.85,0,.14,.38,.45,DKL);for(let i=0;i<7;i++)O(-14.4+i*1.4+R()*.3,14.85,0,.3,.22,.42,i%2?'#4a3020':'#14101c',0,(R()-.5)*.6);FEST(-10,14.75,10.6,.6,.5);
 // Westwand: Karte, Strafaufgaben, Stille Ecke
 B('karte',-16.56,3,23,PI/2,5.4,3.71);
 kBox(-15.95,y,19,1,.74,2,HOLZ,1);for(const[i,n]of[[0,14],[1,22],[2,9]])stapel(-15.95,18.4+i*.6,.74,n);for(let i=0;i<4;i++)B('straf',-16.56,2.5+(i%2)*.15,17.5+i*.95,PI/2,.75,1.02);
 kBox(-15.95,y,26.4,.9,1.6,1.2,DKL,1);for(const h of[.5,1.05])for(let i=0;i<5;i++)O(-15.48,25.95+i*.22,h,.1,.42,.16,AKT[(i+(h>1))%5]);S(-15.95,1.95,26.4,.34,'#4a9fe8');for(const[a,b,c]of[[.2,.1,.18],[-.1,-.22,.16]])S(-15.95+a+.08,2+b,26.4+c,.16,'#22a86b',.12);
 C(-15.7,28.7,0,.34,.55,HOLZ,9,.85);C(-15.7,28.7,.55,.36,1,'#f4e6c8',11,0);for(const[h,c]of[[.72,'#b8322f'],[1.05,'#2f7bff']])C(-15.7,28.7,h,.36*(1.02-(h-.55)),.1,c,11,.9);B('esel',-16.56,2.6,28.6,PI/2,1.6,.64);
 // Lehrerpult
 schreib(-12.2,28.8);lampe(-13,28.9,.84);stapel(-11.4,28.8,.84,6);S(-12.5,.96,28.6,.13,'#e2263f');O(-12.5,28.6,1.07,.04,.08,.04,DKL);C(-11.9,28.9,.84,.18,.1,'#c7cedd',11);S(-11.9,1.08,28.9,.16,'#ffd23d');O(-12.1,28.5,.84,.5,.04,.35,'#fff6ea',0,-.2);stuhl(-13.6,28.7,PI/2,'#7a3a3a');
 // Trennwand, Schulseite
 B('ordnung',-.24,2.7,22.5,-PI/2,2.2,2.72);B('abc',-.24,2.6,27.5,-PI/2,2.4,1.76);O(-.5,22.5,.9,.6,.1,2.4,HOLZ);for(let i=0;i<8;i++)O(-.45,21.6+i*.2,1,.35,.3+R()*.15,.14,AKT[i%5]);O(-.45,23.5,1,.3,.3,.4,'#c98f52');
 // Hinter dem Gleis: ausgemusterte Bänke
 for(const[x,h]of[[-13,0],[-10.6,0],[-12,.9],[-3,0]]){O(x,38.8,h+.75,1.9,.12,.9,'#c98f52',0,h?.25:0);for(const s of[-1,1])O(x+s*.75,38.8,h,.12,.75,.7,DKL,0,h?.25:0)}FEST(-11.8,38.8,4.4,1,1.2);FEST(-3,38.8,2,1,.9);
 kiste(-7,39.1,0,1.6,1,1.2,'#c98f52');for(let i=0;i<4;i++)S(-7.5+i*.33,1.2,39.1,.22,['#e2263f','#2f7bff','#22a86b','#ffc22e'][i]);FEST(-7,39.1,1.6,1.2,1);B('karte',-6,3.2,39.95,PI,3.4,2.34);

 // ═══ Süden: Archiv ═══
 regal(.52,25,10.4,PI/2,3.3,.6);regal(16.3,22.6,11.6,-PI/2,3.6,.55);regal(9.6,14.72,9.6,0,3.4,.6);regal(4,39.5,6,PI,3,.8);regal(11.8,39.5,8,PI,3,.8);
 B('archiv',9.6,4.3,14.5,0,3.8,.95);
 // Leiter am Ostregal
 for(const s of[-1,1])kP('box',M4(15.7,y+1.85,21.5+s*.35,0,0,-.11,.1,3.75,.1),'#c98f52');for(let i=0;i<10;i++){const h=.3+i*.36;O(15.91-(h)*.11,21.5,h,.1,.07,.66,HOLZ)}
 // Lesetisch
 kBox(8,y+.74,30.4,3.4,.1,1.3,HOLZ,0);for(const s of[-1,1])O(8+s*1.5,30.4,0,.18,.74,1.1,DKL);FEST(8,30.4,3.4,1.3,.84);O(8,30.4,.84,1.2,.03,.9,'#22865a');lampe(9.3,30.6,.84);O(7.75,30.4,.87,.42,.05,.56,'#fff6ea',0,.15);O(8.2,30.4,.87,.42,.05,.56,'#f4e6c8',0,-.15);stapel(6.7,30.6,.84,8);C(8.7,30.2,.84,.12,.16,'#ffd23d');stuhl(7.3,29.3,0);stuhl(8.9,29.35,.2);
 // Karteikästen
 kBox(13.6,y,30.9,2.6,1.3,.8,HOLZ,1);for(let i=0;i<5;i++)for(let j=0;j<3;j++){const x=12.6+i*.5,h=.15+j*.38;O(x,30.48,h,.44,.32,.06,'#c98f52');O(x,30.44,h+.18,.2,.08,.04,'#fff6ea')}for(let i=0;i<14;i++)O(12.75+i*.09,30.9,1.3,.03,.25,.4,PAP_[i%4]);O(14.6,30.9,1.3,.5,.3,.5,DKL);
 // Beweiskisten
 for(const[x,z,y0,w,r]of[[2.6,30.8,0,1.4,.1],[2.6,30.8,.9,1,-.2],[1.2,31.2,0,1,0],[3.9,31.4,0,.9,.4],[15.4,30.9,0,1.3,0],[15.4,30.9,.9,.9,.3]]){kiste(x,z,y0,w,.9,w,'#c98f52',r);if(!y0)FEST(x,z,w,w,.9)}B('beweis',2.62,.5,30.04,PI+.1,1,.38);B('beweis',15.4,.5,30.21,PI,1,.38);
 S(3.9,1.12,31.4,.25,'#fff');O(2.55,30.75,1.8,.7,.12,.12,'#e8a040',0,.5);
};
// Unsichtbarer fester Klotz für zusammengesetzte Möbel
let Y0=0;const FEST=(x,z,w,d,h)=>{if(kS)return;const[X,Z]=kW(x,z);kSol({t:0,x:X,z:Z,hx:w/2,hz:d/2,y0:fr.y+Y0,y1:fr.y+Y0+h,c:cos(fr.w),s:sin(fr.w),th:false})};
raum(H,0,y=>{Y0=y;BL.length=0;bau_(y)});
for(const[n,x,y,z,ry,b,h]of BL)A.bild(H,0,n,x,y,z,ry,b,h);
for(const[n,x,z,ry,b]of[['bkohle',-13.6,0,PI/2,2.8],['bsanta',13.6,0,-PI/2,2.8],['bschwebe',0,-11.6,0,3],['bnach',0,11.9,PI,3],['bwarte',7,9.95+.0,PI,2.2]])A.boden(H,0,n,x,z,ry,b,b*.24);
A.fertig();

// ── Bewegliches ──
const teil=l=>{const m=mesh(merge(l),FAB);m.castShadow=false;return m};
// Sekundenzeiger der Uhr «Zu spät» (läuft rückwärts)
const zeig=raumDing(H,0,teil([[RBX(.04,.62,.02),'#e8364f',M4(0,.22,0)]]),-10.45,3.75,13.5,PI);
// Rohrpost: eine Kapsel saust aussen herum
const kaps=raumDing(H,0,teil([[cyl(.19,.19,.5,9),'#e2263f',M4(0,0,0,0,0,PI/2)],[cyl(.2,.2,.1,9),'#ffd23d',M4(0,0,0,0,0,PI/2)]]),-10,5.55,-13.3,0);
// Sandsack
const sck=raumDing(H,0,teil([[cyl(.015,.015,.9,6),'#c7cedd',M4(0,-.45,0)],[cyl(.45,.45,1.6,13),'#8a3b2c',M4(0,-1.7,0)],[cyl(.3,.45,.2,13),'#6b4526',M4(0,-.8,0)],[cyl(.47,.47,.12,13),'#ffd23d',M4(0,-1.5,0)]]),-40.8,3.6,21);
let wack=-9,esel=-9;
raumLeben(H,0,()=>{zeig.rotation.z=floor(now)*TAU/60;const k=(now*.11)%2,on=k<1;kaps.visible=on;if(on){const q=lerp(-16,16,k);kaps.position.x=UX+(q<0?min(q,-4.6):max(q,4.6));kaps.visible=abs(q)>4.6}
 const d=now-wack,a=d<4?exp(-d*1.1)*sin(d*6)*.7:sin(now*1.3)*.03;sck.rotation.z=a;sck.rotation.x=a*.3});

// ── Aktionen ──
ortDing(H,'obu1_schalter',7,10.9,0);ortDing(H,'obu1_waage',-19.2,-11,0);ortDing(H,'obu1_sack',-39.9,21,0);ortDing(H,'obu1_esel',-14.8,28.4,0);
Object.assign(LBT,{obu1_schalter:'Beschweren',obu1_waage:'Wiegen',obu1_sack:'Sack boxen',obu1_esel:'Mütze aufsetzen'});
const spr=(l,k)=>l[(S.s[k]|0)%l.length],zaehl=k=>{const n=S.s[k]|0;inc(k);return n};
Object.assign(DTU,{
 obu1_schalter:d=>{const n=zaehl('obu1_b');SFX.klopf();puff(d.x,d.y+1.4,d.z+.8,6,1,.6);toast(['Ding! Der Schalter bleibt zu.','Du ziehst Nummer 90 213. Jetzt dran: 4.','Beschwerde eingereicht. In den Kamin.','Eine Stimme: «Wir haben Mittag. Seit 1987.»'][n%4],1);if(!n)gain(5)},
 obu1_waage:d=>{const n=zaehl('obu1_w');SFX.klick();shake=max(shake,.1);toast(['47 kg. Davon 46 Frechheit.','Die Waage seufzt.','Ein Pinguin = 3 Säcke Kohle. Amtlich.','Bitte einzeln wiegen. Auch das schlechte Gewissen.'][n%4],1);if(!n)gain(5)},
 obu1_sack:d=>{const n=zaehl('obu1_s');wack=now;SFX.slap();puff(d.x-.8,d.y+2,d.z,10,2,1.5);toast(['Klatsch! Schmutzli wäre stolz.','Russ rieselt. Sehr viel Russ.','Der Sack klapst nicht zurück. Noch nicht.'][n%3],1);if(!n)gain(5)},
 obu1_esel:d=>{const n=zaehl('obu1_e');if(now-esel<1)return;esel=now;SFX.pling();confetti(d.x,d.y+1.6,d.z,20,2);toast(['Die Mütze passt. Leider.','I-ah! … Das warst du.','Du fühlst dich sofort unartiger.'][n%3],1);if(!n)gain(5)}});
}
