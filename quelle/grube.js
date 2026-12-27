// ═════════ Grube Goldbraun: Tagebau, Hannes, Kipper, Förderband, Maulwürfe, Steiger Sepp ═════════
// Modus 58: auf dem Förderband liegen oder durch die Luft geworfen werden (P.gw)
Object.assign(SK,{
 spitz:{b:13,n:'Spitz\u00adschnabel',m:3,g:'M3 12c5-6 11-7 18-5-6 1-9 4-10 9M3 12l8 4M14 18l3 3M18 15l3 2'},
 panz:{b:13,n:'Panade\u00adpanzer',m:2,r:'spitz',g:'M12 2l8 3v6c0 6-4 9-8 11-4-2-8-5-8-11V5zM9 9h.1M14 8h.1M11 13h.1M15 13h.1M12 17h.1'}});
BR.push('Grube');ORTZ.grube='M2 20h20M4 20l3-5h3l2-4h3l2-4h4M5 9l5-5M4 5c3-2 6 0 7 3';
SK.spitz.o=SK.panz.o='grube';SK.spitz.q=()=>S.s.gbrk||0;SK.panz.q=()=>S.s.gpan||0;
Object.assign(LBT,{gsepp:'Mit Sepp reden',ghelm:'Helm nehmen',gstem:'Stempeln',gbros:'Brocken aufs Band legen',gband:'Aufs Band liegen',gab:'Vom Band springen',gkant:'Paniertes essen',glift:'Lift rufen',gdir:'Anklopfen',gtor:'Am Tor rütteln',gnull:'Lauschen',grohr:'Ins Rohr schauen'});
Object.assign(SFX,{
 gsirene:()=>{tone(330,660,.9,.2,'sawtooth',0,.1);tone(660,330,1.100,.2,'sawtooth',.9,.05)},
 stempel:()=>{tone(150,60,.1,.5,'square',0,.002);tone(1900,1700,.25,.16,'triangle',.09,.002)},
 gklopf:()=>{tone(75,32,.5,.8,'sine',0,.003);hiss(140,.3,.5,.8)},
 knusper:()=>{for(let i=0;i<4;i++)hiss(2600+i*500,.035,.4,2,1800,i*.045)},
 zisch:()=>{hiss(5200,.8,.45,.8,2600);hiss(1900,.5,.3,1)},
 hicks:()=>{tone(180,520,.12,.45,'square',0,.004);tone(95,60,.25,.4,'sine',.1,.01)},
 brumm:()=>{tone(52,47,1.600,.35,'sawtooth',0,.3)}});
SHARED.add(WEAR[24]=merge([[new T.SphereGeometry(.315,24,12,0,TAU,0,PI*.5),'#ffc22e',M4(0,1.17,-.01,-.06)],[new T.TorusGeometry(.32,.03,8,30),'#d8941a',M4(0,1.18,0,PI/2-.06)],[RBX(.06,.05,.5),'#d8941a',M4(0,1.47,-.02,-.06)],[cyl(.075,.085,.07,16),'#3a3f55',M4(0,1.31,.29,PI/2-.2)],[cyl(.06,.06,.02,16),hdr(3.2,2.7,1.500),M4(0,1.318,.33,PI/2-.2)]]));

const obG=()=>inGr(P.x,P.z)&&P.y>-9;

// ───────── Gelände ─────────
const GRW=new T.Group(),GRKg=new T.Group();scene.add(GRW,GRKg);               // GRW: Kessel, weithin sichtbar. GRKg: alles Kleine
const kGrub=kRnd;kRnd=0;
{const M_=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.92}),'grube',{
  color:`float ao_=vColor.r,pf_=vColor.g,in_=vColor.b,n1_=fbm(vWP.xz*.05),n2_=fbm(vWP.xz*.8),sl_=1.-vWN.y,b_=vWP.y*.42+n1_*2.2;
   vec3 s_=mix(vec3(.30,.17,.09),vec3(.50,.29,.12),smoothstep(.35,.65,fract(b_)));
   s_=mix(s_,vec3(.86,.55,.16),smoothstep(.72,.8,fract(b_*.5+.2))*smoothstep(36.,24.,vWP.y));
   s_=mix(s_,vec3(.80,.52,.18),smoothstep(9.,3.,vWP.y)*.75);
   vec3 t_=mix(vec3(.45,.31,.19),vec3(.60,.43,.25),n2_);
   vec3 a_=mix(t_,s_,smoothstep(.08,.2,sl_))*(.74+.5*n2_);a_*=.9+.2*h21(floor(vWP.xz*9.));
   vec3 o_=mix(mix(vec3(.27,.43,.13),vec3(.46,.55,.18),n1_),mix(vec3(.36,.32,.31),vec3(.62,.57,.53),fbm(vec2(vWP.y*.5,vWP.x*.1+vWP.z*.12))),smoothstep(.16,.3,sl_+n2_*.06))*(.75+.5*n2_);
   a_=mix(o_,a_,in_);a_=mix(a_,mix(vec3(.63,.53,.40),vec3(.50,.40,.29),n2_),pf_);
   a_=mix(a_,mix(vec3(.80,.47,.12),vec3(.98,.70,.26),h21(floor(vWP.xz*7.))),smoothstep(7.2,5.2,length(vWP.xz-vec2(364.,689.6))));
   diffuseColor.rgb=a_*mix(vec3(.5,.48,.58),vec3(1.),ao_);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(.13,.11,.09);`});
 const wegG=(x,z)=>{let b=1e9;for(let i=0;i<RMP.p.length;i+=2){const p=RMP.p[i];b=min(b,(p[0]-x)**2+(p[2]-z)**2)}return max(sst(5.200,3.600,sqrt(b)),x<256?sst(5,3.400,abs(z-grSZ(x))):0)};
 const N=34,K=35;for(let a=0;a<4;a++)for(let b=0;b<4;b++){const P_=[],Q_=[],C_=[],I_=[],n=min(K,GNZ-b*K);for(let j=0;j<=n;j++)for(let i=0;i<=N;i++){const x=GX0+(a*N+i)*2.5,z=GZ0+(b*K+j)*2.5,h=HGG[(b*K+j)*(GNX+1)+a*N+i];P_.push(x,h,z);const nx=HS(x-2,z)-HS(x+2,z),nz=HS(x,z-2)-HS(x,z+2),l=hypot(nx,4,nz);Q_.push(nx/l,4/l,nz/l);
   let o=0;for(let k=0;k<6;k++){let m=0;for(const d of[3,8])m=max(m,(HS(x+cos(k*PI/3)*d,z+sin(k*PI/3)*d)-h)/d);o+=m/sqrt(1+m*m)}const r=gRad(x,z);C_.push(1-o/6*.6,wegG(x,z),sst(135,127,r));if(i<N&&j<n){const q=j*(N+1)+i;I_.push(q,q+N+1,q+1,q+1,q+N+1,q+N+2)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P_,3));g.setAttribute('normal',new T.Float32BufferAttribute(Q_,3));g.setAttribute('color',new T.Float32BufferAttribute(C_,3));g.setIndex(I_);const o=new T.Mesh(g,M_);o.receiveShadow=o.castShadow=true;GRW.add(o)}}

