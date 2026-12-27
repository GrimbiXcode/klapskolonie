// ═════════ Das Unartigen-Amt: Agenten, Ersatz-Santas, Lore, Schwebekammer, Nachsitzen, der Knopf und Schmutzli ═════════
// Modi: 48 Lore, 49 schwerelos, 50 Nachsitzen
Object.assign(SK,{
 tarn:{b:10,n:'Falscher Ausweis',m:3,g:'M3 6h18v12H3zM7 14c0-3 5-3 5 0M9.500 9.500h.1M15 10h3M15 14h3'},
 lore:{b:10,n:'Voll\u00addampf',m:3,r:'tarn',g:'M3 8h18l-3 8H6zM8 20h.1M16 20h.1M8 5l2-2M14 5l2-2'},
 papp:{b:10,n:'Papp\u00adkamerad',m:3,r:'lore',g:'M8 21V9c0-7 8-7 8 0v12zM5 21h14M10 9h.1M14 9h.1M11 12h2'},
 russ:{b:10,n:'Russ\u00adwolke',m:3,r:'papp',g:'M7 18c-5 0-5-7 0-7 0-6 9-6 10 0 5 0 5 7 0 7zM9 21h.1M14 21h.1'},
 leic:{b:10,n:'Feder\u00adleicht',m:3,r:'russ',g:'M5 20C5 9 12 3 20 4c0 9-6 14-12 13M5 20l8-9'}});
BR.push('Amt');ORTZ.amt='M12 2l5 7h-3l5 6H5l5-6H7zM7 18h10v4H7zM12 18v4';
{const s=k=>S.s[k]||0,q={tarn:()=>s('uagt'),lore:()=>s('urun'),papp:()=>s('uhaft'),russ:()=>s('uboss'),leic:()=>s('ukug')};for(const k in q){SK[k].o='amt';SK[k].q=q[k]}}
Object.assign(LBT,{luke:'Luke öffnen',akte:'Akte lesen',ulor:'In die Lore',knopf:'Nicht drücken!',kamin:'Den Kamin hinauf',uraus:'Aussteigen',ukamp:'Zum Klapsduell'});
Object.assign(SFX,{
 klopf:()=>{for(const a of[0,.16,.5])tone(120,70,.09,.35,'triangle',a,.002)},
 ho:()=>{const r=rnd(.8,1.5);for(const a of[0,.24,.48])vox([150*r,120*r],.17,.4,{fo:[[430,4,1],[850,5,.6]],type:'sawtooth',at:a,a:.02})},
 usirene:()=>{for(let i=0;i<4;i++){tone(520,880,.32,.1,'square',i*.7,.02);tone(880,520,.32,.1,'square',i*.7+.33,.02)}},
 kreide:()=>{hiss(3600,.07,.12,5);tone(1900+Math.random()*900,2300,.04,.04,'sine')},
 disco:()=>{for(let i=0;i<24;i++){tone(118,44,.13,.4,'sine',i*.48,.003);if(i%2)hiss(7000,.05,.12,1,7000,i*.48);tone([220,262,330,392][i%4],[220,262,330,392][i%4],.12,.08,'sawtooth',i*.48+.24,.005)}}});
// Verkleidungen: Agent und Schmutzlis Kapuze
SHARED.add(WEAR[20]=merge([...[-1,1].flatMap(s=>[[RBX(.17,.105,.05),'#0c0b12',M4(s*.105,1.17,.27,0,s*.25)],[TUB([[s*.18,1.18,.25],[s*.29,1.18,.05]],.012,5,6),'#0c0b12']]),[TUB([[.29,1.1,.02],[.31,.95,.06],[.27,.8,.1],[.31,.7,.05]],.012,10,6),'#e9e4da'],[RBX(.07,.3,.04),'#0c0b12',M4(0,.68,.405,-.12)],[RBX(.12,.07,.06),'#0c0b12',M4(0,.85,.375)]]));
SHARED.add(WEAR[21]=merge([[new T.SphereGeometry(.37,24,16,0,TAU,0,PI*.56),p=>p.z>.18&&p.y<.27?'#3a2618':'#6b4526',M4(0,1.08,-.09,-.35,0,0,1,1.06,1)],[new T.ConeGeometry(.17,.42,14),'#6b4526',M4(0,1.4,-.25,-.9)],[new T.TorusGeometry(.33,.05,8,26),'#8a5a30',M4(0,.92,-.03,PI/2)],[RBX(.12,.1,.05),'#ffd23d',M4(0,.88,.33)]]));

// ───────── Bau ─────────
const UG=new T.Group();scene.add(UG);
const TUBX=[23,28.500],UTUB=[];for(const x of TUBX)for(let i=0;i<9;i++)UTUB.push([x,-22+i*5.500]);
const UAKT=[[4,17],[7,17],[10,17],[13,17],[4,24],[7,24],[10,24],[13,24]],UKAM=[-12.500,10],UKNO=[0,6.500],ZGC=[0,-23,7.600],SMO=[-25,22],NULP=[13,-11],PULT=[-9,21];
const kRu=kRnd;kRnd=.04;
bau(()=>{
 const W='#8088a8',W2='#6f7698',O=(x,y,z,w,h,d,c,s=1,r=0)=>kBox(x,y,z,w,h,d,c,s,r);
 kFrame(UX,UY,UZ,0);
 O(0,-1,0,88,1,82,'#7b7f95',1);O(0,UH,0,88,1,82,'#3b3e55',1);
 for(const s of[-1,1]){O(s*43.500,0,0,1,UH,82,W);O(0,0,s*40.500,88,UH,1,W)}
 // Trennwände mit Toren. Am Gleis bleibt offen
 for(const s of[-1,1]){for(const t of[-1,1]){O(s*17,0,t*16.500,.8,UH,26.200,W2);O(s*10.200,0,t*14,13.600,UH,.8,W2)}O(s*17,5,0,.8,UH-5,6.900,W2);O(0,5,s*14,6.900,UH-5,.8,W2);
  for(const t of[-1,1])O(s*17,6.200,t*34.700,.8,UH-6.200,10.600,W2)
  for(const t of[-1,1]){O(s*17,0,t*3.600,1.100,5.200,.5,'#ffd23d',0);O(t*3.600,0,s*14,.5,5.200,1.100,'#ffd23d',0)}}
 // Rohre und Lampen
 for(let i=0;i<5;i++)kP('cyl 10 1',M4(0,UH-.6-(i%2)*.5,-32+i*15,0,0,PI/2,.22,87,.22).multiply(M4(0,-.5,0)),['#c98f52','#8f8a92','#b8322f'][i%3]);
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){kP('cyl 10 1',M4(i*11,UH-1.100,j*11,0,0,0,.03,1.100,.03),'#14101c');kP('cyl 14 .5',M4(i*11,UH-1.500,j*11,0,0,0,.6,.4,.6),'#1f9a55');kP('sph 10 8',M4(i*11,UH-1.550,j*11,0,0,0,.24),hdr(3,2.400,1.500))}
 // Warnstreifen in der Halle
 for(let i=0;i<24;i++){const a=i/24*TAU;kBox(cos(a)*6.200,0,sin(a)*6.200,.9,.03,.35,i%2?'#ffd23d':'#14101c',0,-a+PI/2)}
 // Unartig-O-Mat in der Mitte
 kCyl(0,0,0,3.300,.7,'#33364c',24,1);kCyl(0,.7,0,2.500,6.200,'#b8322f',20,.9);kCyl(0,6.900,0,2.900,.5,'#ffd23d',20,1,0);for(const s of[-1,1])kP('cyl 12 1',M4(s*1.200,7.400,0,0,0,0,.3,2.700,.3),'#c7cedd');
 for(let i=0;i<8;i++){const a=(i+.5)/8*TAU;kP('sph 8 6',M4(cos(a)*2.950,7.150,sin(a)*2.950,0,0,0,.16),BULB[i%5])}
 // Knopf auf dem Sockel
 kCyl(UKNO[0],0,UKNO[1],.7,.95,'#ffd23d',16,.8);kCyl(UKNO[0],.95,UKNO[1],.42,.14,'#14101c',16,1,0);
 // Kamin nach oben
 O(UKAM[0],0,UKAM[1]+1.200,3.200,UH,.5,'#8a3b2c');for(const s of[-1,1])O(UKAM[0]+s*1.400,0,UKAM[1],.5,UH,2.400,'#8a3b2c');O(UKAM[0],3,UKAM[1]-1,3.200,UH-3,.5,'#8a3b2c');O(UKAM[0],2.700,UKAM[1]-1.200,3.800,.35,1,'#6b4526',0);for(let i=0;i<4;i++)O(UKAM[0]-1+i*.65,1.900,UKAM[1]-1.500,.3,.75,.16,i%2?'#fff':'#e2263f',0);
 // Kisten voller beschlagnahmter Geschenke
 {const r=rng(5);for(const[x,z]of[[-13,-11],[-10.500,-11.500],[-14,-8],[13.500,11.500],[11,11.800],[-20,-12],[-41,33],[40,-20],[41,20],[-14,38]]){for(let k=0;k<3;k++){const c=['#e2263f','#22a86b','#2f7bff','#ffc22e','#ff6fae'][floor(r()*5)],w=1.500-k*.3,y=k*1.050;O(x,y,z,w,1.050,w,c,k?0:1,r()*.5);O(x,y,z,.2,1.060,w+.03,'#fff6ea',0,0)}}}
 // Westen: Kohlenberg, Ofen, Haltestelle
 {const r=rng(8);kCyl(-27,0,-14,5,1.100,'#1d1a26',16,.7);kCyl(-27,1.100,-14,3.400,1.100,'#26222f',14,.6);kCyl(-27,2.200,-14,1.900,1,'#1d1a26',10,.3);for(let i=0;i<90;i++){const a=r()*TAU,q=sqrt(r())*5.600,h=max(0,3.100-q*.62);kP('oct',M4(-27+cos(a)*q,h+.05,-14+sin(a)*q,r()*3,r()*3,0,.3+r()*.4),r()<.3?'#3a3545':'#17141f')}}
 O(-41,0,-20,4,6.500,8,'#8a3b2c');O(-38.950,.6,-20,.2,2.600,3.400,'#14101c',0);O(-38.880,.8,-20,.12,1.700,2.600,hdr(4,1.200,.2),0);kP('cyl 12 1',M4(-41,6.500,-20,0,0,0,1,4,1),'#6b4526');
 O(-34.300,0,0,3,.35,7,'#c9beb2',1);for(const t of[-1,1])O(-33.200,.35,t*3,.18,3,.18,'#6b4526',0);
 // Kampfplatz
 for(let i=0;i<28;i++){const a=i/28*TAU;kP('oct',M4(SMO[0]+cos(a)*7.200,.12,SMO[1]+sin(a)*7.200,a,a*2,0,.42),'#17141f')}O(SMO[0],0,SMO[1]+9.500,3.400,.5,2.600,'#6b4526',1);O(SMO[0],.5,SMO[1]+10.300,2.600,3.600,.4,'#3a2618',1);
 // Norden: Schwebekammer
 for(const y of[0,UH-.35])for(let i=0;i<30;i++){const a=i/30*TAU;kBox(ZGC[0]+cos(a)*ZGC[2],y,ZGC[1]+sin(a)*ZGC[2],1.700,.35,.5,i%3?'#8f98c0':hdr(.6,1.800,3),0,-a+PI/2)}
 kCyl(ZGC[0],0,ZGC[1],6.800,.06,'#2a2f55',30,1,0);
 // Süden: Schulzimmer und Archiv
 O(0,0,25,.4,4,11,W2);O(PULT[0],0,30.300,11,4,.5,'#6b4526');
 for(let i=0;i<2;i++)for(let j=0;j<3;j++){const x=-13+j*4,z=21+i*4;O(x,.75,z,1.900,.12,.9,'#c98f52',0);for(const s of[-1,1])O(x+s*.8,0,z,.12,.75,.7,'#6b4526',0);O(x,0,z-1.100,.9,.45,.6,'#a9733f',0)}
 for(const[x,z]of UAKT){O(x,0,z,1.900,2.700,.9,'#6f8a78');for(let k=0;k<4;k++){O(x,.14+k*.65,z+.47,1.700,.56,.06,'#89a892',0);O(x,.38+k*.65,z+.52,.4,.09,.06,'#ffd23d',0);O(x,.14+k*.65,z-.47,1.700,.56,.06,'#89a892',0)}}
 // Sockel der Santa-Röhren
 for(const[x,z]of UTUB){kCyl(x,0,z,1.350,.35,'#33364c',18,1);kCyl(x,3.750,z,1.350,.5,'#33364c',18,1,0);kP('cyl 8 1',M4(x,4.200,z,0,0,0,.14,5.600,.14),'#c98f52')}
},FAB,UG);
kRnd=kRu;
{ // Gleis: Schwellen und zwei Schienen, in der Lücke fehlt es
 const n=floor(UGL.L/1.400),S_=[],R_=[];for(let i=0;i<n;i++){const s=i/n*UGL.L,q=uGl(s),r=uGl(s+UGL.L/n);if(uLuck(s))continue;S_.push(M4(q[0],q[1]-.12,q[2],0,q[3],0,2.100,.12,.4));if(uLuck(s+UGL.L/n))continue;const l=hypot(r[0]-q[0],r[1]-q[1],r[2]-q[2]),p=-atan2(r[1]-q[1],hypot(r[0]-q[0],r[2]-q[2]));for(const t of[-1,1])R_.push(M4((q[0]+r[0])/2+cos(q[3])*t*.7,(q[1]+r[1])/2,(q[2]+r[2])/2-sin(q[3])*t*.7,0,q[3],0).multiply(M4(0,0,0,p,0,0,.12,.14,l+.06)));if(q[1]>1&&i%3===0)S_.push(M4(q[0],(q[1]-.2)/2,q[2],0,q[3],0,.3,q[1]-.2,.3))}
 const g=RBX(1,1,1),im=(L,c)=>{const m=new T.InstancedMesh(merge([[g,c]]),FAB,L.length);L.forEach((q,i)=>m.setMatrixAt(i,M4(UX,UY,UZ).multiply(q)));m.computeBoundingSphere();UG.add(m)};im(S_,'#6b4526');im(R_,'#c7cedd')}
