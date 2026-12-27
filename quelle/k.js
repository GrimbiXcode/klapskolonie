// ═════════ Fähigkeiten: Schneebälle, Kaffee, Foto, Drohne, Familienausflug, Flugversuche ═════════
const wired=()=>(P.kof||0)>now,boost=()=>(wired()?1.42:1)*(P.puB>now?1.600:1);
// Flugversuche: Jeder Punkt halbiert, was noch fehlt. Ganz oben kommt man nie an.
const flyP=()=>1-.5**rk('flug'),allMax=()=>Object.keys(SK).every(k=>k==='flug'||rk(k)>=SK[k].m);
function flap(dt){ // in der Luft mit gehaltener Sprungtaste
  if(segel(dt))return;
  const n=rk('flug');if(!n||!I.jump||P.flT<=0||P.vy>2.4)return;P.flT-=dt;P.vy+=17*dt*(.35+.5*flyP());if(now>(P.flS||0)){P.flS=now+.13;hiss(700,.07,.18,1,1500);puff(P.x+(Math.random()-.5),P.y+.4,P.z+(Math.random()-.5),1,1,.5,2,.5)}
}

// ───────── Schneebälle ─────────
const SBN=30,sbM=IM(SPH,SBN,STONE.clone()),sb=Array.from({length:SBN},()=>({t:0}));sbM.material=new T.MeshStandardMaterial({color:'#f6f8ff',roughness:.8});let sbI=0;for(let i=0;i<SBN;i++)hideI(sbM,i);sbM.instanceMatrix.needsUpdate=true;
function throwBall(x,y,z,vx,vy,vz){act('sb',r2(x),r2(y),r2(z),r2(vx),r2(vy),r2(vz));SFX.swing()}
function ballsTick(dt){
  let any=0;sb.forEach((s,i)=>{if(s.t<=0)return;any=1;s.t-=dt;s.vy-=13*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt;let hit=s.t<=0||s.y<max(gl(s.x,s.z,s.y+.2),-.1);
    if(!hit&&fNear(s.x,s.z)){const b=FB.find(q=>s.x>q.x0&&s.x<q.x1&&s.z>q.z0&&s.z<q.z1&&s.y<(q.y1??FY+(q.w?4.9:2.2))&&s.y>(q.y0??-99)&&!(q.p>=0&&PROP[q.p].br));if(b){hit=1;if(s.me&&b.p>=0)act('chaos',b.p)}}
    if(s.me&&!hit)for(const o of[...NPC.filter(o=>o.k!=='o'&&o.st!==2),...remotes.values()]){const h=o.k==='f'?1.1:.6;if(hypot(o.x-s.x,o.z-s.z)<(o.k==='s'?1.1:.62)&&abs(o.y+h-s.y)<h+.35){const l=hypot(s.vx,s.vz)||1;fxSlap(o);act('slap',o.k?'#'+o.i:o.id,r2(s.vx/l),r2(s.vz/l),4.5+rk('schnee')*1.7);inc('ball');if(now>(o.xpT||0)){o.xpT=now+12;gain(6)}hit=1;break}}
    if(hit){s.t=0;hideI(sbM,i);puff(s.x,s.y,s.z,12,2.6,2.6);sfxAt('stone',s.x,s.z);return}
    D.position.set(s.x,s.y,s.z);D.rotation.set(0,0,0);D.scale.setScalar(.17);D.updateMatrix();sbM.setMatrixAt(i,D.matrix)});if(any)sbM.instanceMatrix.needsUpdate=true;
}

