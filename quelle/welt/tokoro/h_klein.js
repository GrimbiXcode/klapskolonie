// ═════════ Winzig auf Tokoro: kaltes Becken, Schuhe, Hüte, Rechen, Taschen. Grösse und Kitzelklaps selbst: quelle/winzig.js ═════════
// Modi: 93 auf einem Schuh oder im Hut, 94 auf dem Kiesrechen. P.kh={o: Person, hut, v: Schwung}
const TKB=[-73,-107];let tkW=null,tkWas=0;
TLS.kalt=[['Ich gehe hinein. Gleich. Morgen.','Ein Zeh ist drin. Er ist jetzt kleiner.','Kalt ist nur eine Meinung. Eine sehr starke.'],['Nicht ins Becken! Nicht ins Becken!','Ich trage Grösse 43! Noch!']];
TLROH.push({v:9,k:'kalt',x:-78.800,z:-104.200,y:TER,yaw:2.100,w:{tuck:1}});
TATL.push(()=>tSchild('tkalt',['KALT.','WIRKLICH.'],300,150,'#e4f2fa','#2f5fa8',.74,'#2f5fa8'));
TBAU.push(function*(g){const[X,Z]=TKB;
 bau(()=>{kFrame(TX+X,TER,Z,0);for(let i=0;i<28;i++){const a=i/28*TAU;kBox(sin(a)*4.300,-.500,cos(a)*4.300,1.020,.880+(i%4===0?.05:0),.62,i%2?'#2f6fb8':'#5fa4d8',1,a);kP('box',M4(sin(a)*4.300,.37+(i%4===0?.05:0),cos(a)*4.300,0,a,0,1.040,.05,.68),'#eef6fb')}
  for(let i=0;i<9;i++){const a=i*2.400;kP('oct',M4(sin(a)*4.400,.5,cos(a)*4.400,.2,a,.3,.12,.2+.1*(i%3),.12),'#dff2fc')}
  if(!kS)kCyl(0,-.5,0,4.200,.700,'#5fa4d8',20);kP('cyl 24 1',M4(0,-.3,0,0,0,0,4.100,.480,4.100),'#bfe0f4');
  // Leine mit eingegangener Wäsche, Schild und eine winzige Bank
  for(const s of[-1,1])kCyl(-2.200+s*2.400,0,-5.500,.06,2.300,THZ.h,7);kBox(-2.200,2.200,-5.500,4.800,.03,.03,'#fff',0);
  for(let i=0;i<7;i++){const x=-4.100+i*.62;kBox(x,1.950,-5.500,.2,.25,.04,['#e8364f','#ffc22e','#1fae9a','#ff6f9c','#2f5fa8'][i%5],0);for(const s of[-1,1])kBox(x+s*.13,2.080,-5.500,.09,.09,.04,['#e8364f','#ffc22e','#1fae9a','#ff6f9c','#2f5fa8'][i%5],0)}
  for(const s of[-1,1])kBox(4.700+s*.9,0,4.200,.1,1.500,.1,THZ.h,0)},tM,g);yield .5;
 tBild('tkalt',X+4.700,TER+1.350,Z+4.280,0,2.200,1.100);tBild('tkalt',X+4.700,TER+1.350,Z+4.200,PI,2.200,1.100);
 const m=patch(new T.MeshStandardMaterial({color:'#7fb8e8',roughness:.08,transparent:true,opacity:.86,depthWrite:false}),'tkbad',{color:`vec2 q_=vWP.xz;vec2 z_=abs(fract(q_*1.7)-.5);diffuseColor.rgb=mix(vec3(.30,.58,.86),vec3(.55,.80,.96),smoothstep(.40,.47,max(z_.x,z_.y)))+.14*caus(q_*.16,t*.25);float e_=smoothstep(.62,.78,fbm(q_*.8+3.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.98,1.),e_*.8);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*.18;`});
 tkW=new T.Mesh(new T.CircleGeometry(4.050,36).rotateX(-PI/2),m);tkW.position.set(TX+X,TER+.300,Z);tkW.renderOrder=2;g.add(tkW)});
TWEG_.push(()=>{tkW=null;P.kh=P.kr=null});
const tkIn=()=>hypot(tdX()-TKB[0],P.z-TKB[1])<3.750&&P.y<TER+.55&&P.y>TER-1;

