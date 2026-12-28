// ═════════ Flughafen Klapswil: Bauten, Rundflug, Gepäckanlage, Rollfeld, Tower, Beat Boarding ═════════
// Modi: 62 im Rundflug, 63 Einweisen, 64 Gepäckschlepper fahren, 65 auf einem Anhänger, 66 auf dem Gepäckband
{const b=BR.length;Object.assign(SK,{
 vielf:{b,n:'Viel\u00adflieger',m:3,g:'M2 13l20-8-7 15-4-6zM11 14l4-4M4 20h4'},
 handg:{b,n:'Hand\u00adgepäck',m:2,r:'vielf',g:'M5 8h14v12H5zM9 8V4h6v4M9 12v4M15 12v4'}})}
BR.push('Reisen');ORTZ.flughafen='M2 14l3-1 4 2 5-2-6-8 3-1 8 7 3-1c2 0 2 2 0 3L8 18zM3 21h18';
SK.vielf.o=SK.handg.o='flughafen';SK.vielf.q=()=>S.s.fhrund||0;SK.handg.q=()=>S.s.fhband||0;
Object.assign(LBT,{fhbeat:'Mit Beat reden',fhband:'Aufs Band liegen',fhab:'Vom Band springen',fhein:'Einsteigen',fhraus:'Abspringen',fhfoto:'Automat klapsen',fhmoew:'Mit Frau Möwe reden',fhzug:'Schlepper fahren',fhauf:'Aufsitzen',fhkell:'Kellen nehmen',fhstop:'Stopp winken',fhbus:'Shuttle nehmen',fhkauf:'Dreieck kaufen',fhfund:'Im Fundbüro fragen',fhzoll:'Verzollen',fhschr:'Schraube mitnehmen',fhheli:'Funken',fhgate:'Anklopfen',fhweich:'Weiche klapsen',fhsitz:'Durchsage machen'});
Object.assign(SFX,{
 gong:()=>{tone(660,660,.5,.3,'sine',0,.01);tone(520,520,.5,.3,'sine',.28,.01);tone(780,780,.8,.26,'sine',.56,.01)},
 turbine:()=>{hiss(900,1.8,.5,.7,2600);tone(90,210,1.8,.3,'sawtooth',0,.4)},
 piepst:()=>{for(let i=0;i<3;i++)tone(1500,1500,.09,.22,'square',i*.15,.003)},
 roentg:()=>{tone(70,64,.7,.35,'square',0,.02);tone(1900,2300,.4,.08,'sine',.1,.05)},
 blaett:()=>{for(let i=0;i<9;i++)hiss(3200+i*90,.025,.3,2,2200,i*.05)},
 blitz:()=>{tone(2600,500,.12,.25,'triangle',0,.002);hiss(5200,.12,.5,1)}});
SHARED.add(WEAR[25]=merge([[cyl(.31,.27,.1,24),'#1d2a52',M4(0,1.24,-.01,-.05)],[LOFT([[-.36,.5,.05,0],[-.2,.74,.12,.01],[.1,.8,.14,.03],[.34,.44,.07,.08]],20),'#25356a',M4(0,1.36,-.01,-.05)],[cyl(.315,.315,.045,24),'#ffc22e',M4(0,1.215,-.01,-.05)],[new T.SphereGeometry(.2,16,8,0,TAU,0,PI/2),'#10141f',M4(0,1.17,.24,.25,0,0,1.25,.22,1)],[RBX(.17,.07,.04),'#ffd23d',M4(0,1.3,.305,-.1)],...[-1,1].map(s=>[RBX(.13,.035,.03),'#ffd23d',M4(s*.13,1.315,.285,-.1,s*.35,s*.25)])]));

const obF=()=>inFl(P.x,P.z)&&P.y>-9,FLt=new T.Group(),FLk=new T.Group();scene.add(FLt,FLk);  // FLt: Gelände und Bauten, weithin sichtbar. FLk: Kleines, Leute
const flD=(x,z,y=12)=>hypot(P.x-x,P.z-z)+max(0,abs(P.y-y)-2)*3,FU=5.2;                        // FU: Höhe des oberen Stockwerks
const kFlug=kRnd;kRnd=0;
// ───────── Gelände: Piste, Rollwege und Vorfeld malt der Shader ─────────
{const M_=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.92}),'flugfeld',{pars:`float rk_f(vec2 p,vec4 r){vec2 d=max(r.xy-p,p-r.zw);return max(d.x,d.y);}`,
  color:`vec2 q_=vWP.xz;float ao_=vColor.r,n1_=fbm(q_*.05),n2_=fbm(q_*.8),sl_=1.-vWN.y,dv_=length(vViewPosition),fl_=step(11.4,vWP.y)*step(vWP.y,12.6);
   vec3 a_=mix(vec3(.25,.43,.12),vec3(.47,.56,.18),n1_)*(.72+.5*n2_);a_*=.93+.07*sin(q_.x*.5);
   a_=mix(a_,mix(vec3(.31,.29,.30),vec3(.60,.56,.52),fbm(vec2(vWP.y*.6,q_.x*.12+q_.y*.12)))*(.6+.6*n2_),smoothstep(.12,.26,sl_+n2_*.06));
   a_=mix(a_,vec3(.70,.60,.42)*(.8+.4*n2_),smoothstep(1.6,.2,vWP.y)*step(-3.,vWP.y)*smoothstep(.4,.2,sl_));
   float ap_=rk_f(q_,vec4(-396.,628.,-236.,776.));vec3 be_=mix(vec3(.55,.55,.54),vec3(.66,.65,.62),n2_)*(.92+.08*step(.03,min(fract(q_.x/6.),fract(q_.y/6.))));
   ap_=min(ap_,rk_f(q_,vec4(-376.,592.,-268.,630.)));ap_=min(ap_,rk_f(q_,vec4(-418.,766.,-376.,812.)));ap_=min(ap_,rk_f(q_,vec4(-312.,770.,-246.,836.)));
   a_=mix(a_,be_,smoothstep(.12,-.12,ap_)*fl_);
   float tx_=min(min(rk_f(q_,vec4(-430.,560.,-418.,836.)),rk_f(q_,vec4(-464.,560.,-418.,572.))),min(rk_f(q_,vec4(-464.,824.,-418.,836.)),rk_f(q_,vec4(-430.,654.,-394.,666.))));
   vec3 as_=vec3(.24,.24,.27)*(.75+.5*n2_);a_=mix(a_,as_,smoothstep(.12,-.12,tx_)*fl_);
   float pi_=rk_f(q_,vec4(-479.,553.,-449.,844.));a_=mix(a_,as_*.8,smoothstep(.15,-.15,pi_)*fl_);
   float we_=0.;if(pi_<0.){float X=q_.x+464.;we_=max(we_,step(abs(X),.45)*step(fract(q_.y/16.),.6)*step(580.,q_.y)*step(q_.y,816.));we_=max(we_,step(abs(abs(X)-13.6),.35));we_=max(we_,step(abs(abs(q_.y-698.5)-136.),7.)*step(abs(X),12.)*step(.45,fract(X/3.)));we_=max(we_,step(abs(abs(q_.y-698.5)-100.),9.)*step(abs(abs(X)-5.5),1.3));}
   a_=mix(a_,vec3(.93),we_*fl_*(.75+.25*n2_));
   float ge_=0.;ge_=max(ge_,step(abs(q_.x+424.),.18)*step(570.,q_.y)*step(q_.y,826.));for(int i=0;i<3;i++){float z=660.+40.*float(i);ge_=max(ge_,step(abs(q_.y-z),.18)*step(-420.,q_.x)*step(q_.x,-352.));ge_=max(ge_,step(abs(q_.x+362.),.2)*step(abs(q_.y-z),4.));}
   a_=mix(a_,vec3(.98,.75,.12),ge_*fl_);
   float he_=length(q_-vec2(-262.,820.));a_=mix(a_,mix(vec3(.20,.42,.62),vec3(.95),max(smoothstep(.3,.0,abs(he_-6.6)-.25),step(max(abs(abs(q_.x+262.)-1.7)-.4,abs(q_.y-820.)-3.),0.)+step(max(abs(q_.x+262.)-1.7,abs(q_.y-820.)-.4),0.))),smoothstep(8.1,7.9,he_));
   float zu_=max(rk_f(q_,vec4(-268.,723.5,-204.,730.5)),-1e3);zu_=min(zu_,rk_f(q_,vec4(-268.,650.,-256.,776.)));vec3 st_=vec3(.27,.25,.29)*(.8+.4*n2_);if(abs(q_.y-727.)<.12&&fract(q_.x/5.)<.5&&q_.x>-256.)st_=vec3(.9);a_=mix(a_,st_,smoothstep(.12,-.12,zu_)*fl_);
   diffuseColor.rgb=a_*mix(vec3(.5,.52,.62),vec3(1.),ao_);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(.13,.11,.10);`});
 const N=35,K=35;for(let a=0;a<4;a++)for(let b=0;b<4;b++){const P_=[],Q_=[],C_=[],I_=[],m=min(N,FLNX-a*N),n=min(K,FLNZ-b*K);for(let j=0;j<=n;j++)for(let i=0;i<=m;i++){const x=FLX+(a*N+i)*2.5,z=FLZ+(b*K+j)*2.5,h=HFL[(b*K+j)*(FLNX+1)+a*N+i];P_.push(x,h,z);const nx=HS(x-2,z)-HS(x+2,z),nz=HS(x,z-2)-HS(x,z+2),l=hypot(nx,4,nz);Q_.push(nx/l,4/l,nz/l);
   let o=0;for(let k=0;k<6;k++){let e=0;for(const d of[3,8])e=max(e,(HS(x+cos(k*PI/3)*d,z+sin(k*PI/3)*d)-h)/d);o+=e/sqrt(1+e*e)}C_.push(1-o/6*.6,0,0);if(i<m&&j<n){const q=j*(m+1)+i;I_.push(q,q+m+1,q+1,q+1,q+m+1,q+m+2)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P_,3));g.setAttribute('normal',new T.Float32BufferAttribute(Q_,3));g.setAttribute('color',new T.Float32BufferAttribute(C_,3));g.setIndex(I_);const o=new T.Mesh(g,M_);o.receiveShadow=o.castShadow=true;FLt.add(o)}}

