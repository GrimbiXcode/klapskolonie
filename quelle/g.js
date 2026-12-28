// ═════════ Forschungsstation ═════════
// Lokale Koordinaten: Ursprung RS. Offene Seite des Labors zeigt nach −x.
const inR=(x,z,r=22)=>hypot(x-RS[0],z-RS[1])<r,inLab=(x,z)=>x-RS[0]>6&&x-RS[0]<12.3&&abs(z-RS[1])<6.8;
const RM=(x=0,y=0,z=0,rx=0,ry=0,rz=0,a=1,b=a,c=a)=>M4(RS[0]+x,FY+y,RS[1]+z,rx,ry,rz,a,b,c),rb=(w,h,d,x,y,z,c,rx=0,ry=0,rz=0)=>[RBX(w,h,d),c,RM(x,y,z,rx,ry,rz)];
const cyl=(a,b,h,n=14)=>CYL(a,b,h,n);
const rbox=(x0,x1,z0,z1,w=0,p=-1)=>FB.push({x0:RS[0]+x0,x1:RS[0]+x1,z0:RS[1]+z0,z1:RS[1]+z1,w,p});
rbox(12.2,12.8,-7.3,7.3,1);rbox(5.7,12.8,-7.3,-6.8,1);rbox(5.7,12.8,6.8,7.3,1);rbox(5.7,6.2,-7.3,-3.2,1);rbox(5.7,6.2,3.2,7.3,1);
rbox(1.6,4.6,11.6,14.4);rbox(-4.6,-1.8,13,15.6);rbox(2.2,5,-13.4,-11.8);rbox(1.4,2.7,5.9,7.1);rbox(14.1,14.9,-11.4,-10.6);
const RP0=PROP.length,resG=new T.Group();scene.add(resG);
const rprop=(k,x0,x1,z0,z1,parts,glow)=>{const p={k,s:1,x:RS[0]+(x0+x1)/2,z:RS[1]+(z0+z1)/2,br:0,fy:FY,o:new T.Group()};PROP.push(p);rbox(x0,x1,z0,z1,0,PROP.length-1);p.o.position.set(p.x,FY,p.z);if(parts)p.o.add(mesh(merge(parts),FAB));if(glow)p.o.add(mesh(merge(glow),GLOW,false));resG.add(p.o);return p};
const ALU='#aeb8cc',ORA='#ff7a1a',DUN='#2a3355',papC='#fdfdf6';
// Computerplatz, Kaffee, Eiskerne, Papiertisch, Kisten, Antenne, Wetterstation, Radio
const pPC=rprop('c',11,12.1,-4.4,1.4,[[RBX(1.1,.1,5.8),'#e9edf5',M4(0,.95,0)],...[-2.7,2.7].map(z=>[RBX(1,.9,.1),ALU,M4(0,.45,z)]),...[-1.9,-.4,1.2].flatMap((z,i)=>[[RBX(.08,.62,.95),DUN,M4(.2,1.45,z,0,0,0)],[RBX(.25,.2,.2),DUN,M4(.25,1.08,z)],[RBX(.3,.04,.7),'#c9d1e2',M4(-.25,1.02,z)]])],[-1.9,-.4,1.2].map((z,i)=>[RBX(.02,.52,.85),p=>{const f=.5+.32*sin(p.z*(9+i*5)+i);return abs(p.y-1.2-f*.5)<.12?hdr(.4,3,1.4):[hdr(.1,.5,.9),hdr(.12,.7,.6),hdr(.5,.3,.9)][i]},M4(.14,1.45,z)]));
const pCof=rprop('e',8,9.4,5.5,6.6,[[RBX(1.4,.9,1.05),'#8b5a3a',M4(0,.45,0)],[RBX(.6,.7,.55),'#c4283c',M4(-.3,1.25,.1)],[RBX(.62,.14,.7),DUN,M4(-.3,1.65,.05)],[cyl(.13,.1,.22),'#5b3a28',M4(-.3,1.08,-.28)],[cyl(.1,.08,.18),'#fff',M4(.35,.99,-.1)],[cyl(.1,.08,.18),'#ffd23d',M4(.55,.99,.15)]]);
const pCore=rprop('k',7.6,10.8,-6.7,-5.8,[...[-1.5,1.5].map(x=>[RBX(.1,1.7,.8),ALU,M4(x,.85,0)]),[RBX(3.1,.08,.8),ALU,M4(0,.35,0)],[RBX(3.1,.08,.8),ALU,M4(0,1.05,0)]]);
pCore.top=mesh(merge(Array.from({length:12},(_,i)=>[cyl(.11,.11,.62,12),p=>mixc('#dff6ff','#4fb7e6',.5+.5*sin(p.y*21+i*2)),M4(-1.25+(i%6)*.5,(i<6?.7:1.4),0)])),SHINY);pCore.o.add(pCore.top);
const pPap=rprop('p',-1.1,1.1,2.4,3.6,[[RBX(2.2,.08,1.2),'#e9edf5',M4(0,.9,0)],...[-1,1].flatMap(a=>[-1,1].map(b=>[cyl(.035,.035,.9,8),ALU,M4(a,.45,b*.5)]))]);
pPap.top=mesh(merge([...Array.from({length:7},(_,i)=>[RBX(.42,.03,.56),i%3?papC:'#cfe6ff',M4(-.55+(i%2)*.03,.96+i*.032,.05,0,i*.13,0)]),[RBX(.4,.03,.55),'#8b5a3a',M4(.6,.96,-.1,0,.4)],[RBX(.33,.02,.42),papC,M4(.6,.985,-.1,0,.4)]]),FAB);pPap.o.add(pPap.top);
const pBox=rprop('x',-7.1,-4.9,8,10.2,[...KIST(1.9,1.1,1.9,'#3f8fd0',M4(.02,0,.02)),...KIST(.9,.82,.9,'#ffb52e',M4(-.48,1.13,-.3,0,.4)),...KIST(.82,.78,.82,'#e2523f',M4(.5,1.13,.32,0,.85))]);
const pDish=rprop('d',-5.7,-4.3,-11.7,-10.3,[[cyl(.16,.3,2,12),ALU,M4(0,1,0)],[RBX(1.2,.2,1.2),DUN,M4(0,.1,0)]]);
pDish.top=new T.Group();pDish.top.position.y=2.1;{const g=new T.SphereGeometry(1.7,34,14,0,TAU,0,.95);pDish.top.add(mesh(merge([[g,'#f4f6fb',M4(0,-1.35,0)],[new T.TorusGeometry(1.38,.05,8,44),ORA,M4(0,-.36,0,PI/2)],[cyl(.03,.03,1.4,6),ALU,M4(0,-.3,0)],[SPH,'#e2523f',M4(0,-1,0,0,0,0,.14)]]),(()=>{const m=FAB.clone();m.side=T.DoubleSide;m.onBeforeCompile=FAB.onBeforeCompile;m.customProgramCacheKey=FAB.customProgramCacheKey;return m})()));pDish.o.add(pDish.top)}
const pWet=rprop('w',-11.5,-10.5,3.5,4.5,null);pWet.top=new T.Group();pWet.o.add(pWet.top);
pWet.top.add(mesh(merge([[cyl(.05,.07,3,10),'#fff',M4(0,1.5,0)],...[0,1,2].map(i=>[cyl(.03,.03,1.3,6),ALU,M4(cos(i*2.1)*.3,.5,sin(i*2.1)*.3,sin(i*2.1)*-.5,0,cos(i*2.1)*.5)]),[RBX(.55,.6,.45),'#fff',M4(0,1.4,.3)],...[0,1,2,3].map(i=>[RBX(.6,.04,.5),ALU,M4(0,1.2+i*.14,.3)]),[RBX(.8,.5,.04),'#1c3f8a',M4(0,2.1,.2,-.6)]]),FAB));
pWet.g=new T.Group();pWet.g.position.y=3.05;pWet.top.add(pWet.g);pWet.g.add(mesh(merge([0,1,2].flatMap(i=>{const a=i*TAU/3;return[[cyl(.015,.015,.5,5),ALU,M4(cos(a)*.25,0,sin(a)*.25,0,-a,PI/2)],[SPH,ORA,M4(cos(a)*.5,0,sin(a)*.5,0,0,0,.11)]]})),FAB));
const pRad=rprop('r',-.6,.6,-4.5,-3.5,[[RBX(1.1,.6,.9),'#a8693c',M4(0,.3,0)]]);pRad.top=mesh(merge([[RBX(.95,.5,.32),'#e2263f',M4(0,.25,0)],...[-1,1].flatMap(s=>[[cyl(.17,.17,.05,22),'#1a1d2e',M4(s*.27,.24,.17,PI/2)],[cyl(.08,.08,.07,16),'#ffd23d',M4(s*.27,.24,.175,PI/2)]]),[new T.TorusGeometry(.3,.03,8,20,PI),'#1a1d2e',M4(0,.5,0)],[cyl(.012,.012,.7,5),'#fff',M4(.38,.8,-.1,0,0,-.35)]]),SHINY);pRad.top.position.y=.6;pRad.top.rotation.y=PI;pRad.o.add(pRad.top);
const RFULL=6,rBroken=()=>PROP.reduce((n,p)=>n+(p.s===1&&p.k!=='r'&&p.br>0?1:0),0);
{ // Labor, Zelte, Motorschlitten, Windrad, Fahne
  const g=[],e=[],Sn='#f3f5ff',R='#d8402f',W='#eef1f7';
  g.push(rb(.3,3.4,14.6,12.65,1.7,0,R),rb(.3,3.4,14.4,12.35,1.7,0,W));for(const s of[-1,1])g.push(rb(7,3.4,.25,9.25,1.7,s*7.17,R),rb(6.6,3.4,.25,9.25,1.7,s*6.93,W),rb(.25,3.4,4.1,5.83,1.7,s*5.25,R),rb(.25,3.4,4.1,6.07,1.7,s*5.25,W),rb(.34,3.4,.2,5.95,1.7,s*3.2,'#ffd23d'));
  g.push(rb(.6,.5,6.4,5.95,3.15,0,'#ffd23d'),rb(7.4,.25,15,9.25,3.52,0,DUN),rb(6.3,.03,13.8,9.2,.02,0,'#7d8aa8'));for(let i=0;i<30;i++)g.push([CYL(.05,.05,3.1,8,.01),'#c23a2b',RM(12.8,1.75,-6.9+i*.476)]);
  {const s=RBX(7.6,.4,15.2,18,2,34),p=s.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>0)p.setY(i,p.getY(i)+wob(p.getX(i)*5,p.getZ(i)*4)*.16-.15*sst(3.3,3.8,abs(p.getX(i)))-.15*sst(7,7.6,abs(p.getZ(i))));s.computeVertexNormals();g.push([s,Sn,RM(9.25,3.85,0)])}
  for(const z of[-5.2,5.2]){e.push(rb(.04,1,1.7,5.68,1.9,z,WARM));g.push(rb(.08,.08,1.9,5.66,2.45,z,Sn),rb(.08,.08,1.9,5.66,1.35,z,Sn))}for(const s of[-1,1])for(const x of[7.8,10.6]){e.push(rb(1.5,1,.04,x,1.9,s*7.32,WARM))}
  for(const z of[-3.2,3.2]){e.push(rb(.25,.06,2.4,9,3.33,z,hdr(4,4.4,5)))}
  // Zelte
  for(const[x,z,c,ry]of[[3.1,13,ORA,.3],[-3.2,14.3,'#ffc22e',-.2]]){const t=new T.SphereGeometry(1.65,8,8,0,TAU,0,PI/2);const m=RM(x,0,z,0,ry,0);g.push([t,p=>floor((atan2(p.x-RS[0]-x,p.z-RS[1]-z)-ry)/TAU*8+20)%2?c:mixc(c,'#ffffff',.35),m.clone().multiply(M4(0,0,0,0,0,0,1,1.05,1))],[new T.SphereGeometry(.62,16,10,0,TAU,0,PI/2),DUN,m.clone().multiply(M4(0,0,-1.28,0,0,0,1,1.7,.65))]);for(let i=0;i<4;i++)g.push([cyl(.015,.015,1.5,4),'#fff',m.clone().multiply(M4(cos(i*PI/2+.8)*1.85,.35,sin(i*PI/2+.8)*1.85,sin(i*PI/2+.8)*-1,0,cos(i*PI/2+.8)*1))])}
  // Motorschlitten
  {const m=mesh(merge(MSCH()),SHINY);RM(3.6,-.02,-12.6,0,.1).decompose(m.position,m.quaternion,m.scale);resG.add(m)}for(const[G,c,m]of LABX())g.push([G,c,RM().multiply(m||M4())]);
  // Kühlbox und Fahne
  g.push(rb(1.2,.6,.8,2.05,.32,6.5,'#2f9bdb'),rb(1.25,.16,.85,2.05,.68,6.5,'#ffffff'));g.push([cyl(.05,.05,4.4,8),ALU,RM(-13,2.2,-2)],[SPH,'#ffd23d',RM(-13,4.45,-2,0,0,0,.1)]);
  g.push([cyl(.12,.2,7,14),'#f4f6fb',RM(14.5,3.5,-11)],[LOFT([[-.55,.34,.34,0],[-.2,.46,.44,0],[.5,.42,.4,0],[.75,.2,.22,0]],18).rotateY(PI/2),'#f4f6fb',RM(14.5,7,-11)]);
  // Kabel, Fässer, Fähnchenreihe
  for(let i=0;i<4;i++)g.push([cyl(.3,.3,.85,20),i%2?ORA:'#2f7bff',RM(13.8+(i%2)*.65,.42,4+i*.55)]);for(let i=0;i<9;i++){const a=2.35+i*.2;g.push([cyl(.02,.02,.9,5),ALU,RM(cos(a)*18,.45,sin(a)*18)],[RBX(.3,.2,.02),i%2?'#ff3b4e':'#ffb52e',RM(cos(a)*18+.15,.8,sin(a)*18)])}
  resG.add(mesh(merge(g),FAB),mesh(merge(e),GLOW,false));
}
const flag=(()=>{const g=new T.PlaneGeometry(1.5,.95,14,6);g.translate(.75,0,0);const m=new T.Mesh(merge([[g,p=>hypot(p.x-.75,p.y)<.27?'#fff':'#2f7bff']]),patch(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.8}),'fahne',{vert:'transformed.z+=sin(t*5.+position.x*4.)*.13*position.x;'}));m.position.set(RS[0]-13,FY+3.85,RS[1]-2);m.castShadow=true;resG.add(m);return m})();
const rotor=mesh(WROT(),SHINY);rotor.position.set(RS[0]+13.85,FY+7,RS[1]-11);rotor.rotation.y=-PI/2;resG.add(rotor);