// ───────── Bauten ─────────
const gW=g=>atan2(-cos(g*PI/180),-sin(g*PI/180)),gF=(r,g,dy=0)=>{const[x,z]=gPol(r,g);kFrame(x,HGr(x,z)+dy,z,gW(g));return[x,z]};
const gSch=(t,w,h,x,y,z,ry,bg='#ffc22e',fg='#2a1a10',f)=>{const m=textP(t,w,h,bg,fg,f);m.position.set(x,y,z);m.rotation.y=ry;GRKg.add(m);return m};
const gVor=(r,g,a,d)=>{const[x,z]=gPol(r,g),w=gW(g);return[x+cos(w)*a+sin(w)*d,z-sin(w)*a+cos(w)*d]}; // Punkt vor einem Bau: a seitlich, d nach vorne
const SEPP={x:0,y:0,z:0,yaw:0},GKIS=gVor(125,196,3.200,1),GUHR=[247,704.600],GBU=gVor(30,BDG,0,1.500),GKAN=gVor(125,225,0,5),GLIF=gVor(125,275,0,4),GDIR=gVor(125,330,0,5.200),GTOR=gVor(60,265,0,2.600),GNUL=gVor(35.500,135,0,2.400),GROH=gVor(140,60,0,2.500);
[SEPP.x,SEPP.z]=gVor(125,196,0,1);SEPP.y=HGr(SEPP.x,SEPP.z);SEPP.yaw=gW(196);
bau(()=>{const B='#6b4526',D='#4a2f1c',H_='#a9733f',G='#ffc22e',E='#4b5168';
 // Einfahrtstor und Stempeluhr
 kFrame(244,HGr(244,700),700,PI/2);for(const s of[-1,1]){kBox(s*5.600,-1,0,.7,7.200,.7,B,1);kBox(s*5.600,6.200,0,1.100,.4,1.100,G,0)}kBox(0,5.200,0,12.400,.8,.5,B,0);kBox(0,6,0,9.600,2,.3,D,0);
 kFrame(GUHR[0],HGr(...GUHR),GUHR[1],PI/2);kBox(0,0,0,.9,1.500,.6,B,1);kBox(0,1.500,0,1.200,1,.7,G,0);kP('cyl 20 1',M4(0,2,.36,PI/2,0,0,.36,.06,.36),'#fffbe8');kBox(0,2,.42,.05,.26,.03,D,0);kBox(.08,1.980,.42,.2,.05,.03,D,0);kBox(0,1.200,.32,.5,.08,.1,'#141018',0);
 // Sepps Unterstand mit Helmkiste
 gF(125,196);for(const x of[-2.600,2.600])for(const z of[-1.800,1.800])kBox(x,-.5,z,.25,3.600,.25,B,1);kP('box',M4(0,3.100,0,.12,0,0,6.200,.2,4.800),H_);kBox(0,-.2,-1.900,5.200,2.600,.2,B,1);kBox(-1.800,0,-.8,1.600,.9,.9,H_,1);
 kFrame(GKIS[0],HGr(...GKIS),GKIS[1],gW(196));kBox(0,0,0,1.700,.8,1.100,H_,1);kBox(0,.8,0,1.800,.1,1.200,B,0);for(let i=0;i<3;i++)kP('sph 12 8',M4(-.5+i*.5,.95,0,0,0,0,.27,.24,.27),G);
 // Kantine
 gF(125,225);kBox(0,-1,0,10,4.400,6,'#c98f52',1);kP('box',M4(0,3.500,0,0,0,0,11,.4,7),B);for(let i=0;i<8;i++)kBox(-4.400+i*1.260,2.350,3.700,1.260,.14,1.700,i%2?'#fff6ea':'#d8322f',0);kBox(0,.9,3.050,6,1.100,.1,GLA,0);kBox(0,0,3.300,6.600,.9,.6,B,1);kCyl(3.600,3.700,-1.500,.4,1.800,E,10,1,0);for(const s of[-1,1]){kBox(s*3,0,6.500,1.900,.75,1,H_,1);for(const q of[-1,1])kCyl(s*3,0,6.500+q*1.100,.3,.45,B,8,1,0)}
 // Förderschacht
 gF(125,275);kBox(0,-1,0,5,4.500,5,E,1);kBox(0,0,2.550,2.200,2.800,.1,'#8f95a8',0);kBox(0,0,2.620,.08,2.800,.05,'#141018',0);for(const s of[-1,1]){kP('box',M4(s*2,3.500,0,0,0,s*.12,.4,9,.4),G);kP('box',M4(s*1.200,3.500,-2,.12,0,0,.3,8.500,.3),G)}kP('tor 20 .080',M4(0,12.600,0,0,0,0,1.500),D);kBox(0,11.800,0,2.400,.3,.4,G,0);kBox(1.700,1.200,2.600,.35,.5,.12,'#d8322f',0);
 // Direktion: das einzige Haus mit Teppich
 gF(125,330);kBox(0,-1,0,11,6.400,7,'#efe2cb',1);kBox(0,5.400,0,12,.6,8,'#8b2f3f',0);kBox(0,0,3.560,1.800,2.800,.1,'#5b2a1c',0);for(const s of[-1,1]){kBox(s*3.300,1.200,3.560,1.700,1.900,.1,GLA,0);kCol_(s*1.700,4.300,5,.3)}kBox(0,4.800,3.900,4.800,.4,1.600,'#efe2cb',0);kBox(0,.01,6.300,1.900,.06,5.200,'#b9792c',0);for(let i=0;i<14;i++)kP('sph 5 4',M4(sin(i*2.300)*.8,.09,4+i*.36,0,0,0,.13,.08,.13),'#dba24a');
 // Aufbereitung: Brecher, Friteuse, Lohnschalter
 gF(126,BDG);kBox(0,-1,-1.500,8,5,4.500,E,1);kBox(0,4,1.200,5,.4,3.400,'#8f95a8',0);for(const s of[-1,1]){kBox(s*2.700,-1,2.600,.5,5.400,.5,G,1);kP('box',M4(s*2.300,4.400,.6,0,0,s*-.3,.25,1.400,3.200),G)}kCyl(0,4,-1.600,2.200,1.500,'#c7cedd',20,1,0);kCyl(0,5.400,-1.600,1.950,.14,hdr(2.400,1.300,.2),20,1,0);kCyl(3,4,-2.700,.5,5,'#8f95a8',10,1,0);kBox(-5.500,0,0,2.600,2.900,2.600,H_,1);kBox(-5.500,1.100,1.320,1.700,1,.08,'#141018',0);kBox(-5.500,2.900,0,3,.3,3.100,B,0);
 // Haupttor zum Stollen und Stollen Null
 for(const[r,g,z]of[[60,265,0],[35.500,135,1]]){gF(r,g);for(const s of[-1,1])kBox(s*2.500,-.6,0,.8,5,2.600,B,1);kBox(0,4.200,0,6.400,.8,2.800,B,1);kBox(0,-.6,-.4,4.300,4.900,1.200,z?'#141018':H_,1);
  if(z){for(let i=0;i<5;i++)kP('box',M4(0,.5+i*.8,.45,0,0,(i%2?.16:-.2)+i*.03,4.900,.45,.16),i%2?H_:'#8a5a30')}else{kBox(0,-.3,.24,.1,4.400,.1,D,0);for(const y of[.6,3])kBox(0,y,.26,4.200,.3,.1,E,0);kP('tor 14 .180',M4(0,1.900,.45,0,0,0,.42),G)}}
 // Abwasserrohr
 gF(140,60);kP('cyl 24 1',M4(0,1.700,-3,PI/2,0,0,1.900,4,1.900),E);kP('cyl 24 1',M4(0,1.700,1.030,PI/2,0,0,1.600,.05,1.600),'#0a0812');for(let i=-2;i<3;i++)kBox(i*.6,.2,1.120,.1,3,.1,'#8f95a8',0);kBox(0,-.5,-1,3.600,4,3.800,E,1);
 // Band: Gerüst, Rollen, Seitenbleche
 kFrame(GRX,0,GRZ,-BDG*PI/180);{const n=16,w=atan2(BDY1-BDY0,BDR1-BDR0);for(const s of[-1,1])kP('box',M4((BDR0+BDR1)/2,(BDY0+BDY1)/2-.42,s*1.150,0,0,w,BDL+1,.55,.16),G);for(let i=0;i<=n;i++){const r=lerp(BDR0+1,BDR1-1,i/n),y=lerp(BDY0,BDY1,(r-BDR0)/(BDR1-BDR0)),g=HGr(GRX+BDX*r,GRZ+BDZ*r);if(y-g>.6)for(const s of[-1,1])kBox(r,g-.5,s*1.150,.22,y-g+.3,.22,E,0);kP('cyl 10 1',M4(r,y-.4,-1.100,PI/2,0,0,.2,2.200,.2),'#8f95a8')}}
 // Randpfosten der Rampe, Laternen
 for(let s=12;s<RMP.L-14;s+=15){const q=rmpAt(s);for(const k of[-1,1]){const x=q.x-q.dz*5.400*k,z=q.z+q.dx*5.400*k;kFrame(x,HGr(x,z),z,0);kBox(0,-.4,0,.22,1.500,.22,(s/15|0)%2?'#d8322f':'#fff6ea',0)}}
 for(const g of[190,212,240,258,300,315,345,20,60,100,130]){gF(119.500,g);kCyl(0,-.5,0,.13,4.400,E,7,.8,1);kP('sph 10 7',M4(0,4,0,0,0,0,.34),GLA)}
 for(const[r,g]of[[48,300],[48,20],[70,320],[98,60],[25,60],[24,330]]){gF(r,g);kCyl(0,-.5,0,.13,4.200,E,7,.8,1);kP('sph 10 7',M4(0,3.800,0,0,0,0,.34),GLA)}
},HFM,GRKg);
kRnd=kGrub;
gSch('Grube Goldbraun',9,1.100,243.800,HGr(244,700)+7.450,700,-PI/2,'#4a2f1c','#ffc22e',.8);gSch('Seit immer. Betreten auf eigene Flosse.',9,.6,243.800,HGr(244,700)+6.500,700,-PI/2,'#4a2f1c','#fff6ea',.6);
{const s=(r,g,a,y,d,t,w,h,bg,fg,f)=>{const[x,z]=gVor(r,g,a,d),[u,v]=gPol(r,g);gSch(t,w,h,x,HGr(u,v)+y,z,gW(g),bg,fg,f)};
 s(125,196,0,2.750,2.600,'Steiger Sepp',3.200,.6);s(125,225,0,4.300,3.200,'Kantine: heute Paniertes',8,.9,'#d8322f','#fff6ea');s(125,275,0,3.100,2.620,'Lift kommt gleich. 1987',4.200,.55,'#fff6ea','#2a1a10');s(125,330,0,4.500,4.740,'Direktion',4,.7,'#5b2a1c','#ffc22e');
 s(126,BDG,-5.500,2.600,1.400,'Lohn',2,.5);s(60,265,0,4.600,1.440,'Stollen: geschlossen',5,.6);s(35.500,135,0,4.600,1.440,'Hier ist nichts. Die Direktion.',5.400,.6,'#fff6ea','#2a1a10')}
