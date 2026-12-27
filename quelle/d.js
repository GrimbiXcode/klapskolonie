// ───────── Spieler ─────────
const P={x:NEST0[0],y:3.2,z:NEST0[1]+20,vx:0,vy:0,vz:0,yaw:PI,pitch:0,roll:0,mode:0,sp:0,flatT:0,safe:0,air:0,slapCd:0,dash:0,airT:0,ride:null,rs:0,rv:0,rx:0,cold:0,slaps:0,stun:0,tp:0,tr:0,launch:false,squash:0};
let play=false,now=0,camYaw=PI,camPit=.3,camD=6.5,dragT=-9,build=null,race=null,avatar=null,avKey='';
const I={x:0,y:0,jump:0,dive:0,act:0,jp:0,dp:0,sp:0};
const toastBox=$('toasts');
// Kurze grosse Meldungen knallen einzeln über den Pinguin, alles andere klebt als Zettel oben. Lange Texte bleiben länger stehen
const GRQ=[];let grAn=0;
function grossZeig(){const t=GRQ.shift();if(t===undefined){grAn=0;return}grAn=1;const d=document.createElement('div'),z=max(2400,1100+t.length*50);d.textContent=t;d.className=t.length>22?'l':t.length>12?'m':'';d.style.animationDuration=z+'ms';$('gross').replaceChildren(d);setTimeout(()=>d.remove(),z);setTimeout(grossZeig,1000)}
function toast(t,big){t=String(t);if(ZSF.t)t=t.toUpperCase();if(big&&t.length<=40){if(GRQ.at(-1)!==t)GRQ.push(t);if(GRQ.length>3)GRQ.shift();if(!grAn)grossZeig();return}
  for(const o of[...toastBox.children])if(o.textContent===t)o.remove();const d=document.createElement('div'),z=clamp(2000+t.length*60,3400,7500);d.textContent=t;if(big)d.className='t';d.style.animationDuration=z+'ms';toastBox.append(d);while(toastBox.children.length>(innerHeight<700?2:3))toastBox.firstChild.remove();setTimeout(()=>d.remove(),z)}
function fade(fn){$('fade').style.background='';$('fade').style.opacity=1;setTimeout(()=>{fn();$('fade').style.opacity=0},380)}
function gain(n){S.spu[2]+=n;
  S.xp+=n;while(S.xp>=need(S.lvl)){S.xp-=need(S.lvl);S.lvl++;S.pts++;SFX.up();toast('Stufe '+S.lvl+'!',1);if(S.lvl===2)toast(touch?'Ein Attributspunkt! Tipp auf den Stern.':'Ein Attributspunkt! Messblatt: Taste L.');
    if(S.lvl===3)0;if(S.lvl===5)0;puff(P.x,P.y+1,P.z,24,4,5)}
  dirty=true;
}
let dirty=false;
// Schweizer Tausender
const fmt=n=>round(n).toString().replace(/\B(?=(\d{3})+$)/g,'’');

// ───────── Sammelbares: Plätze sind aus Nummer + Generation berechnet ─────────
const PEB=46,BFI=8,ITM=[],pebM=IM(PEBG,PEB+30),bfM=IM(FISHG,BFI,SHINY);
function placeItem(i){
  const it=ITM[i],r=rng(i*977+it.g*131+5);let x=0,z=0;
  for(let k=0;k<60;k++){const a=r()*TAU,q=coast(a)-1-r()*(i<PEB?15:7);x=cos(a)*q;z=sin(a)*q;const h=H(x,z);if(i<PEB?h>.15&&h<2.6:h>.2&&h<1.3)break}
  it.x=x;it.z=z;it.y=H(x,z);it.t=0;it.d=1;
}
for(let i=0;i<PEB+BFI;i++){ITM.push({g:0});placeItem(i);pebM.count=PEB+30}
const drops=new Map();
const FLP=[];
function takeItem(i,by){const it=ITM[i];if(i<PEB&&FLP.length<12&&by)FLP.push({x:it.x,y:it.y,z:it.z,t:0,c:i%5,o:by===NET.me?P:remotes.get(by)});it.g=(it.g+1)%9999;it.t=now+(i<PEB?40:30);it.d=1}
function drawItems(dt=0){
  ITM.forEach((it,i)=>{
    if(it.t&&now>=it.t)placeItem(i);const pb=i<PEB,m=pb?pebM:bfM,k=pb?i:i-PEB;
    if(it.d||!pb){if(it.t)hideI(m,k);else{D.position.set(it.x,it.y+(pb?.1:.12+abs(sin(now*6+i))*.12),it.z);D.rotation.set(0,i*2+(pb?0:sin(now*9+i)*.4),pb?0:PI/2);D.scale.setScalar(pb?1.2:1.5);D.updateMatrix();m.setMatrixAt(k,D.matrix)}m.setColorAt(k,pb?PCOL[i%5]:col('#9fd0ee'));it.d=0;m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}
  });
  let k=PEB;for(const[id,d]of drops){if(now>d.t){drops.delete(id);continue}if(k<PEB+30){D.position.set(d.x,max(H(d.x,d.z),-.1)+.15,d.z);D.rotation.set(0,k,0);D.scale.setScalar(1.35);D.updateMatrix();pebM.setMatrixAt(k,D.matrix);pebM.setColorAt(k++,PCOL[k%5])}}
  for(let i=FLP.length;i--;){const f=FLP[i];f.t+=dt*2.6;if(f.t>=1||!f.o){FLP.splice(i,1);continue}if(k>=PEB+30)continue;const u=f.t*f.t*(3-2*f.t);D.position.set(lerp(f.x,f.o.x,u),lerp(f.y+.1,f.o.y+.75,u)+sin(f.t*PI)*1.1,lerp(f.z,f.o.z,u));D.rotation.set(f.t*7,f.c,0);D.scale.setScalar(1.2*(1-u*.75));D.updateMatrix();pebM.setMatrixAt(k,D.matrix);pebM.setColorAt(k++,PCOL[f.c]);pebM.instanceColor.needsUpdate=true}
  for(;k<PEB+30;k++){hideI(pebM,k)}pebM.instanceMatrix.needsUpdate=true;
}
let fullT=0;const pulse=(i,c='pl')=>{const b=$(i),e=b.parentNode;b.at=now;e.classList.remove('vl','pl');e.offsetWidth;e.classList.add(c)};
function collect(){
  if(S.st>=capSt()&&now>fullT)for(let i=0;i<PEB;i++){const it=ITM[i];if(!it.t&&abs(it.x-P.x)<1&&abs(it.z-P.z)<1&&abs(it.y-P.y)<1.2){fullT=now+2;pulse('hs','vl');break}}
  if(P.mode===2||P.mode>5)return;
  if(S.st<capSt()){
    for(let i=0;i<PEB;i++){const it=ITM[i];if(!it.t&&abs(it.x-P.x)<1&&abs(it.z-P.z)<1&&abs(it.y-P.y)<1.2){act('take',i);S.st++;pulse('hs');inc('peb');gain(6);SFX.stone();break}}
    for(const[id,d]of drops)if(d.w<now&&hypot(d.x-P.x,d.z-P.z)<1.1){act('tdrop',id);S.st++;pulse('hs');gain(3);SFX.stone();break}
  }else if(ITM.some((it,i)=>i<PEB&&!it.t&&hypot(it.x-P.x,it.z-P.z)<.9)&&now>(P.fullT||0)){P.fullT=now+9;SFX.no()}
  if(S.fi<capFi())for(let i=PEB;i<PEB+BFI;i++){const it=ITM[i];if(!it.t&&hypot(it.x-P.x,it.z-P.z)<1.1){act('take',i);S.fi++;pulse('hf');gain(8);SFX.fish();break}}
}
function eat(){if(P.mode===52){rSender();return}if(strEat()||bergEat())return;if(S.fi<1){if(!zbEss()&&!raub())SFX.no();return}S.fi--;S.en=min(magen(),S.en+35);inc('eat');SFX.eat();puff(P.x,P.y+1,P.z,6,1.5,2);dirty=true}

