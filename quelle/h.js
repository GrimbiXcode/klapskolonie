// ═════════ Anbauten der Geschenkefabrik: Spielzeugturm (3 Etagen), Lagerhalle mit Galerie, Rentierstall ═════════
const LV=4.6,TW={x0:-29,x1:-17,z0:-6,z1:6},WH={x0:18,x1:34,z0:-8,z1:8};
const HF=FAB,DIEL=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.5}),'dielen',{color:`{float x=vWP.z*1.7,f=fract(x),id=floor(x);float gr=fbm(vec2(vWP.x*.9+id*5.,x*6.));diffuseColor.rgb*=(.76+.42*gr)*(.86+.22*h21(vec2(id,floor(vWP.x*.3+id*.41))))*mix(.4,1.,smoothstep(0.,.05,f)*smoothstep(1.,.96,f));}`,emis:LMP});
const hG=[],hW=[],hE=[],hD=[];
const fbox=(x0,x1,z0,z1,y0,y1,w=0,p=-1)=>FB.push({x0:FC[0]+x0,x1:FC[0]+x1,z0:FC[1]+z0,z1:FC[1]+z1,y0:FY+y0,y1:FY+y1,w,p});
const plat=(x0,x1,z0,z1,y,roof)=>{PLAT.push({x0:FC[0]+x0,x1:FC[0]+x1,z0:FC[1]+z0,z1:FC[1]+z1,y:FY+y});if(!roof)hD.push(bx(x1-x0,.25,z1-z0,(x0+x1)/2,y-.125,(z0+z1)/2,'#a8703f'))};
// Wand: doppelschalig, zugleich Hindernis
function wallH(b,x0,x1,z0,z1,y0,y1,out,inn){const al=x1-x0>z1-z0,X=(x0+x1)/2,Z=(z0+z1)/2,h=y1-y0,o=al?sign(Z-(b.z0+b.z1)/2)*.15:0,q=al?0:sign(X-(b.x0+b.x1)/2)*.15;hW.push(bx(al?x1-x0:.3,h,al?.3:z1-z0,X+q,y0+h/2,Z+o,out),bx(al?x1-x0-.6:.3,h,al?.3:z1-z0,X-q,y0+h/2,Z-o,inn));fbox(x0,x1,z0,z1,y0,y1,1)}
// Rampe mit sichtbaren Stufen; ax 'x' oder 'z', von a nach b steigend
function ramp(ax,a,b,s0,s1,y0,y1){const lo=min(a,b),hi=max(a,b),r=ax==='x'?{x0:lo,x1:hi,z0:s0,z1:s1}:{x0:s0,x1:s1,z0:lo,z1:hi};RAMP.push({x0:FC[0]+r.x0,x1:FC[0]+r.x1,z0:FC[1]+r.z0,z1:FC[1]+r.z1,ax,a:FC[ax==='x'?0:1]+a,b:FC[ax==='x'?0:1]+b,y0:FY+y0,y1:FY+y1});
  const n=16,st=(b-a)/n;for(let i=0;i<n;i++){const c=a+st*(i+.5),y=lerp(y0,y1,(i+.62)/n),w=abs(st)+.02,q=(s0+s1)/2,d=s1-s0-.04;hD.push(ax==='x'?bx(w,.2,d,c,y-.1,q,i%2?'#c98a4e':'#b97a42'):bx(d,.2,w,q,y-.1,c,i%2?'#c98a4e':'#b97a42'))}
  const ln=hypot(b-a,y1-y0),an=atan2(y1-y0,abs(b-a));for(const s of[s0+.08,s1-.08])hG.push(ax==='x'?bx(ln,.34,.12,(a+b)/2,(y0+y1)/2-.12,s,'#8c2230',0,0,sign(b-a)*an):bx(.12,.34,ln,s,(y0+y1)/2-.12,(a+b)/2,'#8c2230',-sign(b-a)*an))}
