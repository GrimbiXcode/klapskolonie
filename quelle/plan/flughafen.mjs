// Prototyp des Flughafengeländes. Prüft Zufahrt, Piste, Gebäude und Flugweg gegen die echten Stadtdaten und zeichnet die Karte:
// node quelle/plan/flughafen.mjs karte.svg
import {readFileSync,writeFileSync} from 'node:fs';
const l=n=>readFileSync(new URL('../'+n,import.meta.url),'utf8');
// Echtes Gelände von Strand und Stadt, ohne Browser
const {landR,HAUS,STRS,HS,atR,inV,clamp,lerp,sst}=new Function(`const TAU=Math.PI*2,{sin,cos,abs,min,max,hypot,atan2,PI,sqrt,exp,floor,round}=Math;const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};const wob=(x,z)=>sin(x*.21+z*.13)*.5+sin(x*.11-z*.27+2)*.5;const atR=(x,z)=>hypot(x-40,z+345);
${l('traegr.js')}${l('r.js')}${l('i.js')}${l('alpr.js')}${l('gruber.js')}return{landR,HAUS,STRS,HS,atR,inV,clamp,lerp,sst}`)();
const {abs,min,max,hypot,sin}=Math;
// ── Lage. Alles auf Stadthöhe FY; der Damm fällt ringsum ins Meer ──
const FX0=-552,FX1=-205,FZ0=525,FZ1=872.5,FY=12;                          // Bereich, Spiegelbild der Grube
const DAM=[-500,-236,537,860];                                             // Damm: x0, x1, z0, z1
const PIS={x:-464,z0:543,z1:853,b:15};                                     // Piste: Mitte, Länge, halbe Breite
const ROL=[[-424,560,-424,836,5],[-464,560,-424,560,5],[-464,836,-424,836,5],[-424,700,-390,700,5]]; // Rollwege
const ZUF=727,ZUB=6;                                                       // Zufahrt: verlängerte Strasse beim Chilbiplatz
const BAU=[['Terminal',-292,700,24,130],['Finger A',-326,660,44,9],['Finger B',-326,700,44,9],['Finger C',-326,740,44,9],['Tower',-300,806,11,11],['Hangar',-352,574,46,34],['Fracht',-292,590,30,22],['Rega',-262,826,16,14]];
const GAT=[['1',-362,660],['2',-362,700],['3',-362,740]];                   // Standplätze
function flugR(x,z){
 const dx=max(DAM[0]-x,0,x-DAM[1]),dz=max(DAM[2]-z,0,z-DAM[3]),d=hypot(dx,dz)+1.5*sin(x*.13+z*.09);
 let h=lerp(FY,-22,sst(2,34,d));
 h=max(h,landR(x,z));
 if(x>-262)h=lerp(h,FY,sst(ZUB+5,ZUB,abs(z-ZUF)));                          // Einschnitt durch den Felskranz
 return h}
