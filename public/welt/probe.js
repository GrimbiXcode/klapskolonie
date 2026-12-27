import{COLS,M4,P,PI,RBX,SHINY,SPH,T,act,addS,cos,cyl,hypot,lerp,max,merge,mesh,r2,setBebe,sin}from'/spiel.js?v=4efa76665e';
// Probeinsel: der kleinste Weltteil. Vorlage und Prüfstand fürs Laden und Abräumen, im Spiel nicht erreichbar
const PIX=5200,PIR=190;
const piHoch=(x,z)=>{const r=hypot(x-PIX,z);return r<150?6+sin(x*.05)*cos(z*.05):r<PIR?lerp(6+sin(x*.05)*cos(z*.05),-1,(r-150)/40):max(-20,-1-(r-PIR)*.2)};
let piT=null,piN=0;
function*piBau(g,X){
  const pg=new T.PlaneGeometry(480,480,160,160).rotateX(-PI/2),q=pg.attributes.position,c=new Float32Array(q.count*3);
  for(let i=0;i<q.count;i++){const h=piHoch(q.getX(i)+X,q.getZ(i));q.setY(i,h);c.set(h>1?[.35,.6,.3]:[.85,.75,.5],i*3);if(i%4000===3999)yield i/q.count*.3}
  pg.setAttribute('color',new T.BufferAttribute(c,3));yield .3;pg.computeVertexNormals();yield .35;
  const t=new T.Mesh(pg,new T.MeshStandardMaterial({vertexColors:true,roughness:.9}));t.receiveShadow=true;t.position.x=X;g.add(t);
  for(let i=0;i<120;i++){const l=[];for(let k=0;k<60;k++)l.push([RBX(1+k%3,1,1),k%2?'#c98444':'#f4efe4',M4((k%5)*2-4,k*.15,(k%7)*1.3-4)]);const m=mesh(merge(l),SHINY),x=X-100+(i%12)*18,z=-90+(i/12|0)*18;m.position.set(x,piHoch(x,z),z);g.add(m);addS({t:0,x,z,hx:5,hz:5,c:1,s:0,y0:piHoch(x,z)-1,y1:piHoch(x,z)+9});yield .35+i/120*.4}
  for(let k=0;k<12;k++){const im=new T.InstancedMesh(merge([[cyl(.3,.4,3,8),'#6a4a30',M4(0,1.5,0)]]),SHINY,300),m=new T.Matrix4();im.frustumCulled=false;for(let i=0;i<300;i++){const x=X-140+i*37%280,z=-140+(i*61+k*9)%280;im.setMatrixAt(i,m.makeTranslation(x,piHoch(x,z),z))}g.add(im);yield .75+k/12*.1}
  for(let k=0;k<3;k++){const cv=document.createElement('canvas');cv.width=cv.height=1024;const x=cv.getContext('2d');x.fillStyle=COLS[k];x.fillRect(0,0,1024,1024);const tx=new T.CanvasTexture(cv);const m=new T.Mesh(new T.PlaneGeometry(20,20),new T.MeshStandardMaterial({map:tx}));m.position.set(X+k*25,16,130);g.add(m);yield .9+k*.03}
  piT=mesh(merge([[SPH,'#e8364f',M4(0,0,0,0,0,0,2)]]),SHINY);g.add(piT);
}
const WELTTEIL={w:480,ufer:[PIX,120,PI],H:piHoch,bau:piBau,
  takt(dt){piN+=dt;piT.position.set(PIX+sin(piN)*20,14,110)},
  ctx:()=>hypot(P.x-PIX,P.z-110)<4?{t:'abs',l:'Proben',f:()=>{act('we','probe');setBebe(.3)}}:null,
  klaps:()=>{if(hypot(P.x-PIX,P.z-125)>6)return false;act('we','klaps');return true},
  ereignis([k]){WELTTEIL.log.push(k)},log:[],
  text:()=>['Probeinsel','Hier wird nur geprobt.'],ziele:dot=>dot(PIX,110,'#ffc22e',6,'#fff'),
  netz:()=>['probe',r2(piN)],weg(){piT=null}};
export default WELTTEIL;
