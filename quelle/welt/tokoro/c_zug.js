// ═════════ Punkt-Express, Rohrpost für Verspätete, Nudelrinne, Flugzeug am Steg, Stosszeit und Blütensturm ═════════
Object.assign(SFX,{
 tzbim:()=>{for(const[i,f]of[784,988,1175,1568].entries())tone(f,f,.22,.2,'sine',i*.13,.005)},
 tzrohr:()=>{hiss(240,.5,.7,1.200,3200,0,.02);tone(70,420,.35,.4,'sine',0,.01);tone(1300,1900,.06,.14,'triangle',.3,.002)},
 tzschiene:()=>{hiss(420,.8,.2,.8,520,0,.25);for(const a of[.05,.17,.55,.67])tone(150,90,.05,.16,'triangle',a,.002)},
 tznudel:()=>{hiss(520,.35,.35,2,1500,0,.08);tone(210,320,.18,.16,'sine',.05,.02)},
 tzstab:()=>{tone(1450,1250,.04,.26,'triangle',0,.001);tone(1150,1000,.05,.2,'triangle',.06,.001)}});
// ───────── Fahrplan: Umlauf 90 s, drei Halte zu 8 s, 4 s Anfahren und Bremsen ─────────
const TZN=4,TZA=9.300,TZD=3.720,TZHS=[...TSTA].sort((a,b)=>a.s-b.s),TZV_=TGU/54;
const TZPL=[];{let t=0;TZHS.forEach((st,i)=>{const n=TZHS[(i+1)%3],D=(n.s-st.s+TGU)%TGU,T_=D/TZV_+4;TZPL.push({st,n,a:t,D,T:T_});t+=8+T_})}
/** Zug zur Zeit t: {s: Strecke der Mitte, v, st: Bahnhof (Halt oder nächster), halt: Rest des Halts, an: Sekunden bis zur Ankunft} */
const tzPlan=t=>{t=((t%90)+90)%90;let p=TZPL[0];for(const q of TZPL)if(t>=q.a)p=q;const e=t-p.a;if(e<8)return{s:p.st.s,v:0,st:p.st,halt:8-e,an:0};const u=e-8,T_=p.T,a=TZV_/4;let d,v;if(u<4){d=a*u*u/2;v=a*u}else if(u<T_-4){d=2*TZV_+(u-4)*TZV_;v=TZV_}else{const r=T_-u;d=p.D-a*r*r/2;v=a*r}return{s:p.st.s+d,v,st:p.n,halt:0,an:T_-u}};
// Verspätung: drei Sekunden, sanft hinein und wieder heraus
const tzSpaet=()=>{const e=tEreig(0);return e?3*(sst(0,8,e.t)-sst(e.d-9,e.d,e.t)):0},tzUhr=()=>ck()-tzSpaet();
let tzZ=tzPlan(0),tzW=[],tzBody=null,tzNase=null,tzTuer=null,tzM=null,tzKlar=null,tzRing=null,tzO=0,tzAn=0,tzHalt=null,tzRad=0;
const tzWagen=()=>{for(let c=0;c<TZN;c++){const[x,y,z,w,n]=tGleis(tzZ.s+(1.500-c)*TZA);tzW[c]={x,y,z,w,n,c:cos(w),s:sin(w)}}};
// Ort im Wagen → örtlich auf der Insel. u: quer, v: längs
const tzOrt=(c,u,v,h)=>{const q=tzW[c];return[q.x+u*q.c+v*q.s,q.y+h+tan_(q.n)*v,q.z-u*q.s+v*q.c]},tan_=a=>sin(a)/cos(a),tzLok=(c,X,Z)=>{const q=tzW[c],a=X-q.x,b=Z-q.z;return[a*q.c-b*q.s,a*q.s+b*q.c]};
const tzFG=[];{const r=rng(90);for(let c=0;c<TZN;c++)for(const s of[-1,1])for(const v of[-3.300,-2.350,2.350,3.300])if(r()<.62)tzFG.push({i:tzFG.length,c,s,v,t:tzFG.length%5,ph:r()*9,fl:-99})}
const TZSP=['Pst! Ruhewagen.','Ich fahre seit vier Tagen im Kreis. Pünktlich.','Bitte nicht klapsen, während sich der Zug bewegt.','Das war mein Schlafohr!','Nächster Halt: derselbe wie vorhin.'];
const tzLeut=()=>[1,4,7,10,12].map(q=>({...leutG(q),f:mGrob(TRACHT[q%10][0],TRACHT[q%10][1])}));
function*tzBauZug(g){
 const W='#f7f8fb',R='#d8322f',N='#26304a',G='#9aa2b8';
 const body=kGeo(()=>{kBox(0,.2,0,2.100,.7,8,N,0);kBox(0,.88,0,2.800,.12,8.700,G,0);for(const s of[-1,1]){for(const e of[-1,1]){kBox(s*1.360,1,e*2.750,.1,.95,3.200,W,0);kBox(s*1.375,1.550,e*2.750,.1,.18,3.200,R,0);for(const z of[1.240,2.800,4.240])kBox(s*1.360,1.950,e*z,.1,1,.16,W,0);kBox(s*1,1,e*2.850,.62,.46,2.700,'#2f5fa8',0);kBox(s*1.270,1.460,e*2.850,.12,.5,2.700,'#2f5fa8',0)}kBox(s*1.360,2.900,0,.12,.62,8.700,W,0);kBox(s*.6,3.420,0,.1,.05,8,hdr(2.400,2.200,1.900),0);for(const z of[-2.300,0,2.300])kP('tor 10 .16',M4(s*.62,2.720,z,PI/2,0,0,.1),'#ffc22e')}
  kBox(0,3.480,0,2.700,.16,8.700,W,0);kBox(0,3.620,0,2.200,.1,8.500,'#e6e9f1',0);kBox(0,3.700,0,1,.06,2.200,G,0);for(const e of[-1,1])for(const s of[-1,1]){kBox(s*1.030,1,e*4.330,.62,2.500,.1,W,0);kP('cyl 12 1',M4(s*.9,.3,e*2.900,0,0,PI/2,.32,.14,.32),'#14182b')}kBox(0,.95,0,1.700,.1,9.300,N,0)});
 yield .1;
 const nase=merge([[LOFT([[-.1,2.800,2.640,0],[.7,2.700,2.560,-.04],[1.700,2.100,2,-.2],[2.500,1.100,1.100,-.45],[2.800,.2,.2,-.55]],22),p=>p.y>.35&&p.y<1.050&&p.z>.5?'#141b30':p.y<-.8?R:W,M4(0,2.280,0)],[sph(14,8),R,M4(0,1.900,2.560,0,0,0,.34,.34,.18)],...[-1,1].map(s=>[sph(10,6),hdr(3,2.700,2.100),M4(s*.62,1.650,2.120,0,0,0,.17,.13,.12)])]);
 const mk=(q,m,n)=>{const o=new T.InstancedMesh(q,m,n);o.frustumCulled=false;o.castShadow=o.receiveShadow=true;g.add(o);return o};
 tzBody=mk(body,SHINY,TZN);tzNase=mk(nase,SHINY,2);tzTuer=mk(merge([[RBX(.07,1.850,1.180),W,M4(0,1.930,0)],[RBX(.09,.7,.8),'#22304f',M4(0,2.300,0)],[RBX(.09,.16,1.180),R,M4(0,1.550,0)]]),SHINY,TZN*4);
 tzM=menge(g,tzLeut(),14);yield .25;
 // Uhr mit Hundertsteln: eine Fläche pro Bahnhof und Seite, die Textur zeigt immer den nächsten Bahnhof
 const k=document.createElement('canvas');k.width=384;k.height=96;const tx=new T.CanvasTexture(k);tx.colorSpace=T.SRGBColorSpace;const m=new T.MeshStandardMaterial({map:tx,emissive:'#fff',emissiveMap:tx,emissiveIntensity:.7,roughness:.6});tzKlar={k,x:k.getContext('2d'),tx,t:0,l:''};
 const pg=new T.PlaneGeometry(2.800,.7);for(const st of TSTA){const p=tNeben(st,5.500,3.700);for(const e of[0,PI]){const o=new T.Mesh(pg,m);o.position.set(TX+p[0]+sin(p[3]+e)*.09,p[1]+2.900,p[2]+cos(p[3]+e)*.09);o.rotation.y=p[3]+e;g.add(o)}}
 bau(()=>{for(const st of TSTA){const p=tNeben(st,5.500,3.700);kFrame(TX+p[0],p[1],p[2],p[3]);kBox(0,2.480,0,3,.84,.16,'#14182b',0);for(const s of[-1,1])kBox(s*1.200,3.250,0,.06,.4,.06,'#14182b',0)}},tM,g);
 // Zielring der Rohrpost
 tzRing=new T.Mesh(new T.TorusGeometry(1,.09,8,30),new T.MeshBasicMaterial({color:'#fff',depthTest:false,transparent:true,fog:false}));tzRing.renderOrder=9;tzRing.visible=false;g.add(tzRing);yield .3;
}
const tzKr=(()=>{let b=0,m=1e9,y=0,w=0;for(const p of TNP)for(const q of TGL){const d=hypot(p.x-q.x,p.z-q.z);if(d<m){m=d;b=q.s;y=p.y;w=p}}return{s:b,y,x:w.x,z:w.z}})();
const tzRein=(c,u,v,d)=>{P.zt={c,u,v,d,h:0,vh:0,l:0,t:0,w:tzW[c].w,k:0};P.mode=75;P.vx=P.vy=P.vz=P.sp=0;P.pitch=P.roll=0;P.okx=undefined};
function tzAb(vx,vy,vz,p){const q=tzW[P.zt?.c||0],v=tzZ.v;P.zt=null;P.mode=0;toAir(p||0);P.vx=q.s*v+vx;P.vz=q.c*v+vz;P.vy=vy;P.tzS=now+.8}
TMODI[75]=(dt,wx,wz,mv)=>{const z=P.zt;if(!z){P.mode=0;return}const q=tzW[z.c],v=(z.d?3.600:3)*mv*(z.l?.35:1);z.t+=dt;
 if(mv){z.u+=(wx*q.c-wz*q.s)*v*dt;z.v+=(wx*q.s+wz*q.c)*v*dt;P.yaw+=adiff(atan2(wx,wz),P.yaw)*min(1,dt*10)}P.yaw+=adiff(q.w,z.w);z.w=q.w;P.sp=v;
 // Von Wagen zu Wagen
 if(z.v>TZA/2&&z.c>0){z.c--;z.v-=TZA;z.w=tzW[z.c].w}else if(z.v<-TZA/2&&z.c<TZN-1){z.c++;z.v+=TZA;z.w=tzW[z.c].w}
 const vorn=z.c===0?z.d?4.600:3.900:9,hint=z.c===TZN-1?z.d?-4.600:-3.900:-9;
 if(z.d){
  if(z.h>0||z.vh>0){z.vh-=17*dt;z.h+=z.vh*dt;if(z.h<=0){z.h=0;z.vh=0;SFX.tapp()}}else if(I.jp){z.vh=6;z.l=0;SFX.jump()}else if(I.dp){z.l=z.l?0:1;SFX.swing()}
  if(abs(z.u)>1.450||z.v>vorn||z.v<hint){const s=sign(z.u)||1;tzAb(q.c*s*3*(abs(z.u)>1.450),3,-q.s*s*3*(abs(z.u)>1.450));toast('Unterwegs ausgestiegen. Das ist nicht vorgesehen.');return}
  if(tzZ.v>3&&z.t>3&&!z.z){z.z=1;inc('jkdach');gain(15);if((S.s.jkdach|0)<2)toast('Auf dem Dach fährt man gratis. Bauch-Taste: hinlegen')}
  const ds=((tzZ.s+(1.500-z.c)*TZA+z.v-tzKr.s+TGU*1.500)%TGU)-TGU/2;if(ds>-46&&ds<-38&&tzZ.v>3&&!(z.wn>now)){z.wn=now+20;SFX.piepst();toast('Nudel voraus! Hinlegen!',1)}
  if(abs(ds)<.9&&!z.l&&z.h<1.600&&tzZ.v>3){SFX.slap();SFX.tznudel();puff(P.x,P.y+1,P.z,24,3,3);inc('jkhaeng');tzAb(-q.s*(tzZ.v+6),6,-q.c*(tzZ.v+6),1);toast('Die Nudel hat Vorfahrt.',1);return}
 }else{z.v=clamp(z.v,hint,vorn);const e=tzZ.st.e,auf=tzZ.halt>.6&&tzZ.halt<7.400;
  if(auf&&abs(z.v)<1.150&&z.u*e>.98){const p=tzOrt(z.c,e*2.300,z.v,1);P.x=TX+p[0];P.z=p[2];P.y=p[1];P.zt=null;P.mode=0;P.tzS=now+1.200;return}
  z.u=clamp(z.u,-1,1);if(abs(z.v)>1.450)z.u=clamp(z.u,-.5,.5);
  if(z.h>0||z.vh>0){z.vh-=17*dt;z.h=max(0,z.h+z.vh*dt);if(!z.h)z.vh=0;if(z.h>1.200){z.h=1.200;z.vh=-1;SFX.klick()}}else if(I.jp){z.vh=5;SFX.jump()}}
 const p=tzOrt(z.c,z.u,z.v,(z.d?TZD:1)+z.h);P.x=TX+p[0];P.y=p[1];P.z=p[2];P.pitch=lerp(P.pitch,z.d&&z.l?1.350:0,1-exp(-dt*12));P.roll=0};
