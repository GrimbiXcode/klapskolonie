// ───────── Flughafen: Einrichtung des Terminals ─────────
const FANZ=(()=>{const k=document.createElement('canvas');k.width=1024;k.height=512;const tx=new T.CanvasTexture(k);tx.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(9,4.500),new T.MeshStandardMaterial({map:tx,emissiveMap:tx,emissive:'#fff',emissiveIntensity:.55,roughness:.6}));m.scale.setScalar(.88);m.position.set(FTMX-7.600,FLY+FU+3.100,FTZ-31.700);FLk.add(m);return{k,x:k.getContext('2d'),tx,s:'',m}})();
const FZEI=[['Rundflug','1',''],['Tokio','2','nie'],['Dubai','3','aufgemalt'],['Sydney','3','kopfüber'],['Zürich','-','nicht gefunden'],['Rundflug','1','ausgebucht'],['Rundflug','1','sehr beliebt']];
function flAnz(){const ph=flPh(),r=ph==='gate'?'bereit':ph==='board'?'Boarding '+max(0,ceil(FLB-(ck()-FLU.t0)))+' s':'gestartet',q=(S.fk|0)>4?floor(ck()*2)%40:-1,s=r+q+(APE.k===0?'g':'');if(s===FANZ.s)return;FANZ.s=s;const{x,k,tx}=FANZ;x.fillStyle='#14182b';x.fillRect(0,0,1024,512);x.font='44px "Lilita One",sans-serif';x.textBaseline='middle';x.fillStyle='#ffc22e';x.fillText('Abflug',36,42);x.fillText('Gate',480,42);x.fillText('Status',640,42);
 FZEI.forEach((z,i)=>{const y=106+i*58;x.fillStyle=i%2?'#1b2140':'#222a50';x.fillRect(24,y-26,976,52);x.fillStyle='#fff';let n=z[0];if(i===1&&q>=0)n=q<8?'TOK'.slice(0,1+floor(q/3)):q<12?'T#K?RO':'TOKORO';if(i===3&&q>=0)n=q%8<7?'DRUNTEN':'NETNURD';x.fillText(n,36,y+2);x.fillText(i===3&&q>=0?'2':i||APE.k!==0?z[1]:APE.t<19?'3':'1',500,y+2);x.fillStyle=i?'#ff9a6a':'#7df0a0';x.fillText(i?(i===1||i===3)&&q>=0?'bereit':z[2]:r,640,y+2,340)});tx.needsUpdate=true}
