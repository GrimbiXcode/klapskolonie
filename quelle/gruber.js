// ═════════ Grube Goldbraun: Lage und Gelände (reine Daten, bei allen gleich) ═════════
// Kessel östlich von Klapswil, ganz über dem Meer. Die Strasse zweigt neben dem Käseregal ab (Einschnitt in landR, i.js).
// Winkel in Grad um die Mitte: 0 = +x, 90 = +z
const GRX=370,GRZ=700,GR0=118,GRBg=34,GRY0=39,GRYB=3,GSL=9,GBW=16;      // Mitte, Radius Rand und Sohle, Höhen, Breite von Böschung und Terrasse
const GX0=205,GZ0=525,GNX=136,GNZ=139,GX1=GX0+GNX*2.5,GZ1=GZ0+GNZ*2.5;    // Gitter, deckungsgleich mit dem Landgitter
const gPol=(r,g)=>[GRX+cos(g*PI/180)*r,GRZ+sin(g*PI/180)*r],gRad=(x,z)=>hypot(x-GRX,z-GRZ);
function inGr(x,z){return x>=205&&x<552&&z>=525&&z<872.5}
const inGrW=(x,z)=>gRad(x,z)<146||x>150&&x<262&&abs(z-grSZ(x))<8;         // begehbar: Kessel, Rand und Zufahrt
const gKeg=r=>{if(r>=GR0)return GRY0;if(r<=GRBg)return GRYB;let d=GR0-r,k=0;while(k<4){if(d<=GSL)return GRY0-9*k-9*d/GSL;d-=GSL;k++;if(d<=GBW)return GRY0-9*k;d-=GBW}return GRYB};
// Rampe: Spirale vom Rand bis zur Sohle. Punkte [x, y, z, Laufmeter]
const RMP=(()=>{const p=[];let L=0;for(let i=0;i<=480;i++){const t=i/480,[x,z]=gPol(lerp(GR0-1,GRBg-3,t),198.300+t*302);if(i)L+=hypot(x-p[i-1][0],z-p[i-1][2]);p.push([x,lerp(GRY0,GRYB,t),z,L])}return{p,L}})();
function rmpAt(s){const p=RMP.p;s=clamp(s,0,RMP.L-.01);let a=0,b=p.length-1;while(a<b){const m=(a+b+1)>>1;if(p[m][3]<=s)a=m;else b=m-1}const q=p[a],r=p[min(a+1,p.length-1)],l=r[3]-q[3]||1,k=(s-q[3])/l,dx=(r[0]-q[0])/l,dz=(r[2]-q[2])/l;return{x:lerp(q[0],r[0],k),y:lerp(q[1],r[1],k),z:lerp(q[2],r[2],k),dx,dz,dy:(r[1]-q[1])/l}}
// Förderband: gerade von der Sohle zum Brecher
const BDG=152,BDR0=29,BDR1=123,BDY0=4,BDY1=43.500,BDL=hypot(BDR1-BDR0,BDY1-BDY0),BDV=5.500,BDX=cos(BDG*PI/180),BDZ=sin(BDG*PI/180);
const bdAt=s=>{const k=s/BDL,r=lerp(BDR0,BDR1,k);return[GRX+BDX*r,lerp(BDY0,BDY1,k),GRZ+BDZ*r]},bdLok=(x,z)=>{const a=x-GRX,b=z-GRZ;return[a*BDX+b*BDZ,-a*BDZ+b*BDX]}; // längs (Radius), quer
function gruR(x,z){const r=gRad(x,z),a=atan2(z-GRZ,x-GRX);let h=gKeg(r);
 if(r<GR0+4){let b=1e9,y=0;for(const p of RMP.p){const d=(p[0]-x)**2+(p[2]-z)**2;if(d<b){b=d;y=p[1]}}h=lerp(h,y,sst(9,5,sqrt(b)));
  const[u,v]=bdLok(x,z);if(u>BDR0+4&&u<GR0+3){const y=lerp(BDY0,BDY1,(u-BDR0)/(BDR1-BDR0))-1.100;h=min(h,lerp(h,y,sst(6.500,3.500,abs(v))))}}
 if(r>132)h+=sst(132,144,r)*(16+5*sin(a*9)+3*sin(a*17+1));
{const[u,v]=gPol(12,240);h+=3.200*sst(7,1.500,hypot(x-u,z-v))}                 // Panadehaufen
 h=max(lerp(h,-22,sst(150,170,r)),landR(x,z));
 if(x<262)h=lerp(h,grSY(x),sst(8,4.500,abs(z-grSZ(x)))*sst(262,252,x));
 return h}
