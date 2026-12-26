// ═════════ Pistenleben: Folgen eines Klapses am Skiberg, Ereignisse, Unfug mit dem Pistenbully ═════════
SK.gross={b:5,n:'Kugel\u00adfahrer',m:3,r:'lawi',o:'berg',q:()=>S.s.psam,g:'M12 13m-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0M9 10l-4-6M15 10l4-6M12 6V2M8 15c2 2 6 2 8 0'};
Object.assign(LBT,{abladen:'Gäste abladen',pbkap:'Pistenbully kapern',aufsitz:'Aufsitzen'});
BMO.add(51);
const leer_=o=>!o.re&&!o.pb&&!o.kg;
const WERP=id=>id===NET.me?P:remotes.get(id);
for(const q of SKF){q.hs=0;q.x=q.y=q.z=0;q.sc=q.hu?q.kid?.66:1.04:.82}
LEU.forEach((o,i)=>{o.n=i;o.sc=o.sc||o.g.scale.x;o.kid=o.sc<.8;o.hs=o.hs||0});
const LEUTE=()=>[LEU,SKF];

// ───────── Requisiten: Schneekugeln, Schneemänner, Würfe ─────────
const SNOM=new T.MeshStandardMaterial({color:'#f2f6ff',roughness:.9,flatShading:true}),KUPG=(()=>{const g=new T.IcosahedronGeometry(1,3),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.05*sin(x*7+y*3)*sin(z*6+1)+.03*sin(y*13);p.setXYZ(i,x*k,y*k,z*k)}g.computeVertexNormals();return g})();SHARED.add(KUPG);
const KUP=Array.from({length:12},()=>{const m=mesh(KUPG,SNOM);m.visible=false;BGG.add(m);return m});let kuI=0;
const kuAn=(x,y,z,r,w,yaw)=>{const m=KUP[kuI++];if(!m)return;m.visible=true;m.position.set(x,y,z);m.scale.setScalar(r);m.rotation.set(w,yaw,0,'YXZ')};
const MANG=merge([[KUPG,'#f4f7ff',M4(0,.5,0,0,0,0,.62)],[KUPG,'#f4f7ff',M4(0,1.25,0,0,1,0,.46)],[KUPG,'#f4f7ff',M4(0,1.85,0,0,2,0,.33)],[new T.ConeGeometry(.06,.36,8),'#ff8a2a',M4(0,1.85,.42,PI/2)],[cyl(.24,.24,.3,16),'#20243a',M4(0,2.25,0)],[cyl(.38,.38,.04,16),'#20243a',M4(0,2.1,0)],[SPH,'#10131f',M4(-.12,1.95,.28,0,0,0,.04)],[SPH,'#10131f',M4(.12,1.95,.28,0,0,0,.04)],...[-1,1].map(s=>[cyl(.02,.03,.7,5),'#6b4a30',M4(s*.65,1.45,0,0,0,-s*1.1)])]);SHARED.add(MANG);
const MAN=Array.from({length:5},()=>{const m=mesh(MANG);m.visible=false;BGG.add(m);return m});let maI=0;
const WBN=26,wbM=IM(SPH,WBN,SNOM),WBpi=Array.from({length:WBN},()=>({t:0}));wbM.frustumCulled=false;BGG.add(wbM);for(let i=0;i<WBN;i++)hideI(wbM,i);let wbI=0;
function wirf(o,q,str=1){const x=o.x,y=o.y+1.5*o.sc,z=o.z,tx=q.x+(q.vx||0)*.4+rnd(-.5,.5),tz=q.z+(q.vz||0)*.4+rnd(-.5,.5),d=hypot(tx-x,tz-z)||1,t=max(.35,d/15);Object.assign(WBpi[wbI=(wbI+1)%WBN],{x,y,z,vx:(tx-x)/t,vz:(tz-z)/t,vy:(q.y+.7-y)/t+6.5*t,t:t+1.2,q,s:str});o.wt=now;sfxAt('swing',x,z,40,.7)}
function wbTickpi(dt){let an=0;WBpi.forEach((b,i)=>{if(b.t<=0){if(b.an){b.an=0;hideI(wbM,i);an=1}return}an=b.an=1;b.t-=dt;b.vy-=13*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;let h=b.t<=0||b.y<HBg(b.x,b.z);
  if(play&&hypot(P.x-b.x,P.z-b.z)<.8&&b.y>P.y-.2&&b.y<P.y+1.8&&[0,1,2,19,20,21].includes(P.mode)){h=1;inc('pball');if(P.mode===19||P.mode===21||P.mode<2){P.vx+=b.vx*.22;P.vz+=b.vz*.22}shake=max(shake,.12);SFX.schnee();if(b.s>1&&P.mode===0){P.mode=2;P.flatT=.5;P.vy=2.4;P.y+=.05}}
  if(!h&&b.q!==P&&b.q.sc&&hypot(b.q.x-b.x,b.q.z-b.z)<.7&&b.y<b.q.y+2){h=1;b.q.ge=now+.5}
  if(h){b.t=0;puff(b.x,b.y,b.z,9,2.4,2);sfxAt('schnee',b.x,b.z,40,.6);return}D.position.set(b.x,b.y,b.z);D.rotation.set(0,0,0);D.scale.setScalar(.15);D.updateMatrix();wbM.setMatrixAt(i,D.matrix)});if(an)wbM.instanceMatrix.needsUpdate=true}

// ───────── Folgen eines Klapses ─────────
// 0 Schneekugel, 1 Kopf im Schnee, 2 Rache, 3 Rakete, 4 Bauchrutscher, 5 Tanz, 6 weitergeben, 7 Schneemann, 8 fliegt an ein Ziel
const PFD=[4.8,4.9,5.4,5.8,4.2,4.6,3.4,7.5,4],PFT=[['Ich roooolle!','Weg da! Weg daaa!','Wer hat die Bremse?'],['Mpfff!','Hmpf hm mpf!','Dunkel. Kalt. Still.'],['SO NICHT!','Jetzt gibts Schnee!','Komm du nur her!'],['HUIIIIII!','Ich seh mein Haus!','Ohne Ticket!'],['Juhuuu, nochmals!','Bauch ist der neue Ski!'],['Holladihooo!','Mein Kreuz! Es ist wieder gut!'],['Das geb ich weiter!','Nicht bei mir!'],['…','(knirsch)','Ich bin jetzt Schneemann.'],['Waaaah!','Bitte wendeeen!','Ist das im Skipass drin?']];
const PKT=['Nochmals! Nochmals!','Juhuuu!','Mami, schau!'],PZT=['Hahaha!','Hast du das gesehen?','Neun Komma fünf!','Das kommt auf Instagram.','Isch das versichert?','Schöne Haltung!','Ich will auch!'];
const folgeP=o=>{if(apres()&&!o.kid)return 6;const r=Math.random();if(o.kid)return r<.4?4:r<.65?7:r<.85?0:5;return r<.2?0:r<.36?1:r<.53?2:r<.68?3:r<.75?4:r<.81?5:r<.93?6:7};
function hangab(x,z,dx,dz,n=44){const l=[[x,z]];let vx=dx,vz=dz;for(let i=0;i<n;i++){const[a,b]=gradG(x,z,HBg(x,z)),s=hypot(a,b);if(s<.05&&i>8)break;vx=vx*.86-a*.75;vz=vz*.86-b*.75;const v=hypot(vx,vz)||1;x+=vx/v*.62;z+=vz/v*.62;if(x-BGX<12||!inG(x,z))break;l.push([x,z])}return l}
function reak(o,k,dx,dz,by,zi){const l=hypot(dx,dz)||1;dx/=l;dz/=l;const R=o.re={k,t:now,dx,dz,by,x:o.x,y:o.y,z:o.z,w:o.yaw||0,D:PFD[k],p:0,s:o.n??o.i};o.pb=o.kg=null;
 if(k===0||k===4)R.l=hangab(o.x,o.z,dx,dz,k?34:44);
 if(k===3)zi=[o.x+dx*(17+R.s%5*2),o.z+dz*(17+R.s%5*2)];if(k===1)zi=[o.x+dx*1.8,o.z+dz*1.8];
 if(zi){R.zx=zi[0];R.zz=zi[1];R.zy=HBg(...zi);const d=hypot(R.zx-o.x,R.zz-o.z);R.T=k===1?.5:k===3?2.5:clamp(d/11,.7,2.6);R.H=k===1?1.4:k===3?15:2+d*.28;if(k===8)R.D=R.T+(R.s%3===0?1.6:2.8);if(k===3)R.D=R.T+3}
 if(k===6){let b=null,bd=12;for(const L of LEUTE())for(const q of L)if(q!==o&&leer_(q)&&q.x){const d=hypot(q.x-o.x,q.z-o.z);if(d<bd){bd=d;b=q}}R.q=b;if(!b)R.k=2,R.D=PFD[2]}
 o.fl=now+R.D;sag_(o,pick(o.kid?PKT:PFT[R.k]))}
