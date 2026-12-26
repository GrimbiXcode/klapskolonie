// ═════════ Nasser Stollen und Knusperhöhle: Wasserstand, Schwimmen, Pumpen, Welle; Kapitel 6 bis 9 ═════════
// Modus 61: Schwimmen im Stollen. Die See rechnet mit y = 0, hier gilt nWas(x,z)
Object.assign(LBT,{nrein:'Hinunter ins Rauschen',nrohr:'Ins Abwasserrohr',nraus:'Die Leiter hoch',npump:'Pumpe starten',nhoch:'Wasser höher',ntief:'Wasser tiefer',nmol:'Maulwurf mitnehmen',nolm:'Mit Olga reden',ngey:'Auf den Geysir stellen',netw:'Daran klopfen',gvoll:'Volle Lore übernehmen',ghan:'Durch die Klappe',nheb:'Hebel ziehen',nbraus:'Zurück nach draussen'});
Object.assign(SFX,{
 pumpe:()=>{for(let i=0;i<5;i++){tone(90,60,.16,.5,'sawtooth',i*.22,.01);hiss(500,.12,.25,1.500,300,i*.22)}},
 frit:()=>{hiss(3800,.8,.55,1.200,2400);SFX.knusper()}});
const NAG=new T.Group();NAG.visible=false;scene.add(NAG);
const ptN=(x,z)=>({x:NXn+x,z:NZn+z,y:sBod(NXn+x,NZn+z)}),nDn=(q,R,h=2.200)=>hypot(P.x-q.x,P.z-q.z)<R&&abs(P.y-q.y)<h;
const NLEI=ptN(-67,-9),NRAD=[ptN(-29,-36.500),ptN(-26,-34)],NPU=[ptN(-34,-37.500),ptN(-41,30),ptN(18.500,-36)],NMO=[ptN(-64,33.500),ptN(18,34),ptN(13.500,-37)],OLGA=ptN(-9,5),NEB=ptN(-6,38);
const NBL=[[-22,16],[-12,-9],[10,18],[-34,25],[-1,3]].map(([x,z],i)=>({i,...ptN(x,z)})),NGEY=ptN(68,-9),NETW=ptN(66,8);

// ───────── Licht ─────────
const NLA=[];{const l=(x,z,y=4,c=[1,.66,.32],k=1)=>NLA.push({x,z,y,c,k});l(-58,-1);l(-66,-12);l(-37,-29);l(-26,-29);l(-48,-8,3.600);l(-32,0,3.600);l(4,-10);l(-14,7);l(14,-29,3.200);l(20,-31,3.400);l(-60,28,3.200);l(-34,33,3.600,[.5,1,.9],.8);l(13,35,3.400);l(18,-4.500,3.600);l(-12,43,3,[1,.35,.2],1.300);l(-8,34,3,[1,.35,.2],1.100);
 for(const[x,z]of[[44,-14],[58,-17],[70,-3],[42,14],[52,19]])l(x,z,1,[1,.58,.2],1.700);l(60,13,.2,[1,.55,.12],1.800);for(const[x,z]of[[40,-4],[50,7],[62,-10]])l(x,z,1.500,[1,.45,.75],.8)}
{const lB=new Float32Array(NDF.length*3);for(let j=0;j<=NSH;j++)for(let i=0;i<=NSW;i++){const n=j*(NSW+1)+i;if(NDF[n]<-2.500)continue;for(const q of NLA){const d=(q.x-i+NHW)**2+(q.z-j+NHD)**2;if(d>330)continue;const w=q.k*1.100/(1+d*.055)*(1-d/330);for(let c=0;c<3;c++)lB[n*3+c]+=q.c[c]*w}}
 for(const[A,o]of[[NFR,0],[NDH,1]]){const K=40,Z=25;for(let a=0;a<4;a++)for(let b=0;b<4;b++){const P_=[],C=[],I_=[],ix=new Map(),v=(i,j)=>{const n=j*(NSW+1)+i;let k=ix.get(n);if(k===undefined){k=P_.length/3;ix.set(n,k);P_.push(NXn+i-NHW,A[n],NZn+j-NHD);C.push(lB[n*3],lB[n*3+1],lB[n*3+2])}return k};
  for(let j=b*Z;j<(b+1)*Z;j++)for(let i=a*K;i<(a+1)*K;i++){const n=j*(NSW+1)+i;if(max(NDF[n],NDF[n+1],NDF[n+NSW+1],NDF[n+NSW+2])<-.8)continue;const p=v(i,j),q=v(i+1,j),r=v(i,j+1),s=v(i+1,j+1);o?I_.push(p,q,r,q,s,r):I_.push(p,r,q,q,r,s)}
  if(!I_.length)continue;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P_,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I_);g.computeVertexNormals();NAG.add(mesh(g,SFELS,false))}}}

