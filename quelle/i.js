// ═════════ Landeinwärts: Kuhweid und Klapswil. Lage, Gelände, Stadtplan (reine Daten, bei allen gleich) ═════════
// Das Gelände schliesst bei z=LZW an das Strandgitter an. Stadt: x ±180, z 500 bis 812, Strassenniveau LY.
const LZW=340,LNW=216,LY=12,LXW=184,inLand=(x,z)=>z>LZW,XR=z=>lerp(LXR,LXW,sst(342,378,z));
const LRD=[[72,326],[72,362],[62,388],[36,412],[12,440],[0,470],[0,502]];   // Landstrasse
const segD=(x,z,a,b,c,d)=>{const dx=c-a,dz=d-b,t=clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1),0,1);return hypot(x-a-dx*t,z-b-dz*t)};
const lrX=z=>{let i=1;while(i<LRD.length-1&&LRD[i][1]<z)i++;return lerp(LRD[i-1][0],LRD[i][0],clamp((z-LRD[i-1][1])/(LRD[i][1]-LRD[i-1][1]),0,1))};
const lrD=(x,z)=>{let m=99;for(let i=1;i<LRD.length;i++)m=min(m,segD(x,z,...LRD[i-1],...LRD[i]));return m};
// Strassen: x0,z0,x1,z1,halbe Breite. Ring = Tramlinie
const RGX=68,RG0=504,RG1=808,STRS=[[0,500,0,812,4],[-RGX,RG0,RGX,RG0,4.5],[RGX,RG0,RGX,RG1,4.5],[-RGX,RG1,RGX,RG1,4.5],[-RGX,RG0,-RGX,RG1,4.5],[-64,636,64,636,4],[-20,566,20,566,16],[6,522.500,62,522.500,3],[-6,522.500,-62,522.500,3],[9,603.500,62,603.500,3.500],[-9,603.500,-62,603.500,3.500],[72,562,160,562,8],[70,700,168,700,4.500],[-70,562,-150,562,3.500],[72,741,150,741,3],[-172,727,-72,727,3],[-130,690,-130,765,4],[14,735,4,735,6],[-14,735,-4,735,6],[-262,727,-172,727,3.5]];
const aufStr=(x,z)=>z>LZW?z<505?lrD(x,z)<4.3:STRS.some(s=>abs(x-clamp(x,min(s[0],s[2]),max(s[0],s[2])))<=(s[0]===s[2]?s[4]:0)&&abs(z-clamp(z,min(s[1],s[3]),max(s[1],s[3])))<=(s[1]===s[3]?s[4]:0)):false;
// Stadtteile: Name, Mittelpunkt, Bereich
const BEZ=[['Kuhweid',0,420,-184,341,184,498],['Altstadt',0,565,-64,498,64,632],['Bahnhofquartier',118,562,64,498,184,640],['Sonnenhalde',-120,562,-184,498,-64,640],['Käseviertel',120,715,64,640,184,830],['Blockhausen',0,730,-64,632,64,830],['Chilbiplatz',-125,725,-184,640,-64,830],['Klapsalp',0,1000,-184,896,184,1300]],bezI=(x,z)=>BEZ.findIndex(b=>x>=b[3]&&z>=b[4]&&x<b[5]&&z<b[6]);
// Häuser: x, z, Drehung (Viertel; 0 = Tür nach +z), Breite, Tiefe, Stockwerke, Art, Name
const HAUS=[
 [-70,428,1,15,12,1,'hof','Hof Muhmentaler'],[-72,462,1,20,13,1,'stall','Stall'],
 [-12.500,515,1,10,11,2,'baeck','Bäckerei Gipfeli'],[12.500,515,3,10,11,2,'coiff','Salon Haarscharf'],[-12.500,535,1,12,11,1,'mode','Frack & Co.'],[12.500,535,3,12,11,1,'polizei','Polizeiposten'],
 [-27,562,1,15,11,1,'beiz','Zum nassen Frack'],[27,562,3,15,11,1,'museum','Ortsmuseum'],[-18,591,2,17,13,2,'rathaus','Rathaus'],[18,591,2,17,13,1,'schule','Schule'],
 [-31,512,0,12,9,2,'wohn'],[-49,512,0,12,9,1,'wohn'],[-31,533,2,12,9,1,'wohn'],[-49,533,2,12,9,2,'wohn'],[31,512,0,12,9,1,'wohn'],[49,512,0,12,9,2,'wohn'],[31,533,2,12,9,2,'wohn'],[49,533,2,12,9,1,'wohn'],
 [-38,591,0,12,9,1,'wohn'],[-54,591,0,12,9,2,'wohn'],[38,591,0,12,9,2,'wohn'],[54,591,0,12,9,1,'wohn'],[-22,616,2,13,9,1,'wohn'],[-42,616,2,12,9,2,'wohn'],[22,616,2,13,9,2,'wohn'],[42,616,2,12,9,1,'wohn'],
 [110,543,0,26,11,1,'bahnhof','Bahnhof Klapswil'],[90,583,2,13,11,1,'post','Post'],[115,583,2,13,10,2,'wohn'],[141,584,2,18,12,2,'hotel','Hotel Bahnhöfli'],
 [-100,541,0,17,12,2,'villa','Villa Zwicky'],[-135,541,0,17,12,2,'villa'],[-100,586,2,17,12,2,'villa'],[-135,586,2,17,12,2,'villa'],[-163,562,1,15,12,2,'villa'],
 [120,674,0,24,15,1,'kaese','Käserei Rundlauf'],[150,675,0,14,11,2,'wohn'],[98,721,2,14,11,1,'fondue','Fonduestube'],[132,721,2,16,11,1,'lager','Käselager'],[92,755,2,12,9,2,'wohn'],[110,755,2,12,9,1,'wohn'],[128,755,2,12,9,2,'wohn'],
 [-31,664,1,20,15,1,'markt','Klapsi-Markt'],[31,664,3,20,16,1,'kino','Kino Rex'],[25,735,3,24,19,7,'turm','Klapstower'],[-25,735,1,24,16,5,'block','Block B'],[34,779,3,14,11,1,'salon','Waschsalon'],
 [-120,1001,2,11,9,1,'alp','Hütte'],[-34,936,0,16,11,1,'alp','Alpbeizli zum Klaps'],[-72,962,1,12,10,1,'alp','Käsekeller']                     // Klapsalp, Höhe siehe alpr.js
].map(([x,z,q,w,d,st,k,n],i)=>({i,x,z,w:[0,PI/2,PI,-PI/2][q],q,b:w,t:d,st,k,n:n||'',X:q%2?d/2:w/2,Z:q%2?w/2:d/2,c:cos([0,PI/2,PI,-PI/2][q]),s:sin([0,PI/2,PI,-PI/2][q])}));
const hsW=(h,x,z)=>[h.x+x*h.c+z*h.s,h.z-x*h.s+z*h.c],hsL=(h,x,z)=>[(x-h.x)*h.c-(z-h.z)*h.s,(x-h.x)*h.s+(z-h.z)*h.c];
// Zufahrt zur Grube: durch die Lücke neben dem Käseregal den Hang hinauf
const grSZ=x=>x<176?687:x<206?lerp(687,694,(x-176)/30):lerp(694,700,clamp((x-206)/46,0,1)),grSY=x=>lerp(27,39,clamp((x-170)/76,0,1));
const landR=(x,z)=>{ // ohne Hausplätze
 const st=sst(486,502,z),ax=abs(x),rd=lrD(x,z),ro=z<505?sst(5,17,rd):1;
 let h=10.200+1.800*sst(380,480,z);h+=(1-st)*ro*(2.600*sin(x*.041+1)*cos(z*.047)+1.400*sin(x*.09-z*.071)+3*sst(90,150,ax));
 h+=9*sst(78,112,-x)*sst(500,520,z)*sst(640,618,z);                                             // Sonnenhalde
 h+=15*sst(84,158,x)*sst(645,662,z)*sst(800,770,z);                                             // Käsegasse am Hang
 const rim=max(sst(166,204,ax+4*sin(z*.05)),sst(815,848,z));h+=rim*(24+7*sin(x*.07+z*.05)+4*sin(z*.13-x*.03));
 h=lerp(h,-22,sst(214,238,ax));if(x>150&&z>670&&z<715)h=lerp(h,grSY(x),sst(8,4.500,abs(z-grSZ(x)))*sst(156,166,x)*sst(262,252,x));
 if(x<-155&&x>-250&&z>714&&z<740)h=lerp(h,12,sst(11,6,abs(z-727))*sst(-160,-172,x));                      // Einschnitt zum Flughafen
 return h};
