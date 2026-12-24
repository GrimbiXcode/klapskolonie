// ═════════ Atlantis: Baukasten, Stadtplan, Laden in Stücken ═════════
const UPG=new T.Group(),ATG=new T.Group();scene.add(ATG);ATG.visible=false; // UPG: alles rund um die Heimatinsel, in der Tiefe ausgeblendet
Object.assign(U,{aw:{value:0},pl:{value:new T.Vector4(0,0,0,0)}});
const LR1=68,LN1=24,LR2=93,LN2=32,LR3=113,LN3=40,LR4=30,LN4=16;
// Lampenlicht wird im Shader aus dem Stadtplan berechnet: beliebig viele Laternen ohne echte Lichtquellen
const ATLG=`uniform float aw;uniform vec4 pl;
vec3 aRing(vec2 q,float y,vec3 n,float R,float N,float ly){float d0=length(q)-R;if(abs(d0)>17.)return vec3(0.);float a=atan(q.y,q.x),k=(floor(a/6.28318*N)+.5)/N*6.28318;vec3 l=vec3(cos(k)*R-q.x,ly-y,sin(k)*R-q.y);float d=dot(l,l);return vec3(1.,.62,.28)*(.3+max(dot(n,normalize(l)),0.))*max(0.,2.6/(1.+d*.085)-.16);}
vec3 atlL(vec3 p,vec3 n){vec2 q=p.xz-vec2(${AX}.,${AZ}.);float r=length(q);vec3 o=vec3(0.);float on=.7+1.2*aw;
 o+=aRing(q,p.y,n,${LR1}.,${LN1}.,-43.2)*on;o+=aRing(q,p.y,n,${LR2}.,${LN2}.,-43.2)*on;o+=aRing(q,p.y,n,${LR3}.,${LN3}.,-43.2)*on;o+=aRing(q,p.y,n,${LR4}.,${LN4}.,-39.2)*(.7+.15*aw);
 if(abs(q.x)<20.&&q.y>112.&&q.y<166.){float z=(floor(q.y/9.)+.5)*9.;vec3 l=vec3(8.5*sign(q.x)-q.x,mix(-43.,-22.,smoothstep(132.,178.,z))-p.y,z-q.y);float d=dot(l,l);o+=vec3(.35,.9,1.)*(.3+max(dot(n,normalize(l)),0.))*max(0.,2.6/(1.+d*.085)-.16)*on;}
 {vec3 h=vec3(-q.x,-34.8-p.y,-q.y);float d=length(h);o+=mix(vec3(.10,.45,.55),vec3(1.,.80,.42),aw)*(.25+max(dot(n,h/d),0.))*(.5+2.3*aw)/(1.+d*d*mix(.006,.0010,aw))*(.85+.15*sin(t*1.7));
  float w=fract(t*.11);o+=vec3(1.,.75,.35)*aw*smoothstep(7.,0.,abs(r-w*175.))*(1.-w)*.55;}
 {vec3 l=pl.xyz-p;float d=dot(l,l);o+=vec3(.45,1.,.85)*pl.w*(.25+max(dot(n,normalize(l+1e-3)),0.))*2.6/(1.+d*.03);}
 o+=vec3(.035,.075,.13)*(.6+.4*n.y)+vec3(.015,.07,.10)*(1.+aw)*caus(p.xz*.05+p.y*.02,t*.4)*max(n.y,0.);return o;}`;
const aPatch=(m,key,o)=>{m.userData.u={aw:U.aw,pl:U.pl};return patch(m,key,{...o,pars:ATLG+(o.pars||'')})};
// Marmor: Farbe pro Ecke. Werte über 1 leuchten, warme Töne mit wenig Blau werden zu Gold
const ATM=aPatch(new T.MeshStandardMaterial({vertexColors:true,roughness:.6}),'atl',{
 color:`vec3 gw_=max(vColor.rgb-1.,0.);float go_=step(3.4,vColor.r/max(vColor.b,.004))*step(.31,vColor.g/max(vColor.r,.004))*step(gw_.r+gw_.g+gw_.b,.001);diffuseColor.rgb=min(diffuseColor.rgb,vec3(1.));
  {float v=fbm(vWP.xy*.7+vWP.zy*.5+fbm(vWP.xz*.6)*2.);diffuseColor.rgb*=.74+.42*v;float ve=abs(vn(vWP.xy*.55+vWP.zz*.4+v*2.5)-.5);diffuseColor.rgb*=mix(1.,.86+.14*smoothstep(0.,.05,ve),1.-go_);
  float al_=smoothstep(.46,.74,fbm(vWP.xz*.33+vWP.y*.21))*smoothstep(-.35,.7,vWN.y+.35*vn(vWP.xz*3.))*(1.-go_);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.05,.23,.17),vec3(.30,.14,.22),smoothstep(.45,.7,vn(vWP.xz*.12))),al_*.72);}`,
 rough:`roughnessFactor=mix(roughnessFactor,.28,go_);`,
 normal:`{float d_=smoothstep(26.,4.,length(vViewPosition));if(d_>0.){vec3 g=vec3(vn(vWP.yz*5.),vn(vWP.xz*5.),vn(vWP.xy*5.))-.5;normal=normalize(normal+(viewMatrix*vec4(g,0.)).xyz*.22*d_);}}`,
 emis:RIM+`totalEmissiveRadiance+=diffuseColor.rgb*atlL(vWP,vWN)*(1.+go_*.5);totalEmissiveRadiance+=vec3(1.,.72,.3)*go_*pow(1.-nv_,2.)*.35;totalEmissiveRadiance+=gw_*(.55+1.5*aw)*(.88+.12*sin(t*1.3+vWP.x*.4+vWP.z*.3));totalEmissiveRadiance+=vec3(.10,.45,.55)*pow(1.-nv_,3.)*.35;`});