// ───────── Wasser, Öl, Bauten ─────────
const NWM=(()=>{const p=[],I_=[];for(let x=-NHW;x<NTX;x+=2)for(let z=-NHD;z<NHD;z+=2){if(!nass(NXn+x+1,NZn+z+1)||max(sFrei(NXn+x+1,NZn+z+1),sFrei(NXn+x,NZn+z),sFrei(NXn+x+2,NZn+z+2),sFrei(NXn+x+2,NZn+z),sFrei(NXn+x,NZn+z+2))<-.6)continue;const n=p.length/3;p.push(x,0,z,x+2,0,z,x,0,z+2,x+2,0,z+2);I_.push(n,n+2,n+1,n+1,n+2,n+3)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(I_);g.computeVertexNormals();const m=mesh(g,new T.MeshStandardMaterial({color:'#1d7f86',emissive:'#0b3a40',roughness:.12,transparent:true,opacity:.72,side:T.DoubleSide,depthWrite:false}),false);m.position.set(NXn,SY,NZn);m.renderOrder=2;NAG.add(m);return m})();
const NOEL=mesh(new T.CircleGeometry(7.400,40),new T.MeshStandardMaterial({color:'#e8a01e',emissive:'#a85c08',emissiveIntensity:.8,roughness:.08}),false);NOEL.rotation.x=-PI/2;NOEL.position.set(NXn+60,SY-.550,NZn+13);NAG.add(NOEL);
const NPI=[[40,-7,1.700],[46,8,1.300],[52,-9,2.100],[63,-14,1.500],[48,16,1.600]].map(([x,z,h],i)=>({i,h,...ptN(x,z),t:-9}));
for(const o of NPI){o.m=mesh(merge([[cyl(.28,.42,o.h,12),'#f2dfc0',M4(0,o.h/2,0)],[new T.SphereGeometry(1.300,20,10,0,TAU,0,PI/2),p=>sin(p.x*5)*sin(p.z*5)>.45?'#fff2dc':'#d6497f',M4(0,o.h-.1,0,0,0,0,1,.62,1)],[cyl(1.280,1.100,.12,20),'#f7c9da',M4(0,o.h-.1,0)]]),HFM);o.m.position.set(o.x,o.y,o.z);NAG.add(o.m)}
const NKR=[[37,8],[43,-15],[49,-18],[57,-19],[71,-6],[73,3],[44,18],[37,-9]].map(([x,z],i)=>({i,...ptN(x,z),h:0,w:0}));
{const g=merge([0,1,2,3,4].map(i=>[new T.OctahedronGeometry(1),i%2?hdr(2.900,1.250,.25):'#ffb83a',M4(cos(i*2.400)*i*.16,.8-i*.09,sin(i*2.400)*i*.16,sin(i)*.4,0,cos(i*2)*.4,.3,1.150-i*.13,.3)]));for(const o of NKR){o.m=mesh(g,SHINY);o.m.position.set(o.x,o.y,o.z);o.m.rotation.y=o.i;NAG.add(o.m)}}
// Tor zur Knusperhöhle: geht auf, sobald das Wasser unten ist
const NGAT={m:mesh(merge([[RBX(.5,8,8),'#4b5168',M4(0,4,0)],...[-2.500,0,2.500].map(z=>[RBX(.7,8,.4),'#ffc22e',M4(0,4,z)])]),SHINY),s:addS({t:0,x:NXn+NTX,z:NZn-1,hx:.6,hz:5,y0:SY-2,y1:SY+9,c:1,s:0}),k:0};NGAT.m.position.set(NXn+NTX,SY-.5,NZn-1);NAG.add(NGAT.m);
// Felskanten: auf die Simse kommt man nur schwimmend bei Hochwasser
addS({t:0,x:NXn+14,z:NZn-27.600,hx:5.500,hz:.5,y0:SY-3,y1:SY+4.500,c:1,s:0});addS({t:0,x:NXn-54.500,z:NZn+31.500,hx:.5,hz:6,y0:SY-4,y1:SY+4.400,c:1,s:0});
const nKn=kRnd;kRnd=0;
bau(()=>{const E='#4b5168',G='#ffc22e',B='#6b4526',R='#8f95a8';
 for(const q of NLA){if(q.c[0]===1&&q.c[1]===.66){const x=NXn+q.x,z=NZn+q.z,y=sBod(x,z);kFrame(x,y,z,0);kBox(0,-.3,0,.14,q.y+.3,.14,E,0);kP('sph 10 7',M4(0,q.y,0,0,0,0,.26),GLA);kP('cyl 12 .3',M4(0,q.y+.12,0,0,0,0,.42,.26,.42),E)}}
 // Leiter
 kFrame(NLEI.x-1,NLEI.y,NLEI.z,PI/2);for(const s of[-.45,.45])kBox(s,0,0,.12,7.500,.12,R,0);for(let i=0;i<15;i++)kBox(0,.4+i*.480,0,.9,.08,.08,R,0);
 // Pumpen und Räder
 for(const q of NPU){kFrame(q.x,q.y,q.z,0);kBox(0,0,-.5,2,.3,1.600,E,1);kCyl(-.35,.3,-.5,.5,1.300,'#2f7f6b',16,1,1);kP('sph 14 8',M4(-.35,1.600,-.5,0,0,0,.5,.35,.5),'#2f7f6b');kP('cyl 12 1',M4(.55,.8,-.5,0,0,PI/2,.22,1.100,.22),R);kP('cyl 12 1',M4(1,4.300,-.5,0,0,0,.22,7,.22),R)}
 NRAD.forEach((q,i)=>{kFrame(q.x,q.y,q.z,0);kCyl(0,0,0,.12,1.100,E,8,1,1);kP('tor 20 .160',M4(0,1.250,0,PI/2-.5,0,0,.5),i?'#2f7bff':'#d8322f');for(let a=0;a<3;a++)kP('cyl 6 1',M4(0,1.250,0,PI/2-.5,0,a*PI/3,.05,.95,.05),R)});
 // Nest der Maulwürfe, Hebelraum im Bauch
 for(const q of NMO){kFrame(q.x,q.y,q.z,0);kBox(.9,0,.4,.7,.5,.7,B,1)}
 kFrame(NXn-12,SY,NZn+38,0);for(let i=0;i<10;i++){const a=i/10*TAU;kP('tor 16 .200',M4(cos(a)*5,4.600+sin(i*2)*.6,sin(a)*5,0,-a+PI/2,0,.9),i%2?G:'#f0a81e')}kP('cyl 20 1',M4(0,.06,0,0,0,0,2,.12,2),'#3a3f55');
 // Geysir und das Grosse, das hier paniert liegt
 kFrame(NGEY.x,NGEY.y,NGEY.z,0);kP('tor 22 .260',M4(0,.1,0,PI/2,0,0,1.300),'#b8701c');kP('cyl 20 1',M4(0,.05,0,0,0,0,1.200,.1,1.200),hdr(2.400,1.300,.2));
 const r=rng(91);kFrame(NXn+76,SY,NZn+10,0);kP('sph 30 18',M4(0,.5,0,.2,.3,.1,9,6.500,13),'#c9822a');for(let i=0;i<170;i++){const u=r()*TAU,v=r()*1.300,x=cos(u)*cos(v)*9,y=sin(v)*6.500+.5,z=sin(u)*cos(v)*13;if(x>2)continue;kP('oct',M4(x,y,z,r()*6,r()*6,0,.3+r()*.45),r()<.5?'#e8a231':r()<.6?'#b8701c':'#ffd27a')}
},HFM,NAG);
kRnd=nKn;
{const m=mesh(LORG,FAB);m.position.set(NXn-3,SY+.4,NZn-7);m.rotation.set(.5,1.100,.9);NAG.add(m)} // Lorenwrack
const nS_=(t,w,h,x,y,z,ry,bg='#ffc22e',fg='#2a1a10')=>{const m=textP(t,w,h,bg,fg,.6);m.material.emissive=new T.Color('#fff');m.material.emissiveMap=m.material.map;m.material.emissiveIntensity=.35;m.position.set(NXn+x,SY+y,NZn+z);m.rotation.y=ry;NAG.add(m)};
nS_('Pumpwerk',3,.6,-32,10,-40.300,0);nS_('Rot: höher. Blau: tiefer.',4.200,.5,-32,9.200,-40.200,0,'#fff6ea');nS_('Nur bei Ebbe',2.800,.5,20.900,6.200,-1,-PI/2,'#b8322f','#fff6ea');nS_('Hier baden verboten. Es ist Öl.',4.600,.55,52,2.400,20,PI-.3,'#fff6ea');
const NHE=['Appetit','Zorn','Gurgeln'].map((t,i)=>{const a=-.9+i*.9,q=ptN(-12+sin(a)*4.300,38+cos(a)*4.300),g=new T.Group(),h=mesh(merge([[cyl(.06,.06,1.200,8),'#8f95a8',M4(0,.6,0)],[sph(12,8),['#5dffb0','#e2263f','#2f7bff'][i],M4(0,1.250,0,0,0,0,.2)]]),SHINY);h.position.y=.3;g.add(mesh(new T.BoxGeometry(.9,.5,.6),new T.MeshStandardMaterial({color:'#4b5168'})),h);g.position.set(q.x,q.y+.1,q.z);g.rotation.y=a+PI;NAG.add(g);nS_(t,1.600,.45,-12+sin(a)*5,2.300,38+cos(a)*5,a+PI);return{i,t,g,h,...q}});

// ───────── Leute ─────────
const NMOM=NMO.map(q=>{const m=mesh(MWG,SHINY);m.scale.setScalar(.8);m.position.set(q.x,q.y,q.z);NAG.add(m);return m});
const OLGM=mesh(merge([...Array.from({length:9},(_,i)=>[sph(12,8),i%2?'#f7b8c4':'#ffc9d3',M4(sin(i*.7)*.18,.5+cos(i*.5)*.1,-i*.26,0,0,0,.2-i*.014,.18-i*.012,.22)]),[sph(14,10),'#ffd3dc',M4(0,.56,.24,0,0,0,.25,.19,.3)],...[-1,1].flatMap(s=>[[sph(8,6),'#ff6f8f',M4(s*.26,.62,.08,0,0,s*.7,.05,.17,.09)],[sph(8,6),'#ff6f8f',M4(s*.3,.52,-.03,0,0,s,.05,.15,.08)],[cyl(.03,.03,.24,6),'#f7b8c4',M4(s*.2,.4,-.4,0,0,s*.8)]])]),SHINY);OLGM.scale.setScalar(1.500);NAG.add(OLGM);
const DIRM=new T.Group();{const g=draM(),p=dress(makePenguin(2,'#2b2e3c',0),13,0);DIRM.add(g,p);p.position.y=.4;DIRM.h=g.h;DIRM.p=p;DIRM.visible=false;STGt.add(DIRM)}
const VOLM=mesh(merge(Array.from({length:14},(_,i)=>{const r=rng(i+3);return[new T.IcosahedronGeometry(1,0),i%3?'#e8a231':hdr(2.200,1.400,.25),M4((r()-.5)*.9,.55+r()*.35,-.45-r()*.35,r()*6,r()*6,0,.18+r()*.14)]})),SHINY);VOLM.visible=false;STGt.add(VOLM);
const NNAG=mesh(merge([-1,0,1].flatMap(i=>[[RBX(4.600,.5,.18),i?'#a9733f':'#8a5a30',M4(0,1.700+i*.95,0,0,0,i*.22+.08)],...[-1.900,-.9,.9,1.900].map(x=>[sph(8,6),'#c9cfdf',M4(x,1.700+i*.95+x*(i*.22+.08),.12,0,0,0,.1)])])),HFM);NNAG.position.set(GNUL[0],HGr(...GNUL),GNUL[1]);NNAG.rotation.y=gW(135);{const f=gVor(35.500,135,0,1.150);NNAG.position.x=f[0];NNAG.position.z=f[1]}NNAG.visible=false;GRKg.add(NNAG);
function nTrag(o,b){const u=o.u;if(b&256&&!u.nmo){u.nmo=mesh(MWG,SHINY);u.nmo.scale.setScalar(.5);u.nmo.position.set(0,1.350,0);u.b.add(u.nmo)}if(u.nmo)u.nmo.visible=!!(b&256)}

// ───────── Hinein, hinaus, Schwimmen ─────────
function nHin(){SFX.splash();P.br=[];P.kar=P.dyn=0;fade(()=>{const q=ptN(-60,-6);P.x=q.x;P.z=q.z;P.y=q.y+1;P.vx=P.vy=P.vz=0;P.mode=0;P.pitch=P.roll=0;P.kd=P.ab=0;P.rl=P.ride=null;P.yaw=camYaw=PI/2;camInit=false;P.safe=now+2;P.lam=1;P.air=maxAir();toast('Nasser Stollen',1);if(!S.s.nda){inc('nda');gain(50)}if((S.mk|0)===8&&!S.nb&&NW.z!==2)act('nwa',2)})}
function nRaus(spuel){SFX.whoosh();if(P.mol){P.mol=0;toast('Der Maulwurf ist zurückgeschwommen.')}fade(()=>{const[x,z]=gVor(140,60,0,5);P.x=x;P.z=z;P.y=HGr(x,z)+(spuel?1:0);P.pitch=P.roll=0;P.yaw=camYaw=gW(60);P.vx=P.vz=P.vy=0;P.mode=0;camInit=false;P.safe=now+1.500;P.nsp=0;if(spuel){P.mode=4;P.vx=sin(P.yaw)*7;P.vz=cos(P.yaw)*7;P.vy=7;toAir(0);SFX.splash();puff(x,P.y,z,50,6,6)}})}
function nRein(){P.kd=0;P.rl=null;P.ride=null;P.mode=61;P.vy=clamp(P.vy*.5,-8,2);P.roll=0;P.air=maxAir();P.nto=0;SFX.splash();puff(P.x,nWas(P.x,P.z)+.1,P.z,22,3,4)}
const nLuft=()=>NBL.some(o=>hypot(P.x-o.x,P.z-o.z)<1.700&&P.y<nWas(P.x,P.z));
function nSwim(dt,mv){const W=nWas(P.x,P.z);if(!inN(P.x,P.y,P.z)||W<-500){P.mode=4;toAir(0);return}
 const fx=sin(camYaw),fz=cos(camYaw),v=swimV()*.85*(P.nsp?.2:mv),unter=P.y<W-.95;if(mv)P.yaw+=adiff(atan2(fx*I.y-fz*I.x,fz*I.y+fx*I.x),P.yaw)*min(1,dt*6);
 const k=1-exp(-dt*4);P.vx=lerp(P.vx,sin(P.yaw)*v,k);P.vz=lerp(P.vz,cos(P.yaw)*v,k);P.vy=lerp(P.vy,I.dive?-5:I.jump||P.air<=0?5:unter?.25:0,k);
 const ok=(x,z)=>sBod(x,z)<P.y+.45&&sDek(x,z)>P.y+.7,nx=P.x+P.vx*dt,nz=P.z+P.vz*dt;if(ok(nx,nz)){P.x=nx;P.z=nz}else if(ok(nx,P.z))P.x=nx;else if(ok(P.x,nz))P.z=nz;aCollide(P,.45);
 const b=sBod(P.x,P.z),d=sDek(P.x,P.z)-.85,o=W-.620;P.y+=P.vy*dt;P.sp=hypot(P.vx,P.vz,P.vy);
 if(I.jp&&P.y>W-.95&&d>W+.6){P.y=W-.2;P.vy=6.400;P.mode=4;toAir(PI/2-.7);SFX.splash();puff(P.x,W,P.z,14,3,4);return}
 if(P.y>o){P.y=lerp(P.y,o+sin(now*2)*.04,min(1,dt*8));P.vy=min(P.vy,.3)}
 P.y=min(P.y,d);if(P.y<b+.12){P.y=b+.12;P.vy=max(0,P.vy)}
 if(W-b<.5){P.mode=0;P.y=b;P.pitch=0;P.vy=0;return}
 P.pitch=lerp(P.pitch,atan2(P.vy,hypot(P.vx,P.vz)+1.500),dt*7);
 if(unter&&!nLuft()){P.air-=dt;if(Math.random()<dt*5)puff(P.x,P.y+.5,P.z,1,.5,1.200,-3,2);if(P.air<=0){P.air=0;P.nto=(P.nto||0)+dt;S.en=max(0,S.en-dt*8);if(P.nto>6){P.nto=0;toast('Keine Luft mehr. Jemand hat dich herausgezogen.',1);nRaus(0);P.mode=0;P.nsp=now}}}else{P.air=min(maxAir(),P.air+dt*18);P.nto=0}}
function nAmb(c){const W=nWas(c.x,c.z);if(c.y<W){scene.fog.color.set('#0d4650');scene.fog.near=1;scene.fog.far=30;hemi.color.set('#7fe3e6');hemi.intensity+=.25}else if(c.x>NXn+NTX+4){scene.fog.color.set('#2a1504');hemi.intensity+=.25}}

// ───────── Knusperhöhle ─────────
function nKnusper(){if(P.x<NXn+NTX)return;if(!S.s.nknu){inc('nknu');gain(120);toast('Die Knusperhöhle',1);SFX.up()}
 if(P.mode<5&&P.mode!==2||P.mode===2){if(hypot(P.x-NOEL.position.x,P.z-NOEL.position.z)<6.900&&P.y<SY-.45){P.mode=4;P.y=SY-.3;P.vy=11;const a=atan2(P.x-NOEL.position.x,P.z-NOEL.position.z);P.vx=sin(a)*4;P.vz=cos(a)*4;toAir(0);kruste(50);SFX.frit();puff(P.x,P.y+.3,P.z,30,4,6);inc('nfrit');toast('Frittiert! Eine Minute knusprig.',1);return}
  for(const o of NPI)if(hypot(P.x-o.x,P.z-o.z)<1.350&&P.y<o.y+o.h+.75&&P.y>o.y+o.h-.3&&(P.vy<=0||P.mode<2)){P.mode=4;P.vy=11.500+o.i%3;P.y=o.y+o.h+.8;toAir(0);o.t=now;SFX.jump();SFX.hicks();inc('npilz');if(P.npk>now-3)P.npn=(P.npn||1)+1;else P.npn=1;P.npk=now;if(P.npn===4){inc('npkette');gain(25);toast('Vier Pilze am Stück!',1)}return}}}
function slapN(){if(!inN(P.x,P.y,P.z)||P.mode>1)return false;for(const o of NKR)if(o.w<now&&vNah(o,2.400)){o.h++;o.sh=now;SFX.slap();SFX.stone();puff(o.x,o.y+.9,o.z,10,3,3);if(o.h>2){o.h=0;o.w=now+150;geld(1);inc('nkri');gain(3);SFX.knusper();toast('Ein Stäbli',1)}return true}
 if(vNah(NETW,3.500)){SFX.gklopf();shake=max(shake,.2);toast('Es hat zurückgezuckt.',1);inc('nzuck');return true}return false}

// ───────── Ausspülung: alle sechs Minuten eine Welle durch die nassen Gänge ─────────
const nWel=()=>{const c=ck(),u=c-floor(c/360)*360-150;return u<0||u>15?null:u};let nWw=0;
const NWEL=mesh(new T.CylinderGeometry(3.500,3.500,100,20,1,false),new T.MeshStandardMaterial({color:'#8fe0e2',emissive:'#1d6a70',transparent:true,opacity:.7,roughness:.1}),false);NWEL.rotation.x=PI/2;NWEL.visible=false;NAG.add(NWEL);
function welleTick(da){const u=nWel();NWEL.visible=u!==null&&u>5;if(u===null){nWw=0;return}if(!nWw&&da&&P.x<NXn+NTX){nWw=1;SFX.gsirene();toast('Wassereinbruch!',1);setTimeout(()=>toast('Eine Welle kommt von Osten. Rauf auf einen hohen Platz!'),900)}
 if(u<5){if(da)shake=max(shake,.08);return}const x=NXn+NTX-2-(u-5)*8;NWEL.position.set(x,SY+max(0,nWh())+1.500,NZn);NWEL.rotation.y=-now*4;
 if(da&&!P.nsp&&nass(P.x,P.z)&&abs(P.x-x)<2&&P.y<SY+5&&sBod(P.x,P.z)<SY+3.500){P.nsp=now;inc('nwelle');gain(10);toast('Ausgespült!',1);SFX.splash();shake=.8;if(P.mode!==61)P.mode=61;P.air=maxAir();nRaus(1)}}

// ───────── Kapitel «Land unter» ─────────
// S.nb: Bits 0 bis 2 Pumpen, 3 bis 5 Maulwürfe
function nZiel(){if(!inN(P.x,P.y,P.z))return inS(P.x,P.y,P.z)?sOrt(SGOL):GROH;if(P.mol)return sOrt(NLEI);const b=S.nb|0;for(const i of[2,0,1])if(!(b>>i&1))return sOrt(NPU[i]);for(const i of[2,0,1])if(!(b>>i&8))return sOrt(NMO[i]);return sOrt(NLEI)}
function nBit(i){S.nb=S.nb|1<<i;inc('gland');dirty=true;gain(25);if(S.nb===63){act('nwa',0);SFX.up();setTimeout(()=>toast('Das Wasser sinkt. Im Osten geht ein Tor auf.',1),1500)}else toast(mN()+' von 6',1)}
const nK8=()=>(S.mk|0)===8;
function nCtx(){if(P.mode>1&&P.mode!==61)return null;
 if(P.bau){for(const h of NHE)if(nDn(h,1.900))return{t:'nheb',k:h.i,l:h.t,f:()=>hebel(h.i)};return nDn(NEB,1.800)?{t:'nbraus',f:()=>bauchRaus(0)}:null}
 if(nK8()&&!P.mol)for(let i=0;i<3;i++)if(!(S.nb>>i&8)&&nDn(NMO[i],2.400))return{t:'nmol',f:()=>{P.mol=i+1;SFX.squawk();sag_(P,pick(['Ich kann nicht schwimmen! Ich kann nicht mal sehen!','Ist das die Rettung oder das Mittagessen?','Vorsicht, ich bin aus Erde!']),2.900);toast('Bring ihn zur Leiter im Westen.')}};
 if(nK8())for(let i=0;i<3;i++)if(!(S.nb>>i&1)&&nDn(NPU[i],2.300))return{t:'npump',h:.7,f:()=>{SFX.pumpe();puff(NPU[i].x,NPU[i].y+1.800,NPU[i].z,16,2,4);nBit(i)}};
 if(nDn(NRAD[0],1.700)&&NW.z<2)return{t:'nhoch',f:()=>nRad(1)};if(nDn(NRAD[1],1.700)&&NW.z>0)return{t:'ntief',f:()=>nRad(-1)};
 if(nDn(NLEI,2.200))return{t:'nraus',f:()=>nRaus(0)};
 if(hypot(P.x-OLGM.position.x,P.z-OLGM.position.z)<3.200&&abs(P.y-OLGM.position.y)<2.500)return{t:'nolm',f:()=>{const e=!S.s.nolm;inc('nolm');if(e)gain(40);rede('Olga, Grubenolm',e?['Blubb. Verzeihung. Ich habe gesungen. Seit neunzig Jahren hört niemand zu.','Ich bin Olga. Ich bin blind. Darum weiss ich genau, wo alles ist.','Im Osten ist es warm. Das Wasser dort schmeckt nach Zitrone. Und nach sehr, sehr viel Ei.']:[pick(['Wenn die Welle kommt: hoch. Oder mitsingen.','Bei Hochwasser kommst du auf den Sims im Norden. Bei Ebbe geht das Tor im Osten auf.','Blubb, blubb, blubb. Das war die zweite Strophe.','Unter dem Boden atmet etwas. Es schnarcht im Dreivierteltakt.'])])}};
 if(nDn(NGEY,1.800))return{t:'ngey',f:()=>{SFX.whoosh();SFX.frit();shake=.6;P.mode=4;P.vy=16;toAir(0);puff(P.x,P.y,P.z,40,3,12);inc('ngey');setTimeout(()=>fade(()=>{const[x,z]=gPol(12,240);P.x=x;P.z=z;P.y=HGr(x,z)+30;P.mode=4;P.vx=P.vz=0;P.vy=4;toAir(0);camInit=false;toast('Hoch hinaus!',1)}),500)}};
 if(nDn(NETW,4,4))return{t:'netw',f:()=>{const e=!S.s.netwas;inc('netwas');if(e)gain(60);SFX.gklopf();toast(pick(['Es ist gross. Es ist paniert. Es ist warm.','Es klingt hohl. Oder hungrig.','Unter der Kruste bewegt sich etwas. Langsam.']))}};
 return null}
function nRad(d){const z=clamp(NW.z+d,0,2);act('nwa',z);inc('nrad');toast(['Das Wasser läuft ab.','Mittlerer Wasserstand','Hochwasser! Jetzt kommst du auf die Simse.'][z],1)}

// ───────── Kapitel «Weichenstellung»: volle Lore, der Direktor auf der Draisine hinterher ─────────
const NSTR={A:'Bahnhofkurve',B:'Ostkurve',C:'Kristallkammer',D:'Südkurve',F:'Schanze'};
function vollLos(){sLost();P.voll={d:0,p:-27,da:new Set(['A']),h:[],t:now,ruf:now+3};toast('Alle fünf Strecken einmal, dann zurück in den Bahnhof!',1);setTimeout(()=>toast('Hinter dir: Direktor Nimmergnueg'),1300)}
const vollFehlt=()=>Object.keys(NSTR).filter(k=>!P.voll.da.has(k)).map(k=>NSTR[k]);
function vollTick(dt){const v=P.voll;v.d+=P.lv*dt;v.h.push([v.d,P.le,P.ls]);while(v.h.length>2&&v.h[1][0]<v.p)v.h.shift();
 if(!v.da.has(P.le)){v.da.add(P.le);const f=vollFehlt();gain(5);toast(f.length?'Noch: '+f.join(', '):'Alles befahren. Zurück in den Bahnhof!',1)}
 if(now-v.t>2){const g=v.d-v.p;v.p+=(g>24?17:g>14?13:11.500)*dt} // holt auf, lässt aber eine Chance
 if(now>v.ruf&&v.d-v.p<30){v.ruf=now+5;sag_(DIRM.position,pick(['MEINE Panade!','Stehen bleiben! Das ist eine dienstliche Verfolgung!','Ich pumpe! Ich pumpe SELBER!','Das ziehe ich dir vom Lohn ab!']),3)}
 if(v.d-v.p<2.200){vollAus();SFX.crash();toast('Der Direktor hat die Lore. Versuch es noch einmal.',1);P.lx=1;return}
 if(!vollFehlt().length&&P.le==='A'&&P.ls>=SBAS&&P.ls<SBAS+6){vollAus();P.mode=0;sHalt();inc('gvoll');gain(150);geld(30);SFX.up();confetti(P.x,P.y+2,P.z,60);toast('Volle Ladung! 30 Stäbli',1)}}
const vollAus=()=>{P.voll=null;DIRM.visible=VOLM.visible=false};
function vollBild(dt){const v=P.voll;if(!v)return;if(P.mode!==59){vollAus();toast('Ausgestiegen. Die volle Lore steht wieder im Bahnhof.');return}VOLM.visible=true;VOLM.position.set(P.x,P.y-.25,P.z);VOLM.rotation.y=P.yaw;
 const q=v.h[0];DIRM.visible=v.p>=0&&!!q;if(!DIRM.visible)return;const a=sAt(q[1],q[2]);DIRM.position.set(SX+a[0],SY+a[1]-.1,SZ+a[2]);DIRM.rotation.y=a[3];DIRM.h.rotation.x=sin(now*11)*.35;posePenguin(DIRM.p,0,0,0,0,dt,now);const w=sin(now*11)*.5;DIRM.p.u.L.rotation.set(-1.200+w,0,.2);DIRM.p.u.R.rotation.set(-1.200+w,0,-.2)}

// ───────── Kapitel «Hannes hat Hunger»: der Bauch des Baggers ─────────
function bauchRein(){SFX.gate();fade(()=>{const q=ptN(-12,37);P.x=q.x;P.z=q.z;P.y=q.y;P.vx=P.vy=P.vz=0;P.mode=0;P.gfo=undefined;P.yaw=camYaw=0;camInit=false;P.safe=now+2;const f=[0,1,2];for(let i=2;i;i--){const j=Math.random()*(i+1)|0;[f[i],f[j]]=[f[j],f[i]]}P.bau={f,n:0,t:now+45,m:400};toast('Im Bauch von Hannes',1);setTimeout(()=>{if(P.bau)toast('Er rollt los! Noch 400 Meter bis Klapswil. Zuerst: '+NHE[f[0]].t)},1100)})}
function hebel(i){const b=P.bau;SFX.gate();NHE[i].zt=now;if(b.f[b.n]===i){b.n++;SFX.up();if(b.n===3){inc('gbauch');gain(120);toast('Hannes schläft ein.',1);SFX.hicks();P.bau.ok=1;setTimeout(()=>bauchRaus(1),1500)}else toast('Richtig! Jetzt: '+NHE[b.f[b.n]].t,1)}else{b.t-=6;b.n=0;shake=.6;SFX.hicks();toast('Falsch! Er wird schneller. Von vorne: '+NHE[b.f[0]].t,1)}}
function bauchRaus(ok){if(!P.bau)return;P.bau=null;fade(()=>{const o=GFZ[0],[x,z]=gPol(20,235);P.x=x;P.z=z;P.y=HGr(x,z)+8;P.mode=4;P.vx=P.vz=0;P.vy=3;toAir(0);camInit=false;P.safe=now+2;SFX.hicks();toast(ok?'Hicks. Er hat dich ausgespuckt. Freundlich.':'Hannes hat dich ausgespuckt.',1)})}
function bauchTick(){const b=P.bau;if(!b||b.ok)return;if(!inN(P.x,P.y,P.z)){P.bau=null;return}const r=max(0,b.t-now),m=Math.ceil(r/45*4)*100;shake=max(shake,.05+.1*(1-r/45));if(m<b.m){b.m=m;if(m)toast('Noch '+m+' Meter bis Klapswil!',1)}if(r<=0){toast('Zu spät. Er hat ein Gartenhaus gegessen.',1);bauchRaus(0)}}

// ───────── Kapitel «Es klopft» ─────────
function nullKlopf(){if((S.mk|0)!==11||mF_()||!zuB(GNUL,3.400)||P.nkx>now)return false;P.nkl=(P.nkl||0)+1;SFX.slap();SFX.gklopf();puff(GNUL[0],P.y+1,GNUL[1],6,2,2);if(P.nkl<3){toast(P.nkl+' …',1);return true}P.nkl=0;P.nkx=now+9;toast('3 …',1);
 for(let i=1;i<5;i++)setTimeout(()=>{SFX.gklopf();shake=max(shake,.25+i*.12);puff(GNUL[0],HGr(...GNUL)+1.500,GNUL[1],14,3,3);toast(['Klopf.','Klopf.','Klopf.','KLOPF.'][i-1],1)},1900+i*750);
 setTimeout(()=>{if((S.mk|0)===11&&!mF_()){inc('gnagel');gain(80);toast('Viermal. Es waren viermal.',1);setTimeout(()=>toast('Geh zu Sepp. Schnell, aber unauffällig.'),1200)}},6600);return true}

// ───────── Ereignisse, Karte, Takt ─────────
const evN3=onEvent;onEvent=(e,by)=>{const[k,a]=e;if(k==='nwa'){const z=num(a,0,2)|0;NW.v=nWh();NW.z=z;NW.t=ck();if(NAG.visible){SFX.pumpe();if(by!==NET.me)toast(z<1?'Jemand lässt das Wasser ab.':'Jemand hat am Wasser gedreht.')}}else evN3(e,by)};
function nMap(){const k=document.createElement('canvas');k.width=k.height=208;const x=k.getContext('2d'),d=x.createImageData(208,208);for(let j=0;j<208;j++)for(let i=0;i<208;i++){const a=NXn+(i/208-.5)*164,b=NZn+(j/208-.5)*164,o=abs(a-NXn)<NHW-1&&abs(b-NZn)<NHD-1,q=o?sFrei(a,b):-9,h=o?sBod(a,b)-SY:0;d.data.set([...(q>.2?a>NXn+NTX?[222,158,52]:h>3?[176,132,88]:h<-.3?[38,96,112]:[70,128,132]:q>-.8?[92,62,42]:[30,22,28]),255],(j*208+i)*4)}x.putImageData(d,0,0);const X=v=>(v/164+.5)*208;x.fillStyle='#ffb52e';x.beginPath();x.arc(X(60),X(13),8,0,TAU);x.fill();return k}
function nPunkte(dot){for(const q of NRAD)dot(q.x,q.z,'#2f7bff',3,'#fff');dot(NLEI.x,NLEI.z,'#fff',4,'#4b5168');if(nK8()){for(let i=0;i<3;i++){if(!(S.nb>>i&1))dot(NPU[i].x,NPU[i].z,'#2f7f6b',4,'#fff');if(!(S.nb>>i&8))dot(NMO[i].x,NMO[i].z,'#141018',4,'#ffc22e')}}const z=mZiel();dot(z[0],z[1],'#ffc22e',6+sin(now*5),'#fff')}
function nTick(dt){const da=play&&inN(P.x,P.y,P.z);NGAT.k=lerp(NGAT.k,nWh()<.3?1:0,min(1,dt*1.500));NGAT.s.off=nWh()<.3?1:0;NNAG.visible=(S.mk|0)>11;if(play)vollBild(dt);
 if(!da){P.mol=0;if(P.mode===61)P.mode=0;P.bau=null}
 if(!da&&!NAG.visible)return;NWM.position.y=SY+nWh()+sin(now*1.300)*.02;NGAT.m.position.y=SY-.5+NGAT.k*7;NOEL.material.emissiveIntensity=.8+.15*sin(now*3);
 NMOM.forEach((m,i)=>{m.visible=nK8()&&!(S.nb>>i&8)&&P.mol!==i+1;m.position.y=NMO[i].y+abs(sin(now*5+i))*.12;m.rotation.y=atan2(P.x-m.position.x,P.z-m.position.z)});
 {const W=nWas(OLGA.x,OLGA.z),y=max(OLGA.y+.1,min(W-1.200,OLGA.y+1.200)),s=W>OLGA.y+.8?1:0,a=now*.3;OLGM.position.set(OLGA.x+sin(a)*2*s,y,OLGA.z-3+cos(a)*1.500*s);OLGM.rotation.y=s?a+PI/2:.4;OLGM.rotation.z=sin(now*2)*.1}
 for(const o of NPI){const u=now-o.t;o.m.scale.y=u<.6?1-.35*sin(u/.6*PI*2)*(1-u/.6):1}for(const o of NKR){o.m.scale.setScalar(o.w<now?1:.25);o.m.rotation.z=now-(o.sh||-9)<.25?sin(now*60)*.08:0}
 for(const h of NHE)h.h.rotation.x=now-(h.zt||-9)<.8?.7:-.4;
 welleTick(da);if(!da)return;sLicht(dt);nKnusper();bauchTick();
 for(const o of NBL)if(o.y<nWas(o.x,o.z)-.6&&Math.random()<dt*7)puff(o.x+rnd(-.5,.5),o.y+.2,o.z+rnd(-.5,.5),1,.4,2,-3,1.600);
 if(Math.random()<dt*3){const a=Math.random()*TAU;puff(NOEL.position.x+sin(a)*rnd(0,6),SY-.5,NOEL.position.z+cos(a)*rnd(0,6),2,.6,1.500)}if(sin(now*.7)>.93)puff(NGEY.x,NGEY.y+.2,NGEY.z,1,.8,7);
 if(P.mode===4){const d=sDek(P.x,P.z)-1;if(P.y>d){P.y=d;P.vy=min(P.vy,0)}}
 if(P.mol&&nDn(NLEI,6.500)){const i=P.mol-1;P.mol=0;SFX.squawk();confetti(P.x,P.y+2,P.z,20);nBit(3+i)}}
const DISC_N=[()=>S.s.nda,()=>S.s.nknu,()=>S.s.nfrit,()=>S.s.npkette,()=>S.s.nolm,()=>S.s.nwelle,()=>S.s.nrad,()=>S.s.netwas,()=>S.s.ngey,()=>S.s.nkri,()=>S.s.gvoll,()=>S.s.gbauch,()=>S.s.gnagel,()=>S.s.gende3];