function rail(x0,z0,x1,z1,y){const n=max(1,round(hypot(x1-x0,z1-z0)/.9)),al=abs(x1-x0)>abs(z1-z0);for(let i=0;i<=n;i++)hG.push([new T.CylinderGeometry(.055,.055,1,12,44),candy(lerp(x0,x1,i/n),lerp(z0,z1,i/n)),FM(lerp(x0,x1,i/n),y+.5,lerp(z0,z1,i/n))]);hG.push(bx(al?abs(x1-x0):.13,.1,al?.13:abs(z1-z0),(x0+x1)/2,y+1.02,(z0+z1)/2,'#8c2230'));fbox(min(x0,x1)-.06,max(x0,x1)+.06,min(z0,z1)-.06,max(z0,z1)+.06,y-.1,y+.82)}
function winH(x,y,z,al,o){const d=o*.33,g=hG;hE.push(al?bx(1.3,1.5,.7,x,y,z,WARM):bx(.7,1.5,1.3,x,y,z,WARM));for(const s of[-1,1]){const X=al?x:x+s*.37,Z=al?z+s*.37:z;for(const f of[-.82,.82])g.push(al?bx(1.55,.13,.1,X,y+f,Z,'#fff6ea'):bx(.1,.13,1.55,X,y+f,Z,'#fff6ea'));for(const f of[-.7,0,.7])g.push(al?bx(f?.12:.06,1.6,.09,X+f,y,Z,'#fff6ea'):bx(.09,1.6,f?.12:.06,X,y,Z+f,'#fff6ea'))}g.push(al?bx(1.7,.14,.4,x,y-.95,z+o*.45,'#f3f5ff'):bx(.4,.14,1.7,x+o*.45,y-.95,z,'#f3f5ff'))}
const lampH=(x,y,z)=>{hG.push([new T.CylinderGeometry(.025,.025,.4,5),'#222',FM(x,y+.45,z)],[new T.ConeGeometry(.42,.3,18,1,true),'#c4283c',FM(x,y+.15,z)]);hE.push([SPH,hdr(6,3.4,1.4),FM(x,y,z,0,0,0,.14)])};
const bulbsH=(x0,z0,x1,z1,y)=>{const n=round(hypot(x1-x0,z1-z0)/.6);for(let i=0;i<=n;i++)hE.push([SPH,BULB[i%5],FM(lerp(x0,x1,i/n),y+(i%2)*.07,lerp(z0,z1,i/n),0,0,0,.08)])};
{ // ── Spielzeugturm ──
  const b=TW,O='#1d6b49',I='#ecd2a4',top=LV*3;
  wallH(b,-29,-17,-6,-5.4,0,top,O,I);
  wallH(b,-29,-24.5,5.4,6,0,LV,O,I);wallH(b,-21.5,-17,5.4,6,0,LV,O,I);wallH(b,-24.5,-21.5,5.4,6,3.1,LV,O,I);wallH(b,-29,-17,5.4,6,LV,top,O,I);
  wallH(b,-17.6,-17,-5.4,-1.5,0,LV,O,I);wallH(b,-17.6,-17,1.5,5.4,0,LV,O,I);wallH(b,-17.6,-17,-1.5,1.5,3.1,LV,O,I);wallH(b,-17.6,-17,-5.4,5.4,LV,top,O,I);
  wallH(b,-29,-28.4,-5.4,5.4,0,LV*2,O,I);wallH(b,-29,-28.4,-5.4,-2.2,LV*2,top,O,I);wallH(b,-29,-28.4,.5,5.4,LV*2,top,O,I);wallH(b,-29,-28.4,-2.2,.5,LV*2+2.6,top,O,I);
  hD.push(bx(11,.04,11,-23,.02,0,'#b5794a'));
  plat(-28.4,-17.6,-3.4,5.4,LV);plat(-28.4,-26.5,-5.4,-3.4,LV);plat(-20,-17.6,-5.4,-3.4,LV);
  plat(-28.4,-17.6,-5.4,3.4,LV*2);plat(-28.4,-26,3.4,5.4,LV*2);plat(-19.5,-17.6,3.4,5.4,LV*2);plat(-29,-17,-6,6,top,1);hD.push(bx(11,.2,11,-23,top-.1,0,'#7a4630'));
  ramp('x',-26.5,-20,-5.4,-3.4,0,LV);ramp('x',-19.5,-26,3.4,5.4,LV,LV*2);
  fbox(-25.7,-20,-3.45,-3.3,-.5,LV-.6);fbox(-20.05,-19.9,-5.4,-3.4,-.5,LV-1.1);rail(-26.5,-3.4,-20,-3.4,LV);
  fbox(-26,-20.3,3.3,3.45,LV+.05,LV*2-.6);fbox(-26.1,-25.95,3.4,5.4,LV+.05,LV*2-1.1);rail(-26,3.4,-19.5,3.4,LV*2);
  // Füllwand unter den Treppen
  for(let i=0;i<13;i++){const x=-26.25+i*.5,h=(x+26.5)/6.5*LV-.42;if(h>.1)hW.push(bx(.5,h,.08,x,h/2,-3.42,'#8c2230'));const X=-19.75-i*.5,k=(-19.5-X)/6.5*LV-.42;if(k>.1)hW.push(bx(.5,k,.08,X,LV+k/2,3.42,'#8c2230'))}
  // Dach: Pyramide mit Schnee, Uhr und Stern
  const rf=new T.ConeGeometry(9.5,6.6,4,14),p=rf.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);p.setY(i,y+wob(p.getX(i)*6,p.getZ(i)*6+y)*.14)}rf.rotateY(PI/4);rf.computeVertexNormals();hG.push([rf,'#f3f5ff',FM(-23,top+3.5,0)],bx(13.4,.35,13.4,-23,top+.15,0,'#6b3a2a'));
  hG.push([new T.CylinderGeometry(.07,.1,1.6,8),'#ffd23d',FM(-23,top+7.1,0)]);{const s=new T.Shape();for(let k=0;k<10;k++){const a=k/10*TAU+PI/2,R=k%2?.42:1;s[k?'lineTo':'moveTo'](cos(a)*R,sin(a)*R)}hE.push([new T.ExtrudeGeometry(s,{depth:.2,bevelEnabled:false}),hdr(5,3.4,.8),FM(-23,top+8.6,-.1)])}
  hE.push([new T.CylinderGeometry(1.25,1.25,.1,40),hdr(1.9,1.6,1.1),FM(-23,LV*2+2.6,6.08,PI/2)]);hG.push([new T.TorusGeometry(1.3,.13,10,44),'#ffd23d',FM(-23,LV*2+2.6,6.12)],bx(.1,.85,.06,-23,LV*2+2.95,6.2,'#1a1420'),bx(.1,.62,.06,-22.75,LV*2+2.55,6.2,'#1a1420',0,0,-1.9));for(let i=0;i<12;i++)hG.push(bx(.07,.2,.05,-23+sin(i*PI/6)*1.05,LV*2+2.6+cos(i*PI/6)*1.05,6.16,'#8c2230',0,0,-i*PI/6));
  for(const y of[LV,LV*2,top]){for(const s of[-1,1]){hG.push(bx(12.5,.28,.3,-23,y,s*6.15,'#fff6ea'),bx(.3,.28,12.5,-23+s*6.15,y,0,'#fff6ea'))}bulbsH(-29.2,6.35,-16.8,6.35,y-.3);bulbsH(-16.65,-6,-16.65,6,y-.3);bulbsH(-29.35,-6,-29.35,6,y-.3)}
  for(let i=0;i<44;i++){const k=i/44*4,s=floor(k),f=(k%1)*13.2-6.6,h=.25+(i*37%10)/14;const[x,z]=[[f,6.7],[6.7,f],[f,-6.7],[-6.7,f]][s];hG.push([new T.ConeGeometry(.055,h,6),'#bfeaff',FM(-23+x,top-h/2,z,PI)])}
  for(const y of[2.1,LV+2.2])winH(-23,y,-5.7,1,-1);for(const x of[-27,-19.3]){winH(x,1.9,5.7,1,1);winH(x,LV+2.2,5.7,1,1);winH(x,LV*2+2.2,-5.7,1,-1)}for(const z of[-3.6,3.4]){winH(-17.3,1.9,z,0,1);winH(-28.7,1.9,z,0,-1);winH(-28.7,LV+2.2,z,0,-1)}for(const z of[-3.6,0,3.6]){winH(-17.3,LV+2.2,z,0,1);winH(-17.3,LV*2+2.2,z,0,1)}
  for(const s of[-1,1]){hG.push([new T.CylinderGeometry(.17,.17,3.1,20,70),candy(-23+s*1.65,6.25),FM(-23+s*1.65,1.55,6.25)])}hG.push(bx(3.8,.3,.4,-23,3.2,6.25,'#c4283c'));for(const s of[-1.65,1.65])hG.push([new T.CylinderGeometry(.15,.15,3.1,20,70),candy(-16.75,s),FM(-16.75,1.55,s)]);hG.push(bx(.4,.3,3.7,-16.75,3.2,0,'#c4283c'));
  for(let k=0;k<3;k++)for(const x of[-25.8,-20.2])lampH(x,k*LV+3.75,0);
  // Einrichtung: Papierrollen, Riesenbausteine, Schreibtisch mit Wunschliste, Globus, Fernrohr
  for(let i=0;i<6;i++){const c=TOYC[i%6];hG.push([new T.CylinderGeometry(.24,.24,1.9+(i%3)*.25,18),c,FM(-18.1-(i%2)*.5,.95+(i%3)*.12,-3-(i>>1)*.55,0,0,.05)],[new T.CylinderGeometry(.09,.09,2.5,10),'#e8c79a',FM(-18.1-(i%2)*.5,1.1,-3-(i>>1)*.55)])}fbox(-18.9,-17.6,-4.6,-2.6,0,2.2);
  for(const[x,y,z,s,c]of[[-27.4,0,-4.4,1.1,0],[-27.5,1.1,-4.5,.8,1]])hG.push(bx(s,s,s,x,LV+y+s/2,z,TOYC[c],0,.3*c),bx(s*.55,s*.55,s*1.02,x,LV+y+s/2,z,'#fff6ea',0,.3*c));fbox(-28.2,-26.8,-5.2,-3.7,LV,LV+2);
  const y=LV*2;hG.push(bx(2.6,.14,1.3,-22.6,y+1,-3.2,'#7a3b26'),bx(.5,1,1.1,-23.5,y+.5,-3.2,'#8c4a30'),bx(.5,1,1.1,-21.7,y+.5,-3.2,'#8c4a30'),bx(.7,.04,.9,-22.6,y+1.09,-3.1,'#fdf6df'),bx(.7,.02,2.1,-22.6,y+.5,-2.5,'#fdf6df',1.35),[SPH,'#3f8fd0',FM(-21.7,y+1.5,-3.2,0,0,0,.32)],[new T.TorusGeometry(.38,.03,8,28),'#ffd23d',FM(-21.7,y+1.5,-3.2,0,.6,.4)],[new T.CylinderGeometry(.05,.2,.25,12),'#ffd23d',FM(-21.7,y+1.16,-3.2)]);for(let i=0;i<9;i++)hG.push(bx(.45,.012,.03,-22.6,y+1.115,-3.45+i*.08,'#1a2140'));fbox(-24,-21.2,-3.95,-2.3,y,y+1.9);
  hG.push([new T.CylinderGeometry(.13,.2,1.9,18),'#ffd23d',FM(-18.4,y+1.6,-1.8,.2,0,-1.05)],[new T.CylinderGeometry(.03,.03,1.4,6),'#5b3226',FM(-18.7,y+.65,-1.8,.2)],[new T.CylinderGeometry(.03,.03,1.4,6),'#5b3226',FM(-18.7,y+.65,-1.8,-.2,0,.15)],[new T.CylinderGeometry(2.1,2.1,.03,44),'#8c2230',FM(-23.6,y+.02,.2)],[new T.TorusGeometry(2,.09,6,50),'#ffd23d',FM(-23.6,y+.02,.2,PI/2,0,0,1,1,.2)]);
}
{ // ── Lagerhalle mit Galerie ──
  const b=WH,O='#2f5492',I='#e6d3b1',top=LV*2;
  wallH(b,18,34,-8,-7.4,0,top,O,I);wallH(b,18,24,7.4,8,0,top,O,I);wallH(b,28,34,7.4,8,0,top,O,I);wallH(b,24,28,7.4,8,3.7,top,O,I);
  wallH(b,18,18.6,-7.4,-5.6,0,top,O,I);wallH(b,18,18.6,-2.5,7.4,0,top,O,I);wallH(b,18,18.6,-5.6,-2.5,3.2,top,O,I);
  wallH(b,33.4,34,-7.4,7.4,0,LV,O,I);wallH(b,33.4,34,-7.4,2.8,LV,top,O,I);wallH(b,33.4,34,5.4,7.4,LV,top,O,I);wallH(b,33.4,34,2.8,5.4,LV+2.6,top,O,I);
  // Verbindungsgang zur Haupthalle
  for(const z of[-5.9,-2.2]){hW.push(bx(4.9,3.3,.24,15.6,1.65,z,'#8c2230'));fbox(13.2,18.1,z-.15,z+.15,0,3.5,1);winH(15.6,1.8,z,1,z<-4?-1:1)}hG.push(bx(4.9,.2,4.1,15.6,3.4,-4.05,'#6b3a2a'),bx(5,.4,4.4,15.6,3.68,-4.05,'#f3f5ff'));PLAT.push({x0:FC[0]+13.2,x1:FC[0]+18,z0:FC[1]-6,z1:FC[1]-2,y:FY+3.85});hD.push(bx(5.4,.04,3.5,15.7,.02,-4.05,'#b5794a'));
  hD.push(bx(15,.04,15,26,.02,0,'#8f98ad'));plat(18.6,33.4,-7.4,-2.2,LV);plat(29.4,33.4,-2.2,7.4,LV);plat(18,34,-8,8,top,1);hD.push(bx(15,.2,15,26,top-.1,0,'#7a4630'));
  ramp('z',5.8,-2.2,18.6,20.8,0,LV);fbox(20.75,20.9,-2.2,5,-.5,LV+1.2);fbox(18.6,20.8,-2.25,-2.1,-.5,LV-1.1);for(let i=0;i<15;i++){const z=5.5-i*.53,h=(5.8-z)/8*LV-.42;if(h>.1)hW.push(bx(.08,h,.54,20.82,h/2,z,'#8c2230'))}for(let i=0;i<9;i++){const z=4.9-i*.88,y=(5.8-z)/8*LV;hG.push([new T.CylinderGeometry(.055,.055,1,12,44),candy(20.82,z),FM(20.82,y+.5,z)])}
  rail(20.9,-2.2,29.4,-2.2,LV);rail(29.4,-2.2,29.4,7.3,LV);
  for(const[x,z]of[[24,-2.4],[29.2,-2.4],[29.2,3]])hG.push([new T.CylinderGeometry(.16,.16,LV-.2,20,90),candy(x,z),FM(x,LV/2-.1,z)]),fbox(x-.16,x+.16,z-.16,z+.16,0,LV);
  // Tonnendach
  const rf=new T.CylinderGeometry(8.7,8.7,16.9,40,16,false,0,PI);rf.rotateX(PI/2);rf.rotateY(PI/2);{const p=rf.attributes.position;let my=0;for(let i=0;i<p.count;i++)my=max(my,abs(p.getY(i)));for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)*.42+wob(p.getX(i)*4,p.getZ(i)*5)*.1)}rf.computeVertexNormals();
  {const p=rf.attributes.position;let s=0;for(let i=0;i<p.count;i++)s+=p.getY(i);if(s<0){rf.rotateX(PI)}}hG.push([rf,'#f3f5ff',FM(26,top+.15,0)],bx(16.8,.3,17.2,26,top+.1,0,'#6b3a2a'));
  for(const y of[LV,top]){for(const s of[-1,1])hG.push(bx(16.5,.26,.3,26,y,s*8.15,'#fff6ea'),bx(.3,.26,16.5,26+s*8.15,y,0,'#fff6ea'));bulbsH(17.8,8.4,34.2,8.4,y-.3);bulbsH(34.4,-8,34.4,8,y-.3)}
  for(const x of[20.8,31.2]){winH(x,2,7.7,1,1);winH(x,LV+2.2,7.7,1,1)}winH(26,LV+2.2,7.7,1,1);for(const x of[21,26,31]){winH(x,2,-7.7,1,-1);winH(x,LV+2.2,-7.7,1,-1)}for(const z of[-4.5,0])winH(33.7,LV+2.2,z,0,1);for(const z of[-4.5,0,4.5])winH(33.7,2,z,0,1);
  for(const s of[-1,1])hG.push([new T.CylinderGeometry(.22,.22,3.7,22,80),candy(26+s*2.2,8.35),FM(26+s*2.2,1.85,8.35)]);hG.push(bx(4.9,.4,.5,26,3.85,8.35,'#c4283c'));
  for(const[x,y,z]of[[22,3.75,-4.8],[30,3.75,-4.8],[31.4,3.75,3],[31.4,LV+3.6,3],[23,LV+3.6,0],[27.5,LV+3.6,3.5],[26,LV+3.6,-5]])lampH(x,y,z);
  // Gabelstapler, Säcke
  {const m=FM(23,0,5.6,0,.5),q=(G,c,...a)=>hG.push([G,c,m.clone().multiply(M4(...a))]);q(RBX(1.5,.7,1),'#ffb52e',0,.6,0);q(RBX(.5,.9,.9),'#1a1d2e',-.5,1.1,0);for(const s of[-1,1]){q(RBX(.08,2.2,.1),'#30364d',.85,1.2,s*.35);q(RBX(1,.06,.14),'#8b93ad',1.35,.2,s*.3);for(const x of[-.5,.5])q(new T.CylinderGeometry(.27,.27,.2,18),'#1a1d2e',x,.27,s*.5,PI/2)}for(const[x,z]of[[-.65,-.42],[-.65,.42],[.4,-.42],[.4,.42]])q(RBX(.06,1.2,.06),'#30364d',x,1.5,z);q(RBX(1.2,.08,1),'#ffb52e',-.12,2.1,0)}fbox(22,24.1,4.9,6.4,0,2.2);
  for(const[x,z,s]of[[32.6,6.6,1],[31.6,6.7,.8],[32.7,-6.7,.9]])hG.push([sph(20,16),'#8a5a35',FM(x,LV+.55*s,z,0,0,0,.62*s,.7*s,.6*s)],[new T.CylinderGeometry(.16*s,.28*s,.35*s,14),'#8a5a35',FM(x,LV+1.25*s,z)],[new T.TorusGeometry(.18*s,.04,6,18),'#ffd23d',FM(x,LV+1.12*s,z,PI/2)]);
}
{ // ── Rentierstall ──
  const O='#7a4630',I='#a8703f',b={x0:19,x1:28,z0:11.4,z1:16.4};wallH(b,19,28,11.6,12,0,2.7,O,I);wallH(b,19,19.4,12,16.2,0,2.7,O,I);wallH(b,27.6,28,12,16.2,0,2.7,O,I);
  hG.push(bx(9.8,.2,6,23.5,2.95,14,'#5b3226',-.12*-1),bx(10,.4,6.2,23.5,3.22,14,'#f3f5ff',.12));for(const x of[19.2,22,25,27.8])hG.push([new T.CylinderGeometry(.1,.1,2.7,10),O,FM(x,1.35,16.5)]);bulbsH(18.7,17.05,28.3,17.05,2.72);
  hD.push(bx(8.4,.05,4.4,23.5,.03,14.1,'#d9b25c'));for(let i=0;i<60;i++)hG.push([new T.CylinderGeometry(.012,.012,.5,3),'#e8c766',FM(19.6+(i*.618%1)*7.8,.07,12.2+(i*.377%1)*3.8,PI/2,0,i)]);lampH(23.5,2.1,14.6);
}
// Bäume, Laternen und Schilder zwischen den Häusern
{const pin=(x,z,s)=>{hG.push([new T.CylinderGeometry(.13*s,.18*s,.8*s,8),'#5b3226',FM(x,.3*s-.1,z)]);for(let i=0;i<5;i++){const c=new T.ConeGeometry((1.25-i*.21)*s,1.05*s,18,4);const y0=(.95+i*.58)*s;hG.push([c,q=>mixc('#1d6b49','#f3f5ff',sst(.12,.42,(q.y-FY-y0)/s+.25*sin(q.x*9)*sin(q.z*8))),FM(x,y0,z,0,i,0)])}for(let i=0;i<14;i++){const k=i/14,a=i*2.4;hE.push([SPH,BULB[i%5],FM(x+cos(a)*(1.12-k*.95)*s,(.72+k*2.7)*s,z+sin(a)*(1.12-k*.95)*s,0,0,0,.065)])}};
 for(const[x,z,s]of[[-28.5,11,1.2],[-31.5,-6,1.4],[-22,-11,1.5],[-15,-9,1.1],[17,-11,1.3],[25,-12,1.5],[35.5,-7,1.2],[16,5.5,1.2],[15.5,11.5,1],[-14.8,8,1.1]])pin(x,z,s);
 for(const[x,z]of[[-20.8,8.8],[-25.2,8.8],[22.6,9.7],[29.6,9.7],[-12,11.5],[14,14]]){hG.push([new T.CylinderGeometry(.06,.09,2.2,8),'#1a2140',FM(x,1.1,z)],[new T.ConeGeometry(.3,.25,8),'#f3f5ff',FM(x,2.72,z)]);hE.push([new T.CylinderGeometry(.17,.13,.36,8),hdr(4.5,2.5,.9),FM(x,2.4,z)])}}
