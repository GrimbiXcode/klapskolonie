// ═════════ Atlantis: Bewohner, Strömungen, Scherben des Sonnenherzens ═════════
let wBaut=false; // wahr, solange ein Weltteil baut: Seine Geometrien räumt der Lader wieder ab
const kGeo=f=>{const o=kS,s=kS=sink();kFrame(0,0,0,0);f();kS=o;const t=new T.BufferGeometry();for(const[a,b]of[['position','P'],['normal','N'],['color','C']])t.setAttribute(a,new T.BufferAttribute(s[b].slice(0,s.n*3),3));if(!wBaut)SHARED.add(t);return t};
const aMesh=(f,m=ATS,p=ATG)=>{const o=mesh(kGeo(f),m);p.add(o);return o};
const SCOL=[[3.2,1.9,.35],[.4,1.5,3.6],[3.4,.6,1.8],[.5,3,1.2],[1.9,.7,3.6]].map(c=>hdr(...c)),TONE=[392,440,523.3,587.3,659.3];
const AT={r:0,s:[0,0,0,1,0],h:[null,null,null,null,null],lk:[0,0,0,0,0],aw:0,kp:0,bp:0,la:null},atlOn=()=>P.z<-120&&P.y<4||P.z<-190;
let atK=0;skyU.fw.value=scene.fog.color;const ADIR=new V3(-.25,.92,.3).normalize(),FOGD=new T.Color(.007,.052,.135),FOGH=new T.Color(.035,.12,.21);

// ───────── Strömungen und Blasensäulen ─────────
const cPts=(c,cl)=>{const k=new T.CatmullRomCurve3(c.map(p=>new V3(...p)),cl,'centripetal'),n=round(k.getLength()/2);return{k,p:k.getSpacedPoints(n).slice(0,cl?n:n+1)}};
const ringP=(R,y,d)=>Array.from({length:36},(_,i)=>{const[x,z]=aP(R,d*i/36*TAU);return[x,y,z]});
const CUR=[[[[19,-3,-137],[22,-9,-150],[31,-20,-172],[36.5,-29,-190],[36.6,-38,-205],[36.6,-42.5,-217],[36.6,-42.5,-238]],0,20,3.1],[[[43.4,-42.5,-238],[43.4,-42.5,-217],[43.4,-37,-205],[42,-28,-190],[37,-18,-172],[31,-7,-150],[29,-2,-137]],0,20,3.1],[ringP(103.5,-50.3,1),1,18,3.4],[ringP(56.5,-49.7,-1),1,15,3.2]].map(([c,cl,v,R])=>({...cPts(c,!!cl),cl,v,R}));
const VENT=[[...FOUNT,0,2.6,16],[AX+6,AZ+110,0,2,10],[...aP(69,PI),0,1.9,9],[GARP[0]+3,GARP[1]+10,0,1.9,9],[STALLP[0]-9,STALLP[1]+6,0,1.9,9],[...MZP,1.2,1.3,3],[...aP(72,-PI/2),0,2,10],[...aP(68,-PI/2-.72),0,1.9,9],[...aP(118,PI*.22),0,2,14],[...aP(118,PI*.78),0,2,14],[...aP(118,-PI*.2),0,2,14],[...aP(66,PI*.3),0,1.8,9],[...aP(66,PI*.7),0,1.8,9]].map(([x,z,u,r,h])=>({x,z,y:HA(x,z)+u,r,h}));
const BUB=[];
const airAt=(x,y,z)=>{if(P.cu>now)return true;if(dry(x,y,z))return true;if(z<-190)for(const v of VENT)if((x-v.x)**2+(z-v.z)**2<v.r*v.r*1.5&&y>v.y-1&&y<v.y+v.h+(v===VENT[0]&&AT.aw>0?60:0))return true;for(const b of BUB)if(b.t>now&&hypot(x-b.x,y-b.y,z-b.z)<b.r+.5)return true;return false};
function curTick(dt){ // schiebt Schwimmende mit; liefert true, wenn jemand aus dem Wasser schiesst
  if(P.z>-128||P.wurf>now&&P.mode!==14)return false;
  for(const c of CUR){let b=-1,bd=c.R*c.R;for(let i=0;i<c.p.length;i++){const q=c.p[i],d=(q.x-P.x)**2+(q.y-P.y-.4)**2+(q.z-P.z)**2;if(d<bd+1){if(b<0||d<bd){bd=d;b=i}}}if(b<0||!c.cl&&b>=c.p.length-1)continue;
    const n=c.p.length,a=c.p[b],e=c.p[c.cl?(b+1)%n:min(n-1,b+1)],l=a.distanceTo(e)||1,v=c.v+rk('strom')*3.5,k=1-exp(-dt*3.2),st=3.4,sx=(sin(camYaw)*I.y-cos(camYaw)*I.x)*st,sz=(cos(camYaw)*I.y+sin(camYaw)*I.x)*st,ct_=2.4;
    P.vx=lerp(P.vx,(e.x-a.x)/l*v+(a.x-P.x)*ct_+sx,k);P.vy=lerp(P.vy,(e.y-a.y)/l*v+(a.y-.4-P.y)*ct_+(I.jump?5:0)-(I.dive?5:0),k);P.vz=lerp(P.vz,(e.z-a.z)/l*v+(a.z-P.z)*ct_+sz,k);
    P.yaw+=adiff(atan2(P.vx,P.vz),P.yaw)*min(1,dt*6);if(!(P.cu>now)){SFX.whoosh();inc('strom');dirty=true}P.cu=now+.35;return false}
  if(P.z<-190)for(const v of VENT){const big=v===VENT[0]&&AT.aw>0,r=big?4.6:v.r;if((P.x-v.x)**2+(P.z-v.z)**2>r*r||P.y<v.y-1||!big&&P.y>v.y+v.h)continue;if(big&&!I.dive){P.vy=lerp(P.vy,30,1-exp(-dt*9));P.vx+=(v.x-P.x)*dt*4;P.vz+=(v.z-P.z)*dt*4;P.lift=now+.4;P.cu=now+.2;if(Math.random()<.6)puff(P.x,P.y-1,P.z,3,2,3,-6,1.4)}else if(!I.dive)P.vy=max(P.vy,lerp(P.vy,2.8,dt*4))}
  if(P.lift>now&&P.y+P.vy*dt>-1.5&&P.vy>12){P.y=.2;P.vy=23+rk('welle')*2;puff(P.x,.2,P.z,60,6,12);SFX.splash();toAir(.2);P.launch=true;inc('brunnen');return true}
  return false}

{ // Strömung sichtbar machen: laufende Streifen auf einer Röhre
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{t:U.t,aw:U.aw,L:{value:1}},vertexShader:'varying vec2 u;varying float d;varying vec3 n,e;void main(){u=uv;vec4 v=modelViewMatrix*vec4(position,1.);d=-v.z;n=normalMatrix*normal;e=-v.xyz;gl_Position=projectionMatrix*v;}',
   fragmentShader:`varying vec2 u;varying float d;varying vec3 n,e;uniform float t,L,aw;${NOI}void main(){float x=u.x*L;float a=vn(vec2(x*.16-t*2.6,u.y*13.))*vn(vec2(x*.5-t*7.,u.y*26.));a=smoothstep(.30,.66,a);vec2 g=vec2(x*.7-t*9.,u.y*16.);vec2 c=floor(g);vec2 o=h22(c);a+=smoothstep(.16,.02,length((fract(g)-.2-o*.6)*vec2(1.,1.)))*step(.72,h21(c+5.))*1.6;float f=abs(dot(normalize(n),normalize(e)));gl_FragColor=vec4(vec3(.25,.85,.95)*a*(.25+.6*f)*smoothstep(1.,6.,d)*smoothstep(95.,40.,d)*.75,1.);}`});
  for(const c of CUR){const o=new T.Mesh(new T.TubeGeometry(c.k,round(c.p.length*.8),c.R*.8,14,!!c.cl),m.clone());o.material.uniforms.t=U.t;o.material.uniforms.aw=U.aw;o.material.uniforms.L.value=c.p.length*2;o.renderOrder=4;(c.cl?ATG:scene).add(only1(o));c.o=o}
  // Blasen der Säulen
  const n=26,p=[],a=[],b=[];VENT.forEach((v,i)=>{for(let k=0;k<n;k++){p.push(v.x,v.y,v.z);a.push(v.r*.75*sqrt(Math.random()),Math.random()*TAU,v.h,Math.random());b.push(i?0:1)}});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('a',new T.Float32BufferAttribute(a,4));g.setAttribute('b',new T.Float32BufferAttribute(b,1));
  const o=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:U.t,aw:U.aw,pr:{value:1}},vertexShader:'attribute vec4 a;attribute float b;uniform float t,aw,pr;varying float k,d;void main(){float big=b*step(.01,aw);float h=mix(a.z,48.,big);k=fract(a.w+t*mix(.22,.6,big));vec3 p=position+vec3(cos(a.y+k*5.)*a.x*(1.+big),k*h,sin(a.y+k*5.)*a.x*(1.+big));vec4 v=viewMatrix*vec4(p,1.);d=-v.z;gl_PointSize=min(90.,(6.+16.*fract(a.w*7.))*pr*(.5+k)*(1.+big)*14./max(d,1.));gl_Position=projectionMatrix*v;}',fragmentShader:'varying float k,d;void main(){vec2 u=gl_PointCoord*2.-1.;float r=dot(u,u);if(r>1.)discard;float a=smoothstep(.45,1.,r)*.7+smoothstep(.16,.0,length(u-vec2(-.35,-.4)))*1.4+.06;gl_FragColor=vec4(vec3(.65,1.,1.05)*1.2,a*smoothstep(0.,.08,k)*smoothstep(1.,.85,k)*smoothstep(90.,40.,d));}'}));
  o.frustumCulled=false;o.renderOrder=4;ATG.add(only1(o))}

// ───────── Kuppel und Luftblasen ─────────
const bubM=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{t:U.t,aw:U.aw},vertexShader:'varying vec3 n,e,w;varying float d;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;vec4 v=viewMatrix*p;d=-v.z;n=normalMatrix*normal;e=-v.xyz;gl_Position=projectionMatrix*v;}',
 fragmentShader:`varying vec3 n,e,w;varying float d;uniform float t,aw;${NOI}void main(){float f=1.-abs(dot(normalize(n),normalize(e)));float s=vn(w.xz*.22+w.y*.3+t*.22);vec3 ir=.5+.5*cos(6.28*(s+f*1.2+vec3(0.,.33,.67)));vec3 c=mix(vec3(.12,.65,.80),ir,.35)*(1.+aw*.3);float a=.03+pow(f,3.)*.55+smoothstep(.72,.9,vn(w.xy*.6+w.z*.4+t*.4))*.05;gl_FragColor=vec4(c*1.15,a);}`});
