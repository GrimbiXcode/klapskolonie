// ═════════ Strandleben: Tagesablauf der Leute, Folgen eines Klapses, Badetuch, Berta, Kurt, Riesenkugel, Polonaise ═════════
Object.assign(SFX,{
 peitsche:()=>{hiss(1400,.12,.25,1.5,4200);setTimeout(()=>{hiss(5200,.05,.5,.8,2600);tone(900,180,.05,.25,'square',0,.002)},110)},
 rakete:()=>{tone(320,2300,1.1,.14,'sine',0,.02);hiss(700,.9,.3,1,2600)},
 muh:()=>{vox([170,205,190,140],1.15,.55,{fo:[[330,3,1],[720,5,.55]],type:'sawtooth',a:.12,vib:5})},
 geist:()=>{vox([260,420,300,210],1.3,.35,{fo:[[380,3,1],[800,4,.5]],type:'triangle',a:.2,vib:24,vr:5})},
 rollen:()=>{hiss(170,.5,.6,1,90)},
 ljodel:()=>{vox([330,440,660,440,660,550],.9,.3,{fo:[[600,2,1],[1300,3,.5]],type:'triangle',a:.02})}});
const LBT={weiter:'Weiter',vonbord:'Absteigen',brettweg:'Brett loslassen',schuhe:'Schuhe ausziehen',flamingo:'Flamingo besteigen',post:'Flaschenpost lesen',jetski:'Jetski klauen',reden:'Mit Pasqual reden',feuer:'Feuer anzünden',brett:'Surfbrett',rolli:'Rollschuhe anziehen',haikost:'Haifischkostüm',glace:'Glace klauen',glklau:'Glace aus der Hand klauen',volley:'Volleyball spielen',tuch:'Badetuch klauen',burg:'Sandburg bauen',sperre:'Schild lesen',
 werfen:'Tuch über den Kopf werfen',auslegen:'Kurpraxis eröffnen',einpacken:'Tuch einpacken',melken:'Berta melken',kurt:'Auf Kurt reiten',absteigen:'Absteigen',polo:'Polonaise anführen',Muscheln:'Muscheln ans Nest',Badetuch:'Badetuch ins Nest'};
// Sprechblasen
const BLA=new Map(),BLS=[];
function blaMat(t){let m=BLA.get(t);if(m)return m;if(BLA.size>70){for(const[k,v]of BLA)if(!BLS.some(b=>b.t>now&&b.k===k)){v.m.map.dispose();v.m.dispose();BLA.delete(k);if(BLA.size<50)break}}
 const k=document.createElement('canvas'),x=k.getContext('2d'),F='700 40px Nunito,sans-serif';x.font=F;const w=min(900,ceil_(x.measureText(t).width)+56);k.width=w;k.height=100;x.font=F;x.fillStyle='#fffdf6';x.beginPath();x.roundRect(4,4,w-8,72,30);x.fill();x.beginPath();x.moveTo(w/2-14,72);x.lineTo(w/2+16,72);x.lineTo(w/2-4,97);x.fill();x.fillStyle='#25243f';x.textAlign='center';x.fillText(t,w/2,54,w-40);const c=new T.CanvasTexture(k);c.colorSpace=T.SRGBColorSpace;m={m:new T.SpriteMaterial({map:c,depthWrite:false,transparent:true}),r:w/100};BLA.set(t,m);return m}
const ceil_=Math.ceil;
function sag_(o,t,h=2.35){if(ZSF.t)t=t.toUpperCase();if((o.x-P.x)**2+(o.z-P.z)**2>1500)return;let b=BLS.find(b=>b.o===o)||(BLS.length<9?null:BLS.reduce((a,b)=>a.t<b.t?a:b));if(!b){b={s:new T.Sprite(new T.SpriteMaterial())};b.s.renderOrder=6;b.s.layers.set(2);scene.add(b.s);BLS.push(b)}const m=blaMat(t);b.o=o;b.k=t;b.t=now+1.7+t.length*.045;b.h=h;b.s.material=m.m;b.r=m.r}
function blaTick(){for(const b of BLS){const v=b.t>now&&b.o;b.s.visible=!!v;if(!v)continue;const o=b.o,d=hypot(o.x-cam.position.x,o.z-cam.position.z),k=boIn(o.x)?clamp(d*.05,.09,.3):clamp(d*.052,.45,1.15);b.s.scale.set(b.r*k,k,1);b.s.position.set(o.x,o.y+b.h*(o.sc||1)+k*.4+(o.hy||0),o.z)}}

// ───────── Klapsfolgen ─────────
// 0 hüpfen, 1 umfallen, 2 Rakete, 3 Kopf im Sand, 4 Massenklapserei, 5 kegeln, 6 Tanz
const FD=[3.2,2.6,3.6,5.2,1,3.6,6],FT=[['Aua! Nochmals, bitte.','Oh, das tut gut!','Etwas weiter links!'],['Uff.','Ich seh Sterne. Seesterne.'],['HUIIIIII!','Ich kann fliegen!','Sag Gerda, ich komme später!'],['Mpf! Mpfff!','Dunkel hier unten.','Mhmpf mhmpf!'],['DU WARST DAS!','Wer hat mich geklapst?!','Jetzt reichts!'],['Aus dem Weeeg!','Bremse! BREMSE!'],['Mein Rücken! Er ist geheilt!','Ich spüre den Rhythmus!']];
const folgeW=o=>{const r=Math.random();if(o.im)return r<.42?2:r<.85?3:0;return r<.12?0:r<.18?1:r<.40?2:r<.62?3:r<.80?4:r<.93?5:6};
const KET={n:0,t:0};
function treff(o,k,dx,dz,by){o.fk=k;o.ft=now;o.fl=now+FD[k];o.fx=o.x;o.fz=o.z;const l=hypot(dx,dz)||1;o.dx=dx/l;o.dz=dz/l;o.jg=null;o.ku=null;o.bl=0;o.ra=null;o.rq=now+75;o.pf=0;o.da=0;o.sr=r_(o);o.wo=o.im;const x=o.x,z=o.z;sfxAt('slap',x,z);if(k===2)sfxAt('rakete',x,z,90,1.2);else setTimeout(()=>sfxAt(pick(['hm','juhu','aww']),x,z),90);sag_(o,pick(FT[k]));puff(x,o.y+.7,z,16,4,3);
 if(k===4){o.ra={by,t:now+10};}
 let n=0;for(const q of BP)if(q!==o&&!(q.fl>now)&&n<4&&hypot(q.x-x,q.z-z)<9){n++;q.re=now+.3+n*.2;q.rn=now+3+n*.3;q.rx=o;if(Math.random()<.4)setTimeout(()=>{if(!(q.fl>now))sag_(q,pick(['Hahaha!','Hast du das gesehen?','War das ein Pinguin?','Ich will auch!','Isch das normal hier?','Das zahlt die Kasse nicht.']))},500+n*300)}}
const r_=o=>wRnd(o.i*3.3+(now|0));
function folge(o,dt){const u=now-o.ft,k=o.fk,f=u/FD[k],w={};o.hy=0;o.im=0;
 if(k===0){w.ru=1;w.hop=abs(sin(now*8))*.3;o.yaw+=dt*2.2}
 else if(k===1)w.lie=1;
 else if(k===2){const v=clamp(u/3.1,0,1),X=o.fx*.8+o.dx*8+(o.sr-.5)*24,Z=zU(X)-9-o.sr*6,hh=19+o.sr*8;o.x=lerp(o.fx,X,v);o.z=lerp(o.fz,Z,v);w.y=hh*4*v*(1-v);w.rx=v<.5?-.2:PI*sst(.45,.6,v);w.cy=1;o.yaw+=dt*16;w.up=1;if(v<.5){if(Math.random()<dt*50)puff(o.x,o.y+w.y,o.z,2,.7,-1,1,1.2);if(!o.pf&&v>.42){o.pf=1;puff(o.x,o.y+w.y,o.z,26,6,3)}}if(v>=1){o.im=1;if(o.pf<2){o.pf=2;puff(o.x,.1,o.z,46,5,9);sfxAt('splash',o.x,o.z,90,1.3);if(hypot(o.x-P.x,o.z-P.z)<40)shake=max(shake,.12)}}}
 else if(k===3){const a=sst(0,.45,u),b=sst(4.7,5.1,u);w.rx=PI*(a-b);w.gy=o.wo?1.15*(a-b):1.42*(a-b)+1.3*sin(a*PI);w.kick=a>.9&&b<.1;w.up=a>.9;o.im=o.wo;if(!o.pf&&a>.95){o.pf=1;puff(o.x,o.y+.2,o.z,26,3,4);sfxAt('dumpf',o.x,o.z)}if(o.pf===1&&b>.1){o.pf=2;sfxAt('plopp',o.x,o.z,60,1.4)}}
 else if(k===4){w.up=1;w.hop=abs(sin(now*16))*.15}
 else if(k===5){const s=max(0,1-u/1.7);if(s>0){o.x=clamp(o.x+o.dx*11*s*dt,-140,140);o.z=clamp(o.z+o.dz*11*s*dt,190,286);w.rx=u*15;w.cy=1;w.y=.25+abs(sin(u*9))*.5*s;w.up=1;if(Math.random()<dt*30)puff(o.x,o.y+.2,o.z,1,2,1.5);
   if(KET.by===o.i&&KET.me)for(const q of BP)if(q!==o&&!(q.fl>now)&&q.k!=='k'&&hypot(q.x-o.x,q.z-o.z)<1.35){act('srk',q.i,5,r2(o.dx),r2(o.dz));kette('Domino')}}else w.lie=1}
 else{w.tanz=1;o.yaw+=dt*3*sin(now*2)}
 return w}