// ───────── Bauten ─────────
const FGLA=[],flSch=(t,w,h,x,y,z,ry,bg='#1d2a52',fg='#fff',f,g=FLk)=>{const m=textP(t,w,h,bg,fg,f);m.position.set(x,y,z);m.rotation.y=ry;g.add(m);return m};
// Wand entlang z (ry=1) oder x mit Öffnungen [Mitte, Breite, unten, oben]. Fenster (unten>0.3) sind verglast und fest
const flWand=(cx,cz,L,ry,y0,h,ops,c)=>{const o=ops.slice().sort((a,b)=>a[0]-b[0]);wnd(cx,cz,L,ry,y0,h,o,c);for(const[u,w,a,b]of o)if(a>.3&&a<b){const X=ry?cx:cx+u,Z=ry?cz+u:cz;if(!kS)kBox(X,y0+a,Z,ry?.2:w,b-a,ry?w:.2,c,1);else FGLA.push(kF.clone().multiply(M4(X,y0+(a+b)/2,Z,0,ry?PI/2:0,0,w,b-a,1)))}};
const flFen=(L,b,t,a,o)=>{const r=[],n=floor(L/b);for(let i=0;i<n;i++){const u=((i+.5)/n-.5)*L;if(t.some(q=>abs(q[0]-u)<q[1]/2+b*.42))continue;r.push([u,b*.8,a,o])}return[...r,...t]};
const FTT=[[-30,4,0,3.2],[0,4,0,3.2],[30,4,0,3.2]];
bau(()=>{const W='#eef1f6',N='#1d2a52',R='#d8322f',E='#4b5168',B='#cdd3de',H_='#a9733f';
 // Terminal
 kFrame(FTMX,FLY,FTZ,0);kBox(0,-.3,0,24,.36,130,'#d9d4c8',1);
 flWand(12,0,130,1,.06,4.9,flFen(130,6.5,FTT,.9,4),W);flWand(-12,0,130,1,.06,4.9,flFen(130,6.5,[[18,4,0,3.2],[-54,2.6,.05,3.2]],.9,4),W);
 for(const s of[-1,1]){flWand(0,s*65,24,0,.06,4.9,flFen(24,6,[],.9,4),W);flWand(0,s*65,24,0,FU,5.2,flFen(24,6,[],.9,4.3),W)}
 flWand(12,0,130,1,FU,5.2,flFen(130,6.5,[],.9,4.3),W);flWand(-12,0,130,1,FU,5.2,flFen(130,6.5,[[-40,5,0,3.4],[0,5,0,3.4],[40,5,0,3.4]],.9,4.3),W);
 // Zwischenboden mit Loch für die Rolltreppe
 kBox(-4.25,FU-.24,0,15.5,.24,130,B,1);kBox(9.25,FU-.24,0,5.5,.24,130,B,1);kBox(5,FU-.24,-35.500,3,.24,59,B,1);kBox(5,FU-.24,36.500,3,.24,57,B,1);
 kRamp(5,1,3,14,.06,FU,'#8f95a8');for(const x of[3.4,6.6]){kBox(x,FU,1,.12,1,13.8,N,2);kP('box',M4(x,.9,1,-atan2(FU,14),0,0,.12,.12,14.9),N)}kBox(5,FU,-6.1,3.2,1,.12,N,2);
 // Dach: geschwungene Scheiben, Klaps-Air-Rot am Rand
 kBox(0,10.4,0,25.6,.4,132,W,1);kBox(0,10.8,0,24.6,.5,131,R,0);for(let i=0;i<9;i++)kP('cyl 24 1',M4(0,10.2,-56+i*14,0,0,0,9,1.9,5.4),i%2?W:'#dfe5ee');
 for(let i=-4;i<5;i++)for(const s of[-1,1])kCol_(s*4.4+(s>0?4:0)-1.5,i*14+4,4.6,.24,0,0,W);
 kBox(14.6,4,0,5,.25,120,R,0);for(let i=-4;i<5;i++)kCyl(16.6,0,i*13.5,.14,4,E,8,1,1);                 // Vordach
 // Drei Finger auf Stelzen
 for(const z of[-40,0,40]){kBox(-34,FU-.3,z,44,.3,9,B,1);kBox(-34,FU+3.700,z,44.4,.3,9.4,W,1);kBox(-34,FU+4,z,43,.2,8,R,0);const tr=z<40?[[-20,3,0,3.2]]:[];
  flWand(-34,z-4.4,44,0,FU,3.7,flFen(44,5,[],.9,3.2),W);flWand(-34,z+4.4,44,0,FU,3.7,flFen(44,5,tr,.9,3.2),W);flWand(-55.9,z,9,1,FU,3.7,z<40?[[0,4,0,3.2]]:[],W);for(const x of[-18,-32,-46])for(const s of[-1,1])kCyl(x,0,z+s*3.4,.3,FU-.3,E,10,1,1);
  if(z<40)kRamp(-54,z+9.7,3,10.400,FU,.06,'#8f95a8');if(z<40){kBox(-57,FU-.3,z,2.4,.3,4.4,'#ffc22e',1);for(const s of[-1,1])kBox(-57,FU,z+s*2.1,2.4,1,.12,N,2)}}
 // Tower mit Wendeltreppe
 kFrame(-300,FLY,806,0);kBox(0,-.5,0,7,20.300,7,W,1);for(let i=0;i<5;i++)kBox(0,2.4+i*3.8,0,7.06,.7,7.06,i%2?R:N,0);const fl=[[4.8,0,0],[0,4.8,-PI/2],[-4.8,0,PI],[0,-4.8,PI/2]];
 fl.forEach(([x,z,r],i)=>kRamp(x,z,2.4,7.2,i*5+.02,i*5+5,'#8f95a8',r));[[4.8,4.8],[-4.8,4.8],[-4.8,-4.8]].forEach(([x,z],i)=>{kBox(x,i*5+4.7,z,2.6,.3,2.6,B,1);kCyl(x+sign(x)*1,0,z+sign(z)*1,.16,i*5+4.7,E,8,1,1)});
 kBox(0,19.7,1.55,14,.3,10.900,B,1);kBox(5.300,19.7,-5.200,3.400,.3,2.600,B,1);for(const s of[-1,1]){kBox(s*7,20,1.55,.2,1,10.900,N,2);kP('box',M4(s*7.3,21,1.55,0,0,s*-.14,.1,2.6,10.900),'#9fd4ea')}kBox(0,20,7,14,1,.2,N,2);kBox(-1.700,20,-3.900,10.400,1,.2,N,2);
 for(const x of[-6.8,6.8])for(const z of[-3.7,6.8])kBox(x,20,z,.3,4,.3,W,2);kBox(0,24,1.5,15.4,.4,12.4,R,1);kBox(0,24.4,1.5,11,.5,8,W,0);kCyl(0,24.8,1.5,.1,4.5,E,6,1,0);kP('sph 10 8',M4(0,29.4,1.5,0,0,0,.35),GLA);
 // Hangar, nach Süden offen
 kFrame(-352,FLY,574,0);kBox(-22.7,-.5,0,.6,9.5,34,B,1);kBox(22.7,-.5,0,.6,9.5,34,B,1);kBox(0,-.5,-16.7,46,9.5,.6,B,1);kBox(0,0,0,45,.06,33.500,'#a7a8a6',0);for(let i=0;i<8;i++){const a=i/8*PI,b=(i+1)/8*PI,x0=-cos(a)*23,x1=-cos(b)*23,y0=9+sin(a)*5.4,y1=9+sin(b)*5.4;kP('box',M4((x0+x1)/2,(y0+y1)/2,0,0,0,atan2(y1-y0,x1-x0),hypot(x1-x0,y1-y0)+.25,.3,34.600),i%2?R:W);kBox((x0+x1)/2,8.900,-16.700,x1-x0+.05,(y0+y1)/2-8.900,.3,B,0)}for(const s of[-1,1])kBox(s*18,9,17,10,1,.4,N,0);
 // Fracht und Zoll
 kFrame(-292,FLY,590,0);kBox(0,-.5,-8,30,6.5,6,'#c9b48c',1);kBox(0,6,-3,31,.4,17,R,1);for(const x of[-14.6,-5,5,14.6])kBox(x,0,5,.4,6,.4,E,2);kBox(0,0,2,30,.35,14,'#b9b9b4',1);for(const x of[-9,0,9])kBox(x,.35,-4.940,5,4,.12,'#7b86a6',0);
 // Rega-Hüttchen
 kFrame(-262,FLY,833.500,0);kBox(-6,-.4,3.500,5,3.4,4,W,1);kBox(-6,3,3.500,5.6,.3,4.6,R,0);
 // Vorfahrt: Bushäuschen, Tore der Zufahrt, Laternen
 for(const[x,z,r]of[[-255,714,PI/2],[-176,734.5,PI]]){kFrame(x,HS(x,z),z,r);for(const s of[-1,1])kBox(s*2,0,-.8,.16,2.6,.16,E,2);kBox(0,2.6,-.3,4.8,.16,2,R,0);kBox(0,.45,-.8,3.4,.1,.6,H_,0)}
 kFrame(-207,FLY,727,PI/2);for(const s of[-1,1]){kBox(s*5.2,-1,0,1,8.2,1,W,1);kBox(s*5.2,7.2,0,1.4,.4,1.4,R,0)}kBox(0,6.2,0,11,1.6,.5,N,0);
 for(const[x,z]of[[-250,668],[-250,700],[-250,752],[-280,776],[-394,640],[-394,684],[-394,722],[-394,770],[-336,622],[-320,836],[-222,721],[-238,733]]){kFrame(x,HS(x,z),z,0);kCyl(0,-.4,0,.14,6.6,E,7,.8,1);kP('sph 10 7',M4(0,6.3,0,0,0,0,.42),GLA)}
 // Pistenlichter und Windsack
 for(let z=560;z<=840;z+=20)for(const s of[-1,1]){kFrame(-464+s*16.2,FLY,z,0);kP('sph 7 5',M4(0,.12,0,0,0,0,.2),z<580||z>820?hdr(3.4,.4,.3):hdr(.5,1.1,3.6))}
 kFrame(-484,FLY,706,0);kCyl(0,-.3,0,.09,5,E,7,1,1);for(let i=0;i<4;i++)kP('cyl 12 .85',M4(.35+i*.55,4.5-i*.05,0,0,0,-PI/2,.42-i*.06,.55,.42-i*.06),i%2?'#fff':'#ff7a1a');
 // Pistenende: Tafel und kleine Schanze ins Meer
 kFrame(-464,FLY,847.5,0);kRamp(0,0,12,5,0,.9,'#ffc22e');
},HFM,FLt);
{const g=new T.PlaneGeometry(1,1),o=new T.InstancedMesh(g,new T.MeshStandardMaterial({color:'#a9dcf2',transparent:true,opacity:.2,roughness:.1,side:T.DoubleSide,depthWrite:false}),FGLA.length);FGLA.forEach((m,i)=>o.setMatrixAt(i,m));o.frustumCulled=false;FLt.add(o)}
flSch('FLUGHAFEN KLAPSWIL',34,3.4,-279.2,FLY+12.6,700,PI/2,'','#d8322f',.8,FLt);flSch('FLUGHAFEN KLAPSWIL',34,3.4,-304.8,FLY+12.6,700,-PI/2,'','#d8322f',.8,FLt);
flSch('Flughafen Klapswil',9,1,-206.6,FLY+7,727,PI/2,'#1d2a52','#fff',.7,FLt);flSch('Klapswil: tut uns leid',9,1,-207.4,FLY+7,727,-PI/2,'#1d2a52','#fff',.7,FLt);
flSch('International, sobald jemand kommt',9,.6,-206.6,FLY+6.4,727,PI/2,'','#ffc22e',.6,FLt);
flSch('KLAPS AIR',20,3,-352,FLY+11,591.4,0,'','#1d2a52',.8,FLt);flSch('Wir können es auch nicht.',14,1.1,-352,FLY+9.4,591.5,0,'','#1d2a52',.7,FLt);
flSch('FRACHT UND ZOLL',12,1.2,-292,FLY+5.200,597.6,0,'#1d2a52','#fff',.7);flSch('Pistenende. Ab hier schwimmen.',9,1,-464,FLY+2.4,849.8,PI,'#ffc22e','#1d2433',.62);
for(const[z,t]of[[660,'Gate 1: Rundflug'],[700,'Gate 2: wegen Gate verspätet']])flSch(t,3.900,.5,-347.6,FLY+FU+3.4,z,-PI/2,'#ffc22e','#1d2433',.6);
flSch('Shuttle: fährt, wenn du einsteigst',3.6,.42,-254.75,FLY+2.4,714,PI/2,'#fff','#1d2a52',.6);flSch('Shuttle Flughafen',3.6,.42,-176,HS(-176,734.5)+2.4,734.2,PI,'#fff','#1d2a52',.6);
flSch('↑ Flughafen',3.2,.7,-158,HS(-158,722)+2.7,722,PI/2,'#1d2a52','#fff',.62);
flSch('Treppe. Der Lift gehört den Möwen.',4,.5,-296.4,FLY+3,802.6,PI/2,'#fff6ea','#1d2433',.6);