const FKIO=[FTMX+8,FTZ-45],FFUN=[FTMX+6,FTZ+48],FZOL=[FTMX+0,FTZ-12],FMIK=[FTMX-9.600,FTZ-20],FSTU=[];
bau(()=>{const W='#f4f6fa',N='#1d2a52',R='#d8322f',G='#8f99b3',H_='#a9733f',Y='#ffc22e';kFrame(FTMX,FLY,FTZ,0);const o=FU;
 // Schalter
 for(const z of[-29,-20,-15,-10]){kBox(9,o,z,.9,1.100,3.200,z===-20?R:N,1);kBox(8.900,o+1.100,z,1.200,.1,3.400,W,1);kBox(8.900,o+1.200,z+1,.1,.5,.7,'#14101c',0)}kBox(11.600,o+1.800,-19,.2,1.600,24,R,0);
 // Kontrolle: Wand mit Durchgang und Röntgen
 kBox(-7.700,o,-32,8.400,2.600,.24,W,1);kBox(5.600,o,-32,6,2.600,.24,W,1);kBox(11.400,o,-32,1.200,2.600,.24,W,1);for(const s of[-1,1])kBox(s*1.700-.500,o,-32,.35,2.900,.9,G,1);kBox(-.5,o+2.900,-32,3.750,.35,.9,G,0);kP('box',M4(-.5,o+3.070,-31.500,0,0,0,1.200,.16,.05),hdr(3,.5,.3));
 for(const s of[-1,1])kBox(9.600+s*1.150,o+.3,-49,.2,1.900,6,G,1);kBox(9.600,o+2.200,-49,2.500,.2,6,G,0);kBox(8.350,o+1.300,-49,.1,.7,1.200,hdr(.2,1.200,2),0);
 // Fotoautomat
 kBox(-10.700,o,13,1.800,2.700,2.400,'#7a5cff',1);kBox(-9.780,o+.5,12.400,.06,1.300,.9,'#14101c',0);kP('sph 10 7',M4(-9.720,o+2.250,13,0,0,0,.24),hdr(3,2.900,2.200));
 // Duty-free: ein einziges, riesiges Dreieck
 kBox(8,o,-57.500,7,.4,6,H_,1);for(const s of[0,1,2])kP('cyl 3 1',M4(6+s*2,o+1.500,-58,PI/2,0,s,1.500,.7,1.500),['#ffd23d','#f0a81e','#e8364f'][s]);kBox(8,o,-54,4,1,.8,Y,1);
 // Gate-Tische
 for(const z of[-40,0,40]){kBox(-50,o,z-3,1.800,1.100,.8,N,1);kBox(-50,o+1.100,z-3,2,.08,1,W,1)}
 // Bänke, Pflanzen
 for(const z of[-8,16,24,32,48,56])for(const x of z>10?[-8,-2,9]:[-8]){if(z===16&&x===-8||z===-8&&0)continue;kBox(x,o+.42,z,3.200,.12,.7,N,1);kBox(x,o+.55,z+.34,3.200,.6,.1,N,0);for(const s of[-1,1])kBox(x+s*1.300,o,z,.12,.42,.6,G,0)}
 for(const[x,y,z]of[[-11,o,28],[-11,o,-27],[2.600,o,62],[11,.06,10],[-11,.06,-14],[11,.06,-8]]){kCyl(x,y,z,.45,.6,'#c96a3a',12,1.200,1);for(let i=0;i<6;i++)kP('sph 8 6',M4(x+cos(i)*.35,y+1.150+i*.1,z+sin(i*1.900)*.35,0,i,.6,.16,.6,.3),'#2f9a4c')}
 // Unten: Technik hinter der Wand
 kBox(-8,.06,-21,8,4.800,.24,W,1);kBox(6,.06,-21,12,4.800,.24,W,1);kBox(-2,3.900,-21,4,.960,.24,W,1);
 for(let i=0;i<7;i++)kCyl(-10.500+i*3.300,0,-61,.3,4.900,i%2?Y:G,8,1,1);
 for(const[x,z]of FHEB){kBox(x-FTMX,.06,z-FTZ,.5,.9,.5,G,1);kP('box',M4(x-FTMX,1,z-FTZ,0,0,.4,.1,.9,.1),R);kP('sph 8 6',M4(x-FTMX-.37,1.900,z-FTZ,0,0,0,.18),Y)}
 // Karussell, Zoll, Fundbüro
 kP('cyl 28 1',M4(-1,.3,33,0,0,0,5.300,.6,3.700),'#2b2f42');kP('cyl 28 1',M4(-1,.5,33,0,0,0,3.500,1,2.200),G);kCyl(-1,.06,33,2.200,1.100,G,20,1,1);
 kBox(0,.06,-12,4,1,.9,'#3b4a2f',1);kBox(0,1.060,-12,4.200,.1,1.100,W,1);kBox(6.500,.06,46,.9,1.100,6,H_,1);for(let i=0;i<4;i++)for(let j=0;j<3;j++)kBox(10.900,.06+j*1.200,42+i*3,1.200,1,1.800,FKOC[(i+j)%5],j?0:1);
},HFM,FLk);
flSch('CHECK-IN',9,1.200,FTMX+11.400,FLY+FU+2.600,FTZ-19,-PI/2,'','#fff',.8);flSch('Sicherheitskontrolle. Es piepst immer.',7,.55,FTMX-.5,FLY+FU+3.600,FTZ-31.500,0,Y_(),'#1d2433',.62);
flSch('PASSFOTO: 1 Klaps',2.200,.4,FTMX-9.750,FLY+FU+2.950,FTZ+13,PI/2,'#7a5cff','#fff',.6);flSch('DUTY FREE: nur Dreiecke',6,.7,FTMX+8,FLY+FU+3.300,FTZ-53.500,0,'#e8364f','#fff',.62);
flSch('Technik. Zutritt nur für Gepäck.',6,.6,FTMX-2,FLY+4.300,FTZ-20.800,0,'#ffc22e','#1d2433',.6);flSch('ZOLL',3,.6,FTMX,FLY+.6,FTZ-11.500,0,'','#fff',.8);flSch('GEPÄCKAUSGABE',8,.9,FTMX-1,FLY+3.900,FTZ+38,0,'#1d2a52','#fff',.7);flSch('GEPÄCKAUSGABE',8,.9,FTMX-1,FLY+3.900,FTZ+37.900,PI,'#1d2a52','#fff',.7);
flSch('FUNDBÜRO: Alles gefunden ausser Ihnen',6,.55,FTMX+6,FLY+1.700,FTZ+46,-PI/2,'#fff6ea','#1d2433',.55);for(const[z,t]of[[-40,'Gate 1'],[0,'Gate 2'],[40,'Gate 3']])flSch(t,4,.8,FTMX-11.700,FLY+FU+4,FTZ+z,PI/2,'#ffc22e','#1d2433',.75);
{const m=textP('',1.100,1.100,'#14101c','#fff');m.position.set(FTMX-9.740,FLY+FU+1.250,FTZ+13.600);m.rotation.y=PI/2;m.scale.setScalar(.75);FLk.add(m);flFotoM.m=m}
function Y_(){return'#ffc22e'}
const FFUND=['Drei Regenschirme, ein Gebiss, ein Cello. Nichts davon gehört dir.','Ein Fisch! Ob er dir gehört, ist jetzt egal.','Dein Selbstvertrauen. Es lag unter dem Cello.','Ein linker Schuh. Wir hatten gestern den rechten.'];
function flRaumSlap(){if(flD(...FKIO.map((v,i)=>v-(i?9:0)),FLY+FU)<3.600&&!(P.fhd>now)){P.fhd=now+20;SFX.slap();SFX.eat();S.en=min(magen(),S.en+25);inc('fhdieb');P.fzo=now+14;dirty=true;toast('Dreieck geklaut. Zumstein hat es gesehen.',1);return true}return false}
function flRaumCtx(o){if(flD(FTMX+8,FTZ-53,o)<2.400)return P.fhd>now?null:{t:'fhkauf',f:()=>{if(flZahl(3)){P.fhd=now+8;S.en=min(magen(),S.en+60);SFX.eat();inc('fhdrei');toast('Ein Dreieck, so gross wie du. Zollfrei!',1)}}};
 if(flD(FFUN[0]-1,FFUN[1])<2.600)return P.fhf>now?null:{t:'fhfund',f:()=>{P.fhf=now+30;const i=floor(Math.random()*4);if(i===1){S.fi=min(capFi(),(S.fi|0)+1);dirty=true}SFX.gate();inc('fhfund');gain(5);toast(FFUND[i])}};
 if(flD(-352,572)<2.900)return P.fhs>now?null:{t:'fhschr',f:()=>{P.fhs=now+20;SFX.klick();inc('fhschr');gain(5);toast(pick(['Eine Schraube bleibt übrig. Das tut sie immer.','Die Schraube passt nirgends. Oder überall.','Du legst sie zurück. Sicher ist sicher.']))}};
 if(flD(...FZOL)<3)return P.fhz>now?null:{t:'fhzoll',f:()=>{P.fhz=now+25;SFX.stempel?SFX.stempel():SFX.klick();inc('fhzoll');gain(4);toast(pick(['Nichts zu verzollen? Das macht zwei Formulare.','Du verzollst dich selbst. Einfuhr eines Pinguins: bewilligt.','Zumstein ist oben. Bitte warten Sie seit gestern.']))}};
 if(flD(FMIK[0]-(-2),FMIK[1],o)<2)return P.fhm>now?null:{t:'fhsitz',f:()=>{P.fhm=now+15;SFX.gong();setTimeout(()=>SFX.oerk(),900);inc('fhdurch');gain(5);toast('«ÖRK.» Das ganze Terminal sucht den Pinguin.')}};
 return undefined}
