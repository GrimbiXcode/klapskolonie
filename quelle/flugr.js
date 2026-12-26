// ═════════ Flughafen Klapswil: Lage, Gelände, Flugbahn und Gepäckband (reine Daten, bei allen gleich) ═════════
// Damm im Meer westlich der Stadt, Spiegelbild der Grube. Die Zufahrt verlängert die Strasse beim Chilbiplatz (Einschnitt in landR, i.js).
const FLX=-552,FLZ=525,FLNX=139,FLNZ=139,FLY=12,FLD=[-500,-236,545,852];  // Gitter 2.5 m, deckungsgleich mit dem Landgitter. Damm: x0, x1, z0, z1
const FLPI={x:-464,z0:553,z1:844,b:15},FLR=[[-424,566,-424,830,5],[-464,566,-424,566,5],[-464,830,-424,830,5],[-424,660,-390,660,5]]; // Piste, Rollwege
function inFl(x,z){return x>=-552&&x<-205&&z>=525&&z<872.5}
const inFlW=(x,z)=>x>-548&&x<-205&&z>529&&z<868||x>=-205&&x<-170&&abs(z-727)<9; // begehbar und schwimmbar: ganzer Bereich und Einschnitt
function fluR(x,z){const d=hypot(max(FLD[0]-x,0,x-FLD[1]),max(FLD[2]-z,0,z-FLD[3]))+1.5*sin(x*.13+z*.09);let h=lerp(FLY,-22,sst(1.5,17,d));
 if(x<-490)h=max(h,lerp(-22,12-max(0,-496-x)*.42,sst(11,7,abs(z-700))));           // Slipanlage: flacher Weg aus dem Meer herauf
 h=max(h,landR(x,z));if(x>-262)h=lerp(h,FLY,sst(11,6,abs(z-727)));return h}
const HFL=new Float32Array((FLNX+1)*(FLNZ+1));for(let j=0;j<=FLNZ;j++)for(let i=0;i<=FLNX;i++)HFL[j*(FLNX+1)+i]=fluR(FLX+i*2.5,FLZ+j*2.5);
function HFl(x,z){const u=clamp((x-FLX)/2.5,0,FLNX-.001),v=clamp((z-FLZ)/2.5,0,FLNZ-.001),i=u|0,j=v|0,f=u-i,g=v-j,k=j*(FLNX+1)+i,A=HFL[k],B=HFL[k+1],C=HFL[k+FLNX+1],E=HFL[k+FLNX+2];return f+g<1?A+(B-A)*f+(C-A)*g:E+(C-E)*(1-f)+(B-E)*(1-g)}
// ── Rundflug: eine geschlossene Bahn vom Gate über die ganze Welt und zurück. Am Boden steht die Höhe fest, in der Luft folgt sie dem Gelände ──
const FLB=20,FLGA=[-362,660];                                               // Boarding in Sekunden, Standplatz 1
const FLW=[[-362,660,0],[-385,660,0],[-405,660,0],[-420,668,0],[-424,690,0],[-424,740,0],[-424,800,0],[-428,822,0],[-442,831,0],[-456,829,0],[-464,815,0],[-464,780,0],[-464,700,0],[-464,620,0],
 [-464,540,1],[-450,420,1],[-370,310,1],[-230,258,1],[-90,225,1],[40,120,1],[170,20,1],[300,10,1],[420,60,1],[470,190,1],[440,350,1],[400,500,1],[365,640,1],[270,735,1],[140,715,1],[20,650,1],[-45,740,1],[0,880,1],[40,1010,1],[-10,1085,1],[-110,1130,1],[-240,1130,1],[-370,1110,1],[-450,1030,1],[-464,940,1],[-464,880,1],
 [-464,815,2],[-464,740,2],[-464,650,2],[-463,590,2],[-456,570,2],[-442,565,2],[-430,572,2],[-424,592,2],[-424,630,2],[-420,650,2],[-405,660,2],[-385,660,2],[-362,660,2]];
