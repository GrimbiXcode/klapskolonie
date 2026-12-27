// ═════════ E-Trottis: stehen im Weg, klingeln, verfolgen. Dazu das Putschauto auf der Flucht ═════════
Object.assign(SFX,{
 klingel:()=>{for(const a of[0,.13,.26])for(const f of[2350,3140])tone(f,f*.995,.22,.09,'sine',a,.002)},
 talarm:()=>{for(let i=0;i<7;i++)tone(i%2?880:1180,i%2?880:1180,.13,.09,'square',i*.16,.004)},
 trjing:()=>{[784,988,1175,1568].forEach((f,i)=>tone(f,f,.13,.09,'triangle',i*.09,.004))}});
SPRU.e=['Platz da!','Ist eh ein Veloweg!','Ich darf das!','Helm? Zerstört die Frisur.','Sorry! Nicht sorry!','Ich hab gleich eine Sitzung!','Bremsen kostet extra!'];
const TRH_=.24,ETRG=(()=>{const N='#7dff3a',D='#22222a';return merge([[RBX(.3,.08,1.15),D,M4(0,.19,-.05)],[RBX(.26,.02,.95),N,M4(0,.235,-.08)],...[-.62,.62].map(z=>[new T.TorusGeometry(.12,.045,8,18),'#15151c',M4(0,.16,z,0,PI/2)]),...[-.62,.62].map(z=>[cyl(.07,.07,.07,12),'#c7cedd',M4(0,.16,z,0,0,PI/2)]),[RBX(.17,.04,.34),N,M4(0,.33,-.6,.15)],[cyl(.04,.045,1.02,10),N,M4(0,.7,.51,-.14)],[cyl(.024,.024,.66,8),D,M4(0,1.2,.44,0,0,PI/2)],...[-1,1].map(s=>[cyl(.034,.034,.15,8),N,M4(s*.29,1.2,.44,0,0,PI/2)]),[RBX(.17,.12,.05),'#fff',M4(0,1.13,.51,-.14)],[sph(8,6),hdr(4,3.8,2.5),M4(0,1.03,.56,0,0,0,.055)],[sph(8,6),hdr(4,.3,.2),M4(0,.3,-.76,0,0,0,.04)]])})();SHARED.add(ETRG);
// Abgabezone beim Bahnhof. Nur hier endet eine Fahrt freiwillig
const TZO=[79,552.5,3.2],trZone=(x,z)=>abs(x-TZO[0])<TZO[2]&&abs(z-TZO[1])<2.2;
bau(()=>{kFrame(TZO[0],LY,TZO[1],0);kBox(0,.03,0,6.4,.05,4.4,'#7dff3a',0);kBox(0,.05,0,6,.05,4,'#3a4260',0);for(const s of[-1,1])kBox(s*3,0,-2.3,.14,2.6,.14,'#22222a',2)},HFM,LAG);
{const t=textP('TROTTI-ABGABE',6.2,.9,'#7dff3a','#22222a',.7);t.position.set(TZO[0],LY+2.3,TZO[1]-2.2);LAG.add(t);const u=textP('Alle anderen Orte kosten extra.',6.2,.45,'#22222a','#fff',.66);u.position.set(TZO[0],LY+1.62,TZO[1]-2.2);LAG.add(u)}
// Abgestellt, wo sie am meisten stören: vor Türen und mitten auf dem Weg
const TROT=(()=>{const tuer=(k,a=0)=>{const h=hTyp(k);return[...hsW(h,a,h.t/2+1.5),h.w+1.2]};
 return[tuer('polizei'),tuer('baeck',.5),tuer('coiff',-.4),tuer('museum'),tuer('rathaus',.6),tuer('post'),tuer('hotel',-.5),tuer('kino'),tuer('markt',.4),tuer('fondue'),[-2.4,547,.4],[-1.3,548.2,1.9],[.2,547.4,-.7],[2.2,518,2.6],[-2.3,652,.9],[2.6,690,-1.2],[-88,703,.5],[-87,704.5,2.2],[-258,692,.4],[-257.200,722.5,1.8],[-352,684,-.6]].map(([x,z,yaw],i)=>{const g=mesh(ETRG,HFM);LAF.add(g);return{i,g,x,z,y:HS(x,z),yaw,x0:x,z0:z,yaw0:yaw,x1:x,z1:z,um:0,ud:1,al:0,ah:0,by:null,jg:null,jt:0,kl:0,sa:i*1.7,cd:0,ko:0}})})();
