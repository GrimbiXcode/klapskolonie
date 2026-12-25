// ═════════ Strand «Bad Klaps»: Boden, Wellen, Bauten, Requisiten, Leute ═════════
const STG=new T.Group(),STF=new T.Group();scene.add(STG,STF);
const sS=(o,g=STF)=>{g.add(o);return o},setz=(g,x,z,w=0,y=null,s=1,m=FAB)=>{const o=mesh(g,m);o.position.set(x,y===null?HS(x,z):y,z);o.rotation.y=w;o.scale.setScalar(s);return sS(o)};
{ // Sand, Dünen, Fels
  const g=new T.PlaneGeometry(LNX*LGS,LNZ*LGS,LNX,LNZ);g.rotateX(-PI/2);g.translate(LX0+LNX*LGS/2,0,LZ0+LNZ*LGS/2);const p=g.attributes.position,C=new Float32Array(p.count*3);
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=HLG[i];p.setY(i,h);let o=0;for(let k=0;k<6;k++){let m=0;for(const d of[3,8])m=max(m,(HS(x+cos(k*PI/3)*d,z+sin(k*PI/3)*d)-h)/d);o+=m/sqrt(1+m*m)}
    C[i*3]=1-o/6*.7;C[i*3+1]=sst(300,312,z)*sst(5.5,9,abs(x-STR))*(1-sst(142,150,abs(x)))+sst(2,5,h)*sst(150,142,abs(x))*sst(262,268,z)*.0;C[i*3+2]=sst(139,150,abs(x)+3*sin(z*.17))*sst(x>0?222:210,x>0?236:228,z)}
  g.setAttribute('color',new T.BufferAttribute(C,3));g.computeVertexNormals();
  const m=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.92}),'strand',{
   pars:`float sH(vec2 p,float w){return fbm(p*.7)*.35+.05*sin(p.x*1.1+p.y*4.6+fbm(p*.35)*8.)*w+vn(p*9.)*.02;}`,
   color:`float ao_=vColor.r,gr_=vColor.g,ro_=vColor.b,y_=vWP.y,dv_=length(vViewPosition),sl_=1.-vWN.y;
    float n1_=fbm(vWP.xz*.09),n2_=fbm(vWP.xz*.8);vec3 sa_=mix(vec3(.93,.74,.47),vec3(.86,.61,.36),n1_)*(.88+.2*n2_);
    if(dv_<30.)sa_*=.90+.2*h21(floor(vWP.xz*38.))*smoothstep(30.,6.,dv_)+.0;
    float ta_=smoothstep(.09,.0,abs(y_-.95-.35*sin(vWP.x*.05+fbm(vWP.xz*.07)*5.)))*smoothstep(.42,.62,fbm(vWP.xz*1.7));sa_=mix(sa_,vec3(.26,.20,.10),ta_*.75); // Tang am Spülsaum
    float we_=smoothstep(.62,.12,y_+.16*sin(t*.55+vWP.x*.06)+n2_*.2);sa_*=mix(vec3(1.),vec3(.62,.57,.55),we_);
    float un_=smoothstep(.0,-1.6,y_);vec3 be_=mix(vec3(.80,.74,.52),vec3(.22,.42,.44),smoothstep(-1.5,-13.,y_))*(.82+.36*n2_)*(.93+.09*sin(vWP.z*3.2+fbm(vWP.xz*.5)*6.));sa_=mix(sa_,be_,un_);
    vec3 gc_=mix(vec3(.33,.40,.14),vec3(.60,.55,.24),fbm(vWP.xz*.45+9.))*(.7+.6*n2_);sa_=mix(sa_,gc_,gr_*smoothstep(.30,.56,fbm(vWP.xz*.22)+.12*gr_));
    float rk_=max(ro_*smoothstep(.10,.24,sl_+n2_*.08),smoothstep(.34,.5,sl_)*step(0.,y_));float st_=fbm(vec2(vWP.y*.8+fbm(vWP.xz*.12)*3.,dot(vWP.xz,vec2(.6,.8))*.12));
    vec3 rc_=mix(vec3(.34,.24,.19),vec3(.72,.54,.40),st_)*(.62+.72*fbm(vWP.xz*.7+vWP.y*.6));rc_=mix(rc_,vec3(.16,.17,.14),smoothstep(1.6,.2,y_)*step(-1.,y_));sa_=mix(sa_,rc_,rk_);
    diffuseColor.rgb=sa_*mix(vec3(.60,.58,.70),vec3(1.),ao_);`,
   rough:`roughnessFactor=mix(.95,.22,we_*(1.-un_));`,
   normal:`{float fd=smoothstep(38.,4.,dv_)*(1.-un_*.5);vec3 wn=normalize(vWN);if(fd>0.){float e=.06,w=(1.-we_)*(1.-gr_);float a=sH(vWP.xz,w),b=sH(vWP.xz+vec2(e,0.),w),c=sH(vWP.xz+vec2(0.,e),w);wn+=vec3(a-b,0.,a-c)/e*.42*fd*(1.-.6*we_);}
     if(rk_>.02)wn+=(vec3(vn(vWP.yz*1.7),vn(vWP.xz*1.7),vn(vWP.xy*1.7))-.5)*1.1*rk_;normal=normalize((viewMatrix*vec4(normalize(wn),0.)).xyz);}`,
   emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(.13,.10,.08);`+CAUS});
  const o=new T.Mesh(g,m);o.receiveShadow=true;o.castShadow=true;STG.add(o);
}
{ // Promenade: Pflaster in Wellen
  const g=new T.PlaneGeometry(276,PRB*2,1,1);g.rotateX(-PI/2);const o=new T.Mesh(g,patch(new T.MeshStandardMaterial({color:'#fff',roughness:.75}),'prom',{color:`{vec2 p=vWP.xz;float w=p.y*1.05+sin(p.x*.72)*.95;float s=smoothstep(-.12,.12,sin(w*2.05));vec3 a=mix(vec3(.30,.27,.33),vec3(.93,.86,.76),s);vec2 c=fract(p*3.2+vec2(0.,step(.5,fract(p.x*1.6))*.5));float f=smoothstep(.0,.07,min(min(c.x,1.-c.x),min(c.y,1.-c.y)));float d=smoothstep(26.,8.,length(vViewPosition));a*=mix(1.,.74+.26*f,d)*(.88+.22*fbm(p*.7));diffuseColor.rgb=a;}`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*(vec3(.09,.07,.06)+lampL(vWP,vWN));`}));
  o.position.set(0,PRY+.012,PRZ);o.receiveShadow=true;STG.add(o);
}
// ── Brandungswellen ──
const WVM=[0,1].map(()=>{const nx=118,ns=26,P_=[],I_=[];for(let j=0;j<=ns;j++)for(let i=0;i<=nx;i++)P_.push(-146+i*2.48,-11+16*(j/ns),0);for(let j=0;j<ns;j++)for(let i=0;i<nx;i++){const k=j*(nx+1)+i;I_.push(k,k+nx+1,k+1,k+1,k+nx+1,k+nx+2)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P_,3));g.setIndex(I_);
  const u={t:U.t,a:{value:0},n:{value:0},k0:{value:0},x0:{value:0},cp:{value:cam.position},ff:watU.ff,q:U.q};
  const m=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,uniforms:u,vertexShader:`varying vec3 w,nn;varying vec4 v;uniform float a,n,k0,x0;
   float E(){return smoothstep(0.,3.4,a)*smoothstep(${WVD.toFixed(2)},${(WVD-2.4).toFixed(2)},a);}
   float Hh(float x){return E()*(.3+.7*smoothstep(22.,48.,x)*smoothstep(146.,130.,x))*k0*(.82+.18*sin(x*.07+n));}
   float F(float s){return s>0.?exp(-s*s/2.1025):exp(-s*s/19.36);}
   void main(){float x=position.x,s=position.y,h=Hh(x),d=abs(x-x0)-max(0.,(a-4.2)*4.6),f=F(s);float li=smoothstep(7.,0.,d)*step(.0,d)*step(4.2,a);float br=smoothstep(.6,-1.2,d)*step(4.2,a);
    float y=h*f*(1.-.38*br);float lean=(li*1.5+.35)*h*pow(f,3.)*.62;vec3 p=vec3(x,y-.05-.10*smoothstep(3.,5.,abs(s+3.)-3.),${WVZ.toFixed(1)}+a*${WVC.toFixed(2)}+s+lean);
    float e=.15;float dy=(h*F(s+e)-h*F(s-e))/(2.*e);nn=normalize(vec3(0.,1.,-dy));w=p;v=vec4(h,f,br,li);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
   fragmentShader:`varying vec3 w,nn;varying vec4 v;uniform float t,a,q;uniform vec3 cp;uniform vec2 ff;${SKYG}${NOI}
   void main(){vec3 V=cp-w;float D=length(V);V/=D;float y=w.y+.05;vec2 r=vec2(vn(w.xz*1.3+t*.4),vn(w.zx*1.7-t*.5))-.5;vec3 N=normalize(nn+vec3(r.x,0.,r.y)*.5);if(!gl_FrontFacing)N=N;
    float F=.03+.8*pow(1.-max(abs(dot(N,V)),0.),4.);vec3 R=reflect(-V,N);R.y=abs(R.y);vec3 sk=skyBase(R)+skyGlow(R);
    vec3 b=mix(vec3(.02,.30,.38),vec3(.10,.78,.70),smoothstep(.1,1.9,y));b+=vec3(.35,.45,.25)*pow(max(dot(-V,${v3s(SUND)}),0.),3.)*smoothstep(.3,1.6,y);
    vec3 c=mix(b,sk,F);c+=vec3(1.,.55,.25)*pow(max(dot(R,${v3s(SUNV)}),0.),90.)*3.;
    float n1=fbm(vec2(w.x*.9,w.z*1.4-t*2.4)),n2=fbm(vec2(w.x*2.6+t*.3,w.y*3.-t*3.));
    float fo=v.z*smoothstep(.25,.55,n1+v.y*.45)+v.w*smoothstep(.72,.95,v.y+n2*.18)+smoothstep(.93,1.,v.y+n1*.05)*smoothstep(.5,1.2,v.x)*.7;fo+=smoothstep(9.8,13.,a)*smoothstep(.35,.6,n1)*v.y;fo=clamp(fo,0.,1.);
    c=mix(c,vec3(.96,.93,.94)*(.72+.4*n2),fo);float al=smoothstep(.02,.32,y)*mix(.82,.98,fo);
    vec3 fv=-V;vec3 fc=skyBase(normalize(vec3(fv.x,.012,fv.z)))+skyGlow(fv)*.32;c=mix(c,fc,smoothstep(ff.x,ff.y,D)*.96);gl_FragColor=vec4(c,al);}`});
  const o=only1(new T.Mesh(g,m));o.frustumCulled=false;o.renderOrder=3;STF.add(o);return{o,u}});
function wellenTick(){const t=ck(),n0=floor(t/WVT);WVM.forEach((w,i)=>{const n=n0-i,a=t-n*WVT;w.o.visible=a<WVD&&cam.position.y>-.2;w.u.a.value=a;w.u.n.value=(n*2.1)%TAU;w.u.k0.value=1.35+.85*wRnd(n);w.u.x0.value=wvB(n)})}

// ── Palmen, Strandhafer, Schirme ──
const PALMG=(()=>{const g=[[LIMB([[0,-.5,0],[.18,1.6,0],[.55,3.4,.05],[1.15,5.1,.1]],[.30,.21,.17,.15],12),p=>mixc('#8a6238','#5b3c20',.5+.5*sin(p.y*17))]],P_=[],N_=[];
  for(let i=0;i<11;i++){const w=i/11*TAU+(i%2)*.2,L=2.5+.5*sin(i*3),dr=.9+.5*(i%3),c=cos(w),s=sin(w),pt=(t,u)=>{const r=L*t*(1-.12*t),y=5.15+.75*sin(t*2.2)-dr*2.1*t*t-abs(u)*.55;return[1.15+c*r-s*u,y,.1+s*r+c*u]},n=16;
    for(let k=0;k<n;k++){const t0=k/n,t1=(k+1.0)/n,W=(.10+.62*sin(PI*min(1,t0*.92+.08))**.8);for(const q of[-1,1]){const A=pt(t0,0),B=pt(t1,0),C=pt(min(1.08,t1+.08),q*W),E=pt(t0+.035,q*W*.55);for(const f of[[A,B,C],[A,C,E],[C,B,A],[E,C,A]]){for(const v of f)P_.push(...v);for(let m=0;m<3;m++)N_.push(0,1,.15*q)}}}}
  const f=new T.BufferGeometry();f.setAttribute('position',new T.Float32BufferAttribute(P_,3));f.setAttribute('normal',new T.Float32BufferAttribute(N_,3));g.push([f,p=>mixc('#2f8f3e','#a7c34a',hypot(p.x-1.15,p.z)*.3+.1*sin(p.x*9))]);for(let i=0;i<4;i++)g.push([SPH,'#6b4526',M4(1.15+cos(i*1.6)*.2,4.86,.1+sin(i*1.6)*.2,0,0,0,.15)]);return merge(g)})();
const PALM=[[-134,271],[-118,270],[-88,292],[-52,293],[-4,293],[8,292],[54,293],[84,292],[100,291],[134,290],[-140,262],[-136,249],[128,268],[139,258],[-108,292],[30,268],[-30,254]].map(([x,z],i)=>({x,z,s:.85+.3*wRnd(i+7),w:wRnd(i)*TAU}));
const PALMM=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.7}),'palme',{vert:`{float b=max(0.,position.y-1.)*.02;transformed.x+=sin(t*.8+instanceMatrix[3].x)*b*b*6.;transformed.y+=sin(t*1.7+position.x*2.+instanceMatrix[3].z)*.05*smoothstep(4.6,5.2,position.y)*length(position.xz-vec2(1.15,.1));}`,color:`float nd_=length(vViewPosition);if(nd_<6.&&h21(floor(gl_FragCoord.xy))>smoothstep(3.2,6.,nd_))discard;`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*(vec3(.12)+lampL(vWP,vWN));`});
const inst=(g,L,m=FAB,f)=>{const o=new T.InstancedMesh(g,m,L.length);o.castShadow=o.receiveShadow=true;o.frustumCulled=false;L.forEach((q,i)=>{D.position.set(q.x,q.y??HS(q.x,q.z),q.z);D.rotation.set(q.rx||0,q.w||0,q.rz||0);D.scale.setScalar(q.s||1);D.updateMatrix();o.setMatrixAt(i,D.matrix);if(q.c)o.setColorAt(i,col(q.c))});D.rotation.set(0,0,0);D.scale.setScalar(1);STF.add(o);return o};
inst(PALMG,PALM,PALMM);for(const p of PALM)addS({t:1,x:p.x,z:p.z,r:.3,y0:HS(p.x,p.z)-1,y1:HS(p.x,p.z)+4.6,th:1});
{const r=rng(77),L=[];for(let i=0;i<420;i++){const x=(r()-.5)*284,z=303+r()*36;if(abs(x-STR)<8)continue;L.push({x,z,y:HS(x,z)-.05,w:r()*6,s:.7+r()*.9,c:['#b9b04e','#8fa545','#d6c26a'][i%3]})}
 const g=merge(Array.from({length:9},(_,i)=>{const a=i*2.4;return[new T.ConeGeometry(.045,1.25,4).translate(0,.6,0),p=>new T.Color().setScalar(.45+p.y*.55),M4(cos(a)*.16,0,sin(a)*.16,.35*sin(a),0,-.35*cos(a))]}));
 inst(g,L,patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.8}),'hafer',{vert:`{float b=position.y*position.y*.12;transformed.x+=sin(t*1.6+instanceMatrix[3].x*.4)*b;transformed.z+=cos(t*1.2+instanceMatrix[3].z*.4)*b;}`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*.14;`})).castShadow=false}
const SCHG=['#e8364f','#1f8fd6','#ffb81c'].map(c=>merge([[cyl(.035,.035,2.7,8),'#f4f1e8',M4(0,1.25,0)],[(()=>{const g=new T.ConeGeometry(1.55,.62,16,3,true);const p=g.attributes.position;for(let i=0;i<p.count;i++){const a=atan2(p.getZ(i),p.getX(i)),r=hypot(p.getX(i),p.getZ(i));p.setY(i,p.getY(i)+.10*sin(r*2)-(r>1.4?.05*abs(cos(a*4)):0))}g.computeVertexNormals();return g})(),p=>floor((atan2(p.z,p.x)/TAU+1)*8+.001)%2?c:'#fff7ea',M4(0,2.45,0)],[(()=>{const g=new T.ConeGeometry(1.54,.62,16,1,true);g.index.array.reverse();const n=g.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,-n.getX(i),-n.getY(i),-n.getZ(i));return g})(),mixc(c,'#fff',.55),M4(0,2.43,0)],[SPH,c,M4(0,2.79,0,0,0,0,.07)]]));
// ── Badetücher und Liegeplätze ──
const TUC=[['#e8364f','#fff'],['#1f8fd6','#ffe27a'],['#ffb81c','#d8322f'],['#22a86b','#f4fff0'],['#a045e0','#ffc7ee'],['#12b5b0','#fff']],TUG=TUC.map(([a,b],i)=>{const g=new T.BoxGeometry(1.05,.035,2.15,6,1,14),p=g.attributes.position;for(let k=0;k<p.count;k++)p.setY(k,p.getY(k)+.025*sin(p.getZ(k)*4+p.getX(k)*3+i)+.02*sin(p.getX(k)*7));g.computeVertexNormals();const o=merge([[g,q=>i%3===1?(floor((q.x+2)*5)%2?a:b):i%3===2?(hypot(q.x,q.z*.6)<.36?b:a):floor((q.z+3)*3.7)%2?a:b]]);SHARED.add(o);return o});
const LIEG=[];{const r=rng(31);for(let i=0;i<18;i++){const c=i%6,q=i/6|0,x=-44+c*15.5+(r()-.5)*4+(q%2)*5,z=247+q*7.4+(r()-.5)*2;if(hypot(x-TURM[0],z-TURM[1])<6.5||VERB.some(v=>hypot(v[0]-x,v[1]-z)<2.5)){LIEG.push({x:x+7,z:z+2.6,w:PI+(r()-.5)*.7});continue}LIEG.push({x,z,w:PI+(r()-.5)*.7})}}
const TUX=LIEG.map((l,i)=>{const o=setz(TUG[i%6],l.x,l.z,l.w,HS(l.x,l.z)+.05);{const[a,b]=grad(l.x,l.z);o.rotation.set(-b,l.w,a,'YXZ')}return{i,x:l.x,z:l.z,w:l.w,c:i%6,o,t:0,by:null}});
const SCHI=LIEG.filter((_,i)=>i%2===0).map((l,i)=>({x:l.x+cos(l.w)*1.15,z:l.z-sin(l.w)*1.15,k:i%3,w:i}));const SCHM=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.7}),'schirm',{color:`float nd_=length(vViewPosition);if(nd_<6.&&h21(floor(gl_FragCoord.xy))>smoothstep(3.2,6.,nd_))discard;`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*(vec3(.12)+lampL(vWP,vWN));`});for(let k=0;k<3;k++)inst(SCHG[k],SCHI.filter(s=>s.k===k).map(s=>({...s,rz:.09})),SCHM);
const SCHAT=[...SCHI.map(s=>[s.x,s.z,1.7]),[PASQ[0],PASQ[1]-1,2.6],[TURM[0],TURM[1],3],[SURF[0],SURF[1],4.6],[GELA[0],GELA[1]-5,4],[ROLB[0],ROLB[1]-5,4],...PALM.map(p=>[p.x+1,p.z,2.1])];
// ── Feste Bauten ──
bau(()=>{ // Promenade: Grundplatte, Kante, Laternen, Bänke, Kübel
  kFrame(0,0,PRZ,0);kBox(0,PRY-1.2,0,276,1.2,PRB*2,'#cdbfae',1);for(const s of[-1,1])kBox(0,PRY-.4,s*(PRB+.12),276.4,.44,.3,'#e9dfce',0);
  for(let i=-6;i<=6;i++){const x=i*21+4;kCyl(x,PRY,-5.3,.18,.3,'#2f7f86',12,1,0);kCyl(x,PRY+.3,-5.3,.07,3.5,'#2f7f86',10,.8,2);kP('tor 20 .16',M4(x,PRY+3.9,-5.3,PI/2,0,0,.28),'#2f7f86');for(const s of[-1,1])kP('sph 14 10',M4(x+s*.42,PRY+3.72,-5.3,0,0,0,.2),hdr(3.2,2.4,1.5));kBox(x,PRY+3.9,-5.3,.84,.06,.06,'#2f7f86',0)}
  for(let i=-6;i<=5;i++){const x=i*21+13;for(let k=0;k<4;k++)kBox(x,PRY+.46,5.0+k*.14,2.2,.05,.11,'#d98f4e',0);for(let k=0;k<3;k++)kBox(x,PRY+.66+k*.17,5.55,2.2,.12,.05,'#d98f4e',0);for(const s of[-.9,.9])kBox(x+s,PRY,5.25,.08,.95,.6,'#2f7f86',0);if(!kS)kSol({t:0,x,z:PRZ+5.25,hx:1.1,hz:.34,y0:PRY,y1:PRY+.52,c:1,s:0,th:1})}
},FAB,STF);
const KICKR=[[-48,-2.4,1],[-44.2,-2.4,-1],[40,2.2,1],[-104,1,1],[-100.2,1,-1],[104,-2,-1]]; // Rampen auf der Promenade: x, z, Richtung
bau(()=>{for(const[x,z,s]of KICKR){kFrame(x,PRY,PRZ+z,s*PI/2);if(!kS)kSol({t:2,x,z:PRZ+z,hx:1.7,hz:1.5,y0:PRY-.5,y1:PRY+1.05,ya:PRY,yb:PRY+1.05,c:cos(s*PI/2),s:sin(s*PI/2)});else{const g=new T.Shape([[ -1.5,0],[1.5,0],[1.5,1.05]].map(p=>new T.Vector2(...p)));const m=mesh(merge([[new T.ExtrudeGeometry(g,{depth:3.4,bevelEnabled:false}).translate(0,0,-1.7).rotateY(-PI/2),p=>abs(p.x)>1.4||p.z>1.3?'#ffb81c':'#e8364f']]),SHINY);m.position.set(x,PRY+.01,PRZ+z);m.rotation.y=s*PI/2;STF.add(m)}}},FAB,STF);
const WEI='#fbf3e4',TUR='#19b3b0',KOR='#ff7f66',SON='#ffd05c';
bau(()=>{ // Wachturm
  const[x,z]=TURM,y=HS(x,z);kFrame(x,y,z,0);for(const a of[-1,1])for(const b of[-1,1])kBox(a*1.5,-1,b*1.5,.22,3.6,.22,WEI,2);for(const s of[-1,1])kP('box',M4(s*1.5,.2,-1.5,0,0,0,.1,.1,3).multiply(M4(0,0,.5)),WEI);
  kBox(0,2.5,0,4,.2,4,'#e9b67a',1);kBox(0,2.7,.55,2.7,2.1,2.2,ROT,1);kBox(0,3.5,-.58,2,.9,.1,'#bfe8ff',0);kBox(0,4.8,.4,3.6,.16,3.6,WEI,0);kP('pri',M4(0,4.96,.4,0,PI/2,0,3.6,.8,3.6),ROT);for(const s of[-1,1])kBox(s*1.95,3.3,0,.08,.08,4,WEI,0);for(const s of[-1,1])for(const b of[-1.9,0,1.9])kBox(s*1.95,2.7,b,.08,.65,.08,WEI,0);
  kRamp(0,4.9,1.5,5.8,2.7,0,'#e9b67a',0);kCyl(1.7,2.7,-1.7,.05,5.2,'#dfe5f0',8,1,0);kP('tor 22 .28',M4(-1.6,3.2,-2.05,PI/2,0,0,.42),'#ff7a1a')},FAB,STF);
