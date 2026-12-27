// ═════════ Der Klapsträger: fliegende Basis der Abklatscher. Helden, Entenjets, Greifarm, Ereignisse, Thunos ═════════
// Modi: 54 am Greifarm, 55 im Entenjet
Object.assign(SK,{
 schub:{b:12,n:'Dosen\u00adschub',m:3,g:'M9 3h6v10l-3 3-3-3zM9 7h6M10 18l-1 3M14 18l1 3M12 18v4'},
 deck:{b:12,n:'Deckel\u00adwurf',m:3,r:'schub',g:'M12 12m-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M1 5l3 2M1 19l3-2'},
 wut:{b:12,n:'Klaps\u00adwut',m:3,r:'deck',g:'M12 21c-6 0-9-4-9-8 0-3 2-5 3-8 2 1 3 2 3 4 1-3 3-5 5-7 0 4 7 6 7 12 0 4-3 7-9 7zM9 14h.1M15 14h.1M10 17h4'},
 held:{b:12,n:'Helden\u00adlandung',m:3,r:'wut',g:'M12 2v9M8 7l4 4 4-4M3 15h18M6 18h12M9 21h6'},
 team:{b:12,n:'Alle Mann',m:3,r:'held',g:'M12 3l2.500 5 5.500.800-4 3.900 1 5.500-5-2.600-5 2.600 1-5.500-4-3.900 5.500-.800zM3 21h18'}});
BR.push('Helden');ORTZ.traeger='M3 11h18l-3 5H7zM10 11V7h5v4M5 19c1-2 3-2 4 0M15 19c1-2 3-2 4 0';
{const s=k=>S.s[k]||0,q={schub:()=>s('vjet'),deck:()=>s('vzie'),wut:()=>s('vhugo'),held:()=>s('vabw'),team:()=>s('vboss')};for(const k in q){SK[k].o='traeger';SK[k].q=q[k]}}
Object.assign(LBT,{vgreif:'Greifarm',vjet:'In den Entenjet',vaus:'Abspringen',vruder:'Steuer herumreissen',vselb:'Selbstzerstörung',vklo:'Teppichklopfer heben',vab:'Abwerfen',vdoe:'Kebab klauen',vthu:'Thunos stellen',vhug:'Hugo beruhigen'});
Object.assign(SFX,{
 ente:()=>{tone(620,1150,.07,.3,'square',0,.004);tone(1150,520,.13,.26,'square',.07,.004)},
 schnipp:()=>{hiss(2600,.05,.6,3);tone(1800,300,.05,.4,'square',0,.001);tone(90,30,1.200,.5,'sine',.05,.01)},
 deckel:()=>{for(const f of[523,1310,2090])tone(f,f*.98,.5,.13,'triangle',0,.002);hiss(5000,.04,.2,2)},
 donner:()=>{hiss(180,1.400,.9,.6);tone(70,28,1.200,.5,'sawtooth',0,.005);hiss(4200,.08,.5,1)},
 ansage:()=>{for(const[f,a]of[[660,0],[550,.22],[440,.44]])tone(f,f,.24,.16,'sine',a,.01)}});
// Kostüm: Umhang, Maske, Deckel auf dem Rücken
SHARED.add(WEAR[23]=merge([[LOFT([[0,.62,.05,0],[.3,.74,.06,-.03],[.7,.92,.07,-.09]],14).rotateX(PI/2),'#e2263f',M4(0,.98,-.36,.10)],[new T.TorusGeometry(.33,.045,8,26),'#ffd23d',M4(0,.93,-.02,PI/2)],...[-1,1].flatMap(s=>[[RBX(.18,.11,.04),'#2350c8',M4(s*.105,1.170,.255,0,s*.3)],[SPH,'#fff',M4(s*.105,1.170,.283,0,0,0,.05,.035,.02)],[SPH,'#0a0d1c',M4(s*.1,1.170,.3,0,0,0,.022)]]),[cyl(.3,.33,.06,26),'#c9d1dc',M4(0,.68,-.5,PI/2+.1)],[cyl(.2,.2,.065,24),'#e2263f',M4(0,.68,-.505,PI/2+.1)],[sph(12,8),'#1a1d2e',M4(0,.68,-.57,0,0,0,.06)]]));