const dome=only1(new T.Mesh(new T.SphereGeometry(1,64,24,0,TAU,0,PI/2),bubM));dome.scale.set(DMR,DMH,DMR);dome.position.set(AX,ACR,AZ);dome.renderOrder=5;ATG.add(dome);
const bubO=Array.from({length:8},()=>{const o=only1(new T.Mesh(sph(28,20),bubM));o.visible=false;o.renderOrder=5;scene.add(o);return o});
function blowBub(){if(!rk('blase')||P.mode!==3||P.y>-1.2||now<(P.blT||0)){SFX.no();return}const n=rk('blase');P.blT=now+9-n*2;P.air=max(2,P.air-2);act('bub',r2(P.x+sin(P.yaw)*1.5),r2(P.y+.6),r2(P.z+cos(P.yaw)*1.5),1.3+n*.5,14+n*9);inc('blase');dirty=true}


// ───────── Ambiente ─────────
function atlAmb(u){
  const c=cam.position,ic=dry(c.x,c.y,c.z),dp=u&&c.z<-125?sst(-10,-36,c.y):0;atK=lerp(atK,dp,.08);const aw=AT.aw>0?min(1,AT.aw/6):0;U.aw.value=lerp(U.aw.value,aw,.02);
  U.wet.value=ic?.12:lerp(U.wet.value,.42,atK);if(atK>.01){const k=atK;scene.fog.color.lerp(FOGD,k).lerp(FOGH,k*U.aw.value);scene.fog.near=4+8*k;scene.fog.far=lerp(scene.fog.far,(ic?122:100)+U.aw.value*48,k);watU.ff.value.set(scene.fog.near,scene.fog.far);hemi.intensity=lerp(hemi.intensity,.5+U.aw.value*.45,k);sun.intensity=lerp(sun.intensity,.32,k);scene.environmentIntensity=lerp(scene.environmentIntensity,.11,k)}
  U.pl.value.set(P.x,P.y+.8,P.z,play?(.1+rk('leucht')*.42)*atK:0);
  const far=c.z<-268&&c.y<-6;UPG.visible=!far;water.visible=c.y>-38;ATG.visible=u&&atR(c.x,c.z)<285;if(atK>.6)SHAFT.visible=false;
}

// ───────── Sonnenherz und Scherben ─────────
const HRT=[AX,ACR+8.2,AZ],heart=new T.Group();ATG.add(heart);heart.position.set(...HRT);
const hCore=new T.Mesh(kGeo(()=>{kP('oct',M4(0,0,0,0,0,0,1.5,2.3,1.5),hdr(1.3,1.05,.5));for(let i=0;i<6;i++){const a=i/6*TAU;kP('oct',M4(cos(a)*1.05,sin(i*2)*.5,sin(a)*1.05,sin(a)*.6,0,-cos(a)*.6,.42,1.2,.42),hdr(1.1,.8,.35))}}),ATS);heart.add(hCore);
const hRing=[2.9,3.7].map((r,i)=>{const o=new T.Mesh(kGeo(()=>{kP('tor 48 .03',M4(0,0,0,0,0,0,r),GO);for(let k=0;k<5;k++){const a=k/5*TAU;kP('cyl 10 1',M4(cos(a)*r,-.2,sin(a)*r,0,0,0,.32,.4,.32),GO)}}),ATM);heart.add(o);return o});
const shO=SCOL.map(c=>{const o=new T.Group(),m=new T.Mesh(kGeo(()=>{kP('oct',M4(0,0,0,.2,0,.1,.34,.85,.3),c);kP('oct',M4(.2,-.2,.05,.1,.5,-.5,.18,.5,.18),c);kP('oct',M4(-.2,-.25,0,0,.9,.55,.15,.42,.15),c)}),ATS);o.add(m);
  const b=new T.Mesh(new T.CylinderGeometry(.5,1.5,34,16,1,true).translate(0,17,0),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{c:{value:c},t:U.t},vertexShader:'varying vec2 u;varying float d;void main(){u=uv;vec4 v=modelViewMatrix*vec4(position,1.);d=-v.z;gl_Position=projectionMatrix*v;}',fragmentShader:'varying vec2 u;varying float d;uniform vec3 c;uniform float t;void main(){gl_FragColor=vec4(c*.10*pow(1.-u.y,1.5)*(.8+.2*sin(t*2.+u.y*9.))*smoothstep(2.,9.,d),1.);}'}));b.renderOrder=4;o.add(only1(b));o.b=b;scene.add(o);o.visible=false;return o});
const KY=-66,KNG=[GARP[0],HA(...GARP),GARP[1]],APOS=[[STALLP[0]-6,ABY+2.5,STALLP[1]],[...(([x,z])=>[x,ABY+3.1,z])(aP(77,PI))],[KNG[0]-4,KNG[1]+2.2,KNG[2]+4],[MZP[0],HA(...MZP)+2.5,MZP[1]],[KPIT[0],-49,KPIT[1]]];
const mine=()=>AT.h.findIndex((h,i)=>AT.s[i]===2&&h===NET.me),setA=(i,s)=>act('ash',i,s);
function dropA(){const i=mine();if(i>=0)setA(i,1)}
function shardTick(dt){
  const c=mine();for(let i=0;i<5;i++){const o=shO[i],s=AT.s[i];let x,y,z;o.visible=s>0&&(cam.position.y<2);if(!o.visible)continue;
    if(s===2){const r=AT.h[i]===NET.me?P:remotes.get(AT.h[i]);if(!r){o.visible=false;if(NET.host&&now>(AT.lk[i]||0)+4)setA(i,1);continue}x=r.x;y=r.y+2.1+sin(now*2)*.1;z=r.z;if(r===P&&P.mode===3)y+=.2;o.b.visible=false}
    else if(s===3){const a=i/5*TAU+now*.35;x=HRT[0]+cos(a)*2.9;z=HRT[2]+sin(a)*2.9;y=HRT[1]+sin(now+i)*.2;o.b.visible=false}
    else{[x,y,z]=APOS[i];y+=sin(now*1.6)*.15;o.b.visible=i!==3;
      if(play&&c<0&&(P.mode===3||P.mode===0||P.mode===4||P.mode===14)&&now>(AT.lk[i]||0)&&hypot(P.x-x,P.y+.6-y,P.z-z)<1.9){setA(i,2);inc('scherbe');gain(45)}}
    o.position.set(x,y,z);o.rotation.y=now*1.2+i}
  if(c>=0&&hypot(P.x-HRT[0],P.z-HRT[2])<6.5&&P.y>ACR){setA(c,3);gain(70)}
}
function awaken(){AT.aw=300;if(P.z>-150)return;shake=.9;inc('herz');gain(420);SFX.herz();puff(...HRT,60,14,9,2,2.5);dirty=true}

const MEL=[0,2,4,7,4,9,7,4,2,4,0,-3,0,2,7,4];let padT=0,melI=0;

// ───────── Glockenspiel ─────────
const bSeq=()=>{const r=rng(AT.r*31+7),q=[];while(q.length<5){const v=floor(r()*5);if(v!==q.at(-1))q.push(v)}return q},bellO=[0,1,2,3,4].map(i=>{const a=-1.1+i*.55,x=sin(a)*6.4,z=-cos(a)*6.4,s=1.25-i*.13,o=aMesh(()=>{kP('cyl 20 .45',M4(0,-1.5*s,0,0,0,0,.95*s,1.45*s,.95*s),GO,.1);kP('dom 18',M4(0,-.06*s,0,0,0,0,.43*s),GO);kP('tor 24 .11',M4(0,-1.48*s,0,0,0,0,.95*s),GO);kP('tor 24 .05',M4(0,-.9*s,0,0,0,0,.78*s),SCOL[i]);kP('sph 8 6',M4(0,-1.6*s,0,0,0,0,.2*s),NA)},ATM);const w=PI/2,X=BELLP[0]+x*cos(w)+z*sin(w),Z=BELLP[1]-x*sin(w)+z*cos(w);o.position.set(X,HA(...BELLP)+4.25,Z);o.rotation.y=w-a;o.rot=o.rotation.y;o.t=0;addS({t:1,x:X,z:Z,r:.8*s,y0:o.position.y-1.7*s,y1:o.position.y+.4,th:1});return o});
let demo=0,demoI=-1,bLast=-99;
function ring(i,v=1){const o=bellO[i],d=hypot(o.position.x-P.x,o.position.z-P.z);o.t=1;if(AC&&d<60){const f=TONE[i]/2,g=v*(1-d/70);tone(f,f*.995,1.9,.34*g);tone(f*2.01,f*2,1.2,.16*g);tone(f*3.01,f*3,.6,.07*g,'triangle')}}
function bellTick(dt){
  for(const o of bellO){o.t=max(0,o.t-dt*.55);o.rotation.set(sin(now*7)*o.t*.35,o.rot,0,'YXZ');o.scale.setScalar(1+o.t*.05)}
  if(AT.s[1]!==0||hypot(P.x-BELLP[0],P.z-BELLP[1])>21){demoI=-1;return}
  if(now-bLast>6&&now>demo){if(demoI<0||demoI>=5){demoI=0;demo=now+.6;if(demoI===0&&AT.bp)AT.bp=0}if(now>demo){const q=bSeq();ring(q[demoI],.75);demoI++;demo=now+(demoI>=5?6.5:.72)}}
}

// ───────── Seepferde und Ringkurs ─────────
const horseG=c=>kGeo(()=>{const C=col(c),L=C.clone().lerp(col('#fff'),.45),pt=[[0,-1.15,.15],[0,-1.35,-.2],[0,-1.05,-.45],[0,-.55,-.35],[0,0,-.02],[0,.55,.12],[0,.98,.02],[0,1.26,.12]].map(p=>new V3(...p)),cv_=new T.CatmullRomCurve3(pt),R=[.05,.1,.17,.27,.4,.33,.22,.25];
  for(let i=0;i<=30;i++){const u=i/30,p=cv_.getPoint(u),q=u*7,j=min(6,floor(q)),r=lerp(R[j],R[j+1],q-j);kP('sph 12 8',M4(p.x,p.y,p.z,0,0,0,r*(i%2?1:1.09),r*.62+.05,r*(i%2?1.05:1.16)),i%2?C:L,0)}
  kP('cyl 10 .60',M4(0,1.25,.2,PI/2+.35,0,0,.13,.55,.12),L,0);kP('sph 10 8',M4(0,1.08,.72,0,0,0,.085),C,0);for(let i=0;i<5;i++)kP('cyl 5 0',M4(0,1.42-i*.17,-.06-i*.05,-.7-i*.25,0,0,.06,.34-i*.03,.12),GO,0);
  for(const s of[-1,1]){kP('sph 10 8',M4(s*.2,1.32,.18,0,0,0,.085),'#05060d',0);kP('sph 6 5',M4(s*.25,1.35,.23,0,0,0,.028),hdr(3,3,3));kP('sph 10 6',M4(s*.4,.42,-.08,0,s*.5,s*.4,.05,.24,.17),L,0)}
  kP('tor 20 .16',M4(0,.36,.05,.1,0,0,.38),GO,0);kP('sph 12 8',M4(0,.12,-.34,.5,0,0,.3,.1,.32),'#8b2f5a',0)}),HORG=['#ff8f4a','#4fb7e8','#e06fb4','#7ccf62','#b58cff'].map(horseG),horses=[];
