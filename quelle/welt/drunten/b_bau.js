// ───────── Baustoff: Holz auf Braun, Wellblech auf Schrägen, Putz sonst. Alles im Shader ─────────
let qM=null;
const qMat=()=>qM=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.8}),'drubau',{color:`vec3 p_=vWP;float hz_=smoothstep(.06,.18,vColor.r-vColor.b)*step(max(max(vColor.r,vColor.g),vColor.b),1.),ob_=abs(vWN.y);
 float u_=abs(vWN.x)>.6?p_.z:p_.x;float ma_=fbm(vec2(u_*1.2,p_.y*6.))*.6+vn(vec2(u_*2.,p_.y*24.))*.4;float br_=smoothstep(.0,.06,abs(fract(p_.y*2.6)-.5)-.44)*step(ob_,.5);
 vec3 h_=diffuseColor.rgb*(.74+.46*ma_)*(1.-.34*br_);vec3 w_=diffuseColor.rgb*(.86+.2*fbm(p_.xz*1.3+p_.y*1.7));
 w_=mix(w_,w_*vec3(1.05,.72,.52),smoothstep(1.4,0.,p_.y-5.)*step(4.5,p_.y)*(.4+.6*fbm(p_.xz*2.)));diffuseColor.rgb=mix(w_,h_,hz_);
 if(ob_>.3&&ob_<.97&&vColor.g>.0){float q_=abs(vWN.x)>abs(vWN.z)?p_.z:p_.x;float z_=.5+.5*sin(q_*16.);diffuseColor.rgb*=.66+.42*z_;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.22,.10),smoothstep(.52,.8,fbm(p_.xz*.7+3.))*.55);}`,
 emis:`totalEmissiveRadiance+=diffuseColor.rgb*(vec3(.15,.125,.11)+vec3(.20,.17,.15)*step(12.,vWP.y)*step(vWP.y,24.3));`+CAUS});
