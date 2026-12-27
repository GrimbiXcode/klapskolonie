// ═════════ Restaurant «Zum letzten Aufruf» im Flughafen: Das Essen fliegt selber an den Tisch ═════════
// Oberes Stockwerk, Südende (örtlich z 47 bis 65). Oberkellner Otto Anflug war Fluglotse und winkt die Teller mit zwei Suppenkellen ein, Köchin Vreni Lauwarm lässt sie starten.
// Regelmässiges (Teller der Gäste, Essensschlacht) kommt aus der gemeinsamen Uhr, Bestellungen, Klapse und Knödelwürfe gehen als Ereignis an alle.
Object.assign(LBT,{rlabest:'Mit Otto Anflug reden',rlaess:'Essen',rlakost:'Aus dem Topf naschen'});
const RLAY=FLY+FU,rlaW=(x,z)=>[FTMX+x,FTZ+z],RLATI=[[-9,51.8],[-9,57.2],[-9,62.4],[-2.8,55.6],[-2.8,61.6],[3,58]],RLAPA=[7.2,56.5],RLASC=[3.300,63],RLATO=[[10.9,53.4],[10.9,55.4],[10.9,59.6]];
const inRla=(o=P)=>inFl(o.x,o.z)&&o.y>RLAY-.6&&o.y<RLAY+5&&abs(o.x-FTMX)<12.2&&o.z>FTZ+47&&o.z<FTZ+65.3;
// Speisekarte: Name, Preis, Nährwert, Spruch beim Essen
const RLAK=[{n:'Rösti Economy',p:3,e:45,t:'So gross wie ein Passfoto. Mit Beinfreiheit.'},{n:'Bohnen mit Nachbrenner',p:4,e:40,t:'Bitte anschnallen. Es dauert noch einen Moment.'},{n:'Kindermenü',p:3,e:35,t:'Jetzt passt die Portion zu dir.'},{n:'Suppe von gestern',p:1,e:30,t:''}];
const RLASU=[['Darin schwamm ein Fisch. Er kommt mit.',()=>{S.fi=min(capFi(),(S.fi|0)+1)}],['Darin lag Trinkgeld. 4 Stäbli.',()=>geld(4)],['Darin lag die Schraube aus dem Hangar.',()=>gain(12)],['Schmeckt nach vorgestern.',()=>{}],['Darin lag eine Bordkarte nach Zürich. Ungültig.',()=>gain(6)]];

// ───────── Raum ─────────
kRnd=0;bau(()=>{const W='#fff6ea',N='#1d2a52',R='#b8322f',H_='#a9733f',G='#8f99b3',Y='#ffc22e',S_='#c7cedd',o=FU;kFrame(FTMX,FLY,FTZ,0);
 // Vorderwand: breiter Eingang, zwei offene Fenster zum Hineinschauen
 wnd(0,47,23.600,0,o,3.600,[[-9.500,3,.95,2.700],[-3,5,0,2.900],[3.700,3.400,.95,2.700]],R);kBox(0,o+3.600,47,23.700,.22,.6,Y,0);for(const[x,w]of[[-9.500,3.200],[3.700,3.600]])kBox(x,o+.9,47,w,.1,.6,H_,0);
 for(let i=0;i<9;i++)kBox(-5.200+i*.55,o+2.950,46.640,.55,.1,.7,i%2?W:R,0);
 // Tische mit je zwei Stühlen
 RLATI.forEach(([x,z],i)=>{kCyl(x,o+.03,z,.5,.05,N,14,1,0);kCyl(x,o,z,.1,.7,G,8,1,0);kCyl(x,o+.68,z,.95,.07,W,20,1,1);kP('cyl 20 1',M4(x,o+.660,z,0,0,0,1,.1,1),R);
  for(const s of[-1,1]){const X=x+s*1.500;kBox(X,o+.4,z,.52,.08,.52,N,1);kBox(X+s*.27,o+.48,z,.07,.7,.52,N,0);kBox(X,o,z,.1,.4,.1,G,0);kP('cyl 14 1',M4(x+s*.6,o+.765,z,0,0,0,.24,.03,.24),'#ffffff');kP('cyl 12 1',M4(x+s*.6,o+.785,z,0,0,0,.19,.02,.19),i%2?'#e0812c':'#7aa83a');kP('box',M4(x+s*.6,o+.765,z+.32,0,0,0,.2,.02,.03),S_)}
  // Lampe: ein halbes Triebwerk
  kP('cyl 8 1',M4(x,o+3.580,z,0,0,0,.025,1.700,.025),'#30364d');kP('cyl 16 .7',M4(x,o+3.050,z,0,0,0,.5,.55,.5),W);kP('cyl 16 1',M4(x,o+3.020,z,0,0,0,.44,.05,.44),hdr(2.600,1.900,1))});
 // Durchreiche: Startbahn für Teller, darüber Wärmelampen
 kBox(7.200,o,56.800,.9,1.050,12.600,H_,1);kBox(7.200,o+1.050,56.800,1.100,.08,12.800,S_,1);for(let i=0;i<8;i++)kBox(7.200,o+1.132,51.400+i*1.500,.1,.012,.8,i>2&&i<5?Y:W,0);for(const z of[50.700,62.900])kBox(7.500,o+1.130,z,.12,1.700,.12,N,0);kBox(7.500,o+2.800,56.800,.7,.18,12.500,N,0);for(let i=0;i<5;i++)kP('cyl 12 .5',M4(7.500,o+2.660,52+i*2.400,0,0,0,.3,.24,.3),hdr(3,1.100,.3));
 // Küche: Herd, Töpfe, Abzug, Kühlschrank, Abwasch
 kBox(11,o,56.500,1.300,.95,8.200,S_,1);kBox(11,o+.95,56.500,1.340,.05,8.240,'#30364d',1);RLATO.forEach(([x,z],i)=>{kCyl(x,o+1,z,.42,.5,['#c8202a','#8f99b3','#e0812c'][i],14,1.050,1);kP('cyl 14 1',M4(x,o+1.500,z,0,0,0,.4,.03,.4),['#d8923a','#7aa83a','#8a5a30'][i])});
 for(const z of[52.600,57.500])kP('cyl 12 1',M4(10.900,o+1.040,z,0,0,0,.36,.06,.36),'#1a1d2e');kBox(11.100,o+3.200,56.500,1.500,.7,7.400,G,0);kBox(11.300,o+3.900,56.500,.8,1.300,1.400,S_,0);for(let i=0;i<6;i++){kP('cyl 10 1',M4(10.300,o+2.850,53.600+i*1.100,0,0,PI/2,.26,.05,.26),i%2?'#30364d':'#c98a4a');kBox(10.300,o+3.050,53.600+i*1.100,.04,.4,.04,'#30364d',0)}
 kBox(11,o,62.300,1.500,2.300,1.600,W,1);kBox(10.220,o+1.300,61.800,.06,.7,.08,G,0);kBox(10.600,o,49,1.900,.95,1.200,S_,1);kP('box',M4(10.600,o+.96,49,0,0,0,1.300,.03,.8),'#5fb0d0');for(let i=0;i<9;i++)kP('cyl 14 1',M4(11.300,o+1+i*.07,48.500,sin(i*2)*.05,0,cos(i*3)*.05,.26,.04,.26),'#ffffff');
 // Pult von Otto, Schüssel mit Knödeln, Pflanzen, Koffer als Sitzbank
 kBox(1.300,o,48.700,1.200,1.100,.6,N,1);kP('box',M4(1.300,o+1.140,48.700,-.25,0,0,1.300,.06,.7),H_);kCyl(RLASC[0],o,RLASC[1],.5,.85,W,14,1,1);kP('cyl 16 1.6',M4(RLASC[0],o+.98,RLASC[1],0,0,0,.42,.3,.42),'#1f8fd6');for(let i=0;i<11;i++)kP('sph 8 6',M4(RLASC[0]+cos(i*2.400)*.11*sqrt(i),o+1.300-.014*i,RLASC[1]+sin(i*2.400)*.11*sqrt(i),0,0,0,.17),'#f0e2b8');
 for(const[x,z]of[[-11.300,48],[-11.300,64.300],[5.600,64.200],[5.700,48]]){kCyl(x,o,z,.4,.55,'#c96a3a',12,1.200,1);for(let i=0;i<6;i++)kP('sph 8 6',M4(x+cos(i)*.32,o+1.050+i*.1,z+sin(i*1.900)*.32,0,i,.6,.15,.55,.28),'#2f9a4c')}
 for(let i=0;i<4;i++){kBox(-6.200+i*1.350,o,64.500,1.250,.5,.6,FKOC[i],1);kBox(-6.200+i*1.350,o+.2,64.180,.3,.06,.05,'#30364d',0)}
},HFM,FLk);

