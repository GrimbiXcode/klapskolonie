// ═════════ Chilbi: alle 75 Sekunden ein Ereignis nach gemeinsamer Uhr, dazu «Klaps den Lukas» ═════════
const FETA=75,FEDA=46,FENA=['Säulirennen','Ballonjagd','Das Riesenrad dreht durch','Die goldene Wurst','Feuerwerk'],FEHI=['Stell dich zu einem Säuli und wette, bevor sie losrennen!','Klaps die Ballone! Der goldene zählt dreifach.','Steig ein! Oder schau lieber zu.','Sie rennt über den Platz. Klaps sie!','Der beste Platz ist oben im Riesenrad.'];
const fest_=()=>{const t=ck(),n=floor(t/FETA),u=t-n*FETA;return{n,u,k:n%5,an:u<FEDA}};
// Fünf Extrarunden, sanft an- und auslaufend. Am Ende steht das Rad wieder dort, wo es ohne Schub stünde
function feRad(){const E=fest_();return E.k===2&&E.u<40?TAU*5*sst(0,40,E.u):0}
const FES={n:-1,k:-1,pop:new Set(),z:0,wette:-1,wn:-1,zi:-1,wurst:-1,lt:-9,lk:0,ld:0,tx:'',rn:-1,cd:-1,rt:0},amFest=()=>P.z>655&&P.z<806&&P.x<-72&&P.x>-184;
Object.assign(SFX,{
 ding:()=>{for(const[f,v]of[[1320,.3],[2640,.14],[3960,.07]])tone(f,f*.997,1.5,v,'sine',0,.002)},
 fanf:()=>{[[523,0],[659,.13],[784,.26],[1047,.4]].forEach(([f,a])=>tone(f,f,.24,.14,'sawtooth',a,.01))},
 quiek:()=>{const r=rnd(.85,1.2);vox([900*r,1500*r,1150*r],.26,.25,{fo:[[1500,3,1]],type:'sawtooth',rauh:.4})},
 knall:()=>{tone(95,38,.5,.4,'sine',0,.003);hiss(900,.9,.35,.6,240);hiss(5200,.8,.08,2,3000,.25)}});
