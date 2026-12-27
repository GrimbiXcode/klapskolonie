// ═════════ Hunger: Gedankenblase mit Essen. Je länger der Hunger, desto grösser die Blase und die Portion ═════════
SFX.knurr=()=>{tone(95,58,.35,.2,'sawtooth',0,.05);tone(62,104,.3,.18,'sawtooth',.3,.05);tone(100,44,.6,.2,'sawtooth',.58,.05)};
const HUZ=[0,18,40,65,95,130,170],HUA=30; // ab so vielen Sekunden gilt die Stufe; darunter beginnt der Hunger
// Jede Stufe: was darin vorkommt. Gezeichnet werden die echten Figuren aus dem Spiel: [Geometrie oder Objekt, Drehung, Neigung]
const HUI=(()=>{const f=(...m)=>merge(m.map(q=>[FISHG,'#ffb35c',M4(...q)])),essen=i=>()=>[FOG[i],.6,.55],pa=(...g)=>{const o=new T.Group();for(const[q,x=0,y=0,z=0,s=1]of g){const m=new T.Mesh(q);m.position.set(x,y,z);m.scale.setScalar(s);o.add(m)}return o};
 return[
 [()=>[FISHG,1.4,.1],essen(7),essen(5)],
 [essen(1),essen(0),essen(4),()=>[pa([FISHG],[FISHG,0,.27,.1],[FISHG,0,-.27,-.1]),1.4,.1]],
 [()=>[kGeo(crabP),.5,.35],()=>[EGGG,0,.1],()=>[makePenguin(0,COLS[2],0),.5,.1]],
 [()=>[pa([GEIK],[GEIB[0],0,.63],[GEIB[1],0,.63]),1.1,.12],()=>[SEALG,1,.15],()=>[makePenguin(2,COLS[1],0),.5,.1]],
 [()=>[huStand(1),.35,.05],()=>[huStand(4),-.35,.05],()=>[pa([huStand(2),-.5],[huStand(6),.5],[huStand(9),0,0,-.5]),0,.1]],
 [()=>[ORCG,1.15,.12],()=>[pa([huStand(3),-.6],[ORCG,1.6,1,-1,.6]),1,.1],()=>[wal.geometry,1.2,.12]],
 [()=>[merge([[sph(40,28),p=>sin(p.x*5+sin(p.y*7))+sin(p.y*6+p.z*4)>.5?'#5cb85a':abs(p.y)>.86?'#ffffff':'#3d8fe0',M4(0,0,0,.2,0,.3)]]),.4,.1],
  ()=>[merge([[sph(40,28),p=>sin(p.x*9+1)*sin(p.y*9)*sin(p.z*9+.5)>.42?'#d99a1c':'#ffd65c',M4()]]),.3,.1],()=>[ORCG,1.15,.12]]]})();
const HUSZ={s:null},HUIK=new Map(),HUM_=new Map();
// Bild einer Speise, einmal gebacken und dann als Leinwand behalten
function huBild(st,i){const key=st+'_'+i;let k=HUIK.get(key);if(!k)HUIK.set(key,k=objBild(...HUI[st][i](),176));return k}
// Zeichnet ein einzelnes Objekt oder eine Geometrie auf eine eigene Leinwand. echt: mit den eigenen Materialien, sonst nur Eckenfarben
function objBild(g,yaw,nei,N,echt){let k;const H_=HUSZ;
 if(!H_.s){const s=H_.s=new T.Scene(),d=new T.DirectionalLight('#fff',PI*.5);d.position.set(.5,1,1);s.add(new T.AmbientLight('#fff',PI*.66),d);const m=H_.m=new T.MeshLambertMaterial({vertexColors:true});m.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <dithering_fragment>','gl_FragColor.rgb=sqrt(clamp(gl_FragColor.rgb,0.,1.));')};H_.m=m;H_.c=new T.OrthographicCamera(-1,1,1,-1,.1,400)}
 const o=new T.Group(),q=g.isObject3D?g:new T.Mesh(g);o.add(q);o.rotation.set(nei,yaw,0);o.traverse(e=>{e.layers.set(0);e.frustumCulled=false});H_.s.add(o);o.updateMatrixWorld(true);
 const B=new T.Box3().setFromObject(o,true),m=B.getCenter(new V3()),e=B.getSize(new V3()),r=max(e.x,e.y)/2*1.04,c=H_.c;c.left=c.bottom=-r;c.right=c.top=r;c.updateProjectionMatrix();c.position.set(m.x,m.y,m.z+e.z+50);c.far=e.z*2+100;c.updateProjectionMatrix();
 const rt=new T.WebGLRenderTarget(N,N,{samples:4}),cc=ren.getClearColor(new T.Color()),ca=ren.getClearAlpha(),au=ren.shadowMap.autoUpdate,vor=ren.getRenderTarget(),px=new Uint8Array(N*N*4);
 ren.shadowMap.autoUpdate=false;ren.setClearColor(0,0);ren.setRenderTarget(rt);ren.clear();H_.s.overrideMaterial=echt?null:H_.m;ren.render(H_.s,c);ren.readRenderTargetPixels(rt,0,0,N,N,px);ren.setRenderTarget(vor);ren.shadowMap.autoUpdate=au;ren.setClearColor(cc,ca);rt.dispose();o.removeFromParent();
 k=document.createElement('canvas');k.width=k.height=N;const x=k.getContext('2d'),d=x.createImageData(N,N);for(let y=0;y<N;y++)d.data.set(px.subarray((N-1-y)*N*4,(N-y)*N*4),y*N*4);if(echt)for(let i=0;i<d.data.length;i++)if(i%4<3)d.data[i]=sqrt(d.data[i]/255)*255;x.putImageData(d,0,0);return k}
function huTex(st,i){const key=st+'_'+i;let t=HUM_.get(key);if(t)return t;const k=document.createElement('canvas'),x=k.getContext('2d');k.width=k.height=320;
 const W=[[160,120,92],[78,128,58],[242,128,58],[112,66,54],[204,64,56],[112,186,50],[206,188,50],[160,56,50],[160,196,50]],zu=[[88,262,20],[58,298,12]],kreis=(l,p)=>{x.beginPath();for(const[a,b,r]of l){x.moveTo(a+r+p,b);x.arc(a,b,r+p,0,TAU)}x.fill()};
 x.fillStyle='#2a2b4a';kreis(W,6);kreis(zu,5);x.fillStyle='#fffdf6';kreis(W,0);kreis(zu,0);
 const b=huBild(st,i),g=st>1?150:140;x.drawImage(b,160-g/2,122-g/2,g,g);
 if(st>1){x.strokeStyle='#8f99b3';x.fillStyle='#8f99b3';x.lineWidth=8;x.lineCap='round';const l=(...p)=>{x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[2],p[3]);x.stroke()};l(62,112,62,166);x.lineWidth=5;for(const e of[-10,0,10])l(62+e,84,62+e,104);l(52,106,72,106);x.lineWidth=8;l(256,136,256,166);x.beginPath();x.moveTo(251,136);x.lineTo(251,82);x.quadraticCurveTo(272,96,266,136);x.fill()}
 t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;HUM_.set(key,t);return t}
