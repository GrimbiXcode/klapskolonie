// ═════════ Doppelter Boden: Herr Bodenmann, Untermieter im Rucksack. Tauschfächer, Wohnung, Ereignisse unterwegs ═════════
// Die Wohnung liegt weit draussen (7600 < x < 8000) und antwortet wie die Kabine auf dieselben Fragen wie ein Weltteil (BOH, siehe fernO in b.js).
// Jeder Rucksack hat dort seinen eigenen Platz auf der z-Achse, errechnet aus der Kennung des Besitzers. Drinnen ist man immer winzig: Wer wächst, fliegt hinaus.
// Spielstand: S.bok Kapitel 0 bis 3, S.bom erledigte Mängel (Bits), S.boz geklapste Zügelmänner, S.bof Tauschfächer [[Ding, Zahl, fertig um, neues Ding]]
const BOFX=7800,BOY=100,boIn=x=>x>7600&&x<8000,boSl=id=>{let h=7;for(const c of String(id))h=(h*31+c.charCodeAt(0))%9973;return h%40},boZ=s=>s*42-540;
{const b=BR.indexOf('Rucksack');Object.assign(SK,{
 dopp:{b,n:'Doppelter Boden',m:3,r:'ruck',o:'ruck',q:()=>(S.bok|0)>0,g:'M4 5h16v14H4zM4 14h16M9 16.500h6M12 8v3M10.500 9.500h3'},
 hausord:{b,n:'Haus\u00adordnung',m:2,r:'dopp',o:'ruck',q:()=>(S.bok|0)>0,g:'M6 3h12v18H6zM9 7h6M9 11h6M9 15h3M15 14l1 1 2-3'}})}
ORTZ.ruck=ORTZ.ruck||SK.ruck.g;
ruDef('re','Rechnung',()=>5,'M6 3h12v18l-2-1.500-2 1.500-2-1.500-2 1.500-2-1.500-2 1.500zM9 8h6M9 12h6','Für «diverse Erschütterungen». Gib sie jemandem weiter.');
ruDef('kk','Krebs mit Krawatte',()=>1,'M12 14m-5 0a5 4 0 1 0 10 0a5 4 0 1 0-10 0M7 12L3 9l2-4 2 3M17 12l4-3-2-4-2 3M12 13l-1.200 4L12 19l1.200-2z','Verhandelt für dich. Hart, aber mit Manieren.');
[[24,'Grubenhelm','Riecht nach Schnitzel.'],[25,'Flughafenmütze','Darf überall durch. Glaubt sie.'],[26,'Bademantel','Mit Tuch auf dem Kopf.'],[27,'Monsterkapuze','Das Maul ist die Tür.'],[28,'Korkenhut','Hält Fliegen fern. Und Gespräche.'],[29,'Kipphelm','Oben ist, wo der Pfeil hinzeigt. Beide.'],[30,'Fingerhut','Für grosse Köpfe zu klein.'],[32,'Haimelone','Seriös, mit Flosse.']].forEach(([i,n,t])=>ruDef('w'+i,n,()=>1,RUG.hut,t));
ruDef('w31','Lockenwickler',()=>1,RUG.hut,'Von Herrn Bodenmann. Noch warm.');
ruDef('me','Mensch',()=>1,'M12 4a3 3 0 1 0 .1 0M6 21v-5a6 6 0 0 1 12 0v5','Ist freiwillig hier. Sagt der Rucksack.');
Object.assign(LBT,{boreden:'Reden',boraus:'Hinausklettern',boku:'Anklopfen',boku2:'In seinen Rucksack klettern',bobett:'Hinlegen',bolicht:'An der Schnur ziehen',borein:'In den Rucksack klettern',boklo:'Am Rucksack klopfen',boein:'Menschen einpacken'});
Object.assign(SFX,{
 bozip:()=>{for(let i=0;i<9;i++)tone(300+i*70,360+i*70,.03,.12,'square',i*.028,.002);hiss(2600,.28,.22,2,4200)},
 bobeat:()=>{tone(130,45,.13,.4,'sine',0,.002);hiss(7000,.03,.1,2,6000,.29)},
 boschimpf:()=>{for(let i=0;i<6;i++)tone(520+i%3*90,440+i%2*120,.06,.14,'triangle',i*.075,.004)}});
const BOWK=merge([-2,-1,0,1,2].flatMap(i=>[[cyl(.075,.075,.2,12),i%2?'#ff7fb0':'#8fd0e8',M4(i*.125,1.33-abs(i)*.045,.0,PI/2,0,0)],[cyl(.03,.03,.21,8),'#fff',M4(i*.125,1.33-abs(i)*.045,.0,PI/2,0,0)]]).concat([[new T.TorusGeometry(.3,.022,6,26),'#f4e6c8',M4(0,1.24,-.01,PI/2)],[cyl(.07,.07,.18,12),'#ff7fb0',M4(-.12,1.27,-.2,PI/2.6)],[cyl(.07,.07,.18,12),'#8fd0e8',M4(.12,1.27,-.2,PI/2.6)]]));
SHARED.add(WEAR[31]=BOWK);

// ───────── Die Geschichte ─────────
const BOKA=[
 {t:'Es klopft',h:'Im vollen Rucksack klopft jemand. Von unten. Auf dem Zettel stand, was man NICHT tun soll.'},
 {t:'Die Mängelliste',k:'bomgl',n:3,a:['Vorsicht! Bademantel! Ich wohne da unten! Seit 1987!','Bodenmann. Untermieter. Im doppelten Boden. Nein, das steht nicht im Prospekt.','Sie hüpfen. Sie rutschen. Sie lagern Fisch. Über meinem BETT.','Ich habe eine Mängelliste. Es fehlen: etwas Weiches für den Boden. Etwas Rundes, das glänzt. Und etwas, das rauscht, wenn man daran lauscht.'],h:'Pack ein, was auf der Mängelliste steht: etwas Weiches vom Strand, etwas Rundes, das glänzt, und etwas, das rauscht.'},
 {t:'Hausbesuch',a:['Ein Teppich! Eine Lampe! Und das Meer, aber leise. Ich bin gerührt. Das vergeht.','Kommen Sie doch vorbei. Ja, hinein. In Ihren eigenen Rucksack.','Man wird dabei etwas kleiner. Das ist die Feuchtigkeit.'],h:'Öffne den Rucksack und klettere hinein. Dann rede mit Herrn Bodenmann.'},
 {t:'Die Kündigung',k:'boz',n:7,a:['Sie haben ihn ja noch an. Den Rucksack. In dem wir stehen. Denken Sie nicht darüber nach.','Es ist etwas gekommen. Von der Verwaltung. «Fach, Boden und Partner». Ich muss raus. HEUTE.','Weil ich nie Miete bezahlt habe. Seit 1987. Woher wissen die das?','Da kommen schon die Zügelmänner! Das ist mein Sofa! Tun Sie doch etwas! Mit der Flosse!'],h:'Klaps in der Wohnung sieben Zügelmänner zum Reissverschluss hinaus.'}];
const boN=()=>(S.bok|0)===1?[0,1,2].filter(i=>(S.bom|0)>>i&1).length:(S.bok|0)===3?S.boz|0:0,boF=()=>{const n=BOKA[S.bok|0].n;return !!n&&boN()>=n};
const boSag=(t,h=1.75)=>sag_(P,t,h*scl()*(P.gr||1)+.1),BOSP=['Leiser!','Wer hüpft hier?','Ich dusche!','Was ist das für ein Fisch?','Der Boden ist MEINE Decke.','Ich schreibe das auf.','Links ist es enger geworden.','Haben wir eine Kurve gemacht?','Es zieht. Ist oben offen?'],BOAU=['AUA! Sagt der Boden.','Das war mein Geschirr!','Mein Bett ist jetzt an der Wand!','Schon wieder. Ich notiere.'];
function boKap(n){S.bok=n;dirty=true;gain(40);SFX.up();confetti(P.x,P.y+1,P.z,24);toast(BOKA[n].t,1)}

// ───────── Klopfen: voller Rucksack mit allen Fächern. Dann hüpfen oder auskippen ─────────
const BO={t:0,n:0,h:0,luft:0,rede:0,ss:null,ev:null,evn:-1,evT:0,nah:0};
const boVoll=()=>rk('ruck')>2&&S.ru.length>6;
function boKlopf(){const n=S.s.boklopf|0;inc('boklopf');BO.kl=now;BO.h=0;SFX.klopf();act('bokf');dirty=true;
 if(n===0)toast('Klopf. Klopf. Von unten?');
 else if(!S.s.bofi&&(ruCnt('fi')||(S.fi|0)>0)){inc('bofi');ruCnt('fi')?ruTake('fi',1):S.fi--;toast('Ein Fisch fehlt. Dafür ein Zettel: «Danke. War trocken.»')}
 else toast(pick(['Ein Zettel: «NICHT hüpfen, wenn ich klopfe!»','Ein Zettel: «Auskippen ist VERBOTEN. B.»','Zettel: «Dreimal hüpfen, und ich komme raus!»']))}
