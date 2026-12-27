// ═════════ Klapsalp: Zug, Geissen, Murmeltiere, Schwinget, Fonduesee, Hornschlitten, Echo, Geier und der Riese ═════════
// Modi: 43 auf dem Zug, 44 auf der Geiss, 45 Hornschlitten, 46 in den Fängen des Geiers, 47 vom Riesen geklapst
Object.assign(SK,{
 geis:{b:9,n:'Geissen\u00adpeter',m:3,g:'M6 9c-3-1-3-5 0-6M10 8c1-3 5-4 6-1M5 9h7l6 3v5h-2v4M8 14v7M5 9l-2 4 4 1M12 17H8'},
 murm:{b:9,n:'Bau\u00adplan',m:1,r:'geis',g:'M3 20c0-6 4-9 9-9s9 3 9 9M9 20c0-3 1-5 3-5s3 2 3 5M8 7h.1M16 7h.1M12 4v3'},
 schw:{b:9,n:'Stand\u00adfestigkeit',m:3,r:'murm',g:'M6 21V9l3-4h6l3 4v12M6 13h12M9 21v-5h6v5M4 9l2 3M20 9l-2 3'},
 kufe:{b:9,n:'Gewachste Kufen',m:3,r:'schw',g:'M3 18h15c3 0 3-5 0-5M6 18v-6M14 18v-6M4 12h13'},
 urkl:{b:9,n:'Donner\u00adklaps',m:3,r:'kufe',g:'M13 2L5 13h6l-2 9 9-12h-6z'}});
BR.push('Alp');ORTZ.alp='M2 20L9 6l4 7 3-4 6 11zM7 10l2 2 2-2';
{const s=k=>S.s[k]||0,q={geis:()=>s('aritt'),murm:()=>s('amur'),schw:()=>s('asieg'),kufe:()=>s('asch'),urkl:()=>s('aurk')};for(const k in q){SK[k].o='alp';SK[k].q=q[k]}}
Object.assign(LBT,{zug:'Aufs Zugdach',geiss:'Geiss besteigen',gabs:'Absteigen',bau:'In den Bau kriechen',schwing:'Schwingen',jod:'Jodeln',schlit:'Hornschlitten fahren',ahorn:'Alphorn blasen',losl:'Loszappeln'});
Object.assign(SFX,{
 maeh:()=>{const r=rnd(.85,1.25);vox([430*r,470*r,440*r,380*r],.6,.34,{fo:[[850,4,1],[1700,6,.7]],type:'sawtooth',vib:38*r,vr:13,a:.02})},
 wiss:()=>{const r=rnd(.9,1.1);tone(2500*r,3300*r,.13,.12,'sine',0,.004);tone(3300*r,2600*r,.16,.1,'sine',.13,.004)},
 tuut:()=>{for(const f of[311,392,466])tone(f,f*.985,1.1,.1,'sawtooth',0,.04)},
 schnarch:()=>{vox([46,60,52],1.6,.6,{fo:[[180,3,1],[420,3,.5]],type:'sawtooth',vib:9,vr:24,rauh:.6,a:.3});hiss(500,1.3,.12,1,240,1.9,.3)},
 grummel:()=>{tone(58,34,2.2,.6,'triangle',0,.15);hiss(140,2.4,.7,.7,60,0,.2);vox([70,95,60,44],2,.6,{fo:[[260,3,1],[600,4,.5]],type:'sawtooth',rauh:.5,a:.1})},
 geier:()=>{vox([1300,1900,1500,1000],.7,.22,{fo:[[1900,4,1],[3100,6,.6]],type:'sawtooth',vib:60,vr:19})}});
SHARED.add(WEAR[19]=merge([[new T.SphereGeometry(.31,24,10,0,TAU,0,PI*.5),'#1c1a26',M4(0,1.2,-.01,0,0,0,1,.95,1)],[new T.TorusGeometry(.305,.03,8,30),'#b8322f',M4(0,1.21,-.01,PI/2)],...Array.from({length:9},(_,i)=>[sph(6,5),'#ffd23d',M4(cos(i*.7)*.31,1.27,sin(i*.7)*.31-.01,0,0,0,.022)]),...Array.from({length:7},(_,i)=>[sph(8,5),'#fff',M4(.17+cos(i*.9)*.075,1.38+sin(i*.9)*.075,.2,0,0,0,.045,.03,.02)]),[sph(8,6),'#ffc22e',M4(.17,1.38,.22,0,0,0,.035)]]));

// ───────── Landschaft ─────────
const ALW=new T.Group(),ALG=new T.Group();scene.add(ALW,ALG);           // ALW: Berg und Riese, weithin sichtbar. ALG: alles Kleine
const AWEG=[[72,920],[44,934],[12,942],[-14,952],[-16,1000],[8,1046],[20,1100],[4,1150],[0,1190]],awD=(x,z)=>{let m=99;for(let i=1;i<AWEG.length;i++)m=min(m,segD(x,z,...AWEG[i-1],...AWEG[i]));return m};
const alpFern=(cz,cy)=>{ALW.visible=cz>430&&cy>-9;ALG.visible=cz>690&&cy>-9};
const kAlp=kRnd;kRnd=0;
{const M_=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.93}),'alp',{
  color:`float ao_=vColor.r,pf_=vColor.g,dv_=length(vViewPosition),sl_=1.-vWN.y,n1_=fbm(vWP.xz*.05),n2_=fbm(vWP.xz*.7);
   vec3 gr_=mix(vec3(.20,.42,.10),vec3(.40,.56,.14),n1_)*(.72+.5*n2_);
   if(dv_<45.){vec2 c_=floor(vWP.xz*2.6);float k_=h21(c_);vec2 f_=fract(vWP.xz*2.6)-.5;if(k_>.93)gr_=mix(k_>.98?vec3(.32,.36,.95):k_>.955?vec3(1.,.97,.93):vec3(1.,.72,.1),gr_,smoothstep(.1,.24,length(f_)));gr_*=.88+.24*h21(floor(vWP.xz*26.))*smoothstep(45.,10.,dv_);}
   vec3 a_=mix(gr_,mix(vec3(.62,.50,.36),vec3(.46,.36,.26),n2_),pf_);
   float rk_=smoothstep(.20,.38,sl_+n2_*.08);a_=mix(a_,mix(vec3(.33,.31,.34),vec3(.66,.62,.60),fbm(vec2(vWP.y*.6,dot(vWP.xz,vec2(.6,.8))*.13)))*(.6+.7*n2_),rk_);
   float sn_=smoothstep(119.,127.,vWP.y+n1_*9.-sl_*26.);a_=mix(a_,vec3(.93,.95,1.)*(.9+.1*n2_),sn_*(1.-pf_*.4));
   diffuseColor.rgb=a_*mix(vec3(.55,.56,.70),vec3(1.),ao_);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(.13,.11,.10);`});
 const N=48,K=42;for(let a=0;a<4;a++)for(let b=0;b<4;b++){const P_=[],Q_=[],C_=[],I_=[];for(let j=0;j<=K;j++)for(let i=0;i<=N;i++){const x=LX0+(a*N+i)*LGS,z=ALZ+(b*K+j)*LGS,h=HAG_A[(b*K+j)*(LNX+1)+a*N+i];P_.push(x,h,z);const nx=HS(x-2,z)-HS(x+2,z),nz=HS(x,z-2)-HS(x,z+2),l=hypot(nx,4,nz);Q_.push(nx/l,4/l,nz/l);
   let o=0;for(let k=0;k<6;k++){let m=0;for(const d of[3,8])m=max(m,(HS(x+cos(k*PI/3)*d,z+sin(k*PI/3)*d)-h)/d);o+=m/sqrt(1+m*m)}C_.push(1-o/6*.6,max(sst(3.2,1.4,awD(x,z)),z>902&&z<923&&x>44&&x<172?.8:0,abs(x-RODX(z))<2.6&&z>RODB&&z<RODA?.45:0),0);if(i<N&&j<K){const q=j*(N+1)+i;I_.push(q,q+N+1,q+1,q+1,q+N+1,q+N+2)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P_,3));g.setAttribute('normal',new T.Float32BufferAttribute(Q_,3));g.setAttribute('color',new T.Float32BufferAttribute(C_,3));g.setIndex(I_);const o=new T.Mesh(g,M_);o.receiveShadow=o.castShadow=true;ALW.add(o)}}
const TANG_A=merge([[cyl(.16,.24,1.6,7),'#6b4526',M4(0,.7,0)],...[0,1,2,3].map(i=>[new T.ConeGeometry(1.45-i*.3,1.9-i*.2,9),i%2?'#2c6b3c':'#24583a',M4(0,2+i*1.05,0,0,i,0)])]);
{const r=rng(77),L=[];for(let t=0;t<4000&&L.length<130;t++){const x=(r()-.5)*350,z=900+r()*230,h=HS(x,z);if(h<70||h>121||awD(x,z)<6||z<928&&x>30||hypot(x-RING[0],z-RING[1])<26||hypot(x-FSEE[0],z-FSEE[1])<27||abs(x-RODX(z))<10&&z>965||MURB.some(m=>hypot(m[0]-x,m[1]-z)<7)||HAUS.some(q=>hypot(q.x-x,q.z-z)<14)||hypot(x-GFELS[0],z-GFELS[1])<24||hypot(x-ECHOP[0],z-ECHOP[1])<9||hypot(...grad(x,z))>.9||L.some(b=>hypot(b.x-x,b.z-z)<5))continue;const s=.9+r()*1.1;L.push({x,z,y:h-.2,s,w:r()*6});addS({t:1,x,z,r:.35*s,y0:h-1,y1:h+3*s,th:1})}
 const K=new Map();for(const q of L){const k=floor(q.x/80)+','+floor(q.z/80);(K.get(k)||K.set(k,[]).get(k)).push(q)}for(const l of K.values()){const o=inst(TANG_A,l,HFM);o.computeBoundingSphere();o.frustumCulled=true;ALG.add(o)}}
