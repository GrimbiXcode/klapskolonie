// ═════════ Tokoro, zweiter Teil: Fähigkeiten «Klappe, die Zweite» und «Stapfer», Monsterkapuze, der Film im Kino, die verkehrte Karte ═════════
// Liegt im Spiel und nicht im Weltteil, weil alles davon überall gilt. Der Riese selbst steht in welt/tokoro/g_riese.js
{const b=BR.indexOf('Tokoro');Object.assign(SK,{
 klapz:{b,n:'Klappe, die Zweite',m:2,o:'tokoro',q:()=>S.s.jkschn||0,g:'M3 10h18v10H3zM3 10l17-6 1 3.500L6 10M8 8.300l2-3M13 6.600l2-3M11 13l-3 2.200 3 2.200M16 13l-3 2.200 3 2.200'},
 stapf:{b,n:'Stapfer',m:2,o:'tokoro',q:()=>S.s.jkhaus||0,g:'M9 3h6v8l4 3v3H9zM3 21h18M5 17l-3-2M5 13L3 10M21 11l2-2'}})}
Object.assign(LBT,{klz:'Klappe, die Zweite',jkkarte:'Karte umdrehen'});
Object.assign(SFX,{
 trklapp:()=>{hiss(1900,.05,.9,1.500,700,0,.001);tone(420,180,.06,.4,'square',0,.001);hiss(900,.12,.25,1,300,.04)},
 trstapf:()=>{tone(74,30,.42,.75,'sine',0,.004);hiss(170,.32,.7,.8,60);hiss(1100,.12,.14,1,500,.03)},
 trbrull:()=>{vox([95,150,130,70],1.500,.55,{fo:[[380,4,1],[900,5,.7],[2100,6,.25]],rauh:.7,br:.4});tone(60,38,1.300,.5,'sawtooth',0,.05);hiss(500,1.200,.3,.6,180)},
 trkarton:()=>{hiss(620,.16,.55,1.200,240);hiss(1500,.08,.3,1.500,700,.07);tone(150,80,.12,.25,'triangle',.02,.002)},
 trtennis:()=>{tone(300,120,.09,.4,'sine',0,.002);hiss(1300,.06,.4,1.400,600)},
 trtrom:()=>{for(let i=0;i<9;i++){tone(70+i*7,60,.12,.28,'triangle',i*.13,.01);hiss(400+i*90,.1,.16,1,300,i*.13+.04)}},
 trspul:()=>{tone(1500,300,.5,.16,'sawtooth',0,.01);tone(300,1700,.5,.12,'square',.45,.01);hiss(2600,.9,.12,2,1300)}});
SHARED.add(WEAR[27]=merge([ // Monsterkapuze: das Maul ist die Öffnung, die Augen schielen
 [new T.SphereGeometry(.43,28,18,0,TAU,0,PI*.56),p=>p.z>.2&&p.y<1.150?'#2a1a30':floor((p.y+p.x*.3)*16)%3?'#3f9a5a':'#378a50',M4(0,1.080,-.04,-.18,0,0,1,1.080,1.020)],
 ...Array.from({length:7},(_,i)=>{const a=(i-3)*.36;return[new T.ConeGeometry(.045,.13,5),'#fff6e2',M4(sin(a)*.4,1.190-abs(i-3)*.012,-.02+cos(a)*.4,PI,0,0)]}),
 ...[-1,1].flatMap(s=>[[sph(14,10),'#fff',M4(s*.17,1.510,.18,0,0,0,.115)],[sph(8,6),'#141018',M4(s*.13,1.520+s*.015,.285,0,0,0,.05)],[new T.ConeGeometry(.07,.22,7),'#ffc22e',M4(s*.33,1.480,-.1,-.2,0,-s*.7)]]),
 ...[0,1,2,3].map(i=>[new T.ConeGeometry(.085-i*.01,.2-i*.025,5),'#ff7a3a',M4(0,1.560-i*.17,-.24-i*.085,-.7-i*.28)])]));