const HGG=new Float32Array((GNX+1)*(GNZ+1));for(let j=0;j<=GNZ;j++)for(let i=0;i<=GNX;i++)HGG[j*(GNX+1)+i]=gruR(GX0+i*2.5,GZ0+j*2.5);
function HGr(x,z){const u=clamp((x-GX0)/2.5,0,GNX-.001),v=clamp((z-GZ0)/2.5,0,GNZ-.001),i=u|0,j=v|0,f=u-i,g=v-j,k=j*(GNX+1)+i,A=HGG[k],B=HGG[k+1],C=HGG[k+GNX+1],E=HGG[k+GNX+2];return f+g<1?A+(B-A)*f+(C-A)*g:E+(C-E)*(1-f)+(B-E)*(1-g)}
// ── Fahrzeuge nach der gemeinsamen Uhr: 0 Hannes, 1 und 2 Muldenkipper. Kästen lokal [x0,x1,z0,z1,Unterkante,Oberkante], vorne ist +z ──
const HNT=240,HNF=106,HNH=14,HNR=76,KPT=144,KPF=60,KPH=12;
const HNK=[[-4,4,-5,5,0,1.400],[-3.200,3.200,-4.200,2.600,1.400,2.700],[-2.600,2.600,-3.600,1.200,2.700,4],[-1.300,1.300,-3.400,-1,4,5.300],[-.8,.8,2.600,7,4,4.800]],KPK=[[-1.700,1.700,-3.200,1.300,.5,1.600],[-1.600,1.600,1.300,3.200,.3,2.700]];
const RADO=[0,5.200,10.200],RADR=3.700;                                    // Schaufelrad von Hannes: Mitte lokal, Radius
const GFZ=[0,1,2].map(i=>({i,x:0,y:-99,z:0,yaw:0,sl:0,v:0,h:0,k:i?KPK:HNK}));
function hanAt(t,o){const u=((t%HNT)+HNT)%HNT,W=80*PI/180;let k,v=0;if(u<HNH)k=0;else if(u<HNH+HNF){k=(u-HNH)/HNF;v=1}else if(u<2*HNH+HNF)k=1;else{k=1-(u-2*HNH-HNF)/HNF;v=-1}
 const a=35*PI/180+k*W;o.x=GRX+cos(a)*HNR;o.z=GRZ+sin(a)*HNR;o.y=GRY0-18;o.yaw=PI/2-a;o.v=v;o.sl=0;return o}
function kipAt(i,t,o){let u=((t+(i-1)*KPT/2)%KPT+KPT)%KPT,k,v=0,sp=1,d=0;const w=q=>sst(.15,.75,q);
 if(u<KPH){k=0;d=1-w(u/KPH);sp=1-2*d}else if(u<KPH+KPF){k=(u-KPH)/KPF;v=1}else if(u<2*KPH+KPF){k=1;d=w((u-KPH-KPF)/KPH);sp=1-2*d}else{k=1-(u-2*KPH-KPF)/KPF;v=-1;d=1;sp=-1}
 const q=rmpAt(lerp(10,RMP.L-14,k));o.x=q.x-q.dz*2.900*sp;o.z=q.z+q.dx*2.900*sp;o.y=q.y;o.yaw=atan2(q.dx,q.dz)+d*PI;o.sl=q.dy*cos(d*PI);o.v=v;o.kp=k===1?sst(.1,.35,(u-KPH-KPF)/KPH)*sst(.95,.7,(u-KPH-KPF)/KPH):0;return o}
const gLok=(o,x,z)=>{const c=cos(o.yaw),s=sin(o.yaw),a=x-o.x,b=z-o.z;return[a*c-b*s,a*s+b*c]},gWelt=(o,x,z)=>{const c=cos(o.yaw),s=sin(o.yaw);return[o.x+x*c+z*s,o.z-x*s+z*c]};
function gFl(x,z,y,nur){let g=-999;for(const o of GFZ){if(nur&&o!==nur||abs(x-o.x)>9||abs(z-o.z)>9||o.kp>.02)continue;const[a,b]=gLok(o,x,z);for(const k of o.k)if(a>k[0]&&a<k[1]&&b>k[2]&&b<k[3]){const t=o.y+k[5]+b*o.sl;if(t<=y+.75&&t>g)g=t}}return g}