function zeugen(o,n=4){let k=0;for(const L of LEUTE())for(const q of L)if(q!==o&&leer_(q)&&k<n&&q.x&&hypot(q.x-o.x,q.z-o.z)<12){k++;q.la=now+2.2+k*.2;q.lz=o;if(Math.random()<.45)setTimeout(()=>{if(leer_(q))sag_(q,pick(PZT))},400+k*330)}}
// Klaps ausrichten: dieselbe Folge bei allen
function pHau(o,g,dx,dz,k){const i=g?o.i:o.n;act('pkl',g,i,k??folgeP(o),r2(dx),r2(dz))}
function poseP(o,dt,hx,hy,hz,hw){ // liefert Lage und Haltung, oder null, wenn alles vorbei ist
 const w={yaw:hw,rx:0,rz:0,cy:0,a:[0,0],az:[.14,-.14],l:[0,0],hop:0};
 if(o.pb){const B=PB[o.pb.i];if(!B||!B.own){absteig(o);return poseP(o,dt,hx,hy,hz,hw)}const s=PBS[o.pb.s%PBS.length],S_=sin(B.yaw),C=cos(B.yaw),n=o.pb.s,j=min(1,(now-o.pb.t)*2.5),wk=sin(now*7+n*2)*min(1,abs(B.v)*.12);
  o.x=lerp(o.pb.x,B.x+S_*s[2]+C*s[0],j);o.z=lerp(o.pb.z,B.z+C*s[2]-S_*s[0],j);o.y=lerp(o.pb.y,B.y+(B.hop||0)+s[1]-sin(B.pt||0)*-s[2],j)+sin(j*PI)*2;w.yaw=B.yaw+s[3];w.rz=wk*.14;w.rx=n%5===3?PI:n%4===1?-1.2:0;w.cy=n%5===3;w.a=n%3?[-2.6+wk,-2.6-wk]:[-1.2,-1.2+wk];w.l=n%5===3?[.6+wk,-.5-wk]:n%4===1?[0,0]:[-1.45,-1.45];w.up=n%5!==3&&n%4!==1?-.55*o.sc:0;return w}
 if(o.kg){const K=o.kg.k,c=kugOrt(K);if(!c){const a=o.kg.s*2.4,q=o.kg;reak(o,8,cos(a),sin(a),null,[clamp(o.x+cos(a)*(5+q.s%4*2),BGX+14,560),o.z+sin(a)*(5+q.s%4*2)]);return poseP(o,dt,hx,hy,hz,hw)}
  const a=c.w+o.kg.s*1.7,q=sin(o.kg.s*2.3)*.7,f=sqrt(1-q*q);o.x=c.x+sin(c.yaw)*sin(a)*c.r*f*.8+cos(c.yaw)*q*c.r*.8;o.z=c.z+cos(c.yaw)*sin(a)*c.r*f*.8-sin(c.yaw)*q*c.r*.8;o.y=c.y+cos(a)*c.r*f*.8;w.yaw=c.yaw;w.rx=a;w.rz=-q;w.a=[-2.4+sin(now*13)*.4,-2.4-sin(now*13)*.4];w.l=[sin(now*12)*.5,-sin(now*12)*.5];w.ur=1;return w}
 const R=o.re;if(!R)return null;const u=now-R.t,k=R.k;let x=R.x,z=R.z,y=0;
 if(u<R.D){
  if(k===0||k===4){const T_=k?3.2:3.5,f=clamp(u/T_,0,1),e=f*f*(1.9-.9*f)*(R.l.length-1),i=min(R.l.length-2,e|0);if(R.l.length>1){const p=R.l[i],q=R.l[i+1];x=lerp(p[0],q[0],e-i);z=lerp(p[1],q[1],e-i);w.yaw=R.w=atan2(q[0]-p[0],q[1]-p[1])}
    if(f<1){if(k===0){const r=(.55+.75*f)*o.sc;w.kr=r;w.rx=u*u*2.6+u*3;w.cy=1;y=r*.75-.9*o.sc;w.a=[-2.5+sin(now*17)*.5,-2.5-sin(now*17)*.5];w.l=[sin(now*15)*.7,-sin(now*15)*.7];if(R.by===NET.me&&u>.35)kegel(o,x,z,R)}else{w.rx=PI/2-.1;y=.22;w.a=[-2.9,-2.9];w.l=[sin(now*18)*.35,-sin(now*18)*.35]}if(Math.random()<dt*24)puff(x,HBg(x,z)+.15,z,1,1.8,1.6)}
    else{if(k===0&&!R.p){R.p=1;puff(x,HBg(x,z)+.8,z,34,4.5,4.5);sfxAt('schnee',x,z,60,1.2)}w.yaw+=sin(u*5)*.5;w.rz=sin(u*6)*.16;w.a=[-.4,-.4];w.az=[.6,-.6]}}
  else if(k===1||k===3||k===8){const f=clamp(u/R.T,0,1);x=lerp(R.x,R.zx,f);z=lerp(R.z,R.zz,f);const g=HBg(x,z);y=lerp(R.y,R.zy,f)-g+R.H*4*f*(1-f);w.yaw=atan2(R.dx,R.dz);if(f<1){w.cy=1;w.rx=k===1?PI*f:u*(k===3?9:7);w.a=[-2.7,-2.7];w.az=[.7,-.7];w.l=[sin(now*16)*.6,-sin(now*16)*.6];if(k===3&&Math.random()<dt*50)puff(x,g+y+.6,z,2,.7,-1,1,1.1)}
    else{const v=u-R.T,L=R.D-R.T,steh=k===8&&R.s%3===0;if(!R.p){R.p=1;puff(x,g+.3,z,30,4,5);sfxAt('dumpf',x,z);if(steh)sag_(o,pick(['Zehn Punkte!','Gestanden!','Nochmals!']));if(hypot(x-P.x,z-P.z)<20)shake=max(shake,.1)}
     if(steh){w.a=[-2.9,-2.9];w.az=[.4,-.4];w.hop=abs(sin(v*7))*.25}else{const b=sst(L-.5,L-.1,v);w.rx=PI*(1-b);w.bur=1-b;w.a=[-2.6,-2.6];w.l=[sin(now*14)*.75,-sin(now*14)*.75];if(b>0&&R.p<2){R.p=2;sfxAt('plopp',x,z,60,1.3);puff(x,g+.3,z,14,2.4,4)}}}}
  else if(k===2){const q=WERP(R.by);if(u<.9){w.rx=-PI/2*sst(0,.15,u)*(1-sst(.6,.9,u));w.lie=w.rx?1:0}else{if(q)w.yaw=o.yaw+adiff(atan2(q.x-x,q.z-z),o.yaw)*min(1,dt*9);w.hop=abs(sin(u*13))*.12;const v=((u-.9)%.95)/.95;w.a=[-.5,v<.55?-2.9*v/.55:lerp(-2.9,.3,min(1,(v-.55)*6))];const n=(u-.9)/.95|0;if(v>.6&&R.p<=n&&q){R.p=n+1;wirf({x,y:HBg(x,z),z,sc:o.sc},q,n>2?2:1);if(n===1){sag_(o,pick(['Alle auf den Pinguin!','Helft mir!']));for(const L of LEUTE())for(const p of L)if(p!==o&&leer_(p)&&hypot(p.x-x,p.z-z)<11){p.sw=now+4;p.sq=q}}}}}
  else if(k===5){w.yaw=o.yaw+dt*3.5*sin(u*2.4);w.hop=abs(sin(u*7))*.28;w.a=sin(u*7)>0?[-2.7,.4]:[.4,-2.7];w.az=[.4,-.4];w.l=[max(0,sin(u*7))*-1.1,max(0,-sin(u*7))*-1.1];if(!R.p){R.p=1;hearts(x,R.y+2,z,6);sfxAt('jodel',x,z,60)}}
  else if(k===6){const q=R.q,f=sst(.5,1.7,u),d=hypot(q.x-R.x,q.z-R.z)||1,e=f*max(0,d-1);x=R.x+(q.x-R.x)/d*e;z=R.z+(q.z-R.z)/d*e;w.yaw=atan2(q.x-R.x,q.z-R.z);w.lf=f>0&&f<1?1:0;w.a=[-.4,u>1.6&&u<2.1?lerp(-1.8,.8,(u-1.6)*2):-1];w.az=[.2,u>1.6&&u<2.1?-1.3:-.2];if(u>1.8&&!R.p){R.p=1;sfxAt('slap',x,z);if(R.by===NET.me&&leer_(q)){const g=SKF.includes(q)?1:0,r=Math.random();pHau(q,g,q.x-R.x,q.z-R.z,r<.55?6:r<.7?2:r<.85?0:3);kette('Klaps weitergegeben')}}if(u>2.1)w.a=[-1.4+sin(u*12)*.2,-1.4-sin(u*12)*.2]}
  else if(k===7){if(u<.5){w.a=[-2,-2]}else{w.man=1;w.yaw=hw;const f=sst(2.5,7.3,u);x=lerp(R.x,hx,f);z=lerp(R.z,hz,f);w.hop=u>2.4?abs(sin(u*8))*.5:0;if(!R.p){R.p=1;puff(x,R.y+1,z,30,3,4);sfxAt('schnee',x,z)}}}
  o.x=x;o.z=z;o.y=HBg(x,z)+y;R.ex=x;R.ez=z;return w}
 // Zurückrennen
 if(R.ex===undefined){R.ex=R.zx??(R.l?R.l.at(-1)[0]:R.x);R.ez=R.zz??(R.l?R.l.at(-1)[1]:R.z)}
 const d=hypot(hx-R.ex,hz-R.ez),T_=clamp(d/6.5,.3,7),f=(u-R.D)/T_;if(f>=1||d<.3){o.re=null;o.fl=0;return null}
 o.x=lerp(R.ex,hx,f);o.z=lerp(R.ez,hz,f);o.y=HBg(o.x,o.z);w.yaw=atan2(hx-R.ex,hz-R.ez);w.lf=1.7;if(Math.random()<dt*9)puff(o.x,o.y+.1,o.z,1,1.4,1.2);return w}
