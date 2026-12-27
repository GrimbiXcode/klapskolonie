// ═════════ Maus fangen, Controller, kein Zoom ═════════
// Handy: Weder zwei Finger noch Doppeltippen dürfen die Seite vergrössern (iPhones beachten user-scalable=no nicht)
for(const t of['gesturestart','gesturechange','gestureend','dblclick'])document.addEventListener(t,e=>e.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
addEventListener('wheel',e=>{if(e.ctrlKey&&play)e.preventDefault()},{passive:false});

let blick=1;try{blick=clamp(+localStorage.getItem('kk-blick')||1,.3,2.5)}catch(e){}
$('blick').value=blick;$('blick').oninput=()=>{blick=+$('blick').value;try{localStorage.setItem('kk-blick',blick)}catch(e){}};

// ───────── Maus: gefangen beim Spielen, frei in jedem Fenster ─────────
const MAUS=!touch&&!!$('c').requestPointerLock,gefangen=()=>MAUS&&document.pointerLockElement===$('c');let frei=false,menuT=-9e3;
function fang(){if(!MAUS||gefangen()||anyDlg())return;try{$('c').requestPointerLock()?.catch?.(()=>{})}catch(e){}}
function lass(){if(gefangen()){frei=true;document.exitPointerLock()}}
function menuAuf(){menuT=performance.now();$('bme').onclick()}
function dlgZu(){document.querySelectorAll('.dlg').forEach(d=>d.hidden=true);document.activeElement?.blur?.();if(play)fang()}
document.addEventListener('pointerlockchange',()=>{
  if(gefangen()){frei=false;document.activeElement?.blur?.();return}
  release('act');const selbst=frei;frei=false;if(!selbst&&play&&!anyDlg())menuAuf(); // Esc gibt die Maus frei und öffnet das Menü
});
document.addEventListener('mousemove',e=>{if(!gefangen()||!play)return;const x=clamp(e.movementX,-220,220),y=clamp(e.movementY,-220,220);if(!x&&!y)return;camYaw-=x*.0026*blick;camPit=clamp(camPit+y*.0021*blick,-.25,1.2);dragT=now;geraet('tast')});
document.addEventListener('mousedown',e=>{if(!gefangen()||!play)return;if(e.button===0)press(SPR.l.length?'act':'slap');else if(e.button===2)press('act')});
document.addEventListener('mouseup',e=>{if(e.button===2&&play)release('act')});
function esc(){if(anyDlg()){if(performance.now()-menuT>400)dlgZu()}else if(play)menuAuf()}

// ───────── Controller ─────────
// Standardbelegung der Browser: 0 unten, 1 rechts, 2 links, 3 oben, 4/5 Schultern, 6/7 Trigger, 8/9 Mitte, 11 rechter Stick, 12-15 Steuerkreuz
const PADT={0:'jump',1:'dive',2:'slap',3:'act',4:'eat',5:'bld',6:'dive',7:'slap',11:'foto',12:'foto'},
 PADN={xbox:['A','B','X','Y','LB','RB'],ps:['✕','○','□','△','L1','R1'],nin:['B','A','Y','X','L','R']},
 KBD=[...document.querySelectorAll('#hud button kbd')].map(e=>({e,t:e.textContent,k:e.parentNode.id})),KBP={act:3,bs:2,bj:0,bd:1,be:4,bb:5,bf:'↑',brk:'→'};
const PAD={i:-1,x:0,y:0,alt:[],nt:0,typ:'xbox',da:false};let gerA='tast';
const padArt=id=>/054c|playstation|dualsense|dualshock|^wireless controller/i.test(id)?'ps':/057e|nintendo|joy-con|pro controller/i.test(id)?'nin':'xbox';
function geraet(g){if(g===gerA)return;gerA=g;document.body.classList.toggle('pad',g==='pad');for(const q of KBD)if(q.k in KBP)q.e.textContent=g==='pad'?(PADN[PAD.typ][KBP[q.k]]??KBP[q.k]):q.t;$('stg').textContent=stText()}
const stText=()=>{if(gerA==='pad'){const n=PADN[PAD.typ];return`Linker Stick laufen, rechter Stick umsehen. ${n[2]} klapsen, ${n[0]} springen, ${n[1]} Bauch oder tauchen, ${n[3]} Aktion, ${n[4]} fressen, ${n[5]} bauen. Steuerkreuz: oben Foto, unten Karte, links Mitmachen und Rennen, rechts Rucksack.`}
  return touch?'Links ziehen zum Laufen, rechts ziehen zum Umsehen.':'WASD laufen, Maus umsehen. Linke Maustaste oder F klapsen, rechte Maustaste oder E Aktion, Leertaste springen, X (oder Shift) Bauch oder tauchen, Q fressen, B bauen, C Foto, K Skilltree, L Attribute, J Klapsbuch, M Karte, R Rennen, T Rucksack, Esc Menü.'};
$('stg').textContent=stText();
// Nur auf dem Handy: Hinweis auf den Computer, mit der Adresse dieses Servers
if(touch&&min(screen.width,screen.height)<600&&location.host){const b=document.createElement('b');b.textContent=location.host;$('pc').append('Für den vollen Klapsspass: Spiel am Computer unter ',b);$('pc').hidden=false}
const rennTaste=()=>{if(zsTaste())return;if(!$('race').hidden&&!$('rbt').hidden)$('rbt').click()};
addEventListener('gamepadconnected',e=>{PAD.da=true;PAD.typ=padArt(e.gamepad.id);if(play)toast('Controller erkannt');else status()});
addEventListener('gamepaddisconnected',()=>{PAD.da=[...navigator.getGamepads()].some(Boolean);PAD.x=PAD.y=0;PAD.alt=[];PAD.i=-1;if(play)for(const k of['jump','dive','act'])release(k);if(!PAD.da)geraet('tast');if(play){toast('Controller getrennt');if(!PAD.da&&!anyDlg())menuAuf()}else status()});
addEventListener('pointerdown',e=>{if(e.pointerType==='touch')geraet('tast')},true);
const tot=(x,y)=>{const l=hypot(x,y),k=l<.18?0:min(1,(l-.18)/.77)/l;return[x*k,y*k]};
// Fenster und Startbildschirm: das nächste Feld in der gedrückten Richtung
function padFokus(dx,dy){
  const c=anyDlg()||$('start'),l=[...c.querySelectorAll('button,input:not(#nm)')].filter(e=>!e.disabled&&e.getClientRects().length),a=document.activeElement;
  if(!l.length)return;if(!l.includes(a)){(l.find(e=>e.id==='play'||e.id==='weiter')||l[0]).focus();return}
  if(a.type==='range'&&dx){a.value=+a.value+dx*.1;a.oninput();return}
  const p=a.getBoundingClientRect(),X=p.x+p.width/2,Y=p.y+p.height/2;let b=null,bs=1e9;
  for(const e of l){if(e===a)continue;const q=e.getBoundingClientRect(),x=clamp(X,q.left,q.right)-X,y=clamp(Y,q.top,q.bottom)-Y,mx_=q.x+q.width/2-X,my=q.y+q.height/2-Y,v=dx?mx_*dx:my*dy;if(v<=4)continue;const s=v+(dx?abs(y)*4:abs(x)*2);if(s<bs){bs=s;b=e}}
  if(b){b.focus({preventScroll:true});b.scrollIntoView({block:'nearest'})}
}
function padTick(dt){
  if(!PAD.da||!navigator.getGamepads)return;const L=[...navigator.getGamepads()].filter(g=>g&&g.connected);if(!L.length)return;
  const an=b=>b.pressed||b.value>.4,rege=g=>g.buttons.some(an)||g.axes.slice(0,4).some(v=>abs(v)>.35);
  let g=L.find(q=>q.index===PAD.i);if(!g||!rege(g)){const h=L.find(rege);if(h&&h!==g){g=h;PAD.i=h.index;PAD.alt=[];PAD.typ=padArt(h.id)}}if(!g)return;
  const b=g.buttons.map(an),neu=b.map((v,i)=>v&&!PAD.alt[i]),los=b.map((v,i)=>!v&&PAD.alt[i]);PAD.alt=b;if(rege(g))geraet('pad');
  const[lx,ly]=tot(g.axes[0]||0,g.axes[1]||0),[rx,ry]=tot(g.axes[2]||0,g.axes[3]||0);
  if(!play||anyDlg()){ // bedienen statt spielen
    PAD.x=PAD.y=0;if(!$('lade').hidden)return;const dx=b[15]||lx>.5?1:b[14]||lx<-.5?-1:0,dy=b[13]||ly>.5?1:b[12]||ly<-.5?-1:0,t=performance.now();
    if(dx||dy){if(t>PAD.nt){PAD.nt=t+(PAD.nt?160:380);padFokus(dy?0:dx,dy)}}else PAD.nt=0;
    if(neu[0]){const a=document.activeElement,c=anyDlg()||$('start');if(a&&a.tagName==='BUTTON'&&c.contains(a))a.click();else if(!anyDlg())$('play').click();else padFokus(0,1)}
    if((neu[4]||neu[5])&&!$('skills').hidden)hiGeh(neu[5]?1:-1);
    if(neu[2]&&!$('skills').hidden){openAttr();return}if(neu[2]&&!$('attribut').hidden){openSkills();return}
    if(!$('buch').hidden){if(neu[4]||neu[5])bkBlatt(neu[5]?1:-1);if(neu[2]){bkKlaps();return}}
    if(neu[9]&&!play)$('play').click();else if((neu[1]||neu[9]||neu[8])&&anyDlg())dlgZu();return}
  PAD.x=lx;PAD.y=-ly;
  if(rx||ry){camYaw-=rx*abs(rx)**.5*2.9*blick*dt;camPit=clamp(camPit+ry*abs(ry)**.5*1.9*blick*dt,-.25,1.2);dragT=now}
  for(const i in PADT){if(neu[i])press(PADT[i]);if(los[i])release(PADT[i])}
  if(neu[13])$('map').onclick();if(neu[14])rennTaste();if(neu[15])ruAuf();if(neu[8])openSkills();else if(neu[10])openBuch();else if(neu[9])menuAuf();
}
let hinT=0;function steuerTick(dt){
  padTick(dt);if(gefangen()&&anyDlg())lass();
  if(play&&MAUS&&!hinT)hinT=now+3.5;if(hinT>0&&now>hinT){hinT=-1;if(!gefangen()&&gerA!=='pad'&&!anyDlg())toast('Klick ins Spiel, um mit der Maus zu schauen')}
}

// ───────── Zurück: Seitentasten der Maus, Wischen und die Zurück-Taste schliessen das Spiel nicht ─────────
const ZUR=KOLONIE;let zurAn=false;
for(const t of['pointerdown','pointerup','mousedown','mouseup','auxclick'])addEventListener(t,e=>{if(e.button===3||e.button===4)e.preventDefault()},{capture:true,passive:false});
function zurSchutz(){if(zurAn)return;zurAn=true;try{history.pushState({kk:1},'')}catch(e){}}
addEventListener('popstate',()=>{if(!zurAn)return;zurAn=false;if(!play){history.back();return}save();zurSchutz();if(performance.now()-menuT>400&&!anyDlg())menuAuf();toast('Zum Verlassen: Menü, dann «Zur Raumwahl».')});
// Letzte Sicherung, falls der Browser trotzdem gehen will: Er fragt nach
addEventListener('beforeunload',e=>{if(play&&!ZUR.weg){save();e.preventDefault();e.returnValue=''}});
