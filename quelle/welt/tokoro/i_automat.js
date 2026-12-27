// ═════════ Im letzten Automaten: drei Hallen, fünffach gross gebaut. Man läuft darin in normaler Grösse ═════════
// Örtlich bei x 618 bis 662, z -15 bis 15, Böden auf 200, 207 und 214. Modus 95: auf einer Dose oder Münze. P.tiD: drin
const TIX=TIN[0],TIY=TIN[1],TIH=[TIY,TIY+7,TIY+14],TIDR=x=>x>500,A39=TDAU[39];
Object.assign(SFX,{
 tihup:()=>{for(const f of[220,277])tone(f,f*.98,.7,.22,'sawtooth',0,.01);hiss(500,.6,.2,1,400)},
 muenz:()=>{for(let i=0;i<6;i++)tone(2100+i%2*700,1900,.12,.2/(1+i*.4),'triangle',i*.09,.002)},
 feder:()=>{for(let i=0;i<7;i++)tone(180+i*50,320+i*60,.07,.22,'square',i*.03,.003)},
 dosrol:()=>{hiss(320,.7,.4,1,260);tone(90,110,.5,.2,'triangle')}});
let tiA=null,tiK=null,tiM=null,tiL=null,tiP=null,tiF=null,tiS=null;           // Knöpfe, Dosen, Münzen, Lampen, Fensterladen, Feder, Schieber
TATL.push(()=>{const S=tSchild;S('ti0','AUSGABE',360,90,'#d8322f','#fff');S('ti1','LAGER',360,90,'#2f5fa8','#fff');S('ti2','KNÖPFE',360,90,'#1fae9a','#fff');S('tiv',['VERBEUGEN.','AUCH WENN ES NIEMAND SIEHT.'],420,130,'#fdf6e2','#1d2433',.66,'#1d2433');S('tiu',['UNFALLFREI SEIT','0 TAGEN'],320,130,'#1fae5a','#fff',.7);S('tir','RÜCKGABE',260,80,'#ffc22e','#1d2433');S('tip','PAUSENRAUM',360,80,'#8a5bc0','#fff');
 tFeld('tid',200,300,x=>{const g=x.createLinearGradient(0,0,200,0);g.addColorStop(0,'#c9cede');g.addColorStop(.5,'#fff');g.addColorStop(1,'#b5bccb');x.fillStyle=g;x.fillRect(0,0,200,300);x.fillStyle='#d8322f';x.fillRect(0,50,200,200);x.fillStyle='#fff';x.font='54px '+TSCH;x.textAlign='center';x.fillText('KAFFEE',100,140,180);x.fillText('oder so',100,200,180)})});
// ── Belegschaft: arbeitet und schläft abwechselnd am selben Platz ──
TLTR.push(()=>['#2f8f8a','#28506a','#ffc22e',0,1,[...flHut('#2f8f8a'),[RBX(.2,.14,.02),'#fff',M4(.13,1.2,.3)],tlGurt('#ffc22e')],{schuh:'#1d2433'}],
 ()=>['#f4f6fa','#30364d','#1fae9a',2,4,[[RBX(.09,.5,.03),'#1fae9a',M4(0,1.2,.3)],[RBX(.34,.44,.04),'#8a6242',M4(.3,1.12,.36,-.4)],[RBX(.28,.36,.02),'#fff',M4(.3,1.13,.385,-.4)],...[-1,1].map(s=>[new T.TorusGeometry(.06,.01,6,14),'#1a1d2e',M4(s*.088,1.795,.235)])],{schuh:'#1d2433'}]);
Object.assign(TLS,{schicht:[['Wir haben nie Pause. Dafür sechzig Sekunden Nacht.','Draussen soll es ein Draussen geben.','Gestern kam eine Münze mit Loch. Wir reden noch davon.','Knopf leuchtet, Dose schieben, verbeugen.','Mein Vater war schon Getränk. Also in der Abteilung.'],['Arbeitsunfall! Endlich!','Das zählt als Pause!','Schreiben Sie das auf! Null Tage!']],
 Kozeni:[['Der Kunde hat immer recht. Auch wenn er Suppe wollte und Socken bekommt.','Ich leite diese Schicht seit 1987. Sie ist noch nicht fertig.','Manchmal hört man oben jemanden «Nochmals, bitte» sagen. Das ist die Lüftung.'],['Bitte im Sitzen klapsen. Vorschrift.','Das kommt in den Rapport!']],
 Nejiko:[['Ich klebe Etiketten. «Fast neu» ist mein bestes.','Suppe, Socke, Fisch. Von hinten sieht alles gleich aus.','Heute habe ich mich selbst etikettiert. Ich bin jetzt Kaffee.'],['Jetzt klebt eine Etikette auf Ihnen. Da steht «Luft».','Vorsicht, frisch geklebt!']]});
