// ═════════ Zusammen spielen: Klapsgong, Rohrpost, Wanderglocke, vier Spiele (die Ereignisse stehen in anlass.js) ═════════
// Ein Spiel beginnt mit act('zs','go',spiel,startzeit). Wer mitmacht, trägt [Glocke, Spiel+1, Startzeit, Zustand, Wert, Stand, Ereignis, Schub] im Anwesenheitsfeld zs.
// Leitung hat die kleinste Kennung unter den Mitspielenden: Sie rechnet Ball, Figuren und Ende (D). Fällt sie weg, übernimmt die nächste mit dem letzten bekannten Stand.
const ZSN=['Letzter auf der Scholle','Volleyball','Verstecken als Möbel','Putschauto-Fussball'],ZSH=['Die Scholle zerbröselt. Klaps die anderen hinunter!','Klapsen schlägt den Ball. Im Sprung schmetterst du. Bis fünf.','Die Hälfte ist Möbel. Der Rest klapst Stühle.','Schieb den Cervelat ins andere Tor. Springen gibt Schub.'];
const ZSD=[90,150,112,120],ZSM=[12,6,12,6],ZSL=20,ZSX=[cos(3.65)*108,1.15,sin(3.65)*108],ZSP=[0,LY,566],ZSB=['Frau Frisch','Herr Nass','Dolores Kalt'];
// Ab Spiel 4 steht alles in ZSQ: {hin,tick,box,slap0,hit,ctx,ev,modi,ende,raus,klar,kennt}. zsNeu() in zusammen2.js trägt ein Spiel ein
const ZSQ=[],ZSA=Array(15).fill(null),ZS={g:-1,t0:0,st:0,val:0,back:null,fin:0,gl:0,gt:0,a:0,le:0,ex:0,rob:0,sch:0,mk:0,ruf:-1,box:'',schub:0};
Object.assign(LBT,{zsmo:'Anderes Möbel'});
Object.assign(SFX,{
 zgong:()=>{for(const[f,v,d]of[[98,.4,3.4],[147,.22,2.8],[233,.16,2.2],[311,.09,1.5],[466,.05,.9]])tone(f,f*.985,d,v,'sine',0,.004);hiss(2400,.8,.25,.18,700)},
 zpost:()=>{hiss(500,1.2,.7,.35,3200);tone(110,520,.6,.16,'sawtooth',.05,.04);tone(90,60,.25,.4,'sine',.62,.004)},
 zbim:()=>{tone(612,606,.32,.12,'triangle',0,.002);tone(917,905,.22,.07,'sine',0,.002)},
 zhust:()=>{vox([210,150],.11,.34,{fo:[[700,2,1],[1500,3,.7]],rauh:50,br:.5});vox([190,120],.14,.3,{fo:[[650,2,1],[1400,3,.7]],rauh:50,br:.5,at:.2})},
 zschrei:()=>{vox([520,780,430],.34,.3,{fo:[[900,3,1],[1900,4,.6]],rauh:28})}});
// Geräteuhren gehen verschieden. off gleicht die eigene Uhr an die Leitung an
const zsT=g=>ZSA[g]?ck()-ZSA[g].t0+(ZSA[g].off||0):-1e9,zsDrin=()=>ZS.g>=0,zsIn=g=>ZS.g===g,zsWer=id=>id===NET.me?S.name:/^b\d$/.test(id)?ZSB[+id[1]%3]:remotes.get(id)?.name||'Jemand',zsOrt=id=>id===NET.me?P:remotes.get(id);
const zsLeute=g=>{const s=ZSA[g],l=[];if(!s)return l;if(ZS.g===g)l.push(NET.me);for(const r of remotes.values())if(r.zs&&r.zs.g===g&&r.zs.t0===s.t0)l.push(r.id);return l.sort()},zsLeit=g=>zsLeute(g)[0]===NET.me;
const zsSt=id=>id===NET.me?ZS.st:remotes.get(id)?.zs?.st??9,zsVal=id=>id===NET.me?ZS.val:remotes.get(id)?.zs?.val??0;
const zsKennt=g=>ZSQ[g]?!!ZSQ[g].kennt():g===0||(g===1?S.s.strand:S.s.auf);
const zsG=()=>{const g=new T.Group();g.visible=false;scene.add(g);return g},ZGR=Array.from({length:15},zsG); // Eis, Strand, Platz, Chilbi: nur in der Nähe gezeichnet

// ───────── Klapsgong ─────────
const ZGO=[[cos(1.78)*(coast(1.78)-10),sin(1.78)*(coast(1.78)-10),1.78],[VBX,VBZ-7.6,PI/2],[7.6,551.5,PI],[CHA[0]+6.6,CHA[1]-CHA[3]/2-3.4,PI/2]].map(([x,z,w],i)=>({i,x,z,y:i?HS(x,z):H(x,z),w:i?w:PI/2-w,t:-9,o:null}));
function zsGongBau(q){const g=ZGR[q.i],F=i=>['#c8322f','#1f8fd6','#2f7d5b','#7a4fd0','#2f7d5b','#e8542f','#1c2442','#1f8f9a','#5a6fd0','#a045e0','#b8322f','#5d6785','#ffb81c','#c98f25','#1c2442'][i];
 bau(()=>{kFrame(q.x,q.y,q.z,q.i?(q.i===3?0:q.w-PI/2):q.w);for(const s of[-1,1]){kBox(s*1.35,-.6,0,.24,3.5,.24,F(q.i),q.i===6?0:2);kBox(s*1.35,-.6,0,.5,.75,.9,'#5b3a28',0)}kBox(0,2.75,0,3.5,.26,.34,F(q.i),0);kP('box',M4(0,3.01,0,0,0,0,2.4,.14,.26),'#ffc22e')},HFM,g);
 const o=new T.Group(),d=mesh(merge([[cyl(.86,.86,.1,36),'#d9a23a',M4(0,-1.05,0,PI/2)],[new T.TorusGeometry(.86,.07,8,40),'#a86f1c',M4(0,-1.05,0)],[sph(20,12),'#f1c65a',M4(0,-1.05,.05,0,0,0,.27,.27,.12)],[new T.TorusGeometry(.55,.02,6,36),'#a86f1c',M4(0,-1.05,.055)],...[-1,1].map(s=>[cyl(.02,.02,.4,5),'#5b3a28',M4(s*.5,-.2,0)])]),SHINY);
 o.add(d);o.position.set(q.x,q.y+2.75,q.z);o.rotation.y=q.i?(q.i===3?0:q.w-PI/2):q.w;g.add(o);q.o=d;
 for(const s of[0,PI]){const t=textP(ZSN[q.i],2.9,.42,'#fff6e2','#25243f',.66);t.position.set(q.x+sin(o.rotation.y+s)*.2,q.y+3.42,q.z+cos(o.rotation.y+s)*.2);t.rotation.y=o.rotation.y+s;g.add(t)}
}
ZGO.forEach(zsGongBau);
function zsGong(g){const q=ZGO[g];if(ck()<(q.bis||0))return;SFX.zgong();shake=max(shake,.25);
 const s=ZSA[g];if(s&&zsT(g)<ZSD[g]){act('zs','gk',g);if(zsT(g)<-.6&&!zsDrin())zsRein(g);else if(!zsIn(g))toast('Läuft schon. Noch '+Math.ceil(ZSD[g]-zsT(g))+' Sekunden.');return}
 if(zsDrin())return;const t0=r2(ck()+ZSL);act('zs','go',g,t0,r2(ck()));inc('zsgong');gain(5);if(ZSA[g]&&ZSA[g].t0===t0)zsRein(g)}
const zsFrei=()=>play&&!fernW(P.x)&&(P.mode<5)&&!(race&&race.on)&&hat0()<=0&&!P.es.length&&!inKab(P.x);
function zsRein(g){const s=ZSA[g];if(!s||zsDrin()||zsT(g)>-.6)return;
 if(!zsFrei()){toast(fernW(P.x)?'So weit reicht die Rohrpost nicht.':'Zuerst aussteigen, dann mitspielen.');SFX.no();return}
 if(zsLeute(g).length>=ZSM[g]){toast('Schon voll. Die Rohrpost klemmt.');SFX.no();return}
 Object.assign(ZS,{g,t0:s.t0,st:0,val:0,fin:0,gab:0,back:P.ab?[...toL(P.x,P.z),P.y,P.yaw-SH.yaw,0,1].map((v,i,a)=>i===1?a[2]:i===2?a[1]:v):[P.x,P.y,P.z,P.yaw,P.mode===3?3:0],a:0,mk:floor(Math.random()*ZMO.length)});P.tu=P.gl=0;build=null;SFX.zpost();if(!S.s.zspost)toast('Rohrpost! Nur für Gegenstände bis 5 kg.');inc('zspost');fade(()=>{if(zsIn(g))zsHin()})}
