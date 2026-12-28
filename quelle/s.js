// ═════════ Eisbrecher «Polarfuchs» ═════════
// Schiffskoordinaten: +z = Bug, y über Wasser. Alles an Bord wird in diesem Rahmen gerechnet, die Welt sieht nur das Ergebnis.
const SH={x:0,z:0,yaw:0,v:0,i:0,hold:0,steam:0,man:0,next:0,bt:-99,T:null,px:0,pz:0,pyaw:0,nst:0};
const toL=(x,z,q=SH)=>{const dx=x-q.x,dz=z-q.z,c=cos(q.yaw),s=sin(q.yaw);return[dx*c-dz*s,dx*s+dz*c]},toW=(x,z,q=SH)=>{const c=cos(q.yaw),s=sin(q.yaw);return[q.x+x*c+z*s,q.z-x*s+z*c]};
const rotW=(x,z,yaw=SH.yaw)=>{const c=cos(yaw),s=sin(yaw);return[x*c+z*s,-x*s+z*c]},rotL=(x,z)=>{const c=cos(SH.yaw),s=sin(SH.yaw);return[x*c-z*s,x*s+z*c]};
const nearS=(x,z,r=26)=>abs(x-SH.x)<r&&abs(z-SH.z)<r,hullW=z=>z<6?5.1:5.1*sqrt(max(0,1-((z-6)/12.4)**2));
const D0=.5,D1=4.2,D2_=7.9,D3=11.2,SB=[],SPL=[],SRA=[];
const inSlip=(x,z)=>z<-11&&z>-19.2&&abs(x)<2.3,inShip=(x,y,z)=>z>-18.8&&z<21.3&&y>-.75&&y<17&&(abs(x)<hullW(min(z,18.2))+.35||abs(x)<.7&&z>16);
// Boden an Bord, erreichbar von Höhe y aus
function sgl(x,z,y){let g=-99;for(const q of SPL)if(q.y>g&&q.y<=y+.75&&x>=q.x0&&x<=q.x1&&z>=q.z0&&z<=q.z1&&(q.f||abs(x)<=hullW(z)))g=q.y;for(const q of SRA)if(x>=q.x0&&x<=q.x1&&z>=min(q.a,q.b)&&z<=max(q.a,q.b)){const h=lerp(q.y0,q.y1,(z-q.a)/(q.b-q.a));if(h>g&&h<=y+.75)g=h}return g}
function shipFloor(x,z,y){if(!nearS(x,z))return-99;const[a,b]=toL(x,z);return sgl(a,b,y)}
function shipSlope(x,z,y){const[a,b]=toL(x,z),g=sgl(a,b,y);for(const q of SRA)if(a>=q.x0&&a<=q.x1&&b>=min(q.a,q.b)&&b<=max(q.a,q.b)&&abs(lerp(q.y0,q.y1,(b-q.a)/(q.b-q.a))-g)<.02)return rotW(0,(q.y1-q.y0)/(q.b-q.a));return[0,0]}
// Hindernisse an Bord; l ist ein Objekt in Schiffskoordinaten
function sCollide(l,r,bounce){let hit=null;const push=(dx,dz)=>{const v=l.vx*dx+l.vz*dz;if(v<0){const k=bounce?1.45:1;l.vx-=dx*v*k;l.vz-=dz*v*k}return-v};
  for(const b of SB){if(b.p>=0&&PROP[b.p].br&&PROP[b.p].weg)continue;if(l.y>b.y1-.05||l.y+1.1<b.y0)continue;const cx=clamp(l.x,b.x0,b.x1),cz=clamp(l.z,b.z0,b.z1);let dx=l.x-cx,dz=l.z-cz,d=hypot(dx,dz);if(d>=r)continue;
    if(d<1e-4){const q=[l.x-b.x0,b.x1-l.x,l.z-b.z0,b.z1-l.z],i=q.indexOf(min(...q));dx=i===0?-1:i===1?1:0;dz=i===2?-1:i===3?1:0;l.x+=dx*(q[i]+r);l.z+=dz*(q[i]+r)}else{dx/=d;dz/=d;l.x=cx+dx*r;l.z=cz+dz*r}b.v=push(dx,dz);hit=b}
  const w=hullW(min(l.z,18.3)),slip=inSlip(l.x,l.z)&&l.y<D1-.3;
  if(slip){if(abs(l.x)>2.2-r){const s=sign(l.x);l.x=s*(2.2-r);push(-s,0)}}
  else if(l.y>D1-.4&&l.y<D1+.95&&abs(l.x)<w+.1&&l.z>-18.3&&l.z<18.4){ // Reling
    if(!(abs(l.x)<.62&&l.z>15.5)&&abs(l.x)>w-r*.7-.12){const s=sign(l.x);l.x=s*max(0,w-r*.7-.12);push(-s,0);if(l.z>17.4)l.z=17.4}if(l.z<-17.9+r&&abs(l.x)>2.2){l.z=-17.9+r;push(0,1)}}
  else if(l.y>.15&&l.y<D1-.4&&abs(l.x)<4.8&&l.z>-10.9&&l.z<9.3){ // Unterdeck
    if(abs(l.x)>4.5-r){const s=sign(l.x);l.x=s*(4.5-r);push(-s,0)}if(l.z<-10.5+r){l.z=-10.5+r;push(0,1)}if(l.z>8.9-r){l.z=8.9-r;push(0,-1)}}
  else if(l.y<D1-.4&&l.y>-3.4&&l.z>-18-r&&l.z<18.6&&abs(l.x)<w+r){ // Rumpf von aussen
    const s=sign(l.x);if(l.z<-17.4&&-18-r-l.z>abs(l.x)-w-r){l.z=-18-r;push(0,-1)}else{l.x=s*(w+r);push(s,0)}}
  return hit;
}
function shipCollide(o,r,bounce){if(!nearS(o.x,o.z)||o.y>D3+1)return null;const[a,b]=toL(o.x,o.z),[c,d]=rotL(o.vx||0,o.vz||0),l={x:a,z:b,y:o.y,vx:c,vz:d},h=sCollide(l,r,bounce);if(l.x!==a||l.z!==b){[o.x,o.z]=toW(l.x,l.z);[o.vx,o.vz]=rotW(l.vx,l.vz)}return h}
const sLos=(a,b)=>{const d=hypot(b.x-a.x,b.z-a.z),n=max(1,Math.ceil(d/.35)),y=a.y+1;for(let i=1;i<n;i++){const x=lerp(a.x,b.x,i/n),z=lerp(a.z,b.z,i/n);if(SB.some(q=>x>q.x0&&x<q.x1&&z>q.z0&&z<q.z1&&y>q.y0&&y<q.y1&&!q.lo))return false}return true};