for(const h of HAUS)h.y=landR(h.x,h.z);
function rawW(x,z){let h=landR(x,z);if(z>400)for(const q of HAUS){const d=hypot(max(0,abs(x-q.x)-q.X),max(0,abs(z-q.z)-q.Z));if(d<7)h=lerp(h,q.y,sst(7,2.600,d))}return z<376?lerp(rawL(x,z),h,sst(LZW,376,z)):h}
const HWG=new Float32Array((LNX+1)*(LNW+1));for(let j=0;j<=LNW;j++)for(let i=0;i<=LNX;i++)HWG[j*(LNX+1)+i]=rawW(LX0+i*LGS,LZW+j*LGS);
function HW(x,z){const u=clamp((x-LX0)/LGS,0,LNX-.001),v=clamp((z-LZW)/LGS,0,LNW-.001),i=u|0,j=v|0,f=u-i,g=v-j,k=j*(LNX+1)+i,A=HWG[k],B=HWG[k+1],C=HWG[k+LNX+1],E=HWG[k+LNX+2];return f+g<1?A+(B-A)*f+(C-A)*g:E+(C-E)*(1-f)+(B-E)*(1-g)}
// ── Tram: Rundkurs mit sechs Haltestellen, läuft nach der Gemeinschaftsuhr ──
const RGW=RGX*2,RGH=RG1-RG0,RGL=2*(RGW+RGH),rgP=s=>{s=((s%RGL)+RGL)%RGL;return s<RGW?[-RGX+s,RG0]:s<RGW+RGH?[RGX,RG0+s-RGW]:s<2*RGW+RGH?[RGX-(s-RGW-RGH),RG1]:[-RGX,RG1-(s-2*RGW-RGH)]};
const HST=[['Stadttor',RGW/2+24],['Bahnhof',RGW+75],['Käsegasse',RGW+176],['Blockhausen',RGW*1.500+RGH],['Chilbiplatz',2*RGW+RGH+101],['Sonnenhalde',2*RGW+RGH+230]],TRV=9.500,TRH=6,TRT=HST.map((h,i)=>{const n=HST[(i+1)%6][1]+(i===5?RGL:0);return{a:h[1],d:n-h[1],t:(n-h[1])/TRV+2}}),TRU=TRT.reduce((s,q)=>s+q.t+TRH,0);
function tramAt(i,t){let u=((t+i*TRU/2)%TRU+TRU)%TRU,n=0;while(u>TRT[n].t+TRH){u-=TRT[n].t+TRH;n++}const q=TRT[n],h=u<TRH,k=h?0:(u-TRH)/q.t,e=.12,f=k<e?k*k/(2*e):k>1-e?1-e-(1-k)*(1-k)/(2*e):k-e/2,s=q.a+q.d*f/(1-e),a=rgP(s+3),b=rgP(s-3);return{x:(a[0]+b[0])/2,z:(a[1]+b[1])/2,yaw:atan2(a[0]-b[0],a[1]-b[1]),h,n:h?n:(n+1)%6,v:h?0:TRV*min(1,k/e,(1-k)/e)}}
