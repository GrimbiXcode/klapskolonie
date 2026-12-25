// ═════════ Die Spur zum Strand: Strandgut, Zeichnung, schlaffer Flamingo, schlafender Tourist ═════════
// S.spu=[Stufe 0-6, Gefundenes als Bits, XP seit Beginn, XP beim letzten Schritt, Luft im Flamingo]
// Stufen: 1 Sonnenbrille, 2 Flipflop mit Glace, 3 Badetuch, 4 noch ein Flipflop, 5 Flasche mit Zeichnung, 6 schlaffer Flamingo. Kein Schritt hängt an der Zeit, nur an dem, was du tust.
Object.assign(LBT,{strg:'Aufheben',pusten:'Pusten',kapern:'Flamingo kapern',mitfahr:'Mitfahren'});
SFX.pfrt=()=>{const r=rnd(.8,1.2);for(let i=0;i<7;i++)tone((190-i*14)*r,(120-i*9)*r,.07,.2,'sawtooth',i*.055,.005)};
SFX.pust=()=>{tone(260,520,.22,.07,'triangle',0,.05);tone(900,1500,.2,.03,'sine',.02,.06)};
const warDort=()=>!!(S.s.strand||S.s.pasq||S.s.sflam||(S.ka|0)>0),flaOk=()=>warDort()||S.spu[4]>=1&&!LF.voll;
const LF={voll:0,t:-9,n:0,g:0,wob:0,alt:-1,hop:0,fz:0};
const ufZ=(x,h)=>{let z=34;while(H(x,z)>h&&z<112)z+=.4;return z};
const FLIPG_S=merge([[LOFT([[-.24,.14,.05,0,3],[-.05,.13,.05,0,3],[.16,.18,.05,0,3],[.27,.12,.05,0,3]],14),'#19b3b0'],[TUB([[-.08,.04,-.02],[-.05,.11,.08],[0,.05,.16]],.018,6,8),'#ffd23d'],[TUB([[.08,.04,-.02],[.05,.11,.08],[0,.05,.16]],.018,6,8),'#ffd23d']]),BRIG=WEAR[2].clone().translate(0,-1.2,-.2);for(const g of[FLIPG_S,BRIG])SHARED.add(g);
// Was wann wo angespült wird. f: was beim Aufheben passiert
const GUTL=[
 {x:-17,g:BRIG,s:1.9,y:.3,f:()=>ziehAn(2,'Passt. Riecht nach Kokosnuss.')},
 {x:14,g:FLIPG_S,s:1.8,y:.12,k:1,f:()=>{nimmGl(1);toast('Ein Flipflop. Links. Und jemandes Glace.')}},
 {x:-27,g:TUG[0],s:1,y:.1,f:()=>{P.tu=1;SFX.swing();toast('Noch warm. Wovon?')}},
 {x:21,g:FLIPG_S,s:1.8,y:.12,f:()=>{SFX.squawk();toast('Noch ein Flipflop. Auch links.')}},
 {x:FLPO[0],g:null,f:()=>{inc('post');SFX.plopp();puff(P.x,P.y+.9,P.z,24,1.5,2.5);open_('zeich')}}].map((q,i)=>{const z=i===4?FLPO[1]:ufZ(q.x,.5);let o=FLP_;if(q.g){o=new T.Group();const m=mesh(q.g,i===2?LAM:SHINY);m.scale.setScalar(q.s);o.add(m);if(q.k){const e=mesh(GLAG[0],LAM);e.position.set(.45,.14,.1);e.rotation.z=1.4;e.scale.setScalar(1.9);o.add(e)}o.visible=false;scene.add(o)}return{...q,i,z,o,t:0}});
const gutDa=i=>!warDort()&&S.spu[0]>i&&!(S.spu[1]>>i&1);