// ── Anzeigetafel mit Countdown ──
const FTA=[-112,737],FTX=(()=>{const m=textP(' ',7.4,3,'#1b1440','#fff');m.material.emissive=new T.Color(1,1,1);m.material.emissiveMap=m.userData.tx;m.material.emissiveIntensity=.55;m.position.set(FTA[0],LY+4.1,FTA[1]-.2);m.rotation.y=PI;LAG.add(m);const r=m.clone();r.position.z=FTA[1]+.2;r.rotation.y=0;LAG.add(r);return m.userData})();
bau(()=>{kFrame(FTA[0],LY,FTA[1],0);for(const s of[-1,1])kBox(s*3.3,0,0,.3,5.8,.3,'#7a4fd0',2);kBox(0,2.45,0,7.8,3.3,.3,'#ffc22e',0);if(kS)for(let i=0;i<20;i++)for(const s of[-1,1])kP('sph 6 5',M4(-3.8+i*.4,s>0?5.85:2.4,0,0,0,0,.12),BULB[i%5])},HFM,LAG);
function tafel_t(E){const s=ceil__t(E.an?FEDA-E.u:FETA-E.u),f=E.an?FENA[E.k]:FENA[(E.k+1)%5],a=E.an?'JETZT':'GLEICH',t=a+f+s;if(t===FES.tx)return;FES.tx=t;const{k,x,tx}=FTX,w=k.width,h=k.height;x.fillStyle=E.an?'#8a1f4a':'#1b1440';x.fillRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';const z=(q,y,g,c)=>{x.fillStyle=c;x.font=g+'px "Lilita One",sans-serif';x.fillText(q,w/2,y,w-30)};z(a,h*.17,34,'#ffc22e');z(f,h*.45,52,'#fff');z('0:'+String(s).padStart(2,'0'),h*.79,66,E.an?'#fff':'#7dff9a');tx.needsUpdate=true}
const ceil__t=v=>max(0,Math.ceil(v));
// ── Säulirennen ──
const SAX=[-122,-84],SAZ=i=>700.5+i*1.7,SAF=['#e8364f','#ffc22e','#4ac8e8','#5aa84a'],SAN=['Rosalie','Speckli','Gerda','Turbo-Toni'];
const SAG_t=c=>merge([[sph(18,14),'#ffa9b8',M4(0,.5,0,0,0,0,.36,.34,.56)],[sph(14,10),'#ffa9b8',M4(0,.62,.55,0,0,0,.26,.26,.26)],[cyl(.11,.12,.12,12),'#ff7f98',M4(0,.58,.82,PI/2)],...[-1,1].flatMap(s=>[[sph(6,5),'#8a2f4a',M4(s*.045,.58,.885,0,0,0,.022)],[sph(8,6),'#14101c',M4(s*.12,.7,.75,0,0,0,.04)],[new T.ConeGeometry(.1,.2,6),'#ff7f98',M4(s*.17,.88,.5,.4,0,-s*.4)],...[-.3,.3].map(z=>[cyl(.075,.065,.3,8),'#ff8fa5',M4(s*.19,.15,z)])]),[new T.TorusGeometry(.35,.06,8,22),c,M4(0,.5,.05)],[new T.TorusGeometry(.07,.022,6,12),'#ff7f98',M4(0,.62,-.58)]]);
const SAU=SAF.map((c,i)=>{const o=mesh(SAG_t(c),HFM);LAF.add(o);return{i,o,x:SAX[0],y:LY,z:SAZ(i),sc:.6,sq:0}});
bau(()=>{kFrame(0,LY,0,0);for(let i=0;i<5;i++)kBox((SAX[0]+SAX[1])/2,.0,SAZ(i)-.85,SAX[1]-SAX[0],.09,.08,'#fff6ea',0);for(let j=0;j<8;j++)kBox(SAX[1]+.3,.02,SAZ(0)-.7+j*.87,.5,.08,.87,j%2?'#fff':'#22222a',0);for(const x of[SAX[0]-1.1,SAX[1]+.3])for(const z of[SAZ(0)-1.6,SAZ(3)+1.6])kBox(x,0,z,.16,3.4,.16,'#e8364f',2)},HFM,LAG);
for(const[x,t,w]of[[SAX[0]-1.1,'SÄULIRENNEN',PI/2],[SAX[1]+.3,'ZIEL',-PI/2]])for(const s of[0,PI]){const m=textP(t,8.2,1,'#e8364f','#fff',.7);m.position.set(x+(s?-.02:.02)*(w>0?1:-1),LY+3.1,(SAZ(0)+SAZ(3))/2);m.rotation.y=w+s;LAG.add(m)}
const saT=(n,i)=>17+wRnd(n*4.7+i*2.31)*6,sauS=(n,i,u)=>{const f=clamp((u-14)/saT(n,i),0,1);return f+.055*sin(f*PI*3+wRnd(n+i*9)*6)*sin(f*PI)},saSieg=n=>[0,1,2,3].reduce((a,i)=>saT(n,i)<saT(n,a)?i:a,0);
function sauTick(E,dt){const an=E.k===0&&E.an;for(const q of SAU){q.o.visible=an;if(!an)continue;const f=sauS(E.n,q.i,E.u),v=E.u>14&&E.u<14+saT(E.n,q.i);q.x=lerp(...SAX,f);const h=v?abs(sin(now*15+q.i)):0;q.o.position.set(q.x,LY+.05+h*.28,q.z);q.o.rotation.set(v?sin(now*15+q.i+1)*.18:0,PI/2+(v?0:sin(now*1.4+q.i)*.25),0);if(v&&Math.random()<dt*5)puff(q.x-.5,LY+.1,q.z,1,1,1.2);if(v&&now>q.sq){q.sq=now+.8+Math.random()*2;sfxAt('quiek',q.x,q.z,60)}}
 if(!an)return;const s=saSieg(E.n),end=14+saT(E.n,s);if(E.u>10.8&&E.u<14&&FES.cd!==ceil__t(14-E.u)){FES.cd=ceil__t(14-E.u);if(amFest()){SFX.piep();toast(String(FES.cd),1)}}if(E.u>14&&FES.rn!==E.n&&E.u<17){FES.rn=E.n;sfxAt('pfiff',SAX[0],703,120)}
 if(E.u>end&&FES.zi!==E.n){FES.zi=E.n;if(E.u<end+4){confetti(SAX[1],LY+3,SAZ(s),50);if(amFest()){SFX.fanf();toast(SAN[s]+' gewinnt!',1);if(FES.wn===E.n){if(FES.wette===s){toast('Richtig gewettet!',1);gain(60);inc('fsau');hearts(P.x,P.y+1.6,P.z,8)}else toast(SAN[FES.wette]+' ist noch unterwegs. Seelisch.')}}}}}
// ── Ballonjagd ──
const BLG_t=['#e8364f','#4ac8e8','#5aa84a','#ff7fd0','#ffd84a'].map((c,i)=>{const k=i===4?hdr(1.8,1.25,.25):c;return merge([[sph(18,14),k,M4(0,0,0,0,0,0,.48,.58,.48)],[new T.ConeGeometry(.09,.13,8),k,M4(0,-.62,0)],[cyl(.008,.008,1.1,4),'#fff',M4(0,-1.2,0)]])});
const BLO=Array.from({length:18},(_,i)=>{const o=mesh(BLG_t[i?i%4:4],SHINY);LAF.add(o);return{i,o,x:0,y:0,z:0}});
function balTick(E){const an=E.k===1&&E.an;for(const b of BLO){const da=an&&!FES.pop.has(b.i)&&E.u>b.i*.5;b.o.visible=da;if(!da)continue;const r=j=>wRnd(E.n*3.1+b.i*7.7+j),a=E.u-b.i*.5;b.x=lerp(-118,-80,r(1))+sin(a*.5+b.i)*2.2;b.z=lerp(690,738,r(2))+cos(a*.43+b.i)*2.2;b.y=LY+min(a*.8,1.5+r(3)*1.7)+sin(a*1.6+b.i)*.35;b.o.position.set(b.x,b.y+.4,b.z);b.o.rotation.set(sin(a*1.3)*.12,0,cos(a*1.1)*.12);if(play&&P.mode===4&&hypot(b.x-P.x,b.z-P.z)<1.1&&abs(b.y-P.y-.5)<1.2)balPop(b,E)}}
function balPop(b,E){if(FES.pop.has(b.i))return;act('fba',E.n%9973,b.i);FES.z++;gain(b.i?7:21);inc('fball');if(!b.i)toast('Der goldene Ballon!',1);if(FES.pop.size>=BLO.length)toast('Alle geplatzt! Der Ballonverkäufer weint.',1);else if(FES.z%4===0)toast(FES.z+' Ballone')}
// ── Die goldene Wurst ──
const WUG_t=merge([[LIMB([[-.62,.12,0],[-.3,0,0],[.3,0,0],[.62,.12,0]],[.17,.21,.21,.17],14),hdr(1.5,.95,.2),M4(0,.78,0,0,PI/2)],...[-1,1].flatMap(s=>[[sph(10,8),'#fff',M4(s*.1,.98,.5,0,0,0,.085)],[sph(8,6),'#14101c',M4(s*.105,.99,.57,0,0,0,.045)],[cyl(.035,.035,.5,6),'#8a4a20',M4(s*.12,.32,0)],[RBX(.13,.08,.24),'#e8364f',M4(s*.12,.06,.05)]])]);
const WUR_t=(()=>{const o=mesh(WUG_t,HFM);LAF.add(o);return{o,x:0,y:LY,z:0,sc:.65,t:0}})();
const wuP=(n,u)=>[-104+21*sin(u*.37+n)+3*sin(u*1.3),709+17*sin(u*.51+n*2)+2.5*cos(u*1.7)];
function wuTick(E){const an=E.k===3&&E.an&&FES.wurst!==E.n;WUR_t.o.visible=an;if(!an)return;const[x,z]=wuP(E.n%97,E.u),[a,b]=wuP(E.n%97,E.u+.1);WUR_t.x=x;WUR_t.z=z;WUR_t.o.position.set(x,LY+.05+abs(sin(now*13))*.3,z);WUR_t.o.rotation.set(0,atan2(a-x,b-z),sin(now*13)*.16);if(Math.random()<.2)puff(x,LY+.6,z,1,.6,1,0,.6);if(now>WUR_t.t){WUR_t.t=now+4;sag_(WUR_t,pick(['Mich kriegst du nie!','Ich hab kein Ende! Doch, zwei!','Wurst ist, wer mich fängt!','Senf ist für Verlierer!']),2)}}
// ── Feuerwerk: acht Raketen, je 80 Funken ──
const FWN=8,FWK=80,FWP=(()=>{const g=new T.BufferGeometry(),n=FWN*FWK;g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3),3));const k=document.createElement('canvas');k.width=k.height=32;const x=k.getContext('2d'),r=x.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'#fff');r.addColorStop(.35,'rgba(255,255,255,.75)');r.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=r;x.fillRect(0,0,32,32);const p=new T.Points(g,new T.PointsMaterial({size:1.5,map:new T.CanvasTexture(k),vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));p.frustumCulled=false;p.visible=false;LAF.add(p);
 const d=[];for(let i=0;i<FWK;i++){const y=1-2*(i+.5)/FWK,q=sqrt(1-y*y),a=i*2.39996;d.push([cos(a)*q,y,sin(a)*q])}return{p,d,s:Array(FWN).fill(-1),f:[[3,.5,.4],[.6,2.2,3],[3,2,.4],[2.6,.6,2.4],[.6,3,.9]]}})();