// Rollende reissen andere mit
function kegel(o,x,z,R){for(const[g,L]of LEUTE().entries())for(const q of L)if(q!==o&&leer_(q)&&hypot(q.x-x,q.z-z)<1.7&&now>(q.kt_||0)){q.kt_=now+1;pHau(q,g,R.dx,R.dz,0);kette('Mitgerissen')}}
function anzieh(G,w,o,dt){const g=G.g,b=G.b,c=cos(w.rx),s=sin(w.rx),pv=w.cy||w.ur?1:0;if(w.man){g.visible=false;const m=MAN[maI++];if(m){m.visible=true;m.position.set(o.x,o.y+w.hop,o.z);m.rotation.set(0,w.yaw,sin(now*8)*.08);m.scale.setScalar(o.sc)}return}
 g.visible=true;o.yaw=w.yaw;g.position.set(o.x,o.y+w.hop+(w.up||0),o.z);g.rotation.set(0,w.yaw,w.rz,'YXZ');b.rotation.x=w.rx;b.position.set(0,w.ur?-c*1:pv?1-c:w.bur!==undefined?1.2*w.bur*(1-c)/2:w.lie?.3:w.rx>1&&w.rx<2?.25:0,pv?-s:0);
 let a0=w.a[0],a1=w.a[1],l0=w.l[0],l1=w.l[1];if(w.lf){o.ph=(o.ph||0)+dt*11*w.lf;const q=sin(o.ph);a0=-q*1.1;a1=q*1.1;l0=q*1.05;l1=-q*1.05;b.position.y=abs(q)*.1;b.rotation.x=.18}
 G.p[0].rotation.set(a0,0,w.az[0]);G.p[1].rotation.set(a1,0,w.az[1]);G.p[2].rotation.x=l0;G.p[3].rotation.x=l1;if(w.kr)kuAn(o.x,o.y+.9*o.sc,o.z,w.kr,w.rx,w.yaw);if(!w.up&&!w.ur)blob(o.x,HBg(o.x,o.z),o.z,.5)}

// ───────── Fussvolk ─────────
const LSA=['Wo ist meine Gondel?','Eine Stange Ovo wär fein.','Früher war mehr Schnee.','Ist das ein echter Pinguin?','Ich hab nur blaue Pisten.','Mein Skischuh drückt.','Mittag! Endlich Rösti.','Wer hat meine Skier?'],LSG=['Lächeln!','Noch eins mit Pinguin!'],LSF=['Pizza! PIZZA!','Bin ich schon unten?','Der Boden ist aber nah.'],LSJ=['Achtung, Pistenbully!','Aus dem Weg!','Der hat keinen Ausweis!'];
let laT=0;
function leuTick(dt){const tz=apres(),cx=cam.position.x,cz=cam.position.z;
 for(const o of LEU){let hx,hy,hz,hw,geh=0;if(!leer_(o))o.hs+=dt;
  if(!o.st){const s=WG[o.k],n=s.length-1;const lauf=!(o.la>now)&&!(o.sw>now)&&!tz&&!(o.ho>now);if(!lauf&&leer_(o))o.hs+=dt;geh=lauf;let u=((ck()-o.hs)*(o.sc<.8?1.15:.95+(o.i%3)*.12)/.8+o.i*17)%n;if(u<0)u+=n;const i=u|0,f=u-i,p=s[i],q=s[i+1];[hx,hz]=bw(lerp(p[0],q[0],f),lerp(p[1],q[1],f));hy=gl(hx,hz,HB(hx,hz)+.6);hw=atan2(q[0]-p[0],q[1]-p[1])}
  else{hx=o.hx;hy=o.hy_;hz=o.hz;hw=o.w0}
  const w=poseP(o,dt,hx,hy,hz,hw);if(w){o.g.visible=true;anzieh(o,w,o,dt);continue}
  o.x=hx;o.y=hy;o.z=hz;if((hx-cx)**2+(hz-cz)**2>9000){o.g.visible=false;continue}
  const v={yaw:o.yaw+adiff(hw,o.yaw)*min(1,dt*5),rx:0,rz:0,a:[0,0],az:[.14,-.14],l:[0,0],hop:0},d=hypot(P.x-hx,P.z-hz),t=now+o.n*1.7,schau=q=>v.yaw=o.yaw+adiff(atan2(q.x-hx,q.z-hz),o.yaw)*min(1,dt*6);
  if(o.ho>now){v.hop=abs(sin((o.ho-now)*6))*.7;v.a=[-2.9+sin(now*20)*.2,-2.9-sin(now*20)*.2];v.az=[.5,-.5]}
  else if(o.ge>now){v.rx=-.35;v.a=[-1.5,-1.5]}
  else if(o.sw>now&&o.sq){schau(o.sq);const c=(t*1.1)%1;v.a=[-.4,c<.6?-2.9*c/.6:.2];if(c>.6&&now-(o.wt||0)>.8)wirf(o,o.sq)}
  else if(tz){const c=ck()*7.6+o.n;v.yaw=o.yaw+dt*sin(ck()+o.n)*2;v.hop=abs(sin(c/2))*.24;v.a=o.n%3?[-2.6+sin(c)*.4,-2.6-sin(c)*.4]:[sin(c)*1.4-1,-sin(c)*1.4-1];v.rz=sin(c/2)*.12}
  else if(o.la>now&&o.lz){schau(o.lz);v.hop=abs(sin(now*9+o.n))*.14;v.a=o.n%2?[-2.5+sin(now*14)*.4,-2.5-sin(now*14)*.4]:[-.3,-1.6]}
  else if(o.st){const r=o.ro;if(r==='b'){const q=LEU[o.geg],c=(t*.35+o.n*.21)%1;if(leer_(q))schau(q);v.a=[-.3,c<.5?-1*c:c<.7?-2.8*(c-.2)*2:-.2];if(c>.7&&now-(o.wt||-9)>1.6&&d<70&&leer_(q))wirf(o,play&&d<9&&Math.random()<.3?P:q);if(c<.35)v.rx=.45}
    else if(r==='a'){const c=(ck()*.16+o.n*.37)%1;if(c<.45){v.rz=sin(t*5)*.12;v.az=[1.1,-1.1];v.a=[sin(t*7)*.5,-sin(t*7)*.5]}else if(c<.8){v.rx=-PI/2*sst(.45,.48,c);v.lie=1;v.a=[-1.5+sin(t*6)*.3,-1.5];v.l=[sin(t*5)*.4,-sin(t*5)*.4];if(!o.um){o.um=1;puff(hx,hy+.2,hz,12,2.5,2);if(d<30)sag_(o,pick(LSF))}}else{o.um=0;v.rx=-PI/2*(1-sst(.8,.93,c));v.lie=v.rx<-.2}}
    else if(r==='g'){v.a=[-.3,-1.75];v.az=[.14,.2];v.yaw=o.yaw+adiff(d<9&&play?atan2(P.x-hx,P.z-hz)+PI:hw,o.yaw)*min(1,dt*3);if(sin(t*.8)>.96&&!o.bl_){o.bl_=1;if(d<60)puff(hx,hy+2.1,hz,2,.4,.4)}else if(sin(t*.8)<0)o.bl_=0}
    else{if(d<9&&play&&P.mode<3)schau(P);const c=(t*.09)%1;if(c<.3){v.hop=abs(sin(t*5))*.1;v.a=[-.9,-.9];v.az=[-.4,.4]}else if(c<.5){v.a=[-2.9,-2.9];v.rz=sin(t*2)*.2}else if(c<.62)v.a=[0,-1.9];v.rz+=sin(now*1.6+o.i)*.025}}
  else{o.ph+=geh?dt*5.6/o.sc:0;const a=sin(o.ph);v.hop=abs(a)*.05;if(d<6&&play&&now>o.wv+9)o.wv=now;const wv=now-o.wv<2;v.a=[o.sk?-2.5:-a*.65,wv?0:a*.65];v.az=[o.sk?.2:.14,wv?-2.5+sin(now*11)*.35:-.14];v.l=[a*.75,-a*.75]}
  anzieh(o,v,o,dt);
  if(play&&(P.mode===1||P.mode===19||P.mode===21)&&P.sp>5&&d<.95&&abs(P.y-hy)<1.4&&now>(o.kt_||0)){o.kt_=now+1;pHau(o,0,P.vx,P.vz,pick([0,0,3,1]));P.vx*=.7;P.vz*=.7}}
 if(play&&now>laT&&nearB(40)){laT=now+3+Math.random()*4;const l=LEU.filter(o=>leer_(o)&&o.g.visible&&hypot(o.x-P.x,o.z-P.z)<16);if(l.length){const o=pick(l);sag_(o,pick(o.ro==='g'?LSG:o.ro==='a'?LSF:tz?['Hey Baby!','Zicke zacke!','NOCHMALS!']:LSA))}}}
