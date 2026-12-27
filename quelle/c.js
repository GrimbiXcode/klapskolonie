// ───────── Szene ─────────
const T=THREE,V3=T.Vector3,col=c=>new T.Color(c);
const touch=!matchMedia('(hover:hover) and (pointer:fine)').matches;
const ren=new T.WebGLRenderer({canvas:$('c'),antialias:false,powerPreference:'high-performance'});
// Grafikstufen: 2 hoch, 1 mittel, 0 sparsam. «Auto» senkt die Stufe, wenn es ruckelt.
const GK='klapskolonie-grafik';let gfxSet='auto';try{gfxSet=localStorage.getItem(GK)||'auto'}catch(e){}
// Ging das Spiel letztes Mal ohne Abschied zu Ende, war es dem Gerät wohl zu viel: eine Stufe sparsamer beginnen
let ABSTURZ=false;try{ABSTURZ=localStorage.getItem('kk-lauf')==='1';localStorage.removeItem('kk-lauf')}catch(e){}
let Q=gfxSet==='auto'?(touch?1:2)-(ABSTURZ?1:0):+gfxSet,PR=1,feinK=1,bildN=0;
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.NoToneMapping;ren.info.autoReset=true;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(62,1,.1,1100);cam.layers.enable(1);cam.layers.enable(2);
const only1=o=>{o.traverse(m=>m.layers.set(1));return o}; // Ebene 1: nicht in der Spiegelung
const FOGA=col('#e79a7c'),FOGW=new T.Color(.012,.17,.27);
scene.fog=new T.Fog(FOGA.clone(),70,420);
const SUND=new V3(-.66,.33,.55).normalize(),SUNV=new V3(-.66,.115,.55).normalize();
const hemi=new T.HemisphereLight('#b4c8f4','#9a90b8',1.2),sun=new T.DirectionalLight('#ffd3a4',4.7);
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:150});sun.shadow.bias=-.0006;sun.shadow.normalBias=.06;sun.shadow.radius=3;
scene.add(hemi,sun,sun.target);
const U={t:{value:0},q:{value:Q},wet:{value:0},cp:{value:cam.position},shp:{value:new T.Vector4(0,999,1,0)},nt:{value:0}};

// ───────── Gemeinsame Shaderbausteine ─────────
const v3s=v=>`vec3(${v.x.toFixed(4)},${v.y.toFixed(4)},${v.z.toFixed(4)})`;
const SKYG=`
float nt_=0.;
vec3 nachtB(float h){vec3 k=mix(vec3(.40,.05,.29),vec3(.15,.035,.29),smoothstep(0.,.15,h));k=mix(k,vec3(.025,.022,.13),smoothstep(.08,.45,h));return mix(k,vec3(.008,.010,.055),smoothstep(.35,1.,h));}
vec3 skyBase(vec3 d){float h=max(d.y,0.);
 vec3 k=mix(vec3(1.05,.50,.24),vec3(.93,.34,.32),smoothstep(0.,.13,h));k=mix(k,vec3(.40,.20,.50),smoothstep(.09,.36,h));k=mix(k,vec3(.075,.095,.33),smoothstep(.28,.72,h));k=mix(k,vec3(.02,.035,.15),smoothstep(.65,1.,h));
 float a=dot(normalize(d.xz+1e-4),normalize(${v3s(SUNV)}.xz));k*=mix(vec3(.60,.66,1.12),vec3(1.),smoothstep(-1.,.7,a));return mix(k,nachtB(h),nt_);}
vec3 skyGlow(vec3 d){float s=max(dot(d,${v3s(SUNV)}),0.);return vec3(1.,.47,.16)*(pow(s,5.)*.30+pow(s,40.)*.7)*(1.-nt_)+vec3(.9,.12,.5)*pow(s,14.)*.5*nt_;}`;
const NOI=`
float h21(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
vec2 h22(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));a+=dot(a,a.yzx+33.33);return fract((a.xx+a.yz)*a.zy);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
vec3 vor(vec2 p){vec2 n=floor(p),f=fract(p);float a=9.,b=9.,id=0.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(i,j),o=h22(n+g);float d=length(g+o*.8+.1-f);if(d<a){b=a;a=d;id=h21(n+g+7.);}else if(d<b)b=d;}return vec3(a,b,id);}
vec4 cob(vec2 p){vec2 n=floor(p),f=fract(p),v=vec2(0.);float a=9.,b=9.,id=0.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(i,j),o=h22(n+g);vec2 k=f-g-o*.7-.15;k*=.85+.4*vec2(o.y,o.x);float d=dot(k,k);if(d<a){b=a;a=d;v=k;id=h21(n+g+7.);}else if(d<b)b=d;}return vec4(v,id,smoothstep(.02,.16,sqrt(b)-sqrt(a))*smoothstep(.60,.44,sqrt(a)));}
float caus(vec2 u,float t){vec2 p=mod(u*6.2832,6.2832)-250.,i=p;float c=1.;for(int n=0;n<4;n++){float k=t*(1.-3.5/float(n+1));i=p+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x));c+=1./length(vec2(p.x*.005/sin(i.x+k),p.y*.005/cos(i.y+k)));}c=1.17-pow(c/4.,1.4);return min(pow(abs(c),8.),2.);}`;
// Nebel nimmt die Himmelsfarbe der Blickrichtung an; unter Wasser schluckt er zuerst das Rot
const SC=T.ShaderChunk;
SC.fog_pars_vertex='#ifdef USE_FOG\nvarying vec3 vFogV;\n#endif';
SC.fog_vertex='#ifdef USE_FOG\nvFogV=mvPosition.xyz*mat3(viewMatrix);\n#endif';
SC.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor;uniform float fogNear,fogFar;varying vec3 vFogV;${SKYG}
vec3 fogMix(vec3 c,vec3 v){nt_=clamp(fogColor.r-2.,0.,1.);float d=length(v);vec3 n=v/max(d,.001);
 if(fogNear<30.){c*=exp(-d*vec3(.075,.016,.011)*mix(1.,.28,clamp((fogNear-4.)/8.,0.,1.)));vec3 w=fogColor*mix(.42,2.3,smoothstep(-.7,.95,n.y))+vec3(.02,.12,.12)*pow(max(dot(n,${v3s(new V3(-.4,.75,.35).normalize())}),0.),4.);return mix(c,w,1.-exp(-d*d/(fogFar*fogFar)*3.2-d*.006));}
 vec3 f=skyBase(normalize(vec3(n.x,.012+max(n.y,0.)*.5,n.z)))+skyGlow(n)*.32;return mix(c,f,smoothstep(fogNear,fogFar,d)*.985);}
#endif`;
SC.fog_fragment='#ifdef USE_FOG\ngl_FragColor.rgb=fogMix(gl_FragColor.rgb,vFogV);\n#endif';

const LAMPG=`
vec3 lampL(vec3 p,vec3 n){vec3 q=p-vec3(${FC[0].toFixed(1)},2.6,${FC[1].toFixed(1)});vec2 a=abs(q.xz);vec3 o=vec3(0.);
 if(nt>.01&&p.z>236.&&p.z<326.&&abs(p.x)<150.&&p.y<18.){float ix=floor((p.x+6.5)/21.);for(int i=-1;i<=1;i++){float j=ix+float(i);vec3 l=vec3(j*21.+4.,6.4,276.7)-p;float d=dot(l,l);vec3 k=mod(j,2.)<.5?vec3(1.,.16,.62):vec3(.10,.85,.95);o+=nt*k*(.16+max(dot(n,normalize(l)),0.))*2.5/(1.+d*.035);}o+=nt*vec3(.55,.16,.62)*.10*smoothstep(236.,270.,p.z);}
 if(p.y<-28.&&a.x<43.6&&a.y<40.6){vec2 c=(floor(q.xz/11.+.5))*11.;float d=length(q.xz-c),h=p.y+46.,w=smoothstep(15.5,18.5,a.x),s=smoothstep(12.5,15.5,a.y)*(1.-w);vec3 k=vec3(1.,.84,.66);k=mix(k,q.z>0.?vec3(.86,1.,.74):vec3(.60,.70,1.25),s);k=mix(k,q.x>0.?vec3(1.05,.66,.74):vec3(1.15,.66,.36),w);
  o=k*(.27+.05*n.y+.07*abs(n.x)+.95*exp(-d*d*.055)*(.35+.65*max(n.y,0.))+.16*clamp(1.-h*.1,0.,1.));vec2 f=q.xz-vec2(-38.,-20.);o+=vec3(1.4,.45,.10)*(.8+.2*sin(t*11.))/(1.+dot(f,f)*.10);f=q.xz-vec2(0.,-23.);o+=vec3(.25,.55,1.1)*exp(-abs(length(f)-7.6)*.7)*.7;return o;}
 if(p.y<-16.)return vec3(.36,.40,.42)*smoothstep(-16.,-34.,p.y)*(.62+.38*n.y);
 if(a.x<13.02&&a.y<9.02&&q.y<9.){for(int i=-1;i<=1;i++)for(int j=0;j<2;j++){vec3 l=vec3(float(i)*8.6,3.7,j==0?-4.5:4.5)-q;float d=dot(l,l);o+=vec3(1.,.66,.36)*(.09+max(dot(n,normalize(l)),0.))*2.3/(1.+d*.10);}vec3 f=vec3(-11.3,.8,-2.7)-q;o+=vec3(1.,.38,.10)*(.2+max(dot(n,normalize(f)),0.))*(1.7+.3*sin(t*13.)+.2*sin(t*21.))/(1.+dot(f,f)*.22);}
 else{
  vec2 t0=abs(q.xz-vec2(-23.,0.))-5.72,w0=abs(q.xz-vec2(26.,0.))-7.72;float f=floor((q.y+.05)/4.6);
  if(max(t0.x,t0.y)<0.&&q.y<13.7){for(int i=0;i<2;i++){vec3 l=vec3(i==0?-25.8:-20.2,f*4.6+3.6,0.)-q;float d=dot(l,l);o+=vec3(1.,.68,.38)*(.13+max(dot(n,normalize(l)),0.))*2.5/(1.+d*.11);}}
  else if(max(w0.x,w0.y)<0.&&q.y<9.1){vec3 L[5];L[0]=vec3(23.,8.,0.);L[1]=vec3(27.5,8.,3.5);L[2]=vec3(26.,8.,-5.);L[3]=vec3(31.4,f*4.6+3.6,3.);L[4]=vec3(27.,3.6,-4.8);for(int i=0;i<5;i++){vec3 l=L[i]-q;float d=dot(l,l);o+=vec3(1.,.70,.42)*(.08+max(dot(n,normalize(l)),0.))*2.3/(1.+d*.075);}}
  else if(abs(q.x-3.)<48.&&a.y<30.){vec2 e=min(max(a-vec2(13.2,9.2),0.),vec2(99.));float g=exp(-length(e)*.42)+exp(-length(max(t0,0.))*.42)+exp(-length(max(w0,0.))*.42)+exp(-length(max(abs(q.xz-vec2(23.5,13.8))-vec2(4.4,2.4),0.))*.6);g=min(g,1.2)*exp(-max(q.y,0.)*.16);o+=vec3(1.,.50,.20)*g*.55;vec2 m=vec2(abs(q.x)-3.6,min(abs(q.z-12.5),abs(q.z-16.5)));o+=vec3(1.,.55,.2)*.8/(1.+dot(m,m)*1.6)*step(9.3,q.z);}
 }
 if(p.x>330.){vec3 r=p-vec3(347.,52.,21.);if(r.x>-1.2&&r.x<10.3&&abs(r.z)<9.1&&r.y>-.2&&r.y<4.4){for(int i=0;i<3;i++)for(int j=0;j<2;j++){vec3 l=vec3(j==0?2.6:8.2,3.3,float(i-1)*5.6)-r;float d=dot(l,l);o+=vec3(1.,.68,.36)*(.10+max(dot(n,normalize(l)),0.))*1.25/(1.+d*.10);}}}
 {vec3 r=p-vec3(${RS[0].toFixed(1)},2.6,${RS[1].toFixed(1)});if(r.x>5.95&&r.x<12.24&&abs(r.z)<6.83&&r.y<3.5&&r.y>-.3){for(int j=0;j<2;j++){vec3 l=vec3(9.,3.2,j==0?-3.2:3.2)-r;float d=dot(l,l);o+=vec3(.86,.93,1.)*(.12+max(dot(n,normalize(l)),0.))*2./(1.+d*.13);}}}
 {vec2 d=p.xz-shp.xy;if(abs(d.x)<22.&&abs(d.y)<22.){vec3 r=vec3(d.x*shp.z-d.y*shp.w,p.y,d.x*shp.w+d.y*shp.z),m=vec3(n.x*shp.z-n.z*shp.w,n.y,n.x*shp.w+n.z*shp.z);float ax=abs(r.x);vec3 L[3];vec3 c=vec3(1.,.74,.46);int k=0;
  if(ax<4.62&&r.z>-10.6&&r.z<9.&&r.y>.3&&r.y<4.12){L[0]=vec3(0.,3.6,-8.4);L[1]=vec3(.3,3.6,-2.5);L[2]=vec3(0.,3.6,5.2);k=3;c=r.z<-6.3?vec3(1.,.42,.18):r.z>1.5?vec3(.62,.92,1.):c;}
  else if(ax<3.45&&r.z>-6.85&&r.z<4.85&&r.y>4.1&&r.y<11.2){if(r.y<7.82){L[0]=vec3(0.,7.3,-4.5);L[1]=vec3(0.,7.3,2.);k=2;}else{L[0]=vec3(0.,10.7,0.);k=1;c=vec3(.95,.62,.42);}}
  for(int i=0;i<3;i++){if(i>=k)break;vec3 l=L[i]-r;float e=dot(l,l);o+=c*(.11+max(dot(m,normalize(l)),0.))*2.2/(1.+e*.11);}
  if(k==0&&r.y>3.9&&abs(r.z)<19.&&ax<6.)o+=vec3(1.,.72,.45)*.16;}}
 return o;}`;