const TSPR=['Miet mich!','Nur 1 Fisch zum Entsperren!','Dein Fahrstil vermisst dich!','Heute 3 % Rabatt!','Ich steh hier richtig.','Hast du unsere App schon?','Du bist seit 0 Minuten nicht gefahren!'],
 TNAG=['Fahrt nicht beendet!','Bitte bewerte deine Fahrt!','Die Uhr läuft weiter!','Bitte Foto vom Trotti machen!','Du hast mich FALSCH parkiert!','Komm zurück! Ich hab noch 4 % Akku!'],
 TNER=['Bitte setz einen Helm auf. Auch als Pinguin.','Neue AGB. Durch Weiterfahren stimmst du zu.','Gefällt dir die Fahrt? 1 bis 5 Fische!','Tarif geändert: ab jetzt doppelt.','Dein Abo «Trotti Plus» verlängert sich.','In 80 Metern: nichts.'];
const trAlarm=t=>{t.al=now+5.5;t.ah=0},trUm=(t,dx,dz,n=0)=>{if(!t||t.by||t.um>now)return;t.um=now+16;t.ud=sign(dx*cos(t.yaw)-dz*sin(t.yaw))||1;t.jg=null;trAlarm(t);sfxAt('dumpf',t.x,t.z,50,.8);puff(t.x,t.y+.3,t.z,8,2,2);
 if(n<8)setTimeout(()=>{for(const q of TROT)if(q!==t&&!(q.um>now)&&hypot(q.x-t.x,q.z-t.z)<2.3)trUm(q,q.x-t.x,q.z-t.z,n+1)},260)};
function trotSlap(hit){let b=null,bd=9;for(const t of TROT)if(!t.by&&!(t.um>now)&&hit(t.x,t.z,2.3,t.y)){const d=hypot(t.x-P.x,t.z-P.z);if(d<bd){bd=d;b=t}}if(!b)return false;
 SFX.slap();if(b.jg===NET.me&&++b.kl<3){toast(b.kl+' von 3');trAlarm(b);return true}
 if(b.jg===NET.me){act('lte',b.i);toast('Fahrt beendet. 4 Fische 90.',1);gain(20);inc('ltaus')}act('ltu',b.i,r2(sin(P.yaw)),r2(cos(P.yaw)));inc('ltkip');gain(3);fahnd(1,6);return true}
// Mieten: erst durch die App quälen
// Jede Seite: Titel, Text, richtiger Knopf, falscher Knopf, Antwort auf den falschen
const TAPP=[
 ['Willkommen!','Schön, dass du da bist. Es dauert nur drei kurze Schritte.','Los gehts','Lieber laufen','Laufen ist in dieser Zone nicht verfügbar.'],
 ['AGB','84 Seiten. Wir haben sie für dich zusammengefasst: Du bist schuld.','Gelesen','Zuerst lesen','Das Dokument ist nur per Fax erhältlich.'],
 ['Cookies','312 Partner möchten wissen, wie du watschelst.','Alle annehmen','Ablehnen','Ablehnen ist in deinem Land nicht verfügbar.'],
 ['Standort','Dürfen wir wissen, wo du bist? Auch im Schlaf?','Immer teilen','Nie','Zu spät. Du stehst neben einem Trotti in Klapswil.'],
 ['AGB geändert','Während du die Cookies angenommen hast, kamen 12 Seiten dazu.','Auch gelesen','Schon wieder?','Ja. Schon wieder.'],
 ['Newsletter','Trotti-Tipps, zweimal täglich. Auch sonntags.','Abonnieren','Nein danke','Danke! Wir fragen gleich nochmals.'],
 ['Trotti Plus','Sieben Tage gratis. Danach nicht mehr. Kündbar per Brieftaube.','Gratis testen','Überspringen','Überspringen gibt es nur mit Trotti Plus.'],
 ['Sicherheitsfrage','Bist du ein Roboter?','Nein','Piep','Roboter fahren bei uns zum halben Preis. Leider warst du nicht überzeugend.'],
 ['Fast geschafft!','Wie gefällt dir die App bisher?','Fünf Fische','Ein Fisch','Diese Bewertung gibt es leider nicht.'],
 ['Bereit','Wirklich, wirklich losfahren?','Losfahren!','Von vorne','']];