// ───────── Bauteile ─────────
const shipG=new T.Group();scene.add(shipG);
const sG=[],sE=[],sbx=(w,h,d,x,y,z,c,rx=0,ry=0,rz=0)=>[RBX(w,h,d),c,M4(x,y,z,rx,ry,rz)];
const SHM=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.42,side:T.DoubleSide}),'schiff',{color:`{float n=fbm(vLP.xy*vec2(.0,.9)+vLP.z*.7);diffuseColor.rgb*=.86+.26*n;float r=smoothstep(.62,.82,fbm(vec2(vLP.z*1.3+vLP.x*.7,vLP.y*.35)))*smoothstep(3.6,.6,vLP.y)*step(4.7,abs(vLP.x)+max(0.,vLP.z-6.)*.45);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.07,.03),r*.65);}`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*lampL(vWP,vWN);`+CAUS});
const sBox=(x0,x1,z0,z1,y0,y1,w=0,p=-1,lo=0)=>SB.push({x0,x1,z0,z1,y0,y1,w,p,lo});
const sWall=(x0,x1,z0,z1,y0,y1,c)=>{sG.push(sbx(x1-x0,y1-y0,z1-z0,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,c));sBox(x0,x1,z0,z1,y0,y1,1)};
const sFl=(x0,x1,z0,z1,y,c,f=0)=>{SPL.push({x0,x1,z0,z1,y,f});x0=max(x0,-4.98);x1=min(x1,4.98);if(c)sG.push(sbx(x1-x0,.18,z1-z0,(x0+x1)/2,y-.09,(z0+z1)/2,c))};
const sRail=(x0,z0,x1,z1,y)=>{const n=max(1,round(hypot(x1-x0,z1-z0)/.8)),al=abs(x1-x0)>abs(z1-z0);for(let i=0;i<=n;i++)sG.push([cyl(.03,.03,1,7),'#ffd23d',M4(lerp(x0,x1,i/n),y+.5,lerp(z0,z1,i/n))]);for(const h of[.55,1])sG.push(sbx(al?abs(x1-x0):.06,.06,al?.06:abs(z1-z0),(x0+x1)/2,y+h,(z0+z1)/2,'#ffd23d'));sBox(min(x0,x1)-.05,max(x0,x1)+.05,min(z0,z1)-.05,max(z0,z1)+.05,y-.1,y+.85,0,-1,1)};
const sRamp=(x0,x1,a,b,y0,y1,c)=>{SRA.push({x0,x1,a,b,y0,y1});if(!c)return;const n=13;for(let i=0;i<n;i++){const z=lerp(a,b,(i+.5)/n),y=lerp(y0,y1,(i+.6)/n);sG.push(sbx(x1-x0-.05,.1,abs(b-a)/n+.02,(x0+x1)/2,y-.05,z,i%2?'#5b6580':'#4c556e'))}const L=hypot(b-a,y1-y0);for(const x of[x0+.05,x1-.05])sG.push(sbx(.09,.3,L,x,(y0+y1)/2-.12,(a+b)/2,'#ffd23d',-atan2(y1-y0,b-a)))};
{
  // Rumpf
  const ys=[-2.8,-1.6,-.5,.12,.13,.42,.43,1.5,2.6,3.5,3.51,4.2,5.2],cl=y=>y<.125?'#6d1c1a':y<.425?'#f4f6fb':y<3.505?'#cf2c1e':'#f4f6fb',nz=64,P_=[],C_=[],I_=[];
  for(const s of[-1,1]){const o=P_.length/3;for(let j=0;j<=nz;j++){const z=-18+j/nz*36.4;for(let i=0;i<ys.length;i++){const y=ys[i],f=lerp(.42,1,sst(-3.2,1,y)),c=col(cl(y));P_.push(s*hullW(z)*f,y,z+max(0,z-6)/12.4*(y-D1)*.42);C_.push(c.r,c.g,c.b);if(i&&j){const A=o+j*ys.length+i,B=A-ys.length;I_.push(A,A-1,B,A-1,B-1,B)}}}}
  const hg=new T.BufferGeometry();hg.setAttribute('position',new T.Float32BufferAttribute(P_,3));hg.setAttribute('color',new T.Float32BufferAttribute(C_,3));hg.setIndex(I_);hg.computeVertexNormals();shipG.add(mesh(hg,SHM));
  for(const s of[-1,1]){sG.push(sbx(2.8,4.7,.2,s*3.6,2.82,-17.95,'#cf2c1e'),sbx(2.6,2.6,.2,s*3.1,-.7,-17.9,'#6d1c1a'),sbx(.12,5,7,s*2.26,1.72,-14.5,'#aab4c8'));for(let i=0;i<46;i++){const z=-17.9+i*.78,z2=min(18.35,z+.8),a=hullW(z),b=hullW(z2);sG.push([RBX(.2,.13,hypot(z2-z,b-a)+.04),'#1c2442',M4(s*(a+b)/2,5.24,(z+z2)/2,0,s*atan2(b-a,z2-z))])}}
  sG.push(sbx(4.5,1.8,.2,0,-1.7,-17.9,'#6d1c1a'));
  // Decks
  const DK='#3f8a63';for(let i=0;i<34;i++){const z=5+i*.394,z2=z+.394,a=hullW(z),b=min(a,hullW(z2)+.05);sG.push(sbx(max(.3,(a+b)-(z>11?1.1:.4)),.12,.4,0,D1-.06,(z+z2)/2,DK))}
  SPL.push({x0:-5.2,x1:5.2,z0:.3,z1:18.3,y:D1});sG.push(sbx(9.96,.18,4.75,0,D1-.09,2.65,DK));
  sFl(-5.1,-3.3,-4.6,.3,D1,DK);sFl(-1.4,5.1,-4.6,.3,D1,DK);sFl(-5.1,5.1,-11,-4.6,D1,DK);sFl(-5.1,-2.2,-18,-11,D1,DK);sFl(2.2,5.1,-18,-11,D1,DK);
  sFl(-4.6,4.6,-10.6,9,D0,'#8892a8',1);sG.push(sbx(9.2,.12,4.1,0,D1-.24,7,'#dfe6f2'));
  sFl(-.5,.5,17,21,D1+.32,null,1);sRamp(-.6,.6,15.7,17,D1,D1+.32);sG.push(sbx(1,.1,5,0,D1+.27,18.6,'#ffb52e'),sbx(.9,.02,4.8,0,D1+.33,18.6,'#fff'));
  sRamp(-2.2,2.2,-18.7,-11,-.85,D1);sG.push([RBX(4.45,.14,9.3),'#77819a',M4(0,1.62,-14.85,-Math.atan2(5.05,7.7))]);for(let i=0;i<9;i++)sG.push(sbx(4,.06,.1,0,-.7+i*.56,-18.4+i*.855,'#ffd23d',-.58));
  // Unterdeck: Verkleidung, Schotten
  for(const s of[-1,1])sG.push(sbx(.1,3.6,19.6,s*4.57,2.3,-.8,'#f0ead8'),sbx(.12,.5,19.6,s*4.52,1.5,-.8,'#c0392b'));sG.push(sbx(9.2,3.6,.1,0,2.3,-10.6,'#c9d1e2'),sbx(9.2,3.6,.1,0,2.3,9,'#f0ead8'));
  for(const[z,c]of[[-6.3,'#aab4c8'],[1.5,'#f0ead8']]){sWall(-4.5,-1,z-.09,z+.09,D0,D1-.18,c);sWall(1,4.5,z-.09,z+.09,D0,D1-.18,c);sWall(-1,1,z-.09,z+.09,3.1,D1-.18,c);for(const s of[-1,1])sG.push(sbx(.14,2.6,.3,s*1.03,1.8,z,'#ffd23d'));sG.push(sbx(2.2,.14,.3,0,3.12,z,'#ffd23d'))}
  sRamp(-3.2,-1.5,-5.2,.3,D0,D1,1);sBox(-1.5,-1.38,-3.8,.3,D0,3.4);sBox(-3.2,-1.5,.2,.34,D0,3.1);for(let i=0;i<11;i++){const z=-4.7+i*.48,h=(z+5.2)/5.5*3.7-.3;if(h>.1)sG.push(sbx(.06,h,.5,-1.45,D0+h/2,z,'#aab4c8'))}
  // Aufbau
  const HW=(y0,y1,c)=>{for(const s of[-1,1])sWall(s>0?3.3:-3.6,s>0?3.6:-3.3,-7,5,y0,y1,c)};HW(D1,D2_-.18,'#f6f7fb');
  for(const z of[-7,4.7]){sWall(-3.3,-1.1,z,z+.3,D1,D2_-.18,'#f6f7fb');sWall(1.1,3.3,z,z+.3,D1,D2_-.18,'#f6f7fb');sWall(-1.1,1.1,z,z+.3,D1+2.8,D2_-.18,'#f6f7fb');sG.push(sbx(2.5,.16,.42,0,D1+2.85,z+.15,'#ff7a1a'));for(const s of[-1,1])sG.push(sbx(.16,2.8,.42,s*1.15,D1+1.4,z+.15,'#ff7a1a'))}
  sRamp(1.5,3.2,2.6,-2.8,D1,D2_,1);sBox(1.38,1.5,-2.8,1.3,D1,7);sBox(1.5,3.2,-2.86,-2.72,D1,6.7);for(let i=0;i<11;i++){const z=2.2-i*.48,h=(2.6-z)/5.4*3.7-.3;if(h>.1)sG.push(sbx(.06,h,.5,1.45,D1+h/2,z,'#dfe6f2'))}
  sRail(-1.4,-4.6,-1.4,-.3,D1);sRail(-3.2,-4.6,-1.4,-4.6,D1);
  sFl(-3.6,1.4,-7,5,D2_,'#7a5a3c',1);sFl(1.4,3.6,-7,-2.8,D2_,'#7a5a3c',1);sFl(1.4,3.6,2.2,5,D2_,'#7a5a3c',1);sRail(1.4,-2.4,1.4,2.2,D2_);sRail(1.4,2.2,3.3,2.2,D2_);
  // Brücke: Brüstung, Fenster, Dach
  HW(D2_,D2_+1,'#f6f7fb');sWall(-3.6,3.6,4.7,5,D2_,D2_+1,'#f6f7fb');sWall(-3.6,3.6,-7,-6.7,D2_,D3,'#f6f7fb');for(const s of[-1,1]){sBox(s>0?3.3:-3.6,s>0?3.6:-3.3,-7,5,D2_+1,D3,1);sG.push(sbx(.3,.35,12,s*3.45,D3-.2,-1,'#f6f7fb'));for(let i=0;i<7;i++)sG.push(sbx(.32,2.1,.16,s*3.45,D2_+2,-6.8+i*1.95,'#f6f7fb'))}sBox(-3.6,3.6,4.7,5,D2_+1,D3,1);sG.push(sbx(7.2,.35,.3,0,D3-.2,4.85,'#f6f7fb'));for(let i=0;i<6;i++)sG.push(sbx(.13,2.1,.32,-3.5+i*1.4,D2_+2,4.85,'#f6f7fb'));
  sFl(-3.9,3.9,-7.3,5.7,D3+.15,'#cf2c1e',1);sG.push(sbx(7.9,.16,13.2,0,D3+.2,-.8,'#f3f5ff'),sbx(7.3,.3,.32,0,D2_-.05,4.9,'#cf2c1e'));
  // Schornstein, Mast, Radar
  sG.push([cyl(1,1.15,2.8,28),'#cf2c1e',M4(0,D3+1.5,-4.6,0,0,0,1,1,1.25)],[cyl(1.02,1.05,.6,28),'#fff',M4(0,D3+2,-4.6,0,0,0,1,1,1.25)],[cyl(1.03,1.03,.35,28),'#1c2442',M4(0,D3+2.85,-4.6,0,0,0,1,1,1.25)],[cyl(.09,.16,5,12),'#f6f7fb',M4(0,D3+2.7,1.5)],sbx(2.6,.08,.08,0,D3+3.6,1.5,'#f6f7fb'),[cyl(.04,.04,.4,8),'#fff',M4(1.8,D3+.8,-1)]);
  for(const[x,y,z,c]of[[0,D3+5.3,1.5,hdr(5,5,5)],[1.3,D3+3.7,1.5,hdr(.4,4,.6)],[-1.3,D3+3.7,1.5,hdr(5,.3,.3)]])sE.push([SPH,c,M4(x,y,z,0,0,0,.13)]);
  // Bullaugen und Fenster
  for(const s of[-1,1]){for(let i=0;i<9;i++)sE.push([cyl(.27,.27,.06,20),WARM,M4(s*5.12,2.3,-9.6+i*1.85,0,0,PI/2)]),sG.push([new T.TorusGeometry(.3,.05,8,22),'#ffd23d',M4(s*5.14,2.3,-9.6+i*1.85,0,PI/2)]);for(const z of[-5,-2.2,.6,3.2])sE.push(sbx(.36,.8,1.2,s*3.45,D1+2,z,WARM)),sG.push(sbx(.4,.1,1.4,s*3.45,D1+1.55,z,'#1c2442'),sbx(.4,.1,1.4,s*3.45,D1+2.45,z,'#1c2442'))}
  for(const[x,y,z]of[[0,3.75,-8.4],[.3,3.75,-2.5],[0,3.75,5.2],[0,7.45,-4.5],[0,7.45,2],[0,D3-.35,0]])sE.push([SPH,hdr(6,4,2),M4(x,y,z,0,0,0,.13)]),sG.push([new T.ConeGeometry(.32,.2,16,1,true),'#1c2442',M4(x,y+.12,z)]);
  // Maschinenraum
  sG.push(sbx(4.6,1.3,1.6,1.2,D0+.65,-9.1,'#2f7f5f'),sbx(4.8,.15,1.8,1.2,D0+1.35,-9.1,'#ffd23d'));sBox(-1.1,3.5,-9.9,-8.3,D0,D0+2.4);for(let i=0;i<5;i++)sG.push([cyl(.24,.28,.8,16),'#c9d1e2',M4(-.6+i*.9,D0+1.8,-9.1)]);for(let i=0;i<3;i++)sG.push([cyl(.11,.11,9,12),['#cf2c1e','#ffd23d','#8b93ad'][i],M4(0,3.55-i*.05,-10.1+i*.3,0,0,PI/2)]);sG.push([cyl(.32,.32,2.9,18),'#8b93ad',M4(3.9,2,-7.2)],[cyl(.4,.4,.16,18),'#cf2c1e',M4(3.9,2,-7.2)]);sBox(3.5,4.5,-7.7,-6.7,D0,3.4);
  sG.push(sbx(.6,.9,.6,-3.6,D0+.45,-9,'#1c2442'),[new T.TorusGeometry(.32,.05,8,26),'#ffd23d',M4(-4.42,D0+1.9,-9,0,PI/2)],[cyl(.3,.3,.04,24),'#fff',M4(-4.44,D0+1.9,-9,0,0,PI/2)]);sBox(-3.9,-3.3,-9.3,-8.7,D0,D0+1.6);
  // Kombüse
  sG.push(sbx(1.1,1,4.6,3.95,D0+.5,-3.4,'#c9d1e2'),sbx(1.15,.06,4.7,3.95,D0+1.03,-3.4,'#1c2442'),sbx(1.8,.1,2.1,1.5,D0+.9,-1.5,'#a8693c'));for(const a of[.75,2.25])for(const b of[-2.4,-.6])sG.push([cyl(.05,.05,.9,8),'#7a4630',M4(a,D0+.45,b)]);sBox(3.4,4.5,-5.7,-1.1,D0,D0+1.3,0,-1,1);sBox(.6,2.4,-2.55,-.45,D0,D0+1.3,0,-1,1);
  for(const z of[-4.8,-3.6]){sE.push([new T.TorusGeometry(.2,.03,6,20),hdr(4,.8,.15),M4(3.9,D0+1.09,z,PI/2)]);sG.push([cyl(.24,.21,.34,20),z<-4?'#cf2c1e':'#8b93ad',M4(3.9,D0+1.27,z)])}sG.push([cyl(.5,.42,1,22),'#a8693c',M4(3.9,D0+.5,.55)],[new T.TorusGeometry(.48,.04,8,26),'#ffd23d',M4(3.9,D0+.8,.55,PI/2)],[cyl(.46,.46,.05,22),'#9fd0ee',M4(3.9,D0+.98,.55)]);sBox(3.4,4.4,.05,1.05,D0,D0+1.2,0,-1,1);for(let i=0;i<4;i++)sG.push([sph(12,8),'#bfe9ff',M4(3.75+i%2*.3,D0+1.05,.4+(i>>1)*.3,i,i*1.3,0,.09,.13,.26)]);
  // Labor: Pult des Tauchroboters
  sG.push(sbx(1,1,2,-3.9,D0+.5,4.6,'#1c2442'),sbx(.7,.05,1.8,-3.75,D0+1.05,4.6,'#c9d1e2',0,0,-.25),sbx(.08,.8,1.4,-4.35,D0+1.7,4.6,'#1c2442'));sE.push(sbx(.03,.66,1.24,-4.29,D0+1.7,4.6,hdr(.1,.8,1)),[SPH,hdr(4,.3,.2),M4(-3.6,D0+1.12,4,0,0,0,.06)],[SPH,hdr(.4,4,.8),M4(-3.6,D0+1.12,4.3,0,0,0,.06)]);sBox(-4.4,-3.4,3.6,5.6,D0,D0+1.9,0,-1,1);
  // Kajüten: Tisch mit Mützenhaken
  sG.push(sbx(1.3,.09,1.3,-2.5,D1+.85,2,'#a8693c'),[cyl(.06,.2,.85,10),'#7a4630',M4(-2.5,D1+.42,2)]);sBox(-3.1,-1.9,1.4,2.6,D1,D1+1.2,0,-1,1);
  // Brücke: Pult, Sitz
  sG.push(sbx(5.6,.95,.8,-.4,D2_+.48,4.25,'#1c2442'),sbx(5.6,.06,.9,-.4,D2_+.98,4.2,'#30406e',.12));sBox(-3.2,2.4,3.8,4.7,D2_,D2_+1.3,0,-1,1);for(let i=0;i<14;i++)sE.push([SPH,BULB[i%5],M4(-2.9+i*.4,D2_+1.04,4.1+(i%3)*.15,0,0,0,.035)]);sE.push(sbx(1,.03,.6,1.4,D2_+1.03,4.2,hdr(.2,2.4,.7)));sG.push(sbx(.7,.12,.7,-1.9,D2_+.75,-.4,'#8e2743'),sbx(.7,.9,.12,-1.9,D2_+1.2,-.75,'#8e2743'),[cyl(.06,.25,.7,12),'#30364d',M4(-1.9,D2_+.35,-.4)]);
  // Vordeck: Hubschrauberkreis, Hubschrauber, Winde; Heck: Kisten
  sG.push([cyl(3,3,.03,48),'#2f6e50',M4(-.3,D1+.01,11.2)],[new T.TorusGeometry(2.8,.1,6,60),'#fff',M4(-.3,D1+.03,11.2,PI/2,0,0,1,1,.15)]);

  sG.push([cyl(.4,.5,.6,20),'#30364d',M4(0,D1+.3,14.9)],[cyl(.55,.55,.12,20),'#ffd23d',M4(0,D1+.65,14.9)]);sBox(-.5,.5,14.4,15.4,D1,D1+1);
  for(const[x,z,s,c]of[[4,-9.2,1.2,'#3f8fd0'],[4.1,-9.3,.8,'#ffb52e'],[-3.9,-9.4,1.3,'#a8693c'],[-4,6.4,1,'#a8693c']]){const y=c==='#ffb52e'?D1+1.2:D1;sG.push(...KIST(s,s,s,c,M4(x,y,z,0,.1)));if(y===D1)sBox(x-s/2,x+s/2,z-s/2,z+s/2,D1,D1+1.9)}
  // Ankerkette, Netz, Rettungsringe
  for(let i=0;i<15;i++)sG.push([new T.TorusGeometry(.15,.045,6,12),'#30364d',M4(-4.6+i*.055,-.9+i*.42,14.1-i*.02,0,i%2*PI/2,0,1,1.35,1)]);
  for(const s of[-1,1])for(const z of[-6,3])sG.push([new T.TorusGeometry(.34,.1,10,26),p=>floor(atan2(p.y-D1-1.6,p.z-z)/PI*4+8)%2?'#fff':'#ff5a1f',M4(s*3.68,D1+1.6,z,0,PI/2)]);
  sG.push(sbx(.16,2.4,.16,5,D1+1.2,-8.5,'#ffd23d'),sbx(2,.14,.14,5.8,D1+2.4,-8.5,'#ffd23d'));sBox(4.8,5.1,-8.6,-8.4,D1,D1+2);
  sG.push(...SCHX(D1,D2_,D3));
  shipG.add(mesh(merge(sG),SHM),mesh(merge(sE),GLOW,false));
  // Name am Rumpf
  const k=document.createElement('canvas');k.width=1024;k.height=160;const x=k.getContext('2d');x.font='120px "Lilita One",sans-serif';x.textAlign='center';x.fillStyle='#fff';x.fillText('POLARFUCHS',512,122);const tx_=new T.CanvasTexture(k);tx_.colorSpace=T.SRGBColorSpace;tx_.anisotropy=4;for(const s of[-1,1]){const m=new T.Mesh(new T.PlaneGeometry(7.4,1.15),new T.MeshBasicMaterial({map:tx_,transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));m.position.set(s*5.17,1.35,1);m.rotation.y=s*PI/2;shipG.add(m)}
}
// Bewegliche Teile
const sMk=(p,m=SHM)=>{const o=mesh(merge(p),m);shipG.add(o);return o};
const radar=sMk([sbx(2.2,.3,.16,0,0,0,'#fff'),[cyl(.06,.06,.4,8),'#8b93ad',M4(0,-.25,0)]]);radar.position.set(0,D3+4.7,1.5);
const rotr=new T.Group();
const helm=new T.Group();helm.add(mesh(merge([[new T.TorusGeometry(.42,.045,10,36),'#a8693c',M4()],[cyl(.09,.09,.12,16),'#ffd23d',M4(0,0,0,PI/2)],...[0,1,2,3].map(i=>[cyl(.028,.028,1.16,8),'#a8693c',M4(0,0,0,0,0,i*PI/4)])]),SHM));helm.position.set(0,D2_+1.05,3.66);helm.rotation.x=-.25;shipG.add(helm);
const lever=new T.Group();lever.add(mesh(merge([[cyl(.04,.05,.8,10),'#c9d1e2',M4(0,.4,0)],[SPH,'#cf2c1e',M4(0,.85,0,0,0,0,.12)]]),SHM));lever.position.set(-3.6,D0+.9,-9);shipG.add(lever);
const needle=sMk([sbx(.02,.26,.03,0,.12,0,'#cf2c1e')]);needle.position.set(-4.4,D0+1.9,-9);
const crane=new T.Group();crane.add(mesh(merge([[cyl(.45,.55,1,20),'#1c2442',M4(0,.5,0)],sbx(.9,1,1,0,1.5,0,'#ffb52e'),sbx(.3,.35,6,0,3.2,2.3,'#ffb52e',-.5),[cyl(.02,.02,3,5),'#1a1d2e',M4(0,3.1,4.9)],[new T.TorusGeometry(.2,.06,8,16,PI*1.5),'#1a1d2e',M4(0,1.5,4.9)]]),SHM));crane.position.set(3.1,D1,7.2);shipG.add(crane);sBox(2.5,3.7,6.6,7.8,D1,D1+2);
const boat=new T.Group();{const m=mesh(merge(BOOT()),SHM);boat.add(m);boat.position.set(-6.3,D1+.2,-1.8);shipG.add(boat)}
sMk([sbx(.1,1.9,.1,-5,D1+1,-.6,'#ffd23d'),sbx(1.6,.1,.1,-5.7,D1+2,-.6,'#ffd23d'),sbx(.1,1.9,.1,-5,D1+1,-3,'#ffd23d'),sbx(1.6,.1,.1,-5.7,D1+2,-3,'#ffd23d')]);
const net=sMk([[new T.SphereGeometry(.95,12,8,0,TAU,PI/2,PI/2),'#e8c79a',M4(0,.4,0)],[new T.TorusGeometry(.95,.05,6,24),'#a8693c',M4(0,.4,0,PI/2)]]);net.material=new T.MeshStandardMaterial({vertexColors:true,wireframe:true});net.position.set(6.4,-.9,-8.5);
const capHat=merge([[cyl(.33,.27,.16,28),'#f6f7fb',M4(0,1.4,0,-.08)],[cyl(.27,.28,.12,28),'#1c2442',M4(0,1.28,0,-.08)],[sph(20,8),'#0a0d1c',M4(0,1.24,.22,.25,0,0,.24,.03,.17)],[SPH,'#ffd23d',M4(0,1.31,.275,0,0,0,.055)],[new T.TorusGeometry(.28,.014,6,26),'#ffd23d',M4(0,1.23,.01,PI/2-.08)]]);SHARED.add(capHat);WEAR.push(capHat);
const hatO=new T.Group();{const m=mesh(capHat,SHINY);m.position.y=-1.2;hatO.add(m);hatO.position.set(-2.5,D1+.92,2);shipG.add(hatO)}
// Verwüstbares
const SP0=PROP.length,sProp=(k,x,z,y,w,d,h,parts,weg=1,mat=SHM)=>{const p={k,s:2,lx:x,lz:z,fy:y,x:0,z:0,br:0,weg,o:new T.Group()};PROP.push(p);sBox(x-w/2,x+w/2,z-d/2,z+d/2,y,y+h,0,PROP.length-1,h<1.7?1:0);p.o.position.set(x,y,z);p.o.add(mesh(merge(parts),mat));shipG.add(p.o);return p};
const spVal=sProp('v',-4.2,-7,D0,.6,1.4,2,[[cyl(.12,.12,1.9,12),'#cf2c1e',M4(-.05,.95,0)],[new T.TorusGeometry(.34,.06,8,24),'#ffd23d',M4(.12,1.3,0,0,PI/2)],[cyl(.03,.03,.66,6),'#ffd23d',M4(.12,1.3,0)],[cyl(.03,.03,.66,6),'#ffd23d',M4(.12,1.3,0,PI/2)]],0),
 spPot=sProp('t',4.1,-.6,D0,.7,.8,2.2,[...[.7,1.3,1.9].map(y=>sbx(.7,.05,.8,0,y,0,'#a8693c')),...[0,1,2,3,4,5].map(i=>[cyl(.16,.13,.22,16),TOYC[i%4],M4(0,.84+(i>>1)*.6,(i%2-.5)*.4)])]),
 spAqu=sProp('a',3.6,4.6,D0,1.5,2.8,2.1,[sbx(1.4,.7,2.7,0,.35,0,'#1c2442'),sbx(1.45,.08,2.75,0,1.95,0,'#1c2442'),...[-1,1].flatMap(a=>[-1,1].map(b=>sbx(.07,1.3,.07,a*.68,1.3,b*1.33,'#1c2442')))],0),
 spLab=sProp('l',.2,7.6,D0,2.2,.9,1.2,[sbx(2.2,.08,.9,0,.9,0,'#f4f6fb'),...[-1,1].map(s=>sbx(.08,.9,.8,s*1,.45,0,'#8b93ad'))],0),
 spBed=sProp('k',2.5,-5.4,D1,1.5,2.2,1.9,[sbx(1.4,.18,2.1,0,.5,0,'#a8693c'),sbx(1.4,.18,2.1,0,1.5,0,'#a8693c'),...[-1,1].flatMap(a=>[-1,1].map(b=>sbx(.09,1.9,.09,a*.66,.95,b*1,'#7a4630')))],0),
 spRad=sProp('r',-2.8,3.95,D1,.9,.8,1.3,[sbx(.8,.75,.6,0,.37,0,'#a8693c')],0),
 spBar=sProp('x',-3.5,8.6,D1,1.1,1.1,1.4,[[cyl(.45,.45,1.1,22),'#2f7bff',M4(0,.55,0)],[cyl(.47,.47,.09,22),'#fff',M4(0,.8,0)],[cyl(.47,.47,.09,22),'#fff',M4(0,.3,0)]]),
 spBa2=sProp('x',3.2,-13.6,D1,1.2,1.2,1.4,[[cyl(.45,.45,1.1,22),'#ffb52e',M4(-.2,.55,-.1)],[cyl(.47,.47,.09,22),'#1c2442',M4(-.2,.8,-.1)]]);
const topOf=(p,parts,m=SHINY)=>{const o=mesh(merge(parts),m);p.o.add(o);p.top=o;return o};
topOf(spBed,[[sph(16,12),'#fff',M4(0,.72,.7,0,0,0,.5,.13,.25)],[sph(16,12),'#fff',M4(0,1.72,.7,0,0,0,.5,.13,.25)],sbx(1.3,.16,1.4,0,.66,-.3,'#2f7bff'),sbx(1.3,.16,1.4,0,1.66,-.3,'#cf2c1e')],SHM);
topOf(spLab,[0,1,2,3,4].flatMap(i=>[[cyl(.08,.13,.3,16),['#5dffb0','#ff6fae','#6fc6ff','#ffd23d','#b07bff'][i],M4(-.8+i*.4,1.09,0)],[cyl(.04,.04,.14,10),'#e8f4ff',M4(-.8+i*.4,1.3,0)]]));
topOf(spRad,[[RBX(.62,.4,.26),'#22a86b',M4(0,.95,0)],[cyl(.12,.12,.05,18),'#1a1d2e',M4(-.14,.95,-.15,PI/2)],[cyl(.01,.01,.5,5),'#fff',M4(.25,1.3,0,0,0,-.3)]]);
const aqW=new T.Mesh(new T.BoxGeometry(1.32,1.15,2.6),new T.MeshStandardMaterial({color:'#4fd0e8',transparent:true,opacity:.42,roughness:.05,depthWrite:false}));aqW.position.set(0,1.29,0);spAqu.o.add(aqW);const aqF=[0,1,2,3,4].map(i=>{const m=mesh(FISHG,SHINY,false);m.scale.setScalar(.6);spAqu.o.add(m);return m});
const sBroken=()=>PROP.reduce((n,p)=>n+(p.s===2&&p.k!=='r'&&p.br>0?1:0),0),SFULL=6;

// Kielwasser
const wakeU={t:U.t,v:{value:0}},wake=new T.Mesh(new T.PlaneGeometry(30,64,1,1).rotateX(-PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:wakeU,vertexShader:'varying vec2 p;void main(){p=vec2(position.x,-position.z+32.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 p;uniform float t,v;${NOI}void main(){float d=p.y;float x=abs(p.x);float n=fbm(vec2(p.x*.9,d*.5+t*v*.5));float c=smoothstep(3.6+d*.03,1.,x)*smoothstep(.36,.68,n+.14*(1.-d/64.));float w=3.8+d*.17;float s=smoothstep(1.1+d*.015,0.,abs(x-w))*smoothstep(.3,.62,n);float a=(c*.85+s*.7)*smoothstep(64.,20.,d)*smoothstep(0.,2.,d)*clamp(v/4.,0.,1.);gl_FragColor=vec4(.92,.93,.98,a*.62);}`}));
wake.position.set(0,.09,-32-16);wake.renderOrder=3;shipG.add(only1(wake));