const FLT=(()=>{const W=FLW,p=[],n=W.length;for(let i=0;i<n-1;i++){const a=W[max(0,i-1)],b=W[i],c=W[i+1],d=W[min(n-1,i+2)],m=Math.ceil(hypot(c[0]-b[0],c[1]-b[1])/2.5);
  for(let k=0;k<m;k++){const t=k/m,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);p.push({x:f(0),z:f(1),g:b[2]===c[2]?b[2]:t<.5?b[2]:c[2]})}}
 const e=W[n-1];p.push({x:e[0],z:e[1],g:2});const N=p.length,at=(x,z)=>x>165&&z<=220?HB(x,z):hypot(x,z)<150?14:z>165?HS(x,z):-2;
 // Höhe: höchster Punkt im Umkreis plus Abstand, dann auf eine fliegbare Steigung gebracht
 for(const q of p){q.y=FLY;if(q.g===1){let h=0;for(let a=0;a<8;a++)for(const r of[0,14,28])h=max(h,at(q.x+cos(a*PI/4)*r,q.z+sin(a*PI/4)*r));q.y=max(46,h+28)}}
 const i0=p.findIndex(q=>q.g===1),i1=N-1-[...p].reverse().findIndex(q=>q.g===1);
 for(let i=i0;i<=i1;i++){const e=i-i0,f=i1-i;p[i].y=min(p[i].y,FLY+e*.9,FLY+f*.98)}
 for(let i=i1;i>i0;i--)p[i-1].y=max(p[i-1].y,min(p[i].y-1,FLY+(i-1-i0)*1.3));for(let i=i0;i<i1;i++)p[i+1].y=max(p[i+1].y,min(p[i].y-1,FLY+(i1-i-1)*1.3));
 for(let r=0;r<14;r++){const y=p.map(q=>q.y);for(let i=i0;i<=i1;i++)p[i].y=(y[max(i0-1,i-2)]+y[i-1]+y[i]+y[i+1]+y[min(i1+1,i+2)])/5}
 // Tempo: rollen, beschleunigen, fliegen, bremsen, einparken
 let t=0;const S0=p.findIndex(q=>q.x<-463&&q.z<818);p[0].t=0;for(let i=1;i<N;i++){const q=p[i],l=hypot(q.x-p[i-1].x,q.y-p[i-1].y,q.z-p[i-1].z);let v;
  if(q.g===0)v=i<S0?min(17,3+i*.9):min(36,3+(i-S0)*.55);else if(q.g===1)v=33;else v=clamp(31-(i-i1)*.32,13,31);v=min(v,i<N-10||q.g<2?99:2+(N-i));t+=l/v;q.t=t;q.v=v}
 for(let i=0;i<N;i++){const a=p[max(0,i-2)],b=p[min(N-1,i+2)];p[i].w=atan2(b.x-a.x,b.z-a.z);const l=hypot(b.x-a.x,b.z-a.z)||1;p[i].n=atan2(b.y-a.y,l)}
 for(let i=1;i<N;i++){while(p[i].w-p[i-1].w>PI)p[i].w-=TAU;while(p[i].w-p[i-1].w<-PI)p[i].w+=TAU}
 const wm=i=>p[clamp(i,0,N-1)].w;for(let i=0;i<N;i++)p[i].r=p[i].g===1?clamp((wm(i-6)-wm(i+6))*.9,-.6,.6):0;for(let k=0;k<3;k++){const r=p.map(q=>q.r);for(let i=3;i<N-3;i++)p[i].r=(r[i-3]+r[i]+r[i+3])/3}
 return{p,T:t+3,S:p[S0].t,A:p[i0].t,L:p[i1].t,n:N}})();
// Lage des Flugzeugs u Sekunden nach dem Losrollen. Steht vor und nach dem Flug rückwärts am Gate, die Nase nach Westen
function flAt(u,o){const p=FLT.p,E=p[p.length-1];if(!(u>0)||u>=FLT.T){o.x=FLGA[0];o.z=FLGA[1];o.y=FLY;o.yaw=-PI/2;o.pi=o.ro=o.v=0;o.g=-1;return o}
 if(u>=E.t){const k=sst(0,1,(u-E.t)/(FLT.T-E.t));o.x=E.x;o.z=E.z;o.y=FLY;o.yaw=E.w+PI*k;o.pi=o.ro=0;o.v=0;o.g=2;return o}                          // Pirouette am Gate
 let a=0,b=p.length-1;while(a<b){const m=(a+b+1)>>1;if(p[m].t<=u)a=m;else b=m-1}const q=p[a],r=p[a+1],k=(u-q.t)/(r.t-q.t);
 o.x=lerp(q.x,r.x,k);o.y=lerp(q.y,r.y,k);o.z=lerp(q.z,r.z,k);o.yaw=lerp(q.w,r.w,k);o.pi=lerp(q.n,r.n,k);o.ro=lerp(q.r,r.r,k);o.v=r.v;o.g=q.g;return o}
// ── Gepäckband im Terminal, lokal ab Terminalmitte: Hauptstrecke, dann zwei Weichen ──
const FTMX=-292,FTZ=700,FGV=3.6,FGR=(L=>L.map(q=>{let s=0;const p=q.map((a,i)=>{if(i)s+=hypot(a[0]-q[i-1][0],a[1]-q[i-1][1],a[2]-q[i-1][2]);return[...a,s]});return{p,L:s}}))([
 [[9.6,5.95,-25],[9.6,5.95,-30],[9.6,1.3,-37],[9.6,1.3,-57],[7,1.3,-60],[2,1.3,-60],[0,1.6,-57],[0,3.1,-50],[0,3.1,-29],[-2.5,2.3,-26],[-6,1.5,-26],[-7.5,1.5,-29],[-7.5,1.5,-37]],
 [[-7.5,1.5,-37],[-7.5,1.5,-50]],
 [[-7.5,1.5,-37],[-10.4,2.2,-39],[-10.6,3.4,-34],[-10.6,3.4,14],[-9,1.4,22],[-5,.85,27],[-1,.85,30]],
 [[-7.5,1.5,-50],[-8.6,1.5,-53.5],[-11,1.5,-54],[-15,1.5,-54],[-21,.35,-54]],
 [[-7.5,1.5,-50],[-6.5,1.5,-58],[-3,2.4,-62.6],[4,4.1,-62.6],[9,4.1,-62.2],[11,4.1,-58],[11,4.1,40],[10,1.4,49],[8.6,1.1,52]]]); // 0 Haupt, 1 bis zur zweiten Weiche, 2 Ausgabe, 3 Rollfeld, 4 Fundbüro (Rohrpost)
function fgAt(r,s){const q=FGR[r].p;s=clamp(s,0,FGR[r].L-.001);let i=0;while(i<q.length-2&&q[i+1][3]<=s)i++;const a=q[i],b=q[i+1],k=(s-a[3])/(b[3]-a[3]);return[FTMX+lerp(a[0],b[0],k),FLY+lerp(a[1],b[1],k),FTZ+lerp(a[2],b[2],k),atan2(b[0]-a[0],b[2]-a[2]),atan2(b[1]-a[1],hypot(b[0]-a[0],b[2]-a[2]))]}
