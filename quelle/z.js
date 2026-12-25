// ═════════ Strand: Geschichte, Fähigkeiten, Surfen, Jetski, Rollschuhe, Haialarm, Volleyball ═════════
Object.assign(SK,{
 creme:{b:6,n:'Sonnen\u00adcreme',m:3,g:'M8 9h8l-1 12H9zM10 9V5h4v4M10 14h4M4 4l2 2M20 4l-2 2'},
 tuch:{b:6,n:'Tuchtrick',m:3,r:'creme',g:'M5 4h14v13c-2 2-3-1-5 1s-3-1-5 1-3-1-4-1zM5 8h14M5 12h14'},
 burg:{b:6,n:'Burgen\u00adbau',m:3,r:'tuch',g:'M4 21V9h3v3h3V9h4v3h3V9h3v12zM10 21v-4h4v4M12 9V3l5 2-5 2'},
 roll:{b:6,n:'Rollen\u00adkunst',m:3,r:'burg',g:'M7 3v11h11c0-3-3-4-6-4V3zM8 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0'},
 surf:{b:6,n:'Wellen\u00adreiter',m:3,r:'roll',g:'M2 18c5 0 7-3 8-7 1-5 6-7 11-5-4 0-6 2-5 5 1 2 3 2 5 1M3 21h18'},
 schme:{b:6,n:'Schmetter\u00adball',m:2,r:'surf',g:'M12 12m-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0M12 4c-3 5-1 9 0 8s6-1 8 1M12 12c-2 3-5 4-7 3'},
 jet:{b:6,n:'Vollgas',m:2,r:'schme',g:'M2 15h15l4-4-7-1-3-4H9l2 4-6 2zM3 19c2-1 4-1 6 0s4 1 6 0 4-1 6 0'},
 hai:{b:6,n:'Haifisch',m:2,r:'jet',g:'M4 17c4-1 6-6 6-13 5 3 8 8 8 13M2 20c3-2 5-2 8 0 3-2 5-2 8 0 1-1 3-1 4-1'}});
BR.push('Strand');ORTZ.strand='M12 21V8M4 9c2-5 14-5 16 0-3-1-5-1-8 0-3-1-5-1-8 0zM3 21h18';
{const s=k=>S.s[k]||0,q={creme:()=>s('strand'),tuch:()=>s('stuch'),burg:()=>s('sburg')||s('szer'),roll:()=>s('sroll'),surf:()=>s('swell0'),schme:()=>s('svb'),jet:()=>s('sjet'),hai:()=>s('shai')};for(const k in q){SK[k].o='strand';SK[k].q=q[k]}}
Object.assign(SFX,{
 pfiff:()=>{for(const a of[0,.17])for(let i=0;i<5;i++)tone(2500+(i%2)*170,2620,.035,.13,'square',a+i*.028,.004);hiss(3600,.3,.1,3,3300)},
 sirene:()=>{for(let i=0;i<3;i++)vox([300,620,300],1.15,.3,{fo:[[600,1.2,1],[1300,2,.5]],type:'sawtooth',at:i*1.15,a:.08})},
 quietsch:()=>{const r=rnd(.9,1.15);tone(620*r,1350*r,.09,.16,'triangle',0,.01);tone(1200*r,560*r,.13,.13,'triangle',.1,.01)},
 plopp:()=>{tone(260,640,.08,.3,'sine',0,.004);hiss(900,.06,.2,1,500)},
 trommel:()=>{const n=TRO;MAL(n,0,.10,.5);tone(n*2,n*2,.25,.05,'sine')}});let TRO=440;
Object.assign(P,{tu:0,gl:0,glT:0,fa:0,bd:0,rol:0,hz:0,sw:null,fr3:0});
const swimS=()=>strand()&&(P.mode===3||P.mode===0&&P.y<.1||P.mode===32||P.mode===28),strand=()=>inL(P.x,P.z),amS=()=>P.z>150;

// ───────── Sprechen: kurze Sätze, E oder Antippen blättert ─────────
const SPR={l:[],i:0,t:0,n:'',f:null},sprE=$('spr');
function rede(n,l,f){SPR.l=l;SPR.i=-1;SPR.n=n;SPR.f=f||null;weiter()}
function weiter(){SPR.i++;if(SPR.i>=SPR.l.length){sprE.hidden=true;SPR.l=[];const f=SPR.f;SPR.f=null;f&&f();return}const t=SPR.l[SPR.i];sprE.hidden=false;sprE.children[0].textContent=SPR.n;sprE.children[1].textContent=t;SPR.t=now+2.6+t.length*.062;if(SPR.n==='Pasqual')SFX.oerk();else SFX.murmel()}
sprE.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();weiter()});

// ───────── Die Geschichte: Pasqual will seinen Strand zurück ─────────
// k: Zähler in S.s, n: wie oft, o: Ziel auf der Karte. Der Stand steht in S.ka (Kapitel) und S.kb (Zähler zu Beginn).
const KAP=[
 {t:'Flaschenpost',o:()=>PASQ},
 {t:'Ein Platz an der Sonne',k:'spt',n:1,o:()=>LIEG[7]&&[LIEG[7].x,LIEG[7].z],a:['Ein Pinguin! Hier! Schnell, duck dich hinter den Strandkorb.','Ich bin Pasqual. Früher war das unser Strand. Die ganze Sandkolonie lag hier, Bauch an Bauch.','Dann kamen das Kurhaus, die Liegetücher und Frau Zwicky mit ihren Tafeln.','Ich bin der Letzte. Und ich liege seit dreissig Jahren auf nacktem Sand.','Bring mir ein Badetuch. Zieh kräftig, dann merken sie es erst, wenn du weg bist.'],h:'Bring Pasqual ein Badetuch.'},
 {t:'Die Klapskur',k:'sruck',n:5,o:()=>[-10,254],a:['Oh. Weich. Und es riecht nach Kokosnuss.','Weisst du, warum der Ort Bad Klaps heisst? Wegen uns!','Die Gäste kamen von weit her, um sich von Pinguinen den Rücken klapsen zu lassen. Gegen alles.','Erinnere sie daran. Fünf Rücken. Mit Gefühl. Oder ohne.'],h:'Klapse fünf Sonnenbadenden auf den Rücken.'},
 {t:'Eine Kugel Erinnerung',k:'spg',n:1,o:()=>[GELA[0],GELA[1]-6],a:['Man hört sie bis hierher schreien. Herrlich.','Jetzt etwas Kühles. Renzo macht noch immer das Glace nach unserem Rezept. Fisch hat er weggelassen, der Banause.','Hol mir eine Kugel. Aber beeil dich, sie schmilzt. Und pass auf die Möwen auf.'],h:'Bring Pasqual ein Glace, bevor es schmilzt.'},
 {t:'Acht kleine Räder',k:'slauf',n:1,o:()=>[ROLB[0],ROLB[1]-5],a:['Erdbeere. Mir läuft das Wasser im Schnabel zusammen. Moment, das ist das Glace.','Hör zu. Frau Zwicky läuft jeden Tag die Promenade ab. Zu Fuss holst du sie nie ein. Und sie dich schon.','Leih dir bei Rolli Schuhe mit Rädern. Fahr die Promenade ganz ab, von einem Ende zum anderen, in vierzig Sekunden.'],h:'Fahr die ganze Promenade in 40 Sekunden ab.'},
 {t:'Das alte Wappen',k:'sburg5',n:1,o:()=>[-20,zU(-20)+6],a:['Du fährst wie meine Grossmutter. Sie war Meisterin.','Unser Wappen war eine Burg aus Sand, mit Muscheln am Tor. Jeden Morgen neu, jeden Abend vom Meer geholt.','Sammle Muscheln am Spülsaum und bau sie wieder auf. Im feuchten Sand hält sie am besten.'],h:'Bau eine Sandburg bis zur Fahne. Dafür brauchst du drei Muscheln.'},
 {t:'Die siebte Welle',k:'swell',n:1,o:()=>SURF,a:['Da steht sie. Genau wie damals.','Das hat jemand gesehen, glaub mir. Die Kinder tuscheln schon.','Jetzt zeig ihnen, wem das Wasser gehört. In der Surfhütte stehen Bretter.','Leg dich vor die Welle, schau zum Strand und lass dich mitnehmen. Fünf Sekunden, dann reden alle davon.'],h:'Reite fünf Sekunden auf einer Welle.'},
 {t:'Haialarm',k:'staf',n:3,o:()=>S.wear===8?[-8,222]:FUND,a:['Hast du ihre Gesichter gesehen? Ein Pinguin auf dem Brett!','Und trotzdem stehen die drei Tafeln noch. Moni sitzt auf dem Turm und passt auf.','Im Fundbüro liegt ein Haifisch. Aus Schaumstoff. Zieh ihn an und schwimm zu den Badenden.','Wenn alle rennen, schaut keiner auf die Tafeln. Klaps sie um. Alle drei.'],h:'Löse Haialarm aus und klapse die drei Tafeln um, solange alle fliehen.'},
 {t:'Ein Satz für die Freiheit',k:'ssieg',n:1,o:()=>[VBX-5,VBZ],a:['Ich habe Tränen gelacht. In diesem Alter ist das gefährlich.','Frau Zwicky war hier. Sie war rot wie ein Krebs. Sie sagt, wir sollen das wie Erwachsene klären.','Also mit Volleyball. Ein Satz auf fünf Punkte. Gewinnst du, bleiben wir.','Der Ring im Sand zeigt dir, wo der Ball landet. Im Sprung schmetterst du.'],h:'Gewinn einen Satz Volleyball.'},
 {t:'Das Strandfest',k:'sfest',n:1,o:()=>FEUER,a:['Fünf Punkte. Fünf! Sie hat mir die Flosse geschüttelt.','«Pinguine willkommen», steht jetzt auf den Tafeln. Ich habe es dreimal gelesen.','Neben mir liegt die alte Feuerstelle. Zünd sie an. Heute feiern wir.'],h:'Zünde das Feuer in Pasquals Bucht an.'},
 {t:'Landeinwärts',o:()=>[STR,322],a:['Schau sie dir an. Menschen und Pinguine auf demselben Sand.','Weisst du, die anderen sind damals nicht verschwunden. Sie sind losgewatschelt. Die Strasse hoch, landeinwärts.','Dahinter liegt Klapswil. Und dahinter noch so viel mehr.','Die Strasse ist gesperrt. Noch. Nimm meinen Hut, dort oben brennt die Sonne. Wenn sie aufgeht, geh sie suchen.'],h:'Die Strasse nach Klapswil ist noch gesperrt.'}];
const kaN=()=>{const k=KAP[S.ka|0];return k&&k.k?min(k.n,max(0,(S.s[k.k]||0)-(S.kb|0))):0},kaF=()=>{const k=KAP[S.ka|0];return!!(k&&k.k)&&kaN()>=k.n};
function kapitel(n){S.ka=n;const k=KAP[n];S.kb=k.k?S.s[k.k]||0:0;if(n===7){S.tf=0}dirty=true;tafNeu();toast(k.t,1);if(k.h)setTimeout(()=>{if(S.ka===n)toast(k.h)},900)}
function pasRede(){const n=S.ka|0,k=KAP[n];
 if(n===0){rede('Pasqual',KAP[1].a,()=>kapitel(1));gain(30);inc('pasq');return}
 if(n===1&&P.tu){P.tu=0;inc('spt');SFX.up();puff(PASQ[0],P.y+1,PASQ[1],14,2,3)}
 if(n===3&&P.gl){P.gl=0;inc('spg');SFX.eat()}
 if(kaF()){const lo=[0,60,80,80,100,120,140,180,220,260][n]|0;gain(lo);hearts(PASQ[0],P.y+2,PASQ[1],8);SFX.herz();rede('Pasqual',KAP[n+1].a,()=>{if(n===9){if(S.wear!==9){S.wear=9;dirty=true}S.pts+=2;inc('sende');toast('Zwei Fähigkeitspunkte');confetti(P.x,P.y+3,P.z,60)}kapitel(n+1)});return}
 rede('Pasqual',[n>=10?pick(['Hörst du das? Nichts. Nur Wellen und Schnarchen. So muss es sein.','Frau Zwicky lässt sich jeden Morgen klapsen. Links ein bisschen fester.','Die Strasse. Ich schaue jeden Tag, ob sie offen ist.','Wenn du sie findest: Sag ihnen, der Sand ist wieder warm.']):k.h,...(k.n>1?[kaN()+' von '+k.n+'.']:[])])}