function fwTick(E){const an=E.k===4&&E.an;FWP.p.visible=an;if(!an)return;const A=FWP.p.geometry.attributes,p=A.position.array,c=A.color.array;
 for(let j=0;j<FWN;j++){const T_=4.6,v=E.u-j*.57,m=floor(v/T_),a=v-m*T_,s=E.n*13.7+m*5.3+j*1.9,x=RRD[0]+4+(wRnd(s)-.5)*78,z=702+(wRnd(s+1)-.5)*50,y=LY+37+wRnd(s+2)*17,F=FWP.f[floor(wRnd(s+3)*5)],G=FWP.f[floor(wRnd(s+4)*5)],R=9+wRnd(s+5)*6,b=a-1,ring=wRnd(s+6)<.25,aus=v<0||E.u-a+T_>FEDA+1;
  if(!aus&&b>0&&FWP.s[j]!==m&&play){FWP.s[j]=m;if(b<.5){sfxAt('knall',x,z,230,1.4)}}
  for(let i=0;i<FWK;i++){const o=(j*FWK+i)*3,d=FWP.d[i];let k;if(aus){p[o+1]=-900;c[o]=c[o+1]=c[o+2]=0;continue}
   if(b<0){k=.8*(i<14?1:0);p[o]=x;p[o+1]=lerp(LY,y,1-(1-a)*(1-a))-i*.35;p[o+2]=z;c[o]=2*k;c[o+1]=1.3*k;c[o+2]=.5*k;continue}
   const q=R*(1-exp(-b*2.1)),e=(1-sst(1,3.4,b))*(b>1.6?.6+.4*sin(now*31+i*3):1),K=i%3?F:G;p[o]=x+d[0]*q;p[o+1]=y+d[1]*q*(ring?.12:1)-b*b*1.1;p[o+2]=z+d[2]*q;c[o]=K[0]*e;c[o+1]=K[1]*e;c[o+2]=K[2]*e}}
 A.position.needsUpdate=A.color.needsUpdate=true;
 if(play&&P.mode===37){if(now>(FES.gt||0)){FES.gt=now+3;gain(6);if(FES.fw!==E.n){FES.fw=E.n;inc('fwerk');toast('Bester Platz der Stadt!',1)}}}}