// ───────── Figuren: Reisende, Beat, Zumstein, Moni, Möwen ─────────
const flPin=(j,m,ex=[])=>merge([[LOFT([[0,.62,.58,0],[.12,.92,.86,0],[.5,.9,.84,0],[.86,.62,.6,0],[1.12,.56,.54,0],[1.32,.2,.2,0]],16).rotateX(-PI/2),p=>p.z>.13&&p.y<.86?'#fff':m],...[-1,1].flatMap(s=>[[sph(8,6),'#ff9a1a',M4(s*.16,.04,.16,0,0,0,.13,.05,.2)],[sph(10,6),m,M4(s*.46,.56,0,0,0,s*.3,.07,.3,.15)],[sph(8,6),'#fff',M4(s*.12,1.06,.21,0,0,0,.075)],[sph(6,5),'#10131f',M4(s*.115,1.065,.275,0,0,0,.036)]]),[new T.ConeGeometry(.07,.22,8),'#ff9a1a',M4(0,.97,.36,PI/2)],...(j?[[cyl(.33,.41,.16,18),j,M4(0,.82,0)]]:[]),...ex]);
const FKOF=c=>merge([[RBX(.62,.5,.24),c,M4(0,.33,0)],[RBX(.26,.06,.06),'#30364d',M4(0,.63,0)],[RBX(.1,.52,.26),'#fff6ea',M4(-.18,.33,0)],[RBX(.1,.52,.26),'#fff6ea',M4(.18,.33,0)],...[-1,1].map(s=>[cyl(.06,.06,.06,8),'#1a1d2e',M4(s*.22,.06,0,PI/2)])]),FKOC=['#d8322f','#1f8fd6','#ffb81c','#22a86b','#a045e0'],FKOG=FKOC.map(FKOF);
const FREI=[];
// Menschen als Einzelteile (Rumpf, zwei Arme, zwei Beine), damit alle Reisenden in wenigen Zeichenaufrufen laufen. Nur einer ist ein Pinguin, und der gibt es nicht zu
const FREG=[1,4,7,10,12].map((q,i)=>{const h=leutG(q);return{b:joinG([[h.b,null],[merge([[RBX(.5,.62,.26),FKOC[i],M4(.56,.42,-.22)],[RBX(.03,.62,.03),'#8f95a8',M4(.56,1,-.3)],[RBX(.26,.04,.04),'#30364d',M4(.56,1.310,-.3)],...[-1,1].map(s=>[cyl(.06,.06,.05,8),'#1a1d2e',M4(.56+s*.19,.06,-.22,0,0,PI/2)])]),null]]),a:h.a,l:h.l}}),
 FPIG=flPin('#c9b8a0','#1b2140',[[cyl(.42,.42,.03,20),'#3a2a24',M4(0,1.300,0)],[cyl(.22,.24,.2,18),'#3a2a24',M4(0,1.400,0)],...[-1,1].flatMap(s=>[[sph(8,6),'#14101c',M4(s*.12,1.070,.27,0,0,0,.09,.06,.03)],[LIMB([[0,.9,.44],[s*.12,.88,.42],[s*.2,.93,.36]],[.05,.04,.015],6),'#6b3f22']]),[RBX(.5,.4,.22),'#8a5a30',M4(.62,.24,-.05)]]),
 flInst=(g,n)=>{const o=new T.InstancedMesh(g,HFM,n);o.frustumCulled=false;FLk.add(o);return o},FREM=[...FREG.map(g=>[flInst(g.b,6),flInst(g.a,12),flInst(g.l,12)]),[flInst(FPIG,1)]],FTARN=13;
{const r=rng(77);for(let i=0;i<27;i++){const u=i%3===0?0:1;FREI.push({i,v:i===FTARN?5:(i>FTARN?i-1:i)%5,u,x:u?-9+r()*17:-7+r()*14,z:u?-28+r()*88:-16+r()*34,f:r()*9,fl:-99,X:0,y:-99,Z:0,yaw:0,dx:0,dz:0});const o=FREI[i];if(!u&&o.x>1.500)o.x=10-r()*2;if(u&&o.x>2&&o.x<8&&o.z<11)o.x=-3-r()*4;if(u&&o.z>43)o.z-=24}}   // ab z 47 beginnt das Restaurant
const FSPT=['Guten Tag. Ich bin ein normaler Mensch.','Ich reise geschäftlich. Mit Fisch. Äh, mit Fleiss.','Psst! Nicht vor den Menschen!'],FSPR=['Mein Koffer ist schon in Tokio. Ich nicht.','Ist das die Schlange? Oder stehen alle nur so?','Ich fliege nie. Ich warte nur gern.','Man hat mir den Nagelklipser abgenommen. Er war mein Beistand.','Gate geändert. Schon wieder. Ich wohne jetzt hier.','Ich habe Fensterplatz. Aussen.'],FSPK=['Sicherheitskontrolle?!','Mein Anschluss!','Das steht nicht im Kleingedruckten!','Ich will mein Geld zurück! Beide Stäbli!'];
const FHUT=['#1d2a52','#ffc22e'],flMue=c=>[[cyl(.3,.26,.1,18),c,M4(0,1.28,0)],[LOFT([[-.32,.4,.05,0],[0,.72,.12,.02],[.32,.4,.06,.06]],14),c,M4(0,1.38,0)],[cyl(.31,.31,.03,18),'#ffc22e',M4(0,1.25,0)],[sph(10,6),'#10141f',M4(0,1.22,.25,0,0,0,.22,.03,.14)]];
const flLeut=(g,x,y,z,yaw,s=1.3)=>{const m=mesh(g,SHINY);m.position.set(x,y,z);m.rotation.y=yaw;m.scale.setScalar(s);FLk.add(m);return{x,y,z,yaw,m}};
// Angestellte: Menschen mit den Gelenken der Städter (rigB, rigP)
const flMens=(C,B,K,i,x,y,z,yaw,ex)=>{const h=HBAS(C,B,K,HAUT[i],HAAR[i],{lang:0}),r=rigB({b:merge([...h.b,...h.f,...h.h,...ex]),a:h.arm,l:h.leg});FLk.add(r.g);return{x,y,z,yaw,r,m:r.g,i,ph:0,sp:0,sc:1}},flHut=c=>[[cyl(.34,.27,.13,22),c,M4(0,2.090,0)],[cyl(.265,.27,.1,22),'#ffc22e',M4(0,1.990,0)],[sph(14,6),'#0a0d1c',M4(0,1.970,.23,.25,0,0,.2,.025,.12)]],flBart=c=>[-1,1].map(s=>[LIMB([[0,1.725,.262],[s*.06,1.715,.262],[s*.13,1.750,.225]],[.028,.024,.008],6),c]);
const BEAT=flMens('#1d2a52','#30364d','#d8322f',0,FTMX+10.6,FLY+FU,FTZ-20,-PI/2,[...flHut('#1d2a52'),[RBX(.24,.09,.03),'#fff',M4(.14,1.200,.275,-.1)],[RBX(.09,.26,.03),'#d8322f',M4(0,1.200,.280,-.1)]]),
 ZUMS=flMens('#4a5a38','#2f3a26','#c9b8a0',4,FTMX+6.6,FLY+FU,FTZ-33.5,0,[...flHut('#3b4a2f'),...flBart(HAAR[4]),[sph(8,6),hdr(1.600,1.200,.3),M4(.13,1.200,.270,0,0,0,.05)]]),
 FMOG=merge([[LOFT([[-.5,.06,.05,.04],[-.2,.52,.46,0],[.2,.56,.6,.06],[.5,.36,.4,.42],[.62,.3,.32,.62]],16),p=>p.z<-.3?'#8d98ad':'#fff',M4(0,.62,0,-.25)],[sph(14,10),'#fff',M4(0,1.22,.34,0,0,0,.24)],[new T.ConeGeometry(.07,.36,8),'#ffb02a',M4(0,1.18,.66,PI/2)],...[-1,1].flatMap(s=>[[sph(8,6),'#10131f',M4(s*.13,1.28,.52,0,0,0,.045)],[RBX(.14,.03,.05),'#3a3f55',M4(s*.13,1.35,.53,0,0,s*-.4)],[cyl(.03,.03,.4,6),'#ffb02a',M4(s*.12,.2,.05)],[sph(12,6),'#9fb0c8',M4(s*.34,.72,-.1,0,0,0,.07,.24,.5)]])]);
const FMO=[[-3.4,3],[0,5],[3.4,3]].map(([x,z],i)=>{const q=flLeut(FMOG,-300+x,FLY+20.95,806+z,PI,.85);return{...q,i,fl:-99}}),FFMO=flLeut(merge([[FMOG,'#fff',M4()]].map(q=>[q[0],p=>p.y>1.0?'#fff':p.z<-.3?'#8d98ad':'#f4f6fb',q[2]]).concat([[cyl(.2,.24,.12,14),'#1d2a52',M4(0,1.46,.3)],[cyl(.25,.25,.03,14),'#ffc22e',M4(0,1.41,.3)],[new T.TorusGeometry(.26,.03,6,18,PI),'#30364d',M4(0,1.26,.34)],[RBX(.1,.16,.1),'#30364d',M4(.27,1.2,.34)]])),-305.4,FLY+20,811,2.300,1.500);
bau(()=>{ // Einrichtung des Towers: Funkgeräte, Pommes
 kFrame(-300,FLY+20,806,0);for(const q of[[-3.4,3],[0,5],[3.4,3]]){kBox(q[0],0,q[1],1.6,.95,1,'#7b86a6',2);kBox(q[0]-.4,.7,q[1]-.52,.5,.14,.05,GLA,0);kBox(q[0]+.4,.7,q[1]-.52,.3,.14,.05,hdr(.4,2.4,.6),0)}
 for(const[x,z]of[[-6,3.4],[-5,6.2],[4,6],[5.8,.5]]){kP('box',M4(x,.0,z,0,x,0,.42,.3,.26),'#d8322f');for(let i=0;i<5;i++)kP('box',M4(x-.12+i*.06,.2,z,0,0,(i-2)*.12,.05,.34,.05),'#ffd23d')}
},HFM,FLk);

// ───────── Flugzeuge ─────────
// KA 1 ist ein Cabrio: Das Dach ist im ersten Winter weggeflogen. Deck auf Höhe FDK, man geht in der Kabine und auf den Flügeln herum
const FDK=2.7,FKAB=[[-1.35,1.35,-8.4,6.2],[-12.2,12.2,-1.900,1.500]],flDeck=(x,z)=>FKAB.some(k=>x>k[0]&&x<k[1]&&z>k[2]&&z<k[3]);
const flJetG=()=>{const W='#f4f6fa',R='#d8322f',N='#1d2a52',G='#8f99b3',L=[
 [LOFT([[-11.5,.5,.5,2.9,2],[-9,2.3,1.9,2.2,2.4],[-6,3,2.4,1.55,2.6],[5,3,2.4,1.55,2.6],[7.2,2.9,2.3,1.6,2.4]],26),p=>p.y>2.05&&p.y<2.4?R:W],[LOFT([[6.4,3,3.2,2,2.4],[8.4,2.8,3.2,2,2.3],[10.4,1.900,2,1.7,2.1],[11.8,.2,.2,1.4,2]],26),p=>p.y>2.6&&p.z>7.4&&p.z<9.300?'#26303f':p.y>2.05&&p.y<2.4?R:W],[RBX(2.700,.1,14.6),'#8a5a44',M4(0,FDK-.06,-1.1)],
 [EXT([[0,0],[2.6,0],[3.2,3.6],[2.1,3.6]],.24,.06).rotateY(PI/2),R,M4(0,2.9,-8.3)],...[-1,1].flatMap(s=>[
  [RBX(11.2,.26,3.4),W,M4(s*6.7,FDK-.15,-.2)],[RBX(11.2,.1,.5),R,M4(s*6.7,FDK-.02,1.350)],[RBX(.12,.9,2),R,M4(s*12.3,FDK+.35,-.4)],[RBX(3.2,.16,1.5),W,M4(s*1.900,3.3,-10.3)],
  [cyl(.78,.62,3,18),N,M4(s*5.6,1.55,.5,PI/2)],[cyl(.66,.66,.1,18),'#14101c',M4(s*5.6,1.55,2,PI/2)],[RBX(.2,.7,1.4),G,M4(s*5.6,2.2,.2)],
  ...[-6,-3.500,3.300].map(z=>[RBX(.1,.75,z===3.3?5.400:2.9-(z===-6?-1.500:0)),W,M4(s*1.400,FDK+.36,z===-6?-6:z===-3.5?-3.3:4)]),[cyl(.45,.45,.4,14),'#1a1d2e',M4(s*1.5,.45,-1.5,0,0,PI/2)],[RBX(.16,1.2,.16),G,M4(s*1.5,1,-1.500)],
  ...[-7,-5.400,-3.800,2.6,4.2].flatMap(z=>[[RBX(.8,.42,.7),N,M4(s*.85,FDK+.2,z)],[RBX(.8,.85,.16),N,M4(s*.85,FDK+.6,z-.42)],[RBX(.5,.2,.18),'#fff6ea',M4(s*.85,FDK+.96,z-.42)]])]),
 [cyl(.36,.36,.3,14),'#1a1d2e',M4(0,.36,7.4,0,0,PI/2)],[RBX(.14,1,.14),G,M4(0,.9,7.4)],[RBX(2.300,.06,.05),'#ffc22e',M4(0,3.600,6.400)]];return merge(L)},FJG=flJetG();
