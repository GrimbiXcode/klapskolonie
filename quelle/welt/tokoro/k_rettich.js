// ═════════ Ereignis 6: Grosse Rettichernte. Alle ziehen im Feld, heraus kommt er am Berg ═════════
// Modus 97: Rettichrodeo. tqX: {t: Sekunde, in der er nachgab}, tqF: {t0: Start der Fahrt}. Zeiten aus ck()
const TQR=TDR.reduce((a,b)=>b.s>a.s?b:a),TQW=PI*.75,TQZ=30,TQS=[0],TQL=[],TQDA=60;let tqP=0,tqN=-9,tqX=null,tqF=null,tqM=null,tqH=null,tqC=null;
for(let i=1;i<TRODE.length;i++)TQS.push(TQS[i-1]+hypot(TRODE[i][0]-TRODE[i-1][0],TRODE[i][1]-TRODE[i-1][1]));
const tqCrv=new T.CatmullRomCurve3(TRODE.map(([x,z])=>new V3(x,0,z))),TQT=15;
Object.assign(SFX,{zieh:()=>{tone(130,190,.3,.3,'sawtooth',0,.05);hiss(400,.25,.2,1,300)},rutsch_:()=>{hiss(240,1.200,.45,1,160)}});
Object.assign(TLS,{zieher:[['Er hat gezuckt. Ich habe es gespürt.','Mein Grossvater hat hier angefangen zu ziehen.','Nicht reden. Ziehen.'],['Ich habe losgelassen! Nein! Doch nicht!','Falscher Rettich!']]});
// Die Reihe: vier Bauern und vier Neugierige. Stehen sonst am Feldrand
for(let i=0;i<8;i++){const o={v:i<4?13:[8,1,6,0][i-4],k:'zieher',x:-94.300+(i%2)*1.300,z:57+i*1.700,y:EBN,yaw:-PI/2,w:i%3?{}:{tuck:1}};const h=[o.x,o.z];
 o.tu=(o,t)=>{const e=tEreig(6),a=e&&!tqX?clamp((e.t-i*.4)/4.500,0,1):0;o.tk=a>(o.tk||0)?a:max(a,(o.tk||0)-.004);const k=o.tk,q=k*k*(3-2*k),X=TQR.x+sin(TQW)*(1.900+i*.95),Z=TQR.z+cos(TQW)*(1.900+i*.95);o.sx=lerp(h[0],X,q);o.sz=lerp(h[1],Z,q);const lauf=k>.01&&k<.99;o.ss=lauf?3:0;o.sw=lauf?atan2((X-h[0])*(a>0?1:-1),(Z-h[1])*(a>0?1:-1)):k>=.99?TQW+PI:-PI/2;o.w=k>=.99&&e?{schieb:1,bow:-.25-.18*sin(ck()*TAU)}:i%3?{}:{tuck:1}};TLROH.push(o)}