// Material erweitern: Weltposition, Farbe, Rauheit, Normale, Leuchten
function patch(m,key,{pars='',color='',rough='',normal='',emis='',vert=''}){
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{t:U.t,q:U.q,wet:U.wet,shp:U.shp,nt:U.nt},m.userData.u||{});
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP,vLP,vWN;uniform float t;'+(m.userData.vp||'')).replace('#include <begin_vertex>','#include <begin_vertex>\n'+vert).replace('#include <project_vertex>',`#include <project_vertex>
 vec4 wp_=vec4(transformed,1.);vec3 wn_=normal;
 #ifdef USE_INSTANCING
 wp_=instanceMatrix*wp_;wn_=mat3(instanceMatrix)*wn_;
 #endif
 vWP=(modelMatrix*wp_).xyz;vWN=normalize(mat3(modelMatrix)*wn_);vLP=position;`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWP,vLP,vWN;uniform float t,q,wet,nt;uniform vec4 shp;'+(m.userData.vp||'')+NOI+LAMPG+pars).replace('#include <color_fragment>','#include <color_fragment>\n'+color).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+rough).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+normal).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+emis)};
  m.customProgramCacheKey=()=>key;return m;
}
const RIM=`float nv_=clamp(dot(normal,normalize(vViewPosition)),0.,1.);`;
const CAUS=`if(vWP.y<0.){float cd=exp(vWP.y*.16)*max(vWN.y,0.)*smoothstep(0.,-.8,vWP.y);if(cd>.02)totalEmissiveRadiance+=diffuseColor.rgb*vec3(.55,1.,.9)*(caus(vWP.xz*.07,t*.55)+.5*caus(vWP.zx*.041+.3,t*.4))*cd*1.5;}`;

// Geometrien zusammenfügen, Farbe pro Ecke
const M4=(x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>new T.Matrix4().compose(new V3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new V3(sx,sy,sz));
// Ecken bleiben geteilt (Index): dasselbe Bild mit einem Bruchteil der Eckpunkte. einzeln=true für Figuren, deren tuv pro Dreiecksecke gilt
function merge(parts,einzeln){
  const P=[],N=[],C=[],X=[],c=new T.Color(),p=new V3();
  for(let[g0,cl,m]of parts){
    if(g0===SPH&&m&&cl.isColor&&max(cl.r,cl.g,cl.b)>1&&m.getMaxScaleOnAxis()<.2)g0=LAEMP; // Lämpchen: winzig und ohne Schattierung
    const g=einzeln&&g0.index?g0.toNonIndexed():g0.clone();if(m)g.applyMatrix4(m);
    const a=g.attributes.position,n=g.attributes.normal;
    if(!einzeln){const b=P.length/3;if(g.index){const x=g.index.array;for(let i=0;i<x.length;i++)X.push(x[i]+b)}else for(let i=0;i<a.count;i++)X.push(i+b)}
    for(let i=0;i<a.count;i++){p.fromBufferAttribute(a,i);P.push(p.x,p.y,p.z);N.push(n.getX(i),n.getY(i),n.getZ(i));c.set(typeof cl==='function'?cl(p):cl);C.push(c.r,c.g,c.b)}
  }
  const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(P,3));o.setAttribute('normal',new T.Float32BufferAttribute(N,3));o.setAttribute('color',new T.Float32BufferAttribute(C,3));if(!einzeln)o.setIndex(X);return o;
}
// Figurenmaterial: feines Federmuster und warmes Gegenlicht am Rand
const FIGO={
  normal:`{float f=sin(vLP.y*95.+sin(atan(vLP.x,vLP.z)*22.)*1.5);normal=normalize(normal+vec3(0.,f*.022,0.)*smoothstep(14.,3.,length(vViewPosition)));}`,
  emis:RIM+`totalEmissiveRadiance+=mix(vec3(1.,.5,.28),vec3(.25,.75,.9),wet)*pow(1.-nv_,2.6)*.62*(.5+.65*smoothstep(-.4,.7,dot(vWN,${v3s(SUND)})));totalEmissiveRadiance+=diffuseColor.rgb*lampL(vWP,vWN);`+CAUS.replace('1.5;','.8;')};
const LAM=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:0}),'fig',FIGO);
const SHINY=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.22,metalness:0}),'glatt',{emis:RIM+`totalEmissiveRadiance+=mix(vec3(1.,.5,.3),vec3(.2,.7,.85),wet)*pow(1.-nv_,3.)*.4;totalEmissiveRadiance+=diffuseColor.rgb*lampL(vWP,vWN);`+CAUS.replace('1.5;','.9;')});
const STONE=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.62}),'stein',{color:`diffuseColor.rgb*=.72+.5*fbm(vLP.xz*14.+vLP.y*9.);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*lampL(vWP,vWN);`+CAUS});
const ICEOPT={vertexColors:true,roughness:.13,metalness:0,side:T.DoubleSide};
// Eis: Schichten, Risse, türkises Durchscheinen
const ICEP={color:`float st_=fbm(vec2(vWP.y*1.1+fbm(vWP.xz*.12)*3.,(vWP.x+vWP.z)*.05)*1.6);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.42,.80,1.),smoothstep(.35,.75,st_)*.75);
 float cr_=abs(vn(vWP.xz*.8+vWP.y*.9)-.5);diffuseColor.rgb+=vec3(.35,.45,.5)*smoothstep(.03,0.,cr_)*.5;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.97,1.),smoothstep(.55,.9,vWN.y)*.8);`,
 rough:`roughnessFactor=mix(.13,.75,smoothstep(.55,.9,vWN.y));`,
 normal:`{vec3 g=vec3(vn(vWP.yz*1.3+vWP.x),vn(vWP.xz*1.3+vWP.y),vn(vWP.xy*1.3+vWP.z))-.5;normal=normalize(normal+(viewMatrix*vec4(g,0.)).xyz*.35);}`,
 emis:RIM+`{float th=pow(1.-nv_,2.);totalEmissiveRadiance+=vec3(.02,.36,.46)*(.16+th*.55+.55*smoothstep(5.,0.,vWP.y)*step(0.,vWP.y));vec3 vd=normalize(vWP-cameraPosition);totalEmissiveRadiance+=vec3(.9,.42,.22)*pow(max(dot(vd,${v3s(SUNV)}),0.),4.)*.4;}`+CAUS};
const BERG=patch(new T.MeshStandardMaterial({...ICEOPT,side:T.FrontSide,flatShading:true}),'berg',ICEP);
const SPH=new T.SphereGeometry(1,18,14),LAEMP=new T.SphereGeometry(1,10,7),sph=(a=16,b=12)=>new T.SphereGeometry(1,a,b);
const mesh=(g,m=LAM,sh=true)=>{const o=new T.Mesh(g,m);o.castShadow=sh;o.receiveShadow=sh;return o};

// ───────── Himmel: Sterne, Polarlicht, Wolken, Sonne ─────────
const skyU={t:U.t,w:{value:0},fw:{value:FOGW},env:{value:0},q:U.q,nt:U.nt};
const skyM=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:skyU,
 vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 d;uniform float w,t,env,q,nt;uniform vec3 fw;${SKYG}${NOI}
 float cur(vec2 p){float n=vn(p*.9+vec2(t*.03,0.))*2.2+vn(p*.35-t*.012)*3.;float l=abs(sin(p.x*1.1+n*1.7+t*.02));return pow(1.-l,7.);}
 void main(){nt_=nt;vec3 n=normalize(d);vec3 k=skyBase(n)+skyGlow(n);float h=n.y;
 if(env<.5){
  vec2 su=n.xz/(1.+max(h,0.))*90.;vec2 c=floor(su);vec2 o=h22(c);float m=length(fract(su)-.2-o*.6);k+=vec3(.9,.95,1.)*smoothstep(.09,.0,m)*step(.72,h21(c+3.))*(.6+.5*sin(t*2.+o.x*40.))*smoothstep(.32,.7,h)*1.6;
  if(h>.16&&q>-.5){vec3 A=vec3(0.);float st=q>1.5?20.:12.;for(float i=0.;i<20.;i++){if(i>=st)break;float f=(i+h21(gl_FragCoord.xy)*.4)/st;float z=1.+f*.55;vec2 p=n.xz/(h+.12)*z*1.25;float v=cur(p);A+=v*mix(vec3(.08,.95,.5),vec3(.52,.18,.95),f)*(1.-f)*(1.-f);}
   k+=A/st*5.2*(1.-.6*nt)*smoothstep(.16,.42,h)*smoothstep(1.05,.55,h)*(.55+.45*vn(n.xz*3.+t*.05));}
  if(h>.0){vec2 p=n.xz/(h+.09);float f=fbm(p*vec2(.55,1.25)+vec2(t*.006,2.));float e=fbm(p*vec2(.55,1.25)+vec2(t*.006,2.)-${v3s(SUNV)}.xz*.22);float a=smoothstep(.5,.78,f)*smoothstep(.015,.10,h)*smoothstep(.62,.2,h);float lit=clamp((f-e)*5.+.45,0.,1.);float s=max(dot(n,${v3s(SUNV)}),0.);
   k=mix(k,mix(vec3(.42,.20,.42),vec3(1.5,.62,.36)*(1.+pow(s,6.)*1.6),lit),a*.8*(1.-.85*nt));}
  float s=dot(n,${v3s(SUNV)});k+=(vec3(16.,9.,4.2)*smoothstep(.99905,.9994,s)+vec3(2.2,1.,.4)*smoothstep(.992,.9995,s))*(1.-nt);
  if(nt>.01){float dy=n.y-${SUNV.y.toFixed(4)};float di=smoothstep(.9868,.9874,s);float b=clamp((dy+.16)/.32,0.,1.);float st=smoothstep(.0,.12,abs(fract(dy*34.)-.5)-mix(.30,.0,smoothstep(.12,.62,b)));k=mix(k,mix(vec3(2.1,.16,.95),vec3(2.4,1.35,.35),b),di*st*nt);}
 }else if(h<0.)k=mix(k,vec3(.30,.27,.46),smoothstep(0.,-.25,h));
 vec3 uw=fw*mix(.42,2.3,smoothstep(-.7,.95,h));gl_FragColor=vec4(mix(k,uw,w),0.);}`});
const sky=new T.Mesh(new T.SphereGeometry(900,48,32),skyM);sky.renderOrder=-2;sky.frustumCulled=false;scene.add(sky);
{ // Umgebungslicht aus dem eigenen Himmel
  const s=new T.Scene(),g=new T.PMREMGenerator(ren);s.add(new T.Mesh(new T.SphereGeometry(50,32,24),skyM));skyU.env.value=1;scene.environment=g.fromScene(s,.02).texture;skyU.env.value=0;scene.environmentIntensity=.55;ren.setClearColor(new T.Color(.62,.32,.27),0);
}

// ───────── Boden ─────────
let BODEN;
{
  const g=new T.PlaneGeometry(GS,GS,GN,GN);g.rotateX(-PI/2);const p=g.attributes.position,C=new Float32Array(p.count*3);
  for(let i=0;i<p.count;i++){ // Rot: Umgebungsverdeckung
    const x=p.getX(i),z=p.getZ(i),h=HG[i];p.setY(i,h);let o=0;
    for(let k=0;k<8;k++){let m=0;for(const d of[2,5,11])m=max(m,(H(x+cos(k*PI/4)*d,z+sin(k*PI/4)*d)-h)/d);o+=m/sqrt(1+m*m)}
    C[i*3]=1-o/8*.85;C[i*3+1]=C[i*3+2]=1;
  }
  g.setAttribute('color',new T.BufferAttribute(C,3));g.computeVertexNormals();
  const mt=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.9}),'boden',BODEN={
   pars:`float gH(vec2 p,float peb,float sn){float r=0.;r+=sn*(fbm(p*.55)*.5+.035*sin(p.x*3.1+p.y*1.7+fbm(p*.4)*9.)*smoothstep(.35,.65,vn(p*.13)));if(q>.5)r+=sn*vn(p*7.)*.035;return r;}`,
   color:`float ao_=vColor.r;float sl_=1.-vWN.y,y_=vWP.y,dv_=length(vViewPosition);
    float ed_=fbm(vWP.xz*.45)*1.5-.7;float ice_=smoothstep(.22,.42,sl_+ed_*.06);float peb_=smoothstep(2.1,1.35,y_+ed_)*(1.-ice_)*smoothstep(-5.,-1.5,y_);float sn_=(1.-ice_)*(1.-peb_)*step(-.2,y_);
    vec4 c1_=vec4(0.),c2_=vec4(0.);float cf_=smoothstep(34.,9.,dv_)*(1.-smoothstep(.05,.20,length(fwidth(vWP.xz))));vec3 far_=mix(vec3(.24,.21,.29),vec3(.34,.29,.36),fbm(vWP.xz*.9));
    if(peb_>.02&&cf_>0.){c1_=cob(vWP.xz*3.1);c2_=cob(vWP.xz*7.3+3.);float big=step(.42,c1_.z);
     vec3 a=mix(vec3(.17,.17,.26),vec3(.50,.43,.50),fract(c1_.z*7.3)),b=mix(vec3(.19,.17,.24),vec3(.44,.38,.45),fract(c2_.z*5.1));a*=.85+.3*vn(vWP.xz*23.);
     float m1=c1_.w*big;vec3 g=mix(b*(.32+.68*c2_.w),a,m1)*mix(1.,.45,(1.-c1_.w)*big);diffuseColor.rgb=mix(far_,g,cf_);if(m1<.5)c1_=vec4(c2_.xy*1.15,c2_.z,c2_.w);}
    else diffuseColor.rgb=far_;
    vec3 snow=vec3(.93,.94,.97)*(.86+.24*fbm(vec2(dot(vWP.xz,vec2(.8,.6))*.12,dot(vWP.xz,vec2(-.6,.8))*.5)));
    vec3 bed=mix(vec3(.50,.62,.56),vec3(.16,.34,.42),smoothstep(-3.,-16.,y_))*(.75+.5*fbm(vWP.xz*.5))*(.9+.12*sin(vWP.x*2.2+vWP.z*.9+fbm(vWP.xz*.5)*6.));
    float un_=smoothstep(-1.2,-3.2,y_);
    float al_=dot(vWP.xz,vec2(.68,.73));float wp2_=fbm(vec2(al_*.13,y_*.3))*2.6;float sr_=fbm(vec2(y_*1.15+wp2_,al_*.09));
    vec3 st=mix(vec3(.20,.60,.80),vec3(.86,.95,1.),smoothstep(.28,.66,sr_));float rg_=1.-abs(vn(vec2(al_*.42+vn(vec2(y_*.35,al_*.2)),y_*.11))*2.-1.);st*=mix(1.08,.62,smoothstep(.80,1.,rg_));st=mix(st,vec3(.95,.97,1.),smoothstep(.62,.8,fbm(vec2(al_*.5,y_*2.4)))*.5);st*=mix(.62,1.12,smoothstep(-.5,9.,y_));
    vec3 g_=mix(diffuseColor.rgb,snow,1.-peb_);g_=mix(g_,bed,un_);g_=mix(g_,st*(un_>.5?.55:1.),ice_);
    float wl_=smoothstep(.55,.05,y_)*step(-.1,y_)*(1.-ice_);g_*=1.-.45*wl_;
    diffuseColor.rgb=g_*mix(vec3(.56,.62,.82),vec3(1.),ao_);`,
   rough:`roughnessFactor=mix(mix(.82,.5,peb_),.16,ice_);roughnessFactor=mix(roughnessFactor,.12,wl_*.8);`,
   normal:`{float fd=smoothstep(45.,5.,dv_);vec3 wn=normalize(vWN);
     if(fd>0.){float e=.07;float a=gH(vWP.xz,peb_,sn_),b=gH(vWP.xz+vec2(e,0.),peb_,sn_),c=gH(vWP.xz+vec2(0.,e),peb_,sn_);wn+=vec3(a-b,0.,a-c)/e*.27*fd;}
     if(peb_>.02&&cf_>0.)wn+=vec3(c1_.x,0.,c1_.y)*1.9*c1_.w*peb_*cf_;
     if(ice_>.01)wn+=(vec3(vn(vec2(al_*.7,y_*.35)),vn(vec2(y_*1.6,al_*.25)),vn(vec2(al_*.7+9.,y_*.35+4.)))-.5)*1.25*ice_+vec3(.68,0.,.73)*(vn(vec2(al_*.42+vn(vec2(y_*.35,al_*.2)),y_*.11))-.5)*1.8*ice_+(vec3(vn(vWP.yz*3.),0.,vn(vWP.xy*3.))-.5)*.3*ice_*fd;
     normal=normalize((viewMatrix*vec4(normalize(wn),0.)).xyz);}`,
   emis:`totalEmissiveRadiance+=diffuseColor.rgb*lampL(vWP,vWN);{vec3 vd=normalize(cameraPosition-vWP),L=${v3s(SUND)};float nl=dot(vWN,L);
     totalEmissiveRadiance+=vec3(.05,.09,.17)*sn_*(1.-smoothstep(-.1,.6,nl))*.5;
     totalEmissiveRadiance+=vec3(.02,.30,.42)*ice_*(.22+.5*pow(1.-clamp(dot(vWN,vd),0.,1.),2.))*step(-1.,y_);
     if(dv_<34.&&sn_>.1){vec2 g=vWP.xz*15.;vec2 c=floor(g);vec2 o=h22(c);float on=step(.86,h21(c+11.));vec3 hn=normalize(vec3(o.x-.5,.75,o.y-.5));float s=pow(max(dot(hn,normalize(vd+L)),0.),90.)*on*smoothstep(.32,.05,length(fract(g)-.5));totalEmissiveRadiance+=vec3(1.,.85,.7)*s*9.*sn_*smoothstep(34.,10.,dv_)*smoothstep(0.,.3,nl);}
     if(sn_>.1){float w=fbm(vec2(dot(vWP.xz,vec2(.8,.6))*.35-t*1.6,dot(vWP.xz,vec2(-.6,.8))*1.5));totalEmissiveRadiance+=vec3(.75,.55,.6)*smoothstep(.60,.85,w)*.10*sn_;}
    }`+CAUS});
  const m=new T.Mesh(g,mt);m.receiveShadow=true;m.castShadow=true;scene.add(m);
}
// ───────── Eisberge und Kristalle ─────────
function chisel(r,n,fl=1,seg=5){ // Kugel mit zufälligen Ebenen behauen
  const g=new T.IcosahedronGeometry(1,seg),p=g.attributes.position,v=new V3(),pl=[];for(let i=0;i<n;i++)pl.push([new V3(r()-.5,(r()-.35)*fl,r()-.5).normalize(),.5+r()*.34]);
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);for(const[a,d]of pl){const k=v.dot(a)-d;if(k>0)v.addScaledVector(a,-k)}p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g}
{
  const r=rng(11),pa=[],W='#eaf4ff';
  for(let i=0;i<20;i++){const a=i/20*TAU+r()*.25,d=190+r()*140,s=11+r()*24,x=cos(a)*d,z=sin(a)*d,tall=r()<.45,sk=min(fDist(x,z)-14,hypot(x-RS[0],z-RS[1]))<s*1.6+34||z<-120&&atR(x,z)<215+s*1.6;
    for(let k=0;k<(tall?3:2);k++)(sk||x>100&&abs(z)<230||z>110&&abs(x)<290?[]:pa).push([chisel(r,16,1.2,4),W,M4(x+(r()-.5)*s*1.3,k?-s*.05:0,z+(r()-.5)*s*1.3,(r()-.5)*.25,r()*6,(r()-.5)*.25,s*(.6+r()*.5)*(k?.7:1),s*(tall?.95:.42)*(k?.6:1),s*(.6+r()*.5)*(k?.7:1))])}
  // Eisbogen als Landmarke im Sonnenuntergang
  {const g=new T.TorusGeometry(17,5.2,14,40,PI),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.22*sin(x*.5+z)*cos(y*.6)+.12*sin(y*1.7+x);p.setXYZ(i,x*k,y*1.05*k-1,z*k*1.3)}g.computeVertexNormals();pa.push([g,W,M4(-150,0,92,0,1.05,0)])
   for(const s of[-1,1])pa.push([chisel(r,16,1,4),W,M4(-150+s*9,0,92-s*15,0,r()*6,0,12,9,11)])}
  // Eiskristalle an Berg, Klippenfuss und Ufer
  for(let i=0,n=0;i<900&&n<46;i++){const a=r()*TAU,d=r()*82,x=cos(a)*d,z=sin(a)*d,h=H(x,z),[gx,gz]=grad(x,z),sl=hypot(gx,gz);if(h<-4||sl<.72||sl>1.9||hypot(x-NEST0[0],z-NEST0[1])<26)continue;n++;
    for(let k=0;k<5;k++){const L=(1+r()*2.6)*(k?.62:1),g=new T.CylinderGeometry(.02,.3,1,6,1);g.translate(0,.45,0);pa.push([g,k%2?'#8fe0ff':'#c9f1ff',M4(x+(r()-.5)*1.4,h-.3,z+(r()-.5)*1.4,(r()-.5)*.9,r()*6,(r()-.5)*.9,1+r()*.8,L,1+r()*.8)])}}
  scene.add(mesh(merge(pa),BERG));
}