// ───────── Fische (lokal, jeder sieht seine eigenen) ─────────
const SCH=16,FPS=7,fish=[],fishM=only1(IM(FISHG,SCH*FPS,SHINY)),sch=[];fishM.castShadow=false;
for(let i=0;i<SCH;i++){sch.push({a:i/SCH*TAU,o:9+(i*3%4)*7,s:(i%2?1:-1)*(.012+.006*(i%3))});for(let j=0;j<FPS;j++){fish.push({s:i,j,x:0,y:-50,z:0,vx:0,vy:0,vz:0,t:0,n:1});fishM.setColorAt(i*FPS+j,col(['#ffb35c','#bfe9ff','#ff8d8d','#d9f27a'][i%4]))}}
// Wie weit draussen ein Schwarm auf diesem Winkel genug Wasser hat: nächste Stelle, die rundum tief ist
const FQN=240,fqT=new Map(),fqTief=(x,z)=>{for(const[a,b]of[[0,0],[4,0],[-4,0],[0,4],[0,-4]])if(H(x+a,z+b)>-1.7)return false;return true};
function fqR(o,n){const k=o*1000+n;let q=fqT.get(k);if(q===undefined){const a=n/FQN*TAU,q0=coast(a)+o;q=q0;for(let i=0;i<34;i++){const r=q0+(i%2?-1:1)*((i+1)>>1)*2.5;if(r>coast(a)+3&&fqTief(cos(a)*r,sin(a)*r)){q=r;break}}fqT.set(k,q)}return q}
const fischR=(a,o)=>{const u=((a/TAU%1)+1)%1*FQN,n=floor(u);return lerp(fqR(o,n%FQN),fqR(o,(n+1)%FQN),u-n)};
function fishTick(dt){
  const sb_=P.mode===10&&P.dr&&P.dr.sub,E=sb_?P.dr:P,near=P.mode===3||P.mode===6||sb_,rc_=P.mode===6?2.7:sb_?1.8:1.15,cty=E.z<-190;if(cty!==fishTick.c){fishTick.c=cty;fish.forEach(f=>f.n=1)}
  fish.forEach((f,i)=>{
    const s=sch[f.s],a=s.a+now*s.s,q=cty?0:fischR(a,s.o),h=H(cos(a)*q,sin(a)*q),r=1.2+f.j*.22;
    let tx=cos(a)*q+cos(now*.7+f.j*.9)*r*1.6,tz=sin(a)*q+sin(now*.7+f.j*.9)*r*1.6,ty=clamp(-2.4-f.s%4*1.5+sin(now+f.j)*.5,h+.7,-.5);if(cty){const R=[57,80,104,122][f.s%4],b=s.a+now*s.s*1.6;tx=AX+cos(b)*R+cos(now*.7+f.j*.9)*r*1.6;tz=AZ+sin(b)*R+sin(now*.7+f.j*.9)*r*1.6;ty=ABY+3+f.s*7%13+sin(now+f.j)*.6}
    if(f.t>now){hideI(fishM,i);return}
    if(f.n){f.n=0;f.x=tx;f.y=ty;f.z=tz;f.vx=f.vy=f.vz=0}if(H(f.x,f.z)>-.75){f.n=1;hideI(fishM,i);return} // nie über Land
    const dx=f.x-E.x,dy=f.y-(E.y+.45),dz=f.z-E.z,d=hypot(dx,dy,dz);let k=1.6;
    let ax=(tx-f.x)*k,ay=(ty-f.y)*k,az=(tz-f.z)*k;
    if(near&&d<4){const e=(4-d)*9/(d||1);ax+=dx*e;ay+=dy*e*.6;az+=dz*e}
    f.vx=(f.vx+ax*dt)*(1-dt*.9);f.vy=(f.vy+ay*dt)*(1-dt*1.2);f.vz=(f.vz+az*dt)*(1-dt*.9);
    const v=hypot(f.vx,f.vy,f.vz),m=4.6;if(v>m){f.vx*=m/v;f.vy*=m/v;f.vz*=m/v}
    f.x+=f.vx*dt;f.y=clamp(f.y+f.vy*dt,H(f.x,f.z)+.3,-.3);f.z+=f.vz*dt;
    if(near&&d<rc_){
      if(S.fi<capFi()){f.t=now+14;f.n=1;S.fi++;inc('fish');gain(12);SFX.fish();jagdAn();puff(f.x,f.y,f.z,8,2,1,-3)}
      else if(now>(P.ffT||0)){P.ffT=now+8;SFX.no()}
    }
    D.position.set(f.x,f.y,f.z);D.rotation.set(0,atan2(f.vx,f.vz)+sin(now*14+i)*.22,0);D.scale.setScalar(1.35);D.updateMatrix();fishM.setMatrixAt(i,D.matrix);
  });
  fishM.instanceMatrix.needsUpdate=true;
}