function kette(n){KET.n=now-KET.t<5?KET.n+1:1;KET.t=now;if(KET.n>1){toast(n+' × '+KET.n,1);gain(KET.n*4);if(KET.n===5)inc('smass')}}
// Wer sauer ist, klapst den Nächstbesten. Der wird auch sauer.
function wut_L(o,dt){const R=o.ra;if(now>R.t){o.ra=null;return null}if(!R.q||R.q!==P&&R.q.fl>now){let b=null,bd=22;for(const q of BP)if(q!==o&&q.k!=='k'&&!(q.fl>now)){const d=hypot(q.x-o.x,q.z-o.z);if(d<bd){bd=d;b=q}}if(R.by===NET.me&&P.mode<2&&hypot(P.x-o.x,P.z-o.z)<9&&o.sr<.4)b=P;if(!b){o.ra=null;return null}R.q=b}
 const d=geh(o,R.q.x,R.q.z,5,dt),dx=sin(o.yaw),dz=cos(o.yaw);if(d<1.05){const q=R.q;o.ra=null;o.ar_=now+.4;if(R.by===NET.me){if(q===P){hitMe(dx,dz,9,BPN[o.i%BPN.length]);inc('sretour')}else{act('srk',q.i,KET.n<12&&Math.random()<.8?4:folgeW(q),r2(dx),r2(dz));kette('Massenklapserei')}}}return{up:1}}
// Kinder: Flosse geben, danach watscheln sie dir nach und klapsen mit
const bande=()=>{for(const o of BP)if(o.fo===NET.me&&now<o.ft_){let b=null,bd=5;for(const q of BP)if(q.k!=='k'&&!(q.fl>now)){const d=hypot(q.x-o.x,q.z-o.z);if(d<bd){bd=d;b=q}}if(b&&Math.random()<.6)setTimeout(()=>{if(!(b.fl>now)){act('srk',b.i,folgeW(b),r2((b.x-o.x)/(bd||1)),r2((b.z-o.z)/(bd||1)));kette('Bande')}},350+Math.random()*700)}};

// ───────── Körperhaltungen ─────────
function rigP(o,dt,w={}){const r=o.r,p=r.p;o.ph+=o.sp*dt*2.9/(o.sc||1);const s=sin(o.ph),k=min(1,o.sp/2),i=o.i,n=now,of=w.off||0;r.g.rotation.set(0,o.yaw,0);r.g.position.set(o.x+sin(o.yaw)*of,o.y+(w.y||0)+(w.gy||0),o.z+cos(o.yaw)*of);const b=r.b;b.rotation.set(k*.12,0,0);b.position.set(0,abs(s)*.07*k+(w.hop||0),0);
 let a0=-s*.9*k-.05,a1=s*.9*k-.05,z0=.13+.05*sin(n*1.7+i),z1=-z0,l0=s*k,l1=-s*k;
 if(w.lie){b.rotation.x=w.lie===2?PI/2:-PI/2;b.position.y=w.lie===2?.24:.22;if(w.lie===2){a0=a1=-2.7;if(w.fl)l0=.35*sin(n*5+i),l1=-l0}else if(w.kopf){a0=a1=-2.75;z0=-.45;z1=.45}}
 if(w.rx!==undefined){b.rotation.x=w.rx;if(w.cy){b.position.y=1-cos(w.rx);b.position.z=-sin(w.rx)}}
 if(w.sit){b.position.y=-.5+(w.hop||0);l0=l1=-1.5;b.rotation.x=-.08}if(w.kn){b.position.y=-.42;l0=l1=-1.5;a0=-.9+.5*sin(n*6+i);a1=-.9-.5*sin(n*6+i)}
 if(w.swim){b.rotation.x=1.42;b.position.y=.1;a0=-((n*4+i)%TAU);a1=a0-PI;l0=.4*sin(n*12);l1=-l0}
 if(w.up){a0=-2.8+sin(n*11+i)*.25;a1=-2.8-sin(n*11+i)*.25}if(w.ru){a0=a1=.75;z0=-.5;z1=.5}if(w.gl)a1=-1.5;if(w.ess){a1=-2.15+.2*sin(n*3+i);z1=.35}
 if(w.cr){a0=-.9+.35*sin(n*5+i);z0=-.6;a1=-.75;z1=.4}if(w.buch){a0=a1=-1.15;z0=-.3;z1=.3}if(w.turn){const q=abs(sin(n*3.4+i));a0=a1=0;z0=.2+q*2.5;z1=-z0;b.position.y+=q*.25}if(w.spr){a0=-1.2+sin(n*13+i)*.6;a1=-1.2-sin(n*13+i)*.6}
 if(w.tret){z0=1.2+.35*sin(n*2.6+i);z1=-z0;a0=a1=-.2;b.rotation.x=.08*sin(n*1.7+i)}if(w.zeig){a1=-1.5;z1=-.1}if(w.lach){a0=a1=-.8;z0=-.5;z1=.5;b.rotation.x=.25+.18*sin(n*15+i)}if(w.foto){a0=a1=-1.65;z0=-.25;z1=.25}if(w.wink)a1=-2.7+.0,z1=-.35+.4*sin(n*9+i);
 if(w.polo){a0=a1=-1.45;b.rotation.z=.14*sin(n*5.5);b.position.y+=abs(sin(n*5.5))*.1}else b.rotation.z=0;if(w.tanz){a0=-1.4+1.3*sin(n*7);a1=-1.4-1.3*sin(n*7);b.rotation.z=.25*sin(n*7);b.position.y=abs(sin(n*7))*.25}
 if(w.hd){b.rotation.x=PI;b.position.y=1.45}if(w.kick||w.hd){l0=.9*sin(n*13+i);l1=-l0;b.rotation.z=.1*sin(n*9)}if(w.wurf){a1=-1.5;z1=-1.2+2*w.wurf}
 if(w.sk!==undefined){b.rotation.z=w.sk*.12;l0=w.sk*.6;l1=-l0}
 // Auf einem Stuhl: Oberschenkel nach vorn, Unterschenkel hängen vom Knie
 const st_=w.sit===2&&r.h&&r.h.l1;if(st_){b.position.y+=.28+(w.uh||o.uh||0);b.rotation.x=0;l0=-1.28;l1=-1.24;if(!r.k){r.k=[2,3].map(j=>{const m=mesh(r.h.l2);m.position.y=-.34;p[j].add(m);return m})}}
 if(r.k){const q=!!st_;if(r.kn!==q){r.kn=q;for(const j of[2,3])p[j].geometry=q?r.h.l1:r.h.l;r.k.forEach(m=>m.visible=q)}if(q)r.k.forEach((m,j)=>m.rotation.x=1.26+.1*sin(n*1.3+i+j*2))}
 p[0].rotation.set(a0,0,z0);p[1].rotation.set(a1,0,z1);p[2].rotation.x=l0;p[3].rotation.x=l1;
 const bl=o.bl>now;if(bl&&!o.bm){o.bm=mesh(TUG[(o.bc||1)-1]);o.bm.scale.set(.75,1.6,.42);r.b.add(o.bm)}if(o.bm){o.bm.visible=bl;if(bl){o.bm.geometry=TUG[(o.bc||1)-1];o.bm.position.set(0,1.62,.24);o.bm.rotation.set(PI/2+.1*sin(n*6),0,.1*sin(n*4))}}}