gSch('Grube Goldbraun  ↑',4,.7,156.500,HS(156.500,691)+2.900,691.200,-PI/2,'#4a2f1c','#ffc22e',.6);{const p=mesh(new T.BoxGeometry(.18,3.200,.18),new T.MeshStandardMaterial({color:'#4a2f1c'}));p.position.set(156.650,HS(156.500,691)+1.400,691.200);scene.add(p)}

// ───────── Arbeitsuhr und Ereignisse: für alle gleich, weil aus der gemeinsamen Uhr gerechnet ─────────
// Zyklus 750 s = 5 Fenster zu 150 s, Ereignis je ab Sekunde 60. Im letzten Fenster klopft es, dann steht die Arbeit 12 s still.
const EVG=[{n:'Goldrausch',d:60},{n:'Feierabend',d:30},{n:'Schluckauf',d:40},{n:'Klopfen',d:12}],EVR=[[0,1,2,1],[2,0,1,0],[1,2,0,2],[1,0,2,0]];
const gEv=(c=ck())=>{const z=floor(c/750),u=c-z*750,f=min(4,floor(u/150)),t=u-f*150-60,k=f===4?3:EVR[z%4][f];return{k:t>=0&&t<EVG[k].d?k:-1,a:k,t,n:z*5+f}},gArb=(c=ck())=>{const z=floor(c/750);return c-z*12-clamp(c-z*750-660,0,12)};
let GEV=gEv(),gEvL=-9;const grEv=()=>GEV;

// ───────── Fahrzeuge ─────────
const HANGg=new T.Group(),HRAD=new T.Group(),HAUG=new T.Group(),KIPG=[];
{const g='#f0a81e',d='#3a3f55',h='#c7cedd',b=[];b.push([RBX(2,1.300,10),d,M4(-3,.65,0)],[RBX(2,1.300,10),d,M4(3,.65,0)],[RBX(5,.8,7),d,M4(0,1,-.8)],[RBX(6.400,1.300,6.800),g,M4(0,2.050,-.8)],[RBX(5.200,1.300,4.800),g,M4(0,3.350,-1.200)],[RBX(2.600,1.300,2.400),'#fff6ea',M4(0,4.650,-2.200)],[RBX(2.900,.2,2.700),d,M4(0,5.300,-2.200)],[RBX(1.600,.8,8),g,M4(0,4.400,4.600)],[RBX(.5,.5,2),d,M4(1,5,9.200)],[cyl(.12,.12,5,8),d,M4(0,6,.2,.9)],[RBX(2.200,1.500,2.400),d,M4(0,3.400,-5)],[cyl(.25,.3,1.800,10),d,M4(1.800,4.800,-2.800)]);
 for(const s of[-1,1])for(let i=0;i<5;i++)b.push([cyl(.5,.5,2.100,14),h,M4(s*3,.55,-4+i*2,0,0,PI/2)]);HANGg.add(mesh(merge(b),SHINY));
 const r=[[new T.TorusGeometry(2.900,.28,8,36),d,M4(0,0,0,0,PI/2)],[cyl(.7,.7,1.500,16),g,M4(0,0,0,0,0,PI/2)]];for(let i=0;i<8;i++){const a=i/8*TAU;r.push([RBX(1.500,.9,.8),g,M4(0,cos(a)*3.200,sin(a)*3.200,a)],[RBX(1.300,.3,.5),'#c98f2e',M4(0,cos(a)*3.600,sin(a)*3.600,a)],[RBX(.25,2.800,.25),h,M4(0,cos(a)*1.500,sin(a)*1.500,a)])}HRAD.add(mesh(merge(r),SHINY));HRAD.position.set(...RADO);HANGg.add(HRAD);
 HAUG.add(mesh(merge([-1,1].flatMap(s=>[[sph(14,10),'#fff',M4(s*.6,0,0,0,0,0,.45)],[sph(10,8),'#141018',M4(s*.55,0,.33,0,0,0,.2)]])),SHINY));HAUG.position.set(0,4.750,-.9);HANGg.add(HAUG);GRKg.add(HANGg);
 for(let i=0;i<2;i++){const G=new T.Group(),M=new T.Group(),c=i?'#19b3b0':'#d8322f';G.add(mesh(merge([[RBX(3,.5,6.200),d,M4(0,.75,0)],[RBX(3,1.500,1.700),c,M4(0,1.750,2.300)],[RBX(2.500,.7,.1),GLA,M4(0,2.050,3.160)],...[-1,1].flatMap(s=>[-2,0,2.200].map(z=>[cyl(.75,.75,.6,16),'#1a1d2e',M4(s*1.500,.72,z,0,0,PI/2)]))]),SHINY));
  M.add(mesh(merge([[RBX(3.300,.2,4.400),c,M4(0,.1,2.200)],...[-1,1].map(s=>[RBX(.18,.7,4.400),c,M4(s*1.560,.4,2.200)]),[RBX(3.300,.8,.18),c,M4(0,.45,4.330)],...Array.from({length:9},(_,k)=>[sph(7,5),k%2?'#c98f2e':'#a8691f',M4(sin(k*2.100)*1,.32,.6+k*.4,0,k,0,.5,.2,.45)])]),SHINY));M.position.set(0,1.050,-3.150);G.add(M);G.userData.m=M;GRKg.add(G);KIPG.push(G)}}
let hKitz=0;
function fahrTick(dt){const T_=gArb(),alt=play&&P.mode<2&&P.gfo!==undefined?GFZ[P.gfo]:null,L=alt&&gLok(alt,P.x,P.z),yw=alt?alt.yaw:0;
 for(const o of GFZ){if(o.i)kipAt(o.i,T_,o);else hanAt(T_,o)}
 if(alt&&!(alt.kp>.02)){const[x,z]=gWelt(alt,...L);if(hypot(x-P.x,z-P.z)<3){P.x=x;P.z=z;P.y+=0;const d=adiff(alt.yaw,yw);P.yaw+=d;camYaw+=d;const g=gFl(P.x,P.z,P.y+1,alt);if(g>-50&&abs(g-P.y)<1.200)P.y=g}}
 // Wer mitfährt und unten ankommt, wird mit ausgekippt
 if(alt&&alt.kp>.02){P.gfo=undefined;wurfLos(1.400,5);toast('Abgeladen',1);inc('gkipp')}
 P.gfo=undefined;if(!play)return;if(P.mode<2&&obG())for(const o of GFZ){if(abs(P.x-o.x)>9||abs(P.z-o.z)>9)continue;const g=gFl(P.x,P.z,P.y,o);if(g>-50&&abs(g-P.y)<.12&&g>HGr(P.x,P.z)+.3){P.gfo=o.i;if(o.i===0&&!S.s.ghan){inc('ghan');gain(25);toast('Du stehst auf Hannes.',1)}else if(o.i&&!P.gkt){P.gkt=1;inc('gmit')}}}
 if(P.gfo===undefined)P.gkt=0;
 // Seitenwände: hinausschieben, und wer davor steht, fliegt
 if((P.mode<3||P.mode===4)&&P.gfo===undefined)for(const o of GFZ){if(hypot(P.x-o.x,P.z-o.z)>9)continue;const[a,b]=gLok(o,P.x,P.z),m=.42;for(const k of o.k){const y0=o.y+k[4],y1=o.y+k[5]+b*o.sl;if(a>k[0]-m&&a<k[1]+m&&b>k[2]-m&&b<k[3]+m&&y1>P.y+.75&&y0<P.y+1){const d=[a-k[0]+m,k[1]+m-a,b-k[2]+m,k[3]+m-b],i=d.indexOf(min(...d)),q=[[k[0]-m,b],[k[1]+m,b],[a,k[2]-m],[a,k[3]+m]][i],[x,z]=gWelt(o,...q);P.x=x;P.z=z;if(o.v&&P.mode<2&&i===(o.v>0||o.i?3:2)){const s=sin(o.yaw)*(i===3?1:-1),c=cos(o.yaw)*(i===3?1:-1);hitMe(s,c,o.i?13:8,o.i?'Muldenkipper':'Hannes')}break}}}
 // Schaufelrad: hebt auf und wirft in den Panadehaufen
 {const o=GFZ[0],[a,b]=gLok(o,P.x,P.z);if((P.mode<3||P.mode===4)&&GEV.k!==3&&abs(a)<1.400&&hypot(b-RADO[2],P.y+.6-o.y-RADO[1])<4.700&&!(P.safe>now)){SFX.crash();wurfLos(3.400,26);toast('Hannes hat dich abgebaut!',1);inc('gwurf');gain(10)}}}