function tafNeu(){const ok=(S.ka|0)>=9;TAF.forEach((t,i)=>{const m=ok?TAF1:TAF0;if(t.m.material.map!==m)t.m.material.map=m;t.um=!ok&&((S.ka|0)===8||(S.ka|0)===7&&(S.tf>>i&1))})}
const PASO=dress(makePenguin(2,'#ffb81c',0),9);STF.add(PASO);PASO.position.set(PASQ[0]+.9,HS(PASQ[0]+.9,PASQ[1]-2.2),PASQ[1]-2.2);const pasL=label('Pasqual','#ffe9b0'),pasX=label('!','#ffc22e');pasX.scale.set(7,1.4,1);STF.add(pasL,pasX);PASO.u.s.visible=false;
const FLP_=(()=>{const g=merge([[LOFT([[-.32,.02,.02,0],[-.3,.17,.17,0],[.02,.18,.18,0],[.14,.08,.08,0],[.28,.075,.075,0],[.3,.03,.03,0]],16),'#7fd8b0'],[cyl(.045,.05,.12,10),'#a8743c',M4(0,0,.33,PI/2)],[RBX(.09,.09,.3),'#fff3d0',M4(0,0,-.1)]]),o=mesh(g,SHINY);scene.add(o);return o})(),FLPO=[2.5,(()=>{let z=50;while(H(2.5,z)>.5&&z<90)z+=.5;return z})()];
const FLAO=FLAM.map(([x],i)=>{const o=mesh(FLAG,SHINY);let z=i?zU(x)-1:40;if(!i)while(H(x,z)>-.7&&z<100)z+=.5;FLAM[i][1]=z;o.position.set(x,0,z);o.rotation.y=i?PI-.4:.5;(i?STF:scene).add(o);return o});

// ───────── Leute am Strand ─────────
const HAIA={t:0,cd:0},FEST={t:0};
const geh=(o,x,z,v,dt)=>{const dx=x-o.x,dz=z-o.z,d=hypot(dx,dz);if(d<.12){o.sp=0;return 0}const s=min(d,v*dt);o.x+=dx/d*s;o.z+=dz/d*s;o.yaw+=adiff(atan2(dx,dz),o.yaw)*min(1,dt*9);o.sp=v;return d-s};
function rigP(o,dt,w={}){const r=o.r,p=r.p;o.ph+=o.sp*dt*2.9/o.sc;const s=sin(o.ph),k=min(1,o.sp/2),u=w.u||0;r.g.position.set(o.x,o.y,o.z);r.g.rotation.y=o.yaw;r.b.rotation.x=w.lie?-PI/2:k*.12;r.b.position.y=w.lie?.22:abs(s)*.07*k+(w.hop||0);
 p[0].rotation.set(w.ru?.75:w.up?-2.8+sin(now*11+o.i)*.25:-s*.9*k-.05,0,w.ru?-.5:.13+.05*sin(now*1.7+o.i));p[1].rotation.set(w.ru?.75:w.gl?-1.5:w.up?-2.8-sin(now*11+o.i)*.25:s*.9*k-.05,0,w.ru?.5:-.13);p[2].rotation.x=w.kn?-1.5:s*k;p[3].rotation.x=w.kn?-1.5:-s*k;if(w.kn)r.b.position.y=-.42}
function bpTick(dt){const t=ck(),al=HAIA.t>now,fe=FEST.t>now;
 for(const o of BP){const D2=(o.x-cam.position.x)**2+(o.z-cam.position.z)**2,vis=D2<14000,fl=o.fl>now;o.r.g.visible=false;if(o.s)o.s.visible=false;let ruh=false,w={};o.sp=0;
  if(o.jg&&(now>o.jt||fl))o.jg=null;
  if(o.jg){const q=o.jg===NET.me?P:remotes.get(o.jg);if(!q||!q.tu||q.mode===3||q.z<200||q.mode===33)o.jg=null;else if(now<o.js){w.up=1;w.hop=abs(sin(now*14))*.2;o.yaw+=adiff(atan2(q.x-o.x,q.z-o.z),o.yaw)*dt*9}else{w.up=1;if(geh(o,q.x,q.z,4.15,dt)<1.05&&q===P&&P.mode<2&&!(P.safe>now)){act('stb',o.tu);const c=sin(o.yaw),e=cos(o.yaw);o.jg=null;P.tu=0;hitMe(c,e,6,BPN[o.i%BPN.length])}}}
  else if(o.k==='w'){const L=246,v=(o.rs?4.6:1.15+.1*(o.i%4)),u=((t*v+o.i*61)%(2*L)+2*L)%(2*L),up=u<L;if(!fl&&!al){o.off=lerp(o.off||0,0,dt*.5);o.x=(up?u:2*L-u)-L/2;o.yaw+=adiff(up?PI/2:-PI/2,o.yaw)*min(1,dt*6);o.sp=o.rs?0:v;if(o.rs)w.sk=sin(now*4+o.i)}else if(al){o.yaw+=adiff(PI,o.yaw)*dt*5;w.up=o.i%2}w.lie=fl;w.gl=o.gl&&!(o.gt>now)&&!fl}
  else if(al&&o.k!=='k'){const x=o.hx*.92+(o.i%3-1)*2,z=270.5+o.i%4*1.1;w.up=1;if(!geh(o,x,z,4.6+(o.i%5)*.35,dt)){o.yaw+=adiff(PI,o.yaw)*dt*6;w.up=now%3>1.4+o.i%2}}
  else if(fl){w.ru=!o.fk;w.lie=o.fk;w.hop=o.fk?0:abs(sin(now*8))*.25;o.yaw+=dt*(o.fk?0:2.2)}
  else if(fe&&o.k!=='k'){const a=o.i*.55+now*.12,R=5+o.i%3*2.2;if(!geh(o,FEUER[0]+cos(a)*R,FEUER[1]+sin(a)*R,4,dt)||1){w.up=1;w.hop=abs(sin(now*4.4+o.i))*.3}if(hypot(o.x-FEUER[0],o.z-FEUER[1])<R+3)o.yaw+=adiff(atan2(FEUER[0]-o.x,FEUER[1]-o.z),o.yaw)*dt*8}
  else if(o.k==='k'){const b=SBU[o.n/3|0]||SBU[0];const c=b.t>now;w.kn=!c;w.up=c;w.hop=c?abs(sin(now*7))*.2:0;o.yaw+=adiff(o.w0+sin(now*.5+o.i)*.3,o.yaw)*dt*3;if(!c&&vis&&Math.random()<dt*1.5)puff(b.x+.5,b.y0+.4,b.z,1,.6,1.2)}
  else if(geh(o,o.hx,o.hz,2.4,dt)<.15)ruh=true;
  if(!vis)continue;const wv=wvAt(o.x,o.z,t),h=HS(o.x,o.z);o.y=o.k==='w'?PRY:max(h,-.98*o.sc);
  if(ruh&&o.k==='l'){const s=o.s;o.sp=0;s.visible=true;s.position.set(o.hx,o.y+.2+.012*sin(now*1.4+o.i),o.hz);s.rotation.set(PI/2,0,0);s.rotation.order='YXZ';s.rotation.y=o.w0;const a=o.w0;s.position.x-=sin(a)*.95;s.position.z-=cos(a)*.95;o.pr[0].visible=o.rq>now}
  else if(ruh&&o.k==='b'){const s=o.s;s.visible=true;o.yaw=o.w0+t*.12;s.position.set(o.hx+sin(t*.3+o.i)*1.2,min(-.15,max(h,-1.02+(wv?wv.y*.8:0)+.05*sin(now*1.9+o.i))),o.hz+cos(t*.23+o.i));s.rotation.set(sin(now*1.7+o.i)*.08,o.yaw,sin(now*2.3+o.i)*.1)}
  else{o.r.g.visible=true;rigP(o,dt,w);if(o.pr)o.pr[1].visible=o.rq>now;if(w.sk!==undefined){o.r.b.rotation.z=w.sk*.12;o.r.p[2].rotation.x=w.sk*.6;o.r.p[3].rotation.x=-w.sk*.6}else o.r.b.rotation.z=0;if(o.y>-.3)blob(o.x,o.y,o.z,.45*o.sc)}
  if(o.k==='w'&&o.gl){if(!o.gm){o.gm=mesh(GLAG[o.gl-1]);o.gm.position.set(0,-.5,.12);o.gm.rotation.x=1.5;o.r.p[1].add(o.gm)}o.gm.visible=!!w.gl}}
}
const BPN=['Herr Wegmüller','Frau Rüegg','Onkel Ruedi','Tante Käthi','Herr Zbinden','Frau Amstutz'];
for(const b of SBU)b.y0=HS(b.x,b.z);
// ── Aufsicht: Moni vom Turm, Renzo mit der Kelle, Frau Zwicky auf der Promenade (rechnet der Gastgeber) ──
const GDN=['Moni','Renzo','Frau Zwicky'],GDH=[[3.4,238],[GELA[0]+3,GELA[1]-5.2],[20,PRZ-1]],GD=GDN.map((n,i)=>{const Hm=i?HUM[i===1?6:3]:BADH[0],q=i?[.325,1.36,.15]:[.3,1.37,.125],g=new T.Group(),b=new T.Group();g.add(b);b.add(mesh(Hm.b));const p=[[Hm.a,q[0],q[1]],[Hm.a,-q[0],q[1]],[Hm.l,q[2],.68],[Hm.l,-q[2],.68]].map(([m,x,y])=>{const o=mesh(m);o.position.set(x,y,0);b.add(o);return o});g.scale.setScalar(1.05);STF.add(g);const lb=label(n,'#ffdcd0'),ex=label('!','#ff3b4e');ex.scale.set(6,1.2,1);STF.add(lb,ex);if(!i){const m=mesh(merge([[sph(12,8),'#e8364f',M4(0,1.94,-.01,0,0,0,.25,.13,.26)],[LOFT([[0,.34,.03,0],[.22,.24,.02,-.02]],12),'#e8364f',M4(0,1.92,.16)]]));b.add(m)}
 return{i,n,r:{g,b,p},lb,ex,sc:1,x:GDH[i][0],z:GDH[i][1],y:0,hx:GDH[i][0],hz:GDH[i][1],vx:0,vy:0,vz:0,yaw:PI,st:0,t:0,sp:0,tg:0,cn:0,ph:0}});
function gdWalk(o,x,z,v,dt){const a=atan2(x-o.x,z-o.z)+(o.dv||0),X=o.x,Z=o.z;o.yaw+=adiff(a,o.yaw)*min(1,dt*9);o.sp=v;o.vx=sin(a)*v;o.vz=cos(a)*v;o.x+=o.vx*dt;o.z+=o.vz*dt;if(HS(o.x,o.z)<-.7){o.x=X;o.z=Z}aCollide(o,.35,1);o.vx=o.vz=0;o.y=max(glS(o.x,o.z,o.y+.4),-.7);if(hypot(o.x-X,o.z-Z)<v*dt*.4){o.sk=(o.sk||0)+dt;if(o.sk>.2){o.dv=o.dv?-o.dv:1.25;o.sk=0;o.dt=now+.8}}else if(now>(o.dt||0))o.dv=0}
function gdAI(pl,dt){const al=HAIA.t>now;for(const o of GD){o.t-=dt;if(o.st===2){o.sp=0;if(o.t<0)o.st=0;continue}
 if(al){o.tg=0;const x=o.i?o.hx+4:1,z=o.i?272:zU(1)+2.5;if(hypot(x-o.x,z-o.z)>1)gdWalk(o,x,z,4.4,dt);else{o.sp=0;o.yaw+=adiff(PI,o.yaw)*dt*6}continue}
 let q=null,bd=o.tg?34:o.i===1?13:o.i?22:27;if(now>o.cn)for(const p of pl){if(p.z<200||!p.fa||o.i===1&&p.fa!==2||p.safe||p.mode>25||p.mode===2||p.y>8||p.mode===3&&HS(p.x,p.z)<-1.1||o.i===2&&p.z<258)continue;const d=hypot(p.x-o.x,p.z-o.z);if(d<bd){bd=d;q=p}}
 if(!q)for(const p of pl)if(now>o.cn&&p.z>200&&p.fa&&p.mode===30&&hypot(p.x-o.x,p.z-o.z)<9)q=p;
 if(q){if(!o.tg){o.tg=q.id;o.t=.5;act('spf',o.i)}if(o.t>0){o.sp=0;o.yaw=atan2(q.x-o.x,q.z-o.z);continue}gdWalk(o,q.x,q.z,[4.45,3.7,4.0][o.i],dt);if(hypot(q.x-o.x,q.z-o.z)<1.15&&abs(q.y-o.y)<1.6){act('sfa',q.id,o.i);o.tg=0;o.cn=now+7;o.t=1}}
 else{o.tg=0;if(hypot(o.hx-o.x,o.hz-o.z)>.7){gdWalk(o,o.hx,o.hz,o.i===2?1.7:2.4,dt);o.bk=(o.bk||0)+dt;if(o.bk>60){o.x=o.hx;o.z=o.hz;o.bk=0}}else{o.sp=0;o.bk=0;o.yaw+=adiff(PI+sin(now*.4+o.i)*1.1,o.yaw)*dt*2;if(o.i===2&&o.t<0){o.t=3;o.hx=o.hx>0?-90+Math.random()*60:20+Math.random()*80}}}}}
