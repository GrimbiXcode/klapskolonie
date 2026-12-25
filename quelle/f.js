// ═════════ Geschenkefabrik des Weihnachtsmanns ═════════
// Lokale Koordinaten: Ursprung FC, x −13…13, z −9…9, Haupttor bei z=+9, Seitentor bei x=+13
const FY=2.6,FB=[],PROP=[];
const fIn=(x,z,m=0)=>abs(x-FC[0])<12.9+m&&abs(z-FC[1])<8.9+m,fNear=(x,z)=>fDist(x,z)<27||hypot(x-RS[0],z-RS[1])<24;
const inB=(x,z,m=0)=>{const a=x-FC[0],b=z-FC[1];return fIn(x,z,m)||a>-28.5-m&&a<-17.5+m&&abs(b)<5.5+m||a>18.5-m&&a<33.5+m&&abs(b)<7.5+m||a>13&&a<18.6&&b>-5.8-m&&b<-2.3+m};
const box=(x0,x1,z0,z1,w=0,p=-1)=>FB.push({x0:FC[0]+x0,x1:FC[0]+x1,z0:FC[1]+z0,z1:FC[1]+z1,w,p});
box(-13.3,-2.3,8.7,9.3,1);box(2.3,13.3,8.7,9.3,1);box(-13.3,13.3,-9.3,-8.7,1);box(-13.3,-12.7,-9.3,9.3,1);box(12.7,13.3,-9.3,-5.6,1);box(12.7,13.3,-2.5,9.3,1);
box(-12.2,-9.2,-8,-5);box(-12.7,-11.7,-3.9,-1.5);
const BELT=[{x0:-9,x1:9.2,z0:-2.6,z1:-1.2,v:2.7},{x0:-11.5,x1:-3,z0:3.4,z1:4.8,v:-2.3},{x0:12.6,x1:23,z0:-4.7,z1:-3.4,v:2.7},{x0:-27,x1:-19,z0:1.2,z1:2.4,v:-2.3}];
const TOYC=['#e2263f','#ffc22e','#22a86b','#2f7bff','#f4f0ff','#ff6fae'].map(col);
{ // Dinge, die man verwüsten kann
  const st=(x,z)=>{PROP.push({k:'s',x,z});box(x-.85,x+.85,z-.85,z+.85,0,PROP.length-1)},pr=(k,x0,x1,z0,z1)=>{PROP.push({k,x:(x0+x1)/2,z:(z0+z1)/2});box(x0,x1,z0,z1,0,PROP.length-1)};
  st(11,-.4);st(-11.3,1.2);st(-11.3,6.6);st(5.4,7.1);st(11.4,7.6);st(6.6,-7.1);st(-1.4,-7.2);st(10.4,-7.4);
  pr('m',-6.5,-3.2,-7.9,-5.2);pr('m',.5,3.8,-7.9,-5.2);pr('m',8.6,11.8,3.2,6);pr('b',3,7,.6,1.9);pr('b',-9,-4.6,6.8,8.1);pr('t',-.8,.8,1.8,3.4);
  for(const p of PROP){p.x+=FC[0];p.z+=FC[1];p.br=0;p.a=0}
}
const CH_FULL=15;
// Zusammenstösse: Kreis gegen Kästen. Liefert den getroffenen Kasten.
function collide(o,r,bounce){const a=shipCollide(o,r,bounce);return collideB(o,r,bounce)||a}
function collideB(o,r,bounce){if(o.y<-12)return null;
  if(!fNear(o.x,o.z))return null;let hit=null;
  for(const b of FB){if(b.p>=0&&PROP[b.p].br&&(PROP[b.p].k==='s'||PROP[b.p].k==='g'))continue;if(o.y>(b.y1??FY+5)-.05||o.y+1.1<(b.y0??-99))continue;
    const cx=clamp(o.x,b.x0,b.x1),cz=clamp(o.z,b.z0,b.z1);let dx=o.x-cx,dz=o.z-cz,d=hypot(dx,dz);if(d>=r)continue;
    if(d<1e-4){const q=[o.x-b.x0,b.x1-o.x,o.z-b.z0,b.z1-o.z],i=q.indexOf(min(...q));dx=i===0?-1:i===1?1:0;dz=i===2?-1:i===3?1:0;o.x+=dx*(q[i]+r);o.z+=dz*(q[i]+r)}else{dx/=d;dz/=d;o.x=cx+dx*r;o.z=cz+dz*r}
    const v=o.vx*dx+o.vz*dz;b.v=-v;if(v<0){const k=bounce?1.45:1;o.vx-=dx*v*k;o.vz-=dz*v*k}hit=b}
  return hit;
}
const los=(x,z,X,Z,y=FY)=>{const d=hypot(X-x,Z-z),n=max(1,Math.ceil(d/.4));for(let i=1;i<n;i++){const a=lerp(x,X,i/n),b=lerp(z,Z,i/n);for(const q of FB)if(a>q.x0&&a<q.x1&&b>q.z0&&b<q.z1&&y+1<(q.y1??FY+5)&&y+1>(q.y0??-99)&&!(q.p>=0&&(PROP[q.p].k==='b'||PROP[q.p].br)))return false}return true};

// Wegsuche über drei Etagen: Rasterfelder mit Bodenhöhe, Nachbarn sind verbunden, wenn der Höhenunterschied klein ist
const NX=78,NZ=42,NN_=NX*NZ;let navH=null;const nD_=new Int16Array(NN_*3),nQ=new Int16Array(NN_*3);
const cX=c=>FC[0]+c%NN_%NX-35.5,cZ=c=>FC[1]+(c%NN_/NX|0)-20.5;
function navInit(){navH=new Float32Array(NN_*3).fill(-99);for(let c=0;c<NN_*3;c++){const k=c/NN_|0,x=cX(c),z=cZ(c),y=FY+k*4.6;let h=-99;const q=RAMP.find(q=>abs(q.y0-y)<.1&&x>=q.x0&&x<=q.x1&&z>=q.z0&&z<=q.z1);
  if(q)h=rampY(q,x,z);else if(k===0){if(fDist(x,z)<20.5)h=H(x,z)}else if(PLAT.some(q=>abs(q.y-y)<.05&&x>=q.x0&&x<=q.x1&&z>=q.z0&&z<=q.z1))h=y;
  if(h>-9&&!FB.some(b=>x>b.x0-.4&&x<b.x1+.4&&z>b.z0-.4&&z<b.z1+.4&&h+1>(b.y0??-99)&&h+.15<(b.y1??FY+5)))navH[c]=h}}
const nCell=(x,z,y)=>{const i=floor(x-FC[0]+36),j=floor(z-FC[1]+21);if(i<0||j<0||i>=NX||j>=NZ)return-1;let b=-1,bd=1.7;for(let k=0;k<3;k++){const c=k*NN_+j*NX+i,d=abs(navH[c]-y);if(navH[c]>-9&&d<bd){bd=d;b=c}}return b};
const nc=(x,z,y)=>{const c=nCell(x,z,y);if(c>=0)return c;let b=-1,bd=99;for(let v=-2;v<=2;v++)for(let u=-2;u<=2;u++){const a=nCell(x+u,z+v,y);if(a>=0){const d=hypot(x-cX(a),z-cZ(a));if(d<bd){bd=d;b=a}}}return b};
const nNb=[1,-1,NX,-NX].flatMap(d=>[d,d+NN_,d-NN_]);
const nOk=(c,d)=>{const n=c+d;if(n<0||n>=NN_*3||navH[n]<-9||abs(navH[n]-navH[c])>.95)return-1;const f=((n%NN_)%NX)-((c%NN_)%NX);return abs(f)>1?-1:n};
function way(o,X,Z,Y=FY){ // nächster Wegpunkt von o Richtung (X,Y,Z)
  if(o.wt>now&&o.wx!==undefined)return;if(!navH)navInit();o.wt=now+.25;const s=nc(o.x,o.z,o.y),e=nc(X,Z,Y);if(s<0||e<0||s===e){o.wx=X;o.wz=Z;return}
  nD_.fill(-1);let h=0,t=0;nQ[t++]=e;nD_[e]=0;while(h<t){const c=nQ[h++];if(c===s)break;for(const d of nNb){const n=nOk(c,d);if(n>=0&&nD_[n]<0){nD_[n]=nD_[c]+1;nQ[t++]=n}}}
  if(nD_[s]<0){o.wx=X;o.wz=Z;o.lost=1;return}o.lost=0;
  let c=s,wx=cX(s),wz=cZ(s);for(let k=0;k<9&&c!==e;k++){let n=c;for(const d of nNb){const q=nOk(c,d);if(q>=0&&nD_[q]>=0&&nD_[q]<nD_[n])n=q}if(n===c)break;c=n;if(k<1||clear(o,cX(c),cZ(c))){wx=cX(c);wz=cZ(c)}else break}
  if(c===e&&clear(o,X,Z)){wx=X;wz=Z}o.wx=wx;o.wz=wz;
}
const clear=(o,X,Z)=>{const n=Math.ceil(hypot(X-o.x,Z-o.z)/.35);let y=o.y;for(let i=1;i<=n;i++){const c=nCell(lerp(o.x,X,i/n),lerp(o.z,Z,i/n),y);if(c<0||abs(navH[c]-y)>1)return false;y=navH[c]}return true};