// ───────── Bewohner (vom Gastgeber simuliert) ─────────
const NN=['Frida','Nils','Ole','Kevin','Svea','Bjarne'],NC=['#ffb81c','#2f6bff','#19a974','#222','#a045e0','#12b5b0'];
const NHOME=NN.map((_,i)=>{const a=i/6*TAU+.3;return[NEST0[0]+cos(a)*(9+i%2*4),NEST0[1]+sin(a)*(8+i%2*4)]});
const nNest=NN.map((_,i)=>8+i);
const NPC=[];
NN.forEach((n,i)=>NPC.push({i,k:'p',n,x:NHOME[i][0]+2,z:NHOME[i][1]+1,home:NHOME[i],col:NC[i]}));
for(let i=0;i<6;i++){let a=1+i*.62;const q=coast(a)-4-(i%2)*4;const h=[cos(a)*q,sin(a)*q];NPC.push({i:6+i,k:'s',n:'Robbe',x:h[0],z:h[1],home:h})}
NPC.push({i:12,k:'o',n:'Orka',x:39,z:101,home:[39,101],a:1.2,cd:8});
for(const o of NPC){Object.assign(o,{y:o.k==='o'?-3:H(o.x,o.z),vx:0,vy:0,vz:0,yaw:o.i,st:0,t:o.i,tx:o.x,tz:o.z,job:0,c:0,ang:null,angT:0,slap:0,pitch:0,sp:0});
  o.o=o.k==='p'?makePenguin(o.i===4?1:2,o.col,[5,2,6,3,4,1][o.i]):mesh(o.k==='s'?SEALG:ORCG,SHINY);if(o.k==='o')o.o.scale.setScalar(1.15);scene.add(o.o);if(o.k==='p'){o.lb=label(o.n,'#ffe9c9');scene.add(o.lb)}}