// ───────── Klappe, die Zweite: Die letzten vier Sekunden liegen immer bereit ─────────
const KLZ={l:[],t:0,bis:0,cd:0,an:null,by:null,x:0,y:0,z:0};
{const h=hitMe;hitMe=(dx,dz,pw,who)=>{const v=P.safe,x=P.x,y=P.y,z=P.z;h(dx,dz,pw,who);if(P.safe===v||P.mode!==2||!rk('klapz')||now<KLZ.cd)return;Object.assign(KLZ,{bis:now+3.500,x,y,z});if(!KLZ.sag||now-KLZ.sag>60){KLZ.sag=now;toast('Klappe, die Zweite? Jetzt kannst du zurückspulen.')}}}
{const f=onEvent;onEvent=(e,by)=>{if(e[0]==='slap'&&e[1]===NET.me){KLZ.by=by;KLZ.bt=now}
 else if(e[0]==='klr'){const x=num(e[2],-565,WXE),z=num(e[4],-560,1300);if(hypot(x-P.x,z-P.z)<60)sfxAt('trspul',x,z,40);if(e[1]===NET.me&&by!==NET.me&&play&&P.mode<3&&!KLZ.an&&KLZ.l.length>8){klSpul();toast('Zurückgespult! Nochmals, bitte.',1)}return}
 else if(e[0]==='klst'){const x=num(e[1],-565,WXE),y=num(e[2],-90,300),z=num(e[3],-560,1300),R=num(e[4],2,12),d=hypot(x-P.x,z-P.z);klRing(x,y,z,R);if(by!==NET.me&&play&&P.mode<2&&d<R&&abs(y-P.y)<3&&!(P.safe>now)){P.y+=.12;toAir(0);P.vy=7.500;P.vx+=(P.x-x)/(d||1)*3;P.vz+=(P.z-z)/(d||1)*3;SFX.squawk()}return}
 f(e,by)}}
{const c=context;context=()=>KLZ.bis>now&&play&&!KLZ.an&&KLZ.l.length>8&&(P.mode<3||P.mode===4)?{t:'klz',k:'klz',f:klapzwei}:c()}
function klSpul(){KLZ.an={l:KLZ.l.slice(),t:0};KLZ.bis=0;P.vx=P.vy=P.vz=0;SFX.trspul()}
function klapzwei(){const n=rk('klapz');KLZ.cd=now+(n>1?12:20);klSpul();inc('jkzwei');gain(8);P.safe=now+2.600;
 if(n>1){if(KLZ.by&&now-KLZ.bt<4)act('klr',KLZ.by,r2(KLZ.x),r2(KLZ.y),r2(KLZ.z));const q=ziele(KLZ.x,KLZ.y,KLZ.z,7)[0];if(q){const a=Math.random()*TAU;setTimeout(()=>q.hit(sin(a),cos(a)),700)}}
 toast(n>1?'Zurück auf Anfang. Der Angreifer auch.':'Zurück auf Anfang!',1)}
