// Prüft die Plätze für die Erweiterung «Winzig» auf Tokoro mit dem echten Gelände aus dem Spiel und zeichnet die Karte:
// node quelle/plan/winzig.mjs karte.svg
import {readFileSync,writeFileSync} from 'node:fs';
const {abs,min,max,hypot,sin,cos,PI,atan2,sqrt,floor}=Math,TAU=PI*2;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},adiff=(a,b)=>atan2(sin(a-b),cos(a-b));
// Gelände, Bahn, Nudel, Wege und Orte kommen aus a_land.js, nicht aus einer Abschrift
const Q=readFileSync(new URL('../welt/tokoro/a_land.js',import.meta.url),'utf8').split('\n'),bis=Q.findIndex(z=>z.startsWith('let tFig'));
const {tHoch,TGL,TNP,TNL,TWEG,TORT,tRand}=new Function('abs','min','max','hypot','sin','cos','PI','atan2','sqrt','floor','clamp','lerp','sst','adiff',Q.slice(0,bis).join('\n')+'\n'+Q.find(z=>z.startsWith('const TORT='))+'\nreturn{tHoch,TGL,TNP,TNL,TWEG,TORT,tRand}')(abs,min,max,hypot,sin,cos,PI,atan2,sqrt,floor,clamp,lerp,sst,adiff);
const H=(x,z)=>tHoch(3200+x,z);
let gut=0,rot=0;const ok=(n,b,w='')=>{b?gut++:rot++;console.log(b?'  ok   ':'FEHLER ',n,w)};
// ── Neue Orte: Name, x, z, Breite, Tiefe ──
const NEU=[['Kaltes Becken',-73,-107,11,11],['Stilles Örtchen',26,92,7,7],['Rettich Nr. 1',46,-126,8,8]];
const ab=(p,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],k=clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dz)/(dx*dx+dz*dz),0,1);return hypot(p[0]-a[0]-dx*k,p[1]-a[1]-dz*k)};
for(const[n,x,z,b,t]of NEU){let a=99,c=-99;for(let i=-1;i<=1;i+=.25)for(let j=-1;j<=1;j+=.25){const h=H(x+i*b/2,z+j*t/2);a=min(a,h);c=max(c,h)}
 if(n!=='Rettich Nr. 1')ok(n+' steht eben',c-a<.6,`Höhe ${a.toFixed(1)} bis ${c.toFixed(1)}`);
 const o=TORT.find(q=>abs(q[1]-x)<(q[3]+b)/2&&abs(q[2]-z)<(q[4]+t)/2);ok(n+' steht in keinem andern Ort',!o,o?o[0]:'');
 const g=min(...TGL.map(p=>hypot(p.x-x,p.z-z)))-b/2,nu=min(...TNP.map(p=>hypot(p.x-x,p.z-z)))-b/2,w=min(...TWEG.flatMap(q=>q.slice(1).map((e,i)=>ab([x,z],q[i],e))));
 ok(n+' lässt Bahn und Nudel frei',g>2.5&&nu>1,`Bahn ${g.toFixed(0)} m, Nudel ${nu.toFixed(0)} m, nächster Weg ${w.toFixed(0)} m`)}