function gdDraw(dt){for(const o of GD){const v=(o.x-cam.position.x)**2+(o.z-cam.position.z)**2<14000;o.r.g.visible=o.lb.visible=v;o.ex.visible=v&&!!o.tg;if(!v)continue;rigP(o,dt,{lie:o.st===2,up:o.tg?1:0});if(o.i===1&&!o.sp)o.r.p[1].rotation.x=-1.1+sin(now*3)*.15;blob(o.x,o.y,o.z,.5);o.lb.position.set(o.x,o.y+2.75,o.z);o.ex.position.set(o.x,o.y+3.3,o.z)}}

// ───────── Diebesgut, Hitze, Kleinkram ─────────
const fahnd=(k=1,s=13)=>{if(P.fa<now||k===2)P.fk=k;P.fa=max(P.fa,now+s)},gesucht=()=>P.fa>now&&P.mode!==33?P.fk||1:0;
const MUN=34,MUL=Array.from({length:MUN},(_,i)=>({g:0,t:0,k:i%3})),muC=()=>8+rk('burg')*2,setMu=(m,i)=>{const r=rng(i*733+m.g*97+3);m.x=-142+r()*284;m.z=zU(m.x)+1.5+r()*11;m.y=HS(m.x,m.z);m.w=r()*6;m.t=0;m.d=1},muO=MUG.map(g=>{const o=new T.InstancedMesh(g,SHINY,MUN);o.frustumCulled=false;o.castShadow=true;STF.add(o);return o});MUL.forEach(setMu);
function muTick(){MUL.forEach((m,i)=>{if(m.t){if(now>m.t){m.g++;setMu(m,i)}}else if(play&&P.mode<2&&abs(m.x-P.x)<1&&abs(m.z-P.z)<1&&abs(m.y-P.y)<1){if((S.mu|0)<muC()){m.t=now+50+Math.random()*50;m.d=1;S.mu=(S.mu|0)+1;inc('musch');gain(6);SFX.stone();pulse('hm');dirty=true}else if(now>fullT){fullT=now+2;pulse('hm','vl')}}
 if(m.d){m.d=0;const o=muO[m.k];if(m.t)hideI(o,i);else{D.position.set(m.x,m.y+.03,m.z);D.rotation.set(0,m.w,0);D.scale.setScalar(1.7);D.updateMatrix();o.setMatrixAt(i,D.matrix)}for(let k=0;k<3;k++)if(k!==m.k)hideI(muO[k],i);o.instanceMatrix.needsUpdate=true;D.scale.setScalar(1)}})}
function hitze(dt){const im=P.mode===3||P.mode===28||P.mode===29||P.mode===32||P.y<.15,sc=SCHAT.some(s=>hypot(s[0]-P.x,s[1]-P.z)<s[2])||aIn(P.x-SUND.x*4,P.y+1+SUND.y*4,P.z-SUND.z*4,0),k=!strand()?-20:im?-26:sc||P.mode===33?-7:P.gl?-1:1.15*(1-rk('creme')*.22);P.hz=clamp(P.hz+k*dt,0,100);
 if(P.hz>=100&&!P.brand){P.brand=1;inc('sbrand');SFX.oerk();toast('Zu heiss! Ab ins Wasser oder in den Schatten.')}if(P.brand){if(P.hz<55)P.brand=0;else{S.en=max(0,S.en-dt*1.1);if(Math.random()<dt*5)puff(P.x,P.y+1.2*scl(),P.z,1,.4,1.6,-1,1)}}}
function nimmGl(k){P.gl=k;P.glT=now+42;P.glM=now+9+Math.random()*9;inc('sgla');gain(6);SFX.fish()}
function strEat(){if(!P.gl||P.mode>3&&P.mode<28)return false;const k=P.gl;P.gl=0;S.en=min(100,S.en+18);P.hz=max(0,P.hz-55);SFX.eat();gain(4);inc('sess');P.kof=max(P.kof||0,now+7);P.hf=now-(P.hfT||-99)<25?(P.hf|0)+1:1;P.hfT=now;if(P.hf>=3){P.hf=0;P.mode===0&&(P.mode=2,P.flatT=1.1,P.vy=2,P.y+=.1);SFX.brr();toast('Hirnfrost!',1);inc('hirn')}return true}
// Möwe: hat es auf offene Glaces abgesehen
const MOWG=merge([[LOFT([[-.42,.05,.04,.02],[-.2,.2,.16,0],[.15,.24,.22,0],[.36,.15,.16,.05],[.5,.05,.05,.05]],14),p=>p.z<-.3?'#8d98ad':'#fff'],[new T.ConeGeometry(.03,.16,6),'#ffb02a',M4(0,.05,.56,PI/2)]]),MOWF=[-1,1].map(s=>merge([[LOFT([[0,.34,.03,0],[.5,.28,.03,.05],[1.0,.12,.02,0]],10).rotateY(s*PI/2),p=>abs(p.x)>.82?'#232b47':'#c9d3e4']])),MOE=Array.from({length:7},(_,i)=>{const o=new T.Group();o.add(mesh(MOWG));o.f=MOWF.map(g=>{const m=mesh(g);o.add(m);return m});STF.add(o);return{o,i,a:i*1.7,x:0,y:9,z:250}}),moA={t:0,m:null};
function moTick(dt){for(const m of MOE){m.a+=dt*(.22+m.i*.015);let x=-70+m.i*26+cos(m.a)*(12+m.i*2),z=246+sin(m.a)*(14+m.i),y=9+m.i*1.3+sin(m.a*2.3)*1.5,f=4;
 if(moA.m===m){const k=moA.t-now;if(k>0){x=P.x;z=P.z;y=P.y+1.3*scl();f=16}else if(k>-3){y=16;if(k>-.05&&k<=0&&P.gl&&!moA.w){P.gl=0;SFX.moewe();toast('Die Möwe war schneller.');inc('moeglas')}}else moA.m=null}
 const q=1-exp(-dt*(moA.m===m?2.6:1.2)),X=m.x,Z=m.z;m.x=lerp(m.x,x,q);m.y=lerp(m.y,y,q);m.z=lerp(m.z,z,q);m.o.position.set(m.x,m.y,m.z);if(hypot(m.x-X,m.z-Z)>.001)m.o.rotation.y=atan2(m.x-X,m.z-Z);const s=sin(now*f+m.i)*.5;m.o.f[0].rotation.z=-s;m.o.f[1].rotation.z=s;m.o.scale.setScalar(1.25)}
 if(play&&P.gl&&strand()&&now>P.glM&&!moA.m&&P.mode<2){P.glM=now+99;const m=MOE.reduce((a,b)=>hypot(a.x-P.x,a.z-P.z)<hypot(b.x-P.x,b.z-P.z)?a:b);moA.m=m;moA.t=now+2.6;moA.w=0;sfxAt('moewe',m.x,m.z,80,1.3)}}
function krTick(dt){for(const k of KRB){const a=ck()*.35+k.i*2,X=k.x,Z=k.z;if(k.t>now){k.o.rotation.set(PI,now*5,0);k.o.position.y=HS(k.x,k.z)+.35+max(0,sin((k.t-now)*1.05))*2;continue}k.x=k.x0+sin(a)*7+sin(a*2.7)*2;k.z=zU(k.x)+3+3*sin(a*1.3+k.i);k.o.position.set(k.x,HS(k.x,k.z)+abs(sin(now*14+k.i))*.03,k.z);k.o.rotation.set(0,atan2(k.x-X,k.z-Z)+PI/2,0);
 if(play&&P.mode===0&&now>(P.krT||0)&&hypot(k.x-P.x,k.z-P.z)<.55&&abs(P.y-HS(k.x,k.z))<.4){P.krT=now+5;P.vy=5.5;P.y+=.1;toAir(0);SFX.squawk();SFX.klick();shake=.2;inc('kneif')}}}
// Wasserbälle: einmal angestossen, rechnet jeder dieselbe Flugbahn
const WBG=(()=>{const g=new T.SphereGeometry(.55,28,20);const o=merge([[g,p=>{const i=floor((atan2(p.z,p.x)/TAU+1)*6)%6;return abs(p.y)>.5?'#fff':['#e8364f','#fff','#1f8fd6','#fff','#ffb81c','#fff'][i]}]]);SHARED.add(o);return o})(),WBAL=[[-22,250],[36,248],[-84,240]].map(([x,z],i)=>{const o=mesh(WBG,SHINY);STF.add(o);return{i,o,x,z,y:HS(x,z),vx:0,vy:0,vz:0,k:0}});
const stoss=(b,dx,dz,v)=>{b.k=now+.3;act('sbb',b.i,r2(b.x),r2(b.y),r2(b.z),r2(dx*v),r2(3+v*.35),r2(dz*v))};
function wbTick(dt){for(const b of WBAL){const h=max(HS(b.x,b.z),-.1);b.vy-=9*dt;const wv=wvAt(b.x,b.z,ck()),g=h<=-.1&&wv?max(h,wv.y):h;b.x+=b.vx*dt;b.z+=b.vz*dt;b.y+=b.vy*dt;if(b.y<g){b.y=g;b.vy=abs(b.vy)>1.2?-b.vy*.62:0;const q=exp(-dt*(b.vy?6:1.4));b.vx*=q;b.vz*=q;if(h<=-.1)b.vz+=dt*.5}if(abs(b.x)>143){b.x=clamp(b.x,-143,143);b.vx*=-.6}if(b.z>272||b.z<196){b.z=clamp(b.z,196,272);b.vz*=-.6}
 b.o.position.set(b.x,b.y+.55,b.z);const v=hypot(b.vx,b.vz);if(v>.1)b.o.rotateOnWorldAxis(_t.set(b.vz/v,0,-b.vx/v),v*dt/.55);blob(b.x,b.y,b.z,.5);
 if(play&&now>b.k&&P.mode<5&&P.mode!==3){const dx=b.x-P.x,dz=b.z-P.z,d=hypot(dx,dz);if(d<.95&&abs(b.y-P.y)<1.2&&P.sp>.8){stoss(b,dx/d,dz/d,3+P.sp*.9);SFX.plopp()}}}}