// Skifahrende: eigene Gliederpuppe erst, wenn sie gebraucht wird. true = in einer Folge, Fahrt ruht
function piSki(q,x,z,dt){const y=HBg(x,z);if(leer_(q)){q.x=x;q.y=y;q.z=z;if(q.pu)q.pu.g.visible=false;return false}
 const w=poseP(q,dt,x,y,z,q.yw||0);if(!w){if(q.pu)q.pu.g.visible=false;q.o.visible=true;return false}
 if(q.hu){if(!q.pu){const h=mkHum(q.i*3+1),g=new T.Group(),b=new T.Group();g.add(b);b.add(mesh(h.b));const p=[[h.a,.325,1.36],[h.a,-.325,1.36],[h.l,.15,.68],[h.l,-.15,.68]].map(([e,a,c])=>{const m=mesh(e);m.position.set(a,c,0);b.add(m);return m});p.forEach((m,i)=>{if(i>1){const s=mesh(joinG([[SKH(JACK[(q.i+3)%10][0]),M4((i===2?-.17:.17),-.68,0)]]),SHINY);s.scale.x=.5;m.add(s)}});g.scale.setScalar(q.sc);BGF.add(g);q.pu={g,b,p}}
  q.o.visible=false;anzieh(q.pu,w,q,dt)}
 else{if(w.man){q.o.visible=false;const m=MAN[maI++];if(m){m.visible=true;m.position.set(q.x,q.y+w.hop,q.z);m.rotation.set(0,w.yaw,0);m.scale.setScalar(.7)}return true}q.o.visible=true;q.yaw=w.yaw;q.o.position.set(q.x,q.y+w.hop+(w.up||0),q.z);q.o.rotation.set(0,w.yaw,w.rz,'YXZ');posePenguin(q.o,w.lf?0:2,w.lf?6:0,0,0,dt,now);q.o.u.tilt.rotation.set(w.rx,0,0);if(w.kr)kuAn(q.x,q.y+.7,q.z,w.kr*.8,w.rx,w.yaw)}
 return true}
// Leute kommentieren Sprünge und Stürze
let jrS=-1,jrL=-1;function jury(){const a=S.s.sturz|0,b=S.s.luft|0;if(jrS<0||a<jrS){jrS=a;jrL=b;return}if(a>jrS||b>jrL){const st=a>jrS;jrS=a;jrL=b;let n=0;for(const L of LEUTE())for(const o of L)if(leer_(o)&&n<3&&o.x&&hypot(o.x-P.x,o.z-P.z)<26){n++;o.la=now+2.4;o.lz=P;setTimeout(()=>sag_(o,st?pick(['Autsch!','Zwei Komma null.','Das gibt einen blauen Fleck.','Lebst du noch?']):pick(['Neun Komma acht!','Bravo!','So geht das!','Zehn! ZEHN!'])),n*280)}}}

// ───────── Rollende Riesenkugeln ─────────
const KUGN=[];let kugNr=0;
function kugLos(id,x,z,yaw,v,r,by){KUGN.push({id,x,z,y:0,vx:sin(yaw)*v,vz:cos(yaw)*v,r,by,t:now,w:0,yaw,n:0,a:0});if(KUGN.length>6)KUGN.shift();sfxAt('rollen',x,z,120,1.3)}
const kugOrt=K=>{if(K==='e'){const E=evAn();return E&&E.k===0?evKug(E.t):null}if(typeof K==='string'){const E=evAn();return E&&E.k===1?grOrt(+K.slice(1),E):null}const k=KUGN.find(k=>k.id===K);return k?{x:k.x,y:HBg(k.x,k.z)+k.r*.85,z:k.z,r:k.r,w:k.w,yaw:k.yaw,v:hypot(k.vx,k.vz)}:null};
function mitreiss(K,c,by){ // Leute und mich selbst einsammeln
 for(const[g,L]of LEUTE().entries())for(const o of L)if(leer_(o)&&o.x&&hypot(o.x-c.x,o.z-c.z)<c.r+.5&&abs(o.y-c.y+c.r)<c.r+2)if(by===null)klebtpi(o,K,1);else if(by===NET.me&&now>(o.kt_||0)){o.kt_=now+1;act('pkr',K,g,g?o.i:o.n)}
 if(play&&[0,1,2,19,21].includes(P.mode)&&!(P.safe>now)&&!(P.kuT>now)&&hypot(P.x-c.x,P.z-c.z)<c.r+.45&&P.y<c.y+c.r+.5){P.mode=51;P.kug=K;P.kd=0;P.rl=null;P.rsm=0;P.launch=false;P.ku0=now;SFX.squawk();SFX.schnee();shake=.35;inc('pkug')}}
let klI=0;function klebtpi(o,K,laut){o.re=null;o.pb=null;o.kg={k:K,s:klI++};o.fl=now+99;if(laut)sag_(o,pick(['Halt! HAAALT!','Mir ist schlecht!','Nehmt ihr mich mit?','Schon wieder!']));sfxAt('schnee',o.x,o.z,50)}
function platz(c){puff(c.x,c.y,c.z,70,8,8);puff(c.x,c.y+1,c.z,30,4,9);sfxAt('schnee',c.x,c.z,120,1.6);sfxAt('dumpf',c.x,c.z,120,1.5);if(hypot(c.x-P.x,c.z-P.z)<40)shake=max(shake,.4)}
function kugTick(dt){for(let j=KUGN.length;j--;){const k=KUGN[j];k.a+=dt;let aus=0;while(k.a>=.02){k.a-=.02;const[a,b]=gradG(k.x,k.z,HBg(k.x,k.z)),q=1/(1+a*a+b*b);k.vx-=a*15*q*.02;k.vz-=b*15*q*.02;const v=hypot(k.vx,k.vz),d=1-(.05+v*.011)*.02;k.vx*=d;k.vz*=d;k.x+=k.vx*.02;k.z+=k.vz*.02;k.w+=v*.02/k.r;k.r=min(3.4,k.r+v*.02*.012);if(v>.5)k.yaw=atan2(k.vx,k.vz);const t=now-k.t;if(t>20||t>1.5&&v<1.6||k.x-BGX<16||!inG(k.x,k.z)||k.z-BGZ>195||k.z-BGZ<-190){aus=1;break}}
  const c=kugOrt(k.id);if(aus){platz(c);KUGN.splice(j,1);if(k.by===NET.me&&k.n>1){toast('Kugel mit '+k.n+' Leuten',1);gain(k.n*6)}continue}
  kuAn(c.x,c.y,c.z,c.r,c.w,c.yaw);blob(c.x,c.y-c.r*.8,c.z,c.r);if(Math.random()<dt*30)puff(c.x,c.y-c.r*.7,c.z,2,2.4,2);if(now>(k.sf||0)){k.sf=now+.45;sfxAt('rollen',c.x,c.z,80)}
  if(k.by===NET.me)for(const o of aNear(k.x,k.z))if(o.tr!==undefined&&hypot(o.x-k.x,o.z-k.z)<k.r+.4&&!TRE[o.tr].t)act('baum',o.tr,1,r2(k.yaw));
  mitreiss(k.id,c,k.by)}}
function kugMode(dt){const K=P.kug,c=kugOrt(K),veh=typeof K==='string'&&K!=='e';P.vx=P.vy=P.vz=0;
 if(!c||I.jp){const f=c?c.yaw:P.yaw;P.kuT=now+1.5;P.mode=4;toAir(1);P.launch=true;P.y+=.6;P.vx=sin(f)*(c?7:9)+rnd(-3,3);P.vz=cos(f)*(c?7:9)+rnd(-3,3);P.vy=c?8:11;P.safe=now+1.5;P.pitch=0;if(!c)gain(12);SFX.whoosh();return}
 P.sp=c.v||0;if(veh){P.x=c.x;P.y=c.y+.35;P.z=c.z;P.yaw=c.yaw;P.pitch=0;return}
 const a=c.w+(P.ka||0);P.x=c.x+sin(c.yaw)*sin(a)*c.r*.9;P.z=c.z+cos(c.yaw)*sin(a)*c.r*.9;P.y=max(HBg(P.x,P.z)+.1,c.y+cos(a)*c.r*.9-.3);P.yaw=c.yaw;P.pitch=a;if(Math.random()<dt*8)SFX.schnee()}