// ───────── Packeis ─────────
const FLO=[],flN=78,flM=(()=>{const g=new T.CylinderGeometry(1,.86,1,9,2),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=atan2(p.getZ(i),p.getX(i)),k=hypot(p.getX(i),p.getZ(i))>.1?1+.13*sin(a*3+1)+.09*cos(a*5):1;p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}g.computeVertexNormals();const m=new T.InstancedMesh(merge([[g,'#eaf4ff']]),BERG,flN);m.frustumCulled=false;m.castShadow=m.receiveShadow=true;scene.add(m);return m})();
{const r=rng(77);for(let k=0;k<4000&&FLO.length<flN;k++){const b=FLO.length<50,a=b?1.15+r()*1.25:2.75+r()*.6,q=b?121+r()*25:coast(a)+28+r()*20,x=cos(a)*q,z=sin(a)*q,R=1.5+r()*r()*3.2;if(FLO.some(f=>hypot(f.bx-x,f.bz-z)<f.r+R+.25))continue;FLO.push({bx:x,bz:z,x,z,r:R,vx:0,vz:0,yaw:r()*6,ph:r()*9,t:0})}}
const flTop=f=>.3+sin(now*.8+f.ph)*.05;
function floeAt(x,z,y){if(y>4||x*x+z*z<8100)return-99;for(const f of FLO)if((x-f.x)**2+(z-f.z)**2<(f.r*.97)**2){const h=flTop(f);if(h<=y+.75)return h}return-99}
let crT=0;
function floeTick(dt){
  const near=near2({x:SH.x,z:SH.z})<40000;FLO.forEach((f,i)=>{const ox=f.x,oz=f.z;let push=0;if(nearS(f.x,f.z,30)){const[a,b]=toL(f.x,f.z),w=hullW(clamp(b,-18,18.2))+f.r*.9;if(b>-19-f.r&&b<18.5+f.r&&abs(a)<w){const s=a<0?-1:1,[dx,dz]=rotW(s,.25),k=(w-abs(a))*5;f.vx+=dx*k*dt*4;f.vz+=dz*k*dt*4;const q=min(w-abs(a),dt*5);f.x+=dx*q;f.z+=dz*q;push=1;f.t=1.5}}
    if(!push&&f.t<=0){f.vx+=(f.bx-f.x)*dt*.05;f.vz+=(f.bz-f.z)*dt*.05}f.t-=dt;const m=exp(-dt*.7);f.vx*=m;f.vz*=m;f.x+=f.vx*dt;f.z+=f.vz*dt;
    if(play&&(P.mode===0||P.mode===1)&&!P.ab&&P.y<1&&P.y>-.1&&hypot(P.x-ox,P.z-oz)<f.r){P.x+=f.x-ox;P.z+=f.z-oz}
    if(push&&near){if(Math.random()<.25)puff(f.x,.4,f.z,2,3,3);if(now>crT){crT=now+.3;sfxAt('eisbr',f.x,f.z,80)}}
    const tl=push?.12:.025;D.position.set(f.x,flTop(f)-.5,f.z);D.rotation.set(sin(now*.9+f.ph)*tl,f.yaw+(f.x-f.bx)*.03,cos(now*.8+f.ph)*tl);D.scale.set(f.r,1,f.r);D.updateMatrix();flM.setMatrixAt(i,D.matrix)});flM.instanceMatrix.needsUpdate=true;
}

