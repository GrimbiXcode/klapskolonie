// ═════════ Oberer Stollen: Lorennetz, Helmlicht, Kari, Streik, Dora und ihre Sprengungen ═════════
// Modus 59: in der Lore auf dem Netz aus stollr.js
Object.assign(SK,{
 grubl:{b:13,n:'Gruben\u00adlicht',m:3,r:'panz',g:'M5 17c0-9 14-9 14 0zM3 17h18M12 8a2 2 0 1 0 .1 0M12 2v2M6 4l1 2M18 4l-1 2'},
 sprengm:{b:13,n:'Spreng\u00admeister',m:2,r:'grubl',g:'M9 9h6v12H9zM12 9c0-4 3-3 3-6M17 2l1 2M19 5h2M9 13h6'},
 weich:{b:13,n:'Weichen\u00adklaps',m:2,r:'sprengm',g:'M8 21V3M8 14c0-5 8-4 8-11M13 5l3-2 2 3'},
 maulw:{b:13,n:'Maulwurfs\u00adgang',m:2,r:'spitz',g:'M3 13h18M6 13c0-8 12-8 12 0M9 17h.1M14 17h.1M11 20h.1M10 9h.1M14 9h.1'}});
for(const[k,q]of[['grubl',()=>S.s.gkari],['sprengm',()=>S.s.gspreng],['weich',()=>S.s.gweich],['maulw',()=>S.s.gstreik]]){SK[k].o='grube';SK[k].q=()=>q()||0}
Object.assign(LBT,{stor:'In den Stollen',slift:'In den Lift',sraus:'Hinaus ans Licht',slore:'In die Lore',skari:'Kari mitnehmen',skaf:'Kari in den Käfig setzen',sdyn:'Dynamit holen',slad:'Ladung setzen',shebel:'Weiche stellen',srut:'Rutsche zum Bahnhof',sdora:'Mit Dora reden',sdra:'Auf die Draisine',smit:'Aufspringen',sgei:'In die Lore ohne Fahrer',sznu:'Znüni essen',sgraus:'Durch den Lüftungsschacht'});
Object.assign(SFX,{
 karip:()=>{for(let i=0;i<4;i++)tone(2300+i%2*600,2900-i%2*500,.09,.16,'sine',i*.11,.006)},
 zuend:()=>{hiss(4800,.9,.3,2,6500)},
 weiche:()=>{hiss(900,.05,.5,2);tone(420,390,.18,.3,'triangle',.03,.002);tone(880,860,.12,.15,'triangle',.05,.002)}});
const STGt=new T.Group();STGt.visible=false;scene.add(STGt);
const wS=(x,z)=>[SX+x,SZ+z],ptS=(x,z)=>({x:SX+x,z:SZ+z,y:sBod(SX+x,SZ+z)});
const SEPU=ptS(-9,-45.500),SKAF=ptS(8.500,-46),SKARI=ptS(-62,-51),SDOR=ptS(24,55),SAUS=ptS(0,-53.500),SGOL=ptS(-66,48),SRUT=ptS(-62,54),SBA=ptS(0,-41.500),SBAS=sNah('A',0,-38);
const SPF=[[-58.500,18],[-64,29.500],[-65,40]].map(([x,z],i)=>({i,...ptS(x,z),auf:0,zt:0})),SWE=[0,0];
const SLU=[[51,-12,'A'],[6,47,'B']].map(([x,z,k],i)=>{const L=SEDt[k].L,q=sAt(k,L-5);return{i,k,...ptS(q[0]+cos(q[3])*-2.300,q[2]+sin(q[3])*2.300)}}); // Stellhebel neben der Weiche

// ───────── Licht: Lampen in die Eckfarben gebacken, Helmlichter rechnet der Shader ─────────
const SLA=[];{const l=(x,z,y=4.200,c=[1,.66,.32],k=1)=>SLA.push({x,z,y,c,k});for(const q of[[-9,-39],[9,-39],[4,-50.500],[-13,-43],[13,-43]])l(...q);
 for(const[k,v]of[['A',[8,40,92,112]],['B',[14,34,54]],['C',[14,32,70,88]],['D',[14,32,52]],['F',[12,34,52]]])v.forEach((s,i)=>{const q=sAt(k,min(s,SEDt[k].L-4)),m=i%2?2.900:-2.900;l(q[0]+cos(q[3])*m,q[2]-sin(q[3])*m,3.400)});
 l(62,28,4);l(58,19,4);l(24,57,3.400);for(const[x,z]of[[-7,14],[8,13],[-9,4],[9,3],[0,18],[1,0]])l(x,z,1.200,[.35,.85,1],1.100);for(const[x,z]of[[-30,24],[-33,20.500]])l(x,z,.2,[.35,.85,1],.7);l(-3,-24,2.600,[1,.8,.5],1.200);l(-62,53,2,[1,.72,.2],1.300)}
const sHell=(x,z)=>{let s=0;if(imNn(z)){for(const q of NLA){const d=(q.x+NXn-x)**2+(q.z+NZn-z)**2;if(d<200)s+=q.k/(1+d*.07)}return s}for(const q of SLA){const d=(q.x+SX-x)**2+(q.z+SZ-z)**2;if(d<200)s+=q.k/(1+d*.07)}return s};
const SU={sl:{value:Array.from({length:4},()=>new T.Vector4(0,-999,0,0))},sd:{value:Array.from({length:4},()=>new V3(0,0,1))},sad:{value:0}};
const SFELS=patch(Object.assign(new T.MeshStandardMaterial({vertexColors:true,roughness:.95,side:T.DoubleSide}),{userData:{u:SU}}),'stollen',{pars:'uniform vec4 sl[4];uniform vec3 sd[4];uniform float sad;',
 color:`vec3 li_=vColor*1.25;float n1_=fbm(vWP.xz*.35+vWP.y*.3),n2_=fbm(vWP.xz*1.9+vWP.y*1.3),up_=smoothstep(.75,.95,abs(vWN.y))*step(vWP.y,-56.);
  vec3 st_=mix(vec3(.24,.15,.10),vec3(.46,.29,.16),n1_)*(.65+.7*n2_);float fr_=fract(vWP.y*.36+n1_*1.5),ad_=smoothstep(.60,.64,fr_)*smoothstep(.72,.67,fr_)*(1.-up_)*smoothstep(.50,.62,fbm(vWP.xz*.12+vWP.y*.07+7.));st_=mix(st_,vec3(.74,.45,.15)*(.7+.5*n2_),ad_*.8);
  st_=mix(st_,vec3(.36,.27,.20)*(.7+.6*n2_),up_);
  for(int i=0;i<4;i++){vec3 d_=vWP-sl[i].xyz;float l_=length(d_);if(sl[i].w>.01&&l_<34.)li_+=vec3(1.,.93,.74)*sl[i].w*(.22+1.5*smoothstep(.62,.93,dot(d_/max(l_,.01),sd[i])))/(1.+l_*l_*.012)*smoothstep(34.,20.,l_);}
  vec3 bas_=st_;diffuseColor.rgb=st_*.25;`,emis:`totalEmissiveRadiance+=bas_*(li_*.62+vec3(.022,.018,.028))+vec3(1.,.55,.12)*ad_*sad;`});
{const lB=new Float32Array(SDF.length*3);for(let j=0;j<=SNZ;j++)for(let i=0;i<=SNX;i++){const n=j*(SNX+1)+i;if(SDF[n]<-2.500)continue;for(const q of SLA){const d=(q.x-i+SHW)**2+(q.z-j+SHD)**2;if(d>330)continue;const w=q.k*1.100/(1+d*.055)*(1-d/330);for(let c=0;c<3;c++)lB[n*3+c]+=q.c[c]*w}}
 for(const[A,o]of[[SFH,0],[SDH,1]]){const K=37,Z=31;for(let a=0;a<4;a++)for(let b=0;b<4;b++){const P_=[],C=[],I_=[],ix=new Map(),v=(i,j)=>{const n=j*(SNX+1)+i;let k=ix.get(n);if(k===undefined){k=P_.length/3;ix.set(n,k);const f=clamp(1.150-abs(A[n]-SY-(o?7.800:0))*.04,.6,1.150);P_.push(SX+i-SHW,A[n],SZ+j-SHD);C.push(lB[n*3]*f,lB[n*3+1]*f,lB[n*3+2]*f)}return k};
  for(let j=b*Z;j<(b+1)*Z;j++)for(let i=a*K;i<(a+1)*K;i++){const n=j*(SNX+1)+i;if(max(SDF[n],SDF[n+1],SDF[n+SNX+1],SDF[n+SNX+2])<-.8)continue;const p=v(i,j),q=v(i+1,j),r=v(i,j+1),s=v(i+1,j+1);o?I_.push(p,q,r,q,s,r):I_.push(p,r,q,q,r,s)}
  if(!I_.length)continue;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P_,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I_);g.computeVertexNormals();STGt.add(mesh(g,SFELS,false))}}}