// ───────── Wetterballon ─────────
const BAG=merge([[(()=>{const g=new T.SphereGeometry(1,72,22),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y<0){const k=1-.35*y*y;p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k);p.setY(i,y*1.25)}}g.computeVertexNormals();return g})(),p=>floor((atan2(p.x,p.z)/TAU+.5)*12)%2?'#ff5a36':'#fff6ea',M4(0,3.9,0,0,0,0,1.15)],[cyl(.012,.012,1.7,4),'#fff',M4(0,1.75,0)],[RBX(.3,.24,.3),'#fff',M4(0,2.45,0)],[SPH,ORA,M4(0,2.45,.17,0,0,0,.05)]]);SHARED.add(BAG);
const BPOS=[RS[0]-9,RS[1]-5.5];let bagT=0;const bagA=mesh(BAG,SHINY);bagA.position.set(BPOS[0],FY+.05,BPOS[1]);resG.add(bagA);
function balloonTick(dt,wx,wz,mv){
  P.sp=0;P.vy=lerp(P.vy,4.4,dt*1.3);P.vx=lerp(P.vx,wx*mv*5+sin(now*.3)*.8,dt*1.2);P.vz=lerp(P.vz,wz*mv*5+cos(now*.23)*.8,dt*1.2);const nx=P.x+P.vx*dt,nz=P.z+P.vz*dt;if(H(nx,nz)<P.y+.5){P.x=nx;P.z=nz}P.y+=P.vy*dt;P.roll=sin(now*1.2)*.5;if(mv)P.yaw+=adiff(atan2(wx,wz),P.yaw)*dt*3;
  if(P.y>FY+36||I.jp||I.dp){SFX.pop();confetti(P.x,P.y+3.8,P.z,30,5);act('popp');P.vy=1;toAir(.3);P.launch=true;inc('flug')}
}


