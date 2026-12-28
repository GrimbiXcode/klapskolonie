// ═════════ Ereignisse für mehrere: Eierwache, Badetuchkrieg, Gemeindeversammlung, Reise nach Jerusalem ═════════
// Beginn und Runden folgen der gemeinsamen Uhr. Was dabei entschieden wird, rechnet NET.host und schickt es im Feld zs mit, darum sehen es auch Spätere.
const ZEN=['Eierwache','Badetuchkrieg','Gemeindeversammlung','Reise nach Jerusalem'],ZET=[[300,100,20],[280,75,110],[330,140,60],[300,118,205]]; // Takt, Dauer, Versatz
const zeU=i=>{const[T_,d,v]=ZET[i],t=ck()+v,n=floor(t/T_),u=t-n*T_;return{n:n%9973,u,an:u<d}};
const ZE=[{n:-1,p:0,f:0},{n:-1,L:Array(16).fill(-1),m:{},z:[-1,-1],e:0},{n:-1,ja:0,ne:0,w:{},s:0},{n:-1,r:-1,l:[],s:[],e:''}],ZEA=Array(15).fill(-1),ZEQ=[]; // Ab Ereignis 4 steht alles in ZEQ: {neu,tick,pack,lies,hit,ev}, siehe anlass2.js
const zeOrt=[()=>P.x*P.x+P.z*P.z<8100&&P.y>-2,()=>strand(),()=>inL(P.x,P.z)&&P.z<ALZ&&P.y>LY-3,()=>amFest()];
const zeNah=(x,z,R)=>{const l=[];if(play&&!zsDrin()&&hypot(P.x-x,P.z-z)<R)l.push(NET.me);for(const r of remotes.values())if(!r.weg&&(!r.zs||r.zs.g<0)&&hypot(r.x-x,r.z-z)<R)l.push(r.id);return l.sort()};

// ── Eierwache: Ein Riesenei muss ins Nest. Zu zweit rollt es besser ──
const ZEZ=[-34,-4],zeStart=n=>{const a=[1.35,2.45,3.05][n%3],r=coast(a)-9;return[cos(a)*r,sin(a)*r]},zeWeg=n=>{const s=zeStart(n);return hypot(s[0]-ZEZ[0],s[1]-ZEZ[1])},zeEi=(n,p)=>{const s=zeStart(n),k=clamp(p/zeWeg(n),0,1);return[lerp(s[0],ZEZ[0],k),lerp(s[1],ZEZ[1],k)]};
{const R=rng(77),L=[];for(let i=0;i<64;i++){const a=R()*TAU,r=2.5+R()*.55;L.push([RBX(.16,.14,1.5+R()*.7),['#8a5a30','#a87444','#6b4526','#c79a5c'][i%4],M4(cos(a)*r,.12+R()*.6,sin(a)*r,(R()-.5)*.4,-a+(R()-.5)*.7,0)])}
 for(let i=0;i<10;i++)L.push([sph(8,6),'#8d96b0',M4(cos(i*.63)*3.15,.1,sin(i*.63)*3.15,0,i,0,.34,.24,.3)]);const o=mesh(merge(L),FAB);o.position.set(ZEZ[0],H(...ZEZ),ZEZ[1]);ZGR[0].add(o)}