function wurfLos(T_,H_){const[x,z]=gPol(12+rnd(-1.500,1.500),240);P.mode=58;P.gw={x:P.x,y:P.y,z:P.z,X:x,Z:z,Y:HGr(x,z),t:0,T:T_,H:H_};P.gfo=undefined;P.ride=null;P.vx=P.vz=P.vy=0;SFX.squawk();SFX.whoosh()}
function kruste(t=60,n=1){const q=rk('panz');P.pan=now+t+q*30;P.pn=n+(q>1?1:0);inc('gpan')}
function panSchutz(){if(!(P.pan>now)||P.safe>now||P.mode>5)return false;P.pn--;P.safe=now+1;SFX.knusper();SFX.dumpf();puff(P.x,P.y+.8,P.z,26,5,4);inc('gpral');if(P.pn<=0){P.pan=0;toast('Die Kruste ist ab!',1)}else toast('Abgeprallt!',1);return true}

// ───────── Abbaustellen, Brocken, Band ─────────
const GPM=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.35}),'gpan',{emis:`totalEmissiveRadiance+=diffuseColor.rgb*(.25+.35*pow(max(0.,sin(t*1.7+vWP.x*.7+vWP.z)),6.));`});
const brG=(a,b,r=rng(5))=>merge(Array.from({length:7},(_,i)=>[new T.IcosahedronGeometry(1,1),i%2?a:b,M4((r()-.5)*.5,(r()-.5)*.35,(r()-.5)*.5,r()*6,r()*6,0,.26+r()*.12)])),BRGg=brG('#e09a2a','#b8701c'),BRGG=brG(hdr(2.600,1.700,.3),'#ffd23d');SHARED.add(BRGg);SHARED.add(BRGG);
const adG=(a,b)=>{const r=rng(8);return merge(Array.from({length:11},(_,i)=>[new T.IcosahedronGeometry(1,1),i%2?a:b,M4((r()-.5)*2.600,.2+r()*1.900,(r()-.5)*.7,r()*6,r()*6,0,.28+r()*.3)]))},ADG=adG('#e8a231','#c47c20'),ADGG=adG(hdr(3,2,.35),'#ffd23d');
const SPO=[];{const r=rng(41),R=[[109,8],[84,7],[59,5],[34,4]];for(const[q,n]of R){let k=0;for(let v=0;v<900&&k<n;v++){const g=r()*360,[x,z]=gPol(q+.6,g),[u,w]=gPol(q-2.500,g);if(abs(HGr(u,w)-gKeg(q-2.500))>.5||abs(HGr(x,z)-gKeg(q+.6))>1||abs(((g-BDG+540)%360)-180)<700/q||q===59&&abs(g-265)<16||q===34&&(abs(g-135)<22)||SPO.some(o=>hypot(o.x-x,o.z-z)<11))continue;k++;const o={i:SPO.length,x,z,y:HGr(x,z)-.1,w:0,h:0,sh:0};o.m=mesh(ADG,GPM);o.m.position.set(x,o.y,z);o.m.rotation.set(-PI/4,gW(g),0,'YXZ');GRKg.add(o.m);SPO.push(o)}}}
const goldS=()=>GEV.k===0?(GEV.n*7+3)%SPO.length:-1,trag=()=>P.br?P.br.length:0,tragM=()=>rk('spitz')>1?2:1;
function slapGr(){if(!obG()||P.mode>1)return false;if(nullKlopf())return true;
 for(const o of GML)if(!o.weg&&!(now-o.fl<4)&&vNah(o,2.500)){const dx=o.x-P.x,dz=o.z-P.z,d=hypot(dx,dz)||1;act('gml',o.i,r2(dx/d),r2(dz/d));inc('gmole');gain(4);kette('Maulwurf');return true}
 if(vNah(SEPP,2.200)){SFX.slap();sag_(SEPP,pick(['Helm ab! Nein, auf! Helm auf!','Ich steige gleich. In die Luft.','Das kommt ins Schichtbuch.']),2.300);return true}
 for(const o of SPO)if(o.w<now&&vNah(o,2.900)){if(trag()>=tragM()){SFX.no();toast('Schnabel voll. Ab aufs Förderband damit!');return true}act('gsp',o.i,rk('spitz')?2:1);return true}
 {const o=GFZ[0],[x,z]=gWelt(o,RADO[0],RADO[2]);if(hypot(x-P.x,z-P.z)<6||P.gfo===0){act('ghk');return true}}
 return false}
const GBD=[],GBM=Array.from({length:18},()=>{const m=mesh(BRGg,GPM);m.visible=false;GRKg.add(m);return m});let akk=[];
{const g=new T.PlaneGeometry(BDL,2.100,1,1).rotateX(-PI/2),o=mesh(g,patch(new T.MeshStandardMaterial({color:'#2b2622',roughness:.9,side:T.DoubleSide}),'gband',{color:`float s_=fract((vLP.x-t*${BDV.toFixed(2)})*.5);diffuseColor.rgb*=.8+.9*smoothstep(.0,.06,s_)*smoothstep(.16,.10,s_);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*.15;`}));o.rotation.order='YZX';o.rotation.set(0,-BDG*PI/180,atan2(BDY1-BDY0,BDR1-BDR0));o.position.set(GRX+BDX*(BDR0+BDR1)/2,(BDY0+BDY1)/2-.16,GRZ+BDZ*(BDR0+BDR1)/2);GRKg.add(o)}
function bandTick(){let n=0;for(let i=GBD.length-1;i>=0;i--){const o=GBD[i],s=(now-o.t)*BDV+1;if(s>=BDL){GBD.splice(i,1);sfxAt('knusper',GRX+BDX*BDR1,GRZ+BDZ*BDR1);if(o.my)lohn(o.g);continue}if(n<10){const m=GBM[n++],p=bdAt(s);m.geometry=o.g?BRGG:BRGg;m.position.set(p[0],p[1]+.25,p[2]);m.visible=true}}
 for(let i=0;i<8;i++){const m=GBM[n+i],p=bdAt((ck()*BDV+i*BDL/8)%BDL);if(!m)break;m.geometry=BRGg;m.position.set(p[0]+sin(i*2)*.4,p[1]+.2,p[2]+cos(i*2)*.4);m.rotation.y=i;m.visible=true}for(let i=n+8;i<GBM.length;i++)GBM[i].visible=false}
function lohn(g){geld(g?15:3);gain(g?25:8);akk=akk.filter(t=>now-t<20);akk.push(now);if(g)toast('Gold! 15 Stäbli',1);else toast('Lohn: 3 Stäbli');if(akk.length>=3){akk=[];geld(5);inc('gakk');toast('Akkordzulage! 5 Stäbli',1)}}
function brRein(g){(P.br||(P.br=[])).push(g?1:0);SFX.stone();if(g)toast('Ein goldener Brocken!',1);else if(!S.s.gbrk)toast('Leg ihn unten auf der Sohle aufs Förderband.');inc('gbrk')}
// Vom Schluckauf ausgespuckte Brocken: Flugbahn und Ziel folgen aus der Uhr
const BRK=Array.from({length:10},(_,i)=>{const m=mesh(BRGg,GPM);m.visible=false;GRKg.add(m);return{i,m,n:-1,weg:0}});
function spuckTick(){const e=GEV;for(const o of BRK){const t=e.a===2?e.t-2-o.i*3.600:-1;if(o.n!==e.n){o.n=e.n;o.weg=0;o.da=0;const r=rng(e.n*31+o.i*7);[o.x,o.z]=gPol(10+r()*95,r()*360);o.y=HGr(o.x,o.z)+.3}
  if(t<0||t>70||o.weg){o.m.visible=false;continue}if(!o.da){o.da=1;const h=GFZ[0];[o.ax,o.az]=gWelt(h,RADO[0],RADO[2]);o.ay=h.y+8;if(t<1&&P.x>200){sfxAt('hicks',o.ax,o.az,170,1.500);sag_({x:o.ax,y:o.ay,z:o.az},'HICKS!',2)}}
  const k=min(1,t/2.600);o.m.visible=true;o.m.position.set(lerp(o.ax,o.x,k),lerp(o.ay,o.y,k)+4*k*(1-k)*22,lerp(o.az,o.z,k));o.m.rotation.y=t*(k<1?6:0);
  if(k===1&&o.da<2){o.da=2;puff(o.x,o.y,o.z,14,3,3)}
  if(k===1&&play&&P.mode<2&&hypot(P.x-o.x,P.z-o.z)<1.500&&abs(P.y-o.y)<1.500&&trag()<tragM()){o.weg=1;act('gbn',e.n,o.i);brRein(0)}}}