// Gemaltes: Boden mit Rollwegen, Speisekarte, Sicherheitskarte, Anzeigetafel
const rlaTaf=(w,h,px,f,leucht=.25)=>{const k=document.createElement('canvas');k.width=px;k.height=round(px*h/w);const x=k.getContext('2d');x.textBaseline='middle';f(x,k.width,k.height);const tx=new T.CanvasTexture(k);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tx,roughness:.85,emissive:'#fff',emissiveMap:tx,emissiveIntensity:leucht}));m.userData={k,x,tx};FLk.add(m);return m},
 rlaT=(x,t,a,b,g,f,al='left',mx)=>{x.font=g+'px "Lilita One",sans-serif';x.fillStyle=f;x.textAlign=al;mx?x.fillText(t,a,b,mx):x.fillText(t,a,b)};
{const m=rlaTaf(23.400,17.700,1536,(x,w,h)=>{const q=w/23.4,X=a=>(a+11.700)*q,Z=b=>(b-47.250)*q,r=rng(41);for(let j=0;j<18;j++)for(let i=0;i<24;i++){const v=r()*12|0;x.fillStyle=(i+j)%2?`rgb(${150+v},${74+v},${52+v})`:`rgb(${196+v},${120+v},${80+v})`;x.fillRect(i*q,j*q,q+1,q+1)}
  x.fillStyle='#c7ccd6';x.fillRect(X(7.700),0,w,h);x.strokeStyle='#aab0bf';x.lineWidth=2;for(let i=0;i<20;i++){x.beginPath();x.moveTo(X(7.700),i*q);x.lineTo(w,i*q);x.stroke()}for(let i=8;i<12;i++){x.beginPath();x.moveTo(X(i),0);x.lineTo(X(i),h);x.stroke()}
  // Rollwege von der Durchreiche zu den Tischen
  const weg=(f,b)=>{x.strokeStyle=f;x.lineWidth=b;for(const[a,z]of RLATI){x.beginPath();x.moveTo(X(6.700),Z(56.500));x.lineTo(X(.3),Z(56.500));x.quadraticCurveTo(X(a+2.500),Z(56.500),X(a+1.400),Z(z));x.lineTo(X(a),Z(z));x.stroke()}};weg('#4b4a55',q*.95);weg('#ffc22e',q*.09);
  for(const[i,[a,z]]of RLATI.entries()){x.fillStyle='#4b4a55';x.beginPath();x.arc(X(a),Z(z),q*1.250,0,TAU);x.fill();x.strokeStyle='#ffc22e';x.lineWidth=q*.09;x.stroke();for(const s of[-1,1]){x.save();x.translate(X(a),Z(z)+s*q*1.750);x.rotate(PI);rlaT(x,''+(i+1),0,0,q*.95,'#fff6ea','center');x.restore()}}
  for(let i=0;i<7;i++){x.fillStyle='#fff6ea';x.fillRect(X(-5.200)+i*q*.72,Z(47.500),q*.4,q*1.200)}});m.rotation.x=-PI/2;m.position.set(FTMX,RLAY+.045,FTZ+56.100);m.receiveShadow=true}
{const m=rlaTaf(3,2.500,640,(x,w,h)=>{x.fillStyle='#22304f';x.fillRect(0,0,w,h);x.strokeStyle='#ffc22e';x.lineWidth=8;x.strokeRect(14,14,w-28,h-28);rlaT(x,'Speisekarte',w/2,64,56,'#ffc22e','center');RLAK.forEach((g,i)=>{rlaT(x,g.n,44,144+i*62,38,'#fff6ea');rlaT(x,g.p+' St.',w-44,144+i*62,38,'#ffc22e','right')});rlaT(x,'Wein',44,392,32,'#9fb0c8');rlaT(x,'abgeflogen',w-44,392,32,'#ff9a6a','right');rlaT(x,'Dessert',44,436,32,'#9fb0c8');rlaT(x,'umgeleitet nach Basel',w-44,436,32,'#ff9a6a','right');rlaT(x,'Das Essen kommt von selbst. Sie auch?',w/2,494,26,'#fff6ea','center',w-70)});m.position.set(FTMX+9,RLAY+1.900,FTZ+46.840);m.rotation.y=PI}
{const m=rlaTaf(4.200,2.100,768,(x,w,h)=>{x.fillStyle='#fff6ea';x.fillRect(0,0,w,h);x.fillStyle='#d8322f';x.fillRect(0,0,w,62);rlaT(x,'Sicherheitshinweise an Ihrem Tisch',w/2,34,38,'#fff','center');
  ['Teller im Anflug','Mund auf','Kopf ein'].forEach((t,i)=>{const a=130+i*254,b=196;x.fillStyle=['#cfe8ff','#ffe9b0','#ffd9d0'][i];x.fillRect(a-112,82,224,232);x.fillStyle='#e8ac84';x.beginPath();x.arc(a-40,b+(i===2?60:0),36,0,TAU);x.fill();x.fillStyle='#1d2433';x.beginPath();x.arc(a-28,b-8+(i===2?60:0),5,0,TAU);x.fill();x.beginPath();x.arc(a-16,b+12+(i===2?60:0),i===1?14:4,0,TAU);x.fill();x.fillStyle='#fff';x.strokeStyle='#1d2433';x.lineWidth=4;x.beginPath();x.ellipse(a+[60,26,-10][i],b-[60,-8,50][i],38,10,-.15,0,TAU);x.fill();x.stroke();x.fillStyle='#d9973a';x.beginPath();x.ellipse(a+[60,26,-10][i],b-[68,0,58][i],22,10,-.15,0,TAU);x.fill();rlaT(x,(i+1)+'. '+t,a,344,28,'#1d2433','center',220)})});m.position.set(FTMX+9.200,RLAY+2.100,FTZ+47.160)}