// Aus dem Rohr auf den Platz: von oben, leicht versetzt
function zsHin(){const g=ZS.g,L=zsLeute(g),i=max(0,L.indexOf(NET.me));if(ZSQ[g]){const[x,y,z,w]=ZSQ[g].hin(i);P.ride=null;P.kd=P.rol=P.bd=0;P.x=x;P.y=y;P.z=z;P.vx=P.vz=0;P.vy=-3;P.pitch=P.roll=0;P.mode=4;toAir(0);P.safe=now+2.4;P.okx=undefined;camYaw=P.yaw=w;camInit=false;puff(x,y,z,24,3,4);return}
 const a=i*2.4+.5,r=g===0?3.5+(i%3)*1.6:g===1?2.4:g===2?6:2.6,c=g===0?[ZSX[0],ZSX[2]]:g===1?[VBX-4*(i%2?-1:1),VBZ]:g===2?[0,566]:[CHA[0],CHA[1]-8.4];
 P.ride=null;P.kd=0;P.rol=P.bd=0;P.x=c[0]+cos(a)*r;P.z=c[1]+sin(a)*r*(g===3?.3:1);P.y=(g===0?ZSX[1]:HS(P.x,P.z))+(g===3?.3:9);P.vx=P.vz=0;P.vy=-3;P.pitch=P.roll=0;P.mode=4;toAir(0);P.safe=now+2.4;P.okx=undefined;camYaw=P.yaw=atan2(c[0]-P.x,c[1]-P.z);camInit=false;puff(P.x,P.y,P.z,24,3,4)}
function zsRaus(sag){if(!zsDrin())return;const b=ZS.back,Q_=ZSQ[ZS.g];if(sag)toast(sag);Q_?.raus?.();ZS.g=-1;ZS.st=0;ZS.sch=0;zsAugen(0);SFX.zpost();
 fade(()=>{if(zsDrin())return;P.ride=null;P.vx=P.vy=P.vz=0;P.pitch=P.roll=0;P.frei=0;P.kd=0;P.rl=null;P.rsm=0;[P.x,P.z]=b[5]?toW(b[0],b[2]):[b[0],b[2]];P.y=b[1]+(b[4]?0:.02);P.yaw=camYaw=b[3]+(b[5]?SH.yaw:0);P.mode=b[4];P.safe=now+2;P.okx=undefined;camInit=false;puff(P.x,P.y+.5,P.z,16,3,3)})}
let zsBl=0;function zsAugen(v){if(v===zsBl)return;zsBl=v;$('fade').style.opacity=v?.97:0;if(v)$('fade').style.background='#14122a'}

// ───────── Wanderglocke: Wer den Träger klapst, hat sie ─────────
const ZGL=merge([[new T.LatheGeometry([[.02,.3],[.16,.29],[.2,.2],[.22,.02],[.3,-.22],[.27,-.22],[.2,0],[.02,.2]].map(p=>new T.Vector2(...p)),24).scale(1,1,.72),'#d9a23a'],[sph(10,8),'#7a4a1c',M4(0,-.24,0,0,0,0,.075)],[new T.TorusGeometry(.29,.055,6,26),'#c8322f',M4(0,.42,-.17,.95,0,0,1,1,1.6)],...[-.17,0,.17].map(x=>[sph(8,6),'#fff6e2',M4(x,.24-abs(x)*.5,.155,0,0,0,.035)])]);SHARED.add(ZGL);
function zsAnhang(o,an){if(!o)return;let m=o.u.zgl;if(an&&!m){m=o.u.zgl=mesh(ZGL,SHINY);m.position.set(0,o.u.st?.58:.34,o.u.st?.44:.4);m.scale.setScalar(o.u.st?1:.7);(o.u.b||o).add(m)}if(m){m.visible=!!an;if(an)m.rotation.z=sin(now*7)*.16}}
function zsGlocke(dt){zsAnhang(avatar,ZS.gl);if(ZS.gl&&play){if(P.mode<2&&P.sp>1&&now>ZS.gt){ZS.gt=now+.75;SFX.zbim()}ZS.gm=(ZS.gm||0)+dt;if(ZS.gm>60){ZS.gm=0;if(remotes.size){geld(3);toast('Glockengeld: 3 Stäbli')}}}
 for(const r of remotes.values()){const an=r.zs&&r.zs.gl;zsAnhang(r.o,an);if(an&&r.mode<2&&r.sp>1&&now>(r.zbt||0)){r.zbt=now+.75;sfxAt('zbim',r.x,r.z,45)}}}

// ───────── Figuren: Leute, die leere Plätze füllen ─────────
const ZFI=[[4,2],[1,6],[6,3],[3,7],[0,8],[5,1],[2,9]].map(([a,b],i)=>{const s=rigB(BADH[a]),l=rigB(leutG(b));for(const r of[s,l]){r.g.visible=false;scene.add(r.g)}return{i,s,l,r:s,sc:1,x:0,y:0,z:0,yaw:0,sp:0,ph:i,an:0}});
// 0 bis 2 spielen, 3 bis 6 gehören den Ereignissen. Nur in der Nähe, denn dieselbe Figur kann an zwei Orten gleichzeitig gebraucht werden
const zsFig=(i,bad,x,y,z,yaw,sp,w,dt)=>{const o=ZFI[i];if(hypot(x-cam.position.x,z-cam.position.z)>125)return o;if(!o.an||hypot(o.x-x,o.z-z)>6){o.x=x;o.y=y;o.z=z;o.yaw=yaw}const r=bad?o.s:o.l;(bad?o.l:o.s).g.visible=false;o.r=r;const k=1-exp(-dt*12);o.x=lerp(o.x,x,k);o.y=lerp(o.y,y,k);o.z=lerp(o.z,z,k);o.yaw+=adiff(yaw,o.yaw)*k;o.sp=sp;o.an=now;r.g.visible=true;rigP(o,dt,w);blob(o.x,o.y,o.z,.45);return o};

// ───────── Spiel 1: Letzter auf der Scholle ─────────
const ZSW=2.05,ZSS=ZSW/sqrt(3),ZTI=[];for(let r=-5;r<=5;r++)for(let q=-5;q<=5;q++)if(abs(q+r)<=5)ZTI.push({q,r,x:ZSW*(q+r/2),z:ZSW*.8660254*r});
const ZTK=new Map(ZTI.map((t,i)=>[t.q*32+t.r,i])),ZTF={t0:-1,T:[]};
// Reihenfolge des Zerbröselns aus der Startzeit: von aussen nach innen, mit Unordnung
function zsFall(t0){if(ZTF.t0===t0)return ZTF.T;ZTF.t0=t0;const R=rng(floor(t0*100)%2147483647),l=ZTI.map((t,i)=>[i,hypot(t.x,t.z)+R()*3.6]).sort((a,b)=>b[1]-a[1]);ZTF.T=[];l.forEach(([i],k)=>ZTF.T[i]=k===l.length-1?80:6+k/(l.length-2)*62);return ZTF.T}
function zsPlatte(x,z){const r=(z-ZSX[2])/(ZSW*.8660254),q=(x-ZSX[0])/ZSW-r/2,s=-q-r;let a=round(q),b=round(r);const c=round(s),da=abs(a-q),db=abs(b-r),dc=abs(c-s);if(da>db&&da>dc)a=-b-c;else if(db>dc)b=-a-c;return ZTK.get(a*32+b)??-1}
const zsHaelt=(i,t)=>i>=0&&t<zsFall(ZSA[0].t0)[i];
ZSF.f=(x,z,y)=>{if(!ZSA[0]||abs(x-ZSX[0])>13||abs(z-ZSX[2])>13||y<ZSX[1]-.75)return-99;return zsHaelt(zsPlatte(x,z),zsT(0))?ZSX[1]:-99};
const ZTM=(()=>{const g=merge([[cyl(ZSS*.985,ZSS*.99,.22,6),'#ffffff',M4(0,-.11,0)],[cyl(ZSS*.97,ZSS*.72,1.35,6),'#8fd0ee',M4(0,-.9,0)]]),m=new T.InstancedMesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.35,flatShading:true}),ZTI.length);m.frustumCulled=false;m.castShadow=m.receiveShadow=true;m.visible=false;ZTI.forEach((_,i)=>m.setColorAt(i,new T.Color('#fff')));scene.add(m);return m})(),ZTC=new T.Color(),ZTX=new T.Object3D();
const ZROB=new Map(),zsRobbe=(id,x,z,yaw,y)=>{let m=ZROB.get(id);if(!m){m=mesh(SEALG,SHINY);scene.add(m);ZROB.set(id,m)}m.visible=true;m.zt=now;m.position.set(x,y,z);m.rotation.set(-.35+sin(now*3+x)*.08,yaw,0,'YXZ');if(Math.random()<.12)puff(x,.1,z,2,1.5,1.5)};
const ZFS=Array.from({length:10},()=>{const o=mesh(FISHG,SHINY);o.visible=false;o.scale.setScalar(1.5);scene.add(o);return{o,t:-9}});let zfi=0;
function zsWurf(x,z,vx,vz){const f=ZFS[zfi=(zfi+1)%ZFS.length];Object.assign(f,{x,y:.9,z,vx,vy:5.4,vz,t:now});sfxAt('whoosh',x,z,40)}
function zsFische(dt){for(const f of ZFS){const an=now-f.t<2.4;f.o.visible=an;if(!an)continue;f.vy-=10*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.z+=f.vz*dt;f.o.position.set(f.x,f.y,f.z);f.o.rotation.set(now*11,atan2(f.vx,f.vz),0,'YXZ');
  const l=hypot(f.vx,f.vz)||1,tr=o=>hypot(o.x-f.x,o.z-f.z)<.95&&f.y>o.y-.2&&f.y<o.y+1.6;
  if(zsIn(0)&&ZS.st===1&&P.mode!==4&&tr(P)&&!(P.safe>now)){f.t=-9;hitMe(f.vx/l,f.vz/l,7,'Fisch im Gesicht');continue}
  if(zsIn(0)&&zsLeit(0))for(const b of zsD(0).b)if(!b.st&&tr(b)){f.t=-9;zsStoss(b,f.vx/l,f.vz/l,7);break}
  if(f.y<-.2){f.t=-9;puff(f.x,.1,f.z,10,2,3);sfxAt('blub',f.x,f.z,30)}}}