// ───────── Kurs ─────────
const SPTS=(()=>{const p=[],q=(a,r)=>p.push(new V3(cos(a)*r,0,sin(a)*r));for(let a=.36;a<=3.46;a+=.155)q(a,coast(a)*.6+38.5+26);const r1=coast(3.5)*.6+64.5;q(3.6,lerp(r1,136,.28));q(3.64,lerp(r1,136,.62));for(let a=3.5;a>=.32;a-=.155)q(a,136);const r0=coast(.3)*.6+64.5;q(.17,lerp(r0,136,.66));q(.2,lerp(r0,136,.26));return new T.CatmullRomCurve3(p,true,'centripetal').getSpacedPoints(420).slice(0,420)})();
const SN_=420,nearI=(x,z,c=-1)=>{let b=0,bd=1e9;for(let k=0;k<SN_;k++){if(c>=0){const d=((k-c)%SN_+SN_)%SN_;if(d>24&&d<SN_-8)continue}const d=(SPTS[k].x-x)**2+(SPTS[k].z-z)**2;if(d<bd){bd=d;b=k}}return b};
const STOPS=[1.9,3.44,.42].map(a=>nearI(cos(a)*(coast(a)*.6+64.5),sin(a)*(coast(a)*.6+64.5))).sort((a,b)=>a-b);
{const i=(STOPS[0]+SN_-30)%SN_;Object.assign(SH,{x:SPTS[i].x,z:SPTS[i].z,yaw:atan2(SPTS[(i+3)%SN_].x-SPTS[i].x,SPTS[(i+3)%SN_].z-SPTS[i].z),i,v:4})}
const helmsman=()=>{if(P.mode===13)return[I.x,I.y];for(const r of remotes.values())if(r.mode===13&&r.hl)return r.hl;return null};
function shipHost(dt){
  SH.steam=max(0,SH.steam-dt);const h=helmsman(),ang=atan2(SH.z,SH.x),A=ang<-1.6?ang+TAU:ang,R=hypot(SH.x,SH.z),ok=A>.1&&A<3.72&&R<141&&R>coast(ang)+17;let vt=SH.steam>0?11:5.2,tn=0;
  const man=h&&SH.steam>0;if(man)SH.man=now+1;
  if(man&&ok){tn=-h[0]*.42;vt=3+max(-.3,h[1])*10;SH.hold=0;SH.i=nearI(SH.x,SH.z)}
  else{SH.i=nearI(SH.x,SH.z,now<SH.man+.5||hypot(SPTS[SH.i].x-SH.x,SPTS[SH.i].z-SH.z)>14?-1:SH.i);const q=SPTS[(SH.i+7)%SN_],e=adiff(atan2(q.x-SH.x,q.z-SH.z),SH.yaw);tn=clamp(e*1.3,-.4,.4);if(abs(e)>.3)vt*=.62;
    if(!SH.steam)for(const s of STOPS){const d=((s-SH.i)%SN_+SN_)%SN_;if(d<11&&now>SH.nst){vt=min(vt,.7+d*.42);if(d<=1){SH.hold=42;SH.nst=now+75}}}
    if(SH.hold>0){SH.hold-=dt;vt=0;tn=0}}
  SH.v=lerp(SH.v,vt,1-exp(-dt*(vt<SH.v?.8:.45)));SH.yaw+=tn*dt*min(1,.25+SH.v/5);const X=SH.x+sin(SH.yaw)*SH.v*dt,Z=SH.z+cos(SH.yaw)*SH.v*dt;
  if(max(H(X+sin(SH.yaw)*19,Z+cos(SH.yaw)*19),H(X+cos(SH.yaw)*6,Z-sin(SH.yaw)*6),H(X-cos(SH.yaw)*6,Z+sin(SH.yaw)*6))<-2.7){SH.x=X;SH.z=Z}else{SH.v=.5;const[a,b]=grad(X+sin(SH.yaw)*14,Z+cos(SH.yaw)*14),l=hypot(a,b)||1;SH.x-=a/l*dt*2.5;SH.z-=b/l*dt*2.5;SH.yaw+=adiff(atan2(-a,-b),SH.yaw)*dt*.5}
}
const moved=(o,v)=>{const[a,b]=toL(o.x,o.z,SH.old);[o.x,o.z]=toW(a,b);if(v){[o.vx,o.vz]=[rotW(o.vx||0,o.vz||0,SH.yaw-SH.old.yaw)][0]}};
let hornT=0,lastHold=0;
function shipMove(dt){
  SH.old={x:SH.x,z:SH.z,yaw:SH.yaw};
  if(ygSchiff(dt));else if(NET.host)shipHost(dt);else{const h=NET.room&&NET.room.peers().find(p=>p.peer===NET.hostId),a=h&&h.presence.sh;if(Array.isArray(a)&&a!==SH.la){SH.la=a;SH.T={x:num(a[0],-170,170),z:num(a[1],-170,170),yaw:num(a[2],-9,9)};SH.v=num(a[3],-3,16);SH.hold=num(a[4],0,60);SH.steam=num(a[5],0,60);SH.i=num(a[6],0,SN_-1)|0}
    const t=SH.T;if(t){t.x+=sin(t.yaw)*SH.v*dt;t.z+=cos(t.yaw)*SH.v*dt;const k=hypot(t.x-SH.x,t.z-SH.z)>14?1:1-exp(-dt*3);SH.x=lerp(SH.x,t.x,k);SH.z=lerp(SH.z,t.z,k);SH.yaw+=adiff(t.yaw,SH.yaw)*k}}
  U.shp.value.set(SH.x,SH.z,cos(SH.yaw),sin(SH.yaw));const dy=SH.yaw-SH.old.yaw;
  if(play&&P.ab){moved(P,1);P.yaw+=dy;camYaw+=dy;moved(cam.position)}
  for(const r of remotes.values())if(r.ab){moved(r);r.yaw+=dy}
  for(const L of[cf,fly,sb,he])for(const f of L)if(f.t>0&&nearS(f.x,f.z)){const[a,b]=toL(f.x,f.z,SH.old);if(inShip(a,f.y,b))moved(f)}
  for(let i=0;i<PN;i++)if(PA.l[i]>0&&PA.p[i*3+1]>.6&&nearS(PA.p[i*3],PA.p[i*3+2],20)){const o={x:PA.p[i*3],z:PA.p[i*3+2]};const[a,b]=toL(o.x,o.z,SH.old);if(inShip(a,PA.p[i*3+1],b)&&PA.p[i*3+1]<D3){moved(o);PA.p[i*3]=o.x;PA.p[i*3+2]=o.z}}
  for(let i=SP0;i<PROP.length;i++){const p=PROP[i];if(p.s===2)[p.x,p.z]=toW(p.lx,p.lz)}
  for(const o of CREW){[o.x,o.z]=toW(o.l.x,o.l.z);o.y=o.l.y;o.yaw=o.lyaw+SH.yaw}
  if((SH.hold>0)!==(lastHold>0)){horn(.7)}lastHold=SH.hold;
  
}

