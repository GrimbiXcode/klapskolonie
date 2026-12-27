// ═════════ Skiberg: Fahren, Essen, Pistenfahrzeuge, Lawine, Yeti ═════════
Object.assign(SK,{
 kante:{b:5,n:'Kantengriff',m:3,g:'M4 20L16 4M8 21L20 5M14 4l3-1M18 5l3-1'},
 hocke:{b:5,n:'Abfahrts\u00adhocke',m:3,r:'kante',g:'M15 5m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M13 8l-6 3 5 4-3 4M3 21l18-3'},
 luft:{b:5,n:'Big Air',m:3,r:'hocke',g:'M2 20h8c4 0 7-3 9-9M19 3v5h-5M6 13l3-5 3 2'},
 tabl:{b:5,n:'Tablett\u00adkünstler',m:2,r:'luft',g:'M3 14h18M12 14v6M8 20h8M6 14a4 4 0 0 1 8 0M16 14V8h3v6'},
 schleu:{b:5,n:'Essens\u00adschleuder',m:2,r:'tabl',g:'M4 16a8 8 0 0 1 13-6M17 5v5h-5M7 19m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M15 17l5 2'},
 raupe:{b:5,n:'Raupenfahrer',m:2,r:'schleu',g:'M4 13h11l3-5h3M4 13V8h7v5M3 17a3 3 0 0 1 3-3h10a3 3 0 0 1 0 6H6a3 3 0 0 1-3-3zM21 8v11'},
 lawi:{b:5,n:'Lawinenreiter',m:2,r:'raupe',g:'M3 5l18 14M5 17c2-3 4-3 5 0M9 13c2-3 4-3 5 0M13 21c2-3 5-3 6 0M14 5m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0'}
});SK.flug.b=99;BR.push('Berg');
const BMO=new Set([18,20,22,23,24,25,26,27]); // Modi des Berges; 19 Ski/Board, 21 Schlitten

// ───────── Ausrüstung ─────────
const GEARB=[null,
 merge([...[-1,1].flatMap(s=>[[RBX(.15,.035,1.5),'#ff3b6b',M4(s*.15,.02,.05)],[RBX(.15,.035,.28),'#ff3b6b',M4(s*.15,.075,.9,-.42)],[RBX(.13,.05,.3),DKL,M4(s*.15,.06,.02)],[RBX(.155,.037,.3),'#fff',M4(s*.15,.0215,.5)]])]),
 merge([[RBX(.34,.04,1.35),'#7a3cff',M4(0,.02,0)],...[-1,1].flatMap(s=>[[RBX(.34,.04,.26),'#7a3cff',M4(0,.07,s*.78,-s*.42)],[RBX(.3,.05,.16),DKL,M4(0,.06,s*.24)],[RBX(.345,.042,.16),GEL,M4(0,.0215,s*.5)]])]),
 merge([...[-1,1].flatMap(s=>[[RBX(.06,.07,1.6),ROT,M4(s*.33,.05,0)],[new T.TorusGeometry(.2,.032,8,14,PI*.6),ROT,M4(s*.33,.24,.78,0,PI/2,-PI/2)],[RBX(.05,.22,.06),HOLZ,M4(s*.33,.16,.45)],[RBX(.05,.22,.06),HOLZ,M4(s*.33,.16,-.5)]]),...[-2,-1,0,1,2].map(i=>[RBX(.13,.04,1.5),'#d79a5e',M4(i*.15,.28,-.04)])])];
GEARB.forEach(g=>g&&SHARED.add(g));
const RCK=[[31,-10,1],[31,-6,2],[27,-2,3],[153,20,1],[149,20,2],[258,-1,1],[258,-5,2],[171,52,3]].map(([a,b,k])=>({x:BGX+a,z:BGZ+b,y:bY(a,b),k}));
for(const r of RCK){const o=new T.Group();o.add(mesh(merge([[RBX(2.6,.12,.12),HOLD,M4(0,1.05,0)],[RBX(2.6,.12,.5),HOLD,M4(0,.08,0)],...[-1,1].map(s=>[RBX(.14,1.3,.14),HOLD,M4(s*1.3,.6,0)]),[RBX(2.9,.12,.8),'#f4f6ff',M4(0,1.75,0)],[RBX(2.7,.3,.1),[0,ROT,'#7a3cff','#19a974'][r.k],M4(0,1.5,.1)]]),FAB));for(let i=-1;i<2;i++){const g=mesh(GEARB[r.k],SHINY);g.rotation.set(-PI/2+.16,0,0);g.position.set(i*.8,.95,.12);g.scale.setScalar(.95);o.add(g)}o.position.set(r.x,r.y,r.z);o.rotation.y=-PI/2;BGF.add(o)}

// ───────── Fahren ─────────
const gSt=()=>P.kd===3?'schl':'ski';
function mountG(k){P.kd=k;P.mode=k===3?21:19;P.gv=0;P.rl=null;P.pitch=0;P.roll=0;P.y+=.02;SFX.swing();puff(P.x,P.y+.1,P.z,8,2,1);inc(k===3?'schl':'ski')}
function offG(){P.kd=0;P.mode=0;P.rl=null;P.roll=0;P.pitch=0;P.vx*=.3;P.vz*=.3;P.y=max(P.y,gl(P.x,P.z,P.y));SFX.swing()}
function crash(v=8,dx=0,dz=0){const k=P.kd;P.rl=null;P.mode=2;P.flatT=.7;P.vy=3;P.y+=.1;P.vx=dx||P.vx*.45;P.vz=dz||P.vz*.45;P.rsm=k;P.rsT=now+1.5;P.launch=false;P.kd=0;P.cmb=0;shake=max(shake,min(.5,v*.035));SFX.slap();SFX.squawk();puff(P.x,P.y+.3,P.z,30,5,5);inc('sturz')}
function skiAir(vy){P.vy=vy;toAir(-P.pitch*0);P.launch=true;P.pitch=0;P.roll=0;P.hh=abs(I.y)>.3||abs(I.x)>.35;
  const g=gutAt(P.x,P.z);if(g&&g[3].k===0&&abs(g[1])>4.6){const G=g[3],i=min(G.s.length-2,g[2]|0),p=G.s[i],q=G.s[i+1],l=hypot(q[0]-p[0],q[1]-p[1]),nx=(q[1]-p[1])/l,nz=-(q[0]-p[0])/l,s=g[1]>0?1:-1,vn=P.vx*nx+P.vz*nz;P.vx-=nx*(vn+s*.75);P.vz-=nz*(vn+s*.75);P.vy=min(13,max(P.vy,5+abs(vn)*.75));inc('pipe')}}
const airB=()=>4+rk('luft')*1.1;
function skiLand(){ // nach einem Sprung auf Ski, Board oder Schlitten
  const up=cos(P.pitch),fl=P.airT;P.launch=false;const tr=abs(P.tp)>1||abs(P.tr)>1;
  if(up<.3||P.vy<-23&&!tr&&fl>2.6){crash(10);return}
  const p=score(false);if(fl>1.15){const q=round(fl*60);P.cmb=(P.cmb||0)+q;inc('luft');if(!p){gain(round(q/12));toast(fmt(q)+' Punkte')}}
  const v=hypot(P.vx,P.vz),[ga,gb]=gradL(P.x,P.z,P.y),dn=-(P.vx*ga+P.vz*gb)/(v||1);const nv_=clamp((v+min(-P.vy,24)*dn)/(1+dn*dn),v*.55,v+5);if(v>.5){P.vx*=nv_/v;P.vz*=nv_/v}
  P.mode=P.kd===3?21:19;const rev=cos(P.roll)<0;P.fk=rev;P.gv=P.vx*ga+P.vz*gb;P.vy=0;P.pitch=0;P.roll=0;P.tp=P.tr=0;puff(P.x,P.y+.1,P.z,14,3.4,2.4);SFX.kante()}