// ───────── Drohne ─────────
const DPOS=[RS[0]+1.2,RS[1]-9.6],DRG=merge([[RBX(.5,.16,.5),'#eef2fa',M4(0,.2,0)],[sph(18,12),'#ff7a1a',M4(0,.28,0,0,0,0,.2,.12,.26)],[SPH,'#0a0d1c',M4(0,.12,.24,0,0,0,.09)],[SPH,'#6fc6ff',M4(0,.12,.31,0,0,0,.045)],...[-1,1].flatMap(a=>[-1,1].flatMap(b=>[[cyl(.03,.03,.55,6),'#30364d',M4(a*.34,.22,b*.34,PI/2,0,0).multiply(M4(0,0,0,0,0,a*b*PI/4))],[cyl(.06,.06,.14,10),'#30364d',M4(a*.5,.26,b*.5)],[new T.TorusGeometry(.27,.018,6,26),'#ff7a1a',M4(a*.5,.33,b*.5,PI/2)]])),...[-1,1].map(a=>[RBX(.04,.2,.5),'#30364d',M4(a*.22,.05,0)])]);SHARED.add(DRG);
const bladG=merge([-1,1].flatMap(a=>[-1,1].map(b=>[cyl(.25,.25,.012,20),'#dfe9ff',M4(a*.5,.35,b*.5)])));
function droneObj(){const o=new T.Group(),bl=new T.Mesh(bladG,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.35,depthWrite:false}));o.add(mesh(DRG,SHINY),bl);o.bl=bl;o.scale.setScalar(1.15);scene.add(o);return o}
const drPark=droneObj(),drMine=droneObj();drMine.visible=false;{const m=mesh(merge([[cyl(1,1.08,.08,34),p=>{const r=hypot(p.x-DPOS[0],p.z-DPOS[1]);return r>.82?'#ffb52e':r>.6&&r<.68?'#fff':'#2a3355'},M4(DPOS[0],FY+.03,DPOS[1])]]),FAB);resG.add(m)}
const drBusy=()=>P.mode===10&&!(P.dr&&P.dr.sub)||[...remotes.values()].some(r=>r.dr);
function startDrone(){P.mode=10;P.dr={x:DPOS[0],y:FY+.4,z:DPOS[1],vx:0,vy:4,vz:0,yaw:P.yaw,b:30+rk('drohne')*25};P.vx=P.vz=P.sp=0;inc('drohne');SFX.gate();dirty=true}
function endDrone(){puff(P.dr.x,P.dr.y,P.dr.z,16,3,2);P.dr=null;P.mode=0;SFX.no();drMine.visible=false}
function droneTick(dt,wx,wz,mv){
  P.sp=0;P.vx=P.vz=0;const d=P.dr,k=1-exp(-dt*2.6),v=13;d.vx=lerp(d.vx,wx*mv*v,k);d.vz=lerp(d.vz,wz*mv*v,k);d.vy=lerp(d.vy,I.jump?7:I.dive?-7:sin(now*2)*.25,k*1.4);
  const X=d.x+d.vx*dt,Z=d.z+d.vz*dt;if(d.sub?H(X,Z)<d.y-.5:max(gl(X,Z,d.y),0)<d.y-.3){d.x=X;d.z=Z}else{d.vx*=-.4;d.vz*=-.4}const o={x:d.x,y:d.y,z:d.z,vx:d.vx,vz:d.vz};if(d.y<FY+15&&collide(o,.6,1)){d.x=o.x;d.z=o.z;d.vx=o.vx;d.vz=o.vz}
  if(d.sub)d.y=clamp(d.y+d.vy*dt,min(-1.2,H(d.x,d.z)+.7),-1.15);else d.y=clamp(d.y+d.vy*dt,max(gl(d.x,d.z,d.y),0)+.7,46);const r=hypot(d.x,d.z);if(r>150){d.x*=150/r;d.z*=150/r}if(mv)d.yaw+=adiff(atan2(wx,wz),d.yaw)*min(1,dt*4);
  d.b-=dt;
  if(d.b<=0)endDrone();
}
const drPose=(o,x,y,z,yaw,vx,vz)=>{o.visible=true;o.position.set(x,y,z);o.rotation.set(clamp((vx*sin(yaw)+vz*cos(yaw))*.03,-.4,.4),yaw,clamp((-vx*cos(yaw)+vz*sin(yaw))*.03,-.4,.4),'YXZ');o.bl.rotation.y=0;o.bl.position.y=sin(now*90)*.004};