// ───────── Bauwerk ─────────
const FM=(x=0,y=0,z=0,rx=0,ry=0,rz=0,a=1,b=a,c=a)=>M4(FC[0]+x,FY+y,FC[1]+z,rx,ry,rz,a,b,c),bx=(w,h,d,x,y,z,c,rx=0,ry=0,rz=0)=>[RBX(w,h,d),c,FM(x,y,z,rx,ry,rz)];
const LMP=`totalEmissiveRadiance+=diffuseColor.rgb*lampL(vWP,vWN);`;
const FAB=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.55}),'fabrik',{color:`diffuseColor.rgb*=.86+.22*vn(vWP.xz*5.+vWP.y*7.);`,emis:LMP+CAUS});
const PLANK=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.75}),'planken',{color:`{float y=vWP.y*2.1,f=fract(y),id=floor(y);float al=vWP.x+vWP.z;float gr=fbm(vec2(al*.8+id*7.,y*7.));diffuseColor.rgb*=(.74+.45*gr)*(.85+.25*h21(vec2(id,floor(al*.23+id*.37))))*mix(.38,1.,smoothstep(0.,.07,f)*smoothstep(1.,.95,f));}`,emis:LMP});
const TILE=patch(new T.MeshStandardMaterial({roughness:.28,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),'fliesen',{color:`{vec2 g=vWP.xz*.85;vec2 f=fract(g);float k=mod(floor(g.x)+floor(g.y),2.);vec3 a=mix(vec3(.55,.05,.07),vec3(.92,.84,.70),k)*(.8+.3*fbm(g*3.));float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y));diffuseColor.rgb=a*mix(.45,1.,smoothstep(.0,.035,e));}`,emis:LMP});
const RUB=patch(new T.MeshStandardMaterial({roughness:.6}),'band',{color:`{float s=vWP.x*2.2-t*(vWP.z>${(FC[1]+1).toFixed(1)}?-5.:5.9);float k=smoothstep(.42,.5,abs(fract(s)-.5));float e=smoothstep(.0,.05,abs(vLP.y));diffuseColor.rgb=mix(vec3(.045,.05,.08),vec3(.35,.28,.10),k*.8);}`,emis:LMP});
const GLOW=new T.MeshBasicMaterial({vertexColors:true}),hdr=(r,g,b)=>new T.Color(r,g,b),WARM=hdr(3.2,1.55,.5),BULB=[hdr(4,.5,.35),hdr(.5,3,.8),hdr(3.6,2,.4),hdr(.6,1.3,4),hdr(3,.6,2.6)];
const candy=(x,y)=>p=>floor((p.y*2.6+atan2(p.x-FC[0]-x,p.z-FC[1]-(y||0))/TAU*2)+40)%2?'#ffffff':'#d81f38';
const factoryG=new T.Group();scene.add(factoryG);
const bow=(s,m,c='#ffd23d')=>[...[0,1,2,3].map(i=>[new T.TorusGeometry(.13*s,.034*s,7,16),c,m.clone().multiply(M4(cos(i*PI/2)*.13*s,.09*s,sin(i*PI/2)*.13*s,0,-i*PI/2,.5))]),[SPH,c,m.clone().multiply(M4(0,.06*s,0,0,0,0,.06*s))]];
{
  const g=[],w=[],e=[],R='#8c2230',I='#e8c79a',W='#fff6ea',Sn='#f3f5ff',r=rng(2412);
  // Wände doppelschalig: aussen rot, innen Holz
  const wall=(x0,x1,z0,z1,y0=0,y1=4.8)=>{const X=(x0+x1)/2,Z=(z0+z1)/2,h=y1-y0,al=x1-x0>z1-z0,o=al?sign(Z)*.15:0,q=al?0:sign(X)*.15;w.push(bx(al?x1-x0:.3,h,al?.3:z1-z0,X+q,y0+h/2,Z+o,R),bx(al?x1-x0-.6:.3,h,al?.3:z1-z0,X-q,y0+h/2,Z-o,I))};
  wall(-13.3,-2.3,8.7,9.3);wall(2.3,13.3,8.7,9.3);wall(-2.3,2.3,8.7,9.3,3.5);wall(-13.3,13.3,-9.3,-8.7);wall(-13.3,-12.7,-9.3,9.3);wall(12.7,13.3,-9.3,-5.6);wall(12.7,13.3,-2.5,9.3);wall(12.7,13.3,-5.6,-2.5,3.2);
  const tri=new T.Shape();tri.moveTo(-9.3,0);tri.lineTo(9.3,0);tri.lineTo(0,4.1);const tg=new T.ExtrudeGeometry(tri,{depth:.5,bevelEnabled:false});for(const s of[-1,1])w.push([tg,R,FM(s>0?12.75:-13.25,4.75,0,0,PI/2)]);
  // Dach mit dicker Schneeschicht und Eiszapfen
  const A=Math.atan(4.1/9.3),L=11.2;for(const s of[-1,1]){const cz=s*cos(A)*L/2,cy=8.95-sin(A)*L/2;g.push(bx(28.4,.22,L,0,cy,cz,'#6b3a2a',s*A));const sg=RBX(28.9,.5,L+.1,58,2,24),p=sg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i)*s,y=p.getY(i);if(y>0)p.setY(i,y+(wob(x*4+z*2,z*4)+.4)*.16-.18*sst(L/2-.5,L/2,z)-.15*sst(14,14.45,abs(x)));if(z>L/2-.1)p.setY(i,p.getY(i)-(.12+.12*sin(x*2.7)*sin(x*.9)))}sg.computeVertexNormals();g.push([sg,Sn,FM(0,cy+.34,cz+s*.06,s*A)]);
    for(let i=0;i<46;i++){const h=.25+r()*.75;g.push([new T.ConeGeometry(.055,h,6),'#bfeaff',FM(-14+i*.62+r()*.2,4.28-h/2,s*(cos(A)*L+.05),PI)])}
    for(let i=0;i<44;i++)e.push([SPH,BULB[i%5],FM(-14+i*.65,4.42+(i%2)*.06,s*(cos(A)*L+.16),0,0,0,.085)])}
  for(const s of[-1,1])for(let i=0;i<34;i++){const k=i/33*2-1;e.push([SPH,BULB[(i+2)%5],FM(s*14.35,8.95-abs(k)*4.45,k*10.2,0,0,0,.085)])}
  // Fenster
  const win=(x,y,z,ry)=>{for(const s of[-1,1]){const d=ry?[s*.33,0]:[0,s*.33];e.push(bx(1.5,1.6,.03,x+d[0],y,z+d[1],WARM,0,ry));for(const[a,b,c,f]of[[1.75,.14,0,.85],[1.75,.14,0,-.85],[1.6,.07,0,0],[.07,1.6,0,0]])g.push(bx(a,b,.12,x+d[0]*1.08,y+f,z+d[1]*1.08,W,0,ry));for(const q of[-.82,.82])g.push(bx(.14,1.8,.12,x+(ry?d[0]*1.08:q),y,z+(ry?q:d[1]*1.08),W,0,ry))}g.push(bx(ry?.5:1.9,.14,ry?1.9:.5,x+(ry?sign(x)*.4:0),y-.98,z+(ry?0:sign(z)*.4),Sn))};
  for(const x of[-10.4,-6.3,6.3,10.4]){win(x,2.3,9,0)}for(const x of[-9.6,-1.5,5.2,10])win(x,2.6,-9,0);for(const z of[-5.6,1.5,6])win(-13,2.4,z,PI/2);win(13,2.4,3,PI/2);
  // Zuckerstangen am Tor
  for(const s of[-1,1]){const x=s*2.55;g.push([new T.CylinderGeometry(.24,.24,3.7,28,96),candy(x,11.1),FM(x,1.85,11.1)]);g.push([SPH,Sn,FM(x,0,11.1,0,0,0,.5,.22,.5)])}
  g.push([new T.TorusGeometry(2.55,.24,16,140,PI),p=>floor(atan2(p.y-FY-3.7,p.x-FC[0])/PI*14)%2?'#fff':'#d81f38',FM(0,3.7,11.1)]);for(let i=0;i<=12;i++){const a=i/12*PI;e.push([SPH,BULB[i%5],FM(cos(a)*3.05,3.7+sin(a)*3.05,11.15,0,0,0,.1)])}
  for(const z of[-5.75,-2.35])g.push([new T.CylinderGeometry(.18,.18,3.3,24,80),candy(13.5,z),FM(13.5,1.65,z)]);g.push(bx(.3,.3,3.8,13.5,3.35,-4.05,'#1f8a55'));
  // Kamine
  for(const[x,z]of[[-9,-3.6],[7.5,-3.8]]){for(let i=0;i<9;i++)g.push(bx(1.5-(i%2)*.06,.32,1.5-(i%2)*.06,x,7.1+i*.32,z,i%2?'#8d3a35':'#a94a3f'));g.push(bx(1.85,.3,1.85,x,10.05,z,Sn))}
  // Balken und Lampen
  for(const x of[-8.6,0,8.6])g.push(bx(.3,.35,18,x,4.75,0,'#7a4630'),bx(.22,3.6,.22,x,6.6,0,'#7a4630'));
  for(const x of[-8.6,0,8.6])for(const z of[-4.5,4.5]){g.push([new T.CylinderGeometry(.03,.03,.7,5),'#222',FM(x,4.35,z)],[new T.ConeGeometry(.5,.36,20,1,true),'#1f8a55',FM(x,3.95,z)],[new T.ConeGeometry(.47,.33,20,1,true),'#fff',FM(x,3.93,z)]);e.push([SPH,hdr(6,3.4,1.4),FM(x,3.82,z,0,0,0,.17)])}
  // Girlanden innen
  for(const z of[-8.5,8.5])for(let i=0;i<40;i++){const x=-12.4+i*.635,y=4.1-.35*abs(sin(i*PI/8));if(z>0&&abs(x)<2.4&&y<3.6)continue;g.push([SPH,i%2?'#1c7a4b':'#249a5e',FM(x,y,z,0,0,0,.24,.15,.13)]);if(i%3===0)e.push([SPH,BULB[i%5],FM(x,y-.1,z-sign(z)*.12,0,0,0,.07)])}
  // Förderbänder
  for(const b of BELT){const l=b.x1-b.x0,x=(b.x0+b.x1)/2,z=(b.z0+b.z1)/2;const m=new T.Mesh(new T.BoxGeometry(l,.1,1.2),RUB);m.position.set(FC[0]+x,FY+.05,FC[1]+z);m.receiveShadow=true;factoryG.add(m);for(const s of[-1,1])g.push(bx(l+.2,.16,.12,x,.08,z+s*.66,'#ffc22e'));for(const q of[b.x0,b.x1])g.push([new T.CylinderGeometry(.09,.09,1.3,12),'#8b93ad',FM(q,.07,z,PI/2)])}
  // Kamin mit Feuer, Sessel
  g.push(bx(1,2.6,2.4,-12.2,1.3,-2.7,'#7d4640'),bx(1.2,.18,2.8,-12.1,2.65,-2.7,'#5b3226'),bx(.5,1.5,1.5,-11.85,.8,-2.7,'#1a0f12'));for(let i=0;i<7;i++)e.push([new T.ConeGeometry(.16+r()*.1,.6+r()*.6,7),i%2?hdr(5,1.5,.2):hdr(5,3,.5),FM(-11.62+r()*.15,.35+r()*.15,-3.2+i*.16)]);
  for(let i=0;i<4;i++){const z=-3.5+i*.52;g.push([SPH,TOYC[i%3],FM(-11.55,2.25,z,0,0,0,.1,.24,.1)],[SPH,TOYC[i%3],FM(-11.47,2.02,z,0,0,0,.17,.08,.1)],[SPH,W,FM(-11.55,2.48,z,0,0,0,.13,.07,.13)])}
  g.push(bx(2,.5,1.7,-10.7,.5,-6.6,'#7b1f38'),bx(2,1.9,.45,-10.7,1.2,-7.55,'#8e2743'),bx(.4,1,1.7,-11.75,.75,-6.6,'#8e2743'),bx(.4,1,1.7,-9.65,.75,-6.6,'#8e2743'));
  // Tannen, Schneemann, Laternen
  const pine=(x,z,s)=>{g.push([new T.CylinderGeometry(.13*s,.18*s,.8*s,8),'#5b3226',FM(x,.3*s-.1,z)]);for(let i=0;i<5;i++){const c=new T.ConeGeometry((1.25-i*.21)*s,1.05*s,18,4),p=c.attributes.position;for(let k=0;k<p.count;k++){const y=p.getY(k),a=atan2(p.getX(k),p.getZ(k)),q=1+.13*sin(a*7+i)*(.5-y/s);p.setX(k,p.getX(k)*q);p.setZ(k,p.getZ(k)*q)}c.computeVertexNormals();const y0=(.95+i*.58)*s;g.push([c,q=>mixc('#1d6b49',Sn,sst(.15,.42,(q.y-FY-y0)/s+.25*sin(q.x*9)*sin(q.z*8))),FM(x,y0,z,0,i,0)])}for(let i=0;i<16;i++){const k=i/16,a=i*2.4;e.push([SPH,BULB[i%5],FM(x+cos(a)*(1.12-k*.95)*s,(.72+k*2.7)*s,z+sin(a)*(1.12-k*.95)*s,0,0,0,.065)])}};
  for(const[x,z,s]of[[-12,-13,1.2],[-4,-14.5,1.5],[4.5,-13.4,1.1],[11,-13,1.4],[-5.2,11.4,.9],[5.2,11.4,.9]])pine(x,z,s);
  g.push([sph(24,18),Sn,FM(8.8,.6,13.4,0,0,0,.85,.8,.85)],[sph(24,18),Sn,FM(8.8,1.65,13.4,0,0,0,.6)],[sph(24,18),Sn,FM(8.8,2.45,13.4,0,0,0,.42)],[new T.ConeGeometry(.07,.5,10),'#ff7a1a',FM(8.8,2.45,13.98,PI/2)],[new T.CylinderGeometry(.3,.3,.5,18),'#1a2140',FM(8.8,3.0,13.35)],[new T.CylinderGeometry(.5,.5,.06,20),'#1a2140',FM(8.8,2.77,13.35)],[new T.TorusGeometry(.42,.1,10,24),'#d81f38',FM(8.8,2.08,13.4,PI/2)]);for(const s of[-1,1])g.push([SPH,'#0b0e1c',FM(8.8+s*.15,2.56,13.77,0,0,0,.055)]);
  for(const[x,z]of[[-3.6,12.5],[3.6,12.5],[-3.6,16.5],[3.6,16.5]]){g.push([new T.CylinderGeometry(.06,.09,2.2,8),'#1a2140',FM(x,1.1,z)],[new T.ConeGeometry(.3,.25,8),Sn,FM(x,2.72,z)]);e.push([new T.CylinderGeometry(.17,.13,.36,8),hdr(4.5,2.5,.9),FM(x,2.4,z)])}
  // Schlitten mit Sack
  {const sh=new T.Shape();sh.moveTo(-1.5,.4);sh.quadraticCurveTo(-1.7,1.6,-2,1.9);sh.lineTo(-1.6,1.9);sh.quadraticCurveTo(-1.2,1.1,-.4,1.05);sh.quadraticCurveTo(1,1,1.4,1.5);sh.quadraticCurveTo(1.9,1.2,1.4,.4);const sg=new T.ExtrudeGeometry(sh,{depth:1.4,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,curveSegments:14});const m=FM(-9,.12,13.6,0,.35);g.push([sg,'#c91d36',m]);for(const s of[-.02,1.42])g.push([new T.TorusGeometry(1.9,.06,8,40,PI*.62),'#ffd23d',m.clone().multiply(M4(-.1,2.05,s,0,0,PI*1.19))]);g.push([sph(20,16),'#8a5a35',m.clone().multiply(M4(-.5,1.5,.7,0,0,0,.72,.8,.62))]);for(let i=0;i<5;i++)g.push([RBX(.4,.4,.4),TOYC[i],m.clone().multiply(M4(-.8+i*.18,2.2+(i%2)*.14,.45+(i%3)*.25,i,i*2,0))])}
  factoryG.add(mesh(merge(g),FAB),mesh(merge(w),PLANK),mesh(merge(e),GLOW,false));
  const fl=new T.Mesh(new T.PlaneGeometry(26.2,18.2),TILE);fl.rotation.x=-PI/2;fl.position.set(FC[0],FY+.02,FC[1]);fl.receiveShadow=true;factoryG.add(fl);
  const k=document.createElement('canvas');k.width=1024;k.height=192;const x=k.getContext('2d');x.fillStyle='#8e1626';x.beginPath();x.roundRect(6,6,1012,180,60);x.fill();x.lineWidth=12;x.strokeStyle='#ffd23d';x.stroke();x.font='112px "Lilita One",sans-serif';x.textAlign='center';x.fillStyle='#fff6e0';x.fillText('Geschenkefabrik',512,134);
  const ct_=new T.CanvasTexture(k);ct_.colorSpace=T.SRGBColorSpace;ct_.anisotropy=4;const sm=new T.Mesh(new T.PlaneGeometry(7.4,1.39),new T.MeshBasicMaterial({map:ct_,transparent:true,color:hdr(1.35,1.3,1.25)}));sm.position.set(FC[0],FY+7.0,FC[1]+11.4);factoryG.add(sm);
}
// Weihnachtsmann schläft im Sessel
const santa=(()=>{const R='#cf1f35',W='#fbfaff',S='#f3b391',o=mesh(merge([[sph(26,20),R,M4(0,.75,0,0,0,0,.72,.72,.66)],[new T.TorusGeometry(.7,.07,8,36),'#1a1420',M4(0,.66,0,PI/2,0,0,1,.93,1.2)],[RBX(.24,.2,.08),'#ffd23d',M4(0,.66,.68)],[sph(22,16),S,M4(0,1.62,.1,0,0,0,.36)],[sph(20,14),W,M4(0,1.38,.26,0,0,0,.37,.38,.24)],[SPH,W,M4(-.14,1.55,.44,0,0,.4,.16,.07,.07)],[SPH,W,M4(.14,1.55,.44,0,0,-.4,.16,.07,.07)],[SPH,'#ff7f76',M4(0,1.62,.47,0,0,0,.075)],[new T.ConeGeometry(.33,.62,18),R,M4(.12,2.05,-.02,-.1,0,-.45)],[SPH,W,M4(.36,2.26,-.04,0,0,0,.12)],[new T.TorusGeometry(.32,.09,8,24),W,M4(0,1.84,.05,PI/2-.1)],...[-1,1].flatMap(s=>[[SPH,'#3a2320',M4(s*.13,1.7,.415,0,0,0,.075,.018,.03)],[SPH,R,M4(s*.72,.85,.2,.7,0,s*.35,.2,.42,.2)],[SPH,W,M4(s*.72,.62,.5,0,0,0,.17)],[SPH,R,M4(s*.33,.42,.62,0,0,0,.25,.25,.5)],[SPH,'#1a1420',M4(s*.33,.28,1.12,0,0,0,.21,.24,.3)]])]),SHINY);o.position.set(FC[0]-10.7,FY+.25,FC[1]-6.7);o.rotation.y=.45;factoryG.add(o);return o})();
const zzz=label('Z z z');zzz.scale.set(1.5,.3,1);scene.add(zzz);

