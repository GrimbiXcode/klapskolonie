// ───────── Anzeigen als Gegenstände: Blechschild (Chaos), reissendes Band (Befreien), Fisch (Orka-Freundschaft) ─────────
const ruhig_=matchMedia('(prefers-reduced-motion:reduce)'),ruettel=(e,bilder,ms)=>{if(!ruhig_.matches)e.animate?.(bilder,{duration:ms,easing:'ease-out'})};
let csN=-1,csV=0;
function chaosSchild(n,voll){
  const e=$('xb');if(voll!==csV){csV=voll;csN=-1;$('xst').innerHTML='<i></i>'.repeat(voll)}
  if(n===csN)return;const mehr=n>csN&&csN>=0;csN=n;
  $('xz').textContent=min(n,voll)+' von '+voll;[...$('xst').children].forEach((s,i)=>s.className=i<n?'k':'');e.classList.toggle('voll',n>=voll);
  // Je mehr Chaos, desto schiefer hängen Schild und Buchstaben
  const k=min(1,n/voll);e.style.setProperty('--sw',(k<1?-4*k:9)+'deg');[...$('xw').children].forEach((b,i)=>b.style.transform=`translateY(${[0,4,-1,6,1][i]*k}px) rotate(${[-9,8,-6,17,-12][i]*k}deg)`);
  if(mehr)ruettel(e,[{rotate:'0deg'},{rotate:'7deg'},{rotate:'-5deg'},{rotate:'3deg'},{rotate:'0deg'}],650)}

// Modus: Material, Wort, nötige Zappler, Zähler
const BDA={7:['gift','STRAMPELN!',()=>needW()],12:['tau','LOSREISSEN!',()=>needW()],15:['stein','SPRENGEN!',()=>needS()],17:['muschel','AUFSTEMMEN!',()=>needS()],23:['teller','SCHRUBBEN!',()=>16-rk('entf')*2],31:['sand','ZAPPELN!',()=>15-rk('entf')*2]};
const BDW={gift:['fest verpackt','ein Riss!','halb offen','gleich!'],tau:['fest verknotet','es knarzt','halb los','gleich!'],stein:['steinhart','ein Sprung!','halb Pinguin','gleich!'],muschel:['zu','ein Spalt!','halb offen','gleich!'],teller:['eingebrannt','es schäumt','halb sauber','gleich!'],sand:['eingebuddelt','es rieselt','halb draussen','gleich!']};
let bdM=0,bdF=0;
function befreien(){
  const d=BDA[P.mode],e=$('frei'),an=!!d&&!(P.mode===7&&P.car);if(e.hidden===an)e.hidden=!an;if(!an){bdM=0;return}
  const f=P.mode===31?P.fr3||0:P.fr||0,k=clamp(f/d[2](),0,1);
  if(bdM!==P.mode){bdM=P.mode;bdF=f;$('bdw').textContent=d[1];e.className=d[0];$('bdr').setAttribute('fill',`url(#bd-${d[0]})`)}
  else if(f>bdF+.5)ruettel(e,[{transform:'none'},{transform:'translateX(-7px) rotate(-2.500deg) scale(1.05)'},{transform:'translateX(6px) rotate(2deg)'},{transform:'none'}],220);
  bdF=f;const x=4+k*306;
  $('bdr').setAttribute('d',`M${x} 11l7 7-11 6 10 7-12 6 9 6-3 4H316V11z`);$('bdo').setAttribute('transform',`rotate(${k*17} 292 40)`);
  setT('bdt',BDW[d[0]][min(3,floor(k*4))])}

function orkaFisch(){const l=P.fr0-now,e=$('xf'),an=l>0&&!race;if(e.hidden===an)e.hidden=!an;if(!an)return;
  // Der Orka frisst vom Schwanz her. Übrig bleiben Gräten
  const k=clamp(l/oDur(),0,1);$('xfk').setAttribute('width',104*k);$('xf').classList.toggle('bald',l<10);setT('xft','Orka satt: noch '+ceil(l)+' s')}