TKAM[75]=()=>P.zt?.d?9:4.600;
TKLM[75]=()=>{const z=P.zt;if(!z)return;let b=null,m=2.700;
 for(const r of remotes.values()){const a=r.mode===75&&tNetz(r,TZI);if(Array.isArray(a)&&hypot(r.x-P.x,r.z-P.z)<2.200&&abs(r.y-P.y)<1.500){tAct('tzst',r.id,r2(sin(P.yaw)),r2(cos(P.yaw)));SFX.slap();gain(5);return}}
 if(z.d){puff(P.x,P.y+.2,P.z,8,2,2);return}for(const o of tzFG)if(o.c===z.c&&now-o.fl>2.500){const d=hypot(o.s-z.u,o.v-z.v);if(d<m){m=d;b=o}}if(b){tAct('tzfg',b.i);gain(4);inc('jkfahrg');kette('Fahrgast')}};
TEV.tzfg=(by,my,i)=>{const o=tzFG[num(i,0,tzFG.length-1)|0];if(now-o.fl<2)return;o.fl=now;const p=tzOrt(o.c,o.s*.95,o.v,1.500);sfxAt('slap',TX+p[0],p[2],40);sfxAt('squawk',TX+p[0],p[2],40);if(P.mode===75&&!P.zt?.d&&P.zt?.c===o.c)sag_({get x(){return TX+tzOrt(o.c,o.s*.95,o.v,1)[0]},get y(){return tzOrt(o.c,0,o.v,.6)[1]},get z(){return tzOrt(o.c,o.s*.95,o.v,1)[2]}},pick(TZSP),2.100)};
TEV.tzst=(by,my,id,a,b)=>{if(id!==NET.me||P.mode!==75||!P.zt)return;SFX.squawk();a=num(a,-1,1);b=num(b,-1,1);if(P.zt.d)tzAb(a*8,5,b*8,1);else P.zt.vh=5};
const TZI=TNETZ.length;TNETZ.push(()=>P.mode===75&&P.zt?[P.zt.c,r2(P.zt.u),r2(P.zt.v),P.zt.d?1:0,r2(P.zt.h)]:0);
TCTX.immer={...TCTX.immer,75:1,76:1};
TCTX.push((x,z)=>{if(P.mode!==75||!P.zt)return null;const q=P.zt;if(q.d)return{t:'tzin',l:'Hineinklettern',f:()=>{q.d=0;q.h=q.vh=q.l=0;q.u=clamp(q.u,-.5,.5);q.v=clamp(q.v,-3.500,3.500);P.pitch=0;SFX.gate()}};
 if(tzZ.halt>.6)return{t:'tzaus',l:'Aussteigen',f:()=>{const e=tzZ.st.e,p=tzOrt(q.c,e*2.500,0,1.050);P.zt=null;P.mode=0;P.x=TX+p[0];P.y=p[1];P.z=p[2];P.tzS=now+1.200;SFX.gate()}};
 return{t:'tzdach',l:'Aufs Dach klettern',f:()=>{q.d=1;q.h=0;q.vh=0;q.t=0;SFX.jump()}}});