function railAt(){for(const R of RLS){const[p,q]=[R.p,R.q],dx=q[0]-p[0],dz=q[2]-p[2],l2=dx*dx+dz*dz,t=((P.x-p[0])*dx+(P.z-p[2])*dz)/l2;if(t<0||t>.93)continue;const ex=P.x-p[0]-dx*t,ez=P.z-p[2]-dz*t,y=lerp(p[1],q[1],t);if(hypot(ex,ez)<R.w/2+.42&&P.y>y-.3&&P.y<y+.55)return{R,t,L:sqrt(l2)}}return null}
function skiTick(dt,wx,wz,mv,wy){
  const k=P.kd,sl=k===3;if(!k){P.mode=0;return}
  if(P.rl){const G=P.rl,R=G.R,p=R.p,q=R.q,dx=(q[0]-p[0])/G.L,dz=(q[2]-p[2])/G.L,dy=(q[1]-p[1])/G.L;G.v+=(-dy*14-.4)*dt;G.v=max(G.v,5);G.t+=G.v*dt/G.L;P.x=p[0]+dx*G.t*G.L;P.z=p[2]+dz*G.t*G.L;P.y=lerp(p[1],q[1],G.t)+.02;P.sp=G.v;P.vx=dx*G.v;P.vz=dz*G.v;P.yaw+=adiff(atan2(dx,dz)+G.o,P.yaw)*min(1,dt*12);P.pitch=0;P.roll=sin(now*9)*.08;G.p+=dt*90;if(now>(P.skS||0)){P.skS=now+.08;puff(P.x,P.y,P.z,2,2,2,9,.35)}
    if(G.t>=1||I.jp){P.rl=null;P.cmb=(P.cmb||0)+G.p;const n=round(G.p);toast(fmt(n)+' Punkte');gain(max(2,round(n/14)));inc('rail');P.pitch=0;skiAir(I.jp?airB()+1:2.4)}return}
  const[ga,gb]=gradL(P.x,P.z,P.y),fx=sin(P.yaw),fz=cos(P.yaw),al=mv?wx*fx+wz*fz:0,br=I.dive||mv&&al<-.45,tk=mv&&al>.72&&!br;
  const g0=14/(1+ga*ga+gb*gb);P.vx-=ga*g0*dt;P.vz-=gb*g0*dt;let vf=P.vx*fx+P.vz*fz,vs=P.vx*fz-P.vz*fx;const sp=hypot(P.vx,P.vz);
  // Lenken: Kante greift, ein Teil des Drifts wird wieder Tempo
  const d=mv&&!(mv&&al<-.45&&sp>3)?adiff(wy,P.yaw):0,tr=clamp(d*1.7,-1,1),rate=(sl?1.5:k===2?2:2.3)*(1+rk('kante')*.13)*(1.18-min(.55,sp/46));P.yaw+=tr*rate*dt*(sp<1.5?1.5:1);P.trn=lerp(P.trn||0,tr,1-exp(-dt*7));
  if(!mv&&sp>3&&!br){const a=atan2(P.vx,P.vz);P.yaw+=adiff(a,P.yaw)*min(1,dt*2.2)}
  const gr=sl?1.7:(k===2?3.3:4)+rk('kante')*.9,vs1=vs*exp(-dt*gr),lost=abs(vs)-abs(vs1);vf+=(vf<0?-1:1)*lost*(sl?.3:.6);vs=vs1;
  const c2=(sl?.0125:tk?.0135:.0195)*(1-(tk||sl?rk('hocke')*.14:0))/(boost()>1?1.25:1);vf-=vf*(sl?.05:.07)*dt+vf*abs(vf)*c2*dt;
  if(br){const q=min(abs(vf),(9+rk('kante')*1.5)*dt);vf-=(vf<0?-1:1)*q;vs*=exp(-dt*3);if(sp>3){if(Math.random()<.8)puff(P.x+fx*.5,P.y+.1,P.z+fz*.5,2,2.6,2.6);if(now>(P.skS||0)){P.skS=now+.22;SFX.kante()}}}
  else if(tk&&vf<4.6)vf+=(sl?4.5:6)*dt*(S.en<=0?.5:1);
  P.vx=fx*vf+fz*vs;P.vz=fz*vf-fx*vs;
  if(sl){const g=gutAt(P.x,P.z);if(g&&g[3].k===1&&abs(g[1])<4.2){const G=g[3],i=min(G.s.length-2,g[2]|0),p=G.s[i],q=G.s[min(G.s.length-1,i+2)],l=hypot(q[0]-p[0],q[1]-p[1]),tx=(q[0]-p[0])/l,tz=(q[1]-p[1])/l,vt=P.vx*tx+P.vz*tz,vn=P.vx*tz-P.vz*tx,w=vn*exp(-dt*5)-g[1]*dt*(abs(g[1])>1.5?30:7)+tr*dt*-9;P.vx=tx*vt+tz*w;P.vz=tz*vt-tx*w;if(vt>1)P.yaw+=adiff(atan2(P.vx,P.vz),P.yaw)*min(1,dt*6);P.trk=now}}
  if(P.tow!=null)towPull(dt);
  const v=P.sp=hypot(P.vx,P.vz),x0=P.x,z0=P.z,nx=P.x+P.vx*dt,nz=P.z+P.vz*dt,h=gl(nx,nz,P.y);
  if(h-P.y>max(.5,v*dt*2.1+.12)){if(v>9){crash(v,-P.vx*.35,-P.vz*.35);return}P.vx*=-.25;P.vz*=-.25}else{P.x=nx;P.z=nz}
  if(solidZ(P)){const b=aCollide(P,.42,1);if(b){const w=hypot(P.vx,P.vz);if(b.tr!==undefined&&now>(P.trT||0)){P.trT=now+.5;act('baum',b.tr,0,r2(atan2(P.vx,P.vz)))}if(v-w>6.5){crash(v);return}}}
  const g=gl(P.x,P.z,P.y),la=.2,[a2,b2]=gradL(P.x,P.z,g);
  const vyg=P.vx*ga+P.vz*gb,pred=P.y+vyg*la-10*la*la,fut=gl(P.x+P.vx*la,P.z+P.vz*la,P.y);P.gv=vyg;
  if(P.y-g>.5||v>5&&pred-fut>.62){P.y=max(P.y,g);if(!(P.trk===now&&P.y-g<1.2)&&(vyg>.6||P.y-g>.5||pred-fut>1)){skiAir(clamp(vyg*1.04,-9,15));return}}
  P.y=g;const nv=railAt();if(nv&&!sl){startR(nv);return}
  P.pitch=lerp(P.pitch,atan2(a2*sin(P.yaw)+b2*cos(P.yaw),1),1-exp(-dt*14));P.roll=lerp(P.roll,-P.trn*min(1,v/13)*(sl?.4:.62),1-exp(-dt*9));
  if(v>4&&(abs(P.trn)>.45||v>15)&&Math.random()<dt*(20+v*1.5))puff(P.x-fx*.5,P.y+.05,P.z-fz*.5,1,1.6,1.4+v*.05);
  S.s.vmax=max(S.s.vmax||0,round(v*3.6));
  if(I.jp){skiAir(airB()+max(0,vyg)*.9);SFX.jump();return}
  if(P.y<WL(P.x,P.y,P.z)-.4){P.kd=0;enterWater()}
}
function startR(n){P.mode=19;P.rl={R:n.R,t:n.t,L:n.L,v:max(6,P.sp),p:20,o:Math.random()<.5&&P.launch?PI/2:P.kd===2?0:(P.roll?PI/2:0)};P.launch=false;P.pitch=0;P.roll=0;SFX.gate()}
const skAirB=()=>{ // in der Luft: etwas lenken, Schiene treffen
  if(P.kd&&P.hh){const v=hypot(P.vx,P.vz),m=hypot(I.x,I.y);if(m>.3&&v>3){const w=atan2(sin(camYaw)*I.y-cos(camYaw)*I.x,cos(camYaw)*I.y+sin(camYaw)*I.x),a=atan2(P.vx,P.vz)+clamp(adiff(w,atan2(P.vx,P.vz)),-1,1)*.022;P.vx=sin(a)*v;P.vz=cos(a)*v}}
  if(P.kd&&P.kd<3&&P.vy<1.5){const n=railAt();if(n){const t=abs(P.tp)>1||abs(P.tr)>1;if(t)score(false);P.tp=P.tr=0;startR(n);return true}}return false};
let skL=0;function skiTrail(){if(P.mode!==19&&P.mode!==21||P.rl||P.sp<1)return;const h=HBg(P.x,P.z);if(P.y-h>.2)return;const d=hypot(P.x-(P.stx||0),P.z-(P.stz||0));if(d<.8)return;if(d<4){const a=atan2(P.x-P.stx,P.z-P.stz),u=DEC.userData,i=u.i=u.i+1>=DN?SN:u.i+1;u.l[i]=30;putDecal(i,(P.x+P.stx)/2,(P.z+P.stz)/2,a,(P.kd===3?.95:.62)*scl()+abs(P.trn||0)*.3,d*1.4,.3,2,.035,P.y)}P.stx=P.x;P.stz=P.z}

// ───────── Essen ─────────
const FON=['Fondue','Wurst','Rösti','Spaghetti','Torte','Pommes','Suppe','Eis'],FCOL=['#ffd65c','#b5552c','#d9973a','#e8402a','#ff9ecb','#ffc83a','#e37a22','#bfe8ff'],FEN=[45,28,30,35,26,20,30,16];
const FOG=[
 [[cyl(.24,.2,.22,18),ROT,M4(0,.13,0)],[cyl(.21,.21,.02,18),'#ffd65c',M4(0,.245,0)],[RBX(.07,.05,.3),ROT,M4(0,.18,.34)],[cyl(.012,.012,.4,5),'#c7cedd',M4(.08,.38,.02,.3,0,-.4)]],
 [[cyl(.27,.2,.04,18),'#fff',M4(0,.03,0)],[new T.CapsuleGeometry(.07,.28,5,12),'#b5552c',M4(-.05,.12,0,PI/2,0,.2)],[new T.CapsuleGeometry(.07,.28,5,12),'#9c4420',M4(.1,.12,.02,PI/2,0,-.1)],[SPH,GEL,M4(.02,.08,.2,0,0,0,.06,.03,.06)]],
 [[cyl(.27,.2,.04,18),'#fff',M4(0,.03,0)],[cyl(.2,.21,.08,16),p=>mixc('#e6ae4c','#a8661f',.5+.5*sin(p.x*60)*sin(p.z*55)),M4(0,.09,0)],[SPH,'#fff',M4(0,.14,0,0,0,0,.12,.025,.11)],[SPH,GEL,M4(0,.16,0,0,0,0,.05,.03,.05)]],
 [[cyl(.27,.18,.08,18),'#fff',M4(0,.05,0)],...[0,1,2,3,4].map(i=>[new T.TorusGeometry(.13-.018*i,.025,6,18),'#f5d98a',M4(.015*sin(i*2),.1+i*.028,.015*cos(i*2),PI/2)]),[SPH,'#d8321f',M4(0,.24,0,0,0,0,.09,.06,.09)]],
 [[cyl(.27,.2,.03,18),'#fff',M4(0,.02,0)],[cyl(.22,.22,.1,20),'#fff3e0',M4(0,.09,0)],[cyl(.225,.225,.03,20),'#ff9ecb',M4(0,.15,0)],...[0,1,2,3,4,5].map(i=>[SPH,'#fff',M4(cos(i*1.047)*.16,.19,sin(i*1.047)*.16,0,0,0,.05)]),[SPH,ROT,M4(0,.21,0,0,0,0,.055)]],
 [[cyl(.17,.12,.24,4),ROT,M4(0,.12,0,0,.78,0)],...Array.from({length:12},(_,i)=>[RBX(.035,.26,.035),i%3?'#ffd052':'#f0b332',M4(cos(i*2.4)*.07,.27+.03*sin(i),sin(i*2.4)*.07,sin(i)*.3,0,cos(i)*.3)])],
 [[cyl(.25,.16,.16,18),'#fff',M4(0,.08,0)],[cyl(.22,.22,.02,18),'#e37a22',M4(0,.155,0)],[SPH,'#3b9b4b',M4(.05,.17,.04,0,0,0,.03)],[SPH,'#fff',M4(-.05,.165,-.03,0,0,0,.05,.01,.05)]],
 [[cyl(.18,.06,.2,14),'#d8efff',M4(0,.16,0)],[cyl(.12,.12,.02,14),'#d8efff',M4(0,.01,0)],[SPH,'#ff9ecb',M4(-.07,.29,.02,0,0,0,.1)],[SPH,'#fff3c8',M4(.08,.29,.02,0,0,0,.1)],[SPH,'#7a4a2c',M4(0,.36,-.04,0,0,0,.1)],[new T.ConeGeometry(.04,.22,8),'#d79a5e',M4(.1,.42,-.05,0,0,-.5)]]].map(a=>{const g=merge(a);SHARED.add(g);return g});
const FOO=[[0,-6.6,6.2],[4,-5.2,6.2],[1,-3.6,6.2],[7,-2,6.2],[5,-.4,6.2],[3,1.2,6.2],[6,2.8,6.2],[2,-6.2,1.8],[3,.25,1.8],[4,6.1,1.8],[0,-3.1,4.3],[1,3.1,4.3],[5,-6.4,-4],[7,0,-4],[6,6.4,-4],[4,-3.3,-8],[0,3.3,-8]].map(([k,z,x],i)=>{const[X,Z]=rw(x,z),o=mesh(FOG[k],SHINY);o.position.set(X,RY+(x>6?1.18:.86),Z);o.rotation.y=i*1.7;o.scale.setScalar(1.25);BGF.add(o);return{k,x:X,y:o.position.y,z:Z,t:0,o}});
const tabC=()=>1+rk('tabl')*2,EPN=26,EP=Array.from({length:EPN},()=>{const o=mesh(FOG[0],SHINY);o.visible=false;o.scale.setScalar(1.1);BGG.add(o);return{o,t:0}});let epI=0;P.es=[];
const stackG=(o,l)=>{const u=o.u;if(u.esk===l.join())return;u.esk=l.join();if(u.eg)u.eg.removeFromParent();u.eg=null;if(!l.length)return;const g=u.eg=new T.Group();l.forEach((k,i)=>{const m=mesh(FOG[k],SHINY);m.position.set(0,i*.3,0);m.rotation.y=i;g.add(m)});g.position.set(0,.62,.56);u.b.add(g)};
function throwF(){const k=P.es.pop(),v=12.5+rk('schleu')*3;act('es',k,r2(P.x+sin(P.yaw)*.7),r2(P.y+.95*scl()),r2(P.z+cos(P.yaw)*.7),r2(sin(P.yaw)*v+P.vx*.5),r2(4.2-camPit*3),r2(cos(P.yaw)*v+P.vz*.5));SFX.swing();inc('wurf');P.slapCd=.35;avatar&&(avatar.u.slap=.3)}
const splatD=(()=>{const d=document.createElement('div');d.id='klx';d.style.cssText='position:absolute;inset:0;overflow:hidden';$('hud').prepend(d);return d})();
function splat(k){const c=FCOL[k];for(let i=0;i<9;i++){const e=document.createElement('i'),a=i/9*TAU+Math.random()*.5,s=9+Math.random()*13;e.style.cssText=`position:absolute;left:${50+cos(a)*(40+Math.random()*12)}%;top:${50+sin(a)*(40+Math.random()*12)}%;width:${s}vmin;height:${s*(.8+Math.random()*.4)}vmin;margin:-${s/2}vmin;background:${c};border-radius:${40+Math.random()*30}% ${40+Math.random()*30}% ${40+Math.random()*30}% ${40+Math.random()*30}%;opacity:.88;transition:transform 2.6s ease-in,opacity 2.4s 1s`;splatD.append(e);requestAnimationFrame(()=>requestAnimationFrame(()=>{e.style.transform='translateY(14vmin) scale(.8,1.25)';e.style.opacity=0}));setTimeout(()=>e.remove(),3600)}}