// ───────── Bauten ─────────
const sKn=kRnd;kRnd=0;
const sSt=(t,w,h,x,y,z,ry,bg='#ffc22e',fg='#2a1a10')=>{const m=textP(t,w,h,bg,fg,.6);m.material.emissive=new T.Color('#fff');m.material.emissiveMap=m.material.map;m.material.emissiveIntensity=.35;m.position.set(SX+x,SY+y,SZ+z);m.rotation.y=ry;STGt.add(m);return m};
bau(()=>{const B='#6b4526',D='#4a2f1c',H_='#a9733f',E='#4b5168',G='#ffc22e',R='#8f95a8';
 // Gleise: Schwellen, Schienen, Böcke unter den Buckeln, Stempel (Holzrahmen)
 for(const k in SEDt){const L=SEDt[k].L;for(let s=.6;s<L;s+=1.200){if(k==='F'&&s>SLK[0]&&s<SLK[1])continue;const q=sAt(k,s);kFrame(SX+q[0],SY+q[1],SZ+q[2],q[3]);kP('box',M4(0,-.1,0,-Math.atan(q[4]),0,0,1.900,.12,.34),D);for(const t of[-.62,.62])kP('box',M4(t,.02,0,-Math.atan(q[4]),0,0,.09,.13,1.260),R);if(q[1]>.7&&(s/1.200|0)%2)for(const t of[-.7,.7])kBox(t,-q[1]-.2,0,.16,q[1]+.1,.16,B,0)}
  for(let s=7;s<L-5;s+=11){const q=sAt(k,s),x=SX+q[0],z=SZ+q[2];if(sFrei(x,z)>5||hypot(q[0],q[2]+42)<17||[-3.400,3.400].some(t=>sFrei(x+cos(q[3])*t,z-sin(q[3])*t)>1.500))continue;kFrame(x,sBod(x,z),z,q[3]);for(const t of[-3.100,3.100])kBox(t,-.4,0,.36,5.600,.4,B,2);kBox(0,4.900,0,7.200,.4,.46,B,0)}}
 // Bahnhof
 kFrame(SX,SY,SZ,0);kBox(0,-.1,-42.200,15,.55,3.600,'#c9beb2',1);for(let i=0;i<7;i++)kBox(-6.600+i*2.200,.45,-40.550,2,.06,.3,i%2?'#d8322f':'#fff',0);for(const s of[-1,1]){kBox(s*5,.4,-43.300,2.200,.5,.6,H_,1);kBox(s*2.600,-.3,-55,.6,5,1,B,1)}kBox(0,4.300,-55,6.400,.7,1,B,0);kBox(0,-.2,-56,4.800,4.600,.3,hdr(1.500,1.250,.95),0);
 kFrame(SKAF.x,SKAF.y,SKAF.z,0);kCyl(0,0,0,.12,1.300,E,8,1,1);kCyl(0,1.300,0,.62,.08,G,16,1,0);for(let i=0;i<10;i++){const a=i/10*TAU;kP('cyl 5 1',M4(cos(a)*.58,1.380,sin(a)*.58,0,0,0,.025,1,.025),G)}kP('sph 14 8',M4(0,2.380,0,0,0,0,.6,.22,.6),G);
 // Streikhalle: Feuertonne, Bänke
 kFrame(SX+62,SY,SZ+24,0);kCyl(0,0,0,.6,1.100,E,14,1,1);kP('sph 9 6',M4(0,1.150,0,0,0,0,.5,.35,.5),GLA);for(let i=0;i<4;i++){const a=i*1.300-1.900;kBox(cos(a)*5.300,0,sin(a)*5.300,1.800,.5,.6,H_,1,-a+PI/2)}
 // Doras Lager
 kFrame(SDOR.x,SDOR.y,SDOR.z,PI);for(const[x,z,y]of[[-2.600,.6,0],[-2.600,.6,1],[-3.800,.4,0],[2.800,.9,0]]){kBox(x,y,z,1.100,.95,1.100,'#b8322f',1);kBox(x,y+.3,z+.56,.8,.3,.04,'#fff6ea',0)}for(let i=0;i<5;i++)kP('cyl 10 1',M4(2.400+i*.2,.95,.9,PI/2,0,0,.09,.6,.09),'#e2263f');
 // Karis Nest, Goldkammer, Rutsche
 kFrame(SKARI.x,SKARI.y,SKARI.z,0);kP('tor 14 .300',M4(0,.2,0,PI/2,0,0,.5),H_);kFrame(SRUT.x,SRUT.y,SRUT.z,0);kP('tor 24 .160',M4(0,1.700,.6,0,0,0,1.600),G);kP('cyl 24 1',M4(0,1.700,.7,PI/2,0,0,1.500,.1,1.500),'#0a0812');
 const r=rng(12);for(let i=0;i<34;i++){const a=r()*TAU,d=4.600+r()*1.800;kFrame(SX-62+cos(a)*d,SY,SZ+50+sin(a)*d,r()*6);if(sFrei(fr.x,fr.z)<.7||fr.z>SRUT.z-2.500&&abs(fr.x-SRUT.x)<2.500||hypot(fr.x-SPF[2].x,fr.z-SPF[2].z)<4.500)continue;if(hypot(fr.x-SGOL.x,fr.z-SGOL.z)<2)continue;kP('sph 7 5',M4(0,.2+r()*.5,0,0,0,0,.35+r()*.4),r()<.4?hdr(2.300,1.500,.25):'#e8a231')}
 // Lampen und Kristalle
 for(const q of SLA){const x=SX+q.x,z=SZ+q.z,y=sBod(x,z);if(q.c[0]>.9){if(q.x<-60)continue;kFrame(x,y,z,0);kBox(0,0,0,.14,q.y,.14,E,0);kP('sph 10 7',M4(0,q.y,0,0,0,0,.26),GLA);kP('cyl 12 .3',M4(0,q.y+.12,0,0,0,0,.42,.26,.42),E)}
  else for(let i=0;i<6;i++){kFrame(x+cos(i*2.400)*i*.16,y-.2,z+sin(i*2.400)*i*.16,i);kP('oct',M4(0,.55+(5-i)*.16,0,sin(i)*.4,0,cos(i*2)*.4,.24,.9+(5-i)*.16,.24),i%2?hdr(.5,1.700,2.300):'#8fe3ff')}}
},HFM,STGt);
kRnd=sKn;
sSt('Bahnhof Goldbraun Unter',7,.8,0,3.700,-44.200,0);sSt('Kari',1.200,.4,8.500,1,-45.800,0);sSt('Dora. Bitte nicht klopfen.',4.400,.6,24,3.300,58.200,PI,'#b8322f','#fff6ea');sSt('Alter Mann: gesperrt',3.600,.55,-56.300,3.600,16.300,PI/2+.6,'#fff6ea','#2a1a10');sSt('Nach oben',2.600,.5,0,4.650,-54.400,0);
const SHEB=SLU.map(o=>{const g=new T.Group(),h=mesh(merge([[cyl(.06,.06,1.500,8),'#8f95a8',M4(0,.75,0)],[sph(12,8),'#e2263f',M4(0,1.550,0,0,0,0,.17)]]),SHINY),p=mesh(merge([[RBX(.9,.28,.08),hdr(.4,2.400,.6),M4(0,0,0)],[new T.ConeGeometry(.32,.45,3),hdr(.4,2.400,.6),M4(.62,0,0,0,0,-PI/2,1,1,.3)]]),SHINY);g.add(mesh(new T.BoxGeometry(.7,.3,.5),new T.MeshStandardMaterial({color:'#4b5168'})),h,p);p.position.y=2.300;g.position.set(o.x,o.y+.1,o.z);STGt.add(g);const q=sAt(o.k,SEDt[o.k].L-5);g.rotation.y=q[3]+PI;return{g,h,p}});

