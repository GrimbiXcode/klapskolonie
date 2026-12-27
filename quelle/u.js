// ═════════ Atlantis: Lage, Gelände, Luft und feste Körper (reine Daten, sofort da; Gitter und Bauten kommen erst in der Nähe) ═════════
const AX=40,AZ=-345,ABY=-47,ACR=-43,DMR=40,DMH=27,ARCH=[24,-139],KPIT=[AX,AZ-131];
const atR=(x,z)=>hypot(x-AX,z-AZ),inA=(x,z)=>x<=WELTX&&(z<-165||x<-165&&z<=165)&&!(x>165&&z>-181),aP=(r,a)=>[AX+cos(a)*r,AZ+sin(a)*r];
function rawA(x,z){
  const d=atR(x,z),a=atan2(z-AZ,x-AX),out=-22+wob(x,z)*1.1,rg=(p,q)=>sst(p-1,p+1.6,d)*sst(q+1,q-1.6,d);let h;
  if(d>134){const ri=-13+3.5*sin(a*7+1)+2.4*sin(a*13+d*.06)+1.6*sin(a*29);h=d>156?lerp(out,ri,sst(176,156,d)):lerp(ri,ABY,sst(155,135,d));h+=wob(x*2.3,z*2.3)*.9*sst(134,142,d)}
  else{h=ABY+wob(x,z)*.12;h=lerp(h,-53,rg(98,109));h=lerp(h,-52.5,rg(51,62));if(d<51)h=lerp(h,ACR,sst(50.5,45,d))}
  if(z>AZ){const g=sst(21,10,abs(x-AX))*sst(111,124,d);h=lerp(h,lerp(ABY,-22,sst(132,178,d)),g)}
  const q=hypot(x-KPIT[0],z-KPIT[1]);h=lerp(h,-66+wob(x,z),sst(22,13,q));
  if(z>-172)h=lerp(h,out,sst(-172,-165,z));return h;
}
const AN=160,AGS=2.5,AGX=-160,AGZ=-545,HGA=new Float32Array((AN+1)**2);
for(let j=0;j<=AN;j++)for(let i=0;i<=AN;i++)HGA[j*(AN+1)+i]=rawA(AGX+i*AGS,AGZ+j*AGS);
function HA(x,z){const u=clamp((x-AGX)/AGS,0,AN-.001),v=clamp((z-AGZ)/AGS,0,AN-.001),i=u|0,j=v|0,f=u-i,g=v-j,k=j*(AN+1)+i,A=HGA[k],B=HGA[k+1],C=HGA[k+AN+1],E=HGA[k+AN+2];return f+g<1?A+(B-A)*f+(C-A)*g:E+(C-E)*(1-f)+(B-E)*(1-g)}
// Luftkuppel über der Akropolis und Wasserstand: im Trockenen liegt er tief unter dem Boden
const dry=(x,y,z)=>{if(inU(x,y,z)||inS(x,y,z))return true;if(y>-14||y<ACR-3)return false;const r=((x-AX)**2+(z-AZ)**2)/(DMR*DMR);return r<1&&r+((y-ACR)/DMH)**2*(y>ACR?1:0)<1},WL=(x,y,z)=>inN(x,y,z)?nWas(x,z):dry(x,y,z)?-999:0;
// Feste Körper: gedrehte Quader (0), Zylinder (1), Rampen (2), abgelegt in einem 10-m-Raster
const ASOL=[],AGR=new Map(),gKey=(i,j)=>i*4096+j,NOS=[];
function addS(o){const R=o.t===1?o.r:hypot(o.hx,o.hz);ASOL.push(o);for(let i=floor((o.x-R-1.4)/10);i<=floor((o.x+R+1.4)/10);i++)for(let j=floor((o.z-R-1.4)/10);j<=floor((o.z+R+1.4)/10);j++){const k=gKey(i,j);let l=AGR.get(k);if(!l)AGR.set(k,l=[]);l.push(o)}return o}
const aNear=(x,z)=>AGR.get(gKey(floor(x/10),floor(z/10)))||NOS;
const sTop=(o,lz)=>o.t===2?lerp(o.ya,o.yb,clamp((lz+o.hz)/(2*o.hz),0,1)):o.y1;
function aFloor(x,z,y){let g=-999;for(const o of aNear(x,z)){if(o.off)continue;const dx=x-o.x,dz=z-o.z;if(o.t===1){if(dx*dx+dz*dz>o.r*o.r)continue;if(o.y1>g&&o.y1<=y+.75)g=o.y1;continue}const lx=dx*o.c-dz*o.s,lz=dx*o.s+dz*o.c;if(abs(lx)>o.hx||abs(lz)>o.hz)continue;const t=sTop(o,lz);if(t>g&&t<=y+.75)g=t}return g}
function aSlope(x,z,y,g){for(const o of aNear(x,z))if(o.t===2){const dx=x-o.x,dz=z-o.z,lx=dx*o.c-dz*o.s,lz=dx*o.s+dz*o.c;if(abs(lx)<=o.hx&&abs(lz)<=o.hz&&abs(sTop(o,lz)-g)<.03){const k=(o.yb-o.ya)/(2*o.hz);return[o.s*k,o.c*k]}}return[0,0]}
// Kugel gegen Körper. walk: nur seitlich schieben, niedrige Stufen übergehen
function aCollide(o,r,walk){
  let hit=null;for(const b of aNear(o.x,o.z)){if(b.off)continue;const cy=o.y+.55;if(cy-r>b.y1||cy+r<b.y0)continue;const dx=o.x-b.x,dz=o.z-b.z;let nx,ny=0,nz,p;
    if(b.t===1){const d=hypot(dx,dz)||.001;if(d>=b.r+r||walk&&b.y1<=o.y+.6)continue;const ty=cy>b.y1?cy-b.y1:cy<b.y0?cy-b.y0:0,e=max(0,d-b.r);if(!walk&&e*e+ty*ty>=r*r)continue;
      if(!walk&&ty&&(d<b.r||abs(ty)>e)){nx=nz=0;ny=sign(ty);p=r-abs(ty)}else{nx=dx/d;nz=dz/d;p=b.r+r-d}}
    else{const lx=dx*b.c-dz*b.s,lz=dx*b.s+dz*b.c;if(abs(lx)>=b.hx+r||abs(lz)>=b.hz+r)continue;const top=sTop(b,lz);if(walk&&top<=o.y+.75||cy-r>top)continue;
      const ex=max(0,abs(lx)-b.hx),ez=max(0,abs(lz)-b.hz),ty=cy>top?cy-top:cy<b.y0?cy-b.y0:0;let ax=0,az=0;
      if(!ex&&!ez){const px=b.hx-abs(lx),pz=b.hz-abs(lz);if(!walk&&ty){ny=sign(ty);p=r-abs(ty);if(p<=0)continue}else{const pt=walk?99:min(top-cy+r,99),pb=walk?99:cy-b.y0+r;if(pt<px+r&&pt<pz+r&&pt<pb){ny=1;p=pt}else if(pb<px+r&&pb<pz+r){ny=-1;p=pb}else if(px<pz){ax=sign(lx);p=px+r}else{az=sign(lz);p=pz+r}}}
      else{const d=hypot(ex,walk?0:ty,ez);if(d>=r)continue;ax=ex*sign(lx)/d;az=ez*sign(lz)/d;if(!walk)ny=ty/d;p=r-d}
      nx=ax*b.c+az*b.s;nz=-ax*b.s+az*b.c}
    o.x+=nx*p;o.y+=ny*p;o.z+=nz*p;const v=o.vx*nx+(walk?0:o.vy*ny)+o.vz*nz;if(v<0){o.vx-=nx*v;o.vz-=nz*v;if(!walk)o.vy-=ny*v}hit=b}
  return hit;
}
// Wandwache nach jeder Bewegung: in kleinen Schritten vom alten zum neuen Ort, damit niemand durch dünne Wände rutscht
function wandWache(o,x,y,z,dt){const m=o.mode;if(m>4||m===3||o.ab||!solidZ(o))return;const dx=o.x-x,dz=o.z-z,d=hypot(dx,dz);if(d<1e-4||d>4)return;
  if(m===1||m===2){const v=hypot(o.vx,o.vz),q={x,y,z,vx:o.vx,vy:0,vz:o.vz},n=Math.ceil(d/.16);let h=null;for(let i=1;i<=n;i++){q.x+=(h?q.vx*dt:dx)/n;q.z+=(h?q.vz*dt:dz)/n;q.y=lerp(y,o.y,i/n);h=aCollide(q,.42,1)||h}
    if(h){o.x=q.x;o.z=q.z;const w=v-hypot(q.vx,q.vz),k=m===2?.45:.2;o.vx=q.vx+(q.vx-o.vx)*k;o.vz=q.vz+(q.vz-o.vz)*k;if(w>3.5){shake=max(shake,min(.3,w*.02));SFX.dumpf();puff(o.x,o.y+.5,o.z,8,2,2)}}}
  if(!aIn(x,y+.55,z,0)){const ex=o.x-x,ey=o.y-y,ez=o.z-z,n=Math.ceil(hypot(ex,ez)/.08);for(let i=1;i<=n;i++)if(aIn(x+ex*i/n,y+ey*i/n+.55,z+ez*i/n,0)){o.x=x+ex*(i-1)/n;o.z=z+ez*(i-1)/n;o.vx*=-.25;o.vz*=-.25;break}}
}
const aIn=(x,y,z,m)=>{for(const b of aNear(x,z)){if(b.off||b.th||y>b.y1+m||y<b.y0-m)continue;const dx=x-b.x,dz=z-b.z;if(b.t===1){if(dx*dx+dz*dz<(b.r+m)**2)return b;continue}const lx=dx*b.c-dz*b.s,lz=dx*b.s+dz*b.c;if(abs(lx)<b.hx+m&&abs(lz)<b.hz+m&&y<sTop(b,lz)+m)return b}return null};
const aLos=(a,b)=>{const d=hypot(b.x-a.x,b.y-a.y,b.z-a.z),n=max(1,Math.ceil(d/.7));for(let i=1;i<n;i++)if(aIn(lerp(a.x,b.x,i/n),lerp(a.y,b.y,i/n)+1,lerp(a.z,b.z,i/n),0))return false;return true};
function aCam(a,p){const un=inU(a.x,a.y,a.z),sn=inS(a.x,a.y,a.z);if(!un&&!sn&&!inV(a.x,a.y,a.z)&&!inA(a.x,a.z)&&!fernW(a.x)&&!inG(a.x,a.z)&&!inL(a.x,a.z))return;const n=18,wi=min(1,P.gr||1);for(let i=1;i<=n;i++){const k=i/n,x=lerp(a.x,p.x,k),y=lerp(a.y,p.y,k),z=lerp(a.z,p.z,k);if(aIn(x,y,z,.28*wi)||y<(un?UY:sn?sBod(x,z):H(x,z))+.3*wi||sn&&y>sDek(x,z)-.35){const q=max(sn?.02:.16,k-(sn?.1:.08));p.set(lerp(a.x,p.x,q),lerp(a.y,p.y,q)+(sn?0:(1-q)*.45*wi),lerp(a.z,p.z,q));return}}}
// Weltgrenze: Heimatmeer, Strasse zum Krater, Krater
const inWorld=(x,z)=>fernW(x)?!!fernO(x)&&!weltGrenze({x,z}):inLW(x,z)||x>167&&x<563&&z>-178&&z<218||x>100&&x<200&&abs(z)<62||hypot(x,z)<153||atR(x,z)<179||abs(x-32)<34&&z<-110&&z>-215;
function bound(o){if(fernW(o.x)){o.okx=undefined;return weltGrenze(o)}if(inV(o.x,o.y,o.z)||inN(o.x,o.y,o.z)||o.mode>53&&o.mode!==70){o.okx=undefined;return false}if(o.y>14&&o.mode===4){o.okx=undefined;return false}if(inL(o.x,o.z)&&!inWorld(o.x,o.z)){if(o.mode===26||o.mode===27)return false;if(o.x<-165&&o.z>500&&o.z<900){if(o.okx!==undefined&&hypot(o.okx-o.x,o.okz-o.z)<9){o.x=o.okx;o.z=o.okz}else{o.x=clamp(o.x,-547,-206);o.z=clamp(o.z,530,867)}return true}if(o.x>184&&o.z>500&&o.z<900){if(o.okx!==undefined&&hypot(o.okx-o.x,o.okz-o.z)<5){o.x=o.okx;o.z=o.okz}else{const k=145/gRad(o.x,o.z);o.x=GRX+(o.x-GRX)*k;o.z=GRZ+(o.z-GRZ)*k}return true}if(o.x>150&&o.okx>165){o.z=219;return true}{const X_=XR(o.z)-.5;o.x=clamp(o.x,-X_,X_)};o.z=min(o.z,LZE-.5);return true}if(o.x>165&&o.z>-181&&!inWorld(o.x,o.z)){o.x=clamp(o.x,167.5,562.5);o.z=clamp(o.z,-177.5,217.5);return true}if(inWorld(o.x,o.z)){o.okx=o.x;o.okz=o.z;return false}const A=atR(o.x,o.z)<hypot(o.x,o.z),cx=A?AX:0,cz=A?AZ:0,R=A?178.5:152.5,d=hypot(o.x-cx,o.z-cz);let x=cx+(o.x-cx)*R/d,z=cz+(o.z-cz)*R/d;if(hypot(x-o.x,z-o.z)>3&&o.okx!==undefined){x=o.okx;z=o.okz}o.x=x;o.z=z;return true}
