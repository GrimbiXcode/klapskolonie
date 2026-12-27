// ═════════ Kopfüber: Kippstellen, Laufen an der Decke, Himmelssturz, Oberdrunten mit Pub ═════════
// Modus 86: P.y ist die Fusshöhe an der Decke, also höchstens QDE.y0. Modus 87: fällt nach oben (P.kr=1) oder nach unten (P.kr=-1). 92: in den Himmel
const QOB=[];                                                            // Häuser an der Decke: {x,z,b,t,h}, örtlich. Halten Leute und Spieler auf
const qObenZu=(x,z,r)=>QOB.some(o=>abs(x-o.x)<o.b/2+r&&abs(z-o.z)<o.t/2+r),qKipp=(x,z)=>QKIP.some(([a,b])=>hypot(x-a,z-b)<2.500);
const qSeite=(x,z)=>abs(z-QDE.z)<20.200;
let qkT=0,qkZ=0;                                                          // wie lange man schon auf der Kippstelle steht, wann wieder erlaubt
function qHinauf(){P.mode=87;P.kr=1;P.vy=1;P.vx*=.4;P.vz*=.4;P.pitch=P.roll=0;SFX.drkipp();inc('drdecke');if((S.s.drdecke|0)<3)toast('Oben ist jetzt unten. Kippstelle an der Decke: zurück',1)}
QTAKT.push(dt=>{const x=P.x-QX,z=P.z;
 if(P.mode===0&&P.y<8&&qKipp(x,z)&&now>qkZ){qkT+=dt;if(qkT>.3){qkT=0;qHinauf()}}else if(P.mode!==86)qkT=0;
 // Fähigkeit Kopfüber unter dem Deckel: Wer die Decke erreicht, bleibt oben
 if(P.mode===4&&P.kf>now&&P.vy>0&&P.y>QDE.y0-1.900&&P.y<QDE.y0&&qUnter(x,z)&&qSeite(x,z)){P.kf=0;P.mode=86;P.y=QDE.y0;P.vy=0;inc('drdecke')}});
QMODI[86]=(dt,wx,wz,mv,wy)=>{P.kz=now+.1;const x0=P.x,z0=P.z,v=(3.700+stage()*.35)*(1+attr('wat')*.06)*boost()*mv;P.vx=lerp(P.vx,wx*v,1-exp(-dt*9));P.vz=lerp(P.vz,wz*v,1-exp(-dt*9));if(mv)P.yaw+=adiff(wy,P.yaw)*min(1,dt*10);
 const f=(X,Z)=>qSeite(X-QX,Z)&&!(qObenZu(X-QX,Z,.42)&&!qObenZu(P.x-QX,P.z,.42)),X=P.x+P.vx*dt,Z=P.z+P.vz*dt;if(f(X,Z)){P.x=X;P.z=Z}else if(f(X,P.z))P.x=X;else if(f(P.x,Z))P.z=Z;P.sp=hypot(P.x-x0,P.z-z0)/max(dt,.001);
 if(!qSeite(P.x-QX,P.z))P.z=QDE.z+sign(P.z-QDE.z)*20.100;P.pitch=P.roll=0;
 if(P.y<QDE.y0-.01||P.vy<0){P.vy+=17*dt;P.y+=P.vy*dt;if(P.y>=QDE.y0){P.y=QDE.y0;P.vy=0;puff(P.x,P.y-.1,P.z,4,1.500,1)}}else P.y=QDE.y0;
 if(I.jp&&P.y>=QDE.y0-.01){P.vy=-6.200;P.y-=.05;SFX.jump()}
 const x=P.x-QX,z=P.z;if(!qUnter(x,z)){const l=qLoch(x,z)||hypot(x-QDE.lx,z-QDE.lz)<QDE.lr+1;P.mode=92;P.hi={t:0,l};P.vy=5;SFX.squawk();SFX.drkipp();inc('drhimmel');return}
 if(qKipp(x,z)&&P.y>=QDE.y0-.01){if(now>qkZ)qkT+=dt;if(qkT>.35){qkT=0;P.mode=87;P.kr=-1;P.vy=-1;SFX.drkippab()}}else{qkT=0;if(!qKipp(x,z))qkZ=min(qkZ,now)}};