const stW=(i)=>{const x=-6+i*4,w=PI/2;return[STALLP[0]+x*cos(w)-1.5*sin(w)*0+0,STALLP[1]-x*sin(w)]};
for(let i=0;i<5;i++){const o=mesh(HORG[i],ATS);ATG.add(o);const[x,z]=stW(i-.5);o.position.set(x,ABY+2,z);o.hx=x;o.hz=z;horses.push(o)}
const RGS=Array.from({length:10},(_,i)=>{const a=.2+i*TAU/10,[x,z]=aP(103.5,a),o=new T.Mesh(kGeo(()=>{kP('tor 40 .07',M4(0,0,0,PI/2,0,0,3.2),hdr(2.6,1.7,.4));for(let k=0;k<8;k++){const b=k/8*TAU;kP('oct',M4(cos(b)*3.2,sin(b)*3.2,0,0,0,0,.3),GLY)}}),ATS);o.position.set(x,[-49,-46,-42,-46,-49.5,-44,-40,-45,-49,-43][i],z);o.rotation.y=atan2(-sin(a),cos(a));ATG.add(o);o.visible=false;return o});
let rgI=0,rgT=0,rgD=0;
function hMount(i){P.mode=14;P.hs_=i;P.pitch=0;P.y+=.2;act('ross',i);inc('pferd');SFX.wieh();rgI=0;gain(8)}

function dismountH(){puff(P.x,P.y,P.z,14,2,2,-3);P.mode=3;rgI=0;P.vx*=.5;P.vz*=.5}
function horseTick(dt,mv,wy){
  if(dry(P.x,P.y+.4,P.z)){dismountH();return}
  if(mv)P.yaw+=clamp(adiff(wy,P.yaw),-1.2,1.2)*dt*(4+rk('reiter')*.5);const v=(12.5+rk('reiter')*1.8+(P.dash>0?7:0))*mv,k=1-exp(-dt*3);P.vx=lerp(P.vx,sin(P.yaw)*v,k);P.vz=lerp(P.vz,cos(P.yaw)*v,k);P.vy=lerp(P.vy,I.jump?8.5:I.dive?-8.5:sin(now*2.5)*.3,k);curTick(dt);
  P.x+=P.vx*dt;P.y+=P.vy*dt;P.z+=P.vz*dt;aCollide(P,.75);const f=gl(P.x,P.z,P.y)+1.1;if(P.y<f){P.y=lerp(P.y,f,min(1,dt*14));P.vy=max(0,P.vy)}if(P.y>-1.6){P.y=-1.6;P.vy=min(0,P.vy)}
  P.sp=hypot(P.vx,P.vz);P.pitch=lerp(P.pitch,atan2(P.vy,P.sp+4),dt*5);P.air=min(maxAir(),P.air+dt*10);if(P.sp>9&&Math.random()<.4)puff(P.x,P.y,P.z,1,.6,1,-3,1);
  if(P.z>-170){dismountH();SFX.no();return}
  const o=RGS[rgI];if(hypot(P.x-o.position.x,P.y+.4-o.position.y,P.z-o.position.z)<3.5){tone(TONE[rgI%5]*(rgI>4?2:1),TONE[rgI%5]*(rgI>4?2:1),.35,.25,'triangle');puff(o.position.x,o.position.y,o.position.z,24,4,3,-2);rgI++;rgT=now+9.5+rk('reiter')*.5;
    if(rgI>=10){rgI=0;inc('ringe');gain(60);SFX.up();if(AT.s[0]===0){setA(0,1);if(mine()<0){setA(0,2);inc('scherbe')}}else{S.pe=min(peCap(),(S.pe|0)+2);pulse('hp')}dirty=true}}
  else if(rgI&&now>rgT){rgI=0;SFX.no()}
}

// ───────── Muscheln, Vasen, Perlenkönig, Krebse ─────────
const clamO=CLAM.map(c=>{const o=new T.Group(),lo=mesh(kGeo(()=>{kP('shl',M4(0,.42*c.s,0,PI,0,0,c.s),'#d98fa6',.2);kP('sph 16 8',M4(0,.36*c.s,.1,0,0,0,.72*c.s,.2*c.s,.66*c.s),hdr(1.05,.55,.7),0)}),ATS),up=mesh(kGeo(()=>kP('shl',M4(0,0,c.s,0,0,0,c.s),'#efb3c4',.2)),ATS),pe=new T.Mesh(kGeo(()=>kP('sph 16 12',M4(0,0,0,0,0,0,.24*c.s),hdr(1.7,1.5,1.5))),ATS);
  up.position.set(0,.42*c.s,-c.s);pe.position.y=.72*c.s;o.add(lo,up,pe);o.up=up;o.pe=pe;o.position.set(c.x,c.y,c.z);o.rotation.y=c.w;ATG.add(o);return o});
const clOpen=c=>{const u=((now+c.p*2)%7.5)/7.5;return sst(0,.09,u)*sst(.56,.51,u)};
function clamTick(dt){CLAM.forEach((c,i)=>{const o=clamO[i],d=hypot(P.x-c.x,P.z-c.z);if(hypot(o.position.x-cam.position.x,o.position.z-cam.position.z)>90){o.visible=false;return}o.visible=true;const k=P.mode===17&&P.cm===i?.22+.08*abs(sin(now*9)):clOpen(c),was=c.k||0;o.up.rotation.x=-k*1.05;c.k=k;o.pe.visible=now>c.t;
  if(d<12&&was>.3&&k<=.3)SFX.stone();
  if(P.mode===3&&d<1.3*c.s&&P.y<c.y+1.6){if(o.pe.visible&&k>.5){if((S.pe|0)<peCap()){c.t=now+50;S.pe=(S.pe|0)+1;pulse('hp');inc('perle');gain(16);SFX.fish();puff(c.x,c.y+1,c.z,14,2,2,-3);dirty=true}else if(now>(P.pfT||0)){P.pfT=now+3;pulse('hp','vl')}}
    else if(k<.32&&was>k&&d<.95*c.s&&now>(P.clT||0)){P.mode=17;P.cm=i;P.fr=0;P.vx=P.vy=P.vz=0;SFX.squawk();SFX.slap();shake=.3}}})}
const vasM=new T.InstancedMesh(kGeo(()=>{kP('cyl 12 .50',M4(0,.55,0,0,0,0,.42,.5,.42),'#b5643c');kP('cyl 12 1.7',M4(0,0,0,0,0,0,.25,.55,.25),'#a4552f');kP('cyl 10 1.3',M4(0,1.05,0,0,0,0,.19,.3,.19),'#b5643c');kP('tor 12 .20',M4(0,1.34,0,0,0,0,.24),'#d9925c');kP('tor 16 .06',M4(0,.62,0,0,0,0,.43),NA);for(const s of[-1,1])kP('tor 10 .15',M4(s*.36,.98,0,0,0,PI/2,.17),'#a4552f')}),ATM,VAS.length);vasM.frustumCulled=false;ATG.add(vasM);vasM.dirty=1;
function vasTick(){let ch=vasM.dirty;for(const v of VAS)if(v.t&&now>v.t){v.t=0;ch=1}if(!ch)return;vasM.dirty=0;VAS.forEach((v,i)=>{D.position.set(v.x,v.t?-500:v.y,v.z);D.rotation.set(0,i*2.3,0);D.scale.setScalar(.9+(i%5)*.12);D.updateMatrix();vasM.setMatrixAt(i,D.matrix)});vasM.instanceMatrix.needsUpdate=true}
const kLeg=(s,k,L,c)=>{kP('cyl 6 .80',M4(s*(.55+k*.02),.42,-.35+k*.32,0,0,-s*1.05,.09,.75*L,.09),c,0);kP('cyl 6 .20',M4(s*(1.15*L),.72,-.4+k*.36,0,0,-s*2.5,.08,.85*L,.08),c,0)};
const crabP=()=>{const c='#e2603c';kP('sph 12 8',M4(0,.45,.25,0,0,0,.52,.34,.46),c,0);for(const s of[-1,1]){for(let k=0;k<3;k++)kLeg(s,k,1,c);kP('cyl 6 1',M4(s*.42,.5,.5,1.2,s*.4,0,.09,.5,.09),c,0);kP('sph 10 7',M4(s*.62,.7,1.05,.4,s*.2,0,.2,.17,.33),'#f07a4a',0);kP('cyl 5 1',M4(s*.17,.65,.55,.25,0,-s*.12,.035,.35,.035),c,0);kP('sph 8 6',M4(s*.21,1.02,.64,0,0,0,.1),'#05060d',0);kP('sph 5 4',M4(s*.24,1.06,.71,0,0,0,.035),hdr(3,3,3))}};
const crabM=new T.InstancedMesh(kGeo(()=>{crabP();kP('cyl 12 .50',M4(0,.7,-.35,-.9,0,0,.62,.9,.62),'#b5643c',.2);kP('cyl 12 1.5',M4(0,1.23,-1.05,-.9,0,0,.31,.35,.31),'#a4552f');kP('tor 16 .08',M4(0,.92,-.63,-.9,0,0,.6),NA)}),ATS,14);crabM.frustumCulled=false;ATG.add(crabM);
const crabs=Array.from({length:14},(_,i)=>{const a=i/14*TAU+.24,R=[70,90,76,112][i%4];return{a,R,t:0,x:0,y:0,z:0,i}});
const king=aMesh(()=>{const F=M4();crabP();kBox(0,1.05,-.55,1.9,.16,1.9,MAR[1],0);for(const x of[-.8,-.27,.27,.8])for(const z of[-1.35,.25])kP('flt',M4(x,1.2,z,0,0,0,.1,.95,.1),MAR[0]);kBox(0,2.15,-.55,1.95,.2,1.95,MAR[0],0);kP('pri',M4(0,2.35,-.55,0,0,0,2.05,.55,2.05),TE,.1);kBox(0,1.2,-.55,1.3,.9,1.2,'#26324c',0);for(let i=0;i<5;i++){const a=i/5*TAU;kP('cyl 5 0',M4(sin(a)*.3,.76,.25+cos(a)*.28,0,0,0,.07,.3,.07),GO,0)}kP('tor 18 .14',M4(0,.78,.25,0,0,0,.32),GO)});king.position.set(...KNG);king.scale.setScalar(1.9);king.rotation.y=PI*.75;
addS({t:1,x:KNG[0],z:KNG[2],r:1.9,y0:KNG[1],y1:KNG[1]+5});const kSock=[-.5,0,.5].map(x=>{const h=new T.Mesh(kGeo(()=>kP('tor 16 .22',M4(x,2.25,.45,PI/2,0,0,.17),GO)),ATM),p=new T.Mesh(kGeo(()=>kP('sph 12 9',M4(x,2.25,.45,0,0,0,.15),hdr(1.9,1.6,1.7))),ATS);king.add(h,p);return p});
function crabTick(dt){const dn=AT.s[2]>0||AT.aw>0;king.position.y=KNG[1]+(dn?abs(sin(now*5))*.35:0);king.rotation.set(0,king.rotation.y+adiff(hypot(P.x-KNG[0],P.z-KNG[2])<16?atan2(P.x-KNG[0],P.z-KNG[2]):PI*.75+sin(now*.3)*.5,king.rotation.y)*min(1,dt*2),dn?sin(now*5)*.12:sin(now*1.3)*.02);kSock.forEach((p,i)=>p.visible=i<AT.kp);
  crabs.forEach((c,i)=>{if(c.t>0){c.t-=dt;c.vy-=11*dt;c.x+=c.vx*dt;c.z+=c.vz*dt;c.y+=c.vy*dt;const h=HA(c.x,c.z);if(c.y<h){c.y=h;c.vy*=-.4;c.vx*=.6;c.vz*=.6}c.sp=(c.sp||0)+dt*14*min(1,c.t);D.position.set(c.x,c.y+.4,c.z);D.rotation.set(c.sp,c.sp*.7,0);if(c.t<=0)c.a=atan2(c.z-AZ,c.x-AX)}
    else{const a=c.a+sin(now*.07+i*2)*.16,[x,z]=aP(c.R+sin(now*.23+i)*2,a),k=min(1,dt*2);const ox=c.x,oz=c.z;c.x=c.x?lerp(c.x,x,k):x;c.z=c.z?lerp(c.z,z,k):z;c.y=max(HA(c.x,c.z),aFloor(c.x,c.z,HA(c.x,c.z)+.5));D.position.set(c.x,c.y+abs(sin(now*9+i))*.05,c.z);D.rotation.set(0,atan2(c.x-ox,c.z-oz)+PI/2,sin(now*9+i)*.05)}
    D.scale.setScalar(.62);D.updateMatrix();crabM.setMatrixAt(i,D.matrix)});crabM.instanceMatrix.needsUpdate=true}