function horn(){sfxAt('horn',SH.x,SH.z,210,1.5);puff(...(([a,b])=>[a,D3+3,b])(toW(0,2)),18,2,4,-1,1.6)}

// ───────── Besatzung ─────────
const SNO=[[-2.4,D0,-7.5],[0,D0,-6.3],[-.4,D0,-5.3],[-.5,D0,-1.5],[0,D0,1.5],[0,D0,4.2],[-2.35,D0,-5.75],[-2.35,D1,.9],[0,D1,1],[0,D1,4.9],[-1.6,D1,7.2],[1.9,D1,11],[0,D1,-5],[0,D1,-6.9],[0,D1,-8.7],[2.35,D1,3.5],[2.35,D2_,-3.6],[-.9,D2_,-3.4],[-.9,D2_,2],[-4.32,D1,-1],[-4.32,D1,5.2],[-4.32,D1,-7.6],[-2.9,D1,12],[4.32,D1,-1],[4.32,D1,5.4],[4.32,D1,-7.6]].map(([x,y,z])=>({x,y,z}));
const SED=[[0,1],[1,2],[2,3],[3,4],[4,5],[2,6],[1,6],[6,7],[7,8],[8,9],[9,10],[10,11],[8,12],[12,13],[13,14],[8,15],[9,15],[15,16],[16,17],[17,18],[10,20],[20,19],[19,21],[21,14],[10,22],[23,24],[24,11],[24,10],[23,25],[25,14]],SAD=SNO.map((_,i)=>SED.flatMap(([a,b])=>a===i?[b]:b===i?[a]:[]));
const sClear=(a,b)=>{const n=max(1,Math.ceil(hypot(b.x-a.x,b.z-a.z)/.3));let y=a.y;for(let i=1;i<=n;i++){const x=lerp(a.x,b.x,i/n),z=lerp(a.z,b.z,i/n),g=sgl(x,z,y+.1);if(abs(g-y)>.6||SB.some(q=>!(q.p>=0&&PROP[q.p].br&&PROP[q.p].weg)&&x>q.x0-.3&&x<q.x1+.3&&z>q.z0-.3&&z<q.z1+.3&&y+.9>q.y0&&y+.15<q.y1))return false;y=g}return abs(y-b.y)<.8};
function crewStep(o,t,v,dt){ // t: Ziel an Bord
  const l=o.l;if(!(o.rt>now&&o.wp)){o.rt=now+.22;if(abs(t.y-l.y)<1.4&&sClear(l,t))o.wp=t;else{const nn=(q,vis)=>{let b=-1,bd=1e9;SNO.forEach((n,i)=>{const d=hypot(n.x-q.x,n.z-q.z)+abs(n.y-q.y)*3;if(d<bd&&(!vis||sClear(q,n))){bd=d;b=i}});return b};let a=nn(l,1);if(a<0)a=nn(l,0);const e=nn(t,0),from={[e]:-1},Q_=[e];while(Q_.length){const c=Q_.shift();if(c===a)break;for(const n of SAD[c])if(!(n in from)){from[n]=c;Q_.push(n)}}
      const pth=[a];while(from[pth.at(-1)]>=0)pth.push(from[pth.at(-1)]);let w=SNO[a];for(const n of pth.slice(0,5))if(sClear(l,SNO[n]))w=SNO[n];o.wp=w}}
  const a=atan2(o.wp.x-l.x,o.wp.z-l.z);o.lyaw+=adiff(a,o.lyaw)*min(1,dt*9);const d=hypot(o.wp.x-l.x,o.wp.z-l.z);o.sp=v;if(d>.05){l.x+=sin(a)*min(d,v*dt);l.z+=cos(a)*min(d,v*dt)}l.vx=l.vz=0;sCollide(l,.33);const g=sgl(l.x,l.z,l.y+.1);if(g>-50)l.y=g;return hypot(t.x-l.x,t.z-l.z)+(abs(t.y-l.y)>1.4?9:0)}