const uT=(t,w,h,bg,fg,x,y,z,ry=0,f)=>{const m=textP(t,w,h,bg,fg,f);m.material.emissive=new T.Color('#fff');m.material.emissiveMap=m.material.map;m.material.emissiveIntensity=.45;m.position.set(UX+x,UY+y,UZ+z);m.rotation.y=ry;UG.add(m);return m};
uT('NICHT DRÜCKEN',2.400,.5,'#14101c','#ffd23d',UKNO[0],.55,UKNO[1]+.95);
for(const s of[1,-1]){const r=s>0?0:PI;uT('Nachsitzen und Archiv',6.400,.9,'#14101c','#ffe9b0',0,6.100,13.500*1+(s>0?-.05:1)*1,s>0?PI:0);uT('Schwebekammer',6.400,.9,'#14101c','#9fd8ff',0,6.100,-13.500-(s>0?0:1),r)}
for(const s of[1,-1]){uT('Kohle',4.400,.9,'#14101c','#ff9d3a',-17+s*.47,6.100,0,s*PI/2);uT('Ersatz-Santas',6.400,.9,'#14101c','#ff6f7f',17+s*.47,6.100,0,s*PI/2)}
uT('Bitte leise. Der Echte schläft.',9,.8,null,'#fff6ea',42.900,6.600,0,-PI/2,.7);uT('Notausgang (nur für Schlanke)',3,.35,'#14101c','#fff',UKAM[0],4.200,UKAM[1]-1.300,PI,.62);
uT('Haltestelle Kohlenberg',4.600,.6,'#14101c','#ffd23d',-33.200,3.500,0,PI/2);
const TAFEL=(()=>{const m=uT(' ',10,3,'#1f4a3a','#fff',PULT[0],2.200,30,PI);return m})();
function tafel(t){const{k,x,tx}=TAFEL.userData;x.fillStyle='#1f4a3a';x.fillRect(0,0,k.width,k.height);x.fillStyle='#f4f0e4';x.textAlign='left';x.font=round(k.height*.2)+'px "Lilita One",sans-serif';t.split('\n').forEach((l,i)=>x.fillText(l,24,k.height*(.2+i*.27),466));tx.needsUpdate=true}
tafel('Ich soll nicht klapsen.\nIch soll nicht klapsen.\nIch soll nicht klapsen.');
// Bildschirme am Unartig-O-Mat
const SCHI_U=(()=>{const k=document.createElement('canvas');k.width=512;k.height=400;const x=k.getContext('2d'),tx=new T.CanvasTexture(k);tx.colorSpace=T.SRGBColorSpace;const m=new T.MeshBasicMaterial({map:tx}),l=[];for(let i=0;i<4;i++){const q=new T.Mesh(new T.PlaneGeometry(3.700,2.890),m),a=i*PI/2;q.position.set(UX+sin(a)*2.750,UY+4.100,UZ+cos(a)*2.750);q.rotation.y=a;UG.add(q);l.push(q)}return{k,x,tx,t:0}})();
function schirme(){const{x,k,tx}=SCHI_U,gut=(S.uk|0)>6,b=now<U_.bis;x.fillStyle=b?'#4a0c1c':'#0b1a18';x.fillRect(0,0,512,400);x.textAlign='center';x.fillStyle=gut?'#7dffa8':'#ff6f5f';x.font='52px "Lilita One",sans-serif';x.fillText(gut?'ALLE ARTIG':'UNARTIG-O-MAT',256,62);
 const L=[[S.name,min(100,8+(S.s.slap||0)+(S.s.uagt||0)*3)],...[...remotes.values()].slice(0,3).map(r=>[r.name,min(100,12+(r.sc||0))]),['Kuh Berta',88],['Gemeindepräsident',71],['Grosi Klaps',99],['Santa',3]].sort((a,b)=>b[1]-a[1]).slice(0,6);
 x.font='32px "Lilita One",sans-serif';L.forEach(([n,p],i)=>{const y=116+i*47;x.textAlign='left';x.fillStyle=n===S.name?'#ffd23d':'#e9f6ef';x.fillText((i+1)+'  '+n,26,y,330);x.textAlign='right';x.fillText((gut?0:p)+' %',488,y)});tx.needsUpdate=true}
const KNO=mesh(merge([[new T.SphereGeometry(.34,22,10,0,TAU,0,PI/2),hdr(2.600,.15,.12),M4(0,0,0,0,0,0,1,.7,1)]]),FAB);KNO.position.set(UX+UKNO[0],UY+1.090,UZ+UKNO[1]);UG.add(KNO);

