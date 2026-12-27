// ═════════ Winzig: 20 cm gross, Kitzelklaps, Aufheben und Werfen, Fähigkeiten «Eingegangen» und «Kitzelklaps», Fingerhut, die Fortsetzung im Kino ═════════
// Gilt überall, darum im Spiel und nicht im Weltteil. Kaltes Becken, Schuhe und Hüte stehen in welt/tokoro/h_klein.js
const KLEIN=.2,klein=()=>P.klT>now,kleinV=()=>(P.gr||1)<.98?P.gr**.45:1;
{const b=BR.indexOf('Tokoro');Object.assign(SK,{
 einge:{b,n:'Eingegangen',m:3,o:'tokoro',q:()=>S.s.jkklein||0,g:'M4 4l5 5M9 5v4H5M20 4l-5 5M15 5v4h4M4 20l5-5M5 15h4v4M20 20l-5-5M19 15h-4v4M12 11v2'},
 kitzk:{b,n:'Kitzel\u00adklaps',m:2,o:'tokoro',q:()=>(S.s.jkkitz||0)>7,g:'M19 3c-8 1-13 6-14 14l-2 4M19 3c1 7-3 12-11 12M9 12l5-4M8 9l1 3 3 1'}})}
Object.assign(LBT,{klauf:'Aufheben',klwurf:'Werfen',klab:'Hinunterspringen'});
Object.assign(SFX,{
 kork:()=>{tone(300,1100,.07,.45,'sine',0,.002);hiss(1500,.05,.5,1,500,.05);tone(900,220,.3,.22,'sine',.07,.005)},
 kitzel_:()=>{for(let i=0;i<5;i++)tone(900+i%2*260,1100+i%2*200,.05,.13,'triangle',i*.06,.004)},
 platt:()=>{hiss(260,.12,.7,1,120);tone(200,70,.12,.4,'triangle',0,.002);hiss(2200,.5,.12,2,900,.12)}});
SHARED.add(WEAR[30]=merge([ // Fingerhut
 [new T.CylinderGeometry(.3,.41,.52,26,6),p=>p.y<-.17?'#e9c46a':(sin(atan2(p.x,p.z)*13)*sin(p.y*46)>.35?'#8f99b3':'#cfd6e4'),M4(0,1.440,-.02)],[new T.SphereGeometry(.3,22,8,0,TAU,0,PI*.5),p=>sin(p.x*46)*sin(p.z*46)>.3?'#8f99b3':'#cfd6e4',M4(0,1.700,-.02,0,0,0,1,.5,1)],[new T.TorusGeometry(.41,.035,8,28),'#e9c46a',M4(0,1.190,-.02,PI/2)]]));

/** Schrumpft für so viele Sekunden. Läuft es schon, zählt die längere Zeit */
function schrumpfe(sek){const neu=!klein();P.klT=max(P.klT||0,now+sek);P.klW=0;P.klH=0;if(!neu)return;P.grT=0;P.grZ=1;SFX.kork();SFX.schrumpf();puff(P.x,P.y+.6,P.z,30,2.500,3);inc('jkklein');dirty=true;if((S.s.jkklein|0)<4)setTimeout(()=>{if(klein())toast('Springen lange halten: aufwärmen und wieder wachsen')},2600)}
/** Wieder gross. t: Satz dazu */
function kleinAus(t){if(!klein())return;P.klT=0;P.klW=0;P.pla=0;SFX.wachs();puff(P.x,P.y+.4,P.z,18,2.500,2);P.safe=max(P.safe||0,now+.8);if(t)toast(t)}
// Was winzig nicht geht: Fahrzeuge, Kostüm und Panzer. Wer trotzdem einsteigt, ist wieder gross
const kleinOk=m=>m<5||m===7||m===16||m>70&&!(m>82&&m<86);

// ───────── Kitzelklaps: Das Opfer spürt etwas und klapst sich selbst ─────────
const KZS=['Hihi! Wer war das?','Da krabbelt etwas!','Hatschi! Nein, doch nicht.','Eine Mücke? Im Schal?','Hör auf! Wer immer du bist!'];
function kitzeln(q,kette_){const o=q.o;if(now-(o.kzz??-99)<1.400)return true;o.kzn=now-(o.kzz??-99)<20?(o.kzn||0)+1:1;o.kzz=now;SFX.kitzel_();puff(q.x,q.y+.4,q.z,8,1,2);sag_(o,pick(KZS));
 const X=q.x,Y=q.y,Z=q.z;inc('jkkitz');gain(6);dirty=true;const a=Math.random()*TAU;setTimeout(()=>{q.hit(sin(a),cos(a));if(kette_||o.kzn>2){o.kzn=0;const r=ziele(X,Y,Z,4.500).find(r=>r.o!==o);if(r)setTimeout(()=>{r.hit(-sin(a),-cos(a));gain(8);toast('Weitergegeben! Der Nächste war es auch nicht.',1)},900)}},800);return true}
{const s=slapHit;slapHit=()=>{
 if(P.klTr&&klWirf())return;
 if(klein()){const q=ziele(P.x,P.y,P.z,1.700)[0];if(q&&kitzeln(q))return}
 else if(rk('kitzk')&&P.mode<3&&!P.tun&&Math.random()<rk('kitzk')*.1){const q=ziele(P.x,P.y,P.z,2.500)[0];if(q&&kitzeln(q,1))return}
 s()}}