TBAU.push(function*(g){
 // Der Lange: liegt längs, Kopf voraus
 tqM=mesh(merge([[LOFT([[-6.500,.05,.05,0],[-5,.5,.5,0],[-2.500,.95,.95,0],[1,1.150,1.150,0],[3,1.100,1.100,0],[3.700,.6,.6,0]],20),p=>p.z>2.600?'#cfe0a0':abs(sin(p.z*4.300+p.x))<.1?'#e3ddd0':'#fbf8f1'],...Array.from({length:9},(_,i)=>[LOFT([[0,.08,.08,0],[1.500,.5,.1,.2],[2.900,.05,.05,.8]],7),i%2?'#5f9a3e':'#7fb84e',M4(0,0,3.400,-.55*sin(i*.700),.55*cos(i*.700),i*.700+PI/2)])]),tM);tqM.visible=false;g.add(tqM);
 tqH=new T.Group();const l=mesh(new T.CircleGeometry(1.700,24).rotateX(-PI/2),new T.MeshBasicMaterial({color:'#0d0a12'}));l.castShadow=false;l.position.y=.09;tqH.add(l);const rd=mesh(merge(Array.from({length:14},(_,i)=>{const a=i/14*TAU;return[new T.SphereGeometry(.42,7,5),i%2?'#6b4a2f':'#835d3c',M4(sin(a)*1.800,.05,cos(a)*1.800,0,a,0,1.200,.6,.9)]})),tM);tqH.add(rd);tqH.position.set(TX+TQR.x,EBN,TQR.z);tqH.visible=false;g.add(tqH);yield .5;
 // Erdwall oben am Berg: hier kommt er heraus
 const[bx,bz]=TRODE[0];bau(()=>{kFrame(TX+bx-3,tHoch(TX+bx-3,bz),bz,0);for(let i=0;i<9;i++){const a=PI*.5+i/8*PI;kP('sph 8 6',M4(cos(a)*3,.1,sin(a)*3*1,0,a,0,1.300,.8+.2*(i%2),1.100),i%2?'#6b4a2f':'#835d3c')}kBox(-3.500,0,3.600,.12,1.500,.12,THZ.h,0)},tM,g);yield 1});
TWEG_.push(()=>{tqM=tqH=tqX=tqF=null;tqP=0;tqN=-9;P.tqr=0});
// Wo liegt er zur Zeit t? Vor dem Start oben, nach der Fahrt als Steg im Wasser
const tqBahn=t=>{const k=clamp((t-2.500)/TQT,0,1),u=k*k*(1.700-.7*k),p=tqCrv.getPointAt(u),v=tqCrv.getTangentAt(u),h=(x,z)=>max(tHoch(TX+x,z),-.35),y=h(p.x,p.z),y2=h(p.x+v.x*3,p.z+v.z*3),y3=h(p.x-v.x*3,p.z-v.z*3),lauf=k>0&&k<1;return{x:p.x,z:p.z,y:max(y,(y2+y3)/2)+.95+(lauf?.18*abs(sin(t*8)):0)-(k>=1?.35:0),w:atan2(v.x,v.z),n:atan2(y3-y2,6),k,lauf}};
const tqWo=()=>tqF?tqBahn(ck()-tqF.t0):tqX?tqBahn(0):null,tqAktiv=()=>tqX&&ck()-tqX.t<(tqF?max(TQDA,tqF.t0-tqX.t+55):TQDA);
TNETZ.push(()=>tqAktiv()?[r2(tqX.t),tqF?r2(tqF.t0):0]:0);const TQNZ=TNETZ.length-1;
TEV.tqz=(by,my,k)=>{const e=tEreig(6);if(!e||tqX)return;tqP+=num(k,0,2);tqC=now;if(tDa(TQR.x,TQR.z,60))sfxAt('zieh',TX+TQR.x,TQR.z,50)};
TEV.tqx=(by,my)=>{if(!tqX)tqLos()};
function tqLos(){tqX={t:ck(),n:tqN};tqF=null;const x=TX+TQR.x,z=TQR.z;if(!tDa(TQR.x,TQR.z,120)){toast('Vom Feld her: ein sehr langes «Plopp».');return}
 sfxAt('plopp',x,z,120);sfxAt('wupp',x,z,120);setBebe(.3);puff(x,EBN+1,z,50,6,7);for(const o of TLEUT)if(o.k==='zieher'&&tlFrei(o))tlFall(o,sin(TQW)+(o.i%3-1)*.4,cos(TQW),3+o.i%4);
 if(play&&hypot(P.x-x,P.z-z)<12){inc('jkernte');gain(25);if(P.mode<2){P.y+=.1;toAir(0);P.vy=6;P.vx=sin(TQW)*9;P.vz=cos(TQW)*9}toast('Er gibt nach!',1);setTimeout(()=>toast('Nur ein Loch. Der Rest ist 250 m lang und am Berg herausgekommen.'),2600)}else toast('Der Rettich gibt nach. Alle liegen.')}