// ───────── Beutestücke zum Anziehen ─────────
const WEAR=[null,
 merge([[new T.SphereGeometry(.315,26,14,0,TAU,0,PI/2),p=>floor((p.y-1.1)*17)%2?'#fff':'#2f7bff',M4(0,1.16,0,-.12)],[new T.TorusGeometry(.305,.055,10,30),'#1c3f8a',M4(0,1.17,.01,PI/2-.12)],[SPH,'#fff',M4(0,1.5,-.05,0,0,0,.09)]]),
 merge([...[-1,1].flatMap(s=>[[cyl(.095,.095,.03,24),'#0a0d1c',M4(s*.12,1.13,.285,PI/2-.05,0,s*.2)],[new T.TorusGeometry(.095,.018,8,24),'#ff3b6b',M4(s*.12,1.13,.295,-.05,s*.2)],[RBX(.02,.03,.32),'#ff3b6b',M4(s*.255,1.14,.14,0,s*.25)]]),[RBX(.06,.025,.03),'#ff3b6b',M4(0,1.14,.3)]]),
 merge([[new T.TorusGeometry(.31,.035,10,30,PI),'#1a1d2e',M4(0,1.1,-.02)],...[-1,1].flatMap(s=>[[cyl(.12,.12,.08,22),'#ffd23d',M4(s*.32,1.09,-.02,0,0,PI/2)],[cyl(.09,.09,.1,18),'#1a1d2e',M4(s*.31,1.09,-.02,0,0,PI/2)]])]),
 merge([[cyl(.17,.13,.34,24),'#e2263f',M4(0,1.5,-.02,-.1)],[new T.TorusGeometry(.1,.025,8,18),'#e2263f',M4(.19,1.5,-.02)],[cyl(.15,.15,.02,20),'#4a2d1e',M4(0,1.665,-.037,-.1)]]),
 merge([[RBX(.3,.2,.13),'#1a1d2e',M4(0,.6,.55,-.15)],[cyl(.08,.08,.12,22),ALU,M4(0,.6,.66,PI/2-.15)],[cyl(.06,.06,.13,20),'#6fc6ff',M4(0,.6,.665,PI/2-.15)],[new T.TorusGeometry(.34,.018,6,36),'#e2263f',M4(0,.76,.18,PI/2-.75,0,0,.95,1.2,1)]])];