// ───────── Leute ─────────
const SEM2=mesh(SEM.geometry,SHINY);SEM2.scale.setScalar(1.250);SEM2.position.set(SEPU.x,SEPU.y,SEPU.z);SEM2.rotation.y=.35;STGt.add(SEM2);
const DORA=dress(makePenguin(2,'#b8322f',0),24,0);DORA.position.set(SDOR.x,SDOR.y,SDOR.z);DORA.rotation.y=PI;STGt.add(DORA);
const KARG=merge([[sph(16,10),'#ffd21f',M4(0,.26,0,.2,0,0,.2,.23,.25)],[sph(14,10),'#ffe25a',M4(0,.52,.1,0,0,0,.16)],[new T.ConeGeometry(.05,.13,8),'#ff8a1f',M4(0,.51,.28,PI/2)],[sph(6,5),'#141018',M4(.08,.56,.23,0,0,0,.03)],[sph(6,5),'#141018',M4(-.08,.56,.23,0,0,0,.03)],[RBX(.12,.04,.3),'#e8b210',M4(0,.24,-.3,.4)],...[-1,1].map(s=>[sph(8,6),'#f5c016',M4(s*.19,.28,-.02,0,0,0,.05,.13,.18)])]),DYNG=merge([...[-1,0,1].map(i=>[cyl(.08,.08,.6,10),'#e2263f',M4(i*.15,0,0)]),[RBX(.5,.08,.2),'#3a3f55',M4(0,0,0)],[cyl(.02,.02,.3,6),'#fff6ea',M4(0,.42,0,.3)],[sph(8,6),hdr(4,2.200,.5),M4(0,.57,.05,0,0,0,.05)]]);SHARED.add(KARG);SHARED.add(DYNG);
const KARM=mesh(KARG,SHINY);STGt.add(KARM);
function sTrag(o,b){const u=o.u;if(b&8&&!u.skr){u.skr=mesh(KARG,SHINY);u.b.add(u.skr);u.skr.position.set(0,.86,0)}if(u.skr)u.skr.visible=!!(b&8);if(b&16&&!u.sdy){u.sdy=mesh(DYNG,SHINY);u.b.add(u.sdy);u.sdy.position.set(0,.4,.62);u.sdy.rotation.z=PI/2}if(u.sdy)u.sdy.visible=!!(b&16)}
const SFOR=['MEHR LICHT!','Weniger oben!','Käse!','Ferien!','Wofür sind wir?'],SNEI=[['Mehr Licht! Sofort!','Das ist kein Angebot, das ist eine Flosse!'],['Unter fünf Lampen läuft gar nichts!','Gut, drei.'],['Ich streike nur wegen der Suppe!','Es gibt Suppe?'],['Ich muss zuerst die Gewerkschaft fragen!','Die Gewerkschaft sagt: Au.'],['Wir geben nicht nach!','Also gut, ein bisschen.']];
const SSTR=SFOR.map((t,i)=>{const a=i/5*TAU+.5,q=ptS(62+cos(a)*3.500,24+sin(a)*3.500),m=mesh(MWG,SHINY);m.position.set(q.x,q.y,q.z);const s=textP(t,1.700,.6,'#fff6ea','#b8322f',.55);s.position.set(0,2.150,.1);m.add(s);const st=mesh(new T.CylinderGeometry(.04,.04,1.500,6),new T.MeshStandardMaterial({color:'#a9733f'}));st.position.set(0,1.500,.04);m.add(st);STGt.add(m);return{i,x:q.x,y:q.y,z:q.z,v:0,h:-9,m,s,st}});
// Schuttwände: fest, solange sie nicht gesprengt sind
for(const o of SPF){const r=rng(50+o.i),q=o.i?SPF[o.i-1]:{x:SX-53,z:SZ+14},w=atan2(o.x-q.x,o.z-q.z);o.m=mesh(merge(Array.from({length:30},()=>[new T.IcosahedronGeometry(1,0),pick(['#5a4030','#7a5638','#a8743a','#4a3428']),M4((r()-.5)*5.600,r()*4.600,(r()-.5)*1.800,r()*6,r()*6,0,.6+r()*.6)])),HFM);o.m.position.set(o.x,o.y,o.z);o.m.rotation.y=w;STGt.add(o.m);o.s=addS({t:0,x:o.x,z:o.z,hx:4,hz:1.200,y0:o.y-1,y1:o.y+7,c:cos(w),s:sin(w)});o.w=w;o.d=mesh(DYNG,SHINY);o.d.visible=false;STGt.add(o.d)}
const sTief=()=>P.x<SPF[0].x+1&&P.z>SPF[0].z-.5&&P.x<SX-55&&inO(P.x,P.y,P.z);

// ───────── Hinein, hinaus, Helmlicht ─────────
P.lam=1;
function sHalt(){P.x=SBA.x;P.z=SBA.z;P.y=SY+.6;P.vx=P.vy=P.vz=0;P.mode=0;P.pitch=P.roll=0;P.kd=P.ab=0;P.sw=P.rl=P.ride=null;P.safe=now+2;camInit=false}
function sRein(lift){SFX.gate();P.br=[];if(S.wear!==24)setTimeout(()=>toast('Ohne Helm leuchtet hier unten wenig.'),2600);fade(()=>{sHalt();P.yaw=camYaw=0;P.lam=1;if(lift){P.y=SY+7;P.mode=4;P.y0=P.y;P.vy=-6;SFX.crash();shake=.8;toast('Untergeschoss. Der Lift bremst nicht.',1);inc('slift')}else toast('Stollen Goldbraun',1);if(!S.s.sda){inc('sda');gain(50)}})}
function sRaus(){SFX.gate();fade(()=>{const[x,z]=gVor(60,265,0,5);P.x=x;P.z=z;P.y=HGr(x,z);P.vx=P.vy=P.vz=0;P.mode=0;P.yaw=camYaw=gW(265);camInit=false;P.safe=now+1.500})}
const sStark=(w,l)=>w?.55+l*1.150:.16;
function sLicht(dt){const h=sHell(P.x,P.z),v=rk('grubl');P.lam=clamp(P.lam+(h>.55?dt*.5:-dt/(38+v*22)),0,1);const L=SU.sl.value,D_=SU.sd.value;SU.sad.value=v>1?.10*(v-1)*(.7+.3*sin(now*2)):0;let n=0;const f=(o,yaw,w,l)=>{L[n].set(o.x-sin(yaw)*.1,o.y+1.300,o.z-cos(yaw)*.1,sStark(w,l)*(1+(o===P?v*.18:0)));D_[n].set(sin(yaw),-.13,cos(yaw)).normalize();n++};
 const fl=P.lam<.2&&P.lam>0?.55+.45*sin(now*23)*sin(now*7):1;f(P,P.yaw,S.wear===24,P.lam*fl);for(const r of remotes.values())if(n<4&&inS(r.x,r.y,r.z)&&hypot(r.x-P.x,r.z-P.z)<45)f(r,r.yaw,r.o&&r.key&&/\|24/.test(r.key),.7);for(;n<4;n++)L[n].w=0;
 if(S.wear===24){if(P.lam<.2&&!P.lwa){P.lwa=1;SFX.no();toast('Dein Helmlicht flackert. Such eine Lampe.')}if(P.lam>.5)P.lwa=0}}