bau(()=>{ // Bootssteg
  const[x,z]=STEG;kFrame(x,0,z,0);for(let i=0;i<34;i++)kBox(0,.62,i*.98,3.2,.12,.86,i%3?'#b98552':'#a87444',0);if(!kS)kSol({t:0,x,z:z+16.2,hx:1.6,hz:16.7,y0:.45,y1:.74,c:1,s:0,th:1});for(let i=0;i<8;i++)for(const s of[-1,1])kCyl(s*1.45,-5,i*4.4,.16,6.5+(i%2)*.0,'#7a5232',10,1,0);
  kBox(0,.62,-2,9,.12,3.4,'#b98552',1);for(const s of[-4,-1.5,1.5,4])kCyl(s,-6,-3.4,.16,7.5,'#7a5232',10,1,0);kRamp(3.1,1.6,1.8,3.8,.74,-1.5,'#a87444',0)},FAB,STF);
bau(()=>{ // Badefloss mit Sprungturm
  const[x,z]=FLOS;kFrame(x,0,z,0);kBox(0,.12,0,7,.42,7,'#e9b67a',1);for(const s of[-1,1])kP('cyl 16 1',M4(s*2.6,.1,-3.6,PI/2,0,0,.42,7.2,.42),'#1f8fd6');kRamp(0,5.2,3,3.6,.54,-1.6,'#d49a5c',0);
  for(const a of[-1,1])for(const b of[-1,1])kBox(a*1.1,.5,-1.6+b*1.1,.16,3.3,.16,WEI,2);kBox(0,3.7,-1.6,2.6,.16,2.6,WEI,1);kRamp(0,1.55,1.1,3.8,3.86,.54,'#e9b67a',0);kBox(0,3.86,-4,.8,.09,3.4,TUR,1)},FAB,STF);