// ───────── Ereignisse nach gemeinsamer Uhr ─────────
const EVL=[36,47,34,43,46],EVF=[1,0,4,3,2],EVD=125,EV={n:-1,o:null},EVX=['Riesenkugel! Rette sich, wer kann!','Gaudirennen vom Gipfel!','Oben ist das Fondue übergekocht!','Der Yeti hat ein Snowboard gefunden.','Après-Ski im Tal!'];
function evAn(){if(EV.o){const t=now-EV.o.t;return t<EVL[EV.o.k]?{k:EV.o.k,t,n:EV.o.n}:null}const c=ck()-35,n=floor(c/EVD),k=EVF[((n%5)+5)%5],t=c-n*EVD;return t<EVL[k]?{k,t,n}:null}
const apres=()=>{const E=evAn();return !!E&&E.k===4&&E.t>2};
const pfad=(s,u)=>{const k=clamp(u,0,.9999)*(s.length-1),i=k|0,p=s[i],q=s[i+1],[x,z]=bw(lerp(p[0],q[0],k-i),lerp(p[1],q[1],k-i));return{x,z,yaw:atan2(q[0]-p[0],q[1]-p[1])}};
const evKug=t=>{const u=(t/EVL[0])**1.35*.985+.01,p=pfad(PST[0].s,u),r=1.4+2.6*min(1,u*1.6);return{x:p.x,z:p.z,yaw:p.yaw,r,y:HBg(p.x,p.z)+r*.85,w:u*300/2.4,v:9}};
// Gaudirennen: sechs Gefährte, keines davon zugelassen
const GRV=[
 [[LOFT([[-1,.7,.5,.5,3],[-.8,1,.8,.5,3],[.8,1,.8,.5,3],[1,.7,.5,.5,3]],18),'#f7f8fc'],[RBX(.8,.1,1.5),'#8fd8ff',M4(0,.86,0)],[cyl(.05,.05,.5,8),'#c7cedd',M4(0,1.1,.95)],[SPH,'#ffd23d',M4(.2,1,.55,0,0,0,.14)],...[-1,1].flatMap(s=>[-.6,.6].map(z=>[SPH,'#d9a53a',M4(s*.4,.08,z,0,0,0,.12)]))],
 [[RBX(2,.5,1),'#c8324a',M4(0,.4,0)],[RBX(2,.9,.3),'#a8243a',M4(0,.85,-.5)],[RBX(.3,.7,1),'#a8243a',M4(-.95,.6,0)],[RBX(.3,.7,1),'#a8243a',M4(.95,.6,0)],[RBX(.5,.5,.16),'#ffd23d',M4(.5,.85,-.25,-.2)]],
 [[cyl(.42,.3,.5,18),'#fff',M4(0,.3,.1)],[new T.TorusGeometry(.36,.09,8,22),'#e9edf5',M4(0,.58,.1,PI/2)],[RBX(.8,.75,.3),'#fff',M4(0,.9,-.42)],[RBX(.6,.05,1.7),'#e8364f',M4(0,.03,.1)],[SPH,'#c7cedd',M4(.3,1.32,-.42,0,0,0,.07)]],
 [[cyl(.9,.7,.7,24),ROT,M4(0,.4,0)],[cyl(.8,.8,.04,24),'#ffd65c',M4(0,.74,0)],[RBX(.2,.16,1),ROT,M4(0,.6,-1.2)],[cyl(.02,.02,1.4,5),'#c7cedd',M4(.4,1.2,.2,.3,0,-.3)]],
 [[RBX(1.3,.3,2.2),'#f4f6ff',M4(0,.42,0)],[RBX(1.4,.16,2.3),HOLZ,M4(0,.22,0)],[RBX(1.4,1,.12),HOLZ,M4(0,.6,-1.15)],[RBX(1.0,.2,.45),'#fff',M4(0,.66,-.8)],[RBX(1.34,.12,1.2),'#2f7bff',M4(0,.6,.45)]],
 [[RBX(1,.7,2),'#eef1f8',M4(0,.4,0)],[RBX(.94,.04,1.9),'#d3dae8',M4(0,.76,0)],[RBX(.06,.1,.6),'#8f99b3',M4(.4,.82,.5)],[RBX(.3,.02,.2),'#ff6f9c',M4(-.15,.79,.3)],[RBX(.25,.02,.25),'#ffd23d',M4(.1,.79,-.4)]]];
const GRpi=GRV.map((v,i)=>{const g=new T.Group(),m=mesh(merge(v),SHINY),h=new T.Group(),[s,a]=huSit(i*4+2);g.add(m,h);h.add(mesh(s));const ar=[-1,1].map(e=>{const q=mesh(a);q.position.set(e*.325,1.36,0);h.add(q);return q});h.position.set(0,[.05,-.05,-.12,.05,0,.1][i],[-.2,0,.1,0,-.3,-.2][i]);g.visible=false;BGF.add(g);return{i,g,h,ar,raus:-9,n:-1,off:0,x:0,y:0,z:0,sc:1}}),GRN=['die Badewanne','das Sofa','das WC','das Caquelon','das Bett','der Kühlschrank'];
const grU=(i,E)=>{const T_=34+wRnd(E.n*7+i*3.1)*9,u=(E.t-3-(i%2)*.3+(GRpi[i].off||0))/T_;return max(0,u)+.012*sin(E.t*.9+i*2)*min(1,max(0,u)*6)};
function grOrt(i,E){const u=grU(i,E),s=PST[0].s,p=pfad(s,.03+u*.93),b=(i-2.5)*2.1*(1-.35*sin(E.t*.5+i))+sin(E.t*.8+i*1.9)*1.1,x=p.x+cos(p.yaw)*b,z=p.z-sin(p.yaw)*b;return{x,z,y:HBg(x,z)+.05,yaw:p.yaw+sin(E.t*.8+i)*.35,u,r:1,w:0,v:u>0&&u<1?8:0}}
const grRang=E=>GRpi.map(g=>[g.i,grU(g.i,E)]).sort((a,b)=>b[1]-a[1]);
// Yeti auf dem Brett
const YT2=yeti.clone(true);YT2.traverse(m=>{m.visible=true});const y2B=YT2.children[0],y2A=y2B.children.slice(-2);{const b=mesh(GEARB[2],SHINY),s=mesh(merge([[RBX(.5,.12,.06),'#10131f',M4(0,1.18,.44)]]),SHINY);b.rotation.y=PI/2;b.name='b';y2B.add(b,s);YT2.b2=b}YT2.visible=false;BGF.add(YT2);const Y2={x:0,y:0,z:0,sc:1.6,tr:-9,yaw:0};
const yeBahn=t=>{const u=t/EVL[3],p=pfad(PST[1].s,u),w=sin(t*1.5)*4.6;return{x:p.x+cos(p.yaw)*w,z:p.z-sin(p.yaw)*w,yaw:p.yaw+cos(t*1.5)*.7}};
// Käsewelle
const KWN=130,kwM=IM(new T.SphereGeometry(1,10,7),KWN,new T.MeshStandardMaterial({color:'#ffc93c',roughness:.25,emissive:'#7a4a00',emissiveIntensity:.35}));kwM.frustumCulled=false;kwM.visible=false;BGG.add(kwM);
const kwF=t=>clamp(t/27,0,1);
function kaeseAn(x,z,E){if(!E||E.k!==2)return false;const s=PST[3].s,n=s.length-1,f=kwF(E.t)*n;let bd=7,bi=-1;for(let i=max(0,f-20|0);i<=min(n,f);i++){const d=hypot(s[i][0]+BGX-x,s[i][1]+BGZ-z);if(d<bd){bd=d;bi=i}}return bi>=0}
let evI=-1;
function evTick(dt){const E=evAn(),da=play&&inG(P.x,P.z);kwM.visible=YT2.visible=false;for(const g of GRpi)g.g.visible=false;if(!E){if(evI!==-1){evI=-1;if(P.gz)P.gz=null}return}
 if(evI!==E.n){evI=E.n;for(const g of GRpi){g.off=0;g.raus=-9;g.n=E.n}if(da&&E.t<8){toast(EVX[E.k],1);SFX.glocke();S.s.pev=(S.s.pev||0)|1<<E.k}}
 if(E.k===0){const c=evKug(E.t);if(E.t>EVL[0]-.35){if(EV.p!==E.n){EV.p=E.n;platz(c)}}else{kuAn(c.x,c.y,c.z,c.r,c.w,c.yaw);blob(c.x,c.y-c.r*.8,c.z,c.r);if(Math.random()<dt*50)puff(c.x,c.y-c.r*.7,c.z,2,4,3);if(now>(EV.s||0)){EV.s=now+.42;sfxAt('rollen',c.x,c.z,130,1.4)}mitreiss('e',c,null)}}
 else if(E.k===1){for(const g of GRpi){const c=grOrt(g.i,E),fr=[...remotes.values()].some(r=>r.pi_&&r.pi_[1]===g.i+1)||P.mode===51&&P.kug==='g'+g.i;g.x=c.x;g.y=c.y;g.z=c.z;g.g.visible=true;g.g.position.set(c.x,c.y+abs(sin(E.t*9+g.i))*.07,c.z);const sl=HBg(c.x+sin(c.yaw),c.z+cos(c.yaw))-HBg(c.x-sin(c.yaw),c.z-cos(c.yaw));g.g.rotation.set(-atan2(sl,2),c.yaw+(now-g.raus<1.4?(now-g.raus)*9:0),sin(E.t*4+g.i)*.07,'YXZ');
    const f=now-g.raus;g.h.visible=!fr&&(f>9e3||f<2.6||g.raus<0);if(g.raus>0&&f<2.6){g.h.position.y=max(-.3,f*9-f*f*6);g.h.position.z=-f*3;g.h.rotation.x=-f*8}else{g.h.position.y=[.05,-.05,-.12,.05,0,.1][g.i];g.h.position.z=[-.2,0,.1,0,-.3,-.2][g.i];g.h.rotation.x=0}if(g.raus>0&&f>=2.6)g.h.visible=false;
    g.ar[0].rotation.x=-2.5+sin(now*9+g.i)*.4;g.ar[1].rotation.x=-2.5-sin(now*9+g.i)*.4;if(c.v&&Math.random()<dt*12)puff(c.x,c.y+.1,c.z,1,2,1.6);if(c.v&&Math.random()<dt*.05)sag_(g,pick(['Platz da!','Bremsen? Welche Bremsen?','Ich fahre das zum ersten Mal!','Rechts vor links!']));
    if(c.v)for(const[k,L]of LEUTE().entries())for(const o of L)if(leer_(o)&&o.x&&hypot(o.x-c.x,o.z-c.z)<1.3)reak(o,3,sin(c.yaw+g.i),cos(c.yaw+g.i),null);
    if(play&&g.g.visible&&c.v&&P.mode<2&&!(P.safe>now)&&P.kuT<now&&hypot(P.x-c.x,P.z-c.z)<1.2&&abs(P.y-c.y)<1.2&&P.gz!==g.i){P.mode=2;P.flatT=.7;P.vx=sin(c.yaw)*9;P.vz=cos(c.yaw)*9;P.vy=5;P.y+=.1;P.safe=now+1.5;SFX.squawk()}}
   if(da&&P.kd&&!P.gz&&grRang(E)[0][1]<.3&&GRpi.some(g=>hypot(g.x-P.x,g.z-P.z)<14)){P.gz='s';toast('Du fährst mit!')}
   const zi=pfad(PST[0].s,.955);if(da&&P.gz&&P.gz!=='z'&&hypot(P.x-zi.x,P.z-zi.z)<(P.gz==='s'?11:5)){const ich=P.gz==='s'?-1:+String(P.gz).slice(1),r=1+grRang(E).filter(([i,u])=>i!==ich&&u>=(ich<0?.99:grU(ich,E))).length;P.gz='z';toast('Gaudirennen: Rang '+r,1);gain(r===1?70:r<4?35:15);inc('pgau');if(r===1){inc('pgau1');confetti(P.x,P.y+2,P.z,60,7);SFX.up()}}}
 else if(E.k===2){const s=PST[3].s,n=s.length-1,f=kwF(E.t)*n,ab=1-sst(29,33.5,E.t);kwM.visible=true;for(let i=0;i<KWN;i++){const a=wRnd(i*1.3),b=wRnd(i*2.7+5),k=f-a*a*22;if(k<0||k>n){hideI(kwM,i);continue}const p=pfad(s,k/n),q=(b-.5)*15*(1-.25*a),x=p.x+cos(p.yaw)*q,z=p.z-sin(p.yaw)*q,r=(1.05+wRnd(i)*.9)*(1-.45*a)*ab*(1+.12*sin(now*5+i*2));D.position.set(x,HBg(x,z)+r*.12+(a<.1?.5*abs(sin(now*4+i)):0),z);D.rotation.set(0,p.yaw,0);D.scale.set(r*1.5,r*.62+.02,r*1.6);D.updateMatrix();kwM.setMatrixAt(i,D.matrix)}D.rotation.set(0,0,0);kwM.instanceMatrix.needsUpdate=true;
   if(now>(EV.s||0)){EV.s=now+.8;const p=pfad(s,f/n);sfxAt('blub',p.x,p.z,90,1.5)}
   if(ab>.3){for(const L of LEUTE())for(const o of L)if(leer_(o)&&o.x&&kaeseAn(o.x,o.z,E)&&now>(o.kt_||0)){o.kt_=now+6;const p=pfad(s,f/n);reak(o,4,sin(p.yaw),cos(p.yaw),null);sag_(o,pick(['CHÄÄÄS!','Hat jemand Brot?','Es ist warm! ES IST WARM!','Mit Kirsch!']))}
    if(da&&[0,1,2,19,21].includes(P.mode)&&P.y-HBg(P.x,P.z)<1&&kaeseAn(P.x,P.z,E)){const p=pfad(s,f/n);S.en=min(100,S.en+dt*7);const v=P.kd?15:10;P.vx=lerp(P.vx,sin(p.yaw)*v,min(1,dt*1.6));P.vz=lerp(P.vz,cos(p.yaw)*v,min(1,dt*1.6));if(P.mode===0){P.mode=1;P.y+=.02}if(Math.random()<dt*20)puff(P.x,P.y+.2,P.z,1,2,2);if(EV.kn!==E.n){EV.kn=E.n;inc('pchaes');gain(25);SFX.eat();toast('Fondue à discrétion')}}}}
 else if(E.k===3||E.k===4){YT2.visible=true;let b;if(E.k===3){b=yeBahn(E.t);YT2.b2.visible=true}else{const[x,z]=bw(38,1);b={x,z,yaw:sin(ck()*.7)*1.6-PI/2};YT2.b2.visible=false}const tr=now-Y2.tr,h=tr<1.5?4*tr/1.5*(1-tr/1.5)*5:E.k===4?abs(sin(ck()*3.8))*.5:0;Y2.x=b.x;Y2.z=b.z;Y2.y=HBg(b.x,b.z);Y2.yaw=b.yaw;YT2.position.set(b.x,Y2.y+h+(E.k===3?.15:0),b.z);YT2.rotation.set(0,b.yaw+(tr<1.5?tr/1.5*TAU*2:0)+(E.k===3?1.2:0),E.k===3?sin(E.t*1.5)*-.16:sin(ck()*3.8)*.1,'YXZ');y2A[0].rotation.set(E.k===4?PI+sin(ck()*7.6)*.4:0,0,E.k===3?-1.1:-.3);y2A[1].rotation.set(E.k===4?PI-sin(ck()*7.6)*.4:0,0,E.k===3?1.1:.3);blob(b.x,Y2.y,b.z,2);
   if(E.k===3){if(Math.random()<dt*40)puff(b.x,Y2.y+.2,b.z,2,3.4,3);for(const L of LEUTE())for(const o of L)if(leer_(o)&&o.x&&hypot(o.x-b.x,o.z-b.z)<2.4){reak(o,pick([3,0]),o.x-b.x,o.z-b.z,null);sag_(o,'DER YETI!')}
    if(da&&[0,1,19,21].includes(P.mode)&&!(P.safe>now)&&hypot(P.x-b.x,P.z-b.z)<2.5&&P.y-Y2.y<3){P.safe=now+2;sag_(Y2,'Tschuldigung!',3);SFX.grol();const w=atan2(P.x-b.x,P.z-b.z);if(P.kd)crash(9,sin(w)*13,cos(w)*13);else{P.mode=2;P.flatT=1;P.vx=sin(w)*13;P.vz=cos(w)*13;P.vy=8;P.y+=.2;SFX.squawk()}inc('pyeti')}}
   else if(E.t>2){const na=hypot(P.x-b.x,P.z-b.z);if(na<60&&now>(EV.s||0)){EV.s=now+60/126;sfxAt('beat',b.x,b.z,70,1.6);if(Math.random()<.18)sfxAt(pick(['jodel','juhu','hupe']),b.x,b.z,60,.6)}if(na<70&&Math.random()<dt*2.4)confetti(b.x+rnd(-8,8),Y2.y+4,b.z+rnd(-8,8),7,4);if(da&&na<14&&P.mode===0){EV.ta=(EV.ta||0)+dt;if(EV.ta>8&&EV.tn!==E.n){EV.tn=E.n;gain(30);inc('papres');toast('Du bist jetzt Teil der Skigruppe.')}}}}}