const zsStoss=(b,dx,dz,pw)=>{b.vx=dx*pw;b.vz=dz*pw;b.kn=now+.85;b.vy=2.5};
const zsD=g=>ZSA[g].D||(ZSA[g].D={r:null,b:[],sc:[0,0],k:[],e:null});
function zsScholle(dt,t){const s=ZSA[0],D=zsD(0),F=zsFall(s.t0);
 ZTM.visible=t<ZSD[0]&&hypot(cam.position.x-ZSX[0],cam.position.z-ZSX[2])<330;
 if(ZTM.visible){ZTI.forEach((p,i)=>{const r=F[i]-t,w=r<1.7&&r>0,a=max(0,-r);ZTX.position.set(ZSX[0]+p.x+(w?sin(now*50+i)*.03:0),ZSX[1]-(a?a*a*4:0)-(t<-ZSL+1.4?(-ZSL+1.4-t)*2:0),ZSX[2]+p.z);ZTX.rotation.set(a*.6,0,a*.4*(i%2?1:-1));ZTX.scale.setScalar(a>1.2?.001:1);ZTX.updateMatrix();ZTM.setMatrixAt(i,ZTX.matrix);ZTM.setColorAt(i,ZTC.set(w?(sin(now*22)>0?'#ff5a3c':'#ffb13d'):r<5?'#ffd9a0':'#ffffff'));
   if(a>0&&a<dt*1.5){puff(ZSX[0]+p.x,.4,ZSX[2]+p.z,8,2,3);sfxAt('stone',ZSX[0]+p.x,ZSX[2]+p.z,45)}});ZTM.instanceMatrix.needsUpdate=true;ZTM.instanceColor.needsUpdate=true}
 if(zsIn(0)){if(ZS.st===1&&P.mode!==67&&(P.mode===3||P.y<.2))zsNass();else if(ZS.st===0&&P.y<.2&&P.mode!==4)zsHin()}
 if(!zsIn(0)||t<0||!zsLeit(0)||D.e)return;
 if(!D.r){if(t<.4)return;D.r=zsLeute(0).slice(0,ZSM[0]);D.b=Array.from({length:clamp(4-D.r.length,0,3)},(_,i)=>({x:ZSX[0]+cos(i*2.1+1)*5,y:ZSX[1],z:ZSX[2]+sin(i*2.1+1)*5,yaw:0,sp:0,st:0,vx:0,vy:0,vz:0,cd:now+5+i,nt:0,tx:ZSX[0],tz:ZSX[2]}))}
 const wach=D.r.filter(id=>zsSt(id)<2);
 for(const b of D.b){if(b.st)continue;const pl=zsPlatte(b.x,b.z),h=zsHaelt(pl,t),kn=b.kn>now;b.cd??=now+2;b.vx??=0;b.vy??=0;b.vz??=0;
  if(!(now<b.nt)||pl>=0&&F[pl]-t<1.6&&!(b.fl>now)){b.nt=now+1.2;let q=null,m=1e9;const gegn=wach.map(zsOrt).filter(o=>o&&o.y>.5),z=gegn.length&&Math.random()<.45?pick(gegn):null;
   if(z&&F[zsPlatte(z.x,z.z)]-t>3){b.tx=z.x;b.tz=z.z}else{b.fl=now+1;ZTI.forEach((p,i)=>{const r=F[i]-t;if(r<4)return;const w=hypot(p.x+ZSX[0]-b.x,p.z+ZSX[2]-b.z)+Math.random()*4-min(20,r)*.25;if(w<m){m=w;q=p}});if(q){b.tx=ZSX[0]+q.x;b.tz=ZSX[2]+q.z}}}
  if(kn){b.vx*=exp(-dt*1.1);b.vz*=exp(-dt*1.1)}else{const dx=b.tx-b.x,dz=b.tz-b.z,d=hypot(dx,dz)||1,v=d>.4?2.9:0;b.vx=lerp(b.vx,dx/d*v,min(1,dt*6));b.vz=lerp(b.vz,dz/d*v,min(1,dt*6));if(v)b.yaw+=adiff(atan2(dx,dz),b.yaw)*min(1,dt*8)}
  for(const o of D.b)if(o!==b&&!o.st){const dx=b.x-o.x,dz=b.z-o.z,d=hypot(dx,dz)||.01;if(d<.8){b.x+=dx/d*dt*1.5;b.z+=dz/d*dt*1.5}}
  b.x+=b.vx*dt;b.z+=b.vz*dt;b.sp=kn?0:hypot(b.vx,b.vz);b.vy-=14*dt;b.y+=b.vy*dt;if(h&&b.y<ZSX[1]&&b.y>ZSX[1]-.7){b.y=ZSX[1];b.vy=0}
  if(b.y<-.3){b.st=2;b.t=r2(t);puff(b.x,.1,b.z,30,4,6);sfxAt('blub',b.x,b.z,60)}
  if(!kn&&now>b.cd)for(const id of wach){const o=zsOrt(id);if(!o)continue;const dx=o.x-b.x,dz=o.z-b.z,d=hypot(dx,dz)||1;if(d<1.6&&abs(o.y-b.y)<1){b.cd=now+2.6+Math.random()*2.4;b.yaw=atan2(dx,dz);b.kl=now+.4;act('slap',id,r2(dx/d),r2(dz/d),7,zsWer('b'+D.b.indexOf(b)));break}}}
 const L=[...wach,...D.b.flatMap((b,i)=>b.st?[]:['b'+i])];
 if(t>2&&(L.length<=1||t>ZSD[0]-6)){let w=L;if(!w.length){const a=[...D.r.map(id=>[id,zsVal(id)]),...D.b.map((b,i)=>['b'+i,b.t||0])].sort((x,y)=>y[1]-x[1]);w=[a[0][0]]}D.e=[w,w[0]]}}
function zsNass(){if(!zsIn(0))return false;if(ZS.st===0){zsHin();return true}if(ZS.st!==1)return P.mode===67;ZS.st=2;ZS.val=r2(zsT(0));ZS.a=atan2(P.z-ZSX[2],P.x-ZSX[0]);P.mode=67;P.vx=P.vy=P.vz=0;P.pitch=P.roll=0;SFX.splash();puff(P.x,.1,P.z,40,5,7);inc('zsrob');toast('Platsch!',1);toast('Du bist jetzt eine Robbe. Klapsen wirft Fische.');return true}
function zsModi(dt){if(ZSQ[ZS.g]?.modi){ZSQ[ZS.g].modi(dt);return}if(!zsIn(0)){P.mode=0;return}ZS.a-=I.x*dt*.85;const c=cos(ZS.a),s=sin(ZS.a);P.x=lerp(P.x,ZSX[0]+c*15,min(1,dt*6));P.z=lerp(P.z,ZSX[2]+s*15,min(1,dt*6));P.y=-.35+sin(now*2.2)*.12;P.sp=abs(I.x)*8;P.yaw=atan2(ZSX[0]-P.x,ZSX[2]-P.z)}

