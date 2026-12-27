// ═════════ Klang: alle Effekte und die durchgehende Umgebung ═════════
const PF=[[950,5,1],[2200,7,.7],[3400,8,.25]],MF=[[620,6,1],[1150,8,.7],[2500,9,.25]],FF=[[820,6,1],[1500,8,.7],[2900,9,.3]];
const MAL=(f,at=0,v=.16,d=.7)=>{fm(f,4,.55,d,v,at,.12);tone(f,f,d*.8,v*.5,'sine',at)};
Object.assign(SFX,{
  // Pinguin
  swing:()=>{const r=rnd(.85,1.2);hiss(480*r,.17,.30,1.1,1900*r,0,.06);hiss(2600*r,.10,.06,.8,4200,.04,.03)},
  slap:()=>{const r=rnd(.9,1.15);hiss(3600*r,.035,.8,.5,1800,0,.001);hiss(1050*r,.09,.75,1.1,420,.002,.001);tone(230*r,62,.15,.55,'sine',0,.001);hiss(5200,.16,.07,.7,2500,.03)},
  squawk:()=>{const r=rnd(.86,1.18);if(Math.random()<.5)vox([520*r,840*r,760*r,430*r],.24,.30,{fo:PF,rauh:58,br:.12});else{vox([600*r,900*r,520*r],.13,.28,{fo:PF,rauh:66,br:.1});vox([560*r,780*r,400*r],.19,.26,{fo:PF,rauh:54,at:.15,br:.1})}},
  oerk:()=>{const r=rnd(.88,1.12);vox([190*r,290*r,235*r],.24,.42,{fo:[[480,5,1],[1100,7,.7]],rauh:34,br:.15});vox([240*r,270*r,130*r],.34,.42,{fo:[[430,5,1],[950,7,.6]],rauh:29,at:.25,br:.2})},
  call:()=>[0,.36,.74].forEach((a,i)=>{const r=1+i*.05;vox([380*r,640*r,700*r,470*r],.31,.24,{fo:PF,rauh:44,at:a,br:.08})}),
  jump:()=>{hiss(700,.10,.16,.7,1700,0,.01);tone(190,400,.11,.13,'sine',0,.01)},
  eat:()=>[0,.11,.23].forEach((a,i)=>{hiss(rnd(1300,2100),.05,.34,2.2,700,a,.002);hiss(420,.06,.28,1.5,240,a+.015);if(i===2)tone(200,120,.13,.22,'sine',a+.09,.02)}),
  brr:()=>{for(let i=0;i<9;i++){hiss(2600+rnd(-300,300),.03,.16,4,2000,i*.045);tone(330+i%2*50,300,.035,.07,'triangle',i*.045)}},
  beat:()=>{tone(74,44,.17,.75,'sine',0,.008);tone(62,38,.2,.6,'sine',.21,.01);hiss(130,.12,.3,1,70)},
  // Eis, Schnee, Wasser
  splash:()=>{const r=rnd(.85,1.15);hiss(2400*r,.55,.5,.5,320,0,.006,'lowpass');hiss(5200*r,.42,.16,.6,2600,.05,.05);tone(150*r,52,.22,.35);for(let i=0;i<5;i++){const f=rnd(420,1100);tone(f,f*1.7,.06,.07,'sine',rnd(.16,.5))}},
  blub:()=>{for(let i=0;i<5;i++){const f=rnd(230,520)*(1+i*.12);tone(f,f*1.9,rnd(.05,.09),.15,'sine',i*rnd(.04,.07),.008)}},
  stone:()=>{const r=rnd(.9,1.15);fm(1750*r,2.41,.8,.07,.2);hiss(3400*r,.02,.35,1.4);fm(2150*r,2.63,.7,.06,.13,rnd(.05,.08));hiss(420,.06,.16,1,240,.01)},
  fish:()=>{[0,.07,.13].forEach(a=>{hiss(rnd(700,1300),.05,.32,1.8,420,a,.002);tone(rnd(240,330),120,.06,.18,'sine',a)});tone(520,980,.09,.10,'sine',.16,.02)},
  schnee:()=>{hiss(3600,.5,.13,.5,1200,0,.08);hiss(700,.3,.10,.7,300,.12,.05)},
  knirsch:()=>{const r=rnd(.8,1.25);hiss(2300*r,.055,.15,1.6,1300*r,0,.008);hiss(900*r,.07,.10,1.3,520,.018,.01);if(Math.random()<.6)hiss(4100*r,.03,.06,3,3000,.035)},
  tapp:()=>{const r=rnd(.9,1.12);tone(150*r,88,.07,.17,'sine',0,.003);hiss(620*r,.04,.12,1.6,380)},
  kante:()=>{const r=rnd(.85,1.15);hiss(1500*r,.34,.26,.7,820,0,.05);hiss(5200*r,.26,.11,.7,3200,.02,.04)},
  eisbr:()=>{const r=rnd(.7,1.3);hiss(420*r,.35,.5,.6,130,0,.01);tone(96*r,38,.28,.4,'triangle');for(let i=0;i<4;i++)hiss(rnd(2200,5200),.03,.24,3,1500,rnd(0,.24),.001)},
  dumpf:()=>{tone(145*rnd(.9,1.1),58,.16,.5,'sine',0,.002);hiss(620,.08,.3,.8,260)},
  // Rückmeldungen: leise, warm, gleiche Tonart
  up:()=>{[523,659,784,1047].forEach((f,i)=>MAL(f,i*.075,.13+.02*i,.8));tone(262,262,.9,.07,'triangle',0,.04)},
  fanfare:()=>[[392,0,.13],[523,.14,.13],[659,.28,.13],[784,.42,.2],[659,.64,.12],[784,.78,.6]].forEach(([f,at,d])=>{tone(f*.97,f,d,.17,'sawtooth',at,.015);tone(f*1.5,f*1.5,d,.07,'square',at,.015)}),
  boom:()=>{tone(130,32,.6,.5,'sine',0,.003);hiss(700,.4,.4,.7,90,0,.003,'lowpass');hiss(3500,.5,.12,1,1200,.08)},
  boing:()=>{for(let i=0;i<6;i++)tone(i%2?210:330,i%2?330:210,.075,.24*.8**i,'triangle',i*.07);tone(150,420,.16,.2,'sine')},
  robo:()=>[520,780,440,880,330].forEach((f,i)=>tone(f,f*(i%2?.8:1.15),.075,.13,'square',i*.09)),
  gate:()=>{MAL(784,0,.13,.5);MAL(1175,.075,.13,.7)},
  tick:()=>{fm(880,1.41,.5,.07,.22);hiss(2500,.015,.16,2)},
  no:()=>{fm(233,1.5,.5,.13,.17);fm(196,1.5,.5,.18,.17,.115)},
  bell:()=>{fm(1568,2.76,1.1,1.1,.15);fm(2093,2.4,.6,.6,.05)},
  herz:()=>{[0,4,7,12,16,19,24].forEach((n,i)=>MAL(196*2**(n/12),i*.16,.15,1.9));tone(49,98,2.8,.42,'sine',0,.4);vox([196,196],2.6,.07,{fo:[[500,4,1],[900,5,.6]],type:'triangle',vib:3,vr:5,a:.7})},
  // Fabrik und Station
  crash:()=>{hiss(900,.45,.55,.5,170,0,.002);tone(120,44,.25,.45);for(let i=0;i<8;i++)fm(rnd(420,1900),rnd(1.3,2.7),1.2,rnd(.05,.16),.12,i*.035+rnd(0,.05))},
  rip:()=>{for(let i=0;i<6;i++)hiss(1700+i*420,.045,.34,1.1,2700+i*420,i*.027,.003)},
  pop:()=>{hiss(1700,.06,.8,.6,500,0,.001);tone(420,80,.12,.55,'sine',0,.001);hiss(3800,.25,.09,.6,1500,.04)},
  klick:()=>{hiss(4300,.016,.5,2,3000);hiss(2700,.02,.45,2.5,1800,.055);tone(2600,4200,.4,.025,'sine',.08,.1)},
  zapp:()=>{for(let i=0;i<7;i++){hiss(rnd(2600,6200),.026,.4,1.6,1500,i*.034+rnd(0,.015),.001);tone(rnd(1100,2100),240,.03,.12,'sawtooth',i*.034)}tone(100,97,.27,.18,'sawtooth')},
  hm:()=>{const w=Math.random()<.5,b=w?rnd(205,250):rnd(105,140),F=w?FF:MF,m=pick([0,1,2]);if(m===0){vox([b*1.1,b*1.45,b*1.2],.17,.34,{fo:F,br:.05});vox([b*1.5,b*1.7,b*.95],.26,.34,{fo:F,br:.05,at:.19})}else if(m===1)vox([b*1.2,b*1.95,b*1.6,b*1.05],.36,.38,{fo:F,br:.09,vib:4});else vox([b,b*.94,b*1.45],.33,.32,{fo:[[330,5,1],[1000,8,.35]],br:.03})},
  aww:()=>{const b=rnd(190,240);vox([b*1.15,b*1.6,b*1.35,b*.95],.62,.26,{fo:[[720,5,1],[1150,7,.7],[2600,9,.2]],vib:5,vr:5.5,br:.08,a:.06})},
  jodel:()=>[[0,1],[.19,1.5],[.36,2],[.55,1.5],[.72,2.5],[1.0,2],[1.2,1.5],[1.42,2]].forEach(([a,f],i)=>vox([233*f*.97,233*f,233*f],i===7?.7:.2,.26,{fo:f>1.6?[[700,5,1],[1500,7,.5]]:MF,vib:i===7?7:2,at:a,a:.02,br:.03})),
  juhu:()=>{const b=rnd(210,330);vox([b*1.3,b*1.5],.13,.26,{fo:FF,br:.06});vox([b*1.6,b*2.2,b*2,b*1.4],.5,.28,{fo:[[430,5,1],[1000,7,.6],[2600,9,.2]],br:.08,at:.15,vib:6})},
  murmel:()=>{const w=Math.random()<.5,b=w?rnd(190,240):rnd(95,130),n=2+(Math.random()*4|0);for(let i=0;i<n;i++)vox([b*rnd(.95,1.2),b*rnd(.85,1.15)],rnd(.08,.16),.10,{fo:pick([[[500,6,1],[1700,8,.4]],[[700,6,1],[1150,8,.6]],[[330,6,1],[2200,9,.3]]]),at:i*rnd(.12,.17),br:.05})},
  horn:()=>{for(const[f,g]of[[82,1],[103.5,.8],[123,.7],[164.5,.35]])vox([f*.96,f,f,f*.985],2,.20*g,{fo:[[230,1.2,1],[520,2,.6],[1100,3,.2]],a:.09,br:.04})},
  whoosh:()=>{hiss(360,.75,.42,.8,2100,0,.25);hiss(1500,.6,.10,.7,4800,.1,.25);tone(90,190,.6,.14,'sine',0,.2)},
  wieh:()=>{vox([820,1010,900,960,720,760,480],.62,.2,{fo:PF,vib:46,vr:13,br:.1})},
  orca:()=>{vox([560,1350,1240,1500],.55,.10,{type:'sine',fo:[[1100,1,1]],vib:22,vr:7,a:.08});vox([1500,900,1100,480],.7,.10,{type:'sine',fo:[[900,1,1]],at:.5,a:.05});for(let i=0;i<9;i++)hiss(5200,.008,.16,2,4000,1.15+i*.05*(1-i*.05),.001)},
  chomp:()=>{hiss(300,.32,.8,.6,110,0,.004);tone(115,38,.4,.6);vox([95,75,58],.55,.4,{fo:[[260,3,1],[600,5,.5]],rauh:24,br:.4});hiss(2600,.03,.5,1.5,1400,.02,.001)},
  // Berg
  klatsch:()=>{const r=rnd(.85,1.2);hiss(1500*r,.10,.7,.7,330,0,.002);hiss(420*r,.17,.5,1.2,150,.01);tone(185*r,64,.11,.34);for(let i=0;i<3;i++)hiss(rnd(600,1500),.03,.22,3,350,rnd(.07,.22))},
  glocke:()=>[0,.12,.27].forEach((a,i)=>{const f=pick([540,605,655])*(1+i*.02);fm(f,1.51,1.7,.55,.17,a,.5);fm(f*2.68,1.3,1,.22,.05,a);hiss(2500,.015,.12,2,1800,a)}),
  hupe:()=>{for(const f of[311,370])vox([f*.98,f,f],.62,.24,{fo:[[700,1.5,1],[1700,2.5,.7],[3000,4,.3]],type:'square',a:.015})},
  wuff:()=>[0,.25].forEach(a=>{const r=rnd(.92,1.08);vox([210*r,330*r,150*r],.13,.55,{fo:[[520,3,1],[1250,5,.7]],rauh:46,br:.4,at:a,a:.006});hiss(900,.06,.24,1,480,a)}),
  grol:()=>{vox([88,112,96,62],1.15,.62,{fo:[[300,3,1],[720,5,.7],[1500,7,.25]],rauh:23,br:.35,a:.12});hiss(230,1.1,.3,.8,120,0,.2)},
  moewe:()=>{vox([170,250,215,300,190],.75,.34,{fo:[[420,4,1],[900,6,.5]],vib:9,vr:5,a:.08,br:.08})},
  teller:()=>{const r=rnd(.9,1.12);fm(2350*r,1.72,.5,.28,.10);fm(3150*r,1.4,.4,.16,.05,rnd(.02,.05));hiss(6200,.012,.12,2)},
  grind:()=>{},
  baum:()=>{for(let i=0;i<7;i++)hiss(rnd(700,1900),.028,.5,2.5,500,i*.045+rnd(0,.03),.001);tone(150,60,.5,.2,'sawtooth',.1,.1);hiss(1100,.6,.4,.6,260,.55,.18);tone(88,34,.35,.7,'sine',.98);hiss(500,.4,.45,.6,140,.98)},
  alphorn:()=>[[0,1,.5],[.55,1.5,.45],[1,2,.5],[1.5,2.5,.55],[2.05,3,.8],[2.9,2.5,.4],[3.3,2,.45],[3.8,3,.75],[4.6,2,1.4]].forEach(([a,f,d])=>vox([116.5*f*.975,116.5*f,116.5*f],d,.42,{fo:[[240,1.6,1],[480,2.5,.8],[900,4,.3]],at:a,a:.07,vib:1.4*f,vr:4.6,br:.02})),
  ski:()=>{}
});
ohr=()=>[cam.position.x,cam.position.z,-cos(camYaw),sin(camYaw)];
// ── Durchgehende Klänge: laufen immer, nur Lautstärke und Farbe ändern sich ──
const klang={};
function loopK(n,src,type,f,q=.7,pan=0){const g=AC.createGain(),b=AC.createBiquadFilter();g.gain.value=0;b.type=type;b.frequency.value=f;b.Q.value=q;const os=[];if(src==='n'){const s=AC.createBufferSource();s.buffer=noiseB;s.loop=true;s.connect(b);s.start(0,Math.random()*2)}else for(const[t,m,v]of src){const o=AC.createOscillator(),w=AC.createGain();o.type=t;w.gain.value=v;o.frequency.value=60*m;o.connect(w);w.connect(b);o.start();os.push([o,m])}
  b.connect(g);let p=null;if(AC.createStereoPanner){p=AC.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(busA)}else g.connect(busA);klang[n]={g,b,os,p,v:0}}