factoryG.add(mesh(merge(hG),FAB),mesh(merge(hW),PLANK),mesh(merge(hD),DIEL),mesh(merge(hE),GLOW,false));

// ── Verwüstbares in den Anbauten ──
const addP=(k,x,z,lv,ry=0)=>{const w=k==='s'?.85:k==='g'?.9:k==='r'?1.9:k==='m'?1.65:2.1,d=k==='s'?.85:k==='g'?.9:k==='r'?.45:k==='m'?1.35:.65,[a,b]=ry?[d,w]:[w,d],y=lv*LV,p={k,x:FC[0]+x,z:FC[1]+z,fy:FY+y,br:0,a:0,ry};PROP.push(p);fbox(x-a,x+a,z-b,z+b,y,y+2,0,PROP.length-1);buildProp(p,PROP.length-1);if(ry)p.o.rotation.y=PI/2};
[['s',-27.4,4.3,0],['s',-18.6,4.3,0],['r',-27.8,-1,0,1],['b',-23.5,-.6,1],['g',-18.9,0,1],['r',-27.8,.9,1,1],['s',-18.6,-4.4,2],['s',-27.3,-4.2,2],['s',-18.7,2,2],
 ['r',25.5,.2,0],['r',25.5,2.8,0],['s',24.4,-4.1,0],['m',31.2,-4.8,0],['s',31.9,1.2,0],['s',31.9,5.6,0],['s',31.6,-5,1],['s',22.6,-6.2,1],['r',26.7,-6.8,1]].forEach(a=>addP(...a));