// ───────── Rohrpost ─────────
const tzZielt=()=>{const p=tzOrt(TZN-1,0,0,TZD),a=atan2(p[0]+TX-P.x,p[2]-P.z);return{p,d:hypot(p[0]+TX-P.x,p[2]-P.z),a:adiff(a,P.yaw)}};
TCTX.push((x,z)=>{if(P.mode===76)return{t:'tzschuss',l:'Abschiessen',f:tzSchuss};if(P.mode>1)return null;for(const[i,r]of TROH.entries())if(tNah(r[0]+sin(r[3])*.6,r[2]+cos(r[3])*.6,r[1])<2.700)return{t:'tzrohr',l:'Ins Rohr steigen',f:()=>{P.mode=76;P.tz6=i;P.tzT=now;P.vx=P.vy=P.vz=P.sp=0;SFX.gate();toast('Auf den Ring am Zug zielen, dann klapsen',1)}};return null});
TMODI[76]=dt=>{const r=TROH[P.tz6|0];P.x=TX+r[0]+sin(r[3])*.9;P.z=r[2]+cos(r[3])*.9;P.y=r[1]+1.250;P.pitch=.35;P.roll=0;if(abs(I.x)>.15){P.yaw-=I.x*1.700*dt;P.sp=1.400}else{P.yaw+=adiff(camYaw,P.yaw)*min(1,dt*12);P.sp=0}if(I.jp&&now-P.tzT>.4){P.mode=0;toAir(0);P.vx=sin(r[3])*5;P.vz=cos(r[3])*5;P.vy=4}};
TKAM[76]=()=>6.500;
function tzSchuss(){if(now-(P.tzT||0)<.35)return;const z=tzZielt();SFX.tzrohr();setBebe(.3);puff(P.x,P.y+.5,P.z,40,4,5);inc('jkrohrs');
 if(abs(z.a)<.2){tBogen(()=>tzOrt(TZN-1,0,0,TZD),clamp(z.d/36,.9,4),6+z.d*.13,()=>{tzRein(TZN-1,0,0,1);SFX.dumpf();puff(P.x,P.y+.3,P.z,20,3,3);inc('jkrohr');gain(30);toast('Eingeholt! Der Zug tut, als hätte er nichts gemerkt.',1)})}
 else{P.mode=0;toAir(1);P.launch=true;P.vx=sin(P.yaw)*24;P.vz=cos(P.yaw)*24;P.vy=17;inc('jkdaneb');toast(pick(['Daneben. Das Rohr entschuldigt sich.','Zugestellt. Aber wohin?','Kein Zug, dafür Aussicht.']))}}