QKAM[86]=()=>6.400;QKLM[86]=()=>{if(!qErst(QKLAPS,P.x-QX,P.z))buKl()};
QMODI[87]=(dt,wx,wz,mv)=>{const d=P.kr||1,k=1-exp(-dt*2);if(d>0)P.kz=now+.1;P.vx=lerp(P.vx,wx*mv*2,k);P.vz=lerp(P.vz,wz*mv*2,k);P.x+=P.vx*dt;P.z=clamp(P.z+P.vz*dt,QDE.z-19,QDE.z+19);P.vy=clamp(P.vy+d*17*dt,-20,20);P.y+=P.vy*dt;P.pitch=0;P.sp=abs(P.vy);if(Math.random()<.4)puff(P.x,P.y+.6,P.z,1,1,1);
 if(d>0&&P.y>=QDE.y0){if(!qUnter(P.x-QX,P.z)){P.mode=92;P.hi={t:0,l:qLoch(P.x-QX,P.z)};return}P.y=QDE.y0;P.vy=0;P.mode=86;qkZ=now+1.800;SFX.dumpf();setBebe(.2);puff(P.x,P.y-.2,P.z,14,3,2)}
 else if(d<0&&P.y<=gl(P.x,P.z,P.y+1)){P.y=gl(P.x,P.z,P.y+1);P.vy=0;P.mode=0;qkZ=now+1.800;SFX.dumpf();setBebe(.2);puff(P.x,P.y+.1,P.z,14,3,2)}};
QKAM[87]=()=>7.500;
// Himmelssturz: durch das Loch auf die Wolke, über den Rand hinaus zum Strand
QMODI[92]=(dt,wx,wz,mv)=>{const h=P.hi||(P.hi={t:0,l:0});h.t+=dt;P.vy=min(24,P.vy+17*dt);P.y+=P.vy*dt;P.roll+=dt*3;P.pitch+=dt*2;P.sp=P.vy;if(h.t<1)P.kz=now+.1;if(Math.random()<.5)puff(P.x,P.y,P.z,1,1,1);
 if(h.l){P.x=lerp(P.x,QX+QWO.x,dt*2);P.z=lerp(P.z,QWO.z,dt*2);if(P.y>QWO.y+3.500){P.vy=2;P.vx=P.vz=0;toAir(0);P.vy=2;SFX.wupp();puff(P.x,QWO.y,P.z,40,5,4);if((S.s.drwolke|0)<2)toast('Eine Wolke. Hier landet, was unten fehlt.');inc('drwolke')}return}
 P.x+=wx*mv*dt*6;P.z+=wz*mv*dt*6;if(h.t>2.100&&!h.f){h.f=1;SFX.whoosh();fade(()=>{if(P.mode!==92)return;P.hi=null;P.x=QX+112+rnd(-9,9);P.z=126+rnd(-7,7);P.y=58;P.vx=P.vz=0;P.pitch=P.roll=0;toAir(1.300);P.vy=-4;wKam(.7);toast('Einmal um den Himmel herum. Der Strand fängt alle auf.')})}};
QKAM[92]=()=>11;
QTAKT.push(()=>{if(P.mode!==86&&P.mode!==87&&P.mode!==92)P.hi=null});

