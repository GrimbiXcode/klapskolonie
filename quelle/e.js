// ───────── Bewegung ─────────
const maxAir=()=>14+attr('lun')*4.5,scl=()=>SCALE[stage()];
const swimV=()=>(6.6+attr('sch')*.55)*(S.wear===8?1.05+.06*rk('hai'):1)*boost()*(P.jgT>now?1.12+.12*rk('jagdr'):1),_t=new V3(),_q=new V3();
function setBelly(){P.mode=1;const v=hypot(P.vx,P.vz)+(2.4+attr('rut')*.3)*kleinV();P.vx=sin(P.yaw)*v;P.vz=cos(P.yaw)*v;SFX.swing()}
function player(dt){
  const m=min(1,hypot(I.x,I.y)),fx=sin(camYaw),fz=cos(camYaw);let wx=0,wz=0;const kx=I.x*kopfK();
  if(m>.12){wx=fx*I.y-fz*kx;wz=fz*I.y+fx*kx;const l=hypot(wx,wz)||1;wx/=l;wz/=l}
  const mv=m>.12?m:0,wy=atan2(wx,wz),tired=S.en<=0?.6:1;
  if(P.slapAt&&now>=P.slapAt){P.slapAt=0;slapHit();russ()}
  if(S.en<15&&now>(P.huT||0)){P.huT=now+45;SFX.knurr()}
  if(P.mode!==4)P.roll=adiff(P.roll,0)*exp(-dt*11);
  if(P.face!=null){if(P.mode!==0||mv)P.face=null;else{const d=adiff(P.face,P.yaw);P.yaw+=d*min(1,dt*9);if(abs(d)<.03)P.face=null}}
  P.slapCd-=dt;P.dash=max(0,P.dash-dt);S.en=max(0,S.en-dt*(P.mode===3?.34:P.mode===7?0:.24)*(S.zb?.6:1)/(1+attr('fre')*.08));
  const g=gl(P.x,P.z,P.y),wwx=P.x,wwy=P.y,wwz=P.z;
  if(P.mode===0){
    const v=(1-(.15-.05*rk('pack'))*ruFill())*(P.brand?.78:1)*(P.bd?.85:1)*(3.7+stage()*.35)*(1+attr('wat')*.06)*boost()*tired*mv*kleinV();P.vx=lerp(P.vx,wx*v,1-exp(-dt*9));P.vz=lerp(P.vz,wz*v,1-exp(-dt*9));
    if(mv)P.yaw+=adiff(wy,P.yaw)*min(1,dt*10);
    const nx=P.x+P.vx*dt,nz=P.z+P.vz*dt,st=hypot(P.vx,P.vz)*dt,ok=(x,z)=>gl(x,z,P.y)-P.y<st*1.5+.06;
    if(ok(nx,nz)){P.x=nx;P.z=nz}else if(ok(nx,P.z))P.x=nx;else if(ok(P.x,nz))P.z=nz;
    if(solidZ(P))aCollide(P,.42*(P.gr||1),1);const h=gl(P.x,P.z,P.y);P.sp=hypot(P.vx,P.vz);
    if(P.y-h>.55)toAir(0);else P.y=h;
    if(I.jp){P.vy=(5.6+stage()*.7)*(1+attr('spr')*.04)*(P.gr<.9?.55:1)+(P.ab&&lAt(0,D1+.3,19,2.4)?6.5:0);P.y+=.08;toAir(0);SFX.jump()}
    else if(I.dp&&P.mode===0){if(S.gk&&inG(P.x,P.z)&&!P.es.length)mountG(S.gk);else if(strDive()){}else setBelly()}
    if(P.y<WL(P.x,P.y,P.z)-.5)enterWater();
  }else if(P.mode===1){
    if(P.y<=g+.1&&mv){const v=hypot(P.vx,P.vz),a=atan2(P.vx,P.vz)+clamp(adiff(wy,atan2(P.vx,P.vz)),-1,1)*dt*1.9;if(v>.5){P.vx=sin(a)*v;P.vz=cos(a)*v}P.vx+=wx*dt*1.7;P.vz+=wz*dt*1.7}
    const w=glide(P,dt,.3*(1-attr('rut')*.07)),v=P.sp=hypot(P.vx,P.vz);if(v>.4)P.yaw+=adiff(atan2(P.vx,P.vz),P.yaw)*min(1,dt*8);
    const[a,b]=gradL(P.x,P.z,P.y);P.pitch=lerp(P.pitch,v>.4?atan2(a*P.vx+b*P.vz,v):0,dt*8);
    if(v>5&&Math.random()<.5)puff(P.x,P.y+.1,P.z,1,1,1.5);
    if(w)enterWater();else if(I.jp&&P.y<=g+.15){P.vy=5.5;P.y+=.1;toAir(1.3)}else if(I.dp||v<.35&&P.y<=g+.1)P.mode=0;
    else if(P.y-g>2.2&&P.vy<0&&P.mode===1)toAir(1.4);
  }else if(P.mode===2){
    P.flatT-=dt;const w=glide(P,dt,.55),v=P.sp=hypot(P.vx,P.vz);P.yaw+=dt*min(9,v*1.3);if(v>4&&Math.random()<.6)puff(P.x,P.y+.1,P.z,1,1,1.6);
    if(w)enterWater();else if(P.flatT<0&&(v<1||I.jp)&&P.y<=gl(P.x,P.z,P.y)+.1){P.mode=0;P.vx=P.vz=0;P.face=camYaw}
  }else if(P.mode===4)airTick(dt,mv);
  else if(P.mode===5){
    const s=P.ride;slideAt(s,P.rs,_t,_q);P.rv+=(-_q.y*17+1.6-P.rv*P.rv*.004)*dt;P.rv=clamp(P.rv,4,26);P.rs+=P.rv*dt;P.rx=lerp(P.rx,I.x*.65,dt*5);P.sp=P.rv;
    slideAt(s,min(P.rs,s.len),_t,_q);const l=hypot(_q.x,_q.z)||1;P.x=_t.x-_q.z/l*P.rx;P.y=_t.y+.1+abs(P.rx)*.2;P.z=_t.z+_q.x/l*P.rx;P.yaw+=adiff(atan2(_q.x,_q.z),P.yaw)*min(1,dt*14);P.pitch=atan2(_q.y,l);
    if(Math.random()<.7)puff(P.x,P.y,P.z,1,1.4,1.6);
    if(P.rs>=s.len||I.jp)P.slT=now+.7;if(P.rs>=s.len){P.vx=_q.x*P.rv;P.vy=max(_q.y*P.rv,s.lip?2:0)+(s.lip?4.5:1);P.vz=_q.z*P.rv;P.ride=null;gain(round(s.len/3));inc('ride');if(s.lip)toAir(1.2);else{P.vy=0;P.mode=1}}
    else if(I.jp){P.vx=_q.x*P.rv;P.vz=_q.z*P.rv;P.vy=6;P.ride=null;toAir(1.3)}
  }else if(P.mode===3)swimTick(dt,mv,wy);
  else if(P.mode===6)orcaRide(dt,mv,wy);else if(P.mode===7)packTick(dt);else if(P.mode===8)balloonTick(dt,wx,wz,mv);else if(P.mode===9)carriedTick(dt);else if(P.mode===10)droneTick(dt,wx,wz,mv);else if(P.mode===40)seilTick(dt);else if(P.mode===41)sausTick(dt);else if(P.mode>70){const W=fernO(P.x);if(fernW(P.x)&&W?.modi)W.modi(dt,wx,wz,mv,wy);else P.mode=0}else if(P.mode===42)mitTick(dt);else if(P.mode===67||P.mode===68)zsModi(dt);else if(P.mode>27)strModes(dt,wx,wz,mv,wy);else if(P.mode>17)bergModes(dt,wx,wz,mv,wy);else if(P.mode>13)atlModes(dt,wx,wz,mv,wy);else if(P.mode>10)shipModes(dt);
  wandWache(P,wwx,wwy,wwz,dt);slideCatch();xmasTick(dt);boardCheck();
  if(bound(P)&&now>(P.edT||0)){P.edT=now+8;SFX.no()}
  if(P.y<-95||!isFinite(P.x+P.y+P.z))beach();
}
function toAir(p){P.mode=4;P.pitch=p;P.roll=0;P.tp=P.tr=0;P.airT=0;P.y0=P.y;P.launch=p>.5;P.flT=.35+1.5*flyP()}
function airTick(dt,mv){
  P.airT+=dt;P.vy-=(17-rk('leic')*1.9)*dt*ZSF.g*kopfFall(dt)*(fernW(P.x)&&WELT?.schwer?WELT.schwer():1);flap(dt);dSchub(dt);schirm(dt);const nx=P.x+P.vx*dt,nz=P.z+P.vz*dt;
  if(gl(nx,nz,P.y)-P.y>.7){P.vx*=-.3;P.vz*=-.3}else{P.x=nx;P.z=nz}const y0=P.y;P.y+=P.vy*dt;if(solidZ(P))aCollide(P,.42*min(1,P.gr||1));if(P.kd&&skAirB())return;P.sp=hypot(P.vx,P.vz);
  if(P.sp>1.5)P.yaw+=adiff(atan2(P.vx,P.vz),P.yaw)*min(1,dt*7);
  const wl=WL(P.x,P.y+.3,P.z),g=max(gl(P.x,P.z,max(P.y,y0)),wl-.2),hi=P.y-g;
  if(P.seg>now-.1){P.launch=false;P.tp=P.tr=0;P.pitch=adiff(P.pitch,0)*.9;P.roll=adiff(P.roll,0)*.9}else if(P.launch||hi>2.2||P.tp||P.tr){
    P.launch=true;if((P.kd||P.rol)&&P.hh){if(abs(I.y)<.3&&abs(I.x)<.3)P.hh=0;mv=0}const w=5.2+rk('akro')*1.5+stage()*.6;
    if(mv){const a=I.y*w*dt,b=abs(I.x)>.35?I.x*w*1.15*dt:0;if(abs(I.y)>.3){P.pitch+=a;P.tp+=a}P.roll-=b;P.tr+=b}
    else{ // sanft in die Kopfsprung-Haltung
      const t=P.kd||P.rol?0:P.vy<0?2.5:1.3;P.pitch+=adiff(t,P.pitch)*min(1,dt*2.5)}
  }else{const k=mv?2.2:0;P.vx+=(sin(camYaw)*I.y-cos(camYaw)*I.x)*k*dt;P.vz+=(cos(camYaw)*I.y+sin(camYaw)*I.x)*k*dt}
  const h=gl(P.x,P.z,max(P.y,y0));
  if(h>wl-.45&&P.y<=h){P.y=h;if(P.kd){skiLand();return}if(heldL()){P.launch=false;P.mode=0;P.vy=0;return}const up=cos(P.pitch),tr=abs(P.tp)>1||abs(P.tr)>1;
    if(P.launch&&up<.35){if(tr&&up<-.2||P.vy<-15){P.mode=2;P.flatT=.6;P.vy=2;shake=.3;SFX.slap();0}else{P.mode=1;P.vy=0}}
    else{score(false);P.mode=0;P.vy=0}P.launch=false;P.pitch=0;puff(P.x,P.y,P.z,6,2,2)}
  else if(P.y<wl-.25)enterWater();
}
function score(wet){
  const f=round(abs(P.tp)/TAU+.18),s=round(abs(P.tr)/TAU+.12);if(P.airT<.35||!f&&!s)return 0;
  const a=((P.pitch%TAU)+TAU)%TAU,clean=wet&&a>1.75&&a<3.9,N=['','','Doppelter ','Dreifacher ','Vierfacher '];
  let t=[];if(f)t.push((N[min(4,f)]||'Mega-')+(P.tp>0?'Salto':'Rückwärtssalto'));if(s)t.push(s>1?s+' Schrauben':'Schraube');
  let p=(f*120*(1+(f-1)*.4)+s*90)*(f&&s?1.4:1)*(1+rk('akro')*.2);if(clean){p*=1.5;t.push('sauber eingetaucht')}p=round(p);
  toast(t.join(' + '),1);toast(fmt(p)+' Punkte');inc('trick');S.s.tbest=max(S.s.tbest||0,p);gain(round(p/9));SFX.up();return p;
}
function enterWater(){if(zsNass())return;if(inN(P.x,P.y,P.z)){nRein();return}P.kd=0;P.rl=null;if(strNass())return;
  const hard=P.mode===4||P.vy<-4;puff(P.x,.05,P.z,hard?34:12,hard?4:2,hard?7:3);SFX.splash();
  if(P.mode===4)score(true);P.launch=false;
  if(!rk('fed')){P.mode=3;P.cold=1.3;P.vx*=.2;P.vz*=.2;P.vy=0;SFX.brr();fade(()=>{if(!rk('fed'))beach()});return}
  const kopf=((P.pitch%TAU)+TAU)%TAU,sau=P.mode!==4||kopf>1.3&&kopf<3.9;P.mode=3;P.vy=clamp(P.vy*(sau?.85:.45),-13,0);if(!sau){P.vx*=.6;P.vz*=.6;P.flow=0}P.inT=now;P.sa=P.vy<-3?-.8:0;P.bk=0;P.pitch=P.vy<-3?-.9:0;P.air=maxAir();
}
function beach(h){if(fernW(P.x)){camInit=false;if(h!==1&&fernO(P.x)){weltUfer();return}P.fe=null;P.x=P.z=0}if(P.mode===26)hePark();if(P.mode===29)act('sjp',P.js,...JSH[P.js].map(r2));P.sw=null;P.bd=P.rol=0;if(h!==1&&P.z>165){strUfer();return}P.ab=0;P.kd=0;P.rl=null;P.es=[];if(P.mode===20)act('pbp',P.pb,r2(PB[P.pb].x),r2(PB[P.pb].z),r2(PB[P.pb].yaw%TAU)); // ans nächste flache Ufer setzen
  let a=atan2(P.z,P.x);if(cos(a-CLIFF)>.2)a=CLIFF+sign(adiff(a,CLIFF))*1.55;const q=coast(a)-5;P.x=cos(a)*q;P.z=sin(a)*q;P.y=H(P.x,P.z);P.vx=P.vy=P.vz=0;P.mode=0;P.ride=null;P.yaw=atan2(-P.x,-P.z);P.safe=now+3;
}
function swimTick(dt,mv,wy){
  const A_=inA(P.x,P.z),dp=P.y<-20;if(A_&&dry(P.x,P.y+.4,P.z)){puff(P.x,P.y+.5,P.z,26,4,3);SFX.splash();toAir(0);P.vx*=.7;P.vz*=.7;P.vy=min(P.vy,3);return}
  if(!rk('fed')){P.y=lerp(P.y,-.5,dt*5);return}
  if(race&&race.on&&now<race.t0){P.vx=P.vy=P.vz=0;P.y=-.9+sin(now*2)*.06;P.sp=0;P.air=maxAir();return}
  if(I.dp&&P.y>-1&&!(race&&race.on)){P.vy=min(P.vy,-6);P.sa=-1;puff(P.x,.05,P.z,14,2.5,3);SFX.splash()}
  // Schwimmrichtung im Raum: Tauchen/Auftauchen kippt den Körper, der Schwung bleibt
  const under=P.y<-1.1,wurf=P.wurf>now,tired=S.en<=0?.65:1,go=mv>0||P.dash>0,flow=1+.09*(P.flow|0)*(now-(P.inT||-9)<1.8?1:0),v=(swimV()*flow+P.dash*13)*tired*(P.dash>0?1:mv);
  const look=under&&mv&&I.y>.3?camPit>.68?(.68-camPit)*1.7:camPit<-.05?(-.05-camPit)*1.9:0:0,ta=I.dive?go?-.9:-1.45:I.jump?go?.95:1.45:clamp(look,-.95,.95);
  P.sa=lerp(P.sa||0,ta,1-exp(-dt*7));if(P.air<=0)P.sa=max(P.sa,.6);
  const dy=mv?adiff(wy,P.yaw):0;if(mv)P.yaw+=dy*min(1,dt*(race?6:5));P.bk=lerp(P.bk||0,mv?clamp(dy*1.1,-1,1):0,1-exp(-dt*6));P.roll=P.bk;
  const ca=cos(P.sa),k=1-exp(-dt*(wurf?.5:go?3.6:under?1:1.7)),hx=sin(P.yaw)*v*ca,hz=cos(P.yaw)*v*ca;P.vx=lerp(P.vx,hx,k);P.vz=lerp(P.vz,hz,k);
  let ty=0;if(I.dive)ty=-max(5.8,v*.82);else if(I.jump)ty=max(7.2,v*.85);else if(ta&&go)ty=sin(P.sa)*v;else if(under&&!dp&&!mv)ty=.35;if(P.air<=0)ty=max(ty,6);
  P.vy=lerp(P.vy,ty,1-exp(-dt*(wurf?.5:ty>.4||ty<0?4.8:2.4)));if(curTick(dt))return;
  const nx=P.x+P.vx*dt,nz=P.z+P.vz*dt,h=H(nx,nz);
  if(h-P.y>.9){const[a,b]=grad(nx,nz),l=hypot(a,b)||1,d=(P.vx*a+P.vz*b)/l;if(d>0){P.vx-=a/l*d;P.vz-=b/l*d;const X=P.x+P.vx*dt,Z=P.z+P.vz*dt;if(H(X,Z)-P.y<.9){P.x=X;P.z=Z}}}else{P.x=nx;P.z=nz}
  P.y+=P.vy*dt;shipCollide(P,.5);if(P.y<4)aCollide(P,.5);if(P.y>-1.2)for(const q of FLO){const a=P.x-q.x,b=P.z-q.z,l=hypot(a,b);if(l<q.r+.2&&l>.01){P.x=q.x+a/l*(q.r+.2);P.z=q.z+b/l*(q.r+.2)}}const sf=shipFloor(P.x,P.z,P.y+.35),f=sf>-.9?sf:inL(P.x,P.z)?gl(P.x,P.z,P.y+.35):A_?gl(P.x,P.z,P.y):H(P.x,P.z);if(P.y<f+(sf>-.9?0:.15)){P.y=f+(sf>-.9?0:.15);P.vy=max(0,P.vy)}
  P.sp=hypot(P.vx,P.vz,P.vy);if(P.sp>7&&P.y<-1&&Math.random()<dt*P.sp*3)puff(P.x-P.vx*.08,P.y+.4,P.z-P.vz*.08,1,.4,.6,-2,1.4);P.pitch=lerp(P.pitch,atan2(P.vy,hypot(P.vx,P.vz)+1.5),dt*7);
  if(P.y>-.62){ // Oberfläche
    if(I.jump&&f<-1&&(P.vy>2.2||I.jp)){P.vy=P.vy>4||hypot(P.vx,P.vz)>4?8.3+rk('welle')*1.6+attr('sch')*.4+P.dash*4:5;P.flow=now-(P.inT||-9)<1.3?min(3,(P.flow|0)+1):0;P.vy+=P.flow*.5;P.vx*=1.1;P.vz*=1.1;P.y=-.2;puff(P.x,.05,P.z,16,3,4);SFX.splash();toAir(PI/2-.7);return}
    P.y=lerp(P.y,-.62+sin(now*2)*.05,min(1,dt*8));P.vy=min(P.vy,.3);
  }
  if(P.y<-1.2&&airAt(P.x,P.y+.5,P.z))P.air=min(maxAir(),P.air+dt*16);else if(P.y<-1.2){P.air-=dt;if(Math.random()<dt*(4+P.sp))puff(P.x,P.y+.4,P.z,1,.5,1.2,-3,2.5);if(P.air<=0){P.air=0;S.en=max(0,S.en-dt*8);if(now>(P.auT||0)){P.auT=now+6;SFX.no()}}}
  else P.air=min(maxAir(),P.air+dt*22);
  if(f>-.5&&!I.dive){P.mode=0;P.y=f;P.vy=0;P.pitch=0}
}
function doSlap(){if(P.mode>70){if(fernW(P.x))fernO(P.x)?.klapsM?.();return}if(zsSlap0()||flSlap0())return;
  if(citySlap()||vSlap0())return;  if(P.mode===50)return;if(P.mode===49){if(P.slapCd<=0){P.slapCd=.5;P.slaps++;if(avatar)avatar.u.slap=.3;SFX.swing();const w=camYaw;P.vx-=sin(w)*2.5;P.vz-=cos(w)*2.5;P.vy+=.8}return}
  if(fahrHupe()||alpSlap0())return;
  if(heliSlap()||saug()||strSlap()||bergSlap())return;
  if(P.mode===6){if(P.slapCd<=0){P.slapCd=2.4;P.dash=1;SFX.swing();puff(P.x,P.y-.5,P.z,20,4,3)}return}
  if(P.slapCd>0||P.mode===2||P.mode===5||P.mode>6){if(P.mode===10&&!P.dr.sub&&P.slapCd<=0){P.slapCd=.7;P.slaps++;throwBall(P.dr.x,P.dr.y-.3,P.dr.z,P.dr.vx*.6,-3,P.dr.vz*.6)}return}
  const wet=P.mode===3;P.slapCd=wet?2.6-rk('spurt')*.7:.55-attr('kla')*.025;P.slaps++;avatar&&(avatar.u.slap=.3);SFX.swing();
  if(wet&&rk('fed')&&!(race&&race.on&&now<race.t0)){P.dash=.55+rk('spurt')*.22;puff(P.x,P.y+.4,P.z,12,2,1,-3,1.2)}
  P.slapAt=now+.1;
}
function slapHit(){
    if(slapWut()||zsHit())return;
    let best=null,bd=P.tu?4.2:2.5;const fx=sin(P.yaw),fz=cos(P.yaw);
    const T=[...NPC.filter(o=>o.k!=='o'&&o.st!==2).map(o=>({o,id:'#'+o.i,r:o.k==='s'?.6:0})),...[...remotes.values()].map(o=>({o,id:o.id,r:0}))];
    for(const q of T){const dx=q.o.x-P.x,dz=q.o.z-P.z,d=hypot(dx,dz)-q.r;if(d<bd&&abs(q.o.y-P.y)<1.8&&(dx*fx+dz*fz)/(hypot(dx,dz)||1)>(d<1?-.2:.35)){bd=d;best=q}}
    if(best){let dx=best.o.x-P.x,dz=best.o.z-P.z;const l=hypot(dx,dz)||1;dx=dx/l*.6+fx*.4;dz=dz/l*.6+fz*.4;const pw=(8.5+attr('kla')*1.15)*[.8,1,1.1][stage()];
      fxSlap(best.o);act('slap',best.id,r2(dx),r2(dz),r2(pw));inc('slap');shake=max(shake,.18);const c=best.o;if(now>(c.xpT||0)){c.xpT=now+12;gain(7)}dirty=true}
    else if(fernW(P.x)&&fernO(P.x)?.klaps?.()){}else if(slapN()||slapS()||slapGr()||slapFl()||slapV()||slapU()||slapSpur()||slapAlp()||slapAtl()||slapLand()||slapStr()||slapBerg()||deckel()){}else if(slapProp()||portKl()){}
    else if(buKl()){}
    else if(rk('schnee')&&P.mode!==3)throwBall(P.x+sin(P.yaw)*.6,P.y+.9*scl(),P.z+cos(P.yaw)*.6,sin(P.yaw)*(13+rk('schnee')*2),3.6,cos(P.yaw)*(13+rk('schnee')*2));
    else if(orca.st!==5&&hypot(orca.x-P.x,orca.y-P.y,orca.z-P.z)<4.5){SFX.slap();SFX.no()}
}