const klRing=(x,y,z,R)=>{for(let i=0;i<22;i++){const a=i/22*TAU;puff(x+cos(a)*R*.45,y+.15,z+sin(a)*R*.45,2,2.500,1.600)}sfxAt('trstapf',x,z,60,.7);if(hypot(x-P.x,z-P.z)<14)setBebe(.3)};
function klTick(dt){
 if(!play)return;
 // Rückspulen: 1,1 s lang rückwärts durch die eigenen Spuren
 const a=KLZ.an;if(a){a.t+=dt/1.100;const n=a.l.length-1,k=max(0,(1-a.t)*n),i=floor(k),p=a.l[i],q=a.l[min(n,i+1)],f=k-i;P.x=lerp(p[0],q[0],f);P.y=lerp(p[1],q[1],f);P.z=lerp(p[2],q[2],f);P.yaw=p[3];P.vx=P.vy=P.vz=0;P.mode=0;P.flatT=0;P.pitch=P.roll=0;if(Math.random()<.5)puff(P.x,P.y+.6,P.z,1,1,1);if(a.t>=1){KLZ.an=null;KLZ.l=[];P.y=max(P.y,gl(P.x,P.z,P.y+.5));SFX.trklapp()}return}
 // Wer weit springt (Tor, Lift, Flug), dessen Spur beginnt neu. Während eines Fluges nach dem Treffer wird nicht weiter aufgezeichnet
 if(now>KLZ.t&&!(KLZ.bis>now)){KLZ.t=now+.1;const o=KLZ.l.at(-1);if(o&&hypot(P.x-o[0],P.z-o[2])>8)KLZ.l=[];if(P.mode<2)KLZ.l.push([P.x,P.y,P.z,P.yaw]);else if(P.mode>4)KLZ.l=[];if(KLZ.l.length>40)KLZ.l.shift()}
 // Stapfer: Fallhöhe seit dem Absprung
 if(P.mode===4){KLZ.top=max(KLZ.top??P.y,P.y)}else{const n=rk('stapf'),h=(KLZ.top??P.y)-P.y;KLZ.top=undefined;if(n&&P.mode<3&&h>(n>1?2.200:3.500)&&now>(KLZ.st||0)){KLZ.st=now+.7;const R=min(n>1?9:6,3+h*.35);act('klst',r2(P.x),r2(P.y),r2(P.z),r2(R));inc('jkstapf');welle(R,n>1?8:4,'Stapfer');P.safe=max(P.safe,now+.6)}}
 // Die Karte in der Post
 if(S.s.jkfilm&&!KLKA.d){KLKA.d=1;dg(KLKA.h,'jkkarte',3.600,4.300)}KLKA.o.visible=!!S.s.jkfilm;if(KLKA.t>now-2.400){const u=(now-KLKA.t)/2.400;KLKA.o.rotation.z=u<.3?PI*sst(0,.3,u):u<.5?PI:PI*(1+sst(.5,.62,u))+sin((u-.62)*34)*.35*(u>.62?1-u:0)}else KLKA.o.rotation.z=0}
{const f=fernTick;fernTick=dt=>{f(dt);klTick(dt)}}

// ───────── In der Post hängt eine Ansichtskarte. Verkehrt herum. Man kann sie nicht umdrehen ─────────
const KLKA=(()=>{const h=hTyp('post'),k=document.createElement('canvas');k.width=512;k.height=340;const x=k.getContext('2d');x.translate(512,340);x.rotate(PI); // Das Bild selbst steht auf dem Kopf
 x.fillStyle='#fffaf0';x.fillRect(0,0,512,340);const g=x.createLinearGradient(0,20,0,220);g.addColorStop(0,'#3aa0e0');g.addColorStop(1,'#ffd9a0');x.fillStyle=g;x.fillRect(18,18,476,304);x.fillStyle='#d8642e';x.fillRect(18,205,476,117);x.beginPath();x.ellipse(330,206,120,62,0,PI,TAU);x.fill();x.fillStyle='#fff3c0';x.beginPath();x.arc(96,78,30,0,TAU);x.fill();
 x.fillStyle='#7a4a2c';x.beginPath();x.ellipse(140,218,26,44,.2,0,TAU);x.fill();x.beginPath();x.ellipse(158,160,15,20,.3,0,TAU);x.fill();for(const a of[150,164]){x.beginPath();x.ellipse(a,136,5,17,.1,0,TAU);x.fill()}x.lineWidth=11;x.strokeStyle='#7a4a2c';x.lineCap='round';x.beginPath();x.moveTo(120,250);x.quadraticCurveTo(76,268,58,244);x.stroke();x.fillStyle='#1b2440';x.beginPath();x.arc(163,156,3,0,TAU);x.fill();
 x.fillStyle='#fff';x.strokeStyle='#1d2433';x.lineWidth=8;x.textAlign='center';x.font='46px "Lilita One",sans-serif';x.strokeText('Grüsse von unten',262,302,440);x.fillText('Grüsse von unten',262,302,440);
 const tx=new T.CanvasTexture(k);tx.colorSpace=T.SRGBColorSpace;const o=new T.Mesh(new T.PlaneGeometry(.9,.6),new T.MeshStandardMaterial({map:tx,roughness:.6,emissive:'#fff',emissiveMap:tx,emissiveIntensity:.25})),[X,Z]=hsW(h,4.350,4.450);o.position.set(X,h.y+1.700,Z);o.rotation.order='YXZ';o.rotation.y=h.w-PI/2;HI[h.i].add(o);return{h,o,t:-9,n:0,d:0}})();
