// ═════════ Weltteile: werden erst für die Reise geladen, gebaut und nach der Abreise wieder abgeräumt ═════════
// Die Quellen eines Weltteils liegen in quelle/welt/<ziel>/. Er gibt mit WELTTEIL ab, was er kann; das Spiel fragt überall nur WELT (siehe agents/technik.md).
// Jeder Weltteil hat seinen eigenen Platz auf der Karte (x > WELTX). So weiss man allein aus dem Ort, wer wo ist.
const WZIEL={tokoro:{n:'Tokoro',x:3200},drunten:{n:'Drunten',x:6750},probe:{n:'Probeinsel',x:5200,test:1}};                       // test: nur in Tests erreichbar
const WMELD={alt:'Flug annulliert. Bitte Seite neu laden.',netz:'Flug verspätet. Oben ist kein Netz.',bau:'Flug annulliert. Das Ziel ist noch nicht fertig.'};
const WTOR2=[-346,700];                                                 // Gate 2: hierhin zurück, wenn ein Ziel nicht zu erreichen ist
const weltVon=x=>Object.keys(WZIEL).find(k=>abs(WZIEL[k].x-x)<WELTR&&(!WZIEL[k].test||window.__test));
const WSTAT={stueck:0,wo:0,bild:0,pausen:0,ms:0};                                   // längstes Stück am Hauptthread, für Messungen
let wLauf=null,wLeer=0,wWo=0;                                           // wWo: wie weit das Laden ist, damit man das längste Stück findet
const setBebe=v=>{shake=max(shake,v)};                                  // Weltteile dürfen Werte des Spiels nur lesen, darum Setzer
const wKam=(yaw,pit)=>{if(yaw!==undefined)camYaw=yaw;if(pit!==undefined)camPit=pit;camInit=false};      // Kamera neu ansetzen, zum Beispiel nach einem Sprung an einen andern Ort
const bauFrei=(f,m,g)=>{const a=addS;addS=o=>o;try{return bau(f,m,g)}finally{addS=a}};                // wie bau, aber ohne feste Körper: für Teile, die sich bewegen oder gedreht werden
const wPause=()=>new Promise(r=>{let z=0;const f=()=>{if(!z){z=1;clearTimeout(u);r()}},u=setTimeout(f,document.hidden?0:120);requestAnimationFrame(()=>setTimeout(f))});
// Lässt nach je MS Millisekunden ein Bild durch
function wTakter(){let t=performance.now();const da=()=>{const d=performance.now()-t;if(wWo===1.3)WSTAT.bild=max(WSTAT.bild,d);else if(d>WSTAT.stueck){WSTAT.stueck=d;WSTAT.wo=wWo}return d};
  return async(zwang)=>{if(da()<(play?5:40)&&!zwang)return;WSTAT.pausen++;await wPause();t=performance.now()}}