let sDr=false;
function sAmb(){const c=cam.position,d=inS(c.x,c.y,c.z),dn=inN(c.x,c.y,c.z);STGt.visible=d&&!dn;NAG.visible=dn;if(d!==sDr){sDr=d;if(!d)hemi.color.copy(HEM0)}if(!d)return;const h=min(1,sHell(P.x,P.z));LAG.visible=LAF.visible=false;SNOW.visible=false;water.visible=false;sun.intensity=0;hemi.color.set('#ffe0b8');hemi.intensity=.30+h*.75+(S.wear===24?P.lam*.30:0)+(SHELL>now?1.200:0);scene.environmentIntensity=.05+h*.13;scene.fog.color.set('#0b0709');scene.fog.near=12;scene.fog.far=95;U.wet.value=0;if(dn)nAmb(c)}
let SHELL=0;

// ───────── Lore ─────────
const SLOR=mesh(LORG,FAB);{const q=sAt('A',SBAS);SLOR.position.set(SX+q[0],SY+q[1]-.15,SZ+q[2]);SLOR.rotation.y=q[3];STGt.add(SLOR)}
const sVor=()=>{const i=P.le==='A'?0:P.le==='B'?1:-1;return i<0?null:{i,d:SEDt[P.le].L-P.ls}};
function sWeiche(){if(P.slapCd>0||P.mit||P.gei)return;P.slapCd=.4;if(avatar)avatar.u.slap=.3;SFX.swing();const q=sVor();if(q&&q.d<26+rk('weich')*16){act('gwe',q.i,SWE[q.i]?0:1);inc('gweich');if(S.s.gweich===1)gain(20)}}
function sLost(){P.dra=P.gei=0;P.mit=null;P.mode=59;P.le='A';P.ls=SBAS;P.lv=3;P.lh=0;P.lvy=0;P.lrd=0;P.vx=P.vy=P.vz=0;P.pitch=P.roll=0;P.ride=null;SFX.gate();inc('slore');if(S.s.slore<3)toast('Vorwärts: schneller. Klaps: nächste Weiche. In Kurven lehnen.')}
function sLore(dt,mv){if(P.gei){geiFahrt(dt);return}if(P.mit){mitDra(dt);return}const E=SEDt[P.le],q0=sAt(P.le,P.ls),vx=17+rk('lore')*3,s0=P.ls,k0=P.le;P.lv+=(-q0[4]*(P.dra&&!P.dlos?0:9)+(I.y<-.2?-8:P.dra?0:I.y>.2?4.500+rk('lore'):1.200)-P.lv*P.lv*.02)*dt;P.lv=clamp(P.lv,P.dra?(P.dlos?.8:0):2.500,vx);if(P.dra&&I.jp)act('gpu',NET.me);P.ls+=P.lv*dt;
 if(P.ls>=E.L){const r=P.ls-E.L;P.le=P.le==='A'?(SWE[0]?'C':'B'):P.le==='B'?(SWE[1]?'F':'D'):'A';P.ls=r;if(k0==='A'||k0==='B')SFX.weiche()}
 if(schuttRammen(s0,k0))return;
 const q=sAt(P.le,P.ls),q2=sAt(P.le,P.ls+3),kr=adiff(q2[3],q[3])/3,flieh=abs(kr)*P.lv*P.lv;
 if(P.le==='A'&&s0<SBAS&&P.ls>=SBAS&&k0==='A'){inc('srun');gain(25);SFX.up();toast('Eine Runde!',1)}
 if(flieh>9&&P.lh<=0){const gut=I.x&&Math.sign(I.x)===-Math.sign(kr);if(gut){P.leg=(P.leg||0)+dt;if(P.leg>1.200){P.leg=0;inc('sleg');gain(6);toast('Schön gelehnt!')}}else{P.lv-=dt*7;P.leg=0;if(Math.random()<dt*30)puff(P.x,P.y-.3,P.z,3,3,1.500);if(now>(P.lqt||0)){P.lqt=now+1.200;SFX.quietsch()}}}
 const lu=P.le==='F'&&P.ls>SLK[0]&&P.ls<SLK[1];if(I.jp&&P.lh<=0&&!P.dra){P.lvy=6;P.lh=.01;SFX.jump()}if(lu&&P.lh<=0&&!P.lin){P.lin=1;P.lvy=5.600;P.lh=.01;SFX.whoosh()}if(!lu)P.lin=0;
 if(P.lh>0){P.lvy-=13*dt;P.lh+=P.lvy*dt;if(P.lh<=0){P.lh=0;P.lvy=0;SFX.crash();shake=max(shake,.2);if(lu){toast('Zu langsam für die Lücke!',1);inc('sluck');P.x=SX+q[0];P.z=SZ+q[2];P.y=SY+.6;P.mode=4;P.vx=sin(q[3])*3;P.vz=cos(q[3])*3;P.vy=5;toAir(0);return}if(k0==='F'&&P.ls>SLK[1]&&P.ls<SLK[1]+12&&!P.lsp){P.lsp=1;inc('sspr');gain(20);toast('Über die Lücke!',1)}}}
 if(P.le!=='F')P.lsp=0;if(P.voll)vollTick(dt);if(P.mode!==59)return;
 P.x=SX+q[0];P.z=SZ+q[2];P.y=SY+q[1]+P.lh+.35;P.yaw+=adiff(q[3],P.yaw)*min(1,dt*12);P.sp=P.lv;P.pitch=lerp(P.pitch,-q[4]*.7,dt*8);P.roll=lerp(P.roll,-I.x*.35,dt*6);
 if(P.lx){P.lx=0;P.mode=4;const s=sFrei(P.x+cos(q[3])*3,P.z-sin(q[3])*3)>sFrei(P.x-cos(q[3])*3,P.z+sin(q[3])*3)?1:-1;P.vx=cos(q[3])*3.500*s;P.vz=-sin(q[3])*3.500*s;P.vy=4.500;P.roll=P.pitch=0;toAir(0);P.safe=now+1}}
function sPose(o,m,s,b=0){const u=o.u;maulPose(o,m,s);draPose(o,m,s,b);if(m===59&&b&224)m=0;if(m===59&&!u.slo){u.slo=mesh(LORG,FAB);o.add(u.slo)}if(u.slo){u.slo.visible=m===59;if(m===59){u.slo.scale.setScalar(1/s);u.slo.position.set(0,-.5/s,0);u.L.rotation.set(0,0,1.900+sin(now*9)*.3);u.R.rotation.set(0,0,-1.900-sin(now*9)*.3)}}}

// ───────── Klapsen, Taste E, Sprengen ─────────
function slapS(){if(!inO(P.x,P.y,P.z))return false;if(schuttKlaps())return true;
 for(const o of SSTR)if(vNah(o,2.300)){if(now-o.h<.5)return true;o.h=now;SFX.slap();puff(o.x,o.y+1,o.z,9,3,3);if((S.mk|0)!==5||o.v>2){sag_(o,pick(['Wir haben verhandelt!','Ich arbeite ja schon!','Zu hell! Viel zu hell!']),2.600);return true}
  o.v++;if(o.v<3)sag_(o,SNEI[o.i][o.v-1],2.800);else{sag_(o,'Einverstanden!',2.800);inc('gstreik');gain(15);confetti(o.x,o.y+1.500,o.z,14);toast('Verhandelt: '+mN()+' von 5',1);if(mF_()){SHELL=now+8;SFX.pling();setTimeout(()=>toast('Mehr Licht! … Zu viel Licht!',1),700)}}return true}
 if(vNah(SDOR,2.300)){SFX.slap();sag_(SDOR,pick(['Nicht schütteln! Ich trage noch zwei!','Eins …']),2.300);return true}if(vNah(SEPU,2.300)){SFX.slap();sag_(SEPU,'Helm auf! Beide!',2.300);return true}
 for(const o of SLU)if(vNah(o,2.300)){act('gwe',o.i,SWE[o.i]?0:1);inc('gweich');return true}return false}
