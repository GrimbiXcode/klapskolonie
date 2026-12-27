// ═════════ Die Leute von Drunten: ein Motor für alle Dateien. Wer Leute hat, trägt sie in QROH, QTR und QSA ein ═════════
// QTR: Trachten, je ()=>[Jacke, Beine, Akzent, Haut 0–5, Haar 0–5, Zubehör[], {lang,schuh,jo}, Handschuhe?]. qTracht(f) gibt die Nummer zurück
// QROH: {v, k, x, z, y, yaw, w}: v Tracht, k Satzgruppe, w Haltung wie bei menge (sit, uh, up, wink, zeig, buch, tuck, hark, lie, ess, lach …)
//   dazu name (dann mit E ansprechbar), sc Grösse, sitzt:1 (dreht sich nicht um), kopf:1 (steht an der Decke), p:[[x,z],…] und sp für einen Weg hin und her, kr:[x,z,r] für Kinder im Kreis
// QSA[k]=[[einfach so …],[nach einem Klaps …]]. QREDE[k]=o=>true: eigenes Gespräch, sonst Satz aus QSA. qWart: Liste von ()=>k, wer ein Kapitel hat und winkt
const QTR=[],QROH=[],QLEUT=[],QREDE={},qWart=[];let QLM=null;
const qTracht=f=>QTR.push(f)-1;
// Helme trägt hier fast jeder
const qHelm=c=>[[new T.SphereGeometry(.275,18,10,0,TAU,0,PI*.5),c,M4(0,1.840,-.02)],[cyl(.33,.33,.025,20),c,M4(0,1.850,.02)],[RBX(.05,.03,.5),'#fff',M4(0,2.100,-.02)]],
 qHutK=c=>[[LOFT([[0,.95,.95,0],[.03,.9,.9,0],[.05,.5,.5,0],[.24,.42,.42,0],[.28,.24,.24,0]],20).rotateX(-PI/2),p=>p.y>.05&&p.y<.11?'#4a3226':c,M4(0,1.920,-.02)]],
 qSack=c=>[[RBX(.46,.56,.26),c,M4(0,1.200,-.36)],[RBX(.5,.12,.14),'#c9ccd6',M4(0,1.540,-.36)]];
const QT={ // Grundtrachten für alle
 dorf1:qTracht(()=>['#c9b27a','#6b5a3a','#d8642e',0,1,qHutK('#b98a4e'),{schuh:'#5a3a24'}]),dorf2:qTracht(()=>['#6f8fb8','#4a4a5a','#ffc22e',3,4,qHelm('#ffc22e'),{schuh:'#5a3a24'}]),
 dorf3:qTracht(()=>['#d8642e','#c9b27a','#fff6ea',4,3,qHelm('#d8322f'),{lang:1,schuh:'#6b4a30'}]),reis1:qTracht(()=>['#1fae9a','#c9b8a0','#ffb81c',1,2,[...qSack('#d8322f'),...qHutK('#e6cf94')]]),
 reis2:qTracht(()=>['#ff8a5a','#33406e','#1f8fd6',2,5,[...qSack('#2f5fa8'),...qHelm('#fff6ea')],{lang:1}]),amt:qTracht(()=>['#5d6f8c','#30364d','#ffc22e',0,1,[...qHelm('#c8d2da'),[RBX(.05,.36,.02),'#ffc22e',M4(0,1.200,.3)]]]),
 strand:qTracht(()=>['#1f8fd6','#ffb81c','#fff',3,3,[[cyl(.25,.26,.1,16),'#d8322f',M4(0,1.980,-.02)]],{schuh:'#e7c7a4'}]),kind:qTracht(()=>['#ffc22e','#2f5fa8','#d8322f',4,2,qHelm('#1fae9a'),{schuh:'#d8322f'}])};
const QSA={
 geh:[['Schöner Tag. Er hängt noch.','Haben Sie einen Helm? Nein? Mutig.','Mein Kaffee ist gestern gegangen. Nach oben.','Drunten ist es am schönsten. Man fällt immer weich. Fast.'],['Ich bin gefallen! In die richtige Richtung!','Dafür trage ich den Helm!','Nicht schon wieder seitwärts!']],
 reis:[['Ich wollte ans andere Ende der Welt. Es hat ein Gate.','Mein Reiseführer liegt verkehrt herum. Oder ich.','Mir steigt alles in den Kopf.'],['Fünf Sterne! Ich sehe sie alle!','Steht das im Reiseführer?']],
 kind:[['Nochmals!','Ich kann schon kopfüber!'],['Juhuu!','High Five!','Nochmals!']]};