DTU['jkkarte']=()=>{if(now-KLKA.t<2.400)return;KLKA.t=now;SFX.blaett();inc('jkkarte');const l=['Du drehst sie um. Sie dreht sich zurück.','Sie will so hängen.','Absender: «Ganz unten, zweite Türe links».','Der Pöstler sagt, sie sei schon so angekommen.','Vielleicht bist du verkehrt herum.'];setTimeout(()=>toast(l[KLKA.n++%l.length]),1300)};

// ───────── Kino: Jede zweite Vorstellung ist jetzt «Der grosse Film». Man sieht nur Bauch ─────────
{const f=film;film=t=>{if(!S.s.jkfilm||floor(ck()/42)%2||now-FILM.r<4){f(t);return}
 const x=FILM.x,u=t%42,tt=(s,y,z,c='#fff')=>{x.fillStyle=c;x.font=z+'px "Lilita One",sans-serif';x.textAlign='center';x.fillText(s,320,y,600)},ba=(a,b,r,c,d)=>{const g=x.createRadialGradient(a-r*.25,b-r*.3,r*.1,a,b,r);g.addColorStop(0,c);g.addColorStop(1,d);x.fillStyle=g;x.beginPath();x.ellipse(a,b,r,r*.92,0,0,TAU);x.fill();x.strokeStyle='rgba(120,90,60,.35)';x.lineWidth=3;x.beginPath();x.arc(a,b+r*.35,r*.05+2,0,TAU);x.stroke()};
 x.fillStyle='#6d86a8';x.fillRect(0,0,640,300);
 if(u<6){x.fillStyle='#14182b';x.fillRect(0,0,640,300);tt('DER GROSSE FILM',140,64,'#ffc22e');tt('Elf Jahre Arbeit. Eine Kamera. Fast eingeschaltet.',195,24)}
 else if(u<16){const k=u-6;ba(320+sin(k*1.300)*30,190,210+k*14,'#fffdf6','#e2cfae');if(k>3)tt(k<7?'«Er ist traurig.»':'«Er geht hindurch.»',285,26,'#1d2433')}
 else if(u<30){const k=(u-16)%4.600,d=k<2.300?lerp(420,150,k/2.300):lerp(150,420,(k-2.300)/2.300),w=k>2.200&&k<2.700?Math.random()*14-7:0;ba(320-d+w,170,205,'#fffdf6','#e2cfae');ba(320+d+w,170,225,'#f6efdc','#bfae90');if(k>2.200&&k<2.900)tt('BAUCH!',90,84,'#d8322f')}
 else if(u<36){x.fillStyle='#14182b';x.fillRect(0,0,640,300);tt('«Hatte jemand die Kamera an?»',150,34);if(u>33)tt('Offenbar.',205,30,'#ffc22e')}
 else{x.fillStyle='#14182b';x.fillRect(0,0,640,300);['Bauch links: '+(S.name||'Pinguin').slice(0,14),'Bauch rechts: Onkel Urs','Regie: Okawari','Der Berg: ebenfalls Onkel Urs','Badetuch: verschollen seit 1966'].forEach((s,i)=>tt(s,320-(u-36)*58+i*44,26))}
 x.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<4;i++)x.fillRect(Math.random()*640,0,1,300);FILM.tx.needsUpdate=true}}
const klSpeich=()=>{dirty=true};                                       // für Weltteile, die Werte des Spiels nur lesen dürfen
const DISC_K=['jkhaus','jkkost','jkbrull','jkstrasse','jkpanz','jkkopf','jkdram','jktennis','jkrolle','jkberg','jkbauch','jkeis','jkersatz','jkschn','jkzwei','jkstapf','jkkarte','jkfilm'].map(k=>()=>S.s[k]);
if(window.__test)Object.assign(window.__test,{KLKA,KLZ,klFilm:()=>FILM,klHit:(...a)=>hitMe(...a)});