flSch('ZUM LETZTEN AUFRUF',7,.9,FTMX-3,RLAY+4.350,FTZ+46.900,PI,'#1d2a52','#ffc22e',.78);flSch('ZUM LETZTEN AUFRUF',7,.9,FTMX-3,RLAY+4.350,FTZ+47.060,0,'#1d2a52','#ffc22e',.78);
flSch('Wir servieren, bis es landet.',2.200,.34,FTMX+.750,RLAY+1.900,FTZ+46.840,PI,'#fff6ea','#1d2433',.55);flSch('Heute: auch',1.700,.4,FTMX-6.750,RLAY+1.900,FTZ+46.840,PI,'#ffc22e','#1d2433',.62);flSch('Knödel. Nicht klapsen.',1.700,.3,FTMX+RLASC[0],RLAY+.5,FTZ+RLASC[1]-.530,PI,'#fff6ea','#1d2433',.62);flSch('KÜCHE: Vorsicht, abfliegende Speisen',4.600,.42,FTMX+7.120,RLAY+3.150,FTZ+61,-PI/2,'#d8322f','#fff',.62);flSch('↑ Essen: immer dem Scheppern nach',5,.6,FTMX+5,RLAY+3.700,FTZ+14,PI,'#ffc22e','#1d2433',.55);
const RLAN=rlaTaf(6.400,2.300,1024,()=>{},.6);RLAN.position.set(FTMX+7.130,RLAY+4.100,FTZ+55.300);RLAN.rotation.y=-PI/2;

// ───────── Leute ─────────
const rlaKEL=merge([[LIMB([[0,0,0],[0,-.38,.06],[0,-.5,.03]],[.025,.022,.022],6),'#c7cedd'],[new T.SphereGeometry(.15,14,8,0,TAU,PI/2,PI/2),'#e8edf5',M4(0,-.5,.14)],[cyl(.15,.15,.02,14),hdr(2.600,.8,.2),M4(0,-.51,.14)]]);
const OTTO=flMens('#1d2433','#1d2433','#fff',2,FTMX+1.300,RLAY,FTZ+49.900,PI,[...flBart(HAAR[2]),[RBX(.13,.08,.05),'#d8322f',M4(0,1.480,.2)],[LOFT([[-.4,.42,.03,0],[.2,.46,.03,.02]],10).rotateX(PI/2),'#fff',M4(0,.82,.265)],...[-1,1].map(s=>[sph(12,8),'#ffc22e',M4(s*.25,1.780,0,0,0,0,.06,.11,.1)]),[new T.TorusGeometry(.27,.025,6,18,PI),'#30364d',M4(0,1.800,0)]]);
for(const i of[0,1]){const m=mesh(rlaKEL,SHINY);m.position.set(0,-.62,.04);OTTO.r.p[i].add(m)}
const VRENI=flMens('#f6f7fb','#30364d','#e8364f',3,FTMX+9.300,RLAY,FTZ+56.500,-PI/2,[[cyl(.25,.24,.22,18),'#fff',M4(0,2.060,-.02)],...Array.from({length:6},(_,j)=>[sph(8,6),'#fff',M4(cos(j*1.050)*.17,2.220,sin(j*1.050)*.17-.02,0,0,0,.15)]),[LOFT([[-.42,.5,.03,0],[.3,.4,.03,.02]],10).rotateX(PI/2),'#e8364f',M4(0,.85,.29)],[sph(10,8),HAAR[3],M4(0,1.700,-.25,0,0,0,.13)]]);
Object.assign(OTTO,{hx:OTTO.x,hz:OTTO.z,n:0});VRENI.n=0;
const RLAG=[];RLATI.forEach(([x,z],t)=>{for(const s of[-1,1])if(!(t===3&&s<0||t===5&&s>0)){const[X,Z]=rlaW(x+s*1.500,z);RLAG.push({i:RLAG.length,t,x:X,y:RLAY,z:Z,yaw:-s*PI/2,ph:RLAG.length*1.700,sp:0,fl:-99,kn:-99,wu:-99,n:0})}});
const rlaM=menge(FLk,[1,4,7,10,12].map((q,i)=>({...leutG(q),f:mGrob(TRACHT[q%10][0],TRACHT[q%10][1])})),4);
const rlaSPR=['Mein Schnitzel hat Verspätung. Seit Montag.','Letztes Mal landete es auf dem Kopf. Sehr zart.','Ich hatte Tisch 3 gebucht. Das Rösti auch.','Pst. Gleich kommt etwas geflogen.','Die Suppe hat mehr Meilen als ich.','Trinkgeld? Ich habe einen Knödel.','Mein Flug ging um acht. Das Dessert kommt um neun.'],
 rlaSUP=['Blubb.','Es fehlt Salz.','Ich habe meine Brille gefunden!','Danke, ich war sowieso fertig.','Warm! Das ist neu.'],rlaSCH=['Knödel frei!','Das ist für die Rechnung!','In Deckung, Heidi!','Mehr Munition!'];