const flZahl=n=>{const c=CY();if(c.g<n){SFX.no();toast('Dafür fehlen dir Stäbli. '+n+' brauchst du.');return false}c.g-=n;dirty=true;SFX.kasse();return true};
function flRaumTick(){flAnz()}
{const g=mesh(merge([[cyl(.05,.05,1.200,8),'#30364d',M4(0,.6,0)],[cyl(.3,.34,.08,14),'#30364d',M4(0,.04,0)],[sph(10,8),'#8f99b3',M4(0,1.280,0,0,0,0,.13)]]),SHINY);g.position.set(FMIK[0]+1,FLY+FU,FMIK[1]);FLk.add(g)}
flSch('↑ Check-in und Gates',4,.7,FTMX+5,FLY+3.900,FTZ-7,PI,'#ffc22e','#1d2433',.62);flSch('↑ Check-in und Gates',4,.7,FTMX+11.700,FLY+3.900,FTZ-13,-PI/2,'#ffc22e','#1d2433',.62);
// Hangar: KA 0 in Einzelteilen, eine Schraube ist übrig. Fracht: Kisten aus allen Gebieten
bau(()=>{const W='#f4f6fa',R='#d8322f',G='#8f99b3';kFrame(-352,FLY,574,0);kP('cyl 24 1',M4(-9,1.500,-6,PI/2,0,.1,1.500,8,1.500),W);kP('cyl 24 1',M4(-9,1.500,-6,PI/2,0,.1,1.530,1.200,1.530),R);kBox(-9,0,-2,2,1.300,7,G,0);kSol({t:0,x:-361,z:572,hx:1.500,hz:4,y0:FLY,y1:FLY+2.900,c:1,s:0,th:0});
 kBox(6,.06,-9,12,.26,3,W,1);kBox(7,.06,-4,9,.2,2.200,W,1,.4);kP('box',M4(13,.1,2,0,.5,.2,.25,3.600,2.400),R);for(const[x,z]of[[-1,2],[1.500,4],[-3,5]]){kCyl(x,.06,z,.45,.4,'#1a1d2e',14,1,1)}
 for(const[x,z]of[[2,-1],[4,1],[-14,4],[-15,7]]){kBox(x,.06,z,.8,.5,.7,'#1d2a52',1);kBox(x,.560,z-.35,.8,.6,.16,'#1d2a52',0)}kCyl(0,.06,-2,.5,.9,G,12,1,1);kP('cyl 6 1',M4(0,1.050,-2,0,0,0,.26,.14,.26),'#c7cedd');kP('cyl 8 1',M4(0,1.250,-2,0,0,0,.1,.4,.1),'#c7cedd');
 kFrame(-292,FLY,590,0);for(const[x,z,c]of[[-11,-1,'#c98f52'],[-4,-2,'#f0c040'],[3,-1,'#ff9a7a'],[11,-2,'#c8202a']]){kBox(x,.35,z,2.600,2.200,2.200,c,1);kBox(x,.95,z,2.660,.2,2.260,'#5a3a1c',0)}
},HFM,FLk);
[[-11,-1,'Panade'],[-4,-2,'Käse'],[3,-1,'Lachs'],[11,-2,'Nicht Schmutzli']].forEach(([x,z,t])=>flSch(t,2.200,.5,-292+x,FLY+1.900,590+z+1.140,0,'#fff6ea','#1d2433',.62));
flSch('KA 0. Bauanleitung Seite 1 von 1: Zusammenbauen.',9,.6,-352,FLY+3.600,557.700,0,'#fff6ea','#1d2433',.6);