// ── Geschenkerutschen aus den oberen Stockwerken ──
for(const pts of[[[-28,9.5,-.9],[-31,9.2,-.9],[-33.6,8.3,1.5],[-33.2,7,5.5],[-29.8,5.7,9.4],[-26,4.6,12],[-21,3,14],[-16,1.4,15.8],[-11.5,.4,17]],[[32.9,4.95,4.1],[36,4.6,4.4],[38.2,3.7,7.4],[37.6,2.5,11],[35.6,1.3,14],[33,.4,17]]]){const s=buildSlide(null,pts.map(([x,y,z])=>new V3(FC[0]+x,FY+y,FC[1]+z)));fixedS.push(s);scene.add(s.o)}

// ── Rentiere ──
const DEERG=(()=>{const F='#9a6a42',L='#e6cfae',D2='#4a2d1e';return{b:merge([[sph(24,18),p=>mixc(L,F,(p.y-.95)*5),M4(0,1.15,0,0,0,0,.36,.4,.75)],[sph(18,14),L,M4(0,1.35,.72,.5,0,0,.24,.42,.24)],[SPH,L,M4(0,1.3,-.78,0,0,0,.12)],...[-1,1].flatMap(a=>[-1,1].flatMap(b=>[[cyl(.075,.055,.9,10),F,M4(a*.2,.5,b*.45)],[cyl(.07,.08,.12,10),D2,M4(a*.2,.07,b*.45)]])),[new T.TorusGeometry(.27,.05,8,24),'#d81f38',M4(0,1.45,.62,1)],[SPH,'#ffd23d',M4(0,1.2,.98,0,0,0,.075)]]),
 h:merge([[sph(20,16),F,M4(0,0,.1,0,0,0,.2,.2,.32)],[SPH,L,M4(0,-.06,.34,0,0,0,.14,.12,.14)],...[-1,1].flatMap(s=>[[SPH,'#05060d',M4(s*.15,.07,.2,0,0,0,.045,.055,.04)],[SPH,new T.Color(3,3,3),M4(s*.17,.09,.235,0,0,0,.013)],[SPH,F,M4(s*.25,.12,-.06,0,s*.5,s*.5,.14,.05,.08)],[cyl(.025,.035,.6,7),D2,M4(s*.17,.42,-.05,-.15,0,-s*.4)],[cyl(.02,.025,.34,6),D2,M4(s*.33,.62,.02,.5,0,-s*.95)],[cyl(.02,.025,.3,6),D2,M4(s*.2,.6,.1,.95,0,-s*.2)],[cyl(.018,.022,.26,6),D2,M4(s*.35,.76,-.12,-.3,0,s*.1)]])]),n:new T.SphereGeometry(.075,14,10)}})();