/** Herr Bodenmann purzelt heraus. Der erste Sturz beginnt die Geschichte */
function boSturz(){const a=P.yaw+.5,x=P.x+sin(a)*1.5,z=P.z+cos(a)*1.5;act('boaus',r2(x),r2(gl(x,z,P.y+1)),r2(z));inc('boaus');BO.kl=-99;
 if((S.bok|0)<1){setTimeout(()=>{if(play&&(S.bok|0)<1)rede('Herr Bodenmann',BOKA[1].a,()=>{if((S.bok|0)<1){boKap(1);BO.evT=now+70}})},1300)}else gain(4)}
{const k=kippen;kippen=()=>{const n=S.s.rkipp|0;k();if((S.s.rkipp|0)>n&&((S.bok|0)>0||S.s.boklopf))boSturz()}}
// Mängelliste: Es zählt, was in den Flossen oder im Rucksack ist
const BOML=[[()=>P.tu||S.ru.some(q=>/^t[1-6]$/.test(q[0])),'Etwas Weiches. Er rollt es schon aus.'],[()=>ruSum('pe')>0,'Etwas Rundes, das glänzt. Unten geht Licht an.'],[()=>ruSum('mu')>0,'Etwas, das rauscht. Unten seufzt jemand.']];
function boMaengel(){if(now<(BO.mt||0)||SPR.l.length)return;const i=BOML.findIndex((q,i)=>!((S.bom|0)>>i&1)&&q[0]());if(i>=0){S.bom=(S.bom|0)|1<<i;inc('bomgl');BO.mt=now+3;SFX.gate();toast(BOML[i][1]+' '+boN()+' von 3');gain(12);dirty=true}
 else if(boF()&&P.mode===0&&!(race&&race.on)){BO.mt=now+5;rede('Herr Bodenmann',BOKA[2].a,()=>{if(S.bok===1)boKap(2)})}}

// ───────── Tauschfächer: Etwas hineinlegen, weiterspielen, etwas anderes herausholen ─────────
const boFn=()=>(S.bok|0)>0?rk('dopp'):0,boFertig=q=>Date.now()>=q[2];
function boTausch(k){const a=k[0],n=+k[1];if(k==='st')return pick(['pe','mu','zw']);if(k==='fi')return'e'+(Math.random()*8|0);if(k==='mu')return pick(['pe','st']);if(k==='pe')return'gi';if(k==='gi')return pick(['pe','zw','g'+(1+Math.random()*4|0)]);if(k==='gs')return're';if(k==='kr')return'kk';if(k==='kk')return'kr';if(k==='re')return pick(['e4','gi']);if(k==='zw')return pick(['gi','re']);if(k==='ro')return'ro';
 if(a==='e')return'g'+(1+Math.random()*4|0);if(a==='g')return'gs';if(a==='t')return't'+(n%6+1);if(a==='b')return'b'+(n%3+1);if(a==='s')return's'+(n%3+1);if(a==='h')return'h'+(n%3+1);if(a==='f'){const l=[0,1,2,3,4,5,6,7].filter(i=>i!==n&&!((S.fu|0)>>i&1));return l.length?'f'+pick(l):k}return k}
const BOTX={re:'Glacesuppe rein, Rechnung raus.',kk:'Der Krebs trägt jetzt Krawatte.',gi:'Er hat es eingepackt. Mit Schleife.',zw:'Aus dem Stein wurde jemand.',pe:'Poliert. Bis es eine Perle war.',gs:'Er hat daran geschleckt. Lange.'};
/** Ein Stück aus Fach i des Rucksacks nach unten geben */
function boGib(i){const q=S.ru[i];if(!q)return false;if(S.bof.length>=boFn()){SFX.no();toast('Unten ist kein Platz mehr.');return false}const k=q[0];ruTake(k,1);S.bof.push([k,1,Date.now()+(40+Math.random()*35)*1000|0||0,'']);S.bof.at(-1)[2]=round(Date.now()+(40+Math.random()*35)*1e3);S.bof.at(-1)[3]=boTausch(k);dirty=true;SFX.bozip();inc('boge');toast(pick(['Eine kleine Hand nimmt es entgegen.','«Stellen Sie es hin. Ich schaue es mir an.»','Von unten: Gemurmel.']));return true}
function boNimm(i){const q=S.bof[i];if(!q)return;const f=boFertig(q);if(q[0]==='me'){if(!f){SFX.no();toast('«Moment! Er ist noch nicht trocken!»');return}S.bof.splice(i,1);dirty=true;dlgZu();act('bomr',r2(P.x+sin(P.yaw)*1.3),r2(P.y),r2(P.z+cos(P.yaw)*1.3),q[1]);geld(6);gain(20);inc('bomensch');return}
 const k=f?q[3]:q[0];if(!RUA[k]&&S.ru.length>=ruN()&&!S.ru.some(a=>a[0]===k&&a[1]<RU[k].m())){SFX.no();toast('Der Rucksack ist voll.');return}
 S.bof.splice(i,1);ruGib(k,1);SFX.bozip();dirty=true;if(f){inc('botausch');gain(8);toast(k===q[0]?RU[k].n+': gleich, aber gebügelt.':BOTX[k]||RU[q[0]].n+' rein, '+RU[k].n+' raus.')}else toast('Zurück, mit Fingerabdruck.')}
const boHtml=()=>{if((S.bok|0)<1)return'';const n=boFn();return`<h3>Doppelter Boden${n?' · '+S.bof.length+' von '+n:''}</h3>`+(n?`<div class="rg">${S.bof.map((q,i)=>{const f=boFertig(q),k=f&&q[3]||q[0];return`<button class="rf" data-b="${i}">${ruSvg(k)}<b lang="de">${f?RU[k].n:'wird geprüft'}</b></button>`}).join('')}${'<div class="rf leer"></div>'.repeat(max(0,n-S.bof.length))}</div><p>Antippen zum Herausholen. Geduld lohnt sich.</p>`:'<p>Herr Bodenmann würde tauschen. Lerne «Doppelter Boden» im Skilltree.</p>')+((S.bok|0)>1&&!P.bo?'<div class="row"><button data-a="borein">Hineinklettern</button></div>':'')};
/** Rechnung und Krebs mit Krawatte: an die nächste Person, sonst trifft es dich */
function boWeiter(k){ruTake(k,1);const q=ziele(P.x,P.y,P.z,9).sort((a,b)=>a.d-b.d)[0];if(q){const l=q.d||1;if(k==='kk'){SFX.klick();geld(9);toast('Er hat verhandelt. 9 Stäbli.',1)}else{SFX.stemp();geld(5);toast('Bezahlt. Ohne zu lesen. 5 Stäbli.',1)}sag_(q.o,k==='kk'?'Einverstanden! EINVERSTANDEN!':'Diverse Erschütterungen?!',1.9);setTimeout(()=>q.hit((q.x-P.x)/l,(q.z-P.z)/l),500);inc('bozahl')}
 else if(k==='kk'){toast('Niemand da. Er verhandelt mit dir.');ruZwick()}else{S.en=min(magen(),S.en+4);SFX.eat();toast('Niemand da. Gegessen. Schmeckt nach Amt.')}return true}

// ───────── Diebe und Verlorenes ─────────
/** true: Bodenmann hat den Dieb erwischt */
function boDieb(by,n){if((S.bok|0)<1||rk('hausord')<2&&Math.random()>.4)return false;act('bodi',by);inc('bodieb');gain(14);toast(n+' hat zu tief hineingelangt.',1);return true}
function boFang(k){if(!rk('hausord'))return false;SFX.gate();toast('«'+RU[k].n.replaceAll('\u00ad','')+'! Festhalten müssen Sie schon selbst.»');return true}

// ───────── Klaps in der Luft: Er klapst zurück, ein Satz pro Sprung ─────────
{const s=slapHit;slapHit=()=>{const q=BO.ruk&&boNahPack();if(q){SFX.slap();act('bokl',q.id);puff(q.x,q.y+.4,q.z,12,2,2);gain(3);return}
 const l=(S.bok|0)>0&&P.mode===4&&!BO.luft&&!P.bo&&!fernW(P.x)&&!ziele(P.x,P.y,P.z,2.500).length;s();if(!l||P.mode!==4)return;BO.luft=1;P.vx+=sin(P.yaw)*5.5;P.vz+=cos(P.yaw)*5.5;P.vy=max(P.vy,0)+5.5;SFX.slap();puff(P.x,P.y+.3,P.z,14,2,1);act('bokf');inc('boklaps');if((S.s.boklaps|0)<3)toast('Von unten zurückgeklapst!',1);else if(Math.random()<.3)boSag(pick(BOAU))}}

// ───────── Menschen einpacken (Stufe 3) ─────────
function boPack(){if(boFn()<3||S.bof.length>=3||S.bof.some(q=>q[0]==='me')||P.mode!==0||P.z<LZW||fernW(P.x)||inFl(P.x,P.z)||inGr(P.x,P.z)||vBord())return null;let b=null,d=1.700;for(const o of LEU_S)if(ruFrei(o)&&o.k!=='k'&&o.k!=='p'&&o.a!=='auto'){const e=hypot(o.x-P.x,o.z-P.z);if(e<d&&abs(o.y-P.y)<1.500){d=e;b=o}}return b}