// ───────── Leute: Agenten, Wichtel, Ersatz-Santas ─────────
const recol=(g,f)=>{const o=g.clone(),c=o.attributes.color=o.attributes.color.clone(),q=new T.Color();for(let i=0;i<c.count;i++){q.setRGB(c.getX(i),c.getY(i),c.getZ(i));const n=f(q);if(n)c.setXYZ(i,n.r,n.g,n.b)}SHARED.add(o);return o};
const dkl=col('#1a1a26'),dkl2=col('#262635'),anz=q=>q.g>q.r*1.500&&q.g>q.b?dkl:q.r>q.g*3&&q.r>.25?dkl2:null;
const AGE={body:recol(ELF.body,anz),arm:recol(ELF.arm,anz),leg:recol(ELF.leg,q=>anz(q)||(q.r>.9&&q.g>.9?dkl:null))};
const AGBR=merge([...[-1,1].map(s=>[RBX(.16,.1,.04),'#08070d',M4(s*.1,1.110,.275,0,s*.3)]),[RBX(.07,.03,.03),'#08070d',M4(0,1.130,.29)],[TUB([[.29,1.050,0],[.31,.9,.06],[.24,.8,.12]],.013,8,6),'#fff']]);SHARED.add(AGBR);
const wP=(l)=>l.map(([x,z])=>[UX+x,UZ+z]);
const UL=[];function neuU(k,pfad,v,o={}){const g=new T.Group(),b=new T.Group();g.add(b);const G=k==='a'?AGE:ELF;b.add(mesh(G.body));if(k==='a')b.add(mesh(AGBR,SHINY));const p=[[G.arm,.2,.78],[G.arm,-.2,.78],[G.leg,.11,.36],[G.leg,-.11,.36]].map(([q,x,y])=>{const m=mesh(q);m.position.set(x,y,0);b.add(m);return m});g.scale.setScalar(k==='a'?1.350:1.120);UG.add(g);const w=wP(pfad);let L=0;const s=w.map((a,i)=>{const c=w[(i+1)%w.length],r=L;L+=hypot(c[0]-a[0],c[1]-a[1])+v*1.600;return r});const q={i:UL.length,k,g,b,p,w,s,L,v,x:w[0][0],y:UY,z:w[0][1],yaw:0,ph:0,sp:0,fl:-9,...o};UL.push(q);return q}
neuU('a',[[-8,-8],[8,-8],[8,9],[-8,9]],1.700);neuU('a',[[9,4],[9,-6],[-9,-6],[-9,4]],1.500);
neuU('a',[[-22,-4],[-22,8],[-31,8],[-31,-4]],1.700);neuU('a',[[-19.500,30],[-19.500,12],[-33,12],[-33,30]],1.600);neuU('a',[[-20,-24],[-32,-24],[-32,-29],[-20,-29]],1.500);
neuU('a',[[19.500,-26],[19.500,26]],2);neuU('a',[[32.500,26],[32.500,-26]],2);neuU('a',[[25.700,-27],[25.700,27]],1.700);
neuU('a',[[2,20.500],[15,20.500],[15,27.500],[2,27.500]],1.500);neuU('a',[[-11,-17],[11,-17],[12,-31],[-12,-31]],1.600);
neuU('w',[[-13,-5],[-6,-11]],1.300);neuU('w',[[14,0],[6,-11]],1.300);neuU('w',[[-20,-8],[-34.500,-8.500],[-34.500,-19],[-34.500,-8.500]],1.500,{kohl:1});neuU('w',[[-21,-18],[-36,-20]],1.400,{kohl:1});neuU('w',[[20.500,-20],[20.500,20]],1.200);neuU('w',[[31.500,18],[31.500,-18]],1.200);neuU('w',[[5,20.500],[13,20.500]],1);neuU('w',[[-13,16.500],[-4,16.500]],1.100);
const URED={a:['Ich bin gar nicht hier.','Das haben Sie nicht gesehen.','Hier ist nichts. Gehen Sie weiter.','Verdächtige Watschelspuren.','Zentrale? Es riecht nach Fisch.','Diese Brille ist auch nachts nötig.'],w:['Oben basteln, unten stempeln.','Noch 4000 Strümpfe Kohle.','Wer war 2003 unartig? Alle.','Psst. Nummer 12 schnarcht.','Ich wollte nur Rentiere bürsten.'],s:['Ho!','Ho ho?','Bin ich der Echte?','Ist schon Weihnachten?','Wo ist mein Schlitten?','Ich habe Hunger. Auf Güetzli.']};
const uPf=(o,t)=>{let u=((t*o.v+o.i*17)%o.L+o.L)%o.L,i=o.s.length-1;while(i&&o.s[i]>u)i--;const a=o.w[i],b=o.w[(i+1)%o.w.length],l=hypot(b[0]-a[0],b[1]-a[1]),e=u-o.s[i],k=min(1,e/l);return[lerp(a[0],b[0],k),lerp(a[1],b[1],k),atan2(b[0]-a[0],b[1]-a[1]),e<l?o.v:0]};
// Ersatz-Santas: jeder in seiner Röhre, bis jemand sie aufklapst
const KLO=UTUB.map(([x,z],i)=>{const m=new T.Mesh(santa.geometry,SHINY);m.castShadow=true;m.scale.setScalar(.92);UG.add(m);const s=addS({t:1,x:UX+x,z:UZ+z,r:1.250,y0:UY+.3,y1:UY+4,th:1});return{i,k:'s',m,s,hx:UX+x,hz:UZ+z,x:UX+x,z:UZ+z,y:UY+.4,yaw:0,auf:-1,fl:-9,sp:0}});
const GLAS=(()=>{const m=new T.InstancedMesh(new T.CylinderGeometry(1.200,1.200,3.400,20,1,true),new T.MeshStandardMaterial({color:'#9fe8e0',roughness:.1,transparent:true,opacity:.24,side:T.DoubleSide,depthWrite:false}),UTUB.length);UTUB.forEach(([x,z],i)=>m.setMatrixAt(i,M4(UX+x,UY+2.050,UZ+z)));m.frustumCulled=false;UG.add(m);return m})();
const KNUM=UTUB.map(([x,z],i)=>uT('Nr. '+(i<6?i+1:i+2),1,.4,'#fff6ea','#b8322f',x+(x<25?-1.360:1.360),.85,z,x<25?-PI/2:PI/2));
// Einmal um die Röhren herum, jeder mit eigenem Vorsprung
const KLW=[[20.600,-25],[20.600,25],[31,25],[31,-25]].map(([a,b])=>[UX+a,UZ+b]),KLB={v:2.300,w:KLW,s:[],L:0};{let L=0;KLB.s=KLW.map((a,i)=>{const c=KLW[(i+1)%4],r=L;L+=hypot(c[0]-a[0],c[1]-a[1]);return r});KLB.L=L}
const U_={bis:0,art:-1,von:0,kt:0,seen:0,luft:0,auf0:0};
const uBal=(o,dt)=>{const t=now-o.fl;if(t>4)return false;const k=1-(1-min(1,t/.9))**2,z=t>3.200?1-(t-3.200)/.8:1;o.x=lerp(o.bx,o.bx+o.dx*o.R,k*z);o.z=lerp(o.bz,o.bz+o.dz*o.R,k*z);o.y=UY+sin(min(1,t/.9)*PI)*2.600;o.lg=t<3.200;return true};
function uFlieg(o,dx,dz){o.bx=o.x;o.bz=o.z;let R=0;for(let r=.5;r<=7;r+=.5){if(aIn(o.x+dx*r,UY+.9,o.z+dz*r,.4)||!inU(o.x+dx*r,UY,o.z+dz*r))break;R=r}o.R=R;o.dx=dx;o.dz=dz;o.fl=now;sfxAt('slap',o.x,o.z);puff(o.x,o.y+1,o.z,14,3,3);if(o.k==='s')sfxAt('ho',o.x,o.z)}
function uLeute(dt){const t=ck(),c=cam.position,tanz=now<U_.bis&&U_.art===0,gross=now<U_.bis&&U_.art===1,schw=now<U_.bis&&U_.art===4;
 for(const o of UL){const n=hypot(o.x-c.x,o.z-c.z);let wer=null;if(o.k==='a'){if(P.uj&&P.uj.i===o.i)wer=P.uj;else for(const r of remotes.values())if(r.um&&r.um[0]===o.i)wer={x:r.um[1],z:r.um[2],yaw:r.um[3]}}
  o.lg=false;if(!uBal(o,dt)){if(wer){o.x=lerp(o.x,wer.x,min(1,dt*12));o.z=lerp(o.z,wer.z,min(1,dt*12));o.yaw+=adiff(wer.yaw,o.yaw)*min(1,dt*10);o.sp=4.400;o.hf=1;o.zu=now}else{const q=uPf(o,t),f=min(1,(now-(o.zu||-9))/1.500);o.x=f<1?lerp(o.x,q[0],f*.15):q[0];o.z=f<1?lerp(o.z,q[1],f*.15):q[1];o.sp=q[3];if(q[3])o.yaw+=adiff(q[2],o.yaw)*min(1,dt*6);else o.yaw+=sin(now*1.500+o.i)*dt;o.hf=0}o.y=UY}
  if(tanz&&!o.lg&&!wer){o.y=UY+abs(sin(now*6.500+o.i))*.35;o.yaw=now*3*(o.i%2?1:-1)}if(schw&&!wer)o.y+=1.500+sin(now*1.300+o.i)*1.100;
  o.g.visible=n<60;if(!o.g.visible)continue;o.g.position.set(o.x,o.y,o.z);o.g.rotation.y=o.yaw+(now-o.fl<.9?now*14:0);const S_=o.k==='a'?1.350:1.120;o.g.scale.set(S_*(gross?1.500:1),S_*(gross?.75:1),S_*(gross?1.500:1));blob(o.x,o.y,o.z,.42);
  o.ph+=dt*(3+o.sp*3.100);const w=min(1,o.sp/2),s=sin(o.ph)*w,[a,b,e,d]=o.p;o.b.rotation.x=lerp(o.b.rotation.x,o.lg?-PI/2:0,min(1,dt*10));o.b.position.y=o.lg?.25:abs(cos(o.ph))*.06*w;
  if(o.lg||schw){a.rotation.set(0,0,2+sin(now*20)*.4);b.rotation.set(0,0,-2-sin(now*20)*.4)}else if(tanz){a.rotation.set(PI,0,.4+sin(now*13)*.4);b.rotation.set(PI,0,-.4+sin(now*13)*.4)}else if(o.hf){a.rotation.set(-1.450+s*.3,0,.1);b.rotation.set(-1.450-s*.3,0,-.1)}else{a.rotation.set(-s*.9,0,.28);b.rotation.set(s*.9,0,-.28)}e.rotation.x=s*.85;d.rotation.x=-s*.85;
  if(n<16&&!o.lg&&now>U_.kt&&hypot(o.x-P.x,o.z-P.z)<9&&Math.random()<dt*.5){U_.kt=now+4.500;sag_(o,pick(URED[o.k]),2.200)}}
 let auf=0;for(const o of KLO){const drau=o.auf>now;o.s.off=drau;if(drau)auf++;KNUM[o.i].visible=!drau;const kE=drau?0:1;if(o.kE!==kE){o.kE=kE;GLAS.setMatrixAt(o.i,M4(o.hx,UY+2.050,o.hz,0,0,0,kE||.0001));GLAS.instanceMatrix.needsUpdate=true}
  if(!drau){o.x=o.hx;o.z=o.hz;o.y=UY+.5+sin(now*1.200+o.i)*.12;o.yaw=PI/2*(o.hx<UX+25?-1:1)+sin(now*.5+o.i)*.25;o.lg=0}
  else if(!uBal(o,dt)){const q=uPf({...KLB,i:o.i*1.300},t),h=abs(sin(now*5+o.i));const f=min(1,(now-o.ab)/2);o.x=lerp(o.hx,q[0],f);o.z=lerp(o.hz,q[1],f);if(f<1&&f>0)o.fl2=1;o.yaw=q[2];o.y=UY+h*.55;if(schw)o.y+=2+sin(now+o.i);if(hypot(o.x-P.x,o.z-P.z)<8&&Math.random()<dt*.35)sag_(o,pick(URED.s),2.200)}
  o.m.visible=hypot(o.x-c.x,o.z-c.z)<55;const g=.92*(gross?1.350:1);o.m.scale.set(g,g*(drau?1-.15*(1-abs(sin(now*5+o.i))):1),g);o.m.position.set(o.x,o.y,o.z);o.m.rotation.set(o.lg?-1.300:0,o.yaw,drau?sin(now*5+o.i)*.12:0);if(o.m.visible&&drau)blob(o.x,o.y,o.z,.75)}
 return auf}