// Plätze: x, Stock, z, Blick. Zwei Leute pro Platz, der neunte schläft immer
const TIPL=[[-12,2,10.500,0,{schieb:1}],[6,2,10.500,0,{schieb:1}],[-4,1,-2,PI/2,{tuck:1}],[9,0,-7.500,0,{schieb:1}]];
const tiSchicht=()=>{const c=ck();return[floor(c/60),c%60]};
for(let i=0;i<9;i++){const p=TIPL[i>>1],e=i%2,x=p?p[0]+e*1.700:15.500,f=p?p[1]:1,z=p?p[2]-e*1.200:7,o={v:14,k:'schicht',x:TIX+x,z,y:TIH[f],yaw:p?p[3]:PI,w:{},tief:0};
 o.tu=i>7?o=>{o.w={lie:1}}:(o,t)=>{const[n,s]=tiSchicht(),an=(n+i)%2===0,b=tiO.find(q=>now-q.dank<1.600);o.w=an&&!(s<1.500+i*.2)?b?{bow:sin(clamp((now-b.dank)/1.600,0,1)*PI)*1.050}:p[4]:{lie:1}};TLROH.push(o)}
TLROH.push({v:15,k:'Kozeni',name:'Kozeni',x:TIX-10,z:-7,y:TIH[0],yaw:.6,w:{buch:1}},{v:14,k:'Nejiko',name:'Nejiko',x:TIX-14.500,z:-7,y:TIH[1],yaw:PI/2,w:{tuck:1}});
TBAU.push(function*(g){const Z=tAt.Z;for(const n of['Kozeni','Nejiko']){const o=TLEUT.find(o=>o.k===n);if(o&&n==='Kozeni')o.rede=tiKozeni}
 const tMi=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.55}),'tokinn',{color:`vec3 p_=vWP,n_=abs(vWN);vec2 u_=n_.y>.6?p_.xz:n_.x>.6?p_.zy:p_.xy;float gr_=step(max(max(vColor.r,vColor.g),vColor.b)-min(min(vColor.r,vColor.g),vColor.b),.22);
  vec2 f_=abs(fract(u_/4.)-.5)*4.;float na_=smoothstep(1.92,1.975,max(f_.x,f_.y));vec2 r_=abs(f_-1.72);float ni_=smoothstep(.10,.06,length(r_));
  diffuseColor.rgb*=1.-.38*na_*gr_;diffuseColor.rgb*=1.+.22*ni_*gr_;diffuseColor.rgb*=.90+.16*fbm(u_*.7)+.05*vn(vec2(u_.x*9.,u_.y*.8));
  if(n_.y>.6&&gr_>.5){float w_=smoothstep(.62,.80,fbm(u_*.35+7.));diffuseColor.rgb*=1.-.18*w_;}
  if(gr_<.5){float s_=step(.5,fract((u_.x+u_.y)*.55));float gb_=step(.75,diffuseColor.r)*step(.4,diffuseColor.g)*step(diffuseColor.b,.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.035,.06),s_*gb_*.92);}`});
 const W='#e8edf5',B='#8f99b3',D='#5d6478',gi=new T.Group();g.add(gi);
 bau(()=>{kFrame(TX+TIX,TIY,0,0);
  // Hülle, vorn bei x 22 mit der Öffnung für das Schaufenster
  kBox(0,-1,0,46,1,32,B,1);kBox(0,21,0,46,1,32,D,1);for(const s of[-1,1])kBox(0,0,s*15.500,46,21,1,W,1);kBox(-22.500,0,0,1,21,30,'#d8322f',1);
  kBox(22.500,0,0,1,8.500,30,'#d8322f',1);kBox(22.500,13.500,0,1,7.500,30,'#d8322f',1);for(const s of[-1,1])kBox(22.500,8.500,s*10.500,1,5,9,'#d8322f',1);
  // Böden mit Rampen: hinauf in den ersten Stock an der Wand z 13, in den zweiten an der Wand z -13
  kBox(-1,6.600,-2,42,.4,26,B,1);kBox(21,6.600,0,2,.4,30,B,1);kRamp(0,13,3.400,40,0,7,'#c9a45e',PI/2);
  kBox(-1,13.600,2,42,.4,26,B,1);kBox(-21,13.600,0,2,.4,30,B,1);kRamp(0,-13,3.400,40,0,7,'#c9a45e',-PI/2)},tMi,gi);yield .3;
 bau(()=>{kFrame(TX+TIX,TIY+7,0,0);kRamp(0,-13,3.400,40,0,7,'#c9a45e',-PI/2);
  // Lager: zwei Regale, dazwischen die Gasse mit der Feder
  for(const s of[-1,1]){for(let i=0;i<5;i++)kBox(-15+i*5,0,-2+s*4.600,.3,5.600,2.600,D,1);for(let k=0;k<3;k++)kBox(-5,.2+k*2,-2+s*4.600,20.300,.2,2.600,'#c9cede',1);
   for(let i=0;i<4;i++)for(let k=0;k<3;k++){const x=-12.500+i*5,y=.4+k*2,q=(i*2+k+(s>0?1:0))%4;if(q===0)for(const a of[-1,1])kP('cyl 14 1',M4(x+a*1.050,y,-2+s*4.600,0,0,0,.75,1.550,.75),['#d8322f','#2f5fa8','#ffc22e'][(i+k)%3]);else if(q===1){kP('box',M4(x,y,-2+s*4.600,0,.2,0,1.900,.7,1.500),'#1fae9a');kP('box',M4(x-.5,y+.7,-2+s*4.600,0,.2,0,.9,.85,1.400),'#e8364f')}else if(q===2)for(const a of[-1,1])kP('cyl 16 1.250',M4(x+a*1.050,y,-2+s*4.600,0,0,0,.72,1.100,.72),'#fff6ea');else kP('sph 12 8',M4(x,y+.6,-2+s*4.600,0,.4,0,1.600,.62,.75),'#7fa8c8')}}
  // Pausenraum: Knopf als Tisch, Reiskorn als Bank, der Pausenautomat
  kBox(8,0,3,.25,2.600,9,W,1);kCyl(14,0,4,.25,.7,D,10);kCyl(14,.7,4,1.500,.16,'#ff6f9c',22);for(const a of[-1,1])for(const b of[-1,1])kP('cyl 10 1',M4(14+a*.4,.84,4+b*.4,0,0,0,.17,.03,.17),'#8a2f4a');for(const s of[-1,1]){kP('sph 14 10',M4(14,.3,4+s*2.500,0,0,0,1.300,.36,.45),'#fbf6e6');if(!kS)kBox(14,0,4+s*2.500,2.200,.6,.8,'#000',1)}
  kBox(18.500,0,-6,1.500,2.300,1,'#ffc22e',1);kBox(18.500,0,-5.450,.9,.3,.14,D,0)},tMi,gi);yield .6;
 bau(()=>{kFrame(TX+TIX,TIY,0,0);
  // Ausgabe: Förderband, Klappe
  kBox(0,0,-4,42,.5,3,D,1);for(const s of[-1,1])kBox(0,.5,-4+s*1.600,42,.35,.2,'#ffc22e',0);kBox(21.930,0,-4,.16,3.200,3.600,'#1d2433',0);for(let i=0;i<3;i++)kBox(21.800,.5+i*.9,-4,.1,.12,3.400,'#8f99b3',0);
  // Rückgabetasten: auf jedem Stock eine
  for(let f=0;f<3;f++){const y=f*7;kBox(-21.800,y+.9,-6,.4,1.300,1.300,D,0);kP('cyl 18 1',M4(-21.550,y+1.550,-6,0,0,-PI/2,.45,.25,.45),'#d8322f')}
  // Münzrinne und Waage am Eingang
  kBox(-16,0,-10,3,.3,3,'#c9cede',1);kBox(-20.500,0,-9.800,.3,3,.3,D,0);kP('cyl 24 1',M4(-20.400,3.600,-9.800,0,0,-PI/2,.9,.25,.9),'#fff');kP('box',M4(-20.100,3.800,-9.800,.5,0,0,.06,.7,.08),'#d8322f');
  // Zahnräder und Kabel an der Rückwand
  for(let i=0;i<5;i++){const x=-14+i*7,y=3+i%2*1.400;kP('cyl 24 1',M4(x,y,-14.900,PI/2,0,0,1.700-i%2*.5,.3,1.700-i%2*.5),['#c9a45e','#8f99b3'][i%2]);for(let k=0;k<10;k++){const a=k/10*TAU,r=1.800-i%2*.5;kP('box',M4(x+cos(a)*r,y+sin(a)*r,-14.750,0,0,a,.4,.35,.3),['#c9a45e','#8f99b3'][i%2])}}
  for(const[x,y]of[[-20,1],[-6,8],[12,15]])kP('box',M4(x,y+2.500,-14.700,0,0,0,.2,3.500,.2),'#e8364f')},tMi,gi);yield .75;
 const b=(n,x,f,h,z,ry,w,q)=>tBild(n,TIX+x,TIH[f]+h,z,ry,w,q);b('ti0',-3,0,5,14.940-3.700,PI,5.600,1.400);b('ti1',-21.900,1,4.400,2,PI/2,5.600,1.400);b('ti2',0,2,5.600,14.900,PI,5.600,1.400);b('tiv',-10,2,4.600,14.900,PI,5,1.550);b('tiu',10,2,4.600,14.900,PI,4,1.600);b('tip',7.840,1,3.200,3,-PI/2,3.600,.8);b('auA',18.500,1,1.250,-5.490,0,1.300,1.950);for(let f=0;f<3;f++)b('tir',-21.900,f,3,-6,PI/2,2.600,.8);
 for(const[x,z]of[[-6,-14.900],[8,-14.900]])b('tid',x,0,3.400,z,0,2.600,3.900);
 // Bewegliches
 tiA=tdIM(gi,merge([[cyl(1.050,1.050,1.200,22),'#ffffff',M4(0,0,0,PI/2)],[cyl(.5,.5,.4,16),'#b5bccb',M4(0,0,-.7,PI/2)]]),12,SHINY);
 tiK=tdIM(gi,merge([[new T.CylinderGeometry(1,1,2.600,24,26),p=>{const a=abs(p.y);return a>1.150?'#dfe4ee':a>.95?'#8f99b3':a<.3?'#fff6ea':a<.38?'#ffc22e':'#d8322f'},M4(0,0,0,PI/2)],[RBX(.4,.1,.1),'#8f99b3',M4(0,.3,1.330)]]),6,SHINY);
 tiM=tdIM(gi,merge([[cyl(1.300,1.300,.26,30),p=>hypot(p.x,p.z)>1.080?'#b98a2a':'#ffcf4a',M4(0,0,0,0,0,PI/2)],[RBX(.3,1.100,.8),'#d8a23a']]),5,SHINY);
 tiL=tdIM(gi,new T.SphereGeometry(.34,14,10),12,new T.MeshStandardMaterial({emissive:'#ffffff',emissiveIntensity:.25,roughness:.3}),false);
 tiP=bauFrei(()=>{kFrame(0,0,0,0);kBox(0,0,0,.5,5,12,'#b52a28',0);for(let i=0;i<5;i++)kBox(-.3,.4+i,0,.12,.2,11.600,'#8f1f1e',0)},tMi,gi);tiP.position.set(TX+TIX+22.500,TIY+8.500,0);tiP.s=addS({t:0,x:TX+TIX+22.500,z:0,hx:.5,hz:6,c:1,s:0,y0:TIY+8.500,y1:TIY+13.500});
 tiF=mesh(new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:73},(_,i)=>new V3(i/72,cos(i*.7)*.9,sin(i*.7)*.9))),220,.12,7),new T.MeshStandardMaterial({color:'#c9d2e6',roughness:.25,metalness:.4}));gi.add(tiF);tiS=bauFrei(()=>{kFrame(0,0,0,0);kBox(0,.2,0,.3,2.600,3.600,'#ffc22e',0);kBox(.16,.9,0,.05,.5,3.600,'#1d2433',0)},tMi,gi);
 // Draussen vor dem Fenster: ein Studio in einer Schuhschachtel
 bauFrei(()=>{kFrame(TX+TIX+46,TIY-22,0,0);kBox(0,0,0,1,60,110,'#c49a62',0);kBox(-12,0,0,30,1,110,'#d9a05a',0);for(const s of[-1,1]){kBox(-8,0,s*24,3,48,3,'#30364d',0);kP('box',M4(-9.500,46,s*24,0,0,.4,4,5,9),hdr(2.400,2,1.400))}kBox(-1,26,0,1,9,30,'#fff',0);kBox(-1.600,29,0,.2,3,26,'#d8322f',0)},tMi,gi);
 gi.traverse(o=>{if(o.isMesh)o.castShadow=false});yield 1});