// ───────── Leute: Herr Bodenmann, Frau Räumli, die Zügelmänner ─────────
const boHu=(h,x)=>{const g={b:merge([...h.b,...h.f,...h.h,...x]),a:h.arm,l:h.leg,l1:h.l1,l2:h.l2};for(const q of Object.values(g))SHARED.add(q);return g};
const BOMG=boHu(HBAS('#a8455c','#efe3cc','#f4e6c8',HAUT[0],HAAR[4],{jo:'#8a3248',schuh:'#ff8fb0'}),[...[-2,-1,0,1,2].map(i=>[cyl(.055,.055,.17,10),i%2?'#ff7fb0':'#8fd0e8',M4(i*.088,2.035-abs(i)*.035,0,PI/2)]),[LIMB([[-.12,-.02,0],[-.05,.012,.015],[0,0,.02],[.05,.012,.015],[.12,-.02,0]],[.012,.026,.02,.026,.012],8),HAAR[4],M4(0,1.708,.236)],[new T.TorusGeometry(.275,.022,6,24),'#f4e6c8',M4(0,.98,0,PI/2,0,0,1.06,.9,1)],[RBX(.06,.24,.03),'#f4e6c8',M4(.09,.86,.262,0,0,.12)]]),
 BORG=boHu(HBAS('#3a4468','#2a2f45','#c7cedd',HAUT[3],HAAR[1],{lang:1}),[[RBX(.34,.42,.03),'#a9713a',M4(.2,1.05,.34,-.2)],[RBX(.28,.34,.02),'#fff',M4(.2,1.05,.36,-.2)],[new T.TorusGeometry(.055,.01,6,16),'#1a1d2e',M4(-.085,1.795,.235)],[new T.TorusGeometry(.055,.01,6,16),'#1a1d2e',M4(.085,1.795,.235)]]);
const BOMO=[merge([[RBX(1.300,.4,.6),'#2f7d5b',M4(0,.3,0)],[RBX(1.300,.5,.16),'#26684b',M4(0,.6,-.26)],...[-1,1].map(s=>[RBX(.18,.56,.6),'#26684b',M4(s*.62,.38,0)])]),merge([[RBX(.9,.07,.6),'#c98f52',M4(0,.6,0)],...[-1,1].flatMap(a=>[-1,1].map(b=>[cyl(.035,.03,.6,8),'#a9713a',M4(a*.38,.3,b*.22)]))]),merge([[cyl(.03,.04,.9,8),'#8f99b3',M4(0,.5,0)],[cyl(.2,.24,.05,16),'#8f99b3',M4(0,.04,0)],[cyl(.14,.3,.34,16),'#ffd98a',M4(0,1.05,0)]]),merge([[RBX(.7,.6,.55),'#c79a62',M4(0,.32,0)],[RBX(.72,.04,.12),'#e9d3a4',M4(0,.62,0)]])];
for(const g of BOMO)SHARED.add(g);
const BOG_=new T.Group();scene.add(BOG_);
const boFig=(g,sc=.2)=>{const r=rigB(g);r.g.scale.setScalar(sc);BOG_.add(r.g);return{r,x:0,y:BOY,z:0,yaw:0,sp:0,ph:Math.random()*9,i:BOG_.children.length,sc,fl:-99,fk:0,dx:0,dz:0}};