const CREW=[['Kapitänin Runa',4,17,[17,18,16],4.3,8.5,6],['Bolle',5,0,[0,1,2],3.7,4.6,2.6],['Urs',6,3,[2,3,3,4],5,11,2],['Jonte',7,14,[14,13,21,25,10,22,11,19,23],4.3,9.5,2.4]].map(([n,h,nd,pat,v,see,dz],i)=>{
  const s=SNO[nd],o={i:NPC.length,k:'c',n,home:nd,pat,sv:v,see,dz,l:{x:s.x,y:s.y,z:s.z,vx:0,vy:0,vz:0},lyaw:i,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,st:0,t:i,sp:0,slap:0,c:0,tg:0,ph:0,pitch:0,cn:0,seen:-9,ls:0},Hm=HUM[h];
  const g=o.o=new T.Group(),b=o.b=new T.Group();g.add(b);b.add(mesh(Hm.b));o.p=[[Hm.a,.325,1.36],[Hm.a,-.325,1.36],[Hm.l,.15,.68],[Hm.l,-.15,.68]].map(([q,x,y])=>{const m=mesh(q);m.position.set(x,y,0);b.add(m);return m});o.cm=new T.Group();o.fl=new T.Group();b.add(o.cm,o.fl);g.scale.setScalar(1.06);scene.add(g);o.lb=label(n,'#ffdcd0');scene.add(o.lb);o.ex=label('!','#ff3b4e');o.ex.scale.set(6,1.2,1);o.ex.visible=false;scene.add(o.ex);NPC.push(o);return o});
function crewSlap(o,dx,dz,pw){const[a,b]=rotL(dx,dz);o.st=2;o.t=o.dz;o.tg=0;o.l.vx=a*pw*.7;o.l.vz=b*pw*.7;o.cn=now+o.dz+.6}
function crewAI(o,pl,dt){
  const l=o.l;if(o.st===1&&!o.gt&&!(o.at>now))o.st=0;if(!o.lt)o.tg=0;if(o.st===4&&!o.tg)o.st=0;if(o.st===2){const f=exp(-dt*2.2);l.vx*=f;l.vz*=f;l.x+=l.vx*dt;l.z+=l.vz*dt;sCollide(l,.35,1);const g=sgl(l.x,l.z,l.y+.1);if(g>-50)l.y=g;else{Object.assign(l,SNO[o.home],{vx:0,vz:0})}o.sp=hypot(l.vx,l.vz);if(o.t<0){o.st=0;o.t=.6}return}
  if(spRad.br>now){o.st=7;o.sp=0;o.t=.4;return}if(o.st===7)o.st=0;
  let q=null,bd=99;if(now>o.cn)for(const p of pl){if(!p.ab||p.pk||[3,5,6,7,8,9,11,12].includes(p.mode))continue;const[a,b]=toL(p.x,p.z),t={x:a,y:p.y,z:b},mine=p.id===o.tg;if(abs(p.y-l.y)>(mine?3:1.9))continue;const dx=a-l.x,dz=b-l.z,d=hypot(dx,dz)||1,cone=(dx*sin(o.lyaw)+dz*cos(o.lyaw))/d;
    if((d<2.4-(p.sl||0)*.5||d<(mine?o.see+3:o.see-(p.sl||0)*2)&&(cone>.3||mine))&&sLos(l,t)&&d<bd){bd=d;q=p;o.lt=t}}
  if(q){if(!o.tg){o.st=4;o.t=.4}o.tg=q.id;o.seen=now}
  if(o.tg){o.st=4;if(o.t>0){o.sp=0;o.lyaw+=adiff(atan2(o.lt.x-l.x,o.lt.z-l.z),o.lyaw)*min(1,dt*10);return}if(now-o.seen>4){o.tg=0;o.st=0;o.t=1;return}
    crewStep(o,o.lt,o.sv,dt);if(q&&hypot(o.lt.x-l.x,o.lt.z-l.z)<1.05&&abs(o.lt.y-l.y)<1.2){act('boot',q.id,o.i);o.tg=0;o.st=0;o.t=1.6;o.cn=now+4;o.sp=0}return}
  if(o.at>now){o.st=1;if(crewStep(o,o.al,3.3,dt)<1.8){o.at=0;o.st=0;o.t=2}return}
  if(o.st===1){if(crewStep(o,o.gt,1.5,dt)<.6||o.t<-26){o.st=0;o.t=1.5+Math.random()*4}}else{o.sp=0;o.lyaw+=sin(now*.9+o.i)*dt*.7;if(o.t<0){o.st=1;o.t=0;o.gt=SNO[pick(o.pat)]}}
}

