// ═════════ Drunten: die Insel, die richtig hängt. Masse und Prüfung: quelle/plan/australien.md und australien.mjs ═════════
// Örtliche Masse mit Mitte 0/0. Im Spiel liegt sie bei x QX. Modi: 86 Decke, 87 zur Decke oder zum Boden fallen, 88 Känguru, 89 Emu, 90 Surfen, 91 Schraube, 92 Himmelssturz
const QX=6750,QEB=5,QTA=30,QSR=18,QGR=6,QSCH=[110,-120],QSTR=[112,150],QTAF={x:-65,z:-60,b:190,t:100};
// Deckel über der Schlucht: Unterseite QDE.y0 ist der Boden von Oberdrunten
const QDE={x0:-120,x1:-10,z:-60,hb:26,y0:24,y1:30,lx:-65,lz:-60,lr:7},QKIP=[[-104,-60],[-84,-52],[-46,-68],[-26,-60]];
const qRand=(x,z)=>1-hypot(x/212,z/206)+sin(atan2(z,x)*4+1)*.025;
// Riffbucht vor dem Strand: der Meeresboden reicht hier weiter hinaus. Alles darin baut g_meer.js
const QMB=[152,229,76],qBucht=(x,z)=>hypot(x-QMB[0],z-QMB[1]);
const qHoch=(X,z)=>{const x=X-QX,r=qRand(x,z);if(r<-.02){const t=max(-20,-1+(r+.02)*70),d=qBucht(x,z);return d<98?max(t,lerp(-20,-13.500+1.800*sin(x*.07+1)*cos(z*.06)+.8*sin(x*.19+z*.13),1-sst(72,98,d))):t}
 let h=lerp(-1,QEB,sst(-.02,.07,r));const s=1-sst(34,70,hypot((x-QSTR[0])*.75,z-QSTR[1]));h=lerp(h,lerp(-1,2.600,sst(-.03,.24,r)),s);
 const dx=max(0,abs(x-QTAF.x)-QTAF.b/2),dz=max(0,abs(z-QTAF.z)-QTAF.t/2);h=lerp(h,QTA,(1-sst(0,28,hypot(dx,dz)))*sst(0,.1,r));
 if(h>QGR)h=lerp(QGR,h,sst(21,25,abs(z-QDE.z)+sin(x*.13)*.8));
 return lerp(h,QSR,(1-sst(24,54,hypot(x-QSCH[0],z-QSCH[1])))*sst(-.01,.09,r))};