// ───────── Geschenke ─────────
const GBOX=(()=>{const g=RBX(.62,.5,.62,3,3,3);return merge([[g,p=>(floor(p.x*8+40)+floor(p.y*8+40)+floor(p.z*8+40))%3?'#ffffff':'#e4d9ea',M4(0,.25,0)],[RBX(.67,.13,.67),'#ffffff',M4(0,.5,0)]])})(),
 GRIB=merge([[RBX(.69,.585,.1),'#ffd23d',M4(0,.285,0)],[RBX(.1,.585,.69),'#ffd23d',M4(0,.285,0)],...bow(1.05,M4(0,.56,0))]);
SHARED.add(GBOX).add(GRIB);
function giftSet(n){const a=IM(GBOX,n,LAM),b=IM(GRIB,n,SHINY);for(let i=0;i<n;i++){hideI(a,i);hideI(b,i);a.setColorAt(i,TOYC[i%6])}return{n,set(i,m){a.setMatrixAt(i,m);b.setMatrixAt(i,m)},col(i,c){a.setColorAt(i,c);a.instanceColor.needsUpdate=true},up(){a.instanceMatrix.needsUpdate=b.instanceMatrix.needsUpdate=true},hide(i){hideI(a,i);hideI(b,i)}}}
const giftsW=new Map(),lootG=giftSet(26),beltG=giftSet(30),FLN=44,flyG=giftSet(FLN),fly=Array.from({length:FLN},()=>({t:0}));let flyI=0;
const CFN=240,cfM=(()=>{const m=new T.InstancedMesh(new T.PlaneGeometry(.12,.17),new T.MeshBasicMaterial({side:T.DoubleSide}),CFN);m.frustumCulled=false;for(let i=0;i<CFN;i++){hideI(m,i);m.setColorAt(i,TOYC[i%6].clone().multiplyScalar(1.5))}scene.add(only1(m));return m})(),cf=Array.from({length:CFN},()=>({t:0}));let cfI=0;
function confetti(x,y,z,n,sp=4){for(let k=0;k<n;k++){const a=Math.random()*TAU,s=sp*Math.random();cf[cfI=(cfI+1)%CFN]={x,y,z,vx:cos(a)*s,vy:2.5+Math.random()*sp,vz:sin(a)*s,t:2.4+Math.random()*1.6,r:Math.random()*9}}}
const GRIBP=merge([[RBX(.69,.585,.1),'#ffd23d',M4(0,.285,0)],[RBX(.1,.585,.69),'#ffd23d',M4(0,.285,0)],...bow(.95,M4(0,.33,.34,PI/2))]);SHARED.add(GRIBP);
function giftGroup(pk){const m=new T.Group(),a=mesh(GBOX,new T.MeshStandardMaterial({vertexColors:true,color:'#e2263f',roughness:.4})),b=mesh(pk?GRIBP:GRIB,SHINY);m.add(a,b);return m}