// ───────── Teller im Anflug ─────────
const RLAF=8,RLAT=15,rlaTEL=(()=>{const fl=[[cyl(.34,.24,.05,18),'#ffffff'],[cyl(.36,.36,.015,18),'#1d2a52',M4(0,.02,0)],...[-1,1].map(s=>[RBX(.46,.025,.2),'#f4f6fa',M4(s*.5,.0,0,0,s*.25,s*.12)]),...[-1,1].map(s=>[RBX(.1,.03,.2),'#d8322f',M4(s*.72,.03,-.05,0,s*.25,s*.12)]),[RBX(.03,.2,.16),'#d8322f',M4(0,.13,-.33,-.3)],[cyl(.045,.045,.08,8),'#30364d',M4(0,.0,.38,PI/2)]];
 return[[[cyl(.2,.22,.07,14),'#e0a03a',M4(0,.06,0)],[sph(10,6),'#fff',M4(.03,.1,0,0,0,0,.11,.03,.1)],[sph(8,6),'#ffb81c',M4(.03,.13,0,0,0,0,.045)]],
  [[sph(12,8),'#7a3a24',M4(0,.05,0,0,0,0,.24,.09,.24)],...Array.from({length:9},(_,i)=>[sph(6,5),i%2?'#a8482a':'#8a3a20',M4(cos(i*2.400)*.055*sqrt(i),.13,sin(i*2.400)*.055*sqrt(i),0,i,0,.06,.04,.04)])],
  [[RBX(.16,.07,.12),'#c98a42',M4(-.07,.07,0)],...[0,1,2,3].map(i=>[RBX(.03,.03,.16),'#ffd23d',M4(.08+i*.035,.06,(i%2)*.04-.02,0,i*.3)]),[cyl(.008,.008,.3,5),'#a9733f',M4(-.07,.2,0)],[RBX(.12,.08,.01),'#d8322f',M4(-.01,.31,0)]],
  [[cyl(.25,.17,.14,16),'#1f8fd6',M4(0,.08,0)],[cyl(.225,.225,.02,16),'#d8c23a',M4(0,.15,0)],[sph(6,5),'#e0812c',M4(.07,.165,.04,0,0,0,.05,.02,.05)],[sph(6,5),'#3a8a3a',M4(-.08,.165,-.05,0,0,0,.05,.02,.04)]]].map(e=>{const m=new T.InstancedMesh(merge([...fl,...e]),SHINY,10);m.frustumCulled=false;FLk.add(m);return m})})();
const RLAB=[];let rlaWeg=-1,rlaUm=[-1,0];                                    // Bestellungen {a,t,ti,w,by}; Gästeteller Nummer: gegriffen, umgeleitet
function rlaNP(c=ck()){const n=floor(c/RLAT)%99991,u=c-floor(c/RLAT)*RLAT-1,ti=floor(wRnd(n*3+1)*6);return{n,u,a:floor(wRnd(n*3)*4),ti,w:rlaUm[0]===n?rlaUm[1]:wRnd(n*3+2)>.6?(ti+1+floor(wRnd(n+7)*5))%6:ti}}
// Lage u Sekunden nach dem Abheben: hoch von der Durchreiche, eine Warteschlaufe durch den Raum, Landung auf dem Tisch
const rlaTi=q=>q.u<4.5?q.ti:q.w,rlaXYZ=(q,u)=>{const e=[4.400,2.500,56.300];if(u<=0)return[RLAPA[0],1.200,RLAPA[1]];if(u<1){const k=sst(0,1,u);return[lerp(RLAPA[0],e[0],u),lerp(1.200,e[1],k),lerp(RLAPA[1],e[2],u)]}
 if(u<6){const a=(u-1)/5*TAU;return[-2.600+7*cos(a),e[1]+.22*sin(u*3),56.300+5.600*sin(a)]}const t=RLATI[q.w],k=clamp((u-6)/2,0,1);return[lerp(e[0],t[0],k),lerp(e[1]+.22*sin(18),.83,k*k),lerp(e[2],t[1],k)]};