TKLM[76]=tzSchuss;
// ───────── Zug im Takt ─────────
TTAKT.push(dt=>{const alt=tzZ;tzZ=tzPlan(tzUhr());tzWagen();if(!tzBody)return;tzRad+=dt;
 // Türen
 const auf=tzZ.halt?min(1,min(8-tzZ.halt,tzZ.halt)/.7):0;tzO=lerp(tzO,auf,1-exp(-dt*12));if(alt.v&&!tzZ.v||alt.halt&&!tzZ.halt){const p=tzW[1];sfxAt('tzbim',TX+p.x,p.z,70)}
 for(let c=0;c<TZN;c++){const q=tzW[c],m=M4(TX+q.x,q.y+(tzZ.v?sin(now*19+c)*.012:0),q.z,0,q.w).multiply(M4(0,0,0,-q.n));tzBody.setMatrixAt(c,m);if(!c)tzNase.setMatrixAt(0,m.clone().multiply(M4(0,0,4.300)));if(c===TZN-1)tzNase.setMatrixAt(1,m.clone().multiply(M4(0,0,-4.300,0,PI)));
  let j=c*4;for(const s of[-1,1])for(const e of[-1,1]){const o=s===tzZ.st.e?tzO:0;tzTuer.setMatrixAt(j++,m.clone().multiply(M4(s*(1.360+.09*o),0,e*(.6+1.150*o))))}}
 for(const o of[tzBody,tzNase,tzTuer])o.instanceMatrix.needsUpdate=true;
 // Fahrgäste
 tzM.neu();for(const o of tzFG){const a=now-o.fl,k=a<1.300?sin(a/1.300*PI):0,p=tzOrt(o.c,o.s*(1-.5*k),o.v,1.030+k*.75);tzM.put(o.t,{x:TX+p[0],y:p[1],z:p[2],yaw:tzW[o.c].w-o.s*PI/2,ph:o.ph,sp:0},{sit:1,up:a<1.500,buch:o.i%3===0,m:a<1.300?M4(0,0,0,a/1.300*TAU):undefined,uh:0})}tzM.fertig();
 // Mitspieler im Wagen genau dort zeigen, wo ihr Wagen gerade ist
 for(const r of remotes.values())if(r.mode===75&&r.o){const a=tNetz(r,TZI);if(Array.isArray(a)){const p=tzOrt(num(a[0],0,TZN-1)|0,num(a[1],-2,2),num(a[2],-6,6),(a[3]?TZD:1)+num(a[4],0,3));r.x=TX+p[0];r.y=p[1];r.z=p[2];r.o.position.set(r.x,r.y,r.z)}}
 // Zug gegen Fussgänger
 const X=P.x-TX;if(play&&!(P.tzS>now)&&(P.mode<3||P.mode===4))for(let c=0;c<TZN;c++){const q=tzW[c];if(abs(X-q.x)+abs(P.z-q.z)>14)continue;const[u,v]=tzLok(c,X,P.z),h=P.y-q.y-tan_(q.n)*v,e=tzZ.st.e;if(abs(v)>TZA/2+(tzZ.v?1.500:0)||abs(u)>1.800||h>4.300||h<-1.200)continue;
   if(h>3.100){if(P.vy<=0&&abs(u)<1.450&&h<TZD+.35){tzRein(c,u,clamp(v,-4.500,4.500),1);SFX.dumpf();break}continue}
   if(tzZ.halt>.6&&abs(v)<1.300&&u*e>0){if(u*e<1.500){tzRein(c,e*.6,v,0);SFX.gate();toast(pick(['Bitte sitzen bleiben. Es gibt keine freien Plätze.','Nächster Halt: '+tzHSN(tzZ.st)+'.']));break}continue}
   if(tzZ.v>1.500){const s=sign(u)||1;hitMe(q.c*s,-q.s*s,13,'Der Punkt-Express');if(P.mode===2||P.mode===4){P.vx+=q.s*tzZ.v*.6;P.vz+=q.c*tzZ.v*.6;P.tzS=now+.7;inc('jkgleis')}else{P.x+=q.c*s*.5;P.z-=q.s*s*.5}}else{const p=tzOrt(c,(sign(u)||1)*1.850,v,0);P.x=TX+p[0];P.z=p[2]}break}
 // Verpasst: Der Zug fährt genau vor der Nase weg
 if(alt.halt&&!tzZ.halt&&play&&P.mode===0){const p=tNeben(alt.st,0,4);if(hypot(X-p[0],P.z-p[2])<17&&abs(P.y-p[1])<2.500)verpasst('Der Punkt-Express ist weg. Das Rohr fährt hinterher.')}
 if(tzZ.v>5&&now>tzAn){tzAn=now+1.050;const q=tzW[1];sfxAt('tzschiene',TX+q.x,q.z,80)}
 // Uhr
 if(now-tzKlar.t>.045){tzKlar.t=now;let b=TSTA[0],m=1e9;for(const st of TSTA){const p=tNeben(st,0,4),d=hypot(p[0]+TX-cam.position.x,p[2]-cam.position.z);if(d<m){m=d;b=st}}if(m<55){const e=tzUhr();let r;const h=tzZ.halt&&tzZ.st===b;if(h)r=tzZ.halt;else{const p=TZPL.find(p=>p.st===b);r=((p.a-e%90)%90+90)%90}const sp=tzSpaet(),{x,tx}=tzKlar;x.fillStyle='#14182b';x.fillRect(0,0,384,96);x.fillStyle=h?'#7dff9a':'#ffc22e';x.textAlign='center';x.font='27px '+TSCH;x.fillText((h?'Abfahrt in':'Ankunft in')+(sp>.05?'  (+'+sp.toFixed(2)+')':''),192,32,370);x.font='54px '+TSCH;x.fillText(r.toFixed(2).padStart(5,'0'),192,82,370);tx.needsUpdate=true}}
 // Ring der Rohrpost
 tzRing.visible=P.mode===76;if(P.mode===76){const z=tzZielt(),g=abs(z.a)<.2;tzRing.position.set(TX+z.p[0],z.p[1]+1,z.p[2]);tzRing.quaternion.copy(cam.quaternion);tzRing.scale.setScalar(max(1.800,z.d*.045)*(1+.08*sin(now*8)));tzRing.material.color.set(g?'#6dff8a':'#ffb052')}
});
const tzHSN=st=>TZHS[(TZHS.indexOf(st)+1)%3].n;
TTREF.push((n,x,y,z,R)=>{for(const o of tzFG)if(P.mode===75&&now-o.fl>2.500){const p=tzOrt(o.c,o.s*.95,o.v,1);n({x:TX+p[0],y:p[1],z:p[2]},()=>tAct('tzfg',o.i))}});