// ───────── Maulwürfe ─────────
const mwG=(h,s)=>merge([[sph(18,12),'#3d3140',M4(0,.62,0,0,0,0,.5,.62,.46)],[sph(12,8),'#e8b7a0',M4(0,.78,.5,0,0,0,.13,.11,.16)],[sph(12,8),'#5a4a5c',M4(0,.76,.36,0,0,0,.28,.22,.24)],...[-1,1].flatMap(s=>[[sph(8,6),'#141018',M4(s*.17,.96,.38,0,0,0,.05)],[sph(10,6),'#e8b7a0',M4(s*.5,.52,.2,0,0,s*.5,.2,.12,.24)],[sph(8,6),'#e8b7a0',M4(s*.2,.06,.14,0,0,0,.16,.07,.24)],[new T.TorusGeometry(.12,.02,5,14),'#1a1d2e',M4(s*.17,.96,.4)]]),[new T.SphereGeometry(.37,18,9,0,TAU,0,PI*.5),h,M4(0,1.040,-.02)],[cyl(.42,.42,.04,20),h,M4(0,1.040,.04)],[cyl(.07,.07,.08,10),hdr(3,2.600,1.400),M4(0,1.200,.35,PI/2)],...(s?[[RBX(.5,.09,.1),'#d8d2cc',M4(0,.66,.6)]]:[])]);
const MWG=mwG('#ffc22e'),GML=[];{const r=rng(17),l=[[101,6],[76,4],[51,4],[22,4],[125,2]];for(const[q,n]of l)for(let k=0;k<n;k++){let g=0;for(let v=0;v<60;v++){g=r()*360;if(q>120)g=[238,262][k];const[x,z]=gPol(q,g);if(q>120||abs(HGr(x,z)-gKeg(q))<.4&&(q!==76||g>125))break}const o={i:GML.length,r:q,g,f:r()*9,x:0,y:0,z:0,yaw:0,fl:-99,m:mesh(MWG,SHINY),weg:0,k_:-1};GRKg.add(o.m);GML.push(o)}}
const SEM=mesh(mwG('#f4f6ff',1),SHINY);SEM.scale.setScalar(1.250);SEM.position.set(SEPP.x,SEPP.y,SEPP.z);SEM.rotation.y=SEPP.yaw;GRKg.add(SEM);
const MSP=['Schön hell heute. … Das ist die Nacht.','Ich grabe nur bis zur Pension. Die ist da unten irgendwo.','Mein Vater war Maulwurf. Mein Grossvater auch. Ich wollte Tänzer werden.','Wir graben tiefer. Warum? Weil unten noch Platz ist.'],MSK=['Wer hat das Licht angemacht?!','Das melde ich der Gewerkschaft! Die Gewerkschaft bin ich!','Pause? Ist Pause?','Au! Mein Tänzerknie!'];
function maulTick(dt){const T_=gArb(),e=GEV;let red=null;for(const o of GML){let x,z,yaw,sp=1,hoch=1,art=0;
  if(e.k===1&&o.i<20){const t=e.t-1-o.i*.22,rauf=t<15,s=RMP.L*.62-(rauf?t*8:(30-t)*8)-o.i%3*1.500;art=1;const q=rmpAt(s),v=(o.i%4-1.500)*1.900;x=q.x-q.dz*v;z=q.z+q.dx*v;yaw=atan2(q.dx,q.dz)+(rauf?PI:0);sp=3;hoch=t<0?0:min(1,t*2,(EVG[1].d-e.t)*2)}
  else if(e.k===0&&o.i%2===0){const q=SPO[o.i%6===0?goldS():(goldS()+11+o.i)%SPO.length],a=o.i*1.300,d=2.400+max(0,8-e.t*1.400-o.i*.1);art=2;const w=gRad(q.x,q.z)-d-1;[x,z]=gPol(max(4,w),atan2(q.z-GRZ,q.x-GRX)*180/PI+sin(a)*170/max(12,w));yaw=atan2(q.x-x,q.z-z);sp=e.t<6?2.500:0;hoch=min(1,e.t*2,(EVG[0].d-e.t)*2)}
  else{const u=(T_*.35+o.f)%TAU,w=o.r>120?0:3.500/o.r*180/PI;[x,z]=gPol(o.r,o.g+sin(u)*w);const d=cos(u)>0?1:-1;yaw=PI/2-(o.g*PI/180)+(d>0?PI/2:-PI/2)-PI/2;yaw=atan2(-sin(o.g*PI/180)*d,cos(o.g*PI/180)*d);if(o.r>120){yaw=gW(o.g);sp=0}if(e.k===3){sp=0;yaw=atan2(GNUL[0]-x,GNUL[1]-z)}}
  if(o.k_!==art){if(o.k_>=0&&GRKg.visible)puff(o.x,o.y+.2,o.z,8,2,2);o.k_=art;o.auf=now}hoch=min(hoch,(now-(o.auf||0))*3);
  const y=HGr(x,z),f=now-o.fl;let px=x,py=y,pz=z,rx=0;if(f<4){const k=min(1,f/1.100);px+=o.dx*7*sin(min(1,f/3.900)*PI);pz+=o.dz*7*sin(min(1,f/3.900)*PI);py=HGr(px,pz)+(k<1?4*k*(1-k)*3.200:0);rx=k<1?-k*TAU:f<3?-PI/2:0}
  o.x=px;o.y=py;o.z=pz;o.yaw=yaw;const c=(px-cam.position.x)**2+(pz-cam.position.z)**2<22000&&hoch>.02;o.m.visible=c;o.weg=hoch<.5?1:0;if(!c)continue;
  o.m.position.set(px,py+abs(sin(T_*5*sp+o.f))*.12*min(1,sp)+(rx?.5:0)-(1-hoch)*.9,pz);o.m.rotation.set(rx,yaw,sin(T_*5*sp+o.f)*.09*min(1,sp),'YXZ');blob(px,py,pz,.5);
  if(!play)continue;const d=hypot(P.x-px,P.z-pz);if(art===1&&sp>1&&d<1.300&&abs(P.y-py)<1.300&&P.mode<2&&P.gfo===undefined&&hoch>.9){const w=yaw;hitMe(sin(w),cos(w),12,'Feierabend');inc('gfeier')}else if(!art&&d<6&&!red&&f>5)red=o}
 if(play&&red&&now>(P.gmT||0)&&e.k!==3&&!SPR.l.length){P.gmT=now+9+Math.random()*8;sag_(red,pick(MSP),1.900)}}