const ZEE=(()=>{const o=mesh(EGGG,SHINY);o.scale.setScalar(1.35);o.visible=false;scene.add(o);const u=mesh(merge([[new T.SphereGeometry(1,24,8,0,TAU,PI/2,PI/2).scale(.8,1,.8),'#fff6e4']]),SHINY);u.material=u.material.clone();u.material.side=T.DoubleSide;u.scale.setScalar(1.35);u.visible=false;scene.add(u);return{o,u,p:0,w:0,ms:0}})();
function eiTick(dt,E){const s=ZE[0],an=E.an&&s.n===E.n,W=zeWeg(E.n),da=an&&hypot(cam.position.x-ZEZ[0],cam.position.z-ZEZ[1])<150;ZEE.o.visible=da&&!s.f;ZEE.u.visible=da&&!!s.f;if(!an){ZEE.p=0;ZEE.meins=0;return}
 if(NET.host&&!s.f){let n=0;if(ZS.exv)n++;for(const r of remotes.values())if(r.zs&&r.zs.ex&1)n++;if(n)s.p=min(W,s.p+dt*[0,.62,1.45,2.1,2.6][min(4,n)]);if(s.p>=W)s.f=r2(E.u)}
 ZEE.p=s.p<ZEE.p-3?s.p:lerp(ZEE.p,s.p,1-exp(-dt*6));const[x,z]=zeEi(E.n,ZEE.p),g=H(x,z),v=zeStart(E.n),yaw=atan2(ZEZ[0]-v[0],ZEZ[1]-v[1]);
 const d=hypot(P.x-x,P.z-z),nah=play&&!zsDrin()&&!s.f&&d<3&&P.mode<3&&abs(P.y-g)<2;ZS.exv=ZS.ex=nah&&hypot(I.x,I.y)>.2?1:0;
 if(ZS.ex){ZEE.meins+=dt;const ux=sin(yaw),uz=cos(yaw),a=(P.x-x)*ux+(P.z-z)*uz+.8;if(a>0){const q=min(a,dt*6);P.x-=ux*q;P.z-=uz*q}} // Wer schiebt, bleibt hinter dem Ei und rutscht nicht daran vorbei
 if(nah&&d<1.35){const k=1.35/(d||1);P.x=x+(P.x-x)*k;P.z=z+(P.z-z)*k}
 if(nah&&!ZEE.sag&&ZEE.meins>2.5){ZEE.sag=1;toast(zeNah(x,z,4).length>1?'Es rollt!':'Schwer. Zu zweit rollt es besser.')}
 if(!s.f){ZEE.o.position.set(x,g+1.05,z);ZEE.o.rotation.set(ZEE.p/1.05,yaw,.35,'YXZ');blob(x,g,z,1.2);if(now>ZEE.ms&&Math.random()<dt*.3){ZEE.ms=now+5;sag_({x,y:g+.6,z},pick(['Hallo?','Sind wir schon da?','Ich habe um neun eine Sitzung!','Nicht so schütteln!','Es ist sehr rund hier drin.']),2.4)}}
 else{const u=E.u-s.f;ZEE.u.position.set(ZEZ[0],H(...ZEZ)+1.35,ZEZ[1]);
  if(ZEA[0]!==E.n){ZEA[0]=E.n;if(u<6&&zeOrt[0]()){sfxAt('stone',...ZEZ,80);sfxAt('fanf',...ZEZ,80);confetti(ZEZ[0],H(...ZEZ)+3,ZEZ[1],70);toast('Geschlüpft!',1);if(ZEE.meins>1){gain(60);geld(6);inc('zsei');toast('Es ist Herr Blum aus der Buchhaltung.')}}}
  const f=u<9?0:min(24,(u-9)*4.5),h=H(ZEZ[0]-f,ZEZ[1]);if(f<24){zsFig(6,0,ZEZ[0]-f,h+(u<9?.25:0),ZEZ[1],u<9?0:-PI/2,u<9?0:4.5,{up:u<3||u>9?1:0,foto:u>5&&u<9?1:0},dt);if(!ZEE.bl&&u>2.5){ZEE.bl=1;sag_(ZFI[6],pick(['Bin ich zu spät?','Wo ist das Sitzungszimmer?','Neun Monate! Und kein Kaffee!']),4)}}}}