TWEG_.push(()=>{tiA=tiK=tiM=tiL=tiP=tiF=tiS=null;P.tiD=0;P.mz=null;tiO.length=0});

// ───────── Hinein und hinaus ─────────
const tiVor=()=>{const o=A39;return[o.x+(o.x<-34?1.700:-1.700),EBN+.1,o.z]};
function tiRein(){P.tiR=max(30,(P.klT||0)-now);SFX.muenz();tBogen(()=>[A39.x+(A39.x<-34?.5:-.5),EBN+1.550,A39.z],.8,.9,()=>{fade(()=>{P.klT=0;P.klW=0;P.pla=0;P.gr=1;P.tiD=1;P.x=TX+TIX-16.500;P.z=-10;P.y=TIY+5.800;P.mode=0;toAir(0);P.vx=1;P.vy=0;P.vz=1.500;P.yaw=.9;P.safe=now+2;wKam(.9,.2);SFX.muenz();inc('jkmuenz');
  setTimeout(()=>{if(!TIDR(tdX()))return;toast('Gewogen: Falschgeld. Darf bleiben.',1);if(!P.tiG){P.tiG=1;setTimeout(()=>{if(TIDR(tdX())&&(S.jk|0)<13)rede('Herr Kozeni',['Sie sind die Verstärkung? Wir haben 1987 danach gefragt.','Oben leuchten Knöpfe. Knopf leuchtet, Dose schieben, verbeugen.','Der Kunde sieht es nicht. Wir verbeugen uns trotzdem.'])},1900)}},900)})})}