// ───────── Wasser ─────────
const watU={t:U.t,q:U.q,cp:{value:cam.position},fogColor:{value:scene.fog.color},ff:{value:new T.Vector2(70,420)},hm:{value:null},rf:{value:null},rm:{value:new T.Matrix4()},hb:{value:null},hs:{value:null},hw:{value:null},wr:{value:new T.Vector3()},ur:{value:0}};
{
  const d=new Uint8Array((GN+1)**2);for(let i=0;i<d.length;i++)d[i]=clamp((HG[i]+20)/24*255,0,255);
  const tx=new T.DataTexture(d,GN+1,GN+1,T.RedFormat);tx.unpackAlignment=1;tx.minFilter=tx.magFilter=T.LinearFilter;tx.needsUpdate=true;watU.hm.value=tx;
  const e=new Uint8Array((BN+1)**2);for(let i=0;i<e.length;i++)e[i]=clamp((HAG[i]+20)/24*255,0,255);const ty=new T.DataTexture(e,BN+1,BN+1,T.RedFormat);ty.unpackAlignment=1;ty.minFilter=ty.magFilter=T.LinearFilter;ty.needsUpdate=true;watU.hb.value=ty;
  const f=new Uint8Array(HLG.length);for(let i=0;i<f.length;i++)f[i]=clamp((HLG[i]+20)/24*255,0,255);const tz=new T.DataTexture(f,LNX+1,LNZ+1,T.RedFormat);tz.unpackAlignment=1;tz.minFilter=tz.magFilter=T.LinearFilter;tz.needsUpdate=true;watU.hs.value=tz;
}
const water=only1(new T.Mesh(new T.PlaneGeometry(2200,2200),new T.ShaderMaterial({transparent:true,side:T.DoubleSide,uniforms:watU,
 vertexShader:`varying vec3 w;varying vec4 rp;uniform mat4 rm;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;rp=rm*p;gl_Position=projectionMatrix*viewMatrix*p;}`,
 fragmentShader:`varying vec3 w;varying vec4 rp;uniform float t,ur,q;uniform vec3 cp,fogColor;uniform vec2 ff;uniform sampler2D hm,hb,hs,hw,rf;uniform vec3 wr;${SKYG}${NOI}
 vec2 gn(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f),du=6.*f*(1.-f);float a=h21(i),b=h21(i+vec2(1,0)),c=h21(i+vec2(0,1)),e=h21(i+vec2(1,1));return du*(vec2(b-a,c-a)+(a-b-c+e)*u.yx);}
 void main(){nt_=cp.y<0.?0.:clamp(fogColor.r-2.,0.,1.);vec2 p=w.xz;float dist=length(cp-w);vec3 V=(cp-w)/dist;float lod=1./(1.+dist*.018);
 vec2 n=gn(p*.16+vec2(t*.10,t*.06))*.13+gn(p*.42-vec2(t*.16,-t*.11))*.12+gn(p*1.15+vec2(-t*.35,t*.3))*.09*lod;if(q>.5)n+=gn(p*3.1+vec2(t*.7,t*.5))*.06*lod*lod;
 vec2 uv=(p+${(GS/2).toFixed(1)})/${GS.toFixed(1)};float h=texture2D(hm,uv).r*24.-20.;if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)h=-20.;if(p.x>165.&&p.y>-180.&&p.x<565.&&p.y<220.)h=texture2D(hb,(p-vec2(165.,-180.))/400.).r*24.-20.;if(p.y>165.&&p.y<340.&&abs(p.x)<240.&&(p.x<165.||p.y>220.))h=texture2D(hs,(p-vec2(-240.,165.))/vec2(480.,175.)).r*24.-20.;
 if(wr.z>0.&&p.x>wr.x&&p.y>wr.y&&p.x<wr.x+wr.z&&p.y<wr.y+wr.z)h=texture2D(hw,(p-wr.xy)/wr.z).r*24.-20.;
 vec3 c;float a;
 if(cp.y<0.){ // von unten: helles Fenster nach oben, sonst Spiegelung der Tiefe
  vec3 N=normalize(vec3(n.x*2.2,1.,n.y*2.2));vec3 D=-V;float up=dot(D,N);vec3 R=refract(D,-N,1.33);float win=smoothstep(.62,.76,up);
  vec3 s=skyBase(vec3(R.x,max(R.y,.02),R.z))*1.2+vec3(.12,.3,.32)+vec3(5.,3.4,2.)*pow(max(dot(normalize(R+1e-4),${v3s(SUND)}),0.),24.);
  vec3 d=fogColor*mix(.9,2.4,smoothstep(0.,.6,up));d+=vec3(.25,.6,.55)*pow(max(sin(n.x*26.)*sin(n.y*26.+1.),0.),3.)*.5;
  c=mix(d,s,win);c*=exp(-dist*vec3(.05,.012,.008));vec3 fw=fogColor*mix(.42,2.3,smoothstep(-.7,.95,D.y));c=mix(c,fw,1.-exp(-dist*dist/(ff.y*ff.y)*3.));a=.93*smoothstep(-32.,-13.,cp.y);
 }else{
  vec3 N=normalize(vec3(-n.x,1.,-n.y));float dp=clamp(-h/12.,0.,1.);float nv=max(dot(N,V),0.);float F=.02+.98*pow(1.-nv,5.);F=min(F,.86);
  float oc=1.;vec3 body=mix(vec3(.05,.50,.52),vec3(.008,.085,.19),pow(dp,.55));
  body*=1.-.72*nt_;body+=(1.-nt_)*vec3(.03,.30,.26)*max(0.,(gn(p*.16+vec2(t*.10,t*.06)).x+.4))*.35*(1.-dp*.6); // Durchleuchten der Wellen
  vec3 R=reflect(-V,N);R.y=abs(R.y);vec3 rc=skyBase(R)+skyGlow(R);
  if(ur>.5){vec2 s=rp.xy/rp.w+n*vec2(.5,.9)*.55*(.25+.75*lod);vec4 m=texture2D(rf,clamp(s,.002,.998));if(m.a<.5){vec4 m2=texture2D(rf,clamp(rp.xy/rp.w+vec2(n.x*.2,-.012-.03*lod*abs(n.y)),.002,.998));if(m2.a>.5)m=m2;}oc=mix(1.,smoothstep(.35,.8,m.r/max(rc.r,.01)),m.a);rc=min(m.rgb,vec3(3.));}
  c=mix(body,rc,F);
  float sp=max(dot(R,${v3s(SUNV)}),0.);c+=mix(vec3(1.,.52,.22),vec3(.9,.16,.55)*.6,nt_)*(pow(sp,420.)*22.+pow(sp,60.)*.75+pow(sp,10.)*.14)*oc;
  float fn=fbm(p*1.3+vec2(t*.12,-t*.08)),fz=fbm(p*4.1-t*.15);float edge=-h*mix(1.,3.4,smoothstep(172.,205.,p.y)*step(abs(p.x),240.));
  float l1=smoothstep(.42,.0,abs(edge-.55-.45*sin(t*.55+fbm(p*.12)*7.)))*smoothstep(.38,.62,fz),l2=smoothstep(.55,.02,edge)*smoothstep(.2,.5,fn+.15),l3=smoothstep(3.4,.3,edge)*smoothstep(.52,.80,fn)*smoothstep(.3,.7,fz);
  float fo=clamp(l1*.8+l2+l3*.55,0.,1.);c=mix(c,vec3(.88,.87,.93),fo*.85);
  a=mix(.42,.965,smoothstep(0.,.42,dp));a=max(max(a,F),fo*.95);
  vec3 fv=-V;vec3 fc=skyBase(normalize(vec3(fv.x,.012,fv.z)))+skyGlow(fv)*.32;float k=smoothstep(ff.x,ff.y,dist)*.96;c=mix(c,fc,k);a=max(a,k);
 }
 gl_FragColor=vec4(c,a);}`})));water.rotation.x=-PI/2;water.renderOrder=2;scene.add(water);
// Spiegelung: Szene von unterhalb der Wasserlinie, schief abgeschnitten
const rcam=new T.PerspectiveCamera();let rRT=null;
function mirror(){
  const e=cam.matrixWorld;const f=new V3(0,0,-1).transformDirection(e),u=new V3(0,1,0).transformDirection(e),p=cam.position;
  rcam.position.set(p.x,-p.y,p.z);rcam.up.set(u.x,-u.y,u.z);rcam.lookAt(p.x+f.x,-p.y-f.y,p.z+f.z);rcam.near=cam.near;rcam.far=cam.far;rcam.updateMatrixWorld();rcam.projectionMatrix.copy(cam.projectionMatrix);
  watU.rm.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(rcam.projectionMatrix).multiply(rcam.matrixWorldInverse);
  const pl=new T.Plane(new V3(0,1,0),.04).applyMatrix4(rcam.matrixWorldInverse),c=new T.Vector4(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant),m=rcam.projectionMatrix.elements,q=new T.Vector4((sign(c.x)+m[8])/m[0],(sign(c.y)+m[9])/m[5],-1,(1+m[10])/m[14]);
  c.multiplyScalar(2/c.dot(q));m[2]=c.x;m[6]=c.y;m[10]=c.z+1;m[14]=c.w;rcam.projectionMatrixInverse.copy(rcam.projectionMatrix).invert();
  const s=ren.shadowMap.autoUpdate;ren.shadowMap.autoUpdate=false;ren.setRenderTarget(rRT);ren.clear();ren.render(scene,rcam);ren.shadowMap.autoUpdate=s;
}

// ───────── Nachbearbeitung: Leuchten, Sonnenstrahlen, Farbstimmung ─────────
const FSQ=new T.Mesh(new T.BufferGeometry(),null);FSQ.geometry.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));FSQ.frustumCulled=false;const fScene=new T.Scene(),fCam=new T.Camera();fScene.add(FSQ);
const pm=(u,f)=>new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 u;'+f});
const tx=()=>({value:null}),v2=()=>({value:new T.Vector2()});
const mDown=pm({a:tx(),s:v2(),th:{value:0}},`uniform sampler2D a;uniform vec2 s;uniform float th;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,mod(float(i),2.)*2.-1.);c+=min(texture2D(a,u+o*s).rgb,vec3(12.));}c*=.25;if(th>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(th*.75,th*1.7,l);}gl_FragColor=vec4(c,1.);}`),
 mUp=pm({a:tx(),s:v2()},`uniform sampler2D a;uniform vec2 s;void main(){vec3 c=texture2D(a,u).rgb*4.;c+=(texture2D(a,u+vec2(s.x,0.)).rgb+texture2D(a,u-vec2(s.x,0.)).rgb+texture2D(a,u+vec2(0.,s.y)).rgb+texture2D(a,u-vec2(0.,s.y)).rgb)*2.;c+=texture2D(a,u+s).rgb+texture2D(a,u-s).rgb+texture2D(a,u+vec2(s.x,-s.y)).rgb+texture2D(a,u+vec2(-s.x,s.y)).rgb;gl_FragColor=vec4(c/16.,1.);}`),
 mRay=pm({a:tx(),c:v2()},`uniform sampler2D a;uniform vec2 c;void main(){vec2 d=(c-u)/22.*.85,p=u;vec3 s=vec3(0.);float w=1.;for(int i=0;i<22;i++){s+=texture2D(a,p).rgb*w;w*=.93;p+=d;}gl_FragColor=vec4(s/11.,1.);}`),
 mOut=pm({a:tx(),b:tx(),r:tx(),ra:{value:0},w:U.wet,t:U.t,sp:{value:0},bl:{value:1},as:{value:1}},`uniform sampler2D a,b,r;uniform float ra,w,t,sp,bl,as;
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 void main(){vec2 p=u;p+=w*vec2(sin(u.y*17.+t*1.7),cos(u.x*14.+t*1.4))*.0028;vec2 o=(u-.5);float e=dot(o,o);
 vec3 c;if(sp>.02||w>.5){vec2 k=o*e*(.012*w+.03*sp);c=vec3(texture2D(a,p+k).r,texture2D(a,p).g,texture2D(a,p-k).b);if(sp>.02){for(int i=1;i<5;i++)c+=texture2D(a,p-o*e*float(i)*.09*sp).rgb;c/=5.;}}else c=texture2D(a,p).rgb;
 c+=texture2D(b,p).rgb*.085*bl+texture2D(r,p).rgb*ra;c*=.92;
 c=aces(c*.9);float l=dot(c,vec3(.25,.65,.1));c=mix(vec3(l),c,1.2);c=mix(c,c*c*(3.-2.*c),.28);c=mix(c*vec3(.96,.98,1.05),c*vec3(1.05,1.,.95),smoothstep(.05,.75,l));
 c*=1.-smoothstep(.22,.95,e*1.5)*.5;c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(c,1.);}`);