const RINGG=merge([[new T.TorusGeometry(.075,.028,8,20),hdr(.3,2.2,.5),M4(.15,.13,.06,PI/2)]]);WEAR.forEach(g=>g&&SHARED.add(g));SHARED.add(RINGG);
function dress(o,w,ring){const b=o.u.b,ch=o.u.st===0;if(WEAR[w]){const m=mesh(WEAR[w],SHINY),q=o.u.q;if(q){const h=w===5?q.cam:w===2||w===3?q.eye:q.hat;m.scale.setScalar(h[0]);m.position.set(0,h[1],h[2])}else if(ch){m.scale.setScalar(1.28);m.position.set(0,w===5?-.16:-.31,w===5?-.06:-.03);if(w===2)m.position.z=.035}b.add(m)}if(ring)b.add(mesh(RINGG,GLOW,false));return o}
const ISPOT=[null,[0,.95,3.3],[10.75,1.05,.6],[10.75,1.05,-3.9],[8.9,.95,5.6],[-3.6,1.45,7.4]].map(a=>a&&[RS[0]+a[0],FY+a[1],RS[1]+a[2]]);
const items=ISPOT.map((s,i)=>{if(!s)return null;const m=mesh(WEAR[i],SHINY);m.scale.setScalar(.95);const c=i===5?.6:i===4?1.33:i===1?1.13:1.03;const g=new T.Group();m.position.y=-c*.95;if(i===5)m.position.z=-.5;g.add(m);g.position.set(...s);resG.add(g);return g});
{const g=[0,1,2].map(i=>[cyl(.02,.03,1.45,6),DUN,M4(cos(i*2.1)*.25,.68,sin(i*2.1)*.25,sin(i*2.1)*-.36,0,cos(i*2.1)*.36)]);const m=mesh(merge(g),FAB);m.position.set(ISPOT[5][0],FY,ISPOT[5][2]);resG.add(m)}

// ───────── Herzen ─────────
const HEN=60,heM=(()=>{const s=new T.Shape();s.moveTo(0,-.5);s.bezierCurveTo(-.9,.1,-.5,.7,0,.3);s.bezierCurveTo(.5,.7,.9,.1,0,-.5);const g=new T.ExtrudeGeometry(s,{depth:.16,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:3});const m=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:hdr(2.4,.25,.6)}),HEN);m.frustumCulled=false;for(let i=0;i<HEN;i++)hideI(m,i);scene.add(only1(m));return m})(),he=Array.from({length:HEN},()=>({t:0}));let heI=0;
function hearts(x,y,z,n){for(let i=0;i<n;i++)he[heI=(heI+1)%HEN]={x:x+(Math.random()-.5)*.7,y:y+Math.random()*.3,z:z+(Math.random()-.5)*.7,t:1.3+Math.random()*.6,p:Math.random()*9}}

// ───────── Forscherteam ─────────
const sbx0=(w,h,d,x,y,z,c)=>[RBX(w,h,d),c,M4(x,y,z)];
const HUM=[['#e8542f','#1f2b52','#ffd23d'],['#1f8fd6','#2a2f45','#ff6f9c'],['#ffb52e','#33406e','#22a86b'],['#7a4fd0','#22304f','#ff7a1a'],['#1c2442','#1c2442','#1c2442'],['#3f6fb0','#2a3a5c','#cf2c1e'],['#f6f7fb','#30364d','#f6f7fb'],['#ffb52e','#1c2442','#1c2442']].map(([C,B,K],n)=>{
  const sk=['#f2c09a','#8d5a3c','#e8ac84','#c98a62','#f0c4a4','#e0a078','#edb594','#7a4a32'][n],hr=['#6b3f22','#1a1418','#e0b050','#3a2a24','#c96a2a','#9aa0ac','#2a1a14','#1a1418'][n];
  const H_=HBAS(C,B,K,sk,hr,{lang:n===0||n===3,jo:[mixc(C,'#ffffff',.55),C,B,C,C,C,C,C][n],schuh:['#3a2a24','#2a2f45','#5b3a28','#3a2a24','#10131f','#3a2a24','#2a2f45','#1c2442'][n]}),pa=[...H_.b,...H_.f];
  if(n!==4&&n!==6)pa.push(...H_.h,...MUTZ(K,n%3===2));else pa.push(...H_.h);if(n<4)pa.push([LOFT([[-.27,.38,.12,0,3],[-.2,.44,.2,0,3],[.18,.42,.2,0,3],[.27,.3,.12,0,3]],18),B,M4(0,1.16,-.34,-PI/2)],[LOFT([[-.1,.26,.06,0,3],[0,.3,.1,0,3],[.1,.26,.06,0,3]],14),K,M4(0,1.05,-.465,-PI/2)],...[-1,1].map(q=>[TUB([[q*.16,1.44,-.2],[q*.19,1.47,.05],[q*.2,1.3,.27],[q*.22,1.0,.2],[q*.2,.92,-.2]],.024,6),mixc(B,'#ffffff',.15)]));
  if(n===4)pa.push([cyl(.34,.27,.17,28),'#f6f7fb',M4(0,2.12,0,-.08)],[sph(20,8),'#0a0d1c',M4(0,1.95,.2,.25,0,0,.25,.03,.18)],[SPH,'#ffd23d',M4(0,2.03,.27,0,0,0,.05)]);if(n===6)pa.push([cyl(.27,.25,.42,26),'#fff',M4(0,2.2,-.02)],[sph(22,14),'#fff',M4(0,2.44,-.02,0,0,0,.36,.2,.36)],sbx0(.5,.75,.05,0,1.02,.3,'#dfe6f2'));if(n===5||n===6)pa.push([SPH,hr,M4(.07,1.7,.245,0,0,-.3,.09,.035,.04)],[SPH,hr,M4(-.07,1.7,.245,0,0,.3,.09,.035,.04)]);
  if(n===2)pa.push([LOFT([[-.09,.16,.05,0],[0,.27,.13,0],[.1,.3,.16,0]],16),hr,M4(0,1.665,.13,-PI/2+.15)]);if(n===1||n===3)for(const s of[-1,1])pa.push([new T.TorusGeometry(.062,.011,8,22),'#1a1d2e',M4(s*.087,1.795,.232,0,s*.25)],[TUB([[s*.15,1.8,.21],[s*.21,1.8,.08],[s*.235,1.79,-.02]],.008,5),'#1a1d2e']);
  return{b:merge(pa),a:H_.arm,l:H_.leg}});