// ───────── Verwüstbares ─────────
const GEAR=(()=>{const s=new T.Shape(),n=10;for(let i=0;i<n*4;i++){const a=i/(n*4)*TAU,r=(i%4<2)?.62:.48;s[i?'lineTo':'moveTo'](cos(a)*r,sin(a)*r)}const h=new T.Path();h.absarc(0,0,.17,0,TAU);s.holes.push(h);return merge([[new T.ExtrudeGeometry(s,{depth:.14,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:1}),'#ffc22e']])})();
function buildProp(p,i){
  const o=p.o=new T.Group();o.position.set(p.x,p.fy??(p.fy=FY),p.z);factoryG.add(o);const r=rng(i+90),pa=[];
  if(p.k==='s'){for(let k=0;k<8;k++){const s=(1.25-(k>5?.2:0)),y=k<4?0:k<7?.72:1.4,x=k<4?(k%2-.5)*.86:k<7?(k-5)*.62:0,z=k<4?((k>>1)-.5)*.86:(k<7?((k%2)-.5)*.5:0),m=M4(x,y,z,0,r()*.5-.25,0,s),c=TOYC[(k*5+i)%6],R=TOYC[(k*5+i+3)%6];pa.push([RBX(.62,.55,.62),c,m.clone().multiply(M4(0,.275,0))],[RBX(.67,.12,.67),c,m.clone().multiply(M4(0,.52,0))],[RBX(.69,.595,.09),R,m.clone().multiply(M4(0,.29,0))],[RBX(.09,.595,.69),R,m.clone().multiply(M4(0,.29,0))],...bow(1,m.clone().multiply(M4(0,.58,0)),R))}o.add(mesh(merge(pa),FAB))}
  else if(p.k==='m'){const c=TOYC[i%3],d=TOYC[(i+3)%6];pa.push([RBX(3.1,1.5,2.4),c,M4(0,.85,0)],[RBX(3.3,.18,2.6),'#ffc22e',M4(0,1.65,0)],[RBX(3.3,.18,2.6),'#3a4266',M4(0,.09,0)],[new T.CylinderGeometry(.75,.28,.8,20),d,M4(-.75,2.15,0)],[new T.CylinderGeometry(.42,.42,1,18),'#8b93ad',M4(.8,2.2,-.4)],[new T.TorusGeometry(.5,.1,10,24,PI),'#8b93ad',M4(.3,2.6,-.4)],[SPH,d,M4(.8,2.75,-.4,0,0,0,.42,.2,.42)]);for(let k=0;k<4;k++)pa.push([new T.CylinderGeometry(.13,.13,.06,14),TOYC[(k+1)%6],M4(.1+k*.36,1.25,1.22,PI/2)]);for(const s of[-1,1])for(let k=0;k<5;k++)pa.push([SPH,'#ffe9a8',M4(s*1.5,.35+k*.27,1.21,0,0,0,.045)]);
    o.add(mesh(merge(pa),FAB));p.g=[[-.85,.85,1.24,1],[-.05,.62,1.24,.62]].map(([x,y,z,s])=>{const q=mesh(GEAR,SHINY);q.position.set(x,y,z);q.scale.setScalar(s*.85);o.add(q);return q});p.l=mesh(SPH,new T.MeshBasicMaterial({color:hdr(.4,3,.8)}),false);p.l.scale.setScalar(.17);p.l.position.set(1.25,1.9,.7);o.add(p.l);if(p.x-FC[0]>8)o.rotation.y=0}
  else if(p.k==='b'){pa.push([RBX(4.2,.16,1.3),'#a8693c',M4(0,.95,0)]);for(const s of[-1,1])for(const q of[-1,1])pa.push([RBX(.18,.9,.18),'#7a4630',M4(s*1.9,.45,q*.5)]);o.add(mesh(merge(pa),FAB));const t=[];for(let k=0;k<6;k++){const x=-1.7+k*.68,c=TOYC[k%6];if(k%3===0)t.push([sph(18,14),c,M4(x,1.24,0,0,0,0,.21)],[new T.TorusGeometry(.21,.03,6,24),'#fff',M4(x,1.24,0,1.2,.4)]);else if(k%3===1)t.push([RBX(.46,.2,.24),c,M4(x,1.2,0)],[RBX(.2,.2,.22),TOYC[(k+2)%6],M4(x-.1,1.38,0)],...[-1,1].flatMap(s=>[-1,1].map(q=>[new T.CylinderGeometry(.08,.08,.05,12),'#1a1d2e',M4(x+s*.14,1.1,q*.13,PI/2)])));else t.push([sph(16,12),'#b0713f',M4(x,1.2,0,0,0,0,.17,.2,.15)],[sph(16,12),'#b0713f',M4(x,1.47,.02,0,0,0,.14)],[SPH,'#e8c79a',M4(x,1.44,.14,0,0,0,.06)],[SPH,'#b0713f',M4(x-.1,1.58,0,0,0,0,.055)],[SPH,'#b0713f',M4(x+.1,1.58,0,0,0,0,.055)])}p.top=mesh(merge(t),SHINY);o.add(p.top)}
  else if(p.k==='r'){for(const x of[-1.8,1.8])for(const z of[-.38,.38])pa.push([RBX(.1,2.3,.1),'#7a4630',M4(x,1.15,z)]);for(const y of[.35,1.1,1.85])pa.push([RBX(3.7,.08,.86),'#c98a4e',M4(0,y,0)]);o.add(mesh(merge(pa),FAB));const t=[];for(let k=0;k<12;k++){const s=.8+r()*.3,m=M4(-1.4+(k%4)*.93,.39+(k>>2)*.75,0,0,r()*.6-.3,0,s),c=TOYC[(k*5+i)%6],R=TOYC[(k*5+i+2)%6];t.push([RBX(.6,.45,.6),c,m.clone().multiply(M4(0,.225,0))],[RBX(.64,.47,.09),R,m.clone().multiply(M4(0,.235,0))],[RBX(.09,.47,.64),R,m.clone().multiply(M4(0,.235,0))],[SPH,R,m.clone().multiply(M4(0,.5,0,0,0,0,.1,.07,.1))])}p.top=mesh(merge(t),FAB);o.add(p.top)}
  else if(p.k==='g'){const F='#b0713f',L='#e8c79a';pa.push([sph(30,22),q=>q.z>.45&&q.y<1.2?L:F,M4(0,.85,0,0,0,0,.75,.85,.68)],[sph(28,20),F,M4(0,2.05,.05,0,0,0,.6,.56,.55)],[SPH,L,M4(0,1.93,.5,0,0,0,.26,.2,.2)],[SPH,'#1a1420',M4(0,2.02,.7,0,0,0,.09,.07,.06)],[new T.TorusGeometry(.5,.1,8,28),'#d81f38',M4(0,1.55,.05,PI/2)],...[-1,1].flatMap(s=>[[SPH,F,M4(s*.45,2.5,0,0,0,0,.2)],[SPH,L,M4(s*.45,2.5,.1,0,0,0,.13)],[SPH,'#05060d',M4(s*.22,2.15,.53,0,0,0,.065)],[SPH,new T.Color(3,3,3),M4(s*.2,2.18,.585,0,0,0,.018)],[SPH,F,M4(s*.72,1.15,.2,.5,0,s*.5,.22,.42,.22)],[SPH,F,M4(s*.42,.3,.62,0,0,0,.27,.26,.42)],[SPH,L,M4(s*.42,.3,1,0,0,0,.18,.18,.08)]]));o.rotation.y=-.6;o.add(mesh(merge(pa),SHINY))}
  else{pa.push([new T.CylinderGeometry(.16,.2,.8,10),'#5b3226',M4(0,.4,0)]);const e=[];for(let k=0;k<5;k++){const c=new T.ConeGeometry(1.35-k*.24,1.05,22,3);pa.push([c,q=>mixc('#0f5a38','#2fa566',(q.y-k*.62-.6)*1.1),M4(0,1.05+k*.62,0,0,k*.4)])}for(let k=0;k<40;k++){const h=k/40,a=k*2.4,R=(1.28-h*1.12);(k%2?e:pa).push([SPH,k%2?BULB[k%5]:TOYC[k%4],M4(cos(a)*R,.72+h*3.05,sin(a)*R,0,0,0,k%2?.055:.12)])}const st=new T.Shape();for(let k=0;k<10;k++){const a=k/10*TAU+PI/2,R=k%2?.14:.34;st[k?'lineTo':'moveTo'](cos(a)*R,sin(a)*R)}e.push([new T.ExtrudeGeometry(st,{depth:.08,bevelEnabled:false}),hdr(5,3.4,.8),M4(0,4.25,-.04)]);o.add(mesh(merge(pa),FAB),mesh(merge(e),GLOW,false))}
}
PROP.forEach(buildProp);
const nBroken=()=>PROP.reduce((n,p)=>n+(!p.s&&p.br>0?1:0),0);let wakeT=-99;
function breakProp(i,by,quiet){
  const p=PROP[i];if(!p||p.br)return;p.br=now+(p.s?75:100);p.bt=now;p.dir=Math.random()*TAU;const d=hypot(P.x-p.x,P.z-p.z);
  if(!quiet&&d<60){if(!p.s)confetti(p.x,p.fy+1.4,p.z,26,5);puff(p.x,p.fy+1,p.z,16,4,4);if(d<30){sfx('slap');sfx('crash')}shake=max(shake,d<12?.4:0);
    for(let k=0;k<(p.s?0:p.k==='s'||p.k==='r'?8:p.k==='b'?5:3);k++){const a=Math.random()*TAU,s=2+Math.random()*5,j=flyI=(flyI+1)%FLN;fly[j]={x:p.x,y:p.fy+.4+k*.22,z:p.z,vx:cos(a)*s,vy:3+Math.random()*5,vz:sin(a)*s,rx:0,ry:a,wx:Math.random()*14-7,wy:Math.random()*8-4,t:5+Math.random()*2,s:p.k==='s'?.95:.5}}}
  if(NET.host&&!p.s){const h=HELP.filter(o=>!o.tg&&o.st!==2&&o.st!==5).sort((a,b)=>hypot(a.x-p.x,a.z-p.z,(a.y-p.fy)*4)-hypot(b.x-p.x,b.z-p.z,(b.y-p.fy)*4)).slice(0,2);for(const o of h){o.ax=p.x;o.az=p.z+1.6;o.ay=p.fy;o.at=now+9}}
  if(by===NET.me){inc('chaos');gain(12);if(p.k==='s'||p.k==='t'||p.k==='r')for(let k=0;k<2;k++){let x=p.x,z=p.z;for(let t=0;t<14;t++){const a=Math.random()*TAU,X=p.x+cos(a)*1.6,Z=p.z+sin(a)*1.6;if(inB(X,Z,-.5)&&abs(gl(X,Z,p.fy+.2)-p.fy)<.3&&!FB.some(b=>b.w&&X>b.x0-.3&&X<b.x1+.3&&Z>b.z0-.3&&Z<b.z1+.3&&p.fy+1>(b.y0??-99)&&p.fy<(b.y1??99))){x=X;z=Z;break}}act('gdrop','g'+NET.me.slice(0,6)+(now*50|0)+k,r2(x),r2(z),r2(p.fy))}}
  if(!p.s&&nBroken()>=CH_FULL&&now-wakeT>70&&!quiet){wakeT=now;if(d<30){SFX.up();for(let k=0;k<5;k++)confetti(FC[0]-8+k*4,FY+3.4,FC[1],24,6)}if(inB(P.x,P.z)){inc('full');gain(120)}}
}