// ───────── Zeichenstile: 0 Original, 1 Aquarell, 2 Comic, 3 Bilderbuch ─────────
// Konturen kommen aus dem Tiefenbild, Flächen aus einem Filter, der Farbfelder glättet und Kanten stehen lässt
const mSt=pm({a:tx(),d:tx(),s:v2(),k:{value:1},pr:{value:1},zf:{value:210},q:U.q},NOI+`uniform sampler2D a;uniform highp sampler2D d;uniform vec2 s;uniform int k;uniform float pr,q,zf;
 float Z(vec2 p){float z=texture2D(d,p).r*2.-1.;return 220./(1100.1-z*1099.9);}
 vec3 A(vec2 p){return texture2D(a,clamp(p,.001,.999)).rgb;}
 float L(vec3 c){return dot(c,vec3(.3,.59,.11));}
 float edge(vec2 p,float w){vec2 e=s*w*pr;float z=Z(p);
  float w0=1./z,zx=2.*w0-1./Z(p+vec2(e.x,0.))-1./Z(p-vec2(e.x,0.)),zy=2.*w0-1./Z(p+vec2(0.,e.y))-1./Z(p-vec2(0.,e.y));float o=smoothstep(.05,.13,(max(zx,0.)+max(zy,0.))*z);
  vec3 cx=A(p+vec2(e.x,0.))-A(p-vec2(e.x,0.)),cy=A(p+vec2(0.,e.y))-A(p-vec2(0.,e.y));float f=smoothstep(.26,.62,length(cx)+length(cy))*smoothstep(min(75.,zf*.6),min(30.,zf*.25),z);return max(o*smoothstep(zf,zf*.4,z),f*.85);}
 vec3 kuw(vec2 p,float w){int R=q>1.5?5:q>.5?3:2;w*=pr*5./float(R);vec3 best=vec3(0.);float bv=9.;for(int g=0;g<4;g++){vec2 o=vec2(g<2?-1.:0.,(g==0||g==2)?-1.:0.);vec3 m=vec3(0.),v=vec3(0.);float n=0.;for(int i=0;i<=5;i++){if(i>R)break;for(int j=0;j<=5;j++){if(j>R)break;vec3 c=A(p+(o*float(R)+vec2(i,j))*s*w);m+=c;v+=c*c;n+=1.;}}m/=n;v=abs(v/n-m*m);float e=v.r+v.g+v.b;if(e<bv){bv=e;best=m;}}return best;}
 vec3 sat(vec3 c,float v){return mix(vec3(L(c)),c,v);}
 void main(){vec2 px=u/s/pr;vec3 c;
 if(k==1){vec2 wb=(vec2(fbm(px*.02),fbm(px*.02+9.))-.5)*6.*s*pr;c=kuw(u+wb,1.3);float n=fbm(px*.007),g=fbm(px*.35);c=pow(c,vec3(.74));c=mix(sat(c,1.2),floor(c*6.+.5)/6.,.3);c*=.89+.24*n;vec3 pa=vec3(.985,.965,.92);
  float l=L(c);c=mix(c,pa,smoothstep(.72,1.,l+(n-.5)*.3)*.7);c=mix(pa,c,.92);c*=.94+.11*g;float e=edge(u+wb*.7,1.2)*smoothstep(.15,.5,fbm(px*.05)+.2);c=mix(c,vec3(.13,.13,.24),e*.88);
  vec2 b=min(u,1.-u)/s/pr;float m=min(b.x,b.y)+(fbm(px*.03)-.5)*13.;c=mix(pa*(.96+.06*g),c,smoothstep(3.,8.,m));}
 else if(k==2){c=kuw(u,.75);float l=L(c),lv=mix(4.,5.,step(l,.35));float f=l*lv+.55,b=(floor(f)+smoothstep(.42,.58,fract(f))-.5)/lv;c=sat(c*(max(b,.16)/max(l,.06)),1.4);
  vec2 h=mat2(.8,-.6,.6,.8)*px/5.;float dt=length(fract(h)-.5),sh=smoothstep(.40,.10,l)*.8;c=mix(c,c*.6,smoothstep(.08,0.,dt-.42*sh)*step(.02,sh));float hi=smoothstep(.75,.95,l);c=mix(c,vec3(1.),smoothstep(.08,0.,dt-.34*hi)*.5*hi);c=mix(c,vec3(.03,.03,.09),edge(u,1.6));}
 else{vec2 fl=(vec2(vn(px*.022),vn(px*.022+5.))-.5)*7.*s*pr;c=kuw(u+fl,1.6);float st=fbm(mat2(.8,-.6,.6,.8)*px*vec2(.018,.16));c=sat(pow(c,vec3(.86)),1.24);c*=.95+.10*st;c=mix(c,vec3(1.,.93,.82),.07);c=mix(c,c*.45,edge(u+fl,1.6)*.6);c+=(vn(px*.8)-.5)*.035;}
 gl_FragColor=vec4(c,1.);}`);
const SK_='klapskolonie-stil';let STY=0,RT2=null;try{STY=clamp(+localStorage.getItem(SK_)|0,0,3)}catch(e){}
let RT=null,BL=[],GR=null;
function pass(m,rt){FSQ.material=m;ren.setRenderTarget(rt);ren.render(fScene,fCam)}
function resize(){
  const w=innerWidth,h=innerHeight;PR=min(devicePixelRatio||1,[1,1.5,2][Q]);if(gfxSet==='auto')PR=min(PR,sqrt([1.6e6,2.4e6,3.7e6][Q]/(w*h)))*feinK;U.q.value=Q;ren.setPixelRatio(PR);ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();
  const W=max(2,floor(w*PR)),X=max(2,floor(h*PR)),o={type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false};
  RT&&RT.depthTexture&&RT.depthTexture.dispose();[RT,rRT,GR,...BL].forEach(r=>r&&r.dispose());RT=new T.WebGLRenderTarget(W,X,{...o,depthBuffer:true,samples:[0,touch?2:4,4][Q]});if(RT2){RT2.dispose();RT2=null}if(STY){RT.depthTexture=new T.DepthTexture(W,X,T.UnsignedIntType);RT2=new T.WebGLRenderTarget(W,X,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false})}
  BL=[];for(let i=0,d=Q?4:8;i<5;i++,d*=2)BL.push(new T.WebGLRenderTarget(max(2,W/d|0),max(2,X/d|0),o));GR=new T.WebGLRenderTarget(max(2,W/8|0),max(2,X/8|0),o);
  const k=[.0,.4,.55][Q];rRT=k?new T.WebGLRenderTarget(max(2,W*k|0),max(2,X*k|0),{...o,depthBuffer:true}):null;watU.rf.value=rRT&&rRT.texture;
  const s=[1024,1536,2048][Q];if(sun.shadow.mapSize.x!==s){sun.shadow.mapSize.set(s,s);sun.shadow.map&&sun.shadow.map.dispose();sun.shadow.map=null}
}
addEventListener('resize',resize);resize();
const sv=new V3();
function drawFrame(){
  cam.updateMatrixWorld();scene.updateMatrixWorld();scene.matrixWorldAutoUpdate=false;const ref=rRT&&cam.position.y>0,spar=Q<2||feinK<1,ger=!(bildN++&1),spieg=ref&&(!spar||ger||!watU.ur.value);schlank(spieg);watU.ur.value=ref?1:0;
  ren.setRenderTarget(RT);ren.clear();
  if(spieg)mirror(); // knapp: Spiegelung nur jedes zweite Bild. Der Schatten braucht jedes, sonst flackert alles, was sich bewegt
  ren.setRenderTarget(RT);if(STY)cam.layers.disable(2);ren.render(scene,cam);cam.layers.enable(2);
  mDown.uniforms.a.value=RT.texture;mDown.uniforms.s.value.set(1/RT.width,1/RT.height);mDown.uniforms.th.value=1.05;pass(mDown,BL[0]);mDown.uniforms.th.value=0;
  for(let i=1;i<5;i++){mDown.uniforms.a.value=BL[i-1].texture;mDown.uniforms.s.value.set(1/BL[i-1].width,1/BL[i-1].height);pass(mDown,BL[i])}
  let ra=0;if(Q){sv.copy(cam.position).addScaledVector(wetK>.5?SUND:SUNV,400).project(cam);const f=cam.getWorldDirection(new V3()).dot(wetK>.5?SUND:SUNV);ra=sst(.15,.7,f)*sst(1.7,1,max(abs(sv.x),abs(sv.y)))*(wetK>.5?.2:.085);if(ra>.004){mRay.uniforms.a.value=BL[1].texture;mRay.uniforms.c.value.set(sv.x*.5+.5,sv.y*.5+.5);pass(mRay,GR)}}
  mUp.blending=T.AdditiveBlending;mUp.transparent=true;ren.autoClear=false;
  for(let i=4;i>0;i--){mUp.uniforms.a.value=BL[i].texture;mUp.uniforms.s.value.set(1/BL[i].width,1/BL[i].height);pass(mUp,BL[i-1])}
  ren.autoClear=true;const o=mOut.uniforms;o.a.value=RT.texture;o.b.value=BL[0].texture;o.r.value=GR.texture;o.ra.value=ra>.004?ra:0;o.sp.value=calm||!Q?0:clamp((P.sp-13)/14,0,1)*(play?1:0);if(STY&&RT2){pass(mOut,RT2);const u=mSt.uniforms;u.a.value=RT2.texture;u.d.value=RT.depthTexture;u.s.value.set(1/RT.width,1/RT.height);u.pr.value=PR;u.zf.value=cam.position.y<0?scene.fog.far:min(210,30+cam.position.y*55);u.k.value=STY;pass(mSt,null);drawLabels()}else pass(mOut,null);
  schlankEnde();scene.matrixWorldAutoUpdate=true;
}

// ───────── Schneefall, Meeresschnee, Lichtbahnen ─────────
const DOT=(()=>{const k=document.createElement('canvas');k.width=k.height=64;const x=k.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'#fff');g.addColorStop(.35,'rgba(255,255,255,.85)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(k)})();
const SNOW=new T.Points(new T.BufferGeometry(),new T.PointsMaterial({color:'#ffe9dc',size:.17,map:DOT,depthWrite:false,transparent:true,opacity:.9}));
{const n=620,a=new Float32Array(n*3);for(let i=0;i<n*3;i++)a[i]=Math.random()*44;SNOW.geometry.setAttribute('position',new T.BufferAttribute(a,3));SNOW.frustumCulled=false;scene.add(only1(SNOW))}
const SHAFT=(()=>{const n=16,g=new T.PlaneGeometry(1,1);const m=new T.InstancedMesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{t:U.t,w:U.wet},
  vertexShader:`varying vec2 u;varying float k,d;void main(){u=uv;k=instanceMatrix[3].x+instanceMatrix[3].z;vec4 p=instanceMatrix*vec4(position,1.);p.x-=(p.y)*-.55;p.z-=(p.y)*.42;vec4 v=viewMatrix*p;d=-v.z;gl_Position=projectionMatrix*v;}`,
  fragmentShader:`varying vec2 u;varying float k,d;uniform float t,w;void main(){float a=smoothstep(0.,.5,u.x)*smoothstep(1.,.5,u.x)*smoothstep(0.,.75,u.y);a*=.5+.5*sin(t*.5+k*3.);gl_FragColor=vec4(vec3(.35,.95,.9)*a*.13*w*smoothstep(1.5,7.,d)*smoothstep(48.,20.,d),1.);}`}),n);m.frustumCulled=false;m.renderOrder=4;m.visible=false;scene.add(only1(m));
  const r=rng(5);m.userData.o=Array.from({length:n},()=>[r()*56,r()*56,1.2+r()*3]);return m})();
// Seegras und Korallen
let KELP;
{
  const r=rng(42),kg=(()=>{const g=new T.ConeGeometry(.17,1,6,7);g.translate(0,.5,0);g.scale(1,1,.35);return merge([[g,q=>new T.Color(.25+q.y*.9,.25+q.y*.9,.3+q.y*.7)]])})(),
  cg=merge([[new T.IcosahedronGeometry(1,2),p=>new T.Color().setScalar(.45+p.y*.8),M4(0,.3,0,0,0,0,.32,.4,.32)],[new T.IcosahedronGeometry(1,2),'#ccc',M4(.35,.2,.1,0,0,0,.22,.3,.22)],[new T.IcosahedronGeometry(1,2),'#ddd',M4(-.2,.2,.3,0,0,0,.2,.26,.2)],[new T.CylinderGeometry(.03,.07,.9,6),'#eee',M4(-.3,.4,-.15,.3,0,.35)],[new T.CylinderGeometry(.03,.07,.8,6),'#eee',M4(-.18,.4,-.25,-.25,0,-.2)]]);
  const KM_=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.6,side:T.DoubleSide}),'gras',{vert:`{float b=position.y*position.y;transformed.x+=sin(t*1.1+instanceMatrix[3].x+position.y*2.5)*.55*b;transformed.z+=cos(t*.9+instanceMatrix[3].z)*.4*b;}`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*.25*vLP.y;`+CAUS}),CM_=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.7}),'koralle',{color:`diffuseColor.rgb*=.7+.6*vor(vLP.xz*16.+vLP.y*12.).x;`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*.12;`+CAUS});
  KELP={kg,cg,KM_,CM_,kc:['#1fae6e','#58c98a','#c2417a','#149a8a'].map(col),rc:['#ff6a35','#ff3f7d','#ffc13d','#9a5cff'].map(col)};
  const K=new T.InstancedMesh(kg,KM_,620),R=new T.InstancedMesh(cg,CM_,210),d=new T.Object3D(),kc=['#1fae6e','#58c98a','#c2417a','#149a8a'].map(col),rc=['#ff6a35','#ff3f7d','#ffc13d','#9a5cff'].map(col);
  for(let m=0;m<2;m++){const M=m?R:K,n=m?210:620;let cx=0,cz=0;for(let i=0;i<n;i++){let x,z,h,t=0;do{if(i%(m?4:11)===0||t){const a=r()*TAU,q=coast(a)+9+r()*42;cx=cos(a)*q;cz=sin(a)*q}x=cx+(r()-.5)*4;z=cz+(r()-.5)*4;h=H(x,z)}while((h>-3||h<-19)&&++t<20);
    d.position.set(x,h-.1,z);d.rotation.set((r()-.5)*.3,r()*6,(r()-.5)*.3);const s=m?.8+r()*1.5:1.4+r()*3;d.scale.set(m?s:1+r(),min(s,-h-.8),m?s:1+r());d.updateMatrix();M.setMatrixAt(i,d.matrix);M.setColorAt(i,(m?rc:kc)[floor(r()*4)])}M.frustumCulled=false;scene.add(only1(M))}
}
// ───────── Spuren im Schnee und weiche Schatten unter Figuren ─────────
const DN=420,SN=40,DEC=(()=>{const g=new T.PlaneGeometry(1,1);g.rotateX(-PI/2);g.setAttribute('k',new T.InstancedBufferAttribute(new Float32Array(DN*2),2));
  const m=new T.InstancedMesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`attribute vec2 k;varying vec2 u,z;varying float d;void main(){u=uv*2.-1.;z=k;vec4 v=viewMatrix*instanceMatrix*vec4(position,1.);d=-v.z;gl_Position=projectionMatrix*v;}`,
   fragmentShader:`varying vec2 u,z;varying float d;void main(){float r=length(u),a;vec3 c=vec3(.10,.12,.34);if(z.y<.5)a=pow(1.-smoothstep(0.,1.,r),1.4);else if(z.y<1.5)a=1.-smoothstep(.55,.95,r);else{float e=abs(u.x);a=(1.-smoothstep(.5,.82,e));if(e>.7){c=vec3(1.1,.95,.95);a=smoothstep(.7,.82,e)*(1.-smoothstep(.86,1.,e))*.7;}a*=1.-smoothstep(.8,1.,abs(u.y));}gl_FragColor=vec4(c,a*z.x*smoothstep(60.,30.,d));}`}),DN);
  m.frustumCulled=false;m.renderOrder=1;scene.add(only1(m));m.userData={i:SN,l:new Float32Array(DN)};return m})();