function tiRaus(t){P.mz=null;SFX.automat();fade(()=>{P.tiD=0;const[x,y,z]=tiVor();P.x=TX+x;P.y=y+.6;P.z=z;P.mode=0;toAir(0);P.vx=A39.x<-34?3:-3;P.vz=0;P.vy=3;P.yaw=A39.x<-34?PI/2:-PI/2;P.safe=now+1;schrumpfe(max(25,P.tiR||25));P.gr=KLEIN;wKam(P.yaw,.2);SFX.plopp();A39.w=now+.6;if(t)toast(t)})}

// ───────── Bestellungen: Alle neun Sekunden leuchtet ein Knopf, dazu jede Bestellung von draussen ─────────
// Eintrag {id, b: Knopf, t: Beginn (ck), von: Mitspieler, ok, dank}. Die gewöhnlichen folgen aus der gemeinsamen Uhr
const tiO=[],tiWas=['Suppe','Socken','ein Fisch','frische Luft','Kaffee','ein Knopf','noch ein Knopf','eine Erbse'];
const tiNeu=(id,b,t,von)=>{if(!tiO.some(o=>o.id===id))tiO.push({id,b,t,von,ok:0,dank:-99,an:now});while(tiO.length>14)tiO.shift()};
{const a=TEV.tda;TEV.tda=(by,my,i)=>{a(by,my,i);if(now-(TEV.tiZ||-9)>4){TEV.tiZ=now;const t=ck();tiNeu('k'+by+floor(t),floor(t*7)%12,t,by);tiMz=t}}}
let tiMz=-99;                                                           // letzte Münze von draussen
TEV.tib=(by,my,id,b,w)=>{const o=tiO.find(o=>o.id===id);if(o&&o.ok&&!my)return;b=num(b,0,11)|0;w=num(w,0,tiWas.length-1)|0;if(o){o.ok=1;o.dank=now}const x=TX+TIX-17+b*3;sfxAt('dosrol',x,14,60);sfxAt('klick',x,14,60);puff(x,TIH[2]+1.700,13.400,12,2,2);
 if(my){inc('jkschicht');gain(10);SFX.kasse();toast(pick(['Verbeugt. ','Geliefert. ','Der Kunde ist zufrieden. '])+'Er bekam: '+tiWas[w]+'.');if((S.jk|0)===12&&jkF()&&!P.tkF2){P.tkF2=1;setTimeout(()=>{SFX.fanfare();toast(jkK().f)},1400)}}
 else if(o&&o.von===NET.me){toast('Aus dem Automaten kommt noch etwas: '+tiWas[w]+'.');tdEss(12)}};
