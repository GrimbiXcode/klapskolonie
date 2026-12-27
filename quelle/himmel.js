// ═════════ Skilltree als Sternenhimmel: ein Sternbild pro Gebiet, jede Fähigkeit ein Stern ═════════
// SBI[Gebiet]=[Farbton, Zeichnung (100 × 100), Sterne in der Reihenfolge der Fähigkeiten].
// Fehlt ein Gebiet hier oder hat es mehr Fähigkeiten als Sterne, verteilt hiPl die Sterne selbst entlang der Linie.
const SBI={
 Eis:[205,'M50 8C36 8 33 20 35 30C24 44 22 62 28 78C34 92 66 92 72 78C78 62 76 44 65 30C67 20 64 8 50 8ZM44 23L50 29L56 23M50 36C36 42 34 66 40 82M50 36C64 42 66 66 60 82M31 40C20 50 14 62 16 72C24 66 28 58 28 52M69 40C80 50 86 62 84 72C76 66 72 58 72 52M36 88L30 95H46M64 88L70 95H54',[[36,91],[28,49],[50,8],[73,50]]],
 Reisen:[210,'M50 4C44 10 43 20 43 34L6 58V66L43 56V78L32 87V92L50 88L68 92V87L57 78V56L94 66V58L57 34C57 20 56 10 50 4ZM46 18H54M22 48V56M78 48V56',[[50,88],[43,56],[10,62],[50,12],[90,62]]],
 Wasser:[195,'M6 56C14 36 40 28 62 36C74 40 82 48 86 56L97 44C99 56 96 64 88 66C80 80 56 86 36 82C18 80 8 70 6 56ZM46 32C48 20 56 14 62 14C58 22 60 30 64 36M20 54C24 50 30 50 32 54C28 57 23 57 20 54ZM10 66C26 72 44 70 56 76M40 82C40 90 46 95 54 95C52 88 54 84 56 80M26 32C26 22 20 16 14 18M26 32C28 20 36 14 40 18',[[7,57],[27,80],[47,30],[75,41],[96,46]]],
 Familie:[340,'M50 10C30 10 20 40 20 60C20 80 34 92 50 92C66 92 80 80 80 60C80 40 70 10 50 10ZM21 54L32 46L40 58L50 44L60 58L68 46L79 54M8 78C20 100 80 100 92 78M6 84C30 98 70 98 94 84M12 86L26 80M88 86L74 80M42 30V33M58 30V33M46 37L50 41L54 37',[[13,85],[21,56],[32,24],[50,10],[69,26],[79,56]]],
 Forschung:[165,'M20 44L70 14L80 30L30 60ZM20 44L10 52L16 62L30 60M70 14L76 8L88 28L80 30M48 48L26 92M52 46V94M56 44L80 92M92 6V14M88 10H96M40 32L49 48',[[26,92],[50,48],[13,56],[45,29],[81,19]]],
 Tiefe:[180,'M60 12C46 6 36 14 38 26L22 32L24 38L40 38C30 48 34 60 44 66C52 72 52 82 44 84C36 86 32 78 38 74M60 12C74 20 72 38 66 46C76 58 70 72 62 78C58 92 38 98 28 88C22 78 30 68 38 68M54 10L58 2L64 12L72 10L70 20L80 24L70 32M50 21V24M70 50C82 50 84 62 72 64',[[34,91],[60,80],[72,58],[40,53],[19,32],[61,11]]],
 Berg:[220,'M2 88L30 40L42 56L62 14L98 88ZM50 38L57 44L62 36L68 46L75 40M22 54L30 60L37 50M62 14V2L74 7L62 11M62 36C56 46 76 50 66 60C54 70 84 74 70 88',[[4,86],[15,63],[28,40],[42,56],[52,35],[62,11],[78,47],[94,82]]],
 Strand:[35,'M44 94C48 72 50 56 56 38M52 94C56 74 57 56 60 40M58 38C44 22 26 22 14 34C30 30 44 34 58 38M58 38C50 16 36 8 22 10C40 16 50 26 58 38M58 38C66 16 82 10 94 18C78 20 66 28 58 38M58 38C76 28 92 36 96 50C84 40 70 38 58 38M54 43a4 4 0 1 0 8 0a4 4 0 1 0-8 0M6 94C30 86 70 86 94 94',[[14,91],[46,87],[53,62],[58,39],[15,33],[24,10],[92,18],[95,49]]],
 Stadt:[20,'M8 92V54L24 40L40 54V92M40 92V22L54 6L68 22V92M68 92V46H92V92M4 92H96M18 64H30V76H18ZM50 30H58V40H50ZM50 50H58V60H50ZM76 56H84V64H76ZM76 72H84V80H76ZM48 92V76H60V92',[[8,90],[9,55],[25,39],[54,6],[69,45],[92,46]]],
 Rucksack:[110,'M22 40C22 22 34 16 50 16C66 16 78 22 78 40V84C78 92 72 94 66 94H34C28 94 22 92 22 84ZM40 16C40 4 60 4 60 16M22 46C36 56 64 56 78 46M50 52V62M46 58H54M32 68H68V86H32ZM22 56C12 56 10 62 12 80H22M78 56C88 56 90 62 88 80H78',[[34,93],[12,68],[23,34],[50,7],[78,36],[60,87],[92,66]]],
 Alp:[85,'M34 30C26 24 22 14 26 6C34 8 40 16 42 26M66 30C74 24 78 14 74 6C66 8 60 16 58 26M34 30C40 24 60 24 66 30L64 56C70 62 72 76 64 84C56 92 44 92 36 84C28 76 30 62 36 56ZM34 34C22 30 12 36 8 46C20 50 30 46 35 40M66 34C78 30 88 36 92 46C80 50 70 46 65 40M36 62C44 58 56 58 64 62M43 72V75M57 72V75M42 42V45M58 42V45',[[50,90],[33,66],[9,46],[26,7],[74,7]]],
 Amt:[0,'M14 78C16 48 30 20 56 14C74 12 86 26 88 46M78 78C76 60 72 44 62 36C74 34 82 40 83 48M10 78C5 78 5 92 12 92H80C87 92 87 78 80 78ZM78 54a8 8 0 1 0 16 0a8 8 0 1 0-16 0',[[9,85],[16,62],[32,31],[59,14],[86,54]]],
 'Klaps City':[315,'M42 52C26 50 14 60 10 72C28 78 52 80 64 68C70 60 64 54 56 52C66 44 76 36 74 22C72 10 56 8 52 18C50 24 54 28 58 26M52 18L44 22L46 32L54 26M42 76V96H36M50 75L58 84L50 96H44M20 68C32 70 44 68 52 60',[[41,95],[43,76],[11,71],[62,49],[72,17]]],
 Helden:[265,'M50 6L86 18V46C86 70 70 86 50 96C30 86 14 70 14 46V18ZM50 16L78 25V46C78 65 66 78 50 86C34 78 22 65 22 46V25ZM50 30L55 42L68 43L58 52L61 65L50 58L39 65L42 52L32 43L45 42Z',[[50,95],[25,77],[14,49],[14,18],[50,6],[86,18],[86,49]]],
 Grube:[45,'M20 94L62 36M27 98L68 41M20 94L27 98M30 26C46 14 72 20 90 48C78 38 68 34 62 36L54 30C46 26 38 24 30 26ZM10 44H26V64H10ZM14 44V38H22V44M18 50V58M56 96L64 80L78 78L92 96ZM64 80L72 96L78 78',[[23,95],[43,66],[64,38],[31,25],[90,48],[78,84]]],
 Tokoro:[350,'M8 22C30 28 70 28 92 22L88 32C68 36 32 36 12 32ZM16 44H84V52H16ZM26 33L22 94H32L34 35M74 33L78 94H68L66 35M46 35H54V44H46Z',[[27,92],[27,34],[50,28],[73,34],[73,92]]],
 Drunten:[25,'M50 92C46 82 38 78 28 80C16 82 8 70 10 58C12 44 22 34 34 30C40 20 46 22 48 32C54 34 58 32 60 22C64 34 70 42 80 48C92 56 92 72 82 80C72 88 58 82 50 92ZM46 8V18M40 13L46 8L52 13',[[50,91],[12,62],[34,31],[60,23],[86,62],[72,84],[24,80]]]};