const orca=NPC[12],nnV=NN.map(nestView);
// Wer in einem Weltteil ist, zählt für die Figuren daheim nicht
const plyr=()=>{const l=[{id:NET.me,cy:camYaw,ab:P.ab,sp:P.sp,pr:rk('promi'),sl:rk('schleich'),x:P.x,y:P.y,z:P.z,mode:P.mode,safe:P.safe>now||friend()||!!(race&&race.on),fr:friend(),pk:P.pk>now||hat0()>0||!play,nest:S.nest&&[S.nest.x,S.nest.z,S.nest.s]}];for(const r of remotes.values())l.push({id:r.id,cy:r.cy||0,ab:r.ab,sp:r.sp||0,pr:r.pr,sl:r.sl_,x:r.x,y:r.y,z:r.z,mode:r.mode,safe:r.safe,fr:r.fr,pk:r.pk,nest:r.nest});return l.filter(p=>!fernW(p.x))};
// Gleiten nach einem Klaps oder auf dem Bauch. Liefert 'w', wenn im Wasser gelandet.
function glide(o,dt,fr){
  let g=gl(o.x,o.z,o.y);const y0=o.y;
  if(o.y<=g+.06&&o.vy<=0){o.y=g;o.vy=0;const[a,b]=gradL(o.x,o.z,o.y),k=13/(1+a*a+b*b);o.vx-=a*k*dt;o.vz-=b*k*dt;const f=exp(-fr*dt);o.vx*=f;o.vz*=f}else o.vy-=20*dt;
  const nx=o.x+o.vx*dt,nz=o.z+o.vz*dt,h=gl(nx,nz,o.y);
  if(h-o.y>.9){o.vx*=-.4;o.vz*=-.4}else{o.x=nx;o.z=nz}
  o.y+=o.vy*dt;g=gl(o.x,o.z,max(o.y,y0));if(o.y<g){o.y=g;if(o.vy<-5&&fr<1.2)o.vy*=-.28;else o.vy=0}
  else if(o.vy<=0&&o.y-g<.35&&(g>-.4||g<-20))o.y=g;
  const wl=g<-20?WL(o.x,o.y+.3,o.z):0;return o.y<wl-.35&&g<wl-.45?'w':'';
}
function hostTick(dt){
  const pl=plyr();
  for(const o of NPC){
    o.t-=dt;o.slap=max(0,o.slap-dt);
    if(o.k==='o'){if(!orcaFollow())orcaAI(o,pl,dt);continue}if(o.k==='h'){helpAI(o,pl,dt);continue}if(o.k==='f'){resAI(o,pl,dt);continue}if(o.k==='c'){crewAI(o,pl,dt);continue}
    if(o.st===2){const w=glide(o,dt,.62),v=hypot(o.vx,o.vz);o.sp=v;if(w){o.st=3;o.t=1}else if(v<.7&&o.y<=H(o.x,o.z)+.1&&o.t<0){o.st=0;o.t=.5}continue}
    const g=H(o.x,o.z);
    if(g<-.5){o.st=3;const a=atan2(o.home[0]-o.x,o.home[1]-o.z);o.yaw+=adiff(a,o.yaw)*dt*3;const v=o.k==='s'?5:4;o.sp=v;const h=H(o.x+sin(o.yaw)*2,o.z+cos(o.yaw)*2);
      // Klippe: aussen herum schwimmen
      if(h>1.5){const q=atan2(o.z,o.x)+.05*sign(adiff(atan2(o.home[1],o.home[0]),atan2(o.z,o.x))),R=coast(q)+4;o.x=lerp(o.x,cos(q)*R,dt*1.5);o.z=lerp(o.z,sin(q)*R,dt*1.5)}
      else{o.x+=sin(o.yaw)*v*dt;o.z+=cos(o.yaw)*v*dt}o.y=lerp(o.y,-.45,dt*4);continue}
    o.y=lerp(o.y,g,min(1,dt*14));
    if(o.ang){const q=pl.find(p=>p.id===o.ang);if(!q||now>o.angT||q.mode===3||q.y>g+3)o.ang=null;else{o.tx=q.x;o.tz=q.z;const d=hypot(q.x-o.x,q.z-o.z);
      if(d<1.7&&o.slap<=0){o.slap=1.6;o.sl=1;act('slap',q.id,r2((q.x-o.x)/(d||1)),r2((q.z-o.z)/(d||1)),o.k==='s'?11:9,o.n);o.ang=null}}}
    const d=hypot(o.tx-o.x,o.tz-o.z);
    if(d>.6&&(o.st===1||o.ang)){const a=atan2(o.tx-o.x,o.tz-o.z);o.yaw+=adiff(a,o.yaw)*min(1,dt*6);
      const v=(o.k==='s'?(o.ang?3.4:1.1):o.ang?4.7:o.c?2.6:1.9)*(o.k==='s'?.4+abs(sin(now*4+o.i)):1);o.sp=v;const nx=o.x+sin(o.yaw)*v*dt,nz=o.z+cos(o.yaw)*v*dt;
      if(H(nx,nz)>-.35){o.x=nx;o.z=nz}else{o.st=0;o.ang=null;o.t=1}
      if(o.t<-25){o.st=0;o.t=1}}
    else if(o.st===1){o.st=0;o.sp=0;o.t=1+Math.random()*3;arrive(o,pl)}
    else{o.sp=0;if(o.t<0){o.st=1;o.t=0;plan(o,pl)}}
  }
}
const sign=v=>v<0?-1:1;
function plan(o,pl){
  if(o.k==='s'){const a=Math.random()*TAU;o.tx=o.home[0]+cos(a)*4;o.tz=o.home[1]+sin(a)*4;if(Math.random()<.6){o.st=0;o.t=3+Math.random()*5}return}
  if(o.c){[o.tx,o.tz]=o.home;return}
  if(o.i===3){const v=pl.filter(p=>p.nest&&p.nest[2]>1);if(v.length&&Math.random()<.45){const q=pick(v);o.job=q.id;o.tx=q.nest[0]+.8;o.tz=q.nest[1]+.8;return}}
  o.job=0;const u=Math.random();
  if(u<.45){const a=1.2+Math.random()*2.6,q=coast(a)-6;o.tx=cos(a)*q;o.tz=sin(a)*q;o.job='p'}
  else{const a=Math.random()*TAU,q=3+Math.random()*14;o.tx=NEST0[0]+cos(a)*q;o.tz=NEST0[1]+sin(a)*q}
}
function arrive(o,pl){
  if(o.k!=='p')return;
  if(o.c&&hypot(o.x-o.home[0],o.z-o.home[1])<1.5){o.c=0;nNest[o.i]=min(18,nNest[o.i]+1);o.job=0}
  else if(o.job==='p'){o.c=1;o.job=0;o.t=1}
  else if(o.job){const q=pl.find(p=>p.id===o.job);if(q&&q.nest&&q.nest[2]>0){act('steal',o.job,'Kevin',3);o.c=2;o.t=.3}o.job=0}
}
function orcaAI(o,pl,dt){
  o.cd-=dt;const deep=(x,z)=>H(x,z)<-4.6;let q=null,bd=34;
  if(o.cd<0)for(const p of pl)if(p.mode===3&&!p.safe&&p.y>-24&&p.z>-190&&deep(p.x,p.z)){const d=hypot(p.x-o.x,p.z-o.z);if(d<bd){bd=d;q=p}}
  let tx,ty,tz,v;const us=nearS(o.x,o.z,30)&&(([a,b])=>abs(a)<13&&abs(b)<27)(toL(o.x,o.z));
  if(q){tx=q.x;ty=min(q.y,-1.2);tz=q.z;v=9.4;o.st=4;o.tg=q.id;
    if(hypot(q.x-(o.x+sin(o.yaw)*2.2),q.z-(o.z+cos(o.yaw)*2.2),(q.y+.4-o.y)*.8)<2.1){act('chomp',q.id);o.cd=15;q=null}}
  else if((q=pl.filter(p=>p.fr&&(p.mode===3||p.mode===4)&&hypot(p.x-o.x,p.z-o.z)<70).sort((a,b)=>hypot(a.x-o.x,a.z-o.z)-hypot(b.x-o.x,b.z-o.z))[0])){ // Freund: herschwimmen und warten
    const d=hypot(q.x-o.x,q.z-o.z)||1;o.st=5;o.tg=0;tx=q.x;tz=q.z;ty=-.72;v=d>9?8:d>3.4?3:.25;q=null}
  else{o.st=0;o.tg=0;o.a+=dt*.05;let kb=0;for(const f of[FC,RS])kb=max(kb,sst(.72,.42,abs(adiff(atan2(f[1],f[0]),o.a))));const R=lerp(coast(o.a)+44,160,kb);tx=cos(o.a)*R;tz=sin(o.a)*R;ty=-1.9-2.6*(1-cos(now*.21));v=hypot(tx-o.x,tz-o.z)>25?8:5.2}
  if(us)ty=min(ty,-7.5);let a=atan2(tx-o.x,tz-o.z);const fx=o.x+sin(o.yaw)*6,fz=o.z+cos(o.yaw)*6;
  if(!deep(fx,fz)){const[gx,gz]=grad(fx,fz);a=atan2(-gx,-gz);if(q&&!deep(q.x,q.z))o.cd=max(o.cd,4)}
  const tr=clamp(adiff(a,o.yaw),-1,1);o.yaw+=tr*dt*(q?1.9:1.1);o.roll=-tr*.4;
  const nx=o.x+sin(o.yaw)*v*dt,nz=o.z+cos(o.yaw)*v*dt;if(H(nx,nz)<-3){o.x=nx;o.z=nz}else o.yaw+=dt*2.5;
  const dy=clamp(ty-o.y,-3.4,3.4);o.y+=dy*dt;o.y=max(o.y,min(o.st===5?-.72:-1.4,H(o.x,o.z)+1.4));o.pitch=dy*.09;o.sp=v;
}
function slapNpc(o,dx,dz,pw,by){
  if(o.k==='o')return;if(o.k==='c'){crewSlap(o,dx,dz,pw);return}if(o.k==='h'){o.tg=0;o.cn=now+2.5}if(o.k==='f'){if(o.st===4||o.st===8)o.m=0;else o.m+=15;o.tg=0;annoy(o.x,o.z,5);pw*=.7}o.st=2;o.t=.7;o.vx=dx*pw*(o.k==='s'?1.15:1);o.vz=dz*pw*(o.k==='s'?1.15:1);o.vy=4.2;o.y+=.1;
  if(o.c){act('drop','n'+(now*10|0)+o.i,r2(o.x),r2(o.z));o.c=0}
  o.ang=by;o.angT=now+(o.k==='s'?9:11);
}
const packN=()=>NPC.map(o=>o.k==='c'?[r2(o.l.x),r2(o.l.y),r2(o.l.z),r2(o.lyaw%TAU),o.st,0,r2(o.sp),o.tg||0]:[r2(o.x),r2(o.y),r2(o.z),r2(o.yaw%TAU),o.st,o.c,r2(o.k==='o'?o.pitch:o.sp),o.k==='o'||o.k==='h'||o.k==='f'?o.tg||0:o.sl?(o.sl=0,1):0]);
function drawNpcs(dt){
  // Nicht-Gastgeber: Zustand vom Gastgeber übernehmen und glätten
  if(!NET.host){const h=NET.room.peers().find(p=>p.peer===NET.hostId),n=h&&h.presence.n;
    if(Array.isArray(n)){n.slice(0,27).forEach((a,i)=>{if(!Array.isArray(a))return;const o=NPC[i],k=1-exp(-dt*9),x=num(a[0],-170,170),y=num(a[1],-25,40),z=num(a[2],-170,170);if(o.k==='c'){const l=o.l,f=hypot(l.x-x,l.z-z)>8?1:k;l.x=lerp(l.x,x,f);l.y=lerp(l.y,y,f);l.z=lerp(l.z,z,f);o.lyaw+=adiff(num(a[3],-9,9),o.lyaw)*k;o.st=num(a[4],0,9)|0;o.sp=num(a[6],0,25);o.tg=a[7];return}
      if(hypot(x-o.x,z-o.z)>18){o.x=x;o.z=z;o.y=y}o.x=lerp(o.x,x,k);o.y=lerp(o.y,y,k);o.z=lerp(o.z,z,k);o.yaw+=adiff(num(a[3],-9,9),o.yaw)*k;o.st=num(a[4],0,9)|0;o.c=num(a[5],0,2)|0;if(i>12){o.tg=a[7];o.sp=num(a[6],0,25)}else if(i===12){o.pitch=num(a[6],-1,1);o.tg=a[7]}else{o.sp=num(a[6],0,25);if(a[7]===1&&o.lt!==a){o.lt=a;o.sl=1}}});
      const q=h.presence.nn;if(Array.isArray(q))q.slice(0,6).forEach((v,i)=>nNest[i]=num(v,0,20)|0)}}
  orcaFollow();hat.visible=orca.st===5&&!(friend()&&P.fr0-now<12&&now*4%1<.45);
  for(const o of NPC){
    if(o.k==='h'){drawHelper(o,dt);continue}if(o.k==='f'||o.k==='c'){drawRes(o,dt);continue}
    const g=o.o;g.position.set(o.x,o.y,o.z);g.rotation.y=o.yaw;
    if(o.k==='p'){blob(o.x,o.y,o.z,.55);trail(o,o.x,o.y,o.z,o.yaw,o.st===3?3:o.st===2?2:0,o.sp,.9);g.rotation.y=o.st===2?atan2(o.vx||sin(o.yaw),o.vz||cos(o.yaw))+now*(o.sp>3?5:0):o.yaw;if(o.sl){g.u.slap=.3;if(!NET.host||!NET.room)o.sl=0}posePenguin(g,o.st===2?2:o.st===3?3:0,o.sp,0,0,dt,now);o.lb.position.set(o.x,o.y+1.95,o.z);o.lb.visible=near2(o)<900;
      if(o.st===2&&o.sp>4&&Math.random()<.5)puff(o.x,o.y+.1,o.z,1,1,1.4)}
    else if(o.k==='s'){blob(o.x,o.y,o.z,1);trail(o,o.x,o.y,o.z,o.yaw,o.st===2?2:1,o.sp,1.1);const w=o.sp>.2&&o.st<2;g.rotation.set(o.st===2?0:w?abs(sin(now*4+o.i))*-.13:sin(now*1.3+o.i)*.03,o.yaw+(o.st===2?now*6*min(1,o.sp/4):0),0,'YXZ');g.scale.set(1.05,1.05*(1+(o.st===2?sin(now*24)*.12:0)),1.05);if(o.st===2&&o.sp>4)puff(o.x,o.y+.1,o.z,1,1.4,1.6)}
    else{g.rotation.set(-o.pitch+sin(now*2.4)*.05,o.yaw+sin(now*2.4)*.06,o.roll||0,'YXZ');if(o.y>-1.6&&Math.random()<.4)puff(o.x,.1,o.z,2,2,2)}
  }
  NN.forEach((n,i)=>drawNest(nnV[i],[...NHOME[i],nNest[i],-1,-1,[],100],n,now,dt));
}
const near2=o=>(o.x-cam.position.x)**2+(o.z-cam.position.z)**2;