const deer=[21,23.6,26.2].map((x,i)=>{const o=new T.Group();o.add(mesh(DEERG.b));const h=new T.Group();h.position.set(0,1.75,.85);h.add(mesh(DEERG.h));const n=new T.Mesh(DEERG.n,i===1?new T.MeshBasicMaterial({color:hdr(2.6,.05,.04)}):new T.MeshStandardMaterial({color:'#1a1420',roughness:.2}));n.position.set(0,-.03,.48);h.add(n);o.add(h);o.position.set(FC[0]+x,FY,FC[1]+13.9);scene.add(o);fbox(x-.45,x+.45,13,14.8,0,2);return{o,h,k:-9,x:FC[0]+x,z:FC[1]+14}});
function slapDeer(){const i=deer.findIndex(d=>hypot(d.x-P.x,(d.z-P.z)*.7)<1.55);if(i<0||P.y>FY+1)return false;act('ren',i);const d=deer[i],dx=P.x-d.x,dz=P.z-d.z+.6,l=hypot(dx,dz)||1;P.kick=now+.38;P.kdi=[dx/l,max(.5,dz/l)];inc('ren');gain(6);return true}

// ── Zusätzliche Helferlein ──
[['Mandel',-23,3,0,[[-25,-2,0],[-19.5,-1.8,0],[-23,4.3,0],[-21,-1.8,1],[-25.8,1.9,1],[-21.500,2,1],[-23,8.4,0]]],
 ['Krümel',-22,1,2,[[-21.4,1.2,2],[-25.5,-1.2,2],[-20,-4.4,2],[-25.3,1.9,1],[-21.8,1.6,1]]],
 ['Socke',26,-1.3,0,[[22.3,1.5,0],[28,-1.4,0],[28.3,5,0],[22.6,-6,0],[31.4,1.3,1],[24.6,-4.2,1],[16,-4,0],[26,10,0]]]].forEach(([n,x,z,l,pt])=>HELP.push(mkHelper(n,NPC.length,x,z,l*LV,pt.map(([a,b,c])=>[FC[0]+a,FC[1]+b,FY+c*LV]))));
HELP[2].pat.push([FC[0]+16,FC[1]-4,FY],[FC[0]+22.4,FC[1]-6,FY]);

const ev3=onEvent;
onEvent=(e,by)=>{if(e[0]==='ren'){const d=deer[num(e[1],0,2)|0];d.k=now;sfxAt('oerk',d.x,d.z)}else ev3(e,by)};
function annexTick(dt){
  if(P.kick&&now>P.kick){P.kick=0;P.safe=0;hitMe(P.kdi[0],P.kdi[1],16,'Rentier')}
  if(near2({x:FC[0],z:FC[1]})<9000)deer.forEach((d,i)=>{const t=now-d.k,k=t<.7?sin(t/.7*PI):0;d.o.rotation.x=k*.5;d.o.position.y=FY+k*.35;d.h.rotation.set(sin(now*.8+i*2)*.12+(t<.7?-k*.4:0),sin(now*.5+i*1.7)*.35,0);blob(d.x,FY,d.z,.75)});
}