const FANG=merge([[cyl(.16,.16,.3,10),'#ffc22e',M4(0,0,0,PI/2)],...Array.from({length:7},(_,i)=>[RBX(.13,.56,.05),'#c7cedd',M4(sin(i*TAU/7)*.33,cos(i*TAU/7)*.33,0,0,.5,-i*TAU/7)])]);
const flJet=(t,s=1)=>{const g=new T.Group();g.rotation.order='YXZ';g.scale.setScalar(s);g.add(mesh(FJG,SHINY));g.f=[-1,1].map(k=>{const m=mesh(FANG,SHINY);m.position.set(k*5.6,1.55,2.1);g.add(m);return m});for(const k of[-1,1]){const q=textP(t,5,.7,'','#1d2a52',.8);q.position.set(k*1.52,1.45,-1.2);q.rotation.y=k*PI/2;g.add(q)}FLt.add(g);return g};
const FJ1=flJet('KLAPS AIR'),FJ2=flJet('KA 2: bald',.8);
{const m=mesh(flPin('#ffc22e','#1b2140',[...flMue('#1d2a52'),...[-1,1].map(s=>[new T.TorusGeometry(.1,.025,6,14),'#8a5a30',M4(s*.12,1.06,.28)])]),SHINY);m.position.set(0,2.5,7.3);m.scale.setScalar(1.2);FJ1.add(m)}
scene.add(FJ1);                                                            // auch weit weg vom Flughafen zu sehen
// t0: Beginn des Boardings nach der gemeinsamen Uhr, für alle gleich. 0: steht am Gate
const FLU={t0:0,o:flAt(-1,{}),u:-1,dr:0},flPh=()=>{const e=FLU.t0?ck()-FLU.t0:-1;return e<0?'gate':e<FLB?'board':e<FLB+FLT.T?'flug':'gate'},FMAT=new T.Matrix4(),flWelt=(x,z)=>new V3(x,FDK,z).applyMatrix4(FMAT);
const FMONI=['Meine Damen und Herren, hier spricht Ihre Kapitänin, Moni Sinkflug. Bitte anschnallen. Gurte haben wir keine.','Wir haben die Reisehöhe erreicht. Ich bin selber überrascht. Und nein, ich bin kein Pinguin. Das ist die Uniform.','Rechts sehen Sie den Skiberg. Er kommt näher.','Links die Grube Goldbraun. Bitte nicht hinunterspucken.','Klapswil von oben. Man sieht, wer die Dachrinne nicht geputzt hat.','Die Klapsalp. Wer aussteigen will, kann das jetzt tun. Oder jederzeit.','Wir beginnen mit dem Landeanflug. Das haben wir geübt. Einmal.'],FMOT=[2,34,64,84,97,113,136];
function flSetz(u){const o=flAt(u,FLU.o),e=APE.k===3&&u<0&&flPh()==='gate'?ck()*.9:0;FJ1.position.set(o.x+sin(e)*4*(e?1:0),o.y,o.z+(e?cos(e)*4-4:0));FJ1.rotation.set(-(o.pi||0),o.yaw+e,o.ro||0);FJ1.updateMatrixWorld(true);FMAT.copy(FJ1.matrixWorld);return o}
function flEin(){const b=flPh();if(b==='gate'){if((S.fk|0)<4){SFX.no();toast(S.fk===3?'Keine Starterlaubnis. Der Tower stellt sich taub.':'Ohne Bordkarte kein Flug. Rede mit Beat Boarding.');return}act('fhbo',r2(ck()))}P.mode=62;P.fx=rnd(-.4,.4);P.fz=rnd(-6,3);P.vx=P.vz=P.vy=P.pitch=P.roll=0;P.ride=null;P.fhu=0;P.fhy=undefined;SFX.gate();toast('Willkommen an Bord. Das Dach fehlt. Das ist Business.',1)}
function flRaus(st){const o=FLU.o,l=o.g===1&&P.y>gl(P.x,P.z,P.y)+6;P.mode=0;toAir(l?1:0);P.vx=sin(o.yaw)*(o.v||0)*.55;P.vz=cos(o.yaw)*(o.v||0)*.55;P.vy=6;P.y+=.6;P.safe=now+1.2;if(st){P.vx+=st[0]*9;P.vz+=st[1]*9}if(l){P.bat=1;SFX.whoosh();if(!S.s.fhsprung)toast('Sprungtaste halten: Das Badetuch bremst.');inc('fhsprung')}else P.bat=0}
function flRund(){P.bat=0;P.fhu=0;inc('fhrund');gain((S.s.fhrund|0)>1?25:80);dirty=true}
// Mitfliegen: Man steht auf dem Deck, die Maschine nimmt einen mit
function flReise(dt,mv){const o=FLU.o,ph=flPh();if(ph==='gate'){if(P.fhu){P.mode=0;const q=[-346.6,FLY+FU,660];P.x=q[0];P.y=q[1];P.z=q[2];P.vx=P.vz=0;P.pitch=P.roll=0;flRund();SFX.gong();toast('Gelandet! Applaus!',1);setTimeout(()=>SFX.juhu&&SFX.juhu(),300);confetti(P.x,P.y+2,P.z,40)}else{flRaus()}return}
 if(ph==='flug')P.fhu=1;const w=P.fhy===undefined?0:adiff(o.yaw,P.fhy);P.fhy=o.yaw;camYaw+=w;P.yaw+=w;
 if(mv){const a=sin(camYaw)*I.y-cos(camYaw)*I.x,b=cos(camYaw)*I.y+sin(camYaw)*I.x,c=cos(o.yaw),s=sin(o.yaw),l=hypot(a,b)||1,V=4.2*mv*dt/l,dx=(a*c-b*s)*V,dz=(a*s+b*c)*V;if(flDeck(P.fx+dx,P.fz+dz)){P.fx+=dx;P.fz+=dz}else if(flDeck(P.fx+dx,P.fz))P.fx+=dx;else if(flDeck(P.fx,P.fz+dz))P.fz+=dz;P.yaw+=adiff(atan2(a,b),P.yaw)*min(1,dt*10)}
 P.sp=mv?3:0;const p=flWelt(P.fx,P.fz);P.x=p.x;P.y=p.y;P.z=p.z;P.pitch=0;P.roll=0;if(abs(P.fx)>3&&o.g===1&&!P.fhfl){P.fhfl=1;inc('fhfluegel');toast('Du stehst auf dem Flügel. Business Plus.',1)}
 if(I.jp)flRaus()}

// ───────── Gepäckband ─────────
const FWE=[1,1],FBK=[[0],[0,2],[0,1,3],[0,1,4]];                           // Weichen: 0 geradeaus / Rollfeld, 1 Ausgabe / Fundbüro
{const P_=[],U_=[],I_=[];for(const{p}of FGR){const n=p.length,i0=P_.length/3;for(let i=0;i<n;i++){const a=p[max(0,i-1)],b=p[min(n-1,i+1)],l=hypot(b[0]-a[0],b[2]-a[2])||1,nx=(b[2]-a[2])/l*.75,nz=-(b[0]-a[0])/l*.75;for(const s of[-1,1]){P_.push(FTMX+p[i][0]+nx*s,FLY+p[i][1]-.1,FTZ+p[i][2]+nz*s);U_.push(p[i][3],s)}if(i)I_.push(i0+i*2-2,i0+i*2-1,i0+i*2,i0+i*2-1,i0+i*2+1,i0+i*2)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P_,3));g.setAttribute('color',new T.Float32BufferAttribute(U_.flatMap((u,i)=>i%2?[]:[u,U_[i+1],0]),3));g.setIndex(I_);g.computeVertexNormals();
 FLk.add(new T.Mesh(g,patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.9,side:T.DoubleSide}),'fband',{color:`float s_=fract((vColor.r-t*${FGV.toFixed(1)})*.7),r_=step(.86,abs(vColor.g));diffuseColor.rgb=mix(vec3(.10,.09,.10)*(.8+1.2*smoothstep(.0,.06,s_)*smoothstep(.16,.10,s_)),vec3(.75,.55,.08),r_);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*.2;`})))}
const FKO=FKOG.map(g=>{const o=new T.InstancedMesh(g,HFM,14);o.frustumCulled=false;FLk.add(o);return o});
function flBand(){const c=ck(),L=[0,1,2,3,4].map(()=>0),m=new T.Matrix4();const setz_=(k,x,y,z,r,q=0)=>{if(L[k]<14)FKO[k].setMatrixAt(L[k]++,M4(x,y,z,q,r,0,1.1))};
 for(let i=0;i<26;i++){const r=i%2?2:i%4?3:4,G=r===2?FGR[0].L+FGR[2].L:FGR[0].L+FGR[1].L+FGR[r].L;let s=(c*FGV+i*G/26*1.900)%G,q=0;if(s>FGR[0].L){s-=FGR[0].L;q=r===2?2:1;if(q===1&&s>FGR[1].L){s-=FGR[1].L;q=r}}const p=fgAt(q,s);setz_(i%5,p[0],p[1]-.1,p[2],p[3]+.6*sin(i*3),-p[4])}
 for(let i=0;i<9;i++){const a=c*.25+i*TAU/9;setz_(i%5,FTMX-1+cos(a)*4.6,FLY+.75,FTZ+33+sin(a)*3,-a)}                      // Karussell der Gepäckausgabe
 for(const q of FKGP)if(!(q.w>now))setz_(q.i%5,q.x,FLY+.02,q.z,q.i);
 for(let k=0;k<5;k++){for(let i=L[k];i<14;i++)FKO[k].setMatrixAt(i,m.makeScale(0,0,0));FKO[k].instanceMatrix.needsUpdate=true}}
function bandAuf(){P.mode=66;P.fg=0;P.fs=.2;P.vx=P.vz=P.vy=P.pitch=P.roll=0;P.ride=null;P.fxr=0;SFX.gate();inc('fhband');toast('Du bist jetzt Gepäck.',1);setTimeout(()=>{if(P.mode===66)toast('Klapsen stellt die nächste Weiche um.')},1500)}
function flGep(dt){if(P.fs===undefined){P.mode=0;return}const G=FGR[P.fg],tur=P.fg===4&&P.fs>12?3.4:P.fg===0&&P.fs>60&&P.fs<78?2.2:1;P.fs+=FGV*tur*(1+rk('handg')*.25)*dt;P.sp=0;
 if(P.fs>=G.L){const r=P.fs-G.L;if(P.fg===0){P.fg=FWE[0]?2:1;P.fs=r;SFX.klick()}else if(P.fg===1){P.fg=FWE[1]?4:3;P.fs=r;SFX.klick()}
  else{const z=P.fg;P.fs=undefined;P.mode=0;toAir(1);P.safe=now+1.5;SFX.dumpf();puff(P.x,P.y+.4,P.z,20,4,3);inc(['','','fhausg','fhroll','fhbuero'][z]);gain(12);if(z===3){P.vx=-12;P.vz=0;P.vy=6;toast('Rollfeld! Endlich frische Luft.',1)}else if(z===2){P.vx=1;P.vz=4;P.vy=5;toast('Gepäckausgabe. Niemand holt dich ab.',1)}else{P.vx=-5;P.vz=2;P.vy=5;toast('Fundbüro. Du wurdest gefunden.',1)}return}}
 const p=fgAt(P.fg,P.fs);P.x=p[0];P.y=p[1];P.z=p[2];P.yaw+=adiff(p[3],P.yaw)*min(1,dt*12);P.pitch=p[4];P.roll=tur>2&&P.fg===0?P.roll+dt*11:0;
 const xr=flXr(P)?1:0;if(xr&&!P.fxr){SFX.roentg();toast(pick(['Röntgen: zwei Fische, eine Schraube, viel Selbstvertrauen.','Röntgen: Alles da. Leider auch der Fisch.']))}P.fxr=xr;
 if(I.jp){P.fs=undefined;P.mode=0;toAir(0);P.vy=5;P.safe=now+1}}
const flXr=o=>o.mode===66&&abs(o.x-FTMX-9.6)<1&&o.z>FTZ-53&&o.z<FTZ-45;
function flWeich(i){act('fhwe',i,FWE[i]?0:1);inc('fhweiche')}

// ───────── Gepäckschlepper mit Anhängern, Koffer auf dem Vorfeld ─────────
const FKGP=[];{const r=rng(23);for(let i=0;i<16;i++)FKGP.push({i,x:-388+r()*70,z:[672+r()*14,712+r()*14,752+r()*18,612+r()*14][i%4],w:0})}
const FZH=[-338,606],FZA=[-312,602],FZS=2.7,FANH=merge([[RBX(1.5,.16,2),'#8f99b3',M4(0,.5,0)],[RBX(1.5,.5,.1),'#ffc22e',M4(0,.8,-.98)],[RBX(.1,.1,.9),'#30364d',M4(0,.45,1.3)],...[-1,1].flatMap(a=>[-1,1].map(b=>[cyl(.24,.24,.16,12),'#1a1d2e',M4(a*.66,.26,b*.62,0,0,PI/2)])),[RBX(.7,.5,.9),'#d8322f',M4(-.3,.84,-.3,0,.2)],[RBX(.5,.4,.8),'#1f8fd6',M4(.4,.79,.3,0,-.3)]]),FTUG=merge([[RBX(1.5,.55,2.4),'#ffc22e',M4(0,.6,0)],[RBX(1.3,.5,.7),'#ffc22e',M4(0,1,.75)],[RBX(.9,.12,.6),'#30364d',M4(0,.92,-.35)],[RBX(.9,.6,.12),'#30364d',M4(0,1.2,-.68)],[cyl(.05,.05,.5,6),'#30364d',M4(0,1.35,.4,-.5)],[new T.TorusGeometry(.2,.04,6,16),'#1a1d2e',M4(0,1.55,.3,-1.1)],...[-1,1].flatMap(a=>[-1,1].map(b=>[cyl(.32,.32,.26,14),'#1a1d2e',M4(a*.72,.34,b*.75,0,0,PI/2)])),...[-1,1].map(s=>[sph(8,6),GLA,M4(s*.45,1,1.1,0,0,0,.13)]),[cyl(.1,.1,.16,10),hdr(3.400,1.400,.2),M4(.55,1.35,.6)]]);SHARED.add(FANH);SHARED.add(FTUG);
{const m=mesh(FTUG,SHINY);m.position.set(FZH[0],FLY,FZH[1]);m.rotation.y=2.4;FLk.add(m)}
const FZU=new Map();                                                       // Züge: id → {a:[{x,z,y,yaw}], m:[Netz]}
function flZug(id,x,y,z,yaw,n,dt){let q=FZU.get(id);if(!q)FZU.set(id,q={a:[],m:[]});q.t=now;while(q.a.length<n){const l=q.a.at(-1)||{x,z,yaw};q.a.push({x:l.x-sin(l.yaw)*FZS,z:l.z-cos(l.yaw)*FZS,y,yaw:l.yaw});const m=mesh(FANH,SHINY);scene.add(m);q.m.push(m);if(id===NET.me)puff(q.a.at(-1).x,y+.6,q.a.at(-1).z,8,2,2)}while(q.a.length>n){q.a.pop();q.m.pop().removeFromParent()}
 let X=x-sin(yaw)*1.2,Z=z-cos(yaw)*1.2;q.a.forEach((o,i)=>{const dx=X-o.x,dz=Z-o.z,d=hypot(dx,dz)||1,L=FZS*.72;if(d>30){o.x=X;o.z=Z}else{o.x=X-dx/d*L;o.z=Z-dz/d*L}const w=atan2(dx,dz);o.dw=lerp(o.dw||0,adiff(w,o.yaw)/max(dt,.004)*(.05+.022*i),min(1,dt*6));o.yaw=w;o.y=HFl0(o.x,o.z,y);const s=clamp(o.dw,-1.300,1.300);q.m[i].position.set(o.x+cos(w)*s,o.y,o.z-sin(w)*s);q.m[i].rotation.set(0,w,-s*.12);o.px=q.m[i].position.x;o.pz=q.m[i].position.z;X=o.x-sin(w)*1.1;Z=o.z-cos(w)*1.1})}
