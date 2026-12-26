// ═════════ Nasser Stollen und Knusperhöhle: Grundriss, Boden, Decke, Wasserstand (reine Daten) ═════════
// Zweiter Raum auf der Höhe des oberen Stollens, daneben im Süden. Lokale Koordinaten um [NXn,NZn]
const NXn=370,NZn=822,NHW=80,NHD=50,inN=(x,y,z)=>y<-40&&y>-75&&abs(x-NXn)<NHW&&abs(z-NZn)<NHD,inS=(x,y,z)=>inO(x,y,z)||inN(x,y,z);
// Räume [x,z,Radius,Boden,Decke], Gänge [Breite,Höhe,[x,z,Boden]…]
const NRM=[[-62,-6,9,6.200,14],[-32,-33,9,6.200,14],[-6,-2,13,0,12.500],[-38,28,7.500,-1.600,10],[-62,32,6,4.900,11.500],[16,32,6,1,9],[16,-34,7,5,11.500],[54,0,22,0,15],[-12,38,6,0,7]],
 NGN=[[3.200,5.800,[-62,-6,6.200],[-46,-5,6.200],[-18,-2,0]],[3.200,5.800,[-62,-6,6.200],[-50,-25,6.200],[-32,-33,6.200]],[3,2.700,[-10,6,0],[-22,16,-1.800],[-38,28,-1.600]],[3,9,[-38,28,-1.600],[-54,31.500,-1.600]],[3,2.800,[2,6,0],[9,16,-2.200],[14,27,1],[16,32,1]],[3,8.500,[0,-10,0],[10,-22,0],[13,-26,0]],[3.200,6,[6,-2,0],[36,0,0]]];
const NSW=NHW*2,NSH=NHD*2,NDF=new Float32Array((NSW+1)*(NSH+1)),NFR=new Float32Array(NDF.length),NFH=new Float32Array(NDF.length),NDH=new Float32Array(NDF.length);
for(let j=0;j<=NSH;j++)for(let i=0;i<=NSW;i++){const x=i-NHW,z=j-NHD;let d=-99,W=0,h=0,c=0;const nimm=(e,f,g)=>{if(e>d)d=e;const w=exp(2.500*max(-12,e));W+=w;h+=w*f;c+=w*g};
 for(const[a,b,r,f,g]of NRM)nimm(r-hypot(x-a,z-b),f,g);
 for(const[b,o,...p]of NGN)for(let k=1;k<p.length;k++){const[p0,q0,h0]=p[k-1],[p1,q1,h1]=p[k],u=p1-p0,v=q1-q0,t=clamp(((x-p0)*u+(z-q0)*v)/(u*u+v*v),0,1),f=lerp(h0,h1,t);nimm(b-hypot(x-p0-u*t,z-q0-v*t),f,f+o)}
 h/=W;c/=W;d+=.4*sin(x*.8+z*.35)*sin(z*.75-x*.25);d=min(d,NHW-1.500-abs(x),NHD-1.500-abs(z));
 h-=1.900*sst(8,5,hypot(x-60,z-13)); // Bratölsee
 const n=j*(NSW+1)+i,m=h+(c-h)*.55;NDF[n]=d;NFR[n]=SY+lerp(h,m,sst(.9,-.7,d))+(d>1?.1*sin(x*1.300)*sin(z*1.100):0);NFH[n]=SY+h+10*sst(.7,-.5,d);NDH[n]=SY+m+(c-m)*sst(-.7,2.400,d)+(d>0?.3*sin(x*.8+2)*sin(z*.9)*min(1,d):0)}
const nGit=(A,x,z)=>{const u=clamp(x-NXn+NHW,0,NSW-.001),v=clamp(z-NZn+NHD,0,NSH-.001),i=u|0,j=v|0,f=u-i,g=v-j,k=j*(NSW+1)+i,a=A[k],b=A[k+1],c=A[k+NSW+1],e=A[k+NSW+2];return f+g<1?a+(b-a)*f+(c-a)*g:e+(c-e)*(1-f)+(b-e)*(1-g)};
const imNn=z=>z>767,sBod=(x,z)=>imNn(z)?nGit(NFH,x,z):sBodO(x,z),sDek=(x,z)=>imNn(z)?nGit(NDH,x,z):sDekO(x,z),sFrei=(x,z)=>imNn(z)?nGit(NDF,x,z):sFreiO(x,z);
// ── Wasserstand: drei Stufen, für alle gleich. Bewegt sich ab t mit .45 m/s von v zur Stufe z ──
const NLV=[-.700,2.200,5.500],NW={z:1,t:0,v:2.200},nWh=()=>{const d=max(0,ck()-NW.t)*.45;return NW.v+clamp(NLV[NW.z]-NW.v,-d,d)};
const NTX=22,nass=(x,z)=>x-NXn<NTX&&hypot(x-NXn+12,z-NZn-38)>9.500,nWas=(x,z)=>nass(x,z)?SY+nWh():-999;