// ───────── Mitspieler ─────────
const remotes=new Map(),slidesW=[];
const NMRX=/[^\p{L}\p{N} _.\-]/gu,cleanN=s=>(typeof s==='string'?s:'').replace(NMRX,'').trim().slice(0,14)||'Pinguin';
function syncRemotes(dt){
  const seen=new Set();
  for(const q of peers()){
    const a=q.presence.p;if(!Array.isArray(a))continue;seen.add(q.peer);let r=remotes.get(q.peer);
    const m=Array.isArray(q.presence.m)?q.presence.m:[],nm=cleanN(m[0]),cl=COLS.includes(m[1])?m[1]:COLS[0],st=num(m[2],0,2)|0,wr=num(m[5],0,WMAX)|0,rg=m[6]===1,ar=num(m[10],0,6)|0,key=nm+cl+st+'|'+wr+rg+ar;
    let x=num(a[0],-565,WXE),y=num(a[1],-90,300),z=num(a[2],-560,1300);const ab=a[14]===1,yw=num(a[3],-9,9)+(ab?SH.yaw:0);if(ab)[x,z]=toW(x,z);
    if(!r){r={id:q.peer,x,y,z,yaw:0,pitch:0,roll:0,sc:num(a[8],0,1e9),nv:nestView(),sl:new Map()};remotes.set(q.peer,r);toast(nm+' ist da!')}
    if(r.key!==key){r.key=key;r.art=ar;(r.fo||[]).forEach(o=>o.removeFromParent());r.fo=[];r.name=nm;r.col=cl;r.o&&r.o.removeFromParent();r.o=dress(makePenguin(st,cl,ar),wr,rg);scene.add(r.o);r.lb&&freeLabel(r.lb);r.lb=label(nm);scene.add(r.lb)}
    const k=1-exp(-dt*11);if(hypot(x-r.x,z-r.z)>20){r.x=x;r.y=y;r.z=z}
    r.x=lerp(r.x,x,k);r.y=lerp(r.y,y,k);r.z=lerp(r.z,z,k);r.yaw+=adiff(yw,r.yaw)*k;r.ab=ab?1:0;r.cy=num(a[15],-9,9);r.hu=num(a[16],0,7)|0;r.grN=num(a[17],0,40)||1;{const h_=q.presence.hl;r.hl=Array.isArray(h_)?[num(h_[0],-1,1),num(h_[1],-1,1)]:null}r.pitch+=adiff(num(a[4],-99,99),r.pitch)*min(1,k*1.5);r.roll+=adiff(num(a[5],-99,99),r.roll)*k;r.mode=num(a[6],0,MMAX)|0;r.kd=num(m[11],0,3)|0;r.gk=num(m[12],0,3)|0;r.es=num(m[13],0,5)|0;r.ek=num(m[14],0,7)|0;r.slb=num(m[15],0,999);r.pbi=(num(m[16],0,3)|0)-1;r.sp=num(a[7],0,40);r.safe=a[9]>0;r.fr=a[9]===2;r.pk=a[12]===1;if(a[13]===1)r.o.u.wig=now+.2;r.lvl=num(m[3],1,999)|0;r.fam=num(m[4],0,999)|0;r.pr=num(m[7],0,3)|0;r.sl_=num(m[8],0,2)|0;r.au=m[9]===1;{const q_=q.presence.dr;r.dr=Array.isArray(q_)?[num(q_[0],-160,160),num(q_[1],-5,60),num(q_[2],-160,160),num(q_[3],-9,9)]:null}
    if(a[8]!==r.sc){r.sc=a[8];r.o.u.slap=.3}
    // In der Gondel zählt Kabine und Platz: Die eigene Position käme immer etwas zu spät und schwebte hinter der Kabine her
    r.gc=-1;if(r.mode===18&&Number.isInteger(m[16])&&m[16]>99&&m[16]<100+GNC*10){r.gc=floor((m[16]-100)/10);r.gsl=m[16]%10;[r.x,r.y,r.z]=gSitz(gCab(r.gc),r.gsl)}
    r.o.position.set(r.x,r.y,r.z);r.lb.visible=r.o.visible=!(r.weg=wWeg(r));if(r.weg)r.o.position.y=-900;r.o.rotation.set(0,r.yaw,lerp(r.o.rotation.z,r.mode===86||r.mode===87?PI:0,min(1,dt*9)),'YXZ');atForm(r.o,num(a[18],0,1330)|0);posePenguin(r.o,r.mode,r.sp,r.pitch,r.roll,dt,now);r.o.u.s.visible=a[10]===1;if(!r.weg)blob(r.x,r.y,r.z,.6*SCALE[st]*min(1,r.gr||1));trail(r,r.x,r.y,r.z,r.yaw,r.mode,r.sp,SCALE[st]*min(1,r.gr||1));
    if(r.mode===2&&r.sp>4)puff(r.x,r.y+.1,r.z,1,1,1.4);
    r.lb.position.set(r.x,r.y+SCALE[st]*1.35+.55,r.z);
    const n=q.presence.ns;
    if(Array.isArray(n)&&n.length>=7){r.nest=[num(n[0],-150,150),num(n[1],-150,150),num(n[2],0,NSM)|0,num(n[3],-1,99,-1),num(n[4],-1,100,-1),(Array.isArray(n[5])?n[5]:[]).slice(0,3).map(v=>num(v,0,3)|0),num(n[6],0,100),num(n[7],0,6)|0,num(n[8],0,12)|0,num(n[9],0,6)|0,num(n[10],0,16)|0,num(n[11],0,6)|0];r.nv.o.visible=true;r.nv.out=r.out;drawNest(r.nv,r.nest,nm,now,dt)}else{r.nest=null;r.nv.o.visible=false}
    const sl=JSON.stringify(q.presence.sl||[]);if(sl!==r.slk){r.slk=sl;for(const s of r.sl.values())freeObj(s.o);r.sl.clear();let a=[];try{a=JSON.parse(sl)}catch(e){}if(Array.isArray(a))a.slice(0,3).forEach((l,i)=>{if(!Array.isArray(l))return;l=l.slice(0,64).map(v=>num(v,-150,150));if(l.length%2)l.pop();const s=buildSlide(l);if(s){scene.add(s.o);r.sl.set(i,s)}})}
    r.rc=Array.isArray(q.presence.rc)?q.presence.rc:null;r.stq={tu:num(m[17],0,6)|0,gl:num(m[18],0,4)|0,fa:num(m[19],0,2)|0,bd:num(m[20],0,3)|0,sw:m[21]===1,rol:m[22]===1};r.tu=r.stq.tu;{const b=q.presence.sb;r.sb=Array.isArray(b)?[num(b[0],-146,146),num(b[1],225,275),num(b[2],0,5)|0]:null;r.tl=Array.isArray(b)&&b.length>6?{x:num(b[3],-146,146),z:num(b[4],200,331),c:num(b[5],1,6)|0,w:num(b[6],-9,9)}:null}
  }
  for(const[id,r]of remotes)if(!seen.has(id)){toast(r.name+' ist weg.');r.o.removeFromParent();freeLabel(r.lb);r.nv.o.removeFromParent();if(r.nv.lb)freeLabel(r.nv.lb);for(const s of r.sl.values())freeObj(s.o);if(r.do)r.do.removeFromParent();(r.fo||[]).forEach(o=>o.removeFromParent());if(r.hub){r.hub.s.removeFromParent();r.hub.s.material.dispose()}remotes.delete(id)}
}