// ───────── Oberdrunten: zehn Häuser, Pub, Laternen. Alles hängt. Beim Bauen rechnet qOben mit y nach unten ─────────
// Baut f in einem Rahmen, der bei x/z an der Decke hängt: Alle Teile entstehen aufrecht und werden danach gespiegelt
function qOben(g,x,z,w,f){const o=bauFrei(()=>{kFrame(0,0,0,0);f()},qM,g),L=[o].flat().filter(Boolean);for(const m of L){m.position.set(QX+x,QDE.y0,z);m.rotation.set(0,w,PI,'YXZ')}return L}
const QOH=[[-112,-70,0,'w'],[-94,-71,0,'g'],[-83,-71.500,0,'r'],[-55,-73,0,'w'],[-34,-71,0,'r'],[-17,-71,0,'g'],[-112,-49,PI,'r'],[-95,-48.500,PI,'w'],[-35,-49,PI,'g'],[-17,-49,PI,'w']],QPUB=[-54,-47],QTUER=[];
QATL.push(function*(){qSchild('pub',['ZUM UMFALLEN','Pub. Bitte nach oben einschenken.'],460,110,'#7a2f2a','#ffe9b8',.78);qSchild('ober',['OBERDRUNTEN','Hier ist unten. Unten ist oben.'],460,110,'#2f5fa8','#fff',.78);qSchild('kipp',['KIPPSTELLE','Aufstehen auf eigene Gefahr'],420,100,'#ffc22e','#1d2433',.78);qSchild('loch',['Himmelsloch','Nicht hineinsehen. Es sieht zurück.'],440,100,'#fff6ea','#1d2433',.74);yield 0});
// Schild an der Decke: steht dort auf dem Kopf, damit man es kopfüber lesen kann
const qBildO=(n,x,y,z,ry,w,h)=>{const c=cos(ry)*w/2,s=sin(ry)*w/2,Y=QDE.y0-y;qAt.l.push([n,[[x+c,Y-h/2,z-s],[x-c,Y-h/2,z+s],[x+c,Y+h/2,z-s],[x-c,Y+h/2,z+s]],[sin(ry),0,cos(ry)]])};
QBAU.push(function*(g){QOB.length=QTUER.length=0;let i=0;
 for(const[x,z,w,c]of QOH){const b=7,t=6;qOben(g,x,z,w,()=>{kBox(0,0,0,b,3.300,t,QFA[c],1);kP('pri',M4(0,3.300,0,0,0,0,b+1,1.700,t+1),QFA.b,.1);kBox(0,0,t/2+.7,b,.14,1.400,QFA.h,0);for(const a of[-1,1])kBox(a*(b/2-.1),0,t/2+1.300,.14,2.500,.14,QFA.h,0);kP('box',M4(0,2.600,t/2+.8,.16,0,0,b+.2,.08,1.700),QFA.b);kBox(2,4,0,.6,1.300,.6,QFA.h,0)});
  QOB.push({x,z,b,t,h:5});const s=w?-1:1;QTUER.push([x,z+s*3]);qBildO('tuer',x,1.050,z+s*3.030,w,1.250,2.080);for(const a of[-1,1])qBildO('fen',x+a*2.300,1.800,z+s*3.030,w,1.200,1.200);if(i++%2)yield .05*i}
 const[a,b]=QPUB;qOben(g,a,b,0,()=>{kBox(0,0,4.600,12,4,.3,'#c4603f',1);for(const s of[-1,1])kBox(s*5.850,0,.6,.3,4,8.200,'#c4603f',1);kBox(0,4,.6,12.600,.3,8.600,'#4a3226',1);kBox(0,.02,.6,11.400,.08,8.100,'#c98f5a',0);for(const x of[-3.500,0,3.500]){kP('sph 12 9',M4(x,3.300,-.6,0,0,0,.26),hdr(3,2,.9));kBox(x,3.500,-.6,.04,.6,.04,'#30364d',0)}for(let i=0;i<14;i++)kCyl(-4.700+i*.72,2.050+i%2*.02,4.300,.1,.42,['#2f7d5b','#d8642e','#2f5fa8','#ffc22e'][i%4],8);kBox(0,1.950,4.300,10.800,.08,.5,QFA.h,0);kP('pri',M4(0,4.300,.6,0,0,0,12.600,2,8.600),QFA.b,.1);kBox(0,0,1.300,7,1.100,.8,QFA.h,1);kBox(0,1.100,1.300,7.400,.1,1.100,'#e2b87a',0);for(const x of[-4,4])for(const z of[-1.600])kCyl(x,0,z,.8,.8,QFA.h,12);for(let i=0;i<9;i++)kCyl(-3+i*.75,1.200,1.350,.09,.24,hdr(1.500,1.100,.3),8)});QOB.push({x:a,z:b+4.600,b:12,t:.5,h:4},{x:a,z:b+1.300,b:7,t:.8,h:1.100},{x:a-5.850,z:b+.6,b:.4,t:8.200,h:4},{x:a+5.850,z:b+.6,b:.4,t:8.200,h:4},{x:a-4,z:b-1.600,b:1.400,t:1.400,h:1},{x:a+4,z:b-1.600,b:1.400,t:1.400,h:1});yield .7;
 qBildO('pub',a,4.950,b-3.760,PI,6.600,1.550);qBildO('loch',QDE.lx+8.500,1.300,QDE.lz-8,PI*.75,3,.7);
 qOben(g,QDE.x0+6,QDE.z,PI/2,()=>{for(const s of[-1,1])kBox(s*3.300,0,0,.25,3.800,.25,QFA.h,0)});for(const w of[PI/2,-PI/2])qBildO('ober',QDE.x0+6+(w>0?.04:-.04),3.700,QDE.z,w,6.600,1.500);
 // Laternen, Wäsche und ein Baum, der wirklich hängt
 for(const[x,z]of[[-74,-56],[-74,-66],[-56,-68],[-100,-64],[-40,-57],[-22,-64],[-112,-56]])qOben(g,x,z,0,()=>{kBox(0,0,0,.16,2.900,.16,'#30364d',0);kP('sph 12 9',M4(0,3.150,0,0,0,0,.3),hdr(3,2,.9))});yield .85;
 bau(()=>{for(const[x,z]of QKIP){kFrame(QX+x,QGR,z-3.400,0);kBox(0,0,0,.14,2.200,.14,QFA.h,0)}},qM,g);for(const[x,z]of QKIP){qBild('kipp',x,QGR+2.500,z-3.300,0,2.900,.7);qBild('kipp',x,QGR+2.500,z-3.310,PI,2.900,.7)}yield 1});