// ───────── Nest und Familie ─────────
let hold=0,ctxC=null;const nv=nestView();nv.own=1;
const nD=()=>S.nest?hypot(P.x-S.nest.x,P.z-S.nest.z):99;
function context(){
  if(!SPR.l.length){const z_=zsCtx();if(z_!==undefined)return z_}
  if(P.mode===4&&rk('ruf')){const q=vCtx2();if(q)return q}
  if(fernW(P.x))return P.mode===57&&vCtx2()||fernO(P.x)?.ctx?.()||null;
  if(P.mode===2||P.mode===4||P.mode===5||P.mode===8||P.mode===9||P.mode===11||P.mode===12||P.mode>14&&P.mode<18||P.mode===22||P.mode===23||P.mode===25)return null;{const sp_=SPR.l.length?null:spurCtx();if(sp_||P.mode===41)return sp_}{const gr=P.mode<2&&!SPR.l.length&&!P.sb&&(S.hd===1&&grabOk()&&!P.tu||rk('ruck')&&!ruCnt('kr')&&strand()&&KRB.some(k=>!(k.wg>now)&&hypot(k.x-P.x,k.z-P.z)<1.5))?ruCtx():null,sc=gr||(P.mode<26||P.mode>27?strCtx():null);if(sc)return sc;if(P.mode>27)return null;if(P.mode<2){const r=ruCtx();if(r)return r}}const bc=heliCtx()||bergCtx();if(bc)return bc;if(P.mode>14)return null;const xc=atlCtx()||shipCtx()||skillCtx()||xmasCtx();if(xc)return xc;if(race&&race.on)return null;
  if(P.mode===3)return !race&&rk('fed')&&hypot(P.x-GA[0].x,P.z-GA[0].z)<9?{t:'Rennen starten',f:()=>act('race',floor(Math.random()*1e6))}:null;
  const n=S.nest;
  if(n&&nD()<2.6){
    if(S.fi>0&&n.ch.some(c=>c<3))return{t:'Küken füttern',f:()=>{const i=n.ch.reduce((m,c,i)=>c<3&&(m<0||c<n.ch[m])?i:m,-1);S.fi--;n.ch[i]++;n.hu=min(100,n.hu+40);inc('feed');gain(22);SFX.eat();SFX.fish();puff(n.x,P.y+1,n.z,10,2,3);if(n.ch[i]>=3){gain(60);if(n.ch.length>=3&&n.ch.every(c=>c>=3))family()}dirty=true}};
    if(S.st>0)return{t:'Steine ablegen',f:()=>{const k=S.st;n.s=min(NSM,n.s+k);S.st=0;gain(k*5);SFX.stone();inc('lay',k);puff(n.x,P.y+.4,n.z,8);if(n.s>=10&&!S.s.n10){S.s.n10=1;0}dirty=true}};
    if((S.pe|0)>0&&(n.w|0)<12)return{t:'Perlen',f:()=>{const k=min(S.pe,12-(n.w|0));n.w=(n.w|0)+k;S.pe-=k;gain(k*14);SFX.up();puff(n.x,P.y+.5,n.z,12);dirty=true}};
    if((S.mu|0)>0&&(n.m|0)<16)return{t:'Muscheln',f:()=>{const k=min(S.mu,16-(n.m|0));n.m=(n.m|0)+k;S.mu-=k;gain(k*8);inc('nmusch',k);SFX.stone();puff(n.x,P.y+.5,n.z,12);dirty=true}};
    if(P.tu&&n.t!==P.tu)return{t:'Badetuch',f:()=>{n.t=P.tu;P.tu=0;gain(25);inc('ntuch');SFX.swing();puff(n.x,P.y+.5,n.z,12);dirty=true}};
    if(n.p==null&&n.s>=10&&stage()===2&&rk('charm')&&S.fi>0)return{t:'Balzruf mit Fisch',f:()=>{S.fi--;n.p=Date.now();n.egg=-1;SFX.call();gain(50);dirty=true}};
    if(n.p==null&&n.s>=10)return{t:stage()<2?'Partner ab Stufe 5':!rk('charm')?'Lerne Charme':'Hol einen Fisch',no:1};
  }
  for(let i=0;i<6;i++)if(nNest[i]>0&&S.st<capSt()&&hypot(P.x-NHOME[i][0],P.z-NHOME[i][1])<2)return{t:'Stein klauen',h:1.5-rk('dieb')*.45,k:i,f:()=>act('steal','#'+i)};
  for(const r of remotes.values())if(r.nest&&r.nest[2]>0&&S.st<capSt()&&hypot(P.x-r.nest[0],P.z-r.nest[1])<2)return{t:'Stein klauen',h:1.5-rk('dieb')*.45,k:r.id,f:()=>act('steal',r.id,S.name)};
  if(!build)for(const s of allSlides())if(s.p[0].distanceTo(_t.set(P.x,P.y+.5,P.z))<2.1)return{t:'Rutschen!',f:()=>startRide(s),au:P.mode===1};
  if(!n&&!inG(P.x,P.z)&&!inL(P.x,P.z)&&S.st+(S.gi||0)*3>=3&&P.y>1.4&&!P.ab&&!fNear(P.x,P.z)){const[a,b]=grad(P.x,P.z);if(hypot(a,b)<.28&&!NHOME.some(h=>hypot(h[0]-P.x,h[1]-P.z)<3.4)&&![...remotes.values()].some(r=>r.nest&&hypot(r.nest[0]-P.x,r.nest[1]-P.z)<3.4))return{t:'Nest bauen',f:()=>{S.nest={x:r2(P.x+sin(P.yaw)*1.4),z:r2(P.z+cos(P.yaw)*1.4),s:0,p:null,egg:-1,ch:[],hu:80,g:0};if(S.st<3){S.gi--;S.nest.g=1;S.nest.s=3}S.nest.s+=S.st;S.st=0;gain(40);SFX.up();dirty=true}}}
  return null;
}
function family(){S.fam++;const n=S.nest;open_('win');SFX.up();gain(150);n.ch=[];n.egg=-1;dirty=true}
function nestTick(dt){
  const n=S.nest;nv.o.visible=!!n;if(!n)return;
  if(n.p!=null){
    const s=(Date.now()-n.p)/1e3;
    if(n.egg<0&&s>9&&n.ch.length<3&&n.ch.every(c=>c>=1)){n.egg=0;SFX.up();dirty=true}
    if(n.egg>=0){if(n.s>=10)n.egg+=dt*100/(50-rk('sorge')*10);else if(now>(n.wT||0)){n.wT=now+25;SFX.brr()}
      if(n.egg>=100){n.egg=-1;n.ch.push(0);n.hu=70;gain(70);SFX.squawk();dirty=true}}
    if(n.ch.some(c=>c<3)){n.hu=max(0,n.hu-dt*(.55-rk('sorge')*.15));if(n.hu<20&&now>(n.hT||0)){n.hT=now+40;SFX.squawk()}}
  }
  nv.out=P.out;drawNest(nv,nArr(),S.name,now,dt);
}
const nArr=()=>{const n=S.nest;return[n.x,n.z,n.s,n.p==null?-1:round(min(99,(Date.now()-n.p)/1e3)*10)/10,round(n.egg),n.ch,round(n.hu),n.g||0,n.w||0,S.art|0,n.m||0,n.t||0]};