const CAMG=merge([[RBX(.3,.2,.14),'#1a1d2e',M4(0,0,0)],[cyl(.075,.09,.2,20),'#30364d',M4(0,0,.15,PI/2)],[RBX(.12,.08,.1),'#1a1d2e',M4(0,.13,0)]]);
const RES=['Ingrid','Amadou','Lasse','Dr. Vera'].map((n,i)=>{const[x,z]=[[3,0],[-7,2],[8.8,2],[-2,-8]][i],o={i:16+i,k:'f',n,x:RS[0]+x,y:FY,z:RS[1]+z,vx:0,vy:0,vz:0,yaw:i*2,st:0,t:i*1.3,sp:0,slap:0,c:0,tg:0,ph:0,pitch:0,m:0,fc:4+i*5,cu:i*6,pt:0,home:[0,0],ls:0};
  const g=o.o=new T.Group(),b=o.b=new T.Group();g.add(b);b.add(mesh(HUM[i].b));o.p=[[HUM[i].a,.325,1.36],[HUM[i].a,-.325,1.36],[HUM[i].l,.15,.68],[HUM[i].l,-.15,.68]].map(([q,x,y])=>{const m=mesh(q);m.position.set(x,y,0);b.add(m);return m});o.cm=mesh(CAMG);o.cm.position.set(0,1.74,.42);b.add(o.cm);o.fl=new T.Mesh(SPH,new T.MeshBasicMaterial({color:hdr(30,30,34)}));o.fl.scale.setScalar(.16);o.fl.position.set(0,1.95,.45);o.fl.visible=false;b.add(o.fl);g.scale.setScalar(1.06);scene.add(g);
  o.lb=label(n,'#d6ecff');scene.add(o.lb);o.ex=label('!','#ff3b4e');o.ex.scale.set(6,1.2,1);o.ex.visible=false;scene.add(o.ex);NPC.push(o);return o});
const RROAM=[[-2,0],[3.5,3],[8.8,0],[9.5,3.5],[8.5,-4],[-8,6],[-8.5,-2],[-3,-8],[-4,5],[2,9],[-12,1],[0,-7],[4.500,-5]].map(([a,b])=>[RS[0]+a,RS[1]+b]);
function walkR(o,x,z,v,dt){const a=atan2(x-o.x,z-o.z)+(o.dv||0);o.yaw+=adiff(a,o.yaw)*min(1,dt*7);o.sp=v;const X=o.x,Z=o.z;o.x+=sin(a)*v*dt;o.z+=cos(a)*v*dt;o.vx=o.vz=0;collide(o,.4);
  // Hängt jemand fest, weicht er seitlich aus
  if(hypot(o.x-X,o.z-Z)<v*dt*.45){o.sk=(o.sk||0)+dt;if(o.sk>.25){o.dv=(o.dv?-o.dv:(o.i%2?1:-1))*1.25;o.sk=0;o.dt=now+.9}}else if(now>(o.dt||0))o.dv=0;return hypot(x-o.x,z-o.z)}