// ───────── Surfen ─────────
const wipe=()=>{P.sw=null;P.wo=now+1.5;SFX.splash();puff(P.x,.3,P.z,30,4,6);shake=.35;inc('sspuel')};
function surfEnd(){const w=P.sw;P.sw=null;if(!w)return;const p=round(w.p);if(w.t>1.2){toast(fmt(p)+' Punkte · '+w.t.toFixed(1)+' s',1);gain(max(4,round(p/14)));S.s.wbest=max(S.s.wbest||0,p);SFX.up();inc('swell0');if(w.t>=5)inc('swell')}}
function surfTick(dt,wx,wz,mv,wy){const t=ck();P.air=maxAir();
 if(P.wo>now){P.roll+=dt*9;P.y=-.35;P.z+=dt*1.6;P.sp=0;if(HS(P.x,P.z)>-.35){P.mode=0;P.roll=0;P.y=HS(P.x,P.z)}return}
 const w=P.sw;if(!w){P.roll=adiff(P.roll,0)*.8;P.pitch=0;const v=(4+rk('surf')*.5+(P.dash>0?3:0))*mv;P.vx=lerp(P.vx,wx*v,1-exp(-dt*3));P.vz=lerp(P.vz,wz*v,1-exp(-dt*3));if(mv)P.yaw+=adiff(wy,P.yaw)*min(1,dt*4);const q=wvAt(P.x,P.z,t);
  if(q&&q.h>.5&&q.s>1.5&&P.vz>2)P.vz=2; // der Sog hält zurück, bis die Welle da ist
  if(q&&q.h>.55&&abs(q.s-.8)<1.8&&P.vy!==9){if(q.d<=0)P.vz=lerp(P.vz,WVC+1.2,dt*4);else if(cos(P.yaw)>.15&&hypot(P.vx,P.vz)>1.1&&q.h>.7&&now>(P.wo||0)+.4){P.sw={n:q.n,s:clamp(q.s,.2,2),vx:P.vx,t:0,p:0,f:0,a:0};SFX.whoosh();return}else P.vz=lerp(P.vz,1.6,dt*2)}
  const nx=P.x+P.vx*dt,nz=P.z+P.vz*dt;if(!aIn(nx,.2,nz,.5)){P.x=nx;P.z=nz}P.y=(q?q.y*.96:0)-.02+sin(now*2)*.03;P.sp=hypot(P.vx,P.vz);if(HS(P.x,P.z)>-.3){P.mode=0;P.y=HS(P.x,P.z);P.vy=0}return}
 // auf der Welle: s = Abstand vor dem Kamm, d = Abstand zum gebrochenen Teil
 const a=t-w.n*WVT;w.t+=dt;const tx=mv?wx:0,vm=7.4+rk('surf')*.7;w.vx+=clamp(tx*vm*1.25-w.vx,-1,1)*dt*(tx?9:2);w.s=clamp(w.s+(mv?wz*2.8:0)*dt+(1.15-w.s)*dt*(mv?.25:1.1),-.25,3.4);P.x+=w.vx*dt;const z=WVZ+a*WVC+w.s,h=wvH(w.n,P.x,a),y=h*wvF(w.s),d=abs(P.x-wvB(w.n))-wvBr(a);P.z=z;P.vx=w.vx;P.vz=WVC;P.sp=hypot(w.vx,WVC);
 if(w.a){w.vy-=15*dt;w.y+=w.vy*dt;const m=5.4+rk('akro')*1.2;if(abs(I.x)>.3){P.tr+=I.x*m*dt;P.yaw-=I.x*m*dt}if(abs(I.y)>.3&&abs(I.x)<.4){P.pitch+=I.y*m*dt;P.tp+=I.y*m*dt}P.y=w.y;if(w.y<=y){w.a=0;const off=abs(adiff(P.pitch,0));if(off>1.1){wipe();return}const n=round(abs(P.tr)/PI+.15)+round(abs(P.tp)/TAU+.2)*2;if(n){w.p+=n*70*(1+rk('akro')*.2);toast(n>3?'Luftnummer!':n>1?'Dreher in der Luft':'Halbe Drehung');SFX.gate();inc('sluft')}P.pitch=0;puff(P.x,P.y,P.z,14,2,3)}}
 else{P.y=y-.02;P.pitch=lerp(P.pitch,-.15-w.s*.08,dt*6);P.roll=lerp(P.roll,clamp(-w.vx*.05,-.5,.5),dt*6);P.yaw+=adiff(atan2(w.vx*1.5,WVC),P.yaw)*min(1,dt*7);
  w.p+=dt*(18+abs(w.vx)*4+(d>0&&d<4?70:0));if(d>0&&d<4&&!w.tb&&h>1.1){w.tb=1;inc('stunnel');toast('Im Tunnel!',1);SFX.whoosh()}w.f=d<0?w.f+dt:max(0,w.f-dt);if(Math.random()<dt*30)puff(P.x-w.vx*.08,P.y+.1,P.z-.4,1,1.5,1.8);if(I.jp){w.a=1;w.y=y+.1;w.vy=4.6+h*1.5;P.tp=P.tr=0;SFX.jump()}}
 if(w.f>.75+rk('surf')*.3){surfEnd();wipe();return}if(abs(P.x)>LXR-2||h<.32&&w.t>.8||a>WVD-1.2||HS(P.x,P.z)>-.55&&!w.a){surfEnd();P.vy=0;P.vz=3}}

// ───────── Jetski und Flamingo ─────────
const JSH=[[STEG[0]-3.6,STEG[1]-6.2,PI],[STEG[0],STEG[1]-6.2,PI],[STEG[0]+3.6,STEG[1]-6.2,PI]],JS=JSH.map(([x,z,w],i)=>{const o=mesh(JSG[i],SHINY);STG.add(o);return{i,o,x,z,y:0,yaw:w,own:null,lt:0,pk:0,v:0,pt:0,rl:0}});
const seeH=(x,z)=>{const w=inL(x,z)?wvAt(x,z,ck()):null;return(w?w.y:0)+sin(now*1.5+x*.2)*.05};
const floeC=(o,r)=>{let k=0;for(const q of FLO){const a=o.x-q.x,b=o.z-q.z,l=hypot(a,b);if(l<q.r+r&&l>.01){const w=q.r+r-l,m=clamp(1.6/q.r,.25,.8),i=a/l,j=b/l;q.x-=i*w*m;q.z-=j*w*m;q.vx-=i*w*8*m;q.vz-=j*w*8*m;q.t=max(q.t,1.5);const s=(o.vx||0)*j-(o.vz||0)*i<0?-1:1;o.x+=i*w*(1-m)+j*s*w*.8;o.z+=j*w*(1-m)-i*s*w*.8;k=1}}return k};
function boot_(dt,wx,wz,mv,wy,V,acc,dre,r){ // Fahren auf dem Wasser: gibt Aufprall zurück
 const al=mv?wx*sin(P.yaw)+wz*cos(P.yaw):0,luft=P.y>seeH(P.x,P.z)+.25;if(!luft){P.pv=lerp(P.pv||0,mv?V*(al<-.5?-.3:max(.35,al))*mv:0,1-exp(-dt*(mv?acc:.8)));if(mv)P.yaw+=clamp(adiff(al<-.5?wy+PI:wy,P.yaw)*1.8,-1,1)*dre*dt}
 const s=sin(P.yaw),c=cos(P.yaw),k=1-exp(-dt*(luft?.2:3.2));P.vx=lerp(P.vx,s*P.pv,k);P.vz=lerp(P.vz,c*P.pv,k);const X=P.x,Z=P.z;let hit=0;P.x+=P.vx*dt;P.z+=P.vz*dt;if(floeC(P,r)&&P.sp>9&&now>(P.flS||0)){P.flS=now+.6;SFX.dumpf();P.pv*=.7}if(H(P.x,P.z)>-.4||!inWorld(P.x,P.z)||aIn(P.x,.4,P.z,r*.8)||shipFloor(P.x,P.z,3)>-5&&P.y<4){P.x=X;P.z=Z;hit=2}
 const w=seeH(P.x,P.z);P.jv=(P.jv||0)-13*dt;const y0=P.y;P.y+=P.jv*dt;if(P.y<=w){const u=clamp((w-y0)/max(dt,.008),-3,8.5);if(P.jv<-7){puff(P.x,.1,P.z,22,4,5);SFX.splash()}P.y=w;P.jv=u>3?u*.92:max(u,0)}
 P.sp=hypot(P.vx,P.vz);if(hit){const v=P.sp;P.pv*=-.3;P.vx*=-.35;P.vz*=-.35;if(v>5){SFX.dumpf();shake=max(shake,.25)}}return luft}
const anLand=()=>{for(let r=2;r<10;r+=1)for(let i=0;i<16;i++){const a=i/16*TAU,x=P.x+cos(a)*r,z=P.z+sin(a)*r,g=gl(x,z,1.2);if(g>-.3&&g<1.6&&inWorld(x,z)&&!aIn(x,g+.8,z,.3))return[x,g,z]}return null};
function vonBord(){const l=anLand(),m=P.mode;if(!l&&!rk('fed')){SFX.no();toast('Erst ans Ufer.');return}if(m===29)act('sjp',P.js,r2(P.x),r2(P.z),r2(P.yaw%TAU));P.pitch=P.roll=0;P.vx=P.vz=P.vy=0;P.pv=0;P.jv=0;if(l){P.x=l[0];P.y=l[1];P.z=l[2];P.mode=0}else{P.x+=cos(P.yaw)*1.8;P.z-=sin(P.yaw)*1.8;P.mode=3;P.y=-.6;P.air=maxAir()}P.safe=now+1.2;SFX.gate()}
const BJK=BOJ.filter(b=>b[2]);let bjI=0,bjT=0;
function jetTick(dt,wx,wz,mv,wy){const o=JS[P.js];if(!o||o.own!==NET.me){P.mode=3;P.y=-.6;return}
 const l=boot_(dt,wx,wz,mv,wy,16.5+rk('jet')*2.5+(P.dash>0?7:0),1.3,1.9,1);
 if(l){P.lu=(P.lu||0)+dt;if(abs(I.x)>.3&&P.lu>.25){P.yaw-=I.x*5.5*dt;P.tr+=I.x*5.5*dt}}else{if(P.lu>.5){const n=round(abs(P.tr||0)/PI),p=round(P.lu*60+n*90);toast((n?n*180+'° · ':'')+fmt(p)+' Punkte');gain(max(2,round(p/16)));inc('sjsp')}P.lu=0;P.tr=0}
 P.pitch=lerp(P.pitch,l?clamp(P.jv*.06,-.5,.5):P.sp*.014,dt*6);P.roll=lerp(P.roll,clamp(-adiff(mv?wy:P.yaw,P.yaw),-1,1)*.45*min(1,P.sp/8),dt*6);if(I.jp&&!l){P.jv=5.4;P.y+=.1;SFX.jump()}
 if(!l&&P.sp>4)for(let i=0;i<2;i++)if(Math.random()<dt*40)puff(P.x-sin(P.yaw)*1.4,.15,P.z-cos(P.yaw)*1.4,1,1.6,3+P.sp*.12);
 Object.assign(o,{x:P.x,z:P.z,y:P.y,yaw:P.yaw,v:P.sp,pt:P.pitch,rl:P.roll});if(P.sp>1){S.s.jkm=(S.s.jkm||0)+P.sp*dt;P.jkm=(P.jkm||0)+P.sp*dt;if(P.jkm>200){P.jkm=0;gain(7)}}
 if(P.sp>6)for(const q of BP)if(q.k==='b'&&q.fl<now&&q.s.visible&&hypot(q.s.position.x-P.x,q.s.position.z-P.z)<1.9){act('srk',q.i,1);P.pv*=.7}
 const b=BJK[bjI],d=hypot(b[0]-P.x,b[1]-P.z);if(d<5.5){if(!bjI)bjT=now;bjI++;SFX.gate();puff(b[0],.5,b[1],12,3,4);if(bjI>=BJK.length){const t=now-bjT,r=!S.s.jbest||t<S.s.jbest;bjI=0;toast('Bojenlauf: '+t.toFixed(1)+' s'+(r?' · Bestzeit':''),1);if(r)S.s.jbest=r2(t);inc('sboje');gain(r?50:25);SFX.up()}}else if(bjI&&now-bjT>70)bjI=0}