const evOrt=()=>{const E=evAn();if(!E)return null;if(E.k===0)return evKug(E.t);if(E.k===1)return grOrt(grRang(E)[0][0],E);if(E.k===2)return pfad(PST[3].s,kwF(E.t));return Y2.x?Y2:null};

// ───────── Pistenbully: Leute laden, Schneekugel schieben, Turbo, Rennen ─────────
// Plätze auf dem Fahrzeug: quer, hoch, längs, Drehung
const PBS=[[-.8,1.55,-1.5,PI],[.8,1.55,-1.5,PI],[0,1.55,-2.1,PI],[-.55,3.25,.7,0],[.55,3.25,.7,0],[0,3.25,-.3,PI],[-1.5,1.35,3.3,0],[1.5,1.35,3.3,0],[0,1.35,3.4,0],[-.7,2.9,-1.6,.6],[.7,2.9,-1.7,-.6],[0,4.7,.5,0],[-1.2,2.7,1.4,-.8],[1.2,2.7,1.4,.8],[0,4.4,-1.2,PI],[-.4,6,.4,.5]];
const pbMax=()=>7+rk('gross')*3,pbLeu=i=>{const l=[];for(const L of LEUTE())for(const o of L)if(o.pb&&o.pb.i===i)l.push(o);return l};
function absteig(o){const B=PB[o.pb.i],s=o.pb.s,e=s%2?1:-1,yw=B?B.yaw:0;reak(o,8,cos(yw)*e,-sin(yw)*e,null,[o.x+cos(yw)*e*(3+s*.4),o.z-sin(yw)*e*(3+s*.4)])}
const ZON=[[36,2,'Tal'],[150,3,'Hütte'],[247,2,'Gipfel']],zoneAn=(x,z)=>ZON.findIndex(q=>hypot(x-BGX-q[0],z-BGZ-q[1])<14);
const ZSC=[30,-15],zsO=mesh(merge([[cyl(6,6,.05,40),'#e8364f',M4(0,0,0)],[cyl(4,4,.07,36),'#ffffff',M4(0,0,0)],[cyl(2,2,.09,28),'#e8364f',M4(0,0,0)]]),FAB,false);{const[x,z]=bw(...ZSC);let y=-99;for(let i=0;i<24;i++)y=max(y,HBg(x+cos(i)*5.8*(i%3)/2,z+sin(i)*5.8*(i%3)/2));zsO.position.set(x,y+.03,z);zsO.receiveShadow=true;BGF.add(zsO)}
function pbWurf(){const o=PB[P.pb],l=pbLeu(P.pb);if(now<(P.wuT||0))return;const s=sin(P.yaw),c=cos(P.yaw);
 if((P.kr||0)>.75){P.wuT=now+1;act('pkg',floor(Math.random()*1e6)+1,r2(o.x+s*(4+P.kr)),r2(o.z+c*(4+P.kr)),r2(P.yaw%TAU),r2(max(4,P.pv+5)),r2(P.kr));P.kr=0;SFX.whoosh();inc('pkugel');return}
 if(l.length){P.wuT=now+1.2;act('pwu',P.pb,r2(o.x),r2(o.z),r2(P.yaw%TAU),r2(12+max(0,P.pv)*1.5));SFX.whoosh();shake=max(shake,.25);inc('pkata');return}
 SFX.no()}