const dancing=()=>pRad.br>now;
function resAI(o,pl,dt){
  o.m=max(0,o.m-dt*1.3);
  if(o.st===2){const w=glide(o,dt,1.5);collide(o,.4,1);o.sp=hypot(o.vx,o.vz);if(o.t<0&&(o.sp<.7||w)){o.st=0;o.t=1.1;if(w||!inR(o.x,o.z,24)){o.x=RS[0]-14;o.z=RS[1]}}return}
  o.y=H(o.x,o.z);for(const r of RES)if(r!==o&&r.st!==2){const a=o.x-r.x,b=o.z-r.z,d=hypot(a,b);if(d<1.15&&d>.01){o.x+=a/d*dt*1.6;o.z+=b/d*dt*1.6}}
  if(o.st===8){const q=pl.find(p=>p.id===o.tg);if(q&&q.mode===9)o.seen=now;if(!q||now-o.seen>2.5){o.st=0;o.tg=0;return}if(walkR(o,RS[0]-16.5,RS[1]+1.5,2.9,dt)<.9||now>o.ct){act('setz',o.tg);o.st=6;o.t=1.6;o.tg=0;o.sp=0;o.cu=now+15}return}
  if(dancing()){o.st=7;o.sp=0;o.m=0;o.t=.5;return}if(o.st===7)o.st=0;
  const fan=max(0,...pl.map(p=>hypot(p.x-o.x,p.z-o.z)<24?p.pr||0:0));let q=null,bd=14+fan*4;for(const p of pl){if(p.mode===3||p.mode>5||p.y>FY+4||!inR(p.x,p.z,21))continue;const d=hypot(p.x-o.x,p.z-o.z);if(d<bd){bd=d;q=p}}
  if(o.m>=100+fan*35||o.st===4){if(o.st!==4){o.st=4;o.at=now+13;o.t=.6}if(!q||now>o.at){o.st=0;o.m=45;return}o.yaw+=adiff(atan2(q.x-o.x,q.z-o.z),o.yaw)*min(1,dt*8);if(o.t>0){o.sp=0;return}walkR(o,q.x,q.z,4.7,dt);
    if(hypot(q.x-o.x,q.z-o.z)<1.2&&abs(q.y-o.y)<1.2&&!q.pk){act('heb',q.id,o.i);o.st=8;o.tg=q.id;o.seen=now;o.ct=now+22;for(const r of RES)r.m=0}return}
  const face=()=>{o.yaw+=adiff(atan2(q.x-o.x,q.z-o.z),o.yaw)*min(1,dt*6);o.sp=0};
  if(o.st===5){if(!q){o.st=0;return}face();if(o.t<0){act('foto',q.id,o.i);o.fc=now+(16+Math.random()*14)*(1-fan*.24);o.st=0;o.t=1.6}return}
  if(o.st===6){if(o.t<0){o.st=0;o.t=.5}return}
  if(q&&bd<9&&bd>2&&now>o.fc&&los(o.x,o.z,q.x,q.z)){o.st=5;o.t=1.5;return}
  if(q&&(now>o.cu||fan&&bd>2.4)){if(bd>2){o.st=1;if(o.t<-14&&!fan){o.cu=now+8;o.t=1}walkR(o,q.x,q.z,2.3+fan*.75,dt);o.pt=0}else{face();o.st=0;if(q.sp<.5){o.pt+=dt;if(o.pt>.5){act('pet',q.id,o.i);o.st=6;o.t=2.6;o.pt=0;o.cu=now+14+Math.random()*12}}}return}
  if(o.st===1){if(walkR(o,o.tx,o.tz,1.6,dt)<.8||o.t<-14){o.st=0;o.t=1.5+Math.random()*4}}else{o.sp=0;if(o.t<0){o.st=1;o.t=0;[o.tx,o.tz]=pick(RROAM)}}
}
const annoy=(x,z,a,r=15)=>{for(const o of RES)if(hypot(o.x-x,o.z-z)<r)o.m+=a};
function drawRes(o,dt){
  const g=o.o,n=near2(o);g.position.set(o.x,o.y,o.z);g.rotation.y=o.yaw;if(o.st!==o.ls){if(o.ls===2&&o.st!==4&&n<3000){hearts(o.x,o.y+2.3,o.z,3);sfxAt('aww',o.x,o.z)}o.ls=o.st}
  o.lb.position.set(o.x,o.y+2.85,o.z);o.lb.visible=n<450&&o.st!==4;o.ex.visible=o.st===4&&n<2500;o.ex.position.set(o.x,o.y+3+abs(sin(now*8))*.2,o.z);if(n>14000){g.visible=false;return}g.visible=true;blob(o.x,o.y,o.z,.55);if(!inLab(o.x,o.z))trail(o,o.x,o.y,o.z,o.yaw,0,o.sp,1.15);
  o.ph+=dt*(2+o.sp*2.5);const w=min(1,o.sp/2),s=sin(o.ph)*w,[a,b,c,d]=o.p,k=min(1,dt*9);let ax=-s*.7,bx_=s*.7,az=.18,bz=-.18,rx=0,y=abs(cos(o.ph))*.05*w,cx=s*.7,dx=-s*.7,rz=0;
  o.cm.visible=o.st===5||now<(o.ft||0);o.fl.visible=now<(o.ft||0)-.25;
  if(o.st===2){rx=-PI/2;y=.3;az=1.6+sin(now*17)*.3;bz=-az;cx=dx=.3}
  else if(o.st===4){ax=-2.6+s*.3;bx_=-2.6-s*.3}
  else if(o.st===5||now<(o.ft||0)){ax=bx_=-1.75;az=-.35;bz=.35;cx=-1.2;dx=.5;y=-.24}
  else if(o.st===6){ax=bx_=-1.05+sin(now*9)*.15;az=-.1;bz=.1;cx=-1.5;dx=1.2;y=-.42;rx=.3;if(Math.random()<dt*2.4)hearts(o.x+sin(o.yaw)*.6,o.y+1.6,o.z+cos(o.yaw)*.6,1)}
  else if(o.st===7){const q=now*7.6+o.i;ax=-2.4+sin(q)*.6;bx_=-2.4-sin(q)*.6;cx=sin(q)*.5;dx=-cx;y=abs(sin(q))*.22;rz=sin(q*.5)*.2;g.rotation.y=o.yaw+sin(q*.25)*2}
  else if(o.st===8){ax=bx_=-1.45;az=-.25;bz=.25}
  o.b.rotation.x=lerp(o.b.rotation.x,rx,k);o.b.rotation.z=lerp(o.b.rotation.z,rz,k);o.b.position.y=lerp(o.b.position.y,y,k);a.rotation.set(lerp(a.rotation.x,ax,k),0,lerp(a.rotation.z,az,k));b.rotation.set(lerp(b.rotation.x,bx_,k),0,lerp(b.rotation.z,bz,k));c.rotation.x=lerp(c.rotation.x,cx,k);d.rotation.x=lerp(d.rotation.x,dx,k);
}