const HFl0=(x,z,y)=>gl(x,z,y+.4);
function flZugWeg(id){const q=FZU.get(id);if(q){q.m.forEach(m=>m.removeFromParent());FZU.delete(id)}}
function flFahr(dt,mv,wx,wz){P.fv=lerp(P.fv||0,mv?mv*(12-min(4,P.fn*.4)):0,1-exp(-dt*(mv?1.300:2.400)));if(mv)P.yaw+=clamp(adiff(atan2(wx,wz),P.yaw)*2.600,-2.300,2.300)*dt*min(1,P.fv/4);const o={x:P.x+sin(P.yaw)*P.fv*dt,y:P.y,z:P.z+cos(P.yaw)*P.fv*dt,vx:0,vy:0,vz:0};const X=o.x,Z=o.z;aCollide(o,.95,1);if(hypot(o.x-X,o.z-Z)>.02&&P.fv>5){P.fv*=.4;SFX.dumpf();shake=max(shake,.2)}
 const g=gl(o.x,o.z,P.y+.3);if(g-P.y<.9&&g>.4&&inWorld(o.x,o.z)&&(inFl(o.x,o.z)||o.z>LZW)){P.x=o.x;P.z=o.z;P.y=g>P.y-.6?lerp(P.y,g,min(1,dt*14)):max(g,P.y-9*dt)}else P.fv=0;P.sp=P.fv;P.pitch=P.roll=0;
 if(P.fv>2&&now>(P.fbr||0)){P.fbr=now+1.5;SFX.brumm()}
 if(P.fn<6)for(const q of FKGP)if(!(q.w>now)&&hypot(q.x-P.x,q.z-P.z)<2.4){q.w=now+70;P.fn++;SFX.pling();inc('fhkoffer');gain(2);toast(P.fn===6?'Sechs Anhänger! Mehr geht nicht. Ab zur Fracht.':P.fn+(P.fn>1?' Anhänger':' Anhänger. Bring ihn zur Fracht.'));break}
 if(P.fn&&hypot(P.x-FZA[0],P.z-FZA[1])<8){const n=P.fn;P.fn=0;geld(n*2+(n===6?6:0));gain(n*8);SFX.kasse();inc('fhzug');confetti(P.x,P.y+2,P.z,20);toast(n+(n>1?' Koffer':' Koffer')+' abgeliefert. '+(n*2+(n===6?6:0))+' Stäbli.',1)}
 if(I.jp)flAbst()}
function flAbst(){P.mode=0;toAir(0);P.vy=5;P.vx=cos(P.yaw)*3;P.vz=-sin(P.yaw)*3;P.fn=0;P.mf=null}
function flMit(dt){const q=P.mf&&FZU.get(P.mf[0]),o=q&&q.a[P.mf[1]];if(!o){flAbst();return}P.x=o.px;P.z=o.pz;P.y=o.y+1.050;P.yaw=o.yaw;P.sp=0;if(I.jp)flAbst()}

// ───────── Einweisen ─────────
const FK2={x:-398,z:790,yaw:PI*.9,own:null,t:0,gl:0},FWI=[-349,711],FGLS={x:-376,z:688,w:0,dx:0,dz:0,t:-9},FSTG=merge([[RBX(2.400,1.100,1.300),'#ff9ecb',M4(0,.55,0)],[RBX(2.6,.1,1.500),'#fff',M4(0,1.150,0)],...[-1,1].map(s=>[cyl(.05,.05,1.5,6),'#fff',M4(s*1.1,1.9,0)]),...Array.from({length:5},(_,i)=>[RBX(.54,.1,1.7),i%2?'#fff':'#d8322f',M4(-1.080+i*.54,2.66,0)]),[new T.ConeGeometry(.3,.8,12),'#e2a55c',M4(0,3.100,0,PI)],[sph(12,8),'#fff3c8',M4(0,3.600,0,0,0,0,.36)]]),FGLM=mesh(FSTG,SHINY);FGLM.rotation.order='YXZ';FLk.add(FGLM);
const FKEL=merge([-1,1].map(s=>[cyl(.05,.05,.42,8),'#30364d',M4(s*.62,1,.1)]).concat([-1,1].map(s=>[cyl(.2,.2,.05,16),hdr(3.200,.9,.2),M4(s*.62,1.3,.1,PI/2)])));SHARED.add(FKEL);
function flWink(dt,mv,wx,wz){P.sp=0;P.x=FWI[0];P.z=FWI[1];P.y=gl(P.x,P.z,FLY+.5);P.pitch=P.roll=0;const o=FK2;P.yaw+=adiff(atan2(o.x-P.x,o.z-P.z),P.yaw)*min(1,dt*5);if(o.own!==NET.me){P.mode=0;return}
 if(mv){o.yaw+=clamp(adiff(atan2(wx,wz),o.yaw),-1,1)*dt*.9;o.v=lerp(o.v||0,6.5*mv,dt*1.5)}else o.v=lerp(o.v||0,0,dt*2.2);o.x+=sin(o.yaw)*o.v*dt;o.z+=cos(o.yaw)*o.v*dt;
 if(o.v>2&&now>(o.br||0)){o.br=now+1.700;sfxAt('turbine',o.x,o.z,120,.6)}
 const nx=o.x+sin(o.yaw)*8.500,nz=o.z+cos(o.yaw)*8.500;if(FGLS.t<now-30&&hypot(FGLS.x-(o.x+sin(o.yaw)*4),FGLS.z-(o.z+cos(o.yaw)*4))<6){act('fhgl',r2(sin(o.yaw)),r2(cos(o.yaw)));inc('fhglace')}
 let hit=!inFl(nx,nz)||HFl(nx,nz)<11||HFl(nx,nz)>13||hypot(nx-P.x,nz-P.z)<2.5;for(const[a,b]of[[0,10],[6,1],[-6,1]]){const X=o.x+cos(o.yaw)*a+sin(o.yaw)*b,Z=o.z-sin(o.yaw)*a+cos(o.yaw)*b;if(aIn(X,FLY+2,Z,.2))hit=true}
 if(hit){if(hypot(nx-P.x,nz-P.z)<2.5){P.mode=0;o.own=null;hitMe(sin(o.yaw),cos(o.yaw),12,'KA 2');inc('fhautsch');return}o.x-=sin(o.yaw)*2.200;o.z-=cos(o.yaw)*2.200;o.v=0;shake=max(shake,.4);SFX.crash();sag_({x:o.x,y:o.y||FLY,z:o.z},pick(['Das war so gewinkt!','Ich mache nur, was man mir zeigt!']),5);inc('fhkratz')}
 if(I.jp)flStopp()}
function flStopp(){const o=FK2;P.mode=0;act('fhkf');o.own=null;const d=hypot(o.x+362,o.z-700),s=abs(sin(o.yaw+PI/2)),w=max(0,round(100-d*9-s*40));SFX.piepst();if(w>=85){geld(8);gain(30);inc('fheinw');confetti(P.x,P.y+2,P.z,40);SFX.up();toast('Perfekt eingewiesen! 8 Stäbli',1)}else if(w>40){geld(3);gain(12);toast(w+' von 100 Punkten. 3 Stäbli.',1)}else toast(d>20?'Stopp! Dort steht es jetzt halt.':'Schief, aber es steht. '+w+' von 100.',1)}

// ───────── Ereignisse, Durchsagen: aus der gemeinsamen Uhr ─────────
const APV=[{n:'Gate-Wechsel',d:40},{n:'Koffer Nummer 13',d:45},{n:'Notlandung',d:50},{n:'Möwenalarm',d:40},{n:'Schaumteppich',d:60}],apEv=(c=ck())=>{const n=floor((c+40)/150),t=c+40-n*150-60,a=(n*2+floor(n/5))%5;return{a,n,t,k:t>=0&&t<APV[a].d?a:-1}};
let APE=apEv(),apL=-1;const FDUR=['Letzter Aufruf für das Rösti an Tisch 3. Es wartet nicht.','Der Flug nach Zürich fällt aus. Zürich wurde nicht gefunden.','Herr Müller, bitte zum Schalter. Alle Herren Müller. Auch der mit dem Schnabel.','Lassen Sie Ihr Gepäck nicht unbeaufsichtigt. Es läuft sonst weg.','Verspätung wegen Pünktlichkeit eines anderen Fluges.','Das Kind, das seine Eltern verloren hat, möchte sie noch nicht zurück.','Rauchen ist verboten. Fliegen eigentlich auch.'];let fduT=0;
const F13={h:0,n:-1,x:0,y:-99,z:0,yaw:0,fl:-9},F13M=mesh(merge([[FKOF('#22a86b'),p=>abs(p.x)<.13&&abs(p.x)>.02?'#fff6ea':'#d6197a',M4(0,.2,0,0,0,0,1.6)],...[-1,1].flatMap(s=>[[sph(8,6),'#fff',M4(s*.2,.95,.24,0,0,0,.13)],[sph(6,5),'#10131f',M4(s*.19,.95,.36,0,0,0,.06)],[cyl(.05,.05,.3,6),'#30364d',M4(s*.25,.15,0)],[sph(8,6),'#30364d',M4(s*.25,.05,.08,0,0,0,.12,.06,.18)]])]),SHINY);FLk.add(F13M);
const FSAN=(()=>{const g=new T.Group();g.add(mesh(merge([[LOFT([[-2,1.300,.3,.7,3],[-1.8,1.900,1.300,.8,3],[.2,1.900,.9,.75,3],[1.500,1.700,1.100,.85,2.6],[1.900,.8,.6,1.1,2]],18),'#c4283c'],...[-1,1].flatMap(s=>[[LIMB([[s*.8,.06,-1.900],[s*.8,.06,1.500],[s*.8,.4,2.300],[s*.8,.9,2.1]],[.07,.07,.06,.05],8),'#ffc22e'],[RBX(.1,.5,.1),'#ffc22e',M4(s*.8,.3,-1)],[RBX(.1,.5,.1),'#ffc22e',M4(s*.8,.3,.8)]]),[sph(14,10),'#8a5a30',M4(0,1.6,-1.2,0,0,0,.95,.9,.7)],[sph(14,10),'#d8322f',M4(0,1.7,.1,0,0,0,.55,.65,.5)],[sph(12,9),'#ffd2b0',M4(0,2.45,.12,0,0,0,.32)],[sph(12,9),'#fff',M4(0,2.250,.28,0,0,0,.34,.32,.24)],[new T.ConeGeometry(.32,.7,12),'#d8322f',M4(0,2.95,.05,-.3)],[cyl(.34,.34,.12,14),'#fff',M4(0,2.65,.08)]]),SHINY));FLk.add(g);return g})();
const FSCH=(()=>{const g=new T.PlaneGeometry(28,286,14,90).rotateX(-PI/2),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,.14+.1*sin(p.getX(i)*1.700)*sin(p.getZ(i)*.9)+(abs(p.getX(i))>13?-.2:0));g.computeVertexNormals();const o=new T.Mesh(g,new T.MeshStandardMaterial({color:'#f4fbff',roughness:.35,emissive:'#8fb0c0',emissiveIntensity:.25}));o.position.set(-464,FLY,698.500);o.receiveShadow=true;FLk.add(o);return o})();
const aufPi=o=>abs(o.x+464)<15&&o.z>553&&o.z<846&&abs(o.y-12)<3;
function flEreig(dt){const e=APE=apEv();FSCH.visible=e.k===4;FSCH.scale.y=e.k===4?min(1,e.t/3,(60-e.t)/2+.02):1;
 const da=play&&obF();if(da&&apL!==e.n&&e.k>=0&&e.t<6){apL=e.n;SFX.gong();toast(['Gate-Wechsel! Alle von Gate 1 zu Gate 3!','Koffer Nummer 13 ist entlaufen!','Notlandung! Piste frei machen!','Möwenalarm! Der Tower funkt durcheinander.','Schaumteppich! Die Piste ist eine Bauchrutsche.'][e.k],1);if(e.k===0)setTimeout(()=>{if(play&&obF()){SFX.gong();toast('Korrektur: Gate 1. Alle zurück.',1)}},19e3)}
 if(da&&e.k<0&&now>fduT){if(fduT){SFX.gong();toast('«'+pick(FDUR)+'»')}fduT=now+45+Math.random()*40}
 // Koffer 13 flüchtet durchs obere Stockwerk
 if(F13.n!==e.n){F13.n=e.n;F13.h=0}const k13=e.k===1&&F13.h<3;F13M.visible=k13;if(k13){const s=e.t*(5.5+F13.h*1.5),z=-26+abs(((s/70)%2)*70-70),v=((s/70)%2)<1?-1:1;F13.z=FTZ+z;F13.x=FTMX-3+3*sin(s*.23);F13.y=FLY+FU;F13.yaw=v<0?PI:0;const f=now-F13.fl;F13M.position.set(F13.x,F13.y+abs(sin(e.t*11))*.3+(f<.6?sin(f/.6*PI)*2:0),F13.z);F13M.rotation.set(f<.6?f*10:0,F13.yaw,sin(e.t*11)*.14)}else F13.y=-99;
 // Santa kommt von Süden, rutscht aus und fährt wieder los
 FSAN.visible=e.k===2;if(e.k===2){const t=e.t,z=t<14?lerp(1080,800,t/14):t<20?lerp(800,612,1-(1-(t-14)/6)**2):t<40?612:612-(t-40)**2*4.500,y=t<14?FLY+70*(1-t/14)**1.500:t<43?FLY:FLY+(t-43)**2*1.500;FSAN.position.set(-464+(t<14?sin(t)*3*(1-t/14):0),y,z);FSAN.rotation.set(t<14?.12:0,PI,t>14&&t<20?sin(t*9)*.12:0);if(t>13.8&&t<20)puff(-464,FLY+.2,z+2,2,3,1.500);
  if(da&&t>11&&t<20&&aufPi(P)&&P.mode<5&&!(P.safe>now)&&abs(P.x+464)<2.6&&abs(P.z-z)<4){hitMe(0,-1,17,'Santa');P.vy=9;inc('fhsanta');toast('Du bist jetzt Teil der Landung.',1)}if(t>21&&!P.fsn){P.fsn=1;if(da&&hypot(P.x+464,P.z-612)<50)sag_({x:-464,y:FLY,z:612},pick(['Ho ho HOPPLA! War das die Einfahrt?','Zwischenlandung. Rudolf muss mal.']),3.600)}}else P.fsn=0;
 // Schaum: hinlegen und los
 if(e.k===4&&da&&e.t>2&&aufPi(P)&&(P.mode===0||P.mode===1)){if(P.mode===0){P.mode=1;P.vz=max(P.vz,4)}P.vz=min(25,P.vz+dt*13);P.vx*=exp(-dt*.8);if(Math.random()<dt*30)puff(P.x,P.y+.2,P.z,2,2,2);if(P.z>838&&!P.fsc){P.fsc=1;inc('fhschaum');gain(15);P.vy=8;P.y+=.2;toAir(1.300);toast('Pistenende! Jetzt schwimmen.',1)}}else if(e.k!==4||P.z<700)P.fsc=0}
