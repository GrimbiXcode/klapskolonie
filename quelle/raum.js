// ═════════ Räume ausschmücken: Gerüst für die raum_*.js. Jedes Stockwerk ist ein eigenes Netz und verschwindet, wenn niemand in der Nähe ist ═════════
const RAUMG=[],RAUML=[];
// raum(haus, stockwerk, y=>{ kBox(x,y+…,z,…) … }): lokale Koordinaten, Tür bei +z. y ist der Fussboden. Läuft zweimal (Kollision, Bild), Kisten ohne Fasen: spart mehr als die Hälfte
const raum=(h,f,fn)=>{const g=new T.Group();HI[h.i].add(g);const kR=kRnd;kRnd=0;bau(()=>{kFrame(h.x,h.y,h.z,h.w);fn(mY(f))},HFM,g);kRnd=kR;g.traverse(o=>{if(o.isMesh)o.castShadow=false});RAUMG.push({g,h,f});return g};
// raumDing(haus, stockwerk, mesh, x, y, z, ry): einzelnes, bewegliches Teil. y ab Fussboden
const raumDing=(h,f,o,x,y,z,ry=0)=>{const r=RAUMG.find(r=>r.h===h&&r.f===f),[X,Z]=hsW(h,x,z);o.position.set(X,h.y+mY(f)+y,Z);o.rotation.y=h.w+ry;o.castShadow=false;r.g.add(o);return o};
// raumLeben(haus, stockwerk, dt=>{…}): läuft nur, solange die Kamera in der Nähe dieses Stockwerks ist
const raumLeben=(h,f,fn)=>RAUML.push({h,f,fn});
const raumDa=(h,f,m=3.6)=>HI[h.i].visible&&(h.st<2||abs(cam.position.y-h.y-mY(f)-1.6)<m);
// Bilder für Wände und Böden: const A=bildAtlas(1024); A.feld('name',w,h,(x,w,h)=>{…Canvas…}); A.bild(h,f,'name',x,y,z,ry,breite,höhe); A.boden(h,f,'name',x,z,ry,breite,tiefe); zuletzt A.fertig()
function bildAtlas(N=1024){const k=document.createElement('canvas');k.width=k.height=N;const x=k.getContext('2d'),Z={},Q=new Map();let X=0,Y=0,H=0;
 const add=(h,f,n,p)=>{const s=h.i+'|'+f;if(!Z[n])throw Error('Bild fehlt: '+n);(Q.get(s)||Q.set(s,{h,f,l:[]}).get(s)).l.push([n,p])};
 return{feld(n,w,h,fn){if(X+w+4>N){X=0;Y+=H+4;H=0}H=max(H,h);if(Y+h+4>N)throw Error('Atlas voll bei '+n);x.save();x.translate(X+2,Y+2);x.beginPath();x.rect(0,0,w,h);x.clip();fn(x,w,h);x.restore();Z[n]=[(X+2)/N,1-(Y+2)/N,(X+2+w)/N,1-(Y+2+h)/N];X+=w+4},
  bild(h,f,n,a,y,b,ry,w,H_){const c=cos(ry)*w/2,s=sin(ry)*w/2;add(h,f,n,[[a-c,y+H_/2,b+s],[a+c,y+H_/2,b-s],[a-c,y-H_/2,b+s],[a+c,y-H_/2,b-s]])},
  boden(h,f,n,a,b,ry,w,d,e=.045){const c=cos(ry),s=sin(ry),p=(u,v)=>[a+u*c+v*s,e,b-u*s+v*c];add(h,f,n,[p(-w/2,-d/2),p(w/2,-d/2),p(-w/2,d/2),p(w/2,d/2)])},
  fertig(){let q=k;if(matchMedia('(pointer:coarse)').matches){q=document.createElement('canvas');q.width=q.height=N/2;q.getContext('2d').drawImage(k,0,0,N/2,N/2);k.width=k.height=1} // Handy: halbe Auflösung, ein Viertel Speicher
   const tx=new T.CanvasTexture(q);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;const m=patch(new T.MeshStandardMaterial({map:tx,alphaTest:.4,roughness:.85,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),'raumbild',{emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(.22,.19,.18);`});
   for(const{h,f,l}of Q.values()){const P_=[],U_=[],N_=[],I_=[];for(const[n,p]of l){const[u0,v0,u1,v1]=Z[n],i=P_.length/3,e=p[1].map((v,j)=>v-p[0][j]),g=p[2].map((v,j)=>v-p[0][j]),o=[g[1]*e[2]-g[2]*e[1],g[2]*e[0]-g[0]*e[2],g[0]*e[1]-g[1]*e[0]],L=hypot(...o)||1,no=[(o[0]*h.c+o[2]*h.s)/L,o[1]/L,(-o[0]*h.s+o[2]*h.c)/L];p.forEach(([a,y,b],j)=>{const[wx,wz]=hsW(h,a,b);P_.push(wx,h.y+mY(f)+y,wz);U_.push(j%2?u1:u0,j<2?v0:v1);N_.push(...no)});I_.push(i,i+2,i+1,i+1,i+2,i+3)}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P_,3));g.setAttribute('normal',new T.Float32BufferAttribute(N_,3));g.setAttribute('uv',new T.Float32BufferAttribute(U_,2));g.setIndex(I_);const o=new T.Mesh(g,m);o.receiveShadow=true;let r=RAUMG.find(r=>r.h===h&&r.f===f);if(!r){r={g:new T.Group(),h,f};HI[h.i].add(r.g);RAUMG.push(r)}r.g.add(o)}}}}
{const alt=feTick;feTick=dt=>{alt(dt);for(const r of RAUMG)r.g.visible=raumDa(r.h,r.f,6.5);for(const r of RAUML)if(raumDa(r.h,r.f))r.fn(dt)}}
