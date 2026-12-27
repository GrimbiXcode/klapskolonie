// ═════════ Kartonstadt: Riesenpinguin, Statisten, Kartonpanzer, Filmteam, Onkel Urs. Kapitel 5 bis 8 ═════════
// Modi: 83 Riese, 84 Kartonpanzer, 85 auf dem Kopf eines Riesen. Örtliche Masse wie überall auf der Insel.
// Alles, was von selbst läuft (Statisten, Ersatzriese, Urs), folgt aus ck(). Übers Netz gehen gefallene Häuser, Würfe, Klapse und Bauchklatscher
const TRX=122,TRZ=-10,TRCB=49,TRCT=63,TRTOR=[83.500,53],TRS=[0,4,9,18],TRD_=120;           // TRS: Höhe je Stufe, TRD_: Dauer des Kostüms
const trIn=(x,z,r=0)=>abs(x-TRX)<TRCB+r&&abs(z-TRZ)<TRCT+r,trOff=()=>(S.jk|0)>=5,trKl=()=>P.mode<3||P.mode===4;
const TRBX=b=>86+b%4*24,TRBZ=b=>-58+(b>>2)*24;                             // Mitte von Block b
// ───────── Häuser: 80 Schachteln, ein Zeichenaufruf ─────────
const TRHS=[],TRBL=Array.from({length:20},()=>({t:-99,m:0,w:0}));
{const r=rng(517);for(let b=0;b<20;b++)for(let q=0;q<4;q++){const w=4.300+r()*.4,h=5+floor(r()*5)*.95;TRHS.push({b,q,x:TRBX(b)+(q&1?2.500:-2.500),z:TRBZ(b)+(q&2?2.500:-2.500),w,d:4.300+r()*.4,h,f:0,an:0,w_:0,lag:r()*.12,rut:1.500+r()*2.500,dreh:(r()-.5)*.7,wo:-9,hp:0,c:['#d9a869','#c9955a','#e0b47c','#cfa06a','#d3985c'][r()*5|0],s:null})}}
const TRLI={value:0};let TRHM=null,TRFM=null,TRKP=null,TRTB=null,TREW=null,TRER=null,TRUO=null,TRUE_=null,TRBG=null,TRTU=[],TRSI=[],TRLK=null,TRTR=null,TRAN=null;
const trHausMat=()=>patch(Object.assign(new T.MeshStandardMaterial({vertexColors:true,roughness:.9}),{userData:{u:{trL:TRLI}}}),'tokkarton',{pars:'uniform float trL;',
 color:`float li_=0.;{vec3 k_=diffuseColor.rgb;k_*=.90+.10*sin(vLP.y*210.)*smoothstep(60.,8.,length(vViewPosition))+.16*(fbm(vWP.xz*1.3+vWP.y)-.5);bool a_=abs(vLP.x)>.494&&abs(vLP.x)<.504,b_=abs(vLP.z)>.494&&abs(vLP.z)<.504;
  if((a_||b_)&&vLP.y<1.){float u_=a_?vLP.z:vLP.x;float tp_=smoothstep(.055,.045,abs(u_))*step(.80,vLP.y);vec2 g_=vec2((u_+.5)*4.,vLP.y*6.),c_=floor(g_),f_=abs(fract(g_)-.5);float w_=step(max(f_.x-.29,f_.y-.31),0.)*step(1.,c_.y)*step(c_.y,4.);float r_=step(max(f_.x-.36,f_.y-.38),0.)*step(1.,c_.y)*step(c_.y,4.);
   float h_=h21(c_+floor(vec2(vColor.r*913.,vColor.g*577.))+(a_?3.:11.)*sign(a_?vLP.x:vLP.z));vec3 v_=mix(vec3(.10,.15,.26),vec3(1.,.74,.30),step(.45,h_));k_=mix(k_,k_*.45,r_);k_=mix(k_,v_,w_);li_=w_*step(.45,h_);
   float d_=step(abs(u_+.02),.10)*step(vLP.y,.13);k_=mix(k_,vec3(.30,.14,.08),d_);k_=mix(k_,vec3(.80,.66,.42),tp_*.8);
   if(h_>.93&&w_>0.)k_=vec3(.85,.20,.16);}
  k_*=.62+.38*smoothstep(0.,.18,vLP.y);diffuseColor.rgb=k_;}`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*(vec3(.15,.13,.11)+li_*trL*1.1);`});
const trHausG=()=>merge([[new T.BoxGeometry(1,1,1).translate(0,.5,0),'#fff'],...[0,1,2,3].map(i=>[new T.BoxGeometry(.98,.012,.42).translate(0,0,.21),'#efe2cc',new T.Matrix4().makeRotationY(i*PI/2).multiply(M4(0,.995,.5,-.45+(i%2)*.75))])]);
const trMat4=(()=>{const A=new T.Matrix4(),B=new T.Matrix4();return o=>{const k=o.f,a=k*k*(PI/2-.06),w=o.w_,e=o.w/2,s=sin(w),c=cos(w),wo=now-o.wo<.7?sin((now-o.wo)*34)*.05*(.7-now+o.wo):0;
 // Kippen um die Unterkante, dann rutschen und sich dabei platt legen
 A.copy(M4(TX+o.x+s*(e+k*o.rut),EBN+sin(k*PI)*.4,o.z+c*(e+k*o.rut),0,w,0));B.copy(M4(0,0,0,a+wo,0,k*o.dreh*.25));A.multiply(B);A.multiply(M4(0,0,-e*(1-k*.55),0,-w+k*o.dreh,0,o.w,o.h*(1-.12*k),o.d));if(k>0){const q=1-.45*k;A.elements[0]*=lerp(1,q,.5);A.elements[8]*=lerp(1,q,.5)}return A}})();
const trSteht=o=>!(TRBL[o.b].m>>o.q&1);
/** Häuser eines Blocks umlegen. m: welche vier, w: Richtung. Gibt zurück, wie viele neu gefallen sind */
function trFall(b,m,w,t=ck()){const B=TRBL[b];if(!B)return 0;let n=0;const neu=m&~B.m;for(let q=0;q<4;q++)if(neu>>q&1){n++;const o=TRHS[b*4+q];o.an=1;o.w_=w+o.dreh*.5;o.hp=0;if(o.s)o.s.off=true;puff(TX+o.x,EBN+1,o.z,5,5,3)}if(n){B.m|=neu;B.t=t;B.w=w;sfxAt('trkarton',TX+TRBX(b),TRBZ(b),110)}return n}
/** Eigener Treffer: alle passenden Häuser in einem einzigen Ereignis melden */
function trUml(f,w){const l=[];for(let b=0;b<20;b++){let m=0;for(let q=0;q<4;q++){const o=TRHS[b*4+q];if(trSteht(o)&&f(o))m|=1<<q}if(m)l.push(b,m)}if(!l.length)return 0;act('we','trh',r2(w),...l.slice(0,24));return l.length/2}
TEV['trh']=(by,my,w,...l)=>{let n=0;const W=num(w,-99,99);for(let i=0;i+1<l.length&&i<24;i+=2)n+=trFall(num(l[i],0,19)|0,num(l[i+1],0,15)|0,W);if(my&&n){if(P.mode===83){const a=S.s.jkhaus|0;inc('jkhaus',n);gain(n*2);if((S.jk|0)===5&&!P.trZ5){const k=jkN();if(jkF()){P.trZ5=1;SFX.fanfare();toast('12 Häuser. Perfekt traurig.',1);setTimeout(()=>toast(jkK().f),1200)}else toast('Kartonhäuser: '+k+' von 12',1)}else if(floor(a/20)!==floor((a+n)/20))toast((a+n)+' Häuser umgelegt',1)}klSpeich()}};
// ───────── Bilder für Schilder ─────────
const TRRO=[['HELD','k'],['BAUM','s'],['ZWEITER BAUM','s'],['WIND','r'],['STUHL','s'],['PASSANT 7','r'],['BÖSEWICHT','k'],['LEICHE, LEBT','s']],TRRT={s:'Stillstehen. Acht Sekunden.',r:'Rennen. Mit Gefühl.',k:'Fünfmal klapsen. Egal wen.'};
const TRSC=[['tor','DREHORT','Ruhe! Oder schreien.','#d8322f','#fff'],['zu','DREHORT','Noch zu. Es staubt.','#1d2433','#ffc22e'],['kost','RIESENKOSTÜME','Bei 30 Grad waschen','#fff6ea','#1d2433'],['quel','QUELLWASSER','Macht alles grösser','#1fae9a','#fff'],['trom','TROCKNER','Nur für Riesen','#2f5fa8','#fff'],['eis','EISWÜRFEL','Falls es zu gross wird','#dff3ff','#1d2433'],['panz','KARTONPANZER','Munition: Filz','#5a8f3a','#fff'],['regi','REGIE','Bitte nicht umlaufen','#ffc22e','#1d2433']];
function trBild(){const k=document.createElement('canvas');k.width=k.height=1024;const x=k.getContext('2d'),z={};const f=(n,i,a,b,bg,fg)=>{const X=(i%2)*512,Y=(i>>1)*128;x.fillStyle=bg;x.fillRect(X,Y,512,128);x.strokeStyle=fg;x.lineWidth=5;x.strokeRect(X+9,Y+9,494,110);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.font=(b?58:66)+'px '+TSCH;x.fillText(a,X+256,Y+(b?50:68),470);if(b){x.font='29px '+TSCH;x.fillText(b,X+256,Y+95,460)}z[n]=[X/1024,1-Y/1024,(X+512)/1024,1-(Y+128)/1024]};
 TRSC.forEach(([n,a,b,c,d],i)=>f(n,i,a,b,c,d));TRRO.forEach(([a],i)=>f('r'+i,8+i,a,'',['#fff6ea','#e6f2dc'][i%2],'#1d2433'));const tx=new T.CanvasTexture(k);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;return{z,m:patch(new T.MeshStandardMaterial({map:tx,roughness:.85,side:T.DoubleSide}),'tokbild2',{emis:'totalEmissiveRadiance+=diffuseColor.rgb*.3;'})}}
const trSchG=(A,n,w,h)=>{const g=new T.PlaneGeometry(w,h),[a,b,c,d]=A.z[n],u=g.attributes.uv;for(let i=0;i<4;i++)u.setXY(i,i%2?c:a,i<2?b:d);return g};
// Kostüm über der eigenen Figur: Reissverschluss, Rückenzacken, Schwanz, Waschzettel
const TRKG=merge([...[0,1,2,3,4,5].map(i=>[new T.ConeGeometry([.1,.14,.17,.17,.14,.11][i],[.24,.34,.42,.4,.34,.26][i],5),i%2?'#ffc22e':'#ff7a3a',M4(0,1.300-i*.2,[-.2,-.33,-.43,-.48,-.5,-.47][i],-1.150)]),[new T.ConeGeometry(.17,.6,8),'#3f9a5a',M4(0,.16,-.62,-1.900)],
 [RBX(.035,.82,.03),'#c7cedd',M4(0,.56,.47,-.06)],[RBX(.09,.06,.05),'#ffc22e',M4(0,.9,.46)],[new T.TorusGeometry(.43,.045,7,26),'#3f9a5a',M4(0,.2,.01,PI/2,0,0,1.060,1.060,1)],[RBX(.12,.16,.015),'#fff',M4(.4,.3,.26,0,1,.2)],...[-1,1].flatMap(s=>[0,1].map(i=>[RBX(.13,.1,.03),i?'#ff7a3a':'#7ac08a',M4(s*(.24+i*.08),.42+i*.26,.40-i*.07,0,s*.6,s*.3)]))]);SHARED.add(TRKG);
function trKos(o,on){if(!o)return;if(on&&!o.u.trk){o.u.trk=mesh(TRKG,SHINY);o.u.b.add(o.u.trk)}if(o.u.trk)o.u.trk.visible=!!on}
const trHoehe=o=>{if(!o.u.trh){const g=o.u.body.geometry;if(!g.boundingBox)g.computeBoundingBox();o.u.trh=max(.9,g.boundingBox.max.y)*(o.u.gs||o.scale.x)}return o.u.trh};
// Ersatzkostüm für den Beleuchter: zu gross, geflickt, sein Gesicht schaut aus dem Bauch
const trErsG=()=>{const pr=[[.02,.16],[.46,.17],[.60,.34],[.58,.62],[.47,.95],[.35,1.200],[.33,1.380],[.26,1.550],[.02,1.620]].map(([x,y])=>new T.Vector2(x,y)),H_=HAUT[2];
 return{k:merge([[new T.LatheGeometry(new T.SplineCurve(pr).getPoints(22),28),p=>{const a=abs(atan2(p.x,p.z));return a<.95&&p.y<1.150?(sin(p.x*9+p.y*7)>.75?'#d8d2c2':'#f3eee2'):sin(p.y*31+p.x*4)>.9?'#2c3450':'#46527a'}],
   [new T.TorusGeometry(.56,.05,7,28),'#3a4468',M4(0,.24,0,PI/2)],[new T.TorusGeometry(.17,.035,7,20),'#2c3450',M4(0,.80,.50,-.24)],[sph(16,12),H_,M4(0,.79,.42,0,0,0,.155,.17,.15)],[sph(8,6),H_,M4(0,.78,.575,0,0,0,.028,.03,.03)],...[-1,1].flatMap(s=>[[sph(8,6),'#fff',M4(s*.055,.825,.545,0,0,0,.03)],[sph(6,5),'#1a1420',M4(s*.05,.822,.570,0,0,0,.013)],[RBX(.06,.014,.02),'#3a2a24',M4(s*.058,.870,.555,0,0,s*.2)]]),[RBX(.08,.014,.02),'#8a3030',M4(0,.715,.557,0,0,.12)],
   [new T.ConeGeometry(.09,.3,8),'#ff9a2a',M4(.02,1.380,.42,PI/2+.35)],[sph(12,9),'#fff',M4(.13,1.480,.23,0,0,0,.08)],[sph(12,9),'#fff',M4(-.15,1.420,.25,0,0,0,.08)],[sph(8,6),'#141018',M4(.15,1.495,.300,0,0,0,.034)],[sph(8,6),'#141018',M4(-.16,1.370,.315,0,0,0,.034)],[RBX(.2,.16,.02),'#d8322f',M4(.33,.62,.50,-.05,.55,.15)],[RBX(.16,.2,.02),'#ffc22e',M4(-.3,.42,.52,.1,-.5,-.2)],[RBX(.7,.03,.03),'#c7cedd',M4(0,1.180,-.36,0,0,.12)]]),
  a:merge([[sph(12,9),'#46527a',M4(0,-.27,0,0,0,0,.075,.34,.17)],[sph(10,8),H_,M4(0,-.62,.02,0,0,0,.055,.08,.05)]]),l:merge([[cyl(.095,.075,.24,10),'#3a3f52',M4(0,-.1,0)],[RBX(.17,.09,.3),'#fff',M4(0,-.2,.05)],[RBX(.175,.03,.31),'#d8322f',M4(0,-.235,.05)]])}};
// Kartonpanzer: hat keinen Boden, man läuft selbst
const TRPG=merge([[RBX(2.500,.75,3.300),p=>p.y<.55?'#a87b45':'#c9955a',M4(0,.78,0)],...[-1,1].flatMap(s=>[[RBX(.42,.62,3.500),'#7d5a34',M4(s*1.240,.58,0)],...[0,1,2,3].map(i=>[cyl(.27,.27,.06,14),'#e0b47c',M4(s*1.470,.55,-1.200+i*.8,0,0,PI/2)])]),[RBX(1.600,.52,1.600),'#d9a869',M4(0,1.370,-.75)],[cyl(.13,.13,2.200,12),'#8a6234',M4(0,1.400,1.050,PI/2)],[cyl(.17,.17,.24,12),'#6b4a26',M4(0,1.400,2.150,PI/2)],[RBX(.5,.02,3.320),'#e8d2a4',M4(0,1.165,0)],[RBX(.42,.42,.03),'#fff6ea',M4(.75,.85,1.660)],[RBX(.06,.3,.035),'#d8322f',M4(.75,.85,1.665)],[RBX(.3,.06,.035),'#d8322f',M4(.75,.85,1.665)]]);SHARED.add(TRPG);

// ───────── Bauen ─────────
TBAU.push(function*(g){
 const A=trBild();yield .1;
 TRHM=new T.InstancedMesh(trHausG(),trHausMat(),80);TRHM.frustumCulled=false;TRHM.castShadow=TRHM.receiveShadow=true;TRHS.forEach((o,i)=>{o.f=o.an=0;const c=col(o.c);c.offsetHSL(0,0,(i%9-4)*.008);TRHM.setColorAt(i,c);TRHM.setMatrixAt(i,trMat4(o))});g.add(TRHM);TRBL.forEach(b=>{b.m=0;b.t=-99});yield .2;
 for(const o of TRHS)o.s=addS({t:0,x:TX+o.x,z:o.z,hx:o.w/2,hz:o.d/2,c:1,s:0,y0:EBN-1,y1:EBN+o.h});yield .3;
 // Tor im Bauzaun mit zwei Flügeln
 const X=TRTOR[0],Z=TRTOR[1];bau(()=>{for(const s of[-1,1]){kFrame(TX+X+s*3.650,EBN,Z,0);kBox(0,-.4,0,.5,6.900,.5,'#5d6478',1)}kFrame(TX+X,EBN,Z,0);kBox(0,6.300,0,7.900,.4,.5,'#5d6478',0);
  // Kostümständer, Bottich, Kiste mit Eis, Regiestühle, Kamera
  kFrame(TX+90.500,EBN,50.600,0);for(const s of[-1,1])kBox(s*1.700,0,0,.12,2.400,.12,'#8f95a8',1);kBox(0,2.350,0,3.600,.1,.1,'#8f95a8',0);for(let i=0;i<4;i++){kP('sph 12 9',M4(-1.200+i*.8,1.350,0,0,0,0,.34,.62,.3),['#3f9a5a','#46527a','#8a5bc0','#ff7a3a'][i]);for(let j=0;j<3;j++)kP('oct',M4(-1.200+i*.8,1.750-j*.36,-.32,0,0,0,.13),'#ffc22e')}
  kFrame(TX+96,EBN,48,0);kCyl(0,0,0,2.300,1,'#8a5a36',22,1.080,0);kP('tor 26 .04',M4(0,.3,0,0,0,0,2.420),'#c9962e');kP('tor 26 .04',M4(0,.8,0,0,0,0,2.500),'#c9962e');kP('cyl 24 1',M4(0,.93,0,0,0,0,2.360,.06,2.360),'#8fe0d8');kBox(0,0,-3.200,1.400,.5,1.400,'#c98f5a',1);
  kFrame(TX+104.500,EBN,48,0);kBox(.8,0,0,5,6.800,6.400,'#e9edf5',1);kP('cyl 30 1',M4(-1.660,3.300,0,0,0,PI/2,2.650,.12,2.650),'#8f99b3');kP('cyl 30 1',M4(-1.740,3.300,0,0,0,PI/2,2.200,.12,2.200),'#1d2433');kBox(-1.720,6.050,-2,.1,.4,1.700,'#30364d',0);for(let i=0;i<3;i++)kP('cyl 14 1',M4(-1.720,6.250,.4+i*.75,0,0,PI/2,.22,.14,.22),['#d8322f','#ffc22e','#1fae9a'][i]);
  kFrame(TX+78,EBN,44,0);kBox(0,0,0,1.800,.9,1.300,'#dff3ff',1);for(let i=0;i<7;i++)kP('box',M4(-.6+(i%4)*.4,.85,-.3+(i>>2)*.5,.3*i,i,0,.34),'#bfeaff');
  kFrame(TX+76.500,EBN,49,0);for(const s of[-1,1]){kBox(s*.8,.55,0,.8,.1,.7,s>0?'#1d2433':'#d8322f',0);kBox(s*.8,.6,-.33,.8,.75,.08,s>0?'#1d2433':'#d8322f',0);for(const a of[-1,1])kBox(s*.8+a*.36,0,0,.07,.95,.6,'#8a5a36',0)}
  // Lampenmasten an den Ecken
  for(const a of[-1,1])for(const b of[-1,1]){kFrame(TX+TRX+a*46.500,EBN,TRZ+b*60.500,0);kCyl(0,0,0,.35,17,'#5d6478',8,.6);kBox(0,16.600,0,2.600,1.800,1,'#30364d',0)}},tM,g);
 yield .45;
 TRTU=[-1,1].map(s=>{const o=mesh(merge([[RBX(3.300,3.800,.14),p=>floor(p.x*2.200+9)%2?'#d9a05a':'#c98f4a',M4(-s*1.650,1.950,0)],[RBX(3.500,.16,.2),'#8a6234',M4(-s*1.650,1.950,0,0,0,s*.75)]]),tM);o.position.set(TX+X+s*3.350,EBN,Z);g.add(o);o.s=s;return o});TRTR=addS({t:0,x:TX+X,z:Z,hx:3.500,hz:.25,c:1,s:0,y0:EBN-1,y1:EBN+4});
 const tn=addS({t:1,x:TX+96,z:48,r:2.300,y0:EBN-1,y1:EBN+.9});tn.th=true;yield .5;
 // Schilder
 const sch=(n,x,y,z,ry,w,h)=>{const m=new T.Mesh(trSchG(A,n,w,h),A.m);m.position.set(TX+x,EBN+y,z);m.rotation.y=ry;m.receiveShadow=true;g.add(m);return m};
 const s0=sch('tor',X,5.300,Z+.32,0,6.400,1.600),s1=sch('zu',X,5.300,Z+.32,0,6.400,1.600);TRTU.t=[s0,s1];sch('tor',X,5.300,Z-.32,PI,6.400,1.600);sch('kost',90.500,2.900,50.700,PI,3.400,.85);sch('quel',96,2,51.600,PI,3.400,.85);sch('trom',102.700,7.400,48,-PI/2,5,1.250);sch('eis',78,1.700,44.700,PI,2.200,.55);sch('panz',74,2.700,21,PI/2,5,1.250);sch('regi',76.500,2.300,51.600,PI,2.600,.65);sch('kost',46,EBN-3.300,21.120,0,3.600,.9);yield .56;
 // Lichtkegel, nur wenn gedreht wird
 {const L=[];for(const a of[-1,1])for(const b of[-1,1]){const p=new V3(TX+TRX+a*46.500,EBN+17.400,TRZ+b*60.500),q=new V3(TX+TRX+a*10,EBN,TRZ+b*18),d=q.clone().sub(p),l=d.length(),m=new T.Matrix4().compose(p.clone().addScaledVector(d,.5),new T.Quaternion().setFromUnitVectors(new V3(0,-1,0),d.normalize()),new V3(1,1,1));L.push([new T.CylinderGeometry(.9,9,l,18,1,true),'#fff',m]);L.push([RBX(2.200,1.400,.12),'#fff',M4(p.x-a*.0,p.y+.1,p.z-b*.55)])}
  TRLK=new T.Mesh(merge(L),new T.MeshBasicMaterial({color:'#ffe9b0',transparent:true,opacity:.075,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));TRLK.castShadow=false;g.add(TRLK)}yield .6;
 TRKP=new T.InstancedMesh(TRPG,HFM,14);TRTB=new T.InstancedMesh(new T.SphereGeometry(.24,10,8),new T.MeshStandardMaterial({color:'#cfe23a',roughness:.95}),30);TREW=new T.InstancedMesh(new T.BoxGeometry(.6,.6,.6),new T.MeshStandardMaterial({color:'#c8efff',roughness:.1,transparent:true,opacity:.8}),30);for(const m of[TRKP,TRTB,TREW]){m.frustumCulled=false;m.castShadow=true;m.count=0;g.add(m)}yield .66;
 for(const q of[0,3,6,9])leutG(q);yield .7;for(const q of[11])leutG(q);
 TRFM=menge(g,[0,3,6,9,11].map(q=>({...leutG(q),f:mGrob(TRACHT[q%10][0],TRACHT[q%10][1])})),14);yield .76;
 // Requisiten in den Händen: Klappe, Tonangel, Kamera, Rollenschilder
 TRAN={k:mesh(merge([[RBX(1,.7,.06),'#1d2433'],[RBX(1,.14,.07),p=>floor(p.x*7+20)%2?'#fff':'#1d2433',M4(0,.44,0)],[RBX(.7,.05,.02),'#fff',M4(0,.08,.035)],[RBX(.5,.05,.02),'#fff',M4(-.1,-.1,.035)]]),SHINY),t:mesh(merge([[cyl(.03,.03,4,6),'#5d6478',M4(0,.6,1.700,1.250)],[sph(12,9),'#8b8790',M4(0,1.150,3.600,0,0,0,.2,.2,.4)]]),SHINY),c:mesh(merge([...[0,1,2].map(i=>[cyl(.03,.04,1.500,6),'#30364d',M4(cos(i*2.1)*.3,.7,sin(i*2.1)*.3,sin(i*2.1)*-.38,0,cos(i*2.1)*.38)]),[RBX(.5,.5,.9),'#1d2433',M4(0,1.600,0)],[cyl(.17,.2,.4,14),'#5d6478',M4(0,1.600,.6,PI/2)],...[-1,1].map(s=>[cyl(.26,.26,.12,16),'#30364d',M4(0,2,s*.26,0,0,PI/2)])]),SHINY)};for(const k in TRAN)g.add(TRAN[k]);
 TRSI=TRRO.map((r,i)=>{const o=new T.Group();o.add(new T.Mesh(trSchG(A,'r'+i,1.500,.375),A.m));const s=mesh(new T.CylinderGeometry(.025,.025,1.100,6),SHINY);s.geometry=merge([[s.geometry,'#8a5a36',M4(0,-.6,-.03)]]);o.add(s);o.visible=false;g.add(o);return o});yield .84;
 // Ersatzriese
 {const q=trErsG();TRER=new T.Group();const k=mesh(q.k,HFM);TRER.add(k);TRER.k=k;TRER.a=[-1,1].map(s=>{const a=mesh(q.a,HFM);a.position.set(s*.42,1.120,0);TRER.add(a);return a});TRER.l=[-1,1].map(s=>{const a=mesh(q.l,HFM);a.position.set(s*.2,.25,0);TRER.add(a);return a});TRER.scale.setScalar(12/1.620);TRER.visible=false;g.add(TRER)}yield .9;
 // Onkel Urs
 {const o=TRUO=makePenguin(2,'',0);o.scale.setScalar(16/1.380);const M='#5a7a3a',m=mesh(merge([...Array.from({length:16},(_,i)=>{const a=i*2.400,y=.55+(i%7)*.13,r=[.47,.46,.43,.39,.35,.31,.27][i%7];return[sph(8,6),i%3?M:'#7a944a',M4(sin(a)*r*.93,y,-abs(cos(a))*r*.86,0,0,0,.08+.02*(i%3),.06,.07)]}),[sph(12,8),'#eef4fa',M4(.02,1.360,-.02,0,0,.1,.17,.07,.17)],[sph(10,7),'#eef4fa',M4(.1,1.330,.06,0,0,0,.1,.05,.09)],...Array.from({length:9},(_,i)=>[new T.ConeGeometry(.035,.2-abs(i-4)*.02,5),'#e8ecf2',M4((i-4)*.05,.945,.335-abs(i-4)*.014,PI+.15)])]),FAB);o.u.b.add(m);
  o.lid=mesh(merge([-1,1].map(s=>[sph(12,8),'#2a3658',M4(s*.135,1.150,.225,0,s*.5,0,.085,.075,.05)])),SHINY);o.u.b.add(o.lid);
  o.tuch=mesh(merge([[LOFT([[-.5,.5,.03,.02],[-.2,.5,.05,0],[0,.46,.06,0],[.2,.5,.05,0],[.5,.5,.03,.02]],10).rotateY(PI/2),p=>floor((p.x+2)*9)%2?'#d8322f':'#fff6ea',M4(0,1.420,0,0,0,0,.62,1,.75)],...[-1,1].map(s=>[RBX(.05,.34,.42),p=>floor((p.y+2)*13)%2?'#d8322f':'#fff6ea',M4(s*.29,1.260,0,0,0,s*.12)])]),FAB);o.u.b.add(o.tuch);g.add(o);
  TRUE_=addS({t:1,x:TX+BEK[0],z:BEK[1],r:5.600,y0:TER-3,y1:TER+13.500})}yield .95;
 // Ein eigener Berg, falls das Badedorf keinen mitbringt
 if(typeof TDBERG==='undefined'){const q=new T.IcosahedronGeometry(1,4),p=q.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.1*sin(x*7+y*5)*cos(z*8)+.05*sin(y*19+x*11);p.setXYZ(i,x*k*(1-.28*max(0,y)),y*k,z*k*(1-.28*max(0,y)))}q.computeVertexNormals();TRBG=mesh(merge([[q,p=>p.y>12.500?'#eef4fa':sin(p.x*1.700)*cos(p.z*1.500+p.y)>.1?'#5a7a3a':sin(p.y*2.300)>.3?'#77736f':'#8b8790',M4(0,6,0,0,0,0,6.400,9.600,6.200)]]),HFM);TRBG.position.set(TX+BEK[0],TER-.6,BEK[1]);g.add(TRBG)}
 yield 1});

// ───────── Wer ist gerade gross? ─────────
let TRGL=[];const TRRE={x:98,z:26,yaw:0,sp:0,fl:-99,da:0,st:0},TRUR={x:BEK[0],z:BEK[1],y:0,yaw:.6,sp:0,k:0,hit:-99,eis:-99,fin:-99,fl:-99,an:0,ph:0,auf:-99};
// Rechteck durch die Strassen, für Ersatzriesen und Urs. d: Drehsinn
const trRund=(s,x0,x1,z0,z1)=>{const a=x1-x0,b=z1-z0;s=((s%(2*(a+b)))+2*(a+b))%(2*(a+b));return s<a?[x0+s,z0]:s<a+b?[x1,z0+s-a]:s<2*a+b?[x1-(s-a-b),z1]:[x0,z1-(s-2*a-b)]};
const trNach=(o,[x,z],v,dt)=>{const dx=x-o.x,dz=z-o.z,d=hypot(dx,dz);if(d>70){o.x=x;o.z=z;o.sp=0;return}const m=min(d,v*dt);if(d>.05){o.x+=dx/d*m;o.z+=dz/d*m;if(m>.004)o.yaw+=adiff(atan2(dx,dz),o.yaw)*min(1,dt*3)}o.sp=lerp(o.sp,m/max(dt,.001),min(1,dt*8))};
const trKampf=()=>play&&(S.jk|0)===8&&!(TRUR.fin>-50&&now-TRUR.fin>9)||[...remotes.values()].some(r=>r.trn&&r.trn[0]===1);
/** Kopf eines Riesen: [x,y,z,yaw,Höhe] in Weltmassen */
const trKopf=id=>{const g=TRGL.find(g=>g.id===id);if(!g)return null;const w=g.yaw;return[g.x+sin(w)*g.sz*.02,g.y+g.sz*(g.pi?.45:.97),g.z+cos(w)*g.sz*.02,w,g.sz]};
// ───────── Schritte: Jeder rechnet sie selbst aus dem Gang der Figur ─────────
function trStapf(x,y,z,sz,ich){const d=hypot(x-P.x,z-P.z),k=sz/18;sfxAt('trstapf',x,z,60+90*k,k);puff(x,y+.2,z,ich?5:9,5*k+1,2*k+1);if(!play)return;setBebe((ich?.16:.5*max(0,1-d/80))*k);TRHO=now;TRHX=x;TRHZ=z;TRHR=50*k;
 if(!ich&&P.mode<2&&d<44*k&&!(P.safe>now)){P.y+=.1;toAir(0);P.vy=2.600+3.400*k*(1-d/(44*k+1));if(d<30)trDram(1)}}
let TRHO=-9,TRHX=0,TRHZ=0,TRHR=0,trAcc=0;
function trDram(n){if(!play||(S.jk|0)<6&&!S.s.jkdram)  {if((S.jk|0)<5)return}const a=S.s.jkdram|0;inc('jkdram',n);klSpeich();if((S.jk|0)===6&&jkF()){if(!P.trZ6){P.trZ6=1;SFX.fanfare();toast('60 Punkte Dramatik. Ich weine.',1);setTimeout(()=>toast(jkK().f),1200)}return}
 if(floor(a/10)!==floor((a+n)/10)){gain(6);toast('Dramatik: '+((S.jk|0)===6?jkN()+' von 60':a+n),1)}}
// ───────── Schnitt! Das Kostüm läuft ein ─────────
function trSchnitt(t,weg){if(P.mode===83||P.mode===84||P.mode===85){const s=P.mode===83;P.mode=0;P.trB=P.trJ=P.trDr=null;P.vx=P.vy=P.vz=0;P.pitch=P.roll=0;P.safe=now+2;if(s){P.trS=0;P.grT=0;P.gr=min(P.gr,2.400);inc('jkschn');SFX.schrumpf();puff(P.x,P.y+2,P.z,40,7,6)}}
 SFX.trklapp();toast('Schnitt!',1);if(t)toast(t);const o=TRTE[0];if(tNah(o.x,o.z)<30)sag_({x:TX+o.x,y:EBN,z:o.z},'Schnitt!');if(weg)tBogen(()=>[TRTOR[0],EBN,TRTOR[1]+9],1.800,12,()=>{P.safe=now+1})}
// ───────── Riese (Modus 83) ─────────
const trGr=k=>TRS[k]/trHoehe(avatar);
function trWachs(k){P.trS=k;P.grZ=trGr(k);P.grT=now+1;SFX.wachs();if(k===3){P.trE=now+TRD_;inc('jkriese');setTimeout(()=>{if(P.mode===83)toast('18 Meter. Klaps fegt, Tauchen klatscht, Essen brüllt.')},900)}puff(P.x,P.y+1,P.z,30,6,5)}
TMODI[83]=(dt,wx,wz,mv,wy)=>{
 if(!avatar||!P.trS){P.mode=0;return}const k=P.trS,sz=TRS[k],q=sz/18,X=P.x-TX;P.grZ=trGr(k);P.grT=now+1;P.y=max(tHoch(P.x,P.z),0)+(P.trJ?P.trJ.y:0);S.en=max(S.en,6);
 // Trockner: 2,4 s Schleudern, dann in zwei Schüben heraus
 if(P.trDr){const u=now-P.trDr;if(u<2.400){P.x=TX+101.400;P.z=48;P.y=EBN+3.300-2*cos(u*9);P.yaw=-PI/2;P.pitch=0;P.roll=u*9;P.sp=0;setBebe(.12);if(Math.random()<.4)puff(P.x-3,EBN+3,48,2,3,2);return}P.trDr=null;P.roll=0;P.x=TX+97;P.z=47;P.trV=[-9,-3];trWachs(2);SFX.plopp();P.tr3=now+1.300}
 if(P.tr3&&now>P.tr3){P.tr3=0;trWachs(3);SFX.fanf()}
 if(k===3&&P.trE-now<20&&!P.trW20){P.trW20=1;toast('Das Kostüm wird eng. Noch 20 Sekunden.')}if(k===3&&P.trE-now>21)P.trW20=0;
 if(k===3&&now>P.trE){trSchnitt('Das Kostüm ist eingelaufen. Nochmals ins Quellwasser.');return}
 if(P.trE2&&now>P.trE2&&k<3&&!P.tr3){trSchnitt('Nur feucht geworden. Der Trockner steht daneben.');return}
 // Brüllen, solange die Essen-Taste gehalten wird
 if(I.eat&&!P.trB&&now>(P.trRc||0)){P.trR=now+.6;if(now>(P.trRs||0)){P.trRs=now+1.500;SFX.trbrull();inc('jkbrull');act('we','trr',r2(P.x),r2(P.z),r2(P.yaw%TAU),k)}}
 // Bauchklatscher: Absprung, Flug, Aufprall, liegen
 const B=P.trB;if(B){B.t+=dt;const u=B.t;P.yaw=B.w;if(u<.62){const s=sin(u/.62*PI);P.y+=s*5*q;P.vx=sin(B.w)*26*q;P.vz=cos(B.w)*26*q;P.pitch=lerp(0,PI/2,sst(.05,.5,u))}else{if(!B.da){B.da=1;trBauch(q)}P.vx*=exp(-dt*5);P.vz*=exp(-dt*5);P.pitch=PI/2*(1-sst(1.500,2,u));if(u>=2){P.trB=null;P.pitch=0}}P.x+=P.vx*dt;P.z+=P.vz*dt;P.sp=0}
 else{
  const v=[0,7,11,16][k]*(P.trR>now?.55:1)*mv,a=1-exp(-dt*(k===3?2.800:5));P.vx=lerp(P.vx,wx*v,a);P.vz=lerp(P.vz,wz*v,a);if(P.trV){P.vx+=P.trV[0];P.vz+=P.trV[1];P.trV=null}if(mv)P.yaw+=adiff(wy,P.yaw)*min(1,dt*4);P.x+=P.vx*dt;P.z+=P.vz*dt;P.sp=hypot(P.vx,P.vz);P.pitch=0;P.roll=0;
  if(I.dp&&!P.trJ&&k>1){P.trB={t:0,w:mv?wy:P.yaw};SFX.whoosh()}else if(I.jp&&!P.trJ){P.trJ={y:0,v:13*sqrt(q)+3};SFX.jump()}
  if(P.trJ){const j=P.trJ;j.y+=j.v*dt;j.v-=26*dt;if(j.y<=0){P.trJ=null;trStapf(P.x,P.y,P.z,sz*1.150,1);trUml(o=>hypot(TX+o.x-P.x,o.z-P.z)<9*q+2.500,P.yaw+PI/2)}}
  // Wer ein Haus berührt, schiebt es um. So bleibt der Riese nirgends stecken
  const R=6.200*q;if(!P.trJ&&P.sp>1){const w=atan2(P.vx,P.vz),n=trUml(o=>{const dx=TX+o.x-P.x,dz=o.z-P.z,ex=max(0,abs(dx)-o.w/2),ez=max(0,abs(dz)-o.d/2);return hypot(ex,ez)<R*.86&&dx*P.vx+dz*P.vz>-R},w);if(n){P.vx*=.55;P.vz*=.55;setBebe(.2)}}}
 const x=P.x-TX,z=P.z;if(k===1&&trIn(x,z,2)&&!trIn(x,z,-2)){P.x=TX+clamp(x,TRX-TRCB+2,TRX+TRCB-2);P.z=clamp(z,TRZ-TRCT+2,TRZ+TRCT-2)}
 if(x<70||z<-86||z>61||x>206||tHoch(P.x,P.z)<.1)trSchnitt('Das ist nicht mehr im Bild.',1)};
TKAM[83]=()=>[0,13,23,37][P.trS|0]*(P.trR>now?.9:1)/((P.gr||1)**.8*(.62+.38*scl()));
// Klaps fegt eine Häuserzeile seitlich weg
TKLM[83]=()=>{P.slapCd=.8;const q=TRS[P.trS]/18;if(avatar)avatar.u.slap=.3;const n=trUml(o=>{const dx=TX+o.x-P.x,dz=o.z-P.z,d=hypot(dx,dz);return d<21*q+3&&(d<5||cos(atan2(dx,dz)-P.yaw)>.25)},P.yaw+PI*.5);setBebe(.25*q);if(n){SFX.crash();kette('Häuserzeile')}
 let m=0;for(const o of TRST){const f=trStO(o);if(m<3&&hypot(f.x-P.x,f.z-P.z)<15*q&&now-o.fl>4){m++;const w=atan2(f.x-P.x,f.z-P.z);act('we','trsl',o.i,r2(sin(w)),r2(cos(w)))}}
 for(const g of TRGL)if(g.id!=='ich'&&hypot(g.x-P.x,g.z-P.z)<16*q+4){if(g.id==='e')act('we','trer');else if(g.id==='u')act('we','trul',0);else act('we','trs',g.id,r2(sin(P.yaw)),r2(cos(P.yaw)))}};
function trBauch(q){SFX.boom();trStapf(P.x,P.y,P.z,24*q,1);setBebe(.7*q);const s=sin(P.yaw),c=cos(P.yaw);const n=trUml(o=>{const dx=TX+o.x-P.x,dz=o.z-P.z,l=dx*s+dz*c,t=abs(dx*c-dz*s);return l>-8*q&&l<34*q&&t<(l<14*q?12:10.500)*q+1.500},P.yaw);if(n>2)inc('jkstrasse');for(let i=0;i<8;i++)puff(P.x+s*i*4*q,P.y+.4,P.z+c*i*4*q,8,8,4);
 act('we','trb',r2(P.x),r2(P.z),P.trS);
 const u=TRGL.find(g=>g.id==='u');if(u&&TRUR.k>.98){const dx=u.x-P.x,dz=u.z-P.z,d=hypot(dx,dz);if(d<24&&(dx*s+dz*c)/(d||1)>.1){if(P.trS<3){toast('Bauch zu klein. Zuerst in den Trockner.');return}if(trStoss()>0&&!(ck()-TRUR.eisC<5)){act('we','trul',1);P.trB=null;P.pitch=0;P.trV=[-dx/d*30,-dz/d*30];toast('Er war schneller! Warte, bis er ausholt.');return}act('we','tru',r2(dx/d),r2(dz/d));P.trV=[-dx/d*14,-dz/d*14]}}}
// ───────── Kartonpanzer (Modus 84) ─────────
TMODI[84]=(dt,wx,wz,mv,wy)=>{const t=P.tp_||(P.tp_={w:P.yaw,v:0});if(mv){const a=adiff(wy,t.w);t.w+=clamp(a,-2.400*dt,2.400*dt);t.v=lerp(t.v,abs(a)<1.200?7.500*mv:1.500,1-exp(-dt*4))}else t.v*=exp(-dt*4);P.vx=sin(t.w)*t.v;P.vz=cos(t.w)*t.v;P.x+=P.vx*dt;P.z+=P.vz*dt;aCollide(P,1.500,1);P.yaw=t.w;P.sp=abs(t.v);P.pitch=P.roll=0;const x=P.x-TX,z=P.z,X=clamp(x,75,169),Z=clamp(z,-71,60);if(X!==x||Z!==z){P.x=TX+X;P.z=Z;if(now>(P.trPg||0)){P.trPg=now+5;toast('Der Panzer gehört der Requisite. Er bleibt hier.')}}
 P.y=lerp(P.y,tHoch(P.x,P.z),min(1,dt*12));if(I.jp){P.mode=0;P.tp_=null;P.y+=.3;toAir(0);P.vy=7;return}};
TKAM[84]=()=>10;TKLM[84]=()=>{P.slapCd=.45;trWurf(1);inc('jktennis')};
/** Werfen oder schiessen: k 0 Eiswürfel, 1 Tennisball. Zielt von selbst auf Riesen in Blickrichtung */
function trWurf(k){const y0=P.y+(k?1.700:1.200),fx=sin(camYaw),fz=cos(camYaw);let b=null,bd=.55;for(const g of TRGL){if(g.id==='ich')continue;const dx=g.x-P.x,dz=g.z-P.z,d=hypot(dx,dz);if(d>75)continue;const a=abs(adiff(atan2(dx,dz),camYaw));if(a<bd){bd=a;b=g}}
 const v=k?32:24;let vx=fx*v,vz=fz*v,vy=clamp(.42-camPit,0,.9)*v*.55+3;if(b){const dx=b.x-P.x,dz=b.z-P.z,d=hypot(dx,dz)||1,t=max(.25,d/v);vx=dx/t;vz=dz/t;vy=(b.y+b.sz*.55-y0)/t+6.500*t}if(P.mode===84)P.tp_.v-=2.500;act('we','trw',r2(P.x+fx*1.200),r2(y0),r2(P.z+fz*1.200),r2(vx),r2(vy),r2(vz),k)}
const TRW_=[];TEV['trw']=(by,my,x,y,z,vx,vy,vz,k)=>{if(TRW_.length>28)TRW_.shift();const q=[x,y,z].map((v,i)=>num(v,[2900,-5,-300][i],[3500,90,300][i]));TRW_.push({x:q[0],y:q[1],z:q[2],vx:num(vx,-80,80),vy:num(vy,-60,60),vz:num(vz,-80,80),k:num(k,0,1)|0,my,t:5});sfxAt(k?'trtennis':'swing',q[0],q[2],50)};
function trWurfTakt(dt){let a=0,b=0;for(let i=TRW_.length;i--;){const s=TRW_[i];s.t-=dt;s.vy-=13*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt;let weg=s.t<0,h=gl(s.x,s.z,s.y);
  for(const g of TRGL)if(!weg&&!(s.my&&g.id==='ich')&&hypot(g.x-s.x,g.z-s.z)<g.sz*.36&&s.y<g.y+g.sz&&s.y>g.y){weg=1;puff(s.x,s.y,s.z,16,4,4);sfxAt(s.k?'trtennis':'splash',s.x,s.z,60);if(s.my){act('we','trt',g.id,s.k);gain(3);if(s.k)trDram(3);else inc('jkeis')}}
  if(!weg&&s.y<h+.2){if(s.k&&!s.hu&&abs(s.vy)>3){s.vy=abs(s.vy)*.6;s.y=h+.25;s.vx*=.7;s.vz*=.7;s.n=(s.n|0)+1;if(s.n>3)s.hu=1}else weg=1;if(s.my&&weg!==2&&!s.hw){const o=TRHS.find(o=>trSteht(o)&&abs(TX+o.x-s.x)<o.w/2+.6&&abs(o.z-s.z)<o.d/2+.6);if(o){s.hw=1;act('we','trk',TRHS.indexOf(o))}}if(weg)puff(s.x,s.y,s.z,6,2,2)}
  if(weg){TRW_.splice(i,1);continue}D.position.set(s.x,s.y,s.z);D.rotation.set(s.t*7,s.t*5,0);D.scale.setScalar(1);D.updateMatrix();if(s.k)TRTB.setMatrixAt(a++,D.matrix);else TREW.setMatrixAt(b++,D.matrix)}
 TRTB.count=a;TREW.count=b;TRTB.visible=a>0;TREW.visible=b>0;if(a)TRTB.instanceMatrix.needsUpdate=true;if(b)TREW.instanceMatrix.needsUpdate=true}
TEV['trt']=(by,my,id,k)=>{if(id==='e'){if(k)trErsSag(pick(['Aua! Filz!','Vorteil Panzer!','Das stand nicht im Vertrag!']));else{TRRE.fl=now;trErsSag('KALT! Ich kündige!');if(my)inc('jkersatz')}}
 else if(id==='u'){if(k)trUSag(pick(['Eine Mücke?','Hat da jemand Tennis gesagt?','Links hat es gekitzelt.']));else{TRUR.eis=now;TRUR.eisC=ck();trUSag(pick(['Huch! Kalt!','Ist das Wasser schon wieder kalt?','Brrr. Wer macht da auf?']))}}
 else if(id===NET.me&&P.mode===83&&!P.trDr){if(k){setBebe(.2);if(now>(P.trTs||0)){P.trTs=now+3;toast('Ein Tennisball. Sehr treffend.')}}else if((P.trS|0)>1){P.trS--;P.tr3=0;P.trE2=now+25;P.trE=now+25;SFX.schrumpf();toast('Eiswürfel! Das Kostüm läuft ein.',1)}else trSchnitt('Eiskalt eingelaufen.')}};
// ───────── Auf dem Kopf (Modus 85) ─────────
TMODI[85]=(dt,wx,wz,mv,wy)=>{const h=trKopf(P.trA);if(!h||I.jp){P.mode=0;P.trA=null;toAir(0);P.vy=h?7:2;P.vx=wx*6*mv;P.vz=wz*6*mv;return}P.x=h[0];P.y=h[1];P.z=h[2];if(mv)P.yaw=wy;P.sp=0;P.vx=P.vy=P.vz=0;P.pitch=P.roll=0};
TKAM[85]=()=>17;TKLM[85]=()=>{const id=P.trA;SFX.slap();puff(P.x,P.y,P.z,8,3,2);if(id==='e')trErsSag('Wer klopft da? Ich wohne hier nicht.');else if(id==='u')trUSag('Herein.');else act('we','trs',id,0,0);trDram(1)};
TEV['trs']=(by,my,id,dx,dz)=>{if(id!==NET.me||P.mode!==83)return;const a=num(dx,-1,1),b=num(dz,-1,1);SFX.slap();setBebe(.4);if(a||b){if(!P.trB)P.trV=[a*26,b*26];toast((remotes.get(by)?.name||'Jemand')+' klapst. In deiner Grösse.')}else toast('Jemand klopft auf deinen Kopf.')};
TEV['trr']=(by,my,x,z,w,k)=>{const X=num(x,2900,3500),Z=num(z,-300,300),W=num(w,-9,9),q=TRS[num(k,1,3)|0]/18;if(!my)sfxAt('trbrull',X,Z,200,1.200);for(let i=0;i<12;i++)puff(X+sin(W)*(6+i*3)*q,EBN+11*q,Z+cos(W)*(6+i*3)*q,2,3+i*.5,1,0,.7);for(const o of TRHS)if(trSteht(o)&&hypot(TX+o.x-X,o.z-Z)<45*q)o.wo=now;TRHO=now;TRHX=X;TRHZ=Z;TRHR=60*q;
 if(!my&&play&&P.mode<2&&!(P.safe>now)){const dx=P.x-X,dz=P.z-Z,d=hypot(dx,dz)||1;if(d<38*q&&(dx*sin(W)+dz*cos(W))/d>.4){P.y+=.1;P.vx=dx/d*13;P.vz=dz/d*13;P.vy=4;P.mode=2;P.flatT=.8;P.safe=now+1.500;trDram(4)}}};
TEV['trb']=(by,my,x,z,k)=>{if(!my)trStapf(num(x,2900,3500),EBN,num(z,-300,300),TRS[num(k,1,3)|0]*1.500,0)};
TEV['trk']=(by,my,i)=>{const o=TRHS[num(i,0,79)|0];if(!o||!trSteht(o))return;o.wo=now;sfxAt('trkarton',TX+o.x,o.z,40,.6);if(++o.hp>=3){o.hp=0;trFall(o.b,1<<o.q,Math.atan2(o.x-TRX,o.z-TRZ));if(my){inc('jkschacht');trDram(2);sag_({x:TX+o.x,y:EBN,z:o.z},pick(['Das war nur angeklebt.','Hinten steht: Bananen.','Wohnung frei!']))}}};

// ───────── Statisten: laufen auf Runden durch die Strassen, aus der gemeinsamen Uhr ─────────
const TRNX=[77,98,122,146,167],TRNZ=[-67,-46,-22,2,26,46],TRST=[];
{const r=rng(88);for(let i=0;i<20;i++){const a=r()*4|0,b=r()*5|0;TRST.push({i,v:i%4,x0:TRNX[a]+(r()-.5)*4,x1:TRNX[a+1]+(r()-.5)*4,z0:TRNZ[b]+(r()-.5)*4,z1:TRNZ[b+1]+(r()-.5)*4,s0:r()*90,d:r()<.5?1:-1,sp:1.900+r()*1.200,ph:r()*9,fl:-99,dx:0,dz:0,x:0,z:0,yaw:0,art:0})}}
const trStO=o=>({x:TX+o.x,y:EBN,z:o.z});
// Filmteam: 0 Regieassistentin Klara, 1 Kamera, 2 Ton, 3 Licht, 4 bis 7 Requisite. Sie stehen beim Tor
const TRTE=[[79.500,50.800,PI*.5],[80,45.500,PI*.75],[77,41,PI*.6],[75.500,37,PI*.5],[91,45,PI],[92.500,45.500,PI],[89,45.500,PI],[87.500,44.900,PI]].map(([x,z,w],i)=>({i:100+i,x,z,hx:x,hz:z,yaw:w,w0:w,v:[1,0,2,3,4,1,4,3][i],ph:i*1.700,sp:0,fl:-99,dx:0,dz:0,art:0}));
const TRSS=['Ich habe eine Textzeile. Sie lautet «Aaah».','Ich spiele Passant 7. Sieben ist wichtig.','Wegrennen kann ich. Hinrennen übe ich noch.','Mein Haus ist aus Karton. Die Miete nicht.','Ich sterbe in Szene 1. Seit elf Jahren.','Bin ich im Bild?'],TRSP=['AAAH! Mit Gefühl!','Er ist hinter mir! Bin ich im Bild?','Mein Karton!','Nochmals, bitte!','Rennen von Vorteil!'],TRSK=['Das war nicht mein Stuntdouble!','Autsch! War das gut?','Endlich eine Nahaufnahme!','Ich bin in der Gewerkschaft!','Bitte nochmals, ich habe geblinzelt.'],
 TRSC_=[['Wer das Tor offen lässt, wird Hauptrolle.','Okawari sagt, es sei perfekt. Also nochmals.','Szene 1. Elf Jahre. Ich bin zuversichtlich.'],['Ich glaube, die Kamera läuft. Ich glaube.','Unschärfe ist ein Stilmittel.'],['Der Ton ist wunderbar. Man hört nur mich.','Pssst. Ich nehme die Stille auf.'],['Das Licht ist an. Mehr kann ich nicht versprechen.','Wer steckt im Ersatzkostüm? Mein Bruder.'],['Haus aufstellen. Haus umfallen. Haus aufstellen.','Vorsicht, frisch geklebt!'],['Oben ist, wo der Pfeil hinzeigt.','Ich war Architekt. Es hat sich wenig geändert.'],['Klebeband ist alle. Wir nehmen Zuversicht.','Block sieben steht schief. Wie im Leben.'],['Vierzig Sekunden pro Haus. Rekord sind neun.','Bitte nicht atmen, es zieht.']];
TEV['trsl']=(by,my,i,dx,dz)=>{const n=num(i,0,107)|0,o=n>=100?TRTE[n-100]:TRST[n];if(!o||now-o.fl<3)return;o.fl=now;o.dx=num(dx,-1,1);o.dz=num(dz,-1,1);o.art=(o.i+floor(ck()/3))%4;const q=trStO(o);sfxAt('slap',q.x,q.z,50);puff(q.x,q.y+1,q.z,12,4,4);if(my){gain(5);inc('jkstat');kette('Statist')}setTimeout(()=>sag_(q,pick(TRSK)),500)};
function trLeute(dt){TRFM.neu();const off=trOff(),rs=TRGL.filter(g=>g.sz>6),e=tEreig(5);
 const fig=(o,w)=>{const a=now-o.fl,q={x:TX+o.x,y:EBN,z:o.z,yaw:o.yaw,ph:o.ph,sp:o.sp};if(a<3.200){q.sp=0;const u=min(1,a/1.100),b=1-sst(2.500,3.100,a);q.x+=o.dx*6*u*b;q.z+=o.dz*6*u*b;w={};
   if(o.art===0){w.gy=sin(u*PI)*5;w.m=M4(0,.9*(u<1?1:0),0,u*TAU,0,0).multiply(M4(0,-.9*(u<1?1:0),0));w.up=1;if(a>1.100)w={lach:1}}else if(o.art===1){w.gy=sin(u*PI)*1.500;w.lie=a<2.400?1:0}else if(o.art===2){w.panik=1;q.sp=6;q.yaw=now*7}else{w.gy=sin(u*PI)*3;w.m=M4(0,0,0,0,u*18,0);if(a>1.100)w={wink:1}}}
  else{const h=now-TRHO;if(h<.5&&hypot(q.x-TRHX,q.z-TRHZ)<TRHR)w.gy=(w.gy||0)+sin(h/.5*PI)*.9}
  TRFM.put(o.v,q,w)};
 if(off)for(const o of TRST){const a=o.x1-o.x0,b=o.z1-o.z0,[x,z]=trRund(o.s0+o.d*ck()*o.sp,o.x0,o.x1,o.z0,o.z1);const yw=atan2(x-o.x,z-o.z);if(hypot(x-o.x,z-o.z)>.004)o.yaw+=adiff(yw,o.yaw)*min(1,dt*8);o.x=x;o.z=z;o.sp=o.sp;let pa=0;for(const g of rs)if(hypot(g.x-TX-x,g.z-z)<34)pa=1;const zu=TRBL.some((B,i)=>B.m&&abs(TRBX(i)-x)<9&&abs(TRBZ(i)-z)<9);fig(o,pa?{panik:1}:zu?{lach:1}:o.i%5===0?{buch:1}:{});
  if(now>(TRFM.s||0)&&P.mode<3&&hypot(TX+x-P.x,z-P.z)<(pa?14:4.500)){TRFM.s=now+(pa?3:7);sag_(trStO(o),pick(pa?TRSP:TRSS),2.350)}}
 // Team: Requisite läuft zu gefallenen Blöcken, Kamera und Klappe bei Ereignis 5 zum Drehort
 const zu=[];TRBL.forEach((B,i)=>{if(B.m&&ck()-B.t>14)zu.push(i)});
 for(const o of TRTE){const n=o.i-100;let tx=o.hx,tz=o.hz,w={},v=3;if(n>3&&zu.length){const b=zu[(n-4)%zu.length];tx=TRBX(b)+(n-5.500)*1.800;tz=TRBZ(b)+7;v=8}else if(n<2&&e&&TRKL.da){tx=TRKL.x+(n?5:3.200);tz=TRKL.z+(n?4:5.500);v=30}
  if(n>3){const an=abs(o.z-tz)<.4;let ax=an?tx:77,az=o.x<77.600||an?tz:o.z;if(an&&abs(o.x-tx)<.3){ax=tx}const dx=ax-o.x,dz=az-o.z,d=hypot(dx,dz);if(d>.1){const m=min(d,v*dt);o.x+=dx/d*m;o.z+=dz/d*m;o.yaw=atan2(dx,dz);o.sp=v}else{o.sp=0;if(zu.length)w.schieb=1;else{o.yaw=o.w0;w.tuck=n%2}}}
  else{const d=hypot(tx-o.x,tz-o.z);if(d>.1){if(d>40){puff(TX+o.x,EBN+1,o.z,8);o.x=tx;o.z=tz}const m=min(d,v*dt);o.x+=(tx-o.x)/d*m;o.z+=(tz-o.z)/d*m;o.sp=0}const ev=e&&TRKL.da;o.yaw=ev?atan2(TRKL.x-o.x,TRKL.z-o.z):off?o.w0+sin(now*.4+n)*.2:PI*.75;w=n===0?{zeig:1}:n===2?{schieb:1}:n===3?{wink:sin(now*.3)>.5}:{buch:1}}
  const yb=n<2&&e&&TRKL.da?tHoch(TX+o.x,o.z)-EBN:0;if(yb)w.gy=yb;fig(o,w);
  const r=TRAN[['k','c','t'][n]];if(r){const s=sin(o.yaw),c=cos(o.yaw),f=n===1?1:n===0?.55:.3;r.position.set(TX+o.x+s*f+(n===1?c*.6:-c*.32),EBN+yb+(n===0?1.350:n===1?0:1),o.z+c*f+(n===1?-s*.6:s*.32));r.rotation.y=o.yaw}
  if(off&&now>(TRFM.t||0)&&P.mode<3&&hypot(TX+o.x-P.x,o.z-P.z)<4){TRFM.t=now+8;sag_(trStO(o),pick(TRSC_[n]),2.350)}}
 TRFM.fertig()}

// ───────── Ersatzriese ─────────
const trErsSag=t=>{if(now>(TRRE.sg||0)){TRRE.sg=now+2;sag_({x:TX+TRRE.x,y:EBN,z:TRRE.z},t,9)}};
TEV['trer']=(by,my)=>{if(now-TRRE.fl<5||!TRER.visible)return;TRRE.fl=now;sfxAt('slap',TX+TRRE.x,TRRE.z,60);if(my){inc('jkersatz');gain(10);trDram(5)}setTimeout(()=>{trErsSag(pick(['Zwanzig Franken die Stunde. Dafür falle ich nicht um. Doch.','Ich bin Beleuchter! Ich leuchte!','Von innen riecht es nach Pinguin.','Aufhelfen, bitte. Zu viert.']));trStapf(TX+TRRE.x,EBN,TRRE.z,14,0)},700)};
function trErsatz(dt){const an=trOff()&&!TRKF&&!TRGL.some(g=>g.sz>3);if(an!==!!TRRE.da){TRRE.da=an;puff(TX+TRRE.x,EBN+5,TRRE.z,30,8,6);if(!an)trErsSag('Endlich Pause!')}TRER.visible=an;if(!an)return;const a=now-TRRE.fl;
 if(a<5.500)TRRE.sp=lerp(TRRE.sp,0,min(1,dt*8));else trNach(TRRE,trRund(-ck()*4.200,98,146,-46,26),6.500,dt);TRRE.ph=(TRRE.ph||0)+TRRE.sp*dt*.34;const n=floor(TRRE.ph/PI);if(n!==TRRE.n){TRRE.n=n;if(TRRE.sp>1)trStapf(TX+TRRE.x,EBN,TRRE.z,11,0)}
 const s=sin(TRRE.ph),f=a<5.500?sst(0,.7,a)*(1-sst(4.600,5.400,a)):0,o=TRER;o.position.set(TX+TRRE.x,EBN+abs(s)*.25,TRRE.z);o.rotation.set(-f*1.450,TRRE.yaw,s*.09,'YXZ');o.l[0].rotation.x=s*.7;o.l[1].rotation.x=-s*.7;const p=f>.5?sin(now*9)*.5:0;o.a[0].rotation.set(-s*.5,0,-.5-p);o.a[1].rotation.set(s*.5,0,.5+p);
 TRGL.push({id:'e',x:TX+TRRE.x,y:EBN,z:TRRE.z,sz:12,yaw:TRRE.yaw,pi:f>.5});if(now>(TRRE.t||0)){TRRE.t=now+9+Math.random()*6;trErsSag(pick(['Grrr. Steht hier.','Ich sehe nichts! Links oder rechts?','Rennt weg! Bitte!','Hat jemand meine Leiter gesehen?','Ich bin furchterregend. Sagt meine Mutter.']))}}

// ───────── Onkel Urs ─────────
let TRKF=false;const trUSag=t=>{TRUR.sg=now;sag_({get x(){return TX+TRUR.x},get y(){return TRUR.y},get z(){return TRUR.z}},t,17.500)};
const trWach=()=>(S.jk|0)>7||(S.jk|0)===7&&jkF()||TRKF;
// Takt des Kampfes aus der Uhr, 9 s: gehen, ausholen (5 bis 6,6), stossen (6,6 bis 7,6). Gibt 0…1 während des Stosses, −1…0 beim Ausholen
const trStoss=()=>{const u=ck()%9;return u<5?0:u<6.600?-(u-5)/1.600:u<7.600?(u-6.600):0};
TEV['trbg']=(by,my)=>{TRUR.fl=now;const x=TX+BEK[0],z=BEK[1];sfxAt('dumpf',x,z,70);sfxAt('blub',x,z,60);for(let i=0;i<9;i++)puff(x+cos(i*.7)*7,TER,z+sin(i*.7)*7,4,1.500,4);puff(x,TER+14,z,16,5,1);
 if(!my)return;if((S.jk|0)===7&&!jkF()){inc('jkberg');klSpeich();const n=jkN();if(n===1)toast('Stabil. Er hat gerülpst.',1);else if(n===2)toast('Der Schnee ist verrutscht. Darunter ist es warm.',1);else{SFX.gong();setBebe(.4);TRUR.auf=now;setTimeout(()=>rede('Der Berg',['… Sind die zehn Minuten schon um?']),900)}}
 else if(!trWach()){gain(2);toast(pick(['Der Berg blubbert.','Ein Berg mit Gänsehaut.','Er ist warm. Berge sind nicht warm.']))}};
TEV['trul']=(by,my,k)=>{TRUR.fl=now;sfxAt('slap',TX+TRUR.x,TRUR.z,80);if(my&&!k){gain(4);inc('jkurs')}trUSag(k?'Hoppla. Bauch.':TRUR.k>.5?pick(['Ist das mein Badetuch? Nein, ein Haus.','Entschuldigung, ich suche etwas Gestreiftes.','Früher war das hier Wasser.']):pick(['Nur noch fünf Minuten.','Eines Tages gehe ich heim. Nach dem Bad.','Grüss die Kolonie von mir.','Ah, links. Dort juckt es.','Das Tuch ist wieder da. Die Finger bleiben schrumpelig.']));if(TRUR.k<.5){for(let i=0;i<12;i++)puff(TX+BEK[0]+cos(i)*8,TER,BEK[1]+sin(i)*8,4,3,6);sfxAt('splash',TX+BEK[0],BEK[1],60)}};
TEV['tru']=(by,my,dx,dz)=>{if(now-TRUR.hit<2.500||TRUR.k<.9)return;TRUR.hit=now;TRUR.hx=num(dx,-1,1);TRUR.hz=num(dz,-1,1);const x=TX+TRUR.x,z=TRUR.z;sfxAt('boom',x,z,200);sfxAt('trstapf',x,z,200,1.500);for(let i=0;i<20;i++)puff(x+cos(i)*8,EBN+7,z+sin(i)*8,4,8,5);if(tDa(TRUR.x,TRUR.z,150))setBebe(.8);
 if((S.jk|0)===8&&!jkF()&&hypot(P.x-x,P.z-z)<150){inc('jkbauch');gain(my?25:12);klSpeich();const n=jkN();if(n<3)toast('Bauch gegen Bauch: '+n+' von 3',1);trUSag(['','Uff! Das kitzelt. Bist du das Badetuch?','He! So hat mich zuletzt meine Tante begrüsst.','Uiuiui. Mir ist ganz … Badewanne.'][n]);if(n>=3)trFinale()}else trUSag('Uff!')};
function trFinale(){TRUR.fin=now;setTimeout(()=>{for(let b=0;b<20;b++)trFall(b,15,Math.atan2(TRBX(b)-TRUR.x,TRBZ(b)-TRUR.z));trStapf(TX+TRUR.x,EBN,TRUR.z,40,1);setBebe(1);SFX.boom();SFX.crash()},1500);
 setTimeout(()=>{SFX.trklapp();if(P.mode===83)trSchnitt('');rede('Okawari',['Schnitt! Das war die Szene. Elf Jahre. Das war sie.','… Hatte jemand die Kamera an?'],()=>{if((S.jk|0)===8)jkGo(9)})},4200)}
function trUrs(dt){const o=TRUO,w=trWach(),kf=TRKF;TRUR.k=clamp(TRUR.k+(kf?dt/11:-dt/11),0,1);
 const da=typeof TDBERG!=='undefined'?TDBERG.g:TRBG;if(da)da.visible=!w&&TRUR.k<=0;if(typeof TDBERG!=='undefined'){TDBERG.wach=da.visible?0:1;for(const q of TDBERG.fest||[])q.off=!da.visible}o.visible=w||TRUR.k>0;const im=TRUR.k<=0;TRUE_.off=!im;
 if(da&&da.visible){const a=now-TRUR.fl;if(da===TRBG)da.scale.set(1+(a<.8?sin(a*22)*.02*(.8-a):0)+sin(now*.8)*.004,1,1)}
 if(!o.visible)return;const a=now-TRUR.hit,f=now-TRUR.fin<9&&TRUR.fin>-50?sst(.4,1.500,now-TRUR.fin):0;let pit=0,sp=0,yo=0,wi=.13,wk=0;
 if(im){TRUR.x=BEK[0];TRUR.z=BEK[1];TRUR.y=TER-3.400;TRUR.yaw+=adiff(tDa(BEK[0],BEK[1],70)?atan2(P.x-TX-BEK[0],P.z-BEK[1]):.6,TRUR.yaw)*min(1,dt*.8);yo=sin(now*1.100)*.12;const q=now-TRUR.fl;if(q<1)yo+=sin(q*20)*.3*(1-q);wk=(S.jk|0)>8&&sin(now*.5)>-.2?1:0}
 else if(TRUR.k<1){const e=TRUR.k,ox=TRUR.x,oz=TRUR.z;TRUR.x=lerp(BEK[0],98,e);TRUR.z=lerp(BEK[1],-46,e);TRUR.y=lerp(TER-3.400,tHoch(TX+TRUR.x,TRUR.z),sst(0,.08,e));TRUR.yaw+=adiff(atan2(214,60)+(kf?0:PI),TRUR.yaw)*min(1,dt*3);sp=16}
 else{const st=trStoss(),fr=now-TRUR.eis<5;if(!f&&a>2.500&&!fr&&st===0)trNach(TRUR,trRund(ck()*4,98,146,-46,26),9,dt);else{TRUR.sp*=exp(-dt*6);if(a<.6&&!f){TRUR.x+=(TRUR.hx||0)*9*dt;TRUR.z+=(TRUR.hz||0)*9*dt}}
  TRUR.y=EBN;sp=TRUR.sp;if(fr){yo=sin(now*40)*.08}else if(st<0){wi=.3+2*-st;pit=.24*st;if(TRUR.an!==1){TRUR.an=1;const g=trNaechst();if(g)TRUR.zi=atan2(g.x-TX-TRUR.x,g.z-TRUR.z);trUSag(pick(['Achtung, Bauch!','Platz da, ich bücke mich!','Ist es dort? Moment.']))}if(TRUR.zi!=null)TRUR.yaw+=adiff(TRUR.zi,TRUR.yaw)*min(1,dt*3)}
  else if(st>0){yo=sin(st*PI)*2.500;pit=.24*sin(st*PI);wi=1.800;if(TRUR.an!==2&&a>3&&!f){TRUR.an=2;trStapf(TX+TRUR.x,EBN,TRUR.z,24,0);if(P.mode===83&&!P.trB){const dx=P.x-TX-TRUR.x,dz=P.z-TRUR.z,d=hypot(dx,dz)||1;if(d<19){P.trV=[dx/d*38,dz/d*38];setBebe(.6);toast('Hoppla! Sein Bauch war zuerst da.')}}for(const h of TRHS)if(hypot(h.x-TRUR.x,h.z-TRUR.z)<11.500)trFall(h.b,1<<h.q,atan2(h.x-TRUR.x,h.z-TRUR.z))}}else TRUR.an=0;
  if(a<2.500&&!f){pit=0;o.rotation.z=sin(a*9)*.16*(1-a/2.500)}else o.rotation.z=0;TRGL.push({id:'u',x:TX+TRUR.x,y:EBN,z:TRUR.z,sz:16,yaw:TRUR.yaw,pi:f>.5})}
 o.position.set(TX+TRUR.x,TRUR.y+yo,TRUR.z);o.rotation.order='YXZ';o.rotation.y=TRUR.yaw;o.rotation.x=-f*1.480;posePenguin(o,83,sp,pit,0,dt,now);if(!im){const n=floor(o.u.ph/PI);if(n!==TRUR.n){TRUR.n=n;if(sp>1)trStapf(TX+TRUR.x,TRUR.y,TRUR.z,16,0)}}
 if(wi>.2){o.u.L.rotation.z=wi;o.u.R.rotation.z=-wi}if(wk){o.u.R.rotation.set(0,0,-2.400-sin(now*5)*.35)}o.tuch.visible=(S.jk|0)>8;const l=now-TRUR.fl<.3||f>.6||sin(now*.7)>.992?1:(S.jk|0)===7?.55:.001;o.lid.visible=l>.01;o.lid.scale.set(1,l>.9?1:.96,1);o.lid.position.y=l>.9?0:.075;}
const trNaechst=()=>{let b=null,d=1e9;for(const g of TRGL)if(g.id!=='u'){const e=hypot(g.x-TX-TRUR.x,g.z-TRUR.z);if(e<d){d=e;b=g}}return b||(tDa(TRUR.x,TRUR.z,60)?P:null)};

// ───────── Ereignis 5: Klappe! Gedreht wird, wo die meisten stehen ─────────
const TRKL={da:0,x:0,z:0,n:null,r:0,p:0,f:0};
const trRolle=(id,n)=>{let h=n*7+3;for(const c of String(id))h=(h*31+c.charCodeAt(0))%9973;return h%8};
function trKlappe(dt){const e=tEreig(5);for(const s of TRSI)s.visible=false;if(!e||tdX()>500){TRKL.da=0;return}const l=[P,...[...remotes.values()].filter(r=>!r.weg&&fernW(r.x))];
 if(e.t<2||!TRKL.da){let b=P,m=-1;for(const p of l){let n=0;for(const q of l)if(hypot(p.x-q.x,p.z-q.z)<22)n++;if(n>m||n===m&&p.x+p.z<b.x+b.z){m=n;b=p}}TRKL.x=b.x-TX;TRKL.z=b.z;TRKL.da=1}
 if(TRKL.n!==e.n+'|'+floor(ck()-e.t)&&P.mode<5){TRKL.n=e.n+'|'+floor(ck()-e.t);TRKL.r=trRolle(NET.me||'ich',floor(ck()/120));TRKL.p=0;TRKL.f=0;TRKL.kl=P.slaps;SFX.trklapp();const r=TRRO[TRKL.r];setTimeout(()=>toast('Deine Rolle: '+r[0]+'. '+TRRT[r[1]]),1500)}
 let i=0;for(const p of l){if(i>7)break;const r=p===P?TRKL.r:trRolle(p.id,floor(ck()/120)),s=TRSI.find((s,j)=>j===r&&!s.visible)||TRSI.find(s=>!s.visible);if(!s||p.mode===83||p.mode===85)continue;i++;s.visible=true;s.position.set(p.x+cos(p.yaw||0)*-.5,p.y+1.900,p.z+sin(p.yaw||0)*.5);s.rotation.y=atan2(cam.position.x-p.x,cam.position.z-p.z);s.rotation.z=sin(now*3+i)*.06}
 if(!TRKL.f&&e.t>2){const r=TRRO[TRKL.r][1];if(r==='s')TRKL.p=P.sp<.3&&P.mode===0?TRKL.p+dt/8:0;else if(r==='r')TRKL.p+=P.sp>2.500?dt/8:0;else TRKL.p=(P.slaps-TRKL.kl)/5;if(TRKL.p>=1){TRKL.f=1;geld(6);gain(20);inc('jkrolle');SFX.fanf();confetti(P.x,P.y+2,P.z,30);toast(['Der beste Held seit Szene 1.','Ein sehr guter Baum. Gage: 6 Stäbli.','Fast so gut wie der erste Baum.','Man hat Sie gespürt. Gage: 6 Stäbli.','Man wollte sich setzen. Gage: 6 Stäbli.','Passant 7 lebt! Gage: 6 Stäbli.','So böse. Gage: 6 Stäbli.','Lebendiger war keine Leiche.'][TRKL.r],1)}}}

// ───────── Gespräche ─────────
/** Kapitel 5 bis 8. Gibt true zurück, wenn das Gespräch damit erledigt ist. Ruft Okawari auf und die Regieassistentin am Tor */
function trOkawari(w='Okawari'){const n=S.jk|0;if(n>8&&n<13){const F=n===9||jkF();if(F&&n<12){SFX.blaett();rede(w,[...(w==='Okawari'?[]:['Okawari lässt ausrichten:']),...JKA[n+1].a],()=>{if((S.jk|0)===n)jkGo(n+1)});return true}rede(w,[n===10?'Das kalte Becken liegt oben im Badedorf, neben dem Berg. Hineinspringen. Nicht nachdenken.':n===11?'Winzig sein, daneben stehen, klapsen. Noch '+(8-jkN())+' Leute. Mich dürfen Sie auch.':F?'Das war sehr gut. Ich habe nichts gesehen. Reden Sie im Automaten mit Herrn Kozeni.':'Der letzte Automat in der Gasse. Winzig durch den Münzschlitz. Oben leuchten die Knöpfe.']);return true}
 if(n<5||n>8)return false;const v=w==='Okawari'?[]:['Okawari lässt ausrichten:'];
 if(n<7&&jkF()){SFX.blaett();rede(w,[...v,...JKA[n+1].a],()=>{if((S.jk|0)===n)jkGo(n+1)});return true}
 rede(w,n===5?[pick(['Sie sind noch so klein. Zuerst das Kostüm, dann das Wasser, dann der Trockner.','Traurig schauen. Dann hindurchgehen. Noch '+(12-jkN())+' Häuser.'])]:n===6?[pick(['Mehr Gefühl! Rennen Sie, als hätten Sie den Herd angelassen.','Fallen Sie. Aber schön. Noch '+(60-jkN())+' Punkte.'])]:n===7?[jkF()?'Der Berg redet? Dann reden Sie doch zurück. Ich kann nicht mit Bergen.':'Der Berg steht im Grossen Becken, oben im Badedorf. Dreimal klopfen.']:['Er sucht sein Badetuch in meiner Stadt! Bauch gegen Bauch, bitte. Und niemand sagt es ihm.']);return true}
// ───────── Taste E ─────────
TCTX.immer=Object.assign(TCTX.immer||{},{83:1,84:1,85:1});
const trAnz=()=>{if(P.trk){P.trk=0;SFX.gate();toast('Kostüm zurückgehängt.');return}P.trk=1;SFX.gate();inc('jkkost');puff(P.x,P.y+.8,P.z,14,2,2);toast('Sitzt locker. Das Tor im Bauzaun ist offen.')};
TCTX.unshift((x,z)=>{const d=(a,b)=>hypot(x-a,z-b);
 if(P.mode===83){if((P.trS|0)<3&&!P.trDr&&!P.tr3&&d(101,48)<6.500)return{t:'trtro',l:'In den Trockner',f:()=>{P.trDr=now;SFX.trtrom()}};return P.trDr?null:{t:'traus',l:'Kostüm ausziehen',h:1,f:()=>trSchnitt('Freiwillig geschrumpft.')}}
 if(P.mode===84)return{t:'trpaus',l:'Aussteigen',f:()=>{P.mode=0;P.tp_=null;P.x+=cos(P.yaw)*1.600;P.z-=sin(P.yaw)*1.600;SFX.gate()}};if(P.mode===85)return{t:'trkab',l:'Abspringen',f:()=>{I.jp=1}};
 if(d(BEK[0],BEK[1])<13&&(S.jk|0)===7&&jkF())return{t:'trberg',l:'Mit dem Berg reden',f:()=>rede('Onkel Urs',JKA[8].a,()=>{if((S.jk|0)===7){jkGo(8);TRUR.fin=-99}})};
 if(d(BEK[0],BEK[1])<11&&(S.jk|0)>8)return{t:'truu',l:'Mit Onkel Urs reden',f:()=>rede('Onkel Urs',[pick(['Der Film soll gut sein. Ich habe ihn nicht gesehen. Ich war im Weg.','Sag daheim, ich komme zum Znacht. Sag nicht, an welchem Tag.','Zehn Minuten. Höchstens zwanzig Jahre.','Das Tuch lag die ganze Zeit unter mir. Sag es niemandem.'])])};
 if(!trOff())return null;
 if(d(46,22.500)<3.600||d(90.500,49.500)<2.600)return{t:P.trk?'trkaus':'trkan',l:P.trk?'Kostüm ausziehen':'Riesenkostüm anziehen',f:trAnz};
 if(!trIn(x,z,8))return null;
 if(d(96,48)<4.200)return{t:'trquel',l:'Ins Quellwasser steigen',f:()=>{if(!P.trk){toast('Zuerst das Kostüm. Der Ständer steht nebenan.');SFX.no();return}P.mode=83;P.vx=P.vz=0;P.trB=P.trJ=P.trDr=null;P.tr3=0;P.trE2=now+40;P.trZ5=0;SFX.splash();trWachs(1);P.z=min(P.z,46.500);toast('4 Meter. Jetzt in den Trockner nebenan.')}};
 if(d(TRTE[0].x,TRTE[0].z)<2.600)return{t:'trkla',l:'Mit der Regieassistentin reden',f:()=>{if(!trOkawari('Klara Klemm, Regieassistenz'))rede('Klara Klemm, Regieassistenz',[pick(['Der Film ist fertig. Wir drehen weiter. Aus Gewohnheit.','Kostüm, Wasser, Trockner. Danach gehört die Stadt Ihnen.'])])}};
 if(d(78,44)<2.400)return{t:'treis',l:'Drei Eiswürfel nehmen',f:()=>{P.trI=3;P.trIt=now+60;SFX.dose_();toast('Drei Eiswürfel. Klapsen wirft. Grosses wird kleiner.')}};
 for(const a of[28,14])if(d(77,a)<3)return{t:'trpan',l:'In den Kartonpanzer',f:()=>{P.mode=84;P.trk=0;P.tp_={w:PI/2,v:0};P.x=TX+79;P.yaw=PI/2;SFX.gate();inc('jkpanz');toast('Klapsen: Tennisball. Springen: aussteigen.')}};
 let g=null,gd=42;for(const q of TRGL){const e=hypot(q.x-P.x,q.z-P.z);if(q.id!=='ich'&&q.sz>6&&e<gd){gd=e;g=q}}
 if(g&&P.mode<2){if(gd<g.sz*.36+3.500)return{t:'trauf',l:'Auf den Kopf klettern',f:()=>{const id=g.id;tBogen(()=>{const h=trKopf(id);return h?[h[0]-TX,h[1],h[2]]:[P.x-TX,EBN,P.z]},1.100,5,()=>{if(trKopf(id)){P.mode=85;P.trA=id;inc('jkkopf');trDram(5);toast('Schöne Aussicht. Klapsen klopft an.')}})}};
  if(now>(P.trTh||0))return{t:'trthe',l:'Theatralisch fallen',f:()=>{P.trTh=now+4;P.y+=.12;P.vy=4;P.vx=sin(P.yaw)*5;P.vz=cos(P.yaw)*5;P.mode=2;P.flatT=1.300;SFX.squawk();trDram(5);const o=TRST.reduce((a,b)=>hypot(b.x-x,b.z-z)<hypot(a.x-x,a.z-z)?b:a);if(hypot(o.x-x,o.z-z)<14)sag_(trStO(o),pick(['Bravo!','So fällt nur, wer es gelernt hat.','Ich weine. Echt.']))}}}
 return null});
// ───────── Klaps ─────────
TKLAPS.unshift((x,z)=>{
 if(P.trI>0&&trIn(x,z,25)){P.trI--;trWurf(0);if(!P.trI)toast('Das war der letzte Eiswürfel.');return true}
 if(hypot(x-BEK[0],z-BEK[1])<9.500&&TRUR.k<=0&&(trWach()||(S.jk|0)===7)){if(cos(atan2(BEK[0]-x,BEK[1]-z)-P.yaw)<0)return false;SFX.slap();act('we',trWach()&&!((S.jk|0)===7)?'trul':'trbg',0);return true}
 if(!trIn(x,z,14))return false;const fx=sin(P.yaw),fz=cos(P.yaw),vor=(a,b,r)=>{const dx=a-x,dz=b-z,d=hypot(dx,dz);return d<r&&(d<.9||(dx*fx+dz*fz)/d>.2)?d:99};
 let b=null,bd=99;for(const o of[...TRTE,...(trOff()?TRST:[])]){if(now-o.fl<4)continue;const d=vor(o.x,o.z,2.400);if(d<bd){bd=d;b=o}}if(b){act('we','trsl',b.i,r2(fx),r2(fz));return true}
 for(const g of TRGL)if(g.id!=='ich'&&vor(g.x-TX,g.z,g.sz*.36+3)<99){if(g.id==='e')act('we','trer');else if(g.id==='u')act('we','trul',0);else act('we','trs',g.id,r2(fx*.4),r2(fz*.4));trDram(2);return true}
 for(let i=0;i<80;i++){const o=TRHS[i];if(trSteht(o)&&abs(o.x-x-fx)<o.w/2+.6&&abs(o.z-z-fz)<o.d/2+.6){SFX.slap();act('we','trk',i);return true}}
 return false});
TTREF.push((n,x,y,z,R)=>{if(!trOff()||!trIn(x-TX,z,10))return;for(const o of[...TRST,...TRTE])if(now-o.fl>4)n(trStO(o),(a,b)=>act('we','trsl',o.i,r2(a),r2(b)))});
TZIEL.push(dot=>{const n=S.jk|0;if(n===5||n===6)dot(TX+(jkF()?TRTE[0].hx:P.trk||n===6?TRTOR[0]:46),jkF()?TRTE[0].hz:P.trk||n===6?TRTOR[1]:22,'#ffc22e',6+sin(now*5),'#fff');else if(n===7)dot(TX+BEK[0],BEK[1],'#ffc22e',6+sin(now*5),'#fff');else if(n===8)dot(TX+TRUR.x,TRUR.z,'#d8322f',7+sin(now*5),'#ffc22e');for(const g of TRGL)if(g.id!=='ich'&&g.id!=='u')dot(g.x,g.z,'#3f9a5a',6)});
// ───────── Netz: [Kampf, Stufe, Brüllen, Sitz, Kostüm, gefallene Blöcke …] ─────────
const TRNI=TNETZ.length,trCode=(b,i)=>i*16+b.m+320*(round(b.t)%1000)+320000*(((round(b.w/TAU*16)%16)+16)%16);
TNETZ.push(()=>[(S.jk|0)===8&&trKampf()?1:0,P.mode===83?P.trS|0:0,P.trR>now?1:0,P.mode===85?P.trA:0,P.trk||P.mode===83?1:0,...TRBL.map((b,i)=>b.m?trCode(b,i):0).filter(Boolean)]);
let trNz=0;function trNetz(){if(now<trNz)return;trNz=now+.25;for(const r of remotes.values()){const a=tNetz(r,TRNI);r.trn=Array.isArray(a)?[num(a[0],0,1),num(a[1],0,3)|0,num(a[2],0,1),typeof a[3]==='string'?a[3].slice(0,40):0,num(a[4],0,1)]:null;if(!r.trn)continue;
  // Wer später kommt: gefallene Blöcke übernehmen
  for(const c of a.slice(5,25)){const v=num(c,0,6e6)|0,i=(v%320)>>4,m=v&15,t=floor(v/320)%1000,w=floor(v/320000)/16*TAU,al=((round(ck())%1000)-t+1000)%1000;if(i<20&&al<37&&al>2&&m&~TRBL[i].m&&ck()-(TRBL[i].auf||-99)>5)trFall(i,m,w,ck()-al)}}}

// ───────── Takt ─────────
TTAKT.push(dt=>{const off=trOff();trNetz();TRKF=trKampf();TRLI.value=lerp(TRLI.value,off?1:0,min(1,dt));TRLK.visible=off;TRLK.material.opacity=.07+.012*sin(now*13)*sin(now*3.100);
 for(const o of TRTU)o.rotation.y=lerp(o.rotation.y,off?o.s*1.900:0,min(1,dt*2));TRTR.off=off;TRTU.t[0].visible=off;TRTU.t[1].visible=!off;
 // Riesen sammeln: ich und die Mitspieler. Der Ersatzriese und Urs hängen sich selbst an
 TRGL=[];if(P.mode===83)TRGL.push({id:'ich',x:P.x,y:P.y,z:P.z,sz:TRS[P.trS|0],yaw:P.yaw});for(const r of remotes.values()){if(r.weg||!r.trn)continue;trKos(r.o,r.trn[4]);if(r.mode===83&&r.trn[1]){const sz=TRS[r.trn[1]];TRGL.push({id:r.id,x:r.x,y:r.y,z:r.z,sz,yaw:r.yaw,pi:r.pitch>1});const n=floor(r.o.u.ph/PI);if(n!==r.trs){r.trs=n;if(r.sp>1)trStapf(r.x,r.y,r.z,sz,0)}r.lb.position.y=r.y+sz+1.500}}
 trUrs(dt);trErsatz(dt);
 for(const r of remotes.values())if(r.trn&&r.mode===85&&r.trn[3]){const h=trKopf(r.trn[3]===NET.me?'ich':r.trn[3]);if(h){r.x=h[0];r.y=h[1];r.z=h[2];r.o.position.set(...h.slice(0,3));r.lb.position.set(h[0],h[1]+2,h[2])}}
 trKos(avatar,P.trk||P.mode===83);if(P.mode===83&&!P.trDr&&!P.trB&&!P.trJ&&avatar){const n=floor(avatar.u.ph/PI);if(n!==P.trn){P.trn=n;if(P.sp>1.500)trStapf(P.x,P.y,P.z,TRS[P.trS|0],1)}}
 for(const o of TRHS)if(o.s)o.s.th=P.mode===83&&P.trS>1||P.mode===85;
 // Häuser: fallen, liegen, nach 40 s wieder aufstehen
 let da=0;for(let b=0;b<20;b++){const B=TRBL[b];if(B.m&&ck()-B.t>40){B.m=0;B.auf=ck();for(let q=0;q<4;q++)TRHS[b*4+q].an=0;sfxAt('trkarton',TX+TRBX(b),TRBZ(b),60)}}
 TRHS.forEach((o,i)=>{const z=o.an,vor=o.f;if(z>o.f){o.t=(o.t||0)+dt;if(o.t>o.lag)o.f=min(1,o.f+dt*1.500*(.35+o.f*2))}else if(z<o.f)o.f=max(0,o.f-dt*.8);else o.t=0;if(o.f<.05&&!z&&o.s.off&&!(abs(P.x-TX-o.x)<o.w/2+.6&&abs(P.z-o.z)<o.d/2+.6&&P.y<EBN+3))o.s.off=false;if(o.f!==vor||now-o.wo<.8){da=1;TRHM.setMatrixAt(i,trMat4(o));if(o.f===1&&vor<1)puff(TX+o.x+sin(o.w_)*4,EBN+.4,o.z+cos(o.w_)*4,7,4,2)}});if(da)TRHM.instanceMatrix.needsUpdate=true;
 trWurfTakt(dt);
 // Panzer: zwei geparkte, dazu alle fahrenden
 let n=0;const pz=(x,y,z,w,s)=>{if(n<14)TRKP.setMatrixAt(n++,M4(x,y+(s?abs(sin(now*9))*.07:0),z,0,w,s?sin(now*9)*.03:0))};for(const a of[28,14])pz(TX+77,EBN,a,PI/2,0);if(P.mode===84)pz(P.x,P.y,P.z,P.yaw,P.sp>1);for(const r of remotes.values())if(r.mode===84&&!r.weg&&fernW(r.x))pz(r.x,r.y,r.z,r.yaw,r.sp>1);TRKP.count=n;TRKP.instanceMatrix.needsUpdate=true;
 trKlappe(dt);const nah=tDa(TRX,TRZ,150)||tEreig(5);if(nah)trLeute(dt);else{TRFM.neu();TRFM.fertig()}for(const k in TRAN)TRAN[k].visible=!!nah;
 if(!play)return;const x=P.x-TX,z=P.z;if(P.trI>0&&now>P.trIt){P.trI=0;toast('Die Eiswürfel sind geschmolzen.')}
 // Vor Kapitel 5 ist zu: Lärm und Staub, und wer hineingerät, fliegt hinaus
 if(!off){if(nah&&now>(TRKL.la||0)){TRKL.la=now+3+Math.random()*5;const a=TRBX(floor(Math.random()*20)),b=TRBZ(floor(Math.random()*20));sfxAt(pick(['dumpf','trkarton','trstapf','trklapp']),TX+a,b,120);for(let i=0;i<5;i++)puff(TX+a+i,EBN+3,b,10,6,7)}if(trIn(x,z,-.4)&&P.y<EBN+13&&trKl()&&P.mode!==77){inc('jkschn');trSchnitt('Wer ist das? Bitte ausserhalb der Stadt umherirren.',1)}return}
 // Dramatik: vor einem Riesen davonrennen
 if(P.mode!==83&&P.mode!==77){let g=null,gd=36;for(const q of TRGL){const e=hypot(q.x-P.x,q.z-P.z);if(q.sz>6&&e<gd){gd=e;g=q}}if(g){const weg=P.sp>2&&(P.vx*(P.x-g.x)+P.vz*(P.z-g.z))/(P.sp*gd+.1)>.2;trAcc+=dt*(P.mode===85?.5:P.mode===84?.5:weg?1.300:0);if(trAcc>=1){trAcc--;trDram(1)}}}});
TWEG_.push(()=>{if(P.mode>82&&P.mode<86)P.mode=0;P.trk=0;P.trS=0;P.trI=0;P.trA=null;for(const o of[avatar,...[...remotes.values()].map(r=>r.o)])if(o?.u?.trk){o.u.trk.removeFromParent();o.u.trk=null}TRGL=[];TRW_.length=0;TRUR.k=0;TRRE.da=0});
if(window.__test)Object.assign(window.__test,{TRUR,TRRE,TRBL,trOkawari});