// ── Klaps den Lukas ──
const LUK_t=[-99,739.5],LUH=6.6;
bau(()=>{kFrame(LUK_t[0],LY,LUK_t[1],0);kBox(0,0,0,2.2,.35,1.6,'#7a4fd0',2);kBox(0,.35,.3,.9,LUH+1.2,.22,'#fff6ea',2);if(kS)for(let i=0;i<11;i++)kBox(0,.9+i*LUH/11,.17,.86-(i%2)*.3,.1,.04,i<4?'#5aa84a':i<8?'#ffc22e':'#e8364f',0);kP('sph 18 12',M4(0,LUH+1.9,.3,0,0,0,.55,.5,.55),hdr(1.7,1.2,.3));kCyl(0,.35,-.42,.42,.2,'#e8364f',18,.9,0);for(const s of[-1,1])kP('sph 8 6',M4(s*.62,LUH+1.5,.2,0,0,0,.16),BULB[s>0?0:2])},HFM,LAG);
{const m=textP('KLAPS DEN LUKAS',4.4,.75,'#e8364f','#ffd23d',.68);m.position.set(LUK_t[0],LY+LUH+2.9,LUK_t[1]+.1);m.rotation.y=PI;LAG.add(m)}
const LUP=mesh(merge([[RBX(1.1,.22,.16),'#22222a'],[RBX(.9,.12,.18),hdr(.4,2.4,3)]]),HFM),LUZ=mesh(merge([[new T.ConeGeometry(.2,.42,4),hdr(3,1.8,.3),M4(-.78,0,0,0,0,-PI/2)],[new T.ConeGeometry(.2,.42,4),hdr(3,1.8,.3),M4(.78,0,0,0,0,PI/2)]]),HFM);LAF.add(LUP,LUZ);
const luK=()=>{const a=(now*.95)%2;return(a<1?a:2-a)**1.6},luNah=()=>play&&P.mode<2&&hypot(P.x-LUK_t[0],P.z-LUK_t[1]+1.1)<3&&abs(P.y-LY)<1.5;
function lukTick(){const u=now-FES.lt,h=u<.45?FES.lk*(1-(1-u/.45)**2):u<.9?FES.lk:max(0,FES.lk-(u-.9)**2*1.5);LUP.position.set(LUK_t[0],LY+.85+h*LUH,LUK_t[1]+.1);const n=luNah();LUZ.visible=n&&u>1.6;if(LUZ.visible)LUZ.position.set(LUK_t[0],LY+.85+luK()*LUH,LUK_t[1]+.08);
 if(n&&!FES.lh){FES.lh=1;toast('Klaps, wenn die Pfeile oben sind!')}else if(!n&&hypot(P.x-LUK_t[0],P.z-LUK_t[1])>9)FES.lh=0;
 if(u>.42&&!FES.ld){FES.ld=1;if(FES.lk>.93){sfxAt('ding',...LUK_t,110,1.5);confetti(LUK_t[0],LY+LUH+2.5,LUK_t[1]-.5,60)}else sfxAt('dumpf',...LUK_t,40)}}