function flaTick(dt,wx,wz,mv,wy){boot_(dt,wx,wz,mv,wy,7.2+(P.dash>0?6:0),1.1,1.5,1.1);P.pitch=sin(now*1.8)*.05-P.jv*.02;P.roll=sin(now*1.3)*.07;if(I.jp&&P.y<seeH(P.x,P.z)+.1){P.jv=4.2;SFX.quietsch()}if(P.sp>2&&Math.random()<dt*8)puff(P.x-sin(P.yaw),.1,P.z-cos(P.yaw),1,1,1.4)}
function jsAll(dt){for(const o of JS){if(o.own&&o.own!==NET.me){const r=remotes.get(o.own);if(r&&r.mode===29){o.v=r.sp;o.x=r.x;o.z=r.z;o.y=r.y;o.yaw=r.yaw;o.pt=r.pitch;o.rl=r.roll;o.lt=now}else if(now-(o.lt||0)>4){o.own=null;o.pk=now}}else if(!o.own){o.v=0;o.y=lerp(o.y,seeH(o.x,o.z),dt*8);o.pt=sin(now*1.1+o.i)*.04;o.rl=sin(now*1.4+o.i)*.05;if(NET.host&&now-o.pk>90&&hypot(o.x-JSH[o.i][0],o.z-JSH[o.i][1])>4&&!plyr().some(p=>hypot(p.x-o.x,p.z-o.z)<40)){o.pk=now;act('sjp',o.i,...JSH[o.i].map(r2))}}
 o.o.position.set(o.x,o.y-.02,o.z);o.o.rotation.set(-o.pt,o.yaw,o.rl,'YXZ')}}

// ───────── Rollschuhe ─────────
const aufProm=(x,z)=>abs(z-PRZ)<PRB+.3&&abs(x)<138||abs(x-STR)<4&&z>286&&z<326||z>287&&z<291;
function rollTick(dt,wx,wz,mv,wy){const g0=gl(P.x,P.z,P.y),[a,b]=gradL(P.x,P.z,P.y),pr=aufProm(P.x,P.z),V=(pr?9.8+rk('roll')*.9:3)*boost()*(S.en<=0?.7:1),v0=hypot(P.vx,P.vz);
 if(mv){if(v0<.6)P.yaw+=adiff(wy,P.yaw)*min(1,dt*7);else P.yaw+=clamp(adiff(wy,P.yaw)*2.2,-1,1)*(2.6+rk('roll')*.3)*dt}const s=sin(P.yaw),c=cos(P.yaw),al=mv?wx*s+wz*c:0;let vf=P.vx*s+P.vz*c,vs=P.vx*c-P.vz*s;vs*=exp(-dt*(I.dive?1.2:5));vf+=(al>.1&&vf<V?6.2*al*(1-vf/V*.55):al<-.4?-9:0)*dt;vf*=exp(-dt*(pr?.12:2.6));vf-=(a*s+b*c)*9*dt;if(vf<0)vf*=exp(-dt*6);P.vx=s*vf+c*vs;P.vz=c*vf-s*vs;
 const nx=P.x+P.vx*dt,nz=P.z+P.vz*dt,h=gl(nx,nz,P.y);if(h-P.y>max(.45,v0*dt*1.6+.08)){P.vx*=-.3;P.vz*=-.3}else{P.x=nx;P.z=nz}const q=aCollide(P,.42,1),v=P.sp=hypot(P.vx,P.vz);if(q&&v0-v>5){P.rol=1;P.mode=2;P.flatT=.6;P.vy=3;P.y+=.1;SFX.slap();SFX.squawk();shake=.35;return}
 const g=gl(P.x,P.z,P.y),vy=P.vx*a+P.vz*b;if(P.y-g>.4){toAir(0);P.vy=clamp(vy*1.15+v*.16,1,9);P.launch=true;P.hh=1;return}P.y=g;P.pitch=lerp(P.pitch,atan2(a*s+b*c,1),dt*12);P.roll=lerp(P.roll,clamp(-adiff(mv?wy:P.yaw,P.yaw),-1,1)*.35*min(1,v/6),dt*8);P.rph=(P.rph||0)+dt*(mv?6:0);
 if(I.jp){P.vy=5.9+rk('roll')*.5;P.y+=.08;toAir(0);if(v>5){P.launch=true;P.hh=1}SFX.jump();return}if(I.dive&&v>4&&Math.random()<dt*20)puff(P.x,P.y+.05,P.z,1,1,1);
 if(v>5)for(const o of BP)if(o.k==='w'&&o.fl<now&&o.r.g.visible&&hypot(o.x-P.x,o.z-P.z)<.95){act('srk',o.i,1);P.kgl=now-(P.kgT||-9)<5?(P.kgl|0)+1:1;P.kgT=now;if(P.kgl>1)toast(P.kgl+'er-Kegel!',1);inc('kegel');fahnd()}
 if(P.y<-.2){P.rol=0;enterWater();return}
 // Promenade in einem Zug
 const e=P.x<-120?-1:P.x>120?1:0;if(e){if(P.lf&&P.lf.e===-e){const t=now-P.lf.t;P.lf=null;if(t<90){toast('Promenade: '+t.toFixed(1)+' s',1);S.s.lbest=min(S.s.lbest||999,r2(t));gain(t<40?40:15);SFX.up();if(t<=40)inc('slauf')}}P.lf={e,t:now}}}

// ───────── Eingebuddelt ─────────
function sandWig(){if(now<(P.wl||0))return;P.wl=now+.06;P.wg=now+.18;P.fr3++;SFX.stone();puff(P.x,P.y+.9,P.z,4,2,2.4);if(P.fr3>=15-rk('entf')*2){P.mode=0;P.y=gl(P.x,P.z,P.y+2);P.vy=6;P.y+=.1;toAir(0);P.safe=now+4;P.fa=0;gain(14);SFX.up();puff(P.x,P.y+.3,P.z,30,4,5);inc('sfrei')}}
function strModes(dt,wx,wz,mv,wy){const m=P.mode;if(m===28)surfTick(dt,wx,wz,mv,wy);else if(m===29)jetTick(dt,wx,wz,mv,wy);else if(m===30)rollTick(dt,wx,wz,mv,wy);else if(m===32)flaTick(dt,wx,wz,mv,wy);
 else if(m===31){P.vx=P.vz=P.vy=P.sp=0;P.y=HS(P.x,P.z)-.62*scl();P.pitch=P.roll=0;P.yaw+=mv?adiff(wy,P.yaw)*dt*3:0}
 else if(m===33){P.vx=P.vz=P.vy=P.sp=0;P.y=gl(P.x,P.z,P.y);if(mv>.3||I.jp||I.dp&&now>P.vst){P.mode=0;SFX.swing()}}}

// ───────── Volleyball ─────────
const VBB=HS(VBX,VBZ),VBL=mesh(merge([[sph(26,18),p=>floor((atan2(p.y,p.x)/TAU+1)*6)%2?'#ffd23d':'#1f6fbf',M4(0,0,0,0,0,0,.27)]]),SHINY),VRI=new T.Mesh(new T.RingGeometry(.55,.75,32).rotateX(-PI/2),new T.MeshBasicMaterial({color:'#ff3b4e',transparent:true,opacity:.9,depthWrite:false})),VO=[4,5].map((k,i)=>{const r=rigB(BADH[k]);STF.add(r.g);return{i,r,sc:1,x:VBX+4,z:VBZ-2+i*4,y:0,yaw:-PI/2,sp:0,ph:i,ar:0}}),VBN={on:0,own:null,x:VBX,y:0,z:VBZ,vx:0,vy:0,vz:0,a:0,b:0,s:0,t:0,sch:0,lx:0,lz:0,lt:0};
VRI.renderOrder=2;STF.add(VBL,VRI);const vbT=textP('0 : 0',2.2,.9,'#1c2442','#fff',.72);vbT.position.set(VBX,VBB+3.35,VBZ+4.7);vbT.rotation.y=PI;STF.add(vbT);{const u=vbT.clone();u.rotation.y=0;STF.add(u)}
let vbS='';const vbZ=()=>{const s=VBN.a+' : '+VBN.b;if(s===vbS)return;vbS=s;const{k,x,tx}=vbT.userData;x.fillStyle='#1c2442';x.fillRect(0,0,k.width,k.height);x.fillStyle='#fff';x.fillText(s,256,k.height*.54,490);tx.needsUpdate=true};
function vbSch(tx,tz,T_){const B=VBN;let y1=VBB+.25;for(let i=0;i<8;i++){const vx=(tx-B.x)/T_,vy=(y1-B.y)/T_+4.5*T_,tn=(VBX-B.x)/vx,yn=B.y+vy*tn-4.5*tn*tn;B.vx=vx;B.vz=(tz-B.z)/T_;B.vy=vy;if(tn<=0||yn>VBB+2.75)break;T_+=.12}B.lx=tx;B.lz=tz;B.lt=now+T_;SFX.plopp()}
function vbHit(q,ax,luft){const B=VBN;if(B.s!==1&&B.s!==0||B.s===1&&B.x>VBX+.3)return false;const d=hypot(q.x-B.x,q.z-B.z);if(B.s===0&&B.sv!==0||B.s===1&&(d>2.15||B.y-q.y>3||B.y-q.y<-.5))return false;if(B.s===1&&B.vx>0)return false;const sm=luft&&B.y>VBB+1.5;B.s=1;B.sch=sm?1:0;vbSch(VBX+2+Math.random()*5.2,clamp(VBZ+ax*3.2+(Math.random()-.5)*1.6,VBZ-3.6,VBZ+3.6),(sm?.72:1.55)*(1-rk('schme')*.09));if(sm){SFX.slap();shake=max(shake,.15);inc('schmett')}return true}
function vbStart(){Object.assign(VBN,{on:1,own:NET.me,a:0,b:0,s:0,sv:0,t:now+.2});inc('svb');gain(8);SFX.pfiff();toast('Klapsen schlägt auf. Bis fünf.')}
function vbPunkt(w){const B=VBN;B[w?'b':'a']++;B.s=2;B.sv=w;B.t=now+1.7;SFX[w?'no':'gate']();if(!w){gain(8);confetti(B.x,VBB+1,B.z,10)}toast(B.a+' : '+B.b,1);
 if(max(B.a,B.b)>=5){B.on=0;B.t=now+4;if(!w){inc('ssieg');gain(90);SFX.up();confetti(P.x,P.y+3,P.z,70);toast('Satz gewonnen!',1)}else{toast('Satz verloren. Nochmal?')}}}
function vbTick(dt){const B=VBN;let ow=B.own===NET.me&&B.on;
 if(ow){if(hypot(P.x-VBX,P.z-VBZ)>24||P.mode>5){B.on=0;ow=0;toast('Spiel abgebrochen.')}
  else if(B.s===0){if(B.sv===0){B.x=P.x+sin(P.yaw)*.8;B.z=P.z+cos(P.yaw)*.8;B.y=P.y+1.25*scl()+.25+abs(sin(now*4))*.25;B.vx=B.vy=B.vz=0;if(P.x>VBX-.6)P.x=VBX-.6}else{const o=VO[0];B.x=o.x-.5;B.z=o.z;B.y=VBB+1.9;if(now>B.t){B.s=1;B.sch=0;vbSch(VBX-2.5-Math.random()*4.5,VBZ+(Math.random()-.5)*6,1.75);o.ar=now+.4}}}
  else if(B.s===1){B.vy-=9*dt;B.x+=B.vx*dt;B.y+=B.vy*dt;B.z+=B.vz*dt;if(P.x>VBX-.5&&P.x<VBX+9&&abs(P.z-VBZ)<5)P.x=VBX-.5;
   if(B.vx>0){let n=VO[0];if(hypot(VO[1].x-B.lx,VO[1].z-B.lz)<hypot(n.x-B.lx,n.z-B.lz))n=VO[1];if(B.w0!==B.lt){B.w0=B.lt;B.ok=Math.random()>(B.sch?.55:.16+B.a*.02)}const d=geh(n,B.lx+.35,B.lz,B.sch?3.1:4.3,dt);if(B.ok&&d<.9&&B.y<VBB+1.35&&B.vy<0){n.ar=now+.4;B.sch=0;vbSch(VBX-1.6-Math.random()*5.8,VBZ+(Math.random()-.5)*7,max(1.25,1.8-(B.a+B.b)*.05));B.ok=0}}
   if(B.y<VBB+.2)vbPunkt(B.x>VBX?0:1)}
  else if(now>B.t){B.s=0;B.t=now+1.1}
  if(B.s!==1||B.vx<=0)for(const o of VO)geh(o,VBX+3.4+o.i*1.2,VBZ-2+o.i*4,2.6,dt)}
 else if(!B.on||B.own!==NET.me){let v=null,id=null;for(const p of peers())if(Array.isArray(p.presence.vb)){v=p.presence.vb;id=p.peer;break}
  if(v){B.own=id;B.on=2;if(v!==B.vl){B.vl=v;B.x=num(v[0],-90,-30);B.y=num(v[1],0,30);B.z=num(v[2],230,280);B.vx=num(v[3],-40,40);B.vy=num(v[4],-40,40);B.vz=num(v[5],-40,40);B.a=num(v[6],0,9)|0;B.b=num(v[7],0,9)|0;B.s=num(v[8],0,2)|0;VO.forEach((o,i)=>{o.nx=num(v[9+i*2],-90,-30);o.nz=num(v[10+i*2],230,280)});B.lx=num(v[13],-90,-30);B.lz=num(v[14],230,280)}else if(B.s===1){B.vy-=9*dt;B.x+=B.vx*dt;B.y+=B.vy*dt;B.z+=B.vz*dt}for(const o of VO)geh(o,o.nx??o.x,o.nz??o.z,4.3,dt)}
  else if(B.on===2){B.on=0;B.own=null}if(!B.on){B.x=VBX-3;B.y=VBB+.27;B.z=VBZ;if(now>B.t)B.a=B.b=0;for(const o of VO){geh(o,VBX+3.4+o.i*1.2,VBZ-2+o.i*4,2,dt)}}}
 vbZ();VBL.position.set(B.x,B.y,B.z);VBL.rotation.x+=dt*(B.s===1?9:0);VRI.visible=B.on&&B.s===1&&B.vx<0;VRI.position.set(B.lx,VBB+.09,B.lz);VRI.scale.setScalar(1+.15*sin(now*12));if(B.on)blob(B.x,VBB,B.z,.3);
 for(const o of VO){o.y=HS(o.x,o.z);const v=(o.x-cam.position.x)**2+(o.z-cam.position.z)**2<14000;o.r.g.visible=v;if(!v)continue;if(!o.sp)o.yaw+=adiff(-PI/2,o.yaw)*dt*6;rigP(o,dt,{up:o.ar>now});if(!o.sp&&o.ar<now){o.r.p[0].rotation.x=o.r.p[1].rotation.x=-.8+.1*sin(now*3+o.i)}blob(o.x,o.y,o.z,.45);o.sp=0}}