const HIF=[230,'M50 44C40 20 20 14 4 18C8 44 26 58 50 58C74 58 92 44 96 18C80 14 60 20 50 44M50 58V84M38 92L50 84L62 92M18 24C24 36 34 46 46 50M82 24C76 36 66 46 54 50',[[50,51]]];
const hiPl=(L,n)=>{if(n<=L.length)return L.slice(0,n);const l=[0];for(let i=1;i<L.length;i++)l[i]=l[i-1]+hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);return Array.from({length:n},(_,j)=>{const s=l.at(-1)*j/(n-1);let i=1;while(i<L.length-1&&l[i]<s)i++;const k=(s-l[i-1])/(l[i]-l[i-1]);return[lerp(L[i-1][0],L[i][0],k),lerp(L[i-1][1],L[i][1],k)]})};
let sel='bau';const canL=k=>S.pts>0&&kennt(k)&&rk(k)<SK[k].m&&(k==='flug'?allMax():!SK[k].r||rk(SK[k].r)>0);
// Eine Seite pro Gebiet, zuletzt das Fliegen
const HI_S=[...BR.map((n,i)=>({n,l:Object.keys(SK).filter(k=>SK[k].b===i&&k!=='flug')})),{n:'Fliegen',l:['flug']}].filter(s=>s.l.length).map((s,i)=>{
 const o=SK[s.l[0]].o,F=s.l[0]==='flug'?HIF:SBI[s.n]||[i*47%360,null,[[14,84],[36,60],[22,34],[52,16],[76,32],[86,62]]],p=hiPl(F[2],s.l.length);
 s.h=F[0];s.d=F[1]||ORTZ[o]||SK[s.l[0]].g;s.e=F[1]?1:100/24;s.p=Object.fromEntries(s.l.map((k,j)=>[k,p[j]]));
 // kleine Sterne auf der Zeichnung
 const g=document.createElementNS('http://www.w3.org/2000/svg','path');g.setAttribute('d',s.d);const L=g.getTotalLength(),r=rng(i*97+5);s.k=Array.from({length:30},(_,j)=>{const q=g.getPointAtLength(L*(j+r()*.8)/30);return[q.x*s.e,q.y*s.e,.5+r(),r()*TAU]});return s});