// Sechs Plätze für die Knöpfe. Der richtige liegt nie zweimal am gleichen Ort
let trA=null;
function trotCtx(d){for(const t of TROT)if(!t.by&&!(t.um>now)&&t.jg!==NET.me&&abs(t.y-P.y)<1.5&&d(t.x,t.z)<1.9)return{t:'trot',k:t.i*10,l:'Trotti mieten',f:()=>trotApp(t)};return null}
function trotApp(t){trA={t,n:0,o:-1};open_('trapp');trotSeite();SFX.piep()}
function trotSeite(m=''){const A=trA,q=TAPP[A.n],frei=[0,1,2,3,4,5].filter(i=>i!==A.o),o=pick(frei),f=pick(frei.filter(i=>i!==o)),ort=(b,i)=>{const x=i%2*100,y=(i>>1)*50;b.style.cssText=`left:${x}%;top:${y}%;transform:translate(-${x}%,-${y}%)`};A.o=o;
 setT('trs',`Schritt ${A.n+1} von ${A.n<3?3:A.n<6?6:TAPP.length}`);setT('trt',q[0]);setT('trx',q[1]);setT('trgo',q[2]);setT('trno',q[3]);setT('trm',m);ort($('trgo'),o);ort($('trno'),f);document.activeElement?.blur?.()}
$('trno').onclick=()=>{const A=trA;if(!A)return;SFX.no();if(A.n===TAPP.length-1){A.n=0;trotSeite('Gerne! Nochmals von vorne.')}else trotSeite(TAPP[A.n][4])};
$('trgo').onclick=()=>{const A=trA;if(!A)return;if(++A.n<TAPP.length){SFX.piep();trotSeite();return}const t=A.t;trA=null;dlgZu();if(t.by||t.um>now||P.mode>1||hypot(t.x-P.x,t.z-P.z)>4){toast('Das Trotti ist schon weg. Danke für deine Daten!');SFX.no();return}trotLos(t)};
function trotLos(t){act('ltn',t.i);P.mode=70;P.fv=P.fy=P.bvx_=P.bvz_=0;P.x=t.x;P.z=t.z;P.yaw=t.yaw;P.y=t.y+TRH_;P.roll=P.pitch=0;P.tro={i:t.i,akku:1,n:now+7,lang:0,p:0,q:0,x0:P.x,z0:P.z};SFX.trjing();inc('ltrot');toast('F klingelt. Abgeben beim Bahnhof. Nur dort.')}
// Fahren am Boden, für Trotti und ausgebüxtes Putschauto. Gibt 'wand', 'nass' oder '' zurück
function fahrFrei(dt,mv,wx,wz,o){let was='';
 if(mv){const d=adiff(atan2(wx,wz),P.yaw);P.yaw+=clamp(d,-o.lenk*dt,o.lenk*dt);P.fv=lerp(P.fv,o.vmax*mv*max(.25,cos(d)),1-exp(-dt*o.zug))}else P.fv*=exp(-dt*1.3);
 if(P.fv>o.vmax)P.fv=lerp(P.fv,o.vmax,1-exp(-dt*5));const f=exp(-dt*4);P.bvx_=(P.bvx_||0)*f;P.bvz_=(P.bvz_||0)*f;P.vx=sin(P.yaw)*P.fv+P.bvx_;P.vz=cos(P.yaw)*P.fv+P.bvz_;
 for(let k=0;k<2;k++){const y0=P.y-o.hoch,nx=P.x+P.vx*dt/2,nz=P.z+P.vz*dt/2,q={x:nx,y:y0+.1,z:nz,vx:P.vx,vz:P.vz};aCollide(q,o.r,1);const h=gl(q.x,q.z,y0+.1);
  if(h-y0>.8||hypot(q.x-nx,q.z-nz)>.05&&abs(P.fv)>3){const v=abs(P.fv);if(h-y0<=.8){P.x=q.x;P.z=q.z}if(!was&&v>3){was='wand';P.wv_=v;P.bvx_=-P.vx*.55;P.bvz_=-P.vz*.55;P.fv*=-.15}break}
  P.x=q.x;P.z=q.z}
 bound(P);const h=gl(P.x,P.z,P.y-o.hoch+.1);if(P.y-o.hoch>h+.12){P.fy=(P.fy||0)-20*dt;P.y=max(h+o.hoch,P.y+P.fy*dt)}else{P.fy=0;P.y=h+o.hoch}
 const e=.8,a=gl(P.x+sin(P.yaw)*e,P.z+cos(P.yaw)*e,P.y),b=gl(P.x-sin(P.yaw)*e,P.z-cos(P.yaw)*e,P.y);P.pitch=0;P.sp=abs(P.fv);if(h<-.45&&!dry(P.x,P.y,P.z))was='nass';
 if(P.sp>5)for(const o of LEU_S)if(o.h<0&&!(o.fl>now)&&o.k!=='k'&&abs(o.y-P.y)<2&&hypot(o.x-P.x,o.z-P.z)<1.6){o.fl=now+.3;act('lsk',o.i,Math.random()<.65?5:2,r2(sin(P.yaw)),r2(cos(P.yaw)));shake=max(shake,.2);kette('Fahrerflucht');fahnd(1,14)}
 return was}
