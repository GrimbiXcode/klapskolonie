// Prototyp der Insel Tokoro (Japan). Prüft Gelände, Ringbahn, Nudelrinne, Kartonstadt und Plätze und zeichnet die Karte:
// node quelle/plan/japan.mjs karte.svg
// Alle Masse örtlich, Mitte 0/0. Im Spiel liegt sie bei x 3200, z 0.
import {writeFileSync} from 'node:fs';
const {abs,min,max,hypot,sin,cos,PI,atan2,sqrt}=Math;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
// ── Gelände: Ebene auf 6, Terrasse des Badedorfs auf 26, Berg im Norden, ringsum Strand ──
const EB=6,TE=26,ONS=[-112,-104],GIP=[8,-166];
const rand=(x,z)=>1-hypot(x/212,z/206)+sin(atan2(z,x)*5)*.022;             // über 0: Land
const H=(x,z)=>{const r=rand(x,z);if(r<-.02)return max(-9,-1+(r+.02)*70);
  let h=lerp(-1,EB,sst(-.02,.07,r));
  const g=1-sst(6,78,hypot((x-GIP[0])*.7,z-GIP[1]));h=lerp(h,58,g*sst(0,.12,r));
  return lerp(h,TE,(1-sst(42,104,hypot(x-ONS[0],z-ONS[1])))*sst(-.01,.09,r))};