const FLAD=[];{const r=rng(9),L=[];while(L.length<13){const x=-60+r()*130,z=975+r()*85;if(hypot(x-RING[0],z-RING[1])<18||abs(x-RODX(z))<5)continue;L.push({x,z,y:HS(x,z)+.03,s:.8+r()*.5,w:r()*6})}FLAD.push(...L);const o=inst(merge([[cyl(.55,.62,.1,14),'#5a4326'],[cyl(.38,.45,.1,12),'#6b5230',M4(.03,.08,0)],[cyl(.2,.26,.08,10),'#5a4326',M4(0,.15,.03)]]),L,HFM);ALG.add(o)}
// Bahnhof oben, Tunnelportale, Festplatz, Schlittelbahn, Horst, Fonduesee
bau(()=>{
 for(const[x,y,z]of[[171,LY,TALZ],[168,ALY,ZGZ]]){kFrame(x,y,z,0);for(const s of[-1,1])kBox(0,-1,s*3.1,3,6.4,1.6,'#8f8a92',1);kBox(0,4.6,0,3.2,1.6,7.8,'#8f8a92',1);kBox(1.3,-.2,0,.3,4.9,5,'#0a0812',0);for(let i=0;i<5;i++)kBox(-1.62,4.7,-2.8+i*1.4,.2,1.3,.9,i%2?'#a39da6':'#7d7780',0)}
 kFrame(0,ALY,ZGZ,0);for(let x=46;x<176;x+=1.5)kBox(x,-.04,0,.35,.12,2.6,'#6b4526',0);for(const s of[-.8,.8])kBox(110,.08,s,130,.12,.1,'#c7cedd',0);kBox(72,0,4.6,44,.55,4.6,'#c9beb2',1);kBox(44,0,0,.8,1.3,2.6,'#b8322f',1);
 kFrame(62,ALY+.55,919.5,PI);kBox(0,0,0,10,3,3.4,'#8a5a30',1);for(const s of[-1,1])kP('box',M4(0,3.05,s*1.1,s*.42,0,0,11.4,.18,2.9),'#5a3a24');for(let i=0;i<3;i++)kBox(-3+i*3,1,1.72,1.1,1.1,.08,i===1?'#5b3a28':GLA,0);
 // Geländer an der Felskante: man will ja hinunterschauen
 for(let x=-150;x<44;x+=4){const h=HS(x,903.5);kFrame(x,h,903.5,0);kBox(0,-.4,0,.16,1.5,.16,'#8a5a30',0);if(x<40){const d=HS(x+4,903.5)-h;kP('box',M4(2,.9+d/2,0,0,0,atan2(d,4),hypot(4,d),.12,.08),'#a9733f')}}
 // Schwingplatz
 kFrame(RING[0],RING[3],RING[1],0);kCyl(0,-.3,0,RING[2]+.3,.38,'#d9b27a',40,1,1);for(let i=0;i<36;i++){const a=i/36*TAU;kP('sph 7 5',M4(cos(a)*(RING[2]+.2),.12,sin(a)*(RING[2]+.2),0,a,0,.42,.16,.3),'#b98f56')}
 for(let k=0;k<5;k++){const a=.5+k*.55;kFrame(RING[0]+cos(a)*11.5,RING[3],RING[1]+sin(a)*11.5,PI/2-a);kBox(0,.4,0,4.4,.12,.6,'#a9733f',2);for(const s of[-1.8,1.8])kBox(s,0,0,.14,.4,.5,'#6b4526',0)}
 for(let k=0;k<7;k++){const a=k/7*TAU+.2,b=(k+1)/7*TAU+.2,R=14.5;kFrame(RING[0],HS(RING[0]+cos(a)*R,RING[1]+sin(a)*R),RING[1],0);kCyl(cos(a)*R,-.3,sin(a)*R,.1,4.6,'#fff6ea',7,1,0);kBox(cos(a)*R+.62,3.3,sin(a)*R,1.2,.9,.05,'#d8322f',0);kBox(cos(a)*R+.62,3.66,sin(a)*R+.01,.6,.16,.08,'#fff',0);kBox(cos(a)*R+.62,3.45,sin(a)*R+.01,.17,.6,.08,'#fff',0);
  for(let j=1;j<9;j++){const q=j/9;kP('sph 6 5',M4(lerp(cos(a),cos(b),q)*R,4.1-sin(q*PI)*.9,lerp(sin(a),sin(b),q)*R,0,0,0,.12),BULB[(k+j)%5])}}
 // Alphorn: zeigt auf den Schwingplatz
 {const x=30,z=944;kFrame(x,HS(x,z),z,-.95);kP('cyl 12 .35',M4(0,1.25,0,PI/2-.09,0,0,.2,5.6,.2),'#c98f52');kP('cyl 16 .4',M4(0,.75,5.3,PI/2-.5,0,0,.5,1.1,.5),'#e0b476');kBox(0,0,4.6,.7,.4,.3,'#8a5a30',0);kBox(0,0,.6,.12,1.1,.12,'#8a5a30',0)}
 // Schlittelbahn: Starthaus, Schanzen, Heuhaufen
 {const x=RODX(RODA+3),z=RODA+3;kFrame(x,HS(x,z),z,0);for(const s of[-1,1])kBox(s*3.4,-1,0,.4,4.6,.4,'#8a5a30',2);kBox(0,3.3,0,8,.9,.3,'#b8322f',0);for(let i=0;i<3;i++){kP('box',M4(5.5+i*.9,.5,0,.9,0,0,.7,.1,2),'#c98f52')}}
 for(const z of RAMZ){const x=RODX(z);kFrame(x,HS(x,z),z,0);kP('box',M4(0,-.25,.3,.42,0,0,4.6,.5,3),'#fff6ea')}
 {const y=HS(...BLASH);kFrame(BLASH[0],y,BLASH[1],0);for(let i=0;i<9;i++)kP('sph 9 6',M4(cos(i*2.4)*2.2,.3+(i%3)*.4,sin(i*2.4)*1.8,0,i,0,1.7,1,1.4),i%2?'#dcb84e':'#c9a03a')}
 // Horst
 kFrame(HORST[0],HORST[2],HORST[1],0);for(let i=0;i<26;i++){const a=i/26*TAU;kP('cyl 5 1',M4(cos(a)*2.7,.1+(i%3)*.25,sin(a)*2.7,PI/2,0,a+(i%2?.4:-.3),.13,2.4,.13).multiply(M4(0,-.5,0)),i%2?'#6b4a30':'#8a6a44')}kP('sph 14 10',M4(.8,.6,.5,.3,0,.2,.5,.68,.5),'#f3ead2');
 // Jodelplatz
 kFrame(ECHOP[0],HS(...ECHOP),ECHOP[1],.4);kBox(0,-.6,0,4,.75,4,'#a9733f',1);kBox(0,.15,-1.9,4,1,.12,'#8a5a30',2);
 // Fonduesee: Rand, Brotinseln, Gabeln
 for(let i=0;i<30;i++){const a=i/30*TAU;kFrame(FSEE[0]+cos(a)*13.2,FSEE[2]+.2,FSEE[1]+sin(a)*13.2,-a);kP('sph 8 6',M4(0,0,0,0,0,0,.9,.75,1.6),i%3?'#3a2a2a':'#4a3434')}
 for(let i=0;i<4;i++){const a=i*1.7+.4,x=FSEE[0]+cos(a)*6.5,z=FSEE[1]+sin(a)*6.5;kFrame(x,FSEE[2]-.3,z,a*2);kBox(0,0,0,2.1,1,1.8,'#f0d39a',1);kBox(0,1,0,2.15,.14,1.85,'#a8642a',1);if(i<2){kP('cyl 8 1',M4(.3,1,.2,.25,0,.3,.09,6,.09),'#c7cedd');kP('cyl 10 .8',M4(.3-1.75,6.6,.2+1.4,.25,0,.3,.17,1.5,.17),i?'#b8322f':'#2f5fa8')}}
},HFM,ALG);
const FSO=mesh(new T.CircleGeometry(12.6,40).rotateX(-PI/2),patch(new T.MeshStandardMaterial({color:'#f2b429',roughness:.18}),'fondue',{color:`{vec2 p=vWP.xz*.35;float a=fbm(p+vec2(t*.05,sin(t*.1)))+.5*fbm(p*2.3-vec2(t*.07,0.));diffuseColor.rgb*=.75+.55*a;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.93,.66),smoothstep(.95,1.15,a));}`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*.3;`}),false);FSO.position.set(FSEE[0],FSEE[2],FSEE[1]);ALG.add(FSO);
{const T_=(t,x,y,z,ry,w,h,bg,fg)=>{const m=textP(t,w,h,bg,fg,.64);m.position.set(x,y,z);m.rotation.y=ry;ALG.add(m)};T_('KLAPSALP',62,ALY+4.05,917.7,PI,6,1,'#1f3a7a','#fff');{const z=RODA+2.8,x=RODX(RODA+3);T_('START',x,HS(x,z)+3.75,z,PI,5,.8,'#b8322f','#fff')}T_('Fütterung nur von Hand. Hand kommt zurück.',FSEE[0],FSEE[2]+2.1,FSEE[1]-14.2,PI,6,.7,'#fff7ea','#30241a');T_('Echo. Bitte freundlich bleiben',ECHOP[0]+2.2,HS(...ECHOP)+1.9,ECHOP[1]+2.6,PI+.4,4,.55,'#fff7ea','#30241a');T_('Nicht wecken.',-9,RIES[2]+1.7,1180,PI,4,.8,'#ffc22e','#30241a')}
kRnd=kAlp;

// ───────── Häuser oben ─────────
{const H3=HAUS.filter(h=>h.z>ALZ),[hu,be,ka]=H3;const F=(h,f)=>bau(()=>{kFrame(h.x,h.y,h.z,h.w);f(h)},HFM,HI[h.i]);
 F(hu,h=>{const W=h.b/2,D=h.t/2;M_.teppich(h,0,-.4,4,3,'#b8322f');M_.bett(h,-W+1.4,-D+1.6,0,'#8a5bc0');M_.herd(h,W-1.6,-D+.65);M_.tv(h,.6,-D+.65);M_.sofa(h,.6,1.2,0,PI,'#c9b6d6');M_.klo(h,W-.8,D-1,0,PI);M_.lampe(h,0,0);M_.pflanze(h,-W+.8,D-.9)});
 F(be,h=>{const W=h.b/2,D=h.t/2;M_.theke(h,2,-D+1.8,7);M_.kuehl(h,W-.8,-D+.7);M_.regal(h,1.5,-D+.4,6);for(const[x,z]of[[-4,-1.5],[-4,2],[4.6,1.8]])M_.tisch(h,x,z,0,1.8,1,2);dg(h,'fondue',-4,-.6,0);M_.klav(h,-W+.7,-3.2,0,PI/2);M_.klo(h,W-.8,D-.9,0,PI);M_.lampe(h,0,0)});
 F(ka,h=>{const W=h.b/2,D=h.t/2,c=['#f0b93a','#e0a32a','#ffd25a'];M_.regal(h,-W+.5,0,7,PI/2,0,c);M_.regal(h,W-.5,-1,6,-PI/2,0,c);kCyl(0,.13,-1.4,1.7,1.1,'#b8642a',22,1.1,0);kCyl(0,1.12,-1.4,1.62,.12,'#fff3c8',22,1,0);pra(0,1.25,-1.4,2.6,2.6,10.5,{kb:1});M_.lampe(h,0,1)});
 for(const[h,x,z,k,a]of[[be,2,-4.4,'a','markt'],[be,-5.3,-1.5,'a','jass'],[be,-2.7,-1.5,'a','jass'],[ka,-1.8,1.8,'a','lehr']])inH(h,x,z,0,k==='a'&&a==='jass'?x<-4?PI/2:-PI/2:0,k,a)}

// ───────── Leute auf der Alp ─────────
Object.assign(SPRU,{a:['Grüezi! Hier oben sagt man Du. Und dann nichts mehr.','Der Berg? Der schnarcht schon immer.','Mein Käse kann mehr als mein Hund.','Letzten Sommer hat sie eine Geiss zum Gemeinderat gewählt. Gute Geiss.','Bist du der mit den Kläpsen? Chapeau.','Geh nicht zum See, wenn die Geissen Hunger haben.'],s:['Sägemehl im Schnabel, das gehört dazu.','Ich habe schon Munis umgeworfen. Pinguine sind neu.','Hosen gut festhalten. Ach so. Keine Hosen.']});
WEGE_S.push({...(p=>{const s=[0];for(let i=1;i<p.length;i++)s.push(s[i-1]+hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return{p,s,l:s.at(-1)}})(AWEG.slice(0,8))});
const aufA=o=>{o.y=lerp(o.y,HS(o.x,o.z)+(o.uf||.05),.2);return null};
{const w=WEGE_S.length-1;for(let i=0;i<4;i++){const o=neuL(i===3?'k':'w',0,0,ALY,0,{weg:w,v:1.3+i*.2}),z=zielS(o,ck());o.x=z.x;o.z=z.z;o.y=HS(z.x,z.z)}
 for(let k=0;k<5;k++)for(const s of[-1,1]){const a=.5+k*.55,x=RING[0]+cos(a)*11.5-sin(a)*s,z=RING[1]+sin(a)*11.5+cos(a)*s;neuL((k+s)%3?'a':'k',x,z,RING[3]-.02,atan2(RING[0]-x,RING[1]-z),{a:'sitz',uh:(k+s)%3?.16:.43,eig:o=>SW.jub>now?{sit:2,up:1,hop:abs(sin(now*9+o.i))*.25}:null})}
 neuL('a',-70,980,HS(-70,980),1,{a:'essen',eig:aufA})}
const LOKF=neuL('r',134,524.6,LY+.6,PI,{a:'warten',g:4,eig:o=>{o.y=LY+.58;return zOk()?null:{lie:1,kopf:1}}});let lokN=0;
const zOk=()=>!!S.s.zauf;

// ───────── Der Zug ─────────
const ZUEG=[0,1].map(i=>{const g=new T.Group();bau(()=>{for(let j=0;j<2;j++){kFrame(0,0,-10.5+j*21,PI/2);kBox(0,.7,0,20,.35,2.9,'#5a5566',0);for(const s of[-1,1]){for(const[a,l]of[[-7.5,5],[0,6],[7.5,5]]){kBox(a,1.05,s*1.4,l,.95,.12,'#b8322f',0);kBox(a,2.85,s*1.4,l,.4,.12,'#b8322f',0);for(let q=0;q<=l/2;q++)kBox(a-l/2+q*2+.05,2,s*1.4,.12,.85,.12,'#fff',0)}kBox(s*9.95,1.05,0,.12,2.2,2.8,'#b8322f',0);for(const a of[-3.6,3.6])kBox(a,1.05,s*1.42,1.9,2.2,.08,'#ffd23d',0)}kBox(0,3.25,0,20.2,.2,3,'#e9ecf0',0);for(const x of[-7,7])for(const s of[-1,1])kP('cyl 14 1',M4(x,.42,s*1,PI/2,0,0,.42,.2,.42),'#22222a')}
  kFrame(0,0,21.1,0);kBox(0,.6,0,2.9,1.2,.6,'#5a5566',0);for(const s of[-1,1])kP('sph 10 8',M4(s*.9,1.45,.35,0,0,0,.18),GLA)},HFM,g);
 for(const s of[-1,1]){const t=textP('Klapsalp-Express',7,.7,'#22222a','#ffb81c',.66);t.position.set(s*1.5,2.98,0);t.rotation.y=s*PI/2;g.add(t)}scene.add(g);g.visible=false;return{i,g,x:0,z:0,y:0,s:0,v:0,h:true,yaw:0,tu:false}});
function zugTick(){const t=ck(),an=zOk();for(const q of ZUEG){const h0=q.h;Object.assign(q,an?zugAt(q.i,t):{s:q.i,v:0,h:true,...zugP(q.i)});const cz=cam.position.z;q.g.visible=!q.tu&&(an||q.i===0)&&(q.s<.5?cz>340&&cz<900:cz>560)&&cam.position.y>-9;q.g.position.set(q.x,q.y+.02*sin(now*17)*min(1,abs(q.v)),q.z);q.g.rotation.y=q.yaw;
  if(an&&h0!==q.h)sfxAt('tuut',q.x,q.z,120,1);
  if(!play||P.mode===43||q.tu)continue;const dx=P.x-q.x,dz=P.z-q.z;if(abs(dx)<21.6&&abs(dz)<1.75&&P.y<q.y+3&&P.y>q.y-2){if(!q.h&&P.mode<5&&!(P.safe>now)){hitMe(0,sign(dz||1),13,'Klapsalp-Express');P.vy=9;SFX.tuut()}else if(P.mode<5)P.z=q.z+sign(dz||1)*1.78}}}
const dunk=v=>{const f=$('fade').style;if(v){f.background='#07050f';f.opacity=1}else if(P.dun){f.opacity=0;setTimeout(()=>f.background='',500)}P.dun=v};

// ───────── Geissen ─────────
const GEIK=merge([[LOFT([[-.62,0.4,0.48,.78],[-.5,0.6,0.64,.76],[0,0.66,0.68,.74],[.42,0.54,0.66,.78],[.6,0.34,0.48,.86]],14),p=>p.z>.12?'#5b3a28':'#fff6ea'],[LIMB([[0,.88,.5],[0,1.12,.72],[0,1.28,.84]],[.18,.13,.13],9),'#5b3a28'],[LOFT([[-.16,0.26,0.28,0],[.02,0.3,0.32,-.01],[.2,0.18,0.2,-.05],[.3,0.12,0.14,-.06]],12),p=>p.z>1.14?'#ffd9cf':'#5b3a28',M4(0,1.36,.9,.25)],...[-1,1].flatMap(s=>[[LIMB([[s*.06,1.46,.86],[s*.12,1.72,.72],[s*.17,1.78,.48]],[.045,.035,.01],7),'#cdbb95'],[LOFT([[0,0.12,0.04,0],[.2,0.06,0.03,-.03]],7),'#5b3a28',M4(s*.12,1.38,.84,0,s*1.2,0)],[sph(8,6),'#ffd23d',M4(s*.115,1.42,.98,0,0,0,.036)],[sph(6,5),'#14101c',M4(s*.135,1.42,1,0,0,0,.02,.013,.024)]]),[new T.ConeGeometry(.05,.26,6),'#fff6ea',M4(0,1.12,1.06,PI)],[LIMB([[0,.92,-.58],[0,1.08,-.72]],[.06,.02],6),'#fff6ea'],[cyl(.05,.09,.13,8),'#e8b02a',M4(0,.94,.8)],[new T.TorusGeometry(.17,.022,6,16),'#b8322f',M4(0,1.05,.66,1.1)]]),
 GEIB=[0,1].map(k=>merge([[-.42,k?-1:1],[.4,k?1:-1]].flatMap(([z,s])=>[[cyl(.055,.045,.62,7),'#5b3a28',M4(s*.17,-.31,z)],[cyl(.06,.06,.08,7),'#22181a',M4(s*.17,-.6,z)]])));for(const g of[GEIK,...GEIB])SHARED.add(g);
const GEI=Array.from({length:12},(_,i)=>{const g=new T.Group(),k=mesh(GEIK,HFM),b=GEIB.map(q=>{const m=mesh(q,HFM);m.position.y=.63;g.add(m);return m});g.add(k);ALG.add(g);const hx=i<4?-92+i*7:-52+(i*23%74),hz=i<4?978+i*5:1002+(i*17%52);return{i,g,k,b,hx,hz,x:hx,z:hz,y:HS(hx,hz),yaw:i,ph:i,sp:0,by:null,lk:0,lc:0,bo:0}});
const geiZ=(o,t)=>{const c=13+o.i%4,u=t/c+o.i*.37,n=floor(u),k=min(1,(u-n)*2.2),p=n=>[o.hx+(wRnd(n*.7+o.i)-.5)*20,o.hz+(wRnd(n*1.1+o.i+5)-.5)*18],a=p(n),b=p(n+1);return[lerp(a[0],b[0],k),lerp(a[1],b[1],k)]};
const SAGG=['Mäh.','Mäh?','MÄÄÄH!','Mäh. Mäh mäh. Mäh.'];
function geiTick(dt){const t=ck(),kae=play&&P.ka>now&&P.mode<5;let nL=0;for(const o of GEI)o.by=null;if(play&&P.mode===44)GEI[P.gi_].by=NET.me;for(const r of remotes.values())if(r.mode===44&&r.al&&GEI[r.al[1]]&&!GEI[r.al[1]].by)GEI[r.al[1]].by=r.id;
 const nah=kae?GEI.filter(o=>!o.by).map(o=>[hypot(o.x-P.x,o.z-P.z),o]).filter(q=>q[0]<80).sort((a,b)=>a[0]-b[0]).slice(0,4).map(q=>q[1]):[];
 for(const o of GEI){const X=o.x,Z=o.z;if(o.by){const q=o.by===NET.me?P:remotes.get(o.by);o.x=q.x;o.z=q.z;o.y=q.y-.86;o.yaw=q.yaw;o.sp=q.sp;o.pi=q.pitch||0;o.wild=now+3}
  else{let[x,z]=geiZ(o,t),v=2.4;const fol=nah.includes(o)||o.lk>now&&play;if(fol){x=P.x;z=P.z;v=7.4}const d=hypot(x-o.x,z-o.z);if(!fol&&d>90){o.x=x;o.z=z}else if(d>(fol?1.35:.13))geh(o,x,z,fol?v:d>9?6:min(3.8,d*2.5),dt);else o.sp=0;o.y=lerp(o.y,HS(o.x,o.z),min(1,dt*14));o.pi=lerp(o.pi||0,0,dt*4);
   if(kae&&fol&&hypot(o.x-P.x,o.z-P.z)<1.7&&now>o.lc&&abs(P.y-o.y)<2){o.lc=now+3;P.ka-=11;inc('aleck');gain(8);SFX.maeh();SFX.eat();toast(pick(['Eine Geiss leckt dich ab.','Raue Zunge. Sehr raue Zunge.','Sie findet dich rezent.','Das kitzelt!']));toAir(0);P.vy=5;P.wg=now+.8;if(alK('aleck'))toast(alN()+' von 3',1);if(P.ka<=now){P.ka=0;toast('Blitzblank.')}}}
  const vis=(o.x-cam.position.x)**2+(o.z-cam.position.z)**2<15000;o.g.visible=vis;if(!vis)continue;o.sg=lerp(o.sg||0,o.sp,min(1,dt*7));o.ph+=dt*o.sg*2.4;const s=sin(o.ph)*min(1,o.sg/2);o.b[0].rotation.x=s*.75;o.b[1].rotation.x=-s*.75;const hp=o.tz>now?abs(sin(now*9+o.i))*.5:abs(s)*.07,bu=o.bo>now?sin((o.bo-now)/.35*PI)*.5:0;o.g.position.set(o.x,o.y+hp,o.z);o.g.rotation.order='YXZ';o.g.rotation.set(-(o.pi||0)+bu,o.yaw,0);o.k.rotation.x=!o.by&&o.sg<.1&&sin(now*.5+o.i*2)>.2?.28:0;
  if(play&&!o.by&&now>(o.ms||0)&&hypot(o.x-P.x,o.z-P.z)<8){o.ms=now+9+Math.random()*14;sfxAt('maeh',o.x,o.z,50);if(Math.random()<.4)sag_(o,pick(SAGG),1.6)}}}
function geiAb(v=5){const o=GEI[P.gi_];P.mode=0;P.y=max(P.y,gl(P.x,P.z,P.y+1)+.2);toAir(0);P.vy=v;P.pitch=P.roll=0;P.safe=max(P.safe||0,now+.6);if(o){o.x=P.x;o.z=P.z}}
function geiRitt(dt,wx,wz,mv){const o=GEI[P.gi_];if(!o){P.mode=0;return}if(P.gh===undefined)P.gh=P.y-.86;const V=(8.6+rk('geis')*1.3+(P.dash>0?7:0))*(P.dash>0?1:mv),k=1-exp(-dt*(P.gl_?1:4.5));P.vx=lerp(P.vx,(mv?wx:sin(P.yaw))*V,k);P.vz=lerp(P.vz,(mv?wz:cos(P.yaw))*V,k);
 let sx=P.vx*dt,sz=P.vz*dt;const q={x:P.x+sx,z:P.z+sz,y:P.gh,vx:P.vx,vz:P.vz};aCollide(q,.55,1);sx=q.x-P.x;sz=q.z-P.z;let h=gl(P.x+sx,P.z+sz,P.gh+.4),d=h-P.gh;const st=hypot(sx,sz),mx_=(10+rk('geis')*2)*dt;
 if(!P.gl_&&d>mx_){const f=mx_/d;sx*=f;sz*=f;h=gl(P.x+sx,P.z+sz,P.gh+.4);d=h-P.gh}P.x+=sx;P.z+=sz;bound(P);if(P.z<LZW+4){P.z=LZW+4;toast('Weiter will die Geiss nicht.');geiAb();return}
 h=gl(P.x,P.z,P.gh+.4);P.gvy=P.gvy||0;if(P.gl_||P.gh-h>.6){P.gl_=1;P.gvy-=19*dt;P.gh+=P.gvy*dt;if(P.gh<=h){if(P.gvy<-9){puff(P.x,h+.2,P.z,14,3,3);SFX.dumpf()}P.gh=h;P.gl_=0;P.gvy=0}}else{P.gh=h;if(I.jp){P.gvy=9.5+rk('geis')*1.4;P.gl_=1;SFX.jump();SFX.maeh()}}
 P.y=P.gh+.86;P.sp=hypot(P.vx,P.vz);if(P.sp>.6)P.yaw+=adiff(atan2(P.vx,P.vz),P.yaw)*min(1,dt*9);const steig=st>.001?clamp(atan2(d,st),-1.1,1.25):0;P.pitch=lerp(P.pitch,P.gl_?clamp(P.gvy*.05,-.5,.5):steig,min(1,dt*7));P.roll=0;
 if(h>GFELS[2]-2&&hypot(P.x-GFELS[0],P.z-GFELS[1])<18&&!S.s.aoben){inc('aoben');gain(25);toast('Senkrecht. Einfach senkrecht.',1)}
 if(P.sp>6.5)for(const e of LEU_S)if((e.h<0||HAUS[e.h]&&abs(e.y-P.gh)<1.5)&&!(e.fl>now)&&e.k!=='k'&&e.k!=='c'&&abs(e.y-P.gh)<2&&hypot(e.x-P.x,e.z-P.z)<1.7&&now>(P.bkT||0)){P.bkT=now+.25;o.bo=now+.35;act('lsk',e.i,Math.random()<.6?2:5,r2(P.vx/P.sp),r2(P.vz/P.sp));SFX.maeh();inc('abock');kette('Geissbock');break}
 if(!mv){P.stT=(P.stT||now);if(now-P.stT>7){P.stT=now+20;SFX.eat();toast(pick(['Die Geiss frisst etwas von deinem Schal.','Die Geiss kaut. Du weisst nicht, woran.','Die Geiss hat eine Quittung gefressen. Gut so.']))}}else P.stT=now}

// ───────── Murmeltiere ─────────
const MUM=merge([[LOFT([[0,0.52,0.48,0],[.25,0.6,0.54,0],[.55,0.5,0.46,0],[.8,0.44,0.44,.02],[1,0.26,0.28,.03]],14).rotateX(-PI/2),p=>p.z>.12&&p.y<.6?'#d9a868':'#8a5a34'],...[-1,1].flatMap(s=>[[sph(7,5),'#14101c',M4(s*.1,.84,.19,0,0,0,.035)],[sph(7,5),'#6b4526',M4(s*.17,.98,0,0,0,0,.06)],[LIMB([[s*.22,.52,.1],[s*.2,.42,.28]],[.06,.05],6),'#6b4526']]),[sph(8,6),'#2a1c18',M4(0,.78,.26,0,0,0,.05,.035,.04)],[RBX(.08,.1,.03),'#fff',M4(0,.68,.245)]]);SHARED.add(MUM);
const MUR_A=MURB.map(([x,z],i)=>{const o=mesh(MUM,HFM),y=HS(x,z);ALG.add(o);return{i,x,z,y,o,hit:-9,dx:0,dz:1}});
ALG.add(inst(merge([[LOFT([[0,2.0,1.9,0],[.22,1.5,1.4,0],[.34,1.0,0.92,0]],16).rotateX(-PI/2),'#7a5a38'],[cyl(.42,.42,.03,16),'#140d0a',M4(0,.345,0)]]),MURB.map(([x,z])=>({x,z,y:HS(x,z)-.06,w:x})),HFM));
const murK=(m,t)=>{const u=(t+m.i*1.7)/4.6,n=floor(u),f=(u-n)*4.6;return wRnd(n*1.37+m.i*.71)<.5?sst(0,.22,f)*sst(2.9,2.6,f):0};
function murTick(){const t=ck();for(const m of MUR_A){const u=now-m.hit;if(u<1.8){const k=u/1.8;m.o.visible=true;m.o.position.set(m.x+m.dx*k*11,m.y+11*k*(1-k)*2.2,m.z+m.dz*k*11);m.o.rotation.set(u*13,u*5,0);continue}const k=u<4.5?0:murK(m,t);m.o.visible=k>.02&&(m.x-cam.position.x)**2+(m.z-cam.position.z)**2<8000;m.o.position.set(m.x,m.y-.75+k*.95,m.z);m.o.rotation.set(0,play&&m.o.visible?atan2(P.x-m.x,P.z-m.z):0,0);
  if(k>.5&&!m.up){sfxAt('wiss',m.x,m.z,45,.8);if(play&&P.mode===0&&hypot(P.x-m.x,P.z-m.z)<.85&&abs(P.y-m.y)<1.2){toAir(0);P.vy=9.5;P.y+=.2;SFX.plopp();toast('Kopfnuss von unten.');inc('akopf')}}m.up=k>.5}}
function inBau(m){SFX.gate();fade(()=>{let z=null;if(S.s.zug&&Math.random()<.12){z=pick(KLOS.filter(q=>q.z<ALZ));P.x=z.x;P.z=z.z;P.y=z.y+.6;toast('Falsch abgebogen: WC, '+(z.h.n||'Klapswil'),1);act('lsf',z.i)}else{let L=MUR_A.filter(q=>q!==m);if(rk('murm'))L=L.sort((a,b)=>{const w=q=>{const x=q.x-m.x,y=q.z-m.z,l=hypot(x,y);return(x*sin(camYaw)+y*cos(camYaw))/l-l/90};return w(b)-w(a)}).slice(0,1);z=pick(L);P.x=z.x;P.z=z.z;P.y=z.y+.5}P.vx=P.vz=0;P.mode=0;toAir(0);P.vy=8.5;P.safe=now+1.5;camInit=false;SFX.plopp();inc('abau');gain(6)})}

// ───────── Schwinget ─────────
const SW={on:null,l:0,t0:0,cd:0,tel:0,st:0,px:0,pz:0,ox:0,oz:0,jub:0};
const SWG=[[-3.4,-10,1.12],[0,-10.8,1.22],[3.6,-10,1.36]].map(([x,z,sc],n)=>{const o=neuL('s',RING[0]+x,RING[1]+z,RING[3],0,{a:'hantel',n,eig:swTick,g:[3,7,1][n]});o.sc=sc;o.r.g.scale.setScalar(sc);return o});
const SWN=['Chrigel, der Heustock','Muni-Hannes','Der Böse Beat'];
function swLos(){const l=(S.s.asieg|0)%3,o=SWG[l];if(o.fl>now){toast(SWN[l]+' sucht noch seine Schuhe.');return}Object.assign(SW,{on:o,l,t0:now+1.3,cd:now+2.2,tel:0,st:0,px:0,pz:0,ox:0,oz:0});o.ra=o.jg=null;P.x=RING[0];P.z=RING[1]+3.4;P.y=RING[3]+.1;P.vx=P.vz=0;P.yaw=PI;camYaw=PI;P.mode=0;o.x=RING[0];o.z=RING[1]-3.4;SFX.pfiff();toast(SWN[l],1);if(!S.s.asieg)toast('Klaps ihn aus dem Sägemehl. Hebt er die Arme, weich aus!')}
function swEnde(sieg){const o=SW.on,r=hypot(o.x-RING[0],o.z-RING[1])||1;SW.on=null;if(sieg){act('lsk',o.i,2,r2((o.x-RING[0])/r),r2((o.z-RING[1])/r));act('asw');inc('asieg');gain(25+SW.l*15);toast('Gewonnen!',1);if(alK('asieg'))setTimeout(()=>toast(alN()+' von 3'),700)}else{SFX.dumpf();puff(P.x,P.y+.3,P.z,30,4,4);P.mode=2;P.flatT=1;P.vx=SW.px*.6;P.vz=SW.pz*.6;P.vy=3;P.y+=.1;toast('Im Gras. '+SWN[SW.l]+' wischt dir das Sägemehl ab.')}}
function swTick(o,dt){if(SW.on!==o){o.y=lerp(o.y,gl(o.x,o.z,o.y+.5)+.02,.2);return null}
 o.y=gl(o.x,o.z,RING[3]+1);const dx=P.x-o.x,dz=P.z-o.z,d=hypot(dx,dz)||1;o.sp=0;if(now<SW.t0){o.yaw=atan2(dx,dz);return{up:1,hop:abs(sin(now*6))*.1}}
 const f=exp(-dt*2.6);o.x+=SW.ox*dt;o.z+=SW.oz*dt;SW.ox*=f;SW.oz*=f;P.x+=SW.px*dt;P.z+=SW.pz*dt;SW.px*=f;SW.pz*=f;
 const ro=hypot(o.x-RING[0],o.z-RING[1]),rp=hypot(P.x-RING[0],P.z-RING[1]);if(ro>RING[2]){swEnde(true);return{up:1}}if(rp>RING[2]+.5||P.mode>4){swEnde(false);return{lach:1}}
 if(SW.st>now)return{lach:1};if(hypot(SW.ox,SW.oz)>2.5)return{ru:1};
 if(SW.tel){o.yaw+=adiff(atan2(dx,dz),o.yaw)*min(1,dt*3);if(now>SW.tel){SW.tel=0;const vor=(dx*sin(o.yaw)+dz*cos(o.yaw))/d>.3;if(d<2.3&&vor&&P.y-o.y<.9){const pw=(10.5+SW.l*2.2)*(1-rk('schw')*.14);SW.px=dx/d*pw;SW.pz=dz/d*pw;SFX.slap();shake=.35;P.wg=now+.4;puff(P.x,P.y+.5,P.z,12,3,2)}else{SW.st=now+1.15;SFX.whoosh();sag_(o,pick(['Hoppla!','Wo ist er?','Ui.']))}}return{up:1}}
 if(d>1.45)geh(o,P.x,P.z,2.5+SW.l*.55,dt);else o.yaw+=adiff(atan2(dx,dz),o.yaw)*min(1,dt*5);if(d<1.9&&now>SW.cd){SW.cd=now+2-SW.l*.25;SW.tel=now+.62-SW.l*.07}return{cr:1}}

// ───────── Hornschlitten ─────────
const SLIG=merge([...[-1,1].flatMap(s=>[[LIMB([[s*.42,.06,-1],[s*.42,.06,.7],[s*.42,.35,1.15],[s*.42,.85,1.25]],[.06,.06,.055,.04],8),'#a8642a'],...[-.6,.1,.6].map(z=>[RBX(.07,.3,.07),'#8a5a30',M4(s*.4,.22,z)])]),...Array.from({length:5},(_,i)=>[RBX(.96,.05,.26),i%2?'#c98f52':'#d9a668',M4(0,.39,-.85+i*.36)]),[RBX(.7,.24,.5),'#dcb84e',M4(0,.53,-.75)]]);SHARED.add(SLIG);
function rodLos(){P.mode=45;P.x=RODX(RODA);P.z=RODA;P.sy=HS(P.x,P.z);P.y=P.sy+.45;P.vx=0;P.vz=-6;P.svy=0;P.yaw=camYaw=PI;P.pitch=P.roll=0;P.st0=now;P.kn=0;P.sg0=0;SFX.up();SFX.whoosh()}
function rodAus(f){const t=now-P.st0,m=round(RODA-P.z);P.mode=0;P.y+=.3;toAir(f?1.2:0);P.vy=f?9:5;P.vx*=.4;P.vz*=.4;P.pitch=P.roll=0;P.safe=now+1.2;if(f){puff(P.x,P.y,P.z,60,6,7);SFX.dumpf();shake=.4;inc('asch');S.s.aschb=min(S.s.aschb||999,r2(t));toast(t.toFixed(1)+' Sekunden'+(S.s.aschb===r2(t)&&S.s.asch>1?'. Bestzeit!':''),1);gain(20+(P.kn|0)*8);if(P.kn)toast(P.kn+' abgeräumt')}else if(m>20)toast(m+' Meter')}
function rodTick(dt,mv,wx,wz){const G=P.sg0?0:1,g=grad(P.x,P.z);if(G){const v=hypot(P.vx,P.vz);if(mv&&v>.8){const a=atan2(P.vx,P.vz)+clamp(adiff(atan2(wx,wz),atan2(P.vx,P.vz)),-1,1)*dt*1.9;P.vx=sin(a)*v;P.vz=cos(a)*v}{const o=P.x-RODX(P.z);if(abs(o)<10&&P.z>RODB){P.vx-=(o*7+(P.vx-(RODX(P.z-2)-RODX(P.z))/2*-P.vz)*1.6)*dt}}P.vx-=g[0]*13*dt;P.vz-=g[1]*13*dt;P.vx+=wx*mv*3*dt;P.vz+=wz*mv*3*dt;const f=exp(-dt*.13);P.vx*=f;P.vz*=f}
 const M=24+rk('kufe')*3;let v=hypot(P.vx,P.vz);if(v>M){P.vx*=M/v;P.vz*=M/v;v=M}const q={x:P.x+P.vx*dt,z:P.z+P.vz*dt,y:P.sy+.1,vx:P.vx,vz:P.vz},ax=q.x,az=q.z;aCollide(q,.8,1);if(hypot(q.x-ax,q.z-az)>.12&&v>6){P.x=q.x;P.z=q.z;shake=.4;SFX.crash();rodAus(0);return}const z0=P.z;P.x=q.x;P.z=q.z;bound(P);
 const h=gl(P.x,P.z,P.sy+.6);if(G)for(const z of RAMZ)if(z0>=z&&P.z<z&&abs(P.x-RODX(z))<3){P.svy=8+v*.12;P.sy+=.3;P.sg0=1;SFX.whoosh();inc('ahops')}
 if(P.sg0||P.sy-h>.5){P.sg0=1;P.svy-=17*dt;P.sy+=P.svy*dt;if(P.sy<=h){P.sy=h;P.sg0=0;P.svy=0;puff(P.x,h+.2,P.z,16,4,2);SFX.dumpf();shake=.2}}else{P.sy=h;P.svy=0;if(v>5&&Math.random()<dt*v*2)puff(P.x,h+.1,P.z,1,2,1.4)}
 P.y=P.sy+.45;P.sp=v;if(v>.5)P.yaw+=adiff(atan2(P.vx,P.vz),P.yaw)*min(1,dt*8);P.pitch=lerp(P.pitch,P.sg0?.15:v>1?atan2(g[0]*P.vx+g[1]*P.vz,v):0,min(1,dt*8));P.roll=lerp(P.roll,-I.x*.3*min(1,v/8),dt*6);
 for(const o of LEU_S)if(o.h<0&&!(o.fl>now)&&o.k!=='k'&&v>5&&hypot(o.x-P.x,o.z-P.z)<1.7&&abs(o.y-P.sy)<2){act('lsk',o.i,2,r2(P.vx/v),r2(P.vz/v));P.kn++;kette('Hornschlitten')}
 for(const o of KUE)if(v>6&&now-o.t>6&&hypot(o.x-P.x,o.z-P.z)<2.9&&abs(HS(o.x,o.z)-P.sy)<2.6){act('lsd',o.i,r2(P.vx/v),r2(P.vz/v));P.kn++}
 if(hypot(P.x-BLASH[0],P.z-BLASH[1])<5&&v>3||P.z<BLASH[1]+1&&now-P.st0>4){rodAus(1);return}if(I.jp||now-P.st0>4&&v<1.2)rodAus(0)}
// Kühe, die sich die Bahn als Liegeplatz ausgesucht haben
for(const[z,s]of[[1088,-1],[1046,1],[1008,-1],[1004,.6]]){const o=mesh(LKB),g=new T.Group(),i=KUE.length;g.add(o);LAF.add(g);KUE.push({i,g,o,x:RODX(z)+s*.8,z,w:1.4+s,t:-99,dx:1,dz:0})}

// ───────── Bartgeier ─────────
const GEIER=(()=>{const g=new T.Group(),k=mesh(merge([[LOFT([[-1.5,1.0,0.12,0],[-.8,0.6,0.44,0],[0,0.84,0.8,0],[.7,0.6,0.64,.06],[1,0.36,0.4,.14]],14),p=>p.y<0?'#e09a4a':'#3a3440'],[sph(12,9),'#f6e2c0',M4(0,.24,1.12,0,0,0,.24)],[LIMB([[0,.22,1.3],[0,.2,1.52],[0,.06,1.6]],[.1,.08,.015],8),'#4a4450'],[new T.ConeGeometry(.07,.3,6),'#14101c',M4(0,.02,1.34,PI-.2)],...[-1,1].flatMap(s=>[[sph(8,6),hdr(2.4,.5,.1),M4(s*.17,.3,1.22,0,0,0,.05)],[LIMB([[s*.2,-.25,.1],[s*.2,-.7,.15],[s*.2,-.85,.35]],[.08,.06,.03],6),'#ffb81c']])]),HFM),f=[-1,1].map(s=>{const m=mesh(merge([[LOFT([[-.5,0.04,0.06,0],[0,3.2,0.14,0],[.5,3.0,0.1,0]],10),'#3a3440',M4(s*1.55,0,.05)],...Array.from({length:5},(_,i)=>[RBX(.28,.04,1),'#2a2430',M4(s*(1.4+i*.36),0,-.62+i*.05,0,-s*i*.1,0)])]),HFM);m.position.set(s*.25,.15,.2);g.add(m);return m});g.add(k);g.scale.setScalar(1.35);scene.add(g);g.visible=false;return{g,f,x:0,y:0,z:0,at:0,x0:0,y0:0,z0:0,n:0}})();
const kreis=t=>[30+cos(t*.16)*62,163+5*sin(t*.4),1085+sin(t*.16)*46,atan2(-sin(t*.16)*62,cos(t*.16)*46)];
function geierTick(dt){const G=GEIER,nah=cam.position.z>850&&cam.position.y>0;G.g.visible=nah;let sl=5;if(G.at){const u=now-G.at;if(P.mode===46){const k=min(1,u/6),e=k*k*(3-2*k);P.x=lerp(G.x0,HORST[0],e);P.z=lerp(G.z0,HORST[1],e);P.y=lerp(G.y0,HORST[2]+1.4,e)+sin(k*PI)*16;P.yaw=atan2(HORST[0]-G.x0,HORST[1]-G.z0);P.sp=9;P.vx=(HORST[0]-G.x0)/6;P.vz=(HORST[1]-G.z0)/6;G.x=P.x;G.z=P.z;G.y=P.y+2.1;sl=9;G.g.rotation.set(0,P.yaw,0);
   if(k>=1){G.at=0;P.mode=0;P.x=HORST[0]-.8;P.z=HORST[1]-.4;P.y=HORST[2]+.6;P.vx=P.vz=0;toAir(0);P.safe=now+2;S.en=min(magen(),S.en+30);SFX.eat();toast('Sie hält dich für ihr Küken. Es gibt Knochen.',1);inc('ageier');gain(20);hearts(P.x,P.y+2,P.z,6)}else if(I.jp){G.at=0;toAir(1);P.vy=3;P.safe=now+1;toast('Losgezappelt!')}}
  else if(P.mode<2&&P.z>ALZ&&!SW.on){const k=min(1,u/2.3),e=k*k;G.x=lerp(G.x0,P.x,e);G.y=lerp(G.y0,P.y+1.8,k);G.z=lerp(G.z0,P.z,e);G.g.rotation.set(.5,atan2(P.x-G.x0,P.z-G.z0),0);sl=2;if(k>=1){SFX.geier();SFX.squawk();P.mode=46;P.pitch=P.roll=0;P.sb=null;G.at=now;G.x0=P.x;G.y0=P.y;G.z0=P.z;shake=.3}}else{G.at=0}}
 else if(P.mode===46)P.mode=0;
 if(!G.at){const[x,y,z,w]=kreis(ck()),k=min(1,dt*(hypot(x-G.x,z-G.z)>160?99:1.4));G.x=lerp(G.x,x,k);G.y=lerp(G.y,y,k);G.z=lerp(G.z,z,k);G.g.rotation.set(0,w,-.25)}
 G.g.position.set(G.x,G.y,G.z);G.f.forEach((m,i)=>m.rotation.z=(i?1:-1)*(.12+.42*sin(now*sl)*(sl>4||sin(now*.7)>.5?1:.15)));
 if(play&&!G.at&&aufAlp()&&P.z>1040&&P.z<1165&&P.mode===0&&P.y>95&&hypot(P.x-FSEE[0],P.z-FSEE[1])>15){if(!P.geT)P.geT=now+28;if(now>P.geT&&nah&&!SPR.l.length&&hypot(P.x-HORST[0],P.z-HORST[1])>14&&!(P.safe>now)&&!aIn(P.x,P.y+3,P.z,1)){P.geT=now+150;G.at=now;G.x0=G.x;G.y0=G.y;G.z0=G.z;SFX.geier();if(!S.s.ageier)toast('Ein Schatten.')}}}

// ───────── Der Riese ─────────
const RISM=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.96}),'riese',{color:`float l_=dot(vColor.rgb,vec3(.3,.6,.1)),n_=fbm(vWP.xy*.16+vWP.z*.11),m_=fbm(vec2(vWP.y*.9,dot(vWP.xz,vec2(.7,.7))*.2));diffuseColor.rgb=mix(vec3(.27,.26,.31),vec3(.60,.57,.58),clamp(l_*.75+.12,0.,1.))*(.55+.5*n_+.35*m_);float mo_=smoothstep(.25,.6,vWN.y+n_*.3-.1)*(1.-smoothstep(150.,166.,vWP.y));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.26,.38,.14),mo_*.8);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.97,1.),smoothstep(.42,.62,vWN.y+n_*.2)*smoothstep(150.,164.,vWP.y));`,
 normal:`normal=normalize(normal+(viewMatrix*vec4(fbm(vWP.xy*.7)-.5,fbm(vWP.yz*.7)-.5,fbm(vWP.zx*.7)-.5,0.)).xyz*1.1);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*.13;`});
const RAUG=[.14,1.09,.39];                                             // Augen des Riesen im Mass eines Pinguins
const RIE=(()=>{const o=makePenguin(2,null,0);o.u.s.removeFromParent();o.traverse(m=>{if(m.isMesh)m.material=RISM});o.scale.setScalar(46);o.position.set(RIES[0],RIES[2]-3,RIES[1]);o.rotation.y=PI;ALW.add(o);return{o,n:0,t:-99,w:-99,by:null,sn:0,x:0,z:RIES[1]-24,y:RIES[2]+44,sc:1}})();
addS({t:1,x:RIES[0],z:RIES[1],r:22,y0:RIES[2]-4,y1:RIES[2]+48});
const RIZ=()=>{const n=S.nest;return[[BRN[0],BRN[1],'Klapswil. Mitten im Brunnen'],[40,262,'Bad Klaps. Ohne Badetuch'],n?[n.x+3,n.z+3,'Heimatinsel. Direkt beim Nest']:[NEST0[0]+3,NEST0[1]+16,'Heimatinsel']]};
function flugLos(i){const z=RIZ()[num(i,0,2)|0];P.mode=47;P.sb=null;P.ka=0;P.rf={x0:P.x,y0:P.y,z0:P.z,x1:z[0],z1:z[1],n:z[2],t:now,d:clamp(hypot(z[0]-P.x,z[1]-P.z)/115,5,10)};P.yaw=PI;shake=1;SFX.slap();SFX.rakete();SFX.squawk();puff(P.x,P.y+1,P.z,60,7,7);inc('aurk');gain(40);if(!S.s.aurk1){S.s.aurk1=1;toast('DER URKLAPS!',1)}}
function flug(dt){const f=P.rf;if(!f){P.mode=0;return}const k=min(1,(now-f.t)/f.d),yb=gl(f.x1,f.z1,60)+10;P.x=lerp(f.x0,f.x1,k);P.z=lerp(f.z0,f.z1,k);P.y=lerp(f.y0,yb,k)+4*k*(1-k)*105;P.yaw=atan2(f.x1-f.x0,f.z1-f.z0);P.pitch+=dt*(6-k*3);P.roll=sin(now*3)*.5;P.sp=20;if(Math.random()<dt*40)puff(P.x,P.y,P.z,1,.6,.6,-.5,1.6);
 if(k>=1){P.mode=4;P.y=yb;P.pitch=1.5;P.roll=0;toAir(1.5);P.vx=P.vz=0;P.vy=-9;P.safe=now+3;P.rf=null;toast('Gelandet: '+f.n+'.',1);if((S.la|0)>9&&S.ak===7)setTimeout(()=>toast('Das hat man bis auf die Alp gehört. Zurück zu Grosi!'),2600)}}
function rieTick(dt){const o=RIE.o,u=now-RIE.w,wach=u<7;if(!ALW.visible)return;if(RIE.n&&now-RIE.t>22&&!wach)RIE.n=0;if(wach&&u>1.7&&!RIE.sl){RIE.sl=1;o.u.slap=.3}
 posePenguin(o,0,0,0,0,dt*.24,now*.32);o.u.tilt.rotation.x=wach?sst(0,1.2,u)*.12*sst(7,5.5,u):.05+.015*sin(now*.8);for(const l of RIL)l.visible=!wach;for(const a of RIA)a.visible=wach;
 if(wach&&u>2.35&&RIE.by===NET.me&&!RIE.fo){RIE.fo=1;if(play&&aufAlp()&&P.mode<5)flugLos(RIE.zi)}
 if(play&&!wach&&P.z>1090&&aufAlp()&&now>RIE.sn){RIE.sn=now+6.5;sfxAt('schnarch',RIE.x,RIE.z,190,1.6);if(P.z>1165)shake=max(shake,.08);for(let i=0;i<4;i++)setTimeout(()=>puff(0,RIES[2]+38,RIES[1]-27,3,3,3,-1.5,2.5),1700+i*160)}}
// Augen: Lider aus Stein, dahinter Glut
const RIL=[],RIA=[];{const q=RIE.o.u;for(const s of[-1,1]){const l=mesh(merge([[sph(16,10),'#3a3a44',M4(s*RAUG[0],RAUG[1],RAUG[2],0,0,0,.085,.075,.06)]]),RISM),a=mesh(merge([[sph(16,10),hdr(5,2.6,.4),M4(s*RAUG[0],RAUG[1],RAUG[2]+.012,0,0,0,.07)],[sph(10,8),'#14101c',M4(s*RAUG[0]*.93,RAUG[1],RAUG[2]+.07,0,0,0,.022,.045,.02)]]),HFM);a.visible=false;q.b.add(l,a);RIL.push(l);RIA.push(a)}}

// ───────── Echo und Alphorn ─────────
const ECHO=[['Jolodulidu!','Jolodulidu!'],['Jolodulidu!','Jolo… was? Lauter!'],['JOLODULIDU!','RUHE! ICH SCHLAFE!']];
function jodeln(){if(now<(P.joT||0))return;P.joT=now+4.6;const n=(P.jn|0)%3;P.jn=n+1;P.yaw=atan2(RIES[0]-P.x,RIES[1]-P.z);act('ajo',n);sag_(P,ECHO[n][0],1.7);setTimeout(()=>{toast('Echo: «'+ECHO[n][1]+'»',1);inc('aecho');gain(8);if(alK('aecho'))toast(alN()+' von 3')},2300)}

// ───────── Grosi und die Geschichte ─────────
const GROS=(()=>{const g=dress(makePenguin(2,'#8a5bc0',0),0);g.u.s.visible=false;g.u.b.add(mesh(merge([[new T.SphereGeometry(.34,20,12,0,TAU,0,PI*.52),p=>sin(p.x*26)*sin(p.y*26+p.z*14)>.45?'#fff':'#b8322f',M4(0,1.06,-.06)],[sph(8,6),'#b8322f',M4(0,.8,.4,0,0,0,.08,.06,.05)],...[-1,1].flatMap(s=>[[new T.TorusGeometry(.105,.014,7,20),'#ffd23d',M4(s*.15,.92,.5)],[LIMB([[s*.05,.78,.42],[s*.13,.64,.47]],[.05,.02],6),'#b8322f']]),[LIMB([[.62,.02,.35],[.6,.6,.3],[.56,.86,.24],[.48,.9,.2]],[.03,.03,.03,.03],7),'#6b4526']]),SHINY));ALG.add(g);const ru=label('!','#ffc22e');ru.scale.set(7,1.4,1);ALG.add(ru);return{g,ru,x:0,y:0,z:0}})();
const FEP=[11,12,18,13,0].map((w,i)=>{const p=dress(makePenguin(i===4?1:2,COLS[i%COLS.length],i%5),w),a=PI+.35+i*.6;p.u.s.visible=false;ALG.add(p);p.visible=false;return{p,x:RING[0]+cos(a)*10.5,z:RING[1]+sin(a)*10.5}});
const groOrt=()=>(S.ak|0)<2||(S.la|0)<10?[-114.5,994]:[-15,948];
const TAL=()=>[112,527],OBEN=()=>[72,917];
const AKA=[
 {t:'Dreissig Jahre Verspätung',k:'zauf',n:1,o:()=>[LOKF.x,LOKF.z],h:'Am Bahnhof von Klapswil schläft der Lokführer. Klaps ihn wach.'},
 {t:'Klapsalp einfach',o:()=>groOrt(),h:'Fahr mit dem Zug auf die Klapsalp. Die Älteste wohnt auf dem Geissenfels. Zu Fuss kommt man da nicht hinauf.'},
 {t:'Im Sägemehl',k:'asieg',n:3,o:()=>RING,a:['Du bist spät. Der Tee ist kalt. Seit neunzehn Jahren.','Ich bin Grosi Klaps. Ich habe den Klaps erfunden. Aus Versehen, beim Fliegenfangen.','So, so. Auf einer Geiss die Wand hoch. Dann bist du vielleicht der Richtige für den Urklaps.','Aber zuerst: Haltung! Unten beim Beizli wird geschwungen. Wirf drei Böse aus dem Sägemehl. Ich komme mit. Ich nehme die Abkürzung.'],h:'Gewinne drei Kämpfe auf dem Schwingplatz.'},
 {t:'Das Pfeifen',k:'amur',n:8,o:()=>[126,972],a:['Nicht schlecht. Der Böse Beat weint jetzt noch. Vor Glück, sagt er.','Kraft hast du. Jetzt kommt das Tempo.','Auf der Wiese im Osten pfeifen die Murmeltiere. Frech pfeifen sie. Klaps acht davon, bevor sie abtauchen.'],h:'Klapse acht Murmeltiere bei ihren Bauten.'},
 {t:'Durchgezogen',k:'aleck',n:3,o:()=>FSEE,a:['Schnell. Sie pfeifen jetzt eine Terz tiefer.','Ein Meister muss auch stillhalten können. Darum: der Fonduesee.','Spring hinein. Dann warte, bis dich die Geissen dreimal abgeleckt haben. Nicht kichern. Ich habe damals gekichert.'],h:'Bade im Fonduesee und lass dich dreimal von Geissen ablecken.'},
 {t:'Freie Fahrt',k:'asch',n:1,o:()=>[RODX(RODA),RODA],a:['Du riechst wunderbar. Rezent, mit einer Note Zunge.','Jetzt der Mut. Oben am Hang steht mein alter Hornschlitten.','Die Bahn ist gerade. Die Kühe darauf auch. Bremsen habe ich nie gefunden.'],h:'Fahre mit dem Hornschlitten bis in den Heuhaufen.'},
 {t:'Das Echo',k:'aecho',n:3,o:()=>ECHOP,a:['Die Kühe reden noch davon. Eine will nochmals.','Du bist fast bereit. Aber er muss dich erst hören.','Wer? Geh auf den Jodelplatz im Westen und jodle. Dreimal. Und hör gut zu, wer da antwortet.'],h:'Jodle dreimal auf dem Jodelplatz.'},
 {t:'Der Urklaps',k:'aurk',n:1,o:()=>[0,1196],a:['«Ich schlafe», hat er gesagt? Ha! Das sagt er seit elftausend Jahren.','Das Klapshorn ist kein Berg, Kind. Das ist Urs. Der Ur-Urs. Der erste Pinguin.','Von ihm haben wir alle den Klaps. Wer ihn dreimal klapst, den klapst er zurück. Das ist der Urklaps.','Geh hinauf. Klaps ihn dreimal. Und iss vorher nichts.'],h:'Klapse den Riesen dreimal. Dann komm zu Grosi zurück.'},
 {t:'Die ganze Kolonie',o:()=>[RING[0],RING[1]],a:['Ich habe dich fliegen sehen! Bis über die Kirchturmspitze! Wir haben keine Kirche, so hoch war das!','Du hast den Urklaps empfangen. Jetzt hast du ihn in der Flosse. Lern im Skilltree den Donnerklaps.','Und schau, wer mit dem Zug gekommen ist. Alle. Nach dreissig Jahren. Kein Mantel, kein Zylinder. Na gut, ein Zylinder.','Hier, mein Sennenkäppli. Und jetzt wird getanzt.'],h:'Die Kolonie ist wieder beisammen. Der Riese klapst dich gerne auch ein zweites Mal irgendwohin.'}];
const alC=()=>AKA[S.ak|0]||AKA[0],alN=()=>{const k=alC();return k.k?min(k.n,max(0,(S.s[k.k]||0)-(S.ab|0))):0},alF=()=>{const k=alC();return!!k.k&&alN()>=k.n},alK=k=>(S.la|0)>9&&alC().k===k&&(S.s[k]||0)-(S.ab|0)<=alC().n;
function alGo(n){S.ak=n;const k=AKA[n];S.ab=k.k?S.s[k.k]||0:0;dirty=true;toast(k.t,1);setTimeout(()=>{if(S.ak===n)toast(k.h)},900)}
const alZiel=()=>{const k=alC(),z=(S.ak|0)&&alF()?groOrt():k.o(),ob=P.z>ALZ;return z[1]>ALZ?ob?z:TAL():ob?OBEN():z};
const alText=()=>{const k=alC();return['Klapsalp, Kapitel '+((S.ak|0)+1)+': '+k.t,alF()&&S.ak?'Geschafft. Jetzt zu Grosi'+(S.ak<2?'.':' beim Beizli.'):k.h+(k.n>1?' '+alN()+' von '+k.n+'.':'')]};
function groRede(){const n=S.ak|0;P.yaw=atan2(GROS.x-P.x,GROS.z-P.z);if((S.la|0)<10||!n){rede('Grosi Klaps',['Wie bist DU hier heraufgekommen? Ohne Zug?','Komm wieder, wenn der Lokführer wach ist. Ordnung muss sein.']);return}
 if(n===1||n<8&&alF()){gain([0,60,120,110,120,120,120,320][n]);hearts(GROS.x,GROS.y+2,GROS.z,8);SFX.herz();rede('Grosi Klaps',AKA[n+1].a,()=>{if(n===1)fade(()=>{alGo(2)});else alGo(n+1);if(n===7){S.pts+=3;inc('aende');toast('Drei Fähigkeitspunkte');confetti(P.x,P.y+3,P.z,90);ziehAn(19);act('asw')}});return}
 if(n<8){const k=alC();rede('Grosi Klaps',[k.h,...(k.n>1?[alN()+' von '+k.n+'. Ich zähle mit.']:[])]);return}
 rede('Grosi Klaps',[pick(['Tanz, Kind! Sitzen kannst du in dreissig Jahren.','Urs hat heute zweimal gezuckt. Er mag dich.','Der Tee ist übrigens wieder warm.','Früher war alles besser. Nein. Heute ist es besser.'])])}
function alTick(){if(!play)return;if((S.la|0)>9&&!(S.ak|0)&&S.s.zauf)alGo(1);
 const[x,z]=groOrt(),G=GROS,nah=ALG.visible&&cam.position.z>850;G.x=x;G.z=z;G.y=gl(x,z,HS(x,z)+1);G.g.visible=nah;const kann=(S.la|0)>9&&((S.ak|0)===1||(S.ak|0)<8&&(S.ak|0)&&alF());G.ru.visible=nah&&kann;if(nah){G.g.position.set(x,G.y,z);const d=hypot(P.x-x,P.z-z);G.g.rotation.y+=adiff(d<12?atan2(P.x-x,P.z-z):S.ak<2?PI:1.2,G.g.rotation.y)*.08;posePenguin(G.g,0,0,0,0,.016,now);G.ru.position.set(x,G.y+2.4+sin(now*4)*.12,z)}
 const fe=(S.ak|0)>7&&nah;for(const[i,f]of FEP.entries()){f.p.visible=fe;if(fe){f.p.position.set(f.x,RING[3]+abs(sin(now*6+i))*.4,f.z);f.p.rotation.y=atan2(RING[0]-f.x,RING[1]-f.z)+sin(now*3+i)*.6;posePenguin(f.p,4,0,0,0,.016,now+i)}}}

// ───────── Klapsen, Taste E, Ereignisse ─────────
const voraus=(x,z,R)=>{const dx=x-P.x,dz=z-P.z,d=hypot(dx,dz);return d<R&&(d<.9||(dx*sin(P.yaw)+dz*cos(P.yaw))/d>.2)};
// Vor allem anderen: Kopfstoss auf der Geiss, Donnerklaps aus der Luft
function alpSlap0(){if(P.mode===44){if(P.slapCd<=0){P.slapCd=1.3;P.dash=.45;GEI[P.gi_].bo=now+.35;SFX.maeh();SFX.swing()}return true}if(P.mode>42)return true;
 if(P.mode===4&&rk('urkl')&&!P.dk&&!S.hd&&P.y-gl(P.x,P.z,P.y)>2.4){P.dk=1;P.vy=min(P.vy,-19);P.launch=false;P.tp=P.tr=0;P.slaps++;if(avatar)avatar.u.slap=.3;SFX.whoosh();return true}return false}
function slapAlp(){if(P.z<LZW)return false;if(!zOk()&&voraus(LOKF.x,LOKF.z,3)){if((S.la|0)<10){SFX.slap();sag_(LOKF,pick(['Zzz… noch dreissig Jahre… zzz','Zzz… Fahrplan… zzz']));return true}act('azl');return true}
 if(!aufAlp())return false;
 if(SW.on){const o=SW.on,dx=o.x-P.x,dz=o.z-P.z,d=hypot(dx,dz)||1;if(d<2.9&&now>SW.t0){const hi=(dx*sin(o.yaw)+dz*cos(o.yaw))/d>.2,pw=(6.8+rk('schw')*.9)*(SW.st>now||hi?1.9:1)/(1+SW.l*.17);SW.ox+=dx/d*pw;SW.oz+=dz/d*pw;SW.tel=0;SFX.slap();shake=max(shake,.15);puff(o.x,o.y+1,o.z,12,3,3);if(Math.random()<.4)sag_(o,pick(['Uff!','He! Hosenlupf!','Das zwickt!']));if(SW.st>now)toast('Konter!')}return true}
 for(const m of MUR_A)if(now-m.hit>4.5&&murK(m,ck())>.35&&voraus(m.x,m.z,2.7)&&abs(P.y-m.y)<2){const l=hypot(m.x-P.x,m.z-P.z)||1;act('amu',m.i,r2((m.x-P.x)/l),r2((m.z-P.z)/l));inc('amur');gain(6);kette('Murmeltier');if(alK('amur'))toast(alN()+' von 8',1);return true}
 for(const o of GEI)if(!o.by&&voraus(o.x,o.z,2.5)&&abs(P.y-o.y)<2){SFX.slap();SFX.maeh();o.bo=now+.35;const l=hypot(P.x-o.x,P.z-o.z)||1;o.yaw=atan2(P.x-o.x,P.z-o.z);setTimeout(()=>{if(P.mode<2&&hypot(P.x-o.x,P.z-o.z)<4)hitMe((P.x-o.x)/l,(P.z-o.z)/l,9,'Geiss')},260);inc('ageiss');return true}
 if(voraus(GROS.x,GROS.z,2.3)&&abs(P.y-GROS.y)<2&&GROS.g.visible){SFX.slap();const l=hypot(P.x-GROS.x,P.z-GROS.z)||1;P.safe=0;hitMe((P.x-GROS.x)/l,(P.z-GROS.z)/l,16,'Grosi');P.vy=9;inc('agros');return true}
 if(hypot(P.x-RIES[0],P.z-RIES[1])<27.5&&P.y<RIES[2]+12&&voraus(RIES[0],RIES[1],28)){if(now-RIE.w>8)act('ari',floor((S.s.aurk|0)%3));return true}
 return false}
function alpCtx(){const m=P.mode;if(m===43||m===45)return{t:'absp',f:()=>{I.jp=1;alpModes(.001,0,0,0);I.jp=0}};if(m===44)return{t:'gabs',f:()=>geiAb()};if(m===46)return{t:'losl',f:()=>{I.jp=1;geierTick(0);I.jp=0}};if(m===47)return null;if(P.z<LZW||m!==0&&m!==1)return undefined;if(SW.on)return null;
 if(zOk()||S.s.vda)for(const q of ZUEG)if(q.h&&abs(P.x-q.x)<21&&abs(P.z-q.z)<6.5&&abs(P.y-q.y)<3)return{t:'zug',k:q.i,f:()=>{P.mode=43;P.zi=q.i;P.zo=clamp((P.x-q.x)*sin(q.yaw),-19,19);P.zf=0;P.vx=P.vz=0;P.pitch=P.roll=0;SFX.tuut();toast(q.s<.5?'Nächster Halt: Klapsalp':'Nächster Halt: Klapswil')}};
 for(const o of GEI)if(!o.by&&!(P.ka>now)&&hypot(o.x-P.x,o.z-P.z)<1.9&&abs(o.y-P.y)<2)return{t:'geiss',k:o.i,f:()=>{P.gi_=o.i;P.mode=44;P.x=o.x;P.z=o.z;P.gh=o.y;P.y=o.y+.86;P.gvy=0;P.gl_=0;P.vx=P.vz=0;P.pitch=P.roll=0;P.rol=P.bd=0;P.stT=now;SFX.maeh();if(!S.s.aritt)toast('Sie klettert überall hinauf. Wirklich überall.');inc('aritt')}};
 if(P.z<ALZ)return undefined;
 if(hypot(P.x-GROS.x,P.z-GROS.z)<2.6&&abs(P.y-GROS.y)<2)return{t:'rede_',k:'g',f:groRede};
 for(const q of MUR_A)if(hypot(q.x-P.x,q.z-P.z)<1.15&&abs(q.y-P.y)<1.4&&murK(q,ck())<.1)return{t:'bau',k:q.i,f:()=>inBau(q)};
 if(hypot(P.x-RING[0],P.z-RING[1])<RING[2])return{t:'schwing',f:swLos};
 if(hypot(P.x-RODX(RODA),P.z-RODA)<5)return{t:'schlit',f:rodLos};
 if(hypot(P.x-ECHOP[0],P.z-ECHOP[1])<3)return now<(P.joT||0)?null:{t:'jod',f:jodeln};
 if(hypot(P.x-30,P.z-944)<2.4)return now<(P.ahT||0)?null:{t:'ahorn',f:()=>{P.ahT=now+7;act('aah')}};
 return undefined}
function alpModes(dt,wx,wz,mv){const m=P.mode;
 if(m===43){const q=ZUEG[P.zi|0],w=sin(q.yaw);P.x=clamp(q.x+w*P.zo,-170,174);P.z=q.z;P.y=q.y+3.45;P.yaw=q.v<0?q.yaw+PI:q.yaw;P.sp=abs(q.v)*9;P.roll=lerp(P.roll,mv?-I.x*.3:0,dt*4);if(!q.h)P.zf=1;if(q.tu!==!!P.dun)dunk(q.tu);if(q.tu){camYaw=P.yaw;if(!P.zk&&q.s>.45&&q.s<.55){P.zk=1;SFX.slap();SFX.squawk();shake=.4;toast(pick(['Im Dunkeln klapst dich jemand.','Etwas hat dich geklapst. Es kichert.','Klaps. Von wem? Das weiss nur der Tunnel.']))}}else P.zk=0;
  if(P.zf&&q.h){P.zf=0;const o=q.s>.5;SFX.pling();toast(o?'Klapsalp. Endstation.':'Klapswil. Alle aussteigen.',1);inc('zug');gain(o?15:8)}
  if(I.jp&&!q.tu){P.mode=0;toAir(0);P.vy=7;P.vz=5;P.vx=w*q.v*9;P.safe=now+1.2}}
 else if(m===44)geiRitt(dt,wx,wz,mv);else if(m===45)rodTick(dt,mv,wx,wz);else if(m===47)flug(dt);else if(m!==46)P.mode=0}
const ev14=onEvent;onEvent=(e,by)=>{const[k,a,b,c]=e,my=by===NET.me;
 if(k==='azl'){if(zOk())return;const n=hypot(P.x-LOKF.x,P.z-LOKF.z)<50;sfxAt('slap',LOKF.x,LOKF.z);puff(LOKF.x,LOKF.y+.6,LOKF.z,20,3,3);lokN=my||n?lokN+1:lokN;if((my||n)&&(S.la|0)>9){if(lokN<3){sag_(LOKF,['','Zzz… Billett… zzz','Hä? Ist schon Montag?'][lokN]);if(my)toast(lokN+' von 3')}else{lokN=0;inc('zauf');gain(50);SFX.tuut();confetti(LOKF.x,LOKF.y+2,LOKF.z,40);if(my)rede('Lokführer',['Wer… was… WELCHES JAHR IST ES?','Dreissig Jahre? Das sind ja fast tausend Fahrplanwechsel!','Alles einsteigen! Klapsalp-Express, Abfahrt sofort! Drinnen ist es staubig, nehmt das Dach.'])}}}
 else if(k==='amu'){const m=MUR_A[num(a,0,MUR_A.length-1)|0];m.hit=now;m.dx=num(b,-1,1);m.dz=num(c,-1,1);sfxAt('slap',m.x,m.z);sfxAt('wiss',m.x,m.z,60,1.2);puff(m.x,m.y+.6,m.z,12,3,3)}
 else if(k==='asw'){SW.jub=now+5;sfxAt('juhu',RING[0],RING[1],90,1.3);if(P.z>ALZ)confetti(RING[0],RING[3]+3,RING[1],50)}
 else if(k==='ajo'){const n=num(a,0,2)|0;sfxAt('jodel',ECHOP[0],ECHOP[1],150,1.2);for(const o of GEI)o.tz=now+5;for(const o of LEU_S)if(o.z>ALZ)o.tz=now+5;setTimeout(()=>{if(P.z<ALZ)return;if(n<2)sfxAt('jodel',0,1190,260,.9);else{sfxAt('grummel',0,1190,320,2);shake=max(shake,.7);for(let i=0;i<8;i++)puff((Math.random()-.5)*60,RIES[2]+30+Math.random()*25,RIES[1]-24,8,5,1,8,2)}},1700)}
 else if(k==='aah'){sfxAt('alphorn',30,944,200,1.5);for(const o of GEI)if(my)o.lk=now+9;if(my){inc('ahorn');gain(6);let n=0;setTimeout(()=>{for(const o of LEU_S)if(o.h<0&&!(o.fl>now)&&n<4&&o.z>ALZ){const x=o.x-25.5,z=o.z-947.500;if(hypot(x,z)<11){n++;const l=hypot(x,z)||1;act('lsk',o.i,2,r2(x/l),r2(z/l));kette('Weggeblasen')}}},1500)}}
 else if(k==='ari'){if(now-RIE.w<8)return;RIE.n++;RIE.t=now;sfxAt('slap',0,1200,120,1.4);sfxAt('grummel',0,1200,260,1.2);if(P.z>1080){shake=max(shake,.3);toast(['','«Mmmh… fünf Minuten noch.»','«Lass das. Ich klapse zurück.»','«NA GUT.»'][min(3,RIE.n)],1)}if(RIE.n>=3){RIE.n=0;RIE.w=now;RIE.sl=RIE.fo=0;RIE.by=by;RIE.zi=num(a,0,2)|0;setTimeout(()=>{sfxAt('bumm',0,1200,300,2);if(P.z>1080)shake=max(shake,.9)},2300)}}
 else if(k==='adk'){const x=num(a,-600,600),z=num(b,-560,1300),R=num(c,2,16),y=gl(x,z,200);sfxAt('bumm',x,z,90,1.4);const yy=my?P.y:y;for(let i=0;i<22;i++){const w=i/22*TAU;puff(x+cos(w)*R*.45,yy+.2,z+sin(w)*R*.45,3,5,2.5)}if(hypot(P.x-x,P.z-z)<30)shake=max(shake,.6);
  if(my){let n=0;const hit=(L,ev)=>{for(const o of L){if(n>=5||o.fl>now||o.k==='c'||abs(o.y-P.y)>3)continue;const dx=o.x-x,dz=o.z-z,l=hypot(dx,dz)||1;if(l<R){n++;act(ev,o.i,o.k==='k'?6:Math.random()<.6?2:5,r2(dx/l),r2(dz/l));kette('Donnerklaps')}}};if(z>LZW)hit(LEU_S,'lsk');else if(strand())hit(BP,'srk');for(const o of NPC){if(n>=5||o.k==='o'||o.st===2||abs(o.y-P.y)>3)continue;const dx=o.x-x,dz=o.z-z,l=hypot(dx,dz)||1;if(l<R){n++;act('slap','#'+o.i,r2(dx/l),r2(dz/l),11)}}inc('adonn')}
  else if(hypot(P.x-x,P.z-z)<R&&P.mode<2&&!friend()&&abs(P.y-y)<4){const l=hypot(P.x-x,P.z-z)||1;hitMe((P.x-x)/l,(P.z-z)/l,8,'Donnerklaps')}}
 else ev14(e,by)};

// ───────── Aussehen, Karte, Takt ─────────
const KAEG=merge([[LOFT([[.02,0.84,0.8,0],[.2,1.24,1.2,0],[.6,1.2,1.16,0],[.95,0.88,0.88,0],[1.22,0.72,0.72,0],[1.36,0.32,0.32,0]],20).rotateX(-PI/2),'#f5bd35'],...Array.from({length:9},(_,i)=>[LIMB([[cos(i*.7)*.5,.5,sin(i*.7)*.5],[cos(i*.7)*.62,.2,sin(i*.7)*.62],[cos(i*.7)*.66,-.02,sin(i*.7)*.66]],[.12,.08,.03],7),'#ffd25a']),[RBX(.3,.24,.28),'#f0d39a',M4(.2,1.4,.1,.3,.4,.2)]]),KAEM=new T.MeshStandardMaterial({vertexColors:true,roughness:.15,transparent:true,opacity:.72});SHARED.add(KAEG);
const alpPack=()=>P.ka>now||P.mode===44||grBits()?[P.ka>now?1:0,P.mode===44?P.gi_|0:-1,grBits()]:null;
function alpPose(o,m,s,ka,pt){const u=o.u,an=(k,on,g,mt,f)=>{if(on&&!u[k]){u[k]=mesh(g,mt);o.add(u[k])}if(u[k]){u[k].visible=!!on;on&&f&&f(u[k])}};an('aks',ka,KAEG,KAEM,e=>e.scale.set(1.04,1.02+.02*sin(now*5),1.04));an('asl',m===45,SLIG,HFM,e=>{e.scale.setScalar(1/s);e.position.set(0,-.43/s,0);e.rotation.x=-(o===avatar?P.pitch:0)});
 if(m===44){const a=pt||0;u.tilt.rotation.x=-a;u.tilt.position.set(0,.62-(1-cos(a))*.86/s,-sin(a)*.86/s);u.tl9=1}else if(u.tl9){u.tl9=0;u.tilt.position.set(0,.62,0)}
 if(m===44||m===45){u.L.rotation.set(-1.1,0,.4);u.R.rotation.set(-1.1,0,-.4);u.A.position.set(.3,.1,.3);u.B.position.set(-.3,.1,.3);u.ab9=1}else if(u.ab9){u.ab9=0;u.A.position.x=.15;u.B.position.x=-.15}if(m===46||m===47){u.L.rotation.set(0,0,1.4+sin(now*22)*.7);u.R.rotation.set(0,0,-1.4-sin(now*20)*.7)}}
const GEI2=GEIER.g.clone();GEI2.visible=false;scene.add(GEI2);
function alpMap(){const k=document.createElement('canvas');k.width=k.height=208;const x=k.getContext('2d'),d=x.createImageData(208,208);for(let j=0;j<208;j++)for(let i=0;i<208;i++){const X=(i/208-.5)*420,Z=1080+(j/208-.5)*420,h=HS(X,Z),sl=hypot(HS(X+2,Z)-HS(X-2,Z),HS(X,Z+2)-HS(X,Z-2))/4,c=h<-1?[18,64,107]:hypot(X-FSEE[0],Z-FSEE[1])<12.5?[245,185,50]:hypot(X-RIES[0],(Z-RIES[1])*1.1)<23?[92,88,104]:hypot(X-RING[0],Z-RING[1])<8?[222,180,120]:Z>902&&awD(X,Z)<2.4?[232,214,186]:abs(Z-ZGZ)<2.5&&X>44&&X<170?[70,70,90]:sl>.95?[142,136,138]:h>121?[240,244,252]:abs(X-RODX(Z))<3&&Z>RODB&&Z<RODA?[214,204,160]:[122,172,84];d.data.set([...c,255],(j*208+i)*4)}x.putImageData(d,0,0);x.fillStyle='#b8322f';for(const h of HAUS)if(h.z>ALZ)x.fillRect(((h.x-h.X)/420+.5)*208,((h.z-h.Z-1080)/420+.5)*208,h.X*2/420*208,h.Z*2/420*208);x.fillStyle='#5b3a28';for(const m of MURB){x.beginPath();x.arc((m[0]/420+.5)*208,((m[1]-1080)/420+.5)*208,1.6,0,TAU);x.fill()}return k}
function alpTick(dt){
 for(const r of remotes.values()){const a=NET.room&&NET.room.peers().find(p=>p.peer===r.id)?.presence?.al;r.al=Array.isArray(a)?[num(a[0],0,1),num(a[1],-1,GEI.length-1)|0,num(a[2],0,511)|0]:null}
 zugTick();if(avatar)alpPose(avatar,play?P.mode:0,scl(),P.ka>now,P.pitch);let gb=null;for(const r of remotes.values())if(r.o){alpPose(r.o,r.mode,SCALE[r.o.u.st],r.al&&r.al[0],r.pitch);if(r.mode===46)gb=r}GEI2.visible=!!gb;if(gb){GEI2.position.set(gb.x,gb.y+2.1,gb.z);GEI2.rotation.y=gb.yaw}
 rieTick(dt);alTick();
 if(play&&P.dun&&P.mode!==43)dunk(false);
 if(play&&P.dk&&P.mode!==4){P.dk=0;if(P.mode<3){P.mode=0;act('adk',r2(P.x),r2(P.z),4.5+rk('urkl')*2)}}
 if(ALG.visible||P.mode===44)geiTick(dt);if(ALG.visible)murTick();if(play)geierTick(dt);
 if(SW.on&&(!play||P.z<ALZ||hypot(P.x-RING[0],P.z-RING[1])>30)){SW.on=null}
 if(!play||!aufAlp())return;
 // Fonduesee: zäh, warm und macht beliebt
 if(hypot(P.x-FSEE[0],P.z-FSEE[1])<12.4&&P.y<FSEE[2]+.05&&P.mode<3){P.x-=P.vx*dt*.55;P.z-=P.vz*dt*.55;if(!(P.ka>now)){SFX.blub();SFX.splash();toast('Du bist jetzt ein Fondue.',1);inc('afond');if(!S.s.aleck)setTimeout(()=>toast('In der Ferne heben Geissen den Kopf.'),1500)}P.ka=now+45;if(now>(P.fbT||0)&&P.sp>.5){P.fbT=now+.8;SFX.blub()}}
 if(P.ka>now&&now>(P.kfT||0)){P.kfT=now+2.6;const o=LEU_S.find(o=>!(o.fl>now)&&hypot(o.x-P.x,o.z-P.z)<8&&abs(o.y-P.y)<2);if(o)sag_(o,pick(['FONDUE!','Hat jemand Brot?','Es läuft weg! Das Fondue läuft weg!','Moitié-moitié. Halb Käse, halb Pinguin.']))}
 // Kuhfladen
 if(P.mode===0&&P.sp>1.5&&now>(P.kuT||0))for(const f of FLAD)if(hypot(f.x-P.x,f.z-P.z)<.8&&abs(f.y-P.y)<.8){P.kuT=now+2.5;const l=P.sp||1;P.mode=1;P.vx=P.vx/l*12;P.vz=P.vz/l*12;SFX.klatsch();SFX.quietsch();toast(pick(['Kuhfladen!','Frischer Kuhfladen!','Das war keine Fondueprobe.']));inc('aflad');break}}
const DISC_A=[()=>S.s.zug,()=>S.s.aritt,()=>S.s.abock>2,()=>S.s.amur,()=>S.s.abau,()=>S.s.asieg,()=>S.s.asch,()=>S.s.afond,()=>S.s.aleck,()=>S.s.ageier,()=>S.s.aecho,()=>S.s.aurk,()=>S.s.aflad,()=>S.s.ahorn,()=>S.s.adonn,()=>S.s.agros];