const wurfZ=(x,z,yaw,v,s)=>[clamp(x+sin(yaw)*(v+(s%4)*1.7)+cos(yaw)*((s*2.3)%5-2.4),BGX+13,558),clamp(z+cos(yaw)*(v+(s%4)*1.7)-sin(yaw)*((s*2.3)%5-2.4),-165,215)];
function pbExtra(o,dt){ // nach jeder Fahrbewegung, nur beim Fahrer
 const v=P.pv,s=sin(P.yaw),c=cos(P.yaw);
 if(v>2.5&&!(o.hop>0))P.kr=min(1.35+rk('gross')*.35,(P.kr||0)+v*dt*.019);else if(v<-1)P.kr=0;
 const n=pbLeu(o.i).length,r=P.kr||0;let m=n;
 for(const[g,L]of LEUTE().entries())for(const q of L){if(!leer_(q)||!q.x||now<(q.kt_||0))continue;const dx=q.x-o.x,dz=q.z-o.z,f=dx*s+dz*c,l=dx*c-dz*s;if(v>1.4&&abs(l)<2.6&&f>.5&&f<4.3+r&&abs(q.y-o.y-(o.hop||0))<2.6){q.kt_=now+1.2;if(m<pbMax())act('pbe',o.i,g,g?q.i:q.n,m++);else pHau(q,g,dx,dz,3)}}
 // Sprung über Kanten
 if(o.hop>0||o.hv>0){o.hv-=17*dt;o.hop=max(0,(o.hop||0)+o.hv*dt);o.ha=(o.ha||0)+dt;if(o.hop<=0&&o.hv<0){o.hv=0;shake=max(shake,min(.5,o.ha*.35));SFX.dumpf();puff(o.x,o.y+.3,o.z,30,6,4);if(o.ha>.8){toast('Bully-Sprung: '+o.ha.toFixed(1).replace('.',',')+' s',1);gain(round(o.ha*14));inc('pspr')}o.ha=0}}
 else if(v>12){const a=HBg(o.x-s*3,o.z-c*3),b=HBg(o.x,o.z),d=HBg(o.x+s*3,o.z+c*3);if((b-a)-(d-b)>.42){o.hv=min(11,3.4+v*.2+(b-a)*1.2);o.hop=.02;o.ha=0;SFX.whoosh()}}
 if(I.dp)pbWurf();gpTick(o)}
// Turbo: Vorrat leert sich beim Halten, Leute an Bord füllen ihn
function pbTurbo(dt){P.tb=P.tb??1;const an=I.jump&&P.tb>.02&&!P.tbs;if(an){P.tb=max(0,P.tb-dt/(2.6+rk('gross')*.5));if(P.tb<=.02)P.tbs=1;const o=PB[P.pb],s=sin(P.yaw),c=cos(P.yaw);for(const e of[-.8,.8])if(Math.random()<dt*40)puff(o.x-s*2.4+c*e,o.y+(o.hop||0)+1.6,o.z-c*2.4-s*e,1,1,2.6,-2,.6);if(now>(P.tbk||0)){P.tbk=now+.3;SFX.rollen()}}else{P.tb=min(1,P.tb+dt*.16);if(!I.jump||P.tb>.5)P.tbs=0}return an?1.85:1}
function pbCtx(){const o=PB[P.pb];if(!o)return null;const z=zoneAn(o.x,o.z);if(z>=0&&abs(P.pv||0)<7&&pbLeu(P.pb).some(q=>q.pb.von!==z))return{t:'abladen',f:()=>act('pab',P.pb,z)};return null}

// Bully-Grand-Prix: vom Tal zur Hütte und über die blaue Piste zurück
const GPL=(()=>{const A=PST[3].s.slice().reverse().filter(p=>p[0]>=48&&p[0]<=156),B=PST[0].s.filter((p,i)=>p[0]<=158&&p[0]>=48),l=[];let d=99;for(const p of[...A,...B]){const q=l.at(-1);d=q?hypot(p[0]-q[0],p[1]-q[1]):99;if(d>=21)l.push([p[0],p[1]])}return l.map(([a,b],i)=>{const p=l[max(0,i-1)],q=l[min(l.length-1,i+1)],[x,z]=bw(a,b);return{i,x,z,y:HBg(x,z),w:atan2(q[0]-p[0],q[1]-p[1])}})})();
GPL.forEach((g,i)=>{const e=i===0||i===GPL.length-1,c=e?'#ffd23d':i%2?'#ff7a1a':'#7a4fd0',m=mesh(merge([-1,1].flatMap(s=>[[cyl(.07,.07,e?4.6:2.8,7),c,M4(s*5,e?2.3:1.4,0)],[RBX(1,.6,.05),c,M4(s*4.5,e?4:2.4,0)]])),FAB);m.position.set(g.x,g.y,g.z);m.rotation.y=g.w;BGF.add(m);g.o=m;if(e)for(const r of[0,PI]){const t=textP(i?'ZIEL':'BULLY-GP',6,1.1,'#1a1d3a','#ffd23d',.8);t.position.set(sin(g.w+r)*.04,4.6,cos(g.w+r)*.04);t.position.applyAxisAngle(new V3(0,1,0),-g.w);t.rotation.y=r;m.add(t)}});
const gpP=mesh(merge([[new T.ConeGeometry(.8,1.5,4),hdr(4,2.6,.3),M4(0,0,0,PI)]]),GLOW,false);gpP.visible=false;BGG.add(gpP);
const gpD=document.createElement('div');gpD.style.cssText='font:400 19px "Lilita One",sans-serif;font-variant-numeric:tabular-nums';gpD.hidden=true;$('top').prepend(gpD);
const gpB=textP('',4.6,3.4,'#1a1d3a','#fff');{const g=GPL[0];gpB.position.set(g.x+cos(g.w)*8.6,HBg(g.x+cos(g.w)*8.6,g.z-sin(g.w)*8.6)+2.7,g.z-sin(g.w)*8.6);gpB.rotation.y=g.w+PI;BGF.add(gpB);const m=mesh(merge([[RBX(5,3.8,.2),HOLD,M4(0,0,-.13)],...[-1,1].map(s=>[RBX(.2,4,.2),HOLD,M4(s*2,-2.4,-.13)])]),FAB);gpB.add(m)}
let gpK='';function gpTafel(){const l=[[S.name||'Du',S.s.gpb||0],...[...remotes.values()].map(r=>[r.name,r.pi_?r.pi_[3]:0])].filter(a=>a[1]>0).sort((a,b)=>a[1]-b[1]).slice(0,5),k=JSON.stringify(l);if(k===gpK)return;gpK=k;const{x,tx}=gpB.userData,c=x.canvas;x.fillStyle='#1a1d3a';x.fillRect(0,0,c.width,c.height);x.fillStyle='#ffd23d';x.font='44px "Lilita One",sans-serif';x.textAlign='center';x.fillText('BULLY-GP',256,52);x.font='34px "Lilita One",sans-serif';for(let i=0;i<5;i++){const a=l[i];x.fillStyle=a?'#fff':'#4a5080';x.textAlign='left';x.fillText((i+1)+'  '+(a?a[0]:'–'),34,112+i*56,300);x.textAlign='right';x.fillText(a?tFmt(a[1]):'',480,112+i*56)}tx.needsUpdate=true}
let gp=null;function gpTick(o){const st=GPL[0],nah=(g,r=5.6)=>hypot(o.x-g.x,o.z-g.z)<r;
 if((!gp||gp.n>3||now-gp.t>12)&&nah(st,4)&&cos(adiff(P.yaw,st.w))>.3&&P.pv>1&&(!gp||gp.n>1)){gp={t:now,n:1};SFX.gate();toast('Los! Jeder Gast im Ziel zieht 1 s ab.');for(const q of pbLeu(o.i))absteigMich(q)}
 if(!gp)return;if(now-gp.t>180){gp=null;return}const g=GPL[gp.n];if(nah(g,6.5)){gp.n++;SFX.tick();puff(g.x,g.y+1.5,g.z,10,3,3);if(gp.n>=GPL.length){const n=pbLeu(o.i).length,t=max(1,now-gp.t-n);gp=null;SFX.up();toast(tFmt(t)+(n?' mit '+n+(n>1?' Gästen':' Gast'):''),1);inc('pgp');gain(40+n*5);if(!S.s.gpb||t<S.s.gpb){S.s.gpb=r2(t);confetti(o.x,o.y+3,o.z,60,8)}dirty=true}}}
const absteigMich=q=>{const g=SKF.includes(q)?1:0;act('pas',g,g?q.i:q.n)};

// ───────── Klapsen, Netz, Ablauf ─────────
function slapPi(hit,fx,fz){const E=evAn();if(E&&E.k===1)for(const g of GRpi)if(g.g.visible&&g.raus<0&&hit(g,2.7)){act('pgr',g.i);return true}
 if(E&&E.k>2&&YT2.visible&&hit(Y2,4)){act('pye');return true}
 for(const o of LEU)if(o.g.visible&&!(o.fl>now)&&leer_(o)&&hit(o,2.3)){pHau(o,0,fx,fz);return true}
 for(const q of SKF)if(leer_(q)&&q.o.visible&&hit(q,2.5)){pHau(q,1,fx,fz);return true}return false}