// ───────── Steinerne Wächter: rühren sich nur, wenn niemand hinschaut ─────────
const mzW=(i,j)=>{const x=(i-MZ.n/2+.5)*MZ.g,z=(j-MZ.n/2+.5)*MZ.g,c=cos(MZW),s=sin(MZW);return[MZP[0]+x*c+z*s,MZP[1]-x*s+z*c]},mzC=(x,z)=>{const dx=x-MZP[0],dz=z-MZP[1],c=cos(MZW),s=sin(MZW);return[floor((dx*c-dz*s)/MZ.g+MZ.n/2),floor((dx*s+dz*c)/MZ.g+MZ.n/2)]},mzIn=c=>c[0]>=0&&c[1]>=0&&c[0]<MZ.n&&c[1]<MZ.n;
const gGeo=w=>kGeo(()=>{kP('cyl 12 .90',M4(0,0,0,0,0,0,.95,.22,.95),'#5f6d78');kP(w?'penw':'pen',M4(0,.2,0,0,0,0,1.75),'#8d9ba4',.35);kP('tor 14 .16',M4(0,1.7,.03,0,0,0,.55),GO);for(const s of[-1,1])kP('sph 8 6',M4(s*.21,2.17,.44,0,0,0,.075),hdr(.5,3.4,1.4));kP('cyl 4 0',M4(0,2.56,0,0,PI/4,0,.3,.5,.3),GO)}),GG=[gGeo(0),gGeo(1)];
const GUA=[[1,1],[5,2],[2,5],null].map((c,i)=>{const[x,z]=c?mzW(...c):aP(76,-3*PI/4+.42),o=new T.Group();o.a=mesh(GG[0],ATS);o.b=mesh(GG[1],ATS);o.add(o.a,o.b);ATG.add(o);return{i,c,x,z,hx:x,hz:z,y:HA(x,z),yaw:i,st:0,cd:0,o,mv:0,vx:0,vy:0,vz:0,tx:x,tz:z,n:'g'}});
function guardAI(pl,dt){ // nur beim Gastgeber
  for(const g of GUA){g.cd-=dt;g.st=0;let q=null,bd=g.c?17:24,seen=false;
    for(const p of pl){if(p.z>-190||dry(p.x,p.y,p.z))continue;const dx=g.x-p.x,dz=g.z-p.z,d=hypot(dx,dz);if(d>32)continue;const los=aLos({x:p.x,y:p.y,z:p.z},{x:g.x,y:g.y+.6,z:g.z});
      if((dx*sin(p.cy)+dz*cos(p.cy))/(d||1)>.56&&(los||d<3))seen=true;if(p.mode===3&&!p.pk&&d<bd-(p.sl||0)*2&&abs(p.y-g.y)<5&&(!g.c||mzIn(mzC(p.x,p.z)))){bd=d;q=p}}
    if(seen||AT.aw>0)continue;
    let tx=g.hx,tz=g.hz;if(q&&g.cd<=0){tx=q.x;tz=q.z;if(bd<1.5){act('stein',q.id);g.cd=9;continue}}else if(hypot(g.x-g.hx,g.z-g.hz)<.6)continue;
    if(g.c){const a=mzC(g.x,g.z),b=mzC(tx,tz);if(mzIn(a)&&mzIn(b)&&(a[0]!==b[0]||a[1]!==b[1])){const f={[b.join()]:0},Q_=[b];let nx=null;while(Q_.length&&!nx){const c=Q_.shift();for(const e of MZ.nb(c)){const k=e.join();if(k in f)continue;f[k]=1;if(e[0]===a[0]&&e[1]===a[1]){nx=c;break}Q_.push(e)}}if(nx)[tx,tz]=mzW(...nx)}}
    const a=atan2(tx-g.x,tz-g.z),v=(AT.s[3]===2?5.4:4.3)*(1-rk('stein')*0),d=hypot(tx-g.x,tz-g.z);g.yaw+=adiff(q?atan2(q.x-g.x,q.z-g.z):a,g.yaw)*min(1,dt*12);const s=min(d,v*dt);g.x+=sin(a)*s;g.z+=cos(a)*s;if(!g.c)aCollide(g,.6,1);g.y=HA(g.x,g.z);g.st=1;g.mv+=s}
}
function drawGuards(dt){for(const g of GUA){if(!NET.host&&g.nx!==undefined){const k=1-exp(-dt*10),ox=g.x,oz=g.z;g.x=lerp(g.x,g.nx,k);g.z=lerp(g.z,g.nz,k);g.yaw+=adiff(g.nw,g.yaw)*k;g.mv+=hypot(g.x-ox,g.z-oz);g.y=HA(g.x,g.z)}const v=floor(g.mv/2.6+g.i)%2;g.o.a.visible=!v;g.o.b.visible=!!v;g.o.position.set(g.x,g.y,g.z);g.o.rotation.y=g.yaw;g.o.visible=hypot(g.x-cam.position.x,g.z-cam.position.z)<110;
  const d=hypot(g.x-P.x,g.z-P.z);if(g.st&&d<18&&now>(g.sT||0)){g.sT=now+.28;hiss(180,.3,.4*(1-d/20),.8,90)}}}
const shellG=[.56,.82,1.02].map((s,i)=>kGeo(()=>kP('pen',M4(0,-.02,0,0,0,0,1.09),'#8d9ba4',.3)));