const qSag=(o,t,d)=>sag_(o.kopf?o.mu:o,t,d);
function qlWeg(o,t){const L=o.L,p=2.500,T_=2*(L/o.sp+p),q=((t-(o.ab||0)*1.300)%T_+T_)%T_,h=T_/2,hin=q<h,u=min(L,(hin?q:q-h)*o.sp),st=u>=L,s=hin?u:L-u;let i=0;while(i<o.S.length-2&&o.S[i+1]<=s)i++;const a=o.p[i],b=o.p[i+1],f=clamp((s-o.S[i])/(o.S[i+1]-o.S[i]),0,1),w=atan2(b[0]-a[0],b[1]-a[1])+(hin?0:PI),l=o.l??1.150;
 o.sx=lerp(a[0],b[0],f)-cos(w)*l+(o.hx||0);o.sz=lerp(a[1],b[1],f)+sin(w)*l;o.sw=w;o.ss=st?0:o.sp}
const qlFrei=o=>now-o.fl>3.600&&!(o.weg>now);
/** Lokal umwerfen: dx/dz Richtung (Länge 1), d Weite. Alle stehen danach auf und gehen zurück an ihren Platz */
function qlFall(o,dx,dz,d=6){const x=o.x,z=o.z;o.fl=now;o.ox=o.oz=0;o.fx=x;o.fz=z;o.fy=o.y;o.gy=o.y;o.st=o.i%4;for(let q=d;q>.3;q-=.8){const X=x+dx*q,Z=z+dz*q;if(o.kopf){if(qUnter(X-QX,Z)&&!qObenZu(X-QX,Z,.4)){o.ox=dx*q;o.oz=dz*q;break}continue}const h=gl(X,Z,o.y+.4);if(h>.6&&!aIn(X,h+.9,Z,.35)){o.ox=dx*q;o.oz=dz*q;o.gy=h;break}}}
/** Umwerfen für alle Mitspieler. o aus QLEUT */
function qLeutWirf(o,dx,dz){const l=hypot(dx,dz)||1;qAct(o.k==='kind'?'qlh':'qlk',o.i,r2(dx/l),r2(dz/l))}
QEV.qlk=(by,my,i,dx,dz)=>{const o=QLEUT[num(i,0,999)|0];if(!o||!qlFrei(o))return;dx=num(dx,-1,1);dz=num(dz,-1,1);qlFall(o,dx,dz);sfxAt('slap',o.x,o.z,40);sfxAt('squawk',o.x,o.z,50);puff(o.x,o.y+(o.kopf?-1.300:1.300),o.z,12,3,3);setTimeout(()=>{if(QLM)qSag(o,pick((QSA[o.k]||QSA.geh)[1]))},2500);if(my){gain(5);inc('drleut');kette('Drunten')}};
QEV.qlh=(by,my,i)=>{const o=QLEUT[num(i,0,999)|0];if(!o||now-(o.hf||-9)<1.200)return;o.hf=now;sfxAt('klatsch',o.x,o.z,40);sfxAt('juhu',o.x,o.z,40);confetti(o.x,o.y+1.600,o.z,14);qSag(o,pick(QSA.kind[1]),1.900);if(my){gain(6);inc('drfive')}};
const qlNah=(R,f)=>{let b=null,m=R;for(const o of QLEUT){if(o.weg>now||abs(o.y-P.y)>1.900||f&&!f(o))continue;const dx=o.x-P.x,dz=o.z-P.z,d=hypot(dx,dz);if(d<m&&(d<1||(dx*sin(P.yaw)+dz*cos(P.yaw))/d>.15)){m=d;b=o}}return b};
const qlBlick=o=>{P.yaw=atan2(o.x-P.x,o.z-P.z);o.red=now+6};
function qlRede(o){qlBlick(o);SFX.murmel();if(QREDE[o.k]?.(o))return;if(o.name)rede(o.name,[pick((QSA[o.k]||QSA.geh)[0])]);else qSag(o,pick((QSA[o.k]||QSA.geh)[0]))}
QCTX.push(()=>{const o=qlNah(2.700,o=>o.name&&qlFrei(o));return o?{l:'Mit '+o.name+' reden',k:o.i,f:()=>qlRede(o)}:null});
const qlSpaet=()=>{const o=qlNah(1.500,o=>!o.name&&qlFrei(o));return o?{l:o.k==='kind'?'High Five':'Ansprechen',k:o.i,f:()=>o.k==='kind'?qAct('qlh',o.i):qlRede(o)}:null};
const qlKlaps=()=>{const o=qlNah(2.500,qlFrei);if(!o)return false;qLeutWirf(o,(o.x-P.x)*.6+sin(P.yaw)*.5,(o.z-P.z)*.6+cos(P.yaw)*.5);return true};
QTREF.push(n=>{for(const o of QLEUT)if(qlFrei(o)&&o.k!=='kind')n(o,(a,b)=>qLeutWirf(o,a,b))});
QBAU.push(function*(g){QLEUT.length=0;const V=[];for(let i=0;i<QTR.length;i++){const[C,B,K,h,H_,ex,o={},hs]=QTR[i](),q=HBAS(C,B,K,HAUT[h],HAAR[H_],o);yield i/QTR.length*.9;V.push({b:merge([...q.b,...q.f,...q.h,...ex]),a:hs?HBAS(C,hs,K,HAUT[h],HAAR[H_],o).arm:q.arm,l:q.leg,l1:q.l1,l2:q.l2,f:mGrob(C,B,HAUT[h],HAAR[H_])});yield i/QTR.length*.9}
 const Z=QTR.map((_,v)=>QROH.filter(o=>o.v===v).length);QLM=menge(g,V,max(4,...Z)+1);
 QROH.forEach((q,i)=>{const o={i,fl:-99,weg:0,ph:i*1.700%9,sp:0,sc:1,ox:0,oz:0,w:{},...q};if(o.p){o.S=[0];for(let j=1;j<o.p.length;j++)o.S.push(o.S[j-1]+hypot(o.p[j][0]-o.p[j-1][0],o.p[j][1]-o.p[j-1][1]));o.L=o.S[o.S.length-1];o.sx=o.p[0][0];o.sz=o.p[0][1]}else if(!o.kr){o.sx=o.x;o.sz=o.z;o.sw=o.yaw||0;o.ss=0;o.sy=o.kopf?QDE.y0-(o.y||0):o.y}
  o.x=QX+(o.sx||0);o.z=o.sz||0;o.y=o.sy??gl(o.x,o.z,20);if(o.kopf){o.sy??=QDE.y0;o.mu={get x(){return o.x},get y(){return o.y-3.600},get z(){return o.z}}}QLEUT.push(o)});QCTX.push(qlSpaet);QKLAPS.push(qlKlaps);yield 1});