let santaA=0,bellT=0,bellI=0;
function drawFactory(dt){
  const near=near2({x:FC[0],z:FC[1]})<16000;
  PROP.forEach((p,i)=>{if(p.s)return;if(p.br&&now>p.br){p.br=0;if(near)puff(p.x,p.fy+1,p.z,10,2,3)}const b=p.br>0;
    if(!near)return;
    if(p.k==='s'){p.o.visible=!b;if(!b)p.o.scale.setScalar(1)}
    else if(p.k==='m'){const k=b?1:0;p.o.rotation.z=b?sin(now*31)*.025+.06:0;p.o.position.y=p.fy+(b?0:abs(sin(now*5+i))*.03);p.g[0].rotation.z=now*(b?17:1.6);p.g[1].rotation.z=-now*(b?26:2.5);p.l.material.color.copy(b?hdr(5*(.5+.5*sin(now*18)),.2,.1):hdr(.4,3,.8));if(b&&Math.random()<dt*9){puff(p.x+.8,p.fy+2.8,p.z-.4,2,1,3,-1.2,1.4)}if(b&&Math.random()<dt*3)confetti(p.x-.75,p.fy+2.6,p.z,3,4)}
    else if(p.k==='b'||p.k==='r'){p.top.visible=!b}
    else{const a=b?min(1,(now-p.bt)*2.2):0;p.o.rotation.set(cos(p.dir||0)*a*a*1.32,p.k==='g'?-.6:0,sin(p.dir||0)*a*a*1.32)}});
  // Santa atmet, beim Chaos wedelt er
  const wk=now-wakeT<22;santaA=lerp(santaA,wk?1:0,1-exp(-dt*5));if(near){santa.scale.set(1+sin(now*1.5)*.012,1+sin(now*1.5)*.025+santaA*.06,1+sin(now*1.5)*.02);santa.position.y=FY+.25+santaA*abs(sin(now*9))*.3;santa.rotation.z=santaA*sin(now*11)*.09}zzz.visible=near&&!wk;zzz.position.set(FC[0]-10.2+sin(now)*.15,FY+3.1+(now*.35%1)*.5,FC[1]-6.4);zzz.material.opacity=1-(now*.35%1)*.8;
  // Förderbänder
  if(near){const turbo=PROP.some(p=>p.k==='m'&&p.br);for(let i=0;i<30;i++){const w=i<10?0:i<15?1:i<24?2:3,b=BELT[w],l=b.x1-b.x0,n=[10,5,9,6][w],k=i-[0,10,15,24][w],s=((now*abs(b.v)*(1)+k*l/n)%l),x=b.v>0?b.x0+s:b.x1-s,e=min(1,s*2,(l-s)*2);D.position.set(FC[0]+x,FY+.1+(turbo?abs(sin(now*13+i*2))*.5:0),FC[1]+(b.z0+b.z1)/2);D.rotation.set(0,i*1.3+(turbo?now*4:0),0);D.scale.setScalar(max(.01,e)*.95);D.updateMatrix();beltG.set(i,D.matrix)}beltG.up()}
  // Beute, Trümmer, Konfetti
  let k=0;for(const[id,g]of giftsW){if(now>g.t){giftsW.delete(id);continue}if(k>=26)break;const h=max(gl(g.x,g.z,g.y),-.1);D.position.set(g.x,h+.18+sin(now*3+k)*.09,g.z);D.rotation.set(0,now*1.4+k,0);D.scale.setScalar(1.05*min(1,(now-g.s)*4+.01));D.updateMatrix();lootG.set(k++,D.matrix)}for(;k<26;k++)lootG.hide(k);lootG.up();
  let any=0;fly.forEach((f,i)=>{if(f.t<=0)return;any=1;f.t-=dt;f.vy-=17*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.z+=f.vz*dt;collide(f,.3,1);const h=gl(f.x,f.z,f.y+.3)+.03;if(f.y<h){f.y=h;f.vy=abs(f.vy)>1.5?-f.vy*.42:0;f.vx*=.72;f.vz*=.72;f.wx*=.5;f.wy*=.6;if(!f.vy)f.rx=round(f.rx/PI)*PI}f.rx+=f.wx*dt;f.ry+=f.wy*dt;if(f.t<=0){flyG.hide(i);return}D.position.set(f.x,f.y+(cos(f.rx)<0?.5*f.s:0),f.z);D.rotation.set(f.rx,f.ry,0);D.scale.setScalar(f.s*min(1,f.t*1.5));D.updateMatrix();flyG.set(i,D.matrix)});if(any)flyG.up();
  any=0;cf.forEach((f,i)=>{if(f.t<=0)return;any=1;f.t-=dt;f.vy=max(f.vy-9*dt,-1.5);f.vx*=1-dt*1.6;f.vz*=1-dt*1.6;f.x+=f.vx*dt;f.y=max(f.y+f.vy*dt,gl(f.x,f.z,f.y)+.05);f.z+=f.vz*dt;if(f.t<=0){hideI(cfM,i);return}D.position.set(f.x,f.y,f.z);D.rotation.set(now*5+f.r,f.r*3+now*3,f.r);D.scale.setScalar(min(1,f.t*2));D.updateMatrix();cfM.setMatrixAt(i,D.matrix)});if(any)cfM.instanceMatrix.needsUpdate=true;
  if(near&&Math.random()<dt*5){const s=Math.random()<.5?[-9,-3.6]:[7.5,-3.8];puff(FC[0]+s[0],FY+10.4,FC[1]+s[1],1,.5,2.2,-.5,3.4)}
  if(play&&now>bellT){bellT=now+.24;const d=hypot(P.x-FC[0],P.z-FC[1]);bellI++;if(d<24&&Math.random()<.55&&AC){const f=[784,880,988,1175,1319,1568][floor(Math.random()*6)];tone(f,f,.5,.035*(1-d/30),'triangle')}}
}