const tiKn=(x,z)=>{if(P.y<TIH[2]-1||z<8)return null;let b=null,m=2.600;for(const o of tiO){if(o.ok||ck()-o.t>27)continue;const d=hypot(x-(TIX-17+o.b*3),z-13.500);if(d<m){m=d;b=o}}return b},tiDien=o=>{o.ok=1;o.dank=now;tAct('tib',o.id,o.b,floor(Math.random()*tiWas.length))};

// ───────── Dosen auf dem Band und Münzen durch die Decke (95) ─────────
const tiDos=n=>{const t=ck()-n*7;return t<0||t>17?null:{x:TIX-21+t*2.480,y:TIY+1.500,z:-4,r:t*2.480,top:1}};
const tiMue=n=>{const t=ck()-n*13;if(t<0||t>24)return null;const a=n*1.700+max(0,t-1.200)*.42;return{x:TIX+cos(a)*13,y:TIY+1.300+(t<1.200?(1-t/1.200)**2*4.800:abs(sin((t-1.200)*7))*max(0,1.900-t)*1.200),z:4.600+sin(a)*3.600,w:atan2(-sin(a)*13,cos(a)*3.600),r:t*5,top:1.300,aus:t>23}};
const tiRoll=z=>z.d?tiDos(z.n):tiMue(z.n);
TMODI[95]=dt=>{const m=P.mz,q=m&&tiRoll(m);if(!q||q.aus){P.mz=null;P.mode=0;if(m&&m.d){SFX.dosrol();tiRaus('Ausgegeben. Du warst eine Dose.')}else{toAir(0);P.vy=5;toast('Die Münze ist umgefallen. Kopf.')}return}
 m.t+=dt;P.x=TX+q.x;P.y=q.y+q.top;P.z=q.z;P.yaw=m.d?PI/2:q.w;P.sp=5;P.pitch=0;m.u=(m.u||0)+(I.x*2.600+sin(now*1.900+m.n)*1.300)*dt;m.u*=1-dt*.6;P.roll=-m.u*.5;if(m.t>6&&!m.ok){m.ok=1;inc('jkroll');gain(20);toast('Rollerfahrung gesammelt.',1)}
 for(const o of TLEUT)if(o.k==='schicht'&&tlFrei(o)&&hypot(o.x-P.x,o.z-P.z)<1.500&&abs(o.y-P.y)<4)tLeutWirf(o.i,sin(P.yaw),cos(P.yaw));
 if(abs(m.u)>1.300||I.jp){const f=abs(m.u)>1.300;P.mz=null;P.mode=0;toAir(0);P.vy=f?3:5.500;P.vx=cos(P.yaw)*(m.u>0?-3:3)*(f?1:.4);P.vz=-sin(P.yaw)*(m.u>0?-3:3)*(f?1:.4);if(f)toast('Abgerollt.')}};