function flLeute(dt){const c=ck(),e=APE,m=new T.Matrix4(),L=[0,0,0,0,0,0];let red=null;const flNah=(o,f,sp,y0,yw)=>{if(!play||f<4)return;const d=hypot(P.x-o.X,P.z-o.Z);if(abs(P.y-y0)<1.300){if(sp>3&&d<1.100&&P.mode<2){hitMe(0,yw?-1:1,11,'Reisende');inc('fhrempl')}else if(sp<1&&d<4.500&&!red)red=o}};
 for(const o of FREI){let x=o.x+sin(c*.13+o.f)*1.800,z=o.z+cos(c*.11+o.f*2)*2,yw=atan2(cos(c*.13+o.f)*1.800*.13,-sin(c*.11+o.f*2)*2*.11),sp=.4;const y0=FLY+(o.u?FU:.06);
  if(e.k===0&&o.u){const v=i=>[(o.i%7-3)*.62-4,-40+sin(i+o.f)*3],t=e.t-1-o.i*.12,A=v(1),z3=40+sin(o.f)*4,k=t<4?-1:t<17?(t-4)/13:t<21?1:t<34?1-(t-21)/13:0;sp=k>0&&k<1?3.500:1;if(t<4){const q=clamp(t/4,0,1);x=lerp(x,A[0],q);z=lerp(z,-26,q);yw=PI}else{x=A[0]+sin(c*2+o.f)*.3;z=lerp(-26,z3,clamp(k,0,1));yw=t<19?0:PI}if(e.t>37){const q=(e.t-37)/3;x=lerp(x,o.x,q);z=lerp(z,o.z,q)}}
  const f=now-o.fl;let y=y0,rx=0;if(f<3){const k=min(1,f/.9);x+=o.dx*5*sin(f/3*PI);z+=o.dz*5*sin(f/3*PI);y+=4*k*(1-k)*2;rx=k<1?-k*TAU:f<2.400?-PI/2:0}
  o.X=FTMX+clamp(x,-11,11);o.y=y;o.Z=FTZ+z;o.yaw=yw;{const q=FREM[o.v],n=L[o.v]++,k=min(1,sp/2.200+.1),si=sin(c*3.200*sp+o.f),w=M4(o.X,y+(rx?.35:0),o.Z,0,yw,0).multiply(M4(0,abs(si)*.07*k,0,rx+(rx?0:k*.1),0,0,o.v===5?1.250:.94+o.i%4*.03));if(o.v===5){q[0].setMatrixAt(n,w.multiply(M4(0,0,0,0,0,si*.09)));flNah(o,f,sp,y0,yw);continue}q[0].setMatrixAt(n,w);for(const[g,a]of[[0,1],[1,-1]]){const z=f<3?2.600:a>0?.13:-.13;q[1].setMatrixAt(n*2+g,m.copy(w).multiply(M4(a*.3,1.370,0,-a*si*.8*k-.05,0,f<3?a*z:z)));q[2].setMatrixAt(n*2+g,m.copy(w).multiply(M4(a*.125,.68,0,a*si*.8*k)))}}
  flNah(o,f,sp,y0,yw)}
 for(const q of FREM)for(const o of q)o.instanceMatrix.needsUpdate=true;if(red&&now>(P.fhT||0)&&!SPR.l.length&&P.mode<2){P.fhT=now+10+Math.random()*9;sag_({x:red.X,get y(){return red.y},z:red.Z},pick(red.v===5?FSPT:FSPR))}}
function flTiere(dt){const c=ck();for(const o of FMO){const f=now-o.fl;if(f<26){const k=f<20?min(1,f/3):max(0,(26-f)/6),a=o.i*2+f*.7;o.m.position.set(lerp(o.x,-300+cos(a)*17,k),o.y+k*7+sin(f*2)*.6,lerp(o.z,806+sin(a)*17,k));o.m.rotation.y=k>.9?-a:o.yaw+f*3}else{o.m.position.set(o.x,o.y+abs(sin(c*2.200+o.i))*.05,o.z);o.m.rotation.y=o.yaw+sin(c*.8+o.i)*.5}}
 FFMO.m.position.y=FFMO.y+abs(sin(c*1.500))*.05;{const d=hypot(P.x-BEAT.x,P.z-BEAT.z);BEAT.yaw+=adiff(d<7?atan2(P.x-BEAT.x,P.z-BEAT.z):-PI/2,BEAT.yaw)*min(1,dt*4);rigP(BEAT,dt,{})}
 // Zumstein verfolgt, wer durchrutscht
 {let X=ZUMS.hx??=ZUMS.x,Z=ZUMS.hz??=ZUMS.z,w=0;if(P.fzo>now&&P.mode<3&&obF()&&P.y>FLY+3&&hypot(P.x-FTMX,P.z-FTZ)<70){const q=ZUMS,d=hypot(P.x-q.x,P.z-q.z)||1,v=min(d,dt*5.600);X=q.x+(P.x-q.x)/d*v;Z=q.z+(P.z-q.z)/d*v;w=atan2(P.x-q.x,P.z-q.z);if(d<1.300){P.fzo=0;hitMe(sin(w),cos(w),10,'Zöllner Zumstein');inc('fhzum');toast('Haben Sie etwas zu verzollen? Jetzt schon.',1)}}else{const q=ZUMS,d=hypot(X-q.x,Z-q.z);if(d>.1){const v=min(d,dt*4);w=atan2(X-q.x,Z-q.z);X=q.x+(X-q.x)/d*v;Z=q.z+(Z-q.z)/d*v}}{const d=hypot(X-ZUMS.x,Z-ZUMS.z);ZUMS.sp=d/max(dt,.004);ZUMS.x=X;ZUMS.z=Z;ZUMS.yaw=w||0;rigP(ZUMS,dt,{})}}}
// Sicherheitskontrolle: Es piepst immer
function flKontr(){if(P.mode>1||abs(P.y-FLY-FU)>1.500||abs(P.x-FTMX)>6){P.fko=0;return}const s=sign(P.z-FTZ+32);if(P.fko&&s&&s!==P.fko&&abs(P.z-FTZ+32)<3){SFX.piepst();inc('fhpiep');P.fko=s;if(s<0){if(P.mode===1){P.fzo=now+14;toast('Halt! Auf dem Bauch ist Kontrolle verboten!',1);sag_(ZUMS,'STEHENBLEIBEN! Bitte!',2.300)}else{const n=S.fi|0;if(n&&!rk('handg')&&Math.random()<.5){S.fi=n-1;dirty=true;SFX.eat();toast('Ein Fisch kam nicht aus dem Röntgen zurück. Zumstein kaut.')}else toast(pick(['Es piepst. Es piepst immer.','Der Schnabel ist über 100 Milliliter. Durchgewinkt.','Bitte die Flossen ausziehen. Ah. Angewachsen.']))}}}else if(s)P.fko=s}

// ───────── Klapsen ─────────
function flSlap0(){const m=P.mode;if(m<62||m>66)return false;if(P.slapCd>0)return true;P.slapCd=.55;P.slaps++;if(avatar)avatar.u.slap=.3;SFX.swing();
 if(m===66){if(P.fg===0)flWeich(0);else if(P.fg===1)flWeich(1);return true}if(m===64){act('hupe',r2(P.x),r2(P.z));return true}
 if(m===62){let b=null,bd=2.800;for(const r of remotes.values())if(r.mode===62&&r.fl_){const d=hypot(r.fl_[1]-P.fx,r.fl_[2]-P.fz);if(d<bd){bd=d;b=r}}if(b){const l=hypot(b.x-P.x,b.z-P.z)||1;act('fhst',b.id,r2((b.x-P.x)/l),r2((b.z-P.z)/l));SFX.slap();gain(6);inc('fhschubs')}}return true}
function slapFl(){if(!obF()||P.mode>1)return false;
 if(flD(...FPHO,FLY+FU)<2.600){flFoto();return true}
 for(const o of FMO)if(now-o.fl>26&&vNah(o,2.800,2.600)){act('fhmo',o.i);inc('fhmoe');gain(8);kette('Möwe');if(S.fk===3)toast(flNN()+' von 3',1);return true}
 if(vNah(FFMO,2.500)){SFX.slap();SFX.moewe();P.safe=0;hitMe(sin(P.yaw+PI),cos(P.yaw+PI),13,'Frau Möwe');inc('fhfrau');return true}
 if(vNah(BEAT,2.300)){SFX.slap();sag_(BEAT,pick(['Das melde ich dem Schalter. Der bin ich.','Tätlicher Angriff auf Bodenpersonal! Und Sitzpersonal!','Danke, der Nächste.']),2.300);return true}
 if(hypot(ZUMS.x-P.x,ZUMS.z-P.z)<2.300&&abs(P.y-ZUMS.y)<2){SFX.slap();P.fzo=now+14;sag_(ZUMS,'Das ist zollpflichtig!',2.300);return true}
 if(APE.k===1&&F13.h<3&&vNah(F13,2.900)){act('fhk13',APE.n);return true}
 for(const o of FREI)if(now-o.fl>3&&vNah({x:o.X,y:o.y,z:o.Z},2.500)){const dx=o.X-P.x,dz=o.Z-P.z,d=hypot(dx,dz)||1;act('fhre',o.i,r2(dx/d),r2(dz/d));inc('fhreis');gain(4);kette('Reisender');return true}
 for(let i=0;i<2;i++)if(flD(...FHEB[i])<2.200){flWeich(i);return true}
 return flRaumSlap()}
const FHEB=[[FTMX-5.600,FTZ-37],[FTMX-5.600,FTZ-50]],FPHO=[FTMX-9.500,FTZ+13],FSCHA=[FTMX+8.300,FTZ-20],FBND=[FTMX+8,FTZ-25.500];
let fpT=0;const flFotoM={m:null};
function flFoto(){if(now<fpT)return;fpT=now+2.500;SFX.slap();if(avatar)avatar.u.slap=.24;setTimeout(()=>{SFX.blitz();phReq=null;const w=P.yaw;try{snap({hide:{visible:true},cam(){const s=scl();phCam.fov=40;phCam.updateProjectionMatrix();phCam.position.set(P.x+sin(w)*2.100,P.y+.95*s,P.z+cos(w)*2.100);phCam.lookAt(P.x,P.y+.72*s,P.z)}});if(flFotoM.m&&album[0]){const i=new Image();i.onload=()=>{const{x,k,tx}=flFotoM.m.userData;x.drawImage(i,0,0,k.width,k.height);tx.needsUpdate=true};i.src=album[0]}}catch(e){}
  const erst=!S.s.fhpass;inc('fhpass');if(erst)gain(25);toast(pick(['Augen zu. Flosse unscharf. Gültig bis 2071.','Ein Unfall in Farbe. Biometrisch einwandfrei.','Das Bild zeigt vor allem Klaps.']),1)},110)}

