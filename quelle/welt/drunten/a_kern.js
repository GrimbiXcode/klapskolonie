// ───────── Anmeldestelle: Jede Datei der Insel meldet hier an, was sie kann. z_teil.js fragt der Reihe nach ab ─────────
const QBAU=[],QATL=[],QTAKT=[],QCTX=[],QKLAPS=[],QMODI={},QKLM={},QKAM={},QEV={},QNETZ=[],QZIEL=[],QTREF=[],QWEG_=[],QANK=[];
// QBAU: function*(g), gibt 0…1 ab. QATL: function*(), malt mit qFeld/qSchild in den Bildatlas. QTAKT: dt=>{}
// QCTX: (x,z)=>{l, f, h?, k?}|null (örtlich), gefragt in Modus 0, 1 und 86. An der Decke ist P.y>20: jede Datei prüft die Höhe selbst (qNah tut es)
// QKLAPS: (x,z)=>true, wenn getroffen. QMODI[88]: (dt,wx,wz,mv,wy)=>{}. QKLM[88]: ()=>{} Klaps in diesem Modus. QKAM[88]: ()=>Abstand
// QEV.name: (by,my,…werte), senden mit qAct('name',…). QNETZ: ()=>Wert oder 0, Platz im Feld ist der Index, lesen mit qNetz(r,i)
// QZIEL: dot=>{}. QTREF: n=>{} für Rundumklapse, n(o,hit). QWEG_: beim Abräumen. QANK: bei jeder Ankunft
const qAct=(...a)=>act('we',...a),qNetz=(r,i)=>{const p=peersL().find(p=>p.peer===r.id),a=p&&p.presence.wt;return Array.isArray(a)&&a[0]==='drunten'?a[i+1]:undefined};
const qDa=(x,z,R=60)=>(cam.position.x-QX-x)**2+(cam.position.z-z)**2<R*R,qNah=(x,z,y=P.y)=>hypot(P.x-QX-x,P.z-z)+max(0,abs(P.y-y)-2)*3;
const qBlick=(x,z)=>{const dx=QX+x-P.x,dz=z-P.z,d=hypot(dx,dz);return d<.8||(dx*sin(P.yaw)+dz*cos(P.yaw))/d>.2};
// ───────── Ereignisse: alle 120 s aus der gemeinsamen Uhr, nie zweimal dasselbe hintereinander ─────────
// 0 Emu-Manöver, 1 Schwerkraftausfall, 2 Schafstau, 3 Riesenwelle, 4 Pinguinparade, 5 Grillinspektion, 6 Hausbesuch, 7 Büchsenwanderung
const QEVN=[[50,'Emu-Manöver im Dorf! Bitte an die Wand stellen. Freundlich nicken.'],[40,'Schwerkraftausfall! Das Amt bittet, sich festzuhalten.'],[50,'Schafstau auf der Hauptstrasse! Kegeln erlaubt.'],[45,'Riesenwelle! Der Strand kommt heute ins Dorf.'],[60,'Pinguinparade! Sechs Zwerge, ein Schraubenschlüssel.'],[45,'Grillinspektion! Das Amt prüft die Wurst.'],[45,'Hausbesuch! Herr Zins kommt an Land. Auf Rollen.'],[50,'Büchsenwanderung in der Bucht! Vierzig Sardinen ziehen um.']],QEVF=[2,6,5,0,7,3,1,4];
let qEvZ=null,qEvN=-1;
/** Läuft gerade Ereignis k? Dann {k,t,d,n}: Sekunden seit Beginn, Dauer, laufende Nummer. Sonst null */
const qEreig=k=>{let a,t,n;if(qEvZ){[a,t]=qEvZ;t=ck()-t;n=-1}else{const c=ck();n=floor(c/120);t=c-n*120;a=QEVF[n%QEVF.length]}const d=QEVN[a][0];return(k===undefined||k===a)&&t>=0&&t<d?{k:a,t,d,n}:null};
const qEvTest=k=>{qEvZ=k<0?[0,-1e9]:[k,ck()];qEvN=-2};
QTAKT.push(()=>{const e=qEreig();if(e&&e.n!==qEvN&&e.t<8){qEvN=e.n;SFX.gong();toast(QEVN[e.k][1],1)}});