// ───────── Rutschen: feste + eigene + fremde ─────────
const fixedS=[[24,-22,26,-28,32,-30,36,-33.5],[18,-17,8,-12,2,-3,-3,4],[24,-12,30,0,38,12,48,20]].map(buildSlide).filter(Boolean);fixedS.forEach(s=>scene.add(s.o));
let myS=[];
function rebuildMine(){myS.forEach(s=>s&&freeObj(s.o));myS=S.slides.map(buildSlide).filter(Boolean);myS.forEach(s=>scene.add(s.o))}
const allSlides=()=>{const a=[...fixedS,...myS];for(const r of remotes.values())a.push(...r.sl.values());return a};
const slideMax=()=>[0,25,50,80][rk('bau')];
let prevS=null;
function buildBtn(){
  if(fernW(P.x)){SFX.no();return}
  if(!build){if(P.mode!==0){SFX.no();return}build={p:[r2(P.x),r2(P.z)],l:0,m:1};SFX.stone();return}
  const b=build;build=null;prevS&&freeObj(prevS.o);prevS=null;
  const l=hypot(P.x-b.p.at(-2),P.z-b.p.at(-1));if(l>1.2&&H(P.x,P.z)>0){b.p.push(r2(P.x),r2(P.z));b.l+=l}
  if(b.l<7){SFX.no();return}
  let q=b.p;if(H(q[0],q[1])<H(q.at(-2),q.at(-1))-.5){const c=[];for(let i=q.length-2;i>=0;i-=2)c.push(q[i],q[i+1]);q=c}
  S.slides.push(q);while(S.slides.length>rk('bau'))S.slides.shift();rebuildMine();inc('bau');gain(30);SFX.up();const s=myS.at(-1);dirty=true;
}
function buildTick(){
  if(!build)return;if(P.mode===3||P.mode===2||P.mode>5){build=null;prevS&&freeObj(prevS.o);prevS=null;SFX.no();return}
  const l=hypot(P.x-build.p.at(-2),P.z-build.p.at(-1));
  if(l>3&&P.mode<2&&H(P.x,P.z)>.1){build.p.push(r2(P.x),r2(P.z));build.l+=l;prevS&&freeObj(prevS.o);prevS=buildSlide(build.p);if(prevS)scene.add(prevS.o);puff(P.x,P.y+.2,P.z,8);SFX.stone();if(build.l>=slideMax()){buildBtn()}}
}
// Wer von oben auf eine Rutsche tritt oder fällt, rutscht mit
function slideCatch(){
  if(P.mode>4||P.mode===3||P.vy>.5||P.slT>now)return;
  for(const s of allSlides()){let k=-1,b=1.45;for(let i=1;i<s.p.length-3;i++){const p=s.p[i],d=abs(p.x-P.x)+abs(p.z-P.z)<3&&P.y-p.y>-.8&&P.y-p.y<.4?hypot(p.x-P.x,p.z-P.z):9;if(d<b){b=d;k=i}}
    if(k>0&&s.p[k].y-H(s.p[k].x,s.p[k].z)>1.2){const v=P.sp;startRide(s);P.rs=s.cum[k];P.rv=clamp(v,4.5,16);return}}
}
function startRide(s){P.mode=5;P.ride=s;P.rs=.2;P.rv=max(5,P.sp);P.rx=0;SFX.jump()}