// ───────── Gäste und Küchenpersonal ─────────
const GST=TIS.map(([x,z],i)=>{const s=i%2?1:-1,[X,Z]=rw(x,z+s*1.25),hu=i!==3&&i!==7;let o,ar;if(hu){o=new T.Group();const[g,a]=huSit(i*3);o.add(mesh(g));ar=[-1,1].map(e=>{const m=mesh(a);m.position.set(e*.325,1.36,0);o.add(m);return m});o.scale.setScalar(1.02)}else o=makePenguin(2,COLS[i%7],i%7+1);const y=RY+(hu?-.12:.5);o.position.set(X,y,Z);o.rotation.y=s>0?PI:0;BGF.add(o);return{x:X,y,z:Z,o,hu,ar,yaw:o.rotation.y,kt:0}});
const KO=[['Rösli',6,8,1],['Beat',6,8,-6.2],['Ueli',5,0,0]].map(([n,h,x,z],i)=>{const[X,Z]=i<2?rw(x,z):bw(44,26),o={i,n,x:X,y:i<2?RY+.08:bY(44,26),z:Z,hx:X,hz:Z,vx:0,vy:0,vz:0,yaw:-PI/2,st:0,t:i,sp:0,tg:0,cn:0,ph:0},Hm=HUM[h],g=o.o=new T.Group(),b=o.b=new T.Group();g.add(b);b.add(mesh(Hm.b));o.p=[[Hm.a,.325,1.36],[Hm.a,-.325,1.36],[Hm.l,.15,.68],[Hm.l,-.15,.68]].map(([q,x,y])=>{const m=mesh(q);m.position.set(x,y,0);b.add(m);return m});
  if(i<2){const k=mesh(merge([[cyl(.025,.025,.7,7),'#c7cedd',M4(0,-.75,.2,1.2)],[SPH,'#c7cedd',M4(0,-.9,.52,0,0,0,.13,.08,.13)]]),SHINY);o.p[0].add(k)}g.scale.setScalar(1.06);BGF.add(g);o.lb=label(n,'#ffdcd0');o.ex=label('!','#ff3b4e');o.ex.scale.set(6,1.2,1);BGF.add(o.lb,o.ex);return o});
let schl=0,wut=0; // Essensschlacht
function koAI(pl,dt){
  for(const o of KO){o.t-=dt;if(o.i===2&&!o.act){o.sp=0;continue}
    if(o.st===2){o.sp=0;if(o.t<0){o.st=0;o.t=.4}continue}
    let q=null,bd=o.tg?26:o.i===2?30:13;if(now>o.cn)for(const p of pl){if(p.x<BGX||[3,18,20,22,23,24,25,26,27].includes(p.mode)||p.safe||!(p.es>0||o.tg===p.id||o.i===2&&p.id===o.act))continue;const d=hypot(p.x-o.x,p.z-o.z);if(abs(p.y-o.y)<2.6&&d<bd&&(o.i===2||inRe(p.x,p.z,14))){bd=d;q=p}}
    if(q){if(!o.tg){o.t=.35;o.tg=q.id}if(o.t>0){o.sp=0;o.yaw=atan2(q.x-o.x,q.z-o.z);continue}o.st=1;koWalk(o,q.x,q.z,(o.i===2?4.6:4.1)+.2*o.i,dt);if(hypot(q.x-o.x,q.z-o.z)<1.15){act('kelle',q.id,o.i);o.tg=0;o.st=0;o.cn=now+5;o.t=1;if(o.i===2)o.act=0}}
    else{o.tg=0;o.st=0;if(hypot(o.hx-o.x,o.hz-o.z)>.7){koWalk(o,o.hx,o.hz,2.3,dt);o.bk=(o.bk||0)+dt;if(o.bk>25){o.x=o.hx;o.z=o.hz;o.bk=0}}else{o.sp=0;o.bk=0;if(o.i<2&&o.t<0){o.t=2+Math.random()*4;const[a,b]=rw(7.9,pick([-6,-3,0,3]));o.hx=a;o.hz=b}o.yaw+=adiff(o.t%3>1.5?PI/2:-PI/2,o.yaw)*dt*4}}
    }
}
function koWalk(o,x,z,v,dt){ // um die Theke herum
  const inK=(X)=>X>BGX+RA+6.1&&inRe(X,o.z),th=BGX+RA+6.6,gap=BGZ+RB+5.6;if(inRe(o.x,o.z)&&(o.x>th)!==(x>th)&&inRe(x,z,6)){if(abs(o.z-gap)>1.2&&(o.x>th||o.x>th-3)){x=o.x>th?th+1.3:th-1.4;z=gap}else{z=gap;x=o.x>th?th-2:th+2}}
  const a=atan2(x-o.x,z-o.z)+(o.dv||0);o.yaw+=adiff(a,o.yaw)*min(1,dt*9);o.sp=v;const X=o.x,Z=o.z;o.vx=sin(a)*v;o.vz=cos(a)*v;o.x+=o.vx*dt;o.z+=o.vz*dt;aCollide(o,.34,1);o.vx=o.vz=0;o.y=gl(o.x,o.z,o.y+.3);if(hypot(o.x-X,o.z-Z)<v*dt*.4){o.sk=(o.sk||0)+dt;if(o.sk>.2){o.dv=(o.dv?-o.dv:1.2);o.sk=0;o.dt=now+.7}}else if(now>(o.dt||0))o.dv=0}
function drawKo(dt){for(const o of KO){const vis=o.i<2||o.act||o.st===2;o.o.visible=o.lb.visible=!!vis;o.ex.visible=vis&&!!o.tg;if(!vis)continue;o.ph+=o.sp*dt*2.6;const s=sin(o.ph),w=min(1,o.sp/2),g=o.o;g.position.set(o.x,o.y,o.z);g.rotation.y=o.yaw;o.b.rotation.x=o.st===2?-PI/2:0;o.b.position.y=o.st===2?.35:abs(s)*.06*w;const an=o.tg?1:0;o.p[0].rotation.x=an?-2.4+sin(now*13)*.5:-s*.7*w-.2;o.p[1].rotation.x=an?-1.2:s*.7*w-(o.i<2&&!w?.9+sin(now*3)*.2:0);o.p[2].rotation.x=s*.8*w;o.p[3].rotation.x=-s*.8*w;o.lb.position.set(o.x,o.y+2.75,o.z);o.ex.position.set(o.x,o.y+3.3,o.z);blob(o.x,o.y,o.z,.5)}}

// ───────── Pistenfahrzeuge ─────────
const PBG=PBUG();SHARED.add(PBG);
const PBL=merge([...[-.7,.7].map(x=>[SPH,hdr(4,3.6,2.6),M4(x,3.02,1.62,0,0,0,.12)]),...[-.75,.75].map(x=>[SPH,hdr(4,3.6,2.6),M4(x,1.15,1.84,0,0,0,.13)])]),PBH=[[42,28,-PI/2],[38,33,-PI/2]];
const PB=[0,1,2].map(i=>{const o=mesh(PBG,SHINY);o.add(mesh(PBL,GLOW,false));const b=new T.Mesh(SPH,new T.MeshBasicMaterial({color:hdr(5,2.2,.2)}));b.scale.setScalar(.14);b.position.set(0,3.25,-.2);o.add(b);o.b=b;BGG.add(o);const h=PBH[i]||[60,30,0],[x,z]=bw(h[0],h[1]);return{i,o,x,z,y:0,yaw:h[2],own:null,pat:i===2,v:0,px:0,pr:0,lt:0}});
function patrol(o){const s=PST[0].s,n=s.length,L=n-1-46-8,u=(ck()*1.7)%(2*L),up=u<L,k=46+(up?L-u:u-L)+0,i=min(n-2,k|0),f=k-i,p=s[i],q=s[i+1];o.x=BGX+lerp(p[0],q[0],f)+(up?3:-3)*((q[1]-p[1])/2);o.z=BGZ+lerp(p[1],q[1],f)-(up?3:-3)*((q[0]-p[0])/2);o.yaw=atan2(q[0]-p[0],q[1]-p[1])+(up?PI:0);o.v=3.4}
function seatPB(o,k=0){const s=sin(o.yaw),c=cos(o.yaw);return k?[o.x-s*1.1+c*(k-1.5)*.9,o.y+(o.hop||0)+1.45,o.z-c*1.1-s*(k-1.5)*.9]:[o.x+s*.1,o.y+(o.hop||0)+1.62,o.z+c*.1]}
function pbTick(dt,wx,wz,mv,wy){const o=PB[P.pb];if(!o||o.own!==NET.me){P.mode=0;return}
  const al=mv?wx*sin(P.yaw)+wz*cos(P.yaw):0,vm=(8.2+rk('raupe')*2)*pbTurbo(dt);P.pv=lerp(P.pv||0,mv?(al<-.6?-3.2:vm*max(.25,al)):0,1-exp(-dt*(mv?1.6:3)));if(mv){const d=al<-.6?adiff(wy+PI,P.yaw):adiff(wy,P.yaw);P.yaw+=clamp(d*1.6,-1,1)*(1.25+rk('raupe')*.2)*dt}
  const X=P.bx_=o.x,Z=o.z,q={x:o.x+sin(P.yaw)*P.pv*dt,y:o.y,z:o.z+cos(P.yaw)*P.pv*dt,vx:sin(P.yaw)*P.pv,vy:0,vz:cos(P.yaw)*P.pv};
  if(HBg(q.x,q.z)<1||HBg(q.x+sin(P.yaw)*2*(P.pv<0?-1:1),q.z+cos(P.yaw)*2*(P.pv<0?-1:1))-o.y>3.4||!inWorld(q.x,q.z)){P.pv*=-.3;q.x=X;q.z=Z}
  const b=aCollide(q,1.5,1);if(b){if(b.tr!==undefined){act('baum',b.tr,1,r2(P.yaw));shake=max(shake,.2);inc('holz');gain(3)}else{if(abs(P.pv)>4){shake=max(shake,.25);SFX.slap()}P.pv*=.3}}
  o.x=q.x;o.z=q.z;o.yaw=P.yaw;o.v=P.pv;P.vx=P.vz=P.vy=0;P.sp=abs(P.pv);posPB(o,dt);pbExtra(o,dt);[P.x,P.y,P.z]=seatPB(o);P.pitch=P.roll=0;
  if(abs(P.pv)>1){S.s.raup=(S.s.raup||0)+abs(P.pv)*dt;P.rkm=(P.rkm||0)+abs(P.pv)*dt;if(P.rkm>60){P.rkm=0;gain(6)}}}