// ───────── Die Wohnung. Alles Alltägliche ist riesig: Zündholzschachtel als Bett, Jasskarte als Tisch, Rechaudkerze als Herd ─────────
let BOW=null;const BOSO=[],BOSL=new Set(),BOU={boli:{value:1}},BOX_=4.2,BOZ_=3.4,BOHH=3.5;
const BOPL=[[-1.500,-2.350],[1.250,-2.300],[-3.200,-.3],[3.300,-.7],[-3.150,1.350],[3.200,1.100],[-1.900,2.500],[1.900,2.450],[-1.250,.55],[1.300,.45]];
function boBau(sl){
 if(!BOW){const g=BOW=new T.Group();scene.add(g);const kr=kRnd,alt=addS;kRnd=.03;addS=o=>{BOSO.push(o);return o};
  const M=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.85}),'bowohn',{pars:'uniform float boli;',color:`diffuseColor.rgb*=.88+.14*vn(vWP.xz*14.+vWP.y*11.)+.05*step(.5,fract((vWP.x+vWP.y+vWP.z)*22.));`,emis:`float bl_=smoothstep(4.6,.4,length(vWP.xy-vec2(${BOFX}.,${BOY+2.6})));totalEmissiveRadiance+=diffuseColor.rgb*(vec3(.12,.13,.21)+boli*(vec3(.17,.14,.11)+vec3(.26,.19,.10)*bl_));`});M.userData.u=BOU;
  try{bau(()=>{const R='#9c5a52',D='#74403f',H='#d9b07a',W='#fff6e2';kFrame(BOFX,BOY,0,0);
   // Boden aus Glacestängeli, Wände aus Rucksackstoff mit Nähten, Decke mit Reissverschluss
   kBox(0,-.32,0,BOX_*2+.6,.3,BOZ_*2+.6,'#5b3a28',1);for(let i=0;i<14;i++)kBox(-BOX_+.3+i*.6,-.02,0,.57,.02+(i%3)*.002,BOZ_*2,['#e2b981','#d9ac72','#e8c491'][i%3],0);
   for(const s of[-1,1]){kBox(s*(BOX_+.15),-.1,0,.3,BOHH+.3,BOZ_*2+.6,R,1);kBox(0,-.1,s*(BOZ_+.15),BOX_*2+.6,BOHH+.3,.3,R,1);kBox(s*(BOX_-.02),0,0,.05,.16,BOZ_*2,D,0);kBox(0,0,s*(BOZ_-.02),BOX_*2,.16,.05,D,0);
    for(let i=0;i<17;i++){kBox(s*(BOX_-.012),1.62,-BOZ_+.25+i*.41,.03,.03,.2,'#ffd9a0',0);kBox(-BOX_+.3+i*.52,1.62,s*(BOZ_-.012),.26,.03,.03,'#ffd9a0',0)}}
   kBox(0,BOHH,0,BOX_*2+.6,.3,BOZ_*2+.6,D,1);for(let i=0;i<30;i++)kBox((i%2?.055:-.055),BOHH-.05,-BOZ_+.15+i*.23,.13,.05,.1,'#ffc22e',0);kBox(0,BOHH-.02,BOZ_-.75,.5,.03,1.1,hdr(2.4,2.7,3.2),0);
   // Leiter: ein Kamm
   for(const s of[-1,1])kBox(s*.34,0,BOZ_-.05,.09,BOHH-.06,.08,'#2f6bff',0);for(let i=0;i<11;i++)kBox(0,.25+i*.3,BOZ_-.05,.62,.05,.06,'#6f9bff',0);
   // Bett: Zündholzschachtel mit Decke aus einem Topflappen
   kBox(-3.150,0,-2.550,1.900,.34,1.250,'#2f5fa8',1);kBox(-3.150,.34,-2.550,1.780,.1,1.130,W,0);kBox(-2.850,.42,-2.550,1.200,.07,1.180,'#e8a23c',0);for(let i=0;i<4;i++)kBox(-3.250+i*.3,.48,-2.550,.1,.02,1.180,'#d8322f',0);kBox(-3.850,.42,-2.550,.32,.14,.7,'#dfe9f6',0);
   // Tisch: Jasskarte auf vier Radiergummis. Stuhl: eine Fadenspule
   kBox(2.950,.52,-2.500,1.500,.05,1.050,W,1);for(const a of[-1,1])for(const b of[-1,1])kBox(2.950+a*.6,0,-2.500+b*.38,.2,.52,.2,a>0?'#ff8fb0':'#8fd0e8',0);kBox(2.950,.572,-2.500,.36,.006,.42,'#d8322f',0,.78);kCyl(2.650,0,-1.650,.2,.06,'#c98f52',16,1,0);kCyl(2.650,.06,-1.650,.15,.26,'#2f7d5b',16,1,0);kCyl(2.650,.32,-1.650,.2,.06,'#c98f52',16,1,0);
   // Herd: Rechaudkerze mit Fingerhut. Schrank: Sardinendose. Badewanne: Muschelschale
   kCyl(3.750,0,-1.250,.26,.2,'#c7cedd',20,1,0);kP('sph',M4(3.750,.3,-1.250,0,0,0,.05,.11,.05),hdr(4,2,.5));for(const a of[0,1,2])kBox(3.750+cos(a*2.1)*.24,0,-1.250+sin(a*2.1)*.24,.03,.46,.03,'#8f99b3',0);kCyl(3.750,.46,-1.250,.19,.24,'#cfd6e4',18,1.1,0);
   kBox(-4.020,0,.45,.34,1.300,.9,'#9fb0c8',1);kBox(-3.840,.1,.45,.03,1.100,.74,'#d8322f',0);kCyl(-3.800,.85,.45,.05,.05,'#ffd23d',10,1,0);
   // Nähtisch-Kram: Büroklammer als Garderobe, Stapel Rechnungen, Knopf an der Wand
   kBox(-.55,0,-3.2,.05,1.250,.05,'#8f99b3',0);kBox(.55,0,-3.2,.05,1.250,.05,'#8f99b3',0);kBox(0,1.220,-3.2,1.200,.05,.05,'#8f99b3',0);
   for(let i=0;i<9;i++)kBox(4,.03*i,2.600+(i%3)*.03,.36,.028,.5,i%2?W:'#f3e2b8',0,(i%4)*.09);for(const[x,c]of[[-2.6,'#2f7bff'],[2.5,'#7ed957']])kP('cyl 20 1',M4(x,2.300,-BOZ_+.02,PI/2,0,0,.3,.07,.3),c);
   for(const[x,z,ry,w,h,c]of[[-BOX_+.03,2.300,1,1.300,.95,'#3f6f8f'],[BOX_-.03,2.200,1,1.200,.9,'#4f8f6a'],[-2.300,BOZ_-.03,0,1.300,.95,'#c98a35'],[2.300,BOZ_-.03,0,1.300,.95,'#3f6f8f'],[BOX_-.03,-2.4,1,.8,.8,'#c98a35']]){kBox(x,.55,z,ry?.06:w,h,ry?w:.06,c,0);kBox(x*.998,.55+h-.12,z*.998,ry?.075:w*1.02,.12,ry?w*1.02:.075,'#ffd9a0',0)}
   for(let i=0;i<15;i++)for(const s of[-1,1])kBox(-BOX_+.35+i*.58,.02,s*(BOZ_-.05),.05,.22,.03,'#fff0cf',0);
   kBox(0,2.750,0,.02,.75,.02,'#30364d',0);kP('sph',M4(0,2.620,0,0,0,0,.17),hdr(2.6,2.1,1.2));kBox(.32,2,0,.012,1.500,.012,'#fff',0);kP('sph',M4(.32,1.980,0,0,0,0,.045),'#d8322f')
  },M,g)}finally{addS=alt;kRnd=kr}
  const sch=(t,w,h,x,y,z,ry,bg,fg,f=.6)=>{const m=textP(t,w,h,bg,fg,f);m.material.emissive=new T.Color('#fff');m.material.emissiveMap=m.userData.tx;m.material.emissiveIntensity=.3;m.position.set(BOFX+x,BOY+y,z);m.rotation.y=ry;g.add(m)};
  sch('HAUSORDNUNG',1.300,.24,-1.500,2.450,-BOZ_+.03,0,'#fff6e2','#d8322f');sch('Ruhezeit: 12 bis 12 Uhr',1.300,.16,-1.500,2.240,-BOZ_+.03,0,'#fff6e2','#1d2433');sch('Hüpfen nur nach Voranmeldung',1.300,.16,-1.500,2.080,-BOZ_+.03,0,'#fff6e2','#1d2433');sch('Fisch: nein',1.300,.16,-1.500,1.920,-BOZ_+.03,0,'#fff6e2','#1d2433');
  sch('MIETE: bezahlt (von Ihnen)',1.500,.2,1.300,2.250,-BOZ_+.03,0,'#1d2a52','#ffc22e');sch('Seit 1987 keine Aussicht',1.700,.22,-BOX_+.03,2.300,.4,PI/2,'#ffc22e','#1d2433');sch('AUSGANG: oben',1.100,.22,1.100,2.200,BOZ_-.03,PI,'#1fae7a','#fff');sch('Bitte zuziehen. Es regnet Fisch.',1.900,.22,-1.700,2.250,BOZ_-.03,PI,'#fff6e2','#1d2433');sch('Notausgang: wachsen',1.500,.22,BOX_-.03,2.250,.3,-PI/2,'#d8322f','#fff');
  const p=BOW.pk=mesh(RUKG[0],SHINY);p.position.set(BOFX,BOY+.72,-3.080);p.scale.setScalar(1.05);g.add(p);BOW.di=new T.Group();g.add(BOW.di)}
 const z=boZ(sl);BOW.position.z=z;if(!BOSL.has(sl)){BOSL.add(sl);for(const o of BOSO)addS({...o,z:o.z+z})}
}
// Was der Besitzer trägt, steht als Möbel herum
const BOTU=merge(Array.from({length:7},(_,i)=>[RBX(.2,.03,1.1),i%2?'#fff':'#1f8fd6',M4(-.6+i*.2,0,0)]));SHARED.add(BOTU);
const BODG={pe:merge([[sph(20,14),hdr(1.9,1.75,1.5),M4(0,.5,0,0,0,0,.42)],[cyl(.2,.3,.12,18),'#c98f52',M4(0,.06,0)]]),
 re:merge([0,1,2].map(i=>[RBX(.7,.03,1),i%2?'#f3e2b8':'#fff6e2',M4(i*.05,.02+i*.05,0,0,i*.2)]).concat([0,1,2].map(i=>[RBX(.4,.01,.05),'#d8322f',M4(.1,.155,-.3+i*.2,0,.4)]))),
 gi:merge([[RBX(.9,.8,.9),'#2f7bff',M4(0,.4,0)],[RBX(.94,.82,.16),'#ffc22e',M4(0,.4,0)],[RBX(.16,.82,.94),'#ffc22e',M4(0,.4,0)],...[-1,1].map(s=>[new T.TorusGeometry(.15,.045,8,18),'#ffc22e',M4(s*.15,.92,0,0,0,s*.5)])]),
 gs:merge([[cyl(.6,.36,.4,24),'#fff6e2',M4(0,.2,0)],[cyl(.54,.54,.04,24),'#ff9fc4',M4(0,.39,0)],[sph(10,8),'#8fd6a8',M4(.18,.42,.1,0,0,0,.12)]])};
BODG.g=merge([[new T.ConeGeometry(.3,.9,18),'#d9a35c',M4(0,.45,0,PI)],[sph(16,12),'#ff9fc4',M4(0,.98,0,0,0,0,.34)]]);for(const g of Object.values(BODG))SHARED.add(g);
let boDi='';const BODL=[];
function boDinge(l){const key=l.join('.');if(key===boDi&&BOW.di.children.length===l.length)return;boDi=key;BOW.di.clear();BODL.length=0;
 l.slice(0,10).forEach((k,i)=>{const g=BODG[k]||(k[0]==='g'&&k!=='gr'?BODG.g:null)||(k==='kk'?KRBG:k[0]==='t'?BOTU:k[0]==='b'?BRKG:k[0]==='w'&&WEAR[+k.slice(1)]||ruGeo(k));if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox,c=b.getCenter(new V3()),s=b.getSize(new V3()),f=k[0]==='t'?1.150:k[0]==='b'?1.500:.8/max(s.x,s.y,s.z,.01),o=mesh(g,k==='me'?HFM:ruMat(k)),q=new T.Group(),[x,z]=BOPL[i];o.position.copy(c).multiplyScalar(-f);o.position.y=-b.min.y*f+.02;o.scale.setScalar(f);q.add(o);q.position.set(BOFX+x,BOY,z);q.rotation.y=i*1.7;BOW.di.add(q);BODL.push({k,x,z,q,t:-9})})}
/** Jedes Möbel tut etwas, wenn man es klapst */
function boNutz(d){const k=d.k,a=k[0],hoch=v=>{P.vy=v;P.y+=.06;toAir(0)};d.t=now;SFX.slap();puff(BOFX+d.x,BOY+.4,boZ(P.bo.s)+d.z,8,1,1);inc('bomoeb');gain(2);
 if(k==='fi'){SFX.boing();hoch(8.5);inc('botramp');toast('Frischer Fisch federt.')}
 else if(k==='st'){SFX.stone();P.flatT=.6;P.mode=2;P.vy=2;P.y+=.05;toast('Sehr hart. Er nennt es Sofa.')}
 else if(k==='mu'){SFX.jodel();toast('Es rauscht. Dann jodelt es.')}
 else if(k==='pe'){SFX.klick();confetti(P.x,P.y+.6,P.z,14,1.500);act('boli',P.bo.s,BOU.boli.value>.5?0:1)}
 else if(k==='kr'||k==='kk'){SFX.klick();hoch(6);toast(k==='kk'?'Er zwickt. Aber er entschuldigt sich.':'Der wohnt hier auch? Zwick.')}
 else if(k==='zw'){SFX.dumpf();P.vx=(P.x-BOFX-d.x)*5;P.vz=(P.z-boZ(P.bo.s)-d.z)*5;hoch(4);toast('Der Zwerg klapst zurück.')}
 else if(k==='gi'){SFX.juhu();confetti(P.x,P.y+.8,P.z,40,2);toast('Darin: ein kleineres Geschenk.')}
 else if(a==='h'){SFX.whoosh();hoch(k==='h1'?10:7);toast(k==='h1'?'Schaufel. Oder Wippe.':k==='h2'?'Plopp.':'Aufgespannt!')}
 else if(a==='t'||a==='b'||a==='s'||k==='ro'){SFX.whoosh();P.vx=sin(P.yaw)*5;P.vz=cos(P.yaw)*5;P.mode=1;toast(a==='t'?'Der Teppich rutscht. Mit dir.':'Einmal quer durchs Wohnzimmer.')}
 else if(a==='e'||a==='g'){if(now>(BO.ess||0)){BO.ess=now+15;S.en=min(magen(),S.en+8);dirty=true;SFX.ruelps()}toast('Ein Bissen. Man sieht es kaum.')}
 else if(a==='w'){SFX.boing();hoch(5);toast('Echo. Von einem Hut.')}
 else{SFX.gate();toast('Er hat es beschriftet: «Unklar.»')}}