// ───────── Der schlaffe Flamingo: dieselbe Form, nur ohne Luft ─────────
const LFX=-6,LFZ=ufZ(LFX,.55)-.6,LFG=FLAG.clone(),LFO=mesh(LFG,SHINY),LFA=Float32Array.from(FLAG.attributes.position.array),LFB=LFA.slice();LFO.visible=false;LFO.frustumCulled=false;scene.add(LFO);
for(let i=0;i<LFA.length;i+=3){const x=LFA[i],y=LFA[i+1],z=LFA[i+2],h=max(0,y-.45);LFB[i]=x*1.12+sin(z*5)*.07+(z>.8?h*.42:0);LFB[i+2]=z>.8?z*.9+h*.85:z*1.1;LFB[i+1]=.05+max(0,y+.25)*(z>.8?.05:.1)+(sin(x*7+z*3)+1)*.035}
function lfForm(a){if(abs(a-LF.alt)<.004)return;LF.alt=a;const p=LFG.attributes.position,k=a*a*(3-2*a);for(let i=0;i<LFA.length;i++)p.array[i]=lerp(LFB[i],LFA[i],k);p.needsUpdate=true;LFG.computeVertexNormals()}
const lfDa=()=>!warDort()&&S.spu[0]>5&&!flaOk()&&!(P.mode===41);
function pusten(){const d=now-LF.t,neu=d>3;LF.t=now;P.yaw=atan2(LFX-P.x,LFZ-P.z);avatar&&(avatar.u.slap=.12);puff(P.x+sin(P.yaw)*.6,P.y+.9*scl(),P.z+cos(P.yaw)*.6,5,1,.8,-.5,.6);act('spu',0,r2(LFX),r2(LFZ));LF.wob=1;
 if(LF.voll){if(++LF.n>1)losSausen();else SFX.quietsch();return}
 const gut=neu||d>.55&&d<1.6;S.spu[4]=min(1,S.spu[4]+(gut?.13:.045));dirty=true;LF.g=gut?0:LF.g+1;if(!gut)SFX.hm?.();
 if(LF.g>8){LF.g=0;P.mode=2;P.flatT=1.4;P.vy=2;P.y+=.1;SFX.brr();toast('Sternchen!',1);inc('sstern')}
 if(S.spu[4]>=1){LF.voll=now;LF.n=0;SFX.quietsch();hearts(LFX,P.y+1.6,LFZ,5);inc('saufb');gain(30)}}
function losSausen(){LF.voll=0;S.spu[4]=.3;P.mode=41;P.fz={t:0,w:P.yaw+PI,n:0};P.vx=P.vz=P.vy=0;P.y+=.6;P.rol=P.bd=0;SFX.pfrt();inc('ssaus');gain(20);dirty=true}
// Mode 41: Der Flamingo lässt die Luft ab, du hängst daran
function sausTick(dt){const f=P.fz;if(!f||f.t>5.2){P.fz=null;P.vx*=.4;P.vz*=.4;P.vy=2;toAir(0);P.safe=now+1.5;P.kd=0;return}f.t+=dt;const R=hypot(P.x,P.z-20),heim=R>46?adiff(atan2(-P.x,20-P.z),f.w)*3:0;f.w+=(sin(f.t*3.1)*4.2+cos(f.t*7)*2+heim)*dt;const v=19*(1-f.t/8);P.vx=sin(f.w)*v;P.vz=cos(f.w)*v;P.vy=sin(f.t*4.3)*7+(f.t<1.2?5:-.6);
 P.x+=P.vx*dt;P.z+=P.vz*dt;const g=max(gl(P.x,P.z,P.y+1),0)+1;P.y=clamp(P.y+P.vy*dt,g,g+15);P.yaw=f.w;P.sp=v;P.pitch=sin(f.t*9)*.7;P.roll=sin(f.t*6)*1.1;
 if(f.t>f.n){f.n+=.42;act('spu',1,r2(P.x),r2(P.z))}puff(P.x-sin(f.w),P.y,P.z-cos(f.w),2,1.2,.6,0,.7)}

// Mode 42: hinten auf dem Flamingo eines anderen
function mitTick(dt){const r=remotes.get(P.mf);if(!r||r.mode!==32){P.mode=42;const l=anLand();if(l){P.x=l[0];P.y=l[1];P.z=l[2];P.mode=0}else{P.mode=3;P.y=-.6;P.air=maxAir()}P.vx=P.vz=P.vy=0;P.pitch=P.roll=0;P.safe=now+1;return}
 P.x=r.x-sin(r.yaw)*.95;P.z=r.z-cos(r.yaw)*.95;P.y=r.y+.34;P.yaw=r.yaw;P.sp=r.sp;P.vx=P.vz=P.vy=0;P.pitch=r.pitch;P.roll=r.roll}