// ───────── Rennen ─────────
const GA=[];for(let i=0;i<9;i++){const a=.62+i*.36,q=coast(a)+20+(i%2)*7;GA.push(new V3(cos(a)*q,i===0||i===8?-1:[-1.4,-3.6,-1.2,-4.4][i%4],sin(a)*q))}
const gateM=new T.MeshStandardMaterial({color:'#ff7a1a',emissive:'#ff5a08',emissiveIntensity:1.7,roughness:.3}),gateN=new T.MeshStandardMaterial({color:'#fff',emissive:'#9fe8ff',emissiveIntensity:.9,roughness:.3}),gateD=new T.MeshStandardMaterial({color:'#7d9cc4',transparent:true,opacity:.45,roughness:.3});
const gates=GA.map((p,i)=>{const o=mesh(new T.TorusGeometry(3,.2,18,72),gateM,false);o.position.copy(p);const a=GA[max(0,i-1)],b=GA[min(8,i+1)];o.rotation.y=atan2(b.x-a.x,b.z-a.z);o.visible=i===0;scene.add(o);return o});
const buoy=mesh(merge([[SPH,'#ff7a1a',M4(0,.2,0,0,0,0,.8)],[new T.CylinderGeometry(.07,.07,3.4,6),'#fff',M4(0,2,0)],[RBX(1.5,.9,.06),p=>(floor(p.x*3+9)+floor(p.y*3+9))%2?'#16224a':'#fff',M4(.75,3.2,0)]]));buoy.position.set(GA[0].x+3.6,0,GA[0].z);scene.add(buoy);
const RC=new T.CatmullRomCurve3(GA),RLEN=RC.getLength();
const RN=['Turbo-Tilda','Schneller Sven','Lahme Lotte'],racers=RN.map((n,i)=>{const o=makePenguin(2,COLS[i+2],[3,1,6][i]);o.visible=false;scene.add(o);return o});
function raceEv(id,by,t){if(race&&race.on)return;const mine=by===NET.me;race={id,t0:now+t,on:mine,g:1,nm:mine?'Du':remotes.get(by)?.name||'Jemand',end:0,lc:99};if(mine)lineUp();SFX.gate()}
function lineUp(){race.on=true;race.g=1;const k=(NET.me.charCodeAt(0)%5-2)*1.1;P.mode=3;P.ride=null;P.x=GA[0].x+k;P.z=GA[0].z;P.y=-1.2;P.vx=P.vy=P.vz=0;P.yaw=camYaw=atan2(GA[1].x-P.x,GA[1].z-P.z);P.air=maxAir()}
const npcT=i=>RLEN/([6.9,6.2,5.4][i]*(.95+.1*((race.id*(i+3))%10)/10));
function raceTick(dt){
  const el=$('race');
  if(!race){el.hidden=true;return}
  const t=now-race.t0;el.hidden=false;const b=$('rbt');let tx='';
  if(!race.on){
    if(t>0){race=null;return}
    tx=race.nm+' startet ein Rennen in '+Math.ceil(-t);b.hidden=!rk('fed');b.textContent='Mitmachen';b.onclick=()=>{if(race&&now<race.t0-.3)fade(()=>{if(race){lineUp()}})};
  }else if(t<0){tx=t>-3?String(Math.ceil(-t)):'…';if(t>-3&&Math.ceil(-t)!==race.lc){race.lc=Math.ceil(-t);SFX.tick()}b.hidden=false;b.textContent='Aussteigen';b.onclick=quit}
  else{
    if(race.lc!==0){race.lc=0;SFX.gate();toast('Los!',1)}
    const G=GA[race.g];
    if(!race.end&&hypot(P.x-G.x,P.z-G.z,(P.y+.4-G.y)*.8)<3.7){race.g++;SFX.gate();puff(P.x,P.y+.5,P.z,14,3,3,-2);if(race.g>8){race.end=t;finish()}}
    const prog=(race.g-1)+1-min(1,hypot(P.x-G?.x||0,P.z-G?.z||0)/40);let pos=1,n=1;
    RN.forEach((_,i)=>{n++;const u=t/npcT(i);if(race.end?npcT(i)<race.end:u*8>prog)pos++});
    for(const r of remotes.values())if(r.rc&&r.rc[0]===race.id){n++;const e=num(r.rc[2],0,999),g=num(r.rc[1],0,9);if(e?!race.end||e<race.end:!race.end&&g>race.g)pos++}
    race.pos=pos;tx=race.end?'Platz '+pos+' in '+race.end.toFixed(1)+' s':'Platz '+pos+'/'+n+'  Ring '+race.g+'/8  '+t.toFixed(1);
    b.hidden=!!race.end;b.textContent='Aussteigen';b.onclick=quit;
    if(t>130||race.end&&t>race.end+6)return quit();
  }
  $('rtx').textContent=tx;
  gates.forEach((g,i)=>{g.visible=race.on||i===0;g.material=!race.on?gateM:i===race.g?gateM:i===race.g+1?gateN:gateD;g.scale.setScalar(race.on&&i===race.g?1+sin(now*6)*.05:1)});
  racers.forEach((o,i)=>{o.visible=t>-12;const u=clamp(t/npcT(i),0,1),p=RC.getPointAt(u),q=RC.getTangentAt(u);o.position.set(p.x+(i-1)*1.3+(t<0?-q.x*2:0),min(p.y+sin(now*2+i)*.4,-.6),p.z+(i-1)*.8);o.rotation.y=atan2(q.x,q.z);if(u>=1)o.visible=t<npcT(i)+4;posePenguin(o,3,t<0?1:6,q.y,0,dt,now)});
}
function finish(){
  const all=RN.filter((_,i)=>npcT(i)<race.end).length+[...remotes.values()].filter(r=>r.rc&&r.rc[0]===race.id&&num(r.rc[2],0,999)>0).length+1;
  const x=[90,60,40,25][min(3,all-1)];gain(x);inc('race');if(all===1){inc('rwin');toast('Gewonnen!',1)}else toast('Platz '+all+'!',1);SFX.up();
  if(!S.best||race.end<S.best){S.best=r2(race.end);toast('Neue Bestzeit: '+S.best.toFixed(1)+' s')}dirty=true;
}
function quit(){race=null;gates.forEach((g,i)=>{g.visible=i===0;g.material=gateM;g.scale.setScalar(1)});racers.forEach(o=>o.visible=false)}

