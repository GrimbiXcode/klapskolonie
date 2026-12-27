// ═════════ Skiberg: Gelände-Gitter, Bauten, Bahnen ═════════
kRnd=.1;for(const k in KB)if(k.startsWith('cyl'))delete KB[k];
const BGG=new T.Group(),BGF=new T.Group();scene.add(BGG,BGF); // BGF: Einzelheiten, nur in der Nähe
{
  const g=new T.PlaneGeometry(BN*BGS,BN*BGS,BN,BN);g.rotateX(-PI/2);g.translate(BX0+BN*BGS/2,0,BZ0+BN*BGS/2);const p=g.attributes.position,C=new Float32Array(p.count*3);
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=HAG[i];p.setY(i,h);let o=0;for(let k=0;k<8;k++){let m=0;for(const d of[3,8,18])m=max(m,(HB(x+cos(k*PI/4)*d,z+sin(k*PI/4)*d)-h)/d);o+=m/sqrt(1+m*m)}C[i*3]=1-o/8*.7;C[i*3+1]=PMK[i];C[i*3+2]=PLT[i]}
  g.setAttribute('color',new T.BufferAttribute(C,3));g.computeVertexNormals();
  const B={...BODEN};B.color+=`
   float pm_=smoothstep(.75,.25,vColor.g)*sn_*step(1.6,y_),lt_=(vColor.b-.5)*4.;
   {float hi_=smoothstep(7.,22.,y_);float rk_=smoothstep(.20,.36,sl_+ed_*.10)*hi_;float s_=fbm(vec2(y_*.55+fbm(vWP.xz*.09)*3.,dot(vWP.xz,vec2(.7,.71))*.10)),c_=fbm(vWP.xz*.5+vWP.y*.4);
    vec3 r_=mix(vec3(.125,.115,.155),vec3(.34,.29,.31),s_)*(.65+.7*c_);r_=mix(r_,vec3(.93,.94,.98),smoothstep(.50,.62,fbm(vec2(y_*.85,dot(vWP.xz,vec2(.7,.71))*.22)+7.)+(.5-sl_)*.55));
    diffuseColor.rgb=mix(diffuseColor.rgb,r_*mix(vec3(.56,.62,.82),vec3(1.),ao_),rk_);ice_*=1.-hi_;sn_=max(sn_,hi_*(1.-rk_));}
   float cd_=smoothstep(46.,7.,dv_);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.90,.945,1.02),pm_);diffuseColor.rgb*=1.-pm_*cd_*.10*(.5+.5*sin(lt_*170.));`;
  B.normal=B.normal.replace('normal=normalize((viewMatrix',`{vec3 dn_=vec3(-wn.z,0.,wn.x);float l_=length(dn_.xz);if(pm_>.02&&l_>.03)wn+=dn_/l_*cos(lt_*170.)*.16*pm_*cd_;}normal=normalize((viewMatrix`);
  const m=new T.Mesh(g,patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.9}),'bergboden',B));m.receiveShadow=m.castShadow=true;BGG.add(m);
}
{ // Rinnen als feine Gitter
  for(const G of GUT){const D_=G.k?[-4.6,-3.6,-2.9,-2.3,-1.6,-.8,0,.8,1.6,2.3,2.9,3.6,4.6]:[-12.6,-9,-6.5,-6.1,-5.4,-4.6,-3.8,-3,-2.2,-1.1,0,1.1,2.2,3,3.8,4.6,5.4,6.1,6.5,9,12.6],n=G.s.length,m=D_.length,P_=[],C=[],I_=[];
    for(let i=0;i<n;i++){const a=G.s[max(0,i-1)],b=G.s[min(n-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1]),nx=(b[1]-a[1])/l,nz=-(b[0]-a[0])/l;D_.forEach((d,j)=>{const x=G.s[i][0]+nx*d,z=G.s[i][1]+nz*d;P_.push(BGX+x,G.y[i]+gPr(G.k,d)*G.e[i]-(j&&j<m-1?0:.5),BGZ+z);const e=abs(d),c=G.k?mixc('#bfe6f6','#f3f6ff',(e-1.5)):mixc('#d5edf8','#f6f8ff',(e-5.5));C.push(c.r,c.g,c.b);if(i&&j){const q=i*m+j;I_.push(q,q-1,q-m,q-1,q-m-1,q-m)}})}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P_,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I_);g.computeVertexNormals();
    const o=new T.Mesh(g,patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.5,side:T.DoubleSide}),'rinne',{color:`diffuseColor.rgb*=.86+.2*fbm(vWP.xz*1.7+vWP.y);diffuseColor.rgb*=1.-.08*smoothstep(.75,1.,sin(vWP.y*7.+vn(vWP.xz)*4.));`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*lampL(vWP,vWN)+vec3(.03,.09,.13)*(1.-max(dot(vWN,${v3s(SUND)}),0.));`}));o.receiveShadow=o.castShadow=true;BGG.add(o)}
}
// Zeit, die bei allen gleich läuft (Gondel, Skifahrer, Fackelzug)
let ckO=Date.now()/1e3;const ck=()=>now+ckO,ckSync=()=>{const d=Date.now()/1e3-ck();if(d>1.5)ckO+=d};
const bY=(a,b)=>HB(BGX+a,BGZ+b),nearB=(r=200)=>play&&P.x>BGX-r&&!fernW(P.x)&&P.z>-300,DP=(a,b)=>hypot(P.x-BGX-a,P.z-BGZ-b);
const HOLZ='#8a5230',HOLD='#5d3420',STA='#dfe5f0',DKL='#232b47',ROT='#d8322f',GEL='#ffc22e';
const bM=(f,m=FAB,g=BGF)=>{const o=mesh(kGeo(f),m);g.add(o);return o},bau=(f,m,g)=>{const s=kS;kS=null;f();kS=s;return bM(f,m,g)};
const BF_=(a,b,w=0,y=null)=>kFrame(BGX+a,y??bY(a,b),BGZ+b,w);

// ── Restaurant «Zum Kevin» ──
const RA=167,RB=1,RY=52,TIS=[[1.8,-6.2],[1.8,0],[1.8,6.2],[4.3,-3.1],[4.3,3.1],[-4,-6.4],[-4,0],[-4,6.4],[-8,-3.3],[-8,3.3]],rw=(x,z)=>[BGX+RA+x,BGZ+RB+z];
const inRe=(x,z,m=0)=>x>BGX+RA-11-m&&x<BGX+RA+10.4+m&&abs(z-BGZ-RB)<9.6+m;
bau(()=>{
  BF_(RA,RB,0,RY);kBox(-.4,-.6,0,22,.68,19.6,'#7b5338',1);for(let i=0;i<26;i++)kBox(-11+i*.84,.08,0,.06,.02,19.4,HOLD,0);
  // Wände: Stein unten, Holz oben
  for(const[x,z,w,d]of[[10.2,0,.4,18.6],[4.7,-9.2,11.4,.4],[4.7,9.2,11.4,.4]]){kBox(x,.08,z,w+.12,1.05,d+.12,'#8f8d9c',0);kBox(x,.08,z,w,4.3,d,HOLZ,1);for(let k=0;k<5;k++)kBox(x,1.3+k*.6,z,w+.08,.07,d+.08,HOLD,0)}
  for(const z of[-9,-4.5,4.5,9])kBox(-1,.08,z,.45,4.3,.45,HOLD,1);for(const z of[-6.75,6.75]){kBox(-1,.08,z,.25,1,4.1,HOLZ,1);kBox(-1,1.08,z,.4,.1,4.3,HOLD,0)}kBox(-1,3.7,0,.5,.7,18.6,HOLD,0);
  kBox(4.7,4.3,0,12.6,.25,19.6,HOLD,1);
  // Theke und Küche
  kBox(6.6,.08,-1.6,.8,1,11.4,HOLD,1);kBox(6.6,1.08,-1.6,1.05,.1,11.7,'#c98a52',0);for(let i=0;i<8;i++)kBox(6.17,.2,-6.6+i*1.42,.05,.7,1.1,HOLZ,0);
  kBox(9.5,.08,-5.6,1,1,4.6,'#c7cedd',1);kBox(9.5,.08,-.2,1,1,4,'#aeb8cc',1);kBox(9.5,.08,4.6,1.1,1,2.6,'#e9edf5',1);kBox(9.4,1.08,4.6,.8,.02,2,'#7fd3ee',0);
  for(const z of[-6.6,-4.9])kCyl(9.4,1.08,z,.4,.5,'#3a4260',16,1,0);kCyl(9.4,1.08,-.8,.55,.35,ROT,18,1.1,0);kBox(9.7,2.6,-3.4,.7,.5,7,'#c7cedd',0);
  kBox(9.9,1.9,4.6,.15,.08,3,HOLD,0);for(let i=0;i<6;i++)kCyl(9.75,1.98,3.5+i*.42,.14,.3,[ROT,'#fff',GEL][i%3],10,1,0);
  // Tische und Hocker
  for(const[x,z]of TIS){kCyl(x,.08,z,.16,.7,HOLD,8,1,0);kCyl(x,.76,z,.85,.09,'#d79a5e',20,1,0);kSol({t:1,x:BGX+RA+x,z:BGZ+RB+z,r:.72,y0:RY,y1:RY+.85,th:1});for(const s of[-1,1])kCyl(x,.08,z+s*1.25,.3,.42,HOLZ,12,.85,0)}
  for(const[x,z]of TIS.slice(5)){kCyl(x,.8,z,.05,2.3,'#fff',6,1,0);for(let i=0;i<8;i++){const a=i/8*TAU;kP('cyl 8 0',M4(x,2.75,z,0,0,0,2,.75,2),i?ROT:ROT);break}kP('cyl 8 .550',M4(x,2.72,z,0,0,0,2.06,.35,2.06),'#fff');kP('cyl 8 0',M4(x,3.05,z,0,0,0,1.2,.5,1.2),ROT)}
  // Terrassengeländer, Laternenpfosten
  for(const z of[-9.7,9.7]){kBox(-6,.08,z,9.6,.95,.18,HOLZ,1)}for(const z of[-6.6,6.6])kBox(-11.2,.08,z,.18,.95,6.2,HOLZ,1);for(const z of[-9.7,-3.4,3.4,9.7]){kBox(-11.2,.08,z,.26,1.25,.26,HOLD,0)}
  // Kuhglocken, Käse, Schild
  for(let i=0;i<5;i++)kCyl(-.7,2.9,-3+i*1.5,.2,.32,GO,10,.6,0);kBox(-11.2,2.75,0,.16,1.15,7,HOLD,0);kBox(-11.31,2.85,0,.05,.95,6.7,'#f4e3c4',0);for(const z of[-3.4,3.4])kBox(-11.2,.08,z,.22,3.2,.22,HOLD,0);
  // Alphorn
  kP('cyl 10 .400',M4(-9.4,.6,-8.4,PI/2-.13,0,0,.13,3.4,.13),'#d79a5e');kP('cyl 14 .350',M4(-9.4,.45,-5.2,-.9,0,0,.34,.6,.34),'#e7b172');kBox(-9.4,.08,-6.6,.12,.55,.12,HOLD,0);
});
{const L=[];for(const[x,z]of[[1.8,-6.2],[1.8,0],[1.8,6.2],[4.3,-3.1],[4.3,3.1],[8.4,-4],[8.4,3]])L.push([cyl(.12,.3,.28,14),WARM,M4(BGX+RA+x,RY+3.35,BGZ+RB+z)]);for(let i=0;i<34;i++){const z=-9.4+i*.57;L.push([SPH,BULB[i%5],M4(BGX+RA-1.4,RY+4.35-.22*abs(sin(i*.55)),BGZ+RB+z,0,0,0,.075)])}for(const s of[-1,1])for(const x of[1.5,4.8,8])L.push([RBX(1.5,1.1,.05),WARM,M4(BGX+RA+x,RY+2.35,BGZ+RB+s*9.42)]);L.push([RBX(.3,.35,1.2),hdr(4,1.3,.25),M4(BGX+RA+9.1,RY+.6,BGZ+RB-5.6)]);const m=mesh(merge(L),GLOW,false);BGF.add(m)}
{const m=mesh(CHAL(),FAB);m.position.set(BGX+RA,RY,BGZ+RB);BGF.add(m)}
const textP=(t,w,h,bg,fg,f=.6)=>{const k=document.createElement('canvas');k.width=512;k.height=round(512*h/w);const x=k.getContext('2d');if(bg){x.fillStyle=bg;x.fillRect(0,0,k.width,k.height)}x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.font=round(k.height*f)+'px "Lilita One",sans-serif';x.fillText(t,256,k.height*.54,490);const tx=new T.CanvasTexture(k);tx.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tx,transparent:!bg,roughness:.8}));m.userData={k,x,tx};return m};
{const m=textP('Zum Kevin',6.4,.85,'','#5d3420');m.position.set(BGX+RA-11.36,RY+3.33,BGZ+RB);m.rotation.y=-PI/2;BGF.add(m)}

// ── Gondelbahn ──
const STN_=[[36,-28],[160,-25],[256,10]],GP=[];
// Richtung jeder Station (Tal und Mitte bergwärts, Gipfel weiter in Fahrtrichtung). Seilhöhe SEH: Der Kabinenboden liegt knapp über dem Einsteigepodest
const STW=[0,1,1].map(i=>atan2(STN_[i+1][0]-STN_[i][0],STN_[i+1][1]-STN_[i][1])),SEH=4,GRU=2.3;
{const add=(a,b,y,e)=>GP.push({a,b,y,...e}),st=(n,k)=>{const[a,b]=STN_[n],y=bY(a,b)+SEH;for(const e of k)add(a+sin(STW[n])*e*6.4,b+cos(STW[n])*e*6.4,y+abs(e)*.35,e?{}:{st:1})}; // unter dem Dach fährt die Gondel gerade und flach
 const seg=(A,B,fr)=>{for(const[f,h]of fr){const a=lerp(A[0],B[0],f),b=lerp(A[1],B[1],f);add(a,b,bY(a,b)+h,{py:h})}};st(0,[0,1]);seg(STN_[0],STN_[1],[[.17,8.6],[.42,10.5],[.68,10.5],[.87,9]]);st(1,[-1,0,1]);seg(STN_[1],STN_[2],[[.21,9],[.5,10.5],[.79,10.5]]);st(2,[-1,0]);
 let l=0;GP.forEach((p,i)=>{if(i){const q=GP[i-1];l+=hypot(p.a-q.a,p.b-q.b,p.y-q.y);q.w=atan2(p.a-q.a,p.b-q.b)}p.l=l})}
const GL=GP.at(-1).l,GDK=GP.filter(p=>p.st).map(p=>p.l),SAG=(k,L)=>-min(3.2,L*L*.0011)*4*k*(1-k);
// Punkt auf dem Seil. An Knicken dreht die Richtung weich, sonst springt die Gondel zur Seite
function gLine(l,s){let i=0;while(i<GP.length-2&&l>GP[i+1].l)i++;const p=GP[i],q=GP[i+1],L=q.l-p.l,k=clamp((l-p.l)/L,0,1),d0=l-p.l,d1=q.l-l;let w=p.w;
  if(i&&d0<3)w+=adiff(GP[i-1].w,p.w)*.5*(1-d0/3);if(i<GP.length-2&&d1<3)w+=adiff(q.w,p.w)*.5*(1-d1/3);
  return[BGX+lerp(p.a,q.a,k)+cos(w)*s*GRU,lerp(p.y,q.y,k)+SAG(k,L),BGZ+lerp(p.b,q.b,k)-sin(w)*s*GRU,w]}
// Umlauf: bergauf, oben ums Rad, bergab, unten ums Rad
const GWE=PI*GRU,GUM=2*(GL+GWE),gWeg=u=>{if(u<GL)return[u,1];if(u<GL+GWE)return[GL,0,(u-GL)/GRU,2];if(u<2*GL+GWE)return[2*GL+GWE-u,-1];return[0,0,(u-2*GL-GWE)/GRU,0]};
const GT=[];{let u=0;while(u<GUM){const l=gWeg(u)[0],m=min(...GDK.map(d=>abs(d-l)));GT.push(u);u+=.1*lerp(1,8.2,sst(2.2,9,m))}}
const GNC=12,GTT=GT.length*.1;const gCab=i=>{const f=((ck()/GTT+i/GNC)%1)*GT.length,k=f|0,[l,r,a,n]=gWeg(lerp(GT[k],GT[k+1]??GUM,f-k)),dk=GDK.findIndex(d=>abs(d-l)<2.4);
  if(r){const q=gLine(l,r);return{x:q[0],y:q[1],z:q[2],yaw:r>0?q[3]:q[3]+PI,dk,l}}
  const[A,B]=STN_[n],w=STW[n]+(n?0:PI)-a;return{x:BGX+A+cos(w)*GRU,y:bY(A,B)+SEH,z:BGZ+B-sin(w)*GRU,yaw:w,dk,l}};
// Wo man in der Kabine steht: bis zu drei Plätze
const gSitz=(c,n)=>{const a=n*2.1,ox=cos(a)*.45,oz=sin(a)*.7;return[c.x+cos(c.yaw)*ox+sin(c.yaw)*oz,c.y-2.97,c.z-sin(c.yaw)*ox+cos(c.yaw)*oz]};
bau(()=>{ // Stationen, Stützen, Seile
  STN_.forEach(([a,b],n)=>{const w=STW[n];BF_(a,b,w-PI/2);const c=['#2f7bff','#e2523f',GEL][n];
    kBox(0,-1,0,9.4,1.12,8.6,'#b9c0d2',1);if(!kS){for(const x of[-4,4])for(const z of[-3.9,3.9])kBox(x,.1,z,.45,6,.45,DKL,1);for(const s of[-1,1])kBox(0,.1,s*4.1,5,2.6,.25,c,1);
    kBox(0,6,0,11,.4,10,DKL,0);kBox(0,6.4,0,11.4,.5,10.4,'#f4f6ff',0);kBox(0,5.2,0,8,.6,.8,'#8f99b3',0);kP('tor 28 .070',M4(0,5.1,0,0,0,0,2.3),'#8f99b3');kP('tor 28 .050',M4(0,5.1,0,0,0,0,1.2),c);kBox(0,6.9,0,3,1.4,3,c,0);kBox(0,8.3,0,3.3,.3,3.3,'#f4f6ff',0)}else for(const e of[-1,1])kBox(0,.121,e*3.3,9,.02,.18,GEL,0);
    // Einsteigepodest zwischen den Fahrspuren, mit Stufen von der Seite, wo keine Gondel wendet
    {const h=.83,ri=n===0?[1]:n===1?[-1,1]:[-1],L=n===1?4.2:2.1;kBox(n===1?0:ri[0]*1.05,.12,0,L,h-.06,2,c,1);if(n!==1)kCyl(0,.12,0,1,h-.06,c,22,1,1);kBox(n===1?0:ri[0]*1.05,.12+h-.06,0,L+.04,.06,2.06,'#e9edf5',1);if(n!==1)kCyl(0,.12+h-.06,0,1.03,.06,'#e9edf5',22,1,1);
     for(const e of[-1,1])kBox(n===1?0:ri[0]*1.05,.12+h,e*.96,L,.02,.1,GEL,0);
     for(const r of ri)for(let i=0;i<3;i++){const H_=h*(3-i)/4;kBox(r*(2.1+.23+i*.46),.12,0,.46,H_,1.7,'#c7cedd',1);kBox(r*(2.1+.42+i*.46),.12+H_,0,.08,.015,1.7,GEL,0)}}});
  GP.forEach((p,i)=>{if(!p.py)return;BF_(p.a,p.b,p.w);kCyl(0,-1.5,0,.55,p.py+1.8,'#8f99b3',12,.6,1);const py=p.py-.1;kBox(0,py,0,6.4,.35,.5,DKL,0);for(const s of[-1,1]){kBox(s*2.3,py-.28,0,.16,.3,2.5,ROT,0);for(let i=0;i<5;i++)kP('cyl 14 1',M4(s*2.3-.13,py+.1,-1+i*.5,0,0,-PI/2,.17,.26,.17),'#c7cedd');kBox(s*2.55,py-.8,0,.5,.06,2.4,DKL,0)}for(let i=0;1+i*.62<py-.6;i++)kBox(0,1+i*.62,.56-i*.013,.42,.05,.05,ROT,0)});
  kFrame(0,0,0,0);for(const s of[-1,1]){let o=null;for(let l=0;l<=GL;l+=GL/round(GL/2.2)-1e-6){const q=gLine(l,s);if(o){const dx=q[0]-o[0],dy=q[1]-o[1],dz=q[2]-o[2],d=hypot(dx,dy,dz);kP('box',M4(o[0],o[1],o[2],0,0,0).multiply(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new V3(0,1,0),new V3(dx/d,dy/d,dz/d)))).multiply(M4(0,0,0,0,0,0,.07,d+.05,.07)),'#2a3047',0)}o=q}}
});
STN_.forEach(([a,b],n)=>{const w=STW[n],m=mesh(STATG(['#2f7bff','#e2523f',GEL][n]),SHINY);m.position.set(BGX+a,bY(a,b),BGZ+b);m.rotation.y=w-PI/2;BGG.add(m)});
const CABG=KABG;
const cabs=Array.from({length:GNC},(_,i)=>{const o=mesh(CABG(['#e2523f','#2f7bff','#ffb81c','#19a974'][i%4]),SHINY);const gl_=new T.Mesh(KABS(),new T.MeshStandardMaterial({color:'#bfe9ff',transparent:true,opacity:.16,roughness:.05,depthWrite:false}));o.add(gl_);BGG.add(o);return o});

// ── Bäume ──
const pinG=merge(TANG);
const TRE=[];{const r=rng(77),near=(a,b)=>PST.some(P_=>P_.s.some(q=>hypot(q[0]-a,q[1]-b)<P_.w+3.2))||GUT.some(G=>G.s.some(q=>hypot(q[0]-a,q[1]-b)<G.o+2))||PADS.some(p=>abs(a-p[0])<p[2]+3&&abs(b-p[1])<p[3]+3)||GP.some((p,i)=>i&&(()=>{const q=GP[i-1],k=clamp(((a-q.a)*(p.a-q.a)+(b-q.b)*(p.b-q.b))/((p.a-q.a)**2+(p.b-q.b)**2),0,1);return hypot(a-lerp(q.a,p.a,k),b-lerp(q.b,p.b,k))<5.5})());
  for(let t=0;t<9000&&TRE.length<330;t++){const a=18+r()*175,b=(r()-.5)*250,s=.8+r()*.9,[x,z]=bw(a,b),h=HB(x,z),[gx,gz]=[HB(x+1,z)-HB(x-1,z),HB(x,z+1)-HB(x,z-1)];if(h<3.4||h>62||hypot(gx,gz)>1.75||b<-88&&a>26||fbm2(a*.045,b*.045)<.42||near(a,b))continue;const o=addS({t:1,x,z,r:.34*s,y0:h-1,y1:h+3.6*s,th:1});o.tr=TRE.length;TRE.push({x,z,y:h-.15,s,ry:r()*6,o,t:0,ax:0})}}
function fbm2(x,y){return .5+.3*sin(x*3.1+y*1.7)*cos(y*2.3-x)+.25*sin(x*7+3)*sin(y*6.1)}
const treM=new T.InstancedMesh(pinG,FAB,TRE.length);treM.castShadow=treM.receiveShadow=true;treM.frustumCulled=false;BGG.add(treM);
const setTree=(i,k)=>{const t=TRE[i];D.position.set(t.x,t.y,t.z);D.rotation.set(0,0,0);D.quaternion.setFromAxisAngle(new V3(cos(t.ax),0,-sin(t.ax)),k*1.5).multiply(new T.Quaternion().setFromAxisAngle(dU,t.ry));D.scale.setScalar(t.s);D.updateMatrix();treM.setMatrixAt(i,D.matrix);treM.instanceMatrix.needsUpdate=true};TRE.forEach((_,i)=>setTree(i,0));D.rotation.set(0,0,0);

const KICK=[[132,29,1.5,5,4],[112,31,2.3,6,4.6],[112,23,1.5,5,3.6],[88,30,3.1,7,5.4],[84,20,1.7,5,3.4],[204,69,1.8,5,4],[106,67,1.6,5,4]]; // a, b, Höhe, Länge, Breite
const RLS=[[144,18,136,20,.5,GEL],[126,21,117,22,.16,'#ff4fa0'],[122,36,113,37,.5,'#2f7bff'],[100,34,90,33,.16,GEL],[100,21,91,18,.5,'#ff4fa0'],[74,26,65,20,.5,GEL]].map(([a,b,c,d,w,cl])=>{const[x,z]=bw(a,b),[X,Z]=bw(c,d);return{p:[x,HB(x,z)+.75,z],q:[X,HB(X,Z)+.95,Z],w,c:cl}});
// ── Pistenmarkierung, Netze, Kanonen, Park ──
const PICOL=['#2f7bff',ROT,'#1a1d2e','#ff7a1a'];
{const g=[];for(const P_ of PST){if(P_.q)continue;const s=P_.s;for(let i=4;i<s.length-4;i+=6){const p=s[i-1],q=s[i+1],d=hypot(q[0]-p[0],q[1]-p[1]);for(const e of[-1,1]){const a=s[i][0]+(q[1]-p[1])/d*e*(P_.w+.8),b=s[i][1]-(q[0]-p[0])/d*e*(P_.w+.8);if(PADS.some(p=>abs(a-p[0])<p[2]&&abs(b-p[1])<p[3]))continue;const[x,z]=bw(a,b),y=HBg(x,z);g.push([cyl(.05,.05,1.8,6),PICOL[P_.n],M4(x,y+.8,z)],[cyl(.055,.055,.3,6),e>0?'#ff7a1a':'#f4f6ff',M4(x,y+1.55,z)],[cyl(.17,.17,.04,14),PICOL[P_.n],M4(x,y+1.35,z,0,0,PI/2)])}}}BGF.add(mesh(merge(g),FAB))}
const KAN=[[212,44,2.4],[146,-64,-1.5],[96,44,1.9],[74,-56,.8],[60,30,2.2]].map(([a,b,w])=>{const[x,z]=bw(a,b);return{x,z,y:HB(x,z),w,on:1}});
for(const k of KAN){const m=mesh(KANG(),SHINY);m.position.set(k.x,k.y,k.z);m.rotation.y=k.w;BGF.add(m)}
bau(()=>{for(const k of KAN){kFrame(k.x,k.y,k.z,k.w);if(!kS)kCyl(0,-.4,0,.8,2.6,DKL,10,1,1)}
  // Schanzen: Rampen, die an der Kante abbrechen
  for(const[a,b,h,L,w]of KICK){const[x,z]=bw(a,b),y0=HB(x+L/2,z)-.05,y1=max(HB(x-L/2,z)+.6,y0-L*.10+h*.55);kFrame(x,0,z,-PI/2);if(!kS)kSol({t:2,x,z,hx:w/2,hz:L/2,y0:y1-5,y1:max(y0,y1),ya:y0,yb:y1,c:cos(-PI/2),s:sin(-PI/2)});if(kS){const m=mesh(merge([[SCHZ(w,L,y0,y1),p=>p.y>lerp(y0,y1,.7)&&p.z>L/2-.32?'#2f7bff':abs(p.x)>w/2-.3&&p.y>y0-.2?'#cfe6fa':'#f1f6ff']]),FAB);m.position.set(x,0,z);m.rotation.y=-PI/2;BGF.add(m)}}
  for(const R of RLS){const[p,q]=[R.p,R.q],dx=q[0]-p[0],dz=q[2]-p[2],dy=q[1]-p[1],d=hypot(dx,dz);kFrame((p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2,atan2(dx,dz));kP('box',M4(0,-.14,0,-atan2(dy,d),0,0,R.w,.14,hypot(d,dy)),R.c);for(const e of[-.4,.4])kP('box',M4(0,-1.6,d*e,0,0,0,.14,1.5+e*dy,.14),DKL)}
});