const dO=new T.Object3D(),dN=new V3(),dU=new V3(0,1,0),dQ=new T.Quaternion();
function putDecal(i,x,z,yaw,sx,sz,al,kd,lift=.02,y=null){const[a,b]=y===null?grad(x,z):gradL(x,z,y);dN.set(-a,1,-b).normalize();dO.position.set(x,(y===null?H(x,z):gl(x,z,y))+lift+(inB(x,z)?.05:0),z);dO.quaternion.setFromUnitVectors(dU,dN).multiply(dQ.setFromAxisAngle(dU,yaw));dO.scale.set(sx,1,sz);dO.updateMatrix();DEC.setMatrixAt(i,dO.matrix);DEC.geometry.attributes.k.setXY(i,al,kd)}
function trail(o,x,y,z,yaw,mode,sp,s){ // Fussabdrücke und Rutschspuren
  const h=H(x,z);if(inB(x,z,.6)||h<1.5||y-h>.25||near2({x,z})>2500)return;if(mode>17&&mode!==33)return;const g=mode===1||mode===2,L=g?.5:.34*s+.1;if(o.tx0===undefined){o.tx0=x;o.tz0=z}const dx=x-o.tx0,dz=z-o.tz0,d=hypot(dx,dz);if(d>4){o.tx0=x;o.tz0=z;return}if(d<L)return;
  const a=atan2(dx,dz),u=DEC.userData;o.tf=-(o.tf||1);const i=u.i=u.i+1>=DN?SN:u.i+1;u.l[i]=26;
  if(g)putDecal(i,(x+o.tx0)/2,(z+o.tz0)/2,a,.95*s,d*1.35,.34,2,.03);else putDecal(i,x+cos(a)*.15*s*o.tf,z-sin(a)*.15*s*o.tf,a+o.tf*-.25,.2*s,.32*s,.4,1,.025);o.tx0=x;o.tz0=z;
}
let shN=0;
function blob(x,y,z,r){if(shN>=SN)return;const h=gl(x,z,y);if(h<-.2&&h>-20)return;const k=clamp(1-(y-h)/5,0,1);putDecal(shN++,x,z,0,r*(2.4-k*.4),r*(2.4-k*.4),.55*k,0,.035,y)}
function decalTick(dt){for(let i=shN;i<SN;i++)DEC.geometry.attributes.k.setXY(i,0,0);shN=0;const l=DEC.userData.l,k=DEC.geometry.attributes.k;for(let i=SN;i<DN;i++)if(l[i]>0){l[i]-=dt;if(l[i]<6)k.setX(i,max(0,l[i]/6*(k.getY(i)>1.5?.34:.4)))}k.needsUpdate=true;DEC.instanceMatrix.needsUpdate=true}
// Partikel
const PN=260,PA={p:new Float32Array(PN*3).fill(-999),v:new Float32Array(PN*3),l:new Float32Array(PN),g:new Float32Array(PN),i:0};
const PT=new T.Points(new T.BufferGeometry(),new T.PointsMaterial({color:'#ffeee6',size:.34,map:DOT,depthWrite:false,transparent:true,opacity:.9}));
PT.geometry.setAttribute('position',new T.BufferAttribute(PA.p,3));PT.frustumCulled=false;PT.renderOrder=3;scene.add(only1(PT));
function puff(x,y,z,n,sp=3,up=3,gr=9,life=.8){for(let k=0;k<n;k++){const i=PA.i=(PA.i+1)%PN,a=Math.random()*TAU,s=sp*Math.random();PA.p.set([x,y,z],i*3);PA.v.set([cos(a)*s,up*(.4+Math.random()*.8),sin(a)*s],i*3);PA.l[i]=life*(.6+Math.random()*.6);PA.g[i]=gr}}
function fxTick(dt,t){
  for(let i=0;i<PN;i++)if(PA.l[i]>0){PA.l[i]-=dt;const k=i*3;PA.v[k+1]-=PA.g[i]*dt;for(let j=0;j<3;j++)PA.p[k+j]+=PA.v[k+j]*dt;if(PA.l[i]<=0||PA.g[i]<0&&PA.p[k+1]>-.1)PA.p[k+1]=-999,PA.l[i]=0}
  PT.geometry.attributes.position.needsUpdate=true;
  const a=SNOW.geometry.attributes.position.array;for(let i=0;i<a.length;i+=3){a[i]+=dt*1.4;a[i+1]-=dt*2.1;for(let j=0;j<3;j++){const c=cam.position.getComponent(j);a[i+j]=c-22+(((a[i+j]-c+22)%44)+44)%44}}
  SNOW.geometry.attributes.position.needsUpdate=true;SNOW.visible=!inU(cam.position.x,cam.position.y,cam.position.z)&&!inV(cam.position.x,cam.position.y,cam.position.z)&&!inL(cam.position.x,cam.position.z)&&!(inB(cam.position.x,cam.position.z)&&cam.position.y<FY+13.7);SNOW.material.opacity=cam.position.y>.2?.9:.35;SNOW.material.size=cam.position.y>.2?.17:.09;
  SHAFT.visible=wetK>.05;if(SHAFT.visible){SHAFT.userData.o.forEach(([a,b,w],i)=>{const x=cam.position.x-28+(((a-cam.position.x)%56)+56)%56,z=cam.position.z-28+(((b-cam.position.z)%56)+56)%56;D.position.set(x,-9.5,z);D.rotation.set(0,atan2(cam.position.x-x,cam.position.z-z),0);D.scale.set(w,19,1);D.updateMatrix();SHAFT.setMatrixAt(i,D.matrix)});SHAFT.instanceMatrix.needsUpdate=true}
}

// ───────── Figuren ─────────
const mixc=(a,b,k)=>new T.Color(a).lerp(new T.Color(b),clamp(k,0,1));
function lathe(chick){
  const pr=(chick?[[.001,0],[.26,.015],[.42,.13],[.475,.34],[.44,.58],[.36,.76],[.335,.86],[.38,1.0],[.375,1.16],[.27,1.31],[.001,1.4]]
   :[[.001,0],[.22,.012],[.38,.12],[.45,.34],[.425,.58],[.34,.78],[.272,.9],[.285,1.02],[.282,1.15],[.2,1.28],[.001,1.36]]).map(([x,y])=>new T.Vector2(x,y));
  const g=new T.LatheGeometry(new T.SplineCurve(pr).getPoints(56),64,PI),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),b=exp(-(((y-.36)/.26)**2)),hd=sst(.86,1.05,y);p.setZ(i,z*(1+(z>0?.12*b:-.05*b))+hd*.03)}
  const n=g.attributes.normal.clone();g.computeVertexNormals();for(let i=0;i<p.count;i++)if(p.getZ(i)<0&&abs(p.getX(i))<.02)g.attributes.normal.setXYZ(i,n.getX(i),n.getY(i),n.getZ(i));return g;
}
const CHB=lathe(true),ADB=lathe(false);
function eyes(pa,k,big,yy=1.12,zz=.23){for(const s of[-1,1])pa.push([SPH,'#05060d',M4(s*.125*k,yy,zz*k,0,s*.25,0,.052*k*big,.06*k*big,.04*k*big)],[SPH,new T.Color(3,3,3),M4(s*.112*k,yy+.022*k,zz*k+.034*k*big,0,0,0,.0155*k*big)],[SPH,new T.Color(1.1,1.2,1.5),M4(s*.138*k,yy-.022*k,zz*k+.033*k*big,0,0,0,.008*k*big)])}
function bodyGeo(chick){
  const pa=[];
  if(chick){
    pa.push([CHB,p=>{const a=abs(atan2(p.x,p.z));if(p.y>.84){const m=hypot((abs(p.x)-.13)/.2,(p.y-1.1)/.2);return mixc('#ffffff',mixc('#3b4157','#23273a',(p.y-1)*3),(min(m,hypot(p.x/.16,(p.y-1.02)/.13)*1.05)-(p.z>0?.92:0))*7)}return mixc(mixc('#e4e7f0','#b6bccc',a-.2),'#8d95ab',(a-1.1)*1.2)}]);
    eyes(pa,1.32,1.15,1.12,.25);pa.push([new T.ConeGeometry(.07,.17,14),'#23273a',M4(0,1.03,.44,PI/2+.15,0,0,1,1,.75)],[SPH,'#ff9fa8',M4(.2,1.0,.325,0,.5,0,.05,.032,.02)],[SPH,'#ff9fa8',M4(-.2,1.0,.325,0,-.5,0,.05,.032,.02)]);
  }else{
    pa.push([ADB,p=>{const a=abs(atan2(p.x,p.z)),y=p.y;
      if(y>.84){const dark=mixc('#12172e','#28315a',(y-1.1)*4),e=hypot((a-1.42)/.5,(y-1.0-(a-1.4)*.05)/.115);const o=mixc('#ff9d1c','#ffcf52',(1.06-y)*8);let k=mixc(o,dark,(e-.8)*3.4);if(y<.95&&a<1.5)k=mixc(k,'#ffd873',(.95-y)*9*(1.35-a));return k}
      const ed=1.12-.34*sst(.5,.86,y)-.25*sst(.12,0,y);const belly=mixc('#fffdf6','#ffd873',(y-.6)*4.2),back=mixc('#4a63a6','#2a3870',a*.5-.4+y*.2);
      if(a<ed-.05)return belly;if(a<ed+.13)return mixc(belly,'#0c1022',(a-ed+.05)*16);return mixc('#0c1022',back,(a-ed-.13)*4)}]);
    eyes(pa,1,1.12,1.115,.255);
    pa.push([new T.ConeGeometry(.062,.29,16),p=>mixc('#0c1022','#232a48',(p.z-.4)*4),M4(0,1.06,.41,PI/2+.1,0,0,1,1,.62)],[new T.ConeGeometry(.052,.24,14),p=>mixc('#ff8a1f','#ff5a3c',(p.z-.36)*6),M4(0,1.028,.385,PI/2+.06,0,0,1,1,.55)]);
  }
  pa.push([new T.ConeGeometry(.13,.32,12),chick?'#8d95ab':'#1b2550',M4(0,.11,-.42,-2.15,0,0,1,1,.35)]);
  return merge(pa);
}
const BODY=[bodyGeo(false),bodyGeo(true)];
// Flaum der Küken: mehrere dünne Hüllen, aus denen Härchen ausgestanzt werden
const FLUFFG=merge([[CHB,p=>p.y>.84?'#4a5169':'#c3c8d6']]);
const FLUFF=[1,2,3,4,5].map(i=>{const m=new T.MeshStandardMaterial({vertexColors:true,roughness:1});m.userData.u={sh:{value:i/5}};m.userData.vp='uniform float sh;';
  return patch(m,'flaum',{vert:`{float a=abs(atan(position.x,position.z));float f=position.y>.84?.35*smoothstep(1.0,1.5,a)+.12:1.;f*=smoothstep(.02,.12,position.y);transformed+=normal*sh*.075*f;transformed.y-=sh*sh*.03*f;}`,
   color:`{float a=atan(vLP.x,vLP.z);vec2 g=vec2(a*27.+sin(vLP.y*31.)*.6,vLP.y*74.+sin(a*9.)*.8);if(vLP.y>.84&&abs(a)<1.05)discard;vec2 c=floor(g);float r=h21(c);if(r<sh*.55||length(fract(g)-.5)>.72-sh*.5)discard;diffuseColor.rgb*=.62+.6*sh;}`,
   emis:RIM+`totalEmissiveRadiance+=vec3(1.,.55,.32)*pow(1.-nv_,2.)*.45*sh;totalEmissiveRadiance+=diffuseColor.rgb*lampL(vWP,vWN);`})});
const FLIP=(o,i)=>{const g=sph(18,16),p=g.attributes.position;for(let k=0;k<p.count;k++){const y=p.getY(k);p.setX(k,p.getX(k)+y*y*.25);p.setZ(k,p.getZ(k)*(1-.35*sst(.2,-1,y))-.18*y*y)}g.computeVertexNormals();return merge([[g,q=>q.x>.028?o:mixc(o,i,(.028-q.x)*30),M4(0,-.27,0,0,0,0,.055,.34,.155)]])},FLIPG=[FLIP('#2a3870','#ccd3ea'),FLIP('#8d95ab','#b6bccc')],mir=g=>{const h=g.clone();h.scale(-1,1,1);if(h.index){const a=h.index.array;for(let i=0;i<a.length;i+=3){const t=a[i+1];a[i+1]=a[i+2];a[i+2]=t}return h}const p=h.attributes;for(const k in p){const n=p[k].itemSize,a=p[k].array;for(let i=0;i<a.length;i+=3*n)for(let j=0;j<n;j++){const t=a[i+n+j];a[i+n+j]=a[i+2*n+j];a[i+2*n+j]=t}}return h},FLIPR=FLIPG.map(mir);
const footG=(a,b)=>merge([[SPH,a,M4(0,.0,.03,0,0,0,.1,.045,.13)],...[-1,0,1].flatMap(s=>[[SPH,a,M4(s*.062,-.005,.15,0,s*.35,0,.04,.032,.1)],[new T.ConeGeometry(.02,.06,8),b,M4(s*.095,-.005,.25,PI/2,0,0)]])]),FOOT=footG('#ff8a2a','#3a2a2a'),FOOTC=footG('#4b5270','#1a1d2e');
const SCALE=[.56,.82,1.02];
function scarfGeo(c){const d=new T.Color(c).multiplyScalar(.55),l=new T.Color(c).lerp(new T.Color('#fff'),.12),g=new T.TorusGeometry(.292,.07,14,64);
  const knit=(u,v)=>(floor(u)%2?l:new T.Color(c)).clone().lerp(d,.35*abs(sin(v)));
  return[merge([[g,p=>knit(atan2(p.x,p.z)*7+20,p.y*60+atan2(p.x,p.z)*22),M4(0,.85,.01,PI/2,0,0,1,1.05,1.1)],[SPH,c,M4(.16,.83,.34,0,0,0,.075,.08,.05)]]),
   merge([[RBX(.13,.4,.04,4,10,1),p=>p.y<-.36?'#fff':(floor((p.y+1)*14)%4===0?'#fff':knit(p.y*20+40,p.x*70)),M4(0,-.2,0)],...[-2,-1,0,1,2].map(i=>[new T.CylinderGeometry(.012,.008,.08,5),c,M4(i*.027,-.43,0)])])]}
const scarfs={};const scarf=c=>scarfs[c]=scarfs[c]||scarfGeo(c);
// ───────── Pinguinarten: Form, Bemalung als Textur, Ansatzpunkte für Kleidung ─────────
const ART=['Königspinguin','Kaiserpinguin','Adeliepinguin','Felsenpinguin','Zwergpinguin','Kugelpinguin','Knautschpinguin'];
const prf=(pr,seg,rows,arc=PI)=>{const cv=new T.SplineCurve(pr.map(([x,y])=>new T.Vector2(max(x,.001),y))),pts=cv.getPoints(rows),g=new T.LatheGeometry(pts,seg,arc);const R=y=>{let i=1;while(i<pts.length-1&&pts[i].y<y)i++;const a=pts[i-1],b=pts[i],f=clamp((y-a.y)/(b.y-a.y||1),0,1);return lerp(a.x,b.x,f)};return{g,R,pts}};
// Bauchkante unten: runder Bogen statt Spitze zum Pol
const edU=(p,e)=>{if(p.y>.14)return e;const q=pBody.R(.13),x0=q*sin(e),z0=q*cos(e),zb=z0-(z0+.13)*(1-min(1,(p.x/x0)**2));return lerp(e,abs(atan2(p.x,p.z))+(p.z-zb)*2.6,sst(.14,.08,p.y))};
let pBody=null;
const shape=(pr,by,bz,hy,hz)=>{const{g,R,pts}=prf(pr,64,60),p=g.attributes.position,uv=g.attributes.uv,sh=(y,z)=>z*(1+(z>0?bz:-.05)*exp(-(((y-by)/.26)**2)))+sst(hy-.12,hy+.08,y)*hz;for(let i=0;i<p.count;i++)p.setZ(i,sh(p.getY(i),p.getZ(i)));
  const n=g.attributes.normal.clone();g.computeVertexNormals();for(let i=0;i<p.count;i++)if(p.getZ(i)<.05&&abs(p.getX(i))<.02)g.attributes.normal.setXYZ(i,n.getX(i),n.getY(i),n.getZ(i));
  const ix=g.index.array,t=new Float32Array(ix.length*2);for(let k=0;k<ix.length;k++){t[k*2]=abs(1-2*uv.getX(ix[k]));t[k*2+1]=uv.getY(ix[k])}
  pBody={R,t,pts,T:pr.at(-1)[1],hz,at:(a,y)=>{const r=R(y);return{x:r*sin(a),y,z:sh(y,r*cos(a))}},an:(a,v)=>{const k=v*(pts.length-1),i=min(pts.length-2,k|0),p=pts[i],q=pts[i+1],r=lerp(p.x,q.x,k-i),y=lerp(p.y,q.y,k-i);return{x:r*sin(a),y,z:sh(y,r*cos(a))}}};return{g,S:(x,y)=>sqrt(max(0,R(y)**2-x*x))*(1+bz*exp(-(((y-by)/.26)**2)))*1+sst(hy-.12,hy+.08,y)*hz}};
