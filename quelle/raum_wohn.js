// ═════════ Wohnhäuser und Villen: neun Bewohner-Themen und fünf Villen mit eigenem Charakter ═════════
{
const A=bildAtlas(2048);
// ── Malen ──
let x_;const re=(c,a,b,w,h)=>{x_.fillStyle=c;x_.fillRect(a,b,w,h)},kr=(c,a,b,q,s=q,w=0)=>{x_.fillStyle=c;x_.beginPath();x_.ellipse(a,b,q,s,w,0,TAU);x_.fill()},
 li=(c,w,...p)=>{x_.strokeStyle=c;x_.lineWidth=w;x_.lineCap='round';x_.lineJoin='round';x_.beginPath();p.forEach(([a,b],i)=>i?x_.lineTo(a,b):x_.moveTo(a,b));x_.stroke()},
 fl=(c,...p)=>{x_.fillStyle=c;x_.beginPath();p.forEach(([a,b],i)=>i?x_.lineTo(a,b):x_.moveTo(a,b));x_.fill()},
 tx=(t,a,b,g,c,m=1e4)=>{x_.fillStyle=c;x_.font=g+'px "Lilita One",sans-serif';x_.textAlign='center';x_.textBaseline='middle';x_.fillText(t,a,b,m)},
 pin=(a,b,s,c)=>{kr('#22243c',a,b,s*.62,s);kr('#fff',a,b+s*.22,s*.42,s*.7);for(const q of[-1,1]){kr('#fff',a+q*s*.2,b-s*.5,s*.15);kr('#111',a+q*s*.18,b-s*.5,s*.07)}fl('#ffa21a',[a-s*.14,b-s*.36],[a+s*.14,b-s*.36],[a,b-s*.1]);if(c)fl(c,[a-s*.4,b-s*.75],[a+s*.4,b-s*.75],[a,b-s*1.35])},
 F=(n,w,h,fn)=>A.feld(n,w,h,(x,w,h)=>{x_=x;fn(w,h)}),
 F2=(n,w,h,fn)=>F(n,w,h,(w,h)=>{const r=rng(n.length*977+n.charCodeAt(0)*31+n.charCodeAt(n.length-1));fn(w,h,(a,b)=>a+r()*(b-a),l=>l[floor(r()*l.length)])});
// Plakat 200×150: Rahmen, Grund, Titel oben, Zeile unten, Motiv
const PL=(n,bg,t,u,fc,motiv,rahm='#6b4526')=>F2(n,200,150,(w,h,R,W)=>{re(rahm,0,0,w,h);re(bg,8,8,w-16,h-16);motiv(w,h,R,W);if(t)tx(t,w/2,27,22,fc,w-26);if(u)tx(u,w/2,h-24,17,fc,w-26)});
// Teppiche 192×192 und Vorhänge 48×192 je Thema (0–8 Wohnhäuser, 9–13 Villen)
const TF=[['#7a4fd0','#ffd23d'],['#5a8f3a','#ff9ecb'],['#2f5fa8','#fff6ea'],['#8a2f4a','#e8b02a'],['#1c2450','#ffd23d'],['#e8862a','#4ac8e8'],['#3f7a3a','#c9a96e'],['#d9a060','#2f7d5b'],['#2a2f45','#7dff5a'],
 ['#2f7d5b','#d8322f'],['#4a4654','#fff6ea'],['#8a5a30','#4ac8e8'],['#8a1f3a','#ffd23d'],['#c8e8f8','#d8322f']];
const teppich=(k,motiv)=>F2('tp'+k,192,192,(w,h,R,W)=>{const[a,b]=TF[k];re(b,0,0,w,h);re(a,8,8,w-16,h-16);x_.strokeStyle=b;x_.lineWidth=5;x_.strokeRect(18,18,w-36,h-36);for(let i=6;i<w;i+=14){re(a,i,0,6,7);re(a,i,h-7,6,7)}motiv(w,h,R,W,a,b)});
teppich(0,(w,h,R,W,a,b)=>{kr('#1c1a24',96,96,58);for(const r of[46,36])li('#3a3848',3,...Array.from({length:33},(_,i)=>[96+cos(i*TAU/32)*r,96+sin(i*TAU/32)*r]));kr(b,96,96,20);kr('#1c1a24',96,96,4);for(const[x,y]of[[45,45],[147,147]]){kr(b,x,y,9,7);li(b,4,[x+8,y],[x+8,y-24],[x+18,y-18])}});
teppich(1,(w,h,R,W)=>{for(const[x,y]of[[96,96],[55,55],[137,55],[55,137],[137,137]]){const s=x===96?26:14,c=W(['#ff7fb8','#fff6ea','#ffc22e','#e8364f']);for(let i=0;i<6;i++)kr(c,x+cos(i*1.047)*s,y+sin(i*1.047)*s,s*.7);kr('#5b3a28',x,y,s*.6)}});
teppich(2,(w,h,R,W,a,b)=>{for(let j=0;j<4;j++)li('#8fd8ff',4,...Array.from({length:13},(_,i)=>[30+i*11,48+j*34+(i%2)*9]));for(const[x,y]of[[70,75],[125,120]]){kr('#ff9a7a',x,y,20,11);fl('#ff9a7a',[x+16,y],[x+32,y-11],[x+32,y+11]);kr('#111',x-10,y-3,3)}});
teppich(3,(w,h,R,W,a,b)=>{for(const s of[64,44,24])fl(s===44?a:b,[96,96-s],[96+s,96],[96,96+s],[96-s,96]);for(const[x,y]of[[42,42],[150,42],[42,150],[150,150]])kr(b,x,y,10)});
teppich(4,(w,h,R,W,a,b)=>{for(let i=0;i<40;i++)kr('#fff',R(24,168),R(24,168),R(1,3));kr(b,96,96,22);for(const[r,c,q]of[[36,'#8fd8ff',1.2],[52,'#ff7a5a',3.6],[68,'#c9b6ff',5.3]]){li('#5a6ab0',2,...Array.from({length:33},(_,i)=>[96+cos(i*TAU/32)*r,96+sin(i*TAU/32)*r]));kr(c,96+cos(q)*r,96+sin(q)*r,8)}});
teppich(5,(w,h,R)=>{re('#6cae46',12,12,168,168);li('#6d6679',24,[42,42],[150,42],[150,150],[42,150],[42,42]);li('#6d6679',20,[96,42],[96,150]);x_.setLineDash([8,8]);li('#fff',2,[42,42],[150,42],[150,150],[42,150],[42,42]);x_.setLineDash([]);for(const[x,y,c]of[[68,70,'#e8364f'],[124,110,'#2f5fa8']]){re(c,x-13,y-8,26,22);fl('#fff6ea',[x-17,y-8],[x+17,y-8],[x,y-24])}kr('#4ac8e8',124,70,15,11)});
teppich(6,(w,h,R)=>{li('#6b4526',16,...Array.from({length:33},(_,i)=>[96+cos(i*TAU/32)*62,96+sin(i*TAU/32)*48]));for(const d of[-6,6])li('#c7cedd',3,...Array.from({length:33},(_,i)=>[96+cos(i*TAU/32)*(62+d),96+sin(i*TAU/32)*(48+d)]));tx('TUUUT',96,96,28,'#fff6ea')});
teppich(7,(w,h,R,W,a,b)=>{for(let j=0;j<4;j++)li(j%2?'#b85a36':b,8,...Array.from({length:12},(_,i)=>[22+i*13.5,42+j*36+(i%2)*14]))});
teppich(8,(w,h,R,W,a,b)=>{for(let i=30;i<170;i+=20)li('#3a4060',2,[i,22],[i,170]);tx('LOS!',96,96,52,b);tx('noch 1000',96,140,20,'#fff')});
teppich(9,(w,h,R,W,a,b)=>{for(let i=0;i<10;i++){const q=i*TAU/10,x=96+cos(q)*56,y=96+sin(q)*56;fl(b,[x-11,y],[x+11,y],[x,y-24]);kr('#f2c09a',x,y+3,8);kr('#fff',x,y+12,9,7)}tx('ZWERGE',96,96,23,'#fff6ea')});
teppich(10,(w,h,R,W)=>{for(let i=0;i<14;i++){x_.globalAlpha=.9;(i%2?kr(W(['#e8364f','#ffc22e','#2f5fa8','#fff6ea']),R(40,150),R(40,150),R(8,24)):re(W(['#e8364f','#ffc22e','#2f5fa8','#22222a']),R(30,140),R(30,140),R(10,40),R(10,30)))}x_.globalAlpha=1});
teppich(11,(w,h,R,W,a,b)=>{re('#2f5fa8',14,14,164,164);for(let i=20;i<180;i+=16){li('#5a8fd0',1,[i,16],[i,176]);li('#5a8fd0',1,[16,i],[176,i])}li('#fff',3,[40,130],[70,60],[120,60],[150,130],[40,130]);for(const x of[55,135])li('#fff',3,...Array.from({length:17},(_,i)=>[x+cos(i*TAU/16)*18,130+sin(i*TAU/16)*18]));tx('v. 37',96,100,20,'#fff')});
teppich(12,(w,h,R,W,a,b)=>{for(let i=0;i<16;i++){const q=i*TAU/16;fl(i%2?b:'#c9a96e',[96+cos(q-.15)*22,96+sin(q-.15)*22],[96+cos(q)*72,96+sin(q)*72],[96+cos(q+.15)*22,96+sin(q+.15)*22])}kr(b,96,96,25);tx('LA',96,97,24,a)});
teppich(13,(w,h,R)=>{for(const x of[60,132])li('#8fb8d8',7,[x,20],[x-18,70],[x+14,120],[x-6,172]);for(let i=0;i<5;i++){const x=i%2?120:72,y=40+i*30;li('#d8322f',5,[x,y-10],[x,y+10]);fl(i%2?'#d8322f':'#2f5fa8',[x,y-10],[x+20,y-5],[x,y])}tx('ZIEL',96,176,20,'#d8322f')});
for(let k=0;k<14;k++)F2('vh'+k,48,192,(w,h,R,W)=>{const[a,b]=TF[k];re(a,0,4,w,h-6);for(let i=6;i<w;i+=12)re('rgba(0,0,0,.18)',i,6,5,h-8);for(let j=26;j<h-20;j+=34){if(k===4)kr(b,24,j,4);else if(k===9)fl(b,[16,j+6],[32,j+6],[24,j-10]);else if(k===2){kr(b,22,j,9,5);fl(b,[29,j],[38,j-6],[38,j+6])}else kr(b,24,j,6,k%2?6:9)}re(b,0,110,w,9);re('#6b4526',0,0,w,7);x_.clearRect(0,h-3,w,3)});
// ── Schrankfronten 192×192 (Inhalt der Regale) ──
const rg=(k,holz,motiv)=>F2('rg'+k,192,192,(w,h,R,W)=>{re(holz,0,0,w,h);for(let j=0;j<3;j++){re('#2e2018',7,8+j*62,w-14,52);motiv(j,8+j*62+52,R,W);re('#c98f52',4,60+j*62,w-8,6)}});
const bunt=['#e8364f','#ffb81c','#2f5fa8','#22a86b','#fff6ea','#ff7a1a','#8a5bc0'];
rg(0,'#4a2a5a',(j,b,R,W)=>{if(j===1){for(let i=0;i<4;i++){kr('#111',32+i*43,b-24,21);kr(bunt[i],32+i*43,b-24,8)}}else for(let x=10;x<180;x+=7)re(W(bunt),x,b-R(34,46),6,46)});
rg(1,'#8a5a30',(j,b,R,W)=>{for(let i=0;i<4;i++){const x=30+i*44;fl('#b85a36',[x-14,b-20],[x+14,b-20],[x+10,b],[x-10,b]);for(let k=0;k<6;k++)kr(W(['#3f8f3a','#5aa84a','#2f7a35']),x+R(-12,12),b-28-R(0,14),7,10,R(-1,1));if(j!==1&&i%2)kr(W(['#e8364f','#ffc22e','#ff7fb8']),x,b-40,6)}});
rg(2,'#4a5a6a',(j,b,R,W)=>{if(j===0)for(let i=0;i<7;i++){const x=22+i*25,c=W(bunt);li('#c7cedd',2,[x,b-48],[x,b-28]);kr(c,x,b-20,7,12);li('#c7cedd',2,[x,b-10],[x+5,b-3])}else if(j===1)for(let i=0;i<4;i++){re('#c7cedd',12+i*44,b-32,36,32);re(bunt[i],12+i*44,b-25,36,16);tx(['Wurm','Köder','Käse','Nix'][i],30+i*44,b-17,11,'#222')}else for(let i=0;i<3;i++){kr('#e8d0a0',40+i*56,b-16,22,16);li('#a8842a',3,[20+i*56,b-16],[60+i*56,b-16])}});
rg(3,'#5b3a28',(j,b,R,W)=>{for(let x=9;x<180;){const w=R(6,13),h=R(28,46);re(W(['#8a2f4a','#2f5fa8','#2f7d5b','#c9a96e','#6b4526','#b8322f','#e8d8b0']),x,b-h,w,h);re('#e8b02a',x+1,b-h+7,w-2,3);x+=w+1}});
rg(4,'#2a3060',(j,b,R,W)=>{if(j===0){for(let i=0;i<4;i++){kr(W(['#ff7a5a','#8fd8ff','#c9b6ff','#ffd23d']),32+i*43,b-18,15);li('#fff6ea',2,[12+i*43,b-14],[52+i*43,b-22])}}else for(let x=10;x<180;x+=16){re('#e8dcc0',x,b-R(30,44),11,44);re('#b8322f',x,b-22,11,7)}});
rg(5,'#4a7bd8',(j,b,R,W)=>{for(let i=0;i<5;i++){const x=28+i*34,c=W(bunt);[()=>{re(c,x-13,b-22,26,22);re(W(bunt),x-7,b-36,14,14)},()=>kr(c,x,b-15,15),()=>pin(x,b-19,18),()=>{kr('#c98f52',x,b-13,12,13);kr('#c98f52',x,b-32,10);kr('#111',x-4,b-34,2);kr('#111',x+4,b-34,2)},()=>{fl(c,[x-14,b],[x,b-38],[x+14,b])}][floor(R(0,5))]()}});
rg(6,'#3f5a3a',(j,b,R,W)=>{li('#c7cedd',2,[9,b-2],[183,b-2]);for(let i=0;i<3;i++){const x=12+i*59,c=W(['#e8364f','#2f5fa8','#2f7d5b','#e8b02a','#22222a']);re(c,x,b-26,44,18);re(c,x+28,b-40,18,16);re('#bfe6f5',x+32,b-36,10,8);re('#22222a',x+6,b-35,7,10);for(let k=0;k<4;k++)kr('#111',x+7+k*11,b-7,5)}});
rg(7,'#b85a36',(j,b,R,W)=>{for(let i=0;i<5;i++){const x=28+i*34,h=R(18,34);fl(W(['#e8862a','#2f5fa8','#fff6ea']),[x-12,b-14],[x+12,b-14],[x+9,b],[x-9,b]);if(R(0,1)<.5)kr('#4a9a3e',x,b-14-h/2,8,h/2);else kr('#5aa84a',x,b-26,13);for(let k=0;k<8;k++)kr('#fff',x+R(-7,7),b-16-R(0,h-6),1);if(i%2)kr('#ff5fa2',x,b-15-h,5)}});
rg(8,'#22222a',(j,b,R,W)=>{if(j<2)for(let i=0;i<4;i++){const x=28+i*45,s=8+i*3+j*2,c=W(bunt);re('#c7cedd',x-14,b-s-3,28,6);for(const q of[-1,1])re(c,x+q*15-6,b-s*2,12,s*2)}else for(let i=0;i<5;i++){re(W(bunt),18+i*35,b-34,20,34);re('#fff',23+i*35,b-42,10,8)}});
rg(9,'#2f7d5b',(j,b,R,W)=>{for(let i=0;i<6;i++){const x=24+i*29;fl(W(['#2f5fa8','#2f7d5b','#e8862a']),[x-12,b],[x+12,b],[x,b-26]);kr('#f2c09a',x,b-24,8);kr('#fff',x,b-17,7,6);fl('#d8322f',[x-10,b-28],[x+10,b-28],[x+R(-5,5),b-48])}});
rg(10,'#e8e4ea',(j,b,R,W)=>{for(let i=0;i<4;i++){const x=30+i*44;re('#c9c2cc',x-12,b-8,24,8);[()=>kr(W(bunt),x,b-24,9,18,R(-.5,.5)),()=>fl(W(bunt),[x-14,b-8],[x,b-44],[x+14,b-8]),()=>{kr('#fff',x,b-18,10);kr('#fff',x,b-34,7)},()=>pin(x,b-24,18)][floor(R(0,4))]()}});
rg(11,'#6b4526',(j,b,R,W)=>{for(let i=0;i<4;i++){const x=30+i*44;if((i+j)%2){kr(W(['#c7cedd','#e8b02a','#b8322f']),x,b-18,17);for(let k=0;k<8;k++)kr('#8f99b3',x+cos(k*.785)*18,b-18+sin(k*.785)*18,4);kr('#2e2018',x,b-18,6)}else{const c=W(['#7dff5a','#ff5fa2','#4ac8e8']);re('#dff0f8',x-6,b-36,12,14);kr('#dff0f8',x,b-14,15);kr(c,x,b-10,13,9)}}});
rg(12,'#8a1f3a',(j,b,R,W)=>{if(j===0)for(let i=0;i<4;i++){const x=30+i*44;kr('#f3ead2',x,b-20,11,18);fl(W(['#c9a96e','#8a5bc0','#22222a','#e8364f']),[x-15,b-26],[x-9,b-44],[x+9,b-44],[x+15,b-26])}else for(let i=0;i<10;i++){const x=20+i*17,c=W(['#e8364f','#ff7fb8','#fff6ea']);li('#2f7d5b',3,[x,b],[x,b-20]);kr(c,x,b-26,9)}});
rg(13,'#a9733f',(j,b,R,W)=>{for(let i=0;i<4;i++){const x=30+i*44,c=['#e8b02a','#c7cedd','#c9702a'][(i+j)%3],s=R(.7,1);re('#5b3a28',x-12,b-10,24,10);re(c,x-3,b-22*s,6,14*s);fl(c,[x-15*s,b-44*s],[x+15*s,b-44*s],[x+5,b-21*s],[x-5,b-21*s])}});
// ── Plakate ──
// 0 Musiker
PL('a0','#2a1a4a','DIE DREI FLOSSEN','Welttournee: Kuhweid',"#ffd23d",(w,h)=>{pin(58,95,30,'#e8364f');pin(100,88,36,'#4ac8e8');pin(142,95,30,'#7dff5a')});
PL('b0','#f5efe2','GOLDENE PLATTE','selber angemalt','#5b3a28',()=>{kr('#e8b02a',100,78,35);for(const r of[28,20])li('#c98a1e',2,...Array.from({length:25},(_,i)=>[100+cos(i*TAU/24)*r,78+sin(i*TAU/24)*r]));kr('#b8322f',100,78,11)});
PL('c0','#fff6ea','Mein Lied Nr. 1','(auch das einzige)','#3a2418',()=>{for(let j=0;j<5;j++)li('#555',2,[20,52+j*12],[180,52+j*12]);[[40,88],[65,70],[88,88],[112,58],[136,76],[160,88]].forEach(([x,y])=>{kr('#222',x,y,8,6,-.4);li('#222',3,[x+7,y],[x+7,y-28])})});
// 1 Gärtnerin
PL('a1','#dff0c8','1. PREIS','Zucchetti, 38 Kilo','#2f5a2a',()=>{kr('#3f8f3a',100,78,66,24,-.12);for(let i=-2;i<3;i++)li('#7ac060',3,[62,82+i*8],[140,70+i*8]);kr('#e8364f',160,52,14);tx('1',160,53,17,'#fff')});
PL('b1','#f5efe2','GEMÜSEKALENDER','März: warten','#5b3a28',()=>{[['#ff8a2a',40],['#e8364f',80],['#3f8f3a',120],['#8a5bc0',160]].forEach(([c,x],i)=>{kr(c,x,82,14,i%2?14:24);li('#3f8f3a',5,[x,58],[x-8,46]);li('#3f8f3a',5,[x,58],[x+8,46])})});
PL('c1','#bfe4f4','Sprich mit','deinen Tomaten!','#8a2a3a',()=>{for(const x of[68,132]){kr('#e8364f',x,80,27,25);fl('#3f8f3a',[x-16,56],[x+16,56],[x,68]);for(const q of[-1,1])kr('#111',x+q*9,76,3);li('#111',3,[x-9,89],[x,93],[x+9,89])}});
// 2 Fischersmann
PL('a2','#cfe8f4','MEIN FANG','SO gross! Ehrlich.','#1c3a5a',()=>{pin(34,85,28);kr('#4a86c0',122,82,56,24);fl('#4a86c0',[170,82],[194,58],[194,106]);kr('#fff',84,75,6);kr('#111',84,75,3)});
PL('b2','#8a5a30','Forelle Frieda','1998 – entkommen','#fff6ea',()=>{kr('#6b4526',100,76,78,34);kr('#8fb8a0',92,76,48,18);fl('#8fb8a0',[132,76],[165,58],[165,94]);for(let i=0;i<7;i++)kr('#ff7a9a',70+i*9,72+i%3*5,3);kr('#111',58,72,3)},'#3a2418');
PL('c2','#1f8fa0','PETRI HEIL','und guten Schlaf','#fff6ea',()=>{for(let i=-6;i<12;i++){li('#e8dcc0',2,[i*22,42],[i*22+80,118]);li('#e8dcc0',2,[i*22+80,42],[i*22,118])}kr('#ffc22e',62,72,12);kr('#e8364f',132,90,13,9);fl('#e8364f',[142,90],[156,80],[156,100])});
// 3 Bücherwurm
PL('a3','#3a2a5a','PSSST!','Ich lese.','#ffd23d',()=>{fl('#fff6ea',[40,58],[100,72],[100,108],[40,94]);fl('#e8dcc0',[160,58],[100,72],[100,108],[160,94]);for(let i=0;i<3;i++){li('#8a8070',2,[50,70+i*9],[90,79+i*9]);li('#8a8070',2,[150,70+i*9],[110,79+i*9])}});
PL('b3','#e8d8b0','LESELAND','Hier: Sofa','#5b3a28',(w,h,R)=>{kr('#8fb860',70,80,44,28,.3);kr('#8fb860',140,90,30,20,-.4);li('#b8322f',3,[40,100],[65,75],[95,88],[120,70],[145,90]);tx('X',145,90,22,'#b8322f')});
PL('c3','#fff6ea','Nur noch','EIN Kapitel (04:12)','#8a2f4a',()=>{kr('#6b4526',100,76,34);kr('#fff',100,76,28);li('#222',4,[100,76],[100,56]);li('#222',4,[100,76],[118,84])});
// 4 Astronom
PL('a4','#141a3a','DER MOND','kein Käse (leider)','#fff6ea',(w,h,R)=>{for(let i=0;i<40;i++)kr('#fff',R(14,186),R(14,136),R(.6,2));kr('#e8e4d0',100,77,33);for(const[x,y,r]of[[88,66,8],[113,82,11],[92,92,5]])kr('#bcb8a0',x,y,r)});
PL('b4','#1c2450','SONNENSYSTEM','Du bist hier (etwa)','#ffd23d',()=>{kr('#ffc22e',8,76,34);[['#c9b6a0',58,6],['#e8a06a',80,9],['#4ac8e8',103,10],['#e8603a',126,8],['#d9a060',155,17]].forEach(([c,x,r])=>kr(c,x,76,r));li('#ff5fa2',3,[103,98],[103,90])});
PL('c4','#101430','KOMET KLAPS','Nächster: 2087','#8fd8ff',(w,h,R)=>{for(let i=0;i<30;i++)kr('#fff',R(14,186),R(14,136),R(.6,2));fl('rgba(140,220,255,.7)',[140,62],[30,108],[148,84]);kr('#fff6ea',144,73,14)});
// 5 Grossfamilie
PL('a5','#fff','UNSERE FAMILIE','Papa ist der Lange','#2f5fa8',(w,h)=>{[[40,34],[75,30],[105,18],[128,22],[150,14],[170,20]].forEach(([x,s],i)=>pin(x-6,108-s,s,i%2?'#ff7fb8':0));kr('#ffc22e',180,46,11)},'#e8364f');
PL('b5','#fff6ea','ÄMTLIPLAN','Abwasch: NIEMAND','#3a2418',()=>{['Mo','Di','Mi','Do','Fr'].forEach((t,i)=>{tx(t,45+i*28,52,13,'#333');for(let j=0;j<3;j++){re('#cbb',33+i*28,62+j*17,24,14);if((i+j*2)%3)kr(bunt[(i+j)%7],45+i*28,69+j*17,5)}})},'#22a86b');
PL('c5','#fffbe8','MEIN HUND','(wir haben keinen)','#e8364f',()=>{li('#8a5a30',5,[60,70],[130,70],[130,98],[60,98],[60,70]);li('#8a5a30',5,[70,98],[70,112]);li('#8a5a30',5,[120,98],[120,112]);li('#8a5a30',5,[60,70],[38,58]);kr('#8a5a30',142,62,17);kr('#111',147,58,3);li('#5aa84a',6,[20,114],[180,114])},'#ffc22e');
// 6 Modellbahn
PL('a6','#1f3a7a','ABFAHRT','Gleis 1: Küche','#ffd23d',()=>{[['Bad','07:12'],['Keller','08:05'],['Estrich','nie']].forEach(([a,b],i)=>{tx(a,62,57+i*22,18,'#fff');tx(b,142,57+i*22,18,'#ffd23d')})},'#22222a');
PL('b6','#f5efe2','KROKODIL 14','Massstab 1:87','#3a2418',()=>{re('#3f7a3a',42,66,116,30);fl('#3f7a3a',[42,66],[24,96],[42,96]);fl('#3f7a3a',[158,66],[176,96],[158,96]);for(let i=0;i<4;i++)re('#bfe6f5',52+i*26,72,17,12);for(let i=0;i<6;i++)kr('#222',48+i*21,102,10);li('#777',4,[14,115],[186,115])});
PL('c6','#d8322f','BAHNHOFSVORSTAND','Pfeifen verboten (Frau)','#fff6ea',()=>{kr('#fff6ea',100,78,34,20);re('#22243c',68,76,64,18);kr('#e8b02a',100,80,8);re('#111',62,94,76,8)});
// 7 Kakteen
const kak=(x,y,s)=>{kr('#3f8f3a',x,y,11*s,36*s);li('#3f8f3a',10*s,[x,y+6*s],[x-24*s,y+4*s],[x-24*s,y-16*s]);li('#3f8f3a',10*s,[x,y-6*s],[x+22*s,y-8*s],[x+22*s,y-24*s]);for(let i=-3;i<4;i++)kr('#fff',x,y+i*9*s,1.5)};
PL('a7','#ff9a5a','','Grüsse aus der Wüste','#5a1f1a',()=>{kr('#ffd23d',130,60,27);fl('#c96a3a',[8,108],[70,88],[192,112],[192,142],[8,142]);kak(62,75,1.1)});
PL('b7','#fff6ea','BITTE NICHT','UMARMEN','#c92a3a',()=>{pin(65,86,30);kak(120,82,1);li('#c92a3a',7,[36,44],[164,112])});
PL('c7','#e8f0d8','STACHELKUNDE','Kurt, Uschi, Rolf','#2f5a2a',()=>{[[50,1],[100,0],[150,1]].forEach(([x,q],i)=>{fl('#b85a36',[x-17,90],[x+17,90],[x+12,112],[x-12,112]);kr(['#4a9a3e','#2f7a35','#6cb04a'][i],x,q?74:68,q?19:11,q?17:24);if(i!==1)kr('#ff5fa2',x,54,6)})});
// 8 Fitness
PL('a8','#22222a','KEIN SCHMERZ','KEIN FISCH','#7dff5a',()=>{pin(100,82,30);li('#c7cedd',7,[36,62],[164,62]);for(const x of[38,162]){kr('#e8364f',x,62,10,22)}});
PL('b8','#2f5fa8','VORHER / NACHHER','(3 Tage)','#fff',()=>{pin(58,82,30);pin(142,82,30);li('#e8b02a',8,[124,76],[112,62],[118,52]);li('#e8b02a',8,[160,76],[172,62],[166,52]);li('#fff',4,[100,46],[100,110])});
PL('c8','#fff6ea','TRAININGSPLAN','So: Fondue','#2a2f45',()=>{['Liegestütz  2','Watscheln  500','Klapsen  1000','Treppe  nein'].forEach((t,i)=>tx(t,100,52+i*19,17,i===3?'#c92a3a':'#2a2f45'))},'#22222a');
// 9 Zwerge (Villa Zwicky)
const zw=(x,y,s,c)=>{fl(c,[x-s,y+s*1.4],[x+s,y+s*1.4],[x,y-s*.3]);kr('#f2c09a',x,y,s*.6);kr('#fff',x,y+s*.55,s*.5,s*.45);kr('#111',x-s*.22,y-s*.08,s*.08);kr('#111',x+s*.22,y-s*.08,s*.08);kr('#ff9d92',x,y+s*.12,s*.14);fl('#d8322f',[x-s*.65,y-s*.3],[x+s*.65,y-s*.3],[x+s*.15,y-s*1.5])};
PL('a9','#2f5a3a','URGROSSZWERG','Sepp I. (1902)','#ffd23d',()=>zw(100,77,25,'#2f5fa8'),'#e8b02a');
PL('b9','#bfe4f4','DIE FAMILIE','alle aus Gips','#2f5a2a',()=>{zw(52,80,19,'#2f7d5b');zw(100,74,24,'#e8862a');zw(148,80,19,'#8a5bc0')},'#e8b02a');
PL('c9','#fff6ea','ZWERG','DES MONATS: Ruedi','#8a2a3a',()=>{kr('#e8b02a',100,77,32);zw(100,80,19,'#2f7d5b')},'#e8b02a');
// 10 Kunst
PL('a10','#fff6ea','','Unbenannt Nr. 7 (Fisch?)','#444',()=>{kr('#e8364f',68,66,34);re('#2f5fa8',92,54,62,50);fl('#ffc22e',[60,112],[120,44],[140,108]);li('#111',5,[24,40],[176,102])},'#c9a03a');
PL('b10','#f3ead2','','Selbstbildnis als Punkt','#444',()=>{kr('#22222a',116,70,13)},'#c9a03a');
PL('c10','#2f5fa8','','Die Mona Watschla','#fff6ea',()=>{fl('#5a8f5a',[8,100],[60,62],[110,96],[150,70],[192,96],[192,142],[8,142]);pin(100,82,40);li('#fff6ea',3,[92,70],[100,74],[108,70])},'#c9a03a');
// 11 Erfinder
const plan=(n,t,u,m)=>PL(n,'#2f5fa8',t,u,'#fff',(w,h)=>{for(let i=16;i<190;i+=18){li('#5a8fd0',1,[i,9],[i,141]);if(i<140)li('#5a8fd0',1,[9,i],[191,i])}m()},'#fff6ea');
plan('a11','FLUGVELO','Version 46',()=>{for(const x of[62,138])li('#fff',3,...Array.from({length:17},(_,i)=>[x+cos(i*TAU/16)*22,92+sin(i*TAU/16)*22]));li('#fff',3,[62,92],[90,70],[120,70],[138,92]);li('#fff',3,[40,48],[105,70],[170,44])});
plan('b11','KLAPSOMAT','Selbstklaps: geht!',()=>{li('#fff',3,[50,108],[50,60],[90,50],[140,62]);kr('#fff',150,66,16,11,.4);li('#fff',3,[40,108],[80,108]);pin(150,92,18)});
PL('c11','#f5efe2','PATENT ANGEMELDET','(abgelehnt)','#3a2418',()=>{kr('#ffd23d',100,70,21);re('#8f99b3',90,89,20,14);for(let i=0;i<7;i++){const q=PI+i*PI/6;li('#e8a81a',4,[100+cos(q)*27,70+sin(q)*27],[100+cos(q)*38,70+sin(q)*38])}li('#c92a3a',8,[60,105],[140,45])});
// 12 Oper
PL('a12','#3a1020','SIGNORA','LAUTENSCHLAG','#ffd23d',()=>{pin(100,84,32,'#e8b02a');kr('#e8364f',100,75,7,9);for(const[x,y]of[[45,70],[158,62]]){kr('#fff6ea',x,y+18,7,5);li('#fff6ea',3,[x+6,y+18],[x+6,y-10])}},'#e8b02a');
PL('b12','#8a1f3a','DIE ZAUBERFLOSSE','Ausverkauft (fast)','#fff6ea',()=>{li('#e8b02a',7,[60,108],[140,48]);for(let i=0;i<9;i++)kr('#ffd23d',140+cos(i*.7)*14,48+sin(i*.7)*14,3);kr('#e8b02a',62,106,7)},'#e8b02a');
PL('c12','#f5efe2','KRITIK:','«Die Fenster! Alle!»','#3a2418',()=>{for(let i=0;i<9;i++)fl('#9fd4ee',[100,76],[100+cos(i*.7)*56,76+sin(i*.7)*34],[100+cos(i*.7+.35)*30,76+sin(i*.7+.35)*24]);li('#2f5fa8',2,[60,50],[100,76],[150,100])});
// 13 Ski
PL('a13','#8fd0f8','LAUBERFLOSSE 1979','2. Platz (von 2)','#12305a',()=>{fl('#fff',[8,120],[80,44],[192,110],[192,142],[8,142]);pin(105,80,22,'#e8364f');li('#e8364f',5,[78,104],[132,112])});
PL('b13','#d8322f','SCHNELLSTER BAUCH','von Klapswil','#fff',()=>{kr('#fff',100,76,30);kr('#e8b02a',100,76,23);tx('1',100,78,32,'#8a5a10')});
PL('c13','#fff6ea','SKIWACHS','jetzt mit Fondue-Duft','#2f5fa8',()=>{re('#e8b02a',62,62,76,44);re('#d8322f',62,74,76,18);tx('TURBO',100,84,16,'#fff');for(const x of[46,154])li('#2f5fa8',5,[x,112],[x+(x<100?14:-14),48])});
F('nr13',96,96,()=>{re('#fff',4,4,88,88);x_.strokeStyle='#d8322f';x_.lineWidth=6;x_.strokeRect(6,6,84,84);tx('7½',48,52,46,'#22243c')});
// Schmale Spruchbänder 384×48
const SPR=['PROBEN AB 22 UHR – DANKE NACHBARN','GIESSEN NICHT VERGESSEN (ROLF)','ANGELN IST ARBEIT. HARTE ARBEIT.','WER LIEST, KLAPST NICHT','HEUTE NACHT: WOLKEN','WIR SIND 11. DAS BAD IST EINS.','ZUG FÄHRT AB, WANN ICH WILL','STACHELIG, ABER HERZLICH','NOCH EINE WIEDERHOLUNG!',
 'BETRETEN NUR MIT ZIPFELMÜTZE','BITTE NICHT DIE KUNST ABSTELLEN','ES EXPLODIERT NUR SELTEN','APPLAUS BITTE VOR DEM SINGEN','FRÜHER WAR ICH SCHNELL. HEUTE AUCH BEINAH.'];
SPR.forEach((t,k)=>F('sp'+k,384,48,(w,h)=>{const[a,b]=TF[k];re('#6b4526',0,0,w,h);re('#fff6ea',4,4,w-8,h-8);re(a,9,9,6,30);re(a,w-15,9,6,30);tx(t,w/2,h/2+2,21,'#3a2418',w-44)}));
// ── Allerlei ──
F('gard',192,160,(w,h)=>{re('#8a5a30',0,0,w,26);[['#e8364f',30],['#2f5fa8',78],['#e8b02a',126],['#2f7d5b',164]].forEach(([c,x],i)=>{kr('#e8b02a',x,16,5);li('#555',3,[x,18],[x,32]);if(i===2){kr(c,x,52,21,14);re(c,x-24,58,48,7)}else{fl(c,[x-10,30],[x+10,30],[x+22,h-20-i*6],[x-22,h-20-i*6]);li('#fff6ea',3,[x,38],[x,h-30-i*6])}})});
F('amp',128,96,(w,h)=>{re('#22222a',0,0,w,h);re('#c9a96e',7,22,w-14,h-29);for(const x of[36,92]){kr('#3a3346',x,58,24);kr('#111',x,58,9)}for(let i=0;i<5;i++)kr('#e8b02a',18+i*23,11,6);tx('11',116,11,13,'#e8364f')});
F('anlage',256,160,(w,h,)=>{re('#6cae46',0,0,w,h);kr('#4ac8e8',60,50,30,18);fl('#8a8f9a',[170,70],[205,15],[244,70]);fl('#fff',[193,34],[205,15],[217,34]);for(const d of[-5,5])li('#c7cedd',2,...Array.from({length:33},(_,i)=>[128+cos(i*TAU/32)*(100+d),86+sin(i*TAU/32)*(52+d)]));for(let i=0;i<32;i++){const a=i*TAU/32;li('#6b4526',3,[128+cos(a)*92,86+sin(a)*44],[128+cos(a)*108,86+sin(a)*60])}for(const[x,y]of[[100,80],[130,95],[160,100]]){re('#fff6ea',x-9,y-4,18,13);fl('#b8322f',[x-12,y-4],[x+12,y-4],[x,y-16])}for(let i=0;i<14;i++)kr('#2f7a35',30+i*16%200,110+i*13%30,6)});
F('stern',160,160,()=>{kr('#1c2450',80,80,78);for(let i=0;i<44;i++)kr('#fff',80+cos(i*2.4)*i*1.55,80+sin(i*2.4)*i*1.55,i%5?1.6:3.4);li('#8fd8ff',2,[50,50],[70,65],[95,55],[110,80],[92,104],[70,65])});
F('notiz',96,128,()=>{re('#fff6ea',6,6,84,116);for(let i=0;i<8;i++)li('#8a8070',3,[18,28+i*12],[78-i%3*10,28+i*12]);kr('#e8364f',48,10,7)});
F('rein',128,96,(w,h)=>{re('#bfe6f5',0,0,w,h);re('#e8b02a',0,0,w,7);re('#e8b02a',0,h-7,w,7);re('#e8b02a',0,0,7,h);re('#e8b02a',w-7,0,7,h);li('#fff',9,[30,70],[70,22]);li('#fff',5,[56,74],[94,30]);for(let i=0;i<5;i++)kr('#ffd23d',14+i*25,7,6)});

// ── Bauen. h,f,Y werden je Stockwerk gesetzt ──
let h,f,Y,W,D,th;
// Kleinteile ohne gerundete Kanten, das spart Dreiecke
const glatt=(an,fn)=>{const r=kRnd;if(an)kRnd=0;fn();kRnd=r},B=(x,z,y,w,hh,d,c,sol=0,ry=0)=>glatt(min(w,hh,d)<.2,()=>kBox(x,Y+y,z,w,hh,d,c,sol,ry)),sperre=(x,z,w,d,hh=1,ry=0)=>{if(!kS)kBox(x,Y,z,w,hh,d,'#000',2,ry)},
 C=(x,z,y,r,hh,c,n=8,top=1)=>glatt(r<.3,()=>kCyl(x,Y+y,z,r,hh,c,n,top,0)),S=(x,y,z,rx,c,ry=rx,rz=rx)=>kP('sph 6 4',M4(x,Y+y,z,0,0,0,rx,ry,rz),c),
 Q=(k,x,y,z,a,b,c,col,rx=0,ry=0,rz=0)=>kP(k,M4(x,Y+y,z,rx,ry,rz,a,b,c),col),
 bild=(n,x,y,z,ry,w,hh)=>{if(kS)A.bild(h,f,n,x,y,z,ry,w,hh)},boden=(n,x,z,w,d,e=.045,ry=0)=>{if(kS)A.boden(h,f,n,x,z,ry,w,d,e)};
// Wände: 0 hinten, 1 vorne, 2 links, 3 rechts. u läuft entlang der Wand (x bzw. z)
const fenster=s=>s>1?fnst(h.t-.56,0,1.3):s===0?fnst(h.b,0,1.3):fnst(h.b,!f,1.3),
 wp=(s,u,ab)=>s===0?[u,-D+.28+ab,0]:s===1?[u,D-.28-ab,PI]:s===2?[-W+.28+ab,u,PI/2]:[W-.28-ab,u,-PI/2];
// Bild an die Wand: zwischen Fenster und Vorhänge geschoben, notfalls kleiner; belegte Stellen werden gemieden
let belegt=[];
const frei=(s,c,ww,y,hh)=>!belegt.some(q=>q[0]===s&&abs(q[1]-c)<(q[2]+ww)/2+.05&&abs(q[3]-y)<(q[4]+hh)/2+.05);
function wand(s,u,y,n,w,hh){const L=(s>1?h.t:h.b)/2-.34,o=fenster(s).map(q=>[q[0],1.02]);if(s===1&&!f)o.push([0,1.2]);o.sort((a,b)=>a[0]-b[0]);
 for(const d of[0,-1.3,1.3,-2.6,2.6]){const v=u+d;let p=-L,best=null;
  for(const q of[...o,null]){const b=q?q[0]-q[1]:L,g=b-p;if(g>.6){const ww=min(w,g-.08),c=clamp(v,p+ww/2+.04,b-ww/2-.04),e=abs(c-v)+(w-ww)*2;if(!best||e<best.e)best={e,c,ww}}if(q)p=q[0]+q[1]}
  if(!best)return;const H_=hh*best.ww/w;if(!frei(s,best.c,best.ww,y,H_))continue;belegt.push([s,best.c,best.ww,y,H_]);const[x,z,ry]=wp(s,best.c,.04);bild(n,x,y,z,ry,best.ww,H_);return}}
const spruch=(s,u,w)=>{belegt.push([s,u,w,2.78,w/8]);const[x,z,ry]=wp(s,u,.06);bild('sp'+th,x,2.78,z,ry,w,w/8)};
function vorhaenge(){for(let s=0;s<4;s++)for(const[u]of fenster(s)){if(s===2&&h.st>1&&!f&&u>D-6.6&&u<D-1)continue;for(const q of[-1,1]){const[x,z,ry]=wp(s,u+q*.82,.035);if(abs(u+q*.82)<(s>1?D:W)-.45)bild('vh'+th,x,1.58,z,ry,.34,2.05)}}}
// Regal an der Wand mit Themenfront. Vor einem Fenster bleibt es niedrig
function regal(s,u,w,k=th,tief=.42){const hh=fenster(s).some(q=>abs(q[0]-u)<w/2+.6)?.96:1.85,holz=['#4a2a5a','#8a5a30','#4a5a6a','#5b3a28','#2a3060','#4a7bd8','#3f5a3a','#b85a36','#22222a','#2f7d5b','#e8e4ea','#6b4526','#8a1f3a','#a9733f'][k];
 let[x,z,ry]=wp(s,u,tief/2+.03);B(x,z,0,w,hh,tief,holz,2,ry);[x,z]=wp(s,u,tief+.05);bild('rg'+k,x,hh/2+.02,z,ry,w-.08,hh-.08);const[a,c]=wp(s,u,tief/2+.03);return[a,c,hh]}
const topf=(x,z,y,r,c='#b85a36')=>C(x,z,y,r,r*1.5,c,6,1.3),blatt=(x,y,z,r,c)=>{for(let i=0;i<3;i++)S(x+sin(i*2.1)*r*.6,y+(i%2)*r*.5,z+cos(i*2.1)*r*.6,r*.6,c,r*.9)},
 kaktus=(x,z,y,s,c='#4a9a3e')=>{topf(x,z,y,.11*s,'#e8862a');S(x,y+.16*s+.2*s,z,.09*s,c,.24*s);if(s>.9){S(x+.13*s,y+.45*s,z,.05*s,c,.11*s);S(x-.12*s,y+.38*s,z,.045*s,c,.1*s);S(x,y+.62*s,z,.04*s,'#ff5fa2')}},
 zwerg=(x,z,y,s,c)=>{C(x,z,y,.2*s,.36*s,c,6,.45);S(x,y+.45*s,z,.12*s,'#f2c09a');Q('oct',x,y+.37*s,z+.09*s,.09*s,.11*s,.06*s,'#fff');Q('oct',x,y+.45*s,z+.12*s,.035*s,.035*s,.035*s,'#ff7a6a');C(x,z,y+.52*s,.14*s,.38*s,'#d8322f',6,0)},
 tisch=(x,z,w,d,hh,c,sol=2)=>{B(x,z,hh-.07,w,.07,d,c);for(const a of[-1,1])for(const b of[-1,1])B(x+a*(w/2-.08),z+b*(d/2-.08),0,.08,hh-.07,.08,'#5b3a28');sperre(x,z,w,d,hh)},
 hocker=(x,z,c)=>{C(x,z,0,.06,.32,'#5b3a28',6);C(x,z,.3,.2,.08,c,10)},
 stapel=(x,z,n,y=0)=>{for(let i=0;i<n;i++)B(x+(i%2?.025:-.02),z,y+i*.08,.36-(i%3)*.04,.075,.27,bunt[(i*3+n)%7],0,(i%3-1)*.3)},
 pokal=(x,y,z,s,c='#e8b02a')=>{C(x,z,y,.07*s,.05*s,'#5b3a28');C(x,z,y+.05*s,.02*s,.1*s,c,6);C(x,z,y+.15*s,.045*s,.14*s,c,8,2)},
 dreh=(x,z,y)=>{dg(h,'wo'+th,x,z,f)};
// ── Je Thema: gross (höchstens w×d) und klein (etwa 0.6×0.6) ──
const GROSS=[
 // 0 Schlagzeug
 (x,z)=>{Q('cyl 12 1',x,.42,z-.05,.4,.42,.4,'#e8364f',PI/2);Q('cyl 12 1',x,.42,z+.375,.33,.02,.33,'#fff6ea',PI/2);for(const s of[-1,1]){C(x+s*.34,z-.1,.62,.18,.2,'#e8364f',10);C(x+s*.34,z-.1,.82,.17,.02,'#fff6ea',10);C(x+s*.34,z-.1,0,.025,.62,'#c7cedd',6);C(x+s*.72,z+.1,0,.02,1.15,'#c7cedd',6);Q('cyl 12 1',x+s*.72,1.15,z+.1,.27,.02,.27,'#e8b02a',0,0,s*.2)}hocker(x,z-.52,'#22222a');sperre(x,z,1.7,.9,1);dreh(x,z)},
 // 1 Pflanztisch
 (x,z)=>{tisch(x,z,1.6,.8,.82,'#c98f52');B(x,z,.3,1.45,.05,.66,'#8a5a30');for(let i=0;i<5;i++){const px=x-.62+i*.31,pz=z+(i%2?.15:-.13);topf(px,pz,.82,.09);blatt(px,1.03+(i%3)*.05,pz,.1+(i%3)*.02,i%2?'#3f8f3a':'#5aa84a');if(i%2)S(px,1.14,pz,.04,['#e8364f','#ffc22e'][i>>1&1])}C(x+.45,z,.35,.16,.3,'#4ac8e8',8);Q('box',x+.68,.56,z,.34,.05,.05,'#4ac8e8',0,0,.6);for(const s of[-.4,0])topf(x+s,z,.35,.12);dreh(x,z)},
 // 2 Ruderboot
 (x,z)=>{B(x,z,.1,1.5,.08,.62,'#8a5a30');for(const s of[-1,1]){B(x,z+s*.34,.16,1.56,.3,.07,'#e8364f');B(x,z+s*.34,.46,1.6,.05,.09,'#fff6ea');B(x+s*.76,z,.16,.07,.3,.66,'#e8364f')}Q('pri',x+.9,.16,z,.66,.28,.3,'#e8364f',0,PI/2,-PI/2);B(x-.25,z,.32,.24,.05,.64,'#c98f52');Q('box',x+.25,.5,z,1.7,.04,.04,'#c98f52',0,.25,.18);Q('box',x+1.05,.66,z-.2,.3,.02,.14,'#c98f52',0,.25,.18);for(const i of[0,1])S(x+.2+i*.2,.24,z-.05+i*.12,.13,'#8fa6b8',.06,.06);sperre(x,z,1.7,.8,.5);dreh(x,z)},
 // 3 Lesesessel
 (x,z)=>{const c='#8a2f4a';B(x-.3,z,.12,.8,.28,.72,c);B(x-.3,z-.3,.4,.8,.7,.2,c);for(const s of[-1,1])B(x-.3+s*.4,z,.14,.16,.48,.74,mixc(c,'#000',.25));B(x-.3,z+.06,.4,.58,.08,.56,'#e8b02a');sperre(x-.3,z,.96,.76,.6);tisch(x+.55,z,.5,.5,.55,'#c98f52');C(x+.62,z-.08,.55,.07,.1,'#fff6ea',8,1.2);stapel(x+.48,z+.06,3,.55);stapel(x+.55,z+.55,4);stapel(x-.3,z,1,.48);dreh(x,z)},
 // 4 Fernrohr
 (x,z)=>{for(let i=0;i<3;i++){const a=i*TAU/3+.5;Q('box',x+sin(a)*.2,0,z+cos(a)*.2,.05,1.05,.05,'#8a5a30',-cos(a)*.38,0,sin(a)*.38)}Q('cyl 10 1',x-.1,.86,z+.26,.12,1.15,.12,'#e8e4ea',-.9);Q('cyl 10 1',x-.1,1.52,z-.59,.15,.14,.15,'#e8b02a',-.9);S(x-.1,1.02,z,.1,'#e8b02a');hocker(x+.55,z+.2,'#2f5fa8');sperre(x,z,.8,.8,1.2);boden('stern',x,z,1.7,1.7,.035);dreh(x,z)},
 // 5 Spieltisch und Bauklötze
 (x,z)=>{tisch(x,z,1,.7,.5,'#ffc22e');for(const[a,b,c]of[[-.7,0,'#e8364f'],[.7,0,'#2f5fa8'],[-.2,.55,'#22a86b'],[.25,-.55,'#ff7fb8']]){C(x+a,z+b,0,.05,.22,'#5b3a28',6);C(x+a,z+b,.22,.16,.06,c,8)}for(let i=0;i<6;i++)B(x-.3+(i%3)*.16,z-.12+(i/3|0)*.18,.5,.14,.14,.14,bunt[i],0,i*.4);for(let i=0;i<4;i++)B(x+.3,z+.08,.5+i*.12,.12,.12,.12,bunt[(i+2)%7],0,i*.5);for(let i=0;i<5;i++)B(x-.75+i*.37,z+(i%2?.72:-.7),0,.15,.12,.15,bunt[(i+1)%7],0,i);dreh(x,z)},
 // 6 Modelleisenbahn
 (x,z,y0=.78)=>{tisch(x,z,1.9,1.2,y0,'#8a5a30');boden('anlage',x,z,1.86,1.16,y0+.015);for(const[a,b]of[[-.45,-.1],[-.1,.1],[.25,.05]]){B(x+a,z+b,y0+.02,.16,.1,.12,'#fff6ea');Q('pri',x+a,y0+.12,z+b,.2,.09,.14,'#b8322f')}Q('cyl 8 0',x+.6,y0+.02,z-.28,.24,.34,.2,'#8a8f9a');for(let i=0;i<5;i++)Q('cyl 6 0',x-.7+i*.13,y0+.02,z+.3+(i%2)*.1,.06,.2,.06,'#2f7a35');
  if(kS){const zg=mesh(merge([[RBX(.2,.09,.09),'#d8322f',M4(0,.07,0)],[RBX(.07,.08,.09),'#d8322f',M4(-.06,.15,0)],[cyl(.025,.025,.08,6),'#22222a',M4(.06,.14,0)],[RBX(.17,.08,.085),'#2f5fa8',M4(-.21,.065,0)],[RBX(.17,.08,.085),'#e8b02a',M4(-.4,.065,0)]]),HFM),H=h,F_=f,cx=x,cz=z;LOK.push({H,F_,zg,cx,cz,y0})}dreh(x,z)},
 // 7 Kakteentreppe
 (x,z)=>{for(let i=0;i<3;i++){B(x,z+.28-i*.28,0,1.6,.3+i*.28,.28,i%2?'#c98f52':'#a9733f');for(let j=0;j<4;j++)kaktus(x-.6+j*.4+(i%2)*.06,z+.28-i*.28,.3+i*.28,.65+((i+j)%3)*.17,['#4a9a3e','#2f7a35','#6cb04a'][(i+j)%3])}sperre(x,z,1.6,.84,1);dreh(x,z)},
 // 8 Hantelbank
 (x,z)=>{B(x,z,.3,.45,.12,1.15,'#2a2f45');for(const s of[-.45,.45])B(x,z+s,0,.4,.3,.08,'#c7cedd');for(const s of[-1,1]){B(x+s*.42,z-.4,0,.08,.9,.08,'#c7cedd');Q('cyl 12 1',x+s*.66,.9,z-.4,.24,.1,.24,'#e8364f',0,0,PI/2);Q('cyl 12 1',x+s*.77,.9,z-.4,.17,.08,.17,'#22222a',0,0,PI/2)}Q('cyl 6 1',x+.82,.9,z-.4,.025,1.64,.025,'#c7cedd',0,0,PI/2);for(const s of[-.6,.6]){C(x+s,z+.4,0,.11,.2,'#22222a',8);Q('tor 10 .28',x+s,.22,z+.4,.08,.08,.08,'#22222a',PI/2)}sperre(x,z,1.7,1.1,.8);dreh(x,z)}];
const KLEIN=[
 // Gitarre und Verstärker
 (x,z)=>{B(x,z,0,.62,.46,.34,'#22222a',2);bild('amp',x,.23,z+.19,0,.56,.42);S(x,.66,z,.2,'#e8862a',.22,.06);S(x,.94,z,.15,'#e8862a',.15,.06);S(x,.74,z+.06,.06,'#3a2418',.06,.01);B(x,z,1.02,.07,.6,.05,'#5b3a28');B(x,z,1.6,.13,.16,.05,'#3a2418')},
 // Sonnenblume
 (x,z)=>{topf(x,z,0,.22);C(x,z,.3,.03,1.1,'#3f8f3a',6);for(let i=0;i<4;i++)S(x+(i%2?.14:-.14),.5+i*.2,z,.14,'#3f8f3a',.04,.08);for(let i=0;i<8;i++)S(x+cos(i*.785)*.19,1.45+sin(i*.785)*.19,z,.09,'#ffc22e',.08,.03);S(x,1.45,z+.02,.14,'#5b3a28',.14,.06);sperre(x,z,.45,.45)},
 // Fass mit Angeln
 (x,z)=>{C(x,z,0,.27,.62,'#8a5a30',10,.9);for(const y of[.12,.46])C(x,z,y,.285,.05,'#5a5566',10);for(let i=0;i<3;i++){const a=(i-1)*.2;Q('box',x+(i-1)*.09,.3,z,.028,1.7,.028,['#c98f52','#2f7d5b','#b8322f'][i],0,0,-a);S(x+(i-1)*.09+sin(a)*1.7,.3+cos(a)*1.7,z,.035,'#e8364f')}sperre(x,z,.55,.55)},
 // Bücherturm
 (x,z)=>{stapel(x,z,9);S(x,.82,z,.12,'#fff6ea',.09,.12);stapel(x+.3,z+.12,4);sperre(x,z,.5,.45,.7)},
 // Globus
 (x,z)=>{C(x,z,0,.16,.06,'#5b3a28',10);C(x,z,.06,.03,.6,'#e8b02a',6);S(x,.9,z,.27,'#2f7fc8');for(const[a,b,c]of[[.18,.1,.15],[-.12,-.08,.21],[-.1,.15,-.17]])S(x+a,.9+b,z+c,.11,'#5aa84a',.09,.11);Q('tor 16 .06',x,.9,z,.31,.31,.31,'#e8b02a',0,0,PI/2+.3);sperre(x,z,.55,.55)},
 // Wäscheberg
 (x,z)=>{C(x,z,0,.3,.34,'#c9a96e',10,1.15);for(let i=0;i<7;i++)S(x+sin(i*2.3)*.18,.38+(i%3)*.07,z+cos(i*2.3)*.18,.15,bunt[i],.09,.13);S(x+.34,.04,z+.2,.12,'#e8364f',.035,.08);sperre(x,z,.62,.62,.5)},
 // Schachteln
 (x,z)=>{B(x,z,0,.62,.34,.46,'#d8322f',0,.1);B(x,z,.34,.54,.3,.4,'#2f5fa8',0,-.15);B(x,z,.64,.46,.22,.34,'#e8b02a',0,.2);B(x+.05,z,.86,.24,.1,.1,'#22222a');sperre(x,z,.64,.5,.8)},
 // Riesenkaktus
 (x,z)=>{kaktus(x,z,0,2.3,'#2f7a35');sperre(x,z,.6,.5,1.2)},
 // Boxsack
 (x,z)=>{C(x,z,0,.3,.14,'#22222a',10,.8);C(x,z,.14,.04,.55,'#c7cedd',6);C(x,z,.65,.23,.9,'#d8322f',10);C(x,z,.95,.235,.09,'#fff6ea',10);S(x,1.55,z,.23,'#b8322f',.1,.23);sperre(x,z,.55,.55,1.4)}];
const LOK=[];
// ── Wohnhäuser ──
const WHN=HAUS.filter(q=>q.k==='wohn');
WHN.forEach((H,n)=>{const k=(n*4)%9;for(let st=0;st<H.st;st++){raum(H,st,y=>{h=H;f=st;Y=y;W=H.b/2;D=H.t/2;th=k;const two=H.st>1;belegt=[];vorhaenge();
 if(!f){
  boden('tp'+k,-1.3,-1.2,3,2.2);                                                  // Themenmuster auf dem Teppich
  const hx=-W+3.1,hz=D-1.9;if(k===6)GROSS[6](hx,hz);else GROSS[k](hx,hz);
  // Essecke: Teppich, Früchteschale, Kerze und etwas vom Hobby
  const ex=W-2.6;boden('tp'+k,ex,.1,2.5,1.9,.022);C(ex,.1,.8,.17,.1,TF[k][0],10,1.3);for(let i=0;i<3;i++)S(ex-.08+i*.08,.93,.1+(i%2)*.06,.07,['#ff8a2a','#e8364f','#ffc22e'][i]);C(ex-.5,.25,.8,.03,.2,'#fff6ea',6);S(ex-.5,1.04,.25,.035,hdr(2.4,1.6,.5),.06,.035);stapel(ex+.55,-.05,k%3+1,.8);
  // Rückwand: zwischen Bett und Fernseher, zwischen Fernseher und Küche
  const w1=min(1.4,W-4.5);if(w1>.8)regal(0,(-W+2.3-2.2)/2,w1);
  const w2=min(1.8,W-3.6),cx=(-.3+W-3.7)/2;const[rx,rz,rh]=regal(0,cx,w2);
  if(k===4)S(rx+.4,rh+.16,rz,.16,'#4ac8e8');else if(k===1){topf(rx-.5,rz,rh,.1);blatt(rx-.5,rh+.24,rz,.14,'#3f8f3a')}else if(k===3)stapel(rx+.4,rz,4,rh);else if(k===7){kaktus(rx-.4,rz,rh,.9);kaktus(rx+.45,rz,rh,.7)}else{pokal(rx-.45,rh,rz,1.1);S(rx+.4,rh+.12,rz,.12,TF[k][1])}
  regal(3,-D+2.15,1.05,k,.38);
  if(two){KLEIN[k](-W+.75,-D+.75);stapel(-W+1.6,-D+.55,k%3+2)}
  else{B(-W+.55,-D+3.05,0,.46,.55,.46,'#8a5a30',2);C(-W+.55,-D+3.05,.55,.03,.2,'#e8b02a',6);C(-W+.55,-D+3.05,.72,.16,.18,TF[k][1],10,.6)}   // Nachttisch
  if(!two&&D-.75>2.95)KLEIN[k](-W+.72,D-.72);
  // Garderobe neben der Tür
  const gx=max(2.85,W-2.75);bild('gard',gx,1.42,D-.33,PI,1.35,1.12);B(gx,D-.48,0,1.25,.4,.36,'#a9733f',2);for(let i=0;i<4;i++)S(gx-.42+i*.28,.46,D-.52,.09,['#3a2418','#d8322f','#2f5fa8','#e8b02a'][(i+k)%4],.06,.13);
  spruch(2,0,min(3.4,H.t-4));spruch(1,-W/2-.6,min(3.2,W-2));
  wand(0,-W+1.3,1.85,'a'+k,1.1,.82);wand(0,cx+.6,2.42,'b'+k,.9,.68);wand(2,0,1.8,'c'+k,1.05,.8);wand(3,.1,1.75,'a'+k,1,.75);wand(1,-W+2,1.75,'b'+k,1.05,.8);wand(3,-D+2.15,2.35,'c'+k,.8,.6);
  
 }else{
  // Obergeschoss: Hobbyecke, Arbeitstisch, Nachttisch, Sitzecke
  const hx=-W+3.4,hz=D-2.1;GROSS[k](hx,hz);
  const tb=min(2,W-3.6),tc=(-W+2.4-.75)/2;tisch(tc,-D+.68,tb,.66,.76,'#c98f52');M_.stuhl(H,tc,-D+1.35,f,PI,TF[k][0]);
  C(tc-tb/2+.22,-D+.55,.76,.03,.34,'#22222a',6);C(tc-tb/2+.22,-D+.62,1.05,.13,.14,TF[k][1],8,.5);bild('notiz',tc+.1,1.55,-D+.33,0,.45,.6);
  if(k===7)kaktus(tc+tb/2-.25,-D+.6,.76,.9);else if(k===1){topf(tc+tb/2-.25,-D+.6,.76,.1);blatt(tc+tb/2-.25,1,-D+.6,.13,'#3f8f3a')}else if(k===4){S(tc+tb/2-.25,.92,-D+.62,.14,'#4ac8e8')}else stapel(tc+tb/2-.25,-D+.62,3,.76);
  const mw=min(1.5,W-4.2),mc=(W-2.95+1.15)/2;if(mw>.9)regal(0,mc,mw);
  B(W-2.58,-D+.6,0,.4,.55,.45,'#8a5a30',2);S(W-2.58,.7,-D+.6,.12,hdr(1.6,1.2,.7),.14,.12);                              // Nachttisch
  regal(3,-.1,min(1.5,H.t-7),k,.38);
  const fw=min(1.5,W-4.4),fc=(2.55+W-1.75)/2;if(fw>.9&&fc+fw/2<W-1.65){B(fc,D-.55,0,fw,.4,.44,TF[k][0],2);for(const s of[-.3,.3])B(fc+s*fw,D-.52,.4,.34,.28,.14,TF[k][1],0,s*.5)}
  KLEIN[k](-W+2.6,.1);boden('tp'+k,hx,hz,2.2,2.2,.022);boden('tp'+k,1.2,-.2,2.6,1.9);
  spruch(1,-W/2+.2,min(3.4,W-1.6));
  wand(0,tc-.9,1.8,'c'+k,1,.75);wand(0,mc,2.45,'a'+k,.9,.68);wand(2,0,1.75,'b'+k,1.1,.82);wand(1,-W+2.6,1.75,'a'+k,1.1,.82);wand(1,fc,1.6,'c'+k,1,.75);wand(3,D-3,2.3,'b'+k,.8,.6);
  
 }
})}});

// ── Villen: 9 Zwerge, 10 Kunst, 11 Erfinder, 12 Oper, 13 Ski ──
const wz=(x,y,z,n,w,hh,ry=0)=>bild(n,x,y,z,ry,w,hh),sockel=(x,z,hh,w=.55,c='#f3efe6')=>{B(x,z,0,w,hh,w,c,2);B(x,z,hh,w+.1,.07,w+.1,'#e8b02a')},
 kordel=(x0,x1,z)=>{for(const x of[x0,x1]){C(x,z,0,.14,.05,'#e8b02a',10);C(x,z,.05,.035,.85,'#e8b02a',8);S(x,.94,z,.07,'#e8b02a')}B((x0+x1)/2,z,.74,x1-x0,.06,.05,'#b8322f');sperre((x0+x1)/2,z,x1-x0,.2,.9)},
 ski=(x,z,c,ry=0)=>{for(const s of[-.07,.07]){Q('box',x+s,0,z,.1,1.8,.04,c,0,ry);Q('box',x+s,1.76,z+.04,.1,.2,.04,c,.5,ry)}},
 ZW2=['#2f5fa8','#2f7d5b','#e8862a','#8a5bc0','#1fae9a','#b8326f'],DREHT=[];
const VG=[
 // 9 Zwergenparade, Thron und Werkbank
 [(x,z)=>{for(let j=0;j<3;j++){B(x,z-.7+j*.7,0,2.6,.34-j*0+(2-j)*.22,.6,j%2?'#5aa84a':'#3f7d38',2);for(let i=0;i<5;i++)zwerg(x-1.04+i*.52,z-.7+j*.7,.34+(2-j)*.22,.85,ZW2[(i+j*2)%6])}},
  (x,z)=>{sockel(x,z,.5,.8,'#8a1f3a');zwerg(x,z,.57,1.9,'#e8b02a');kordel(x-.8,x+.8,z+.75);for(const s of[-1,1]){topf(x+s*.85,z,0,.18);blatt(x+s*.85,.42,z,.2,'#3f8f3a')}},
  (x,z)=>{tisch(x,z,1.8,.8,.8,'#c98f52');for(let i=0;i<4;i++){zwerg(x-.65+i*.43,z,.8,.6,i%2?'#e9e6ea':ZW2[i]);C(x-.45+i*.3,z+.28,.8,.06,.1,bunt[i],8)}hocker(x,z+.7,'#b8322f')}],
 // 10 Skulpturen, Bank, Staffelei
 [(x,z)=>{[[-1.3,-.7],[.2,-.9],[1.3,.1],[-.6,.7]].forEach(([a,b],i)=>{const px=x+a,pz=z+b;sockel(px,pz,.8);[()=>{Q('tor 16 .3',px,1.2,pz,.25,.25,.25,'#e8364f',PI/2,.5);S(px,1.2,pz,.09,'#ffc22e')},()=>{for(let k=0;k<3;k++)S(px+(k%2?.07:-.05),1.02+k*.3,pz,.2-k*.05,'#2f5fa8')},()=>Q('oct',px,1.25,pz,.24,.38,.24,'#8a5bc0',.3,.6),()=>kP('pen',M4(px,Y+.87,pz,0,.4,0,.6),'#e8b02a')][i]()});kordel(x-1.6,x+.9,z+1.35)},
  (x,z)=>{B(x,z,.38,1.7,.12,.55,'#22222a');for(const s of[-.7,.7])B(x+s,z,0,.1,.38,.45,'#c7cedd');sperre(x,z,1.7,.55,.5)},
  (x,z)=>{for(const s of[-.45,.45])Q('box',x+s,0,z,.06,1.9,.06,'#8a5a30',0,0,s*.35);Q('box',x,0,z-.4,.06,1.85,.06,'#8a5a30',.3);B(x,z+.05,.7,1.1,.06,.1,'#8a5a30');B(x,z,.76,1.05,.8,.04,'#fff6ea');wz(x,1.16,z+.035,'a10',.98,.74);tisch(x+1,z+.2,.5,.5,.7,'#c98f52');for(let i=0;i<4;i++)C(x+.88+(i%2)*.22,z+.1+(i>>1)*.2,.7,.06,.11,bunt[i],8);sperre(x,z-.1,1,.5,1)}],
 // 11 Werkbank, Flugvelo, Labor
 [(x,z)=>{tisch(x,z-.6,2.4,.85,.85,'#8a5a30');for(let i=0;i<3;i++){const px=x-.85+i*.32;C(px,z-.6,.85,.1,.2,[hdr(.5,1.6,.3),hdr(1.6,.4,1.1),hdr(.3,1.1,1.7)][i],8,.6);C(px,z-.6,1.05,.035,.14,'#dff0f8',6)}B(x+.55,z-.6,.85,.5,.34,.36,'#b8322f');S(x+.55,1.3,z-.6,.09,hdr(2.4,.5,.3));Q('tor 14 .25',x+1,1.0,z-.55,.14,.14,.14,'#c7cedd',PI/2);C(x,z-.6,1.6,.02,1.0,'#22222a',5);
    for(let i=0;i<4;i++){const px=x-.6+i*.55,pz=z+.45+(i%2)*.3;Q('tor 14 .25',px,.07,pz,.24-i*.03,.2,.24-i*.03,['#c7cedd','#e8b02a','#b8322f','#8f99b3'][i])}},
  (x,z)=>{for(const s of[-.55,.55]){Q('tor 18 .12',x+s,.38,z,.34,.34,.34,'#22222a',PI/2);Q('box',x+s,.36,z,.04,.62,.04,'#e8364f',0,0,s>0?.6:-.6)}B(x,z,.6,.8,.06,.06,'#e8364f');B(x-.25,z,.66,.24,.07,.14,'#22222a');B(x,z,.66,.05,.9,.05,'#c7cedd');for(const s of[-1,1])B(x,z+s*.72,1.5,.55,.05,1.3,s>0?'#ffc22e':'#4ac8e8',0);sperre(x,z,1.6,.6,.9);if(kS){const pr=mesh(merge([0,1,2,3].map(i=>[RBX(.08,.62,.03),i%2?'#e8364f':'#fff6ea',M4(sin(i*PI/2)*.3,cos(i*PI/2)*.3,0,0,0,-i*PI/2)])),HFM);DREHT.push({H:h,F_:f,m:pr,x:x+.92,z,y:1.0,a:'x',ry:PI/2})}},
  (x,z)=>{B(x,z,0,.9,1.2,.7,'#8f99b3',2);for(let i=0;i<3;i++)S(x-.25+i*.25,.95,z+.36,.07,[hdr(2.4,.4,.3),hdr(.4,2,.4),hdr(2,1.6,.3)][i],.07,.04);B(x,z+.35,.3,.6,.4,.04,'#22222a');for(const s of[-.28,.28]){C(x+s,z,1.2,.03,.4,'#c7cedd',6);S(x+s,1.66,z,.1,'#e8b02a')}}],
 // 12 Bühne, Garderobenspiegel, Flügelblumen
 [(x,z)=>{B(x,z,0,2.8,.2,1.7,'#8a5a30',1);B(x,z+.85,.2,2.8,.05,.04,'#e8b02a');for(const s of[-1,1])for(let i=0;i<3;i++)C(x+s*(1.3-i*.17),z-.72+(i%2)*.06,.2,.11,2.3,'#a81f3a',8,.75);B(x,z-.72,2.5,2.95,.28,.3,'#8a1f3a');for(let i=0;i<7;i++)S(x-1.2+i*.4,2.49,z-.56,.07,'#e8b02a');C(x,z,.2,.18,.04,'#22222a',10);C(x,z,.24,.022,1.15,'#c7cedd',6);S(x,1.45,z,.08,'#22222a');for(let i=0;i<5;i++)S(x-1.1+i*.55,.27,z+.72,.09,hdr(2.2,1.7,.8),.05,.09)},
  (x,z)=>{for(let j=0;j<5;j++){const px=x-.9+j*.45,pz=z+(j%2)*.35;C(px,pz,0,.13,.28,j%2?'#dff0f8':'#e8b02a',8,1.3);for(let i=0;i<4;i++)S(px+sin(i*1.6)*.12,.44+(i%2)*.09,pz+cos(i*1.6)*.12,.09,['#e8364f','#ff7fb8','#fff6ea'][(i+j)%3])}sperre(x,z+.15,2.2,.65,.5)},
  (x,z)=>{tisch(x,z,1.5,.6,.75,'#fff6ea');B(x,z-.24,.75,1.1,1.05,.06,'#e8b02a');wz(x,1.28,z-.2,'rein',.98,.92);for(const s of[-1,1])for(let i=0;i<4;i++)S(x+s*.62,.86+i*.28,z-.22,.055,hdr(2.4,1.9,1));for(let i=0;i<4;i++)C(x-.45+i*.3,z+.05,.75,.05,.13,['#e8364f','#ff7fb8','#8a5bc0','#e8b02a'][i],8,.6);hocker(x,z+.65,'#b8322f')}],
 // 13 Siegerpodest, Skiständer, Hometrainer
 [(x,z)=>{for(const[a,hh,c]of[[0,.66,'#e8b02a'],[-.9,.44,'#c7cedd'],[.9,.26,'#c9702a']]){B(x+a,z,0,.88,hh,.9,'#fff',1);B(x+a,z+.465,hh-.13,.88,.1,.02,c)}pokal(x+1.05,.26,z-.2,2);for(const s of[-1,1]){ski(x+s*1.6,z-.35,s>0?'#2f5fa8':'#d8322f');sperre(x+s*1.6,z-.35,.3,.3,1.6)}},
  (x,z)=>{B(x,z,0,2,.12,.5,'#8a5a30');B(x,z-.2,1.05,2,.1,.08,'#8a5a30');for(const s of[-.95,.95])B(x+s,z-.2,0,.08,1.15,.08,'#8a5a30');['#d8322f','#2f5fa8','#e8b02a','#2f7d5b','#8a5bc0'].forEach((c,i)=>ski(x-.72+i*.36,z-.1,c));sperre(x,z,2,.55,1.5)},
  (x,z)=>{B(x,z,0,.7,.08,1.2,'#22222a');Q('tor 16 .2',x,.42,z+.3,.3,.3,.3,'#d8322f',0,0,PI/2);B(x,z-.2,.08,.1,.6,.1,'#c7cedd');B(x,z-.2,.68,.3,.08,.24,'#22222a');B(x,z+.45,.08,.08,.95,.08,'#c7cedd');B(x,z+.45,1.03,.6,.06,.06,'#c7cedd');sperre(x,z,.75,1.25,.9)}]];
HAUS.filter(q=>q.k==='villa').forEach((H,n)=>{const k=9+n,[G,M,N]=VG[n];for(let st=0;st<2;st++)raum(H,st,y=>{h=H;f=st;Y=y;W=H.b/2;D=H.t/2;th=k;belegt=[];vorhaenge();
 if(!f){boden('tp'+k,.6,-.9,3,3);
  G(-W/2-1.35,-D+2.1);                                                             // Schaustück hinten links
  const bx=(2.6+W-2)/2;M(bx,D-2.4);                                                // rechts vorne
  N(-W+3.7,D-2.2);dg(H,'wo'+k,-W/2-1.35,-D+2.1,f);
  regal(0,-1.3,1.8);regal(3,-D+2.4,1.9);
  if(n===0){for(const[a,b]of[[-2.9,-D+.6],[W-3,D-2.9],[-W+2.6,D-.6],[2.9,D-.6],[W-.75,-.6]])zwerg(a,b,0,1,ZW2[(b*3+a|0)&3]);sperre(-W+2.6,D-.6,.4,.4,.7)}
  else if(n===2){Q('tor 18 .2',-.6,2.76,-D+.4,.34,.34,.34,'#e8b02a',PI/2);if(kS){const zr=mesh(merge(Array.from({length:8},(_,i)=>[RBX(.11,.68,.06),'#c7cedd',M4(0,0,0,0,0,i*PI/8)])),HFM);DREHT.push({H:h,F_:f,m:zr,x:.15,z:-D+.36,y:2.76,a:'z',ry:0})}}
  else if(n===4)for(let i=0;i<3;i++)wz(2.4+i*.5,2.9,-D+.33,'nr13',.45,.45);
  const gx=max(3,W-3);bild('gard',gx,1.45,D-.33,PI,1.6,1.3);B(gx,D-.5,0,1.5,.42,.4,'#a9733f',2);
  wand(0,-W+1.6,1.85,'a'+k,1.5,1.12);wand(0,-W/2-.4,1.85,'b'+k,1.5,1.12);wand(2,-D+2,1.8,'c'+k,1.5,1.12);wand(3,-1,1.8,'b'+k,1.3,.97);wand(3,1,2.3,'c'+k,1.1,.82);wand(1,-W/2,1.8,'a'+k,1.4,1.05);
  spruch(0,-W/2-.8,min(4.6,W-2.6));
  if(n===1){wand(0,2.6,2,'b10',1,.75);wand(1,W/2+.2,2,'c10',1.2,.9);wand(2,-1,2,'a10',1.4,1.05)}
  
 }else{
  // Obergeschoss: Sammlung hinten links, zweites Werk in der Mitte, Sitzecke
  const ax=-W/2-.2,az=-D+1.05;
  if(n===0){for(let j=0;j<2;j++){B(ax,az-.3+j*.6,0,3,.55-j*.3,.55,'#8a5a30',2);for(let i=0;i<6;i++)zwerg(ax-1.25+i*.5,az-.3+j*.6,.55-j*.3,.75,ZW2[(i+j*3)%6])}}
  else if(n===1){for(let i=0;i<3;i++){const px=ax-1.1+i*1.1;sockel(px,az-.3,.95,.45);S(px,1.25,az-.3,.17,['#e8364f','#e8b02a','#2f5fa8'][i],.23,.17)}kordel(ax-1.5,ax+1.5,az+.45)}
  else if(n===2){tisch(ax,az-.3,2.6,.75,.82,'#8a5a30');B(ax-.8,az-.3,.82,.5,.4,.4,'#2f7d5b');S(ax-.8,1.38,az-.3,.13,hdr(2,1.6,.6));for(let i=0;i<4;i++)Q('tor 12 .28',ax-.15+i*.32,.86,az-.3,.13,.13,.13,i%2?'#e8b02a':'#c7cedd');hocker(ax,az+.5,'#2f5fa8')}
  else if(n===3){for(let i=0;i<6;i++){const px=ax-1.25+i*.5;C(px,az-.35,.35,.23,1.1,['#e8364f','#8a5bc0','#e8b02a','#1f8fa0','#ff7fb8','#22222a'][i],8,.45);S(px,1.62,az-.35,.1,'#f3ead2');C(px,az-.35,0,.03,.35,'#c7cedd',5)}sperre(ax,az-.35,3,.55,1.5)}
  else{B(ax,az-.3,0,2.8,.5,.55,'#a9733f',2);for(let i=0;i<6;i++)pokal(ax-1.2+i*.48,.5,az-.3,1.4+(i%3)*.5,['#e8b02a','#c7cedd','#c9702a'][i%3])}
  boden('tp'+k,2,0,3.6,2.4);const bx=-W+4,bz=1.7;(n===4?M:N)(bx,bz);boden('tp'+k,bx,bz,3,3,.022);
  // Sitzecke vorne mit Bank und Beistelltisch
  B(-W+4,D-.6,0,2,.42,.55,TF[k][0],2);B(-W+4,D-.4,.42,2,.5,.16,TF[k][0]);for(const s of[-.6,.6])B(-W+4+s,D-.62,.42,.4,.3,.16,TF[k][1],0,s*.4);
  for(const x of[-.2,W-3.6]){topf(x,D-.65,0,.2);blatt(x,.55,D-.65,.24,'#3f8f3a')}
  regal(3,.2,2);regal(0,(2.2+W-3.8)/2,min(1.5,W-5.9));
  B(W-4,-D+.65,0,.5,.55,.5,'#8a5a30',2);S(W-4,.72,-D+.65,.13,hdr(1.6,1.2,.7),.16,.13);
  wand(0,-W+1.8,1.9,'c'+k,1.5,1.12);wand(0,-1,1.9,'a'+k,1.5,1.12);wand(2,0,1.8,'b'+k,1.5,1.12);wand(1,-W+4,1.85,'a'+k,1.4,1.05);wand(3,-D+3.6,1.9,'c'+k,1.2,.9);wand(1,.6,1.9,'b'+k,1.3,.97);
  spruch(1,-W/2+.4,min(4.6,W-2.4));
  if(n===1){wand(2,-3,1.9,'c10',1.4,1.05)}
  if(n===4)wand(2,3,2.2,'nr13',.7,.7);
  
 }
})});
A.fertig();
// ── Bewegtes: Modellzug und Räder/Propeller ──
for(const{H,F_,zg,cx,cz,y0}of LOK){raumDing(H,F_,zg,cx,y0+.02,cz);raumLeben(H,F_,()=>{const a=now*.9,u=cx+cos(a)*.76,v=cz+sin(a)*.4,[X,Z]=hsW(H,u,v);zg.position.x=X;zg.position.z=Z;zg.rotation.y=H.w+atan2(-cos(a)*.4,-sin(a)*.76)})}
for(const{H,F_,m,x,z,y,a,ry}of DREHT){raumDing(H,F_,m,x,y,z,ry);m.rotation.order='YXZ';raumLeben(H,F_,dt=>{m.rotation.z+=dt*(a==='x'?4:.8)})}

// ── Aktionen: eine je Thema und Villa ──
const da=d=>[d.x,d.y+1.2,d.z],noten=(l,t=.16,typ='triangle')=>l.forEach((s,i)=>{const q=262*2**(s/12);tone(q,q,.28,.22,typ,i*t,.004)});
Object.assign(LBT,{wo0:'Trommeln',wo1:'Tomaten giessen',wo2:'Angel auswerfen',wo3:'Buch aufschlagen',wo4:'Durchs Rohr gucken',wo5:'Bauklotz suchen',wo6:'Zug pfeifen',wo7:'Kaktus streicheln',wo8:'Gewichte stemmen',
 wo9:'Zwerg grüssen',wo10:'Kunst bewundern',wo11:'Roten Knopf drücken',wo12:'Arie schmettern',wo13:'Siegerpose'});
const einmal=(d,s=1.2)=>{if(now<(d.t||0))return false;d.t=now+s;return true};
Object.assign(DTU,{
 wo0:d=>{if(!einmal(d))return;for(let i=0;i<7;i++){tone(i%3?190:90,50,.12,.3,'sine',i*.11,.003);if(i%2)hiss(5000,.1,.18,1,3000)}shake=.12;toast(pick(['Ba-dumm-tss!','Der Nachbar klopft im Takt mit. Wütend.']));gain(1)},
 wo1:d=>{if(!einmal(d))return;SFX.splash();puff(...da(d),22,1.5,2,2,2);toast(pick(['Die Tomaten sagen Danke.','Jetzt ist Rolf, der Kaktus, neidisch.','Gegossen. Auch die Socken.']));gain(1)},
 wo2:d=>{if(!einmal(d,1.8))return;SFX.plopp();toast(pick(['Gefangen: eine Socke.','Gefangen: nichts. Sehr gross!','Ein Fischstäbchen! Schon paniert.']))},
 wo3:d=>{if(!einmal(d))return;SFX.klick();rede('Buch',[pick(['Kapitel 1: Der Pinguin kam, sah und watschelte.','Der Mörder ist der Gärtner. Ups.','Es war einmal ein Ei. Fortsetzung folgt.'])])},
 wo4:d=>{if(!einmal(d))return;noten([12,16,19,24],.1,'sine');hearts(d.x,d.y+1.8,d.z,2);toast(pick(['Ein Stern! Nein, die Lampe.','Du siehst den Mond. Er winkt nicht zurück.','Saturn hat heute den Ring vergessen.']))},
 wo5:d=>{if(!einmal(d))return;SFX.no();P.vy=4;P.y+=.1;toAir(0);toast(pick(['AUTSCH! Gefunden. Mit der Flosse.','Drei Kinder rufen: MEINS!']))},
 wo6:d=>{if(!einmal(d,1.5))return;for(const s of[0,.35]){tone(880,870,.25,.18,'square',s,.01);tone(1100,1090,.25,.12,'square',s,.01)}puff(...da(d),12,.8,2);toast(pick(['Tuuut! Verspätung: 0,3 Sekunden.','Nächster Halt: Sofa.']))},
 wo7:d=>{if(!einmal(d))return;SFX.no();P.vy=6;P.y+=.1;toAir(0);toast(pick(['Au. Uschi mag das nicht.','Kurt sticht aus Liebe.']))},
 wo8:d=>{if(!einmal(d))return;SFX.dumpf();P.en_=0;S.en=min(magen(),S.en+10);puff(...da(d),14,2,2);toast(pick(['Eine halbe Wiederholung. Stark!','Die Hantel hat gewonnen.','Uff. Zeit für Fondue.']));gain(1)},
 wo9:d=>{if(!einmal(d))return;noten([7,4,7,12]);confetti(d.x,d.y+2,d.z,20);toast(pick(['Der Zwerg hat gezwinkert!','Ruedi grüsst nicht zurück. Er ist aus Gips.','Alle 47 Zwerge schauen dich an.']))},
 wo10:d=>{if(!einmal(d))return;rede('Kunstführerin',[pick(['Dieses Werk heisst «Fisch». Oder es ist ein Kaffeefleck.','Unbezahlbar. Sie hat vier Franken bezahlt.','Bitte nicht klapsen. Auch nicht künstlerisch.'])])},
 wo11:d=>{if(!einmal(d,2.5))return;SFX.dumpf();shake=.25;puff(...da(d),40,4,4);confetti(d.x,d.y+1.8,d.z,40);toast(pick(['Patent angemeldet!','Er macht jetzt Konfetti. Geplant war Toast.','Kleine Explosion. Ganz normal.']))},
 wo12:d=>{if(!einmal(d,3))return;noten([4,7,12,16,19,24],.2,'sine');setTimeout(()=>{SFX.pop();hearts(d.x,d.y+2,d.z,4);toast(pick(['Klirr! Schon wieder ein Glas.','Bravo! Da capo! Oder lieber nicht.']))},1300)},
 wo13:d=>{if(!einmal(d))return;noten([0,4,7,12],.14);confetti(P.x,P.y+2.2,P.z,50);P.vy=5;P.y+=.1;toAir(0);toast(pick(['Zweiter von zwei! Jubel!','Die Menge tobt. Die Menge ist ein Poster.']));gain(1)}});
}