function tqZieh(){if(now<(P.tqz||0))return;P.tqz=now+.42;const f=(ck()%1),takt=f<.28||f>.8;P.yaw=TQW+PI;SFX.zieh();puff(TX+TQR.x,EBN+.5,TQR.z,takt?8:3,2,2);tAct('tqz',takt?2:1);if(!P.tqg||now-P.tqg>3){P.tqg=now;toast(takt?'Hau ruck! Im Takt zählt doppelt.':'Ruck hau. Beim Nicken der Leute ziehen!')}}
const tqFeld=()=>hypot(tdX()-TQR.x,P.z-TQR.z)<3.600&&P.y<EBN+2;
TKLAPS.unshift((x,z)=>{if(tEreig(6)&&!tqX&&tqFeld()){tqZieh();return true}return false});
// ───────── Mitfahren ─────────
TEV.tqt=(by,my,t)=>{t=num(t,0,1e10);if(tqX&&(!tqF||ck()-tqF.t0>TQT+9)&&abs(t-ck())<20)tqF={t0:t};else if(tqF&&abs(t-tqF.t0)<3)tqF.t0=min(t,tqF.t0)};
function tqAuf(){P.mode=97;P.tqr={u:0,s:floor(Math.random()*4)};P.vx=P.vy=P.vz=0;SFX.up()}
function tqLoch(){SFX.whoosh();fade(()=>{if(!tqX)return;if(!tqF||ck()-tqF.t0>TQT+6){tqF={t0:ck()+1.500};tAct('tqt',tqF.t0)}const t=ck()-tqF.t0;if(t<TQT+3){tqAuf();wKam(tqWo().w,.3)}else{const w=tqWo();P.x=TX+w.x;P.z=w.z;P.y=w.y+3;P.mode=0;toAir(0)}toast('Drei Sekunden Wurzel. Jetzt festhalten: links und rechts Gewicht verlagern.')})}
TEV.tqs=(by,my)=>{if(my||P.mode!==97)return;P.tqr.u+=(Math.random()<.5?-1:1)*1.100;SFX.slap();toast('Jemand macht sich Platz.')};
TMODI[97]=dt=>{const j=P.tqr,w=tqWo();if(!j||!w||!tqAktiv()){P.tqr=0;P.mode=0;toAir(0);P.vy=3;return}
 const sl=(j.s-1.500)*1.300,s=sin(w.w),c=cos(w.w);if(w.lauf){j.u+=(I.x*2.500+(sin(ck()*2.300+j.s)*1+sin(ck()*1.100)*.55)*(1+w.k*.4))*dt;j.u*=1-dt*.5}else j.u*=1-dt*3;
 P.x=TX+w.x+s*sl+c*j.u*.7;P.z=w.z+c*sl-s*j.u*.7;P.y=w.y+1.080-j.u*j.u*.2-sl*sin(w.n)*1;P.yaw=w.w;P.sp=w.lauf?12:0;P.roll=-j.u*.5;P.pitch=w.n*.6;if(w.lauf&&Math.random()<dt*30)puff(TX+w.x-s*5,w.y-.8,w.z-c*5,2,3,2);if(w.lauf&&now>(j.g||0)){j.g=now+1.100;SFX.rutsch_()}
 const ab=v=>{P.tqr=0;P.mode=0;P.pitch=P.roll=0;P.y+=.2;toAir(0);P.vy=v;P.vx=c*j.u*4+s*4;P.vz=-s*j.u*4+c*4};
 if(w.k>=1){inc('jkrodeo');gain(40);geld(5);SFX.splash();puff(P.x,.5,P.z,40,5,7);ab(5);toast('154 Meter Gemüse! 5 Stäbli Reitgeld.',1);return}
 if(abs(j.u)>1.600){ab(4);toast('Abgeworfen. Der Rettich hat gewonnen.');return}if(I.jp)ab(6.500)};
