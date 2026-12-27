// Prototyp der Insel Drunten (Australien). Prüft Gelände, Schlucht, Deckel, Plätze, Wege und Sprünge und zeichnet die Karte:
// node quelle/plan/australien.mjs karte.svg
// Alle Masse örtlich, Mitte 0/0. Im Spiel liegt sie bei x 6750, z 0.
import {writeFileSync} from 'node:fs';
const {abs,min,max,hypot,sin,cos,PI,atan2,sqrt}=Math;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
// ── Gelände: rote Ebene auf 5, Tafelberg auf 30 mit Schlucht, Schraubenhügel auf 18, flacher Strand im Südosten ──
const EB=5,TA=30,SR=18,GR=6,SCH=[110,-120],STR=[112,150];
const TAF={x:-65,z:-60,b:190,t:100},DECK={x0:-120,x1:-10,z:-60,hb:26,y0:24,y1:30,loch:[-65,-60,7]};  // Tafelberg; Deckel über der Schlucht
const rand=(x,z)=>1-hypot(x/212,z/206)+sin(atan2(z,x)*4+1)*.025;           // über 0: Land
const H=(x,z)=>{const r=rand(x,z);if(r<-.02)return max(-20,-1+(r+.02)*70);
  let h=lerp(-1,EB,sst(-.02,.07,r));
  const s=1-sst(34,70,hypot((x-STR[0])*.75,z-STR[1]));h=lerp(h,lerp(-1,2.6,sst(-.03,.24,r)),s);
  const dx=max(0,abs(x-TAF.x)-TAF.b/2),dz=max(0,abs(z-TAF.z)-TAF.t/2);h=lerp(h,TA,(1-sst(0,28,hypot(dx,dz)))*sst(0,.1,r));
  if(h>GR)h=lerp(GR,h,sst(21,25,abs(z-DECK.z)+sin(x*.13)*.8));
  return lerp(h,SR,(1-sst(24,54,hypot(x-SCH[0],z-SCH[1])))*sst(-.01,.09,r))};