const SPRB={x:FLOS[0],z:FLOS[1]-5.2,y:3.95};
bau(()=>{ // Surfhütte
  const[x,z]=SURF,y=HS(x,z);kFrame(x,y,z,PI);kBox(0,-.6,0,6.4,.75,5,'#a87444',1);for(const a of[-1,1])for(const b of[-1,1])kCyl(a*2.9,.1,b*2.1,.13,2.7,'#8a5a30',10,1,2);kBox(0,.1,-2,5.8,2.3,.16,'#1f8fd6',1);kBox(-2.85,.1,-.9,.16,2.3,2.2,'#1f8fd6',1);kBox(0,.1,1.2,4.2,1,.5,SON,1);
  for(let i=0;i<5;i++)kP('cyl 4 .2',M4(0,2.7+i*.28,0,0,PI/4,0,5.2-i*.95,.5,4.4-i*.8),i%2?'#c9a15a':'#b88c46');
  kBox(4.6,-.2,.3,.12,1.6,2.8,'#8a5a30',2);kBox(4.6,.5,.3,.3,.1,3,'#8a5a30',0)},FAB,STF);
const BRETT=c=>merge([[LOFT([[-1.18,.1,.03,.05,2.4],[-1.0,.36,.07,.03,2.6],[-.4,.52,.085,0,2.8],[.35,.52,.085,.01,2.8],[.9,.34,.07,.08,2.5],[1.22,.06,.03,.2,2.2]],20),p=>abs(p.x)<.035?'#fff':abs(p.z-.45)<.07||abs(p.z-.6)<.035?'#fff':c],...[-.14,0,.14].map(s=>[EXT([[0,0],[.2,0],[.02,-.2]],.03,.01).rotateY(PI/2),'#232b47',M4(s,-.02,-.85+(s?.12:0))])]);
const BRG=['#ff5a4a','#19b3b0','#ffc22e'].map(BRETT);BRG.forEach(g=>SHARED.add(g));{const y=HS(...SURF);[0,1,2,0].forEach((k,i)=>{const m=setz(BRG[k],SURF[0]-4.75,SURF[1]-.9+i*.62,0,y+1.35,1,SHINY);m.rotation.set(PI/2-.12,0,0);m.rotation.z=PI/2})}
bau(()=>{ // Gelateria
  const[x,z]=GELA;kFrame(x,PRY,z,PI);kBox(0,0,0,9,3.6,6,WEI,1);kBox(0,3.6,0,9.6,.35,6.6,KOR,0);kBox(0,0,3.15,6.6,1.1,.5,KOR,1);kBox(0,1.1,3.15,6.8,.09,.75,'#fff',0);kBox(0,1.15,3.02,6,1.5,.08,'#3a2a3c',0);for(let i=0;i<9;i++)kP('box',M4(-3.4+i*.85,2.75,3.95,.42,0,0,.85,.06,1.9),i%2?WEI:'#ff9ecb');
  kP('cyl 18 .12',M4(0,6.6,0,PI,0,0,1.0,2.6,1.0),'#e2a55c');kP('sph 20 14',M4(-.45,6.9,.1,0,0,0,.95),'#ff9ecb');kP('sph 20 14',M4(.5,6.95,.1,0,0,0,.92),'#fff3c8');kP('sph 20 14',M4(0,7.9,0,0,0,0,.95),'#7a4a2c');kP('sph 12 9',M4(0,8.95,0,0,0,0,.24),ROT)},SHINY,STF);
{const t=textP('GELATERIA RENZO',5.4,.7,'','#d8322f',.62);t.position.set(GELA[0],PRY+3.35,GELA[1]-3.06);t.rotation.y=PI;STF.add(t)}
bau(()=>{ // Rollschuhverleih
  const[x,z]=ROLB;kFrame(x,PRY,z,PI);kBox(0,0,0,7.6,3.2,5.4,'#7fd8d0',1);kBox(0,3.2,0,8.2,.3,6,'#a045e0',0);kBox(0,0,2.85,5.6,1,.5,'#a045e0',1);kBox(0,1.1,2.72,5.2,1.6,.08,'#2a2444',0);for(let i=0;i<5;i++)kP('box',M4(-2+i,1.35,2.82,0,0,0,.4,.5,.12),TUC[i][0]);for(const s of[-1,1])kP('tor 24 .2',M4(s*1.05,4.55,0,PI/2,0,0,.75),'#ffb81c');kBox(0,4.95,0,3.4,.9,.5,'#ff5fa2',0)},SHINY,STF);
{const t=textP('ROLLI',3.1,.8,'','#fff',.86);t.position.set(ROLB[0],PRY+5.4,ROLB[1]-.27);t.rotation.y=PI;STF.add(t)}
bau(()=>{ // Kurhaus
  kFrame(32,PRY,302,PI);const W='#fff1d6';kBox(0,0,0,30,5,11,W,1);kBox(0,5,-.6,26,4.2,9.4,W,1);for(const s of[-1,1]){kBox(s*14,0,0,5,11,11.6,'#ffe2b0',1);kP('dom 26',M4(s*14,11,0,0,0,0,2.7,2.9,2.7),TUR);kCyl(s*14,13.7,0,.06,1.6,'#e8b02a',8,1,0)}kBox(0,9.2,-.6,26.6,.4,10,'#e9c98c',0);kBox(0,4.9,.2,30.6,.35,12,'#e9c98c',0);
  for(let i=-4;i<=4;i++){kP('arc',M4(i*2.55,0,5.75,0,0,0,2.55,4.3,.7),'#ffffff');kBox(i*2.55,6,4.12,1.3,2,.1,'#7fc7dd',0);kBox(i*2.55,5.6,4.4,1.9,.1,.7,'#fff',0);for(const s of[-1,1])kBox(i*2.55+s*.8,6,4.16,.34,2,.1,TUR,0)}
  for(const s of[-1,1])for(let k=0;k<3;k++){kBox(s*14,1.4+k*3.1,5.85,1.5,1.8,.1,'#7fc7dd',0);kBox(s*14,1.1+k*3.1,5.95,2.1,.16,.5,'#fff',0)}kP('cyl 30 1',M4(0,10.2,-.6,0,0,0,2.2,.9,2.2),'#e9c98c');kP('dom 30',M4(0,11,-.6,0,0,0,2.3,2.4,2.3),KOR)},FAB,STF);
{const t=textP('KURHAUS BAD KLAPS',12,1,'','#b5552c',.7);t.position.set(32,PRY+4.6,295.86);t.rotation.y=PI;STF.add(t)}
bau(()=>{ // Umkleidekabinen und Fundbüro
  for(let i=0;i<6;i++){kFrame(98+i*4,PRY,296,PI);const c=[KOR,TUR,SON,'#a045e0','#1f8fd6','#ff6fae'][i];for(let k=0;k<6;k++)kBox(-1.25+k*.5,0,0,.5,2.5,2.6,k%2?'#fff':c,0);if(!kS)kSol({t:0,x:98+i*4,z:296,hx:1.5,hz:1.3,y0:PRY,y1:PRY+2.5,c:1,s:0});kP('pri',M4(0,2.5,0,0,0,0,3.4,1.1,3),c);kBox(0,.1,1.33,1.1,1.95,.06,i===5?'#2a2444':'#fff7ea',0);kP('sph 8 6',M4(.38,1.05,1.4,0,0,0,.06),'#e8b02a')}
  kFrame(FUND[0]+2.6,PRY,FUND[1]-2.3,.25);kBox(0,0,0,1.7,.75,1.0,'#a87444',0);kBox(0,.75,0,1.8,.08,1.1,'#8a5a30',0);if(!kS)kSol({t:0,x:FUND[0]+2.6,z:FUND[1]-2.3,hx:.85,hz:.5,y0:PRY,y1:PRY+.6,c:cos(.25),s:sin(.25),th:1})},FAB,STF);
{const t=textP('FUNDBÜRO',2,.45,'#fff7ea','#30364d',.66);t.position.set(118,PRY+2.5,294.6);t.rotation.y=PI;STF.add(t)}
bau(()=>{ // Strasse ins Landesinnere: vorläufig gesperrt
  for(let i=0;i<34;i++){const z=289+i*2,h=max(PRY-.02,HS(STR,z)),h2=max(PRY-.02,HS(STR,z+2));kFrame(STR,0,z+1,0);kP('box',M4(0,(h+h2)/2-.28,0,-atan2(h2-h,2),0,0,8,.32,hypot(2,h2-h)+.06),'#5a5566',.05);if(i%3)kP('box',M4(0,(h+h2)/2+.035,0,-atan2(h2-h,2),0,0,.2,.02,1.3),'#fff3d0',0);for(const s of[-1,1])kP('box',M4(s*4.1,(h+h2)/2-.25,0,-atan2(h2-h,2),0,0,.3,.4,hypot(2,h2-h)+.06),'#d9cdbd',0)}
  kFrame(STR,PRY,327,0);for(const s of[-1,1])for(let i=0;i<8;i++)kBox(-3.6+i*1.03,s>0?.95:.45,0,1.03,.3,.12,i%2?ROT:'#fff',0);for(const s of[-3.7,0,3.7]){kBox(s,0,.1,.14,1.5,.14,'#5a5566',0);kP('sph 10 8',M4(s,1.62,.1,0,0,0,.16),hdr(4,1.8,.2))}if(!kS)kSol({t:0,x:STR,z:327,hx:4.2,hz:.3,y0:PRY,y1:PRY+4,c:1,s:0});
  for(const[a,b]of[[-2.6,-2.4],[-.8,-3],[1.2,-2.7],[2.9,-2.2]]){kP('cyl 14 .25',M4(a,0,b,0,0,0,.26,.8,.26),'#ff7a1a');kP('cyl 14 .75',M4(a,.32,b,0,0,0,.2,.16,.2),'#fff');kBox(a,0,b,.6,.06,.6,'#ff7a1a',0)}
  kCyl(-5.6,0,-4,.08,3.6,'#7b86a6',8,1,2)},FAB,STF);
{const t=textP('Klapswil 3 km',3,.8,'#1f6fbf','#fff',.52);t.position.set(STR-5.6,PRY+3.2,322.9);t.rotation.y=PI;STF.add(t);const u=textP('GESPERRT',2.6,.8,'#ffc22e','#30241a',.66);u.position.set(STR,PRY+2.15,326.8);u.rotation.y=PI;STF.add(u)}
// Tafeln «Pinguine verboten», später «willkommen»
const TAFT=ok=>{const k=document.createElement('canvas');k.width=k.height=256;const x=k.getContext('2d');x.fillStyle='#fff';x.beginPath();x.roundRect(4,4,248,248,26);x.fill();x.lineWidth=16;x.strokeStyle=ok?'#22a86b':'#d8322f';x.beginPath();x.arc(128,112,84,0,TAU);x.stroke();x.fillStyle='#1c2442';x.beginPath();x.ellipse(128,122,36,54,0,0,TAU);x.fill();x.beginPath();x.arc(128,70,24,0,TAU);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(128,130,23,40,0,0,TAU);x.fill();x.fillStyle='#ff9a1a';x.beginPath();x.moveTo(120,72);x.lineTo(136,72);x.lineTo(128,86);x.fill();if(!ok){x.beginPath();x.moveTo(70,54);x.lineTo(186,170);x.stroke()}x.fillStyle=ok?'#22a86b':'#d8322f';x.font='27px "Lilita One",sans-serif';x.textAlign='center';x.fillText(ok?'WILLKOMMEN':'VERBOTEN',128,234);const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;return t};
const TAF0=TAFT(0),TAF1=TAFT(1),TAF=VERB.map(([x,z],i)=>{const g=new T.Group(),m=new T.Mesh(new T.PlaneGeometry(1.5,1.5),new T.MeshStandardMaterial({map:TAF0,side:T.DoubleSide,transparent:true,alphaTest:.4,roughness:.7}));g.add(mesh(merge([[cyl(.06,.06,2.6,8),'#8a5a30',M4(0,.8,.04)]]),FAB));m.position.set(0,2.05,0);g.add(m);g.position.set(x,HS(x,z)-.1,z);g.rotation.y=PI+(i-1)*.4;STF.add(g);addS({t:1,x,z,r:.14,y0:0,y1:5,th:1});return{x,z,y:HS(x,z),g,m,f:0}});
// Volleyballfeld
bau(()=>{kFrame(VBX,HS(VBX,VBZ),VBZ,0);for(const s of[-1,1]){kCyl(0,-.4,s*4.7,.09,3,SON,10,1,2);kP('cyl 12 1',M4(0,-.02,s*4.7,0,0,0,.28,.9,.28),'#1f8fd6')}},FAB,STF);
{const y=HS(VBX,VBZ),L=[],l=(a,b,c,d)=>{const n=8;for(let i=0;i<n;i++){const x=lerp(a,c,(i+.5)/n),z=lerp(b,d,(i+.5)/n);L.push([new T.BoxGeometry(abs(c-a)/n+.08,.03,abs(d-b)/n+.08),'#1f8fd6',M4(VBX+x,HS(VBX+x,VBZ+z)+.03,VBZ+z)])}};l(-8,-4,8,-4);l(-8,4,8,4);l(-8,-4,-8,4);l(8,-4,8,4);for(let i=0;i<=6;i++)L.push([new T.BoxGeometry(.02,i===6||!i?.06:.018,9.4),'#fff',M4(VBX,y+1.5+i*.16,VBZ)]);for(let i=0;i<=46;i++)L.push([new T.BoxGeometry(.018,.96,.018),'#fff',M4(VBX,y+1.98,VBZ-4.7+i*9.4/46)]);sS(mesh(merge(L),FAB))}
// Pasquals Bucht: umgedrehtes Boot, Strandkorb, Feuerstelle
bau(()=>{const[x,z]=PASQ;kFrame(x-3.6,HS(x-3.6,z+2.4),z+2.4,.7);for(let i=0;i<9;i++){const a=-1.25+i*.3125;kP('box',M4(0,.9*cos(a)-.12,1.15*sin(a),a,0,0,5.2-1.6*abs(a)*.35,.09,.42),i%2?'#d8644a':'#c4523a',.1)}kBox(0,.88,0,5,.12,.14,'#fff',0);if(!kS)kSol({t:0,x:fr.x,z:fr.z,hx:2.5,hz:1.1,y0:0,y1:4.3,c:fr.c,s:fr.s,th:1});
  kFrame(x,HS(x,z)-.05,z,.35+PI);kBox(0,0,-.3,1.7,.5,1.1,'#fff',0);kBox(0,.5,-.75,1.7,1.5,.16,'#1f8fd6',0);for(const s of[-1,1]){kBox(s*.85,0,-.3,.1,1.4,1.1,'#d9a45e',0);kBox(s*.85,1.4,-.5,.1,.6,.7,'#d9a45e',0)}kP('box',M4(0,2.0,-.35,.25,0,0,1.85,.08,1.15),'#1f8fd6');for(let i=0;i<4;i++)kP('box',M4(-.63+i*.42,2.05,-.36,.25,0,0,.2,.06,1.17),'#fff');if(!kS)kSol({t:0,x:fr.x-sin(fr.w)*.5,z:fr.z-cos(fr.w)*.5,hx:.95,hz:.5,y0:0,y1:4.4,c:fr.c,s:fr.s,th:1});
  const[a,b]=FEUER;kFrame(a,HS(a,b),b,0);for(let i=0;i<9;i++)kP('sph 9 7',M4(cos(i*.698)*.95,.08,sin(i*.698)*.95,0,i,0,.26,.2,.22),i%2?'#8d8794':'#a89f9a');for(let i=0;i<5;i++)kP('cyl 8 .9',M4(cos(i*1.257)*.5,.05,sin(i*1.257)*.5,sin(i*1.257)*-.75,0,cos(i*1.257)*.75,.09,1.1,.09),'#6b4526');for(let i=0;i<4;i++){const w=i*1.57+.5;kP('cyl 12 1',M4(cos(w)*2.9-sin(w)*.9,.28,sin(w)*2.9+cos(w)*.9,PI/2,0,w+PI,.24,1.8,.24).multiply(M4()),'#8a5a30')}},FAB,STF);