TKLM[95]=()=>{SFX.dose_?.();puff(P.x,P.y-.5,P.z,8,2,2)};TKAM[95]=()=>7;tdImmer(95);
// ───────── Pausenautomat und die Wendung ─────────
function tiPause(){SFX.automat();puff(TX+TIX+18.500,TIH[1]+1,-5,10,2,2);const n=S.jk|0;if(n===13&&!jkF()){inc('jkpause');gain(8);if(!jkF()){toast(jkN()===1?'Von drinnen: «Besetzt!»':'Von drinnen: «Wir haben 1987 nach Verstärkung gefragt.»');return}
  P.tiZ=now;SFX.kipp();setBebe(.3);toast('Die Rückwand geht auf.',1);const l=[...TLEUT.filter(o=>o.k==='schicht'&&o.y>TIH[1]-1&&o.y<TIH[1]+3)];l.forEach((o,i)=>setTimeout(()=>{if(TLM)sag_(o,pick(['Ist das … Draussen?','Es hat eine Mütze.']))},900+i*400));wKam(PI/2+.5,.05);
  setTimeout(()=>{if(TIDR(tdX()))rede('Okawari',['Und Schnitt! Das war die Szene.','Sie waren die ganze Zeit in meinem Studio. Der Automat steht in einer Schuhschachtel.','Alle Schauspieler waren echt. Niemand hat es ihnen gesagt.','Kozeni: «Bekommen wir jetzt Verstärkung?»'],()=>{if((S.jk|0)===13){jkGo(14);setTimeout(()=>toast('In der Rückgabe liegt eine Münze aus Gold. Zu gross für den Schlitz. Darauf steht: Dubai.'),6500)}})},3800);return}
 inc('jkpaus1');const k=(S.s.jkpaus1|0)%4;if(k===0){tdEss(45);toast('Eine ganze Erbse. Du schaffst einen Drittel.')}else if(k===1){P.y+=.1;toAir(0);P.vy=11;toast('Eine Druckknopffeder. Sie war gespannt.')}else if(k===2){geld(1);toast('Wechselgeld: ein Achtel Stäbli, aufgerundet.')}else toast('Darin arbeitet jemand. Noch kleiner. Er winkt.')}
function tiKozeni(){const n=S.jk|0;if(n===12&&jkF()){SFX.blaett();rede('Herr Kozeni',JKA[13].a,()=>{if((S.jk|0)===12)jkGo(13)});return true}
 if(n===12){rede('Herr Kozeni',['Oben leuchtet es. Rampe hinauf, noch eine Rampe hinauf.','Noch '+(3-jkN())+'. Danach dürfen Sie sechzig Sekunden müde sein.']);return true}if(n===13){rede('Herr Kozeni',['Der Pausenautomat steht im mittleren Stock. Klapsen Sie ihn. Freundlich.']);return true}return false}