function leavePB(j){const o=PB[P.pb];act('pbp',P.pb,r2(o.x),r2(o.z),r2(o.yaw%TAU));P.mode=0;P.x=o.x-cos(o.yaw)*2.9;P.z=o.z+sin(o.yaw)*2.9;P.y=gl(P.x,P.z,o.y+2);P.pb=-1;if(j){P.vy=5;P.y+=.8;toAir(0)}}
function posPB(o,dt){const s=sin(o.yaw),c=cos(o.yaw),h=(a,b)=>HBg(o.x+s*a+c*b,o.z+c*a-s*b),f=h(1.7,0),b=h(-1.7,0),l=h(0,-1.3),r=h(0,1.3),y=max((f+b)/2,(l+r)/2,h(0,0)-.1);o.y=o.y?lerp(o.y,y,1-exp(-dt*14)):y;o.pt=lerp(o.pt||0,atan2(f-b,3.4),1-exp(-dt*9));o.rl=lerp(o.rl||0,atan2(r-l,2.6),1-exp(-dt*9))}
function pbAll(dt){for(const o of PB){
    if(o.own&&o.own!==NET.me){const r=remotes.get(o.own);if(r&&r.mode===20&&r.pbi===o.i){const x=r.x-sin(r.yaw)*.1,z=r.z-cos(r.yaw)*.1;o.v=lerp(o.v,hypot(x-o.x,z-o.z)/max(dt,.001),.1);o.x=x;o.z=z;o.yaw=r.yaw;o.lt=now;posPB(o,dt)}else if(now-(o.lt||0)>4){o.own=null;o.v=0;o.pk=now}}
    else if(!o.own&&o.pat){patrol(o);posPB(o,dt)}else if(!o.own){o.v=0;posPB(o,dt);if(NET.host&&o.i===2&&now-(o.pk||0)>80&&!plyr().some(p=>hypot(p.x-o.x,p.z-o.z)<35)){o.pat=true;act('pbh',o.i)}}
    o.o.position.set(o.x,o.y+(o.hop||0),o.z);o.o.rotation.set(-o.pt,o.yaw,o.rl,'YXZ');o.o.b.visible=abs(o.v)>.3&&now*3%1<.5;
    if(abs(o.v)>1&&nearB()){if(Math.random()<dt*14)puff(o.x+sin(o.yaw)*2.9+(Math.random()-.5)*3,o.y+.4,o.z+cos(o.yaw)*2.9,1,1.8,2);const d=hypot(o.x-(o.dx||0),o.z-(o.dz||0));if(d>1.6){if(d<6){const u=DEC.userData,i=u.i=u.i+1>=DN?SN:u.i+1;u.l[i]=36;putDecal(i,(o.x+o.dx)/2-sin(o.yaw)*3,(o.z+o.dz)/2-cos(o.yaw)*3,o.yaw,3.6,d*1.3,.16,2,.05,o.y)}o.dx=o.x;o.dz=o.z}}
    // wegschieben
    if(play&&P.mode!==18&&!BMO.has(P.mode)&&P.mode!==3){const dx=P.x-o.x,dz=P.z-o.z,s=sin(o.yaw),c=cos(o.yaw),f=dx*s+dz*c,l=dx*c-dz*s,hy=P.y-o.y;if(abs(l)<2.35&&f>-2.9&&f<3.4&&hy<1.35&&hy>-1){if(abs(o.v)>2&&f*(o.v>0?1:-1)>0&&!(P.safe>now)&&P.mode!==2){P.safe=now+1.2;const w=o.v*1.1+(o.v>0?5:-5);if(P.kd)crash(9,s*w,c*w);else{P.mode=2;P.flatT=.8;P.vx=s*w+c*l;P.vz=c*w-s*l;P.vy=3.6;P.y+=.1;SFX.squawk();shake=.35}inc('gewalzt')}else{const ax=2.4-abs(l),az=f>0?3.45-f:f+2.95;if(ax<az){const k=l<0?-1:1;P.x+=c*k*ax;P.z-=s*k*ax}else{const k=f<0?-1:1;P.x+=s*k*az;P.z+=c*k*az}}}}
  }}
function towPull(dt){const o=PB[P.tow];if(!o||I.jp||I.dive||hypot(o.x-P.x,o.z-P.z)>14||!o.own&&!o.pat){P.tow=null;return}const tx=o.x-sin(o.yaw)*6.4,tz=o.z-cos(o.yaw)*6.4,dx=tx-P.x,dz=tz-P.z,d=hypot(dx,dz);const k=1-exp(-dt*5);P.vx=lerp(P.vx,sin(o.yaw)*o.v+dx*1.6,k);P.vz=lerp(P.vz,cos(o.yaw)*o.v+dz*1.6,k)}
const rope=new T.Line(new T.BufferGeometry().setFromPoints([new V3(),new V3()]),new T.LineBasicMaterial({color:'#2a3047'}));rope.frustumCulled=false;rope.visible=false;BGG.add(rope);

// ───────── Lawine ─────────
const LAW={t:-99,s:0,cd:0},LN=150,laM=IM(new T.IcosahedronGeometry(1,1),LN,new T.MeshStandardMaterial({color:'#f3f6ff',roughness:.85,flatShading:true}));BGG.add(laM);laM.visible=false;const laS=Array.from({length:LN},(_,i)=>{const r=rng(i+9);return[r()*2-1,r(),.5+r()*1.5,r()*9]});
const LAD=13.5,laF=t=>232-184*(t/LAD)**1.35,laW=a=>13+(232-a)*.075,lawR=()=>now-LAW.t;
function lawTick(dt){
  LAW.s=max(0,LAW.s-dt*.012);const t=lawR(),on=t>=0&&t<LAD+3.5;laM.visible=on;
  if(play&&inG(P.x,P.z)&&(P.mode===19||P.mode===21||P.mode===1)&&P.sp>6&&abs(P.z-BGZ-LAWB)<16&&P.x-BGX>90)LAW.s+=dt*.16;
  if(play&&LAW.s>=1&&now>LAW.cd){LAW.s=0;act('lawine')}
  if(!on)return;const f=laF(min(t,LAD)),k=t>LAD?max(0,1-(t-LAD)/3.5):min(1,t*1.5);
  for(let i=0;i<LN;i++){const[u,w,s,p]=laS[i],a=f+w*w*30,b=LAWB+u*laW(a),y=bY(a,b);D.position.set(BGX+a,y+s*.35*k+abs(sin(now*7+p))*1.1*k*(1-w),BGZ+b);D.rotation.set(now*5+p,p,now*4);D.scale.setScalar(s*1.35*k*(1.25-w*.6)+.001);D.updateMatrix();laM.setMatrixAt(i,D.matrix)}D.rotation.set(0,0,0);laM.instanceMatrix.needsUpdate=true;
  if(hypot(cam.position.x-BGX-f,cam.position.z-BGZ-LAWB)<160)for(let i=0;i<5;i++){const u=Math.random()*2-1,b=LAWB+u*laW(f);puff(BGX+f-1,bY(f,b)+1,BGZ+b,1,5,6,3,1.5)}
  const d=hypot(P.x-BGX-f,P.z-BGZ-LAWB);if(d<120){shake=max(shake,.28*(1-d/120));}
  if(play&&inG(P.x,P.z)&&t<LAD&&P.mode!==22&&!BMO.has(P.mode)&&P.mode!==3){const a=P.x-BGX,b=P.z-BGZ;if(a>f-3&&a<f+30&&abs(b-LAWB)<laW(a)+2&&P.y-gl(P.x,P.z,P.y)<2.2){
      if(rk('lawi')&&(P.mode===19||P.mode===21||P.mode===4&&P.kd)&&!P.rl){{const v=184*1.35/LAD*(min(t,LAD)/LAD)**.35+2.5;P.vx=lerp(P.vx,-v,min(1,dt*3.5));P.vz=lerp(P.vz,(LAWB-b)*.3+P.trn*4,min(1,dt*2));if(P.y-gl(P.x,P.z,P.y)<.2&&Math.random()<.7)puff(P.x+1,P.y+.2,P.z,2,3,4)}P.surf=(P.surf||0)+dt;if(P.surf>1&&now>(P.suT||0)){P.suT=now+1;const n=60+rk('lawi')*40;toast(fmt(n)+' Punkte');gain(round(n/9));inc('surf')}}
      else{P.kd=0;P.rl=null;if(P.mode!==2){SFX.squawk();SFX.brr()}P.mode=2;P.flatT=.6;P.swp=1;P.rsm=0;const v=184*1.35/LAD*(min(t,LAD)/LAD)**.35+3;P.vx=lerp(P.vx,-v,dt*3);P.vz=lerp(P.vz,(LAWB-b)*.15,dt*2)}}}
  if(P.swp&&t>=LAD-.1){P.swp=0;if(P.mode===2||P.mode===0||P.mode===1){P.mode=22;P.fr=0;P.vx=P.vy=P.vz=0;P.buT=now;P.dog=null;inc('lawine');SFX.brr();gain(20)}}
}
// Barry, der Lawinenhund
const DOGG=merge([[sph(20,14),'#f6f3ee',M4(0,.72,0,0,0,0,.34,.36,.62)],[sph(18,12),'#9c5a2c',M4(0,.86,-.12,0,0,0,.33,.28,.42)],[sph(18,14),'#f6f3ee',M4(0,1.16,.66,0,0,0,.25,.26,.27)],[SPH,'#f6f3ee',M4(0,1.08,.9,0,0,0,.14,.12,.16)],[SPH,'#1a1420',M4(0,1.13,1.05,0,0,0,.055,.045,.04)],...[-1,1].flatMap(s=>[[SPH,'#7a4320',M4(s*.25,1.13,.62,0,0,s*.25,.07,.2,.14)],[SPH,'#9c5a2c',M4(s*.12,1.27,.76,0,0,0,.12,.11,.12)],[SPH,'#0a0c16',M4(s*.095,1.22,.875,0,0,0,.032)],...[-1,1].map(q=>[cyl(.1,.09,.55,10),q<0?'#9c5a2c':'#f6f3ee',M4(s*.18,.28,q*.38)])]),[new T.CapsuleGeometry(.07,.4,4,8),'#9c5a2c',M4(0,1,-.72,-.8)],[new T.TorusGeometry(.2,.035,8,20),ROT,M4(0,1,.52,.9)],[cyl(.11,.11,.24,14),'#a8693c',M4(0,.8,.7,0,0,PI/2)],[cyl(.115,.115,.04,14),GEL,M4(-.07,.8,.7,0,0,PI/2)],[cyl(.115,.115,.04,14),GEL,M4(.07,.8,.7,0,0,PI/2)]]);
const dog=mesh(DOGG);dog.visible=false;BGG.add(dog);
function buried(dt){P.vx=P.vz=0;P.sp=0;P.y=gl(P.x,P.z,P.y+1)-.72*scl();P.fr=max(0,P.fr-dt*.5);const t=now-P.buT;if(!P.dog&&t>2.5){const a=P.yaw+1;P.dog={x:P.x+sin(a)*24,z:P.z+cos(a)*24};SFX.wuff()}
  if(P.dog){const d=P.dog,dx=P.x-d.x,dz=P.z-d.z,l=hypot(dx,dz);if(l>1.35){d.x+=dx/l*6.4*dt;d.z+=dz/l*6.4*dt;d.w=now}else if(now>(d.g||0)){d.g=now+.3;puff(P.x,P.y+1,P.z,7,3,3);SFX.stone();if((d.n=(d.n||0)+1)>8){S.en=min(100,S.en+35);hearts(P.x,P.y+1.4,P.z,8);inc('barry');SFX.wuff();freeB()}}d.a=atan2(dx,dz)}
  if(P.fr>=14-rk('entf')*2)freeB()}