// ───────── Klapsen, Aktionen ─────────
function strSlap(){if(!strand()&&P.mode<28)return false;const m=P.mode,vor=(x,z,R)=>{const dx=x-P.x,dz=z-P.z,d=hypot(dx,dz);return d<R&&(d<.8||(dx*sin(P.yaw)+dz*cos(P.yaw))/d>.1)};
 if(m===31){sandWig();return true}if(m===33)return true;
 if(m===29){if(P.slapCd<=0){P.slapCd=2.2;P.dash=.8;act('shp',r2(P.x),r2(P.z));}return true}
 if(m===32){if(P.slapCd<=0){P.slapCd=1.6;P.dash=.6;SFX.quietsch();P.yaw+=.2}return true}
 if(m===28){if(P.slapCd<=0&&!P.sw){P.slapCd=1.4;P.dash=.7;SFX.splash()}return true}
 if(P.slapCd<=0&&(m===0||m===4)&&VBN.on){const B=VBN;if(B.own===NET.me&&vbHit(P,vbZiel(),m===4)||B.own!==NET.me&&B.s===1&&B.vx<0&&hypot(P.x-B.x,P.z-B.z)<2.15&&abs(B.y-P.y-1.2)<1.8&&(act('svh',B.own,r2(vbZiel()),m===4?1:0),1)){P.slapCd=.4;avatar&&(avatar.u.slap=.3);SFX.swing();if(B.own!==NET.me)gain(4);return true}}
 if(m===30){if(P.slapCd<=0){P.slapCd=.5;avatar&&(avatar.u.slap=.3);SFX.swing();P.slapAt=now+.08}return true}
 return false}
const vbZiel=()=>{const w=cos(camYaw)*I.y+sin(camYaw)*I.x;return clamp(w,-1,1)};
function slapStr(){if(!strand())return false;const fx=sin(P.yaw),fz=cos(P.yaw),hit=(x,z,R,y)=>{const dx=x-P.x,dz=z-P.z,d=hypot(dx,dz);return d<R&&abs((y??P.y)-P.y)<2.2&&(d<.8||(dx*fx+dz*fz)/d>.2)};
 if(moA.m&&moA.t>now&&hypot(moA.m.x-P.x,moA.m.z-P.z)<4.5){moA.w=1;moA.t=now;SFX.slap();SFX.moewe();puff(moA.m.x,moA.m.y,moA.m.z,12,3,2);inc('mowkl');gain(10);return true}
 for(const o of GD)if(o.st!==2&&hit(o.x,o.z,2.3)){act('sgk',o.i);fahnd(1,16);return true}
 for(let i=0;i<TAF.length;i++)if(hit(TAF[i].x,TAF[i].z,2.4)){const t=TAF[i];SFX.slap();SFX.dumpf();t.f=now;if((S.ka|0)===7&&!(S.tf>>i&1)){if(HAIA.t>now){S.tf|=1<<i;inc('staf');t.um=1;gain(30);puff(t.x,t.y+1,t.z,20,3,4);toast(kaN()+' von 3',1);dirty=true;fahnd(1,8)}else toast('Moni schaut zu. Erst wenn alle wegrennen.')}return true}
 let b=null,bd=9;for(const o of BP)if(o.fl<now&&o.k!=='k'){const l=o.s&&o.s.visible,x=l&&o.k==='b'?o.s.position.x:o.x,z=l&&o.k==='b'?o.s.position.z:o.z,d=hypot(x-P.x,z-P.z);if(d<bd&&(hit(x,z,2.4)||d<1.2)){bd=d;b=o}}
 if(b){const l=b.k==='l'&&b.s.visible;act('srk',b.i,l?0:1);if(l){P.ser=now-(P.seT||-9)<7?(P.ser|0)+1:1;P.seT=now;inc('sruck');if(P.ser>1){toast('Klapskur × '+P.ser,1);gain(P.ser*3)}}shake=max(shake,.15);fahnd();return true}
 for(const c of SBU)if(c.t<now&&hit(c.x,c.z,2.3)){act('sbz','#'+c.i);return true}for(const[id,r]of remotes)if(r.sb&&r.sb[2]>0&&hit(r.sb[0],r.sb[1],2.2)){act('sbz',id);return true}if(P.sb&&hit(P.sb[0],P.sb[1],1.9)){act('sbz',NET.me);return true}
 for(const q of WBAL)if(hit(q.x,q.z,2.2)){stoss(q,fx,fz,13);SFX.plopp();SFX.slap();return true}
 for(const k of KRB)if(k.t<now&&hit(k.x,k.z,1.9)){k.t=now+3;SFX.slap();SFX.klick();gain(3);inc('skrebs');return true}
 return false}
const PALB={n:0};
function strCtx(){const m=P.mode;if(SPR.l.length)return{t:'weiter',f:weiter};
 if(m===29||m===32)return{t:'vonbord',f:vonBord};if(m===28)return P.sw?null:HS(P.x,P.z)>-1.6||rk('fed')?{t:'brettweg',h:.6,f:()=>{P.bd=0;P.mode=3;if(HS(P.x,P.z)>-1.6)strUfer();SFX.gate()}}:null;if(m===30)return{t:'schuhe',h:.5,f:()=>{P.rol=0;P.mode=0;P.roll=P.pitch=0;SFX.gate()}};if(m>27)return null;
 if(!P.ab&&(m===0||m===1||m===3))for(let i=0;i<2;i++){const o=FLAO[i].position;if(hypot(P.x-o.x,P.z-o.z)<3.4&&P.y>-1.5)return{t:'flamingo',k:i,f:()=>{P.x=o.x;P.z=o.z+(i?-3:3);P.mode=32;P.y=0;P.yaw=i?PI:0;camYaw=P.yaw;P.pv=0;P.jv=0;P.vx=P.vz=0;P.rol=P.bd=0;SFX.quietsch();inc('sflam')}}}
 if(!S.s.post&&(S.ka|0)===0&&hypot(P.x-FLPO[0],P.z-FLPO[1])<2)return{t:'post',f:()=>{inc('post');gain(25);SFX.plopp();rede('Zettel in der Flasche',['«An alle, die das lesen und einen Schnabel haben:»','«Im Süden, übers Wasser, liegt ein Strand. Der Sand ist warm. Er gehörte einmal uns.»','«Kommt. Nehmt den Flamingo. Und bringt Humor mit. Pasqual»'])}};
 if(!strand())return null;
 if(m===3||m===0)for(const o of JS)if(!o.own&&hypot(P.x-o.x,P.z-o.z)<4.2)return{t:'jetski',k:o.i,f:()=>act('sjk',o.i)};if(m!==0&&m!==1)return null;const d=(x,z)=>hypot(P.x-x,P.z-z);
 if(d(PASO.position.x,PASO.position.z)<2.6)return{t:'reden',f:()=>{P.yaw=atan2(PASO.position.x-P.x,PASO.position.z-P.z);pasRede()}};
 if((S.ka|0)>=9&&d(...FEUER)<3.2&&FEST.t<now)return{t:'feuer',h:.9,f:()=>act('sfe')};
 if(P.bd&&d(...SURF)<7||!P.bd&&d(SURF[0]-4.7,SURF[1])<2.6)return{t:'brett',k:P.bd,f:()=>{if(P.bd){P.bd=0;SFX.stone()}else{P.bd=1+floor(Math.random()*3);P.rol=0;SFX.up();if(!S.s.brett)toast('Trag es ins Wasser.');inc('brett')}}};
 if(d(ROLB[0],ROLB[1]-3.9)<3.2)return{t:'rolli',f:()=>{P.rol=1;P.bd=0;P.mode=30;P.pitch=0;SFX.up();inc('sroll');if(S.s.sroll<2)gain(10)}};
 if(d(FUND[0]+2.6,FUND[1]-2.3)<2.4)return{t:'haikost',k:S.wear===8?1:0,h:.7,f:()=>{if(S.wear===8)S.wear=0;else{if(S.wear>0&&items[S.wear])items[S.wear].t=now+1;S.wear=8;if(!S.s.haik)gain(20);inc('haik')}SFX.gate();dirty=true}};
 if(!P.gl&&d(GELA[0],GELA[1]-3.5)<3.6)return{t:'glace',h:.35,f:()=>{nimmGl(1+floor(Math.random()*4));fahnd(2,9);sfxAt('hm',GELA[0],GELA[1])}};
 if(!P.gl)for(const o of BP)if(o.k==='w'&&o.gl&&!(o.gt>now)&&o.fl<now&&d(o.x,o.z)<1.9)return{t:'glklau',k:o.i,f:()=>{act('sgp',o.i);nimmGl(o.gl);inc('sgkl');fahnd()}};
 if(!VBN.on&&P.x<VBX+1&&abs(P.x-VBX+4)<5&&abs(P.z-VBZ)<4.6)return{t:'volley',f:vbStart};
 if(!P.tu)for(const u of TUX)if(u.t<now&&d(u.x,u.z)<2){const w=BP.find(o=>o.tu===u.i),l=w&&w.s.visible;return{t:'tuch',k:u.i,h:l?1.25-rk('tuch')*.3:.25,f:()=>{act('stu',u.i);P.tu=u.c+1;inc('stuch');gain(l?14:5);SFX.rip();if(l)fahnd()}}}
 if(P.sb&&d(P.sb[0],P.sb[1])<2.6||!P.sb&&P.sp<.6&&P.mode===0&&!P.bd&&!P.tu&&HS(P.x,P.z)>.25&&P.z<zU(P.x)+13&&!SBU.some(b=>d(b.x,b.z)<4)){const n=P.sb?P.sb[2]:0;if(n<4||n===4&&(S.mu|0)>=3)return{t:'burg',k:n,h:1.05-rk('burg')*.2,f:()=>{if(!P.sb){P.sb=[r2(P.x+sin(P.yaw)*1.7),r2(P.z+cos(P.yaw)*1.7),0,0];inc('sburg')}P.sb[2]++;P.sb[3]=now;if(P.sb[2]===5){S.mu-=3;inc('sburg5');gain(60);SFX.up();confetti(P.sb[0],P.y+2,P.sb[1],30)}else{gain(8);SFX.stone()}puff(P.sb[0],HS(P.sb[0],P.sb[1])+.4,P.sb[1],14,2,3);dirty=true}};if(n===4&&now>(P.muH||0)){P.muH=now+14;toast('Für die Fahne fehlen Muscheln: '+(S.mu|0)+' von 3')}}
 if(d(STR,325)<4&&now>(P.stT||0))return{t:'sperre',f:()=>{P.stT=now+6;inc('sperre');rede('Schild',(S.ka|0)>=10?['«Klapswil, 3 km. Strasse gesperrt.»','Im frischen Teer: ein Watschelpfad. Ganz viele kleine Füsse, alle in dieselbe Richtung.']:['«Klapswil, 3 km. Strasse gesperrt.»'])}};
 return null}
