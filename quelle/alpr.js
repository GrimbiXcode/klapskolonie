// ═════════ Klapsalp: Lage und Gelände (reine Daten, bei allen gleich) ═════════
// Schliesst bei z=ALZ an Klapswil an (i.js). Vorne eine Felswand, darüber die Alp, zuhinterst schläft der Riese.
const ALZ=880,ANZ=168,ALY=74,ALE=1255;                                 // Anfang, Gitterzeilen, Höhe beim Bahnhof, begehbar bis
const GFELS=[-120,1000,113],HORST=[146,1108,150],FSEE=[-18,1085,107],RING=[10,962,7.5,78],RIES=[0,1226,128],ZGZ=912,TALZ=520,ECHOP=[-92,1118],BLASH=[74,970];
const RODX=z=>76+9*sin((z-1040)*.045),RODA=1148,RODB=985;             // Schlittelbahn: Mitte, Start oben, Ziel unten
const RAMZ=[1108,1066,1024];                                       // Schanzen
const MURB=Array.from({length:14},(_,i)=>[104+(i%5)*11+(i*7%5)-2,960+(i/5|0)*13+(i*5%7)-3]);
function almR(x,z){
 const ax=abs(x);let h=ALY+10*sst(905,1040,z)+44*sst(1035,1135,z);
 const st=sst(931,921,z)*sst(900,903,z),ri=sst(24,15,hypot(x-RING[0],z-RING[1])),gi=sst(52,38,hypot(x-RIES[0],z-RIES[1]+6)),fl=sst(38,14.500,hypot(x-FSEE[0],z-FSEE[1]));
 h+=(1-max(st,ri,gi))*(2.2*sin(x*.045+2)*cos(z*.05)+1.1*sin(x*.1+z*.08));
 h=lerp(h,RING[3],ri);h=lerp(h,FSEE[2]+.4,fl);h=lerp(h,FSEE[2]-.75,sst(12.500,10.200,hypot(x-FSEE[0],z-FSEE[1])));
 h-=3.200*sst(8.500,2.500,abs(x-RODX(z)))*sst(RODB,RODB+25,z)*sst(RODA+4,RODA-6,z);                 // Rinne
 h=lerp(h,RIES[2],gi);h=lerp(h,ALY,st);
 h+=max(sst(162,190,ax+4*sin(z*.05)),sst(1246,1268,z+3*sin(x*.06)))*(34+8*sin(x*.06+z*.04)+4*sin(z*.13-x*.05));  // Kranz aus Fels
 const q=hypot(x-GFELS[0],z-GFELS[1]);h=lerp(h,GFELS[2],sst(20,15.500,q));
 const n=hypot(x-HORST[0],z-HORST[1]);h=lerp(h,HORST[2],sst(12,6,n));
 h=lerp(landR(x,z),h,sst(884,900,z));
 return lerp(h,-22,max(sst(214,238,ax),sst(1284,1299,z)))}
function rawAlm(x,z){let h=almR(x,z);for(const q of HAUS)if(q.z>ALZ){const d=hypot(max(0,abs(x-q.x)-q.X),max(0,abs(z-q.z)-q.Z));if(d<6)h=lerp(h,q.y,sst(6,2.400,d))}return h}
for(const h of HAUS)if(h.z>ALZ)h.y=almR(h.x,h.z);
const HAG_A=new Float32Array((LNX+1)*(ANZ+1));for(let j=0;j<=ANZ;j++)for(let i=0;i<=LNX;i++)HAG_A[j*(LNX+1)+i]=j?rawAlm(LX0+i*LGS,ALZ+j*LGS):HWG[LNW*(LNX+1)+i];
function HAl(x,z){const u=clamp((x-LX0)/LGS,0,LNX-.001),v=clamp((z-ALZ)/LGS,0,ANZ-.001),i=u|0,j=v|0,f=u-i,g=v-j,k=j*(LNX+1)+i,A=HAG_A[k],B=HAG_A[k+1],C=HAG_A[k+LNX+1],E=HAG_A[k+LNX+2];return f+g<1?A+(B-A)*f+(C-A)*g:E+(C-E)*(1-f)+(B-E)*(1-g)}
// ── Standseilbahn-Zug: zwei Züge im Gegentakt. s: 0 Gleis 1 in Klapswil, 1 Klapsalp. Dazwischen Tunnel ──
const ZGP=72,ZGH=12,ZGF=24;
function zugAt(i,t){let u=((t+i*ZGP/2)%ZGP+ZGP)%ZGP,s,v=0;const e=k=>k*k*(3-2*k);if(u<ZGH)s=0;else if(u<ZGH+ZGF){const k=(u-ZGH)/ZGF;s=e(k);v=6*k*(1-k)}else if(u<2*ZGH+ZGF)s=1;else{const k=(u-2*ZGH-ZGF)/ZGF;s=1-e(k);v=-6*k*(1-k)}
 return{s,v,h:v===0,...zugP(s)}}
const zugP=s=>s<.5?{x:lerp(108,212,min(1,s/.44)),y:LY,z:TALZ,yaw:PI/2,tu:s>.33}:{x:lerp(212,72,max(0,(s-.56)/.44)),y:ALY,z:ZGZ,yaw:-PI/2,tu:s<.7};