const HIAZ=HI_S.length,hiSeite=k=>HI_S.findIndex(s=>s.p[k]),hiKl=n=>n.replaceAll('\u00ad',''),hiRund=i=>(i%HIAZ+HIAZ)%HIAZ,hiBek=s=>s.l.some(kennt);
$('tree').innerHTML=HI_S.map(s=>`<section>${s.l.map(k=>`<button class="nd" data-k="${k}"><svg viewBox="0 0 24 24" aria-hidden="true"><path/></svg><span lang="de"></span></button>`).join('')}</section>`).join('');
$('hip').innerHTML=HI_S.map((s,i)=>`<button data-i="${i}"></button>`).join('');
const HIM={u:0,z:0,W:0,H:0,G:0,D:0,x:$('hic').getContext('2d'),fig:[],fu:[],neu:{},t:0,auf:0,zg:null};
const hiSek=[...$('tree').children],hiPkt=[...$('hip').children];
function drawSkills(){setT('atz',atOffen()?String(atFrei()):'');
 const i=hiSeite(sel),s=HI_S[i],kn=kennt(sel),r=rk(sel),q=SK[sel];
 setT('spt',S.pts+(S.pts===1?' Punkt':' Punkte'));setT('hin',hiBek(s)?s.n:'Unbekanntes Sternbild');
 document.querySelectorAll('.nd').forEach(b=>{const k=b.dataset.k,s=SK[k],kn=kennt(k),lk=!kn||(k==='flug'?!allMax():s.r&&!rk(s.r));b.className='nd'+(rk(k)?' has':'')+(canL(k)?' can':'')+(lk&&!rk(k)?' lock':'')+(kn?'':' fremd');b.querySelector('path').setAttribute('d',kn?s.g:ORTZ[s.o]);b.lastElementChild.textContent=kn?s.n:'';b.setAttribute('aria-label',kn?hiKl(s.n)+(k==='flug'?'':', Stufe '+rk(k)+' von '+s.m):'Unbekannte Fähigkeit');b.setAttribute('aria-pressed',k===sel)});
 hiPkt.forEach((b,j)=>{const s=HI_S[j];b.className=s.l.some(canL)?'can':'';b.setAttribute('aria-current',i===j);b.setAttribute('aria-label',hiBek(s)?s.n:'Unbekanntes Sternbild')});
 setT('dn',kn?hiKl(q.n):'?');
 const fl=sel==='flug',max_=!fl&&r>=q.m,T_=SKT[sel]||[''],zu=kn&&!max_&&(fl?!allMax():q.r&&!rk(q.r));
 setT('dr',!kn?'':fl?'Stufe '+r:max_?'Ganz gelernt':'Stufe '+r+' von '+q.m);
 setT('ds_',kn?T_[0]:'Noch nicht entdeckt');
 setT('dz',zu?fl?'Erst alle anderen Fähigkeiten ganz lernen':'Zuerst: '+(kennt(q.r)?hiKl(SK[q.r].n):'?'):'');
 // Was man hat und was der nächste Punkt bringt. Beim Fliegen gilt der letzte Text für alle weiteren Stufen
 const st=n=>T_[min(n,T_.length-1)]||'';setT('dj',kn&&r&&!fl?'Jetzt: '+st(r):'');setT('dw',kn&&!max_?'Stufe '+(r+1)+': '+st(r+1):'');
 $('learn').disabled=!canL(sel)}
