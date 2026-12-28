// ═════════ Zusammen spielen, zweite Etappe: Falsch verpackt, Der Betrüger, Alle ans Steuer, Statuenfangis, Seilschaft, Geldkoffer ═════════
// Jedes Spiel ist ein Eintrag in ZSQ. Eigene Ereignisse laufen als act('zs','sp',spiel,art,…) und kommen in ev(art,von,ich,…) an.
const zsNeu=(n,h,d,m,win,Q)=>{const g=ZSN.length;ZSN.push(n);ZSH.push(h);ZSD.push(d);ZSM.push(m);ZSS_.push(win);ZSQ[g]=Q;const[x,y,z,w]=Q.gong,q={i:g,x,y,z,w,t:-9,o:null};ZGO.push(q);if(g===6)shipG.add(ZGR[g]);zsGongBau(q);return g};
const ygAn=g=>zsIn(g)&&ZS.st>0&&!ZS.fin&&ZSA[g]&&!!ZSA[g].D?.r&&!ZSA[g].D.e,ygLeit=(g,t)=>zsIn(g)&&t>=0&&zsLeit(g)&&!ZSA[g].D?.e,ygStart=(g,D,f)=>{if(ygAn(g)&&!ZS.platz){ZS.platz=1;const i=D.r.indexOf(NET.me);if(i>=0)f(i)}};
const ygSetz=(x,z,w,y)=>{P.x=x;P.z=z;P.y=y??gl(x,z,P.y+3);P.vx=P.vy=P.vz=P.sp=0;P.mode=0;P.pitch=P.roll=0;P.yaw=camYaw=w;camInit=false},ygAct=(g,...a)=>act('zs','sp',g,...a);
const ygRand=(x0,x1,z0,z1)=>{if(P.mode<5){P.x=clamp(P.x,x0,x1);P.z=clamp(P.z,z0,z1)}},ygFrei=o=>o===P?P.mode<5:o.mode<5;
// Figuren weichen Hindernissen aus, wie die Forscher
function ygLauf(b,x,z,v,dt){const d0=hypot(x-b.x,z-b.z);if(d0<.35){b.sp=0;return d0}b.yaw+=adiff(atan2(x-b.x,z-b.z)+(b.dv||0),b.yaw)*min(1,dt*8);b.sp=v;const X=b.x,Z=b.z;b.x+=sin(b.yaw)*v*dt;b.z+=cos(b.yaw)*v*dt;b.vx=b.vz=0;solidZ(b)?aCollide(b,.4,1):collide(b,.4);
 if(hypot(b.x-X,b.z-Z)<v*dt*.45){b.sk=(b.sk||0)+dt;if(b.sk>.25){b.dv=b.dv?-b.dv:1.25;b.sk=0;b.dt=now+.9}}else if(now>(b.dt||0))b.dv=0;return hypot(x-b.x,z-b.z)}
// Vorrat an Dingen, die nur gezeigt werden, solange sie jemand braucht
const YGB=new Map(),YGL=new Map();
function ygZeig(k,mk,x,y,z,w=0,s=1){let o=YGB.get(k);if(!o){o=mk();scene.add(o);YGB.set(k,o)}o.zt=now;o.visible=true;o.position.set(x,y,z);o.rotation.set(0,w,0);o.scale.setScalar(s);return o}
function ygRest(){if(play&&!S.s.zstat&&inR(P.x,P.z))S.s.zstat=1;for(const o of YGB.values())if(o.zt!==now)o.visible=false;for(const o of YGL.values())if(o.zt!==now)o.r.g.visible=false}
function ygMensch(k,h,x,y,z,yaw,sp,w,dt){let o=YGL.get(k);if(!o){const r=rigB(h());scene.add(r.g);o={r,i:YGL.size,ph:YGL.size,x,y,z,yaw,sp};YGL.set(k,o)}if(o.zt===undefined||hypot(o.x-x,o.z-z)>6||now-o.zt>1){o.x=x;o.y=y;o.z=z;o.yaw=yaw}const q=1-exp(-dt*12);o.x=lerp(o.x,x,q);o.y=lerp(o.y,y,q);o.z=lerp(o.z,z,q);o.yaw+=adiff(yaw,o.yaw)*q;o.sp=sp;o.zt=now;o.r.g.visible=true;rigP(o,dt,w);blob(o.x,o.y,o.z,.45);return o}
const ygMit=(g,f)=>{const s=ZSA[g];for(const r of remotes.values())if(!r.weg&&r.zs&&r.zs.g===g&&s&&r.zs.t0===s.t0)f(r)};
Object.assign(LBT,{ygkaf:'Kaffee klauen'});
Object.assign(SFX,{
 yschlurf:()=>{for(let i=0;i<4;i++)hiss(900+i*260,.12,.35,3,1900,i*.11);vox([240,180],.2,.3,{fo:[[600,3,1],[1200,4,.6]],rauh:14,at:.55})},
 ypack:()=>{hiss(3200,.2,.4,1.4,1400);hiss(2100,.16,.35,1.8,4200,.16);tone(520,880,.09,.2,'triangle',.3,.004)}});

// ───────── Spiel 5: Falsch verpackt ─────────
// D.k: je Platz auf dem Hof, das wievielte Ding dort liegt. Daraus folgt bei allen derselbe Ort und dasselbe Ding
const Y4={x0:-71.6,x1:-44.4,z0:-88.2,z1:-79.4,y:2.6,T:[[-70.2,-83.4],[-45.8,-83.4]]},Y4C=['#e8364f','#2f9e5b'];
const Y4D=[merge([[sph(16,12),'#a8693c',M4(0,.3,0,0,0,0,.26,.3,.24)],[sph(14,10),'#a8693c',M4(0,.68,.02,0,0,0,.21)],...[-1,1].flatMap(s=>[[sph(8,6),'#7a4a28',M4(s*.16,.85,0,0,0,0,.08)],[sph(8,6),'#a8693c',M4(s*.25,.38,.05,0,0,s*.7,.08,.17,.08)],[sph(8,6),'#a8693c',M4(s*.13,.08,.17,0,0,0,.1)],[sph(6,5),'#14101c',M4(s*.07,.72,.2,0,0,0,.025)]]),[sph(8,6),'#e8c89a',M4(0,.63,.18,0,0,0,.08,.06,.06)]]),
 merge([[cyl(.09,.12,.8,12),'#ffd23d',M4(0,.4,0)],[new T.TorusGeometry(.16,.05,8,16,PI),'#ffd23d',M4(0,.8,.16,0,PI/2)],[new T.ConeGeometry(.2,.26,18),'#ffb52e',M4(0,.76,.36,-PI/2)],[RBX(.5,.12,.3),'#5b3a28',M4(0,.06,0)]]),
 merge([[RBX(.34,.3,.62),'#2f6fe0',M4(0,.32,0)],[cyl(.14,.14,.44,16),'#e8364f',M4(0,.5,.16,PI/2)],[RBX(.34,.34,.24),'#e8364f',M4(0,.58,-.2)],[cyl(.05,.07,.2,10),'#1a1d2e',M4(0,.72,.28)],...[-1,1].flatMap(s=>[-.2,0,.2].map(z=>[cyl(.1,.1,.06,14),'#1a1d2e',M4(s*.2,.12,z,0,0,PI/2)]))]),
 merge([[sph(18,14),'#ffd23d',M4(0,.26,0,0,0,0,.3,.25,.36)],[sph(14,10),'#ffd23d',M4(0,.6,.16,0,0,0,.2)],[new T.ConeGeometry(.09,.17,12),'#ff7a1a',M4(0,.57,.38,PI/2,0,0,1,1,.5)],...[-1,1].map(s=>[sph(6,5),'#14101c',M4(s*.09,.66,.31,0,0,0,.028)])])],Y4N=['Teddy','Saxofon','Lokomotive','Ente'];for(const m of Y4D)SHARED.add(m);