// ───────── Tagesablauf ─────────
const LS_=30,HOLG=merge([[RBX(.42,.3,.05),'#1f8fd6'],[RBX(.38,.26,.06),'#fff3d0']]);SHARED.add(HOLG);
function plan_L(o,t){const V=t+o.i*13.7,n=floor(V/LS_)%9973,q=V%LS_,r=wRnd(o.i*1.73+n*.37),A=o.i%5-2;let x=o.hx,z=o.hz,v=2.2,a='';
 if(o.k==='l'){a=r<.24?'bauch':r<.36?'ruecken':r<.46?'creme':r<.55?'buch':r<.63?'turn':r<.83?'bad':'glace';if(a==='bad'){x=o.hx*.9+A*2;z=q<24?zU(x)-3.2-(o.i%3)*2.2:o.hz;if(q>24)x=o.hx}else if(a==='glace'&&q<16){x=GELA[0]-4+(o.i%6)*1.5;z=GELA[1]-5.6;v=3.4}else if(a==='turn')x+=1.6;if(q>=16&&a==='glace')v=2.6}
 else if(o.k==='b'){a=r<.2?'tret':r<.5?'bahn':r<.66?'tauch':r<.84?'spritz':'rand';if(a==='bahn'){x=o.hx+13*sin(V*.13);z=zU(x)-9;v=1.75}else if(a==='rand'){z=zU(x)+(floor(q/5)%2?2.5:-2);v=3.8}else if(a==='tret'){x+=1.4*sin(t*.3+o.i);z+=cos(t*.23+o.i);v=.7}}
 return{a,q,n,x,z,v}}