TKLM[97]=()=>{SFX.whoosh();tAct('tqs')};TKAM[97]=()=>9;tdImmer(97);
TCTX.unshift((x,z)=>{if(P.mode===97)return{l:'Abspringen',f:()=>{I.jp=1}};if(P.mode>1)return null;const e=tEreig(6);
 if(e&&!tqX&&tqFeld())return{l:'Ziehen, im Takt',f:tqZieh};if(!tqAktiv())return null;
 if(hypot(x-TQR.x,z-TQR.z)<3.200&&P.y<EBN+2)return{l:'Ins Loch springen',f:tqLoch};const w=tqWo();
 if(w&&hypot(x-w.x,z-w.z)<4.500&&abs(P.y-w.y)<4){if(w.k<=0)return{l:'Auf den Rettich steigen',f:()=>{if(!tqF||ck()-tqF.t0>TQT+9){tqF={t0:ck()+1};tAct('tqt',tqF.t0)}tqAuf();toast('Links und rechts Gewicht verlagern.')}};if(w.k>=1)return{l:'Vom Steg abbeissen',f:()=>{tdEss(25);puff(P.x,P.y+1,P.z,8,2,2);toast('Der Steg schmeckt nach Rettich. Es ist ein Rettich.')}}}return null});
TTAKT.push(dt=>{const e=tEreig(6);if(!tqX)for(const q of remotes.values()){const a=tNetz(q,TQNZ);if(Array.isArray(a)&&abs(ck()-num(a[0],0,1e10))<TQDA+30){tqX={t:num(a[0],0,1e10),n:tqN};tqF=a[1]?{t0:num(a[1],0,1e10)}:null;if(!tqAktiv())tqX=tqF=null;break}}if(e&&e.n!==tqN){tqN=e.n;tqP=0;if(!tqX||!tqAktiv())tqX=tqF=null}if(!e&&!tqAktiv())tqN=-9;
 if(e&&!tqX){const p=tqP+e.t*.3;if(p>=TQZ||e.t>56)if(tqP>=TQZ-e.t*.3||e.t>56){tAct('tqx')}
  // Der Rettich ruckt und kommt langsam hoch
  const k=clamp(p/TQZ,0,1),r=now-(tqC||0)<.3?.12:.03;tdRM.setMatrixAt(TQR.i,M4(TX+TQR.x+sin(now*31)*r,EBN+.15*TQR.s*k,TQR.z+cos(now*27)*r,sin(TQW)*0+.1*sin(ck()*TAU),TQR.w,-.12*k,TQR.s*1.350));tdRM.instanceMatrix.needsUpdate=true}
 const a=tqAktiv();if(tqX&&!a){tqX=tqF=null;if(tDa(...TRODE[5],120))puff(TX+TRODE[5][0],1,TRODE[5][1],30,4,5)}
 tqH.visible=!!a&&tDa(TQR.x,TQR.z,150);if(a){tdRM.setMatrixAt(TQR.i,M4(0,-90,0,0,0,0,.001));tdRM.instanceMatrix.needsUpdate=true}if(TQR.so)TQR.so.off=!!a;
 const w=a&&tqWo();tqM.visible=!!w;if(w){tqM.position.set(TX+w.x,w.y,w.z);tqM.rotation.set(w.n,w.w,w.lauf?.12*sin(ck()*2.300):0,'YXZ')
  if(w.lauf)for(const o of TLEUT)if(tlFrei(o)&&hypot(o.x-TX-w.x,o.z-w.z)<3&&abs(o.y-w.y)<3)tLeutWirf(o.i,sin(w.w),cos(w.w));
  if(w.lauf&&play&&P.mode<2&&hypot(P.x-TX-w.x,P.z-w.z)<2.200&&abs(P.y-w.y)<2.500)hitMe(sin(w.w),cos(w.w),14,'Vom Rettich überfahren')}});
if(window.__test)Object.assign(window.__test,{tq:{zieh:tqZieh,loch:tqLoch,st:()=>[tqP,tqX,tqF,tqAktiv()],R:TQR,wo:tqWo}});