function piCtx(){const E=evAn();if(E&&E.k===1&&P.mode<2)for(const g of GRpi)if(g.g.visible&&(g.raus>0&&now-g.raus>.4||E.t<3)&&hypot(P.x-g.x,P.z-g.z)<2.6&&![...remotes.values()].some(r=>r.pi_&&r.pi_[1]===g.i+1))return{t:'aufsitz',k:g.i,f:()=>{if(g.raus<0)act('pgr',g.i);P.mode=51;P.kug='g'+g.i;P.gz='g'+g.i;P.kd=0;SFX.up();toast('Klapsen schiebt an.');inc('pgaus')}};return null}
function schub(){const K=P.kug;if(typeof K!=='string'||K==='e'||P.slapCd>0)return;P.slapCd=.33;const g=GRpi[+K.slice(1)];g.off=min(7,(g.off||0)+.22);SFX.swing();avatar&&(avatar.u.slap=.3);puff(g.x,g.y+.3,g.z,5,3,2)}
const piPack=()=>{if(!inG(P.x,P.z))return S.s.gpb?[0,0,0,S.s.gpb]:null;const g=P.mode===51&&typeof P.kug==='string'&&P.kug!=='e'?+P.kug.slice(1)+1:0,o=P.mode===20&&PB[P.pb];return[r2(P.kr||0)*(o?1:0),g,g?r2(GRpi[g-1].off):0,S.s.gpb||0,o?r2(o.hop||0):0,NET.host?[...GEH.map(o=>round(o.hs)),...SKF.map(q=>round(q.hs))]:0]};
let piH=null;
const ev16=onEvent;onEvent=(e,by)=>{const[k,a,b,c,d,f,g]=e,my=by===NET.me,wer=(g,i)=>[LEU,SKF][num(g,0,1)|0][num(i,0,63,-1)|0];
 if(k==='pkl'){const o=wer(a,b);if(!o||o.pb||o.kg)return;const x=o.x,z=o.z,K=num(c,0,7)|0;sfxAt('slap',x,z);if(K===3)sfxAt('rakete',x,z,90);else setTimeout(()=>sfxAt(pick(['hm','juhu','aww']),x,z),90);puff(x,o.y+1.1,z,14,4,3);reak(o,K,num(d,-1,1),num(f,-1,1),by);zeugen(o);if(my){inc(a?'bump':'mhau');if(now>(o.xp||0)){o.xp=now+18;gain(5)}}}
 else if(k==='pbe'){const o=wer(b,c),B=PB[num(a,0,2)|0];if(!o||!leer_(o)||!B)return;const v=ZON.reduce((m,q,i)=>abs(o.x-BGX-q[0])<abs(o.x-BGX-ZON[m][0])?i:m,0);o.pb={i:B.i,s:num(d,0,15)|0,t:now,x:o.x,y:o.y,z:o.z,von:v};o.fl=now+999;sag_(o,pick(o.kid?PKT:['Ist das der Bus?','He! Ich hab bezahlt!','Einmal Hütte, bitte!','Hilfe! Oder doch nicht?','Schön hier oben.']));sfxAt('plopp',o.x,o.z,60);puff(o.x,o.y+.6,o.z,12,3,3);if(my){inc('psam');gain(3);kette('Eingesammelt');P.tb=min(1,(P.tb??1)+.22)}}
 else if(k==='pas'){const o=wer(a,b);if(o&&o.pb)absteig(o)}
 else if(k==='pab'){const B=num(a,0,2)|0,l=pbLeu(B),z=num(b,0,2)|0;l.forEach((o,i)=>{setTimeout(()=>{if(o.pb){absteig(o);if(i%2===0)sag_(o,pick(['Merci vilmal!','Fünf Sterne!','Wo ist mein Ski?','Und das Trinkgeld?']))}},i*160)});if(my&&l.length){const n=l.filter(o=>o.pb.von!==z).length;toast(n+(n>1?' Gäste':' Gast')+' im Ziel: '+ZON[z][2],1);gain(8*n+n*n);S.s.ptaxi=(S.s.ptaxi||0)+n;SFX.up();dirty=true}}
 else if(k==='pwu'){const B=num(a,0,2)|0,x=num(b,166,565),z=num(c,-180,220),w=num(d,-9,9),v=num(f,5,60),l=pbLeu(B),[tx,tz]=bw(...ZSC);let n=0;l.forEach(o=>{const q=wurfZ(x,z,w,v,o.pb.s);if(hypot(q[0]-tx,q[1]-tz)<6)n++;reak(o,8,sin(w),cos(w),by,q)});sfxAt('rakete',x,z,90);puff(x,HBg(x,z)+3,z,20,5,4);if(my&&l.length){gain(l.length*3);if(n)setTimeout(()=>{toast('Zielscheibe × '+n,1);gain(n*12);confetti(tx,zsO.position.y+1,tz,50,7);S.s.pziel=(S.s.pziel||0)+n;SFX.up()},1900)}}
 else if(k==='pkg')kugLos(num(a,1,1e6)|0,num(b,166,565),num(c,-180,220),num(d,-9,9),num(f,2,30),num(g,.5,2.6),by),my&&(P.kuT=now+2);
 else if(k==='pkr'){const o=wer(b,c),K=KUGN.find(q=>q.id===a);if(o&&K&&leer_(o)){klebtpi(o,K.id,1);K.n++;if(by===NET.me)kette('Eingerollt')}}
 else if(k==='pgr'){const q=GRpi[num(a,0,5,-1)|0];if(!q||q.raus>0)return;q.raus=now;sfxAt('slap',q.x,q.z);sfxAt('hm',q.x,q.z);puff(q.x,q.y+1,q.z,16,4,4);if(my){inc('pgr');gain(8)}}
 else if(k==='pye'){if(now-Y2.tr<1.4)return;Y2.tr=now;sfxAt('slap',Y2.x,Y2.z,80,1.3);sfxAt('grol',Y2.x,Y2.z,80);sag_(Y2,pick(['Hang loose!','Du auch hier?','Das kitzelt!','Yeti happy.']),3);hearts(Y2.x,Y2.y+4,Y2.z,10);if(my){inc('pyk');gain(20)}}
 else{ev16(e,by);if(k==='hupe'){const x=num(a,160,570),z=num(b,-185,225);let n=0;for(const o of LEU)if(leer_(o)&&hypot(o.x-x,o.z-z)<17){o.ho=now+1.05;if(n++<2)sag_(o,pick(LSJ))}for(const L of LEUTE())for(const o of L)if(o.pb&&hypot(o.x-x,o.z-z)<9&&n++<3)sag_(o,pick(['Tüüüt!','Nochmals hupen!']))}}};
function pisteVor(){kuI=maI=0}
function pisteTick(dt){for(const r of remotes.values()){const a=NET.room&&NET.room.peers().find(p=>p.peer===r.id)?.presence?.pi;r.pi_=Array.isArray(a)?[num(a[0],0,3),num(a[1],0,6)|0,num(a[2],0,8),num(a[3],0,999),num(a[4],0,12)]:null;if(r.pi_&&r.pi_[1])GRpi[r.pi_[1]-1].off=r.pi_[2];if(r.pi_&&r.mode===20&&PB[r.pbi]){PB[r.pbi].hop=r.pi_[4];if(r.pi_[0]>.2){const o=PB[r.pbi],R=r.pi_[0];kuAn(o.x+sin(o.yaw)*(3.4+R),o.y+(o.hop||0)+R*.85,o.z+cos(o.yaw)*(3.4+R),R,(o.kw=(o.kw||0)+o.v*dt/R),o.yaw)}}
  if(r.id===NET.hostId&&Array.isArray(a)&&Array.isArray(a[5])&&a[5]!==piH){piH=a[5];[...GEH,...SKF].forEach((o,i)=>{const h=num(piH[i],0,1e6);if(leer_(o)&&abs(h-o.hs)>1.5)o.hs=h})}}
 for(const o of PB)if(!o.own)o.hop=0;
 if(P.mode===20&&PB[P.pb]&&P.kr>.2){const o=PB[P.pb],R=P.kr;P.kw=(P.kw||0)+(P.pv||0)*dt/R;kuAn(o.x+sin(o.yaw)*(3.4+R),o.y+(o.hop||0)+R*.85,o.z+cos(o.yaw)*(3.4+R),R,P.kw,o.yaw)}else if(P.mode!==20){P.kr=0}
 if(P.mode!==20&&gp)gp=null;gpD.hidden=!gp;gpP.visible=!!gp;if(gp){gpD.textContent=tFmt(now-gp.t)+'  '+(gp.n-1)+'/'+(GPL.length-1);const g=GPL[gp.n];gpP.position.set(g.x,g.y+5+sin(now*4)*.4,g.z);gpP.rotation.y=now*2}
 evTick(dt);kugTick(dt);wbTickpi(dt);if(play&&inG(P.x,P.z))jury();if(now>(gpB.n||0)){gpB.n=now+1;gpTafel()}
 for(let i=kuI;i<KUP.length;i++)KUP[i].visible=false;for(let i=maI;i<MAN.length;i++)MAN[i].visible=false}
const DISC_P=[()=>S.s.psam,()=>S.s.ptaxi,()=>S.s.pkata,()=>S.s.pziel,()=>S.s.pkugel,()=>S.s.pkug,()=>S.s.pspr,()=>S.s.pgp,()=>S.s.pgau,()=>S.s.pgau1,()=>S.s.pchaes,()=>S.s.pyk,()=>S.s.papres,()=>S.s.pball,()=>S.s.imb,()=>S.s.igrill,()=>S.s.imel,()=>S.s.ikok,()=>S.s.ipik,()=>S.s.imoe,()=>S.s.iwin,()=>S.s.lkino,()=>(S.s.lkost||0)>2,()=>S.s.cinacht,()=>S.s.cikap,()=>S.s.ciriff,()=>S.s.cirad,()=>S.s.cischwan,()=>S.s.cierw,()=>S.s.cilack,()=>S.s.ciflug,()=>S.s.ciueb,()=>S.s.cidisco,()=>S.s.ciflam,()=>S.s.ciende];
