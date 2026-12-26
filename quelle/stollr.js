// ═════════ Oberer Stollen: Grundriss, Boden, Decke, Lorennetz (reine Daten) ═════════
// Lokale Koordinaten um [SX,SZ], Boden SY. Liegt tief unter dem Kessel, damit nichts vom Tagebau hineinragt
const SX=370,SZ=700,SY=-60,SHW=74,SHD=62;
const inO=(x,y,z)=>y<-40&&y>-75&&abs(x-SX)<SHW&&abs(z-SZ)<SHD;
// ── Gleise: Kanten [x,z] zwischen den Weichen, Einbahn. A Bahnhof, B Ostkurve, C Kristallkammer, D Südkurve, F Schanze ──
const SEDt=(()=>{const M=[-50,-4],W=[51,-12],V=[6,47],n={
 A:[M,[-50,-20],[-41,-32],[-22,-37],[0,-38],[22,-36],[42,-27],W],B:[W,[55,6],[51,24],[39,38],[22,45],V],C:[W,[48,0],[36,6],[18,7],[0,6],[-20,5],[-38,6],[-47,3],M],
 D:[V,[-14,49],[-34,45],[-48,32],[-54,14],M],F:[V,[-6,44],[-14,35],[-20,27],[-31,22],[-42,19],[-49,9],M]},vor={A:[-50,8],B:[42,-27],C:[43,-26],D:[22,45],F:[20,45]},nach={A:[55,2],B:[-10,49],C:[-50,-18],D:[-50,-18],F:[-50,-18]};
 const hub=[[55,6,9,2],[39,38,8,1.800],[-14,49,9,2.300],[-20,27,5.500,1.700],[-22,-37,7,1.100]],H_=(x,z)=>{let h=.2;for(const[a,b,r,q]of hub){const d=hypot(x-a,z-b)/r;if(d<1)h+=q*(.5+.5*cos(d*PI))}return h};
 const o={};for(const k in n){const q=[vor[k],...n[k],nach[k]],p=[];let L=0;for(let i=1;i<q.length-2;i++)for(let j=0;j<(i===q.length-3?25:24);j++){const t=j/24,f=c=>{const a=q[i-1][c],b=q[i][c],d=q[i+1][c],e=q[i+2][c];return .5*(2*b+(d-a)*t+(2*a-5*b+4*d-e)*t*t+(3*b-a-3*d+e)*t*t*t)},x=f(0),z=f(1);if(p.length)L+=hypot(x-p.at(-1)[0],z-p.at(-1)[2]);p.push([x,H_(x,z),z,L])}o[k]={k,p,L}}return o})();
function sAt(k,s){const{p,L}=SEDt[k];s=clamp(s,0,L-.001);let a=0,b=p.length-1;while(a<b){const m=(a+b+1)>>1;if(p[m][3]<=s)a=m;else b=m-1}const q=p[a],r=p[min(a+1,p.length-1)],l=r[3]-q[3]||1,f=(s-q[3])/l;return[lerp(q[0],r[0],f),lerp(q[1],r[1],f),lerp(q[2],r[2],f),atan2(r[0]-q[0],r[2]-q[2]),(r[1]-q[1])/l]}
const sNah=(k,x,z)=>{let b=0,d=1e9;for(const q of SEDt[k].p){const e=(q[0]-x)**2+(q[2]-z)**2;if(e<d){d=e;b=q[3]}}return b};
const SLK=[sNah('F',-26,23.500),sNah('F',-35,21)];                           // Lücke im Gleis F
// ── Hohlräume: Räume [x,z,r] und Gänge ohne Gleis [Breite, Punkte] ──
const SRM=[[-7,-42,10],[7,-42,10],[0,8,13],[62,24,9],[-62,-49,6.500],[24,53,6],[-62,50,7],[0,-21,6.500]],SGA=[[3,[0,-42],[0,-56]],[3.200,[51,22],[62,24]],[2.700,[-46,-28],[-57,-34],[-62,-49]],[3.200,[23,45],[24,53]],[2.700,[-53,14],[-63,21],[-65,38],[-62,50]]];
const sSeg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=clamp(((x-a[0])*u+(z-a[1])*v)/(u*u+v*v),0,1);return hypot(x-a[0]-u*t,z-a[1]-v*t)};
const SNX=SHW*2,SNZ=SHD*2,SDF=new Float32Array((SNX+1)*(SNZ+1)),SFH=new Float32Array(SDF.length),SDH=new Float32Array(SDF.length);
{const P_=[];for(const k in SEDt)SEDt[k].p.forEach((q,i)=>i%6||P_.push([q[0],q[2]]));
 for(let j=0;j<=SNZ;j++)for(let i=0;i<=SNX;i++){const x=i-SHW,z=j-SHD;let d=-99;for(const q of P_){const e=3.900-hypot(q[0]-x,q[1]-z);if(e>d)d=e}for(const q of SRM)d=max(d,q[2]-hypot(q[0]-x,q[1]-z));for(const g of SGA)for(let k=2;k<g.length;k++)d=max(d,g[0]-sSeg(x,z,g[k-1],g[k]));
  d+=.45*sin(x*.9+z*.3)*sin(z*.8-x*.2);d=min(d,SHW-1.500-abs(x),SHD-1.500-abs(z));const n=j*(SNX+1)+i;SDF[n]=d;
  SFH[n]=SY+5.200*sst(.9,-.7,d)+(d>1?.12*sin(x*1.300)*sin(z*1.100):0)-1.500*sst(7,2.500,hypot(x+30.500,z-22.200)); // Graben unter der Lücke
  SDH[n]=SY+5.200+2.600*sst(-.7,3,d)+3.600*sst(4,9,d)+(d>0?.35*sin(x*.8+2)*sin(z*.9):0)}}
const sGit=(A,x,z)=>{const u=clamp(x-SX+SHW,0,SNX-.001),v=clamp(z-SZ+SHD,0,SNZ-.001),i=u|0,j=v|0,f=u-i,g=v-j,k=j*(SNX+1)+i,a=A[k],b=A[k+1],c=A[k+SNX+1],e=A[k+SNX+2];return f+g<1?a+(b-a)*f+(c-a)*g:e+(c-e)*(1-f)+(b-e)*(1-g)};
const sBodO=(x,z)=>sGit(SFH,x,z),sDekO=(x,z)=>sGit(SDH,x,z),sFreiO=(x,z)=>sGit(SDF,x,z);
const sFlt=(x,z,y)=>max(sBod(x,z),aFloor(x,z,y));
const sGrad=(x,z,y)=>{const f=aFloor(x,z,y);return f>sBod(x,z)+.03?aSlope(x,z,y,f):[(sBod(x+.4,z)-sBod(x-.4,z))/.8,(sBod(x,z+.4)-sBod(x,z-.4))/.8]};