// ───────── Spiel 2: Volleyball, Pinguin gegen Pinguin ─────────
const zvTeam=(D,id)=>{const i=D.r?D.r.indexOf(id):-1;return i<0?/^b/.test(id)?1:-1:i%2},zvAlle=D=>[...D.r,...D.b.map((_,i)=>'b'+i)],zvOrt=(D,id)=>/^b\d$/.test(id)?D.b[+id[1]]:zsOrt(id);
// k: x y z vx vy vz Zustand(0 Aufschlag, 1 Flug, 2 tot) Aufschläger lx lz Zähler letzteSeite
function zvSchuss(k,tx,tz,T_,seite){const y1=HS(tx,tz)+.25;let vx=0,vy=0;for(let i=0;i<9;i++){vx=(tx-k[0])/T_;vy=(y1-k[1])/T_+4.5*T_;const tn=(VBX-k[0])/(vx||.001),yn=k[1]+vy*tn-4.5*tn*tn;if(tn<=0||tn>=T_||yn>VBB+2.8)break;T_+=.12}k[3]=vx;k[4]=vy;k[5]=(tz-k[2])/T_;k[6]=1;k[8]=tx;k[9]=tz;k[10]++;k[11]=seite;SFX.plopp()}
function zvSchlag(){const s=ZSA[1],D=zsD(1),k=s.K;if(!D.r||!k||D.e)return false;const me=zvTeam(D,NET.me);if(me<0)return false;const q=me?-1:1,sm=P.mode===4&&k[1]>VBB+1.5,d=hypot(P.x-k[0],P.z-k[2]);
 if(k[6]===0?D.r[k[7]]!==NET.me:k[6]!==1||d>2.5||k[11]===me||k[1]-P.y>3.2||k[1]-P.y<-.6)return false;
 let dx=sin(P.yaw),dz=cos(P.yaw);if(dx*q<.35)dx=.35*q;const tx=VBX+q*(2.4+Math.random()*4.6),tz=clamp(P.z+dz/abs(dx)*abs(tx-P.x),VBZ-3.7,VBZ+3.7),n=k[10],T_=sm?.72:1.5;
 zvSchuss(k,tx,tz,T_,me);s.kt=now+.7;SFX.slap();if(sm){shake=max(shake,.2);inc('schmett')}gain(2);if(!zsLeit(1))act('zs','vh',n,r2(tx),r2(tz),T_,me);return true}
function zsVolley(dt,t){const s=ZSA[1],D=zsD(1);
 if(zsIn(1)&&ZS.st===1&&P.mode<5){const me=zvTeam(D,NET.me);if(me===0)P.x=clamp(P.x,VBX-10.5,VBX-.45);else if(me===1)P.x=clamp(P.x,VBX+.45,VBX+10.5);P.z=clamp(P.z,VBZ-6.6,VBZ+6.6)}
 if(zsIn(1)&&ZS.st===1&&!ZS.platz&&D.r){ZS.platz=1;const i=D.r.indexOf(NET.me),w=i%2;P.x=VBX+(w?4.5:-4.5);P.z=VBZ+[0,-2.4,2.4][i>>1];P.y=HS(P.x,P.z);P.vx=P.vz=0;P.mode=0;P.yaw=camYaw=w?-PI/2:PI/2;camInit=false;toast(w?'Du spielst rechts.':'Du spielst links.')}
 let k=s.K;if(zsIn(1)&&t>=0&&zsLeit(1)&&!D.e){
  if(!D.r){if(t<.4)return;D.r=zsLeute(1).slice(0,ZSM[1]);D.b=D.r.length%2?[{x:VBX+4,y:0,z:VBZ,yaw:-PI/2,sp:0,st:0}]:[];k=s.K=[VBX-4,9,VBZ,0,0,0,0,0,VBX,VBZ,0,-1];s.pt=now+1}
  k=s.K??=D.k.length?D.k.slice():[VBX-4,9,VBZ,0,0,0,0,0,VBX,VBZ,0,-1];s.pt??=now;s.auf??=0;
  const A=zvAlle(D),punkt=w=>{D.sc[w]++;k[6]=2;s.pt=now+1.8;const T1=A.filter(id=>zvTeam(D,id)===w);s.auf++;k[7]=T1.length?A.indexOf(T1[s.auf%T1.length]):0;act('zs','vp',D.sc[0],D.sc[1],w)};
  if(k[6]===0){const id=A[k[7]],o=zvOrt(D,id);if(!o||!/^b/.test(id)&&!zsLeute(1).includes(id))k[7]=(k[7]+1)%A.length;else{const w=zvTeam(D,id);k[0]=o.x+sin(o.yaw)*.7;k[1]=o.y+1.5+abs(sin(now*4))*.25;k[2]=o.z+cos(o.yaw)*.7;k[3]=k[4]=k[5]=0;if(now>s.pt+(/^b/.test(id)?1.2:9))zvSchuss(k,VBX+(w?-1:1)*(3+Math.random()*3),VBZ+(Math.random()-.5)*6,1.7,w)}}
  else if(k[6]===1){if(k[1]<HS(k[0],k[2])+.2&&k[4]<0)punkt(k[0]>VBX?0:1)}else if(now>s.pt){k[6]=0;k[11]=-1;s.pt=now}
  for(const b of D.b){b.sp=0;const komm=k[6]===1&&k[11]!==1&&k[8]>VBX;if(k[6]===0&&A[k[7]]==='b0'){geh(b,VBX+6,VBZ,3,dt);if(!b.sp)b.yaw=-PI/2}else if(komm){if(s.bn!==k[10]){s.bn=k[10];s.bo=Math.random()<.8}const d=geh(b,k[8]+.3,k[9],4.6,dt);if(s.bo&&d<1&&k[4]<0&&k[1]<VBB+1.5){b.kl=now+.4;zvSchuss(k,VBX-1.8-Math.random()*5.4,VBZ+(Math.random()-.5)*6.8,1.55,1);s.bo=0}}else geh(b,VBX+4,VBZ,2.6,dt);b.y=HS(b.x,b.z)}
  D.k=k.map(r2);if(max(...D.sc)>=5||t>ZSD[1]-6){const w=D.sc[0]===D.sc[1]?-1:D.sc[0]>D.sc[1]?0:1,l=A.filter(id=>w<0||zvTeam(D,id)===w);D.e=[l,w<0?'':l[floor(t*7)%l.length]]}}
 if(k&&k[6]===1){k[4]-=9*dt;k[0]+=k[3]*dt;k[1]+=k[4]*dt;k[2]+=k[5]*dt}}
// Während eines Spiels gehören Ball, Tafel und Zielring hierher. Die beiden vom Feld pfeifen, meistens dasselbe
function zsVolleyBild(dt){const t=zsT(1);if(!ZSA[1]||t>ZSD[1])return false;const s=ZSA[1],D=zsD(1),k=s.K||[VBX,VBB+.27,VBZ-5.6,0,0,0,2];VBN.on=0;VBN.a=D.sc[0];VBN.b=D.sc[1];vbZ();VBL.position.set(k[0],max(k[1],HS(k[0],k[2])+.27),k[2]);if(k[6]===1)VBL.rotation.x+=dt*9;VRI.visible=k[6]===1;if(VRI.visible)vbRing(k[8],k[9],1+.15*sin(now*12));blob(k[0],HS(k[0],k[2]),k[2],.3);
 VO.forEach((o,i)=>{const x=VBX+(i?1.1:-1.1),z=VBZ+6.3;geh(o,x,z,3.5,dt);o.y=HS(o.x,o.z);o.r.g.visible=ZGR[1].visible;if(!o.sp)o.yaw+=adiff(PI,o.yaw)*dt*6;if(ZGR[1].visible){rigP(o,dt,{zeig:s.pf>now&&i===s.ps?1:0});blob(o.x,o.y,o.z,.45)}o.sp=0});return true}

// ───────── Spiel 3: Verstecken als Möbel ─────────
const ZMO=[['Stuhl',merge([[RBX(.56,.09,.56),'#d98a1a',M4(0,.52,0)],[RBX(.56,.7,.08),'#d98a1a',M4(0,.9,-.25)],...[-1,1].flatMap(a=>[-1,1].map(b=>[cyl(.035,.03,.5,6),'#5b3a28',M4(a*.22,.25,b*.22)]))])],
 ['Stehlampe',merge([[cyl(.26,.3,.07,20),'#30364d',M4(0,.035,0)],[cyl(.03,.03,1.4,8),'#30364d',M4(0,.75,0)],[cyl(.2,.36,.42,20),'#ffd98a',M4(0,1.55,0)]])],
 ['Käselaib',merge([[cyl(.5,.5,.42,28),'#e8b545',M4(0,.21,0)],[cyl(.44,.44,.02,28),'#fbe3a0',M4(0,.43,0)],...[0,1,2,3].map(i=>[sph(8,6),'#c98f25',M4(cos(i*1.7)*.28,.43,sin(i*1.7)*.28,0,0,0,.07,.025,.07)])])],
 ['Klo',merge([[cyl(.2,.26,.4,16),'#fff',M4(0,.2,.06)],[new T.TorusGeometry(.24,.06,8,22),'#fff',M4(0,.43,.1,PI/2,0,0,1,1.2,1)],[cyl(.22,.22,.02,18),'#7fd0f0',M4(0,.4,.1)],[RBX(.5,.6,.2),'#fff',M4(0,.68,-.24)],[RBX(.12,.04,.08),'#e8b02a',M4(.12,1,-.24)]])],
 ['Kühlschrank',merge([[RBX(.78,1.6,.66),'#eef4f8',M4(0,.8,0)],[RBX(.72,.02,.02),'#8f99b3',M4(0,1.08,.335)],[RBX(.05,.32,.05),'#8f99b3',M4(-.28,1.28,.36)],[RBX(.05,.32,.05),'#8f99b3',M4(-.28,.8,.36)],[RBX(.14,.1,.02),'#e8364f',M4(.16,1.34,.34)]])],
 ['Zimmerpflanze',merge([[cyl(.27,.2,.38,14),'#b85a36',M4(0,.19,0)],...[0,1,2,3,4,5,6].map(i=>[sph(8,6),i%2?'#2f8f3e':'#5aa84a',M4(sin(i*.9)*.22,.72+(i%3)*.2,cos(i*.9)*.22,.4,i,0,.12,.34,.2)])])],
 ['Briefkasten',merge([[cyl(.05,.05,.75,8),'#30364d',M4(0,.37,0)],[RBX(.52,.6,.36),'#ffc22e',M4(0,1.02,0)],[RBX(.36,.05,.02),'#30241a',M4(0,1.16,.185)],[RBX(.3,.18,.02),'#fff',M4(0,.92,.185)]])]];for(const m of ZMO)SHARED.add(m[1]);