// ── Badetuchkrieg: Zwei Teams reservieren Liegen. Früh um sechs, immer ──
const ZBL=Array.from({length:16},(_,i)=>({i,x:-79-(i%4)*5.2,z:246+(i>>2)*6.1})),ZBF=['#ff6a1a','#2f6fe0'],ZBNA=['Orange','Blau'];
{const L=[];for(const l of ZBL){const y=HS(l.x,l.z),A=(...a)=>M4(l.x,y,l.z,0,PI,0).multiply(M4(...a));L.push([RBX(.95,.1,1.5),'#fff',A(0,.42,-.3)],[RBX(.95,.1,.85),'#fff',A(0,.67,.72,-.7)]);for(const a of[-1,1])for(const b of[-.9,.55])L.push([cyl(.04,.04,.5,6),'#8f99b3',A(a*.4,.18,b)]);addS({t:1,x:l.x,z:l.z,r:.5,y0:y-1,y1:y+.5,th:1})}ZGR[1].add(mesh(merge(L),SHINY))}
const ZBT=ZBL.map(l=>{const o=mesh(merge([[RBX(.86,.05,1.45),'#fff'],[RBX(.86,.052,.16),'#ffe27a',M4(0,.001,.35)],[RBX(.86,.052,.16),'#ffe27a',M4(0,.001,-.35)]]),new T.MeshStandardMaterial({vertexColors:true,roughness:.9}));o.position.set(l.x,HS(l.x,l.z)+.51,l.z+.28);o.visible=false;ZGR[1].add(o);return{o,w:-1,t:-9}});
const ZBP=[0,1].map(i=>({i,x:ZBL[3].x-4,y:0,z:252+i*9,yaw:0,sp:0,fl:0}));
const ztTeam=id=>ZE[1].m[id],ztStand=()=>[0,1].map(t=>ZE[1].L.filter(v=>v===t).length);
// Zum kleineren Team. Fehlt ein Gegner, halten die Frühaufsteher dagegen
const ztRein=id=>{const m=ZE[1].m;if(m[id]===undefined&&Object.keys(m).length<16){const v=Object.values(m),a=v.filter(q=>!q).length;m[id]=a>v.length-a?1:0}return m[id]};
const ztGegen=()=>{const v=Object.values(ZE[1].m),a=v.filter(q=>!q).length;return a<v.length-a?0:1};
function tuchTick(dt,E){const s=ZE[1],an=E.an&&s.n===E.n,sicht=ZGR[1].visible;
 ZBT.forEach((b,i)=>{const w=s.L[i];if(b.w!==w){b.w=w;b.t=now;if(w>=0){b.o.material.color.set(ZBF[w]);sfxAt('platt',ZBL[i].x,ZBL[i].z,40)}}b.o.visible=w>=0;const u=now-b.t;b.o.rotation.x=u<.3?(1-u/.3)*-1.4:0});if(!an)return;
 if(NET.host&&!s.e){for(const i of[0,1]){const o=ZBP[i];if(now<o.fl)continue;if(s.z[i]<0||now>o.nt){const g=ztGegen(),frei=ZBL.filter(l=>s.L[l.i]!==g);if(!frei.length){s.z[i]=-1;continue}frei.sort((a,b)=>hypot(a.x-o.x,a.z-o.z)-hypot(b.x-o.x,b.z-o.z));s.z[i]=frei[min(frei.length-1,floor(Math.random()*3))].i;o.nt=now+9}
   const l=ZBL[s.z[i]];if(l&&hypot(l.x-o.x,l.z+1.5-o.z)<.7){if(now>(o.lg||0)){if(o.lg&&o.lz===l.i){s.L[l.i]=ztGegen();s.z[i]=-1;o.lg=0;o.lz=-1}else{o.lz=l.i;o.lg=now+2.4}}}}
  if(E.u>68)s.e=1}
 if(sicht)for(const o of ZBP){const l=ZBL[s.z[o.i]];o.sp=0;if(!(now<o.fl)&&l&&!s.e)geh(o,l.x,l.z+1.5,3.1,dt);o.y=HS(o.x,o.z);zsFig(3+o.i,1,o.x,o.y,o.z,o.yaw,o.sp,now<o.fl?{lie:1}:s.e?{up:1}:o.sp?{}:{ru:1},dt)}else if(NET.host)for(const o of ZBP){const l=ZBL[s.z[o.i]];if(l&&!(now<o.fl))geh(o,l.x,l.z+1.5,3.1,dt)}
 if(s.e&&ZEA[1]!==E.n){ZEA[1]=E.n;const me=ztTeam(NET.me),[a,b]=ztStand();if(me!==undefined&&E.u<74){const w=a===b?-1:a>b?0:1;toast(a+' : '+b,1);if(w<0){toast('Unentschieden. Die Liegen gehören dem Kurhaus.');gain(20)}else if(w===me){SFX.fanf();confetti(P.x,P.y+2,P.z,50);gain(55);geld(6);toast(ZBNA[w]+' liegt vorn. Buchstäblich.')}else{gain(15);toast(ZBNA[w]+' liegt vorn. Morgen früher aufstehen.')}}}}
function tuchKlaps(vor){for(const o of ZBP)if(zeU(1).an&&!ZE[1].e&&ZGR[1].visible&&vor(o.x,o.z,2.4)){SFX.slap();act('zs','bk',o.i);gain(4);shake=max(shake,.15);return true}
 for(const l of ZBL)if(vor(l.x,l.z,2.5)&&abs(P.y-HS(l.x,l.z))<1.6){SFX.slap();const E=zeU(1);if(E.an&&ZE[1].n===E.n&&!ZE[1].e){const me=ztTeam(NET.me);if(me!==undefined&&ZE[1].L[l.i]===me){toast('Schon euer Tuch. Liegt bombenfest.');return true}act('zs','bt',l.i);inc('zstuch');gain(3)}else toast(pick(['Reserviert für Zimmer 12.','Hier liegt ab sechs Uhr jemand. Morgen auch.','Die Liege klappt zu. Und wieder auf.']));return true}return false}