function trotAb(jagt,x=P.x,z=P.z,yaw=P.yaw){const R=P.tro;if(!R)return;P.tro=null;const zo=trZone(x,z);act('ltp',R.i,r2(x),r2(z),r2(yaw%TAU),jagt&&!zo?1:0);const w=hypot(x-R.x0,z-R.z0);
 if(zo){toast('Fahrt beendet. Danke für nichts!',1);gain(20+min(60,round(w/4)));inc('ltzon')}else if(jagt)toast('Fahrt nicht beendet! Das Trotti kommt mit.')}
function trotRide(dt,mv,wx,wz){const R=P.tro;if(!R){P.mode=0;return}
 const lang=R.lang>now,w=fahrFrei(dt,mv,wx,wz,{lenk:3.6,vmax:lang?2.4:15.5*(S.en<=0?.7:1),zug:1.7,hoch:TRH_,r:.45});P.pitch=0;if(mv)R.akku-=dt/70;
 if(lang&&now>R.p){R.p=now+.55;SFX.piep()}else if(!lang&&R.akku<.2&&now>R.p){R.p=now+1.6;SFX.piep()}
 if(now>R.n){R.n=now+8+Math.random()*5;if(R.q++%3===0){R.lang=now+3.2;toast('Langsamfahrzone. 3 km/h.');SFX.no()}else{toast(pick(TNER));SFX.trjing()}}
 if(w==='nass'){trotAb(0);P.mode=4;toAir(1.2);P.vy=5;return}
 if(w==='wand'&&P.wv_>8.5){trotAb(0);act('ltu',R.i,1,0);P.mode=2;P.flatT=1.1;P.vx=-sin(P.yaw)*4;P.vz=-cos(P.yaw)*4;P.vy=5;P.y+=.2;P.safe=now+1.5;shake=.6;SFX.dumpf();toast('Airbag nicht im Abo enthalten.');return}
 if(w==='wand')SFX.dumpf();
 if(R.akku<=0){toast('Akku leer. Bitte schieben.',1);SFX.brr?.();trotAb(0);P.mode=0;toAir(0);P.vy=5;return}
 if(I.jp){trotAb(1);const v=P.fv;toAir(0);P.vx=sin(P.yaw)*v*.7;P.vz=cos(P.yaw)*v*.7;P.vy=6.5;P.safe=now+1.5}}