TKLAPS.unshift((x,z)=>{if(!TIDR(x))return false;const f=[sin(P.yaw),cos(P.yaw)];if(hypot(x-TIX-18.500,z+5.700)<2.300&&abs(P.y-TIH[1])<2&&(TIX+18.500-x)*f[0]+(-6-z)*f[1]>0){tiPause();return true}const o=tiKn(x,z);if(o){tiDien(o);return true}return false});
TCTX.unshift((x,z)=>{
 if(P.mode===95)return{l:'Abspringen',f:()=>{I.jp=1}};if(P.mode>1)return null;
 if(!TIDR(x)){const[a,,b]=tiVor();if(klein()&&hypot(x-a,z-b)<1.900&&P.y<EBN+1.500&&!(A39.kipp>now))return{l:'In den Münzschlitz springen',f:tiRein};return null}
 if(x<TIX-19.800&&abs(z+6)<1.800)return{l:'Rückgabe drücken: hinaus',f:()=>tiRaus('Zurückgegeben. Ohne Quittung.')};
 if(x>TIX+19.500&&abs(z+4)<2.600&&P.y<TIY+3)return{l:'Durch die Ausgabeklappe',f:()=>tiRaus('Ausgegeben. Der Nächste, bitte.')};
 const o=tiKn(x,z);if(o)return{l:'Dose schieben und verbeugen',k:o.id,f:()=>tiDien(o)};
 if(hypot(x-TIX-18.500,z+5)<1.900&&abs(P.y-TIH[1])<1.500)return{l:'Pausenautomat klapsen',f:tiPause};
 const c=ck();if(P.y<TIY+4){for(let n=floor(c/7)-2;n<=c/7;n++){const q=tiDos(n);if(q&&hypot(x-q.x,z-q.z)<2.900)return{l:'Auf die Dose springen',f:()=>{P.mode=95;P.mz={d:1,n,t:0};SFX.dosrol()}}}
  for(let n=floor(c/13)-1;n<=c/13;n++){const q=tiMue(n);if(q&&!q.aus&&c-n*13>1.900&&hypot(x-q.x,z-q.z)<2.600)return{l:'Auf die Münze springen',f:()=>{P.mode=95;P.mz={d:0,n,t:0};SFX.muenz();toast('Links und rechts Gleichgewicht halten.')}}}}
 return null});