function freeB(){P.mode=0;P.y=gl(P.x,P.z,P.y+2);P.vy=5;P.y+=.3;toAir(0);P.safe=now+3;puff(P.x,P.y+.4,P.z,40,5,6);SFX.up();gain(12);P.dgT=now+3.5}
function dogTick(dt){const d=P.dog;dog.visible=!!d&&(P.mode===22||P.dgT>now);if(!d)return;if(P.mode!==22&&!(P.dgT>now)){P.dog=null;return}dog.position.set(d.x,HBg(d.x,d.z)+(now-(d.w||0)<.1?abs(sin(now*14))*.12:0),d.z);dog.rotation.y=d.a||0;dog.rotation.x=now-(d.w||0)>.1&&P.mode===22?.25+sin(now*22)*.08:0;blob(d.x,dog.position.y,d.z,.7)}

// ───────── Yeti ─────────
const YT={x:YETI[0],z:YETI[1],y:HB(...YETI),yaw:-PI/2,cd:0,st:0,t:0,fr:0},yeti=(()=>{const g=new T.Group(),b=new T.Group();g.add(b);const F='#cfe0f5',body=mesh(merge([[CHB,p=>p.y>.84&&p.z>0&&hypot(p.x/.22,(p.y-1.1)/.2)<1?'#6f8fc4':'#dfeaf8'],[SPH,'#fff',M4(-.11,1.17,.37,0,-.2,0,.075,.08,.05)],[SPH,'#fff',M4(.11,1.17,.37,0,.2,0,.075,.08,.05)],[SPH,'#0a0c16',M4(-.1,1.165,.415,0,0,0,.03)],[SPH,'#0a0c16',M4(.1,1.165,.415,0,0,0,.03)],[SPH,'#3a2a44',M4(0,1.0,.36,0,0,0,.13,.055,.05)],...[-1,1].flatMap(s=>[[new T.ConeGeometry(.02,.06,6),'#fff',M4(s*.06,1.0,.405,PI)],[new T.ConeGeometry(.05,.26,8),'#8a7a70',M4(s*.25,1.38,.05,0,0,-s*.6)],[SPH,F,M4(s*.17,.05,.18,0,0,0,.14,.09,.2)]])]));b.add(body);const fg=merge([[CHB,p=>p.y>.84?'#c5d8f2':'#e6effb']]);SHARED.add(fg);for(const m of FLUFF)b.add(mesh(fg,m,false));const ag=merge([[SPH,F,M4(0,-.32,0,0,0,0,.12,.4,.13)],[SPH,'#8fa9d4',M4(0,-.7,.02,0,0,0,.11,.12,.09)]]);const a=[-1,1].map(s=>{const m=mesh(ag);m.position.set(s*.42,.82,.02);b.add(m);return m});g.scale.setScalar(2.35);BGF.add(g);g.a=a;g.b=b;g.position.set(YT.x,YT.y,YT.z);return g})();
bau(()=>{kFrame(YETI[0]+5,YT.y,YETI[1],0);const R=rng(4);for(let i=0;i<11;i++){const a=-PI*.62+i/10*PI*1.24;kP('sph 7 5',M4(cos(a)*3.6,1.2,sin(a)*4.6,R(),R()*6,R(),1.7+R()*.6,2.6+R(),1.8),i%3?'#5a5468':'#706a80',.5);if(!kS)addS({t:1,x:YETI[0]+5+cos(a)*3.6,z:YETI[1]+sin(a)*4.6,r:1.5,y0:YT.y-1,y1:YT.y+3.6,th:0})}kP('sph 10 6',M4(1.2,3.9,0,0,0,0,5.4,1.7,6),'#f4f6ff');kP('sph 9 6',M4(1.4,3.3,0,0,0,0,5,1.5,5.6),'#5a5468');for(let i=0;i<6;i++)kP('box',M4(-1+R()*2,.05,-2+R()*4,0,R()*6,0,.7,.1,.12),'#e8e2d4',0)});
function yetiTick(dt){
  YT.cd-=dt;const g=yeti;if(!play)return;const dx=P.x-YT.x,dz=P.z-YT.z,d=hypot(dx,dz);if(d>60){return}
  if(P.mode===25){YT.t+=dt;YT.yaw+=adiff(YT.fr>now?atan2(-1,-.04):atan2(-1,.25),YT.yaw)*dt*5;P.x=YT.x;P.z=YT.z;P.y=YT.y+3.7;P.yaw+=dt*5;P.sp=0;if(YT.t>1.15){YT.cd=7;const f=YT.fr>now;P.mode=4;toAir(1);P.launch=true;P.y+=.5;P.safe=now+2;const v=f?62:27,a=f?YT.yaw:atan2(-1,(Math.random()-.5)*.5);P.vx=sin(a)*v;P.vz=cos(a)*v;P.vy=f?43:15;SFX.whoosh();SFX.grol();shake=.5;inc('yeti');gain(f?40:14)}}
  else if(d<16){YT.yaw+=adiff(atan2(dx,dz),YT.yaw)*dt*4;if(d<9&&now>(YT.g||0)){YT.g=now+9;sfxAt(YT.fr>now?'moewe':'grol',YT.x,YT.z)}
    if(d<3.4&&YT.cd<0&&abs(P.y-YT.y)<2.5&&[0,1,2,4,19,21].includes(P.mode)&&!(P.safe>now)){if(P.es.length&&!(YT.fr>now)){P.es.pop();YT.fr=now+240;YT.cd=2.5;hearts(YT.x,YT.y+4,YT.z,16);SFX.eat();SFX.aww();inc('yfr');gain(60);dirty=true}else{P.kd=0;P.rl=null;P.mode=25;YT.t=0;P.vx=P.vy=P.vz=0;SFX.squawk()}}}
  else YT.yaw+=sin(now*.4)*dt*.3;
  const h=P.mode===25,wv=YT.fr>now&&d<16;g.position.set(YT.x,YT.y,YT.z);g.rotation.y=YT.yaw;g.b.rotation.x=h?-.12:sin(now*1.3)*.03;g.b.rotation.z=wv&&!h?sin(now*5)*.08:0;g.a[0].rotation.set(h?PI-.15:sin(now*1.2)*.1,0,h?-.2:-.18);g.a[1].rotation.set(h?PI-.15:0,0,h?.2:wv?2.6+sin(now*9)*.3:.18);blob(YT.x,YT.y,YT.z,2.2)}

// ───────── Slalom ─────────
const SLS=PST[1],SLG=[];for(let i=10,e=1;i<SLS.s.length-14;i+=6,e=-e){const p=SLS.s[i-1],q=SLS.s[i+1],d=hypot(q[0]-p[0],q[1]-p[1]),nx=(q[1]-p[1])/d,nz=-(q[0]-p[0])/d,a=SLS.s[i][0]+nx*3*e,b=SLS.s[i][1]+nz*3*e;SLG.push({i,x:BGX+a,z:BGZ+b,y:bY(a,b),w:atan2(q[0]-p[0],q[1]-p[1]),c:e>0?'#ff3b4e':'#2f7bff',f:0})}
SLG.forEach(g=>{const c=g.c,m=mesh(merge([-1,1].flatMap(s=>[[cyl(.045,.045,1.9,7),c,M4(s*1.7,.9,0)],[cyl(.045,.045,1.9,7),c,M4(s*2.35,.9,0)],[RBX(.6,.5,.03),c,M4(s*2.02,1.35,0)]])),FAB);m.position.set(g.x,g.y,g.z);m.rotation.y=g.w;BGF.add(m);g.o=m});
const slA=i=>{const p=SLS.s[i-1],q=SLS.s[i+1];return{x:BGX+SLS.s[i][0],z:BGZ+SLS.s[i][1],y:bY(...SLS.s[i]),w:atan2(q[0]-p[0],q[1]-p[1])}},SL0=slA(6),SL1=slA(SLS.s.length-9);
for(const[A,t,c]of[[SL0,'START','#19a974'],[SL1,'ZIEL',ROT]]){const g=new T.Group();g.add(mesh(BOGG(c),SHINY));{const m=mesh(merge([[LOFT([[-2.4,.3,1.3,0,5],[2.4,.3,1.3,0,5]],16).rotateY(PI/2),c,M4(0,3.75,0)]]),SHINY);g.add(m)}const x=textP(t,4,1,'','#fff',.8);x.position.set(0,3.75,-.18);x.rotation.y=PI;g.add(x);g.position.set(A.x,A.y,A.z);g.rotation.y=A.w;BGF.add(g)}
const slB=textP('',4.6,3.4,'#1a1d3a','#fff');slB.position.set(SL1.x-3,SL1.y+2.7,SL1.z-10.5);slB.rotation.y=atan2(1,.5);BGF.add(slB);{const m=mesh(merge([[RBX(5,3.8,.2),HOLD,M4(0,0,-.13)],...[-1,1].map(s=>[RBX(.2,4,.2),HOLD,M4(s*2,-2.4,-.13)])]),FAB);slB.add(m)}
const tFmt=t=>(t/60|0)+':'+String((t%60).toFixed(2)).padStart(5,'0');let slK='';
function slBoard(){const l=[[S.name||'Du',S.s.slal||0],...[...remotes.values()].map(r=>[r.name,r.slb||0])].filter(a=>a[1]>0).sort((a,b)=>a[1]-b[1]).slice(0,5),k=JSON.stringify(l);if(k===slK)return;slK=k;const{x,tx}=slB.userData,c=x.canvas;x.fillStyle='#1a1d3a';x.fillRect(0,0,c.width,c.height);x.fillStyle='#ffc22e';x.font='44px "Lilita One",sans-serif';x.textAlign='center';x.fillText('SLALOM',256,52);x.font='34px "Lilita One",sans-serif';for(let i=0;i<5;i++){const a=l[i];x.fillStyle=a?'#fff':'#4a5080';x.textAlign='left';x.fillText((i+1)+'  '+(a?a[0]:'–'),34,112+i*56,300);x.textAlign='right';x.fillText(a?tFmt(a[1]):'',480,112+i*56)}tx.needsUpdate=true}
const slT=document.createElement('div');slT.style.cssText='font:400 19px "Lilita One",sans-serif;font-variant-numeric:tabular-nums';slT.hidden=true;$('top').prepend(slT);
let sl=null;const crossed=(A,px,pz)=>{const s=sin(A.w),c=cos(A.w),a=(px-A.x)*s+(pz-A.z)*c,b=(P.x-A.x)*s+(P.z-A.z)*c,l=(P.x-A.x)*c-(P.z-A.z)*s;return a<0&&b>=0&&abs(l)<6.6};
function slTick(dt){const px=P.lsx,pz=P.lsz;P.lsx=P.x;P.lsz=P.z;if(px===undefined||hypot(px-P.x,pz-P.z)>9)return;const rd=P.kd>0;
  if(rd&&crossed(SL0,px,pz)){sl={t:now,p:0,n:0,m:0};SFX.gate();SLG.forEach(g=>g.f=0)}
  if(sl){if(!rd&&P.mode!==2||now-sl.t>150||P.y<4){sl=null}else{const g=SLG[sl.n];if(g){const s=sin(g.w),c=cos(g.w),a=(px-g.x)*s+(pz-g.z)*c,b=(P.x-g.x)*s+(P.z-g.z)*c,l=(P.x-g.x)*c-(P.z-g.z)*s;if(a<0&&b>=0&&abs(l)<14){if(abs(l)<2.25){SFX.tick();g.f=now;puff(g.x,g.y+1,g.z,4,1,2)}else{sl.p+=2;sl.m++;SFX.no();slT.style.color='#ff8a7a';setTimeout(()=>slT.style.color='',500)}sl.n++}}
      if(crossed(SL1,px,pz)){const t=now-sl.t+sl.p+(SLG.length-sl.n)*2;sl=null;SFX.up();toast(tFmt(t),1);inc('slrun');gain(t<30?70:45);if(!S.s.slal||t<S.s.slal){S.s.slal=r2(t);confetti(P.x,P.y+2,P.z,40,6)}dirty=true}}}
  slT.hidden=!sl;if(sl)slT.textContent=tFmt(now-sl.t+sl.p)}