function feSlap(hit){const E=fest_();
 if(hit(LUK_t[0],LUK_t[1]-.6,2.8,LY)){if(now-FES.lt<1.6)return true;const k=luK();SFX.slap();shake=max(shake,.2);act('flu',r2(k));const s=k>.93?6:floor(k*6);setTimeout(()=>{toast(['Flaumfeder','Fischstäbchen','Watschler','Halbstarke Flosse','Robbenschreck','Fast! Ganz knapp!','KLAPSMEISTER!'][s],s>5);gain([1,2,3,5,8,12,45][s]);if(s>5)inc('fluk')},450);return true}
 if(E.k===1&&E.an)for(const b of BLO)if(b.o.visible&&hit(b.x,b.z,2.5,b.y-.6,2.9)){SFX.slap();balPop(b,E);return true}
 if(E.k===3&&WUR_t.o.visible&&hit(WUR_t.x,WUR_t.z,2.8,LY)){SFX.slap();act('fwu',E.n%9973);inc('fwurst');gain(50);toast('Wurst gefangen!',1);S.en=magen();return true}
 if(E.k===0&&E.an)for(const q of SAU)if(hit(q.x,q.z,2,LY)){SFX.slap();SFX.quiek();sag_(q,pick(['Quiek!','Ich trainiere!','Nicht vor dem Rennen!']),2.2);return true}
 return false}
{const alt=trotCtx;trotCtx=d=>{const E=fest_();if(E.k===0&&E.an&&E.u<13.5&&FES.wn!==E.n&&abs(P.x-SAX[0])<4){let b=null,m=2.4;for(const q of SAU){const e=d(q.x,q.z);if(e<m){m=e;b=q}}if(b)return{t:'wette',k:b.i,l:'Auf '+SAN[b.i]+' wetten',f:()=>{FES.wn=E.n;FES.wette=b.i;SFX.pling();hearts(b.x,LY+1.4,b.z,5);toast('Hopp '+SAN[b.i]+'!',1)}}}return alt(d)}}
function feEv(e,by){const[k,a,b]=e;if(k!=='fba'&&k!=='fwu'&&k!=='flu')return false;const E=fest_(),jetzt=E.n%9973===num(a,-1,9973,-1);
 if(k==='fba'){const o=BLO[num(b,0,BLO.length-1)|0];if(jetzt&&o&&!FES.pop.has(o.i)){FES.pop.add(o.i);sfxAt('plopp',o.x,o.z,60,1.5);confetti(o.x,o.y+.4,o.z,14,3)}}
 else if(k==='fwu'){if(jetzt&&FES.wurst!==E.n){FES.wurst=E.n;confetti(WUR_t.x,LY+1.5,WUR_t.z,60);sfxAt('fanf',WUR_t.x,WUR_t.z,90);if(by!==NET.me&&amFest())toast((remotes.get(by)?.name||'Jemand')+' hat die Wurst!',1)}}
 else{FES.lt=now;FES.lk=num(a,0,1);FES.ld=0}
 return true}