const hiWahl=(k,fok)=>{sel=k;const i=hiSeite(k);HIM.z+=((i-hiRund(HIM.z)+HIAZ*1.5)%HIAZ)-HIAZ/2;drawSkills();hiLage();if(fok)document.querySelector(`.nd[data-k="${k}"]`).focus({preventScroll:true})};
// Blättern: auf der neuen Seite den ersten lernbaren Stern wählen, sonst den letzten gelernten
const hiBeste=s=>s.l.find(canL)||s.l.filter(k=>rk(k)).at(-1)||s.l[0];
const hiGeh=d=>{const j=hiRund(round(HIM.z)+d);HIM.z=round(HIM.z)+d;sel=hiBeste(HI_S[j]);drawSkills();hiLage();if(gerA==='pad')document.querySelector(`.nd[data-k="${sel}"]`).focus({preventScroll:true})};
function openSkills(){open_('skills');if(!canL(sel)){const k=Object.keys(SK).find(canL);if(k)sel=k}HIM.z=HIM.u=hiSeite(sel);HIM.auf=now;HIM.fu.length=0;hiMass();drawSkills();hiLage();$('skills').animate?.([{opacity:0},{opacity:1}],calm?0:260)}
$('learn').onclick=()=>{if(!canL(sel))return;const erst=!rk(sel);S.sk[sel]=rk(sel)+1;S.pts--;SFX.up();if(erst)HIM.neu[sel]=HIM.t;const s=HI_S[hiSeite(sel)],[x,y]=s.p[sel];if(!calm)for(let i=0;i<46;i++){const a=Math.random()*TAU,v=5+Math.random()*30;HIM.fu.push({s,x,y,vx:cos(a)*v,vy:sin(a)*v,t:0,l:.5+Math.random()*.9})}drawSkills();save()};
// ───────── Bedienung: ziehen, tippen, Rad, Pfeile ─────────
$('hil').onclick=()=>hiGeh(-1);$('hir').onclick=()=>hiGeh(1);
$('hip').onclick=e=>{const b=e.target.closest('button');if(b)hiWahl(hiBeste(HI_S[+b.dataset.i]))};
$('tree').addEventListener('click',e=>{const b=e.target.closest('.nd');if(!b)return;const k=b.dataset.k;if(k===sel&&canL(k))$('learn').focus({preventScroll:true});else if(k!==sel)hiWahl(k)});
$('tree').addEventListener('focusin',e=>{const b=e.target.closest('.nd');if(b&&b.dataset.k!==sel&&b.matches(':focus-visible'))hiWahl(b.dataset.k)});
{const d=$('skills');let gez=0;
 d.addEventListener('pointerdown',e=>{gez=0;if(!HIM.zg&&e.button===0)HIM.zg={id:e.pointerId,x:e.clientX,u:HIM.u,n:round(HIM.z),v:0,lx:e.clientX,lt:e.timeStamp}});
 addEventListener('pointermove',e=>{const z=HIM.zg;if(!z||z.id!==e.pointerId)return;const x=e.clientX-z.x;if(!gez&&abs(x)<9)return;gez=1;d.classList.add('zieht');const dt=max(1,e.timeStamp-z.lt);z.v=lerp(z.v,(e.clientX-z.lx)/dt,.5);z.lx=e.clientX;z.lt=e.timeStamp;HIM.u=HIM.z=z.u-x/HIM.D});
 const los=e=>{const z=HIM.zg;if(!z||z.id!==e.pointerId)return;HIM.zg=null;d.classList.remove('zieht');if(!gez)return;const v=e.timeStamp-z.lt>90?0:z.v,n=clamp(round(HIM.u-clamp(v*170/HIM.D,-.6,.6)+clamp((HIM.u-z.n)*2.5,-.3,.3)),z.n-1,z.n+1);HIM.z=n;if(hiSeite(sel)!==hiRund(n))sel=hiBeste(HI_S[hiRund(n)]);drawSkills();hiLage()};
 addEventListener('pointerup',los);addEventListener('pointercancel',los);
 d.addEventListener('click',e=>{if(gez){e.stopPropagation();e.preventDefault();gez=0;return}if(!e.target.closest('button,#det')){if(e.clientX<HIM.W*.2)hiGeh(-1);else if(e.clientX>HIM.W*.8)hiGeh(1)}},true);
 let rt=0;d.addEventListener('wheel',e=>{e.preventDefault();const v=abs(e.deltaX)>abs(e.deltaY)?e.deltaX:e.deltaY,t=performance.now();if(abs(v)>8&&t-rt>260){rt=t;hiGeh(v>0?1:-1)}},{passive:false});
 addEventListener('keydown',e=>{if(d.hidden||e.metaKey||e.ctrlKey)return;const c=e.code,x=c==='ArrowRight'||c==='KeyD'?1:c==='ArrowLeft'||c==='KeyA'?-1:0,y=c==='ArrowUp'||c==='KeyW'?1:c==='ArrowDown'||c==='KeyS'?-1:0;if(x)hiGeh(x);else if(y){const l=HI_S[hiSeite(sel)].l,k=l[l.indexOf(sel)+y];if(k)hiWahl(k,1)}else if(c==='KeyK'&&!e.repeat&&now>HIM.auf)dlgZu();else return;e.preventDefault()})}