// ───────── Nudelrinne ─────────
const TZGA=[[26,1],[52,-1],[79,1],[106,-1],[131,1]].map(([s,e],i)=>({i,s,e,fl:-99,ph:i*.71,v:i%5})),TZGP=3.400;
let tzNu=null,tzSt=null,tzGM=null;
// Stäbchen: 0…1 gesenkt. 1,3 s Vorwarnung (zittern), dann 0,9 s unten
const tzStab=o=>{if(o.fl>now||now-o.fl<6)return{k:0,w:0};const t=(ck()+o.ph)%TZGP;return{k:t<.9?1:t<1.150?1-(t-.9)/.25:t>TZGP-.2?(t-TZGP+.2)/.2:0,w:t>TZGP-1.300}};
const tzNP=(s,u,h=0)=>{const[x,y,z,w]=tNudel(s);return[x-cos(w)*u,y+h+u*u*.16,z+sin(w)*u,w]};
function*tzBauNudel(g){
 // Bambusrinne: gebogener Querschnitt entlang der Kurve, darin die Nudel als breites Band
 const N=round(TNL),band=(us,hs,cf,nm)=>{const P_=[],C=[],U_=[],I_=[],c=new T.Color(),m=us.length;for(let i=-4;i<=N;i++){let q;if(i<0){const k=-i/4;q=[lerp(TNU[0][0],-88.400,k),TNU[0][2]+k*1.200-k*k*.2,lerp(TNU[0][1],-100,k),tNudel(0)[3]-k*.4]}else{const a=tNudel(i/N*TNL);q=a}for(let j=0;j<m;j++){P_.push(TX+q[0]-cos(q[3])*us[j],q[1]+hs[j],q[2]+sin(q[3])*us[j]);c.set(cf(i,j));C.push(c.r,c.g,c.b);U_.push(j/(m-1),i*.25);if(i<N&&j<m-1){const a=(i+4)*m+j;I_.push(a,a+m,a+1,a+1,a+m,a+m+1)}}}const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(P_,3));b.setAttribute('color',new T.Float32BufferAttribute(C,3));b.setAttribute('uv',new T.Float32BufferAttribute(U_,2));b.setIndex(I_);b.computeVertexNormals();return b};
 const us=[-1.400,-1.250,-.9,-.45,0,.45,.9,1.250,1.400];const rm=FAB.clone();rm.onBeforeCompile=FAB.onBeforeCompile;rm.customProgramCacheKey=FAB.customProgramCacheKey;rm.side=T.DoubleSide;
 const r=new T.Mesh(band(us,us.map(u=>-.32+u*u*.36),(i,j)=>i%6===0?'#dfe8a0':j%2?'#7fae4a':'#93bf5c'),rm);r.castShadow=r.receiveShadow=true;g.add(r);yield .35;
 const k=document.createElement('canvas');k.width=128;k.height=128;const x=k.getContext('2d');x.fillStyle='#ffe6a0';x.fillRect(0,0,128,128);const q=rng(4);for(let i=0;i<9;i++){x.strokeStyle=i%2?'rgba(214,160,72,.55)':'rgba(255,250,222,.8)';x.lineWidth=3+q()*5;x.beginPath();const a=8+i*14;x.moveTo(a,0);x.bezierCurveTo(a+9,42,a-9,84,a,128);x.stroke()}for(let i=0;i<7;i++){x.fillStyle=i%2?'#6aa84a':'rgba(255,255,255,.8)';x.beginPath();x.ellipse(q()*110+9,q()*110+9,5,3,q()*3,0,TAU);x.fill()}
 const tx=new T.CanvasTexture(k);tx.colorSpace=T.SRGBColorSpace;tx.wrapT=T.RepeatWrapping;tx.anisotropy=4;const nu=[-1,-.7,-.35,0,.35,.7,1];tzNu=new T.Mesh(band(nu,nu.map(u=>.02-u*u*.12),()=>'#fff'),new T.MeshStandardMaterial({map:tx,roughness:.28,side:T.DoubleSide}));tzNu.receiveShadow=true;g.add(tzNu);yield .45;
 // Stützen, Plattformen der Gäste, hängende Nudel über der Bahn
 bau(()=>{for(let s=4;s<TNL;s+=12.500){const[X,Y,Z,w]=tNudel(s),h=tHoch(TX+X,Z);let f=true;for(const p of TGL)if(hypot(p.x-X,p.z-Z)<4)f=false;if(!f||Y-h<1.500)continue;kFrame(TX+X,0,Z,w);for(const e of[-1,1]){kP('cyl 8 .85',M4(e*1.350,h-.5,0,0,0,e*.0,.17,Y-h+.7,.17),'#8fb457');for(let k_=h+1;k_<Y-.4;k_+=1.600)kP('cyl 8 1',M4(e*1.350,k_,0,0,0,0,.2,.08,.2),'#dfe8a0');if(!kS)addS({t:1,x:fr.x+e*1.350*fr.c,z:fr.z-e*1.350*fr.s,r:.22,y0:h-1,y1:Y-.2,th:1})}kBox(0,Y-.62,0,3,.16,.2,'#7fae4a',0)}
  for(const o of TZGA){const[X,Y,Z,w]=tNudel(o.s),h=tHoch(TX+X-cos(w)*o.e*2.500,Z+sin(w)*o.e*2.500);kFrame(TX+X-cos(w)*o.e*2.500,0,Z+sin(w)*o.e*2.500,w);kBox(0,Y-.65,0,1.900,.18,1.900,THZ.h,1);for(const a of[-1,1])for(const b of[-1,1])kP('cyl 7 1',M4(a*.8,h-.5,b*.8,0,0,0,.09,Y-h,.09),'#8fb457');kBox(0,Y+.35,-.92,1.900,.08,.08,THZ.r,0);for(const a of[-1,1])kBox(a*.92,Y-.5,-.92,.08,.9,.08,THZ.r,0)}},tM,g);
 {const q=tGleis(tzKr.s),b=q[1]+TZD+.45,L=tzKr.y-.3-b,o=mesh(merge([-.55,-.18,.2,.6].map((u,i)=>[LIMB([[0,L,0],[.06*(i%2?1:-1),L*.6,.05],[-.05,L*.25,-.04],[0,i%2*.25,0]],[.13,.12,.13,.1],7),'#ffe6a0',M4(u,0,0)])),SHINY);o.position.set(TX+tzKr.x,b,tzKr.z);o.rotation.y=q[3];g.add(o);tzHalt=o}
 // Suppe in der Schüssel auf der Nudelküche
 {const w=TSTP[7],o=mesh(merge([[cyl(2.750,2.750,.12,30),'#d98a3a',M4(0,.06,0)],...[0,1,2,3,4].map(i=>[new T.TorusGeometry(.75+i*.16,.07,6,22),'#ffe6a0',M4(-1.100+i*.28,.12,.8-i*.33,PI/2,0,0)]),...[[-1.500,-1.200],[1.700,.9],[.3,1.900],[-1.900,.6]].map(([x,z],i)=>[cyl(.24,.24,.06,12),i%2?'#ff9fc0':'#6aa84a',M4(x,.15,z)])]),SHINY);o.position.set(TX+w[0],w[1],w[2]);g.add(o)}yield .8;
 // Gäste und ihre Stäbchen
 tzGM=menge(g,tzLeut(),2);const st=merge([-.16,.16].map(a=>[LIMB([[a,0,-.4],[a*.8,0,1.300],[a*.35,0,2.900]],[.075,.06,.035],7),p=>p.z<.5?'#c8322f':'#5a3226']));tzSt=new T.InstancedMesh(st,SHINY,TZGA.length);tzSt.frustumCulled=false;tzSt.castShadow=true;g.add(tzSt);
}
const tzAuf=(s,u)=>{P.tn={s,u,v:max(5,min(12,P.sp)),h:0,vh:0,t:0};P.mode=78;P.vx=P.vy=P.vz=0;P.roll=0;P.okx=undefined;SFX.tznudel();if((S.s.tznud|0)<2)toast('Links und rechts lehnen, springen, klapsen zum Beissen');inc('tznud')};
TCTX.push((x,z)=>P.mode<2&&tNah(-86.500,-96.300,33.500)<4.200?{t:'tznu',l:'Auf die Nudel',f:()=>tBogen(()=>tzNP(1,0,.2),.6,1.500,()=>tzAuf(1,0))}:null);
TMODI[78]=dt=>{const n=P.tn;if(!n){P.mode=0;return}n.t+=dt;const q=tNudel(n.s),zv=9+q[4]*6+(I.dive?3.500:0)+min(0,I.y)*3;n.v=lerp(n.v,zv,1-exp(-dt*1.500));n.s+=n.v*dt;n.u+=(I.x*2.100+q[5]*n.v*n.v*.55-n.u*.5)*dt;
 if(n.h>0||n.vh>0){n.vh-=15*dt;n.h+=n.vh*dt;if(n.h<=0){n.h=n.vh=0;SFX.tznudel();puff(P.x,P.y+.1,P.z,8,2,2)}}else if(I.jp){n.vh=5.600;SFX.jump()}
 const p=tzNP(n.s,n.u,(klein()?-.12:.12)+n.h);P.x=TX+p[0];P.y=p[1];P.z=p[2];P.yaw=p[3];P.pitch=1.250+q[4]*.6;P.roll=-n.u*.35;P.sp=n.v;if(Math.random()<dt*14)puff(P.x,P.y,P.z,1,1.200,1.500);
 if(now>(n.k||0)){n.k=now+.7;SFX.tznudel()}
 if(klein())n.u=clamp(n.u,-.4,.4);else if(abs(n.u)>1.280){const e=sign(n.u);P.tn=null;P.mode=0;toAir(1);P.vx=sin(p[3])*n.v*.7-cos(p[3])*e*4;P.vz=cos(p[3])*n.v*.7+sin(p[3])*e*4;P.vy=3;P.tzN=now+1.500;toast('Von der Nudel gerutscht. Passiert den Besten.');return}
 for(const o of TZGA){const d=o.s-n.s;if(d>0&&d<15&&n.wn!==o.i){n.wn=o.i;sag_(tzGO(o),pick(['Da kommt etwas Grosses!','Meins!','Ist das der Pinguin im Menu?']),2.300);SFX.tzstab()}if(abs(d)<.75&&tzStab(o).k>.6&&n.h<.8&&n.u*o.e>-.35){P.tn=null;SFX.tzstab();SFX.squawk();sag_(tzGO(o),pick(['Hab dich!','Zu zäh. Ab in die Suppe!','Der war noch nicht durch.']),2.300);const w=TSTP[7];tBogen(()=>[w[0]+1.500,w[1]+.1,w[2]+.6],2.800,20,()=>{SFX.splash();puff(P.x,P.y+.4,P.z,50,4,5);S.en=min(magen(),S.en+40);inc('jksuppe');gain(15);toast('In der Suppe. Das war der kürzere Weg.',1)});return}}
 if(n.s>=TNL-.6){P.tn=null;P.mode=0;toAir(0);P.vx=sin(p[3])*n.v*.8;P.vz=cos(p[3])*n.v*.8;P.vy=3.500;P.tzN=now+2;inc('jknudel');gain(30);toast(n.b>2?'Unten. Die Nudel ist jetzt etwas kürzer.':'Unten! '+n.t.toFixed(1)+' Sekunden auf der Nudel',1);if(P.toA&&S.jk===4){inc('jkliefer');SFX.fanfare();confetti(P.x,P.y+2,P.z,40)}}};
