// ═════════ Räume ausschmücken: Gerüst für die raum_*.js. Jedes Stockwerk ist ein eigenes Netz und verschwindet, wenn niemand in der Nähe ist ═════════
const RAUMG=[],RAUML=[];
// Orte ausserhalb der Stadt gehen genauso: ORT.fabrik … statt eines Hauses, f ist dann die Höhe des Fussbodens in lokalen Metern
// fb: feste Körper als Kästen der Insel (Fabrik, Station), sonst wie in der Stadt. hoch: Stockwerke einzeln ausblenden
const ORT=(()=>{const o=(ort,x,y,z,w,g,r,e)=>({ort,x,y,z,w,c:cos(w),s:sin(w),g,r,st:1,m:FAB,...e}),A={fabrik:o('fabrik',FC[0],FY,FC[1],0,factoryG,58,{fb:1,hoch:1}),station:o('station',RS[0],FY,RS[1],0,resG,48,{fb:1}),
  kevin:o('kevin',BGX+RA,RY,BGZ+RB,0,BGF,60),bunker:o('bunker',UX,UY,UZ,0,UG,75)};
 STN_.forEach(([a,b],n)=>{const nx=GP[n===0?1:n===1?5:GP.length-2],w=n===2?atan2(a-nx.a,b-nx.b):atan2(nx.a-a,nx.b-b);A['bahn'+n]=o('bahn'+n,BGX+a,bY(a,b),BGZ+b,w-PI/2,BGF,60)});return A})();