// ───────── Geschichte ─────────
const FKA=[
 {t:'Klaps Air',o:()=>[BEAT.x,BEAT.z],h:'Hinter der Chilbi führt eine Strasse durch den Fels. Es riecht nach Kerosin und Gipfeli. Beat Boarding steht im Flughafen oben am Schalter.'},
 {t:'Reisepass',k:'fhpass',n:1,o:()=>FPHO,a:['Willkommen bei Klaps Air. Ich bin Beat. Beat Boarding. Ich kann nichts dafür.','Wohin darf es gehen? Wir haben Rundflug. Und Rundflug. Der Rundflug ist heute sehr beliebt.','Ohne Pass geht nichts. Der Automat steht dort drüben. Er macht die Fotos immer im falschen Moment. Klaps ihn, dann macht er sie im richtigen falschen Moment.'],h:'Klaps den Fotoautomaten im Terminal, oben gegenüber der Rolltreppe.'},
 {t:'Handgepäck',k:'fhroll',n:1,o:()=>P.mode===66?FHEB[P.fg===0?0:1]:FBND,a:['Schönes Bild. Sie sehen darauf aus wie ein Unfall. Das ist biometrisch.','Jetzt noch das Gepäck. Haben Sie Gepäck? Nein? Dann sind Sie das Gepäck. Bitte hinlegen.'],h:'Leg dich neben Beat aufs Gepäckband. Klapse unterwegs die Weichen, bis du auf dem Rollfeld herauskommst.'},
 {t:'Frau Möwe hat das Sagen',k:'fhmoe',n:3,o:()=>flF()?[FFMO.x,FFMO.z]:[-300,806],a:['Sie waren draussen! Und in einem Stück! Das schaffen die Koffer selten.','Ein Problem gibt es noch. Der Tower gibt keine Starterlaubnis. Seit sechs Jahren.','Dort oben sitzt Frau Möwe. Sie sagt, wer nicht fliegen kann, soll es lassen.'],h:'Steig auf den Tower und klaps drei Möwen vom Funkgerät. Dann rede mit Frau Möwe.'},
 {t:'Erstflug',k:'fhrund',n:1,o:()=>flF()?[BEAT.x,BEAT.z]:FLGA,a:['Pommes. Jeden Tag eine Portion. Mit Mayonnaise. Dann dürft ihr in meinen Himmel.','Aber nur im Kreis.'],h:'Gate 1, am Ende des ersten Fingers. Einsteigen, anschnallen, Daumen drücken. Du hast keinen Daumen.'},
 {t:'Vielflieger',o:()=>FLGA,a:['Sie sind zurück! Das Flugzeug auch! Das hatten wir noch nie beides.','Schauen Sie. Die Anzeige. Sie blättert. Das hat sie seit sechs Jahren nicht gemacht.','T … O … K … Das ist entweder Tokio, oder sie ist kaputt.'],h:'Der Flughafen gehört dir. Die Anzeige sagt T, O, K. Die Fluglinie sucht noch jemanden, der das lesen kann.'}];
const flK=()=>FKA[S.fk|0]||FKA[0],flNN=()=>{const k=flK();return k.k?min(k.n,max(0,(S.s[k.k]||0)-(S.fb|0))):0},flF=()=>{const k=flK();return!!k.k&&flNN()>=k.n},flZiel=()=>flF()&&S.fk!==3?[BEAT.x,BEAT.z]:flK().o();
function flGo(n){S.fk=n;const k=FKA[n];S.fb=k.k?S.s[k.k]||0:0;dirty=true;toast(k.t,1);setTimeout(()=>{if(S.fk===n)toast(k.h)},1000)}
const flText=()=>{const k=flK(),n=S.fk|0;return['Flughafen'+(n&&n<5?', Kapitel '+n:'')+': '+k.t,flF()?n===3?'Geschafft. Jetzt verhandle mit Frau Möwe.':'Geschafft. Jetzt zurück zu Beat Boarding.':k.h+(k.n>1?' '+flNN()+' von '+k.n+'.':'')]};
function beatRede(){const n=S.fk|0;P.yaw=atan2(BEAT.x-P.x,BEAT.z-P.z);if(n===0||n!==3&&n<5&&flF()){gain([30,60,90,0,200][n]);if(n===4)SFX.blaett();rede('Beat Boarding',FKA[n+1].a,()=>{flGo(n+1);if(n===4){geld(40);inc('fhende');S.pts+=3;toast('40 Stäbli und drei Fähigkeitspunkte');confetti(P.x,P.y+2,P.z,80);ziehAn(25)}});return}
 rede('Beat Boarding',[n===1?'Der Automat steht drüben bei den Fenstern. Er beisst nicht. Er blitzt nur.':n===2?'Hinlegen, Schnabel nach vorn. Bei den Weichen klapsen, sonst landen Sie im Fundbüro. Dort ist es schön, aber still.':n===3?'Der Tower ist das hohe Ding mit den Möwen drauf.':n===4?'Gate 1. Es ist das einzige, das keine Zeichnung ist.':pick(['Rundflug? Oder lieber Rundflug?','Heute alles pünktlich. Es fliegt ja nichts.','Möchten Sie Meilen sammeln? Sie liegen überall auf der Piste.'])])}
function moeRede(){const n=S.fk|0;SFX.moewe();if(n===3&&flF()){gain(120);rede('Frau Möwe',FKA[4].a,()=>{flGo(4);S.pts+=1;SFX.up()});return}rede('Frau Möwe',[n===3?'Erst wenn meine Funker frei haben. Drei Stück. Mit Flosse, bitte.':n<3?'Haben Sie einen Termin? Nein? Schön. Ich auch nicht.':pick(['Die Pommes waren kalt. Ich habe sie trotzdem genommen.','Wer hat Ihnen das Fliegen erlaubt? Ah. Ich.','Der Himmel ist voll. Fragen Sie morgen.'])])}
const flSpr=l=>()=>{SFX.gate();toast(pick(l))};
function flBus(x,z,w){fade(()=>{P.x=x;P.z=z;P.y=gl(x,z,HS(x,z)+1);P.vx=P.vz=P.vy=0;P.mode=0;P.yaw=camYaw=w;camInit=false;P.okx=undefined;SFX.tuut()});inc('fhbus')}
function flCtx(){const m=P.mode;if(m>61&&m<67)return m===62?{t:'fhraus',f:()=>flRaus()}:m===63?{t:'fhstop',f:flStopp}:m===66?{t:'fhweich',f:()=>flWeich(P.fg===0?0:1)}:{t:'absp',f:flAbst};
 if(m>1)return undefined;if(P.z>700&&P.z<750&&hypot(P.x+176,P.z-732)<3.200)return{t:'fhbus',k:0,f:()=>flBus(-258,717,-PI/2)};if(!obF())return undefined;const o=FLY+FU;
 if(hypot(P.x+255,P.z-714)<3.200)return{t:'fhbus',k:1,f:()=>flBus(-174,729,PI/2)};
 if(flD(...FSCHA,o)<2.300)return{t:'fhbeat',f:beatRede};if(flD(...FBND,o)<1.900)return{t:'fhband',f:bandAuf};if(flD(...FPHO,o)<2.200)return now<fpT?null:{t:'fhfoto',f:flFoto};
 if(flD(-349.500,660,o)<4||flPh()==='board'&&hypot(P.x-FLGA[0],P.z-FLGA[1])<9){const q=flPh();if(q!=='flug')return{t:'fhein',f:flEin};return{t:'fhgate',f:flSpr(['Der Rundflug ist gerade unterwegs. Er kommt zurück. Meistens.'])}}
 if(S.s.fhrund&&flD(-349.500,700,o)<4.500)return{t:'feein',f:feWahl};if(flD(-349.500,700,o)<4)return{t:'fhgate',k:2,f:flSpr(['Gate 2 öffnet nach dem ersten Rundflug. Wer nicht übt, darf nicht weit.'])};
 if(flD(-303.300,740,o)<3||flD(-346,740,o)<3)return{t:'fhgate',k:3,f:flSpr(['Gate 3 ist aufgemalt. Sehr schön aufgemalt.'])};
 if(flD(FFMO.x,FFMO.z,FLY+20)<2.900)return{t:'fhmoew',f:moeRede};
 if(flD(...FWI)<2.600)return FK2.own&&FK2.own!==NET.me?null:{t:'fhkell',f:()=>{act('fhkw');P.mode=63;P.vx=P.vz=0;camYaw=atan2(FK2.x-P.x,FK2.z-P.z);SFX.gate();if((S.s.fhkell|0)<3)toast('Wink das Flugzeug auf die gelbe Linie bei Gate 2. Steuern winkt, E heisst Stopp.');inc('fhkell')}};
 if(flD(...FZH)<3)return{t:'fhzug',f:()=>{P.mode=64;P.fv=0;P.fn=0;P.x=FZH[0]-3;P.z=FZH[1]+3;P.yaw=PI;P.vx=P.vz=0;SFX.brumm();if((S.s.fhfahr|0)<2)toast('Fahr Koffer an, jeder wird ein Anhänger. Ablieferung bei der Fracht.');inc('fhfahr')}};
 for(const[id,q]of FZU)if(id!==NET.me)for(let i=0;i<q.a.length;i++)if(hypot(q.a[i].px-P.x,q.a[i].pz-P.z)<2)return{t:'fhauf',f:()=>{P.mode=65;P.mf=[id,i];inc('fhmit')}};
 if(hypot(P.x+262,P.z-820)<4)return{t:'fhheli',f:flSpr(['Rega hier. Wir holen nur Verletzte. Und Fondue.','Der Heli steht auf dem Schiff. Wer ihn holt, darf hier landen.'])};
 return flRaumCtx(o)}
function flModes(dt,mv,wx,wz){const m=P.mode;if(m===62)flReise(dt,mv);else if(m===63)flWink(dt,mv,wx,wz);else if(m===64)flFahr(dt,mv,wx,wz);else if(m===65)flMit(dt);else flGep(dt)}

// ───────── Ereignisse im Netz ─────────
const evFl=onEvent;onEvent=(e,by)=>{const[k,a,b,c]=e,my=by===NET.me;
 if(k==='fhbo'){if(flPh()!=='gate')return;const t=num(a,ck()-30,ck()+5,ck());FLU.t0=t;FLU.m=0;if(play&&(obF()||my)){SFX.gong();toast('Rundflug: Boarding an Gate 1. Abflug in '+FLB+' Sekunden.',1)}}
 else if(k==='fhst'){if(a===NET.me&&P.mode===62){SFX.squawk();SFX.slap();flRaus([num(b,-1,1),num(c,-1,1)]);toast('Du wurdest von Bord geklapst!',1)}else{const r=remotes.get(a);if(r)sfxAt('slap',r.x,r.z)}}
 else if(k==='fhwe'){const i=num(a,0,1)|0;FWE[i]=num(b,0,1)|0;sfxAt('klick',...FHEB[i],60);sfxAt('stone',...FHEB[i],60);if(my)toast(i?FWE[1]?'Weiche: Fundbüro':'Weiche: Rollfeld':FWE[0]?'Weiche: Gepäckausgabe':'Weiche: geradeaus',1)}
 else if(k==='fhmo'){const o=FMO[num(a,0,2)|0];if(now-o.fl<26)return;o.fl=now;sfxAt('slap',o.x,o.z);sfxAt('moewe',o.x,o.z,90);puff(o.x,o.y+.8,o.z,14,3,3)}
 else if(k==='fhre'){const o=FREI[num(a,0,FREI.length-1)|0];if(now-o.fl<3)return;o.fl=now;o.dx=num(b,-1,1);o.dz=num(c,-1,1);sfxAt('slap',o.X,o.Z);sfxAt('squawk',o.X,o.Z);puff(o.X,o.y+.7,o.Z,10,3,3);sag_({x:o.X,y:o.y,z:o.Z},pick(FSPK),2.200)}
 else if(k==='fhk13'){if(a!==F13.n||F13.h>2||F13.y<0)return;F13.h++;F13.fl=now;sfxAt('slap',F13.x,F13.z);puff(F13.x,F13.y+.6,F13.z,14,3,3);if(F13.h>2){sfxAt('fanfare',F13.x,F13.z);puff(F13.x,F13.y+.6,F13.z,40,5,5);if(my){inc('fh13');geld(10);gain(30);toast('Aufgeklapst! Inhalt: noch ein Koffer. Und 10 Stäbli.',1)}}else if(my)toast(F13.h+' von 3',1)}
 else if(k==='fhgl'){FGLS.t=now;FGLS.dx=num(a,-1,1);FGLS.dz=num(b,-1,1);sfxAt('crash',FGLS.x,FGLS.z,90);puff(FGLS.x,FLY+1.500,FGLS.z,40,6,6);if(my)toast('Der Glacestand war im Weg. Jetzt ist er im Weg UND flach.',1)}
 else if(k==='fhkw'){if(!FK2.own||FK2.own===by)FK2.own=by;FK2.t=now}
 else if(k==='fhkf'){if(FK2.own===by)FK2.own=null}
 else evFl(e,by)};