// ───────── Geschichte ─────────
const SEP=()=>[SEPP.x,SEPP.z],sOrt=q=>[q.x,q.z],nachSpo=()=>{if(trag())return GBU;let b=null,d=1e9;for(const o of SPO)if(o.w<now){const q=hypot(o.x-P.x,o.z-P.z)+abs(o.y-P.y)*4;if(q<d){d=q;b=o}}return b?[b.x,b.z]:GBU};
const MKA=[
 {t:'Probezeit',o:SEP,h:'Rede mit Steiger Sepp am Rand der Grube, gleich nach dem Tor rechts.'},
 {t:'Dreimal stempeln',k:'gstemp',n:3,o:()=>S.s.ghelm?GUHR:GKIS,a:['Halt! Helm! … Ach, du hast ja gar keinen. Dann halt ohne Halt.','Ich bin Sepp. Steiger. Ich steige seit dreissig Jahren hinunter. Hinauf bin ich nie dazugekommen.','Das hier ist Goldbraun. Das grösste Panadevorkommen der Welt. Woher es kommt? Das fragt man hier nicht. Man isst es.','Nimm einen Helm aus der Kiste. Dann stempeln. Dreimal. Einmal für dich, einmal für die Direktion, einmal, weil die Uhr klemmt.'],h:'Hol dir einen Helm und stemple dreimal bei der Uhr am Tor.'},
 {t:'Schicht im Kessel',k:'gband',n:10,o:nachSpo,a:['Du hast «Eingang» auf dem Schnabel. Das geht nicht mehr weg. Bei mir steht «Ausgang». Seit dreissig Jahren. Stimmt nie.','Jetzt die Arbeit. Klaps die Wand, wo sie glänzt. Brocken nehmen, aufs Band legen, fertig. Leg dich nicht selber drauf.','Alle legen sich selber drauf.','Früher hat uns Schmutzli die ganze Ernte abgekauft. Für die Strümpfe. Jetzt macht er Ferien.','Die Direktion sagt, wir müssen tiefer graben. Ich sage nichts. Ich habe eine Familie. Irgendwo.'],h:'Klaps glänzende Stellen los und leg zehn Brocken aufs Förderband.'},
 {t:'Feierabend',o:SEP,a:['Zehn Brocken! Und du bist nur zweimal paniert worden. Oder dreimal. Dreh dich um. Ja. Dreimal.','Hier, dein Lohn. Und der Helm gehört dir.','Hast du das gehört? Das Klopfen? Nein? Gut. Ich auch nicht. Schon seit elf Jahren nicht.'],h:'Rede mit Sepp. Er sucht den Schlüssel zum Stollen. Er hängt an seinem Helm.'},
 {t:'Kein Licht für Kari',k:'gkari',n:1,o:()=>P.kar?sOrt(SKAF):sOrt(SKARI),a:['Der Schlüssel! Er war an meinem Helm. Elf Jahre lang. Er hat geklimpert. Ich dachte, das sei mein Kopf.','Der Stollen ist offen. Durchs Haupttor, zweite Terrasse von unten. Oder mit dem Lift. Aber der Lift ist schnell.','Kari sitzt irgendwo da unten im Dunkeln. Unser Kanarienvogel. Er warnt vor Gas. Er hat aber Angst im Dunkeln. Und vor Gas.','Bring ihn zum Bahnhof. Und lass dein Helmlicht nicht ausgehen, sonst fliegt er zurück. Bei den Lampen lädt es sich auf.'],h:'Hol Kari im dunklen Seitengang im Nordwesten und trag ihn mit Licht zum Käfig im Bahnhof.'},
 {t:'Der Streik',k:'gstreik',n:5,o:()=>{const q=SSTR.find(q=>q.v<3);return q?[q.x,q.z]:sOrt(SEPU)},a:['Er singt! Das heisst, die Luft ist gut. Oder er ist taub.','Nächstes Problem: Die Maulwürfe streiken. Sie wollen mehr Licht. Maulwürfe! Mehr Licht!','Sie sitzen in der Halle im Osten. Verhandle mit ihnen. Verhandeln heisst hier klapsen. Dreimal pro Maulwurf, das ist der Tarif.'],h:'Verhandle in der Halle im Osten mit fünf Maulwürfen. Drei Klapse pro Kopf.'},
 {t:'Dora zählt bis drei',k:'gspreng',n:3,o:()=>P.dyn?(q=>q?sOrt(q):sOrt(SDOR))(SPF.find(q=>!(q.auf>now))):sOrt(SDOR),a:['Sie haben mehr Licht bekommen. Jetzt blendet es sie. Sie tragen Sonnenbrillen und arbeiten wieder.','Hinter dem Schutt im Westen liegt der Alte Mann. So heisst bei uns ein alter Stollen. Da sitzt kein alter Mann. Glaube ich.','Geh zu Dynamit-Dora im Süden. Die beste Sprengmeisterin weit und breit. Vorsichtig, genau, zuverlässig.','Sie zählt bis drei. Renn bei eins.'],h:'Hol bei Dora Dynamit und spreng die drei Schuttwände im Westen auf. Renn bei eins.'},
 {t:'Schicht im Schacht',o:()=>inS(P.x,P.y,P.z)?sOrt(SEPU):SEP(),a:['Drei Knalle! Und nur einmal zu früh. Pro Mal.','Hast du die Goldkammer gesehen? Die gehört der Direktion. Also nimm, was du tragen kannst.','Eins noch. Unter der Kammer rauscht es. Wasser. Dora sagt, das war sie nicht. Dora sagt das immer.'],h:'Rede mit Sepp. Unter der Goldkammer rauscht es.'},
 {t:'Land unter',k:'gland',n:6,o:nZiel,a:['Es rauscht nicht mehr nur. Es gluckert. Dora hat die Wasserader getroffen. Sie sagt, die Ader sei ihr vor die Ladung gelaufen.','Der nasse Stollen steht unter Wasser. Drei Maulwürfe sitzen fest. Und die drei Pumpen sind aus.','Durchs Abwasserrohr kommst du hin, oben am Grubenrand. Oder durchs Loch in der Goldkammer. Beides ist nass.','Im Pumpwerk stehen die Räder für das Wasser. Hoch, runter, ganz wie du willst. Es will nur jeder etwas anderes.'],h:'Starte drei Pumpen und bring drei Maulwürfe zur Leiter. Manches erreichst du nur bei Hochwasser: Räder im Pumpwerk.'},
 {t:'Weichenstellung',k:'gvoll',n:1,o:()=>[SX,SZ-38],a:['Trocken! Fast. Und die Maulwürfe wollen Schwimmabzeichen.','Der Direktor hat gehört, dass es unten golden glänzt. Direktor Nimmergnueg. Er will alles. Auch das Wasser.','Eine volle Lore steht im Bahnhof. Die gehört den Maulwürfen. Fahr sie durchs ganze Netz, jede Strecke einmal, dann zurück.','Er wird dir auf der Draisine nachfahren. Er pumpt selber. Es ist das erste Mal, dass er arbeitet.'],h:'Übernimm die volle Lore im Bahnhof. Fahr alle fünf Strecken ab und zurück, bevor dich der Direktor einholt.'},
 {t:'Hannes hat Hunger',k:'gbauch',n:1,o:()=>[GFZ[0].x,GFZ[0].z],a:['Du hast den Direktor abgehängt! Er steht jetzt im Tunnel und verhandelt mit der Draisine.','Aber es gibt ein Problem. Hannes hat Hunger. Er hat die Knusperhöhle gerochen. Und dann hat er Klapswil gerochen.','Er rollt los, sobald niemand hinschaut. Klettere auf ihn. Beim Fahrerhaus ist eine Klappe.','Drinnen sind drei Hebel: Appetit, Zorn und Gurgeln. In der richtigen Reihenfolge. Welche das ist, weiss nur er.'],h:'Steig auf Hannes und durch die Klappe in seinen Bauch. Zieh die drei Hebel in der richtigen Reihenfolge.'},
 {t:'Es klopft',k:'gnagel',n:1,o:()=>GNUL,a:['Er schläft. Er schnarcht nach Zwiebeln. Gut gemacht.','Jetzt ist es ruhig in der Grube. Sehr ruhig. Hörst du? … Eben. Es klopft nicht mehr.','Das macht mich nervös. Elftausend Jahre klopft es, und jetzt nicht?','Geh zu Stollen Null. Klopf dreimal. Nur zur Sicherheit. Klapsen gilt als Klopfen.'],h:'Klaps dreimal an das Tor von Stollen Null auf der Sohle.'},
 {t:'Mehr Nägel',o:()=>GNUL,a:['Dreimal geklopft. Und es hat … VIERMAL zurückgeklopft?','Dann kann es zählen. Es kann WEITER zählen als wir.','Ich habe das Tor zugenagelt. Mit mehr Nägeln. Und dann noch mit den Nägeln aus den Nägeln.','Hier ist nichts. Gezeichnet, die Direktion. Hier, dein Lohn. Und wir reden nie wieder darüber. Bis wir wieder darüber reden.'],h:'Stollen Null ist zugenagelt. Vorerst. Die Grube gehört dir.'}];
const mC=()=>MKA[S.mk|0]||MKA[0],mN=()=>{const k=mC();return k.k?min(k.n,max(0,(S.s[k.k]||0)-(S.mb|0))):0},mF_=()=>{const k=mC();return!!k.k&&mN()>=k.n},mZiel=()=>inN(P.x,P.y,P.z)&&(mF_()||S.mk!==8)?sOrt(NLEI):mF_()?(S.mk>3&&inS(P.x,P.y,P.z)?sOrt(SEPU):SEP()):mC().o();
function mGo(n){S.mk=n;const k=MKA[n];S.mb=k.k?S.s[k.k]||0:0;dirty=true;toast(k.t,1);setTimeout(()=>{if(S.mk===n)toast(k.h)},1000)}
const grText=()=>{const k=mC();return['Grube Goldbraun'+(S.mk===3||S.mk===7||S.mk>11?'':', Kapitel '+(S.mk>7?S.mk-2:S.mk>3?S.mk-1:max(1,S.mk|0)))+': '+k.t,mF_()?'Geschafft. Jetzt zurück zu Steiger Sepp.':k.h+(k.n>1?' '+mN()+' von '+k.n+'.':'')]};
function seppRede(){const n=S.mk|0,w=inS(P.x,P.y,P.z)?sOrt(SEPU):SEP();P.yaw=atan2(w[0]-P.x,w[1]-P.z);if(n===0||n===3||n===7||n<12&&mF_()){gain([30,60,120,40,120,140,200,40,180,180,200,250][n]);rede('Steiger Sepp',MKA[n+1].a,()=>{mGo(n+1);if(n===2){geld(40);inc('gende');S.pts+=2;toast('40 Stäbli und zwei Fähigkeitspunkte');confetti(P.x,P.y+2,P.z,70);ziehAn(24)}if(n===6){geld(80);inc('gende2');S.pts+=3;toast('80 Stäbli und drei Fähigkeitspunkte');confetti(P.x,P.y+2,P.z,70)}if(n===11){geld(120);inc('gende3');S.pts+=4;toast('120 Stäbli und vier Fähigkeitspunkte');confetti(P.x,P.y+2,P.z,90)}});return}
 rede('Steiger Sepp',n===1?[S.s.ghelm?'Stempeln! Die Uhr steht beim Tor. Sie klemmt. Ich auch.':'Helm! Kiste! Gleich hier!']:n===2?[mN()+' von 10. Ich zähle mit. Ich zähle auch die, die du fallen lässt.']:n===4?['Kari sitzt im Dunkeln. Ganz hinten links. Folge dem Zittern.']:n===5?['Dreimal klapsen pro Maulwurf. Nicht viermal! Dann wollen sie Ferien.']:n>7&&n<12?[mC().h]:n===6?['Dora steht im Süden. Du erkennst sie daran, dass sonst niemand dort steht.']:[pick(['Unter der Goldkammer rauscht es. Ich rausche auch manchmal.','Schöner Helm. So einen hatte ich auch. Ah, er ist auf meinem Kopf.','Wenn es klopft: weiterarbeiten. Wenn es dreimal klopft: auch.'])])}