TKAM[78]=()=>8.500;
TKLM[78]=()=>{const n=P.tn;if(!n)return;for(const o of TZGA)if(abs(o.s-n.s)<3.400&&now-o.fl>6){tAct('tzga',o.i);gain(6);return}n.b=(n.b||0)+1;S.en=min(magen(),S.en+6);SFX.eat();puff(P.x,P.y+.3,P.z,6,1.500,2);inc('jkbiss');if(n.b===3)toast('Sie schmeckt nach Rinne.')};
const tzGO=o=>{const[X,Y,Z,w]=tNudel(o.s);return{x:TX+X-cos(w)*o.e*2.500,y:Y-.47,z:Z+sin(w)*o.e*2.500}};
TEV.tzga=(by,my,i)=>{const o=TZGA[num(i,0,4)|0];if(now-o.fl<5)return;o.fl=now;const p=tzGO(o);sfxAt('slap',p.x,p.z,50);sfxAt('squawk',p.x,p.z,50);puff(p.x,p.y+1.200,p.z,14,3,3);sag_(p,pick(['Meine Stäbchen!','Das Essen wehrt sich!','Ich bestelle nie wieder etwas Bewegliches.']),2.300)};
TTREF.push(n=>{for(const o of TZGA)if(now-o.fl>5)n(tzGO(o),()=>tAct('tzga',o.i))});
TKLAPS.push(()=>{for(const o of TZGA)if(now-o.fl>5&&vNah(tzGO(o),2.400)){tAct('tzga',o.i);gain(4);kette('Gast');return true}return false});
TTAKT.push(dt=>{if(!tzNu)return;tzNu.material.map.offset.y=(tzNu.material.map.offset.y-dt*2.200*.25)%1;tzHalt.rotation.x=.07*sin(now*1.300);
 tzGM.neu();for(const o of TZGA){const p=tzGO(o),w=tNudel(o.s)[3],{k,w:warn}=tzStab(o),a=now-o.fl,yaw=w+o.e*PI/2;tzGM.put(o.v,{...p,yaw,ph:o.ph,sp:0},{schieb:a>1.500,up:a<1.500,gy:a<1.200?sin(a/1.200*PI)*1.600:0,m:a<1.200?M4(0,0,0,a/1.200*TAU):undefined});
  const z=warn?sin(now*46)*.05:0;tzSt.setMatrixAt(o.i,M4(p.x,p.y+(a<6?.1:1.300),p.z,0,yaw).multiply(M4(0,0,.35,a<6?0:lerp(-.75,.14,k)+z)))}tzGM.fertig();tzSt.instanceMatrix.needsUpdate=true;
 // Draufspringen von irgendwo
 if(play&&(P.mode<2||P.mode===4)&&P.vy<=.5&&!(P.tzN>now)){const X=P.x-TX;if(P.y>9&&X<2&&X>-90&&P.z<30&&P.z>-96)for(const q of TNP){const dx=X-q.x,dz=P.z-q.z;if(dx*dx+dz*dz>2.500)continue;const[,y,,w]=tNudel(q.s),h=P.y-y;if(h>-.7&&h<.7){const u=-dx*cos(w)+dz*sin(w);if(abs(u)<1.150&&q.s<TNL-3){tzAuf(q.s,u);break}}}}
});

// ───────── Klaps Air am Steg ─────────
let tzJet=null,tzJF=-99;
TCTX.push((x,z)=>P.mode<2&&tNah(5,226,2.200)<3.600?{t:'feheim',f:()=>feEin(-1)}:null);
TANK.push(()=>{tzJF=now});
TTAKT.push(dt=>{if(!tzJet)return;const l=now-tzJF,c=ck()-FEF.t-FEF.d;let z=222,y=.55,p=0,v=0,w=PI/2*0;
 if(l<9){const k=1-(1-l/9)**2;z=lerp(520,222,k);y=max(.55,lerp(60,.55,min(1,l/6.500)));v=22*(1-k);w=PI;p=l<6.500?.06:0}else if(FEF.hin<0&&c>0&&c<26){if(c<9){const q=c;z=222+q*q*2.600;y=max(.55,(q-4)**2*sign(q-4)*.8);p=q>4?-.16:0;v=30}else{z=222;y=c<20?-90:.55}}
 tzJet.position.set(TX+14,y+sin(now*1.200)*.07*(y<.6),z);tzJet.rotation.set(p,w,0);for(const m of tzJet.f||[])m.rotation.z+=dt*(1+v);if(v>5&&y>0&&y<1)puff(TX+14,.2,z+3,3,4,3)});