// ───────── Oktavia ─────────
const ASEG=17,ARN=8,armM=new T.InstancedMesh(kGeo(()=>{kP('sph 12 8',M4(),'#ffffff',0);for(const s of[-1,1])kP('sph 8 5',M4(s*.42,-.74,0,0,0,0,.34,.3,.34),hdr(1.25,1.05,1.1))}),(()=>{const m=ATS.clone();m.userData=ATS.userData;m.onBeforeCompile=ATS.onBeforeCompile;m.customProgramCacheKey=ATS.customProgramCacheKey;return m})(),ARN*ASEG);armM.frustumCulled=false;armM.castShadow=true;ATG.add(armM);
const KRC=[col('#c4513f'),col('#7a3bb0'),col('#ff7fb8'),col('#e8a03c')],krB=new T.Group();ATG.add(krB);krB.position.set(KPIT[0],KY,KPIT[1]);
const krS=mesh(kGeo(()=>{kP('sph 26 20',M4(0,6.5,-2.2,-.75,0,0,4.2,5.6,4.2),'#ffffff',.3);kP('sph 22 14',M4(0,3.2,0,0,0,0,3.7,3,3.5),'#ffffff',.3);for(let i=0;i<34;i++){const a=i*2.4,u=.15+.8*(i/34);kP('sph 7 5',M4(cos(a)*4*sin(u*PI),6.5+cos(u*PI)*4.7,-2.2-cos(u*PI)*3.3+sin(a)*4*sin(u*PI),0,0,0,.35+.3*(i%3)),'#ffd9c9',0)}}),armM.material.clone());{const m=krS.material;m.userData=ATS.userData;m.onBeforeCompile=ATS.onBeforeCompile;m.customProgramCacheKey=ATS.customProgramCacheKey}krB.add(krS);
const krE=[-1,1].map(s=>{const g=new T.Group(),lid=mesh(kGeo(()=>{kP('sph 18 12',M4(0,0,0,0,0,0,1.15),hdr(1.5,1.2,.35))}),ATS),pu=new T.Mesh(kGeo(()=>{kP('sph 14 8',M4(0,0,.72,0,0,0,.72,.3,.5),'#05060d',0);kP('sph 6 5',M4(.25,.14,1.17,0,0,0,.1),hdr(4,4,4))}),ATS);g.add(lid,pu);g.position.set(s*2.35,4.4,2.3);krB.add(g);g.pu=pu;return g});
const ARM=Array.from({length:ARN},(_,k)=>({a:k/ARN*TAU+.2,t0:-99,x:0,y:0,z:0,kt:0,gr:0,tip:new V3(),p:Array.from({length:ASEG},()=>new V3())})),KR={cd:4,lach:0};
function armPose(A,k){const K_=krB.position,s=sin(A.a),c=cos(A.a),w=AT.aw>0?1:0,la=now<KR.lach,tx=K_.x+s*(12+2*sin(now*.5+k*1.7)),tz=K_.z+c*(12+2*sin(now*.5+k*1.7)),ty=K_.y+4.5+3*sin(now*.6+k*2.1)+(la||w?5+3*sin(now*(la?9:2.5)+k):0);const T_=A.tip.set(tx,ty,tz);
  const u=now-A.t0;if(now<A.gr){const g=now*3.2+k;T_.set(K_.x+cos(g)*13,K_.y+17+sin(now*4)*4,K_.z+sin(g)*13)}else if(u<2.6){if(u<.8){const q=u/.8;T_.lerp(_t.set(lerp(K_.x,A.x,.55),A.y+9,lerp(K_.z,A.z,.55)),q*q*(3-2*q))}else{const q=sst(.8,1.06,u)*(1-sst(1.7,2.6,u));_t.set(lerp(K_.x,A.x,.55),A.y+9,lerp(K_.z,A.z,.55));const b=1-sst(1.7,2.6,u);T_.lerp(_t.lerp(_q.set(A.x,A.y,A.z),q),b)}}
  const bx=K_.x+s*2.8,bz=K_.z+c*2.8,by=K_.y+1,mx_=lerp(bx,T_.x,.45)+cos(now*.8+k)*1.5,mz_=lerp(bz,T_.z,.45)+sin(now*.7+k)*1.5,my=max(by,T_.y)+4+sin(now+k)*1.2,busy=now<A.gr||u<2.6;
  for(let i=0;i<ASEG;i++){const q=i/(ASEG-1),r=1-q,cu=busy?0:sst(.72,1,q)*2.1,p=A.p[i];p.set(r*r*bx+2*r*q*mx_+q*q*T_.x-s*cu*(1-cos(q*7)),r*r*by+2*r*q*my+q*q*T_.y+cu*sin(q*8),r*r*bz+2*r*q*mz_+q*q*T_.z-c*cu*(1-cos(q*7)));const f=max(HA(p.x,p.z)+.25,-90);if(p.y<f)p.y=f}
  A.tip.copy(A.p[ASEG-1])}
const kCol2=new T.Color();
function krakTick(dt,pl){
  const near=hypot(cam.position.x-KPIT[0],cam.position.z-KPIT[1])<125;armM.visible=krB.visible=near;if(!near&&!(P.mode===16))return;const la=now<KR.lach,calmK=AT.aw>0||la;
  if(NET.host){KR.cd-=dt;if(!calmK&&KR.cd<0){const q=pl.filter(p=>p.mode===3&&!p.pk&&!p.safe&&hypot(p.x-KPIT[0],p.z-KPIT[1])<24-(p.sl||0)*2&&p.y<-38)[0];if(q){const f=ARM.map((A,k)=>[abs(adiff(atan2(q.x-KPIT[0],q.z-KPIT[1]),A.a))+(now-A.t0<4||A.kt>now?9:0),k]).sort((a,b)=>a[0]-b[0])[0][1];act('kstr',f,r2(q.x),r2(q.y+.4),r2(q.z));KR.cd=1.7+Math.random()*1.6}else KR.cd=.4}}
  const ang=ARM.some(A=>now-A.t0<2.6);kCol2.copy(KRC[calmK?AT.aw>0?3:2:ang?1:0]);krS.material.color.lerp(kCol2,min(1,dt*3));krS.scale.set(1+sin(now*1.5)*.02,1+sin(now*(la?16:1.5))*(la?.06:.03),1);krB.rotation.y+=adiff(hypot(P.x-KPIT[0],P.z-KPIT[1])<40&&P.y<-30?atan2(P.x-KPIT[0],P.z-KPIT[1]):sin(now*.1)*1.5,krB.rotation.y)*min(1,dt*1.5);
  krE.forEach((g,i)=>{const bl=((now*.23+i*.02)%1)<.03;g.scale.y=la?.25:bl?.1:1;g.pu.rotation.set(clamp((krB.position.y+4.4-P.y)*.04,-.5,.5),0,0)});if(la&&Math.random()<.5)puff(KPIT[0],KY+9,KPIT[1],3,6,5,-4,2.5);
  ARM.forEach((A,k)=>{armPose(A,k);const kt=A.kt>now;for(let i=0;i<ASEG;i++){const p=A.p[i],n=A.p[min(ASEG-1,i+1)],b=A.p[max(0,i-1)],r=lerp(1.25,.17,(i/(ASEG-1))**.8);D.position.copy(p);D.up.set(0,1,0);D.lookAt(_t.set(p.x+n.x-b.x,p.y+n.y-b.y,p.z+n.z-b.z));D.scale.set(r,r,max(r*1.25,n.distanceTo(b)*.42));D.updateMatrix();armM.setMatrixAt(k*ASEG+i,D.matrix);kCol2.copy(krS.material.color);if(kt)kCol2.lerp(KRC[2],.8).multiplyScalar(1.3+.4*sin(now*8-i));armM.setColorAt(k*ASEG+i,kCol2)}
    if(play&&P.mode===3&&!(P.safe>now)&&now-A.t0>.95&&now-A.t0<1.3&&!A.ck&&hypot(A.x-P.x,A.y-P.y-.4,A.z-P.z)<2.3){A.ck=1;P.mode=16;P.grA=k;P.gT=now+2.4;SFX.squawk();act('greif',k);dropA();inc('greif');dirty=true}});
  D.up.set(0,1,0);armM.instanceMatrix.needsUpdate=true;armM.instanceColor.needsUpdate=true}

// ───────── Quallen, Sternenwal, Schwärme ─────────
const JN=26,JEL=Array.from({length:JN},(_,i)=>{const r=rng(i+50);return{a:r()*TAU,R:34+r()*92,y:-34+r()*14,s:.8+r()*1.3,red:i%5===4,x:0,z:0,Y:0,b:0}}),jelM=(()=>{const g=kGeo(()=>{kP('dom 18',M4(0,0,0,0,0,0,1,.85,1),hdr(1.25,1.25,1.25),0);kP('dom 14',M4(0,.02,0,0,0,0,.7,.55,.7),hdr(2,2,2),0);for(let i=0;i<9;i++){const a=i/9*TAU;for(let k=0;k<4;k++)kP('cyl 4 .80',M4(cos(a)*.72,-.62*(k+1),sin(a)*.72,0,0,0,.05-.009*k,.64,.05-.009*k),hdr(1.3,1.3,1.3),0)}for(let i=0;i<4;i++){const a=i/4*TAU;kP('sph 6 8',M4(cos(a)*.2,-.8,sin(a)*.2,0,0,0,.13,.95,.13),hdr(1.6,1.6,1.6),0)}});
  const m=aPatch(new T.MeshStandardMaterial({vertexColors:true,transparent:true,opacity:.62,roughness:.2,side:T.DoubleSide,depthWrite:false}),'qualle',{vert:`{float ph=t*2.2+instanceMatrix[3].x*.7;float b=sin(ph);if(position.y>-.02){float k=1.+.14*b;transformed.xz*=k;transformed.y*=1.-.12*b;}else{float d=-position.y;transformed.xz*=1.+.14*sin(ph-d*.9);transformed.x+=sin(t*1.4+d*1.7+position.z*4.)*.13*d;transformed.z+=cos(t*1.2+d*1.5+position.x*4.)*.13*d;}}`,emis:RIM+`totalEmissiveRadiance+=diffuseColor.rgb*(.30+1.1*pow(1.-nv_,2.));`});const o=new T.InstancedMesh(g,m,JN);o.frustumCulled=false;o.renderOrder=4;ATG.add(only1(o));JEL.forEach((j,i)=>o.setColorAt(i,j.red?col('#ff3a3a'):col(['#5fd8ff','#c58cff','#ff9ed8','#8affc1'][i%4])));return o})();
function jelTick(dt){JEL.forEach((j,i)=>{const a=j.a+now*.012*(i%2?1:-1);[j.x,j.z]=aP(j.R,a);j.Y=j.y+sin(now*.33+i)*3;if(hypot(j.x-AX,j.z-AZ)<44&&j.Y<-15)j.Y=-13;j.b=max(0,j.b-dt*2.5);D.position.set(j.x,j.Y,j.z);D.rotation.set(sin(now*.4+i)*.15,i,cos(now*.35+i)*.15);D.scale.set(j.s*(1+j.b*.35),j.s*(1-j.b*.4),j.s*(1+j.b*.35));D.updateMatrix();jelM.setMatrixAt(i,D.matrix);
  if(play&&(P.mode===3||P.mode===14)&&now>(j.t||0)&&hypot(P.x-j.x,P.z-j.z)<1.35*j.s+.3&&P.y>j.Y-1.2*j.s&&P.y<j.Y+1.6*j.s){j.t=now+.6;j.b=1;if(j.red&&P.mode===3){SFX.zapp();S.en=max(0,S.en-7);const l=hypot(P.x-j.x,P.z-j.z)||1;P.vx=(P.x-j.x)/l*13;P.vz=(P.z-j.z)/l*13;P.vy=-4;P.wurf=now+.6;shake=.3;$('flash').style.animation='none';$('flash').offsetWidth;$('flash').style.animation='blitz .25s ease-out'}else{P.vy=15;P.wurf=now+.75;P.vx*=1.2;P.vz*=1.2;tone(180,620,.3,.3);if(now>(P.quT||0)){P.quT=now+6;gain(5)}inc('qualle')}}});jelM.instanceMatrix.needsUpdate=true}