// ───────── Helferlein ─────────
const ELF=(()=>{const sk='#f6c3a0',G='#1f9a55',D2='#14653a',R='#d81f38',W='#fff';
 const body=merge([[new T.CylinderGeometry(.13,.33,.52,22),G,M4(0,.6,0)],[new T.TorusGeometry(.31,.05,8,26),W,M4(0,.36,0,PI/2)],[new T.CylinderGeometry(.245,.265,.09,22),'#3a2320',M4(0,.55,0)],[RBX(.12,.1,.05),'#ffd23d',M4(0,.55,.255)],[SPH,W,M4(0,.83,0,0,0,0,.2,.07,.2)],
  [sph(26,20),sk,M4(0,1.06,0,0,0,0,.29,.27,.27)],[SPH,'#ff9d92',M4(0,1.03,.27,0,0,0,.05)],[SPH,'#ff9d92',M4(.17,.98,.2,0,.6,0,.055,.035,.02)],[SPH,'#ff9d92',M4(-.17,.98,.2,0,-.6,0,.055,.035,.02)],[new T.TorusGeometry(.075,.012,6,14,PI),'#7a2230',M4(0,.965,.245,.2,0,PI)],
  ...[-1,1].flatMap(s=>[[SPH,'#05060d',M4(s*.105,1.1,.235,0,s*.3,0,.043,.058,.03)],[SPH,new T.Color(3,3,3),M4(s*.095,1.123,.262,0,0,0,.013)],[new T.ConeGeometry(.075,.34,10),sk,M4(s*.37,1.09,-.02,0,0,-s*1.25,1,1,.5)]]),
  [new T.TorusGeometry(.26,.06,8,26),W,M4(0,1.22,-.01,PI/2-.12)],[new T.ConeGeometry(.265,.52,20),R,M4(0,1.47,-.05,-.18)],[new T.ConeGeometry(.12,.3,14),R,M4(.05,1.72,-.16,-1.1,0,-.4)],[SPH,W,M4(.1,1.8,-.28,0,0,0,.075)]]),
 arm=merge([[new T.CylinderGeometry(.055,.075,.32,12),G,M4(0,-.15,0)],[SPH,W,M4(0,-.29,0,0,0,0,.085,.04,.085)],[SPH,R,M4(0,-.36,0,0,0,0,.075)]]),
 leg=merge([[new T.CylinderGeometry(.06,.06,.32,12,8),p=>floor(p.y*17+20)%2?W:R,M4(0,-.14,0)],[SPH,D2,M4(0,-.3,.07,0,0,0,.09,.06,.17)],[SPH,'#ffd23d',M4(0,-.23,.25,0,0,0,.035)],[new T.ConeGeometry(.04,.12,8),D2,M4(0,-.27,.23,.6)]]);return{body,arm,leg}})();
const HN=['Pippin','Zimtel','Nuss'],mkHelper=(n,i,x,z,y,pat)=>{
  const o={i,k:'h',n,pat,x:FC[0]+x,y:FY+y,z:FC[1]+z,vx:0,vy:0,vz:0,yaw:i*2,st:0,t:i,sp:0,slap:0,c:0,tg:0,ph:0,pitch:0,cn:0,seen:-9,home:[0,0]};
  const g=o.o=new T.Group(),b=o.b=new T.Group();g.add(b);b.add(mesh(ELF.body));o.p=[[ELF.arm,.2,.78],[ELF.arm,-.2,.78],[ELF.leg,.11,.36],[ELF.leg,-.11,.36]].map(([q,x,y])=>{const m=mesh(q);m.position.set(x,y,0);b.add(m);return m});g.scale.setScalar(1.12);scene.add(g);
  o.lb=label(n,'#c9ffd9');scene.add(o.lb);o.ex=label('!','#ff3b4e');o.ex.scale.set(6,1.2,1);o.ex.visible=false;scene.add(o.ex);NPC.push(o);return o};
const PATR=[[-8,-4.2],[0,-3.8],[7,-3.8],[11.5,1.6],[5,3.6],[1.5,6.5],[-2.8,7],[-8,2],[-3.5,-.2],[8,7.5],[0,11.5]].map(([a,b])=>[FC[0]+a,FC[1]+b,FY]);
const HELP=HN.map((n,i)=>mkHelper(n,13+i,[-4,7,1][i],[0,-3.8,6][i],0,PATR.slice()));
const outOf=x=>{const a=x-FC[0];return a<-15?[FC[0]-23,FC[1]+9.4]:a>17?[FC[0]+26,FC[1]+10.6]:[FC[0],FC[1]+13.4]};
function stepTo(o,x,z,v,dt,y=FY){way(o,x,z,y);const a=atan2(o.wx-o.x,o.wz-o.z);o.yaw+=adiff(a,o.yaw)*min(1,dt*9);o.sp=v;o.x+=sin(a)*v*dt;o.z+=cos(a)*v*dt;o.vx=o.vz=0;collide(o,.36);o.y=gl(o.x,o.z,o.y);return hypot(x-o.x,z-o.z)+(abs(y-o.y)>1.5?9:0)}
function helpAI(o,pl,dt){
  if(o.st===2){const w=glide(o,dt,.9);collide(o,.36,1);o.sp=hypot(o.vx,o.vz);if(o.t<0&&(o.sp<.8||w)){o.st=0;o.t=1.2;o.tg=0;if(w||fDist(o.x,o.z)>24){[o.x,o.z]=outOf(o.x);o.y=FY}}return}
  o.y=gl(o.x,o.z,o.y+.1);const al=now-wakeT<22;
  if(o.st===5){const q=pl.find(p=>p.id===o.tg);if(q&&q.mode===7)o.seen=now;if(!q||now-o.seen>2.5){o.st=0;o.tg=0;return}
    if(stepTo(o,o.out[0]+(o.i%3-1)*.9,o.out[1],3.3,dt)<.9||now>o.ct){act('toss',o.tg,o.i);o.st=0;o.tg=0;o.t=1.5;o.cn=now+3;o.sp=0}return}
  // Eindringlinge suchen
  let q=null,bd=99;if(now>o.cn)for(const p of pl){if(p.mode===7||p.mode===6||p.mode===3||p.pk)continue;const mine=p.id===o.tg,inn=inB(p.x,p.z,.2);if(abs(p.y-o.y)>(mine?3.7:2.3)||!inn&&!(mine&&fDist(p.x,p.z)<20))continue;
    const dx=p.x-o.x,dz=p.z-o.z,d=hypot(dx,dz)||1,cone=(dx*sin(o.yaw)+dz*cos(o.yaw))/d;if((d<2.8-(p.sl||0)*.6||d<(al?16:mine?12:9-(p.sl||0)*2.2)&&(cone>.3||mine))&&los(o.x,o.z,p.x,p.z,o.y)&&d<bd){bd=d;q=p}}
  if(q){if(!o.tg){o.st=4;o.t=.35}o.tg=q.id;o.seen=now;o.lx=q.x;o.lz=q.z;o.ly=q.y}
  if(o.tg){o.st=4;if(o.t>0){o.sp=0;o.yaw+=adiff(atan2(o.lx-o.x,o.lz-o.z),o.yaw)*min(1,dt*12);return}
    if(now-o.seen>3.2){o.tg=0;o.st=0;o.t=1.4;return}
    const d=stepTo(o,o.lx,o.lz,al?4.9:4.15,dt,o.ly);if(q&&hypot(q.x-o.x,q.z-o.z)<1.05&&abs(q.y-o.y)<1.1){act('pack',q.id,o.i);o.st=5;o.tg=q.id;o.seen=now;o.ct=now+48;o.out=outOf(o.x);o.wt=0}else if(!q&&d<.7)o.yaw+=dt*4;return}
  if(o.at>now){o.st=1;if(stepTo(o,o.ax,o.az,3.4,dt,o.ay)<1.6){o.at=0;o.st=0;o.t=2}return}
  if(o.st===1){if(stepTo(o,o.tx,o.tz,1.7,dt,o.ty)<.8||o.t<-40){o.st=0;o.t=.8+Math.random()*2.2}}
  else{o.sp=0;o.yaw+=sin(now*1.3+o.i)*dt*.9;if(o.t<0){o.st=1;o.t=0;[o.tx,o.tz,o.ty]=pick(o.pat)}}
}
function drawHelper(o,dt){
  const g=o.o;g.position.set(o.x,o.y,o.z);g.rotation.y=o.yaw+(o.st===2?now*9*min(1,o.sp/4):0);o.lb.position.set(o.x,o.y+2.5,o.z);const n=near2(o);o.lb.visible=n<500&&o.st!==4;o.ex.visible=o.st===4&&n<2500;o.ex.position.set(o.x,o.y+2.75+abs(sin(now*8))*.2,o.z);
  if(n>14000){g.visible=false;return}g.visible=true;blob(o.x,o.y,o.z,.4);trail(o,o.x,o.y,o.z,o.yaw,0,o.sp,.7);
  o.ph+=dt*(3+o.sp*3.1);const w=min(1,o.sp/2),s=sin(o.ph)*w,[a,b,c,d]=o.p;o.b.position.y=abs(cos(o.ph))*.06*w;
  if(o.st===2){o.b.rotation.x=lerp(o.b.rotation.x,-PI/2,dt*10);o.b.position.y=.25;a.rotation.set(0,0,2+sin(now*20)*.4);b.rotation.set(0,0,-2-sin(now*20)*.4)}
  else{o.b.rotation.x=lerp(o.b.rotation.x,o.st===4?.16:0,min(1,dt*8));if(o.st===5){a.rotation.set(PI,0,.25);b.rotation.set(PI,0,-.25)}else if(o.st===4){a.rotation.set(-1.45+s*.3,0,.1);b.rotation.set(-1.45-s*.3,0,-.1)}else{a.rotation.set(-s*.9,0,.28);b.rotation.set(s*.9,0,-.28)}}
  c.rotation.x=s*.85;d.rotation.x=-s*.85;
}