const FEU=mesh(merge([[LOFT([[0,.75,.75,0],[.5,.62,.62,.0],[1.1,.32,.32,.03],[1.6,.02,.02,0]],14).rotateX(-PI/2),p=>p.y>.9?hdr(5,2.2,.3):hdr(6,3.4,.8)]]),GLOW,false);FEU.position.set(FEUER[0],HS(...FEUER)+.1,FEUER[1]);FEU.visible=false;STF.add(FEU);
// Bojen, Treibgut
const BOJ=[...Array.from({length:9},(_,i)=>[-62+i*13.5,213-2*sin(i),0]),[-120,196,1],[-84,186,1],[-52,197,1],[-18,184,1],[-52,174,1],[-90,176,1]],BOG=[merge([[SPH,ROT,M4(0,.1,0,0,0,0,.42)],[cyl(.44,.44,.14,18),'#fff',M4(0,.12,0)]]),merge([[cyl(.5,.62,.9,18),'#ffb81c',M4(0,.2,0)],[cyl(.06,.06,1.5,8),'#30364d',M4(0,1.3,0)],[EXT([[0,0],[.8,.25],[0,.5]],.04,.01),'#e8364f',M4(0,1.5,0)]])],BOO=BOJ.map(([x,z,k])=>{const o=mesh(BOG[k],SHINY);o.position.set(x,0,z);STF.add(o);return o});
{const r=rng(9),K='#b9b1a4',L=[];for(let i=0;i<26;i++){const s=i%2?1:-1,x=s*(128+r()*16),z=226+r()*34,q=.5+r()*1.5;L.push([chisel(r,9,1,2),mixc('#a07a5c','#6d5646',r()),M4(x,HS(x,z)-q*.2,z,r(),r()*6,r(),q,q*.75,q)]);if(q>.9)addS({t:1,x,z,r:q*.72,y0:-5,y1:HS(x,z)+q*.42,th:1})}STF.add(mesh(merge(L),STONE))}