function stempeln(){if(!S.s.ghelm){SFX.no();toast('Zuerst einen Helm. Die Kiste steht bei Sepp.');return}SFX.stempel();const n=(P.gstZ=((P.gstZ||0)%3)+1);inc('gstemp');puff(P.x,P.y+1,P.z,5,1.500,2);toast(S.mk===1&&mN()>=3?'KLACK. «Eingang» steht jetzt auf deinem Schnabel.':['Gestempelt. Für dich.','Gestempelt. Für die Direktion.','KLACK. Die Uhr klemmt. Der Schnabel auch.'][n-1],mN()>=3)}
const zuB=(o,R)=>{const q=Array.isArray(o)?o:[o.x,o.z];return hypot(P.x-q[0],P.z-q[1])<R&&abs(P.y-HGr(q[0],q[1]))<1.800},spruch=l=>()=>{SFX.gate();toast(pick(l))};
function grCtx(){if(P.mode===58)return P.gw?null:{t:'gab',f:bandAb};if(P.mode>1||!obG())return undefined;if(P.gfo===0&&(S.mk|0)===10&&!mF_())return{t:'ghan',f:bauchRein};if(P.gfo!==undefined)return null;
 if(zuB(SEPP,2.800))return{t:'gsepp',f:seppRede};
 if(zuB(GKIS,2.200)&&(S.mk|0)>0&&S.wear!==24)return{t:'ghelm',f:()=>{inc('ghelm');ziehAn(24,'Helm auf. Er riecht nach Schnitzel.')}};
 if(zuB(GUHR,2.300))return{t:'gstem',f:stempeln};
 if(zuB(GBU,3.300))return trag()?{t:'gbros',f:()=>{const g=P.br.pop();act('gbd',g);inc('gband');if((S.mk|0)===2&&mN()<=10)toast(mN()+' von 10')}}:{t:'gband',f:()=>{P.mode=58;P.gw=null;P.bs=1;P.vx=P.vz=P.vy=0;P.ride=null;SFX.gate();inc('gfahr')}};
 if(zuB(GKAN,2.600))return now<(P.gkaT||0)?null:{t:'gkant',f:()=>{P.gkaT=now+25;S.en=min(magen(),S.en+60);SFX.eat();SFX.knusper();inc('gkant');gain(8);toast(pick(['Was ist da drin? … Panade.','Paniertes, gefüllt mit Paniertem.','Der Maulwurf hinter der Theke nickt. Oder er schläft.']));dirty=true}};
 if(zuB(GLIF,2.400)&&S.mk>3)return{t:'slift',f:()=>sRein(1)};
 if(zuB(GLIF,2.400))return{t:'glift',f:spruch(['Lift kommt gleich.','Der Knopf leuchtet. Seit 1987.','Von weit unten hört man Liftmusik.'])};
 if(zuB(GDIR,2.200))return{t:'gdir',f:spruch(['«Wir sind in einer Sitzung.» Man hört Kauen.','«Tiefer graben!», ruft jemand durch die Tür.','Der Teppich knirscht. Er ist wirklich paniert.'])};
 if(zuB(GTOR,2.600)&&S.mk>3)return{t:'stor',f:()=>sRein(0)};
 if(zuB(GTOR,2.600))return{t:'gtor',f:spruch(['Abgeschlossen. Dahinter quietschen Loren.','Zu. Sepp hat den Schlüssel. Sagt Sepp.'])};
 if(zuB(GNUL,2.600))return{t:'gnull',f:()=>{const f=!S.s.gnull;inc('gnull');if(f)gain(30);SFX.murmel();toast(pick(['Nichts. Ein sehr lautes Nichts.','Es riecht nach heissem Öl.','Etwas atmet. Oder es brutzelt.']))}};
 if(zuB(GROH,2.600)&&(S.mk|0)>7)return{t:'nrohr',f:nHin};
 if(zuB(GROH,2.600))return{t:'grohr',f:spruch(['Es tropft. Und jemand gurgelt ein Lied.','Vergittert. Dahinter glitzert Wasser.'])};
 return undefined}

// ───────── Modus 58 ─────────
function bandAb(){P.gw=null;P.mode=0;toAir(0);P.vy=7;P.vx=BDZ*5;P.vz=-BDX*5;P.safe=now+1}
function grModes(dt){P.sp=0;const w=P.gw;if(w){w.t+=dt;const k=min(1,w.t/w.T);P.x=lerp(w.x,w.X,k);P.z=lerp(w.z,w.Z,k);P.y=lerp(w.y,w.Y,k)+4*k*(1-k)*w.H;P.pitch=k*TAU*2;P.yaw=atan2(w.X-w.x,w.Z-w.z);if(k===1){P.gw=null;P.pitch=0;landeP()}return}
 if(P.bs===undefined){P.mode=0;return}P.bs+=BDV*dt;const p=bdAt(min(P.bs,BDL));P.x=p[0];P.z=p[2];P.y=p[1]-.12;P.yaw=atan2(BDX,BDZ);P.pitch=0;P.roll=sin(now*3)*.05;if(I.jp){bandAb();return}
 if(P.bs>=BDL){P.bs=undefined;SFX.zisch();SFX.squawk();puff(P.x,P.y+.5,P.z,40,5,6);kruste();inc('gfrit');gain(S.s.gfrit>1?6:30);toast('PANIERT!',1);P.mode=0;toAir(1);const[x,z]=gVor(126,BDG,8,0);P.launch=true;P.vy=10;P.vx=(x-P.x)*.5;P.vz=(z-P.z)*.5;P.safe=now+1.500}}
function landeP(){P.mode=2;P.flatT=.7;P.vx=P.vz=P.vy=0;P.safe=now+1.200;SFX.knusper();SFX.dumpf();puff(P.x,P.y+.4,P.z,36,5,5);kruste(30);inc('ghauf')}
const HAUFg=gPol(12,240);

// ───────── Ereignisse im Netz ─────────
const evGr=onEvent;onEvent=(e,by)=>{const[k,a,b,c]=e,my=by===NET.me;
 if(k==='gml'){const o=GML[num(a,0,GML.length-1)|0];if(now-o.fl<4)return;o.fl=now;o.dx=num(b,-1,1);o.dz=num(c,-1,1);sfxAt('slap',o.x,o.z);puff(o.x,o.y+.7,o.z,10,3,3);sag_(o,pick(MSK),1.900)}
 else if(k==='gsp'){const o=SPO[num(a,0,SPO.length-1)|0];if(o.w>now)return;const g=o.i===goldS()&&o.gn!==GEV.n;o.h+=num(b,1,2,1);o.sh=now;sfxAt('stone',o.x,o.z);sfxAt('knusper',o.x,o.z);puff(o.x,o.y+1,o.z,10,3,3);if(o.h<3)return;o.h=0;if(g)o.gn=GEV.n;else o.w=now+90;puff(o.x,o.y+1,o.z,26,5,5);sfxAt('dumpf',o.x,o.z);if(my){gain(6);brRein(g||Math.random()<.04+(rk('spitz')>2?.1:0));dirty=true}}
 else if(k==='gbd'){if(GBD.length<40)GBD.push({t:now,g:a===1,my});sfxAt('stone',...GBU)}
 else if(k==='gbn'){const o=BRK[num(b,0,9)|0];if(o.n===a)o.weg=1}
 else if(k==='ghk'){hKitz=now+3;const o=GFZ[0];sfxAt('slap',o.x,o.z);sfxAt('hicks',o.x,o.z,90);sag_({x:o.x,y:o.y+5,z:o.z},pick(['Hihi! Nicht das Rad!','Hör auf! Ich bin im Dienst!','HAHA! Nochmal!']),2);if(my){inc('gkitz');gain(5)}}
 else evGr(e,by)};