// ───────── Stosszeit: dreissig Leute, ein Wagen ─────────
const TZSW=[-12,154],TZSO=[];{const r=rng(30);for(let i=0;i<30;i++)TZSO.push({i,v:i%5,ph:r()*9,fl:-99,a:r()*TAU,b:7+r()*7,c:8+r()*5,x:0,y:0,z:0})}
let tzSN=0,tzSB=0,tzSE=null,tzSV=0,tzSWg=null,tzSM=null;
const TZSS=['Noch einer passt!','Bitte einatmen. Nicht mehr ausatmen.','Ich wohne ab jetzt in diesem Wagen.','Wem gehört dieser Ellbogen?'];
const tzVoll=e=>min(30,floor(e.t*.4)+tzSN),tzBoden=(x,z)=>tHoch(TX+x,z);
TEV.tzdr=(by,my)=>{const e=tEreig(1);if(!e||tzSB)return;tzSN++;tzSV=now;sfxAt('dumpf',TX+TZSW[0],TZSW[1],50);if(my&&tzVoll(e)>=30)tAct('tzpl')};
TEV.tzpl=()=>{const e=tEreig(1);if(!e||tzSB)return;tzSB=now;const[x,z]=TZSW;sfxAt('crash',TX+x,z,90,2);sfxAt('squawk',TX+x,z,90,2);puff(TX+x,EBN+2,z,60,9,7);confetti(TX+x,EBN+3,z,30,6);const d=hypot(P.x-TX-x,P.z-z);if(play&&d<15){setBebe(.5);inc('jkgedr');gain(40);toast('Dreissig! Die Tür hat aufgegeben.',1);if(d<8&&P.mode<2){const w=atan2(P.x-TX-x,P.z-z);toAir(1);P.vx=sin(w)*9;P.vz=cos(w)*9;P.vy=10}}};
const tzSchieb=()=>{const e=tEreig(1);if(!e||tzSB||e.t<2||tNah(TZSW[0],TZSW[1]+2.500,EBN)>5.500)return false;tAct('tzdr');gain(3);inc('jkschub');SFX.slap();if(Math.random()<.3)sag_({x:TX+TZSW[0],y:EBN+.3,z:TZSW[1]},pick(TZSS),3.400);const n=tzVoll(e);if(n%5===0)toast(n+' von 30 im Wagen');return true};
TKLAPS.push(tzSchieb);
function*tzBauRest(g){
 tzJet=feJet();g.add(tzJet);WELTTEIL.jetDa=()=>{tzJF=now};addS({t:0,x:TX+14,z:222,hx:1.500,hz:7,c:1,s:0,y0:-2,y1:2.600});yield .6;
 // Sonderwagen: quer zur Strasse, Tür nach Süden
 tzSWg=new T.Group();const w=mesh(tzBody.geometry,SHINY);w.position.y=-.2;tzSWg.add(w);tzSWg.position.set(TX+TZSW[0],EBN,TZSW[1]);tzSWg.rotation.y=PI/2;tzSWg.visible=false;g.add(tzSWg);tzSM=menge(g,tzLeut(),9);const s=addS({t:0,x:TX+TZSW[0],z:TZSW[1],hx:4.300,hz:1.350,c:1,s:0,y0:EBN,y1:EBN+3.500});s.off=true;tzSWg.k=s;yield .7;
 // Blütenmeer: folgt der Küste
 {const n=96,P_=[TX,0,0],I_=[];for(let i=0;i<n;i++){const a=i/n*TAU;let r=120;while(r<230&&tRand(cos(a)*r,sin(a)*r)>.045)r+=1.500;P_.push(TX+cos(a)*r,0,sin(a)*r);I_.push(0,1+(i+1)%n,1+i)}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P_,3));q.setIndex(I_);q.computeVertexNormals();
  const m=patch(new T.MeshStandardMaterial({color:'#ffc2d8',roughness:.9,side:T.DoubleSide,transparent:true,depthWrite:false}),'tokblueten',{color:`vec2 q_=vWP.xz*1.7;q_+=vec2(sin(t*.3+q_.y*.12),cos(t*.26+q_.x*.1))*.7;float z_=99.,f_=0.;vec2 i_=floor(q_),r_=fract(q_);for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){vec2 o=vec2(float(a),float(b)),h=vec2(h21(i_+o),h21(i_+o+17.3));vec2 d=o+h-r_;float w=h.x*6.28;d=mat2(cos(w),-sin(w),sin(w),cos(w))*d;float e=length(d*vec2(1.,1.9));if(e<z_){z_=e;f_=h.y;}}
   float bl_=smoothstep(.62,.5,z_);diffuseColor.rgb=mix(vec3(.93,.52,.68),mix(vec3(1.,.80,.88),vec3(1.,.62,.76),f_),bl_)*(.82+.3*fbm(vWP.xz*.16+t*.05));diffuseColor.a=mix(.86,.97,bl_);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*.16;`});
  tzBl=new T.Mesh(q,m);tzBl.frustumCulled=false;tzBl.visible=false;tzBl.receiveShadow=true;tzBl.renderOrder=3;g.add(tzBl);
  tzFl=new T.InstancedMesh(new T.CircleGeometry(.13,5),new T.MeshStandardMaterial({color:'#ffb4cf',side:T.DoubleSide,roughness:.8,emissive:'#ff9fc0',emissiveIntensity:.25}),260);tzFl.frustumCulled=false;tzFl.visible=false;g.add(tzFl)}yield 1;
}
TTAKT.push(dt=>{if(!tzSWg)return;const e=tEreig(1);if(e&&tzSE!==e.n&&e.t<e.d){tzSE=e.n;tzSN=0;tzSB=0}const an=!!e||tzSB&&now-tzSB<7;if(!an){if(!e)tzSE=null;tzSB=0}tzSWg.k.off=!an;tzSWg.visible=!!an;if(!an||!tDa(...TZSW,120)){tzSM.neu();tzSM.fertig();return}
 const voll=e?tzVoll(e):30,ruck=max(0,1-(now-tzSV)*4),[X,Z]=TZSW,b=now-tzSB;tzSWg.position.y=EBN+(e&&e.t<1.200?(1.200-e.t)**2*22:0);tzSWg.scale.set(1+voll*.006+ruck*.05,1+ruck*.03,1);tzSWg.rotation.z=voll>20&&!tzSB?sin(now*22)*.012*(voll-20)/10:0;
 if(e&&e.t>1.200&&e.t<1.300)setBebe(.2);if(e&&!tzSB&&e.t>e.d-.15&&!tzSWg.f&&tDa(X,Z,40)){tzSWg.f=1;toast(voll+' von 30. Der Wagen seufzt und fährt halb leer.')}else if(e&&e.t<5)tzSWg.f=0;
 tzSM.neu();for(const o of TZSO){const a=now-o.fl;let q,w={};
  if(tzSB){const t=min(1,b/1.500),d=o.b*t;q={x:X+cos(o.a)*d,z:Z+sin(o.a)*d,yaw:o.a};const h=tzBoden(q.x,q.z);q.y=h+max(0,sin(t*PI)*5);w=b<1.500?{up:1,m:M4(0,.9,0,b*o.c).multiply(M4(0,-.9,0))}:b<3+o.ph*.12?{lie:1}:{lach:o.i%2,panik:0};if(b>3.500+o.ph*.12){q.x+=cos(o.a)*(b-3.500)*2;q.z+=sin(o.a)*(b-3.500)*2;q.sp=2.400;q.yaw=PI/2-o.a;q.y=tzBoden(q.x,q.z)}}
  else if(o.i<voll){const r=o.i%10,c=o.i/10|0;q={x:X-3.700+r*.82,z:Z-.8+c*.75,y:EBN+.8,yaw:o.i%2?0:PI,sc:.94};w={tuck:1,up:o.i%4===0}}
  else{const r=o.i-voll;q={x:X+((r%3)-1)*.95+sin(o.ph)*.2,z:Z+3.300+floor(r/3)*1.050,yaw:PI,sp:.6};q.y=tzBoden(q.x,q.z);w={schieb:r<3}}
  if(a<1.400){w={up:1,m:M4(0,0,0,a/1.400*TAU)};q.y+=sin(a/1.400*PI)*1.600}Object.assign(o,{x:TX+q.x,y:q.y,z:q.z});tzSM.put(o.v,{...q,x:TX+q.x,ph:o.ph},w)}
 if(!tzSB)for(const s of[-1,1])tzSM.put(1,{x:TX+X+s*1.900,y:EBN,z:Z+2.300,yaw:PI-s*.35,ph:s,sp:1},{schieb:1});tzSM.fertig();if(e&&!tzSB&&now>tzAnS&&tDa(X,Z,40)){tzAnS=now+4;sag_({x:TX+X,y:EBN+.3,z:Z},pick(TZSS),3.400)}
});
let tzAnS=0;
TEV.tzso=(by,my,i)=>{const o=TZSO[num(i,0,29)|0];if(now-o.fl<2)return;o.fl=now;sfxAt('slap',o.x,o.z,40);sfxAt('squawk',o.x,o.z,40);sag_(o,pick(['Ich stand an!','Drücken ja, klapsen nein!','Jetzt bin ich zuhinterst.']),2.300)};
TKLAPS.push(()=>{if(!tzSB||now-tzSB<1.500||now-tzSB>7)return false;for(const o of TZSO)if(now-o.fl>2&&vNah(o,2.300)){tAct('tzso',o.i);gain(4);kette('Fahrgast');return true}return false});
// ───────── Blütensturm: Das Meer steigt bis auf die Dächer ─────────
let tzBl=null,tzFl=null,tzBh=0;
const tzPegel=()=>{const e=tEreig(4);return e?5.200+8.600*sst(1.500,16,e.t)*(1-sst(e.d-8,e.d,e.t)):0};
TTAKT.push(dt=>{if(!tzBl)return;const e=tEreig(4),L=tzBh=tzPegel();tzBl.visible=L>5.700;tzBl.position.y=L;tzFl.visible=!!e;if(!e)return;const m=new T.Matrix4(),c=cam.position,k=min(1,e.t/3)*min(1,(e.d-e.t)/3);
 for(let i=0;i<260;i++){const a=i*2.399,f=now*(.9+i%7*.12)+i*3.7,x=c.x+((cos(a)*i*.13+now*1.700+i)%34+34)%34-17,z=c.z+((sin(a)*i*.13+now*.9+i*1.700)%34+34)%34-17,y=c.y+8-((f*1.300)%16);tzFl.setMatrixAt(i,m.copy(M4(x,y,z,f*2,f*1.300,f,i<260*k?1+i%3*.4:0)))}tzFl.instanceMatrix.needsUpdate=true;
 if(play&&(P.mode<2||P.mode===4)&&L>P.y+.75&&L>6.700&&tRand(P.x-TX,P.z)>.045&&!(P.tzB>now)){P.mode=80;P.tzb=now;P.zt=null;SFX.wupp();P.vy*=.3;if((S.s.jkbluet|0)<2)toast('Schwimmen wie im Wasser. Springen: auftauchen')}});
