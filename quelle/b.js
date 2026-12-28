// ───────── Grundlagen ─────────
const $=i=>document.getElementById(i),TAU=Math.PI*2,{sin,cos,abs,min,max,hypot,atan2,PI,sqrt,exp,floor,round}=Math;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const adiff=(a,b)=>{let d=(a-b)%TAU;return d>PI?d-TAU:d<-PI?d+TAU:d};
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const num=(v,a,b,d=0)=>typeof v==='number'&&isFinite(v)?clamp(v,a,b):d;
const r2=v=>round(v*100)/100,pick=a=>a[floor(Math.random()*a.length)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const COLS=['#e8364f','#ffb81c','#19a974','#2f6bff','#a045e0','#ff6fae','#12b5b0'];

// ───────── Gelände (reine Funktion, bei allen Spielern gleich) ─────────
const coast=a=>64+7*sin(2*a+1)+5*sin(3*a)+3*sin(5*a+2);
const NEST0=[-14,16],MTN=[24,-22],CLIFF=-.75,ISL=[],FC=[-58,-100],RS=[113,-26],fDist=(x,z)=>hypot(x-FC[0]-clamp(x-FC[0],-14,20),z-FC[1]);
const wob=(x,z)=>sin(x*.21+z*.13)*.5+sin(x*.11-z*.27+2)*.5;
function rawH(x,z){
  const r=hypot(x,z),a=atan2(z,x),d=coast(a)-r;
  const beach=d<0?max(-22,d*.34):3.4*(1-exp(-d/14));
  const w=sst(.35,.7,cos(a-CLIFF))*sst(12,42,r);
  const cl=lerp(max(-22,-8+min(0,d)*.4),11.5,sst(-1.5,2.5,d));
  let h=lerp(beach,cl,w);
  h+=12*exp(-((x-MTN[0])**2+(z-MTN[1])**2)/242);
  h+=wob(x,z)*(d>0?.45*sst(3,14,d):1.1*sst(6,26,-d));
  h=lerp(h,3.2,sst(23,13,hypot(x-NEST0[0],z-NEST0[1])));
  for(const[ix,iz,R,t]of ISL){const q=hypot(x-ix,z-iz)/R;if(q<2.4)h=max(h,t*(1-q*q)*1.4)}
  for(const[a,b]of[FC,RS]){const q=a===FC[0]?fDist(x,z):hypot(x-a,z-b);if(q<70)h=max(h,q<19?2.6:q<27?2.6-(q-19)*.38:-.44-(q-27)*.9)}
  return h;
}
const GN=224,GS=330,GC=GS/GN,HG=new Float32Array((GN+1)**2);
for(let j=0;j<=GN;j++)for(let i=0;i<=GN;i++)HG[j*(GN+1)+i]=rawH(i*GC-GS/2,j*GC-GS/2);
// Weltteile liegen weit im Osten und werden erst für die Reise geladen (welt.js)
let WELT=null;const WELTX=2400,WELTR=700,WXE=9000,fernW=x=>x>WELTX,fernO=x=>x>8000?KAB:x>7600?BOH:WELT,nebenR=x=>x>7600; // fernO: Weltteil, Flugzeugkabine (fern.js) oder Wohnung im Rucksack (boden.js), alle antworten gleich

function H(x,z){
  if(x>WELTX){const W=fernO(x);return W?W.H(x,z):-20}
  if(inL(x,z))return HS(x,z);if(x>165&&z>-181)return HB(x,z);if(z<-165||x>165||x<-165)return HA(x,z);
  const u=clamp((x+GS/2)/GC,0,GN-.001),v=clamp((z+GS/2)/GC,0,GN-.001),i=u|0,j=v|0,f=u-i,g=v-j,k=j*(GN+1)+i;
  // gleiche Dreiecke wie das Mesh
  const A=HG[k],B=HG[k+1],C=HG[k+GN+1],D=HG[k+GN+2];
  return f+g<1?A+(B-A)*f+(C-A)*g:D+(C-D)*(1-f)+(B-D)*(1-g);
}
// Stockwerke: Plattformen und Rampen über dem Gelände. gl = höchster Boden, der von Höhe y aus erreichbar ist
const PLAT=[],RAMP=[],rampY=(q,x,z)=>lerp(q.y0,q.y1,clamp(((q.ax==='x'?x:z)-q.a)/(q.b-q.a),0,1));
// Einhängepunkte für zusammen.js und anlass.js: Boden der Spielscholle, Schwerkraft und Grossschreibung per Gemeindebeschluss
const ZSF={f:()=>-99,g:1,t:false,k:0};
function gl(x,z,y){if(x>WELTX){const W=fernO(x);return W?max(W.gl?W.gl(x,z,y):W.H(x,z),aFloor(x,z,y)):-20}if(inV(x,y,z))return vFl(x,z,y);if(inU(x,y,z))return uFl(x,z,y);if(inS(x,y,z))return sFlt(x,z,y);if(inL(x,z))return glS(x,z,y);if(inG(x,z))return glG(x,z,y);if(z<-165)return max(HA(x,z),aFloor(x,z,y));return max(glB(x,z,y),shipFloor(x,z,y),floeAt(x,z,y),ZSF.f(x,z,y))}
function glB(x,z,y){let g=H(x,z);if(abs(x-FC[0]-3)>40||abs(z-FC[1])>20)return g;for(const q of PLAT)if(q.y>g&&q.y<=y+.75&&x>=q.x0&&x<=q.x1&&z>=q.z0&&z<=q.z1)g=q.y;for(const q of RAMP)if(x>=q.x0&&x<=q.x1&&z>=q.z0&&z<=q.z1){const h=rampY(q,x,z);if(h>g&&h<=y+.75)g=h}return g}
function gradL(x,z,y){if(x>WELTX){const g=aFloor(x,z,y);return g>H(x,z)+.04&&g>=gl(x,z,y)-.01?aSlope(x,z,y,g):fernO(x)?.gradL?fernO(x).gradL(x,z,y):grad(x,z)}if(inV(x,y,z)){const g=gl(x,z,y);return g>90?aSlope(x,z,y,g):[0,0]}if(inU(x,y,z))return[0,0];if(inS(x,y,z))return sGrad(x,z,y);if(inL(x,z))return gradS(x,z,y);if(inG(x,z))return gradG(x,z,y);const g=gl(x,z,y);if(z<-165)return g>HA(x,z)+.04?aSlope(x,z,y,g):grad(x,z);if(g>H(x,z)+.05&&shipFloor(x,z,y)===g)return shipSlope(x,z,y);if(floeAt(x,z,y)===g||ZSF.f(x,z,y)===g)return[0,0];if(g<=H(x,z)+.05)return grad(x,z);for(const q of RAMP)if(x>=q.x0&&x<=q.x1&&z>=q.z0&&z<=q.z1&&abs(rampY(q,x,z)-g)<.02){const s=(q.y1-q.y0)/(q.b-q.a);return q.ax==='x'?[s,0]:[0,s]}return[0,0]}
const grad=(x,z)=>[(H(x+.6,z)-H(x-.6,z))/1.2,(H(x,z+.6)-H(x,z-.6))/1.2];

// ───────── Skills ─────────
const SK={
 bau:{b:0,n:'Rutschenbauer',m:3,g:'M4 4c0 8 4 8 8 9s5 6 9 6M4 9v11M12 14v6'},
 dieb:{b:0,n:'Langfinger',m:2,r:'bau',g:'M5 17l4-7 6-1 4 6-3 5H8zM12 3v3M7 5l1 2M17 5l-1 2'},
 fed:{b:1,n:'Wasserfestes Gefieder',m:1,g:'M12 3c5 6 6 9 6 12a6 6 0 0 1-12 0c0-3 1-6 6-12z'},
 spurt:{b:1,n:'Haken schlagen',m:2,r:'fed',g:'M4 18l5-7 4 4 7-10M14 5h6v6'},
 akro:{b:2,n:'Akrobat',m:3,g:'M19 12a7 7 0 1 1-3-6M16 2v4h-4M12 9v4l3 2'},
 schna:{b:2,n:'Grosser Schnabel',m:2,r:'akro',g:'M3 9c6-4 12-4 18 2-6 1-9 6-14 5-3-1-4-4-4-7zM8 9h0'},
 charm:{b:2,n:'Charme',m:1,r:'schna',g:'M12 20C2 13 4 5 8 5c2 0 4 2 4 4 0-2 2-4 4-4 4 0 6 8-4 15z'},
 sorge:{b:2,n:'Fürsorge',m:2,r:'charm',g:'M4 12c0 5 4 8 8 8s8-3 8-8zM12 4c2 2 3 4 3 6H9c0-2 1-4 3-6z'},
 schnee:{b:0,n:'Schneeball\u00adwerfer',m:2,r:'dieb',g:'M15 9m-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0M3 20l4-4M3 14l3-1M9 21l1-3'},
 schleich:{b:0,n:'Leisetreter',m:2,r:'schnee',g:'M3 12c5-6 13-6 18 0M5 12c4 4 10 4 14 0M4 20L20 4'},
 sonar:{b:1,n:'Echolot',m:1,r:'spurt',g:'M5 19a14 14 0 0 1 14-14M9 19a10 10 0 0 1 10-10M14 19a5 5 0 0 1 5-5M19 19h0'},
 welle:{b:1,n:'Wellenspringer',m:2,r:'sonar',g:'M2 19c3-3 5-3 7 0 3-3 5-3 7 0 2-3 4-3 6 0M5 13c2-7 9-9 14-5M19 4v4h-4'},
 orkaf:{b:1,n:'Orka-Flüsterer',m:2,r:'welle',g:'M2 15c5-6 13-7 20-2-6 5-14 6-20 2zM12 9l3-5 1 6M8 14h0'},
 ausflug:{b:2,n:'Familienausflug',m:1,r:'sorge',g:'M6 20c-3-3-2-9 1-9s4 6 1 9zM14 20c-2-2-1-6 1-6s3 4 1 6zM20 20c-1-1-1-4 0-4s2 3 1 4zM7 8V5'},
 wache:{b:2,n:'Nestwache',m:2,r:'ausflug',g:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4'},
 promi:{b:3,n:'Promi',m:3,g:'M12 3l2.600 5.600 6.100.700-4.500 4.200 1.200 6L12 16.500 6.600 19.500l1.200-6L3.300 9.300l6.100-.700z'},
 kaffee:{b:3,n:'Kaffee-Koch',m:3,r:'promi',g:'M5 9h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 11h2a2 2 0 0 1 0 5h-2M8 3v3M12 3v3'},
 foto:{b:3,n:'Fotograf',m:2,r:'kaffee',g:'M3 8h4l2-3h6l2 3h4v11H3zM12 13m-3.500 0a3.500 3.500 0 1 0 7 0a3.500 3.500 0 1 0-7 0'},
 drohne:{b:3,n:'Drohnenpilot',m:2,r:'foto',g:'M9 11h6v4H9zM9 11L5 7M15 11l4-4M9 15l-4 4M15 15l4 4M2 7h6M16 7h6M2 19h6M16 19h6'},
 entf:{b:3,n:'Entfesselungs\u00adkünstler',m:2,r:'drohne',g:'M4 10h16v10H4zM4 10l4-6M20 10l-4-6M9 15l6 0M12 4v3'},
 leucht:{b:4,n:'Leuchtgefieder',m:2,g:'M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10M12 1v3M12 20v3M1 12h3M20 12h3M4.500 4.500l2 2M17.500 17.500l2 2M19.500 4.500l-2 2M4.500 19.500l2-2'},
 strom:{b:4,n:'Strömungs\u00adreiter',m:3,r:'leucht',g:'M2 8c4-4 7 4 11 0s6-2 9 0M2 14c4-4 7 4 11 0s6-2 9 0M4 20c3-3 6 2 9 0'},
 blase:{b:4,n:'Blasenbauer',m:3,r:'strom',g:'M13 13m-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0M10 11a4 4 0 0 1 3-2M5 5m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0'},
 perle:{b:4,n:'Perlentaucher',m:2,r:'blase',g:'M2 13c2-8 18-8 20 0-2 3-6 5-10 5s-8-2-10-5zM12 12m-2.500 0a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0-5 0'},
 reiter:{b:4,n:'Seepferd\u00adflüsterer',m:3,r:'perle',g:'M10 4c5-2 8 2 6 6-1 3-5 4-5 8 0 3 4 3 4 0M10 4L5 8l5 1M10 4V2'},
 stein:{b:4,n:'Steinherz',m:2,r:'reiter',g:'M12 20L3 11l3-6h5l1 2 1-2h5l3 6zM12 7l-2 5 4 2-2 6'},
 flug:{b:5,n:'Fliegen',m:1e9,g:'M12 9c-2-5-7-6-10-5 1 6 5 9 10 9 5 0 9-3 10-9-3-1-8 0-10 5zM12 13v7M9 20h6'}
};
const BR=['Eis','Wasser','Familie','Forschung','Tiefe'];

// ───────── Attribute: ein Punkt pro Stufe, je zehn Plätze. Wirkung und Messblatt in attribut.js ─────────
const ATT={wat:0,kla:0,fre:0,spk:0,sch:0,lun:0,spr:0,rut:0},ATMX=10,attr=k=>S.kr[k]|0,atFrei=()=>max(0,S.lvl-1+S.krg-Object.keys(ATT).reduce((n,k)=>n+attr(k),0)),magen=()=>100+attr('fre')*10;
// Bis 1.17 waren das Sterne im Skilltree. Jede gelernte Stufe wird zu gleichwertigen Punkten und zählt nicht gegen die neuen
const ATALT={fuss:['wat',2],klaps:['kla',2],torp:['sch',2],lung:['lun',2],stand:['spk',3]};
function attrAlt(){const q=S.kr&&typeof S.kr==='object'?S.kr:{};S.kr={};for(const k in ATT){const n=num(q[k],0,ATMX)|0;if(n)S.kr[k]=n}S.krg=num(S.krg,0,30)|0;
 if(!S.sk||typeof S.sk!=='object')S.sk={};for(const k in ATALT){const n=num(S.sk[k],0,3)|0,[z,w]=ATALT[k];delete S.sk[k];if(!n)continue;const g=min(ATMX-attr(z),n*w);S.kr[z]=attr(z)+g;S.krg=min(30,S.krg+g)}}

// ───────── Spielstand ─────────
const fresh=()=>({v:1,name:'',color:COLS[floor(Math.random()*COLS.length)],xp:0,lvl:1,pts:0,sk:{},kr:{},krg:0,st:0,fi:0,gi:0,en:85,nest:null,slides:[],s:{},best:0,fam:0,q:0,art:0,gk:0,ru:[],zb:0,zn:[],hd:0,fu:0,gar:[],spu:[0,0,0,0,0],bm:'',bp:[]});
// Bis zu 10 Plätze im Browser. Die Liste hält je Platz seine Kennung und unter welchem Schlüssel der Stand liegt. KEY gehört zum gewählten Platz
const PLK='klapskolonie-plaetze',PLA='klapskolonie-aktiv',PLM='klapskolonie-merk-',PLMAX=10;let PL=[];
const pNeuId=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,'0')).join('');
const pLies=()=>{try{const l=JSON.parse(localStorage.getItem(PLK));if(Array.isArray(l))PL=l.filter(p=>p&&/^[a-z0-9]{1,40}$/.test(p.id)&&typeof p.k==='string')}catch(e){}return PL.slice()};
if(!pLies().length){ // vor 1.11 gab es nur einen Stand; war er im Konto, heisst er dort «alt»
  let m=null;try{m=localStorage.getItem('klapskolonie-konto')}catch(e){}PL=[{id:m?'alt':pNeuId(),k:'klapskolonie1'}];
  try{localStorage.setItem(PLK,JSON.stringify(PL));if(m){localStorage.setItem(PLM+'alt',m);localStorage.removeItem('klapskolonie-konto')}}catch(e){}}