// ───────── Jedes Bild ─────────
let tiSch=-1,tiOn=-1,tiNo=0;const TIFA=['#ffc22e','#e8364f','#1fae9a','#2f6bff'];
TTAKT.push(dt=>{if(!tiA)return;const c=ck(),n=floor(c/9),drin=play&&TIDR(tdX());for(let i=n-2;i<=n;i++)if(i!==tiOn&&i>tiOn){tiOn=i;tiNeu('u'+i,(i*5+floor(i/12)*2)%12,i*9,'')}
 if(play){if(drin&&!P.tiD&&P.mode!==77){const[x,y,z]=tiVor();P.x=TX+x;P.y=y;P.z=z;P.mode=0;P.vx=P.vy=P.vz=0;wKam(P.yaw,.25);return}if(!drin)P.tiD=0;if(drin&&P.y>TIY+22){P.y=TIY+1;P.x=TX+TIX;P.z=0}}
 const da=cam.position.x>TX+500;tiA.parent.visible=da;if(!da)return;
 // Schichtwechsel
 const[sn,st]=tiSchicht();if(sn!==tiSch){if(tiSch>=0&&drin){SFX.tihup();toast('Schichtwechsel. Gute Nacht. Guten Morgen.')}tiSch=sn}
 // Knöpfe: leuchten, fahren herein und schleudern weg, wer davor steht
 const an=Array(12).fill(null);for(const o of tiO)if(!o.ok&&c-o.t<27&&c>=o.t)an[o.b]=o;
 for(let i=0;i<12;i++){const o=an[i],a=o?c-o.t:9,h=a<.5?sin(a/.5*PI)*1.500:0,x=TX+TIX-17+i*3;tiA.setMatrixAt(i,M4(x,TIH[2]+1.700,14.700-h,0));tiA.setColorAt(i,col(o?TIFA[i%4]:'#aeb6c8'));tiL.setMatrixAt(i,M4(x,TIH[2]+3.300,14.800));tiL.setColorAt(i,o&&sin(now*9)>-.3?hdr(3,2.200,.6):col('#5d6478'));
  if(o&&a<.4&&!o.ks){o.ks=1;sfxAt('klick',x,14,40);if(drin&&P.mode<2&&abs(P.x-x)<1.500&&P.z>11&&P.y>TIH[2]-1){P.y+=.1;toAir(0);P.vy=5;P.vz=-11;SFX.wupp();toast('Kundschaft! Der Knopf kam von aussen.')}for(const q of TLEUT)if(q.k==='schicht'&&tlFrei(q)&&abs(q.x-x)<1.300&&q.z>9&&q.y>TIH[2]-1)tlFall(q,0,-1,4)}}
 tiA.count=tiL.count=12;tiA.instanceMatrix.needsUpdate=tiA.instanceColor.needsUpdate=tiL.instanceMatrix.needsUpdate=tiL.instanceColor.needsUpdate=true;
 let k=0;for(let i=floor(c/7)-2;i<=c/7;i++){const q=tiDos(i);if(q)tiK.setMatrixAt(k++,M4(TX+q.x,q.y,q.z,0,0,-q.r))}tiK.count=k;tiK.instanceMatrix.needsUpdate=true;
 k=0;for(let i=floor(c/13)-1;i<=c/13;i++){const q=tiMue(i);if(!q)continue;tiM.setMatrixAt(k++,M4(TX+q.x,q.y,q.z,0,q.w).multiply(M4(0,0,0,q.r,0,q.aus?1.500:0)));if(drin&&P.mode<2&&!q.aus&&hypot(P.x-TX-q.x,P.z-q.z)<1.300&&P.y<q.y+1){hitMe(sin(q.w),cos(q.w),9,'Von einer Münze überrollt')}}
 {const t=c-tiMz;if(t>=0&&t<5){tiM.setMatrixAt(k++,M4(TX+TIX+4,TIY+1.300+max(0,1-t)**2*5,1,0,t*9,min(1.500,t*.4)))}}tiM.count=k;tiM.instanceMatrix.needsUpdate=true;
 // Feder und Schieber in der Lagergasse
 {const t=c%9,l=t<.35?lerp(3,17,t/.35):t<4?lerp(17,3,(t-.35)/3.650):3+.15*sin(now*40)*(t>7.500?1:0),X=TIX-20.500;tiF.position.set(TX+X,TIH[1]+1.500,-2);tiF.scale.set(l,1,1);tiS.position.set(TX+X+l,TIH[1],-2);if(t<.4&&tiNo!==floor(c/9)){tiNo=floor(c/9);sfxAt('feder',TX+X+6,-2,50);if(drin&&P.mode<2&&abs(P.z+2)<2&&abs(P.y-TIH[1])<1.500&&P.x-TX>X&&P.x-TX<X+17.500){P.y+=.15;toAir(0);P.vy=5;P.vx=19;toast('Nachgeschoben. Du stehst jetzt zuvorderst.',1)}}}
 // Schaufenster
 const auf=(S.jk|0)>13||P.tiZ&&(S.jk|0)===13,Y=auf?TIY+13.600:TIY+8.500;tiP.position.y=lerp(tiP.position.y,Y,1-exp(-dt*2));if(auf&&!P.tiE&&drin&&c%50<1&&(S.jk|0)>13){P.tiE=1;toast('Von draussen, sehr laut: «Nochmals, bitte.»')}else if(c%50>2)P.tiE=0;
 if(drin&&!auf&&c%70<dt)toast('Ganz leise, von irgendwo: «Nochmals, bitte.»')});
TTREF.push(n=>{});
// Okawari vor dem Fenster. Eigener Zusatz, weil sie dort riesig ist
{const r=TTAKT.findIndex(f=>String(f).includes('TLM.neu()'));const f=TTAKT[r];TTAKT[r]=dt=>{const m=TLM&&TLM.neu;if(m)TLM.neu=()=>{m.call(TLM);if(cam.position.x>TX+500&&((S.jk|0)>13?ck()%50<18:P.tiZ&&(S.jk|0)===13))TLM.put(10,{x:TX+TIX+30.500,y:TIH[1]+7.300-1.800*8,z:sin(now*.4)*1.500,yaw:-PI/2+.15*sin(now*.7),ph:0,sp:0,sc:8},{lach:(S.jk|0)>13?1:0,wink:1})};f(dt);if(m)TLM.neu=m}}
if(window.__test)Object.assign(window.__test,{ti:{rein:tiRein,raus:tiRaus,O:tiO,pause:tiPause,dos:tiDos,mue:tiMue}});