// ───────── Spieler an Bord ─────────
function boardCheck(){ // nach der Bewegung: gehört der Spieler zum Schiff?
  if(P.mode>25&&P.mode!==68||P.mode===3||P.mode===6||P.mode===8||P.mode===5&&!P.ab){P.ab=0;return}const[a,b]=toL(P.x,P.z),was=P.ab,vx=sin(SH.yaw)*SH.v,vz=cos(SH.yaw)*SH.v;P.ab=P.mode>10&&P.mode<14||nearS(P.x,P.z)&&inShip(a,P.y,b)&&(was||P.y>=sgl(a,b,P.y+.3)-.1&&sgl(a,b,P.y+.6)>-50)?1:0;
  if(P.ab&&!was){P.vx-=vx;P.vz-=vz;inc('bord')}else if(!P.ab&&was){P.vx+=vx;P.vz+=vz}
}
function pin(x,y,z,yaw){[P.x,P.z]=toW(x,z);P.y=y;P.yaw=SH.yaw+yaw;P.vx=P.vy=P.vz=P.sp=0}
function shipModes(dt){
  if(P.mode===11){const c=P.cl;c.t+=dt/c.d;const t=min(1,c.t),k=t*t*(3-2*t);pin(lerp(c.a[0],c.b[0],k),lerp(c.a[1],c.b[1],k)+sin(t*PI)*c.h,lerp(c.a[2],c.b[2],k),c.yaw);P.sp=2;if(c.t>=1){P.mode=0;P.ab=1;gain(6)}}
  else if(P.mode===12){pin(-6.3,D1+.62+sin(now*2)*.05,-1.8,PI/2+sin(now)*.2);P.fr=max(0,P.fr-dt*.7)}
  else if(P.mode===13){pin(0,D2_,3.0,0);if(I.jp||I.dp){P.mode=0;SFX.no()}}
}
function wig2(){if(now<(P.wl||0))return;P.wl=now+.05;P.wg=now+.18;P.fr+=1;SFX.stone();tone(300,200,.06,.2,'square');if(P.fr>=needW()){P.mode=4;P.car=0;P.pk=now+9;const[a,b]=rotW(-6,0);P.vx=a;P.vz=b;P.vy=4;P.ab=0;toAir(1.2);P.launch=true;act('bootlos');SFX.up();inc('boot');gain(18)}}
const lAt=(x,y,z,r=1.45)=>{const[a,b]=toL(P.x,P.z);return hypot(a-x,b-z)<r&&abs(P.y-y)<1.3};let bfT=0;
function shipCtx(){
  if(P.mode===13)return{t:'los',f:()=>{P.mode=0}};if(!nearS(P.x,P.z,30))return null;
  if(P.mode===3){if(lAt(-5,-.6,13.6,2.7))return{t:'kette',f:()=>{P.mode=11;P.cl={a:[-4.7,-.3,13.9],b:[-2.4,D1,13.2],t:0,d:2.2,h:.9,yaw:PI/2};SFX.stone()}};if(lAt(6.6,-.6,-8.5,3))return{t:'netz',f:()=>{P.mode=11;P.cl={a:[6.4,-.3,-8.5],b:[3.4,D1,-7.4],t:0,d:3,h:2.4,yaw:-PI/2,net:1};SFX.squawk();act('netz')}};return null}
  if(P.mode!==0||!P.ab)return null;
  if(lAt(-3.1,D0,-8.7))return{t:'dampf',h:.7,f:()=>{act('dampf');inc('dampf');gain(12)}};
  if(lAt(-2.4,D2_,3.1,1.1))return{t:'horn',f:()=>{act('horn');inc('horn');gain(5)}};
  if(lAt(0,D2_,2.9,1.1)&&!helmsman())return{t:'ruder',f:()=>{P.mode=13;inc('ruder');SFX.gate()}};
  if(lAt(-3,D0,4.6)&&!(P.dr))return{t:'robo',f:startSub};
  if(lAt(3.1,D0,.6)&&S.fi<capFi()&&now>bfT)return{t:'fisch',f:()=>{bfT=now+5;S.fi++;inc('fisch2');gain(5);SFX.fish();dirty=true}};
  if(S.wear!==6&&lAt(-2.5,D1,2,1.6))return{t:'hut',h:.7,f:()=>{S.wear=6;inc('hut');gain(16);SFX.gate();dirty=true}};
  if(lAt(2.7,D1,8.6,1.7)&&now>SH.kr+6)return{t:'kran',f:()=>{act('kran');P.flg=now+.75;SFX.jump()}};
  return null;
}
SH.kr=-99;SH.nt=-99;
// Tauchroboter: wie die Drohne, aber unter Wasser
const SUBG=merge([[sph(24,18),'#ffb52e',M4(0,.3,0,0,0,0,.42,.36,.6)],[sph(18,14),'#8fdcff',M4(0,.34,.42,0,0,0,.25,.23,.25)],[SPH,hdr(8,7,5),M4(.25,.08,.5,0,0,0,.07)],[SPH,hdr(8,7,5),M4(-.25,.08,.5,0,0,0,.07)],...[-1,1].flatMap(s=>[[cyl(.13,.13,.7,14),'#cf2c1e',M4(s*.45,.55,0,PI/2)],[new T.TorusGeometry(.15,.03,6,18),'#30364d',M4(s*.45,.2,-.5)],[cyl(.03,.03,.5,6),'#c9d1e2',M4(s*.28,.02,.75,PI/2,0,s*.2)]])]);SHARED.add(SUBG);
const subO=mesh(SUBG,SHINY);subO.scale.setScalar(1.2);subO.visible=false;scene.add(subO);
function startSub(){const[x,z]=toW(-9,2);P.mode=10;P.dr={sub:1,x,y:-1.6,z,vx:0,vy:-1,vz:0,yaw:SH.yaw-PI/2,b:75};P.vx=P.vz=P.sp=0;inc('robo');SFX.splash();dirty=true}

// ───────── Ereignisse ─────────
const ev4=onEvent;
onEvent=(e,by)=>{
  const[k,a,b]=e,mine=by===NET.me;
  if(k==='dampf'){if(NET.host){SH.steam=46;SH.hold=0;SH.nst=now+20}SH.lv=now;hiss(3000,1.2,hypot(P.x-SH.x,P.z-SH.z)<40?.5:.02,.5,900)}
  else if(k==='horn'){horn();if(NET.host)for(const o of NPC)if((o.k==='s'||o.k==='p')&&o.st!==2&&hypot(o.x-SH.x,o.z-SH.z)<120){o.st=2;o.t=.5;o.vx=(Math.random()-.5)*5;o.vz=(Math.random()-.5)*5;o.vy=6;o.y+=.1;o.ang=null}}
  else if(k==='kran')SH.kr=now;else if(k==='netz')SH.nt=now;else if(k==='bootlos')SH.bt=now;
  else if(k==='boot'){if(a===NET.me&&play&&P.ab&&P.pk<now&&P.mode!==12&&P.mode!==11){SFX.squawk();if(P.dr)endDrone();P.mode=12;P.car=0;P.fr=0;P.ride=null;P.vx=P.vy=P.vz=0;P.roll=P.pitch=0;$('fade').style.opacity=1;setTimeout(()=>$('fade').style.opacity=0,350);inc('kbo');if(S.fi){S.fi=max(0,S.fi-1)}dirty=true}}
  else if(k==='chaos'){const p=PROP[num(a,0,PROP.length-1,-1)|0],w=p&&!p.br;ev4(e,by);if(w&&p.s===2)shipBreak(p,by)}
  else ev4(e,by);
};
function shipBreak(p,by){
  const d=hypot(P.x-p.x,P.z-p.z),near=d<40;if(p===spRad){p.br=now+14;return}
  if(NET.host)for(const o of CREW)if(o.n!=='Bolle'&&!o.tg&&o.st!==2&&abs(o.l.y-p.fy)<4.2){o.at=now+10;o.al={x:p.lx*.55,y:p.fy,z:p.lz}}
  if(!near)return;if(p===spBed)for(let k=0;k<40;k++){const j=cfI=(cfI+1)%CFN,a=Math.random()*TAU;cf[j]={x:p.x,y:p.fy+1.2,z:p.z,vx:cos(a)*3,vy:2+Math.random()*4,vz:sin(a)*3,t:4+Math.random()*2,r:Math.random()*9}}else confetti(p.x,p.fy+1.2,p.z,14,4);
  if(p===spAqu){SFX.splash();puff(p.x,p.fy+1.4,p.z,40,5,4)}if(p===spVal)hiss(2600,1.5,.5,.5,700);if(p===spLab)SFX.zapp();
  if(by===NET.me&&p===spAqu){S.fi=min(capFi(),S.fi+2);SFX.fish()}
  if(sBroken()===SFULL){horn();if(by===NET.me||P.ab){inc('sfull');gain(130)}}
}
function slapShip(){if(!P.ab)return false;const[a,b]=toL(P.x,P.z),y=P.yaw-SH.yaw;let q=null,bd=1.35;for(const s of SB)if(s.p>=0&&!PROP[s.p].br&&abs(P.y-PROP[s.p].fy)<1.6){const cx=clamp(a,s.x0,s.x1)-a,cz=clamp(b,s.z0,s.z1)-b,d=hypot(cx,cz);if(d<bd&&(cx*sin(y)+cz*cos(y))/(d||1)>.2){bd=d;q=s}}if(q){act('chaos',q.p);return true}return false}

