// ───────── Konto: freiwillige Anmeldung mit Discord, der Spielstand liegt dann auch auf dem Server ─────────
// kStd merkt sich, zu welchem Konto der Stand in diesem Browser gehört: r = zuletzt bestätigte Fassung auf dem Server,
// p = gesendete, noch nicht bestätigte Fassungen (Seite ging zu), d = 1: hier weitergespielt, 2: alles gesendet, aber unbestätigt
const kStdK='klapskolonie-konto';let kStd=null,kJ=null,kIch=null,kAn=false,kOffen=false,kFrage=null,kWeg=null;
try{const m=JSON.parse(localStorage.getItem(kStdK));if(m&&typeof m.id==='string'&&Array.isArray(m.p))kStd=m;kJ=localStorage.getItem(KEY)}catch(e){}
const kMerk=()=>{try{localStorage.setItem(kStdK,JSON.stringify(kStd))}catch(e){}};
const kSag=t=>{if(play)toast(t);else{setT('koi',t);$('koi').hidden=!t}};
// save() meldet jeden Stand, den es in den Browser schreibt
function kontoMerk(j){if(j===kJ)return;kJ=j;if(kStd&&kStd.d!==1){kStd.d=1;kMerk()}}
async function kontoSend(eilig){
  if(!kAn||!kStd.d||!kJ||kWeg&&(!eilig||kWeg.j===kJ))return;
  kWeg?.ab.abort();const w=kWeg={j:kJ,ab:new AbortController()};
  const neu=Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,'0')).join(''),alt=[kStd.r,...kStd.p];kStd.p=[...kStd.p,neu].slice(-40);kStd.d=2;kMerk();
  const body=`{"id":${JSON.stringify(kStd.id)},"alt":${JSON.stringify(alt)},"neu":"${neu}","stand":${kJ}}`;
  try{const r=await fetch('/konto/stand',{method:'PUT',headers:{'content-type':'application/json'},body,signal:w.ab.signal,keepalive:body.length<3e4});
    if(kWeg!==w)return;
    if(r.ok){kStd.r=neu;kStd.p=[];if(kJ===w.j)kStd.d=0;kMerk()}
    else if(r.status===409){kAn=false;kSag('Dein Konto wird gerade auf einem anderen Gerät bespielt. Hier speichert nur noch der Browser.')}
    else if(r.status===401){kAn=false;kIch=null;kSag('Deine Anmeldung ist abgelaufen. Melde dich neu an, um im Konto zu speichern.')}
  }catch(e){}finally{if(kWeg===w)kWeg=null;kontoZeig()}
}
function kontoNimm(s,rev){ // Stand aus dem Konto übernehmen
  if(!adopt(s))return false;kStd={id:kIch.id,r:rev,p:[],d:0};kJ=JSON.stringify(S);try{localStorage.setItem(KEY,kJ)}catch(e){}kMerk();return true;
}
function kontoTitel(){$('nm').value=S.name;drawCols();if(!$('play').disabled)setT('play',S.xp||S.lvl>1?'Weiterspielen':'Schlüpfen')}
// Welcher Stand gilt? Gefragt wird nur, wenn sonst Fortschritt verloren ginge
function abgleich(k){
  kIch={id:k.id,name:k.name};const c=k.stand,mein=kStd&&kStd.id===k.id,leer=!S.xp&&S.lvl<=1&&!S.nest,da=!!kStd&&(!kStd.d||mein&&kStd.d===2&&k.zuletzt===kStd.p.at(-1)),entbehr=leer&&!(mein&&kStd.d)||da; // da: alles von hier ist auf dem Server angekommen
  if(c&&mein&&(k.rev===kStd.r||kStd.p.includes(k.rev))&&!(leer&&entbehr)){if(k.rev!==kStd.r){if(da)kStd.d=0;kStd.p=kStd.p.slice(kStd.p.indexOf(k.rev)+1);kStd.r=k.rev;kMerk()}kAn=true}
  else if(play){if(!c&&!kStd){kStd={id:k.id,r:k.rev,p:[],d:1};kMerk();kAn=true}else kSag('Im Konto liegt ein anderer Spielstand. Du kannst nach dem Neuladen wählen.')}
  else if(c){if(entbehr)kAn=kontoNimm(c,k.rev);else kFrage=k}
  else{if(kStd&&!mein&&entbehr)S=fresh();kStd={id:k.id,r:k.rev,p:[],d:1};kJ=JSON.stringify(S);if(!S.xp&&S.lvl<=1&&!S.nest)kStd.d=0;try{localStorage.setItem(KEY,kJ)}catch(e){}kMerk();kAn=true}
  if(kFrage)kontoFrag();
}
const kZeile=s=>(s.name||'Ohne Namen')+', Stufe '+(s.lvl|0);
function kontoFrag(){setT('kwg',kZeile(S));setT('kwk',kZeile(kFrage.stand));open_('kwahl')}
$('kwa').onclick=()=>{kStd={id:kFrage.id,r:kFrage.rev,p:[],d:1};kJ=JSON.stringify(S);kMerk();kFrage=null;kAn=true;$('kwahl').hidden=true;kontoZeig();kontoSend()};
$('kwb').onclick=()=>{const k=kFrage;kAn=kontoNimm(k.stand,k.rev);kFrage=null;$('kwahl').hidden=true;kontoTitel();kontoZeig()};
function kontoZeig(){
  for(const i of['ko0','ko1']){$(i).hidden=!kOffen;setT(i+'t',!kIch?'':(kAn?'Gespeichert im Konto von ':'Angemeldet als ')+kIch.name);$(i+'t').hidden=!kIch;setT(i+'b',kIch?'Abmelden':'Mit Discord anmelden')}
  $('kdel').hidden=!kIch;if(!kIch)$('kdelx').hidden=true;
}
async function kontoKnopf(){
  if(play)save();
  if(!kIch){const K=KO_(),w=play&&!solo&&K.welt||K.einladung;ZUR.weg=1;location.href='/konto/an'+(w?'?w='+w:'');return}
  await kontoSend(true);try{const r=await fetch('/konto/ab',{method:'POST'});if(!r.ok)throw 0}catch(e){kSag('Abmelden hat nicht geklappt. Versuch es nochmals.');return}
  kIch=null;kAn=false;kFrage=null;$('kwahl').hidden=true;kSag('');kontoZeig();
}
$('ko0b').onclick=$('ko1b').onclick=kontoKnopf;
$('kdel').onclick=async()=>{
  if($('kdelx').hidden){$('kdelx').hidden=false;return}
  const b=$('kdel');b.disabled=true;
  try{const r=await fetch('/konto',{method:'DELETE'});if(!r.ok&&r.status!==401)throw 0;
    if(r.status===401)kSag('Deine Anmeldung ist abgelaufen. Melde dich neu an, um das Konto zu löschen.');
    else{kStd=null;try{localStorage.removeItem(kStdK)}catch(e){}kSag('Dein Konto ist gelöscht.')}
    kWeg?.ab.abort();kIch=null;kAn=false;kFrage=null;
  }catch(e){kSag('Löschen hat nicht geklappt. Versuch es nochmals.')}
  b.disabled=false;$('kdelx').hidden=true;kontoZeig();
};
let kSpaet=false;
async function kontoLies(p){try{const k=await p;kSpaet=false;kOffen=k.an;if(k.id)abgleich(k)}catch(e){kSpaet=true}kontoZeig()}
// Vor dem Titelbild, damit gleich der richtige Pinguin dasteht. Ein stummer Server hält das Spiel nicht auf
async function kontoStart(){
  const K=KO_();if(!K?.konto)return;
  const q=new URLSearchParams(location.search).get('konto');if(q){history.replaceState(null,'',location.pathname);kSag(q==='nein'?'Anmeldung abgebrochen.':'Die Anmeldung hat nicht geklappt. Versuch es nochmals.')}
  await kontoLies(Promise.race([K.konto(),new Promise((_,f)=>setTimeout(f,4000))]));
  setInterval(()=>{if(kSpaet)kontoLies(K.konto());else kontoSend()},20000);
}