// ── Orte: Name, x, z, Breite, Tiefe, eben ──
const ORT=[['Wasserflughafen',0,216,12,30,0],['Bahnhof Hafen',-34,143,36,12,1],['Fischmarkt',48,140,34,18,1],['Kapselhotel',-52,102,16,16,1],['Ladenstrasse',0,72,22,84,1],['Automatengasse',-34,60,12,40,1],['Rettichfeld',-120,62,54,44,1],['Kiesgarten',-66,24,34,24,1],['Filmstudio',36,14,34,26,1],['Kartonstadt',122,-10,96,124,1],['Wohnquartier',124,92,64,50,1],['Badedorf',-112,-104,58,50,1],['Bahnhof Bad',-36,-72,26,8,0],['Bahnhof Studio',56,-14,8,22,1]];
// Kartonstadt: 4 × 5 Blöcke, dazwischen Strassen für den Riesen
const KA={x:122,z:-10,b:96,t:124,n:4,m:5,bl:10,st:14},RI={h:18,r:6.2};
// ── Ringbahn: geschlossene Kurve, Höhe geglättet, Umlauf genau 90 Sekunden ──
const PKT=[[-34,133,6],[10,131,6],[50,116,6],[66,84,6],[65,40,6],[64,0,6],[63,-40,8.5],[52,-74,12.7],[22,-92,16.8],[-20,-86,20.5],[-60,-75,22.5],[-84,-52,21],[-122,-32,17],[-156,4,13],[-164,52,9],[-146,96,6],[-108,122,6],[-72,132,6]];
const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
const G=[];{const n=PKT.length;for(let i=0;i<n;i++)for(let k=0;k<20;k++){const q=j=>PKT[(i+j+n)%n],t=k/20;G.push({x:cr(q(-1)[0],q(0)[0],q(1)[0],q(2)[0],t),y:cr(q(-1)[2],q(0)[2],q(1)[2],q(2)[2],t)+.6,z:cr(q(-1)[1],q(0)[1],q(1)[1],q(2)[1],t)})}}
const N=G.length;let L=0;G.forEach((p,i)=>{const q=G[(i+1)%N];p.d=hypot(q.x-p.x,q.z-p.z);L+=p.d});
for(let r=0;r<20;r++){const y=G.map((p,i)=>(G[(i+N-1)%N].y+p.y*2+G[(i+1)%N].y)/4);G.forEach((p,i)=>p.y=y[i])}
// ── Nudelrinne: vom Badedorf zur Ladenstrasse ──
const NU=[[-86,-94,34],[-72,-60,29.5],[-52,-14,20],[-28,16,13.5],[-2,28,10.2]];
let NL=0;const NP=[];for(let i=0;i<NU.length-1;i++)for(let k=0;k<20;k++){const q=j=>NU[clamp(i+j,0,NU.length-1)],t=k/20;NP.push([0,1,2].map(e=>cr(q(-1)[e],q(0)[e],q(1)[e],q(2)[e],t)))}
for(let i=1;i<NP.length;i++)NL+=hypot(NP[i][0]-NP[i-1][0],NP[i][1]-NP[i-1][1]);
// ── Prüfungen ──
let gut=0,schlecht=0;const ok=(n,b,w='')=>{b?gut++:schlecht++;console.log(b?'  ok   ':'FEHLER ',n,w)};
for(const[n,x,z,b,t,e]of ORT){if(!e)continue;let a=99,c=-99;for(let i=-1;i<=1;i+=.25)for(let j=-1;j<=1;j+=.25){const h=H(x+i*b/2,z+j*t/2);a=min(a,h);c=max(c,h)}ok(n+' steht eben',c-a<.35&&a>3,`${b} × ${t} m, Höhe ${a.toFixed(1)} bis ${c.toFixed(1)}`)}
let frei=true;for(let i=0;i<ORT.length;i++)for(let j=i+1;j<ORT.length;j++){const a=ORT[i],b=ORT[j];if(abs(a[1]-b[1])<(a[3]+b[3])/2-.01&&abs(a[2]-b[2])<(a[4]+b[4])/2-.01){frei=false;console.log('   überlappt:',a[0],b[0])}}ok('Orte überlappen sich nicht',frei);
ok('Steg im tiefen Wasser',H(0,230)<-1&&H(0,201)>0,`${H(0,230).toFixed(1)} m am Kopf, ${H(0,201).toFixed(1)} m am Fuss`);
{let st=0,kr=1e9,ein=0,br=0;G.forEach((p,i)=>{const q=G[(i+1)%N],o=G[(i+N-1)%N];st=max(st,abs(q.y-p.y)/p.d);let a=atan2(q.z-p.z,q.x-p.x)-atan2(p.z-o.z,p.x-o.x);a=abs(atan2(sin(a),cos(a)));kr=min(kr,p.d/max(a,1e-6));ein=max(ein,H(p.x,p.z)-p.y);br=max(br,p.y-H(p.x,p.z))});
 ok('Ringbahn fahrbar',st<.14&&kr>9,`${L.toFixed(0)} m, Steigung bis ${(st*100).toFixed(1)} %, engste Kurve ${kr.toFixed(0)} m, Einschnitt bis ${max(0,ein).toFixed(1)} m, Brücke bis ${br.toFixed(1)} m`);
 const v=L/(90-3*8-3*4);ok('Umlauf in 90 Sekunden',v<20,`Reisetempo ${v.toFixed(1)} m/s bei drei Halten zu 8 s`);
 let stoss='';for(const[n,x,z,b,t]of ORT)if(!n.startsWith('Bahnhof'))for(const p of G)if(abs(p.x-x)<b/2+2.2&&abs(p.z-z)<t/2+2.2){stoss=n;break}ok('Ringbahn fährt durch keinen Ort',!stoss,stoss)
 for(const[n,x,z,b,t]of ORT)if(n.startsWith('Bahnhof')){const d=min(...G.map(p=>max(abs(p.x-x)-b/2,abs(p.z-z)-t/2)));ok(n+' liegt am Gleis',d<5,`${max(0,d).toFixed(1)} m`)}}
{let ab=true,lu=99,mx=0,tief=99;NP.forEach((p,i)=>{lu=min(lu,p[2]-H(p[0],p[1]));if(i){const d=hypot(p[0]-NP[i-1][0],p[1]-NP[i-1][1]),s=(NP[i-1][2]-p[2])/d;ab&&=s>.02;mx=max(mx,s)}for(const g of G)if(hypot(g.x-p[0],g.z-p[1])<2.5)tief=min(tief,abs(p[2]-g.y))});
 ok('Nudelrinne läuft immer bergab',ab&&mx<.5,`${NL.toFixed(0)} m, bis ${(mx*100).toFixed(0)} %, ${(NL/9).toFixed(0)} s bei 9 m/s`);ok('Nudelrinne über dem Boden',lu>.8,`mindestens ${lu.toFixed(1)} m`);ok('Zug passt unter der Rinne durch',tief>3.6,tief>90?'kreuzt nicht':`${tief.toFixed(1)} m`)}
{const B=KA.n*KA.bl+(KA.n+1)*KA.st-0,T=KA.m*KA.bl+(KA.m+1)*KA.st;ok('Kartonstadt hat Platz',B<=KA.b+14&&T<=KA.t+14,`${KA.n*KA.m} Blöcke zu 4 Häusern, Strassen ${KA.st} m, Riese ${2*RI.r} m breit`);ok('Riese passt durch die Strassen',KA.st>2*RI.r)}
console.log(gut,'in Ordnung,',schlecht,'Fehler');
// ── Karte ──
const S=2.4,X0=-232,Z0=-222,W=464*S,HH=462*S,px=(x,z)=>[(x-X0)*S,(z-Z0)*S];let s='';
const far=h=>h<-1?[88,152,186]:h<0?[128,190,200]:h<3?[226,208,160]:h<7?[158,190,122]:[0,1,2].map(k=>lerp([146,180,116][k],[206,204,198][k],clamp((h-7)/46,0,1)));
for(let z=Z0;z<240;z+=2.5){let run=null;const fl=()=>{if(run)s+=`<rect x="${run.x}" y="${(z-Z0)*S}" width="${(run.n*2.5*S+.4).toFixed(1)}" height="${2.5*S+.4}" fill="${run.c}"/>`};
 for(let x=X0;x<232;x+=2.5){const h=H(x,z),sh=h<0?1:clamp(1+((H(x+2.5,z)-h)+(H(x,z+2.5)-h))*.07,.68,1.25),c='#'+far(h).map(v=>(clamp(v*sh,0,255)>>3<<3|4).toString(16).padStart(2,'0')).join('');if(run&&run.c===c)run.n++;else{fl();run={x:(x-X0)*S,n:1,c}}}fl()}