const qAt={k:null,x:null,X:0,Y:0,H:0,Z:{},l:[],m:null};
const QSFO='"Lilita One",sans-serif';
function qFeld(n,w,h,fn){const A=qAt,N=2048;if(A.X+w+4>N){A.X=0;A.Y+=A.H+4;A.H=0}A.H=max(A.H,h);if(A.Y+h+4>N)throw Error('Atlas voll bei '+n);const x=A.x;x.save();x.translate(A.X+2,A.Y+2);x.beginPath();x.rect(0,0,w,h);x.clip();fn(x,w,h);x.restore();A.Z[n]=[(A.X+2)/N,1-(A.Y+2)/N,(A.X+2+w)/N,1-(A.Y+2+h)/N];A.X+=w+4}
const qSchild=(n,t,w,h,bg,fg,g=.62,rand)=>qFeld(n,w,h,x=>{x.fillStyle=bg;x.fillRect(0,0,w,h);if(rand){x.strokeStyle=rand;x.lineWidth=h*.07;x.strokeRect(h*.06,h*.06,w-h*.12,h-h*.12)}x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';const l=[t].flat();l.forEach((s,i)=>{x.font=round(h*g/l.length)+'px '+QSFO;x.fillText(s,w/2,h*(i+.54)/l.length,w*.93)})}),
 qHochS=(n,t,w,h,bg,fg)=>qFeld(n,w,h,x=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';const q=min(w*.78,h/t.length*.86);x.font=round(q)+'px '+QSFO;[...t].forEach((c,i)=>x.fillText(c,w/2,h*(i+.55)/t.length))});
// Bild an die Wand: örtliche Masse der ganzen Insel, y absolut, ry wie bei textP
const qBild=(n,x,y,z,ry,w,h)=>{if(!qAt.Z[n])throw Error('Bild fehlt: '+n);const c=cos(ry)*w/2,s=sin(ry)*w/2;qAt.l.push([n,[[x-c,y+h/2,z+s],[x+c,y+h/2,z-s],[x-c,y-h/2,z+s],[x+c,y-h/2,z-s]],[sin(ry),0,cos(ry)]])},
 qBoden=(n,x,y,z,ry,w,d)=>{const c=cos(ry),s=sin(ry),p=(u,v)=>[x+u*c+v*s,y,z-u*s+v*c];qAt.l.push([n,[p(-w/2,-d/2),p(w/2,-d/2),p(-w/2,d/2),p(w/2,d/2)],[0,1,0]])};
const qAlt=()=>{const A=qAt,P_=[],N_=[],U_=[],I_=[];for(const[n,p,o]of A.l){const[u0,v0,u1,v1]=A.Z[n],i=P_.length/3;p.forEach((q,j)=>{P_.push(QX+q[0]+o[0]*.03,q[1]+o[1]*.03,q[2]+o[2]*.03);N_.push(...o);U_.push(j%2?u1:u0,j<2?v0:v1)});I_.push(i,i+2,i+1,i+1,i+2,i+3)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P_,3));g.setAttribute('normal',new T.Float32BufferAttribute(N_,3));g.setAttribute('uv',new T.Float32BufferAttribute(U_,2));g.setIndex(I_);return g};
// Material des Atlas. Schon beim Bauen benutzbar; erst der Aufruf mit fertig=1 am Schluss verkleinert das Bild fürs Handy
function qAtMat(fertig){const A=qAt,N=2048;if(!A.m){const tx=new T.CanvasTexture(A.k);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;A.m=patch(new T.MeshStandardMaterial({map:tx,alphaTest:.4,roughness:.85,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),'drubild',{emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(.30,.27,.25);`})}
 if(fertig&&matchMedia('(pointer:coarse)').matches){const q=document.createElement('canvas');q.width=q.height=N/2;q.getContext('2d').drawImage(A.k,0,0,N/2,N/2);A.m.map.image=q;A.m.map.needsUpdate=true}return A.m}

function*qAtlas(){const N=2048,k=qAt.k=document.createElement('canvas');k.width=k.height=N;qAt.x=k.getContext('2d');Object.assign(qAt,{X:0,Y:0,H:0,Z:{},l:[]});
 qSchild('ter',['DRUNTEN','International. Bitte Helm auf.'],520,120,'#d8642e','#fff',.8);qSchild('steg','Klaps Air: Heimflug jederzeit',420,64,'#d8322f','#fff',.6);qSchild('stz','STEMPEL',170,60,'#fff6ea','#d8322f',.72);
 qFeld('fen',120,120,x=>{x.fillStyle='#5a3f2b';x.fillRect(0,0,120,120);x.fillStyle='#ffe9b8';x.fillRect(8,8,104,104);x.fillStyle='rgba(90,60,40,.2)';x.beginPath();x.ellipse(74,90,20,38,0,0,TAU);x.fill();x.fillStyle='#5a3f2b';x.fillRect(57,0,6,120);x.fillRect(0,57,120,6)});
 qFeld('tuer',120,200,x=>{x.fillStyle='#4a3226';x.fillRect(0,0,120,200);x.fillStyle='#2f7d5b';x.fillRect(8,8,104,192);x.fillStyle='rgba(0,0,0,.22)';for(const[a,b]of[[18,20],[66,20],[18,110],[66,110]])x.fillRect(a,b,36,76);x.fillStyle='#ffc22e';x.beginPath();x.arc(102,108,6,0,TAU);x.fill()});yield 0;
 for(let i=0;i<QATL.length;i++){yield*QATL[i]();yield (i+1)/QATL.length}}
// ───────── Bauteile: vor dem Aufruf kFrame(QX+x,y,z,w) setzen, in bau(()=>{…},qM,g) ─────────
const QFA={w:'#f4e7cf',h:'#7a5236',b:'#c8d2da',r:'#d8642e',g:'#6f8f7a',s:'#b9a489'};
// Haus auf Stelzen mit Blechdach und Veranda nach +z. w × d Grundfläche, h Wandhöhe. auf=−1: hängt kopfüber (nur Oberdrunten)
const qHaus=(w,d,h,c=QFA.w,dc=QFA.b)=>{for(const a of[-1,1])for(const b of[-1,0,1])kBox(a*(w/2-.4),-.5,b*(d/2-.4),.4,1,.4,QFA.h,1);kBox(0,.4,.9,w+.2,.2,d+2,QFA.h,1);kBox(0,.6,0,w,h,d,c,1);kP('pri',M4(0,.6+h,.1,0,0,0,w+1.200,h*.42,d+.8),dc,.1);
 kP('box',M4(0,.6+h-.25,d/2+1.150,.16,0,0,w+.6,.1,2.200),dc);for(const a of[-1,1])kBox(a*(w/2-.1),.6,d/2+1.800,.16,h-.45,.16,QFA.h,0);for(const a of[-1,1])kBox(a*w*.33,1.250,d/2+1.800,w*.3,.09,.09,QFA.h,0);kRamp(0,d/2+2.800,1.800,1.900,.6,0,QFA.h)};
QBAU.push(function*(g){ // Steg
 bau(()=>{kFrame(QX,2.200,216,0);kBox(0,-.4,.5,12,.4,31,'#9a724a',1);for(let i=0;i<10;i++)kBox(0,.0,-14+i*3.200,12,.02,.08,'#5a3f2b',0);for(let i=0;i<5;i++)for(const s of[-1,1])kCyl(s*5.600,-9,-12+i*6.500,.28,9.800+(i===4?.6:0),'#5a3f2b',8);kRamp(0,-19,8,9,2.700,0,'#9a724a');
  // Rettungsringe hängen am Geländer nach oben. Man gewöhnt sich daran
  for(const s of[-1,1])for(let i=0;i<4;i++){kBox(s*5.600,.02,-9+i*7,.16,1.500,.16,QFA.h,0);kP('tor 20 .22',M4(s*5.600,2.100,-9+i*7,0,s*PI/2,0,.42),i%2?'#fff6ea':'#d8322f')}},qM,g);
 qBild('ter',0,7.100,200.700,0,8.400,1.950);qBild('ter',0,7.100,200.600,PI,8.400,1.950);qBild('steg',4.200,4.100,231.400,PI,3.600,.56);qBild('steg',4.200,4.100,231.300,0,3.600,.56);
 bau(()=>{kFrame(QX,4.900,200.650,0);for(const s of[-1,1])kBox(s*4.600,-1,0,.4,4.700,.4,QFA.h,1);kBox(0,3.250,0,10.400,.36,.5,QFA.r,0);kFrame(QX+4.200,2.200,231.350,0);for(const s of[-1,1])kBox(s*1.700,0,0,.12,2.200,.08,QFA.h,0)},qM,g);yield 1});
// Heimflug: Das Flugzeug liegt am Kopf des Stegs
let qJet=null;QBAU.push(function*(g){qJet=feJet();qJet.position.set(QX,.55,238);qJet.rotation.y=PI/2;g.add(qJet);yield 1});QWEG_.push(()=>{qJet=null});
QTAKT.push(dt=>{if(!qJet)return;const c=ck()-FEF.t,e=FEF.hin<0&&FZL[FEF.z]==='drunten'?c-FEF.d:-1;let x=0,y=.55+sin(now*1.200)*.08;if(e>0&&e<20){x=e*e*2.600;y=.55+max(0,e-4)**2*.6}qJet.position.set(QX+x,y,238);qJet.rotation.set(0,PI/2,0);qJet.visible=e<14||e>=20});
QCTX.push(()=>P.mode<2&&qNah(0,229,2.200)<5.500?{l:'Heimfliegen',f:()=>feEin(-1,'drunten')}:null);
// ───────── Stempeltische: qTisch(i,x,y,z,w) beim Bauen. Klapsen stempelt ─────────
const QTI=[];
function qTisch(i,x,y,z,w){kFrame(QX+x,y,z,w);kBox(0,0,0,1.300,.9,.8,QFA.h,1);kBox(0,.9,0,1.400,.07,.9,'#fff6ea',0);kCyl(.25,.97,0,.11,.26,'#d8322f',10);kP('sph 10 8',M4(.25,1.280,0,0,0,0,.13),QFA.h);qBild('stz',x+sin(w)*.44,y+.55,z+cos(w)*.44,w,1.100,.4);QTI.push([i,x,y,z])}
QKLAPS.push((x,z)=>{for(const[i,a,y,b]of QTI)if(hypot(a-x,b-z)<1.900&&abs(P.y-y)<1.600&&qBlick(a,b)){puff(QX+a,y+1,b,8,1.500,2);setBebe(.12);passStempel(i,'drunten');return true}return false});
QWEG_.push(()=>{QTI.length=0});
QBAU.push(function*(g){bau(()=>qTisch(0,-3.800,2.200,211,PI/2),qM,g);yield 1});