// ───────── Eingepackt ─────────
const needW=()=>14-rk('entf')*4;
function wiggle(){if(P.mode!==7||now<(P.wl||0))return;P.wl=now+.05;P.wg=now+.18;if(P.car){if(now>(P.wtT||0)){P.wtT=now+4;0}SFX.swing();return}P.fr+=1;SFX.rip();puff(P.x,P.y+.7,P.z,3,2,2);if(P.vy===0&&P.y>-.3){P.vy=2.3;P.y+=.08;P.vx+=(Math.random()-.5)*1.4;P.vz+=(Math.random()-.5)*1.4}if(P.fr>=needW())freeMe()}
function freeMe(){P.mode=0;P.car=0;P.pk=now+9;P.safe=now+2;P.vy=0;P.yaw=camYaw;confetti(P.x,P.y+.6,P.z,46,5);SFX.rip();SFX.up();inc('frei');gain(15);act('free');if(P.y<-.35)enterWater();else{P.vy=5.5;P.y+=.1;toAir(0)}}
function packMe(h){P.mode=7;P.ride=null;P.car=1;P.hi=h;P.lost=0;P.fr=0;P.vx=P.vy=P.vz=0;P.roll=0;P.pitch=0;inc('pack');SFX.crash();confetti(P.x,P.y+.8,P.z,20,3);shake=.4;if(S.gi){S.gi=0;0}else dirty=true}
function packTick(dt){
  P.sp=0;const o=P.car&&NPC[P.hi];
  if(P.car){if(o&&o.st===5&&o.tg===NET.me){P.lost=0;const k=1-exp(-dt*14);P.x=lerp(P.x,o.x,k);P.z=lerp(P.z,o.z,k);P.y=lerp(P.y,o.y+1.55+abs(cos(o.ph))*.07,k);P.yaw=o.yaw}else if((P.lost+=dt)>1.6){P.car=0;P.vy=.1;P.y+=.05}return}
  P.fr=max(0,P.fr-dt*.7);const w=glide(P,dt,2.4);if(P.y<=gl(P.x,P.z,P.y)+.02&&P.vy<=0)P.vy=0;
  if(w||P.y<-.3&&H(P.x,P.z)<-.4){P.y=lerp(P.y,-.45+sin(now*2)*.07,min(1,dt*6));P.vy=0;P.vx*=1-dt;P.vz*=1-dt}
  collide(P,.5,1);
}

// ───────── Orka als Freund ─────────
const oDur=()=>75+rk('orkaf')*30,friend=()=>P.fr0>now,riderOf=()=>{if(P.mode===6)return P;for(const r of remotes.values())if(r.mode===6)return r;return null};P.fr0=0;P.pk=0;P.fr=0;
const hat=(()=>{const m=mesh(merge([[new T.TorusGeometry(.42,.13,10,28),'#fff',M4(0,0,0,PI/2)],[new T.ConeGeometry(.42,.95,22),'#d81f38',M4(0,.45,-.06,-.15)],[new T.ConeGeometry(.17,.5,14),'#d81f38',M4(.1,.92,-.3,-1.2,0,-.3)],[SPH,'#fff',M4(.16,1.0,-.53,0,0,0,.15)]]));m.position.set(0,.93,1.25);m.rotation.x=.12;m.visible=false;orca.o.add(m);return m})();
function giveOrca(){S.gi--;P.fr0=now+oDur();P.fw=0;inc('ofr');gain(40);SFX.gate();confetti(orca.x,max(.3,orca.y+1.3),orca.z,40,5);act('ogift');dirty=true}
function mount(){P.mode=6;P.yaw=orca.yaw;P.vx=sin(P.yaw)*3;P.vz=cos(P.yaw)*3;P.vy=0;P.oa=0;P.x=orca.x+sin(P.yaw)*.8;P.z=orca.z+cos(P.yaw)*.8;P.y=orca.y+1.08;P.roll=0;SFX.splash();inc('orit');0}
function dismount(){P.mode=4;P.vy=5.5;P.y=max(P.y,.1);toAir(0);SFX.jump()}
function orcaRide(dt,mv,wy){
  P.slapCd-=0;if(mv){const d=clamp(adiff(wy,P.yaw),-1,1);P.yaw+=d*dt*2.6;P.lean=lerp(P.lean||0,-d*.45,dt*4)}else P.lean=lerp(P.lean||0,0,dt*4);
  const v=P.dash>0?21:mv?12.5:3,k=1-exp(-dt*2.6);P.vx=lerp(P.vx,sin(P.yaw)*v,P.oa?0:k);P.vz=lerp(P.vz,cos(P.yaw)*v,P.oa?0:k);
  const nx=P.x+P.vx*dt,nz=P.z+P.vz*dt;if(H(nx,nz)<-3.1){P.x=nx;P.z=nz}else{const[a,b]=grad(nx,nz),l=hypot(a,b)||1,d=P.vx*a/l+P.vz*b/l;P.vx-=a/l*d*1.3;P.vz-=b/l*d*1.3;const X=P.x+P.vx*dt,Z=P.z+P.vz*dt;if(H(X,Z)<-3.1){P.x=X;P.z=Z}}
  if(P.oa){P.vy-=15*dt;P.y+=P.vy*dt;if(P.y<.05&&P.vy<0){P.oa=0;P.vy*=.45;puff(P.x,.1,P.z,60,7,9);SFX.splash();SFX.crash();shake=.5;if(now>(P.obT||0)){P.obT=now+4;gain(8)}}}
  else{const ty=I.dive?-7.5:I.jump?10:P.y<-.3?2.4:(.1+sin(now*2)*.06-P.y)*4;P.vy=lerp(P.vy,ty,1-exp(-dt*3.4));P.y+=P.vy*dt;
    if(P.y>.02&&(I.jp||I.jump&&P.vy>4)){P.oa=1;P.vy=max(P.vy,8.2)+(P.dash>0?3.5:0);puff(P.x,.1,P.z,44,5,8);SFX.splash()}}
  if(!P.oa)shipCollide(P,1.7);const f=H(P.x,P.z)+2.5;if(P.y<f&&!P.oa){P.y=f;P.vy=max(0,P.vy)}
  P.pitch=lerp(P.pitch,atan2(P.vy,hypot(P.vx,P.vz)+2),dt*6);P.sp=hypot(P.vx,P.vz);
  if(P.y<-1.2){P.air-=dt;if(P.air<=0){P.air=0;S.en=max(0,S.en-dt*8);if(!I.dive)P.vy=6}}else P.air=min(maxAir(),P.air+dt*22);
  if(P.sp>6&&P.y>-1&&Math.random()<.8)puff(P.x-sin(P.yaw)*2,.1,P.z-cos(P.yaw)*2,2,2.4,2.6);
  for(const r of remotes.values())if(r.mode===6&&r.id<NET.me){dismount();SFX.no();return}
  if(!friend())dismount();
}
function friendTick(){
  if(!P.fr0)return;const l=P.fr0-now;if(l<=0){if(S.gi>0){S.gi--;P.fr0=now+oDur();P.fw=0;SFX.gate();dirty=true}else{P.fr0=0;P.safe=max(P.safe,now+10);if(P.mode===6)dismount();0}}
  else if(l<12&&!P.fw){P.fw=1;SFX.orca()}
}
// Auf allen Geräten: Reitet jemand, folgt der Orka genau dieser Position
function orcaFollow(){const r=riderOf();if(!r)return false;const c=cos(r.pitch||0);orca.x=r.x-sin(r.yaw)*.8*c;orca.z=r.z-cos(r.yaw)*.8*c;orca.y=r.y-1.08-sin(r.pitch||0)*.8;orca.yaw=r.yaw;orca.pitch=r.pitch||0;orca.roll=r===P?P.lean||0:0;orca.st=5;orca.tg=0;orca.sp=r.sp;orca.cd=8;return true}