function zielW(o,t){const L=246,v=o.rs?4.6:o.i%4===1?3.3:1.15+.1*(o.i%4),om=.42,T=t+o.i*7,k=o.rs?0:v/om,u=((t*v+k*sin(T*om)+o.i*61)%(2*L)+2*L)%(2*L),up=u<L;return{x:(up?u:2*L-u)-L/2,z:PRZ+(o.i%2?-2.6:1.4),up,v:v*(1+(o.rs?0:cos(T*om)))}}
const FRI=(()=>{const o=mesh(merge([[cyl(.24,.2,.05,20),'#ff5fa2'],[cyl(.13,.13,.055,16),'#fff']]),SHINY);STF.add(o);return o})(),FRG=[[LOFT([[-.2,.14,.1,0],[0,.2,.14,0]],8)]];
function bpTick(dt){const t=ck(),al=HAIA.t>now,fe=FEST.t>now;
 for(const o of BP){const D2=(o.x-cam.position.x)**2+(o.z-cam.position.z)**2,vis=D2<16000,fern=D2>3000;o.r.g.visible=false;if(o.s)o.s.visible=false;let w={},st=0;o.sp=0;o.im=0;o.da=0;const pd=hypot(P.x-o.x,P.z-o.z);
  if(o.kl){klebt(o,vis);continue}
  if(o.fl>now)w=folge(o,dt);
  else{o.hy=0;if(o.jg&&now>o.jt)o.jg=null;let ok=0;
   if(o.jg){const q=o.jg===NET.me?P:remotes.get(o.jg);if(!q||!q.tu||q.mode===3||q.z<200||q.mode===33)o.jg=null;else{ok=1;w.up=1;if(now<o.js){w.hop=abs(sin(now*14))*.2;o.yaw+=adiff(atan2(q.x-o.x,q.z-o.z),o.yaw)*dt*9}else if(geh(o,q.x,q.z,4.15,dt)<1.05&&q===P&&P.mode<2&&!(P.safe>now)){act('stb',o.tu);const c=sin(o.yaw),e=cos(o.yaw);o.jg=null;P.tu=0;hitMe(c,e,6,BPN[o.i%BPN.length])}}}
   if(ok);
   else if(o.bl>now){const a=now*1.9+o.i;geh(o,clamp(o.x+sin(a)*4,-138,138),clamp(o.z+cos(a)*4,zU(o.x)+1,288),2.8,dt);w.up=1}
   else if(o.gh>now){const a=atan2(o.x-o.gx,o.z-o.gz)+.5*sin(now*3+o.i);geh(o,clamp(o.x+sin(a)*5,-138,138),clamp(o.z+cos(a)*5,zU(o.x)-3,287),5.4,dt);w.up=1}
   else if(o.ra&&(w=wut_L(o,dt)||{}).up);
   else if(o.ku){const K=o.ku;if(now>K.t)o.ku=null;else if(geh(o,K.x,K.z,4.4,dt)<.2||K.da){K.da=1;o.x=K.x;o.z=K.z;o.yaw=K.w;o.sp=0;w.lie=2;w.off=-.95;w.y=-.05;w.quetsch=K.h}}
   else if(al&&o.k!=='k'&&o.k!=='w'){if(!geh(o,o.hx*.92+(o.i%3-1)*2,270.5+o.i%4*1.1,4.6+(o.i%5)*.35,dt)){o.yaw+=adiff(PI,o.yaw)*dt*6;w.up=now%3>1.4+o.i%2}else w.up=1}
   else if(PO.an&&o.pi>=0){poloGeh(o,dt);w.polo=1}
   else if(fe&&o.k!=='k'&&o.k!=='w'){const a=o.i*.55+now*.12,R=5+o.i%3*2.2;geh(o,FEUER[0]+cos(a)*R,FEUER[1]+sin(a)*R,4,dt);w.tanz=o.i%2;w.up=!w.tanz;w.hop=abs(sin(now*4.4+o.i))*.3;if(hypot(o.x-FEUER[0],o.z-FEUER[1])<R+3)o.yaw+=adiff(atan2(FEUER[0]-o.x,FEUER[1]-o.z),o.yaw)*dt*8}
   else if(o.fo&&now<o.ft_){const q=o.fo===NET.me?P:remotes.get(o.fo);if(!q||q.z<200||hypot(q.x-o.x,q.z-o.z)>45)o.fo=null;else{const d=hypot(q.x-o.x,q.z-o.z),L=1.4+(o.fn||0)*.9;if(d>L)geh(o,q.x,q.z,min(7,1+d*1.7),dt);w.up=d>L+3;w.hop=o.sp?abs(sin(now*9+o.i))*.12:0}}
   else if(o.re<now&&o.rn>now&&!o.im&&o.k!=='w'){const q=o.rx;o.yaw+=adiff(atan2(q.x-o.x,q.z-o.z),o.yaw)*min(1,dt*8);w[['lach','zeig','foto'][o.i%3]]=1}
   else if(o.k==='w'){const g=zielW(o,t),d=hypot(g.x-o.x,g.z-o.z);if(d>1.2)geh(o,g.x,g.z,max(4,g.v+2),dt);else{o.x=g.x;o.z=g.z;o.sp=o.rs?0:g.v;if(g.v>.35){o.yaw+=adiff(g.up?PI/2:-PI/2,o.yaw)*min(1,dt*6);if(o.rs)w.sk=sin(now*4+o.i)}else{o.yaw+=adiff(pd<8?atan2(P.x-o.x,P.z-o.z):PI,o.yaw)*dt*4;w[pd<8?'wink':o.i%2?'zeig':'foto']=1}}if(al&&o.i%2)w.up=1;w.gl=o.gl&&!(o.gt>now)}
   else if(o.k==='f'){const T_=t/1.9,n=floor(T_),u=T_-n,wr=(n+o.fi)%2===0;geh(o,o.hx+(wr?0:1.6*(wRnd(n)-.5)),o.hz+(wr?0:3*(wRnd(n+9)-.5)),3,dt);if(!o.sp||1)o.yaw+=adiff(o.fi?-PI/2:PI/2,o.yaw)*dt*8;if(wr&&u<.25)w.wurf=u*4;else if(!wr&&u>.75)w.up=1}
   else if(o.k==='k'){if(o.fang){const a=t*.62+o.i*1.55+.5*sin(t*.9+o.i),X=22+9*cos(a)*(1+.2*sin(t*.31)),Z=246+6*sin(a);geh(o,X,Z,5.6,dt);w.up=o.i%2}
    else{const b=SBU[o.n/3|0]||SBU[0],c=b.t>now,V=(t+o.i*9)%44;if(c){w.up=1;w.hop=abs(sin(now*7))*.2;if(Math.random()<dt*.15)sag_(o,'Meine Burg!')}else if(V<12){const y=wRnd(o.i)*3,nx=o.hx+3*sin(t*1.1+o.i);geh(o,nx,zU(nx)+1+3*sin(t*.73+y),4.4,dt)}else if(geh(o,o.hx,o.hz,3.4,dt)<.15){w.kn=1;o.yaw+=adiff(o.w0+sin(now*.5+o.i)*.3,o.yaw)*dt*3;if(vis&&Math.random()<dt*1.5)puff(b.x+.5,b.y0+.4,b.z,1,.6,1.2)}}}
   else{const g=plan_L(o,t),h0=HS(o.x,o.z),d=geh(o,g.x,g.z,(h0<-.35?.62:1)*g.v*(hypot(g.x-o.x,g.z-o.z)>40?2:1),dt),da=d<.2;
    if(h0<-.4){o.im=1;if(g.a==='bahn'&&h0<-.75){w.swim=1;w.off=-.9;w.wy=-.2}else if(da||g.a!=='rand'){if(g.a==='tauch'){const c=(g.q+o.i)%9;w.ty=c<3?-1.6*sin(c/3*PI):0;if(c<3&&Math.random()<dt*8)puff(o.x,.05,o.z,1,.6,1);w.tret=1}else if(g.a==='spritz'){w.spr=1;o.yaw+=dt*.6*sin(now+o.i);if(vis&&Math.random()<dt*9)puff(o.x+sin(o.yaw),.1,o.z+cos(o.yaw),3,1.5,3);if(pd<5)o.yaw+=adiff(atan2(P.x-o.x,P.z-o.z),o.yaw)*dt*6}else{w.tret=1;if(o.k==='b'&&da)o.yaw+=dt*.12}}else w.up=1}
    else if(da&&o.k==='l'){o.da=g.a!=='bad'&&!(g.a==='glace'&&g.q<16);const u=TUX[o.tu];if(o.da&&u.t>now){w.ru=0;w.up=now%4<1.5;o.yaw+=dt*1.5*sin(now*.9+o.i);if(Math.random()<dt*.12)sag_(o,pick(['Wo ist mein Tuch?','Ich lag doch HIER!','Gerda? Hast du es?']));o.da=0}
     else if(o.da){const A=g.a;o.yaw+=adiff(o.w0+(A==='ruecken'?PI:A==='bauch'?0:PI),o.yaw)*min(1,dt*7);if(A==='bauch'){if(fern&&o.s)st=1;else{w.lie=2;w.off=-.95;w.fl=o.i%2}}else if(A==='ruecken'){w.lie=1;w.off=.95;w.kopf=1}else if(A==='turn')w.turn=1,o.da=0;else{w.sit=1;w[A==='creme'?'cr':A==='buch'?'buch':'ess']=1;w.off=-.3}
      if(pd<3.4&&P.mode<2&&A!=='bauch'&&A!=='ruecken'){o.yaw+=adiff(atan2(P.x-o.x,P.z-o.z),o.yaw)*min(1,dt*9);if(now>(o.gr||0)){o.gr=now+22;sag_(o,pick(['Oh, ein Pinguin.','Bist du von der Kurverwaltung?','Cremst du mir den Rücken ein?','Schatz, der Kellner ist da.','Weg da, du stehst mir in der Sonne.']))}}}
     else if(g.a==='glace')o.yaw+=adiff(0,o.yaw)*dt*5;w.ess_=0}
    if(g.a==='glace'&&g.q>=14&&o.k==='l'&&!w.sit)w.gl=1;o.eg=g.a==='glace'&&g.q>=14;o.lb=w.buch}}
  if(!vis)continue;const wv=wvAt(o.x,o.z,t),h=HS(o.x,o.z),pr=abs(o.z-PRZ)<PRB?PRY:h;o.y=o.im?(w.swim?max(h+.15,w.wy+(wv?wv.y*.8:0)):max(h,-1.02*o.sc+(wv?wv.y*.7:0))+(w.ty||0)):max(pr,-1.1);if(o.k==='w'&&!(o.fl>now)&&!o.gh)o.y=max(o.y,pr);
  if(st){const s=o.s;s.visible=true;s.position.set(o.x-sin(o.w0)*.95,o.y+.2,o.z-cos(o.w0)*.95);s.rotation.set(PI/2,o.w0,0,'YXZ');o.pr[0].visible=o.rq>now}
  else{o.r.g.visible=true;rigP(o,dt,w);if(w.quetsch>now)o.r.g.scale.set(o.sc*1.15,o.sc*.6,o.sc*1.05);else o.r.g.scale.setScalar(o.sc);if(o.pr)o.pr[1].visible=o.rq>now;if(o.y>-.3&&!w.lie)blob(o.x,pr,o.z,.45*o.sc)}
  const G=o.k==='w'?o.gl&&!(o.gt>now):o.eg;if(G&&!o.gm){o.gm=mesh(GLAG[(o.gl||1+o.i%4)-1]);o.gm.position.set(0,-.5,.12);o.gm.rotation.x=1.5;o.r.p[1].add(o.gm)}if(o.gm)o.gm.visible=!!G;if(o.lb&&!o.lm){o.lm=mesh(HOLG);o.lm.position.set(0,1.18,.5);o.lm.rotation.x=-.5;o.r.b.add(o.lm)}if(o.lm)o.lm.visible=!!o.lb&&!(o.fl>now)}
 {const T_=t/1.9,n=floor(T_),u=T_-n,A=BP.filter(o=>o.k==='f'),a=A[n%2],b=A[(n+1)%2];FRI.visible=!(a.fl>now||b.fl>now);if(FRI.visible){const k=clamp((u-.22)/.72,0,1);FRI.position.set(lerp(a.x,b.x,k),lerp(a.y,b.y,k)+1.3+1.5*sin(k*PI),lerp(a.z,b.z,k)+1.6*sin(k*PI)*(n%4<2?1:-1));FRI.rotation.set(.15,now*18,.1)}}}

// ───────── Badetuch: Peitsche, Segel, Gespenst, Überwurf, Kurpraxis ─────────
const TH_=[[-20,264],[50,263],[-86,262],[8,233]];let thT=0;
function tuHilf(){if(S.s.tuh>1)return;inc('tuh');setTimeout(()=>toast('F: Tuchpeitsche',1),1300);setTimeout(()=>toast('Sprung halten: segeln'),2600);setTimeout(()=>toast('X: Gespenst · E: überwerfen oder auslegen'),3900)}
// Leintuch mit Augenlöchern
const GEIG=TUC.map(([a,b])=>{const P_=[[.02,1.66],[.26,1.6],[.42,1.42],[.5,1.15],[.56,.8],[.66,.4],[.78,.06]],g=new T.LatheGeometry(P_.map(([r,y])=>new T.Vector2(r,y)).reverse(),40),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),w=atan2(x,z),k=1+max(0,.9-y)*.16*sin(w*9);p.setXYZ(i,x*k,y+max(0,.4-y)*.35*sin(w*5+1),z*k)}g.computeVertexNormals();const L=[[g,q=>floor((q.y+3)*4.4)%2?a:b]];for(const s of[-1,1])L.push([SPH,'#14101c',M4(s*.17,1.27,.44,0,0,0,.09,.13,.05)]);L.push([SPH,'#14101c',M4(0,1.0,.53,0,0,0,.11,.07,.04)]);const o=merge(L);SHARED.add(o);return o});
function segel(dt){if(!P.tu||!I.jump||P.kd||P.vy>2||P.mode!==4)return false;if(!(P.seg>now-.2)){SFX.whoosh();inc('ssegel')}P.seg=now;const g=max(gl(P.x,P.z,P.y),-.2),th=strand()&&TH_.some(q=>hypot(q[0]-P.x,q[1]-P.z)<5),sx=sin(camYaw)*I.y-cos(camYaw)*I.x,sz=cos(camYaw)*I.y+sin(camYaw)*I.x;P.vy=lerp(P.vy,th&&P.y-g<17?6.5:-1.35,1-exp(-dt*7))+17*dt*.6;const k=1-exp(-dt*2.4),V=8+rk('tuch');P.vx=lerp(P.vx,sx*V,k);P.vz=lerp(P.vz,sz*V,k);if(th&&now>(P.thT||0)){P.thT=now+9;toast('Aufwind!',1);SFX.ljodel()}P.airT=0;return true}
function geist(dt,wx,wz,mv,wy){if(I.jp||I.dp&&now>P.vst){P.mode=0;P.sp=0;SFX.swing();return}P.y=gl(P.x,P.z,P.y);P.vy=0;if(!P.tu){P.vx=P.vz=P.sp=0;S.en=min(magen(),S.en+dt*9);P.hz=max(0,P.hz-dt*4);if(mv>.3){P.mode=0;SFX.swing()}return}
 const v=3.1*mv;P.vx=wx*v;P.vz=wz*v;P.sp=v;if(mv)P.yaw+=adiff(wy,P.yaw)*min(1,dt*7);const X=P.x,Z=P.z;P.x+=P.vx*dt;P.z+=P.vz*dt;aCollide(P,.45,1);if(HS(P.x,P.z)<.1||!inWorld(P.x,P.z)||!strand()){P.x=X;P.z=Z}
 if(v>.6&&now>(P.ghT||0)){const n=BP.filter(o=>o.k!=='k'&&!(o.fl>now)&&!(o.gh>now)&&!o.im&&hypot(o.x-P.x,o.z-P.z)<4.6).length;if(n){P.ghT=now+1.2;act('sgs',r2(P.x),r2(P.z));P.ghN=now-(P.ghL||-9)<9?(P.ghN|0)+n:n;P.ghL=now;toast(P.ghN>1?P.ghN+' Leute erschreckt':'Buh!',1);gain(n*5);inc('sgeist',n)}}}