// ───────── Entdeckt, verfolgt, nachsitzen ─────────
const getarnt=()=>(S.wear|0)>=20&&now>(P.uv||0);
function uJagd(dt){const J=P.uj;if(!J){if(P.mode>1&&P.mode!==4||P.safe>now||now<(P.ujT||0)||getarnt())return;const al=now<U_.bis&&U_.art===3;for(const o of UL){if(o.k!=='a'||o.lg||now-o.fl<5||o.hf)continue;const dx=P.x-o.x,dz=P.z-o.z,d=hypot(dx,dz)||1;if(d<(al?22:8.500-rk('tarn')*1.500)&&(al||(dx*sin(o.yaw)+dz*cos(o.yaw))/d>.4)&&aLos({x:o.x,y:UY,z:o.z},{x:P.x,y:P.y,z:P.z})){P.uj={i:o.i,x:o.x,y:UY,z:o.z,vx:0,vy:0,vz:0,yaw:o.yaw,t:now,w:.7};SFX.oerk();sag_(o,pick(['Halt! Ausweis!','Unartiger Pinguin!','Zentrale! Schnabelkontakt!']),2.200);return}}return}
 const o=UL[J.i];if(now-o.fl<4){P.uj=null;P.ujT=now+3;return}const dx=P.x-J.x,dz=P.z-J.z,d=hypot(dx,dz)||1;J.yaw=atan2(dx,dz);if((J.w-=dt)>0)return;const v=(now<U_.bis&&U_.art===3?5.200:4.500);J.vx=dx/d*v;J.vz=dz/d*v;J.x+=J.vx*dt;J.z+=J.vz*dt;aCollide(J,.4,1);
 if(d>17||now-J.t>11||P.mode>4){P.uj=null;P.ujT=now+4;if(P.mode<5){sag_(o,'Vermutlich eine Fata Morgana.',2.200);inc('uflu');gain(8)}return}
 if(d<1.250&&abs(P.y-J.y)<1.300&&P.safe<now){P.uj=null;P.ujT=now+6;if(Math.random()<rk('papp')*.27){act('upp',J.i,r2(P.x),r2(P.z));inc('upapp');P.safe=now+2.500;return}uHaft()}}
function uHaft(){SFX.slap();SFX.gate();inc('uhaft');fade(()=>{P.mode=50;P.fr5=0;P.x=UX-9;P.z=UZ+25.300;P.y=UY;P.yaw=0;P.vx=P.vy=P.vz=P.sp=0;P.pitch=P.roll=0;camYaw=0;camInit=false;tafel('');toast('Nachsitzen! Drück drauflos und schreib.',1)})}
const SATZ=['Ich soll nicht klapsen.\nIch soll nicht klapsen.\nAusser es ist lustig.','Ich soll keine Santas\nauspacken. Auch nicht\nNummer zwölf.','Der rote Knopf ist rot,\nweil er rot ist. Nicht,\nweil er lustig ist.'];
function uSchreib(){if(now<(P.kr_||0))return;P.kr_=now+.07;const t=SATZ[(S.s.uhaft|0)%3];P.fr5+=4;SFX.kreide();if(avatar)avatar.u.slap=.12;tafel(t.slice(0,P.fr5));if(P.fr5>=t.length){P.mode=0;P.safe=now+4;P.ujT=now+7;inc('ustraf');gain(15);SFX.pling();toast(pick(['Der Lehrer schläft. Raus hier!','Note sechs. Für die Handschrift.','Bestanden. Und nichts gelernt.']),1)}}

// ───────── Der Knopf ─────────
const KART=['DISCO!','Breit statt hoch!','Beschlagnahmte Bescherung!','ALARM!','Schwerkraft: abbestellt.','Nichts passiert.'];
function knopf(n,my){if(now<U_.bis)return;n=num(n,0,5)|0;U_.art=n;U_.von=now;U_.bis=now+[12,14,9,12,12,4][n];SFX.klick();const da=inU(P.x,P.y,P.z);if(!da)return;toast(KART[n],1);if(n===0)SFX.disco();else if(n===3)SFX.usirene();else if(n!==5){SFX.up();shake=.3}else setTimeout(()=>{if(!inU(P.x,P.y,P.z)||P.mode>4)return;toast('DOCH!',1);SFX.slap();SFX.squawk();shake=.6;P.vy=12;P.vx=rnd(-5,5);P.vz=rnd(-5,5);P.y+=.1;toAir(0);P.launch=true},2600);
 if(my){inc('uknopf');gain(10);if(n===2)for(let i=0;i<6;i++){const a=i/6*TAU;act('gdrop','u'+NET.me.slice(0,5)+(now*10|0)+i,r2(UX+cos(a)*(4+i%2*1.500)),r2(UZ+sin(a)*(4+i%2*1.500)+4),UY+.1)}}}

// ───────── Lore ─────────
const LORG=(()=>merge([[RBX(1.500,.12,2),'#6b4526',M4(0,.32,0)],...[-1,1].flatMap(s=>[[RBX(.1,.75,2.100),'#8f3a2a',M4(s*.78,.68,0,0,0,-s*.14)],[RBX(1.500,.75,.1),'#a8452e',M4(0,.68,s*1.020,s*.14)],...[-1,1].map(t=>[cyl(.24,.24,.12,16),'#33364c',M4(s*.7,.24,t*.65,0,0,PI/2)])])]))();SHARED.add(LORG);
const LOR0=mesh(LORG,FAB);LOR0.position.set(UX-37.500,UY+.2,UZ);UG.add(LOR0);
const HAUF=[uGs(-20,34),uGs(24,34),uGs(37.500,24),uGs(26,-34),uGs(-26,-34),uGs(-37.500,-14)].map((s,i)=>{const q=uGl(s),g=giftGroup();g.position.set(UX+q[0],UY+q[1],UZ+q[2]);g.scale.setScalar(2);UG.add(g);return{s,g,w:-1,i}});
function lorLos(){P.mode=48;P.ls=USTA;P.lv=3;P.lh=0;P.lvy=0;P.ll=0;P.vx=P.vy=P.vz=0;P.pitch=P.roll=0;SFX.gate();inc('ulor');if(!S.s.urun)toast('Vorwärts: schneller. Springen: hüpfen.')}
function lorTick(dt,mv){const L=UGL.L,a=uGl(P.ls),b=uGl(P.ls+1),st=b[1]-a[1];P.lv+=(-st*9+(I.y>.2?4.500+rk('lore')*1.500:I.y<-.2?-7:1.500)-P.lv*P.lv*.022)*dt;P.lv=clamp(P.lv,2.500,17+rk('lore')*3);const s0=P.ls;P.ls+=P.lv*dt;P.ll+=P.lv*dt;const q=uGl(P.ls),l0=uLuck(s0),l1=uLuck(P.ls);
 if(I.jp&&P.lh<=0){P.lvy=6+rk('lore')*.6;P.lh=.01;SFX.jump()}if(!l0&&l1){P.lvy=max(P.lvy,3.600);P.lh=max(P.lh,.01);SFX.whoosh()}
 if(P.lh>0){P.lvy-=13*dt;P.lh+=P.lvy*dt;if(P.lh<=0){if(l1&&P.lv<6){P.lh=0;SFX.crash();toast('Zu langsam für die Lücke!',1);P.mode=4;P.x=UX+q[0]-1.600;P.vx=-4;P.vy=5;P.vz=0;toAir(1);inc('uluck');return}P.lh=l1?.01:0;if(!l1){SFX.crash();shake=max(shake,.2);P.lvy=0}}}
 P.x=UX+q[0];P.z=UZ+q[2];P.y=UY+q[1]+P.lh+.35;P.yaw+=adiff(q[3],P.yaw)*min(1,dt*12);P.sp=P.lv;P.pitch=lerp(P.pitch,-st*.7,dt*8);P.roll=lerp(P.roll,-adiff(b[3],a[3])*0,dt*4);if(Math.random()<dt*14)puff(P.x,P.y-.3,P.z,1,1,.6);
 for(const h of HAUF)if(h.w<now&&P.lh<1&&hypot(h.g.position.x-P.x,h.g.position.z-P.z)<1.500)act('uhf',h.i);
 if(P.lv>5)for(const o of UL)if(now-o.fl>4&&hypot(o.x-P.x,o.z-P.z)<1.400){const l=hypot(o.x-P.x,o.z-P.z)||1;act('usl',o.i,r2((o.x-P.x)/l),r2((o.z-P.z)/l));inc('uramm');kette('Überrollt')}
 if(P.ll>=L){P.ll-=L;inc('urun');gain(40);SFX.up();toast('Eine Runde!',1);confetti(P.x,P.y+1,P.z,30)}
 if(P.lx){P.lx=0;P.mode=4;P.vx=cos(P.yaw)*3;P.vz=-sin(P.yaw)*3;const c=hypot(UX-P.x,UZ-P.z);P.vx=(UX-P.x)/c*4;P.vz=(UZ-P.z)/c*4;P.vy=5;toAir(0);P.safe=now+1}}