// ── Leute in Badesachen ──
const BADC=[['#e8364f',0],['#1f8fd6',1],['#ffb81c',0],['#22a86b',1],['#ff6fae',1],['#a045e0',0],['#ff7a1a',1],['#12b5b0',0]];
const badH=(i,rot=0)=>{const[C,fr_]=BADC[i%8],sk=mixc(HAUT[(i*5+2)%6],'#ff5a48',rot),hr=HAAR[(i*7+3)%6],H_=HBAS(C,C,C,'#'+sk.getHexString(),hr,{lang:fr_}),pr=[[.02,.60],[.2,.61],[.245,.72],[.232,.84],[.198,.98],[.222,1.12],[.262,1.26],[.25,1.38],[.15,1.47],[.085,1.51],[.08,1.6]].map(p=>new T.Vector2(...p)),w2=mixc(C,'#ffffff',.65);
  const b=merge([[new T.LatheGeometry(new T.SplineCurve(pr).getPoints(30),24).scale(1.08,1,.74),p=>fr_?(p.y<1.31&&!(p.z<-.02&&p.y>1.0&&p.y<1.3)?(abs(p.y-.95)<.03?w2:C):sk):p.y<.86?(abs(p.y-.82)<.02?'#fff':C):sk],...H_.b.slice(7),...H_.f,...H_.h,...(i%4===2?[[LOFT([[-.4,.3,.02,0],[-.2,.74,.03,.03],[.1,.8,.03,.04],[.4,.4,.02,0]],20),'#e9c98c',M4(0,1.93,0)],[new T.SphereGeometry(.25,20,10,0,TAU,0,PI/2),'#e9c98c',M4(0,1.92,-.01)],[cyl(.256,.256,.05,22),C,M4(0,1.96,-.01)]]:i%4===1?[-1,1].map(s=>[sph(12,8),'#1a1420',M4(s*.088,1.795,.205,0,s*.3,0,.066,.05,.03)]):[])]);
  const a=merge([[LIMB([[0,.02,0],[0,-.24,0],[0,-.46,.05]],[.078,.064,.048]),sk],[sph(12,10),sk,M4(0,.0,0,0,0,0,.082)],[sph(12,10),sk,M4(0,-.51,.07,.2,0,0,.05,.075,.045)]]),l=merge([[LIMB([[0,.06,0],[0,-.3,.015],[0,-.6,0]],[.125,.092,.058]),p=>!fr_&&p.y>-.17?C:sk],[sph(12,8),sk,M4(0,-.64,.065,0,0,0,.062,.045,.13)]]);for(const g of[b,a,l])SHARED.add(g);return{b,a,l}};
