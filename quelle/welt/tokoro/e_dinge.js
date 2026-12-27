// ═════════ Dinge von Tokoro: Quellwasser, Becken mit Berg, Automaten, Kiesgarten, Kapselhotel, Rettiche, Riesensocke, Läden ═════════
// Modi: 79 auf einem wandernden Automaten, 81 Reitfisch, 82 Schirmsegel. Zustand am Pinguin: P.toE Eimer voll, P.toA trägt einen Automaten
Object.assign(SFX,{
 schub:()=>{hiss(240,.22,.6,1,520);tone(110,70,.1,.45,'triangle',.2,.002)},
 kipp:()=>{hiss(180,.5,.8,.8,70);tone(70,34,.4,.6,'sine',.05);for(let i=0;i<6;i++)tone(700+i*170,300,.05,.14,'square',.1+i*.06,.002)},
 schwapp:()=>{hiss(700,.4,.7,.7,2400,0,.03);hiss(1800,.35,.35,1,400,.22)},
 sing:()=>{const n=[262,294,330,392,349,330,294,392,440,392,262];n.forEach((f,i)=>vox([f*.97,f*1.02,f*(i%3?.99:.9)],.3,.42,{at:i*.31,vib:9,vr:6,br:.1}))},
 applaus:()=>{for(let i=0;i<34;i++)hiss(1300+i%7*260,.04,.22,1.5,1100,i*.06)},
 wring:()=>{tone(420,190,.35,.2,'sawtooth',0,.05);hiss(900,.5,.4,1,300,.1)}});
const tdLetzt=[],tdImmer=m=>{(TCTX.immer??={})[m]=1},tdM=new T.Matrix4(),tdX=()=>P.x-TX,tdPer=(o,X,y,z)=>({ph:0,get x(){return o?.().x??X},get y(){return o?.().y??y},get z(){return o?.().z??z}});
const tdIM=(g,q,n,m=tM,s=true)=>{const o=new T.InstancedMesh(q,m,n);o.frustumCulled=false;o.castShadow=s;o.receiveShadow=true;o.count=0;g.add(o);return o};
const tdWelt=x=>x<1500?x+TX:x;                                          // Leute dürfen ihren Ort örtlich oder in Weltmassen führen
const tdLeute=()=>typeof TLEUT==='undefined'?[]:TLEUT;
const tdEss=n=>{S.en=min(100,S.en+n);SFX.eat();gain(1)},tdZahl=n=>{if(CY().g<n)return false;geld(-n);SFX.kasse();return true};

// ───────── Grosses Becken mit Dampf und dem Berg ─────────
const TDBERG={g:null,x:BEK[0],y:TER-.6,z:BEK[1],h:14,wach:0,klaps:null}; // wach: Teil D schaltet damit Atmung, Schneekappe und Klapse hier ab
let tdKap=null,tdDampf=null,tdKapN=0,tdKapV=0,tdBlub=0,tdBZ=0;const TDDA=[];
const tdFels=p=>{const n=sin(p.x*1.7+sin(p.y*2.1))*sin(p.z*1.9+p.y)+.4*sin(p.y*5+p.x);return n>.55?'#7f9a62':n>.1?'#8f8b90':n>-.5?'#77747c':'#625f69'};
const tdBeule=(g,a)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+a*(sin(x*5+y*3)*sin(z*6+1)+.5*sin(y*11+x*4));p.setXYZ(i,x*k,y*k,z*k)}g.computeVertexNormals();return g};
TBAU.push(function*(g){
 const m=patch(new T.MeshStandardMaterial({color:'#8fd6d2',roughness:.12,transparent:true,opacity:.84,depthWrite:false}),'tdbad',{color:`vec2 q_=vWP.xz;float r_=length(q_-vec2(${(TX+BEK[0]).toFixed(1)},${BEK[1].toFixed(1)}));float w_=caus(q_*.09,t*.7)+.6*caus(q_.yx*.05+.4,t*.5);diffuseColor.rgb=mix(vec3(.36,.72,.70),vec3(.70,.93,.88),smoothstep(11.,17.,r_))+w_*.16;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.97),smoothstep(.35,.0,abs(r_-6.2-.3*vn(q_*2.+t)))*.7+smoothstep(.4,.0,abs(r_-16.7-.35*vn(q_*2.-t)))*.6);`,normal:`normal=normalize(normal+vec3(vn(vWP.xz*1.7+t*.7)-.5,0.,vn(vWP.zx*1.9-t*.6)-.5)*.18);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*.16;`});
 const w=new T.Mesh(new T.CircleGeometry(16.9,48).rotateX(-PI/2),m);w.position.set(TX+BEK[0],TER-.09,BEK[1]);w.renderOrder=2;g.add(w);yield .1;
 // Der Berg. Wer genau hinschaut, sieht einen Bauch, zwei Arme und einen Schnabel
 const G=TDBERG.g=new T.Group();G.position.set(TX+BEK[0],TDBERG.y,BEK[1]);G.rotation.y=PI/2;g.add(G);
 const K=(a,b,c,x,y,z,rx=0,rz=0,f=tdFels)=>[tdBeule(new T.IcosahedronGeometry(1,5),.035),f,M4(x,y,z,rx,0,rz,a,b,c)];
 const B1=[K(5.700,6.600,5.500,0,4.600,0),K(3.500,3.300,3.400,0,11.300,.2),K(1.300,4,2.300,5.200,5,.6,0,.2),K(1.300,4,2.300,-5.200,5,.6,0,-.2),K(4.300,5,1.500,0,4.200,4.500,0,0,p=>{const n=sin(p.y*3.4+sin(p.x))*.5+.5;return n>.8?'#8fa874':n>.4?'#a5a1a3':'#959197'}),
  K(.9,.5,1.500,0,10.900,3.600,.12,0,p=>p.y>10.950?'#9a8a5e':'#7f7357'),...[-1,1].map(s=>[LIMB([[s*.7,11.900,3.180],[s*1.250,11.700,3.120],[s*1.900,11.950,2.800]],[.05,.1,.04],6),'#45424c']),...[-1,1].map(s=>K(1.500,.7,2,s*2.300,.5,5))];yield .2;G.add(mesh(merge(B1),FAB));yield .3;
 G.add(mesh(merge([...[[4.300,8.600,1.200],[-4.600,8.300,-.6],[-3,9.300,-2.800],[2.800,9.600,-2.900]].flatMap(([x,y,z],i)=>[[cyl(.1,.16,1.500,6),'#5b4030',M4(x,y+.6,z)],...[0,1].map(k=>[new T.IcosahedronGeometry(.9-k*.25,1),k?'#4f8a52':'#2f6b46',M4(x,y+1.500+k*.75,z,0,i,0,1,.8,1)])])]),FAB));yield .4;
 tdKap=mesh(merge([[tdBeule(new T.SphereGeometry(1,24,10,0,TAU,0,PI*.52),.05),p=>p.y<.2?'#c9d8ea':'#f7faff',M4(0,0,0,0,0,0,3.300,2.200,3.200)]]),FAB);tdKap.position.set(0,12.750,.1);G.add(tdKap);
 TDBERG.fest=[addS({t:1,x:TX+BEK[0],z:BEK[1],r:5.500,y0:TER-2,y1:TER+9}),addS({t:1,x:TX+BEK[0],z:BEK[1],r:3.200,y0:TER+8,y1:TER+14})];yield .6;
 {const k=document.createElement('canvas');k.width=k.height=64;const x=k.getContext('2d'),d=x.createRadialGradient(32,32,2,32,32,32);d.addColorStop(0,'rgba(255,255,255,.5)');d.addColorStop(.5,'rgba(255,255,255,.2)');d.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=d;x.fillRect(0,0,64,64);
  tdDampf=tdIM(g,new T.PlaneGeometry(1,1),30,new T.MeshBasicMaterial({map:new T.CanvasTexture(k),transparent:true,depthWrite:false,color:'#fff3ee'}),false);tdDampf.receiveShadow=false;tdDampf.renderOrder=4;const r=rng(41);TDDA.length=0;for(let i=0;i<30;i++){const a=r()*TAU,q=7+r()*9.500;TDDA.push(i<24?[BEK[0]+cos(a)*q,TER,BEK[1]+sin(a)*q,3+r()*3,r()]:[-88.500+r(),TER+8.800,-101+r(),2+r()*2,r()])}}
});
const tdImBad=()=>{const d=hypot(tdX()-BEK[0],P.z-BEK[1]);return d<16.400&&d>5&&P.y<TER+.6&&P.y>TER-2},tdStufe=[1.350,1.700,2.050];
function tdBergKlaps(){if(TDBERG.wach)return false;const dx=BEK[0]-tdX(),dz=BEK[1]-P.z,d=hypot(dx,dz);if(d>8.300||P.y>TER+3||(dx*sin(P.yaw)+dz*cos(P.yaw))/d<.3)return false;if(TDBERG.klaps?.())return true;tAct('tdb');return true}
TEV.tdb=(by,my)=>{tdKapV=1;tdBZ=now+.9;sfxAt('dumpf',TX+BEK[0],BEK[1],90);sfxAt('blub',TX+BEK[0],BEK[1],90);puff(TX+BEK[0]+7,TER,BEK[1],26,3,4);if(my){setBebe(.2);gain(4);inc('jkberg');toast(pick(['Der Berg gibt nach. Er ist weich.','Der Berg gluckst. Das ist die Geologie.','Etwas Schnee fällt herunter. Er seufzt.','Laut Schild soll man ihn nicht kitzeln.']))}};
TTAKT.push(dt=>{if(!tDa(...BEK,190))return;
 if(!TDBERG.wach){const n=floor(ck()/75);if(n!==tdKapN){tdKapN=n;tdKapV=1}tdKapV=max(0,tdKapV-dt*.6);const w=(n*2.400)%TAU,q=.12+.1*sin(n*1.7);tdKap.rotation.x=lerp(tdKap.rotation.x,q*cos(w)+tdKapV*.12*sin(now*13),dt*3);tdKap.rotation.z=lerp(tdKap.rotation.z,q*sin(w),dt*3);tdKap.position.x=lerp(tdKap.position.x,sin(w)*.5,dt*2);const s=1+.006*sin(now*.9)+(tdBZ>now?.012*sin(now*28):0);TDBERG.g.scale.set(s,1+(s-1)*.6,s);
  if(now>tdBlub){tdBlub=now+6+Math.random()*7;const a=Math.random()*TAU;sfxAt('blub',TX+BEK[0],BEK[1],60);for(let i=0;i<4;i++)puff(TX+BEK[0]+cos(a+i*.1)*7,TER,BEK[1]+sin(a+i*.1)*7,5,.6,1.800,3)}}
 if(tDa(...BEK,130)){const c=cam.quaternion,v=new V3(),s=new V3();TDDA.forEach(([x,y,z,q,f],i)=>{const k=(now*.09+f)%1;v.set(TX+x+sin(now*.3+i)*.8+k*1.500,y+k*5,z);s.setScalar(q*(.5+k)*min(1,k*5,(1-k)*3)*clamp((cam.position.distanceTo(v)-7)/7,0,1));tdDampf.setMatrixAt(i,tdM.compose(v,c,s))});tdDampf.count=30;tdDampf.instanceMatrix.needsUpdate=true}else tdDampf.count=0;
 // Sitzen und wachsen
 if(play&&P.mode<2&&tdImBad()){if(P.sp>3)P.tdB=max(0,(P.tdB||0)-dt);else P.tdB=(P.tdB||0)+dt;const n=min(3,floor(P.tdB/3));if(Math.random()<dt*5)puff(P.x+rnd(-.5,.5),TER,P.z+rnd(-.5,.5),2,.6,1.500,2);S.en=min(100,S.en+dt*.8);
  if(n>(P.tdBs||0)){P.tdBs=n;wachs(tdStufe[n-1],30);SFX.wachs();toast(['Es kribbelt. Du bist grösser geworden.','Noch grösser. Der Schal spannt.','Doppelt so gross! Klapse treffen jetzt rundherum.'][n-1],n===3);if(n===3){P.grB=now+40;gain(20);inc('jkbad')}}
  else if(n===3&&P.grT-now<20){wachs(tdStufe[2],30);P.grB=now+40}}else if(P.tdB){if(!tdImBad()){P.tdB=0;P.tdBs=0}}
});