// ───────── Schwerelos ─────────
const imZG=()=>hypot(P.x-UX-ZGC[0],P.z-UZ-ZGC[1])<ZGC[2]-.5,zgAn=()=>inU(P.x,P.y,P.z)&&(imZG()||now<U_.bis&&U_.art===4);
function zgTick(dt,wx,wz,mv){if(!zgAn()){P.mode=0;P.vy=min(P.vy,2);toAir(0);return}const k=exp(-dt*.75);P.vx=(P.vx+wx*mv*dt*9)*k;P.vz=(P.vz+wz*mv*dt*9)*k;P.vy=(P.vy+((I.jump?9:0)-(I.dive?9:0)+sin(now*1.200)*.5)*dt)*k;P.x+=P.vx*dt;P.z+=P.vz*dt;P.y+=P.vy*dt;if(P.y<UY+.3){P.y=UY+.3;P.vy=abs(P.vy)*.5}if(P.y>UY+UH-1.900){P.y=UY+UH-1.900;P.vy=-abs(P.vy)*.5}aCollide(P,.45);P.sp=hypot(P.vx,P.vz);if(mv)P.yaw+=adiff(atan2(wx,wz),P.yaw)*min(1,dt*3);P.pitch=sin(now*.7)*.5+P.sp*.08;P.roll+=dt*(.35+P.sp*.12)}
const KUGG=merge([[sph(18,12),'#bfe6ff',M4(0,.42,0,0,0,0,.36)],[cyl(.24,.32,.2,16),'#b8322f',M4(0,.08,0)],[new T.ConeGeometry(.13,.3,9),'#1f9a55',M4(0,.45,.24,0,0,0)],[sph(8,6),'#fff',M4(.1,.62,.24,0,0,0,.05)]]);
const KUGL=Array.from({length:5},(_,i)=>{const m=mesh(KUGG,SHINY);UG.add(m);return{m,i,w:-1,x:0,y:0,z:0}}),TRB=Array.from({length:5},(_,i)=>{const g=i===4?new T.Mesh(santa.geometry,SHINY):giftGroup();UG.add(g);return g});
function zgDinge(dt){const t=ck();for(const k of KUGL){const a=t*.22*(k.i%2?1:-1)+k.i*TAU/5;k.x=UX+ZGC[0]+cos(a)*(3+k.i%3);k.z=UZ+ZGC[1]+sin(a)*(3+k.i%3);k.y=UY+2.400+k.i*1.150+sin(t*.6+k.i)*.5;k.m.visible=k.w<now;k.m.position.set(k.x,k.y,k.z);k.m.rotation.set(t*.5,t*.7+k.i,0);if(play&&k.w<now&&hypot(k.x-P.x,k.y-P.y-.5,k.z-P.z)<1.300){k.w=now+22;inc('ukug');gain(12);SFX.pling();confetti(k.x,k.y,k.z,10,2);toast(uK_('ukug')?'Schneekugel '+uN()+' von '+uC().n:'Schneekugel!')}}
 TRB.forEach((g,i)=>{const a=-t*.15+i*1.300;g.position.set(UX+ZGC[0]+cos(a)*(5-i*.5),UY+3+i+sin(t*.4+i*2),UZ+ZGC[1]+sin(a)*(5-i*.5));g.rotation.set(t*.4+i,t*.3,t*.2)})}

// ───────── Schmutzli ─────────
const SMU=(()=>{const g=new T.Group(),b=mesh(merge([[LOFT([[0,1.900,1.800,0],[.5,1.750,1.650,0],[1.300,1.500,1.350,0],[1.900,1.150,1,0],[2.200,.7,.7,0]],22).rotateX(-PI/2),'#5a3a22'],[new T.SphereGeometry(.62,26,18,0,TAU,0,PI*.62),'#6b4526',M4(0,2.450,-.08,-.3)],[new T.ConeGeometry(.3,.8,14),'#6b4526',M4(0,3,-.45,-1)],[sph(20,14),'#241610',M4(0,2.400,.1,0,0,0,.5,.5,.46)],
  ...[-1,1].map(s=>[sph(10,8),hdr(3.500,2.600,1),M4(s*.17,2.500,.53,0,0,0,.075,.09,.04)]),[LOFT([[0,.12,.1,0],[.35,.6,.32,0],[.8,.86,.42,0],[1.050,.72,.36,0],[1.200,.3,.2,0]],16).rotateX(-PI/2),'#e9e4da',M4(0,1.250,.62,.12)],[new T.TorusGeometry(.72,.07,8,28),'#c98f52',M4(0,1.150,0,PI/2,0,0,1,.92,1)],...[-1,1].map(s=>[sph(12,8),'#241610',M4(s*.4,.12,.65,0,0,0,.32,.2,.48)])]),SHINY),
 arm=s=>{const a=new T.Group();a.add(mesh(merge([[LIMB([[0,0,0],[s*.25,-.4,.1],[s*.3,-.8,.3]],[.3,.27,.24]),'#6b4526'],[sph(12,10),'#3a2618',M4(s*.3,-.9,.35,0,0,0,.21)]]),SHINY));a.position.set(s*.62,1.900,0);g.add(a);return a};g.add(b);const L=arm(1),R=arm(-1);R.add(mesh(merge([[cyl(.05,.05,1.200,8),'#8a5a30',M4(-.3,-.9,.8,PI/2)],...Array.from({length:9},(_,i)=>[cyl(.014,.022,1.100,5),i%2?'#a9733f':'#6b4526',M4(-.3+cos(i*.7)*.12,-.9+sin(i*.7)*.12,1.800,PI/2+sin(i*.7)*.14,0,-cos(i*.7)*.14)])]),SHINY));UG.add(g);return{g,L,R,x:UX+SMO[0],y:UY,z:UZ+SMO[1],yaw:PI,h:-9,on:null}})();
const KOHG=merge([[new T.IcosahedronGeometry(.42,0),'#17141f'],[new T.IcosahedronGeometry(.2,0),hdr(3,.8,.1),M4(.1,.18,.2)]]),KOH=Array.from({length:5},()=>{const m=mesh(KOHG,FAB);m.visible=false;UG.add(m);return{m,on:0}});
function smLos(){SMU.on={hp:5,t:now+2,n:0};P.x=UX+SMO[0];P.z=UZ+SMO[1]-6;P.yaw=0;camYaw=0;sag_(SMU,'Dann halt mit Kohle!',3.400);SFX.oerk();toast('Klaps die Kohle zurück!',1)}
function smWurf(){const k=KOH.find(k=>!k.on);if(!k)return;const T_=1.050-min(.25,SMU.on.n*.02),x=SMU.x,z=SMU.z,ty=P.y+.7;Object.assign(k,{on:1,z_:0,x,y:UY+2.300,z,vx:(P.x+P.vx*.35-x)/T_,vz:(P.z+P.vz*.35-z)/T_,vy:(ty-UY-2.300)/T_+7*T_,t:0});SFX.whoosh();SMU.h=now}
// Kohle zurückklapsen. Gilt schon beim Tastendruck, damit es sich flink anfühlt
function smParry(){let r=false;for(const k of KOH)if(k.on&&!k.z_&&hypot(k.x-P.x,k.z-P.z)<3.300&&abs(k.y-P.y-.7)<2.400){const x=SMU.x-k.x,z=SMU.z-k.z;Object.assign(k,{z_:1,vx:x/.5,vz:z/.5,vy:(UY+1.800-k.y)/.5+3.500,t:0});P.yaw=atan2(x,z);SFX.slap();puff(k.x,k.y,k.z,10,3,2);shake=max(shake,.12);r=true}return r}
function smTick(dt){const q=SMU.on,o=SMU,nah=inU(P.x,P.y,P.z);
 for(const k of KOH){k.m.visible=!!k.on;if(!k.on)continue;k.t+=dt;k.vy-=14*dt;k.x+=k.vx*dt;k.y+=k.vy*dt;k.z+=k.vz*dt;k.m.position.set(k.x,k.y,k.z);k.m.rotation.set(now*7,now*5,0);if(Math.random()<dt*20)puff(k.x,k.y,k.z,1,.5,.5);
  if(k.z_&&hypot(k.x-o.x,k.z-o.z)<1.200){k.on=0;o.hit=now;SFX.klatsch();puff(o.x,UY+2,o.z,26,4,4);shake=.25;if(q){q.hp--;q.t=max(q.t,now+.9);if(q.hp<=0)smSieg();else{sag_(o,pick(['Uff! Meine eigene Kohle!','Das gibt einen Eintrag!','He! Nicht in den Bart!']),3.400);toast(5-q.hp+' von 5')}}}
  else if(!k.z_&&hypot(k.x-P.x,k.y-P.y-.6,k.z-P.z)<.95){k.on=0;const l=hypot(k.vx,k.vz)||1;hitMe(k.vx/l,k.vz/l,7,'Kohle')}else if(k.y<UY+.1||k.t>3){k.on=0;puff(k.x,UY+.2,k.z,12,3,2)}}
 if(q){if(!play||!nah||hypot(P.x-o.x,P.z-o.z)>16||P.mode===50){o.on=null;return}if(now>q.t&&P.mode!==2){q.n++;q.t=now+max(1.050,1.900-q.n*.06);smWurf();if(q.hp<3)setTimeout(()=>{if(SMU.on)smWurf()},420)}o.yaw+=adiff(atan2(P.x-o.x,P.z-o.z),o.yaw)*min(1,dt*6);o.x=UX+SMO[0]+sin(now*1.100)*3}
 else{o.x=lerp(o.x,UX+SMO[0],dt*2);const lieb=(S.uk|0)>6,d=hypot(P.x-o.x,P.z-o.z);o.yaw+=adiff(d<10?atan2(P.x-o.x,P.z-o.z):PI,o.yaw)*min(1,dt*3);if(lieb&&d<9&&now>(o.st||0)){o.st=now+9;sag_(o,pick(['Zum ersten Mal seit 1200 Jahren Ferien.','Ich stricke jetzt.','Willst du ein Stück Kohle? Aus Freundschaft.']),3.400)}}
 const h=now-o.h<.4?(now-o.h)/.4:0,t=now-(o.hit||-9)<.6;o.g.visible=hypot(o.x-cam.position.x,o.z-cam.position.z)<60;o.g.position.set(o.x,UY+(q?abs(sin(now*4))*.25:0),o.z);o.g.rotation.set(t?-.25:0,o.yaw,t?sin(now*40)*.08:0);o.L.rotation.x=h?-2.600+h*2.600:sin(now*1.400)*.1;o.R.rotation.x=sin(now*1.400+1)*.1;blob(o.x,UY,o.z,1.100)}