// Boden: Sand, Pflaster, Mosaike nach Stadtplan
const ATF=aPatch(new T.MeshStandardMaterial({roughness:.92}),'atlboden',{
 color:`vec2 q=vWP.xz-vec2(${AX}.,${AZ}.);float r=length(q),an=atan(q.y,q.x),y_=vWP.y,dv_=length(vViewPosition);vec3 sand=mix(vec3(.50,.62,.56),vec3(.16,.34,.42),smoothstep(-3.,-16.,y_))*(.75+.5*fbm(vWP.xz*.5))*(.9+.12*sin(vWP.x*2.2+vWP.z*.9+fbm(vWP.xz*.5)*6.));sand=mix(sand,vec3(.30,.36,.38)*(.7+.6*fbm(vWP.xz*.35)),smoothstep(-24.,-36.,y_));
  float ro_=smoothstep(.35,.75,1.-vWN.y);sand=mix(sand,vec3(.13,.16,.22)*(.6+.9*fbm(vec2(vWP.y*.8+vn(vWP.xz*.3)*3.,an*9.))),ro_);
  float cr=smoothstep(4.6,4.,min(abs(q.x),abs(q.y)))*step(r,q.y<-60.&&abs(q.x)<6.?107.:132.),rg=max(max(smoothstep(2.6,2.,abs(r-${LR1}.)),smoothstep(2.6,2.,abs(r-${LR2-1}.))),smoothstep(3.2,2.6,abs(r-120.)));float gt=smoothstep(7.4,6.8,abs(q.x))*step(108.,q.y)*step(q.y,176.);float ak=smoothstep(41.,40.,r);float pv=max(max(cr,rg),max(gt,ak))*(1.-ro_);
  float wear=smoothstep(.62,.42,fbm(vWP.xz*.22+7.));pv*=mix(wear,1.,ak);
  if(pv>.01){vec2 g=ak>.5?vec2(r*.62,an*floor(max(r,1.)*.62+1.)*1.02):vWP.xz*.8;vec2 c=floor(g),f=abs(fract(g)-.5);float jt=smoothstep(.5,.44,max(f.x,f.y));vec3 st=mix(vec3(.62,.60,.62),vec3(.78,.74,.68),h21(c));
   if(ak>.5){float b=mod(floor(r*.62),6.);if(b<1.)st=mix(vec3(.06,.26,.42),vec3(.80,.58,.16),step(.5,fract(an*12./6.28318*2.)));else if(b<2.)st*=vec3(.62,.80,.88);float s=cos(an*8.)*3.+12.5;st=mix(st,vec3(.10,.34,.46),smoothstep(.5,0.,abs(r-s)-.35)*step(r,17.));}
   diffuseColor.rgb=mix(sand,st*(.5+.5*jt)*(.75+.4*fbm(vWP.xz*1.7)),pv);}else diffuseColor.rgb=sand;`,
 normal:`{float d_=smoothstep(40.,4.,dv_);vec3 g=vec3(vn(vWP.xz*2.1)-.5,0.,vn(vWP.xz*2.1+9.)-.5)*.55+vec3(vn(vWP.xz*.5)-.5,0.,vn(vWP.xz*.5+5.)-.5)*.5;normal=normalize(normal+(viewMatrix*vec4(g,0.)).xyz*d_);}`,
 emis:`totalEmissiveRadiance+=diffuseColor.rgb*atlL(vWP,vWN);`+CAUS});
const ATS=aPatch(new T.MeshStandardMaterial({vertexColors:true,roughness:.35}),'atlfig',{emis:RIM+`totalEmissiveRadiance+=diffuseColor.rgb*atlL(vWP,vWN)+max(vColor.rgb-1.,0.)*(.7+.5*aw);totalEmissiveRadiance+=vec3(.25,.8,.85)*pow(1.-nv_,2.6)*.5;`});

// ───────── Baukasten ─────────
let kRnd=0;const KB={},kCol=new Map(),kC=c=>{if(typeof c!=='string')return c;let v=kCol.get(c);if(!v)kCol.set(c,v=col(c));return v};
const kRaw=g=>{const n=g.index?g.toNonIndexed():g;return{p:n.attributes.position.array,n:n.attributes.normal.array,c:n.attributes.position.count}};
function kU(k){let u=KB[k];if(u)return u;const[t,a,b]=k.split(' '),n=+a,q=+b;let g;
  if(t==='box')g=new T.BoxGeometry(1,1,1).translate(0,.5,0);else if(t==='cyl')g=(kRnd&&q>.3?CYL(q,1,1,n,.045):new T.CylinderGeometry(q,1,1,n,1)).translate(0,.5,0);
  else if(t==='flt'){g=new T.CylinderGeometry(.84,1,1,20,1).translate(0,.5,0);const p=g.attributes.position;for(let i=0;i<p.count;i++){const j=round((atan2(p.getZ(i),p.getX(i))/TAU+1)*20);if(j%2){p.setX(i,p.getX(i)*.88);p.setZ(i,p.getZ(i)*.88)}}g=g.toNonIndexed();g.computeVertexNormals()}
  else if(t==='sph')g=new T.SphereGeometry(1,n||14,q||10);else if(t==='dom')g=new T.SphereGeometry(1,n||20,8,0,TAU,0,PI/2);else if(t==='tor')g=new T.TorusGeometry(1,q,7,n).rotateX(PI/2);
  else if(t==='pri'){const s=new T.Shape();s.moveTo(-.5,0);s.lineTo(.5,0);s.lineTo(0,1);g=new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false}).translate(0,0,-.5)}
  else if(t==='arc'){const s=new T.Shape();s.moveTo(-.5,0);s.lineTo(-.5,1);s.lineTo(.5,1);s.lineTo(.5,0);s.lineTo(.36,0);s.absarc(0,.28,.36,0,PI,false);s.lineTo(-.36,0);g=new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false,curveSegments:10}).translate(0,0,-.5)}
  else if(t==='oct')g=new T.OctahedronGeometry(1,0);else if(t==='shl')g=(()=>{const g=new T.SphereGeometry(1,28,8,0,TAU,0,PI/2),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=atan2(x,z+1),k=1+.07*cos(a*26)*hypot(x,z);p.setXYZ(i,x*k,y*.42*k,z*k)}g.computeVertexNormals();return g})();
  else if(t==='pen'||t==='penw'){ // steinerner Pinguin, mit angelegten oder ausgebreiteten Schwingen
    const pr=[[0,0],[.3,.02],[.43,.18],[.45,.4],[.40,.64],[.29,.86],[.285,1.05],[.24,1.22],[0,1.36]].map(([x,y])=>new T.Vector2(x,y)),L=[new T.LatheGeometry(new T.SplineCurve(pr).getPoints(14),16),new T.ConeGeometry(.07,.32,7).rotateX(PI/2+.1).translate(0,1.06,.42)];
    for(const s of[-1,1]){L.push(new T.SphereGeometry(.13,8,5).scale(1,.35,1.5).translate(s*.16,.04,.24));if(t==='pen')L.push(new T.SphereGeometry(1,8,8).scale(.06,.34,.16).rotateZ(s*.22).translate(s*.45,.56,0));else for(let i=0;i<5;i++)L.push(new T.SphereGeometry(1,7,6).scale(.075,.5+.13*(4-i)*.8,.05).translate(0,.5+.1*(4-i)*.8,0).rotateZ(-s*(.55+i*.33)).translate(s*(.3+i*.02),.78-i*.045,-.06))}
    const P=[],N=[];for(const x of L){const r=kRaw(x);P.push(...r.p);N.push(...r.n)}return KB[k]={p:new Float32Array(P),n:new Float32Array(N),c:P.length/3}}
  return KB[k]=kRaw(g)}