// ───────── Ziele ─────────
const nearest=(a,f)=>{let b=null,d=1e9;for(const o of a){if(f&&!f(o))continue;const q=hypot(o.x-P.x,o.z-P.z);if(q<d){d=q;b=o}}return b};
// Erste Male geben still etwas Erfahrung. Angezeigt oder angekündigt wird nichts.
const dFunk=()=>{if(!S.s.funk&&pRad.br>now&&inR(P.x,P.z))S.s.funk=1;return S.s.funk};
const DISC=[()=>S.s.peb>=3,()=>S.s.slap,()=>S.s.eat,()=>S.nest,()=>rk('fed'),()=>S.s.fish>=2,()=>S.s.ride,()=>S.s.trick,()=>S.s.n10,()=>S.s.race,()=>S.s.bau,()=>S.lvl>=5,()=>S.nest&&S.nest.p!=null,()=>S.fam||S.nest?.ch.length,()=>S.fam,
 ()=>S.s.fab,()=>S.s.chaos,()=>S.s.gift,()=>S.s.gbau,()=>S.s.ofr,()=>S.s.orit,()=>S.s.full,()=>S.s.pack,()=>S.s.steal,()=>S.s.foto,()=>S.s.pet,()=>S.s.ding,()=>S.s.ballon,()=>S.s.rfull,()=>S.s.heb,()=>S.s.kaffee,()=>S.s.knips,()=>S.s.drohne,()=>S.s.ball,()=>S.s.bord,()=>S.s.dampf,()=>S.s.ruder,()=>S.s.horn,()=>S.s.hut,()=>S.s.robo,()=>S.s.boot,()=>S.s.sfull,()=>S.s.rempl,()=>S.s.bogen,()=>S.s.atl0,()=>S.s.strom,()=>S.s.pferd,()=>S.s.ringe,()=>S.s.glocke,()=>S.s.perle,()=>S.s.koenig,()=>S.s.stein,()=>S.s.greif,()=>S.s.kitzel,()=>S.s.scherbe,()=>S.s.herz,()=>S.s.qualle,()=>S.s.blase,()=>S.s.brunnen,()=>S.s.vase,()=>S.s.bild,()=>S.s.ren,()=>S.s.berg,()=>S.s.ski,()=>S.s.schl,()=>S.s.gondel,()=>S.s.gipfel,()=>S.s.gsprung,()=>S.s.klau,()=>S.s.schmaus,()=>S.s.treff,()=>S.s.schlacht,()=>S.s.abw,()=>S.s.kaper,()=>S.s.schlepp,()=>S.s.holz,()=>S.s.rail,()=>S.s.pipe,()=>S.s.luft>4,()=>S.s.slal,()=>S.s.alp,()=>S.s.lawine,()=>S.s.barry,()=>S.s.surf,()=>S.s.yeti,()=>S.s.yfr,()=>S.s.vmax>95,()=>S.s.heli,()=>S.s.hgip,()=>S.s.hbomb,()=>S.s.hspr,dFunk,...['strand','post','pasq','stuch','sruck','sgla','sgkl','sroll','slauf','kegel','sburg','sburg5','szer','musch','nmusch','ntuch','brett','swell0','stunnel','sluft','sjet','sboje','sjsp','sflam','haik','shai','svb','ssieg','schmett','sfang','sfrei','starn','sbrettl','mowkl','kneif','hirn','sfest','sperre','sende','lauf','lkuh','lmant','lklo','lkue','lkoch','lrad','lzwg','lglo','ltram','lriese','lputsch','lkan','lpak','lziv','lruelp','lklav','lurfl','lwasch','lende','ruein','rgrab','rfund','rgeysir','rzug','rdach','rsaug','rschirm','rkipp','rklau','rkrebs','rsuppe','rstadt','rmus','sgut','saufb','ssaus','stour','smit'].map(k=>()=>S.s[k]),...DISC_A,...DISC_U,...DISC_P,...DISC_V,...DISC_W,...DISC_G,...DISC_T,...DISC_S,...DISC_N,...DISC_F,...DISC_J,...DISC_K,...DISC_D,...DISC_KL,()=>S.s.bkau,...DISC_AT,...DISC_RL,...DISC_BO,...DISC_ZS,...DISC_YG,...DISC_XZ];
function discover(){if(!S.di){S.di=S.xp||S.lvl>1?DISC.flatMap((f,i)=>f()?[i]:[]):[]}DISC.forEach((f,i)=>{if(!S.di.includes(i)&&f()){S.di.push(i);gain(18);puff(P.x,P.y+1.2,P.z,8,2,3)}})}