// ───────── Fotos: echte Aufnahme aus Sicht der Forscherkamera ─────────
const PHS=300,FOK='klapskolonie-fotos';let album=[];try{album=(JSON.parse(localStorage.getItem(FOK))||[]).filter(s=>typeof s==='string'&&s.startsWith('data:image/jpeg')).slice(0,9)}catch(e){}
const phCam=new T.PerspectiveCamera(38,1,.1,900);phCam.layers.enable(1);let phRT=null,phOut=null,phReq=null;
function snap(q){
  const o=q.o,hd=o?o.o:q.hide;
  if(!phRT){phRT=new T.WebGLRenderTarget(PHS*2,PHS*2,{type:T.HalfFloatType});phOut=new T.WebGLRenderTarget(PHS,PHS,{type:T.UnsignedByteType,depthBuffer:false})}
  if(o){const s=scl(),y=P.y+.68*s,dx=P.x-o.x,dz=P.z-o.z,d=hypot(dx,dz)||1;phCam.fov=38;phCam.updateProjectionMatrix();phCam.position.set(P.x-dx/d*max(2.3,min(d,4.2)),y+.55,P.z-dz/d*max(2.3,min(d,4.2)));phCam.lookAt(P.x,y+.1,P.z);o.lb.visible=false}else q.cam();phCam.updateMatrixWorld();
  const av=avatar.visible,vis=hd.visible,u=mOut.uniforms,k=[u.a.value,u.bl.value,u.ra.value,u.sp.value];avatar.visible=true;hd.visible=false;watU.ur.value=0;ren.shadowMap.autoUpdate=false;ren.setRenderTarget(phRT);ren.render(scene,phCam);ren.shadowMap.autoUpdate=true;
  u.a.value=phRT.texture;u.bl.value=0;u.ra.value=0;u.sp.value=0;pass(mOut,phOut);[u.a.value,u.bl.value,u.ra.value,u.sp.value]=k;const px=new Uint8Array(PHS*PHS*4);ren.readRenderTargetPixels(phOut,0,0,PHS,PHS,px);ren.setRenderTarget(null);avatar.visible=av;hd.visible=vis;
  const c=document.createElement('canvas');c.width=c.height=PHS;const x=c.getContext('2d'),im=x.createImageData(PHS,PHS);for(let j=0;j<PHS;j++)im.data.set(px.subarray((PHS-1-j)*PHS*4,(PHS-j)*PHS*4),j*PHS*4);for(let i=3;i<im.data.length;i+=4)im.data[i]=255;x.putImageData(im,0,0);
  const url=c.toDataURL('image/jpeg',.82);album.unshift(url);album.length=min(9,album.length);try{localStorage.setItem(FOK,JSON.stringify(album))}catch(e){}
  const el=$('pol');el.firstElementChild.src=url;el.hidden=false;el.style.animation='none';el.offsetWidth;el.style.animation='';clearTimeout(snap.t);snap.t=setTimeout(()=>el.hidden=true,3600);
}
function drawAlbum(){const a=$('album');if(a.dataset.n===String(album[0]||''))return;a.dataset.n=String(album[0]||'');a.hidden=!album.length;a.replaceChildren(...album.map((s,i)=>{const b=document.createElement('button'),m=document.createElement('img');m.src=s;m.alt='Foto '+(i+1);b.append(m);b.onclick=()=>b.classList.toggle('gross');return b}))}
const afterDraw=()=>{if(phReq&&now>=phReq.t){const o=phReq;phReq=null;try{snap(o)}catch(e){console.warn(e)}}};