QWEG_.push(()=>{QLM=null;QLEUT.length=0});
/** Schwebt gerade alles? Dann Höhe für Dinge und Leute: qSchweb(i) */
const qSchweb=i=>{const e=qEreig(1);return e?sst(0,4,e.t)*(1-sst(e.d-3,e.d,e.t))*(1.600+1.200*sin(now*.7+i*2.300)):0};
QTAKT.push(dt=>{if(!QLM)return;const t=ck(),W=new Set(qWart.map(f=>f()).filter(Boolean));QLM.neu();
 for(const o of QLEUT){
  if(o.p)qlWeg(o,t);else if(o.kr){const a=t*o.sp/o.kr[2]+(o.ph0||0),R=o.kr[2]+.7*sin(a*3+o.i);o.sx=o.kr[0]+cos(a)*R;o.sz=o.kr[1]+sin(a)*R;o.sw=atan2(-sin(a),cos(a));o.ss=o.sp}
  const w={...o.w},q=now-o.fl;let x=QX+o.sx,z=o.sz,yaw=o.sw,sp=o.ss,gy=0,m=null;const da=(x-cam.position.x)**2+(z-cam.position.z)**2<32400,sy=o.sy??(da?gl(x,z,qHoch(x,z)+.6):o.y);let y=sy;if(o.weg>now){o.x=x;o.z=z;o.y=y;continue}
  if(q<2.900){const k=min(1,q/1.350);x=o.fx+o.ox*k;z=o.fz+o.oz*k;y=lerp(o.fy,o.gy,k);yaw=o.yaw;w.sit=w.hark=w.zeig=w.buch=w.ess=w.tuck=w.wink=w.up=0;w.panik=k<1;sp=0;
   if(o.st===1){gy=sin(k*PI)*1.400;m=M4(0,0,0,0,sst(0,1,k)*TAU*6,.18*sin(q*16)*(1-k))}else if(o.st===2){gy=abs(sin(k*PI*3))*(1-k)*4;m=M4(0,.9,0,q*7*(1-k*.2)).multiply(M4(0,-.9,0))}else if(o.st===3){gy=sin(k*PI)*6;m=M4(0,.9,0,0,0,k*TAU*2).multiply(M4(0,-.9,0))}else{gy=sin(k*PI)*2.800;m=M4(0,.9,0,-k*TAU*2).multiply(M4(0,-.9,0))}
   if(k>=1&&o.st!==1){const l=1-sst(2.200,2.850,q);m=M4(0,.22*l,0,-PI/2*l);w.panik=q<1.900}if(k>=1&&!o.auf){o.auf=1;sfxAt('dumpf',x,z,40);puff(x,y+(o.kopf?-.2:.2),z,8,2,1)}
  }else{o.auf=0;const d=hypot(o.ox,o.oz);if(d>.05){const s=min(d,(3.200+o.ss)*dt);o.ox-=o.ox/d*s;o.oz-=o.oz/d*s;x+=o.ox;z+=o.oz;yaw=atan2(-o.ox,-o.oz);sp=3;y=o.kopf?QDE.y0:gl(x,z,max(sy,o.y)+.3);w.sit=w.hark=w.buch=w.ess=w.up=0}else o.ox=o.oz=0;
   if(o.hf&&now-o.hf<.9){gy=sin((now-o.hf)/.9*PI)*.9;w.up=1}const d2=(P.x-x)**2+(P.z-z)**2;if(!o.sitzt&&!o.kr&&!hypot(o.ox,o.oz)&&(o.name&&!o.p&&d2<30||o.red>now)&&abs(P.y-y)<2){yaw=atan2(P.x-x,P.z-z);if(W.has(o.k))w.wink=1}
   if(o.haltung)Object.assign(w,o.haltung);const s=o.kopf?0:qSchweb(o.i);if(s>.05){gy+=s;w.sit=0;w.panik=1;sp=0;m=M4(0,.9,0,sin(now*.6+o.i)*.7,0,sin(now*.5+o.i*2)*.9).multiply(M4(0,-.9,0))}}
  if(q>=2.900&&!o.kr){const a=adiff(yaw,o.yaw??yaw);yaw=(o.yaw??yaw)+a*min(1,dt*8)}
  o.x=x;o.y=y;o.z=z;o.yaw=yaw;if(o.kopf){gy=-gy;const u=M4(0,0,0,0,0,PI);m=m?u.multiply(m):u}if(m)w.m=m;if(da&&!o.aus)QLM.put(o.v,{x,y,z,yaw,ph:o.ph,sp,sc:o.sc},{...w,gy})}
 QLM.fertig()});