// ── Orte: Name, x, z, Breite, Tiefe, eben ──
const ORT=[['Steg',0,216,12,30,0],['Dorf Drunten',0,92,32,64,1],['Amt für Schwerkraft',-50,132,28,18,1],['Känguru-Bahnhof',38,56,22,16,1],['Das grosse Ding',44,90,16,16,1],['Schafstation',-130,50,56,46,1],['Emu-Hauptquartier',125,-15,86,70,1],['Die Schraube',110,-120,34,34,1],['Pinguinbucht',-124,124,20,16,1],['Grillplatz',78,146,18,12,0]];
const KIPP=[[-104,-60],[-84,-52],[-46,-68],[-26,-60]],KR=2.6;               // Kippstellen: unten und oben am selben Ort
const WEG=[[[0,206],[0,124]],[[0,124],[0,34]],[[-50,146],[0,146]],[[0,146],[78,140]],[[0,60],[38,60]],[[16,90],[44,90]],[[0,34],[66,10],[66,-60],[20,-60]],[[20,-60],[-180,-60]],[[66,-15],[84,-15]],[[66,-60],[92,-92]],[[-14,70],[-70,54],[-102,50]],[[-50,132],[-114,124]]];
let gut=0,schlecht=0;const ok=(n,b,w='')=>{b?gut++:schlecht++;console.log(b?'  ok   ':'FEHLER ',n,w)};
for(const[n,x,z,b,t,e]of ORT){if(!e)continue;let a=99,c=-99;for(let i=-1;i<=1;i+=.25)for(let j=-1;j<=1;j+=.25){const h=H(x+i*b/2,z+j*t/2);a=min(a,h);c=max(c,h)}ok(n+' steht eben',c-a<.35&&a>3,`${b} × ${t} m, Höhe ${a.toFixed(1)} bis ${c.toFixed(1)}`)}
let frei=true;for(let i=0;i<ORT.length;i++)for(let j=i+1;j<ORT.length;j++){const a=ORT[i],b=ORT[j];if(abs(a[1]-b[1])<(a[3]+b[3])/2&&abs(a[2]-b[2])<(a[4]+b[4])/2){frei=false;console.log('   überlappt:',a[0],b[0])}}ok('Orte überlappen sich nicht',frei);
ok('Steg im tiefen Wasser',H(0,230)<-1&&H(0,201)>0,`${H(0,230).toFixed(1)} am Kopf, ${H(0,201).toFixed(1)} am Fuss`);
{let b=0,w=99,au=99;for(let x=DECK.x0;x<=DECK.x1;x+=2){for(let z=-19;z<=19;z+=1)b=max(b,abs(H(x,DECK.z+z)-GR));for(const s of[-1,1])w=min(w,H(x,DECK.z+s*26))}ok('Boden der Schlucht eben',b<.6,`Abweichung ${b.toFixed(2)} m, 38 m breit`);ok('Deckel liegt beidseits auf',w>29.5,`Rand ${w.toFixed(1)} m`);ok('Luft unter dem Deckel',DECK.y0-GR>=16,`${DECK.y0-GR} m`);
 for(const[x,z]of KIPP)au=min(au,x-KR-DECK.x0,DECK.x1-x-KR,20-abs(z-DECK.z)-KR,hypot(x-DECK.loch[0],z-DECK.loch[1])-DECK.loch[2]-KR);ok('Kippstellen liegen ganz unter dem Deckel',au>2,`engste Stelle ${au.toFixed(1)} m`)}
{let st=0,wo;for(const w of WEG)for(let i=1;i<w.length;i++){const[a,b]=[w[i-1],w[i]],l=hypot(b[0]-a[0],b[1]-a[1]);for(let d=1;d<l;d++){const p=k=>H(lerp(a[0],b[0],k/l),lerp(a[1],b[1],k/l)),s=abs(p(d)-p(d-1));if(s>st){st=s;wo=[a,b]}}}ok('Wege begehbar',st<.9,`steilste Stelle ${(st*100).toFixed(0)} % bei ${wo}`)}
{const v=9.5,t=2*7/17,w=v*t;ok('Kängurusprung',w>6&&w<11,`${w.toFixed(1)} m weit, gut getroffen ${(w*1.9).toFixed(1)} m`)}
{const d=sqrt(2*18/17);ok('Sturz zur Decke',d<1.7,`${d.toFixed(1)} s, Kamera rollt gleich lang`)}
{let n=0;for(let a=.7;a<1.16;a+=.02){let r=210;while(H(cos(a)*r,sin(a)*r)<0&&r>100)r--;const s=H(cos(a)*r,sin(a)*r)-H(cos(a)*(r-14),sin(a)*(r-14));if(abs(s)<2)n++}ok('Strand flach genug zum Anlanden',n>15,`${n} von 23 Schnitten`)}
console.log(gut,'in Ordnung,',schlecht,'Fehler');
// ── Karte ──
const S=2.4,X0=-232,Z0=-222,W=464*S,HH=462*S,px=(x,z)=>[(x-X0)*S,(z-Z0)*S];let s='';
const far=h=>h<-1?[70,150,190]:h<0?[120,198,204]:h<2.7?[240,216,160]:h<8?[214,122,70]:[0,1,2].map(k=>lerp([190,96,58][k],[232,170,120][k],clamp((h-8)/24,0,1)));
for(let z=Z0;z<240;z+=2.5){let run=null;const fl=()=>{if(run)s+=`<rect x="${run.x}" y="${(z-Z0)*S}" width="${(run.n*2.5*S+.4).toFixed(1)}" height="${2.5*S+.4}" fill="${run.c}"/>`};
 for(let x=X0;x<232;x+=2.5){const h=H(x,z),sh=h<0?1:clamp(1+((H(x+2.5,z)-h)+(H(x,z+2.5)-h))*.05,.62,1.2),c='#'+far(h).map(v=>(clamp(v*sh,0,255)>>3<<3|4).toString(16).padStart(2,'0')).join('');if(run&&run.c===c)run.n++;else{fl();run={x:(x-X0)*S,n:1,c}}}fl()}