let kS=null;const kF=new T.Matrix4(),kM=new T.Matrix4(),fr={x:0,y:0,z:0,c:1,s:0,w:0};
function kFrame(x,y,z,w){Object.assign(fr,{x,y,z,w,c:cos(w),s:sin(w)});kF.copy(M4(x,y,z,0,w,0))}
const kW=(x,z)=>[fr.x+x*fr.c+z*fr.s,fr.z-x*fr.s+z*fr.c];
const sink=()=>({P:new Float32Array(3e4),N:new Float32Array(3e4),C:new Float32Array(3e4),n:0});
function kP(k,m,c,sh=.3){ // Bauteil einfügen; sh: Abdunklung zum Fuss hin
  if(!kS)return;const u=kU(k),e=kM.multiplyMatrices(kF,m).elements,q=kC(c),cq=q,s=kS,need=(s.n+u.c)*3;
  if(need>s.P.length){const L=max(need,s.P.length*2);for(const a of['P','N','C']){const o=new Float32Array(L);o.set(s[a].subarray(0,s.n*3));s[a]=o}}
  const sx=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],sy=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],sz=e[8]*e[8]+e[9]*e[9]+e[10]*e[10],lit=max(q.r,q.g,q.b)>1,f=lit?1:.94+.12*(sin(e[12]*7.3+e[14]*3.1+e[13])*.5+.5);let o=s.n*3;
  if(k==='box'&&kRnd){const L=[sqrt(sx),sqrt(sy),sqrt(sz)],m=min(...L);if(m>.05){const r=min(m*.24,kRnd),n=RBT.length;if((s.n+n)*3>s.P.length){const Q=max((s.n+n)*3,s.P.length*2);for(const a of['P','N','C']){const o=new Float32Array(Q);o.set(s[a].subarray(0,s.n*3));s[a]=o}}
    for(let i=0;i<n;i++){const v=RBT[i],q=[0,1,2].map(j=>v.s[j]*(.5-(j===v.a?0:r/L[j]))),x=q[0],y=q[1]+.5,z=q[2],w=v.a*4,l=v.s[v.a]/L[v.a],g=lit?1:f*(1-sh+sh*clamp(y,0,1));s.P[o]=e[0]*x+e[4]*y+e[8]*z+e[12];s.P[o+1]=e[1]*x+e[5]*y+e[9]*z+e[13];s.P[o+2]=e[2]*x+e[6]*y+e[10]*z+e[14];s.N[o]=e[w]*l;s.N[o+1]=e[w+1]*l;s.N[o+2]=e[w+2]*l;s.C[o]=cq.r*g;s.C[o+1]=cq.g*g;s.C[o+2]=cq.b*g;o+=3}
    s.n+=n;return}}
  for(let i=0;i<u.c;i++){const x=u.p[i*3],y=u.p[i*3+1],z=u.p[i*3+2],a=u.n[i*3]/sx,b=u.n[i*3+1]/sy,d=u.n[i*3+2]/sz;
    s.P[o]=e[0]*x+e[4]*y+e[8]*z+e[12];s.P[o+1]=e[1]*x+e[5]*y+e[9]*z+e[13];s.P[o+2]=e[2]*x+e[6]*y+e[10]*z+e[14];
    const X=e[0]*a+e[4]*b+e[8]*d,Y=e[1]*a+e[5]*b+e[9]*d,Z=e[2]*a+e[6]*b+e[10]*d,l=1/(hypot(X,Y,Z)||1);s.N[o]=X*l;s.N[o+1]=Y*l;s.N[o+2]=Z*l;
    const g=lit?1:f*(1-sh+sh*clamp(y,0,1));s.C[o]=q.r*g;s.C[o+1]=q.g*g;s.C[o+2]=q.b*g;o+=3}
  s.n+=u.c}
const kSol=(o)=>{if(!kS)return addS(o)};
function kBox(x,y,z,w,h,d,c,sol=1,ry=0,sh){kP('box',M4(x,y,z,0,ry,0,w,h,d),c,sh);if(sol&&!kS){const[X,Z]=kW(x,z);kSol({t:0,x:X,z:Z,hx:w/2,hz:d/2,y0:fr.y+y,y1:fr.y+y+h,c:cos(fr.w+ry),s:sin(fr.w+ry),th:sol===2})}}
function kCyl(x,y,z,r,h,c,n=14,top=1,sol=1,sh){kP('cyl '+n+' '+top,M4(x,y,z,0,0,0,r,h,r),c,sh);if(sol&&!kS){const[X,Z]=kW(x,z);kSol({t:1,x:X,z:Z,r:r*(1+top)/2,y0:fr.y+y,y1:fr.y+y+h,th:sol===2||r<.7})}}
function kRamp(x,z,w,L,y0,y1,c,ry=0){ // Treppe: optisch Stufen, begehbar als Rampe; steigt entlang +z
  const n=max(4,round(abs(y1-y0)/.3));if(kS)for(let i=0;i<n;i++){const lz=-L/2+(i+.5)*L/n,h=y0+(y1-y0)*(i+1)/n;const b=min(y0,y1)-.3;kP('box',M4(x+sin(ry)*lz,b,z+cos(ry)*lz,0,ry,0,w,h-b,L/n),c,.15)}
  else{const[X,Z]=kW(x,z);kSol({t:2,x:X,z:Z,hx:w/2,hz:L/2,y0:fr.y+min(y0,y1)-.3,y1:fr.y+max(y0,y1),ya:fr.y+y0,yb:fr.y+y1,c:cos(fr.w+ry),s:sin(fr.w+ry)})}}
