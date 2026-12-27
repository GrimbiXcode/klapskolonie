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
QMODI[86]=(dt,wx,wz,mv,wy)=>{P.kz=now+.1;const x0=P.x,z0=P.z,v=(3.700+stage()*.35)*(1+rk('fuss')*.12)*boost()*mv;P.vx=lerp(P.vx,wx*v,1-exp(-dt*9));P.vz=lerp(P.vz,wz*v,1-exp(-dt*9));if(mv)P.yaw+=adiff(wy,P.yaw)*min(1,dt*10);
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
 const[a,b]=QPUB;qOben(g,a,b,0,()=>{kBox(0,0,3.500,12,4,2.500,'#7a2f2a',1);for(const s of[-1,1])kBox(s*5.850,0,0,.3,4,7,'#7a2f2a',1);kBox(0,4,.6,12.600,.3,8.600,'#4a3226',1);kP('pri',M4(0,4.300,.6,0,0,0,12.600,2,8.600),QFA.b,.1);kBox(0,0,1.300,7,1.100,.8,QFA.h,1);kBox(0,1.100,1.300,7.400,.1,1.100,'#e2b87a',0);for(const x of[-4,4])for(const z of[-1.600])kCyl(x,0,z,.8,.8,QFA.h,12);for(let i=0;i<9;i++)kCyl(-3+i*.75,1.200,1.350,.09,.24,hdr(1.500,1.100,.3),8)});QOB.push({x:a,z:b-3.500,b:12,t:2.500,h:4},{x:a,z:b-1.300,b:7,t:.8,h:1.100});yield .7;
 qBildO('pub',a,4.950,b+3.720,0,6.600,1.550);qBildO('pub',a,4.950,b-4.900,PI,6.600,1.550);
 qOben(g,QDE.x0+6,QDE.z,PI/2,()=>{for(const s of[-1,1])kBox(s*3.300,0,0,.25,3.800,.25,QFA.h,0)});for(const w of[PI/2,-PI/2])qBildO('ober',QDE.x0+6+(w>0?.04:-.04),3.700,QDE.z,w,6.600,1.500);
 // Laternen, Wäsche und ein Baum, der wirklich hängt
 for(const[x,z]of[[-74,-56],[-74,-66],[-56,-68],[-100,-64],[-40,-57],[-22,-64],[-112,-56]])qOben(g,x,z,0,()=>{kBox(0,0,0,.16,2.900,.16,'#30364d',0);kP('sph 12 9',M4(0,3.150,0,0,0,0,.3),hdr(3,2,.9))});yield .85;
 bau(()=>{for(const[x,z]of QKIP){kFrame(QX+x,QGR,z-3.400,0);kBox(0,0,0,.14,2.200,.14,QFA.h,0)}qTischO=null},qM,g);for(const[x,z]of QKIP){qBild('kipp',x,QGR+2.500,z-3.300,0,2.900,.7);qBild('kipp',x,QGR+2.500,z-3.310,PI,2.900,.7)}yield 1});
let qTischO=null;
QWEG_.push(()=>{QOB.length=QTUER.length=0});