// ───────── Hinein und hinaus ─────────
const boDarf=()=>play&&P.mode===0&&!P.ab&&!P.ride&&!P.fe&&!P.bo&&!P.sb&&!P.klTg&&!P.klTr&&!fernW(P.x)&&!(race&&race.on)&&!(BO.weg>now);
function boRein(id){if(!boDarf()){SFX.no();toast(fernW(P.x)?'Hier oben klemmt der Reissverschluss.':'Zuerst stillstehen.');return}
 const my=id===NET.me,s=boSl(id);P.bo={o:id,s,x:P.x,y:P.y,z:P.z,yaw:P.yaw,t:now+6};P.safe=now+3;BO.ev=null;if(my&&!klein())schrumpfe(60);SFX.bozip();if(my)act('bomit',r2(P.x),r2(P.z));P.klT=max(P.klT,now+20);
 fade(()=>{const b=P.bo;if(!b)return;boBau(s);BOF.neu=1;BOU.boli.value=1;Object.assign(P,{x:BOFX+.6,y:BOY,z:boZ(s)+2.300,vx:0,vy:0,vz:0,sp:0,pitch:0,roll:0,mode:0,ride:null,okx:undefined,yaw:PI});b.da=1;b.t=now+1;camYaw=PI;camPit=.3;camInit=false;inc(my?'borein':'bobesuch');gain(my?6:15);toast(my?'In deinem Rucksack. Er ist grösser als gedacht.':'Im Rucksack von '+(remotes.get(id)?.name||'jemandem'),1)})}
function boRaus(t){const b=P.bo;if(!b||b.aus)return;b.aus=1;b.t=now+2;SFX.bozip();fade(()=>{if(P.bo!==b)return;let{x,y,z}=b;const r=b.o!==NET.me&&remotes.get(b.o);if(r&&!boIn(r.x)&&!fernW(r.x)&&r.mode<2&&!r.weg_){x=r.x+.9;z=r.z+.9;y=gl(x,z,r.y+1)}P.bo=null;BO.weg=now+2;Object.assign(P,{x,y:y+.3,z,vx:sin(b.yaw)*2,vz:cos(b.yaw)*2,sp:0,yaw:b.yaw,ride:null,okx:undefined});toAir(0);P.vy=6;P.safe=now+2;P.klT=P.klT>now?now+.9:P.klT;camYaw=b.yaw;camInit=false;puff(x,y+.4,z,16,2,3);if(t)toast(t,1)})}

// ───────── Leben in der Wohnung ─────────
const BOF={neu:1,b:null,r:null,g:null,z:[]},BOST=[[-2.050,-2,'lie'],[2.650,-1.250,'buch'],[3.300,-1.700,'cr'],[.2,-2.650,'zeig'],[-1,1.200,'turn'],[.9,1.600,'ess']],
 BOZS=['Achtung, frisch gewachst!','Wohin mit dem Sofa?','Ist das der dritte Stock?','Ich habe Rücken.','Das passt da NIE durch.','Zehn Minuten Pause seit neun.'],BOZK=['Ich kündige auch!','Feierabend!','Nicht das Klavier!','Das steht nicht im Auftrag!'],
 BORE=['Setzen Sie sich. Nicht dort. Dort sitzt der Stein.','Gestern hat es geregnet. Fisch. Mitten ins Wohnzimmer.','Ich hatte früher ein Fach mit Aussicht. In einer Handtasche.','Oben links wohnt ein Zwerg. Er übt Trompete. Ohne Trompete.','Wenn Sie schlittern, habe ich Seegang. Ich habe jetzt einen Anker.','Mein Rucksack? Der ist leer. Meistens. Fragen Sie nicht.'];
const boBes=()=>P.bo?.o===NET.me,boStand=()=>boBes()?(S.bok|0)===3?S.s.boende?4:3:S.bok|0:remotes.get(P.bo.o)?.bo_?.k??4;
/** Geklapste: an die Decke, durchs Zimmer kugeln, oder (3) zum Reissverschluss hinaus. Gibt die Haltung zurück, null heisst fertig */
function boFlug(o,dt,z0){const u=now-o.fl,k=o.fk;if(u>(k===3?6:3.200))return null;o.sp=0;
 if(k===3){if(u>1.100)return{weg:1};const q=u/1.100;o.x=lerp(o.fx,BOFX,q);o.z=lerp(o.fz,z0+BOZ_-.6,q);o.y=BOY+sin(q*PI/2)*BOHH;return{rx:q*14,cy:1,up:1}}
 if(k===0){if(u<.3){o.y=BOY+u/.3*(BOHH-.45);return{up:1}}if(u<1.500){o.y=BOY+BOHH-.45;return{hd:1}}o.y=max(BOY,BOY+BOHH-.45-(u-1.500)**2*14);return o.y>BOY?{hd:1}:{lie:1}}
 if(u<1.700){const v=3*(1-u/1.900);o.x+=o.dx*v*dt;o.z+=o.dz*v*dt;if(abs(o.x-BOFX)>BOX_-.4){o.dx*=-1;o.x=BOFX+sign(o.x-BOFX)*(BOX_-.4);SFX.dumpf()}if(abs(o.z-z0)>BOZ_-.4){o.dz*=-1;o.z=z0+sign(o.z-z0)*(BOZ_-.4);SFX.dumpf()}o.y=BOY+abs(sin(u*8))*.14;return{rx:u*14,cy:1,up:1}}o.y=BOY;return{lie:1}}