// ───────── Quellwasser: Eimer füllen, ausschütten, quellen lassen ─────────
const tdEimG=()=>merge([[cyl(.27,.21,.42,16),p=>abs(p.y+.1)<.03||abs(p.y-.12)<.03?'#8f95a8':floor(atan2(p.x,p.z)*3)%2?'#c98f5a':'#b57a48',M4()],[cyl(.24,.24,.02,16),hdr(.5,1.300,1.250),M4(0,.18,0)],[new T.TorusGeometry(.25,.018,6,16,PI),'#8f95a8',M4(0,.2,0)]]);
// Alles, was sonst noch aufquillt: Koffer 0, Fische 1, Schirme 2, Wäsche 3. y absolut, gr: Grösse im gequollenen Zustand
const TDQ=[],TDQG=[3.600,3.200,3.400,3];let tdQM=[];
{const n=(k,x,y,z,yaw,l=0)=>TDQ.push({i:TDQ.length,k,x,y,z,yaw,l,t:0,s:1,w:0,frei:0});
 [[-4.600,2.200,218,.4],[-29,EBN,151.500,1],[4.600,EBN,122,2],[-3.200,EBN,99,.2],[3.300,EBN,60,1.300],[-42,EBN,107,2.200],[29,EBN,150,.6],[-6,EBN,27,2.800]].forEach(a=>n(0,...a));
 [[36.200,137,.2],[38,136.200,1.400],[36.800,143.300,.5],[45,136.500,2],[46.200,143,.9],[44,142.500,2.700]].forEach(([x,z,w])=>n(1,x,EBN+1.080,z,w));
 [[-3.900,99.600],[-3.900,97.800],[-3.900,96],[3.900,89]].forEach(([x,z],i)=>n(2,x,EBN,z,i));
 for(let i=0;i<8;i++)n(3,(i<4?111.500:137.500)+(i%4)*2.500,EBN+3.200,90,0,i%4)}
const tdFis=()=>merge([[LOFT([[-.95,.03,.03,0],[-.7,.18,.24,0],[-.1,.36,.5,0],[.4,.32,.44,0],[.75,.12,.18,0]],14),p=>p.y>.08?'#3f6fa8':p.y>-.06?'#8fc0dc':'#f1f6fa'],[LOFT([[-.2,.04,.05,0],[.2,.05,.62,0]],8),'#2f5a90',M4(0,0,-.98,0,PI,0)],...[-1,1].flatMap(s=>[[SPH,'#fff',M4(s*.14,.07,.52,0,0,0,.065)],[SPH,'#10131f',M4(s*.175,.07,.55,0,0,0,.035)],[RBX(.3,.03,.16),'#2f5a90',M4(s*.27,-.1,.15,0,s*.5,s*-.4)]]),[LOFT([[-.3,.03,.03,0],[0,.03,.3,0],[.3,.02,.05,0]],6),'#2f5a90',M4(0,.24,0)]]);
const tdSchG=()=>merge([[new T.SphereGeometry(1,16,5,0,TAU,0,PI*.36),p=>floor((atan2(p.x,p.z)/TAU+1)*8)%2?'#d8322f':'#fff6ea',M4(0,.92,0,0,0,0,.92,.75,.92)],[cyl(.025,.025,1.700,6),'#5b3a28',M4(0,.85,0)],[new T.TorusGeometry(.09,.022,6,10,PI),'#5b3a28',M4(.09,.03,0,PI)]]);
const tdWaG=[()=>merge([[RBX(.26,.7,.09),p=>floor((p.y+3)*7)%2?'#e8364f':'#fff6ea',M4(0,-.35,0)],[RBX(.5,.24,.09),'#2f5fa8',M4(.13,-.75,0)]]),()=>merge([[RBX(.8,.8,.07),'#1fae9a',M4(0,-.42,0)],[RBX(.3,.3,.07),'#1fae9a',M4(.5,-.17,0,0,0,-.4)],[RBX(.3,.3,.07),'#1fae9a',M4(-.5,-.17,0,0,0,.4)],[RBX(.36,.06,.08),'#fff',M4(0,-.42,.01)]])];
const tdOrt=o=>[o.x,o.y,o.z];
TBAU.push(function*(g){tdQM=[tdIM(g,merge([[RBX(1,.8,.42),'#ffffff',M4(0,.46,0)],[RBX(.4,.08,.08),'#30364d',M4(0,.93,0)],[RBX(.12,.82,.45),'#fff6ea',M4(-.3,.46,0)],[RBX(.12,.82,.45),'#fff6ea',M4(.3,.46,0)],...[-1,1].map(s=>[cyl(.07,.07,.1,8),'#1a1d2e',M4(s*.36,.06,0,PI/2)])]),8,SHINY),tdIM(g,tdFis(),18,SHINY),tdIM(g,tdSchG(),16,SHINY),tdIM(g,tdWaG[0](),4,FAB),tdIM(g,tdWaG[1](),4,FAB),tdIM(g,tdEimG(),14,SHINY)];yield .5;
 for(let i=0;i<8;i++)tdQM[0].setColorAt(i,col(FKOC[i%5]));tdQM[0].instanceColor.needsUpdate=true});
function tdGiess(){if(!P.toE)return false;P.toE=0;tAct('tdw',r2(P.x),r2(P.y),r2(P.z),r2(P.yaw%TAU));return true}
TKLAPS.unshift(tdGiess);
TEV.tdw=(by,my,a,b,c,d)=>{const x=num(a,TX-240,TX+240,TX),y=num(b,-5,120),z=num(c,-240,240),w=num(d,-9,9),fx=sin(w),fz=cos(w);sfxAt('schwapp',x,z,70);for(let i=1;i<9;i++)puff(x+fx*i*.55,y+1-.05*i,z+fz*i*.55,7,1.200+i*.16,1.500);let n=0;
 const trifft=(X,Y,Z,r=0)=>{const dx=X-x,dz=Z-z,l=hypot(dx,dz)-r;return l<5.600&&abs(Y-y)<4.500&&(l<.9||(dx*fx+dz*fz)/hypot(dx,dz)>.55)};
 for(const o of tdLeute())if(!(o.nass>now)&&trifft(tdWelt(o.x),o.y,o.z)){o.nass=now+20;n++;sfxAt('wachs',tdWelt(o.x),o.z,50)}
 for(const o of TDQ)if(!(o.t>now)&&!o.frei&&trifft(TX+o.x,o.y-(o.k===3?1.500:0),o.z)){o.t=now+20;n++;sfxAt('wachs',TX+o.x,o.z,50)}
 for(const o of TDR)if(!(o.nass>now)&&trifft(TX+o.x,EBN,o.z,o.s*.2)){o.nass=now+20;n++}
 for(const o of TDAU)if(!(o.nass>now)&&trifft(TX+o.X,o.Y,o.Z)){o.nass=now+20;n++}
 if(!my&&play&&P.mode<5&&trifft(P.x,P.y,P.z)){wachs(1.800,20);P.grB=now+20;toast('Quellwasser! Du gehst auf.',1);n++}if(my)for(const r of remotes.values())if(trifft(r.x,r.y,r.z))n++;
 if(my){if(n){inc('jkquell',n);gain(8*n);if(n>1)toast(n+' auf einen Schwapp!',1);else if(S.s.jkquell<3)toast('Es quillt. 20 Sekunden lang.')}else toast('Daneben. Der Boden ist jetzt sehr nass.')}};