let pAkt=PL[0];try{const a=localStorage.getItem(PLA);pAkt=PL.find(p=>p.id===a)||pAkt}catch(e){}
let KEY=pAkt.k,S=fresh();
function adopt(o){if(o&&o.v===1&&typeof o.name==='string'){S=Object.assign(fresh(),JSON.parse(JSON.stringify(o)));attrAlt();S.art=num(S.art,0,6)|0;S.ort=Array.isArray(S.ort)&&S.ort.length===4&&S.ort.every(Number.isFinite)?S.ort:null;S.gk=num(S.gk,0,3)|0;S.fk=num(S.fk,0,5)|0;S.fb=num(S.fb,0,1e6)|0;S.jk=num(S.jk,0,14)|0;S.jb=num(S.jb,0,1e6)|0;S.pt=num(S.pt,0,255)|0;S.dk=num(S.dk,0,14)|0;S.db=num(S.db,0,1e6)|0;S.dt=num(S.dt,0,255)|0;S.zb=S.zb?1:0;S.bm=typeof S.bm==='string'&&/^[a-z]{2,8}$/.test(S.bm)?S.bm:'';S.bp=(Array.isArray(S.bp)?S.bp:[]).filter(q=>Array.isArray(q)&&typeof q[0]==='string'&&/^[oge](:[a-z]{2,8})?$/.test(q[0])).slice(-24).map(q=>[q[0],num(q[1],0,100)|0,num(q[2],0,9999)|0,num(q[3],-180,180)|0]);S.zn=(Array.isArray(S.zn)?S.zn:[]).filter(k=>/^(fi|e[0-7])$/.test(k)).slice(0,8);S.ka=num(S.ka,0,10)|0;S.mu=num(S.mu,0,99)|0;S.wear=num(S.wear,0,32)|0;S.bok=num(S.bok,0,3)|0;S.bom=num(S.bom,0,7)|0;S.boz=num(S.boz,0,7)|0;S.bof=Array.isArray(S.bof)?S.bof.slice(0,3):[];S.o1=num(S.o1,0,1048575)|0;S.o2=num(S.o2,0,1048575)|0;S.mk=num(S.mk,0,12)|0;S.nb=num(S.nb,0,63)|0;S.mb=num(S.mb,0,1e6)|0;S.vk=num(S.vk,0,15)|0;S.vb=num(S.vb,0,1e6)|0;S.vm=num(S.vm,0,63)|0;S.uk=num(S.uk,0,7)|0;S.ub=num(S.ub,0,1e6)|0;S.ak=num(S.ak,0,8)|0;S.ab=num(S.ab,0,1e6)|0;S.la=num(S.la,0,10)|0;S.lb=num(S.lb,0,1e6)|0;{const q=Array.isArray(S.spu)?S.spu:[];S.spu=[num(q[0],0,6)|0,num(q[1],0,31)|0,num(q[2],0,1e9),num(q[3],0,1e9),num(q[4],0,1)]}S.gar=[...new Set(Array.isArray(S.gar)?S.gar:[])].filter(k=>/^(w([1-9]|[12]\d|3[0-2])|ri)$/.test(k)).slice(0,40);S.ru=(Array.isArray(S.ru)?S.ru:[]).filter(q=>Array.isArray(q)&&typeof q[0]==='string').slice(0,10).map(q=>[q[0].slice(0,3),num(q[1],1,30,1)|0]);return true}}
try{adopt(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const rk=k=>S.sk[k]|0,need=l=>30+l*25,stage=()=>S.lvl>=5?2:S.lvl>=3?1:0;
const STN=['Küken','Jungvogel','Erwachsen'];
const NSM=98,capSt=()=>3+rk('dieb')*2+rk('beute')*2,peCap=()=>3+rk('perle')*2,capFi=()=>2+rk('schna')*2+rk('beute')*2,inc=(k,n=1)=>S.s[k]=(S.s[k]||0)+n;

// ───────── Ton ─────────
let AC=null,mute=false,master,noiseB,busS,busA,revS,lpM,strip=null,SPX=0;
const VOL=.62,rnd=(a,b)=>a+Math.random()*(b-a);
function audioOn(){
  if(AC){AC.resume?.();return}
  try{AC=new(window.AudioContext||webkitAudioContext)();const G=v=>{const g=AC.createGain();g.gain.value=v;return g};
    master=G(mute?0:VOL);master.connect(AC.destination);const cp=AC.createDynamicsCompressor();cp.threshold.value=-15;cp.knee.value=12;cp.ratio.value=5;cp.attack.value=.004;cp.release.value=.18;cp.connect(master);
    lpM=AC.createBiquadFilter();lpM.type='lowpass';lpM.frequency.value=19000;lpM.Q.value=.4;lpM.connect(cp);busS=G(1);busS.connect(lpM);busA=G(1);busA.connect(lpM);
    const R=AC.sampleRate;noiseB=AC.createBuffer(1,R*3,R);const d=noiseB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    // Raumklang: weicher, dunkler werdender Nachhall
    const L=R*1.9|0,ir=AC.createBuffer(2,L,R);for(let c=0;c<2;c++){const q=ir.getChannelData(c);let y=0;for(let i=0;i<L;i++){const t=i/L,k=.55*(1-t)+.05;y+=((Math.random()*2-1)-y)*k;q[i]=i<R*.012?0:y*exp(-t*5.2)}}
    const cv=AC.createConvolver();cv.buffer=ir;revS=G(.16);revS.connect(cv);cv.connect(lpM);
  }catch(e){AC=null}
}
// Jede Stimme: weicher Ansatz, Ausklang, trocken und in den Raum
function vce(src,t,d,v,a=.004){const g=AC.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(max(.0002,v),t+min(a,d*.4));g.gain.exponentialRampToValueAtTime(.0004,t+d);src.connect(g);g.connect(strip||busS);if(!strip)g.connect(revS);return g}
function tone(f0,f1,d,v=.2,type='sine',at=0,a=.004){if(!AC)return;const t=AC.currentTime+at,o=AC.createOscillator();o.type=type;o.frequency.setValueAtTime(max(20,f0),t);o.frequency.exponentialRampToValueAtTime(max(20,f1),t+d);let s=o;if(type==='sawtooth'||type==='square'){s=AC.createBiquadFilter();s.type='lowpass';s.frequency.value=min(9000,max(f0,f1)*5+300);o.connect(s)}vce(s,t,d,v,a);o.start(t);o.stop(t+d+.02)}
function hiss(f,d,v=.3,q=1,f2=f,at=0,a=.004,type='bandpass'){if(!AC)return;const t=AC.currentTime+at,n=AC.createBufferSource(),b=AC.createBiquadFilter();n.buffer=noiseB;n.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(max(30,f2),t+d);n.connect(b);vce(b,t,d,v,a);n.start(t,Math.random()*2);n.stop(t+d+.02)}
// Glocke, Teller, Holz: ein Ton verstimmt den anderen
function fm(f,r,ix,d,v,at=0,k=.35){if(!AC)return;const t=AC.currentTime+at,c=AC.createOscillator(),m=AC.createOscillator(),g=AC.createGain();c.frequency.value=f;m.frequency.value=f*r;g.gain.setValueAtTime(f*ix,t);g.gain.exponentialRampToValueAtTime(.5,t+d*k);m.connect(g);g.connect(c.frequency);vce(c,t,d,v,.002);for(const o of[c,m]){o.start(t);o.stop(t+d+.02)}}
// Stimme: Tonhöhenverlauf durch Mundhöhlen-Resonanzen
function vox(pts,d,v,{fo=[[700,6,1],[1700,8,.6]],type='sawtooth',at=0,vib=0,vr=6,br=0,a=.015,rauh=0}={}){if(!AC)return;const t=AC.currentTime+at,o=AC.createOscillator(),s=AC.createGain(),e=[o];o.type=type;pts.forEach((f,i)=>i?o.frequency.linearRampToValueAtTime(f,t+d*i/(pts.length-1)):o.frequency.setValueAtTime(f,t));
  if(vib){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=vr;lg.gain.value=vib;l.connect(lg);lg.connect(o.frequency);e.push(l)}
  let src=o;if(rauh){const l=AC.createOscillator(),lg=AC.createGain(),am=AC.createGain();l.type='triangle';l.frequency.value=rauh;lg.gain.value=.45;am.gain.value=.55;l.connect(lg);lg.connect(am.gain);o.connect(am);src=am;e.push(l)}
  const inp=[src];if(br){const n=AC.createBufferSource(),g=AC.createGain();n.buffer=noiseB;n.loop=true;g.gain.value=br;n.connect(g);inp.push(g);e.push(n)}
  for(const[f,q,g]of fo){const b=AC.createBiquadFilter(),w=AC.createGain();b.type='bandpass';b.frequency.value=f;b.Q.value=q;w.gain.value=g*2.2;for(const x of inp)x.connect(b);b.connect(w);w.connect(s)}
  vce(s,t,d,v,a);for(const x of e){x.start(t);x.stop(t+d+.02)}}
const SFX={};
// Laut an einem Ort: Richtung, Entfernung, dumpfer und halliger in der Ferne
let ohr=()=>[0,0,0,1];
function sfxAt(n,x,z,R=70,q=1){if(!AC||!SFX[n])return;const[ex,ez,rx,rz]=ohr(),dx=x-ex,dz=z-ez,d=hypot(dx,dz);if(d>R)return;const k=q*(1-d/R)**.6/(1+(d/13)**1.5),g=AC.createGain(),l=AC.createBiquadFilter();g.gain.value=k;l.type='lowpass';l.frequency.value=17000/(1+d*.09);g.connect(l);let o=l;if(AC.createStereoPanner){o=AC.createStereoPanner();o.pan.value=clamp((dx*rx+dz*rz)/(d+3),-1,1)*.8;l.connect(o)}o.connect(busS);const r=AC.createGain();r.gain.value=.5+min(2,d*.05);l.connect(r);r.connect(revS);strip=g;try{SFX[n]()}finally{strip=null}}
const sfx=(n,d=0)=>{if(d<38&&SFX[n]&&AC){const g=AC.createGain();g.gain.value=1/(1+(d/13)**1.5);g.connect(busS);g.connect(revS);strip=g;try{SFX[n]()}finally{strip=null}}};

// ───────── Netzwerk: alles läuft über Presence, damit auch reine Betrachter mitspielen können ─────────
// ev = Ring der letzten Ereignisse [Nr, Art, …]; wer sie noch nicht kennt, wertet sie aus.
const NET={room:null,me:'me',joinT:Date.now(),host:true,seen:new Map(),out:{},ring:[],n:0,last:{},live:false};
let onEvent=()=>{};
function act(...e){NET.n++;NET.ring.push([NET.n,...e]);if(NET.ring.length>10)NET.ring.shift();NET.out.ev=NET.ring.slice();onEvent(e,NET.me)}
function flush(){
  if(!NET.room)return;const p={};let any=0;
  for(const k in NET.out){const j=JSON.stringify(NET.out[k]);if(NET.last[k]!==j){NET.last[k]=j;p[k]=NET.out[k];any=1}}
  if(any)NET.room.presence(p).then(()=>{NET.err=''}).catch(e=>{NET.err=e&&e.code||'Fehler';for(const k in p)delete NET.last[k]});
}
function peers(){return NET.room?NET.room.peers().filter(p=>!p.sameTab&&p.kind==='viewer'&&p.presence&&p.presence.p&&Date.now()-p.updatedAt<20000):[]}
function netTick(){
  if(!NET.room){NET.host=true;return}
  const all=NET.room.peers(),self=all.find(p=>p.sameTab);if(self)NET.me=self.peer;
  let host=NET.me,hj=NET.joinT;
  for(const p of peers()){
    const j=num(p.presence.j,0,1e14,1e14);
    if(Date.now()-p.updatedAt<3500&&(j<hj||j===hj&&p.peer<host)){host=p.peer;hj=j}
    const ev=p.presence.ev;
    if(Array.isArray(ev)){
      let s=NET.seen.get(p.peer);
      if(s===undefined){s=ev.reduce((m,e)=>max(m,num(e&&e[0],0,1e9)),0);NET.seen.set(p.peer,s)}
      for(const e of ev.slice(-10))if(Array.isArray(e)&&typeof e[0]==='number'&&e[0]>s){s=e[0];NET.seen.set(p.peer,s);try{onEvent(e.slice(1),p.peer)}catch(x){}}
    }else if(!NET.seen.has(p.peer))NET.seen.set(p.peer,0);
  }
  NET.host=host===NET.me;NET.hostId=host;
}
