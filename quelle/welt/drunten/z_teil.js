// ───────── Was das Spiel vom Weltteil sieht ─────────
function*qkBau(g){const y=function*(it,a,b){for(let r=it.next();!r.done;r=it.next())yield a+(b-a)*(r.value||0)};
 qMat();yield*y(qLand(g),0,.25);yield*y(qPflanzen(g),.25,.35);yield*y(qAtlas(),.35,.42);
 for(let i=0;i<QBAU.length;i++)yield*y(QBAU[i](g),.42+.56*i/QBAU.length,.42+.56*(i+1)/QBAU.length);
 const q=qAlt();yield .99;const m=new T.Mesh(q,qAtMat(1));m.receiveShadow=true;g.add(m);yield 1;
}
const qErst=(L,...a)=>{for(const f of L){const r=f(...a);if(r)return r}return null};
const WELTTEIL={w:468,rand:233,grenze:qmGrenze,qEvTest,QLEUT,QTI,qTest:{get QDN(){return QDN},get QVD(){return QVD}},ufer:[QX,222,PI],H:qHoch,gl:qBoden_,bau:qkBau,text:()=>drText(),
 schwer:()=>qEreig(1)?.3:1,
 takt(dt){for(const f of QTAKT)f(dt)},ctx:()=>P.mode<2||P.mode===86||QCTX.immer?.[P.mode]?qErst(QCTX,P.x-QX,P.z):null,
 klaps:()=>!!qErst(QKLAPS,P.x-QX,P.z),klapsM(){if(P.slapCd>0)return;P.slapCd=.3;P.slaps++;if(avatar)avatar.u.slap=.3;SFX.swing();QKLM[P.mode]?.()},
 modi(dt,wx,wz,mv,wy){const f=QMODI[P.mode];if(f)f(dt,wx,wz,mv,wy);else P.mode=0},kam:()=>QKAM[P.mode]?.()||7,
 ereignis([k,...a],by){QEV[k]?.(by,by===NET.me,...a)},netz:()=>['drunten',...QNETZ.map(f=>f()||0)],ziele(dot){for(const f of QZIEL)f(dot)},
 treffer(l,x,y,z,R){const n=(o,hit)=>{const d=hypot(o.x-x,o.z-z);if(d<R&&abs(o.y-y)<3.500)l.push({o,x:o.x,y:o.y,z:o.z,d,hit})};for(const f of QTREF)f(n,x,y,z,R)},
 ankunft(){weltUfer();for(const f of QANK)f()},weg(){for(const f of QWEG_)f();qAt.k=qAt.x=qAt.m=null;qM=qLM=null}};