const qLoch=(x,z)=>hypot(x-QDE.lx,z-QDE.lz)<QDE.lr,qUnter=(x,z)=>x>QDE.x0&&x<QDE.x1&&abs(z-QDE.z)<QDE.hb&&!qLoch(x,z);
// Wolke über dem Himmelsloch: Wer hindurchfällt, landet oben drauf
const QWO={x:-65,z:-60,r:9,y:66};
const qBoden_=(X,z,y)=>{const x=X-QX;if(y>QWO.y-2&&hypot(x-QWO.x,z-QWO.z)<QWO.r)return QWO.y;return y>QDE.y1-1.200&&qUnter(x,z)?QDE.y1:qHoch(X,z)};
const QWEG=[[[0,206],[0,124]],[[0,124],[0,34]],[[-50,146],[0,146]],[[0,146],[78,140]],[[0,60],[38,60]],[[16,90],[44,90]],[[0,34],[66,10],[66,-60],[20,-60]],[[20,-60],[-180,-60]],[[66,-15],[84,-15]],[[66,-60],[92,-92]],[[-14,70],[-70,54],[-102,50]],[[-50,132],[-114,124]]];
const qLinie=QWEG.flatMap(w=>w.slice(1).map((b,i)=>[w[i],b]));
let qLM=null;
function*qLand(g){
 const W=qLinie.map(([a,b])=>`w_=min(w_,sg_(q_,vec2(${a.map(v=>v.toFixed(1))}),vec2(${b.map(v=>v.toFixed(1))})));`).join('');
 const M=qLM=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.95}),'drunten',{pars:`float sg_(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));}float bx_(vec2 p,vec4 r){vec2 d=abs(p-r.xy)-r.zw;return max(d.x,d.y);}`,
  color:`vec2 q_=vWP.xz-vec2(${QX.toFixed(1)},0.);float ao_=vColor.r,n1_=fbm(q_*.045),n2_=fbm(q_*.9),sl_=1.-abs(vWN.y),hh_=vWP.y;
  vec3 a_=mix(vec3(.66,.27,.13),vec3(.82,.44,.22),n1_)*(.74+.5*n2_);
  float gr_=smoothstep(.5,.66,fbm(q_*.09+3.))*smoothstep(.35,.6,n2_);a_=mix(a_,vec3(.58,.56,.26)*(.8+.4*n2_),gr_*.75);
  float ri_=fbm(q_*.35+9.);a_*=1.-.3*smoothstep(.05,.0,abs(ri_-.5))*step(hh_,8.);
  float ba_=fbm(vec2(hh_*.9+fbm(q_*.05)*2.5,3.));vec3 fe_=mix(vec3(.44,.17,.10),vec3(.90,.52,.30),smoothstep(.25,.75,ba_))*(.7+.5*n2_);fe_=mix(fe_,vec3(.97,.80,.60),smoothstep(.72,.8,ba_)*.6);
  a_=mix(a_,fe_,smoothstep(.14,.3,sl_+n2_*.08));
  float str_=max(smoothstep(3.5,2.3,hh_+n1_*1.4),smoothstep(4.3,3.5,hh_+n1_*.5)*smoothstep(66.,54.,length((q_-vec2(112.,150.))*vec2(.75,1.))+n1_*8.));vec3 sa_=vec3(.95,.84,.62)*(.88+.18*n2_)*(1.+.05*sin(q_.x*2.+q_.y*3.+n2_*8.));sa_=mix(sa_,vec3(.66,.54,.38),smoothstep(.6,-.1,hh_));a_=mix(a_,sa_,str_);
  if(hh_<-3.){float ti_=smoothstep(-4.,-11.,hh_);a_=mix(a_,mix(vec3(.62,.60,.50),vec3(.80,.72,.52),n1_)*(.8+.3*n2_)*(1.+.10*sin(q_.x*1.3+q_.y*2.1+n1_*9.)),ti_);a_=mix(a_,vec3(.52,.24,.36)*(.7+.6*n2_),ti_*smoothstep(.60,.72,fbm(q_*.11+20.))*.8);a_=mix(a_,vec3(.16,.40,.34)*(.7+.6*n2_),ti_*smoothstep(.62,.72,fbm(q_*.13+41.))*.8);}
  float w_=99.;${W}
  float de_=step(vWN.y,-.5);float ks_=smoothstep(2.9,2.3,w_+n2_*.7);a_=mix(a_,vec3(.93,.70,.47)*(.82+.3*n2_)*(1.-.14*smoothstep(.3,.0,abs(w_-1.1)-.1)),ks_*step(sl_,.35)*(1.-str_)*(1.-de_));
  float r_=bx_(q_,vec4(-130.,50.,27.,22.));a_=mix(a_,mix(vec3(.36,.46,.17),vec3(.60,.64,.28),n2_),smoothstep(.6,-.6,r_+n2_*2.)*(1.-ks_)*step(hh_,8.));
  float m_=bx_(q_,vec4(-50.,132.,13.,8.));a_=mix(a_,vec3(.62,.60,.58)*(.86+.22*n2_)*(.93+.07*step(.03,min(fract(q_.x/2.),fract(q_.y/2.)))),smoothstep(.3,-.3,m_));
  if(de_>.5){float lo_=length(q_-vec2(-65.,-60.));float wd_=min(abs(q_.y+60.),abs(lo_-10.));if(lo_<9.9)wd_=min(wd_,abs(lo_-10.));vec3 wi_=mix(vec3(.30,.44,.20),vec3(.52,.60,.28),n2_)*(.8+.4*n1_);vec2 pf_=abs(fract(q_/vec2(1.5,1.))-.5);vec3 ps_=mix(vec3(.42,.36,.33),vec3(.80,.72,.62)*(.8+.3*n2_),smoothstep(.5,.43,max(pf_.x,pf_.y)));a_=mix(wi_,ps_,smoothstep(2.1,1.8,wd_));}
  ${QKIP.map(k=>`{vec2 k_=q_-vec2(${k.map(v=>v.toFixed(1))});float l_=length(k_),s_=step(l_,2.6);if(hh_<7.||de_>.5){vec3 g_=mix(vec3(1.,.80,.12),vec3(.12,.13,.18),step(.5,fract((k_.x+k_.y)*.55))*step(2.05,l_));float pf_=step(abs(k_.x),.28)*step(abs(k_.y+.1),1.1)+step(abs(k_.x)+abs(k_.y-.95),1.05)*step(k_.y,.95)*step(0.,.95-k_.y);g_=mix(g_,vec3(.12,.13,.18),step(.5,pf_)*step(l_,1.9));a_=mix(a_,g_,s_);}}`).join('')}
  diffuseColor.rgb=a_*mix(vec3(.50,.44,.52),vec3(1.),ao_);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*(vec3(.12,.10,.10)+vec3(.30,.27,.24)*step(vWN.y,-.5)+vec3(.10,.08,.07)*step(abs(q_.y+60.),27.)*step(abs(q_.x+65.),58.)*step(vWP.y,24.));`+CAUS});
 const K=6,N=30,S=2.600,O=-K*N*S/2;let n=0;
 for(let b=0;b<=K;b++)for(let a=b<K?0:K/2;a<K;a++){const P_=[],Q=[],C=[],I_=[];let hoch=-99;
  for(let j=0;j<=N;j++){for(let i=0;i<=N;i++){const x=QX+O+(a*N+i)*S,z=O+(b*N+j)*S,h=qHoch(x,z);hoch=max(hoch,h);P_.push(x,h,z);const nx=qHoch(x-1.500,z)-qHoch(x+1.500,z),nz=qHoch(x,z-1.500)-qHoch(x,z+1.500),l=hypot(nx,3,nz);Q.push(nx/l,3/l,nz/l);let o=0;if(h>-3)for(let k=0;k<6;k++){const e=max(0,(qHoch(x+cos(k*PI/3)*8,z+sin(k*PI/3)*8)-h)/8);o+=e/sqrt(1+e*e)}C.push(1-o/6,0,0);if(i<N&&j<N){const q=j*(N+1)+i;I_.push(q,q+N+1,q+1,q+1,q+N+1,q+N+2)}}if(j%5===4)yield n/39*.8}
  n++;if(hoch<-8&&qBucht(O+(a+.5)*N*S,O+(b+.5)*N*S)>125)continue;const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P_,3));q.setAttribute('normal',new T.Float32BufferAttribute(Q,3));q.setAttribute('color',new T.Float32BufferAttribute(C,3));q.setIndex(I_);const o=new T.Mesh(q,M);o.receiveShadow=true;o.castShadow=hoch>20;g.add(o)}
 // Deckel mit rundem Himmelsloch. Oben Tafelberg, unten Oberdrunten
 {const s=new T.Shape(),L=[];const x0=QDE.x0,x1=QDE.x1,h=QDE.hb;for(let i=0;i<=26;i++)L.push([lerp(x0,x1,i/26),-h]);for(let i=0;i<=14;i++)L.push([x1+(i%14?1.600*sin(i*2.300):0),lerp(-h,h,i/14)]);for(let i=26;i>=0;i--)L.push([lerp(x0,x1,i/26),h]);for(let i=14;i>=0;i--)L.push([x0+(i%14?1.600*sin(i*1.700):0),lerp(-h,h,i/14)]);
  L.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));const l=new T.Path();l.absarc(QDE.lx,0,QDE.lr,0,TAU,true);s.holes.push(l);
  const q=new T.ExtrudeGeometry(s,{depth:QDE.y1-QDE.y0,bevelEnabled:false,curveSegments:30});q.rotateX(PI/2);q.translate(QX,QDE.y1+.02,QDE.z);const c=new Float32Array(q.attributes.position.count*3).fill(1);q.setAttribute('color',new T.BufferAttribute(c,3));q.deleteAttribute('uv');const o=new T.Mesh(q,M);o.receiveShadow=o.castShadow=true;g.add(o)}yield .85;
 // Feste Körper des Deckels, damit niemand durchspringt und die Kamera draussen bleibt
 for(const[a,b,c,d]of[[-120,-72,-86,-34],[-58,-10,-86,-34],[-72,-58,-86,-67],[-72,-58,-53,-34]])addS({t:0,x:QX+(a+b)/2,z:(c+d)/2,hx:(b-a)/2,hz:(d-c)/2,y0:QDE.y0,y1:QDE.y1,c:1,s:0});
 // Wolke
 {const r=rng(66),L=[];for(let i=0;i<26;i++){const a=r()*TAU,d=sqrt(r())*7;L.push([new T.IcosahedronGeometry(1.600+r()*1.800,2),p=>p.y<-.4?'#cfdcf0':'#ffffff',M4(cos(a)*d,-1.700-r()*.8,sin(a)*d,0,0,0,1.300,.62,1.300)])}L.push([cyl(8.600,7.500,.6,26),'#ffffff',M4(0,-.32,0)]);for(let i=0;i<L.length;i+=9){const o=mesh(merge(L.slice(i,i+9)),FAB);o.position.set(QX+QWO.x,QWO.y,QWO.z);g.add(o);yield .9+i*.003}}yield 1;
}
// ───────── Bewuchs: Eukalyptus, Flaschenbaum, Grasbüschel, Büsche, Steine, Termitenhügel ─────────
const QORT=[['Dorf',0,92,34,66],['Amt',-50,132,28,18],['Bahnhof',38,56,22,16],['Ding',44,90,16,16],['Schafe',-130,50,56,46],['Emu',125,-15,86,70],['Schraube',110,-120,36,36],['Bucht',-124,124,20,16],['Grill',78,146,18,12],['Turm',128,132,16,16]];
const qFrei=(x,z,m=2.500)=>{for(const[,X,Z,b,t]of QORT)if(abs(x-X)<b/2+m&&abs(z-Z)<t/2+m)return false;for(const[a,b]of qLinie){const dx=b[0]-a[0],dz=b[1]-a[1],k=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz),0,1);if(hypot(x-a[0]-dx*k,z-a[1]-dz*k)<3.500+m*.4)return false}return!(x>QDE.x0-4&&x<QDE.x1+4&&abs(z-QDE.z)<25)};
const qLaub=(L,c,s)=>L.map(([x,y,z,q])=>[new T.IcosahedronGeometry(q,1),p=>{const h=sin(p.x*7+s)*sin(p.y*6)*sin(p.z*7+1);return h>.12?c[0]:h<-.2?c[2]:c[1]},M4(x,y,z,0,0,0,1.150,.62,1.150)]);
const QBAUM=[()=>merge([[LIMB([[0,-.6,0],[.3,1.800,.1],[-.1,3.600,.1],[.3,5.400,0]],[.3,.22,.16,.08],8),p=>sin(p.y*5+p.x*9)>.3?'#cbb8a4':'#f1e8dc'],[LIMB([[.1,2.800,.1],[1.200,4.200,.5],[1.900,5,.6]],[.13,.09,.05],6),'#e6dccd'],[LIMB([[0,3.300,0],[-1.200,4.500,-.4],[-1.700,5.100,-.4]],[.12,.08,.05],6),'#e6dccd'],...qLaub([[.3,5.900,0,1.150],[1.900,5.400,.6,1],[-1.700,5.500,-.4,1.050],[.5,5.200,-1.200,.8]],['#9fb48a','#7b9a72','#567a58'],1)]),
 ()=>merge([[LOFT([[-.5,1.200,1.200,0],[.6,1.700,1.700,0],[1.800,1.900,1.900,0],[3,1.100,1.100,0],[3.900,.5,.5,0]],12).rotateX(-PI/2),p=>sin(p.y*8)>.6?'#8a7560':'#b09a80'],...[0,1,2,3].map(i=>[LIMB([[0,3.700,0],[cos(i*1.600)*.8,4.500,sin(i*1.600)*.8]],[.14,.05],5),'#a08a70']),...qLaub([[.7,4.800,.3,.7],[-.7,4.700,.4,.75],[0,5,-.6,.8]],['#a8b45e','#8a9a48','#66782f'],4)]),
 ()=>merge(Array.from({length:9},(_,i)=>[new T.ConeGeometry(.05,.75,3),i%3?'#c9b45c':'#9a9a48',M4(cos(i*2.400)*.16,.3,sin(i*2.400)*.16,sin(i*2.400)*.5,0,-cos(i*2.400)*.5)])),
 ()=>merge(qLaub([[0,.35,0,.7],[.6,.3,.2,.5],[-.5,.28,-.2,.52]],['#a8b070','#7f9058','#5d7040'],3)),
 ()=>merge([[new T.IcosahedronGeometry(.8,1),p=>p.y>.3?'#d88a5a':'#a8542f',M4(0,.2,0,0,0,0,1.200,.8,1)]]),
 ()=>merge([[LOFT([[-.4,1,1.100,0],[.6,.9,.8,.05],[1.600,.62,.6,-.05],[2.500,.2,.2,.05]],9).rotateX(-PI/2),p=>sin(p.y*9+p.x*7)>.2?'#c96a3a':'#a84e28'],[LOFT([[-.4,.6,.6,0],[.8,.45,.4,0],[1.500,.12,.12,0]],8).rotateX(-PI/2),'#b85a30',M4(.6,0,.2)]])];