// ───────── Der schlafende Tourist: treibt alle paar Minuten am Südufer vorbei ─────────
const TOP=420,TOD=130,TOW=[];for(let i=0;i<=40;i++){const x=95-i*4.75;TOW.push([x,0])}
for(const w of TOW){let z=0;for(let a=-2;a<=2;a++)z=max(z,ufZ(w[0]+a*1.5,-1.1));w[1]=min(z+2.6,sqrt(max(0,146*146-w[0]*w[0])))}
const TOU={r:rigB(BADH[2]),o:mesh(FLAG,SHINY),i:3,x:0,y:0,z:0,yaw:0,ph:0,sp:0,sc:1,weg:-1,w0:0,dx:0,dz:1};TOU.r.g.visible=TOU.o.visible=false;scene.add(TOU.r.g,TOU.o);
const touN=()=>floor(ck()/TOP),touS=()=>TOU.o.visible&&TOU.weg!==touN();
function touKlau(dx,dz){act('spt',touN(),r2(dx),r2(dz))}
function touTick(dt){const n=touN(),t=ck()%TOP,bek=flaOk(),fern=cam.position.z<-60||cam.position.z>150||cam.position.y<-6;
 if(TOU.weg===n){const f=now-TOU.w0;TOU.o.visible=false;TOU.r.g.visible=f<30&&!fern;if(f>=30)return;if(f<1.3){TOU.x+=TOU.dx*8*dt;TOU.z+=TOU.dz*8*dt;TOU.y=sin(f/1.3*PI)*3.4;rigP(TOU,dt,{rx:-f*9,cy:1,up:1})}else{if(!TOU.pl){TOU.pl=1;puff(TOU.x,.2,TOU.z,40,4,7);sfxAt('splash',TOU.x,TOU.z);sag_(TOU,pick(['KAAALT!','Wer hat das Meer ausgewechselt?','Das ist nicht Bad Klaps!']))}
   const w=atan2(-TOU.x*.3,60);TOU.yaw+=adiff(w,TOU.yaw)*min(1,dt*4);TOU.x+=sin(TOU.yaw)*3.6*dt;TOU.z+=cos(TOU.yaw)*3.6*dt;TOU.y=0;TOU.sp=3;rigP(TOU,dt,{swim:1,off:0});if(Math.random()<dt*7)puff(TOU.x,.1,TOU.z,2,1.4,2);if(f>6&&TOU.pl<2){TOU.pl=2;sag_(TOU,pick(['Zum Strand geht es HIER lang!','Ich will mein Geld zurück!','Mein Flamingo! Er heisst Rolf!']))}}return}
 const da=bek&&t<TOD;TOU.o.visible=TOU.r.g.visible=da&&!fern;if(!da){TOU.pl=0;return}
 const k=t/TOD*40,i=min(39,k|0),f=k-i,a=TOW[i],b=TOW[i+1];TOU.x=lerp(a[0],b[0],f);TOU.z=lerp(a[1],b[1],f);TOU.y=sin(now*1.4)*.07;TOU.yaw=ck()*.12%TAU;TOU.sp=0;
 TOU.o.position.set(TOU.x,TOU.y,TOU.z);TOU.o.rotation.set(sin(now*1.2)*.04,TOU.yaw,sin(now*1.05)*.06);if(!TOU.o.visible)return;rigP(TOU,dt,{sit:1,cr:0,off:-.35});TOU.r.b.rotation.x=-.75;TOU.r.p[0].rotation.set(-.3,0,1.1);TOU.r.p[1].rotation.set(-.3,0,-1.1);
 if(now>(TOU.zz||0)){TOU.zz=now+6;sag_(TOU,pick(['Chrrrr …','Chrrr … noch fünf Minuten …','Zzz … einmal Pommes …']))}}