/** Lädt einen Weltteil. Gibt '' zurück, wenn er steht, sonst den Grund aus WMELD. sag(0…1) meldet den Fortschritt */
function weltLaden(k,sag=()=>{}){
  if(WELT?.k===k)return Promise.resolve('');if(wLauf)return wLauf.k===k?wLauf.p:wLauf.p.then(()=>weltLaden(k,sag));
  const p=wHol(k,sag).then(()=>'',e=>{if(e!=='alt'&&e!=='netz'){console.error(e);e='bau'}return e}).finally(()=>{wLauf=null});wLauf={k,p};return p;
}
async function wHol(k,sag){
  const z=WZIEL[k],url='/welt/'+k+'.js?v='+KENNUNG,t0=performance.now();if(!z)throw 'alt';
  // Zuerst fetch: Ein misslungenes import() merken sich manche Browser für immer, und nur hier sieht man den Grund
  let a;try{a=await fetch(url,{signal:AbortSignal.timeout?.(30e3)});if(a.ok)await a.arrayBuffer()}catch(e){throw 'netz'}
  if(!a.ok)throw a.status===409||a.status===404?'alt':'netz';
  const m=(await import(url)).default;if(WELT)weltWeg();sag(.1);
  WSTAT.stueck=WSTAT.bild=WSTAT.pausen=0;const pause=wTakter(),g=new T.Group(),so=new Set();g.visible=false;
  const w={__proto__:m,k,x:z.x,n:z.n,g,so,war:false};
  try{
    // Bauen: feste Körper merken, damit sie sich wieder entfernen lassen. Zwischen zwei Stücken baut das Spiel allenfalls selbst
    const it=m.bau(g,z.x);for(let fertig=false;!fertig;){const alt=addS;addS=o=>{so.add(o);return alt(o)};wBaut=true;let r;try{r=it.next()}finally{addS=alt;wBaut=false}fertig=r.done;wWo=fertig?1:r.value;if(!fertig&&r.value)sag(.1+.4*r.value);await pause()}
    await wGrund(w,pause);sag(.6);await wVorwaermen(g,pause,q=>{wWo=2+q;sag(.6+.4*q)});
  }catch(e){wRaeum(w);throw e}
  scene.add(g);WELT=w;wLeer=0;watU.hw.value=w.tief;watU.wr.value.set(w.x-w.w/2,-w.w/2,w.w);instN=0;WSTAT.ms=performance.now()-t0;sag(1);
}
// Ufertiefe fürs Wasser und die Karte, beides aus H
async function wGrund(w,pause){
  const N=256,d=new Uint8Array(N*N),W=w.w;for(let j=0;j<N;j++){for(let i=0;i<N;i++)d[j*N+i]=clamp((w.H(w.x+((i+.5)/N-.5)*W,((j+.5)/N-.5)*W)+20)/24*255,0,255);await pause()}
  const t=w.tief=new T.DataTexture(d,N,N,T.RedFormat);t.unpackAlignment=1;t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;
  if(w.karte){w.bild=w.karte();return}
  const k=w.bild=document.createElement('canvas');k.width=k.height=208;const x=k.getContext('2d'),b=x.createImageData(208,208);
  for(let j=0;j<208;j++){for(let i=0;i<208;i++){const h=w.H(w.x+(i/208-.5)*W,(j/208-.5)*W);b.data.set([...(h<-6?[18,64,107]:h<-.2?[43,125,163]:h<1?[232,214,170]:[104,158,92]),255],(j*208+i)*4)}await pause()}x.putImageData(b,0,0);
}
// Shader, Texturen und Geometrie schon vor dem ersten Anblick auf die Grafikkarte, in kleinen Portionen
const WSZ=new T.Scene(),WCAM=new T.PerspectiveCamera(),WNUR=new T.MeshBasicMaterial();WSZ.overrideMaterial=WNUR;WSZ.matrixWorldAutoUpdate=false;WCAM.layers.enableAll();let wRT=null;
async function wVorwaermen(g,pause,sag){
  wWo=1.1;for(const o of g.children){packen(o);await pause()}
  g.updateMatrixWorld(true);const L=[],S_=new Map(),X=new Set();g.traverse(o=>{if(!(o.isMesh||o.isPoints||o.isLine||o.isSprite))return;L.push(o);const a=o.geometry.attributes;
    for(const m of[o.material].flat()){const k=[m.uuid,!!o.isInstancedMesh,!!o.instanceColor,a.color?a.color.itemSize:0,!!a.uv,!!a.normal,!!a.tangent].join();if(!S_.has(k))S_.set(k,o);for(const q in m)if(m[q]?.isTexture)X.add(m[q])}});
  wWo=1.2;for(const o of S_.values()){shBau([o]);await pause()}
  wWo=1.3;for(const t of X){ren.initTexture(t);await pause()}
  wWo=1.4;for(let i=0;i<150&&shFertig().length<ren.info.programs.length;i++)await pause(1);
  wRT=wRT||new T.WebGLRenderTarget(4,4);let n=0;
  for(const o of L){sag(n++/L.length);if(!o.isMesh)continue;const c=o.frustumCulled,v=o.visible,rt=ren.getRenderTarget(),sh=ren.shadowMap.autoUpdate;o.frustumCulled=false;o.visible=true;WSZ.children=[o];
    try{ren.shadowMap.autoUpdate=false;ren.setRenderTarget(wRT);ren.render(WSZ,WCAM)}finally{ren.setRenderTarget(rt);ren.shadowMap.autoUpdate=sh;WSZ.children=[];o.frustumCulled=c;o.visible=v}await pause()}
}
function weltWeg(){if(!WELT)return;const w=WELT;WELT=null;watU.hw.value=null;watU.wr.value.set(0,0,0);instN=0;instL=[];festL=[];wRaeum(w)}
// Alles freigeben, was nur dieser Weltteil benutzt. Was auch daheim vorkommt, bleibt
function wRaeum(w){
  try{w.weg?.()}catch(e){console.error(e)}w.g.removeFromParent();w.tief?.dispose();
  if(w.so.size){for(let i=ASOL.length;i--;)if(w.so.has(ASOL[i]))ASOL.splice(i,1);const ab=gKey(WELTX/10-2,0);for(const[k,l]of AGR)if(k>ab){const n=l.filter(o=>!w.so.has(o));if(n.length)AGR.set(k,n);else AGR.delete(k)}}
  const da=new Set(SHARED),je=(o,f)=>{if(o.geometry)f(o.geometry);if(o.material)for(const m of[o.material].flat()){f(m);for(const q in m)if(m[q]?.isTexture)f(m[q])}};
  scene.traverse(o=>je(o,q=>da.add(q)));da.add(SHINY);da.add(GLOW);
  w.g.traverse(o=>{if(o.isInstancedMesh)o.dispose();je(o,q=>{if(!da.has(q)){da.add(q);GZEIT.delete(q);STAB.delete(q);q.dispose()}})});
}
function weltTick(dt){
  if(WELT){const da=play&&fernW(P.x)&&!nebenR(P.x);WELT.g.visible=(da||fernW(cam.position.x))&&!nebenR(cam.position.x);if(P.fe&&P.fe.hin>0)wLeer=0;if(da){WELT.war=true;wLeer=0;WELT.takt?.(dt)}else if((wLeer+=dt)>(WELT.war?3:120))weltWeg()}
  else if(play&&fernW(P.x)&&!nebenR(P.x)){heim();camInit=false}
  const x=WELT&&fernW(cam.position.x)&&!nebenR(cam.position.x)?WELT.x:0;if(water.position.x!==x)water.position.x=x;
}
/** Innerhalb des Weltteils halten. Er kann mit grenze(o) selbst bestimmen, sonst gilt ein Kreis */
function weltGrenze(o){const K=fernO(o.x);if(!K)return false;if(K.grenze)return K.grenze(o);const R=WELT.rand||WELT.w/2-15,d=hypot(o.x-WELT.x,o.z);if(d<R)return false;o.x=WELT.x+(o.x-WELT.x)*R/d;o.z*=R/d;return true}
function weltUfer(){const[x,z,yaw]=fernO(P.x).ufer;P.x=x;P.z=z;P.y=gl(x,z,400);P.yaw=yaw||0;P.vx=P.vy=P.vz=P.sp=0;P.mode=0;P.pitch=P.roll=0;P.ride=P.sw=P.rl=null;P.kd=P.ab=P.bd=P.rol=0;P.safe=now+3;camInit=false}
// Wer an einem anderen Ort ist, wird nicht gezeichnet
const wWeg=r=>abs(r.x-P.x)>1500;
const evW=onEvent;onEvent=(e,by)=>{if(e[0]==='we'){WELT?.ereignis?.(e.slice(1),by);return}evW(e,by)};
// Spielstand liegt in einem Weltteil: zuerst laden. Klappt es nicht, geht es an Gate 2 weiter
let wGrundT='';
async function weltVorab(){
  const o=S.ort;if(!o||!fernW(o[0])||(+LSS('kk-versuch')||0)>1)return;const k=weltVon(o[0]),t=k?WZIEL[k].n+' wird ausgepackt …':'Ziel wird gesucht …';window.LADE?.zeig(20,t,0);
  const r=k?await weltLaden(k,q=>window.LADE?.zeig(20+70*q,t)):'alt';if(r){wGrundT=WMELD[r];const[x,z]=WTOR2;S.ort=[x,gl(x,z,20),z,0]}
}