// ── Putschauto: dreimal kräftig an dieselbe Stelle der Bande, dann bricht es aus ──
function bandeHau(a,q,v){if(v<6||zsIn(3))return false;const B=P.ban,pos=a==='x'?P.z:P.x;if(!B||B.a!==a||B.q!==q||abs(B.p-pos)>3.2||now-B.t>9)P.ban={a,q,p:pos,n:1,t:now};else if(now-B.t>.5){B.n++;B.t=now;B.p=pos}else return false;
 const n=P.ban.n;puff(P.x,P.y+.3,P.z,6+n*6,3,3);if(n===1)toast('Die Bande wackelt …');else if(n===2){toast('Es knackt! Nochmals, genau hier!');SFX.stone()}
 if(n<3)return false;const dx=a==='x'?q:0,dz=a==='z'?q:0;P.ban=null;P.frei=1;P.yaw=atan2(dx,dz);if(a==='x')P.x=CHA[0]+q*(CHA[2]/2+2);else P.z=CHA[1]+q*(CHA[3]/2+2);P.y=LY+1.5;P.fy=3;P.fv=13;P.bvx_=P.bvz_=0;P.vx=dx*13;P.vz=dz*13;P.fn=now+9;act('lpa',r2(P.x),r2(P.z));shake=.7;inc('lflucht');gain(35);toast('Ausgebrochen!',1);toast('Das Putschauto gehört jetzt dir. F hupt.');fahnd(1,16);return true}
function autoFrei(dt,mv,wx,wz){const w=fahrFrei(dt,mv,wx,wz,{lenk:2.9,vmax:18,zug:1.3,hoch:.5,r:1.05});if(P.sp>7&&Math.random()<dt*14)puff(P.x-sin(P.yaw)*1.2,P.y-.2,P.z-cos(P.yaw)*1.2,1,1,1);
 if(w==='wand'){SFX.dumpf();shake=max(shake,.3);inc('lputsch');puff(P.x,P.y+.2,P.z,8,3,3)}
 for(const t of TROT)if(!t.by&&!(t.um>now)&&hypot(t.x-P.x,t.z-P.z)<1.7&&P.sp>3){t.um=now+.4;act('ltu',t.i,r2(sin(P.yaw)),r2(cos(P.yaw)));gain(4);kette('Trotti-Kegeln')}
 for(const r of remotes.values()){const dx=P.x-r.x,dz=P.z-r.z,d=hypot(dx,dz);if(r.mode===38&&d>.05&&d<2.05&&abs(r.y-P.y)<1.5){P.bvx_+=dx/d*7;P.bvz_+=dz/d*7;P.fv*=.5;SFX.dumpf()}}
 if(now>P.fn){P.fn=now+25;sag_(LEU_S.find(o=>o.a==='auto'),'Mein Auto!')}
 if(w==='nass'||I.jp){P.frei=0;puff(P.x,P.y,P.z,16,3,3);const v=P.fv;toAir(v>9?1.2:0);P.vx=sin(P.yaw)*v*.7;P.vz=cos(P.yaw)*v*.7;P.vy=7;P.safe=now+1.5;if(w==='nass')toast('Putschautos schwimmen nicht.')}}
// Klaps-Taste am Lenker
function fahrHupe(){const m=P.mode;if(m!==70&&m!==38)return false;if(P.slapCd<=0){P.slapCd=.45;if(m===70){act('ltk',r2(P.x),r2(P.z));inc('ltkli')}else act('hupe',r2(P.x),r2(P.z))}return true}
// ── Raser: fünf Leute, die auf dem Trottoir nicht bremsen ──
const RASER=[0,1,3,9,7].map((weg,n)=>{const o=neuL('e',0,0,LY,0,{weg,v:6.2+n*.35,eig:raserEig}),z=zielS(o,ck());o.x=z.x;o.z=z.z;o.y=HS(z.x,z.z);o.tg=mesh(ETRG,HFM);LAF.add(o.tg);o.kt=0;o.nt=0;return o});
function raserEig(o,dt){const q=zielS(o,ck());let x=q.x,z=q.z;const d0=hypot(x-o.x,z-o.z),dx=P.x-o.x,dz=P.z-o.z,d=hypot(dx,dz),s=sin(o.yaw),c=cos(o.yaw),nah=play&&d<11&&abs(P.y-o.y)<2&&!zsRuhe(),vor=dx*s+dz*c;
 if(d0>45||SPRG.n){o.x=x;o.z=z}if(nah&&vor>0&&P.mode<5&&!q.p&&hypot(P.x-x,P.z-z)<6){x=lerp(x,P.x,.75);z=lerp(z,P.z,.75)} // zieht dir absichtlich vor die Füsse
 if(hypot(x-o.x,z-o.z)>.25)geh(o,x,z,min(13,o.v*.95+d0*.7),dt);const v=o.sp;o.sp=0;o.y=lerp(o.y,HS(o.x,o.z)+.24,min(1,dt*12));
 if(nah&&now>o.kt){o.kt=now+1.7+Math.random()*1.6;sfxAt('klingel',o.x,o.z,45)}
 if(play&&d<1.25&&v>3&&abs(P.y-o.y)<1.4&&P.mode<5&&!(P.safe>now)){hitMe(s,c,11,'E-Trotti');P.vy=6;inc('ltop');sag_(o,pick(['Augen auf!','Das zahlt deine Versicherung!','Hab geklingelt!']));sfxAt('klingel',o.x,o.z,45)}
 if(now>o.nt){o.nt=now+.4;for(const q of LEU_S)if(q!==o&&q.h<0&&'wkp'.includes(q.k)&&!(q.fl>now)&&!(q.re+3>now)&&hypot(q.x-o.x,q.z-o.z)<1.5){q.re=now;q.rn=now+1.8;q.rx=o;if(Math.random()<.5)sag_(q,pick(['TROT-TOIR! Nicht TROTTI-NOIR!','He! Rüpel!','Früher hatten wir Beine!','Das melde ich!']));break}}
 return{buch:1,hop:v>1?0:abs(sin(now*3))*.03}}