// ───────── Am Horizont: Glitzern, Feuerwerk, ein Wasserball, und der Südwind bringt Musik ─────────
const HOZ=166,HOG=new T.Group(),hoTex=(()=>{const k=document.createElement('canvas');k.width=k.height=32;const x=k.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'#fff');g.addColorStop(.25,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,32,32);return new T.CanvasTexture(k)})(),
 hoS=(c,s)=>{const o=new T.Sprite(new T.SpriteMaterial({map:hoTex,color:c,transparent:true,depthWrite:false,fog:false,blending:T.AdditiveBlending}));o.scale.setScalar(s);HOG.add(o);return o},
 HOL=Array.from({length:14},(_,i)=>{const o=hoS(i%3?'#ffe9a8':'#fff',1);o.position.set(-46+i*7+sin(i*5)*3,.8+(i*7%5)*.35,HOZ);return o}),HOF=[0,1].map(()=>Array.from({length:22},()=>hoS('#fff',1.6))),
 HOB=mesh(VBL.geometry,new T.MeshBasicMaterial({vertexColors:true,fog:false}));HOB.scale.setScalar(5);HOG.add(HOB);HOG.visible=false;scene.add(HOG);
const LIED_S=[392,494,587,494,659,587,494,0,440,523,659,523,587,0,494,0];let hoN=0,hoMT=0;
function horiTick(){const an=!S.s.strand&&S.spu[0]>0&&cam.position.z>-40&&cam.position.z<140&&cam.position.y>-.2;HOG.visible=an;if(!an)return;
 HOL.forEach((o,i)=>{const v=max(0,sin(now*(1.3+i%4*.45)+i*2.1))**6;o.material.opacity=v;o.scale.setScalar(1.6+v*4)});
 HOF.forEach((l,j)=>{const P_=j?17:26,n=floor((now+j*9)/P_),f=(now+j*9)%P_-1,x=sin(n*7.3+j*3)*42,h=17+sin(n*3.1)*4,c=['#ff5a9e','#ffd23d','#5ad7ff','#9ae07a'][(n+j*2)&3];l.forEach((o,i)=>{if(f<0||f>2.8){o.visible=false;return}o.visible=true;if(f<.9){o.position.set(x,2+(h-2)*f/.9-i*.25,HOZ+2);o.material.opacity=i<5?.7-i*.12:0;o.scale.setScalar(1)}else{const g=f-.9,a=i/22*TAU,r=(1-exp(-g*2.6))*(i%2?8:5);o.position.set(x+cos(a)*r,h+sin(a)*r-g*g*1.2,HOZ+2);o.material.opacity=max(0,1-g/1.9);o.material.color.set(c);o.scale.setScalar(2.1)}})});
 {const f=now%21/3.2;HOB.visible=f<1;HOB.position.set(-20+f*34,1+sin(f*PI)*13,HOZ+1);HOB.rotation.z=now*4}
 if(play&&P.z>40&&P.z<140&&P.mode!==41&&!P.ab&&now>hoMT){hoMT=now+.34;const n=hoN++%96;if(n<32&&LIED_S[n%16]&&AC)MAL(LIED_S[n%16],0,.012+.022*clamp((P.z-40)/60,0,1),.8)}}

// ───────── Ablauf ─────────
const nahS=(x,z,R)=>hypot(x-P.x,z-P.z)<R;
function spurCtx(){const m=P.mode;if(m===42)return{t:'vonbord',f:vonBord};if(m===41)return null;if(m!==0&&m!==1&&m!==3||P.ab||race&&race.on)return null;
 for(const q of GUTL)if(gutDa(q.i)&&nahS(q.x,q.z,1.9))return{t:q.i===4?'post':'strg',k:q.i,f:()=>{S.spu[1]|=1<<q.i;S.spu[3]=S.spu[2];q.f();inc('sgut');gain(q.i===4?25:10);dirty=true}};
 if(m!==3&&lfDa()&&nahS(LFX,LFZ,2.6))return{t:'pusten',f:pusten};
 if(touS()&&nahS(TOU.x,TOU.z,3.2)&&P.y>-1.6)return{t:'kapern',f:()=>touKlau(TOU.x-P.x,TOU.z-P.z)};
 for(const r of remotes.values())if(r.mode===32&&hypot(r.x-P.x,r.z-P.z)<3.4&&P.y>-1.6)return{t:'mitfahr',k:r.id,f:()=>{P.mf=r.id;P.mode=42;P.rol=P.bd=0;SFX.quietsch();inc('smit')}};
 return null}