// ───────── Eingegangen: Bauchplatsch in kaltes Wasser ─────────
{const e=enterWater;enterWater=()=>{const m=P.mode,vy=P.vy,n=rk('einge');e();if(!n||P.mode!==3||!(m===1||m===4&&vy<-3)||now<(P.eiC||0)||klein())return;P.eiC=now+90;schrumpfe([0,15,25,40][n]);toast('Zu kalt. Eingegangen!',1);
 if(n>2){let b=null,d=6;for(const r of remotes.values()){const l=hypot(r.x-P.x,r.z-P.z);if(l<d&&abs(r.y-P.y)<4){d=l;b=r}}if(b)act('klm',b.id)}}}

// ───────── Grosse heben Winzige auf und werfen sie ─────────
const KLRUF=['Klapswil, Telefon: «Ich bin gerade dran.» Beat Boarding legt auf.','Klapswil, Telefon: «Falsch verbunden. Aber schön, dass Sie anrufen.»','Klapswil, Telefon: Zöllner Zumstein hört nur Wasserrauschen. Er stempelt es ab.'];
Object.assign(SFX,{telef_:()=>{for(let i=0;i<8;i++)tone(i%2?880:740,i%2?880:740,.06,.16,'square',i*.07,.003)}});
const klNah=()=>{if(klein()||P.klTr||P.mode>1)return null;for(const r of remotes.values())if((r.grN||1)<.5&&(r.mode|0)<5&&!r.weg&&hypot(r.x-P.x,r.z-P.z)<1.500&&abs(r.y-P.y)<1.500)return r;return null};
function klWirf(){const id=P.klTr;P.klTr=0;const r=remotes.get(id);if(!r)return false;act('klw',id,r2(sin(P.yaw)),r2(cos(P.yaw)));SFX.whoosh();inc('klwurf');toast('Und weg.');return true}
{const c=context;context=()=>{if(play&&klein()&&P.klTg)return{t:'klab',f:()=>klLos(4)};if(play&&P.klTr)return{t:'klwurf',f:klWirf};const r=play&&klNah();return r?{t:'klauf',k:r.id,f:()=>{P.klTr=r.id;P.klTz=now+30;act('klh',r.id);SFX.up();toast('Klapsen: werfen')}}:c()}}
function klLos(v){P.klTg=0;P.mode=0;P.y+=.15;toAir(0);P.vy=v}
{const f=onEvent;onEvent=(e,by)=>{if(e[0]==='klh'){if(e[1]===NET.me&&by!==NET.me&&klein()&&P.mode<5&&remotes.has(by)){P.klTg=by;SFX.up();toast('Aufgehoben! Springen: hinunter',1)}return}
 if(e[0]==='klw'){if(e[1]===NET.me&&P.klTg===by){const x=num(e[2],-1,1),z=num(e[3],-1,1);klLos(9);P.vx=x*17;P.vz=z*17;P.safe=now+1;SFX.squawk();SFX.whoosh();inc('klflug')}return}
 if(e[0]==='klr'){if(play)toast(KLRUF[num(e[1],0,KLRUF.length-1)|0]);SFX.telef_();return}
 if(e[0]==='klm'){if(e[1]===NET.me&&by!==NET.me&&play&&P.mode<5&&!klein()){schrumpfe(30);toast('Mit eingegangen!',1)}return}f(e,by)}}
{const h=hitMe;hitMe=(dx,dz,pw,who)=>{if(klein()){pw*=1.700;P.klTg=0}h(dx,dz,pw,who)}}