// ── Ereignisse für alle ──
function trotEv(e,by){const[k,a,b,c,d,f]=e;if(typeof k!=='string'||!/^(lt[nupemk]|lpa)$/.test(k))return false;const t=TROT[num(a,0,TROT.length-1)|0];
 if(k==='ltn'){if(!t.by){t.by=by;t.bt=now;t.jg=null;t.um=0}}
 else if(k==='ltp'){t.by=null;t.x=t.x1=num(b,-183,183);t.z=t.z1=num(c,170,1260);t.y=HS(t.x,t.z);t.yaw=num(d,-9,9);t.um=0;t.cd=now+1.5;t.kl=0;t.ko=now+90;t.jg=f===1?by:null;t.jt=now+50;t.hk=now+3}
 else if(k==='ltm'){if(t.jg===by&&by!==NET.me){t.x1=num(b,-183,183);t.z1=num(c,170,1260)}}
 else if(k==='ltu')trUm(t,num(b,-1,1),num(c,-1,1));
 else if(k==='lte'){t.jg=null;t.ko=now+20;sfxAt('trjing',t.x,t.z,40);puff(t.x,t.y+.8,t.z,12,2,3)}
 else if(k==='ltk'){const x=num(a,-300,570),z=num(b,-560,1260);sfxAt('klingel',x,z,60,1.2);let n=0;for(const o of LEU_S)if(o.h<0&&n<2&&!(o.fl>now)&&o.k!=='e'&&hypot(o.x-x,o.z-z)<8&&!(o.re+4>now)){n++;o.re=now;o.rn=now+2;o.rx={x,z};if(Math.random()<.6)sag_(o,pick(['Jaja, ich gehe ja!','Kling dich selber!','Ein Pinguin auf dem Trotti. Jetzt ist genug.']))}}
 else{const x=num(a,-183,183),z=num(b,345,860);sfxAt('bumm',x,z,110);sfxAt('dumpf',x,z,80);puff(x,LY+.8,z,50,6,6);const o=LEU_S.find(o=>o.a==='auto');if(o){o.re=now;o.rn=now+3;sag_(o,'Der haut ab! Mit unserem Auto!')}}
 return true}
