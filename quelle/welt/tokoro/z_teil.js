// ───────── Was das Spiel vom Weltteil sieht ─────────
function*tkBau(g){const y=function*(it,a,b){for(let r=it.next();!r.done;r=it.next())yield a+(b-a)*(r.value||0)};
 tMat();yield*y(tLand(g),0,.2);yield*y(tPflanzen(g),.2,.28);yield*y(tAtlas(),.28,.36);yield*y(tBauten(g),.36,.7);
 for(let i=0;i<TBAU.length;i++)yield*y(TBAU[i](g),.7+.28*i/TBAU.length,.7+.28*(i+1)/TBAU.length);
 const q=tAlt();yield .99;const m=new T.Mesh(q,tAtMat(1));m.receiveShadow=true;g.add(m);yield 1;
}
const tErst=(L,...a)=>{for(const f of L){const r=f(...a);if(r)return r}return null};
const WELTTEIL={w:468,tEvTest,TLEUT,get TLOKA(){return TLOKA},TSTP,TROH,TDBERG,get TRUR(){return TRUR},ufer:[TX,222,PI],H:tHoch,bau:tkBau,text:()=>jkText(),
 takt(dt){for(const f of TTAKT)f(dt)},ctx:()=>P.mode<2||TCTX.immer?.[P.mode]?tErst(TCTX,P.x-TX,P.z):null,
 klaps:()=>!!tErst(TKLAPS,P.x-TX,P.z),klapsM(){if(P.slapCd>0)return;P.slapCd=.3;P.slaps++;if(avatar)avatar.u.slap=.3;SFX.swing();TKLM[P.mode]?.()},
 modi(dt,wx,wz,mv,wy){const f=TMODI[P.mode];if(f)f(dt,wx,wz,mv,wy);else P.mode=0},kam:()=>TKAM[P.mode]?.()||7,
 ereignis([k,...a],by){TEV[k]?.(by,by===NET.me,...a)},netz:()=>['tokoro',...TNETZ.map(f=>f()||0)],ziele(dot){for(const f of TZIEL)f(dot)},
 treffer(l,x,y,z,R){const n=(o,hit)=>{const d=hypot(o.x-x,o.z-z);if(d<R&&abs(o.y-y)<3.500)l.push({o,x:o.x,y:o.y,z:o.z,d,hit})};for(const f of TTREF)f(n,x,y,z,R)},
 ankunft(){weltUfer();for(const f of TANK)f()},weg(){for(const f of TWEG_)f();tAt.k=tAt.x=tAt.m=null;tM=null}};
