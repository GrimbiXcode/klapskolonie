// ═════════ Strand «Bad Klaps»: Lage und Gelände (reine Daten, bei allen gleich) ═════════
// Erste Stufe der grossen Landmasse im Süden. +z führt landeinwärts; ab z=340 übernimmt i.js (Kuhweid, Klapswil).
const LX0=-240,LZ0=165,LGS=2.5,LNX=192,LNZ=70,LXR=146,LZE=1262,inL=(x,z)=>x<=WELTX&&(z>220||z>165&&x<=165),nahL=(m=0)=>P.z>165-m;
const zU=x=>230+5*sin(x*.023+.6)+3*sin(x*.061+2);                     // Uferlinie
const PRZ=282,PRB=6,PRY=2.7,STR=72;                                   // Promenade: Mitte, halbe Breite, Höhe; Strasse ins Landesinnere bei x=STR
function rawL(x,z){
  const d=z-zU(x),ax=abs(x);let h=d<0?(d>-34?d*.085:-2.89+(d+34)*.42):2.6*(1-exp(-d/12));
  h+=wob(x*1.7,z*1.7)*(d<0?.10*sst(4,20,-d):.16*sst(6,14,d));
  h=lerp(h,PRY-.06,sst(268,274,z));                                    // Promenade und Häuserzeile
  const n=.5+.5*sin(x*.071+1.3*sin(z*.05))*cos(z*.09+x*.021),ro=sst(8,17,abs(x-STR));
  h+=ro*sst(305,322,z)*(2.6+4.4*n);h+=ro*sst(326,350,z)*(9+5*sin(x*.031+2)+2*n);h+=sst(334,352,z)*(1-ro)*7;
  const f=sst(141,162,ax+3*sin(z*.17))*sst(x>0?224:212,x>0?242:234,z);  // felsige Kaps an beiden Enden
  if(f>0)h=lerp(h,9+5*sin(x*.19+z*.13)+3.5*sin(z*.31-x*.11)+4*n,f);
  h=lerp(h,-22,sst(196,236,ax));return lerp(h,-22,sst(180,165,z));
}
const HLG=new Float32Array((LNX+1)*(LNZ+1));for(let j=0;j<=LNZ;j++)for(let i=0;i<=LNX;i++)HLG[j*(LNX+1)+i]=rawL(LX0+i*LGS,LZ0+j*LGS);
function HS(x,z){if(inGr(x,z))return HGr(x,z);if(inFl(x,z))return HFl(x,z);if(z>ALZ)return HAl(x,z);if(z>LZW)return HW(x,z);const u=clamp((x-LX0)/LGS,0,LNX-.001),v=clamp((z-LZ0)/LGS,0,LNZ-.001),i=u|0,j=v|0,f=u-i,g=v-j,k=j*(LNX+1)+i,A=HLG[k],B=HLG[k+1],C=HLG[k+LNX+1],E=HLG[k+LNX+2];return f+g<1?A+(B-A)*f+(C-A)*g:E+(C-E)*(1-f)+(B-E)*(1-g)}
const glS=(x,z,y)=>inGr(x,z)?max(HGr(x,z),aFloor(x,z,y),gFl(x,z,y)):max(HS(x,z),aFloor(x,z,y)),gradS=(x,z,y)=>{const f=aFloor(x,z,y);if(inGr(x,z)&&gFl(x,z,y)>max(f,HGr(x,z))+.05)return[0,0];return f>HS(x,z)+.03?aSlope(x,z,y,f):grad(x,z)};
// Weltrand am Strand: Meerenge zur Heimat, Kaps, Strassensperre
const inLW=(x,z)=>z>165&&abs(x)<XR(z)&&z<LZE||abs(x)<110&&z>60&&z<=165||z>520&&(inGrW(x,z)||inFlW(x,z));
// Orte
const PASQ=[-127,257],VBX=-62,VBZ=255,STEG=[-98,206],TURM=[0,245],GELA=[-24,297],ROLB=[-72,297],SURF=[98,264],FUND=[118,296],FLOS=[16,203],KIND=[58,243],FEUER=[-112,262],FLAM=[[-6,70],[-34,226]];
const VERB=[[-40,267],[13,240],[86,270]];                             // Tafeln «Pinguine verboten»
// ── Wellen: laufen bei allen gleich, Gemeinschaftsuhr t ──
const WVT=8.6,WVC=3.5,WVZ=187,WVD=13.2,wRnd=n=>{const v=sin(n*127.1+3.7)*43758.5453;return v-floor(v)};
const wvE=a=>sst(0,3.4,a)*sst(WVD,WVD-2.4,a),wvX=x=>.3+.7*sst(22,48,x)*sst(146,130,x),wvH=(n,x,a)=>wvE(a)*wvX(x)*(1.35+.85*wRnd(n))*(.82+.18*sin(x*.07+n*2.1)),wvB=n=>62+wRnd(n+.5)*50,wvF=s=>s>0?exp(-((s/1.45)**2)):exp(-((s/4.4)**2));
const wvBr=a=>max(0,(a-4.2)*4.6);                                     // halbe Breite des gebrochenen Teils
function wvAt(x,z,t){let b=null;const n0=floor(t/WVT);for(let n=n0;n>n0-2;n--){const a=t-n*WVT;if(a>WVD)continue;const s=z-WVZ-a*WVC;if(s<-11||s>5)continue;const H_=wvH(n,x,a),y=H_*wvF(s);if(!b||y>b.y)b={y,s,n,a,h:H_,d:abs(x-wvB(n))-wvBr(a)}}return b}