let trSend=0;
function trotTick(dt){const cx=cam.position.x,cz=cam.position.z;if(P.tro&&P.mode!==70)trotAb(0);if(P.frei&&P.mode!==38)P.frei=0;
 for(const o of RASER){o.tg.visible=o.r.g.visible&&!(o.fl>now&&o.fk===2);if(!o.tg.visible)continue;if(o.fl>now){if(!o.lg){o.lg=1;o.tg.position.set(o.fx,HS(o.fx,o.fz)+.12,o.fz);o.tg.rotation.set(0,o.yaw,1.45)}}else{o.lg=0;o.tg.position.set(o.x,o.y-.24,o.z);o.tg.rotation.set(0,o.yaw,0)}}
 for(const t of TROT){
  if(t.by){const r=t.by===NET.me?P:remotes.get(t.by);if((!r||r.mode!==70)&&now-t.bt>4){t.by=null;t.x=t.x1=t.x0;t.z=t.z1=t.z0;t.yaw=t.yaw0;t.y=HS(t.x,t.z)}t.g.visible=false;continue}
  const D=hypot(t.x-cx,t.z-cz);t.g.visible=D<110;const dx=P.x-t.x,dz=P.z-t.z,d=hypot(dx,dz),liegt=t.um>now;
  if(t.jg){if(t.jg===NET.me){ // läuft dem letzten Mieter nach und will bewertet werden
    if(!play||now>t.jt||d>70||P.z<LZW||P.mode===70){act('lte',t.i);if(play&&now>t.jt)toast('Das Trotti gibt auf. Ein Stern.')}
    else{const o={x:t.x,z:t.z,y:t.y+.1,vx:0,vz:0};if(d>1.1){const v=min(5.6,1.5+d)*dt;o.x+=dx/d*v;o.z+=dz/d*v;aCollide(o,.4,1);t.x=o.x;t.z=o.z;t.yaw+=adiff(atan2(dx,dz),t.yaw)*min(1,dt*7)}
     if(d<1.35&&now>t.hk&&P.mode<2&&!(P.safe>now)){t.hk=now+7;hitMe(dx/(d||1),dz/(d||1),5,'Trotti in den Hacken')}
     if(now>trSend){trSend=now+.7;act('ltm',t.i,r2(t.x),r2(t.z))}
     if(now>t.sa){t.sa=now+3.4;sag_(t,pick(TNAG),1.5);sfxAt('talarm',t.x,t.z,45,.7)}}}
   else{const k=1-exp(-dt*4),x=lerp(t.x,t.x1,k),z=lerp(t.z,t.z1,k);if(hypot(x-t.x,z-t.z)>.01)t.yaw=atan2(x-t.x,z-t.z);t.x=x;t.z=z;if(!remotes.has(t.jg)||now>t.jt+3)t.jg=null}
   t.y=lerp(t.y,gl(t.x,t.z,t.y+.3),min(1,dt*12))}
  else if(t.ko&&now>t.ko&&!liegt&&d>25){t.ko=0;t.x=t.x1=t.x0;t.z=t.z1=t.z0;t.yaw=t.yaw0;t.y=HS(t.x,t.z)}
  if(!t.g.visible)continue;const al=t.al>now;if(al&&now>t.ah){t.ah=now+1.25;sfxAt('talarm',t.x,t.z,55,.8);if(Math.random()<.45)sag_(t,pick(['DIEBSTAHL! DIEBSTAHL!','Ich ruf die Zentrale!','AUA! Mein Display!','ALARM! ALARM!']),1.3)}
  const k=liegt?min(1,(16-(t.um-now))*4)*min(1,(t.um-now)*3):0;t.g.position.set(t.x,t.y+.1*k+(al&&!liegt?abs(sin(now*30))*.04:0),t.z);t.g.rotation.set(0,t.yaw+(al?sin(now*34)*.05:0),-t.ud*1.42*k,'YXZ');
  if(!play||liegt||t.jg)continue;
  // anquatschen und im Weg stehen
  if(d<7&&now>t.sa&&abs(P.y-t.y)<2&&P.mode<5&&now>LGE.t){LGE.t=now+2.8;t.sa=now+15+Math.random()*12;sag_(t,pick(TSPR),1.5);sfxAt('trjing',t.x,t.z,30)}
  if(d<.75&&P.mode<2&&P.sp>2.8&&abs(P.y-t.y)<.8&&now>t.cd&&!(P.safe>now)){t.cd=now+3;act('ltu',t.i,r2(dx?-dx/d:0),r2(dz?-dz/d:1));hitMe(sin(P.yaw),cos(P.yaw),4,'Trotti im Weg');inc('ltstol')}}}
const DISC_T=['ltrot','ltkip','ltzon','ltaus','lflucht','fluk','fball','fsau','fwurst','fwerk','frad'].map(k=>()=>S.s[k]);