function*qPflanzen(g){const r=rng(6750),L=[[],[],[],[],[],[]];let v=0;
 while(v++<2600&&L.reduce((a,l)=>a+l.length,0)<760){const a=r()*TAU,d=sqrt(r())*203,x=cos(a)*d,z=sin(a)*d,h=qHoch(QX+x,z);if(v%150===0)yield .1;if(h<3||!qFrei(x,z))continue;const s=abs(qHoch(QX+x+1.500,z)-h)/1.500+abs(qHoch(QX+x,z+1.500)-h)/1.500;if(s>.6)continue;const q=r(),k=q<.5?2:q<.66?3:q<.74?4:q<.79?5:q<.83?1:0;
  L[k].push({x:QX+x,z,s:k===2?1+r()*.9:k===4?.5+r()*1.400:.8+r()*.6,w:r()*6});if(k<2||k===5)addS({t:1,x:QX+x,z,r:k===1?.95:k===5?.8:.4,y0:h-1,y1:h+(k===5?2.200:3.600),th:1})}
 for(let k=0;k<6;k++){const q=QBAUM[k]();yield .2+k*.12;const F=new Map(),m=new T.Matrix4();for(const p of L[k]){const f=floor((p.x-QX)/80)+','+floor(p.z/80);(F.get(f)||F.set(f,[]).get(f)).push(p)}
  for(const l of F.values()){const o=new T.InstancedMesh(q,FAB,l.length);o.castShadow=k<2||k===5;o.receiveShadow=true;l.forEach((p,i)=>o.setMatrixAt(i,m.copy(M4(p.x,qHoch(p.x,p.z)-.1,p.z,0,p.w,0,p.s))));o.computeBoundingSphere();g.add(o);yield .24+k*.12}}
}