// ───────── Wer steht mir auf den Füssen? ─────────
const tkFuss=(R,f)=>{let b=null,m=R;for(const o of TLEUT){if(!tlFrei(o)||o.tief||o===TLSUNA||f&&!f(o)||abs(o.y-P.y)>.8)continue;const d=hypot(o.x-P.x,o.z-P.z);if(d<m){m=d;b=o}}return b};
TTAKT.push(dt=>{if(tkW)tkW.visible=tDa(...TKB,150);if(!play)return;
 if(P.mode<5&&tkIn()&&!klein()&&!P.trk){if(P.tkZ===undefined){P.tkZ=now;SFX.splash();SFX.brr();puff(P.x,TER+.4,P.z,26,3,4)}P.vx*=.8;P.vz*=.8;if(now-P.tkZ>.5){P.tkZ=undefined;const e=!(S.s.jkklein>0);schrumpfe(120);SFX.brr();toast('Eingegangen!',1);if((S.jk|0)===10&&!P.tkF){P.tkF=1;setTimeout(()=>{if(jkF()&&(S.jk|0)===10){SFX.fanfare();toast(jkK().f)}},3600)}else if(e)setTimeout(()=>toast('Schuhe, Hüte und Münzschlitze sind jetzt anders interessant.'),3600)}}else if(!tkIn())P.tkZ=undefined;
 if(!klein()||P.mode>1)return;
 // Platt: jemand läuft über einen
 if(!(P.pla>now-2.500)&&P.y<gl(P.x,P.z,P.y+.1)+.1){const o=tkFuss(.42,o=>o.sp>.3&&o.k!=='kind');if(o){P.pla=now+3;P.y+=.1;toAir(0);P.vy=5.500;P.vx=sin(o.yaw)*3;P.vz=cos(o.yaw)*3;SFX.platt();inc('jkplatt');gain(8);toast('Platt wie eine Briefmarke.',1);sag_(o,pick(['Hat da etwas gequiekt?','Mein Schuh klebt.','Kaugummi. Mit Schal.']));return}}
 // Onkel Urs sucht seinen Schwamm
 if(hypot(tdX()-BEK[0],P.z-BEK[1])<13.500&&P.y<TER+1&&!(P.tkU>now)&&TRUR.k<=0){P.tkU=now+25;SFX.up();toast('Etwas Grosses greift nach dir.');tBogen(()=>[BEK[0]+5,TER+11,BEK[1]+3],1.200,2,()=>{SFX.schwapp();for(let i=0;i<5;i++)setTimeout(()=>{SFX.blub();puff(TX+BEK[0]+5,TER+11,BEK[1]+3,14,2,2)},i*260);inc('jkschwamm');gain(20);toast('Der Berg hat dich für einen Badeschwamm gehalten.',1);tBogen(()=>[-94,TER+.1,-84],1.600,7,()=>{SFX.plopp();P.safe=now+1;toast('Ausgewrungen und weggelegt.')})})}});