const nS=(q,R)=>hypot(P.x-q.x,P.z-q.z)<R&&abs(P.y-q.y)<2;
function sCtx(){if(P.mode===59)return P.gei?null:{t:'uraus',f:()=>P.lx=1};if(P.mode>1)return null;{const c=netzCtx();if(c)return c}
 if(nS(SEPU,2.700))return{t:'gsepp',f:seppRede};if(nS(SAUS,2))return{t:'sraus',f:sRaus};
 if(P.kar&&nS(SKAF,2.600))return{t:'skaf',f:()=>{P.kar=0;inc('gkari');gain(60);SFX.karip();confetti(SKAF.x,SKAF.y+2,SKAF.z,30);toast('Kari ist zu Hause.',1)}};
 if((S.mk|0)===4&&!mF_()&&!P.kar&&nS(SKARI,2.500))return{t:'skari',f:()=>{P.kar=1;P.lam=max(P.lam,.6);SFX.karip();toast('Kari sitzt auf deinem Kopf. Er zittert.')}};
 if(nS(SDOR,2.700))return(S.mk|0)<6?{t:'sdora',f:()=>rede('Dynamit-Dora',['Nicht näher! Ich zähle gerade. Eins, zwei … jetzt habe ich verloren, bei was.','Komm wieder, wenn Sepp dich schickt.'])}:P.dyn?null:{t:'sdyn',f:()=>{const los=()=>{P.dyn=1;SFX.zuend();toast('Du trägst Dynamit. Nicht hinfallen.')};if(!S.s.sdor){inc('sdor');rede('Dynamit-Dora',['Dynamit-Dora. Freut mich. Nicht die Flosse schütteln. NICHT SCHÜTTELN.','Regel eins: Ladung an die Wand. Regel zwei: Ich zähle bis drei. Regel drei …','Zu Regel drei bin ich noch nie gekommen.'],los)}else los()}};
 if(P.dyn)for(const o of SPF)if(!(o.auf>now)&&!o.zt&&hypot(P.x-o.x,P.z-o.z)<4.200)return{t:'slad',h:.6,f:()=>{P.dyn=0;act('gbm',o.i,r2(P.x),r2(P.z))}};
 for(const o of SLU)if(nS(o,2))return{t:'shebel',f:()=>{act('gwe',o.i,SWE[o.i]?0:1);inc('gweich')}};
 if(nS(SRUT,2.800))return{t:'srut',f:()=>{SFX.whoosh();inc('srut');fade(()=>{sHalt();P.y=SY+6;P.mode=4;P.y0=P.y;SFX.squawk()})}};
 if(hypot(P.x-SX,P.z-SZ+38)<3.600&&P.y<SY+2)return(S.mk|0)===9&&!mF_()?{t:'gvoll',f:vollLos}:{t:'slore',f:sLost};
 if((S.mk|0)>7&&nS(SGOL,2.600))return{t:'nrein',f:nHin};
 return null}
const evS2=onEvent;onEvent=(e,by)=>{const[k,a,b,c]=e,my=by===NET.me;
 if(k==='gwe'){const i=num(a,0,1)|0;SWE[i]=b===1?1:0;SWT[i]=floor(ck());if(STGt.visible)sfxAt('weiche',SLU[i].x,SLU[i].z,60);if(my&&P.mode===59){SFX.weiche();toast('Weiche: '+[['Ostkurve','Kristallkammer'],['Südkurve','Schanze']][i][SWE[i]],1)}}
 else if(k==='gbm'){const o=SPF[num(a,0,2)|0];if(o.auf>now||o.zt)return;o.zt=now+3.100;o.my=my;o.n=0;const q=clamp(num(b,SX-SHW,SX+SHW),o.x-4,o.x+4),r=clamp(num(c,SZ-SHD,SZ+SHD),o.z-4,o.z+4);o.d.position.set(q,sBod(q,r)+.35,r);o.d.visible=true;if(inO(P.x,P.y,P.z))sfxAt('zuend',o.x,o.z)}
 else if(k==='gpu'){if(P.mode===59&&P.dra&&a===NET.me)pumpe(by)}
 else if(k==='gsr'){const n=num(a,0,1e14)|0;if(SRQ.n===n&&SRQ.hp>0){SRQ.hp-=num(b,1,6,1);SRQ.wer.add(by);if(my)SRQ.ich=1;const o=SRB[n%SRB.length];puff(o.x+rnd(-1.500,1.500),o.y+rnd(.5,3),o.z+rnd(-1.500,1.500),12,4,3);if(STGt.visible)sfxAt('stone',o.x,o.z);if(SRQ.hp<=0)schuttFrei(o)}}
 else evS2(e,by)};
function sprTick(){for(const o of SPF){const z0=o.z;if(o.zt){const t=3.100-(o.zt-now),da=inO(P.x,P.y,P.z)&&hypot(P.x-o.x,P.z-z0)<45;if(o.n<1&&t>.5){o.n=1;if(da)toast('Dora: «Eins …»',1)}if(o.n<2&&t>1.800){o.n=2;if(da)toast('Dora: «Zwei …»',1)}
   if(t>=3.100){o.zt=0;o.auf=now+300;o.bis=floor(ck()+300);o.d.visible=false;if(da){SFX.donner();SFX.crash();shake=1;for(let i=0;i<6;i++)puff(o.x+rnd(-2,2),o.y+rnd(.5,3.500),z0+rnd(-2,2),16,8,6);const dx=P.x-o.x,dz=P.z-z0,d=hypot(dx,dz)||1;if(d<7.500&&P.mode<2){hitMe(dx/d,dz/d,17,'Dora: «… drei.» Verrusst');inc('sruss')}else if(play)toast('BUMM. «… drei.»',1);inc('gspreng');gain(20)}}}
  if(o.auf&&o.auf<now){if(sTief()&&P.z>z0-3)o.auf=now+5;else{o.auf=0;o.bis=0;if(STGt.visible){sfxAt('dumpf',o.x,z0,60);puff(o.x,o.y+2,z0,30,4,3)}}}
  const zu=!(o.auf>now);o.m.visible=zu;o.s.off=zu?0:1}}
// Sprengmeister: Ducken und Springen zündet eine Ladung unter den Füssen, überall
function raketSprung(){const v=rk('sprengm');if(!v||!I.jp||!I.dive||P.mode!==4||P.airT>.12||P.kd||P.ab||now<(P.rkt||0)||race&&race.on)return;P.rkt=now+14-v*3;P.vy=14+v*3;P.launch=false;shake=.5;SFX.donner();SFX.rakete();puff(P.x,P.y+.2,P.z,40,6,4);inc('srak');welle(3+v,4,'Sprengmeister')}

// ───────── Schlagwetter: alle vier Minuten, gleich für alle ─────────
const sWet=()=>{const c=ck(),u=c-floor(c/240)*240;return u<17?u:-1};let sWn=0;
function wetTick(){const t=sWet();if(t<0){sWn=0;return}if(!sWn){sWn=t<4?1:9;if(sWn===1){SFX.gsirene();toast('Schlagwetter!',1);setTimeout(()=>toast('Fünfzehn Sekunden. Ab in den Bahnhof oder in eine Halle!'),900)}return}
 if(sWn===1&&t>=15){sWn=9;const sicher=[...SRM].some(q=>hypot(P.x-SX-q[0],P.z-SZ-q[1])<q[2]+1);SFX.donner();shake=.7;for(let i=0;i<10;i++)puff(P.x+rnd(-7,7),P.y+rnd(.5,3),P.z+rnd(-7,7),6,5,3);if(sicher){inc('swet');gain(20);toast('In Sicherheit.',1)}else if(P.mode<2){const a=Math.random()*TAU;hitMe(sin(a),cos(a),13,'Schlagwetter')}else if(P.mode===59){P.lv=20;toast('Mit der Druckwelle!',1);inc('swel')}}}

