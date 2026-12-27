// ───────── Anmeldestelle: Jede Datei der Insel meldet hier an, was sie kann. z_teil.js fragt der Reihe nach ab ─────────
const TBAU=[],TTAKT=[],TCTX=[],TKLAPS=[],TMODI={},TKLM={},TKAM={},TEV={},TNETZ=[],TZIEL=[],TTREF=[],TWEG_=[],TANK=[],TATL=[];
// TBAU: function*(g), gibt 0…1 ab. TTAKT: dt=>{}. TCTX: (x,z)=>{t oder l, f, h}|null (örtlich). TKLAPS: (x,z)=>true, wenn getroffen
// TMODI[75]: (dt,wx,wz,mv,wy)=>{}. TKLM[75]: ()=>{} Klaps in diesem Modus. TKAM[75]: ()=>Abstand. TEV.name: (by,my,…werte), senden mit tAct('name',…)
// TNETZ: ()=>Wert oder 0, Platz im Feld ist der Index. Lesen mit tNetz(r,i). TZIEL: dot=>{}. TTREF: (n,x,y,z,R)=>{} für Rundumklapse, n(o,hit). TWEG_: beim Abräumen. TANK: bei jeder Ankunft
const tAct=(...a)=>act('we',...a),tNetz=(r,i)=>{const p=peersL().find(p=>p.peer===r.id),a=p&&p.presence.wt;return Array.isArray(a)&&a[0]==='tokoro'?a[i+1]:undefined};
const tDa=(x,z,R=60)=>(cam.position.x-TX-x)**2+(cam.position.z-z)**2<R*R,tNah=(x,z,y=P.y)=>hypot(P.x-TX-x,P.z-z)+max(0,abs(P.y-y)-2)*3;
// Bogenflug (Modus 77): trägt den Pinguin in sek Sekunden zu einem festen oder bewegten Ziel. z: ()=>[x,y,z] örtlich, dann: was am Ziel passiert
function tBogen(z,sek,hoch,dann){P.tb={x:P.x-TX,y:P.y,z0:P.z,t:0,d:sek,h:hoch,z,f:dann};P.mode=77;P.vx=P.vy=P.vz=0}
TMODI[77]=dt=>{const b=P.tb;if(!b){P.mode=0;return}b.t+=dt;const k=min(1,b.t/b.d),[x,y,z]=b.z(),X=TX+lerp(b.x,x,k),Z=lerp(b.z0,z,k),dx=X-P.x,dz=Z-P.z;P.x=X;P.z=Z;P.y=lerp(b.y,y,k)+sin(k*PI)*b.h;if(hypot(dx,dz)>.01)P.yaw=atan2(dx,dz);P.pitch=1.300;P.roll+=dt*4;P.sp=12;if(Math.random()<.6)puff(P.x,P.y,P.z,1,1,1);if(k>=1){P.tb=null;P.mode=0;P.pitch=P.roll=0;P.vx=P.vy=P.vz=0;b.f()}};
TKAM[77]=()=>9;
// ───────── Ereignisse: alle 120 s aus der gemeinsamen Uhr, nie zweimal dasselbe hintereinander ─────────
// 0 Verspätung, 1 Stosszeit, 2 Fischauktion, 3 Automatenwanderung, 4 Blütensturm, 5 Klappe, 6 Rettichernte. TATL: ()=>{} Felder für den Bildatlas anmelden
const TEVN=[[40,'Verspätung! Drei Sekunden. Tokoro entschuldigt sich.'],[45,'Stosszeit am Bahnhof Hafen! Alle in einen Wagen.'],[50,'Fischauktion am Fischmarkt! Nicht klapsen. Oder doch.'],[60,'Die Automaten gehen baden. Bitte Platz machen.'],[45,'Blütensturm! Es schneit rosa. Schwimmen erlaubt.'],[60,'Klappe! Okawari dreht. Ungefragt.'],[60,'Grosse Rettichernte! Alle Mann ans Blatt.']],TEVF=[0,3,1,6,4,2,5];
let tEvZ=null,tEvN=-1;                                                   // tEvZ: in Tests ein festes Ereignis [Art, Beginn]
/** Läuft gerade Ereignis k? Dann {k,t,d,n}: Sekunden seit Beginn, Dauer, laufende Nummer. Sonst null */
const tEreig=k=>{let a,t,n;if(tEvZ){[a,t]=tEvZ;t=ck()-t;n=-1}else{const c=ck();n=floor(c/120);t=c-n*120;a=TEVF[n%TEVF.length]}const d=TEVN[a][0];return(k===undefined||k===a)&&t>=0&&t<d?{k:a,t,d,n}:null};
const tEvTest=k=>{tEvZ=k<0?null:[k,ck()];tEvN=-2};
TTAKT.push(()=>{const e=tEreig();if(e&&e.n!==tEvN&&e.t<8){tEvN=e.n;SFX.gong();toast(TEVN[e.k][1],1)}});