// Publikum rund um die Bahn: schaut zu und jubelt, solange etwas läuft
for(const[x,z,w]of[[-114,697.4,0],[-108,697.2,0],[-103,697.5,0],[-96,697.3,0],[-90,697.5,0],[-111,709.4,PI],[-100,709.3,PI],[-93,709.5,PI],[-107,734,PI],[-117,734,PI]]){const o=neuL(LEU_S.length%4===1?'k':'w',x,z,HS(x,z)+.05,w,{a:'markt'});o.eig=o=>{const E=fest_();if(!E.an||o.jg||hypot(o.x-o.hx,o.z-o.hz)>.3)return null;o.y=o.hy_;const f=E.k===4||E.k===2;if(f)o.yaw+=adiff(atan2(RRD[0]-o.x,RRD[1]-o.z),o.yaw)*.05;else o.yaw+=adiff(o.w0,o.yaw)*.05;const h=(sin(now*8+o.i*2)*.5+.5)*(sin(now*.8+o.i)>-.2?1:0);return h>.02?{up:1,hop:h*.3}:{lach:1}}}
function feTick(dt){const E=fest_(),da=play&&amFest();if(FES.n!==E.n){FES.n=E.n;FES.pop.clear();FES.z=0;FES.ks=0;FWP.s.fill(-1)}
 if(!FES.ks&&E.an&&E.u<6&&play&&P.z>495&&P.z<ALZ){FES.ks=1;if(da){SFX.fanf();toast(FENA[E.k]+'!',1);setTimeout(()=>toast(FEHI[E.k]),900)}else toast('Auf dem Chilbiplatz: '+FENA[E.k])}
 if(da&&!E.an&&FETA-E.u<10&&FES.vor!==E.n){FES.vor=E.n;toast('Gleich: '+FENA[(E.k+1)%5]);SFX.trommel?.()}
 if(hypot(cam.position.x-FTA[0],cam.position.z-FTA[1])<130)tafel_t(E);sauTick(E,dt);balTick(E);wuTick(E);fwTick(E);lukTick();
 if(play&&P.mode===37&&E.k===2&&E.u<40){FES.rt+=dt;shake=max(shake,.12*sst(6,20,E.u));if(E.u>4&&now>(FES.rs||0)){FES.rs=now+3.5;SFX.juhu()}if(FES.rt>22&&FES.rg!==E.n){FES.rg=E.n;inc('frad');gain(45);toast('Durchgehalten! Mageninhalt: ungewiss.',1)}}else FES.rt=0}