// ───────── Karte und Anzeige ─────────
const mapBg=document.createElement('canvas');mapBg.width=mapBg.height=208;{const x=mapBg.getContext('2d'),d=x.createImageData(208,208);for(let j=0;j<208;j++)for(let i=0;i<208;i++){const h=H((i/208-.5)*300,(j/208-.5)*300),k=(j*208+i)*4,c=h<-6?[18,64,107]:h<-.2?[43,125,163]:h<1.6?[150,142,165]:h<9?[238,243,255]:[186,218,240];d.data.set([...c,255],k)}x.putImageData(d,0,0)}
const mx=$('map').getContext('2d');
// Unentdecktes liegt im Nebel. Erkundete Felder: 25 Zeilen zu 25 Bits im Spielstand
const EN=25,fogC=document.createElement('canvas');fogC.width=fogC.height=208;const fx_=fogC.getContext('2d');let fogOf=null;
function clearFog(i,j){const x=(i+.5)/EN*208,y=(j+.5)/EN*208,g=fx_.createRadialGradient(x,y,5,x,y,15);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');fx_.globalCompositeOperation='destination-out';fx_.fillStyle=g;fx_.fillRect(x-15,y-15,30,30)}
let mapB=null;function bergMap(){const k=document.createElement('canvas');k.width=k.height=208;const x=k.getContext('2d'),d=x.createImageData(208,208);for(let j=0;j<208;j++)for(let i=0;i<208;i++){const X=165+i/208*400,Z=-180+j/208*400,h=HB(X,Z),s=clamp(.86+(HB(X-3,Z+3)-HB(X+3,Z-3))*.045,.45,1.12),sl=hypot(HB(X+2,Z)-HB(X-2,Z),HB(X,Z+2)-HB(X,Z-2))/4,c=h<-6?[18,64,107]:h<-.2?[43,125,163]:sl>1.05?[126,116,134]:[238,243,255];d.data.set([c[0]*(h>0?s:1),c[1]*(h>0?s:1),c[2]*(h>0?min(1,s+.08):1),255],(j*208+i)*4)}x.putImageData(d,0,0);x.lineWidth=4;x.lineCap=x.lineJoin='round';const T_=(p,c,w)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo']((BGX+q[0]-165)/400*208,(BGZ+q[1]+180)/400*208));x.stroke()};for(const p of PST)if(!p.q)T_(p.s,PICOL[p.n],3.4);T_(GUT[1].s,'#19a974',3);T_(STN_,'#2a3047',1.6);return k}
let mapV=null,mapSt=null,mapN=null,mapG=null,mapU=null,mapAl=null,mapL=null,mapS=null,mapA=null,mapF=null,mp={x:0,z:0,w:300};
function atlMap(){const k=document.createElement('canvas');k.width=k.height=208;const x=k.getContext('2d'),d=x.createImageData(208,208);for(let j=0;j<208;j++)for(let i=0;i<208;i++){const X=AX+(i/208-.5)*370,Z=AZ+(j/208-.5)*370,r=atR(X,Z),h=Z>-165?-30:HA(X,Z),b=aIn(X,h+1.6,Z,.3),c=b?[236,214,160]:r<DMR?[120,214,222]:h<-60?[20,16,52]:h<-49.5?[36,110,150]:h<-41&&r<134?[86,146,164]:h>-20?[40,52,96]:[52,92,128];d.data.set([...c,255],(j*208+i)*4)}x.putImageData(d,0,0);return k}
function explore(){
  const vv=inV(P.x,P.y,P.z),un=!vv&&inU(P.x,P.y,P.z),sb=inS(P.x,P.y,P.z),gb=!vv&&!sb&&inGr(P.x,P.z),fh=!vv&&!sb&&!gb&&inFl(P.x,P.z),al=!vv&&!gb&&!sb&&P.z>ALZ,ld=!vv&&!gb&&!sb&&P.z>LZW,st=!vv&&!gb&&!sb&&!ld&&(inL(P.x,P.z)||P.z>158),at=P.z<-190&&!inG(P.x,P.z),bg=!gb&&!sb&&!st&&!ld&&P.x>165&&inG(P.x,P.z),nb=inN(P.x,P.y,P.z),K0=fh?'exf':vv?'ex8':nb?'exn':sb?'exs':gb?'ex9':un?'ex7':al?'ex6':ld?'ex5':at?'ex2':bg?'ex3':st?'ex4':'ex';if(fh&&!mapF)mapF=flMap();if(st&&!mapS)mapS=strMap();if(ld&&!al&&!mapL)mapL=landMap();if(al&&!mapAl)mapAl=alpMap();if(un&&!mapU)mapU=uMap();if(vv&&!mapV)mapV=vMap();if(gb&&!mapG)mapG=grMap();if(nb){if(!mapN)mapN=nMap()}else if(sb&&!mapSt)mapSt=sMap();mp=fh?{x:-378,z:700,w:360}:vv?{x:VX,z:VZ,w:140}:nb?{x:NXn,z:NZn,w:164}:sb?{x:SX,z:SZ,w:152}:gb?{x:GRX,z:GRZ,w:350}:un?{x:UX,z:UZ,w:96}:al?{x:0,z:1080,w:420}:ld?{x:0,z:590,w:510}:st?{x:0,z:255,w:320}:at?{x:AX,z:AZ,w:370}:bg?{x:365,z:20,w:400}:{x:0,z:0,w:300};if(at&&!mapA)mapA=atlMap();if(bg&&!mapB)mapB=bergMap();
  let K=K0;const Wo=fernW(P.x)&&fernO(P.x);if(Wo){K='exw_'+Wo.k;mp={x:Wo.x,z:0,w:Wo.w,wt:1}}
  if(!Array.isArray(S[K])||S[K].length!==EN)S[K]=Array(EN).fill(0);
  if(fogOf!==S[K]){fogOf=S[K];fx_.globalCompositeOperation='source-over';fx_.fillStyle='#2c2f66';fx_.fillRect(0,0,208,208);for(let j=0;j<EN;j++)for(let i=0;i<EN;i++)if(S[K][j]>>i&1)clearFog(i,j)}
  const E=P.dr||P,a=floor(((E.x-mp.x)/mp.w+.5)*EN),b=floor(((E.z-mp.z)/mp.w+.5)*EN);for(let j=b-2;j<=b+2;j++)for(let i=a-2;i<=a+2;i++)if(i>=0&&j>=0&&i<EN&&j<EN&&hypot(i-a,j-b)<2.4&&!(S[K][j]>>i&1)){S[K][j]|=1<<i;clearFog(i,j);dirty=true}
}
function drawMap(){
  explore();const W_=mp.wt?0:mp.w,un=W_===96,bg=W_===400,at=W_===370,st=W_===320,al=W_===420,ld=al||W_===510;mx.drawImage(mp.wt?fernO(P.x).bild:mp.w===360?mapF:mp.w===140?mapV:mp.w===350?mapG:mp.w===152?mapSt:mp.w===164?mapN:un?mapU:al?mapAl:ld?mapL:st?mapS:at?mapA:bg?mapB:mapBg,0,0);mx.drawImage(fogC,0,0);const dot=(x,z,c,r=5,s)=>{r*=$('map').className?1:1.5;const a=clamp(((x-mp.x)/mp.w+.5)*208,8,200),b=clamp(((z-mp.z)/mp.w+.5)*208,8,200);mx.beginPath();mx.arc(a,b,r,0,TAU);mx.fillStyle=c;mx.fill();if(s){mx.lineWidth=3;mx.strokeStyle=s;mx.stroke()}};
  if(mp.wt)fernO(P.x).ziele?.(dot);else if(mp.w===360)flPunkte(dot);else if(mp.w===350)grPunkte(dot);else if(mp.w===152)sPunkte(dot);else if(mp.w===164)nPunkte(dot);else if(un){const z=uZiel();dot(z[0],z[1],'#ffc22e',6+sin(now*5),'#fff');dot(NUL.x,NUL.z,'#c98f52',4,'#fff')}else if(at)for(let i=0;i<5;i++)if(AT.s[i]===1&&rk('sonar'))dot(APOS[i][0],APOS[i][2],'#'+shO[i].b.material.uniforms.c.value.clone().multiplyScalar(.3).getHexString(),5,'#fff');if(bg){for(const q of ZON){const[a,b]=bw(q[0],q[1]);if(P.mode===20)dot(a,b,'#5dffb0',7,'#fff')}{const q=evOrt();if(q)dot(q.x,q.z,'#ffc22e',6+sin(now*5),'#fff')}for(const o of PB)dot(o.x,o.z,ROT,5,'#fff')}else if(ld){const z=landZiel();dot(z[0],z[1],'#ffc22e',6+sin(now*5),'#fff');for(const t of TRA)dot(t.x,t.z,'#c8202a',4,'#fff');for(const t of ZUEG)if(t.g.visible)dot(t.x,t.z,'#2f7d5b',5,'#fff')}else if(st){const z=(cNacht()?cityZiel():strZiel());if(z)dot(z[0],z[1],'#ffc22e',6+sin(now*5),'#fff');dot(PASO.position.x,PASO.position.z,'#1c2442',4,'#ffb81c');for(const o of JS)dot(o.x,o.z,'#19b3b0',4,'#fff');cityMap(dot)}else if(!at&&!bg&&(S.ka|0)===0&&flaOk()&&(dot(FLAM[0][0],FLAM[0][1],'#ff5a9e',5,'#fff'),0)){}else if(S.nest&&!at&&!ld)dot(S.nest.x,S.nest.z,'#ff6fae',6,'#16224a');for(const r of remotes.values())if(!r.weg&&!zsTarn(r))dot(r.x,r.z,r.col,6,'#fff');
  if(rk('sonar')&&P.mode===3||P.mode===6){for(let i=0;i<SCH;i++){const f=fish[i*FPS];if(f&&f.y>-40)dot(f.x,f.z,'#ffd267',3)}dot(orca.x,orca.z,'#10142a',7,orca.st===5?'#5dffb0':'#ff2d4a')}if(hypot(P.x-SH.x,P.z-SH.z)<110)dot(SH.x,SH.z,'#cf2c1e',7,'#fff');if(P.dr)dot(P.dr.x,P.dr.z,'#ff7a1a',5,'#fff');bkMarke();
  const a=((P.x-mp.x)/mp.w+.5)*208,b=((P.z-mp.z)/mp.w+.5)*208;mx.save();mx.translate(a,b);mx.rotate(PI-P.yaw);if(!$('map').className)mx.scale(1.55,1.55);mx.beginPath();mx.moveTo(0,-13);mx.lineTo(9,9);mx.lineTo(0,4);mx.lineTo(-9,9);mx.closePath();mx.fillStyle=S.color;mx.fill();mx.lineWidth=3;mx.strokeStyle='#fff';mx.stroke();mx.restore();
}
const setT=(i,v)=>{const e=$(i);if(e.textContent!==v)e.textContent=v};
let hudL=0;
function hud(){
  if(hudL!==S.lvl){if(hudL){const g=$('ring');g.classList.remove('up');g.offsetWidth;g.classList.add('up')}hudL=S.lvl;setT('hl',String(S.lvl))}
  const arc=(i,k)=>$(i).style.strokeDashoffset=100-clamp(k,0,1)*100;arc('hx',S.xp/need(S.lvl));arc('he',S.en/magen());$('ring').classList.toggle('low',S.en<22);
  const w=(P.mode===3||P.mode===6||P.mode===17||P.mode===61)&&P.air<maxAir()-.2;$('ha').style.display=w?'block':'none';$('ha').style.stroke=w?'':'#ff6a3a';if(w)arc('ha',P.air/maxAir());else if(P.hz>30){$('ha').style.display='block';arc('ha',P.hz/100)}
  const it=(i,n,c)=>{const b=$(i),v=n>=c?n+'/'+c:String(n);if(b.textContent!==v){b.textContent=v;b.at=now}b.hidden=!n;b.parentNode.classList.toggle('dim',now-(b.at||0)>4)};for(const[i,k]of[['hs','st'],['hf','fi'],['hg','gi'],['hp','pe'],['hm','mu']])it(i,ruSum(k),(S[k]|0)>=RUA[k]()?ruSum(k):1e9);
  // Stäbli: sichtbar, sobald man je welche hatte, auch bei 0
  {const b=$('hst'),n=S.city?floor(num(S.city.g,0,1e7)):0,t=fmt(n);if(n&&b.hidden)b.hidden=false;if(b.textContent!==t){const a=b.n;b.textContent=t;b.n=n;if(a!==undefined&&!b.hidden)pulse('hst',n<a?'vl':'pl')}}
  {const f=atFrei()+S.pts;setT('skn',f?String(f):'');$('bsk').classList.toggle('hot',atOffen()||S.pts>0&&hotK())}
  const wet=P.mode===3||P.mode===6;$('be').hidden=P.mode!==83&&S.fi<1&&!raubZ()&&!S.zn.length&&!P.es.length&&!P.gl&&P.mode!==52;$('bb').hidden=P.mode===3?!rk('blase')||P.y>-1.2:!rk('bau')||wet||P.mode>5||fernW(P.x);$('bf').hidden=!canShot();$('bb').classList.toggle('on',!!build);{const q=$('bb').querySelector('path'),d=P.mode===3?SK.blase.g:SK.bau.g;if(q&&q.getAttribute('d')!==d)q.setAttribute('d',d)}
  const od=orca.st===4&&orca.tg===NET.me||P.gej>now;$('danger').style.opacity=od?.35+.25*sin(now*7):0;if(od&&now>(P.bt||0)){P.bt=now+.8;SFX.beat();if(now>(P.ot||0)){P.ot=now+12;0}}
}
function ctxTick(dt){
  let c=context();const b=$('act');if(c&&(c.no||P.mode===7))c=null;b.hidden=!c;b.classList.toggle('hold',!!(c&&c.h));
  if(!c){hold=0;ctxC=null;return}
  if(ctxC?.t!==c.t||ctxC?.k!==c.k){hold=0}ctxC=c;b.disabled=!!c.no;
  {const l=c.l||LBT[c.t]||'',e=b.lastElementChild;if(e.textContent!==l)e.textContent=l}
  if(c.au){c.f();return}
  if(c.no)return;
  if(c.h){if(I.act){hold+=dt;if(hold>=c.h){hold=0;c.f()}}else hold=0}else if(I.ap)c.f();
  b.style.setProperty('--h',(c.h?hold/c.h*100:0)+'%');
}

// ───────── Kamera ─────────
const cp=new V3(),ct=new V3();let camInit=false;
function camera(dt){kopfTick(dt);
  if(P.sw&&now-dragT>1.1)camPit+=(.74-camPit)*(1-exp(-dt*3));const s=scl(),fast=P.mode===5||P.mode===6||P.mode===14||P.cu>now||P.mode>18&&P.mode<22||P.mode>27&&P.mode<31||P.mode===52||P.mode===53||P.mode===32||P.mode===41||P.mode===42||P.mode===34||P.mode===36||P.mode===38||P.mode>42||P.mode===3&&race&&race.on;
  if(now-dragT>1.1&&P.sp>1.2&&P.mode!==2&&P.mode!==7&&(I.y>-.35||fast)&&(fast||!gefangen()))camYaw+=adiff(P.mode===4?atan2(P.vx,P.vz):P.yaw,camYaw)*(1-exp(-dt*(fast?3.4:P.mode===4?1:.95)));
  const D=(P.gr||1)**.8*(P.mode>70?fernO(P.x)?.kam?.()||7:inKab(P.x)?4.500:P.mode===68?(zsIn(6)?30:zsIn(13)?12.5:9):P.mode>27?strD():P.mode===5||P.mode===4&&P.launch?8.4:P.mode===3?6.8:P.mode===6?12.5:P.mode===8?11:P.mode===12?9:P.mode===13?7.5:P.mode===14?9.5:P.mode===16?12:P.mode===19?7.4+P.sp*.07:P.mode===21?7.4:P.mode===20||P.mode===24?14:P.mode===18?8.5:P.mode>25?16+min(7,P.sp*.3):P.mode===25?14:P.kd?8.6:6)*(.62+.38*s),pt=P.mode===3?clamp(camPit-P.pitch*.35,-.5,1.2):P.mode===19||P.mode===21?clamp(camPit-P.pitch*.75-.03,-.3,1.25):camPit;camD=lerp(camD,D,dt*3);
  const kh=kopfH(dt),dr=P.mode===10&&P.dr;if(dr){ct.set(dr.x,dr.y+.5,dr.z);camD=lerp(camD,8,dt*3);if(now-dragT>1.1&&hypot(dr.vx,dr.vz)>2&&I.y>-.35)camYaw+=adiff(dr.yaw,camYaw)*(1-exp(-dt*1.1))}else ct.set(P.x,P.y+(1.1*s*(P.gr||1)+.25*min(1,P.gr||1))*kh,P.z);cp.set(ct.x-sin(camYaw)*cos(pt)*camD,ct.y+(sin(pt)*camD+.3*min(1,P.gr||1))*kh,ct.z-cos(camYaw)*cos(pt)*camD);
  const h=(inU(P.x,P.y,P.z)?UY:inS(P.x,P.y,P.z)?SY:H(cp.x,cp.z))+.5*min(1,P.gr||1);if(cp.y<h)cp.y=h;const wet=(P.mode===3||P.mode===6||P.mode===98)&&P.y<-1.15||!!(dr&&dr.sub&&dr.y<-1);if(wet||P.y<-12)cp.y=min(cp.y,-.35);else if(cp.y<.35)cp.y=.35;
  if(solidZ(P)||P.y<-12)aCam(ct,cp);else if(!wet)camWall(ct,cp);if(!camInit){cam.position.copy(cp);camInit=true}cam.position.lerp(cp,1-exp(-dt*(P.mode===5?14:10)));if(cam.position.y>-.3&&cam.position.y<.3)cam.position.y=wet?-.3:.3;
  if(shake>0&&!calm){shake=max(0,shake-dt*1.6);cam.position.x+=(Math.random()-.5)*shake*.5;cam.position.y+=(Math.random()-.5)*shake*.3}
  cam.lookAt(ct);if(kDr)cam.rotateZ(kDr);if(ZSF.k&&!calm)cam.rotateZ(ZSF.k);if(P.ab&&!calm)cam.rotateZ(sin(now*.75)*.011+sin(now*.41)*.006);const f=62+(calm?0:clamp((P.sp-7)*1.1,0,18));if(abs(cam.fov-f)>.1){cam.fov=lerp(cam.fov,f,dt*4);cam.updateProjectionMatrix()}vCam2();
}
let wetK=0;
let ambK=0;function ambience(dt){
  vCam();const u=cam.position.y<0&&!inU(cam.position.x,cam.position.y,cam.position.z)&&!inS(cam.position.x,cam.position.y,cam.position.z);wetK=lerp(wetK,u?1:0,1-exp(-dt*18));skyU.w.value=U.wet.value=wetK;U.t.value=now;
  scene.fog.color.copy(FOGA).lerp(FOGW,u?1:0);{const k=lerp(ambK,cam.position.x>200||inL(cam.position.x,cam.position.z)?1:0,min(1,dt*.7));ambK=k;scene.fog.near=u?4:70+k*60;scene.fog.far=u?72:420+k*230}watU.ff.value.set(scene.fog.near,scene.fog.far);
  hemi.intensity=lerp(1.15,1.6,wetK);sun.intensity=lerp(4.7,2.2,wetK);scene.environmentIntensity=lerp(.55,.5,wetK);atlAmb(u);
  sky.position.copy(cam.position);sun.target.position.set(P.x,P.y,P.z);sun.position.set(P.x,P.y,P.z).addScaledVector(atK>.02?_t.copy(SUND).lerp(ADIR,atK).normalize():SUND,60);uAmb();cityLicht(dt);vAmb();sAmb();if(fernW(cam.position.x))fernO(cam.position.x)?.licht?.(dt);
}

// ───────── Eingabe ─────────
const keys={},typing=()=>document.activeElement&&document.activeElement.tagName==='INPUT'&&document.activeElement.type!=='range';
const KM={KeyF:'slap',KeyE:'act',KeyQ:'eat',KeyB:'bld',KeyC:'foto',Space:'jump',ShiftLeft:'dive',ShiftRight:'dive',KeyX:'dive'};
// Strg gehört dem Browser: Strg + W schliesst den Tab, das lässt sich nicht verhindern. Darum liegt nichts darauf, nur ein Hinweis
let strgT=-1e9;const strgTipp=()=>{const t=performance.now();if(t-strgT<3e4)return;strgT=t;toast('Bauch und Tauchen: Taste X. Strg gehört dem Browser, Strg + W schliesst den Tab.')};
// Fünfmal Shift hintereinander öffnet bei Windows die Einrastfunktion, auch das kann keine Seite verhindern. Darum vorher auf X verweisen
let shiftN=0,shiftT=-1e9;const shiftTipp=c=>{if(!/^Shift/.test(c)){shiftN=0;return}const t=performance.now();if(++shiftN>2&&t-shiftT>6e4){shiftT=t;toast('Nimm lieber X. Fünfmal Shift, und Windows will mitspielen.')}};
function press(k){if(!play)return;audioOn();if(k==='act'&&SPR.l.length){weiter();return}if(P.mode===50){uSchreib();return}if(P.mode===31){sandWig();return}if(P.mode===7){wiggle();return}if(P.mode===12){wig2();return}if(P.mode===15||P.mode===17){wig3();return}if(P.mode===22||P.mode===23){wigB();return}if(k==='slap')doSlap();else if(k==='eat'){I.eat=1;if(P.mode!==83)eat()}else if(k==='foto')shoot();else if(k==='bld'){if(P.mode===3)blowBub();else if(rk('bau'))buildBtn()}else if(k==='jump'){I.jump=1;I.jp=1}else if(k==='dive'){I.dive=1;I.dp=1}else if(k==='act'){I.act=1;I.ap=1}}
function release(k){if(k==='jump')I.jump=0;else if(k==='dive')I.dive=0;else if(k==='act')I.act=0;else if(k==='eat')I.eat=0}
const anyDlg=()=>document.querySelector('.dlg:not([hidden])');
$('map').onclick=()=>{const g=$('map').classList.toggle('gross');$('tr').classList.toggle('gross',g);drawMap()};$('menu').parentNode.addEventListener('pointerdown',e=>{if(!$('menu').hidden&&!$('menu').contains(e.target)&&!e.target.closest('#tr'))$('menu').hidden=true},true);
addEventListener('keydown',e=>{if(e.code==='Escape'){if(vbAn())e.preventDefault();if(!e.repeat)esc();return}if(typing()||e.metaKey||!play||anyDlg())return;geraet('tast');if(/^Control/.test(e.code)){if(!e.repeat)strgTipp();return}if(e.ctrlKey&&/^(Key[JKLMNRT]|Digit.)$/.test(e.code)){if(vbAn())e.preventDefault();return}if(e.code==='KeyK'){openSkills();return}if(e.code==='KeyL'&&!e.repeat){openAttr();return}if(e.code==='KeyJ'&&!e.repeat){openBuch();e.preventDefault();return}if(e.code==='KeyM'&&!e.repeat){$('map').onclick();return}if(e.code==='KeyR'&&!e.repeat){rennTaste();return}if(e.code==='KeyG'&&!e.repeat){zsTaste();return}if(!e.repeat&&ruTaste(e))return;if(KM[e.code]||/^(Arrow|Key[WASD])/.test(e.code))e.preventDefault();if(e.repeat)return;shiftTipp(e.code);keys[e.code]=1;if(KM[e.code])press(KM[e.code])});
addEventListener('keyup',e=>{keys[e.code]=0;if(KM[e.code])release(KM[e.code])});
addEventListener('blur',()=>{for(const k in keys)keys[k]=0;I.jump=I.dive=I.act=0;stk=null;I.x=I.y=0});
for(const[i,k]of[['bs','slap'],['bj','jump'],['bd','dive'],['be','eat'],['bb','bld'],['bf','foto'],['act','act']]){const b=$(i);b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}press(k)});for(const t of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(t,()=>release(k));b.addEventListener('contextmenu',e=>e.preventDefault())}
let stk=null,drg=null;const cv=$('c'),STK=$('stick');
cv.addEventListener('pointerdown',e=>{if(!play)return;audioOn();if(gefangen())return;if(e.pointerType==='mouse')fang();if(P.mode===50)uSchreib();if(P.mode===31)sandWig();if(P.mode===7)wiggle();if(P.mode===12)wig2();if(P.mode===15||P.mode===17)wig3();try{cv.setPointerCapture(e.pointerId)}catch(x){}
  if(e.pointerType!=='mouse'&&e.clientX<innerWidth*.46&&!stk){stk={id:e.pointerId,x:e.clientX,y:e.clientY};STK.className='an';STK.style.left=e.clientX-52+'px';STK.style.top=e.clientY-52+'px';STK.style.bottom='auto'}
  else if(!drg)drg={id:e.pointerId,x:e.clientX,y:e.clientY}});