function strUfer(){P.sw=null;P.rl=null;P.kd=0;P.ab=0;P.x=clamp(P.x,-138,138);P.z=zU(P.x)+4;P.y=HS(P.x,P.z);P.vx=P.vy=P.vz=0;P.mode=0;P.pitch=P.roll=0;P.yaw=0;P.safe=now+2;P.ride=null}
// Beim Eintauchen: mit Brett wird gepaddelt, Rollschuhe bleiben zurück
function strNass(){if(P.rol){P.rol=0}if(P.bd&&strand()){P.mode=28;P.y=0;P.vy=0;P.vx*=.4;P.vz*=.4;P.sw=null;P.launch=false;P.pitch=P.roll=0;puff(P.x,.05,P.z,12,2,3);SFX.splash();return true}P.bd=0;return false}
function strDive(){if(P.tu&&strand()&&P.mode===0&&P.y>.3){P.mode=33;P.vst=now+.3;SFX.swing();inc('starn');return true}return false}

// ───────── Ereignisse ─────────
const ev9=onEvent;onEvent=(e,by)=>{const[k,a,b,c,d,f,g,h]=e,my=by===NET.me,wo=(x,z)=>hypot(x-P.x,z-P.z);
 if(k==='srk'){const o=BP[num(a,0,BP.length-1,-1)|0];if(!o||o.fl>now)return;const x=o.x,z=o.z;o.fk=b===1&&o.k!=='b';o.fl=now+(o.fk?2.6:3.4);o.jg=null;if(b!==1)o.rq=now+75;sfxAt('slap',x,z);setTimeout(()=>sfxAt(pick(['hm','juhu','aww']),x,z),90);puff(x,o.y+.7,z,16,4,3);if(my){inc('shau');if(now>(o.xp||0)){o.xp=now+16;gain(7)}}}
 else if(k==='stu'){const u=TUX[num(a,0,TUX.length-1,-1)|0];if(!u||u.t>now)return;u.t=now+70;u.o.visible=false;const w=BP.find(o=>o.tu===u.i);if(w&&HAIA.t<now&&w.s.visible){w.jg=by;w.jt=now+9;w.js=now+1.1;sfxAt('hm',w.x,w.z);puff(w.x,w.y+.3,w.z,18,3,2.5)}}
 else if(k==='stb'){const u=TUX[num(a,0,TUX.length-1,-1)|0];if(u)u.t=min(u.t,now+2);if(my)inc('stverl')}
 else if(k==='sgp'){const o=BP[num(a,0,BP.length-1,-1)|0];if(o){o.gt=now+40;o.fl=now+1.2;o.fk=0;sfxAt('aww',o.x,o.z)}}
 else if(k==='sgk'){const o=GD[num(a,0,2,-1)|0];if(!o)return;o.st=2;o.t=3.4;o.tg=0;sfxAt('slap',o.x,o.z);sfxAt('hm',o.x,o.z);puff(o.x,o.y+1.2,o.z,18,4,4);if(my){inc('sgkh');gain(8);if(o.i===2&&!S.s.zw){inc('zw');rede('Frau Zwicky',['Unerhört! Ein Pinguin! An MEINER Promenade!'])}}}
 else if(k==='spf'){const o=GD[num(a,0,2,-1)|0];if(o)sfxAt(o.i?'hm':'pfiff',o.x,o.z,90,1.2)}
 else if(k==='sfa'){const i=num(b,0,2)|0;if(a===NET.me){if(P.mode>25&&P.mode!==30||P.safe>now)return;SFX.slap();SFX.squawk();shake=.4;P.tu=P.gl=P.bd=P.rol=0;P.fa=0;inc('sfang');fade(()=>{P.mode=31;P.fr3=0;P.x=KIND[0]-6+(NET.me.charCodeAt(0)%5)*1.6;P.z=KIND[1]+7;P.y=HS(P.x,P.z)-.6;P.yaw=PI;P.vx=P.vz=0;P.launch=false;toast(GDN[i]+' hat dich eingebuddelt. Zapple!')})}else{const r=remotes.get(a);if(r)sfxAt('slap',r.x,r.z)}}
 else if(k==='shai'){if(now<HAIA.cd)return;HAIA.t=now+num(a,15,40,22);HAIA.cd=HAIA.t+18;if(amS()){SFX.sirene();SFX.pfiff();toast('HAIALARM!',1);for(let i=0;i<5;i++)setTimeout(()=>{const o=pick(BP);sfxAt(pick(['hm','juhu']),o.x,o.z,90,1.3)},400+i*330)}if(my){inc('shai');gain(35)}}
 else if(k==='sbz'){if(typeof a==='string'&&a[0]==='#'){const q=SBU[num(+a.slice(1),0,3,-1)|0];if(!q||q.t>now)return;q.t=now+65;q.d=1;sfxAt('dumpf',q.x,q.z);sfxAt('schnee',q.x,q.z);setTimeout(()=>sfxAt('aww',q.x,q.z),300);puff(q.x,q.y0+.5,q.z,34,4,4);if(my){inc('szer');gain(7);fahnd()}}
  else if(a===NET.me){if(P.sb){puff(P.sb[0],HS(P.sb[0],P.sb[1])+.5,P.sb[1],34,4,4);sfxAt('dumpf',P.sb[0],P.sb[1]);if(!my)toast((remotes.get(by)?.name||'Jemand')+' hat deine Burg zertrampelt!');P.sb=null}}else{const r=remotes.get(a);if(r&&r.sb){puff(r.sb[0],HS(r.sb[0],r.sb[1])+.5,r.sb[1],34,4,4);sfxAt('dumpf',r.sb[0],r.sb[1]);if(my){inc('szer');gain(7)}}}}
 else if(k==='sbb'){const q=WBAL[num(a,0,2,-1)|0];if(q){q.x=num(b,-145,145);q.y=num(c,-2,40);q.z=num(d,190,275);q.vx=num(f,-20,20);q.vy=num(g,-5,12);q.vz=num(h,-20,20);q.k=now+.25;if(my)inc('swb');else sfxAt('plopp',q.x,q.z)}}
 else if(k==='sjk'){const o=JS[num(a,0,2,-1)|0];if(!o||o.own&&o.own!==by)return;o.own=by;o.lt=now+2;if(my){P.mode=29;P.js=o.i;P.x=o.x;P.z=o.z;P.y=0;P.yaw=o.yaw;P.pv=P.jv=P.vx=P.vz=0;P.rol=P.bd=0;P.lu=0;P.tr=0;SFX.hupe();if(!S.s.sjet)gain(30);inc('sjet')}}
 else if(k==='sjp'){const o=JS[num(a,0,2,-1)|0];if(o){o.own=null;o.pk=now;o.x=num(b,-150,150);o.z=num(c,-150,300);o.yaw=num(d,-9,9)}}
 else if(k==='shp')sfxAt('hupe',num(a,-160,160),num(b,-160,300),110,1.1);
 else if(k==='svh'){if(a===NET.me&&VBN.on&&VBN.own===NET.me){const r=remotes.get(by);if(r)vbHit({x:VBN.x,z:VBN.z,y:r.y},num(b,-1,1),c===1)}}
 else if(k==='sfe'){if(FEST.t>now)return;FEST.t=now+48;if(wo(...FEUER)<90){SFX.up();SFX.juhu();toast('Strandfest!',1);for(let i=0;i<9;i++)setTimeout(()=>{confetti(FEUER[0]+(Math.random()-.5)*14,HS(...FEUER)+5+Math.random()*4,FEUER[1]+(Math.random()-.5)*14,26,5);sfxAt('pop',FEUER[0],FEUER[1],90)},500+i*1700)}if(my||wo(...FEUER)<14){inc('sfest');gain(30)}}
 else ev9(e,by)};

// ───────── Haltungen ─────────
const HUEG=merge([[LOFT([[0,2.3,2.0,0,2.2],[.3,1.9,1.6,0,2.2],[.52,1.1,.95,0,2.2],[.58,.5,.45,0,2]],20).rotateX(-PI/2),p=>mixc('#c99a5c','#e0b476',p.y*2)],...[-1,1].map(s=>[LIMB([[s*.5,.5,.4],[s*.62,.66,.5]],[.07,.05],8),'#e8364f'])]);SHARED.add(HUEG);
function strPose(o,m,st,q){const u=o.u,s=SCALE[st],an=(k,g,mat,f)=>{let e=u[k];if(e&&e.g_!==g){e.removeFromParent();e=u[k]=null}if(g&&!e){e=u[k]=mesh(g,mat);e.g_=g;f(e)}return e};
 const c=an('stu',q.tu?TUG[q.tu-1]:null,LAM,e=>o.add(e));if(c){if(m===33){c.position.set(0,.86*(st?1:.8),0);c.rotation.set(0,PI/2,0);c.scale.set(1.35,3,.85)}else if(m===1||m===3||m===2){c.position.set(0,.95,-.1);c.rotation.set(0,0,0);c.scale.set(.75,1,.6)}else{const w=min(1,q.sp/5);c.position.set(0,.62,-.52-w*.25);c.rotation.set(PI/2-.12+w*.6+sin(now*9)*.06*w,0,0);c.scale.set(.78,1,.45)}}
 const g=an('sgl',q.gl?GLAG[q.gl-1]:null,LAM,e=>u.b.add(e));if(g){g.position.set(-.42,.98,.36);g.scale.setScalar(1.35);u.R.rotation.set(-1.5,0,-.35)}
 const b=an('sbd',q.bd?BRG[q.bd-1]:null,SHINY,e=>o.add(e));if(b){const au=m===28;b.scale.setScalar((au?1.15:1)/s*.82);if(au){b.position.set(0,.02,0);b.rotation.set(-q.pi,0,0)}else{b.position.set(-.62,.75,0);b.rotation.set(-.25,0,PI/2)}}
 const r=an('srl',q.rol?ROLG:null,SHINY,e=>u.b.add(e));if(r){r.position.set(0,-.05,.03);r.scale.setScalar(1.25)};
 const f=an('sfl',m===32?FLAG:null,SHINY,e=>o.add(e));if(f)f.scale.setScalar(1/s);const h=an('shg',m===31?HUEG:null,LAM,e=>o.add(e));if(h){h.position.set(0,.55,0);h.scale.setScalar(.95)}
 if(m===28){if(q.sw){u.tilt.rotation.set(-q.pi+.12,0,q.ro);u.b.rotation.y=1.05;u.L.rotation.set(0,0,1.25+sin(now*6)*.15);u.R.rotation.set(0,0,-1.25-sin(now*5)*.15);u.b.position.y=-.52}else{u.tilt.rotation.set(PI/2,0,0);u.tilt.position.y=.5;u.L.rotation.set(sin(now*7)*.9*min(1,q.sp/2),0,.9);u.R.rotation.set(-sin(now*7)*.9*min(1,q.sp/2),0,-.9)}}else if(u.sb8){u.b.position.y=-.62}u.sb8=m===28;
 if(m===29){o.position.y+=.42;u.tilt.rotation.set(-q.pi+.1,0,q.ro);u.L.rotation.set(-1.35,0,.15);u.R.rotation.set(-1.35,0,-.15)}
 if(m===30){const w=sin(now*6.5)*min(1,q.sp/4);o.position.y+=.13*s;u.tilt.rotation.set(-q.pi+.2*min(1,q.sp/7),0,q.ro+w*.16);u.L.rotation.set(-w*.8,0,.6);u.R.rotation.set(w*.8,0,-.6);u.A.position.z=.08+w*.16;u.B.position.z=.08-w*.16}
 if(m===31){const w=u.wig>now;u.tilt.rotation.z=w?sin(now*40)*.14:sin(now*2)*.03;u.L.rotation.set(-.6,0,2.2+(w?sin(now*30)*.5:0));u.R.rotation.set(-.6,0,-2.2-(w?sin(now*28)*.5:0))}
 if(m===32){u.tilt.rotation.set(-q.pi,0,q.ro);u.L.rotation.set(-.5,0,.8+sin(now*3)*.1);u.R.rotation.set(-.5,0,-.8-sin(now*3)*.1);u.b.position.y=-.46;u.fl8=1}else if(u.fl8){u.fl8=0;u.b.position.y=-.62}
 if(m===33){u.tilt.rotation.set(PI/2,0,0);u.tilt.position.y=.42;u.L.rotation.set(0,0,.2);u.R.rotation.set(0,0,-.2)}}
