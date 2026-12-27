// Prototyp des Flughafengeländes. Prüft Zufahrt, Piste, Gebäude und Flugweg gegen die echten Stadtdaten und zeichnet die Karte:
// node quelle/plan/flughafen.mjs karte.svg
import {readFileSync,writeFileSync} from 'node:fs';
const l=n=>readFileSync(new URL('../'+n,import.meta.url),'utf8');
// Echtes Gelände von Insel, Berg, Strand, Stadt und Flughafen, ohne Browser
const {landR,HAUS,STRS,HS,HB,inV,FLT,flAt,FLB,FGR,FGV,clamp,lerp,sst,inFlW}=new Function(`const TAU=Math.PI*2,{sin,cos,abs,min,max,hypot,atan2,PI,sqrt,exp,floor,round}=Math;const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};const wob=(x,z)=>sin(x*.21+z*.13)*.5+sin(x*.11-z*.27+2)*.5;const atR=(x,z)=>hypot(x-40,z+345);
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
${['traegr','m','r','i','alpr','gruber','flugr'].map(n=>l(n+'.js')).join('')}return{landR,HAUS,STRS,HS,HB,inV,FLT,flAt,FLB,FGR,FGV,clamp,lerp,sst,inFlW}`)();
const {abs,min,max,hypot,sin}=Math;
// Lage wie in flugr.js, flug.js und raum_flug.js
const FY=12,G=2.5,PIS={x:-464,z0:553,z1:844,b:15};
const ROL=[[-424,566,-424,830,5],[-464,566,-424,566,5],[-464,830,-424,830,5],[-424,660,-390,660,5]];
const ZUF=727,ZUB=6;
const BAU=[['Terminal',-292,700,24,130],['Finger A',-326,660,44,9],['Finger B',-326,700,44,9],['Finger C',-326,740,44,9],['Tower',-300,806,14,14],['Hangar',-352,574,46,34],['Fracht',-292,590,30,22],['Rega',-262,826,16,14]];
const GAT=[['1',-362,660],['2',-362,700],['3',-362,740]];
const at=HS;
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
// Rundflug: überall Luft unter den Rädern, nie durch den Klapsträger, keine Sprünge
{let luft=99,wo='',vm=0,st=0,sp=0,ho=0,L=null;const o={};for(let u=.1;u<FLT.T;u+=.1){flAt(u,o);if(o.g===1&&o.y>40)for(const[a,b]of[[0,0],[13,0],[-13,0],[0,12]]){const x=o.x+a,z=o.z+b,h=x>165&&z<=220?HB(x,z):hypot(x,z)<150?14:z>165?HS(x,z):0;if(o.y-h<luft){luft=o.y-h;wo=`bei ${x|0}, ${z|0}`}}if(inV(o.x,o.y,o.z))luft=-1;if(L){const d=hypot(o.x-L.x,o.y-L.y,o.z-L.z);vm=max(vm,d*10);sp=max(sp,abs(o.yaw-L.yaw))}st=max(st,abs(o.pi));ho=max(ho,o.y);L={...o}}
ok('Rundflug mit Bodenabstand',luft>12,`mindestens ${luft.toFixed(0)} m ${wo}, höchstens ${ho.toFixed(0)} m hoch`);ok('Rundflug fliegbar',vm<48&&st<.75&&sp<.25,`bis ${vm.toFixed(0)} m/s, Steigung ${(st*57.3).toFixed(0)} Grad, Drehung ${sp.toFixed(2)} pro 0.1 s`);
if(process.env.PROFIL)for(const[i,q]of FLT.p.entries())if(q.g===1&&i%12===0)console.log(q.x|0,q.z|0,'y',q.y.toFixed(0),'boden',(q.x>165&&q.z<=220?HB(q.x,q.z):q.z>165?HS(q.x,q.z):0).toFixed(0),'steig',(q.n*57).toFixed(0));
ok('Dauer',FLT.T>120&&FLT.T<190,`Start nach ${FLT.S.toFixed(0)} s, Luft ab ${FLT.A.toFixed(0)}, Landung ${FLT.L.toFixed(0)}, am Gate ${FLT.T.toFixed(0)} s`)}
ok('Einstieg aus dem Meer',at(-520,700)>1&&at(-540,700)<0&&(at(-500,700)-at(-530,700))/30<.6,`${at(-520,700).toFixed(1)} m bei x −520`);
let okw=true;for(let x=-160;x>-540;x-=2)if(!inFlW(x,727)&&x<-172)okw=false;ok('Zufahrt durchgehend begehbar',okw);
ok('Gepäckband',FGR[0].L/FGV>18&&FGR[0].L/FGV<40,`${((FGR[0].L+FGR[1].L+FGR[3].L)/FGV).toFixed(0)} s bis zum Rollfeld`);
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