const BADH=Array.from({length:8},(_,i)=>badH(i,i%3===1?.35:.06));
// Feste Haltungen: auf dem Bauch, im Wasser winkend
const badL=h=>joinG([[h.b,null],[h.a,M4(.3,1.36,-.02,0,0,2.65)],[h.a,M4(-.3,1.36,-.02,0,0,-2.5)],[h.l,M4(.12,.66,0,-.02,0,.07)],[h.l,M4(-.12,.66,0,.05,0,-.09)]]),badW=h=>joinG([[h.b,null],[h.a,M4(.3,1.38,0,-.4,0,1.35)],[h.a,M4(-.3,1.38,0,-.3,0,-1.2)],[h.l,M4(.12,.66,0)],[h.l,M4(-.12,.66,0)]]);
const BLG=BADH.map(badL),BWG=BADH.map(badW);
const PRTG=merge([[sph(12,6),'#ff2d24',M4(0,-.02,0,0,0,0,.085,.15,.012)],...[-1,0,1].map(s=>[sph(8,6),'#ff2d24',M4(s*.055,.14-abs(s)*.03,0,0,0,-s*.25,.026,.075,.012)])]);SHARED.add(PRTG);
const rigB=h=>{const g=new T.Group(),b=new T.Group();g.add(b);b.add(mesh(h.b));const p=[[h.a,.3,1.37],[h.a,-.3,1.37],[h.l,.125,.68],[h.l,-.125,.68]].map(([q,x,y])=>{const m=mesh(q);m.position.set(x,y,0);b.add(m);return m});return{g,b,p}};
const GLAG=['#ff9ecb','#fff3c8','#7a4a2c','#9ae07a'].map(c=>{const g=merge([[new T.ConeGeometry(.075,.26,12),p=>floor((p.y+atan2(p.x,p.z)*.05)*26)%2?'#d79a5e':'#e9b878',M4(0,.0,0,PI)],[sph(14,10),c,M4(0,.17,0,0,0,0,.105,.1,.105)],[sph(12,8),mixc(c,'#ffffff',.3),M4(.02,.27,.01,0,0,0,.075)]]);SHARED.add(g);return g});
const BP=[],neuP=(k,i,x,z,yaw,o={})=>{const r=rigB(BADH[i%8]),s=k==='l'?mesh(BLG[i%8]):k==='b'?mesh(BWG[i%8]):null,q={i:BP.length,v:i%8,k,x,z,y:HS(x,z),hx:x,hz:z,w0:yaw,yaw,r,s,pr:null,fl:0,ph:i,sp:0,dx:0,dz:0,sc:k==='k'?.66:1,rq:0,jg:null,jt:0,gl:0,n:i,...o};r.g.scale.setScalar(q.sc);STF.add(r.g);if(s)STF.add(s);if(k==='l'){const m=mesh(PRTG);m.position.set(.04,1.2,-.195);m.visible=false;m.rotation.z=.3;s.add(m);const n=mesh(PRTG);n.position.copy(m.position);n.rotation.z=.3;n.visible=false;r.b.add(n);q.pr=[m,n]}BP.push(q);return q};
LIEG.forEach((l,i)=>{if(i%5!==3)neuP('l',i,l.x,l.z,l.w,{tu:i})});                                   // Sonnenbadende
for(let i=0;i<9;i++){const x=-52+i*11.4+3*sin(i*4);neuP('b',i*3+1,x,i%2?zU(x)-2.7:219.5+2*sin(i*2.3),i*2.1)}                 // Badende
for(let i=0;i<8;i++)neuP('w',i*5+3,-120+i*31,PRZ+(i%2?-2.6:1.4),0,{gl:i%2?0:1+i%4,rs:i%4===1});         // Spaziergänger, einige mit Glace
const SBU=[[52,243],[60,240.5],[66,245],[47,239.5]].map(([x,z],i)=>({i,x,z,k:3+i%3,t:0,o:null}));
for(let i=0;i<4;i++)neuP('k',i*3+2,SBU[i].x+1.3,SBU[i].z+1.2,-2.4);
for(let i=0;i<4;i++)neuP('k',i*3+4,30+i*1.5,247,0,{fang:1});                                        // spielen Fangen
for(let i=0;i<2;i++)neuP('f',i*3+5,-93+i*11,247,i?-PI/2:PI/2,{fi:i});                                  // Frisbee
// Sandburgen: Stufe 0 (Trümmer) bis 5
const SABG=[0,1,2,3,4,5].map(n=>{const c='#e0b476',d='#c99a5c',L=[],tw=(x,z,h,r)=>{L.push([cyl(r*.86,r,h,16),p=>p.y>h-.09?c:mixc(d,c,p.y/h),M4(x,h/2,z)]);for(let k=0;k<7;k++)L.push([RBX(r*.34,.11,r*.2),c,M4(x+cos(k*.898)*r*.8,h+.05,z+sin(k*.898)*r*.8,0,-k*.898+PI/2)])};
  if(!n){for(let i=0;i<9;i++)L.push([sph(9,7),i%2?c:d,M4(cos(i*2.4)*.13*i*.6,.03,sin(i*2.4)*.13*i*.6,0,0,0,.24-.01*i,.12,.2)]);return merge(L)}
  L.push([sph(24,10),d,M4(0,-.05,0,0,0,0,1.0+.12*n,.3+.03*n,1.0+.12*n)]);if(n>1)tw(0,0,.95,.36);if(n>2)for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])tw(a*.72,b*.72,.62,.22);if(n>3){for(const s of[-1,1])L.push([RBX(1.2,.4,.16),c,M4(0,.3,s*.74)],[RBX(.16,.4,1.2),c,M4(s*.74,.3,0)]);L.push([RBX(.34,.34,.2),'#6b4a26',M4(0,.24,-.76)])}
  if(n>4){L.push([cyl(.16,.24,.5,12),c,M4(0,1.2,0)],[new T.ConeGeometry(.2,.3,12),'#e8364f',M4(0,1.6,0)],[cyl(.012,.012,.6,5),'#fff',M4(0,1.95,0)],[EXT([[0,0],[.34,.1],[0,.22]],.03,.008),'#ffb81c',M4(0,2.0,0)]);for(let i=0;i<8;i++)L.push([sph(9,6),i%2?'#ffd9c9':'#fff',M4(cos(i*.785)*1.3,.12,sin(i*.785)*1.3,0,-i*.785,0,.1,.05,.08)])}return merge(L)});SABG.forEach(g=>SHARED.add(g));