function evTickg(){const e=GEV=gEv();if(!play||!obG()){gEvL=e.k<0?-9:e.n;return}
 if(e.k>=0&&gEvL!==e.n){gEvL=e.n;P.gkl=0;if(e.t<4){if(e.k===0){toast('Goldrausch!',1);SFX.gsirene();setTimeout(()=>toast('Eine Stelle glänzt golden. Sei schneller als die Maulwürfe.'),900)}else if(e.k===1){toast('Feierabend!',1);SFX.gsirene();setTimeout(()=>toast('Weg von der Rampe!'),900);setTimeout(()=>{if(play&&obG())toast('Es ist erst zehn Uhr. Alle zurück.')},29e3)}else if(e.k===2){toast('Hannes hat Schluckauf!',1)}}}
 if(e.k===3){const n=min(3,floor((e.t-1.500)/2.200)+1);if(n>(P.gkl||0)&&e.t>1.500){P.gkl=n;SFX.gklopf();shake=max(shake,.35);puff(GNUL[0],HGr(...GNUL)+1.500,GNUL[1],16,3,3);if(n===3){inc('gklopf');setTimeout(()=>toast('Niemand sagt etwas.'),1800)}}}}

// ───────── Aussehen, Karte, Takt ─────────
const PANG=merge([[LOFT([[.02,.80,.77,0],[.2,1.180,1.150,0],[.6,1.140,1.100,0],[.95,.84,.84,0],[1.220,.69,.69,0],[1.340,.32,.32,0]],20).rotateX(-PI/2),'#b9742a'],...(()=>{const r=rng(3);return Array.from({length:46},(_,i)=>{const y=.1+r()*1.050,a=r()*TAU,q=(y<.65?.57:lerp(.57,.36,(y-.65)/.55));return[new T.IcosahedronGeometry(1,0),pick(['#e0a64c','#c98a34','#a5651f']),M4(cos(a)*q,y,sin(a)*q,r()*6,r()*6,0,.05+r()*.04)]})})()]);SHARED.add(PANG);
function grBits(){return(P.mol?256:0)|(P.mode===59?(P.gei?128:P.mit?64:P.dra?32:0):0)|(P.kar?8:0)|(P.dyn?16:0)|(P.pan>now?1:0)|(trag()?2:0)|(trag()&&P.br.at(-1)?4:0)}
function grPose(o,b){const u=o.u;if(b&1&&!u.gpa){u.gpa=mesh(PANG,HFM);o.add(u.gpa)}if(u.gpa){u.gpa.visible=!!(b&1);u.gpa.position.copy(u.tilt.position);u.gpa.position.y-=.62;u.gpa.scale.y=.76}if(b&2&&!u.gbr){u.gbr=mesh(BRGg,GPM);u.b.add(u.gbr);u.gbr.position.set(0,.42,.72);u.gbr.scale.setScalar(.8)}if(u.gbr){u.gbr.visible=!!(b&2);u.gbr.geometry=b&4?BRGG:BRGg}sTrag(o,b);nTrag(o,b)}
function grMap(){const k=document.createElement('canvas');k.width=k.height=208;const x=k.getContext('2d'),d=x.createImageData(208,208);for(let j=0;j<208;j++)for(let i=0;i<208;i++){const X=GRX+(i/208-.5)*350,Z=GRZ+(j/208-.5)*350,h=HS(X,Z),r=gRad(X,Z),s=hypot(HS(X+2,Z)-HS(X-2,Z),HS(X,Z+2)-HS(X,Z-2))/4;let c=h<-1?[18,64,107]:r>133?s>.8?[142,134,130]:[128,160,90]:s>.5?[112,72,40]:[214-(39-h)*.6,170-(39-h)*1.500,112-(39-h)*2];if(X<258&&abs(Z-grSZ(X))<4)c=[232,222,208];d.data.set([...c,255],(j*208+i)*4)}x.putImageData(d,0,0);const X=v=>((v-GRX)/350+.5)*208,Y=v=>((v-GRZ)/350+.5)*208;x.lineWidth=5;x.strokeStyle='#e8dcc4';x.beginPath();RMP.p.forEach((p,i)=>i%6||x[i?'lineTo':'moveTo'](X(p[0]),Y(p[2])));x.stroke();x.lineWidth=3;x.strokeStyle='#2b2622';x.beginPath();const a=bdAt(0),b=bdAt(BDL);x.moveTo(X(a[0]),Y(a[2]));x.lineTo(X(b[0]),Y(b[2]));x.stroke();return k}
function grPunkte(dot){const o=GFZ[0];dot(o.x,o.z,'#f0a81e',6,'#3a3f55');for(const q of[GFZ[1],GFZ[2]])dot(q.x,q.z,'#d8322f',4,'#fff');if(GEV.k===0&&SPO[goldS()].gn!==GEV.n){const q=SPO[goldS()];dot(q.x,q.z,'#fff2a0',7+2*sin(now*8),'#e08a00')}const z=mZiel();dot(z[0],z[1],'#ffc22e',6+sin(now*5),'#fff')}
function grubeTick(dt){const c=cam.position,oben=!inU(c.x,c.y,c.z)&&!inV(c.x,c.y,c.z)&&c.y>-9,f=hypot(c.x-GRX,c.z-GRZ);GRW.visible=oben&&f<640;GRKg.visible=oben&&f<330;
 if(avatar)grPose(avatar,play?grBits():0);for(const r of remotes.values())if(r.o)grPose(r.o,r.al?r.al[2]||0:0);
 if(P.br&&P.br.length&&play&&(P.mode===2||!obG()&&!inS(P.x,P.y,P.z))&&P.mode!==58){P.br=[];toast('Der Brocken ist dir aus dem Schnabel gefallen.')}
 evTickg();if(!GRKg.visible&&!obG()){for(const o of GFZ)o.y=-99;P.gfo=undefined;return}
 fahrTick(dt);bandTick();spuckTick();maulTick(dt);
 const h=GFZ[0],G_=goldS(),sz=.94+.06*sin(now*2);HANGg.position.set(h.x,h.y,h.z);HANGg.rotation.y=h.yaw;if(GEV.k!==3)HRAD.rotation.x+=dt*(hKitz>now?6:1.500);HAUG.rotation.y=clamp(adiff(atan2(P.x-h.x,P.z-h.z),h.yaw),-.9,.9);HANGg.rotation.z=hKitz>now||GEV.k===2&&GEV.t%3.600<.4?sin(now*30)*.012:0;
 for(const o of[GFZ[1],GFZ[2]]){const g=KIPG[o.i-1];g.position.set(o.x,o.y,o.z);g.rotation.set(-atan2(o.sl,1),o.yaw,0,'YXZ');g.userData.m.rotation.x=-(o.kp||0)*.95;if(o.kp>.3&&Math.random()<dt*25){const[x,z]=gWelt(o,0,-4.500);puff(x,o.y+1,z,3,2,1)}}
 for(const o of SPO){const w=o.w-now,v=w<=0?1:w<3?1-w/3:0;o.m.visible=v>0;if(!v)continue;const g=o.i===G_&&o.gn!==GEV.n;o.m.geometry=g?ADGG:ADG;const q=(g?1.300*sz:1)*v*(1-.12*o.h);o.m.scale.setScalar(max(.01,q));o.m.position.x=o.x+(now-o.sh<.25?sin(now*70)*.08:0)}
 SEM.position.y=SEPP.y+abs(sin(now*1.400))*.04;if(GEV.k!==3&&h.v&&now>hBr){hBr=now+1.500;sfxAt('brumm',h.x,h.z,95,.9)}
 if(!play||!obG())return;
 if(!S.s.gda&&gRad(P.x,P.z)<150){inc('gda');gain(40);toast('Grube Goldbraun',1);setTimeout(()=>toast(MKA[0].h),1200)}
 // Der Panadehaufen fängt jeden Sturz auf
 if(P.mode===4&&hypot(P.x-HAUFg[0],P.z-HAUFg[1])<6&&P.y<HGr(P.x,P.z)+1.200&&P.vy<-9){P.y=HGr(P.x,P.z);landeP();toast(pick(['Weich gelandet.','Knusprig gelandet.']),1)}}
let hBr=0;
const DISC_G=[()=>S.s.gda,()=>S.s.ghelm,()=>S.s.gbrk,()=>S.s.gfrit,()=>S.s.ghan,()=>S.s.gwurf,()=>S.s.gkipp,()=>S.s.gkitz,()=>S.s.gakk,()=>S.s.gfeier,()=>S.s.gpral,()=>S.s.gklopf,()=>S.s.gnull,()=>S.s.gkant,()=>S.s.gende];