// Bemalung einmal auf ein Bild rechnen: glatte Farbkanten bei wenigen Ecken
const pPaint=f=>{const W=128,Hh=448,d=new Uint8Array(W*Hh*4),c=new T.Color(),B=pBody;for(let j=0;j<Hh;j++)for(let i=0;i<W;i++){c.set(f(B.an((i+.5)/W*PI,(j+.5)/Hh))).convertLinearToSRGB();const k=(j*W+i)*4;d[k]=c.r*255;d[k+1]=c.g*255;d[k+2]=c.b*255;d[k+3]=255}const t=new T.DataTexture(d,W,Hh);t.colorSpace=T.SRGBColorSpace;t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t};
const pMat=tex=>{const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:0});m.userData.u={ft:{value:tex}};m.userData.vp='varying vec2 vT;';patch(m,'figtex',{...FIGO,pars:'uniform sampler2D ft;',vert:'vT=tuv;',color:'if(vT.x>-.5)diffuseColor.rgb=texture2D(ft,vT).rgb;'});const oc=m.onBeforeCompile;m.onBeforeCompile=s=>{oc(s);s.vertexShader='attribute vec2 tuv;\n'+s.vertexShader};return m};
const pMake=(pa,ey,ex)=>{const B=pBody,tx=pPaint(pa[0][1]);pa[0][1]='#fff';const g=merge(pa,true),n=g.attributes.position.count,t=new Float32Array(n*2).fill(-1);t.set(B.t);g.setAttribute('tuv',new T.BufferAttribute(t,2));SHARED.add(g);
  const yr=clamp(max(ey+.09,B.T-.2),0,B.T-.13),hs=max(.8,B.R(yr)/.272),es=B.R(min(ey,B.T-.15))/.272,bs=max(.9,B.R(.6)/.40);return{g,at:B.at,m:pMat(tx),hat:[hs,yr-1.17*hs,B.hz],eye:[es,ey+.015-1.13*es,B.hz],cam:[bs,.9-.9*bs-.07,0],mo:[ey-.1,B.R(ey-.1)+B.hz+.28]}};