cv.addEventListener('pointermove',e=>{
  if(stk&&e.pointerId===stk.id){let x=(e.clientX-stk.x)/48,y=(e.clientY-stk.y)/48;const l=hypot(x,y);if(l>1){x/=l;y/=l}I.x=x;I.y=-y;STK.firstElementChild.style.transform=`translate(${x*32}px,${y*32}px)`}
  else if(drg&&e.pointerId===drg.id){camYaw-=(e.clientX-drg.x)*.0062*kopfK();camPit=clamp(camPit+(e.clientY-drg.y)*.0045,-.25,1.2);drg.x=e.clientX;drg.y=e.clientY;dragT=now}});
const pup=e=>{if(stk&&e.pointerId===stk.id){stk=null;I.x=I.y=0;STK.firstElementChild.style.transform='';STK.style.cssText='';STK.className=''}if(drg&&e.pointerId===drg.id)drg=null};
cv.addEventListener('pointerup',pup);cv.addEventListener('pointercancel',pup);cv.addEventListener('contextmenu',e=>e.preventDefault());
function readKeys(){if(stk)return;const k=(a,b)=>(keys[a]||keys[b])?1:0;I.x=k('KeyD','ArrowRight')-k('KeyA','ArrowLeft');I.y=k('KeyW','ArrowUp')-k('KeyS','ArrowDown');if(PAD.x||PAD.y){I.x=PAD.x;I.y=PAD.y}}