function tdGross(k,r=0){let b=null,m=9;for(const o of TDQ)if((k<0||o.k===k)&&o.s>2&&!o.frei){const d=tNah(o.x,o.z,o.k===1?EBN+.5:o.y)-(k<0?1.700:0);if(d<m){m=d;b=o}}return m<3+r?b:null}
TTAKT.push(dt=>{const Z=[0,0,0,0,0],nah=tDa(0,130,260);for(const o of TDQ){const z=o.t>now?TDQG[o.k]:1,a=o.s;o.s=lerp(o.s,z,1-exp(-dt*(z>1?3:7)));if(a>1.400&&o.s<=1.400&&z===1){sfxAt('schrumpf',TX+o.x,o.z,50);puff(TX+o.x,o.y+.6,o.z,10,2,2)}if(z===1&&o.s<1.020){o.s=1;o.frei=0}
  const m=o.k===3?3+o.l%2:o.k,q=tdQM[m],i=Z[m]++,w=.05*sin(now*3+o.i)*(o.s>1.200?2:1);let s=o.s,y=o.y;if(o.k===1)y=o.y+(s-1)*.42;if(o.frei)s=.0001;const h=o.w>now?.25*sin((o.w-now)*22)*(o.w-now):0;q.setMatrixAt(i,M4(TX+o.x,y,o.z,o.k===3?w*2:o.k===2&&s<1.500?.2:0,o.yaw+(o.k===1&&s>1.200?sin(now*4)*.15:0),o.k===3?0:h+(o.k===0&&s>1.200?w:0),s*(o.k===0?1+h:1),s*(o.k===0?1-h:1),s))}
 // Reitfische und Segel der Spieler
 const F=(r,x,y,z,w,m)=>{if(m===81)tdQM[1].setMatrixAt(Z[1]++,M4(x,y-.55,z,.12*sin(now*9),w+.2*sin(now*8),0,3));else if(m===82)tdQM[2].setMatrixAt(Z[2]++,M4(x,y-.2,z,.12,w,.1*sin(now*2),3.200))};if(play&&(P.mode===81||P.mode===82))F(0,P.x,P.y,P.z,P.yaw,P.mode);for(const r of remotes.values())if((r.mode===81||r.mode===82)&&fernW(r.x)&&Z[1]<18&&Z[2]<16)F(r,r.x,r.y,r.z,r.yaw||0,r.mode);
 // Eimer in den Flossen
 let e=0;const E=(x,y,z,w,g_)=>tdQM[5].setMatrixAt(e++,M4(x+sin(w)*.62*g_,y+.62*g_,z+cos(w)*.62*g_,0,w,0,g_));if(play&&P.toE&&P.mode<5)E(P.x,P.y,P.z,P.yaw,(P.gr||1)*scl());for(const r of remotes.values()){const a=tNetz(r,TDNZ);if(Array.isArray(a)&&a[5]===1&&e<13)E(r.x,r.y,r.z,r.yaw||0,.9)}
 for(let i=0;i<5;i++){tdQM[i].count=Z[i];tdQM[i].visible=nah;tdQM[i].instanceMatrix.needsUpdate=true}tdQM[5].count=e;if(e)tdQM[5].instanceMatrix.needsUpdate=true;
 if(play&&P.toE&&P.mode>4&&P.mode!==75)P.toE=0;
 // Koffer als Hüpfburg
 if(play&&(P.mode<2||P.mode===4)&&P.vy<=.5)for(const o of TDQ)if(o.k===0&&o.s>2){const c=cos(o.yaw),s=sin(o.yaw),dx=tdX()-o.x,dz=P.z-o.z,u=dx*c-dz*s,v=dx*s+dz*c,h=o.y+.88*o.s;if(abs(u)<.5*o.s+.2&&abs(v)<.21*o.s+.55){if(P.y>h-1.300&&P.y<h+.6||P.y<o.y+1.100&&P.mode<2){P.y=max(P.y,h);toAir(0);P.vy=min(17,11+(P.tdH=(P.tdHt>now?P.tdH||0:0)+1)*1.200);P.tdHt=now+4;o.w=now+.8;SFX.plopp();SFX.wupp();if(P.tdH===3){inc('jkhuepf');gain(15);toast('Dritter Hüpfer. Der Koffer war Handgepäck.',1)}}break}}
});
// Reitfisch
function tdFischAuf(o){o.frei=1;P.mode=81;P.tdf={o,t:min(o.t,now+20),v:0,n:0};o.t=P.tdf.t;P.x=TX+o.x;P.z=o.z;P.y=max(P.y,EBN+1.200);P.vy=6;SFX.up();SFX.schwapp();inc('jkfisch');gain(20);toast('Er ist einverstanden. Glaubst du.',1)}
function tdFischAb(k){const f=P.tdf;P.tdf=null;P.mode=0;toAir(0);P.vy=5;if(k){SFX.schrumpf();toast('Der Fisch ist wieder ein Fisch. Du auch.')}else f.o.t=0;P.toE=0}
TMODI[81]=(dt,wx,wz,mv,wy)=>{const f=P.tdf;if(!f){P.mode=0;return}f.d=max(0,(f.d||0)-dt);const v=f.d?22:12*mv,k=1-exp(-dt*2.500);if(mv)P.yaw+=adiff(wy,P.yaw)*min(1,dt*4);P.vx=lerp(P.vx,sin(P.yaw)*v,k);P.vz=lerp(P.vz,cos(P.yaw)*v,k);P.vy-=19*dt;P.x+=P.vx*dt;P.z+=P.vz*dt;P.y+=P.vy*dt;aCollide(P,1);const g=max(gl(P.x,P.z,P.y),-.4)+1.050;P.sp=hypot(P.vx,P.vz);
 if(P.y<=g){P.y=g;if(I.jump||I.jp){P.vy=11;SFX.wupp()}else{P.vy=P.sp>2?4.200:2.200}if(P.sp>2)SFX.blub();puff(P.x,P.y-1,P.z,5,2,2)}P.pitch=-P.vy*.03;P.roll=.1*sin(now*7);
 if(now>(f.s||0)&&P.sp>5){f.s=now+.25;for(const q of ziele(P.x,P.y,P.z,2.300)){const l=q.d||1;q.hit((q.x-P.x)/l,(q.z-P.z)/l);f.n++;if(f.n%5===0){toast(f.n+' umgeflossen!',1);gain(15)}}}
 if(now>f.t)tdFischAb(1)};
TKLM[81]=()=>{P.tdf.d=.5;SFX.schwapp();puff(P.x,P.y-.5,P.z,20,4,3)};TKAM[81]=()=>10;tdImmer(81);
// Schirm als Segel
TMODI[82]=(dt,wx,wz,mv,wy)=>{const f=P.tdf;if(!f){P.mode=0;return}const a=now*.25,bx=sin(a)*3,bz=cos(a)*3,k=1-exp(-dt*1.200);f.d=max(0,(f.d||0)-dt);const v=f.d?17:9;P.vx=lerp(P.vx,wx*mv*v+bx,k);P.vz=lerp(P.vz,wz*mv*v+bz,k);const h=max(gl(P.x,P.z,P.y),0)+(abs(tdX())<5&&abs(P.z-72)<44&&P.y<EBN+5?2.200:7+2*sin(now*.8));P.vy=lerp(P.vy,clamp((h-P.y)*.9,-3,5),1-exp(-dt*2));P.x+=P.vx*dt;P.z+=P.vz*dt;P.y+=P.vy*dt;aCollide(P,.6);P.sp=hypot(P.vx,P.vz);if(P.sp>1)P.yaw+=adiff(atan2(P.vx,P.vz),P.yaw)*min(1,dt*3);P.pitch=0;P.roll=.2*sin(now*2);if(I.jp||now>f.t){if(now>f.t){SFX.schrumpf();toast('Plopp. Der Schirm ist wieder ein Schirm.')}f.o.t=0;P.tdf=null;P.mode=0;toAir(0);P.vy=2}};
TKLM[82]=()=>{P.tdf.d=.8;SFX.whoosh();puff(P.x,P.y+1,P.z,14,3,1)};TKAM[82]=()=>11;
function tdSchirmAuf(o){o.frei=1;P.mode=82;P.tdf={o,t:now+24};o.t=now+24;P.vy=6;P.toE=0;SFX.whoosh();SFX.wupp();inc('jkschirm');gain(20);toast('Der Wind hat dich. Springen lässt los.',1)}
TCTX.push((x,z)=>{if(P.mode===81)return{t:'vonbord',f:()=>tdFischAb(0)};if(P.mode===79)return{t:'vonbord',f:tdUmAb};if(P.mode>1)return null;
 const f=tdGross(1);if(f)return{l:'Fisch besteigen',f:()=>tdFischAuf(f)};const s=tdGross(2);if(s)return{l:'Am Schirm festhalten',f:()=>tdSchirmAuf(s)};
 const d=hypot(x-BEK[0],z-BEK[1]);if(!P.toE&&!P.toA&&P.y>TER-3&&P.y<TER+3&&(d<19.500||hypot(x+101,z+88)<2.800))return{l:'Eimer füllen',f:()=>{P.toE=1;SFX.schwapp();puff(P.x,P.y+.8,P.z,10,1,2);if(!(S.s.jkquell>4))toast('Voll. Klapsen schüttet ihn aus.')}};return null});
// Gequollenes klapsen: Fisch gibt Znacht für alle, Wäsche lässt sich auswringen, Koffer werfen einen um
TKLAPS.push((x,z)=>{const o=tdGross(-1);if(!o)return false;tAct('tdq',o.i);if(o.k===3){P.toE=1;toast('Ausgewrungen. Der Eimer ist wieder voll.')}else if(o.k===0){P.mode=2;P.flatT=.5;P.vx=-sin(P.yaw)*9;P.vz=-cos(P.yaw)*9;P.vy=5;P.y+=.1;toast('Der Koffer klapst zurück.')}return true});
TEV.tdq=(by,my,i)=>{const o=TDQ[num(i,0,TDQ.length-1)|0];o.w=now+.8;sfxAt('dumpf',TX+o.x,o.z,50);puff(TX+o.x,o.y+1,o.z,20,4,4);if(o.k===3){sfxAt('wring',TX+o.x,o.z,50);o.t=min(o.t,now+1)}if(o.k===1){o.t=now;if(play&&tNah(o.x,o.z)<10){tdEss(55);toast('Znacht für alle!',1);if(my)gain(12)}}};

// ───────── Automatengasse, Umzug, Automat im Automaten ─────────
const TDAU=[];for(let i=0;i<40;i++){const s=i%2?1:-1,j=i>>1;TDAU.push({i,ty:i===39?6:(i*5+(j>>1))%6,x:-34+s*4.900,z:78.500-j*1.950,yaw:s>0?-PI/2:PI/2,X:0,Y:EBN,Z:0,W:0,w:0,n:0,nt:0,kipp:0,war:0,nass:0,g:1});const o=TDAU[i];o.X=o.x;o.Z=o.z;o.W=o.yaw}
let tdAK=null,tdAF=[],tdA=null;                                          // tdA: der eigene, aufgestellte Automat {x,y,z,w,n,k,kipp,wa}. x in Weltmassen
const TDNZ=TNETZ.length;TNETZ.push(()=>tdA?[r2(tdA.x),r2(tdA.y),r2(tdA.z),r2(tdA.w),tdA.kipp>now?-tdA.n:tdA.n,P.toA?2:P.toE?1:0,tdKO]:P.toA||P.toE||tdKN?[0,0,0,0,0,P.toA?2:P.toE?1:0,tdKO]:0);
const TDWEG=[[-34,36],[-41,8],[-38,-30],[-46,-56],[-72,-67],[-94,-78],[-96.500,-92],[-102,-97]];
const tdWo=(i,t)=>{const o=TDAU[i],b=-1.100+(i*.618%1)*3,q_=8.500+i%6*1.150,P_=[[o.x,o.z],[o.x-sign(o.x+34)*2.500,o.z],...TDWEG,[BEK[0]+cos(b)*q_,BEK[1]+sin(b)*q_]];let L=0;const l=P_.slice(1).map((p,k)=>{const d=hypot(p[0]-P_[k][0],p[1]-P_[k][1]);L+=d;return d}),a=t-(19-(i>>1))*.32;let k=a<0?0:a<24?a/24:a<29?1:a<53?1-(a-29)/24:0,s=k*L,j=0;while(j<l.length-1&&s>l[j]){s-=l[j];j++}
 const p=P_[j],q=P_[j+1],f=clamp(s/l[j],0,1),w=atan2(q[0]-p[0],q[1]-p[1]),sd=(i%2?1:-1)*.85*min(1,j+f);return[lerp(p[0],q[0],f)+cos(w)*sd,lerp(p[1],q[1],f)-sin(w)*sd,w+(a>26.500&&a<53?PI:0),a>0&&a<53,a>=24&&a<29]};