// Klaps auf den Lappen oder den Touristen
function slapSpur(){const vor=(x,z,R)=>{const dx=x-P.x,dz=z-P.z,d=hypot(dx,dz);return d<R&&(d<.9||(dx*sin(P.yaw)+dz*cos(P.yaw))/d>.2)};
 if(touS()&&vor(TOU.x,TOU.z,3.4)&&P.y>-1.8){touKlau(TOU.x-P.x,TOU.z-P.z);return true}
 if(lfDa()&&vor(LFX,LFZ,2.6)){act('spu',1,r2(LFX),r2(LFZ));LF.wob=1.6;if(!LF.voll)S.spu[4]=max(0,S.spu[4]-.08);inc('slapp');return true}return false}
const ev13=onEvent;onEvent=(e,by)=>{const[k,a,b,c]=e,my=by===NET.me;
 if(k==='spu'){const x=num(b,-150,150),z=num(c,-150,150);sfxAt(num(a,0,1)|0?'pfrt':'pust',x,z,60)}
 else if(k==='spt'){const n=touN();if(num(a,0,1e9)!==n||TOU.weg===n)return;TOU.weg=n;TOU.w0=now;TOU.pl=0;const l=hypot(num(b,-9,9),num(c,-9,9))||1;TOU.dx=num(b,-9,9)/l*.6;TOU.dz=.8;sfxAt('slap',TOU.x,TOU.z);sfxAt('hm',TOU.x,TOU.z);sag_(TOU,'AAAAH!');
  if(my&&play&&(P.mode===0||P.mode===1||P.mode===3||P.mode===32)){P.x=TOU.x;P.z=TOU.z;P.y=0;P.mode=32;P.pv=P.jv=0;P.vx=P.vz=0;P.rol=P.bd=0;P.pitch=P.roll=0;SFX.quietsch();toast('Gekapert!',1);inc('stour');inc('sflam');gain(30)}}
 else ev13(e,by)};
function spurTick(dt){
 touTick(dt);horiTick();const q=S.spu,al=warDort();
 for(const g of GUTL){const da=gutDa(g.i);if(g.i<4){g.o.visible=da&&hypot(g.x-cam.position.x,g.z-cam.position.z)<110;if(g.o.visible){const y=H(g.x,g.z);g.o.position.set(g.x,y+g.y,g.z);g.o.rotation.set(sin(now*1.3+g.i)*.05-.1,g.i*2.1+.5,sin(now*1.1+g.i)*.06)}}
  if(da&&Math.random()<dt*.9)puff(g.x,H(g.x,g.z)+.4,g.z,1,.3,1,-.4,1)}
 const lf=lfDa();LFO.visible=lf;if(lf){LF.wob=max(0,LF.wob-dt*2.2);if(!LF.voll&&now-LF.t>3&&q[4]>0)q[4]=max(0,q[4]-dt*.02);LF.fz+=(q[4]-LF.fz)*min(1,dt*7);lfForm(LF.fz);const w=sin(now*26)*LF.wob*.07;let x=LFX,z=LFZ,y=H(LFX,LFZ)+LF.fz*.2,hp=0;
  if(LF.voll){const f=now-LF.voll-1.4;if(f>0){const u=min(1,f/.9);x=lerp(LFX,FLAM[0][0],u);z=lerp(LFZ,FLAM[0][1],u);y=lerp(y,0,u);hp=abs(sin(u*PI*2))*1.1;if(u>=1){LF.voll=0;SFX.splash();puff(x,.1,z,26,3,5);dirty=true}}}
  LFO.position.set(x,y+hp,z);LFO.rotation.y=.5;LFO.scale.set(1+w,1-w,1+w)}
 if(LF.voll&&!lf)LF.voll=0;
 if(!play||al)return;if(S.s.post&&q[0]<6){q[0]=6;q[1]|=16}
 // Nächster Schritt: erst mit dem Nest (oder Stufe 3), dann nach etwas neuem Unfug
 const f=q[0]?q[2]-q[3]:0,ok=q[0]===0?!!S.nest||S.lvl>2||S.fam>0:q[0]<5?f>=(q[1]>>(q[0]-1)&1?20:60):q[0]===5&&q[1]&16&&f>=8;
 if(ok){q[0]++;q[3]=q[2];dirty=true;const x=q[0]===6?LFX:GUTL[q[0]-1].x,z=q[0]===6?LFZ:GUTL[q[0]-1].z;sfxAt('splash',x,z,80);sfxAt('moewe',x,z,120);puff(x,H(x,z)+.2,z,20,2,4)}}
