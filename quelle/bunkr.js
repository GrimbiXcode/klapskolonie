// ═════════ Das Unartigen-Amt unter Santas Fabrik: Lage, Boden, Gleis (reine Daten) ═════════
// Lokale Koordinaten: Ursprung [UX,UZ] genau unter der Fabrik, Boden UY, Decke UY+UH
const UX=-58,UZ=-100,UY=-46,UH=10;
const inU=(x,y,z)=>y<-28&&y>-70&&abs(x-UX)<44&&abs(z-UZ)<41;
const uFl=(x,z,y)=>max(UY,aFloor(x,z,y));
// Lorengleis: abgerundetes Rechteck mit Buckeln und einer Lücke, in der die Lore fliegt
const UGL=(()=>{const A=37.500,B=34,R=8,p=[],add=(x,z)=>p.push([x,z]);
 const bog=(cx,cz,a)=>{for(let i=0;i<=8;i++){const w=a+i/8*PI/2;add(cx+cos(w)*R,cz+sin(w)*R)}};
 bog(A-R,B-R,0);bog(-A+R,B-R,PI/2);bog(-A+R,-B+R,PI);bog(A-R,-B+R,PI*1.5);
 const o=[];for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],d=hypot(b[0]-a[0],b[1]-a[1]),n=max(1,Math.ceil(d/1));for(let k=0;k<n;k++)o.push([lerp(a[0],b[0],k/n),lerp(a[1],b[1],k/n)])}
 let L=0;const s=o.map((q,i)=>{const b=o[(i+1)%o.length],r=[q[0],q[1],L];L+=hypot(b[0]-q[0],b[1]-q[1]);return r});return{p:s,L}})();
// Buckel: [Mitte x, Mitte z, Radius, Höhe]
const UBU=[[-8,34,9,4.200],[10,34,7,2.600],[37.500,12,9,4.600],[37.500,-10,9,3.400],[-9,-34,10,5]];
const uGh=(x,z)=>{let h=.25;for(const[a,b,r,H_]of UBU){const d=hypot(x-a,z-b)/r;if(d<1)h+=H_*(.5+.5*cos(d*PI))}return h};
function uGl(s){const{p,L}=UGL;s=((s%L)+L)%L;let a=0,b=p.length-1;while(a<b){const m=(a+b+1)>>1;if(p[m][2]<=s)a=m;else b=m-1}const q=p[a],r=p[(a+1)%p.length],l=hypot(r[0]-q[0],r[1]-q[1])||1,k=(s-q[2])/l,x=lerp(q[0],r[0],k),z=lerp(q[1],r[1],k);return[x,uGh(x,z),z,atan2(r[0]-q[0],r[1]-q[1])]}
const uGs=(x,z)=>{let b=0,d=1e9;for(const q of UGL.p){const e=hypot(q[0]-x,q[1]-z);if(e<d){d=e;b=q[2]}}return b};
const ULU=[uGs(37.500,3),uGs(37.500,-1)];                                 // Lücke im Gleis
const uLuck=s=>{const a=min(...ULU),b=max(...ULU);s=((s%UGL.L)+UGL.L)%UGL.L;return s>a&&s<b};
const USTA=uGs(-37.500,0);                                                // Haltestelle