function rlaList(){const c=ck(),L=[],n=rlaNP(c);if(n.u>=0&&n.u<RLAF+5&&n.n!==rlaWeg)L.push(n);for(const b of RLAB){b.u=c-b.t-4;if(b.u>-4&&b.u<RLAF+18)L.push(b)}for(const q of L){const p=rlaXYZ(q,q.u);[q.x,q.z]=rlaW(p[0],p[2]);q.y=RLAY+p[1];q.da=q.u>=RLAF}return L}
let RLAL=[];
function rlaEss(q,luft){const g=RLAK[q.a],fremd=q.by!==NET.me;act('rlaw',q.by?1:0,q.by?r2(q.t):q.n);S.en=min(magen(),S.en+g.e*(luft?1.4:1));SFX.eat();puff(q.x,q.y+.2,q.z,10,2,2);gain(luft?14:6);inc('rlagut');dirty=true;
 if(luft)inc('rlafang');if(fremd){inc('rlaklau');sag_(OTTO,pick(['Teller vom Radar verschwunden!','Das war nicht Ihr Rösti!','Mayday! Mundraub an Tisch '+(rlaTi(q)+1)+'!']),2.500)}
 let t=g.t;if(q.a===1){P.rln=4;P.rlt=now+2}else if(q.a===2)setTimeout(()=>{if(play&&obF())schrumpfe(25)},700);else if(q.a===3){const s=pick(RLASU);s[1]();t=s[0]}toast((luft?'Aus der Luft gefangen! ':'')+t,luft&&t.length<30?1:0)}
function rlaBest(a){if(RLAB.filter(b=>b.by===NET.me&&b.u<RLAF).length>1){toast('Der Luftraum ist voll. Iss zuerst.');return}const ti=floor(Math.random()*6),w=Math.random()<.45?(ti+1+floor(Math.random()*5))%6:ti;act('rlab',a,r2(ck()),ti,w);P.rlr=(P.rlr||0)+RLAK[a].p;inc('rlabest');toast(RLAK[a].n+' bestellt. Achte auf die Tafel.');sag_(OTTO,pick(['Start frei für '+RLAK[a].n+'!','Küche, hier Turm. Einmal '+RLAK[a].n+'.','Bestellung auf Kurs. Meistens.']),2.500)}
function rlaZahl(){const c=CY(),n=P.rlr|0;if(c.g<n){SFX.no();toast('Dir fehlen '+ceil(n-c.g)+' Stäbli. Der Ausgang ist dort drüben. Nur so.');return}c.g-=n;P.rlr=0;dirty=true;SFX.kasse();gain(5);inc('rlazahl');toast('Bezahlt. Otto ist gerührt. Das macht sonst niemand.')}
function rlaRede(){const n=P.rlr|0,hab=' Du hast '+fmt(floor(CY().g))+' Stäbli.';P.yaw=atan2(OTTO.x-P.x,OTTO.z-P.z);SFX.gate();wahl('Otto Anflug',n?'«Ihre Rechnung kreist noch. '+n+' Stäbli. Darf es noch etwas sein?»'+hab:'«Willkommen im letzten Aufruf. Ich war 30 Jahre Fluglotse. Teller sind ehrlicher.»'+hab,[...RLAK.map((g,i)=>[g.n+' ('+g.p+')',()=>rlaBest(i)]),...(n?[['Zahlen ('+n+')',rlaZahl]]:[]),['Nur schauen',()=>{}]])}

// ───────── Essensschlacht: alle 210 Sekunden nach der Uhr, oder wenn jemand die Schüssel klapst ─────────
let rlaT0=-999,rlaAn=0,rlaZ=0;const RLAS=40,rlaS=(c=ck())=>{const a=c%210-150;if(a>=0&&a<RLAS)return a;const b=c-rlaT0;return b>=0&&b<RLAS?b:-1};
const RLAW=[],rlaKNO=new T.InstancedMesh(merge([[sph(12,9),'#f0e2b8',M4(0,0,0,0,0,0,.17)],[sph(6,5),'#5fa03a',M4(.08,.1,.1,0,0,0,.03)],[sph(6,5),'#5fa03a',M4(-.09,.06,.11,0,0,0,.025)]]),SHINY,28);rlaKNO.frustumCulled=false;FLk.add(rlaKNO);
function rlaWurf(){if(now<rlaZ)return;rlaZ=now+.32;SFX.whoosh();act('rlak',r2(P.x),r2(P.y),r2(P.z),r2(P.yaw))}
// Wen trifft ein Knödel? Gäste sitzen still, darum rechnet das jeder selbst gleich aus
const rlaBahn=(o,x,z,w)=>{const dx=o.x-x,dz=o.z-z,v=dx*sin(w)+dz*cos(w),q=abs(dx*cos(w)-dz*sin(w));return v>.8&&v<17&&q<.95?v:0};
function rlaKn(x,y,z,w,by){let b=null,bd=99;for(const o of[...RLAG,OTTO,VRENI]){const v=rlaBahn(o,x,z,w);if(v&&v<bd){b=o;bd=v}}const my=by===NET.me;if(!b)bd=11;const ich=!my&&abs(P.y-y)<2?rlaBahn(P,x,z,w):0;if(ich&&ich<bd){bd=ich;b=P}
 if(RLAW.length>15)RLAW.shift();RLAW.push({x,y:y+1.200,z,w,d:bd,t:now,b,my,o:0})}
function rlaTreff(k){k.o=1;const x=k.x+sin(k.w)*k.d,z=k.z+cos(k.w)*k.d;sfxAt('klatsch',x,z);puff(x,RLAY+1.300,z,9,2.500,2);if(k.b===P){if(P.mode<2)hitMe(sin(k.w),cos(k.w),7,'Knödel');return}if(!k.b)return;k.b.kn=now;if(k.b===OTTO||k.b===VRENI)sag_(k.b,pick(['Luftraum verletzt!','Das war MEIN Rezept!','Treffer. Eintrag ins Logbuch.']),2.500);
 if(k.my){inc('rlakno');gain(2);kette('Knödel');P.rlx=(P.rlx||0)+1;if(P.rlx===10){inc('rlakoen');geld(8);gain(30);SFX.up();confetti(P.x,P.y+2,P.z,50);toast('Knödelkönig! 8 Stäbli',1)}}}