addEventListener('resize',()=>{if(!$('skills').hidden){hiMass();hiLage()}});
// ───────── Zeichnen ─────────
const hiLw=(w,h)=>{const c=document.createElement('canvas');c.width=max(1,round(w));c.height=max(1,round(h));return[c,c.getContext('2d')]};
function hiMass(){const c=$('hic'),W=innerWidth,H=innerHeight,q=min(devicePixelRatio||1,touch?1.5:2),fl=H<=480,sm=W<600,o=fl?44:62,u=fl?112:sm?238:206;HIM.W=W;HIM.H=H;HIM.q=q;c.width=round(W*q);c.height=round(H*q);
 const fr=H-o-u-(fl?46:sm?84:70);HIM.G=min(W*(sm?.8:.62),fr,680);HIM.V=clamp(fr/HIM.G,1,sm?1.45:1);HIM.cy=o+(H-o-u)/2-(fl?0:8);HIM.D=max(HIM.G*1.35,min(W*.62,HIM.G*1.8),W<600?W*.98:0);const s=clamp(HIM.G*.105,fl||H<700?40:44,54);$('skills').style.setProperty('--s',s+'px');HIM.s=s;$('skills').classList.toggle('eng',fl);$('skills').classList.toggle('schmal',sm);
 HI_S.forEach((p,i)=>{for(const b of hiSek[i].children){const[x,y]=p.p[b.dataset.k];b.style.left=(x-50)/100*HIM.G+'px';b.style.top=(y-50)/100*HIM.G*HIM.V+'px'}});HIM.fig=[];
 // Himmel mit Abendrot, Sternen und Eisbergen am Horizont
 const[b,x]=hiLw(W*q,H*q);x.scale(q,q);const g=x.createLinearGradient(0,0,0,H);[[0,'#060718'],[.42,'#12123a'],[.72,'#33255f'],[.9,'#7d3f70'],[1,'#c86a66']].forEach(a=>g.addColorStop(...a));x.fillStyle=g;x.fillRect(0,0,W,H);HIM.bg=b;
 HIM.st=[[.12,260,1],[.3,120,1.5]].map(([f,n,m],i)=>{const[c,y]=hiLw(W*q,H*q),r=rng(i*31+9);y.scale(q,q);for(let j=0;j<n*clamp(W*H/5e5,.6,2);j++){const v=r();y.globalAlpha=(.25+r()*.75)*(1-v**3);y.fillStyle=['#fff','#bcd0ff','#ffe2c4'][r()*3|0];y.beginPath();y.arc(r()*W,v*H,(.35+r()*.75)*m,0,TAU);y.fill()}return[f,c]});
 const[e,y]=hiLw(W*q,H*.2*q),r=rng(77),h=H*.2;y.scale(q,q);for(const[f,a]of[['#4a2c62',.95],['#1b1740',.55]]){y.fillStyle=f;y.beginPath();y.moveTo(0,h);const n=max(5,Math.ceil(W/130));for(let i=0;i<=n*2;i++)y.lineTo(i/(n*2)*W,h-h*a*(i===0||i===n*2?.3:i%2?.35+r()*.6:.12+r()*.25));y.lineTo(W,h);y.fill()}HIM.eis=e;
 const[p,z]=hiLw(128,128),k=z.createRadialGradient(64,64,0,64,64,64);k.addColorStop(0,'rgba(255,255,255,1)');k.addColorStop(.18,'rgba(200,220,255,.55)');k.addColorStop(.5,'rgba(150,180,255,.13)');k.addColorStop(1,'rgba(120,150,255,0)');z.fillStyle=k;z.fillRect(0,0,128,128);HIM.gl=p;
 const[o_,v]=hiLw(128,128);v.drawImage(p,0,0);v.globalCompositeOperation='source-in';v.fillStyle='#ffb052';v.fillRect(0,0,128,128);HIM.or=o_;
 const[n_,w]=hiLw(1,64),l=w.createLinearGradient(0,0,0,64);l.addColorStop(0,'rgba(90,240,190,0)');l.addColorStop(.72,'rgba(90,240,190,.5)');l.addColorStop(.9,'rgba(150,200,255,.34)');l.addColorStop(1,'rgba(150,120,255,0)');w.fillStyle=l;w.fillRect(0,0,1,64);HIM.nl=n_}