// ───────── Bau ─────────
const VG=new T.Group();scene.add(VG);
// Oberflächen: vernietete Platten, Riffelblech, Pfützen, Kacheln, Gitterrost, Holz, abgeblätterte Farbe. fest=1: nach Weltort, sonst nach Bauteil
const VTEX_=`
vec4 platte(vec2 u,vec2 g){u/=g;u.x+=.5*mod(floor(u.y),2.);vec2 c=floor(u),f=fract(u),m=f*g,e=min(f,1.-f)*g;float rx=length(vec2(e.x-.14,(abs(fract(m.y*1.6)-.5))*.62)),ry=length(vec2(e.y-.14,(abs(fract(m.x*1.6)-.5))*.62));return vec4(min(e.x,e.y),h21(c+3.),smoothstep(.055,.025,min(rx,ry)),h21(c+11.));}
float riffel(vec2 w){float a=mod(floor(w.x)+floor(w.y),2.);vec2 f=fract(w)-.5;if(a>.5)f.x=-f.x;vec2 k=vec2(f.x+f.y,f.y-f.x)*.707;return smoothstep(1.,.55,length(k*vec2(2.2,6.5)));}
vec3 bump(vec3 n,float h){vec3 a=dFdx(-vViewPosition),b=dFdy(-vViewPosition),r1=cross(b,n),r2=cross(n,a);float d=dot(a,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*n-g);}`;
const VTEXC=fest=>`vec3 lp_=${fest?`vWP-vec3(${VX}.,${VY}.,${VZ}.)`:'vLP'},c0_=diffuseColor.rgb,no_=${fest?'vWN':'normalize(cross(dFdx(vLP),dFdy(vLP)))'};float hh_=0.,rr_=.7,nass_=0.,glut_=0.,dd_=length(vViewPosition),fein=smoothstep(34.,7.,dd_),mitt=smoothstep(120.,30.,dd_);
if(max(c0_.r,max(c0_.g,c0_.b))<1.01){vec3 a_=abs(no_);vec2 uv_=a_.y>.6?lp_.xz:a_.x>a_.z?lp_.zy:lp_.xy;float gr_=c0_.g/max(c0_.r,.001),fl_=fbm(uv_*.45+3.);
 bool metall=c0_.b>=c0_.r*.8,holz=!metall&&gr_>.3&&gr_<.58&&c0_.r<.7;
 ${fest?`if(no_.y>.9&&abs(lp_.y)<.1){
  vec4 P=platte(lp_.xz,vec2(3.,4.2));vec3 st=vec3(.105,.125,.19)*(.72+.62*P.y);st=mix(st,vec3(.17,.13,.13),step(.86,P.w)*.7);
  float ri=riffel(lp_.xz*4.4)*fein;st*=1.+.5*ri;hh_=ri*.018;st*=mix(.32,1.,mix(1.,smoothstep(.015,.06,P.x),mitt));hh_+=smoothstep(0.,.05,P.x)*.02+P.z*.03;st=mix(st,vec3(.36,.38,.44),P.z*fein*.8);
  float ro=smoothstep(.56,.75,fbm(lp_.xz*.8+20.))*smoothstep(.45,.0,P.x);st=mix(st,vec3(.33,.13,.05),ro*.75*mitt);
  float sp=0.;for(int i=0;i<3;i++){float k=length(lp_.xz-vec2(-9.,24.+10.*float(i)));sp+=smoothstep(3.2,.4,k+fbm(lp_.xz*1.4)*1.6);}st*=1.-.62*min(sp,1.);
  float gum=smoothstep(.17,.09,abs(abs(lp_.x-.7*sin(lp_.z*.11))-1.25))*smoothstep(.35,.6,fbm(vec2(lp_.x*3.,lp_.z*.25)));st*=1.-.6*gum*step(-14.,lp_.z);
  nass_=smoothstep(.60,.66,fbm(lp_.xz*.19+41.));st*=1.-.5*nass_;hh_*=1.-nass_;rr_=mix(.62+.2*fl_,.05,nass_);
  if(lp_.y>.02){float ab=smoothstep(.55,.60,fbm(lp_.xz*2.1+9.)+.12*(1.-ri)-.06);c0_=mix(c0_*(.8+.3*fl_),st,ab*mitt);hh_*=.6;nass_*=ab;rr_=.6;}else c0_=st;
 }else if(no_.y>.9&&lp_.y<-7.7&&lp_.y>-8.2&&metall){
  vec2 u=lp_.xz;if(lp_.z>10.&&lp_.z<30.){vec2 g=u*(lp_.x<0.?1.7:1.1),f=fract(g),c=floor(g);float k=mod(c.x+c.y,2.),fu=smoothstep(.02,.055,min(min(f.x,1.-f.x),min(f.y,1.-f.y)));c0_=lp_.x<0.?mix(vec3(.42,.62,.60),vec3(.62,.78,.76),h21(c)):mix(vec3(.46,.05,.05),vec3(.80,.68,.50),k);c0_*=mix(.35,1.,mix(1.,fu,mitt))*(.8+.35*fl_);hh_=fu*.012;rr_=.2+.3*fl_;float so=smoothstep(.70,.74,vn(u*.8+5.));c0_=mix(c0_,lp_.x<0.?vec3(.16,.62,.22):vec3(.40,.09,.02),so*.8);}
  else{vec4 P=platte(u,vec2(4.,4.));c0_=mix(vec3(.17,.20,.27),vec3(.23,.24,.29),P.y)*(.7+.6*fl_);float fu=smoothstep(.0,.05,P.x);c0_*=mix(.45,1.,mix(1.,fu,mitt));hh_=fu*.012;
   float r=length(u-vec2(0.,-14.)),li=smoothstep(.13,.09,abs(r-6.5))+smoothstep(.13,.09,abs(u.x))*step(r,6.5)+smoothstep(.13,.09,abs(r-1.8));c0_=mix(c0_,vec3(.85,.42,.06),min(li,1.)*step(.42,fbm(u*2.+3.))*.9);
   vec2 l=abs(u-vec2(10.5,-2.));float m=max(l.x,l.y);if(m<3.1)c0_=mix(vec3(.80,.50,.04),vec3(.03),step(.5,fract((u.x+u.y)*.7)))*(.75+.3*fl_);if(lp_.z>30.)c0_=mix(c0_,mix(vec3(.80,.50,.04),vec3(.03),step(.5,fract((u.x+u.y)*.5))),step(35.6,lp_.z)*step(lp_.z,36.2));rr_=.28+.5*fl_;}
 }else if(no_.y>.9&&lp_.y<-16.4){
  vec2 g=lp_.xz*vec2(3.4,1.7),f=abs(fract(g)-.5);float st=max(smoothstep(.36,.43,f.x),smoothstep(.41,.46,f.y)),lauf=smoothstep(2.6,2.4,abs(lp_.x-2.));vec4 P=platte(lp_.xz,vec2(2.5,2.5));float ri=riffel(lp_.xz*4.2)*fein;vec3 bl=vec3(.20,.21,.27)*(.7+.5*P.y)*(1.+.4*ri)*mix(.4,1.,smoothstep(0.,.05,P.x));
  vec3 rost=mix(vec3(.015,.012,.02),vec3(.27,.26,.30),mix(.45,st,mitt));glut_=(1.-lauf)*(1.-mix(.6,st,mitt))*(.55+.45*sin(t*1.3+lp_.z*.3+fbm(lp_.xz*.5+t*.2)*6.));c0_=mix(rost,bl,lauf)*(.75+.5*fl_);c0_=mix(c0_,vec3(.80,.50,.04),smoothstep(.10,.06,abs(abs(lp_.x-2.)-2.35))*step(.35,fract(lp_.z*.8)));hh_=mix(st*.03,ri*.018,lauf);rr_=.4;
 }else `:''}if(metall){
  float gross=${fest?'lp_.y<-8.95||abs(lp_.x)>16.9?1.:0.':'0.'};vec4 P=platte(uv_${fest?'+vec2(0.,.35)':'*1.6'},mix(vec2(2.6,1.75),vec2(5.5,2.3),gross));float fu=smoothstep(.0,.045,P.x);c0_*=(.84+.34*P.y)*mix(.42,1.,mix(1.,fu,mitt));c0_=mix(c0_,c0_*1.35+.01,P.z*fein*.6);hh_=(fu*.018+P.z*.03)*mitt;
  float la=fbm(vec2((uv_.x+uv_.y*.02)*2.4,uv_.y*.16));if(a_.y<.4)c0_=mix(c0_,vec3(.25,.12,.07),smoothstep(.54,.82,la)*(gross>.5?.6:.28)*mitt);c0_*=.82+.36*fl_;c0_*=1.+.10*fein*(vn(uv_*vec2(70.,5.))-.5);rr_=.35+.4*fl_;
  ${fest?`if(a_.x>.9&&abs(lp_.x)<16.6&&lp_.y<-.9&&lp_.y>-8.&&c0_.r>.1){float s=lp_.y+8.;c0_=mix(c0_,(lp_.z<10.?vec3(.62,.10,.08):lp_.x<0.?vec3(.05,.36,.30):vec3(.70,.36,.05))*(.8+.35*fl_),(smoothstep(1.50,1.52,s)*smoothstep(2.02,2.,s)+smoothstep(2.18,2.2,s)*smoothstep(2.32,2.3,s))*step(fbm(uv_*2.3),.62));if(s<.5)c0_*=mix(.35,1.,smoothstep(0.,.5,s));}
  if(lp_.y<-9.2&&lp_.y>-16.5&&a_.y<.3&&lp_.z<10.){float s=lp_.y+16.5;if(s<1.1&&s>.15)c0_=mix(vec3(.80,.50,.04),vec3(.03),step(.5,fract((uv_.x+s)*.6)))*(.6+.5*fl_)*step(fbm(uv_*1.9),.66)+c0_*.3;}`:''}
 }else if(holz){float br=uv_.y*3.2,id=floor(br),f=fract(br),ma=fbm(vec2(uv_.x*1.1+id*7.,uv_.y*13.));c0_*=(.62+.75*ma)*(.82+.3*h21(vec2(id,2.)))*mix(1.,mix(.4,1.,smoothstep(0.,.08,f)),mitt);hh_=(smoothstep(0.,.08,f)*.012+ma*.012)*fein;rr_=.8;}
 else{float ab=smoothstep(.60,.65,fbm(uv_*2.6+17.));c0_*=.86+.28*fl_;c0_=mix(c0_,vec3(.20,.21,.26),ab*.8*mitt);hh_=(1.-ab)*.012*fein;c0_*=1.+.12*fein*(vn(uv_*40.)-.5);rr_=mix(.38,.7,ab);}
}
diffuseColor.rgb=c0_;`;
const vtMat=(fest,key,o={},emis='')=>patch(new T.MeshStandardMaterial({vertexColors:true,...o}),key,{pars:VTEX_,color:VTEXC(fest),rough:'roughnessFactor=rr_;',normal:'normal=bump(normal,hh_*fein);',emis});
const VMAT=vtMat(1,'traeger2',{},`totalEmissiveRadiance+=diffuseColor.rgb*(vWP.y<${VY-1}.2&&abs(vWP.x-(${VX}.))<16.8?vec3(.62,.47,.33):vec3(.10,.08,.08));totalEmissiveRadiance+=vec3(1.5,.42,.06)*glut_*.8+vec3(.55,.34,.40)*nass_*(.03+.75*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.));`),VMOV=vtMat(0,'traegerb',{},`totalEmissiveRadiance+=diffuseColor.rgb*vec3(.17,.145,.14);`);
const vW=(x,z)=>[VX+x,VZ+z],ROTO=[[29,28],[-29,28],[29,-28],[-29,-28]],VKLO=[9,-15],VRUD=[12.500,-12.200],VSEL=[15.600,-3],VCHU=[-12,-6,0,6,12].map(x=>[x,38.500]),VPAD=[[-9,24],[-9,34],[-9,44]],VDOE=[8.500,21];
const kRv=kRnd;kRnd=.05;
bau(()=>{
 const D_='#59637f',W='#8d97b3',W2='#6d7898',R_='#e2263f',O=(x,y,z,w,h,d,c,s=1,r=0)=>kBox(x,y,z,w,h,d,c,s,r);kFrame(VX,VY,VZ,0);
 // Deck mit Öffnung, Kante mit Lücken
 O(0,-1,-45,36,1,10,D_);for(const s of[-1,1])O(s*11,-1,-31,14,1,18,D_);O(0,-1,14,36,1,72,D_);
 for(let i=0;i<12;i++)O(0,.0,-14+i*5.400,.5,.03,2.600,'#f4f6ff',0);for(let i=0;i<11;i++)for(const s of[-1,1])if(i%3!==1)O(s*17.700,0,-45+i*9,.35,.55,6,i%2?'#ffd23d':R_);
 for(const s of[-1,1]){O(s*4.200,0,-31,.35,.9,18,'#ffd23d');}O(0,0,-22-.0,8.700,.9,.35,'#ffd23d');
 for(const[x,z]of VPAD){for(let i=0;i<20;i++){const a=i/20*TAU;O(x+cos(a)*3.300,0,z+sin(a)*3.300,.85,.03,.28,i%2?'#ffd23d':'#fff',0,-a+PI/2)}}
 // Landekreis mit Flosse
 for(let i=0;i<26;i++){const a=i/26*TAU;O(-6+cos(a)*6,0,-6+sin(a)*6,1.200,.03,.4,R_,0,-a+PI/2)}for(const[x,z,w,d,r]of[[-6,-6,1.300,6,.3],[-5,-7.500,1,3.600,-.7]])O(x,0,z,w,.03,d,'#fff',0,r);
 // Rumpf
 kP('box',M4(0,-9.900,0,0,0,0,33,.9,88),'#3f4863');for(const s of[-1,1]){O(s*16.600,-8,1,.8,7,86,W);for(let i=0;i<12;i++)O(s*17.050,-5.400,-36+i*6.600,.12,1.200,3.200,i%4===2?hdr(3,1.500,.4):hdr(.5,1.500,2.200),0);O(s*17.100,-8.300,1,.3,.5,86,R_,0)}
 O(0,-9,-22.900,34,1,38.200,'#8b8794');O(0,-9,21.900,34,1,44.200,'#8b8794');O(-4.150,-9,-2,25.700,1,3.660,'#8b8794');O(14.650,-9,-2,4.700,1,3.660,'#8b8794');for(const s of[-1,1]){O(10.500+s*1.900,-8,-2,.2,.12,4,'#ffd23d',0);O(10.500,-8,-2+s*1.900,4,.12,.2,'#ffd23d',0)}for(const z of[-41.600,43.600])O(0,-8,z,33,7,.8,W);
 for(let i=0;i<7;i++){kP('box',M4(0,-9.900-i*.55,26-i,0,0,0,30-i*3.600,.6,33-i*3),i%2?'#364060':'#3f4863')}
 O(0,-17.500,-16,28,1,50,'#7d7a86');for(const s of[-1,1])O(s*13.700,-16.500,-16,.6,7.500,50,'#4c5675');for(const z of[-41,9])O(0,-16.500,z,28,7.500,.6,'#4c5675');kP('pri',M4(0,-2.200,50,PI/2,0,0,35,10,2.300),'#4a5474');for(const[z,w]of[[51,29],[53,22],[55,15],[57,8]])O(0,-1,z,w,1,2,D_);
 for(const s of[-1,1])for(const z of[-28,28]){O(s*20,-3.200,z,5,2,3,W2);O(s*29,-2.600,z,15,.7,1.300,W2);O(s*29,-2.600,z,1.300,.7,15,W2);kCyl(s*29,-3.600,z,1.500,2.400,R_,16,.8);kP('tor 34 .130',M4(s*29,-2.200,z,0,0,0,8),W);kP('tor 34 .050',M4(s*29,-1.200,z,0,0,0,8.100),'#ffd23d')}
 // Brücke
 O(12.500,0,-4,9.400,3.400,20,W);O(12.500,3.400,-4,9.800,.2,20.400,'#454f6c');for(const[x,z,w,d]of[[17,-4,.5,20],[8,-4,.5,20],[12.500,-13.800,9.400,.5]])O(x,3.600,z,w,1,d,W2);for(const x of[8,17])for(const z of[-13.800,-4,5.800])O(x,3.600,z,.4,4.400,.4,W2);
 O(9,3.600,5.800,2.400,1,.4,W2);O(16,3.600,5.800,2.400,1,.4,W2);O(12.500,8,-4,10.400,.5,21,'#454f6c');kRamp(12.500,12,4.200,12,0,3.600,'#a7b0c8',PI);
 kP('cyl 10 .5',M4(12.500,8.500,-4,0,0,0,.35,7,.35),'#c9d1dc');kP('sph 16 10',M4(12.500,9.300,3,0,0,0,1.300),'#f2f5ff');kP('oct',M4(12.500,15.700,-4,0,0,0,.35),hdr(4,.4,.3));for(let i=0;i<3;i++)O(12.500,10+i*1.500,-4,3.600-i*.9,.14,.14,'#c9d1dc',0);
 O(VRUD[0],3.600,VRUD[1]-.9,5,1.100,.8,'#33405f');for(let i=0;i<9;i++)O(VRUD[0]-2.100+i*.52,4.700,VRUD[1]-.9,.24,.08,.3,BULB[i%5],0);O(VSEL[0]+.75,3.600,VSEL[1],.6,1.500,1.600,'#ffd23d');kP('cyl 16 1',M4(VSEL[0]+.4,4.600,VSEL[1],0,0,PI/2,.3,.14,.3),hdr(3,.2,.15));
 kCyl(9.300,3.600,-9.600,.42,.6,'#c2562f',14,1.200);for(let i=0;i<7;i++)kP('sph 8 6',M4(9.300+cos(i)*.3,4.600+i%3*.3,-9.600+sin(i)*.3,i,i*2,0,.12,.45,.2),'#2f9a55');
 // Rampe und Unterdeck
 kRamp(0,-31,7.800,18,0,-8,'#7f89a6');
 const Q=(x,z,w,d,c=W2)=>O(x,-8,z,w,7,d,c),T_=(x,z)=>O(x,-4.600,z,3.600,3.600,.5,W2);
 for(const z of[10,30]){Q(-13,z,6.400,.5);Q(0,z,12.400,.5);Q(13,z,6.400,.5);T_(-8,z);T_(8,z);for(const s of[-1,1])for(const t of[-1,1])O(s*8+t*1.900,-8,z,.25,3.500,.8,'#ffd23d',0)}Q(0,20,.5,19.500);
 for(let i=0;i<4;i++)for(const s of[-1,1])for(const z of[-16+i*8,34]){kP('cyl 14 1',M4(s*8,-1.350,z,0,0,0,.9,.2,.9),hdr(2.600,2.500,2.200))}
 // Halle: Sockel, Turnmatten, Kisten
 kCyl(VKLO[0],-8,VKLO[1],1.700,.45,'#c9d1dc',22);kCyl(VKLO[0],-7.550,VKLO[1],1.100,.35,'#ffd23d',20);for(const[x,z]of[[-9,-13],[-9,-3]])O(x,-8,z,8,.08,6,z<-8?'#2f7bff':R_,0);
 {const r=rng(9);for(const[x,z]of[[14,7],[14.600,3.500],[-14.500,8],[14,-20.500]])for(let k=0;k<2;k++)O(x,-8+k*1.400,z,1.700-k*.3,1.400,1.700-k*.3,['#4d8f6a','#c98f52','#8a6bd0'][floor(r()*3)],1,r())}
 // Labor: Käfig, Tische. Kantine: Tresen, Tisch, Spiess
 for(let i=0;i<14;i++){const a=i/14*TAU;kP('cyl 6 1',M4(-12+cos(a)*2.300,-8,25.500+sin(a)*2.300,0,0,0,.07,3.600,.07),'#c9d1dc')}kP('tor 26 .040',M4(-12,-4.400,25.500,0,0,0,2.300),'#c9d1dc');O(-14.700,-8,16,2,1.100,7,'#dfe6f2');for(let i=0;i<6;i++)kP('cyl 12 .4',M4(-14.700,-6.900,13.500+i,0,0,0,.24,.6,.24),BULB[i%5]);
 O(9,-7.050,25.500,9,.18,2.200,'#c98f52');for(const s of[-1,1])O(9+s*3.800,-8,25.500,.3,.95,1.600,'#6b4526');for(const s of[-1,1])for(let i=0;i<4;i++)kCyl(5.700+i*2.200,-8,25.500+s*1.800,.42,.5,R_,12,1,0);
 O(VDOE[0]+4,-8,16,2,1.150,8,'#dfe6f2');kCyl(VDOE[0]+4,-6.850,17.500,.6,.2,'#6d7898',14,1,0);
 // Bugraum: fünf Klappen
 VCHU.forEach(([x,z],i)=>{kCyl(x,-8,z,1.700,.12,'#33405f',26,1,0);kCyl(x,-7.880,z,1.400,.06,BULB[i],26,1,0);O(x,-7.900,z,2.900,.09,.12,'#14182a',0);O(x,-5,43,4,1.200,.3,'#14182a',0)});
},VMAT,VG);
kRnd=kRv;
const vTxt=(t,w,h,bg,fg,x,y,z,ry=0,f)=>{const m=textP(t,w,h,bg,fg,f);m.material.emissive=new T.Color('#fff');m.material.emissiveMap=m.material.map;m.material.emissiveIntensity=.5;m.position.set(VX+x,VY+y,VZ+z);m.rotation.y=ry;VG.add(m);return m};
for(const s of[-1,1])vTxt('KLAPSTRÄGER',30,4,null,'#f4f6ff',s*17.180,-3,0,s*PI/2,.8);
vTxt('Labor',3,.7,'#14182a','#7dffb0',-8,-4.200,9.700,PI);vTxt('Kantine',3,.7,'#14182a','#ffd23d',8,-4.200,9.700,PI);vTxt('Abwurf',3,.7,'#14182a','#ff9d3a',-8,-4.200,29.700,PI);vTxt('Abwurf',3,.7,'#14182a','#ff9d3a',8,-4.200,29.700,PI);
vTxt('Tage ohne Weltrettung: 0',11,1,'#14182a','#ffd23d',0,-2.300,9.700,PI,.62);vTxt('Seit 0 Tagen kein Hugo-Ausbruch',5,.5,'#14182a','#7dffb0',-15.950,-3,18,PI/2,.6);vTxt('Heute: Kebab. Morgen: Kebab.',5,.5,'#14182a','#fff',15.950,-3,17,-PI/2,.6);
const VZL=[{n:'Eis',x:-8,z:24,ok:()=>1},{n:'Strand',x:0,z:255,ok:()=>S.s.strand||S.s.post||(S.ka|0)>0},{n:'Skiberg',x:372,z:30,ok:()=>S.s.berg},{n:'Klapswil',x:0,z:452,ok:()=>S.s.auf},{n:'Klapsalp',x:0,z:960,ok:()=>S.s.zug}];
const VZT=VZL.map((q,i)=>vTxt('?',3.700,.95,'#14182a','#fff',VCHU[i][0],-4.400,42.820,PI,.66)),VZF=[];
function vTafeln(){VZL.forEach((q,i)=>{const t=q.ok()?q.n:'?';if(VZF[i]===t)return;VZF[i]=t;const{k,x,tx}=VZT[i].userData;x.fillStyle='#14182a';x.fillRect(0,0,k.width,k.height);x.fillStyle=t==='?'?'#6d7898':'#fff';x.font=round(k.height*.62)+'px "Lilita One",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,k.width/2,k.height/2);tx.needsUpdate=true})}
// Rotoren: vier drehende Flügelräder
const ROG=merge([[cyl(1.300,1.500,.9,18),'#ffd23d',M4(0,0,0)],...Array.from({length:6},(_,i)=>[RBX(.95,.12,6.600),i%2?'#e9edf7':'#aeb8d0',M4(sin(i/6*TAU)*4.200,0,cos(i/6*TAU)*4.200,0,i/6*TAU,.28)])]),ROM=ROTO.map(([x,z])=>{const m=mesh(ROG,VMOV);m.position.set(VX+x,VY-1.300,VZ+z);VG.add(m);return m});
// Wolke, die keine ist
const WOLK=(()=>{const r=rng(21),l=[];for(let i=0;i<34;i++){const a=r()*TAU,q=sqrt(r());l.push([new T.SphereGeometry(1,16,11),p=>mixc('#cbbfe0','#fffaf6',(p.y+1)*.6),M4(cos(a)*q*30,-6+(r()-.4)*13,sin(a)*q*52,0,r()*3,0,11+r()*8,8+r()*5,11+r()*8)])}const m=mesh(merge(l),patch(new T.MeshStandardMaterial({vertexColors:true,roughness:1,emissive:'#5a4a66',emissiveIntensity:.35}),'wolkentr',{color:`{float f=fbm(vLP.xz*.16+vLP.y*.11+t*.03),g=fbm(vec2(vLP.x+vLP.z,vLP.y*1.6)*.42-t*.02);diffuseColor.rgb*=.74+.34*f+.24*g;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.72,.70),smoothstep(.55,.85,g)*.35);}`}),false);m.position.set(VX,VY,VZ);scene.add(m);return m})();
const WOK=Array.from({length:9},(_,i)=>{const r=rng(40+i),m=mesh(merge(Array.from({length:5},(_,k)=>[new T.SphereGeometry(1,12,8),'#fff6f4',M4((k-2)*3.200,r()*1.500,r()*3,0,0,0,3+r()*2,2+r(),2.600+r()*2)])),WOLK.material,false);m.userData={x:(i%2?1:-1)*(52+r()*40),y:-22+r()*26,v:5+r()*4,s:r()*260};VG.add(m);return m});

// ───────── Greifarm: hängt vom Träger bis ans Ufer ─────────
// Neben dem Schwingplatz auf der Alp, sobald die Geschichte von Klapswil fertig ist
const GRP=[-23,975],GRY=HS(...GRP),vReif=()=>(S.la|0)>9||S.s.vda;
const GRG=new T.Group(),GRK=mesh(merge([[cyl(.55,.75,.6,18),'#e2263f',M4(0,.3,0)],[cyl(.2,.2,.5,12),'#c9d1dc',M4(0,.8,0)]]),SHINY),GRF=[0,1,2].map(i=>{const p=new T.Group(),m=mesh(merge([[TUB([[0,0,0],[.75,-.35,0],[.95,-1.100,0],[.45,-1.650,0]],.09,12,8),'#c9d1dc'],[sph(10,8),'#ffd23d',M4(.45,-1.650,0,0,0,0,.14)]]),SHINY);p.add(m);p.rotation.y=i*TAU/3;GRG.add(p);return m}),GRS=mesh(new T.CylinderGeometry(.06,.06,1,6).translate(0,.5,0),new T.MeshStandardMaterial({color:'#2a2f45'}),false);GRG.add(GRK);scene.add(GRG,GRS);
let grY=GRY+3.300;
function vHoch(){P.mode=54;P.gq=0;P.vx=P.vy=P.vz=P.sp=0;P.tu=0;P.ab=0;P.pitch=P.roll=0;SFX.gate();SFX.squawk();inc('vgreif');toast('Treffer. Sie sind der Hauptgewinn.',1)}
function greifTick(dt){P.gq+=dt;const q=P.gq,k=sst(.7,6.600,q),ein=sst(6.600,8,q);P.x=lerp(GRP[0],VX-6,ein);P.z=lerp(GRP[1],VZ-6,ein);if(q<6.600){P.x=GRP[0]+sin(now*1.700)*k*1.500;P.z=GRP[1]+cos(now*1.300)*k*1.500}P.y=lerp(GRY,VY+11,k);P.yaw+=dt*(1.200+sin(q)*.8);P.pitch=sin(now*3)*.12;P.sp=0;grY=P.y+2.300;P.safe=now+2;if(q>3&&!P.gs){P.gs=1;SFX.donner()}
 if(q>8.300||I.jp&&q>7.600){P.gs=0;P.vx=P.vz=0;P.vy=0;P.pitch=0;toAir(0);SFX.klick();vDa()}}
function vDa(){if(S.s.vda)return;inc('vda');gain(80);dirty=true;puff(VX,VY+2,VZ,60,30,8);SFX.up();setTimeout(()=>toast('Das war nie eine Wolke.',1),700);setTimeout(()=>toast('Jemand auf der Brücke will dich sprechen.'),3600)}

// ───────── Entenjet ─────────
const ENTG=merge([[LOFT([[-1.700,.3,.4,1.250],[-1.200,1.500,1,.95],[-.2,2.100,1.350,.75],[.8,1.900,1.250,.75],[1.500,.8,.7,.95]],24),'#ffd21f'],[sph(24,18),'#ffd21f',M4(0,1.950,1.250,0,0,0,.72,.68,.72)],[RBX(.8,.13,.62),'#ff7a1a',M4(0,1.860,2,.1)],[RBX(.7,.1,.5),'#e85f0a',M4(0,1.730,1.930,.2)],...[-1,1].flatMap(s=>[[SPH,'#fff',M4(s*.34,2.130,1.780,0,0,0,.15)],[SPH,'#0a0d1c',M4(s*.36,2.140,1.890,0,0,0,.085)],[RBX(2.100,.12,1.100),'#ffb81c',M4(s*1.750,.9,-.1,0,s*-.35,s*.08)],[cyl(.3,.36,1.100,16),'#c9d1dc',M4(s*1.700,.68,-.3,PI/2)],[cyl(.2,.2,.1,14),hdr(3.500,1.400,.3),M4(s*1.700,.68,-.88,PI/2)]]),[cyl(.62,.62,.2,20),'#8a5a10',M4(0,1.380,-.1)]]);SHARED.add(ENTG);
const ENTP=VPAD.map(([x,z])=>{const m=mesh(ENTG,SHINY);m.position.set(VX+x,VY,VZ+z);m.rotation.y=-PI/2;VG.add(m);addS({t:1,x:VX+x,z:VZ+z,r:1.100,y0:VY,y1:VY+1.400,th:1});return m});
function jetRein(i){P.mode=55;P.x=VX+VPAD[i][0];P.z=VZ+VPAD[i][1];P.y=VY+1.500;P.yaw=-PI/2;camYaw=P.yaw;P.jv=9;P.vy=5;P.tu=0;P.pitch=P.roll=0;P.jh=3;SFX.ente();SFX.rakete();inc('vjet');if((S.s.vjet|0)<3)toast('Springen steigt, Ducken sinkt, Klaps schiesst Enten.')}
function jetRaus(k){P.mode=4;P.vx=sin(P.yaw)*P.jv*.6;P.vz=cos(P.yaw)*P.jv*.6;P.vy=k?9:6;P.pitch=P.roll=0;toAir(k?1:0);P.safe=now+1.500;SFX.ente();puff(P.x,P.y,P.z,20,4,4)}
function jetTickpi(dt,mv){P.jv=lerp(P.jv,I.y>.2?34:I.y<-.2?10:20,1-exp(-dt*1.100));P.yaw-=I.x*dt*1.700;P.roll=lerp(P.roll,I.x*.75,dt*4);const w=I.jump?13:I.dive?-15:0;P.vy=lerp(P.vy,w,1-exp(-dt*2.600));P.pitch=lerp(P.pitch,P.vy*.035,dt*5);const v=P.jv,x=P.x+sin(P.yaw)*v*dt,z=P.z+cos(P.yaw)*v*dt,y=P.y+P.vy*dt,o={x,y:y+.3,z,vx:0,vy:0,vz:0};let hit=gl(x,z,P.y+1)>y+.5;if(!hit&&solidZ(o)&&aCollide(o,1.300)&&hypot(o.x-x,o.z-z)>.02)hit=true;
 if(!hit&&y<FY+14&&x<165&&z>-165&&z<165){const a=o.x,b=o.z;collide(o,1.300,1);hit=hypot(o.x-a,o.z-b)>.02}
 if(hit){if(now>(P.jc||0)){P.jc=now+.7;P.jh--;shake=.4;SFX.ente();SFX.crash();puff(P.x,P.y+1,P.z,24,5,5);P.yaw+=PI;camYaw+=PI;P.vy=8;P.jv=12;if(P.jh<=0){jetRaus(1);toast('Quietsch. Totalschaden.');inc('vcrash');return}}}
 else{P.x=clamp(x,-555,560);P.z=clamp(z,-555,LZE-3);P.y=clamp(y,max(gl(P.x,P.z,y+.5),0)+.35,VY+52)}
 P.vx=sin(P.yaw)*v;P.vz=cos(P.yaw)*v;P.sp=v;P.slapCd=max(P.slapCd,-1);if(Math.random()<dt*30)puff(P.x-sin(P.yaw)*1.600,P.y+.6,P.z-cos(P.yaw)*1.600,1,.6,.4,0,.7);
 for(const r of RIV)if(r.w<now&&hypot(r.x-P.x,r.y-P.y-.8,r.z-P.z)<4.600){r.w=now+14;inc('vring');gain(9);SFX.pling();SFX.ente();confetti(r.x,r.y,r.z,12,4);toast(vK_('vring')?'Ring '+vN()+' von '+vC().n:'Durch den Ring!')}}
const RIV=Array.from({length:8},(_,i)=>{const a=i/8*TAU,m=mesh(new T.TorusGeometry(4.200,.28,8,34),new T.MeshBasicMaterial({color:'#ffb81c'}),false),x=VX+cos(a)*72,z=VZ+sin(a)*88,y=VY+6+sin(a*3)*17;m.position.set(x,y,z);m.rotation.y=-a;m.visible=false;scene.add(m);return{m,x,y,z,w:-1}});
// Gummienten als Geschosse, Billette und Fische
const QUG=merge([[sph(14,10),'#ffd21f',M4(0,.25,0,0,0,0,.3,.24,.38)],[sph(12,9),'#ffd21f',M4(0,.58,.18,0,0,0,.2)],[RBX(.17,.06,.16),'#ff7a1a',M4(0,.55,.4)]]),QUI=Array.from({length:14},()=>{const m=mesh(QUG,SHINY);m.visible=false;scene.add(m);return{m,t:0}});let qui=0;
const ente_=(x,y,z,vx,vy,vz,my)=>{const q=QUI[qui=(qui+1)%14];Object.assign(q,{x,y,z,vx,vy,vz,my,t:4,n:0});q.m.visible=true};
function entTick(dt){for(const q of QUI){if(q.t<=0)continue;q.t-=dt;q.vy-=13*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;const g=max(gl(q.x,q.z,q.y+.5),0);if(q.y<g){q.y=g;q.vy=abs(q.vy)*.55;q.vx*=.75;q.vz*=.75;sfxAt('ente',q.x,q.z,40,.5)}if(q.my&&q.n<3){const l=hypot(q.vx,q.vz)||1;for(const o of ziele(q.x,q.y,q.z,1.700)){q.n++;o.hit(q.vx/l,q.vz/l);inc('vente');kette('Entenschuss');break}}if(q.t<=0)q.m.visible=false;q.m.position.set(q.x,q.y,q.z);q.m.rotation.set(now*3,atan2(q.vx,q.vz),0)}}

// ───────── Wer lässt sich klapsen? Alle Gebiete in einer Liste ─────────
function ziele(x,y,z,R,aus){const l=[],n=(o,hit,oy)=>{const d=hypot(o.x-x,o.z-z);if(d<R&&abs((oy??o.y)-y)<3.500&&o!==aus)l.push({o,x:o.x,y:oy??o.y,z:o.z,d,hit})},frei=o=>!(now-(o.fl||-99)<4||o.fl>now||o.k==='c'||o.kl);
 if(inV(x,y,z)){for(const o of VL)if(now-o.fl>5)n(o,(a,b)=>act('vsl',o.i,r2(a),r2(b)));for(const o of KONL)if(o.st===1)n(o,(a,b)=>act('vks',o.i,r2(a),r2(b)));for(const o of VZI)if(o.w<now)n(o,()=>act('vzi',o.i))}
 else if(inU(x,y,z)){for(const o of UL)if(frei(o))n(o,(a,b)=>act('usl',o.i,r2(a),r2(b)))}
 else if(inS(x,y,z)){}
 else if(inFl(x,z)){for(const o of FREI)if(now-o.fl>3)n({get x(){return o.X},get y(){return o.y},get z(){return o.Z},yaw:o.yaw},(a,b)=>act('fhre',o.i,r2(a),r2(b)));if(inRla({x,y:P.y,z}))for(const o of RLAG)if(now-o.fl>4)n(o,()=>act('rlag',o.i))}
 else if(inGr(x,z)){for(const o of GML)if(frei(o)&&!o.weg)n(o,(a,b)=>act('gml',o.i,r2(a),r2(b)))}
 else if(z>LZW){for(const o of LEU_S)if(frei(o))n(o,(a,b)=>act('lsk',o.i,o.k==='k'?6:5,r2(a),r2(b)))}
 else if(inL(x,z)){for(const o of BP)if(frei(o))n(o,(a,b)=>act('srk',o.i,o.k==='k'?6:5,r2(a),r2(b)))}
 else if(inG(x,z)){for(const o of LEU)if(!(o.fl>now)&&leer_(o))n(o,(a,b)=>pHau(o,0,a,b));for(const o of SKF)if(o.x&&leer_(o))n(o,(a,b)=>pHau(o,1,a,b))}
 else for(const o of NPC)if(o.k!=='o'&&o.st!==2)n(o,(a,b)=>act('slap','#'+o.i,r2(a),r2(b),10));
 return l.sort((a,b)=>a.d-b.d)}
function welle(R,m,t){let n=0;for(const q of ziele(P.x,P.y,P.z,R)){if(n>=m)break;const dx=q.x-P.x,dz=q.z-P.z,d=hypot(dx,dz)||1;q.hit(dx/d,dz/d);n++}if(n&&t){gain(n*4);if(n>1)toast(t+' × '+n,1)}return n}

// ───────── Deckelwurf ─────────
const DEG=merge([[cyl(.5,.55,.07,28),'#c9d1dc'],[cyl(.36,.36,.08,26),'#e2263f',M4(0,.01,0)],[cyl(.2,.2,.09,22),'#f4f6ff',M4(0,.015,0)],[sph(12,8),'#1a1d2e',M4(0,.1,0,0,0,0,.08)]]);SHARED.add(DEG);
const DEK=Array.from({length:5},()=>{const m=mesh(DEG,SHINY);m.visible=false;scene.add(m);return{m,p:null,t:0,i:0}});let dki=0;
const dLeih=()=>(S.vk|0)===3&&inV(P.x,P.y,P.z);
function deckel(){const v=rk('deck')||(dLeih()?1:0);if(!v||P.mode>1||now<(P.dkW||0))return false;const l=ziele(P.x,P.y,P.z,17+v*2).filter(q=>q.d<1.500||((q.x-P.x)*sin(P.yaw)+(q.z-P.z)*cos(P.yaw))/q.d>.5);if(!l.length)return false;
 P.dkW=now+1.300;const p=[],g=new Set();let c=P;for(let i=0;i<=v+1;i++){const L_=i?ziele(c.x,c.y,c.z,11).filter(q=>!g.has(q.o)):l,q=L_.find(q=>aLos({x:c.x,y:c.y,z:c.z},{x:q.x,y:q.y,z:q.z}));if(!q)break;g.add(q.o);p.push(q);c=q}
 if(!p.length)return false;act('vdk',...p.slice(0,6).flatMap(q=>[r2(q.x),r2(q.y+.9),r2(q.z)]));p.forEach((q,i)=>{const a=i?p[i-1]:P,dx=q.x-a.x,dz=q.z-a.z,d=hypot(dx,dz)||1;setTimeout(()=>{q.hit(dx/d,dz/d);inc('vdeck');if(i)kette('Abgeprallt')},(i+1)*210)});return true}
function deckTick(dt){for(const d of DEK){if(!d.p)continue;d.t+=dt;const k=d.t/.21,i=floor(k),a=d.p[i],b=d.p[i+1];if(!b){d.p=null;d.m.visible=false;continue}if(i>d.i){d.i=i;sfxAt('deckel',a[0],a[2],60);puff(...a,8,3,2)}const f=k-i;d.m.position.set(lerp(a[0],b[0],f),lerp(a[1],b[1],f)+sin(f*PI)*.5,lerp(a[2],b[2],f));d.m.rotation.set(.3,now*26,.2)}}

// ───────── Mannschaft ─────────
const VL=[];
function neuV(h,p,v,o={}){const r=rigB(HUM[h]);VG.add(r.g);const w=p.map(([x,y,z])=>[VX+x,VZ+z,VY+y]);let L=0;const s=w.map((a,i)=>{const c=w[(i+1)%w.length],q=L;L+=hypot(c[0]-a[0],c[1]-a[1])+v*1.800;return q});const q={i:VL.length,r,w,s,L,v,x:w[0][0],z:w[0][1],y:w[0][2],yaw:0,ph:0,sp:0,fl:-99,sc:1,...o};VL.push(q);return q}
neuV(4,[[-14,0,-18],[-14,0,16]],1.700);neuV(5,[[3,0,-17],[3,0,46]],2.200);neuV(1,[[-3,0,16],[-3,0,46],[1,0,46],[1,0,16]],1.900);neuV(4,[[15,0,16],[15,0,46]],1.600);neuV(5,[[-14,0,-46],[14,0,-46]],1.700);neuV(0,[[6,0,-44],[6,0,-21]],1.500);
neuV(4,[[10.500,3.600,-11],[10.500,3.600,3]],1.200);neuV(5,[[14.500,3.600,2],[14.500,3.600,-10]],1.100);
neuV(1,[[-3,-8,-19],[-3,-8,7],[3,-8,7],[3,-8,-19]],1.900);neuV(5,[[14,-8,-17],[14,-8,1]],1.500);neuV(4,[[-13,-8,8],[-1,-8,8]],1.500);neuV(6,[[-3,-8,13],[-3,-8,27],[-8,-8,20]],1.200);neuV(6,[[-12.500,-8,13],[-12.500,-8,20]],1);neuV(0,[[4,-8,13],[4,-8,22]],1.200);neuV(4,[[-13,-8,33.500],[13,-8,33.500]],1.800);neuV(5,[[13,-8,35],[-13,-8,35]],1.500);
const VRED=['Mir ist seit 2019 schlecht.','Wo ist oben? Ach, hier.','Ich bin nur Praktikant.','Haben wir einen Parkplatz?','Der Kapitän sieht nichts. Sagt es ihm nicht.','Bitte nicht in die Rotoren fassen.','Heute schon die Welt gerettet?','Wer hat die Bremse gesehen?'],VAAH=['AAAaaaah!','Schon wieder iiiich!','Kündigung folgt!','Mami!'];
const vPf=(o,t)=>{let u=((t*o.v+o.i*17)%o.L+o.L)%o.L,i=o.s.length-1;while(i&&o.s[i]>u)i--;const a=o.w[i],b=o.w[(i+1)%o.w.length],l=hypot(b[0]-a[0],b[1]-a[1]),e=u-o.s[i],k=min(1,e/l);return[lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k),atan2(b[0]-a[0],b[1]-a[1]),e<l?o.v:0]};
// Badeente als Rettungsballon: Wer vom Schiff fällt, schwebt beleidigt wieder herauf
const RBAL=Array.from({length:4},()=>{const m=mesh(QUG,SHINY);m.visible=false;VG.add(m);return m});
function crewTick(dt){const t=ck(),c=cam.position;let rb=0;for(const o of VL){const f=now-o.fl,ue=o.ub;let w={},ent=0;
  if(f<(ue?9:4)){const k=1-(1-min(1,f/.9))**2;if(!ue){o.x=o.bx+o.dx*o.R*k;o.z=o.bz+o.dz*o.R*k;o.y=o.by+sin(min(1,f/.9)*PI)*2.500;w=f<3.200?{lie:1,kick:f<1.500}:{}}
   else if(f<3.200){o.x=o.bx+o.dx*(o.R+f*4);o.z=o.bz+o.dz*(o.R+f*4);o.y=o.by+f*5-f*f*9;w={up:1,kick:1}}else{const k=sst(3.200,8.600,f);o.x=lerp(o.bx+o.dx*(o.R+13),o.bx,sst(6.500,8.900,f));o.z=lerp(o.bz+o.dz*(o.R+13),o.bz,sst(6.500,8.900,f));o.y=lerp(o.by-45,o.by+3,k)-(f>8.600?(f-8.600)*7:0);w={up:1};ent=1}o.sp=0}
  else{if(stillJ()&&f>9){o.sp=0;o.st9=1}else{if(o.st9){o.st9=0;o.fl=now-4.010;o.ub=0}}const q=stillJ()&&f>9?[o.x,o.z,o.y,o.yaw,0]:vPf(o,t),n=min(1,(f-(ue?9:4))/1.500);o.x=n<1?lerp(o.x,q[0],n*.15):q[0];o.z=n<1?lerp(o.z,q[1],n*.15):q[1];o.y=q[2];o.sp=q[4];o.yaw+=adiff(q[4]?q[3]:o.yaw+sin(now+o.i)*.3,o.yaw)*min(1,dt*6);
   if(VE.bis>now){if(VE.art===0){o.x+=VE.nei*9;w={ru:1,sk:VE.nei*3}}else if(VE.art===1)w={up:1,kick:1,y:1.500+sin(now*2+o.i)};else if(VE.art===3)w={up:1};else if(VE.art===5)w={up:sin(now+o.i)>0}}}
  if(stillJ()&&f>9){w={up:o.i%3===0,foto:o.i%3===1}}  if(o.la>now)w={lach:1};o.r.g.visible=hypot(o.x-c.x,o.z-c.z)<75&&c.y>VY-40;if(!o.r.g.visible)continue;rigP(o,dt,w);const g=vHalb>now?.5:1;if(o.g9!==g){o.g9=g;o.r.g.scale.setScalar(g)}if(!ue||f>9)blob(o.x,o.y,o.z,.42*g);
  if(ent&&rb<4){const m=RBAL[rb++];m.visible=true;m.scale.setScalar(3);m.position.set(o.x,o.y+2.500,o.z);m.rotation.set(0,now,sin(now*2)*.1)}
  if(f>9&&now>vMu&&hypot(o.x-P.x,o.z-P.z)<8&&abs(o.y-P.y)<3&&Math.random()<dt*.5){vMu=now+5;sag_(o,pick(VRED))}}
 for(;rb<4;rb++)RBAL[rb].visible=false}
let vMu=0,vHalb=0;
function vFlug(o,dx,dz){o.bx=o.x;o.bz=o.z;o.by=o.y;o.dx=dx;o.dz=dz;let R=0,ue=0;for(let r=.5;r<=9;r+=.5){if(aIn(o.x+dx*r,o.y+.9,o.z+dz*r,.4))break;R=r;if(aFloor(o.x+dx*r,o.z+dz*r,o.y+.5)<o.y-2){ue=1;break}}o.R=ue?R+1:min(R,6);o.ub=ue;o.fl=now;sfxAt('slap',o.x,o.z);puff(o.x,o.y+1,o.z,14,3,3);if(ue)sag_(o,pick(VAAH));for(const q of VL)if(q!==o&&hypot(q.x-o.x,q.z-o.z)<12&&Math.random()<.5)q.la=now+2.500;return ue}

// ───────── Die Abklatscher ─────────
const faerb=(o,f)=>{o.traverse(m=>{if(!m.isMesh||!m.geometry.attributes.color)return;const g=m.geometry.clone(),c=g.attributes.color=g.attributes.color.clone(),q=new T.Color();for(let i=0;i<c.count;i++){q.setRGB(c.getX(i),c.getY(i),c.getZ(i));f(q);c.setXYZ(i,q.r,q.g,q.b)}SHARED.add(g);m.geometry=g;const tx=m.material.userData.u?.ft?.value;if(tx&&tx.image?.data){const d=new Uint8Array(tx.image.data);for(let i=0;i<d.length;i+=4){q.setRGB(d[i]/255,d[i+1]/255,d[i+2]/255,T.SRGBColorSpace);f(q);const e=q.clone().convertLinearToSRGB();d[i]=clamp(e.r,0,1)*255;d[i+1]=clamp(e.g,0,1)*255;d[i+2]=clamp(e.b,0,1)*255}const t=new T.DataTexture(d,tx.image.width,tx.image.height);t.colorSpace=T.SRGBColorSpace;t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;m.material=pMat(t)}});return o};
const held=(c,art,teile,wear)=>{const o=makePenguin(2,c,art);o.u.s.visible=false;if(wear)dress(o,wear);if(teile)o.u.b.add(mesh(merge(teile),SHINY));VG.add(o);return o};
const KLOG=merge([[TUB([[0,0,0],[0,.75,0]],.035,8,6),'#a9713a'],...[0,1,2].map(i=>[new T.TorusGeometry(.17,.032,7,20),'#c98f52',M4((i-1)*.17,1+(i===1?.17:0),0)]),[new T.TorusGeometry(.3,.032,7,24),'#a9713a',M4(0,1.080,0,0,0,0,1,1.050,1)],[cyl(.05,.05,.2,8),'#e2263f',M4(0,.1,0)]]);SHARED.add(KLOG);
const PUEM=[[cyl(.03,.03,.6,7),'#c98f52',M4(0,0,0)],[new T.SphereGeometry(.13,14,8,0,TAU,0,PI/2),'#d8423a',M4(0,.28,0)]];
const VHD=[
 {k:'kap',n:'Käpt’n Klappe',p:[10.600,3.600,-6],o:held('#1c2442',0,[...[-1,1].map(s=>[cyl(.11,.11,.04,18),'#0b0d18',M4(s*.105,1.170,.27,PI/2,0,s*-.25)]),[new T.TorusGeometry(.3,.014,6,28),'#0b0d18',M4(0,1.200,0,PI/2-.12)],[new T.TorusGeometry(.3,.014,6,28),'#0b0d18',M4(0,1.170,0,PI/2+.12)]],6)},
 {k:'dose',n:'Dosenmann',p:[-13.500,0,20],o:held('#ffd23d',0,[[cyl(.5,.5,.62,30),'#c8202a',M4(0,.5,0)],...[0,1,2,3].map(i=>[new T.TorusGeometry(.5,.018,6,34),'#ffd23d',M4(0,.24+i*.17,0,PI/2)]),[cyl(.5,.5,.03,30),'#c9d1dc',M4(0,.83,0)],[RBX(.42,.24,.04),'#fff6e0',M4(0,.52,.49)],[SPH,'#3b7ec8',M4(0,.52,.515,0,0,0,.13,.06,.02)],[cyl(.27,.27,.06,26),'#c9d1dc',M4(0,1.400,-.04,-.15)],[new T.TorusGeometry(.09,.02,6,18),'#8b93a8',M4(0,1.460,.05,PI/2-.5)],...[-1,1].map(s=>[cyl(.07,.09,.3,12),'#8b93a8',M4(s*.2,.55,-.55)])])},
 {k:'cerv',n:'Captain Cervelat',p:[-9,-8,1.500],o:held('#f4f6ff',0,[[new T.SphereGeometry(.345,24,14,0,TAU,0,PI*.5),'#2350c8',M4(0,1.130,-.02,-.12)],[LOFT([[-.17,.05,.05,0],[-.12,.1,.1,0],[.12,.1,.1,0],[.17,.05,.05,0]],12).rotateY(PI/2),'#c9563a',M4(0,1.330,.22,.2)],[new T.TorusGeometry(.36,.04,8,26),'#c8202a',M4(0,.42,0,PI/2,0,0,1.150,1.150,1)],[cyl(.42,.46,.06,28),'#c9d1dc',M4(.5,.62,.1,0,0,-PI/2)],[cyl(.3,.3,.07,26),'#e2263f',M4(.51,.62,.1,0,0,-PI/2)],[sph(10,8),'#1a1d2e',M4(.57,.62,.1,0,0,0,.07)]])},
 {k:'hugo',n:'Hugo',p:[-8,-8,24],s:.62,o:held('#8a5bc0',0,[[cyl(.46,.44,.2,26),'#6a3fb0',M4(0,.24,0)],...[-1,1].map(s=>[new T.TorusGeometry(.1,.016,6,18),'#1a1d2e',M4(s*.12,1.170,.3)]),[RBX(.06,.015,.02),'#1a1d2e',M4(0,1.170,.31)]])},
 {k:'heid',n:'Donnerheidi',p:[6.500,-8,-12.500],o:held('#e2263f',0,[[new T.SphereGeometry(.33,24,12,0,TAU,0,PI*.42),'#c9d1dc',M4(0,1.170,-.04,-.15)],...[-1,1].flatMap(s=>[[TUB([[s*.28,1.250,-.05],[s*.35,1.050,.05],[s*.33,.75,.2],[s*.28,.58,.26]],.055,12,8),'#f0c040'],[SPH,'#e2263f',M4(s*.28,.56,.26,0,0,0,.06)],[LOFT([[0,.13,.05,0],[.2,.1,.04,0],[.36,.02,.02,0]],10).rotateX(-PI/2),'#fff',M4(s*.29,1.300,-.05,0,0,s*-.6)]]),[LOFT([[0,.62,.05,0],[.7,.95,.07,-.09]],14).rotateX(PI/2),'#c8202a',M4(0,.98,-.34,.10)]])},
 {k:'huhn',n:'Hühnerauge',p:[-14.500,0,-9],o:held('#8a5bc0',0,[[new T.TorusGeometry(.31,.04,8,26),'#6a3fb0',M4(0,1.280,-.02,PI/2-.15)],[cyl(.13,.1,.5,14),'#6b4526',M4(-.1,.72,-.5,-.15,0,.3)],...PUEM.map(([g,c,m])=>[g,c,M4(-.2,1.050,-.52,-.1,0,.3).multiply(m)]),[RBX(.2,.05,.09),'#f5cdb0',M4(.15,.1,.2)],[TUB([[.5,.1,.25],[.62,.4,.42],[.62,.7,.42],[.5,1,.25]],.025,12,7),'#a9713a']])}];
VHD.forEach((h,i)=>{Object.assign(h,{i,x:VX+h.p[0],y:VY+h.p[1],z:VZ+h.p[2],yaw:PI,fl:-9,s:h.s||1});h.bx=h.x;h.by=h.y;h.bz=h.z;h.f=h.o.scale.x});
const KLOP=mesh(KLOG,HFM);KLOP.position.set(VX+VKLO[0],VY-7.150,VZ+VKLO[1]);KLOP.scale.setScalar(1.200);VG.add(KLOP);
const VRUF=label('!','#ffc22e');VRUF.scale.set(7,1.400,1);VG.add(VRUF);
const VSPR={kap:['Wer ist da? Sprich lauter. Ich sehe nichts.','Schöne Aussicht, sagt man mir.','Au! Feind? Freund? Möbel?'],dose:['Mein Anzug ist lebensmittelecht.','Bitte nicht öffnen. Ich halte bis 2031.'],cerv:['Das kann ich den ganzen Tag machen. Ausser am Mittag.','Der Deckel gehört zu einem Set.'],hugo:['Bitte … nicht … klapsen …','Ich atme. Ich atme. Ich atme.'],heid:['Hatschi! … Das war nicht der Donner. Doch.','Den hebt nur, wer würdig ist. Oder putzt.'],huhn:['Ich treffe immer. Nur nie das Ziel.','Mein Fuss tut weh. Wetterwechsel.']};

// ───────── Klapsziele in der Halle ─────────
const ZIG=merge([[cyl(.85,.85,.12,28),'#f4f6ff'],[cyl(.6,.6,.13,26),'#e2263f'],[cyl(.36,.36,.14,22),'#f4f6ff'],[cyl(.15,.15,.15,18),'#e2263f']].map(q=>[q[0],q[1],M4(0,1.300,0,PI/2)]).concat([[cyl(.05,.05,1,8),'#6d7898',M4(0,.4,0)],[cyl(.4,.45,.1,18),'#33405f',M4(0,.05,0)]])),VZI=[[-13,-18],[-5.500,-19],[-14,-7],[-5.500,-8],[-13.500,-12.500],[12.500,-9],[5.500,2],[12,6.500]].map(([x,z],i)=>{const m=mesh(ZIG,HFM);m.position.set(VX+x,VU,VZ+z);VG.add(m);return{i,m,x:VX+x,y:VU,z:VZ+z,w:-1,k:0}});

// ───────── Ereignisse an Bord ─────────
const VE={art:-1,von:0,bis:0,nei:0,n:0,ts:0,next:0,anz:0},VENZ=9,VENA=['SCHIEFLAGE!','TRIEBWERK AUS!','HALBTAX-KONTROLLE!','SELBSTZERSTÖRUNG','FISCHREGEN!','DONNERHEIDI MUSS NIESEN!','DER KRAKE KLAMMERT!','WER BIN ICH?','SICHERHEITSÜBUNG'],VED=[13,7,55,21,16,17,60,50,22.500];
const PSST=['Dieses Schiff wird in 20 Sekunden zerstört.','Dieses Schiff hat eine hässliche Form.','Dieses Schiff wurde von Praktikanten gebaut.','Niemand mag dieses Schiff.','Drei. Zwei. Eins.'];
function vStart(n,saat,my){n=num(n,0,VENZ-1)|0;Object.assign(VE,{art:n,von:now,bis:now+VED[n],n:-1,saat:num(saat,0,1e6)|0});if(n===2)kontrolle();evNeu(n);if(!inV(P.x,P.y,P.z))return;toast(VENA[n],1);SFX.ansage();if(n===2||n===3)SFX.usirene();if(n===0&&P.mode===0)setBelly();if(n===1){SFX.no();shake=.5;if(P.mode<3){P.vy=5;P.y+=.1;toAir(0)}}inc('vev'+n)}
const BLZ=Array.from({length:3},()=>{const m=new T.Mesh(new T.BoxGeometry(.1,.1,.1),new T.MeshBasicMaterial({color:hdr(3,3,5)}));m.visible=false;scene.add(m);return{m,t:0}}),BLKR=new T.Mesh(new T.RingGeometry(1.900,2.300,34).rotateX(-PI/2),new T.MeshBasicMaterial({color:hdr(4,.5,.3),side:T.DoubleSide}));BLKR.visible=false;VG.add(BLKR);let blzi=0;
function blitz(x,y,z){const b=BLZ[blzi=(blzi+1)%3],p=[];for(let i=0;i<=8;i++)p.push(new V3(x+(i<8?rnd(-1.200,1.200):0),y+(8-i)*3.500,z+(i<8?rnd(-1.200,1.200):0)));b.m.geometry.dispose();b.m.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(p,false,'catmullrom',0),26,.09,5);b.m.visible=true;b.t=now+.28;sfxAt('donner',x,z,70);puff(x,y+.3,z,26,5,5);if(hypot(P.x-x,P.z-z)<30)shake=max(shake,.25)}
const FIRE=Array.from({length:16},()=>{const m=new T.Mesh(FISHG,SHINY);m.scale.setScalar(1.300);m.visible=false;VG.add(m);return{m,on:0}});
function evTickpi(dt){const an=inV(P.x,P.y,P.z)&&play,E=VE,t=now-E.von;
 if(NET.host){const da=plyr().some(p=>inV(p.x,p.y,p.z));if(!da)E.next=now+28;else if(E.bis>now||VBO.k)E.next=max(E.next,now+22);else if(now>E.next&&(S.vk|0)>0){E.next=now+55+Math.random()*35;let n;do n=floor(Math.random()*VENZ);while(n===E.art);act('vev',n,floor(Math.random()*1e5))}}
 E.nei=lerp(E.nei,E.bis>now&&E.art===0?sin(t*.95)*.30*min(1,(E.bis-now)/2):0,1-exp(-dt*3));
 if(abs(E.nei)>.01&&an&&P.mode<3){const v=E.nei*(P.mode===0?4:11)*dt;if(P.mode===0){const q={x:P.x+v,y:P.y,z:P.z,vx:0,vy:0,vz:0};aCollide(q,.42,1);P.x=q.x;P.z=q.z}else P.vx+=v}
 if(E.bis<now)return;
 if(E.art===1&&an&&P.mode===4&&t<5){P.vy+=17.500*dt;P.vy*=exp(-dt*.8);if(P.y>VY+20)P.vy=min(P.vy,-1);if(t+dt>=5){P.vy=-9;shake=.6;SFX.dumpf()}}
 if(E.art===3){const n=min(4,floor(t/4.200));if(an&&n!==E.n-1){E.n=n+1;toast(PSST[n]);SFX.ansage()}if(t>20.300&&E.ts!==E.von){E.ts=E.von;if(an){toast('PENG',1);SFX.ente();shake=.7;confetti(P.x,P.y+2,P.z,80,7);if(P.mode<3){P.vy=9;P.y+=.1;toAir(1)}inc('vpeng');gain(15);setTimeout(()=>toast('Selbstzerstörung beleidigt. Bitte neu starten.'),1500)}for(const o of VL)if(now-o.fl>9)vFlug(o,sin(o.i),cos(o.i))}}
 if(E.art===5){const k=floor(t/1.700),f=t/1.700-k,r=rng(E.saat+k*7),ziel=r()<.45?plyr().filter(p=>inV(p.x,p.y,p.z)&&p.y>VY-1).sort((a,b)=>a.id<b.id?-1:1)[k%max(1,plyr().length)]:null;if(k!==E.n){E.n=k;E.bz_=0;E.zx=ziel?ziel.x:VX+(r()-.5)*30;E.zz=ziel?ziel.z:VZ-15+r()*60}BLKR.visible=!E.bz_&&t<16;BLKR.position.set(E.zx,VY+.06,E.zz);BLKR.scale.setScalar(1.300-f*.5);if(f>.72&&!E.bz_&&t<16){E.bz_=1;blitz(E.zx,VY,E.zz);if(an&&P.y>VY-1&&hypot(P.x-E.zx,P.z-E.zz)<2.300){const a=atan2(P.x-E.zx,P.z-E.zz);hitMe(sin(a),cos(a),9,'Hatschi');P.blk=now+3}for(const o of VL)if(now-o.fl>9&&hypot(o.x-E.zx,o.z-E.zz)<2.500&&o.y>VY-1)vFlug(o,sin(k),cos(k))}}}
function fischTick(dt){const an=VE.art===4&&VE.bis>now;for(let i=0;i<FIRE.length;i++){const f=FIRE[i];if(an&&!f.on&&f.von!==VE.von&&now-VE.von>i*.55){const r=rng(VE.saat+i);Object.assign(f,{on:1,von:VE.von,x:VX-14+r()*24,z:VZ-18+r()*62,y:VY+26,vy:0,t:now+13});f.m.visible=true}if(!f.on)continue;f.vy-=16*dt;f.y+=f.vy*dt;const g=aFloor(f.x,f.z,f.y+.5);if(f.y<g+.2){f.y=g+.2;f.vy=abs(f.vy)*.35+1.500*Math.random()}f.m.position.set(f.x,f.y,f.z);f.m.rotation.set(sin(now*9+i)*.8,now*2+i,PI/2);
  if(play&&hypot(f.x-P.x,f.z-P.z)<1.100&&abs(f.y-P.y-.4)<1.300&&P.mode<5){f.on=0;S.fi++;inc('vfisch');gain(4);SFX.fish();dirty=true}if(f.t<now)f.on=0;f.m.visible=!!f.on}}

// ───────── Halbtax-Kontrolleure ─────────
const AUTGpi=merge([[RBX(1.300,2,1),'#d8202a',M4(0,1.300,0)],[RBX(1,.6,.06),hdr(.4,1.400,2),M4(0,1.750,.5)],[RBX(.7,.12,.08),'#14182a',M4(0,1.050,.5)],[cyl(.08,.08,.5,8),'#33405f',M4(0,2.500,0)],[RBX(3,.05,.24),'#c9d1dc',M4(0,2.760,0)]]);
const KONL=Array.from({length:7},(_,i)=>{const r=rigB(HUM[[4,7,0,5,4,1,7][i]]),a=mesh(AUTGpi,SHINY),z=mesh(merge([[new T.TorusGeometry(.36,.07,8,26),'#e2263f',M4(0,1.060,0,PI/2,.5,0,1,.8,1.300)],[RBX(.26,.2,.04),'#fff6e0',M4(.05,1.060,.33)],[RBX(.3,.36,.14),'#6b4526',M4(.34,.95,.1)],[RBX(.12,.3,.06),'#c9d1dc',M4(-.42,.98,.28)]]),SHINY);r.b.add(z);r.g.visible=a.visible=false;VG.add(r.g,a);return{i,r,a,st:0,x:0,y:VY,z:0,yaw:0,ph:0,sp:0,fl:-99,vx:0,vy:0,vz:0,sc:1}});
function kontrolle(){KONL.forEach((o,i)=>{const s=i%2?1:-1;Object.assign(o,{st:1,x:VX+s*14,z:VZ-14+i*8.500,y:VY,t0:now+i*1.400,cd:now+i*1.400+3,fl:-99,ub:0,tx:0,tz:0})})}
function konTick(dt){let n=0;for(const o of KONL){o.r.g.visible=o.a.visible=false;if(!o.st)continue;const f=now-o.fl;
  if(o.st===2){o.x+=o.dx*9*dt;o.z+=o.dz*9*dt;o.y=o.by+f*8-f*f*8;if(f>4){o.st=0;continue}o.r.g.visible=true;rigP(o,dt,{up:1,kick:1});continue}
  n++;const t=now-o.t0;if(t<0)continue;if(t<2.200){const k=t/2.200;o.r.g.visible=true;o.a.visible=true;o.a.position.set(o.x,VY+(1-k)**2*24,o.z);o.a.rotation.y=now*2;o.r.g.visible=k>.9;if(k>.9)rigP(o,dt,{});continue}
  if(NET.host||!NET.room){let b=null,bd=60;for(const p of plyr())if(inV(p.x,p.y,p.z)&&p.y>VY-1.500&&p.y<VY+2){const d=hypot(p.x-o.x,p.z-o.z);if(d<bd){bd=d;b=p}}const a=b?atan2(b.x-o.x,b.z-o.z):now*.5+o.i,v=b?bd>1.300?3.900:0:1.500;o.yaw+=adiff(a,o.yaw)*min(1,dt*7);o.sp=v;o.vx=sin(o.yaw)*v;o.vz=cos(o.yaw)*v;const x=o.x+o.vx*dt,z=o.z+o.vz*dt;if(aFloor(x,z,VY+.3)>VY-.5){o.x=x;o.z=z}aCollide(o,.4,1);o.y=VY}
  else if(o.n){o.x=lerp(o.x,o.n[0],min(1,dt*10));o.z=lerp(o.z,o.n[1],min(1,dt*10));o.yaw+=adiff(o.n[2],o.yaw)*min(1,dt*10);o.sp=3}
  o.r.g.visible=true;rigP(o,dt,{zeig:now>o.cd-1});blob(o.x,o.y,o.z,.42);
  if(play&&now>o.cd&&hypot(P.x-o.x,P.z-o.z)<1.600&&abs(P.y-o.y)<1.400&&!(P.safe>now)&&P.mode<3&&!(P.hb>now-4)){o.cd=now+6;sag_(o,pick(['Billett, bitte!','Das ist abgelaufen!','Halber Preis, halber Pinguin!']));SFX.klick();halbier('Gelocht!')}}
 if(VE.art===2&&VE.bis>now&&!n&&now-VE.von>3){VE.bis=now;if(inV(P.x,P.y,P.z)&&play){inc('vkoall');gain(50);toast('Alle Kontrolleure über Bord!',1);SFX.up()}}
 if((VE.art!==2||VE.bis<now)&&n)for(const o of KONL)if(o.st===1){o.st=2;o.fl=now;o.by=o.y;o.dx=o.x<VX?-1:1;o.dz=0;sag_(o,'Feierabend!')}}
function halbier(t){P.hb=now+9;SFX.schnipp();puff(P.x,P.y+.6,P.z,18,2,2);toast(t,1);inc('vhalb')}

// ───────── Hugo gross, Thunos ─────────
const GRUEpi=faerb(held('#6a3fb0',0,[[cyl(.46,.44,.2,26),'#6a3fb0',M4(0,.24,0)],[RBX(.5,.05,.05),'#0f2f18',M4(0,1.310,.24,0,0,0)],...[-1,1].map(s=>[RBX(.16,.04,.05),'#0f2f18',M4(s*.11,1.270,.28,0,0,s*-.4)])]),q=>{const l=q.r*.3+q.g*.5+q.b*.2;if(l<.25&&!(q.r>q.g*1.600&&q.b>q.g*1.600)){q.r=.05+l*.2;q.g=.30+l;q.b=.07+l*.2}});
const THUN=faerb(held('#8a5bc0',0,null),q=>{const l=q.r*.3+q.g*.5+q.b*.2;if(l<.25){q.r=.23+l;q.g=.10+l*.4;q.b=.36+l}else if(l>.6){q.r*=.80;q.g*=.62;q.b*=.95}}),THT=mesh(merge([[new T.SphereGeometry(.35,24,12,0,TAU,0,PI*.44),'#d8a21c',M4(0,1.160,-.04,-.15)],[cyl(.27,.31,.13,24),'#c8202a',M4(0,1.480,-.08,-.15)],[RBX(.4,.03,.2),'#14182a',M4(0,1.440,.2,.1)],...[-2,-1,0,1,2].map(i=>[RBX(.03,.12,.03),'#4a2a6a',M4(i*.055,.93,.3-abs(i)*.012)]),[RBX(.62,.1,.5),'#d8a21c',M4(0,.88,0)],[TUB([[.3,.95,0],[.05,.65,.42],[-.35,.4,.3]],.03,12,6),'#6b4526'],[RBX(.26,.22,.13),'#6b4526',M4(-.42,.36,.28,0,-.6)]]),SHINY);THUN.u.b.add(THT);
// Topfhandschuh mit sechs Güetzli
const HANG=mesh(merge([[LOFT([[-.35,.24,.2,0],[-.1,.4,.26,0],[.2,.46,.28,0],[.4,.3,.2,0]],16).rotateX(PI/2),'#d8a21c',M4(0,-.5,0)],[sph(12,8),'#d8a21c',M4(.24,-.42,0,0,0,.5,.09,.18,.09)],[cyl(.17,.17,.1,18),'#c8202a',M4(0,-.18,0)]]),SHINY);THUN.u.R.add(HANG);const HKEK=[0,1,2,3,4,5].map(i=>{const m=mesh(merge([[cyl(.055,.055,.04,12),BULB[i%5]]]),GLOW,false);m.position.set(-.12+i%3*.12,-.52-floor(i/3)*.14,.16);m.rotation.x=PI/2;HANG.add(m);return m});
const VBO={k:0,x:0,y:0,z:0,yaw:0,st:0,t:0,hp:0,sp:0,mini:0},TIK=Array.from({length:9},()=>{const m=mesh(merge([[RBX(.7,.05,.34),'#fff6e0'],[RBX(.12,.06,.34),'#e2263f',M4(.24,0,0)]]),HFM);m.visible=false;VG.add(m);return{m,t:0}});
function bossLos(k){Object.assign(VBO,{k,st:0,t:now+2,hp:k===1?3:k===3?6:5,n:0,x:VX+(k===1?-2:0),z:k===1?VZ-2:VZ+clamp(P.z-VZ+(P.z-VZ>14?-9:9),-16,45),y:k===1?VU:VY,yaw:PI,sp:0,mini:0,hit:-9});P.vbx=0;if(k===1){SFX.squawk();shake=.6;sag_(VBO,'HUGO PLATT!',3.600);toast('Ausweichen. Wenn ihm schwindlig ist: klapsen!',1)}else{SFX.donner();if(k===2){sag_(VBO,'Alles zum halben Preis!',4.600);toast('Hebt er den Handschuh, klaps zu!',1)}}}
function bossEnd(t){VBO.k=0;for(const q of TIK){q.t=0;q.m.visible=false}if(t)toast(t)}
function bossHit(){const o=VBO,dx=P.x-o.x,dz=P.z-o.z,d=hypot(dx,dz)||1;if(!o.k||o.mini||d>(o.k===1?3.300:3.900)||abs(P.y-o.y)>3)return false;P.yaw=atan2(-dx,-dz);
 if(o.st===2){o.hp--;o.hit=now;o.st=3;o.t=now+(o.k===1?1.200:2);SFX.slap();SFX.klatsch();shake=.35;puff(o.x,o.y+2.500,o.z,40,5,5);if(o.k!==1){const i=o.hp;confetti(o.x,o.y+4,o.z,20,5);toast(o.k===3?(i?'Er wackelt! Noch '+i+'.':'KLATSCH!'):i?'Ein Güetzli weniger! Noch '+i+'.':'Das letzte Güetzli!',1);sag_(o,pick(['Mein Rabatt!','Nicht das mit Zimt!','Das war limitiert!']),4.600)}else toast(o.hp?'Noch '+o.hp+' Mal!':'Puh.',1);if(o.hp<=0)bossSieg();return true}
 SFX.slap();if(o.k===1){sag_(o,'HUGO KITZLIG!',3.600)}else sag_(o,pick(['Kein Anschluss.','Bitte hinten anstehen.','Dafür reicht dein Billett nicht.']),4.600);hitMe(dx/d,dz/d,8,o.k===1?'Hugo':'Thunos');return true}
function bossSieg(){const o=VBO;if(o.k===3){robSieg();return}if(o.k===1){inc('vhugo');gain(70);puff(o.x,o.y+1,o.z,60,5,5);SFX.up();bossEnd();VHD[3].fl=now;setTimeout(()=>{sag_(VHD[3],'Entschuldigung. Wessen Hose ist das?',2);toast('Zurück zum Käpt’n.')},900)}
 else{o.mini=now;o.t=now+7;inc('vboss');gain(200);sag_(o,'Dann schnippe ich eben OHNE Güetzli!',4.600);act('vsieg')}}
function tiket(dx,dz,s){const q=TIK.find(q=>q.t<=0);if(q)Object.assign(q,{t:2.600,x:VBO.x+dx*1.500,y:VBO.y+.9,z:VBO.z+dz*1.500,vx:dx*s,vz:dz*s})}
function bossTickpi(dt){const o=VBO;for(const q of TIK){if(q.t<=0)continue;q.t-=dt;q.x+=q.vx*dt;q.z+=q.vz*dt;q.m.visible=q.t>0;q.m.position.set(q.x,q.y,q.z);q.m.rotation.y=now*14;if(q.t>0&&hypot(q.x-P.x,q.z-P.z)<.95&&abs(P.y+.6-q.y)<.9){q.t=0;q.m.visible=false;const l=hypot(q.vx,q.vz)||1;hitMe(q.vx/l,q.vz/l,7,'Billett')}}
 if(!o.k)return;if(!play||!inV(P.x,P.y,P.z)||P.mode===55||o.k===1&&P.y>VY-1){P.vbx=(P.vbx||0)+dt;if(P.vbx>7){bossEnd(o.k===1?'Hugo tobt weiter. Unten in der Halle.':'Thunos wartet auf dem Deck.');P.vbx=0}return}P.vbx=0;
 if(o.mini){const t=now-o.mini;o.sp=0;if(t>1.200&&!o.s1){o.s1=1;SFX.schnipp();sag_(o,'Oh.',3)}if(t>2.600&&o.s1<2){o.s1=2;SFX.schnipp();sag_(o,'Oh nein.',2)}if(t>4&&o.s1<3){o.s1=3;SFX.schnipp();sag_(o,'(piep)',1)}if(now>o.t){o.s1=0;bossEnd('Käpt’n Klappe stellt ihn in ein Konfiglas.')}return}
 const dx=P.x-o.x,dz=P.z-o.z,d=hypot(dx,dz)||1,geh_=(v,x0,x1,z0,z1)=>{o.sp=v;o.yaw+=adiff(atan2(dx,dz),o.yaw)*min(1,dt*4);o.x=clamp(o.x+sin(o.yaw)*v*dt,VX+x0,VX+x1);o.z=clamp(o.z+cos(o.yaw)*v*dt,VZ+z0,VZ+z1);const q={x:o.x,y:o.y,z:o.z,vx:0,vy:0,vz:0};aCollide(q,1.200,1);o.x=q.x;o.z=q.z};
 if(o.k===1){ // Hugo: rennen, Faust, schwindlig
  if(o.st===0){geh_(now<o.t-1?0:4.700+(3-o.hp)*.4,-14.500,14.500,-20.500,8.500);if(d<2.900&&now>o.t-1){o.st=1;o.t=now+.75;o.sp=0;sag_(o,pick(['HUGO KLATSCH!','HUGO PATSCH!']),3.600)}}
  else if(o.st===1){if(now>o.t){shake=.55;SFX.dumpf();SFX.crash();const hx=o.x+sin(o.yaw)*1.900,hz=o.z+cos(o.yaw)*1.900;puff(hx,o.y+.2,hz,40,6,4);if(hypot(P.x-hx,P.z-hz)<2.300&&P.y<o.y+1.100)hitMe(dx/d,dz/d,12,'Hugo');o.st=2;o.t=now+2.600;sag_(o,'Hugo … schwindlig …',3.600)}}
  else if(now>o.t){o.st=0;o.t=now+1}}
 else{ // Thunos: gehen, Billette werfen, schnippen
  if(o.st===0){geh_(d>3?2.700:0,-15,5,-17,46);if(now>o.t){if(o.n++%2){o.st=2;o.t=now+2.300;o.sp=0;SFX.oerk();sag_(o,o.k===3?'BITTE … WARTEN …':'Und jetzt … die Hälfte!',o.k===3?6:4.600)}else{o.st=1;o.t=now+1.500;o.b=0;o.sp=0}}}
  else if(o.st===1){o.yaw+=adiff(atan2(dx,dz),o.yaw)*min(1,dt*5);if(o.b<3&&now>o.t-1.200+o.b*.35){o.b++;for(const w of o.hp<4?[-.28,0,.28]:[0]){const a=atan2(dx,dz)+w;tiket(sin(a),cos(a),12)}SFX.swing()}if(now>o.t){o.st=0;o.t=now+1.800}}
  else if(o.st===2){if(o.k===3&&now<FIN.ok){o.st=0;o.t=now+.6}else if(now>o.t){o.st=0;o.t=now+2.200;act('vschn')}}
  else if(now>o.t){o.st=0;o.t=now+1.400}}}
function bossBild(dt){let b=VBO.k?VBO:null;if(!b)for(const r of remotes.values())if(r.av&&r.av.b){b=r.av.b;break}
 GRUEpi.visible=!!b&&b.k===1;THUN.visible=!!b&&b.k===2;ROBO.visible=!!b&&b.k===3;if(!b)return;if(b.k===3){robBild(b,dt);return}const g=b.k===1?GRUEpi:THUN,z=b.st;let s=b.k===1?1.500+.42*b.hp:2.700;if(b.mini)s*=[1,.5,.22,.08][min(3,b.s1|0)];const hh=g.u.hh=lerp(g.u.hh||s,s,min(1,dt*9));posePenguin(g,0,b.sp||0,0,0,dt,now);g.scale.setScalar(hh);g.position.set(b.x,b.y,b.z);g.rotation.set(0,b.yaw,z===3||b.k===1&&z===2?sin(now*7)*.18:0);blob(b.x,b.y,b.z,.6*hh);
 if(b.k===1&&z===1){g.u.L.rotation.set(-2.800,0,.3);g.u.R.rotation.set(-2.800,0,-.3)}if(b.k===2){if(z===2||b.mini)g.u.R.rotation.set(-2.700,0,-.25+sin(now*30)*.06);HKEK.forEach((m,i)=>m.visible=i<(b.mini?0:b.hp+1));if(z===2&&Math.random()<dt*30)puff(b.x+rnd(-1,1),b.y+4.500,b.z+rnd(-1,1),1,1,1)}
 if(b.k===1&&z===2&&Math.random()<dt*8)puff(b.x+sin(now*5),b.y+hh*1.500,b.z+cos(now*5),1,.3,.3)}

// ───────── Kapitel ─────────
const KEKP=[[29,5,28],[12.500,10.300,-8],[-29,5,-28],[-14.700,-6.500,20.400],[9,-6.600,25.500],[0,1,57]],KEKG=merge([[cyl(.42,.42,.13,26),'#c98f52'],...[0,1,2,3,4].map(i=>[SPH,'#4a2a16',M4(cos(i*1.300)*.24,.07,sin(i*1.300)*.24,0,0,0,.06)]),[new T.TorusGeometry(.42,.03,6,28),hdr(3,1.800,.4),M4(0,0,0,PI/2)]]),KEK=KEKP.map(([x,y,z],i)=>{const m=mesh(KEKG,SHINY);m.position.set(VX+x,VY+y,VZ+z);VG.add(m);return{i,m,x:VX+x,y:VY+y,z:VZ+z}});
const KAPI=()=>vW(10.600,-6);
const VKA=[
 {t:'Eine Wolke mit Motor',o:KAPI,h:'Geh die Treppe hinauf auf die Brücke. Dort steht der Käpt’n.'},
 {t:'Bitte aufwachen',k:'vcrew',n:5,o:()=>vW(0,10),a:['Halt! Wer da? Ich habe alles im Blick! … Wo bist du?','Ich bin Käpt’n Klappe. Ich habe beide Augen für die Freiheit gegeben. Also zugemacht. Es ist mir zu hell.','Das ist der Klapsträger. Und wir sind die ABKLATSCHER. Die grössten Helden, die gerade Zeit hatten.','Du willst mitmachen? Dann weck die Mannschaft. Fünf Leute. Klaps sie. Keine Angst wegen der Kante, sie kommen wieder.'],h:'Klaps fünf Leute der Mannschaft.'},
 {t:'Entenflug',k:'vring',n:6,o:()=>vW(...VPAD[1]),a:['Ich habe Schreie gehört. Fröhliche. Gut.','Jetzt die Flugprüfung. Dosenmann hat unsere Jets gebaut. Aus dem, was da war. Es war Badewannenzeug da.','Setz dich in eine Ente und flieg durch sechs Ringe rund ums Schiff.'],h:'Steig auf dem Deck in einen Entenjet und flieg durch sechs Ringe.'},
 {t:'Deckel drauf',k:'vzie',n:8,o:()=>vW(-9,1.500),a:['Etwas hat gequietscht. Die ganze Zeit. Bestanden.','Unten in der Halle übt Captain Cervelat. Er leiht dir einen Pfannendeckel.','Schau in Richtung der Ziele und klaps. Der Deckel findet den Rest selber. Er ist klüger als der Captain.'],h:'Triff in der Halle acht Zielscheiben. Deckel oder Flosse, beides zählt.'},
 {t:'Bitte nicht reizen',k:'vhugo',n:1,o:()=>vW(-8,24),a:['Hast du den Knall gehört? Nein? Dann kommt er noch.','Hugo ist unser Stärkster. Er ist sehr klein und sehr nett. Ausser man klapst ihn.','Jemand muss herausfinden, wie man ihn wieder klein bekommt. Er wohnt im Labor. Viel Glück. Ich gehe nicht mit.'],h:'Klaps Hugo im Labor. Dann weich in der Halle seiner Faust aus und klaps ihn, wenn ihm schwindlig ist. Dreimal.'},
 {t:'Billett, bitte',k:'vkon',n:7,o:()=>vW(0,14),a:['Er hat sich bei dir entschuldigt? Bei mir nie.','Alarm! Rote Automaten am Himmel! Sagt der Praktikant.','Das sind Kontrolleure. Sie gehören zu THUNOS, dem Titan aus Thun. Er will alles auf der Welt halbieren. Er nennt es Halbtax.','Wen sie lochen, der wird halb so gross. Klaps sie über Bord!'],h:'Klaps sieben Kontrolleure weg. Sie landen auf dem Deck.'},
 {t:'Sechs Güetzli',k:'vkek',n:6,o:()=>{const k=KEK.find(k=>!((S.vm|0)>>k.i&1));return k?[k.x,k.z]:KAPI()},a:['Gelocht, aber glücklich. So mag ich meine Leute.','Thunos braucht die sechs Ewigkeitsgüetzli. Mit denen schnippt er, und alles ist halb. Halbe Fische. Halbe Klapse!','Wir haben sie an Bord versteckt. So gut, dass wir sie nicht mehr finden.','Über den Rotoren trägt dich der Wind hinauf. Das ist nicht erlaubt. Also los.'],h:'Finde die sechs Güetzli am und auf dem Schiff. Die Rotoren schleudern dich hoch.'},
 {t:'Thunos',k:'vboss',n:1,o:()=>vW(0,32),a:['Alle sechs! Leg sie in die Dose. In die offene Dose. Neben das offene Fenster.','… Warum ist es plötzlich so ruhig? Und warum riecht es nach Lebkuchen?','THUNOS! Er steht auf dem Deck! Er hat einen Topfhandschuh und einen Plan!','Wenn er den Handschuh hebt, klaps ihn. Vorher nützt es nichts. Hat mir die Pflanze gesagt.'],h:'Stell Thunos auf dem Deck. Klaps ihn, wenn er den Handschuh hebt. Fünfmal.'},
 {t:'Kebab',k:'vkeb',n:1,o:()=>vW(9,25.500),a:['Er hat sich selbst halbiert? Dreimal? Er wohnt jetzt in einem Konfiglas. Mit Halbtax für die halbe Miete.','Du bist ab sofort eine Abklatscherin. Oder ein Abklatscher. Ich sehe es ja nicht.','Da, ein Umhang. Und jetzt gehen wir essen. Alle zusammen. Niemand redet dabei. Das ist Tradition.'],h:'Die Abklatscher essen in der Kantine. Käpt’n Klappe hat immer Alarm für dich.'}];
const vC=()=>VKA[S.vk|0]||VKA[0],vN=()=>{const k=vC();return k.k?min(k.n,max(0,(S.s[k.k]||0)-(S.vb|0))):0},vF=()=>{const k=vC();return!!k.k&&vN()>=k.n},vK_=k=>vC().k===k&&(S.s[k]||0)-(S.vb|0)<=vC().n;
function vGo(n){S.vk=n;const k=VKA[n];S.vb=k.k?S.s[k.k]||0:0;if(n===6)S.vm=0;dirty=true;toast(k.t,1);setTimeout(()=>{if(S.vk===n)toast(k.h)},1000)}
const vZiel=()=>vF()?KAPI():vC().o(),vText=()=>{const k=vC();return['Klapsträger, Kapitel '+((S.vk|0)+1)+': '+k.t,vF()?'Geschafft. Jetzt zu Käpt’n Klappe auf die Brücke.':k.h+(k.n>1?' '+vN()+' von '+k.n+'.':'')]};
function kapRede(){const n=S.vk|0,h=VHD[0];P.yaw=atan2(h.x-P.x,h.z-P.z);const Z=VKA.length-1;if(n===0||n<Z&&vF()){gain([40,60,80,80,100,100,120,300,60,100,100,120,140,140,500][n]);rede('Käpt’n Klappe',VKA[n+1].a,()=>{vGo(n+1);if(n===4)act('vev',2,0);if(n===14){S.pts+=3;inc('vende2');toast('Drei Fähigkeitspunkte');confetti(P.x,P.y+2,P.z,90)}if(n+1===11)act('vev',7,floor(Math.random()*1e5));if(n+1===12)act('vev',6,1);if(n===7){S.pts+=3;inc('vende');toast('Drei Fähigkeitspunkte');confetti(P.x,P.y+2,P.z,90);ziehAn(23)}});return}
 if((n===11||n===12)&&VE.bis<now){rede('Käpt’n Klappe',[n===11?'Schon wieder du? Warst du nicht eben draussen? Und drinnen? Und an der Decke?':'Er kommt nochmals. Er hat Heimweh nach uns.'],()=>act('vev',n===11?7:6,floor(Math.random()*1e5)));return}
 if(n===5&&VE.bis<now){rede('Käpt’n Klappe',['Noch '+(vC().n-vN())+'. Ich höre sie kommen. Oder das ist mein Magen.'],()=>act('vev',2,0));return}
 if(n<Z){const k=vC();rede('Käpt’n Klappe',[k.h,...(k.n>1?[vN()+' von '+k.n+'. Ich zähle mit den Fingern. Ich habe keine Finger.']:[])]);return}
 rede('Käpt’n Klappe',[pick(['Alles ruhig. Zu ruhig. Praktikant! ALARM!','Ich sehe schwarz. Wie immer. ALARM!','Thunos klopft ans Glas. Er will den Deckel offen.'])],()=>{if(VE.bis<now)act('vev',floor(Math.random()*VENZ),floor(Math.random()*1e5))})}

// ───────── Fähigkeiten, die überall wirken ─────────
function dSchub(dt){const v=rk('schub');if(!v||!I.jp||P.mode!==4||P.airT<.12||(P.dsn|0)>=v||P.kd||P.ab&&0)return;P.dsn=(P.dsn|0)+1;P.vy=max(P.vy,0)+7.500+v*.7;P.vx+=sin(camYaw)*I.y*4;P.vz+=cos(camYaw)*I.y*4;P.launch=false;SFX.rakete();inc('vschub');puff(P.x,P.y,P.z,18,2.500,-3)}
function heldL(){const v=rk('held');if(!v||P.vy>-12.500||P.kd||P.mode!==4)return false;P.hlp=now+.9;P.vx=P.vz=0;P.tp=P.tr=0;P.pitch=P.roll=0;shake=.55;SFX.dumpf();SFX.crash();for(let i=0;i<20;i++)puff(P.x+sin(i/20*TAU)*(1.500+v),P.y+.2,P.z+cos(i/20*TAU)*(1.500+v),1,3,2);inc('vland');gain(5);toast(pick(['Heldenlandung!','Das geht auf die Knie.','Eindrücklich. Und schmerzhaft.']),1);welle(2.800+v*1.200,3+v*2,'Druckwelle');return true}
const kette_v=kette;kette=function(n){kette_v(n);if(KET.n>=7&&rk('wut')&&!(P.wut>now)&&now>(P.wuW||0)){P.wut=now+6+rk('wut')*2;P.wuW=P.wut+25;SFX.donner();shake=.5;toast('KLAPSWUT!',1);inc('vwut')}if(KET.n===5&&rk('team')&&now>(P.teW||0)){P.teW=now+75-rk('team')*12;act('vte',r2(P.x),r2(P.y),r2(P.z));inc('vteam')}};
const TEA=[[1,'#ffd23d'],[2,'#f4f6ff'],[4,'#e2263f'],[5,'#8a5bc0']].map(([i])=>{const h=VHD[i],o=makePenguin(2,h.o.u.color,0),zu=h.o.u.b.children.at(-1);o.u.s.visible=false;o.u.b.add(mesh(zu.geometry,SHINY));o.visible=false;scene.add(o);return{o,i,x:0,y:0,z:0,yaw:0}}),TE_={t:-99,my:0};
function teamLos(x,y,z,my){Object.assign(TE_,{t:now,my,h:0});TEA.forEach((o,i)=>{const a=i/4*TAU+.6;o.x=x+cos(a)*2.600;o.z=z+sin(a)*2.600;o.y=y;o.sl=0;o.o.visible=true});if(hypot(P.x-x,P.z-z)<60){toast('Abklatscher, sammeln!',1);SFX.ansage();SFX.donner()}}
function teamTick(dt){const t=now-TE_.t;if(TE_.kr>now){kreisB(dt);return}if(t>10){if(TEA[0].o.visible)for(const o of TEA){o.o.visible=false;puff(o.x,o.y+1,o.z,14,3,4)}return}TEA.forEach((o,i)=>{const f=min(1,t/.8),raus=t>9?(t-9)*22:0;let g=o.y;if(t>1&&t<9&&TE_.my){if(!o.zl||o.zl.o.fl&&(o.zl.o.fl>now||now-o.zl.o.fl<3)||Math.random()<dt*.3){o.zl=ziele(o.x,o.y,o.z,16)[i%3]||ziele(o.x,o.y,o.z,16)[0]||null}}const z=t>1&&t<9?TE_.my&&o.zl?o.zl.o:{x:P.x+sin(now+i*2)*3,z:P.z+cos(now+i*2)*3}:null;let sp=0;if(z){const dx=z.x-o.x,dz=z.z-o.z,d=hypot(dx,dz)||1;if(d<30){o.yaw=atan2(dx,dz);if(d>1.300){sp=7;o.x+=dx/d*sp*dt;o.z+=dz/d*sp*dt}else if(TE_.my&&o.zl&&now>o.sl){o.sl=now+.9;o.o.u.slap=.3;o.zl.hit(dx/d,dz/d);TE_.h++;gain(4);o.zl=null}}g=gl(o.x,o.z,o.y+1);if(g>-50)o.y=max(g,0)}
  posePenguin(o.o,t<.8||raus?4:0,sp,0,0,dt,now);o.o.position.set(o.x,o.y+(1-f)**2*26+raus,o.z);o.o.rotation.y=o.yaw;blob(o.x,o.y,o.z,.6)})}

// ───────── Klapsen, Taste E, Ereignisse ─────────
const vNah=(o,R,H_=2.600)=>{const dx=o.x-P.x,dz=o.z-P.z,d=hypot(dx,dz);return d<R&&abs(o.y-P.y)<H_&&(d<1||(dx*sin(P.yaw)+dz*cos(P.yaw))/d>.15)};
function vSlap0(){if(P.mode===59){sWeiche();return true}if(P.mode===56)return true;if(P.mode===57){strahl();return true}if(P.mode!==55)return false;if(P.slapCd>0)return true;P.slapCd=.32;SFX.ente();const s=sin(P.yaw),c=cos(P.yaw),v=P.jv+13;act('ven',r2(P.x+s*2.400),r2(P.y+.4),r2(P.z+c*2.400),r2(s*v),r2(P.vy*.4-2),r2(c*v));return true}
function slapWut(){if((P.gr||1)>1.500&&(rk('quell')>2||P.grB>now)&&!(P.wut>now||P.tk>now)&&welle(2.200*P.gr,8,'Rundumklaps'))return true;if(P.wut>now||P.tk>now){const n=welle(P.wut>now?5:4.200,8,P.tk>now?'Blitzklaps':'HAU DRAUF');if(P.tk>now){blitz(P.x+sin(P.yaw)*2,P.y,P.z+cos(P.yaw)*2)}if(n)return true}return false}
function slapV(){
 if(inV(P.x,P.y,P.z)){if(bossHit()||slapV2())return true;const l=o=>{const x=o.x-P.x,z=o.z-P.z,d=hypot(x,z)||1;return[r2(x/d),r2(z/d)]};
 for(const o of KONL)if(o.st===1&&now-o.t0>2.200&&vNah(o,2.700)){act('vks',o.i,...l(o));return true}
 for(const o of VL)if(now-o.fl>5&&vNah(o,2.700)){act('vsl',o.i,...l(o));inc('vcrew');gain(6);kette('Mannschaft');if(vK_('vcrew'))toast('Geweckt: '+vN()+' von 5');return true}
 for(const h of VHD)if(h.o.visible&&vNah(h,2.400)){SFX.slap();h.fl=now;puff(h.x,h.y+1,h.z,12,3,3);inc('vheld');if(h.k==='hugo'){sag_(h,'Oh nein. Oh nein oh nein.',2);if(!VBO.k)setTimeout(()=>{if(inV(P.x,P.y,P.z))fade(()=>{P.x=VX+4;P.z=VZ-12;P.y=VU;P.vx=P.vz=0;P.mode=0;P.yaw=0;camYaw=0;camInit=false;bossLos(1)})},900)}else{sag_(h,pick(VSPR[h.k]),2.300);if(h.k==='heid'&&VE.bis<now&&Math.random()<.3)act('vev',5,floor(Math.random()*1e5));if(h.k==='cerv')setTimeout(()=>{if(inV(P.x,P.y,P.z)){SFX.deckel();hitMe(-l(h)[0],-l(h)[1],9,'Abgeprallt')}},260)}return true}
 for(const o of VZI)if(o.w<now&&vNah(o,2.400)){act('vzi',o.i);return true}
 for(const m of ENTP)if(hypot(m.position.x-P.x,m.position.z-P.z)<2.600&&abs(P.y-VY)<2){SFX.ente();m.userData.q=now;return true}}
 else if(!S.s.vda&&hypot(P.x-GRP[0],P.z-GRP[1])<2.500&&GRG.visible&&abs(P.y-GRY)<4){SFX.deckel();return true}
 return false}
function klopfer(){P.yaw=atan2(VKLO[0]+VX-P.x,VKLO[1]+VZ-P.z);if((S.vk|0)>=8){P.tk=now+30;inc('vwuer');blitz(P.x,P.y,P.z);SFX.donner();toast('WÜRDIG! Dreissig Sekunden Blitzklapse.',1);return}SFX.klatsch();inc('vunw');toast(pick(['Nicht würdig.','Er klebt. Oder du bist nicht würdig.','Komm wieder, wenn du geputzt hast.']),1);KLOP.userData.w=now+.6;hitMe(-sin(P.yaw),-cos(P.yaw),10,'Vom Teppichklopfer verklopft')}
function abwurf(i){const q=VZL[i];if(!q.ok()){SFX.no();toast('Da warst du noch nie. Der Schacht klemmt.');return}SFX.gate();SFX.whoosh();inc('vabw');fade(()=>{P.x=q.x+rnd(-3,3);P.z=q.z;P.y=max(0,H(q.x,q.z))+85;if(q.x>165)P.y=max(P.y,HB(q.x,q.z)+70);P.vx=P.vz=0;P.vy=-4;P.mode=4;P.yaw=0;camYaw=0;camInit=false;toAir(1);P.safe=now+3;toast('Abwurf über '+q.n+'!',1);SFX.squawk()})}
function vCtx(){const m=P.mode;{const q=vCtx2();if(q!==undefined)return q}if(m===54)return null;if(m===55)return{t:'vaus',f:()=>jetRaus(0)};if(m>1)return undefined;
 if(GRG.visible&&abs(P.y-GRY)<4&&hypot(P.x-GRP[0],P.z-GRP[1])<2.400)return{t:'vgreif',f:vHoch};
 if(!inV(P.x,P.y,P.z))return undefined;const x=P.x-VX,z=P.z-VZ,y=P.y-VY,n=(q,r,h)=>hypot(x-q[0],z-q[1])<r&&abs(y-h)<1.600;
 if(!VBO.k&&hypot(P.x-VHD[0].x,P.z-VHD[0].z)<2.600&&abs(P.y-VHD[0].y)<2)return{t:'rede_',k:'vk',f:kapRede};
 if(n(VRUD,2,3.600))return VE.bis>now?null:{t:'vruder',f:()=>{act('vev',0,0);inc('vrud');gain(8)}};if(n(VSEL,1.900,3.600))return VE.bis>now?null:{t:'vselb',f:()=>act('vev',3,0)};
 if(n(VKLO,2.900,-8))return now<(P.safe||0)?null:{t:'vklo',h:1.200,f:klopfer};
 for(const[i,q]of VCHU.entries())if(n(q,1.900,-8))return{t:'vab',k:i,f:()=>abwurf(i)};
 for(const[i,q]of VPAD.entries())if(n(q,2.900,0))return{t:'vjet',k:i,f:()=>jetRein(i)};
 if((S.vk|0)===7&&!vF()&&!VBO.k&&n([0,32],9,0))return{t:'vthu',f:()=>bossLos(2)};
 if((S.vk|0)>=8&&!VBO.k&&n([0,-17],3,0))return{t:'vthu',f:()=>bossLos(2)};
 if(n([12.500,17.500],2.600,-8))return now<(P.dow||0)?null:{t:'vdoe',f:()=>{P.dow=now+25;S.en=min(magen(),S.en+60);SFX.eat();inc('vdoe');gain(10);toast(pick(['Kebab. Mit allem. Auch mit Fisch.','Scharf! Sehr scharf!']));dirty=true}};
 return null}
function vModes(dt,mv){if(P.mode===59){sLore(dt,mv);return}if(P.mode===60){maulGang(dt,mv);return}if(P.mode===61){nSwim(dt,mv);return}if(P.mode>57){grModes(dt);return}if(P.mode===56){radTick(dt);return}if(P.mode===57){anzTick(dt,mv);return}if(P.mode===54)greifTick(dt);else jetTickpi(dt,mv)}
const ev20=onEvent;onEvent=(e,by)=>{const[k,a,b,c,d,f,g]=e,my=by===NET.me;
 if(k==='vsl'){const o=VL[num(a,0,VL.length-1)|0];if(now-o.fl>5&&vFlug(o,num(b,-1,1),num(c,-1,1))&&my){inc('vbord');toast('Mann über Bord!',1)}}
 else if(k==='vks'){const o=KONL[num(a,0,6)|0];if(o.st!==1)return;o.st=2;o.fl=now;o.by=o.y;o.dx=num(b,-1,1);o.dz=num(c,-1,1);sfxAt('slap',o.x,o.z);sag_(o,pick(['Das kostet hundert Franken!','Mein Locher!','Ich will Ihren Namen!']));if(my){inc('vkon');gain(12);kette('Schwarzgefahren')}}
 else if(k==='vzi'){const o=VZI[num(a,0,7)|0];if(o.w>now)return;o.w=now+9;sfxAt('deckel',o.x,o.z);puff(o.x,o.y+1.300,o.z,12,3,3);if(my){inc('vzie');gain(5);if(vK_('vzie'))toast('Ziel '+vN()+' von 8')}}
 else if(k==='vev')vStart(a,b,my)
 else if(k==='ven')ente_(num(a,-220,575),num(b,-2,300),num(c,-570,1300),num(d,-60,60),num(f,-30,30),num(g,-60,60),my)
 else if(k==='vdk'){const r=remotes.get(by),o=my?P:r;if(!o)return;const p=[[o.x,o.y+.9,o.z]];for(let i=1;i+2<e.length&&i<19;i+=3)p.push([num(e[i],-220,575),num(e[i+1],-80,300),num(e[i+2],-570,1300)]);p.push([...p[0]]);const q=DEK[dki=(dki+1)%5];Object.assign(q,{p,t:0,i:0});q.m.visible=true;sfxAt('swing',o.x,o.z)}
 else if(k==='vte')teamLos(num(a,-220,575),num(b,-80,300),num(c,-570,1300),my)
 else if(k==='vschn'){if(!inV(P.x,P.y,P.z))return;SFX.schnipp();vHalb=now+9;shake=.3;if(my||Math.random()<.5)halbier('Halbtax!');else toast('Die andere Hälfte wurde halbiert.')}
 else if(k==='vsieg'){vHalb=0;if(inV(P.x,P.y,P.z)){confetti(P.x,P.y+3,P.z,70,7);if(!my)toast('Thunos ist besiegt!',1)}}
 else ev20(e,by)};

// ───────── Abgleich, Aussehen, Karte, Takt ─────────
const vPack=()=>{const b=VBO.k?[VBO.k,r2(VBO.x),r2(VBO.y),r2(VBO.z),r2(VBO.yaw%TAU),VBO.st,VBO.hp,VBO.mini?1+(VBO.s1|0):0]:0,k=NET.host&&VE.art===2&&VE.bis>now?KONL.map(o=>[r2(o.x),r2(o.z),r2(o.yaw%TAU)]):0,w=(P.wut>now?1:0)|(P.hb>now?2:0)|(P.tk>now?4:0)|(P.hlp>now?8:0)|(P.blk>now?16:0);return w||b||k?[w,b,k]:null};
function vSync(){for(const r of remotes.values()){const p=NET.room&&NET.room.peers().find(p=>p.peer===r.id),a=p&&p.presence&&p.presence.av;if(!Array.isArray(a)){r.av=null;continue}const b=a[1];r.av={w:num(a[0],0,31)|0,b:Array.isArray(b)?{k:num(b[0],1,3)|0,x:num(b[1],VX-50,VX+60),y:num(b[2],VY-30,VY+50),z:num(b[3],VZ-70,VZ+70),yaw:num(b[4],-9,9),st:num(b[5],0,3)|0,hp:num(b[6],0,6)|0,mini:num(b[7],0,4)>0,s1:num(b[7],0,4)-1,sp:2}:null};if(r.id===NET.hostId&&Array.isArray(a[2]))a[2].slice(0,7).forEach((q,i)=>{if(Array.isArray(q))KONL[i].n=[num(q[0],VX-50,VX+60),num(q[1],VZ-70,VZ+70),num(q[2],-9,9)]})}}
function vPose(o,m,s,w,pt,rl){const u=o.u,f=(w&1?1.750:1)*(w&2?.5:1);if(f!==1||u.v9){u.vf=lerp(u.vf||1,f,.2);u.v9=f!==1||abs(u.vf-1)>.02;const q=u.v9?u.vf:1;u.tilt.scale.setScalar(q);u.tilt.position.y=u.my*q}
 if(m===55&&!u.ent){u.ent=mesh(ENTG,SHINY);o.add(u.ent)}if(u.ent){u.ent.visible=m===55;if(m===55){u.ent.scale.setScalar(1/s);u.ent.position.set(0,-1.350/s,0);u.ent.rotation.set(-pt,0,rl,'YXZ');u.tilt.rotation.set(-pt*.8,0,rl);u.L.rotation.set(-1.300,0,.2);u.R.rotation.set(-1.300,0,-.2)}}
 if(m===54){u.L.rotation.set(0,0,1.500+sin(now*8)*.5);u.R.rotation.set(0,0,-1.500-sin(now*8+1)*.5);u.A.rotation.x=sin(now*7)*.6;u.B.rotation.x=-sin(now*7)*.6}
 if(w&8){u.tilt.rotation.x=.55;u.tilt.position.y=.42;u.R.rotation.set(-.2,0,-.35);u.L.rotation.set(1,0,1.900)}
 if(w&4&&!u.klo){u.klo=mesh(KLOG,HFM);u.R.add(u.klo);u.klo.position.set(0,-.35,.1);u.klo.rotation.set(1.700,0,0)}if(u.klo)u.klo.visible=!!(w&4);if(w&20&&Math.random()<.25)puff(o.position.x,o.position.y+1,o.position.z,1,1,1.500)}
function vCam(){if(abs(VE.nei)>.004&&!calm&&inV(P.x,P.y,P.z))cam.rotateZ(-VE.nei*.75)}
function vAmb(){const c=cam.position;if(!inV(c.x,c.y,c.z))return;SNOW.visible=false;if(c.y<VY-.6&&abs(c.x-VX)<17&&abs(c.z-VZ)<44){hemi.intensity=1.500;scene.environmentIntensity=.55;if(VE.bis>now&&(VE.art===2||VE.art===3))hemi.intensity=1.600+sin(now*7)*.8}}
function vMap(){const k=document.createElement('canvas');k.width=k.height=208;const x=k.getContext('2d'),f=208/140,X=v=>(v/140+.5)*208,r=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(X(a),X(b),w*f,h*f)};x.fillStyle='#7f8fd0';x.fillRect(0,0,208,208);for(const[a,b]of ROTO){r(min(0,a),b-1.500,abs(a),3,'#4a5474');x.fillStyle='#dfe6f5';x.beginPath();x.arc(X(a),X(b),8*f,0,TAU);x.fill();x.fillStyle='#e2263f';x.beginPath();x.arc(X(a),X(b),2*f,0,TAU);x.fill()}r(-18,-50,36,100,'#59637f');r(-4,-40,8,18,'#2a3150');r(7.500,-14,10,20,'#8d97b3');r(10.500,6,4,12,'#c9d1dc');for(const[a,b]of VPAD){x.fillStyle='#ffd21f';x.beginPath();x.arc(X(a),X(b),3*f,0,TAU);x.fill()}for(let i=0;i<9;i++)r(-.3,-12+i*6,.7,3,'#fff');return k}
function vTick(dt){vSync();for(const r of remotes.values())if(r.o)vPose(r.o,r.mode,SCALE[r.o.u.st],r.av?r.av.w:0,r.pitch,r.roll);if(avatar&&play){const w=vPack();vPose(avatar,P.mode,scl(),w?w[0]:0,P.pitch,P.roll)}
 if(play){if(P.mode<2||P.mode===3)P.dsn=0;if(!S.s.vda&&inV(P.x,P.y,P.z)&&P.mode!==54&&P.y>VY-9)vDa();
  // Über einem Rotor bläst es nach oben
  if((P.mode<3||P.mode===4)&&P.y>VY-8&&P.y<VY+14)for(const[x,z]of ROTO)if(hypot(P.x-VX-x,P.z-VZ-z)<7.600&&P.vy<9&&(P.y<VY+2)){P.vy=20+Math.random()*5;P.y+=.2;P.vx+=rnd(-3,3)-sign(x)*5;P.vz+=rnd(-3,3);toAir(1);P.safe=max(P.safe||0,now+1);SFX.whoosh();SFX.squawk();inc('vrot');puff(P.x,P.y,P.z,24,4,8);if((S.s.vrot|0)<2)toast('Bitte nicht in die Rotoren fassen!',1);break}
  if(P.mode===55&&!isFinite(P.y))P.mode=0}
 // Verkleidet als Wolke, bis jemand oben war
 const da=!!S.s.vda||P.mode===54&&P.gq>5.500,c=cam.position,nah=hypot(c.x-VX,c.y-VY,c.z-VZ)<520;WOLK.visible=!da&&nah;VG.visible=nah&&(da||inV(c.x,c.y,c.z));if(WOLK.visible){WOLK.position.y=VY+sin(now*.4)*1.500;WOLK.scale.setScalar(1+.012*sin(now*1.700));
  if(play&&vReif()&&hypot(P.x-VX,P.z-VZ)<75&&P.y<VY-60&&now>(VE.sch||0)){VE.sch=now+rnd(9,17);const x=P.x+rnd(-7,7),z=P.z+rnd(-7,7);{ente_(x,HS(x,z)+45,z,0,0,0,0);setTimeout(()=>{if(play)sag_({x,y:HS(x,z),z},pick(['Ups.','Hat jemand die Ente gesehen?','PSST! Wir sind eine Wolke!']),7)},2400)}}}
 const gr=vReif()&&hypot(c.x-GRP[0],c.z-GRP[1])<330;GRG.visible=GRS.visible=gr;if(gr){const ich=P.mode===54,r=ich?null:[...remotes.values()].find(r=>r.mode===54),t=ich?P:r;if(!ich)grY=lerp(grY,r?r.y+2.300:GRY+3.500+sin(now*.8)*.5,min(1,dt*(r?9:1.500)));const x=t?t.x:GRP[0]+sin(now*.6)*.5,z=t?t.z:GRP[1]+cos(now*.5)*.5;GRG.position.set(x,grY,z);GRG.rotation.y=now*.4;const a=t?.25:-.25+sin(now*1.500)*.2;for(const m of GRF)m.rotation.z=a;GRS.position.set(x,grY+.9,z);GRS.scale.y=max(1,VY+13-grY)}
 for(const r of RIV){r.m.visible=r.w<now&&!!S.s.vda&&(P.mode===55||(S.vk|0)===2&&inV(P.x,P.y,P.z));if(r.m.visible)r.m.rotation.z=now}
 entTick(dt);deckTick(dt);teamTick(dt);for(const b of BLZ)if(b.m.visible&&now>b.t)b.m.visible=false;
 if(VG.visible&&c.y<VY-40){for(const o of VL)o.r.g.visible=false;for(const h of VHD)h.o.visible=false} // vom Boden aus unsichtbar
 if(!VG.visible)return;ROM.forEach((m,i)=>m.rotation.y+=dt*(VE.bis>now&&VE.art===1?2:17)*(i%2?1:-1));for(const m of WOK){const u=m.userData;m.position.set(VX+u.x,VY+u.y,VZ+130-((now*u.v+u.s)%260))}
 BLKR.visible=false;const an=inV(P.x,P.y,P.z);if(!an&&hypot(c.x-VX,c.y-VY,c.z-VZ)>150)return;evTickpi(dt);fischTick(dt);konTick(dt);crewTick(dt);bossTickpi(dt);bossBild(dt);vTafeln();
 ENTP.forEach((m,i)=>{const q=now-(m.userData.q||-9)<.4;m.scale.set(1+(q?.2:0),q?.7:1+.02*sin(now*2+i),1+(q?.2:0))});for(const o of VZI){o.k=lerp(o.k,o.w>now?1:0,min(1,dt*12));o.m.rotation.x=-o.k*1.450}
 KEK.forEach(k=>{const v=(S.vk|0)===6&&!((S.vm|0)>>k.i&1);k.m.visible=v;if(!v)return;k.m.rotation.set(PI/2-.3,0,now*2);k.m.position.y=k.y+sin(now*2+k.i)*.15;if(play&&hypot(k.x-P.x,k.y-P.y-.5,k.z-P.z)<(k.i<3||k.i===5?3:1.700)){S.vm=(S.vm|0)|1<<k.i;inc('vkek');gain(20);SFX.eat();SFX.pling();confetti(k.x,k.y,k.z,24,4);toast('Güetzli '+vN()+' von 6',1);dirty=true}});
 KLOP.rotation.z=KLOP.userData.w>now?sin(now*50)*.4:0;KLOP.visible=!(P.tk>now);
 // Helden: an ihrem Platz oder am Kebabtisch
 const essen=(S.vk|0)>=8;VHD.forEach((h,i)=>{const tisch=essen&&h.k!=='kap'&&!(h.k==='hugo'&&VBO.k===1);h.x=tisch?VX+5.700+(i-1)*1.750:h.bx;h.z=tisch?VZ+25.500+(i%2?-1.750:1.750):h.bz;h.y=tisch?VU+.42:h.by;h.o.visible=c.y>VY-40&&!(h.k==='hugo'&&(VBO.k===1||[...remotes.values()].some(r=>r.av&&r.av.b&&r.av.b.k===1)));const d=hypot(P.x-h.x,P.z-h.z),f=now-h.fl<.8;let w=tisch?(i%2?0:PI):d<9&&abs(P.y-h.y)<3&&h.k!=='kap'?atan2(P.x-h.x,P.z-h.z):h.k==='kap'?-2.500+sin(now*.3)*.5:h.k==='huhn'?PI/2:PI;h.yaw+=adiff(w,h.yaw)*min(1,dt*4);posePenguin(h.o,0,0,0,0,dt,now);h.o.position.set(h.x,h.y+(f?abs(sin((now-h.fl)*12))*.3:0),h.z);h.o.rotation.set(0,h.yaw,f?sin(now*30)*.2:0);h.o.scale.setScalar(h.f*h.s*(h.k==='hugo'&&f?1+(now-h.fl)*.5:1));blob(h.x,h.y,h.z,.55*h.s);
  if(tisch){h.o.u.R.rotation.set(-1.700+.35*max(0,sin(now*1.900+i*2)),0,.3);h.o.u.b.rotation.x=.05+.05*sin(now*3.800+i)}else if(h.k==='huhn'&&now>(h.sn||0)&&an){h.sn=now+6;if(d<16)sag_(h,pick(['Volltreffer! Fast.','Das war Absicht.','Der Wind!']));PUEW.t=0;PUEW.y=h.y+.9}
  else if(h.k==='dose'&&Math.random()<dt*3)puff(h.x,h.y+.2,h.z-.4,1,.5,.8)});
 PUEW.t+=dt;{const q=PUEW,h=VHD[5],k=q.t/1.100;q.m.visible=k<3.200;if(k<1)q.m.position.set(h.bx+k*12,VY+1+sin(k*PI)*4,h.bz+k*5);q.m.rotation.set(0,0,-PI/2-(k<1?k:1)*1.200)}
 {const h=VHD[0],kann=!(S.vk|0)||(S.vk|0)<VKA.length-1&&vF();VRUF.visible=kann;VRUF.position.set(h.x,h.y+2.400+sin(now*4)*.12,h.z)}
 if(play&&essen&&P.y<VY-2&&hypot(P.x-VX-9,P.z-VZ-25.500)<7&&!S.s.vkeb){inc('vkeb');gain(60);setTimeout(()=>toast('(Niemand sagt etwas.)'),1500);setTimeout(()=>toast('(Kauen.)'),5000)}}
const PUEW={t:9,m:mesh(merge(PUEM),SHINY)};PUEW.m.scale.setScalar(1.400);VG.add(PUEW.m);
const DISC_V=[()=>S.s.vda,()=>S.s.vbord,()=>S.s.vjet,()=>S.s.vring,()=>S.s.vrot,()=>S.s.vhugo,()=>S.s.vkoall,()=>S.s.vhalb,()=>S.s.vunw,()=>S.s.vpeng,()=>S.s.vfisch,()=>S.s.vabw,()=>S.s.vboss,()=>S.s.vkeb,()=>S.s.vteam,()=>S.s.vland,()=>S.s.vente];