const wal=(()=>{const o=mesh(kGeo(()=>{const B='#1d3c78',n=26;for(let i=0;i<n;i++){const u=i/(n-1),z=lerp(9,-11,u),r=u<.35?lerp(1.4,3.3,sin(u/.35*PI/2)):lerp(3.3,.45,sst(.35,1,u));kP('sph 18 12',M4(0,sin(u*3)*.3,z,0,0,0,r,r*.86,1.35),B,0);if(i>2&&i<24)for(let k=0;k<5;k++){const a=-.9+k*.45+(i%2)*.2;kP('sph 5 4',M4(sin(a)*r*.99,cos(a)*r*.86+sin(u*3)*.3,z,0,0,0,.1+.07*(k%2)),i%3?GLY:hdr(2,1.7,3),0)}}
   for(let k=0;k<6;k++)kP('cyl 5 1',M4(-1.5+k*.6,-1.9,1,PI/2,0,0,.12,7,.12),'#8fb4d8',0);for(const s of[-1,1]){kP('sph 14 8',M4(s*4,-.9,3,0,s*.5,-s*.3,2.9,.22,1),B,0);kP('sph 14 8',M4(s*1.7,.2,-11.8,0,s*.5,0,1.9,.2,1),B,0);kP('sph 10 8',M4(s*2.25,.1,6.4,0,0,0,.3),'#05060d',0);kP('sph 6 5',M4(s*2.48,.2,6.55,0,0,0,.09),hdr(4,4,4))}}),ATS);o.frustumCulled=false;ATG.add(o);return o})();
