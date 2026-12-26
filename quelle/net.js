// Verbindung zum eigenen Server. Bietet dem Spiel denselben Raum an wie Claude: peers, presence, onPeers, onConnection
(()=>{
const LS=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k);v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){return null}};
const linkW=(location.pathname.match(/^\/w\/([a-z]+-[a-z]+(?:-[a-z0-9]{10})?)\/?$/)||[])[1]||'';
// Verbunden wird erst, wenn beim Start ein Raum gewählt ist (K.los). Wer allein spielt, bleibt ohne Verbindung.
let welt='',los=false,frisch='',geheim=LS('kk-sitz')||'',ws=null,an=false,warte=0,uhr=0,ich='ich',ver='',mein={},neu=null,sendT=0,still=false,zu=false;
const leute=new Map(),hoerP=new Set(),hoerC=new Set();let foto=Object.freeze([]),pq=false;
const selbst=()=>Object.freeze({peer:ich,by:null,isMe:true,sameTab:true,kind:'viewer',guest:false,presence:Object.freeze({...mein}),updatedAt:Date.now()});
const sofort=!!linkW&&LS('kk-los')==='1';LS('kk-los',null);
const K=window.KOLONIE={einladung:linkW,zuletzt:LS('kk-welt')||'',sofort,
  raeume:()=>fetch('/raeume',{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;return r.json()}),
  konto:()=>fetch('/konto',{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;return r.json()}),
  los(w){los=true;frisch=w==='neu'?'1':w==='privat'?w:'';welt=frisch?'':w;if(linkW&&w!==linkW)history.replaceState(null,'','/');auf()}, // Name, 'neu', 'privat' oder '' für automatisch
  welt:'',will:'',frei:'',grund:'',max:0,link:()=>location.origin+'/w/'+K.welt,geh(w){zu=still=K.weg=true;LS('kk-welt',w);LS('kk-los','1');location.href='/w/'+w}};
function melde(){if(pq)return;pq=true;queueMicrotask(()=>{pq=false;foto=Object.freeze([selbst(),...(an?leute.values():[])]);for(const f of hoerP)try{f({peers:foto,joined:[],left:[],updated:[]})}catch(e){}})}
function verb(v){an=v;for(const f of hoerC)try{f(v)}catch(e){}melde()}
const setze=(id,p)=>leute.set(id,Object.freeze({peer:id,by:null,isMe:false,sameTab:false,kind:'viewer',guest:false,presence:Object.freeze(p),updatedAt:Date.now()}));
function ade(){zu=true;if(still)return;try{ws&&ws.readyState===1&&ws.send('{"t":"ade"}')}catch(e){}}
function auf(){
  clearTimeout(uhr);uhr=0;if(!los||ws||zu)return;const q=new URLSearchParams();if(welt)q.set('w',welt);else if(frisch)q.set('neu',frisch);if(geheim)q.set('s',geheim);
  let s;try{s=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/ws?'+q)}catch(e){spaeter();return}
  ws=s;const lang=setTimeout(()=>s.close(),9000);
  s.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}
    if(m.t==='hallo'){clearTimeout(lang);warte=0;frisch='';
      if(ver&&ver!==m.v&&!K.neu){K.neu=true;K.beiNeu?.()}ver=ver||m.v; // neue Fassung auf dem Server: melden, nie mitten im Spiel neu laden
      ich=m.id;geheim=m.s;welt=K.welt=m.w;K.max=m.max;K.will=m.will||'';K.frei='';K.grund='';LS('kk-sitz',geheim);LS('kk-welt',welt);
      leute.clear();for(const i in m.p)setze(i,m.p[i]);neu={...mein};verb(true);schick()}
    else if(m.t==='u'){for(const i in m.u){const a=leute.get(i);if(!a)continue;const p={...a.presence};for(const k in m.u[i])if(m.u[i][k]===null)delete p[k];else p[k]=m.u[i][k];setze(i,p)}melde()}
    else if(m.t==='da'){setze(m.id,m.p);melde()}
    else if(m.t==='weg'){leute.delete(m.id);melde()}
    else if(m.t==='frei'){K.frei=m.w;melde()}
    else if(m.t==='voll')K.grund='voll'};
  s.onclose=e=>{clearTimeout(lang);if(ws!==s)return;ws=null;leute.clear();K.frei='';verb(false);
    if(e.code===4009||e.code===4001){K.grund=e.code===4009?'anderswo':'pause';geheim=e.code===4009?'':geheim;return} // erst weiter, wenn hier wieder gespielt wird
    spaeter(e.code===4003?20:0)};
}
function spaeter(min=0){if(uhr||zu)return;warte=Math.min(15,warte?warte*1.7:.6);uhr=setTimeout(auf,(Math.max(min,warte)*(.7+Math.random()*.6))*1e3)}
function schick(){if(sendT||!neu)return;sendT=setTimeout(()=>{sendT=0;if(!neu||!an||!ws||ws.readyState!==1)return;if(ws.bufferedAmount>65536){schick();return}const d=neu;neu=null;ws.send(JSON.stringify({t:'p',d}))},30)}
const room={
  presence:async p=>{for(const k in p){if(p[k]===null||p[k]===undefined)delete mein[k];else mein[k]=p[k]}if(an){neu=neu||{};for(const k in p)neu[k]=p[k]===undefined?null:p[k];schick()}else if(!ws&&!uhr&&!document.hidden)auf()},
  peers:()=>foto,onPeers:f=>{hoerP.add(f);melde();return()=>hoerP.delete(f)},
  onConnection:f=>{hoerC.add(f);queueMicrotask(()=>f(an));return()=>hoerC.delete(f)},connected:()=>an};
window.claude={use:async n=>n==='room'?room:null};
addEventListener('pagehide',ade);addEventListener('pageshow',e=>{if(e.persisted){zu=still=false;ws=null;auf()}});
addEventListener('online',()=>{if(!ws){warte=0;auf()}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!ws&&K.grund!=='anderswo')auf()});
})();