function setK(n,v,f,hz,pan){const k=klang[n],t=AC.currentTime;if(v<.0008)v=0;if(!v&&!k.v)return;k.v=v;k.g.gain.setTargetAtTime(v,t,.09);if(f)k.b.frequency.setTargetAtTime(f,t,.09);if(hz)for(const[o,m]of k.os)o.frequency.setTargetAtTime(hz*m,t,.08);if(pan!==undefined&&k.p)k.p.pan.setTargetAtTime(pan,t,.1)}
const ortK=(x,z,R)=>{const[ex,ez,rx,rz]=ohr(),dx=x-ex,dz=z-ez,d=hypot(dx,dz);return[d>R?0:(1-d/R)/(1+(d/14)**1.4),clamp((dx*rx+dz*rz)/(d+4),-1,1)*.75]};
let klT=0,schrX=0,schrZ=0,schr=0,gsT=0,wzT=0,wzI=0,jhT=0;
const WZ=[0,4,7, 9,7,4, 5,9,12, 11,7,2, 0,4,7, 12,11,9, 7,5,2, 0,-1,-1],WB=[[0,4,7],[5,9,12],[5,9,12],[7,11,14],[0,4,7],[5,9,12],[7,11,14],[0,4,7]];
function klangTick(dt){
  if(!AC||!noiseB||!busA)return;if(!klang.wind){loopK('wind','n','bandpass',420,.9,-.15);loopK('boe','n','bandpass',900,2.2,.25);loopK('meer','n','lowpass',420,.5);loopK('tief','n','lowpass',150,.6);loopK('gleit','n','bandpass',1200,.55);loopK('kant','n','bandpass',4200,.8);loopK('schiene','n','bandpass',3300,7);loopK('motor',[['sawtooth',1,.5],['sawtooth',1.007,.5],['square',.5,.35]],'lowpass',340,1.5);loopK('kette','n','bandpass',900,1.2);loopK('schiff',[['sawtooth',1,.5],['triangle',.5,.8]],'lowpass',160,1);loopK('heli',[['sawtooth',1,.7],['square',.5,.4],['triangle',6.1,.12]],'lowpass',420,1.2);loopK('heliw','n','bandpass',900,.6);loopK('seil',[['triangle',1,.6],['sine',2.01,.35],['sine',3.02,.12]],'lowpass',900);loopK('lawine','n','lowpass',150,.8);loopK('lawine2','n','bandpass',800,.5);loopK('kanone','n','highpass',2200,.5);loopK('drohne',[['sawtooth',1,.35],['sawtooth',1.016,.35],['sawtooth',.99,.3]],'bandpass',900,.8)}
  klT-=dt;const t=now,b=inG(P.x,P.z),wet=cam.position.y<WL(cam.position.x,cam.position.y,cam.position.z)-.1,off=play?1:.6;
  // Schritte
  if(play&&P.mode===0&&P.sp>.6){schr+=hypot(P.x-schrX,P.z-schrZ);if(schr>.62*scl()+P.sp*.055){schr=0;const h=b?HBg(P.x,P.z):H(P.x,P.z);SFX[P.y-h>.05?'tapp':'knirsch']()}}schrX=P.x;schrZ=P.z;
  if(klT>0)return;klT=.05;
  lpM.frequency.setTargetAtTime(wet?620:19000,AC.currentTime,.07);const drin=b&&inRe(P.x,P.z)&&P.x>BGX+RA-1;revS.gain.setTargetAtTime(wet?.4:drin?.12:b?.26:.14,AC.currentTime,.2);
  const v=play?hypot(P.vx,P.vz,P.mode===4||P.mode===3?P.vy:0):0,ho=clamp(P.y/100,0,1),bo=.5+.5*sin(t*.23)*sin(t*.61+1),lu=P.mode===4||P.mode===5?1:P.mode===19||P.mode===21?.8:.25;
  setK('wind',wet?0:2.2*(drin?.25:1)*off*(.018+ho*.075*(.5+bo*.7)+min(.16,v*v*.00023)*lu),300+ho*220+bo*140+v*17);setK('boe',wet||drin?0:2*off*(ho*.03*bo**3+(P.mode===4?min(.05,v*.0025):0)),760+500*bo+v*14);
  const nah=wet||inU(P.x,P.y,P.z)||inS(P.x,P.y,P.z)||inV(P.x,P.y,P.z)?0:b?clamp(1-P.y/16,0,1):clamp(1.1-P.y/30,.15,1);setK('meer',2*nah*off*(.055+.035*sin(t*.72)+.018*sin(t*.31+2)),360+190*(.5+.5*sin(t*.72)));setK('tief',wet?.4+min(.3,v*.03):0,130+v*14);
  const bd=P.mode===19||P.mode===21?P.rl?0:1:P.mode===1||P.mode===5||P.mode===2?.8:0;setK('gleit',bd*min(.2,v*.0085),(P.mode===1||P.mode===5?700:950)+v*52);setK('kant',bd&&P.kd?min(.15,abs(P.trn||0)*v*.0085+(I.dive&&v>3?.09:0)):0,3300+v*50);setK('schiene',P.rl?.3:0,2600+P.sp*70);
  let o=null,ok=[0,0];if(b||P.x>120)for(const q of PB){if(!q.own&&!q.pat)continue;const k=ortK(q.x,q.z,95);if(k[0]>ok[0]){ok=k;o=q}}const mv=o?abs(o.v):0;setK('motor',o?ok[0]*(.17+mv*.012):0,240+mv*42,44+mv*5.2+sin(t*9)*.6,ok[1]);setK('kette',o?ok[0]*min(.1,mv*.014):0,700+mv*40+250*abs(sin(t*mv*1.6)),0,ok[1]);
  const s=ortK(SH.x,SH.z,95);setK('schiff',s[0]*(.13+min(.1,abs(SH.v)*.012)),120+abs(SH.v)*12,45+abs(SH.v)*1.7,s[1]);
  const hk=ortK(HL.x,HL.z,150),hp=HL.sp;setK('heli',hp>.03?hk[0]*(P.mode===26||P.mode===27?.55:1)*.34*hp:0,260+hp*260,9+hp*17+HL.vy*.25,hk[1]);setK('heliw',hk[0]*.12*hp*hp,700+400*hp+60*sin(t*23),0,hk[1]);
  let g=0,gp=0;if(b){for(const[a,c]of STN_){const k=ortK(BGX+a,BGZ+c,34);if(k[0]*.12>g){g=k[0]*.12;gp=k[1]}}if(P.mode===18){const c=gCab(P.gc);g=c.dk>=0?.08:.055;gp=0}}setK('seil',g,700,P.mode===18&&gCab(P.gc).dk<0?98:73,gp);
  const lt=lawR();if(lt>=0&&lt<LAD+3.5){const f=laF(min(lt,LAD)),k=ortK(BGX+f,BGZ+LAWB,230),e=lt>LAD?max(0,1-(lt-LAD)/3.5):min(1,lt);setK('lawine',e*min(1,k[0]*3+.16)*1.5,130+60*sin(t*5),0,k[1]);setK('lawine2',e*min(1,k[0]*2)*.5,700+250*sin(t*7),0,k[1])}else{setK('lawine',0);setK('lawine2',0)}
  let kn=[0,0];if(b)for(const k of KAN)if(k.on){const q=ortK(k.x,k.z,42);if(q[0]>kn[0])kn=q}setK('kanone',kn[0]*.09,2300,0,kn[1]);
  const d=P.dr;setK('drohne',play&&P.mode===10&&d?.06:0,900,d?190+hypot(d.vx,d.vz)*8+d.vy*7:200);
  if(!b||!play)return;
  // Beiz: Stimmen, Geschirr, Ländler
  const rx=BGX+RA+3,rz=BGZ+RB,rd=hypot(P.x-rx,P.z-rz);if(rd<42){if(t>gsT){gsT=t+rnd(.18,.7);const[x,z]=rw(rnd(-8,8),rnd(-7,7));sfxAt(Math.random()<.8?'murmel':'teller',x,z,44,schl>t?1.5:.9);if(schl>t&&Math.random()<.35)sfxAt(pick(['hm','aww','juhu']),x,z,50)}
    if(t>wzT){wzT=max(t,wzT+.31);if(t-wzT>.5)wzT=t+.31;const i=wzI++%24,c=WB[i/3|0],k=sfxK=>{const[x,z]=rw(6,-7);LAN=sfxK;sfxAt('land',x,z,48,.8)};k([i%3?c.map(n=>n-12):[c[0]-24],WZ[i],i%3===0,(wzI/24|0)%2])}}else wzT=t;
  if(t>jhT){jhT=t+rnd(5,12);const l=SKF.filter(q=>q.hu&&q.o.visible&&leer_(q)&&hypot(q.ox-P.x,q.oz-P.z)<45);if(l.length){const q=pick(l);sfxAt('juhu',q.ox,q.oz,60)}}
}
let LAN=[[],0,0,0];SFX.land=()=>{const[c,m,b,u]=LAN,f=n=>261.6*2**(n/12);for(const n of c)vox([f(n),f(n)],b?.28:.14,b?.16:.05,{fo:[[f(n)*2,1.2,1],[1400,2,.35]],type:b?'triangle':'sawtooth',a:.02});if(m>=0)vox([f(m+(u?12:0)),f(m+(u?12:0))],.29,.055,{fo:[[900,1.2,1],[2100,2,.5]],vib:3,vr:6.5,a:.025})};
// Lautstärken abgleichen: Klapsen vorn, Rückmeldungen dahinter
for(const[n,q]of Object.entries({slap:2.1,squawk:1.7,oerk:1.35,jump:1.7,swing:1.8,knirsch:3.4,tapp:1.8,brr:1.6,stone:1.5,splash:1.5,klatsch:2,teller:1.5,hm:1.9,aww:1.3,zapp:1.3,crash:1.6,pop:1.6,up:.62,tick:1.3,murmel:1.5,fish:1.2,call:1.3,schnee:1.4,dumpf:1.6,chomp:1.6})){const f=SFX[n];SFX[n]=()=>{if(!AC)return;const g=AC.createGain(),o=strip;g.gain.value=q;g.connect(o||busS);if(!o)g.connect(revS);strip=g;try{f()}finally{strip=o}}}