const y4Ort=(s,i,n)=>{const a=wRnd(i*7.31+n*3.17+s.t0%97),b=wRnd(i*2.13+n*5.71+s.t0%89+40);return[lerp(-64.5,-51.5,a),lerp(-87,-80.4,b),floor(wRnd(i+n*9.7+s.t0%83)*4)]};
const y4Tisch=w=>()=>mesh(merge([[RBX(1.9,.12,3.4),Y4C[w],M4(0,.86,0)],...[-1,1].flatMap(a=>[-1,1].map(b=>[RBX(.14,.86,.14),'#5b3a28',M4(a*.8,.42,b*1.5)])),[cyl(.17,.17,1.1,16),w?'#ffe27a':'#7fd0f0',M4(.4,1.03,-1.1,0,0,PI/2)],[RBX(.5,.02,.12),'#fff6e2',M4(-.5,.93,.9)]]),SHINY);
const y4Paket=()=>giftGroup();
zsNeu('Falsch verpackt','Trag Spielzeug zum eigenen Tisch. Gegner zählen doppelt.',96,8,'Alles verpackt. Auch die Kollegen.',{gong:[-58,H(-58,-77.9),-77.9,-PI/2],kennt:()=>S.s.fab,
 hin:i=>[-58+(i%4-1.5)*2,12,-83+(i>>2)*2,PI],nix:'Beide Teams gleich gut. Santa ist gerührt.',
 tick(dt,t,s,D){const an=t<ZSD[4]&&hypot(cam.position.x+58,cam.position.z+84)<130;if(an)Y4.T.forEach(([x,z],w)=>{ygZeig('tisch'+w,y4Tisch(w),x,Y4.y,z);for(let j=0;j<min(12,D.sc[w]);j++)ygZeig('pk'+w+'_'+j,y4Paket,x+(j%2-.5)*.8,Y4.y+.92+floor(j/6)*.5,z+((j>>1)%3-1)*.9,j*.7,.5).children[0].material.color.set(['#e2263f','#2f9e5b','#2f6fe0','#ffb52e'][j%4])});
  s.ka??=Array(8).fill(-9);s.kl??=[];
  if(D.r)for(let i=0;i<8;i++){const n=D.k[i]|0;if(s.kl[i]!==n){s.kl[i]=n;s.ka[i]=now}const u=now-s.ka[i];if(u<1)continue;const[x,z,k]=y4Ort(s,i,n);if(an)ygZeig('dg'+i+k,()=>mesh(Y4D[k],SHINY),x,Y4.y+max(0,1.6-u)*6+.08*sin(now*3+i),z,now*.8+i,.95);
   if(ygAn(4)&&ZS.st===1&&!ZS.val&&u>1.3&&P.mode<3&&hypot(P.x-x,P.z-z)<1.05){ZS.val=1+k;s.ka[i]=now+.6;SFX.plopp();gain(1);ygAct(4,'p',i,n);if(!ZS.tp){ZS.tp=1;toast(Y4N[k]+'! Ab zum '+(zvTeam(D,NET.me)?'grünen':'roten')+' Tisch.')}}}
  const trag=(id,x,y,z,yaw,k)=>{if(k>0&&k<5&&an)ygZeig('tr'+id+k,()=>mesh(Y4D[k-1],SHINY),x,y,z,yaw,.8)};
  if(zsIn(4)){ygRand(Y4.x0,Y4.x1,Y4.z0,Y4.z1);ygStart(4,D,i=>{const w=i%2;ygSetz(Y4.T[w][0]+(w?-2.4:2.4),-85.5+(i>>1)*1.5,w?-PI/2:PI/2,Y4.y);ZS.val=0;ZS.tp=0;ZS.sz=now+3;toast(w?'Du bist Team Grün!':'Du bist Team Rot!',1)});
   if(ygAn(4)){const w=zvTeam(D,NET.me);if(ZS.st===2){P.x=ZS.fx;P.z=ZS.fz;P.vx=P.vz=0;if(P.mode===4&&P.y<=Y4.y+.1)P.mode=0;if(now>ZS.bis){ZS.st=1;ZS.sz=now+3;confetti(P.x,P.y+1,P.z,20,3);SFX.up()}}
    else if(ZS.val&&w>=0&&hypot(P.x-Y4.T[w][0],P.z-Y4.T[w][1])<2.7){ZS.val=0;SFX.ypack();gain(4);inc('ygpack');ygAct(4,'d',w)}
    trag('ich',P.x,P.y+1.35*scl(),P.z,P.yaw,ZS.val)}
   if(ZS.st===2&&avatar&&!ZS.fin){avatar.visible=false;ygZeig('gpich',y4Paket,P.x,P.y+abs(sin(now*9))*.12,P.z,P.yaw+sin(now*13)*.12,1.15)}}
  ygMit(4,r=>{if(r.zs.st===2){r.o.visible=false;ygZeig('gp'+r.id,y4Paket,r.x,r.y+abs(sin(now*9))*.12,r.z,r.yaw+sin(now*13)*.12,1.15)}else if(r.zs.st===1)trag(r.id,r.x,r.y+1.5,r.z,r.yaw,r.zs.val|0)});
  if(ygLeit(4,t)){if(!D.r){if(t<.4)return;D.r=zsLeute(4).slice(0,ZSM[4]);D.k=Array(8).fill(1);D.b=D.r.length%2?[{x:-48.5,y:Y4.y,z:-84,yaw:-PI/2,sp:0,st:0}]:[]}
   for(const b of D.b){b.cd??=now+4;if(b.st===9){b.sp=0;if(now>b.bis)b.st=0;continue}const T1=Y4.T[1];
    if(b.st){if(ygLauf(b,T1[0]-1.6,T1[1],3.7,dt)<1){b.st=0;D.sc[1]++;sfxAt('ypack',b.x,b.z,50)}}
    else{let q=-1,m=1e9;for(let i=0;i<8;i++){if(now-s.ka[i]<1)continue;const[x,z]=y4Ort(s,i,D.k[i]),d=hypot(x-b.x,z-b.z)+(b.zi===i?-1.5:0);if(d<m){m=d;q=i}}b.zi=q;if(q>=0){const[x,z,k]=y4Ort(s,q,D.k[q]);if(ygLauf(b,x,z,3.5,dt)<.8){b.st=1+k;D.k[q]++}}else b.sp=0}
    if(now>b.cd)for(const id of D.r){const o=zsOrt(id);if(!o||zvTeam(D,id)||zsSt(id)!==1)continue;const dx=o.x-b.x,dz=o.z-b.z,d=hypot(dx,dz)||1;if(d<1.5){b.cd=now+7+Math.random()*4;b.kl=now+.4;act('slap',id,r2(dx/d),r2(dz/d),3,zsWer('b0'));break}}}
   const da=zsLeute(4),leer=w=>!D.r.some((id,i)=>i%2===w&&da.includes(id));if(!D.b.length&&leer(1))D.b.push({x:-48.5,y:Y4.y,z:-84,yaw:-PI/2,sp:0,st:0});if(leer(0)&&D.r.length>1)D.sc=[0,max(1,D.sc[1])];if(max(...D.sc)>=24||t>ZSD[4]-6||leer(0)&&D.r.length>1){const w=D.sc[0]===D.sc[1]?-1:D.sc[0]>D.sc[1]?0:1,A=zvAlle(D),l=w<0?[]:A.filter(id=>zvTeam(D,id)===w);D.e=[l,l.length?l[floor(t*7)%l.length]:'']}}
  if(an)D.b.forEach((b,i)=>{if(b.st===9){ygZeig('gpb'+i,y4Paket,b.x,b.y+abs(sin(now*9))*.14,b.z,sin(now*13)*.12,1.5);return}zsFig(i,0,b.x,b.y,b.z,b.yaw,b.sp,b.st?{ru:1}:{up:b.kl>now?1:0},dt);trag('b'+i,b.x+sin(b.yaw)*.55,b.y+.8,b.z+cos(b.yaw)*.55,b.yaw,b.st)})},
 box:(t,D,r)=>ZS.st===2?'Eingepackt! Klapsen zum Auspacken':'Rot '+D.sc[0]+' : '+D.sc[1]+' Grün · '+r,
 slap0(){if(ZS.st!==2)return false;if(P.slapCd<=0){P.slapCd=.16;ZS.bis-=.42;SFX.plopp();puff(P.x,P.y+.9,P.z,5,2,3)}return true},
 // Wer von der Gegenseite geklapst wird, steckt im Papier und zählt zwei Geschenke
 hau(a,by,my,f){const D=zsD(4),bot=typeof f==='string';if(a!==NET.me||my&&!bot||!ygAn(4)||ZS.st!==1||now<ZS.sz)return false;const w=zvTeam(D,NET.me),g=bot?1:zvTeam(D,by);if(g<0||g===w)return false;ZS.st=2;ZS.val=0;ZS.bis=now+5;ZS.fx=P.x;ZS.fz=P.z;SFX.ypack();shake=max(shake,.25);toast('Eingepackt!',1);inc('yggift');ygAct(4,'w',g);return true},
 hit(vor){if(!ygAn(4)||ZS.st!==1)return false;const D=zsD(4);if(zvTeam(D,NET.me)===0)for(let i=0;i<D.b.length;i++)if(D.b[i].st!==9&&vor(D.b[i].x,D.b[i].z,2.4)){SFX.slap();ygAct(4,'b',i);gain(5);return true}return false},
 ev(k,by,my,a,b){const s=ZSA[4],D=zsD(4),L=zsIn(4)&&zsLeit(4)&&!D.e;if(k==='p'){const i=num(a,0,7)|0;s.ka&&(s.ka[i]=now+.6);if(L&&D.k[i]===b)D.k[i]++}
  else if(k==='d'||k==='w'){const w=num(a,0,1)|0;if(!my)sfxAt('ypack',...Y4.T[w],50);confetti(Y4.T[w][0],Y4.y+1.4,Y4.T[w][1],k==='w'?24:8);if(L)D.sc[w]+=k==='w'?2:1}
  else if(k==='b'){const o=D.b[num(a,0,2)|0];if(!o)return;sfxAt('zschrei',o.x,o.z,45);if(L&&o.st!==9){o.st=9;o.bis=now+5;D.sc[0]+=2}}}});