for(const b of SBU){b.o=setz(SABG[b.k],b.x,b.z,b.i,HS(b.x,b.z)-.03)}
// Muscheln: Fächer, Schnecke, Seestern
const MUG=[merge([[(()=>{const g=new T.SphereGeometry(1,26,10,0,TAU,0,PI/2),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=atan2(x,z+1),k=1+.06*cos(a*22)*hypot(x,z);p.setXYZ(i,x*k,y*.4,z*k)}g.computeVertexNormals();return g})(),p=>mixc('#ffb9a0','#fff1e2',.5+.5*cos(atan2(p.x,p.z+.16)*22)),M4(0,0,0,0,0,0,.17)]]),merge(Array.from({length:7},(_,i)=>[sph(12,9),i%2?'#f3c98f':'#c98556',M4(0,.07,-.13+i*.045,0,0,0,.095-i*.012)])),merge([...Array.from({length:5},(_,i)=>[LIMB([[0,0,0],[0,.01,.1],[0,0,.21]],[.055,.045,.014],8),'#ff7a4a',M4(0,.03,0,0,i*TAU/5)]),[sph(10,6),'#ff9a5a',M4(0,.045,0,0,0,0,.05,.03,.05)]])];MUG.forEach(g=>SHARED.add(g));
// Krebs
const KRBG=merge([[sph(20,12),'#e8482f',M4(0,.13,0,0,0,0,.24,.11,.17)],...[-1,1].flatMap(s=>[[cyl(.015,.015,.12,6),'#e8482f',M4(s*.07,.26,.1)],[SPH,'#fff',M4(s*.07,.33,.1,0,0,0,.04)],[SPH,'#10131f',M4(s*.07,.335,.135,0,0,0,.02)],[LIMB([[s*.2,.13,.06],[s*.34,.15,.16],[s*.3,.17,.28]],[.03,.03,.035],8),'#d63a22'],[sph(12,8),'#ff6a45',M4(s*.27,.19,.34,0,s*-.4,0,.07,.05,.11)],...[0,1,2].map(k=>[LIMB([[s*.18,.12,-.02-k*.06],[s*.34,.15,-.03-k*.08],[s*.42,0,-.04-k*.1]],[.02,.018,.008],6),'#d63a22'])])]),KRB=Array.from({length:9},(_,i)=>{const o=mesh(KRBG,SHINY);STF.add(o);return{o,i,x0:-132+i*31,t:0,x:0,z:0}});
// Haifischkostüm und Strohhut mit Sonnenbrille
{const B='#6d8aa6',W='#f4f6ff',hg=new T.SphereGeometry(.40,30,20,0,TAU,0,PI*.62);
 WEAR[8]=merge([[hg,p=>p.z>.18&&p.y<1.06?W:B,M4(0,1.1,-.05,-.42,0,0,1,1.1,1.08)],[LOFT([[0,.62,.34,0,2.6],[.22,.44,.24,.05,2.4],[.42,.14,.08,.08,2]],18),B,M4(0,1.40,.14,.12)],...Array.from({length:9},(_,i)=>{const a=-1.05+i*.2625;return[new T.ConeGeometry(.034,.1,4),'#fff',M4(sin(a)*.375,1.285,.02+cos(a)*.37,PI,0,0)]}),...[-1,1].flatMap(s=>[[SPH,W,M4(s*.27,1.42,.22,0,0,0,.062)],[SPH,'#10131f',M4(s*.30,1.42,.255,0,0,0,.032)],[LOFT([[-.2,.3,.05,0],[.05,.2,.045,0],[.3,.05,.02,0]],10),B,M4(s*.48,.62,-.12,0,s*1.9,0)]]),
  [LOFT([[0,.075,.46,0,2.2],[.2,.062,.34,-.05,2.2],[.42,.045,.2,-.13,2.2],[.6,.02,.05,-.2,2]],14),B,M4(0,.80,-.40,PI,0,0)],[LOFT([[0,.12,.14,0],[.24,.05,.34,.0],[.4,.02,.52,.02]],12),B,M4(0,.14,-.36,PI-.2,0,0)]]);
 WEAR[9]=merge([[LOFT([[-.52,.34,.02,0],[-.3,.9,.03,.03],[.1,1.0,.03,.04],[.5,.42,.02,0]],24),'#efcf8d',M4(0,1.28,-.02,-.1)],[new T.SphereGeometry(.27,24,12,0,TAU,0,PI/2),'#efcf8d',M4(0,1.27,-.03,-.1,0,0,1,.95,1)],[cyl(.275,.28,.06,24),'#e8364f',M4(0,1.31,-.03,-.1)],...[-1,1].map(s=>[sph(14,10),'#14101c',M4(s*.125,1.135,.235,0,s*.35,0,.095,.075,.035)]),[cyl(.012,.012,.12,6),'#14101c',M4(0,1.15,.265,0,0,PI/2)]]);
 SHARED.add(WEAR[8]);SHARED.add(WEAR[9])}