const re=(x,z,b,t,f,e='')=>{const[a,c]=px(x-b/2,z-t/2);s+=`<rect x="${a}" y="${c}" width="${b*S}" height="${t*S}" fill="${f}" ${e}/>`},li=(p,f,w,e='')=>s+=`<path d="M${p.map(q=>px(q[0],q[1]).map(v=>v.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="${f}" stroke-width="${w}" ${e}/>`;
const FA={'Wasserflughafen':'#b08a5a','Fischmarkt':'#8fb7c9','Kapselhotel':'#f4f6fa','Ladenstrasse':'#e0713c','Automatengasse':'#d8322f','Rettichfeld':'#8a6a42','Kiesgarten':'#ddd8cc','Filmstudio':'#3a4262','Kartonstadt':'#cfae7c','Badedorf':'#a8734a','Wohnquartier':'#7c8a72'};
for(const[n,x,z,b,t]of ORT)re(x,z,b,t,FA[n]||'#6a7088','stroke="#1d2433" stroke-width="1.5"');
{const B=KA.n*KA.bl+(KA.n-1)*KA.st,T=KA.m*KA.bl+(KA.m-1)*KA.st;for(let i=0;i<KA.n;i++)for(let j=0;j<KA.m;j++)re(KA.x-B/2+KA.bl/2+i*(KA.bl+KA.st),KA.z-T/2+KA.bl/2+j*(KA.bl+KA.st),KA.bl,KA.bl,'#a9803f')}
{const[a,b]=px(-116,-106);s+=`<circle cx="${a}" cy="${b}" r="${17*S}" fill="#8fd6d2" stroke="#fff" stroke-width="3"/><circle cx="${a-8}" cy="${b-8}" r="${6*S}" fill="#8b8f98" stroke="#fff" stroke-width="2"/>`}
const g2=[...G,G[0]].map(p=>[p.x,p.z]);li(g2,'#fff',8);li(g2,'#2b3550',5,'stroke-dasharray="9 5"');li(NP,'#7a9a3a',9);li(NP,'#ffe9a8',4);
{const[a,b]=px(0,216);s+=`<path transform="translate(${a+44} ${b-8})" d="M-26 0C-26 -5 -18 -5 -10 -5L4 -28H11L6 -5H18L24 -12H28L26 0L28 12H24L18 5H6L11 28H4L-10 5C-18 5 -26 5 -26 0Z" fill="#c8202a" stroke="#fff" stroke-width="2"/>`}
const O=[['1','Wasserflughafen Tokoro',0,205],['2','Bahnhof Hafen (Punkt-Express)',-34,143],['3','Fischmarkt',48,140],['4','Kapselhotel',-52,102],['5','Ladenstrasse',0,76],['6','Automatengasse',-34,60],['7','Rettichfeld',-120,62],['8','Kiesgarten',-66,24],['9','Nudelrinne',-56,-22],['10','Badedorf und Grosses Becken',-112,-86],['11','Filmstudio Okawari',36,14],['12','Kartonstadt',122,-10],['13','Wohnquartier',124,92]];
for(const[n,,x,z]of O){const[a,b]=px(x,z);s+=`<circle cx="${a}" cy="${b}" r="14" fill="#1d2433" stroke="#fff" stroke-width="2"/><text x="${a}" y="${b+5}" text-anchor="middle" fill="#fff" font-weight="700" font-size="15">${n}</text>`}
O.forEach(([n,t],i)=>s+=`<text x="${24+(i/5|0)*370}" y="${HH+32+(i%5)*26}" fill="#1d2433" font-size="17"><tspan font-weight="700">${n}</tspan>  ${t}</text>`);
s+=`<path d="M${W-150} ${HH-24}h${50*S}" stroke="#fff" stroke-width="5"/><text x="${W-116}" y="${HH-34}" fill="#fff" font-size="16" font-weight="700">50 m</text>`;
if(process.argv[2])writeFileSync(process.argv[2],`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${HH+154}" font-family="sans-serif"><rect width="100%" height="100%" fill="#f6f1e4"/>${s}</svg>`);
process.exit(schlecht?1:0);