// ───────── Spiel 6: Der Betrüger ─────────
// Alle sehen aus wie Forscher. D.k: [Betrüger (Platz in r, ab 100 eine Figur), Kaffee 1 bis 5 ausgetrunken]. Die Wege der Figuren folgen aus der Startzeit
const Y5Y=2.6,Y5K=[[-11,3.6],[-5,-10],[4,10.5],[1.5,-4],[8.6,1.8]].map(([a,b])=>[RS[0]+a,RS[1]+b]),Y5N=7,Y5H=[0,1,2,3,5,7],Y5S=['Ich bin wissenschaftlich unschuldig!','Mein Doktortitel tut weh!','Das melde ich der Ethik!','Ich wollte nur messen!'];
const y5Frei=(a,b)=>{const d=hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d/.45);for(let i=1;i<n;i++){const x=lerp(a[0],b[0],i/n),z=lerp(a[1],b[1],i/n),o={x,z,y:Y5Y,vx:0,vz:0};collide(o,.32);if(hypot(o.x-x,o.z-z)>.02)return false}return true};
let y5G=null;const y5Punkte=()=>{if(y5G)return y5G;const p=[...Y5K.map(([x,z])=>[x-1.1,z]),...RROAM].filter(q=>{const o={x:q[0],z:q[1],y:Y5Y,vx:0,vz:0};collide(o,.35);return hypot(o.x-q[0],o.z-q[1])<.3});return y5G={p,n:p.map((a,i)=>p.map((b,j)=>j).filter(j=>j!==i&&y5Frei(a,p[j])))}};
function y5Weg(s,j){s.W??=[];if(s.W[j])return s.W[j];const G=y5Punkte(),R=rng((floor(s.t0*100)+j*7919)%2147483647),l=[];let i=floor(R()*G.p.length),t=-26;while(t<ZSD[5]+4){const N=G.n[i],k=N.length?N[floor(R()*N.length)]:i,a=G.p[i],b=G.p[k],d=hypot(b[0]-a[0],b[1]-a[1]),v=1.7+R()*.9,w=t+d/v;l.push({t,w,a,b,v,e:w+.8+R()*3.4});t=l.at(-1).e;i=k}return s.W[j]=l}
function y5Ort(s,j,t){for(const q of y5Weg(s,j))if(t<q.e){const k=clamp((t-q.t)/max(.01,q.w-q.t),0,1),g=k<1&&t>=q.t;return{x:lerp(q.a[0],q.b[0],k),z:lerp(q.a[1],q.b[1],k),yaw:hypot(q.b[0]-q.a[0],q.b[1]-q.a[1])>.1?atan2(q.b[0]-q.a[0],q.b[1]-q.a[1]):j,sp:g?q.v:0}}return{x:RS[0],z:RS[1],yaw:0,sp:0}}
const y5Bin=D=>D.r&&D.r[D.k[0]]===NET.me,y5Wer=D=>D.k[0]>99?'b'+(D.k[0]-100):D.r[D.k[0]],y5Kaf=D=>[1,2,3,4,5].filter(i=>D.k[i]).length;
const y5Tasse=()=>mesh(merge([[cyl(.42,.42,.05,22),'#d9dfea',M4(0,.8,0)],[cyl(.04,.05,.8,8),'#5d6785',M4(0,.4,0)],[cyl(.26,.3,.05,18),'#5d6785',M4(0,.02,0)],[cyl(.13,.1,.24,18),'#e8364f',M4(0,.95,0)],[cyl(.115,.115,.01,16),'#3a1e10',M4(0,1.072,0)],[new T.TorusGeometry(.07,.02,6,14),'#e8364f',M4(.15,.95,0)]]),SHINY),y5Leer=()=>mesh(merge([[cyl(.42,.42,.05,22),'#d9dfea',M4(0,.8,0)],[cyl(.04,.05,.8,8),'#5d6785',M4(0,.4,0)],[cyl(.26,.3,.05,18),'#5d6785',M4(0,.02,0)],[cyl(.13,.1,.24,18),'#e8364f',M4(0,.92,0,0,0,PI/2)],[cyl(.2,.2,.008,16),'#4a2818',M4(-.2,.83,.05)]]),SHINY);
zsNeu('Der Betrüger','Einer ist ein Pinguin und klaut Kaffee. Drei Klapse pro Person.',106,8,'Der Kittel sass perfekt.',{gong:[RS[0]-13.5,2.6,RS[1]-7.5,PI],kennt:()=>S.s.zstat||S.s.pet||S.s.kaffee||S.s.heb||S.s.ding,
 hin:i=>[RS[0]-4+cos(i*2.4)*3,11,RS[1]+sin(i*2.4)*3,PI/2],nix:'Niemand war es. Der Kaffee ist trotzdem weg.',
 tick(dt,t,s,D){const an=t<ZSD[5]&&hypot(cam.position.x-RS[0],cam.position.z-RS[1])<110,b0=floor(s.t0)%6;s.fl??={};if(!D.r&&t<0&&!an)return;
  if(an){Y5K.forEach(([x,z],i)=>ygZeig('tas'+i+(D.k[i+1]?'l':'v'),D.k[i+1]?y5Leer:y5Tasse,x,Y5Y,z,i));
   for(let j=0;j<Y5N;j++){const o=y5Ort(s,j,t),f=now-(s.fl[j]??-99);if(f<3&&s.fo?.[j])Object.assign(o,s.fo[j],{sp:0});ygMensch('fo'+j,()=>HUM[Y5H[(j+b0)%6]],o.x,Y5Y,o.z,o.yaw,o.sp,f<2.2?{lie:1}:{},dt)}}
  if(D.r){const ver=(id,o,k)=>ygMensch('sp'+k,()=>HUM[Y5H[(D.r.indexOf(id)*5+3)%6]],o.x,o.y,o.z,o.yaw,o.mode===2?0:min(o.sp,7),o.mode===2?{lie:1}:o.mode===4?{up:1}:{},dt);
   ygMit(5,r=>{if(D.r.includes(r.id)&&t<ZSD[5]-1){r.o.visible=r.lb.visible=false;if(an)ver(r.id,r,r.id)}});if(zsIn(5)&&ZS.st>0&&avatar){avatar.visible=false;ver(NET.me,P,'ich')}}
  if(zsIn(5)){const d=hypot(P.x-RS[0],P.z-RS[1]);if(d>19&&P.mode<5){P.x=RS[0]+(P.x-RS[0])*19/d;P.z=RS[1]+(P.z-RS[1])*19/d}
   ygStart(5,D,()=>{ZS.val=y5Bin(D)?0:3;toast(y5Bin(D)?'Du bist der Betrüger!':'Finde den Betrüger!',1);toast(y5Bin(D)?'Klau fünf Kaffees. Geh langsam, sonst fällst du auf.':'Du hast drei Klapse. Achte auf leere Tassen.')})}
  if(ygLeit(5,t)){if(!D.r){if(t<.4)return;D.r=zsLeute(5).slice(0,ZSM[5]);const n=D.r.length,R=rng(floor(s.t0*100)%2147483647);R();D.k=[R()<(n>1?.8:.5)?floor(R()*n):100+floor(R()*Y5N),0,0,0,0,0];D.b=n===1&&D.k[0]===0?[0,1].map(i=>({x:RS[0]+(i?7.5:-9),y:Y5Y,z:RS[1]+(i?-4:-3),yaw:0,sp:0,st:0})):[];D.sc=[3,0];return}
   const im=y5Wer(D),wache=D.r.filter(id=>id!==im&&zsLeute(5).includes(id)),bj=D.k[0]-100;
   // Eine Figur als Betrüger trinkt, wenn ihr Weg an einer vollen Tasse Pause macht
   if(bj>=0&&t>10&&now>(s.nk||0)){const o=y5Ort(s,bj,t);let i=Y5K.findIndex((q,i)=>!D.k[i+1]&&hypot(q[0]-o.x,q[1]-o.z)<1.7);if(i<0&&s.nk&&now>s.nk+16&&o.sp===0){let m=1e9;Y5K.forEach((q,k)=>{const d=hypot(q[0]-o.x,q[1]-o.z);if(!D.k[k+1]&&d<m){m=d;i=k}})}s.nk??=now;if(i>=0&&(o.sp===0||now>s.nk+16)){s.nk=now+11;D.k[i+1]=1;ygAct(5,'k',i)}}
   for(const b of D.b){b.nt??=0;const al=s.al&&now-s.al.t<7;if(al){const d=ygLauf(b,s.al.x+(D.b.indexOf(b)?.9:-.9),s.al.z,4.4,dt);if(d<1.6&&now>s.al.t+1.6&&!s.al.f&&now>(b.cd||0)){s.al.f=1;b.cd=now+3;b.kl=now+.5;const c=[];for(let j=0;j<Y5N;j++){const o=y5Ort(s,j,t);c.push(['b'+j,o.x,o.z])}const p=zsOrt(im);if(p)c.push([im,p.x,p.z]);const q=c.filter(o=>hypot(o[1]-b.x,o[2]-b.z)<3.6).sort((u,v)=>hypot(u[1]-s.al.x,u[2]-s.al.z)-hypot(v[1]-s.al.x,v[2]-s.al.z))[0];if(q){D.sc[0]--;ygAct(5,'h',q[0],1)}else sag_(b,'Eben war hier noch jemand!',2.4)}}
     else{if(now>b.nt){b.nt=now+5+Math.random()*4;b.z_=pick(Y5K)}ygLauf(b,b.z_[0]-1.2,b.z_[1]+.6,1.9,dt)}}
   if(y5Kaf(D)>4)D.e=[[im],/^b\d$/.test(im)?'':im];else if(!wache.length&&!D.b.length)D.e=[[im],/^b\d$/.test(im)?'':im];else if(!/^b\d$/.test(im)&&!zsLeute(5).includes(im)||t>ZSD[5]-6)D.e=[wache,wache[0]||''];else if(t>6&&(D.b.length?D.sc[0]<=0&&now>(s.al?.t||0)+3:wache.every(id=>zsSt(id)>0&&zsVal(id)<=0)))D.e=[[im],/^b\d$/.test(im)?'':im]}
  if(an)D.b.forEach((b,i)=>ygMensch('wa'+i,()=>HUM[4],b.x,b.y,b.z,b.yaw,b.sp,{up:b.kl>now?1:0,zeig:b.sp>3?1:0},dt))},
 box:(t,D,r)=>(y5Bin(D)?'Du bist es! ':'Klapse: '+max(0,ZS.val)+' · ')+'Kaffee '+y5Kaf(D)+'/5 · '+r,
 ctx(){const D=zsD(5);if(!ygAn(5)||!y5Bin(D)||P.mode>2)return null;const i=Y5K.findIndex((q,i)=>!D.k[i+1]&&hypot(q[0]-P.x,q[1]-P.z)<1.9);return i<0?null:{t:'ygkaf',f:()=>{if(D.k[i+1])return;D.k[i+1]=1;ygAct(5,'k',i);gain(10);inc('ygkaf')}}},
 hit(vor){const D=zsD(5),s=ZSA[5],t=zsT(5);if(!ygAn(5)||t<2||y5Bin(D))return false;let z='',m=9;const nimm=(id,o)=>{const d=hypot(o.x-P.x,o.z-P.z);if(d<m&&vor(o.x,o.z,2.3)){m=d;z=id}};for(let j=0;j<Y5N;j++)if(now-(s.fl?.[j]??-99)>3)nimm('b'+j,y5Ort(s,j,t));ygMit(5,r=>{if(D.r.includes(r.id))nimm(r.id,r)});if(!z)return false;
  if(ZS.val<=0){toast('Keine Klapse mehr. Böse schauen geht noch.');SFX.no();return true}SFX.slap();ZS.val--;ygAct(5,'h',z,0);return true},
 ev(k,by,my,a,b){const s=ZSA[5],D=zsD(5),L=zsIn(5)&&zsLeit(5)&&!D.e;
  if(k==='k'){const i=num(a,0,4)|0,[x,z]=Y5K[i];D.k[i+1]=1;sfxAt('yschlurf',x,z,60);puff(x,Y5Y+1.1,z,8,1,2);s.al={x,z,t:now,f:0};if(zsIn(5)&&!y5Bin(D))toast('Schlürf! Noch '+(5-y5Kaf(D))+' Kaffees.')}
  else if(k==='h'&&typeof a==='string'&&D.r){const im=y5Wer(D),tr=a===im,j=/^b\d$/.test(a)?+a[1]:-1,o=j>=0?y5Ort(s,j,zsT(5)):zsOrt(a);if(!o)return;if(j>=0){s.fl[j]=now;(s.fo??={})[j]={x:o.x,z:o.z,yaw:o.yaw}}sfxAt('zschrei',o.x,o.z,50);puff(o.x,Y5Y+1,o.z,14,3,3);if(a===NET.me){P.safe=0;hitMe(sin(P.yaw),cos(P.yaw),5,b?'Die Kaffeewache':zsWer(by))}
   if(tr){confetti(o.x,Y5Y+1.5,o.z,40);if(zsIn(5))toast('Entlarvt!',1);if(my&&!b){inc('ygentl');gain(30)}if(L){const w=D.r.filter(id=>id!==im);D.e=[w,b?'':by]}}else{if(j>=0)sag_({x:o.x,y:Y5Y,z:o.z},pick(Y5S),2.2);if(my&&!b)toast('Unschuldig. Noch '+ZS.val+'.')}}}});

