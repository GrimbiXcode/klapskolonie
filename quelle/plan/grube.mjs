// Prototyp des Kesselgeländes für die Grube Goldbraun. Prüft Steigungen und zeichnet die Karte: node quelle/plan/grube.mjs karte.svg
import {writeFileSync} from 'node:fs';
const {sin,cos,hypot,max,min,abs,PI,atan2,sqrt}=Math,TAU=2*PI,clamp=(v,a,b)=>min(b,max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,sst=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const GX=370,GZ=700,R0=118,RB=34,Y0=39,YB=3,N=4,BW=16;
const SL=(R0-RB-(N-1)*BW)/N;           // waagrechte Breite einer Böschung
const sst2=(a,b,x)=>clamp((x-a)/(b-a),0,1);
const RO=[[158,687],[176,687],[206,694],[252,700]],rz=x=>{let i=1;while(i<3&&RO[i][0]<x)i++;const a=RO[i-1],b=RO[i];return lerp(a[1],b[1],clamp((x-a[0])/(b[0]-a[0]),0,1))},ry=x=>lerp(land(160,687),39,sst2(160,246,x));
const cone=r=>{if(r>=R0)return Y0;if(r<=RB)return YB;let d=R0-r,k=0;while(k<N){if(d<=SL)return Y0-9*k-9*d/SL;d-=SL;k++;if(d<=BW)return Y0-9*k;d-=BW}return YB};
const WA=TAU*.92,A0=PI+.32;            // Rampe: Winkelweg, Beginn neben dem Tor
const RP=[];for(let i=0;i<=600;i++){const t=i/600,a=A0+t*WA,r=lerp(R0-1,RB-4,t);RP.push([GX+cos(a)*r,GZ+sin(a)*r,lerp(Y0,YB,t),a,r])}
let L=0;for(let i=1;i<RP.length;i++)L+=hypot(RP[i][0]-RP[i-1][0],RP[i][1]-RP[i-1][1]);
const land=(x,z)=>{const ax=abs(x),rim=max(sst(166,204,ax+4*sin(z*.05)),sst(815,848,z));return lerp(12+15*sst(84,158,x)*sst(645,662,z)*sst(800,770,z)+3*sst(90,150,ax)*0+rim*(24+7*sin(x*.07+z*.05)+4*sin(z*.13-x*.03)),-22,sst(214,238,ax))};
function H(x,z){const r=hypot(x-GX,z-GZ),a=atan2(z-GZ,x-GX);let h=cone(r);
 let b=1e9,y=0;for(const p of RP){const d=hypot(p[0]-x,p[1]-z);if(d<b){b=d;y=p[2]}}
 if(r<R0+3)h=lerp(h,y,sst(9,5,b));
 if(r>132)h+=sst(132,144,r)*(16+5*sin(a*9)+3*sin(a*17+1));
 h=lerp(h,-22,sst(150,170,r));if(x<240)h=max(h,land(x,z));
 if(x>158&&x<252)h=lerp(h,ry(x),sst(8,4.5,abs(z-rz(x))));      // Hohlweg
 return h}
const G=2.5,X0=155,Z0=525,nx=156,nz=141,A=[];for(let j=0;j<nz;j++){A[j]=[];for(let i=0;i<nx;i++)A[j][i]=H(X0+i*G,Z0+j*G)}
const at=(x,z)=>{const u=(x-X0)/G,v=(z-Z0)/G,i=u|0,j=v|0,f=u-i,g=v-j;return lerp(lerp(A[j][i],A[j][i+1],f),lerp(A[j+1][i],A[j+1][i+1],f),g)};
let ms=0,side=0;for(let i=6;i<RP.length;i+=6){const p=RP[i],q=RP[i-6];ms=max(ms,abs(at(p[0],p[1])-at(q[0],q[1]))/hypot(p[0]-q[0],p[1]-q[1]));
 const s=o=>at(GX+cos(p[3])*(p[4]+o),GZ+sin(p[3])*(p[4]+o));side=max(side,abs(s(3)-s(-3))/6)}
let hw=[1e9,-1e9],rs=0,lq=0;for(let x=160;x<=250;x+=2.5){const h=at(x,rz(x));rs=max(rs,abs(at(x+2.5,rz(x+2.5))-h)/2.5);lq=max(lq,abs(at(x,rz(x)+3)-at(x,rz(x)-3))/6);hw=[min(hw[0],h),max(hw[1],h)]}
console.log({strasseMax:(rs*100).toFixed(1)+'%',strasseQuer:(lq*100).toFixed(1)+'%',boeschung:SL.toFixed(2),grad:(atan2(9,SL)*180/PI).toFixed(1),rampe:L.toFixed(0),mittel:(36/L*100).toFixed(1)+'%',maxGitter:(ms*100).toFixed(1)+'%',quer:(side*100).toFixed(1)+'%',hohlweg:hw.map(v=>v.toFixed(1)),punkte:nx*nz});
for(let k=1;k<N;k++){const r=R0-k*SL-(k-1)*BW-BW/2,p=RP.reduce((a,b)=>abs(a[4]-r)<abs(b[4]-r)?a:b);console.log('Terrasse',k,'y',Y0-9*k,'Radius',r.toFixed(1),'Umfang',(TAU*r).toFixed(0),'Rampe bei Grad',((p[3]*180/PI)%360).toFixed(0),'Rampenhoehe',p[2].toFixed(1))}
// Karte. x nach rechts, z nach unten
const lerp3=h=>[0,1,2].map(k=>lerp([120,150,92][k],[158,150,108][k],clamp((h-10)/28,0,1))),S=2.4,col=(h,x_,z_)=>{const st=[[-22.01,[74,132,160]],[-22,[74,132,160]]];if(h>60)h=60;if(hypot(x_-GX,z_-GZ)>R0+2&&h<38)return lerp3(h);const P=[[3,[236,174,62]],[12,[196,128,52]],[21,[156,96,48]],[30,[122,78,50]],[38,[128,112,80]],[40,[158,150,108]],[60,[200,196,184]]];for(let i=1;i<P.length;i++)if(h<=P[i][0]){const t=(h-P[i-1][0])/(P[i][0]-P[i-1][0]);return P[i-1][1].map((v,k)=>lerp(v,P[i][1][k],clamp(t,0,1)))}return P.at(-1)[1]};
let s='';for(let j=0;j<nz-1;j++){let run=null;const fl=()=>{if(run)s+=`<rect x="${run.i*G*S}" y="${(j*G*S).toFixed(1)}" width="${run.n*G*S+.4}" height="${G*S+.4}" fill="${run.c}"/>`};
 for(let i=0;i<nx-1;i++){const x=X0+i*G,z=Z0+j*G,h=A[j][i],out=hypot(x-GX,z-GZ)>R0&&h<0;const sh=clamp(1+((A[j][i+1]-h)+(A[j+1][i]-h))*.07,.62,1.3);const c='#'+(out?[96,160,184]:col(h,x,z).map(v=>v*sh)).map(v=>(clamp(v,0,255)>>4<<4|8).toString(16).padStart(2,'0')).join('');if(run&&run.c===c)run.n++;else{fl();run={i,n:1,c}}}fl()}
const W=(nx-1)*G*S,HH=(nz-1)*G*S,px=(x,z)=>[(x-X0)*S,(z-Z0)*S],pol=(r,d)=>[GX+cos(d*PI/180)*r,GZ+sin(d*PI/180)*r];
s+=`<path d="M${RP.filter((_,i)=>i%6===0).map(p=>px(p[0],p[1]).map(v=>v.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="#fff4d0" stroke-width="5" stroke-dasharray="9 6"/>`;
s+=`<path d="M${RO.map(p=>px(...p).join(' ')).join('L')}" fill="none" stroke="#fff" stroke-width="6"/>`;{const[a,b]=px(163,693);s+=`<rect x="${a}" y="${b}" width="12" height="${14*S}" fill="#8a5a30"/><text x="${a+18}" y="${b+36}" fill="#fff" font-size="14" stroke="#1d2433" stroke-width="3" paint-order="stroke">Käseregal</text>`}const O=[['1','Tor und Stempeluhr',240,700],['2','Steiger Sepp, Helmkiste',...pol(125,196)],['3','Kantine der Maulwürfe',...pol(125,225)],['4','Förderschacht (zu)',...pol(125,275)],['5','Aufbereitung: Brecher und Friteuse',...pol(125,152)],['6','Direktion',...pol(125,330)],['7','Hannes, der Bagger',...pol(76,75)],['8','Muldenkipper',...pol(64,20)],['9','Haupttor zum Stollen (zu)',...pol(54,265)],['10','Stollen Null',...pol(30,135)],['11','Panadehaufen, Absprung',...pol(12,240)],['12','Abwasserrohr, Meerseite',...pol(165,60)]];
{const a=px(...pol(30,152)),b=px(...pol(122,152));s+=`<path d="M${a}L${b}" stroke="#2a2a30" stroke-width="9"/><path d="M${a}L${b}" stroke="#ffd23d" stroke-width="2" stroke-dasharray="7 7"/>`}
{const p=[];for(let d=35;d<=115;d+=4)p.push(px(...pol(76,d)).map(v=>v.toFixed(1)).join(' '));s+=`<path d="M${p.join('L')}" fill="none" stroke="#e8364f" stroke-width="4"/>`}
for(const[n,,x,z]of O){const[a,b]=px(x,z);s+=`<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="14" fill="#1d2433" stroke="#fff" stroke-width="2"/><text x="${a.toFixed(1)}" y="${(b+5.5).toFixed(1)}" text-anchor="middle" fill="#fff" font-weight="700" font-size="15">${n}</text>`}
O.forEach(([n,t],i)=>s+=`<text x="${20+(i/4|0)*310}" y="${HH+30+(i%4)*26}" fill="#1d2433" font-size="17"><tspan font-weight="700">${n}</tspan>  ${t}</text>`);
s+=`<path d="M${W-150} ${HH-24}h${50*S}" stroke="#fff" stroke-width="5"/><text x="${W-150+25*S}" y="${HH-34}" text-anchor="middle" fill="#fff" font-size="16">50 m</text><text x="12" y="${(700-Z0)*S-30}" fill="#fff" font-size="16" stroke="#1d2433" stroke-width="3" paint-order="stroke">vom Käseviertel</text>`;
writeFileSync(process.argv[2],`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${HH+125}" font-family="sans-serif"><rect width="100%" height="100%" fill="#f6f1e4"/>${s}</svg>`);
for(const o of O)console.log(o[0],o[1],o[2].toFixed(0),o[3].toFixed(0),'y',at(clamp(o[2],X0,X0+385),o[3]).toFixed(1));