// ───────── Schuh und Hut (93) ─────────
const TKNZ=TNETZ.length;TNETZ.push(()=>P.mode===93&&P.kh?[P.kh.o.i,P.kh.hut?1:0]:0);
const tkReit=(o,x,z,y,w,v)=>{o.reit=now+.35;o.rx=x;o.rz=z;o.ry=y;o.rw=w;o.rv=v},tkOben=o=>o.y+(o.w.sit?1.500-.22+(o.w.uh||0):1.900)*o.sc-.04;
function tkAuf(o){P.mode=93;P.kh={o,hut:0,x:o.x,z:o.z,w:o.yaw||0,v:0,t:0};P.vx=P.vy=P.vz=0;SFX.up();inc('jkschuh');if((S.s.jkschuh|0)<4)toast('Auf dem Schuh. Aktion: in den Hut klettern. Springen: hinunter.')}
function tkAb(v=4){const k=P.kh;P.kh=null;P.mode=0;toAir(0);P.vy=v;P.vx=sin(P.yaw)*2;P.vz=cos(P.yaw)*2;if(k)k.o.reit=0}
TMODI[93]=(dt,wx,wz,mv,wy)=>{const k=P.kh,o=k&&k.o;if(!o||!klein()&&P.gr>.4||now-o.fl<2||o.weg>now){tkAb(5);return}k.t+=dt;
 if(k.hut){const sitzt=o.sitzt||o.w.sit||o.k==='laden'||o.k==='schicht';k.s=max(0,(k.s||0)-dt);const v=sitzt?0:k.s?7:2.900*mv;if(!sitzt){if(mv>.1)k.w+=adiff(wy,k.w)*min(1,dt*4);k.v=lerp(k.v,v,min(1,dt*4));const X=k.x+sin(k.w)*k.v*dt,Z=k.z+cos(k.w)*k.v*dt,y=o.y,h=gl(X,Z,y+.3);if(aIn(X,y+.9,Z,.35)||h<1||abs(h-y)>.8||hypot(X-TX-o.sx,Z-o.sz)>45){k.v=0;if(k.s){k.s=0;SFX.dumpf();sag_(o,'Wer hat die Wand dahin gestellt?')}}else{k.x=X;k.z=Z;tkReit(o,X,Z,h,k.w,k.v)}if(!(o.reit>now))tkReit(o,k.x,k.z,o.y,k.w,0);else if(k.v<.1)tkReit(o,k.x,k.z,o.y,k.w,0)}
  P.x=o.x;P.z=o.z;P.y=tkOben(o);P.yaw=sitzt?wy:k.w;P.sp=0;if(now>(k.r||0)){k.r=now+4+Math.random()*3;sag_(o,pick(['Warum gehe ich hierhin?','Mein Hut hat heute eigene Ideen.','Ich wollte doch zum Bahnhof.','Schwerer Hut. Schöner Schal.','Jemand denkt. Ich bin es nicht.']))}}
 else{const c=cos(o.yaw),s=sin(o.yaw);P.x=o.x+c*.13+s*.1;P.z=o.z-s*.13+c*.1;P.y=o.y+.14;P.yaw=o.yaw;P.sp=0;k.x=o.x;k.z=o.z}
 P.pitch=P.roll=0;if(I.jp)tkAb()};
TKLM[93]=()=>{const k=P.kh;if(!k)return;if(k.hut){k.s=1.300;SFX.kitzel_();sag_(k.o,pick(['Huch! Vorwärts!','Mein Kopf hat es eilig!']));sfxAt('squawk',P.x,P.z,30)}else{const o=k.o;tkAb(5);kitzeln({o,x:o.x,y:o.y,z:o.z,hit:(a,b)=>tLeutWirf(o.i,a,b)})}};
TKAM[93]=()=>P.kh?.hut?3.600:1.500;tdImmer(93);
TTAKT.push(()=>{for(const r of remotes.values())if(r.mode===93&&!r.weg){const a=tNetz(r,TKNZ),o=Array.isArray(a)&&a[1]===1&&TLEUT[num(a[0],0,999)|0];if(o&&tlFrei(o)&&!o.sitzt&&o.k!=='laden'&&!(P.kh&&P.kh.o===o))tkReit(o,r.x,r.z,r.y-1.860*o.sc,r.yaw||0,hypot(r.x-(o.rx||r.x),r.z-(o.rz||r.z))>.01?2.900:0)}});

// ───────── Kiesrechen (94): Suna recht, wir reiten ─────────
// Umriss eines Pinguins im Kies, Mitte und Mass in Metern
const TKPI=[[[0,-3.200],[1.200,-2.700],[1.500,-1.500],[2.200,0],[2.300,1.700],[1.300,3],[-1.300,3],[-2.300,1.700],[-2.200,0],[-1.500,-1.500],[-1.200,-2.700],[0,-3.200]],[[-.4,-1.900],[0,-1.400],[.4,-1.900]],[[2.200,.2],[3.100,1.500]],[[-2.200,.2],[-3.100,1.500]],[[-1.400,3.400],[-.4,3.400]],[[.4,3.400],[1.400,3.400]]];
TMODI[94]=dt=>{const s=TLSUNA,k=P.kr;if(!s||!k||now-s.fl<2){P.kr=null;P.mode=0;toAir(0);P.vy=4;return}k.t+=dt;k.u=clamp((k.u||0)+I.x*dt*1.400,-1.300,1.300);const w=s.yaw||0,q=2.050+.22*sin(ck()*2);P.x=s.x+sin(w)*q+cos(w)*k.u*.35;P.z=s.z+cos(w)*q-sin(w)*k.u*.35;P.y=s.y+.35;P.yaw=w;P.sp=2;P.pitch=.1*sin(now*6);P.roll=-k.u*.2;
 const x=tdX(),z=P.z-1.200-k.u*3;if(tdKiIn(x,z)){if(k.l&&hypot(k.l[0]-x,k.l[1]-z)>.3){tdFurche(k.l,[x,z]);k.l=[x,z]}else if(!k.l)k.l=[x,z]}if(Math.random()<dt*8)puff(P.x,P.y-.2,P.z,1,1,1);
 if(k.t>18&&!k.ok){k.ok=1;inc('jkrechen');gain(30);SFX.fanf();const c=[clamp(x,-79,-58),24.500],L=[];for(const p of TKPI)for(let i=1;i<p.length;i++){const a=[c[0]+p[i-1][0],c[1]+p[i-1][1]],b=[c[0]+p[i][0],c[1]+p[i][1]];tdFurche(a,b);L.push([a,b])}tAct('tkp',r2(c[0]));tdSag('«Ein Vogel. Mit Schal. Den habe ich nicht gemacht.»')}
 if(I.jp){P.kr=null;P.mode=0;toAir(0);P.vy=4.500}};
