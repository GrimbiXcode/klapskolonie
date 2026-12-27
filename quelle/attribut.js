// ═════════ Attribute: ein Punkt pro Stufe. Zahlen und Umrechnung alter Sterne in b.js, hier Messblatt, Körperform und die Sonderkräfte ab fünf Punkten ═════════
// Je Attribut: Name, Zeichen, Wirkung bei a Punkten, Sonderkraft ab 5 (erst sichtbar, wenn man sie hat)
const pz_=v=>round(v)+' %';
const ATX={
 wat:['Watscheltempo','M9 4c-3 4-4 8-3 12h10c0-3-2-5-5-6zM6 20h4M12 20h4',a=>a?pz_(a*6)+' schneller zu Fuss':'Gemütlich.','Vollsprint: Wer im Weg steht, fliegt.'],
 kla:['Klapskraft','M7 21C4 14 6 6 12 3c1 6 0 12-5 18zM15 8l4-2M16 12h5M15 16l4 2',a=>a?pz_(a*13.5)+' mehr Wucht, '+pz_(a*5)+' Volltreffer':'Ein Tätscheln.','Luftklaps: trifft auch, wer zu weit weg steht.'],
 fre:['Fresssack','M5 10h14c0 6-3 10-7 10s-7-4-7-10zM8 6c0-2 2-2 2-4M13 6c0-2 2-2 2-4',a=>a?pz_(a*10)+' mehr Platz, hält '+pz_(a*8)+' länger':'Normaler Magen. Schade.','Mundraub: Ohne eigenen Fisch frisst du anderen das Znüni weg.'],
 spk:['Speckschicht','M12 3c5 0 8 4 8 9s-3 9-8 9-8-4-8-9 3-9 8-9zM12 7c3 0 4 2 4 5s-1 5-4 5-4-2-4-5 1-5 4-5z',a=>a?pz_(a*8)+' weniger weit geklapst':'Haut und Federn.','Rückfederung: Wer dich klapst, fliegt mit.'],
 sch:['Schwimmtempo','M3 12c5-6 12-6 18 0-6 6-13 6-18 0zM3 7l4 2M3 17l4-2',a=>a?pz_(a*8.3)+' schneller im Wasser':'Du treibst.','Arschbombe: Der Sprung ins Wasser wirft alle um.'],
 lun:['Lungenvolumen','M12 3v8M10 9c-4 0-6 5-5 11 3 1 5-1 5-4zM14 9c4 0 6 5 5 11-3 1-5-1-5-4z',a=>round(14+a*4.5)+' Sekunden Luft','Rülpser: Nach langem Tauchen muss alles raus.'],
 spr:['Sprungkraft','M12 14V3M8 7l4-4 4 4M5 21c0-4 14-4 14 0',a=>a?pz_(((1+a*.04)**2-1)*100)+' höher':'Ein Hopser.','Kopfhüpfer: Köpfe sind Trampoline.'],
 rut:['Rutschbauch','M2 20L20 8M6 12c2-4 8-6 11-4 1 2-1 4-4 6s-7 2-7-2z',a=>a?pz_(a*7)+' weniger Reibung':'Bauch: stumpf.','Kegelbauch: Rutschen, bis keiner mehr steht.']};
const ATRB=['Befund: Pinguin.','Der Arzt sagt «interessant».','Der Arzt holt einen zweiten Arzt.','Die Waage bittet um Ruhe.','Das Massband ist zu kurz.','Der Befund passt nicht mehr aufs Blatt.'];
Object.assign(SFX,{atruelp:()=>{tone(120,58,.9,.5,'sawtooth',0,.03);tone(88,46,1,.4,'square',.08,.05);hiss(300,.8,.2,1,150)}});

// ───────── Messblatt ─────────
// Tauchen nützt erst mit wasserfestem Gefieder
const atZu=k=>(k==='sch'||k==='lun')&&!rk('fed'),atKann=k=>atFrei()>0&&attr(k)<ATMX&&!atZu(k),atOffen=()=>Object.keys(ATT).some(atKann);
$('atl').innerHTML=Object.entries(ATX).map(([k,q])=>`<li data-k="${k}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${q[1]}"/></svg><div><h3>${q[0]}</h3><div class="atk" aria-hidden="true">${'<i></i>'.repeat(ATMX)}</div><p><span></span><em></em></p></div><button>+</button></li>`).join('');
let atBau='';
function atBild(){const key=stage()+S.color+S.art+'|'+(S.wear|0)+(S.ring|0)+'|'+atPack();if(key===atBau)return;atBau=key;const o=dress(makePenguin(stage(),S.color,S.art|0),S.wear|0,S.ring);atForm(o,atPack());posePenguin(o,0,0,0,0,.01,1);o.u.s.visible=false;$('atbild').replaceChildren(objBild(o,.45,.06,300,1))}
function drawAttr(){const f=atFrei(),n=Object.keys(ATT).reduce((n,k)=>n+attr(k),0);
 setT('atp',f===1?'Ein Punkt frei':f?f+' Punkte frei':'Kein Punkt frei');setT('atbef',ATRB[min(5,Math.ceil(n/8))]+(f?'':' Nächster Punkt auf Stufe '+(S.lvl+1)+'.'));setT('atsk',S.pts&&Object.keys(SK).some(canL)?String(S.pts):'');
 for(const li of $('atl').children){const k=li.dataset.k,a=attr(k),q=ATX[k],b=li.lastElementChild;[...li.querySelectorAll('i')].forEach((e,i)=>e.className=i<a?'an':'');
  li.querySelector('p span').textContent=atZu(k)&&!a?'Zuerst wasserfestes Gefieder lernen (Skilltree)':q[2](a);li.querySelector('em').textContent=a>4?q[3]:'Ab 5: ???';
  b.disabled=!atKann(k);b.textContent=a>=ATMX?'✓':'+';b.setAttribute('aria-label',q[0]+': '+a+' von '+ATMX+(a<ATMX?', Punkt setzen':''))}atBild()}