// Zeichnung samt Nebel einer Seite, einmal gemalt
function hiFig(i){if(HIM.fig[i])return HIM.fig[i];const s=HI_S[i],G=HIM.G,V=HIM.V,R=G*1.5,[c,x]=hiLw(R*HIM.q,R*V*HIM.q);x.scale(HIM.q,HIM.q);x.save();x.scale(1,V);const g=x.createRadialGradient(R/2,R/2,0,R/2,R/2,R/2);g.addColorStop(0,`hsla(${s.h},75%,62%,.30)`);g.addColorStop(.55,`hsla(${s.h+25},70%,50%,.12)`);g.addColorStop(1,`hsla(${s.h},70%,50%,0)`);x.fillStyle=g;x.fillRect(0,0,R,R);x.restore();
 const e=G/100*s.e,p=new Path2D();p.addPath(new Path2D(s.d),new DOMMatrix([e,0,0,e*V,(R-G)/2,(R-G)/2*V]));x.lineCap=x.lineJoin='round';if(s.e===1){x.fillStyle=`hsla(${s.h},80%,75%,.07)`;x.fill(p,'evenodd')}for(const[w,a,l]of[[14,.05,70],[7,.09,72],[3,.16,78],[1.3,.62,86]]){x.lineWidth=w;x.strokeStyle=`hsla(${s.h},85%,${l}%,${a})`;x.stroke(p)}return HIM.fig[i]=c}