// ── Gemeindeversammlung: Abstimmung per Klaps, das Gesetz gilt knapp zwei Minuten ──
const ZVK=[{i:0,x:-6.6,z:551.5},{i:1,x:-10.4,z:551.5}],ZVG=[['Rückwärtspflicht','Vorwärts ist jetzt hinten.'],['Hüpfpflicht','Gehen ist verboten. Hüpfen nicht.'],['Halbe Schwerkraft','Aus Spargründen. Bitte festhalten.'],['Rutschpflicht','Fussgänger müssen auf den Bauch.'],['GROSSSCHREIBPFLICHT','LEISE IST ILLEGAL.']],ZVH=30;
for(const q of ZVK)bau(()=>{kFrame(q.x,LY,q.z,PI);const c=q.i?'#e8364f':'#2f9e5b';kBox(0,0,0,1.15,1.05,.85,c,2);kBox(0,1.05,0,1.3,.1,1,'#fff6e2',0);kBox(0,1.15,0,.6,.02,.1,'#25243f',0);kBox(0,.05,-.36,.1,2.7,.1,'#5b3a28',0);kBox(0,2.05,-.36,1.5,.75,.08,c,0)},HFM,ZGR[2]);
for(const q of ZVK)for(const s of[0,1]){const t=textP(q.i?'NEIN':'JA',1.3,.6,'','#fff',.8);t.position.set(q.x,LY+2.42,q.z+.36+(s?.06:-.06));t.rotation.y=s?0:PI;ZGR[2].add(t)}
const ZVT=(()=>{const t=textP(' ',5.6,1.5,'#25243f','#fff',.5);t.position.set(-8.5,LY+3.9,552);t.rotation.y=PI;ZGR[2].add(t);const r=t.clone();r.position.z=552.12;r.rotation.y=0;ZGR[2].add(r);bau(()=>{kFrame(-8.5,LY,552.06,0);for(const s of[-1,1])kBox(s*2.9,0,0,.12,4.75,.12,'#5b3a28',2);kBox(0,4.7,0,6,.12,.16,'#5b3a28',0)},HFM,ZGR[2]);return{...t.userData,s:''}})();
const zvTafel=(a,b)=>{if(ZVT.s===a+b)return;ZVT.s=a+b;const{k,x,tx}=ZVT,w=k.width,h=k.height;x.fillStyle='#25243f';x.fillRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#ffd23d';x.font=round(h*.3)+'px "Lilita One",sans-serif';x.fillText(a,w/2,h*.3,w-24);x.fillStyle='#fff';x.font=round(h*.27)+'px "Lilita One",sans-serif';x.fillText(b,w/2,h*.71,w-24);tx.needsUpdate=true};
// Wer Möbel spielt oder an der Urne steht, wird nicht von E-Trottis umgefahren
function zsRuhe(){const E=zeU(2);return zsIn(2)||E.an&&E.u<ZVH&&hypot(P.x+8.5,P.z-550.5)<7}
const zvGes=n=>(n*7+floor(n/5))%5,zvGilt=()=>{const E=zeU(2),s=ZE[2];return E.an&&s.n===E.n&&E.u>ZVH&&s.s===1?zvGes(E.n):-1},zvFuerMich=()=>play&&!zsDrin()&&P.mode<5&&zeOrt[2]()?zvGilt():-1;
function wahlTick(dt,E){const s=ZE[2],an=E.an&&s.n===E.n,G=ZVG[zvGes(E.n)],r=max(0,Math.ceil(ZVH-E.u)),da=zeOrt[2]();
 if(NET.host&&an&&E.u>ZVH&&!s.s)s.s=s.ja+s.ne?(s.ja>=s.ne?1:2):3;
 if(ZGR[2].visible){zvTafel(!an?'Gemeindeversammlung':E.u<ZVH?G[0]+'?':s.s===1?G[0]+' gilt':s.s===2?'Abgelehnt':'Vertagt',!an?'Nächste in '+Math.ceil(ZET[2][0]-E.u)+' s':E.u<ZVH?'Ja '+s.ja+' · Nein '+s.ne+' · '+r+' s':s.s===1?'noch '+Math.ceil(ZET[2][1]-E.u)+' s':'Ja '+s.ja+' · Nein '+s.ne);
  if(an){const o=zsFig(6,0,-8.5,LY+.05,549.6,PI,0,E.u<ZVH?{zeig:1}:{},dt);if(E.u<ZVH&&now>(o.sg||0)){o.sg=now+7;sag_(o,pick(['Wer dafür ist, klapst JA!','Ruhe im Saal! Es gibt keinen Saal!','Wir stimmen ab, bis es weh tut!','Jede Flosse zählt!']),3)}}}
 if(an&&E.u>ZVH&&s.s&&ZEA[2]!==E.n){ZEA[2]=E.n;ZE[2].al=0;if(da&&E.u<ZET[2][1]-5){SFX.glocke?.();toast(s.s===1?'Angenommen!':s.s===2?'Abgelehnt!':'Niemand hat gestimmt. Vertagt.',s.s<3);if(s.s===1){toast('Neues Gesetz: '+G[0]+'. '+G[1]);if(ZS.vn===E.n){inc('zswahl');gain(20)}}}}
 const g=zvFuerMich(),welt=zvGilt();ZSF.g=g===2?.42:1;ZSF.t=g===4;
 if(g===1&&P.mode===0&&P.sp>1&&now>(ZS.hp||0)){ZS.hp=now+.45;I.jp=1}
 if(g===3&&P.mode===0&&P.sp>2.2)setBelly();
 if(g===0&&avatar)avatar.rotation.y=P.yaw+PI;
 if(welt===0||welt===1){for(const q of remotes.values())if(welt===0&&q.o&&inL(q.x,q.z)&&q.z<ALZ&&q.mode<5)q.o.rotation.y=q.yaw+PI;if(ZGR[2].visible)for(const o of LEU_S)if(o.h<0&&o.r.g.visible&&!(o.fl>now)&&o.z<ALZ){if(welt)o.r.g.position.y+=abs(sin(now*6+o.i))*.45;else o.r.g.rotation.y=o.yaw+PI}}}

// ── Reise nach Jerusalem: Das Karussell dreht, solange die Musik spielt ──
const ZKA=[-119.8,758],ZKR=4.5,ZKS=Array.from({length:6},(_,i)=>i*TAU/6),zkRunde=(n,r)=>{const a=12+r*17;return[a,a+7+wRnd(n*3.3+r*1.7)*4,a+16.5]};
const zkWinkel=E=>{let w=0;for(let r=0;r<6;r++){const[a,b]=zkRunde(E.n,r);w+=clamp(E.u-a,0,b-a)*.95}return w+E.n};
const ZKG=new T.Group();ZKG.position.set(ZKA[0],LY,ZKA[1]);ZGR[3].add(ZKG);
bau(()=>{kFrame(0,0,0,0);for(let i=0;i<12;i++){const a=i*TAU/12;kP('box',M4(cos(a)*2.2,.06,sin(a)*2.2,0,-a,0,ZKR-.1,.12,1.25),i%2?'#ffd84a':'#ff7fd0',0)}kP('cyl 36 1',M4(0,.0,0,0,0,0,ZKR,.11,ZKR),'#7a4fd0');kP('cyl 20 1',M4(0,.1,0,0,0,0,.55,4,.55),'#fff6e2');for(let i=0;i<6;i++)kP('sph 8 6',M4(cos(i*TAU/6)*.6,2.2+(i%3)*.5,sin(i*TAU/6)*.6,0,0,0,.12),BULB[i%5]);
 kP('cyl 24 .03',M4(0,4,0,0,0,0,ZKR+.5,1.5,ZKR+.5),'#e8364f');for(let i=0;i<24;i++){const a=i*TAU/24;kP('sph 8 6',M4(cos(a)*(ZKR+.45),4,sin(a)*(ZKR+.45),0,0,0,.13),BULB[i%5])}kP('sph 12 9',M4(0,5.6,0,0,0,0,.3),'#ffd23d')},HFM,ZKG);
const ZKO=ZKS.map((a,i)=>{const o=mesh(ZMO[0][1],SHINY);o.position.set(cos(a)*3.5,.12,sin(a)*3.5);o.rotation.y=PI/2-a;ZKG.add(o);return o});
const zkPlatz=(i,w)=>{const a=ZKS[i]-w;return[ZKA[0]+cos(a)*3.5,ZKA[1]+sin(a)*3.5,PI/2-a]},ZKB=[0,1,2].map(i=>({i,x:ZKA[0]-6,y:LY,z:ZKA[1]+i,yaw:0,sp:0}));
const zkStuehle=s=>min(6,max(0,s.l.length-1));let zkW=null;
function stuhlTick(dt,E){const s=ZE[3],an=E.an&&s.n===E.n,w=zkWinkel(E);ZKG.rotation.y=w;const dw=zkW===null?0:w-zkW;zkW=w;
 if(!ZGR[3].visible&&!NET.host)return;const n=an&&s.r>=0&&!s.e?zkStuehle(s):6;ZKO.forEach((o,i)=>{o.visible=i<n});
 const auf=play&&!zsDrin()&&P.mode<3&&hypot(P.x-ZKA[0],P.z-ZKA[1])<ZKR&&abs(P.y-LY)<1.2;if(auf&&dw>0&&dw<.2){const x=P.x-ZKA[0],z=P.z-ZKA[1],c=cos(dw),q=sin(dw);P.x=ZKA[0]+x*c+z*q;P.z=ZKA[1]-x*q+z*c;P.yaw+=dw}
 if(!an)return;const R=s.r>=0?zkRunde(E.n,s.r):null;
 if(NET.host&&!s.e){if(s.r<0&&E.u>11.5&&E.u<16){const l=zeNah(...ZKA,11).slice(0,7);if(l.length){for(let i=0;l.length<4&&i<3;i++)l.push('b'+i);s.l=l;s.r=0;s.s=Array(6).fill('')}}
  else if(R&&E.u>R[1]){const k=zkStuehle(s),wa=s.l.filter(id=>!s.s.includes(id));for(const id of wa)if(/^b\d$/.test(id)){const b=ZKB[+id[1]];if(b.rr!==s.r){b.rr=s.r;b.nt=now+1+Math.random()*2.6}else if(now>b.nt){const j=s.s.findIndex((q,i)=>i<k&&!q);if(j>=0)s.s[j]=id}}
   if(E.u>R[2]-1.2||s.s.slice(0,k).every(q=>q)&&E.u>R[1]+2.5){const da=new Set([NET.me,...remotes.keys()]),b=s.l.filter(id=>s.s.includes(id)&&(/^b\d$/.test(id)||da.has(id)));if(s.gw!==s.r&&E.u>R[2]-1.2){s.gw=s.r;s.l=b.length?b:s.l.slice(0,1);s.s=Array(6).fill('');s.r++;if(s.l.length<2){s.e=s.l[0]||'b0'}}}}}
 const Q=s.r>=0&&!s.e?zkRunde(E.n,s.r):null,mu=Q&&E.u>Q[0]&&E.u<Q[1],halt=Q&&E.u>=Q[1],ich=s.l.includes(NET.me),nah=ZGR[3].visible&&hypot(P.x-ZKA[0],P.z-ZKA[1])<60;
 if(ich)ZS.jm=E.n;
 if(mu&&nah&&now>(ZKG.mt||0)){ZKG.mt=now+.21;const i=ZKG.mi=(ZKG.mi|0)+1,m=[523,659,784,659,587,698,880,698,494,587,784,587,523,784,1047,784];sfxAt('zkton',...ZKA,60);ZKG.ton=m[i%16]}
 if(halt&&ZKG.hr!==s.r+'|'+E.n){ZKG.hr=s.r+'|'+E.n;if(nah){sfxAt('pfiff',...ZKA,60);if(ich)toast('Sitz!',1)}}
 if(halt&&ich&&!s.s.includes(NET.me)&&play&&!zsDrin()&&P.mode<3&&now>(ZKG.st||0))for(let i=0;i<zkStuehle(s);i++)if(!s.s[i]){const[x,z]=zkPlatz(i,w);if(hypot(P.x-x,P.z-z)<1){ZKG.st=now+.5;act('zs','js',i,s.r);break}}
 if(ZKG.ls!==s.l.length+'|'+s.r){const war=ZKG.war;ZKG.ls=s.l.length+'|'+s.r;if(war&&!ich&&!s.e&&s.r>0){toast('Kein Stuhl!',1);toast('Bitte stehend weiterreisen.');gain(8+s.r*6)}ZKG.war=ich}
 if(s.e&&ZEA[3]!==E.n){ZEA[3]=E.n;ZKG.war=0;if(nah&&E.u<ZET[3][1]-2){confetti(ZKA[0],LY+4,ZKA[1],70);sfxAt('fanf',...ZKA,70);if(s.e===NET.me){toast('Letzter Stuhl!',1);toast('Du darfst ihn behalten. Im Herzen.');gain(70);geld(8);inc('zsstuhl')}else toast(zsWer(s.e)+' sitzt als Einzige oder Einziger.')}}
 if(ZGR[3].visible)for(const b of ZKB){const id='b'+b.i,j=s.s.indexOf(id);if(!s.l.includes(id))continue;if(j>=0&&halt){const[x,z,y]=zkPlatz(j,w);b.x=x;b.z=z;zsFig(3+b.i,0,x,LY+.17,z,y,0,{sit:1},dt)}else{const a=b.i*2.1-E.u*(mu?.95:0)-now*.02,k=5.9;b.sp=0;geh(b,ZKA[0]+cos(a)*k,ZKA[1]+sin(a)*k,6,dt);zsFig(3+b.i,0,b.x,LY+.05,b.z,b.yaw,b.sp,s.e===id?{up:1}:{},dt)}}}
SFX.zkton=()=>tone(ZKG.ton||523,ZKG.ton||523,.17,.09,'square',0,.008);
// Wer sitzt, bleibt sitzen, bis die Runde vorbei ist
function zeSitz(){for(let i=4;i<ZEN.length;i++)ZEQ[i].sitz?.(zeU(i),ZE[i]);const s=ZE[3],E=zeU(3);if(!E.an||s.n!==E.n||s.r<0||s.e||zsDrin())return;const i=s.s.indexOf(NET.me);if(i<0||P.mode>2)return;const[x,z,y]=zkPlatz(i,zkWinkel(E));P.mode=0;P.x=x;P.z=z;P.y=LY+.52;P.yaw=y;P.vx=P.vy=P.vz=P.sp=0;I.jp=I.dp=0}

// ── Gemeinsames ──
const ZEH=['Ein Riesenei! Schiebt es ins grosse Nest.','Klapst Tücher auf die Liegen neben dem Volleyballfeld!','Klapst auf JA oder NEIN beim Brunnen.','Zum Karussell! Wenn die Musik stoppt: hinsetzen.'];
function zeTick(dt){ZS.ex=0;for(let i=0;i<ZEN.length;i++){const E=zeU(i),s=ZE[i];if(E.an&&s.n!==E.n&&(NET.host||E.u>2.5)){const r=[{p:0,f:0},{L:Array(16).fill(-1),m:{},z:[-1,-1],e:0},{ja:0,ne:0,w:{},s:0},{r:-1,l:[],s:Array(6).fill(''),e:'',gw:-1}][i]||ZEQ[i].neu(E);Object.assign(s,r,{n:E.n});if(!i)Object.assign(ZEE,{p:0,meins:0,sag:0,bl:0})}
  if(E.an&&E.u<9&&s.sg!==E.n&&play&&hat0()<=0&&!zsDrin()&&zeOrt[i]()){s.sg=E.n;SFX.fanf();toast(ZEN[i]+'!',1);toast(i===2?ZVG[zvGes(E.n)][0]+'? '+ZEH[i]:ZEH[i])}
  if(i===0)eiTick(dt,E);else if(i===1)tuchTick(dt,E);else if(i===2)wahlTick(dt,E);else if(i===3)stuhlTick(dt,E);else ZEQ[i].tick(dt,E,s,E.an&&s.n===E.n)}}
const zePack=()=>{const A=[0,1,2,3].map(zeU),a=ZE,o=[0,0,0,0];if(A[0].an&&a[0].n===A[0].n&&a[0].p)o[0]=[a[0].n,r2(a[0].p),a[0].f];if(A[1].an&&a[1].n===A[1].n)o[1]=[a[1].n,a[1].L,Object.entries(a[1].m),a[1].z,a[1].e];if(A[2].an&&a[2].n===A[2].n&&(a[2].ja||a[2].ne||a[2].s))o[2]=[a[2].n,a[2].ja,a[2].ne,a[2].s];if(A[3].an&&a[3].n===A[3].n&&a[3].r>=0)o[3]=[a[3].n,a[3].r,a[3].l,a[3].s,a[3].e];for(let i=4;i<ZEN.length;i++){const E=zeU(i),p=E.an&&ZE[i].n===E.n&&ZEQ[i].pack?.(ZE[i]);o[i]=p?[E.n,...p]:0}return o.some(q=>q)?o:0};
function zeLies(v){if(NET.host||!Array.isArray(v))return;const T_=q=>typeof q==='string'?q.slice(0,64):'',jetzt=(i,q)=>Array.isArray(q)&&q[0]===zeU(i).n&&zeU(i).an;
 if(jetzt(0,v[0]))Object.assign(ZE[0],{n:v[0][0],p:num(v[0][1],0,200),f:num(v[0][2],0,200)});
 if(jetzt(1,v[1])&&Array.isArray(v[1][1])&&Array.isArray(v[1][2])&&Array.isArray(v[1][3]))Object.assign(ZE[1],{n:v[1][0],L:ZBL.map((_,i)=>num(v[1][1][i],-1,1,-1)|0),m:Object.fromEntries(v[1][2].slice(0,16).filter(Array.isArray).map(q=>[T_(q[0]),num(q[1],0,1)|0])),z:[0,1].map(i=>num(v[1][3][i],-1,15,-1)|0),e:v[1][4]?1:0});
 if(jetzt(2,v[2]))Object.assign(ZE[2],{n:v[2][0],ja:num(v[2][1],0,99)|0,ne:num(v[2][2],0,99)|0,s:num(v[2][3],0,3)|0});
 if(jetzt(3,v[3])&&Array.isArray(v[3][2])&&Array.isArray(v[3][3]))Object.assign(ZE[3],{n:v[3][0],r:num(v[3][1],-1,9,-1)|0,l:v[3][2].slice(0,7).map(T_),s:ZKS.map((_,i)=>T_(v[3][3][i])),e:T_(v[3][4])});
 for(let i=4;i<ZEN.length;i++)if(jetzt(i,v[i])){ZE[i].n=v[i][0];ZEQ[i].lies?.(ZE[i],v[i].slice(1),T_)}}
function zeHit(vor){if(zsDrin())return false;for(let i=4;i<ZEN.length;i++)if(ZEQ[i].hit?.(vor,zeU(i),ZE[i]))return true;{const E=zeU(0),s=ZE[0];if(E.an&&s.n===E.n&&!s.f){const[x,z]=zeEi(E.n,ZEE.p);if(ZEE.o.visible&&vor(x,z,2.9)&&abs(P.y-H(x,z))<2){SFX.slap();act('zs','ek');ZEE.meins+=.6;gain(2);shake=max(shake,.15);return true}}}
 if(strand()&&tuchKlaps(vor))return true;
 for(const q of ZVK)if(vor(q.x,q.z,2.3)&&abs(P.y-LY)<2){SFX.slap();const E=zeU(2);if(!E.an||E.u>ZVH)toast('Die Urne ist zu. Demokratie hat Öffnungszeiten.');else if(ZS.vn===E.n)toast('Schon abgestimmt. Zweimal geht nur im Ausland.');else{ZS.vn=E.n;act('zs','vo',q.i);SFX.stempel?.();toast(q.i?'Nein gestimmt.':'Ja gestimmt.')}return true}
 if(ZGR[3].visible&&zeU(3).an)for(const b of ZKB)if(ZE[3].l.includes('b'+b.i)&&!ZE[3].s.includes('b'+b.i)&&vor(b.x,b.z,2.3)){SFX.slap();act('zs','jk',b.i);gain(3);return true}
 return false}
function zeEv(a,b,c,d,by,my){const h=NET.host;for(let i=4;i<ZEN.length;i++)if(ZEQ[i].ev?.(a,b,c,d,by,my,zeU(i),ZE[i]))return;
 if(a==='ek'){const s=ZE[0];if(h&&zeU(0).an&&!s.f)s.p+=.55}
 else if(a==='bt'){const s=ZE[1],i=num(b,0,15)|0;if(h&&zeU(1).an&&!s.e){const war=s.m[by];s.L[i]=ztRein(by)??0;if(war===undefined&&my)toast('Du bist Team '+ZBNA[s.m[by]]+'.')}else if(my&&s.m[by]===undefined)setTimeout(()=>{const t=ztTeam(NET.me);if(t!==undefined)toast('Du bist Team '+ZBNA[t]+'.')},700)}
 else if(a==='bk'){const o=ZBP[num(b,0,1)|0];o.fl=now+4;ZE[1].z[o.i]=-1;puff(o.x,o.y+.8,o.z,12,3,3);sfxAt('zschrei',o.x,o.z,40);sag_({x:o.x,y:o.y,z:o.z},pick(['Das ist MEINE Liege!','Ich bin seit fünf wach!','Ich hole die Kurverwaltung!']),2.4)}
 else if(a==='vo'){const s=ZE[2],E=zeU(2);if(h&&E.an&&E.u<=ZVH+1&&!s.w[by]&&!s.s){s.w[by]=1;if(num(b,0,1))s.ne++;else s.ja++}const q=ZVK[num(b,0,1)|0];if(!my)sfxAt('stempel',q.x,q.z,40);confetti(q.x,LY+1.6,q.z,8)}
 else if(a==='js'){const s=ZE[3],i=num(b,0,5)|0;if(h&&zeU(3).an&&!s.e&&num(c,0,9)===s.r&&s.l.includes(by)&&!s.s.includes(by)&&!s.s[i]&&i<zkStuehle(s)&&zeU(3).u>zkRunde(s.n,s.r)[1]-.6)s.s[i]=by}
 else if(a==='jk'){const o=ZKB[num(b,0,2)|0];o.nt=max(o.nt||0,now)+1.6;puff(o.x,LY+1,o.z,12,3,3);sfxAt('zschrei',o.x,o.z,40)}}
const DISC_ZS=['zsgong','zspost','zsmit','zswin','zsglo','zsrob','zsfund','zsgef','zsmoeb','zstor','zsei','zstuch','zswahl','zsstuhl'].map(k=>()=>S.s[k]);