// ───────── Ereignisse, Aufsammeln, Anzeige ─────────
const giCap=2,ev0=onEvent;
onEvent=(e,by)=>{
  const[k,a,b,c]=e,mine=by===NET.me;
  if(k==='chaos')breakProp(num(a,0,PROP.length-1,-1)|0,by);
  else if(k==='gdrop'){if(giftsW.size<26)giftsW.set(kn(a),{x:num(b,-160,160),z:num(c,-160,160),y:num(e[4],-50,40,FY),t:now+55,s:now,w:now+.7})}
  else if(k==='gtake')giftsW.delete(kn(a));
  else if(k==='pack'){const h=num(b,13,22,13)|0;if(a===NET.me&&play&&hat0()<=0&&P.mode!==7&&P.mode!==6&&P.pk<now)packMe(h)}
  else if(k==='toss'&&a===NET.me&&P.mode===7&&P.car){P.car=0;P.vy=6.5;P.vz=7;P.vx=(Math.random()-.5)*5;P.y+=.1;SFX.swing();0}
  else if(k==='free'&&!mine){const r=remotes.get(by);if(r)confetti(r.x,r.y+.6,r.z,40,5)}
  else if(k==='ogift'&&!mine){confetti(orca.x,max(.3,orca.y+1.3),orca.z,40,5);const r=remotes.get(by);if(r)0}
  else if(k==='slap'&&a===NET.me&&P.mode===7){if(!P.car){P.fr+=4;SFX.rip();puff(P.x,P.y+.7,P.z,12,3,3);if(P.fr>=needW())freeMe()}}
  else if(k==='slap'&&a===NET.me&&P.mode===6){}
  else ev0(e,by);
};
function xmasTick(dt){ // nach der Spielerbewegung
  if(P.mode===0||P.mode===1||P.mode===2||P.mode===4){
    const v=P.sp,h=collide(P,.4,P.mode!==0);if(h&&h.p>=0&&P.mode!==0&&h.v>3.6&&!PROP[h.p].br)act('chaos',h.p);
    if(P.y<FY+.25&&fNear(P.x,P.z))for(const b of BELT){const x=P.x-FC[0],z=P.z-FC[1];if(x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1){const k=PROP.some(p=>p.k==='m'&&p.br)?2.4:1;if(P.mode===0){P.x+=b.v*k*dt;collide(P,.4)}else P.vx=lerp(P.vx,b.v*k*1.5,dt*4)}}
  }
  if(P.mode<6&&P.mode!==2)for(const[id,g]of giftsW)if(g.w<now&&hypot(g.x-P.x,g.z-P.z)<1.15&&abs(P.y-max(gl(g.x,g.z,g.y),-.4))<1.6){if(S.gi<giCap){act('gtake',id);S.gi++;inc('gift');gain(10);SFX.gate();0}else if(now>(P.gfT||0)){P.gfT=now+8;SFX.no()}break}
  friendTick();
}
function slapProp(){if(slapShip())return true;if(!fNear(P.x,P.z))return false;if(slapDeer())return true;let b=null,bd=1.35;for(const q of FB)if(q.p>=0&&!PROP[q.p].br&&abs(P.y-PROP[q.p].fy)<1.6){const cx=clamp(P.x,q.x0,q.x1)-P.x,cz=clamp(P.z,q.z0,q.z1)-P.z,d=hypot(cx,cz);if(d<bd&&(cx*sin(P.yaw)+cz*cos(P.yaw))/(d||1)>.2){bd=d;b=q}}if(b){act('chaos',b.p);return true}return false}
function xmasCtx(){
  const rc=resCtx();if(rc)return rc;
  if(P.mode===7)return{t:P.car?'Festgehalten':'Strampeln!',f(){}};
  if(P.mode===6)return{t:'Absteigen',f:dismount};
  if(P.mode===3&&!(race&&race.on)){const d=hypot(orca.x-P.x,orca.z-P.z,orca.y-P.y);if(friend()){if(d<5.5&&!riderOf())return{t:'Auf den Orka steigen',f:mount}}else if(S.gi>0&&d<17)return{t:'Dem Orka schenken',f:giveOrca}}
  const n=S.nest;if(P.mode===0&&n&&S.gi>0&&nD()<2.6)return{t:'Geschenk einbauen',f:()=>{S.gi--;n.g=min(6,(n.g||0)+1);n.s=min(NSM,n.s+3);if(n.s>=10&&!S.s.n10){S.s.n10=1;0}inc('gbau');gain(35);SFX.up();confetti(n.x,P.y+.8,n.z,24,3);dirty=true}};
  return null;
}
function xmasHud(){
  if(inB(P.x,P.z)&&P.mode!==7&&!S.s.fab){inc('fab');gain(25);0}
  const b=$('xb'),pk=P.mode===7||P.mode===12||P.mode===15||P.mode===17,ins=(fNear(P.x,P.z)||P.ab)&&!(race&&race.on),fr=friend();const lb=inR(P.x,P.z,24),c=P.ab?sBroken():lb?rBroken():nBroken(),CF=P.ab?SFULL:lb?RFULL:CH_FULL;b.hidden=!(pk&&!P.car||ins&&c>0&&!pk||fr)||!!race;if(!b.hidden){const am=!pk&&!(fr&&!(ins&&c>0));b.className=pk?'pk':am?(c>=CF?'voll':''):'fr';$('xi').style.width=(pk?P.fr/(P.mode>14?needS():needW()):!am?(P.fr0-now)/oDur():min(1,c/CF))*100+'%'}
}
// Kamera bleibt vor den Wänden und unter der Decke
function camWall(a,p){if(P.ab&&P.mode!==10){ // an Bord: im Schiffsrahmen prüfen
    const[ax,az]=toL(a.x,a.z),[px,pz]=toL(p.x,p.z);let c=99;for(const q of SPL)if(q.y>a.y-.2&&q.y<c&&ax>q.x0&&ax<q.x1&&az>q.z0&&az<q.z1)c=q.y;const ay=min(a.y,c-.5);if(c<99)p.y=min(p.y,c-.5);const low=a.y<D1-.3;
    for(let i=1;i<=24;i++){const k=i/24,x=lerp(ax,px,k),y=lerp(ay,p.y,k),z=lerp(az,pz,k);if(SB.some(b=>b.w&&y<b.y1+.1&&y>b.y0-.1&&x>b.x0-.28&&x<b.x1+.28&&z>b.z0-.28&&z<b.z1+.28)||SPL.some(q=>y<q.y+.22&&y>q.y-.42&&x>q.x0&&x<q.x1&&z>q.z0&&z<q.z1&&(q.f||abs(x)<hullW(z)))||low&&(abs(x)>4.3||z<-10.3||z>8.7)&&!inSlip(ax,az)){const q=max(.2,k-.06),[X,Z]=toW(lerp(ax,px,q),lerp(az,pz,q));p.set(X,lerp(ay,p.y,q)+(1-q)*.4,Z);if(c<99)p.y=min(p.y,c-.45);return}}return}
  if(inLab(a.x,a.z))p.y=min(p.y,FY+3.1);if(!fNear(a.x,a.z)&&!fNear(p.x,p.z))return;const ins=fIn(a.x,a.z,.6);let ay=ins?min(a.y,FY+2.7):a.y;if(ins)p.y=min(p.y,FY+(abs(a.z-FC[1])>7.6||p.z-FC[1]>8?3.1:4.1));
  let c=99;for(const q of PLAT)if(q.y>a.y-.2&&q.y<c&&a.x>q.x0&&a.x<q.x1&&a.z>q.z0&&a.z<q.z1)c=q.y;if(c<99){ay=min(ay,c-.55);p.y=min(p.y,c-.55)}
  for(let i=1;i<=22;i++){const k=i/22,x=lerp(a.x,p.x,k),y=lerp(ay,p.y,k),z=lerp(a.z,p.z,k);const up=!ins&&fIn(x,z,1.2)&&y>FY+4.2&&y<FY+10-abs(z-FC[1])*.44;
    if(up||FB.some(b=>b.w&&y<(b.y1??FY+4.9)+.1&&y>(b.y0??-99)-.1&&x>b.x0-.3&&x<b.x1+.3&&z>b.z0-.3&&z<b.z1+.3)||PLAT.some(q=>y<q.y+.25&&y>q.y-.5&&x>q.x0&&x<q.x1&&z>q.z0&&z<q.z1)||!ins&&y<FY+4.8&&fIn(x,z)||ins&&y>FY+3.3&&abs(z-FC[1])>8.4){const q=max(.2,k-.06);p.set(lerp(a.x,p.x,q),lerp(ay,p.y,q)+(1-q)*.5,lerp(a.z,p.z,q));if(c<99)p.y=min(p.y,c-.45);return}}}