const hiDn=i=>{let d=((i-HIM.u)%HIAZ+HIAZ)%HIAZ;return d>HIAZ/2?d-HIAZ:d},hiSk=d=>1-.2*min(1,abs(d));
function hiLage(){const j=hiRund(round(HIM.z));hiSek.forEach((e,i)=>{const d=hiDn(i),w=abs(d)*HIM.D<HIM.W/2+HIM.G*.7;e.hidden=!w;e.inert=i!==j;if(w){e.style.transform=`translate(${HIM.W/2+d*HIM.D}px,${HIM.cy}px) scale(${hiSk(d)})`;e.style.opacity=clamp(1.15-abs(d)*.75,.2,1)}})}
// Zeichnet statt der Spielwelt, solange der Himmel offen ist
function himTick(dt){if($('skills').hidden||!HIM.W)return false;HIM.t+=dt;const t=calm?0:HIM.t,{x,W,H,G,q,cy}=HIM;
 if(HIM.u!==HIM.z&&!HIM.zg){HIM.u=calm?HIM.z:lerp(HIM.u,HIM.z,1-exp(-dt*7));if(abs(HIM.u-HIM.z)<.0008)HIM.u=HIM.z}hiLage();
 x.setTransform(q,0,0,q,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.drawImage(HIM.bg,0,0,W,H);
 const kach=(c,f,y,h)=>{const o=((HIM.u*HIM.D*f)%W+W)%W;x.drawImage(c,-o,y,W,h);x.drawImage(c,W-o,y,W,h)};
 for(const[f,c]of HIM.st)kach(c,f,0,H);
 x.globalCompositeOperation='lighter';for(let b=0;b<2;b++){const n=W<600?64:110,o=HIM.u*.5;for(let i=0;i<n;i++){const a=i/n*7+o+b*2.6,yy=H*(.1+b*.09)+sin(a+t*.11)*H*.055+sin(a*2.3-t*.17)*H*.025,hh=H*(.30+.08*sin(a*1.7+t*.2));x.globalAlpha=(.16+.13*sin(a*3.1+t*.35))*(b?.7:1);const l=round(i*W*q/n)/q;x.drawImage(HIM.nl,l,yy,round((i+1)*W*q/n)/q-l,hh)}}
 x.globalCompositeOperation='source-over';x.globalAlpha=1;kach(HIM.eis,.55,H*.8,H*.2);
 HI_S.forEach((s,i)=>{const d=hiDn(i);if(hiSek[i].hidden)return;const k=hiSk(d),e=G/100*k,X=W/2+d*HIM.D,al=clamp(1.15-abs(d)*.75,.2,1),P_=([a,b])=>[X+(a-50)*e,cy+(b-50)*e*HIM.V],bek=hiBek(s),ant=s.l.reduce((a,k)=>a+min(1,rk(k)/min(SK[k].m,99)),0)/s.l.length;
  if(bek){const f=hiFig(i),R=G*1.5*k;x.globalAlpha=al*(.42+.58*ant);x.drawImage(f,X-R/2,cy-R*HIM.V/2,R,R*HIM.V);x.fillStyle='#fff';for(const[a,b,r,w]of s.k){x.globalAlpha=al*(.35+.3*sin(t*1.6+w));const[u,v]=P_([a,b]);x.beginPath();x.arc(u,v,r*k,0,TAU);x.fill()}}
  x.lineCap='round';for(const k of s.l){const v=SK[k].r;if(!s.p[v])continue;const a=P_(s.p[v]),b=P_(s.p[k]),h=rk(k)>0,z=rk(v)>0&&kennt(k);x.globalAlpha=al*(z?.55:.28);x.strokeStyle=z&&!h?'#ffcf8f':'#aab4ee';x.lineWidth=1.2;x.setLineDash(kennt(k)?[]:[3,6]);x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke();x.setLineDash([]);
   if(h){const w=calm||!HIM.neu[k]?1:clamp((HIM.t-HIM.neu[k])/.55,0,1),c=[lerp(a[0],b[0],w),lerp(a[1],b[1],w)];for(const[l,o]of[[9,.12],[4.5,.28],[1.8,.95]]){x.globalAlpha=al*o;x.strokeStyle='#dbe8ff';x.lineWidth=l;x.beginPath();x.moveTo(...a);x.lineTo(...c);x.stroke()}}}
  x.globalCompositeOperation='lighter';for(const k_ of s.l){const[a,b]=P_(s.p[k_]),r=rk(k_),m=min(SK[k_].m,9),can=canL(k_),s_=HIM.s*k;
   if(r){const l=min(1,r/m),R=s_*(1.5+l*.9+.08*sin(t*2.1+a));x.globalAlpha=al*(.55+.4*l);x.drawImage(HIM.gl,a-R,b-R,R*2,R*2);x.globalAlpha=al*(.35+.45*l);const F=R*1.25;x.drawImage(HIM.gl,a-F,b-1.6,F*2,3.2);x.drawImage(HIM.gl,a-1.6,b-F,3.2,F*2)}
   if(can){const R=s_*(1.25+.22*sin(t*3));x.globalAlpha=al*.7;x.drawImage(HIM.or,a-R,b-R,R*2,R*2)}
  }x.globalCompositeOperation='source-over';
  // Ring: gelernte Stufen
  for(const k_ of s.l){if(!kennt(k_))continue;const[a,b]=P_(s.p[k_]),m=SK[k_].m,r=rk(k_),R=HIM.s*k/2+4;if(k_==='flug'){x.lineWidth=3;x.globalAlpha=al*.35;x.strokeStyle='#cfd6ff';x.beginPath();x.arc(a,b,R,0,TAU);x.stroke();x.globalAlpha=al;x.strokeStyle='#ffb052';x.beginPath();x.arc(a,b,R,-PI/2,-PI/2+TAU*flyP());if(flyP()>0)x.stroke();continue}
   if(m>1)for(let j=0;j<m;j++){const w=TAU/m,l=.16;x.lineWidth=3;x.globalAlpha=al*(j<r?1:.3);x.strokeStyle=j<r?'#ffb052':'#cfd6ff';x.beginPath();x.arc(a,b,R,-PI/2+j*w+l,-PI/2+(j+1)*w-l);x.stroke()}}
 });
 x.globalCompositeOperation='lighter';HIM.fu=HIM.fu.filter(f=>(f.t+=dt)<f.l);for(const f of HIM.fu){const d=hiDn(HI_S.indexOf(f.s)),e=G/100,w=1-exp(-f.t*3),a=1-f.t/f.l,X=W/2+d*HIM.D+(f.x-50+f.vx*w*.6)*e,Y=cy+((f.y-50)*HIM.V+f.vy*w*.6)*e,R=9*a+2;x.globalAlpha=a;x.drawImage(HIM.or,X-R,Y-R,R*2,R*2)}
 x.globalCompositeOperation='source-over';x.globalAlpha=1;return true}