function openAttr(){open_('attribut');drawAttr();if(gerA==='pad')$('atl').querySelector('button:not(:disabled)')?.focus({preventScroll:true})}
$('atl').onclick=e=>{const b=e.target.closest('button'),k=b?.closest('li').dataset.k;if(!k||!atKann(k))return;S.kr[k]=attr(k)+1;dirty=true;const a=attr(k);
 if(a===5||a===ATMX){SFX.fanfare();const li=b.closest('li');if(!calm)li.animate?.([{background:'#ffe08a'},{background:'transparent'}],1400);setTimeout(()=>toast(a===5?ATX[k][3]:ATX[k][0]+': mehr geht nicht.'),500)}else SFX.up();
 drawAttr();if(b.disabled&&gerA==='pad')($('atl').querySelector('button:not(:disabled)')||$('zsky')).focus({preventScroll:true});save()};
$('zatt').onclick=openAttr;$('zsky').onclick=openSkills;
addEventListener('keydown',e=>{if(e.repeat||e.metaKey||e.ctrlKey)return;const a=$('attribut'),s=$('skills');if(e.code==='KeyL'&&!a.hidden)dlgZu();else if(e.code==='KeyL'&&!s.hidden)openAttr();else if(e.code==='KeyK'&&!a.hidden)openSkills();else return;e.stopImmediatePropagation();e.preventDefault()},true);

// ───────── Man sieht es ihm an: Füsse, Flossen, Bauch. Eine Zahl für alle Mitspieler ─────────
const atPack=()=>{const v=max(0,S.en-100)/100;return attr('wat')+attr('kla')*11+round(min(10,attr('fre')*.4+v*6))*121};
const ATBG=new Map();
// Dieselbe Pinguinform mit Bauch, je Stufe einmal gerechnet
function bauchG(g,n){const key=g.uuid+n;let q=ATBG.get(key);if(q)return q;q=g.clone();const p=q.attributes.position,k=n*.045;for(let i=0;i<p.count;i++){const y=p.getY(i),z=p.getZ(i),w=k*exp(-(((y-.44)/.27)**2));p.setX(i,p.getX(i)*(1+w));p.setZ(i,z*(1+w*(z>0?1.25:.5)))}p.needsUpdate=true;q.boundingBox=q.boundingSphere=null;SHARED.add(q);ATBG.set(key,q);return q}
function atForm(o,v){const u=o.u;if(u.atv===v)return;u.atv=v;const w=v%11,k=floor(v/11)%11,b=min(10,floor(v/121)),f=1+w*.05,h=1+k*.055;
 u.A.scale.set(f,1,f);u.B.scale.set(f,1,f);u.R.scale.set(1+k*.09,h,1+k*.07);u.L.scale.set(1+k*.09,h,1+k*.07);u.atg??=u.body.geometry;u.body.geometry=b?bauchG(u.atg,b):u.atg;u.dick=b*.045;if(u.tail){u.atz??=u.tail.position.z;u.tail.position.z=u.atz+u.dick*.16}}