function smSieg(){SMU.on=null;for(const k of KOH)k.on=0;inc('uboss');gain(150);SFX.up();confetti(SMU.x,UY+3,SMU.z,80,6);act('usm');
 if((S.uk|0)===6)rede('Schmutzli',['Halt! Genug! … Weisst du eigentlich, wie das ist?','Santa bekommt Güetzli und Milch. Ich bekomme Russ. Seit zwölfhundert Jahren.','Der Artigmacher war nur … wenn alle artig wären, müsste ich keine Kohle mehr verteilen. Dann hätte ich Ferien.','Auf der Artig-Liste war ich nie. Ich habe nachgeschaut. Jedes Jahr.'],()=>{hearts(SMU.x,UY+3.500,SMU.z,8);toast('Zurück zu Nulli.')})}

// ───────── Nulli und die Geschichte ─────────
const NUL=(()=>{const q=neuU('w',[[NULP[0],NULP[1]],[NULP[0]+.01,NULP[1]]],.001);UL.pop();q.g.scale.setScalar(.95);const k=mesh(merge([[RBX(1.300,.1,1.300),'#c98f52',M4(0,0,0)],...[-1,1].flatMap(s=>[[RBX(.08,.75,1.300),'#c98f52',M4(s*.62,.38,0)],[RBX(1.300,.75,.08),'#b07a42',M4(0,.38,s*.62)]])]),FAB);k.position.set(UX+NULP[0],UY+.04,UZ+NULP[1]);UG.add(k);const ru=label('!','#ffc22e');ru.scale.set(7,1.400,1);UG.add(ru);return{q,ru,x:UX+NULP[0],y:UY,z:UZ+NULP[1]}})();
addS({t:0,x:NUL.x,z:NUL.z,hx:.7,hz:.7,c:1,s:0,y0:UY,y1:UY+.8,th:1});
const uW=q=>[UX+q[0],UZ+q[1]];
const UKA=[
 {t:'Unter dem Baum',o:()=>uW(NULP),h:'In der grossen Halle flüstert ein Karton. Rede mit ihm.'},
 {t:'Dienstkleidung',k:'uagt',n:1,o:()=>uW([-8,0]),a:['Psst! Hier! Im Karton! Ich bin Nulli. Wichtel Nummer null. Offiziell gibt es mich nicht.','Du bist im Unartigen-Amt. Oben basteln sie. Hier unten wird aufgeschrieben, wer klapst.','Und dich haben sie auf Platz eins. Glückwunsch. Das ist schlecht.','Schleich dich von hinten an einen Agenten und klaps ihn. Er verliert vor Schreck die Uniform. Das ist bekannt.'],h:'Klaps einen Agenten von hinten. Von vorne ruft er die Zentrale.'},
 {t:'Akteneinsicht',k:'uakt',n:5,o:()=>uW([8,20.500]),a:['Steht dir gut. Du siehst aus wie ein Pinguin im Anzug. Also wie ein Pinguin.','In Uniform beachten sie dich nicht. Ausser du klapst vor ihren Augen.','Geh ins Archiv im Süden und lies fünf Akten. Irgendetwas Grosses läuft hier. Es heisst «Artigmacher».'],h:'Lies im Archiv fünf Akten.'},
 {t:'Einer zu viel',k:'uklo',n:3,o:()=>uW([25.700,0]),a:['«Mitternacht. Ein Knopfdruck. Alle artig. Für immer.» Keine Klapse mehr?! Auf der ganzen Welt?!','Wir brauchen Ablenkung. Geh nach Osten, zu den Ersatz-Santas.','Ja, Ersatz. Glaubst du, einer allein schafft zwei Milliarden Kamine? Der im Sessel oben ist Nummer sieben. Der schläft seit 1962.','Klaps drei Röhren auf. Den Rest machen die Santas selber.'],h:'Klaps drei Santa-Röhren auf.'},
 {t:'Eine kleine Runde',k:'urun',n:1,o:()=>uW([-35,0]),a:['Hörst du das? Ho ho ho aus allen Ecken. Herrlich.','Jetzt müssen wir wissen, wo die Leitungen durchgehen. Das Kohlengleis führt einmal rundherum.','Die Lore steht im Westen. Ein Stück Gleis fehlt. Mit genug Tempo merkt man es kaum.'],h:'Fahr mit der Lore eine ganze Runde. Vor der Lücke im Osten musst du schnell sein.'},
 {t:'Verlorene Kugeln',k:'ukug',n:4,o:()=>uW([0,-23]),a:['Du hast Kohle im Schnabel. Nein, links.','Der Artigmacher läuft mit Schneekugeln. Vier Stück, reiner Weihnachtsfrieden. Ohne die ist er nur ein grosser Toaster.','Sie schweben im Norden in der Schwebekammer. Fass nichts an. Ausser den Kugeln. Fass die Kugeln an.'],h:'Fang vier Schneekugeln in der Schwebekammer. Springen steigt, Ducken sinkt.'},
 {t:'Schmutzli',k:'uboss',n:1,o:()=>uW(SMO),a:['Vier Kugeln! Jetzt ist der Artigmacher ein Toaster!','Er hat es gemerkt. Der Chef. Santas Gehilfe. Der, der nie auf den Karten abgebildet ist: Schmutzli.','Er wartet bei der Kohle, im Südwesten. Er wirft damit. Aber Kohle fliegt in beide Richtungen, wenn du verstehst.'],h:'Fordere Schmutzli heraus und klaps ihm fünf Kohlen zurück.'},
 {t:'Betriebsferien',o:()=>uW(UKNO),a:['Er wollte nur FERIEN? Zwölfhundert Jahre, und niemand hat gefragt?','Ich habe ihn auf die Artig-Liste gesetzt. Mit Kugelschreiber. Das gilt.','Er hat geweint. Es wurde sehr schmutzig. Da, seine alte Kapuze. Er strickt sich eine neue.','Das Amt gehört jetzt uns. Drück ruhig den Knopf. Drück ihn oft. Ich bleibe im Karton. Es ist ein guter Karton.'],h:'Das Amt hat Betriebsferien. Der rote Knopf funktioniert noch.'}];
const uC=()=>UKA[S.uk|0]||UKA[0],uN=()=>{const k=uC();return k.k?min(k.n,max(0,(S.s[k.k]||0)-(S.ub|0))):0},uF_=()=>{const k=uC();return!!k.k&&uN()>=k.n},uK_=k=>uC().k===k&&(S.s[k]||0)-(S.ub|0)<=uC().n;
function uGo(n){S.uk=n;const k=UKA[n];S.ub=k.k?S.s[k.k]||0:0;dirty=true;toast(k.t,1);setTimeout(()=>{if(S.uk===n)toast(k.h)},900)}
const uZiel=()=>uF_()?uW(NULP):uC().o(),uText=()=>{const k=uC();return['Unartigen-Amt, Kapitel '+((S.uk|0)+1)+': '+k.t,uF_()?'Geschafft. Jetzt zum Karton in der grossen Halle.':k.h+(k.n>1?' '+uN()+' von '+k.n+'.':'')]};
function nulRede(){const n=S.uk|0;P.yaw=atan2(NUL.x-P.x,NUL.z-P.z);if(n===0||n<7&&uF_()){gain([30,60,90,90,90,90,250][n]);hearts(NUL.x,UY+2,NUL.z,6);rede('Nulli',UKA[n+1].a,()=>{uGo(n+1);if(n===1)0;if(n===6){S.pts+=3;inc('uende');toast('Drei Fähigkeitspunkte');confetti(P.x,P.y+2,P.z,90);ziehAn(21)}});return}
 if(n<7){const k=uC();rede('Nulli',[k.h,...(k.n>1?[uN()+' von '+k.n+'. Ich mache Striche an die Kartonwand.']:[])]);return}
 rede('Nulli',[pick(['Offiziell gibt es mich immer noch nicht. Ich geniesse es.','Nummer zwölf hat gestern den Schlitten gesucht. Im Kühlschrank.','Schmutzli strickt. Es sollen Socken werden. Es hat fünf Ärmel.'])])}