// ───────── Klapsen und Aktionen ─────────
{const kl=flRaumSlap;flRaumSlap=()=>rlaKlaps()||kl()}
function rlaKlaps(){if(!inRla())return false;
 for(const q of RLAL)if(q.u>.3&&!q.da&&hypot(q.x-P.x,q.z-P.z)<2.500&&abs(q.y-P.y)<3.400){SFX.slap();rlaEss(q,1);return true}
 if(rlaS()>=0){rlaWurf();return true}
 const[sx,sz]=rlaW(...RLASC);if(hypot(P.x-sx,P.z-sz)<2){SFX.slap();if(ck()-rlaT0<RLAS+45)toast('Die Knödel sind noch im Teig. Gleich wieder.');else{act('rlas',r2(ck()));inc('rlastart')}return true}
 if(vNah(OTTO,2.300)){act('rlao',floor(Math.random()*6));inc('rlaotto');gain(4);P.safe=max(P.safe||0,now+.2);return true}
 if(vNah(VRENI,2.300)){SFX.slap();VRENI.kn=now;sag_(VRENI,pick(['Ich koche hier seit 2009. Dasselbe Rösti.','Klaps zurück. Mit Kelle.','Das ist nicht al dente, das ist mein Arm!']),2.500);setTimeout(()=>{if(play&&inRla()&&P.mode<2)hitMe(sin(VRENI.yaw),cos(VRENI.yaw),9,'Vreni Lauwarm')},450);return true}
 for(const o of RLAG)if(now-o.fl>4&&vNah(o,2.300)){act('rlag',o.i);inc('rlasup');gain(4);kette('Suppe');return true}
 for(const[i,[a,b]]of RLATO.entries()){const[x,z]=rlaW(a,b);if(hypot(P.x-x,P.z-z)<1.900){SFX.slap();SFX.stone();SFX.zisch();puff(x,RLAY+1.700,z,26,2,5,-1,1.600);toast(['Der Deckel fliegt. Er hat Freigabe.','Es kocht über. Endlich.','Der Topf brummt zurück.'][i]);return true}}return false}
{const kc=flRaumCtx;flRaumCtx=o=>{if(inRla()){let b=null,bd=2.500;for(const q of RLAL)if(q.da){const d=hypot(q.x-P.x,q.z-P.z);if(d<bd){bd=d;b=q}}if(b)return{t:'rlaess',k:b.n||r2(b.t),f:()=>rlaEss(b,0)};
  if(!P.rlv&&hypot(OTTO.x-P.x,OTTO.z-P.z)<2.700)return{t:'rlabest',f:rlaRede};for(const[i,[x,z]]of RLATO.entries()){const[X,Z]=rlaW(x,z);if(hypot(P.x-X,P.z-Z)<1.900)return P.rlc>now?null:{t:'rlakost',k:i,f:()=>{P.rlc=now+12;S.en=min(magen(),S.en+15);SFX.eat();puff(P.x,P.y+1,P.z,5,1,2);gain(3);inc('rlakost');dirty=true;toast(['Gulasch. Oder Kerosin. Sehr kräftig.','Erbsen. Alle dieselbe.','Schokosauce! Vreni sagt, es sei Bratensauce.'][i])}}}return undefined}return kc(o)}}
const rlaEv=onEvent;onEvent=(e,by)=>{const[k,a,b,c,d]=e,my=by===NET.me;
 if(k==='rlab'){const t=num(b,ck()-30,ck()+5,ck());if(RLAB.length>8)RLAB.shift();RLAB.push({a:num(a,0,3)|0,t,ti:num(c,0,5)|0,w:num(d,0,5)|0,by,u:-4,ph:0})}
 else if(k==='rlaw'){if(a){const i=RLAB.findIndex(q=>abs(q.t-num(b,0,1e11))<.02);if(i>=0)RLAB.splice(i,1)}else rlaWeg=num(b,0,99991)|0}
 else if(k==='rlag'){const o=RLAG[num(a,0,RLAG.length-1)|0];if(now-o.fl<3)return;o.fl=now;sfxAt('slap',o.x,o.z);sfxAt('klatsch',o.x,o.z);puff(o.x+sin(o.yaw)*.9,o.y+1,o.z+cos(o.yaw)*.9,16,3,3);const p=RLAG.find(q=>q.t===o.t&&q!==o);if(p)p.la=now+2.600;setTimeout(()=>sag_(o,pick(rlaSUP),1.900),1500);
  if(my&&p&&Math.random()<.5)setTimeout(()=>{if(play&&inRla()){sag_(p,pick(['Das war mein Mann! Danke.','Nicht in MEINE Suppe!','Jetzt fliegt etwas zurück!']),2.100);const w=atan2(P.x-p.x,P.z-p.z);act('rlap',p.i,r2(w))}},900)}
 else if(k==='rlap'){const o=RLAG[num(a,0,RLAG.length-1)|0],w=num(b,-7,7);o.wu=now;const v=my?rlaBahn(P,o.x,o.z,w):0;RLAW.push({x:o.x,y:o.y+1.300,z:o.z,w,d:v||6,t:now,b:v&&my?P:null,my:false,o:0})}
 else if(k==='rlao'){sfxAt('slap',OTTO.x,OTTO.z);puff(OTTO.x,RLAY+1.400,OTTO.z,12,3,3);OTTO.kn=now;let n=0;const q=rlaNP();if(q.u>0&&q.u<5.800){rlaUm=[q.n,(num(a,0,5)|0)];n++}for(const o of RLAB)if(o.u>-4&&o.u<5.800){o.w=((num(a,0,5)|0)+2)%6;n++}sag_(OTTO,n?'Umleitung! Alles nach Tisch '+(rlaUm[1]+1)+'! Oder daneben!':pick(['Kein Funkkontakt!','Ich winke, also bin ich.','Bitte die Kellen nicht berühren!']),2.500)}
 else if(k==='rlas'){const t=num(a,ck()-10,ck()+2,ck());if(rlaS()>=0||ck()-rlaT0<RLAS)return;rlaT0=t}
 else if(k==='rlak'){const x=num(a,FTMX-14,FTMX+14),y=num(b,RLAY-1,RLAY+6),z=num(c,FTZ+44,FTZ+67);rlaKn(x,y,z,num(d,-1e4,1e4),by)}
 else rlaEv(e,by)};