TBAU.push(function*(g){const Z=tAt.Z;tdAK=tdIM(g,merge([[RBX(1.200,2.100,.8),'#ffffff',M4(0,1.150,0)],[RBX(1.260,.12,.86),'#3a4058',M4(0,.08,0)],[RBX(1.240,.1,.84),'#e3e8f1',M4(0,2.200,0)]]),66,SHINY);yield .4;
 const m=tAtMat();tdAF=['au0','au1','au2','au3','au4','au5','auA'].map(n=>{const q=new T.PlaneGeometry(1.040,1.940),u=q.attributes.uv,[a,b,c,d]=Z[n];for(let i=0;i<4;i++)u.setXY(i,u.getX(i)?c:a,u.getY(i)?b:d);const o=tdIM(g,q.translate(0,1.150,.415),20,m,false);return o});
 for(const o of TDAU)o.k_=addS({t:0,x:TX+o.x,z:o.z,hx:.42,hz:.62,c:1,s:0,y0:EBN-.5,y1:EBN+2.250})});
const TDFA=['#d8322f','#f4f6fa','#2f5fa8','#1fae9a','#ffb81c','#8a5bc0','#ffc22e'],tdAlle=()=>{const L=[];if(tdA)L.push({...tdA,ich:1,o:tdA});for(const r of remotes.values()){const a=tNetz(r,TDNZ);if(Array.isArray(a)&&num(a[4],-3,3)&&fernW(a[0]))L.push({x:num(a[0],TX-240,TX+240,TX),y:num(a[1],-5,90),z:num(a[2],-240,240),w:num(a[3],-9,9),n:abs(a[4])|0,kipp:a[4]<0?now+1:0,id:r.id,wa:r.tdw_||0})}return L};
const tdKl=(a,k)=>{const f=[0,1.150,1.950][k];return[a.x+cos(a.w)*f,a.z-sin(a.w)*f,[1,.6,.36][k]]};
TTAKT.push(dt=>{const e=tEreig(3),da=tDa(-50,10,190);let n=0;const C=[0,0,0,0,0,0,0];const zeig=(ty,x,y,z,w,rx,rz,s)=>{if(n>65||C[ty]>19)return;const m=M4(x,y,z,0,w,0,s).multiply(M4(0,0,0,rx,0,rz));tdAK.setMatrixAt(n,m);tdAK.setColorAt(n++,col(TDFA[ty]));tdAF[ty].setMatrixAt(C[ty]++,m)};
 if(da)for(const o of TDAU){const los=e&&o.i<39;let y=EBN,rx=0,rz=0;if(los){const[x,z,w,g_,b]=tdWo(o.i,e.t);o.X=x;o.Z=z;o.W=g_?w:o.yaw;y=tHoch(TX+x,z)+(g_?abs(sin(now*8+o.i))*(b?.7:.28):0);if(b)y=max(y,TER-.3);rz=g_?.16*sin(now*8+o.i):0}else{o.X=o.x;o.Z=o.z;o.W=o.yaw;y+=.12}
   if(o.k_.off!==!!los)o.k_.off=!!los;if(o.w>now)rz+=.14*sin(now*40)*(o.w-now)*2;if(o.kipp>now){const r=o.kipp-now;rx=PI/2*min(1,(12-r)*2.600,r*1.500);y+=.25*sin(rx)}o.Y=y;o.g=lerp(o.g,o.nass>now?1.600:1,1-exp(-dt*4));zeig(o.ty,TX+o.X,y,o.Z,o.W,rx,rz,o.g)}
 for(const a of tdAlle())for(let k=0;k<a.n;k++){const[x,z,s]=tdKl(a,k),r=a.kipp-now;zeig(k===2?2:6,x,a.y,z,a.w,k?0:a.kipp>now?a.ich?PI/2*min(1,(10-r)*2.600,r*1.500):PI/2:0,a.wa>now?.12*sin(now*40):0,s);if(play&&P.mode<3&&!(a.kipp>now)&&abs(P.y-a.y)<1.900){const dx=P.x-x,dz=P.z-z,d=hypot(dx,dz)||1,R=.85*s+.3;if(d<R){P.x=x+dx/d*R;P.z=z+dz/d*R}}}
 if(play&&P.toA&&P.mode!==77){const s=.62*(P.gr||1);zeig(6,P.x-sin(P.yaw)*.45,P.y+.75*(P.gr||1)*scl(),P.z-cos(P.yaw)*.45,P.yaw+PI,0,.05*sin(now*7)*min(1,P.sp),s)}
 for(const r of remotes.values()){const a=tNetz(r,TDNZ);if(Array.isArray(a)&&a[5]===2)zeig(6,r.x-sin(r.yaw||0)*.45,r.y+.7,r.z-cos(r.yaw||0)*.45,(r.yaw||0)+PI,0,0,.62)}
 tdAK.count=n;tdAK.visible=n>0;if(n){tdAK.instanceMatrix.needsUpdate=true;tdAK.instanceColor.needsUpdate=true}tdAF.forEach((o,i)=>{o.count=C[i];o.visible=C[i]>0;if(C[i])o.instanceMatrix.needsUpdate=true});
 if(e&&da&&Math.random()<dt*6)sfxAt('klick',TX+TDAU[10].X,TDAU[10].Z,60)});
TWEG_.push(()=>{tdA=null;P.toA=P.toE=0});
const tdAuNah=(x,z)=>{let b=null,m=2.300;for(const o of TDAU){const dx=o.X-x,dz=o.Z-z,d=hypot(dx,dz);if(d<m&&abs(o.Y-P.y)<2&&(d<1||(dx*sin(P.yaw)+dz*cos(P.yaw))/d>.2)){m=d;b=o}}return b};
const TDWA=[()=>{P.kof=now+15;toast(pick(['Kaffee aus der Büchse. Heiss. Du vibrierst.','Eistee. Er war einmal Eis.']))},()=>{tdEss(25);toast('Maissuppe. Aus der Büchse. Mit Trinkhalm.')},()=>{if((S.fi|0)<capFi()){S.fi=(S.fi|0)+1;gain(1);toast('Ein Fisch. Er hat gewartet.')}else{tdEss(30);toast('Ein Fisch. Kein Platz, also gleich gegessen.')}},()=>{wachs(1.250,8);toast('Eine Socke. Zu gross. Du wächst hinein.')},()=>{P.y+=.1;toAir(0);P.vy=13;SFX.whoosh();toast('Frische Luft. Unter Druck.')},()=>{geld(1+(Math.random()*2|0));toast(pick(['Wechselgeld! Fast neu.','Ein Münzfach. Fast leer.']))}];
TKLAPS.push((x,z)=>{const o=tdAuNah(x,z);if(!o)return false;tAct('tda',o.i);return true});
TEV.tda=(by,my,i)=>{const o=TDAU[num(i,0,39)|0];if(o.kipp>now)return;const X=TX+o.X;o.w=now+.6;o.n=now-o.nt<6?o.n+1:1;o.nt=now;sfxAt('automat',X,o.Z,50);puff(X,o.Y+.5,o.Z,8,2,2);
 if(o.n>2){o.n=0;o.kipp=now+12;sfxAt('kipp',X,o.Z,60);puff(X,o.Y+.3,o.Z,30,4,3);if(my){inc('jkauto');gain(15);if((S.fi|0)<capFi())S.fi=(S.fi|0)+1;geld(2);toast('Umgekippt! Alles kommt heraus. Er steht gleich wieder auf.',1)}return}
 if(my){if(o.war>now){SFX.no();toast(pick(['Klemmt. Noch zwei Klapse, dann klemmt nichts mehr.','Bitte nicht rütteln. Rütteln hilft.']));return}o.war=now+7;gain(2);if(o.ty===6)toast('Er verkauft nur Automaten. Fünf Stäbli.');else TDWA[o.ty]()}};
// Umzug: draufsitzen
function tdUmAb(){P.mode=0;P.tdu=null;toAir(0);P.vy=5}
TMODI[79]=dt=>{const u=P.tdu,o=u&&TDAU[u.i];if(!o||!tEreig(3)){P.tdu=null;P.mode=0;toAir(0);P.vy=4;toast('Endstation. Der Automat arbeitet wieder.');return}P.x=TX+o.X;P.z=o.Z;P.y=o.Y+2.250*o.g;P.yaw=o.W;P.sp=0;P.pitch=0;P.roll=.12*sin(now*8+o.i);u.t+=dt;if(u.t>8&&!u.ok){u.ok=1;inc('jkumzug');gain(30);toast('Du führst den Umzug an. Niemand folgt dir, alle gehen baden.',1)}if(I.jp)tdUmAb()};
TKLM[79]=()=>{const o=TDAU[P.tdu.i];o.w=now+.5;SFX.automat();TDWA[o.ty===4?0:o.ty]()};TKAM[79]=()=>9;tdImmer(79);
TCTX.push((x,z)=>{if(P.mode>1)return null;const o=tdAuNah(x,z);
 if(o&&tEreig(3)&&o.i<39&&!P.toA)return{l:'Auf den Automaten sitzen',f:()=>{P.mode=79;P.tdu={i:o.i,t:0};SFX.up()}};
 if(o&&o.i===39&&!P.toA&&!(o.kipp>now))return{l:'Automat kaufen (5 Stäbli)',f:()=>{const frei=(S.jk|0)===4&&CY().g<5;if(tdA){toast('Einer pro Kunde. Deiner steht noch irgendwo.');SFX.no();return}if(!frei&&!tdZahl(5)){SFX.no();toast('Fünf Stäbli. Du hast '+CY().g+'. Klaps einen «Fast neu».');return}P.toA=1;P.toE=0;SFX.automat();inc('jkauto');gain(10);puff(P.x,P.y+1,P.z,20,3,3);toast(frei?'Auf Rechnung des Studios. Er sitzt auf deinem Rücken.':'Ein Automat aus dem Automaten. Er sitzt auf deinem Rücken.',1)}};
 for(const a of tdAlle()){for(let k=a.n-1;k>=0;k--){const[X,Z,s]=tdKl(a,k);if(hypot(X-P.x,Z-P.z)>1+.7*s||abs(a.y-P.y)>1.800)continue;
   if(a.kipp>now){if(a.ich)return{l:'Automat aufheben',f:()=>{tdA=null;P.toA=1;P.toE=0;SFX.gate()}};continue}
   if(k===2)return{l:'Fisch kaufen (1 Stäbli)',f:()=>{if(!tdZahl(1)){SFX.no();toast('Ein Stäbli. Du hast keines.');return}SFX.automat();TDWA[2]()}};
   if(a.ich&&a.n===k+1)return{l:'Kleineren Automaten kaufen (1 Stäbli)',f:()=>{if(!tdZahl(1)){SFX.no();toast('Ein Stäbli. Du hast keines.');return}tdA.n++;SFX.automat();SFX.plopp();puff(X,a.y+.5,Z,14,2,3);gain(8);if(tdA.n===3){inc('jkau3');toast('Ein Automat vom Automaten des Automaten. Der hat Fisch.',1)}else toast('Er hat Junge bekommen.')}}}}
 return null});
