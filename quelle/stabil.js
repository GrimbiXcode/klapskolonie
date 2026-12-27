// ═════════ Stabil bleiben: weniger Speicher, Fehler abfangen, Grafikverlust überstehen, Ort merken ═════════
// Normalen und Farben brauchen keine 32 Bit: 16 Bit sparen einen Drittel der Geometrie, im Arbeitsspeicher und auf der Grafikkarte
const STAB=new Set();                                                   // feste Geometrien, die niemand teilt: dürfen von der Grafikkarte weichen
function packen(wurzel=scene){
  const G=new Set(),A=new Map(),neu=new Map();wurzel.traverse(o=>{if(o.isMesh&&o.geometry)G.add(o.geometry)});
  for(const g of G)for(const k in g.attributes){const a=g.attributes[k];A.set(a,(A.get(a)||0)+1)}
  for(const g of G){
    if(Object.values(g.attributes).every(a=>A.get(a)===1&&!a.isInterleavedBufferAttribute&&a.usage===T.StaticDrawUsage))STAB.add(g);
    for(const k of['normal','color']){const a=g.attributes[k];if(!a||!(a.array instanceof Float32Array)||a.isInterleavedBufferAttribute||a.usage!==T.StaticDrawUsage||a.version)continue;
      let b=neu.get(a);if(!b){const q=a.array,n=q.length;
        if(k==='normal'){const z=new Int16Array(n);for(let i=0;i<n;i++)z[i]=Math.round(max(-1,min(1,q[i]))*32767);b=new T.BufferAttribute(z,a.itemSize,true)}
        else{const z=new Uint16Array(n);for(let i=0;i<n;i++)z[i]=T.DataUtils.toHalfFloat(q[i]);b=new T.Float16BufferAttribute(0,a.itemSize);b.array=z;b.count=n/a.itemSize} // Lämpchen sind heller als 1, darum Gleitkomma
        neu.set(a,b)}
      g.setAttribute(k,b)}
  }
}
// Was lange nicht zu sehen war, gibt seinen Platz auf der Grafikkarte frei und wird beim nächsten Anblick wieder hochgeladen
const GZEIT=new Map(),GFRIST=touch?40e3:120e3;let gzT=0;
{const alt=ren.renderBufferDirect;ren.renderBufferDirect=(c,s,g,m,o,r)=>{if(STAB.has(g))GZEIT.set(g,gzT);const t=m.map;if(t&&t.isCanvasTexture&&t.image.width>=512)GZEIT.set(t,gzT);alt(c,s,g,m,o,r)}}
function raeumen(){const t=performance.now();if(t-gzT<3000)return;gzT=t;for(const[g,z]of GZEIT)if(z&&t-z>GFRIST){GZEIT.delete(g);g.dispose()}}

// Ein Fehler in einem Gebiet darf nicht das ganze Spiel anhalten
let fehlN=0,fehlT=0;
function sicher(f){try{f();return true}catch(e){const t=performance.now();if(t-fehlT>5000){fehlN=0;fehlT=t;console.error(e)}
  if(++fehlN===90&&play){toast('Hoppla. Zurück ans Nest.');S.ort=null;try{P.mode=0;P.ab=0;P.ride=null;heim()}catch(x){}}return false}}

// Die Grafikkarte kann dem Browser jederzeit weggenommen werden. three.js baut alles neu auf, sobald sie wieder da ist
{const c=$('c');let uhr=0;
 c.addEventListener('webglcontextlost',e=>{e.preventDefault();if(play)save();window.LADE?.zeig(60,'Grafik wird neu gestartet …');clearTimeout(uhr);uhr=setTimeout(()=>{ZUR.weg=1;location.reload()},8000)});
 c.addEventListener('webglcontextrestored',()=>{clearTimeout(uhr);GZEIT.clear();bilder=0;resize()})}

// ───────── Weiter, wo man aufgehört hat ─────────
const ORTM=new Set([4,5,6,48,49,50,61,62,65,66]);                                   // in der Luft, auf der Rutsche, in Haft, beim Tauchen im Stollen: letzter fester Boden gilt
let ortT=0,ortS=0;
const boden=(x,y,z)=>{const g=gl(x,z,y+.4);return Number.isFinite(g)&&abs(g-y)<.7?g:null};
function ortTick(){
  if(now<ortT||hatT>0)return;ortT=now+1;
  if(P.bo)S.ort=[r2(P.bo.x),r2(P.bo.y),r2(P.bo.z),0];                                 // im eigenen Rucksack: dort weiter, wo er steht
  else if(inKab(P.x)){const[x,z]=WTOR2;S.ort=[x,r2(gl(x,z,20)),z,0]}                      // Neuladen im Flug: zurück an Gate 2
  else if(P.mode<71&&!zsDrin()&&!P.ab&&!P.ride&&!ORTM.has(P.mode)&&[P.x,P.y,P.z,P.yaw].every(Number.isFinite)&&boden(P.x,P.y,P.z)!==null)S.ort=[r2(P.x),r2(P.y),r2(P.z),r2(P.yaw%TAU)];
  if(now>ortS){ortS=now+3;S.at=Date.now();const j=JSON.stringify(S);kontoMerk(j);try{localStorage.setItem(KEY,j)}catch(e){}}
}
function heim(){if(S.nest){P.x=S.nest.x+1.9;P.z=S.nest.z+1.9;P.y=H(P.x,P.z);P.yaw=atan2(-1,-1);P.vx=P.vy=P.vz=0}else beach()}
// Stürzt es am selben Ort gleich wieder ab, geht es beim nächsten Mal beim Nest weiter
const LSS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){return null}};
function ortZurueck(){
  const o=S.ort,n=+LSS('kk-versuch')||0;LSS('kk-versuch',n+1);setTimeout(()=>LSS('kk-versuch',null),20000);
  if(!o||n>1)return false;const g=boden(o[0],o[1],o[2]);if(g===null)return false;
  P.x=o[0];P.y=g;P.z=o[2];P.yaw=o[3];P.vx=P.vy=P.vz=P.sp=0;P.mode=0;P.ab=0;P.safe=now+3;return true;
}
// Merken, ob das Spiel ordentlich beendet wurde (siehe ABSTURZ in c.js)
const lauf=()=>LSS('kk-lauf',play&&!document.hidden?'1':null);
document.addEventListener('visibilitychange',lauf);addEventListener('pagehide',()=>{LSS('kk-lauf',null);LSS('kk-versuch',null)});