const ZMV={t0:-1,l:[]};
function zsMoebel(t0){if(ZMV.t0===t0)return ZMV.l;for(const m of ZMV.l)m.o.removeFromParent();ZMV.t0=t0;ZMV.l=[];const R=rng(floor(t0*100)%2147483647),l=ZMV.l;
 for(let n=0;n<900&&l.length<34;n++){const a=R()*TAU,r=6.4+R()*21,x=ZSP[0]+cos(a)*r,z=ZSP[2]+sin(a)*r,y=HS(x,z),k=floor(R()*ZMO.length),w=R()*TAU;if(abs(y-LY)>.6||l.some(m=>hypot(m.x-x,m.z-z)<2.1)||HAUS.some(h=>abs(x-h.x)<h.X+1.1&&abs(z-h.z)<h.Z+1.1)||aIn(x,y+.6,z,.75)||[ZGO[2],...ZVK].some(q=>hypot(q.x-x,q.z-z)<2.6))continue;const o=mesh(ZMO[k][1],SHINY);o.position.set(x,y+.05,z);o.rotation.y=w;ZGR[2].add(o);l.push({i:l.length,x,y:y+.05,z,w,k,o,f:0})}return l}
const zmSucht=(D,id)=>D.r&&D.k.includes(D.r.indexOf(id)),zmBots=D=>D.r?max(0,3-(D.r.length-D.k.length)):0,zmIch=()=>zsIn(2)&&ZS.st===1&&zsD(2).r&&!zmSucht(zsD(2),NET.me),zsTarn=r=>{const z=r.zs;return z&&z.g===2&&z.st===1&&ZSA[2]&&ZSA[2].t0===z.t0&&zsD(2).r&&!zmSucht(zsD(2),r.id)};
const ZMB=new Map(),zmBild=(id,k,x,y,z,yaw)=>{let m=ZMB.get(id);if(!m){m=mesh(ZMO[0][1],SHINY);scene.add(m);ZMB.set(id,m)}m.geometry=ZMO[k][1];m.visible=true;m.zt=now;m.position.set(x,y,z);m.rotation.y=yaw};
const zmHust=t=>{const u=t-30;if(u<0)return-1;return u%14};
function zsVersteck(dt,t){const D=zsD(2),M=zsMoebel(ZSA[2].t0),nb=zmBots(D),h=zmHust(t),hop=h>=0&&h<.5?sin(h/.5*PI)*.28:0,neu=h>=0&&h<dt*1.5;
 for(const m of M){const b=m.i<nb&&!m.f;m.o.visible=true;if(m.f){const a=min(1,(now-m.f)*3);m.o.rotation.set(m.bot?0:-a*1.45,m.w,0,'YXZ');if(m.bot)m.o.visible=now-m.f<.25}else m.o.position.y=m.y+(b?hop:0)+(b&&sin(now*.7+m.i*2)>.985?abs(sin(now*30))*.03:0);if(b&&neu)sfxAt('zhust',m.x,m.z,34,1.5)}
 M.filter(m=>m.bot&&now-m.f<7).slice(0,3).forEach((m,i)=>{const u=now-m.f,v=u<1.4?0:(u-1.4)*4;zsFig(i,0,m.x+sin(m.w)*v,m.y-.05,m.z+cos(m.w)*v,m.w,u<1.4?0:4,{up:u<1.4?1:0},dt)});
 for(const r of remotes.values())if(zsTarn(r)){r.o.visible=r.lb.visible=false;zmBild(r.id,clamp(r.zs.val|0,0,ZMO.length-1),r.x,r.y+hop,r.z,r.yaw);if(neu)sfxAt('zhust',r.x,r.z,34,1.5)}
 if(zmIch()){if(avatar)avatar.visible=false;zmBild('ich',ZS.mk,P.x,P.y+hop,P.z,P.yaw);ZS.val=ZS.mk;if(neu){SFX.zhust();toast('Du musst husten. Hoffentlich hört es niemand.')}}
 if(zsIn(2)){const d=hypot(P.x-ZSP[0],P.z-ZSP[2]);if(d>31&&P.mode<5){P.x=ZSP[0]+(P.x-ZSP[0])*31/d;P.z=ZSP[2]+(P.z-ZSP[2])*31/d}
  const such=D.r&&ZS.st===1&&zmSucht(D,NET.me);zsAugen(such&&t<18?1:0);if(such&&!ZS.vb){ZS.vb=1;ZS.val=8}if(D.r&&ZS.st===1&&!ZS.an_){ZS.an_=1;toast(such?'Du suchst!':'Du bist ein Möbel!',1);toast(such?'Augen zu bis 18. Dann hast du acht Klapse.':'Aktion wechselt das Möbel. Stillstehen hilft.')}}
 if(!zsIn(2)||t<0||!zsLeit(2)||D.e)return;
 if(!D.r){if(t<.4)return;D.r=zsLeute(2).slice(0,ZSM[2]);const n=D.r.length,R=rng(floor(ZSA[2].t0*100)%2147483647),i=D.r.map((_,i)=>[i,R()]).sort((a,b)=>a[1]-b[1]).map(a=>a[0]);D.k=i.slice(0,Math.ceil(n/4)).sort((a,b)=>a-b);return}
 if(t<20)return;const da=zsLeute(2),H_=D.r.filter(id=>!zmSucht(D,id)&&da.includes(id)&&zsSt(id)<2),SU=D.r.filter(id=>zmSucht(D,id)&&da.includes(id)),fb=M.filter(m=>m.i<nb&&!m.f).length;
 if(!H_.length&&!fb)D.e=[SU,SU[0]||''];else if(!SU.length||t>ZSD[2]-6||t>22&&SU.every(id=>zsVal(id)<=0))D.e=[H_,H_.length?H_[floor(ZSA[2].t0)%H_.length]:'']}
function zmKlaps(){const D=zsD(2),t=zsT(2);if(!D.r||D.e||t<18)return false;if(zmIch()){act('zs','mq',ZS.mk);gain(3);return true}
 let b=null,bd=2.5;const fx=sin(P.yaw),fz=cos(P.yaw),pr=(x,z,q)=>{const dx=x-P.x,dz=z-P.z,d=hypot(dx,dz);if(d<bd&&(d<.8||(dx*fx+dz*fz)/d>.3)){bd=d;b=q}};
 for(const m of zsMoebel(ZSA[2].t0))if(!m.f)pr(m.x,m.z,m);for(const r of remotes.values())if(zsTarn(r))pr(r.x,r.z,r);if(!b)return false;
 if(ZS.val<=0){toast('Keine Klapse mehr. Schauen ist erlaubt.');SFX.no();return true}SFX.slap();shake=max(shake,.18);
 if(b.zs){act('zs','mf','p',b.id);inc('zsfund');gain(30);ZS.val=min(8,ZS.val+1)}else{const w=b.i<zmBots(D);act('zs','mf','d',b.i);if(w){inc('zsfund');gain(25);ZS.val=min(8,ZS.val+1);toast('Gefunden!',1)}else{ZS.val--;toast(pick(['Nur ein echtes Möbel. Es ist beleidigt.','Das war Eichenfurnier. Unschuldiges.','Falsch. Das Möbel meldet sich beim Mieterverband.','Niemand drin. Jetzt auch nichts mehr dran.'])+' Noch '+ZS.val+'.')}}return true}