const nahTl=r=>P.tl&&hypot(P.tl.x-P.x,P.tl.z-P.z)<r,TLO=new Map();
function tuecher(){const S_=new Set(),z=(id,q)=>{S_.add(id);let v=TLO.get(id);if(!v||v.k!==q){v&&v.o.removeFromParent();const o=setz(TUG[q.c-1],q.x,q.z,q.w,HS(q.x,q.z)+.06,1.05);const[a,b]=grad(q.x,q.z);o.rotation.set(-b,q.w,a,'YXZ');v={k:q,x:q.x,z:q.z,o};TLO.set(id,v)}};if(P.tl)z('me',P.tl);for(const[id,r]of remotes)if(r.tl){const v=TLO.get(id);z(id,v&&v.x===r.tl.x&&v.z===r.tl.z?v.k:r.tl)}for(const[id,v]of TLO)if(!S_.has(id)){v.o.removeFromParent();TLO.delete(id)}}
// Kurpraxis: Gäste legen sich hin, der Ring zeigt den Takt
const KUR={o:null,n:0,p:0,t0:0,w:0,g:0},KRG=(r,c)=>{const m=new T.Mesh(new T.RingGeometry(r-.09,r+.09,40).rotateX(-PI/2),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.95,depthTest:false,depthWrite:false}));m.renderOrder=4;m.visible=false;STF.add(m);return m},KR1=KRG(1.15,'#ffffff'),KR2=KRG(1.15,'#ffc22e'),KTA=1.05;
const ringS=()=>2.7-1.9*(((now-KUR.t0)%KTA)/KTA);
function kurTick(){const K=KUR;KR1.visible=KR2.visible=false;if(!P.tl||!play){K.o=null;return}if(hypot(P.tl.x-P.x,P.tl.z-P.z)>16||!strand()){K.o=null;return}
 if(K.o&&(!K.o.ku||K.o.fl>now)){K.o=null;K.w=now+1.5}
 if(!K.o){if(now>K.w&&HAIA.t<now&&P.mode!==33){let b=null,bd=80;for(const o of BP)if(o.k!=='k'&&!(o.fl>now)&&!o.ku&&!o.jg&&!o.kl&&!o.ra){const d=hypot(o.x-P.tl.x,o.z-P.tl.z);if(d<bd){bd=d;b=o}}K.w=now+4;if(b){act('skk',b.i,P.tl.x,P.tl.z,r2(P.tl.w));K.o=b;b.ku={x:P.tl.x,z:P.tl.z,w:P.tl.w,t:now+40};K.n=K.p=0;K.t0=0}}return}
 const k=K.o.ku;if(!k.da)return;if(!K.t0){K.t0=now;sag_(K.o,pick(['Einmal Rücken, bitte.','Ich habs im Kreuz.','Die Ärztin sagt: mehr Pinguin.']),1.2);if(!S.s.kurh){inc('kurh');toast('Klaps, wenn sich die Ringe decken',1)}}
 KR1.visible=KR2.visible=true;KR1.position.set(k.x,HS(k.x,k.z)+.5,k.z);KR2.position.copy(KR1.position);KR2.scale.setScalar(ringS())}
function kurSchlag(){const K=KUR;if(!K.o||!K.o.ku||!K.o.ku.da||!K.t0||!nahTl(3.2)||P.mode!==0)return false;if(P.slapCd>0)return true;P.slapCd=.42;avatar&&(avatar.u.slap=.3);const d=abs(ringS()-1),g=d<.2?2:d<.42?1:0;K.n++;K.p+=g;K.o.ku.h=now+.16;SFX.slap();puff(K.o.x,K.o.y+.5,K.o.z,g*7+3,3,2);toast(['Daneben','Gut','Perfekt!'][g],g>1);if(g>1){SFX.gate();shake=max(shake,.12)}else if(!g)SFX.no();K.o.rq=now+75;inc('sruck');
 if(K.n>=5){const o=K.o,p=K.p;K.o=null;K.w=now+2.2;KUR.g++;act('ske',o.i,p>=8?2:p>=5?6:3);gain(p*5);inc('skur');if(p>=5){S.mu=min(muC(),(S.mu|0)+1);pulse('hm')}toast(p>=8?'Geheilt. Restlos.':p>=5?'Geheilt! Trinkgeld: eine Muschel':'Kunstfehler!',1);dirty=true}return true}
function lebCtx(d){const m=P.mode;
 if(KU.an&&!KU.by&&m===0&&d(KU.x,KU.z)<5)return{t:'kurt',f:()=>{P.mode=34;P.kuT=now+38;P.tu=P.tu;P.rol=P.bd=0;P.vx=P.vz=P.vy=0;P.x=KU.x;P.z=KU.z;SFX.up();inc('kurt');toast('Kurt läuft nur seitwärts. F: Schere',1)}};
 if(P.tu){for(const L of[GD,BP])for(const o of L){if(o.k==='k'||o.fl>now||o.st===2||o.bl>now||o.im||o.da||o.kl)continue;const l=d(o.x,o.z);if(l<4&&((o.x-P.x)*sin(P.yaw)+(o.z-P.z)*cos(P.yaw))/(l||1)>.3)return{t:'werfen',f:()=>{act('sth',L===GD?1:0,o.i,P.tu);P.tu=0;SFX.whoosh();inc('swurf');gain(12)}}}
  if(m===0&&P.sp<.7&&HS(P.x,P.z)>.35&&P.z<274&&!nahTl(3))return{t:'auslegen',h:.35,f:()=>{P.tl={x:r2(P.x+sin(P.yaw)*1.5),z:r2(P.z+cos(P.yaw)*1.5),c:P.tu,w:r2((P.yaw+PI/2)%TAU)};P.tu=0;SFX.swing();KUR.w=now+.6;inc('spraxis');toast('Kurpraxis Klaps ist geöffnet',1)}}}
 if(P.tl&&!P.tu&&nahTl(1.7)&&!(KUR.o&&KUR.o.ku&&KUR.o.ku.da))return{t:'einpacken',h:.7,f:()=>{P.tu=P.tl.c;P.tl=null;SFX.swing()}};
 if(d(BE.x,BE.z)<2.9&&!BE.su&&now>(BE.mt||0))return{t:'melken',h:1.1,f:()=>{BE.mt=now+25;if(Math.random()<.35){act('sbk')}else{S.en=magen();P.hz=max(0,P.hz-60);P.kof=max(P.kof||0,now+14);SFX.eat();SFX.muh();gain(12);inc('smilch');toast('Frische Milch. Du bist sehr schnell.',1)}}};
 if(PO.an&&PO.by!==NET.me&&m===0&&PO.m.some(o=>d(o.x,o.z)<3))return{t:'polo',f:()=>act('spo')};
 return null}

