// ═════════ Skiberg: Lage, Gelände, Pisten, Rinnen (reine Daten, bei allen gleich) ═════════
// Ortsmasse: a = Meter bergauf ab Ufer (Osten), b = quer
const BGX=180,BGZ=20,BX0=165,BZ0=-180,BN=160,BGS=2.5,bw=(a,b)=>[BGX+a,BGZ+b],inG=(x,z)=>x>165&&x<=WELTX&&z>-181&&z<=220;
const crv=(P,st=2)=>{ // Catmull-Rom, gleichmässig abgetastet
  const o=[];for(let i=0;i<P.length-1;i++){const p0=P[max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[min(P.length-1,i+2)];for(let k=0;k<24;k++){const t=k/24,t2=t*t,t3=t2*t;o.push([0,1].map(j=>.5*(2*p1[j]+(p2[j]-p0[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2+(3*p1[j]-p0[j]-3*p2[j]+p3[j])*t3)))}}
  o.push(P.at(-1));const r=[o[0]];let l=0;for(let i=1;i<o.length;i++){let a=o[i-1];const b=o[i];let d=hypot(b[0]-a[0],b[1]-a[1]);while(l+d>=st){const k=(st-l)/d;a=[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];r.push(a);d=hypot(b[0]-a[0],b[1]-a[1]);l=0}l+=d}return r};
const HPR=[[-30,-22],[2,-9],[14,1.4],[21,4.6],[29,6],[58,7],[148,50],[178,53],[248,103],[264,104],[302,78],[345,28],[374,-8],[396,-22]];
const hpl=a=>{let i=0;while(i<HPR.length-2&&a>HPR[i+1][0])i++;const p=HPR[i],q=HPR[i+1];return lerp(p[1],q[1],clamp((a-p[0])/(q[0]-p[0]),0,1))},hpS=a=>(hpl(a-5)+2*hpl(a)+hpl(a+5))/4;
function rawG0(a,b){
  const L=abs(b)+9*sin(a*.043+(b>0?.6:3))+5*sin(a*.11+b*.03),f=sst(166,122,L),hp=hpS(a),k=sst(6,30,hp);let h=lerp(-22,hp,f);
  h+=k*f*(4.2*sin(a*.071+b*.052)*sin(b*.063-1)+2.6*wob(a*.55,b*.55)+1.1*wob(a*1.6,b*1.7));h-=k*f*hp*.10*(b/120)**2;
  let d=hypot(a-292,b+24);h=max(h,149-d*(1.72+.3*cos(3*atan2(b+24,a-292)+.7)+.12*sin(d*.7)));d=hypot(a-276,b-92);h=max(h,112-d*(1.5+.25*cos(3*atan2(b-92,a-276))));d=hypot(a-215,b+140);h=max(h,84-d*1.35);
  return h}
const PADS=[[36,2,27,33,6],[163,-4,15,31,52],[251,4,11,13,104],[262,54,6,7,94]]; // a, b, halbe Länge a, halbe Breite b, Höhe
const PST=[
 {n:0,w:9,p:[[244,4],[238,32],[222,58],[199,62],[180,44],[166,28],[148,34],[131,52],[108,62],[86,56],[68,38],[52,16],[40,8]]},
 {n:1,w:8,p:[[245,-3],[232,-20],[212,-26],[196,-38],[176,-50],[152,-50],[132,-38],[112,-34],[92,-44],[74,-40],[56,-22],[42,-10]]},
 {n:2,w:7.5,p:[[246,-8],[238,-36],[222,-60],[196,-76],[168,-84],[138,-82],[110,-70],[86,-70],[66,-50],[48,-26]]},
 {n:3,w:9,p:[[162,16],[146,22],[126,26],[100,28],[76,24],[56,10],[42,2]]},
 {n:3,w:11,q:1,p:[[148,7],[139,4],[116,2],[98,3],[80,2],[62,3],[44,3]]}];
const LAWB=-113,YETI=bw(262,54);
const HAG=new Float32Array((BN+1)**2),PMK=new Float32Array((BN+1)**2).fill(1),PLT=new Float32Array((BN+1)**2).fill(.5);
const gA=x=>x-BGX,gB=z=>z-BGZ;
// Rinnen: 0 Halfpipe, 1 Schlittelbahn. Boden liegt fein über dem gröberen Gelände
const GUT=[{k:0,h:6.5,o:12.6,p:[[134,3],[116,2],[98,3],[80,2]]},{k:1,h:2.9,o:4.6,p:[[168,58],[163,80],[152,97],[134,107],[116,98],[104,86],[92,92],[88,108],[76,116],[62,106],[57,88],[52,70],[44,52],[34,42]]}];
const gPr=(k,d)=>{d=abs(d);return k===0?d<2.2?0:d<6.5?3.6*((d-2.2)/4.3)**2:3.6-.1*max(0,d-9):d<2.9?.175*d*d:1.47-(d>3.6?(d-3.6)*1.1:0)};
{
  const ht=(a,b)=>rawG0(a,b),idx=(a,b,R,fn)=>{const x=a+BGX-BX0,z=b+BGZ-BZ0;for(let j=max(0,floor((z-R)/BGS));j<=min(BN,(z+R)/BGS+1);j++)for(let i=max(0,floor((x-R)/BGS));i<=min(BN,(x+R)/BGS+1);i++)fn(j*(BN+1)+i,i*BGS+BX0-BGX,j*BGS+BZ0-BGZ)};
  const g0=new Float32Array((BN+1)**2);for(let j=0;j<=BN;j++)for(let i=0;i<=BN;i++)g0[j*(BN+1)+i]=ht(i*BGS+BX0-BGX,j*BGS+BZ0-BGZ);HAG.set(g0);
  const prof=(s,y0,y1)=>{let y=s.map(q=>ht(q[0],q[1]));y[0]=y0;y[y.length-1]=y1;const n=y.length;for(let k=0;k<60;k++){const t=y.slice();for(let i=1;i<n-1;i++)t[i]=(y[i-1]+2*y[i]+y[i+1])/4;y=t}for(let i=1;i<n;i++)y[i]=min(y[i],y[i-1]-.12);for(let i=n-2;i>=0;i--)y[i]=max(y[i],y[i+1]+.12);const c=y.map((v,i)=>lerp(v,lerp(y0,y1,i/(n-1)),.45));return c};
  const near=(s,ys,R,f)=>{const bd=new Float32Array((BN+1)**2).fill(1e9),by=new Float32Array((BN+1)**2),bl=new Float32Array((BN+1)**2),bs=new Float32Array((BN+1)**2);
    for(let i=0;i<s.length-1;i++){const p=s[i],q=s[i+1],dx=q[0]-p[0],dz=q[1]-p[1],l2=dx*dx+dz*dz;idx((p[0]+q[0])/2,(p[1]+q[1])/2,R+2,(k,a,b)=>{const t=clamp(((a-p[0])*dx+(b-p[1])*dz)/l2,0,1),ex=a-p[0]-dx*t,ez=b-p[1]-dz*t,d=hypot(ex,ez);if(d<bd[k]){bd[k]=d;by[k]=lerp(ys[i],ys[i+1],t);bl[k]=d*(ex*dz-ez*dx>0?1:-1);bs[k]=i+t}})}
    for(let k=0;k<bd.length;k++)if(bd[k]<R)f(k,bd[k],by[k],bl[k],bs[k])};
  for(const[a,b,ra,rb,h]of PADS)idx(a,b,60,(k,x,z)=>{const d=hypot(max(0,abs(x-a)-ra*.7)/(ra*.3+11),max(0,abs(z-b)-rb*.7)/(rb*.3+11));HAG[k]=lerp(h,HAG[k],sst(.45,1,d))});
  const H0=HAG.slice(),wS=new Float32Array((BN+1)**2),wH=new Float32Array((BN+1)**2),wM=new Float32Array((BN+1)**2);
  for(const P_ of PST){P_.s=crv(P_.p);P_.y=prof(P_.s,P_.n===3?52:104,6);const W=P_.w;near(P_.s,P_.y,W+13,(k,d,y,l,s)=>{const w=sst(W+13,W-1,d);if(P_.n===2)y+=sst(W+1,W-3,d)*.55*sin(s*.8+l*.5)*sin(l*.9)*sst(4,14,s)*sst(P_.s.length-3,P_.s.length-14,s);wS[k]+=w*w;wH[k]+=w*w*y;if(w>wM[k])wM[k]=w;const m=sst(W-1,W+1.5,d);if(m<PMK[k]){PMK[k]=m;PLT[k]=.5+l/W*.25}})}
  for(let k=0;k<wS.length;k++)if(wS[k]>0)HAG[k]=lerp(H0[k],wH[k]/wS[k],wM[k]);
  // Vorplatz und Terrasse des Restaurants eben; vorne läuft der Hang breit aus
  idx(163,1,40,(k,a,b)=>{const d=hypot(max(0,152.5-a,a-179),max(0,abs(b-1)-11.5));if(d<14)HAG[k]=lerp(52,HAG[k],sst(0,14,d))});
  for(const G of GUT){G.s=crv(G.p,1.5);const n=G.s.length;G.y=prof(G.s,G.k?51.6:43.2,G.k?6.1:0);if(!G.k){const a=G.s[0],b=G.s[n-1],pk=PST[4],ya=pk.y[pk.s.reduce((m,q,i)=>abs(q[0]-a[0])<abs(pk.s[m][0]-a[0])?i:m,0)],yb=pk.y[pk.s.reduce((m,q,i)=>abs(q[0]-b[0])<abs(pk.s[m][0]-b[0])?i:m,0)];G.y=G.s.map((q,i)=>lerp(ya,yb,i/(n-1)))}
    G.e=G.s.map((_,i)=>sst(0,7,min(i,n-1-i)*1.5));near(G.s,G.y,G.o+(G.k?9:7),(k,d,y,l,s)=>{const e=G.e[min(n-1,round(s))],o=G.o,in_=y-(G.k?.55:.9)*e,out=G.k?HAG[k]:y+3.1*e;const t=d<o-2.6?in_:lerp(in_,out,sst(o-2.6,o+.4,d));HAG[k]=G.k?lerp(t,HAG[k],sst(o,o+8,d)):lerp(t,HAG[k],sst(o+1,o+6.5,d));if(!G.k&&d<o)PMK[k]=min(PMK[k],.0)});
    G.m=new Map();G.s.forEach((q,i)=>{for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++){const c=(floor(q[0]/5)+u)*1000+floor(q[1]/5)+v;let l=G.m.get(c);if(!l)G.m.set(c,l=[]);l.push(i)}})}
}
// Boden einer Rinne: [Höhe, Querabstand, Laufnummer, Rinne] oder null
function gutAt(x,z){const a=gA(x),b=gB(z);if(a<28||a>172||b<-14||b>124)return null;
  for(const G of GUT){const l=G.m.get(floor(a/5)*1000+floor(b/5));if(!l)continue;let bd=G.o,r=null;for(const i of l){if(i>=G.s.length-1)continue;const p=G.s[i],q=G.s[i+1],dx=q[0]-p[0],dz=q[1]-p[1],t0=((a-p[0])*dx+(b-p[1])*dz)/(dx*dx+dz*dz);if(t0<-.02||t0>1.02){if(!(t0>-1&&t0<2))continue}const t=clamp(t0,0,1),ex=a-p[0]-dx*t,ez=b-p[1]-dz*t,d=hypot(ex,ez);if(i===0&&t0<-.02||i===G.s.length-2&&t0>1.02)continue;if(d<bd){bd=d;r=[lerp(G.y[i],G.y[i+1],t)+gPr(G.k,d)*lerp(G.e[i],G.e[i+1],t),d*(ex*dz-ez*dx>0?1:-1),i+t,G]}}
    if(r)return r}return null}
function HB(x,z){const u=clamp((x-BX0)/BGS,0,BN-.001),v=clamp((z-BZ0)/BGS,0,BN-.001),i=u|0,j=v|0,f=u-i,g=v-j,k=j*(BN+1)+i,A=HAG[k],B=HAG[k+1],C=HAG[k+BN+1],E=HAG[k+BN+2];return f+g<1?A+(B-A)*f+(C-A)*g:E+(C-E)*(1-f)+(B-E)*(1-g)}
const HBg=(x,z)=>{const g=gutAt(x,z);return g?max(HB(x,z),g[0]):HB(x,z)};
const glG=(x,z,y)=>max(HBg(x,z),aFloor(x,z,y));
const gradG=(x,z,y)=>{const g=HBg(x,z),f=aFloor(x,z,y);if(f>g+.03)return aSlope(x,z,y,f);return[(HBg(x+.5,z)-HBg(x-.5,z)),(HBg(x,z+.5)-HBg(x,z-.5))]};
const solidZ=o=>o.z<-165||o.x>165||o.z>165||inU(o.x,o.y,o.z)||inV(o.x,o.y,o.z);