// Ein paar Leute, die einfach da sind. Alle übrigen bringt mit, wer den Ort baut
QROH.push({v:QT.amt,k:'zoll',name:'Zollbeamtin',x:-3.900,z:213.500,y:2.200,yaw:PI/2,w:{}},{v:QT.reis1,k:'reis',x:3.300,z:215,y:2.200,yaw:-PI/2,w:{zeig:1}},{v:QT.reis2,k:'reis',x:-3.200,z:221,y:2.200,yaw:2.400,w:{buch:1}},
 {v:QT.dorf1,k:'geh',p:[[0,196],[0,152],[0,128]],sp:1.600},{v:QT.reis1,k:'reis',p:[[0,58],[0,34],[66,10],[66,-52]],sp:1.700,ab:20},{v:QT.dorf2,k:'geh',p:[[-14,70],[-70,54],[-100,50]],sp:1.500},{v:QT.dorf3,k:'geh',p:[[0,146],[74,140]],sp:1.400,ab:9});
QSA.zoll=[['Etwas zu verzollen? Obst? Pinguine? Sie selbst?','Willkommen auf Drunten. Oben ist dort, wo der Helm ist.','Der Heimflug liegt am Ende des Stegs. Er fällt selten aus. Er fällt eher hinauf.'],['Das war KEINE Zollerklärung!','Beschlagnahmt! Ich mich!']];