// ───────── Berta: Kuh, Stammgast ─────────
const BERG_=(()=>{const f=p=>sin(p.x*4.3+1)*sin(p.z*3.1+2)*sin(p.y*3.7+.6)>.16?'#2a2420':'#fff8ee',L=[[LOFT([[-1.05,.3,.4,1.15],[-.9,.86,.86,1.12],[-.3,1.02,.98,1.08],[.4,.94,.94,1.12],[.85,.62,.8,1.22],[1.1,.4,.55,1.35]],26),f],[LOFT([[.9,.44,.5,1.4],[1.25,.5,.52,1.62],[1.55,.42,.42,1.55],[1.85,.4,.32,1.44],[1.98,.3,.2,1.42]],20),p=>p.z>1.62?'#ffb3b8':abs(p.x)<.1?'#fff8ee':'#2a2420'],[sph(14,10),'#ffb3b8',M4(0,.62,-.42,0,0,0,.3,.2,.3)]];
 for(const s of[-1,1]){L.push([LOFT([[0,.12,.2,0],[.3,.04,.12,0]],10),'#2a2420',M4(s*.24,1.75,1.2,0,s*1.5,0)],[LIMB([[s*.16,1.84,1.25],[s*.32,1.98,1.27],[s*.3,2.16,1.33]],[.05,.04,.015],8),'#f3e3c0'],[sph(14,10),'#14101c',M4(s*.14,1.72,1.52,0,s*.3,0,.13,.1,.05)],[SPH,'#7a3f48',M4(s*.07,1.46,1.97,0,0,0,.028)]);for(const q of[-.1,.12])L.push([cyl(.028,.035,.12,8),'#ff9aa4',M4(s*.1,.44,-.42+q)])}
 L.push([cyl(.02,.02,.2,6),'#14101c',M4(0,1.74,1.56,0,0,PI/2)],[TUB([[-.32,1.35,.98],[0,1.0,1.12],[.32,1.35,.98]],.035,8),'#c0392b'],[cyl(.07,.15,.24,14),'#e8b02a',M4(0,.86,1.14)],[LIMB([[0,1.3,-1.02],[0,1.0,-1.25],[0,.6,-1.2]],[.04,.03,.02],8),'#fff8ee'],[SPH,'#2a2420',M4(0,.55,-1.2,0,0,0,.08,.13,.08)],[new T.TorusGeometry(.62,.16,14,30),p=>sin(atan2(p.y-1.1,p.x)*5)>0?'#ff5fa2':'#fff',M4(0,1.1,-.1,0,0,0,.98,1,1)],[LOFT([[-.3,.24,.02,0],[-.1,.62,.03,.03],[.16,.62,.03,.04],[.34,.24,.02,0]],18),'#efcf8d',M4(0,1.9,1.18,-.1)],[new T.SphereGeometry(.2,16,8,0,TAU,0,PI/2),'#efcf8d',M4(0,1.91,1.16)]);return merge(L)})(),
 BEBG=merge([[cyl(.13,.1,.7,10),p=>p.y<-.22?'#4a3a30':'#fff8ee',M4(0,-.35,0)]]);
const BEO=new T.Group(),BEL=[[.3,.62],[-.3,.62],[.3,-.72],[-.3,-.72]].map(([x,z])=>{const m=mesh(BEBG);m.position.set(x,.72,z);BEO.add(m);return m}),BEBO=mesh(BRG[2],SHINY);BEO.add(mesh(BERG_),BEBO);BEBO.scale.set(1.7,1.4,1.7);BEBO.position.y=.05;STF.add(BEO);const beL=label('Berta','#ffd9ec');STF.add(beL);
const BE={x:-8,z:258,y:2,yaw:0,sp:0,su:0,ph:0,k:0,sc:1};
function berTick(dt){const t=ck(),V=t/36,n=floor(V)%9973,q=(V-floor(V))*36,su=n%3===1;let x=-70+wRnd(n*.77)*150,z=244+wRnd(n*.31)*24;BE.sp=0;const im=HS(BE.x,BE.z)<-.5;
 if(su){x=88+18*sin(n);const wv0=floor(t/WVT),a=t-wv0*WVT;if(im&&a>2.6&&a<WVD-3.5&&BE.z<232){const X=x+16*sin(a*.5);BE.x=lerp(BE.x,X,dt*2);BE.z=lerp(BE.z,WVZ+a*WVC+.9,1-exp(-dt*4));const w=wvAt(BE.x,BE.z,t);BE.y=lerp(BE.y,(w?w.y:0),dt*9);BE.yaw+=adiff(cos(a*.5)*1.1,BE.yaw)*dt*4;BE.su=1}else{geh(BE,x,192,im?4.5:3,dt);BE.su=im?1:0;BE.y=lerp(BE.y,max(HS(BE.x,BE.z),-.05),dt*8)}}
 else{geh(BE,x,z,im?4.5:1.3,dt);if(abs(HS(BE.x,BE.z))>.3)BE.su=0;BE.su=im?1:0;BE.y=lerp(BE.y,max(HS(BE.x,BE.z),-.05),dt*9)}
 BE.ph+=BE.sp*dt*2.4;const s=sin(BE.ph)*min(1,BE.sp),kk=now-BE.k<.6?sin((now-BE.k)/.6*PI):0;BEL.forEach((m,i)=>{m.rotation.x=BE.su?(i<2?-.3:.3):i>1&&kk?1.9*kk:s*.6*(i%3?1:-1)});BEO.position.set(BE.x,BE.y+(BE.su?.12:.02),BE.z);BEO.rotation.set(kk*.35,BE.yaw,BE.su?.08*sin(now*3):0);BEBO.visible=!!BE.su;beL.position.set(BE.x,BE.y+2.9,BE.z);if(!BE.su)blob(BE.x,BE.y,BE.z,1.1);
 if(play&&now>(BE.mu||0)&&hypot(BE.x-P.x,BE.z-P.z)<45){BE.mu=now+rnd(9,20);sfxAt('muh',BE.x,BE.z,60,1.1);if(Math.random()<.5)sag_(BE,pick(['Muh.','Muuuh? Muh.','Ich bin im Urlaub.','Heiss heute. Muh.']),2.7)}}

// ───────── Kurt, der Riesenkrebs ─────────
const KUO=mesh(KRBG,SHINY),KU={an:0,by:null,x:0,y:0,z:0,yaw:0,sc:1,off:-1};KUO.scale.setScalar(8.5);STF.add(KUO);const kuL=label('Kurt','#ffb8a8');STF.add(kuL);kuL.scale.set(4.4,.9,1);
const KUH=3.05;let zyk=0;
function kurtTick(dt){const t=ck(),n=floor(t/170)%9973,c=t%170;zyk=c;let r=null,id=null;if(P.mode===34){r=P;id=NET.me}else for(const[i,q]of remotes)if(q.mode===34){r=q;id=i;break}
 if(!r&&KU.by){KU.off=n;KU.by=null}KU.by=id;const an=!!r||c>75&&c<140&&KU.off!==n;if(an&&!KU.an&&play&&strand()){toast('Der Boden bebt …');sfxAt('dumpf',KU.x,KU.z,200,1.5);shake=max(shake,.3)}KU.an=an;KUO.visible=kuL.visible=an;if(!an)return;
 if(r){KU.x=r.x;KU.z=r.z;KU.y=r.y-KUH;KU.yaw+=adiff(r.yaw+PI/2,KU.yaw)*min(1,dt*8);KU.sp=r.sp}
 else{const e=c-75,x0=-60+wRnd(n)*110,x=x0+34*sin(max(0,e-9)*.17),z=e<9?lerp(zU(x0)-15,250,e/9):e>56?lerp(250,zU(x)-16,(e-56)/9):250+5*sin(e*.4);KU.sp=6;KU.yaw+=adiff(e<9||e>56?PI/2:0,KU.yaw)*dt*3;KU.x=x;KU.z=z;KU.y=HS(x,z)-.1;
  if(!(e<1))for(const o of BP)if(!(o.fl>now)&&!(o.gh>now)&&hypot(o.x-x,o.z-z)<8.5){o.gh=now+3;o.gx=x;o.gz=z;if(Math.random()<.5)sag_(o,pick(['KREBS! GROSSER KREBS!','Der war gestern noch klein!','Rettet das Buffet!']))}}
 for(const b of SBU)if(b.t<now&&hypot(b.x-KU.x,b.z-KU.z)<3.2&&NET.host)act('sbz','#'+b.i);
 KUO.position.set(KU.x,KU.y+abs(sin(now*9))*.22,KU.z);KUO.rotation.set(sin(now*9)*.04,KU.yaw,sin(now*4.5)*.06);kuL.position.set(KU.x,KU.y+(r?6:4.6),KU.z);blob(KU.x,HS(KU.x,KU.z),KU.z,3);if(now>(KU.st||0)&&KU.sp>1){KU.st=now+.35;sfxAt('dumpf',KU.x,KU.z,60,.6);puff(KU.x+rnd(-3,3),KU.y+.2,KU.z+rnd(-2,2),4,2,1.5)}}