// ───────── Selbst fotografieren ─────────
const canShot=()=>rk('foto')>0&&(S.wear===5||P.mode===10)&&(P.mode<7||P.mode===8||P.mode===10);
function shoot(){
  if(!canShot()||now<(P.shT||0))return;P.shT=now+1.6;SFX.klick();$('flash').style.animation='none';$('flash').offsetWidth;$('flash').style.animation='blitz .5s ease-out';
  const s=scl(),d=P.mode===10?P.dr:null,yaw=d?d.yaw:P.yaw,pt=d?-.5:clamp((.3-camPit)*.7,-.6,.6),x=d?d.x:P.x+sin(yaw)*.3*s,y=d?d.y+.1:P.y+1.05*s,z=d?d.z:P.z+cos(yaw)*.3*s,near_=[...NPC,...remotes.values()].some(o=>{const a=o.x-P.x,b=o.z-P.z,l=hypot(a,b)||1;return l<8&&(a*sin(yaw)+b*cos(yaw))/l>.75}),fov=rk('foto')>1&&!d&&!near_?26:48;
  const seen=new Set(),chk=(k,X,Y,Z,R=26)=>{const a=X-x,b=Y-y,c=Z-z,l=hypot(a,b,c)||1;if(l<R*(48/fov)&&(a*sin(yaw)*cos(pt)+b*sin(pt)+c*cos(yaw)*cos(pt))/l>cos(fov*.5*PI/180)&&!(fNear(x,z)&&!los(x,z,X,Z,max(FY,y-1))))seen.add(k)};
  for(const o of NPC)chk(o.k==='p'?'p'+o.i:o.k,o.x,o.y+.7,o.z,o.k==='o'?40:24);for(const r of remotes.values())chk('spieler',r.x,r.y+.7,r.z);chk('santa',santa.position.x,santa.position.y+1.2,santa.position.z);chk('ballon',BPOS[0],FY+4,BPOS[1]);if(P.z<-190){chk('krake',KPIT[0],-60,KPIT[1],45);chk('wal',wal.position.x,wal.position.y,wal.position.z,60);chk('herz',...HRT,40);for(const g of GUA)chk('waechter',g.x,g.y+1,g.z);chk('koenig',KNG[0],KNG[1]+2,KNG[2])}if(pt>.25&&y>0)seen.add('himmel');if(y<-1)seen.add('tiefe');
  S.mo=Array.isArray(S.mo)?S.mo:[];let g=4;for(const k of seen)if(!S.mo.includes(k)){S.mo.push(k);g+=26}gain(g);inc('knips');dirty=true;
  phReq={t:now,cam(){phCam.fov=fov;phCam.updateProjectionMatrix();phCam.position.set(x,y,z);phCam.lookAt(x+sin(yaw)*cos(pt),y+sin(pt),z+cos(yaw)*cos(pt))},hide:d?drMine:avatar};
}

// ───────── Familienausflug ─────────
function follow(r,ch,on,dt){ // Küken watscheln der Spur nach
  r.hs=r.hs||[];r.fo=r.fo||[];const n=r.nest?r.nest:null,away=on&&ch.length&&n&&hypot(r.x-n[0],r.z-n[1])>3.5;
  if(!r.hs.length||hypot(r.x-r.hs[0][0],r.z-r.hs[0][1])>.34){r.hs.unshift([r.x,r.z]);if(r.hs.length>16)r.hs.pop()}
  while(r.fo.length<ch.length){const o=makePenguin(0,0,r.art|0);scene.add(o);r.fo.push(o)}
  r.fo.forEach((o,i)=>{o.visible=!!away&&i<ch.length;if(!o.visible){o.ini=0;return}const h=r.hs[min(r.hs.length-1,(i+1)*3)],k=1-exp(-dt*5);if(!o.ini||hypot(o.position.x-h[0],o.position.z-h[1])>12){o.ini=1;o.position.set(h[0],0,h[1])}
    const x=o.position.x,z=o.position.z;o.position.x=lerp(x,h[0],k);o.position.z=lerp(z,h[1],k);const g=H(o.position.x,o.position.z),wet=g<-.4,v=hypot(o.position.x-x,o.position.z-z)/max(dt,.001);o.position.y=wet?-.38+sin(now*3+i)*.05:g;if(v>.3)o.rotation.y+=adiff(atan2(o.position.x-x,o.position.z-z),o.rotation.y)*min(1,dt*8);o.scale.setScalar(.36+.07*(ch[i]|0));posePenguin(o,wet?3:0,min(v,4),0,0,dt,now);blob(o.position.x,o.position.y,o.position.z,.25)});
  return away;
}