// ───────── Dialoge ─────────
function open_(i){document.querySelectorAll('.dlg').forEach(d=>d.hidden=true);$(i).hidden=false;lass();I.jump=I.dive=I.act=0;for(const k in keys)keys[k]=0}
document.querySelectorAll('[data-x]').forEach(b=>b.onclick=dlgZu);
let hkT=0,hkV=false;const hotK=()=>{if(now>hkT){hkT=now+.5;hkV=Object.keys(SK).some(canL)}return hkV};
$('bsk').onclick=()=>atOffen()&&!Object.keys(SK).some(canL)?openAttr():openSkills();
$('bme').onclick=()=>{open_('menu');$('rsx').hidden=$('kdelx').hidden=true;drawMenu()};
function drawMenu(){const K=KO_();if(K){$('frnd').hidden=!NET.live;$('rwahl').hidden=false;$('wchs').hidden=!K.frei;$('nver').hidden=!K.neu}$('passb').hidden=!S.s.fhpass;
  drawAlbum();setT('net1',netTxt());{const g=$('ges'),k=KAP[S.ka|0];if(fernW(P.x)){const t=fernO(P.x)?.text?.();g.hidden=!t;if(t){g.children[0].textContent=t[0];g.children[1].textContent=t[1]}}else if(inV(P.x,P.y,P.z)||P.mode===55||P.mode===57){const[a,b]=vText();g.hidden=false;g.children[0].textContent=a;g.children[1].textContent=b}else if(inU(P.x,P.y,P.z)){const[a,b]=uText();g.hidden=false;g.children[0].textContent=a;g.children[1].textContent=b}else if(inFl(P.x,P.z)||P.mode===62){const[a,b]=(S.fk|0)>4?S.dk&&(!S.jk||S.jk===9||S.jk>13)?drText():jkText():flText();g.hidden=false;g.children[0].textContent=a;g.children[1].textContent=b}else if(inGr(P.x,P.z)){const[a,b]=grText();g.hidden=false;g.children[0].textContent=a;g.children[1].textContent=b}else if(S.s.auf&&(P.z>LZW||(S.ka|0)>9)){if((S.la|0)>9){const[a,b]=alText();g.hidden=false;g.children[0].textContent=a;g.children[1].textContent=b}else{const k=laK();g.hidden=false;g.children[0].textContent='Klapswil, Kapitel '+((S.la|0)+1)+': '+k.t;g.children[1].textContent=laF_S()?'Geschafft. Jetzt zu '+PIN[k.w].n+'.':k.h+(k.n>1?' '+laN()+' von '+k.n+'.':'')}}else{g.hidden=!S.s.post&&!S.s.pasq;g.children[0].textContent='Bad Klaps, Kapitel '+((S.ka|0)+1)+': '+k.t;g.children[1].textContent=(S.ka|0)===0?S.s.strand?'Jemand hat die Zeichnung gemalt. Such ihn am Strand.':flaOk()?'Im Süden glitzert etwas.':'Eine Zeichnung: ein Pinguin, eine Sonne und etwas Rosafarbenes.':kaF()?'Geschafft. Pasqual wartet auf dich.':k.h+(k.n>1?' '+kaN()+' von '+k.n+'.':'')}}
  const l=[{name:S.name+' (du)',lvl:S.lvl,fam:S.fam},...remotes.values()].sort((a,b)=>b.fam-a.fam||b.lvl-a.lvl);
  $('plist').replaceChildren(...l.map(r=>{const e=document.createElement('li'),a=document.createElement('b'),b=document.createElement('span');a.textContent=r.name;b.textContent='Stufe '+r.lvl+(r.fam?', '+r.fam+(r.fam>1?' Familien':' Familie'):'');e.append(a,b);return e}));
}
$('snd').onclick=()=>{mute=!mute;if(master)master.gain.setTargetAtTime(mute?0:VOL,AC.currentTime,.05);setT('snd',mute?'Ton an':'Ton aus')};
const SN_L=['Original','Aquarell','Comic','Bilderbuch'],sLab=()=>{setT('stil','Stil: '+SN_L[STY]);document.body.dataset.stil=STY};sLab();
$('stil').onclick=()=>{STY=(STY+1)%4;fc=0;slow=.016;try{localStorage.setItem(SK_,STY)}catch(e){}resize();sLab()};
const GN_={auto:'Auto','2':'Hoch','1':'Mittel','0':'Sparsam'},gLab=()=>setT('gfx','Grafik: '+GN_[gfxSet]);gLab();
$('gfx').onclick=()=>{const k=['auto','2','1','0'];gfxSet=k[(k.indexOf(gfxSet)+1)%4];Q=gfxSet==='auto'?(touch?1:2):+gfxSet;feinK=feinMax=1;fc=0;slow=.016;try{localStorage.setItem(GK,gfxSet)}catch(e){}resize();gLab()};
// Vollbild; wo der Browser es nicht kann (iPhone), bleiben die Tasten weg
const vbAn=()=>document.fullscreenElement||document.webkitFullscreenElement,vbLab=()=>{const an=!!vbAn(),t=an?'Vollbild beenden':'Vollbild';setT('vb2',t);document.querySelectorAll('[data-vb]').forEach(b=>{b.setAttribute('aria-label',t);b.title=t;b.querySelector('path').setAttribute('d',an?'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5':'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5')})};
if(document.fullscreenEnabled||document.webkitFullscreenEnabled){
  // Tastensperre: Im Vollbild bekommt das Spiel auch Strg + W und Esc, verlassen mit langem Esc. Chrome und Edge über navigator.keyboard, Firefox und Safari über keyboardLock
  const SPERR=['Escape','ControlLeft','ControlRight',...Object.keys(KM),...'WASDJKMNRT'].map(k=>k.length>1?k:'Key'+k).concat([...'0123456789'].map(k=>'Digit'+k));
  const um=async()=>{const d=document,e=d.documentElement;try{await(vbAn()?(d.exitFullscreen||d.webkitExitFullscreen).call(d):e.requestFullscreen?e.requestFullscreen({navigationUI:'hide',keyboardLock:'browser'}).then(()=>navigator.keyboard?.lock?.(SPERR)):e.webkitRequestFullscreen())}catch(x){}};
  for(const i of['vb0','vb1','vb2']){$(i).hidden=false;$(i).onclick=e=>{e.currentTarget.blur();um()}}
  for(const t of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(t,vbLab);vbLab();
}
// Link zur eigenen Welt teilen
$('frnd').onclick=async()=>{const url=KO_().link(),b=$('frnd');try{if(navigator.share&&touch){await navigator.share({title:'Klapskolonie',text:'Komm aufs Eis!',url});return}}catch(e){if(e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(url);b.textContent='Link kopiert';setTimeout(()=>b.textContent='Freunde holen',2200)}catch(e){prompt('Link für deine Freunde',url)}};
$('rwahl').onclick=()=>{ZUR.weg=1;save();location.href='/'};
$('nver').onclick=()=>{ZUR.weg=1;save();location.reload()};
if(KO_())KO_().beiNeu=()=>toast('Neue Version da. Im Menü kannst du sie laden.');
$('wchs').onclick=()=>{save();KO_().geh(KO_().frei)};
// Spielstand als Text mitnehmen, etwa von Claude auf den eigenen Server
const zip_=async(b,m)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(m)).arrayBuffer());
async function codeAus(){const r=new TextEncoder().encode(JSON.stringify(S));let v='KK0.',b=r;if(window.CompressionStream){v='KK1.';b=await zip_(r,new CompressionStream('deflate-raw'))}let s='';for(const c of b)s+=String.fromCharCode(c);return v+btoa(s)}
async function codeEin(t){t=t.replace(/\s+/g,'');const v=t.slice(0,4);if(v!=='KK1.'&&v!=='KK0.'||t.length>2e5)return null;let b=Uint8Array.from(atob(t.slice(4)),c=>c.charCodeAt(0));if(v==='KK1.')b=await zip_(b,new DecompressionStream('deflate-raw'));const o=JSON.parse(new TextDecoder().decode(b));return o&&o.v===1&&typeof o.name==='string'&&Number.isFinite(o.lvl)&&o.lvl>=1&&o.sk&&typeof o.sk==='object'&&o.s&&typeof o.s==='object'?o:null}
$('mitn').onclick=async()=>{const t=await codeAus(),c=$('code');$('cbox').hidden=false;$('cok').hidden=true;c.readOnly=true;c.value=t;let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(e){c.focus();c.select()}setT('cinf',ok?'Kopiert. Am neuen Ort bei «Einsetzen» einfügen.':'Text kopieren und am neuen Ort bei «Einsetzen» einfügen.')};
$('eins').onclick=()=>{const c=$('code');$('cbox').hidden=false;$('cok').hidden=false;c.readOnly=false;c.value='';c.focus();setT('cinf','Hier einfügen. Der jetzige Pinguin wird ersetzt.')};
$('cok').onclick=async()=>{let o=null;try{o=await codeEin($('code').value)}catch(e){}if(!o||!adopt(o)){setT('cinf','Dieser Text ist kein vollständiger Spielstand.');return}
  setT('cinf','Willkommen, '+S.name+'!');save();for(let i=0;i<20&&busy;i++)await new Promise(r=>setTimeout(r,150));play=false;ZUR.weg=1;location.reload()};
$('home').onclick=()=>{$('menu').hidden=true;quit();fade(()=>beach(1))};
$('rst').onclick=()=>{if($('rsx').hidden){$('rsx').hidden=false;return}const n=S.name,c=S.color,a=S.art;S=fresh();S.name=n;S.color=c;S.art=a;quit();rebuildMine();save();$('menu').hidden=true;hatch()};

// ───────── Speichern ─────────
let store=null,busy=false;
function save(){dirty=false;const j=JSON.stringify(S);kontoMerk(j);try{localStorage.setItem(KEY,j)}catch(e){}if(store&&!busy){busy=true;S.at=Date.now();store.set(JSON.parse(JSON.stringify(S))).catch(()=>{}).finally(()=>busy=false)}}
addEventListener('pagehide',()=>{if(play)save();kontoSend(true)});document.addEventListener('visibilitychange',()=>{if(document.hidden){if(play)save();kontoSend(true)}});