TKLM[94]=()=>{const s=TLSUNA;sag_(s,pick(['Der Rechen kichert.','Dreissig Jahre. Das ist neu.']));SFX.kitzel_()};TKAM[94]=()=>2.600;tdImmer(94);
TEV.tkp=(by,my,x)=>{if(my||!tdKi)return;x=num(x,-79,-58,-66);for(const p of TKPI)for(let i=1;i<p.length;i++)tdFurche([x+p[i-1][0],24.500+p[i-1][1]],[x+p[i][0],24.500+p[i][1]])};

// ───────── Taste E, winzig ─────────
TCTX.unshift((x,z)=>{
 if(P.mode===93)return P.kh?.hut?{l:'Hinunterspringen',f:()=>tkAb()}:{l:'In den Hut klettern',f:()=>{P.kh.hut=1;P.kh.w=P.kh.o.yaw||0;SFX.up();SFX.whoosh();inc('jkhutf');gain(12);toast(P.kh.o.sitzt||P.kh.o.w.sit?'Gute Aussicht. Er sitzt.':'Du lenkst jetzt einen Menschen. Klapsen: schneller.',1)}};
 if(P.mode===94)return{l:'Abspringen',f:()=>{I.jp=1}};
 if(P.mode>1||!klein()||x>500)return null;
 const n=tlNah(1.600,o=>o.name&&o.k===tlWart()&&tlFrei(o));if(n)return null;
 const s=TLSUNA;if(s&&tlFrei(s)&&hypot(s.x+sin(s.yaw||0)*2-P.x,s.z+cos(s.yaw||0)*2-P.z)<1.300)return{l:'Auf den Rechen steigen',f:()=>{P.mode=94;P.kr={t:0,u:0};P.vx=P.vy=P.vz=0;SFX.up();toast('Er recht dich mit. Links und rechts lenken.')}};
 for(const o of TDQ)if(o.k===1&&o.s<1.500&&!o.frei&&tNah(o.x,o.z,o.y-.5)<1.700)return{l:'Auf den kleinen Fisch steigen',f:()=>{o.t=now+20;tdFischAuf(o);P.vy=8}};
 const o=tkFuss(1.050);if(!o)return null;
 if(o.v===5)return{l:'In die Tasche des Kondukteurs',f:()=>{const h=TSTA.map((s,i)=>[hypot(s.x-x,s.z-z),i]).sort((a,b)=>a[0]-b[0])[0][1],q=TSTA[(h+1)%3],p=tNeben(q,3,4);SFX.gate();toast('Ein Fünftel Fahrkarte. Geht auf Rechnung des Hauses.');tBogen(()=>[p[0],p[1]+.1,p[2]],3.400,26,()=>{SFX.plopp();gain(10);inc('jktasche');toast(q.n+'. Bitte aus der Tasche aussteigen.',1)})}};
 return{l:'Auf den Schuh steigen',k:o.i,f:()=>tkAuf(o)}});
TANK.push(()=>{if((S.jk|0)===9)setTimeout(()=>{if(play&&(S.jk|0)===9)toast('Okawari sucht dich. Filmstudio. Es sei dringend und sehr klein.')},9000)});
if(window.__test)Object.assign(window.__test,{tkAuf,tkFuss,TKB,TCTX_:TCTX,TORT_:TORT});