// ───────── Spiel 4: Putschauto-Fussball ─────────
const ZCV=new T.Group(),ZCR=mesh(merge([[new T.CapsuleGeometry(.5,.95,8,22),'#b5532f',M4(0,0,0,0,0,PI/2)],...[-1,1].flatMap(s=>[[RBX(.05,.5,.07),'#e8a878',M4(s*.965,0,0)],[RBX(.05,.07,.5),'#e8a878',M4(s*.965,0,0)]]),...[0,1,2].map(i=>[RBX(.9,.03,.07),'#8a3a1e',M4(0,cos(i*TAU/3)*.495,sin(i*TAU/3)*.495,i*TAU/3)])]),SHINY);ZCV.add(ZCR);ZGR[3].add(ZCV);
const ZTW=1.95,ZTL=CHA[2]/2;bau(()=>{for(const s of[-1,1]){const c=s<0?'#e8364f':'#2f5fa8';kFrame(CHA[0]+s*(ZTL-.05),LY+.12,CHA[1],0);for(const q of[-1,1])kP('box',M4(0,0,q*ZTW,0,0,0,.18,1.75,.18),c);kP('box',M4(0,1.75,0,0,0,0,.18,.18,ZTW*2+.18),c);kP('box',M4(-s*.9,.012,0,0,0,0,1.8,.02,ZTW*2),mixc(c,'#5a5566',.45));for(let i=1;i<8;i++)kP('box',M4(s*.12,0,-ZTW+i*ZTW/4,0,0,0,.025,1.75,.025),'#fff')}},HFM,ZGR[3]);
const zsAutoAn=()=>!!ZSA[3]&&zsT(3)<ZSD[3],zsAutoP=(i,o)=>{const D=ZSA[3].D,b=D&&D.b[0];if(i===4&&b)return{x:b.x,z:b.z,yaw:b.yaw};return{x:CHA[0]-6.6+i*3.3,z:CHA[1]+CHA[3]/2+2.6,yaw:PI}};
const zsSchub=()=>{if(!zsIn(3)||ZS.st!==1)return false;if(now>ZS.sch){ZS.sch=now+2;P.vx+=sin(P.yaw)*9;P.vz+=cos(P.yaw)*9;SFX.whoosh();puff(P.x-sin(P.yaw),P.y,P.z-cos(P.yaw),18,3,2)}return true};
const zfTritt=(k,o,vx,vz)=>{const dx=k[0]-o.x,dz=k[1]-o.z,d=hypot(dx,dz)||.01;if(d>1.62)return false;const nx=dx/d,nz=dz/d,rel=(vx-k[2])*nx+(vz-k[3])*nz;k[0]=o.x+nx*1.63;k[1]=o.z+nz*1.63;if(rel>0){k[2]+=nx*rel*1.55;k[3]+=nz*rel*1.55}return rel>.3};
function zsFussball(dt,t){const s=ZSA[3],D=zsD(3);if(zsIn(3)&&ZS.st===1&&P.mode!==38&&D.r&&!ZS.fin){const i=D.r.indexOf(NET.me),w=i%2;P.mode=38;P.frei=0;P.ban=null;P.x=CHA[0]+(w?1:-1)*5.5;P.z=CHA[1]+((i>>1)-1)*2.6+(D.r.length<3?2.6:0);P.vx=P.vz=0;P.roll=P.pitch=0;P.yaw=camYaw=w?-PI/2:PI/2;camInit=false;SFX.up();toast(w?'Du bist Blau. Ins rote Tor!':'Du bist Rot. Ins blaue Tor!',1)}
 let k=s.K??=D.k.length?D.k.slice():[CHA[0],CHA[1],0,0,0];const leit=zsIn(3)&&t>=0&&zsLeit(3)&&!D.e;
 if(leit&&!D.r){if(t<.4)return;D.r=zsLeute(3).slice(0,ZSM[3]);D.b=D.r.length%2?[{x:CHA[0]+5.5,y:LY,z:CHA[1],yaw:-PI/2,sp:0,st:0,vx:0,vz:0}]:[]}
 if(D.r&&!D.e){const X=ZTL-.5,Z=CHA[3]/2-.5,f=exp(-dt*.55);k[2]*=f;k[3]*=f;const v=hypot(k[2],k[3]);if(v>17){k[2]*=17/v;k[3]*=17/v}k[0]+=k[2]*dt;k[1]+=k[3]*dt;if(abs(k[1]-CHA[1])>Z){const q=sign(k[1]-CHA[1]);k[1]=CHA[1]+q*Z;k[3]=-q*abs(k[3])*.8}
  const tor=abs(k[1]-CHA[1])<ZTW-.25;if(abs(k[0]-CHA[0])>X&&(!tor||now<(s.pause||0))){const q=sign(k[0]-CHA[0]);k[0]=CHA[0]+q*X;k[2]=-q*abs(k[2])*.8}
  if(zsIn(3)&&P.mode===38&&zfTritt(k,P,P.vx,P.vz)){s.kt=now+.22;if(now>(s.tt||0)){s.tt=now+.12;SFX.plopp();gain(1);if(!leit)act('zs','fk',...k.slice(0,4).map(r2))}}
  if(leit){for(const b of D.b){b.vx??=0;b.vz??=0;const hin=k[0]<b.x-.6,tx=hin?k[0]+1.1:k[0]+2.6,tz=hin?k[1]:k[1]+(b.z>k[1]?1.9:-1.9),dx=tx-b.x,dz=tz-b.z,d=hypot(dx,dz)||1;b.vx+=(dx/d*8.5-b.vx*1.5)*dt;b.vz+=(dz/d*8.5-b.vz*1.5)*dt;b.x=clamp(b.x+b.vx*dt,CHA[0]-ZTL+1,CHA[0]+ZTL-1);b.z=clamp(b.z+b.vz*dt,CHA[1]-CHA[3]/2+1,CHA[1]+CHA[3]/2-1);b.sp=hypot(b.vx,b.vz);if(b.sp>.5)b.yaw+=adiff(atan2(b.vx,b.vz),b.yaw)*min(1,dt*5);zfTritt(k,b,b.vx,b.vz)}
   if(abs(k[0]-CHA[0])>X+.5&&tor){const w=k[0]>CHA[0]?0:1;D.sc[w]++;act('zs','ft',D.sc[0],D.sc[1],w);k.splice(0,4,CHA[0],CHA[1],0,0);k[4]++;s.pause=now+.5}
   D.k=k.map(r2);if(max(...D.sc)>=5||t>ZSD[3]-6){const A=zvAlle(D),w=D.sc[0]===D.sc[1]?-1:D.sc[0]>D.sc[1]?0:1,l=A.filter(id=>w<0||zvTeam(D,id)===w);D.e=[l,w<0?'':l[floor(t*7)%l.length]]}}}
}

// ───────── Ablauf ─────────
const zsKlein=(a,n)=>Array.isArray(a)?a.slice(0,n).map(v=>num(v,-1e5,1e5)):[];
// Stand der Leitung übernehmen. Der eigene Schlag gilt kurz weiter, sonst springt der Ball zurück
function zsLies(g,a){if(!Array.isArray(a))return;const s=ZSA[g];if(typeof a[5]==='number'){const w=num(a[5],-60,400)-(ck()-s.t0);if(s.off===undefined||abs(w-s.off)>.6)s.off=w}const D=zsD(g),ids=v=>Array.isArray(v)?v.slice(0,12).filter(q=>typeof q==='string').map(q=>q.slice(0,64)):null;D.r=ids(a[0]);if(D.r&&!D.r.length)D.r=null;D.b=(Array.isArray(a[1])?a[1]:[]).slice(0,3).map((b,i)=>{b=zsKlein(b,6);const o=D.b[i]||{};return Object.assign(o,{x:b[0]||0,y:b[1]||0,z:b[2]||0,yaw:b[3]||0,sp:num(b[4],0,30),st:b[5]|0})});D.sc=[num(a[2]?.[0],0,99)|0,num(a[2]?.[1],0,99)|0];const k=zsKlein(a[3],12);D.k=g===2?k.map(v=>v|0):k;
 if((g===1&&k.length===12||g===3&&k.length===5)&&!(s.kt>now&&(g===3||k[10]<(s.K?.[10]||0))))s.K=k.slice();if(g>3){D.k=zsKlein(a[3],24);ZSQ[g].lies?.(s,D)}if(Array.isArray(a[4])&&!D.e)D.e=[ids(a[4][0])||[],typeof a[4][1]==='string'?a[4][1].slice(0,64):'']}