function kurtRitt(dt,wx,wz,mv,wy){const V=11*mv,k=1-exp(-dt*4);P.vx=lerp(P.vx,wx*V,k);P.vz=lerp(P.vz,wz*V,k);const X=P.x,Z=P.z;P.x+=P.vx*dt;P.z+=P.vz*dt;const h=HS(P.x,P.z);if(!inWorld(P.x,P.z)||P.z<196||P.z>300||h<-3||aIn(P.x,h+2,P.z,1.7)){P.x=X;P.z=Z;P.vx*=-.3;P.vz*=-.3}P.sp=hypot(P.vx,P.vz);if(mv)P.yaw+=adiff(wy,P.yaw)*min(1,dt*5);P.y=lerp(P.y,HS(P.x,P.z)+KUH,1-exp(-dt*12));P.vy=0;P.pitch=P.roll=0;P.fa=0;
 if(P.sp>4)for(const o of BP)if(!(o.fl>now)&&o.k!=='k'&&hypot(o.x-P.x,o.z-P.z)<2.7){act('srk',o.i,5,r2(P.vx/P.sp),r2(P.vz/P.sp));kette('Kurt räumt auf')}
 if(now>P.kuT)kurtAb(1)}
function kurtAb(w){P.mode=4;toAir(0);P.vy=w?17:7;P.vx=sin(P.yaw)*(w?12:4);P.vz=cos(P.yaw)*(w?12:4);P.launch=!!w;P.y+=.4;P.safe=now+2;SFX.jump();if(w){toast('Kurt hat Feierabend.',1);SFX.up()}}
function kurtKlaps(){if(P.slapCd>0)return;P.slapCd=1.3;act('skz',r2(P.x),r2(P.z));shake=.4}

// ───────── Die Riesenkugel vor der Gelateria ─────────
const GBO=mesh((()=>{const L=[[(()=>{const g=new T.SphereGeometry(1,40,28),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.035*sin(x*9+y*4)*sin(z*8+y*5);p.setXYZ(i,x*k,y*k,z*k)}g.computeVertexNormals();return g})(),p=>mixc('#ff8fc0','#ffc4dd',.5+.5*sin(p.x*6+p.y*9+p.z*5))]],r=rng(5);for(let i=0;i<46;i++){const a=r()*TAU,b=acos_(r()*2-1),n=new V3(sin(b)*cos(a),cos(b),sin(b)*sin(a)),m=new T.Matrix4().compose(n.clone().multiplyScalar(1.01),new T.Quaternion().setFromUnitVectors(new V3(0,1,0),new V3(n.z,n.x,n.y).cross(n).normalize()),new V3(1,1,1));L.push([cyl(.03,.03,.16,6),['#ffe14a','#4ac8ff','#fff','#8be04a'][i%4],m])}return merge(L)})(),SHINY);
function acos_(v){return Math.acos(v)}
const GBH=[GELA[0]+9,273.2],GB={x:GBH[0],z:GBH[1],y:0,r:1.45,st:0,vx:0,vz:0,t:0,n:0};STF.add(GBO);bau(()=>{kFrame(GBH[0],HS(...GBH),GBH[1],0);kCyl(0,-.2,0,.75,1.35,'#e2a55c',16,.45,1);kBox(1.7,0,0,.1,1.5,.1,'#8a5a30',0)},FAB,STF);{const s=textP('Bitte nicht klapsen',2.2,.5,'#fff7ea','#d8322f',.6);s.position.set(GBH[0]+1.7,HS(...GBH)+1.6,GBH[1]-.08);s.rotation.y=PI;STF.add(s)}
function klebt(o,vis){const K=o.kl;if(GB.st!==1){o.kl=null;treff(o,2,0,-1,null);return}_t.copy(K).applyQuaternion(GBO.quaternion);o.x=GB.x+_t.x*GB.r;o.z=GB.z+_t.z*GB.r;o.y=GB.y+_t.y*GB.r;o.im=0;o.da=0;if(!vis)return;const g=o.r.g;g.visible=true;rigP(o,.016,{up:1,kick:1});g.position.set(o.x,o.y,o.z);g.quaternion.setFromUnitVectors(_kup,_t)}
const _kup=new V3(0,1,0),_kax=new V3();
function kugelTick(dt){const g=GB;if(g.st===0){g.x=GBH[0];g.z=GBH[1];g.r=1.45;g.y=HS(...GBH)+1.15+g.r}
 else if(g.st===1){g.vz=max(-7.5,g.vz-3*dt);{let b=null,bd=26;for(const o of BP)if(!o.kl&&!(o.fl>now)&&o.z<g.z-1){const d=hypot(o.x-g.x,(o.z-g.z)*.8);if(d<bd){bd=d;b=o}}g.vx=lerp(g.vx,b?clamp((b.x-g.x)*2.2,-13,13):0,1-exp(-dt*3))}g.x=clamp(g.x+g.vx*dt,-138,138);g.z+=g.vz*dt;if(g.z>286){g.z=286;g.vz=-2}g.y=lerp(g.y,max(HS(g.x,g.z),-.8)+g.r,1-exp(-dt*9));_kax.set(g.vz,0,-g.vx);const v=_kax.length();if(v>.1){_kax.divideScalar(v);GBO.rotateOnWorldAxis(_kax,v*dt/g.r)}
  for(const o of BP)if(!o.kl&&!(o.fl>now&&o.fk!==4)&&hypot(o.x-g.x,o.z-g.z)<g.r+1.1&&g.n<18){_t.set(o.x-g.x,o.y+.5-g.y,o.z-g.z).normalize();o.kl=_t.clone().applyQuaternion(GBO.quaternion.clone().invert());o.ku=o.jg=o.ra=null;o.rq=0;g.n++;g.r+=.09;sfxAt('schnee',o.x,o.z,70,1.4);sag_(o,pick(['Ich klebe!','Erdbeere!','Das ist mein Ferientag!','Gerda, spring auf!']),1.6);if(g.by===NET.me)toast(g.n+(g.n>1?' Leute kleben':' Person klebt')+' am Glace',1)}
  for(const b of SBU)if(b.t<now&&hypot(b.x-g.x,b.z-g.z)<g.r+1&&g.by===NET.me)act('sbz','#'+b.i);
  if(play&&P.mode<2&&P.safe<now&&hypot(P.x-g.x,P.z-g.z)<g.r+.3&&P.y<g.y+g.r*.6){const l=hypot(g.vx,g.vz)||1;hitMe(g.vx/l,g.vz/l,13,'Erdbeere')}
  if(now>(g.rt||0)){g.rt=now+.32;sfxAt('rollen',g.x,g.z,80,1.2);puff(g.x,g.y-g.r+.2,g.z,5,2.5,2)}
  if(g.z<zU(g.x)-8||now-g.t>22){g.st=2;g.t=now;for(let i=0;i<4;i++)puff(g.x+rnd(-2,2),.2,g.z+rnd(-2,2),30,6,10);sfxAt('splash',g.x,g.z,140,1.6);if(hypot(P.x-g.x,P.z-g.z)<70)shake=.5;if(g.by===NET.me){gain(20+g.n*12);inc('skugel');S.s.kbest=max(S.s.kbest||0,g.n);toast('Bilanz: '+g.n+' Badegäste, 1 Kugel Erdbeere',1)}}}
 else{g.y=lerp(g.y,-g.r-1,dt*.6);if(now-g.t>40){g.st=0;g.n=0;GBO.rotation.set(0,0,0)}}
 GBO.position.set(g.x,g.y,g.z);GBO.scale.setScalar(g.r)}