// ───────── Takt ─────────
const RLADR=[['Dessert 7','','umgeleitet'],['Tagesmenü','','gestern'],['Käseplatte','','rollt noch'],['Salat','','annulliert'],['Sommelier','','verschollen']];
function rlaTafel(){const s=rlaS(),L=RLAL.map(q=>[RLAK[q.a].n,'Tisch '+(rlaTi(q)+1),q.da?'gelandet':q.u<0?'Vorfeld':q.u>4.5&&q.w!==q.ti?'Tischwechsel':'im Anflug']),k=(s>=0)+'|'+L.join();if(RLAN.s===k)return;RLAN.s=k;const{x,k:c,tx}=RLAN.userData;x.fillStyle='#14182b';x.fillRect(0,0,c.width,c.height);rlaT(x,s>=0?'ESSENSSCHLACHT! Bitte werfen Sie.':'Ankunft Speisen',30,38,42,s>=0?'#ff6a4a':'#ffc22e');
 [...L,...RLADR].slice(0,5).forEach((z,i)=>{const y=100+i*58;x.fillStyle=i%2?'#1b2140':'#222a50';x.fillRect(20,y-26,c.width-40,52);rlaT(x,z[0],34,y,38,'#fff','left',430);rlaT(x,z[1],490,y,38,'#fff');rlaT(x,z[2],690,y,38,z[2]==='gelandet'?'#7df0a0':z[2]==='Tischwechsel'?'#ffd23d':z[1]?'#9fd4ff':'#ff9a6a','left',300)});tx.needsUpdate=true}
{const kt=flRaumTick;flRaumTick=dt=>{kt(dt);rlaTick(dt)}}
function rlaTick(dt){const c=ck(),da=play&&inRla(),s=rlaS(c),m=new T.Matrix4();while(RLAB.length&&c-RLAB[0].t>32)RLAB.shift();RLAL=rlaList();rlaTafel();
 if(da&&!S.s.rlada){inc('rlada');gain(20);toast('Zum letzten Aufruf',1);sag_(OTTO,'Ein Gast! Er rollt von selbst an!',2.500)}
 // Teller zeichnen, eigene Bestellung ansagen
 const L=[0,0,0,0];for(const q of RLAL){const p=rlaXYZ(q,q.u-.05),r=rlaXYZ(q,q.u+.05),w=q.u>0&&!q.da?atan2(r[0]-p[0],r[2]-p[2]):q.yw||0,k=L[q.a]++;q.yw=w;if(k<10)rlaTEL[q.a].setMatrixAt(k,M4(q.x,q.y,q.z,q.da||q.u<0?0:-(r[1]-p[1])*3,w,q.u>1&&q.u<6?-.35:0,1.250));if(q.u>0&&!q.da&&Math.random()<dt*7)puff(q.x-sin(w)*.5,q.y,q.z-cos(w)*.5,1,.3,.6,-1,.5);
  if(q.by===NET.me&&da){const f=q.da?4:q.u>4.5?3:q.u>0?2:1;if(q.ph<f){if(f===2){SFX.gong();toast(RLAK[q.a].n+' im Anflug auf Tisch '+(q.ti+1))}else if(f===3&&q.w!==q.ti){SFX.gong();toast('Tischwechsel! Neu an Tisch '+(q.w+1),1)}else if(f===4){SFX.pling();toast('Gelandet an Tisch '+(q.w+1))}q.ph=f}}}
 for(let a=0;a<4;a++){rlaTEL[a].count=L[a];rlaTEL[a].instanceMatrix.needsUpdate=true}
 // Knödel: Würfe der Gäste aus der Uhr, jeder dritte gilt dir
 let n=0;const kn=(x,y,z,r)=>{if(n<28)rlaKNO.setMatrixAt(n++,M4(x,y,z,r,r*.7,0))};
 if(s>=0){if(!rlaAn){rlaAn=1;P.rlx=0;if(da){SFX.gong();SFX.pfiff();toast('ESSENSSCHLACHT! Klapsen wirft Knödel',1)}}const k0=floor(c/.4)%99991;for(let j=0;j<3;j++){const u=(c/.4-floor(c/.4)+j)/3,k=(k0-j+99991)%99991,o=RLAG[floor(wRnd(k)*RLAG.length)];if(j===0&&o.wk!==k){o.wk=k;o.wu=now;o.zi=k%3===0&&da?{x:P.x,z:P.z,y:P.y,ich:1}:RLAG[floor(wRnd(k+.5)*RLAG.length)]}const z=o.wk===k&&o.zi;if(!z||z===o)continue;kn(lerp(o.x,z.x,u),RLAY+1.400+4*u*(1-u)*1.600-.3*u,lerp(o.z,z.z,u),u*9);
   if(j===2&&u>.94&&o.zk!==k){o.zk=k;puff(z.x,RLAY+1.200,z.z,6,2,2);if(z.ich){if(da&&P.mode<2&&hypot(P.x-z.x,P.z-z.z)<.9){SFX.klatsch();S.en=min(magen(),S.en+4);P.vx+=(z.x-o.x)*.5;P.vz+=(z.z-o.z)*.5;if(!S.s.rlamund)toast('Knödel im Schnabel. Gratis!');inc('rlamund')}}else z.kn=now}}}
 else rlaAn=0;
 for(let i=RLAW.length-1;i>=0;i--){const k=RLAW[i],u=(now-k.t)*16/k.d;if(u>=1){if(!k.o)rlaTreff(k);RLAW.splice(i,1);continue}kn(k.x+sin(k.w)*k.d*u,k.y+u*(1-u)*1.200,k.z+cos(k.w)*k.d*u,u*12)}rlaKNO.count=n;rlaKNO.instanceMatrix.needsUpdate=true;
 // Gäste: essen, jubeln, werfen, in der Suppe liegen
 rlaM.neu();for(const o of RLAG){const f=now-o.fl,h=now-o.kn,w={sit:1,uh:.02};if(f<3.300)w.bow=1.150*sst(0,.18,f)*sst(3.300,2.900,f);else if(h<.9)w.bow=-.35*sin(h/.9*PI);else if(now-o.wu<.45)w.up=1;else if(o.la>now)w.lach=1;else if(RLAL.some(q=>q.da&&q.w===o.t&&q.u<RLAF+1.500))w.up=1;else if((floor(c/5)+o.i)%3)w.ess=1;rlaM.put(o.i%5,o,w)}rlaM.fertig();
 if(da&&now>(P.rlg||0)&&!SPR.l.length&&P.mode<2){const o=RLAG.reduce((a,b)=>hypot(b.x-P.x,b.z-P.z)<hypot(a.x-P.x,a.z-P.z)?b:a);if(now-o.fl>4&&hypot(o.x-P.x,o.z-P.z)<6){P.rlg=now+8+Math.random()*8;sag_(o,pick(s>=0?rlaSCH:rlaSPR),1.900)}}
 // Köchin rührt. Otto winkt ein, was gerade fliegt, und rennt jeder offenen Rechnung nach
 VRENI.y=RLAY+(now-VRENI.kn<.5?sin((now-VRENI.kn)*TAU)*.4:0);rigP(VRENI,dt,{});{const p=VRENI.r.p,st=RLAL.some(q=>q.u>-.6&&q.u<.5);p[0].rotation.x=st?-2.700:-1.100+.3*sin(now*4);p[1].rotation.x=st?-2.700:-1.100+.3*cos(now*4)}
 rlaJagd(dt);const fl=RLAL.find(q=>q.u>0&&!q.da);if(!OTTO.sp){const z=fl&&now-OTTO.kn>1?fl:play&&hypot(P.x-OTTO.x,P.z-OTTO.z)<6?P:null;OTTO.yaw+=adiff(now-OTTO.kn<1?OTTO.yaw+dt*60:z?atan2(z.x-OTTO.x,z.z-OTTO.z):PI,OTTO.yaw)*min(1,dt*6)}rigP(OTTO,dt,{});{const p=OTTO.r.p,q=now*5;if(OTTO.sp>1){p[0].rotation.x=p[1].rotation.x=-2.500+.3*sin(now*18)}else if(fl){p[0].rotation.set(-2.200+.6*sin(q),0,.35);p[1].rotation.set(-2.200+.6*sin(q+(fl.u>6?0:PI)),0,-.35)}else{p[0].rotation.x=p[1].rotation.x=-.5}}
 // Bohnen: vier Schübe mit Nachbrenner
 if(play&&P.rln>0&&now>P.rlt){if(P.mode<2){P.rln--;P.rlt=now+1.500;SFX.furz();shake=max(shake,.3);puff(P.x-sin(P.yaw)*.6,P.y+.5,P.z-cos(P.yaw)*.6,26,4,2);toAir(.6);P.y+=.15;P.vy=6;P.vx=sin(P.yaw)*13;P.vz=cos(P.yaw)*13;if(!P.rln){inc('rlabohn');toast('Nachbrenner aus. Entschuldigung.')}}else if(P.mode>5)P.rln=0}}