function zsNetz(){const L=NET.room?peers():[];for(const p of L){const r=remotes.get(p.peer),v=p.presence.zs;if(!r||r.zsR===v)continue;r.zsR=v;const n=(a,b,c)=>num(v[a],b,c);r.zs=Array.isArray(v)?{gl:v[0]===1,g:(n(1,0,ZSN.length)|0)-1,t0:n(2,0,1e11),st:n(3,0,9)|0,val:n(4,-1e4,1e4),ex:n(7,0,99)|0}:null;if(!r.zs)continue;const{g,t0}=r.zs;
   if(g>=0&&ck()-t0<ZSD[g]+30&&t0-ck()<ZSL+90){const s=ZSA[g];if(!s||zsT(g)>ZSD[g]&&s.t0!==t0)ZSA[g]={t0,by:r.id};else if(t0<s.t0-.001){if(zsIn(g))ZS.t0=t0;ZSA[g]={t0,by:s.by}}if(ZSA[g].t0===t0&&v[5]&&!zsLeit(g))zsLies(g,v[5])}
   if(v[6])zeLies(v[6])}}
function zsPack(){const g=ZS.g;let D=0;if(g>=0&&zsLeit(g)&&ZSA[g]?.D?.r){const d=ZSA[g].D;D=[d.r,d.b.map(b=>[b.x,b.y,b.z,b.yaw%TAU,b.sp,b.st].map(r2)),d.sc,d.k,d.e||0,r2(zsT(g))]}const E=NET.host?zePack():0;return ZS.gl||g>=0||E||ZS.ex?[ZS.gl?1:0,g+1,g<0?0:ZS.t0,ZS.st,r2(ZS.val),D,E,ZS.ex]:null}
const ZSS_=['Letzter! Alle anderen sind Robben.','Satz und Glocke!','Das Möbel hat gewonnen. Nein, du.','Der Cervelat liegt richtig!'];
function zsEnde(g){ZSQ[g]?.ende?.();const D=ZSA[g].D,w=D.e[0].includes(NET.me),n=D.r.length;ZS.fin=now+6.5;ZS.st=3;zsAugen(0);inc('zsmit');if(w){SFX.fanf();confetti(P.x,P.y+2.5,P.z,90);toast('Gewonnen!',1);toast(ZSS_[g]);gain(n>1?80:35);geld(n>1?12:4);inc('zswin')}else{SFX.no();gain(n>1?30:12);if(n>1)geld(4);toast(D.e[0].length?D.e[0].slice(0,3).map(zsWer).join(', ')+(D.e[0].length>1?' gewinnen.':' gewinnt.'):ZSQ[g]?.nix?ZSQ[g].nix:g===2?'Die Möbel gewinnen.':'Niemand gewinnt. Das ist auch ein Sieg.')}
 if(g===1&&w&&!S.s.ssieg)inc('ssieg');if(D.e[1]===NET.me){act('zs','gl',NET.me);toast('Die Wanderglocke gehört dir. Bis dich jemand klapst.')}}
function zsKlar(k,g){const s=ZSA[g];if(!s)return;ZSA[g]=null;ZSQ[g]?.klar?.(s);if(g===0)ZTM.visible=false;if(g===2){for(const m of ZMV.l)m.o.removeFromParent();ZMV.l=[];ZMV.t0=-1}}
function zsBox(){const e=$('zsb'),b=$('zsk');let tx='',bt='',f=null;const g=ZS.g;
 if(g>=0&&ZSA[g]){const t=zsT(g),D=ZSA[g].D,z=v=>{v=max(0,Math.ceil(v));return floor(v/60)+':'+String(v%60).padStart(2,'0')},r=z(ZSD[g]-6-t);bt='Aussteigen';f=()=>zsRaus();
  if(t<0)tx=ZSN[g]+': '+zsLeute(g).length+' dabei, los in '+Math.ceil(-t);else if(D?.e)tx='Vorbei. Zurück mit der Rohrpost';else if(!D?.r)tx='Achtung …';else if(ZSQ[g])tx=ZSQ[g].box(t,D,r);
  else if(g===0)tx=(ZS.st===2?'Robbe':'Noch '+(D.r.filter(id=>zsSt(id)<2).length+D.b.filter(q=>!q.st).length)+' oben')+' · '+r;
  else if(g===1)tx='Links '+D.sc[0]+' : '+D.sc[1]+' Rechts · '+r;else if(g===3)tx='Rot '+D.sc[0]+' : '+D.sc[1]+' Blau · '+r;
  else tx=t<18?(zmSucht(D,NET.me)?'Augen zu! ':'Versteck dich! ')+Math.ceil(18-t):(zmIch()?ZMO[ZS.mk][0]:'Klapse: '+max(0,ZS.val))+' · '+r}
 else if(play&&hat0()<=0){let q=-1;for(let i=0;i<ZSN.length;i++){const s=ZSA[i];if(s&&zsT(i)<-.8&&zsKennt(i)&&s.weg!==1&&zsLeute(i).length)q=i}if(q>=0&&!fernW(P.x)){const s=ZSA[q];tx=zsWer(s.by)+' ruft: '+ZSN[q]+' in '+Math.ceil(-zsT(q));bt='Mitmachen';f=()=>zsRein(q);if(s.ruf!==1){s.ruf=1;SFX.zgong()}}}
 e.hidden=!tx;if(tx&&ZS.box!==tx+bt){ZS.box=tx+bt;setT('zst',tx);b.textContent=bt;}ZS.f=f}
const zsTaste=()=>{if($('zsb').hidden||!ZS.f)return false;ZS.f();return true};
$('zsk').onclick=zsTaste;
const zsSicht=i=>{const c=cam.position;return i===7?c.y<-9&&!inU(c.x,c.y,c.z):i===11?inU(c.x,c.y,c.z):i===12?c.y>180:c.y>-9&&c.y<200};
function zsTick(dt){zsNetz();ygSchiffGong();for(let i=0;i<ZSN.length;i++)ZGR[i].visible=hypot(cam.position.x-ZGO[i].x,cam.position.z-ZGO[i].z)<(i===2?95:120)&&zsSicht(i);
 for(const q of ZGO){const u=now-q.t;q.o.rotation.x=u<5?sin(u*7)*.5*exp(-u*.9):0}
 for(let g=0;g<ZSN.length;g++){const s=ZSA[g];if(!s){if(zsIn(g))zsRaus();continue}const t=zsT(g),leer=!zsLeute(g).length;s.lt=leer?s.lt||now:0;
  if(t>ZSD[g]+3||leer&&now-s.lt>1.5&&(t>0||s.lt&&now-s.lt>3)){if(zsIn(g))zsRaus();zsKlar(0,g);continue}
  if(zsIn(g)){if(t>=0&&ZS.st===0&&s.D?.r){if(s.D.r.includes(NET.me)){ZS.st=1;ZS.vb=ZS.an_=ZS.platz=0;SFX.pfiff();toast('Los!',1);toast(ZSH[g])}else{zsRaus('Alle Plätze sind besetzt.');continue}}else if(t>25&&ZS.st===0){zsRaus('Die Rohrpost hat dich vergessen.');continue}
   if(t<0&&t>-3.05&&ZS.cd!==Math.ceil(-t)){ZS.cd=Math.ceil(-t);SFX.piep()}
   if(s.D?.e&&!ZS.fin&&ZS.st>0)zsEnde(g);if(ZS.fin&&now>ZS.fin){zsRaus();continue}}
  if(ZSQ[g])ZSQ[g].tick(dt,t,s,zsD(g));else if(g===0)zsScholle(dt,t);else if(g===1)zsVolley(dt,t);else if(g===2)zsVersteck(dt,t);else zsFussball(dt,t);
  const D=s.D;if(D&&t<ZSD[g]&&(g===0||g===1))D.b.forEach((b,i)=>{if(b.st&&g===0){zsRobbe('b'+i,ZSX[0]+cos(i*2+now*.1)*15,ZSX[2]+sin(i*2+now*.1)*15,atan2(-cos(i*2+now*.1),-sin(i*2+now*.1)),-.3);return}zsFig(i,1,b.x,b.y,b.z,b.yaw,b.sp,{up:b.kl>now||g===1&&s.K&&hypot(s.K[0]-b.x,s.K[2]-b.z)<2.2?1:0},dt)})}
 const vv=zsIn(3)||zsAutoAn();if(vv||ZGR[3].visible){const k=ZSA[3]?.K||[CHA[0],CHA[1]-CHA[3]/2-1.4,0,0,0],v=hypot(k[2],k[3]);ZCV.position.set(k[0],LY+(vv?.62:.55),k[1]);if(v>.3)ZCV.rotation.y=atan2(k[2],k[3]);ZCR.rotation.x+=v*dt*2;blob(k[0],LY+.12,k[1],.6)}
 // Robben: man selbst und die anderen
 if(P.mode===67&&avatar){avatar.visible=false;zsRobbe('ich',P.x,P.z,P.yaw,P.y)}for(const r of remotes.values())if(r.mode===67&&!r.weg){r.o.visible=false;zsRobbe(r.id,r.x,r.z,r.yaw,r.y)}
 for(const L of[ZROB,ZMB])for(const[id,m]of L)if(m.zt!==now){m.visible=false;if(id!=='ich'&&!/^b\d$/.test(id)&&!remotes.has(id)){m.removeFromParent();L.delete(id)}}
 ygRest();zsFische(dt);zsGlocke(dt);zeTick(dt);xKuehe(dt);for(const o of ZFI)if(o.an!==now)o.s.g.visible=o.l.g.visible=false;zsBox()}