const AKTN=['«Gustav, Pinguin. Trägt Mantel. Behauptet, ein Gemeindepräsident zu sein. Wurde gewählt.»','«Kuh, Name Berta. Surft ohne Bewilligung.»','«Santa Nr. 7. Schläft seit 1962. Nicht wecken. Er glaubt, es sei 1962.»','«Grosi Klaps. 11 000 Klapse. Akte zu schwer, siehe Lastwagen.»','«Möwe, unbekannt. 312 Glacen. Reuelos.»','«Wachtmeister Watsch. Hat 1987 eine Büroklammer mitgenommen. Weint heute noch.»','«Projekt ARTIGMACHER. Mitternacht. Ein Knopfdruck. Alle artig. Für immer. Gezeichnet: Sch.»','«Nulli, Wichtel. Existiert nicht. Isst trotzdem sehr viel.»'];
const aktZ=UAKT.map(()=>-99);
function aktLes(i){aktZ[i]=now+40;SFX.rip();inc('uakt');gain(8);rede('Akte '+(100+i*37),[(S.uk|0)===2&&uN()>=5?AKTN[6]:AKTN[i]],()=>{if(uK_('uakt'))toast('Akte '+uN()+' von 5')})}

// ───────── Luke unter dem Christbaum und der Weg hinaus ─────────
const UBAU=PROP.findIndex(p=>p.k==='t'),LUK=mesh(merge([[cyl(.95,.95,.05,24),'#33364c',M4(0,.03,0)],[cyl(.78,.78,.05,24),'#8f98a8',M4(0,.06,0)],[new T.TorusGeometry(.2,.035,8,18),'#ffd23d',M4(0,.11,.3,PI/2)],...[0,1,2,3].map(i=>[RBX(.12,.03,.12),hdr(3,.4,.2),M4(cos(i*PI/2+.8)*.86,.07,sin(i*PI/2+.8)*.86)])]),FAB);LUK.position.set(PROP[UBAU].x,FY,PROP[UBAU].z);LUK.visible=false;factoryG.add(LUK);
const lukOk=()=>PROP[UBAU].br>0&&hypot(P.x-PROP[UBAU].x,P.z-PROP[UBAU].z)<2.300&&abs(P.y-FY)<1.500;
function uRein(){SFX.gate();SFX.whoosh();const neu=!S.s.uda;inc('uda');fade(()=>{P.x=UX+6;P.z=UZ+9.500;P.y=UY+7.500;P.vx=0;P.vz=0;P.vy=-3;P.pitch=P.roll=0;P.ride=null;P.yaw=atan2(-1,-1.500);camYaw=P.yaw;camInit=false;P.tu=0;P.safe=now+7;P.ujT=now+9;toAir(0);if(neu){gain(60);setTimeout(()=>toast('Das ist nicht auf der Karte.',1),900)}})}
function uHoch(){SFX.rakete();SFX.oerk();inc('ukam');fade(()=>{P.uj=null;P.x=FC[0]-9;P.z=FC[1]-3.600;P.y=FY+13;P.vx=2;P.vz=9;P.vy=17;P.pitch=P.roll=0;P.yaw=0;camYaw=0;camInit=false;toAir(1.300);P.safe=now+3;puff(P.x,P.y,P.z,60,4,6);toast('Aus dem Kamin geklapst!',1)})}

// ───────── Klapsen, Taste E, Ereignisse ─────────
const uNah=(o,R)=>{const dx=o.x-P.x,dz=o.z-P.z,d=hypot(dx,dz);return d<R&&abs(o.y-P.y)<2.600&&(d<1||(dx*sin(P.yaw)+dz*cos(P.yaw))/d>.2)};
function slapU(){if(!inU(P.x,P.y,P.z))return false;
 if(smParry())return true;const l=(o)=>{const x=o.x-P.x,z=o.z-P.z,d=hypot(x,z)||1;return[r2(x/d),r2(z/d)]};
 let b=null,bd=2.700;for(const o of[...UL,...KLO.filter(k=>k.auf>now)]){const d=hypot(o.x-P.x,o.z-P.z);if(d<bd&&!(now-o.fl<4)&&uNah(o,2.700)){bd=d;b=o}}
 if(b){if(b.k==='s'){act('uks',b.i,...l(b));inc('uhoho');gain(6);kette('Santa');return true}
  if(b.k==='a'){const v=l(b),hin=v[0]*sin(b.yaw)+v[1]*cos(b.yaw)>.15&&!b.hf;act('usl',b.i,...v);if(hin){inc('uagt');gain(14);if(!S.s.uanz||(S.uk|0)===1&&S.wear!==20){inc('uanz');ziehAn(20,'Dienstkleidung! Passt wie angegossen.')}else kette('Von hinten')}else{gain(6);sag_(b,'Zentrale! Er klapst von VORNE!',2.200)}
   if(P.uj&&P.uj.i===b.i)P.uj=null;for(const o of UL)if(o!==b&&o.k==='a'&&hypot(o.x-P.x,o.z-P.z)<11&&!(now-o.fl<4)&&(P.x-o.x)*sin(o.yaw)+(P.z-o.z)*cos(o.yaw)>0){P.uv=now+9;break}return true}
  act('usl',b.i,...l(b));gain(6);kette('Wichtel');sag_(b,pick(['Endlich Pause!','Au! Danke!','Das melde ich dem Betriebsrat!']),2);inc('uwi');return true}
 for(const k of KLO)if(k.auf<now&&uNah({x:k.hx,y:UY,z:k.hz},2.900)){act('ukl',k.i);inc('uklo');gain(15);if(uK_('uklo'))toast('Santa '+uN()+' von 3',1);else toast('Santa Nummer '+(k.i<6?k.i+1:k.i+2)+' ist wach.');return true}
 if(uNah(SMU,3)&&!SMU.on){SFX.slap();SMU.hit=now;const v=l(SMU);if((S.uk|0)>6){sag_(SMU,'Hihi. Das kitzelt.',3.400);hearts(SMU.x,UY+3.500,SMU.z,4);inc('usmk')}else{sag_(SMU,'Unartig!',3.400);SMU.h=now;setTimeout(()=>{if(inU(P.x,P.y,P.z))hitMe(-v[0],-v[1],13,'Schmutzli')},260)}return true}
 if(uNah(NUL,2)){SFX.slap();sag_(NUL,pick(['Au! Ich existiere doch gar nicht!','Klopf wenigstens an!']),1.900);return true}
 if(hypot(P.x-UX,P.z-UZ)<4.300){SFX.slap();SFX.crash();U_.luft=now+1.200;inc('umat');shake=max(shake,.15);if(now>(U_.mt||0)){U_.mt=now+5;toast(pick(['Fehler 404: Artigkeit nicht gefunden.','+1 Unartig-Punkt. Mindestens.','Bitte nicht hauen. Gezeichnet: der Apparat.']))}return true}
 return false}
function uCtx(){const m=P.mode;if(m===48)return{t:'uraus',f:()=>P.lx=1};if(m===49||m===50)return null;if(m>1)return undefined;
 if(!inU(P.x,P.y,P.z)){if(P.mode<2&&lukOk())return{t:'luke',f:uRein};return undefined}
 if(hypot(P.x-NUL.x,P.z-NUL.z)<3)return{t:'rede_',k:'n',f:nulRede};
 if(hypot(P.x-UX-UKNO[0],P.z-UZ-UKNO[1])<2)return now<U_.bis?null:{t:'knopf',f:()=>act('ubt',U_.p=(U_.p===undefined?floor(Math.random()*6):(U_.p+1+floor(Math.random()*4))%6))};
 if(hypot(P.x-UX-UKAM[0],P.z-UZ-UKAM[1]+.8)<1.900)return{t:'kamin',f:uHoch};
 if(hypot(P.x-UX+35.500,P.z-UZ)<3.200)return{t:'ulor',f:lorLos};
 for(const[i,q]of UAKT.entries())if(aktZ[i]<now&&hypot(P.x-UX-q[0],P.z-UZ-q[1])<1.900)return{t:'akte',k:i,f:()=>aktLes(i)};
 if((S.uk|0)>5&&!SMU.on&&hypot(P.x-SMU.x,P.z-SMU.z)<6.500)return{t:'ukamp',f:smLos};
 return null}
function uModes(dt,wx,wz,mv){const m=P.mode;if(m===48)lorTick(dt,mv);else if(m===49)zgTick(dt,wx,wz,mv);else{P.vx=P.vy=P.vz=P.sp=0;P.y=UY}}
// Russwolke: der Klaps erwischt auch, wer danebensteht. Überall
function russ(){const v=rk('russ');if(!v||P.mode>1||now<(P.ruW||0))return;const R=2.200+v*.8;let n=0;const x=P.x+sin(P.yaw),z=P.z+cos(P.yaw),hau=(L,ev)=>{for(const o of L){if(n>v)break;if(now-(o.fl||-99)<4||o.fl>now||o.k==='c'||o.kl||abs(o.y-P.y)>2)continue;const dx=o.x-x,dz=o.z-z,d=hypot(dx,dz)||1;if(d<R){n++;act(ev,o.i,...(ev==='usl'?[]:[o.k==='k'?6:5]),r2(dx/d),r2(dz/d))}}};
 if(inU(P.x,P.y,P.z))hau(UL,'usl');else if(P.z>LZW&&!vBord())hau(LEU_S,'lsk');else if(strand())hau(BP,'srk');if(n){P.ruW=now+1.500;inc('uruss');for(let i=0;i<12;i++)puff(x+cos(i)*R*.5,P.y+.6,z+sin(i)*R*.5,2,2,1.500);if(n>1)toast('Russwolke × '+n,1)}}