const eye2=(pa,S,x,y,r,iris,o={})=>{for(const s of[-1,1]){const z=S(x,y)-r*.35,a=s*Math.atan(x/max(z,.05))*.8;const m=(dx,dy,dz,k,kz=k)=>M4(s*x+sin(a)*dz+dx,y+dy,z+cos(a)*dz,0,a,0,k,k*(o.h||1.12),kz);if(o.w)pa.push([SPH,'#ffffff',m(0,0,0,r*1.35,r*1.1)]);if(iris)pa.push([SPH,iris,m(0,0,o.w?r*.75:0,r,r*.7)]);pa.push([SPH,'#05060d',m(s*(o.in||0)*-r,0,iris?r*.42+(o.w?r*.65:0):o.w?r*.7:0,iris?r*.62:r,r*(o.w?.6:.7))],[SPH,new T.Color(3,3,3),m(-.28*r,.38*r,(o.w?r*1.18:r*.62)+(iris?r*.12:0),r*.27)],[SPH,new T.Color(1.1,1.2,1.5),m(.26*r,-.34*r,(o.w?r*1.18:r*.60)+(iris?r*.1:0),r*.14)]);if(o.lid)pa.push([new T.SphereGeometry(1,20,10,0,TAU,0,PI/2),o.lid,M4(s*x,y+r*.06,z,o.la||.35,a,s*(o.lz||0),r*1.46,r*1.6,r*1.3)])}};
const tailG=c=>[new T.ConeGeometry(.13,.32,12),c,M4(0,.12,-.39,-2.5,0,0,1,1,.35)];
const cone=(r,h,c,x,y,z,rx,ry=0,rz=0,sx=1,sz=1,n=14)=>[new T.ConeGeometry(r,h,n),c,M4(x,y,z,rx,ry,rz,sx,1,sz)];
const flipV=(o,i,L=1,W=1)=>{const g=FLIP(o,i);g.translate(0,0,0);g.scale(1,L,W);return g};
const scF=(sx,dy,tx,tz)=>({sx,dy,tx,tz});
const ARTD=[
()=>{ // König: der bisherige Pinguin, das Küken bleibt wie es war
  const mk=()=>{const s=shape([[0,0],[.22,.012],[.38,.12],[.45,.34],[.425,.58],[.34,.78],[.272,.9],[.285,1.02],[.282,1.15],[.2,1.28],[0,1.36]],.36,.12,.98,.03),pa=[];pa.push([s.g,p=>{const a=abs(atan2(p.x,p.z)),y=p.y;
      if(y>.84){const dark=mixc('#12172e','#28315a',(y-1.1)*4),e=hypot((a-1.42)/.5,(y-1.0-(a-1.4)*.05)/.115);const o=mixc('#ff9d1c','#ffcf52',(1.06-y)*8);let k=mixc(o,dark,(e-.8)*3.4);if(y<.95&&a<1.5)k=mixc(k,'#ffd873',(.95-y)*9*(1.35-a));return k}
      const ed=edU(p,1.12-.34*sst(.5,.86,y));const belly=mixc('#fffdf6','#ffd873',(y-.6)*4.2),back=mixc('#4a63a6','#2a3870',a*.5-.4+y*.2);if(a<ed-.05)return belly;if(a<ed+.13)return mixc(belly,'#0c1022',(a-ed+.05)*16);return mixc('#0c1022',back,(a-ed-.13)*4)}]);
    eyes(pa,1,1.12,1.115,.255);pa.push([new T.ConeGeometry(.062,.29,16),p=>mixc('#0c1022','#232a48',(p.z-.4)*4),M4(0,1.06,.41,PI/2+.1,0,0,1,1,.62)],[new T.ConeGeometry(.052,.24,14),p=>mixc('#ff8a1f','#ff5a3c',(p.z-.36)*6),M4(0,1.028,.385,PI/2+.06,0,0,1,1,.55)],tailG('#1b2550'));return pMake(pa,1.115,.125)};
  return{mk,old:1,f:FLIPG,fx:[.35,.4],fy:[.79,.74],sc:[scF([1,1,1],0,.17,.36),scF([1.24,1,1.24],0,.2,.42)],fl:0}},
()=>{ // Kaiser: schlank, langer Hals, edel
  const mk=ch=>{const s=shape(ch?[[0,0],[.24,.015],[.38,.13],[.43,.34],[.4,.6],[.32,.8],[.285,.92],[.31,1.05],[.3,1.2],[.2,1.33],[0,1.41]]:[[0,0],[.2,.01],[.335,.13],[.395,.36],[.375,.64],[.305,.88],[.225,1.06],[.205,1.18],[.212,1.3],[.16,1.42],[0,1.49]],.4,.13,ch?1:1.2,.045),pa=[],hy=ch?1.1:1.27;
   pa.push([s.g,p=>{const a=abs(atan2(p.x,p.z-(p.y>1.05?.045:0))),y=p.y;if(ch){if(y>.93){const m=hypot((abs(p.x)-.105)/.17,(y-1.1)/.17);return mixc('#ffffff',mixc('#2a3043','#171b2b',(y-1.1)*3),(min(m,hypot(p.x/.13,(y-1.03)/.12))-(p.z>0?.92:0))*8)}return mixc('#dfe4ee','#9aa5bd',(a-.6)*.8)}
     const dark=mixc('#0a0d1a','#1b2240',(y-1.2)*2);if(y>1.02){const e=hypot((a-1.35)/.62,(y-1.13-.05*(a-1.35))/.15),g=mixc('#ff8a00','#ffd64a',(1.2-y)*6);let k=mixc(g,dark,(e-.72)*3);if(y<1.13&&a<1.1)k=mixc('#ffd977',k,(y-1.03)*9+(a-.8)*2);return k}
     const ed=edU(p,1.2-.46*sst(.55,1.02,y)),be=mixc('#fffefa','#ffd35e',(y-.68)*2.9);if(a<ed-.05)return be;if(a<ed+.12)return mixc(be,'#080a14',(a-ed+.05)*17);return mixc('#0d1224',mixc('#7f93c8','#4a5c96',a*.6-.7),(a-ed-.12)*2.6)}]);
   eye2(pa,s.S,ch?.115:.1,hy+.02,ch?.056:.04,null);const z=s.S(0,hy-.05);
   if(ch)pa.push(cone(.05,.16,'#171b2b',0,hy-.07,z+.05,PI/2+.12,0,0,1,.8));else pa.push(cone(.045,.36,p=>mixc('#0a0d1a','#222a45',(p.z-.4)*4),0,hy-.02,z+.13,PI/2+.2,0,0,1,.75),cone(.036,.29,p=>mixc('#ff7a3d','#d84a7a',(p.z-.35)*5),0,hy-.055,z+.1,PI/2+.16,0,0,1,.6));pa.push(tailG(ch?'#8d95ab':'#26305c'));return pMake(pa,hy+.02,.1)};
  return{mk,f:[flipV('#4a5c96','#e6eaf6',1.14,.92),flipV('#8d95ab','#c3cbdb',1,1)],fx:[.32,.35],fy:[.88,.82],sc:[scF([.86,.95,.86],.13,.12,.3),scF([1.06,1,1.06],.07,.16,.36)],fl:['#2a3043','#c9d0dd'],foot:'#2b2f42'}},
()=>{ // Adélie: schwarzer Kopf, weisser Augenring
  const mk=ch=>{const s=shape(ch?[[0,0],[.26,.015],[.41,.13],[.465,.34],[.43,.58],[.35,.76],[.32,.87],[.355,1],[.35,1.15],[.25,1.29],[0,1.37]]:[[0,0],[.22,.012],[.375,.12],[.435,.34],[.41,.58],[.335,.78],[.268,.92],[.285,1.05],[.275,1.18],[.19,1.31],[0,1.39]],.36,.14,1,.035),pa=[];
   pa.push([s.g,p=>{const a=abs(atan2(p.x,p.z)),y=p.y;if(ch)return y>.84?mixc('#55525c','#3b3943',(y-.9)*2):mixc('#97939b','#6e6a74',a*.5);const bl=mixc('#0b0d18','#1c2238',(y-1)*2),ch_=.80-.10*exp(-a*a*9)+a*.03,ed=edU(p,1.13-.34*sst(.5,.86,y));const w=min((ed-a)*22,(ch_-y)*40);return mixc(mixc(mixc('#0b0d18','#36426c',(a-ed)*2.4),bl,(y-.78)*9),'#ffffff',w+.5)}]);
   if(!ch)for(const e of[-1,1])pa.push([SPH,'#ffffff',M4(e*.128,1.12,s.S(.128,1.12)-.012,0,e*.42,0,.066,.07,.026)]);eye2(pa,s.S,ch?.13:.128,1.12,ch?.062:.043,null);const z=s.S(0,1.04);
   pa.push(cone(.07,.2,p=>p.z>z+.1?mixc('#8a3524','#241018',(p.z-z-.1)*9):'#10121f',0,1.05,z+.075,PI/2+.13,0,0,1,.95));for(let i=0;i<(ch?0:5);i++)pa.push(cone(.04,.13,'#0b0d18',(i-2)*.035,1.32-abs(i-2)*.012,-.12-(i%2)*.04,-.95,0,-(i-2)*.12,1,1,7));
   pa.push(cone(.11,.4,ch?'#5d5963':'#0f1220',0,.13,-.38,-2.5,0,0,1.1,.35));return pMake(pa,1.12,.128)};
  return{mk,f:[flipV('#1f2744','#ffffff',1.02,.96),flipV('#6e6a74','#a5a1a9',.9,1)],fx:[.34,.38],fy:[.8,.75],sc:[scF([.98,1,.98],.01,.17,.36),scF([1.2,1,1.2],0,.2,.42)],fl:['#4d4a54','#8d8992'],foot:'#f3a898'}},
()=>{ // Felsenpinguin: gelbe Brauenfedern, rote Augen, frech
  const mk=ch=>{const s=shape(ch?[[0,0],[.26,.015],[.42,.13],[.475,.34],[.44,.58],[.36,.76],[.335,.86],[.38,1],[.375,1.16],[.27,1.31],[0,1.4]]:[[0,0],[.23,.012],[.4,.12],[.455,.34],[.42,.58],[.345,.76],[.3,.88],[.33,1.02],[.325,1.16],[.23,1.3],[0,1.38]],.36,.13,.95,.03),pa=[];
   pa.push([s.g,p=>{const a=abs(atan2(p.x,p.z)),y=p.y;if(ch){if(y>.86)return mixc('#6b5348','#4a382f',(y-.9)*2);return mixc(mixc('#a58a78','#7d6555',a-.3),'#5d4a3f',(a-1.3))}if(y>.83)return mixc('#1d2233','#2c3450',(y-1.05)*3);const ed=edU(p,1.16-.4*sst(.55,.84,y));if(a<ed)return mixc('#ffffff','#f3f0ea',a);return mixc('#12162a','#3a4670',(a-ed)*3-.2+y*.2)}]);
   eye2(pa,s.S,.135,1.1,ch?.07:.066,ch?null:'#e0301e',{lid:ch?null:'#1d2233',la:-.42,lz:-.38});const z=s.S(0,1.03);
   pa.push(cone(.075,.24,p=>mixc('#d8401c','#ff8a3a',(p.y-1)*7),0,1.045,z+.09,PI/2+.16,0,0,1.05,.95),cone(.055,.17,'#b5300f',0,1,z+.06,PI/2+.02,0,0,1,.7));
   const n=ch?3:6;for(const e of[-1,1])for(let i=0;i<n;i++){const L=ch?.13+.03*i:.17+.045*i;pa.push(cone(ch?.022:.03,L,mixc('#ffe14d','#ffb300',i/6),e*(.13+i*.034)+e*L*.33,1.19+i*.012+L*.2,s.S(.13,1.18)*(1-i*.13)-L*.2,-.6-i*.12,0,-e*(.95-i*.06),1,.6,7))}
   if(!ch)for(let i=0;i<9;i++)pa.push(cone(.045,.2+.05*(i%3),'#161a2b',(i%3-1)*.085,1.36,.06-(i/3|0)*.1,-.35-(i/3|0)*.3,0,-(i%3-1)*.35,1,1,7));pa.push(tailG(ch?'#5d4a3f':'#12162a'));return pMake(pa,1.1,.135)};
  return{mk,f:[flipV('#232b49','#f2f2f4',1,1),flipV('#6b5545','#a58a78',.85,1)],fx:[.36,.4],fy:[.79,.74],sc:[scF([1.05,1,1.05],0,.17,.38),scF([1.24,1,1.24],0,.2,.42)],fl:['#6b5348','#a58a78'],foot:'#ff8f6a'}},
()=>{ // Zwergpinguin: klein, schieferblau, helle Augen
  const mk=ch=>{const s=shape(ch?[[0,0],[.28,.015],[.44,.13],[.485,.34],[.45,.58],[.38,.78],[.36,.9],[.37,1.03],[.33,1.16],[.22,1.27],[0,1.34]]:[[0,0],[.25,.012],[.42,.13],[.47,.36],[.44,.6],[.375,.8],[.345,.93],[.35,1.06],[.3,1.19],[.19,1.28],[0,1.33]],.38,.12,.98,.05),pa=[];
   pa.push([s.g,p=>{const a=abs(atan2(p.x,p.z)),y=p.y;if(ch){const w=(.95-a)*4+(.7-y)*3;return mixc(mixc('#9d8d80','#7a6b60',a*.4+(y-.8)*.4),'#efe8df',w)}const bk=mixc(mixc('#6f9ddd','#3f69b4',a*.45-.25),'#2f5298',(y-1.05)*2.6),ed=y>.86?1.02-1.2*sst(.93,1.1,y):edU(p,1.18-.16*sst(.55,.86,y));return mixc(bk,mixc('#ffffff','#e6edf8',(a-.4)*.9),(ed-a)*13+.5)}]);
   eye2(pa,s.S,ch?.14:.142,1.09,ch?.066:.056,ch?null:'#d5e4ee');const z=s.S(0,1);pa.push(cone(.062,.2,p=>mixc('#2a3150','#454e76',(p.y-1)*9),0,1.015,z+.075,PI/2+.2,0,0,1,.95),cone(.046,.14,'#e39aa0',0,.985,z+.05,PI/2+.08,0,0,1,.7));pa.push([new T.ConeGeometry(.12,.24,12),ch?'#7a6b60':'#3f69b4',M4(0,.12,-.42,-2.5,0,0,1,1,.35)]);return pMake(pa,1.09,.142)};
  return{mk,k:.8,f:[flipV('#3f69b4','#ffffff',.98,1.05),flipV('#7a6b60','#d8cdc2',.85,1.05)],fx:[.4,.41],fy:[.74,.72],sc:[scF([1.22,1,1.22],-.03,.19,.42),scF([1.28,1,1.28],-.02,.2,.44)],fl:['#75665b','#a89a8d'],foot:'#f0b3ab'}},
()=>{ // Kugel: ein einziger runder Körper, Herzgesicht
  const mk=ch=>{const s=shape(ch?[[0,0],[.34,.01],[.52,.16],[.57,.44],[.55,.74],[.46,1],[.28,1.2],[0,1.28]]:[[0,0],[.3,.012],[.47,.14],[.535,.4],[.525,.68],[.47,.94],[.36,1.15],[.2,1.28],[0,1.33]],.4,.06,2,0),pa=[];const ey=ch?.82:.9,ex=ch?.17:.165;
   pa.push([s.g,p=>{const a=abs(atan2(p.x,p.z))+.9-edU(p,.9),y=p.y,f=p.z>-.2;const hd=f?min(hypot((abs(p.x)-.15)/.215,(y-ey)/.215),hypot(p.x/.2,(y-ey+.1)/.2)):9;const be=f?hypot(a/1.02,(y-.3)/.62):9;if(ch){return mixc('#ffffff',mixc('#d9dfec','#aab3c9',y*.7),(min(hd,be*1.05)-.92)*9)}const back=mixc('#3d55a8','#23306b',a*.35+(1.2-y)*.2);return mixc(mixc('#ffffff','#fff1d6',(.75-y)),back,(min(hd,be)-.95)*14)}]);
   eye2(pa,s.S,ex,ey,ch?.085:.078,null,{h:1.2});const bz=s.S(0,ey-.09);pa.push([SPH,'#ff9a2e',M4(0,ey-.085,bz+.01,0,0,0,.075,.045,.075)],[SPH,'#f27a1c',M4(0,ey-.115,bz,0,0,0,.055,.03,.055)]);for(const e of[-1,1])pa.push([SPH,'#ffa3b1',M4(e*(ex+.12),ey-.115,s.S(ex+.12,ey-.115)-.012,0,e*.6,0,.06,.036,.02)]);pa.push(tailG(ch?'#b9c1d4':'#23306b'));return pMake(pa,ey,ex)};
  return{mk,f:[flipV('#2b3a80','#dfe5f6',.86,1.15),flipV('#aab3c9','#dfe5f0',.72,1.2)],fx:[.5,.53],fy:[.74,.7],sc:[scF([1.66,1.05,1.66],-.13,.24,.54),scF([1.8,1.05,1.8],-.27,.24,.6)],fl:0,hat:.98}},
()=>{ // Knautsch: birnenförmig, schläfrige Glubschaugen, breiter Schnabel
  const mk=ch=>{const s=shape(ch?[[0,0],[.3,.012],[.47,.13],[.5,.32],[.44,.56],[.35,.76],[.32,.9],[.33,1.04],[.27,1.18],[0,1.29]]:[[0,0],[.35,.012],[.525,.13],[.56,.32],[.485,.58],[.36,.8],[.285,.95],[.275,1.1],[.2,1.23],[0,1.3]],.32,.1,2,0),pa=[],C=ch?'#8fb0b8':'#1f6473',K=ch?'#6d929c':'#123f4c',ey=ch?1.1:1.16;
   pa.push([s.g,p=>{const a=abs(atan2(p.x,p.z))+.9-edU(p,.9),y=p.y;const be=hypot(a/1.12,(y-.34)/(ch?.5:.56));return mixc(mixc('#fff3dc','#ffe0ae',(.5-y)),mixc(C,K,a*.4+(.9-y)*.3),(be-.96)*13)}]);
   eye2(pa,(x,y)=>s.S(x,min(y,1.12))-.03,ch?.125:.118,ey,ch?.092:.09,null,{w:1,h:1.05,lid:C,la:ch?-.15:.12,in:.12});const z=s.S(0,1);
   pa.push([sph(20,12),'#ffa126',M4(0,ey-.15,z+.07,.12,0,0,.165,.05,.15)],[sph(20,12),'#e87a12',M4(0,ey-.19,z+.045,.2,0,0,.135,.035,.12)],[SPH,'#8a4408',M4(.035,ey-.115,z+.13,0,0,0,.011)],[SPH,'#8a4408',M4(-.035,ey-.115,z+.13,0,0,0,.011)]);for(let i=-1;i<2;i++)pa.push(cone(.022,.24-.05*abs(i),K,i*.05,1.36,-.02,-.3,0,-i*.45,1,1,7));pa.push(tailG(K));return pMake(pa,ey,.12)};
  return{mk,f:[flipV('#1a5563','#ffe9c4',1.05,1.1),flipV('#7ea3ac','#dcebec',.85,1.1)],fx:[.42,.4],fy:[.72,.7],sc:[scF([1.1,1,1.1],-.02,.17,.4),scF([1.15,1,1.15],-.05,.18,.42)],fl:0,foot:'#ffa126'}},
];
const ARTC=[],artOf=i=>{if(!ARTC[i]){const d=ARTC[i]=ARTD[i]();d.bd=[];d.r=d.old?FLIPR:d.f.map(mir);d.ft=d.foot?footG(d.foot,'#3a2a2a'):FOOT;d.fg=d.fl?merge([[CHB,p=>p.y>.84?d.fl[0]:d.fl[1]]]):null;for(const g of[...d.f,...d.r,d.ft,d.fg])if(g)SHARED.add(g)}return ARTC[i]},artBody=(d,ch)=>d.bd[ch]=d.bd[ch]||d.mk(ch);
function makePenguin(st,color,art=0){
  const o=new T.Group(),tilt=new T.Group(),b=new T.Group(),ch=st===0?1:0;o.add(tilt);tilt.add(b);tilt.position.y=.62;b.position.y=-.62;
  const d=artOf(art),o0=ch&&d.old,q=o0?null:artBody(d,ch),ft=ch&&(o0||d.fl)?FOOTC:d.ft,body=q?mesh(q.g,q.m):mesh(BODY[1]),L=mesh(d.f[ch]),R=mesh(d.r[ch]),A=mesh(ft),B=mesh(ft);let tail=null;
  L.position.set(ch?.4:.35,ch?.74:.79,0);R.position.set(ch?-.4:-.35,ch?.74:.79,0);A.position.set(.15,.045,.08);B.position.set(-.15,.045,.08);b.add(body,L,R,A,B);L.receiveShadow=R.receiveShadow=false;
  L.position.set(d.fx[ch],d.fy[ch],0);R.position.set(-d.fx[ch],d.fy[ch],0);if(o0||ch&&d.fg)FLUFF.forEach((m,i)=>{const f=mesh(o0?FLUFFG:d.fg,m,false);f.receiveShadow=true;b.add(f)});
  if(color){const[s1,s2]=scarf(color);const s=mesh(s1);tail=mesh(s2);tail.position.set(.17,.82,.36);const w=d.sc[ch];s.scale.set(...w.sx);s.position.y=.85*(1-w.sx[1])+w.dy;tail.position.set(w.tx,.82+w.dy,w.tz);b.add(s,tail)}
  const s=new T.Mesh(FISHG,SHINY);s.scale.setScalar(.75);s.rotation.set(0,PI/2,0);s.position.set(0,q?q.mo[0]:1.03,q?q.mo[1]:.56);s.visible=false;b.add(s);
  o.scale.setScalar(SCALE[st]*(d.k||1));o.u={q,tilt,b,L,R,A,B,s,st,color,tail,body,slap:0,pit:0,ph:Math.random()*9,my:.62};return o;
}
// Modi: 0 stehen/gehen, 1 Bauch, 2 geklapst, 3 schwimmen, 4 Luft, 5 Rutsche
function posePenguin(o,mode,sp,pitch,roll,dt,tm){
  if(mode===86||mode===91)mode=0;else if(mode===87||mode===92)mode=4;else if(mode===83){mode=abs(pitch)>.25?4:0;sp*=.18} // Riese auf Tokoro: geht wie ein Pinguin, nur langsamer im Takt
  const u=o.u,b=u.b,ly=mode===1||mode===2||mode===3||mode===5||mode===61;
  const tx=ly?PI/2:mode===6?.28-pitch*.8:0;if(mode===7||u.bx)packPose(o,mode,tm);u.pit=mode===4?pitch:adiff(u.pit,0)+adiff(tx+(mode===3||mode===5||mode===1?-pitch:0),u.pit)*(1-exp(-dt*12));
  u.tilt.rotation.set(u.pit,0,0);b.rotation.y=roll;u.my=lerp(u.my,mode===3?.45:ly?.4:.62,1-exp(-dt*14));u.tilt.position.y=u.my;
  u.ph+=dt*(mode===3?5+sp*1.1:mode===0?sp*2.7:0);const w=min(1,sp/2),s=sin(u.ph);
  let l=.13,r=.13,lx=0,rx=0;const br=1+sin(tm*2.1+u.st*2+o.id)*.012*(1-w);u.body.scale.set(br,1+abs(s)*.03*w*(mode===0?1:0),br);
  if(mode===0){u.A.rotation.x=u.B.rotation.x=0;b.rotation.z=s*.15*w;b.rotation.y+=sin(tm*.7+o.id*2.3)*.12*(1-w);u.A.position.y=.045+max(0,s)*.13*w;u.B.position.y=.045+max(0,-s)*.13*w;u.A.position.z=.08+cos(u.ph)*.09*w;u.B.position.z=.08-cos(u.ph)*.09*w;l=r=.13+.3*w+.04*sin(tm*2+u.ph)}
  else{b.rotation.z=0;{const k=ly?1:0,t=mode===3?s*.3:0;u.A.position.set(.15,.045-.02*k,.08-.05*k);u.B.position.set(-.15,.045-.02*k,.08-.05*k);u.A.rotation.x=1.35*k+t;u.B.rotation.x=1.35*k-t}if(mode===3){l=r=.75+s*.6}else if(mode===2){l=r=1.5+sin(tm*30)*.15}else if(mode===4){l=r=1.2+sin(tm*18)*.3}else l=r=.55}
  if(mode===10){l=r=.1;lx=rx=-1.15+sin(tm*7)*.08}
  if(mode===14)l=r=.7+sin(tm*5)*.12;if(mode===15)l=r=1.5;if(mode===16)l=r=2.1+sin(tm*22)*.5;if(mode===17)l=r=1+sin(tm*14)*.3;
  if(mode===11)l=r=2.6+sin(tm*9)*.3;if(mode===12)l=r=1+sin(tm*7)*.6;if(mode===13){l=r=.12;lx=rx=-1.25+sin(tm*3)*.15}
  if(mode===8)l=r=2.75+sin(tm*3)*.1;if(mode===9)l=r=.5+sin(tm*16)*.25;if(mode===8||u.ba){if(!u.ba){u.ba=mesh(BAG,SHINY);u.ba.scale.setScalar(1.05);o.add(u.ba)}u.ba.visible=mode===8;u.ba.position.y=-.1}
  if(mode===6)l=r=.9+sin(tm*5+o.id)*.25;if(mode===7)l=r=.02;
  if(u.slap>0){u.slap-=dt;const k=1-clamp(u.slap/.3,0,1);r=.3+1.4*sin(k*PI);rx=lerp(1.4,-1.9,k);b.rotation.y+=lerp(-.6,.9,k)*sin(k*PI)}
  if(u.dick){l+=u.dick*.55;r+=u.dick*.55}u.L.rotation.set(lx,0,l);u.R.rotation.set(rx,0,-r);
  if(u.tail)u.tail.rotation.set(ly?-.1+sin(tm*(8+sp))*.22:-.3-(u.dick||0)*1.1-min(sp,6)*.03+sin(tm*3+o.id)*.05,ly?0:.25,.12+sin(tm*(3+sp*.8)+o.id)*(.07+min(sp,10)*.02));
}
function packPose(o,mode,tm){const u=o.u;if(!u.bx){u.bx=giftGroup(1);u.bx.scale.set(1.78,1.62,1.78);u.b.add(u.bx)}const on=mode===7;u.bx.visible=on;for(const m of[u.L,u.R,u.A,u.B])m.visible=!on;if(u.tail)u.tail.visible=!on;const w=on&&(u.wig>tm);u.b.rotation.z=0;u.tilt.rotation.z=w?sin(tm*46)*.16:on?sin(tm*2)*.03:0}
// Robbe
const SEALG=(()=>{const g=new T.SphereGeometry(1,64,40),p=g.attributes.position,pow2=v=>v*v;
  for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const k=.52*(z<0?1-.62*pow2(-z):1-.28*z*z)*(1+.07*exp(-pow2((z-.75)/.16)));p.setXYZ(i,x*k,y*k*.86+.42+(z>.45?(z-.45)*.62:0),z*1.25)}g.computeVertexNormals();
  const pa=[[g,q=>{const n=sin(q.x*19+3+sin(q.z*7))*sin(q.z*13+sin(q.x*9)*1.4)*sin(q.y*17+1);const b=mixc('#eceef6','#8d99b8',(q.y-.16)*4.5);return mixc(mixc(b,'#6f7da0',(q.y-.6)*2),'#333c5a',(n-.2)*7*sst(.2,.4,q.y))}]];
  for(const s of[-1,1]){pa.push([SPH,'#04050b',M4(s*.185,.88,1.05,0,0,0,.075)],[SPH,new T.Color(3,3,3),M4(s*.17,.91,1.118,0,0,0,.02)],[SPH,new T.Color(1,1.2,1.6),M4(s*.205,.862,1.118,0,0,0,.011)],[SPH,'#f4f5fb',M4(s*.075,.71,1.19,0,0,0,.1,.082,.09)],[SPH,'#6f7da0',M4(s*.56,.15,.38,0,s*.5,s*-.3,.36,.05,.17)],[SPH,'#6f7da0',M4(s*.17,.26,-1.42,0,s*-.45,0,.12,.045,.34)]);
    for(let k=0;k<3;k++)pa.push([new T.CylinderGeometry(.005,.002,.32,4),'#fff',M4(s*.26,.72+k*.035-.03,1.2,0,s*.35,s*(PI/2+.18*(k-1)))])}
  pa.push([SPH,'#0a0c16',M4(0,.785,1.265,0,0,0,.062,.045,.045)]);return merge(pa)})();
// Orka
const ORCG=(()=>{const g=new T.SphereGeometry(1,96,64),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=z<0?1-.86*z*z:1-.18*z*z;p.setXYZ(i,x*k,y*k*1.02-(z>.6?(z-.6)*.12:0),z*(z<0?3.1:2.2))}g.computeVertexNormals();
  const B='#0a0e1f',W='#f6f8ff',pa=[[g,q=>{const X=abs(q.x);const ey=(q.z-1.18)**2/.25+(q.y-.36-(q.z-1.18)*.12)**2/.036;let k=mixc(W,B,(ey-.85)*5);if(X<.35)k=new T.Color(B);
     const be=q.y+.42-.42*exp(-(((q.z+1.05)/.45)**2))+ (q.z<-1.9?1:0);if(q.y<.2)k=mixc(W,k,be*14);const sd=((q.z+.75)/.5)**2+((q.y-.72)/.22)**2;return mixc('#7d88a6',k,sd*1.5-.5)}]];
  const fin=new T.Shape();fin.moveTo(0,0);fin.quadraticCurveTo(-.35,.9,-.75,1.5);fin.quadraticCurveTo(-.7,.6,-.95,0);const fg=new T.ExtrudeGeometry(fin,{depth:.06,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:3,curveSegments:14});
  pa.push([fg,B,M4(-.03,.85,-.1,0,-PI/2,0)]);
  for(const s of[-1,1])pa.push([sph(20,14),B,M4(s*1.15,-.45,.75,0,s*.5,s*-.35,.66,.09,.36)],[sph(20,14),B,M4(s*.55,.05,-3.2,0,s*.45,0,.72,.07,.32)],[SPH,'#02030a',M4(s*.735,.13,1.62,0,0,0,.07)],[SPH,new T.Color(3,3,3),M4(s*.79,.16,1.655,0,0,0,.018)]);
  return merge(pa)})();