// ───────── Spiel 7: Alle ans Steuer ─────────
// Das echte Schiff. D.k: x z Kurs Tempo, Parkfeld x z Winkel, eingeparkt, Dampf, Falschparker weg seit, gehalten
const Y6R=['Links','Rechts','Dampf','Horn'],Y6P=[[0,3.2],[1.9,2.2],[-1.9,2.2],[0,.6],[2,-.6],[-2,-.6],[1,-2],[-1,-2]];
const y6Rollen=(D,id,t)=>{const i=D.r?D.r.indexOf(id):-1,n=D.r?D.r.length:1,w=floor(max(0,t)/30);return i<0?[]:[0,1,2,3].filter(k=>n>4?(i+w)%4===k:(k+w)%n===i)};
const y6Feld=(x,z,m)=>{let i=nearI(x,z),l=0;for(let k=0;k<SN_&&l<52+m*9;k++){const a=SPTS[i],b=SPTS[(i+1)%SN_];l+=hypot(b.x-a.x,b.z-a.z);i=(i+1)%SN_}const a=SPTS[i],b=SPTS[(i+2)%SN_];return[r2(a.x),r2(a.z),r2(atan2(b.x-a.x,b.z-a.z))]};
const y6Tief=(x,z,w)=>max(H(x+sin(w)*19,z+cos(w)*19),H(x-sin(w)*17,z-cos(w)*17),H(x+cos(w)*6,z-sin(w)*6),H(x-cos(w)*6,z+sin(w)*6))<-2.7;
// Läuft das Spiel, gehorcht das Schiff nur den Hebeln. Danach fährt es vom Fleck aus normal weiter, denn die Parkfelder liegen auf seiner Route
function ygSchiff(dt){const s=ZSA[6],D=s?.D,t=zsT(6);if(!D?.r||!D.k.length||D.e||t>ZSD[6])return false;const k=D.k;SH.hold=0;SH.steam=k[8]>4?2:0;SH.man=now;
 if(zsIn(6)&&zsLeit(6)){let l=0,r=0,d=0,nd=0;const da=zsLeute(6);for(const id of D.r){if(!da.includes(id))continue;const v=id===NET.me?ZS.val:zsVal(id),R=y6Rollen(D,id,t);if(R.includes(0))l=max(l,v%10/9);if(R.includes(1))r=max(r,floor(v/10)%10/9);if(R.includes(2)){d+=(floor(v/100)-4)/4;nd++}}d=nd?d/nd:0;k[8]=round(d*4)+4;
  const vt=d>0?d*10:d*4;k[3]=lerp(k[3],vt,1-exp(-dt*(abs(vt)<abs(k[3])?.9:.6)));k[2]+=(l-r)*.5*dt*min(1,.3+abs(k[3])/5)*(k[3]<-.3?-1:1);const X=k[0]+sin(k[2])*k[3]*dt,Z=k[1]+cos(k[2])*k[3]*dt;
  if(y6Tief(X,Z,k[2])&&hypot(X,Z)<158){k[0]=X;k[1]=Z}else{if(abs(k[3])>2)ygAct(6,'r');k[3]*=-.5;const q=SPTS[nearI(k[0],k[1])],a=q.x-k[0],b=q.z-k[1],m=hypot(a,b)||1;k[0]+=a/m*dt*3;k[1]+=b/m*dt*3}SH.x=k[0];SH.z=k[1];SH.yaw=k[2]}
 else{if(s.kr!==k){s.kr=k;SH.T={x:k[0],z:k[1],yaw:k[2]}}const q=SH.T;q.x+=sin(q.yaw)*k[3]*dt;q.z+=cos(q.yaw)*k[3]*dt;const f=hypot(q.x-SH.x,q.z-SH.z)>14?1:1-exp(-dt*3);SH.x=lerp(SH.x,q.x,f);SH.z=lerp(SH.z,q.z,f);SH.yaw+=adiff(q.yaw,SH.yaw)*f}
 SH.v=abs(k[3]);SH.i=nearI(SH.x,SH.z);return true}