TKLAPS.push(()=>{for(const a of tdAlle()){const dx=a.x-P.x,dz=a.z-P.z,d=hypot(dx,dz);if(d<2.200&&abs(a.y-P.y)<2&&(d<1||(dx*sin(P.yaw)+dz*cos(P.yaw))/d>.2)){tAct('tdp',a.ich?NET.me:a.id);return true}}return false});
TEV.tdp=(by,my,id)=>{const a=id===NET.me?tdA:null,r=remotes.get(id);if(r)r.tdw_=now+.6;const q=a||(r&&tdAlle().find(q=>q.id===id));if(!q)return;sfxAt('automat',q.x,q.z,50);puff(q.x,q.y+.5,q.z,8,2,2);if(a&&!(a.kipp>now)){a.wa=now+.6;a.k=now-(a.kt||0)<6?(a.k||0)+1:1;a.kt=now;if(a.k>2){a.k=0;a.kipp=now+10;SFX.kipp();toast('Dein Automat liegt. Jetzt lässt er sich aufheben.')}}if(my&&Math.random()<.4){tdEss(10);toast('Ein Riegel fällt heraus.')}};
const tdStell=()=>P.toA&&P.mode<2?{l:'Automat hinstellen',h:.3,f:()=>{const w=P.yaw,x=P.x+sin(w)*1.400,z=P.z+cos(w)*1.400,y=gl(x,z,P.y+.5);if(abs(y-P.y)>1.200||y<-.2){SFX.no();toast('Hier steht er nicht gerade.');return}P.toA=0;tdA={x,y,z,w:w+PI,n:1,kipp:0,wa:0};SFX.dumpf();puff(x,y+.2,z,16,3,2);toast('Er steht. Er verkauft kleinere Automaten.')}}:null;tdLetzt.push([TCTX,tdStell]);

// ───────── Kiesgarten ─────────
const TDK={x:-66,z:24,b:34,t:24,px:30};let tdKi=null,tdKn=-1,tdKs=null,tdKsend=[],tdKt=0,tdKneu=0;
const tdKiX=(x,z)=>[(x-TDK.x+TDK.b/2)*TDK.px,(z-TDK.z+TDK.t/2)*TDK.px],tdKiIn=(x,z)=>abs(x-TDK.x)<TDK.b/2-.3&&abs(z-TDK.z)<TDK.t/2-.3;
function tdHark(){const{x,k}=tdKi,r=rng(9);x.fillStyle='#d9d3c6';x.fillRect(0,0,k.width,k.height);x.lineWidth=2;for(let j=0;j<k.height;j+=9){for(const[d,c]of[[0,'rgba(120,112,100,.55)'],[2.500,'rgba(255,252,244,.8)']]){x.strokeStyle=c;x.beginPath();for(let i=0;i<=k.width;i+=30)x.lineTo(i,j+d+4*sin(i*.012+j*.02));x.stroke()}}
 for(const[a,b,q]of[[-8,-4,1.500],[-5.800,-5.400,.8],[7,3,1.900],[9.600,4.600,.9],[2,-7,.8]]){const X=(a+TDK.b/2)*30,Y=(b+TDK.t/2)*30;for(let i=5;i>=0;i--){x.beginPath();x.ellipse(X,Y,q*30+8+i*11,q*26+8+i*11,0,0,TAU);x.fillStyle=i%2?'#cfc8ba':'#e6e0d3';x.fill();x.strokeStyle='rgba(120,112,100,.5)';x.stroke()}x.fillStyle='#8fa36a';x.beginPath();x.ellipse(X,Y,q*30+7,q*26+7,0,0,TAU);x.fill()}
 for(let i=0;i<3000;i++){x.fillStyle=r()<.5?'rgba(90,84,76,.25)':'rgba(255,255,255,.4)';x.fillRect(r()*k.width,r()*k.height,2,2)}tdKi.tx.needsUpdate=true}
function tdFurche(a,b){const x=tdKi.x,[X,Y]=tdKiX(...a),[U,V]=tdKiX(...b),l=hypot(U-X,V-Y)||1,nx=-(V-Y)/l,ny=(U-X)/l;x.lineCap='round';for(const[o,w,c]of[[0,25,'#c4bcad'],[0,17,'#b2a999'],[12.500,3,'#fbf8f0'],[-12.500,3,'#fbf8f0'],[4,2,'#8f8777'],[-4,2,'#8f8777'],[0,2,'#ddd6c8']]){x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(X+nx*o,Y+ny*o);x.lineTo(U+nx*o,V+ny*o);x.stroke()}tdKneu=1}
TBAU.push(function*(g){const k=document.createElement('canvas');k.width=TDK.b*30;k.height=TDK.t*30;const tx=new T.CanvasTexture(k);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;tdKi={k,x:k.getContext('2d'),tx};tdHark();yield .6;const o=new T.Mesh(new T.PlaneGeometry(TDK.b,TDK.t).rotateX(-PI/2),patch(new T.MeshStandardMaterial({map:tx,roughness:1}),'tdkies',{color:`diffuseColor.rgb*=.8+.4*vn(vWP.xz*24.);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*.1;`}));o.position.set(TX+TDK.x,EBN+.07,TDK.z);o.receiveShadow=true;g.add(o)});
const tdSuna=()=>typeof TLSUNA==='undefined'||!TLSUNA?null:TLSUNA,TDSU=tdPer(()=>{const s=tdSuna();return s?{x:tdWelt(s.x),y:s.y,z:s.z}:{}},TX-83,EBN,30),tdSag=t=>{sag_(TDSU,t.length>46?t.slice(0,44)+' …':t);toast('Suna: '+t)};
function tdNote(p){let L=0,dr=0,W=0,cx=0,cz=0;for(let i=1;i<p.length;i++){const a=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);L+=a;if(i>1){const w=adiff(atan2(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]),atan2(p[i-1][0]-p[i-2][0],p[i-1][1]-p[i-2][1]));dr+=w;W+=abs(w)}}for(const q of p){cx+=q[0]/p.length;cz+=q[1]/p.length}
 const R=p.map(q=>hypot(q[0]-cx,q[1]-cz)),m=R.reduce((a,b)=>a+b)/R.length,v=sqrt(R.reduce((a,b)=>a+(b-m)**2,0)/R.length)/m,zu=hypot(p[0][0]-p.at(-1)[0],p[0][1]-p.at(-1)[1]);
 if(abs(dr)>5&&zu<m*1.100&&v<.26&&m>1)return[5.500,'Ein Kreis. Dreissig Jahre habe ich darauf gewartet.'];if(W>9&&abs(dr)<4)return[4.500,'Eine Welle. Der Kies wird seekrank. Schön.'];if(abs(dr)>8)return[4,'Eine Spirale. Sie führt nirgends hin. Wie wir alle.'];if(L<4)return[1,'Das ist ein Bauch. Mehr sehe ich nicht.'];if(W<.5)return L>12?[5,'Eine Gerade. Die habe ich auch schon versucht.']:[3,'Gerade, aber kurz. Wie die Ferien.'];return L>18?[3.500,'Viel Weg, wenig Ziel. Ein Wanderer.']:pick([[2,'Hier wollte jemand abbiegen und hat es bereut.'],[2.500,'Eine Banane. Der Kies kennt keine Bananen.'],[3,'Mutig. Falsch, aber mutig.'],[1.500,'Mein Hund macht das besser. Ich habe keinen Hund.']])}
function tdBewerte(){const p=tdKs;tdKs=null;if(p.length<5)return;const[n,t]=tdNote(p);inc('jkkies');gain(round(n*3));tdSag('«'+t+'» Note '+String(n).replace('.',','));if(n===5.500){inc('jkkreis');SFX.fanfare();confetti(P.x,P.y+1,P.z,40)}}
TTAKT.push(dt=>{const n=floor(ck()/240);if(n!==tdKn){if(tdKn>=0){tdHark();if(tDa(TDK.x,TDK.z,60)){sfxAt('schnee',TX+TDK.x,TDK.z,50);for(let i=0;i<20;i++)puff(TX+TDK.x-16+i*1.700,EBN+.2,TDK.z,4,1,1);tdSag('Einmal geharkt. Bitte wieder ruinieren.')}}tdKn=n}
 if(!play)return;const x=tdX(),z=P.z,da=tdKiIn(x,z)&&P.y<EBN+.8;
 if(da&&P.mode===1){const v=hypot(P.vx,P.vz);if(v>.6&&v<8&&hypot(I.x,I.y)>.3){const k=1+dt*2.200;P.vx*=k;P.vz*=k}if(!tdKs)tdKs=[[x,z]];else{const l=tdKs.at(-1);if(hypot(l[0]-x,l[1]-z)>.45){tdFurche(l,[x,z]);if(!tdKsend.length)tdKsend.push(r2(l[0]),r2(l[1]));tdKsend.push(r2(x),r2(z));tdKs.push([x,z]);if(tdKs.length>160)tdKs.shift();if(Math.random()<.4)puff(P.x,P.y+.1,P.z,2,1.500,1.500)}}}else if(tdKs)tdBewerte();
 if(tdKsend.length>18||tdKsend.length&&!tdKs){tAct('tdk',...tdKsend.splice(0,20));if(tdKs)tdKsend=[r2(tdKs.at(-1)[0]),r2(tdKs.at(-1)[1])];else tdKsend=[]}
 if(tdKneu&&now>tdKt){tdKt=now+.1;tdKneu=0;tdKi.tx.needsUpdate=true}});