// ── Winzig unterwegs ──
const KB=NEU[0],A39=[-34+4.9,78.5-19*1.95],v=1.8,d1=hypot(KB[1]-TNP[0].x,KB[2]-TNP[0].z),e=TNP.at(-1),d2=hypot(e.x-A39[0],e.z-A39[1]),zeit=d1/v+TNL/9+d2/v;
ok('Winzig vom Becken bis zum letzten Automaten',zeit<75,`${d1.toFixed(0)} m gehen, ${TNL.toFixed(0)} m Nudel, ${d2.toFixed(0)} m gehen: ${zeit.toFixed(0)} s von 120 s`);
const zuf=hypot(KB[1]-A39[0],KB[2]-A39[1])/v;console.log('        zu Fuss ohne Nudel:',zuf.toFixed(0),'s');
// ── Rettichrodeo: vom Berg zum Strand ──
const RO=[[46,-126],[74,-116],[104,-106],[134,-98],[160,-88],[190,-72]],RP=[];for(let i=0;i<RO.length-1;i++)for(let k=0;k<12;k++)RP.push([lerp(RO[i][0],RO[i+1][0],k/12),lerp(RO[i][1],RO[i+1][1],k/12)]);RP.push(RO.at(-1));
{let l=0,st=0,auf=0;const ho=RP.map(p=>H(...p));RP.forEach((p,i)=>{if(!i)return;const d=hypot(p[0]-RP[i-1][0],p[1]-RP[i-1][1]);l+=d;st=max(st,(ho[i-1]-ho[i])/d);auf=max(auf,(ho[i]-ho[i-1])/d)});
 ok('Rodeo führt bergab',auf<.03&&st<1,`${l.toFixed(0)} m, von ${ho[0].toFixed(0)} auf ${ho.at(-1).toFixed(1)} m, steilste Stelle ${(st*100).toFixed(0)} %`);ok('Rodeo endet am Strand',ho.at(-1)<5&&ho.at(-1)>-.5);
 const st2=TORT.find(o=>RP.some(p=>abs(o[1]-p[0])<o[3]/2+3&&abs(o[2]-p[1])<o[4]/2+3));ok('Rodeo trifft keinen Ort und keine Bahn',!st2&&min(...RP.flatMap(p=>TGL.map(g=>hypot(g.x-p[0],g.z-p[1]))))>4,st2?st2[0]:'')}
// ── Schleudersitz vom Örtchen ins Grosse Becken ──
{const[,x,z]=NEU[1],d=hypot(x+116,z+106),t=5,vy=(26-6+.5*17*t*t)/t;let frei=99;for(let i=1;i<50;i++){const k=i/50,T=k*t;frei=min(frei,6+vy*T-8.5*T*T-H(lerp(x,-116,k),lerp(z,-106,k)))}ok('Schleudersitz landet im Grossen Becken',frei>0,`${d.toFixed(0)} m in ${t} s, Scheitel ${(6+vy*vy/34).toFixed(0)} m, überall mindestens ${frei.toFixed(1)} m Luft`)}
// ── Das Innere des Automaten: eigener Raum im Meer, fünffach gross ──
const IN={x:640,z:0,b:44,t:30,h:22};
ok('Innenraum ist von der Insel nicht zu sehen',IN.x-IN.b/2-212>400,`${(IN.x-IN.b/2-212).toFixed(0)} m bis zum Ufer`);ok('Innenraum stört kein anderes Ziel',5200-234-(3200+IN.x+IN.b/2)>420,`${5200-234-3200-IN.x-IN.b/2} m bis zur Probeinsel`);
// Hallen auf drei Böden, Förderspirale als Rampe dazwischen
const BOD=[0,7,14],RL=2*PI*9.5*.75;ok('Rampen sind begehbar',7/RL<.4,`${RL.toFixed(0)} m lang, ${(700/RL).toFixed(0)} %`);
console.log(gut,'in Ordnung,',rot,'Fehler');
// ── Karte ──
const S=2.4,X0=-232,Z0=-222,W=464*S,HH=462*S,px=(x,z)=>[(x-X0)*S,(z-Z0)*S];let s='';
const far=h=>h<-1?[88,152,186]:h<0?[128,190,200]:h<3?[226,208,160]:h<7?[176,196,150]:[0,1,2].map(k=>lerp([164,186,140][k],[208,206,200][k],clamp((h-7)/46,0,1)));
for(let z=Z0;z<240;z+=2.5){let run=null;const fl=()=>{if(run)s+=`<rect x="${run.x}" y="${(z-Z0)*S}" width="${(run.n*2.5*S+.4).toFixed(1)}" height="${2.5*S+.4}" fill="${run.c}"/>`};
 for(let x=X0;x<232;x+=2.5){const h=H(x,z),sh=h<0?1:clamp(1+((H(x+2.5,z)-h)+(H(x,z+2.5)-h))*.07,.68,1.25),c='#'+far(h).map(v=>(clamp(v*sh,0,255)>>3<<3|4).toString(16).padStart(2,'0')).join('');if(run&&run.c===c)run.n++;else{fl();run={x:(x-X0)*S,n:1,c}}}fl()}