const MAR=['#e9e6ea','#dcd6cf','#cfd8e2','#e6d9cc'],GO='#dd8f1c',TE='#1f8fa0',NA='#22406e',GLY=hdr(.25,2.1,2.3),GLA=hdr(3.4,1.6,.45),PNK=hdr(2.6,.6,1.9);
const kCol_=(x,z,h,r=.55,y=0,br=0,c=MAR[0])=>{kBox(x,y,z,r*2.7,.35,r*2.7,c,0);kP('flt',M4(x,y+.35,z,0,0,0,r,br?h*br:h-.95,r),c,.2);if(!kS){const[X,Z]=kW(x,z);kSol({t:1,x:X,z:Z,r:r*1.05,y0:fr.y+y,y1:fr.y+y+(br?h*br:h),th:1})}if(!br){kP('cyl 14 1.500',M4(x,y+h-.6,z,0,0,0,r*.9,.35,r*.9),GO);kBox(x,y+h-.25,z,r*2.7,.25,r*2.7,c,0)}};
const kLamp=(x,z,y=0,c=GLA)=>{kCyl(x,y,z,.42,.3,MAR[1],8,.8,0);kCyl(x,y+.3,z,.13,2.7,GO,7,.7,0);kP('tor 14 .180',M4(x,y+3.45,z,PI/2,0,0,.5),GO);kP('oct',M4(x,y+3.45,z,0,.4,0,.27,.42,.27),c)};
const kStat=(x,z,s,w=0,y=0,c='#c9d1d4',ry=0)=>{kP(w?'penw':'pen',M4(x,y,z,0,ry,0,s),c,.25);if(!kS){const[X,Z]=kW(x,z);kSol({t:1,x:X,z:Z,r:.42*s,y0:fr.y+y,y1:fr.y+y+1.3*s,th:s<2})}};
const kPlinth=(x,z,w,h,c=MAR[1],y=0)=>{kBox(x,y,z,w*1.25,.25,w*1.25,c,0);kBox(x,y,z,w,h,w,c,1);kBox(x,y+h-.12,z,w*1.18,.24,w*1.18,GO,0)};
// Bauten. Ursprung am Boden, Vorderseite nach +z
const BLD={
 haus([w,d,h,st,ro,c,sd]){const r=rng(sd),C=MAR[c%4],T_=[TE,NA,'#8b4a63','#2c7a5c'][c>>2&3],dw=1.05,dh=2.9;
  for(let f=0;f<st;f++){const y=f*h;const W=(x0,x1,z,front)=>kBox((x0+x1)/2,y,z,x1-x0,h,.4,C,1);
   if(f===0){W(-w/2,-dw,d/2-.2);W(dw,w/2,d/2-.2);kBox(0,dh,d/2-.2,dw*2,h-dh,.4,C,1);kBox(0,dh-.05,d/2+.06,dw*2+.7,.28,.3,GO,0);for(const s of[-1,1])kBox(s*(dw+.16),0,d/2+.05,.3,dh,.28,GO,0)}else{W(-w/2,-1,d/2-.2);W(1,w/2,d/2-.2);kBox(0,y,d/2-.2,2,.8,.4,C,1);kBox(0,y+2.6,d/2-.2,2,h-2.6,.4,C,1);kBox(0,y+.8,d/2+.35,2.6,.14,.9,GO,0)}
   W(-w/2,w/2,-d/2+.2);for(const s of[-1,1])kBox(s*(w/2-.2),y,0,.4,h,d-.8,C,1);
   for(const s of[-1,1])for(let k=0;k<(d>7?2:1);k++){const z=d>7?(k-.5)*d*.46:0;kBox(s*w/2,y+1.2,z,.1,1.3,.8,r()<.72?GLA:'#12202e',0);kBox(s*(w/2+.03),y+1.05,z,.16,.14,1.1,GO,0)}
   if(w>6)for(const s of[-1,1])kBox(s*(w/2-1.35),y+1.3,d/2+.02,.7,1.2,.1,r()<.7?GLA:'#12202e',0);
   kBox(0,y+h-.12,0,w+.5,.24,d+.5,f===st-1?C:GO,0);
   if(f<st-1||ro!==1){const g=1.3;kBox(0,y+h-.2,(d/2+g)/2,w-.1,.3,d/2-g,C,1);kBox(0,y+h-.2,-(d/2+g)/2,w-.1,.3,d/2-g,C,1);kBox((w/2+g)/2,y+h-.2,0,w/2-g,.3,g*2,C,1);kBox(-(w/2+g)/2,y+h-.2,0,w/2-g,.3,g*2,C,1)}}
  const Y=st*h;if(ro===1){kP('cyl 4 0',M4(0,Y+.1,0,0,PI/4,0,w*.80,w*.42,d*.80),T_,.1);kP('sph 8 6',M4(0,Y+w*.42+.1,0,0,0,0,.28),GO);if(!kS)kSol({t:0,x:fr.x,z:fr.z,hx:w/2,hz:d/2,y0:fr.y+Y,y1:fr.y+Y+w*.16,c:fr.c,s:fr.s})}
  else{for(const s of[-1,1]){kBox(s*(w/2-.15),Y+.1,0,.3,.7,d,C,0);kBox(0,Y+.1,s*(d/2-.15),w,.7,.3,C,0)}kP('tor 16 .160',M4(0,Y+.12,0,0,0,0,1.5),GO);if(ro===2){for(const a of[-1,1])for(const b of[-1,1])kCyl(a*(w/2-.8),Y+.1,b*(d/2-.8),.16,2.6,C,8,1,0);kBox(0,Y+2.6,0,w-.6,.2,d-.6,T_,1)}}
  kBox(0,.06,0,w-.8,.1,d-.8,'#6d7f8c',0)},
 turm([r,h,c]){const C=MAR[c%4];kCyl(0,0,0,r*1.25,.8,MAR[1],18);kCyl(0,.8,0,r,h,C,18,.86);for(let i=0;i<4;i++)kP('tor 24 .050',M4(0,2+h*i/4,0,0,0,0,r*(1.04-i*.035)),i%2?GO:TE);
  for(let i=0;i<14;i++){const a=i*1.25,y=1.6+i/14*(h-2),q=r*(1-.14*(y/h));kBox(sin(a)*q,y,cos(a)*q,.55,1.1,.24,i%3?GLA:GLY,0,a)}
  kCyl(0,h+.3,0,r*1.35,.45,C,18);kP('tor 22 .060',M4(0,h+1.6,0,0,0,0,r*1.28),GO);for(let i=0;i<8;i++){const a=i/8*TAU;kCyl(sin(a)*r*1.02,h+.7,cos(a)*r*1.02,.16,3,C,7,1,0)}kCyl(0,h+3.7,0,r*1.2,.3,C,18);kP('cyl 18 0',M4(0,h+4,0,0,0,0,r*1.3,r*2.1,r*1.3),c%2?TE:NA,.1);kP('oct',M4(0,h+4.6+r*2.1,0,0,0,0,.4,.9,.4),GLY);kP('oct',M4(0,h+2,0,0,0,0,.6,1,.6),GLA)},
 tempel([w,d,h,n,m]){for(let i=0;i<3;i++)kBox(0,i*.4,0,w+2.4-i*.8,.4,d+2.4-i*.8,MAR[1],1);kRamp(0,d/2+2.1,4,2.4,1.2,0,MAR[1]);
  for(let i=0;i<=n;i++)for(const s of[-1,1])kCol_(lerp(-w/2+.8,w/2-.8,i/n),s*(d/2-.8),h,.52,1.2);for(let i=1;i<m;i++)for(const s of[-1,1])kCol_(s*(w/2-.8),lerp(-d/2+.8,d/2-.8,i/m),h,.52,1.2);
  const y=1.2+h;kBox(0,y,0,w,.9,d,MAR[0],1);kBox(0,y+.3,0,w+.12,.28,d+.12,TE,0);kBox(0,y+.9,0,w+.7,.25,d+.7,GO,0);kP('pri',M4(0,y+1.1,0,0,0,0,w+.9,w*.24,d+.9),MAR[0],.1);kP('pri',M4(0,y+1.32,0,0,0,0,w*.74,w*.17,d+1),NA,0);kP('oct',M4(0,y+1.1+w*.08,d/2+.55,0,0,0,.5,.5,.2),GLY);
  if(!kS)kSol({t:0,x:fr.x,z:fr.z,hx:w*.27,hz:d/2,y0:fr.y+y,y1:fr.y+y+w*.17,c:fr.c,s:fr.s})},
 bogen([w,h,d,c]){kP('arc',M4(0,0,0,0,0,0,w,h,d),MAR[c||0],.25);if(!kS)for(const s of[-1,1]){const[X,Z]=kW(s*w*.43,0);kSol({t:0,x:X,z:Z,hx:w*.07,hz:d/2,y0:fr.y,y1:fr.y+h,c:fr.c,s:fr.s})}kBox(0,h*.66,0,w*.98,h*.34,d*.96,MAR[c||0],1);kBox(0,h,0,w+.5,.4,d+.5,GO,0);kP('oct',M4(0,h*.8,d/2+.1,0,0,0,.6,.9,.3),GLY)},
 aquad([L,h]){kBox(-L/2,0,0,1.5,h,1.8,MAR[1],1);kP('arc',M4(0,h*.30,0,0,0,0,L+.02,h*.7,1.6),MAR[1],.1);kBox(0,h*.82,0,L+.1,h*.18,1.7,MAR[1],1);kBox(0,h,0,L+.1,.5,2.3,MAR[0],1);kBox(0,h+.42,0,L+.1,.12,1.1,GLY,0)},
 bruecke([L,w]){kBox(0,-.7,0,w,.8,L,MAR[1],1);for(const s of[-1,1]){kBox(s*(w/2-.2),.1,0,.4,1,L,MAR[0],2);kBox(s*(w/2-.2),1.1,0,.55,.16,L,GO,0);for(const e of[-1,1]){kPlinth(s*(w/2+.4),e*(L/2-.6),1.2,1.7);kStat(s*(w/2+.4),e*(L/2-.6),1.25,1,1.7,'#c9d1d4',e>0?0:PI)}}for(const e of[-1,1])kBox(0,-8,e*L*.22,w-1,7.4,1.5,MAR[1],1)},
 koloss([s,w,y]){kBox(0,0,0,s*1.2,y,s*1.2,MAR[1],1);kBox(0,y-.3,0,s*1.3,.4,s*1.3,GO,0);for(let i=0;i<4;i++)kBox((i-1.5)*s*.26,y*.35,s*.605,s*.15,y*.32,.1,GLY,0);kP(w?'penw':'pen',M4(0,y,0,0,0,0,s),'#aebcc4',.35);kP('cyl 10 1.250',M4(0,y+s*1.27,0,0,0,0,s*.17,s*.16,s*.17),GO);for(const e of[-1,1])kP('sph 8 6',M4(e*s*.12,y+s*1.13,s*.255,0,0,0,s*.035),GLA);if(!kS)kSol({t:1,x:fr.x,z:fr.z,r:s*.42,y0:fr.y+y,y1:fr.y+y+s*1.3})},
 obelisk([h]){kPlinth(0,0,2,1);kP('cyl 4 .600',M4(0,1,0,0,PI/4,0,.95,h,.95),MAR[2]);kP('cyl 4 0',M4(0,1+h,0,0,PI/4,0,.6,1.1,.6),GLY);for(let i=0;i<5;i++)kBox(0,1.6+i*h*.17,.62-i*.045,.45,h*.08,.1,i%2?GLA:GLY,0);if(!kS)kSol({t:1,x:fr.x,z:fr.z,r:.7,y0:fr.y,y1:fr.y+h+1,th:1})},
 laterne(){kLamp(0,0)},licht(){kLamp(0,0,0,GLY)},
 ruine([sd]){const r=rng(sd);for(let i=0;i<4;i++){const a=r()*TAU,q=1+r()*4;if(r()<.55)kCol_(cos(a)*q,sin(a)*q,6,.5,0,.2+r()*.6);else{kP('flt',M4(cos(a)*q,.4,sin(a)*q,PI/2,r()*6,0,.5,2+r()*2.5,.5),MAR[1],0);}}kBox(r()*3,-.2,r()*3,2.2,.9,1.5,MAR[2],1,r()*6)},
 brunnen([R]){kCyl(0,0,0,R,.9,MAR[1],28);kP('tor 32 .070',M4(0,.95,0,0,0,0,R),GO);kP('cyl 28 1',M4(0,.88,0,0,0,0,R*.9,.1,R*.9),hdr(.2,1.5,1.9));kCyl(0,.9,0,R*.24,2.2,MAR[0],14,.7);kP('cyl 24 1.800',M4(0,3,0,0,0,0,R*.32,.6,R*.32),MAR[0]);for(let i=0;i<4;i++){const a=i/4*TAU+PI/4;kStat(cos(a)*R*.72,sin(a)*R*.72,1.1,1,.9,'#c9d1d4',PI/2-a)}},
 korallen([sd,n]){const r=rng(sd),cs=['#ff6a35','#ff3f7d','#ffc13d','#9a5cff','#ff9ab0'];for(let i=0;i<n;i++){const a=r()*TAU,q=r()*3.4,x=cos(a)*q,z=sin(a)*q,c=cs[floor(r()*5)],s=.6+r()*1.1,k=r();if(k<.4)for(let j=0;j<5;j++)kP('cyl 6 .500',M4(x,0,z,(r()-.5)*1.3,r()*6,(r()-.5)*1.3,.13*s,(1+r())*s,.13*s),c,.5);else if(k<.7){kP('sph 10 7',M4(x,.3*s,z,0,0,0,.6*s,.5*s,.6*s),c,.4)}else for(let j=0;j<3;j++)kP('cyl 9 2.600',M4(x+(r()-.5)*s,0,z+(r()-.5)*s,(r()-.5)*.5,0,(r()-.5)*.5,.22*s,(.7+r()*.8)*s,.22*s),c,.5)}},
 // Glockenhof: Gestell für fünf Glocken im Halbkreis
 glocken(){kCyl(0,0,0,9,.5,MAR[1],36);kP('tor 40 .030',M4(0,.5,0,0,0,0,8.6),GO);for(let i=0;i<5;i++){const a=-1.1+i*.55,x=sin(a)*6.4,z=-cos(a)*6.4;for(const s of[-1,1])kCyl(x+cos(a)*s*1.25,.5,z+sin(a)*s*1.25,.16,3.9,MAR[0],8);kBox(x,4.3,z,3.1,.35,.5,GO,0,-a)}kPlinth(0,3,1.6,1.1,MAR[0],.5)},
 // Labyrinth der Wächter: gedeckte Gänge
 irr(){const N=MZ.n,G=MZ.g,w=N*G,h=4.4;for(const[x,z,L,v]of MZ.w)kBox(x,0,z,v?.5:L,h,v?L:.5,'#8f9bab',1);
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=(i-N/2+.5)*G,z=(j-N/2+.5)*G;if((i+j*3)%5===2&&!(i===3&&j===3)){kP('tor 10 .200',M4(x,h+.1,z,0,0,0,1.2),GO)}else kBox(x,h,z,G,.4,G,'#7d8999',1)}
  for(const s of[-1,1]){for(let i=0;i<=N;i+=1)kBox(i*G-w/2,h+.4,s*w/2,.8,.8,.8,MAR[1],0)}kP('cyl 4 0',M4(0,h+.4,0,0,PI/4,0,G*1.2,5,G*1.2),NA,.2);kP('oct',M4(0,h+6.2,0,0,0,0,.6,1.3,.6),hdr(.4,2.8,1.1));
  kCyl(0,0,0,1.5,.6,MAR[0],16);kCyl(0,.6,0,.9,.6,GO,12);for(let i=0;i<N;i++)for(let j=0;j<N;j++)if((i*5+j*3)%7===0&&(i!==3||j!==3))kP('oct',M4((i-N/2+.5)*G,3.6,(j-N/2+.5)*G,0,0,0,.18,.3,.18),hdr(.4,2.2,1.1))},
 stall(){for(const s of[-1,1])for(let i=0;i<4;i++)kCol_(-9+i*6,s*3.4,5,.4);kBox(0,5,0,20,.5,8.4,MAR[0],1);kBox(0,5.5,0,20.6,.25,9,GO,0);kP('pri',M4(0,5.7,0,0,PI/2,0,8.6,2.2,20),TE,.1);for(let i=0;i<5;i++)kBox(-8+i*4,0,-3,.2,1.6,3,MAR[1],2)},
 thron(){kCyl(0,0,0,3,.5,MAR[0],20);kBox(0,.5,-.8,2,.9,1.6,GO,1);kBox(0,.5,-1.7,2.2,3.8,.4,GO,1);kP('oct',M4(0,4.7,-1.7,0,0,0,.45,.7,.3),PNK);for(const s of[-1,1])kBox(s*1.1,.5,-.8,.3,1.4,1.6,MAR[0],2)},
 // Palast: offene Rotunde ums Herz, darum eine Ringterrasse mit zwei Freitreppen
 palast(){for(let i=0;i<3;i++)kCyl(0,i*.45,0,17-i*1.3,.45,MAR[i%2],40);for(let i=0;i<4;i++)kRamp(sin(i*PI/2)*16.4,cos(i*PI/2)*16.4,5,5,1.35,0,MAR[1],i*PI/2);
  for(let i=0;i<16;i++){const a=(i+.5)/16*TAU;kCol_(sin(a)*12.6,cos(a)*12.6,10,.62,1.35)}
  for(let i=0;i<32;i++){const a=(i+.5)/32*TAU;kBox(sin(a)*12.6,11.35,cos(a)*12.6,2.6,1.1,1.8,MAR[0],1,a,0);kBox(sin(a)*12.6,11.7,cos(a)*12.6,2.62,.35,1.95,i%2?TE:GO,0,a,0)}
  for(let i=0;i<8;i++){const a=i/8*TAU,n=7;for(let j=0;j<n;j++){const b=j/n*1.25+.1,q=13*cos(b),y=12.4+7.5*sin(b);kP('box',M4(sin(a)*q,y,cos(a)*q,0,a,0).multiply(M4(0,0,0,-atan2(13*sin(b),7.5*cos(b)),0,0,.6,2.75,.55)),j%2?MAR[0]:GO,0)}}kP('tor 24 .120',M4(0,19.8,0,0,0,0,3.6),GO);
  kCyl(0,1.35,0,3.2,.5,GO,24);kCyl(0,1.85,0,2.2,1.2,MAR[2],20,.7);
  // Terrasse r 23…28, 4.6 hoch
  for(let i=0;i<40;i++){const a=(i+.5)/40*TAU;const g=abs(adiff(a,0))<.24||abs(adiff(a,PI))<.24||abs(adiff(a,PI/2))<.24||abs(adiff(a,-PI/2))<.24;if(g)continue;kBox(sin(a)*25.5,4.2,cos(a)*25.5,4.25,.5,5,MAR[0],1,a,0);kBox(sin(a)*28,4.7,cos(a)*28,4.5,.9,.3,GO,2,a,0);if(i%2){kCol_(sin(a)*23.6,cos(a)*23.6,4.2,.4);}}

  for(const a of[PI/4,-3*PI/4])kRamp(sin(a)*19.8,cos(a)*19.8,4,7,0,4.7,MAR[1],a)},

 hof([sd]){const r=rng(sd);for(let i=0;i<6;i++){const a=r()*TAU,q=r()*2.5;kP('cyl 10 .600',M4(cos(a)*q,0,sin(a)*q,r()<.3?1.4:0,r()*6,0,.5,1.1,.5),['#b5643c','#c98a4e','#3b6f86'][i%3]);kP('tor 10 .250',M4(cos(a)*q,1.15,sin(a)*q,0,0,0,.3),'#b5643c')}},
 stele(){kBox(0,0,0,7.2,.9,.5,MAR[1],1);kBox(0,.9,0,6.8,4.5,.45,MAR[0],1);kBox(0,5.35,0,7.4,.35,.8,GO,0);for(const s of[-1,1])kCol_(s*3.7,0,5.6,.3)},
 muschel([s,c]){kP('shl',M4(0,s*.25,0,PI,0,0,s,s*.8,s),c||'#e9b9c6',.2)}
};
// Irrgarten: 7×7 Felder, überall gleich ausgelost
const MZ=(()=>{const n=7,g=4.3,r=rng(909),op=new Set(),vis=new Set(['3,0']),st=[[3,0]],K=(a,b)=>[a.join(),b.join()].sort().join('|');while(st.length){const c=st.at(-1),o=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[c[0]+a,c[1]+b]).filter(q=>q[0]>=0&&q[1]>=0&&q[0]<n&&q[1]<n&&!vis.has(q.join()));if(!o.length){st.pop();continue}const q=o[floor(r()*o.length)];vis.add(q.join());op.add(K(c,q));st.push(q)}
  for(let i=0;i<12;i++){const a=[floor(r()*6),floor(r()*6)],b=r()<.5?[a[0]+1,a[1]]:[a[0],a[1]+1];op.add(K(a,b))}
  const w=[],o=n*g/2;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=i*g-o,z=j*g-o;if(i<n-1&&!op.has(K([i,j],[i+1,j])))w.push([x+g,z+g/2,g+.5,1]);if(j<n-1&&!op.has(K([i,j],[i,j+1])))w.push([x+g/2,z+g,g+.5,0])}
  for(let i=0;i<n;i++){for(const s of[-1,1]){if(i!==3)w.push([i*g-o+g/2,s*o,g+.5,0]);w.push([s*o,i*g-o+g/2,g+.5,1])}}
  const nb=(a)=>[[1,0],[-1,0],[0,1],[0,-1]].map(([x,y])=>[a[0]+x,a[1]+y]).filter(q=>q[0]>=0&&q[1]>=0&&q[0]<n&&q[1]<n&&op.has(K(a,q)));return{n,g,w,nb}})();