TEV.tdk=(by,my,...p)=>{if(my)return;for(let i=2;i+1<min(p.length,24);i+=2){const q=[0,1,2,3].map(j=>num(p[i-2+j],-100,60,NaN));if(q.every(isFinite))tdFurche([q[0],q[1]],[q[2],q[3]])}};

// ───────── Kapselhotel: eine Kommode zum Mitfahren ─────────
let tdKO=0b0100001000100101,tdKN=0,tdKM=null,tdKS=null;const TDSB=Array.from({length:16},(_,i)=>({i,...tSchub(i),o:tdKO>>i&1,f:null,v:null,gast:i%3===1&&i>2})),tdSpr=['Besetzt!','Tür zu, es zieht!','Ich hatte Socken gebucht, unten links.','Wir sind hier in der zweiten Schublade. Bitte leise.','Gute Nacht. Schon wieder.'];
const tdSx=s=>TKH.x+5.350+s.o*2.700,tdSz=s=>TKH.z-s.u;
TBAU.push(function*(g){
 tdKM=tdIM(g,merge([[RBX(3.300,2.600,.18),'#d9a05f',M4(0,1.400,0)],[RBX(2.900,2.200,.06),'#c98f5a',M4(0,1.400,.09)],[SPH,'#ffc22e',M4(0,1.400,.2,0,0,0,.17)],[RBX(3.200,.18,3),'#a8743f',M4(0,.2,-1.500)],...[-1,1].map(s=>[RBX(.12,.6,3),'#c98f5a',M4(s*1.560,.5,-1.500)]),[RBX(2.400,.22,2.500),'#f7f3ea',M4(0,.4,-1.450)],[RBX(2.420,.12,1.500),'#2f5fa8',M4(0,.5,-1.050)],[RBX(1.200,.18,.5),'#fff',M4(0,.58,-2.400)]]),16);yield .5;
 tdKS=tdIM(g,merge([[LOFT([[-.9,.3,.2,0],[-.2,.44,.3,0],[.5,.4,.26,0],[.8,.2,.14,0]],14),'#e8364f',M4(0,.72,-1.100)],[SPH,p=>p.y>.98||p.z<-2.380?'#3a2a24':'#e8ac84',M4(0,.82,-2.200,0,0,0,.25)],...[-1,1].map(s=>[RBX(.09,.02,.02),'#3a2a24',M4(s*.09,1.040,-2.080,-.9)]),[new T.ConeGeometry(.13,.5,10),'#fff6ea',M4(0,.86,-2.600,-1.500)]]),6);
 for(const s of TDSB){s.f=addS({t:0,x:TX+TKH.x+6.600,z:tdSz(s),hx:1.350,hz:1.600,c:1,s:0,y0:s.y,y1:s.y+.52,off:!s.o});s.v=addS({t:0,x:TX+TKH.x+8.050,z:tdSz(s),hx:.1,hz:1.650,c:1,s:0,y0:s.y,y1:s.y+2.700,off:!s.o,th:1})}});
const tdIn=()=>{const x=tdX(),z=P.z;return P.mode<5&&x>TKH.x+5.100&&x<TKH.x+8.100?TDSB.find(s=>tdKO>>s.i&1&&abs(z-tdSz(s))<1.650&&P.y>s.y+.2&&P.y<s.y+1.900):null};
TTAKT.push(dt=>{if(!tDa(TKH.x,TKH.z,120)){tdKM.visible=tdKS.visible=false;return}tdKM.visible=tdKS.visible=true;let n=0;for(const s of TDSB){const z=tdKO>>s.i&1;s.o=lerp(s.o,z,1-exp(-dt*9));const an=s.o>.6&&!!z;if(s.f.off===an){s.f.off=s.v.off=!an}const m=M4(TX+tdSx(s),s.y,tdSz(s),0,PI/2,0);tdKM.setMatrixAt(s.i,m);if(s.gast&&s.o>.05&&n<6)tdKS.setMatrixAt(n++,tdM.copy(m).multiply(M4(0,.02*sin(now*1.500+s.i),0)))}tdKM.count=16;tdKM.instanceMatrix.needsUpdate=true;tdKS.count=n;tdKS.instanceMatrix.needsUpdate=true});
const tdHoch=i=>i>11?-1:(i%4+1)%4+((i>>2)+1)*4;
TKLAPS.push((x,z)=>{let s=tdIn();if(!s){if(x<TKH.x+5||x>TKH.x+10.500)return false;let m=2.600;for(const q of TDSB){const d=hypot(x-tdSx(q),z-tdSz(q))+max(0,abs(P.y-q.y-.5)-1.600)*3;if(d<m){m=d;s=q}}}if(!s)return false;tAct('tds',s.i);return true});
TEV.tds=(by,my,i)=>{i=num(i,0,15)|0;const s=TDSB[i],auf=tdKO>>i&1,drin=play&&tdIn()===s,x=TX+tdSx(s),z=tdSz(s);tdKN=1;sfxAt('schub',x,z,60);puff(x,s.y+1,z,8,2,1);let j;
 if(auf){tdKO&=~(1<<i);j=tdHoch(i);if(j<0||tdKO>>j&1){let k=(i*7+3)%16;while(tdKO>>k&1||k===i)k=(k+1)%16;if(j<0||!drin)j=j<0?k:j;tdKO|=1<<k}if(j>=0)tdKO|=1<<j}
 else{tdKO|=1<<i;let k=(i+11)%16;while(!(tdKO>>k&1)||k===i)k=(k+1)%16;j=k;tdKO&=~(1<<k)}
 if(s.gast&&auf)sag_({ph:i,x,y:s.y-.6,z},pick(tdSpr));
 if(drin){SFX.wupp();P.vx=P.vz=0;P.safe=now+1;if(i>11){P.x=TX+TKH.x-1;P.z=TKH.z+3;P.y=EBN+12.700;P.mode=0;toAir(0);P.vy=7;inc('jkkapsel');gain(30);confetti(P.x,P.y+1,P.z,30);toast('Oberste Schublade. Du bist jetzt das Dach.',1)}
  else{const q=TDSB[tdHoch(i)];q.o=1;q.f.off=q.v.off=false;P.x=TX+TKH.x+6.700;P.z=tdSz(q);P.y=q.y+.55;P.mode=0;gain(4);toast('Zu. Und woanders wieder auf: '+['','zweiter','dritter','vierter'][q.i>>2]+' Stock')}}
 else if(my){gain(2);if(!auf)toast(pick(['Aufgeschoben. Irgendwo ging eine zu.','Schublade auf. Bitte leise zuklapsen.']))}};
TANK.push(()=>{for(const r of remotes.values()){const a=tNetz(r,TDNZ);if(Array.isArray(a)&&a[6]){tdKO=num(a[6],0,65535,tdKO)|0;tdKN=1;break}}});
TCTX.push(()=>{if(P.mode>1)return null;const s=tdIn();return s?{l:'Schlafen',h:.6,f:()=>{fade(()=>{S.en=100;SFX.schnarch();inc('jkschl');toast(pick(['Geschlafen wie ein Pullover.','Ausgeruht. Die Falten gehen wieder raus.','Acht Stunden in zwei Sekunden. Pünktlich.']))})}}:null});

// ───────── Rettichfeld ─────────
const TDR=[],TDHAUS=[-126,68];{const r=rng(88);for(let i=0;i<7;i++)for(let j=0;j<6;j++){const x=-143+i*8+(r()-.5)*2.500,z=44+j*7.200+(r()-.5)*2.500;if(hypot(x-TDHAUS[0],z-TDHAUS[1])<6.500||x>-95.500||abs(x+120)>25.500||abs(z-62)>20.500)continue;TDR.push({i:TDR.length,x,z,s:r()<.2?6+r()*3:2+r()*2.600,w:r()*6,t:-99,nass:0,g:1,b:0})}}
let tdRM=null;const TDHA=['«Besetzt. Wir sind am Wachsen.»','«Der Rettich ist nicht da. Ich bin das Wohnzimmer.»','«Bitte nicht ziehen! Letztes Mal war das Bad im ersten Stock.»','«Wir kaufen nichts. Wir SIND das Gemüse.»','«Komm wieder im Herbst. Dann haben wir ein zweites Zimmer.»'];let tdHT=-99,tdHn=0;
TBAU.push(function*(g){
 tdRM=tdIM(g,merge([[LOFT([[-1,.02,.02,0],[-.6,.12,.12,0],[-.1,.21,.21,0],[.24,.24,.24,0],[.34,.15,.15,0]],14).rotateX(-PI/2),p=>p.y>.2?'#cfe0a0':abs(sin(p.y*19))<.12?'#e3ddd0':'#fbf8f1'],...Array.from({length:7},(_,i)=>[LOFT([[0,.02,.02,0],[.28,.12,.03,.05],[.5,.02,.02,.16]],6),i%2?'#5f9a3e':'#7fb84e',M4(0,.32,0,-PI/2+.5+.1*(i%3),i*.9,0,1).multiply(M4())])]),TDR.length);yield .4;
 for(const o of TDR)addS({t:1,x:TX+o.x,z:o.z,r:.14*o.s,y0:EBN-1,y1:EBN+.32*o.s,th:o.s<4?1:0});
 const[hx,hz]=TDHAUS,o=mesh(merge([[LOFT([[-1,5.600,5.600,0],[1.500,6.300,6.300,0],[4,6.400,6.400,0],[5.500,5.200,5.200,0],[6.400,2.400,2.400,0],[6.600,.1,.1,0]],26).rotateX(-PI/2),p=>p.y>5.300?'#d3e2a6':abs(sin(p.y*2.300+sin(p.x*.8)))<.06?'#ddd6c6':'#fbf8f1'],...Array.from({length:9},(_,i)=>[LOFT([[0,.2,.2,0],[1.800,.75,.16,.3],[3.200,.1,.1,1]],8),i%2?'#5f9a3e':'#7fb84e',M4(0,6.300,0,-PI/2+.45+.12*(i%3),i*.7,0)]),[cyl(.35,.35,1.600,10),'#8b5a4a',M4(1.900,5.900,-.8)],[RBX(2,.2,1.500),'#8b8790',M4(0,.1,3.900)],[RBX(2.300,.18,1.400),'#4a5a78',M4(0,3.150,3.600,.25)]]),tM);o.position.set(TX+hx,EBN,hz);g.add(o);addS({t:1,x:TX+hx,z:hz,r:3.100,y0:EBN-1,y1:EBN+6});tBild('tuer',hx,EBN+1.550,hz+3.300,0,1.500,2.600);for(const s of[-1,1])tBild('fen',hx+s*2.150,EBN+2.300,hz+2.600,s*.68,1.300,1.300)});
