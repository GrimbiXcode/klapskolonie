// ═════════ Schlankes Zeichnen ═════════
// Verstreute Dinge (Bäume, Fische, Steine, Korallen …) liegen je Sorte in einem InstancedMesh und wurden immer alle gezeichnet.
// Hier kommt pro Bild nur mit, was die Kamera, ihr Spiegelbild oder der Schatten sieht. Das Spiel schreibt weiter in die vollen Listen.
let instL=[],instN=0,festL=[];const festZ=[];const instZ=[],slF=new T.Frustum(),slM=new T.Matrix4(),slL=new V3(),slL2=new V3();
function instSuche(){instL=[];festL=[];scene.traverse(o=>{
  if(o.isMesh&&!o.isInstancedMesh&&o.material.fog&&o.frustumCulled){const g=o.geometry;if((g.index||g.attributes.position).count>2400)festL.push(o)}
  if(o.isInstancedMesh&&!o.frustumCulled&&!o.material.isShaderMaterial&&!Object.values(o.geometry.attributes).some(a=>a.isInstancedBufferAttribute))instL.push(o)})}
const slAttr=a=>{const b=new T.InstancedBufferAttribute(new Float32Array(a.array.length),a.itemSize);b.setUsage(T.DynamicDrawUsage);return b};
function slNeu(o){
  const s=o.userData.sl={m:slAttr(o.instanceMatrix),c:null,ix:new Int32Array(o.instanceMatrix.count),n:-1,vm:-1,vc:-1},weg=o.dispose.bind(o);
  o.dispose=()=>{const a=o.instanceMatrix,b=o.instanceColor;o.instanceMatrix=s.m;if(s.c)o.instanceColor=s.c;weg();o.instanceMatrix=a;o.instanceColor=b};return s;
}
function schlank(ref){
  if(instN++%90===0)instSuche();
  slF.setFromProjectionMatrix(slM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));const pl=slF.planes,cx=cam.position.x,cy=cam.position.y,cz=cam.position.z,tp=sun.target.position;slL.copy(sun.position).sub(tp).normalize();
  const weit=scene.fog.far*1.15;
  // Gebäude und Schiff ganz im Nebel; das Gelände bleibt
  for(const o of festL){if(!o.visible)continue;const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const r=g.boundingSphere.radius*o.matrixWorld.getMaxScaleOnAxis();if(r<60&&slL2.copy(g.boundingSphere.center).applyMatrix4(o.matrixWorld).distanceTo(cam.position)-r>weit){o.visible=false;festZ.push(o)}}
  for(const o of instL){
    let v=o;while(v&&v.visible)v=v.parent;if(v||!o.count||!o.instanceMatrix)continue;
    const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const bs=g.boundingSphere,bx=bs.center.x,by=bs.center.y,bz=bs.center.z,A=o.instanceMatrix.array,W=o.matrixWorld.elements,ws=o.matrixWorld.getMaxScaleOnAxis(),s=o.userData.sl||slNeu(o),ix=s.ix,cs=o.castShadow,w2=o.material.fog?weit*weit:1e12;
    let n=0,neu=s.vm!==o.instanceMatrix.version;
    for(let i=0,k=0;i<o.count;i++,k+=16){
      if(A[k+13]<-400)continue; // weggelegt
      const q=Math.max(A[k]*A[k]+A[k+1]*A[k+1]+A[k+2]*A[k+2],A[k+4]*A[k+4]+A[k+5]*A[k+5]+A[k+6]*A[k+6],A[k+8]*A[k+8]+A[k+9]*A[k+9]+A[k+10]*A[k+10]);if(q<1e-10)continue;
      const r0=bs.radius*sqrt(q)*ws,r=r0*1.15+.8,lx=A[k]*bx+A[k+4]*by+A[k+8]*bz+A[k+12],ly=A[k+1]*bx+A[k+5]*by+A[k+9]*bz+A[k+13],lz=A[k+2]*bx+A[k+6]*by+A[k+10]*bz+A[k+14];
      const x=W[0]*lx+W[4]*ly+W[8]*lz+W[12],y=W[1]*lx+W[5]*ly+W[9]*lz+W[13],z=W[2]*lx+W[6]*ly+W[10]*lz+W[14];
      let da=false;
      if(cs){const dx=x-tp.x,dy=y-tp.y,dz=z-tp.z,a=dx*slL.x+dy*slL.y+dz*slL.z;da=a>-95&&a<62+r&&dx*dx+dy*dy+dz*dz-a*a<(34+r)*(34+r)}
      if(!da){const dx=x-cx,dy=y-cy,dz=z-cz,d2=dx*dx+dy*dy+dz*dz;
        if(r0*r0>2.2e-6*d2&&(d2<w2||r0>40)){ // kleiner als etwa ein Bildpunkt: weg
          da=true;for(let j=0;j<6;j++){const p=pl[j],u=p.normal;if(u.x*x+u.y*y+u.z*z+p.constant<-r){da=false;break}}
          if(!da&&ref){da=true;for(let j=0;j<6;j++){const p=pl[j],u=p.normal;if(u.x*x-u.y*y+u.z*z+p.constant<-r){da=false;break}}}}}
      if(da){if(ix[n]!==i){ix[n]=i;neu=true}n++}
    }
    const C=o.instanceColor;if(C&&!s.c){s.c=slAttr(C);neu=true}
    const nc=C&&(neu||n!==s.n||s.vc!==C.version);
    if((neu||n!==s.n)&&n){const B=s.m.array;for(let j=0;j<n;j++){const a=ix[j]*16,b=j*16;for(let e=0;e<16;e++)B[b+e]=A[a+e]}s.m.clearUpdateRanges();s.m.addUpdateRange(0,n*16);s.m.needsUpdate=true}
    if(nc&&n){const Q_=C.array,B=s.c.array;for(let j=0;j<n;j++){const a=ix[j]*3,b=j*3;B[b]=Q_[a];B[b+1]=Q_[a+1];B[b+2]=Q_[a+2]}s.c.clearUpdateRanges();s.c.addUpdateRange(0,n*3);s.c.needsUpdate=true}
    s.n=n;s.vm=o.instanceMatrix.version;s.vc=C?C.version:-1;
    instZ.push(o,o.instanceMatrix,C,o.count);o.instanceMatrix=s.m;if(C)o.instanceColor=s.c;o.count=n;
  }
}
function schlankEnde(){for(let i=0;i<instZ.length;i+=4){const o=instZ[i];o.instanceMatrix=instZ[i+1];o.instanceColor=instZ[i+2];o.count=instZ[i+3]}instZ.length=0;for(const o of festZ)o.visible=true;festZ.length=0}