// Steine, Fische, Ei
const PEBG=(()=>{const g=new T.SphereGeometry(.2,18,12),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.1*sin(x*13+1)*cos(z*11)+.05*sin(y*21);p.setXYZ(i,x*k*1.18,y*k*.72,z*k*.95)}g.computeVertexNormals();return merge([[g,'#fff']])})(),
 FISHG=(()=>{const g=sph(22,16),p=g.attributes.position;for(let i=0;i<p.count;i++){const z=p.getZ(i),k=z<0?1-.55*z*z:1-.1*z*z;p.setXYZ(i,p.getX(i)*k,p.getY(i)*k,z)}g.computeVertexNormals();
  const s=new T.Shape();s.moveTo(0,0);s.quadraticCurveTo(.12,.05,.22,.2);s.quadraticCurveTo(.15,0,.22,-.2);s.quadraticCurveTo(.12,-.05,0,0);const t=new T.ShapeGeometry(s,8),f=new T.Shape();f.moveTo(-.14,0);f.quadraticCurveTo(0,.16,.16,.02);const fg=new T.ShapeGeometry(f,8),dbl=(G,m)=>[[G,'#dfe8f5',m],[G,'#dfe8f5',m.clone().multiply(M4(0,0,0,0,PI,0,-1,1,1).multiply(M4()))]];
  const pa=[[g,q=>{const st=sin(q.z*34)>.55&&q.y>.0?.55:1;return q.y<-.02?'#ffffff':new T.Color().setScalar(st*(.75+q.y*2))},M4(0,0,0,0,0,0,.065,.13,.3)],[t,'#e8eefa',M4(0,0,-.27,0,PI/2,0)],[t,'#e8eefa',M4(0,0,-.27,PI,PI/2,0)],[fg,'#cfd9ea',M4(0,.1,0,0,PI/2,0)],[fg,'#cfd9ea',M4(0,.1,0,0,-PI/2,0)]];
  for(const e of[-1,1])pa.push([sph(8,6),'#fff',M4(e*.05,.03,.2,0,0,0,.024)],[sph(8,6),'#04050b',M4(e*.064,.03,.206,0,0,0,.015)]);return merge(pa)})(),
 EGGG=(()=>{const g=new T.SphereGeometry(1,48,36),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),k=1-.16*y;p.setXYZ(i,p.getX(i)*k*.72,y,p.getZ(i)*k*.72)}g.computeVertexNormals();return merge([[g,q=>mixc('#fff6e4','#8fa3c8',(sin(q.x*17+q.y*3)*sin(q.y*13)*sin(q.z*15+q.x*4)-.38)*9)]])})();
const PCOL=['#8f95ad','#c4b8c6','#6c7590','#e9e0e4','#a98d92'].map(col),IM=(g,n,mt=STONE)=>{const m=new T.InstancedMesh(g,mt,n);m.receiveShadow=true;m.frustumCulled=false;m.castShadow=true;scene.add(m);return m};
const D=new T.Object3D(),hideI=(m,i)=>{D.position.set(0,-500,0);D.updateMatrix();m.setMatrixAt(i,D.matrix)};
// Namen liegen auf Ebene 2: In den Zeichenstilen werden sie erst nach dem Filter gezeichnet, die Tiefe prüft der Shader selbst
const LBU={ld:{value:null},ls:{value:new T.Vector2(1,1)},lo:{value:0}},lbSh=s=>{Object.assign(s.uniforms,LBU);s.fragmentShader='uniform highp sampler2D ld;uniform vec2 ls;uniform float lo;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nif(lo>.5&&gl_FragCoord.z>texture2D(ld,gl_FragCoord.xy*ls).r+1e-5)discard;diffuseColor.rgb=pow(diffuseColor.rgb,vec3(2.2))*(lo>.5?1.:1.6);')};
function drawLabels(){const b=scene.background,m=cam.layers.mask;scene.background=null;cam.layers.set(2);LBU.ld.value=RT.depthTexture;LBU.ls.value.set(1/RT.width,1/RT.height);LBU.lo.value=1;ren.shadowMap.autoUpdate=false;ren.autoClear=false;scene.matrixWorldAutoUpdate=false;ren.setRenderTarget(null);ren.clearDepth();ren.render(scene,cam);scene.matrixWorldAutoUpdate=true;ren.autoClear=true;ren.shadowMap.autoUpdate=true;LBU.lo.value=0;LBU.ld.value=null;cam.layers.mask=m;scene.background=b}
function label(txt,c='#fff'){
  const k=document.createElement('canvas');k.width=320;k.height=64;const x=k.getContext('2d');x.font='34px "Lilita One",sans-serif';x.textAlign='center';x.lineWidth=9;x.lineJoin='round';x.strokeStyle='#16224a';x.fillStyle=c;x.strokeText(txt,160,44);x.fillText(txt,160,44);
  const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(k),depthWrite:false,transparent:true}));s.material.onBeforeCompile=lbSh;s.scale.set(2.5,.5,1);s.renderOrder=5;s.layers.set(2);return s;
}
const freeLabel=s=>{s.material.map.dispose();s.material.dispose();s.removeFromParent()};

// ───────── Rutschen ─────────
const ICE=patch(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.09,transparent:true,opacity:.95}),'rutsche',{color:`diffuseColor.rgb*=.86+.28*fbm(vWP.xz*2.3+vWP.y);`,normal:`{vec3 g=vec3(vn(vWP.xz*2.2),0.,vn(vWP.zx*2.2+5.))-.5;normal=normalize(normal+(viewMatrix*vec4(g,0.)).xyz*.16);}`,emis:RIM+`totalEmissiveRadiance+=vec3(.02,.42,.55)*(.14+.5*pow(1.-nv_,2.));`+CAUS});
function buildSlide(xz,p3){if(!Array.isArray(xz===null?p3:0))p3=null;
  let p,y,N,lip=false;if(p3){p=new T.CatmullRomCurve3(p3,false,'centripetal').getSpacedPoints(round(new T.CatmullRomCurve3(p3,false,'centripetal').getLength()));N=p.length;y=p.map(v=>v.y)}else{
  // xz: [x,z,x,z,…]; Höhen und Schanze werden bei allen gleich berechnet
  const c=[];for(let i=0;i<xz.length;i+=2)c.push(new V3(xz[i],0,xz[i+1]));
  if(c.length<2)return null;const L=c.reduce((s,p,i)=>i?s+p.distanceTo(c[i-1]):0,0);if(L<4)return null;
  const cr=c.length>2?new T.CatmullRomCurve3(c,false,'centripetal'):new T.LineCurve3(c[0],c[1]);
  const n=clamp(round(L),6,120);p=cr.getSpacedPoints(n);let G=p.map(q=>max(H(q.x,q.z),0));
  const e=p[p.length-1],q=p[p.length-3],dl=hypot(e.x-q.x,e.z-q.z)||1,dx=(e.x-q.x)/dl,dz=(e.z-q.z)/dl;
  if(H(e.x,e.z)>4)for(let k=1;k<=11;k++)if(H(e.x+dx*k,e.z+dz*k)<-3){lip=true;for(let m=1;m<=k+1;m++){p.push(new V3(e.x+dx*m,0,e.z+dz*m));G.push(0)}break}
  N=p.length;y=new Array(N);const endY=G[n]+.3;y[N-1]=lip?endY-.2:endY;
  for(let i=N-2;i>=0;i--)y[i]=max(i<=n?G[i]+.3:0,y[i+1]+(i>=n?.02:.06));
  for(let k=0;k<4;k++)for(let i=1;i<N-1;i++)y[i]=max((i<=n?G[i]:0)+.22,(y[i-1]+y[i]*2+y[i+1])/4);
  if(lip){y[N-1]+=1.1;y[N-2]+=.5;y[N-3]+=.15}}
  const cum=[0];p.forEach((v,i)=>{v.y=y[i];if(i)cum.push(cum[i-1]+v.distanceTo(p[i-1]))});
  const P=[],C=[],I=[],U=13,cc=[col('#ffffff'),col('#aee3f7'),col('#7ccdf0')];
  for(let i=0;i<N;i++){const a=p[max(0,i-1)],b=p[min(N-1,i+1)],l=hypot(b.x-a.x,b.z-a.z)||1,rx=-(b.z-a.z)/l,rz=(b.x-a.x)/l;
    for(let j=0;j<U;j++){const u=(j/(U-1)*2-1),h=.62*abs(u)**2.4;P.push(p[i].x+rx*u*1.05,p[i].y+h,p[i].z+rz*u*1.05);const k=j===0||j===U-1?cc[0]:(i%6<1?cc[2]:cc[1].clone().lerp(cc[0],abs(u)**3));C.push(k.r,k.g,k.b);if(i&&j){const A=i*U+j;I.push(A,A-1,A-U,A-1,A-U-1,A-U)}}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();
  const o=new T.Group(),m=mesh(g,ICE);m.receiveShadow=true;o.add(m);
  const pl=[];for(let i=p3?7:2;i<N-1;i+=5){const h=H(p[i].x,p[i].z),d=p[i].y-h;if(d>.9&&h>-2)pl.push([new T.CylinderGeometry(.16,.34,d,6),'#a9e2f8',M4(p[i].x,h+d/2-.05,p[i].z)])}
  for(const s of[-1,1]){const a=p[0],b=p[1],l=hypot(b.x-a.x,b.z-a.z)||1,x=a.x-(b.z-a.z)/l*1.15*s,z=a.z+(b.x-a.x)/l*1.15*s,h=p3?a.y-.3:H(x,z);pl.push([new T.CylinderGeometry(.09,.13,a.y-h+2.2,6),'#ff7a1a',M4(x,(h+a.y+2.2)/2,z)],[SPH,'#fff',M4(x,a.y+2.3,z,0,0,0,.2)])}
  o.add(mesh(merge(pl)));
  return{o,p,cum,len:cum[N-1],lip};
}
function slideAt(s,d,out,tan){let i=1;const c=s.cum;while(i<c.length-1&&c[i]<d)i++;const a=s.p[i-1],b=s.p[i],f=clamp((d-c[i-1])/(c[i]-c[i-1]||1),0,1);out.lerpVectors(a,b,f);tan.subVectors(b,a).normalize()}
const freeObj=o=>{o.removeFromParent();o.traverse(m=>{if(m.isMesh&&!SHARED.has(m.geometry))m.geometry.dispose()})};
const SHARED=new Set([FLUFFG,...BODY,...FLIPG,...FLIPR,FOOT,FOOTC,SPH,SEALG,ORCG,PEBG,FISHG,EGGG]);

const GCOL=['#e2263f','#2f7bff','#22a86b','#ffc22e','#ff6fae','#f4f0ff'].map(c=>new T.MeshStandardMaterial({vertexColors:true,color:c,roughness:.4}));
// ───────── Nester ─────────
function nestView(){const o=new T.Group();scene.add(o);return{o,key:'',ch:[],pa:null,egg:null,lb:null}}
function drawNest(v,n,name,tm,dt){ // n:[x,z,steine,partnerSeit(s),ei,küken[],hunger]
  const key=[n[0],n[1],n[2],n[7]|0,n[8]|0,n[9]|0,n[10]|0,n[11]|0,n[5].length,n[5].join(),name].join('|');
  if(v.key!==key){
    v.key=key;v.o.clear();v.ch=[];v.pa=null;v.egg=null;if(v.lb)freeLabel(v.lb);
    v.y=H(n[0],n[1]);v.o.position.set(n[0],v.y,n[1]);const pa=[[new T.CylinderGeometry(1.02,1.5,.16,40),'#f3f4ff',M4(0,.0,0)]];
    for(let i=0;i<min(n[2],20);i++){const r=i<12?1.05:.92,k=i<12?i:i-12+.5,a=k/12*TAU;pa.push([PEBG,'#'+PCOL[i%5].getHexString(),M4(cos(a)*r,i<12?.16:.36,sin(a)*r,0,a*3,0,1.25)])}
    // Ab 20 Steinen: Aussenring, danach wachsen sechs Steintürmchen reihum
    const add=(r,a,y,k,s=1.25)=>pa.push([PEBG,'#'+PCOL[k%5].getHexString(),M4(cos(a)*r,H(n[0]+cos(a)*r,n[1]+sin(a)*r)-v.y+y,sin(a)*r,0,a*3+y*4,0,s)]);
    for(let i=20;i<min(n[2],38);i++)add(1.5,(i-20)/18*TAU,.1,i);for(let i=38;i<min(n[2],NSM);i++){const j=(i-38)/6|0;add(2.12+sin(i*2.3)*.03,(i%6)/6*TAU,.1+j*.17,i*3+j,1.35-j*.075)}
    for(let i=0;i<(n[7]|0);i++){const a=i/6*TAU+.5,m=giftGroup();m.children[0].material=GCOL[i%6];m.position.set(cos(a)*1.62,.02,sin(a)*1.62);m.rotation.y=a*2;m.scale.setScalar(.85);v.o.add(m)}
    for(let i=0;i<min(12,n[8]|0);i++){const a=i/12*TAU+.13;pa.push([SPH,'#fff3ee',M4(cos(a)*1.32,.34,sin(a)*1.32,0,0,0,.12)])}
    for(let i=0;i<min(16,n[10]|0);i++){const a=i/16*TAU+.2,r=1.72+(i%2)*.16;pa.push([MUG[i%3],['#ffd9c9','#f3c98f','#ff8a5a'][i%3],M4(cos(a)*r,H(n[0]+cos(a)*r,n[1]+sin(a)*r)-v.y+.08,sin(a)*r,.2,-a,0,1.35)])}
    if(n[11]){const c=TUC[n[11]-1];pa.push([new T.CylinderGeometry(.98,1.0,.05,30),p=>floor((p.x+3)*4.4)%2?c[0]:c[1],M4(0,.12,0)])}
    v.geo&&v.geo.dispose();v.geo=merge(pa);const m=mesh(v.geo,STONE);m.receiveShadow=true;v.o.add(m);
    v.egg=mesh(EGGG,SHINY);v.egg.scale.setScalar(.3);v.egg.position.y=.36;v.o.add(v.egg);
    v.pa=makePenguin(2,'#ff6fae',n[9]|0);v.o.add(v.pa);
    n[5].forEach((g,i)=>{const c=makePenguin(0,0,n[9]|0);c.scale.setScalar(.34+.07*g);v.o.add(c);v.ch.push(c)});
    v.lb=label(name);v.lb.position.y=2.5;v.o.add(v.lb);
  }
  v.egg.visible=n[4]>=0;v.egg.rotation.z=n[4]>=0&&n[2]<10?sin(tm*55)*.05:n[4]>70?sin(tm*22)*.16*((tm%1.6)<.5):0;
  v.pa.visible=n[3]>=0;
  if(n[3]>=0){const k=clamp(n[3]/7,0,1),d=lerp(16,n[4]>=0?0:.95,k);v.pa.position.set(d*.8,k<1?H(n[0]+d*.8,n[1]-d*.6)-v.y:.12,-d*.6);v.pa.rotation.y=k<1?atan2(-.8,.6):sin(tm*.4)*.8;posePenguin(v.pa,0,k<1?2.4:0,0,0,dt,tm);if(n[4]>=0&&k>=1){v.pa.position.y=.2;v.egg.position.z=.42}else v.egg.position.z=0}
  v.ch.forEach((c,i)=>{c.visible=!v.out;const a=i*2.1+.6+sin(tm*.5+i)*.4,h=n[6]<25;c.position.set(cos(a)*.62,.14+(h?abs(sin(tm*7+i))*.12:0),sin(a)*.62);c.rotation.y=atan2(cos(a),sin(a))+sin(tm+i);posePenguin(c,0,h?1.2:.2,0,0,dt,tm)});
}