// ───────── Skifahrende Gäste und Fackelzug ─────────
const FKG=merge([[cyl(.03,.04,.7,6),HOLD,M4(.55,.9,.25,.3)],[SPH,hdr(6,2.4,.4),M4(.55,1.32,.37,0,0,0,.1,.16,.1)]]);
const SKN=18,SKP=[0,1,0,3,1,0,2,1,3,2,0,1,4,4,4,4,0,1],SKF=Array.from({length:SKN},(_,i)=>{const hu=i!==4&&i!==11&&i!==16,kid=SKP[i]===4&&i>12,bo=i%4===2&&SKP[i]!==4;let o,g;if(hu){o=new T.Group();o.add(mesh(huSki(i*3+1,bo)));o.scale.setScalar(kid?.66:1.04)}else{o=makePenguin(2,COLS[(i*3+1)%7],[2,5,3][i%3]);o.u.b.add(mesh(GEARB[1],SHINY))}const f=mesh(FKG,GLOW,false);(hu?o:o.u.b).add(f);BGF.add(o);return{o,f,i,hu,bo:hu&&bo,kid,sp:0,hit:0,ox:0,oz:0}});
const fackel=()=>ck()%420<80;
function skfTick(dt){const fz=fackel();for(const q of SKF){const P_=PST[fz||SKP[q.i]===4?0:SKP[q.i]],n=P_.s.length,sch=SKP[q.i]===4&&!fz,per=fz?80:sch?n*2/4.4+9:P_.n===3?26:n*2/ (8.5+q.i%4)+9,u=fz?(ck()%420/80*1.3-.02*q.i):((ck()-q.hs+(sch?-q.i*.85+20:q.i*7.7))%per)/(per-7),k=u*(n-3),re=!leer_(q);if(re)q.hs+=dt;q.f.visible=fz;q.o.visible=re||u>0&&u<1;if(!q.o.visible){q.x=0;continue}
    const i=clamp(k|0,0,n-3),f=clamp(k-i,0,1),p=P_.s[i],r=P_.s[i+1],s=P_.s[i+2],w=fz?sin(k*.32)*2.6:sch?sin(k*.24)*5.5:sin(k*.38+q.i)*(P_.w-3.2),dx=lerp(r[0]-p[0],s[0]-r[0],f),dz=lerp(r[1]-p[1],s[1]-r[1],f),l=hypot(dx,dz),a=lerp(p[0],r[0],f)+dz/l*w,b=lerp(p[1],r[1],f)-dx/l*w;const[x,z]=bw(a,b);if(piSki(q,x,z,dt))continue;const vx=(x-q.ox)/max(dt,.001),vz=(z-q.oz)/max(dt,.001);q.ox=x;q.oz=z;if((x-cam.position.x)**2+(z-cam.position.z)**2>32000){q.o.visible=false;continue}const y=HBg(x,z),yw=atan2(vx,vz),sp=hypot(vx,vz);if(sp<40)q.yw=(q.yw||0)+adiff(yw,q.yw||0)*min(1,dt*8);const tu=adiff(yw,q.ly??yw)/max(dt,.001);q.ly=yw;q.ro=lerp(q.ro||0,clamp(-tu*.35,-.5,.5),dt*5);
    const[ga,gb]=[HBg(x+.6,z)-HBg(x-.6,z),HBg(x,z+.6)-HBg(x,z-.6)];q.o.position.set(x,y,z);q.o.rotation.y=q.yw;const pt=-atan2((ga*sin(q.yw)+gb*cos(q.yw))/1.2,1);if(q.hu){q.o.rotation.set(pt,q.yw+(q.bo?1.35:0),q.ro,'YXZ');if(q.bo)q.o.rotation.set(-q.ro,q.yw+1.57,pt,'YXZ');}else{posePenguin(q.o,0,0,0,0,dt,now);q.o.u.tilt.rotation.set(pt,0,q.ro);q.o.u.L.rotation.z=.5;q.o.u.R.rotation.z=-.5}blob(x,y,z,.55);if(Math.random()<dt*8)puff(x,y+.05,z,1,1.3,1.2);
    if(play&&now>(q.kt_||0)&&hypot(P.x-x,P.z-z)<1.05&&abs(P.y-y)<1.2&&[0,1,2,19,21].includes(P.mode)){q.kt_=now+1.6;pHau(q,1,P.vx||vx,P.vz||vz);if(P.kd){P.vx*=.72;P.vz*=.72;shake=.15}else if(sp>6){P.mode=2;P.flatT=.6;P.vx=vx*.7;P.vz=vz*.7;P.vy=2.5;P.y+=.1}}}}

// ───────── Modi, Aktionen ─────────
function bergModes(dt,wx,wz,mv,wy){const m=P.mode;if(m>25){heliModes(dt,wx,wz,mv,wy);return}
  if(m===19||m===21){skiTick(dt,wx,wz,mv,wy);return}
  if(m===20){pbTick(dt,wx,wz,mv,wy);return}
  if(m===24){const o=PB[P.pb];if(!o||!o.own&&!o.pat){P.mode=0;P.y=gl(P.x,P.z,P.y+1);return}[P.x,P.y,P.z]=seatPB(o,P.pbs||1);P.yaw=o.yaw;P.sp=0;P.vx=P.vz=0;if(I.jp){P.vy=5.5;P.mode=4;toAir(0);P.vx=sin(o.yaw)*o.v-cos(o.yaw)*4;P.vz=cos(o.yaw)*o.v+sin(o.yaw)*4;P.safe=now+1}return}
  if(m===18){const c=gCab(P.gc);[P.x,P.y,P.z]=gSitz(c,P.gsl||0);P.yaw+=adiff(c.yaw,P.gyw??c.yaw);P.gyw=c.yaw;P.sp=0;P.vx=P.vz=P.vy=0;if(mv)P.yaw+=adiff(wy,P.yaw)*min(1,dt*6);P.gh=max(P.gh||0,P.y);
    if(I.jp){const s=sin(c.yaw),k=cos(c.yaw);P.x+=k*1.9;P.z-=s*1.9;P.vx=k*3+s*5;P.vz=-s*3+k*5;P.vy=4;P.mode=4;if(S.gk&&S.gk<3)P.kd=S.gk;toAir(P.kd?0:.6);if(P.y-gl(P.x,P.z,P.y)>4){P.launch=true;inc('gsprung')}}return}
  if(m===22){buried(dt);return}
  if(m===23){const[x,z]=rw(8.55,4.6);P.x=x;P.z=z;P.y=RY+.08;P.yaw=PI/2;P.sp=0;P.vx=P.vz=0;return}
  if(m===25)return}
function wigB(){if(now<(P.wl||0))return;P.wl=now+.06;P.wg=now+.18;P.fr+=1;if(P.mode===22){SFX.stone();puff(P.x,P.y+1,P.z,3,2,2)}else{SFX.teller();puff(P.x+.6,P.y+1.2,P.z,2,.8,1,-.5,.9);if(P.fr>=16-rk('entf')*2){P.mode=0;P.safe=now+4;gain(16);SFX.up();inc('abw');const[x,z]=rw(-2.5,5.6);fade(()=>{P.x=x;P.z=z;P.y=RY+.1})}}}
function bergSlap(){if(P.mode===51){schub();return true}if(P.mode===20){if(P.slapCd<=0){P.slapCd=.9;act('hupe',r2(P.x),r2(P.z))}return true}if(P.mode===18){if(P.slapCd<=0){P.slapCd=.5;P.gsw=now;SFX.stone();shake=.12}return true}if(P.mode===19||P.mode===21){if(P.es.length&&P.slapCd<=0)throwF();else if(P.slapCd<=0){P.slapCd=.6;P.slaps++;avatar&&(avatar.u.slap=.3);SFX.swing();P.slapAt=now+.08}return true}if((P.mode===0||P.mode===1||P.mode===4)&&P.es.length){if(P.slapCd<=0)throwF();return true}return false}
function slapBerg(){if(!inG(P.x,P.z))return false;const fx=sin(P.yaw),fz=cos(P.yaw),hit=(o,R)=>{const dx=o.x-P.x,dz=o.z-P.z,d=hypot(dx,dz);return d<R&&abs((o.y??P.y)-P.y)<2.4&&(d<.8||(dx*fx+dz*fz)/d>.2)};
  for(const o of KO)if(o.o.visible&&o.st!==2&&hit(o,2.3)){act('khau',o.i);return true}for(let i=0;i<GST.length;i++)if(hit(GST[i],2.1)){act('ghau',i,-1);return true}
  for(let i=0;i<KAN.length;i++)if(hit(KAN[i],2.6)){act('kan',i);return true}for(const o of aNear(P.x,P.z))if(o.tr!==undefined&&hit({x:o.x,z:o.z},2)){act('baum',o.tr,0,r2(P.yaw));SFX.slap();return true}
  return slapPi(hit,fx,fz)}