TMODI[80]=(dt,wx,wz,mv,wy)=>{const L=tzBh,g=gl(P.x,P.z,P.y+.3);if(L<g+.55||tRand(P.x-TX,P.z)<.04){P.mode=0;P.pitch=0;P.vy=0;if(P.y-g>.5)toAir(0);return}
 const k=1-exp(-dt*3);P.vx=lerp(P.vx,wx*mv*7,k);P.vz=lerp(P.vz,wz*mv*7,k);const ob=P.y>L-.95;P.vy=lerp(P.vy,I.dive?-4.500:I.jump&&!ob?5:clamp((L-.75-P.y)*2,-3,3),k);
 const x=P.x+P.vx*dt,z=P.z+P.vz*dt;if(gl(x,z,P.y+.3)-P.y<.8){P.x=x;P.z=z}else{P.vx*=-.2;P.vz*=-.2}P.y=max(P.y+P.vy*dt,g);aCollide(P,.42);P.sp=hypot(P.vx,P.vz);if(mv)P.yaw+=adiff(wy,P.yaw)*min(1,dt*7);P.pitch=lerp(P.pitch,mv?1.250:.35,k);P.roll=.12*sin(now*3);
 if(Math.random()<dt*(3+P.sp*2))puff(P.x,max(P.y+.4,L-.2),P.z,2,2,2);if(P.tzb&&now-P.tzb>2.500){P.tzb=0;inc('jkbluet');gain(20);toast('Du schwimmst in Blüten. Es kitzelt.',1)}
 if(I.jp&&ob){P.mode=0;P.pitch=0;P.tzB=now+.5;toAir(1);P.vy=9;SFX.jump();puff(P.x,L,P.z,30,4,4)}};
TKAM[80]=()=>7.500;TKLM[80]=()=>{P.vx+=sin(P.yaw)*5;P.vz+=cos(P.yaw)*5;puff(P.x,P.y+.4,P.z,20,4,3)};

// ───────── Bau, Karte, Abräumen ─────────
// Der Kreis der Inselgrenze endet vor dem Stegkopf, darum gilt hier eine eigene
const tzGrenze=o=>{const x=o.x-TX;if(x>500)return false;if(o.z>195&&o.z<236&&abs(x)<26)return false;const R=219,d=hypot(x,o.z);if(d<R)return false;o.x=TX+x*R/d;o.z*=R/d;return true};
TBAU.push(function*(g){WELTTEIL.grenze??=tzGrenze;Object.assign(WELTTEIL,{tzKr,TZGA,tzInfo:()=>({...tzZ,st:tzZ.st.k,e:tzZ.st.e,w:tzW,r:TROH}),tzFrei:v=>{for(const o of TZGA)o.fl=v?1e9:-99},tzSeite:s=>(TZGA.find(o=>o.s>s-.5)||TZGA[4]).e*.5}); // für Tests
 tzZ=tzPlan(tzUhr());tzWagen();yield*tzBauZug(g);yield*tzBauNudel(g);yield*tzBauRest(g)});
TZIEL.push(dot=>{for(const q of tzW)dot(TX+q.x,q.z,'#fff',3,'#d8322f');dot(TX+14,222,'#d8322f',4,'#fff');if(S.jk===2)for(const r of TROH)dot(TX+r[0],r[2],'#ffc22e',5,'#fff');if(S.jk===4&&P.toA)dot(TX-86,-95,'#ffc22e',6,'#fff');if(tEreig(1))dot(TX+TZSW[0],TZSW[1],'#ff6fae',6,'#fff')});
TWEG_.push(()=>{tzBody=tzNase=tzTuer=tzM=tzKlar=tzRing=tzNu=tzSt=tzGM=tzJet=tzSWg=tzSM=tzBl=tzFl=tzHalt=null;P.zt=P.tn=P.tb=null});