// ───────── Ereignisse ─────────
const kn=id=>typeof id==='string'?id.slice(0,64):'';
onEvent=(e,by)=>{
  const[k,a,b,c,d,f]=e,mine=by===NET.me;
  if(k==='take'){const i=num(a,0,PEB+BFI-1,-1)|0;if(i>=0&&!ITM[i].t)takeItem(i,by)}
  else if(k==='drop'){if(drops.size<30)drops.set(kn(a),{x:num(b,-160,565),z:num(c,-180,220),t:now+60,w:now+.9})}
  else if(k==='tdrop')drops.delete(kn(a));
  else if(k==='slap'){
    const dx=num(b,-1,1),dz=num(c,-1,1),pw=num(d,0,18);
    if(a===NET.me){const s=P.safe;hitMe(dx,dz,pw,typeof f==='string'?cleanN(f):remotes.get(by)?.name||'Jemand');if(P.safe!==s&&attr('spk')>4&&typeof f!=='string'&&remotes.has(by))act('slap',by,r2(-dx),r2(-dz),9)}
    else if(typeof a==='string'&&a[0]==='#'){const o=NPC[num(+a.slice(1),0,26,-1)];if(o){if(!mine)fxSlap(o);if(NET.host)slapNpc(o,dx,dz,pw,by);else if(mine){o.vx=dx*pw;o.vz=dz*pw}}}
    else if(!mine){const r=remotes.get(a);if(r)fxSlap(r)}
  }
  else if(k==='steal'){
    const who=typeof b==='string'?cleanN(b):'Jemand';
    if(a===NET.me&&S.nest&&S.nest.s>0){S.nest.s--;dirty=true;SFX.squawk();if(c!==3)toast(who+' klaut!');if(c!==3)act('give',by)}
    else if(typeof a==='string'&&a[0]==='#'&&NET.host){const i=num(+a.slice(1),0,5,-1);if(i>=0&&nNest[i]>0){nNest[i]--;NPC[i].ang=by;NPC[i].angT=now+14;act('give',by)}}
  }
  else if(k==='give'&&a===NET.me){S.st=min(capSt(),S.st+1);inc('steal');gain(10);SFX.stone();0}
  else if(k==='chomp'&&a===NET.me)chomped();
  else if(k==='race')raceEv(num(a,0,1e9)|0,by,12);
};
function fxSlap(o){const d=hypot(o.x-P.x,o.z-P.z);sfx('slap',d);puff(o.x,o.y+.7,o.z,14,4,4);if(o.k==='s')sfx('oerk',d);else if(o.k==='f'||o.k==='h'||o.k==='c')sfx('hm',d);else sfx('squawk',d)}
function hitMe(dx,dz,pw,who){
  if(panSchutz())return;
  if(P.safe>now||P.mode>5&&P.mode!==10&&P.mode!==13&&P.mode!==19&&P.mode!==21||race&&race.on&&P.mode!==3)return;if(P.mode===10)endDrone();pw*=1-attr('spk')*.08;P.ride=null;P.vx=dx*pw;P.vz=dz*pw;P.vy=4.4;P.safe=now+2.2;fxSlap(P);shake=.5;
  if(P.mode===3){P.vy=1;return}if(P.kd){P.rsm=P.kd;P.rsT=now+1.6;P.kd=0;P.rl=null}P.mode=2;P.flatT=1-attr('spk')*.07;P.y+=.12;
  ruFall();toast(who+'!');if(S.st>0&&!zsDrin()&&rk('handg')<2&&Math.random()<.6){S.st--;act('drop',NET.me.slice(0,8)+(now*10|0),r2(P.x),r2(P.z));dirty=true}
}
let shake=0;
function chomped(){
  if(P.safe>now||friend())return;P.safe=now+11;S.fi=0;S.en=max(5,S.en-30);SFX.chomp();shake=1;P.mode=4;P.launch=false;P.airT=0;P.tp=P.tr=0;P.pitch=PI/2;P.roll=0;P.y=.4;P.vy=16;const a=atan2(-P.x,-P.z);P.vx=sin(a)*9;P.vz=cos(a)*9;puff(P.x,.2,P.z,40,6,9);dirty=true;
}