TKLAPS.push((x,z)=>{let b=null,m=2.300;for(const o of TDR){const dx=o.x-x,dz=o.z-z,d=hypot(dx,dz)-.2*o.s;if(d<m&&(dx*sin(P.yaw)+dz*cos(P.yaw))/(hypot(dx,dz)||1)>.2){m=d;b=o}}if(b&&P.y<EBN+3){tAct('tdr',b.i);return true}if(tNah(...TDHAUS)<5.600){tAct('tdr',-1);return true}return false});
TEV.tdr=(by,my,i)=>{i=num(i,-1,TDR.length-1)|0;if(i<0){tdHT=now;sfxAt('dumpf',TX+TDHAUS[0],TDHAUS[1],60);sag_({ph:0,x:TX+TDHAUS[0],y:EBN+1,z:TDHAUS[1]+3.500},pick(['Wer rüttelt am Haus?!','Das Klavier! Es rollt!','Wir sind verwurzelt!']));if(my)gain(4);return}const o=TDR[i];if(now-o.t<3.500)return;o.t=now;sfxAt('plopp',TX+o.x,o.z,60);puff(TX+o.x,EBN+.3,o.z,16,3,4);if(my){gain(5);inc('jkrett');if(S.s.jkrett%7===1)toast(pick(['Er springt. Rettiche sind schreckhaft.','Kurz gelüftet. Er geht von selbst zurück.','Umgetopft. In der Luft.']))}};
TTAKT.push(dt=>{if(!(tdRM.visible=tDa(-120,62,150)))return;for(const o of TDR){o.g=lerp(o.g,o.nass>now?1.800:1,1-exp(-dt*3));const a=now-o.t,gr=o.s>5;let y=0,rx=0,rz=.03*sin(now+o.i),w=o.w;if(a<3.500){if(gr){rz+=.2*sin(a*14)*exp(-a*1.300)}else if(a<1.600){const k=a/1.600;y=o.s*1.700*4*k*(1-k)+o.s*.9*sin(k*PI);rx=k*TAU;w+=a*5}else{const k=(a-1.600)/1.900;y=o.s*.35*max(0,1-k*1.600)*abs(cos(k*9));rz+=.25*sin(k*26)*(1-k);if(!o.b){o.b=1;puff(TX+o.x,EBN+.2,o.z,14,3,2);sfxAt('dumpf',TX+o.x,o.z,40)}}}else o.b=0;tdRM.setMatrixAt(o.i,M4(TX+o.x,EBN+y,o.z,rx,w,rz,o.s*o.g))}tdRM.count=TDR.length;tdRM.instanceMatrix.needsUpdate=true});
TCTX.push((x,z)=>{if(P.mode>1)return null;if(hypot(x-TDHAUS[0],z-TDHAUS[1]-4)<1.900)return{l:'Anklopfen',f:()=>{SFX.gate();SFX.klick();setTimeout(()=>{toast(TDHA[tdHn++%TDHA.length]);if(!S.s.jkrh){inc('jkrh');gain(15)}},450)}};
 for(const o of TDR)if(hypot(o.x-x,o.z-z)<.2*o.s+1.300&&P.y<EBN+1&&now-o.t>3.500&&!(o.ess>now))return{l:'Vom Rettich abbeissen',f:()=>{o.ess=now+15;o.t=o.s>5?now:o.t;tdEss(18);puff(P.x,P.y+1,P.z,8,2,2);toast(pick(['Scharf. Der Rettich findet dich auch scharf.','Knackig. Er hat nichts gemerkt.','Drei Meter Gemüse. Du schaffst zwei Bissen.']))}};return null});

// ───────── Riesensocke ─────────
TCTX.push((x,z)=>P.mode<2&&hypot(x-126,z-113.300)<1.900&&P.y<EBN+2?{l:'In die Socke kriechen',f:()=>{P.toE=0;SFX.gate();sag_({ph:3,x:TX+126,y:EBN+1.500,z:113},pick(['Wer klopft da an die Ferse?','Bitte unten links abbiegen!','Das Loch ist die Küche!']));tBogen(()=>[126,EBN+.6,109.500],.55,.2,()=>{SFX.wupp();P.x=TX+126;P.z=110;P.y=EBN+8.300;P.mode=0;toAir(0);P.vy=16;P.vx=rnd(-3,3);P.vz=5;P.safe=now+1;puff(P.x,P.y,P.z,30,4,5);inc('jksocke');gain(20);toast(pick(['Oben hinaus. Dritter Stock, Bund.','Die Socke hat dich ausgezogen.']),1)})}}:null);

// ───────── Zwölf Läden ─────────
let tdReg=0,tdBla=0,tdBM=null,tdTee=0,tdFrag=0,tdSing=0;
const TDCO=[['… und darum trug er keine Hose.','Er hatte sie dem Hund geliehen.','Seite 1: Ein Mann ohne Hose tritt auf.'],['ENDE.','Das Monster war die ganze Zeit müde.','Es kommt! Es kommt! Rennt!','Titelseite. Aha. Von hinten anfangen.'],['«Zehn Minuten», sagte er. «Nur zehn Minuten.»','Vor sechzig Jahren stieg ein dicker Mann ins Bad.','Eine wahre Geschichte. Umschlag: ein Berg.']];
const TDLA=[
 ()=>{if(!tdZahl(2)){geld(3);SFX.schwapp();toast('Kein Geld? Dann Abwasch. Drei Stäbli Lohn.');return}tdEss(50);SFX.schwapp();toast(pick(['Schlürf. Die Nudel hat kein Ende. Du schon.','Eine Nudel, eine Schüssel, ein langer Abend.']))},
 ()=>{SFX.schwapp();P.mode=1;P.vx=(tdX()>0?-1:1)*9;P.vz=(P.z<72?1:-1)*15;for(let i=0;i<12;i++)puff(P.x+rnd(-1,1),P.y+.4,P.z+rnd(-1,1),2,1,2,2);toast('Seife. Du verlässt den Laden zügig.')},
 ()=>{tdReg=now+9;const o=TDQ.filter(o=>o.k===2&&!o.frei).sort((a,b)=>tNah(a.x,a.z)-tNah(b.x,b.z))[0];if(o)o.t=now+25;SFX.schwapp();toast('Es regnet sofort. Nur auf dich. Der Schirm draussen quillt.')},
 ()=>{if(now<tdSing)return;tdSing=now+5.500;SFX.sing();const p=[11,34,7,68,99,2][Math.random()*6|0];setTimeout(()=>{if(!WELT)return;SFX.applaus();toast(p+' von 100 Punkten. Applaus ab Band.',1);gain(p>90?25:6);inc('jksing');if(p>90)confetti(P.x,P.y+2,P.z,50)},3700)},
 ()=>{if(P.tdMg>now){toast('Der Magnet zeigt einen Magnetladen. Darin hängt ein Magnet.');return}P.tdMg=now+40;geld(2);puff(P.x,P.y+1,P.z,12,2,3);toast(pick(['Zwei Stäbli kleben an dir. Magnetisch.','Du ziehst Kleingeld an. Und einen Löffel.']))},
 ()=>{SFX.automat();toast('Der Greifer hat dich!',1);const z0=P.z;tBogen(()=>[tdX()>0?6:-6,EBN+4.200,z0],1.100,.6,()=>{SFX.no();const z=clamp(z0+pick([-19,-12,13,20]),36,108);tBogen(()=>[0,EBN+.1,z],1.200,.9,()=>{SFX.dumpf();setBebe(.15);inc('jkgreif');gain(6);toast(pick(['Knapp daneben. Wie immer.','Hauptgewinn: Du, zwei Läden weiter.']))})})},
 ()=>{P.puB=now+7;P.puN=1;SFX.piepst();toast('Elf Sekunden vorgestellt. Du hast Vorsprung. Renn!',1)},
 ()=>{wachs(1.550,14);SFX.wring();toast('Grösse 212. Passt. Du bist hineingewachsen.')},
 ()=>{tdFrag++;if(tdFrag%4){SFX.murmel();toast(['','«Der Ausgang? Geradeaus.»','«Immer noch geradeaus. Es gibt nur geradeaus.»','«Die Familie vor Ihnen fragt seit vier Tagen.»'][tdFrag%4]);return}toast('«Wir helfen Ihnen.»',1);SFX.wupp();tBogen(()=>[0,EBN,121],1.500,1.600,()=>{SFX.dumpf();gain(12);inc('jkausg');toast('Ausgang gefunden. Er war geradeaus.')})},
 ()=>{tdEss(22);if(++tdTee%3===0){P.y+=.1;toAir(0);P.vy=12;for(let i=0;i<6;i++)puff(P.x,P.y+i*.3,P.z,4,1,3,-1);SFX.dose_();toast('Dritter Tee. Du stehst unter Dampf.',1)}else toast(pick(['Tee. Er zieht noch. Du auch.','Heiss. Du wartest. Jetzt lauwarm.']))},
 ()=>rede('Comic, von hinten gelesen',pick(TDCO)),
 ()=>{tdBla=now+7;P.y+=.1;toAir(0);P.vy=11;P.tdBz=now;SFX.wachs();inc('jkgummi');toast('Die Blase trägt dich. Noch.')}];