function ygSchiffGong(){const q=ZGO[6];if(!q)return;[q.x,q.z]=toW(q.lx,q.lz)}
const y6Bild=()=>{const L=[],G='#ffd23d';for(const s of[-1,1]){L.push([RBX(.7,.3,46),G,M4(s*8.6,.1,0)]);for(const q of[-1,1])L.push([sph(16,12),'#ff7a1a',M4(s*8.6,.5,q*23,0,0,0,1.5)],[cyl(.12,.12,3.4,8),'#fff',M4(s*8.6,2.6,q*23)],[RBX(.1,1,1.5),'#2f6fe0',M4(s*8.6,3.8,q*23+.8)])}for(const q of[-1,1])L.push([RBX(17,.3,.7),G,M4(0,.1,q*23)]);return mesh(merge(L),SHINY,false)};
const y6Ente=()=>mesh(merge([[sph(26,18),'#ffd23d',M4(0,2,0,0,0,0,3.4,2.4,4.4)],[sph(22,16),'#ffd23d',M4(0,5.4,2.2,0,0,0,2.1)],[new T.ConeGeometry(.95,1.9,18),'#ff7a1a',M4(0,5.1,4.6,PI/2,0,0,1,1,.45)],[new T.ConeGeometry(1.5,2.6,16),'#ffd23d',M4(0,3.2,-4.2,-1.1)],...[-1,1].flatMap(s=>[[sph(10,8),'#14101c',M4(s*.95,6,3.9,0,0,0,.28)],[sph(16,12),'#f0b820',M4(s*3.2,2.4,-.4,0,0,0,.6,1.4,2.6)]])]),SHINY);
zsNeu('Alle ans Steuer','Jeder hat andere Hebel. Zusammen einparken.',136,8,'Eingeparkt! Fast ohne Kratzer.',{gong:[0,D1,14.6,-PI/2],kennt:()=>S.s.bord,
 hin:i=>{const[a,b]=Y6P[i%8],[x,z]=toW(a,b);return[x,D3+1,z,SH.yaw]},nix:'Das Schiff steht quer. Wie immer.',
 tick(dt,t,s,D){const k=D.k;if(D.r&&k.length){ygZeig('park',y6Bild,k[4],sin(now*.9)*.08,k[5],k[6]);const u=k[9]?t-k[9]:0;if(u<9){const f=u*u*1.4;ygZeig('ente',y6Ente,k[4]+cos(k[6])*f,sin(now*1.1)*.2,k[5]-sin(k[6])*f,k[6]+PI/2+sin(now*.8)*.1)}}
  if(zsIn(6)){ygStart(6,D,i=>{ZS.sl=i%8;P.mode=68;ZS.ro='';camYaw=SH.yaw;camPit=.5;camInit=false});
   if(ygAn(6)){if(P.mode===0||P.mode===1)P.mode=68;const R=y6Rollen(D,NET.me,t),n=R.map(q=>Y6R[q]).join(', ');if(ZS.ro!==n){if(ZS.ro)toast('Schichtwechsel!',1);ZS.ro=n;toast('Deine Hebel: '+n)}ZS.val=(R.includes(0)?round(max(0,-I.x)*9):0)+(R.includes(1)?round(max(0,I.x)*9):0)*10+(R.includes(2)?round(I.y*4)+4:4)*100}}
  if(!ygLeit(6,t))return;if(!D.r){if(t<.4)return;D.r=zsLeute(6).slice(0,ZSM[6]);D.k=[SH.x,SH.z,SH.yaw,0,...y6Feld(SH.x,SH.z,0),0,4,0,0];return}
  const c=cos(k[6]),q=sin(k[6]),dx=k[0]-k[4],dz=k[1]-k[5],a=dx*c-dz*q,b=dx*q+dz*c,w=abs(adiff(k[2],k[6])),gut=abs(a)<4.2&&abs(b)<7&&min(w,PI-w)<.32&&abs(k[3])<2.2&&k[9];
  if(!k[9]&&hypot(dx,dz)<26){k[9]=r2(t);ygAct(6,'e',1)}k[10]=gut?k[10]+dt:0;if(k[10]>1){D.sc[0]=++k[7];k[10]=0;k[9]=0;[k[4],k[5],k[6]]=y6Feld(k[0],k[1],k[7]);ygAct(6,'g',k[7])}
  if(k[7]>2||t>ZSD[6]-6)D.e=[k[7]?D.r.slice():[],k[7]?D.r[floor(t*7)%D.r.length]:'']},
 modi(){const[a,b]=Y6P[ZS.sl|0];[P.x,P.z]=toW(a,b);P.y=D3;P.yaw=SH.yaw;P.vx=P.vy=P.vz=P.sp=0;I.jp=I.dp=0},
 box:(t,D,r)=>(ZS.ro||'')+' · Geparkt '+D.sc[0]+'/3 · '+(D.k.length&&!D.k[9]?'Ente weghupen! ':'')+r,
 slap0(){if(!ygAn(6)||P.mode!==68)return false;if(P.slapCd<=0){P.slapCd=.9;if(y6Rollen(zsD(6),NET.me,zsT(6)).includes(3))ygAct(6,'u');else{toast('Das Horn gehört gerade jemand anderem.');SFX.no()}}return true},
 ev(k,by,my,a){const D=zsD(6),K=D.k;if(k==='u'){horn();if(my)inc('yghorn');if(zsIn(6)&&zsLeit(6)&&K.length&&!K[9]&&hypot(K[0]-K[4],K[1]-K[5])<75){K[9]=r2(max(.01,zsT(6)));ygAct(6,'e',0)}}
  else if(k==='e'&&K.length){sfxAt('squawk',K[4],K[5],140);puff(K[4],1,K[5],40,6,6);if(zsIn(6))toast(num(a,0,1)?'Ente gerammt. Versicherungsfall.':'Die Ente macht Platz. Beleidigt.')}
  else if(k==='r'){sfxAt('stone',SH.x,SH.z,140);if(P.ab)shake=max(shake,.5);if(zsIn(6))toast('Rums! Das war Land.')}
  else if(k==='g'){sfxAt('fanf',SH.x,SH.z,140);confetti(SH.x,D3+4,SH.z,80);if(zsIn(6)){toast('Eingeparkt!',1);inc('ygpark');gain(20)}}}});
Object.assign(ZGO[6],{lx:0,lz:14.6});sBox(-1.6,1.6,14.4,14.8,D1,D1+3);