// ───────── Darstellung ─────────
function drawShip(dt){
  if(P.flg&&now>P.flg){P.flg=0;if(P.ab&&P.mode<3){P.vy=17;const[a,b]=rotW((Math.random()-.5)*3,7);P.vx=a;P.vz=b;P.y+=.2;toAir(.9);P.launch=true;SFX.up()}}
  shipG.position.set(SH.x,0,SH.z);shipG.rotation.y=SH.yaw;const near=near2({x:SH.x,z:SH.z})<22000;wakeU.v.value=max(0,SH.v);
  if(near){radar.rotation.y=now*1.6;rotr.rotation.y=now*(SH.steam>0?14:.7);helm.rotation.z=lerp(helm.rotation.z,(helmsman()?.[0]||sin(now*.3)*.3)*-2.4,dt*3);lever.rotation.z=lerp(lever.rotation.z,SH.steam>0?-.75:.6,dt*6);needle.rotation.x=lerp(needle.rotation.x,SH.steam>0?1.9*(SH.steam/46)+sin(now*21)*.08:-1.9,dt*4);
    const kr=now-SH.kr;crane.rotation.y=PI*.9+(kr<2.2?-sin(min(1,kr/.75)*PI/2)*2.4*sst(2.2,1.2,kr):sin(now*.2)*.12);const nt=now-SH.nt;net.position.y=nt<3?lerp(-.7,D1+1,sst(0,3,nt)):-.9+sin(now*1.3)*.08;net.position.x=nt<3?lerp(6.4,4.6,sst(1.5,3,nt)):6.4;
    const bt=now-SH.bt;boat.position.y=D1+.2-(bt<9?(bt<1?bt*bt*5.4:max(0,5.4-(bt-1)*.68)):0);boat.rotation.z=sin(now*1.4)*.03;hatO.visible=S.wear!==6;
    for(let i=SP0;i<PROP.length;i++){const p=PROP[i];if(p.s!==2)continue;if(p.br&&now>p.br){p.br=0;puff(p.x,p.fy+1,p.z,8,2,3)}const b=p.br>0;if(p.weg)p.o.visible=!b;else if(p===spRad)p.top.position.y=b?abs(sin(now*7.6))*.2:0;else if(p.top)p.top.visible=!b;if(p===spVal&&b&&Math.random()<dt*24){const[x,z]=toW(-3.9,-7);puff(x,D0+1.4,z,3,2.4,2,-1,1)}}
    aqW.scale.y=lerp(aqW.scale.y,spAqu.br?.08:1,dt*3);aqW.position.y=.72+.57*aqW.scale.y;aqF.forEach((m,i)=>{m.visible=!spAqu.br;const a=now*(.5+i*.13)+i*1.7;m.position.set(cos(a)*.36,1.05+i*.13,sin(a)*.95);m.rotation.y=atan2(-sin(a)*.36,cos(a)*.95)});
    if(Math.random()<dt*(SH.steam>0?26:5)){const[x,z]=toW(0,-4.6);puff(x,D3+3.4,z,1,.6,SH.steam>0?5:2.4,-.6,3)}
    if(SH.v>1&&Math.random()<SH.v*dt*7)for(const s of[-1,1]){const[x,z]=toW(s*(1.4+Math.random()*2.2),16-Math.random()*4);puff(x,.2,z,1,2.6,1.4+SH.v*.35)}
  }
  for(const o of CREW){[o.x,o.z]=toW(o.l.x,o.l.z);o.y=o.l.y;o.yaw=o.lyaw+SH.yaw}
  subO.visible=!!(P.dr&&P.dr.sub);if(subO.visible){drMine.visible=false;subO.position.set(P.dr.x,P.dr.y,P.dr.z);subO.rotation.set(clamp(-P.dr.vy*.06,-.4,.4),P.dr.yaw,0,'YXZ');if(Math.random()<dt*9)puff(P.dr.x,P.dr.y+.5,P.dr.z,1,.5,1.2,-3,2)}
}

// ───────── Körper: Pinguine und Robben stossen zusammen, Gleitende wie Billardkugeln ─────────
const slidP=()=>P.mode===1&&hypot(P.vx,P.vz)>2.4||P.mode===2||P.mode===4||P.mode===5,bRad=o=>o===P?.48*scl():o.k==='s'?.9:o.k==='p'?.48:.46,bMas=o=>o===P?.6+.4*scl()+attr('spk')*.12:o.k==='s'?2.2:1,bUp=o=>o.k?o.st===2:o.mode===1&&o.sp>2.4||o.mode===2||o.mode===4||o.mode===5;
const hitT=new Map(),pKey=(a,b)=>a<b?a+'|'+b:b+'|'+a,bHot=k=>(hitT.get(k)||0)>now,bId=o=>o.k?'#'+o.i:o.id;
function bVel(o,dt){if(o.bt&&now-o.bt<.2){const k=1-exp(-dt*14),l=hypot(o.x-o.bx,o.z-o.bz)/dt;if(l<26){o.bvx=lerp(o.bvx,(o.x-o.bx)/dt,k);o.bvz=lerp(o.bvz,(o.z-o.bz)/dt,k)}}else o.bvx=o.bvz=0;o.bx=o.x;o.bz=o.z;o.bt=now}
const thud=(x,y,z,v)=>{const d=hypot(x-P.x,z-P.z);if(d<45)sfxAt('dumpf',x,z,50,min(1.3,.15*v));if(d<60)puff(x,y+.4,z,round(3+min(9,v)),2.4,2.2)};
function shove(o,dx,dz,q){const x=o.x+dx*q,z=o.z+dz*q,h=gl(x,z,o.y);if(h-o.y<.7&&(o===P&&(P.mode===3||P.y>.4)||h>-.35)){o.x=x;o.z=z}}
function npcKick(o,vx,vz){if(o.k!=='p'&&o.k!=='s'||o.st===3)return;const v=hypot(vx,vz);if(v<1.2)return;if(o.st!==2){o.vx=o.vz=0;o.vy=0}o.st=2;o.t=.35;o.vx+=vx;o.vz+=vz;if(v>5){o.vy=1.6;o.y+=.05}}
function bodyTick(dt){
  const L=[...NPC.filter(o=>o.k==='p'||o.k==='s'),...[...remotes.values()].filter(r=>r.mode<6)];for(const o of L)bVel(o,dt);
  if(P.mode<6&&!(P.mode===5&&!P.ride)){
    const sx=P.mode===5?(P.x-(P.bpx??P.x))/dt:P.vx,sz=P.mode===5?(P.z-(P.bpz??P.z))/dt:P.vz,R=bRad(P),M=bMas(P),shx=P.ab?sin(SH.yaw)*SH.v:0,shz=P.ab?cos(SH.yaw)*SH.v:0;
    for(const o of L){const ld=o.k?NET.host?0:.12:.19;let dx=o.x+o.bvx*ld-P.x,dz=o.z+o.bvz*ld-P.z,d=hypot(dx,dz);const rr=R+bRad(o);if(d>=rr+.05||abs(o.y-P.y)>1.15)continue;if(d<.01){dx=.01;dz=0;d=.01}dx/=d;dz/=d;
      const m=bMas(o),ox=(o.k&&NET.host&&o.st===2?o.vx:o.bvx)-shx,oz=(o.k&&NET.host&&o.st===2?o.vz:o.bvz)-shz,vn=(sx-ox)*dx+(sz-oz)*dz,key=pKey(NET.me,bId(o)),wet=P.mode===3||o.k&&o.st===3||o.mode===3;
      if(P.mode!==5&&d<rr)shove(P,-dx,-dz,(rr-d)*min(1,m/(M+m)*(o.k?1:1.1)));
      if(vn<=0)continue;
      if(!wet&&vn>2.6&&(slidP()||bUp(o))&&!bHot(key)){
        hitT.set(key,now+.4);const j=1.78*vn/(1/M+1/m),a=j/M,b=j/m;act('rempl',bId(o),r2(dx*b),r2(dz*b));thud(P.x+dx*R,P.y,P.z+dz*R,vn);shake=max(shake,min(.22,vn*.02));
        if(P.mode!==5)knock(-dx*a,-dz*a);if(slidP()&&now>(P.rxT||0)){P.rxT=now+2;gain(5);inc('rempl')}
        avatar&&(avatar.u.wig=1)}
      else if(P.mode!==5&&P.mode!==4&&!bHot(key)){P.vx-=dx*min(vn,max(0,sx*dx+sz*dz));P.vz-=dz*min(vn,max(0,sx*dx+sz*dz))}
    }
  }
  P.bpx=P.x;P.bpz=P.z;
  if(NET.host){ // Tiere untereinander und gegen alle Spieler
    const A=L.filter(o=>o.k&&o.st!==3),pl=[P,...remotes.values()].filter(p=>p.mode<5);
    for(let i=0;i<A.length;i++){const o=A[i];
      for(const p of pl){const dx=o.x-p.x,dz=o.z-p.z,d=hypot(dx,dz)||.01,rr=bRad(o)+bRad(p);if(d<rr&&abs(o.y-p.y)<1.15){const c=.94,s=.34,X=dx/d,Z=dz/d;shove(o,X*c-Z*s,X*s+Z*c,(rr-d)*.5/bMas(o))}}
      for(let j=i+1;j<A.length;j++){const q=A[j],dx=q.x-o.x,dz=q.z-o.z,d=hypot(dx,dz)||.01,rr=bRad(o)+bRad(q);if(d>=rr||abs(o.y-q.y)>1.15)continue;const X=dx/d,Z=dz/d,m=bMas(o),n=bMas(q),w=(rr-d)/(m+n);shove(o,-X*.94+Z*.34,-Z*.94-X*.34,w*n);shove(q,X*.94-Z*.34,Z*.94+X*.34,w*m);
        const ov=o.st===2?[o.vx,o.vz]:[0,0],qv=q.st===2?[q.vx,q.vz]:[0,0],vn=(ov[0]-qv[0])*X+(ov[1]-qv[1])*Z,key='#'+o.i+'|#'+q.i;if(vn>2.6&&!bHot(key)){hitT.set(key,now+.3);const J=1.78*vn/(1/m+1/n);act('rempl','#'+o.i,r2(-X*J/m),r2(-Z*J/m),1);act('rempl','#'+q.i,r2(X*J/n),r2(Z*J/n),1)}}}
  }
  if(hitT.size>200)for(const[k,t]of hitT)if(t<now)hitT.delete(k);
}
function knock(vx,vz){const v=hypot(vx,vz);if(P.mode>4||P.mode===3||race&&race.on)return;P.vx+=vx;P.vz+=vz;if(P.mode===0&&v>2.8){P.mode=2;P.flatT=.6;P.ride=null;P.vy=min(3,v*.3);P.y+=.06;if(v>5)SFX.squawk()}}
const ev5=onEvent;
onEvent=(e,by)=>{
  if(e[0]!=='rempl'){ev5(e,by);return}
  const a=e[1],vx=num(e[2],-24,24),vz=num(e[3],-24,24),v=hypot(vx,vz);
  if(a===NET.me&&play){const k=pKey(NET.me,by);if(bHot(k))return;hitT.set(k,now+.4);thud(P.x,P.y,P.z,v);knock(vx,vz)}
  else if(typeof a==='string'&&a[0]==='#'){const o=NPC[num(+a.slice(1),0,26,-1)];if(!o)return;if(NET.host)npcKick(o,vx,vz);if(e[4]===1||by!==NET.me)thud(o.x,o.y,o.z,v);if(v>5){const d=hypot(o.x-P.x,o.z-P.z);sfx(o.k==='s'?'oerk':'squawk',d)}}
};