const re=(x,z,b,t,f,e='')=>{const[a,c]=px(x-b/2,z-t/2);s+=`<rect x="${a}" y="${c}" width="${b*S}" height="${t*S}" fill="${f}" ${e}/>`},li=(p,f,w,e='')=>s+=`<path d="M${p.map(q=>px(...q).map(v=>v.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="${f}" stroke-width="${w}" ${e}/>`;
for(const w of WEG)li(w,'#f0c795',7,'stroke-linejoin="round" stroke-linecap="round"');
const FA={'Steg':'#b08a5a','Dorf Drunten':'#e8dcc4','Amt für Schwerkraft':'#6f8fb8','Känguru-Bahnhof':'#ffc22e','Das grosse Ding':'#d6197a','Schafstation':'#8aa65a','Emu-Hauptquartier':'#8a5a34','Die Schraube':'#8f99b3','Pinguinbucht':'#dfe9f6','Grillplatz':'#4a4f60'};
for(const[n,x,z,b,t]of ORT)re(x,z,b,t,FA[n],'stroke="#1d2433" stroke-width="1.5"');
re((DECK.x0+DECK.x1)/2,DECK.z,DECK.x1-DECK.x0,DECK.hb*2,'rgba(120,60,140,.45)','stroke="#fff" stroke-width="2" stroke-dasharray="8 5"');
for(const[x,z]of KIPP){const[a,b]=px(x,z);s+=`<circle cx="${a}" cy="${b}" r="${KR*S}" fill="#ffe14d" stroke="#1d2433" stroke-width="2"/><path d="M${a} ${b+5}V${b-5}m-4 4l4-4 4 4" stroke="#1d2433" stroke-width="2" fill="none"/>`}
{const[a,b]=px(DECK.loch[0],DECK.loch[1]);s+=`<circle cx="${a}" cy="${b}" r="${7*S}" fill="#9fdcff" stroke="#fff" stroke-width="3"/>`}
const O=[['1','Steg und Anlegeplatz',0,204],['2','Dorf Drunten mit Post',0,92],['3','Amt für Schwerkraft',-50,132],['4','Känguru-Bahnhof',38,56],['5','Das grosse Ding',44,90],['6','Schlucht, darüber Oberdrunten',-126,-60],['7','Himmelsloch',-65,-60],['8','Schafstation',-130,50],['9','Emu-Hauptquartier',125,-15],['10','Die Schraube',110,-120],['11','Pinguinbucht',-124,124],['12','Strand und Rettungsturm',128,132],['13','Grillplatz',78,146]];
for(const[n,,x,z]of O){const[a,b]=px(x,z);s+=`<circle cx="${a}" cy="${b}" r="14" fill="#1d2433" stroke="#fff" stroke-width="2"/><text x="${a}" y="${b+5}" text-anchor="middle" fill="#fff" font-weight="700" font-size="15">${n}</text>`}
O.forEach(([n,t],i)=>s+=`<text x="${24+(i/5|0)*370}" y="${HH+32+(i%5)*26}" fill="#1d2433" font-size="17"><tspan font-weight="700">${n}</tspan>  ${t}</text>`);
s+=`<text x="${24+2*370}" y="${HH+32+3*26}" fill="#1d2433" font-size="17">Gelb: Kippstelle. Violett: Deckel</text><path d="M${W-150} ${HH-24}h${50*S}" stroke="#fff" stroke-width="5"/><text x="${W-116}" y="${HH-34}" fill="#fff" font-size="16" font-weight="700">50 m</text>`;
if(process.argv[2])writeFileSync(process.argv[2],`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${HH+154}" font-family="sans-serif"><rect width="100%" height="100%" fill="#f6f1e4"/>${s}</svg>`);
process.exit(schlecht?1:0);