// ───────── Spiel 8: Statuenfangis ─────────
// D.k: Plätze der Fänger in D.r. Zustand 2 heisst erstarrt
const Y7R=[16.5,36.5],Y7M=new T.MeshStandardMaterial({color:'#aeb8c4',roughness:.8,emissive:'#223344',emissiveIntensity:.5});
const y7Pin=()=>{const g=makePenguin(2,COLS[0],0);g.traverse(o=>{if(o.isMesh)o.material=Y7M});if(g.u?.s)g.u.s.visible=false;const w=new T.Group();w.add(g);return w},y7Hum=i=>()=>{const r=rigB(BADH[[4,1,6][i]]);r.g.traverse(o=>{if(o.isMesh)o.material=Y7M});r.p[0].rotation.set(-2.6,0,.3);r.p[1].rotation.set(-1,0,-.9);r.p[2].rotation.x=.6;r.p[3].rotation.x=-.5;return r.g},y7Ring=()=>mesh(merge([[new T.TorusGeometry(.75,.06,8,36),'#ff3b4e',M4(0,.06,0,PI/2)],[new T.ConeGeometry(.2,.4,4),'#ff3b4e',M4(0,2.3,0,PI)]]),SHINY,false);
const y7F=(D,id)=>!!D.r&&D.k.includes(D.r.indexOf(id)),y7Start=i=>{const a=PI/2+(i-1.5)*.35;return[AX+cos(a)*26,AZ+sin(a)*26]};
const y7Los=()=>{ZS.st=1;P.mode=0;ZS.sz=now+2.5;SFX.up();puff(P.x,P.y+.7,P.z,20,3,3);toast('Frei! Zwei Sekunden Vorsprung.')};
zsNeu('Statuenfangis','Wer gefangen wird, erstarrt. Klapst eure Freunde frei!',106,12,'Bewegung ist Leben. Du lebst.',{gong:[AX+14,ACR,AZ+34.2,-PI/2+.38],kennt:()=>S.s.atl0,
 hin:i=>{const[x,z]=y7Start(i);return[x,ACR+5,z,PI]},nix:'Alle sind Kunst.',
 tick(dt,t,s,D){const an=t<ZSD[7]&&cam.position.y<-15&&hypot(cam.position.x-AX,cam.position.z-AZ)<90;
  if(zsIn(7)){if(P.mode<5){const d=hypot(P.x-AX,P.z-AZ);if(d>Y7R[1]){P.x=AX+(P.x-AX)*Y7R[1]/d;P.z=AZ+(P.z-AZ)*Y7R[1]/d}}
   ygStart(7,D,i=>{const f=y7F(D,NET.me);ZS.sz=now+2;const a=f?-PI/2:PI/2+(i-D.r.length/2)*.4,x=AX+cos(a)*27,z=AZ+sin(a)*27;ygSetz(x,z,atan2(AX-x,AZ-z),gl(x,z,ACR+1));toast(f?'Du fängst!':'Lauf!',1);toast(f?'Ein Klaps macht Statuen.':'Klaps erstarrte Freunde frei.')});
   if(ygAn(7)&&ZS.st===2){if(P.mode!==68){P.mode=68;ZS.fx=P.x;ZS.fz=P.z}if(avatar){avatar.visible=false;ygZeig('stich',y7Pin,P.x,P.y,P.z,P.yaw,scl())}}if(ZS.fin&&P.mode===68)P.mode=0;
   if(ygAn(7)&&y7F(D,NET.me))ygZeig('rgich',y7Ring,P.x,P.y,P.z,now*2)}
  if(an&&D.r)ygMit(7,r=>{if(r.zs.st===2){r.o.visible=false;ygZeig('st'+r.id,y7Pin,r.x,r.y,r.z,r.yaw,1.1)}else if(y7F(D,r.id))ygZeig('rg'+r.id,y7Ring,r.x,r.y,r.z,now*2)});
  if(ygLeit(7,t)){if(!D.r){if(t<.4)return;D.r=zsLeute(7).slice(0,ZSM[7]);const n=D.r.length,R=rng(floor(s.t0*100)%2147483647),c=Math.ceil(n/4);D.k=D.r.map((_,i)=>[i,R()]).sort((a,b)=>a[1]-b[1]).slice(0,c).map(a=>a[0]).sort((a,b)=>a-b);D.b=Array.from({length:clamp(3-(n-c),0,3)},(_,i)=>{const[x,z]=y7Start(i);return{x,y:ACR,z,yaw:0,sp:0,st:0}});return}
   const da=zsLeute(7),F=D.r.filter(id=>y7F(D,id)&&da.includes(id)),fo=F.map(zsOrt).filter(Boolean),L=D.r.filter(id=>!y7F(D,id)&&da.includes(id)),starr=[...L.filter(id=>zsSt(id)===2).map(id=>[id,zsOrt(id)]),...D.b.flatMap((b,i)=>b.st===2?[['b'+i,b]]:[])];
   for(const[i,b]of D.b.entries()){if(b.st===2){b.sp=0;continue}const nah=fo.reduce((m,o)=>min(m,hypot(o.x-b.x,o.z-b.z)),99),w=atan2(b.z-AZ,b.x-AX);let zi=null;
    if(nah>6)for(const[id,o]of starr){const df=fo.reduce((m,q)=>min(m,hypot(q.x-o.x,q.z-o.z)),99);if(df>7&&(!zi||hypot(o.x-b.x,o.z-b.z)<hypot(zi[1].x-b.x,zi[1].z-b.z)))zi=[id,o]}
    if(zi){if(ygLauf(b,zi[1].x,zi[1].z,4.1,dt)<1.5&&now>(b.cd||0)){b.cd=now+3;b.kl=now+.4;ygAct(7,'l',zi[0])}}
    else if(nah<13&&fo.length){const o=fo.reduce((m,q)=>hypot(q.x-b.x,q.z-b.z)<hypot(m.x-b.x,m.z-b.z)?q:m),wo=atan2(o.z-AZ,o.x-AX),s_=adiff(w,wo)>0?1:-1,a=w+s_*.35,r=27+sin(now*.7+i*2)*6;ygLauf(b,AX+cos(a)*r,AZ+sin(a)*r,nah<5?4.7:4,dt)}
    else{if(!(now<b.nt)){b.nt=now+2+Math.random()*3;b.zw=w+(Math.random()-.5)*1.1;b.zr=20+Math.random()*13}ygLauf(b,AX+cos(b.zw)*b.zr,AZ+sin(b.zw)*b.zr,2,dt)}
    const d=hypot(b.x-AX,b.z-AZ);if(d>Y7R[1]||d<Y7R[0]){const q=clamp(d,...Y7R)/(d||1);b.x=AX+(b.x-AX)*q;b.z=AZ+(b.z-AZ)*q}b.y=max(ACR-.5,gl(b.x,b.z,ACR+.6))}
   const alle=L.length+D.b.length;if(t>4&&(!F.length||t>ZSD[7]-6)){const l=[...L.filter(id=>zsSt(id)!==2),...D.b.flatMap((b,i)=>b.st?[]:['b'+i])];D.e=[l,l[0]||'']}else if(t>4&&starr.length>=alle)D.e=[F,F[0]]}
  if(an)D.b.forEach((b,i)=>{if(b.st===2&&!D.e)ygZeig('sb'+i,y7Hum(i),b.x,b.y,b.z,b.yaw);else zsFig(i,1,b.x,b.y,b.z,b.yaw,b.sp,{up:b.kl>now?1:0},dt)})},
 modi(){P.x=ZS.fx;P.z=ZS.fz;P.y=gl(P.x,P.z,P.y+.5);P.vx=P.vy=P.vz=P.sp=0;I.jp=I.dp=0},
 box:(t,D,r)=>{const n=D.b.filter(b=>b.st===2).length+D.r.filter(id=>!y7F(D,id)&&zsSt(id)===2).length;return(ZS.st===2?'Du bist Kunst. ':y7F(D,NET.me)?'Du fängst. ':'')+'Statuen '+n+'/'+(D.b.length+D.r.length-D.k.length)+' · '+r},
 slap0(){if(ZS.st!==2)return false;if(P.slapCd<=0){P.slapCd=.6;SFX.stone();toast('Stein klapst nicht.')}return true},
 hau(a,by,my,f){const D=zsD(7);if(a!==NET.me||my||typeof f==='string'||!ygAn(7)||!D.r.includes(by))return false;if(ZS.st===2){if(!y7F(D,by))y7Los();return true}if(y7F(D,by)&&!y7F(D,NET.me)){if(now>ZS.sz){ZS.st=2;ZS.fx=P.x;ZS.fz=P.z;P.mode=68;SFX.stone();shake=max(shake,.35);inc('ygstat');toast('Erstarrt!',1)}return true}return false},
 hit(vor){if(!ygAn(7)||ZS.st!==1)return false;const D=zsD(7),f=y7F(D,NET.me);for(let i=0;i<D.b.length;i++){const b=D.b[i];if((b.st===2)!==f&&vor(b.x,b.z,2.5)){SFX.slap();ygAct(7,f?'f':'l','b'+i);gain(6);return true}}return false},
 ev(k,by,my,a){const D=zsD(7);if(typeof a!=='string')return;if(/^b\d$/.test(a)){const b=D.b[+a[1]];if(!b)return;if(k==='f'){b.st=2;sfxAt('stone',b.x,b.z,50);puff(b.x,b.y+1,b.z,16,2,3)}else{b.st=0;sfxAt('zschrei',b.x,b.z,50);if(my&&!/^b/.test(NET.me))inc('ygfrei')}}else if(k==='l'&&a===NET.me&&ZS.st===2&&ygAn(7))y7Los()}});