QWEG_.push(()=>{QOB.length=QTUER.length=0});

// ───────── Stempeltische an der Decke und auf der Wolke, Teich, Musikkasten ─────────
const QTEI=[-28,-51.500],QMUS=[-48.800,-45.200];let qkMu=null,qkFi=null,qkMuT=-99;
QBAU.push(function*(g){const[a,b]=QPUB,T_=(i,x,z,w)=>{qOben(g,x,z,w,()=>{kBox(0,0,0,1.300,.9,.8,QFA.h,1);kBox(0,.9,0,1.400,.07,.9,'#fff6ea',0);kCyl(.25,.97,0,.11,.26,'#d8322f',10);kP('sph 10 8',M4(.25,1.280,0,0,0,0,.13),QFA.h)});qBildO('stz',x+sin(w)*.44,.55,z+cos(w)*.44,w,1.100,.4);QTI.push([i,x,QDE.y0,z]);QOB.push({x,z,b:1.100,t:1.100,h:1})};
 T_(2,-107,-55,PI);T_(3,a-3.400,b-4.900,PI);yield .3;
 bau(()=>qTisch(7,QWO.x+3.500,QWO.y,QWO.z+3,PI),qM,g);
 // Auf der Wolke liegt, was unten fehlt: Kaffeetassen, Briefe, Socken, ein Helm
 const r=rng(8),L=[];for(let i=0;i<26;i++){const u=r()*TAU,d=2.500+r()*5,x=cos(u)*d,z=sin(u)*d;L.push(i%4===0?[RBX(.5,.02,.34),'#fff6ea',M4(x,.05,z,0,r()*6,0)]:i%4===1?[cyl(.12,.09,.2,10),['#d8322f','#2f5fa8','#1fae9a'][i%3],M4(x,.1,z,0,0,i%3?PI/2:0)]:i%4===2?[RBX(.16,.06,.42),['#ffc22e','#8a5bc0','#d6197a'][i%3],M4(x,.05,z,0,r()*6,0)]:[new T.SphereGeometry(.24,12,8,0,TAU,0,PI*.5),['#ffc22e','#d8642e'][i%2],M4(x,.02,z,r(),0,r())])}
 const o=mesh(merge(L),FAB);o.position.set(QX+QWO.x,QWO.y,QWO.z);g.add(o);yield .5;
 // Teich an der Decke. Der Fisch schwimmt, als wäre nichts
 {const w=new T.Mesh(new T.CircleGeometry(2.200,28).rotateX(PI/2),patch(new T.MeshStandardMaterial({color:'#3f9fc4',roughness:.12,metalness:.1}),'druteich',{color:`diffuseColor.rgb*=.75+.5*fbm(vWP.xz*1.5+vec2(t*.3,t*.2));`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*.35;`}));w.position.set(QX+QTEI[0],QDE.y0-.05,QTEI[1]);g.add(w);
  qOben(g,QTEI[0],QTEI[1],0,()=>{for(let i=0;i<14;i++){const u=i/14*TAU;kP('sph 8 6',M4(cos(u)*2.300,.08,sin(u)*2.300,0,u,0,.38,.24,.3),i%2?'#b08a72':'#8f6c58')}});
  qkFi=mesh(merge([[sph(12,8),'#ff8a3a',M4(0,0,0,0,0,0,.16,.2,.42)],[new T.ConeGeometry(.2,.3,4),'#ffc22e',M4(0,0,-.5,PI/2,0,0,1,1,.4)],...[-1,1].map(s=>[sph(6,5),'#141018',M4(s*.13,.05,.26,0,0,0,.035)])]),FAB);g.add(qkFi)}
 qOben(g,...QMUS,0,()=>{kBox(0,0,0,1.500,2.100,.8,'#d8322f',1);kP('cyl 20 1',M4(0,2.100,0,PI/2,0,0,.75,.8,.75),'#ffc22e');kP('box',M4(0,1.500,-.42,0,0,0,1.100,.7,.04),hdr(.5,1.800,2.200));for(let i=0;i<5;i++)kP('box',M4(-.5+i*.25,.9,-.42,0,0,0,.14,.3,.05),hdr(2.200,1.200,.4))});QOB.push({x:QMUS[0],z:QMUS[1],b:1.500,t:1,h:2});for(const o of QOB)addS({t:0,x:QX+o.x,z:o.z,hx:o.b/2,hz:o.t/2,y0:QDE.y0-o.h,y1:QDE.y0,c:1,s:0});yield 1});
QWEG_.push(()=>{qkFi=null});
QTAKT.push(()=>{if(!qkFi||!(qkFi.visible=qDa(...QTEI,60)))return;const t=ck()*.8,x=cos(t)*1.300,z=sin(t*1.300)*1.100,j=max(0,sin(t*.7)-.93)*14;qkFi.position.set(QX+QTEI[0]+x,QDE.y0-.12-j*1.600,QTEI[1]+z);qkFi.rotation.set(j*2,atan2(-sin(t),1.100*cos(t*1.300)),PI,'YXZ')});

// ───────── Bewohner ─────────
QT.uschi=qTracht(()=>['#7a2f2a','#4a3226','#ffe9b8',1,3,[[LOFT([[-.42,.5,.03,0],[.3,.4,.03,.02]],10).rotateX(PI/2),'#fff6ea',M4(0,.85,.29)],[new T.SphereGeometry(.29,18,10,0,TAU,0,PI*.55),'#c9543a',M4(0,1.800,-.03,-.2)],[sph(10,8),'#c9543a',M4(0,2.120,-.08,0,0,0,.13)]],{lang:1}]);
QT.ober1=qTracht(()=>['#8a5bc0','#30364d','#ffc22e',2,1,[...qHutK('#6b4630'),[cyl(.015,.015,.5,5),'#1d2433',M4(0,1.700,.24)]]]);QT.ober2=qTracht(()=>['#5a8f3a','#c9b27a','#fff6ea',5,4,qHelm('#5a8f3a'),{lang:1}]);
const qO=(v,k,x,z,yaw,w={},o={})=>QROH.push({v,k,x,z,yaw,w,kopf:1,...o});
qO(QT.uschi,'Uschi',-54.500,-44.500,PI,{tuck:1},{name:'Uschi'});qO(QT.ober1,'gast',-51.700,-46.900,0,{ess:1});qO(QT.ober2,'gast',-56.800,-46.900,0,{lach:1});qO(QT.dorf1,'gast',-59,-50.300,PI/2,{ess:1});qO(QT.reis2,'gast2',-49,-50.200,-PI/2,{panik:1});
qO(QT.ober2,'ober',-100,-66.500,.6,{hark:1});qO(QT.ober1,'ober',-78,-61.500,2,{zeig:1});qO(QT.ober1,'ober',-24,-49.500,-PI/2,{sit:1,uh:.1},{sitzt:1});qO(QT.reis1,'gast2',-73.500,-64,1.100,{buch:1});
QROH.push({v:QT.ober2,k:'ober',kopf:1,p:[[-116,-60],[-76,-60]],sp:1.300,w:{}},{v:QT.ober1,k:'ober',kopf:1,p:[[-54,-60],[-13,-60]],sp:1.200,ab:7,w:{}});for(let i=0;i<2;i++)QROH.push({v:QT.kind,k:'kind',kopf:1,kr:[-40,-62,2.600],ph0:i*3,sp:2.500,sc:.66,w:{}});
Object.assign(QSA,{
 ober:[['Sie hängen gut. Zum ersten Mal hier?','Die da unten laufen alle kopfüber. Man gewöhnt sich an den Anblick.','Wenn es regnet, regnet es bei uns hinaus.','Mein Schirm ist ein Eimer.'],['Fast wäre ich hinuntergefallen! Also hinauf!','Achtung, da geht es bergab! In den Himmel!']],
 gast:[['Der Sprudel hier hat Zug.','Ich bleibe noch auf einen. Der Boden auch.','Prost! Bitte zielen!'],['Mein Glas! Es ist jetzt ein Meteorit!','Noch einen! Aua!']],
 gast2:[['Ich schaue NICHT hinunter. Oder hinauf.','Im Prospekt stand: Zimmer mit Aussicht nach allen Seiten.'],['Ich will zurück auf den Boden! Auf den anderen!']],
 Uschi:[['Bei mir fällt das Trinkgeld in den Schoss. Bauartbedingt.','Der Vorgänger hat den Ausgang verwechselt. Wir winken ihm manchmal. Er kommt alle neunzig Minuten vorbei.','Bitte das Glas immer verkehrt herum halten. Also richtig.'],['Lokalrunde! Um mich herum!','Zapfenstreich! Wörtlich!']]});
QREDE.Uschi=()=>{const n=S.dk|0;if(drRede(4))return true;if(n===3){rede('Uschi Unterdach',['Ein Brief? Für Oberdrunten? Das kann jeder sein.','Klopfen Sie an vier Türen. Dann wissen alle, dass Sie da sind. Das ist hier dasselbe wie Zustellen.']);return true}if(n===4){rede('Uschi Unterdach',drF()?['Zehn Sätze! Ich habe jeden an der Decke gespürt. Also am Boden.','Jetzt zum Brigadier. Nicken Sie viel.']:['Das Känguru steht beim Bahnhof. Unten. Springen, genau wenn es aufkommt.','Der Pöstler nimmt es nie. Ihm wird davon schlecht.']);return true}return false};
qWart.push(()=>(S.dk|0)===3&&drF()?'Uschi':'');

// ───────── Aktionen: Türen, Sprudel, Musik, Teich, Himmelsloch ─────────
const QKL=['«Post? Für mich? Bitte unter der Tür durch. Also über der Tür.»','«Moment, ich hänge gerade.»','«Wir kaufen nichts. Es fällt uns sowieso alles hinaus.»','«Haben Sie die Schuhe abgetreten? An der Decke?»','«Ein Brief! Nach acht Jahren! Er ist an die Nachbarin.»','«Niemand da! Alle ausgeflogen. Vorgestern.»','«Kommen Sie herein, aber halten Sie sich fest.»','«Falsche Tür. Probieren Sie die links. Von Ihnen aus rechts.»','«Oh, Besuch von unten! Sagt man oben oder unten?»','«Pst. Das Baby schläft auf der Lampe.»'];let qkTu=new Set();
QCTX.push((x,z)=>{if(P.mode!==86)return null;
 for(let i=0;i<QTUER.length;i++){const[a,b]=QTUER[i];if(qNah(a,b+(b<-60?.9:-.9),QDE.y0)<1.500)return{l:'Anklopfen',k:i,f:()=>{SFX.klick();setTimeout(()=>SFX.klick(),160);setTimeout(()=>SFX.murmel(),420);toast(QKL[i%QKL.length]);puff(QX+a,QDE.y0-1,b,6,1,1);if(!qkTu.has(i)){qkTu.add(i);if(qkTu.size===QTUER.length)qkTu.clear();inc('drtuer');gain(6)}else if(Math.random()<.4){P.vx=0;P.vz=(b<-60?1:-1)*7;toast('Die Tür geht auf. Schwungvoll.')}}}}
 if(qNah(-53.300,-46.700,QDE.y0)<1.700&&!(P.spT>now))return{l:'Holundersprudel (2 Stäbli)',f:()=>{if((CY().g|0)<2){SFX.no();toast('Uschi schenkt auch nach oben nichts.');return}geld(-2);P.spT=now+5;S.en=min(magen(),S.en+30);SFX.eat();inc('drsprudel');toast(pick(['Der Sprudel trinkt sich von selbst. Hinauf.','Prickelt bis in die Flossen.','Ein Schluck, und der Boden ruft.']));setTimeout(()=>{if(P.mode===86){SFX.hicks?.();P.vy=-10.500;P.y-=.05;puff(P.x,P.y-.4,P.z,16,2,2)}},1100)}};
 if(qNah(QMUS[0],QMUS[1]-1.200,QDE.y0)<1.500)return{l:'Musik an',f:()=>qAct('qkm')};
 if(qNah(...QTEI,QDE.y0)<3)return{l:'Ins Wasser fassen',f:()=>{if(P.teT>now){toast('Der Fisch schaut dich an. Von oben herab.');return}P.teT=now+30;SFX.splash();inc('drteich');if((S.fi|0)<capFi()){S.fi=(S.fi|0)+1;klSpeich();toast('Ein Fisch! Er fällt dir entgegen.')}else toast('Nass. Der Teich tropft nach oben zurück.')}};
 if(hypot(x-QDE.lx,z-QDE.lz)<QDE.lr+2.300)return{l:'Hineinrufen',f:()=>{SFX.juhu();setTimeout(()=>{SFX.murmel();toast(pick(['Das Echo antwortet: «Wir haben geschlossen.»','Es ruft zurück. Mit einer anderen Stimme.','Echo: «… drunten … runten … unten … Sie sind falsch verbunden.»']))},900)}};
 return null});
QCTX.push(()=>P.mode<2&&P.y>QWO.y-1&&qNah(QWO.x,QWO.z,QWO.y)<QWO.r?{l:'Im Verlorenen wühlen',f:()=>{if(P.wuT>now){toast('Nur Wolke. Fühlt sich an wie Montag.');return}P.wuT=now+20;SFX.blaett();inc('drfund');const i=Math.random()*4|0;if(!i)geld(4);if(i===1)S.en=min(magen(),S.en+20);toast(['Vier Stäbli Trinkgeld. Von Uschi?','Ein halbes Sandwich. Noch in der Luft frisch.','Eine Socke. Nur eine. Hier sind also alle.','Ein Brief: «Lieber Rolf, bitte hör auf.»'][i])}}:null);
QEV.qkm=()=>{qkMuT=now;if(P.y>12&&hypot(P.x-QX-QMUS[0],P.z-QMUS[1])<40){for(let i=0;i<16;i++)tone([262,330,392,330,294,349,440,349][i%8]*(i>7?1.500:1),0,.16,.18,'square',i*.2,.005);inc('drtanz')}};
QTAKT.push(()=>{const t=now-qkMuT<5;for(const o of QLEUT)if(o.k==='gast'||o.k==='gast2')o.haltung=t?{up:1,ess:0,lach:0,hark:0}:null;if(t)for(const o of QLEUT)if(o.k==='gast'&&Math.random()<.03)puff(o.x,o.y-2.200,o.z,2,1,1)});

// Kapitel 3 bis 5 melden hier, dass sie fertig sind. Die andern machen es dort, wo man sie spielt
let qkFe=0;QTAKT.push(()=>{const n=S.dk|0;if(n<3||n>5){qkFe=0;return}if(!drF())qkFe=n;else if(qkFe===n){qkFe=0;setTimeout(()=>{if((S.dk|0)===n&&QLM){SFX.fanfare();toast(DKA[n].f,1)}},1400)}});
// Kapitel 3 auf der Karte: unten die Kippstellen, oben die Türen, danach Uschis Pub
QZIEL.push(dot=>{if((S.dk|0)!==3)return;const r=5+sin(now*5);if(drF())dot(QX+QPUB[0],QPUB[1],'#ffc22e',r,'#fff');else if(P.mode===87)QTUER.forEach(([a,b],i)=>{if(!qkTu.has(i))dot(QX+a,b,'#ffc22e',3.500,'#fff')});else for(const[a,b]of QKIP)dot(QX+a,b,'#ffc22e',4,'#fff')});