// ───────── Stadtplan ─────────
const APL=[];function put(f,x,z,yaw=0,a=[],y=null){const p={f,x,z,w:yaw,a,y:y===null?HA(x,z)-.05:y};APL.push(p);kFrame(x,p.y,z,yaw);kS=null;BLD[f](a);return p}
const polar=(f,r,a,arg,face=1,y)=>{const[x,z]=aP(r,a);return put(f,x,z,face?atan2(AX-x,AZ-z):atan2(x-AX,z-AZ),arg,y)};
const TH={gate:PI/2,ross:0,glock:PI,garten:-PI/4,irr:-3*PI/4,wohn:PI/4,markt:3*PI/4,krak:-PI/2},BELLP=aP(80,PI),MZP=aP(81,-3*PI/4),MZW=PI/4,STALLP=aP(80,0),GARP=aP(80,-PI/4),FOUNT=aP(80,PI/2),PLN=[];
{
  const r=rng(4242),ax=(a,w)=>{for(const k of[0,PI/2,PI,-PI/2])if(abs(adiff(a,k))<w)return true;return false};
  put('palast',AX,AZ,0,[],ACR-.02);put('thron',AX,AZ-25.5,0,[],ACR+4.7);
  for(let i=0;i<LN4;i++){const[x,z]=aP(LR4,(i+.5)/LN4*TAU);put('laterne',x,z,0,[],ACR)}
  for(const[R,N]of[[LR1,LN1],[LR2,LN2],[LR3,LN3]])for(let i=0;i<N;i++){const[x,z]=aP(R,(i+.5)/N*TAU);put('laterne',x,z)}
  for(let k=0;k<4;k++){const a=k*PI/2;polar('bruecke',56.5,a,[16,8],1,ABY+2);polar('bruecke',103.5,a,[15,8],1,ABY+.15)}
  // Tor und Prunkstrasse im Norden
  for(let i=12;i<18;i++)for(const s of[-1,1]){const z=(i+.5)*9;put('licht',AX+s*8.5,AZ+z,0,[],HA(AX+s*8.5,AZ+z))}
  for(const s of[-1,1]){put('koloss',AX+s*15,AZ+134,0,[13,1,5]);for(let i=0;i<3;i++)put("koloss",AX+s*12.5,AZ+121.5-i*5,-s*PI/2,[2.8,0,1.6])}
  put('bogen',AX,AZ+128,0,[17,15,4,0]);
  for(const s of[-1,1])for(let i=0;i<4;i++){const z=AZ+90-i*6;put('obelisk',AX+s*8,z+0,0,[6])}
  put('brunnen',...FOUNT,0,[6]);
  // Besondere Orte
  put('glocken',...BELLP,PI/2);put('irr',...MZP,MZW);put('stall',...STALLP,PI/2);
  const frei=[[...BELLP,13],[...MZP,23],[...STALLP,14],[...GARP,17],[...FOUNT,10],[AX,AZ+130,26],[...KPIT,30]],ok=(x,z,q)=>frei.every(([a,b,R])=>hypot(x-a,z-b)>R+q)&&min(abs(x-AX),abs(z-AZ))>5+q;
  // Sockel für Versteinerte vor dem Labyrinth
  for(let i=0;i<6;i++){const[x,z]=aP(64.7,-3*PI/4+(i-2.5)*.085);const y=HA(x,z);PLN.push([x,y+1.2,z,atan2(AX-x,AZ-z)]);kFrame(x,y,z,0);APL.push({f:'sockel',x,z,w:0,a:[],y});kPlinth(0,0,1.5,1.2)}
  BLD.sockel=()=>kPlinth(0,0,1.5,1.2);
  // Tempel an den Achsen
  for(const[R,a,arg]of[[80,PI/2+.27,[11,16,6.5,3,5]],[80,PI/2-.27,[11,16,6.5,3,5]],[80,-PI/2+.3,[12,14,7,4,4]],[80,-PI/2-.3,[12,14,7,4,4]]]){polar('tempel',R,a,arg);frei.push([...aP(R,a),10])}
  // Türme und Aquädukt am Aussenring
  for(let i=0;i<12;i++){const a=(i+.5)/12*TAU;const[x,z]=aP(127,a);if(hypot(x-KPIT[0],z-KPIT[1])<30||abs(adiff(a,PI/2))<.2)continue;polar('turm',127,a,[3+r()*1.2,15+r()*14|0,i]);frei.push([x,z,6])}
  for(let i=0;i<72;i++){const a=(i+.5)/72*TAU,[x,z]=aP(119.8,a);if(ax(a,.13)||hypot(x-KPIT[0],z-KPIT[1])<20||(i>=9&&i<14)||i===52||i===53)continue;put('aquad',x,z,atan2(AX-x,AZ-z),[119.8*TAU/72,9+(HA(x,z)<ABY-1?1:0)],ABY-.1)}
  // Wohnhäuser: drei Ringe, Grösse und Dach ausgelost
  for(const[R,N,sp]of[[73.500,34,1],[86.500,42,-1],[128.500,46,1],[112.500,0,1]])for(let i=0;i<N;i++){const a=(i+.5)/N*TAU+(r()-.5)*.03,w=6+r()*3.2,d=6+r()*3,[x,z]=aP(R+(r()-.5)*2,a),u=r();if(!ok(x,z,max(w,d)*.6)||u<.06){if(u<.06&&ok(x,z,4))put('ruine',x,z,r()*6,[i+R]);continue}
    const st=u<.4?1:u<.82?2:3;put('haus',x,z,sp>0?atan2(AX-x,AZ-z):atan2(x-AX,z-AZ),[w,d,3.7,st,floor(r()*3),floor(r()*16),i*7+R|0]);frei.push([x,z,max(w,d)*.52]);if(r()<.5){const[hx,hz]=aP(R+sp*-6.2,a+.05);if(ok(hx,hz,1.5))put('hof',hx,hz,0,[i])}}
  for(let i=0;i<46;i++){const a=r()*TAU,R=[66,79,94,111,126,140][floor(r()*6)]+r()*3,[x,z]=aP(R,a);if(ok(x,z,2.5))put('ruine',x,z,r()*6,[i+99])}
  for(let i=0;i<130;i++){const a=r()*TAU,R=[46,52,60,79,99,107,125,142,150][floor(r()*9)]+r()*4,[x,z]=aP(R,a);if(R<130?min(abs(x-AX),abs(z-AZ))>6:abs(x-AX)>14||z<AZ)put('korallen',x,z,0,[i+300,4+floor(r()*5)])}
  for(let i=0;i<26;i++){const[x,z]=[GARP[0]+(r()-.5)*26,GARP[1]+(r()-.5)*26];put('korallen',x,z,0,[i+600,7])}
  for(let i=0;i<9;i++){const a=i/9*TAU;put('obelisk',KPIT[0]+cos(a)*25,KPIT[1]+sin(a)*25,-a+PI/2,[3+i%3*2])}
  // Statuen
  for(let i=0;i<20;i++){const a=(i+.5)/20*TAU;if(ax(a,.1))continue;const[x,z]=aP(47.5,a);put('koloss',x,z,atan2(x-AX,z-AZ),[2.6,i%2,1.6])}
}
// Vasen, Muscheln: Standorte
const VAS=[],CLAM=[];{const r=rng(77);for(let i=0;i<4000&&VAS.length<110;i++){const a=r()*TAU,R=64+r()*68,[x,z]=aP(R,a);if(HA(x,z)<ABY-1||aIn(x,HA(x,z)+.5,z,.5)||hypot(x-BELLP[0],z-BELLP[1])<11||abs(x-AX)<3)continue;VAS.push({x,z,y:max(HA(x,z),aFloor(x,z,HA(x,z)+.5)),t:0})}
  for(let i=0;i<14;i++){let x,z,k=0;do{const a=r()*TAU,q=i<8?4+r()*11:0;if(i<8){x=GARP[0]+cos(a)*q;z=GARP[1]+sin(a)*q}else{[x,z]=aP([105,57][i%2],r()*TAU)}}while(++k<60&&(CLAM.some(c=>hypot(c.x-x,c.z-z)<4)||aIn(x,HA(x,z)+.6,z,1.6)));CLAM.push({x,z,y:HA(x,z),t:0,p:i*1.7,s:1.25+r()*.5,w:r()*6})}}