// ───────── Abgleich, Aussehen, Karte, Takt ─────────
const flPack=()=>{const a=FLU.t0&&ck()-FLU.t0<FLB+FLT.T;return a||P.mode>61&&P.mode<67?[a?r2(FLU.t0):0,r2(P.fx||0),r2(P.fz||0),P.mode===64?P.fn|0:0,...(P.mode===63?[r2(FK2.x),r2(FK2.z),r2(FK2.yaw%TAU)]:[])]:null};
function flSync(dt){const c=ck();for(const r of remotes.values()){const p=peersL().find(p=>p.peer===r.id),a=p&&p.presence.fl;r.fl_=Array.isArray(a)?[num(a[0],0,1e11),num(a[1],-13,13),num(a[2],-9,7),num(a[3],0,14)|0]:null;if(!r.fl_)continue;const t=r.fl_[0];if(t>0&&t<=c+5&&c-t<FLB+FLT.T&&(!FLU.t0||c-FLU.t0>FLB+FLT.T||t<FLU.t0-.5))FLU.t0=t;
  if(r.mode===62&&r.o&&flPh()!=='gate'){const q=flWelt(r.fl_[1],r.fl_[2]);r.x=q.x;r.y=q.y;r.z=q.z;r.o.position.copy(q);r.lb.position.set(q.x,q.y+SCALE[r.o.u.st]*1.35+.55,q.z)}
  if(r.mode===64)flZug(r.id,r.x,r.y,r.z,r.yaw,r.fl_[3],dt);
  if(r.mode===63&&a.length>6&&FK2.own!==NET.me){FK2.own=r.id;FK2.t=now;const k=1-exp(-dt*8);FK2.x=lerp(FK2.x,num(a[4],-560,-200),k);FK2.z=lerp(FK2.z,num(a[5],520,880),k);FK2.yaw+=adiff(num(a[6],-9,9),FK2.yaw)*k}}
 if(FK2.own&&FK2.own!==NET.me&&now-FK2.t>3)FK2.own=null;if(FK2.own===NET.me&&P.mode!==63)FK2.own=null;for(const[id,q]of FZU)if(now-q.t>.5)flZugWeg(id)}
const FSKE=merge([[cyl(.05,.05,.8,8),'#eafcff',M4(0,.6,-.02)],[sph(12,9),'#eafcff',M4(0,1.140,0,0,0,0,.2,.18,.2)],[new T.ConeGeometry(.07,.24,8),'#eafcff',M4(0,1.080,.28,PI/2)],...[-1,1].flatMap(s=>[[sph(8,6),'#0b1a33',M4(s*.09,1.170,.15,0,0,0,.06)],[LIMB([[s*.08,.86,0],[s*.32,.72,0],[s*.42,.45,.05]],[.035,.03,.02],6),'#eafcff'],[LIMB([[s*.05,.22,0],[s*.16,.12,.02],[s*.16,.04,.16]],[.035,.03,.02],6),'#eafcff']]),...[0,1,2,3].map(i=>[new T.TorusGeometry(.25-abs(i-1.500)*.035,.022,6,18),'#eafcff',M4(0,.42+i*.12,0,PI/2)]),...[0,1].map(i=>[LOFT([[-.16,.02,.12,0],[-.08,.03,.04,0],[.04,.05,.1,0],[.13,.02,.03,0]],8),hdr(.5,2.400,1),M4(.05-i*.12,.4+i*.16,.05,0,PI/2+i,0)])]);SHARED.add(FSKE);
const FTUH=merge([[LOFT([[-1.200,1.500,.05,-.1],[-.4,1.800,.06,.12],[.4,1.800,.06,.12],[1.200,1.500,.05,-.1]],12,4),p=>floor((p.z+3)*2.500)%2?'#fff':'#1f8fd6',M4(0,2.350,0)],...[-1,1].flatMap(a=>[-1,1].map(b=>[LIMB([[a*.3,1,0],[a*.8,2.250,b*1]],[.014,.014],5),'#fff6ea']))]);SHARED.add(FTUH);
function flPose(o,r,s,ich){const u=o.u,m=r.mode,an=(k,on,g,f,mt=SHINY)=>{if(on&&!u[k]){u[k]=mesh(g,mt);o.add(u[k])}if(u[k]){u[k].visible=!!on;on&&f&&f(u[k])}};
 an('ftu',m===64,FTUG,e=>{e.scale.setScalar(1/s);e.position.set(0,0,0)});if(m===64){u.tilt.position.y=.62+.72/s;u.fsi=1}else if(u.fsi){u.fsi=0;u.tilt.position.y=.62}
 an('fke',m===63,FKEL,e=>{e.position.y=.25*sin(now*7);e.rotation.z=.3*sin(now*3.500)});an('ftc',ich?P.bat&&P.bah>now:r.mode===4&&r.y>20&&r.spv<-1&&r.spv>-9,FTUH);
 if(m===66){u.tilt.rotation.x=PI/2-.05-(r.pitch||0);u.tilt.position.y=.42;u.b.rotation.y=r.roll||0;u.fli=1}else if(u.fli){u.fli=0;u.tilt.position.y=.62}
 const x=flXr({x:r.x,z:r.z,mode:m});if(x&&!u.fsk){u.fsk=mesh(FSKE,GLOW,false);u.fsk.position.y=-.62;u.tilt.add(u.fsk)}if(u.fsk&&u.fsk.visible!==x||x&&u.b.visible){u.fsk.visible=x;u.b.visible=!x}}
function flMap(){const k=document.createElement('canvas');k.width=k.height=208;const x=k.getContext('2d'),d=x.createImageData(208,208),re=(X,Z,a,b,c,e)=>X>a&&X<c&&Z>b&&Z<e;for(let j=0;j<208;j++)for(let i=0;i<208;i++){const X=-378+(i/208-.5)*360,Z=700+(j/208-.5)*360,h=HS(X,Z);let c=h<-.1?[18,64,107]:h<10.500?[150,140,122]:h>14?[142,134,130]:[128,160,90];if(h>11&&h<13){if(re(X,Z,-396,628,-236,776)||re(X,Z,-376,592,-268,630)||re(X,Z,-418,766,-376,812)||re(X,Z,-312,770,-246,836))c=[176,176,172];if(re(X,Z,-430,560,-418,836)||re(X,Z,-464,560,-418,572)||re(X,Z,-464,824,-418,836))c=[112,112,118];if(re(X,Z,-479,553,-449,844))c=abs(X+464)<1.200?[240,240,240]:[74,74,82];if(re(X,Z,-268,723,-190,731)||re(X,Z,-268,650,-256,776))c=[232,222,208]}d.data.set([...c,255],(j*208+i)*4)}x.putImageData(d,0,0);const R=(a,b,w,h,f)=>{x.fillStyle=f;x.fillRect(((a+378)/360+.5)*208,((b-700)/360+.5)*208,w/360*208,h/360*208)};R(-304,635,24,130,'#d8322f');for(const z of[655,695,735])R(-348,z,44,9,'#e8644f');R(-307,799,14,14,'#1d2a52');R(-375,557,46,34,'#1d2a52');R(-307,579,30,14,'#8a6238');return k}
function flPunkte(dot){const o=FLU.o;if(inFl(o.x,o.z))dot(o.x,o.z,'#fff',6,'#d8322f');dot(FK2.x,FK2.z,'#c7cedd',4,'#1d2a52');if(APE.k===1&&F13.h<3)dot(F13.x,F13.z,'#d6197a',6+sin(now*8),'#fff');const z=flZiel();dot(z[0],z[1],'#ffc22e',6+sin(now*5),'#fff')}
function flugTick(dt){const c=cam.position,oben=!inU(c.x,c.y,c.z)&&!inV(c.x,c.y,c.z)&&c.y>-9,f=hypot(max(0,abs(c.x+378)-120),max(0,abs(c.z-700)-150));FLt.visible=oben&&f<520;const nah=FLk.visible=oben&&f<150;
 flSync(dt);const u=FLU.t0?ck()-FLU.t0-FLB:-1,o=flSetz(u),ph=flPh();FJ1.visible=oben&&hypot(c.x-o.x,c.z-o.z)<640;for(const m of FJ1.f)m.rotation.z+=dt*(ph==='gate'?.6:9+o.v*.6);if(ph==='gate'&&FLU.t0&&u>FLT.T)FLU.t0=0;
 // Moni spricht
 if(play&&ph==='flug'&&P.mode===62){const i=FMOT.findIndex((t,j)=>u>=t&&u<t+3&&!(FLU.m>>j&1));if(i>=0){FLU.m|=1<<i;SFX.gong();toast('«'+FMONI[i]+'»')}}
 if(ph==='flug'&&now>(FLU.dr||0)){FLU.dr=now+1.600;if(u<FLT.S+14||u>FLT.L-8||hypot(P.x-o.x,P.z-o.z)<120)sfxAt('turbine',o.x,o.z,240,u>FLT.S&&u<FLT.S+12?1.400:.6)}
 // Triebwerk und Rollen: Wer dahinter steht, fliegt auch
 if(play&&ph==='flug'&&o.g!==1&&(P.mode<3||P.mode===4)&&!(P.safe>now)&&abs(P.y-FLY)<5){const dx=P.x-o.x,dz=P.z-o.z,s=sin(o.yaw),k=cos(o.yaw),a=dx*k-dz*s,b=dx*s+dz*k;if(b>-10&&b<13&&abs(a)<2.300&&P.y<FLY+3&&o.v>2){hitMe(k*sign(a||1),-s*sign(a||1),13,'KA 1');inc('fhueber')}else if(u>FLT.S-1&&u<FLT.S+6&&b<-9&&b>-38&&abs(a)<9){hitMe(-s,-k,19,'Triebwerk');P.vy=10;inc('fhblas');toast('Du bist auch gestartet.',1)}}
 if(ph==='flug'&&u>FLT.S-1&&u<FLT.S+6&&nah){puff(o.x-sin(o.yaw)*12,FLY+1,o.z-cos(o.yaw)*12,2,5,2)}
 // Badetuch und Vielflieger: langsamer sinken
 if(play&&P.mode===4&&P.vy<0){const v=rk('vielf');if(P.bat&&I.jump&&P.vy<-3){P.bah=now+.2;P.vy=lerp(P.vy,-4.200+v*.6,1-exp(-dt*9));const k=dt*7;P.vx=lerp(P.vx,(sin(camYaw)*I.y-cos(camYaw)*I.x)*13,k*.3);P.vz=lerp(P.vz,(cos(camYaw)*I.y+sin(camYaw)*I.x)*13,k*.3);P.launch=false;P.pitch=lerp(P.pitch,0,k)}else if(v&&P.airT>.6)P.vy+=dt*17*(.13+.09*v)}
 if(play&&P.bat&&P.mode!==4){if(P.fhu)flRund();P.bat=0;P.fhu=0}
 // Ausserhalb der Welt abgesprungen: Eine Möwe bringt einen zurück
 if(play&&(P.bat||P.fhr)&&P.mode===4&&P.y<16&&inL(P.x,P.z)&&!inWorld(P.x,P.z)&&!P.fhr){P.fhr=1;SFX.moewe();fade(()=>{P.x=-258;P.z=706;P.y=FLY;P.mode=0;P.vx=P.vz=P.vy=P.pitch=P.roll=0;P.okx=undefined;camInit=false;P.fhr=0;toast('Eine Möwe hat dich aus dem Meer gefischt. Sie will Pommes.',1)})}
 if(!oben||f>420&&!obF()){for(const o of FREI)o.y=-99;F13.y=-99;if(avatar)flPose(avatar,play?P:{mode:0,x:0,z:0},scl(),1);for(const r of remotes.values())if(r.o)flPose(r.o,r,SCALE[r.o.u.st]);return}
 flEreig(dt);if(P.mode===64&&play)flZug(NET.me,P.x,P.y,P.z,P.yaw,P.fn|0,dt);
 {const q=FK2,al=APE.k===3&&!q.own?ck()*1.100:0;FJ2.position.set(q.x+sin(al)*(al?5:0),FLY,q.z+cos(al)*(al?5:0));FJ2.rotation.y=q.yaw+(al?al+PI/2:0);for(const m of FJ2.f)m.rotation.z+=dt*(q.own||al?14:.8);const g=now-FGLS.t,k=g<30&&g>=0?1-exp(-g*4):0;FGLM.position.set(FGLS.x+FGLS.dx*7*k,FLY+(g<1?sin(g*PI)*3:0),FGLS.z+FGLS.dz*7*k);FGLM.rotation.set(0,atan2(FGLS.dx,FGLS.dz)+(k?0:1),0);FGLM.scale.y=k>.9?.35:1}
 if(nah){flBand();flLeute(dt);flTiere(dt);flRaumTick(dt)}
 if(avatar)flPose(avatar,play?P:{mode:0,x:0,z:0},scl(),1);for(const r of remotes.values())if(r.o){r.spv=lerp(r.spv||0,(r.y-(r.fy_??r.y))/max(dt,.004),min(1,dt*4));r.fy_=r.y;flPose(r.o,r,SCALE[r.o.u.st])}
 if(!play||!obF())return;flKontr();
 if(P.mode<2&&abs(P.x-FTMX-5)<1.500&&P.z>FTZ-6&&P.z<FTZ+8&&P.y<FLY+FU-.1&&P.y>FLY+.1)P.z+=dt*1.600;                    // Rolltreppe
 if(!S.s.fhda&&P.x<-215){inc('fhda');gain(40);toast('Flughafen Klapswil',1);setTimeout(()=>{if(!(S.fk|0))toast('Beat Boarding steht oben am Schalter. Rolltreppe nehmen.')},1300)}}
kRnd=kFlug;
const DISC_F=['fhda','fhpass','fhroll','fhausg','fhbuero','fhmoe','fhrund','fhfluegel','fhsprung','fhblas','fhzug','fheinw','fhglace','fh13','fhsanta','fhschaum','fhzum','fhende'].map(k=>()=>S.s[k]);