// ───────── Einsturz: Schutt auf dem Gleis, wegklapsen oder mit Schwung durch ─────────
// Je Zyklus von 240 s fällt er bei Sekunde 90 an einer von vier Stellen und bleibt höchstens 105 s liegen
const SRB=[['A',104],['C',96],['D',62],['B',44]].map(([k,s],i)=>{const q=sAt(k,s),o={i,k,s,...ptS(q[0],q[2])};o.m=mesh(SPF[i%3].m.geometry,HFM);o.m.position.set(o.x,o.y,o.z);o.m.rotation.y=q[3];o.m.visible=false;STGt.add(o.m);o.b=addS({t:0,x:o.x,z:o.z,hx:4,hz:1.200,y0:o.y-1,y1:o.y+7,c:cos(q[3]),s:sin(q[3])});o.b.off=1;return o}),SRQ={n:-1,hp:0,da:0,ich:0,wer:new Set()};
const srZ=()=>{const c=ck()-90,n=floor(c/240);return[n%1e6,c-n*240]};
function schuttTick(da){const[n,u]=srZ();if(n!==SRQ.n){SRQ.n=n;SRQ.hp=12;SRQ.ich=SRQ.da=SRQ.w=0;SRQ.wer.clear()}const o=SRB[n%SRB.length],nah=da&&hypot(P.x-o.x,P.z-o.z)<34;
 if(u<4){if(nah){if(!SRQ.w){SRQ.w=1;SFX.donner();toast('Es knirscht. Einsturz!',1)}shake=max(shake,.15);if(Math.random()<.3)puff(o.x+rnd(-2,2),o.y+4.500,o.z+rnd(-2,2),3,1.500,-2)}}
 else if(u<105){if(!SRQ.da){SRQ.da=1;if(nah&&u<6&&SRQ.hp>0){SFX.crash();shake=.8;for(let i=0;i<5;i++)puff(o.x+rnd(-2,2),o.y+rnd(0,3),o.z+rnd(-2,2),14,6,3);const dx=P.x-o.x,dz=P.z-o.z,d=hypot(dx,dz)||1;if(d<3.500&&P.mode<2)hitMe(dx/d,dz/d,10,'Einsturz');else toast('Klapst den Schutt weg. Zusammen geht es schneller.')}}}
 else SRQ.da=0;
 for(const q of SRB){const an=q===o&&!!SRQ.da&&SRQ.hp>0;q.m.visible=an;q.b.off=an?0:1;if(an){const k=.45+.55*SRQ.hp/12;q.m.scale.set(1,k,1);q.m.position.y=o.y+max(0,1-(u-4)*3)*4}}}
function schuttKlaps(){const o=SRB[max(0,SRQ.n)%SRB.length];if(!SRQ.da||SRQ.hp<=0||hypot(P.x-o.x,P.z-o.z)>4.600||abs(P.y-o.y)>3)return false;act('gsr',SRQ.n,1+rk('spitz'));return true}
function schuttFrei(o){if(STGt.visible){SFX.crash();for(let i=0;i<4;i++)puff(o.x+rnd(-2,2),o.y+rnd(0,3),o.z+rnd(-2,2),12,6,4)}if(SRQ.ich){inc('sgrab');gain(SRQ.wer.size>1?45:25);toast(SRQ.wer.size>1?'Gemeinsam frei geklapst!':'Strecke frei!',1)}}
function schuttRammen(s0,k0){const o=SRB[max(0,SRQ.n)%SRB.length];if(!SRQ.da||SRQ.hp<=0||P.le!==o.k)return false;const a=k0===P.le?s0:0;if(!(a<o.s-1.600&&P.ls>=o.s-1.600))return false;
 if(P.lv>13){act('gsr',SRQ.n,6);P.lv*=.6;shake=.7;SFX.crash();inc('sdurch');toast('Mit Schwung durch den Schutt!',1);return false}
 const q=sAt(o.k,o.s-3);SFX.crash();shake=.6;toast('Schutt auf dem Gleis! Mehr Schwung oder klapsen.',1);P.x=SX+q[0];P.z=SZ+q[2];P.y=SY+q[1]+.6;P.mode=4;P.vx=-sin(q[3])*4;P.vz=-cos(q[3])*4;P.vy=5;P.roll=P.pitch=0;toAir(0);P.safe=now+1;return true}

// ───────── Draisine: zu zweit abwechselnd pumpen ─────────
const DRAG=merge([[RBX(1.500,.16,2.900),'#a9733f',M4(0,.32,-.45)],[RBX(.16,.8,.16),'#4b5168',M4(0,.75,-.45)],...[-1,1].flatMap(s=>[.55,-1.450].map(z=>[cyl(.26,.26,.12,14),'#2b2e3c',M4(s*.62,.16,z,0,0,PI/2)]))]),DRAH=merge([[RBX(.12,.12,1.500),'#ffc22e',M4(0,0,0)],[RBX(.9,.09,.09),'#d8322f',M4(0,.06,.72)],[RBX(.9,.09,.09),'#d8322f',M4(0,.06,-.72)]]);SHARED.add(DRAG);SHARED.add(DRAH);
const draM=()=>{const g=new T.Group(),h=mesh(DRAH,SHINY);h.position.set(0,1.180,-.45);g.add(mesh(DRAG,HFM),h);g.h=h;return g},SDRS=SBAS+8,DRA0=draM();
{const q=sAt('A',SDRS);DRA0.position.set(SX+q[0],SY+q[1]-.1,SZ+q[2]);DRA0.rotation.y=q[3];STGt.add(DRA0)}
const DRAP=ptS(sAt('A',SDRS)[0],sAt('A',SDRS)[2]);
function draPose(o,m,s,b){const u=o.u,an=m===59&&!!(b&32);if(an&&!u.dra){u.dra=draM();o.add(u.dra)}if(u.dra){u.dra.visible=an;if(an){u.dra.scale.setScalar(1/s);u.dra.position.set(0,-.4/s,0);const v=o===avatar?P.lv:4;u.dph=(u.dph||0)+.02+v*.012;u.dra.h.rotation.x=sin(u.dph)*.32}}if(m===59&&b&96){const a=sin(now*6+(b&64?PI:0))*.5;u.L.rotation.set(-1.200+a,0,.2);u.R.rotation.set(-1.200+a,0,-.2)}}
function pumpe(by){if(by===P.plw&&now-(P.plt||0)<.6)return;const w=by!==P.plw&&!!P.plw&&now-(P.plt||0)<1.600;P.plw=by;P.plt=now;P.dlos=1;P.lv+=w?2.600:1.100;SFX.quietsch();if(w){P.pln=(P.pln||0)+1;if(P.pln%12===0){inc('sdrai');gain(15);toast('Im Takt!',1)}}else P.pln=0}
function draLos(){sLost();P.dra=1;P.dlos=0;P.lv=0;P.ls=SDRS;P.plw=null;P.pln=0;toast('Springen pumpt. Zu zweit abwechselnd geht es richtig schnell.')}
const draVon=r=>r&&r.mode===59&&r.al&&r.al[2]&32;
function mitDra(dt){const r=remotes.get(P.mit);if(P.lx||!draVon(r)){P.lx=0;P.mit=null;P.mode=4;P.vx=cos(P.yaw)*3;P.vz=-sin(P.yaw)*3;P.vy=4.500;toAir(0);P.safe=now+1;return}
 P.x=r.x-sin(r.yaw)*1.250;P.z=r.z-cos(r.yaw)*1.250;P.y=r.y;P.yaw=r.yaw;P.sp=r.sp;P.pitch=P.roll=0;P.vx=P.vz=P.vy=0;if(I.jp){act('gpu',P.mit);P.pms=(P.pms||0)+1;if(P.pms%12===0){inc('sdrai');gain(15)}}}