function kleinTick(dt){
 if(!play)return;
 if(P.klTr&&(!remotes.has(P.klTr)||now>P.klTz||P.mode>4||klein()))P.klTr=0;
 if(!klein()){if(P.klT){P.klT=0;P.pla=0;P.klTg=0;SFX.wachs();SFX.plopp();puff(P.x,P.y+.4,P.z,18,2.500,2);toast('Plopp. Wieder normal.')}return}
 if(!kleinOk(P.mode)){kleinAus('Dafür bist du zu klein. Warst.');return}
 const r=P.klT-now;if(r<10&&!P.klW){P.klW=1;toast('Noch zehn Sekunden winzig')}
 // Springen lange halten wärmt auf
 P.klH=I.jump&&P.mode<5&&P.mode!==3?(P.klH||0)+dt:0;if(P.klH>1.600){kleinAus('Aufgewärmt. Wieder gross.');return}
 // Platt gelaufen: segeln wie eine Briefmarke
 if(P.pla>now&&P.mode===4)P.vy=max(P.vy,-.9);
 // Auf dem Kopf eines andern
 if(P.klTg){const q=remotes.get(P.klTg);if(!q||q.weg||P.mode>4||P.mode===2)P.klTg=0;else if(I.jump&&now-(P.klTs??=now)>.6){P.klTs=undefined;klLos(4)}else{P.mode=0;P.vx=P.vy=P.vz=P.sp=0;P.x=q.x;P.z=q.z;P.y=q.y+1.280*(q.gr||1);P.yaw=q.yaw||0;avatar.position.set(P.x,P.y,P.z)}}else P.klTs=undefined}
{const f=fernTick;fernTick=dt=>{f(dt);kleinTick(dt)}}

// ───────── Kino: Jede vierte Vorstellung ist die Fortsetzung. Leinwand: eine Briefmarke ─────────
{const f=film;film=t=>{if(!S.s.jkklfilm||floor(ck()/42)%4!==0||now-FILM.r<4){f(t);return}
 const x=FILM.x,u=t%42,tt=(s,y,z,c='#fff')=>{x.fillStyle=c;x.font=z+'px "Lilita One",sans-serif';x.textAlign='center';x.fillText(s,320,y,600)};x.fillStyle='#14182b';x.fillRect(0,0,640,300);
 x.fillStyle='#fffdf6';for(let i=0;i<8;i++)for(let j=0;j<6;j++)if(i%7===0||j%5===0){x.beginPath();x.arc(292+i*8,120+j*8,4,0,TAU);x.fill()}x.fillRect(290,118,60,44);x.fillStyle='#8fc8e8';x.fillRect(296,124,48,32);x.fillStyle='#1b2440';const k=(u*1.300)%8;x.beginPath();x.ellipse(300+k*5,150-abs(sin(u*5))*4,3,4.500,0,0,TAU);x.fill();x.fillStyle='#d8322f';x.fillRect(330,130,10,26);
 if(u<8)tt('DER KLEINE FILM',70,50,'#ffc22e');else if(u<20)tt('«Bitte aufrücken. Noch näher.»',230,26);else if(u<32)tt('«Ich glaube, das ist der Held.»',230,26);else tt('Alle Schauspieler waren echt.',230,30,'#ffc22e');FILM.tx.needsUpdate=true}}
// ───────── Fernbedienung im Iglu: Belohnung für alle 40 Knöpfe des stillen Örtchens ─────────
LBT.klfern='Fernbedienung drücken';
const klVoll=()=>S.o1===1048575&&S.o2===1048575;
{const c=context;context=()=>{const r=c();return !r&&play&&P.mode<2&&klVoll()&&nD()<2.600?{t:'klfern',f:klFern}:r}}
function klFern(){SFX.piep();const k=floor(Math.random()*7);if(k===0){SFX.jodel();toast('Alphorn aus der Wand.')}else if(k===1){P.y+=.1;toAir(0);P.vy=13;SFX.wupp();toast('Schleudersitz, Heimversion.')}else if(k===2){act('klr',floor(Math.random()*KLRUF.length))}else if(k===3){confetti(P.x,P.y+2,P.z,40);SFX.juhu();toast('Applaus. Woher, ist unklar.')}else if(k===4){puff(P.x,P.y+1,P.z,40,5,3);SFX.whoosh();toast('Föhn, Stufe elf.')}else if(k===5){schrumpfe(20);toast('Falsche Taste. Oder die richtige.')}else toast('Nichts. Die Stimme bedankt sich.')}
const DISC_KL=['jkklein','jkkitz','jkhutf','jkschuh','jkplatt','jkrechen','jkschwamm','jkmuenz','jkschicht','jkroll','jkpaus1','jkklo','jkklo40','jkschleu','jkernte','jkrodeo','klflug','jkklfilm'].map(k=>()=>S.s[k]);
if(window.__test)Object.assign(window.__test,{klT:{schrumpfe,kleinAus,klein,ziele:(...a)=>ziele(...a)}});