const huNeu=eigen=>{const s=new T.Sprite(new T.SpriteMaterial({depthWrite:false,depthTest:!eigen,transparent:true}));s.center.set(.14,.04);s.renderOrder=7;s.layers.set(2);s.visible=false;scene.add(s);return{s,k:0,st:-1,i:0,key:''}};
const huIch=huNeu(1),huSchau=new V3();
// st -1: nichts. gr: wie gross
function huZeig(b,st,gr,x,y,z,dt){const u=now%9,an=st>=0&&(st>1||u<4+st*1.5);b.k=clamp(b.k+(an?dt*4:-dt*6),0,1);b.s.visible=b.k>.01;if(!b.s.visible)return;
 if(st>=0){const L=HUI[st].length,i=floor(now/2.8)%L,key=st+'_'+i;if(key!==b.key){b.key=key;b.s.material.map=huTex(st,i);b.s.material.needsUpdate=true}}
 const e=b.k*b.k*(3-2*b.k)*(1+.06*sin(b.k*PI))*gr*(1+.025*sin(now*2.2));b.s.scale.set(e,e,1);huSchau.set(1,0,0).applyQuaternion(cam.quaternion);b.s.position.set(x+huSchau.x*.22,y+.06+.04*sin(now*1.7),z+huSchau.z*.22)}
const huStufe=t=>{let s=0;while(s<HUZ.length-1&&t>=HUZ[s+1])s++;return s};
const HUT=[,,'Dein Bauch redet mit dir.','Die Geiss sieht heute besonders zart aus.','Menschen. Mit etwas Senf …','Ein ganzer Orka. Warum eigentlich nicht?','Nur ein kleiner Bissen vom Planeten.'];
function hungerTick(dt){
 const en=S.en,vor=P.huE??en;P.huE=en;let st=-1;
 if(play&&hatT<=0){
  if(P.hu>=0){if(en>=HUA+5){P.hu=-1;if(huIch.k>.3){SFX.plopp();puff(P.x,P.y+1.6*scl(),P.z,12,1.5,2)}}else if(en>vor+4)P.hu=min(P.hu,HUZ[max(0,huStufe(P.hu)-2)]);else P.hu+=dt}
  else if(en<HUA)P.hu=0;
  if(P.hu>=0){st=huStufe(P.hu);if(st!==P.huS){if(st>(P.huS??-1)){SFX.knurr();if(HUT[st])toast(HUT[st])}P.huS=st}
   // Wer so angeschaut wird, merkt es
   if(st===4&&now>(P.huL||0)){P.huL=now+3;const o=LEU_S.find(o=>!(o.fl>now)&&hypot(o.x-P.x,o.z-P.z)<5&&abs(o.y-P.y)<2);if(o){P.huL=now+14;sag_(o,pick(['Warum schaust du mich so an?','Ich schmecke nicht!','Ist das Senf in deiner Flosse?','Hör auf zu sabbern!']))}}}
  else P.huS=-1}
 P.huN=st+1;const frei=st>=0&&P.mode!==10&&!(race&&race.on);
 huZeig(huIch,frei?st:-1,min(2.5,.95+max(0,P.hu)*.0092),P.x,P.y+1.2*scl(),P.z,dt);
 for(const r of remotes.values()){if(!r.hu&&!r.hub)continue;const b=r.hub||(r.hub=huNeu(0));huZeig(b,(r.hu|0)-1,.95+(r.hu|0)*.22,r.x,r.y+1.2*(r.o?r.o.scale.x:1)+.2,r.z,dt)}}