const walT={a:0};function walTick(dt){walT.a=now*.034;const[x,z]=aP(86,walT.a),y=-20+sin(now*.17)*3;wal.position.set(x,y,z);wal.rotation.set(-cos(now*.17)*.09,atan2(-sin(walT.a),cos(walT.a)),sin(now*.3)*.09,'YXZ');const d=hypot(x-P.x,y-P.y,z-P.z);if(d<70&&now>(walT.s||0)){walT.s=now+11+Math.random()*7;if(AC){const g=.22*(1-d/80);tone(150,74,1.9,g);tone(82,190,1.7,g,'sine',1.7);tone(196,120,2.2,g*.7,'triangle',3.1)}}}
{ // Schwärme laufen ganz auf der Grafikkarte
  const n=Q?420:220,g=kGeo(()=>{kP('sph 7 5',M4(0,0,0,0,0,0,.09,.17,.42),'#ffffff',0);kP('cyl 4 0',M4(0,0,-.62,PI/2,0,0,.03,.3,.2),'#e0e8f0',0)}),A=new Float32Array(n*4),B=new Float32Array(n*4),r=rng(8);let c=null;for(let i=0;i<n;i++){if(i%20===0){const[x,z]=aP(45+r()*85,r()*TAU);c=[x,z,3+r()*9,-44+r()*24,(r()<.5?-1:1)*(.25+r()*.3),r()*6]}A.set([c[0],c[1],c[2]+(r()-.5)*2.6,c[3]+(r()-.5)*2.4],i*4);B.set([c[4],c[5]+(i%20)*.11+r()*.12,.8+r()*.9,floor(i/20)%4],i*4)}
  g.setAttribute('fa',new T.InstancedBufferAttribute(A,4));g.setAttribute('fb',new T.InstancedBufferAttribute(B,4));const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.25});m.userData.u={aw:U.aw,pl:U.pl};
  patch(m,'schwarm',{pars:ATLG,vert:`{float a=fb.y+t*fb.x;vec3 v=position*fb.z;v.x+=sin(t*9.+fb.y*20.-position.z*4.)*.10*smoothstep(.2,-.7,position.z);float s=sign(fb.x);vec2 d=vec2(-sin(a),cos(a))*s;transformed=vec3(fa.x+cos(a)*fa.z+v.z*d.x+v.x*d.y,fa.w+sin(a*3.+fb.y)*.5+v.y,fa.y+sin(a)*fa.z+v.z*d.y-v.x*d.x);vColor.rgb*=fb.w<.5?vec3(1.,.72,.3):fb.w<1.5?vec3(.55,.85,1.):fb.w<2.5?vec3(1.,.5,.6):vec3(.8,1.,.5);}`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*(atlL(vWP,vWN)*.8+.10);`});
  const oc=m.onBeforeCompile;m.onBeforeCompile=s=>{oc(s);s.vertexShader='attribute vec4 fa,fb;\n'+s.vertexShader};const o=new T.InstancedMesh(g,m,n);for(let i=0;i<n;i++)o.setMatrixAt(i,new T.Matrix4());o.frustumCulled=false;ATG.add(o)}

// ───────── Bogen im Meer und Wandbilder ─────────
{const o=mesh(kGeo(()=>{kP('arc',M4(0,-9,0,0,0,0,21,20.5,3.6),MAR[0],.2);for(const s of[-1,1])kBox(s*9.03,-23,0,2.94,14.1,3.6,MAR[1],0);kBox(0,11.4,0,22,.6,4.3,GO,0);for(const s of[-1,1])for(const f of[-1,1]){for(let i=0;i<7;i++)kP('oct',M4(s*9,-4+i*1.6,f*1.85,0,0,0,.32,.55,.16),GLY)}kP('oct',M4(0,7.7,1.9,0,0,0,.9,1.4,.3),hdr(1.6,1.3,.5));kP('oct',M4(0,7.7,-1.9,0,0,0,.9,1.4,.3),hdr(1.6,1.3,.5));for(const s of[-1,1])kP(s>0?'penw':'pen',M4(s*8.5,12,0,0,s*.4,0,2.3),'#c9d1d4')}),ATM);o.position.set(ARCH[0],0,ARCH[1]);scene.add(o);kS=null;kFrame(ARCH[0],0,ARCH[1],0);for(const s of[-1,1])addS({t:0,x:ARCH[0]+s*9,z:ARCH[1],hx:1.5,hz:1.8,y0:-23,y1:11.5,c:1,s:0});addS({t:0,x:ARCH[0],z:ARCH[1],hx:10.5,hz:1.8,y0:4.2,y1:11.5,c:1,s:0});
 const b=only1(new T.Mesh(new T.CylinderGeometry(2.2,3.6,90,24,1,true).translate(0,45,0),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{t:U.t},vertexShader:'varying vec2 u;varying vec3 n,e;void main(){u=uv;n=normalMatrix*normal;vec4 v=modelViewMatrix*vec4(position,1.);e=-v.xyz;gl_Position=projectionMatrix*v;}',fragmentShader:`varying vec2 u;varying vec3 n,e;uniform float t;void main(){float f=abs(dot(normalize(n),normalize(e)));gl_FragColor=vec4(vec3(.2,.75,.85)*pow(1.-u.y,2.)*f*f*(.34+.2*sin(t*1.1)),1.);}`})));b.position.set(ARCH[0],-.2,ARCH[1]);b.renderOrder=4;scene.add(b)}
const MUR=(()=>{const k=document.createElement('canvas'),W=640,Hh=420;k.width=W*3;k.height=Hh*2;const x=k.getContext('2d'),NV='#14264a',GD='#e2a52b',TQ='#2aa3ad',CR='#efe1c4',RD='#b8452f';
  const pg=(X,Y,s,w=0,rot=0)=>{x.save();x.translate(X,Y);x.rotate(rot);x.scale(s,s);x.fillStyle=NV;if(w){for(const e of[-1,1])for(let i=0;i<5;i++){x.save();x.scale(e,1);x.rotate(-.25-i*.24+(w>1?.3:0));x.beginPath();x.ellipse(34-i*2,-8+i*3,30-i*3,6,0,0,TAU);x.fill();x.restore()}}else for(const e of[-1,1]){x.beginPath();x.ellipse(e*16,4,5,17,e*-.35,0,TAU);x.fill()}
    x.beginPath();x.ellipse(0,4,16,25,0,0,TAU);x.fill();x.beginPath();x.arc(0,-24,11,0,TAU);x.fill();x.fillStyle=CR;x.beginPath();x.ellipse(2,8,9,17,0,0,TAU);x.fill();x.fillStyle=GD;x.beginPath();x.moveTo(8,-27);x.lineTo(23,-22);x.lineTo(8,-20);x.fill();x.fillRect(-10,28,8,4);x.fillRect(2,28,8,4);x.fillStyle=CR;x.beginPath();x.arc(4,-27,2.3,0,TAU);x.fill();x.restore()};
  const haus=(X,Y,w,h,r)=>{x.save();x.translate(X,Y);x.rotate(r||0);x.fillStyle=TQ;x.fillRect(-w/2,-h,w,h);x.fillStyle=NV;for(let i=0;i<w/16-1;i++)x.fillRect(-w/2+8+i*16,-h+12,6,h-16);x.fillStyle=GD;x.beginPath();x.moveTo(-w/2-6,-h);x.lineTo(0,-h-w*.35);x.lineTo(w/2+6,-h);x.fill();x.restore()};
  const stadt=(X,Y,s,kp)=>{x.save();x.translate(X,Y);x.scale(s,s);x.rotate(kp||0);haus(-110,0,54,60);haus(110,0,54,60);haus(-55,0,58,95);haus(55,0,58,95);haus(0,0,74,135);x.restore()};
  const herz=(X,Y,s,c=GD)=>{x.save();x.translate(X,Y);x.scale(s,s);x.strokeStyle=c;x.lineWidth=4;for(let i=0;i<16;i++){const a=i/16*TAU;x.beginPath();x.moveTo(cos(a)*34,sin(a)*34);x.lineTo(cos(a)*(i%2?48:58),sin(a)*(i%2?48:58));x.stroke()}x.fillStyle=c;x.beginPath();x.moveTo(0,-30);x.lineTo(20,0);x.lineTo(0,30);x.lineTo(-20,0);x.fill();x.restore()};
  const sch=(X,Y,i,s=1)=>{x.fillStyle=['#e8b23a','#3f8fe0','#e8649c','#3fbf7a','#9a63d8'][i];x.beginPath();x.moveTo(X,Y-20*s);x.lineTo(X+10*s,Y);x.lineTo(X,Y+20*s);x.lineTo(X-10*s,Y);x.fill();x.strokeStyle=NV;x.lineWidth=3;x.stroke()};
  const meer=(Y,c=TQ)=>{x.strokeStyle=c;x.lineWidth=7;for(let r=0;r<3;r++){x.beginPath();for(let i=0;i<=W;i+=8)x.lineTo(i,Y+r*20+sin(i*.05+r)*7);x.stroke()}};
  const okt=(X,Y,s)=>{x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle=RD;x.strokeStyle=RD;x.lineCap='round';for(let i=0;i<8;i++){const e=i<4?-1:1,j=i%4;x.lineWidth=15-j;x.beginPath();x.moveTo(e*14,20);x.bezierCurveTo(e*(70+j*30),40-j*36,e*(120+j*28),90-j*50,e*(150+j*16),40-j*52);x.stroke()}x.beginPath();x.ellipse(0,-24,44,58,0,0,TAU);x.fill();x.fillStyle=GD;for(const e of[-1,1]){x.beginPath();x.arc(e*17,8,10,0,TAU);x.fill()}x.fillStyle=NV;for(const e of[-1,1])x.fillRect(e*17-7,6,14,5);x.restore()};
  const F=[()=>{stadt(320,330,1.15);herz(320,84,.95);meer(352);pg(70,300,1.3);pg(140,310,1.1);pg(560,300,1.3);pg(500,312,1.1)},
   ()=>{stadt(320,392,.95);herz(320,190,.7);pg(130,120,1.7,1,.15);pg(500,100,1.5,1,-.2);pg(320,70,1.2,1);pg(80,260,1.1,1,.3);pg(565,250,1.2,1,-.25)},
   ()=>{herz(320,70,1.1);stadt(320,280,1.05);x.fillStyle=NV;x.beginPath();x.moveTo(130,282);x.lineTo(510,282);x.lineTo(400,345);x.lineTo(250,340);x.fill();meer(375);for(let i=0;i<4;i++)pg(80+i*160,170+(i%2)*70,.95,1,.2-i*.13)},
   ()=>{x.save();x.fillStyle=GD;for(let i=0;i<9;i++){const a=i/9*TAU;x.beginPath();x.moveTo(320,95);x.lineTo(320+cos(a)*210,95+sin(a)*90);x.lineTo(320+cos(a+.16)*210,95+sin(a+.16)*90);x.fill()}x.restore();for(let i=0;i<5;i++)sch(320+cos(i*1.256+.3)*110,95+sin(i*1.256+.3)*62,i,1.2);meer(235);stadt(320,392,.9,.2);pg(90,170,1,1,1.2);pg(565,180,1,1,-1.3)},
   ()=>{meer(26);okt(320,215,1.25);stadt(320,405,.62);sch(70,120,0);sch(570,120,1);sch(60,300,2);sch(580,300,3);sch(320,86,4);x.strokeStyle=GD;x.lineWidth=5;x.strokeRect(545,268,70,64);x.strokeRect(556,279,48,42);x.beginPath();x.arc(70,120,34,0,TAU);x.stroke();x.beginPath();x.moveTo(538,150);x.quadraticCurveTo(545,86,570,84);x.quadraticCurveTo(595,86,602,150);x.closePath();x.stroke();x.beginPath();x.arc(60,322,34,PI,0);x.closePath();x.stroke()},
   ()=>{herz(320,150,1.5);for(let i=0;i<5;i++){const a=PI*(.08+i*.21);pg(320-cos(a)*235,345-sin(a)*70*0+(i%2)*14,1.25);sch(320-cos(a)*235,268+(i%2)*14,i,.95)}meer(398)}];
  F.forEach((f,i)=>{x.save();x.translate((i%3)*W,(i/3|0)*Hh);x.beginPath();x.rect(0,0,W,Hh);x.clip();x.fillStyle=CR;x.fillRect(0,0,W,Hh);x.globalAlpha=.10;x.fillStyle='#7a5a30';const r=rng(i+3);for(let k=0;k<90;k++)x.fillRect(r()*W,r()*Hh,r()*40,2);x.globalAlpha=1;f();x.lineWidth=12;x.strokeStyle=NV;x.strokeRect(6,6,W-12,Hh-12);x.lineWidth=5;x.strokeStyle=GD;x.strokeRect(17,17,W-34,Hh-34);x.restore()});
  const tx_=new T.CanvasTexture(k);tx_.colorSpace=T.SRGBColorSpace;tx_.anisotropy=4;const m=aPatch(new T.MeshStandardMaterial({map:tx_,roughness:.7}),'bild',{emis:`totalEmissiveRadiance+=diffuseColor.rgb*(atlL(vWP,vWN)+.12);`}),L=[];
  F.forEach((_,i)=>{const a=(i+.5+(i>2?1:0))/8*TAU,r=35.2,[X,Z]=aP(r,PI/2-a),w=atan2(AX-X,AZ-Z),g=new T.PlaneGeometry(6.4,4.2),uv=g.attributes.uv;for(let k=0;k<4;k++)uv.setXY(k,(i%3+uv.getX(k))/3,(1-(i/3|0)+uv.getY(k))/2);const o=new T.Mesh(g,m);o.position.set(X+sin(w)*.32,ACR+3.1,Z+cos(w)*.32);o.rotation.y=w;ATG.add(o);put('stele',X,Z,w,[],ACR);L.push([X,Z])});return L})();
chSort();

// ───────── Gefangen, geritten, geworfen ─────────
const needS=()=>P.mode===17?7:15-rk('stein')*4;
function wig3(){if(now<(P.wl||0))return;P.wl=now+.05;P.wg=now+.18;P.fr+=1;SFX.stone();if(P.mode===15)puff(P.x,P.y+.8,P.z,2,2,2);if(P.fr<needS())return;
  if(P.mode===15)inc('stein');puff(P.x,P.y+.7,P.z,40,5,5);SFX.up();P.mode=3;P.vy=6;P.wurf=now+.3;P.safe=now+5;P.clT=now+4;gain(14)}
function atlModes(dt,wx,wz,mv,wy){
  if(P.mode===14){horseTick(dt,mv,wy);return}
  P.sp=0;P.vx=P.vz=0;P.fr=max(0,P.fr-dt*.7);
  if(P.mode===15){const p=PLN[P.pn];P.x=p[0];P.y=p[1];P.z=p[2];P.yaw=p[3];P.pitch=0;P.air=maxAir()}
  else if(P.mode===17){const c=CLAM[P.cm];P.x=c.x;P.z=c.z;P.y=c.y+.35;P.pitch=0}
  else if(P.mode===16){const A=ARM[P.grA|0],o=A.tip;P.x=o.x;P.y=o.y-.6;P.z=o.z;P.yaw+=dt*4;P.sp=5;if(now>P.gT){P.mode=3;const a=atan2(P.x-KPIT[0],P.z-KPIT[1])+.4;P.vx=sin(a)*19;P.vz=cos(a)*19;P.vy=17;P.wurf=now+1.2;P.safe=now+4;SFX.whoosh();puff(P.x,P.y,P.z,30,5,4,-3);shake=.4}}
}
function atlCtx(){
  if(P.mode===14)return{t:'ab',f:dismountH};if(!inA(P.x,P.z))return null;
  if(P.mode===3){for(let i=0;i<5;i++){const h=horses[i];if(h.visible&&hypot(P.x-h.position.x,P.y-h.position.y,P.z-h.position.z)<2.8)return{t:'ross',k:i,f:()=>hMount(i)}}
    if((S.pe|0)>0&&AT.s[2]===0&&AT.kp<3&&hypot(P.x-KNG[0],P.z-KNG[2])<4.6&&P.y<KNG[1]+7)return{t:'gabe',f:()=>{S.pe--;act('gabe');gain(12);SFX.fish();dirty=true}}}
  if(P.mode===0&&S.s.herz&&S.wear!==7&&hypot(P.x-AX,P.z-AZ+25.5)<3.2)return{t:'krone',h:.8,f:()=>{S.wear=7;gain(20);SFX.up();dirty=true}};
  return null}
{const g=merge([[cyl(.27,.25,.1,28),'#e8b02a',M4(0,1.3,-.01,-.08)],...Array.from({length:7},(_,i)=>{const a=i/7*TAU;return[new T.ConeGeometry(.055,.24,6),'#f3c342',M4(sin(a)*.25,1.44,cos(a)*.25-.02)]}),...Array.from({length:7},(_,i)=>{const a=i/7*TAU;return[SPH,i%2?'#6fe9ff':'#ffd9ee',M4(sin(a)*.27,1.31,cos(a)*.27-.01,0,0,0,.035)]})]);SHARED.add(g);WEAR[7]=g}
function slapAtl(){
  if(P.z>-190)return false;const fx=sin(P.yaw),fz=cos(P.yaw),hit=(x,y,z,R)=>{const dx=x-P.x,dz=z-P.z,d=hypot(dx,dz);return d<R&&abs(y-P.y-.5)<2.2&&(d<.8||(dx*fx+dz*fz)/d>.15)};
  for(let i=0;i<5;i++){const o=bellO[i].position;if(hit(o.x,o.y-.7,o.z,2.6)){act('bell',i);return true}}
  if(hypot(P.x-KPIT[0],P.z-KPIT[1])<30)for(let k=0;k<ARN;k++)for(let i=5;i<ASEG;i++){const p=ARM[k].p[i];if(hypot(p.x-P.x,p.y-P.y-.4,p.z-P.z)<2.5){act('kitzel',k);return true}}
  for(let i=0;i<VAS.length;i++){const v=VAS[i];if(!v.t&&hit(v.x,v.y+.6,v.z,2.1)){act('vase',i);return true}}
  for(const c of crabs)if(c.t<=0&&hit(c.x,c.y+.4,c.z,2)){act('krebs',c.i,r2(fx),r2(fz));return true}
  for(const g of GUA)if(hit(g.x,g.y+1,g.z,2.4)){SFX.slap();tone(140,130,.8,.4);puff(g.x,g.y+1.4,g.z,10,2,2);return true}
  return false}
const ev6=onEvent;
onEvent=(e,by)=>{
  const[k,a,b,c,d,f]=e,my=by===NET.me;
  if(k==='ash'){const i=num(a,0,4,-1)|0,s=num(b,0,3,-1)|0;if(i<0||s<0||AT.s[i]===3&&AT.aw>0)return;if(s===2&&AT.s[i]===2&&!my)return;AT.s[i]=s;AT.h[i]=s===2?by:null;AT.lk[i]=now+(s===1?1.2:.8);AT.ig=now+1.6;const o=shO[i];if(P.z<-150){SFX.gate();if(s>1)puff(P.x,P.y+1.5,P.z,my?20:0,3,3)}if(s===3&&AT.s.every(v=>v===3))awaken()}
  else if(k==='aend'){Object.assign(AT,{r:num(a,0,1e6)|0,s:[0,0,0,1,0],h:[null,null,null,null,null],aw:0,kp:0,bp:0,ig:now+1.6})}
  else if(k==='bub'){const q=[a,b,c,d,f].map((v,i)=>num(v,[-260,-90,-560,.5,1][i],[260,2,170,4,60][i]));BUB.push({x:q[0],y:q[1],z:q[2],r:q[3],t:now+q[4],b:now});if(BUB.length>8)BUB.shift();sfx('blub',hypot(q[0]-P.x,q[2]-P.z))}
  else if(k==='ross'){}
  else if(k==='bell'){const i=num(a,0,4,-1)|0;if(i<0)return;ring(i);bLast=now;demoI=-1;if(AT.s[1]===0){const q=bSeq();if(q[AT.bp]===i)AT.bp++;else{if(AT.bp>1&&hypot(P.x-BELLP[0],P.z-BELLP[1])<30)SFX.no();AT.bp=q[0]===i?1:0}if(AT.bp>=5){AT.bp=0;if(my){setA(1,1);inc('glocke');gain(50);SFX.up()}}}}
  else if(k==='gabe'){AT.kp=min(3,AT.kp+1);AT.ig=now+1.6;if(my)inc('koenig');puff(KNG[0],KNG[1]+4,KNG[2],14,2,3,-2);if(AT.kp>=3&&my&&AT.s[2]===0){setA(2,1);SFX.up();gain(40)}}
  else if(k==='vase'){const v=VAS[num(a,0,VAS.length-1,-1)|0];if(!v||v.t)return;v.t=now+70;vasM.dirty=1;const D_=hypot(v.x-P.x,v.z-P.z);if(D_<45){SFX.stone();hiss(3200,.12,.4);puff(v.x,v.y+.6,v.z,18,3,3)}if(my){inc('vase');gain(4);if(Math.random()<.26&&(S.pe|0)<peCap()){S.pe=(S.pe|0)+1;pulse('hp');SFX.fish()}else if(Math.random()<.3&&S.fi<capFi()){S.fi++;pulse('hf');SFX.fish()}dirty=true}}
  else if(k==='krebs'){const q=crabs[num(a,0,13,-1)|0];if(!q)return;q.t=2.6;q.vx=num(b,-1,1)*9;q.vz=num(c,-1,1)*9;q.vy=6;sfxAt('slap',q.x,q.z);sfxAt('squawk',q.x,q.z);if(my&&now>(P.krT||0)){P.krT=now+5;gain(5)}}
  else if(k==='stein'){if(a===NET.me&&play&&(P.mode===3||P.mode===14)&&!(P.safe>now)){dropA();P.mode=15;P.pn=floor(Math.random()*PLN.length);P.fr=0;P.vx=P.vy=P.vz=0;SFX.brr();SFX.stone();shake=.4;$('fade').style.opacity=1;setTimeout(()=>$('fade').style.opacity=0,350);dirty=true}}
  else if(k==='kstr'){const A=ARM[num(a,0,7,-1)|0];if(!A)return;Object.assign(A,{t0:now,x:num(b,-260,260),y:num(c,-90,0),z:num(d,-560,0),ck:0});if(hypot(P.x-KPIT[0],P.z-KPIT[1])<50){hiss(140,.9,.5,.7,420)}}
  else if(k==='greif'){const A=ARM[num(a,0,7,-1)|0];if(A)A.gr=now+2.5}
  else if(k==='kitzel'){const A=ARM[num(a,0,7,-1)|0];if(!A)return;A.kt=now+28;A.t0=-99;if(hypot(P.x-KPIT[0],P.z-KPIT[1])<60)[0,.09,.18].forEach((q,i)=>tone(210+i*40,330+i*50,.09,.22,'triangle',q));puff(A.p[9].x,A.p[9].y,A.p[9].z,12,2,2,-3);if(my)gain(4);
    if(ARM.filter(q=>q.kt>now).length>=4&&!(now<KR.lach)){KR.lach=now+10;ARM.forEach(q=>q.kt=0);if(hypot(P.x-KPIT[0],P.z-KPIT[1])<80){for(let i=0;i<9;i++)tone(150+30*(i%2),110,.13,.4,'triangle',i*.16);shake=.5}if(my){inc('kitzel');gain(50);if(AT.s[4]===0)setA(4,1);else{S.pe=min(peCap(),(S.pe|0)+2);pulse('hp')}}}}
  else if(k==='slap'&&a===NET.me&&P.mode===15){P.fr+=5;P.wg=now+.2;fxSlap(P);if(P.fr>=needS())wig3()}
  else ev6(e,by);
};
// Gastgeber teilt den Stand der Stadt, sobald jemand dort ist
let atPl=[];const atlPack=()=>NET.host&&atPl.some(p=>p.z<-120)?[AT.r,AT.s.join(''),AT.h.map(h=>h||0),round(AT.aw),AT.kp,...GUA.map(g=>[r2(g.x),r2(g.z),r2(g.yaw%TAU),g.st])]:null;
function atlSync(){const h=!NET.host&&NET.room&&NET.room.peers().find(p=>p.peer===NET.hostId),q=h&&h.presence.at;if(!Array.isArray(q)||q===AT.la)return;AT.la=q;
  if(!(AT.ig>now)&&typeof q[1]==='string'&&/^[0-3]{5}$/.test(q[1])){AT.r=num(q[0],0,1e6)|0;AT.s=[...q[1]].map(Number);AT.h=AT.s.map((s,i)=>s===2&&Array.isArray(q[2])&&typeof q[2][i]==='string'?q[2][i].slice(0,64):null);const w=num(q[3],0,300);if(abs(w-AT.aw)>4)AT.aw=w;AT.kp=num(q[4],0,3)|0}
  GUA.forEach((g,i)=>{const a=q[5+i];if(Array.isArray(a)){g.nx=num(a[0],-260,260);g.nz=num(a[1],-560,0);g.nw=num(a[2],-9,9);g.st=num(a[3],0,1);if(hypot(g.nx-g.x,g.nz-g.z)>12){g.x=g.nx;g.z=g.nz}}})}
// Reittier und Steinhülle an Figuren
function atlPose(o,mode,hs,st){const u=o.u,s=SCALE[st];if(mode===14&&!u.ho){u.ho=mesh(HORG[hs%5],ATS);u.ho.scale.setScalar(1.15/s);u.ho.position.set(0,-.62/s,-.05);o.add(u.ho)}if(u.ho){u.ho.visible=mode===14;if(mode===14)u.ho.rotation.x=.12+sin(now*5)*.06}
  if(mode===15&&!u.sh){u.sh=mesh(shellG[st],ATS);u.sh.scale.setScalar(1.02);o.add(u.sh)}if(u.sh){u.sh.visible=mode===15;if(mode===15)u.sh.rotation.z=u.wig>now?sin(now*50)*.07:0}if(u.sh||mode===15)u.tilt.visible=mode!==15}

const amb0=()=>{};let upDone=0;
function atlTick(dt){
  if(!upDone){upDone=1;const keep=new Set([hemi,sun,sun.target,sky,PT,SNOW,SHAFT,fishM,DEC,sbM,ATG,avatar,shell,...bubO,...shO,ZGR[7],...ZFI.slice(0,3).map(o=>o.s.g)]);scene.add(UPG);for(const o of[...scene.children])if(!keep.has(o)&&o!==UPG)UPG.add(o)}
  const pl=atPl=plyr(),ac=pl.some(p=>p.z<-120),me=play&&atlOn();
  if(!NET.host)atlSync();if(AT.aw>0){AT.aw-=dt;if(AT.aw<=0){AT.aw=0;if(NET.host)act('aend',AT.r+1);else AT.aw=.01}}
  if(NET.host&&ac)guardAI(pl,dt);
  for(let i=0;i<8;i++){const b=BUB[i],o=bubO[i];o.visible=!!b&&b.t>now;if(o.visible){const k=min(1,(now-b.b)*2.5)*(b.t-now<1?b.t-now:1);o.position.set(b.x,b.y+sin(now+i)*.08,b.z);o.scale.setScalar(max(.01,b.r*k*(1+sin(now*3+i)*.02)))}}
  if(avatar&&play)atlPose(avatar,P.mode,P.hs_|0,stage());for(const r of remotes.values())if(r.o)atlPose(r.o,r.mode,r.hs_|0,r.o.u.st);
  if(chLoaded||P.z<-95||cam.position.z<-150)stream(P.x,P.z,P.z<-150?4:3);
  shardTick(dt);if(!me&&cam.position.z>-150)return;
  const cx=cam.position;krakTick(dt,pl);drawGuards(dt);bellTick(dt);clamTick(dt);vasTick();crabTick(dt);jelTick(dt);walTick(dt);
  horses.forEach((h,i)=>{h.visible=!(P.mode===14&&P.hs_===i);h.position.set(h.hx+sin(now*.5+i)*.3,ABY+2+sin(now*1.1+i*2)*.25,h.hz+cos(now*.4+i)*.3);h.rotation.set(.08*sin(now*2+i),PI+sin(now*.3+i*2)*.5,0)});
  RGS.forEach((o,i)=>{o.visible=P.mode===14;const nx=i===rgI;o.scale.setScalar(nx?1.08+sin(now*6)*.05:i<rgI?.01:.82);o.rotation.z=now*(nx?1.5:.3)});
  const aw=U.aw.value;hCore.rotation.y=now*(.3+aw);hCore.position.y=sin(now*1.2)*.2;hCore.scale.setScalar((.62+.07*AT.s.filter(v=>v===3).length+.25*aw)*(1+.035*sin(now*(2+aw*2))));hRing[0].rotation.set(sin(now*.4)*.15,now*.35,0);hRing[1].rotation.set(cos(now*.3)*.35,-now*.22,.2);
  if(me){if(!S.s.atl0&&atR(P.x,P.z)<140){inc('atl0');gain(60)}if(!S.s.bogen&&hypot(P.x-ARCH[0],P.z-ARCH[1])<14){inc('bogen')}if(P.y>ACR&&dry(P.x,P.y+.5,P.z)&&MUR.some(([x,z])=>hypot(P.x-x,P.z-z)<6)&&!S.s.bild)inc('bild');
    if(P.air<=0&&P.mode===3&&P.z<-190){P.aus=(P.aus||0)+dt;if(P.aus>5){P.aus=0;const v=VENT.reduce((m,v)=>hypot(v.x-P.x,v.z-P.z)<hypot(m.x-P.x,m.z-P.z)?v:m);dropA();fade(()=>{P.x=v.x;P.z=v.z;P.y=v.y+2;P.vx=P.vy=P.vz=0;P.air=6;SFX.blub()})}}else P.aus=0;
    if(AC&&now>padT){const q=AT.aw>0;if(q){padT=now+.42;const n=MEL[melI++%16];tone(392*2**(n/12),392*2**(n/12),.8,.10,'triangle');if(melI%4===1)tone(98*2**((melI%8<4?0:-5)/12),98,1.5,.16)}else{padT=now+5.5;const n=pick([0,3,5,7,10]);for(const m of[0,7,12])tone(73.4*2**((n+m)/12),73.4*2**((n+m)/12)*1.003,5.2,.045,'sine')}}}
  else if(mine()>=0&&play&&P.z>-100)dropA();
}