const stadt=(x,z)=>x>-205&&x<-160&&abs(z-ZUF)<ZUB+5?lerp(landR(x,z),FY,sst(ZUB+5,ZUB,abs(z-ZUF))*sst(-160,-172,x)):landR(x,z);
const G=2.5,HZ=(x,z)=>x<=FX1?flugR(x,z):stadt(x,z),at=(x,z)=>{const u=x/G,v=z/G,i=Math.floor(u),j=Math.floor(v),f=u-i,g=v-j,q=(a,b)=>HZ(a*G,b*G);return lerp(lerp(q(i,j),q(i+1,j),f),lerp(q(i,j+1),q(i+1,j+1),f),g)};
// ── Prüfungen ──
let gut=0,schlecht=0;const ok=(n,b,w='')=>{b?gut++:schlecht++;console.log(b?'  ok   ':'FEHLER ',n,w)};
let st=0,qu=0,hang=0;for(let x=-172;x>-262;x-=2.5){st=max(st,abs(at(x-2.5,ZUF)-at(x,ZUF))/2.5);qu=max(qu,abs(at(x,ZUF+3)-at(x,ZUF-3))/6);hang=max(hang,at(x,ZUF+14)-FY,at(x,ZUF-14)-FY)}
ok('Zufahrt eben',st<.12&&qu<.05,`längs ${(st*100).toFixed(1)} %, quer ${(qu*100).toFixed(1)} %, Hang daneben bis ${hang.toFixed(0)} m`);
let mn=99,mx=-99;for(let z=PIS.z0;z<=PIS.z1;z+=5)for(const o of[-PIS.b,0,PIS.b]){const h=at(PIS.x+o,z);mn=min(mn,h);mx=max(mx,h)}
ok('Piste eben',mx-mn<.05,`${PIS.z1-PIS.z0} m lang, Höhe ${mn.toFixed(2)} bis ${mx.toFixed(2)}`);
for(const[n,x,z,b,t]of BAU){let a=99,c=-99;for(let i=-1;i<=1;i+=.5)for(let j=-1;j<=1;j+=.5){const h=at(x+i*b/2,z+j*t/2);a=min(a,h);c=max(c,h)}ok(n+' steht eben',c-a<.05,`${b} × ${t} m`)}
for(let i=0;i<BAU.length;i++)for(let j=i+1;j<BAU.length;j++){const a=BAU[i],b=BAU[j];if(abs(a[1]-b[1])<(a[3]+b[3])/2-.01&&abs(a[2]-b[2])<(a[4]+b[4])/2-.01&&!(a[0]==='Terminal'&&b[0].startsWith('Finger')))ok(a[0]+' und '+b[0]+' getrennt',false)}
for(const[n,x,z]of GAT)ok('Standplatz '+n+' frei vom Rollweg',x-13>-419+0&&!BAU.some(q=>q[0][0]!=='F'&&abs(x-q[1])<13+q[3]/2&&abs(z-q[2])<13+q[4]/2));
ok('kein Haus an der Zufahrt',!HAUS.some(h=>h.x-h.X<-160&&abs(h.z-ZUF)<h.Z+ZUB+2));
// Start nach Norden und Süden: Abstand zu allem, was in der Luft hängt oder hoch ist
for(const s of[-1,1]){let frei=99;for(let d=0;d<700;d+=5){const x=PIS.x,z=(s<0?PIS.z0:PIS.z1)+s*d,y=FY+min(150,d*.35),b=z>165&&z<1300&&x>-240?HS(x,z):-22;frei=min(frei,y-max(b,0));if(inV(x,y,z))frei=-1}ok('Abflug '+(s<0?'Norden':'Süden')+' frei',frei>8,`mindestens ${frei.toFixed(0)} m Luft`)}
console.log(gut,'in Ordnung,',schlecht,'Fehler');
// ── Karte. x nach rechts, z nach unten ──
const S=2.4,X0=-560,X1=-100,Z0=510,Z1=885,px=(x,z)=>[(x-X0)*S,(z-Z0)*S],W=(X1-X0)*S,HH=(Z1-Z0)*S;let s='';
const far=(h,x)=>h<0?[96,160,184]:h<11.5&&x<-205?[150,140,120]:h<13.5?(x<-236?[146,170,112]:[150,178,110]):[0,1,2].map(k=>lerp([140,160,100][k],[196,190,176][k],clamp((h-13)/26,0,1)));
for(let z=Z0;z<Z1;z+=G){let run=null;const fl=()=>{if(run)s+=`<rect x="${run.x}" y="${(z-Z0)*S}" width="${(run.n*G*S+.4).toFixed(1)}" height="${G*S+.4}" fill="${run.c}"/>`};
 for(let x=X0;x<X1;x+=G){const h=at(x,z),sh=h<0?1:clamp(1+((at(x+G,z)-h)+(at(x,z+G)-h))*.06,.65,1.25),c='#'+far(h,x).map(v=>(clamp(v*sh,0,255)>>3<<3|4).toString(16).padStart(2,'0')).join('');if(run&&run.c===c)run.n++;else{fl();run={x:(x-X0)*S,n:1,c}}}fl()}