const TDKR=['Die Nudel bitte nicht erschrecken!','Es schäumt! Es schäumt!','Drinnen öffnen bringt Glück. Uns.','Das war der Refrain!','Vorsicht, die ziehen sich an!','Nicht rütteln. Das macht der Greifer.','Jetzt gehen sie zwölf Sekunden vor.','Die gehören paarweise!','Auskunft: Das war ein Klaps.','Pst. Der Tee schläft.','Band 41 bis 60! Alphabetisch!','Klebt das? Es klebt.'];
TBAU.push(function*(g){bau(()=>{kFrame(TX,EBN+.16,72,0);const B=(i,f)=>{const[s,z]=tLadX(i);f(s*8,z-3.200,s,s*8.700,z+3)};
  B(0,(x,z,s,a,b)=>{for(let k=0;k<4;k++)kP('cyl 14 1.500',M4(x,.95,z-1.900+k*1.250,0,0,0,.16,.16,.16),k%2?'#d8322f':'#fff6ea');kCyl(a,0,b,.7,1,'#30364d',18,1.100);kP('cyl 18 1',M4(a,1,b,0,0,0,.66,.05,.66),'#ffe9a8')});
  B(1,(x,z,s,a,b)=>{for(let k=0;k<5;k++)kP('sph 10 8',M4(x,1.080,z-2+k,0,0,0,.17,.13,.2),['#ff9fc4','#9fe0d8','#ffe08a'][k%3]);kP('sph 16 12',M4(a,.9,b,0,0,0,.8,.7,1),'#ffd23d');kP('sph 12 9',M4(a,1.800,b+.5,0,0,0,.45),'#ffd23d');kP('box',M4(a,1.650,b+.95,0,0,0,.36,.1,.35),'#ff7a1a');if(!kS)kBox(a,0,b,1.200,1.500,1.600,'#000',2)});
  B(2,(x,z,s,a,b)=>{kCyl(a,0,b,.45,.7,'#6b4631',14);for(let k=0;k<5;k++)kP('cyl 8 .20',M4(a+cos(k*1.260)*.25,.3,b+sin(k*1.260)*.25,.1*cos(k),0,.1*sin(k),.09,1.300,.09),['#d8322f','#2f5fa8','#ffc22e','#1fae9a','#8a5bc0'][k])});
  B(3,(x,z,s,a,b)=>{kBox(a,0,b,3,.3,4,'#8a5bc0',1);kCyl(a-s*.6,.3,b,.04,1.300,'#30364d',8,1,2);kP('sph 10 8',M4(a-s*.6,1.700,b,0,0,0,.13,.16,.13),'#1a1d2e');for(const k of[-1,1]){kBox(a+s*1,.3,b+k*1.500,.6,1.500,.7,'#1a1d2e',1);kP('sph 10 8',M4(a+s*.72,1.250,b+k*1.500,0,0,0,.1,.24,.24),'#5d6478')}kP('sph 14 10',M4(a,3.800,b,0,0,0,.36),hdr(2.400,1.200,2.600))});
  B(4,(x,z,s,a,b)=>{kBox(a,0,b,.7,.5,.7,'#8b8790',1);kP('tor 20 .28',M4(a,1.400,b,PI/2,0,0,.62),'#d8322f');for(const k of[-1,1])kP('box',M4(a+k*.62,.55,b,0,0,0,.34,.45,.34),'#dfe6ee')});
  B(5,(x,z,s,a,b)=>{kBox(a,0,b,2,1,2.200,'#ff6f9c',1);for(const i of[-1,1])for(const j of[-1,1])kBox(a+i*.93,1,b+j*1.030,.12,2.100,.12,'#fff',0);kBox(a,3.050,b,2.100,.4,2.300,'#2f5fa8',0);kBox(a,2.600,b,.08,.5,.08,'#8f95a8',0);for(let k=0;k<3;k++)kP('box',M4(a+cos(k*2.100)*.16,2.300,b+sin(k*2.100)*.16,sin(k*2.100)*.5,0,-cos(k*2.100)*.5,.06,.36,.06),'#ffc22e');for(let k=0;k<9;k++)kP('sph 8 6',M4(a-.6+(k%3)*.6,1.200,b-.6+(k/3|0)*.6,0,0,0,.27),['#e8364f','#ffb81c','#19a974','#2f6bff'][k%4])});
  B(6,(x,z,s,a,b)=>{kBox(a,0,b,.9,3.200,1.200,'#5b3a28',1);kP('cyl 20 1',M4(a-s*.42,2.500,b,0,0,s*PI/2,.42,.08,.42),'#fff');kBox(a-s*.52,2.500,b,.03,.3,.05,'#1d2433',0);kP('box',M4(a-s*.52,2.500,b,1.200,0,0,.03,.22,.05),'#1d2433');kP('sph 10 8',M4(a-s*.5,1,b,0,0,0,.05,.2,.2),'#ffc22e')});
  B(7,(x,z,s,a,b)=>{for(let k=0;k<3;k++){kP('box',M4(a,.1+k*.62,b+k*.3-.4,0,.3*k,0,1.100,.55,.6),['#e8364f','#2f5fa8','#1fae9a'][k]);kP('box',M4(a-s*.6,.1+k*.62,b+k*.3-.4,0,.3*k,0,.8,.45,.5),['#fff6ea','#ffc22e','#fff6ea'][k])}if(!kS)kBox(a,0,b,1.300,1.800,1.200,'#000',2)});
  B(8,(x,z,s,a,b)=>{kCyl(a,0,b,.08,2.900,'#5d6478',8,1,2);for(let k=0;k<4;k++)kP('box',M4(a,1.400+k*.36,b+.5,0,.05*k,0,.1,.26,1.300),['#1fae5a','#2f5fa8','#d8322f','#ffc22e'][k]);kP('sph 10 8',M4(x,1.080,z,0,0,0,.14,.1,.14),'#ffc22e')});
  B(9,(x,z,s,a,b)=>{kP('sph 14 10',M4(x,1.120,z,0,0,0,.24,.19,.24),'#30364d');kP('tor 12 .14',M4(x,1.350,z,PI/2,0,0,.16),'#30364d');for(let k=0;k<3;k++)kP('cyl 10 1.300',M4(x,.95,z-1.500+k*.45,0,0,0,.08,.12,.08),'#8fc256');kBox(a,0,b,2.200,.35,2.200,'#6b4631',1);for(const k of[-1,1])kBox(a,0,b+k*1.600,.9,.16,.8,'#d8322f',0)});
  B(10,(x,z,s,a,b)=>{for(let k=0;k<14;k++)kP('box',M4(a+.04*sin(k*3),k*.13,b+.05*cos(k*2),0,.2*sin(k*5),0,.7,.12,.95),['#ffb81c','#e8364f','#2f6bff','#fff6ea'][k%4]);kP('box',M4(a,0,b+1.400,0,.4,0,.6,1.100,.8),'#2f5fa8');if(!kS)kBox(a,0,b,.8,1.800,1,'#000',2)});
  B(11,(x,z,s,a,b)=>{kCyl(a,0,b,.35,1.100,'#d8322f',14,.7);kP('sph 18 14',M4(a,1.800,b,0,0,0,.8),'#dff1fb');for(let k=0;k<26;k++)kP('sph 6 5',M4(a+.72*cos(k*2.400)*sin(k*.6+.4),1.800+.7*cos(k*.6+.4),b+.72*sin(k*2.400)*sin(k*.6+.4),0,0,0,.14),['#ff6fae','#ffb81c','#7ed957','#2f6bff'][k%4]);kP('cyl 14 .60',M4(a,2.500,b,0,0,0,.45,.35,.45),'#d8322f')});
 },tM,g);yield .8;tdBM=mesh(merge([[SPH,'#ff8fbf']]),SHINY);tdBM.visible=false;g.add(tdBM)});
const tdLad=(x,z)=>{const a=abs(x);if(a<4.300||a>10.800||P.y>EBN+3||z<31||z>113)return-1;const k=clamp(floor((115.900-z)/14),0,5);return k*2+(x>0?1:0)};
TCTX.push((x,z)=>{if(P.mode>1)return null;const i=tdLad(x,z);if(i<0)return null;const[s,Z]=tLadX(i),q=z-72-Z;if(!(abs(q+3.200)<3.200&&abs(abs(x)-8)<2.300||hypot(abs(x)-8.700,q-3)<2.400))return null;return{l:TLAD[i][1],f:()=>TDLA[i]()}});
TKLAPS.push((x,z)=>{const i=tdLad(x,z);if(i<0||abs(x)<5.300)return false;tAct('tdl',i,r2(P.x),r2(P.z));return true});
TEV.tdl=(by,my,i,a,b)=>{i=num(i,0,11)|0;const x=num(a,TX-12,TX+12,TX),z=num(b,30,115,72),[s,Z]=tLadX(i);sfxAt(i===3?'applaus':i===1||i===9?'schwapp':'automat',x,z,40);const X=TX+s*10;for(let k=0;k<4;k++)confetti(X,EBN+1+k*.6,72+Z+3-k*2,4,2);sag_({ph:i,x:TX+s*9,y:EBN+.4,z:72+Z-3},TDKR[i]);if(my){if(i===11)P.vy=0;if(now>(P.tdLg||0)){P.tdLg=now+6;gain(4)}if(i===5&&Math.random()<.3){geld(1);toast('Es fällt etwas heraus. Ein Stäbli.')}}};
TTAKT.push(dt=>{if(!play)return;if(tdReg>now){for(let i=0;i<2;i++)puff(P.x+rnd(-.8,.8),P.y+3.200,P.z+rnd(-.8,.8),1,.2,-3,9,.5);puff(P.x+rnd(-1,1),P.y+3.400,P.z+rnd(-1,1),1,.4,.2,0,.5);if(P.sp<.4&&tdReg-now<4&&!P.toE&&!P.toA&&P.mode<2){P.toE=1;tdReg=0;toast('Ein Eimer Regen. Auch Quellwasser.')}}
 const b=tdBla>now;tdBM.visible=b;if(b){const k=min(1,(now-P.tdBz)*1.500),s=.7*k*(P.gr||1);tdBM.position.set(P.x+sin(P.yaw)*(.35+s),P.y+.95*scl()+s*.3,P.z+cos(P.yaw)*(.35+s));tdBM.scale.setScalar(s+.05*sin(now*5));if(P.mode===4){P.vy=max(P.vy,-1.200);if(I.jump)P.vy=max(P.vy,1.500)}else if(now-P.tdBz>1&&P.mode!==4)tdBla=now}else if(P.tdBz){P.tdBz=0;SFX.plopp();puff(P.x,P.y+1,P.z,16,3,3)}});
TWEG_.push(()=>{tdReg=tdBla=0;P.tdBz=0;P.tdf=P.tdu=null});
// Rundumklapse und Reitfische treffen auch Rettiche und Automaten
TTREF.push((n,x,y,z,R)=>{for(const o of TDR)if(o.s<5&&now-o.t>4)n({x:TX+o.x,y:EBN,z:o.z},()=>tAct('tdr',o.i));for(const o of TDAU)if(!(o.kipp>now)&&!(o.war>now))n({x:TX+o.X,y:o.Y,z:o.Z},()=>tAct('tda',o.i))});
// Was erst drankommen soll, wenn sonst nichts zuständig ist (auch nach den Dateien weiter hinten im Alphabet)
tdLetzt.push([TKLAPS,tdBergKlaps]);
TBAU.push(function*(){for(const[l,f]of tdLetzt)if(!l.includes(f))l.push(f)});