// ───────── Sonderkräfte ─────────
const atVor=(x,z)=>{const dx=x-P.x,dz=z-P.z,d=hypot(dx,dz)||1;return[dx/d,dz/d,d,(dx*sin(P.yaw)+dz*cos(P.yaw))/d]},atHau=q=>{const[a,b]=atVor(q.x,q.z);q.hit(a,b)};
// Klapskraft: Volltreffer reissen die Umstehenden mit, der Luftklaps reicht weiter als die Flosse
{const s=slapHit;slapHit=()=>{const a=attr('kla'),frei=a&&P.mode<2,l=frei?ziele(P.x,P.y,P.z,8,P):[],nah=l.filter(q=>q.d<2.7&&(q.d<.8||atVor(q.x,q.z)[3]>.2)),dk=P.dkW;s();if(!frei)return;
 if(nah.length){if(Math.random()<a*.05){const X=nah[0],r=2.6+a*.16;shake=max(shake,.45);SFX.dumpf();puff(X.x,X.y+.8,X.z,34,6,5);inc('atvoll');toast('VOLLTREFFER!',1);setTimeout(()=>{let n=0;for(const q of ziele(X.x,X.y,X.z,r,X.o)){if(n++>1+a/3)break;const dx=q.x-X.x,dz=q.z-X.z,d=hypot(dx,dz)||1;q.hit(dx/d,dz/d);gain(3)}},130)}}
 else if(a>4&&now>(P.luW||0)&&P.dkW===dk){const q=l.find(q=>q.d<4+a*.4&&atVor(q.x,q.z)[3]>.9&&aLos({x:P.x,y:P.y,z:P.z},{x:q.x,y:q.y,z:q.z}));if(q){P.luW=now+1.2;const[dx,dz,d]=atVor(q.x,q.z);SFX.whoosh();for(let i=1;i<d;i+=.8)puff(P.x+dx*i,P.y+.8,P.z+dz*i,2,1.2,1);setTimeout(()=>{atHau(q);gain(3)},90);inc('atluft');kette('Luftklaps')}}}}
// Fresssack: Wer selber nichts hat, isst bei anderen
const raubZ=()=>attr('fre')>4&&P.mode<2&&now>(P.rbW||0)&&S.en<magen()-3?ziele(P.x,P.y,P.z,2.4,P)[0]:null;
function raub(){const q=raubZ();if(!q)return false;P.rbW=now+6;S.en=min(magen(),S.en+22);SFX.eat();puff(q.x,q.y+1,q.z,10,2,2);inc('atraub');gain(4);dirty=true;
 toast(pick(['Fremdes Znüni. Schmeckt nach Büro.','Ein halbes Gipfeli. Jetzt keins mehr.','Das war sein Kaugummi.','Käsebrot, noch warm vom Hosensack.','Du hast den Einkaufszettel mitgegessen.','Ein Rüebli. Immerhin gesund.']));setTimeout(()=>atHau(q),260);return true}
// Speckschicht: Der Klaps kommt zurück
{const h=hitMe;hitMe=(...a)=>{const s=P.safe;h(...a);if(P.safe!==s&&P.safe>now&&attr('spk')>4)setTimeout(()=>{SFX.dumpf();if(welle(3.4,3,'Abgefedert'))inc('atfed')},110)}}
// Schwimmtempo: Arschbombe. Fallhöhe zählt
{const w=enterWater;enterWater=()=>{const m=P.mode,v=P.vy;w();if(attr('sch')<5||m!==4||v>-7||P.mode!==3)return;for(let i=0;i<18;i++)puff(P.x+sin(i/18*TAU)*2,.1,P.z+cos(i/18*TAU)*2,3,3,7);SFX.dumpf();shake=max(shake,.4);inc('atbomb');toast('ARSCHBOMBE!',1);welle(5+attr('sch')*.3,6,'Weggespült')}}
function attrTick(dt){if(!play||hatT>0)return;const x=P.x+sin(P.yaw)*.6,z=P.z+cos(P.yaw)*.6;
 // Watscheltempo: erst nach etwas Anlauf
 if(attr('wat')>4){P.anl=P.mode===0&&P.sp>4?(P.anl||0)+dt:0;if(P.anl>1.6&&now>(P.rmW||0)){const q=ziele(x,P.y,z,1.1,P)[0];if(q){P.rmW=now+.9;atHau(q);SFX.dumpf();shake=max(shake,.2);inc('atremp');gain(3);kette('Umgerannt')}}}
 if(attr('rut')>4&&P.mode===1&&P.sp>4&&now>(P.kgW||0)){const q=ziele(x,P.y,z,1.3,P)[0];if(q){P.kgW=now+.18;atHau(q);SFX.stone();inc('atkegel');gain(3);kette('Kegel')}}
 if(attr('spr')>4&&P.mode===4&&P.vy<-3){const q=ziele(P.x,P.y-1,P.z,1.05,P).find(q=>P.y-q.y>.4&&P.y-q.y<2.2);if(q){atHau(q);P.vy=7.5+attr('spr')*.25;SFX.jump();puff(P.x,P.y,P.z,10,3,2);inc('atkopf');gain(4);kette('Kopfhüpfer')}}
 if(attr('lun')>4){if(P.mode===3&&P.y<-1.1)P.tau=(P.tau||0)+dt;else if(P.tau){const t=P.tau;if(P.mode===3&&P.y<-.9)return;P.tau=0;if(t>10&&(P.mode===3||P.mode===0||P.mode===4)){SFX.atruelp();shake=max(shake,.35);puff(P.x,P.y+1,P.z,30,5,4);inc('atruelp');toast(pick(['BÖÖÖÖRP!','RÜÜÜLPS!']),1);welle(6,6,'Umgehauen')}}}}
const DISC_AT=['atremp','atvoll','atluft','atraub','atfed','atbomb','atruelp','atkopf','atkegel'].map(k=>()=>S.s[k]);