const re=(x0,z0,x1,z1,f,e='')=>{const[a,b]=px(min(x0,x1),min(z0,z1));s+=`<rect x="${a}" y="${b}" width="${abs(x1-x0)*S}" height="${abs(z1-z0)*S}" fill="${f}" ${e}/>`};
const str=([a,b,c,d,w],f)=>re(min(a,c)-(a===c?w:0),min(b,d)-(b===d?w:0),max(a,c)+(a===c?w:0),max(b,d)+(b===d?w:0),f);
for(const q of STRS)if(min(q[0],q[2])<X1)str([clamp(q[0],X0,X1),q[1],clamp(q[2],X0,X1),q[3],q[4]],'#8d8a86');
str([-172,ZUF,-262,ZUF,4],'#8d8a86');str([-262,650,-262,770,6],'#8d8a86');
re(-392,630,-280,772,'#b9b9b4');for(const q of ROL)str(q,'#85858a');re(PIS.x-PIS.b,PIS.z0,PIS.x+PIS.b,PIS.z1,'#4a4a50');
{const[a,b]=px(PIS.x,PIS.z0+14),[,d]=px(0,PIS.z1-14);s+=`<path d="M${a} ${b}V${d}" stroke="#fff" stroke-width="4" stroke-dasharray="26 20"/>`}
for(const h of HAUS)if(h.x+h.X>X0&&h.x-h.X<X1&&h.z<Z1)re(h.x-h.X,h.z-h.Z,min(X1,h.x+h.X),h.z+h.Z,'#b5532f');
for(const[n,x,z,b,t]of BAU)re(x-b/2,z-t/2,x+b/2,z+t/2,n[0]==='F'&&n!=='Fracht'?'#dfe5ee':'#f4f6fa','stroke="#2b3550" stroke-width="2"');
for(const[,x,z]of GAT){const[a,b]=px(x,z);s+=`<path transform="translate(${a} ${b})" d="M-30 0C-30 -5 -20 -6 -12 -6L4 -34H12L6 -6H20L27 -14H32L29 0L32 14H27L20 6H6L12 34H4L-12 6C-20 6 -30 5 -30 0Z" fill="#c8202a" stroke="#fff" stroke-width="2"/>`}
const txt=(x,z,t,g=15,e='')=>{const[a,b]=px(x,z);s+=`<text x="${a}" y="${b}" fill="#fff" font-size="${g}" font-weight="700" stroke="#1d2433" stroke-width="3.5" paint-order="stroke" ${e}>${t}</text>`};
txt(-164,752,'Chilbiplatz');txt(-158,532,'Sonnenhalde');txt(-198,718,'von der Stadt',13);
const O=[['1','Zufahrt durch den Felseinschnitt',-222,727],['2','Vorfahrt mit Shuttle',-262,675],['3','Terminal: unten Ankunft, oben Abflug',-292,725],['4','Gepäckanlage (unten im Terminal)',-292,664],['5','Gates 1 bis 3',-336,700],['6','Tower',-300,806],['7','Hangar',-352,574],['8','Fracht und Zoll',-292,590],['9','Piste 18/36',-464,650],['10','Rollfeld, Gepäckwagen',-400,740],['11','Pistenende: Rutsche ins Meer',-464,858],['12','Heliplatz',-262,826]];
for(const[n,,x,z]of O){const[a,b]=px(x,z);s+=`<circle cx="${a}" cy="${b}" r="14" fill="#1d2433" stroke="#fff" stroke-width="2"/><text x="${a}" y="${b+5}" text-anchor="middle" fill="#fff" font-weight="700" font-size="15">${n}</text>`}
O.forEach(([n,t],i)=>s+=`<text x="${20+(i/4|0)*365}" y="${HH+30+(i%4)*26}" fill="#1d2433" font-size="17"><tspan font-weight="700">${n}</tspan>  ${t}</text>`);
s+=`<path d="M${W-150} ${HH-24}h${50*S}" stroke="#fff" stroke-width="5"/>`;txt(X1-50,Z1-14,'50 m',16);
if(process.argv[2])writeFileSync(process.argv[2],`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${HH+125}" font-family="sans-serif"><rect width="100%" height="100%" fill="#f6f1e4"/>${s}</svg>`);
process.exit(schlecht?1:0);