// ───────── Polonaise ─────────
const PO={an:0,by:null,n:-1,m:[]};{let k=0;for(const o of BP){o.pi=-1;if((o.k==='l'||o.k==='b')&&o.i%2===0)o.pi=k++,PO.m.push(o)}}
function poloTick(dt){const t=ck(),n=floor(t/170)%9973,an=t%170<48&&HAIA.t<now&&FEST.t<now;if(an&&!PO.an&&play&&strand()){toast('Polonaise!',1);SFX.ljodel()}if(n!==PO.n){PO.n=n;PO.by=null}PO.an=an;PO.t=t%170;if(!an)return;if(PO.by&&PO.by!==NET.me&&!remotes.has(PO.by))PO.by=null;if(now>(PO.mt||0)&&strand()){PO.mt=now+.27;const a=PO.m[0];PO.k=(PO.k||0)+1;TRO=330*2**(TRL[PO.k%16]/12);sfxAt('trommel',a.x,a.z,55,1.2)}
 if(PO.by===NET.me&&now>(PO.pt||0)){PO.pt=now+4;gain(8);const m=PO.m.filter(o=>o.im).length;if(m>3&&!PO.w){PO.w=1;toast('Polonaise ins Meer!',1);gain(40);inc('spolo2')}}}
function poloGeh(o,dt){let x,z,R=1.25;if(!o.pi){const q=PO.by===NET.me?P:PO.by&&remotes.get(PO.by);if(q&&q.z>195){x=q.x;z=q.z;R=1.6}else{const s=PO.t*2.7,n=PO.n%2?-1:1;x=n*(-58+s*.85);z=257+7*sin(s*.14);R=0}}else{let a=PO.m[o.pi-1];for(let i=o.pi-1;i>0&&(a.fl>now||a.kl);i--)a=PO.m[i-1];x=a.x;z=a.z}const d=hypot(x-o.x,z-o.z);if(d>R)geh(o,x,z,min(d>6?6.5:9,2.7+(d-R)*3),dt);else o.yaw+=adiff(atan2(x-o.x,z-o.z),o.yaw)*dt*6;if(HS(o.x,o.z)<-.4)o.im=1}

function slapLeb(hit){if(hit(BE.x,BE.z,3.1)||P.tu&&hit(BE.x,BE.z,4.6)){SFX.slap();act('sbk');return true}if(GB.st<2&&hypot(GB.x-P.x,GB.z-P.z)<GB.r+2.4){SFX.slap();act('skg',r2(GB.x),r2(GB.z),r2(sin(P.yaw)*5),r2(cos(P.yaw)*5));fahnd(1,15);return true}if(KU.an&&!KU.by&&hypot(KU.x-P.x,KU.z-P.z)<6){SFX.slap();SFX.klick();sag_(KU,'Kitzelt.',4.5);gain(3);return true}return false}
function lebTick(dt){imTick(dt);blaTick();tuecher();kurTick();berTick(dt);kurtTick(dt);kugelTick(dt);poloTick(dt);if(P.tl&&P.z<180)P.tl=null;if(now>thT){thT=now+.09;for(const q of TH_)if(hypot(q[0]-cam.position.x,q[1]-cam.position.z)<60){const a=now*3+q[0],r=1.2+2.2*Math.random();puff(q[0]+cos(a)*r,max(HS(...q),0)+Math.random()*6,q[1]+sin(a)*r,1,.3,4,-1.5,1.4)}}}
const ev10=onEvent;onEvent=(e,by)=>{const[k,a,b,c,d]=e,my=by===NET.me,B=()=>BP[num(a,0,BP.length-1,-1)|0];
 if(k==='srk'&&my&&(b===5||b===4)){KET.by=a;KET.me=1}
 if(k==='svk'){const o=VO[num(a,0,1,-1)|0];if(o){o.fl=now+2.8;sfxAt('slap',o.x,o.z);sfxAt('aww',o.x,o.z);sag_(o,pick(['Schiri!','Das war Netz!','Rote Karte!']));puff(o.x,o.y+1,o.z,16,4,3);if(my){gain(7);inc('shau');fahnd()}}}
 else if(k==='shf'){const o=B();if(o&&o.k==='k'){const n=BP.filter(q=>q.fo===by&&now<q.ft_).length;if(o.fo!==by)o.fn=n;o.fo=by;o.ft_=now+50;sfxAt('klatsch',o.x,o.z);sfxAt('juhu',o.x,o.z);sag_(o,pick(['Flosse drauf!','Nochmal!','Ich bin jetzt auch ein Pinguin!','Boss! Wen klapsen wir?']));hearts(o.x,o.y+1.4,o.z,4);if(my){inc('sflosse');gain(5);if(n===2)toast('Du hast jetzt eine Bande.',1)}}}
 else if(k==='sgs'){const x=num(a,-150,150),z=num(b,200,331);sfxAt('geist',x,z,60,1.2);let n=0;for(const o of BP)if(!(o.fl>now)&&o.k!=='k'&&!o.im&&hypot(o.x-x,o.z-z)<6.8){o.gh=now+4.5;o.gx=x;o.gz=z;o.jg=null;if(n++<3)sag_(o,pick(['EIN GESPENST!','Das Tuch lebt!','Frottee des Grauens!','Ich bade nie wieder!']))}}
 else if(k==='sth'){const o=a===1?GD[num(b,0,2,-1)|0]:BP[num(b,0,BP.length-1,-1)|0];if(!o)return;o.bl=now+9;o.bc=num(c,1,6)|0;o.jg=null;o.tg=0;sfxAt('dumpf',o.x,o.z);sag_(o,pick(['Wer hat das Licht ausgemacht?','Hallo? HALLO?','Riecht nach Kokos.','Ist schon Nacht?']))}
 else if(k==='skk'){const o=B();if(o&&!(o.fl>now)){const K=o.ku;o.ku={x:num(b,-146,146),z:num(c,200,331),w:num(d,-9,9),t:now+40};if(K)o.ku.da=K.da;o.jg=o.ra=null}}
 else if(k==='ske'){const o=B();if(o){o.ku=null;o.fl=0;treff(o,num(b,0,6)|0,.3,-1,by)}}
 else if(k==='sbk'){BE.k=now;sfxAt('muh',BE.x,BE.z,90,1.5);sag_(BE,pick(['MUH!','Klaps zurück.','Nicht im Urlaub!']),2.7);if(my){inc('sberta');fxSlap(P);SFX.slap();const a_=atan2(P.x-BE.x,P.z-BE.z);P.rol=P.bd=0;P.mode=4;toAir(0);P.vy=18;P.vx=sin(a_)*9;P.vz=cos(a_)*9-6;P.launch=true;P.y+=.4;P.safe=now+4;shake=.6;toast('Berta hat zurückgeklapst.',1);gain(15)}}
 else if(k==='skz'){const x=num(a,-150,150),z=num(b,190,331);sfxAt('klick',x,z,90,1.6);puff(x,HS(x,z)+1,z,40,7,4);let n=0;for(const o of BP)if(!(o.fl>now)&&o.k!=='k'){const l=hypot(o.x-x,o.z-z);if(l<6.5){treff(o,2,(o.x-x)/(l||1),(o.z-z)/(l||1),by);n++}}if(my&&n){toast(n+(n>1?' Raketen':' Rakete')+' gestartet',1);gain(n*6)}}
 else if(k==='skg'){if(GB.st===2)return;GB.x=num(a,-140,140);GB.z=num(b,190,290);GB.vx=num(c,-6,6);GB.vz=min(GB.st?GB.vz:0,num(d,-6,6)*.6);if(!GB.st){GB.st=1;GB.t=now;GB.n=0;GB.by=by;sfxAt('crash',GB.x,GB.z,120,1.2);toast('Achtung, Erdbeere!',1);sag_(GD[1],'MEINE KUGEL!',2.6)}}
 else if(k==='spo'){if(PO.an){PO.by=by;PO.w=0;if(my){inc('spolo');gain(15);toast('Alle dir nach!',1)}}}
 else ev10(e,by)};