// ───────── Geisterlore: hält alle acht Minuten im Bahnhof und fährt dann durch die Wand ─────────
const GEIM=new T.MeshStandardMaterial({color:'#bfffe6',emissive:'#4dffb8',emissiveIntensity:.9,transparent:true,opacity:.55,depthWrite:false}),GLOR=mesh(LORG,GEIM,false);STGt.add(GLOR);
const GEZ=ptS(0,-21),GEA=ptS(4.600,-21),GEN=ptS(-2.600,-22.500),SGS=SBAS-7;let geiW=0;
function geiS(){const c=ck(),u=c-floor(c/480)*480-200;if(u<0)return null;if(u<15)return{k:'A',s:SGS,h:1};const s=SGS+(u-15)*9,L=SEDt.A.L;return s<L?{k:'A',s}:s<L+60?{k:'C',s:s-L}:null}
const geiO=g=>{const q=sAt(g.k,g.s);return{x:SX+q[0],y:SY+q[1]-.15,z:SZ+q[2],w:q[3],n:q[4]}};
function geiTickS(da){const g=geiS();GLOR.visible=!!g;for(const m of GEMO){m.position.y=m.y0+.15+sin(now*1.600+m.i*2)*.12;if(hypot(P.x-m.position.x,P.z-m.position.z)<7)m.rotation.y=atan2(P.x-m.position.x,P.z-m.position.z)}
 if(!g){geiW=0;return}const o=geiO(g);GLOR.position.set(o.x,o.y+.1+sin(now*3)*.06,o.z);GLOR.rotation.y=o.w;if(da&&!geiW){geiW=1;SFX.gklopf();toast('Im Bahnhof steht eine Lore. Niemand sitzt drin.')}}
function geiFahrt(dt){const g=geiS();if(!g){P.gei=0;P.mode=0;P.lx=0;geiHalt();return}const o=geiO(g);P.x=o.x;P.y=o.y+.45;P.z=o.z;P.yaw+=adiff(o.w,P.yaw)*min(1,dt*12);P.pitch=-o.n*.7;P.roll=0;P.vx=P.vy=P.vz=0;P.sp=g.h?0:9}
function geiHalt(){P.x=GEZ.x+2;P.z=GEZ.z+1;P.y=GEZ.y+.1;P.vx=P.vy=P.vz=0;P.pitch=P.roll=0;P.safe=now+2;P.yaw=camYaw=-PI/2;camInit=false;SFX.whoosh();inc('sgeh');if(S.s.sgeh===1){gain(120);geld(15);toast('Das geheime Znünizimmer. 15 Stäbli',1)}else{gain(15);toast('Das geheime Znünizimmer',1)}}
const GEMO=[[-3.900,-19.500],[-1,-24.800],[-4.300,-23]].map(([x,z],i)=>{const q=ptS(x,z),m=mesh(MWG,GEIM,false);m.position.set(q.x,q.y,q.z);m.y0=q.y;m.i=i;STGt.add(m);return m});
bau(()=>{kFrame(GEN.x,GEN.y,GEN.z,0);kCyl(0,0,0,.2,.8,'#4a2f1c',8,1,1);kCyl(0,.8,0,1.100,.1,'#a9733f',18,1,0);for(let i=0;i<4;i++)kP('sph 9 6',M4(cos(i*1.600)*.6,.97,sin(i*1.600)*.6,0,0,0,.17,.1,.17),i%2?'#ffd257':'#e8a231');kP('cyl 10 1',M4(0,.9,0,0,0,0,.12,.3,.12),'#fff6ea');kFrame(GEA.x,GEA.y,GEA.z,0);kP('tor 20 .200',M4(.6,1.100,0,0,PI/2,0,.9),'#8f95a8')},HFM,STGt);
sSt('Znüni: 8 bis 17 Uhr',3.400,.55,-.5,3.400,-26.300,0,'#fff6ea','#2a1a10');
function netzCtx(){const g=geiS();if(g&&g.h&&nS(geiO(g),2.800))return{t:'sgei',f:()=>{sLost();P.gei=1;SFX.whoosh();toast('Sie weiss, wohin.')}};
 for(const[id,r]of remotes)if(draVon(r)&&(r.sp||0)<6&&hypot(r.x-P.x,r.z-P.z)<2.800&&![...remotes.values()].some(q=>q.mode===59&&q.al&&q.al[2]&64&&hypot(q.x-r.x,q.z-r.z)<2))return{t:'smit',f:()=>{sLost();P.mit=id;P.le=null;P.pms=0;toast('Springen pumpt. Immer abwechselnd.')}};
 if(nS(DRAP,2.400))return{t:'sdra',f:draLos};
 if(nS(GEA,2))return{t:'sgraus',f:()=>{SFX.whoosh();fade(sHalt)}};
 if(nS(GEN,2.300)&&now>(P.znu||0))return{t:'sznu',f:()=>{P.znu=now+40;S.en=min(magen(),S.en+50);SFX.eat();inc('sznu');dirty=true;sag_(GEMO[S.s.sznu%3].position,pick(['Wir machen seit elftausend Jahren Znüni. Um neun geht es weiter.','Der Direktor weiss von nichts. Der Direktor sitzt da drüben.','Unten klopft es. Wir machen nie auf.','Nimm noch ein Stück. Es wird nicht weniger. Wir haben es versucht.']),4)}};return null}

// ───────── Maulwurfsgang: Shift halten, überall. Modus 60 ─────────
const MHG=merge([[sph(12,7),'#5a4030',M4(0,.02,0,0,0,0,.62,.34,.62)],[sph(8,5),'#7a5638',M4(.3,.12,.25,0,0,0,.26)],[sph(8,5),'#4a3428',M4(-.34,.08,-.1,0,0,0,.28)]]);SHARED.add(MHG);
function maulStart(dt){if(!rk('maulw')||P.mode>1||!I.dive||P.kd||P.ab||P.dyn||P.kar||race&&race.on||now<(P.mwc||0)||P.y-gl(P.x,P.z,P.y)>.15||P.y<WL(P.x,P.y,P.z)){P.mwh=0;return}P.mwh=(P.mwh||0)+dt;if(P.mwh<.45)return;P.mwh=0;P.mode=60;P.mwt=.9+rk('maulw')*.5;P.pitch=P.roll=0;P.vx=P.vz=P.vy=0;P.ride=null;SFX.knusper();puff(P.x,P.y+.2,P.z,24,4,3)}
function maulGang(dt,mv){P.mwt-=dt;const fx=sin(camYaw),fz=cos(camYaw);let w=P.yaw;if(mv)w=atan2(fx*I.y-fz*I.x,fz*I.y+fx*I.x);P.yaw+=adiff(w,P.yaw)*min(1,dt*9);const v=P.sp=8.500+rk('maulw');P.vx=sin(P.yaw)*v;P.vz=cos(P.yaw)*v;
 const nx=P.x+P.vx*dt,nz=P.z+P.vz*dt,ok=(x,z)=>gl(x,z,P.y)-P.y<v*dt*1.500+.06;if(ok(nx,nz)){P.x=nx;P.z=nz}else if(ok(nx,P.z))P.x=nx;else if(ok(P.x,nz))P.z=nz;if(solidZ(P))aCollide(P,.42,1);const h=gl(P.x,P.z,P.y);
 if(P.y<WL(P.x,P.y,P.z)-.5){P.mwc=now+6;P.mode=0;enterWater();return}
 if(P.y-h>.55||P.mwt<=0||I.jp){P.mwc=now+8-rk('maulw');P.vx*=.35;P.vz*=.35;P.vy=6;P.y+=.1;toAir(0);SFX.crash();puff(P.x,P.y+.2,P.z,30,5,4);inc('smaul');welle(2.200+rk('maulw')*.3,4,'Maulwurfsgang');return}
 P.y=h;if(Math.random()<dt*26)puff(P.x,P.y+.1,P.z,2,1.500,1.500)}