// ───────── Schlüpfen und Start ─────────
const shell=mesh(EGGG,SHINY);shell.visible=false;scene.add(shell);let hatT=0;const hat0=()=>hatT;
function hatch(){const a=1.9,q=coast(a)-13;P.x=cos(a)*q;P.z=sin(a)*q;P.y=H(P.x,P.z);P.mode=0;P.vx=P.vy=P.vz=0;P.yaw=atan2(P.x,P.z);camYaw=P.yaw+PI;camInit=false;hatT=2.4;shell.visible=true;shell.scale.setScalar(.62);shell.position.set(P.x,P.y+.55,P.z)}
function hatchTick(dt){
  if(hatT<=0)return;const o=hatT;hatT-=dt;const k=2.4-hatT;shell.rotation.z=sin(k*24)*.17*min(1,k)*((k%.7)<.4?1:.2);if(floor(o/.7)!==floor(hatT/.7)){SFX.stone();puff(P.x,P.y+1,P.z,4,1.5,2)}
  if(hatT<=0){shell.visible=false;puff(P.x,P.y+.6,P.z,40,4,6);SFX.squawk();0}
}
$('cols').innerHTML=COLS.map((c,i)=>`<button data-c="${c}" style="background:${c}" aria-label="Schalfarbe ${i+1}"></button>`).join('');
const setArt=d=>{S.art=(S.art+d+ART.length)%ART.length;heroT=now+.12;audioOn();SFX.stone();drawCols()};$('a0').onclick=()=>setArt(-1);$('a1').onclick=()=>setArt(1);
const drawCols=()=>{setT('an',ART[S.art|0]);document.querySelectorAll('#cols button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===S.color))};
$('cols').onclick=e=>{const c=e.target.dataset.c;if(c){S.color=c;drawCols()}};
const NAMES=['Pingo','Flocke','Schnabelina','Watschel','Frosti','Plumps','Tollpatsch','Kiesel'];
// ───────── Raumwahl: beitreten, eigener Raum oder allein ─────────
let solo=false,rList=null,rWahl='',rMax=0,rAuto=0,rHtml='',rHin=false;
try{solo=!KO_()?.einladung&&localStorage.getItem('kk-allein')==='1'}catch(e){}
const rPriv=w=>!!w&&w.split('-').length===3; // privat: der dritte Teil ist der Schlüssel, er steht nur im Link
const rName=w=>w.split('-').slice(0,2).map(t=>t[0].toUpperCase()+t.slice(1)).join(' ');
// Ohne eigene Wahl: Einladung, letzter Raum, vollster Raum mit Platz, sonst ein neuer. '' überlässt es dem Server
function rZiel(){
  const K=KO_(),l=rList||[],ok=w=>l.some(r=>r.w===w&&r.n<rMax);
  if(rWahl==='neu'||rWahl==='privat'||rWahl&&(rWahl===K.einladung||rPriv(rWahl)||ok(rWahl)))return rWahl;
  if(K.einladung)return K.einladung;if(rPriv(K.zuletzt))return K.zuletzt;if(!rList)return'';if(ok(K.zuletzt))return K.zuletzt;
  return l.find(r=>r.n<rAuto)?.w||'neu';
}
function drawRooms(){
  $('wm').setAttribute('aria-pressed',!solo);$('wa').setAttribute('aria-pressed',solo);
  const K=KO_(),box=$('rl');box.hidden=solo||!K;if(box.hidden)return;
  const z=rZiel(),l=(rList||[]).slice(),e=K.einladung,row=(w,n,t,off)=>`<button data-w="${w}" aria-pressed="${w===z}"${off?' disabled':''}><b>${n}</b><span>${t}</span></button>`;
  if(rPriv(K.zuletzt)&&K.zuletzt!==e)l.unshift({w:K.zuletzt,n:0});
  if(e){const i=l.findIndex(r=>r.w===e);l.unshift(i<0?{w:e,n:0}:l.splice(i,1)[0])}
  const h=l.map(r=>row(r.w,rName(r.w),r.w===e&&!r.n?'Einladung':rPriv(r.w)?'Privat':r.n+' von '+rMax,r.n>=rMax&&r.w!==e)).join('')+(rList?row('neu','Neuer Raum',l.length?'':'Noch niemand da')+row('privat','Privater Raum','Nur per Link'):'<p>Räume werden gesucht …</p>');
  if(h===rHtml)return;rHtml=h;const f=box.contains(document.activeElement)&&document.activeElement.dataset.w,y=box.scrollTop;box.innerHTML=h;box.scrollTop=y;if(f)box.querySelector(`[data-w="${f}"]`)?.focus({preventScroll:true});
}
async function roomTick(){
  const K=KO_();if(play||!K)return;
  if(!document.hidden&&!solo)try{const d=await K.raeume();rList=d.raeume;rMax=d.max;rAuto=d.auto}catch(e){rList=null}
  if(play)return;drawRooms();setTimeout(roomTick,3000);
}
$('rl').onclick=e=>{const b=e.target.closest('button');if(b){rWahl=b.dataset.w;drawRooms()}};
const setSolo=v=>{solo=v;try{localStorage.setItem('kk-allein',v?'1':'0')}catch(e){}drawRooms()};
$('wm').onclick=()=>setSolo(false);$('wa').onclick=()=>setSolo(true);
function begin(quiet){
  if(play)return;bilder=0;NET.joinT=Date.now();if(solo){NET.room=null;NET.live=false;NET.me='me';NET.host=true}else{const z=KO_()&&rZiel();rHin=z==='privat';KO_()?.los(z)}
  audioOn();S.name=cleanN($('nm').value||S.name||pick(NAMES));play=true;zurSchutz();$('start').hidden=true;$('hud').hidden=false;document.activeElement?.blur?.();
  if(S.nest&&H(S.nest.x,S.nest.z)<.4){S.nest.x=NEST0[0]+3;S.nest.z=NEST0[1]+16}
  if(ortZurueck()){camYaw=P.yaw;camInit=false}else if(S.xp||S.lvl>1||S.nest){if(S.nest){P.x=S.nest.x+1.9;P.z=S.nest.z+1.9;P.y=H(P.x,P.z);P.yaw=atan2(-1,-1)}else beach();camYaw=P.yaw;camInit=false;}else hatch();
  rebuildMine();save();lauf();if(wGrundT){toast(wGrundT,1);wGrundT=''}feWeiter();
}
// Das erste Bild im Spiel dauert: vorher den Ladebildschirm zeichnen lassen
let bilder=0,gehtLos=false;
async function losGehts(){if(play||gehtLos||$('play').disabled)return;gehtLos=true;audioOn();fang();const L=window.LADE;if(L){L.zeig(35,'Ab aufs Eis …',0);await L.bild();L.zeig(95,'Ab aufs Eis …',5);await L.bild()}await weltVorab();begin();gehtLos=false}
$('play').onclick=losGehts;$('nm').addEventListener('keydown',e=>{if(e.key==='Enter')losGehts()});

// ───────── Hauptschleife ─────────
const HERO=(()=>{const a=atan2(SUNV.z,SUNV.x)+.12,q=coast(a)-9;return{x:cos(a)*q,z:sin(a)*q}})();let heroT=1.5;
let last=0,tH=0,tN=0,tS=0,slow=0,fc=0;
function step(dt){
  now+=dt;readKeys();netTick();shipMove(dt);floeTick(dt);
  if(play){
    if(hatT>0)hatchTick(dt);else{player(dt);zeSitz();collect();buildTick();ctxTick(dt)}
    if(NET.host)hostTick(dt);
    const key=stage()+S.color+S.art+'|'+(S.wear|0)+(S.ring|0);if(key!==avKey){avKey=key;avatar&&avatar.removeFromParent();avatar=dress(makePenguin(stage(),S.color,S.art|0),S.wear|0,S.ring);scene.add(avatar)}
    avatar.visible=hatT<=0;avatar.position.set(P.x,P.y,P.z);avatar.rotation.set(0,P.yaw,P.kz>now?PI:avatar.rotation.z*exp(-dt*9),'YXZ');if(avatar.rotation.z>.02&&!kopfO(P.mode))avatar.position.y+=.55*scl()*(P.gr||1)*(1-cos(avatar.rotation.z));atForm(avatar,atPack());posePenguin(avatar,P.mode,P.sp,P.pitch,P.roll,dt,now);avatar.u.s.visible=S.fi>0;if(hatT<=0){if(P.mode!==6)blob(P.x,P.y,P.z,.6*scl()*min(1,P.gr||1));avatar.u.wig=P.wg||0;trail(P,P.x,P.y,P.z,P.yaw,P.mode,P.sp,scl()*min(1,P.gr||1))}
    if(P.safe>now&&P.mode!==4&&P.mode!==6)avatar.visible=avatar.visible&&(now*9%1)>.25;
    if(hatT<=0)bodyTick(dt);nestTick(dt);camera(dt);
  }else{ // Titelbild: dein Pinguin vor dem Sonnenuntergang
    if(NET.host)hostTick(dt);const a=HERO,k=S.color+stage()+S.art+'|'+(S.wear|0)+(S.ring|0);if(k!==avKey){avKey=k;avatar&&avatar.removeFromParent();avatar=dress(makePenguin(stage(),S.color,S.art|0),S.wear|0,S.ring);scene.add(avatar)}
    P.x=a.x;P.z=a.z;P.y=H(a.x,a.z);P.sp=0;const tall=cam.aspect<.8,s=scl(),y=atan2(SUNV.x,SUNV.z)+.5+sin(now*.17)*.09,D=(tall?4.7:4.2)*(.45+.55*s);
    avatar.position.set(P.x,P.y,P.z);avatar.rotation.y=y+PI-.35+sin(now*.5)*.12;if(now>heroT){heroT=now+4.5;avatar.u.slap=.3}atForm(avatar,atPack());posePenguin(avatar,0,0,0,0,dt,now);blob(P.x,P.y,P.z,.6*s);
    const sx=tall?0:innerHeight<560?-.12*s:-1.5*s,rx=-cos(y),rz=sin(y);cam.fov=tall?50:44;cam.updateProjectionMatrix();cam.position.set(P.x-sin(y)*D+rx*sx,P.y+.62*s+.28,P.z-cos(y)*D+rz*sx);cam.lookAt(P.x+rx*sx,P.y+(tall?.12:.75)*s+.14,P.z+rz*sx);
  }
  syncRemotes(dt);zsTick(dt);drawNpcs(dt);raceTick(dt);drawFactory(dt);drawStation(dt);drawSkillsW(dt);annexTick(dt);drawShip(dt);atlTick(dt);bergTick(dt);strTick(dt);landTick(dt);ruckTick(dt);hungerTick(dt);attrTick(dt);spurTick(dt);alpTick(dt);grubeTick(dt);flugTick(dt);fernTick(dt);sTick(dt);nTick(dt);uTick(dt);weltTick(dt);heliTick(dt);findTick();klangTick(dt);drawItems(dt);fishTick(dt);fxTick(dt,now);decalTick(dt);ambience(dt);
  I.jp=I.dp=I.ap=0;
  if(play&&now>tH){tH=now+.12;discover();xmasHud();hud();drawMap();bkTick();if(!$('menu').hidden)drawMenu()}
  if(play&&now>tN){tN=now+.075;const o=NET.out;
    o.j=NET.joinT;const lp=P.ab?toL(P.x,P.z):[P.x,P.z];o.p=[r2(lp[0]),r2(P.y),r2(lp[1]),r2((P.ab?P.yaw-SH.yaw:P.yaw)%TAU),r2(P.pitch),r2(P.roll),hatT>0?0:P.mode,r2(P.sp),P.slaps,friend()?2:P.safe>now||race&&race.on?1:0,S.fi>0?1:0,floor(Date.now()/1000)%1000,P.pk>now||hatT>0?1:0,P.wg>now?1:0,P.ab?1:0,r2(camYaw%TAU),P.huN|0,abs((P.gr||1)-1)>.02?r2(P.gr):0,atPack()];o.at=atlPack();o.hl=P.mode===13?[r2(I.x),r2(I.y)]:null;
    o.m=[S.name,S.color,stage(),S.lvl,S.fam,S.wear|0,S.ring?1:0,rk('promi'),rk('schleich'),rk('ausflug')?1:0,S.art|0,P.kd||0,P.mode===0?S.gk|0:0,P.es.length,P.es.length?P.es.at(-1):0,S.s.slal||0,P.mode===20?P.pb+1:P.mode===18?100+P.gc*10+(P.gsl|0):0,...strM()];o.st=strPack();o.lz=P.zw|0;o.al=alpPack();o.fl=flPack();o.gs=sPack();o.um=uPack();o.av=vPack();o.ru=ruPack();o.vb=vbPack();o.zs=zsPack();o.wt=fernW(P.x)&&fernO(P.x)?.netz?.()||null;o.sb=P.sb||P.tl?[...(P.sb||[0,0,0]).slice(0,3),...(P.tl?[P.tl.x,P.tl.z,P.tl.c,P.tl.w]:[])]:null;o.bk=bergPack();o.pi=piPack();o.ci=cityPack();o.hk=heliPack();o.dr=P.mode===10&&P.dr&&!P.dr.sub?[r2(P.dr.x),r2(P.dr.y),r2(P.dr.z),r2(P.dr.yaw%TAU)]:null;o.ns=S.nest?nArr():null;o.sl=S.slides;o.rc=race&&race.on?[race.id,race.g,race.end?r2(race.end):0]:null;
    if(NET.host){o.n=packN();o.nn=nNest;o.sh=[r2(SH.x),r2(SH.z),Math.round((SH.yaw%TAU)*1e4)/1e4,r2(SH.v),round(max(0,SH.hold)),round(SH.steam),SH.i]}else{o.n=null;o.nn=null;o.sh=null}flush()}
  if(play){ortTick();if(now>tS){tS=now+12;if(dirty||S.nest||S.ort)save()}}
}
function frame(t){
  requestAnimationFrame(frame);let dt=(t-last)/1000||.016;if(dt>3){NET.joinT=Date.now()}last=t;
  feinTick(dt);steuerTick(min(dt,.1));
  dt=min(dt,.1);const n=dt>.034?2:1;sicher(()=>{for(let i=0;i<n;i++)step(dt/n)});if(!sicher(()=>{if(!himTick(dt))drawFrame()})){schlankEnde();scene.matrixWorldAutoUpdate=true;ren.autoClear=true}sicher(afterDraw);raeumen();
  if(bilder<2&&!gehtLos)window.LADE?.zeig(97+bilder,'Gleich geht es los …');
  if(bilder<3&&++bilder===3&&!gehtLos){window.LADE?.weg();if(shRest.length)setTimeout(vorbereitenRest,500)}
}
// ───────── Verbindung ─────────
function KO_(){return window.KOLONIE}
function netTxt(){const K=KO_();if(!play&&PAD.da)return'Controller erkannt';if(solo)return play?'Du spielst allein':'';if(K){if(!play)return'';if(K.frei)return'In '+rName(K.frei)+' ist ein Platz frei';const n=NET.live?NET.room.peers().length:0;
    if(!n)return K.grund==='voll'?'Gerade ist alles voll. Du spielst solange allein.':K.grund==='anderswo'?'Du spielst schon in einem anderen Fenster':'Verbinde …';
    return(K.will?rName(K.will)+' ist voll, du rückst nach · ':'')+rName(K.welt)+(rPriv(K.welt)?' (privat)':'')+' · '+(n>1?n+' auf dem Eis':'Noch allein auf dem Eis')}
  if(!NET.room)return NET.why==='null'?'Einzelspieler · kein Zugang zum Raum':NET.why?'Einzelspieler · '+NET.why:'Einzelspieler';
  if(!NET.live)return'Verbinde …';const n=NET.room.peers().filter(p=>!p.sameTab&&p.kind==='viewer').length,k=peers().length;return(n?'Verbunden · '+(n+1)+' im Raum'+(k<n?', '+k+' davon im Spiel':''):'Verbunden · nur du im Raum')+(NET.err?' · '+NET.err:'')}
function status(){setT('net0',netTxt())}
async function connect(){
  const C=window.claude;if(!C?.use){status();return}
  C.use('room').then(r=>{if(solo&&play)return;if(!r){NET.why='null';status();return}NET.room=r;const off=e=>{NET.why=e&&e.code==='not_granted'?'kein Zugang zum Raum':e&&e.code||'getrennt';NET.live=false;NET.room=null;NET.me='me';NET.host=true;status()};
    r.onConnection(c=>{NET.live=c;status();if(c&&rHin&&rPriv(KO_()?.welt)){rHin=false;toast('Privater Raum. Den Link gibt es im Menü bei «Freunde holen».')}},off);r.onPeers(()=>{if(!play)status()},off)}).catch(status);
  try{const u=await C.use('user'),db=u&&await C.use('db'),id=u&&await u.id();if(db&&id){const d=db.doc('data/users/'+id+'/klapskolonie'),s=await d.get();
    if(s.exists){const o=JSON.parse(JSON.stringify(s.data()));const pw=x=>x.lvl*1e4+x.xp;if(!play&&(pw(o)>pw(S)||pw(o)===pw(S)&&(o.at||0)>=(S.at||0))&&adopt(o)){$('nm').value=S.name;drawCols();setT('play','Weiterspielen')}}
    store=d}}catch(e){}
}
function start(d){
  if(d?.s&&adopt(d.s));packen();$('nm').value=S.name;drawCols();$('play').disabled=false;setT('play',S.xp||S.lvl>1?'Weiterspielen':'Schlüpfen');window.LADE?.zeig(86,'Farben werden gemischt …');(window.LADE?.bild()||Promise.resolve()).then(()=>vorbereiten(k=>window.LADE?.zeig(86+k*10,'Farben werden gemischt …'))).then(()=>requestAnimationFrame(frame));connect();drawRooms();if(d?.on||KO_()?.sofort){if(S.ort&&fernW(S.ort[0])){gehtLos=true;weltVorab().finally(()=>{begin(true);gehtLos=false})}else begin(true)}else roomTick();
}
await kontoStart();
const hot=window.claude?.hot;hot?.snapshot?.(()=>({s:S,on:play}));hot?.ready?hot.ready(start):start(hot?.data);
if(window.__test)Object.defineProperties(window.__test,Object.getOwnPropertyDescriptors({ziehAn,xhMein,XBK,XFE_:XFE,xfOrt,XCZ,xcFl,XDW,XD,xeKo,xaPaar,xbAg,xhZiel,XJG,XFP,XGO,xjTor,XKH,XIP,aCollide,FZU,LORG,ENTP,SWG,UGL,uGl,KO_S,RU,RK,ruKoerper,ZS,ZSA,ZSX,ZGO,ZSQ,crash,remotes,ZSD,ZSN,ZEN,ZEQ,zsPack,zsLeute,y5Ort,Y5K,y4Ort,Y4,YDG,YDM,YA,yaPhase,YE,Y8W,y8Pkt,YB,ycSeite,y5Wer,y6Rollen,ZE,ZET,ZEE,ZBL,ZBP,ZVK,ZKA,ZKB,ZVG,ZSF,ZMV,ZTI,zsD,zsT,zsRein,zsRaus,zsGong,zsFall,zeU,zeEi,zkPlatz,zkWinkel,zkRunde,zvGes,doSlap,press,act_:act,ctx_:()=>context(),attr,atFrei,magen,openAttr,attrAlt,atPack,hitMe,eat,stage,openSkills,BKG,BKE,BKN,DISC,bkDa,bkEnde,bkZiel,bkWeg,bkSeiten,bkGeh,bkKlaps,openBuch,get bkS(){return bkS},P,S_:()=>S,toast_:toast,befr:()=>befreien(),grSch:step,grBild:()=>{drawFrame();afterDraw()},grBlick:(y,p)=>{camYaw=y;if(p!==undefined)camPit=p;camInit=false},grKam:cam,grHim:himTick,landC:()=>landCtx(),aNear,kurve_:()=>P.le?adiff(sAt(P.le,P.ls+3)[3],sAt(P.le,P.ls)[3])/3:0,inS,inN,nWas,nWh,NW,NRM,NPU,NMO,NLA,NGAT,NHE,NKR,NPI,DIRM,mZ_:()=>mZiel(),GNUL,GROH,gVor,sFrei,inS_:inO,SRB,DRAP,geiS,sPack,SPFb:()=>SPF.map(o=>o.bis||0),remotes_:()=>remotes,NET_:NET,sBod,sDek,SEDt,SPF,SWE,SSTR,SLU,sKafig:SKAF,sSepp:SEPU,SKARI,SDOR,sOrt,gps:()=>({x:P.x-SX,z:P.z-SZ}),S_BA:SBA,GFZ,GBD,GUHR,GKIS,GBU,GNUL,GKAN,GML_:GML,GML,SPO,EVG,grEv,HAN:GFZ[0],RMP,rmpAt,bdAt,BDL,MKA,mGo,mN,mF_,SEPP,grCtx,slapGr,HGr,gFl,gruR,inGr,gPol,BRK,kipAt,hanAt,setCk:v=>{ckO=v-now},get now(){return now},FERN,finLos,LUE,KRA_,ROBO,ALLI,FIN,RADL,P_ORT,fernZ,vCtx2,ANZP,VE,VL,VBO,KONL,VZI,KEK,VHD,VKA,QUI,TEA,TE_,RIV,FIRE,VPAD,GRP,GRG,VG,WOLK,VX,VY,VZ,inV,vCtx,vStart,ziele,deckel,vGo,vF,vN,bossLos,bossHit,evS:(...a)=>act(...a),ck:()=>ck(),cuhr:()=>cU,cuVer:d=>{cU+=d},copSicht:()=>COPV.filter(v=>v.g.visible).length,bossSicht:()=>BOSG.visible,CN,CW,CAR,COPS,BOS,CKA,CY,CTA,ZAH,WERK,DONP,SKA,FLIPO,PEDK,BALF,WURF_,PRZ,PRY,SK,CRE,RAD,cStart,donRede,cityCtx,stern_,erwischt,SPRu:SPR,weiter_:()=>weiter(),get cm(){return CM},doSlap,WT,WUF,MELpi,LEU,SKF_:SKF,PB_:PB,pbCtx,pbWurf,zoneAn,HBg,BGX_:BGX,BGZ_:BGZ,kochen,ev:(e,b)=>onEvent(e,b),get uhr(){return now},imEss,GST,KOK,PIK,PALM,GRIL,WETT,imCtx,strCtx,GRpi,schritt,SCHR,FINA,KIN,FILM,shWeiter,shStart,get miT(){return miT},get spT(){return spT},MIs,KB_,mY,imK,shSlap,kinoSlap,shRing,imKi,I,EV,KUGN,GR,Y2,GPL,ZON,evAn,evOrt,pbLeu,pHau,leer_,reak,get gp(){return gp},HINT_:0,ava:()=>avatar,UG,cam,ZGL:ZGC,UL,KLO,SMU,KOH,UKA,uGo,uN,uF_,uC,uZiel,uCtx,slapU,U_,UX,UZ,UY,UH,UGL,uGl,ULU,uLuck,NUL,KUGL,UAKT,UKNO,UKAM,ZGC,SMO,HAUF,PROP,UBAU,breakProp,inU,uJagd,uSchreib,smParry,uHaft,FC,uMap,slapAlp,GEI,MUR_A,ZUEG,SW,GEIER,RIE,AKA,GROS,alGo,alN,alF,alZiel,zugAt,HAl,ALZ,GFELS,HORST,FSEE,RING,RIES,RODX,ECHOP,MURB,alpCtx,alpMap,LOKF,GUTL,gain,LF,LFO,LFX,LFZ,TOU,TOW,HOG,flaOk,touKlau,touN,ck,vonBord,RU,ruPut,ruTake,ruCnt,ruRaus,ruKoerper,ruRein,ruCtx,ruAuf,LOOT,WZO,SEIL,graben,grabOk,saug,kippen,ruWirf,ruGib,LEU_S,HAUS,DING,PIN,KUE,ZW,TRA,LKA,KO_S,KREW,TW_K,hsW,hsL,WAT,KT,LAG,LAF,ZEL,landZiel,laN,laF_S,DTU,HI,lkap,STF,BP,BE,KU,GB,PO,treff,folgeW,slapHit,LBT,kurSt:()=>KUR,ring:()=>ringS(),GD,TUX,TAF,JS,WBAL,VBN,VO,HAIA,FEST,KAP,PASO,PASQ,SBU,MUL,KRB,MOE,moA,SPR,FLAO,FLPO,FLAM,HS,zU,wvAt,wvH,wvB,wvBr,WVT,WVC,WVZ,WVD,inL,inWorld,strCtx,context,rede,weiter,kapitel,kaN,kaF,pasRede,enterWater,beach,strUfer,hitMe,PRY,PRZ,STR,LIEG,rk,plyr,sandWig,vbHit,fahnd,gesucht,nimmGl,LXR,LZE,doSlap,explore,drawMap,HL,SKF,BMB,heliCtx,hGr,kennt,SK,toW,findTick,SFX,sfxAt,klang,klangTick,audioOn,get AC(){return AC},set AC(v){AC=v;for(const k in klang)delete klang[k]},LEU,GEH,STH,PST,GUT,RLS,KICK,FOO,GST,KO,PB,EP,LAW,YT,TRE,SLG,SL0,SL1,SKF,RCK,KAN,gCab,gutAt,HBg,bw,rw,gl,ck,bergCtx,mountG,offG,GTT,gLine,GL,fackel,get ckO(){return ckO},set ckO(v){ckO=v},get schl(){return schl},get sl(){return sl},mkP:(d,s,c,w,r)=>dress(makePenguin(s,c,d),w|0,r),posePenguin,setSt(v){STY=v;resize();sLab()},AT,AX,AZ,CH,APL,ASOL,stream,CUR,VENT,PLN,CLAM,VAS,GUA,ARM,KR,KPIT,KNG,MZ,mzW,mzC,MZP,BELLP,bSeq,horses,RGS,HRT,APOS,JEL,BUB,wal,dry,aIn,aFloor,HA,atR,shO,UPG,ATG,FOUNT,aP,setA,get rgI(){return rgI},get chL(){return chLoaded},get atK(){return atK},ITM,FLP,fish,drawFrame,afterDraw,SK,shoot,sb,DPOS,openSkills,get album(){return album},RES,RS,pRad,RP0,rBroken,inLab,PROP,HELP,SH,CREW,SNO,SB,FLO,SPTS,STOPS,toL,toW,sgl,sBroken,SP0,FC,FB,PLAT,RAMP,gl,way,deer,LV,inB,giftsW,orca,nBroken,get av(){return avatar},setQ(v){Q=v;gfxSet=''+v;resize()},P,I,NET,NPC,remotes,step,ren,scene,cam,H,GA,get S(){return S},set S(v){S=v},fixedS,buildSlide,act,nNest,begin,get race(){return race},startRide,allSlides,gain,rebuildMine,camera,coast,setCam(a,b){camYaw=a;camPit=b;dragT=1e9;camInit=false},get FLU(){return FLU},KAB,weltUfer,KP_,KFR,FEF,FEL,FEJ,feEin,feAnk,feNot,feHeim,feLad,feTur,feZ,passAuf,passStempel,jkGo,jkK,jkN,jkF,JKA,verpasst,wachs,beatRede:()=>beatRede(),get APE(){return APE},flEin,flGo,flPh,FLT,bandAuf,FKGP,FMO,FFMO,BEAT,FK2,FREI,F13,FWE,flCtx,HFl,inFl,LTP:()=>[FLt,FLk],ck,freeze(){requestAnimationFrame=()=>0},save,get WELT(){return WELT},weltLaden,weltWeg,WSTAT,SHARED,ASOL,AGR,water,KENNUNG,setQ_:()=>Q,context,frame,get now_(){return now}}));