function bergEat(){if(!P.es.length)return false;const k=P.es.pop();S.en=min(100,S.en+FEN[k]);SFX.eat();inc('schmaus');gain(3);puff(P.x,P.y+1,P.z,6,1.5,2);if(k===0||k===6)P.kof=max(P.kof||0,now+9);dirty=true;return true}
function bergCtx(){if(!inG(P.x,P.z))return null;const m=P.mode;
  if(m===18){const c=gCab(P.gc);return c.dk>=0?{t:'aus',f:()=>{const d=STN_[c.dk],a=atan2(BGX+d[0]-P.x,BGZ+d[1]-P.z);P.x=BGX+d[0]-sin(a)*.6;P.z=BGZ+d[1]-cos(a)*.6;P.mode=0;P.y=gl(P.x,P.z,P.y+1);SFX.gate();if(c.dk===2)inc('gipfel')}}:null}
  if(m===20)return pbCtx()||{t:'aus',f:()=>leavePB()};if(m===24)return{t:'aus',f:()=>{const o=PB[P.pb];P.x-=cos(o.yaw)*2;P.z+=sin(o.yaw)*2;P.mode=0;P.y=gl(P.x,P.z,P.y);P.safe=now+1.5}};
  if(m===19||m===21){if(P.rl)return null;if(P.tow==null)for(const o of PB)if(abs(o.v)>1.5&&hypot(P.x-o.x+sin(o.yaw)*4,P.z-o.z+cos(o.yaw)*4)<4.5)return{t:'seil',f:()=>{P.tow=o.i;SFX.gate();inc('schlepp')}};return P.sp<3.2?{t:'abziehen',f:offG}:null}
  if(m!==0&&m!==1)return null;{const c=piCtx();if(c)return c}
  for(let i=0;i<GNC;i++){const c=gCab(i);if(c.dk>=0&&hypot(P.x-c.x,P.z-c.z)<2.7&&abs(P.y-c.y+3)<1.6)return{t:'gondel',k:i,f:()=>{P.mode=18;P.gc=i;P.gyw=c.yaw;{const v=[...remotes.values()].filter(r=>r.mode===18&&r.gc===i).map(r=>r.gsl);P.gsl=0;while(v.includes(P.gsl)&&P.gsl<9)P.gsl++}P.vx=P.vz=0;SFX.gate();SFX.glocke();inc('gondel')}}}
  for(const o of PB){const d=hypot(P.x-o.x,P.z-o.z);if(d<4.2){if(!o.own)return{t:'pbkap',k:o.i,h:o.pat?.5:0,f:()=>act('pbk',o.i)};if(o.own!==NET.me)return{t:'mit',k:o.i,f:()=>{P.mode=24;P.pb=o.i;P.pbs=1+(Math.random()*2|0);SFX.gate()}}}}
  if(P.es.length<tabC()){let b=null,bd=1.7;for(const f of FOO){if(f.t>now)continue;const d=hypot(P.x-f.x,P.z-f.z);if(d<bd&&abs(P.y-RY)<1.4){bd=d;b=f}}if(b)return{t:'mampf',k:FOO.indexOf(b),f:()=>act('klau',FOO.indexOf(b))}}
  for(const r of RCK)if(hypot(P.x-r.x,P.z-r.z)<2.3)return{t:'leih',k:r.x|0,f:()=>{if(S.gk===r.k){S.gk=0;SFX.stone()}else{S.gk=r.k;SFX.up()}dirty=true}};
  {const[x,z]=rw(-9.4,-4.6);if(hypot(P.x-x,P.z-z)<2&&now>(P.ahT||0))return{t:'alphorn',f:()=>{P.ahT=now+7;P.yaw=PI;act('alp')}}}
  return null}

// ───────── Ereignisse ─────────
const ev7=onEvent;
onEvent=(e,by)=>{const[k,a,b,c,d,f,g]=e,my=by===NET.me,ds=(x,z)=>hypot(x-P.x,z-P.z);
  if(k==='klau'){const q=FOO[num(a,0,FOO.length-1,-1)|0];if(!q||q.t>now)return;q.t=now+22;if(my&&P.es.length<tabC()){P.es.push(q.k);inc('klau');gain(5);SFX.fish();pulse('hf')}}
  else if(k==='es'){const q=[b,c,d].map((v,i)=>num(v,[160,-5,-185][i],[570,170,225][i])),v=[f,g,e[7]].map(v=>num(v,-40,40)),p=EP[epI=(epI+1)%EPN];Object.assign(p,{k:num(a,0,7)|0,x:q[0],y:q[1],z:q[2],vx:v[0],vy:v[1],vz:v[2],t:4,me:my&&e[8]===undefined,g:e[8]});p.o.geometry=FOG[p.k];p.o.visible=true}
  else if(k==='kleck'){const q=num(b,0,7)|0;if(a===NET.me){splat(q);SFX.klatsch();shake=max(shake,.2);inc('kleck');if([0,1,19].includes(P.mode)&&Math.random()<.4&&!(P.safe>now)){if(P.kd)crash(6);else{P.mode=2;P.flatT=.6;P.vx=(Math.random()-.5)*6;P.vz=(Math.random()-.5)*6;P.vy=2;P.y+=.05}}}else{const r=remotes.get(a);if(r){sfxAt('klatsch',r.x,r.z);puff(r.x,r.y+1,r.z,14,3,3)}}}
  else if(k==='ghau'){const q=GST[num(a,0,GST.length-1,-1)|0];if(!q)return;q.kt=now+2.4;q.ka=((q.ka??-1)+1+num(a,0,99))%3;if(q.hu)sag_(q,pick([['Mein Gesicht war im Fondue!','Heiss! Käse! Heiss!'],['Huiii, die Bank dreht sich!','Noch eine Runde!'],['Herr Ober! Ein Pinguin!','Das melde ich dem Kurverein!']][q.ka]),2.1);sfxAt(num(b,-1,7)<0?'slap':'klatsch',q.x,q.z);sfxAt(q.hu?'hm':'squawk',q.x,q.z);puff(q.x,q.y+1,q.z,14,3,3);if(my){if(now>(q.xp||0)){q.xp=now+9;gain(4)}}wut+=1;if(NET.host&&wut>=4&&schl<now){wut=0;act('schl')}}
  else if(k==='mhau'){const q=LEU[num(a,0,LEU.length-1,-1)|0];if(!q)return;q.fl=now+3;sfxAt('slap',q.x,q.z);sfxAt('hm',q.x,q.z);puff(q.x,q.y+1.2,q.z,14,4,4);if(my){inc('mhau');if(now>(q.xp||0)){q.xp=now+20;gain(5)}}}
  else if(k==='schl'){schl=now+26;if(nearB(60)&&inRe(P.x,P.z,20)){SFX.glocke();SFX.up();inc('schlacht');gain(30)}}
  else if(k==='khau'){const o=KO[num(a,0,2,-1)|0];if(!o)return;o.st=2;o.t=3.2;o.tg=0;sfxAt('slap',o.x,o.z);sfxAt('hm',o.x,o.z);puff(o.x,o.y+1.3,o.z,16,4,4);if(my){inc('khau');gain(6)}wut+=1}
  else if(k==='kelle'){const o=KO[num(b,0,2)|0];if(a===NET.me&&!BMO.has(P.mode)){SFX.slap();SFX.teller();P.es=[];P.kd=0;P.rl=null;shake=.4;if(o.i<2){inc('kelle');fade(()=>{P.mode=23;P.fr=0;P.launch=false})}else{P.mode=2;P.flatT=1;const w=o.yaw;P.vx=sin(w)*11;P.vz=cos(w)*11;P.vy=5;P.y+=.2;P.safe=now+3;SFX.squawk()}}}
  else if(k==='baum'){const i=num(a,0,TRE.length-1,-1)|0,t=TRE[i];if(!t)return;const D_=ds(t.x,t.z);if(b===1){if(!t.t){t.t=now+50;t.f=now;t.ax=num(c,-9,9);t.o.off=1;if(D_<60){sfxAt('baum',t.x,t.z);puff(t.x,t.y+2.5,t.z,30,3,3)}}}else{t.w=now;t.ax=num(c,-9,9);if(D_<50){puff(t.x,t.y+3.2*t.s,t.z,20,1.8,.6,7,1.4);sfxAt('schnee',t.x,t.z)}}}
  else if(k==='pbk'){const o=PB[num(a,0,2,-1)|0];if(!o||o.own&&o.own!==by)return;const p=o.pat;o.own=by;o.lt=now+2;o.pat=false;if(p){KO[2].act=by;KO[2].x=o.x-cos(o.yaw)*2.6;KO[2].z=o.z+sin(o.yaw)*2.6;KO[2].y=HBg(KO[2].x,KO[2].z);KO[2].hx=KO[2].x;KO[2].hz=KO[2].z;KO[2].st=2;KO[2].t=1.8;sfxAt('hm',o.x,o.z);setTimeout(()=>{KO[2].act=0},45000)}if(my){P.mode=20;P.pb=o.i;P.kd=0;P.yaw=o.yaw;P.pv=0;SFX.up();inc('kaper');gain(p?30:10)}}
  else if(k==='pbp'){const o=PB[num(a,0,2,-1)|0];if(!o)return;o.own=null;o.pk=now;o.x=num(b,166,565);o.z=num(c,-180,220);o.yaw=num(d,-9,9);o.v=0}
  else if(k==='pbh'){const o=PB[num(a,0,2,-1)|0];if(o&&!o.own)o.pat=true}
  else if(k==='hupe'){const x=num(a,160,570),z=num(b,-185,225);sfxAt('hupe',x,z,170,1.4);if(my&&x-BGX>120)LAW.s+=.36}
  else if(k==='alp'){const[x,z]=rw(-9.4,-4);if(ds(x,z)<170){sfxAt('alphorn',x,z,190,1.5);if(ds(x,z)<34)setTimeout(()=>sfxAt('jodel',...rw(1.8,3),60),5600);for(let i=0;i<5;i++)setTimeout(()=>puff(x,RY+1.4,z-4.5,2,1.2,1.4,-1,1.6),i*700)}if(my){inc('alp');gain(8);LAW.s+=.55}}
  else if(k==='lawine'){if(now-LAW.t<60)return;LAW.t=now;LAW.cd=now+70;LAW.s=0}
  else if(k==='kan'){const q=KAN[num(a,0,KAN.length-1,-1)|0];if(q){q.on=q.on?0:1;sfxAt('gate',q.x,q.z)}}
  else ev7(e,by)};
function epTick(dt){for(const p of EP){if(p.t<=0)continue;p.t-=dt;p.vy-=13*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;let h=p.t<=0||p.y<gl(p.x,p.z,p.y+.3)+.05||!!aIn(p.x,p.y,p.z,.05);p.o.position.set(p.x,p.y,p.z);p.o.rotation.set(now*7,now*5,0);
    if(!h){const at=(o,H_,R)=>hypot(o.x-p.x,o.z-p.z)<R&&p.y>o.y-.2&&p.y<o.y+H_,own=p.me,G=p.g!==undefined&&NET.host;
      if(own||G){for(let i=0;i<GST.length;i++)if(i!==p.g&&at(GST[i],GST[i].hu?2.1:1.6,.75)){act('ghau',i,p.k);if(own)inc('treff');h=1;break}if(!h&&own)for(const o of KO)if(o.o.visible&&at(o,2.2,.75)){act('khau',o.i);h=1;break}}
      if(!h&&own)for(const r of remotes.values())if(at(r,1.7,.8)){act('kleck',r.id,p.k);inc('treff');gain(8);h=1;break}if(!h&&own&&at({x:YT.x,y:YT.y,z:YT.z},4,2)&&!(YT.fr>now)){YT.fr=now+240;hearts(YT.x,YT.y+4,YT.z,14);SFX.aww();inc('yfr');gain(60);h=1}
      if(!h&&p.g!==undefined&&at(P,1.6,.8)&&!BMO.has(P.mode)){act('kleck',NET.me,p.k);h=1}}
    if(h){p.t=0;p.o.visible=false;const dd=hypot(p.x-P.x,p.z-P.z);sfxAt('klatsch',p.x,p.z);puff(p.x,p.y+.1,p.z,12,2.6,2.6)}}}