function maulPose(o,m,s){const u=o.u,an=m===60;if(an&&!u.mhg){u.mhg=mesh(MHG,HFM);o.add(u.mhg)}if(u.mhg){u.mhg.visible=an;u.mhg.rotation.y=now*3;if(an){u.tilt.visible=false;u.mgw=1}else if(u.mgw){u.mgw=0;u.tilt.visible=true}}}

// ───────── Abgleich: wer dazukommt, übernimmt Weichen, offene Wände und Schutt aus der Anwesenheit ─────────
const SWT=[0,0];let sAbT=0;
function sPack(){const s=SRQ.da&&SRQ.hp<12;return SWT[0]||SWT[1]||NW.t||s||SPF.some(o=>o.bis)?[SWE[0],SWT[0],SWE[1],SWT[1],...SPF.map(o=>o.bis||0),s?SRQ.n:-1,s?max(0,SRQ.hp):12,NW.z,NW.t,r2(NW.v)]:null}
function sAbgleich(){if(now<sAbT||!NET.room)return;sAbT=now+.7;const c=ck();for(const p of NET.room.peers()){const a=p.presence&&p.presence.gs;if(p.isMe||!Array.isArray(a))continue;
 for(const i of[0,1]){const t=num(a[i*2+1],0,c+5,0);if(t>SWT[i]+1.500){SWT[i]=t;SWE[i]=a[i*2]===1?1:0}}
 {const t=num(a[10],0,c+5,0);if(t>NW.t+1.500){NW.z=num(a[9],0,2)|0;NW.t=t;NW.v=num(a[11],-1,6)}}
 for(const o of SPF){const b=num(a[4+o.i],0,c+302,0);if(b>c+2&&!o.zt&&!(o.auf>now)){o.auf=now+b-c;o.bis=b}}
 if(num(a[7],-1,1e6,-1)===SRQ.n)SRQ.hp=min(SRQ.hp,num(a[8],0,12,12))}}

// ───────── Karte und Takt ─────────
function sMap(){const k=document.createElement('canvas');k.width=k.height=208;const x=k.getContext('2d'),d=x.createImageData(208,208);for(let j=0;j<208;j++)for(let i=0;i<208;i++){const a=(i/208-.5)*152,b=(j/208-.5)*152,q=abs(a)<SHW-1&&abs(b)<SHD-1?sFrei(SX+a,SZ+b):-9;d.data.set([...(q>.2?[176,132,88]:q>-.8?[92,62,42]:[30,22,28]),255],(j*208+i)*4)}x.putImageData(d,0,0);const X=v=>(v/152+.5)*208;x.lineWidth=2.500;x.strokeStyle='#2b2622';for(const e in SEDt){x.beginPath();SEDt[e].p.forEach((p,i)=>i%5&&i<SEDt[e].p.length-1||x[i?'lineTo':'moveTo'](X(p[0]),X(p[2])));x.stroke()}x.fillStyle='#8fe3ff';x.beginPath();x.arc(X(0),X(8),7,0,TAU);x.fill();return k}
function sPunkte(dot){for(const o of SLU)dot(o.x,o.z,SWE[o.i]?'#8fe3ff':'#5dffb0',4,'#141018');for(const o of SPF)if(!(o.auf>now))dot(o.x,o.z,'#5a4030',4,'#d8322f');{const o=SRQ.hp>0&&SRQ.da&&SRB[SRQ.n%SRB.length];if(o)dot(o.x,o.z,'#a8743a',5,'#d8322f')}const z=mZiel();dot(z[0],z[1],'#ffc22e',6+sin(now*5),'#fff')}
let karT=0;
function sTick(dt){if(avatar)sPose(avatar,play?P.mode:0,scl(),grBits());for(const r of remotes.values())if(r.o)sPose(r.o,r.mode,SCALE[r.o.u.st],r.al?r.al[2]:0);sAbgleich();
 if(play){raketSprung();maulStart(dt)}const da=play&&inO(P.x,P.y,P.z);
 if(!da){if(P.mode===59)P.mode=0;P.kar=P.dyn=0}
 sprTick();schuttTick(da);if(!da&&!STGt.visible)return;geiTickS(da);
 KARM.visible=(S.mk|0)>4||(S.mk|0)===4&&!P.kar;{const h=(S.mk|0)>4||(S.mk|0)===4&&mF_(),q=h?SKAF:SKARI;KARM.position.set(q.x,q.y+(h?1.380:.25)+abs(sin(now*3))*.05,q.z);KARM.rotation.y=h?sin(now)*.8:sin(now*31)*.12}
 SEM2.position.y=SEPU.y+abs(sin(now*1.400))*.04;posePenguin(DORA,0,0,0,0,dt,now);if(hypot(P.x-SDOR.x,P.z-SDOR.z)<9)DORA.rotation.y=atan2(P.x-SDOR.x,P.z-SDOR.z);
 for(const o of SSTR){const an=(S.mk|0)<6&&o.v<3;o.s.visible=o.st.visible=an;o.m.position.y=o.y+abs(sin(now*(an?6:2)+o.i))*.12+(now-o.h<.4?.25:0);o.m.rotation.y=an?atan2(P.x-o.x,P.z-o.z):o.i*1.200+sin(now+o.i)*.4}
 SHEB.forEach((h,i)=>{h.h.rotation.z=lerp(h.h.rotation.z,SWE[i]?-.6:.6,min(1,dt*9));h.p.rotation.z=SWE[i]?0:PI/2});
 SLOR.visible=P.mode!==59||!!(P.dra||P.mit||P.gei);DRA0.visible=P.mode!==59||!P.dra;if(!da)return;
 sLicht(dt);wetTick();for(const o of SSTR)blob(o.x,o.y,o.z,.5);
 // Fremde Loren überfahren
 if(P.mode<2)for(const r of remotes.values())if(r.mode===59&&hypot(r.x-P.x,r.z-P.z)<1.400&&abs(r.y-P.y)<1.500){hitMe(sin(r.yaw),cos(r.yaw),12,'Lore');break}
 // Kari: singt bei Licht, flieht im Dunkeln
 if(P.kar){if(S.wear===24&&P.lam<=0||S.wear!==24&&sHell(P.x,P.z)<.3&&hypot(P.x-SKARI.x,P.z-SKARI.z)>9||P.mode===2){P.kar=0;SFX.karip();puff(P.x,P.y+1.500,P.z,10,3,3);inc('skarw');toast(P.mode===2?'Kari ist weggeflogen.':'Zu dunkel! Kari ist zurück ins Nest geflogen.',1)}else if(now>karT){karT=now+3+Math.random()*4;const h=sHell(P.x,P.z)>.5;if(h)SFX.karip();sag_(P,h?pick(['♪ Tirili! ♪','♪ Licht! Licht! ♪']):pick(['Ist da jemand?','Ich habe keine Angst. Doch.','War das Gas? Riecht das nach Gas?']),2.900)}}
 if(P.dyn&&P.mode===2){P.dyn=0;SFX.donner();shake=.8;puff(P.x,P.y+.6,P.z,40,7,6);P.vy=9;inc('spech');toast('Du bist hingefallen. Mit Dynamit.',1)}
 if((S.mk|0)===4&&!P.kar&&!mF_()&&hypot(P.x-SKARI.x,P.z-SKARI.z)<16&&now>karT){karT=now+4;sag_(SKARI,pick(['(zitter)','Piep?','Wer hat das Licht ausgemacht? Vor elf Jahren?']),1.500);SFX.karip()}}
const DISC_S=[()=>S.s.sda,()=>S.s.slift,()=>S.s.gkari,()=>S.s.gstreik,()=>S.s.gspreng,()=>S.s.sspr,()=>S.s.sluck,()=>S.s.sruss,()=>S.s.srut,()=>S.s.swet,()=>S.s.sleg,()=>S.s.spech,()=>S.s.srak,()=>S.s.gende2,()=>S.s.sgrab,()=>S.s.sdurch,()=>S.s.sgeh,()=>S.s.sdrai,()=>S.s.smaul];