const WMAX=9,MMAX=34;
// Jetski, Flamingo, Rollschuhe
const JETG=c=>merge([[LOFT([[-1.35,.8,.34,.22,3.4],[-.9,1.02,.46,.24,3.4],[.1,1.02,.5,.26,3.2],[.9,.74,.44,.34,2.6],[1.45,.2,.2,.5,2]],24),p=>p.y<.18?'#f4f6ff':c],[LOFT([[-1.15,.4,.2,.62,3],[-.5,.42,.3,.64,3],[.2,.34,.26,.62,3]],16),'#232b47'],[LOFT([[.1,.5,.3,.62,3],[.5,.56,.5,.7,3],[1.0,.3,.26,.6,2.4]],16),p=>p.y>.8?'#f4f6ff':c],[cyl(.028,.028,.86,8),'#232b47',M4(0,1.08,.3,0,0,PI/2)],[LIMB([[0,.7,.6],[0,.95,.42],[0,1.08,.3]],[.07,.05,.045],8),'#232b47'],[LOFT([[0,.46,.04,0],[.26,.3,.02,.1]],12),'#a6dcff',M4(0,.98,.62,-.75)],[RBX(.5,.16,.3),'#232b47',M4(0,.14,-1.4)]]);
const JSG=['#e8364f','#ffb81c','#19b3b0'].map(JETG);JSG.forEach(g=>SHARED.add(g));
const FLAG=(()=>{const c='#ff7fb8',d='#ff5a9e';return merge([[new T.TorusGeometry(.92,.36,18,40),p=>abs(sin(atan2(p.y,p.x)*4))<.12?d:c,M4(0,.12,0,PI/2)],[TUB([[0,.3,.95],[0,1.0,1.28],[0,1.65,1.12],[0,1.95,1.25]],.17,12,24),c],[sph(18,14),c,M4(0,2.0,1.36,0,0,0,.24,.24,.32)],[LIMB([[0,1.98,1.6],[0,1.92,1.82],[0,1.78,1.93]],[.11,.08,.03],10),p=>p.z>1.8?'#1c1a26':'#fff3d6'],...[-1,1].flatMap(s=>[[SPH,'#fff',M4(s*.19,2.06,1.46,0,0,0,.05)],[SPH,'#10131f',M4(s*.215,2.065,1.485,0,0,0,.028)],[LOFT([[-.5,.12,.3,.06],[0,.16,.56,.1],[.5,.08,.24,.02]],12),d,M4(s*1.12,.5,-.15,.15,s*.25,0)]]),[LOFT([[0,.4,.3,0],[.4,.5,.14,.2],[.65,.2,.06,.36]],12),d,M4(0,.4,-.95,0,PI)]])})();SHARED.add(FLAG);
const ROLG=merge([-1,1].flatMap(s=>[[LOFT([[-.2,.17,.13,.12,3],[0,.18,.16,.13,3],[.22,.15,.09,.1,2.6]],14),'#ff5fa2',M4(s*.15,0,.08)],[RBX(.12,.04,.42),'#fff',M4(s*.15,.035,.09)],...[-.12,.12].flatMap(z=>[-1,1].map(e=>[cyl(.055,.055,.045,14),'#ffc22e',M4(s*.15+e*.075,-.03,.09+z*1.1,0,0,PI/2)]))]));SHARED.add(ROLG);
