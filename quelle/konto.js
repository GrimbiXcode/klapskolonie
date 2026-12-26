// ───────── Konto: freiwillige Anmeldung mit Discord, die Spielstände liegen dann auch auf dem Server ─────────
// Zu jedem Platz (siehe b.js) gehört ein Merker, sobald er mit einem Konto abgeglichen ist: id = Konto, r = zuletzt bestätigte Fassung
// auf dem Server, p = gesendete, noch nicht bestätigte (Seite ging zu), d = 1: hier weitergespielt, 2: alles gesendet, aber unbestätigt.
// kStd ist der Merker des gewählten Platzes, kJ sein zuletzt in den Browser geschriebener Text
let kStd=null,kJ=null,kIch=null,kAn=false,kOffen=false,kWeg=null;const kNurHier=new Set(); // kein Platz im Konto oder Streit: bleibt bis zum Neuladen nur im Browser
const kLS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){return null}};
const kJson=k=>{try{return JSON.parse(kLS(k))}catch(e){return null}};
const mLies=id=>{const m=kJson(PLM+id);return m&&typeof m.id==='string'&&Array.isArray(m.p)?m:null},mSchreib=(id,m)=>kLS(PLM+id,m&&JSON.stringify(m));
const kMerk=()=>mSchreib(pAkt.id,kStd),mNeu=(d=1)=>({id:kIch.id,r:'',p:[],d});
kStd=mLies(pAkt.id);kJ=kLS(KEY);
const kSag=t=>{if(play)toast(t);else{setT('koi',t);$('koi').hidden=!t}};
const leerS=s=>!s||!s.xp&&!(s.lvl>1)&&!s.nest;
// save() meldet jeden Stand, den es in den Browser schreibt
function kontoMerk(j){if(j===kJ)return;kJ=j;if(kStd&&kStd.d!==1){kStd.d=1;kMerk()}}
async function kSchick(id,m,j,signal){
  const neu=pNeuId(),alt=[m.r,...m.p];m.p=[...m.p,neu].slice(-40);m.d=2;mSchreib(id,m);
  const body=`{"id":${JSON.stringify(m.id)},"platz":"${id}","alt":${JSON.stringify(alt)},"neu":"${neu}","stand":${j}}`;
  const r=await fetch('/konto/stand',{method:'PUT',headers:{'content-type':'application/json'},body,signal,keepalive:body.length<3e4});
  return{neu,status:r.status,voll:r.status===409&&(await r.json()).voll};
}
async function kontoSend(eilig){
  if(!kAn||!kStd.d||!kJ||kWeg&&(!eilig||kWeg.j===kJ))return;
  kWeg?.ab.abort();const w=kWeg={j:kJ,ab:new AbortController()},m=kStd,id=pAkt.id;
  try{const r=await kSchick(id,m,w.j,w.ab.signal);if(kWeg!==w||m!==kStd)return;
    if(r.status===200){m.r=r.neu;m.p=[];if(kJ===w.j)m.d=0;kMerk()}
    else if(r.voll){kAn=false;kNurHier.add(id);kSag('In deinem Konto liegen schon '+PLMAX+' Spielstände. Dieser bleibt nur in diesem Browser.')}
    else if(r.status===409){kAn=false;kNurHier.add(id);kSag('Dieser Spielstand wird gerade auf einem anderen Gerät gespielt. Hier speichert nur noch der Browser.')}
    else if(r.status===401){kAn=false;kIch=null;kSag('Deine Anmeldung ist abgelaufen. Melde dich neu an, um im Konto zu speichern.')}
  }catch(e){}finally{if(kWeg===w)kWeg=null;kontoZeig()}
}
// Die anderen Plätze, falls dort noch etwas nicht angekommen ist
let kRestT=false;
async function kontoRest(){
  if(!kIch||kRestT)return;kRestT=true;
  try{for(const p of pLies()){const m=mLies(p.id),j=kLS(p.k);if(p.id===pAkt.id||!m||m.id!==kIch?.id||!m.d||!j||kNurHier.has(p.id))continue;
    const r=await kSchick(p.id,m,j);if(p.id===pAkt.id)break;
    if(r.status===200){m.r=r.neu;m.p=[];m.d=0;mSchreib(p.id,m)}else if(r.status===409)kNurHier.add(p.id);else break}}catch(e){}
  kRestT=false;plZeig();
}
// ───────── Plätze ─────────
function pListe(f){const l=pLies();f(l);PL=l;kLS(PLK,JSON.stringify(l))}
function pWeg(p){pListe(l=>{const i=l.findIndex(q=>q.id===p.id);if(i>=0)l.splice(i,1)});kLS(p.k,null);mSchreib(p.id,null)}
function pDazu(id,s,m){const p={id,k:'klapskolonie1-'+id};if(s)kLS(p.k,JSON.stringify(s));if(m)mSchreib(id,m);pListe(l=>l.push(p));return p}
const pStand=p=>p.id===pAkt.id&&play?S:kJson(p.k),pZeit=p=>+pStand(p)?.at||0;
const pJuengster=()=>pLies().filter(p=>kLS(p.k)).sort((a,b)=>pZeit(b)-pZeit(a))[0];
function pWahl(p){ // nur auf dem Startbildschirm; im Spiel wird dafür neu geladen
  kWeg?.ab.abort();kWeg=null;pAkt=p;KEY=p.k;kLS(PLA,p.id);kJ=kLS(KEY);S=fresh();if(kJ)adopt(kJson(KEY));kStd=mLies(p.id);
  if(kIch&&!kStd){kStd=mNeu(kJ?1:0);kMerk()}kAn=!!kIch&&kStd.id===kIch.id&&!kNurHier.has(p.id);
}
function kontoTitel(){$('nm').value=S.name;drawCols();if(!$('play').disabled)setT('play',S.xp||S.lvl>1?'Weiterspielen':'Schlüpfen');kontoZeig();plZeig()}
// Führt die Plätze im Browser und im Konto zusammen. Es geht nichts verloren: Wurde derselbe Stand an zwei Orten weitergespielt, bleiben beide
function abgleich(k){
  kIch={id:k.id,name:k.name};const srv=new Map(k.staende.map(e=>[e.id,e])),weg=new Set(k.geloescht);
  if(play){ // die Antwort kam spät
    const e=srv.get(pAkt.id),m=kStd;
    if(!m){kStd=mNeu();kMerk();kAn=true}else if(m.id===k.id&&(e?e.rev===m.r||m.p.includes(e.rev):!m.r))kAn=true;
    else kSag('Dieser Spielstand wird beim nächsten Neuladen mit dem Konto abgeglichen.');return}
  let doppelt=false,wahl=null;const war=pAkt.id,fremd=[];
  for(const p of pLies()){
    const s=kJson(p.k);let m=mLies(p.id);const mein=m&&m.id===k.id,e=mein&&srv.get(p.id),da=m&&(!m.d||mein&&m.d===2&&k.zuletzt[p.id]===m.p.at(-1)); // da: alles von hier ist auf dem Server
    const neuerPlatz=()=>{const q=pDazu(pNeuId(),s,mNeu());pWeg(p);if(p.id===war)wahl=q};
    if(!s&&(e||!mein||p.id!==war)||!mein&&leerS(s)&&srv.size){pWeg(p);continue}
    if(!m&&srv.has(p.id)){neuerPlatz();continue}
    if(m&&!mein){if(da)pWeg(p);else neuerPlatz();continue}   // gehört einem anderen Konto und liegt dort
    if(e){
      if(e.rev===m.r||m.p.includes(e.rev)){if(e.rev!==m.r){if(da)m.d=0;m.p=m.p.slice(m.p.indexOf(e.rev)+1);m.r=e.rev;mSchreib(p.id,m)}srv.delete(p.id)}
      else if(da){kLS(p.k,JSON.stringify(e.stand));mSchreib(p.id,{...mNeu(0),r:e.rev});srv.delete(p.id)}
      else{doppelt=true;neuerPlatz();continue}
    }else if(m&&da&&weg.has(p.id)){pWeg(p);continue}          // auf einem anderen Gerät gelöscht
    else mSchreib(p.id,m&&!m.r&&!weg.has(p.id)?{...m,d:1}:mNeu());
    if(p.id===war)wahl=p;
  }
  for(const e of srv.values())fremd.push(pDazu(e.id,e.stand,{...mNeu(0),r:e.rev}));
  pWahl(wahl||pJuengster()||pDazu(pNeuId()));
  if(doppelt)kSag('Ein Spielstand wurde auf zwei Geräten verschieden weitergespielt. Du findest jetzt beide unter «Spielstände».');
  else if(wahl&&fremd.length)kSag(fremd.length>1?'In deinem Konto liegen '+fremd.length+' weitere Pinguine. Du findest sie unter «Spielstände».':'In deinem Konto liegt noch ein Pinguin. Du findest ihn unter «Spielstände».');
  if(!$('play').disabled)kontoTitel();
}
function kontoZeig(){
  for(const i of['ko0','ko1']){$(i).hidden=!kOffen;setT(i+'t',!kIch?'':(i==='ko0'?'':kAn?'Gespeichert im Konto von ':'Angemeldet als ')+kIch.name);$(i+'t').hidden=!kIch;setT(i+'b',kIch?'Abmelden':'Mit Discord anmelden')}
  $('kdel').hidden=!kIch;if(!kIch)$('kdelx').hidden=true;
}
async function kontoKnopf(){
  if(play)save();
  if(!kIch){const K=KO_(),w=play&&!solo&&K.welt||K.einladung;ZUR.weg=1;location.href='/konto/an'+(w?'?w='+w:'');return}
  await kontoSend(true);await kontoRest();try{const r=await fetch('/konto/ab',{method:'POST'});if(!r.ok)throw 0}catch(e){kSag('Abmelden hat nicht geklappt. Versuch es nochmals.');return}
  kIch=null;kAn=false;kNurHier.clear();kSag('');kontoZeig();plZeig();
}
$('ko0b').onclick=$('ko1b').onclick=kontoKnopf;
$('kdel').onclick=async()=>{
  if($('kdelx').hidden){$('kdelx').hidden=false;return}
  const b=$('kdel');b.disabled=true;
  try{const r=await fetch('/konto',{method:'DELETE'});if(!r.ok&&r.status!==401)throw 0;
    if(r.status===401)kSag('Deine Anmeldung ist abgelaufen. Melde dich neu an, um das Konto zu löschen.');
    else{for(const p of pLies())if(mLies(p.id)?.id===kIch.id)mSchreib(p.id,null);kStd=null;kSag('Dein Konto ist gelöscht.')}
    kWeg?.ab.abort();kIch=null;kAn=false;kNurHier.clear();
  }catch(e){kSag('Löschen hat nicht geklappt. Versuch es nochmals.')}
  b.disabled=false;$('kdelx').hidden=true;kontoZeig();
};
// ───────── Fenster «Spielstände» ─────────
let plFrag='';
function plZeig(t){
  if($('plaetze').hidden)return;if(t!==undefined)setT('plinf',t);
  const l=pLies().filter(p=>p.id===pAkt.id||kLS(p.k)).sort((a,b)=>(b.id===pAkt.id)-(a.id===pAkt.id)||pZeit(b)-pZeit(a)),el=(n,x,c)=>{const e=document.createElement(n);if(x)e.textContent=x;if(c)e.className=c;return e};
  setT('pln',l.length+' von '+PLMAX);$('plneu').disabled=l.length>=PLMAX||!play&&leerS(S)&&!kJ;
  const f=document.activeElement?.dataset;
  $('pll').replaceChildren(...l.map(p=>{
    const s=p.id===pAkt.id?S:pStand(p),da=p.id===pAkt.id,li=el('li'),a=el('i'),b=el('div'),z=+s?.at,n=s?.name||'Neuer Pinguin';a.style.background=s&&COLS.includes(s.color)?s.color:'';
    b.append(el('b',n),el('span',['Stufe '+(s?.lvl|0||1),da?play?'wird gerade gespielt':'ausgewählt':z?'zuletzt '+new Date(z).toLocaleDateString('de-CH'):'',kIch&&kNurHier.has(p.id)?'nur in diesem Browser':''].filter(Boolean).join(' · ')));li.append(a,b);
    if(!da){const w=el('button','Laden');w.dataset.w=p.id;w.setAttribute('aria-label',n+' laden');li.append(w)}
    if(!(da&&(play||!kJ))){const x=el('button',plFrag===p.id?'Wirklich?':'Löschen');x.dataset.x_=p.id;x.setAttribute('aria-label',n+(plFrag===p.id?' wirklich löschen':' löschen'));if(plFrag===p.id)x.className='go';li.append(x)}
    return li}));
  if(f)for(const k of['w','x_'])if(f[k])[...$('pll').querySelectorAll('button')].find(b=>b.dataset[k]===f[k])?.focus();
}
const plAuf=()=>{plFrag='';open_('plaetze');plZeig('')};
$('plb').onclick=$('plb2').onclick=plAuf;
function plNimm(p){
  if(play){save();kLS(PLA,p.id);ZUR.weg=1;location.reload();return}
  pWahl(p);kSag('');$('plaetze').hidden=true;kontoTitel();kontoRest();
}
$('plneu').onclick=()=>{if(pLies().filter(p=>kLS(p.k)).length<PLMAX)plNimm(pDazu(pNeuId(),null,kIch&&mNeu(0)))};
$('pll').onclick=async e=>{
  const b=e.target.closest('button');if(!b)return;const id=b.dataset.w||b.dataset.x_,p=pLies().find(q=>q.id===id);if(!p){plZeig();return}
  if(b.dataset.w){plNimm(p);return}
  if(plFrag!==id){plFrag=id;plZeig(kIch?'Der Pinguin wird hier und in deinem Konto gelöscht, für alle Geräte.':'Der Pinguin wird in diesem Browser gelöscht.');return}
  plFrag='';b.disabled=true;const m=mLies(id);
  if(id===pAkt.id){kWeg?.ab.abort();kAn=false}
  if(kIch&&m?.id===kIch.id&&(m.r||m.p.length))try{const r=await fetch('/konto/stand?platz='+id,{method:'DELETE'});if(!r.ok)throw 0}catch(x){if(id===pAkt.id)kAn=!kNurHier.has(id);plZeig('Löschen hat nicht geklappt. Versuch es nochmals.');return}
  pWeg(p);kNurHier.clear();if(id===pAkt.id){pWahl(pJuengster()||pDazu(pNeuId()));kontoTitel()}
  plZeig('Gelöscht.');if(!play)kAn=!!kIch&&kStd?.id===kIch.id;kontoRest();
};
let kSpaet=false;
async function kontoLies(p){try{const k=await p;kSpaet=false;kOffen=k.an;if(k.id){abgleich(k);kontoRest()}}catch(e){kSpaet=true;if(e instanceof TypeError&&!/fetch|load|network/i.test(e.message))console.error(e)}kontoZeig()}
// Vor dem Titelbild, damit gleich der richtige Pinguin dasteht. Ein stummer Server hält das Spiel nicht auf
async function kontoStart(){
  const K=KO_();if(!K?.konto)return;
  const q=new URLSearchParams(location.search).get('konto');if(q){history.replaceState(null,'',location.pathname);kSag(q==='nein'?'Anmeldung abgebrochen.':'Die Anmeldung hat nicht geklappt. Versuch es nochmals.')}
  await kontoLies(Promise.race([K.konto(),new Promise((_,f)=>setTimeout(f,4000))]));
  setInterval(()=>{if(kSpaet)kontoLies(K.konto());else{kontoSend();if(!play)kontoRest()}},20000);
}