// ───────── Netz und Ablauf ─────────
let bAct=[];const bergPack=()=>NET.host&&bAct.some(p=>p.x>150)?[...PB.map(o=>[r2(o.x),r2(o.z),r2(o.yaw%TAU),o.pat?1:0]),...KO.map(o=>[r2(o.x),r2(o.y),r2(o.z),r2(o.yaw%TAU),o.st,r2(o.sp),o.tg?1:0,o.act?1:0]),round(max(0,schl-now))]:null;
let bLa=null;function bergSync(dt){const h=NET.room&&NET.room.peers().find(p=>p.peer===NET.hostId),q=h&&h.presence.bk;if(!Array.isArray(q))return;if(q!==bLa){bLa=q;PB.forEach((o,i)=>{const a=q[i];if(!Array.isArray(a)||o.own||now-(o.pk||-9)<2)return;o.pat=a[3]===1;if(!o.pat){o.x=num(a[0],166,565);o.z=num(a[1],-180,220);o.yaw=num(a[2],-9,9)}});KO.forEach((o,i)=>{const a=q[3+i];if(Array.isArray(a)){o.n_=[num(a[0],160,565),num(a[1],0,130),num(a[2],-180,220),num(a[3],-9,9)];o.st=num(a[4],0,2)|0;o.sp=num(a[5],0,9);o.tg=a[6]===1?1:0;o.act=a[7]===1?1:0}});if(num(q[6],0,30)>1&&schl<now)schl=now+q[6]}
  const k=1-exp(-dt*9);for(const o of KO)if(o.n_){const f=hypot(o.n_[0]-o.x,o.n_[2]-o.z)>10?1:k;o.x=lerp(o.x,o.n_[0],f);o.y=lerp(o.y,o.n_[1],f);o.z=lerp(o.z,o.n_[2],f);o.yaw+=adiff(o.n_[3],o.yaw)*k}}
function bergPose(o,m,kd,gk,es){const u=o.u,on=m===19||m===21||m===4&&kd,k=on?kd||(m===21?3:1):inGk(gk,m)?gk:0,key=k+(on?'a':'b');if(u.gkk!==key){u.gkk=key;if(u.gkm){u.gkm.removeFromParent();u.gkm=null}if(k){u.gkm=mesh(GEARB[k],SHINY);if(on)u.b.add(u.gkm);else{u.gkm.rotation.set(-PI/2+.12,0,.5);u.gkm.position.set(0,.62,-.56);u.gkm.scale.setScalar(.85);u.b.add(u.gkm)}}}
  stackG(o,es);if(es.length&&m===0){u.L.rotation.set(-1.15,0,.12);u.R.rotation.set(-1.15,0,-.12)}
  if(on&&m!==4){u.tilt.rotation.set(-u.gp+(m===21?-.42:u.gt?.22:.05),0,u.gr_);if(m===21){u.b.rotation.y=0;u.gkm.rotation.x=.42;u.gkm.position.set(0,-.34,.1);u.gkm.scale.setScalar(1.3);u.tilt.position.y+=.3;u.L.rotation.set(-.9,0,.3);u.R.rotation.set(-.9,0,-.3)}else if(k===2){u.b.rotation.y=1.2;u.gkm.rotation.y=-1.2;u.L.rotation.z=.9+sin(now*5)*.08;u.R.rotation.z=-.9-sin(now*5)*.08}else{u.b.rotation.y=0;u.L.rotation.set(u.gt?.6:-.35,0,.45);u.R.rotation.set(u.gt?.6:-.35,0,-.45)}}
  else if(on&&k===2)u.gkm.rotation.y=0;else if(on&&k===3)u.gkm.scale.setScalar(1.3);
  if(m===20){u.L.rotation.set(-1.3,0,.1);u.R.rotation.set(-1.3,0,-.1)}if(m===23){u.L.rotation.set(-1.4+sin(now*(u.wig>now?40:5))*.2,0,.1);u.R.rotation.set(-1.4+cos(now*(u.wig>now?40:5))*.2,0,-.1)}if(m===22){u.L.rotation.z=2.7+sin(now*18)*.3;u.R.rotation.z=-2.7-cos(now*18)*.3}if(m===25){u.L.rotation.z=2+sin(now*25)*.6;u.R.rotation.z=-2-sin(now*25)*.6}}
const inGk=(g,m)=>g>0&&g<4&&m===0;
function bergTick(dt){
  ckSync();const pl=bAct=plyr().map(p=>({...p,es:p.id===NET.me?P.es.length:(remotes.get(p.id)?.es||0)})),near=nearB(120)||cam.position.x>60&&!fernW(cam.position.x),ac=pl.some(p=>p.x>150);BGF.visible=cam.position.x>70&&!fernW(cam.position.x)&&cam.position.y>-6;
  if(play){if(P.kd&&![4,19,21].includes(P.mode))P.kd=0;if(P.rsm&&P.mode===2&&!P.swp){const q=exp(-dt*1.5);P.vx*=q;P.vz*=q;if(now>(P.rsT||0)&&P.y-gl(P.x,P.z,P.y)<.3)P.mode=0}if(P.rsm&&P.mode===0){const k=P.rsm;P.rsm=0;if(inG(P.x,P.z)&&P.y>1)mountG(k)}else if(P.mode!==2)P.rsm=0;if(P.mode===3||P.x<160&&P.es.length){if(P.es.length&&rk('ruck'))for(const k of P.es)if(ruPut('e'+k,1))toast(FON[k]+' eingepackt.');P.es=[]}if(P.mode!==19&&P.mode!==21)P.tow=null;if(P.mode!==19&&P.mode!==21&&P.mode!==4)P.surf=0;
    if(!S.s.berg&&inG(P.x,P.z)&&P.y>2){inc('berg');gain(50)}if(P.y>102&&P.mode===0&&!S.s.gipfel)inc('gipfel');skiTrail();
    // Schneekanonen
    for(const k of KAN)if(k.on&&inG(P.x,P.z)){const dx=P.x-k.x,dz=P.z-k.z,s=sin(k.w),c=cos(k.w),f=dx*s+dz*c,l=dx*c-dz*s;if(f>.8&&f<12&&abs(l)<1+f*.22&&P.y-k.y<4&&P.y-k.y>-3&&[0,1,19,21].includes(P.mode)){const q=(P.kd?7:24)*(1-f/13)*dt;P.vx+=s*q;P.vz+=c*q;if(P.mode===0){P.mode=1;P.vx+=s*3;P.vz+=c*3;SFX.brr();inc('kanone')}}}}
  if(NET.host&&ac)koAI(pl,dt);else if(!NET.host)bergSync(dt);
  wut=max(0,wut-dt*.12);pbAll(dt);lawTick(dt);epTick(dt);if(play){slTick(dt)}
  if(!near&&!ac)return;
  cabs.forEach((o,i)=>{const c=gCab(i);o.position.set(c.x,c.y,c.z);const sw=P.mode===18&&P.gc===i&&P.gsw?exp(-(now-P.gsw)*.9)*sin((now-P.gsw)*5)*.3:0;o.rotation.set(sin(ck()*.9+i)*.02,c.yaw,sw,'YXZ')});
  if(!BGF.visible)return;
  pisteVor();drawKo(dt);skfTick(dt);leuTick(dt);pisteTick(dt);yetiTick(dt);dogTick(dt);if(now>(slB.n||0)){slB.n=now+1;slBoard()}
  FOO.forEach((f,i)=>{f.o.visible=f.t<=now;if(f.k<7&&f.o.visible&&Math.random()<dt*.5&&nearB(40))puff(f.x,f.y+.35,f.z,1,.15,.6,-.5,1.1)});
  GST.forEach((g,i)=>{if((g.x-cam.position.x)**2+(g.z-cam.position.z)**2>9000){g.o.visible=false;return}g.o.visible=true;const f=schl>now;const hh=g.kt>now;if(g.hu){g.sl=max(0,(g.sl||0)-dt);const e=sin(now*(1.1+i*.13)+i*2)>.55;g.ar[1].rotation.set(g.sl>0?-2.6+(.4-g.sl)*5:hh?-2.7:f?-2.2+sin(now*9+i)*.5:e?-1.9+sin(now*5)*.12:-1.15,0,e||hh?-.35:.12);g.ar[0].rotation.set(hh?-2.7:f?-2.2-sin(now*9+i)*.5:-1.1,0,hh?.35:-.12);{const v=2.4-(g.kt-now);g.o.rotation.x=hh?(g.ka===0?(v<1.2?.95*sst(0,.15,v):-.3):-.25):0;if(hh&&g.ka===0&&v<1.2&&Math.random()<dt*22)puff(g.x+sin(g.yaw)*.7,g.y+1.1,g.z+cos(g.yaw)*.7,1,1.6,2);if(hh&&g.ka===1)g.o.rotation.y+=dt*15*(1-v/2.4)}g.o.rotation.z=sin(now*1.3+i)*.03}else posePenguin(g.o,hh?2:0,f?1:0,0,0,dt,now+i);g.o.position.y=g.y+(f?abs(sin(now*7+i))*.18:0);if(f&&NET.host&&ac&&now>(g.nx||0)){g.nx=now+1.6+Math.random()*3;const q=pick([...pl.filter(p=>inRe(p.x,p.z,8)),...GST.filter(o=>o!==g)]);if(q){const dx=q.x-g.x,dz=q.z-g.z,d=hypot(dx,dz)||1,v=min(13,5+d*.8),t=d/v;g.yaw=atan2(dx,dz);act('es',floor(Math.random()*8),r2(g.x+dx/d*.8),r2(g.y+1.2),r2(g.z+dz/d*.8),r2(dx/d*v),r2((q.y+.6-g.y-1.2)/t+6.5*t),r2(dz/d*v),i);g.hu?g.sl=.4:g.o.u.slap=.3}}g.o.rotation.y+=adiff(g.yaw,g.o.rotation.y)*dt*8});
  for(const k of KAN)if(k.on&&hypot(k.x-P.x,k.z-P.z)<70){for(let i=0;i<2;i++)if(Math.random()<dt*30){const s=sin(k.w),c=cos(k.w),j=PA.i=(PA.i+1)%PN;PA.p.set([k.x+s*.9,k.y+2.8,k.z+c*.9],j*3);PA.v.set([s*11+(Math.random()-.5)*4,4+Math.random()*2,c*11+(Math.random()-.5)*4],j*3);PA.l[j]=1.5;PA.g[j]=6}}
  for(let i=0;i<TRE.length;i++){const t=TRE[i];if(t.t){const a=now-t.f;if(now>t.t){t.t=0;t.o.off=0;setTree(i,0)}else if(a<1.2)setTree(i,min(1,(a/1.1)**2)*.98)}else if(t.w){const a=now-t.w;if(a>1){t.w=0;setTree(i,0)}else setTree(i,sin(a*22)*.05*(1-a))}}
  if(avatar&&play){const u=avatar.u;u.gp=P.pitch;u.gr_=P.roll;u.gt=P.sp>9&&I.y>.6;bergPose(avatar,P.mode,P.kd,S.gk|0,P.es);if(P.mode===20||P.mode===24||P.mode===18)avatar.visible=true}
  for(const r of remotes.values())if(r.o&&r.x>150){const u=r.o.u;u.gp=r.pitch;u.gr_=r.roll;u.gt=r.sp>12;bergPose(r.o,r.mode,r.kd|0,r.gk|0,Array(min(5,r.es|0)).fill(r.ek|0))}
  {const o=P.tow!=null&&PB[P.tow];rope.visible=!!o;if(o){const a=rope.geometry.attributes.position;a.setXYZ(0,o.x-sin(o.yaw)*2.6,o.y+1,o.z-cos(o.yaw)*2.6);a.setXYZ(1,P.x,P.y+.7*scl(),P.z);a.needsUpdate=true}}
}