// Klapstaste: Robben werfen, Möbel quietschen. true heisst erledigt
function zsSlap0(){if(!zsDrin())return false;if(ZSQ[ZS.g]?.slap0?.())return true;if(P.mode===67){if(P.slapCd<=0){P.slapCd=1.15;P.slaps++;const w=clamp(adiff(camYaw,P.yaw),-.7,.7)+P.yaw,v=10.5+clamp(.3-camPit,-.3,.4)*6;act('zs','fi',r2(P.x),r2(P.z),r2(sin(w)*v),r2(cos(w)*v));gain(1)}return true}
 if(zsIn(2)&&zsT(2)<18&&zsD(2).r)return true;if(zmIch()){if(P.slapCd<=0){P.slapCd=1;zmKlaps()}return true}return false}
function zsHit(){if(P.mode===38)return false;const fx=sin(P.yaw),fz=cos(P.yaw),vor=(x,z,R)=>{const dx=x-P.x,dz=z-P.z,d=hypot(dx,dz);return d<R&&(d<.9||(dx*fx+dz*fz)/d>.2)};
 for(const q of ZGO)if(vor(q.x,q.z,2.7)&&abs(P.y-q.y)<2.2){zsGong(q.i);return true}
 if(ZSQ[ZS.g]&&ZSQ[ZS.g].hit?.(vor))return true;if(zsIn(1)&&ZS.st===1&&zvSchlag())return true;if(zsIn(2)&&zmKlaps())return true;
 if(zsIn(0)&&ZS.st===1){const D=zsD(0),i=D.b.findIndex(b=>!b.st&&vor(b.x,b.z,2.5));if(i>=0){const b=D.b[i],l=hypot(b.x-P.x,b.z-P.z)||1,dx=(b.x-P.x)/l*.6+fx*.4,dz=(b.z-P.z)/l*.6+fz*.4;act('zs','bh',i,r2(dx),r2(dz),r2(8+attr('kla')*.5));gain(5);inc('slap');shake=max(shake,.18);return true}}
 return xKuhHit(vor)||zeHit(vor)}
function zsCtx(){if(!zsDrin())return undefined;if(ZSQ[ZS.g])return ZSQ[ZS.g].ctx?.()??null;if(zmIch())return{t:'zsmo',f:()=>{ZS.mk=(ZS.mk+1)%ZMO.length;SFX.plopp();puff(P.x,P.y+.6,P.z,10,2,2);inc('zsmoeb')}};return P.mode===41?undefined:null}
const evZs=onEvent;onEvent=(e,by)=>{const[k,a,b,c,d,f,h]=e,my=by===NET.me;
 if(k==='lsp'&&zsAutoAn()){const D=ZSA[3].D,q=D&&D.b[0];if(num(a,0,4)===4&&q&&zsLeit(3)&&zsIn(3)){q.vx+=num(b,-1,1)*7;q.vz+=num(c,-1,1)*7}sfxAt('dumpf',CHA[0],CHA[1]);return}
 // Wer den Träger klapst, übernimmt die Glocke. Entschieden wird es beim Getroffenen
 if(k==='slap'&&zsDrin()&&ZSQ[ZS.g]?.hau?.(a,by,my,f,b,c,d))return;
 if(k==='slap'&&a===NET.me&&!my&&ZS.gl&&typeof f!=='string'&&remotes.has(by)&&!(P.safe>now)&&P.mode<6){act('zs','gl',by)}
 if(k!=='zs'){evZs(e,by);return}
 const g=num(b,0,ZSN.length-1)|0;if(a==='sp'){if(ZSQ[g]&&ZSA[g])ZSQ[g].ev(c,by,my,d,f,h);return}
 if(a==='go'){const t0=num(c,0,1e11),s=ZSA[g],off=my?0:num(d,0,1e11,ck())-ck();if(abs(off)>90)return;ZGO[g].t=now;sfxAt('zgong',ZGO[g].x,ZGO[g].z,120);if(t0-ck()-off>ZSL+4||t0<ck()+off-2||s&&zsT(g)<ZSD[g]&&s.t0<=t0)return;if(s)zsKlar(0,g);ZSA[g]={t0,by,off};if(zsIn(g))ZS.t0=t0}
 else if(a==='gk'){ZGO[g].t=now;if(!my)sfxAt('zgong',ZGO[g].x,ZGO[g].z,90)}
 else if(a==='gl'){const an=b===NET.me;if(an&&!ZS.gl){inc('zsglo');SFX.zbim();if(!my)toast('Du hast die Glocke!',1);toast(touch?'Zu laut? Ablegen: Rucksack-Knopf oben links.':gerA==='pad'?'Zu laut? Ablegen: Steuerkreuz rechts.':'Zu laut? Ablegen: Taste T.')}else if(!an&&ZS.gl){toast(zsWer(b)+' hat jetzt die Glocke.');SFX.zbim()}ZS.gl=an?1:0;ZS.gm=0}
 else if(a==='fi'){const x=num(b,-200,200),z=num(c,-200,200);if(ZSA[0]&&hypot(x-ZSX[0],z-ZSX[2])<20)zsWurf(x,z,num(d,-16,16),num(f,-16,16))}
 else if(a==='bh'){if(!ZSA[0])return;const o=zsD(0).b[num(b,0,2)|0];if(!o)return;fxSlap(o);if(zsIn(0)&&zsLeit(0)&&!o.st)zsStoss(o,num(c,-1,1),num(d,-1,1),num(f,0,14))}
 else if(a==='vh'){const s=ZSA[1];if(!s||!s.K||my||!zsIn(1)||!zsLeit(1))return;const K=s.K,w=num(h,0,1)|0,D=s.D;if(D.e||num(b,0,1e6)!==K[10]||K[6]===2||zvTeam(D,by)!==w)return;zvSchuss(K,clamp(num(c,-90,-30),VBX+(w?-7.6:1),VBX+(w?-1:7.6)),num(d,VBZ-3.8,VBZ+3.8),num(f,.7,1.6),w)}
 else if(a==='vp'||a==='ft'){const q=a==='vp'?1:3,w=num(d,0,1)|0,s=ZSA[q];if(!s)return;if(q===1){s.pf=now+1.5;s.ps=w;sfxAt('pfiff',VBX,VBZ,50);confetti(VBX+(w?4:-4),VBB+1.5,VBZ,16);if(zsIn(1))toast((num(b,0,9)|0)+' : '+(num(c,0,9)|0),1);if(Math.random()<.35)sag_(VO[0],pick(['War das drin? Mir egal!','Punkt für die mit dem Fell!','Früher war der Ball eckiger!','Ich habe nichts gesehen. Zählt!']),2.4)}
  else{sfxAt('tuut',CHA[0],CHA[1],60);confetti(CHA[0]+(w?-7:7),LY+2,CHA[1],50);if(!zsLeit(3))s.kt=0;if(zsIn(3)){toast(w?'Tor für Blau!':'Tor für Rot!',1);const D=s.D;if(D&&zvTeam(D,NET.me)===w){gain(8);inc('zstor')}}}}
 else if(a==='fk'){const s=ZSA[3];if(s&&s.K&&!my&&zsIn(3)&&zsLeit(3)&&!s.D?.e&&!(now<(s.pause||0)))s.K.splice(0,4,num(b,CHA[0]-ZTL,CHA[0]+ZTL),num(c,CHA[1]-6,CHA[1]+6),num(d,-17,17),num(f,-17,17))}
 else if(a==='mq'){const o=my?P:remotes.get(by);if(o)sfxAt('quietsch',o.x,o.z,40,1.4)}
 else if(a==='mf'){if(!ZSA[2])return;if(b==='d'){const m=zsMoebel(ZSA[2].t0)[num(c,0,40)|0];if(m&&!m.f){m.f=now;m.bot=m.i<zmBots(zsD(2));puff(m.x,m.y+.6,m.z,18,3,3);sfxAt(m.bot?'zschrei':'dumpf',m.x,m.z,45);if(m.bot)sag_({x:m.x,y:m.y,z:m.z},pick(['Ich war ein guter Stuhl!','Endlich! Mein Rücken!','Ich habe Miete bezahlt!','Verraten hat mich der Husten!']),2.4)}}
  else if(c===NET.me){if(zmIch()){ZS.st=2;ZS.val=3;inc('zsgef');P.safe=0;hitMe(sin(P.yaw),cos(P.yaw),7,zsWer(by));toast('Gefunden. Hilf suchen, du hast drei Klapse.')}}else if(typeof c==='string'){const r=remotes.get(c);if(r){fxSlap(r);if(zsIn(2))toast(zsWer(by)+' hat '+r.name+' gefunden.')}}}
 else zeEv(a,b,c,d,by,my)};