const li=(p,f,w,e='')=>s+=`<path d="M${p.map(q=>px(q[0],q[1]).map(v=>v.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="${f}" stroke-width="${w}" ${e}/>`;
for(const[n,x,z,b,t]of TORT){const[a,c]=px(x-b/2,z-t/2);s+=`<rect x="${a}" y="${c}" width="${b*S}" height="${t*S}" fill="#9aa39a" stroke="#6b7480" stroke-width="1.5"/>`;const[u,w]=px(x,z);s+=`<text x="${u}" y="${w+5}" text-anchor="middle" font-size="${b<20&&t>30?0:14}" fill="#1d2433">${n}</text>`}
li([...TGL,TGL[0]].map(p=>[p.x,p.z]),'#fff',6);li([...TGL,TGL[0]].map(p=>[p.x,p.z]),'#6b7480',3);
li(TNP.map(p=>[p.x,p.z]),'#7a9a3a',9);li(TNP.map(p=>[p.x,p.z]),'#ffe9a8',4);
const weg='#1f6fc4';li([[KB[1],KB[2]],[TNP[0].x,TNP[0].z],...TNP.map(p=>[p.x,p.z]),[e.x,e.z],A39],weg,5,'stroke-dasharray="4 7" stroke-linecap="round"');
li(RP,'#c4532f',6,'stroke-dasharray="12 7"');{const p=[];for(let i=0;i<=20;i++){const k=i/20;p.push([lerp(26,-116,k)+sin(k*PI)*16,lerp(92,-106,k)-sin(k*PI)*12])}li(p,'#8a3fa8',3.5,'stroke-dasharray="3 8" stroke-linecap="round"')}
const O=[['1','Kaltes Becken: hier wird man winzig',KB[1],KB[2]],['2','Letzter Automat: Eingang durch den Münzschlitz',...A39],['3','Stilles Örtchen mit 40 Knöpfen',26,92],['4','Rettich Nr. 1 und Start des Rodeos',46,-126],['5','Ziel des Rodeos am Strand',190,-72],['6','Rettichfeld: Grosse Rettichernte',-120,62],['7','Filmstudio: Okawari und die Schuhschachtel',36,14]];
for(const[n,,x,z]of O){const[a,b]=px(x,z);s+=`<circle cx="${a}" cy="${b+(n>5?24:0)}" r="15" fill="${n>5?'#1d2433':'#d8322f'}" stroke="#fff" stroke-width="2.5"/><text x="${a}" y="${b+6+(n>5?24:0)}" text-anchor="middle" fill="#fff" font-weight="700" font-size="16">${n}</text>`}
O.forEach(([n,t],i)=>s+=`<text x="${24+(i/4|0)*520}" y="${HH+34+(i%4)*28}" fill="#1d2433" font-size="18"><tspan font-weight="700">${n}</tspan>  ${t}</text>`);
[[weg,'Winzig unterwegs, mit der Nudel'],['#c4532f','Rettichrodeo'],['#8a3fa8','Schleudersitz']].forEach(([c,t],i)=>s+=`<path d="M${24+i*360} ${HH+156}h40" stroke="${c}" stroke-width="5" stroke-dasharray="8 6"/><text x="${74+i*360}" y="${HH+162}" font-size="17" fill="#1d2433">${t}</text>`);
s+=`<path d="M${W-150} ${HH-24}h${50*S}" stroke="#fff" stroke-width="5"/><text x="${W-116}" y="${HH-34}" fill="#fff" font-size="16" font-weight="700">50 m</text>`;
if(process.argv[2])writeFileSync(process.argv[2],`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${HH+184}" font-family="sans-serif"><rect width="100%" height="100%" fill="#f6f1e4"/>${s}</svg>`);
process.exit(rot?1:0);