// ───────── Laden in Stücken: 40-m-Kacheln, gebaut in Scheiben von wenigen Millisekunden ─────────
const CHS=40,CHN=10,CH=[];for(let j=0;j<CHN;j++)for(let i=0;i<CHN;i++)CH.push({i,j,x:AGX+(i+.5)*CHS,z:AGZ+(j+.5)*CHS,pl:[],o:null,st:0});
const chSort=()=>{for(const p of APL){const c=CH[clamp(floor((p.z-AGZ)/CHS),0,CHN-1)*CHN+clamp(floor((p.x-AGX)/CHS),0,CHN-1)];c.pl.push(p)}};
const chD=(c,x,z)=>hypot(max(0,abs(x-c.x)-CHS/2),max(0,abs(z-c.z)-CHS/2)),loadR=()=>[88,108,128][Q];
let chB=null,chLoaded=0;
function* chBuild(c){
  const g=new T.Group(),n=CHS/AGS,P=[],N=[];const v=(i,j)=>{const x=AGX+i*AGS,z=AGZ+j*AGS;P.push(x,HGA[j*(AN+1)+i],z);const a=(HGA[j*(AN+1)+max(0,i-1)]-HGA[j*(AN+1)+min(AN,i+1)])/(2*AGS),b=(HGA[max(0,j-1)*(AN+1)+i]-HGA[min(AN,j+1)*(AN+1)+i])/(2*AGS),l=1/hypot(a,1,b);N.push(a*l,l,b*l)};
  for(let j=c.j*n;j<(c.j+1)*n;j++)for(let i=c.i*n;i<(c.i+1)*n;i++){if(AGZ+j*AGS>=-165)continue;v(i,j);v(i,j+1);v(i+1,j);v(i+1,j);v(i,j+1);v(i+1,j+1)}
  if(P.length){const t=new T.BufferGeometry();t.setAttribute('position',new T.Float32BufferAttribute(P,3));t.setAttribute('normal',new T.Float32BufferAttribute(N,3));const m=new T.Mesh(t,ATF);m.receiveShadow=true;g.add(m)}
  yield;let s=kS=sink(),k=0;
  for(const p of c.pl){kS=s;kFrame(p.x,p.y,p.z,p.w);BLD[p.f](p.a);kS=null;if(++k%2===0)yield}
  if(s.n){const t=new T.BufferGeometry();for(const[a,b]of[['position','P'],['normal','N'],['color','C']])t.setAttribute(a,new T.BufferAttribute(s[b].slice(0,s.n*3),3));const m=mesh(t,ATM);g.add(m)}
  yield; // Seegras
  {const r=rng(c.i*91+c.j*17+3),L=[],q=Q?70:36;for(let i=0;i<q;i++){const x=c.x+(r()-.5)*CHS,z=c.z+(r()-.5)*CHS,h=H(x,z),d=atR(x,z);if(z>-168||d<44||d>172||aIn(x,h+.5,z,.6)||min(abs(x-AX),abs(z-AZ))<5.5&&d<134||hypot(x-BELLP[0],z-BELLP[1])<10)continue;L.push([x,h,z,r()*6,1.3+r()*(d>96&&d<111||d>50&&d<64?6:3.4),floor(r()*4)])}
   if(L.length){const m=new T.InstancedMesh(KELP.kg,KELP.KM_,L.length);L.forEach(([x,y,z,a,s,k],i)=>{D.position.set(x,y-.1,z);D.rotation.set(0,a,0);D.scale.set(1.5,s,1.5);D.updateMatrix();m.setMatrixAt(i,D.matrix);m.setColorAt(i,KELP.kc[k])});m.computeBoundingSphere();m.userData.keep=1;g.add(m)}}
  c.o=g;c.st=2;ATG.add(g);chLoaded++;
}
function chFree(c){c.o.removeFromParent();c.o.traverse(m=>{if(m.isInstancedMesh)m.dispose();else if(m.isMesh)m.geometry.dispose()});c.o=null;c.st=0;chLoaded--}
function stream(x,z,ms){
  const R=loadR();for(const c of CH){const d=chD(c,x,z);if(c.st===2){if(d>R+34)chFree(c);else c.o.visible=d<R+8}}
  const t0=performance.now();do{if(!chB){let b=null,bd=R;for(const c of CH)if(!c.st){const d=chD(c,x,z)+hypot(x-c.x,z-c.z)*.01;if(d<bd){bd=d;b=c}}if(!b)return true;b.st=1;chB=chBuild(b)}if(chB.next().done)chB=null}while(performance.now()-t0<ms);return false}