const strD=()=>P.mode===28?P.sw?9.2:7.5:P.mode===29?10.5+min(4,P.sp*.18):P.mode===30?8.2+min(2,P.sp*.15):P.mode===31?5.5:P.mode===32?10:7;

// ───────── Netz und Ablauf ─────────
const strPack=()=>NET.host&&plyr().some(p=>p.z>165)?[...GD.map(o=>[r2(o.x),r2(o.y),r2(o.z),r2(o.yaw%TAU),o.st,r2(o.sp),o.tg?1:0]),round(max(0,HAIA.t-now))]:null,vbPack=()=>VBN.on===1&&VBN.own===NET.me?[...[VBN.x,VBN.y,VBN.z,VBN.vx,VBN.vy,VBN.vz].map(r2),VBN.a,VBN.b,VBN.s,...VO.flatMap(o=>[r2(o.x),r2(o.z)]),r2(VBN.lx),r2(VBN.lz)]:null;
const strM=()=>[P.tu,P.gl,gesucht(),P.bd,P.sw?1:0,P.rol];
let stLa=null;function strSync(dt){const h=NET.room&&NET.room.peers().find(p=>p.peer===NET.hostId),q=h&&h.presence.st;if(Array.isArray(q)&&q!==stLa){stLa=q;GD.forEach((o,i)=>{const a=q[i];if(Array.isArray(a)){o.n_=[num(a[0],-150,150),num(a[1],-3,30),num(a[2],200,331),num(a[3],-9,9)];o.st=num(a[4],0,2)|0;o.sp=num(a[5],0,9);o.tg=a[6]===1?1:0}});const r=num(q[3],0,40);if(r>1&&HAIA.t<now){HAIA.t=now+r;HAIA.cd=HAIA.t+18}}
 const k=1-exp(-dt*9);for(const o of GD)if(o.n_){const f=hypot(o.n_[0]-o.x,o.n_[2]-o.z)>10?1:k;o.x=lerp(o.x,o.n_[0],f);o.y=lerp(o.y,o.n_[1],f);o.z=lerp(o.z,o.n_[2],f);o.yaw+=adiff(o.n_[3],o.yaw)*k}}
const burgV=new Map();function burgen(){for(const b of SBU){const g=SABG[b.t>now?0:b.k];if(b.o.geometry!==g)b.o.geometry=g}const seen=new Set(),ze=(id,q)=>{seen.add(id);let v=burgV.get(id);if(!v||v.x!==q[0]||v.z!==q[1]){v&&v.o.removeFromParent();v={x:q[0],z:q[1],o:setz(SABG[1],q[0],q[1],0,HS(q[0],q[1])-.03)};burgV.set(id,v)}v.o.geometry=SABG[clamp(q[2],0,5)]};if(P.sb)ze('me',P.sb);for(const[id,r]of remotes)if(r.sb)ze(id,r.sb);for(const[id,v]of burgV)if(!seen.has(id)){v.o.removeFromParent();burgV.delete(id)}}
let bpX=0,trT=0,trI=0;const TRL=[0,4,7,4,9,7,4,7,5,9,12,9,7,4,2,-1];
function strTick(dt){const t=ck(),cz=cam.position.z,nah=cz>120&&cam.position.y>-8;STF.visible=nah;STG.visible=cam.position.y>-12;
 if(play){if(P.rol&&P.mode===0){if(strand()&&P.y>-.1)P.mode=30;else P.rol=0}if(P.rol&&![0,2,4,30].includes(P.mode))P.rol=0;if(P.bd&&![0,1,2,4,28].includes(P.mode)||P.z<166)P.bd=0;if(P.mode===28&&!P.bd)P.bd=1;if(P.mode!==28)P.sw=null;if(P.gl&&now>P.glT){P.gl=0;SFX.blub();toast('Geschmolzen.')}if(P.gl&&P.mode===3)P.gl=0;if(P.tu&&P.mode===3&&!strand()&&0)P.tu=0;
  hitze(dt);if(strand()&&!S.s.strand&&P.z>222){inc('strand');gain(60);toast('Bad Klaps',1)}
  if(SPR.l.length&&now>SPR.t)weiter();
  if(P.mode===4&&P.rol&&P.launch&&P.y0!==undefined&&0)0;
  // Sprungbrett
  if((P.mode===0||P.mode===4&&P.vy<0)&&abs(P.x-SPRB.x)<.9&&abs(P.z-SPRB.z-1.0)<2.3&&P.y<SPRB.y+.25&&P.y>SPRB.y-.4){if(P.mode===4||I.jump||I.jp){P.y=SPRB.y+.1;P.vy=10.5;P.mode=4;toAir(0);P.launch=true;P.vz-=2.5;SFX.quietsch();inc('sbrettl')}}
  // Haifisch: wer den Badenden nahe kommt, löst Alarm aus
  if(S.wear===8&&swimS()&&P.y>-1.6){let d=99;for(const o of BP)if(o.k==='b'&&o.s.visible)d=min(d,hypot(o.s.position.x-P.x,o.s.position.z-P.z));if(d<34&&now>(P.haT||0)){P.haT=now+max(.32,d*.045);SFX.beat()}if(d<11&&now>HAIA.cd)act('shai',22+rk('hai')*5)}
  if(P.mode===1&&P.sp>3.5)for(const c of SBU)if(c.t<now&&hypot(c.x-P.x,c.z-P.z)<1.2)act('sbz','#'+c.i);
  if(P.sb&&now-P.sb[3]>420)P.sb=null;
  if(strand()&&P.mode===2&&P.rol){}}
 FLP_.visible=!S.s.post&&(S.ka|0)===0&&hypot(FLPO[0]-cam.position.x,FLPO[1]-cz)<120;if(FLP_.visible){FLP_.position.set(FLPO[0],H(FLPO[0],FLPO[1])+.2,FLPO[1]);FLP_.rotation.set(-.4,.7,sin(now*1.6)*.12);if(Math.random()<dt*1.2)puff(FLPO[0],FLP_.position.y+.4,FLPO[1],1,.4,1.2,-.5,1.2)}
 FLAO.forEach((o,i)=>{o.position.y=sin(now*1.4+i)*.07;o.rotation.z=sin(now*1.1+i)*.05;o.visible=!(P.mode===32&&hypot(P.x-o.position.x,P.z-o.position.z)<5)});jsAll(dt);
 for(const r of remotes.values())if(r.o&&(r.z>150||r.mode>27||r.stq&&r.stq.tu))strPose(r.o,r.mode,r.o.u.st,Object.assign(r.stq||{},{sp:r.sp,pi:r.pitch,ro:r.roll}));else if(r.o&&r.o.u.stu)strPose(r.o,r.mode,r.o.u.st,{});
 if(avatar&&play){strPose(avatar,P.mode,avatar.u.st,{tu:P.tu,gl:P.gl,bd:P.bd,sw:P.sw,rol:P.rol,sp:P.sp,pi:P.pitch,ro:P.roll});if(P.hz>70&&P.mode===0&&P.brand)avatar.u.tilt.rotation.z=sin(now*3)*.06}
 if(NET.host){if(plyr().some(p=>p.z>165))gdAI(plyr().map(p=>({...p,fa:p.id===NET.me?gesucht():remotes.get(p.id)?.stq?.fa||0})),dt)}else strSync(dt);
 if(!nah&&!(play&&P.z>165))return;
 wellenTick();bpTick(dt);gdDraw(dt);muTick();moTick(dt);krTick(dt);wbTick(dt);vbTick(dt);burgen();
 for(const u of TUX)if(!u.o.visible&&now>u.t)u.o.visible=true;BOO.forEach((o,i)=>{const w=wvAt(BOJ[i][0],BOJ[i][1],t);o.position.y=(w?w.y:0)+sin(now*1.6+i)*.07;o.rotation.z=sin(now*1.3+i)*.12});
 TAF.forEach(q=>{const k=q.um?1.42:0,f=now-(q.f||-9);q.k_=lerp(q.k_||0,k,1-exp(-dt*7));q.g.rotation.x=q.k_+(f<1.2&&!q.um?sin(f*22)*.18*(1.2-f):0)});
 posePenguin(PASO,0,FEST.t>now?1.5:0,0,0,dt,now);PASO.position.y=HS(PASO.position.x,PASO.position.z)+(FEST.t>now?abs(sin(now*4.4))*.3:0);{const d=hypot(P.x-PASO.position.x,P.z-PASO.position.z);PASO.rotation.y+=adiff(d<12&&play?atan2(P.x-PASO.position.x,P.z-PASO.position.z):PI,PASO.rotation.y)*dt*4}blob(PASO.position.x,HS(PASO.position.x,PASO.position.z),PASO.position.z,.6);pasL.position.set(PASO.position.x,PASO.position.y+2.1,PASO.position.z);const ka=S.ka|0;pasX.visible=ka===0||kaF()||ka===1&&P.tu>0||ka===3&&P.gl>0;pasX.position.set(PASO.position.x,PASO.position.y+2.75+sin(now*4)*.08,PASO.position.z);
 const fe=FEST.t>now;FEU.visible=fe;if(fe){const k=.9+.15*sin(now*13)+.08*sin(now*21);FEU.scale.set(k,.9+.25*sin(now*9),k);FEU.rotation.y+=dt*2;if(Math.random()<dt*14)puff(FEUER[0]+(Math.random()-.5),FEU.position.y+1.6,FEUER[1]+(Math.random()-.5),1,.6,3,-1.5,1.6);if(now>trT){trT=max(trT+.2,now+.02);if(trT-now>.4)trT=now+.2;const n=TRL[trI++%16];if(trI%8!==3){TRO=392*2**((n+(trI/32|0)%2*5)/12);sfxAt('trommel',FEUER[0],FEUER[1],90,1.4)}if(trI%4===1)sfxAt('dumpf',FEUER[0],FEUER[1],90,.8)}}
 if(play&&strand()&&now>bpX){bpX=now+rnd(1.5,5);const o=pick(BP);sfxAt(HAIA.t>now?pick(['hm','juhu']):Math.random()<.2?'moewe':Math.random()<.25&&o.k==='b'?'juhu':'murmel',o.x,o.z,60,1)}}
tafNeu();
// Karte des Strandes
function strMap(){const k=document.createElement('canvas');k.width=k.height=208;const x=k.getContext('2d'),d=x.createImageData(208,208);for(let j=0;j<208;j++)for(let i=0;i<208;i++){const X=(i/208-.5)*320,Z=255+(j/208-.5)*320,h=Z<=165?-20:HS(X,Z),c=h<-6?[18,64,107]:h<-2?[36,118,160]:h<-.1?[80,180,190]:abs(Z-PRZ)<PRB?[244,236,222]:abs(X-STR)<4.5&&Z>288?[96,92,112]:abs(X)>142&&h>3?[150,112,86]:Z>306?[150,160,84]:h<.6?[206,168,116]:[240,205,140],b=Z>200&&aIn(X,h+1.5,Z,.4);d.data.set([...(b&&Z>288?[196,86,66]:c),255],(j*208+i)*4)}x.putImageData(d,0,0);x.fillStyle='#fff';for(const s of SCHI){x.beginPath();x.arc((s.x/320+.5)*208,((s.z-255)/320+.5)*208,1.7,0,TAU);x.fill()}return k}
const strZiel=()=>{const k=KAP[S.ka|0];return k&&S.s.strand?(kaF()||(S.ka|0)===0?PASQ:k.o()):null};