const ev15=onEvent;onEvent=(e,by)=>{const[k,a,b,c]=e,my=by===NET.me;
 if(k==='usl'){const o=UL[num(a,0,UL.length-1)|0];if(now-o.fl>3)uFlieg(o,num(b,-1,1),num(c,-1,1))}
 else if(k==='uks'){const o=KLO[num(a,0,KLO.length-1)|0];if(o.auf>now&&now-o.fl>3)uFlieg(o,num(b,-1,1),num(c,-1,1))}
 else if(k==='ukl'){const o=KLO[num(a,0,KLO.length-1)|0];if(o.auf>now)return;o.auf=now+100;o.ab=now;sfxAt('crash',o.hx,o.hz);sfxAt('ho',o.hx,o.hz);puff(o.hx,UY+2,o.hz,30,4,4);if(inU(P.x,P.y,P.z))sag_(o,'Ho ho … wo bin ich?',2.200)}
 else if(k==='ubt')knopf(a,my)
 else if(k==='uhf'){const h=HAUF[num(a,0,HAUF.length-1)|0];if(h.w>now)return;h.w=now+30;const q=h.g.position;if(inU(P.x,P.y,P.z)){confetti(q.x,q.y+1,q.z,30,5);sfxAt('crash',q.x,q.z)}if(my){inc('uram');gain(5);kette('Geschenk')}}
 else if(k==='upp'){const o=UL[num(a,0,UL.length-1)|0],x=num(b,-150,150),z=num(c,-150,150);o.fl=now-1;o.bx=o.x;o.bz=o.z;o.R=0;o.dx=o.dz=0;PAP.position.set(x,UY,z);PAP.t=now+5;if(my){toast('Er hat einen Pappkameraden verhaftet!',1);SFX.up()}}
 else if(k==='usm'){if(inU(P.x,P.y,P.z)&&!my){toast('Schmutzli gibt auf!',1);confetti(SMU.x,UY+3,SMU.z,60,6)}}
 else ev15(e,by)};
const PAP=mesh(merge([[LOFT([[0,.62,.05,0],[.5,.78,.05,0],[.9,.6,.05,0],[1.150,.46,.05,0],[1.300,.1,.05,0]],14).rotateX(-PI/2),'#c98f52'],[RBX(.42,.6,.03),'#f4e6c8',M4(0,.45,.03)],...[-1,1].map(s=>[sph(8,6),'#14101c',M4(s*.1,1,.04,0,0,0,.04,.05,.02)]),[RBX(.14,.06,.05),'#ff9d3a',M4(0,.88,.05)]]),SHINY);PAP.t=0;PAP.visible=false;UG.add(PAP);

// ───────── Aussehen, Licht, Karte, Takt ─────────
const uPack=()=>P.uj?[P.uj.i,r2(P.uj.x),r2(P.uj.z),r2(P.uj.yaw)]:null;
function uPose(o,m,s,pt){const u=o.u;if(m===48&&!u.lor){u.lor=mesh(LORG,FAB);o.add(u.lor)}if(u.lor){u.lor.visible=m===48;if(m===48){u.lor.scale.setScalar(1/s);u.lor.position.set(0,-.32/s,0);u.L.rotation.set(0,0,1.900+sin(now*9)*.3);u.R.rotation.set(0,0,-1.900-sin(now*9)*.3)}}
 if(m===49){u.L.rotation.set(0,0,1.200+sin(now*3)*.4);u.R.rotation.set(0,0,-1.200-sin(now*3+1)*.4)}
 const br=now<U_.bis&&U_.art===1&&inU(o.position.x,o.position.y,o.position.z);if(br||u.br9){u.br9=br;u.tilt.scale.set(br?1.700:1,br?.7:1,br?1.700:1)}}
let uDr=false;
function uAmb(){const c=cam.position,d=inU(c.x,c.y,c.z);if(d!==uDr){uDr=d;factoryG.visible=!d}UG.visible=d;if(!d)return;const k=now<U_.bis?U_.art:-1;hemi.intensity=.85;sun.intensity=0;scene.environmentIntensity=.22;scene.fog.near=70;scene.fog.far=420;watU.ff.value.set(70,420);U.wet.value=0;water.visible=false;
 if(k===0){hemi.color.setHSL((now*.45)%1,.9,.6);hemi.intensity=2.200+sin(now*13)*.7}else if(k===3){hemi.color.set('#ff3a2a');hemi.intensity=1+1.400*abs(sin(now*4))}else hemi.color.copy(HEM0)}
const HEM0=hemi.color.clone();
function uMap(){const k=document.createElement('canvas');k.width=k.height=208;const x=k.getContext('2d'),f=208/96,X=v=>(v/96+.5)*208,r=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(X(a),X(b),w*f,h*f)};x.fillStyle='#14121f';x.fillRect(0,0,208,208);r(-43,-40,86,80,'#6a6f88');r(-43,-40,26,80,'#6b5648');r(17,-40,26,80,'#7a5560');r(-17,-40,34,26,'#535c8c');r(-17,14,34,26,'#5d7a66');
 for(const s of[-1,1])for(const t of[-1,1]){r(s*17-.6,t>0?3.500:-29.500,1.200,26,'#24263a');r(s>0?3.500:-17,t*14-.6,13.500,1.200,'#24263a')}x.fillStyle='#ff9daa';for(const[a,b]of UTUB){x.beginPath();x.arc(X(a),X(b),2.600,0,TAU);x.fill()}x.fillStyle='#17141f';x.beginPath();x.arc(X(-27),X(-14),11,0,TAU);x.fill();x.fillStyle='#e2263f';x.beginPath();x.arc(104,104,7,0,TAU);x.fill();x.strokeStyle='#9fd8ff';x.lineWidth=2.500;x.beginPath();x.arc(X(0),X(-23),16,0,TAU);x.stroke();x.strokeStyle='#e9d9b0';x.lineWidth=2;x.setLineDash([5,3]);x.beginPath();UGL.p.forEach((q,i)=>x[i?'lineTo':'moveTo'](X(q[0]),X(q[1])));x.closePath();x.stroke();return k}
function uTick(dt){vTick(dt);staTick(dt);cityTick(dt);for(const r of remotes.values())if(r.o)cityPose(r.o,r.mode,r.sp,r.pitch,r.roll);if(avatar&&play)cityPose(avatar,P.mode,P.sp,P.pitch,P.roll);for(const r of remotes.values()){const a=NET.room&&NET.room.peers().find(p=>p.peer===r.id)?.presence?.um;r.um=Array.isArray(a)?[num(a[0],0,UL.length-1)|0,num(a[1],-110,0),num(a[2],-150,-50),num(a[3],-9,9)]:null;if(r.o)uPose(r.o,r.mode,SCALE[r.o.u.st],r.pitch)}
 if(avatar)uPose(avatar,play?P.mode:0,scl(),P.pitch);
 // Oben: unter dem Christbaum klopft es
 const b=PROP[UBAU];LUK.visible=b.br>0;if(play&&!S.s.uda&&!(b.br>0)&&hypot(P.x-b.x,P.z-b.z)<6&&abs(P.y-FY)<2&&now>(U_.kl||0)){U_.kl=now+9;SFX.klopf();puff(b.x,FY+1.200,b.z,6,1.500,1);if(P.z>b.z-20&&Math.random()<.5)sag_({x:b.x,y:FY,z:b.z},pick(['Hallo?','Psst!','… wer da?']),1.800)}
 if(play&&P.mode>47&&P.mode<51&&!inU(P.x,P.y,P.z))P.mode=0;
 if(play&&P.uj&&!inU(P.x,P.y,P.z))P.uj=null;
 if(!UG.visible&&!(play&&inU(P.x,P.y,P.z)))return;
 const auf=uLeute(dt);if(play&&inU(P.x,P.y,P.z)){if(auf>=6&&!U_.auf0){U_.auf0=1;inc('ustau');gain(50);toast('Santa-Stau!',1);SFX.ho()}if(auf<3)U_.auf0=0;uJagd(dt);if((P.mode<2||P.mode===4)&&zgAn()){P.mode=49;P.launch=false;P.tp=P.tr=0;P.vy=max(P.vy,1.500);SFX.whoosh();inc('uschw')}}
 zgDinge(dt);smTick(dt);for(const h of HAUF)h.g.visible=h.w<now;PAP.visible=PAP.t>now;LOR0.visible=P.mode!==48;KNO.scale.y=now<U_.bis?.35:1;
 if(now>SCHI_U.t){SCHI_U.t=now+1.500;schirme()}
 const q=NUL.q,d=hypot(P.x-NUL.x,P.z-NUL.z),h=d<9?1:.35;q.g.visible=true;q.g.position.set(NUL.x,UY+lerp(q.hh||0,h*.45,.1)-.4,NUL.z);q.hh=lerp(q.hh||0,h*.45,.1);q.g.rotation.y=d<14?atan2(P.x-NUL.x,P.z-NUL.z):sin(now)*.8;q.p[2].visible=q.p[3].visible=false;q.p[0].rotation.set(PI,0,.5+(d<9?sin(now*9)*.3:0));q.p[1].rotation.set(0,0,-.3);const kann=!(S.uk|0)||(S.uk|0)<7&&uF_();NUL.ru.visible=kann;NUL.ru.position.set(NUL.x,UY+2.500+sin(now*4)*.12,NUL.z);
 if(play&&!(S.uk|0)&&d<16&&d>3&&now>(U_.fl||0)){U_.fl=now+6;sag_(NUL,pick(['Psst! Hier drüben!','Ich bin ein ganz normaler Karton.','Komm her! Unauffällig!']),1.900)}}
const DISC_U=[()=>S.s.uda,()=>S.s.uagt,()=>S.s.uakt,()=>S.s.uklo,()=>S.s.ustau,()=>S.s.urun,()=>S.s.uluck,()=>S.s.ukug,()=>S.s.uknopf>3,()=>S.s.uhaft,()=>S.s.uboss,()=>S.s.ukam,()=>S.s.upapp,()=>S.s.uruss,()=>S.s.usmk];