function boDrin(dt){const b=P.bo,z0=boZ(b.s),my=boBes(),r=!my&&remotes.get(b.o);
 if(b.aus)return;if(!my&&!r){boRaus('Der Rucksack ist gegangen. Du nicht.');return}
 if(!klein()&&now>b.t){inc('bozugross');boRaus('Zu gross! Der Rucksack spuckt dich aus.');return}P.klT=max(P.klT,now+14);P.klW=0;
 if(!BOF.b){BOF.b=boFig(BOMG);BOF.r=boFig(BORG);BOF.z=[0,1,2].map(i=>{const o=boFig(leutG(i*3+1));o.last=BOMO.map(g=>{const m=mesh(g);m.scale.setScalar(.8);m.position.set(0,1.250,.35);m.visible=false;o.r.b.add(m);return m});return o})}
 if(BOF.neu){BOF.neu=0;Object.assign(BOF.b,{x:BOFX-1,z:z0+1,fl:-99});BOF.z.forEach(o=>o.fl=-99);BOF.sag=now+1.500;BOF.ga=null}
 BOG_.visible=true;boDinge(my?S.ru.map(q=>q[0]):r.ru?.b||[]);for(const d of BODL){const u=now-d.t;d.q.scale.set(1,u<.6?1+sin(u*26)*.25*(1-u/.6):1,1)}
 BOW.pk.rotation.z=sin(now*1.3)*.03+(now%23<1.2?sin(now*40)*.06:0);if(now%23<dt*1.5&&hypot(P.x-BOFX,P.z-z0+3)<3)SFX.klopf();
 // Der Besitzer läuft draussen herum: Es schwankt
 if(r&&!boIn(r.x)){if(r.sp>5&&!calm)shake=max(shake,.05);if(r.mode===2&&now>(b.st||0)&&P.mode===0){b.st=now+3;P.vy=6;P.y+=.05;toAir(0);SFX.crash();toast('Draussen wurde geklapst.')}}
 const st=boStand(),o=BOF.b,akt=st===3;let w=boFlug(o,dt,z0);
 if(!w){o.y=BOY;const n=floor(ck()/13)%BOST.length,[x,z,h]=akt?[-1.200+sin(now*.9)*1.6,-1+cos(now*.7)*1.2,'']:BOST[n];const d=geh(o,BOFX+x,z0+z,akt?1.6:.75,dt);o.y=BOY;w=akt?{up:1}:d<.15?{[h]:1}:{};if(d<.15&&hypot(P.x-o.x,P.z-o.z)<1.8&&h!=='lie')o.yaw+=adiff(atan2(P.x-o.x,P.z-o.z),o.yaw)*min(1,dt*5);if(h==='lie'&&d<.15&&!akt){w.gy=.06}
  if(now>BOF.sag&&!SPR.l.length&&hypot(P.x-o.x,P.z-o.z)<3){BOF.sag=now+9+Math.random()*7;sag_(o,akt?pick(['Mein Sofa!','Nicht den Schrank!','Hilfe! Zügelmänner!']):st<3?'Sie sind es! Kommen Sie, reden wir.':pick(['Schuhe aus. Ach so.','Psst. Mittagsruhe.','Nicht auf den Fisch treten.','Sie sind kleiner als gedacht.']),2.3)}}
 rigP(o,dt,w);
 // Zügelmänner tragen im Kreis herum hinaus, was nicht festgenäht ist
 BOF.z.forEach((q,i)=>{q.r.g.visible=akt||now-q.fl<1.100;if(!akt&&now-q.fl>1.100)return;let w=boFlug(q,dt,z0);if(w){q.r.g.visible=!w.weg;for(const m of q.last)m.visible=false;rigP(q,dt,w);return}
  const T_=9,u=((ck()+i*3)%T_)/T_,n=floor((ck()+i*3)/T_)+i,[a,c]=BOPL[(n*3+i)%BOPL.length],hin=u<.5,k=hin?u*2:2-u*2,x=BOFX+lerp(.5-i*.5,a,k),z=z0+lerp(2.700,c*.9,k);q.yaw=atan2(a-.5+i*.5,c*.9-2.700)+(hin?0:PI);q.x=x;q.z=z;q.y=BOY;q.sp=1.2;q.last.forEach((m,j)=>m.visible=!hin&&j===n%4);rigP(q,dt,hin?{}:{foto:1});q.sp=0;if(now>(BOF.zs||0)&&hypot(P.x-x,P.z-z)<2.500){BOF.zs=now+5+Math.random()*4;sag_(q,pick(BOZS),2.3)}});
 // Gast im Tauschfach und Frau Räumli
 const me=my?S.bof.find(q=>q[0]==='me'):null;if(me&&!BOF.ga){const L=LEU_S[me[1]];BOF.ga=boFig(leutG(L?L.g??L.i:3,L?.art));Object.assign(BOF.ga,{x:BOFX+1.700,z:z0-1.200})}if(BOF.ga){const g=BOF.ga;g.r.g.visible=!!me;if(me){let w=boFlug(g,dt,z0);if(!w){geh(g,BOFX+1.700+sin(now*.2),z0-1.200,.6,dt);g.y=BOY;w={wink:hypot(P.x-g.x,P.z-g.z)<2};if(now>(g.st||0)&&w.wink){g.st=now+8;sag_(g,pick(['Ist das das Hotel?','Ich habe Vollpension.','Um vier gibt es Fusseln.']),2.3)}}rigP(g,dt,w)}}
 const R=BOF.r;R.r.g.visible=my&&!!b.raeu;if(b.raeu){let w=boFlug(R,dt,z0);if(!w){geh(R,BOFX+.7,z0+1.200,.8,dt);R.y=BOY;R.yaw+=adiff(atan2(P.x-R.x,P.z-R.z),R.yaw)*min(1,dt*4);w={buch:1}}rigP(R,dt,w)}
 // Sieben sind draussen: Die Verwaltung kommt persönlich
 if(my&&st===3&&boF()&&!b.raeu&&!SPR.l.length&&P.mode===0){b.raeu=1;Object.assign(R,{x:BOFX,z:z0+2.900,fl:-99});SFX.gong();
  rede('Frau Räumli',['Räumli. Verwaltung. Sie haben sieben meiner Männer aus einem Rucksack geklapst.','In vierzig Jahren hat das noch niemand gemacht. Das ist laut Reglement … ein Mietvertrag.'],()=>rede('Herr Bodenmann',['Ich darf bleiben? Ich DARF BLEIBEN!','Hier. Meine zweitbesten Lockenwickler. Sie stehen Ihnen. Mir standen sie besser.','Und jetzt entschuldigen Sie mich. In MEINEM Rucksack klopft es seit Tagen. Von unten.'],()=>{if(S.s.boende)return;inc('boende');S.pts+=2;geld(40);S.wear=31;gain(120);dirty=true;SFX.fanfare();confetti(P.x,P.y+1,P.z,90,2);toast('Zwei Fähigkeitspunkte, 40 Stäbli, Lockenwickler',1);setTimeout(()=>{if(P.bo===b)b.raeu=0},9000)}))}
}
const boTr=(o,R)=>{const dx=o.x-P.x,dz=o.z-P.z,d=hypot(dx,dz);return d<R&&abs(o.y-P.y)<1.200&&(d<.4||(dx*sin(P.yaw)+dz*cos(P.yaw))/d>.1)?d:99};
const BOH={k:'bod',n:'Doppelter Boden',x:BOFX,w:16,get ufer(){return[BOFX+.6,boZ(P.bo?.s||0)+2.300,PI]},H:()=>BOY,gl:()=>BOY,gradL:()=>[0,0],kam:()=>5,
 grenze(o){const m=.24,z0=boZ(round((o.z+540)/42)),x=clamp(o.x,BOFX-BOX_+m,BOFX+BOX_-m),z=clamp(o.z,z0-BOZ_+m,z0+BOZ_-m);if(x===o.x&&z===o.z)return false;o.x=x;o.z=z;return true},
 get bild(){return BOH.b_??=(()=>{const k=document.createElement('canvas');k.width=k.height=208;const x=k.getContext('2d');x.fillStyle='#7a1a26';x.fillRect(0,0,208,208);x.fillStyle='#d9ac72';x.fillRect(50,60,108,88);x.strokeStyle='#ffd9a0';x.lineWidth=2;x.setLineDash([7,5]);x.strokeRect(45,55,118,98);return k})()},
 text(){const s=boStand();return['Im doppelten Boden',boBes()&&s>1&&s<4?s===3&&boF()?'Es kommt jemand.':BOKA[s].h+(s===3?' '+boN()+' von 7.':''):'Klaps die Möbel. Hinaus geht es über die Leiter, oder indem du wächst.']},
 netz:()=>P.bo?['bo',P.bo.s,boBes()?1:0,r2(P.bo.x),r2(P.bo.y),r2(P.bo.z),boStand(),BOU.boli.value>.5?1:0]:null,ziele(dot){},
 ctx(){const b=P.bo;if(!b||b.aus||P.mode>1)return null;if(SPR.l.length)return{t:'weiter',f:weiter};const x=P.x-BOFX,z=P.z-boZ(b.s),o=BOF.b;
  if(abs(x)<.8&&z>2.500)return{t:'boraus',f:()=>boRaus('Wieder draussen. Riecht nach Rucksack.')};
  if(hypot(x,z+3)<.9)return boBes()&&S.s.boende?{t:'boku2',h:.8,f:()=>{inc('boreku');gain(15);boRaus('In seinen Rucksack hinein. Aus deinem heraus.')}}:{t:'boku',f:()=>{SFX.klopf();setTimeout(()=>{SFX.klopf();toast(pick(['Es klopft zurück.','Von innen: «Besetzt!»','Jemand Kleines räuspert sich.']))},700)}};
  if(o&&now-o.fl>3.300&&hypot(P.x-o.x,P.z-o.z)<.9)return{t:'boreden',f:()=>{if(boBes()&&S.bok===2)rede('Herr Bodenmann',BOKA[3].a,()=>{if(S.bok===2){S.boz=0;boKap(3)}});else rede('Herr Bodenmann',[boStand()===3?'Klapsen Sie! Zum Reissverschluss hinaus! Alle sieben!':pick(BORE)])}};
  if(hypot(x+2.300,z+1.700)<.75)return{t:'bobett',h:.7,f:()=>{if(now<(BO.bett||0)){SFX.no();toast('«Zimmerstunde!»');return}BO.bett=now+60;S.en=min(magen(),S.en+30);dirty=true;inc('bobett');gain(5);SFX.schnarch?.();SFX.murmel();toast('Geschlafen. Er verlangt Kurtaxe.')}};
  if(hypot(x-.32,z)<.6)return{t:'bolicht',f:()=>act('boli',b.s,BOU.boli.value>.5?0:1)};return null},
 klaps(){const b=P.bo;if(!b)return false;const L=[[BOF.b,0],...(b.raeu?[[BOF.r,1]]:[]),...(BOF.ga&&BOF.ga.r.g.visible?[[BOF.ga,2]]:[]),...(boStand()===3?BOF.z.map((o,i)=>[o,3+i]):[])];let q=null,d=.95;
  for(const l of L){if(!l[0]||now-l[0].fl<(l[1]>2?6:3.200))continue;const e=boTr(l[0],1.050);if(e<d){d=e;q=l}}
  if(q){act('bohau',b.s,q[1],q[1]>2?3:Math.random()<.5?0:1,r2(sin(P.yaw)),r2(cos(P.yaw)));gain(5);inc('bohau');kette('Hausfriedensbruch');return true}
  let m=null;d=.85;for(const l of BODL){const e=boTr({x:BOFX+l.x,y:BOY,z:boZ(b.s)+l.z},.95);if(e<d){d=e;m=l}}if(m){boNutz(m);return true}
  if(hypot(P.x-BOFX,P.z-boZ(b.s)+3)<1.050){SFX.klopf();SFX.squawk();P.vz=4;P.vy=4;P.y+=.05;toAir(0);toast('Er klapst zurück. Der andere auch.');return true}return false}};