// ───────── Ablauf ─────────
const ev2=onEvent;
onEvent=(e,by)=>{
  const[k,a]=e;
  if(k==='sb'){const q=e.slice(1).map((v,i)=>num(v,i<3?-190:-40,i<3?570:40));if(q.length<6)return;sb[sbI=(sbI+1)%SBN]={x:q[0],y:q[1],z:q[2],vx:q[3],vy:q[4],vz:q[5],t:4,me:by===NET.me}}
  else if(k==='steal'&&a===NET.me&&S.nest&&S.nest.p!=null&&S.nest.s>0&&Math.random()<rk('wache')*.33){ // Partner verjagt Diebe
    const kv=e[3]===3,o=kv?NPC[3]:remotes.get(by);SFX.squawk();if(o){const dx=o.x-S.nest.x,dz=o.z-S.nest.z,l=hypot(dx,dz)||1;fxSlap(o);act('slap',kv?'#3':by,r2(dx/l),r2(dz/l),10)}}
  else ev2(e,by);
};
function skillCtx(){
  if(P.mode===10)return{t:'landen',f:endDrone};if(P.mode!==0||!inR(P.x,P.z))return null;
  if(rk('kaffee')&&!pCof.br&&!wired()&&hypot(P.x-RS[0]-8.4,P.z-RS[1]-4.8)<1.7)return{t:'kaffee',h:1,f:()=>{P.kof=now+20+rk('kaffee')*22;S.en=min(magen(),S.en+20);inc('kaffee');gain(8);SFX.eat();SFX.up();puff(pCof.x,FY+1.7,pCof.z,14,1,2,-1,1.4)}};
  if(rk('drohne')&&!drBusy()&&now>(P.drT||0)&&hypot(P.x-DPOS[0],P.z-DPOS[1])<1.9)return{t:'drohne',f:startDrone};
  return null;
}
function drawSkillsW(dt){
  ballsTick(dt);const busy=drBusy();drPark.visible=!busy;drPark.position.set(DPOS[0],FY+.07,DPOS[1]);if(P.mode===10&&P.dr&&!P.dr.sub)drPose(drMine,P.dr.x,P.dr.y,P.dr.z,P.dr.yaw,P.dr.vx,P.dr.vz);else{drMine.visible=false;if(P.mode!==10)P.dr=null}
  for(const r of remotes.values()){if(r.dr){r.do=r.do||droneObj();const q=r.do.position,k=1-exp(-dt*9);drPose(r.do,lerp(q.x||r.dr[0],r.dr[0],k),lerp(q.y||r.dr[1],r.dr[1],k),lerp(q.z||r.dr[2],r.dr[2],k),r.dr[3],0,0)}else if(r.do)r.do.visible=false;r.out=follow(r,r.nest?r.nest[5]:[],r.au,dt)}
  if(play){const me={get x(){return P.x},get z(){return P.z},art:S.art|0,nest:S.nest&&[S.nest.x,S.nest.z],hs:P.hs,fo:P.fo};P.out=follow(me,S.nest?S.nest.ch:[],rk('ausflug')>0&&P.mode<7,dt);P.hs=me.hs;P.fo=me.fo;
    if(wired()&&avatar){avatar.position.x+=sin(now*70)*.018;avatar.position.z+=cos(now*83)*.018;if(Math.random()<dt*6)puff(P.x,P.y+1.4*scl(),P.z,1,.5,1.4,-1,.8)}}
}