// ───────── Ablauf ─────────
let beatT=0,beatI=0,coolT=0;
function drawStation(dt){
  const near=near2({x:RS[0],z:RS[1]})<16000;resG.visible=near2({x:RS[0],z:RS[1]})<90000;
  if(near){for(let i=RP0;i<PROP.length;i++){const p=PROP[i];if(p.s!==1)continue;if(p.br&&now>p.br){p.br=0;puff(p.x,FY+1,p.z,10,2,3)}const b=p.br>0,a=b?min(1,(now-p.bt)*2.4):0;
      if(p===pCore||p===pPap)p.top.visible=!b;
      else if(p===pBox)p.o.rotation.z=a*a*.5,p.o.scale.y=1-a*.35;
      else if(p===pPC||p===pCof){p.o.rotation.x=b?sin(now*29)*.01:0;if(b&&Math.random()<dt*7)puff(p.x-.3,FY+1.6,p.z+(Math.random()-.5)*2*(p===pPC?1.8:.3),2,1.4,2,p===pPC?6:-1,.7);if(p===pPC)p.o.children[1].visible=!b||sin(now*23+sin(now*7)*4)>.2}
      else if(p===pDish){p.top.rotation.set(b?2.1+sin(now*3)*.25:PI-.75,now*(b?7:.25),0,'YXZ')}
      else if(p===pWet){p.top.rotation.z=a*a*1.45;p.g.rotation.y=now*(b?14:4)}
      else if(p===pRad)p.top.position.y=.6+(b?abs(sin(now*7.6))*.22:0),p.top.scale.setScalar(b?1+abs(sin(now*7.6))*.12:1)}
    rotor.rotation.z=now*1.7;const up=now>bagT;bagA.visible=up;bagA.position.set(BPOS[0]+sin(now*.7)*.12,FY+.05,BPOS[1]);bagA.rotation.set(sin(now*.9)*.07,now*.1,sin(now*.7)*.08);const gs=min(1,(now-bagT)*.5);bagA.scale.setScalar(max(.01,gs));
    items.forEach((g,i)=>{if(g){g.visible=S.wear!==i&&now>(g.t||0);g.rotation.y=sin(now*.8+i)*.3}});
  }
  {const mu=dancing()?pRad:spRad.br>now?spRad:null;if(play&&mu&&now>beatT){beatT=now+.207;beatI++;const d=hypot(P.x-mu.x,P.z-mu.z);if(d<45&&AC){const v=1-d/50,k=beatI%16,bass=[110,0,0,131,0,110,0,0,98,0,0,147,0,131,98,0][k];if(k%4===0)tone(130,42,.16,.5*v);if(k%4===2)hiss(5200,.05,.25*v,1);if(k%8===4)hiss(1800,.12,.4*v,.8);if(bass)tone(bass,bass,.17,.2*v,'sawtooth');const m=[440,0,523,587,0,523,440,392,0,440,0,659,587,0,523,0][(k+(beatI>>4)%3*2)%16];if(m)tone(m,m,.13,.09*v,'square')}}}
  let any=0;he.forEach((h,i)=>{if(h.t<=0)return;any=1;h.t-=dt;h.y+=dt*1.1;if(h.t<=0){hideI(heM,i);return}D.position.set(h.x+sin(now*4+h.p)*.12,h.y,h.z);D.rotation.set(0,atan2(cam.position.x-h.x,cam.position.z-h.z),sin(now*5+h.p)*.2);D.scale.setScalar(.26*min(1,h.t*2.5));D.updateMatrix();heM.setMatrixAt(i,D.matrix)});if(any)heM.instanceMatrix.needsUpdate=true;
}
function carriedTick(dt){P.sp=0;const o=NPC[P.hi];if(o&&o.st===8&&o.tg===NET.me){P.lost=0;const k=1-exp(-dt*14);P.x=lerp(P.x,o.x+sin(o.yaw)*.62,k);P.z=lerp(P.z,o.z+cos(o.yaw)*.62,k);P.y=lerp(P.y,o.y+.75+abs(cos(o.ph))*.04,k);P.yaw=o.yaw+PI}else if((P.lost+=dt)>1.6)setDown()}
function setDown(){P.mode=4;P.vy=3;P.vx=-3;P.vz=0;P.y+=.1;P.pk=now+6;toAir(0);if(!S.ring&&!S.gar.includes('ri')){S.ring=1;gain(40);SFX.gate();dirty=true}}
const siteBreak=(p,by)=>{ // Zusatz zu breakProp für Dinge der Station
  const d=hypot(P.x-p.x,P.z-p.z);if(p===pRad)p.br=now+20;else if(NET.host)annoy(p.x,p.z,9);
  if(p===pPap&&d<60)for(let k=0;k<26;k++){const j=cfI=(cfI+1)%CFN,a=Math.random()*TAU;cf[j]={x:p.x,y:FY+1.1,z:p.z,vx:cos(a)*3,vy:3+Math.random()*5,vz:sin(a)*3,t:4+Math.random()*2,r:Math.random()*9}}
  if((p===pPC||p===pCof)&&d<30)SFX.zapp();
  if(rBroken()===RFULL&&d<30){for(let k=0;k<4;k++)confetti(RS[0]-6+k*4,FY+3,RS[1],18,6);SFX.up();if(by===NET.me||inR(P.x,P.z)){inc('rfull');gain(110)}}
};
const ev1=onEvent;
onEvent=(e,by)=>{
  const[k,a,b]=e,mine=by===NET.me;
  if(k==='foto'){const o=NPC[num(b,16,19,16)|0];if(o.k!=='f')return;o.ft=now+.6;const d=hypot(o.x-P.x,o.z-P.z);sfx('klick',d);if(a===NET.me&&play){$('flash').style.animation='none';$('flash').offsetWidth;$('flash').style.animation='blitz .7s ease-out';phReq={o,t:now};inc('foto');gain((P.mode===4||P.mode===1||P.slaps!==P.fsl?24:14)+rk('promi')*6);P.fsl=P.slaps}}
  else if(k==='pet'){const o=NPC[num(b,16,19,16)|0];hearts(o.x+sin(o.yaw),o.y+1.4,o.z+cos(o.yaw),5);sfxAt('aww',o.x,o.z);if(a===NET.me){S.en=min(magen(),S.en+18);if(S.fi<capFi()&&Math.random()<.6){S.fi++;SFX.fish()}inc('pet');gain(9);dirty=true}}
  else if(k==='heb'){if(a===NET.me&&play&&P.mode<6&&P.mode!==3&&P.pk<now){P.mode=9;P.ride=null;P.hi=num(b,16,19,16)|0;P.lost=0;P.vx=P.vy=P.vz=0;P.roll=P.pitch=0;inc('heb');SFX.squawk()}}
  else if(k==='setz'){if(a===NET.me&&P.mode===9)setDown()}
  else if(k==='ball')bagT=now+26;
  else if(k==='mops'){if(NET.host)annoy(num(a,-160,160),num(b,-160,160),7)}
  else if(k==='popp'&&!mine){const r=remotes.get(by);if(r){confetti(r.x,r.y+3.8,r.z,30,5);sfxAt('pop',r.x,r.z)}}
  else if(k==='chaos'){const p=PROP[num(a,0,PROP.length-1,-1)|0],w=p&&!p.br;ev1(e,by);if(w&&p.s===1)siteBreak(p,by)}
  else ev1(e,by);
};
function resCtx(){
  if(P.mode!==0||!inR(P.x,P.z))return null;
  if(now>bagT+2&&hypot(P.x-BPOS[0],P.z-BPOS[1])<1.7)return{t:'ballon',f:()=>{act('ball');P.mode=8;P.vy=2;P.vx=P.vz=0;P.y+=.1;SFX.jump();inc('ballon')}};
  for(let i=1;i<6;i++)if(items[i].visible&&hypot(P.x-ISPOT[i][0],P.z-ISPOT[i][2])<1.75)return{t:'ding',k:i,h:.7,f:()=>{if(items[S.wear])items[S.wear].t=now+1;S.wear=i;inc('ding');gain(14);SFX.gate();act('mops',r2(P.x),r2(P.z));dirty=true}};
  if(hypot(P.x-RS[0]-2.05,P.z-RS[1]-6.5)<1.6&&S.fi<capFi()&&now>coolT)return{t:'fisch',f:()=>{coolT=now+7;S.fi++;inc('mops');gain(5);SFX.fish();act('mops',r2(P.x),r2(P.z));dirty=true}};
  return null;
}