const oY=(h,f)=>h.ort?f:mY(f),oGr=h=>h.g||HI[h.i],ortNah=h=>{const c=cam.position;return h.ort==='bunker'?inU(c.x,c.y,c.z):c.y>-12&&hypot(c.x-h.x,c.z-h.z)<h.r};
// Auf der Insel zählen Kästen (FB) statt der Körper aus addS
const ortAb=h=>{if(!h.fb)return()=>{};const alt=addS;addS=o=>{const a=o.t===1?o.r:abs(o.hx*o.c)+abs(o.hz*o.s),b=o.t===1?o.r:abs(o.hx*o.s)+abs(o.hz*o.c);FB.push({x0:o.x-a,x1:o.x+a,z0:o.z-b,z1:o.z+b,y0:o.y0,y1:o.y1,w:0,p:-1});return o};return()=>{addS=alt}};
// ortDing(ort, 'art', x, z, f): wie dg, für Orte. Handler in DTU, Beschriftung in LBT
const ODING=[],ortDing=(h,k,x,z,f=0,o={})=>{if(kS)return;const[X,Z]=hsW(h,x,z);ODING.push({h,k,x:X,z:Z,y:h.y+f+.05,t:0,...o})};
{const alt=context;context=()=>{if(P.mode<2&&!P.ab&&!(race&&race.on)&&!P.dr){let b=null,m=1.35;for(const q of ODING){const e=hypot(q.x-P.x,q.z-P.z);if(e<m&&abs(q.y-P.y)<1){m=e;b=q}}if(b)return{t:b.k,k:'o'+ODING.indexOf(b),h:b.halt||0,f:()=>DTU[b.k](b)}}return alt()}}
// raum(haus, stockwerk, y=>{ kBox(x,y+…,z,…) … }): lokale Koordinaten, Tür bei +z. y ist der Fussboden. Läuft zweimal (Kollision, Bild), Kisten ohne Fasen: spart mehr als die Hälfte
const raum=(h,f,fn)=>{const g=new T.Group(),ab=ortAb(h);oGr(h).add(g);const kR=kRnd;kRnd=0;bau(()=>{kFrame(h.x,h.y,h.z,h.w);fn(oY(h,f))},h.m||HFM,g);kRnd=kR;ab();g.traverse(o=>{if(o.isMesh)o.castShadow=false});RAUMG.push({g,h,f});return g};
// raumDing(haus, stockwerk, mesh, x, y, z, ry): einzelnes, bewegliches Teil. y ab Fussboden
const raumDing=(h,f,o,x,y,z,ry=0)=>{const r=RAUMG.find(r=>r.h===h&&r.f===f),[X,Z]=hsW(h,x,z);o.position.set(X,h.y+oY(h,f)+y,Z);o.rotation.y=h.w+ry;o.castShadow=false;r.g.add(o);return o};
// raumLeben(haus, stockwerk, dt=>{…}): läuft nur, solange die Kamera in der Nähe dieses Stockwerks ist
const raumLeben=(h,f,fn)=>RAUML.push({h,f,fn});
const raumDa=(h,f,m=3.6)=>h.ort?ortNah(h)&&(!h.hoch||abs(cam.position.y-h.y-f-1.6)<m):HI[h.i].visible&&(h.st<2||abs(cam.position.y-h.y-mY(f)-1.6)<m);
// Bilder für Wände und Böden: const A=bildAtlas(1024); A.feld('name',w,h,(x,w,h)=>{…Canvas…}); A.bild(h,f,'name',x,y,z,ry,breite,höhe); A.boden(h,f,'name',x,z,ry,breite,tiefe); zuletzt A.fertig()
function bildAtlas(N=1024,vorn=0){const k=document.createElement('canvas');k.width=k.height=N;const x=k.getContext('2d'),Z={},Q=new Map();let X=0,Y=0,H=0;
 const add=(h,f,n,p)=>{const s=(h.ort||h.i)+'|'+f;if(!Z[n])throw Error('Bild fehlt: '+n);(Q.get(s)||Q.set(s,{h,f,l:[]}).get(s)).l.push([n,p])};
 return{feld(n,w,h,fn){if(X+w+4>N){X=0;Y+=H+4;H=0}H=max(H,h);if(Y+h+4>N)throw Error('Atlas voll bei '+n);x.save();x.translate(X+2,Y+2);x.beginPath();x.rect(0,0,w,h);x.clip();fn(x,w,h);x.restore();Z[n]=[(X+2)/N,1-(Y+2)/N,(X+2+w)/N,1-(Y+2+h)/N];X+=w+4},
  bild(h,f,n,a,y,b,ry,w,H_){const c=cos(ry)*w/2,s=sin(ry)*w/2;add(h,f,n,[[a-c,y+H_/2,b+s],[a+c,y+H_/2,b-s],[a-c,y-H_/2,b+s],[a+c,y-H_/2,b-s]])},
  boden(h,f,n,a,b,ry,w,d,e=.045){const c=cos(ry),s=sin(ry),p=(u,v)=>[a+u*c+v*s,e,b-u*s+v*c];add(h,f,n,[p(-w/2,-d/2),p(w/2,-d/2),p(-w/2,d/2),p(w/2,d/2)])},
  fertig(){let q=k;if(matchMedia('(pointer:coarse)').matches){q=document.createElement('canvas');q.width=q.height=N/2;q.getContext('2d').drawImage(k,0,0,N/2,N/2);k.width=k.height=1} // Handy: halbe Auflösung, ein Viertel Speicher
   const tx=new T.CanvasTexture(q);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;const m=patch(new T.MeshStandardMaterial({map:tx,alphaTest:.4,roughness:.85,side:vorn?T.FrontSide:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),'raumbild',{emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(.22,.19,.18);`});
   for(const{h,f,l}of Q.values()){const P_=[],U_=[],N_=[],I_=[];for(const[n,p]of l){const[u0,v0,u1,v1]=Z[n],i=P_.length/3,e=p[1].map((v,j)=>v-p[0][j]),g=p[2].map((v,j)=>v-p[0][j]),o=[g[1]*e[2]-g[2]*e[1],g[2]*e[0]-g[0]*e[2],g[0]*e[1]-g[1]*e[0]],L=hypot(...o)||1,no=[(o[0]*h.c+o[2]*h.s)/L,o[1]/L,(-o[0]*h.s+o[2]*h.c)/L];p.forEach(([a,y,b],j)=>{const[wx,wz]=hsW(h,a,b);P_.push(wx,h.y+oY(h,f)+y,wz);U_.push(j%2?u1:u0,j<2?v0:v1);N_.push(...no)});I_.push(i,i+2,i+1,i+1,i+2,i+3)}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P_,3));g.setAttribute('normal',new T.Float32BufferAttribute(N_,3));g.setAttribute('uv',new T.Float32BufferAttribute(U_,2));g.setIndex(I_);const o=new T.Mesh(g,m);o.receiveShadow=true;let r=RAUMG.find(r=>r.h===h&&r.f===f);if(!r){r={g:new T.Group(),h,f};oGr(h).add(r.g);RAUMG.push(r)}r.g.add(o)}}}}
{const alt=feTick;feTick=dt=>{alt(dt);for(const r of RAUMG)r.g.visible=raumDa(r.h,r.f,6.5);for(const r of RAUML)if(raumDa(r.h,r.f))r.fn(dt)}}