// ───────── Spiel 9: Seilschaft ─────────
// Immer zwei an einem Seil. D.b[0] ist Seilgefährte, wenn jemand übrig bleibt, die anderen beiden sind die Gegner. D.k: Fortschritt der Figuren
const Y8S=PST[0].s.map(([a,b])=>bw(a,b)),Y8E=Y8S.length-5,y8Y=(x,z)=>gl(x,z,400),y8Pkt=(k,q=0)=>{const i=clamp(floor(k),0,Y8S.length-2),f=clamp(k-i,0,1),a=Y8S[i],b=Y8S[i+1],dx=b[0]-a[0],dz=b[1]-a[1],l=hypot(dx,dz)||1;return[lerp(a[0],b[0],f)-dz/l*q,lerp(a[1],b[1],f)+dx/l*q,atan2(dx,dz)]};
const y8Fort=(s,id,o)=>{s.pr??={};const v=s.pr[id]??3;let b=v,bd=1e9;for(let i=max(0,floor(v)-14);i<=min(Y8S.length-1,v+14);i++){const d=hypot(Y8S[i][0]-o.x,Y8S[i][1]-o.z);if(d<bd){bd=d;b=i}}s.pd=bd;return s.pr[id]=b};
// Seile: Liste von Teams aus Kennungen
const y8Teams=D=>{const T_=[],da=zsLeute(8);for(let i=0;i<D.r.length;i+=2){const l=[D.r[i],D.r[i+1]||'b0'].filter(id=>id==='b0'||da.includes(id));if(l.length&&l[0]!=='b0')T_.push(l)}if(D.b.length>1)T_.push(['b1','b2']);return T_},y8Mein=D=>y8Teams(D).find(l=>l.includes(NET.me)),y8Ort=(D,id)=>/^b\d$/.test(id)?D.b[+id[1]]:zsOrt(id);
const Y8W=Array.from({length:9},(_,i)=>[16+i*11,(wRnd(i*3.7+9)-.5)*11]),y8Mann=()=>mesh(merge([[sph(16,12),'#fff',M4(0,.45,0,0,0,0,.55,.5,.55)],[sph(14,10),'#fff',M4(0,1.15,0,0,0,0,.4)],[sph(12,9),'#fff',M4(0,1.68,0,0,0,0,.28)],[new T.ConeGeometry(.06,.34,8),'#ff7a1a',M4(0,1.68,.36,PI/2)],[cyl(.2,.2,.3,14),'#1a1d2e',M4(0,2,0)],[cyl(.32,.32,.04,16),'#1a1d2e',M4(0,1.86,0)]]),SHINY),y8Seil=()=>{const m=mesh(cyl(.035,.035,1,6),new T.MeshStandardMaterial({color:'#e8b545',roughness:.9}),false);m.userData.s=1;return m},y8Ski=()=>mesh(GEARB[1],SHINY),y8Tor=()=>mesh(merge([...[-1,1].map(s=>[cyl(.12,.12,4.4,10),'#e8364f',M4(s*7,2.2,0)]),[RBX(14,1.1,.14),'#5a6fd0',M4(0,4.2,0)],...Array.from({length:10},(_,i)=>[RBX(.7,.3,.16),i%2?'#fff':'#1a1d2e',M4(-6.3+i*1.4,3.75,0)])]),SHINY);
zsNeu('Seilschaft','Zu zweit am Seil ins Ziel. Fällt einer, fallen alle.',96,8,'Als Erste unten. Und noch verbunden.',{gong:[...(([x,z])=>[x,HB(x,z),z])(bw(253,20)),0],kennt:()=>S.s.berg,
 hin:i=>{const[x,z,w]=y8Pkt(2,(i-1.5)*1.6);return[x,y8Y(x,z)+4,z,w]},nix:'Niemand kam an. Das Seil schon.',
 tick(dt,t,s,D){const an=t<ZSD[8]&&hypot(cam.position.x-BGX-150,cam.position.z-BGZ)<260;if(!an&&!zsIn(8))return;s.wm??={};
  {const[x,z,w]=y8Pkt(Y8E);if(an)ygZeig('ziel',y8Tor,x,y8Y(x,z)-.3,z,w)}if(an)Y8W.forEach(([k,q],i)=>{if(s.wm[i]&&now-s.wm[i]<6)return;const[x,z,w]=y8Pkt(k,q);ygZeig('sm'+i,y8Mann,x,y8Y(x,z)-.05,z,w+PI)});
  if(zsIn(8)&&!ZS.fin){if(ZS.st===0&&t<0){const[x,z]=y8Pkt(2);if(hypot(P.x-x,P.z-z)>7&&P.mode<4){P.x=lerp(P.x,x,.2);P.z=lerp(P.z,z,.2)}}
   ygStart(8,D,i=>{const[x,z,w]=y8Pkt(4-(i%2)*1.2,((i>>1)-1)*3.4+(i%2)*1.1);ygSetz(x,z,w,y8Y(x,z));mountG(1);P.vx=sin(w)*3;P.vz=cos(w)*3;ZS.xc=now+2;ZS.vm=19;toast('Angeseilt mit '+zsWer(y8Mein(D)?.find(id=>id!==NET.me)||'b0'))});
   if(ygAn(8)&&ZS.st===1){const T_=y8Mein(D),o=T_&&T_[1]&&y8Ort(D,T_.find(id=>id!==NET.me)),m=P.mode;
    if(P.kd!==1&&(m===0||m===1)&&now>ZS.xc-2)mountG(1);
    if(ZS.vm!==2&&m===2&&now>ZS.xc){ZS.xc=now+3.2;ygAct(8,'x',-1)}ZS.vm=m;
    if(m===19)for(const[i,[k,q]]of Y8W.entries()){if(s.wm[i]&&now-s.wm[i]<6)continue;const[x,z]=y8Pkt(k,q);if(hypot(P.x-x,P.z-z)<1.05){s.wm[i]=now;puff(x,P.y+1,z,50,6,6);ZS.xc=now+3.2;ZS.vm=2;crash(9);ygAct(8,'x',i);toast(pick(['Schneemann übersehen.','Der Schneemann hatte Vortritt.']));break}}
    if(o&&(m===19||m===4)){const dx=o.x-P.x,dz=o.z-P.z,d=hypot(dx,dz)||1;if(d>7){const f=min(14,(d-7)*2.6)*dt;P.vx+=dx/d*f;P.vz+=dz/d*f;if(d>18&&d<60){P.x+=dx/d*(d-18)*min(1,dt*4);P.z+=dz/d*(d-18)*min(1,dt*4)}}}
    y8Fort(s,NET.me,P);if(s.pd>38&&P.mode!==4){const[x,z,w]=y8Pkt(s.pr[NET.me]);ygSetz(x,z,w,y8Y(x,z));mountG(1);toast('Zurück auf die Piste. Das Seil bestand darauf.')}ZS.val=s.pr[NET.me]}}
  if(ygLeit(8,t)){if(!D.r){if(t<.4)return;D.r=zsLeute(8).slice(0,ZSM[8]);const n=D.r.length;D.b=(n>2?n%2?[0]:[]:[0,1,2]).map(i=>({x:0,y:0,z:0,yaw:0,sp:0,st:0}));D.k=[3,4,2.8]}
   D.b.forEach((b,i)=>{const T_=y8Teams(D),mit=i===0?T_.find(l=>l[1]==='b0'):null;if(i===0&&!mit){b.x=0;return}b.v??=0;b.nf??=now+7+Math.random()*7;const ziel=i?11.2:(()=>{const o=zsOrt(mit[0]);if(!o)return 0;y8Fort(s,mit[0],o);return clamp(6+(s.pr[mit[0]]-D.k[0]-1)*4,1.5,22)})();
     if(b.st){b.v*=exp(-dt*2.4);if(now>b.auf)b.st=0}else{b.v=lerp(b.v,ziel,min(1,dt*(i?1:3)));if(now>b.nf){b.nf=now+9+Math.random()*8;if(D.k[i]<Y8E-6&&Math.random()<(i?.6:.45)){ygAct(8,'x',-2-i);b.st=1;b.auf=now+1.7}}}
     D.k[i]=min(Y8S.length-2,D.k[i]+b.v*dt/2);const q=(i-1)*2.6+sin(D.k[i]*.35+i)*2.4,[x,z,w]=y8Pkt(D.k[i],q);b.x=x;b.z=z;b.y=y8Y(x,z);b.yaw=w+cos(D.k[i]*.35+i)*.3;b.sp=b.v});
   const F=T_=>min(...T_.map(id=>/^b\d$/.test(id)?D.k[+id[1]]:(o=>o?y8Fort(s,id,o):0)(zsOrt(id)))),L=y8Teams(D).map(T_=>[T_,F(T_)]).sort((a,b)=>b[1]-a[1]);if(t>3&&L[0]&&(L[0][1]>=Y8E||t>ZSD[8]-6))D.e=[L[0][0],L[0][0].find(id=>!/^b\d$/.test(id))||'']}
  if(an&&D.r){D.b.forEach((b,i)=>{if(!b.x)return;const o=zsFig(i,1,b.x,b.y,b.z,b.yaw,0,b.st?{lie:1}:{ru:1},dt);if(!b.st)ygZeig('ski'+i,y8Ski,o.x,o.y+.02,o.z,o.yaw,1.25)});
   for(const[i,T_]of y8Teams(D).entries()){const q=id=>/^b\d$/.test(id)?D.b[+id[1]]?.x&&ZFI[+id[1]]:zsOrt(id),a=q(T_[0]),b=T_[1]&&q(T_[1]);if(!a||!b||!b.x)continue;const d=hypot(a.x-b.x,a.y-b.y,a.z-b.z);if(d>60||d<.1)continue;const m=ygZeig('seil'+i,y8Seil,(a.x+b.x)/2,(a.y+b.y)/2+.75,(a.z+b.z)/2);m.scale.set(1,d,1);m.quaternion.setFromUnitVectors(Y8O,Y8V.set(b.x-a.x,b.y-a.y,b.z-a.z).normalize())}}},
 raus(){P.kd=0;P.rl=null;P.rsm=0},ende(){P.vx*=.4;P.vz*=.4},
 box:(t,D,r)=>{const s=ZSA[8],T_=y8Teams(D).map(l=>[l,min(...l.map(id=>/^b\d$/.test(id)?D.k[+id[1]]:id===NET.me?ZS.val:zsVal(id)))]).sort((a,b)=>b[1]-a[1]);return'Seil '+(T_.findIndex(q=>q[0].includes(NET.me))+1)+' von '+T_.length+' · noch '+max(0,round((Y8E-ZS.val)*2))+' m · '+r},
 ev(k,by,my,a){const s=ZSA[8],D=zsD(8);if(k!=='x'||!D.r)return;const i=num(a,-4,8)|0;if(i>=0){(s.wm??={})[i]=now}const id=i<-1?'b'+(-2-i):by,T_=y8Teams(D).find(l=>l.includes(id));if(!T_)return;const L=zsIn(8)&&zsLeit(8);
  if(L)for(const q of T_)if(/^b\d$/.test(q)){const b=D.b[+q[1]];if(b){b.st=1;b.auf=now+1.7}}const o=y8Ort(D,id);if(o)sfxAt('zschrei',o.x,o.z,70);
  if(T_.includes(NET.me)&&id!==NET.me&&ygAn(8)&&now>ZS.xc&&P.kd){ZS.xc=now+3.2;ZS.vm=2;crash(7);inc('ygseil');toast(zsWer(id)+' fällt. Du auch.')}}});