// ───────── Draussen: purzelnder Bodenmann, stehende Rucksäcke, eingepackte Leute ─────────
const BOAL=new Map(),BOML_=[],BOPK=new Map();
function boNahPack(){for(const r of remotes.values())if(r.bo_?.own&&hypot(r.bo_.x-P.x,r.bo_.z-P.z)<1.700&&abs(r.bo_.y-P.y)<1.500)return{id:r.id,x:r.bo_.x,y:r.bo_.y,z:r.bo_.z};return null}
{const c=context;context=()=>{if(play&&!P.bo&&!SPR.l.length&&P.mode===0&&!fernW(P.x)){const q=BO.ruk&&boNahPack();if(q)return klein()?{t:'borein',k:q.id,f:()=>boRein(q.id)}:{t:'boklo',k:q.id,f:()=>{SFX.klopf();act('bokl',q.id)}};
   if(klein())for(const r of remotes.values())if(r.ru?.b&&r.mode<2&&!boIn(r.x)&&hypot(r.x-P.x,r.z-P.z)<1.300&&abs(r.y-P.y)<1.200)return{t:'borein',k:r.id,f:()=>boRein(r.id)}}
  const r=c();if(r||!play||P.bo)return r;const o=boPack();return o?{t:'boein',k:o.i,h:1,f:()=>{const i=LEU_S.indexOf(o);S.bof.push(['me',i,round(Date.now()+30e3),'me']);act('bomp',i);dirty=true;SFX.bozip();SFX.squawk();toast('Eingepackt. Er hat «Grüezi» gesagt.',1);gain(12)}}:r}}
function boFigTick(dt){
 for(const[id,o]of BOAL){const u=now-o.t0;if(u>17){puff(o.x,o.y+.2,o.z,8,1,2);o.r.g.removeFromParent();BOAL.delete(id);continue}let w;const f=now-o.fl;if(f<3){o.sp=0;w=f<1.500?(o.x+=o.dx*dt*4*(1-f/1.500),o.z+=o.dz*dt*4*(1-f/1.500),o.y=gl(o.x,o.z,o.y+.6),{rx:f*14,cy:1,up:1}):{lie:1}}else if(u<1)w={rx:u*13,cy:1,up:1,y:sin(u*PI)*.7};else{w=u%6<3?{up:1}:{zeig:1};const a=id===NET.me?P:remotes.get(id);if(a)o.yaw+=adiff(atan2(a.x-o.x,a.z-o.z),o.yaw)*min(1,dt*5);if(now>(o.st||0)){o.st=now+4;if(!SPR.l.length)sag_(o,pick(['Mein Bademantel!','Das ist Hausfriedensbruch!','So hell! Ist das der Himmel?','Ich war gerade in der Wanne!','Wer hat hier hüpfen gesagt?']),2.3)}}rigP(o,dt,w);blob(o.x,o.y,o.z,.25)}
 for(const[id,r]of remotes){const q=r.bo_;let m=BOPK.get(id);if(q?.own&&!fernW(P.x)&&hypot(q.x-P.x,q.z-P.z)<120){if(!m){m=mesh(RUKG[2],SHINY);scene.add(m);BOPK.set(id,m)}m.visible=true;m.position.set(q.x,q.y+.3,q.z);m.rotation.set(-.12,id.length,sin(now*7)*.05*(now%5<1.500?1:.2)+(now-(r.bokl||-9)<.6?sin(now*50)*.2:0))}else if(m)m.visible=false}
 for(const[id,m]of BOPK)if(!remotes.has(id)){m.removeFromParent();BOPK.delete(id)}
 for(let i=BOML_.length;i--;){const q=BOML_[i];q.t+=dt;q.vy-=14*dt;q.o.position.x+=q.vx*dt;q.o.position.y+=q.vy*dt;q.o.position.z+=q.vz*dt;q.o.rotation.x+=dt*7;q.o.rotation.z+=dt*4;const{x,y,z}=q.o.position;if(q.t>4||q.t>.25&&y<gl(x,z,y+.8)+.1){puff(x,y+.2,z,12,2,2);sfxAt('crash',x,z);if(q.my){const l=ziele(x,y,z,2.400);for(const h of l.slice(0,2)){h.hit(sign(q.vx)*.7,sign(q.vz)*.7);kette('Umzugsschaden');if(BO.ev)BO.ev.n++}}q.o.removeFromParent();BOML_.splice(i,1)}}
 for(const o of LEU_S)if(o.bop){if(now>o.bop){o.bop=0;o.k=o.bopk}else o.r.g.visible=false}}

// ───────── Ereignisse unterwegs: Hausfest, Waschtag, Umzug, Schwiegermutter ─────────
const BOE=[['Hausfest im Rucksack! Spring im Takt!',22],['Waschtag. Es schäumt.',24],['Er stellt um. Möbel kommen von oben.',20],['Seine Schwiegermutter ist da. Schwer.',24]];
function boStart(k=-1){if(k<0){do k=Math.random()*4|0;while(k===BO.evn)}BO.evn=k;BO.ev={k,t0:now,bis:now+BOE[k][1],n:0,b:-1,l:0};act('boev',k);toast(BOE[k][0],1);k===3?SFX.dumpf():SFX.juhu()}
function boEvTick(dt){const e=BO.ev,u=now-e.t0,k=e.k;
 if(now>e.bis||P.mode>4){BO.ev=null;BO.evT=now+100+Math.random()*70;gain(10+min(60,e.n*4));inc(['bofest','bowasch','boumzug','boschwi'][k]);toast([e.n?'Fest vorbei. '+e.n+' Sprünge im Takt':'Fest vorbei. Die Nachbarn haben geklopft.','Alles sauber. Ausser der Weg.',e.n?'Umgestellt. '+e.n+' Umzugsschäden':'Umgestellt. Das Sofa ist jetzt draussen.','Sie ist weg. Er atmet aus. Du auch.'][k]);return}
 if(k===0){const b=floor(u/.58);if(b!==e.b){e.b=b;SFX.bobeat();puff(P.x,P.y+.8*scl(),P.z,3,1.500,2);if(P.mode===0&&b%2===0){P.vy=4.2;P.y+=.06;toAir(0);e.auto=1}if(b%6===3)for(const q of ziele(P.x,P.y,P.z,6).slice(0,2))sag_(q.o,pick(['Wo kommt die Musik her?','Lauter!','Ich kenne das Lied!']),1.900)}
  const f=u/.58%1;if(I.jp&&P.mode<5&&now>(e.jt||0)){e.jt=now+.4;if(f<.28||f>.72){e.n++;P.vy=8.5+min(4,e.n*.4);if(P.mode!==4){P.y+=.06;toAir(0)}confetti(P.x,P.y+.5,P.z,10);SFX.up();kette('Im Takt')}}}
 else if(k===1){if(P.sp>1&&Math.random()<dt*26)puff(P.x-sin(P.yaw)*.5,P.y+.2,P.z-cos(P.yaw)*.5,2,1,1.200,2,1.6);if(P.mode===0&&P.sp>2){P.x+=P.vx*dt*.25;P.z+=P.vz*dt*.25}if(P.sp>3.500&&now>e.l){const q=ziele(P.x,P.y,P.z,1.700)[0];if(q){e.l=now+.5;e.n++;q.hit(P.vx/P.sp,P.vz/P.sp);kette('Ausgerutscht')}}}
 else if(k===2){const b=floor(u/2.1);if(b!==e.b){e.b=b;const a=P.yaw+(Math.random()-.5)*.5;let v=6,vx=sin(a),vz=cos(a);const q=ziele(P.x,P.y,P.z,11).filter(q=>q.d>2)[0];if(q){v=min(9,q.d/1.3);vx=(q.x-P.x)/q.d;vz=(q.z-P.z)/q.d}act('bowu',r2(P.x),r2(P.y+1.100*scl()),r2(P.z),r2(vx*v),r2(vz*v),b%4)}}
 else{if(P.mode===4){P.vy-=13*dt;e.a=max(e.a||0,P.airT)}else if(P.mode<2){if(e.a>.22){shake=max(shake,.45);SFX.dumpf();puff(P.x,P.y+.1,P.z,26,5,2);for(const q of ziele(P.x,P.y,P.z,5).slice(0,3)){q.hit((q.x-P.x)/(q.d||1),(q.z-P.z)/(q.d||1));e.n++;kette('Schwiegermutter')}}e.a=0;if(P.sp>1&&now>e.l){e.l=now+.42;SFX.dumpf();shake=max(shake,.06)}}}}