function rlaJagd(dt){const o=OTTO;if((P.rlr|0)>0&&!P.rlv&&play&&P.y>-50&&!inRla()){P.rlv=now+22;SFX.pfiff();toast('Die Rechnung! Otto rennt.',1);sag_(o,'HALT! Sie haben '+(P.rlr|0)+' Stäbli vergessen!',2.500)}
 let zx=o.hx,zz=o.hz,v=4;if(P.rlv){const d=hypot(P.x-o.x,P.z-o.z);if(now>P.rlv||!obF()||d>75){P.rlv=0;P.rlr=0;inc('rlaprell');gain(15);toast('Zeche geprellt. Otto führt dich jetzt als vermisst.')}
  else if(P.y>RLAY-1.500&&P.y<RLAY+4&&inFl(P.x,P.z)&&abs(P.x-FTMX)<13&&abs(P.z-FTZ)<66){zx=P.x;zz=P.z;v=5.200;if(d<1.500&&P.mode<3&&abs(P.y-o.y)<2){const cy=CY(),n=min(floor(cy.g),P.rlr|0),r=P.rlr|0;P.rlv=0;P.rlr=0;cy.g-=n;dirty=true;SFX.kasse();P.safe=0;hitMe(sin(o.yaw),cos(o.yaw),9,'Otto Anflug');inc('rlaotte');toast(n<r?'Kein Geld? Otto verrechnet es mit deiner Würde.':r+' Stäbli kassiert. Mit Kelle.',1)}}}
 const d=hypot(zx-o.x,zz-o.z);if(d>.15){const q=min(d,v*dt),w=atan2(zx-o.x,zz-o.z);o.x+=sin(w)*q;o.z+=cos(w)*q;o.yaw+=adiff(w,o.yaw)*min(1,dt*12);o.sp=v}else o.sp=0}
const DISC_RL=['rlada','rlafang','rlaklau','rlasup','rlabohn','rlastart','rlakoen','rlaprell'].map(k=>()=>S.s[k]);
kRnd=kFlug;
if(window.__test)Object.defineProperties(window.__test,Object.getOwnPropertyDescriptors({RLAG,RLATI,RLAB,OTTO,VRENI,RLAW,RLATO,RLASC,inRla,rlaBest,rlaRede,rlaS,rlaNP,rlaZahl,get RLAL(){return RLAL}}));