// Shader übersetzen, bevor man sie zum ersten Mal sieht. Der Ladeschirm wartet nur auf die im Startbild,
// die übrigen Gebiete folgen danach in kleinen Portionen im Hintergrund
const shBau=l=>{const v=ren.getRenderTarget();ren.setRenderTarget(RT);try{ren.compile({traverse:f=>l.forEach(f),traverseVisible(){}},cam,scene)}finally{ren.setRenderTarget(v)}},
 shFertig=()=>ren.info.programs.filter(p=>p.isReady());
let shRest=[];
async function vorbereiten(sag){
  try{
    step(1/60);cam.updateMatrixWorld();scene.updateMatrixWorld(); // setzt Kamera und Sichtbarkeit wie im ersten Bild
    const F=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)),nah=new Map(),fern=new Map();
    const geh=(o,da)=>{da=da&&o.visible;if((o.isMesh||o.isPoints||o.isLine||o.isSprite)&&o.material){const g=o.geometry.attributes,c=g.color;
      for(const m of [o.material].flat()){const k=[m.uuid,!!o.isInstancedMesh,!!o.instanceColor,c?c.itemSize:0,!!g.uv,!!g.normal,!!g.tangent].join();if(nah.has(k))continue;if(da&&(!o.frustumCulled||F.intersectsObject(o))){nah.set(k,o);fern.delete(k)}else if(!fern.has(k))fern.set(k,o)}}
      for(const q of o.children)geh(q,da)};geh(scene,true);shRest=[...fern.values()];
    const bild=()=>window.LADE?.bild()||new Promise(r=>setTimeout(r,16)),L=[...nah.values()];let t=performance.now();const t0=t;
    for(let i=0;i<L.length;i++){shBau([L[i]]);if(performance.now()-t>60){sag(.4*i/L.length);await bild();t=performance.now()}}
    // Bildeffekte: Zwischenbilder und Ausgabe
    for(const[m,r]of[[mDown,BL[0]],[mUp,BL[0]],[mRay,GR],...(STY&&RT2?[[mOut,RT2],[mSt,null]]:[[mOut,null]])]){FSQ.material=m;ren.setRenderTarget(r);ren.compile(fScene,fCam)}ren.setRenderTarget(null);
    for(let n;performance.now()-t0<20000&&(n=shFertig().length)<ren.info.programs.length;){sag(.4+.6*n/ren.info.programs.length);await bild()}
    for(const p of shFertig()){p.getUniforms();if(performance.now()-t>60){await bild();t=performance.now()}}
  }catch(e){console.warn(e)}
}
// Höchstens vier gleichzeitig, damit das Spiel daneben flüssig bleibt
const shGut=new WeakSet();
function vorbereitenRest(){const w=ms=>setTimeout(vorbereitenRest,ms);try{
  const P_=ren.info.programs,t=performance.now();for(const p of P_)if(!shGut.has(p)&&p.isReady()){p.getUniforms();shGut.add(p);if(performance.now()-t>5)return w(16)}
  if(P_.filter(p=>!shGut.has(p)).length>3)return w(50);
  if(shRest.length){while(shRest.length&&performance.now()-t<5&&P_.filter(p=>!shGut.has(p)).length<4){const o=shRest.shift();if(o.parent)shBau([o])}return w(16)}if(P_.some(p=>!shGut.has(p)))w(100)}catch(e){console.warn(e)}}

// Auflösung gleitend: Wird es knapp, zeichnet «Auto» zuerst mit weniger Bildpunkten, erst danach mit weniger Effekten
let feinT=0,feinOk=0,feinMax=1;
function feinTick(dt){
  if(gfxSet!=='auto'||dt>.2||document.hidden)return;slow=lerp(slow,dt,.03);fc++;feinT+=dt;
  if(fc>90&&slow>.0205){feinOk=0;if(feinT<12&&feinK<1)feinMax=feinK; // gerade erst erhöht und schon zu langsam: nicht nochmals versuchen
    if(feinK>.62)feinK=max(.6,feinK-(slow>.028?.2:.1));else if(Q>0){Q--;feinK=.85}else return;fc=0;feinT=0;slow=.016;resize()}
  else if(slow<.0176){feinOk+=dt;if(feinOk>12&&feinK+.1<=feinMax+.001){feinK=min(1,feinK+.1);feinOk=0;feinT=0;fc=0;resize()}}else feinOk=0;
}