// ───────── Netz ─────────
{const f=onEvent;onEvent=(e,by)=>{const[k,a,b,c,d]=e,my=by===NET.me;if(typeof k!=='string'||!/^bo(kf|aus|di|kl|mit|hau|li|mp|mr|ev|wu)$/.test(k)){f(e,by);return}const A=my?P:remotes.get(by);
 if(k==='bokf'){if(A&&!my&&!fernW(A.x))sfxAt('klopf',A.x,A.z);return}
 if(k==='boaus'){const x=num(a,-565,WXE),y=num(b,-90,300),z=num(c,-560,1300);if(fernW(x)&&!fernW(P.x))return;let o=BOAL.get(by);if(!o){if(BOAL.size>7)return;o=boFig(BOMG,.42);BOAL.set(by,o)}Object.assign(o,{x,y,z,t0:now,fl:-99,st:now+1.500});sfxAt('boschimpf',x,z);puff(x,y+.4,z,16,2,3);return}
 if(k==='bodi'){if(a!==NET.me||my||!play)return;P.safe=0;SFX.bozip();SFX.boschimpf();hitMe(-sin(P.yaw),-cos(P.yaw),9,'Hineingezogen und frisiert');if(!(S.wear>0)){S.wear=31;dirty=true}return}
 if(k==='bokl'){const r=remotes.get(a);if(r)r.bokl=now;if(P.bo&&P.bo.o===a&&P.bo.da&&!my){SFX.klopf();shake=max(shake,.5);if(P.mode===0){P.vy=4;P.y+=.05;toAir(0)}toast('Es klopft. Von aussen!')}return}
 if(k==='bomit'){if(my||!play||P.mode>1||klein()||P.bo||fernW(P.x)||P.ab)return;const x=num(a,-565,WXE),z=num(b,-560,1300);if(hypot(x-P.x,z-P.z)<3.500){schrumpfe(30);toast('Mit eingelaufen! Klettere hinterher.',1)}return}
 if(k==='bohau'){if(!P.bo?.da||num(a,0,39)!==P.bo.s)return;const w=num(b,0,5)|0,o=w===0?BOF.b:w===1?BOF.r:w===2?BOF.ga:BOF.z[w-3];if(!o||now-o.fl<1)return;const K=num(c,0,3)|0;Object.assign(o,{fl:now,fk:w>2?3:K%3===2?0:K%3,fx:o.x,fz:o.z,dx:num(d,-1,1),dz:num(e[5],-1,1)});SFX.slap();SFX.squawk();shake=max(shake,.12);puff(o.x,BOY+.3,o.z,10,1,1);sag_(o,w>2?pick(BOZK):w===1?'Das kommt in die Akte!':w===2?'Ist das inbegriffen?':pick(['In MEINER Wohnung?!','Das ist eine tragende Wand!','Ich rufe die Verwaltung! Ach nein.','Die Decke ist auch schmutzig.']),2.3);
  if(w>2&&boBes()&&S.bok===3&&!S.s.boende&&(S.boz|0)<7){S.boz=(S.boz|0)+1;dirty=true;toast(S.boz<7?S.boz+' von 7 hinaus':'Alle draussen!',1);if(S.boz===7)inc('bozueg')}return}
 if(k==='boli'){if(P.bo&&num(a,0,39)===P.bo.s){BOU.boli.value=b?1:0;SFX.klick();if(my&&!b)toast('Dunkel. Jemand kichert.')}return}
 if(k==='bomp'){const o=LEU_S[num(a,0,LEU_S.length-1,-1)|0];if(!o||o.k==='c')return;o.bopk=o.k;o.k='c';o.bop=now+90;sfxAt('bozip',o.x,o.z);puff(o.x,o.y+1,o.z,20,2,3);return}
 if(k==='bomr'){const x=num(a,-565,560),y=num(b,-90,300),z=num(c,-560,1300),i=num(d,0,LEU_S.length-1)|0,o=LEU_S[i];if(o.bop)o.bop=now+3;const q=boFig(leutG(o.g??o.i,o.art),1);BOAL.set(by+'m',Object.assign(q,{x,y,z,t0:now-13.500,st:now+9}));sfxAt('juhu',x,z);confetti(x,y+1,z,26);sag_(q,pick(['Vollpension! Und gebügelt!','Ich bin jetzt wasserdicht.','Fünf Sterne. Alle innen.']),2.3);return}
 if(k==='boev'){if(!my&&A&&!fernW(A.x)&&hypot(A.x-P.x,A.z-P.z)<30){A.boe=[num(a,0,3)|0,now+22];sag_(A,['♪ Hausfest! ♪','Waschtag!','Umzug!','Uff.'][A.boe[0]],1.900)}return}
 const x=num(a,-565,560),y=num(b,-90,300),z=num(c,-560,1300);if(BOML_.length>11||hypot(x-P.x,z-P.z)>90)return;const o=mesh(BOMO[num(e[6],0,3)|0],SHINY);o.scale.setScalar(.75);o.position.set(x,y,z);scene.add(o);BOML_.push({o,vx:num(d,-10,10),vz:num(e[5],-10,10),vy:6.5,t:0,my});sfxAt('wupp',x,z)}}

// ───────── Ablauf ─────────
function boTick(dt){
 if(BO.ss!==S){BO.ss=S;S.bok=num(S.bok,0,3)|0;S.bom=num(S.bom,0,7)|0;S.boz=num(S.boz,0,7)|0;S.bof=(Array.isArray(S.bof)?S.bof:[]).filter(q=>Array.isArray(q)&&Object.hasOwn(RU,q[0])&&(q[0]==='me'||Object.hasOwn(RU,q[3]))).slice(0,3).map(q=>[q[0],num(q[1],0,999)|0,min(num(q[2],0,9e15),Date.now()+8e4),q[3]]);BO.t=now+14;BO.evT=now+60}
 BO.ruk=0;const L=remotes.size?peersL():[];for(const r of remotes.values()){const a=L.find(p=>p.peer===r.id)?.presence?.wt;r.bo_=Array.isArray(a)&&a[0]==='bo'?{s:num(a[1],0,39)|0,own:a[2]===1,x:num(a[3],-565,560),y:num(a[4],-90,300),z:num(a[5],-560,1300),k:num(a[6],0,4)|0}:null;if(r.bo_?.own)BO.ruk=1;
  if(r.boe&&now<r.boe[1]&&Math.random()<dt*8&&!fernW(r.x)){puff(r.x,r.y+.8,r.z,2,1.500,r.boe[0]===1?1:2.500);if(r.boe[0]===0&&Math.random()<.2)sfxAt('bobeat',r.x,r.z)}}
 boFigTick(dt);if(BOW)BOW.visible=boIn(cam.position.x);if(BOF.b&&!boIn(cam.position.x)){BOF.b.r.g.visible=BOF.r.r.g.visible=false;for(const o of BOF.z)o.r.g.visible=false;if(BOF.ga){BOF.ga.r.g.removeFromParent();BOF.ga=null}}
 if(!play)return;
 if(boIn(P.x)){if(!P.bo){heim();camInit=false;return}if(BOF.b)BOF.b.r.g.visible=true;boDrin(dt);return}
 if(P.bo&&now>P.bo.t){P.bo=null}if(P.bo)return;
 if(P.mode!==4)BO.luft=0;if(fernW(P.x)||S.bok===undefined)return;
 if(P.mode===4&&BO.m!==4){if(now-(BO.kl??-99)<9&&++BO.h>2&&(S.bok|0)<1&&S.s.boklopf>1){boSturz()}}if(P.mode===2&&BO.m!==2&&(S.bok|0)>0&&Math.random()<.6)boSag(pick(BOAU));BO.m=P.mode;
 const frei=P.mode<2&&!SPR.l.length&&!(race&&race.on)&&!P.ab;
 if((S.bok|0)<1){if(boVoll()&&frei&&now>BO.t){boKlopf();BO.t=now+((S.s.boklopf|0)<3?22:45+Math.random()*30)}return}
 if(S.bok===1)boMaengel();
 if(BO.ev)boEvTick(dt);else if(frei&&now>BO.evT&&!P.kd&&!(P.klT>now))boStart();else if(frei&&now>BO.rede){BO.rede=now+50+Math.random()*50;boSag(pick(BOSP))}
 // Fertiges im Tauschfach meldet sich einmal
 for(const q of S.bof)if(boFertig(q)&&!q.ok){q.ok=1;if(!q.still){SFX.klopf();toast(q[0]==='me'?'Von unten: «Der Herr wäre dann so weit.»':'Klopf. Unten ist etwas fertig.')}}}
{const f=fernTick;fernTick=dt=>{f(dt);boTick(dt)}}
const DISC_BO=['boklopf','boaus','boklaps','botausch','bozahl','bodieb','bomensch','borein','bobesuch','botramp','bobett','bozugross','bozueg','boende','boreku','bofest','bowasch','boumzug','boschwi'].map(k=>()=>S.s[k]);
if(window.__test)Object.assign(window.__test,{boT:{himTick,act,ich:()=>NET.me,geh:(x,z)=>{P.x=BOFX+x;P.z=boZ(P.bo.s)+z},slap:()=>slapHit(),weiter,SPR,LEU_S,ziele,BO,BOF,BOKA,BOAL,BODL,BOPL,BOMO,BOU,boKlopf,boSturz,boRein,boRaus,boStart,boGib,boNimm,boPack,boNutz,boStand,boZ,boWeiter,boDieb,boFang,ctx:()=>context(),BOFX,BOY}});