const Y8O=new V3(0,1,0),Y8V=new V3();

// ───────── Spiel 10: Geldkoffer ─────────
// D.k: [Träger (Platz in r, ab 100 Figur, -1 liegt), x, z, Zähler, Punkte je Platz (8), Punkte je Figur (3)]
const Y9={x0:-40,x1:36,z0:263,z1:285.6},Y9S=['Nicht so schnell!','Ich bin kitzlig!','Ich gehöre dem Don!','Hier drin ist es dunkel!','Ich nehme auch Münzen!'];
const y9K=()=>mesh(merge([[RBX(.95,.66,.3),'#a7b0c0',M4(0,.36,0)],[RBX(.97,.05,.32),'#5d6785',M4(0,.42,0)],[new T.TorusGeometry(.15,.035,8,16,PI),'#1a1d2e',M4(0,.68,0)],...[-1,1].map(s=>[RBX(.1,.12,.04),'#ffd23d',M4(s*.3,.44,.16)]),[RBX(.4,.02,.22),'#6fbf73',M4(.2,.7,.02,0,.2,.2)]]),SHINY);
const y9Id=(D,k)=>k<0?null:k>99?'b'+(k-100):D.r[k],y9Pl=(D,id)=>/^b\d$/.test(id)?100+ +id[1]:D.r.indexOf(id),y9Pkt=(D,k)=>k>99?12+k-100:4+k;
zsNeu('Geldkoffer','Wer den Koffer hat, sammelt Punkte. Klaps ihn weg!',106,8,'Der Koffer gehört dir. Moralisch.',{gong:[-31,HS(-31,287.2),287.2,-PI/2],kennt:()=>S.s.strand,
 hin:i=>[-4+cos(i*2.1)*4,PRY+9,279+sin(i*2.1)*3,PI/2],
 tick(dt,t,s,D){const an=t<ZSD[9]&&hypot(cam.position.x,cam.position.z-278)<150,k=D.k;if(zsIn(9)){ygRand(Y9.x0,Y9.x1,Y9.z0,Y9.z1);ygStart(9,D,i=>{const a=i*TAU/max(4,D.r.length);ygSetz(-2+cos(a)*9,274+sin(a)*8,atan2(-cos(a),-sin(a)))})}
  if(ygLeit(9,t)){if(!D.r){if(t<.4)return;D.r=zsLeute(9).slice(0,ZSM[9]);D.b=Array.from({length:clamp(4-D.r.length,0,3)},(_,i)=>({x:-14+i*11,y:PRY,z:283,yaw:PI,sp:0,st:0}));D.k=[-1,-2,274,0,...Array(11).fill(0)];return}
   const id=y9Id(D,k[0]),tr=id&&(/^b/.test(id)?D.b[+id[1]]:zsLeute(9).includes(id)?zsOrt(id):null),nimm=(q)=>{k[0]=y9Pl(D,q);k[3]++;s.im=now+1.6;ygAct(9,'n',q)};s.nimm=nimm;
   if(k[0]>=0&&!tr)k[0]=-1;if(tr){k[1]=tr.x;k[2]=tr.z;k[y9Pkt(D,k[0])]+=dt}else for(const q of zvAlle(D)){const o=/^b/.test(q)?D.b[+q[1]]:zsOrt(q);if(o&&t>1.2&&hypot(o.x-k[1],o.z-k[2])<1.3){nimm(q);break}}
   D.b.forEach((b,i)=>{b.cd??=now+3+i;const mein=k[0]===100+i;if(mein){if(!(now<b.nt)||hypot(b.x-b.tx,b.z-b.tz)<1){b.nt=now+2.2;let m=-1;for(let j=0;j<6;j++){const x=lerp(Y9.x0+3,Y9.x1-3,Math.random()),z=lerp(Y9.z0+2,Y9.z1-2,Math.random()),v=min(...zvAlle(D).filter(q=>q!=='b'+i).map(q=>{const o=/^b/.test(q)?D.b[+q[1]]:zsOrt(q);return o?hypot(o.x-x,o.z-z):99}));if(v>m){m=v;b.tx=x;b.tz=z}}}ygLauf(b,b.tx,b.tz,3.9,dt)}
     else{const d=ygLauf(b,k[1]+(i-1)*.5,k[2],now<b.cd?1.6:4.3,dt);if(tr&&d<1.5&&now>b.cd&&now>(s.im||0)){b.cd=now+4+Math.random()*3;b.kl=now+.4;if(!/^b/.test(id)){const dx=tr.x-b.x,dz=tr.z-b.z,l=hypot(dx,dz)||1;act('slap',id,r2(dx/l),r2(dz/l),5,zsWer('b'+i))}nimm('b'+i)}}
     b.x=clamp(b.x,Y9.x0,Y9.x1);b.z=clamp(b.z,Y9.z0,Y9.z1);b.y=HS(b.x,b.z)});
   const A=zvAlle(D).map(q=>[q,k[y9Pkt(D,y9Pl(D,q))]]).sort((a,b)=>b[1]-a[1]);if(A[0][1]>=40||t>ZSD[9]-6)D.e=[[A[0][0]],A[0][0]]}
  if(D.r&&k.length){const id=y9Id(D,k[0]),o=id&&(id===NET.me?P:/^b/.test(id)?D.b[+id[1]]:remotes.get(id));let x=k[1],y=HS(k[1],k[2])+.1+abs(sin(now*3))*.15,z=k[2],w=now;if(o){const h=/^b/.test(id)?[.55,.75]:[0,1.3*(o===P?scl():1.1)];x=o.x+sin(o.yaw)*h[0];y=o.y+h[1];z=o.z+cos(o.yaw)*h[0];w=o.yaw+sin(now*9)*.1;if(an&&Math.random()<dt*5)confetti(x,y+.4,z,1,1.5);if(an&&now>(s.sg||0)){s.sg=now+7+Math.random()*5;sag_({x,y:y-.8,z},pick(Y9S),2.2)}}if(an&&t<ZSD[9]-1)ygZeig('koff',y9K,x,y,z,w,1.1);
   if(ygAn(9)&&id===NET.me&&P.mode<3){P.x-=P.vx*dt*.16;P.z-=P.vz*dt*.16}}
  if(an)D.b.forEach((b,i)=>zsFig(i,i?1:0,b.x,b.y,b.z,b.yaw,b.sp,{up:b.kl>now?1:0,ru:k[0]===100+i?1:0},dt))},
 box:(t,D,r)=>{const k=D.k,p=D.r.includes(NET.me)?floor(k[y9Pkt(D,D.r.indexOf(NET.me))]||0):0,A=max(0,...k.slice(4));return(y9Id(D,k[0])===NET.me?'Du hast ihn! ':'')+'Du '+p+' · Bester '+floor(A)+' von 40 · '+r},
 hit(vor){if(!ygAn(9))return false;const D=zsD(9),k=D.k;if(k[0]<100)return false;const b=D.b[k[0]-100];if(!b||!vor(b.x,b.z,2.5))return false;SFX.slap();shake=max(shake,.15);gain(4);ygAct(9,'s');return true},
 // Der Klaps an einen Mitspieler nimmt ihm den Koffer. Entschieden wird bei der Leitung
 hau(a,by,my,f){const D=zsD(9),s=ZSA[9];if(typeof f==='string'||!ygAn(9)||!zsLeit(9)||!D.r.includes(by)||y9Id(D,D.k[0])!==a||now<(s.im||0))return false;s.nimm?.(by);return false},
 ev(k,by,my,a){const s=ZSA[9],D=zsD(9);if(k==='s'){if(zsIn(9)&&zsLeit(9)&&!D.e&&D.k[0]>99&&D.r?.includes(by)&&now>(s.im||0))s.nimm?.(by)}
  else if(k==='n'&&typeof a==='string'&&D.r){D.k[0]=y9Pl(D,a);if(D.k[0]<0)return;const o=/^b/.test(a)?D.b[+a[1]]:zsOrt(a);if(o){sfxAt('kasse',o.x,o.z,60);puff(o.x,o.y+1,o.z,14,3,3)}if(zsIn(9)){if(a===NET.me){toast('Koffer!',1);inc('ygkoff')}else toast(zsWer(a)+' hat den Koffer.')}}}});
